---
title: "Powtórka: równania, masa i szybkość reakcji"
requirements: ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz całą wiedzę z rozdziału: od schematu słownego i bilansowania po modele, obliczenia masowe i szybkość reakcji,'
  - 'utrwalisz odczytywanie równań reakcji, rolę katalizatora oraz prawa zachowania masy i stałości składu,'
  - 'przećwiczysz cztery typy obliczeń masowo-procentowych oraz analizę pomiarów szybkości reakcji,'
  - 'rozpoznasz pięć najczęstszych pułapek egzaminacyjnych, zanim podejdziesz do sprawdzianu.'
keywords: [powtórka, schemat słowny, równanie reakcji, współczynnik stechiometryczny, katalizator, model cząsteczkowy, prawo zachowania masy, prawo stałości składu, skład procentowy, szybkość reakcji]
---

## Mapa całego rozdziału w ośmiu krokach

Za Tobą cały rozdział o reakcjach chemicznych. Zanim otworzysz sprawdzian, przejdź przez osiem filarów – każdy to jedna z najważniejszych umiejętności z tego rozdziału.

```steps
title: Osiem filarów rozdziału o reakcjach chemicznych
steps:
  - icon: 📝
    title: 1. Schemat słowny, substraty i produkty
    text: 'W **reakcji chemicznej** powstają nowe substancje o nowych właściwościach (w zjawisku fizycznym substancja pozostaje ta sama). Po lewej stronie strzałki zapisujemy **substraty** (substancje wyjściowe), a po prawej **produkty** (substancje powstające), np. $\text{wodór} + \text{tlen} \to \text{woda}$.'
  - icon: ⚖️
    title: 2. Równania cząsteczkowe i bilansowanie
    text: 'Atomy nie znikają ani nie powstają z niczego – po obu stronach równania musi być **tyle samo atomów każdego pierwiastka**. Bilansujemy wyłącznie przez dopisywanie **współczynników stechiometrycznych** przed całymi wzorami (np. $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$), NIGDY przez zmienianie indeksów dolnych!'
  - icon: 📖
    title: 3. Odczytywanie równań i katalizator
    text: 'Z równania $2\text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{H}_2\text{O} + \text{O}_2$ odczytujemy: dwie cząsteczki nadtlenku wodoru w obecności katalizatora tlenku manganu(IV) rozkładają się na dwie cząsteczki wody i jedną cząsteczkę tlenu (stosunek liczbowy $2 : 2 : 1$). **Katalizator** stoi nad strzałką – przyspiesza reakcję, ale nie jest substratem ani produktem.'
  - icon: 🧱
    title: 4. Modele reakcji chemicznych
    text: 'Reakcja chemiczna to **przebudowa atomów jak klocków**: wiązania między atomami substratów pękają, a dokładnie te same klocki łączą się w nowe układy – cząsteczki produktów. Liczba kulek każdego koloru przed strzałką i po strzałce jest identyczna.'
  - icon: 🔒
    title: 5. Prawo zachowania masy i stałości składu
    text: 'W **naczyniu zamkniętym** (np. kolbie z założonym balonem) waga pokazuje dokładnie taką samą masę przed reakcją i po niej (**prawo zachowania masy**). W czystym związku chemicznym pierwiastki zawsze łączą się w stałym stosunku masowym (**prawo stałości składu**).'
  - icon: 🧮
    title: 6. Cztery typy obliczeń masowych i procentowych
    text: 'Potrafisz wyznaczyć: (a) masę produktu (także przy **nadmiarze** jednego substratu), (b) masę brakującego substratu lub gazu, (c) **skład procentowy** związku ze stosunku masowego lub z mas w próbce, (d) masę wybranego pierwiastka w próbce związku.'
  - icon: ⏱️
    title: 7. Trzy metody pomiaru szybkości reakcji
    text: 'Szybkość reakcji oceniamy stoperem, mierząc czas do: (1) **zmiany barwy lub zmętnienia** („znikający krzyżyk”), (2) **zaniku substancji stałej**, (3) **wydzielenia określonej objętości gazu**. Pamiętaj: **krótszy czas = szybsza reakcja**!'
  - icon: 🚀
    title: 8. Cztery czynniki szybkości reakcji
    text: 'Reakcję przyspieszają: **wyższa temperatura**, **większe stężenie substratów**, **większy stopień rozdrobnienia ciała stałego** (większa powierzchnia styku) oraz **obecność katalizatora** (niższy próg energetyczny).'
done: Wszystkie osiem filarów odświeżone!
```

```scene
model: chemia/bilans-i-masa-reakcji
title: Przypomnij i sprawdź – waga do bilansowania
caption: 'Najpierw odpowiedz w myślach albo ustaw współczynniki przyciskami + i −, dopiero potem przejdź do następnego kroku.'
height: 460
params: { widok: bilans }
controls:
  - id: reakcja
    label: Reakcja
    type: choice
    value: metan
    options: [{ value: metan, label: spalanie metanu }, { value: chlorowodor, label: synteza chlorowodoru }]
steps:
  - title: Pytanie 1
    text: 'Spalanie metanu zapisane bez współczynników. Który pierwiastek się nie zgadza i którą cząsteczkę trzeba dołożyć najpierw?'
    state: { reakcja: metan, k1: 1, k2: 1, k3: 1, k4: 1 }
  - title: Sprawdź
    text: 'Węgiel się zgadza, więc zaczynamy od wodoru: 4 atomy po lewej wymagają **dwóch** cząsteczek wody. A ile teraz potrzeba cząsteczek tlenu?'
    state: { reakcja: metan, k1: 1, k2: 1, k3: 1, k4: 2 }
  - title: Sprawdź do końca
    text: 'Po prawej są 4 atomy tlenu, więc po lewej potrzeba dwóch cząsteczek $\text{O}_2$. Waga stoi poziomo: te same atomy, ta sama masa – to prawo zachowania masy na szalkach.'
    state: { reakcja: metan, k1: 1, k2: 2, k3: 1, k4: 2 }
  - title: Pytanie 2
    text: 'Jedna cząsteczka wodoru i jedna cząsteczka chloru. Ile cząsteczek chlorowodoru powstanie? Ustaw współczynnik.'
    state: { reakcja: chlorowodor, k1: 1, k2: 1, k3: 1, k4: 1 }
  - title: Sprawdź
    text: 'Dwie cząsteczki: każdy atom wodoru łączy się z jednym atomem chloru. Stosunek liczbowy drobin to $1 : 1 : 2$.'
    state: { reakcja: chlorowodor, k1: 1, k2: 1, k3: 2, k4: 1 }
parts:
  - id: rownanie
    name: Równanie reakcji
    text: 'Duża liczba przed wzorem to **współczynnik stechiometryczny** – mówi, ile całych drobin bierze udział w reakcji. Małych cyfr na dole (indeksów) nie ruszamy.'
  - id: wspolczynnik
    name: Przyciski + i −
    text: 'Zmieniają współczynnik: dokładają albo zabierają **całą drobinę** danej substancji. Tylko tak wolno bilansować równanie.'
  - id: substraty
    name: Lewa szalka – substraty
    text: 'Modele drobin substratów. Pod szalką jest ich łączna masa w jednostkach masy atomowej (u).'
  - id: produkty
    name: Prawa szalka – produkty
    text: 'Modele drobin produktów i ich łączna masa. Gdy atomy się zgadzają, masa po obu stronach jest taka sama.'
  - id: waga
    name: Waga
    text: 'Porównuje masę atomów po lewej i po prawej stronie. Staje poziomo dopiero wtedy, gdy po obu stronach jest tyle samo atomów każdego pierwiastka.'
  - id: licznik
    name: Licznik atomów
    text: 'Dla każdego pierwiastka: liczba atomów po lewej i po prawej stronie strzałki. Zielony znak „=” oznacza, że ten pierwiastek już się zgadza.'
```

## Ściągawka porównawcza – najważniejsze zasady w pigułce

| Zagadnienie | Co warto pamiętać? | Krótki przykład |
|---|---|---|
| **Współczynnik vs indeks dolny** | Współczynnik stoi PRZED wzorem (liczba cząsteczek); indeks za symbolem (liczba atomów w jednej cząsteczce) | W zapisie $3\text{H}_2\text{O}$ mamy $3$ cząsteczki wody, czyli $6$ atomów $\text{H}$ i $3$ atomy $\text{O}$ |
| **Nadmiar substratu** | Ze stosunku masowego sprawdzamy, który substrat skończy się wcześniej; reszta drugiego nie wchodzi do produktu | Dla $m_{\text{Mg}} : m_{\text{O}} = 3 : 2$: z $6\ \text{g}\ \text{Mg}$ i $5\ \text{g}\ \text{O}_2$ powstaje $10\ \text{g}\ \text{MgO}$ i zostaje $1\ \text{g}\ \text{O}_2$ |
| **Skład procentowy** | $\% \text{pierwiastka} = \frac{m_{\text{pierwiastka}}}{m_{\text{związku}}} \cdot 100\%$ (albo z części stosunku masowego) | Dla $\text{H}_2\text{O}$ ($1:8$, razem $9$ części): $\% \text{H} \approx 11{,}1\%$, $\% \text{O} \approx 88{,}9\%$ |
| **Czas a szybkość** | Im krótszy czas tej samej przemiany, tym większa szybkość reakcji | $20\ \text{s}$ oznacza reakcję $3$ razy szybszą niż $60\ \text{s}$ |
| **Kontrola zmiennych** | Badając jeden czynnik szybkości, pozostałe trzy zostawiamy identyczne | Badając temperaturę, używamy identycznego stężenia i rozdrobnienia |

```callout
kind: uwaga
title: Pięć pułapek, na których najłatwiej stracić punkty
text: '1. **Zmienianie wzoru przy bilansowaniu** – zapis $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}_2$ zmienia wodę w wodę utlenioną! Zawsze zmieniaj tylko duże liczby przed wzorami. 2. **Pozorna utrata masy w otwartej zlewce** – gdy ucieka gaz (np. $\text{CO}_2$), wskazanie wagi maleje, ale prawo zachowania masy nadal działa! 3. **Dodawanie nadmiaru do masy produktu** – zawsze sprawdź stosunek masowy. 4. **Katalizator to nie substrat** – nie zużywa się i nie zwiększa końcowej ilości produktu. 5. **Dłuższy czas $\neq$ szybsza reakcja** – dłuższy czas to wolniejsza reakcja!'
```

## Fiszki i dopasowania – szybka rozgrzewka

```flashcards
title: Fiszki powtórkowe – reakcje chemiczne
cards:
  - { front: 'Czym różnią się substraty od produktów?', back: 'Substraty to substancje wyjściowe (po lewej stronie strzałki), a produkty to nowe substancje powstające w reakcji (po prawej stronie strzałki).' }
  - { front: 'Co oznaczają liczby w zapisie $2\text{NH}_3$?', back: 'Współczynnik $2$ oznacza dwie cząsteczki amoniaku, a indeks $3$ oznacza trzy atomy wodoru w każdej cząsteczce. Łącznie to $2$ atomy azotu i $6$ atomów wodoru.' }
  - { front: 'Co mówi prawo zachowania masy?', back: 'Łączna masa substratów biorących udział w reakcji chemicznej jest równa łącznej masie powstałych produktów.' }
  - { front: 'Co mówi prawo stałości składu?', back: 'Każdy związek chemiczny, niezależnie od sposobu otrzymania, ma zawsze stały skład jakościowy i stały stosunek masowy pierwiastków.' }
  - { front: 'Kim jest katalizator i gdzie wpisujemy go w równaniu?', back: 'To substancja przyspieszająca reakcję chemiczną, która nie ulega trwałemu zużyciu. W równaniu zapisujemy ją nad strzałką.' }
  - { front: 'Jakie są trzy metody pomiaru szybkości reakcji ze stoperem?', back: '1) Czas do zmiany barwy lub zmętnienia roztworu, 2) czas do zaniku substancji stałej, 3) czas wydzielenia określonej objętości gazu.' }
  - { front: 'Dlaczego rozdrobnienie ciała stałego przyspiesza reakcję?', back: 'Zwiększa powierzchnię styku z drugim substratem – znacznie więcej drobin może zderzać się i reagować jednocześnie.' }
  - { front: 'Jak temperatura przyspiesza reakcję na poziomie drobin?', back: 'Wyższa temperatura zwiększa prędkość drobin, przez co zderzają się one częściej i mocniej (więcej zderzeń jest skutecznych).' }
```

```match
title: Połącz pojęcie lub zapis z właściwym opisem
pairs:
  - { left: '$\text{węgiel} + \text{tlen} \to \text{tlenek węgla(IV)}$', right: 'schemat słowny reakcji chemicznej' }
  - { left: '$4\text{Al} + 3\text{O}_2 \to 2\text{Al}_2\text{O}_3$', right: 'zbilansowane cząsteczkowe równanie reakcji' }
  - { left: '$\text{MnO}_2$ zapisany nad strzałką', right: 'katalizator przyspieszający rozkład $\text{H}_2\text{O}_2$' }
  - { left: 'Kolba z założonym balonem na wadze', right: 'doświadczenie potwierdzające prawo zachowania masy z wydzielaniem gazu' }
  - { left: 'Metoda „znikającego krzyżyka”', right: 'pomiar czasu do zmętnienia roztworu' }
  - { left: 'Stosunek $m_{\text{H}} : m_{\text{O}} = 1 : 8$ w każdej próbce wody', right: 'ilustracja prawa stałości składu' }
```

```order
task: Ułóż kroki poprawnego bilansowania i odczytu równania reakcji chemicznej od początku do końca.
items:
  - Zapisz poprawne wzory wszystkich substratów po lewej i produktów po prawej stronie strzałki.
  - Policz liczbę atomów każdego pierwiastka osobno po lewej i po prawej stronie równania.
  - Dobierz najmniejsze całkowite współczynniki stechiometryczne przed wzorami, nie zmieniając indeksów dolnych.
  - Sprawdź ponownie, czy liczba atomów każdego pierwiastka zgadza się po obu stronach.
  - Odczytaj równanie słownie, podając nazwy drobin i ich wzajemny stosunek liczbowy.
```

```scene
model: chemia/bilans-i-masa-reakcji
title: Przypomnij i sprawdź – nadmiar substratu
caption: 'Długość słupka odpowiada masie. Zanim przejdziesz do kroku „Sprawdź”, policz wynik w zeszycie.'
height: 460
params: { widok: sklad, tryb: nadmiar, zwiazek: MgO, skala: 26 }
controls:
  - { id: mA, label: Masa magnezu, type: slider, min: 3, max: 15, step: 3, value: 6, unit: g }
  - { id: mB, label: Masa tlenu, type: slider, min: 1, max: 10, step: 1, value: 5, unit: g }
steps:
  - title: Pytanie 1
    text: 'W naczyniu jest $6\ \text{g}$ magnezu i $5\ \text{g}$ tlenu, a stosunek masowy w tlenku magnezu to $3 : 2$. Czy cały tlen przereaguje?'
    state: { mA: 6, mB: 5, pokaz: 0 }
  - title: Podpowiedź
    text: 'Sprawdź, ile tlenu potrzebuje cały magnez. Co stanie się z resztą?'
    state: { mA: 6, mB: 5, pokaz: 1 }
  - title: Sprawdź
    text: 'Nadmiar tlenu zostaje w naczyniu. Do masy produktu dodajemy tylko to, co przereagowało.'
    state: { mA: 6, mB: 5, pokaz: 3 }
  - title: Pytanie 2
    text: 'Teraz jest $9\ \text{g}$ magnezu i tylko $4\ \text{g}$ tlenu. Który substrat skończy się pierwszy i ile powstanie tlenku magnezu?'
    state: { mA: 9, mB: 4, pokaz: 0 }
  - title: Sprawdź
    text: 'Tym razem brakuje tlenu, więc to magnez zostaje w nadmiarze. Zmieniaj suwaki i układaj własne zadania.'
    state: { mA: 9, mB: 4, pokaz: 3 }
parts:
  - id: stosunek
    name: Stosunek masowy
    text: 'W tlenku magnezu masa magnezu do masy tlenu to zawsze $3 : 2$.'
  - id: pierwiastek-a
    name: Magnez
    text: 'Masa magnezu w naczyniu. Pełna część słupka przereaguje.'
  - id: pierwiastek-b
    name: Tlen
    text: 'Masa tlenu w naczyniu. Pełna część słupka przereaguje.'
  - id: nadmiar
    name: Nadmiar
    text: 'Część substratu, dla której zabrakło drugiego substratu. Nie wchodzi do produktu.'
  - id: produkt
    name: Tlenek magnezu
    text: 'Masa produktu to suma mas przereagowanych części obu substratów.'
```

## Zadania powtórkowe – rozwiąż w zeszycie

```reveal
title: Zadanie 1 – schemat słowny, bilansowanie, odczyt i model
prompt: 'Amoniak ($\text{NH}_3$) powstaje w reakcji azotu ($\text{N}_2$) z wodorem ($\text{H}_2$) w obecności katalizatora żelazowego ($\text{Fe}$). a) Zapisz schemat słowny tej reakcji. b) Napisz i zbilansuj cząsteczkowe równanie reakcji (z katalizatorem nad strzałką). c) Odczytaj to równanie, podając nazwy drobin i ich stosunek liczbowy. d) Ile kulek (atomów) azotu i ile kulek wodoru trzeba przygotować do zbudowania modelu tej reakcji?'
hint: 'Pamiętaj, że azot i wodór występują jako cząsteczki dwuatomowe ($\text{N}_2$ i $\text{H}_2$), a po prawej w $\text{NH}_3$ mamy $3$ atomy wodoru (wspólna wielokrotność $2$ i $3$ to $6$).'
answer: |
  **a) Schemat słowny:**

  $$
  \text{azot} + \text{wodór} \xrightarrow{\text{żelazo}} \text{amoniak}
  $$

  **b) Równanie zbilansowane:**

  $$
  \text{N}_2 + 3\text{H}_2 \xrightarrow{\text{Fe}} 2\text{NH}_3
  $$

  **c) Odczyt równania:** Jedna cząsteczka azotu reaguje w obecności katalizatora żelazowego z trzema cząsteczkami wodoru, tworząc dwie cząsteczki amoniaku (stosunek liczbowy cząsteczek $\text{N}_2 : \text{H}_2 : \text{NH}_3 = 1 : 3 : 2$; substraty: azot i wodór, produkt: amoniak, katalizator: żelazo).

  **d) Model cząsteczkowy:** Potrzeba $2$ kulek azotu i $6$ kulek wodoru – dokładnie tyle samo przed reakcją i po reakcji!
```

```reveal
title: Zadanie 2 – prawo zachowania masy i otwarta zlewka
prompt: 'Na szalce wagi postawiono otwartą zlewkę z octem i wsypano $5\ \text{g}$ sody oczyszczonej. Podczas burzliwego pienienia wskazanie wagi zmniejszyło się o $2{,}2\ \text{g}$. Czy to doświadczenie obala prawo zachowania masy? Wyjaśnij, co się stało i jak zmodyfikować zestaw, aby wskazanie wagi nie uległo zmianie.'
hint: 'Pomyśl, w jakim stanie skupienia jest jeden z produktów reakcji sody z octem.'
answer: 'Doświadczenie **nie obala** prawa zachowania masy! W reakcji sody z octem wydziela się gaz – tlenek węgla(IV) ($\text{CO}_2$). Ponieważ zlewka była otwarta, $2{,}2\ \text{g}$ gazu ulotniło się do powietrza i przestało naciskać na szalkę wagi. Aby wskazanie wagi pozostało niezmienne, reakcję należy przeprowadzić w **naczyniu zamkniętym**, np. w kolbie stożkowej ze szczelnie naciągniętym na szyjkę balonem (który zatrzyma cały wydzielony gaz).'
```

```reveal
title: Zadanie 3 – obliczenia masowe z nadmiarem substratu
prompt: 'W siarczku żelaza(II) ($\text{FeS}$) stosunek masowy żelaza do siarki wynosi $m_{\text{Fe}} : m_{\text{S}} = 7 : 4$. a) Zmieszano $21\ \text{g}$ żelaza i $15\ \text{g}$ siarki, a następnie ogrzano do zajścia reakcji. Oblicz masę powstałego $\text{FeS}$ oraz wskaż, który substrat i w jakiej masie pozostał w nadmiarze. b) Podczas rozkładu termicznego $25\ \text{g}$ węglanu wapnia ($\text{CaCO}_3$) powstało $14\ \text{g}$ tlenku wapnia ($\text{CaO}$). Ile gramów $\text{CO}_2$ się wydzieliło?'
hint: 'W podpunkcie a) sprawdź, ile siarki potrzeba dla $21\ \text{g}$ żelaza ($21 : 7 = 3$ porcje).'
idea: 'W reakcji atomy nie znikają, tylko łączą się w nowe drobiny. Stąd dwa prawa: **stałości składu** – w $\text{FeS}$ jeden atom żelaza łączy się zawsze z jednym atomem siarki, więc masy łączą się zawsze w stosunku $7 : 4$; i **zachowania masy** – produkty ważą razem tyle, ile substraty.'
parts:
  - label: 'a) Masa $\text{FeS}$ i nadmiar substratu'
    steps:
      - eq: '21\ \text{g} : 7\ \text{g} = 3\ \text{porcje}'
        op: 'Liczymy siarkę potrzebną dla $3$ porcji żelaza'
        why: 'Na każde $7\ \text{g}$ żelaza przypadają dokładnie $4\ \text{g}$ siarki – tyle ważą atomy siarki, z którymi połączą się te atomy żelaza.'
      - eq: 'm_{\text{S, zużyta}} = 3 \cdot 4\ \text{g} = 12\ \text{g}'
        op: 'Dodajemy masy, które przereagowały'
        why: 'Siarki wsypano $15\ \text{g}$, ale związać może się tylko $12\ \text{g}$. Do produktu wchodzi wyłącznie to, co się połączyło: całe żelazo i $12\ \text{g}$ siarki.'
      - eq: 'm_{\text{FeS}} = 21\ \text{g} + 12\ \text{g} = 33\ \text{g}'
        op: 'Odejmujemy zużytą siarkę od wsypanej'
        why: 'Żelazo się skończyło, więc reszta siarki nie ma już z czym reagować – zostaje w nadmiarze.'
      - eq: 'm_{\text{S, nadmiar}} = 15\ \text{g} - 12\ \text{g} = 3\ \text{g}'
    final: 'm_{\text{FeS}} = 33\ \text{g} \quad \text{oraz} \quad m_{\text{S, nadmiar}} = 3\ \text{g}'
  - label: 'b) Masa wydzielonego $\text{CO}_2$'
    task: 'm_{\text{CaCO}_3} = m_{\text{CaO}} + m_{\text{CO}_2}'
    idea: 'Węglan wapnia rozpada się na tlenek wapnia i tlenek węgla(IV). Wszystkie jego atomy trafiają do tych dwóch produktów, więc razem ważą one $25\ \text{g}$ – gaz to reszta po odjęciu $\text{CaO}$.'
    final: 'm_{\text{CO}_2} = 25\ \text{g} - 14\ \text{g} = 11\ \text{g}'
```

```reveal
title: Zadanie 4 – skład procentowy i masa pierwiastka
prompt: 'a) W tlenku węgla(IV) ($\text{CO}_2$) stosunek masowy węgla do tlenu wynosi $m_{\text{C}} : m_{\text{O}} = 3 : 8$. Oblicz skład procentowy tego związku (z dokładnością do $0{,}1\%$). b) W $88\ \text{g}$ tego gazu oblicz masę węgla i masę tlenu.'
hint: 'Cały związek ma $3 + 8 = 11$ części masowych.'
idea: 'Stosunek $3 : 8$ znaczy, że masę $\text{CO}_2$ można podzielić na $3 + 8 = 11$ równych części: $3$ przypadają na węgiel, $8$ na tlen. Ten podział jest taki sam w każdej porcji gazu, bo każda cząsteczka ma ten sam skład – jeden atom węgla i dwa atomy tlenu.'
parts:
  - label: 'a) Skład procentowy'
    steps:
      - eq: '3 + 8 = 11\ \text{części}'
        op: 'Węgiel to $3$ z $11$ części'
        why: 'Procent to liczba setnych części całości: ułamek „$3$ z $11$” zamieniamy na procenty, mnożąc go przez $100\%$.'
      - eq: '\%\ \text{C} = \frac{3}{11} \cdot 100\% \approx 27{,}3\%'
        op: 'Tlen to $8$ z $11$ części'
      - eq: '\%\ \text{O} = \frac{8}{11} \cdot 100\% \approx 72{,}7\%'
        op: 'Sprawdzamy sumę'
        why: 'Związek składa się tylko z węgla i tlenu, więc ich udziały muszą razem dać całość, czyli $100\%$.'
      - eq: '27{,}3\% + 72{,}7\% = 100\%'
    final: '\%\ \text{C} \approx 27{,}3\% \quad \text{oraz} \quad \%\ \text{O} \approx 72{,}7\%'
  - label: 'b) Masa węgla i tlenu w $88\ \text{g}$'
    steps:
      - eq: 'm_{1\ \text{części}} = 88\ \text{g} : 11 = 8\ \text{g}'
        op: 'Mnożymy masę jednej części przez $3$ (węgiel) i przez $8$ (tlen)'
        why: '$88\ \text{g}$ gazu dzieli się na te same $11$ równych części co każda porcja $\text{CO}_2$ – każda część waży tu $8\ \text{g}$.'
      - eq: '\begin{aligned} m_{\text{C}} &= 3 \cdot 8\ \text{g} = 24\ \text{g} \\ m_{\text{O}} &= 8 \cdot 8\ \text{g} = 64\ \text{g} \end{aligned}'
        op: 'Sprawdzamy sumę'
      - eq: '24\ \text{g} + 64\ \text{g} = 88\ \text{g}'
    final: 'm_{\text{C}} = 24\ \text{g} \quad \text{oraz} \quad m_{\text{O}} = 64\ \text{g}'
```

```reveal
title: Zadanie 5 – tabela szybkości reakcji i przewidywanie
prompt: 'W trzech kolbach mierzono czas zebrania $50\ \text{cm}^3$ wodoru w reakcji $1\ \text{g}$ cynku z $50\ \text{cm}^3$ kwasu: Próba A (granulki cynku, kwas $5\%$, $20^\circ\text{C}$) – $84\ \text{s}$; Próba B (granulki cynku, kwas $10\%$, $20^\circ\text{C}$) – $42\ \text{s}$; Próba C (pył cynkowy, kwas $10\%$, $20^\circ\text{C}$) – $14\ \text{s}$. a) Porównaj próby A i B – jaki czynnik zbadano i jaki wniosek z tego wynika? b) Porównaj próby B i C – jaki czynnik zbadano? c) Przewidź, jak zmieni się czas w próbie C, jeśli kwas przed reakcją schłodzimy do $5^\circ\text{C}$.'
hint: 'Porównuj pary prób, które różnią się dokładnie JEDNYM warunkiem!'
answer: |
  **a) Próby A i B:** Różnią się tylko **stężeniem kwasu** ($5\%$ wobec $10\%$). Dwukrotny wzrost stężenia skrócił czas z $84\ \text{s}$ do $42\ \text{s}$ – wniosek: wzrost stężenia substratu zwiększa szybkość reakcji.

  **b) Próby B i C:** Różnią się wyłącznie **stopniem rozdrobnienia cynku** (granulki wobec pyłu). Pył reaguje $3$ razy szybciej dzięki większej powierzchni styku.

  **c) Schłodzenie kwasu do $5^\circ\text{C}$:** Obniżenie temperatury z $20^\circ\text{C}$ do $5^\circ\text{C}$ spowolni ruch drobin, więc reakcja zwolni, a czas zebrania $50\ \text{cm}^3$ gazu **wydłuży się** (będzie dłuższy niż $14\ \text{s}$).
```

## Sprawdź się

```quiz
title: Mini-test powtórkowy przed sprawdzianem
questions:
  - question: 'Które z poniższych równań reakcji jest poprawnie zbilansowane?'
    options:
      - text: '$2\text{Mg} + \text{O}_2 \to 2\text{MgO}$'
        correct: true
      - text: '$\text{Mg} + \text{O}_2 \to \text{MgO}_2$'
        feedback: 'Wzór tlenku magnezu to $\text{MgO}$, nie wolno dopisywać dwójki jako indeksu dolnego!'
      - text: '$2\text{H}_2 + 2\text{O}_2 \to 2\text{H}_2\text{O}$'
        feedback: 'Policz atomy tlenu: po lewej są $4$, a po prawej tylko $2$.'
      - text: '$\text{Fe} + \text{Cl}_2 \to \text{FeCl}_3$'
        feedback: 'Liczba atomów chloru się nie zgadza ($2$ po lewej, $3$ po prawej). Poprawnie: $2\text{Fe} + 3\text{Cl}_2 \to 2\text{FeCl}_3$.'
  - question: 'Co oznaczają współczynniki w równaniu $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$?'
    options:
      - text: 'Dwie cząsteczki wodoru reagują z jedną cząsteczką tlenu, tworząc dwie cząsteczki wody (stosunek liczbowy $2 : 1 : 2$).'
        correct: true
      - text: 'Dwa gramy wodoru reagują z jednym gramem tlenu, dając dwa gramy wody.'
        feedback: 'Współczynniki stechiometryczne pokazują stosunek LICZBY cząsteczek, a nie stosunek masowy w gramach!'
      - text: 'Dwa atomy wodoru łączą się z jednym atomem tlenu.'
        feedback: 'W zapisie $\text{H}_2$ i $\text{O}_2$ występują cząsteczki dwuatomowe – łącznie mamy $4$ atomy wodoru i $2$ atomy tlenu.'
  - question: 'W tlenku miedzi(II) stosunek masowy wynosi $m_{\text{Cu}} : m_{\text{O}} = 4 : 1$. Jaka jest zawartość procentowa miedzi w tym związku?'
    options:
      - text: '$80\%$'
        correct: true
      - text: '$40\%$'
        feedback: 'Cały związek ma $4 + 1 = 5$ części masowych, więc miedź stanowi $\frac{4}{5} \cdot 100\% = 80\%$.'
      - text: '$20\%$'
        feedback: '$20\%$ to zawartość procentowa tlenu ($\frac{1}{5} \cdot 100\%$), a pytanie dotyczy miedzi!'
      - text: '$75\%$'
        feedback: 'Sprawdź sumę części: $4 + 1 = 5$, nie $4$! Udział miedzi to $\frac{4}{5} \cdot 100\% = 80\%$.'
  - question: 'W otwartej parownicy spalono wstążkę magnezową. Produkt ($\text{MgO}$) ważył WIĘCEJ niż początkowa wstążka magnezu. Dlaczego?'
    options:
      - text: 'Ponieważ magnez połączył się z tlenem pobranym z powietrza, a masa tlenu dodała się do masy magnezu.'
        correct: true
      - text: 'Ponieważ podczas spalania w płomieniu powstają nowe atomy i łamane jest prawo zachowania masy.'
        feedback: 'Prawo zachowania masy nigdy nie jest łamane – dodatkowa masa pochodzi z tlenu z powietrza!'
      - text: 'Ponieważ ciepło ma dużą masę i zostało uwięzione w proszku.'
        feedback: 'Wzrost masy wynika z przyłączenia atomów tlenu do atomów magnezu.'
  - question: 'Która z poniższych zmian NIE zwiększy szybkości reakcji tabletki musującej z wodą?'
    options:
      - text: 'Schłodzenie wody w lodówce przed wrzuceniem tabletki.'
        correct: true
      - text: 'Podgrzanie wody przed wrzuceniem tabletki.'
        feedback: 'Podgrzanie wody zwiększa temperaturę, a więc przyspiesza reakcję.'
      - text: 'Rozkruszenie tabletki na drobny proszek przed wsypaniem do wody.'
        feedback: 'Rozdrobnienie zwiększa powierzchnię styku i wyraźnie przyspiesza reakcję.'
      - text: 'Zastosowanie ciepłej wody zamiast zimnej.'
        feedback: 'Ciepła woda przyspiesza ruch drobin i skraca czas reakcji.'
  - question: 'W doświadczeniu z rozkładem $\text{H}_2\text{O}_2$ enzym katalaza w ziemniaku pełni rolę:'
    options:
      - text: 'katalizatora – przyspiesza rozkład, obniżając próg energetyczny reakcji, i sam nie zużywa się trwale'
        correct: true
      - text: 'substratu, z którego powstaje cały wydzielony tlen'
        feedback: 'Tlen pochodzi z rozkładu $\text{H}_2\text{O}_2$, a katalaza jedynie przyspiesza ten proces.'
      - text: 'produktu końcowego reakcji'
        feedback: 'Produktami rozkładu są woda i tlen; katalaza jest obecna już przed reakcją i nie wchodzi w skład produktów.'
```

## Podsumowanie – checklista przed sprawdzianem

- Potrafię zapisać schemat słowny reakcji oraz odróżnić substraty od produktów i katalizatora.
- Umiem zbilansować cząsteczkowe równanie reakcji, dobierając współczynniki bez zmieniania indeksów dolnych, oraz odczytać stosunki liczbowe cząsteczek i narysować ich modele.
- Rozumiem prawo zachowania masy i prawo stałości składu – potrafię je wyjaśnić na doświadczeniu w naczyniu zamkniętym.
- Rozwiązuję wszystkie cztery typy obliczeń: masę produktu (także z nadmiarem), masę brakującego substratu lub produktu, skład procentowy oraz masę pierwiastka w próbce.
- Znam trzy metody pomiaru szybkości reakcji ze stoperem (pamiętając, że krótszy czas = szybsza reakcja) oraz potrafię przewidzieć wpływ temperatury, stężenia, rozdrobnienia i katalizatora.
