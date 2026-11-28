---
title: "Obwody szeregowe i równoległe, pomiary napięcia i prądu"
requirements: ["IV.1"]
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

```callout
kind: definicja
title: Związek między napięciem, natężeniem i oporem
text: '**Opór elektryczny** odbiornika definiujemy jako iloraz napięcia na jego końcach i natężenia prądu, który przez niego płynie: $R = \frac{U}{I}$. Zależność tę można łatwo przekształcić do postaci $I = \frac{U}{R}$: przy stałym napięciu im mniejszy jest opór odbiornika, tym większe natężenie prądu przez niego płynie.'
```

Zobacz, jak prosto działa to w praktyce. Jeżeli żaróweczka zasilana z baterii o napięciu $U = 4{,}5\ \text{V}$ pobiera prąd o natężeniu $I = 0{,}3\ \text{A}$, to jej opór w czasie świecenia wynosi:

$$R = \frac{U}{I} = \frac{4{,}5\ \text{V}}{0{,}3\ \text{A}} = 15\ \Omega$$

Warto pamiętać o jednej ważnej granicy analogii z wodą: prąd płynie tylko wtedy, gdy obwód jest **zamknięty**. Jeśli przetniesz przewód albo otworzysz wyłącznik, ładunki zatrzymują się w całym obwodzie niemal natychmiast – nie „wylewają się” z otwartego końca kabla.

## Połączenie szeregowe i równoległe

Kiedy do jednego źródła podłączasz dwa lub więcej odbiorników (na przykład dwie żarówki), możesz zrobić to na dwa fundamentalnie różne sposoby.

### Połączenie szeregowe: jedna wspólna droga

W **połączeniu szeregowym** elementy są połączone jeden za drugim, jak wagony pociągu na jednym torze. Prąd ma tylko jedną trasę – wypływa ze źródła, przechodzi przez pierwszy odbiornik, potem przez drugi i wraca do źródła.

Co z tego wynika bez żadnego uczenia się na pamięć?

- **Natężenie prądu jest takie samo w każdym punkcie obwodu:** ładunki nie mają dokąd skręcić ani gdzie zniknąć, więc przez każdy element płynie identyczny prąd:
  $$I = I_1 = I_2$$
- **Napięcie źródła dzieli się między odbiorniki:** każdy odbiornik zużywa część energii niesionej przez ładunki, dlatego suma napięć na poszczególnych elementach równa się napięciu źródła:
  $$U = U_1 + U_2$$
- **Opory się dodają:** ładunki muszą pokonać najpierw przeszkodę $R_1$, a potem jeszcze $R_2$, więc łączny opór (opór zastępczy) rośnie: $R_z = R_1 + R_2$.
- **Przerwanie w jednym miejscu gasi cały obwód:** przepalenie żarnika jednej żarówki przerywa jedyną drogę dla prądu. Dokładnie tak działały stare lampki choinkowe!

### Połączenie równoległe: niezależne gałęzie

W **połączeniu równoległym** każdy odbiornik leży na osobnej gałęzi podłączonej bezpośrednio do obu biegunów źródła – przypomina to kilka niezależnych mostów łączących dwa brzegi rzeki.

Spójrz na naturalne konsekwencje tej budowy:

- **Napięcie na każdej gałęzi jest takie samo i równe napięciu źródła:** oba końce każdego odbiornika dotykają bezpośrednio tych samych przewodów zasilających:
  $$U = U_1 = U_2$$
- **Prąd rozdziela się w węzłach na gałęzie:** główny prąd wypływający ze źródła dzieli się między odbiorniki (więcej prądu wybiera gałąź o mniejszym oporze!), a potem znów się łączy:
  $$I = I_1 + I_2$$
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
answer: '1. Natężenie prądu ze źródła jest sumą prądów w obu gałęziach: $I = I_1 + I_2 = 0{,}5\ \text{A} + 1{,}5\ \text{A} = 2{,}0\ \text{A}$. 2. Opór pierwszej żarówki: $R_1 = \frac{U}{I_1} = \frac{12\ \text{V}}{0{,}5\ \text{A}} = 24\ \Omega$. 3. Opór drugiej żarówki: $R_2 = \frac{U}{I_2} = \frac{12\ \text{V}}{1{,}5\ \text{A}} = 8\ \Omega$. Zauważ, że przez żarówkę o mniejszym oporze płynie większy prąd, a opór zastępczy całego układu wynosi $R_z = \frac{12\ \text{V}}{2{,}0\ \text{A}} = 6\ \Omega$ – jest mniejszy od oporu każdej z żarówek z osobna!'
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
