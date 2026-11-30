---
title: "Sprawdzian: procenty, rabaty i budżet"
requirements: ["kl4-6.1.33", "kl4-6.1.34", "kl4-6.1.35", "kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz wszystkie umiejętności z rozdziału 2 na 8 zadaniach otwartych i teście kontrolnym,'
  - 'zweryfikujesz poprawność obliczeń procentowych, porównywania ofert, wymiany walut i kontroli paragonu,'
  - 'ocenisz swój wynik w tabeli samooceny i dowiesz się, do których tematów warto jeszcze zajrzeć.'
keywords: [sprawdzian, procenty, rabaty, cena jednostkowa, promocje, budżet, oszczędzanie, waluty, paragon]
---

## Jak pracować ze sprawdzianem?

Przed Tobą pełny sprawdzian z rozdziału **„Procenty, finanse i mądre zakupy”**. Składa się z:
1. **Części I – 8 zadań otwartych** (maksymalnie **$20\ \text{punktów}$**): rozwiąż każde zadanie samodzielnie w zeszycie, zapisując obliczenia i odpowiedź z jednostkami – dopiero potem odsłoń wzorcowe rozwiązanie i przyznaj sobie punkty.
2. **Części II – Testu szybkiej kontroli** ($8$ pytań przekrojowych).
3. **Części III – Samooceny**, która pomoże zaplanować ewentualną szybką powtórkę.

```callout
kind: wskazowka
title: Zasady uczciwej pracy
text: 'Poświęć na część I około $30\ \text{minut}$ bez zaglądania do notatek. Przy każdym zadaniu po wpisaniu odpowiedzi zadaj sobie jedno pytanie kontrolne: **czy mój wynik ma sens?** (np. czy cena po rabacie jest niższa od początkowej, a cena za $1\ \text{kg}$ większa niż cena za $250\ \text{g}$?).'
```

## Część I – 8 zadań otwartych (20 punktów)

```reveal
title: Zadanie 1 (2 pkt) – procenty w pamięci i przez ułamek
prompt: 'Oblicz wygodnym sposobem (zapisz tok myślenia): a) $35\%$ z kwoty $240\ \text{zł}$, b) $18\%$ z masy $50\ \text{kg}$.'
hint: 'W podpunkcie a użyj klocków $25\% + 10\%$, a w podpunkcie b zauważ, że $18\%$ z $50$ to tyle samo co $50\%$ z $18$!'
steps:
  - label: 'Podpunkt (a) – Rozbijamy $35\%$ na $25\% + 10\%$ (1 pkt)'
    text: 'Najpierw obliczamy ćwierć ($25\%$) oraz jedną dziesiątą ($10\%$) kwoty $240\text{ zł}$.'
    eq: '25\% \cdot 240\text{ zł} = 60\text{ zł}'
    op: 'Obliczamy $10\%$ z $240\text{ zł}$'
    why: 'Dziesięć procent to jedna dziesiąta liczby – wystarczy skreślić zero na końcu.'
  - eq: '10\% \cdot 240\text{ zł} = 24\text{ zł}'
    op: 'Dodajemy oba klocki ($25\% + 10\%$)'
    why: 'Suma $25\%$ i $10\%$ daje dokładnie szukane $35\%$.'
  - eq: '60\text{ zł} + 24\text{ zł} = 84\text{ zł}'
  - label: 'Podpunkt (b) – Zamieniamy liczby miejscami (1 pkt)'
    text: 'Korzystamy ze sprytnej symetrii procentów: $18\%$ z $50\text{ kg}$ to dokładnie tyle samo, co $50\%$ z $18\text{ kg}$.'
    eq: '50\% \cdot 18\text{ kg}'
    op: 'Obliczamy połowę z $18\text{ kg}$'
    why: '$50\%$ to dokładnie połowa – wystarczy podzielić $18$ przez $2$ (można też policzyć $0{,}18 \cdot 50 = 9\text{ kg}$).'
  - eq: '9\text{ kg}'
result: 'a) **$84\text{ zł}$** ($1\text{ pkt}$), b) **$9\text{ kg}$** ($1\text{ pkt}$).'
```

```reveal
title: Zadanie 2 (2 pkt) – cena po obniżce
prompt: 'Rolki kosztowały $280\ \text{zł}$. Na wiosennej promocji ich cenę obniżono o $15\%$. Oblicz kwotę rabatu oraz nową cenę rolek.'
hint: 'Policz najpierw $10\%$ i $5\%$ z $280\ \text{zł}$, dodaj je do siebie, a otrzymany rabat odejmij od $280\ \text{zł}$.'
steps:
  - label: 'Krok 1 – Obliczenie $10\%$ i $5\%$ z ceny początkowej'
    text: 'Rozbijamy rabat $15\%$ na wygodne części: $10\% + 5\%$.'
    eq: '10\% \cdot 280\text{ zł} = 28\text{ zł}'
    op: 'Obliczamy $5\%$ jako połowę z $10\%$'
    why: 'Skoro $5\%$ to dokładnie połowa z $10\%$, dzielimy $28\text{ zł}$ przez $2$.'
  - eq: '5\% \cdot 280\text{ zł} = 14\text{ zł}'
    op: 'Dodajemy oba klocki, aby uzyskać kwotę rabatu (1 pkt)'
    why: 'Razem $10\%$ i $5\%$ dają cały rabat $15\%$.'
  - label: 'Krok 2 – Kwota rabatu (1 pkt)'
    eq: '28\text{ zł} + 14\text{ zł} = 42\text{ zł}'
    op: 'Odejmujemy rabat od starej ceny (1 pkt)'
    why: 'Obniżka zmniejsza cenę początkową o obliczoną kwotę rabatu.'
  - label: 'Krok 3 – Nowa cena rolek (1 pkt)'
    eq: '280\text{ zł} - 42\text{ zł} = 238\text{ zł}'
result: 'Kwota rabatu wynosi **$42\text{ zł}$** ($1\text{ pkt}$), a nowa cena rolek to **$238\text{ zł}$** ($1\text{ pkt}$).'
```

```reveal
title: Zadanie 3 (3 pkt) – dwie zmiany procentowe z rzędu
prompt: 'Kurtka zimowa kosztowała latem $250\ \text{zł}$. Jesienią jej cenę podniesiono o $20\%$, a na lutowej wyprzedaży nową cenę obniżono o $20\%$. Oblicz cenę kurtki jesienią, cenę w lutym i określ, o ile złotych cena lutowa różni się od letniej.'
hint: 'Obniżkę w lutym licz od ceny jesiennej, a nie od $250\ \text{zł}$!'
steps:
  - label: 'Krok 1 – Podwyżka o $20\%$ jesienią (1 pkt)'
    text: 'Obliczamy $20\%$ (jedną piątą) z ceny letniej $250\text{ zł}$: $250 : 5 = 50\text{ zł}$.'
    eq: '250\text{ zł} + 50\text{ zł} = 300\text{ zł}'
    op: 'Obliczamy $20\%$ obniżki od nowej ceny $300\text{ zł}$'
    why: 'Druga zmiana procentowa zawsze dotyczy **nowej** ceny ($300\text{ zł}$), a nie początkowej ($250\text{ zł}$).'
  - label: 'Krok 2 – Obniżka o $20\%$ w lutym (1 pkt)'
    text: 'Jedna piąta z $300\text{ zł}$ to $300 : 5 = 60\text{ zł}$. Odejmujemy rabat:'
    eq: '300\text{ zł} - 60\text{ zł} = 240\text{ zł}'
    op: 'Porównujemy cenę lutową z ceną letnią'
    why: 'Odejmujemy niższą cenę od wyższej, aby sprawdzić dokładną różnicę w złotych.'
  - label: 'Krok 3 – Porównanie ceny lutowej i letniej (1 pkt)'
    eq: '250\text{ zł} - 240\text{ zł} = 10\text{ zł}'
result: 'Cena jesienią wyniosła **$300\text{ zł}$** ($1\text{ pkt}$), cena w lutym **$240\text{ zł}$** ($1\text{ pkt}$), więc cena lutowa jest o **$10\text{ zł}$ niższa** od letniej ($1\text{ pkt}$).'
```

```reveal
title: Zadanie 4 (3 pkt) – cena jednostkowa trzech opakowań
prompt: 'W sklepie stoją trzy opakowania rodzynek tej samej jakości: A) $200\ \text{g}$ za $5{,}60\ \text{zł}$, B) $500\ \text{g}$ za $13{,}50\ \text{zł}$, C) $250\ \text{g}$ za $6{,}50\ \text{zł}$. Oblicz cenę za $1\ \text{kg}$ dla każdego opakowania i wskaż najbardziej opłacalny zakup.'
hint: 'Pomnóż ceny odpowiednio przez $5$ (bo $5 \cdot 200\ \text{g} = 1\ \text{kg}$), przez $2$ oraz przez $4$.'
steps:
  - label: 'Opakowanie A – $200\text{ g}$ (1 pkt)'
    text: 'W $1\text{ kg}$ ($1000\text{ g}$) mieści się $5$ paczek po $200\text{ g}$, więc mnożymy cenę przez $5$.'
    eq: '5 \cdot 5{,}60\text{ zł} = 28{,}00\text{ zł/kg}'
    op: 'Przeliczamy cenę za $1\text{ kg}$ dla opakowania B'
    why: 'Aby uczciwie porównać oferty, wszystkie trzy ceny sprowadzamy do tej samej masy $1\text{ kg}$.'
  - label: 'Opakowanie B – $500\text{ g}$ (1 pkt)'
    text: 'W $1\text{ kg}$ mieszczą się $2$ paczki po $500\text{ g}$, więc mnożymy cenę przez $2$.'
    eq: '2 \cdot 13{,}50\text{ zł} = 27{,}00\text{ zł/kg}'
    op: 'Przeliczamy cenę za $1\text{ kg}$ dla opakowania C'
    why: 'Została ostatnia oferta do sprawdzenia przed wyborem najtańszej.'
  - label: 'Opakowanie C – $250\text{ g}$ (1 pkt za C i wniosek)'
    text: 'W $1\text{ kg}$ mieszczą się $4$ paczki po $250\text{ g}$, więc mnożymy cenę przez $4$.'
    eq: '4 \cdot 6{,}50\text{ zł} = 26{,}00\text{ zł/kg}'
result: 'Ceny za $1\text{ kg}$: A – **$28{,}00\text{ zł}$**, B – **$27{,}00\text{ zł}$**, C – **$26{,}00\text{ zł}$**. Najbardziej opłacalne jest opakowanie **C ($250\text{ g}$)**!'
```

```reveal
title: Zadanie 5 (3 pkt) – porównanie promocji na 6 zeszytów
prompt: 'Jeden gruby zeszyt kosztuje $8{,}00\ \text{zł}$, a potrzebujesz dokładnie $6$ takich zeszytów. Porównaj koszt zakupu $6$ sztuk w trzech sklepach: Sklep A – „drugi zeszyt $50\%$ taniej”, Sklep B – „$3$ w cenie $2$”, Sklep C – rabat $-25\%$ na każdą sztukę. W którym sklepie zapłacisz najmniej i ile zaoszczędzisz względem ceny regularnej?'
hint: 'Cena regularna $6$ zeszytów to $6 \cdot 8 = 48\ \text{zł}$. W Sklepie A kupujesz $3$ pary, a w Sklepie B kupujesz $2$ trójki.'
steps:
  - label: 'Cena regularna (punkt odniesienia)'
    eq: '6 \cdot 8\text{ zł} = 48\text{ zł}'
    op: 'Obliczamy koszt $6$ zeszytów w Sklepie A'
    why: 'W promocji „drugi $50\%$ taniej” dzielimy $6$ zeszytów na $3$ pary: w każdej parze płacimy $8\text{ zł} + 4\text{ zł} = 12\text{ zł}$.'
  - label: 'Sklep A – $3$ pary po $12\text{ zł}$ (1 pkt)'
    eq: '3 \cdot 12\text{ zł} = 36\text{ zł}'
    op: 'Obliczamy koszt $6$ zeszytów w Sklepie B'
    why: 'W promocji „$3$ w cenie $2$” dzielimy $6$ zeszytów na $2$ trójki: w każdej trójce płacimy za $2$ zeszyty ($2 \cdot 8\text{ zł} = 16\text{ zł}$).'
  - label: 'Sklep B – $2$ trójki po $16\text{ zł}$ (1 pkt)'
    eq: '2 \cdot 16\text{ zł} = 32\text{ zł}'
    op: 'Obliczamy koszt $6$ zeszytów w Sklepie C'
    why: 'Rabat $25\%$ (jedna czwarta z $8\text{ zł}$) to $2\text{ zł}$ zniżki na każdej sztuce, więc jeden zeszyt kosztuje $6\text{ zł}$.'
  - label: 'Sklep C – rabat $25\%$ na każdą sztukę'
    eq: '6 \cdot 6\text{ zł} = 36\text{ zł}'
    op: 'Porównujemy najniższą ofertę ($32\text{ zł}$) z ceną regularną ($48\text{ zł}$)'
    why: 'Odejmujemy koszt w najtańszym sklepie (Sklep B) od ceny bez promocji, aby wyznaczyć oszczędność.'
  - label: 'Oszczędność w najtańszym sklepie (1 pkt za C i wniosek)'
    eq: '48\text{ zł} - 32\text{ zł} = 16\text{ zł}'
result: 'Najmniej zapłacisz w **Sklepie B ($32\text{ zł}$)** – oszczędność względem ceny regularnej wynosi **$16\text{ zł}$**.'
```

```reveal
title: Zadanie 6 (2 pkt) – budżet i plan oszczędzania
prompt: 'Zosia ma w skarbonce $135\ \text{zł}$ i zbiera na słuchawki za $315\ \text{zł}$. Co miesiąc dostaje $100\ \text{zł}$ kieszonkowego, z czego $40\%$ wydaje na drobne zakupy, a resztę odkłada. Po ilu pełnych miesiącach uzbiera potrzebną kwotę?'
hint: 'Oblicz brakującą kwotę ($315 - 135$) oraz kwotę odkładaną co miesiąc ($60\%$ ze $100\ \text{zł}$).'
steps:
  - label: 'Krok 1 – Brakująca kwota'
    text: 'Odejmujemy kwotę, którą Zosia już ma, od ceny słuchawek.'
    eq: '315\text{ zł} - 135\text{ zł} = 180\text{ zł}'
    op: 'Obliczamy, ile złotych Zosia odkłada co miesiąc'
    why: 'Skoro wydaje $40\%$ kieszonkowego, to odkłada $100\% - 40\% = 60\%$ ze $100\text{ zł}$.'
  - label: 'Krok 2 – Miesięczne oszczędności (1 pkt za kroki 1–2)'
    eq: '60\% \cdot 100\text{ zł} = 60\text{ zł}'
    op: 'Dzielimy brakującą kwotę przez miesięczne oszczędności'
    why: 'Sprawdzamy, ile razy kwota $60\text{ zł}$ mieści się w brakujących $180\text{ zł}$.'
  - label: 'Krok 3 – Liczba potrzebnych miesięcy (1 pkt)'
    eq: '180\text{ zł} : 60\text{ zł} = 3'
result: 'Zosia uzbiera potrzebną kwotę dokładnie po **$3$ pełnych miesiącach**.'
```

```reveal
title: Zadanie 7 (3 pkt) – kantor walutowy w obie strony
prompt: 'W kantorze widnieje kurs euro: **kupno $4{,}20\ \text{zł}$, sprzedaż $4{,}35\ \text{zł}$**. a) Przed wyjazdem tata kupuje w kantorze $80\ \text{EUR}$. Ile złotych zapłaci? b) Po powrocie oddaje w kantorze niewykorzystane $20\ \text{EUR}$. Ile złotych otrzyma z powrotem?'
hint: 'Gdy klient chce dostać euro, kantor je SPRZEDAJE ($4{,}35\ \text{zł}$). Gdy klient oddaje euro, kantor je KUPUJE ($4{,}20\ \text{zł}$).'
steps:
  - label: 'Podpunkt (a) – Kantor sprzedaje euro ($4{,}35\text{ zł}$) (1,5 pkt)'
    text: 'Gdy tata kupuje euro, płaci po kursie **sprzedaży** kantoru.'
    eq: '80 \cdot 4{,}35\text{ zł}'
    op: 'Dzielimy $80$ przez $10$ i mnożymy $4{,}35$ przez $10$'
    why: 'Łatwiej pomnożyć $8 \cdot 43{,}5$ w pamięci, bez kłopotu z drugim miejscem po przecinku.'
  - eq: '8 \cdot 43{,}5\text{ zł}'
    op: 'Wykonujemy mnożenie ($8 \cdot 43 + 8 \cdot 0{,}5$)'
    why: 'Rozbicie daje $344 + 4 = 348\text{ zł}$.'
  - eq: '348{,}00\text{ zł}'
  - label: 'Podpunkt (b) – Kantor kupuje euro ($4{,}20\text{ zł}$) (1,5 pkt)'
    text: 'Gdy tata oddaje euro, kantor wypłaca pieniądze po kursie **kupna**.'
    eq: '20 \cdot 4{,}20\text{ zł}'
    op: 'Dzielimy $20$ przez $10$ i mnożymy $4{,}20$ przez $10$'
    why: 'Zamiast liczb z przecinkiem dostajemy proste mnożenie liczb naturalnych $2 \cdot 42$.'
  - eq: '2 \cdot 42\text{ zł}'
    op: 'Wykonujemy mnożenie'
    why: 'Otrzymujemy kwotę w złotych, którą tata dostanie z powrotem.'
  - eq: '84{,}00\text{ zł}'
result: 'a) Tata zapłaci **$348{,}00\text{ zł}$** ($1{,}5\text{ pkt}$). b) Po powrocie otrzyma **$84{,}00\text{ zł}$** ($1{,}5\text{ pkt}$).'
```

```reveal
title: Zadanie 8 (2 pkt) – weryfikacja paragonu i reszty
prompt: 'Na paragonie ze sklepu spożywczego zapisano: Banany $1{,}2\ \text{kg} \times 6{,}50\ \text{zł/kg}$, Twaróg $0{,}5\ \text{kg} \times 18{,}00\ \text{zł/kg}$, Chleb $2\ \text{szt.} \times 5{,}40\ \text{zł/szt.}$ Oblicz łączną kwotę do zapłaty oraz resztę z banknotu $50\ \text{zł}$.'
hint: 'Policz trzy iloczyny: $1{,}2 \cdot 6{,}50 = 6{,}50 + 1{,}30$, połowę z $18{,}00$ i dwukrotność $5{,}40$.'
steps:
  - label: 'Krok 1 – Koszt bananów'
    text: 'Rozbijamy $1{,}2\text{ kg}$ na $1\text{ kg}$ ($6{,}50\text{ zł}$) oraz $0{,}2\text{ kg}$ ($1{,}30\text{ zł}$).'
    eq: '1{,}2 \cdot 6{,}50\text{ zł} = 7{,}80\text{ zł}'
    op: 'Obliczamy koszt twarogu'
    why: 'Pół kilograma to dokładnie połowa ceny za kilogram.'
  - label: 'Krok 2 – Koszt twarogu'
    eq: '0{,}5 \cdot 18{,}00\text{ zł} = 9{,}00\text{ zł}'
    op: 'Obliczamy koszt dwóch bochenków chleba'
    why: 'Mnożymy cenę jednej sztuki przez $2$.'
  - label: 'Krok 3 – Koszt chleba'
    eq: '2 \cdot 5{,}40\text{ zł} = 10{,}80\text{ zł}'
    op: 'Sumujemy wszystkie trzy pozycje paragonu (1 pkt)'
    why: 'Dodanie wszystkich kwot daje łączny rachunek do zapłaty.'
  - label: 'Krok 4 – Łączna kwota do zapłaty (1 pkt)'
    eq: '7{,}80\text{ zł} + 9{,}00\text{ zł} + 10{,}80\text{ zł} = 27{,}60\text{ zł}'
    op: 'Odejmujemy kwotę rachunku od banknotu $50\text{ zł}$ (1 pkt)'
    why: 'Różnica między wręczonym banknotem a kwotą z paragonu to należna reszta.'
  - label: 'Krok 5 – Reszta z $50\text{ zł}$ (1 pkt)'
    eq: '50{,}00\text{ zł} - 27{,}60\text{ zł} = 22{,}40\text{ zł}'
result: 'Łączna kwota do zapłaty wynosi **$27{,}60\text{ zł}$** ($1\text{ pkt}$), a reszta z banknotu $50\text{ zł}$ to **$22{,}40\text{ zł}$** ($1\text{ pkt}$).'
```

## Część II – Test szybkiej kontroli (8 pytań)

```quiz
title: Test sprawdzianowy – procenty, rabaty i budżet
questions:
  - question: 'Ile wynosi $75\%$ z $160\ \text{m}$?'
    options:
      - text: '$120\ \text{m}$'
        correct: true
      - text: '$40\ \text{m}$'
        feedback: '$40\ \text{m}$ to jedna czwarta ($25\%$), a szukamy trzech czwartych ($75\%$).'
      - text: '$85\ \text{m}$'
        feedback: 'Policz $160 - 40 = 120\ \text{m}$ (bo $75\% = 100\% - 25\%$).'
      - text: '$135\ \text{m}$'
        feedback: 'Ćwierć ze $160$ to $40$, nie $25$!'
    explanation: |
      Zamieniamy $75\%$ na ułamek zwykły $\frac{3}{4}$ i skracamy $160$ z czwórką:

      $$
      \frac{3}{4} \cdot 160\text{ m} = 3 \cdot 40\text{ m}
      $$

      Wykonujemy mnożenie:

      $$
      3 \cdot 40\text{ m} = 120\text{ m}
      $$
  - question: 'Która z liczb jest równa $4\%$ z $250\ \text{zł}$?'
    options:
      - text: '$10\ \text{zł}$'
        correct: true
      - text: '$100\ \text{zł}$'
        feedback: '$100\ \text{zł}$ to $40\%$ z $250\ \text{zł}$, nie $4\%$!'
      - text: '$1\ \text{zł}$'
        feedback: '$1\%$ z $250$ to $2{,}50\ \text{zł}$, więc $4\%$ to $4 \cdot 2{,}50 = 10\ \text{zł}$.'
      - text: '$25\ \text{zł}$'
        feedback: '$25\ \text{zł}$ to $10\%$ z $250\ \text{zł}$.'
    explanation: |
      Najpierw obliczamy $1\%$ z kwoty $250\text{ zł}$ (dzielimy przez $100$):

      $$
      250\text{ zł} : 100 = 2{,}50\text{ zł}
      $$

      Mnożymy wynik przez $4$, aby otrzymać $4\%$:

      $$
      4 \cdot 2{,}50\text{ zł} = 10\text{ zł}
      $$
  - question: 'Bilet do muzeum kosztował $40\ \text{zł}$, a jego cena wzrosła o $15\%$. Ile wynosi nowa cena?'
    options:
      - text: '$46\ \text{zł}$'
        correct: true
      - text: '$55\ \text{zł}$'
        feedback: 'Wzrost wynosi $15\%$, a nie $15\ \text{zł}$!'
      - text: '$44\ \text{zł}$'
        feedback: '$4\ \text{zł}$ to $10\%$ z $40\ \text{zł}$, dodaj jeszcze $5\%$ (czyli $2\ \text{zł}$).'
      - text: '$34\ \text{zł}$'
        feedback: 'Cena wzrosła, więc dodajemy $6\ \text{zł}$, a nie odejmujemy!'
    explanation: |
      Obliczamy kwotę podwyżki jako sumę $10\%$ ($4\text{ zł}$) oraz $5\%$ ($2\text{ zł}$):

      $$
      4\text{ zł} + 2\text{ zł} = 6\text{ zł}
      $$

      Dodajemy podwyżkę do starej ceny:

      $$
      40\text{ zł} + 6\text{ zł} = 46\text{ zł}
      $$
  - question: 'Paczka kawy zbożowej o masie $200\ \text{g}$ kosztuje $6{,}40\ \text{zł}$. Ile wynosi cena jednostkowa za $1\ \text{kg}$?'
    options:
      - text: '$32{,}00\ \text{zł/kg}$'
        correct: true
      - text: '$12{,}80\ \text{zł/kg}$'
        feedback: '$2 \cdot 200\ \text{g} = 400\ \text{g}$, a w kilogramie mieści się pięć paczek po $200\ \text{g}$!'
      - text: '$25{,}60\ \text{zł/kg}$'
        feedback: 'Pomnożono przez $4$ (dla $250\ \text{g}$), a $1000 : 200 = 5$!'
      - text: '$64{,}00\ \text{zł/kg}$'
        feedback: 'Pomnożono przez $10$ (jak dla $100\ \text{g}$), a paczka ma $200\ \text{g}$.'
    explanation: |
      Sprawdzamy, ile paczek po $200\text{ g}$ mieści się w $1\text{ kg}$ ($1000\text{ g}$):

      $$
      1000\text{ g} : 200\text{ g} = 5
      $$

      Mnożymy cenę jednej paczki przez $5$:

      $$
      5 \cdot 6{,}40\text{ zł} = 32{,}00\text{ zł/kg}
      $$
  - question: 'Sklep reklamuje promocję „druga sztuka $50\%$ taniej” na soki po $8\ \text{zł}$. Jaki jest realny rabat w przeliczeniu na jedną sztukę przy zakupie $2$ soków?'
    options:
      - text: '$25\%$'
        correct: true
      - text: '$50\%$'
        feedback: '$50\%$ taniej jest tylko drugi sok! Średnio płacisz $(8 + 4) : 2 = 6\ \text{zł}$ zamiast $8\ \text{zł}$, czyli o $2\ \text{zł}$ (ćwierć ceny) mniej.'
      - text: '$33{,}3\%$'
        feedback: 'Ok. $33{,}3\%$ to rabat przy promocji „$3$ w cenie $2$”.'
      - text: '$20\%$'
        feedback: 'Obniżka z $8\ \text{zł}$ na $6\ \text{zł}$ to $2\ \text{zł}$ z $8\ \text{zł}$, czyli $\frac{1}{4} = 25\%$.'
    explanation: |
      Bez promocji za $2$ soki płacimy $16\text{ zł}$, a w promocji:

      $$
      8\text{ zł} + 4\text{ zł} = 12\text{ zł}
      $$

      Oszczędzamy $16\text{ zł} - 12\text{ zł} = 4\text{ zł}$ z początkowych $16\text{ zł}$:

      $$
      \frac{4}{16} = \frac{1}{4}
      $$

      A jedna czwarta to dokładnie $25\%$.
  - question: 'Cena plecaka ($200\ \text{zł}$) spadła o $10\%$, a potem jeszcze raz o $10\%$. Ile kosztuje teraz?'
    options:
      - text: '$162\ \text{zł}$'
        correct: true
      - text: '$160\ \text{zł}$'
        feedback: 'Pułapka! Pierwsza obniżka daje $180\ \text{zł}$, a $10\%$ ze $180\ \text{zł}$ to $18\ \text{zł}$ (nie $20\ \text{zł}$!).'
      - text: '$170\ \text{zł}$'
        feedback: 'Sprawdź rachunek: $200 - 20 = 180$, a potem $180 - 18 = 162\ \text{zł}$.'
      - text: '$180\ \text{zł}$'
        feedback: 'Policzono tylko pierwszą obniżkę!'
    explanation: |
      Po pierwszej obniżce o $10\%$ ($20\text{ zł}$):

      $$
      200\text{ zł} - 20\text{ zł} = 180\text{ zł}
      $$

      Druga obniżka to $10\%$ z nowej ceny ($18\text{ zł}$):

      $$
      180\text{ zł} - 18\text{ zł} = 162\text{ zł}
      $$
  - question: 'Ile euro kupisz w kantorze za $420\ \text{zł}$, jeśli tabela podaje: kupno $4{,}00\ \text{zł}$, sprzedaż $4{,}20\ \text{zł}$?'
    options:
      - text: '$100\ \text{EUR}$'
        correct: true
      - text: '$105\ \text{EUR}$'
        feedback: 'Użyto kursu kupna ($4{,}00\ \text{zł}$)! Kantor sprzedaje euro po wyższym kursie $4{,}20\ \text{zł}$.'
      - text: '$10\ \text{EUR}$'
        feedback: '$10 \cdot 4{,}20 = 42\ \text{zł}$, a mamy $420\ \text{zł}$!'
      - text: '$1764\ \text{EUR}$'
        feedback: 'Zamiast dzielić przez kurs, pomnożono.'
    explanation: 'Dzielimy kwotę przez kurs sprzedaży kantoru: $420 : 4{,}20 = 100\ \text{EUR}$.'
  - question: 'W budżecie wycieczki koszty bazowe wynoszą $1800\ \text{zł}$, a jedzie $20$ uczniów. Ile wyniesie średni koszt na jednego ucznia po doliczeniu $10\%$ rezerwy?'
    options:
      - text: '$99\ \text{zł}$'
        correct: true
      - text: '$90\ \text{zł}$'
        feedback: '$90\ \text{zł}$ to koszt bazowy bez rezerwy $10\%$!'
      - text: '$100\ \text{zł}$'
        feedback: '$10\%$ z $90\ \text{zł}$ to $9\ \text{zł}$, nie $10\ \text{zł}$! Razem $99\ \text{zł}$.'
      - text: '$81\ \text{zł}$'
        feedback: 'Rezerwę dodajemy do budżetu, a nie odejmujemy!'
    explanation: |
      Doliczamy $10\%$ rezerwy ($180\text{ zł}$) do kosztów bazowych:

      $$
      1800\text{ zł} + 180\text{ zł} = 1980\text{ zł}
      $$

      Dzielimy cały budżet po równo na $20$ uczniów:

      $$
      1980\text{ zł} : 20 = 99\text{ zł}
      $$
```

## Część III – Samoocena i plan powtórki

Podlicz swoje punkty z **Części I** (maks. $20\ \text{pkt}$) oraz liczbę poprawnych odpowiedzi z **Części II** (maks. $8\ \text{pkt}$) i sprawdź swoją ocenę gotowości:

| Wynik (Część I + II) | Poziom opanowania | Co warto zrobić dalej? |
|---|---|---|
| $25$–$28\ \text{pkt}$ | **Znakomicie!** | Pełna biegłość w procentach i finansach – przejdź śmiało do Rozdziału 3! |
| $19$–$24\ \text{pkt}$ | **Bardzo dobrze** | Sprawdź zadania, w których pojawiły się drobne potknięcia (np. przecinek albo wybór kursu) i przelicz je jeszcze raz. |
| $13$–$18\ \text{pkt}$ | **Dobre podstawy** | Wróć na 10 minut do lekcji odpowiadających zadaniom, które sprawiły trudność (zob. tabela poniżej). |
| poniżej $13\ \text{pkt}$ | **Czas na spokojną powtórkę** | Przejdź jeszcze raz lekcję *Powtórka: procenty i finanse* i rozwiąż przykłady krok po kroku w zeszycie. |

- Jeśli trudność sprawiły **Zadania 1–2** $\to$ zajrzyj do lekcji *Procenty bez zgadywania*.
- Jeśli trudność sprawiły **Zadania 3–5** $\to$ powtórz lekcję *Rabaty, ceny jednostkowe i pułapki promocji*.
- Jeśli trudność sprawiły **Zadania 6–8** $\to$ odśwież lekcję *Budżet, oszczędzanie, wymiana walut i paragony*.

## Podsumowanie

- Sprawdzian potwierdza gotowość do stosowania procentów nie tylko w szkolnych zadaniach, ale i w realnych decyzjach zakupowych i finansowych.
- Każdy wykryty teraz błąd to najlepsza okazja, by go zrozumieć i już nigdy więcej nie powtórzyć!
