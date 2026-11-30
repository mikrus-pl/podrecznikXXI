---
title: "Sprawdzian: reakcje chemiczne"
requirements: ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz umiejętność zapisywania, bilansowania, odczytywania i modelowania równań reakcji chemicznych,'
  - 'zweryfikujesz rozumienie prawa zachowania masy i prawa stałości składu oraz rozwiążesz przekrojowe zadania obliczeniowe,'
  - 'ocenisz umiejętność analizowania pomiarów szybkości reakcji i przewidywania wpływu czterech czynników,'
  - 'zidentyfikujesz tematy, do których warto jeszcze wrócić przed kartkówką lub pracą klasową.'
keywords: [sprawdzian, reakcja chemiczna, równanie reakcji, bilansowanie, model cząsteczkowy, prawo zachowania masy, prawo stałości składu, skład procentowy, szybkość reakcji, katalizator]
---

## Jak pracować ze sprawdzianem?

Przed Tobą pełny sprawdzian obejmujący cały rozdział o reakcjach chemicznych: **schematy słowne, równania i modele reakcji, prawo zachowania masy i stałości składu, obliczenia masowo-procentowe oraz badanie szybkości reakcji chemicznych**.

Aby rzetelnie ocenić swoje przygotowanie:
1. Najpierw rozwiąż zadania z **części I** (dopasowanie i porządkowanie).
2. Następnie zapisz **w zeszycie** pełne rozwiązania sześciu zadań otwartych z **części II** – dopiero potem odsłoń odpowiedzi i sprawdź krok po kroku swoje rachunki oraz równania.
3. Na koniec rozwiąż 9-pytaniowy **test końcowy** i sprawdź w tabeli samooceny, które tematy są opanowane na sto procent.

```callout
kind: wskazowka
title: Zasady pracy przed startem
text: 'Podczas bilansowania równań zawsze policz osobno atomy każdego pierwiastka po lewej i po prawej stronie. W zadaniach obliczeniowych pamiętaj o sprawdzeniu ewentualnego **nadmiaru substratu** i dopisywaniu jednostek ($\text{g}$, $\%$, $\text{s}$, $\text{cm}^3$). W zadaniach o szybkości pamiętaj: **krótszy czas = szybsza reakcja**!'
```

## Część I – Dopasuj i uporządkuj

```match
title: Połącz zapis lub opis z właściwym pojęciem z całego rozdziału
pairs:
  - { left: 'Substancje wyjściowe zapisywane po lewej stronie strzałki', right: 'substraty' }
  - { left: 'Duża liczba przed wzorem substancji w równaniu reakcji', right: 'współczynnik stechiometryczny' }
  - { left: 'Substancja przyspieszająca reakcję bez trwałego zużycia', right: 'katalizator' }
  - { left: 'Łączna masa przereagowanych substratów równa łącznej masie produktów', right: 'prawo zachowania masy' }
  - { left: 'Stały stosunek masowy pierwiastków w każdym czystym związku', right: 'prawo stałości składu' }
  - { left: 'Czas do zasłonięcia znaku „X” przez wytrącony osad', right: 'pomiar szybkości przez zmętnienie roztworu' }
  - { left: 'Rozkruszenie bryłki kredy na proszek', right: 'zwiększenie stopnia rozdrobnienia i powierzchni styku' }
```

```order
task: 'W czterech kolbach badano czas wydzielenia $50\ \text{cm}^3$ $\text{CO}_2$ w reakcji $2\ \text{g}$ wapienia z $50\ \text{cm}^3$ kwasu. Ułóż próby od NAJWOLNIEJSZEJ do NAJSZYBSZEJ reakcji.'
items:
  - 'Jedna bryłka wapienia, kwas o stężeniu $2\%$, temperatura $15^\circ\text{C}$'
  - 'Jedna bryłka wapienia, kwas o stężeniu $5\%$, temperatura $15^\circ\text{C}$'
  - 'Jedna bryłka wapienia, kwas o stężeniu $5\%$, temperatura $45^\circ\text{C}$'
  - 'Drobny proszek wapienia, kwas o stężeniu $10\%$, temperatura $45^\circ\text{C}$'
```

## Część II – Zadania otwarte i obliczeniowe

Rozwiąż każde z sześciu zadań w zeszycie, zanim odsłonisz rozwiązanie wzorcowe.

```reveal
title: Zadanie 1 – schemat słowny i bilansowanie równań
prompt: 'a) Zapisz słowny schemat reakcji powstawania tlenku glinu z glinu i tlenu oraz wskaż substraty i produkt. b) Zbilansuj trzy poniższe równania reakcji (dobierz najmniejsze całkowite współczynniki stechiometryczne): 1) $\text{Al} + \text{O}_2 \to \text{Al}_2\text{O}_3$, 2) $\text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} \text{H}_2\text{O} + \text{O}_2$, 3) $\text{CH}_4 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$.'
hint: 'W równaniu 1) zacznij od tlenu (po lewej $2$, po prawej $3$ – najmniejsza wspólna wielokrotność to $6$). W równaniu 3) najpierw zbilansuj wodór, a na końcu tlen.'
idea: 'W reakcji atomy nie znikają ani nie powstają – tylko łączą się inaczej. Dlatego po obu stronach strzałki musi być tyle samo atomów każdego pierwiastka. Wyrównujemy je **współczynnikami** przed wzorami: współczynnik mnoży całą drobinę. Indeksów we wzorach nie wolno zmieniać – powstałaby inna substancja.'
parts:
  - label: 'a) Schemat słowny'
    idea: 'Substraty – glin i tlen – wchodzą do reakcji, więc stoją przed strzałką. Produkt – tlenek glinu – powstaje, więc stoi za strzałką.'
    final: '\text{glin} + \text{tlen} \to \text{tlenek glinu}'
  - label: 'b) 1) synteza tlenku glinu'
    task: '\text{Al} + \text{O}_2 \to \text{Al}_2\text{O}_3'
    idea: 'Zaczynamy od tlenu: po lewej atomy tlenu są parami ($\text{O}_2$), po prawej trójkami (w $\text{Al}_2\text{O}_3$). Najmniejsza liczba, którą da się złożyć i z par, i z trójek, to $6$: $3$ pary i $2$ trójki.'
    steps:
      - eq: '\text{Al} + 3\text{O}_2 \to 2\text{Al}_2\text{O}_3'
        op: 'Dobieramy glin'
        why: 'Współczynnik $2$ mnoży całą drobinę $\text{Al}_2\text{O}_3$ – także glin: $2 \cdot 2 = 4$ atomy. Po lewej też musi ich być $4$.'
      - eq: '4\text{Al} + 3\text{O}_2 \to 2\text{Al}_2\text{O}_3'
        op: 'Liczymy atomy po obu stronach'
      - label: 'Sprawdzenie'
        eq: '\text{Al: } 4 = 2 \cdot 2, \quad \text{O: } 3 \cdot 2 = 2 \cdot 3'
    final: '4\text{Al} + 3\text{O}_2 \to 2\text{Al}_2\text{O}_3'
  - label: 'b) 2) rozkład nadtlenku wodoru'
    task: '\text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} \text{H}_2\text{O} + \text{O}_2'
    idea: '$\text{MnO}_2$ nad strzałką to katalizator – przyspiesza rozkład, ale się nie zużywa, więc jego atomów nie liczymy. Po prawej są $1 + 2 = 3$ atomy tlenu – liczba nieparzysta, a $\text{O}_2$ zawsze wnosi parę. Podwajamy więc wodę.'
    steps:
      - eq: '\text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{H}_2\text{O} + \text{O}_2'
        op: 'Podwajamy nadtlenek wodoru'
        why: 'Dwie drobiny wody mają $4$ atomy wodoru, a po prawej jest teraz $2 + 2 = 4$ atomy tlenu. Jedna drobina $\text{H}_2\text{O}_2$ ma tylko po $2$ – potrzeba dwóch.'
      - eq: '2\text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{H}_2\text{O} + \text{O}_2'
        op: 'Liczymy atomy po obu stronach'
      - label: 'Sprawdzenie'
        eq: '\text{H: } 2 \cdot 2 = 2 \cdot 2, \quad \text{O: } 2 \cdot 2 = 2 \cdot 1 + 2'
    final: '2\text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{H}_2\text{O} + \text{O}_2'
  - label: 'b) 3) spalanie całkowite metanu'
    task: '\text{CH}_4 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}'
    idea: 'Węgiel już się zgadza ($1$ atom po każdej stronie). Wodór wyrównujemy wodą: metan ma $4$ atomy wodoru, a drobina wody $2$. Tlen zostawiamy na koniec – po lewej jest tylko w $\text{O}_2$, więc łatwo go dobrać, gdy reszta jest gotowa.'
    steps:
      - eq: '\text{CH}_4 + \text{O}_2 \to \text{CO}_2 + 2\text{H}_2\text{O}'
        op: 'Dobieramy tlen'
        why: 'Po prawej są teraz $2$ atomy tlenu w $\text{CO}_2$ i $2$ w dwóch drobinach wody – razem $4$. Każda drobina $\text{O}_2$ wnosi $2$ atomy, więc potrzeba dwóch.'
      - eq: '\text{CH}_4 + 2\text{O}_2 \to \text{CO}_2 + 2\text{H}_2\text{O}'
        op: 'Liczymy atomy po obu stronach'
      - label: 'Sprawdzenie'
        eq: '\text{C: } 1 = 1, \quad \text{H: } 4 = 2 \cdot 2, \quad \text{O: } 2 \cdot 2 = 2 + 2'
    final: '\text{CH}_4 + 2\text{O}_2 \to \text{CO}_2 + 2\text{H}_2\text{O}'
```

```reveal
title: Zadanie 2 – odczyt równania, katalizator i model cząsteczkowy
prompt: 'Dane jest równanie reakcji: $2\text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{H}_2\text{O} + \text{O}_2$. a) Wymień nazwy substratów, produktów oraz wskaż katalizator. b) Odczytaj to równanie na poziomie drobin i podaj stosunek liczbowy cząsteczek substratu do cząsteczek obu produktów. c) Opisz, jak zbudować model kulkowy tej reakcji: ile kulek każdego koloru (np. białych dla wodoru i czerwonych dla tlenu) tworzy cząsteczki przed strzałką, a jak są połączone po strzałce?'
hint: 'Pamiętaj, że substancja zapisana nad strzałką nie jest ani substratem, ani produktem!'
answer: |
  **a) Rola substancji:** Substrat: nadtlenek wodoru ($\text{H}_2\text{O}_2$). Produkty: woda ($\text{H}_2\text{O}$) i tlen ($\text{O}_2$). Katalizator: tlenek manganu(IV) ($\text{MnO}_2$).

  **b) Odczyt drobinowy:** Dwie cząsteczki nadtlenku wodoru rozkładają się w obecności katalizatora $\text{MnO}_2$ na dwie cząsteczki wody i jedną cząsteczkę tlenu. Stosunek liczbowy cząsteczek wynosi $\text{H}_2\text{O}_2 : \text{H}_2\text{O} : \text{O}_2 = 2 : 2 : 1$.

  **c) Model kulkowy:** Potrzeba $4$ białych kulek ($\text{H}$) i $4$ czerwonych kulek ($\text{O}$). Przed strzałką budujemy $2$ cząsteczki $\text{H}_2\text{O}_2$ (w każdej $2$ czerwone w środku i po $1$ białej na końcach). Po strzałce te same kulki przekładamy na $2$ cząsteczki $\text{H}_2\text{O}$ (po $1$ czerwonej i $2$ białych) oraz $1$ cząsteczkę $\text{O}_2$ ($2$ czerwone połączone razem). Żadna kulka nie ubyła ani nie przybyła.
```

```reveal
title: Zadanie 3 – doświadczenie z prawem zachowania masy i stałości składu
prompt: 'W kolbie stożkowej umieszczono $60\ \text{g}$ octu, a na szyjkę naciągnięto balon zawierający $4\ \text{g}$ sody oczyszczonej. Cały zestaw postawiono na wadze, która wskazała dokładnie $145\ \text{g}$ (razem z kolbą i balonem). Następnie uniesiono balon, wsypując sodę do octu – balon napompował się wydzielonym gazem. a) Jaką masę wskaże waga po zakończeniu reakcji? Uzasadnij, powołując się na odpowiednie prawo. b) Jaka będzie masa mieszaniny w kolbie po zdjęciu balonu, jeśli ucieknie $2{,}1\ \text{g}$ gazu? c) Wyjaśnij w jednym zdaniu, co dla powstałego gazu ($\text{CO}_2$) oznacza prawo stałości składu.'
hint: 'Zastanów się, czy w zamkniętym układzie z balonem jakakolwiek substancja mogła opuścić szalkę wagi.'
answer: |
  **a) Wskazanie wagi w układzie zamkniętym:** Waga wskaże nadal dokładnie **$145\ \text{g}$**, ponieważ układ jest zamknięty (balon zatrzymał cały wydzielony gaz), a zgodnie z **prawem zachowania masy** łączna masa substancji przed reakcją jest równa łącznej masie substancji po reakcji.

  **b) Masa po zdjęciu balonu:** Ucieknie $2{,}1\ \text{g}$ gazu, więc sama mieszanina w kolbie (początkowo $60\ \text{g} + 4\ \text{g} = 64\ \text{g}$) zmniejszy masę do:

  $$
  m_{\text{po}} = 64\ \text{g} - 2{,}1\ \text{g} = 61{,}9\ \text{g}
  $$

  (Cały zestaw bez uciekającego gazu ważyłby $145\ \text{g} - 2{,}1\ \text{g} = 142{,}9\ \text{g}$, pomniejszone dodatkowo o masę samego balonu, jeśli został zdjęty z szalki.)

  **c) Prawo stałości składu:** Niezależnie od tego, czy tlenek węgla(IV) pochodzi z reakcji sody z octem, czy ze spalania węgla, stosunek masowy węgla do tlenu wynosi w nim zawsze dokładnie $3 : 8$.
```

```reveal
title: Zadanie 4 – obliczenia masowe z nadmiarem i z rozkładem
prompt: 'a) W tlenku magnezu ($\text{MgO}$) stosunek masowy magnezu do tlenu wynosi $m_{\text{Mg}} : m_{\text{O}} = 3 : 2$. Do reakcji użyto $18\ \text{g}$ magnezu i $15\ \text{g}$ tlenu. Oblicz masę powstałego tlenku magnezu oraz masę nieprzereagowanego substratu. b) Podczas ogrzewania $80\ \text{g}$ pewnej substancji uległa ona całkowitemu rozkładowi na dwa produkty: stały tlenek o masie $44{,}8\ \text{g}$ oraz bezbarwny gaz. Oblicz masę wydzielonego gazu.'
hint: 'W podpunkcie a) oblicz najpierw, ile tlenu potrzeba do spalenia $18\ \text{g}$ magnezu ($18 : 3 = 6$ porcji).'
idea: 'W reakcji atomy nie znikają, tylko łączą się w nowe drobiny. W a) działa **prawo stałości składu**: w $\text{MgO}$ jeden atom magnezu ($24\ \text{u}$) łączy się z jednym atomem tlenu ($16\ \text{u}$), więc masy łączą się zawsze w stosunku $3 : 2$. W b) – **prawo zachowania masy**: produkty ważą razem tyle, ile substrat.'
parts:
  - label: 'a) Masa $\text{MgO}$ i nadmiar substratu'
    steps:
      - eq: '18\ \text{g} : 3\ \text{g} = 6\ \text{porcji}'
        op: 'Liczymy tlen potrzebny dla $6$ porcji magnezu'
        why: 'Na każde $3\ \text{g}$ magnezu przypadają dokładnie $2\ \text{g}$ tlenu – tyle ważą atomy tlenu, z którymi połączą się te atomy magnezu.'
      - eq: 'm_{\text{O, zużyty}} = 6 \cdot 2\ \text{g} = 12\ \text{g}'
        op: 'Dodajemy masy, które przereagowały'
        why: 'Tlenu było $15\ \text{g}$, ale związać może się tylko $12\ \text{g}$. Do produktu wchodzi wyłącznie to, co się połączyło: cały magnez i $12\ \text{g}$ tlenu.'
      - eq: 'm_{\text{MgO}} = 18\ \text{g} + 12\ \text{g} = 30\ \text{g}'
        op: 'Odejmujemy zużyty tlen od wprowadzonego'
        why: 'Magnez się skończył, więc reszta tlenu nie ma z czym reagować – zostaje w nadmiarze.'
      - eq: 'm_{\text{O, nadmiar}} = 15\ \text{g} - 12\ \text{g} = 3\ \text{g}'
    final: 'm_{\text{MgO}} = 30\ \text{g} \quad \text{oraz} \quad m_{\text{O, nadmiar}} = 3\ \text{g}'
  - label: 'b) Masa wydzielonego gazu'
    task: 'm_{\text{substratu}} = m_{\text{tlenku}} + m_{\text{gazu}}'
    idea: 'Substancja rozłożyła się całkowicie na dwa produkty. Wszystkie jej atomy trafiły do tlenku albo do gazu, więc razem ważą one $80\ \text{g}$ – gaz to reszta po odjęciu tlenku.'
    final: 'm_{\text{gazu}} = 80\ \text{g} - 44{,}8\ \text{g} = 35{,}2\ \text{g}'
```

```reveal
title: Zadanie 5 – skład procentowy i masa pierwiastka w próbce
prompt: 'a) W siarczku żelaza(II) ($\text{FeS}$) stosunek masowy żelaza do siarki wynosi $m_{\text{Fe}} : m_{\text{S}} = 7 : 4$. Oblicz skład procentowy tego związku (z dokładnością do $0{,}1\%$). b) Tlenek żelaza(III) ($\text{Fe}_2\text{O}_3$) zawiera $70\%$ żelaza i $30\%$ tlenu. Oblicz, ile gramów żelaza i ile gramów tlenu znajduje się w $250\ \text{g}$ tego tlenku. c) Ile gramów tlenu znajduje się w $45\ \text{g}$ wody ($\text{H}_2\text{O}$), jeśli $m_{\text{H}} : m_{\text{O}} = 1 : 8$?'
hint: 'W podpunkcie a) suma części to $11$. W podpunkcie c) podziel $45\ \text{g}$ przez $1 + 8 = 9$.'
idea: 'Każdy związek ma stały skład – każda jego drobina zawiera te same atomy – więc w każdej porcji pierwiastki stanowią tę samą część masy. Stosunek masowy dzieli masę związku na równe części, a procent mówi, ile setnych części całości przypada na pierwiastek.'
parts:
  - label: 'a) Skład procentowy $\text{FeS}$'
    steps:
      - eq: '7 + 4 = 11\ \text{części}'
        op: 'Żelazo to $7$ z $11$ części'
        why: 'Ułamek „$7$ z $11$” zamieniamy na procenty, mnożąc go przez $100\%$.'
      - eq: '\%\ \text{Fe} = \frac{7}{11} \cdot 100\% \approx 63{,}6\%'
        op: 'Siarka to $4$ z $11$ części'
      - eq: '\%\ \text{S} = \frac{4}{11} \cdot 100\% \approx 36{,}4\%'
    final: '\%\ \text{Fe} \approx 63{,}6\% \quad \text{oraz} \quad \%\ \text{S} \approx 36{,}4\%'
  - label: 'b) Żelazo i tlen w $250\ \text{g}$ $\text{Fe}_2\text{O}_3$'
    steps:
      - eq: 'm_{\text{Fe}} = 70\% \cdot 250\ \text{g}'
        op: 'Zamieniamy $70\%$ na ułamek dziesiętny $0{,}7$'
        why: 'Procent to setna część całości: $70\% = \frac{70}{100} = 0{,}7$.'
      - eq: 'm_{\text{Fe}} = 0{,}7 \cdot 250\ \text{g} = 175\ \text{g}'
        op: 'Odejmujemy masę żelaza od masy próbki'
        why: 'Tlenek żelaza(III) składa się wyłącznie z atomów żelaza i tlenu, więc to, co nie jest żelazem, jest tlenem.'
      - eq: 'm_{\text{O}} = 250\ \text{g} - 175\ \text{g} = 75\ \text{g}'
    final: 'm_{\text{Fe}} = 175\ \text{g} \quad \text{oraz} \quad m_{\text{O}} = 75\ \text{g}'
  - label: 'c) Tlen w $45\ \text{g}$ wody'
    idea: 'Stosunek $m_{\text{H}} : m_{\text{O}} = 1 : 8$ dzieli masę wody na $1 + 8 = 9$ równych części: $1$ to wodór, $8$ – tlen.'
    steps:
      - eq: 'm_{1\ \text{części}} = 45\ \text{g} : 9 = 5\ \text{g}'
        op: 'Mnożymy masę jednej części przez $8$'
        why: 'Tlen stanowi $8$ z $9$ równych części masy wody.'
      - eq: 'm_{\text{O}} = 8 \cdot 5\ \text{g}'
    final: 'm_{\text{O}} = 40\ \text{g}'
```

```reveal
title: Zadanie 6 – analiza tabeli pomiarów szybkości reakcji
prompt: 'Badano szybkość reakcji magnezu z rozcieńczonym kwasem solnym metodą pomiaru czasu całkowitego zaniku wstążki magnezu o masie $0{,}2\ \text{g}$. Otrzymano wyniki: Próba 1 (wstążka, kwas $5\%$, $20^\circ\text{C}$) – $90\ \text{s}$; Próba 2 (wstążka, kwas $5\%$, $40^\circ\text{C}$) – $30\ \text{s}$; Próba 3 (opiłki magnezu, kwas $5\%$, $20^\circ\text{C}$) – $22\ \text{s}$; Próba 4 (wstążka, kwas $10\%$, $20^\circ\text{C}$) – $45\ \text{s}$. a) W której próbie reakcja przebiegła najszybciej, a w której najwolniej? b) Ile razy szybciej przebiegła reakcja w próbie 2 niż w próbie 1 i jaki czynnik o tym zdecydował? c) Które dwie próby należy porównać, aby zbadać wyłącznie wpływ stężenia kwasu? d) Przewidź, czy czas w próbie 3 byłby krótszy czy dłuższy niż $22\ \text{s}$, gdyby użyto kwasu o temperaturze $40^\circ\text{C}$ zamiast $20^\circ\text{C}$.'
hint: 'Krótszy czas to szybsza reakcja! Aby badać wpływ stężenia, wybierz parę o identycznej temperaturze i postaci magnezu.'
answer: |
  **a) Najszybsza i najwolniejsza reakcja:** Najszybciej przebiegła reakcja w **próbie 3** ($22\ \text{s}$), a najwolniej w **próbie 1** ($90\ \text{s}$).

  **b) Porównanie prób 1 i 2:** Ponieważ $90\ \text{s} : 30\ \text{s} = 3$, reakcja w próbie 2 przebiegła **$3$ razy szybciej** niż w próbie 1; zdecydowała o tym **wyższa temperatura** ($40^\circ\text{C}$ wobec $20^\circ\text{C}$).

  **c) Badanie wpływu stężenia kwasu:** Należy porównać **próbę 1 i próbę 4** (obie mają wstążkę i $20^\circ\text{C}$, różnią się wyłącznie stężeniem kwasu: $5\%$ wobec $10\%$).

  **d) Przewidywanie dla próby 3 w $40^\circ\text{C}$:** Czas byłby **krótszy niż $22\ \text{s}$**, ponieważ podniesienie temperatury przyspiesza ruch i zderzenia drobin.
```

## Część III – Sprawdź się (test końcowy)

```quiz
title: Sprawdzian końcowy – reakcje chemiczne
questions:
  - question: 'Który zapis przedstawia poprawny schemat słowny reakcji rozkładu wody na wodór i tlen?'
    options:
      - text: '$\text{woda} \to \text{wodór} + \text{tlen}$'
        correct: true
      - text: '$\text{wodór} + \text{tlen} \to \text{woda}$'
        feedback: 'To schemat syntezy (powstawania) wody! W rozkładzie substratem jest woda, więc musi stać po lewej stronie strzałki.'
      - text: '$2\text{H}_2\text{O} \to 2\text{H}_2 + \text{O}_2$'
        feedback: 'To równanie zapisane wzorami (cząsteczkowe), a pytanie dotyczy schematu SŁOWNEGO.'
      - text: '$\text{woda} + \text{tlen} \to \text{wodór}$'
        feedback: 'W rozkładzie wody jedynym substratem jest woda, a tlen powstaje po prawej stronie jako produkt.'
  - question: 'Jakie współczynniki stechiometryczne należy wpisać kolejno w miejsca kropek, aby zbilansować równanie $\ldots\text{Fe} + \ldots\text{Cl}_2 \to \ldots\text{FeCl}_3$?'
    options:
      - text: '$2,\ 3,\ 2$'
        correct: true
      - text: '$1,\ 2,\ 1$'
        feedback: 'Policz atomy chloru: po lewej byłyby $4$, a po prawej $3$ – nie zgadza się!'
      - text: '$2,\ 2,\ 3$'
        feedback: 'Policz atomy żelaza: po lewej $2$, po prawej $3$. Zacznij od najmniejszej wspólnej wielokrotności dla chloru ($2$ i $3 \to 6$).'
      - text: '$3,\ 2,\ 3$'
        feedback: 'Wtedy po lewej byłyby $4$ atomy chloru, a po prawej aż $9$.'
  - question: 'Dane jest równanie $2\text{CO} + \text{O}_2 \xrightarrow{\text{Pt}} 2\text{CO}_2$. Które zdanie poprawnie odczytuje ten zapis?'
    options:
      - text: 'Dwie cząsteczki tlenku węgla(II) reagują z jedną cząsteczką tlenu w obecności katalizatora (platyny), tworząc dwie cząsteczki tlenku węgla(IV).'
        correct: true
      - text: 'Platyna jest jednym z substratów i zamienia się w tlenek węgla(IV).'
        feedback: 'Symbol $\text{Pt}$ nad strzałką oznacza katalizator – nie jest on substratem i nie zużywa się w reakcji!'
      - text: 'Jedna cząsteczka tlenku węgla(II) reaguje z dwiema cząsteczkami tlenu.'
        feedback: 'Zwróć uwagę na kolejność współczynników: przed $\text{CO}$ stoi $2$, a przed $\text{O}_2$ domyślne $1$.'
      - text: 'Dwa gramy $\text{CO}$ łączą się z jednym gramem $\text{O}_2$, dając dwa gramy $\text{CO}_2$.'
        feedback: 'Współczynniki podają stosunek liczby cząsteczek, a nie gramów (zresztą $2\ \text{g} + 1\ \text{g} \neq 2\ \text{g}$!).'
  - question: 'Do zbudowania modelu reakcji $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$ użyto białych kulek (wodór) i czerwonych kulek (tlen). Ile kulek każdego koloru znajduje się po stronie produktów?'
    options:
      - text: '$4$ białe kulki i $2$ czerwone kulki'
        correct: true
      - text: '$2$ białe kulki i $1$ czerwona kulka'
        feedback: 'Tyle kulek ma tylko JEDNA cząsteczka wody, a po prawej mamy $2\text{H}_2\text{O}$!'
      - text: '$2$ białe kulki i $2$ czerwone kulki'
        feedback: 'W każdej z dwóch cząsteczek wody są po $2$ atomy wodoru, więc razem $2 \cdot 2 = 4$ białe kulki.'
      - text: '$4$ białe kulki i $4$ czerwone kulki'
        feedback: 'W $2\text{H}_2\text{O}$ są tylko $2$ atomy tlenu (po jednym w każdej cząsteczce wody).'
  - question: 'Podczas spalania kawałka drewna w otwartym kominku masa popiołu jest znacznie mniejsza niż początkowa masa drewna. Które wyjaśnienie jest zgodne z prawem zachowania masy?'
    options:
      - text: 'Większość masy produktów stanowiły niewidoczne gazy (m.in. $\text{CO}_2$ i para wodna), które uleciały przez komin.'
        correct: true
      - text: 'Podczas spalania w wysokiej temperaturze materia znika i zamienia się w nic.'
        feedback: 'Atomy nigdy nie znikają w reakcji chemicznej – uciekły w postaci gazowych produktów spalania!'
      - text: 'Prawo zachowania masy dotyczy wyłącznie reakcji w roztworach wodnych.'
        feedback: 'Prawo zachowania masy obowiązuje w KAŻDEJ reakcji chemicznej – także podczas spalania.'
      - text: 'Popiół ma mniejszą masę, ponieważ tlen nie brał udziału w spalaniu.'
        feedback: 'Tlen z powietrza był substratem; łączna masa drewna i tlenu równa się łącznej masie popiołu i gazów spalinowych.'
  - question: 'W tlenku węgla(IV) ($\text{CO}_2$) stosunek masowy wynosi $m_{\text{C}} : m_{\text{O}} = 3 : 8$. Zmieszano $6\ \text{g}$ węgla i $20\ \text{g}$ tlenu i przeprowadzono pełne spalanie do $\text{CO}_2$. Ile gramów $\text{CO}_2$ powstało?'
    options:
      - text: '$22\ \text{g}$ (a $4\ \text{g}$ tlenu pozostały w nadmiarze)'
        correct: true
      - text: '$26\ \text{g}$ (oba substraty przereagowały bez reszty)'
        feedback: 'Sprawdź stosunek $3 : 8$! Na $6\ \text{g}$ węgla ($2 \cdot 3\ \text{g}$) potrzeba tylko $2 \cdot 8\ \text{g} = 16\ \text{g}$ tlenu, więc $4\ \text{g}$ tlenu zostały w nadmiarze!'
      - text: '$16\ \text{g}$'
        feedback: '$16\ \text{g}$ to sama masa przereagowanego tlenu – dodaj jeszcze $6\ \text{g}$ węgla.'
      - text: '$11\ \text{g}$'
        feedback: '$11\ \text{g}$ powstałoby z $3\ \text{g}$ węgla i $8\ \text{g}$ tlenu, a tutaj mamy dwa razy więcej węgla ($6\ \text{g}$).'
  - question: 'Związek chemiczny zawiera $40\%$ wapnia, $12\%$ węgla i $48\%$ tlenu. Ile gramów węgla znajduje się w $50\ \text{g}$ tego związku?'
    options:
      - text: '$6\ \text{g}$'
        correct: true
      - text: '$12\ \text{g}$'
        feedback: '$12\ \text{g}$ węgla jest w $100\ \text{g}$ związku, a próbka ma połowę tej masy ($50\ \text{g}$), więc $12\% \cdot 50\ \text{g} = 6\ \text{g}$.'
      - text: '$20\ \text{g}$'
        feedback: '$20\ \text{g}$ to masa wapnia ($40\% \cdot 50\ \text{g}$), a pytanie dotyczy węgla!'
      - text: '$24\ \text{g}$'
        feedback: '$24\ \text{g}$ to masa tlenu ($48\% \cdot 50\ \text{g}$).'
  - question: 'W metodzie „znikającego krzyżyka” w próbie A krzyżyk zniknął po $18\ \text{s}$, a w próbie B po $54\ \text{s}$. Co z tego wynika?'
    options:
      - text: 'Reakcja w próbie A przebiegła $3$ razy szybciej niż w próbie B.'
        correct: true
      - text: 'Reakcja w próbie B przebiegła $3$ razy szybciej niż w próbie A.'
        feedback: 'Pamiętaj o kluczowej zasadzie: dłuższy czas oznacza WOLNIEJSZĄ reakcję!'
      - text: 'W próbie B wydzieliło się $3$ razy więcej osadu.'
        feedback: 'Krzyżyk znika po wytrąceniu tej samej ilości osadu – różnica czasu świadczy wyłącznie o różnej szybkości reakcji.'
      - text: 'Próba A miała $3$ razy wyższą masę końcową.'
        feedback: 'Pomiar czasu ze stoperem porównuje szybkość reakcji, a nie masę produktów.'
  - question: 'Zaznacz WSZYSTKIE sposoby, które PRZYSPIESZĄ reakcję kawałka wapienia ($\text{CaCO}_3$) z rozcieńczonym kwasem octowym.'
    multiple: true
    options:
      - text: 'Ogrzanie roztworu kwasu octowego przed wrzuceniem wapienia.'
        correct: true
      - text: 'Użycie kwasu octowego o większym stężeniu procentowym.'
        correct: true
      - text: 'Rozdrobnienie kawałka wapienia na drobny proszek.'
        correct: true
      - text: 'Dolanie zimnej wody do kwasu octowego przed rozpoczęciem reakcji.'
        feedback: 'Dolanie zimnej wody jednocześnie obniża temperaturę i rozcieńcza kwas – oba te działania SPOWALNIAJĄ reakcję!'
```

## Podsumowanie i samoocena

Policz swoje poprawne odpowiedzi i sprawdź w tabeli, do której lekcji warto jeszcze zajrzeć na pięć minut:

| Jeśli sprawiło trudność… | Wróć na chwilę do lekcji |
|---|---|
| schemat słowny, substraty i produkty | *Reakcja chemiczna: substraty, produkty i schemat słowny* |
| dobieranie współczynników stechiometrycznych | *Równania reakcji i bilansowanie współczynników* |
| odczytywanie równań i rola katalizatora | *Jak czytać równanie reakcji i kim jest katalizator?* |
| modele cząsteczkowe w reakcjach | *Modele reakcji: przestawiamy klocki atomów* |
| prawo zachowania masy i stałości składu | *Laboratorium: prawo zachowania masy i prawo stałości składu* |
| obliczenia masowe, nadmiar i skład procentowy | *Obliczenia z masą substratów, produktów i składem procentowym* |
| trzy metody pomiaru szybkości ze stoperem | *Laboratorium: jak mierzymy szybkość reakcji chemicznej?* |
| cztery czynniki szybkości i przewidywanie zmian | *Co przyspiesza reakcję? Temperatura, stężenie, rozdrobnienie i katalizator* |
