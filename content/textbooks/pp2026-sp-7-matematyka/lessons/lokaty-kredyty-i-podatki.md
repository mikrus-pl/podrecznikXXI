---
title: "Lokaty roczne, koszty kredytu i podatki w codziennym życiu"
requirements: ["kl7-8.1.2", "kl7-8.1.12"]
minutes: 45
status: szkic
goals:
  - 'obliczysz odsetki brutto i netto na rocznej lokacie bankowej z uwzględnieniem $19\%$ podatku od zysków kapitałowych,'
  - 'policzysz całkowity koszt kredytu i wysokość raty oraz sprawdzisz, ile naprawdę kosztuje zakup na raty,'
  - 'przeliczysz cenę netto na brutto i brutto na netto z podatkiem VAT ($23\%$, $8\%$, $5\%$), unikając błędu z bazą $100\%$,'
  - 'obliczysz prosty podatek dochodowy PIT z kwotą wolną przy pomocy kalkulatora.'
keywords: [lokata, odsetki, podatek Belki, kredyt, całkowity koszt kredytu, VAT, cena netto, cena brutto, PIT]
---

## Matematyka, która pilnuje Twojego portfela

Gdy w reklamie banku widzisz wielki napis **„LOKATA $6\%$!”**, na metce w hurtowni cenę **„$300\ \text{zł}$ netto”**, a w sklepie z elektroniką zachętę **„Tylko $225\ \text{zł}$ miesięcznie przez rok!”**, każda z tych ofert kryje proste obliczenie procentowe. Ten, kto umie je szybko sprawdzić na kartce lub kalkulatorze, nie daje się zaskoczyć przy kasie ani przy podpisywaniu umowy.

W tej lekcji rozłożymy na czynniki pierwsze cztery sytuacje, z którymi styka się w Polsce niemal każdy dorosły (a często także nastolatek z własnym kontem młodzieżowym!): **lokaty, kredyty, VAT i podatek dochodowy PIT**.

## Roczna lokata bankowa i podatek Belki

**Lokata bankowa** to umowa, w której powierzasz bankowi swoje oszczędności (nazywane **kapitałem**) na określony czas – na przykład na jeden rok. W zamian bank wypłaca wynagrodzenie, czyli **odsetki**.

Ale uwaga! Od zysku z odsetek bank musi automatycznie pobrać w imieniu państwa **podatek od zysków kapitałowych** (potocznie nazywany **podatkiem Belki**), który wynosi w Polsce **$19\%$**.

```callout
kind: uwaga
title: Od czego pobierany jest podatek 19%?
text: 'Podatek Belki jest pobierany **wyłącznie od zarobionych odsetek**, NIGDY od wpłaconego kapitału! Z każdego zarobionego $100\ \text{zł}$ odsetek państwo zabiera $19\ \text{zł}$, a na Twoje konto trafia $81\ \text{zł}$ (czyli $81\% = 0{,}81$ odsetek brutto).'
```

Policzmy konkretny przykład: **Wpłacamy $5000\ \text{zł}$ na roczną lokatę z oprocentowaniem $6\%$ w skali roku. Ile pieniędzy odbierzemy po roku?**

```scene
model: matematyka/lokata-i-podatek
title: Lokata 5000 zł na 6% – co zabiera podatek?
caption: 'U góry kapitał i odsetki w prawdziwej skali, niżej odsetki w powiększeniu. Podatek (fioletowy) bierze 19% samych odsetek – kapitał zostaje nietknięty.'
height: 460
params: { tryb: lokata }
controls:
  - { id: kapital, label: Kapitał, type: slider, min: 1000, max: 10000, step: 500, value: 5000, unit: zł }
  - { id: stopa, label: Oprocentowanie w skali roku, type: slider, min: 1, max: 8, step: 0.5, value: 6, unit: "%" }
  - id: miesiace
    label: Czas lokaty
    type: choice
    value: 12
    options:
      - { value: 12, label: rok }
      - { value: 6, label: pół roku }
  - { id: etap, label: Krok, type: slider, min: 0, max: 4, step: 1, value: 4 }
steps:
  - title: 'Kapitał: 5000 zł'
    text: 'Wpłacamy $5000\ \text{zł}$ – to **kapitał**. Po roku wróci do nas w całości.'
    focus: kapital
    state: { kapital: 5000, stopa: 6, miesiace: 12, etap: 0 }
  - title: Odsetki brutto
    text: 'Bank dopisuje $6\%$ kapitału: $0{,}06 \cdot 5000 = 300\ \text{zł}$. Na tle kapitału to cienki pasek, więc niżej widać go w powiększeniu.'
    focus: odsetki
    state: { kapital: 5000, stopa: 6, miesiace: 12, etap: 1 }
  - title: Podatek tylko od odsetek
    text: '$19\%$ z $300\ \text{zł}$ to $57\ \text{zł}$ – ta część odjeżdża do urzędu skarbowego. Kapitału podatek nie dotyka.'
    focus: podatek
    state: { kapital: 5000, stopa: 6, miesiace: 12, etap: 2 }
  - title: Odsetki netto
    text: 'Zostaje $81\%$ odsetek: $300 - 57 = 243\ \text{zł}$ (albo od razu $300 \cdot 0{,}81$).'
    focus: netto
    state: { kapital: 5000, stopa: 6, miesiace: 12, etap: 3 }
  - title: Po roku
    text: '$5000 + 243 = 5243\ \text{zł}$ – tyle wypłacimy z banku.'
    focus: rachunek
    state: { kapital: 5000, stopa: 6, miesiace: 12, etap: 4 }
  - title: Tylko pół roku
    text: '„$6\%$ w skali roku” to $6\%$ za pełne $12$ miesięcy. Za pół roku: $3\%$, czyli $150\ \text{zł}$ brutto i $150 \cdot 0{,}81 = 121{,}50\ \text{zł}$ na rękę.'
    state: { kapital: 5000, stopa: 6, miesiace: 6, etap: 4 }
parts:
  - id: kapital
    name: Kapitał
    text: 'Pieniądze wpłacone na lokatę. Wracają w całości – podatek ich nie dotyczy.'
  - id: odsetki
    name: Odsetki brutto
    text: 'Wynagrodzenie od banku: procent kapitału za dany czas, jeszcze przed podatkiem.'
  - id: podatek
    name: Podatek od zysków (19%)
    text: 'Bank pobiera $19\%$ **samych odsetek** i przekazuje je do urzędu skarbowego.'
  - id: netto
    name: Odsetki netto
    text: 'To, co zostaje na rękę: $81\%$ odsetek brutto.'
  - id: rachunek
    name: Rachunek
    text: 'Kolejne kroki: odsetki brutto, podatek, odsetki netto i kwota do wypłaty.'
```

```derivation
title: 'Przykład – Lokata roczna krok po kroku'
idea: 'Procent to setna część, więc $6\%$ kapitału to $0{,}06$ razy kapitał – to odsetki. Podatek Belki zabiera $19\%$ samych odsetek, a kapitał zostaje nietknięty. Na koniec dodajemy do kapitału odsetki po podatku.'
steps:
  - text: 'Odsetki brutto to $6\%$ wpłaconego kapitału ($5000\ \text{zł}$):'
    eq: '0{,}06 \cdot 5000\ \text{zł} = 300\ \text{zł}'
    op: 'Obliczamy podatek Belki ($19\%$) od samych odsetek'
    why: 'Podatek dotyczy zysku, a nie naszych własnych pieniędzy: bank przekazuje do urzędu skarbowego $19\%$ zarobionych odsetek, a kapitał pozostaje nietknięty.'
  - eq: '0{,}19 \cdot 300\ \text{zł} = 57\ \text{zł}'
    op: 'Odejmujemy podatek od odsetek brutto'
    why: 'Zostaje realny zysk na rękę, czyli odsetki netto.'
  - eq: '300\ \text{zł} - 57\ \text{zł} = 243\ \text{zł}'
    note: 'Szybciej jednym mnożeniem: $300 \cdot 0{,}81 = 243\ \text{zł}$, bo po odjęciu $19\%$ zostaje $81\%$ odsetek.'
    op: 'Dodajemy odsetki netto do wpłaconego kapitału'
    why: 'Po roku bank oddaje cały kapitał i dokłada do niego zysk po opodatkowaniu.'
final: '5000\ \text{zł} + 243\ \text{zł} = 5243\ \text{zł}'
result: 'Na koncie pojawia się **$5243\ \text{zł}$**, czyli realny zysk to **$243\ \text{zł}$**.'
```

A co, jeśli lokata trwa tylko **pół roku** ($6$ miesięcy), a reklama mówi „$6\%$ w skali roku”? Słowa **„w skali roku”** oznaczają, że $6\%$ przysługuje za pełne $12$ miesięcy. Za pół roku dostajemy połowę tego oprocentowania, czyli $3\%$ (odsetki brutto z $5000\ \text{zł}$ wyniosłyby wtedy $150\ \text{zł}$, a po podatku Belki $150 \cdot 0{,}81 = 121{,}50\ \text{zł}$).

## Kredyt, raty i całkowity koszt kredytu

Gdy pożyczasz pieniądze od banku (albo kupujesz telefon na raty), oddajesz nie tylko pożyczoną kwotę, lecz także opłaty dla banku: **odsetki** oraz często **prowizję** (jednorazową opłatę za udzielenie pożyczki).

```callout
kind: definicja
title: Całkowity koszt kredytu
text: '**Całkowity koszt kredytu** to suma wszystkich dodatkowych pieniędzy, jakie oddajesz ponad pożyczoną kwotę: $\text{całkowity koszt kredytu} = \text{suma wszystkich rat i opłat} - \text{pożyczona kwota}$.'
```

```scene
model: matematyka/lokata-i-podatek
title: Ile naprawdę kosztuje zakup na raty?
caption: 'Każdy jasny klocek to jedna rata, fioletowe – opłaty i odsetki. Niebieska linia to cena gotówką (albo pożyczona kwota). Kliknij ratę albo przesuń suwak, żeby wpłacać raty po kolei.'
height: 460
params: { tryb: kredyt }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    value: smartfon
    options:
      - { value: smartfon, label: smartfon na raty }
      - { value: pozyczka, label: pożyczka z prowizją }
  - { id: zaplacone, label: Wpłacone raty, type: slider, min: 0, max: 12, step: 1, value: 12 }
steps:
  - title: 'Gotówką: 2400 zł'
    text: 'Smartfon kosztuje $2400\ \text{zł}$, gdy płacisz od razu. Niebieska linia zaznacza tę cenę.'
    focus: cena-gotowka
    state: { przyklad: smartfon, zaplacone: 0 }
  - title: Rata po racie
    text: 'Każda rata to $225\ \text{zł}$. Po $6$ ratach wpłacono $6 \cdot 225 = 1350\ \text{zł}$.'
    focus: raty
    state: { przyklad: smartfon, zaplacone: 6 }
  - title: 11. rata przekracza cenę
    text: 'Po $11$ ratach suma ($2475\ \text{zł}$) jest już większa niż cena gotówką – a została jeszcze jedna rata.'
    focus: raty
    state: { przyklad: smartfon, zaplacone: 11 }
  - title: Całkowity koszt kredytu
    text: '$12 \cdot 225 = 2700\ \text{zł}$. To, co wystaje za niebieską linię, to **całkowity koszt kredytu**: $2700 - 2400 = 300\ \text{zł}$, czyli $12{,}5\%$ ceny.'
    focus: koszt
    state: { przyklad: smartfon, zaplacone: 12 }
  - title: Pożyczka z prowizją
    text: 'Bank pożycza $4000\ \text{zł}$. Prowizja $5\%$ to $200\ \text{zł}$, odsetki – $320\ \text{zł}$. Fioletowe kawałki to całkowity koszt kredytu: $520\ \text{zł}$.'
    focus: oplaty
    state: { przyklad: pozyczka, zaplacone: 12 }
  - title: Dwanaście równych rat
    text: 'Do oddania $4520\ \text{zł}$ w $12$ równych ratach: $4520 : 12 \approx 376{,}67\ \text{zł}$.'
    focus: rachunek
    state: { przyklad: pozyczka, zaplacone: 12 }
parts:
  - id: cena-gotowka
    name: Cena gotówką
    text: 'Tyle kosztuje towar przy płatności od razu (w pożyczce: kwota, którą dostajemy z banku).'
  - id: raty
    name: Raty
    text: 'Jedna rata = jeden klocek. Kliknij ratę, żeby zobaczyć, ile wpłacono do tej pory.'
  - id: oplaty
    name: Opłaty i odsetki
    text: 'Prowizja i odsetki – pieniądze oddawane ponad pożyczoną kwotę.'
  - id: koszt
    name: Całkowity koszt kredytu
    text: 'Suma wszystkich rat i opłat minus pożyczona kwota (albo cena gotówką).'
  - id: rachunek
    name: Rachunek
    text: 'Suma rat, koszt kredytu i jego procent ceny.'
```

Sprawdźmy dwie bardzo częste sytuacje z życia:

```derivation
title: 'Przykład 1 – Zakup smartfona na raty w sklepie'
intro: 'Smartfon kosztuje $2400\ \text{zł}$ przy płatności od razu. Sklep proponuje $12$ równych rat po $225\ \text{zł}$.'
idea: 'Sumujemy wszystkie raty i porównujemy z ceną gotówkową – nadwyżka to całkowity koszt kredytu. Żeby wyrazić go w procentach, sprawdzamy, jaką częścią ceny jest ta nadwyżka.'
parts:
  - label: 'Całkowity koszt kredytu'
    steps:
      - text: 'Suma wszystkich rat:'
        eq: '12 \cdot 225\ \text{zł} = 2700\ \text{zł}'
        op: 'Odejmujemy cenę gotówkową ($2400\ \text{zł}$)'
        why: 'Całkowity koszt kredytu to wszystko, co oddajemy ponad cenę, jaką zapłacilibyśmy od razu.'
    final: '2700\ \text{zł} - 2400\ \text{zł} = 300\ \text{zł}'
  - label: 'Koszt kredytu w procentach ceny'
    steps:
      - eq: '\frac{300}{2400} \cdot 100\%'
        op: 'Skracamy ułamek $\frac{300}{2400} = \frac{1}{8}$ i mnożymy przez $100\%$'
        why: 'Ułamek $\frac{300}{2400}$ mówi, jaką częścią ceny jest koszt kredytu; licznik i mianownik dzielimy przez $300$. Mnożenie przez $100\%$ zamienia ułamek na procenty – jedna ósma ze $100\%$ to $12{,}5\%$.'
    final: '\frac{1}{8} \cdot 100\% = 12{,}5\%'
result: 'Całkowity koszt kredytu wynosi **$300\ \text{zł}$**, czyli **$12{,}5\%$** ceny telefonu.'
```

```derivation
title: 'Przykład 2 – Pożyczka z prowizją'
intro: 'Bank pożycza $4000\ \text{zł}$ na rok. Prowizja wynosi $5\%$ pożyczonej kwoty, a łączne odsetki to $320\ \text{zł}$.'
idea: 'Całkowity koszt kredytu to suma wszystkich opłat ponad pożyczoną kwotę: prowizji ($5\%$ pożyczki) i odsetek. Bankowi oddajemy pożyczkę razem z tym kosztem, rozłożoną na $12$ równych rat.'
parts:
  - label: 'Całkowity koszt kredytu'
    steps:
      - text: 'Prowizja to $5\%$ pożyczonej kwoty:'
        eq: '0{,}05 \cdot 4000\ \text{zł} = 200\ \text{zł}'
        op: 'Dodajemy prowizję i odsetki'
        why: 'Wszystkie opłaty ponad pożyczoną kwotę – i prowizja, i odsetki – składają się na całkowity koszt kredytu.'
    final: '200\ \text{zł} + 320\ \text{zł} = 520\ \text{zł}'
  - label: 'Jedna rata miesięczna'
    steps:
      - text: 'Do oddania jest pożyczka razem z kosztem kredytu:'
        eq: '4000\ \text{zł} + 520\ \text{zł} = 4520\ \text{zł}'
        op: 'Dzielimy całą kwotę na $12$ równych rat miesięcznych'
        why: 'Pożyczka jest na rok, czyli na $12$ miesięcy – co miesiąc oddajemy jedną dwunastą całej kwoty.'
    final: '4520\ \text{zł} : 12 \approx 376{,}67\ \text{zł}'
result: 'Całkowity koszt pożyczki to **$520\ \text{zł}$**, a przy $12$ równych ratach jedna rata wynosi około **$376{,}67\ \text{zł}$**.'
```

## Podatek VAT: cena netto a cena brutto

Kiedy kupujesz w sklepie zeszyt, chleb czy słuchawki, na paragonie widzisz **cenę brutto** – czyli cenę, w której zawarty jest już **podatek VAT** (podatek od towarów i usług). Cena bez podatku VAT to **cena netto** (często podawana w hurtowniach i na fakturach między firmami).

W Polsce obowiązują trzy główne stawki podatku VAT:

| stawka VAT | przykłady towarów i usług | mnożnik netto $\to$ brutto | jak wrócić brutto $\to$ netto |
|---|---|---|---|
| **$23\%$** (podstawowa) | elektronika, ubrania, rowery, większość usług | $\cdot 1{,}23$ | $: 1{,}23$ |
| **$8\%$** (obniżona) | leki, posiłki w restauracji, niektóre usługi remontowe | $\cdot 1{,}08$ | $: 1{,}08$ |
| **$5\%$** (najniższa) | podstawowa żywność (chleb, mleko, owoce), książki | $\cdot 1{,}05$ | $: 1{,}05$ |

```scene
model: matematyka/punkty-procentowe
title: Z brutto na netto – baza to cena netto
caption: 'Górny pasek to cena netto (100%), dolny – cena brutto z VAT w tej samej skali. Fioletowy pasek to 1%. Przełącznik pokazuje pułapkę „odejmij 23% od ceny brutto”.'
height: 460
params: { tryb: cofanie, znany: 123, wartosc: 369, nazwaCalosci: 'cena netto', nazwaZnana: 'cena brutto (VAT 23%)', zmianaOpis: '+23% VAT' }
controls:
  - { id: etap, label: Krok rozwiązania, type: slider, min: 0, max: 3, step: 1, value: 3 }
  - { id: pulapka, label: Pokaż pułapkę, type: toggle, value: false }
steps:
  - title: Netto to 100%
    text: 'Bazą jest zawsze **cena netto** – bez podatku. VAT $23\%$ dokłada się do niej, więc cena brutto to $123\%$ ceny netto.'
    focus: calosc
    state: { etap: 0, pulapka: false }
  - title: 'Głośnik: 369 zł brutto'
    text: '$369\ \text{zł}$ to $123\%$ – pasek wystaje za linię $100\%$ o kawałek VAT.'
    focus: znane
    state: { etap: 0, pulapka: false }
  - title: 'Pułapka: −23% od brutto'
    text: 'Odjęcie $23\%$ od $369\ \text{zł}$ daje $284{,}13\ \text{zł}$ – za mało, bo $23\%$ policzono od ceny brutto, a nie od netto.'
    focus: pulapka
    state: { etap: 0, pulapka: true }
  - title: Przez 1% do ceny netto
    text: '$1\% = 369 : 123 = 3\ \text{zł}$, więc cena netto to $300\ \text{zł}$ (krócej: $369 : 1{,}23$). Sam VAT: $369 - 300 = 69\ \text{zł}$.'
    focus: calosc
    state: { etap: 2, pulapka: false }
  - title: Sprawdzenie
    text: '$300 \cdot 1{,}23 = 369\ \text{zł}$ – zgadza się.'
    focus: sprawdzenie
    state: { etap: 3, pulapka: false }
  - title: Książka z VAT 5%
    text: 'Brutto $42\ \text{zł}$ to $105\%$ ceny netto: $42 : 1{,}05 = 40\ \text{zł}$, a VAT to $2\ \text{zł}$.'
    state: { znany: 105, wartosc: 42, nazwaZnana: 'cena brutto (VAT 5%)', zmianaOpis: '+5% VAT', etap: 3, pulapka: false }
parts:
  - id: calosc
    name: Cena netto = 100%
    text: 'Cena bez podatku VAT. Od niej liczymy procent podatku.'
  - id: znane
    name: Cena brutto
    text: 'Cena z VAT: przy stawce $23\%$ to $123\%$ ceny netto.'
  - id: jeden-procent
    name: Jeden procent
    text: 'Cenę brutto dzielimy przez $123$ – dostajemy $1\%$ ceny netto.'
  - id: pulapka
    name: Pułapka
    text: 'Odejmowanie $23\%$ od ceny brutto liczy podatek od złej bazy.'
  - id: sprawdzenie
    name: Rachunek i sprawdzenie
    text: 'Z brutto na netto dzielimy przez $1{,}23$, a na koniec sprawdzamy mnożeniem.'
```

Najważniejsza zasada: **ceną bazową ($100\%$) jest ZAWSZE cena netto!**

- **Z netto na brutto:** Laptop kosztuje $2000\ \text{zł}$ netto (VAT $23\%$). Cena brutto to $2000 \cdot 1{,}23 = 2460\ \text{zł}$ (sam VAT wynosi $460\ \text{zł}$).
- **Z brutto na netto (uwaga na pułapkę!):** Głośnik w sklepie kosztuje $369\ \text{zł}$ brutto (VAT $23\%$). Nie wolno odejmować $23\%$ od $369\ \text{zł}$!

```derivation
title: 'Przykład – Obliczanie ceny netto głośnika (VAT 23%)'
idea: 'Bazą ($100\%$) jest cena netto, a VAT $23\%$ dokłada się do niej: cena brutto ($369\ \text{zł}$) to $123\% = 1{,}23$ ceny netto. Skoro do ceny brutto doszło się mnożeniem przez $1{,}23$, wracamy dzieleniem przez $1{,}23$ – a nie odejmowaniem $23\%$ od $369\ \text{zł}$.'
parts:
  - label: 'Cena netto'
    task: '\text{cena netto} = \text{cena brutto} : 1{,}23'
    steps:
      - eq: '369 : 1{,}23'
        op: 'Przesuwamy przecinek o dwa miejsca w prawo w obu liczbach'
        why: 'Iloraz się nie zmienia, gdy obie liczby pomnożymy przez to samo – tak jak $6 : 2 = 60 : 20$. Mnożąc przez $100$, pozbywamy się przecinka w dzielniku.'
      - eq: '36\,900 : 123 = 300'
    final: '369\ \text{zł} : 1{,}23 = 300\ \text{zł}'
  - label: 'Kwota podatku VAT'
    idea: 'Cena brutto to cena netto plus podatek, więc sam VAT to różnica tych cen.'
    steps:
      - eq: '369\ \text{zł} - 300\ \text{zł} = 69\ \text{zł}'
        note: 'Sprawdzenie w przód: $300\ \text{zł} \cdot 1{,}23 = 369\ \text{zł}$ – podzieliliśmy przez właściwą liczbę.'
    final: '\text{VAT} = 69\ \text{zł}'
```

Podobnie dla książki za $42\ \text{zł}$ brutto (VAT $5\%$): cena netto to $42 : 1{,}05 = 40\ \text{zł}$, a podatek VAT wynosi $2\ \text{zł}$.

## Podatek dochodowy PIT w skrócie (z kalkulatorem)

Osoby pracujące płacą **podatek dochodowy PIT** od swojego rocznego dochodu. W podstawowej skali podatkowej w Polsce obowiązuje bardzo ważna rzecz – **kwota wolna od podatku**, która wynosi **$30\,000\ \text{zł}$** rocznie. Oznacza to, że od pierwszych $30\,000\ \text{zł}$ dochodu nie płaci się podatku PIT wcale!

Dla dochodów pomiędzy $30\,000\ \text{zł}$ a $120\,000\ \text{zł}$ rocznie stawka podatku wynosi **$12\%$ od nadwyżki ponad $30\,000\ \text{zł}$**:

```scene
model: matematyka/lokata-i-podatek
title: Kwota wolna i podatek od nadwyżki
caption: 'Pasek to roczny dochód na osi złotych. Fioletowy pasek na dole to podatek: jego wysokość to stawka (12% albo 32%), więc jego pole odpowiada kwocie podatku. Uproszczony model z lekcji (bez składek i ulg).'
height: 440
params: { tryb: pit }
controls:
  - { id: dochod, label: Dochód roczny, type: slider, min: 0, max: 150000, step: 5000, value: 75000, unit: zł }
  - { id: etap, label: Krok, type: slider, min: 0, max: 2, step: 1, value: 2 }
steps:
  - title: Dochód pani Marty
    text: 'Pani Marta osiągnęła w roku $75\,000\ \text{zł}$ dochodu do opodatkowania. Pasek to cały ten dochód.'
    state: { dochod: 75000, etap: 0 }
  - title: Kwota wolna
    text: 'Pierwsze $30\,000\ \text{zł}$ to **kwota wolna** – od tej części podatek wynosi $0\ \text{zł}$.'
    focus: kwota-wolna
    state: { dochod: 75000, etap: 1 }
  - title: Nadwyżka
    text: 'Opodatkowana jest tylko nadwyżka: $75\,000 - 30\,000 = 45\,000\ \text{zł}$.'
    focus: nadwyzka
    state: { dochod: 75000, etap: 1 }
  - title: 12% od nadwyżki
    text: 'Fioletowy pasek ma wysokość $12\%$ paska dochodu: $0{,}12 \cdot 45\,000 = 5400\ \text{zł}$ podatku.'
    focus: podatek-pit
    state: { dochod: 75000, etap: 2 }
  - title: Ponad 120 000 zł
    text: 'Stawka $32\%$ dotyczy **tylko** części ponad $120\,000\ \text{zł}$ – pasek podatku pod resztą dochodu się nie zmienia. Dlatego wyższy dochód zawsze zostawia więcej na rękę.'
    focus: prog
    state: { dochod: 140000, etap: 2 }
  - title: Twoja kolej
    text: 'Ile podatku zapłaci osoba z dochodem $35\,000\ \text{zł}$? Policz, a potem przesuń suwak „Krok” i sprawdź.'
    state: { dochod: 35000, etap: 0 }
parts:
  - id: kwota-wolna
    name: Kwota wolna
    text: 'Pierwsze $30\,000\ \text{zł}$ dochodu w roku – bez podatku.'
  - id: nadwyzka
    name: Nadwyżka do 120 000 zł
    text: 'Część dochodu ponad kwotę wolną – od niej podatek $12\%$.'
  - id: prog
    name: Próg 120 000 zł
    text: 'Od części dochodu ponad $120\,000\ \text{zł}$ stawka wynosi $32\%$ – tylko od tej części.'
  - id: podatek-pit
    name: Podatek
    text: 'Wysokość fioletowego paska to stawka, a jego pole – kwota podatku.'
  - id: rachunek
    name: Rachunek
    text: 'Najpierw odejmujemy kwotę wolną, potem liczymy procent od nadwyżki.'
```

```derivation
title: 'Przykład – Podatek PIT pani Marty (z pomocą kalkulatora)'
intro: 'Pani Marta osiągnęła w roku dochód do opodatkowania w wysokości $75\,000\ \text{zł}$. Ile wyniesie jej podatek PIT?'
idea: 'Od pierwszych $30\,000\ \text{zł}$ (kwota wolna) podatku nie płaci się wcale. Stawka $12\%$ dotyczy tylko nadwyżki ponad tę kwotę: najpierw liczymy nadwyżkę, potem bierzemy z niej $12\%$, czyli mnożymy ją przez $0{,}12$.'
steps:
  - text: 'Odejmujemy kwotę wolną ($30\,000\ \text{zł}$), bo tylko pozostała część jest opodatkowana:'
    eq: '75\,000\ \text{zł} - 30\,000\ \text{zł} = 45\,000\ \text{zł}'
    op: 'Obliczamy $12\%$ z tej nadwyżki'
    why: '$12\% = \frac{12}{100} = 0{,}12$, więc $12\%$ liczby to ta liczba razy $0{,}12$. W pierwszym progu podatkowym stawka dotyczy wyłącznie nadwyżki ponad $30\,000\ \text{zł}$.'
final: '0{,}12 \cdot 45\,000\ \text{zł} = 5400\ \text{zł}'
result: 'Roczny podatek PIT pani Marty wyniesie **$5400\ \text{zł}$**.'
```

```callout
kind: wskazowka
title: Czy wyższy próg podatkowy może „zabrać” całą podwyżkę?
text: 'Częsty mit mówi: „Lepiej nie przekraczać $120\,000\ \text{zł}$, bo wtedy od wszystkiego zapłacisz $32\%$!”. To nieprawda! Wyższa stawka ($32\%$) dotyczy **wyłącznie nadwyżki ponad $120\,000\ \text{zł}$**. Od kwoty do $120\,000\ \text{zł}$ podatek nie rośnie ani o grosz, więc podwyżka ZAWSZE oznacza więcej pieniędzy na rękę.'
```

## Poćwicz finanse na przykładach

```match
title: Połącz pojęcie finansowe z jego właściwym sensem
pairs:
  - { left: 'podatek Belki ($19\%$)', right: 'podatek pobierany wyłącznie od odsetek zarobionych na lokacie' }
  - { left: 'cena netto', right: 'cena towaru bez podatku VAT (zawsze stanowi $100\%$)' }
  - { left: 'cena brutto', right: 'cena dla kupującego w sklepie, zawierająca już podatek VAT' }
  - { left: 'całkowity koszt kredytu', right: 'różnica między sumą wszystkich rat i opłat a pożyczoną kwotą' }
  - { left: 'kwota wolna od podatku', right: 'część rocznego dochodu ($30\,000\ \text{zł}$), od której podatek PIT wynosi $0\ \text{zł}$' }
```

```reveal
title: 'Zadanie 1: Roczna lokata oszczędnościowa'
prompt: 'Wpłacasz $2000\ \text{zł}$ na roczną lokatę z oprocentowaniem $5\%$ w skali roku. Oblicz odsetki brutto, podatek Belki ($19\%$) oraz kwotę, którą odbierzesz z banku po roku.'
hint: 'Najpierw policz $5\%$ z $2000\ \text{zł}$, a potem pomnóż otrzymane odsetki przez $0{,}19$ (podatek) i odejmij go od odsetek brutto.'
idea: 'Odsetki to $5\%$ kapitału, czyli $0{,}05$ razy kapitał. Podatek Belki to $19\%$ samych odsetek – wpłaconego kapitału nie dotyczy. Po roku odbieramy kapitał i odsetki po podatku.'
parts:
  - label: 'a) Odsetki brutto'
    idea: 'Procent to setna część: $5\% = \frac{5}{100} = 0{,}05$.'
    final: '0{,}05 \cdot 2000\ \text{zł} = 100\ \text{zł}'
  - label: 'b) Podatek Belki'
    idea: 'Podatek od zysków kapitałowych jest pobierany wyłącznie od zarobionych odsetek ($100\ \text{zł}$), a nie od wpłaconego kapitału.'
    final: '0{,}19 \cdot 100\ \text{zł} = 19\ \text{zł}'
  - label: 'c) Kwota do wypłaty po roku'
    steps:
      - text: 'Odsetki netto – to, co zostaje z odsetek po podatku:'
        eq: '100\ \text{zł} - 19\ \text{zł} = 81\ \text{zł}'
        op: 'Dodajemy odsetki netto do wpłaconego kapitału ($2000\ \text{zł}$)'
        why: 'Po roku bank oddaje cały kapitał i dokłada do niego zysk po opodatkowaniu.'
    final: '2000\ \text{zł} + 81\ \text{zł} = 2081\ \text{zł}'
result: 'Na rękę zostaje **$81\ \text{zł}$** odsetek (odsetki netto), a z banku odbierasz **$2081\ \text{zł}$**.'
```

```reveal
title: 'Zadanie 2: Faktura za remont z VAT 8%'
prompt: 'Usługa malowania mieszkania kosztowała $1620\ \text{zł}$ brutto, przy stawce podatku VAT równej $8\%$. Ile wyniosła cena netto tej usługi, a ile sam podatek VAT?'
hint: 'Cena brutto to $108\% = 1{,}08$ ceny netto. Użyj kalkulatora i podziel $1620$ przez $1{,}08$.'
idea: 'Bazą ($100\%$) jest cena netto, a VAT $8\%$ dokłada się do niej, więc cena brutto to $108\% = 1{,}08$ ceny netto. Do ceny netto wracamy działaniem odwrotnym – dzieleniem przez $1{,}08$.'
parts:
  - label: 'a) Cena netto'
    steps:
      - eq: '1620\ \text{zł} : 1{,}08'
        op: 'Dzielimy (z kalkulatorem)'
        why: 'Do ceny brutto doszło się mnożeniem przez $1{,}08$, więc cofamy je dzieleniem. Odjęcie $8\%$ od $1620\ \text{zł}$ dałoby zły wynik, bo $8\%$ liczono od ceny netto, a nie od brutto.'
    final: '1620\ \text{zł} : 1{,}08 = 1500\ \text{zł}'
  - label: 'b) Podatek VAT'
    idea: 'Cena brutto to cena netto plus podatek, więc sam VAT to różnica tych cen.'
    steps:
      - eq: '1620\ \text{zł} - 1500\ \text{zł} = 120\ \text{zł}'
        note: 'Sprawdzenie: $8\%$ ceny netto to $1500\ \text{zł} \cdot 0{,}08 = 120\ \text{zł}$, a razem $1500\ \text{zł} + 120\ \text{zł} = 1620\ \text{zł}$ – wszystko się zgadza!'
    final: '\text{VAT} = 120\ \text{zł}'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Wpłacamy $4000\ \text{zł}$ na roczną lokatę oprocentowaną na $5\%$ w skali roku. Ile wyniosą odsetki NETTO (po potrąceniu $19\%$ podatku Belki)?'
    options:
      - text: '$162\ \text{zł}$'
        correct: true
      - text: '$200\ \text{zł}$'
        feedback: '$200\ \text{zł}$ to odsetki brutto (przed podatkiem). Odejmujemy jeszcze $19\%$ podatku Belki: $200 \cdot 0{,}81 = 162\ \text{zł}$.'
      - text: '$181\ \text{zł}$'
        feedback: 'Podatek $19\%$ liczony jest od $200\ \text{zł}$, więc wynosi $38\ \text{zł}$ (a nie $19\ \text{zł}$!). Zostaje $200 - 38 = 162\ \text{zł}$.'
      - text: '$760\ \text{zł}$'
        feedback: 'To byłoby $19\%$ od całego kapitału! Podatek Belki płaci się wyłącznie od odsetek ($200\ \text{zł}$), nigdy od wpłaconego kapitału.'
    explanation: |
      Najpierw obliczamy odsetki brutto ($5\%$ z $4000\ \text{zł}$):

      $$
      0{,}05 \cdot 4000\ \text{zł} = 200\ \text{zł}
      $$

      Po potrąceniu $19\%$ podatku zostaje $81\%$ odsetek brutto:

      $$
      0{,}81 \cdot 200\ \text{zł} = 162\ \text{zł}
      $$
  - question: 'Rower kosztuje $1800\ \text{zł}$, a sklep oferuje zakup na $10$ rat po $198\ \text{zł}$. Ile wynosi całkowity koszt tego kredytu ratalnego?'
    options:
      - text: '$180\ \text{zł}$'
        correct: true
      - text: '$1980\ \text{zł}$'
        feedback: '$1980\ \text{zł}$ to łączna kwota wszystkich rat. Całkowity koszt kredytu to nadwyżka ponad cenę roweru: $1980 - 1800 = 180\ \text{zł}$.'
      - text: '$198\ \text{zł}$'
        feedback: '$198\ \text{zł}$ to wysokość jednej raty. Policz sumę $10$ rat ($1980\ \text{zł}$) i odejmij cenę gotówkową ($1800\ \text{zł}$).'
      - text: '$18\ \text{zł}$'
        feedback: 'Tyle dopłacasz w jednej racie ($198 - 180 = 18\ \text{zł}$). Przy $10$ ratach daje to $180\ \text{zł}$.'
    explanation: |
      Obliczamy łączną sumę wszystkich $10$ rat:

      $$
      10 \cdot 198\ \text{zł} = 1980\ \text{zł}
      $$

      Odejmujemy cenę roweru przy płatności gotówką:

      $$
      1980\ \text{zł} - 1800\ \text{zł} = 180\ \text{zł}
      $$
  - question: 'Cena netto monitora wynosi $1000\ \text{zł}$, a stawka podatku VAT to $23\%$. Ile wynosi cena brutto monitora?'
    options:
      - text: '$1230\ \text{zł}$'
        correct: true
      - text: '$770\ \text{zł}$'
        feedback: 'Podatek VAT doliczamy do ceny netto, nie odejmujemy go! $1000 \cdot 1{,}23 = 1230\ \text{zł}$.'
      - text: '$1023\ \text{zł}$'
        feedback: '$23\%$ z $1000\ \text{zł}$ to $230\ \text{zł}$, a nie $23\ \text{zł}$. Razem $1230\ \text{zł}$.'
      - text: '$123\ \text{zł}$'
        feedback: 'Pamiętaj, że $100\% + 23\% = 123\%$ (czyli $1{,}23$), więc $1000 \cdot 1{,}23 = 1230\ \text{zł}$.'
  - question: 'Cena brutto roweru (ze stawką VAT $23\%$) wynosi $2460\ \text{zł}$. Ile wynosi cena netto tego roweru?'
    options:
      - text: '$2000\ \text{zł}$'
        correct: true
      - text: '$1894{,}20\ \text{zł}$'
        feedback: 'Nie wolno odejmować $23\%$ od ceny brutto! Cena brutto to $123\%$ ceny netto, więc dzielimy: $2460 : 1{,}23 = 2000\ \text{zł}$.'
      - text: '$2437\ \text{zł}$'
        feedback: 'Stawka $23\%$ to procent ceny netto, a nie kwota $23\ \text{zł}$. Oblicz $2460 : 1{,}23$.'
      - text: '$2100\ \text{zł}$'
        feedback: 'Sprawdź w przód: $2100 \cdot 1{,}23 = 2583\ \text{zł}$, a miało być $2460\ \text{zł}$. Podziel dokładnie: $2460 : 1{,}23 = 2000\ \text{zł}$.'
    explanation: |
      Cena brutto z VAT $23\%$ stanowi $123\%$ (czyli $1{,}23$) ceny netto, dlatego dzielimy:

      $$
      2460\ \text{zł} : 1{,}23 = 2000\ \text{zł}
      $$

      Sprawdzenie: $2000 \cdot 1{,}23 = 2460\ \text{zł}$.
  - question: 'Przy kwocie wolnej $30\,000\ \text{zł}$ i stawce podatku PIT równej $12\%$ jaki roczny podatek zapłaci osoba o dochodzie $50\,000\ \text{zł}$?'
    options:
      - text: '$2400\ \text{zł}$'
        correct: true
      - text: '$6000\ \text{zł}$'
        feedback: 'Tu policzono $12\%$ od całego dochodu bez odjęcia kwoty wolnej! Opodatkowana jest tylko nadwyżka: $50\,000 - 30\,000 = 20\,000\ \text{zł}$, a $12\%$ z niej to $2400\ \text{zł}$.'
      - text: '$3600\ \text{zł}$'
        feedback: '$3600\ \text{zł}$ to $12\%$ z kwoty wolnej ($30\,000\ \text{zł}$). Podatek płaci się od nadwyżki $20\,000\ \text{zł}$, czyli $0{,}12 \cdot 20\,000 = 2400\ \text{zł}$.'
      - text: '$1200\ \text{zł}$'
        feedback: 'Nadwyżka ponad kwotę wolną wynosi $20\,000\ \text{zł}$, więc podatek to $0{,}12 \cdot 20\,000 = 2400\ \text{zł}$.'
    explanation: |
      Najpierw odejmujemy kwotę wolną od rocznego dochodu:

      $$
      50\,000\ \text{zł} - 30\,000\ \text{zł} = 20\,000\ \text{zł}
      $$

      Od tej nadwyżki liczymy $12\%$ podatku PIT:

      $$
      0{,}12 \cdot 20\,000\ \text{zł} = 2400\ \text{zł}
      $$
```

## Podsumowanie

- Na **rocznej lokacie** zysk na rękę (odsetki netto) wynosi **$81\%$ odsetek brutto**, bo bank pobiera $19\%$ podatku Belki wyłącznie od odsetek.
- **Całkowity koszt kredytu** to wszystkie dodatkowe opłaty (odsetki, prowizje), czyli różnica między sumą spłaconych pieniędzy a pożyczoną kwotą.
- W podatku **VAT** bazą ($100\%$) jest zawsze **cena netto**: z netto na brutto mnożymy (np. przez $1{,}23$), a z brutto na netto dzielimy (np. przez $1{,}23$).
- W podatku **PIT** od dochodu najpierw odejmujemy **kwotę wolną ($30\,000\ \text{zł}$)**, a dopiero od nadwyżki liczymy $12\%$.
