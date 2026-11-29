---
title: "Obliczenia z masą substratów, produktów i składem procentowym"
requirements: ["5.6"]
minutes: 45
status: szkic
goals:
  - 'obliczysz masę produktu z mas substratów – także wtedy, gdy jednego substratu jest w nadmiarze,'
  - 'wyznaczysz masę brakującego substratu lub produktu na podstawie prawa zachowania masy,'
  - 'obliczysz skład procentowy związku chemicznego ze stosunku masowego albo z mas pierwiastków w próbce,'
  - 'obliczysz masę wybranego pierwiastka w próbce związku ze składu procentowego lub ze stosunku masowego.'
keywords: [prawo zachowania masy, prawo stałości składu, stosunek masowy, nadmiar substratu, skład procentowy, substrat, produkt]
---

## Przepis z dokładnością do grama

Wyobraź sobie składanie rowerów w warsztacie. Każdy gotowy rower składa się dokładnie z **jednej ramy** i **dwóch kół**. Jeśli na półce leżą 3 ramy i 8 kół, ile kompletnych rowerów uda się złożyć? Dokładnie 3 – bo po wykorzystaniu 6 kół zabraknie ram, a 2 koła po prostu zostaną na zapas.

Z reakcjami chemicznymi jest tak samo, tylko zamiast liczyć koła na sztuki, w laboratorium wygodniej ważyć substancje na wadze. Z poprzedniej lekcji znasz już dwa fundamenty chemii ilościowej:

- **Prawo zachowania masy**: łączna masa wszystkich substratów biorących udział w reakcji jest równa łącznej masie wszystkich otrzymanych produktów.
- **Prawo stałości składu**: pierwiastki tworzące dany związek chemiczny łączą się ze sobą zawsze w stałym **stosunku masowym**.

Co właściwie znaczy zapis $m_{\text{H}} : m_{\text{O}} = 1 : 8$ dla wody ($\text{H}_2\text{O}$)? Nie znaczy to, że wody da się zrobić tylko z $1\ \text{g}$ wodoru i $8\ \text{g}$ tlenu! Oznacza to, że **na każdą $1$ część masową wodoru przypada zawsze dokładnie $8$ takich samych części masowych tlenu** – może to być $1\ \text{g}$ i $8\ \text{g}$, ale równie dobrze $2\ \text{g}$ i $16\ \text{g}$ albo $10\ \text{kg}$ i $80\ \text{kg}$.

```callout
kind: zapamietaj
title: Dwie zasady, które rozwiązują wszystkie obliczenia z tej lekcji
text: '1. W reakcji nic nie znika ani nie powstaje z niczego: suma mas przereagowanych substratów zawsze równa się sumie mas produktów. 2. Jeśli jeden substrat jest w **nadmiarze**, to nadwyżka nie wchodzi do produktu – zostaje obok niego w naczyniu.'
```

## Typ 1 – Masa produktu na podstawie mas substratów

Najprostsza sytuacja pojawia się wtedy, gdy substraty zmieszano dokładnie w takim stosunku masowym, w jakim reagują – wtedy oba zużywają się całkowicie. Na przykład w siarczku żelaza(II) ($\text{FeS}$) żelazo łączy się z siarką w stosunku $m_{\text{Fe}} : m_{\text{S}} = 7 : 4$. Po ogrzaniu $14\ \text{g}$ żelaza z $8\ \text{g}$ siarki (czyli dwa razy większych porcji: $14 : 8 = 7 : 4$) oba substraty przereagują całkowicie i powstanie:

$$
m_{\text{FeS}} = 14\ \text{g} + 8\ \text{g} = 22\ \text{g}
$$

A co wtedy, gdy ktoś wsypie jednego substratu za dużo? Tu działa zasada „rowerów i zapasowych kół”. Prześledź taki przypadek krok po kroku!

```scene
model: chemia/bilans-i-masa-reakcji
title: Nadmiar substratu na słupkach
caption: 'Długość słupka odpowiada masie. Przerywana ramka to część substratu, która nie ma już z czym przereagować.'
height: 460
params: { widok: sklad, tryb: nadmiar, zwiazek: MgO, skala: 26 }
controls:
  - { id: mA, label: Masa magnezu, type: slider, min: 3, max: 15, step: 3, value: 12, unit: g }
  - { id: mB, label: Masa tlenu, type: slider, min: 2, max: 12, step: 2, value: 10, unit: g }
steps:
  - title: Co mamy w naczyniu?
    text: 'W naczyniu jest $12\ \text{g}$ magnezu i $10\ \text{g}$ tlenu. W tlenku magnezu pierwiastki łączą się zawsze w stosunku $3 : 2$.'
    state: { mA: 12, mB: 10, pokaz: 0 }
  - title: Ile tlenu potrzebuje magnez?
    text: 'Dzielimy magnez na porcje po $3\ \text{g}$ – na każdą przypadają $2\ \text{g}$ tlenu. Na słupku tlenu widać, ile go naprawdę potrzeba.'
    state: { mA: 12, mB: 10, pokaz: 1 }
  - title: Nadmiar
    text: 'Część słupka tlenu w przerywanej ramce to **nadmiar**. Ten tlen nie ma już z czym się połączyć i zostanie w naczyniu.'
    state: { mA: 12, mB: 10, pokaz: 2 }
  - title: Masa produktu
    text: 'Do tlenku magnezu wchodzi cały magnez i tylko przereagowana część tlenu. Dodajemy wyłącznie pełne części słupków.'
    state: { mA: 12, mB: 10, pokaz: 3 }
  - title: A teraz odwrotnie
    text: 'Tym razem tlenu jest mało. Który substrat skończy się pierwszy i co zostanie w nadmiarze? Zmieniaj suwaki i przewiduj wynik, zanim na niego spojrzysz.'
    state: { mA: 9, mB: 4, pokaz: 3 }
parts:
  - id: stosunek
    name: Stosunek masowy
    text: 'W tlenku magnezu masa magnezu do masy tlenu to zawsze $3 : 2$ – wynika to z mas atomów ($24\ \text{u}$ i $16\ \text{u}$).'
  - id: pierwiastek-a
    name: Magnez
    text: 'Masa magnezu wprowadzonego do naczynia. Pełna część słupka przereaguje.'
  - id: pierwiastek-b
    name: Tlen
    text: 'Masa tlenu wprowadzonego do naczynia. Pełna część słupka przereaguje.'
  - id: nadmiar
    name: Nadmiar
    text: 'Część substratu ponad to, czego wymaga stosunek masowy. Nie wchodzi do produktu – zostaje obok niego.'
  - id: produkt
    name: Tlenek magnezu
    text: 'Masa produktu to suma mas **przereagowanych** części obu substratów.'
```

```steps
title: 'Przykład 1 (z nadmiarem substratu): spalanie magnezu w tlenie'
steps:
  - icon: 📋
    title: Treść zadania
    text: 'W tlenku magnezu ($\text{MgO}$) stosunek masowy magnezu do tlenu wynosi $m_{\text{Mg}} : m_{\text{O}} = 3 : 2$. Do reakcji użyto $12\ \text{g}$ magnezu i $10\ \text{g}$ tlenu. Oblicz masę powstałego tlenku magnezu i sprawdź, czy któryś substrat pozostał w nadmiarze.'
  - icon: 🔍
    title: Krok 1 – sprawdź, ile tlenu potrzebuje cały magnez
    text: 'Według stosunku $3 : 2$ na każde $3\ \text{g}$ magnezu przypadają $2\ \text{g}$ tlenu. W naszej próbce mamy $12\ \text{g}$ magnezu, czyli $12 : 3 = 4$ porcje po $3\ \text{g}$. Potrzebujemy więc $4 \cdot 2\ \text{g} = 8\ \text{g}$ tlenu.'
  - icon: ⚖️
    title: Krok 2 – znajdź substrat w nadmiarze
    text: 'W naczyniu jest $10\ \text{g}$ tlenu, a do pełnego przereagowania magnezu wystarczy $8\ \text{g}$. Oznacza to, że **tlen jest w nadmiarze**. Nie przereaguje $10\ \text{g} - 8\ \text{g} = 2\ \text{g}$ tlenu.'
  - icon: ➕
    title: Krok 3 – dodaj tylko przereagowane masy
    text: 'Do tlenku magnezu wchodzi cały magnez ($12\ \text{g}$) i tylko ta część tlenu, która przereagowała ($8\ \text{g}$): $m_{\text{MgO}} = 12\ \text{g} + 8\ \text{g} = 20\ \text{g}$.'
  - icon: ✅
    title: Sprawdzenie prawa zachowania masy
    text: 'Przed reakcją w naczyniu było $12\ \text{g} + 10\ \text{g} = 22\ \text{g}$ substancji. Po reakcji mamy $20\ \text{g}$ tlenku magnezu plus $2\ \text{g}$ nieprzereagowanego tlenu – razem nadal dokładnie $22\ \text{g}$!'
done: Nadmiar policzony bez błędu!
```

```callout
kind: uwaga
title: Najczęstsza pułapka przy nadmiarze
text: 'Jeśli w treści zadania podano **stosunek masowy** i masy obu substratów, ZAWSZE najpierw sprawdź, czy zgadzają się ze stosunkiem! Gdyby w przykładzie powyżej po prostu dodać $12\ \text{g} + 10\ \text{g} = 22\ \text{g}$, wynik byłby błędny – bo $2\ \text{g}$ tlenu nie miały już z czym się połączyć.'
```

## Typ 2 – Masa jednego substratu z masy drugiego substratu i produktów

Wiele reakcji przebiega z udziałem niewidocznych gazów, których trudno odważyć bezpośrednio na szkolnej wadze. Wtedy właśnie prawo zachowania masy działa jak świetny kalkulator: wystarczy zważyć substancje stałe, a masę gazu po prostu odjąć!

Spójrz na dwie typowe sytuacje:

1. **Spalanie magnezu w tlenie** ($2\text{Mg} + \text{O}_2 \to 2\text{MgO}$): spalono $6\ \text{g}$ wstążki magnezowej i otrzymano $10\ \text{g}$ białego proszku tlenku magnezu. Ile gramów tlenu pobrał magnez z powietrza?
   $$m_{\text{O}_2} = m_{\text{MgO}} - m_{\text{Mg}} = 10\ \text{g} - 6\ \text{g} = 4\ \text{g}$$
2. **Rozkład termiczny węglanu wapnia** ($\text{CaCO}_3 \xrightarrow{T} \text{CaO} + \text{CO}_2$): podczas silnego ogrzewania (prażenia) $50\ \text{g}$ węglanu wapnia otrzymano $28\ \text{g}$ stałego tlenku wapnia ($\text{CaO}$). Ile gramów gazowego tlenku węgla(IV) ($\text{CO}_2$) ulotniło się podczas prażenia?
   $$m_{\text{CO}_2} = m_{\text{CaCO}_3} - m_{\text{CaO}} = 50\ \text{g} - 28\ \text{g} = 22\ \text{g}$$

A jeśli w reakcji biorą udział dwa substraty i powstają dwa produkty? Zasada pozostaje identyczna – suma lewej strony równa się sumie prawej strony!

```steps
title: 'Przykład 2: dwa substraty i dwa produkty'
steps:
  - icon: 📋
    title: Treść zadania
    text: 'Tlenek miedzi(II) reaguje z wodorem według równania $\text{CuO} + \text{H}_2 \xrightarrow{T} \text{Cu} + \text{H}_2\text{O}$. Z $40\ \text{g}$ tlenku miedzi(II) otrzymano $32\ \text{g}$ czystej miedzi i $9\ \text{g}$ pary wodnej. Oblicz masę wodoru użytego w tej reakcji.'
  - icon: ⚖️
    title: Krok 1 – zapisz bilans mas
    text: 'Z prawa zachowania masy: $m_{\text{CuO}} + m_{\text{H}_2} = m_{\text{Cu}} + m_{\text{H}_2\text{O}}$.'
  - icon: ➕
    title: Krok 2 – policz łączną masę produktów
    text: 'Po prawej stronie mamy razem $32\ \text{g} + 9\ \text{g} = 41\ \text{g}$ produktów.'
  - icon: ➖
    title: Krok 3 – wyznacz brakujący substrat
    text: 'Skoro łączna masa substratów też musi wynosić $41\ \text{g}$, to masa wodoru wynosi $m_{\text{H}_2} = 41\ \text{g} - 40\ \text{g} = 1\ \text{g}$.'
done: Bilans lewej i prawej strony zawsze się zgadza!
```

## Typ 3 – Skład procentowy związku chemicznego

Na opakowaniu soku albo czekolady czytasz: „zawartość kakao $70\%$”. W chemii robimy dokładnie to samo – podajemy **skład procentowy związku chemicznego**, czyli informację, jaką część masy całego związku (wyrażoną w procentach) stanowi każdy z jego pierwiastków. Innymi słowy: ile gramów danego pierwiastka przypada na każde $100\ \text{g}$ czystego związku.

```callout
kind: definicja
title: Skład procentowy związku chemicznego
text: '**Skład procentowy** określa, jaki procent masy całego związku chemicznego stanowi masa każdego z tworzących go pierwiastków: $\% \text{pierwiastka} = \frac{m_{\text{pierwiastka}}}{m_{\text{związku}}} \cdot 100\%$. Suma zawartości procentowych wszystkich pierwiastków w związku zawsze wynosi $100\%$.'
```

Skład procentowy można obliczyć na dwa sposoby – z **mas w próbce** albo ze **stosunku masowego**:

- **Z mas w próbce:** W próbce tlenku miedzi(II) ($\text{CuO}$) o masie $20\ \text{g}$ znajduje się $16\ \text{g}$ miedzi i $4\ \text{g}$ tlenu.
  $$\% \text{Cu} = \frac{16\ \text{g}}{20\ \text{g}} \cdot 100\% = 80\% \qquad \% \text{O} = \frac{4\ \text{g}}{20\ \text{g}} \cdot 100\% = 20\%$$
  Sprawdzenie: $80\% + 20\% = 100\%$.

```scene
model: chemia/bilans-i-masa-reakcji
title: Części masowe, procenty i masa jednej części
caption: 'Pasek to cała masa związku podzielona na równe części masowe. Kolory: wodór biały, tlen czerwony, węgiel ciemnoszary.'
height: 460
params: { widok: sklad, tryb: procent }
controls:
  - id: zwiazek
    label: Związek
    type: choice
    value: H2O
    options: [{ value: H2O, label: 'woda H₂O' }, { value: CO2, label: 'tlenek węgla(IV) CO₂' }]
  - { id: procenty, label: Pokaż procenty, type: toggle, value: false }
  - { id: mProbki, label: Masa próbki, type: slider, min: 0, max: 110, step: 11, value: 0, unit: g }
steps:
  - title: Woda w dziewięciu częściach
    text: 'Stosunek $1 : 8$ oznacza: 1 część masy to wodór, 8 takich samych części to tlen. Cały pasek ma więc 9 równych części.'
    state: { zwiazek: H2O, procenty: false, mProbki: 0 }
  - title: Części zamieniamy na procenty
    text: 'Wodór to 1 część z 9, tlen to 8 części z 9. Procenty pokazują to samo, tylko w przeliczeniu na 100 części.'
    state: { zwiazek: H2O, procenty: true, mProbki: 0 }
  - title: Tlenek węgla(IV) w jedenastu częściach
    text: 'W $\text{CO}_2$ stosunek masy węgla do masy tlenu to $3 : 8$. Razem $3 + 8 = 11$ części.'
    state: { zwiazek: CO2, procenty: false, mProbki: 0 }
  - title: Masa jednej części
    text: 'Próbka waży $55\ \text{g}$. Dzielimy ją na 11 równych części, a potem bierzemy 3 części dla węgla i 8 dla tlenu.'
    state: { zwiazek: CO2, procenty: false, mProbki: 55 }
  - title: Twoja kolej
    text: 'Zmień masę próbki suwakiem. Najpierw oblicz w pamięci masę jednej części, potem sprawdź.'
    state: { zwiazek: CO2, procenty: false, mProbki: 33 }
parts:
  - id: zwiazek
    name: Cząsteczka związku
    text: 'Model jednej cząsteczki. Z liczby atomów i ich mas wynika stosunek masowy pierwiastków.'
  - id: stosunek
    name: Stosunek masowy
    text: 'Masy atomów jednego pierwiastka do mas atomów drugiego, skrócone do najmniejszych liczb całkowitych.'
  - id: pierwiastek-a
    name: Pierwszy pierwiastek
    text: 'Jego części masowe na pasku, udział procentowy i masa w próbce.'
  - id: pierwiastek-b
    name: Drugi pierwiastek
    text: 'Reszta paska. Procenty obu pierwiastków zawsze dają razem $100\%$.'
```

```steps
title: 'Przykład 3: skład procentowy wody ze stosunku masowego'
steps:
  - icon: 💧
    title: Treść zadania
    text: 'W wodzie ($\text{H}_2\text{O}$) stosunek masowy wodoru do tlenu wynosi $m_{\text{H}} : m_{\text{O}} = 1 : 8$. Oblicz skład procentowy wody (z dokładnością do $0{,}1\%$).'
  - icon: 🧩
    title: Krok 1 – policz wszystkie części masowe razem
    text: 'Cała cząsteczka wody (i każda porcja wody) składa się z $1$ części wodoru i $8$ części tlenu, czyli łącznie z $1 + 8 = 9$ części masowych.'
  - icon: 🧮
    title: Krok 2 – oblicz zawartość procentową wodoru
    text: 'Wodór stanowi $\frac{1}{9}$ masy całej wody: $\% \text{H} = \frac{1}{9} \cdot 100\% \approx 11{,}1\%$.'
  - icon: 🧮
    title: Krok 3 – oblicz zawartość procentową tlenu
    text: 'Tlen stanowi $\frac{8}{9}$ masy całej wody: $\% \text{O} = \frac{8}{9} \cdot 100\% \approx 88{,}9\%$. Możesz też odjąć od całości: $100\% - 11{,}1\% = 88{,}9\%$.'
done: Woda to w 88,9% tlen i tylko w 11,1% wodór!
```

```callout
kind: ciekawostka
title: Dlaczego w wodzie jest prawie 9 razy więcej tlenu niż wodoru, choć atomów wodoru jest dwa razy więcej?
text: 'We wzorze $\text{H}_2\text{O}$ na $1$ atom tlenu przypadają aż $2$ atomy wodoru. Atom tlenu jest jednak około $16$ razy cięższy od pojedynczego atomu wodoru! Dlatego dwa lekkie atomy wodoru ważą razem $2$ jednostki, a jeden ciężki atom tlenu aż $16$ jednostek – stąd stosunek masowy $2 : 16 = 1 : 8$.'
```

## Typ 4 – Masa pierwiastka w próbce związku

W hutnictwie żelaza albo przy projektowaniu leków bardzo często zadaje się pytanie odwrotne: mamy określoną masę związku (np. $200\ \text{g}$ tlenku żelaza) i chcemy wiedzieć, **ile gramów czystego pierwiastka** kryje się w tej próbce.

Tu również działają dwa równie proste tory obliczeń – zależnie od tego, co podano w zadaniu.

```steps
title: 'Przykład 4A (ze składu procentowego): ile żelaza jest w rudzie?'
steps:
  - icon: 🪨
    title: Treść zadania
    text: 'Tlenek żelaza(III) ($\text{Fe}_2\text{O}_3$, główny składnik rudy hematytowej) zawiera $70\%$ żelaza i $30\%$ tlenu. Oblicz, ile gramów żelaza znajduje się w $200\ \text{g}$ czystego tlenku żelaza(III).'
  - icon: 🧠
    title: Krok 1 – zrozum, co znaczy 70%
    text: 'Zawartość $70\%$ oznacza, że w każdych $100\ \text{g}$ tlenku znajduje się $70\ \text{g}$ żelaza (czyli ułamek $0{,}7$ całej masy).'
  - icon: ✖️
    title: Krok 2 – pomnóż masę próbki przez ułamek procentowy
    text: '$m_{\text{Fe}} = 70\% \cdot 200\ \text{g} = 0{,}7 \cdot 200\ \text{g} = 140\ \text{g}$. Pozostałe $200\ \text{g} - 140\ \text{g} = 60\ \text{g}$ to tlen.'
done: Z 200 g tego tlenku można maksymalnie odzyskać 140 g żelaza!
```

```steps
title: 'Przykład 4B (ze stosunku masowego): ile węgla zawiera CO₂?'
steps:
  - icon: 🫧
    title: Treść zadania
    text: 'W tlenku węgla(IV) ($\text{CO}_2$) stosunek masowy węgla do tlenu wynosi $m_{\text{C}} : m_{\text{O}} = 3 : 8$. Oblicz masę węgla i masę tlenu zawarte w $55\ \text{g}$ tego gazu.'
  - icon: 🧩
    title: Krok 1 – policz łączną liczbę części
    text: 'Związek składa się z $3$ części węgla i $8$ części tlenu – razem $3 + 8 = 11$ równych części masowych.'
  - icon: ➗
    title: Krok 2 – wyznacz masę jednej części
    text: 'Dzielimy masę całej próbki przez liczbę części: $55\ \text{g} : 11 = 5\ \text{g}$ przypada na jedną część.'
  - icon: ✖️
    title: Krok 3 – oblicz masy obu pierwiastków
    text: 'Węgiel to $3$ części: $m_{\text{C}} = 3 \cdot 5\ \text{g} = 15\ \text{g}$. Tlen to $8$ części: $m_{\text{O}} = 8 \cdot 5\ \text{g} = 40\ \text{g}$. Sprawdzenie: $15\ \text{g} + 40\ \text{g} = 55\ \text{g}$.'
done: Metoda „jednej części” działa niezawodnie dla każdego stosunku!
```

### Cztery typy obliczeń – szybka ściągawka

| Typ zadania | Co jest podane? | Czego szukamy? | Kluczowy krok |
|---|---|---|---|
| **1. Masa produktu** | Masy substratów (czasem też stosunek masowy) | Masa produktu (i ewentualny nadmiar) | Sprawdź nadmiar ze stosunku; dodaj przereagowane masy |
| **2. Brakujący substrat lub produkt** | Masa jednego substratu i mas pozostałych reagentów | Masa nieznanego substratu lub produktu | Odejmij znaną masę od łącznej masy drugiej strony równania |
| **3. Skład procentowy** | Masy pierwiastków w próbce albo stosunek masowy | $\% \text{pierwiastka}$ w związku | Podziel masę (lub liczbę części) pierwiastka przez całość i pomnóż przez $100\%$ |
| **4. Masa pierwiastka w próbce** | Masa próbki + skład procentowy albo stosunek masowy | Masa konkretnego pierwiastka w gramach | Pomnóż masę próbki przez procent lub wyznacz masę jednej części stosunku |

## Poćwicz obliczenia krok po kroku

Rozwiąż poniższe cztery zadania w zeszycie, a dopiero potem odsłoń wzorcowe odpowiedzi.

```reveal
title: Zadanie 1 – synteza wody z nadmiarem substratu
prompt: 'Stosunek masowy wodoru do tlenu w wodzie wynosi $m_{\text{H}} : m_{\text{O}} = 1 : 8$. W zamkniętym naczyniu zmieszano $5\ \text{g}$ wodoru i $32\ \text{g}$ tlenu, a następnie wywołano reakcję. a) Który substrat był w nadmiarze i ile gramów tego substratu nie przereagowało? b) Ile gramów wody powstało?'
hint: 'Sprawdź, ile gramów wodoru potrzeba do całkowitego przereagowania $32\ \text{g}$ tlenu ($32 : 8 = ?$).'
answer: 'a) Ze stosunku $m_{\text{H}} : m_{\text{O}} = 1 : 8$ wynika, że na $32\ \text{g}$ tlenu potrzeba $32\ \text{g} : 8 = 4\ \text{g}$ wodoru. Mamy $5\ \text{g}$ wodoru, więc **wodór jest w nadmiarze** – pozostanie $5\ \text{g} - 4\ \text{g} = 1\ \text{g}$ nieprzereagowanego wodoru. b) Powstanie $m_{\text{H}_2\text{O}} = 4\ \text{g} + 32\ \text{g} = 36\ \text{g}$ wody.'
```

```reveal
title: Zadanie 2 – brakujący substrat podczas spalania węgla
prompt: 'Podczas całkowitego spalania $9\ \text{g}$ czystego węgla powstały $33\ \text{g}$ tlenku węgla(IV) ($\text{CO}_2$). Oblicz, ile gramów tlenu zużyto w tej reakcji oraz w jakim najprostszym stosunku masowym połączył się węgiel z tlenem.'
hint: 'Odejmij masę węgla od masy tlenku węgla(IV), a potem skróć stosunek przez największy wspólny dzielnik.'
answer: 'Z prawa zachowania masy: $m_{\text{O}_2} = 33\ \text{g} - 9\ \text{g} = 24\ \text{g}$ tlenu. Stosunek masowy wynosi $m_{\text{C}} : m_{\text{O}} = 9 : 24$. Po podzieleniu obu liczb przez $3$ otrzymujemy $m_{\text{C}} : m_{\text{O}} = 3 : 8$.'
```

```reveal
title: Zadanie 3 – skład procentowy tlenku magnezu
prompt: 'W tlenku magnezu ($\text{MgO}$) stosunek masowy magnezu do tlenu wynosi $m_{\text{Mg}} : m_{\text{O}} = 3 : 2$. Oblicz skład procentowy tego związku.'
hint: 'Policz najpierw sumę wszystkich części masowych ($3 + 2$).'
answer: 'Cały związek to $3 + 2 = 5$ części masowych. Zawartość magnezu: $\% \text{Mg} = \frac{3}{5} \cdot 100\% = 60\%$. Zawartość tlenu: $\% \text{O} = \frac{2}{5} \cdot 100\% = 40\%$. Sprawdzenie: $60\% + 40\% = 100\%$.'
```

```reveal
title: Zadanie 4 – masa pierwiastka w próbce (dwie metody)
prompt: 'a) Węglan wapnia ($\text{CaCO}_3$, główny składnik kredy) zawiera $40\%$ wapnia, $12\%$ węgla i $48\%$ tlenu. Ile gramów wapnia znajduje się w $150\ \text{g}$ czystego węglanu wapnia? b) W siarczku żelaza(II) ($\text{FeS}$) stosunek masowy wynosi $m_{\text{Fe}} : m_{\text{S}} = 7 : 4$. Ile gramów żelaza i ile gramów siarki znajduje się w $44\ \text{g}$ tego związku?'
hint: 'W podpunkcie a) pomnóż $150\ \text{g}$ przez $0{,}4$. W podpunkcie b) podziel $44\ \text{g}$ przez sumę części ($7 + 4 = 11$).'
answer: 'a) $m_{\text{Ca}} = 40\% \cdot 150\ \text{g} = 0{,}4 \cdot 150\ \text{g} = 60\ \text{g}$ wapnia. b) Cały związek to $7 + 4 = 11$ części masowych. Masa jednej części wynosi $44\ \text{g} : 11 = 4\ \text{g}$. Stąd $m_{\text{Fe}} = 7 \cdot 4\ \text{g} = 28\ \text{g}$ żelaza oraz $m_{\text{S}} = 4 \cdot 4\ \text{g} = 16\ \text{g}$ siarki ($28\ \text{g} + 16\ \text{g} = 44\ \text{g}$).'
```

```match
title: Połącz zadanie z właściwym sposobem obliczenia
pairs:
  - { left: 'Znasz masy obu substratów bez nadmiaru, szukasz masy produktu', right: 'dodaj masy obu substratów' }
  - { left: 'Znasz masę produktu i jednego substratu, szukasz drugiego substratu', right: 'odejmij masę znanego substratu od masy produktu' }
  - { left: 'Znasz stosunek masowy a : b, szukasz składu procentowego', right: 'podziel a przez (a + b) i pomnóż przez 100%' }
  - { left: 'Znasz masę próbki i procent pierwiastka, szukasz masy pierwiastka', right: 'pomnóż masę próbki przez ten procent (jako ułamek)' }
```

## Sprawdź się

```quiz
title: Sprawdź się – obliczenia masowe i skład procentowy
questions:
  - question: 'Podczas spalania $16\ \text{g}$ siarki powstały $32\ \text{g}$ tlenku siarki(IV) ($\text{SO}_2$). Ile gramów tlenu wzięło udział w tej reakcji?'
    options:
      - text: '$16\ \text{g}$'
        correct: true
      - text: '$48\ \text{g}$'
        feedback: 'Suma mas substratów równa się masie produktu ($32\ \text{g}$). Musisz więc odjąć $32\ \text{g} - 16\ \text{g}$, a nie dodać!'
      - text: '$8\ \text{g}$'
        feedback: 'Sprawdź rachunek z prawa zachowania masy: $16\ \text{g} + m_{\text{O}_2} = 32\ \text{g}$.'
      - text: '$32\ \text{g}$'
        feedback: '$32\ \text{g}$ to masa całego produktu – trzeba od niej odjąć masę siarki.'
  - question: 'W tlenku miedzi(II) stosunek masowy wynosi $m_{\text{Cu}} : m_{\text{O}} = 4 : 1$. Zmieszano $16\ \text{g}$ miedzi i $6\ \text{g}$ tlenu. Ile gramów tlenku miedzi(II) powstanie?'
    options:
      - text: '$20\ \text{g}$ (a $2\ \text{g}$ tlenu zostaną w nadmiarze)'
        correct: true
      - text: '$22\ \text{g}$ (oba substraty przereagują całkowicie)'
        feedback: 'Sprawdź stosunek $4 : 1$! Do $16\ \text{g}$ miedzi potrzeba tylko $4\ \text{g}$ tlenu, więc $2\ \text{g}$ tlenu zostaną nieprzereagowane.'
      - text: '$24\ \text{g}$'
        feedback: 'Produkt nie może mieć większej masy niż użyte substraty razem ($22\ \text{g}$), a tu dodatkowo tlen jest w nadmiarze.'
      - text: '$16\ \text{g}$'
        feedback: 'Masa produktu to suma mas obu przereagowanych pierwiastków: $16\ \text{g}$ miedzi i $4\ \text{g}$ tlenu.'
  - question: 'W pewnym tlenku siarki stosunek masowy siarki do tlenu wynosi $m_{\text{S}} : m_{\text{O}} = 1 : 1$. Jaki jest skład procentowy tego związku?'
    options:
      - text: '$50\%$ siarki i $50\%$ tlenu'
        correct: true
      - text: '$10\%$ siarki i $90\%$ tlenu'
        feedback: 'Stosunek $1 : 1$ oznacza po równo: $1$ część na $2$ części całości, czyli po połowie ($50\%$ i $50\%$).'
      - text: '$100\%$ siarki i $100\%$ tlenu'
        feedback: 'Suma procentów wszystkich pierwiastków w związku zawsze musi wynosić dokładnie $100\%$.'
      - text: '$33{,}3\%$ siarki i $66{,}7\%$ tlenu'
        feedback: 'Taki wynik byłby dla stosunku $1 : 2$, a tutaj mamy $1 : 1$.'
  - question: 'Próbka związku o masie $50\ \text{g}$ zawiera $35\ \text{g}$ metalu i $15\ \text{g}$ tlenu. Jaka jest zawartość procentowa tlenu w tym związku?'
    options:
      - text: '$30\%$'
        correct: true
      - text: '$15\%$'
        feedback: '$15\ \text{g}$ tlenu jest w $50\ \text{g}$ związku, a nie w $100\ \text{g}$! Policz $\frac{15}{50} \cdot 100\%$.'
      - text: '$70\%$'
        feedback: '$70\%$ to zawartość procentowa metalu ($\frac{35}{50} \cdot 100\%$), a pytanie dotyczy tlenu!'
      - text: '$35\%$'
        feedback: '$35\ \text{g}$ to masa metalu w $50\ \text{g}$ próbki – trzeba policzyć ułamek dla tlenu: $\frac{15}{50} \cdot 100\%$.'
  - question: 'Tlenek glinu ($\text{Al}_2\text{O}_3$) zawiera około $53\%$ glinu i $47\%$ tlenu. Ile gramów glinu znajduje się w $300\ \text{g}$ tego tlenku?'
    options:
      - text: '$159\ \text{g}$'
        correct: true
      - text: '$141\ \text{g}$'
        feedback: '$141\ \text{g}$ to masa tlenu ($47\% \cdot 300\ \text{g}$), a pytanie dotyczy glinu ($53\% \cdot 300\ \text{g}$)!'
      - text: '$53\ \text{g}$'
        feedback: '$53\ \text{g}$ glinu znajduje się w $100\ \text{g}$ tlenku, a mamy trzy razy większą próbkę ($300\ \text{g}$).'
      - text: '$15{,}9\ \text{g}$'
        feedback: 'Sprawdź przesunięcie przecinka: $0{,}53 \cdot 300 = 53 \cdot 3 = 159\ \text{g}$.'
```

## Podsumowanie

- **Prawo zachowania masy** pozwala wyznaczyć masę produktu (dodając masy przereagowanych substratów) albo masę brakującego substratu czy gazu (odejmując znane masy od łącznej masy drugiej strony reakcji).
- Gdy znany jest **stosunek masowy** pierwiastków i masy obu substratów, zawsze warto sprawdzić, czy jeden z nich nie został użyty w **nadmiarze** – nadwyżka nie wchodzi w skład produktu.
- **Skład procentowy** związku obliczamy, dzieląc masę (albo liczbę części ze stosunku masowego) danego pierwiastka przez masę (lub sumę części) całego związku i mnożąc przez $100\%$. Suma procentów zawsze daje $100\%$.
- Masę pierwiastka w próbce obliczamy przez pomnożenie masy próbki przez zawartość procentową albo metodą **masy jednej części** (dzieląc masę próbki przez sumę liczb w stosunku masowym).
