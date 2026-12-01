---
title: "Obwody szeregowe i równoległe, pomiary napięcia i prądu"
requirements: ["VII.1", "VII.3", "VII.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz intuicyjnie sens fizyczny napięcia elektrycznego, natężenia prądu oraz oporu elektrycznego,'
  - 'porównasz budowę i właściwości połączenia szeregowego oraz równoległego odbiorników w obwodzie prądu stałego,'
  - 'wskażesz i uzasadnisz prawidłowy sposób włączania amperomierza oraz woltomierza do obwodu,'
  - 'wyjaśnisz, dlaczego nieprawidłowe podłączenie mierników prowadzi do błędnego pomiaru albo zwarcia.'
keywords: [obwód elektryczny, napięcie elektryczne, natężenie prądu, opór elektryczny, połączenie szeregowe, połączenie równoległe, amperomierz, woltomierz, zwarcie]
---

## Zagadka przepalonej żarówki

W starych kompletach lampek choinkowych wystarczyło, że przepaliła się jedna maleńka żaróweczka – i natychmiast gasł cały łańcuch. Żeby znaleźć uszkodzony element, trzeba było sprawdzać kilkadziesiąt lampek jedna po drugiej.

Tymczasem w mieszkaniu sprawa wygląda zupełnie inaczej. Kiedy przepali się żarówka w kuchni, światło w pokoju, lodówka i komputer działają dalej bez najmniejszej przerwy. Skąd ta różnica, skoro w obu przypadkach przez urządzenia płynie prąd elektryczny? Odpowiedź kryje się w sposobie połączenia elementów w obwodzie. Zanim go porównamy, uporządkujmy trzy podstawowe wielkości, które opisują każdy obwód prądu stałego.

## Trzy wielkości w obwodzie: napięcie U, natężenie I oraz opór R

Prąd elektryczny w metalowym przewodzie to uporządkowany ruch elektronów swobodnych, wprawionych w ruch przez pole elektryczne wytworzone przez źródło (na przykład baterię albo zasilacz). Aby precyzyjnie opisać to, co dzieje się w obwodzie, używamy trzech wielkości fizycznych.

Wyobraź sobie zamknięty obieg wody z pompą i rurami. Pompa wytwarza różnicę ciśnień, która popycha wodę w rurze. Przez rurę przepływa strumień wody – tym mniejszy, im węższe lub bardziej zatkane jest przewężenie po drodze. Podobnie działa prosty obwód prądu stałego:

| Wielkość fizyczna | Symbol | Jednostka | Intuicyjne znaczenie | Przykłady z codzienności |
| --- | --- | --- | --- | --- |
| **Napięcie elektryczne** | $U$ | wolt ($\text{V}$) | Jak mocno pole elektryczne „pcha” ładunki między dwoma punktami (ile energii przypada na $1\ \text{C}$ ładunku) | bateria AA: $1{,}5\ \text{V}$; port USB: $5\ \text{V}$; akumulator samochodowy: $12\ \text{V}$ |
| **Natężenie prądu** | $I$ | amper ($\text{A}$) | Ile ładunku elektrycznego przepływa przez przekrój przewodu w ciągu jednej sekundy ($I = \frac{q}{t}$) | dioda LED: ok. $0{,}02\ \text{A}$; ładowarka telefonu: $2\text{–}3\ \text{A}$; czajnik: ok. $10\ \text{A}$ |
| **Opór elektryczny** | $R$ | om ($\Omega$) | Jak bardzo dany element utrudnia przepływ prądu ($R = \frac{U}{I}$) | miedziany przewód: poniżej $0{,}1\ \Omega$; grzałka czajnika: ok. $24\ \Omega$ |

Zobacz te trzy wielkości w najprostszym obwodzie: baterii z jedną żarówką.

```scene
model: fizyka/laboratorium-obwodow
title: Napięcie, natężenie i opór w jednym obwodzie
caption: 'Niebieskie kropki to elektrony: płyną od bieguna „−” przez żarówkę do bieguna „+”, tym szybciej, im większe natężenie prądu. Tempo kropek jest umowne – w prawdziwym przewodzie elektrony przesuwają się o ułamek milimetra na sekundę. Model: przewody i źródło bez oporu.'
height: 440
params: { uklad: jedna }
controls:
  - { id: napiecie, label: Napięcie źródła U, type: slider, min: 3, max: 12, step: 0.5, value: 4.5, unit: V }
  - { id: opor1, label: Opór żarówki R, type: slider, min: 5, max: 30, step: 1, value: 15, unit: Ω }
  - { id: ruch, label: Ruch elektronów, type: toggle, value: true }
steps:
  - title: Obwód zamknięty
    text: 'Bateria, przewody i żarówka tworzą zamkniętą pętlę. Niebieskie kropki to **elektrony**. Krążą w kółko: wychodzą z bieguna „−”, przechodzą przez żarówkę i wracają do bieguna „+”. Nigdzie się nie gromadzą i nigdzie nie znikają.'
    state: { napiecie: 4.5, opor1: 15 }
  - title: Trzy wielkości, jeden rachunek
    text: 'Źródło ma napięcie $U = 4{,}5\ \text{V}$, a żarówka opór $R = 15\ \Omega$. Stąd natężenie prądu: $I = \frac{U}{R} = 0{,}3\ \text{A}$. Te trzy liczby znajdziesz w tabeli pod schematem.'
    state: { napiecie: 4.5, opor1: 15 }
  - title: Większe napięcie
    text: 'Napięcie rośnie do $9\ \text{V}$, czyli źródło „pcha” ładunki dwa razy mocniej. Prąd też rośnie dwa razy, do $0{,}6\ \text{A}$: kropki przyspieszają, a żarówka świeci jaśniej.'
    state: { napiecie: 9, opor1: 15 }
  - title: Większy opór
    text: 'To samo napięcie $9\ \text{V}$, ale żarówka o oporze $30\ \Omega$. Większy opór bardziej utrudnia przepływ: prąd spada z powrotem do $0{,}3\ \text{A}$, kropki zwalniają.'
    state: { napiecie: 9, opor1: 30 }
  - title: Twoja kolej
    text: 'Ustaw suwakami taki obwód, żeby popłynął prąd $0{,}5\ \text{A}$. Dobrych odpowiedzi jest wiele (na przykład $6\ \text{V}$ i $12\ \Omega$) – znajdź co najmniej dwie inne.'
    state: { napiecie: 4.5, opor1: 15 }
parts:
  - id: bateria
    name: Źródło napięcia
    text: 'Bateria wytwarza **napięcie** $U$ między biegunami: „−” (niebieski) i „+” (różowy). Napięcie mówi, ile energii dostaje każdy kulomb ładunku na drogę przez obwód.'
  - id: zarowka-1
    name: Żarówka
    text: 'Odbiornik o **oporze** $R$. Cienki żarnik utrudnia przepływ elektronów i rozgrzewa się do białości. Im większa moc $U \cdot I$, tym jaśniej świeci.'
  - id: przewody
    name: Przewody
    text: 'Łączą elementy w zamkniętą pętlę. W modelu nie mają oporu. Gdy pętla jest przerwana w jednym miejscu, prąd przestaje płynąć w całym obwodzie.'
  - id: ladunki
    name: Elektrony
    text: 'Niebieskie kropki. Suną od bieguna „−” do bieguna „+”; umowny kierunek prądu, rysowany na schematach strzałką, jest przeciwny. Tempo kropek jest proporcjonalne do **natężenia prądu** $I$.'
  - id: bilans
    name: Rachunek
    text: 'Natężenie prądu policzone z napięcia i oporu: $I = \frac{U}{R}$. Scena liczy je na bieżąco dla ustawień suwaków.'
  - id: tabela
    name: Tabela wielkości
    text: 'Opór, napięcie i prąd żarówki oraz sprawdzenie w drugą stronę: $R = \frac{U}{I}$.'
```

```callout
kind: definicja
title: Związek między napięciem, natężeniem i oporem
text: '**Opór elektryczny** odbiornika definiujemy jako iloraz napięcia na jego końcach i natężenia prądu, który przez niego płynie: $R = \frac{U}{I}$. Zależność tę można łatwo przekształcić do postaci $I = \frac{U}{R}$: przy stałym napięciu im mniejszy jest opór odbiornika, tym większe natężenie prądu przez niego płynie.'
```

Zobacz, jak prosto działa to w praktyce:

```derivation
title: 'Przykład – opór świecącej żaróweczki'
intro: 'Dane: żaróweczka zasilana z baterii o napięciu $U = 4{,}5\ \text{V}$ pobiera prąd o natężeniu $I = 0{,}3\ \text{A}$. Szukane: opór elektryczny $R$.'
idea: 'Opór mówi, jak bardzo odbiornik utrudnia przepływ prądu: ile woltów napięcia trzeba na każdy amper płynącego prądu. Dlatego liczymy go jako iloraz napięcia i natężenia.'
task: 'R = \frac{U}{I}'
steps:
  - eq: 'R = \frac{4{,}5\ \text{V}}{0{,}3\ \text{A}}'
    op: 'Mnożymy licznik i mianownik przez $10$'
    why: 'Ułamek się nie zmienia, gdy licznik i mianownik pomnożymy przez tę samą liczbę – a dzielić przez liczbę całkowitą jest łatwiej. Wolt na amper to om: $1\ \Omega = 1\ \frac{\text{V}}{\text{A}}$.'
  - eq: 'R = \frac{45}{3}\ \Omega'
    op: 'Dzielimy'
final: 'R = 15\ \Omega'
result: 'Opór elektryczny tej żaróweczki podczas świecenia wynosi $15\ \Omega$.'
```

Warto pamiętać o jednej ważnej granicy analogii z wodą: prąd płynie tylko wtedy, gdy obwód jest **zamknięty**. Jeśli przetniesz przewód albo otworzysz wyłącznik, ładunki zatrzymują się w całym obwodzie niemal natychmiast – nie „wylewają się” z otwartego końca kabla.

## Połączenie szeregowe i równoległe

Kiedy do jednego źródła podłączasz dwa lub więcej odbiorników (na przykład dwie żarówki), możesz zrobić to na dwa fundamentalnie różne sposoby.

```scene
model: fizyka/laboratorium-obwodow
title: Szeregowo czy równolegle?
caption: 'Te same dwie żarówki i to samo źródło, dwa sposoby połączenia. Tempo kropek jest proporcjonalne do natężenia prądu w danym przewodzie, jasność żarówki zależy od jej mocy. Model: przewody i źródło bez oporu, żarówki o stałym oporze.'
height: 440
params: { uklad: szeregowy }
controls:
  - id: uklad
    label: Połączenie
    type: choice
    value: szeregowy
    options:
      - { value: szeregowy, label: szeregowe }
      - { value: rownolegly, label: równoległe }
  - { id: napiecie, label: Napięcie źródła U, type: slider, min: 3, max: 12, step: 0.5, value: 4.5, unit: V }
  - { id: opor1, label: Opór żarówki 1, type: slider, min: 5, max: 30, step: 1, value: 15, unit: Ω }
  - { id: opor2, label: Opór żarówki 2, type: slider, min: 5, max: 30, step: 1, value: 15, unit: Ω }
  - { id: przepalona, label: Przepal żarówkę 1, type: toggle, value: false }
  - { id: ruch, label: Ruch elektronów, type: toggle, value: true }
steps:
  - title: Jedna droga
    text: 'Dwie jednakowe żarówki, jedna za drugą. Elektrony mają **jedną** trasę, więc w każdym miejscu pętli kropki suną tak samo szybko: prąd jest wszędzie ten sam, $0{,}15\ \text{A}$. To dwa razy mniej niż przy jednej żarówce, bo opory się dodały: $15\ \Omega + 15\ \Omega = 30\ \Omega$.'
    state: { uklad: szeregowy, napiecie: 4.5, opor1: 15, opor2: 15, przepalona: false }
  - title: Napięcie się dzieli
    text: 'Spójrz na kolumnę napięć w tabeli. Źródło daje $4{,}5\ \text{V}$, a na każdej żarówce jest tylko $2{,}25\ \text{V}$, bo $U = U_1 + U_2$. Dlatego obie świecą słabiej niż żarówka podłączona sama.'
    state: { uklad: szeregowy, napiecie: 4.5, opor1: 15, opor2: 15, przepalona: false }
  - title: Nierówny podział
    text: 'Żarówka 2 ma teraz dwa razy większy opór. Prąd nadal jest wspólny ($0{,}1\ \text{A}$), ale napięcie dzieli się nierówno: $1{,}5\ \text{V}$ i $3\ \text{V}$. Większy opór dostaje większą część napięcia.'
    state: { uklad: szeregowy, napiecie: 4.5, opor1: 15, opor2: 30, przepalona: false }
  - title: Przepalona żarówka
    text: 'Żarnik żarówki 1 pękł. Jedyna droga jest przerwana, więc kropki stają **w całym obwodzie** i gaśnie także sprawna żarówka 2. Tak właśnie zachowywały się stare lampki choinkowe. Tabela pokazuje, że całe napięcie źródła przypada teraz na przerwę w żarówce 1.'
    state: { uklad: szeregowy, napiecie: 4.5, opor1: 15, opor2: 15, przepalona: true }
  - title: Dwie gałęzie
    text: 'Te same żarówki, ale każda na osobnej gałęzi. Oba końce każdej żarówki łączą się wprost ze źródłem, więc każda ma pełne $4{,}5\ \text{V}$ i świeci tak jasno, jakby była podłączona sama.'
    state: { uklad: rownolegly, napiecie: 4.5, opor1: 15, opor2: 15, przepalona: false }
  - title: Prąd się rozdziela
    text: 'W węźle (kropka na schemacie) strumień elektronów dzieli się na dwie gałęzie. Przez mniejszy opór płynie więcej: $0{,}3\ \text{A}$ i $0{,}15\ \text{A}$. Najszybciej kropki pędzą w przewodzie przy źródle, bo $I = I_1 + I_2 = 0{,}45\ \text{A}$.'
    state: { uklad: rownolegly, napiecie: 4.5, opor1: 15, opor2: 30, przepalona: false }
  - title: Awaria jednej gałęzi
    text: 'Żarówka 1 się przepaliła, ale żarówka 2 ma własną zamkniętą drogę do źródła. Świeci dokładnie tak jak przedtem: ma to samo napięcie i ten sam prąd $0{,}15\ \text{A}$. Zmalał tylko prąd wypływający ze źródła.'
    state: { uklad: rownolegly, napiecie: 4.5, opor1: 15, opor2: 30, przepalona: true }
  - title: Twoja kolej
    text: 'Wróć do zagadki z początku lekcji: jak połączone były lampki choinkowe, a jak są połączone lampy w mieszkaniu? Przełączaj połączenie, przepalaj żarówkę 1 i zmieniaj opory. Sprawdzaj w tabeli, co się sumuje, a co jest wspólne.'
    state: { uklad: rownolegly, napiecie: 4.5, opor1: 15, opor2: 15, przepalona: false }
parts:
  - id: bateria
    name: Źródło napięcia
    text: 'Utrzymuje stałe napięcie $U$ między biegunami, niezależnie od tego, ile żarówek zasila. W połączeniu równoległym musi przy tym dostarczyć większy prąd.'
  - id: zarowka-1
    name: Żarówka 1
    text: 'Jej opór ustawiasz suwakiem. Przełącznik „Przepal żarówkę 1” przerywa jej żarnik – sprawdź, co wtedy dzieje się z żarówką 2 w każdym z połączeń.'
  - id: zarowka-2
    name: Żarówka 2
    text: 'W połączeniu szeregowym płynie przez nią ten sam prąd co przez żarówkę 1. W równoległym ma to samo napięcie co żarówka 1, ale własny prąd $I_2 = \frac{U}{R_2}$.'
  - id: przewody
    name: Przewody i węzły
    text: 'W połączeniu szeregowym tworzą jedną pętlę. W równoległym rozgałęziają się w **węzłach** (kropki): tam prąd się rozdziela, a potem znów łączy. Ile ładunku wpływa do węzła, tyle samo z niego wypływa.'
  - id: ladunki
    name: Elektrony
    text: 'Tempo kropek jest proporcjonalne do natężenia prądu w danym przewodzie. W pętli szeregowej wszędzie jest jednakowe; w równoległej w każdej gałęzi może być inne.'
  - id: bilans
    name: Co jest wspólne, co się sumuje
    text: 'Szeregowo: wspólny prąd, napięcia się sumują ($U = U_1 + U_2$). Równolegle: wspólne napięcie, prądy się sumują ($I = I_1 + I_2$).'
  - id: tabela
    name: Tabela wielkości
    text: 'Opór, napięcie i prąd każdej żarówki oraz całego obwodu. W ostatnim wierszu jest **opór zastępczy** $R_z = \frac{U}{I}$: szeregowo większy od każdego z oporów, równolegle – mniejszy.'
```

### Połączenie szeregowe: jedna wspólna droga

W **połączeniu szeregowym** elementy są połączone jeden za drugim, jak wagony pociągu na jednym torze. Prąd ma tylko jedną trasę – wypływa ze źródła, przechodzi przez pierwszy odbiornik, potem przez drugi i wraca do źródła.

Co z tego wynika bez żadnego uczenia się na pamięć?

- **Natężenie prądu jest takie samo w każdym punkcie obwodu:** ładunki nie mają dokąd skręcić ani gdzie zniknąć, więc przez każdy element płynie identyczny prąd:

  $$
  I = I_1 = I_2
  $$

- **Napięcie źródła dzieli się między odbiorniki:** każdy odbiornik zużywa część energii niesionej przez ładunki, dlatego suma napięć na poszczególnych elementach równa się napięciu źródła:

  $$
  U = U_1 + U_2
  $$

- **Opory się dodają:** ładunki muszą pokonać najpierw przeszkodę $R_1$, a potem jeszcze $R_2$, więc łączny opór (opór zastępczy) rośnie: $R_z = R_1 + R_2$.
- **Przerwanie w jednym miejscu gasi cały obwód:** przepalenie żarnika jednej żarówki przerywa jedyną drogę dla prądu. Dokładnie tak działały stare lampki choinkowe!

### Połączenie równoległe: niezależne gałęzie

W **połączeniu równoległym** każdy odbiornik leży na osobnej gałęzi podłączonej bezpośrednio do obu biegunów źródła – przypomina to kilka niezależnych mostów łączących dwa brzegi rzeki.

Spójrz na naturalne konsekwencje tej budowy:

- **Napięcie na każdej gałęzi jest takie samo i równe napięciu źródła:** oba końce każdego odbiornika dotykają bezpośrednio tych samych przewodów zasilających:

  $$
  U = U_1 = U_2
  $$

- **Prąd rozdziela się w węzłach na gałęzie:** główny prąd wypływający ze źródła dzieli się między odbiorniki (więcej prądu wybiera gałąź o mniejszym oporze!), a potem znów się łączy:

  $$
  I = I_1 + I_2
  $$
- **Awaria jednej gałęzi nie przerywa pracy pozostałych:** gdy wyłączysz lub wykręcisz jedną żarówkę, pozostałe wciąż mają własną zamkniętą drogę do źródła i świecą z tą samą jasnością.
- **Dodanie kolejnego odbiornika zwiększa całkowity prąd ze źródła:** otwierasz nową drogę dla ładunków, więc opór zastępczy całej sieci **maleje**, a źródło musi dostarczyć większy prąd.

| Cecha obwodu | Połączenie szeregowe | Połączenie równoległe |
| --- | --- | --- |
| Liczba dróg dla prądu | Jedna wspólna pętla | Wiele niezależnych gałęzi |
| Natężenie prądu | Jednakowe wszędzie ($I = I_1 = I_2$) | Rozdziela się na gałęzie ($I = I_1 + I_2$) |
| Napięcie na odbiornikach | Dzieli się ($U = U_1 + U_2$) | Jednakowe na każdym ($U = U_1 = U_2$) |
| Wyłączenie jednego elementu | Prąd przestaje płynąć w całym obwodzie | Pozostałe gałęzie działają bez zmian |
| Gdzie je spotykamy | Wyłącznik z lampą, bezpiecznik w obwodzie, stare lampki | Gniazdka i lampy w mieszkaniu, reflektory w aucie |

```callout
kind: zapamietaj
title: Dlaczego wyłącznik łączymy szeregowo, a gniazdka równolegle?
text: 'Każde połączenie ma swoje idealne zastosowanie. **Gniazdka w domu** są połączone równolegle, żeby każde urządzenie dostawało pełne $230\ \text{V}$ i mogło pracować niezależnie od reszty. Natomiast **wyłącznik światła** oraz **bezpiecznik** są włączone szeregowo z odbiornikiem – bo ich zadaniem jest właśnie przerwanie przepływu prądu na żądanie lub w razie awarii.'
```

## Jak i dlaczego podłączamy amperomierz oraz woltomierz?

Zasady podłączania mierników często sprawiają trudność tylko wtedy, gdy próbuje się je zapamiętać jako suche hasła. Tymczasem obie wynikają wprost z tego, **co dany przyrząd mierzy**.

```scene
model: fizyka/laboratorium-obwodow
title: Wepnij amperomierz i woltomierz
caption: 'Kliknij miernik na dole, a potem przerywane kółko w obwodzie. Model: amperomierz ma opór 0,001 Ω i bezpiecznik 10 A, woltomierz ma 10 MΩ, źródło nie da więcej niż 20 A. Błędy sprawdzaj tylko tutaj, na ekranie – nigdy na prawdziwym mierniku ani w gniazdku.'
height: 440
params: { mierniki: true, uklad: jedna, opor1: 15, opor2: 30 }
controls:
  - id: uklad
    label: Obwód
    type: choice
    value: jedna
    options:
      - { value: jedna, label: jedna żarówka }
      - { value: szeregowy, label: szeregowy }
      - { value: rownolegly, label: równoległy }
  - { id: napiecie, label: Napięcie źródła U, type: slider, min: 3, max: 12, step: 0.5, value: 4.5, unit: V }
  - { id: ruch, label: Ruch elektronów, type: toggle, value: true }
steps:
  - title: Dwa mierniki, dwa pytania
    text: 'Obwód z jedną żarówką: źródło $4{,}5\ \text{V}$, opór $15\ \Omega$. Na dole leżą dwa mierniki. **Amperomierz** liczy ładunki, które przez niego przepływają. **Woltomierz** porównuje dwa punkty obwodu.'
    state: { uklad: jedna, napiecie: 4.5, amperomierz: brak, woltomierz: brak, narzedzie: '' }
  - title: Amperomierz w przerwie przewodu
    text: 'Przewód został rozłączony, a miernik wpięty w przerwę, czyli **szeregowo**. Wszystkie elektrony muszą przejść przez amperomierz, więc pokazuje on cały prąd: $0{,}30\ \text{A}$. Ma przy tym tak mały opór, że prawie nie zmienia obwodu.'
    state: { uklad: jedna, napiecie: 4.5, amperomierz: glowny, woltomierz: brak, narzedzie: '' }
  - title: Za żarówką tyle samo
    text: 'Ten sam miernik za żarówką, w przewodzie wracającym do źródła. Odczyt się nie zmienił: prąd **nie zużywa się** w żarówce. Żarówka odbiera elektronom energię, a nie same elektrony.'
    state: { uklad: jedna, napiecie: 4.5, amperomierz: powrot, woltomierz: brak, narzedzie: '' }
  - title: Woltomierz na zaciskach
    text: 'Woltomierz dotyka sondami obu zacisków żarówki. Jest włączony **równolegle** – obwodu nie trzeba rozłączać. Pokazuje $4{,}50\ \text{V}$. Z obu odczytów policzysz opór: $R = \frac{U}{I} = 15\ \Omega$.'
    state: { uklad: jedna, napiecie: 4.5, amperomierz: glowny, woltomierz: zarowka1, narzedzie: '' }
  - title: 'Błąd pierwszy: woltomierz szeregowo'
    text: 'Woltomierz trafił w przerwę przewodu. Jego ogromny opór ($10\ \text{M}\Omega$) prawie zatrzymuje prąd: zostaje $0{,}45\ \mu\text{A}$ i żarówka gaśnie. Nic się nie psuje, a miernik pokazuje niemal całe napięcie źródła.'
    state: { uklad: jedna, napiecie: 4.5, amperomierz: brak, woltomierz: szeregowo, narzedzie: '' }
  - title: 'Błąd drugi: amperomierz równolegle'
    text: 'Amperomierz przyłożony do zacisków żarówki tak, jak przykłada się woltomierz. Jego opór jest prawie zerowy, więc prąd omija żarówkę i rośnie do granicy możliwości źródła. To **zwarcie**. Po chwili przepala się bezpiecznik miernika; bez niego rozgrzałyby się przewody.'
    state: { uklad: jedna, napiecie: 4.5, amperomierz: zarowka1, woltomierz: brak, narzedzie: '' }
  - title: 'Twoja kolej: dwie gałęzie'
    text: 'Dwie żarówki połączone równolegle ($15\ \Omega$ i $30\ \Omega$). Wepnij amperomierz kolejno w obie gałęzie i w przewód przy źródle. Czy odczyty spełniają $I = I_1 + I_2$? Potem sprawdź woltomierzem, że na obu żarówkach jest to samo napięcie.'
    state: { uklad: rownolegly, napiecie: 4.5, amperomierz: brak, woltomierz: brak, narzedzie: A }
parts:
  - id: amperomierz
    name: Amperomierz
    text: 'Mierzy **natężenie prądu**. Wpinamy go **szeregowo**, w przerwę przewodu. Ma bardzo mały opór, żeby nie zmniejszać prądu, który mierzy. Właśnie dlatego przyłożony równolegle do źródła powoduje zwarcie.'
  - id: woltomierz
    name: Woltomierz
    text: 'Mierzy **napięcie** między dwoma punktami. Przykładamy go **równolegle**, do zacisków badanego elementu. Ma ogromny opór, żeby nie odbierać prądu z obwodu. Wpięty szeregowo prawie zatrzymuje prąd.'
  - id: bateria
    name: Źródło napięcia
    text: 'Woltomierz przyłożony do jego zacisków pokazuje napięcie źródła. W tym modelu źródło trzyma stałe napięcie, dopóki prąd nie przekroczy $20\ \text{A}$.'
  - id: zarowka-1
    name: Żarówka
    text: 'Żeby zmierzyć **jej** prąd, amperomierz musi stanąć w tej samej gałęzi co ona. Żeby zmierzyć jej napięcie, woltomierz dotyka jej dwóch zacisków.'
  - id: przewody
    name: Przewody i gniazda
    text: 'Przerywane kółka pokazują miejsca, w które można wpiąć wybrany miernik. Nie wszystkie są poprawne – sprawdź na ekranie, co się stanie w każdym z nich.'
  - id: bilans
    name: Komunikat
    text: 'Scena opisuje tu, co się dzieje w obwodzie: poprawny pomiar, zwarcie albo zatrzymanie prądu.'
```

### Amperomierz – bramka licząca prąd

**Amperomierz** mierzy natężenie prądu, czyli sprawdza, ile ładunku przepływa przez przewód w każdej sekundzie. Wyobraź sobie bramkę liczącą osoby wchodzące na koncert: żeby wszystkich policzyć, tłum musi przejść **przez nią**.

1. Dlatego **amperomierz włączamy zawsze szeregowo** z badanym elementem – trzeba rozłączyć przewód i wpiąć miernik w powstałą przerwę.
2. Żeby sama bramka nie utworzyła korka i nie zmniejszyła prądu, który ma zmierzyć, amperomierz ma **bardzo mały (niemal zerowy) opór wewnętrzny**.

### Woltomierz – pomiar różnicy między dwoma punktami

**Woltomierz** mierzy napięcie, czyli różnicę poziomów energetycznych (potencjałów) między dwoma punktami obwodu – na przykład przed żarówką i za żarówką. To tak, jakby zmierzyć różnicę wysokości między parterem a pierwszym piętrem: nie trzeba w tym celu zamykać schodów ani kierować ludzi przez przyrząd.

1. Dlatego **woltomierz włączamy zawsze równolegle** do badanego elementu (przykładamy jego dwie sondy do obu zacisków żarówki lub baterii, nie rozłączając obwodu).
2. Żeby woltomierz nie „podkradał” prądu z obwodu bokiem, buduje się go tak, by miał **bardzo duży (ogromny) opór wewnętrzny** – prąd płynący przez sam woltomierz jest znikomo mały.

```callout
kind: uwaga
title: Najczęstszy i najgroźniejszy błąd w pracowni – zwarcie amperomierza!
text: 'Co się stanie, jeśli przez pomyłkę podłączysz **amperomierz równolegle** bezpośrednio do zacisków baterii albo zasilacza? Ponieważ amperomierz ma niemal zerowy opór, z zależności $I = \frac{U}{R}$ wynika, że popłynie przez niego ogromny prąd! Dochodzi do **zwarcia** – w najlepszym razie natychmiast przepali się bezpiecznik wewnątrz multimetru, a w gorszym przewody rozgrzeją się do czerwoności lub uszkodzą źródło zasilania. A co jeśli pomylisz się w drugą stronę i włączysz **woltomierz szeregowo** z żarówką? Nic się nie spali – ale ogromny opór woltomierza niemal całkowicie zablokuje przepływ prądu i żarówka przestanie świecić.'
```

```steps
title: Bezpieczny pomiar multimetrem w czterech krokach
steps:
  - icon: 1️⃣
    title: Zdecyduj, co mierzysz
    text: 'Ustaw pokrętło multimetru na właściwą wielkość (napięcie stałe `V⎓` albo prąd stały `A⎓`) oraz wybierz zakres większy od spodziewanej wartości.'
  - icon: 2️⃣
    title: Sprawdź gniazda przewodów pomiarowych
    text: 'Czarny przewód zawsze trafia do gniazda `COM`. Czerwony przy pomiarze napięcia wpina się do gniazda `VΩ`, a przy pomiarze prądu często do osobnego gniazda `mA` lub `10A`.'
  - icon: 3️⃣
    title: Podłącz miernik we właściwy sposób
    text: 'Woltomierz przyłóż **równolegle** do zacisków badanego elementu. Przed wpięciem amperomierza najpierw wyłącz zasilanie, rozłącz przewód i wepnij miernik **szeregowo**.'
  - icon: 4️⃣
    title: Odczytaj wynik i rozłącz układ
    text: 'Jeśli wynik jest ujemny (ze znakiem minus), oznacza to jedynie zamienione miejscami sondy `plus` i `minus`. Po pomiarze prądu od razu przełóż czerwony przewód z powrotem do gniazda `VΩ`, by przy kolejnym pomiarze nie zrobić zwarcia.'
done: Miernik podłączony bezpiecznie!
```

## Poćwicz i sprawdź rozumienie

```match
title: Dopasuj pojęcie do właściwego opisu
pairs:
  - { left: 'Połączenie szeregowe', right: 'Jedna droga dla prądu; napięcia na odbiornikach się sumują' }
  - { left: 'Połączenie równoległe', right: 'Każdy odbiornik dostaje pełne napięcie źródła; prądy się rozdzielają' }
  - { left: 'Amperomierz', right: 'Włączamy szeregowo; ma bardzo mały opór wewnętrzny' }
  - { left: 'Woltomierz', right: 'Włączamy równolegle; ma bardzo duży opór wewnętrzny' }
  - { left: 'Zwarcie amperomierza', right: 'Skutek wpięcia amperomierza równolegle do źródła napięcia' }
```

```reveal
title: 'Zadanie 1: Dwie żarówki w połączeniu równoległym'
prompt: 'Do akumulatora o napięciu $12\ \text{V}$ podłączono równolegle dwie różne żarówki. Przez pierwszą płynie prąd o natężeniu $I_1 = 0{,}5\ \text{A}$, a przez drugą $I_2 = 1{,}5\ \text{A}$. Oblicz natężenie prądu wypływającego z akumulatora oraz opór elektryczny każdej z żarówek podczas świecenia.'
hint: 'W połączeniu równoległym napięcie na każdej gałęzi wynosi $12\ \text{V}$, a prądy w gałęziach sumują się.'
intro: 'Dane: $U = 12\ \text{V}$, połączenie równoległe, $I_1 = 0{,}5\ \text{A}$, $I_2 = 1{,}5\ \text{A}$. Szukane: prąd z akumulatora $I$ oraz opory $R_1$ i $R_2$.'
idea: 'W połączeniu równoległym każda żarówka jest podłączona wprost do akumulatora, więc na każdej jest pełne napięcie $12\ \text{V}$. Prąd z akumulatora rozdziela się w węźle na dwie gałęzie jak woda w rozwidleniu rury – nic nie ginie, więc prądy gałęzi się sumują.'
parts:
  - label: 'Prąd wypływający z akumulatora'
    task: 'I = I_1 + I_2'
    steps:
      - eq: 'I = 0{,}5\ \text{A} + 1{,}5\ \text{A}'
        op: 'Dodajemy'
        why: 'Ładunek nie gromadzi się w węźle ani z niego nie znika: ile wpływa z akumulatora, tyle wypływa obiema gałęziami razem.'
    final: 'I = 2{,}0\ \text{A}'
  - label: 'Opór pierwszej żarówki'
    task: 'R_1 = \frac{U}{I_1}'
    steps:
      - eq: 'R_1 = \frac{12\ \text{V}}{0{,}5\ \text{A}}'
        op: 'Dzielimy'
        why: 'Dzielenie przez $0{,}5$ to pytanie, ile połówek mieści się w $12$ – dwa razy więcej niż całości, czyli $12 \cdot 2 = 24$. Wolt na amper to om.'
    final: 'R_1 = 24\ \Omega'
  - label: 'Opór drugiej żarówki'
    task: 'R_2 = \frac{U}{I_2}'
    steps:
      - eq: 'R_2 = \frac{12\ \text{V}}{1{,}5\ \text{A}}'
        op: 'Dzielimy'
        why: 'Napięcie jest takie samo jak na pierwszej żarówce, a prąd trzy razy większy – więc opór musi być trzy razy mniejszy: $24\ \Omega : 3 = 8\ \Omega$. Sprawdzenie: $1{,}5 \cdot 8 = 12$.'
    final: 'R_2 = 8\ \Omega'
result: 'Z akumulatora wypływa prąd $I = 2{,}0\ \text{A}$, a opory żarówek wynoszą $R_1 = 24\ \Omega$ oraz $R_2 = 8\ \Omega$ (przez żarówkę o mniejszym oporze płynie większy prąd). Opór zastępczy całego układu to $R_z = \frac{12\ \text{V}}{2{,}0\ \text{A}} = 6\ \Omega$ – mniej niż opór każdej z żarówek z osobna!'
```

```reveal
title: 'Zadanie 2: Zagadka zgaszonej żarówki i pełnego napięcia'
prompt: 'Podczas lekcji uczeń chciał zmierzyć prąd płynący przez żarówkę zasilaną z baterii $4{,}5\ \text{V}$, ale przez pomyłkę zamiast amperomierza wpiął szeregowo woltomierz. Żarówka w ogóle nie zaświeciła, a mimo to na ekranie woltomierza pojawił się odczyt $4{,}5\ \text{V}$. Wyjaśnij, dlaczego tak się stało.'
hint: 'Pomyśl o oporze wewnętrznym woltomierza w porównaniu z oporem żarówki.'
answer: 'Woltomierz ma ogromny opór wewnętrzny (rzędu milionów omów). Włączony szeregowo zwiększa całkowity opór obwodu tak bardzo, że prąd maleje niemal do zera – żarówka nie ma energii, by się rozżarzyć. Ponieważ prąd jest prawie zerowy, spadek napięcia na samej żarówce wynosi niemal $0\ \text{V}$, więc praktycznie całe napięcie baterii ($4{,}5\ \text{V}$) odkłada się na końcach woltomierza.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Dwie jednakowe żarówki podłączono szeregowo do baterii o napięciu 6 V. Jakie napięcie panuje na każdej z nich i co się stanie, gdy wykręcimy jedną żarówkę?
    options:
      - text: Na każdej panuje napięcie 3 V, a po wykręceniu jednej druga również zgaśnie.
        correct: true
      - text: Na każdej panuje napięcie 6 V, a druga będzie świecić dalej tak samo jasno.
        feedback: To opis połączenia równoległego, a nie szeregowego.
      - text: Na każdej panuje napięcie 3 V, a po wykręceniu jednej druga zacznie świecić dwa razy jaśniej.
        feedback: Wykręcenie żarówki w połączeniu szeregowym przerywa jedyną drogę dla prądu w obwodzie.
  - question: Do istniejącego obwodu z jedną żarówką dołączamy drugą żarówkę równolegle do pierwszej (przy tym samym źródle napięcia). Jak zmieni się natężenie prądu wypływającego ze źródła?
    options:
      - text: Wzrośnie, ponieważ źródło musi zasilić dodatkową niezależną gałąź.
        correct: true
      - text: Zmaleje, ponieważ dwie żarówki stawiają razem większy opór niż jedna.
        feedback: W połączeniu równoległym otwieramy dodatkową drogę dla prądu, więc łączny opór maleje, a prąd ze źródła rośnie.
      - text: Pozostanie dokładnie takie samo, bo napięcie źródła się nie zmieniło.
        feedback: Napięcie na każdej gałęzi jest stałe, ale prąd ze źródła jest sumą prądów wszystkich gałęzi.
  - question: Dlaczego amperomierz musi mieć bardzo mały opór wewnętrzny?
    options:
      - text: Aby włączony szeregowo nie ograniczał przepływu prądu i nie zafałszował pomiaru.
        correct: true
      - text: Aby można go było bezpiecznie podpinać bezpośrednio do gniazdka sieciowego.
        feedback: Właśnie z powodu bardzo małego oporu bezpośrednie wpięcie amperomierza do źródła wywołuje groźne zwarcie!
      - text: Aby przez jego wnętrze nie płynął żaden prąd.
        feedback: Przez amperomierz musi przepłynąć cały badany prąd – to woltomierz ma minimalny pobór prądu.
  - question: Które stwierdzenia dotyczące pomiarów elektrycznych są prawdziwe?
    multiple: true
    options:
      - { text: 'Woltomierz podłączamy równolegle do badanego odbiornika.', correct: true }
      - { text: 'Amperomierz podłączamy szeregowo z badanym odbiornikiem.', correct: true }
      - { text: 'Podłączenie amperomierza równolegle bezpośrednio do baterii grozi zwarciem.', correct: true }
      - { text: 'Woltomierz ma bardzo mały opór, mniejszy niż miedziany przewód.' }
    explanation: Woltomierz podłącza się równolegle i musi mieć bardzo duży opór, żeby nie zaburzać prądu w obwodzie. Amperomierz włącza się szeregowo i ma niemal zerowy opór.
  - question: Przez grzałkę podłączoną do napięcia 12 V płynie prąd o natężeniu 2 A. Jaki jest opór elektryczny tej grzałki?
    options:
      - text: '6 Ω'
        correct: true
      - text: '24 Ω'
        feedback: 'Opór obliczamy ze wzoru $R = \frac{U}{I}$, czyli dzielimy napięcie przez natężenie, a nie mnożymy.'
      - text: '0,17 Ω'
        feedback: 'Został policzony iloraz $\frac{I}{U}$ zamiast $\frac{U}{I}$. Sprawdź jednostkę: $\frac{\text{V}}{\text{A}} = \Omega$.'
```

## Podsumowanie

- Stan prostego obwodu prądu stałego opisują trzy wielkości: **napięcie** $U$ (w woltach), **natężenie prądu** $I$ (w amperach) oraz **opór elektryczny** $R = \frac{U}{I}$ (w omach).
- W **połączeniu szeregowym** istnieje jedna droga dla prądu: przez wszystkie elementy płynie ten sam prąd ($I = I_1 = I_2$), napięcia się sumują ($U = U_1 + U_2$), a przerwa w jednym miejscu zatrzymuje prąd w całym obwodzie.
- W **połączeniu równoległym** każdy odbiornik leży na niezależnej gałęzi: wszystkie mają to samo napięcie źródła ($U = U_1 = U_2$), prądy się sumują ($I = I_1 + I_2$), a wyłączenie jednego elementu nie wpływa na pozostałe.
- **Amperomierz** włączamy zawsze **szeregowo** (ma niemal zerowy opór wewnętrzny); wpięcie go równolegle do źródła powoduje groźne **zwarcie**.
- **Woltomierz** włączamy zawsze **równolegle** do badanego elementu (ma bardzo duży opór wewnętrzny, dzięki czemu nie zabiera prądu z obwodu).
