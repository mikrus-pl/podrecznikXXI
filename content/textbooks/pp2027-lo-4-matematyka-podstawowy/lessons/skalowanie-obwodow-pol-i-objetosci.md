---
title: "Skala k, k² i k³: dlaczego dwukrotnie większa bryła waży aż osiem razy więcej?"
requirements: ["IV.13"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz geometrycznie prawo kwadratu i sześcianu (Galileusza) – dlaczego przy skali k długości rosną k razy, pola k² razy, a objętości i masy aż k³ razy,
  - przejdziesz płynnie między stosunkiem długości, pól powierzchni i objętości w bryłach podobnych za pomocą pierwiastka kwadratowego i sześciennego,
  - zastosujesz prawa skalowania w zadaniach maturalnych z przekrojami ostrosłupów i stożków, makietami oraz zmianami procentowymi,
  - wytłumaczysz zjawiska z biologii i inżynierii (rozmiary zwierząt, utrata ciepła, makiety architektoniczne) za pomocą stosunku powierzchni do objętości.
keywords: [bryły podobne, skala podobieństwa, prawo kwadratu i sześcianu, Galileusz, stosunek pól, stosunek objętości, skalowanie, stosunek powierzchni do objętości]
---

## Dlaczego w przyrodzie nie istnieje 20-metrowa mrówka?

W starych filmach science fiction tajemnicze promieniowanie powiększa zwykłą centymetrową mrówkę do rozmiarów $20\text{-metrowego}$ potwora, który bez trudu maszeruje przez miasto. Na ekranie wygląda to groźnie – ale w prawdziwym świecie gigantyczna mrówka złamałaby sobie nogi pod własnym ciężarem w ułamku sekundy!

Powód nie ma nic wspólnego z biologią egzoszkieletu – to czysta, bezlitosna **geometria trzech wymiarów**, odkryta i opisana już w $1638$ roku przez **Galileusza**. Nazywa się ją **prawem kwadratu i sześcianu** i rządzi absolutnie wszystkim: od makiet architektonicznych i rzeźb, przez naczynia w kuchni, aż po rozmiary myszy, słoni i największych dinozaurów w dziejach Ziemi.

## Głębokie „dlaczego?”: Sześcian z kostek cukru w 1D, 2D i 3D

Zamiast zaczynać od gotowych wzorów, zbuduj większy sześcian z identycznych kostek cukru o krawędzi $1\text{ cm}$. Teraz powiększ każdy wymiar (szerokość, głębokość i wysokość) w skali **$k = 2$** (czyli dwukrotnie), a potem w skali **$k = 3$** (trzykrotnie). Policz dokładnie trzy zupełnie różne wielkości:

```text
  Skala k = 1           Skala k = 2                  Skala k = 3
  (1 x 1 x 1)           (2 x 2 x 2)                  (3 x 3 x 3)

     +---+                  +---+---+                    +---+---+---+
    /   /|                 /   /   /|                   /   /   /   /|
   +---+ |                +---+---+ +                  +---+---+---+ +
   |   | +               /   /   /|/|                 /   /   /   /|/|
   +---+/               +---+---+ + +                +---+---+---+ + +
                        |   |   |/|/                /   /   /   /|/|/|
                        +---+---+ +                +---+---+---+ + + +
                        |   |   |/                 |   |   |   |/|/|/
                        +---+---+                  +---+---+---+ + +
                                                   |   |   |   |/|/
                                                   +---+---+---+ +
                                                   |   |   |   |/
                                                   +---+---+---+

  Krawędź (1D):   1     Krawędź (1D):  2  (x 2)       Krawędź (1D):   3  (x 3)
  Kwadraty ścian: 6     Kwadraty:     24  (x 4 = 2^2) Kwadraty:      54  (x 9 = 3^2)
  Liczba kostek:  1     Kostki (3D):   8  (x 8 = 2^3) Kostki (3D):   27  (x 27 = 3^3)
```

Zobacz, co się wydarzyło na własnych oczach:
- **Długości i obwody (1D – jeden wymiar):** każda krawędź wydłuża się **$k$ razy**.
- **Pola powierzchni (2D – dwa wymiary):** każda ściana rośnie jednocześnie na szerokość ($k$ razy) i na wysokość ($k$ razy), więc jej pole rośnie **$k \cdot k = k^2$ razy**! Tyle razy więcej potrzeba farby, papieru do pakowania, skóry albo blachy.
- **Objętość i masa (3D – trzy wymiary):** wnętrze rośnie w szerokość ($k$ razy), w głębokość ($k$ razy) i w wysokość ($k$ razy), więc liczba małych kostek rośnie **$k \cdot k \cdot k = k^3$ razy**! Jeżeli obie bryły zrobiono z tego samego jednorodnego materiału (o tej samej gęstości), to **masa również rośnie $k^3$ razy**!

A dlaczego ta zasada działa dla **każdego** kształtu – kul, stożków, rzeźb, samolotów i żywych organizmów, a nie tylko dla sześcianów? Bo każdą bryłę można w myślach podzielić na miliony mikroskopijnych sześcianików (jak piksele 3D w grach komputerowych). Gdy powiększasz całą bryłę w skali $k$, każdy taki mikroskopijny klocek rośnie $k$ razy wzdłuż każdej z trzech osi, więc suma pól jego ścianek rośnie $k^2$ razy, a suma objętości wszystkich klocków rośnie dokładnie $k^3$ razy!

```callout
kind: definicja
title: Prawa podobieństwa brył w skali k > 0
text: 'Jeśli bryła $B_2$ jest podobna do bryły $B_1$ w skali $k$ (każdy odcinek w $B_2$ jest $k$ razy większy niż odpowiadający mu odcinek w $B_1$), to: stosunek długości i obwodów wynosi $\frac{d_2}{d_1} = k$, stosunek pól powierzchni i pól przekrojów wynosi $\frac{P_2}{P_1} = k^2$, a stosunek objętości (i mas przy tym samym materiale) wynosi $\frac{V_2}{V_1} = k^3$. W drugą stronę: znając stosunek pól, wyznaczasz skalę $k = \sqrt{\frac{P_2}{P_1}}$, a znając stosunek objętości – wyznaczasz $k = \sqrt[3]{\frac{V_2}{V_1}}$.'
```

## Jak skala k, k² i k³ rządzi makietami, zwierzętami i Twoją kuchnią

Spójrz na tabelę kilku typowych skal – zwróć uwagę, jak gwałtownie rozjeżdżają się kolumny $k$, $k^2$ i $k^3$:

| Skala liniowa $k$ | Zmiana długości / obwodów ($k$) | Zmiana pól / ilości farby ($k^2$) | Zmiana objętości / masy ($k^3$) |
|---|---|---|---|
| $k = 2$ (wymiary $2\times$ większe) | $2\times$ większe | $4\times$ większe | $8\times$ większe |
| $k = 3$ (wymiary $3\times$ większe) | $3\times$ większe | $9\times$ większe | $27\times$ większe |
| $k = 10$ (budynek vs makieta $1:10$) | $10\times$ większe | $100\times$ większe | $1000\times$ większe |
| $k = \frac{1}{10}$ (makieta $1:10$ vs oryginał) | $10\times$ mniejsze | $100\times$ mniejsze | $1000\times$ mniejsze |
| $k = 1{,}2$ (wymiary większe o $20\%$) | $+20\%$ | $1{,}44\times$ ($+44\%$) | $1{,}728\times$ ($+72{,}8\%$) |
| $k = 1{,}5$ (wymiary większe o $50\%$) | $+50\%$ | $2{,}25\times$ ($+125\%$) | $3{,}375\times$ ($+237{,}5\%$) |

Teraz zobacz trzy niesamowite konsekwencje tego prawa w prawdziwym świecie:

1. **Makieta w skali $1 : 10$:** model budynku jest tylko $10$ razy niższy od oryginału, ale do jego pomalowania wystarczy **$100$ razy mniej farby**, a wykonany z tego samego betonu ważyłby aż **$1000$ razy mniej**!
2. **Katastrofa 20-metrowej mrówki:** powiększenie centymetrowej mrówki do $20\text{ m}$ to skala $k = 2000$. Masa mrówki (objętość) rośnie $2000^3 = 8\,000\,000\,000$ (**$8$ miliardów**) razy! Tymczasem wytrzymałość nóg zależy od **pola ich przekroju poprzecznego** (tak jak wytrzymałość liny lub słupa), więc rośnie tylko $2000^2 = 4\,000\,000$ (**$4$ miliony**) razy. Nacisk na każdy milimetr kwadratowy nogi wzrasta aż **$2000$ razy**! Dlatego prawdziwe wielkie zwierzęta – słonie i dinozaury – mają nogi grube jak kolumny, a maleńkie owady mogą mieć odnóża cienkie jak włos.
3. **Dlaczego ryjówka je bez przerwy, a słoń ma gigantyczne uszy-chłodnice?** Ciepło powstaje w **objętości** ciała (w komórkach, więc rośnie jak $k^3$), ale ucieka na zewnątrz przez **powierzchnię** skóry (rośnie jak $k^2$). Spójrz na stosunek powierzchni do objętości:
   $$
   \frac{\text{powierzchnia}}{\text{objętość}} \propto \frac{k^2}{k^3} = \frac{1}{k}
   $$
   Im mniejsze zwierzę, tym ma **ogromną powierzchnię w stosunku do swojej małej masy** – maleńka ryjówka lub mysz traci ciepło błyskawicznie, więc musi jeść niemal nieustannie, żeby nie zamarznąć! Z kolei wielki słoń afrykański ma tak małą powierzchnię w stosunku do ogromnej masy, że grozi mu przegrzanie – dlatego ewolucja wyposażyła go w olbrzymie, cienkie i bogato ukrwione uszy, które działają jak wielkie radiatory zwiększające powierzchnię oddawania ciepła bez dokładania dużej objętości!

```callout
kind: uwaga
title: Pułapka procentowa – „większy o 20%” to k = 1,2, a nie 0,2!
text: 'Jeśli w zadaniu przeczytasz, że każdy wymiar bryły zwiększono o $20\%$, to nowa długość stanowi $100\% + 20\% = 120\%$ starej, czyli skala wynosi **$k = 1{,}2$**. Pole powierzchni rośnie wtedy $1{,}2^2 = 1{,}44$ razy (czyli o **$44\%$**, a nie o $40\%$!), a objętość rośnie $1{,}2^3 = 1{,}728$ razy (czyli aż o **$72{,}8\%$**, a nie o $60\%$!).'
```

## Złoty most maturalny: jak przejść z objętości na pole (i odwrotnie)?

```steps
title: Nigdy nie skacz bezpośrednio z V na P – zawsze przejdź przez skalę k!
steps:
  - icon: 🔎
    title: Sprawdź, czy bryły są naprawdę podobne
    text: 'Bryły są podobne, gdy skalują się **wszystkie trzy wymiary** w tej samej skali $k$ (np. wszystkie sześciany są do siebie podobne, wszystkie kule są do siebie podobne, a odcięta równolegle do podstawy górna część ostrosłupa lub stożka jest zawsze podobna do całej bryły!).'
  - icon: 🌉
    title: Wyznacz liniową skalę podobieństwa k
    text: 'Jeśli znasz stosunek pól, wyciągnij **pierwiastek kwadratowy**: $k = \sqrt{\frac{P_2}{P_1}}$. Jeśli znasz stosunek objętości (lub mas brył z tego samego materiału), wyciągnij **pierwiastek sześcienny**: $k = \sqrt[3]{\frac{V_2}{V_1}}$.'
  - icon: 🚀
    title: Podnieś skalę k do właściwej potęgi
    text: 'Szukasz długości lub obwodu? Pomnóż przez $k$. Szukasz pola powierzchni lub ilości farby? Pomnóż przez $k^2$. Szukasz objętości, pojemności lub masy? Pomnóż przez $k^3$.'
  - icon: 🛡️
    title: Skontroluj kierunek (większa czy mniejsza bryła?)
    text: 'Na koniec spójrz na wynik zdrowym rozsądkiem: jeśli przechodzisz z mniejszej bryły na większą, wynik musi być większy ($k > 1$); jeśli na makietę – mniejszy ($0 < k < 1$).'
done: Ten most $V \to k \to P$ pojawia się niemal w każdym arkuszu maturalnym!
```

## Przykłady rozwiązane krok po kroku

### Przykład 1: Przejście z objętości na pole powierzchni

**Zadanie:** Dwa podobne ostrosłupy mają objętości $V_1 = 16\text{ cm}^3$ oraz $V_2 = 54\text{ cm}^3$. Pole powierzchni całkowitej mniejszego ostrosłupa wynosi $P_1 = 36\text{ cm}^2$. Oblicz pole powierzchni całkowitej $P_2$ większego ostrosłupa.

**Rozwiązanie:**

1. Zapisujemy stosunek objętości i skracamy ułamek, zanim wyciągniemy pierwiastek sześcienny (to genialny trik – $16$ i $54$ nie są sześcianami, ale po skróceniu przez $2$ pojawiają się idealne sześciany $8$ i $27$!):

$$
k^3 = \frac{V_2}{V_1} = \frac{54}{16} = \frac{27}{8}
$$

2. Wyznaczamy skalę podobieństwa $k$:

$$
k = \sqrt[3]{\frac{27}{8}} = \frac{3}{2} = 1{,}5
$$

3. Obliczamy stosunek pól ($k^2$) i szukane pole $P_2$:

$$
k^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4}
$$

$$
P_2 = k^2 \cdot P_1 = \frac{9}{4} \cdot 36 = 9 \cdot 9 = 81\text{ cm}^2
$$

### Przykład 2: Prototyp rzeźby i gotowy pomnik z brązu

**Zadanie:** Rzeźbiarz wykonał z brązu mały prototyp figurki ważący $1{,}2\text{ kg}$ i zużył na jego polakierowanie $40\text{ ml}$ lakieru. Gotowy pomnik ma być podobny do prototypu, a jego pole powierzchni ma być $25$ razy większe. Ile lakieru (tej samej grubości warstwy) potrzeba na pomnik i ile będzie on ważył (odlany z tego samego brązu)?

**Rozwiązanie:**

1. Znamy stosunek pól powierzchni: $k^2 = 25$. Stąd skala liniowa to:

$$
k = \sqrt{25} = 5
$$

   Pomnik będzie więc $5$ razy wyższy od prototypu.

2. **Ilość lakieru** pokrywa powierzchnię, więc rośnie proporcjonalnie do pola ($k^2 = 25$):

$$
\text{lakier} = 25 \cdot 40\text{ ml} = 1000\text{ ml} = 1\text{ l}
$$

3. **Masa pomnika** (ten sam brąz $\implies$ ta sama gęstość) rośnie proporcjonalnie do objętości ($k^3 = 5^3 = 125$):

$$
m_2 = 125 \cdot 1{,}2\text{ kg} = 150\text{ kg}
$$

Zauważ ten kontrast: pomnik jest tylko $5$ razy wyższy, wymaga $25$ razy więcej lakieru, ale do jego podniesienia nie wystarczy już jedna osoba – waży aż $150\text{ kg}$!

### Przykład 3: Przekrój ostrosłupa w połowie wysokości – klasyk maturalny!

**Zadanie:** Ostrosłup przecięto płaszczyzną równoległą do podstawy dokładnie w połowie jego wysokości. Jaką część objętości całego ostrosłupa stanowi dolna część (ostrosłup ścięty)?

**Rozwiązanie:**

1. Odcięty u góry mały ostrosłup jest podobny do całego ostrosłupa – wszystkie jego wymiary (wysokość, krawędzie podstawy i krawędzie boczne) są dwa razy mniejsze, czyli skala wynosi $k = \frac{1}{2}$.
2. Objętość górnego małego ostrosłupa stanowi więc:

$$
V_{\text{góra}} = k^3 \cdot V = \left(\frac{1}{2}\right)^3 \cdot V = \frac{1}{8} V
$$

3. Cała reszta należy do dolnej części:

$$
V_{\text{dół}} = V - \frac{1}{8} V = \frac{7}{8} V = 87{,}5\%\, V
$$

Aż $87{,}5\%$ objętości ostrosłupa mieści się w jego dolnej połowie wysokości, a górna połowa to zaledwie jedna ósma!

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Zmiana procentowa w sześcianie'
prompt: 'Pole powierzchni całkowitej sześcianu zwiększyło się o $44\%$. O ile procent zwiększyła się długość jego krawędzi, a o ile procent wzrosła jego objętość?'
hint: 'Wzrost pola o $44\%$ oznacza, że nowe pole stanowi $1{,}44$ starego pola, czyli $k^2 = 1{,}44$. Wyznacz $k$, a potem $k^3$.'
answer: |
  Skoro $k^2 = 1 + 0{,}44 = 1{,}44$, to skala liniowa wynosi:
  $k = \sqrt{1{,}44} = 1{,}2$.

  Oznacza to, że długość krawędzi zwiększyła się o **$20\%$**.

  Objętość wzrosła $k^3$ razy:
  $k^3 = 1{,}2^3 = 1{,}728$.

  Zatem objętość sześcianu wzrosła aż o **$72{,}8\%$**.
```

```reveal
title: 'Zadanie 2: Stożkowy kieliszek napełniony do 2/3 wysokości'
prompt: 'Kieliszek w kształcie stożka (czubkiem w dół) mieści po brzegi $270\text{ ml}$ soku. Nalano do niego soku do $\frac{2}{3}$ jego wysokości. Ile mililitrów soku znajduje się w kieliszku?'
hint: 'Stożek utworzony przez sok jest podobny do całego stożka kieliszka w skali $k = \frac{2}{3}$. Policz $k^3$!'
answer: |
  Skala podobieństwa stożka soku do całego kieliszka wynosi $k = \frac{2}{3}$.

  Stosunek objętości wynosi:
  $k^3 = \left(\frac{2}{3}\right)^3 = \frac{8}{27}$.

  Ilość soku w kieliszku:
  $V_{\text{soku}} = \frac{8}{27} \cdot 270\text{ ml} = 8 \cdot 10\text{ ml} = 80\text{ ml}$.

  Choć kieliszek wygląda na napełniony w dwóch trzecich wysokości, w środku jest **mniej niż jedna trzecia** całej pojemności!
```

## Ćwiczenie aktywne: Dopasuj skalę do skutku

```match
title: Skala k, k² czy k³?
task: 'Dopasuj informację o zmianie w bryle podobnej do jej dokładnej konsekwencji.'
pairs:
  - { left: 'Każdą krawędź powiększono $3$ razy', right: 'Objętość wzrosła $27$ razy' }
  - { left: 'Pole powierzchni wzrosło $16$ razy', right: 'Wysokość wzrosła $4$ razy' }
  - { left: 'Objętość wzrosła $64$ razy', right: 'Pole powierzchni wzrosło $16$ razy' }
  - { left: 'Makieta wykonana w skali $1 : 10$', right: 'Objętość makiety jest $1000$ razy mniejsza' }
  - { left: 'Każdy wymiar zwiększono o $10\%$ ($k = 1{,}1$)', right: 'Objętość wzrosła o $33{,}1\%$' }
```

## Sprawdź się

```quiz
title: Quiz – prawo kwadratu i sześcianu
questions:
  - question: 'Architekt zbudował z tego samego drewna makietę domku w skali $1 : 10$. Ile razy mniej farby zużyje na pomalowanie makiety i ile razy mniej będzie ona ważyć niż prawdziwy domek?'
    options:
      - text: '$100$ razy mniej farby i $1000$ razy mniej waży'
        correct: true
      - text: '$10$ razy mniej farby i $100$ razy mniej waży'
        feedback: 'Farba pokrywa powierzchnię (2D $\implies 10^2 = 100$ razy mniej), a masa zależy od objętości (3D $\implies 10^3 = 1000$ razy mniej).'
      - text: '$100$ razy mniej farby i $100$ razy mniej waży'
        feedback: 'Powierzchnia skaluje się z kwadratem ($10^2 = 100$), ale objętość i masa z **sześcianem** ($10^3 = 1000$)!'
    explanation: 'Dla skali liniowej $1 : 10$ pola maleją $10^2 = 100$ razy, a objętości i masy (dla tego samego materiału) maleją $10^3 = 1000$ razy.'
  - question: 'Stosunek objętości dwóch podobnych stożków wynosi $8 : 27$. Jaki jest stosunek ich pól powierzchni całkowitej?'
    options:
      - text: '$4 : 9$'
        correct: true
      - text: '$2 : 3$'
        feedback: '$2 : 3$ to skala liniowa $k = \sqrt[3]{\frac{8}{27}}$ (stosunek wysokości i promieni). Aby otrzymać stosunek pól, trzeba ją jeszcze podnieść do kwadratu!'
      - text: '$64 : 729$'
        feedback: 'Nie podnosimy stosunku objętości do kwadratu – najpierw wracamy przez pierwiastek sześcienny do skali $k = \frac{2}{3}$, a dopiero potem liczymy $k^2 = \frac{4}{9}$.'
    explanation: 'Z równości $k^3 = \frac{8}{27}$ mamy $k = \frac{2}{3}$, więc stosunek pól powierzchni wynosi $k^2 = \left(\frac{2}{3}\right)^2 = \frac{4}{9}$.'
  - question: 'Dlaczego według prawa kwadratu i sześcianu 20-metrowa mrówka powiększona proporcjonalnie ze zwykłej mrówki załamałaby się pod własnym ciężarem?'
    options:
      - text: 'Bo jej masa rośnie z sześcianem skali ($k^3$), a wytrzymałość nóg zależy od pola ich przekroju i rośnie tylko z kwadratem skali ($k^2$).'
        correct: true
      - text: 'Bo jej pole powierzchni rośnie szybciej niż jej objętość.'
        feedback: 'Jest dokładnie odwrotnie! Przy powiększaniu ($k > 1$) objętość ($k^3$) rośnie znacznie szybciej niż powierzchnia ($k^2$).'
      - text: 'Bo długość jej nóg rośnie szybciej niż masa.'
        feedback: 'Długość nóg rośnie tylko liniowo ($k$), a masa rośnie aż z trzecią potęgą ($k^3$).'
    explanation: 'Przy powiększeniu $k$-krotnym masa rośnie $k^3$ razy, a przekrój poprzeczny nóg tylko $k^2$ razy, więc naprężenie w nogach rośnie $k$ razy.'
  - question: 'Ile ołowianych kulek o promieniu $3\text{ cm}$ trzeba przetopić (bez strat), aby odlać jedną pełną kulę o promieniu $6\text{ cm}$?'
    options:
      - text: '$8$'
        correct: true
      - text: '$2$'
        feedback: 'Dwukrotnie większy promień ($k = 2$) nie oznacza dwukrotnie większej objętości – kula rośnie w trzech wymiarach naraz!'
      - text: '$4$'
        feedback: '$2^2 = 4$ to stosunek pól powierzchni obu kul. Do przetopienia metalu liczy się **objętość**, która rośnie $2^3 = 8$ razy.'
    explanation: 'Wszystkie kule są do siebie podobne. Skala promieni to $k = \frac{6}{3} = 2$, więc objętość dużej kuli jest $2^3 = 8$ razy większa od objętości małej kulki.'
```

## Podsumowanie

- **Prawo kwadratu i sześcianu ($k$, $k^2$, $k^3$):** gdy wszystkie wymiary bryły mnożysz przez $k$, to długości i obwody rosną $k$ razy, pola powierzchni (farba, skóra, blacha) $k^2$ razy, a objętości i masy (dla tego samego materiału) aż $k^3$ razy.
- **Most przez skalę $k$:** żeby przejść od stosunku objętości do stosunku pól (lub odwrotnie), zawsze najpierw oblicz skalę liniową ($k = \sqrt[3]{V_2/V_1}$ albo $k = \sqrt{P_2/P_1}$), a dopiero potem podnieś ją do szukanej potęgi.
- **Przekrój równoległy do podstawy w ostrosłupie i stożku:** górna odcięta bryła jest zawsze podobna do całej bryły, więc już w połowie wysokości kryje tylko $\frac{1}{8}$ objętości (a dolna połowa aż $\frac{7}{8}$!).
- **Zmiany procentowe:** zwiększenie wszystkich wymiarów o $p\%$ to skala $k = 1 + \frac{p}{100}$ (np. $+20\% \implies k = 1{,}2 \implies P$ rośnie o $44\%$, a $V$ o $72{,}8\%$).
- **Przyroda i inżynieria:** stosunek powierzchni do objętości maleje jak $\frac{1}{k}$ – dlatego małe ssaki błyskawicznie tracą ciepło, wielkie zwierzęta muszą mieć grube nogi i radiatory ciepła, a makieta $1:10$ waży aż $1000$ razy mniej niż oryginał.
