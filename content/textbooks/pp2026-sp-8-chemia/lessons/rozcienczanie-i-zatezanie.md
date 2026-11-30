---
title: "Rozcieńczanie i zatężanie roztworów – obliczenia krok po kroku"
requirements: ["4.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, jak trzy codzienne czynności – dolewanie wody, odparowanie wody i dosypanie substancji – zmieniają masę substancji, masę roztworu i stężenie procentowe,'
  - 'zastosujesz niezawodną tabelkę „przed / zmiana / po” do obliczania nowego stężenia roztworu po każdej z trzech operacji,'
  - 'obliczysz, ile wody trzeba dolać, aby rozcieńczyć roztwór do wybranego niższego stężenia,'
  - 'unikniesz klasycznego błędu przy dosypywaniu substancji, pamiętając o dodaniu jej masy także do masy roztworu.'
keywords: [rozcieńczanie, zatężanie, odparowanie wody, stężenie procentowe, bilans masy, zmiana stężenia]
---

## Zupa za słona, kompot za mało słodki

Każdy, kto choć raz gotował, zmieniał stężenie roztworu w kuchni – nawet bez używania wzorów chemicznych:

- Zupa wyszła za słona? **Dolewasz wody** – zmniejszasz stężenie soli (**rozcieńczasz**).
- Sos jest zbyt wodnisty? **Gotujesz go bez pokrywki**, aby część wody wyparowała – zwiększasz stężenie (**zatężasz przez odparowanie**).
- Kompot jest mało słodki? **Dosypujesz cukru** – również zwiększasz stężenie (**zatężasz przez dodanie substancji rozpuszczonej**).

W chemii wykonujemy dokładnie te same trzy operacje, tylko zamiast zgadywać „na smak”, potrafimy precyzyjnie wyliczyć nowe stężenie. I co najlepsze: nie potrzebujesz trzech osobnych, skomplikowanych wzorów! Wystarczy jedna bardzo prosta tabelka.

## Trzy operacje na roztworze – co się zmienia, a co nie?

```scene
model: chemia/stezenie-procentowe
title: 'Przed i po: dolewamy, odparowujemy, dosypujemy'
caption: 'Górny pasek to roztwór przed zmianą, dolny – po zmianie (ta sama skala). Dodane kawałki mają przerywaną obwódkę, odparowana woda zostaje jako pusty zarys.'
height: 440
params: { skala: 320, ukryj: true }
controls:
  - { id: dolej, label: Dolana woda, type: slider, min: 0, max: 300, step: 10, value: 0, unit: g }
  - { id: odparuj, label: Odparowana woda, type: slider, min: 0, max: 100, step: 10, value: 0, unit: g }
  - { id: dosyp, label: Dosypana substancja, type: slider, min: 0, max: 50, step: 5, value: 0, unit: g }
steps:
  - title: Roztwór na starcie
    text: 'W zlewce jest **200 g** roztworu soli o stężeniu $15\%$: kremowy klocek to 30 g soli, niebieski – 170 g wody.'
    state: { ms: 30, woda: 170, dolej: 0, odparuj: 0, dosyp: 0 }
  - title: Dolewamy 100 g wody
    text: 'Dolny pasek wydłużył się o niebieski kawałek. Kremowy klocek ani drgnął: soli jest nadal **30 g**. Masa roztworu wzrosła do 300 g, więc $c_p = 30 : 300 \cdot 100\% = 10\%$.'
    state: { ms: 30, woda: 170, dolej: 100, odparuj: 0, dosyp: 0 }
  - title: Odparowujemy 50 g wody
    text: 'Inny roztwór: 250 g o stężeniu $8\%$, czyli 20 g soli. Para unosi tylko wodę – po 50 g zostaje pusty zarys. Soli jest tyle samo, roztworu mniej (200 g), więc stężenie rośnie do $10\%$.'
    state: { ms: 20, woda: 230, dolej: 0, odparuj: 50, dosyp: 0 }
  - title: Dosypujemy 20 g cukru
    text: 'Start: 180 g roztworu $10\%$ (18 g cukru). Nowy kremowy kawałek wydłuża **i** klocek substancji, **i** cały pasek: $m_s = 38\ \text{g}$, $m_r = 200\ \text{g}$, $c_p = 19\%$. Dosypana substancja liczy się w obu miejscach!'
    state: { ms: 18, woda: 162, dolej: 0, odparuj: 0, dosyp: 20 }
  - title: Ile wody dolać?
    text: 'Mamy 100 g roztworu $20\%$ i chcemy $5\%$, czyli cztery razy mniej. Kremowy klocek (20 g soli) się nie zmieni, więc cały pasek musi być cztery razy dłuższy: 400 g. Dolewamy $400 - 100 = 300\ \text{g}$ wody.'
    state: { ms: 20, woda: 80, dolej: 300, odparuj: 0, dosyp: 0, skala: 400 }
  - title: Twoja kolej
    text: 'Znowu 200 g roztworu $15\%$. Wybierz jedną operację suwakiem, policz nowe stężenie w tabelce „przed / zmiana / po” i dopiero wtedy kliknij **Pokaż wynik**.'
    state: { ms: 30, woda: 170, dolej: 0, odparuj: 0, dosyp: 0, wynik: false }
parts:
  - id: klocki
    name: Stan „przed”
    text: 'Roztwór przed zmianą: kremowy klocek to $m_{s1}$, cały pasek to $m_{r1}$.'
  - id: klocki-po
    name: Stan „po”
    text: 'Roztwór po zmianie. Przerywana obwódka w kolorze akcentu oznacza to, co dodano; pusty niebieski zarys – wodę, która odparowała.'
  - id: odczyty
    name: Masy po zmianie
    text: 'Masy w roztworze po operacji i nowe stężenie liczone zwykłym wzorem $c_{p2} = \frac{m_{s2}}{m_{r2}} \cdot 100\%$.'
  - id: waga
    name: Waga
    text: 'Pokazuje masę roztworu po zmianie. Rośnie przy dolewaniu wody i dosypywaniu substancji, maleje przy odparowaniu.'
  - id: naczynie
    name: Zlewka
    text: 'Poziom cieczy zmienia się razem z masą roztworu. Kremowe kropki (umowne drobiny substancji) znikają z naczynia tylko wtedy, gdy odlejemy część roztworu – nigdy przy dolewaniu ani odparowaniu wody.'
```

Kluczem do stuprocentowej skuteczności w obliczeniach jest odpowiedź na dwa pytania po każdej czynności: **czy zmieniła się masa substancji ($m_s$)?** oraz **czy zmieniła się masa całego roztworu ($m_r$)?**

| Operacja na roztworze | Zmiana masy substancji ($m_s$) | Zmiana masy roztworu ($m_r$) | Skutek dla stężenia ($c_p$) |
| :--- | :--- | :--- | :--- |
| **1. Dolewanie wody** (rozcieńczanie) | **bez zmian** ($m_{s2} = m_{s1}$) | **rośnie** ($m_{r2} = m_{r1} + m_{\text{wody}}$) | **maleje** |
| **2. Odparowanie wody** (zatężanie) | **bez zmian** ($m_{s2} = m_{s1}$) | **maleje** ($m_{r2} = m_{r1} - m_{\text{odp}}$) | **rośnie** |
| **3. Dosypanie substancji** (zatężanie) | **rośnie** ($m_{s2} = m_{s1} + m_{\text{dod}}$) | **rośnie** ($m_{r2} = m_{r1} + m_{\text{dod}}$) | **rośnie** |

```callout
kind: uwaga
title: 'Pułapka numer jeden: dosypanie substancji zmienia OBIE masy!'
text: 'Gdy dosypujesz do roztworu $20\ \text{g}$ cukru, masa cukru ($m_s$) rośnie o $20\ \text{g}$, ale **cała szklanka też staje się cięższa o $20\ \text{g}$**! Dlatego dodaną masę substancji musisz doliczyć zarówno w liczniku ($m_{s2} = m_{s1} + m_{\text{dod}}$), jak i w mianowniku ($m_{r2} = m_{r1} + m_{\text{dod}}$).'
```

```callout
kind: ciekawostka
title: 'Dlaczego sól i cukier nie parują razem z wodą?'
text: 'Podczas łagodnego ogrzewania wodnego roztworu soli kuchennej lub cukru do powietrza ulatują wyłącznie cząsteczki wody (substancji lotnej). Cząsteczki cukru oraz jony soli są ze sobą zbyt mocno powiązane, aby przejść w parę w $100^\circ\text{C}$ – zostają w naczyniu. Dlatego przy odparowaniu wody z roztworu soli masa substancji rozpuszczonej $m_s$ pozostaje dokładnie stała.'
```

## Niezawodna metoda: tabelka „przed / zmiana / po”

Zamiast zgadywać wzór, rozpisuj każde zadanie w trzech krótkich krokach.

```steps
title: Jak rozwiązać każde zadanie z rozcieńczania i zatężania?
steps:
  - icon: '1'
    title: 'Stan PRZED – policz, ile masz substancji na starcie'
    text: 'Z początkowej masy roztworu $m_{r1}$ i początkowego stężenia $c_{p1}$ oblicz początkową masę substancji: $m_{s1} = \frac{c_{p1} \cdot m_{r1}}{100\%}$.'
  - icon: '2'
    title: 'ZMIANA – wpisz, co dodano lub odparowano'
    text: 'Jeśli dolano wody: $m_s$ bez zmian ($+0$), do $m_r$ dodaj masę wody. Jeśli odparowano wodę: $m_s$ bez zmian ($+0$), od $m_r$ odejmij masę wody. Jeśli dosypano substancji: dodaj ją do **obu** – do $m_s$ oraz do $m_r$!'
  - icon: '3'
    title: 'Stan PO – podstaw nowe masy do zwykłego wzoru'
    text: 'Mając $m_{s2}$ i $m_{r2}$, oblicz końcowe stężenie: $c_{p2} = \frac{m_{s2}}{m_{r2}} \cdot 100\%$. Na koniec sprawdź logicznie: przy rozcieńczaniu wynik musi być mniejszy od $c_{p1}$, a przy zatężaniu większy!'
done: 'Ta jedna metoda działa zawsze i chroni przed pomyłkami.'
```

## Trzy pełne przykłady krok po kroku

### Przykład 1: Rozcieńczanie (dolewanie wody)

**Treść:** Do $200\ \text{g}$ roztworu soli o stężeniu $15\%$ dolano $100\ \text{g}$ wody i wymieszano. Oblicz stężenie procentowe otrzymanego roztworu.

```derivation
title: 'Przykład 1 – Rozcieńczanie przez dolanie 100 g wody'
steps:
  - label: 'Krok 1 – Początkowa masa soli (stan PRZED)'
    eq: 'm_{s1} = \frac{15\% \cdot 200\ \text{g}}{100\%} = 30\ \text{g}'
    op: 'Uwzględniamy dolanie $100\ \text{g}$ czystej wody (ZMIANA)'
    why: 'Czysta woda nie wnosi żadnej nowej soli, więc masa soli $m_s$ zostaje bez zmian, a rośnie wyłącznie masa całego roztworu $m_r$.'
  - label: 'Krok 2 – Nowe masy po rozcieńczeniu (stan PO)'
    eq: '\begin{aligned} m_{s2} &= 30\ \text{g} \\ m_{r2} &= 200\ \text{g} + 100\ \text{g} = 300\ \text{g} \end{aligned}'
    op: 'Zapisujemy wzór na nowe stężenie procentowe'
    why: 'Mamy już obie masy końcowe, więc podstawiamy je do zwykłego wzoru na stężenie procentowe.'
  - label: 'Krok 3 – Obliczenie nowego stężenia'
    eq: 'c_{p2} = \frac{m_{s2}}{m_{r2}} \cdot 100\%'
    op: 'Podstawiamy $m_{s2} = 30\ \text{g}$ oraz $m_{r2} = 300\ \text{g}$'
    why: 'Dzielimy niezmienioną masę soli przez nową, większą masę całego roztworu.'
  - eq: 'c_{p2} = \frac{30\ \text{g}}{300\ \text{g}} \cdot 100\%'
    op: 'Skracamy gramy i ułamek $\frac{30}{300} = \frac{1}{10}$'
    why: 'Jedna dziesiąta ze $100\%$ daje $10\%$ – stężenie spadło, bo roztwór został rozcieńczony.'
  - eq: 'c_{p2} = 10\%'
result: 'Po rozcieńczeniu stężenie spadło z $15\%$ do **$10\%$**.'
```

Zobacz te same liczby w skróconej tabelce „przed / zmiana / po”:

| Etap | Masa substancji ($m_s$) | Masa roztworu ($m_r$) | Stężenie ($c_p$) |
| :--- | :---: | :---: | :---: |
| **Przed** | $30\ \text{g}$ | $200\ \text{g}$ | $15\%$ |
| **Zmiana** (dolanie $100\ \text{g}$ wody) | $+0\ \text{g}$ | $+100\ \text{g}$ | spada |
| **Po** | $30\ \text{g}$ | $300\ \text{g}$ | **$10\%$** |

### Przykład 2: Zatężanie przez odparowanie wody

**Treść:** Z $250\ \text{g}$ roztworu soli kuchennej o stężeniu $8\%$ odparowano $50\ \text{g}$ wody. Oblicz stężenie otrzymanego roztworu.

```derivation
title: 'Przykład 2 – Zatężanie przez odparowanie 50 g wody'
steps:
  - label: 'Krok 1 – Początkowa masa soli (stan PRZED)'
    eq: 'm_{s1} = \frac{8\% \cdot 250\ \text{g}}{100\%} = 20\ \text{g}'
    op: 'Uwzględniamy odparowanie $50\ \text{g}$ wody (ZMIANA)'
    why: 'Sól nie paruje razem z wodą, więc $m_s$ pozostaje bez zmian, a od masy całego roztworu odejmujemy $50\ \text{g}$.'
  - label: 'Krok 2 – Nowe masy po odparowaniu (stan PO)'
    eq: '\begin{aligned} m_{s2} &= 20\ \text{g} \\ m_{r2} &= 250\ \text{g} - 50\ \text{g} = 200\ \text{g} \end{aligned}'
    op: 'Podstawiamy nowe masy do wzoru na stężenie procentowe'
    why: 'Ta sama masa soli jest teraz w mniejszej masie roztworu, więc wynik powinien być większy niż początkowe $8\%$.'
  - label: 'Krok 3 – Obliczenie nowego stężenia'
    eq: 'c_{p2} = \frac{20\ \text{g}}{200\ \text{g}} \cdot 100\%'
    op: 'Skracamy gramy i obliczamy wartość ułamka ($\frac{20}{200} = \frac{1}{10}$)'
    why: 'Jedna dziesiąta ze $100\%$ daje dokładnie $10\%$.'
  - eq: 'c_{p2} = 10\%'
result: 'Po odparowaniu wody stężenie wzrosło z $8\%$ do **$10\%$**.'
```

Zestawienie w tabelce „przed / zmiana / po”:

| Etap | Masa substancji ($m_s$) | Masa roztworu ($m_r$) | Stężenie ($c_p$) |
| :--- | :---: | :---: | :---: |
| **Przed** | $20\ \text{g}$ | $250\ \text{g}$ | $8\%$ |
| **Zmiana** (odparowanie $50\ \text{g}$ wody) | $+0\ \text{g}$ | $-50\ \text{g}$ | rośnie |
| **Po** | $20\ \text{g}$ | $200\ \text{g}$ | **$10\%$** |

### Przykład 3: Zatężanie przez dosypanie substancji

**Treść:** Do $180\ \text{g}$ roztworu cukru o stężeniu $10\%$ dosypano $20\ \text{g}$ cukru i całkowicie go rozpuszczono. Jakie jest stężenie otrzymanego roztworu?

```derivation
title: 'Przykład 3 – Zatężanie przez dosypanie 20 g cukru'
steps:
  - label: 'Krok 1 – Początkowa masa cukru (stan PRZED)'
    eq: 'm_{s1} = \frac{10\% \cdot 180\ \text{g}}{100\%} = 18\ \text{g}'
    op: 'Uwzględniamy dosypanie $20\ \text{g}$ cukru do obu mas (ZMIANA)'
    why: 'Dosypany cukier zwiększa i masę samej substancji (licznik), i masę całego roztworu w zlewce (mianownik)!'
  - label: 'Krok 2 – Nowe masy po dosypaniu cukru (stan PO)'
    eq: '\begin{aligned} m_{s2} &= 18\ \text{g} + 20\ \text{g} = 38\ \text{g} \\ m_{r2} &= 180\ \text{g} + 20\ \text{g} = 200\ \text{g} \end{aligned}'
    op: 'Podstawiamy obie nowe masy do wzoru na stężenie procentowe'
    why: 'Pamiętamy, że w mianowniku stoi już nowa masa roztworu ($200\ \text{g}$), a nie początkowe $180\ \text{g}$.'
  - label: 'Krok 3 – Obliczenie nowego stężenia'
    eq: 'c_{p2} = \frac{38\ \text{g}}{200\ \text{g}} \cdot 100\%'
    op: 'Skracamy $\frac{100}{200} = \frac{1}{2}$ i dzielimy $38$ przez $2$'
    why: 'Dzielenie przez $2$ daje od razu wynik procentowy.'
  - eq: 'c_{p2} = 19\%'
result: 'Otrzymany roztwór cukru ma stężenie **$19\%$**.'
```

Zestawienie w tabelce „przed / zmiana / po”:

| Etap | Masa substancji ($m_s$) | Masa roztworu ($m_r$) | Stężenie ($c_p$) |
| :--- | :---: | :---: | :---: |
| **Przed** | $18\ \text{g}$ | $180\ \text{g}$ | $10\%$ |
| **Zmiana** (dosypanie $20\ \text{g}$ cukru) | **$+20\ \text{g}$** | **$+20\ \text{g}$** | rośnie |
| **Po** | $38\ \text{g}$ | $200\ \text{g}$ | **$19\%$** |

## Zadanie odwrotne: ile wody trzeba dolać?

W laboratorium i w domu bardzo często stoimy przed pytaniem w drugą stronę: mamy roztwór zbyt stężony i chcemy dokładnie wiedzieć, **ile wody dolać**, aby osiągnąć niższe stężenie.

```derivation
title: 'Przykład 4 – Ile wody dolać do 100 g roztworu 20%, aby uzyskać 5%?'
intro: 'Mamy $100\ \text{g}$ roztworu soli o stężeniu $20\%$. Obliczamy, ile gramów wody trzeba dolać, aby otrzymać roztwór o stężeniu $5\%$.'
steps:
  - label: 'Krok 1 – Stała masa substancji ($m_s$)'
    eq: 'm_s = \frac{20\% \cdot 100\ \text{g}}{100\%} = 20\ \text{g}'
    note: 'Ponieważ dolewamy wyłącznie czystą wodę, w końcowym roztworze nadal będzie dokładnie $20\ \text{g}$ soli.'
    op: 'Zapisujemy wzór na nową masę całego roztworu ($m_{r2}$)'
    why: 'Te $20\ \text{g}$ soli ma teraz stanowić $5\%$ całego końcowego roztworu, więc wyznaczamy masę całości.'
  - label: 'Krok 2 – Nowa masa całego roztworu ($m_{r2}$)'
    eq: 'm_{r2} = \frac{m_s \cdot 100\%}{c_{p2}}'
    op: 'Podstawiamy $m_s = 20\ \text{g}$ oraz $c_{p2} = 5\%$'
    why: 'Szukamy masy roztworu, w którym $20\ \text{g}$ soli stanowi dokładnie $5\%$.'
  - eq: 'm_{r2} = \frac{20\ \text{g} \cdot 100\%}{5\%}'
    op: 'Skracamy procenty i obliczamy wynik ($20 : 5 = 4$, a $4 \cdot 100 = 400$)'
    why: 'Stężenie spada czterokrotnie, więc masa całego roztworu musi wzrosnąć czterokrotnie.'
  - eq: 'm_{r2} = 400\ \text{g}'
    op: 'Odejmujemy początkową masę roztworu ($m_{r1} = 100\ \text{g}$)'
    why: 'W zlewce już mamy $100\ \text{g}$ roztworu – brakująca część to właśnie czysta woda do dolania.'
  - label: 'Krok 3 – Masa dolanej wody'
    eq: 'm_{\text{wody}} = m_{r2} - m_{r1}'
    op: 'Podstawiamy $m_{r2} = 400\ \text{g}$ i $m_{r1} = 100\ \text{g}$'
    why: 'Różnica daje dokładną masę (i objętość) wody potrzebnej do rozcieńczenia.'
  - eq: 'm_{\text{wody}} = 400\ \text{g} - 100\ \text{g} = 300\ \text{g}'
result: 'Należy dolać **$300\ \text{g}$ wody** (czyli $300\ \text{cm}^3$).'
```

```callout
kind: wskazowka
title: 'Sprytna kontrola w pamięci przy rozcieńczaniu'
text: 'Jeśli chcesz zmniejszyć stężenie **cztery razy** (z $20\%$ na $5\%$), masa całego roztworu musi wzrosnąć **cztery razy** (ze $100\ \text{g}$ na $400\ \text{g}$). Skoro $100\ \text{g}$ już masz w zlewce, brakuje dokładnie $400\ \text{g} - 100\ \text{g} = 300\ \text{g}$ wody!'
```

## Poćwicz samodzielnie

```match
title: Połącz czynność wykonaną na roztworze ze zmianą wielkości w tabelce
pairs:
  - { left: 'Dolano $50\ \text{g}$ czystej wody', right: '$m_s$ bez zmian, $m_r$ rośnie o $50\ \text{g}$, stężenie spada' }
  - { left: 'Odparowano $50\ \text{g}$ wody', right: '$m_s$ bez zmian, $m_r$ maleje o $50\ \text{g}$, stężenie rośnie' }
  - { left: 'Dosypano $50\ \text{g}$ cukru i rozpuszczono', right: '$m_s$ rośnie o $50\ \text{g}$, $m_r$ rośnie o $50\ \text{g}$, stężenie rośnie' }
  - { left: 'Odlano połowę jednorodnego roztworu', right: '$m_s$ maleje $2$ razy, $m_r$ maleje $2$ razy, stężenie bez zmian' }
```

```reveal
title: 'Zadanie 1 – dosypujemy sól do roztworu'
prompt: 'Do $180\ \text{g}$ wodnego roztworu soli o stężeniu $5\%$ dosypano $20\ \text{g}$ soli kuchennej i dokładnie wymieszano aż do całkowitego rozpuszczenia. Oblicz stężenie procentowe powstałego roztworu.'
hint: 'Oblicz początkową masę soli w $180\ \text{g}$ roztworu $5\%$, a potem dodaj $20\ \text{g}$ zarówno do masy soli, jak i do masy roztworu!'
steps:
  - label: 'Krok 1 – Początkowa masa soli (stan PRZED)'
    eq: 'm_{s1} = \frac{5\% \cdot 180\ \text{g}}{100\%} = 9\ \text{g}'
    op: 'Dodajemy $20\ \text{g}$ dosypanej soli do obu mas (ZMIANA)'
    why: 'Dosypanie soli zwiększa i masę samej substancji rozpuszczonej ($m_s$), i masę całego roztworu ($m_r$).'
  - label: 'Krok 2 – Nowe masy po dosypaniu soli (stan PO)'
    eq: '\begin{aligned} m_{s2} &= 9\ \text{g} + 20\ \text{g} = 29\ \text{g} \\ m_{r2} &= 180\ \text{g} + 20\ \text{g} = 200\ \text{g} \end{aligned}'
    op: 'Podstawiamy nowe masy do wzoru na stężenie procentowe'
    why: 'Mamy już obie końcowe masy, więc dzielimy masę soli przez masę całego roztworu i mnożymy przez $100\%$.'
  - label: 'Krok 3 – Nowe stężenie procentowe'
    eq: 'c_{p2} = \frac{29\ \text{g}}{200\ \text{g}} \cdot 100\% = 14{,}5\%'
result: 'Nowe stężenie roztworu wynosi **$14{,}5\%$**.'
```

```reveal
title: 'Zadanie 2 – odparowanie wody w parownicy'
prompt: 'Z $300\ \text{g}$ roztworu cukru o stężeniu $12\%$ odparowano $60\ \text{g}$ wody. Oblicz stężenie procentowe otrzymanego roztworu.'
hint: 'Masa cukru nie zmienia się podczas parowania wody! Zmniejsza się wyłącznie masa całego roztworu.'
steps:
  - label: 'Krok 1 – Stała masa cukru (stan PRZED)'
    eq: 'm_s = \frac{12\% \cdot 300\ \text{g}}{100\%} = 36\ \text{g}'
    op: 'Odejmujemy $60\ \text{g}$ odparowanej wody od masy roztworu'
    why: 'Cukier nie paruje – ubywa wyłącznie woda, więc masa roztworu maleje, a masa cukru pozostaje równa $36\ \text{g}$.'
  - label: 'Krok 2 – Nowa masa roztworu (stan PO)'
    eq: 'm_{r2} = 300\ \text{g} - 60\ \text{g} = 240\ \text{g}'
    op: 'Obliczamy nowe stężenie ze wzoru $c_{p2} = \frac{m_s}{m_{r2}} \cdot 100\%$'
    why: 'Roztwór został zatężony, więc spodziewamy się wyniku wyższego niż początkowe $12\%$.'
  - label: 'Krok 3 – Nowe stężenie procentowe'
    eq: 'c_{p2} = \frac{36\ \text{g}}{240\ \text{g}} \cdot 100\% = 15\%'
result: 'Stężenie roztworu wzrosło do **$15\%$**.'
```

```reveal
title: 'Zadanie 3 – marynata z octu (ile wody dolać?)'
prompt: 'W kuchni stoi $80\ \text{g}$ octu spirytusowego o stężeniu $10\%$. Ile gramów (i ile $\text{cm}^3$) wody należy dolać, aby otrzymać łagodniejszy roztwór octu o stężeniu $4\%$?'
hint: 'Najpierw policz masę czystego kwasu octowego w $80\ \text{g}$ octu $10\%$, następnie znajdź masę nowego roztworu $4\%$, a na koniec odejmij początkowe $80\ \text{g}$.'
steps:
  - label: 'Krok 1 – Stała masa czystego kwasu octowego'
    eq: 'm_s = \frac{10\% \cdot 80\ \text{g}}{100\%} = 8\ \text{g}'
    op: 'Wyznaczamy masę końcowego roztworu $4\%$'
    why: 'Dolewamy tylko czystą wodę, więc te $8\ \text{g}$ kwasu octowego ma stanowić $4\%$ całego nowego roztworu.'
  - label: 'Krok 2 – Masa końcowego roztworu $4\%$'
    eq: 'm_{r2} = \frac{8\ \text{g} \cdot 100\%}{4\%} = 200\ \text{g}'
    op: 'Odejmujemy początkową masę octu ($80\ \text{g}$)'
    why: 'Różnica między końcową a początkową masą roztworu to dokładnie masa wody, którą trzeba dolać.'
  - label: 'Krok 3 – Masa i objętość dolanej wody'
    eq: 'm_{\text{wody}} = 200\ \text{g} - 80\ \text{g} = 120\ \text{g}'
    note: 'Przy gęstości wody $d = 1\ \text{g/cm}^3$ masa $120\ \text{g}$ odpowiada objętości $120\ \text{cm}^3$.'
result: 'Należy dolać **$120\ \text{g}$ ($120\ \text{cm}^3$) wody**.'
```

## Sprawdź się

```quiz
title: Sprawdź się – rozcieńczanie i zatężanie
questions:
  - question: 'Do 100 g roztworu soli o stężeniu 10% dolano 100 g czystej wody. Jakie jest stężenie nowego roztworu?'
    options:
      - text: '5%'
        correct: true
      - text: '10%'
        feedback: 'Dolanie wody zawsze obniża stężenie roztworu!'
      - text: '20%'
        feedback: 'Dolanie wody rozcieńcza roztwór, a nie go zatęża.'
      - text: '2,5%'
        feedback: 'Masa roztworu wzrosła dwa razy (ze 100 g do 200 g), więc stężenie zmalało dokładnie dwa razy (z 10% do 5%).'
  - question: 'Z 200 g roztworu o stężeniu 5% odparowano 100 g wody. Które zdanie jest prawdziwe?'
    options:
      - text: 'Masa substancji pozostała równa 10 g, a stężenie wzrosło do 10%.'
        correct: true
      - text: 'Masa substancji spadła do 5 g, więc stężenie nie zmieniło się.'
        feedback: 'Podczas odparowywania wody substancja stała nie znika z naczynia – w zlewce nadal jest 10 g substancji.'
      - text: 'Masa substancji wzrosła do 20 g, a stężenie do 20%.'
        feedback: 'Odparowanie wody nie tworzy dodatkowej substancji rozpuszczonej; zmniejsza jedynie masę roztworu.'
  - question: 'Do 80 g roztworu cukru o stężeniu 25% dosypano 20 g cukru i całkowicie rozpuszczono. Jakie jest końcowe stężenie?'
    options:
      - text: '40%'
        correct: true
      - text: '50%'
        feedback: 'Uwaga na pułapkę! Po dosypaniu 20 g cukru wzrosła nie tylko masa cukru (z 20 g do 40 g), ale także masa roztworu (z 80 g do 100 g).'
      - text: '45%'
        feedback: 'Procentów z dosypanego cukru nie dodajemy bezpośrednio do 25%. Policz osobno nową masę cukru (20 g + 20 g = 40 g) i nową masę roztworu (80 g + 20 g = 100 g).'
      - text: '25%'
        feedback: 'Dosypanie substancji rozpuszczonej zawsze zwiększa stężenie roztworu.'
  - question: 'Z dzbanka zawierającego 500 g roztworu cukru o stężeniu 8% odlano do kubka 200 g tego roztworu. Jakie jest stężenie roztworu w kubku?'
    options:
      - text: 'Nadal 8%, ponieważ roztwór jest mieszaniną jednorodną.'
        correct: true
      - text: '3,2%, ponieważ odlano mniejszą porcję.'
        feedback: 'Przelewanie jednorodnego roztworu nie zmienia jego stężenia – w każdych 100 g nadal jest tyle samo gramów cukru.'
      - text: '20%, ponieważ w kubku jest mniej wody.'
        feedback: 'Wraz z mniejszą ilością wody odlano proporcjonalnie mniejszą ilość cukru, więc stosunek $m_s$ do $m_r$ się nie zmienił.'
  - question: 'Co należy zrobić, aby z 50 g roztworu o stężeniu 12% otrzymać roztwór o stężeniu 6%?'
    options:
      - text: 'Dolać 50 g czystej wody.'
        correct: true
      - text: 'Dolać 100 g czystej wody.'
        feedback: 'Po dolaniu 100 g wody masa roztworu wyniesie 150 g (trzy razy więcej), więc stężenie spadnie trzy razy – do 4%.'
      - text: 'Odparować 25 g wody.'
        feedback: 'Odparowanie wody zatęża roztwór (stężenie wzrosłoby do 24%), a my chcemy je zmniejszyć.'
      - text: 'Dosypać 6 g substancji.'
        feedback: 'Dosypanie substancji zwiększa stężenie zamiast je zmniejszać.'
```

## Podsumowanie

- Stężenie roztworu możemy zmniejszyć przez **rozcieńczanie** (dolewanie wody) albo zwiększyć przez **zatężanie** (odparowanie wody lub dosypanie substancji rozpuszczonej).
- Przy **dolewaniu** i **odparowywaniu wody** masa substancji rozpuszczonej ($m_s$) nie zmienia się, zmienia się wyłącznie masa roztworu ($m_r$).
- Przy **dosypywaniu substancji rozpuszczonej** rosną jednocześnie **obie** masy: $m_{s2} = m_{s1} + m_{\text{dod}}$ oraz $m_{r2} = m_{r1} + m_{\text{dod}}$.
- Tabelka **przed / zmiana / po** porządkuje każde zadanie i chroni przed pomyłkami w liczniku lub mianowniku.
- Aby wyznaczyć masę wody potrzebnej do rozcieńczenia, oblicz najpierw stałą masę substancji $m_s$, wyznacz z niej końcową masę roztworu $m_{r2}$ i odejmij masę początkową $m_{r1}$.
