---
title: "Procenty bez zgadywania: 100%, 50%, 25%, 10%, 1% i dowolny procent"
requirements: ["kl4-6.XII.1", "kl4-6.XII.2", "kl4-6.V.4"]
minutes: 45
status: szkic
goals:
  - 'zinterpretujesz 100%, 50%, 25%, 10% i 1% jako proste ułamki całości i obliczysz je w pamięci,'
  - 'zbudujesz dowolny procent z wygodnych „klocków” (np. 35% = 25% + 10% albo 90% = 100% − 10%),'
  - 'obliczysz procent danej wielkości przez mnożenie przez ułamek zwykły lub dziesiętny,'
  - 'rozwiążesz zadania z życia codziennego, oceniając sensowność wyniku przez szacowanie.'
keywords: [procent, ułamek całości, obliczenia w pamięci, metoda klocków, mnożenie przez ułamek, szacowanie]
---

## Znak procentu bez lęku i bez zgadywania

Wchodzisz do sklepu sportowego i widzisz plecak za $160\ \text{zł}$ z przywieszką **„$-35\%$”**. Na telefonie poziom baterii pokazuje **$25\%$**, a na kartonie jogurtu producent chwali się napisem **„$12\%$ prawdziwych owoców w opakowaniu $450\ \text{g}$”**.

W takich chwilach wiele osób nerwowo szuka kalkulatora albo zgaduje „na oko”. Tymczasem obliczenie niemal każdego procentu w głowie zajmuje kilka sekund – wystarczy zrozumieć, że procenty zachowują się jak **klocki**, z których budujesz dowolną liczbę.

```callout
kind: definicja
title: Czym jest procent?
text: |-
  **Jeden procent ($1\%$)** to jedna setna część całości:

  $$
  1\% = \frac{1}{100} = 0{,}01
  $$

  Obliczenie procentu danej wielkości oznacza więc po prostu obliczenie odpowiedniego **ułamka tej wielkości** – na przykład $25\%$ to jedna czwarta, a $10\%$ to jedna dziesiąta.
```

## Pięć klocków bazowych, które dają supermoc

Zanim zaczniesz liczyć trudniejsze procenty, upewnij się, że pięć podstawowych procentów widzisz błyskawicznie jako proste dzielenie. Do tej piątki warto dorzucić jeszcze **połowę z $10\%$**, czyli **$5\%$**, oraz dobrze znane **$20\%$** i **$75\%$**.

```scene
model: matematyka/setka-procentow
title: Klocki bazowe na siatce 100 kratek
caption: Kwadrat to całość, jedna kratka to 1%. Przesuń suwak albo kliknij kratkę – obok ten sam kawałek jako ułamek zwykły i dziesiętny.
height: 440
params: { p: 100, czesci: true }
controls:
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 100, unit: "%" }
  - { id: czesci, label: Pokaż równe części, type: toggle, value: true }
steps:
  - title: '100% – cała całość'
    text: 'Cały kwadrat to $100\%$, czyli $1$. Ze $200\text{ zł}$ to całe $200\text{ zł}$ – nic nie liczymy.'
    focus: siatka
    state: { p: 100, czesci: true }
  - title: '50% – połowa'
    text: 'Połowa kratek: $50\% = \frac{1}{2} = 0{,}5$. Dzielimy przez $2$: ze $200\text{ zł}$ to $100\text{ zł}$.'
    focus: czesci
    state: { p: 50, czesci: true }
  - title: '25% – połowa połowy'
    text: 'Ćwiartka kwadratu: $25\% = \frac{1}{4} = 0{,}25$. Dzielimy przez $4$: ze $200\text{ zł}$ to $50\text{ zł}$, a z $60\text{ min}$ – $15\text{ min}$.'
    focus: zapis
    state: { p: 25, czesci: true }
  - title: '10% – jeden wiersz'
    text: 'Jeden wiersz z dziesięciu: $10\% = \frac{1}{10} = 0{,}1$. Ze $200\text{ zł}$ to $20\text{ zł}$ – przecinek o jedno miejsce w lewo.'
    focus: zamalowane
    state: { p: 10, czesci: true }
  - title: '5% – pół wiersza'
    text: 'Połowa wiersza to $5\% = \frac{1}{20}$, czyli połowa z $10\%$: ze $200\text{ zł}$ to $10\text{ zł}$.'
    focus: zamalowane
    state: { p: 5, czesci: true }
  - title: '1% – jedna kratka'
    text: 'Jedna kratka ze stu: $1\% = \frac{1}{100} = 0{,}01$. Ze $200\text{ zł}$ to $2\text{ zł}$, a z $60\text{ min}$ – $0{,}6\text{ min} = 36\text{ s}$.'
    focus: kratka
    state: { p: 1, czesci: true }
  - title: Twoja kolej
    text: 'Zamaluj $75\%$, a potem $20\%$. Na ile równych części dzieli się wtedy kwadrat? Sprawdź z tabelą poniżej.'
    state: { p: 0, czesci: true }
parts:
  - id: siatka
    name: Całość – 100 kratek
    text: 'Cały kwadrat to $100\%$. Jedna kratka to $1\%$, czyli jedna setna całości.'
  - id: zamalowane
    name: Zamalowane kratki
    text: 'Tyle procent, ile kratek ze stu. Kliknij kratkę, żeby ustawić procent.'
  - id: czesci
    name: Równe części
    text: 'Grube linie dzielą całość na tyle równych części, ile ma mianownik ułamka po skróceniu.'
  - id: kratka
    name: Jedna kratka = 1%
    text: 'Najmniejszy klocek: $1\% = \frac{1}{100}$, czyli całość podzielona przez $100$.'
  - id: zapis
    name: Trzy zapisy
    text: 'Ten sam kawałek jako procent, ułamek zwykły i ułamek dziesiętny.'
```

| Procent | Ułamek zwykły | Ułamek dziesiętny | Jak policzyć w pamięci | Przykład: z $200\ \text{zł}$ | Przykład: z $60\ \text{min}$ |
|---:|---:|---:|---|---:|---:|
| $100\%$ | $1$ | $1$ | całość (bez zmian) | $200\ \text{zł}$ | $60\ \text{min}$ |
| $50\%$ | $\frac{1}{2}$ | $0{,}5$ | podziel przez $2$ | $100\ \text{zł}$ | $30\ \text{min}$ |
| $25\%$ | $\frac{1}{4}$ | $0{,}25$ | podziel przez $4$ (połowa połowy) | $50\ \text{zł}$ | $15\ \text{min}$ |
| $75\%$ | $\frac{3}{4}$ | $0{,}75$ | $3 \cdot 25\%$ albo $50\% + 25\%$ | $150\ \text{zł}$ | $45\ \text{min}$ |
| $20\%$ | $\frac{1}{5}$ | $0{,}2$ | podziel przez $5$ (albo $2 \cdot 10\%$) | $40\ \text{zł}$ | $12\ \text{min}$ |
| $10\%$ | $\frac{1}{10}$ | $0{,}1$ | podziel przez $10$ (przecinek o $1$ w lewo) | $20\ \text{zł}$ | $6\ \text{min}$ |
| $5\%$ | $\frac{1}{20}$ | $0{,}05$ | połowa z $10\%$ | $10\ \text{zł}$ | $3\ \text{min}$ |
| $1\%$ | $\frac{1}{100}$ | $0{,}01$ | podziel przez $100$ (przecinek o $2$ w lewo) | $2\ \text{zł}$ | $0{,}6\ \text{min}$ |

Zwróć uwagę na kolumnę z czasem: $1\%$ z $60\ \text{min}$ to $0{,}6\ \text{min}$, czyli $0{,}6 \cdot 60\ \text{s} = 36\ \text{s}$. Wszystko opiera się wyłącznie na dzieleniu przez $2$, $4$, $5$, $10$ i $100$!

```callout
kind: uwaga
title: Nie myl procentu z liczbą złotych!
text: 'Częsty błąd w pośpiechu to pomyślenie, że „$25\%$ ze $160\ \text{zł}$ to $25\ \text{zł}$”. Znak $\%$ zawsze oznacza część **danej całości**. Z kwoty $100\ \text{zł}$ faktycznie $25\%$ to $25\ \text{zł}$, ale ze $160\ \text{zł}$ ćwierć wynosi $160 : 4 = 40\ \text{zł}$!'
```

## Budujemy dowolny procent z klocków

Wróćmy do plecaka za $160\ \text{zł}$ z obniżką **$35\%$**. Ile złotych wynosi sam rabat? Nie musisz mnożyć pisemnie – złóż $35\%$ z prostych klocków! Co najlepsze, dróg do celu jest kilka i każda daje dokładnie ten sam wynik.

```scene
model: matematyka/klocki-rabatu
title: 35% ze 160 zł z klocków
caption: Cena to pasek pocięty na 10 klocków po 10%. Wybrany procent składa się z klocków od prawego końca, a pod paskiem widać jeden klocek w powiększeniu.
height: 440
params: { cena: 160, p: 0 }
controls:
  - { id: cena, label: Cena, type: slider, min: 10, max: 400, step: 10, value: 160, unit: zł }
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: rabat, label: Odetnij rabat, type: toggle, value: false }
steps:
  - title: Plecak = 10 klocków
    text: 'Cały pasek to $160\text{ zł}$, czyli $100\%$. Jeden klocek to $10\%$: $160 : 10 = 16\text{ zł}$.'
    focus: pasek
    state: { cena: 160, p: 0, rabat: false }
  - title: Trzy klocki to 30%
    text: 'Bierzemy trzy klocki od prawej: $30\% = 3 \cdot 16 = 48\text{ zł}$.'
    focus: klocek-10
    state: { cena: 160, p: 30, rabat: false }
  - title: Pół klocka to 5%
    text: 'Pod paskiem ten sam klocek w powiększeniu. Jego połowa to $5\%$: $16 : 2 = 8\text{ zł}$.'
    focus: lupa
    state: { cena: 160, p: 35, rabat: false }
  - title: '35% = 56 zł'
    text: 'Rachunek pod paskiem: $35\% = 3 \cdot 10\% + 5\%$, czyli $48 + 8 = 56\text{ zł}$. Droga A ($25\% + 10\% = 40 + 16$) daje to samo.'
    focus: rachunek
    state: { cena: 160, p: 35, rabat: false }
  - title: '90% – odetnij 10%'
    text: '$90\%$ z $250\text{ zł}$: odcinamy jeden klocek ($25\text{ zł}$). Na pasku zostaje $250 - 25 = 225\text{ zł}$, czyli $90\%$ ceny.'
    focus: zostaje
    state: { cena: 250, p: 10, rabat: true }
  - title: Twoja kolej
    text: 'Policz w głowie $18\%$ z $300\text{ zł}$, a potem ustaw suwak procentu i sprawdź. Scena składa $18\%$ inaczej niż kroki poniżej ($10\% + 5\% + 3 \cdot 1\%$) – wynik musi wyjść ten sam.'
    state: { cena: 300, p: 0, rabat: false }
parts:
  - id: pasek
    name: Cena = 100%
    text: 'Cały pasek to cała cena, czyli $100\%$. Jest pocięty na $10$ równych klocków po $10\%$.'
  - id: klocek-10
    name: Klocki 10%
    text: 'Jeden klocek to $10\%$, czyli jedna dziesiąta ceny: dzielimy cenę przez $10$.'
  - id: klocek-5
    name: Klocek 5%
    text: '$5\%$ to połowa klocka $10\%$: wartość klocka dzielimy przez $2$.'
  - id: klocek-1
    name: Klocki 1%
    text: '$1\%$ to dziesiąta część klocka $10\%$, czyli cena podzielona przez $100$.'
  - id: lupa
    name: Klocek w powiększeniu
    text: 'Jeden klocek $10\%$ pocięty na pół (dwa razy po $5\%$) i na dziesięć cienkich pasków (po $1\%$).'
  - id: rachunek
    name: Rachunek
    text: 'Procent rozłożony na klocki i ten sam rozkład w złotówkach. Kolory klocków i liczb się zgadzają.'
  - id: rabat
    name: Rabat
    text: 'Odcięte klocki to **rabat** – kwota, o którą spada cena.'
  - id: zostaje
    name: Cena po obniżce
    text: 'To, co zostało na pasku, płacisz przy kasie: cena minus rabat.'
```

```steps
title: Jak policzyć 35% ze 160 zł w głowie (dwie drogi)
steps:
  - icon: '🧱'
    title: 'Droga A: ćwiartka plus dziesiątka (25% + 10%)'
    text: 'Liczysz $25\%$ ze $160\ \text{zł}$: $160 : 4 = 40\ \text{zł}$. Dokładasz $10\%$ ze $160\ \text{zł}$: $160 : 10 = 16\ \text{zł}$. Razem: $40 + 16 = \mathbf{56\ \text{zł}}$!'
  - icon: '🔢'
    title: 'Droga B: trzy dziesiątki i połówka dziesiątki (3 · 10% + 5%)'
    text: 'Skoro $10\%$ to $16\ \text{zł}$, to $30\%$ wynosi $3 \cdot 16 = 48\ \text{zł}$, a $5\%$ to połowa z $16\ \text{zł}$, czyli $8\ \text{zł}$. Razem: $48 + 8 = \mathbf{56\ \text{zł}}$!'
  - icon: '✂️'
    title: 'A gdy procent jest blisko 100%? Odejmij od całości!'
    text: 'Chcesz policzyć $90\%$ z $250\ \text{zł}$? Zamiast dodawać dziewięć dziesiątek, oblicz $100\% - 10\%$: $250 - 25 = \mathbf{225\ \text{zł}}$. Błyskawicznie!'
  - icon: '🎯'
    title: 'Przykład z odejmowaniem: 18% z 300 zł'
    text: 'Zauważ, że $18\% = 20\% - 2\%$. Skoro $10\%$ to $30\ \text{zł}$, to $20\% = 60\ \text{zł}$, a $1\% = 3\ \text{zł}$ (więc $2\% = 6\ \text{zł}$). Wynik: $60 - 6 = \mathbf{54\ \text{zł}}$!'
done: Klocki procentowe opanowane!
```

```callout
kind: wskazowka
title: Wybieraj rozkład wygodny dla konkretnej liczby
text: 'Jeśli liczba ładnie dzieli się przez $4$ (jak $160$, $240$, $80$), rozkładaj $35\%$ jako $25\% + 10\%$. Jeśli łatwiej podzielić ją przez $10$ (jak $70$, $130$, $210$), wygodniejszy będzie rozkład $3 \cdot 10\% + 5\%$. Matematyka premiuje spryt, nie długie rachunki!'
```

## Gdy liczba nie jest okrągła – mnożenie przez ułamek

Klocki są genialne w pamięci, ale czasem dostajesz mniej „okrągłe” dane, na przykład **$12\%$ z $45\ \text{kg}$** albo **$40\%$ z $65\ \text{zł}$**. Wtedy z pomocą przychodzi uniwersalna metoda: **zamieniasz procent na ułamek (zwykły lub dziesiętny) i mnożysz przez daną wielkość**.

Sprawdź, jak elegancko to działa na trzech przykładach:

```derivation
title: 'Przykład 1 – 12% z 45 kg (ułamek dziesiętny)'
task: '12\% \text{ z } 45\ \text{kg}'
idea: 'Procent to setna część: $12\% = \frac{12}{100}$. „Procent z liczby” liczymy jak ułamek z liczby – mnożeniem. Gdy liczba nie dzieli się ładnie w głowie, wygodnie zamienić procent na ułamek dziesiętny.'
steps:
  - eq: '12\% = \frac{12}{100} = 0{,}12'
    op: 'Mnożymy $0{,}12$ przez $45\ \text{kg}$'
    why: '$12\%$ z liczby to $12$ setnych tej liczby – tak jak $\frac{1}{2}$ z liczby to jej połowa. Słówko „z” oznacza mnożenie.'
  - eq: '0{,}12 \cdot 45\ \text{kg} = \frac{12 \cdot 45}{100}\ \text{kg}'
    op: 'Mnożymy bez przecinka: $12 \cdot 45 = 540$'
    why: '$0{,}12$ to $12$ setnych: mnożymy przez $12$, a potem dzielimy przez $100$. Dzielenie przez $100$ przesuwa przecinek o $2$ miejsca w lewo – tyle, ile cyfr po przecinku ma $0{,}12$.'
  - eq: '\frac{540}{100}\ \text{kg} = 5{,}4\ \text{kg}'
    note: 'Szybka kontrola klockami: $10\%$ to $4{,}5\ \text{kg}$, $1\%$ to $0{,}45\ \text{kg}$, więc $2\%$ to $0{,}9\ \text{kg}$. Suma $4{,}5 + 0{,}9 = 5{,}4\ \text{kg}$ – wynik zgadza się co do grama!'
final: '12\% \text{ z } 45\ \text{kg} = 5{,}4\ \text{kg}'
```

```derivation
title: 'Przykład 2 – 40% z 65 zł (ułamek zwykły ze skracaniem)'
task: '40\% \text{ z } 65\ \text{zł}'
idea: '$40\% = \frac{40}{100}$, a ten ułamek da się mocno skrócić. Ponieważ $65$ dzieli się przez $5$, ułamek zwykły pozwala policzyć wynik bez przecinków.'
steps:
  - eq: '40\% = \frac{40}{100}'
    op: 'Skracamy licznik i mianownik przez $20$'
    why: 'Dzielenie licznika i mianownika przez tę samą liczbę nie zmienia ułamka: $40$ setnych to tyle samo co $2$ piąte. Im mniejszy mianownik, tym prostsze mnożenie.'
  - eq: '40\% = \frac{2}{5}'
    op: 'Mnożymy $\frac{2}{5}$ przez $65\ \text{zł}$'
  - eq: '\frac{2}{5} \cdot 65\ \text{zł}'
    op: 'Skracamy $65$ z mianownikiem $5$: $65 : 5 = 13$'
    why: '$\frac{2}{5}$ kwoty to dwie piąte części: dzielimy kwotę na $5$ równych części (każda po $13\ \text{zł}$) i bierzemy dwie takie części.'
  - eq: '2 \cdot 13\ \text{zł} = 26\ \text{zł}'
final: '40\% \text{ z } 65\ \text{zł} = 26\ \text{zł}'
```

```derivation
title: 'Przykład 3 – 15% z 80 g (ułamkiem zwykłym i kontrola klockami)'
task: '15\% \text{ z } 80\ \text{g}'
idea: 'Zapisujemy $15\%$ jako ułamek $\frac{15}{100}$ i mnożymy przez $80\ \text{g}$. Skracanie przed mnożeniem sprawia, że ułamki znikają. Na końcu sprawdzamy wynik klockami – ułamek zwykły daje ten sam wynik.'
steps:
  - eq: '\frac{15}{100} \cdot 80\ \text{g}'
    op: 'Skracamy $\frac{15}{100}$ przez $5$'
    why: 'Obie liczby dzielą się przez $5$. Skrócony ułamek $\frac{3}{20}$ ma tę samą wartość, a mniejszy mianownik.'
  - eq: '\frac{3}{20} \cdot 80\ \text{g}'
    op: 'Skracamy $80$ z mianownikiem $20$: $80 : 20 = 4$'
    why: '$\frac{3}{20}$ z $80$ to trzy dwudzieste części: jedna dwudziesta z $80$ to $4$, a trzy takie części to $3 \cdot 4$.'
  - eq: '3 \cdot 4\ \text{g} = 12\ \text{g}'
    note: 'Kontrola klockami: $10\%$ z $80\ \text{g}$ to $8\ \text{g}$, a $5\%$ to połowa z tego ($4\ \text{g}$). Razem $8 + 4 = 12\ \text{g}$.'
final: '15\% \text{ z } 80\ \text{g} = 12\ \text{g}'
result: 'Oba sposoby – ułamek zwykły i klocki – prowadzą do tego samego wyniku: **$12\ \text{g}$**.'
```

```callout
kind: zapamietaj
title: Dwa niezawodne sposoby liczenia procentu danej wielkości
text: |-
  1. **Metoda klocków** (idealna w pamięci): rozbijasz procent na sumę lub różnicę prostych części ($50\%$, $25\%$, $10\%$, $5\%$, $1\%$).
  2. **Mnożenie przez ułamek** (uniwersalna): zapisujesz $p\%$ jako $\frac{p}{100}$ (po skróceniu) lub jako ułamek dziesiętny i mnożysz przez daną wielkość.

  Pamiętaj o zamianie pojedynczych procentów: $5\% = 0{,}05$ (nie $0{,}5$!), a $8\% = 0{,}08$ (nie $0{,}8$!).
```

```callout
kind: ciekawostka
title: 'Magiczna zamiana miejscami: 16% z 25 to tyle samo co 25% z 16!'
text: |-
  Spróbuj policzyć w głowie **$16\%$ z $25$**. Wygląda podchwytliwie? A teraz zamień liczby miejscami i policz **$25\%$ z $16$**! Ćwierć z $16$ to od razu **$4$**!

  Sprawdź od razu w pamięci: ile wynosi **$28\%$ z $50$**? Tyle samo co $50\%$ z $28$, czyli **$14$**! Zobacz poniżej, dlaczego ta sztuczka działa dla KAŻDYCH dwóch liczb.
```

```derivation
title: 'Dlaczego 16% z 25 to tyle samo co 25% z 16?'
task: '16\% \text{ z } 25 = 25\% \text{ z } 16'
idea: '„Procent z liczby” to mnożenie ułamka przez liczbę. A w iloczynie wolno zamieniać czynniki miejscami (przemienność mnożenia: $3 \cdot 5 = 5 \cdot 3$) – wtedy $16$ i $25$ zamieniają się rolami.'
steps:
  - eq: '\frac{16}{100} \cdot 25'
    op: 'Zapisujemy iloczyn na jednej kresce ułamkowej'
    why: 'Ułamek razy liczba: licznik mnożymy przez tę liczbę, a mianownik zostaje – $16$ setnych wzięte $25$ razy to $16 \cdot 25$ setnych.'
  - eq: '\frac{16 \cdot 25}{100}'
    op: 'Zamieniamy czynniki w liczniku miejscami'
    why: 'Mnożenie jest przemienne: $16 \cdot 25 = 25 \cdot 16$.'
  - eq: '\frac{25 \cdot 16}{100}'
    op: 'Wyłączamy $16$ przed ułamek'
    why: 'To ten sam ruch co w pierwszym kroku, tylko czytany od tyłu: teraz nad setką zostaje $25$, a $16$ staje obok.'
  - eq: '\frac{25}{100} \cdot 16'
    op: 'Zamieniamy $\frac{25}{100}$ na $\frac{1}{4}$ i liczymy ćwierć z $16$'
    why: '$25\%$ to ćwierć, a podzielić $16$ przez $4$ łatwo w pamięci.'
  - eq: '\frac{1}{4} \cdot 16 = 4'
final: '16\% \text{ z } 25 = 25\% \text{ z } 16 = 4'
result: 'Tak jest dla dowolnych liczb: $a\%$ z $b$ to tyle samo co $b\%$ z $a$. Tutaj **$16\%$ z $25$** daje dokładnie **$4$**.'
```

## Ćwiczenia praktyczne

```match
title: Połącz procent z najwygodniejszym sposobem jego obliczenia
pairs:
  - { left: '$35\%$', right: '$25\% + 10\%$ albo $3 \cdot 10\% + 5\%$' }
  - { left: '$95\%$', right: '$100\% - 5\%$' }
  - { left: '$40\%$', right: '$\frac{2}{5}$ całości albo $4 \cdot 10\%$' }
  - { left: '$15\%$', right: '$10\% + 5\%$' }
  - { left: '$75\%$', right: '$\frac{3}{4}$ całości albo $100\% - 25\%$' }
  - { left: '$9\%$', right: '$10\% - 1\%$' }
```

```flashcards
title: Błyskawiczne procenty w pamięci – sprawdź się!
cards:
  - { front: 'Ile to $30\%$ ze $120\ \text{zł}$?', back: '$36\ \text{zł}$ ($10\%$ to $12\ \text{zł}$, więc $3 \cdot 12 = 36\ \text{zł}$).' }
  - { front: 'Ile to $15\%$ z $80\ \text{kg}$?', back: '$12\ \text{kg}$ ($10\%$ to $8\ \text{kg}$, $5\%$ to $4\ \text{kg}$, razem $12\ \text{kg}$).' }
  - { front: 'Ile to $90\%$ z $400\ \text{m}$?', back: '$360\ \text{m}$ ($100\% - 10\%$, czyli $400 - 40 = 360\ \text{m}$).' }
  - { front: 'Ile to $12\%$ z $50\ \text{zł}$?', back: '$6\ \text{zł}$ (tyle samo co $50\%$ z $12\ \text{zł}$!).' }
  - { front: 'Ile to $25\%$ z $64\ \text{GB}$?', back: '$16\ \text{GB}$ (ćwierć z $64$: $64 : 4 = 16\ \text{GB}$).' }
  - { front: 'Ile to $1\%$ z $350\ \text{zł}$?', back: '$3{,}50\ \text{zł}$ (przecinek o dwa miejsca w lewo).' }
```

```reveal
title: Zadanie 1 – pamięć w telefonie
prompt: 'Smartfon ma $128\ \text{GB}$ pamięci wewnętrznej. System zajmuje $25\%$ pamięci, aplikacje i gry zajmują $35\%$, a zdjęcia $10\%$. Ile gigabajtów zajmuje każda z tych trzech kategorii i ile gigabajtów pozostaje wolnych?'
hint: 'Oblicz $25\%$ (dziel przez $4$), $10\%$ (dziel przez $10$), a potem zbuduj $35\%$ jako $25\% + 10\%$! Na końcu sprawdź, jaki procent pamięci został wolny.'
idea: 'Wszystkie procenty liczymy z tej samej całości – $128\ \text{GB}$. Trudniejszy procent składamy z łatwych klocków: $25\%$ to ćwierć (dzielenie przez $4$), $10\%$ to jedna dziesiąta (dzielenie przez $10$).'
parts:
  - label: 'System – $25\%$'
    idea: '$25\%$ to ćwierć pamięci, więc dzielimy przez $4$.'
    final: '128 : 4 = 32\ \text{GB}'
  - label: 'Zdjęcia – $10\%$'
    idea: '$10\%$ to jedna dziesiąta – dzielimy przez $10$, czyli przesuwamy przecinek o jedno miejsce w lewo.'
    final: '128 : 10 = 12{,}8\ \text{GB}'
  - label: 'Aplikacje i gry – $35\%$'
    idea: '$35\% = 25\% + 10\%$. Oba klocki już mamy – wystarczy dodać system i zdjęcia.'
    final: '32 + 12{,}8 = 44{,}8\ \text{GB}'
  - label: 'Wolne miejsce'
    idea: 'Zajęte jest $25\% + 35\% + 10\% = 70\%$ pamięci, więc wolne zostaje $100\% - 70\% = 30\%$. Od całej pamięci odejmujemy zajętą.'
    steps:
      - eq: '32 + 44{,}8 + 12{,}8 = 89{,}6\ \text{GB}'
        op: 'Odejmujemy zajętą pamięć od całej'
        why: 'Cała pamięć ($128\ \text{GB}$) to $100\%$ – to, czego nie zajmuje system, aplikacje ani zdjęcia, jest wolne.'
      - eq: '128 - 89{,}6 = 38{,}4\ \text{GB}'
        note: 'Sprawdzenie klockami: $30\%$ to $3 \cdot 10\%$, czyli $3 \cdot 12{,}8 = 38{,}4\ \text{GB}$ – zgadza się idealnie!'
    final: '\text{wolne: } 38{,}4\ \text{GB}'
```

```reveal
title: Zadanie 2 – owoce w jogurcie
prompt: 'Duży kubek jogurtu truskawkowego waży $450\ \text{g}$. Z etykiety wynika, że owoce stanowią $12\%$ masy jogurtu, a cukier dodany stanowi $8\%$ masy. Ile gramów owoców i ile gramów cukru znajduje się w całym kubku?'
hint: 'Dla $12\%$ policz $10\% + 2 \cdot 1\%$ (albo $0{,}12 \cdot 450$). Dla $8\%$ policz $10\% - 2 \cdot 1\%$!'
idea: 'Oba procenty leżą o $2\%$ od wygodnego $10\%$: $12\% = 10\% + 2\%$ oraz $8\% = 10\% - 2\%$. Wystarczą więc dwa klocki: $10\%$ (dzielenie przez $10$) i $2\%$ (dwa razy $1\%$, a $1\%$ to dzielenie przez $100$).'
parts:
  - label: 'Owoce – $12\%$'
    steps:
      - text: '$10\%$ z $450\ \text{g}$:'
        eq: '450 : 10 = 45\ \text{g}'
        op: 'Teraz $1\%$ i $2\%$'
      - text: '$1\%$ z $450\ \text{g}$:'
        eq: '450 : 100 = 4{,}5\ \text{g}'
        op: 'Podwajamy, żeby dostać $2\%$'
      - text: '$2\%$ z $450\ \text{g}$:'
        eq: '2 \cdot 4{,}5\ \text{g} = 9\ \text{g}'
        op: 'Dodajemy klocki: $10\% + 2\% = 12\%$'
        why: 'Procenty tej samej masy można dodawać – $10$ setnych i $2$ setne to razem $12$ setnych.'
      - eq: '45 + 9 = 54\ \text{g}'
        note: 'Sprawdzenie przez mnożenie: $0{,}12 \cdot 450 = 54\ \text{g}$.'
    final: '\text{owoce: } 54\ \text{g}'
  - label: 'Cukier – $8\%$'
    idea: 'Klocki mamy już policzone przy owocach: $10\%$ to $45\ \text{g}$, a $2\%$ to $9\ \text{g}$.'
    steps:
      - eq: '10\% - 2\% = 8\%'
        op: 'Odejmujemy klocki: $45 - 9$'
        why: 'Procenty tej samej masy można też odejmować – $10$ setnych bez $2$ setnych to $8$ setnych.'
      - eq: '45 - 9 = 36\ \text{g}'
        note: 'Sprawdzenie przez mnożenie: $0{,}08 \cdot 450 = 36\ \text{g}$.'
    final: '\text{cukier dodany: } 36\ \text{g}'
```

```reveal
title: Zadanie 3 – punkty na sprawdzianie i szacowanie
prompt: 'Na sprawdzianie z matematyki można było zdobyć maksymalnie $40\ \text{punktów}$. Aby otrzymać ocenę bardzo dobrą, trzeba zdobyć co najmniej $85\%$ wszystkich punktów, a na ocenę dobrą co najmniej $75\%$. Ile punktów potrzeba na ocenę dobrą, a ile na bardzo dobrą?'
hint: 'Zamień $75\%$ na $\frac{3}{4}$, a $85\%$ policz jako $75\% + 10\%$ albo $100\% - 15\%$.'
parts:
  - label: 'Ocena dobra – $75\%$'
    idea: '$75\% = \frac{75}{100} = \frac{3}{4}$, czyli trzy czwarte wszystkich punktów.'
    steps:
      - eq: '\frac{3}{4} \cdot 40'
        op: 'Skracamy $40$ z mianownikiem $4$: $40 : 4 = 10$'
        why: 'Jedna czwarta z $40$ to $10$, a trzy czwarte to trzy takie części.'
      - eq: '3 \cdot 10 = 30'
    final: '75\% \text{ z } 40 = 30\ \text{pkt}'
  - label: 'Ocena bardzo dobra – $85\%$'
    idea: '$85\% = 75\% + 10\%$. Punkty za $75\%$ już mamy, brakuje tylko klocka $10\%$.'
    steps:
      - text: '$10\%$ z $40$ punktów:'
        eq: '40 : 10 = 4'
        op: 'Dodajemy do punktów za $75\%$'
        why: 'Procenty tej samej liczby punktów można dodawać: $75\% + 10\% = 85\%$.'
      - eq: '30 + 4 = 34'
        note: 'Sprawdzenie przez odejmowanie: $15\%$ z $40$ to $6$, więc $40 - 6 = 34$ punkty.'
    final: '85\% \text{ z } 40 = 34\ \text{pkt}'
result: 'Na ocenę dobrą potrzeba co najmniej **$30$ punktów**, a na ocenę bardzo dobrą co najmniej **$34$ punkty**.'
```

## Sprawdź się

```quiz
title: Procenty w pamięci i przez ułamek
questions:
  - question: 'Ile wynosi $35\%$ z kwoty $200\ \text{zł}$?'
    options:
      - text: '$70\ \text{zł}$'
        correct: true
      - text: '$35\ \text{zł}$'
        feedback: '$35\ \text{zł}$ to $35\%$ ze $100\ \text{zł}$, a tutaj całością jest $200\ \text{zł}$ – dwa razy więcej!'
      - text: '$65\ \text{zł}$'
        feedback: 'Policz klockami: $25\%$ z $200$ to $50$, a $10\%$ z $200$ to $20$. Dodaj $50 + 20$.'
      - text: '$7\ \text{zł}$'
        feedback: 'O rząd wielkości za mało! $35\%$ to nieco ponad jedna trzecia z $200\ \text{zł}$.'
    explanation: |
      Rozkładamy $35\%$ na klocki $25\% + 10\%$:

      $$
      200 : 4 = 50\ \text{zł}
      $$

      $$
      200 : 10 = 20\ \text{zł}
      $$

      Dodajemy obie części:

      $$
      50 + 20 = 70\ \text{zł}
      $$
  - question: 'Jak najwygodniej zapisać $6\%$ jako ułamek dziesiętny, aby pomnożyć go przez daną wielkość?'
    options:
      - text: '$0{,}06$'
        correct: true
      - text: '$0{,}6$'
        feedback: 'Uwaga! $0{,}6$ to $\frac{60}{100}$, czyli $60\%$, a nie $6\%$!'
      - text: '$0{,}006$'
        feedback: '$0{,}006$ to sześć tysięcznych, czyli $0{,}6\%$ – dziesięć razy za mało.'
      - text: '$6{,}0$'
        feedback: 'Mnożenie przez $6$ powiększa liczbę sześciokrotnie (to aż $600\%$).'
    explanation: |
      Jeden procent to jedna setna, więc sześć procent zapisujemy jako sześć setnych:

      $$
      6\% = \frac{6}{100}
      $$

      Znak procentu przesuwa przecinek o dwa miejsca w lewo:

      $$
      \frac{6}{100} = 0{,}06
      $$
  - question: 'W lesie posadzono $300$ drzewek, z czego $95\%$ się przyjęło. Ile drzewek się przyjęło?'
    options:
      - text: '$285$ drzewek'
        correct: true
      - text: '$295$ drzewek'
        feedback: 'Nie przyjęło się $5\%$ z $300$, a nie $5$ sztuk! Policz $5\%$ z $300$.'
      - text: '$270$ drzewek'
        feedback: '$270$ to $90\%$ z $300$ ($300 - 30$). Tutaj brakuje tylko $5\%$, czyli $15$ drzewek.'
      - text: '$15$ drzewek'
        feedback: '$15$ to liczba drzewek, które się NIE przyjęły ($5\%$). W pytaniu chodzi o $95\%$!'
    explanation: |
      Najprościej odjąć $5\%$ od całości. Najpierw liczymy $10\%$ i dzielimy na pół:

      $$
      300 : 10 = 30
      $$

      $$
      30 : 2 = 15
      $$

      Odejmujemy $5\%$ (czyli $15$ drzewek) od wszystkich $300$:

      $$
      300 - 15 = 285
      $$
  - question: 'Które z poniższych działań daje dokładną wartość $40\%$ z $75\ \text{m}$?'
    options:
      - text: '$\frac{2}{5} \cdot 75\ \text{m} = 30\ \text{m}$'
        correct: true
      - text: '$\frac{1}{4} \cdot 75\ \text{m} = 18{,}75\ \text{m}$'
        feedback: '$\frac{1}{4}$ to $25\%$, a nie $40\%$!'
      - text: '$0{,}04 \cdot 75\ \text{m} = 3\ \text{m}$'
        feedback: '$0{,}04$ to $4\%$, natomiast $40\% = 0{,}4$.'
      - text: '$75 : 40 = 1{,}875\ \text{m}$'
        feedback: 'Procent danej wielkości liczymy przez mnożenie przez ułamek, nie dzielenie przez liczbę procentów.'
    explanation: |
      Zamieniamy $40\%$ na skrócony ułamek zwykły:

      $$
      40\% = \frac{40}{100} = \frac{2}{5}
      $$

      Dzielimy $75$ przez $5$ ($75 : 5 = 15$) i mnożymy przez $2$:

      $$
      \frac{2}{5} \cdot 75\ \text{m} = 2 \cdot 15\ \text{m} = 30\ \text{m}
      $$
  - question: 'Korzystając z przemienności mnożenia, oblicz w głowie $36\%$ z $25\ \text{zł}$.'
    options:
      - text: '$9\ \text{zł}$'
        correct: true
      - text: '$18\ \text{zł}$'
        feedback: '$18\ \text{zł}$ to $50\%$ z $36\ \text{zł}$, natomiast tutaj szukasz $25\%$ (ćwiartki) z $36\ \text{zł}$.'
      - text: '$12\ \text{zł}$'
        feedback: 'Zamień miejscami: $36\%$ z $25$ to tyle samo co $25\%$ z $36$, czyli $36 : 4$.'
      - text: '$8\ \text{zł}$'
        feedback: 'Sprawdź dzielenie $36 : 4$: $4 \cdot 9 = 36$.'
    explanation: |
      Zamieniamy liczby miejscami: $36\%$ z $25\ \text{zł}$ to tyle samo co $25\%$ z $36\ \text{zł}$.

      $$
      25\% = \frac{1}{4}
      $$

      Liczymy ćwierć z $36\ \text{zł}$:

      $$
      \frac{1}{4} \cdot 36\ \text{zł} = 9\ \text{zł}
      $$
```

## Podsumowanie

- **Pięć klocków bazowych** ($100\%$, $50\%$, $25\%$, $10\%$, $1\%$) oraz pomocnicze $5\%$, $20\%$ i $75\%$ wystarczą, aby w pamięci obliczyć niemal każdy codzienny procent.
- **Metoda klocków** pozwala rozłożyć procent na sumę (np. $35\% = 25\% + 10\%$) albo na różnicę od całości (np. $95\% = 100\% - 5\%$, $18\% = 20\% - 2\%$).
- **Mnożenie przez ułamek** działa zawsze: zamieniasz procent na ułamek zwykły (np. $40\% = \frac{2}{5}$) lub dziesiętny (np. $12\% = 0{,}12$) i mnożysz przez daną wielkość.
- Zanim zaakceptujesz wynik, **oszacuj go**: np. $35\%$ zawsze leży między ćwiartką ($25\%$) a połową ($50\%$) całości.
