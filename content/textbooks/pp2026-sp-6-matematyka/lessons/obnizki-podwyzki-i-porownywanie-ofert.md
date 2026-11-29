---
title: "Rabaty, ceny jednostkowe i pułapki promocji"
requirements: ["kl4-6.1.34", "kl4-6.1.35", "kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - 'obliczysz cenę po rabacie oraz po podwyżce dwoma wygodnymi sposobami,'
  - 'wyjaśnisz, dlaczego obniżka i podwyżka o ten sam procent nie znoszą się wzajemnie,'
  - 'obliczysz cenę jednostkową (za 1 kg, 1 l lub 100 g) i uczciwie porównasz opakowania różnej wielkości,'
  - 'przeliczysz popularne promocje („3 w cenie 2”, „drugi 50% taniej”) na realny koszt jednej sztuki.'
keywords: [rabat, obniżka, podwyżka, cena jednostkowa, promocja, porównywanie ofert, opłacalność]
---

## Czy wielki czerwony napis zawsze oznacza okazję?

Stoisz przy sklepowej półce. Z jednej strony kusi baner: **„DRUGI PRODUKT 50% TANIEJ!”**. Kawałek dalej leży wielopack **„3 w cenie 2”**, a obok stoją dwa pudełka płatków owsianych: małe $250\ \text{g}$ za $6{,}50\ \text{zł}$, duże $500\ \text{g}$ za $12{,}00\ \text{zł}$ i wielkie „rodzinne XXL” $750\ \text{g}$ za $18{,}75\ \text{zł}$.

Sklepy projektują etykiety tak, żebyśmy kupowali pod wpływem emocji. Na szczęście z kilkoma prostymi rachunkami z matematyki w kilka sekund przejrzysz każdą promocję na wylot!

## Cena po rabacie i po podwyżce – dwa sposoby

Gdy cena spada o pewien procent, mówimy o **obniżce** lub **rabacie**. Gdy rośnie – o **podwyżce**.

Sprawdźmy na przykładzie: plecak kosztował $180\ \text{zł}$, a sklep daje rabat **$25\%$**. Ile zapłacisz przy kasie?

- **Sposób 1 (najpierw policz rabat, potem odejmij):**
  - Rabat: $25\%$ ze $180\ \text{zł} = 180 : 4 = 45\ \text{zł}$.
  - Cena po rabacie: $180 - 45 = \mathbf{135\ \text{zł}}$.

- **Sposób 2 (policz od razu, ile procent ceny zostało!):**
  - Skoro odjęto $25\%$, płacisz $100\% - 25\% = 75\%$ starej ceny.
  - $75\%$ ze $180\ \text{zł} = \frac{3}{4} \cdot 180 = 3 \cdot 45 = \mathbf{135\ \text{zł}}$.

Dokładnie tak samo działają podwyżki: bilet na basen kosztował $20\ \text{zł}$ i zdrożał o **$15\%$**. Ponieważ $15\%$ z $20\ \text{zł}$ to $2 + 1 = 3\ \text{zł}$, nowa cena wynosi $20 + 3 = \mathbf{23\ \text{zł}}$ (czyli $115\%$ starej ceny).

```callout
kind: uwaga
title: Słynna pułapka dwóch zmian procentowych z rzędu!
text: |-
  Kurtka kosztowała **$200\ \text{zł}$**. Najpierw staniała o $20\%$, a po tygodniu jej cenę podniesiono o $20\%$. Czy wróciła do $200\ \text{zł}$? **Nie!**

  1. Po obniżce o $20\%$: $20\%$ z $200\ \text{zł} = 40\ \text{zł}$, więc nowa cena to $200 - 40 = \mathbf{160\ \text{zł}}$.
  2. Po podwyżce o $20\%$ (liczonej już od **$160\ \text{zł}$**!): $20\%$ ze $160\ \text{zł} = 32\ \text{zł}$, więc cena wynosi $160 + 32 = \mathbf{192\ \text{zł}}$!

  Każdą kolejną zmianę procentową liczy się od **aktualnej ceny**, a $20\%$ mniejszej kwoty to mniej złotych niż $20\%$ większej kwoty. Z tego samego powodu „rabat $-20\%$ i dodatkowy kupon $-10\%$” to **nie jest rabat $30\%$**, lecz $28\%$ (ze $100\ \text{zł}$ najpierw zostaje $80\ \text{zł}$, a po odjęciu $10\%$ z $80\ \text{zł}$, czyli $8\ \text{zł}$, płacisz $72\ \text{zł}$)!
```

## Cena jednostkowa – tajna broń mądrego kupującego

Jak uczciwie porównać pudełko $250\ \text{g}$ z pudełkiem $500\ \text{g}$ i paczką $750\ \text{g}$? Same ceny na półce nic nie mówią, bo każde opakowanie ma inną wagę! Trzeba sprowadzić je do wspólnego mianownika – obliczyć **cenę jednostkową**.

```callout
kind: definicja
title: Co to jest cena jednostkowa?
text: '**Cena jednostkowa** to koszt towaru w przeliczeniu na jedną wspólną jednostkę miary – najczęściej na **$1\ \text{kg}$**, **$1\ \text{l}$**, **$100\ \text{g}$** albo **$1\ \text{sztukę}$**. Tylko porównując ceny jednostkowe, wiesz na pewno, która oferta jest tańsza.'
```

Sprawdźmy teraz zagadkę płatków owsianych z początku lekcji! Przeliczmy wszystkie trzy opakowania na **$1\ \text{kg}$** ($1000\ \text{g}$):

| Opakowanie | Masa | Cena za paczkę | Jak przeliczyć na $1\ \text{kg}$ | Cena za $1\ \text{kg}$ |
|---|---:|---:|---|---:|
| Małe | $250\ \text{g}$ | $6{,}50\ \text{zł}$ | $4$ paczki dają $1\ \text{kg}$: $4 \cdot 6{,}50$ | $26{,}00\ \text{zł/kg}$ |
| Duże | $500\ \text{g}$ | $12{,}00\ \text{zł}$ | $2$ paczki dają $1\ \text{kg}$: $2 \cdot 12{,}00$ | **$24{,}00\ \text{zł/kg}$** |
| „Rodzinne XXL” | $750\ \text{g}$ | $18{,}75\ \text{zł}$ | $18{,}75 : 3 = 6{,}25$ za $250\ \text{g}$, więc $4 \cdot 6{,}25$ | $25{,}00\ \text{zł/kg}$ |

Zaskoczenie! Wielkie opakowanie z napisem **„XXL”** wcale nie jest najtańsze w przeliczeniu na kilogram – wygrywa zwykłe pudełko $500\ \text{g}$! Właśnie dlatego warto wyrobić nawyk sprawdzania ceny za kilogram lub litr (w polskich sklepach sprzedawca ma obowiązek podawać ją drobnym drukiem na etykiecie cenowej).

Podobnie porównasz napoje:
- butelka soku $0{,}5\ \text{l}$ za $3{,}80\ \text{zł}$ $\to$ za $1\ \text{l}$ płacisz $2 \cdot 3{,}80 = 7{,}60\ \text{zł/l}$,
- karton tego samego soku $1{,}5\ \text{l}$ za $8{,}70\ \text{zł}$ $\to$ dzielisz $8{,}70 : 1{,}5 = 87 : 15 = \mathbf{5{,}80\ \text{zł/l}}$ (oszczędność $1{,}80\ \text{zł}$ na każdym litrze!).

## Rozszyfrowujemy sklepowe hasła promocyjne

Załóżmy, że jeden duży jogurt (albo zeszyt) kosztuje regularnie **$6{,}00\ \text{zł}$**. Porównajmy trzy najpopularniejsze promocje w jednej tabeli:

| Hasło na banerze | Ile sztuk musisz kupić | Łączny koszt | Cena za $1$ sztukę | Realny rabat na $1$ sztukę |
|---|---:|---:|---:|---:|
| „Obniżka $-25\%$” | $1$ szt. | $4{,}50\ \text{zł}$ | $4{,}50\ \text{zł}$ | **$25\%$** |
| „Drugi produkt $50\%$ taniej” | $2$ szt. | $6 + 3 = 9{,}00\ \text{zł}$ | $9 : 2 = 4{,}50\ \text{zł}$ | **$25\%$** (nie $50\%$!) |
| „$3$ w cenie $2$” („$2 + 1$ gratis”) | $3$ szt. | $2 \cdot 6 = 12{,}00\ \text{zł}$ | $12 : 3 = 4{,}00\ \text{zł}$ | **ok. $33{,}3\%$** ($\frac{1}{3}$) |

```steps
title: Jak uczciwie ocenić każdą promocję w czterech krokach?
steps:
  - icon: '🔍'
    title: 'Krok 1: Przelicz na jedną sztukę lub 1 kg / 1 l'
    text: 'Podziel łączny koszt pakietu przez liczbę sztuk albo przez masę/objętość, żeby porównywać jabłka z jabłkami.'
  - icon: '🏷️'
    title: 'Krok 2: Sprawdź warunki małym drukiem'
    text: 'Czy rabat dotyczy tylko drugiego, tańszego produktu? Czy wymaga karty sklepowej albo zakupu aż czterech sztuk?'
  - icon: '🗑️'
    title: 'Krok 3: Zadaj pytanie o marnowanie!'
    text: 'Promocja „$3$ w cenie $2$” na jogurty daje cenę $4\ \text{zł}$ za sztukę TYLKO wtedy, gdy zjesz wszystkie trzy. Jeśli trzeci kubek się przeterminuje i trafi do kosza, zapłacisz $12\ \text{zł}$ za dwa jogurty – czyli dokładnie $6\ \text{zł}$ za sztukę (zero oszczędności i zmarnowane jedzenie!).'
  - icon: '💡'
    title: 'Krok 4: Zdecyduj z głową'
    text: 'Jeśli potrzebujesz tylko jednej rzeczy, rabat $-25\%$ na pojedynczą sztukę bije na głowę promocję „drugi $50\%$ taniej”, bo wydajesz mniej gotówki od razu.'
done: Żadna metka Cię już nie nabierze!
```

```callout
kind: ciekawostka
title: Ukryta podwyżka zwana downsizingiem (zmniejszaniem opakowań)
text: 'Zdarza się, że tabliczka czekolady kosztuje ciągle tyle samo – na przykład $6\ \text{zł}$ – ale jej masa cicho spada ze $100\ \text{g}$ do $80\ \text{g}$. Wtedy cena za kilogram rośnie z $60\ \text{zł/kg}$ aż do $75\ \text{zł/kg}$ (to ukryta podwyżka o $25\%$!). Sprawdzanie masy na opakowaniu i ceny za $1\ \text{kg}$ natychmiast wykrywa takie sztuczki.'
```

## Poćwicz porównywanie ofert

```match
title: Połącz hasło promocyjne z prawdziwą wysokością rabatu na każdą sztukę (przy zakupie identycznych produktów)
pairs:
  - { left: '„Drugi produkt $50\%$ taniej”', right: 'realny rabat $25\%$ przy zakupie $2$ sztuk' }
  - { left: '„$2$ w cenie $1$” („$1 + 1$ gratis”)', right: 'realny rabat $50\%$ przy zakupie $2$ sztuk' }
  - { left: '„$3$ w cenie $2$” („$2 + 1$ gratis”)', right: 'realny rabat $\frac{1}{3}$ (ok. $33{,}3\%$) przy zakupie $3$ sztuk' }
  - { left: '„$4$ w cenie $3$” („$3 + 1$ gratis”)', right: 'realny rabat $25\%$ przy zakupie $4$ sztuk' }
  - { left: '„Rabat $-20\%$, a potem jeszcze $-10\%$”', right: 'realny rabat $28\%$ (płacisz $72\%$ ceny)' }
```

```order
task: 'Ułóż cztery oferty orzechów włoskich od NAJTAŃSZEJ do NAJDROŻSZEJ w przeliczeniu na 1 kg.'
items:
  - 'Paczka 500 g za 22,00 zł (44 zł/kg)'
  - 'Paczka 250 g za 11,50 zł (46 zł/kg)'
  - 'Paczka 200 g za 9,60 zł (48 zł/kg)'
  - 'Paczka 100 g za 5,20 zł (52 zł/kg)'
```

```reveal
title: Zadanie 1 – ser żółty w plasterkach czy w kostce?
prompt: 'W sklepie są dwa opakowania tego samego sera żółtego: paczka plastrów $150\ \text{g}$ za $6{,}30\ \text{zł}$ oraz kostka $400\ \text{g}$ za $15{,}20\ \text{zł}$. Oblicz cenę za $100\ \text{g}$ oraz za $1\ \text{kg}$ w obu przypadkach i oceń, które opakowanie jest bardziej opłacalne.'
hint: 'Aby przejść na $100\ \text{g}$, podziel cenę paczki $150\ \text{g}$ przez $1{,}5$ (albo podziel przez $3$, dostając $50\ \text{g}$, i pomnóż przez $2$), a cenę kostki $400\ \text{g}$ podziel przez $4$.'
answer: |-
  - **Plastry ($150\ \text{g}$ za $6{,}30\ \text{zł}$):**
    - za $50\ \text{g}$: $6{,}30 : 3 = 2{,}10\ \text{zł}$,
    - za $100\ \text{g}$: $2 \cdot 2{,}10 = \mathbf{4{,}20\ \text{zł}}$,
    - za $1\ \text{kg}$ ($10 \cdot 100\ \text{g}$): $\mathbf{42{,}00\ \text{zł/kg}}$.
  - **Kostka ($400\ \text{g}$ za $15{,}20\ \text{zł}$):**
    - za $100\ \text{g}$: $15{,}20 : 4 = \mathbf{3{,}80\ \text{zł}}$,
    - za $1\ \text{kg}$: $\mathbf{38{,}00\ \text{zł/kg}}$.

  **Wniosek:** Kostka jest tańsza o **$4{,}00\ \text{zł}$ na każdym kilogramie** (pod warunkiem, że rodzina zje $400\ \text{g}$ sera, zanim wyschnie).
```

```reveal
title: Zadanie 2 – dwa sklepy z zeszytami
prompt: 'Maja potrzebuje $6$ zeszytów w kratkę. Cena regularna jednego zeszytu w obu sklepach to $5{,}00\ \text{zł}$. Sklep A proponuje promocję „$3$ w cenie $2$”, a Sklep B daje stały rabat $-30\%$ przy zakupie co najmniej $5$ sztuk. W którym sklepie Maja zapłaci mniej i o ile złotych?'
hint: 'W Sklepie A za $6$ zeszytów płaci jak za $4$. W Sklepie B najpierw oblicz cenę regularną za $6$ zeszytów, a potem odejmij $30\%$.'
answer: |-
  - **Sklep A („$3$ w cenie $2$”):** $6$ zeszytów to dwie trójki, więc Maja płaci za $2 \cdot 2 = 4$ zeszyty:
    $$4 \cdot 5{,}00\ \text{zł} = \mathbf{20{,}00\ \text{zł}}$$
  - **Sklep B (rabat $-30\%$):** cena bez rabatu to $6 \cdot 5{,}00 = 30{,}00\ \text{zł}$. Rabat $30\%$ z $30\ \text{zł}$ wynosi $3 \cdot 3 = 9{,}00\ \text{zł}$. Cena po rabacie:
    $$30{,}00 - 9{,}00 = \mathbf{21{,}00\ \text{zł}}$$

  **Odpowiedź:** W **Sklepie A** Maja zapłaci mniej o **$1{,}00\ \text{zł}$**.
```

```reveal
title: Zadanie 3 – wyprzedaż butów z dodatkowym kuponem
prompt: 'Buty sportowe kosztowały $240\ \text{zł}$. Na wyprzedaży ich cenę obniżono o $25\%$, a dodatkowo przy kasie można użyć kuponu $-10\%$ od już przecenionej ceny. Ile ostatecznie kosztują buty? O ile złotych więcej zapłaciłaby osoba, gdyby zamiast obu zniżek dostała jeden rabat $-30\%$?'
hint: 'Licz zmiany krok po kroku! Najpierw odejmij $25\%$ od $240\ \text{zł}$, a dopiero od otrzymanej kwoty odejmij $10\%$.'
answer: |-
  1. Po obniżce o $25\%$: $25\%$ z $240 = 60\ \text{zł}$, więc cena wynosi $240 - 60 = 180\ \text{zł}$.
  2. Z kuponem $-10\%$ od nowej ceny: $10\%$ ze $180 = 18\ \text{zł}$, cena końcowa: $180 - 18 = \mathbf{162\ \text{zł}}$.
  3. Porównanie z rabatem $-30\%$: $30\%$ z $240 = 3 \cdot 24 = 72\ \text{zł}$, więc cena wynosiłaby $240 - 72 = 168\ \text{zł}$.

  **Odpowiedź:** Buty kosztują **$162\ \text{zł}$**. Przy pojedynczym rabacie $-30\%$ cena byłaby wyższa o $168 - 162 = \mathbf{6\ \text{zł}}$! (Uwaga: dwie zniżki $-25\%$ i $-10\%$ dały łączny rabat $78\ \text{zł}$ z $240\ \text{zł}$, czyli $32{,}5\%$ – mniej niż $35\%$, ale więcej niż $30\%$!).
```

## Sprawdź się

```quiz
title: Rabaty, ceny jednostkowe i promocje
questions:
  - question: 'Gra planszowa kosztowała $140\ \text{zł}$, a na promocji staniała o $20\%$. Ile kosztuje po obniżce?'
    options:
      - text: '$112\ \text{zł}$'
        correct: true
      - text: '$120\ \text{zł}$'
        feedback: 'Obniżka wynosi $20\%$, a nie $20\ \text{zł}$! Policz $20\%$ ze $140\ \text{zł}$.'
      - text: '$28\ \text{zł}$'
        feedback: '$28\ \text{zł}$ to sama kwota rabatu – trzeba ją jeszcze odjąć od $140\ \text{zł}$!'
      - text: '$118\ \text{zł}$'
        feedback: 'Sprawdź odejmowanie: $10\%$ ze $140$ to $14$, więc $20\%$ to $28$. Ile to $140 - 28$?'
    explanation: '$20\%$ ze $140\ \text{zł}$ to $28\ \text{zł}$, więc nowa cena to $140 - 28 = 112\ \text{zł}$.'
  - question: 'Koszulka kosztowała $80\ \text{zł}$. W promocji „druga sztuka $50\%$ taniej” kupujesz dwie takie koszulki. Ile zapłacisz średnio za jedną sztukę?'
    options:
      - text: '$60\ \text{zł}$'
        correct: true
      - text: '$40\ \text{zł}$'
        feedback: '$40\ \text{zł}$ kosztuje tylko druga koszulka! Pierwsza nadal kosztuje $80\ \text{zł}$.'
      - text: '$50\ \text{zł}$'
        feedback: 'Za obie koszulki płacisz $80 + 40 = 120\ \text{zł}$. Podziel $120$ przez $2$.'
      - text: '$70\ \text{zł}$'
        feedback: 'Połowa z $80\ \text{zł}$ to $40\ \text{zł}$. Łącznie płacisz $120\ \text{zł}$ za $2$ sztuki.'
    explanation: 'Za dwie koszulki płacisz $80 + 40 = 120\ \text{zł}$, czyli $120 : 2 = 60\ \text{zł}$ za sztukę (rabat $25\%$).'
  - question: 'Który sok jabłkowy ma NAJNIŻSZĄ cenę za $1\ \text{litr}$?'
    options:
      - text: 'Karton $1{,}5\ \text{l}$ za $7{,}50\ \text{zł}$'
        correct: true
      - text: 'Karton $1\ \text{l}$ za $5{,}40\ \text{zł}$'
        feedback: 'Tutaj cena za litr to $5{,}40\ \text{zł/l}$. Sprawdź karton $1{,}5\ \text{l}$: $7{,}50 : 1{,}5 = 5{,}00\ \text{zł/l}$!'
      - text: 'Butelka $0{,}5\ \text{l}$ za $2{,}80\ \text{zł}$'
        feedback: 'Dwie takie butelki ($1\ \text{l}$) kosztują $2 \cdot 2{,}80 = 5{,}60\ \text{zł/l}$.'
      - text: 'Mały kartonik $0{,}25\ \text{l}$ za $1{,}60\ \text{zł}$'
        feedback: 'Cztery kartoniki ($1\ \text{l}$) kosztują aż $4 \cdot 1{,}60 = 6{,}40\ \text{zł/l}$!'
    explanation: 'Karton $1{,}5\ \text{l}$ kosztuje $7{,}50 : 1{,}5 = 5{,}00\ \text{zł/l}$ – to najniższa cena jednostkowa.'
  - question: 'Cena biletu wynosiła $100\ \text{zł}$. Najpierw podniesiono ją o $10\%$, a po miesiącu obniżono o $10\%$. Ile teraz kosztuje bilet?'
    options:
      - text: '$99\ \text{zł}$'
        correct: true
      - text: '$100\ \text{zł}$'
        feedback: 'Pułapka! Najpierw cena rośnie do $110\ \text{zł}$, a potem odejmujesz $10\%$ ze $110\ \text{zł}$ (czyli $11\ \text{zł}$, nie $10\ \text{zł}$!).'
      - text: '$101\ \text{zł}$'
        feedback: 'Sprawdź drugi krok: $110 - 11 = 99\ \text{zł}$, a nie $101\ \text{zł}$.'
      - text: '$90\ \text{zł}$'
        feedback: 'Zapomniano o pierwszej podwyżce ze $100\ \text{zł}$ na $110\ \text{zł}$!'
    explanation: 'Po podwyżce: $100 + 10 = 110\ \text{zł}$. Po obniżce o $10\%$ ze $110\ \text{zł}$ ($11\ \text{zł}$): $110 - 11 = 99\ \text{zł}$.'
  - question: 'Batonik kosztuje $4{,}00\ \text{zł}$. W promocji „$3$ w cenie $2$” kupujesz $3$ batoniki. Ile zapłacisz łącznie i ile kosztuje jeden batonik w tym zestawie?'
    options:
      - text: 'Łącznie $8{,}00\ \text{zł}$, czyli ok. $2{,}67\ \text{zł}$ za sztukę'
        correct: true
      - text: 'Łącznie $12{,}00\ \text{zł}$, czyli $4{,}00\ \text{zł}$ za sztukę'
        feedback: '$12\ \text{zł}$ to cena bez promocji! W promocji „$3$ w cenie $2$” płacisz tylko za $2$ sztuki.'
      - text: 'Łącznie $8{,}00\ \text{zł}$, czyli $4{,}00\ \text{zł}$ za sztukę'
        feedback: 'Kwota $8\ \text{zł}$ dotyczy wszystkich $3$ batoników, więc dzielisz $8 : 3 \approx 2{,}67\ \text{zł}$.'
      - text: 'Łącznie $6{,}00\ \text{zł}$, czyli $2{,}00\ \text{zł}$ za sztukę'
        feedback: 'Dwa batoniki po $4\ \text{zł}$ kosztują $8\ \text{zł}$, nie $6\ \text{zł}$.'
    explanation: 'Płacisz za $2$ sztuki ($2 \cdot 4 = 8\ \text{zł}$), a dostajesz $3$ sztuki. Cena jednostkowa to $8 : 3 \approx 2{,}67\ \text{zł}$.'
```

## Podsumowanie

- **Cena po rabacie $p\%$** to stara cena minus kwota rabatu (czyli $(100 - p)\%$ starej ceny). **Cena po podwyżce $p\%$** to stara cena plus podwyżka (czyli $(100 + p)\%$ starej ceny).
- **Dwie kolejne zmiany procentowe nie dodają się ani nie znoszą**, bo każdą z nich liczy się od nowej, aktualnej kwoty!
- **Cena jednostkowa** (za $1\ \text{kg}$, $1\ \text{l}$, $100\ \text{g}$ lub $1\ \text{szt.}$) pozwala uczciwie porównywać opakowania różnych rozmiarów – największe opakowanie nie zawsze jest najtańsze!
- **„Drugi $50\%$ taniej”** to realnie **$25\%$ rabatu** (przy zakupie dwóch sztuk), a **„$3$ w cenie $2$”** to ok. **$33{,}3\%$ rabatu** – opłaca się tylko wtedy, gdy rzeczywiście zużyjesz wszystkie kupione produkty.
