---
title: "Spalanie całkowite i niecałkowite alkanów"
requirements: ["VIII.4"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz trzy rodzaje spalania węglowodorów (całkowite, półspalanie do CO oraz niecałkowite kopcące do C) zależnie od dostępu tlenu,'
  - 'zapiszesz i bezbłędnie zbilansujesz równania reakcji spalania całkowitego i niecałkowitego metanu, etanu, propanu i butanu,'
  - 'zastosujesz metodę bilansowania z mnożeniem równania przez 2, gdy po prawej stronie pojawia się nieparzysta liczba atomów tlenu,'
  - 'opiszesz doświadczenie spalania wybranego węglowodoru i wskażesz sposoby identyfikacji produktów: H₂O, CO₂ oraz sadzy (C).'
keywords: [spalanie całkowite, półspalanie, spalanie niecałkowite, alkany, metan, etan, propan, butan, bilansowanie równań, woda wapienna, sadza, tlenek węgla(II)]
---

## Dlaczego jeden płomień jest niebieski, a drugi kopci na czarno?

Spójrz na dwa dobrze znane płomienie. Pierwszy to równy, **jasnoniebieski** płomień dobrze wyregulowanej kuchenki gazowej – grzeje bardzo mocno i nigdy nie zostawia czarnego osadu na dnie garnka. Drugi to **żółty, migoczący** płomień świeczki albo kuchenki turystycznej z przytkanym wlotem powietrza – jeśli potrzymasz nad nim przez kilka sekund biały porcelanowy spodek, pokryje się grubą warstwą czarnej sadzy.

W obu przypadkach palą się związki należące do tej samej rodziny – **alkany** (w kuchence gazowej metan, w świeczce parafina będąca mieszaniną cięższych alkanów). Skąd więc tak ogromna różnica w kolorze płomienia i produktach reakcji? Decyduje o tym jeden czynnik: **ilość tlenu**, który dociera do płomienia.

```scene
model: chemia/wieza-destylacyjna-i-spalanie
title: 'Palnik: dopływ tlenu decyduje o płomieniu i produktach'
caption: 'Przesuń suwak dopływu tlenu i wybierz alkan. Granice trzech rodzajów spalania są umowne – w prawdziwym płomieniu przechodzą płynnie jeden w drugi. Równania są takie jak w tablicy w tej lekcji.'
height: 480
params: { widok: palnik }
controls:
  - { id: tlen, label: Dopływ tlenu, type: slider, min: 0, max: 100, step: 1, value: 100, unit: "%" }
  - id: paliwo
    label: Alkan
    type: choice
    options: [{ value: metan, label: metan }, { value: etan, label: etan }, { value: propan, label: propan }, { value: butan, label: butan }]
  - { id: proby, label: Próby nad płomieniem, type: toggle, value: false }
steps:
  - title: Pierścień prawie zamknięty
    text: 'Pierścień zasłania otwory i do gazu dociera mało powietrza. Płomień jest **żółty, świecący i kopci**: niespalony węgiel wydziela się jako **sadza**.'
    state: { tlen: 10, paliwo: metan, proby: false }
  - title: Trochę więcej powietrza
    text: 'Tlenu starcza na jeden atom O dla każdego atomu C. Powstaje **tlenek węgla(II)** – niewidoczny, bezwonny i trujący czad.'
    state: { tlen: 50, paliwo: metan, proby: false }
  - title: Pełny dopływ powietrza
    text: 'Otwory są odsłonięte, płomień jest **jasnoniebieski** i nie kopci. Każdy atom C dostaje dwa atomy O: powstają $\text{CO}_2$ i woda – to **spalanie całkowite**.'
    state: { tlen: 100, paliwo: metan, proby: false }
  - title: Woda powstaje zawsze
    text: 'W każdym rodzaju spalania wodór łączy się z tlenem w **wodę**. Chłodna zlewka nad płomieniem natychmiast zaparowuje.'
    state: { tlen: 100, paliwo: metan, proby: true }
  - title: Próba na sadzę
    text: 'W żółtym, kopcącym płomieniu biała porcelana pokrywa się **czarnym nalotem** – to węgiel, sadza.'
    state: { tlen: 10, paliwo: metan, proby: true }
  - title: Trik „razy 2”
    text: 'Dla etanu na jedną cząsteczkę potrzeba $\frac{7}{2}$ cząsteczki $\text{O}_2$, więc mnożymy całe równanie przez 2. Pod równaniem widać sprawdzenie: atomów C, H i O jest po obu stronach tyle samo.'
    state: { tlen: 100, paliwo: etan, proby: false }
    focus: bilans
  - title: Twoja kolej
    text: 'Wybierz propan albo butan i przesuwaj suwak przez trzy zakresy. Zanim spojrzysz na równanie, spróbuj samodzielnie dobrać współczynnik przed $\text{O}_2$.'
    state: { tlen: 100, paliwo: propan, proby: false }
parts:
  - id: palnik
    name: Palnik gazowy
    text: 'Gaz (tu: wybrany alkan) płynie rurą do góry i miesza się z powietrzem zasysanym przez otwory u dołu rury.'
  - id: pierscien
    name: Pierścień regulujący
    text: 'Obracając pierścień, odsłaniamy albo zasłaniamy otwory – tak zmienia się dopływ powietrza, a więc tlenu.'
  - id: plomien
    name: Płomień
    text: 'Niebieski – spalanie całkowite, bardzo gorący. Żółty i świecący – w płomieniu żarzą się drobinki sadzy.'
  - id: skala-tlenu
    name: Trzy rodzaje spalania
    text: 'Bardzo mało tlenu – sadza ($\text{C}$), mało tlenu – czad ($\text{CO}$), dużo tlenu – $\text{CO}_2$. Woda powstaje zawsze.'
  - id: rownanie
    name: Równanie reakcji
    text: 'Bilansujemy w kolejności C → H → O. Współczynniki są wyróżnione kolorem.'
  - id: bilans
    name: Sprawdzenie bilansu
    text: 'Liczba atomów C, H i O po lewej i po prawej stronie strzałki musi być taka sama.'
  - id: produkty
    name: Jak wykryć produkty
    text: 'Woda – zaparowana chłodna zlewka, $\text{CO}_2$ – mętnienie wody wapiennej, sadza – czarny nalot na porcelanie, $\text{CO}$ – tylko czujnik czadu.'
```

## Trzy rodzaje spalania węglowodorów

Każda cząsteczka alkanu składa się tylko z dwóch pierwiastków: węgla ($\text{C}$) i wodoru ($\text{H}$). Podczas spalania atomy wodoru zawsze łączą się z tlenem, tworząc **wodę ($\text{H}_2\text{O}$)** (w gorącym płomieniu ma ona postać pary wodnej).

Natomiast los atomów węgla zależy bezpośrednio od dostępu tlenu:

1. **Spalanie całkowite** (duży, nieograniczony dostęp tlenu): każdy atom węgla dostaje aż dwa atomy tlenu – powstają **tlenek węgla(IV) ($\text{CO}_2$)** i **woda ($\text{H}_2\text{O}$)**. Płomień jest jasnoniebieski, bardzo gorący i czysty (bez dymu i sadzy). Podczas tego spalania wydziela się najwięcej energii cieplnej.
2. **Półspalanie – spalanie niecałkowite do tlenku węgla(II)** (ograniczony dostęp tlenu): tlenu wystarcza tylko na jeden atom tlenu na atom węgla – powstają śmiertelnie toksyczny **tlenek węgla(II) ($\text{CO}$, czad)** oraz **woda ($\text{H}_2\text{O}$)**.
3. **Spalanie niecałkowite kopcące – do węgla (sadzy)** (bardzo ograniczony dostęp tlenu): tlenu starcza praktycznie tylko dla wodoru, a niespalone atomy węgla wytrącają się jako czarny pył – powstają **węgiel (sadza, $\text{C}$)** i **woda ($\text{H}_2\text{O}$)**. To właśnie rozżarzone w ogniu drobinki sadzy świecą charakterystycznym żółtym światłem!

| Rodzaj spalania | Dostęp tlenu | Produkty reakcji | Wygląd płomienia i najważniejsza cecha |
|---|---|---|---|
| **Spalanie całkowite** | duży (nieograniczony) | $\text{CO}_2 + \text{H}_2\text{O}$ | jasnoniebieski, gorący, bez sadzy; największa ilość wydzielanego ciepła |
| **Półspalanie (niecałkowite do CO)** | ograniczony | $\text{CO} + \text{H}_2\text{O}$ | żółtawy, mniej stabilny; powstaje **bezwonny, trujący czad ($\text{CO}$)** |
| **Spalanie niecałkowite (do sadzy C)** | bardzo ograniczony | $\text{C} + \text{H}_2\text{O}$ | żółty, świecący, **kopcący**; osadza się czarna sadza |

```callout
kind: uwaga
title: Żółty płomień w kuchence gazowej to sygnał ostrzegawczy!
text: 'Jeśli w domowej kuchence lub gazowym podgrzewaczu wody płomień zmienia barwę z czysto niebieskiej na żółtą lub pomarańczową, a na garnkach pojawia się czarny osad, oznacza to **zbyt mały dopływ powietrza** (tlenu). W takich warunkach obok sadzy niemal zawsze powstaje niewidoczny, trujący **czad ($\text{CO}$)**! Trzeba natychmiast przewietrzyć pomieszczenie i zgłosić usterkę fachowcowi.'
```

## Jak bezbłędnie bilansować równania spalania alkanów?

Bilansowanie równań spalania alkanów staje się bardzo proste, gdy zawsze trzymasz się jednej, żelaznej kolejności: **najpierw węgiel (C), potem wodór (H), a na samym końcu tlen (O)**.

Dlaczego akurat taka kolejność? Ponieważ węgiel występuje tylko w jednym produkcie ($\text{CO}_2$, $\text{CO}$ lub $\text{C}$), wodór występuje tylko w wodzie ($\text{H}_2\text{O}$), a tlen pojawia się w dwóch produktach naraz – łatwiej więc zliczyć go na samym końcu!

```steps
title: Niezawodny algorytm bilansowania spalania alkanów (z trikiem „× 2”)
steps:
  - icon: 1️⃣
    title: Zapisz wzory substratów i produktów
    text: 'Przykładowo weźmy spalanie całkowite etanu ($\text{C}_2\text{H}_6$): $\text{C}_2\text{H}_6 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$.'
  - icon: 2️⃣
    title: Uzgodnij węgiel (C) i wodór (H)
    text: 'Po lewej są 2 atomy C, więc wpisujemy $\text{2 CO}_2$. Po lewej jest 6 atomów H, a w każdej cząsteczce $\text{H}_2\text{O}$ są 2 atomy H – potrzebujemy więc $6 : 2 = 3$, czyli $\text{3 H}_2\text{O}$. Mamy etap pośredni: $\text{C}_2\text{H}_6 + \text{? O}_2 \to \text{2 CO}_2 + \text{3 H}_2\text{O}$.'
  - icon: 3️⃣
    title: Policz wszystkie atomy tlenu (O) po prawej stronie
    text: 'W $\text{2 CO}_2$ mamy $2 \cdot 2 = 4$ atomy tlenu, a w $\text{3 H}_2\text{O}$ mamy $3 \cdot 1 = 3$ atomy tlenu. Razem: $4 + 3 = 7$ atomów tlenu! Ponieważ 7 jest liczbą **nieparzystą**, w jednej cząsteczce $\text{O}_2$ są 2 atomy tlenu – tymczasowo potrzebowalibyśmy ułamka $\frac{7}{2}\ \text{O}_2$.'
  - icon: 4️⃣
    title: Trik „× 2” – pozbywamy się ułamka!
    text: 'W równaniach cząsteczkowych używamy liczb całkowitych, więc **mnożymy wszystkie współczynniki całego równania przez 2**: $\text{2 C}_2\text{H}_6 + \text{7 O}_2 \to \text{4 CO}_2 + \text{6 H}_2\text{O}$. Sprawdzenie: C: $4 = 4$, H: $12 = 12$, O: $7 \cdot 2 = 14$ oraz $4 \cdot 2 + 6 \cdot 1 = 14$. Idealnie!'
done: Znam metodę C → H → O i trik × 2!
```

```derivation
title: 'Przykład – Spalanie całkowite butanu z trikiem × 2'
intro: 'Ten sam trik z mnożeniem przez $2$ działa za każdym razem, gdy po prawej stronie wychodzi nieparzysta liczba atomów tlenu.'
task: '\text{C}_4\text{H}_{10} + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}'
idea: 'Atomy nie znikają ani nie powstają – w płomieniu zmieniają tylko partnerów. Każdy atom C z butanu trafia do $\text{CO}_2$, każdy atom H do $\text{H}_2\text{O}$, więc po obu stronach musi być tyle samo atomów każdego pierwiastka. Kolejność C → H → O: tlen na końcu, bo jest w obu produktach naraz.'
steps:
  - eq: '\text{C}_4\text{H}_{10} + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}'
    op: 'Uzgadniamy węgiel: $4\,\text{CO}_2$'
    why: 'Cząsteczka butanu ma $4$ atomy C, a każdy z nich trafia do osobnej cząsteczki $\text{CO}_2$. Współczynnik mnoży całą cząsteczkę – wzorów (indeksów) nie zmieniamy.'
  - eq: '\text{C}_4\text{H}_{10} + \text{O}_2 \to 4\,\text{CO}_2 + \text{H}_2\text{O}'
    op: 'Uzgadniamy wodór: $10 : 2 = 5$, czyli $5\,\text{H}_2\text{O}$'
    why: '$10$ atomów H z butanu rozchodzi się po $2$ do każdej cząsteczki wody.'
  - eq: '\text{C}_4\text{H}_{10} + ?\,\text{O}_2 \to 4\,\text{CO}_2 + 5\,\text{H}_2\text{O}'
    op: 'Liczymy tlen po prawej: $4 \cdot 2 + 5 \cdot 1 = 13$'
    why: 'Cały tlen w produktach pochodzi z cząsteczek $\text{O}_2$, a każda wnosi $2$ atomy. $13$ to liczba nieparzysta, więc chwilowo wpisujemy ułamek $\frac{13}{2}$.'
  - eq: '\text{C}_4\text{H}_{10} + \frac{13}{2}\,\text{O}_2 \to 4\,\text{CO}_2 + 5\,\text{H}_2\text{O}'
    op: 'Mnożymy wszystkie współczynniki przez $2$'
    why: 'Pół cząsteczki tlenu nie istnieje – w równaniu cząsteczkowym używamy najmniejszych liczb całkowitych. Mnożymy wszystkie współczynniki, żeby proporcje się nie zmieniły: dwa razy więcej butanu potrzebuje dwa razy więcej tlenu.'
final: '2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \to 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}'
result: 'Sprawdzenie: $\text{C}$: $8 = 8$; $\text{H}$: $20 = 20$; $\text{O}$: $13 \cdot 2 = 26$ oraz $8 \cdot 2 + 10 \cdot 1 = 26$.'
```

## Kompletna tablica równań spalania metanu, etanu, propanu i butanu

Poniżej znajduje się pełne zestawienie wszystkich dwunastu równań spalania czterech poznanych alkanów. Prześledź uważnie współczynniki w każdym wierszu – spróbuj samodzielnie policzyć atomy C, H i O po obu stronach strzałki.

| Alkan | Spalanie całkowite ($\to \text{CO}_2 + \text{H}_2\text{O}$) | Półspalanie ($\to \text{CO} + \text{H}_2\text{O}$) | Spalanie niecałkowite ($\to \text{C} + \text{H}_2\text{O}$) |
|---|---|---|---|
| **Metan** ($\text{CH}_4$) | $\text{CH}_4 + \text{2 O}_2 \to \text{CO}_2 + \text{2 H}_2\text{O}$ | $\text{2 CH}_4 + \text{3 O}_2 \to \text{2 CO} + \text{4 H}_2\text{O}$ | $\text{CH}_4 + \text{O}_2 \to \text{C} + \text{2 H}_2\text{O}$ |
| **Etan** ($\text{C}_2\text{H}_6$) | $\text{2 C}_2\text{H}_6 + \text{7 O}_2 \to \text{4 CO}_2 + \text{6 H}_2\text{O}$ | $\text{2 C}_2\text{H}_6 + \text{5 O}_2 \to \text{4 CO} + \text{6 H}_2\text{O}$ | $\text{2 C}_2\text{H}_6 + \text{3 O}_2 \to \text{4 C} + \text{6 H}_2\text{O}$ |
| **Propan** ($\text{C}_3\text{H}_8$) | $\text{C}_3\text{H}_8 + \text{5 O}_2 \to \text{3 CO}_2 + \text{4 H}_2\text{O}$ | $\text{2 C}_3\text{H}_8 + \text{7 O}_2 \to \text{6 CO} + \text{8 H}_2\text{O}$ | $\text{C}_3\text{H}_8 + \text{2 O}_2 \to \text{3 C} + \text{4 H}_2\text{O}$ |
| **Butan** ($\text{C}_4\text{H}_{10}$) | $\text{2 C}_4\text{H}_{10} + \text{13 O}_2 \to \text{8 CO}_2 + \text{10 H}_2\text{O}$ | $\text{2 C}_4\text{H}_{10} + \text{9 O}_2 \to \text{8 CO} + \text{10 H}_2\text{O}$ | $\text{2 C}_4\text{H}_{10} + \text{5 O}_2 \to \text{8 C} + \text{10 H}_2\text{O}$ |

```callout
kind: wskazowka
title: Jak sprawdzić swoje równanie w 10 sekund?
text: 'Po napisaniu równania zrób szybki test w trzech linijkach: 1) policz atomy **C** po lewej i prawej, 2) policz atomy **H** po lewej i prawej, 3) policz atomy **O** po lewej i prawej, 4) upewnij się, że wszystkich współczynników nie da się już podzielić przez 2! Na przykład $\text{2 CH}_4 + \text{4 O}_2 \to \text{2 CO}_2 + \text{4 H}_2\text{O}$ wymaga skrócenia przez 2 do $\text{CH}_4 + \text{2 O}_2 \to \text{CO}_2 + \text{2 H}_2\text{O}$.'
```

## Doświadczenie: jak wykryć produkty spalania węglowodoru?

Skąd wiemy, że z niewidocznego gazu rzeczywiście powstają para wodna ($\text{H}_2\text{O}$), tlenek węgla(IV) ($\text{CO}_2$), a przy ograniczonym dostępie powietrza – czarny węgiel (sadza, $\text{C}$)? Możemy to łatwo wykazać w pracowni chemicznej, spalając wybrany węglowodór – na przykład gaz z **palnika gazowego z regulacją dopływu powietrza** albo **butan z zapalniczki**.

**Sprzęt i odczynniki:** palnik gazowy (z pierścieniem regulującym dopływ powietrza) lub zapalniczka gazowa z butanem, dwie czyste, suche i chłodne zlewki, szczypce metalowe, biała parownica porcelanowa (lub płytka porcelanowa), klarowna woda wapienna.

```steps
title: Trzy próby identyfikacji produktów spalania
steps:
  - icon: 💧
    title: Próba 1 – wykrywanie wody (H₂O)
    text: 'Otwieramy pełny dopływ powietrza w palniku (płomień jest jasnoniebieski). Nad płomieniem trzymamy przez kilka sekund suchą, chłodną, odwróconą dnem do góry zlewkę. Wewnętrzne ścianki szkła natychmiast **zaparowują** – osadzają się na nich drobne kropelki skroplonej pary wodnej ($\text{H}_2\text{O}$).'
  - icon: 🥛
    title: Próba 2 – wykrywanie tlenku węgla(IV) (CO₂)
    text: 'Zbieramy gazy znad niebieskiego płomienia do drugiej odwróconej zlewki (przez kilkanaście sekund), odwracamy ją szybko, wlewamy odrobinę klarownej **wody wapiennej** i delikatnie wstrząsamy. Woda wapienna **mętnieje** – to pewny dowód powstania tlenku węgla(IV) ($\text{CO}_2$).'
  - icon: 🖤
    title: Próba 3 – wykrywanie węgla / sadzy (C)
    text: 'Przymykamy wlot powietrza w palniku (lub używamy żółtego płomienia zapalniczki / świeczki) – płomień staje się żółty i kopcący. Wkładamy na chwilę w górną strefę płomienia białą parownicę porcelanową trzymaną w szczypcach. Na chłodnej porcelanie osadza się wyraźny **czarny, brudzący nalot sadzy** – czystego pierwiastka węgla ($\text{C}$).'
done: Wszystkie trzy produkty zidentyfikowane!
```

```callout
kind: zapamietaj
title: Trzy znaki rozpoznawcze produktów spalania
text: |
  - **Zaparowane ścianki chłodnego szkła** → powstała **woda ($\text{H}_2\text{O}$)**.
  - **Zmętnienie klarownej wody wapiennej** → powstał **tlenek węgla(IV) ($\text{CO}_2$)**.
  - **Czarny nalot na chłodnej porcelanie** → powstał **węgiel / sadza ($\text{C}$)** (znak spalania niecałkowitego!).
```

## Poćwicz w praktyce

```match
title: Połącz obserwację lub równanie z rodzajem spalania
pairs:
  - { left: 'Jasnoniebieski płomień, woda wapienna mętnieje', right: 'Spalanie całkowite – powstają $\text{CO}_2$ i $\text{H}_2\text{O}$' }
  - { left: '$\text{2 CH}_4 + \text{3 O}_2 \to \text{2 CO} + \text{4 H}_2\text{O}$', right: 'Półspalanie metanu (ograniczony dostęp tlenu)' }
  - { left: 'Żółty płomień, czarny nalot na białej porcelanie', right: 'Spalanie niecałkowite kopcące – powstają sadza ($\text{C}$) i $\text{H}_2\text{O}$' }
  - { left: '$\text{C}_3\text{H}_8 + \text{5 O}_2 \to \text{3 CO}_2 + \text{4 H}_2\text{O}$', right: 'Spalanie całkowite propanu (duży dostęp tlenu)' }
```

```reveal
title: Zadanie 1 – Zbilansuj półspalanie propanu krok po kroku
prompt: 'Zapisz zbilansowane równanie reakcji **półspalania** (spalania niecałkowitego do $\text{CO}$) **propanu** ($\text{C}_3\text{H}_8$). Sprawdź bilans atomów C, H i O po obu stronach równania.'
hint: 'Zacznij od jednej cząsteczki $\text{C}_3\text{H}_8$, dopasuj współczynniki przed $\text{CO}$ oraz $\text{H}_2\text{O}$, policz atomy tlenu po prawej stronie i użyj triku z mnożeniem przez 2!'
idea: 'Atomy nie znikają – przy ograniczonym dostępie tlenu każdy atom C z propanu łączy się tylko z jednym atomem tlenu i trafia do $\text{CO}$, a każdy atom H – do wody. Bilansujemy C → H → O.'
steps:
  - eq: '\text{C}_3\text{H}_8 + \text{O}_2 \to \text{CO} + \text{H}_2\text{O}'
    op: 'Uzgadniamy węgiel: $3\,\text{CO}$'
    why: 'Propan ma $3$ atomy C – każdy trafia do osobnej cząsteczki tlenku węgla(II).'
  - eq: '\text{C}_3\text{H}_8 + \text{O}_2 \to 3\,\text{CO} + \text{H}_2\text{O}'
    op: 'Uzgadniamy wodór: $8 : 2 = 4$, czyli $4\,\text{H}_2\text{O}$'
  - eq: '\text{C}_3\text{H}_8 + ?\,\text{O}_2 \to 3\,\text{CO} + 4\,\text{H}_2\text{O}'
    op: 'Liczymy tlen po prawej: $3 \cdot 1 + 4 \cdot 1 = 7$'
    why: 'Tlen przychodzi tylko z cząsteczek $\text{O}_2$, po $2$ atomy. $7$ jest liczbą nieparzystą, więc dla jednej cząsteczki propanu potrzeba chwilowo $\frac{7}{2}$ cząsteczki $\text{O}_2$.'
  - eq: '\text{C}_3\text{H}_8 + \frac{7}{2}\,\text{O}_2 \to 3\,\text{CO} + 4\,\text{H}_2\text{O}'
    op: 'Mnożymy wszystkie współczynniki przez $2$'
    why: 'Współczynniki muszą być najmniejszymi liczbami całkowitymi. Mnożymy wszystkie naraz, żeby nie zmienić proporcji między substancjami.'
final: '2\,\text{C}_3\text{H}_8 + 7\,\text{O}_2 \to 6\,\text{CO} + 8\,\text{H}_2\text{O}'
result: 'Sprawdzenie: $\text{C}$: $2 \cdot 3 = 6$ (lewa) i $6$ (prawa); $\text{H}$: $2 \cdot 8 = 16$ (lewa) i $8 \cdot 2 = 16$ (prawa); $\text{O}$: $7 \cdot 2 = 14$ (lewa) i $6 \cdot 1 + 8 \cdot 1 = 14$ (prawa).'
```

```reveal
title: Zadanie 2 – Spalanie niecałkowite kopcące butanu
prompt: 'Zapisz zbilansowane równanie spalania niecałkowitego **butanu** ($\text{C}_4\text{H}_{10}$), w wyniku którego powstaje sadza ($\text{C}$) i woda.'
hint: 'Dla jednej cząsteczki butanu otrzymasz $\text{4 C}$ i $\text{5 H}_2\text{O}$. Ile atomów tlenu jest w $\text{5 H}_2\text{O}$?'
idea: 'Przy bardzo małej ilości tlenu atomy węgla nie łączą się z tlenem – zostają jako sadza, a tlen wiąże tylko wodór w wodę. Atomy nie znikają, więc bilansujemy C → H → O jak zwykle.'
steps:
  - eq: '\text{C}_4\text{H}_{10} + \text{O}_2 \to \text{C} + \text{H}_2\text{O}'
    op: 'Uzgadniamy węgiel: $4\,\text{C}$'
    why: 'Każdy z $4$ atomów węgla z butanu zostaje jako atom sadzy.'
  - eq: '\text{C}_4\text{H}_{10} + \text{O}_2 \to 4\,\text{C} + \text{H}_2\text{O}'
    op: 'Uzgadniamy wodór: $10 : 2 = 5$, czyli $5\,\text{H}_2\text{O}$'
  - eq: '\text{C}_4\text{H}_{10} + ?\,\text{O}_2 \to 4\,\text{C} + 5\,\text{H}_2\text{O}'
    op: 'Liczymy tlen po prawej: $5$ atomów (w $5\,\text{H}_2\text{O}$)'
    why: 'Tlen jest tylko w wodzie. $5$ to liczba nieparzysta, a cząsteczka $\text{O}_2$ ma $2$ atomy – chwilowo potrzeba $\frac{5}{2}$ cząsteczki.'
  - eq: '\text{C}_4\text{H}_{10} + \frac{5}{2}\,\text{O}_2 \to 4\,\text{C} + 5\,\text{H}_2\text{O}'
    op: 'Mnożymy wszystkie współczynniki przez $2$'
    why: 'Mnożenie przez $2$ zamienia ułamek $\frac{5}{2}$ na liczbę całkowitą $5$, a proporcje między substancjami zostają te same.'
final: '2\,\text{C}_4\text{H}_{10} + 5\,\text{O}_2 \to 8\,\text{C} + 10\,\text{H}_2\text{O}'
result: 'Sprawdzenie: $\text{C}$: $8 = 8$; $\text{H}$: $20 = 20$; $\text{O}$: $5 \cdot 2 = 10$ oraz $10 \cdot 1 = 10$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Który produkt powstaje w KAŻDYM z trzech rodzajów spalania alkanów (całkowitym, półspalaniu i spalaniu do sadzy)?
    options:
      - text: 'woda ($\text{H}_2\text{O}$)'
        correct: true
      - text: 'tlenek węgla(IV) ($\text{CO}_2$)'
        feedback: '$\text{CO}_2$ powstaje tylko podczas spalania całkowitego.'
      - text: 'sadza ($\text{C}$)'
        feedback: 'Sadza powstaje tylko przy bardzo ograniczonym dostępie tlenu.'
      - text: 'tlenek siarki(IV) ($\text{SO}_2$)'
        feedback: 'Alkany składają się wyłącznie z węgla i wodoru – nie zawierają siarki!'
  - question: Które równanie poprawnie przedstawia spalanie całkowite etanu ($\text{C}_2\text{H}_6$)?
    options:
      - text: '$\text{2 C}_2\text{H}_6 + \text{7 O}_2 \to \text{4 CO}_2 + \text{6 H}_2\text{O}$'
        correct: true
      - text: '$\text{C}_2\text{H}_6 + \text{3 O}_2 \to \text{2 CO}_2 + \text{3 H}_2\text{O}$'
        feedback: 'Policz atomy tlenu: po lewej stronie $3 \cdot 2 = 6$, a po prawej $2 \cdot 2 + 3 \cdot 1 = 7$. Brakuje jednego atomu O!'
      - text: '$\text{2 C}_2\text{H}_6 + \text{5 O}_2 \to \text{4 CO} + \text{6 H}_2\text{O}$'
        feedback: 'To jest poprawnie zbilansowane półspalanie etanu (do $\text{CO}$), a nie spalanie całkowite.'
      - text: '$\text{C}_2\text{H}_6 + \text{7 O}_2 \to \text{2 CO}_2 + \text{6 H}_2\text{O}$'
        feedback: 'Po lewej jest 6 atomów H, a po prawej aż 12 atomów H – zapomniano pomnożyć także $\text{C}_2\text{H}_6$ i $\text{CO}_2$ przez 2.'
  - question: Jaki współczynnik stechiometryczny stoi przed wzorem tlenu ($\text{O}_2$) w poprawnie zbilansowanym równaniu spalania całkowitego butanu ($\text{C}_4\text{H}_{10}$)?
    options:
      - text: '13'
        correct: true
      - text: '6'
        feedback: 'Sprawdź liczbę atomów tlenu w $\text{8 CO}_2 + \text{10 H}_2\text{O}$: to $16 + 10 = 26$, czyli potrzeba $26 : 2 = 13$ cząsteczek $\text{O}_2$.'
      - text: '9'
        feedback: '9 to współczynnik przed $\text{O}_2$ w półspalaniu butanu (do $\text{CO}$), a nie w spalaniu całkowitym.'
      - text: '5'
        feedback: '5 to współczynnik przed $\text{O}_2$ w spalaniu niecałkowitym butanu do sadzy ($\text{C}$).'
  - question: Podczas doświadczenia nad płomieniem zapalniczki trzymano chłodną, suchą zlewkę. Na jej ściankach natychmiast pojawiła się mgiełka kropelek cieczy. Jakiego produktu spalania dowodzi ta obserwacja?
    options:
      - text: 'wody (pary wodnej, $\text{H}_2\text{O}$)'
        correct: true
      - text: 'tlenku węgla(IV) ($\text{CO}_2$)'
        feedback: '$\text{CO}_2$ nie skrapla się na chłodnej ściance zlewki – wykrywamy go zmętnieniem wody wapiennej.'
      - text: 'tlenku węgla(II) ($\text{CO}$)'
        feedback: '$\text{CO}$ jest gazem i nie skrapla się w temperaturze pokojowej.'
      - text: 'sadzy ($\text{C}$)'
        feedback: 'Sadza tworzy czarny, stały osad, a nie przezroczystą mgiełkę kropelek.'
  - question: Dlaczego żółty płomień świeczki lub przytłumionego palnika świeci znacznie jaśniej niż niebieski płomień kuchenki gazowej?
    options:
      - text: 'W płomieniu przy mniejszym dostępie tlenu powstają rozżarzone drobinki węgla (sadzy), które świecą na żółto.'
        correct: true
      - text: 'Żółty płomień jest znacznie gorętszy i zachodzi w nim spalanie całkowite.'
        feedback: 'Jest odwrotnie – niebieski płomień spalania całkowitego jest gorętszy, a żółty powstaje przy niedoborze tlenu.'
      - text: 'Podczas spalania w świeczce tworzy się siarka o żółtej barwie.'
        feedback: 'Parafina jest mieszaniną węglowodorów (tylko C i H), nie zawiera siarki.'
```

## Podsumowanie

- Zależnie od dostępu tlenu alkany ulegają trzem rodzajom spalania: **całkowitemu** (dużo tlenu → $\text{CO}_2 + \text{H}_2\text{O}$, niebieski płomień), **półspalaniu** (mało tlenu → $\text{CO} + \text{H}_2\text{O}$, groźny czad) oraz **niecałkowitemu kopcącemu** (bardzo mało tlenu → $\text{C} + \text{H}_2\text{O}$, żółty płomień i sadza).
- Równania spalania alkanów bilansujemy zawsze w kolejności **C $\to$ H $\to$ O**. Jeśli po prawej stronie wyjdzie nieparzysta liczba atomów tlenu, zapisujemy ułamek przed $\text{O}_2$ i **mnożymy wszystkie współczynniki przez 2** (np. $\text{2 C}_2\text{H}_6 + \text{7 O}_2 \to \text{4 CO}_2 + \text{6 H}_2\text{O}$ oraz $\text{2 C}_4\text{H}_{10} + \text{13 O}_2 \to \text{8 CO}_2 + \text{10 H}_2\text{O}$).
- Produkty spalania węglowodorów rozpoznajemy trzema prostymi próbami: zaparowana chłodna ścianka szkła świadczy o obecności **$\text{H}_2\text{O}$**, zmętnienie wody wapiennej o obecności **$\text{CO}_2$**, a czarny nalot na porcelanie o obecności **sadzy ($\text{C}$)**.
- Żółty, kopcący płomień w domowych urządzeniach gazowych jest zawsze sygnałem alarmowym świadczącym o niedoborze powietrza i ryzyku powstawania śmiertelnie trującego czadu ($\text{CO}$).
