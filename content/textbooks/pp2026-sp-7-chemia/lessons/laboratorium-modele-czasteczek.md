---
title: "Laboratorium: budujemy modele cząsteczek i kryształów"
requirements: ["3.7", "3.8", "3.9", "3.13"]
minutes: 45
status: szkic
goals:
  - 'zbudujesz trójwymiarowe modele kulkowo-pręcikowe siedmiu cząsteczek: H₂O, CO₂, NH₃, CH₄, O₂, N₂ oraz C₂H₅OH'
  - 'zbudujesz fragment sieci krystalicznej soli kuchennej NaCl o wymiarach 2 × 2 × 2 jony'
  - 'porównasz modele przestrzenne ze wzorami sumarycznymi i strukturalnymi oraz wpiszesz wyniki do tabeli obserwacji'
  - 'rozpoznasz i naprawisz typowe błędy w budowaniu modeli cząsteczek i kryształów'
keywords: [model kulkowo-pręcikowy, cząsteczka, sieć krystaliczna, kryształ jonowy, kation, anion, wzór strukturalny]
---

Wzór na kartce papieru jest płaski jak plan mieszkania. Dopiero gdy wejdziesz do prawdziwego pokoju, widzisz, jak wszystko układa się w przestrzeni. Z materią jest identycznie: atomy i jony nie leżą na płaskiej kartce, lecz tworzą trójwymiarowe bryły.

Podczas dzisiejszych warsztatów zamienisz ławkę w pracownię architekta mikroświata. Zbudujesz własne modele siedmiu ważnych cząsteczek oraz fragment kryształu soli kuchennej – i przekonasz się na własne oczy, dlaczego sól kuchenna **nie składa się z cząsteczek**!

## Przygotowanie stanowiska i kod kolorów

To laboratorium można przeprowadzić na dwa równie dobre sposoby:

- **Wariant pracowniany:** zestaw modeli kulkowo-pręcikowych (kulki z nawierconymi otworami oraz łączniki sztywne do wiązań pojedynczych i elastyczne do wiązań wielokrotnych).
- **Wariant kreatywny (do pracowni lub domu):** kolorowa plastelina (albo miękkie żelki) oraz drewniane wykałaczki (do wiązań wielokrotnych wystarczą 2 lub 3 krótkie połówki wykałaczek wbite równolegle obok siebie).

Chemicy na całym świecie stosują umowny **kod barw (tzw. kolory CPK)**, dzięki któremu jednym rzutem oka można rozpoznać, jaki pierwiastek reprezentuje dana kulka:

| Pierwiastek lub jon | Zalecany kolor kulki | Względny rozmiar kulki | Liczba otworów / łączników (wartościowość) |
| :--- | :--- | :--- | :---: |
| Wodór ($\text{H}$) | biały | mała | 1 (I) |
| Węgiel ($\text{C}$) | czarny | średnia | 4 (IV) |
| Tlen ($\text{O}$) | czerwony | średnia | 2 (II) |
| Azot ($\text{N}$) | niebieski | średnia | 3 (III) |
| Kation sodu ($\text{Na}^+$) | fioletowy lub szary | mniejsza niż $\text{Cl}^-$ | w sieci $\text{NaCl}$: połączenia pod kątem $90^\circ$ |
| Anion chlorkowy ($\text{Cl}^-$) | zielony | większa niż $\text{Na}^+$ | w sieci $\text{NaCl}$: połączenia pod kątem $90^\circ$ |

```callout
kind: uwaga
title: BHP przy pracy z modelami
text: 'Jeśli używasz wykałaczek, wbijaj je ostrożnie – nie kieruj ostrych końcówek w stronę twarzy swojej ani osób obok. Po zakończeniu pracy z plasteliną umyj ręce. Jeśli pracujesz na zestawach szkolnych, nie wyginaj na siłę sztywnych pręcików (do wiązań podwójnych i potrójnych służą łączniki giętkie!).'
```

## Część 1: Budujemy modele siedmiu cząsteczek

Zbudujemy kolejno modele: **$\text{H}_2\text{O}$, $\text{CO}_2$, $\text{NH}_3$, $\text{CH}_4$, $\text{O}_2$, $\text{N}_2$ oraz $\text{C}_2\text{H}_5\text{OH}$**. Zanim wbijesz pierwszy łącznik, sprawdź poniższą instrukcję postępowania.

```steps
title: Jak zbudować bezbłędny model cząsteczki?
steps:
  - icon: '1'
    title: 'Odczytaj skład ze wzoru sumarycznego'
    text: 'Policz, ile kulek każdego koloru potrzebujesz (np. dla $\text{NH}_3$: 1 niebieska kulka azotu i 3 białe kulki wodoru). Odłóż dokładnie tyle kulek przed sobą.'
  - icon: '2'
    title: 'Narysuj pomocniczy wzór strukturalny'
    text: 'Każda kreska we wzorze strukturalnym to dokładnie jeden pręcik (wykałaczka). Wiązanie `=` wymaga 2 łączników między tą samą parą kulek, a `≡` wymaga 3 łączników.'
  - icon: '3'
    title: 'Złóż model w przestrzeni 3D'
    text: 'Zwróć uwagę na kształt: łączniki wychodzące z atomu centralnego rozkładaj równomiernie w przestrzeni, tak aby atomy nie „ściskały się” po jednej stronie.'
  - icon: '4'
    title: 'Skontroluj wynik z partnerką lub partnerem z ławki'
    text: 'Sprawdźcie, czy w żadnej kulce z zestawu nie został pusty otwór (albo czy przy kulce z plasteliny zgadza się liczba wykałaczek z wartościowością).'
done: 'Czas na konkretne wskazówki kształtów dla każdej z 7 cząsteczek!'
```

```scene
model: chemia/modele-czasteczek
title: Siedem budowli – wzorzec do porównania
caption: 'Porównaj swój model z rysunkiem: kolory kulek, liczbę pręcików i kształt. Rysunek jest rzutem na płaszczyznę – prawdziwy model oglądaj z kilku stron.'
height: 440
params: { czasteczka: h2o, model: kulkowy, ile: 1, kat: true }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    value: h2o
    options:
      - { value: h2o, label: 'H₂O' }
      - { value: co2, label: 'CO₂' }
      - { value: nh3, label: 'NH₃' }
      - { value: ch4, label: 'CH₄' }
      - { value: o2, label: 'O₂' }
      - { value: n2, label: 'N₂' }
      - { value: etanol, label: 'C₂H₅OH' }
  - id: model
    label: Model
    type: choice
    value: kulkowy
    options: [{ value: kulkowy, label: kulkowo-pręcikowy }, { value: czaszowy, label: czaszowy }]
steps:
  - title: 'Woda: zgięta, nie prosta'
    text: 'Jedna czerwona kulka, dwie białe, dwa pojedyncze łączniki. Wodory ustaw pod kątem – jak rozwartą literę V.'
    state: { czasteczka: h2o, model: kulkowy }
  - title: 'Tlenek węgla(IV): w jednej linii'
    text: 'Czarna kulka w środku, czerwone po bokach. Z każdej strony węgla **dwa** łączniki – razem cztery. Wszystkie trzy kulki leżą na jednej prostej.'
    state: { czasteczka: co2, model: kulkowy }
  - title: 'Amoniak: piramidka'
    text: 'Niebieski azot na szczycie, trzy białe wodory w podstawie. Trzy pojedyncze łączniki rozchodzą się w dół na trzy strony.'
    state: { czasteczka: nh3, model: kulkowy }
  - title: 'Metan: czworościan'
    text: 'Cztery łączniki wychodzą z węgla równomiernie w przestrzeń. Dobry model stoi na trzech białych „nóżkach”, a czwarta celuje w górę.'
    state: { czasteczka: ch4, model: kulkowy }
  - title: 'Tlen i azot: wiązania wielokrotne'
    text: 'W cząsteczce azotu dwie niebieskie kulki łączą aż **trzy** łączniki. Wybierz $\text{O}_2$ i sprawdź, ile łączników jest między atomami tlenu.'
    state: { czasteczka: n2, model: kulkowy }
  - title: 'Etanol: sprawdź każdą kulkę'
    text: 'Największa budowla. Sprawdź wartościowość: z każdej czarnej kulki wychodzą 4 łączniki, z czerwonej 2, z każdej białej 1.'
    state: { czasteczka: etanol, model: kulkowy }
  - title: A jak jest naprawdę?
    text: 'Model czaszowy tej samej cząsteczki: bez patyczków, atomy ciasno przy sobie. Przełączaj modele i porównaj, co widać lepiej w każdym z nich.'
    state: { czasteczka: etanol, model: czaszowy }
parts:
  - id: model
    name: Atomy w modelu
    text: 'Każda kulka to jeden atom. Kolory są umowne: wodór – biały, tlen – czerwony, azot – niebieski, węgiel – ciemny, chlor – zielony, siarka – żółta. Wielkość kulek pokazuje, który atom jest większy.'
  - id: wiazania
    name: Wiązania (pręciki)
    text: 'Pręcik to symbol **wiązania chemicznego**. Dwa pręciki obok siebie oznaczają wiązanie podwójne, trzy – potrójne. Widać je tylko w modelu kulkowo-pręcikowym; w prawdziwej cząsteczce żadnych patyczków nie ma.'
  - id: zapis
    name: Wzór sumaryczny
    text: 'Małe cyfry na dole to **indeksy**: liczba atomów w jednej cząsteczce (brak cyfry oznacza 1). Duża liczba z przodu to **współczynnik**: liczba osobnych cząsteczek.'
  - id: licznik
    name: Liczba atomów
    text: 'Atomy każdego pierwiastka policzone na rysunku. Gdy cząsteczek jest kilka, współczynnik mnoży każdy indeks.'
  - id: stosunek
    name: Stosunek liczbowy atomów
    text: 'Ile atomów jednego pierwiastka przypada na atomy drugiego w **jednej** cząsteczce. Jeśli liczby mają wspólny dzielnik, stosunek się skraca.'
```

### Wskazówki przestrzenne dla 7 budowli

1. **Woda ($\text{H}_2\text{O}$):** 1 kulka czerwona ($\text{O}$) + 2 kulki białe ($\text{H}$) + 2 pojedyncze łączniki. Zauważ, że cząsteczka wody **nie jest prosta jak linijka**, lecz **zgięta (kątowa)** – przypomina rozwartą literę V (kąt ok. $104{,}5^\circ$).
2. **Tlenek węgla(IV) ($\text{CO}_2$):** 1 kulka czarna ($\text{C}$) + 2 kulki czerwone ($\text{O}$) + 4 łączniki giętkie (po 2 z każdej strony węgla). Oba wiązania podwójne odpychają się jak najdalej od siebie, więc cząsteczka jest **liniowa** (`O=C=O` w jednej linii prostej!).
3. **Amoniak ($\text{NH}_3$):** 1 kulka niebieska ($\text{N}$) + 3 kulki białe ($\text{H}$) + 3 pojedyncze łączniki. Cząsteczka ma kształt niskiej **piramidki trójkątnej** – trzy białe wodory tworzą trójkątną podstawę, a niebieski azot jest jej szczytem.
4. **Metan ($\text{CH}_4$):** 1 kulka czarna ($\text{C}$) + 4 kulki białe ($\text{H}$) + 4 pojedyncze łączniki. Nie układaj jej płasko jak krzyżyk! Rozmieść cztery wodory równomiernie w przestrzeni 3D – powstaje kształt **czworościanu (tetraedru)**, gdzie model stabilnie stoi na dowolnych trzech białych „nóżkach”, a czwarta celuje prosto w górę.
5. **Tlen ($\text{O}_2$):** 2 kulki czerwone ($\text{O}$) połączone **2 giętkimi łącznikami** (wiązanie podwójne `O=O`).
6. **Azot ($\text{N}_2$):** 2 kulki niebieskie ($\text{N}$) połączone **3 giętkimi łącznikami** (wiązanie potrójne `N≡N`). Zwróć uwagę, jak sztywny i trudny do rozłączenia jest ten model w porównaniu z wiązaniem pojedynczym!
7. **Etanol ($\text{C}_2\text{H}_5\text{OH}$):** 2 kulki czarne ($\text{C}$), 1 kulka czerwona ($\text{O}$), 6 kulek białych ($\text{H}$) oraz 8 pojedynczych łączników. Połącz najpierw oba czarne atomy węgla (`C-C`), do pierwszego dodaj 3 wodory, do drugiego 2 wodory oraz czerwoną kulkę tlenu, a do tlenu ostatni, szósty wodór. Cały szkielet lekko zygzakuje w przestrzeni!

```callout
kind: ciekawostka
title: Czy wiązania naprawdę są sztywnymi patyczkami?
text: 'Pamiętaj, że model kulkowo-pręcikowy jest **uproszczeniem**. Między prawdziwymi atomami nie ma drewnianych ani plastikowych patyczków – utrzymują je oddziaływania elektryczne elektronów i jąder. Patyczki pomagają nam jednak zobaczyć kierunki wiązań i trójwymiarowy kształt cząsteczki.'
```

## Część 2: Budujemy fragment kryształu soli kuchennej (NaCl, 2 × 2 × 2)

Teraz zbudujemy coś zupełnie innego niż pojedyncza cząsteczka – fragment **sieci krystalicznej** związku jonowego $\text{NaCl}$. Przygotuj:

- **4 mniejsze kulki** oznaczające kationy sodu ($\text{Na}^+$),
- **4 większe kulki** oznaczające aniony chlorkowe ($\text{Cl}^-$),
- **12 krótkich łączników** (połówek wykałaczek lub sztywnych pręcików), które reprezentują kierunki silnego przyciągania elektrostatycznego między jonami przeciwnych znaków.

```scene
model: chemia/krysztal-jonowy-vs-molekularny
title: 'Wycinek sieci NaCl: od 2 × 2 × 2 do większego kryształu'
caption: 'Kulki są pomniejszone, żeby było widać łączniki. Łącznik nie jest wiązaniem jednej pary – pokazuje kierunek, w którym przyciągają się sąsiednie jony.'
height: 440
params: { panel: jonowy, widok: siec, rozmiar: '2', temperatura: 20, sasiedzi: false }
controls:
  - id: rozmiar
    label: Wycinek sieci
    type: choice
    value: '2'
    options: [{ value: '2', label: '2 × 2 × 2' }, { value: '3', label: '3 × 3 × 3' }]
  - { id: sasiedzi, label: Pokaż sąsiadów środkowego jonu, type: toggle, value: false }
steps:
  - title: Gotowy sześcian
    text: 'Tak wygląda poprawny wycinek $2 \times 2 \times 2$. Mniejsze kulki to kationy $\text{Na}^+$, większe – aniony $\text{Cl}^-$. Porównaj ze swoim modelem.'
    state: { rozmiar: '2', sasiedzi: false }
  - title: Szachownica w każdą stronę
    text: 'Przejdź palcem po dowolnej krawędzi: plus, minus. W górę, w bok i w głąb – znaki zawsze się zmieniają. Policz kulki: 4 kationy, 4 aniony.'
    state: { rozmiar: '2', sasiedzi: false }
  - title: Dokładamy kolejne jony
    text: 'Większy wycinek, $3 \times 3 \times 3$. Reguła się nie zmienia: sąsiadem plusa jest zawsze minus. Prawdziwy kryształ ciągnie się tak dalej przez miliony warstw.'
    state: { rozmiar: '3', sasiedzi: false }
  - title: Jon w samym środku
    text: 'Kation w środku ma teraz komplet: **6 sąsiadów** $\text{Cl}^-$. Z którym z nich miałby tworzyć „cząsteczkę soli”? Z żadnym – należy do całej sieci.'
    state: { rozmiar: '3', sasiedzi: true }
parts:
  - id: kation
    name: 'Kation sodu Na⁺'
    text: 'Jon dodatni. Jest mniejszy od anionu chlorkowego (promień ok. 0,10 nm). W głębi kryształu otacza go 6 anionów.'
  - id: anion
    name: 'Anion chlorkowy Cl⁻'
    text: 'Jon ujemny, wyraźnie większy od kationu sodu (promień ok. 0,18 nm). W głębi kryształu otacza go 6 kationów.'
```

### Instrukcja montażu sześcianu 2 × 2 × 2

1. **Warstwa dolna (jak pole szachownicy $2 \times 2$):** ułóż na stole kwadrat z 4 kulek naprzemiennie – w przeciwległych rogach dwa kationy $\text{Na}^+$, w dwóch pozostałych dwa aniony $\text{Cl}^-$. Połącz sąsiadów 4 łącznikami (kąty proste $90^\circ$).
2. **Warstwa górna (odwrócona szachownica $2 \times 2$):** zbuduj identyczny kwadrat, ale obróć go o $90^\circ$, aby nad każdym $\text{Na}^+$ z dołu znalazł się $\text{Cl}^-$, a nad każdym $\text{Cl}^-$ znalazł się $\text{Na}^+$.
3. **Połącz obie warstwy:** wbij 4 pionowe łączniki w rogi dolnego kwadratu i nałóż warstwę górną.

Schemat rozmieszczenia jonów w obu warstwach widzianych z góry:

```text
Warstwa dolna:        Warstwa górna:

Na+ - Cl-             Cl- - Na+
 |     |               |     |
Cl- - Na+             Na+ - Cl-
```

Postaw gotowy sześcian obok modelu wody ($\text{H}_2\text{O}$) i odpowiedz głośno na najważniejsze pytanie tego laboratorium: **czy w sześcianie $\text{NaCl}$ potrafisz wskazać jedną, odizolowaną parę, która byłaby „cząsteczką soli”?**

Nie! Każdy kation $\text{Na}^+$ w pełnym krysztale przyciąga równomiernie aż 6 sąsiednich anionów $\text{Cl}^-$ (z lewej, prawej, przodu, tyłu, góry i dołu), a każdy anion $\text{Cl}^-$ przyciąga 6 kationów $\text{Na}^+$. Nasz sześcian $2 \times 2 \times 2$ to tylko maleńki wycinek gigantycznej sieci, w której na każdy 1 jon $\text{Na}^+$ przypada dokładnie 1 jon $\text{Cl}^-$ (stosunek $1 : 1$).

## Tabela obserwacji do dziennika laboratoryjnego

Przepisz i uzupełnij (lub porównaj ze swoimi modelami) poniższą tabelę podsumowującą wszystkie 8 konstrukcji:

| Substancja | Wzór sumaryczny | Stosunek liczbowy atomów lub jonów | Łączna liczba łączników (kresek) | Kształt / typ budowy przestrzennej |
| :--- | :---: | :---: | :---: | :--- |
| Woda | $\text{H}_2\text{O}$ | $2\ \text{H} : 1\ \text{O}$ | 2 (pojedyncze) | cząsteczka kątowa (zgięta) |
| Tlenek węgla(IV) | $\text{CO}_2$ | $1\ \text{C} : 2\ \text{O}$ | 4 (dwa podwójne) | cząsteczka liniowa |
| Amoniak | $\text{NH}_3$ | $1\ \text{N} : 3\ \text{H}$ | 3 (pojedyncze) | cząsteczka – piramidka trójkątna |
| Metan | $\text{CH}_4$ | $1\ \text{C} : 4\ \text{H}$ | 4 (pojedyncze) | cząsteczka – czworościan (tetraedr) |
| Tlen | $\text{O}_2$ | $2\ \text{O}$ (1 pierwiastek) | 2 (jedno podwójne) | cząsteczka dwuatomowa, liniowa |
| Azot | $\text{N}_2$ | $2\ \text{N}$ (1 pierwiastek) | 3 (jedno potrójne) | cząsteczka dwuatomowa, liniowa |
| Etanol | $\text{C}_2\text{H}_5\text{OH}$ | $2\ \text{C} : 6\ \text{H} : 1\ \text{O}$ | 8 (pojedyncze) | cząsteczka z krótkim łańcuchem 3D |
| Chlorek sodu | $\text{NaCl}$ | $1\ \text{Na}^+ : 1\ \text{Cl}^-$ | 12 (w wycinku $2 \times 2 \times 2$) | sieć krystaliczna (kryształ jonowy) |

## Analiza błędów: co mogło pójść nie tak?

W prawdziwym laboratorium analiza błędów jest równie ważna jak samo doświadczenie. Przeanalizuj trzy typowe pomyłki z pracowni i sprawdź, czy potrafisz je wyjaśnić.

```reveal
title: 'Błąd 1: Za mało łączników przy węglu'
prompt: 'Jedna z grup zbudowała model $\text{CO}_2$ z czarnej kulki i dwóch czerwonych, używając tylko po jednej wykałaczce z każdej strony (`O-C-O`). Inna grupa w modelu etanolu ($\text{C}_2\text{H}_5\text{OH}$) przyłączyła do drugiego węgla tylko jeden wodór i grupę `-O-H`. Jakie zasady chemiczne zostały złamane w obu modelach?'
hint: 'Sprawdź liczbę łączników wychodzących z każdej kulki węgla (IV) oraz tlenu (II).'
answer: |
  - W niepoprawnym modelu $\text{CO}_2$ (`O-C-O`) kulka węgla ma tylko 2 łączniki zamiast 4, a każda kulka tlenu tylko 1 zamiast 2. Trzeba dołożyć po drugim łączniku z obu stron (`O=C=O`).
  - W niepoprawnym modelu etanolu drugi atom węgla ma tylko 3 łączniki (do pierwszego węgla, 1 wodoru i tlenu), co łamie **czterowartościowość węgla** i daje błędny skład (zamiast 6 wodorów byłoby tylko 5). Trzeba dodać brakującą białą kulkę wodoru z łącznikiem.
```

```reveal
title: 'Błąd 2: Dwa identyczne jony obok siebie w krysztale NaCl'
prompt: 'Podczas składania sześcianu $\text{NaCl}$ ktoś położył warstwę górną dokładnie tak samo jak dolną (nie obracając jej o $90^\circ$), przez co kation $\text{Na}^+$ stanął prosto nad kationem $\text{Na}^+$, a anion $\text{Cl}^-$ nad anionem $\text{Cl}^-$. Dlaczego taki kryształ natychmiast rozpadłby się w przyrodzie?'
hint: 'Przypomnij sobie, jak oddziałują na siebie ładunki elektryczne tego samego znaku.'
answer: 'Ładunki jednoimienne (dwa dodatnie $\text{Na}^+$ i $\text{Na}^+$ albo dwa ujemne $\text{Cl}^-$ i $\text{Cl}^-$) **silnie się odpychają**. Stabilna sieć krystaliczna związku jonowego powstaje wyłącznie wtedy, gdy jony o przeciwnych ładunkach układają się naprzemiennie – wtedy dominuje przyciąganie elektrostatyczne.'
```

```match
title: 'Kontrola zestawu: dopasuj model do liczby części'
task: 'Połącz substancję z dokładnym zestawem kulek i łączników potrzebnym do jej zbudowania.'
pairs:
  - { left: '$\text{CO}_2$', right: '1 czarna, 2 czerwone, 4 łączniki (dwa podwójne)' }
  - { left: '$\text{CH}_4$', right: '1 czarna, 4 białe, 4 pojedyncze łączniki' }
  - { left: '$\text{NH}_3$', right: '1 niebieska, 3 białe, 3 pojedyncze łączniki' }
  - { left: '$\text{C}_2\text{H}_5\text{OH}$', right: '2 czarne, 1 czerwona, 6 białych, 8 łączników' }
  - { left: 'wycinek $\text{NaCl}$ ($2 \times 2 \times 2$)', right: '4 mniejsze fioletowe, 4 większe zielone, 12 łączników' }
```

## Sprawdź się

```quiz
title: 'Quiz po laboratorium: Modele cząsteczek i kryształów'
questions:
  - question: 'Ile łącznie kulek i ile łączników (kresek) potrzeba do zbudowania jednego modelu cząsteczki etanolu ($\text{C}_2\text{H}_5\text{OH}$)?'
    options:
      - { text: '8 kulek i 7 łączników', feedback: 'Policz jeszcze raz atomy w $\text{C}_2\text{H}_5\text{OH}$: $2\ \text{C} + 6\ \text{H} + 1\ \text{O} = 9$ atomów.' }
      - { text: '9 kulek i 8 łączników', correct: true }
      - { text: '9 kulek i 9 łączników', feedback: 'Łańcuch otwarty z 9 atomów połączonych pojedynczymi wiązaniami ma zawsze o 1 wiązanie mniej niż liczba atomów (czyli 8).' }
      - { text: '7 kulek i 8 łączników', feedback: 'Sprawdź liczbę atomów wodoru: 5 przy węglach plus 1 w grupie `-O-H` to razem 6 białych kulek.' }
    explanation: 'Cząsteczka $\text{C}_2\text{H}_5\text{OH}$ składa się z $2 + 5 + 1 + 1 = 9$ atomów (kulek), połączonych 8 wiązaniami pojedynczymi.'
  - question: 'Która cząsteczka ma kształt przestrzenny czworościanu (tetraedru)?'
    options:
      - { text: '$\text{H}_2\text{O}$', feedback: 'Woda ma 3 atomy i kształt kątowy (zgięty).' }
      - { text: '$\text{CO}_2$', feedback: 'Dwutlenek węgla jest cząsteczką liniową.' }
      - { text: '$\text{CH}_4$', correct: true }
      - { text: '$\text{N}_2$', feedback: 'Cząsteczka dwuatomowa leży zawsze na jednej prostej.' }
    explanation: 'W metanie ($\text{CH}_4$) cztery jednakowe wiązania `C-H` rozkładają się równomiernie w przestrzeni 3D, tworząc czworościan.'
  - question: 'Dlaczego w wycinku sieci krystalicznej $\text{NaCl}$ ($2 \times 2 \times 2$) kationy $\text{Na}^+$ i aniony $\text{Cl}^-$ układamy naprzemiennie jak na szachownicy 3D?'
    options:
      - { text: 'Tylko po to, żeby model był bardziej kolorowy.', feedback: 'Naprzemienny układ wynika z praw fizyki, a nie estetyki!' }
      - { text: 'Ponieważ jony o przeciwnych znakach się przyciągają, a jony o tych samych znakach odpychają.', correct: true }
      - { text: 'Ponieważ sód ma wartościowość IV, a chlor wartościowość II.', feedback: 'W $\text{NaCl}$ zarówno sód ($\text{Na}^+$), jak i chlor ($\text{Cl}^-$) są jednowartościowe (I).' }
      - { text: 'Ponieważ $\text{NaCl}$ tworzy kryształ molekularny zbudowany z cząsteczek.', feedback: '$\text{NaCl}$ to kryształ jonowy – nie ma w nim wyodrębnionych cząsteczek!' }
    explanation: 'Regularna, naprzemienna sieć zapewnia maksymalne przyciąganie kationów z anionami i minimalizuje odpychanie jonów tego samego znaku.'
  - question: 'Czym różnią się modele dwóch trójatomowych cząsteczek: $\text{H}_2\text{O}$ i $\text{CO}_2$?'
    options:
      - { text: '$\text{H}_2\text{O}$ ma dwa wiązania pojedyncze i jest zgięta, a $\text{CO}_2$ ma dwa wiązania podwójne i jest liniowa.', correct: true }
      - { text: 'Obie mają wiązania pojedyncze i kształt liniowy.', feedback: 'W $\text{CO}_2$ wiązania są podwójne (`O=C=O`), a woda jest zgięta.' }
      - { text: '$\text{H}_2\text{O}$ ma wiązania podwójne, a $\text{CO}_2$ pojedyncze.', feedback: 'Jest dokładnie odwrotnie – wodór (I) tworzy tylko wiązania pojedyncze, a tlen z węglem w $\text{CO}_2$ wiązania podwójne.' }
      - { text: '$\text{CO}_2$ jest kryształem jonowym, a $\text{H}_2\text{O}$ cząsteczką.', feedback: 'Obie substancje mają budowę cząsteczkową!' }
    explanation: 'Mimo że obie cząsteczki mają po trzy atomy, różnią się zarówno krotnością wiązań, jak i kształtem przestrzennym.'
  - question: 'Co oznacza zapis $\text{NaCl}$ w odniesieniu do zbudowanego sześcianu $2 \times 2 \times 2$?'
    options:
      - { text: 'Że cały kryształ składa się dokładnie z 1 atomu sodu i 1 atomu chloru.', feedback: 'W nawet maleńkim ziarenku soli są miliardy miliardów jonów!' }
      - { text: 'Że na każdy 1 kation $\text{Na}^+$ w sieci krystalicznej przypada dokładnie 1 anion $\text{Cl}^-$.', correct: true }
      - { text: 'Że jeden jon sodu łączy się z jednym jonem chloru wiązaniem potrójnym.', feedback: 'W krysztale jonowym nie ma wiązań potrójnych ani osobnych par – każdy jon oddziałuje ze wszystkimi sąsiadami przeciwnego znaku.' }
      - { text: 'Że w sześcianie $2 \times 2 \times 2$ mieszczą się dokładnie 2 cząsteczki soli.', feedback: 'W wycinku $2 \times 2 \times 2$ są 4 kationy $\text{Na}^+$ i 4 aniony $\text{Cl}^-$, i nie tworzą one osobnych cząsteczek.' }
    explanation: 'Wzór sumaryczny związku jonowego podaje najprostszy stosunek liczbowy kationów do anionów w całej sieci krystalicznej ($1 : 1$).'
```

## Podsumowanie

- **Modele kulkowo-pręcikowe** przekładają płaski wzór strukturalny na trójwymiarową przestrzeń: pokazują zarówno krotność wiązań (1, 2 lub 3 łączniki), jak i kształt cząsteczki (liniowy, kątowy, piramidkowy, czworościenny).
- Liczba łączników wychodzących z każdej kulki w modelu cząsteczki musi dokładnie zgadzać się z **wartościowością pierwiastka** ($\text{H}$ – 1, $\text{O}$ – 2, $\text{N}$ – 3, $\text{C}$ – 4).
- W wycinku kryształu **$\text{NaCl}$ ($2 \times 2 \times 2$)** kationy $\text{Na}^+$ i aniony $\text{Cl}^-$ ułożone są naprzemiennie – taki układ od razu wyjaśnia, dlaczego kryształ jonowy nie składa się z wyodrębnionych cząsteczek.
- Porównując model ze wzorem sumarycznym i strukturalnym, łatwo wykryć brakujące wiązania, złą liczbę atomów lub błędne ułożenie jonów.
- Rzetelne laboratorium kończy się zawsze **zapisem w tabeli obserwacji** i świadomą **analizą błędów**.
