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

```scene
model: matematyka/klocki-rabatu
title: Rabat 25% i pułapka dwóch zmian
caption: Ustaw cenę i procent. Przełącznik odcina wybrane klocki jako rabat – na pasku zostaje cena po obniżce.
height: 440
params: { cena: 180, p: 0 }
controls:
  - { id: cena, label: Cena, type: slider, min: 10, max: 400, step: 10, value: 180, unit: zł }
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: rabat, label: Odetnij rabat, type: toggle, value: false }
steps:
  - title: Plecak za 180 zł
    text: 'Pasek to cała cena: $180\text{ zł} = 100\%$. Jeden klocek to $10\%$, czyli $18\text{ zł}$.'
    focus: pasek
    state: { cena: 180, p: 0, rabat: false }
  - title: '25% = dwa i pół klocka'
    text: 'Dwa klocki po $18\text{ zł}$ i połowa trzeciego: $2 \cdot 18 + 9 = 45\text{ zł}$ – tyle wynosi rabat.'
    focus: rachunek
    state: { cena: 180, p: 25, rabat: false }
  - title: Zostaje 75% ceny
    text: 'Odcinamy rabat. Na pasku zostaje $180 - 45 = 135\text{ zł}$ – to $75\%$ starej ceny (sposób 2).'
    focus: zostaje
    state: { cena: 180, p: 25, rabat: true }
  - title: 'Kurtka: najpierw −20%'
    text: 'Kurtka za $200\text{ zł}$ tanieje o $20\%$: dwa klocki po $20\text{ zł}$, rabat $40\text{ zł}$. Zostaje $160\text{ zł}$.'
    focus: rabat
    state: { cena: 200, p: 20, rabat: true }
  - title: 'Potem +20% – ale od 160 zł'
    text: 'Podwyżkę liczymy od **nowej** ceny. Teraz klocek ma tylko $16\text{ zł}$: $20\% = 32\text{ zł}$, a nie $40\text{ zł}$. Cena wraca tylko do $160 + 32 = 192\text{ zł}$.'
    focus: klocek-10
    state: { cena: 160, p: 20, rabat: false }
  - title: Kupon od przecenionej ceny
    text: 'Ze $100\text{ zł}$ po rabacie $20\%$ zostaje $80\text{ zł}$. Kupon $-10\%$ odcina klocek z $80\text{ zł}$, czyli $8\text{ zł}$: płacisz $72\text{ zł}$. Razem to $28\%$, a nie $30\%$.'
    focus: zostaje
    state: { cena: 80, p: 10, rabat: true }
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

```derivation
title: 'Przykład – Plecak za 180 zł z rabatem 25% (dwa sposoby)'
intro: 'Policzmy cenę plecaka po obniżce najpierw od kwoty rabatu, a potem bezpośrednio z procentu ceny, który zostaje.'
steps:
  - label: 'Sposób 1, Krok 1 – Kwota rabatu (25% to ćwierć)'
    eq: '180\ \text{zł} : 4 = 45\ \text{zł}'
    op: 'Odejmujemy kwotę rabatu od ceny początkowej'
    why: 'Cena po obniżce to stara cena pomniejszona o rabat.'
  - label: 'Sposób 1, Krok 2 – Cena po rabacie'
    eq: '180\ \text{zł} - 45\ \text{zł} = 135\ \text{zł}'
    op: 'Sprawdzamy ten sam przykład sposobem 2 (ile procent ceny zostaje?)'
    why: 'Zamiast liczyć rabat, możemy od razu policzyć część ceny do zapłaty przy kasie.'
  - label: 'Sposób 2, Krok 1 – Procent ceny do zapłaty'
    eq: '100\% - 25\% = 75\%'
    note: 'A $75\%$ to dokładnie $\frac{3}{4}$ starej ceny.'
    op: 'Obliczamy $\frac{3}{4}$ ze $180\ \text{zł}$'
    why: 'Dzielimy $180$ przez $4$ (dostajemy $45$), a potem wynik mnożymy przez $3$.'
  - label: 'Sposób 2, Krok 2 – Cena końcowa od razu'
    eq: '\frac{3}{4} \cdot 180\ \text{zł}'
    op: 'Skracamy $180$ przez $4$ ($180 : 4 = 45$) i mnożymy przez $3$'
    why: 'Skracanie przed mnożeniem pozwala policzyć wszystko w pamięci.'
  - eq: '3 \cdot 45\ \text{zł} = 135\ \text{zł}'
result: 'Oba sposoby dają tę samą cenę po rabacie: **$135\ \text{zł}$**.'
```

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

```scene
model: matematyka/budzet-i-waluty
title: Ile kosztuje 1 kg płatków?
caption: Każda paczka w swoim rzędzie, na wspólnej osi masy. Ramka to 1 kg. „Przelicz” wypełnia ramkę kawałkami paczek – cena ramki to cena za kilogram.
height: 440
params: { tryb: jednostkowa, jedn: kg, oferty: '250|6.5|małe; 500|12|duże; 750|18.75|XXL' }
controls:
  - { id: przelicz, label: Przelicz na wspólną miarę, type: toggle, value: false }
steps:
  - title: Trzy paczki, trzy ceny
    text: 'Małe $250\text{ g}$ za $6{,}50\text{ zł}$, duże $500\text{ g}$ za $12\text{ zł}$, XXL $750\text{ g}$ za $18{,}75\text{ zł}$. Paczki mają różną masę, więc same ceny nic nie mówią.'
    focus: opakowanie
    state: { jedn: kg, oferty: '250|6.5|małe; 500|12|duże; 750|18.75|XXL', przelicz: false }
  - title: Wspólna miara – 1 kg
    text: 'Ramka w każdym rzędzie to $1\text{ kg} = 1000\text{ g}$. Porównamy, ile kosztuje wypełnienie tej samej ramki.'
    focus: miara
    state: { jedn: kg, oferty: '250|6.5|małe; 500|12|duże; 750|18.75|XXL', przelicz: false }
  - title: Małe i duże – całe paczki
    text: 'W ramce mieszczą się $4$ małe paczki: $4 \cdot 6{,}50 = 26\text{ zł}$. Duże – dwie: $2 \cdot 12 = 24\text{ zł}$.'
    focus: cena-jednostkowa
    state: { jedn: kg, oferty: '250|6.5|małe; 500|12|duże; 750|18.75|XXL', przelicz: true }
  - title: XXL – tniemy paczkę
    text: 'Paczka $750\text{ g}$ nie mieści się w ramce w całości. Tniemy ją na $3$ kawałki po $250\text{ g}$: $18{,}75 : 3 = 6{,}25\text{ zł}$. Ramka to $4$ kawałki: $4 \cdot 6{,}25 = 25\text{ zł}$.'
    focus: kawalek
    state: { jedn: kg, oferty: '250|6.5|małe; 500|12|duże; 750|18.75|XXL', przelicz: true }
  - title: Wygrywa zwykłe pudełko
    text: 'Najtańszy kilogram ma pudełko $500\text{ g}$: $24\text{ zł/kg}$. XXL kosztuje $25\text{ zł/kg}$ – większe nie znaczy tańsze.'
    focus: werdykt
    state: { jedn: kg, oferty: '250|6.5|małe; 500|12|duże; 750|18.75|XXL', przelicz: true }
  - title: Sok w litrach
    text: 'Butelka $0{,}5\text{ l}$ za $3{,}80\text{ zł}$: dwie dają litr, $7{,}60\text{ zł/l}$. Karton $1{,}5\text{ l}$ tniemy na $3$ części po $0{,}5\text{ l}$: $8{,}70 : 3 = 2{,}90\text{ zł}$, więc litr kosztuje $5{,}80\text{ zł}$.'
    state: { jedn: l, oferty: '500|3.8|butelka; 1500|8.7|karton', przelicz: true }
  - title: Promocje – cena jednej sztuki
    text: 'Jogurt za $6\text{ zł}$: rabat $-25\%$ to $4{,}50\text{ zł}$, „drugi $50\%$ taniej” to $9 : 2 = 4{,}50\text{ zł}$, a „$3$ w cenie $2$” to $12 : 3 = 4\text{ zł}$ za sztukę.'
    state: { jedn: szt, oferty: '1|4.5|rabat −25%; 2|9|drugi 50% taniej; 3|12|3 w cenie 2', przelicz: true }
parts:
  - id: opakowanie
    name: Paczka
    text: 'Pasek paczki na wspólnej osi: im dłuższy, tym więcej towaru w paczce.'
  - id: miara
    name: Ramka – wspólna miara
    text: 'Ramka to $1\text{ kg}$ (albo $1\text{ l}$, albo jedna sztuka). Porównujemy ceny tej samej ilości towaru.'
  - id: kawalek
    name: Kawałek paczki
    text: 'Paczkę, która nie mieści się w ramce w całości, tniemy na równe kawałki. Cena kawałka = cena paczki : liczba kawałków.'
  - id: cena-jednostkowa
    name: Cena jednostkowa
    text: 'Cena za $1\text{ kg}$, $1\text{ l}$ albo jedną sztukę. Najtańsza świeci.'
  - id: werdykt
    name: Werdykt
    text: 'Najtańsza oferta w przeliczeniu na tę samą ilość towaru.'
```

| Opakowanie | Masa | Cena za paczkę | Jak przeliczyć na $1\ \text{kg}$ | Cena za $1\ \text{kg}$ |
|---|---:|---:|---|---:|
| Małe | $250\ \text{g}$ | $6{,}50\ \text{zł}$ | $4$ paczki dają $1\ \text{kg}$: $4 \cdot 6{,}50$ | $26{,}00\ \text{zł/kg}$ |
| Duże | $500\ \text{g}$ | $12{,}00\ \text{zł}$ | $2$ paczki dają $1\ \text{kg}$: $2 \cdot 12{,}00$ | **$24{,}00\ \text{zł/kg}$** |
| „Rodzinne XXL” | $750\ \text{g}$ | $18{,}75\ \text{zł}$ | $18{,}75 : 3 = 6{,}25$ za $250\ \text{g}$, więc $4 \cdot 6{,}25$ | $25{,}00\ \text{zł/kg}$ |

Zaskoczenie! Wielkie opakowanie z napisem **„XXL”** wcale nie jest najtańsze w przeliczeniu na kilogram – wygrywa zwykłe pudełko $500\ \text{g}$! Właśnie dlatego warto wyrobić nawyk sprawdzania ceny za kilogram lub litr (w polskich sklepach sprzedawca ma obowiązek podawać ją drobnym drukiem na etykiecie cenowej).

Podobnie porównasz napoje – sprawdźmy butelkę $0{,}5\ \text{l}$ za $3{,}80\ \text{zł}$ oraz karton $1{,}5\ \text{l}$ za $8{,}70\ \text{zł}$:

```derivation
title: 'Przykład – Który sok jest tańszy w przeliczeniu na 1 litr?'
intro: 'Sprowadzamy oba opakowania do wspólnej miary $1\ \text{l}$.'
steps:
  - label: 'Krok 1 – Butelka 0,5 l za 3,80 zł (dwie butelki dają 1 litr)'
    eq: '2 \cdot 3{,}80\ \text{zł} = 7{,}60\ \text{zł/l}'
    op: 'Przeliczamy karton $1{,}5\ \text{l}$ za $8{,}70\ \text{zł}$ na $1\ \text{l}$'
    why: 'Dzielimy cenę kartonu przez jego pojemność w litrach ($1{,}5$).'
  - label: 'Krok 2 – Karton 1,5 l: zapis dzielenia'
    eq: '8{,}70 : 1{,}5'
    op: 'Mnożymy dzielną i dzielnik przez $10$, żeby usunąć przecinek z dzielnika'
    why: 'Zamieniamy $8{,}70 : 1{,}5$ na wygodne dzielenie $87 : 15$.'
  - label: 'Krok 3 – Cena 1 litra z kartonu'
    eq: '87 : 15 = 5{,}80\ \text{zł/l}'
    op: 'Obliczamy oszczędność na każdym litrze'
    why: 'Odejmujemy niższą cenę jednostkową od wyższej.'
  - label: 'Krok 4 – Różnica na jednym litrze'
    eq: '7{,}60\ \text{zł} - 5{,}80\ \text{zł} = 1{,}80\ \text{zł}'
result: 'Karton $1{,}5\ \text{l}$ kosztuje **$5{,}80\ \text{zł/l}$** – oszczędzasz aż **$1{,}80\ \text{zł}$** na każdym litrze!'
```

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
steps:
  - label: 'Krok 1 – Plastry (150 g): cena za 50 g'
    text: 'Dzielimy cenę $150\ \text{g}$ przez $3$, żeby dostać porcję $50\ \text{g}$:'
    eq: '6{,}30\ \text{zł} : 3 = 2{,}10\ \text{zł}'
    op: 'Mnożymy przez $2$, aby uzyskać cenę za $100\ \text{g}$'
    why: 'Dwie porcje po $50\ \text{g}$ to dokładnie $100\ \text{g}$.'
  - label: 'Krok 2 – Plastry: cena za 100 g'
    eq: '2 \cdot 2{,}10\ \text{zł} = 4{,}20\ \text{zł}'
    op: 'Mnożymy przez $10$, aby przejść na $1\ \text{kg}$ ($1000\ \text{g}$)'
    why: 'W kilogramie mieści się dokładnie $10$ porcji po $100\ \text{g}$.'
  - label: 'Krok 3 – Plastry: cena za 1 kg'
    eq: '10 \cdot 4{,}20\ \text{zł} = 42{,}00\ \text{zł/kg}'
    op: 'Przeliczamy kostkę ($400\ \text{g}$ za $15{,}20\ \text{zł}$) na $100\ \text{g}$'
    why: 'W $400\ \text{g}$ mieszczą się $4$ porcje po $100\ \text{g}$, więc dzielimy cenę przez $4$.'
  - label: 'Krok 4 – Kostka (400 g): cena za 100 g'
    eq: '15{,}20\ \text{zł} : 4 = 3{,}80\ \text{zł}'
    op: 'Mnożymy przez $10$, aby wyznaczyć cenę za $1\ \text{kg}$'
    why: 'Porównujemy oba opakowania w tej samej jednostce ($\text{zł/kg}$).'
  - label: 'Krok 5 – Kostka: cena za 1 kg'
    eq: '10 \cdot 3{,}80\ \text{zł} = 38{,}00\ \text{zł/kg}'
    op: 'Obliczamy różnicę na jednym kilogramie'
    why: 'Sprawdzamy dokładnie, ile złotych oszczędzasz na każdym kilogramie.'
  - label: 'Krok 6 – Różnica na kilogramie'
    eq: '42{,}00\ \text{zł} - 38{,}00\ \text{zł} = 4{,}00\ \text{zł}'
result: 'Plastry kosztują **$4{,}20\ \text{zł}/100\ \text{g}$** (**$42{,}00\ \text{zł/kg}$**), a kostka **$3{,}80\ \text{zł}/100\ \text{g}$** (**$38{,}00\ \text{zł/kg}$**). Kostka jest tańsza o **$4{,}00\ \text{zł}$ na każdym kilogramie** (pod warunkiem, że rodzina zje $400\ \text{g}$ sera, zanim wyschnie).'
```

```reveal
title: Zadanie 2 – dwa sklepy z zeszytami
prompt: 'Maja potrzebuje $6$ zeszytów w kratkę. Cena regularna jednego zeszytu w obu sklepach to $5{,}00\ \text{zł}$. Sklep A proponuje promocję „$3$ w cenie $2$”, a Sklep B daje stały rabat $-30\%$ przy zakupie co najmniej $5$ sztuk. W którym sklepie Maja zapłaci mniej i o ile złotych?'
hint: 'W Sklepie A za $6$ zeszytów płaci jak za $4$. W Sklepie B najpierw oblicz cenę regularną za $6$ zeszytów, a potem odejmij $30\%$.'
steps:
  - label: 'Krok 1 – Sklep A („3 w cenie 2”)'
    text: 'Sześć zeszytów to dwie trójki, więc Maja płaci tylko za $2 \cdot 2 = 4$ sztuki:'
    eq: '4 \cdot 5{,}00\ \text{zł} = 20{,}00\ \text{zł}'
    op: 'Obliczamy regularną cenę $6$ zeszytów w Sklepie B'
    why: 'Rabat $-30\%$ liczymy od całej kwoty za $6$ zeszytów.'
  - label: 'Krok 2 – Sklep B: cena przed rabatem'
    eq: '6 \cdot 5{,}00\ \text{zł} = 30{,}00\ \text{zł}'
    op: 'Obliczamy rabat $30\%$ z $30{,}00\ \text{zł}$'
    why: 'Skoro $10\%$ z $30\ \text{zł}$ to $3\ \text{zł}$, to $30\%$ wynosi trzy razy tyle.'
  - label: 'Krok 3 – Sklep B: kwota rabatu'
    eq: '3 \cdot 3{,}00\ \text{zł} = 9{,}00\ \text{zł}'
    op: 'Odejmujemy rabat od ceny regularnej'
    why: 'Dostajemy ostateczną kwotę do zapłaty w Sklepie B.'
  - label: 'Krok 4 – Sklep B: cena po rabacie'
    eq: '30{,}00\ \text{zł} - 9{,}00\ \text{zł} = 21{,}00\ \text{zł}'
    op: 'Porównujemy oba rachunki'
    why: 'Sprawdzamy, o ile złotych taniej jest w Sklepie A.'
  - label: 'Krok 5 – Różnica między sklepami'
    eq: '21{,}00\ \text{zł} - 20{,}00\ \text{zł} = 1{,}00\ \text{zł}'
result: 'W **Sklepie A** Maja zapłaci mniej o **$1{,}00\ \text{zł}$** ($20{,}00\ \text{zł}$ zamiast $21{,}00\ \text{zł}$).'
```

```reveal
title: Zadanie 3 – wyprzedaż butów z dodatkowym kuponem
prompt: 'Buty sportowe kosztowały $240\ \text{zł}$. Na wyprzedaży ich cenę obniżono o $25\%$, a dodatkowo przy kasie można użyć kuponu $-10\%$ od już przecenionej ceny. Ile ostatecznie kosztują buty? O ile złotych więcej zapłaciłaby osoba, gdyby zamiast obu zniżek dostała jeden rabat $-30\%$?'
hint: 'Licz zmiany krok po kroku! Najpierw odejmij $25\%$ od $240\ \text{zł}$, a dopiero od otrzymanej kwoty odejmij $10\%$.'
steps:
  - label: 'Krok 1 – Pierwszy rabat (25% z 240 zł to ćwierć)'
    eq: '240\ \text{zł} : 4 = 60\ \text{zł}'
    op: 'Odejmujemy pierwszy rabat od ceny początkowej'
    why: 'Wyznaczamy cenę na wyprzedaży – od tej nowej kwoty policzymy dodatkowy kupon.'
  - label: 'Krok 2 – Cena po wyprzedaży'
    eq: '240\ \text{zł} - 60\ \text{zł} = 180\ \text{zł}'
    op: 'Liczymy kupon $-10\%$ od nowej ceny ($180 : 10 = 18\ \text{zł}$) i odejmujemy go'
    why: 'Kupon działa od już przecenionej kwoty $180\ \text{zł}$, a nie od początkowych $240\ \text{zł}$.'
  - label: 'Krok 3 – Cena końcowa z kuponem'
    eq: '180\ \text{zł} - 18\ \text{zł} = 162\ \text{zł}'
    op: 'Dla porównania liczymy pojedynczy rabat $-30\%$ od $240\ \text{zł}$'
    why: 'Skoro $10\%$ z $240\ \text{zł}$ to $24\ \text{zł}$, to $30\%$ wynosi $3 \cdot 24 = 72\ \text{zł}$.'
  - label: 'Krok 4 – Cena przy rabacie −30%'
    eq: '240\ \text{zł} - 72\ \text{zł} = 168\ \text{zł}'
    op: 'Obliczamy różnicę między obiema ofertami'
    why: 'Sprawdzamy, o ile drożej wyszłaby oferta z jednym rabatem $-30\%$.'
  - label: 'Krok 5 – Różnica cen'
    eq: '168\ \text{zł} - 162\ \text{zł} = 6\ \text{zł}'
result: 'Buty kosztują **$162\ \text{zł}$**. Przy pojedynczym rabacie $-30\%$ cena byłaby wyższa o **$6\ \text{zł}$** (dwie zniżki $-25\%$ i $-10\%$ dały łącznie $78\ \text{zł}$ rabatu z $240\ \text{zł}$, czyli $32{,}5\%$ – mniej niż $35\%$, ale więcej niż $30\%$!).'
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
    explanation: |
      Najpierw obliczamy kwotę rabatu ($10\%$ to $14\ \text{zł}$, więc $20\%$ to dwa razy tyle):

      $$
      2 \cdot 14\ \text{zł} = 28\ \text{zł}
      $$

      Następnie odejmujemy rabat od starej ceny:

      $$
      140\ \text{zł} - 28\ \text{zł} = 112\ \text{zł}
      $$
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
    explanation: |
      Pierwsza koszulka kosztuje $80\ \text{zł}$, a druga połowę tej ceny ($40\ \text{zł}$):

      $$
      80\ \text{zł} + 40\ \text{zł} = 120\ \text{zł}
      $$

      Dzielimy łączną kwotę przez $2$ sztuki:

      $$
      120\ \text{zł} : 2 = 60\ \text{zł}
      $$

      Średnia cena jednej koszulki to $60\ \text{zł}$ (realny rabat $25\%$).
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
    explanation: |
      Najpierw podwyżka o $10\%$ ze $100\ \text{zł}$ (czyli $+10\ \text{zł}$):

      $$
      100\ \text{zł} + 10\ \text{zł} = 110\ \text{zł}
      $$

      Potem obniżka o $10\%$ z nowej ceny $110\ \text{zł}$ (czyli $-11\ \text{zł}$):

      $$
      110\ \text{zł} - 11\ \text{zł} = 99\ \text{zł}
      $$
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
    explanation: |
      Płacisz tylko za $2$ batoniki:

      $$
      2 \cdot 4{,}00\ \text{zł} = 8{,}00\ \text{zł}
      $$

      Dzielimy łączną kwotę przez $3$ otrzymane sztuki:

      $$
      8{,}00\ \text{zł} : 3 \approx 2{,}67\ \text{zł}
      $$
```

## Podsumowanie

- **Cena po rabacie $p\%$** to stara cena minus kwota rabatu (czyli $(100 - p)\%$ starej ceny). **Cena po podwyżce $p\%$** to stara cena plus podwyżka (czyli $(100 + p)\%$ starej ceny).
- **Dwie kolejne zmiany procentowe nie dodają się ani nie znoszą**, bo każdą z nich liczy się od nowej, aktualnej kwoty!
- **Cena jednostkowa** (za $1\ \text{kg}$, $1\ \text{l}$, $100\ \text{g}$ lub $1\ \text{szt.}$) pozwala uczciwie porównywać opakowania różnych rozmiarów – największe opakowanie nie zawsze jest najtańsze!
- **„Drugi $50\%$ taniej”** to realnie **$25\%$ rabatu** (przy zakupie dwóch sztuk), a **„$3$ w cenie $2$”** to ok. **$33{,}3\%$ rabatu** – opłaca się tylko wtedy, gdy rzeczywiście zużyjesz wszystkie kupione produkty.
