---
title: "Kąty przyległe, wierzchołkowe, odpowiadające i naprzemianległe"
requirements: ["kl4-6.4.4"]
minutes: 45
status: szkic
goals:
  - rozpoznasz kąty przyległe i kąty wierzchołkowe oraz obliczysz wszystkie cztery kąty na skrzyżowaniu dwóch prostych na podstawie jednego pomiaru,
  - wyjaśnisz, dlaczego kąty wierzchołkowe zawsze mają równe miary,
  - rozpoznasz kąty odpowiadające i naprzemianległe przy dwóch prostych równoległych przeciętych trzecią i wyznaczysz ich miary.
keywords: [kąty przyległe, kąty wierzchołkowe, kąty odpowiadające, kąty naprzemianległe, proste równoległe, sieczna]
---

## Magia jednego pomiaru na skrzyżowaniu

Bartek i Nina oglądają na planie dzielnicy dwa skrzyżowania: dwie proste ulice przecinają się ukośnie, tworząc cztery kąty wokół środka skrzyżowania. Bartek wyciąga kątomierz i zabiera się do mierzenia wszystkich czterech kątów po kolei. Nina uśmiecha się i mówi: „Zmierz tylko **jeden** kąt – trzy pozostałe policzę w pamięci w trzy sekundy!”.

Jak to możliwe? Bo kąty przy przecinających się prostych nie są przypadkowe – trzymają się ścisłych, niezwykle prostych zasad.

## Kąty przyległe i kąty wierzchołkowe

Kiedy dwie proste przecinają się w jednym punkcie (wyobraź sobie rozchylone nożyczki albo skrzyżowane patyczki), powstają wokół punktu przecięcia cztery kąty. Dwa z nich, które stoją **obok siebie**, to **kąty przyległe**, a dwa stojące dokładnie **naprzeciwko siebie**, to **kąty wierzchołkowe**.

```scene
model: matematyka/katomierz
title: Kąty przyległe i wierzchołkowe
caption: Złap kropkę i obracaj. Liczby przy kątach zmieniają się razem z rysunkiem.
height: 430
controls:
  - id: tryb
    label: Rysunek
    type: choice
    value: przylegle
    options:
      - { value: przylegle, label: prosta i ramię }
      - { value: wierzcholkowe, label: dwie proste }
  - { id: kat, label: Kąt, type: slider, min: 10, max: 170, step: 1, value: 52, unit: "°" }
steps:
  - title: Dwa kąty obok siebie
    text: 'Na prostej stoi jedno ramię. Dzieli ono kąt półpełny na dwa kąty, które leżą **obok siebie** – to **kąty przyległe**. Razem dają $52^\circ + 128^\circ = 180^\circ$.'
    state: { tryb: przylegle, kat: 52 }
  - title: Obróć wspólne ramię
    text: 'Obracaj ramię. Jeden kąt rośnie, drugi maleje dokładnie o tyle samo – suma zawsze wynosi $180^\circ$.'
    state: { tryb: przylegle, kat: 138 }
  - title: Dwie proste, cztery kąty
    text: 'Przedłużamy ramię w drugą stronę. Dwie proste tworzą teraz **cztery** kąty. Te naprzeciwko siebie to **kąty wierzchołkowe** – mają równe miary.'
    state: { tryb: wierzcholkowe, kat: 52, podswietl: wszystkie }
  - title: Lewy i górny
    text: 'Kąty $\alpha$ i $\gamma$ leżą wzdłuż jednej prostej, więc są przyległe: $\alpha + \gamma = 180^\circ$.'
    state: { tryb: wierzcholkowe, kat: 52, podswietl: alfa-gamma }
  - title: Prawy i górny
    text: 'Kąty $\beta$ i $\gamma$ też leżą wzdłuż jednej prostej: $\beta + \gamma = 180^\circ$.'
    state: { tryb: wierzcholkowe, kat: 52, podswietl: beta-gamma }
  - title: Dlatego są równe
    text: 'Zarówno $\alpha$, jak i $\beta$ dopełniają ten sam kąt $\gamma$ do $180^\circ$. Muszą więc być równe: $\alpha = \beta = 52^\circ$.'
    state: { tryb: wierzcholkowe, kat: 52, podswietl: alfa-beta }
  - title: Jeden pomiar, cztery wyniki
    text: 'Obracaj prostą. Wystarczy znać jeden kąt, żeby podać pozostałe trzy. Sprawdź dla $138^\circ$ – zobaczysz $42^\circ$, $138^\circ$ i $42^\circ$.'
    state: { tryb: wierzcholkowe, kat: 138, podswietl: wszystkie }
parts:
  - id: kat-alfa
    name: Kąt α
    text: Na rysunku z dwiema prostymi to kąt po lewej stronie.
  - id: kat-beta
    name: Kąt β
    text: Na rysunku z dwiema prostymi leży naprzeciwko α – jest do niego wierzchołkowy, więc ma tę samą miarę.
  - id: kat-gamma
    name: Kąt γ
    text: Przyległy do α i do β. Z każdym z nich daje 180°.
  - id: kat-delta
    name: Kąt δ
    text: Wierzchołkowy do γ – ma tę samą miarę.
  - id: wspolne-ramie
    name: Wspólne ramię
    text: Ramię, które należy do obu kątów przyległych naraz.
```

```callout
kind: definicja
title: Kąty przyległe i kąty wierzchołkowe
text: '**Kąty przyległe** to dwa kąty, które mają jedno wspólne ramię, a ich pozostałe dwa ramiona tworzą jedną linię prostą. Razem tworzą kąt półpełny, więc **suma miar kątów przyległych zawsze wynosi $180^\circ$**. **Kąty wierzchołkowe** leżą naprzeciwko siebie przy przecięciu dwóch prostych (ramiona jednego są przedłużeniami ramion drugiego). **Kąty wierzchołkowe mają zawsze równe miary.**'
```

Zatrzymaj się na chwilę i sprawdź, **dlaczego** kąty wierzchołkowe muszą być równe – nie dlatego, że „taka jest regułka”, tylko z czystej logiki!

```steps
title: Dlaczego kąty wierzchołkowe są zawsze równe?
steps:
  - icon: '✂️'
    text: 'Narysuj dwie przecinające się proste (jak znak X). Oznacz kąty po kolei dookoła punktu przecięcia: lewy to $\alpha$, górny to $\gamma$, prawy to $\beta$, a dolny to $\delta$.'
  - icon: '📏'
    text: 'Spójrz na parę lewy + górny ($\alpha$ i $\gamma$). Stoją obok siebie wzdłuż jednej prostej, więc są **przyległe**: $\alpha + \gamma = 180^\circ$.'
  - icon: '🔄'
    text: 'Teraz spójrz na parę prawy + górny ($\beta$ i $\gamma$). One też leżą wzdłuż jednej prostej, więc też są **przyległe**: $\beta + \gamma = 180^\circ$.'
  - icon: '💡'
    text: 'Skoro zarówno $\alpha$, jak i $\beta$ po dodaniu tej samej liczby $\gamma$ dają $180^\circ$, to obie te liczby muszą być równe: **$\alpha = \beta$**!'
  - icon: '⚡'
    title: Przykład Niny w akcji
    text: 'Jeśli Bartek zmierzył $\alpha = 52^\circ$, to naprzeciwko też musi być $\beta = 52^\circ$. Sąsiad $\gamma$ ma $180^\circ - 52^\circ = 128^\circ$, a naprzeciwko niego $\delta$ też ma $128^\circ$. Jeden pomiar – cztery wyniki!'
done: To naprawdę logiczne!
```

```callout
kind: wskazowka
title: Sprawdź wynik sumą dookoła punktu
text: 'Cztery kąty dookoła punktu przecięcia dwóch prostych tworzą razem kąt pełny $360^\circ$. Sprawdź nasz przykład: $52^\circ + 128^\circ + 52^\circ + 128^\circ = 360^\circ$. Zgadza się co do stopnia!'
```

## Kładka przez tory: kąty odpowiadające i naprzemianległe

Teraz wyobraź sobie dwa **równoległe** tory kolejowe (proste $a \parallel b$), przez które ukośnie biegnie prosta ścieżka (prosta $c$, zwana czasem **sieczną**). Ścieżka tworzy dwa skrzyżowania: górne i dolne – łącznie **osiem kątów**.

Co się stanie, gdy w wyobraźni chwycisz całe górne skrzyżowanie i zjedziesz nim prosto w dół wzdłuż ścieżki (bez obracania)? Ponieważ tory $a$ i $b$ są równoległe, górna prosta nałoży się **idealnie** na dolną! Wszystkie cztery kąty z górnego skrzyżowania przykryją dokładnie odpowiadające im kąty z dolnego skrzyżowania.

```scene
model: matematyka/katomierz
title: Dwie proste równoległe i sieczna
caption: Obracaj sieczną za kropkę. Suwak zsuwa kopię górnego skrzyżowania na dolne.
height: 440
params: { tryb: rownolegle }
controls:
  - { id: kat, label: Kąt siecznej, type: slider, min: 30, max: 150, step: 1, value: 70, unit: "°" }
  - id: para
    label: Pokaż
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie kąty }
      - { value: odpowiadajace, label: odpowiadające }
      - { value: naprzemianlegle, label: naprzemianległe }
  - { id: zsun, label: Zsuń górne skrzyżowanie, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: rownolegle, label: Proste równoległe, type: toggle, value: true }
steps:
  - title: Dwa skrzyżowania
    text: 'Sieczna $c$ przecina dwie proste równoległe $a$ i $b$. Powstaje osiem kątów – ale popatrz na liczby: są tylko **dwie** różne miary, $70^\circ$ i $110^\circ$.'
    state: { kat: 70, para: wszystkie, zsun: 0, rownolegle: true }
  - title: Zjeżdżamy w dół
    text: Kopia górnego skrzyżowania zjeżdża wzdłuż siecznej, bez obracania. Na dole pokrywa dolne skrzyżowanie **dokładnie** – prosta trafia na prostą, kąt na kąt.
    state: { kat: 70, para: wszystkie, zsun: 100, rownolegle: true }
  - title: Kąty odpowiadające
    text: 'Kąt w prawym górnym narożniku górnego skrzyżowania i kąt w **tym samym narożniku** dolnego to kąty odpowiadające. Przy prostych równoległych są równe.'
    state: { kat: 70, para: odpowiadajace, zsun: 0, rownolegle: true }
  - title: Kąty naprzemianległe
    text: 'Te dwa kąty leżą między prostymi, po **przeciwnych** stronach siecznej. Łączy je litera Z. Też są równe.'
    state: { kat: 70, para: naprzemianlegle, zsun: 0, rownolegle: true }
  - title: A gdy proste nie są równoległe?
    text: 'Dolna prosta się odchyliła. Zsunięta kopia już do niej nie pasuje, a kąty odpowiadające mają różne miary. Równość działa **tylko** dla prostych równoległych.'
    state: { kat: 70, para: odpowiadajace, zsun: 100, rownolegle: false }
  - title: Twoja kolej
    text: 'Przywróć proste równoległe i obracaj sieczną. Czy kiedykolwiek pojawia się trzecia miara? A co się dzieje przy $90^\circ$?'
    state: { kat: 110, para: wszystkie, zsun: 0, rownolegle: true }
parts:
  - id: proste-rownolegle
    name: Proste a i b
    text: Dwie proste równoległe – jak tory. Przełącznik pod rysunkiem pozwala je „zepsuć”.
  - id: sieczna
    name: Sieczna c
    text: Trzecia prosta, która przecina obie. Obracaj nią za kropkę.
  - id: para-katow
    name: Kąty przy skrzyżowaniach
    text: Osiem kątów. Przy prostych równoległych kąty odpowiadające i naprzemianległe mają równe miary.
```

```steps
title: Dwie ważne pary przy prostych równoległych
steps:
  - icon: '🚆'
    title: 1. Kąty odpowiadające (ten sam narożnik)
    text: 'Spójrz na oba skrzyżowania jak na dwa identyczne okna. Kąt w **prawym górnym narożniku** górnego skrzyżowania i kąt w **prawym górnym narożniku** dolnego skrzyżowania to **kąty odpowiadające**. Leżą po tej samej stronie siecznej i oba „nad” swoimi prostymi równoległymi.'
  - icon: '🪞'
    text: 'Gdy zsuwasz górne skrzyżowanie na dolne, kąty odpowiadające dokładnie się na siebie nakładają. Dlatego dla prostych równoległych **kąty odpowiadające są zawsze równe**!'
  - icon: '⚡'
    title: 2. Kąty naprzemianległe (kształt litery Z)
    text: 'Teraz weź kąt z górnego skrzyżowania po **lewej** stronie (między równoległymi) oraz kąt z dolnego skrzyżowania po **prawej** stronie (też między równoległymi). Łączące je odcinki rysują wyraźną **literę Z** (albo odwrócone Z)! To są **kąty naprzemianległe wewnętrzne**.'
  - icon: '🔗'
    text: 'Dlaczego one też są równe? Bo dolny kąt z litery Z jest **wierzchołkowy** do kąta, który odpowiada górnemu! Skoro jeden równa się drugiemu, a drugi trzeciemu, to dla prostych równoległych **kąty naprzemianległe są zawsze równe**!'
  - icon: '🌟'
    title: Osiem kątów, tylko dwie miary
    text: 'Na obu skrzyżowaniach pojawiają się tylko dwie liczby: jeśli jeden kąt ma $70^\circ$, to cztery kąty ostre mają po **$70^\circ$**, a cztery kąty rozwarte mają po **$110^\circ$** (bo $180^\circ - 70^\circ = 110^\circ$).'
done: Widzę literę Z!
```

Istnieją także **kąty naprzemianległe zewnętrzne** – leżą na zewnątrz pasa między prostymi równoległymi, po przeciwnych stronach siecznej (na przykład lewy górny na górnym skrzyżowaniu i prawy dolny na dolnym skrzyżowaniu). Dla prostych równoległych one również mają **równe miary**!

```callout
kind: uwaga
title: Uwaga – tylko dla prostych RÓWNOLEGŁYCH!
text: 'Kąty odpowiadające i naprzemianległe można wskazać zawsze, gdy trzecia prosta przecina dwie inne proste. Ale ich miary są **równe WYŁĄCZNIE wtedy, gdy te dwie proste są równoległe** ($a \parallel b$)! Jeśli proste się zbiegną pod kątem, kąty odpowiadające będą różne. Działa to też w drugą stronę: jeśli zmierzysz kąty odpowiadające i wyjdą równe, masz pewność, że proste są równoległe!'
```

## Dopasuj pary kątów

```match
title: Połącz nazwę pary kątów z jej własnością
pairs:
  - { left: 'kąty przyległe', right: 'leżą obok siebie wzdłuż prostej; ich suma to zawsze 180°' }
  - { left: 'kąty wierzchołkowe', right: 'leżą naprzeciwko siebie przy przecięciu prostych; są zawsze równe' }
  - { left: 'kąty odpowiadające przy prostych równoległych', right: 'zajmują ten sam narożnik na obu skrzyżowaniach; są równe' }
  - { left: 'kąty naprzemianległe przy prostych równoległych', right: 'leżą po przeciwnych stronach siecznej (jak w literze Z); są równe' }
  - { left: 'cztery kąty wokół punktu przecięcia dwóch prostych', right: 'tworzą razem kąt pełny 360°' }
```

## Zadania ze skrzyżowaniami

Spróbuj rozwiązać każde zadanie samodzielnie na kartce, zanim odsłonisz rozwiązanie!

```reveal
title: Zadanie 1 – skrzyżowanie z jedną zagadką
prompt: 'Dwie proste przecinają się tak, że jeden z powstałych kątów ma miarę $138^\circ$. Oblicz miary trzech pozostałych kątów.'
hint: 'Kąt naprzeciwko (wierzchołkowy) ma tyle samo, a sąsiad (przyległy) dopełnia go do $180^\circ$.'
steps:
  - label: 'Krok 1 – Kąt wierzchołkowy (naprzeciwko podanego)'
    eq: '\beta = 138^\circ'
    note: 'Kąty wierzchołkowe mają zawsze równe miary.'
    op: 'Obliczamy kąt przyległy (stojący obok wzdłuż prostej)'
    why: 'Dwa kąty przyległe tworzą razem kąt półpełny, czyli ich suma wynosi $180^\circ$.'
  - label: 'Krok 2 – Pierwszy kąt przyległy'
    eq: '\gamma = 180^\circ - 138^\circ = 42^\circ'
    op: 'Wyznaczamy czwarty kąt (wierzchołkowy do $\gamma$)'
    why: 'Drugi kąt przyległy leży naprzeciwko $\gamma$, więc ma taką samą miarę.'
  - label: 'Krok 3 – Czwarty kąt na skrzyżowaniu'
    eq: '\delta = 42^\circ'
    note: 'Sprawdzenie sumą dookoła punktu: $138^\circ + 42^\circ + 138^\circ + 42^\circ = 360^\circ$.'
result: 'Trzy pozostałe kąty mają miary **$42^\circ$, $138^\circ$ i $42^\circ$** (wszystkie cztery to: $138^\circ, 42^\circ, 138^\circ, 42^\circ$).'
```

```reveal
title: Zadanie 2 – jeden kąt przyległy jest większy od drugiego
prompt: 'Dwa kąty są przyległe, a jeden z nich jest o $40^\circ$ większy od drugiego. Oblicz miary obu kątów.'
hint: 'Razem dają $180^\circ$. Gdyby zabrać tę „nadwyżkę” $40^\circ$, oba kąty byłyby równe!'
steps:
  - label: 'Krok 1 – Odejmujemy nadwyżkę $40^\circ$ od sumy kątów przyległych'
    eq: '180^\circ - 40^\circ = 140^\circ'
    op: 'Dzielimy pozostałe $140^\circ$ na dwie równe części'
    why: 'Po odjęciu nadwyżki oba kąty są równe, więc połowa z $140^\circ$ daje miarę mniejszego kąta.'
  - label: 'Krok 2 – Miara mniejszego kąta'
    eq: '140^\circ : 2 = 70^\circ'
    op: 'Dodajemy nadwyżkę $40^\circ$, aby wyznaczyć większy kąt'
    why: 'Z treści zadania wiemy, że drugi kąt jest o $40^\circ$ większy.'
  - label: 'Krok 3 – Miara większego kąta'
    eq: '70^\circ + 40^\circ = 110^\circ'
    op: 'Sprawdzamy oba warunki z treści zadania'
    why: 'Upewniamy się, że kąty dają razem $180^\circ$ i różnią się dokładnie o $40^\circ$.'
  - label: 'Krok 4 – Sprawdzenie'
    eq: '70^\circ + 110^\circ = 180^\circ \quad \text{oraz} \quad 110^\circ - 70^\circ = 40^\circ'
result: 'Szukane kąty przyległe mają miary **$70^\circ$** oraz **$110^\circ$**.'
```

```reveal
title: Zadanie 3 – czy tory są równoległe?
prompt: 'Ścieżka przecina dwie proste krawędzie chodnika. Na pierwszym skrzyżowaniu kąt w prawym górnym narożniku ma $74^\circ$, a na drugim skrzyżowaniu kąt w prawym górnym narożniku ma $78^\circ$. Czy te krawędzie są równoległe?'
hint: 'Jaką parę tworzą kąty zajmujące ten sam narożnik na obu skrzyżowaniach?'
answer: 'Te dwa kąty to **kąty odpowiadające**. Gdyby krawędzie chodnika były równoległe, kąty odpowiadające musiałyby być dokładnie równe. Ponieważ $74^\circ \neq 78^\circ$, krawędzie **nie są równoległe** (gdzieś dalej się zejdą).'
```

## Sprawdź się

```quiz
title: Pary kątów przy prostych
questions:
  - question: 'Dwa kąty są przyległe. Jeden z nich ma miarę $67^\circ$. Jaką miarę ma drugi kąt?'
    options:
      - text: '$113^\circ$'
        correct: true
      - text: '$67^\circ$'
        feedback: 'Równe są kąty wierzchołkowe, a nie przyległe (chyba że oba są proste po $90^\circ$).'
      - text: '$23^\circ$'
        feedback: 'Suma kątów przyległych wynosi $180^\circ$, nie $90^\circ$.'
      - text: '$123^\circ$'
        feedback: 'Sprawdź odejmowanie: $180 - 67 = 113$.'
    explanation: 'Kąty przyległe dają razem $180^\circ$, więc $180^\circ - 67^\circ = 113^\circ$.'
  - question: 'Suma miar dwóch kątów wierzchołkowych wynosi $150^\circ$. Jaką miarę ma każdy z nich?'
    options:
      - text: '$75^\circ$'
        correct: true
      - text: '$150^\circ$'
        feedback: '$150^\circ$ to suma obu kątów razem!'
      - text: '$30^\circ$'
        feedback: 'Kąty wierzchołkowe są równe, nie sumują się do $180^\circ$ – tutaj podano, że ich suma wynosi $150^\circ$.'
      - text: '$105^\circ$'
    explanation: 'Kąty wierzchołkowe są równe, więc każdy z nich ma połowę ich sumy: $150^\circ : 2 = 75^\circ$.'
  - question: 'Dwie proste równoległe przecięto trzecią prostą. Jeden z kątów ostrych ma $48^\circ$. Jaką miarę ma kąt do niego naprzemianległy?'
    options:
      - text: '$48^\circ$'
        correct: true
      - text: '$132^\circ$'
        feedback: '$132^\circ$ mają kąty rozwarte przy tym przecięciu, a naprzemianległy do ostrego też jest ostry i równy.'
      - text: '$42^\circ$'
      - text: 'Nie można tego obliczyć.'
    explanation: 'Dla prostych równoległych kąty naprzemianległe mają zawsze takie same miary.'
  - question: 'Jaką miarę mają dwa kąty przyległe, które są sobie równe?'
    options:
      - text: 'Po $90^\circ$ każdy (proste przecinają się prostopadle).'
        correct: true
      - text: 'Po $45^\circ$ każdy.'
        feedback: '$45^\circ + 45^\circ = 90^\circ$, a kąty przyległe muszą dać $180^\circ$.'
      - text: 'Po $180^\circ$ każdy.'
      - text: 'Taka sytuacja nie istnieje.'
    explanation: 'Skoro oba kąty są równe i razem dają $180^\circ$, każdy ma $180^\circ : 2 = 90^\circ$.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Kąty wierzchołkowe są zawsze równe.'
        correct: true
      - text: 'Suma miar kątów przyległych jest zawsze równa $180^\circ$.'
        correct: true
      - text: 'Gdy trzecia prosta przecina dwie proste równoległe, kąty odpowiadające są równe.'
        correct: true
      - text: 'Kąty odpowiadające są zawsze równe, nawet gdy przecięte proste nie są równoległe.'
        feedback: 'Równość kątów odpowiadających i naprzemianległych zachodzi tylko dla prostych równoległych!'
```

## Podsumowanie

- **Kąty przyległe** mają wspólne ramię, a pozostałe dwa ramiona tworzą jedną prostą – ich suma wynosi zawsze **$180^\circ$**.
- **Kąty wierzchołkowe** leżą naprzeciwko siebie przy przecięciu dwóch prostych i zawsze mają **równe miary**.
- Przy przecięciu dwóch prostych wystarczy zmierzyć **jeden** kąt, żeby wyliczyć trzy pozostałe.
- Gdy dwie proste **równoległe** przecina trzecia prosta, wszystkie pary **kątów odpowiadających** oraz **kątów naprzemianległych** (szukaj litery Z!) mają **równe miary**.
