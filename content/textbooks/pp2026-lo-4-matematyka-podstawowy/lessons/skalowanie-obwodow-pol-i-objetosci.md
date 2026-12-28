---
title: "Skala k, k² i k³: dlaczego dwukrotnie większa bryła waży aż osiem razy więcej?"
requirements: ["VIII.9", "X.6"]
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

W starych filmach science fiction promieniowanie powiększa centymetrową mrówkę do rozmiarów $20\text{-metrowego}$ potwora. W prawdziwym świecie taki olbrzym złamałby sobie nogi pod własnym ciężarem w ułamku sekundy! Nie chodzi tu o materiał **egzoszkieletu** (zewnętrznego pancerza owadów), lecz o **prawo kwadratu i sześcianu**, opisane w $1638$ roku przez włoskiego fizyka i astronoma **Galileusza**.

To prawo rządzi architekturą makiet, projektowaniem naczyń i opakowań, rozmiarami zwierząt oraz popularnymi zadaniami maturalnymi z przekrojami brył. W tej lekcji poznasz zasady skalowania $k$, $k^2$ i $k^3$, dzięki którym błyskawicznie obliczysz zmianę pola, objętości i masy bez znajomości szczegółowych wymiarów bryły.

```recap
title: Zanim zaczniesz – trzy umiejętności, na których budujemy skalowanie
prompt: Prawa skali w przestrzeni 3D rozszerzają podobieństwo figur płaskich i korzystają z potęg oraz pierwiastków drugiego i trzeciego stopnia. Otwórz wybraną kartę, aby odświeżyć podstawy.
tabs:
  - label: Figury podobne w planimetrii
    text: 'W figurach podobnych w skali $k$ każdy odcinek rośnie $k$ razy, a pole powierzchni – $k^2$ razy.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
  - label: Pola i objętości brył
    text: 'Objętość mierzy przestrzeń wewnątrz bryły (w jednostkach sześciennych), a pole powierzchni całkowitej – jej zewnętrzną powłokę (w jednostkach kwadratowych).'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
  - label: Pierwiastki kwadratowe i sześcienne
    text: 'Z równości $k^2 = a$ odzyskujemy skalę przez $k = \sqrt{a}$, a z równości $k^3 = b$ – przez pierwiastek trzeciego stopnia $k = \sqrt[3]{b}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
```

## Głębokie „dlaczego?”: Sześcian z kostek cukru w 1D, 2D i 3D

Zacznijmy od dwóch pojęć. **Bryły podobne** mają identyczny kształt – jedna powstaje z drugiej przez proporcjonalne powiększenie lub pomniejszenie w **każdym z trzech kierunków** (szerokości, głębokości i wysokości). **Skala podobieństwa $k$** to liczba dodatnia mówiąca, ile razy każdy odcinek nowej bryły jest dłuższy od odpowiadającego mu odcinka w oryginale (dla $k > 1$ bryła rośnie, a dla $0 < k < 1$ maleje).

Wyobraź sobie kostkę cukru o krawędzi $1\text{ cm}$. Powiększ wszystkie jej wymiary w skali **$k = 2$** (dwukrotnie), a potem **$k = 3$** (trzykrotnie), i policz krawędź, kwadraciki ścian oraz liczbę kostek w środku:

```scene
model: matematyka/skalowanie-bryl-podobnych
title: Kostki cukru w skali k
caption: 'Po lewej kostka o krawędzi $1\ \text{cm}$, po prawej sześcian $k$ razy większy w każdym kierunku. Wyróżniaj po kolei długość, pole i objętość, a „Rozsuń kostki” pokaże też kostki ze środka.'
height: 440
params: { tryb: kostki }
controls:
  - { id: k, label: Skala k, type: slider, min: 1, max: 4, step: 1, value: 2 }
  - id: pokaz
    label: Wyróżnij
    type: choice
    value: wszystko
    options:
      - { value: krawedz, label: 'długość (1D)' }
      - { value: sciany, label: 'pole (2D)' }
      - { value: kostki, label: 'objętość (3D)' }
      - { value: wszystko, label: bez wyróżnienia }
  - { id: rozsun, label: Rozsuń kostki, type: slider, min: 0, max: 100, step: 10, value: 0 }
steps:
  - title: Oryginał i powiększenie
    text: 'Kostka cukru ma krawędź $1\ \text{cm}$. Obok stoi sześcian w skali $k = 2$: jego szerokość, głębokość i wysokość są $2$ razy większe.'
    state: { k: 2, pokaz: wszystko, rozsun: 0 }
  - title: 1D – długość rośnie k razy
    text: 'Krawędź ma teraz $2\ \text{cm}$ – kreski co $1\ \text{cm}$ dzielą ją na $2$ odcinki. Każda długość i każdy obwód mnoży się przez $k$.'
    state: { k: 2, pokaz: krawedz, rozsun: 0 }
  - title: 2D – pole rośnie k² razy
    text: 'Ściana rośnie **i** w szerokość, **i** w wysokość, więc mieści $2 \cdot 2 = 4$ kwadraciki. Na sześciu ścianach jest ich $6 \cdot 4 = 24$ zamiast $6$.'
    state: { k: 2, pokaz: sciany, rozsun: 0 }
  - title: 3D – objętość rośnie k³ razy
    text: 'Po rozsunięciu widać $2 \cdot 2 \cdot 2 = 8$ kostek – także te, których nie widać z zewnątrz. Z tego samego cukru masa też rośnie $8$ razy.'
    state: { k: 2, pokaz: kostki, rozsun: 60 }
  - title: Skala k = 3
    text: 'Krawędź $\times 3$, pole $\times 9$ ($54$ kwadraciki), objętość $\times 27$ ($27$ kostek). Mnożniki $k$, $k^2$, $k^3$ rozjeżdżają się coraz szybciej.'
    state: { k: 3, pokaz: kostki, rozsun: 40 }
  - title: Twoja kolej
    text: 'Ustaw $k = 4$. Ile kostek będzie w środku i na zewnątrz razem? Policz po rozsunięciu warstw, a potem porównaj z $4^3$.'
    state: { k: 4, pokaz: kostki, rozsun: 0, wynik: false }
parts:
  - id: oryginal
    name: Oryginał
    text: 'Kostka $1\ \text{cm} \times 1\ \text{cm} \times 1\ \text{cm}$: pole powierzchni $6\ \text{cm}^2$, objętość $1\ \text{cm}^3$.'
  - id: powiekszenie
    name: Sześcian w skali k
    text: 'Każdy odcinek jest $k$ razy dłuższy niż w oryginale. Dla całkowitego $k$ składa się z $k^3$ kostek, a na jego ścianach leży $6k^2$ kwadracików.'
  - id: krawedz
    name: Krawędź (1D)
    text: 'Jeden wymiar – jeden czynnik $k$. Tak samo rosną obwody, przekątne i wysokości.'
  - id: obliczenia
    name: Mnożniki
    text: 'Długość $\times k$, pole $\times k^2$, objętość $\times k^3$ – liczone z ustawionej skali.'
```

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
- **Pola powierzchni (2D – dwa wymiary):** każda ściana rośnie na szerokość ($k$ razy) i na wysokość ($k$ razy), więc jej pole rośnie **$k \cdot k = k^2$ razy**. Tyle razy więcej potrzeba farby, papieru albo blachy.
- **Objętość i masa (3D – trzy wymiary):** wnętrze rośnie w trzech kierunkach, więc liczba małych kostek rośnie **$k \cdot k \cdot k = k^3$ razy**. Jeśli bryły zrobiono z materiału o tej samej **gęstości** (masie przypadającej na jednostkę objętości), masa też rośnie $k^3$ razy!

Dlaczego ta zasada działa dla **każdego** kształtu – kul, stożków, rzeźb i żywych organizmów, a nie tylko dla sześcianów? Każdą bryłę można podzielić w myślach na miliony mikroskopijnych sześcianików. Po powiększeniu bryły w skali $k$ każdy taki klocek rośnie $k$ razy wzdłuż każdej z trzech osi, więc suma pól ścianek rośnie $k^2$ razy, a suma objętości dokładnie $k^3$ razy.

```callout
kind: definicja
title: Prawa podobieństwa brył w skali k > 0
text: |
  Jeśli bryła $B_2$ jest podobna do bryły $B_1$ w skali $k$ (każdy odcinek w $B_2$ jest $k$ razy większy niż odpowiadający mu odcinek w $B_1$), to:
  - stosunek długości i obwodów wynosi $\frac{d_2}{d_1} = k$,
  - stosunek pól powierzchni i pól przekrojów wynosi $\frac{P_2}{P_1} = k^2$,
  - stosunek objętości (i mas przy tym samym materiale) wynosi $\frac{V_2}{V_1} = k^3$.

  W drugą stronę: znając stosunek pól, wyznaczasz skalę $k = \sqrt{\frac{P_2}{P_1}}$, a znając stosunek objętości – wyznaczasz $k = \sqrt[3]{\frac{V_2}{V_1}}$.
```

## Jak skala k, k² i k³ rządzi makietami, zwierzętami i Twoją kuchnią

Skala podobieństwa $k$ wcale nie musi być liczbą całkowitą. Gdy architekt buduje makietę w skali $1 : 10$, każdy wymiar mnoży przez ułamek $k = 0{,}1$, a gdy producent zwiększa wszystkie wymiary opakowania o $20\%$, stosuje skalę $k = 1{,}2$ ($120\%$ długości początkowej). Przetestuj dowolne skale na interaktywnym modelu:

```scene
model: matematyka/skalowanie-bryl-podobnych
title: Mnożniki dla dowolnej skali
caption: 'Skala nie musi być liczbą całkowitą. Przesuń suwak i porównaj trzy mnożniki; przełącznik pokazuje zmianę w procentach.'
height: 420
params: { tryb: kostki, pokaz: wszystko }
controls:
  - { id: k, label: Skala k, type: slider, min: 0.1, max: 3, step: 0.1, value: 1.2 }
  - { id: procent, label: Zmiana w procentach, type: toggle, value: true }
  - { id: stosunek, label: 'Pole : objętość', type: toggle, value: false }
steps:
  - title: Wymiary większe o 20%
    text: 'Skala $k = 1{,}2$. Krawędź rośnie o $20\%$, ale pole o $44\%$ ($1{,}2^2 = 1{,}44$), a objętość aż o $72{,}8\%$ ($1{,}2^3 = 1{,}728$).'
    state: { k: 1.2, procent: true, stosunek: false }
  - title: Większe o połowę
    text: 'Skala $k = \frac{3}{2}$: pole $\times \frac{9}{4}$, objętość $\times \frac{27}{8}$. Właśnie ten most wykorzystasz w Przykładzie 1: stosunek objętości $\frac{54}{16} = \frac{27}{8}$ prowadzi do $k = \frac{3}{2}$, a potem do pola $\times \frac{9}{4}$.'
    state: { k: 1.5, procent: false, stosunek: false }
  - title: 'Makieta 1 : 10'
    text: 'Skala $k = 0{,}1$: makieta jest $10$ razy niższa, potrzebuje $100$ razy mniej farby, a z tego samego materiału waży $1000$ razy mniej.'
    state: { k: 0.1, procent: false, stosunek: false }
  - title: Powierzchnia do objętości
    text: 'Dla sześcianu pole : objętość $= \frac{6k^2}{k^3} = \frac{6}{k}$. Im większe $k$, tym mniej powierzchni przypada na każdy centymetr sześcienny – dlatego słoń trudniej oddaje ciepło niż ryjówka.'
    state: { k: 3, procent: false, stosunek: true }
  - title: Twoja kolej
    text: 'Ustaw $k = 2$, a potem $k = 0{,}5$. O ile procent zmienia się wtedy objętość? Sprawdź z przełącznikiem procentów.'
    state: { k: 2, procent: false, stosunek: false }
parts:
  - id: powiekszenie
    name: Sześcian w skali k
    text: 'Gładki sześcian o krawędzi $k\ \text{cm}$ – przy skali niecałkowitej nie składa się z pełnych kostek, ale mnożniki działają tak samo.'
  - id: oryginal
    name: Oryginał
    text: 'Kostka $1\ \text{cm}$ – punkt odniesienia dla wszystkich mnożników.'
  - id: obliczenia
    name: Mnożniki
    text: 'Gdy $k$ jest ułamkiem $\frac{p}{q}$, panel podaje też ułamki $\frac{p^2}{q^2}$ i $\frac{p^3}{q^3}$.'
```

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
2. **Katastrofa 20-metrowej mrówki:** powiększenie centymetrowej mrówki do $20\text{ m}$ to skala $k = 2000$. Masa mrówki (objętość) rośnie $2000^3 = 8\,000\,000\,000$ ($8$ miliardów) razy! Tymczasem wytrzymałość nóg zależy od **pola ich przekroju poprzecznego** (powierzchni przecięcia w poprzek nogi), więc rośnie tylko $2000^2 = 4\,000\,000$ razy. Nacisk na każdy milimetr kwadratowy nogi wzrasta $2000$ razy! Dlatego wielkie zwierzęta – słonie i dinozaury – mają nogi grube jak kolumny.
3. **Dlaczego ryjówka je bez przerwy, a słoń ma wielkie uszy-chłodnice?** Ciepło powstaje w **objętości** ciała (rośnie jak $k^3$), ale ucieka przez **powierzchnię** skóry (rośnie jak $k^2$). Spójrz na stosunek powierzchni do objętości:

   $$
   \frac{\text{powierzchnia}}{\text{objętość}} \propto \frac{k^2}{k^3} = \frac{1}{k}
   $$

   Im mniejsze zwierzę, tym większą ma powierzchnię względem swojej małej masy – ryjówka traci ciepło błyskawicznie i musi jeść niemal bez przerwy. Wielki słoń afrykański ma odwrotny problem i grozi mu przegrzanie. Jego duże, cienkie, bogato ukrwione uszy działają jak radiatory, zwiększając powierzchnię oddawania ciepła bez dokładania dużej objętości.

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

```derivation
title: 'Przykład 1 – Przejście z objętości na pole powierzchni ($V \to k \to P$)'
intro: 'Najpierw ze stosunku objętości wyznaczamy liniową skalę podobieństwa $k$, a dopiero potem podnosimy ją do kwadratu, aby obliczyć pole $P_2$.'
task: 'P_2 = k^2 \cdot P_1'
idea: 'W bryłach podobnych w skali $k$ każde pole rośnie $k^2$ razy, a każda objętość $k^3$ razy. Znamy objętości, więc z $k^3$ najpierw odzyskujemy samą skalę $k$, a dopiero z niej liczymy $k^2$ – mnożnik dla pola.'
steps:
  - text: 'Iloraz objętości większego i mniejszego ostrosłupa:'
    eq: 'k^3 = \frac{54}{16}'
    op: 'Skracamy ułamek przez $2$'
    why: 'Szukamy sześcianów liczb całkowitych: $54$ i $16$ nimi nie są, ale po skróceniu przez $2$ pojawiają się $27 = 3^3$ oraz $8 = 2^3$.'
  - eq: 'k^3 = \frac{27}{8}'
    op: 'Wyciągamy pierwiastek sześcienny'
    why: 'Pierwiastek trzeciego stopnia odwraca podnoszenie do sześcianu: jaka liczba wzięta trzy razy jako czynnik daje $\frac{27}{8}$? Licznik i mianownik osobno: $3 \cdot 3 \cdot 3 = 27$ i $2 \cdot 2 \cdot 2 = 8$.'
  - eq: 'k = \sqrt[3]{\frac{27}{8}} = \frac{3}{2}'
    note: 'W postaci dziesiętnej: $k = 1{,}5$.'
    op: 'Podnosimy skalę do kwadratu – to mnożnik dla pól'
    why: 'Pole to „długość razy długość”: gdy każda długość rośnie $k$ razy, pole rośnie $k \cdot k = k^2$ razy.'
  - eq: 'k^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4}'
    op: 'Mnożymy pole mniejszego ostrosłupa ($P_1 = 36\text{ cm}^2$) przez $k^2$'
  - eq: 'P_2 = \frac{9}{4} \cdot 36\text{ cm}^2'
    op: 'Skracamy: $36 : 4 = 9$'
  - eq: 'P_2 = 9 \cdot 9\text{ cm}^2'
final: 'P_2 = 81\text{ cm}^2'
result: 'Pole powierzchni całkowitej większego ostrosłupa wynosi $P_2 = 81\text{ cm}^2$.'
```

### Przykład 2: Prototyp rzeźby i gotowy pomnik z brązu

**Zadanie:** Rzeźbiarz wykonał z brązu mały prototyp figurki ważący $1{,}2\text{ kg}$ i zużył na jego polakierowanie $40\text{ ml}$ lakieru. Gotowy pomnik ma być podobny do prototypu, a jego pole powierzchni ma być $25$ razy większe. Ile lakieru (tej samej grubości warstwy) potrzeba na pomnik i ile będzie on ważył (odlany z tego samego brązu)?

```derivation
title: 'Przykład 2 – Prototyp rzeźby i gotowy pomnik z brązu'
intro: 'Wiemy, że pole powierzchni pomnika jest $25$ razy większe ($k^2 = 25$). Wyznaczamy ilość lakieru oraz masę odlewu.'
idea: 'Lakier pokrywa powierzchnię, więc rośnie jak pole – $k^2$ razy. Masa przy tym samym brązie rośnie jak objętość – $k^3$ razy; do tego potrzebna jest sama skala $k$, którą odzyskujemy z $k^2 = 25$.'
parts:
  - label: 'a) lakier – rośnie jak pole'
    task: 'V_{\text{lakier}} = k^2 \cdot 40\text{ ml}'
    idea: 'Warstwa lakieru ma tę samą grubość, więc lakieru trzeba tyle razy więcej, ile razy większa jest powierzchnia: $k^2 = 25$.'
    steps:
      - eq: 'V_{\text{lakier}} = 25 \cdot 40\text{ ml}'
    final: 'V_{\text{lakier}} = 1000\text{ ml} = 1\text{ l}'
  - label: 'b) masa pomnika – rośnie jak objętość'
    task: 'm_2 = k^3 \cdot 1{,}2\text{ kg}'
    idea: 'Ten sam brąz to ta sama gęstość: masa rośnie tyle razy co objętość, czyli $k^3$ razy.'
    steps:
      - eq: 'k^2 = 25'
        op: 'Wyciągamy pierwiastek kwadratowy ($k > 0$)'
        why: 'Skala to stosunek długości, więc jest dodatnia: $5 \cdot 5 = 25$. Gotowy pomnik będzie dokładnie $5$ razy wyższy od prototypu.'
      - eq: 'k = \sqrt{25} = 5'
        op: 'Podnosimy do sześcianu – mnożnik objętości'
        why: 'Objętość to „długość razy długość razy długość”: każdy z trzech wymiarów rośnie $5$ razy, więc objętość $5 \cdot 5 \cdot 5$ razy.'
      - eq: 'k^3 = 5^3 = 125'
        op: 'Mnożymy masę prototypu ($1{,}2\text{ kg}$) przez $125$'
    final: 'm_2 = 125 \cdot 1{,}2\text{ kg} = 150\text{ kg}'
result: 'Na pomnik potrzeba $1\text{ l}$ lakieru, a gotowa rzeźba waży aż **$150\text{ kg}$** – jest tylko $5$ razy wyższa, ale $125$ razy cięższa!'
```

### Przykład 3: Przekrój ostrosłupa w połowie wysokości – klasyk maturalny!

**Zadanie:** Ostrosłup przecięto płaszczyzną równoległą do podstawy dokładnie w połowie jego wysokości. Jaką część objętości całego ostrosłupa stanowi dolna część (czyli **ostrosłup ścięty** – bryła pozostała po odcięciu górnego wierzchołka)?

Obejrzyj najpierw to cięcie na modelu 3D (zwróć uwagę, że odcięta górna część jest ostrosłupem podobnym do całości w skali $k = \frac{1}{2}$), a potem sprawdź rachunek:

```scene
model: matematyka/skalowanie-bryl-podobnych
title: Odcięty wierzchołek jest podobny do całości
caption: 'Płaszczyzna równoległa do podstawy odcina u góry mały ostrosłup o wysokości $h = k \cdot H$. Przesuń płaszczyznę suwakiem; „Podnieś” odsuwa odciętą część.'
height: 440
params: { tryb: przekroj }
controls:
  - { id: k, label: 'k = h : H', type: slider, min: 0.1, max: 1, step: 0.1, value: 0.5 }
  - { id: rozsun, label: Podnieś górę, type: slider, min: 0, max: 100, step: 10, value: 0 }
  - id: bryla
    label: Bryła
    type: choice
    value: ostroslup
    options:
      - { value: ostroslup, label: ostrosłup }
      - { value: kieliszek, label: kieliszek (stożek) }
steps:
  - title: Cięcie w połowie wysokości
    text: 'Odcięty ostrosłup ma wysokość $h = \frac{1}{2} H$. Jego krawędzie podstawy i krawędzie boczne też są $2$ razy krótsze – to bryła podobna w skali $k = \frac{1}{2}$.'
    state: { k: 0.5, rozsun: 0, bryla: ostroslup }
  - title: Przekrój – pole k²
    text: 'Kwadrat przekroju ma boki $2$ razy krótsze niż podstawa, więc pole $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ pola podstawy.'
    state: { k: 0.5, rozsun: 50, bryla: ostroslup }
  - title: Objętość – k³
    text: 'Mały ostrosłup ma $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ objętości całości. Na dolną część zostaje $\frac{7}{8}$, czyli $87{,}5\%$.'
    state: { k: 0.5, rozsun: 50, bryla: ostroslup }
  - title: Kieliszek do połowy wysokości
    text: 'To samo działa dla stożka. Sok nalany do połowy wysokości kieliszka tworzy stożek w skali $\frac{1}{2}$ – zajmuje tylko $\frac{1}{8}$ pojemności.'
    state: { k: 0.5, rozsun: 0, bryla: kieliszek }
  - title: Twoja kolej
    text: 'Ustaw $k = 0{,}8$. Kieliszek wygląda na prawie pełny – jaką część pojemności zajmuje sok? Porównaj z panelem.'
    state: { k: 0.8, rozsun: 0, bryla: kieliszek }
parts:
  - id: maly
    name: Odcięta część
    text: 'Mały ostrosłup (albo stożek soku) – podobny do całej bryły w skali $k$, więc ma $k^3$ jej objętości.'
  - id: reszta
    name: Reszta bryły
    text: 'Ostrosłup ścięty (albo pusta część kieliszka): $(1 - k^3)$ objętości całości.'
  - id: przekroj
    name: Przekrój
    text: 'Figura podobna do podstawy w skali $k$ – ma $k^2$ jej pola.'
  - id: wysokosc
    name: Wysokości
    text: 'Niebieska – wysokość całej bryły $H$, zielona – wysokość odciętej części $h = k \cdot H$.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczony z ustawionego $k$; ułamki zwykłe, gdy $k$ jest „ładnym” ułamkiem.'
```

```derivation
title: 'Przykład 3 – Przekrój ostrosłupa w połowie wysokości'
intro: 'Odcięty u góry mały ostrosłup jest podobny do całego ostrosłupa (wszystkie jego wymiary są dwa razy mniejsze).'
task: 'V_{\text{dół}} = V - V_{\text{góra}}'
idea: 'Przecięcie w połowie wysokości to skala $k = \frac{1}{2}$, a objętość bryły podobnej to $k^3$ objętości całej. Dolna część to cały ostrosłup minus odcięta góra.'
steps:
  - eq: 'k = \frac{1}{2}'
    op: 'Objętość górnej części: $k^3$ razy objętość całości'
    why: 'Każdy z trzech wymiarów – długość, szerokość i wysokość – maleje dwa razy, więc objętość maleje $2 \cdot 2 \cdot 2 = 8$ razy.'
  - eq: 'V_{\text{góra}} = \left(\frac{1}{2}\right)^3 \cdot V'
    op: 'Potęgujemy licznik i mianownik: $1^3 = 1$, $2^3 = 8$'
  - eq: 'V_{\text{góra}} = \frac{1}{8} V'
    op: 'Odejmujemy górę od całości'
    why: 'Cały ostrosłup składa się z górnego małego ostrosłupa i dolnego ostrosłupa ściętego – bez części wspólnej, więc dół to całość minus góra.'
  - eq: 'V_{\text{dół}} = V - \frac{1}{8} V'
    op: 'Zapisujemy $V = \frac{8}{8} V$ i odejmujemy ósme części'
final: 'V_{\text{dół}} = \frac{7}{8} V'
result: 'Aż **$\frac{7}{8}$ ($87{,}5\%$)** objętości ostrosłupa mieści się w jego dolnej połowie wysokości, a górna połowa to zaledwie jedna ósma!'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1 – Zmiana procentowa w sześcianie'
prompt: 'Pole powierzchni całkowitej sześcianu zwiększyło się o $44\%$. O ile procent zwiększyła się długość jego krawędzi, a o ile procent wzrosła jego objętość?'
hint: 'Wzrost pola o $44\%$ oznacza, że nowe pole stanowi $1{,}44$ starego pola, czyli $k^2 = 1{,}44$. Wyznacz $k$, a potem $k^3$.'
idea: 'Każde dwa sześciany są podobne. Wzrost pola o $44\%$ to mnożnik $1{,}44$ (całe pole, czyli $100\%$, i jeszcze $44\%$), a pole rośnie $k^2$ razy. Pierwiastek daje skalę $k$ – mnożnik długości krawędzi – a $k^3$ to mnożnik objętości.'
parts:
  - label: 'a) krawędź'
    task: 'k^2 = 1{,}44'
    steps:
      - eq: 'k^2 = 1{,}44'
        op: 'Wyciągamy pierwiastek ($k > 0$)'
        why: '$1{,}2 \cdot 1{,}2 = 1{,}44$. Skala jest stosunkiem długości, więc bierzemy tylko dodatni pierwiastek.'
      - eq: 'k = \sqrt{1{,}44} = 1{,}2'
        op: 'Zamieniamy mnożnik na procenty'
        why: '$1{,}2$ to $120\%$ długości początkowej – ponad całość ($100\%$) jest $20\%$.'
    final: '\text{krawędź wzrosła o } 20\%'
  - label: 'b) objętość'
    task: 'k^3 = 1{,}2^3'
    idea: 'Objętość rośnie $k^3$ razy – każdy z trzech wymiarów sześcianu rośnie $1{,}2$ razy.'
    steps:
      - eq: 'k^3 = 1{,}2^3 = 1{,}44 \cdot 1{,}2 = 1{,}728'
        op: 'Zamieniamy mnożnik na procenty'
        why: '$1{,}728$ to $172{,}8\%$ objętości początkowej – ponad całość ($100\%$) jest $72{,}8\%$.'
    final: '\text{objętość wzrosła o } 72{,}8\%'
result: 'Długość krawędzi zwiększyła się o **$20\%$**, a objętość sześcianu wzrosła aż o **$72{,}8\%$**.'
```

```reveal
title: 'Zadanie 2 – Stożkowy kieliszek napełniony do 2/3 wysokości'
prompt: 'Kieliszek w kształcie stożka (czubkiem w dół) mieści po brzegi $270\text{ ml}$ soku. Nalano do niego soku do $\frac{2}{3}$ jego wysokości. Ile mililitrów soku znajduje się w kieliszku?'
hint: 'Stożek utworzony przez sok jest podobny do całego stożka kieliszka w skali $k = \frac{2}{3}$. Policz $k^3$!'
idea: 'Powierzchnia płynu jest równoległa do brzegu kieliszka, więc sok tworzy mniejszy stożek podobny do całego. Sięga do $\frac{2}{3}$ wysokości – skala to $k = \frac{2}{3}$, a objętość bryły podobnej to $k^3$ objętości całej.'
steps:
  - eq: 'k = \frac{2}{3}'
    op: 'Podnosimy do sześcianu – mnożnik objętości'
    why: 'Promień lustra soku i głębokość soku to $\frac{2}{3}$ pełnych wymiarów. Objętość zależy od trzech wymiarów, więc stanowi $\frac{2}{3} \cdot \frac{2}{3} \cdot \frac{2}{3}$ pełnej pojemności.'
  - eq: 'k^3 = \left(\frac{2}{3}\right)^3 = \frac{8}{27}'
    op: 'Mnożymy pełną pojemność kieliszka przez $\frac{8}{27}$'
  - eq: 'V_{\text{soku}} = \frac{8}{27} \cdot 270\text{ ml}'
    op: 'Skracamy: $270 : 27 = 10$'
  - eq: 'V_{\text{soku}} = 8 \cdot 10\text{ ml}'
final: 'V_{\text{soku}} = 80\text{ ml}'
result: 'W kieliszku znajduje się **$80\text{ ml}$** soku – choć sięga do dwóch trzecich wysokości, w środku jest mniej niż jedna trzecia całej pojemności!'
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
        feedback: 'Farba pokrywa powierzchnię (2D – $10^2 = 100$ razy mniej), a masa zależy od objętości (3D – $10^3 = 1000$ razy mniej).'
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
        feedback: 'Nie podnosimy stosunku objętości do kwadratu – najpierw przez pierwiastek sześcienny wyznaczamy skalę liniową $k$, a dopiero potem podnosimy ją do kwadratu.'
    explanation: |
      Z danych o stosunku objętości zapisujemy trzecią potęgę skali podobieństwa:

      $$
      k^3 = \frac{8}{27}
      $$

      Wyciągamy pierwiastek sześcienny, aby wyznaczyć skalę liniową:

      $$
      k = \sqrt[3]{\frac{8}{27}} = \frac{2}{3}
      $$

      Stosunek pól powierzchni jest równy kwadratowi skali:

      $$
      k^2 = \left(\frac{2}{3}\right)^2 = \frac{4}{9}
      $$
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
    explanation: |
      Wszystkie kule są do siebie podobne. Obliczamy skalę promieni:

      $$
      k = \frac{6}{3} = 2
      $$

      Stosunek objętości wynosi $k^3$:

      $$
      k^3 = 2^3 = 8
      $$

      Objętość dużej kuli jest więc $8$ razy większa od objętości małej kulki.
```

## Podsumowanie

- **Prawo kwadratu i sześcianu ($k$, $k^2$, $k^3$):** gdy wszystkie wymiary bryły mnożysz przez $k$, długości i obwody rosną $k$ razy, a pola powierzchni $k^2$ razy. Objętości oraz masy (dla tego samego materiału) rosną aż $k^3$ razy.
- **Most przez skalę $k$:** żeby przejść od stosunku objętości do stosunku pól (lub odwrotnie), zawsze najpierw oblicz skalę liniową ($k = \sqrt[3]{V_2/V_1}$ albo $k = \sqrt{P_2/P_1}$), a dopiero potem podnieś ją do szukanej potęgi.
- **Przekrój równoległy do podstawy w ostrosłupie i stożku:** górna odcięta bryła jest zawsze podobna do całej bryły, więc już w połowie wysokości kryje tylko $\frac{1}{8}$ objętości (a dolna połowa aż $\frac{7}{8}$!).
- **Zmiany procentowe:** zwiększenie wszystkich wymiarów o $p\%$ to skala $k = 1 + \frac{p}{100}$ (np. przy wzroście wymiarów o $20\%$ mamy $k = 1{,}2$, więc pole rośnie o $44\%$, a objętość aż o $72{,}8\%$).
- **Przyroda i inżynieria:** stosunek powierzchni do objętości maleje jak $\frac{1}{k}$. Dlatego małe ssaki szybko tracą ciepło, wielkie zwierzęta potrzebują grubych nóg i radiatorów ciepła, a makieta $1:10$ waży $1000$ razy mniej niż oryginał.
