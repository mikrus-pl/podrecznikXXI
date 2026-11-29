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

```steps
title: 'Lokata 5000 zł na 6% w skali roku – krok po kroku'
steps:
  - icon: 💰
    title: 'Krok 1: Odsetki brutto (przed podatkiem)'
    text: 'Liczymy $6\%$ z wpłaconego kapitału: $0{,}06 \cdot 5000 = 300\ \text{zł}$. Tyle zarobiłaby lokata, gdyby nie było podatku.'
  - icon: 🏛️
    title: 'Krok 2: Podatek Belki (19% od samych odsetek)'
    text: 'Liczymy $19\%$ z kwoty $300\ \text{zł}$: $0{,}19 \cdot 300 = 57\ \text{zł}$. Tę kwotę bank przekazuje do urzędu skarbowego.'
  - icon: 💵
    title: 'Krok 3: Odsetki netto (zysk na rękę)'
    text: 'Odejmujemy podatek od odsetek brutto: $300 - 57 = 243\ \text{zł}$. (Szybciej jednym mnożeniem: $300 \cdot 0{,}81 = 243\ \text{zł}$!)'
  - icon: 🏦
    title: 'Krok 4: Łączna kwota do wypłaty po roku'
    text: 'Do początkowego kapitału dodajemy odsetki netto: $5000 + 243 = 5243\ \text{zł}$.'
done: Na koncie pojawia się 5243 zł, czyli realny zysk to 243 zł.
```

A co, jeśli lokata trwa tylko **pół roku** ($6$ miesięcy), a reklama mówi „$6\%$ w skali roku”? Słowa **„w skali roku”** oznaczają, że $6\%$ przysługuje za pełne $12$ miesięcy. Za pół roku dostajemy połowę tego oprocentowania, czyli $3\%$ (odsetki brutto z $5000\ \text{zł}$ wyniosłyby wtedy $150\ \text{zł}$, a po podatku Belki $150 \cdot 0{,}81 = 121{,}50\ \text{zł}$).

## Kredyt, raty i całkowity koszt kredytu

Gdy pożyczasz pieniądze od banku (albo kupujesz telefon na raty), oddajesz nie tylko pożyczoną kwotę, lecz także opłaty dla banku: **odsetki** oraz często **prowizję** (jednorazową opłatę za udzielenie pożyczki).

```callout
kind: definicja
title: Całkowity koszt kredytu
text: '**Całkowity koszt kredytu** to suma wszystkich dodatkowych pieniędzy, jakie oddajesz ponad pożyczoną kwotę: $\text{całkowity koszt kredytu} = \text{suma wszystkich rat i opłat} - \text{pożyczona kwota}$.'
```

Sprawdźmy dwie bardzo częste sytuacje z życia:

1. **Zakup na raty w sklepie:** Smartfon kosztuje $2400\ \text{zł}$ przy płatności od razu. Sklep proponuje $12$ równych rat po $225\ \text{zł}$.
   - Suma wszystkich rat: $12 \cdot 225 = 2700\ \text{zł}$.
   - Całkowity koszt kredytu: $2700 - 2400 = 300\ \text{zł}$.
   - Jaki to procent ceny telefonu? $\frac{300}{2400} \cdot 100\% = \frac{1}{8} \cdot 100\% = 12{,}5\%$.
2. **Pożyczka z prowizją:** Bank pożycza $4000\ \text{zł}$ na rok. Prowizja wynosi $5\%$ pożyczonej kwoty, a łączne odsetki to $320\ \text{zł}$.
   - Prowizja: $0{,}05 \cdot 4000 = 200\ \text{zł}$.
   - Całkowity koszt kredytu: $200 + 320 = 520\ \text{zł}$.
   - Łącznie do spłaty: $4000 + 520 = 4520\ \text{zł}$.
   - Przy $12$ równych ratach (z wliczoną prowizją) jedna rata wynosi $4520 : 12 \approx 376{,}67\ \text{zł}$.

## Podatek VAT: cena netto a cena brutto

Kiedy kupujesz w sklepie zeszyt, chleb czy słuchawki, na paragonie widzisz **cenę brutto** – czyli cenę, w której zawarty jest już **podatek VAT** (podatek od towarów i usług). Cena bez podatku VAT to **cena netto** (często podawana w hurtowniach i na fakturach między firmami).

W Polsce obowiązują trzy główne stawki podatku VAT:

| stawka VAT | przykłady towarów i usług | mnożnik netto $\to$ brutto | jak wrócić brutto $\to$ netto |
|---|---|---|---|
| **$23\%$** (podstawowa) | elektronika, ubrania, rowery, większość usług | $\cdot 1{,}23$ | $: 1{,}23$ |
| **$8\%$** (obniżona) | leki, posiłki w restauracji, niektóre usługi remontowe | $\cdot 1{,}08$ | $: 1{,}08$ |
| **$5\%$** (najniższa) | podstawowa żywność (chleb, mleko, owoce), książki | $\cdot 1{,}05$ | $: 1{,}05$ |

Najważniejsza zasada: **ceną bazową ($100\%$) jest ZAWSZE cena netto!**

- **Z netto na brutto:** Laptop kosztuje $2000\ \text{zł}$ netto (VAT $23\%$).
  Cena brutto: $2000 \cdot 1{,}23 = 2460\ \text{zł}$ (sam VAT to $460\ \text{zł}$).
- **Z brutto na netto (uwaga na pułapkę!):** Głośnik w sklepie kosztuje $369\ \text{zł}$ brutto (VAT $23\%$). Ile wynosi cena netto?
  Nie wolno odejmować $23\%$ od $369\ \text{zł}$! Cena brutto to $123\% = 1{,}23$ ceny netto, więc **dzielimy przez $1{,}23$**:
  $$369 : 1{,}23 = 300\ \text{zł}$$
  Sam podatek VAT to $369 - 300 = 69\ \text{zł}$. Sprawdźmy w przód: $300 \cdot 1{,}23 = 369\ \text{zł}$!

Podobnie dla książki za $42\ \text{zł}$ brutto (VAT $5\%$): cena netto to $42 : 1{,}05 = 40\ \text{zł}$, a podatek VAT wynosi $2\ \text{zł}$.

## Podatek dochodowy PIT w skrócie (z kalkulatorem)

Osoby pracujące płacą **podatek dochodowy PIT** od swojego rocznego dochodu. W podstawowej skali podatkowej w Polsce obowiązuje bardzo ważna rzecz – **kwota wolna od podatku**, która wynosi **$30\,000\ \text{zł}$** rocznie. Oznacza to, że od pierwszych $30\,000\ \text{zł}$ dochodu nie płaci się podatku PIT wcale!

Dla dochodów pomiędzy $30\,000\ \text{zł}$ a $120\,000\ \text{zł}$ rocznie stawka podatku wynosi **$12\%$ od nadwyżki ponad $30\,000\ \text{zł}$**:

*Przykład (z pomocą kalkulatora):* Pani Marta osiągnęła w roku dochód do opodatkowania w wysokości $75\,000\ \text{zł}$. Ile wyniesie jej podatek PIT?

1. Odejmujemy kwotę wolną: $75\,000 - 30\,000 = 45\,000\ \text{zł}$ (tylko ta część jest opodatkowana!).
2. Liczymy $12\%$ z tej nadwyżki: $0{,}12 \cdot 45\,000 = 5400\ \text{zł}$.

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
answer: 'Odsetki brutto: $0{,}05 \cdot 2000 = 100\ \text{zł}$. Podatek Belki: $0{,}19 \cdot 100 = 19\ \text{zł}$. Odsetki netto: $100 - 19 = 81\ \text{zł}$. Łączna kwota po roku: $2000 + 81 = 2081\ \text{zł}$.'
```

```reveal
title: 'Zadanie 2: Faktura za remont z VAT 8%'
prompt: 'Usługa malowania mieszkania kosztowała $1620\ \text{zł}$ brutto, przy stawce podatku VAT równej $8\%$. Ile wyniosła cena netto tej usługi, a ile sam podatek VAT?'
hint: 'Cena brutto to $108\% = 1{,}08$ ceny netto. Użyj kalkulatora i podziel $1620$ przez $1{,}08$.'
answer: 'Cena netto: $1620 : 1{,}08 = 1500\ \text{zł}$. Podatek VAT: $1620 - 1500 = 120\ \text{zł}$. Sprawdzenie: $1500 \cdot 0{,}08 = 120\ \text{zł}$, $1500 + 120 = 1620\ \text{zł}$.'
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
  - question: 'Cena netto monitora wynosi $1000\ \text{zł}$, a stawka podatku VAT to $23\%$. Ile wynosi cena brutto monitora?'
    options:
      - text: '$1230\ \text{zł}$'
        correct: true
      - text: '$770\ \text{zł}$'
        feedback: 'Podatek VAT doliczamy do ceny netto, nie odejmujemy go! $1000 \cdot 1{,}23 = 1230\ \text{zł}$.'
      - text: '$1023\ \text{zł}$'
        feedback: '$23\%$ z $1000\ \text{zł}$ to $230\ \text{zł}$, a nie $23\ \text{zł}$. Razem $1230\ \text{zł}$.'
      - text: '$123\ \text{zł}$'
        feedback: 'Pamiętaj, że $100\% + 23\% = 123\% = 1{,}23$, więc $1000 \cdot 1{,}23 = 1230\ \text{zł}$.'
  - question: 'Cena brutto roweru (ze stawką VAT $23\%$) wynosi $2460\ \text{zł}$. Ile wynosi cena netto tego roweru?'
    options:
      - text: '$2000\ \text{zł}$'
        correct: true
      - text: '$1894{,}20\ \text{zł}$'
        feedback: 'Nie wolno odejmować $23\%$ od ceny brutto! Cena brutto to $123\%$ ceny netto, więc dzielimy: $2460 : 1{,}23 = 2000\ \text{zł}$.'
      - text: '$2437\ \text{zł}$'
        feedback: 'Stawka $23\%$ to procent ceny netto, a nie kwota $23\ \text{zł}$. Oblicz $2460 : 1{,}23$.'
      - text: '$2100\ \text{zł}$'
        feedback: 'Sprawdź w przód: $2100 \cdot 1{,}23 = 2583\ \text{zł} \neq 2460\ \text{zł}$. Podziel dokładnie $2460 : 1{,}23 = 2000\ \text{zł}$.'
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
```

## Podsumowanie

- Na **rocznej lokacie** zysk na rękę (odsetki netto) wynosi **$81\%$ odsetek brutto**, bo bank pobiera $19\%$ podatku Belki wyłącznie od odsetek.
- **Całkowity koszt kredytu** to wszystkie dodatkowe opłaty (odsetki, prowizje), czyli różnica między sumą spłaconych pieniędzy a pożyczoną kwotą.
- W podatku **VAT** bazą ($100\%$) jest zawsze **cena netto**: z netto na brutto mnożymy (np. przez $1{,}23$), a z brutto na netto dzielimy (np. przez $1{,}23$).
- W podatku **PIT** od dochodu najpierw odejmujemy **kwotę wolną ($30\,000\ \text{zł}$)**, a dopiero od nadwyżki liczymy $12\%$.
