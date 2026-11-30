---
title: "Stężenie procentowe: ile substancji w stu gramach roztworu"
requirements: ["4.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz prostymi słowami, co oznaczają procenty na etykietach codziennych roztworów (np. 0,9%, 3%, 10%),'
  - 'odróżnisz masę substancji rozpuszczonej, masę rozpuszczalnika i masę całego roztworu oraz unikniesz najczęstszej pułapki z 100 g wody,'
  - 'obliczysz stężenie procentowe roztworu na podstawie mas jego składników,'
  - 'obliczysz masę substancji i masę wody potrzebne do przygotowania roztworu o zadanym stężeniu procentowym.'
keywords: [stężenie procentowe, masa substancji, masa rozpuszczalnika, masa roztworu, sól fizjologiczna, ocet, gęstość wody]
---

## Co mówią procenty na butelkach w domu i apteczce?

Zajrzyj do kuchennej szafki albo domowej apteczki. Na niemal każdej butelce z płynem widnieje liczba ze znakiem procentu:

- **sól fizjologiczna 0,9%** (do przemywania oczu i kroplówek),
- **woda utleniona 3%** (roztwór nadtlenku wodoru),
- **ocet spirytusowy 10%** (wodny roztwór kwasu octowego),
- **syrop cukrowy 50%** (do konfitur albo dokarmiania pszczół).

Każdy intuicyjnie czuje, że ocet $10\%$ jest „mocniejszy” niż ocet $6\%$, a sól fizjologiczna $0{,}9\%$ jest bardzo lekko słona. Ale co ta liczba znaczy **dokładnie**? Czy $10\%$ oznacza $10\ \text{g}$ kwasu octowego w $100\ \text{g}$ wody, czy w $100\ \text{g}$ całego octu? To najważniejsze pytanie tej lekcji!

## Intuicja: ile gramów substancji siedzi w 100 g całego roztworu?

```scene
model: chemia/stezenie-procentowe
title: 'Waga, zlewka i klocki masy: skąd się bierze procent?'
caption: 'Długość klocka odpowiada masie: kremowy to substancja rozpuszczona, niebieski to woda. Dolny pasek pokazuje porcję 100 g tego samego roztworu. Drobiny w zlewce są umowne.'
height: 440
params: { skala: 300, ukryj: true }
controls:
  - { id: ms, label: Masa substancji, type: slider, min: 0, max: 60, step: 1, value: 10, unit: g }
  - { id: woda, label: Masa wody, type: slider, min: 0, max: 240, step: 5, value: 90, unit: g }
steps:
  - title: 100 g octu 10%
    text: 'Na wadze stoi **100 g** octu. Klocki pokazują, z czego się składa: **10 g** kwasu octowego i **90 g** wody. Stężenie procentowe mówi właśnie o tym: ile gramów substancji jest w 100 g roztworu.'
    state: { ms: 10, woda: 90 }
  - title: Trzy masy
    text: 'Po prawej masz trzy masy, których nie wolno mylić: $m_s$ (substancja), $m_{\text{wody}}$ (rozpuszczalnik) i $m_r$ – cały roztwór, czyli to, co pokazuje waga. Zawsze $m_r = m_s + m_{\text{wody}}$.'
    state: { ms: 10, woda: 90 }
    focus: odczyty
  - title: '20 g soli i 80 g wody'
    text: 'Razem **100 g** roztworu, a w nim 20 g soli. To jest roztwór $20\%$.'
    state: { ms: 20, woda: 80 }
  - title: 'Pułapka: 20 g soli i 100 g wody'
    text: 'Soli jest tyle samo, ale waga pokazuje już **120 g**. Dzielimy przez masę całego roztworu: $20 : 120 \cdot 100\% \approx 16{,}7\%$. Dolny pasek potwierdza: w 100 g tego roztworu jest tylko 16,7 g soli.'
    state: { ms: 20, woda: 100 }
  - title: 'Przykład 1: 30 g cukru w 170 g wody'
    text: 'Najpierw masa roztworu: $30\ \text{g} + 170\ \text{g} = 200\ \text{g}$. Potem stężenie: $30 : 200 \cdot 100\% = 15\%$.'
    state: { ms: 30, woda: 170 }
  - title: 'Przykład 2: 250 g roztworu 4%'
    text: 'W drugą stronę: w 100 g ma być 4 g soli, więc w 250 g – 10 g. Reszta, czyli 240 g, to woda. Sprawdź na wadze i w odczytach.'
    state: { ms: 10, woda: 240 }
  - title: Twoja kolej
    text: 'Ustaw suwakami własny roztwór. Najpierw policz $c_p$ na kartce, a dopiero potem kliknij **Pokaż wynik**.'
    state: { ms: 15, woda: 60, wynik: false }
parts:
  - id: waga
    name: Waga
    text: 'Pokazuje masę całego roztworu $m_r$ – substancji i wody razem.'
  - id: naczynie
    name: Zlewka z roztworem
    text: 'Kremowe kropki to umowne drobiny substancji rozpuszczonej. Im więcej wody na tę samą ilość substancji, tym rzadziej są rozmieszczone.'
  - id: odczyty
    name: Trzy masy i wzór
    text: '$m_s$ – masa substancji, $m_{\text{wody}}$ – masa rozpuszczalnika, $m_r = m_s + m_{\text{wody}}$. Stężenie: $c_p = \frac{m_s}{m_r} \cdot 100\%$.'
  - id: klocki
    name: Klocki masy całego roztworu
    text: 'Kremowy klocek to substancja, niebieski to woda. Razem mają długość odpowiadającą $m_r$.'
  - id: klocki-po
    name: Porcja 100 g roztworu
    text: 'Ten sam roztwór, ale dokładnie 100 g. Masa kremowego klocka w gramach to stężenie procentowe.'
```

Wyobraź sobie, że odważasz na wadze dokładnie **$100\ \text{g}$ gotowego roztworu** – na przykład $100\ \text{g}$ octu $10\%$. Gdyby teraz w cudowny sposób rozdzielić tę porcję na czystą wodę i czysty kwas octowy, na jednej szalce zostałoby dokładnie **$10\ \text{g}$ kwasu octowego**, a na drugiej **$90\ \text{g}$ wody** (bo $10\ \text{g} + 90\ \text{g} = 100\ \text{g}$).

Dokładnie tak działa **stężenie procentowe** ($c_p$): mówi, **ile gramów czystej substancji rozpuszczonej znajduje się w $100\ \text{g}$ całego roztworu**.

```callout
kind: definicja
title: Stężenie procentowe roztworu
text: '**Stężenie procentowe ($c_p$)** wyraża liczbę gramów substancji rozpuszczonej zawartej w $100\ \text{g}$ roztworu. Obliczamy je ze wzoru: $c_p = \frac{m_s}{m_r} \cdot 100\%$, gdzie $m_s$ to **masa substancji rozpuszczonej**, a $m_r$ to **masa całego roztworu**.'
```

### Trzy masy, których nigdy nie wolno mylić

W każdym zadaniu o roztworach występują trzy masy:

- **$m_s$** – masa **substancji rozpuszczonej** (np. soli, cukru, kwasu octowego),
- **$m_{\text{rozp}}$** (często zapisywana jako **$m_{\text{wody}}$**) – masa **rozpuszczalnika** (czystej wody),
- **$m_r$** – masa **całego roztworu**, czyli obu składników razem:

$$
m_r = m_s + m_{\text{rozp}}
$$

Stężenie procentowe liczymy zawsze względem **całego roztworu ($m_r$)**, a nie samej wody:

$$
c_p = \frac{m_s}{m_r} \cdot 100\%
$$

```callout
kind: uwaga
title: 'Najczęstsza pułapka szkolna: 80 g wody czy 100 g wody?'
text: |
  Chcesz przygotować roztwór soli o stężeniu $20\%$. Porównaj dwa sposoby:

  - **$20\ \text{g}$ soli + $80\ \text{g}$ wody** daje $m_r = 100\ \text{g}$ roztworu, czyli dokładnie $c_p = \frac{20\ \text{g}}{100\ \text{g}} \cdot 100\% = 20\%$.
  - **$20\ \text{g}$ soli + $100\ \text{g}$ wody** daje aż $m_r = 120\ \text{g}$ roztworu, więc stężenie spada do $c_p = \frac{20\ \text{g}}{120\ \text{g}} \cdot 100\% \approx 16{,}7\%$!
```

## Codzienne roztwory pod lupą

Zobacz, ile czystej substancji i ile wody kryje się w każdych $100\ \text{g}$ znanych roztworów z naszego otoczenia:

| Roztwór z codziennego życia | Stężenie $c_p$ | Masa substancji $m_s$ w $100\ \text{g}$ roztworu | Masa wody $m_{\text{wody}}$ w $100\ \text{g}$ roztworu |
| :--- | :---: | :---: | :---: |
| Sól fizjologiczna (roztwór $\text{NaCl}$) | $0{,}9\%$ | $0{,}9\ \text{g}$ | $99{,}1\ \text{g}$ |
| Woda utleniona (roztwór nadtlenku wodoru) | $3\%$ | $3\ \text{g}$ | $97\ \text{g}$ |
| Solanka do kiszenia ogórków (roztwór $\text{NaCl}$) | $5\%$ | $5\ \text{g}$ | $95\ \text{g}$ |
| Ocet spirytusowy (roztwór kwasu octowego) | $10\%$ | $10\ \text{g}$ | $90\ \text{g}$ |
| Gęsty syrop cukrowy | $50\%$ | $50\ \text{g}$ | $50\ \text{g}$ |

Sprawdź każdą linijkę tabeli: w każdym wierszu suma kolumny trzeciej i czwartej wynosi dokładnie $100\ \text{g}$!

```callout
kind: wskazowka
title: 'Woda w gramach i w centymetrach sześciennych'
text: 'W temperaturze pokojowej gęstość czystej wody wynosi około $d = 1\ \text{g/cm}^3$ ($1\ \text{g/ml}$). Oznacza to, że **$100\ \text{cm}^3$ czystej wody ma masę $100\ \text{g}$**, a $240\ \text{cm}^3$ wody to $240\ \text{g}$. Uwaga: to proste przeliczenie działa dla **czystej wody**, ale **nie działa** dla stężonych roztworów (np. $100\ \text{cm}^3$ gęstego syropu ma masę znacznie większą niż $100\ \text{g}$!).'
```

## Trzy typy zadań – wzór albo proporcja

Wszystkie podstawowe zadania ze stężenia procentowego sprowadzają się do trzech pytań: ile wynosi $c_p$, ile wynosi $m_s$ albo ile wynosi $m_r$. Możesz korzystać z przekształconego wzoru albo z prostej proporcji – oba sposoby prowadzą do tego samego wyniku!

Z podstawowego wzoru na stężenie procentowe:

$$
c_p = \frac{m_s}{m_r} \cdot 100\%
$$

po przekształceniu wyznaczamy masę substancji rozpuszczonej:

$$
m_s = \frac{c_p \cdot m_r}{100\%}
$$

oraz masę całego roztworu:

$$
m_r = \frac{m_s \cdot 100\%}{c_p}
$$

### Przykład 1: Obliczamy stężenie procentowe

```derivation
title: 'Przykład 1 – Obliczamy stężenie procentowe roztworu cukru'
intro: 'Rozpuszczono $30\ \text{g}$ cukru w $170\ \text{g}$ wody. Jakie jest stężenie procentowe otrzymanego roztworu?'
steps:
  - label: 'Krok 1 – Wypisujemy dane'
    text: 'Sprawdzamy uważnie, która masa dotyczy substancji rozpuszczonej, a która samej wody:'
    eq: 'm_s = 30\ \text{g}, \qquad m_{\text{wody}} = 170\ \text{g}'
    op: 'Dodajemy masę cukru i masę wody'
    why: 'We wzorze na stężenie procentowe w mianowniku zawsze stoi masa całego roztworu ($m_r$), a nie samej wody.'
  - label: 'Krok 2 – Obliczamy masę całego roztworu'
    eq: 'm_r = m_s + m_{\text{wody}}'
    op: 'Podstawiamy $m_s = 30\ \text{g}$ oraz $m_{\text{wody}} = 170\ \text{g}$'
    why: 'Suma obu składników daje całkowitą masę roztworu.'
  - eq: 'm_r = 30\ \text{g} + 170\ \text{g} = 200\ \text{g}'
    op: 'Zapisujemy wzór na stężenie procentowe'
    why: 'Mamy już obie wielkości potrzebne do wzoru: masę substancji ($m_s$) i masę całego roztworu ($m_r$).'
  - label: 'Krok 3 – Obliczamy stężenie procentowe'
    eq: 'c_p = \frac{m_s}{m_r} \cdot 100\%'
    op: 'Podstawiamy $m_s = 30\ \text{g}$ i $m_r = 200\ \text{g}$'
    why: 'Sprawdzamy, jaki procent całej masy roztworu stanowi rozpuszczony cukier.'
  - eq: 'c_p = \frac{30\ \text{g}}{200\ \text{g}} \cdot 100\%'
    op: 'Skracamy gramy oraz $100$ z $200$'
    why: 'Po skróceniu $\frac{100}{200} = \frac{1}{2}$ zostaje proste dzielenie $30 : 2 = 15$.'
  - eq: 'c_p = 15\%'
result: 'Otrzymany roztwór cukru ma stężenie **$15\%$**.'
```

### Przykład 2: Planujemy przygotowanie roztworu (szukamy masy substancji i masy wody)

```derivation
title: 'Przykład 2 – Planujemy przygotowanie 250 g roztworu 4%'
intro: 'Ile gramów soli kuchennej ($\text{NaCl}$) i ile $\text{cm}^3$ wody potrzeba do przygotowania $250\ \text{g}$ roztworu o stężeniu $4\%$?'
steps:
  - label: 'Krok 1 – Wypisujemy dane i wzór na masę soli'
    text: 'Znamy masę całego roztworu ($m_r = 250\ \text{g}$) oraz jego stężenie ($c_p = 4\%$).'
    eq: 'm_s = \frac{c_p \cdot m_r}{100\%}'
    op: 'Podstawiamy $c_p = 4\%$ oraz $m_r = 250\ \text{g}$'
    why: 'Stężenie $4\%$ oznacza $4\ \text{g}$ soli w każdych $100\ \text{g}$ roztworu – wzór pozwala od razu wyliczyć masę soli dla $250\ \text{g}$ roztworu.'
  - label: 'Krok 2 – Obliczamy masę soli'
    eq: 'm_s = \frac{4\% \cdot 250\ \text{g}}{100\%}'
    op: 'Skracamy procenty, mnożymy $4 \cdot 250 = 1000$ i dzielimy przez $100$'
    why: 'Ten sam wynik daje proporcja: $250\ \text{g}$ to $2{,}5$ razy więcej niż $100\ \text{g}$, więc soli też potrzeba $2{,}5 \cdot 4\ \text{g} = 10\ \text{g}$.'
  - eq: 'm_s = 10\ \text{g}'
    op: 'Odejmujemy masę soli od masy całego roztworu'
    why: 'Cały roztwór ma ważyć $250\ \text{g}$, z czego $10\ \text{g}$ stanowi sól – resztę tej masy musi stanowić woda.'
  - label: 'Krok 3 – Obliczamy masę wody'
    eq: 'm_{\text{wody}} = m_r - m_s'
    op: 'Podstawiamy $m_r = 250\ \text{g}$ i $m_s = 10\ \text{g}$'
    why: 'Gdybyśmy wlali $250\ \text{g}$ wody, cały roztwór ważyłby $260\ \text{g}$ i byłby za słaby.'
  - eq: 'm_{\text{wody}} = 250\ \text{g} - 10\ \text{g} = 240\ \text{g}'
    op: 'Przeliczamy masę wody na objętość ($d_{\text{wody}} = 1\ \text{g/cm}^3$)'
    why: 'Ponieważ $1\ \text{g}$ czystej wody ma objętość $1\ \text{cm}^3$, wodę można wygodnie odmierzyć cylindrem miarowym.'
  - label: 'Krok 4 – Objętość wody'
    eq: 'V_{\text{wody}} = 240\ \text{cm}^3'
result: 'Trzeba odważyć **$10\ \text{g}$ soli kuchennej** i rozpuścić ją w **$240\ \text{cm}^3$ wody**.'
```

### Przykład 3: Obliczamy masę całego roztworu

```derivation
title: 'Przykład 3 – Obliczamy masę całego roztworu'
intro: 'W jakiej masie roztworu o stężeniu $12\%$ znajduje się $18\ \text{g}$ substancji rozpuszczonej?'
steps:
  - label: 'Krok 1 – Wypisujemy dane i wzór na masę roztworu'
    text: 'Znamy masę substancji rozpuszczonej ($m_s = 18\ \text{g}$) oraz stężenie procentowe ($c_p = 12\%$).'
    eq: 'm_r = \frac{m_s \cdot 100\%}{c_p}'
    op: 'Podstawiamy $m_s = 18\ \text{g}$ oraz $c_p = 12\%$'
    why: 'Skoro $18\ \text{g}$ stanowi $12\%$ całości, to podzielenie przez $12\%$ i pomnożenie przez $100\%$ da nam całą masę roztworu.'
  - label: 'Krok 2 – Podstawiamy liczby'
    eq: 'm_r = \frac{18\ \text{g} \cdot 100\%}{12\%}'
    op: 'Skracamy procenty oraz ułamek $\frac{18}{12} = 1{,}5$'
    why: 'Skrócenie licznika i mianownika przez $6$ daje prosty rachunek $1{,}5 \cdot 100\ \text{g}$.'
  - eq: 'm_r = 150\ \text{g}'
    note: 'Szybkie sprawdzenie: $12\%$ ze $150\ \text{g}$ to $0{,}12 \cdot 150\ \text{g} = 18\ \text{g}$. W tej porcji znajduje się przy okazji $150\ \text{g} - 18\ \text{g} = 132\ \text{g}$ wody.'
result: 'Szukana masa całego roztworu wynosi **$150\ \text{g}$**.'
```

```callout
kind: zapamietaj
title: Zawsze sprawdzaj sens wyniku!
text: 'Masa roztworu $m_r$ musi być zawsze **większa** od masy substancji $m_s$ oraz od masy samej wody $m_{\text{wody}}$. Stężenie procentowe roztworu musi mieścić się w przedziale od $0\%$ do $100\%$. Jeśli wychodzi Ci $c_p > 100\%$ – na pewno zamieniono licznik z mianownikiem!'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż zadania na kartce, zanim odsłonisz rozwiązania.

```reveal
title: 'Zadanie 1 – lemoniada z kwasku cytrynowego'
prompt: 'W $188\ \text{g}$ wody rozpuszczono $12\ \text{g}$ kwasku cytrynowego. Oblicz stężenie procentowe otrzymanego roztworu.'
hint: 'Pamiętaj, że $188\ \text{g}$ to masa samej wody, a nie całego roztworu! Najpierw oblicz $m_r$.'
steps:
  - label: 'Krok 1 – Masa całego roztworu'
    text: 'Dodajemy masę kwasku cytrynowego ($m_s = 12\ \text{g}$) i masę wody ($m_{\text{wody}} = 188\ \text{g}$):'
    eq: 'm_r = 12\ \text{g} + 188\ \text{g} = 200\ \text{g}'
    op: 'Podstawiamy $m_s = 12\ \text{g}$ i $m_r = 200\ \text{g}$ do wzoru na $c_p$'
    why: 'Stężenie procentowe dotyczy całego roztworu, więc w mianowniku wpisujemy $200\ \text{g}$, a nie $188\ \text{g}$.'
  - label: 'Krok 2 – Obliczamy stężenie procentowe'
    eq: 'c_p = \frac{12\ \text{g}}{200\ \text{g}} \cdot 100\%'
    op: 'Skracamy gramy oraz $100$ z $200$'
    why: 'Po skróceniu $\frac{100}{200} = \frac{1}{2}$ zostaje proste dzielenie $12 : 2 = 6$.'
  - eq: 'c_p = 6\%'
result: 'Otrzymano roztwór kwasku cytrynowego o stężeniu **$6\%$**.'
```

```reveal
title: 'Zadanie 2 – przygotowujemy pół kilograma soli fizjologicznej'
prompt: 'Ile gramów chlorku sodu ($\text{NaCl}$) oraz ile $\text{cm}^3$ wody destylowanej (o gęstości $1\ \text{g/cm}^3$) należy użyć, aby sporządzić $500\ \text{g}$ soli fizjologicznej o stężeniu $0{,}9\%$?'
hint: 'Skoro w $100\ \text{g}$ roztworu jest $0{,}9\ \text{g}$ soli, to w $500\ \text{g}$ (pięć razy więcej) będzie pięć razy więcej soli. Potem odejmij $m_s$ od $500\ \text{g}$.'
steps:
  - label: 'Krok 1 – Masa chlorku sodu (NaCl)'
    text: 'Podstawiamy $c_p = 0{,}9\%$ i $m_r = 500\ \text{g}$ do wzoru na masę substancji:'
    eq: 'm_s = \frac{0{,}9\% \cdot 500\ \text{g}}{100\%}'
    op: 'Skracamy procenty oraz dzielimy $500$ przez $100$'
    why: 'Iloraz $\frac{500}{100} = 5$, więc wystarczy pomnożyć $0{,}9\ \text{g} \cdot 5$.'
  - eq: 'm_s = 4{,}5\ \text{g}'
    op: 'Odejmujemy masę soli od masy całego roztworu'
    why: 'Cały roztwór ma ważyć $500\ \text{g}$, więc pozostałą masę musi stanowić woda destylowana.'
  - label: 'Krok 2 – Masa wody destylowanej'
    eq: 'm_{\text{wody}} = 500\ \text{g} - 4{,}5\ \text{g} = 495{,}5\ \text{g}'
    op: 'Przeliczamy masę wody na objętość ($d_{\text{wody}} = 1\ \text{g/cm}^3$)'
    why: 'Każdy $1\ \text{g}$ czystej wody zajmuje objętość $1\ \text{cm}^3$, więc liczba $\text{cm}^3$ jest taka sama jak liczba gramów.'
  - label: 'Krok 3 – Objętość wody destylowanej'
    eq: 'V_{\text{wody}} = 495{,}5\ \text{cm}^3'
result: 'Potrzeba **$4{,}5\ \text{g}$ $\text{NaCl}$** oraz **$495{,}5\ \text{cm}^3$ wody**.'
```

```reveal
title: 'Zadanie 3 – ile octu odlano z butelki?'
prompt: 'Z butelki octu spirytusowego o stężeniu $10\%$ odlano taką porcję, w której znajdowało się $25\ \text{g}$ czystego kwasu octowego. Oblicz masę odlanej porcji octu oraz masę wody zawartej w tej porcji.'
hint: 'Skoro $25\ \text{g}$ kwasu stanowi $10\%$ całej porcji, to cała porcja ($100\%$) jest 10 razy cięższa.'
steps:
  - label: 'Krok 1 – Masa odlanej porcji octu'
    text: 'Podstawiamy $m_s = 25\ \text{g}$ i $c_p = 10\%$ do wzoru na masę roztworu:'
    eq: 'm_r = \frac{25\ \text{g} \cdot 100\%}{10\%}'
    op: 'Skracamy procenty i dzielimy $100$ przez $10$'
    why: 'Iloraz $\frac{100\%}{10\%} = 10$, ponieważ cały roztwór ($100\%$) jest $10$ razy cięższy od $10\%$ kwasu.'
  - eq: 'm_r = 250\ \text{g}'
    op: 'Odejmujemy masę kwasu octowego od masy całego roztworu'
    why: 'Odlana porcja ($250\ \text{g}$) składa się z kwasu octowego i wody, więc różnica daje masę wody.'
  - label: 'Krok 2 – Masa wody w odlanej porcji'
    eq: 'm_{\text{wody}} = 250\ \text{g} - 25\ \text{g} = 225\ \text{g}'
result: 'Odlano **$250\ \text{g}$ octu**, a w tej porcji znajduje się **$225\ \text{g}$ wody**.'
```

```flashcards
title: Szybki trening w pamięci – stężenie procentowe
cards:
  - { front: 'Co oznacza zapis „roztwór 3%”?', back: 'W każdych $100\ \text{g}$ tego roztworu znajdują się $3\ \text{g}$ substancji rozpuszczonej i $97\ \text{g}$ rozpuszczalnika.' }
  - { front: 'Rozpuszczono $20\ \text{g}$ soli w $80\ \text{g}$ wody. Jakie jest $c_p$?', back: 'Dokładnie $20\%$, ponieważ $m_r = 20\ \text{g} + 80\ \text{g} = 100\ \text{g}$.' }
  - { front: 'Rozpuszczono $20\ \text{g}$ soli w $100\ \text{g}$ wody. Czy to roztwór $20\%$?', back: 'Nie! Masa roztworu wynosi $120\ \text{g}$, więc $c_p = \frac{20}{120} \cdot 100\% \approx 16{,}7\%$.' }
  - { front: 'Jak połączyć $m_s$, $m_{\text{rozp}}$ i $m_r$?', back: '$m_r = m_s + m_{\text{rozp}}$ (masa roztworu to suma masy substancji rozpuszczonej i masy rozpuszczalnika).' }
  - { front: 'Ile gramów cukru jest w $200\ \text{g}$ syropu o stężeniu $25\%$?', back: '$50\ \text{g}$ cukru (a pozostałe $150\ \text{g}$ to woda).' }
```

## Sprawdź się

```quiz
title: Sprawdź się – podstawy stężenia procentowego
questions:
  - question: 'Co dokładnie oznacza napis „woda utleniona 3%” na butelce z apteki?'
    options:
      - text: 'W 100 g roztworu znajdują się 3 g nadtlenku wodoru i 97 g wody.'
        correct: true
      - text: 'W 100 g wody rozpuszczono 3 g nadtlenku wodoru.'
        feedback: 'Uwaga na pułapkę! Stężenie procentowe zawsze odnosi się do 100 g całego roztworu, a nie 100 g samej wody.'
      - text: 'W całej butelce, niezależnie od jej wielkości, są zawsze dokładnie 3 g substancji.'
        feedback: 'Procent określa udział substancji w każdych 100 g roztworu – w większej butelce masa substancji jest proporcjonalnie większa.'
      - text: 'W 100 g roztworu jest 97 g nadtlenku wodoru i 3 g wody.'
        feedback: 'Procent wskazuje zawartość substancji rozpuszczonej (nadtlenku wodoru), a nie wody.'
  - question: 'Do 75 g wody wsypano 25 g cukru i dokładnie wymieszano. Jakie jest stężenie procentowe otrzymanego roztworu?'
    options:
      - text: '25%'
        correct: true
      - text: '33,3%'
        feedback: 'Dzielenie 25 g przez 75 g daje stosunek substancji do wody, a nie do całego roztworu! Najpierw dodaj masy: 25 g + 75 g = 100 g.'
      - text: '75%'
        feedback: '75% to udział procentowy wody w tym roztworze, natomiast stężenie procentowe dotyczy substancji rozpuszczonej (cukru).'
      - text: '20%'
        feedback: 'Sprawdź masę roztworu: 25 g + 75 g = 100 g. Skoro w 100 g roztworu jest 25 g cukru, to stężenie wynosi 25%.'
    explanation: |
      Najpierw obliczamy masę całego roztworu:

      $$
      m_r = 25\ \text{g} + 75\ \text{g} = 100\ \text{g}
      $$

      Następnie wyznaczamy stężenie procentowe:

      $$
      c_p = \frac{25\ \text{g}}{100\ \text{g}} \cdot 100\% = 25\%
      $$
  - question: 'Ile gramów soli kuchennej i ile gramów wody potrzeba do przygotowania 400 g roztworu o stężeniu 5%?'
    options:
      - text: '20 g soli i 380 g wody'
        correct: true
      - text: '20 g soli i 400 g wody'
        feedback: 'Jeśli dodasz 20 g soli do 400 g wody, otrzymasz 420 g roztworu o stężeniu mniejszym niż 5%.'
      - text: '5 g soli i 395 g wody'
        feedback: '5 g soli przypada na każde 100 g roztworu – tutaj przygotowujemy 400 g, czyli cztery razy więcej.'
      - text: '80 g soli i 320 g wody'
        feedback: '80 g w 400 g roztworu dałoby stężenie 20%, a nie 5%.'
    explanation: |
      Najpierw obliczamy masę potrzebnej soli:

      $$
      m_s = \frac{5\% \cdot 400\ \text{g}}{100\%} = 20\ \text{g}
      $$

      Następnie odejmujemy masę soli od masy całego roztworu, aby znaleźć masę wody:

      $$
      m_{\text{wody}} = 400\ \text{g} - 20\ \text{g} = 380\ \text{g}
      $$
  - question: 'Ktoś rozpuścił 10 g soli kuchennej w 100 g wody. Stężenie otrzymanego roztworu jest:'
    options:
      - text: 'mniejsze niż 10% (wynosi około 9,1%)'
        correct: true
      - text: 'dokładnie równe 10%'
        feedback: 'Masa roztworu to 10 g + 100 g = 110 g, więc dzielimy 10 g przez 110 g, a nie przez 100 g.'
      - text: 'większe niż 10% (wynosi około 11%)'
        feedback: 'Ponieważ mianownik (110 g) jest większy od 100 g, wynik jest mniejszy niż 10%.'
    explanation: |
      Najpierw obliczamy masę całego roztworu:

      $$
      m_r = 10\ \text{g} + 100\ \text{g} = 110\ \text{g}
      $$

      Następnie obliczamy stężenie procentowe:

      $$
      c_p = \frac{10\ \text{g}}{110\ \text{g}} \cdot 100\% \approx 9{,}1\%
      $$
  - question: 'W ilu gramach roztworu 20% znajduje się 40 g rozpuszczonej soli?'
    options:
      - text: 'w 200 g roztworu'
        correct: true
      - text: 'w 80 g roztworu'
        feedback: 'Sprawdź: 20% z 80 g to tylko 16 g soli, a my mamy aż 40 g soli.'
      - text: 'w 160 g roztworu'
        feedback: '160 g to masa samej wody w tym roztworze! Cały roztwór ma masę 160 g + 40 g = 200 g.'
      - text: 'w 800 g roztworu'
        feedback: 'Zastosuj wzór: masa roztworu to (40 g · 100%) / 20% = 200 g.'
    explanation: |
      Podstawiamy $m_s = 40\ \text{g}$ oraz $c_p = 20\%$ do wzoru na masę całego roztworu:

      $$
      m_r = \frac{40\ \text{g} \cdot 100\%}{20\%} = 200\ \text{g}
      $$
```

## Podsumowanie

- **Stężenie procentowe ($c_p$)** informuje, ile gramów czystej substancji rozpuszczonej znajduje się w **$100\ \text{g}$ całego roztworu**.
- Masa roztworu jest zawsze sumą mas jego składników: $m_r = m_s + m_{\text{rozp}}$.
- Podstawowy wzór brzmi $c_p = \frac{m_s}{m_r} \cdot 100\%$, skąd wyznaczamy także $m_s = \frac{c_p \cdot m_r}{100\%}$ oraz $m_r = \frac{m_s \cdot 100\%}{c_p}$.
- Najważniejsza pułapka: roztwór $20\%$ powstaje po zmieszaniu $20\ \text{g}$ substancji z **$80\ \text{g}$ wody** (razem $100\ \text{g}$), a nie ze $100\ \text{g}$ wody.
- Dla czystej wody w temperaturze pokojowej przyjmujemy gęstość $d = 1\ \text{g/cm}^3$, dzięki czemu $1\ \text{g}$ wody odpowiada objętości $1\ \text{cm}^3$.
