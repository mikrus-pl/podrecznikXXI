---
title: "Temperatura, równowaga termiczna oraz skale Celsjusza i Kelvina"
requirements: ["IV.1", "IV.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest temperatura i dlaczego zmysł dotyku potrafi nas zmylić,'
  - 'opiszesz stan równowagi termicznej i wyjaśnisz, dlaczego termometr potrzebuje chwili na pomiar,'
  - 'wyjaśnisz, czym jest zero bezwzględne i jak zbudowane są skale Celsjusza oraz Kelvina,'
  - 'przeliczysz temperaturę ze skali Celsjusza na skalę Kelvina i odwrotnie oraz porównasz różnice temperatur.'
keywords: [temperatura, równowaga termiczna, termometr, skala Celsjusza, skala Kelvina, kelwin, zero bezwzględne, różnica temperatur]
---

## Trzy miski wody i podstępne dłonie

Wyobraź sobie zimowy poranek. Wracasz ze spaceru ze zmarzniętymi rękami, zanurzasz dłonie w wodzie stojącej w pokoju (ma około $20\ ^\circ\text{C}$) i masz wrażenie, że woda jest całkiem ciepła. A kiedy latem z gorącego słońca wejdziesz do tego samego pokoju, dokładnie taka sama woda o temperaturze $20\ ^\circ\text{C}$ wydaje się wyraźnie zimna. Jak to możliwe?

Możesz to sprawdzić prostym domowym doświadczeniem z trzema miskami wody:
- w pierwszej misce jest woda **ciepła** (około $40\ ^\circ\text{C}$, przyjemna, ale nie parząca),
- w drugiej – woda **letnia** (około $22\ ^\circ\text{C}$, pokojowa),
- w trzeciej – woda **zimna** (około $8\ ^\circ\text{C}$, prosto z kranu z kilkoma kostkami lodu).

Włóż jednocześnie lewą dłoń do wody ciepłej, a prawą do wody zimnej i potrzymaj je tak przez minutę. Następnie wyjmij obie dłonie i natychmiast zanurz je razem w środkowej misce z wodą letnią. Stanie się coś zaskakującego: **lewa dłoń wyraźnie poczuje chłód, a prawa – przyjemne ciepło**, chociaż obie znajdują się w tej samej wodzie!

Dlaczego zmysł dotyku tak łatwo daje się oszukać? Receptory w naszej skórze nie działają jak przyrząd pomiarowy. Nie mierzą one rzeczywistego stanu nagrzania wody, lecz rejestrują przede wszystkim to, **w którą stronę płynie energia i jak szybko zmienia się temperatura skóry**:
- z rozgrzanej lewej dłoni energia ucieka do letniej wody, więc mózg dostaje sygnał: „zimno!”,
- do schłodzonej prawej dłoni energia napływa z tej samej letniej wody, więc mózg odczytuje: „ciepło!”.

Właśnie dlatego w nauce i w codziennych pomiarach nie możemy ufać wyłącznie wrażeniom dotyku. Potrzebujemy obiektywnej wielkości fizycznej – **temperatury** – oraz przyrządu do jej pomiaru, czyli termometru.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy pomiaru
prompt: Jeśli chcesz odświeżyć wiadomości o wielkościach fizycznych, jednostkach SI i termometrze, rozwiń kartę.
tabs:
  - label: Wielkość fizyczna i termometr
    text: 'Wynik każdego pomiaru składa się z **liczby i jednostki** (np. $21\ ^\circ\text{C}$). Do pomiaru temperatury służy **termometr**, a jednostką temperatury w układzie SI jest **kelwin** ($\text{K}$).'
    link: /lekcja/pp2025-sp-7-fizyka/przyrzady-pomiarowe
    linkLabel: Wróć do lekcji o przyrządach pomiarowych
  - label: Jak to się łączy?
    text: 'Dziś sprawdzimy, co dokładnie mierzy termometr, dlaczego musi chwilę odczekać na wynik oraz jak łączy się codzienna skala Celsjusza ze skalą Kelvina z układu SI.'
```

## Czym jest temperatura i czym jest równowaga termiczna?

Na co dzień mówimy, że zupa jest gorąca, woda w jeziorze chłodna, a lód zimny. W fizyce te wrażenia zastępuje jedna konkretna wielkość fizyczna: **temperatura** (symbol **$t$** dla skali Celsjusza albo **$T$** dla skali Kelvina – od angielskiego *temperature*). Jakościowo temperatura opisuje **stopień nagrzania ciała**.

Co kryje się za tym głębiej, w skali niewidocznych gołym okiem drobin? Każde ciało składa się z miliardów miliardów cząsteczek, które bez przerwy znajdują się w nieuporządkowanym, chaotycznym ruchu. Im wyższa jest temperatura ciała, tym szybciej i gwałtowniej poruszają się średnio jego cząsteczki. Szczegółowo zajmiemy się tym na następnej lekcji, ale już teraz ta jedna myśl pomoże zrozumieć wszystko, co dzieje się przy styku ciał.

```scene
model: fizyka/rownowaga-termiczna
title: Dwa stykające się ciała
caption: 'Dwa jednakowe klocki z tej samej substancji wymieniają ciepło tylko ze sobą (otoczenie pomijamy). Kółka to cząsteczki – im wyższa temperatura, tym mocniej drgają (drgania narysowano z przesadą). Czas jest umowny.'
height: 470
start: steps
markers: false
params: { tA: 60, tB: 20, czas: 0, przegroda: brak, zagadka: false, odtwarzaj: false }
controls:
  - { id: tA, label: Temperatura początkowa A, type: slider, min: 0, max: 100, step: 5, value: 60, unit: "°C" }
  - { id: tB, label: Temperatura początkowa B, type: slider, min: 0, max: 100, step: 5, value: 20, unit: "°C" }
  - { id: czas, label: Czas od zetknięcia, type: slider, min: 0, max: 120, step: 2, value: 0, unit: s }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Ciało cieplejsze i chłodniejsze
    text: 'Dwa jednakowe klocki właśnie się zetknęły. A ma $60\ ^\circ\text{C}$, B – $20\ ^\circ\text{C}$. Kółka to cząsteczki: w cieplejszym klocku drgają mocniej.'
    state: { tA: 60, tB: 20, czas: 0, zagadka: false, odtwarzaj: false }
  - title: Ciepło płynie od A do B
    text: 'Na styku szybciej drgające cząsteczki A uderzają w wolniejsze cząsteczki B i przekazują im część energii. Ciepło płynie od ciała o wyższej temperaturze do ciała o niższej temperaturze: po $10\ \text{s}$ A ma $53\ ^\circ\text{C}$, a B – $27\ ^\circ\text{C}$.'
    state: { tA: 60, tB: 20, czas: 10, zagadka: false, odtwarzaj: false }
  - title: Coraz wolniej
    text: 'Im mniejsza różnica temperatur, tym cieńsza strzałka – ciepło płynie coraz wolniej. Na wykresie linie obu temperatur zbliżają się do siebie.'
    state: { tA: 60, tB: 20, czas: 40, zagadka: false, odtwarzaj: false }
  - title: Równowaga termiczna
    text: 'Oba klocki mają $40\ ^\circ\text{C}$. To **równowaga termiczna**. Dwie cienkie strzałki oznaczają, że cząsteczki nadal wymieniają energię, ale tyle samo w każdą stronę – wypadkowy przepływ ciepła wynosi zero.'
    state: { tA: 60, tB: 20, czas: 120, zagadka: false, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Teraz A ma $20\ ^\circ\text{C}$, a B – $80\ ^\circ\text{C}$. Przewidź, w którą stronę popłynie ciepło i jaką temperaturę osiągną klocki. Włącz odtwarzanie i sprawdź.'
    state: { tA: 20, tB: 80, czas: 0, zagadka: true, odtwarzaj: false }
parts:
  - id: cialo-a
    name: Klocek A
    text: 'Kółka to cząsteczki. Im wyższa temperatura, tym mocniej drgają.'
  - id: cialo-b
    name: Klocek B
    text: 'Taki sam klocek z tej samej substancji, na początku o innej temperaturze.'
  - id: przeplyw
    name: Przepływ ciepła
    text: 'Kierunek przepływu ciepła – zawsze od ciała cieplejszego do chłodniejszego. Im większa różnica temperatur, tym grubsza strzałka.'
  - id: wykres
    name: Wykres temperatur
    text: 'Linia ciągła – temperatura A, kropkowana – temperatura B. Zbliżają się do siebie najszybciej na początku.'
```

Co następuje, gdy postawisz kubek gorącej herbaty na kuchennym stole albo włożysz zimną metalową łyżeczkę do gorącego kakao?
- Cząsteczki gorącego napoju mają średnio większą energię ruchu niż drgające atomy chłodnej łyżeczki.
- W miejscu styku szybsze cząsteczki uderzają w wolniejsze i przekazują im część swojej energii. Mówimy wtedy, że między ciałami przepływa energia w postaci **ciepła** – zawsze samorzutnie **od ciała o wyższej temperaturze do ciała o niższej temperaturze** (samo z siebie, bez udziału maszyn takich jak lodówka).
- Temperatura cieplejszego ciała maleje, a chłodniejszego rośnie.

Proces ten trwa tylko do chwili, gdy **obie temperatury się zrównają**. Od tego momentu mówimy, że ciała osiągnęły stan **równowagi termicznej** (ang. *thermal equilibrium*).

```callout
kind: definicja
title: Temperatura i równowaga termiczna
text: '**Temperatura** to wielkość fizyczna określająca stopień nagrzania ciała. Gdy dwa stykające się ciała mają **taką samą temperaturę**, znajdują się w stanie **równowagi termicznej** – między nimi nie zachodzi już wypadkowy (netto) przepływ ciepła.'
```

Dlaczego dodajemy słowo „wypadkowy (netto)”? Bo w równowadze termicznej cząsteczki na granicy obu ciał wcale nie zamierają! Nadal bez przerwy się zderzają i wymieniają drobne porcje energii, ale średnio **tyle samo energii przechodzi z pierwszego ciała do drugiego, ile wraca z drugiego do pierwszego**. Bilans wymiany wynosi więc zero – żadne z ciał już nie stygnie i żadne się nie ogrzewa.

Ta sama zasada wyjaśnia rzecz, którą zna każda osoba mierząca sobie gorączkę: **dlaczego z odczytem termometru trzeba chwilę poczekać?**

```steps
title: Jak termometr mierzy temperaturę?
steps:
  - icon: 🌡️
    title: Punkt startu – różne temperatury
    text: 'Wyjmujesz termometr z szafki, gdzie ma temperaturę pokojową (np. $21\ ^\circ\text{C}$), i zanurzasz go w ciepłej wodzie o temperaturze $60\ ^\circ\text{C}$.'
  - icon: 🔥
    title: Przepływ ciepła
    text: 'Woda jest cieplejsza od termometru, więc przekazuje mu energię w postaci ciepła. Temperatura zbiorniczka z cieczą (albo czujnika elektronicznego) zaczyna rosnąć – ciecz w środku rozszerza się i jej słupek w rurce podnosi się.'
  - icon: ⚖️
    title: Osiągnięcie równowagi termicznej
    text: 'Po kilkunastu lub kilkudziesięciu sekundach temperatura termometru zrównuje się z temperaturą wody. Między wodą a termometrem ustaje wypadkowy przepływ ciepła – panuje **równowaga termiczna**.'
  - icon: 👁️
    title: Właściwy odczyt
    text: 'Dopiero gdy wskazanie przestanie się zmieniać, odczytujesz wynik. Termometr pokazuje tak naprawdę **swoją własną temperaturę**, która w równowadze termicznej jest równa temperaturze badanego ciała!'
done: Teraz wiadomo, skąd to czekanie!
```

```callout
kind: uwaga
title: Dlaczego termometr powinien być mały w porównaniu z badanym ciałem?
text: 'Jeśli włożysz duży, zimny termometr do malutkiej ilości gorącej wody (np. do łyżeczki), to zanim osiągną równowagę termiczną, woda odda termometrowi sporą część swojej energii i wyraźnie ostygnie. Termometr wskaże wtedy niższą temperaturę niż ta, którą woda miała na początku! Dlatego czujnik termometru robi się jak najmniejszy, aby jak najmniej wpływał na badane ciało.'
```

## Skala Celsjusza i zagadka zera bezwzględnego

Aby zapisać wynik pomiaru liczbą, potrzebujemy **skali temperatur**. Najlepiej znaną skalą codzienną jest **skala Celsjusza**, zaproponowana w XVIII wieku przez szwedzkiego astronoma Andersa Celsjusza. Jej jednostką jest **stopień Celsjusza** ($^\circ\text{C}$).

Jak ją zbudowano? Wybrano dwa łatwo powtarzalne zjawiska dla czystej wody pod normalnym ciśnieniem atmosferycznym:
- **$0\ ^\circ\text{C}$** – temperatura topnienia lodu (i krzepnięcia wody),
- **$100\ ^\circ\text{C}$** – temperatura wrzenia wody.

Odcinek między tymi dwoma punktami podzielono na $100$ równych części, otrzymując podziałkę co $1\ ^\circ\text{C}$. Podziałkę przedłużono zarówno powyżej $100\ ^\circ\text{C}$, jak i poniżej $0\ ^\circ\text{C}$. Ponieważ zero wybrano tu **umownie** (dla wygody, przy temperaturze topnienia lodu), w skali Celsjusza bez problemu pojawiają się temperatury **ujemne**, na przykład zimowy mróz $-15\ ^\circ\text{C}$ albo temperatura powierzchni Marsa około $-60\ ^\circ\text{C}$.

Tu jednak pojawia się niezwykle ciekawe pytanie: **jak nisko można zejść z temperaturą?** Czy istnieje $-500\ ^\circ\text{C}$ albo $-1000\ ^\circ\text{C}$?

Zastanów się głęboko, **dlaczego nie da się schładzać ciał w nieskończoność**:
- Skoro temperatura wiąże się z tym, jak energicznie poruszają się cząsteczki w ruchu chaotycznym, to obniżanie temperatury polega na **spowalnianiu** tego ruchu i odbieraniu cząsteczkom energii.
- Pomyśl o rowerze jadącym z prędkością $30\ \text{km/h}$. Możesz hamować do $20\ \text{km/h}$, potem do $5\ \text{km/h}$, aż wreszcie do $0\ \text{km/h}$ – do całkowitego zatrzymania. Nie da się jednak jechać wolniej niż w bezruchu!
- W świecie atomów i cząsteczek obowiązuje podobna granica: istnieje absolutne dno, w którym nie da się już odebrać cząsteczkom ani odrobiny więcej energii ruchu cieplnego. Ich ruch osiąga minimalny stan dopuszczany przez prawa przyrody.

Tę najniższą możliwą temperaturę we wszechświecie nazywamy **zerem bezwzględnym** (ang. *absolute zero*). W skali Celsjusza wypada ono dokładnie w punkcie **$-273{,}15\ ^\circ\text{C}$**. Niższej temperatury po prostu nie ma – nie da się niczego schłodzić do $-300\ ^\circ\text{C}$, bo cząsteczki nie mają już z czego oddawać energii ruchu cieplnego!

```callout
kind: ciekawostka
title: Czy komukolwiek udało się osiągnąć zero bezwzględne?
text: 'Zero bezwzględne ($-273{,}15\ ^\circ\text{C}$) jest nieprzekraczalną granicą – prawa fizyki pokazują, że nie można go dokładnie osiągnąć w skończonej liczbie kroków. Naukowcy w laboratoriach potrafią jednak schłodzić chmury atomów za pomocą laserów do zaledwie miliardowych części stopnia powyżej zera bezwzględnego! Dla porównania: najzimniejsze naturalne miejsca w przestrzeni międzygwiazdowej mają około $-270\ ^\circ\text{C}$, czyli około $3\ \text{K}$.'
```

## Skala Kelvina – skala, w której nie ma minusa

W XIX wieku brytyjski fizyk William Thomson (lord Kelvin) zaproponował skalę, która nie zaczyna się w przypadkowym punkcie topnienia lodu, lecz dokładnie od naturalnego dna przyrody – od **zera bezwzględnego**. Tę skalę nazywamy **skalą Kelvina** lub **skalą bezwzględną**, a jej jednostką jest **kelwin** ($\text{K}$).

```callout
kind: zapamietaj
title: Najważniejsze cechy skali Kelvina
text: |
  - **Kelwin ($\text{K}$)** to podstawowa jednostka temperatury w układzie SI.
  - Przy symbolu $\text{K}$ **nie piszemy kółka stopnia**! Poprawny zapis to **$300\ \text{K}$** (czytamy: „trzysta kelwinów”), a nie „$300\ ^\circ\text{K}$”.
  - Zero w tej skali to **zero bezwzględne**: $0\ \text{K} = -273{,}15\ ^\circ\text{C}$. Dlatego w skali Kelvina **nie ma temperatur ujemnych**.
  - Szerokość jednego kelwina jest **dokładnie taka sama** jak szerokość jednego stopnia Celsjusza: zmiana temperatury o $1\ ^\circ\text{C}$ to dokładnie zmiana o $1\ \text{K}$.
```

Sprawdź w poniższej scenie, jak obie skale są ze sobą powiązane, gdzie wypada zero bezwzględne i jak zachowuje się różnica temperatur.

```scene
model: fizyka/temperatura-i-energia-wewnetrzna
title: Dwie skale obok siebie
caption: 'Lewa oś – stopnie Celsjusza, prawa – kelwiny. Znacznik wskazuje na obu osiach tę samą temperaturę.'
height: 470
start: steps
params: { tryb: skale, t: 20, roznica: false }
controls:
  - { id: t, label: Temperatura, type: slider, min: -280, max: 120, step: 1, value: 20, unit: "°C" }
  - { id: roznica, label: Herbata stygnie z 80 °C do 30 °C, type: toggle, value: false }
steps:
  - title: Skala Celsjusza
    text: 'Lewa oś: $0\ ^\circ\text{C}$ – lód topnieje, $100\ ^\circ\text{C}$ – woda wrze. Te dwa punkty wybrano umownie, więc zdarzają się temperatury ujemne.'
    state: { t: 0, roznica: false }
  - title: W dół, do samego dna
    text: 'Przesuwamy znacznik w dół. Zatrzymuje się na $-273{,}15\ ^\circ\text{C}$: tu chaotycznego ruchu cząsteczek nie da się już bardziej spowolnić. To **zero bezwzględne** – niżej się nie da.'
    state: { t: -280, roznica: false }
  - title: Skala Kelvina zaczyna się od dna
    text: 'Prawa oś zaczyna się właśnie od zera bezwzględnego: $0\ \text{K}$. Topnienie lodu wypada na $273{,}15\ \text{K}$, wrzenie wody na $373{,}15\ \text{K}$.'
    state: { t: 0, roznica: false }
  - title: Przeliczanie
    text: 'Osie są spięte: przesunięte o $273{,}15$, ale z działkami tej samej szerokości. Dla $t = 20\ ^\circ\text{C}$ otrzymujemy $T = 20 + 273{,}15 = 293{,}15\ \text{K}$.'
    state: { t: 20, roznica: false }
  - title: Różnica temperatur
    text: 'Herbata stygnie z $80\ ^\circ\text{C}$ do $30\ ^\circ\text{C}$. Na obu osiach to ten sam odcinek: $\Delta t = 50\ ^\circ\text{C}$ i $\Delta T = 50\ \text{K}$.'
    state: { t: 30, roznica: true }
  - title: Twoja kolej
    text: 'Przesuń znacznik aż na sam dół suwaka. Czy w skali Kelvina zdarzają się liczby ujemne?'
    state: { t: 20, roznica: false }
parts:
  - id: os-celsjusza
    name: Skala Celsjusza
    text: 'Punkty odniesienia: topnienie lodu ($0\ ^\circ\text{C}$) i wrzenie wody ($100\ ^\circ\text{C}$) pod normalnym ciśnieniem.'
  - id: os-kelvina
    name: Skala Kelvina
    text: 'Zaczyna się od zera bezwzględnego. Jednostka SI temperatury, piszemy $\text{K}$ bez kółka stopnia.'
  - id: zero-bezwzgledne
    name: Zero bezwzględne
    text: '$0\ \text{K} = -273{,}15\ ^\circ\text{C}$ – najniższa możliwa temperatura.'
  - id: znacznik
    name: Znacznik temperatury
    text: 'Pokazuje tę samą temperaturę na obu osiach: $T = t + 273{,}15$.'
  - id: roznica
    name: Różnica temperatur
    text: 'Widoczna po włączeniu przełącznika. Ten sam odcinek na obu osiach: $\Delta t = 50\ ^\circ\text{C}$ i $\Delta T = 50\ \text{K}$.'
```

## Przeliczanie między skalami i różnica temperatur

Skoro obie osie mają działki identycznej szerokości, a różnią się wyłącznie przesunięciem zera o $273{,}15$, to przeliczanie między nimi sprowadza się do dodawania albo odejmowania tej jednej liczby:

$$
T[\text{K}] = t[^\circ\text{C}] + 273{,}15
$$

$$
t[^\circ\text{C}] = T[\text{K}] - 273{,}15
$$

W wielu zadaniach szkolnych, gdy temperatury podano w pełnych stopniach, stosuje się także wygodne **przybliżenie do pełnej liczby**:

$$
T[\text{K}] \approx t[^\circ\text{C}] + 273 \qquad \text{oraz} \qquad t[^\circ\text{C}] \approx T[\text{K}] - 273
$$

Kiedy używać dokładnego $273{,}15$, a kiedy $273$? Jeśli w zadaniu występują części dziesiętne lub setne (albo zadanie prosi o wynik dokładny), dodaj lub odejmij $273{,}15$. Gdy liczymy w pamięci dla zaokrąglonych danych (np. „około $20\ ^\circ\text{C}$”), w zupełności wystarczy przybliżenie $+273$, co daje około $293\ \text{K}$.

Poniższa tabela pozwala szybko porównać charakterystyczne temperatury w obu skalach:

| zjawisko lub miejsce | skala Celsjusza ($t$) | skala Kelvina ($T$, dokładnie) | przybliżenie szkolne ($+273$) |
|---|---|---|---|
| zero bezwzględne | $-273{,}15\ ^\circ\text{C}$ | $0\ \text{K}$ | $0\ \text{K}$ |
| wrzenie ciekłego azotu | $-196\ ^\circ\text{C}$ | $77{,}15\ \text{K}$ | $77\ \text{K}$ |
| mroźna zima | $-20\ ^\circ\text{C}$ | $253{,}15\ \text{K}$ | $253\ \text{K}$ |
| topnienie lodu | $0\ ^\circ\text{C}$ | $273{,}15\ \text{K}$ | $273\ \text{K}$ |
| temperatura pokojowa | $20\ ^\circ\text{C}$ | $293{,}15\ \text{K}$ | $293\ \text{K}$ |
| ciało zdrowego człowieka | $36{,}6\ ^\circ\text{C}$ | $309{,}75\ \text{K}$ | $310\ \text{K}$ |
| wrzenie wody | $100\ ^\circ\text{C}$ | $373{,}15\ \text{K}$ | $373\ \text{K}$ |

Zobaczmy teraz na przykładzie, jak przeliczać konkretne temperatury w obie strony – pamiętając o znakach minus przy temperaturach ujemnych!

```derivation
title: Przykład – przeliczanie między skalami Celsjusza i Kelvina
idea: 'Ze stopni Celsjusza na kelwiny dodajemy $273{,}15$, a z kelwinów na stopnie Celsjusza odejmujemy $273{,}15$. Znak minus przy temperaturze ujemnej zostaje w rachunku.'
parts:
  - label: 'a) Zamień temperaturę w domowej zamrażarce ($t = -18\ ^\circ\text{C}$) na kelwiny'
    task: 'T = t + 273{,}15'
    idea: 'Dodajemy $273{,}15$ do liczby ujemnej $-18$ – czyli w praktyce odejmujemy $18$ od $273{,}15$.'
    steps:
      - eq: 'T = -18 + 273{,}15'
        op: 'Obliczamy sumę'
        why: 'Temperatura $-18\ ^\circ\text{C}$ leży o $18$ działek poniżej zera Celsjusza ($273{,}15\ \text{K}$), więc wynik musi być mniejszy niż $273{,}15\ \text{K}$, ale nadal dodatni.'
      - eq: 'T = 255{,}15\ \text{K}'
    final: '-18\ ^\circ\text{C} = 255{,}15\ \text{K} \approx 255\ \text{K}'
  - label: 'b) Zamień temperaturę $T = 310{,}15\ \text{K}$ na stopnie Celsjusza'
    task: 't = T - 273{,}15'
    idea: 'Odejmujemy $273{,}15$ od temperatury podanej w kelwinach.'
    steps:
      - eq: 't = 310{,}15 - 273{,}15'
        op: 'Odejmujemy'
        why: 'Części setne ($0{,}15$) się znoszą, a liczba $310{,}15\ \text{K}$ jest większa niż $273{,}15\ \text{K}$, więc temperatura w skali Celsjusza będzie dodatnia.'
      - eq: 't = 37\ ^\circ\text{C}'
    final: '310{,}15\ \text{K} = 37\ ^\circ\text{C}'
result: 'W skali Kelvina wynik jest zawsze liczbą nieujemną i większą liczbowo o $273{,}15$ niż ta sama temperatura w skali Celsjusza.'
```

A jak przeliczyć **różnicę temperatur** (czyli o ile stopni ciało się ogrzało albo ostygło)? Różnicę oznaczamy grecką literą **$\Delta$** (czytaj: *delta*): $\Delta t$ w skali Celsjusza oraz $\Delta T$ w skali Kelvina.

Ponieważ szerokość jednego stopnia Celsjusza i jednego kelwina jest identyczna, różnica temperatur w obu skalach wyraża się **tą samą liczbą**:

$$
\Delta T = \Delta t
$$

Sprawdźmy to na herbacie ze sceny, która stygnie z $80\ ^\circ\text{C}$ do $30\ ^\circ\text{C}$:
- w skali Celsjusza spadek wynosi $\Delta t = 80\ ^\circ\text{C} - 30\ ^\circ\text{C} = 50\ ^\circ\text{C}$,
- w skali Kelvina te same temperatury to $353{,}15\ \text{K}$ oraz $303{,}15\ \text{K}$, więc spadek wynosi $\Delta T = 353{,}15\ \text{K} - 303{,}15\ \text{K} = 50\ \text{K}$!

```callout
kind: uwaga
title: Najczęstsza pułapka – nie dodawaj 273 do różnicy temperatur!
text: 'Jeśli woda w czajniku ogrzała się **o $50\ ^\circ\text{C}$**, to jej temperatura wzrosła **o $50\ \text{K}$**, a NIE o $323\ \text{K}$! Liczbę $273{,}15$ dodajemy albo odejmujemy wyłącznie wtedy, gdy przeliczamy **konkretną temperaturę** z jednej skali na drugą – nigdy przy samej zmianie (różnicy) temperatur.'
```

## Ćwiczenia

```match
title: Połącz pojęcie lub temperaturę z właściwym opisem
pairs:
  - { left: 'równowaga termiczna', right: 'stan, w którym stykające się ciała mają równą temperaturę i brak przepływu ciepła netto' }
  - { left: 'zero bezwzględne ($0\ \text{K}$)', right: '$-273{,}15\ ^\circ\text{C}$ – najniższa możliwa temperatura we wszechświecie' }
  - { left: '$273{,}15\ \text{K}$', right: 'temperatura topnienia lodu ($0\ ^\circ\text{C}$)' }
  - { left: '$373{,}15\ \text{K}$', right: 'temperatura wrzenia wody pod normalnym ciśnieniem ($100\ ^\circ\text{C}$)' }
  - { left: '$\Delta T = \Delta t$', right: 'różnica temperatur ma tę samą wartość liczbową w kelwinach i w stopniach Celsjusza' }
```

```reveal
title: Zadanie 1 – przeliczanie temperatur dodatnich i ujemnych
prompt: 'Przelicz dokładnie (przyjmując $273{,}15$): a) $25\ ^\circ\text{C}$ na kelwiny, b) $-40\ ^\circ\text{C}$ na kelwiny, c) $200\ \text{K}$ na stopnie Celsjusza, d) $350\ \text{K}$ na stopnie Celsjusza.'
hint: 'Ze skali Celsjusza na kelwiny dodaj $273{,}15$, a z kelwinów na stopnie Celsjusza odejmij $273{,}15$. Zwróć uwagę na minus w podpunktach b) i c).'
parts:
  - label: 'a) $25\ ^\circ\text{C}$ na kelwiny'
    task: 'T = t + 273{,}15'
    steps:
      - eq: 'T = 25 + 273{,}15'
        op: 'Dodajemy'
      - eq: 'T = 298{,}15\ \text{K}'
    final: '25\ ^\circ\text{C} = 298{,}15\ \text{K}'
  - label: 'b) $-40\ ^\circ\text{C}$ na kelwiny'
    task: 'T = t + 273{,}15'
    idea: 'Od $273{,}15$ odejmujemy $40$, ponieważ temperatura leży o $40$ stopni poniżej zera Celsjusza.'
    steps:
      - eq: 'T = -40 + 273{,}15'
        op: 'Obliczamy sumę'
      - eq: 'T = 233{,}15\ \text{K}'
    final: '-40\ ^\circ\text{C} = 233{,}15\ \text{K}'
  - label: 'c) $200\ \text{K}$ na stopnie Celsjusza'
    task: 't = T - 273{,}15'
    idea: 'Ponieważ $200\ \text{K}$ jest poniżej temperatury topnienia lodu ($273{,}15\ \text{K}$), wynik w stopniach Celsjusza musi być ujemny.'
    steps:
      - eq: 't = 200 - 273{,}15'
        op: 'Odejmujemy'
      - eq: 't = -73{,}15\ ^\circ\text{C}'
    final: '200\ \text{K} = -73{,}15\ ^\circ\text{C}'
  - label: 'd) $350\ \text{K}$ na stopnie Celsjusza'
    task: 't = T - 273{,}15'
    steps:
      - eq: 't = 350 - 273{,}15'
        op: 'Odejmujemy'
      - eq: 't = 76{,}85\ ^\circ\text{C}'
    final: '350\ \text{K} = 76{,}85\ ^\circ\text{C}'
result: 'W przybliżeniu szkolnym ($273$) wyniki wynoszą odpowiednio: $298\ \text{K}$, $233\ \text{K}$, $-73\ ^\circ\text{C}$ oraz $77\ ^\circ\text{C}$.'
```

```reveal
title: Zadanie 2 – wiosenne wahanie temperatury
prompt: 'Rano termometr za oknem wskazywał $-6\ ^\circ\text{C}$, a wczesnym popołudniem $12\ ^\circ\text{C}$. a) O ile stopni Celsjusza wzrosła temperatura? b) O ile kelwinów wzrosła temperatura? Sprawdź ten wynik, przeliczając obie temperatury na kelwiny.'
hint: 'Uwaga na przejście przez zero: od $-6\ ^\circ\text{C}$ do $0\ ^\circ\text{C}$ jest $6$ stopni, a potem jeszcze $12$ stopni w górę.'
parts:
  - label: 'a) Wzrost temperatury w stopniach Celsjusza'
    task: '\Delta t = t_2 - t_1'
    idea: 'Odejmujemy temperaturę początkową od końcowej – pamiętając, że odjęcie liczby ujemnej to dodanie liczby przeciwnej.'
    steps:
      - eq: '\Delta t = 12\ ^\circ\text{C} - (-6\ ^\circ\text{C})'
        op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
        why: 'Od $-6\ ^\circ\text{C}$ do $0\ ^\circ\text{C}$ temperatura rośnie o $6\ ^\circ\text{C}$, a od $0\ ^\circ\text{C}$ do $12\ ^\circ\text{C}$ o kolejne $12\ ^\circ\text{C}$.'
      - eq: '\Delta t = 12\ ^\circ\text{C} + 6\ ^\circ\text{C}'
        op: 'Dodajemy'
      - eq: '\Delta t = 18\ ^\circ\text{C}'
    final: '\Delta t = 18\ ^\circ\text{C}'
  - label: 'b) Wzrost temperatury w kelwinach (ze sprawdzeniem)'
    task: '\Delta T = T_2 - T_1'
    idea: 'Różnica temperatur w obu skalach jest równa ($\Delta T = \Delta t = 18\ \text{K}$). Sprawdzimy to, zamieniając obie wartości na kelwiny.'
    steps:
      - text: 'Przeliczamy temperaturę poranną ($t_1 = -6\ ^\circ\text{C}$):'
        eq: 'T_1 = -6 + 273{,}15 = 267{,}15\ \text{K}'
        op: 'Przeliczamy temperaturę popołudniową ($t_2 = 12\ ^\circ\text{C}$)'
      - eq: 'T_2 = 12 + 273{,}15 = 285{,}15\ \text{K}'
        op: 'Odejmujemy $T_1$ od $T_2$'
      - eq: '\Delta T = 285{,}15\ \text{K} - 267{,}15\ \text{K}'
        op: 'Obliczamy różnicę'
      - eq: '\Delta T = 18\ \text{K}'
    final: '\Delta T = 18\ \text{K}'
result: 'Temperatura wzrosła o **$18\ ^\circ\text{C}$**, czyli dokładnie o **$18\ \text{K}$**.'
```

```reveal
title: Zadanie 3 – klucz w szklance wody
prompt: 'W pokoju o temperaturze $21\ ^\circ\text{C}$ przez całą noc stała szklanka wody i leżał obok niej metalowy klucz. Kuba natychmiast wrzucił klucz do wody, nie ogrzewając go wcześniej w dłoni. W którą stronę popłynęło ciepło między kluczem a wodą? A co stałoby się, gdyby przed wrzuceniem Kuba ogrzał klucz w dłoni do $32\ ^\circ\text{C}$?'
hint: 'Sprawdź, czy w pierwszej sytuacji między kluczem a wodą istnieje różnica temperatur.'
answer: 'W pierwszej sytuacji zarówno woda, jak i klucz po całej nocy osiągnęły równowagę termiczną z powietrzem w pokoju, więc oba ciała mają dokładnie $21\ ^\circ\text{C}$. Ponieważ ich temperatury są równe, panuje między nimi **równowaga termiczna** i wypadkowy przepływ ciepła nie zachodzi. W drugiej sytuacji klucz ($32\ ^\circ\text{C}$) jest cieplejszy od wody ($21\ ^\circ\text{C}$), więc ciepło popłynie **od klucza do wody**, aż temperatury obu ciał się zrównają i układ osiągnie równowagę termiczną.'
```

## Sprawdź się

```quiz
title: Temperatura, równowaga termiczna i skale
questions:
  - question: 'W doświadczeniu z trzema miskami lewą dłoń trzymano w wodzie ciepłej, prawą w zimnej, a potem obie włożono do tej samej letniej wody. Dlaczego lewa dłoń czuła chłód, a prawa ciepło?'
    options:
      - text: 'Bo letnia woda po lewej stronie miski miała niższą temperaturę niż po prawej.'
        feedback: 'Woda w jednej misce jest wymieszana i ma wszędzie taką samą temperaturę.'
      - text: 'Bo receptory w skórze reagują na kierunek przepływu ciepła (czy skóra stygnie, czy się ogrzewa), a nie mierzą dokładnej temperatury wody.'
        correct: true
      - text: 'Bo prawa dłoń zawsze ma czulsze receptory niż lewa.'
        feedback: 'Gdyby zamienić dłonie miejscami, wrażenia również zamieniłyby się miejscami.'
      - text: 'Bo woda letnia natychmiast nagrzała się od lewej dłoni.'
        feedback: 'Gdyby woda się nagrzała, obie dłonie odczułyby wzrost temperatury, a nie przeciwne wrażenia.'
    explanation: 'Zmysł dotyku ocenia przede wszystkim to, czy skóra traci ciepło, czy je pobiera – dlatego do rzetelnego pomiaru potrzebujemy termometru.'
  - question: 'Kiedy odczyt na termometrze zanurzonym w gorącej herbacie jest prawidłowy?'
    options:
      - text: 'Natychmiast w chwili dotknięcia powierzchni herbaty.'
        feedback: 'W pierwszej chwili termometr ma jeszcze temperaturę pokoju, więc zaniży wynik.'
      - text: 'Dopiero wtedy, gdy herbata całkowicie ostygnie do temperatury pokoju.'
        feedback: 'Wtedy zmierzymy temperaturę pokoju, a nie gorącej herbaty.'
      - text: 'Gdy termometr osiągnie równowagę termiczną z herbatą i jego wskazanie przestanie się zmieniać.'
        correct: true
      - text: 'Po wyjęciu termometru z kubka i osuszeniu go ręcznikiem.'
        feedback: 'Po wyjęciu z herbaty termometr zaczyna wyrównywać temperaturę z chłodniejszym powietrzem w pokoju.'
    explanation: 'Termometr wskazuje własną temperaturę, dlatego musi najpierw wyrównać ją z temperaturą badanego ciała (osiągnąć równowagę termiczną).'
  - question: 'Który zapis temperatury jest poprawny fizycznie i zgodny z zasadami zapisu w układzie SI?'
    options:
      - text: '$250\ \text{K}$'
        correct: true
      - text: '$250\ ^\circ\text{K}$'
        feedback: 'Przy kelwinach nie stawiamy kółka stopnia – piszemy samo K.'
      - text: '$-15\ \text{K}$'
        feedback: 'Skala Kelvina zaczyna się od zera bezwzględnego ($0\ \text{K}$), więc nie ma w niej temperatur ujemnych.'
      - text: '$-300\ ^\circ\text{C}$'
        feedback: 'Najniższa możliwa temperatura we wszechświecie to zero bezwzględne: $-273{,}15\ ^\circ\text{C}$.'
    explanation: 'W układzie SI piszemy $\text{K}$ bez kółka stopnia, a żadne ciało nie może mieć temperatury niższej niż $0\ \text{K} = -273{,}15\ ^\circ\text{C}$.'
  - question: 'W badaniu laboratoryjnym próbkę schłodzono do $-23{,}15\ ^\circ\text{C}$. Ile wynosi ta temperatura w skali Kelvina?'
    options:
      - text: '$296{,}30\ \text{K}$'
        feedback: 'Dodano $23{,}15$ zamiast je odjąć – temperatura $-23{,}15\ ^\circ\text{C}$ leży poniżej zera Celsjusza.'
      - text: '$-296{,}30\ \text{K}$'
        feedback: 'W skali Kelvina nie występują temperatury ujemne.'
      - text: '$23{,}15\ \text{K}$'
        feedback: 'Trzeba dodać $273{,}15$: $T = -23{,}15 + 273{,}15$.'
      - text: '$250\ \text{K}$'
        correct: true
    explanation: 'Podstawiamy do wzoru: $T = t + 273{,}15 = -23{,}15 + 273{,}15 = 250\ \text{K}$.'
  - question: 'Podczas podgrzewania zupy jej temperatura wzrosła o $35\ ^\circ\text{C}$. O ile kelwinów wzrosła temperatura tej zupy?'
    options:
      - text: 'o $308{,}15\ \text{K}$'
        feedback: 'Liczbę $273{,}15$ dodajemy przy przeliczaniu konkretnej temperatury, a nie różnicy temperatur!'
      - text: 'o $35\ \text{K}$'
        correct: true
      - text: 'o $238{,}15\ \text{K}$'
        feedback: 'Szerokość jednego kelwina i jednego stopnia Celsjusza jest taka sama, więc różnica temperatur nie zmienia wartości liczbowej.'
      - text: 'Nie da się tego określić bez znajomości temperatury początkowej zupy.'
        feedback: 'Różnica temperatur $\Delta T = \Delta t$ nie zależy od temperatury początkowej.'
    explanation: 'Ponieważ działki obu skal mają jednakową szerokość, zmiana temperatury o $35\ ^\circ\text{C}$ jest dokładnie równa zmianie o $35\ \text{K}$ ($\Delta T = \Delta t$).'
```

## Podsumowanie

- **Temperatura** ($t$ lub $T$ – ang. *temperature*) określa stopień nagrzania ciała; zmysł dotyku potrafi ją mylnie oceniać, dlatego do pomiarów używamy termometru.
- Ciała o jednakowej temperaturze pozostają w stanie **równowagi termicznej** – wypadkowy przepływ ciepła między nimi wynosi zero. Termometr wskazuje poprawny wynik dopiero po osiągnięciu równowagi termicznej z badanym ciałem.
- W **skali Celsjusza** topnienie lodu wypada na $0\ ^\circ\text{C}$, a wrzenie wody na $100\ ^\circ\text{C}$; ponieważ zero wybrano umownie, istnieją w niej temperatury ujemne.
- **Zero bezwzględne** ($0\ \text{K} = -273{,}15\ ^\circ\text{C}$) to najniższa możliwa temperatura we wszechświecie, w której chaotycznego ruchu cząsteczek nie da się już bardziej spowolnić.
- Podstawową jednostką temperatury w układzie SI jest **kelwin** ($\text{K}$, bez kółka stopnia). Przeliczamy według wzorów $T[\text{K}] = t[^\circ\text{C}] + 273{,}15$ (w przybliżeniu $+273$) oraz $t[^\circ\text{C}] = T[\text{K}] - 273{,}15$ (w przybliżeniu $-273$), a **różnica temperatur** jest identyczna w obu skalach: $\Delta T = \Delta t$.
