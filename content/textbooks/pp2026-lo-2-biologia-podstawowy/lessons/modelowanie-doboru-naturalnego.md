---
title: "Modelowanie doboru naturalnego: jak zmienia się rozkład cechy w populacji?"
kind: laboratorium
requirements: ["IX.4"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, w jaki sposób losowe różnice między osobnikami i wybiórcza przeżywalność przekształcają rozkład cechy w populacji,
  - przeprowadzisz prostą symulację laboratoryjną doboru kierunkowego, stabilizującego i rozrywającego,
  - odczytasz i porównasz wykresy rozkładu cechy w kolejnych pokoleniach (P, F1, F5),
  - sformułujesz poprawne wnioski ewolucyjne na podstawie danych liczbowych, unikając pułapki „celowej zmiany” pojedynczego osobnika.
keywords: [modelowanie, dobór naturalny, rozkład cechy, krzywa dzwonowa, dobór kierunkowy, dobór stabilizujący, dobór rozrywający, populacja]
---

## Znikające motyle i wielkie pytanie o średnią

W XIX-wiecznej Anglii na pniach brzóz pokrytych jasnymi porostami żyły motyle – **krępaki nabrzozaki**. Zdecydowana większość z nich miała jasne, nakrapiane skrzydła, ale co pewien czas rodziły się pojedyncze osobniki o skrzydłach ciemnych. Kiedy jednak kominy fabryk pokryły korę drzew grubą warstwą czarnej sadzy, w ciągu kilkudziesięciu lat proporcje w populacji odwróciły się: niemal wszystkie krępaki w okręgach przemysłowych były już ciemne.

Jak to możliwe, skoro **żaden pojedynczy motyl nie zmienił koloru skrzydeł za swojego życia**? Jak drobne, pozornie przypadkowe zdarzenia – jeden ptak zjadający jednego jasnego motyla, jeden ciemny motyl składający jaja – potrafią przesunąć całą statystykę wielkiej populacji?

Na tej lekcji laboratoryjnej rozłożysz ten mechanizm na czynniki pierwsze. Zamiast uczyć się na pamięć nazw rodzajów doboru, zaprojektujesz i przeanalizujesz **model populacji**, policzysz ocalałe osobniki i zobaczysz na własne oczy, jak krzywa rozkładu cechy zmienia kształt z pokolenia na pokolenie.

## Głębokie dlaczego: jak z tysięcy losów rodzi się krzywa dzwonowa?

Zanim włączysz jakikolwiek czynnik doboru, spójrz na dowolną cechę mierzalną w dużej populacji: wzrost uczniów w szkole, grubość dziobów zięb na wyspie albo odcień ubarwienia motyli. Takie cechy nie zależą zazwyczaj od jednego genu, lecz od współpracy **wielu genów** (dziedziczenie wielogenowe) oraz wpływu środowiska.

Wyobraź sobie, że o odcieniu skrzydeł decyduje zestaw kilku genów działających jak przełączniki „ciemniejszy / jaśniejszy”. Z czystego rachunku prawdopodobieństwa najtrudniej wylosować u jednego osobnika same wersje „jasne” albo same „ciemne” – podobnie jak rzucając kilkoma monetami, bardzo rzadko dostajesz same orły albo same reszki. Najwięcej osobników ma mieszankę obu wersji i trafia w **środek skali**.

Kiedy zliczysz osobniki należące do kolejnych klas cechy (np. od 1 – najjaśniejszy do 5 – najciemniejszy), otrzymasz charakterystyczny pagórek, zwany **rozkładem normalnym** albo **krzywą dzwonową**:

```text
Liczba osobnikow w pokoleniu wyjsciowym P (N = 100, srednia = 3,00)

40 |                   #####
35 |                   #####
30 |                   #####
25 |                   #####
20 |          #####    #####    #####
15 |          #####    #####    #####
10 | #####    #####    #####    #####    #####
 5 | #####    #####    #####    #####    #####
 0 +--------------------------------------------
       1        2        3        4        5
     (10)     (20)     (40)     (20)     (10)
    klasa 1  klasa 2  klasa 3  klasa 4  klasa 5
    jasny              posredni          ciemny
```

Co dzieje się w kolejnym pokoleniu? Wyobraź sobie, że ta krzywa to **filtr**, przez który przechodzi populacja przed wydaniem potomstwa:

- Jeśli przeżywalność nie zależy od koloru (drapieżnik poluje ślepo albo go nie ma), z każdej klasy ginie podobny odsetek osobników. Proporcje genów pozostają niemal takie same, więc krzywa w pokoleniu $F_1$ ma ten sam kształt i tę samą średnią.
- Jeśli natomiast pewne klasy częściej giną przed rozmnożeniem, z puli genowej (zestawu wszystkich wersji genów w populacji) ubywa właśnie ich wariantów. Ocalałe osobniki przekazują swoje geny potomstwu, więc **cały pagórek przesuwa się, zwęża albo pęka na pół**.

```callout
kind: definicja
title: Model biologiczny i rozkład cechy
text: '**Model** w biologii to uproszczone odwzorowanie fragmentu przyrody (np. z użyciem koralików, fasolek lub symulacji komputerowej), które zachowuje najważniejsze zasady działania procesu i pozwala sprawdzać hipotezy bez czekania na dziesiątki lat obserwacji w terenie. **Rozkład cechy w populacji** pokazuje, jaka liczba (lub jaki procent) osobników ma poszczególne warianty danej cechy – od wartości najmniejszych po największe.'
```

## Instrukcja laboratorium: polowanie pęsetą na koraliki

To doświadczenie przeprowadzisz na ławce szkolnej w parach lub w grupie czteroosobowej. Jedna osoba wciela się w **drapieżnika** (posługuje się pęsetą), a druga pełni rolę **badacza i stopera** (odmierza czas, pilnuje zasad i zapisuje wyniki).

### Co przygotować?

- $100$ jednakowych pod względem wielkości koralików, guzików lub wyciętych dziurkaczem kółek z papieru w **5 odcieniach** od bieli do czerni: $10$ białych (klasa 1), $20$ jasnoszarych (klasa 2), $40$ średnioszarych (klasa 3), $20$ ciemnoszarych (klasa 4), $10$ czarnych (klasa 5);
- trzy podłoża formatu A3 (tace lub duże arkusze papieru): **arkusz czarny** (scenariusz A), **arkusz średnioszary** (scenariusz B) oraz **arkusz w grube czarno-białe pasy lub szachownicę** (scenariusz C);
- zapas dodatkowych koralików w każdym odcieniu (pula „potomstwa” do uzupełniania populacji);
- pęsetę (dziób ptaka), miseczkę na „zjedzone ofiary” i stoper w telefonie.

```steps
title: 'Przebieg symulacji w 5 krokach'
steps:
  - icon: 🎯
    title: '1. Wybierz podłoże i rozsyp pokolenie P'
    text: 'Wybierz jeden z trzech arkuszy podłoża. Rozsyp równomiernie dokładnie $100$ koralików według rozkładu startowego (10, 20, 40, 20, 10). Zapisz te liczby w tabeli jako **pokolenie P**.'
  - icon: 🦅
    title: '2. Polowanie trwające 15 sekund'
    text: 'Drapieżnik odwraca wzrok, gdy badacz miesza koraliki. Na sygnał „start” drapieżnik ma dokładnie $15\text{ s}$, aby pęsetą podnosić pojedynczo pierwsze zauważone koraliki i wrzucać je do miseczki. Nie wolno wybierać świadomie konkretnego koloru – liczy się szybkość chwytania tego, co natychmiast rzuca się w oczy.'
  - icon: 🧮
    title: '3. Policz ocalałych (selekcja)'
    text: 'Po sygnale „stop” policz, ile koralików każdego odcienia **zostało na arkuszu** (to osobniki, które uniknęły drapieżnika i dożyły rozrodu).'
  - icon: 🌱
    title: '4. Rozmnażanie do pełnej setki (pokolenie F1)'
    text: 'Ocalałe osobniki wydają potomstwo. Dobierz z zapasu tyle koralików każdego koloru, aby zachować proporcje ocalałych i ponownie uzyskać łącznie $100$ osobników. W prawdziwej populacji część potomstwa ma odcień przesunięty o 1 klasę w bok (skutek rekombinacji genów rodziców).'
  - icon: 📊
    title: '5. Powtórz cykl i porównaj wykresy'
    text: 'Powtórz polowanie i rozmnażanie jeszcze cztery razy, notując liczebność każdej klasy aż do **pokolenia F5**. Zbuduj histogramy (wykresy słupkowe) dla P, F1 i F5, a następnie sformułuj wniosek.'
done: 'Czas przeanalizować wyniki trzech scenariuszy!'
```

```callout
kind: uwaga
title: Najczęstszy błąd podczas symulacji
text: 'Drapieżnik nie może celowo „polować na najtrudniejsze koraliki dla wyzwania”. W naturze ptak oszczędza energię i chwyta ofiarę, którą dostrzega jako pierwszą. Zadbaj też o jednakowe oświetlenie arkusza w każdej rundzie – zmiana światła zniekształciłaby kontrast i zaburzyła wynik.'
```

Zanim przeanalizujesz tabele z koralikami, zobacz ten sam mechanizm w modelu, w którym pokolenia mijają w kilka sekund.

```scene
model: biologia/dobor-naturalny
title: Drozd i ślimaki – trzy podłoża, trzy rodzaje doboru
caption: 'Model odpowiada symulacji z koralikami: podłoże to tło planszy, drozd to pęseta, barwa muszli to klasa szarości. Każde ustawienie zaczyna od tej samej populacji 80 ślimaków. Liczby są umowne i inne niż w tabelach lekcji – zgadza się kierunek zmian.'
height: 500
start: steps
params: { podloze: ciemne, drozd: true, rzeka: false, pokolenie: 0, odtwarzaj: false }
steps:
  - title: Pokolenie wyjściowe
    text: 'Słupki pod planszą to rozkład cechy: najwięcej ślimaków ma muszle pośrednie, najmniej – skrajnie jasne i skrajnie ciemne. Tak samo wyglądał Twój zestaw koralików w pokoleniu P.'
    focus: histogram
    state: { podloze: ciemne, drozd: true, rzeka: false, pokolenie: 0, odtwarzaj: false }
  - title: Ciemne podłoże
    text: 'Drozd najłatwiej dostrzega muszle odcinające się od tła, czyli jasne. Rozmnażają się ocalałe. Patrz na jasnozieloną kreskę średniej: z pokolenia na pokolenie przesuwa się w stronę ciemnych muszli.'
    state: { podloze: ciemne, drozd: true, rzeka: false, odtwarzaj: true }
  - title: Dobór kierunkowy
    text: 'Po 30 pokoleniach cały rozkład przesunął się w jedną stronę. Żaden ślimak nie pociemniał za życia – zmieniło się to, które warianty zostawiały potomstwo.'
    state: { podloze: ciemne, drozd: true, rzeka: false, pokolenie: 30, odtwarzaj: false }
  - title: Szare podłoże
    text: 'Teraz giną obie skrajności: i najjaśniejsze, i najciemniejsze muszle. Porównaj słupki z kropkowaną linią z pokolenia 0: średnia stoi w miejscu, ale rozkład jest węższy. To **dobór stabilizujący**.'
    state: { podloze: szare, drozd: true, rzeka: false, pokolenie: 30, odtwarzaj: false }
  - title: Dwa podłoża
    text: 'Po lewej jasne skały, po prawej ciemne. Pośrednie, szare ślimaki widać na obu, więc to one giną najczęściej. Rozkład rozdziela się na dwa szczyty – **dobór rozrywający**.'
    state: { podloze: dwa, drozd: true, rzeka: false, pokolenie: 30, odtwarzaj: false }
  - title: Próba kontrolna
    text: 'Wyłącz drozda. Ślimaki nadal giną, ale przypadkowe – barwa nie ma znaczenia. Sprawdź, czy rozkład zmienia się wtedy w jakimś stałym kierunku.'
    state: { podloze: ciemne, drozd: false, rzeka: false, pokolenie: 30, odtwarzaj: false }
parts:
  - id: podloze
    name: Podłoże
    text: Tło, na którym żyją ślimaki. Od jego barwy zależy, które muszle są ukryte, a które rzucają się w oczy.
  - id: slimaki
    name: Ślimaki
    text: Każdy ma muszlę o barwie wyznaczonej przez geny odziedziczone po rodzicach. Za życia barwa się nie zmienia.
  - id: drozd
    name: Drozd
    text: 'Drapieżnik polujący wzrokiem – **czynnik doboru**. Od niego zależy, które warianty barwy przeżyją.'
  - id: ofiary
    name: Rozbite muszle
    text: Ślimaki zjedzone w tym pokoleniu – zwykle te, których muszla najbardziej odcina się od tła.
  - id: histogram
    name: Rozkład barw
    text: 'Słupki pokazują, ile ślimaków ma muszlę o danej barwie: od jasnej (po lewej) do ciemnej (po prawej). Kropkowana linia to stan z pokolenia 0, jasnozielona kreska – średnia.' 
controls:
  - id: podloze
    label: Podłoże
    type: choice
    value: ciemne
    options: [{ value: jasne, label: jasne }, { value: szare, label: szare }, { value: ciemne, label: ciemne }, { value: dwa, label: dwa }]
  - { id: drozd, label: Drozd poluje, type: toggle, value: true }
  - { id: rzeka, label: Rzeka, type: toggle, value: false }
  - { id: pokolenie, label: Pokolenie, type: slider, min: 0, max: 30, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

## Analiza trzech scenariuszy: dane z pokoleń P, F1 i F5

Poniżej zestawiono wyniki wzorcowej symulacji dla populacji o stałej liczebności $N = 100$ osobników. Zwróć szczególną uwagę na ostatnią kolumnę: **średnią wartość cechy** w populacji, obliczaną ze wzoru na średnią ważoną:

$$
\bar{x} = \frac{1 \cdot n_1 + 2 \cdot n_2 + 3 \cdot n_3 + 4 \cdot n_4 + 5 \cdot n_5}{N}
$$

gdzie $n_1, n_2, n_3, n_4, n_5$ to liczby osobników w klasach od $1$ do $5$, a $N = 100$ to łączna liczebność populacji.

### Scenariusz A: Czarne podłoże – dobór kierunkowy

Na czarnym tle białe (klasa 1) i jasnoszare (klasa 2) koraliki świecą jak latarnie. Drapieżnik błyskawicznie je wyłapuje. W pierwszym polowaniu spośród $100$ osobników przeżyło $50$: z klasy 1 ocalał tylko $1$ na $10$, z klasy 2 przeżyło $6$ na $20$, z klasy 3 – $20$ na $40$, z klasy 4 – $15$ na $20$, a z klasy 5 aż $8$ na $10$. Gdyby ocalałe osobniki po prostu podwoiły swoją liczbę bez mieszania genów, dałyby rozkład $(2, 12, 40, 30, 16)$. Po uwzględnieniu rekombinacji przy krzyżowaniu (część potomstwa trafia o jedną klasę w bok) otrzymano pokolenie $F_1$, a po pięciu rundach tej samej presji – pokolenie $F_5$:

| Pokolenie | Klasa 1 (biały) | Klasa 2 (jasnoszary) | Klasa 3 (szary) | Klasa 4 (ciemnoszary) | Klasa 5 (czarny) | Razem ($N$) | Średnia ($\bar{x}$) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **P** | $10$ | $20$ | $40$ | $20$ | $10$ | $100$ | $3{,}00$ |
| **F1** | $3$ | $12$ | $35$ | $32$ | $18$ | $100$ | $3{,}50$ |
| **F5** | $0$ | $3$ | $15$ | $38$ | $44$ | $100$ | $4{,}23$ |

```derivation
title: 'Średnia wartość cechy w pokoleniu F5'
intro: 'Dane (z tabeli): liczebności klas cechy w pokoleniu $F_5$: $n_1 = 0$, $n_2 = 3$, $n_3 = 15$, $n_4 = 38$, $n_5 = 44$; razem $N = 100$ osobników. Szukane: średnia wartość cechy $\bar{x}_{F_5}$.'
idea: 'Średnia ważona to średnia, w której każdą wartość cechy liczymy tyle razy, ilu osobników ją ma. Mnożymy numer klasy przez liczbę osobników w tej klasie, dodajemy wszystkie iloczyny i dzielimy przez liczbę wszystkich osobników.'
task: '\bar{x} = \frac{1 \cdot n_1 + 2 \cdot n_2 + 3 \cdot n_3 + 4 \cdot n_4 + 5 \cdot n_5}{N}'
steps:
  - eq: '\bar{x}_{F_5} = \frac{1 \cdot 0 + 2 \cdot 3 + 3 \cdot 15 + 4 \cdot 38 + 5 \cdot 44}{100}'
    op: 'Najpierw mnożenia w liczniku'
    why: 'Każdy z $38$ osobników klasy $4$ wnosi do sumy po $4$ – razem $4 \cdot 38$. Tak liczymy każdą klasę; klasa $1$ jest pusta, więc wnosi $0$.'
  - eq: '\bar{x}_{F_5} = \frac{0 + 6 + 45 + 152 + 220}{100}'
    op: 'Dodajemy iloczyny'
  - eq: '\bar{x}_{F_5} = \frac{423}{100}'
    op: 'Dzielimy przez $N = 100$ – przecinek o dwa miejsca w lewo'
    why: 'Suma $423$ to łączna „wartość cechy” całej populacji. Rozdzielona po równo na $100$ osobników daje wartość przypadającą na jednego – średnią.'
final: '\bar{x}_{F_5} = 4{,}23'
result: 'Średnia wartość cechy wzrosła z $3{,}00$ w pokoleniu $P$ do **$4{,}23$** w pokoleniu $F_5$, co wyraźnie potwierdza przesunięcie rozkładu w stronę ciemniejszego ubarwienia.'
```

A tak przesunęła się krzywa rozkładu z pokolenia P do F5:

```text
DOBOR KIERUNKOWY (porownanie P -> F5)

Pokolenie P (srednia = 3,00)             Pokolenie F5 (srednia = 4,23)
45 |                                     45 |                               #####
40 |               #####                 40 |                      #####    #####
35 |               #####                 35 |                      #####    #####
30 |               #####                 30 |                      #####    #####
25 |               #####                 25 |                      #####    #####
20 |       #####   #####   #####         20 |                      #####    #####
15 |       #####   #####   #####         15 |              #####   #####    #####
10 | ##### #####   #####   ##### #####   10 |              #####   #####    #####
 5 | ##### #####   #####   ##### #####    5 |       #####  #####   #####    #####
 0 +----------------------------------    0 +------------------------------------
       1     2       3       4     5            1     2      3       4        5
     (10)  (20)    (40)    (20)  (10)          (0)   (3)   (15)    (38)     (44)
                                                                   ======>
                                                          szczyt przesunal sie w prawo
```

**Przykład z przyrody:** Oprócz ciemnej formy krępaka nabrzozaka klasycznym przykładem są **zięby Darwina** (*Geospiza fortis*) na wyspie Daphne Major. Podczas wielkiej suszy w 1977 roku zabrakło drobnych, miękkich nasion, a zostały głównie duże i twarde. Przeżyły głównie ptaki o grubszych, silniejszych dziobach, więc już w kolejnym pokoleniu średnia grubość dzioba w populacji wyraźnie wzrosła.

### Scenariusz B: Średnioszare podłoże – dobór stabilizujący

Na jednolitym szarym podłożu giną **obie skrajności**: zarówno białe (klasa 1), jak i czarne (klasa 5) koraliki ostro odcinają się od tła. Najbezpieczniejsza jest szara klasa 3.

| Pokolenie | Klasa 1 (biały) | Klasa 2 (jasnoszary) | Klasa 3 (szary) | Klasa 4 (ciemnoszary) | Klasa 5 (czarny) | Razem ($N$) | Średnia ($\bar{x}$) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **P** | $10$ | $20$ | $40$ | $20$ | $10$ | $100$ | $3{,}00$ |
| **F1** | $4$ | $21$ | $50$ | $21$ | $4$ | $100$ | $3{,}00$ |
| **F5** | $1$ | $14$ | $70$ | $14$ | $1$ | $100$ | $3{,}00$ |

```text
DOBOR STABILIZUJACY (porownanie P -> F5)

Pokolenie P (srednia = 3,00)             Pokolenie F5 (srednia = 3,00)
70 |                                     70 |               #####
60 |                                     60 |               #####
50 |                                     50 |               #####
40 |               #####                 40 |               #####
30 |               #####                 30 |               #####
20 |       #####   #####   #####         20 |               #####
10 | ##### #####   #####   ##### #####   10 |       #####   #####   #####
 0 +----------------------------------    0 +----------------------------------
       1     2       3       4     5            1     2       3       4     5
                                                  =====>    szczyt    <=====
                                                  skrajnosci zanikaja, rozklad sie zweza
```

**Przykład z przyrody:**
- **Masa urodzeniowa noworodków człowieka** (zanim pojawiła się współczesna neonatologia): dzieci o bardzo niskiej masie (poniżej $2\text{ kg}$) gorzej utrzymywały temperaturę i częściej zapadały na infekcje, natomiast dzieci bardzo duże (powyżej $4{,}5\text{ kg}$) stwarzały groźne komplikacje przy porodzie. Największą przeżywalność miały noworodki o masie pośredniej ($3{,}0\text{–}3{,}5\text{ kg}$).
- **Liczba jaj w lęgu ptaków** (np. szpaków czy bogatek): samica składająca za mało jaj zostawia mniej potomstwa, a samica składająca ich zbyt dużo nie nadąża z wykarmieniem wszystkich piskląt, przez co większość ginie z głodu. Wygrywa złoty środek (zazwyczaj 4–5 jaj u szpaka).

### Scenariusz C: Podłoże w czarno-białe pasy – dobór rozrywający

Wyobraź sobie mozaikę jasnych i czarnych plam. Białe koraliki (klasa 1) świetnie znikają na białych pasach, a czarne (klasa 5) na czarnych. A co z szarymi (klasa 3)? **Widać je wszędzie** – i na białym, i na czarnym tle! To one padają ofiarą pęsety najczęściej.

| Pokolenie | Klasa 1 (biały) | Klasa 2 (jasnoszary) | Klasa 3 (szary) | Klasa 4 (ciemnoszary) | Klasa 5 (czarny) | Razem ($N$) | Średnia ($\bar{x}$) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **P** | $10$ | $20$ | $40$ | $20$ | $10$ | $100$ | $3{,}00$ |
| **F1** | $16$ | $24$ | $20$ | $24$ | $16$ | $100$ | $3{,}00$ |
| **F5** | $34$ | $12$ | $8$ | $12$ | $34$ | $100$ | $3{,}00$ |

```text
DOBOR ROZRYWAJACY (porownanie P -> F5)

Pokolenie P (srednia = 3,00)             Pokolenie F5 (srednia = 3,00)
40 |               #####                 40 |
35 |               #####                 35 | #####                       #####
30 |               #####                 30 | #####                       #####
25 |               #####                 25 | #####                       #####
20 |       #####   #####   #####         20 | #####                       #####
15 |       #####   #####   #####         15 | #####                       #####
10 | ##### #####   #####   ##### #####   10 | ##### #####           ##### #####
 5 | ##### #####   #####   ##### #####    5 | ##### #####   #####   ##### #####
 0 +----------------------------------    0 +----------------------------------
       1     2       3       4     5            1     2       3       4     5
     (10)  (20)    (40)    (20)  (10)         (34)  (12)     (8)    (12)  (34)
                                              szczyt 1     dolina!     szczyt 2
                                                     (rozklad dwumodalny)
```

Spójrz na niesamowitą pułapkę statystyczną w scenariuszach B i C! W **obu** średnia wartość cechy w pokoleniu $F_5$ wynosi dokładnie $3{,}00$ – tyle samo co na starcie! Gdyby raport z badań podawał wyłącznie średnią, można by pomyśleć, że w populacji nic się nie zmieniło. Dopiero spojrzenie na **kształt rozkładu** ujawnia prawdę: dobór stabilizujący zgromadził $70\%$ osobników w środku, a dobór rozrywający rozerwał populację na dwie skrajne grupy po $34\%$ z głęboką „doliną” pośrodku!

**Przykład z przyrody:** Afrykańskie ptaki z rodziny astryldowatych (krasnoliczka czarnobrzucha, *Pyrenestes ostrinus*) żyją w siedliskach, gdzie rosną głównie dwa rodzaje turzyc: jedne mają bardzo miękkie, a drugie niezwykle twarde nasiona. Ptaki o dużych dziobach sprawnie rozłupują twarde nasiona, a te o drobnych dziobach szybko obłuskują miękkie. Osobniki o pośrednim dziobie radzą sobie słabo z oboma pokarmami i częściej giną z głodu. Jeśli z czasem grupy o skrajnych dziobach zaczną wybierać partnerów o podobnym dziobie, dobór rozrywający może stać się **pierwszym krokiem do powstania dwóch osobnych gatunków (specjacji)**.

```callout
kind: zapamietaj
title: Złota reguła czytania wykresów doboru
text: 'Aby bezbłędnie rozpoznać rodzaj doboru na wykresie rozkładu cechy, sprawdź dwie rzeczy: (1) czy przesunęła się średnia (szczyt w lewo lub w prawo → **dobór kierunkowy**), oraz (2) co stało się z szerokością i liczbą szczytów (jeden węższy i wyższy szczyt → **dobór stabilizujący**; dwa oddzielne szczyty i wgłębienie pośrodku → **dobór rozrywający**).'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Policz średnią i rozpoznaj rodzaj doboru'
prompt: 'W populacji $100$ chrząszczy badano długość odnóży w skali od $1$ (bardzo krótkie) do $5$ (bardzo długie). W pokoleniu P rozkład wynosił $[10, 20, 40, 20, 10]$ (średnia $3{,}00$). Po czterech pokoleniach zmian klimatu uzyskano rozkład $[35, 35, 20, 8, 2]$. Oblicz nową średnią długość odnóży i określ, jaki rodzaj doboru zadziałał na tę populację.'
hint: 'Pomnóż numer każdej klasy ($1, 2, 3, 4, 5$) przez liczbę chrząszczy w tej klasie, zsumuj iloczyny i podziel wynik przez $100$. Sprawdź, w którą stronę przesunął się szczyt wykresu.'
parts:
  - label: 'a) nowa średnia'
    idea: 'Średnia ważona: każdą klasę liczymy tyle razy, ilu chrząszczy do niej należy – numer klasy razy liczba chrząszczy, suma, podzielić przez $N = 100$.'
    task: '\bar{x} = \frac{1 \cdot n_1 + 2 \cdot n_2 + 3 \cdot n_3 + 4 \cdot n_4 + 5 \cdot n_5}{N}'
    steps:
      - eq: '\bar{x} = \frac{1 \cdot 35 + 2 \cdot 35 + 3 \cdot 20 + 4 \cdot 8 + 5 \cdot 2}{100}'
        op: 'Najpierw mnożenia w liczniku'
        why: 'Każdy z $35$ chrząszczy klasy $2$ wnosi do sumy po $2$ – razem $2 \cdot 35 = 70$. Wszystkich chrząszczy jest $35 + 35 + 20 + 8 + 2 = 100$, więc dzielimy przez $100$.'
      - eq: '\bar{x} = \frac{35 + 70 + 60 + 32 + 10}{100}'
        op: 'Dodajemy iloczyny'
      - eq: '\bar{x} = \frac{207}{100}'
        op: 'Dzielimy przez $100$ – przecinek o dwa miejsca w lewo'
    final: '\bar{x} = 2{,}07'
  - label: 'b) rodzaj doboru'
    steps:
      - eq: '\bar{x}_{\text{P}} = 3{,}00 \quad \text{i} \quad \bar{x}_{\text{nowa}} = 2{,}07'
        op: 'Sprawdzamy, w którą stronę przesunął się rozkład'
        why: 'Średnia i szczyt rozkładu przesunęły się w jedną stronę – ku krótkim odnóżom. Znaczy to, że w nowym klimacie lepiej przeżywały i częściej się rozmnażały osobniki z jednego skrajnego końca rozkładu, a potomstwo dziedziczyło po nich tę cechę.'
    final: '\text{dobór kierunkowy}'
result: 'Nowa średnia wynosi **$\bar{x} = 2{,}07$**. Przesunęła się wyraźnie w lewo (z $3{,}00$ do $2{,}07$), ponieważ przewagę uzyskały osobniki z jednego skrajnego końca rozkładu (o krótkich odnóżach). To **dobór kierunkowy**.'
```

```reveal
title: 'Zadanie 2: Dlaczego w pokoleniu F5 doboru rozrywającego nadal jest 8 osobników z klasy 3?'
prompt: 'Spójrz na tabelę scenariusza C (dobór rozrywający). Skoro szare osobniki (klasa 3) są najlepiej widoczne dla drapieżnika i giną najczęściej, to dlaczego w pokoleniu F5 ich liczba nie spadła dokładnie do zera, lecz wciąż wynosi $8$?'
hint: 'Pomyśl, co się dzieje, gdy dwa osobniki z różnych skrajności (np. z klasy 1 i klasy 5) skrzyżują się ze sobą, bo wciąż należą do tej samej populacji i żyją na tym samym terenie.'
answer: 'Dopóki osobniki jasne i ciemne żyją na jednym obszarze i nie istnieje między nimi bariera rozrodcza, co pewien czas dochodzi do krzyżowania osobników ze skrajnych klas (np. klasy 1 z klasą 5). Ich potomstwo dziedziczy mieszankę wariantów genów z obu skrajnych pul i trafia do **pośredniej klasy 3**. Dopiero pojawienie się izolacji rozrodczej (np. preferencji przy wyborze partnera lub bariery geograficznej) zatrzyma mieszanie genów i może doprowadzić do powstania dwóch odrębnych gatunków.'
```

```match
title: Połącz obserwację z rodzajem doboru naturalnego
pairs:
  - { left: 'średnia pozostaje bez zmian, ale węższy i wyższy szczyt skupia niemal całą populację w środku', right: 'dobór stabilizujący' }
  - { left: 'krzywa dzwonowa przesuwa się w całości w stronę wyższych wartości cechy', right: 'dobór kierunkowy' }
  - { left: 'jeden szczyt pośrodku zapada się, a po bokach wyrastają dwa oddzielne maksima', right: 'dobór rozrywający' }
  - { left: 'brak wybiórczej śmiertelności – kształt i położenie krzywej pozostają zbliżone', right: 'brak presji selekcyjnej dla tej cechy' }
```

## Sprawdź się

```quiz
title: Sprawdź się – modelowanie doboru naturalnego
questions:
  - question: 'Dlaczego w populacji krępaka nabrzozaka w okręgach przemysłowych w ciągu kilkudziesięciu lat zaczęła dominować forma ciemna?'
    options:
      - text: 'Ciemne osobniki występowały już wcześniej w populacji, a na okopconej korze rzadziej padały ofiarą ptaków, więc częściej przeżywały i przekazywały swoje geny potomstwu.'
        correct: true
      - text: 'Jasne motyle pod wpływem dymu celowo wytwarzały w skrzydłach więcej ciemnego barwnika, a potem przekazywały tę zmianę dzieciom.'
        feedback: 'Pojedynczy motyl nie zmienia barwy skrzydeł ani swoich genów pod wpływem sadzy. Zmieniają się wyłącznie proporcje genów w populacji między pokoleniami.'
      - text: 'Ciemna sadza wywołała u wszystkich motyli identyczną, celową mutację dającą czarne skrzydła.'
        feedback: 'Mutacje zachodzą losowo, a nie w odpowiedzi na potrzebę organizmu. Dobór naturalny działa dopiero na istniejącej zmienności genetycznej.'
    explanation: 'Dobór naturalny nie przeprogramowuje pojedynczego osobnika. Zmienia częstość wariantów genów w populacji dzięki różnicy w przeżywalności i sukcesie rozrodczym.'
  - question: 'W badanej populacji jaszczurek średnia długość ogona wynosiła $10{,}0\text{ cm}$ zarówno w pokoleniu $P$, jak i w pokoleniu $F_{10}$. Czy na podstawie samej średniej można stwierdzić, że dobór naturalny nie działał na długość ogona?'
    options:
      - text: 'Nie, ponieważ zarówno dobór stabilizujący, jak i rozrywający mogą utrzymywać stałą średnią, a jednocześnie radykalnie zmieniać szerokość lub liczbę szczytów rozkładu.'
        correct: true
      - text: 'Tak, ponieważ każdy rodzaj doboru naturalnego musi przesuwać średnią arytmetyczną w lewo albo w prawo.'
        feedback: 'Tylko dobór kierunkowy przesuwa średnią. W doborze stabilizującym i rozrywającym symetryczne zmiany po obu stronach środka znoszą się przy liczeniu średniej.'
      - text: 'Tak, ponieważ stała średnia oznacza, że wszystkie jaszczurki miały identyczną długość ogona równą dokładnie $10{,}0\text{ cm}$.'
        feedback: 'Średnia $10{,}0\text{ cm}$ może wynikać zarówno ze skupienia wokół $10\text{ cm}$, jak i z podziału populacji na grupę z ogonami $6\text{ cm}$ oraz grupę z ogonami $14\text{ cm}$.'
    explanation: 'Pełny obraz ewolucji cechy daje dopiero cały rozkład (histogram), a nie sama średnia arytmetyczna.'
  - question: 'W klasowym modelu z koralikami badacze zmienili podłoże ze średnioszarego na podłoże w wyraźne biało-czarne pasy. Jak zmieni się rozkład koralików po 5 pokoleniach polowania pęsetą?'
    options:
      - text: 'Udział koralików średnioszarych spadnie, a wzrośnie udział koralików białych i czarnych – powstanie rozkład dwuszczytowy.'
        correct: true
      - text: 'Przeżyją niemal wyłącznie koraliki średnioszare, ponieważ szary jest połączeniem bieli i czerni.'
        feedback: 'Szary koralik odcina się zarówno na białym, jak i na czarnym pasie, więc drapieżnik wyłapuje go jako pierwszy.'
      - text: 'Znikną wszystkie koraliki białe, a zostaną tylko czarne.'
        feedback: 'Na białych pasach białe koraliki są równie dobrze zamaskowane jak czarne na czarnych pasach – przewagę mają obie skrajności naraz.'
    explanation: 'Mozaikowe środowisko z dwoma wyraźnie odmiennymi tłami uruchamia dobór rozrywający, który rozdziela populację na dwie skrajne formy.'
  - question: 'U pewnego gatunku ptaków drapieżnych osobniki składające tylko 1–2 jaja zostawiają mało potomstwa (część młodych nie dożywa rozrodu), a w lęgach liczących 6–7 jaj rodzice nie są w stanie wykarmić młodych i większość piskląt ginie z głodu. Najwięcej młodych dożywa dorosłości z lęgów 4-jajowych. Jaki to rodzaj doboru i jaki jest jego skutek?'
    options:
      - text: 'Dobór stabilizujący – zmniejsza się udział skrajnie małych i skrajnie dużych lęgów, a rośnie udział lęgów liczących po 4 jaja.'
        correct: true
      - text: 'Dobór kierunkowy – ptaki będą składać coraz więcej jaj w każdym kolejnym pokoleniu.'
        feedback: 'Zbyt duże lęgi kończą się śmiercią głodową piskląt, więc selekcja hamuje wzrost liczby jaj, a nie go napędza.'
      - text: 'Dobór rozrywający – powstaną dwie grupy ptaków: składające po 1 jaju oraz po 7 jaj.'
        feedback: 'W opisanym przypadku to właśnie obie skrajności (1–2 oraz 6–7 jaj) radzą sobie najgorzej, a wygrywa wartość pośrednia.'
    explanation: 'Eliminacja obu skrajności na rzecz wartości pośredniej to podręcznikowy przykład doboru stabilizującego.'
```

## Podsumowanie

- **Dobór naturalny nie zmienia pojedynczego osobnika** – działa jak sito przesiewające gotową zmienność populacji przed rozrodem i zmieniające częstość wariantów cech w kolejnych pokoleniach.
- **Dobór kierunkowy** faworyzuje jedną skrajność i przesuwa szczyt oraz średnią rozkładu w jedną stronę (np. ciemna forma krępaka nabrzozaka, grubsze dzioby zięb w czasie suszy).
- **Dobór stabilizujący** eliminuje obie skrajności, utrzymuje stałą średnią i zwęża rozkład wokół wartości pośredniej (np. masa urodzeniowa noworodków, optymalna liczba jaj w lęgu).
- **Dobór rozrywający** usuwa formy pośrednie i faworyzuje obie skrajności naraz, dzieląc krzywą na dwa szczyty – przy ograniczeniu krzyżowania się grup może zapoczątkować powstawanie nowych gatunków.
- Sama **średnia arytmetyczna nie wystarcza** do rozpoznania rodzaju doboru – kluczowy jest kształt całego wykresu rozkładu cechy w kolejnych pokoleniach.
