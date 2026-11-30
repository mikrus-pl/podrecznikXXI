---
title: "Moc i energia elektryczna: dżule i kilowatogodziny"
requirements: ["IV.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz różnicę między mocą elektryczną a energią elektryczną oraz wyprowadzisz wzory P = U·I i E = P·t,'
  - 'przeliczysz kilowatogodziny na dżule i megadżule oraz wytłumaczysz, dlaczego rachunki za prąd podaje się w kWh,'
  - 'odczytasz parametry z tabliczek znamionowych urządzeń domowych i obliczysz koszt ich użytkowania,'
  - 'wskażesz konkretne, oparte na fizyce sposoby ograniczania zużycia energii elektrycznej w domu.'
keywords: [moc elektryczna, energia elektryczna, wat, kilowatogodzina, dżul, tabliczka znamionowa, tryb standby, klasa energetyczna]
---

## Zagadka czajnika i domowego routera

Spójrz na dwa zupełnie różne urządzenia, które prawdopodobnie stoją w twoim domu. Czajnik elektryczny ma ogromną moc – aż **$2200\ \text{W}$**. Domowy router Wi-Fi jest ponad dwieście razy słabszy: pobiera zaledwie **$10\ \text{W}$**.

Które z tych dwóch urządzeń zużyje więcej energii elektrycznej w ciągu miesiąca, jeśli czajnik włącza się na 5 minut dziennie, a router pracuje bez przerwy całą dobę? Intuicja podpowiada, że winowajcą na rachunku musi być potężny czajnik. Tymczasem rachunek pokazuje coś dokładnie odwrotnego:

- czajnik przez 30 dni pracuje łącznie przez $2{,}5\ \text{h}$, zużywając $5{,}5\ \text{kWh}$,
- router przez 30 dni pracuje przez $720\ \text{h}$, zużywając **$7{,}2\ \text{kWh}$**!

Ta prosta zagadka natychmiast odsłania najważniejsze rozróżnienie tej lekcji: **moc** mówi, jak szybko urządzenie pobiera energię, ale o wielkości rachunku decyduje całkowita **energia**, czyli moc pomnożona przez czas działania.

## Skąd biorą się wzory P = U · I oraz E = P · t?

Zacznij od obwodu z poprzedniej lekcji – tym razem scena liczy także moc żarówki.

```scene
model: fizyka/laboratorium-obwodow
title: Od napięcia i prądu do mocy i energii
caption: 'Jasność żarówki zależy od jej mocy. Stoper pod tabelą liczy energię przez 20 sekund od ostatniej zmiany. Model: przewody i źródło bez oporu, żarówka o stałym oporze; tempo kropek i skala jasności są umowne.'
height: 440
params: { uklad: jedna, moc: true }
controls:
  - { id: napiecie, label: Napięcie źródła U, type: slider, min: 3, max: 12, step: 0.5, value: 9, unit: V }
  - { id: opor1, label: Opór żarówki R, type: slider, min: 4, max: 30, step: 0.5, value: 4.5, unit: Ω }
  - { id: ruch, label: Ruch elektronów i stoper, type: toggle, value: true }
steps:
  - title: Znany obwód, nowe pytanie
    text: 'Źródło $9\ \text{V}$ i żarówka o oporze $4{,}5\ \Omega$: płynie prąd $2\ \text{A}$. Każdy kulomb ładunku oddaje w żarówce $9\ \text{J}$ energii, a w każdej sekundzie przepływają przez nią $2$ kulomby. Ile energii żarówka dostaje w ciągu sekundy?'
    state: { napiecie: 9, opor1: 4.5 }
  - title: Wolt razy amper
    text: '$9$ dżuli na kulomb razy $2$ kulomby na sekundę to $18$ dżuli na sekundę. To właśnie **moc**: $P = U \cdot I = 18\ \text{W}$. Znajdziesz ją w drugim wierszu nad schematem i w ostatniej kolumnie tabeli.'
    state: { napiecie: 9, opor1: 4.5 }
  - title: Energia rośnie z czasem
    text: 'Pod tabelą biegnie stoper. Żarówka o mocy $18\ \text{W}$ zamienia w światło i ciepło $18\ \text{J}$ w każdej sekundzie, więc po $10\ \text{s}$ jest to $180\ \text{J}$, a po $20\ \text{s}$ już $360\ \text{J}$. Energia to moc razy czas: $E = P \cdot t$.'
    state: { napiecie: 9, opor1: 4.5 }
  - title: Połowa napięcia, ćwierć mocy
    text: 'Napięcie spada o połowę. Prąd też spada o połowę, bo $I = \frac{U}{R}$. Moc maleje więc **czterokrotnie**: $4{,}5\ \text{V} \cdot 1\ \text{A} = 4{,}5\ \text{W}$. Żarówka wyraźnie przygasa, a stoper nalicza energię cztery razy wolniej.'
    state: { napiecie: 4.5, opor1: 4.5 }
  - title: Twoja kolej
    text: 'Moc $9\ \text{W}$ da się uzyskać na kilka sposobów, na przykład przy $9\ \text{V}$ i $9\ \Omega$. Znajdź suwakami jeszcze dwa takie ustawienia. Co mają wspólnego iloczyny $U \cdot I$ we wszystkich trzech?'
    state: { napiecie: 9, opor1: 9 }
parts:
  - id: bateria
    name: Źródło napięcia
    text: 'Napięcie $U$ mówi, ile dżuli energii dostaje każdy kulomb ładunku: $1\ \text{V} = 1\ \frac{\text{J}}{\text{C}}$.'
  - id: ladunki
    name: Elektrony
    text: 'Tempo kropek jest proporcjonalne do natężenia prądu $I$, czyli do liczby kulombów przepływających w każdej sekundzie: $1\ \text{A} = 1\ \frac{\text{C}}{\text{s}}$.'
  - id: zarowka-1
    name: Żarówka
    text: 'Zamienia energię elektryczną w światło i ciepło. Im większa moc $P = U \cdot I$, tym jaśniej świeci.'
  - id: bilans
    name: Rachunek mocy
    text: 'Najpierw prąd z napięcia i oporu, potem moc: $P = U \cdot I$. Jednostką jest wat: $1\ \text{W} = 1\ \text{V} \cdot 1\ \text{A} = 1\ \frac{\text{J}}{\text{s}}$.'
  - id: tabela
    name: Tabela i stoper energii
    text: 'W ostatniej kolumnie moc żarówki. Pod tabelą energia zamieniona od ostatniej zmiany ustawień: $E = P \cdot t$, w dżulach.'
```

Wzór na moc elektryczną wcale nie wymaga wkuwania na pamięć – wystarczy przypomnieć sobie fizyczny sens wolta i ampera z poprzedniej lekcji:

- **Napięcie $U$** informuje, ile dżuli energii elektrycznej pole przekazuje każdemu kulombowi ładunku ($1\ \text{V} = 1\ \frac{\text{J}}{\text{C}}$).
- **Natężenie $I$** informuje, ile kulombów ładunku przepływa przez urządzenie w każdej sekundzie ($1\ \text{A} = 1\ \frac{\text{C}}{\text{s}}$).

Jeśli pomnożysz ilość energii przypadającej na jeden kulomb przez liczbę kulombów przepływających w ciągu sekundy, kulomby się skracają i dostajesz liczbę **dżuli na sekundę**:

```derivation
title: 'Wyprowadzenie – Skąd z iloczynu wolta i ampera bierze się wat?'
intro: 'Sprawdzamy, jaką jednostkę otrzymamy, mnożąc jednostkę napięcia ($1\ \text{V}$) przez jednostkę natężenia prądu ($1\ \text{A}$).'
steps:
  - eq: '1\ \text{V} \cdot 1\ \text{A}'
    op: 'Zastępujemy wolt i amper ich definicjami w układzie SI'
    why: 'Wolt to energia przypadająca na jeden kulomb ładunku ($1\ \text{V} = 1\ \frac{\text{J}}{\text{C}}$), a amper to ładunek przepływający w ciągu jednej sekundy ($1\ \text{A} = 1\ \frac{\text{C}}{\text{s}}$).'
  - eq: '1\ \frac{\text{J}}{\text{C}} \cdot 1\ \frac{\text{C}}{\text{s}}'
    op: 'Skracamy kulomby ($\text{C}$) w liczniku i mianowniku'
    why: 'Jednostka ładunku występuje jednocześnie w mianowniku pierwszego ułamka i w liczniku drugiego.'
  - eq: '1\ \frac{\text{J}}{\text{s}}'
    op: 'Zapisujemy dżul na sekundę jako wat ($\text{W}$)'
    why: 'Liczba dżuli energii przekazywanej w każdej sekundzie to definicja wata – podstawowej jednostki mocy $P$ (od ang. *power*).'
  - eq: '1\ \text{W}'
result: 'Iloczyn $1\ \text{V} \cdot 1\ \text{A}$ daje dokładnie $1\ \text{W}$, skąd wynika wzór na moc elektryczną $P = U \cdot I$.'
```

A ilość energii przekazywanej (zamienianej w ciepło, światło lub pracę mechaniczną) w ciągu jednej sekundy to właśnie **moc**!

```callout
kind: definicja
title: Moc elektryczna i energia elektryczna
text: |
  **Moc elektryczna** odbiornika równa się iloczynowi napięcia na jego zaciskach i natężenia prądu płynącego przez ten odbiornik:

  $$
  P = U \cdot I
  $$

  Jednostką mocy jest **wat** ($1\ \text{W} = 1\ \text{J/s}$). **Energia elektryczna** zamieniona w urządzeniu podczas pracy ze stałą mocą $P$ przez czas $t$ wynosi:

  $$
  E = P \cdot t
  $$

  a po podstawieniu $P = U \cdot I$:

  $$
  E = U \cdot I \cdot t
  $$
```

```derivation
title: 'Przykład – Moc ładowarki szybkiego ładowania'
intro: 'Nowoczesna ładowarka podaje do smartfona napięcie $U = 9\ \text{V}$ przy natężeniu prądu $I = 2\ \text{A}$.'
steps:
  - eq: 'P = U \cdot I'
    op: 'Podstawiamy napięcie $U$ oraz natężenie prądu $I$'
    why: 'Moc elektryczna $P$ (od ang. *power*) jest iloczynem napięcia na wyjściu ładowarki i natężenia prądu $I$ (od ang. *intensity*).'
  - eq: 'P = 9\ \text{V} \cdot 2\ \text{A}'
    op: 'Wykonujemy mnożenie'
    why: 'Iloczyn wolta i ampera daje bezpośrednio waty ($1\ \text{V} \cdot 1\ \text{A} = 1\ \text{W}$).'
  - eq: 'P = 18\ \text{W}'
result: 'Moc ładowarki wynosi $18\ \text{W}$, co oznacza, że w każdej sekundzie przekazuje ona układowi ładowania $18\ \text{J}$ energii.'
```

Większość tej energii trafia do akumulatora jako energia chemiczna, a drobna część zamienia się w ciepło – dlatego ładowarka robi się lekko ciepła.

## Dlaczego rachunek za prąd jest w kilowatogodzinach (kWh), a nie w dżulach?

W układzie SI podstawową jednostką energii jest **dżul** ($1\ \text{J} = 1\ \text{W} \cdot 1\ \text{s}$). Problem w tym, że w skali domowej jeden dżul to bardzo mała porcja energii – tyle potrzeba, by podnieść małe jabłko na wysokość jednego metra.

Gdyby elektrownia rozliczała mieszkanie w dżulach, przeciętny miesięczny rachunek wynosiłby około **$900\,000\,000\ \text{J}$** (dziewięćset milionów dżuli!). Łatwo o pomyłkę w zerach, dlatego w energetyce stosuje się wygodniejszą, większą jednostkę energii: **kilowatogodzinę ($\text{kWh}$)**.

```derivation
title: 'Wyprowadzenie – Ile dżuli kryje się w $1\ \text{kWh}$?'
intro: 'Jedna kilowatogodzina to energia zużyta przez urządzenie o mocy $1\ \text{kW}$ w czasie $1\ \text{h}$.'
steps:
  - eq: '1\ \text{kWh} = 1\ \text{kW} \cdot 1\ \text{h}'
    op: 'Zamieniamy kilowat na waty oraz godzinę na sekundy'
    why: 'Aby przejść na dżule (układ SI), zamieniamy obie jednostki na podstawowe: $1\ \text{kW} = 1000\ \text{W}$ oraz $1\ \text{h} = 3600\ \text{s}$.'
  - eq: '1\ \text{kWh} = 1000\ \text{W} \cdot 3600\ \text{s}'
    op: 'Mnożymy wartości liczbowe ($1000 \cdot 3600$)'
    why: 'Ponieważ $1\ \text{W} = 1\ \text{J/s}$, iloczyn wata i sekundy daje dokładnie dżul ($1\ \text{W} \cdot 1\ \text{s} = 1\ \text{J}$).'
  - eq: '1\ \text{kWh} = 3\,600\,000\ \text{J}'
    op: 'Zapisujemy wynik w megadżulach (dzielimy przez milion)'
    why: 'Przedrostek *mega* ($\text{M}$) oznacza milion ($1\ \text{MJ} = 1\,000\,000\ \text{J}$), co upraszcza zapis z wieloma zerami.'
  - eq: '1\ \text{kWh} = 3{,}6\ \text{MJ}'
result: 'Dokładny przelicznik wynosi $1\ \text{kWh} = 3\,600\,000\ \text{J}$, czyli $3{,}6\ \text{MJ}$.'
```

```callout
kind: uwaga
title: Kilowatogodzina to energia, a nie moc!
text: 'W języku potocznym zdarza się słyszeć błędne określenie „kilowaty na godzinę”. W symbolu $\text{kWh}$ **mnożymy** kilowaty przez godziny, a nie dzielimy! Kilowat ($\text{kW}$) to jednostka **mocy** (jak szybko płynie energia), natomiast kilowatogodzina ($\text{kWh}$) to jednostka **energii** (ile energii zużyto łącznie).'
```

Żeby dobrze poczuć, ile to jest **$1\ \text{kWh}$**, wyobraź sobie, że ta jedna porcja energii wystarcza na:
- zagotowanie około 8–9 litrów zimnej wody w czajniku elektrycznym,
- pół godziny nieprzerwanej pracy suszarki do włosów o mocy $2000\ \text{W}$,
- aż **100 godzin** świecenia nowoczesnej żarówki LED o mocy $10\ \text{W}$!

## Tabliczki znamionowe i realny koszt pracy urządzeń

Na obudowie każdego sprzętu elektrycznego (z tyłu telewizora, pod czajnikiem, na ładowarce) znajdziesz **tabliczkę znamionową**. Producent podaje na niej między innymi napięcie zasilania (w Polsce zwykle $230\ \text{V}$, $50\ \text{Hz}$) oraz **moc znamionową** w watach lub kilowatach.

Warto zwrócić uwagę na ważny szczegół: **moc znamionowa to moc maksymalna podczas pełnej pracy elementu grzejnego lub silnika**. Urządzenia wyposażone w termostat – takie jak **lodówka**, żelazko czy piekarnik – włączają się okresowo. Lodówka o mocy znamionowej $150\ \text{W}$ nie pobiera $150\ \text{W}$ przez 24 godziny na dobę; jej sprężarka pracuje łącznie przez kilka godzin dziennie, a przez resztę czasu utrzymuje chłód dzięki izolacji termicznej.

Sprawdź na kalkulatorze, jak z mocy i czasu pracy powstaje rachunek.

```scene
model: fizyka/rachunek-za-prad
title: Od tabliczki znamionowej do rachunku
caption: 'Kliknij urządzenie, a przyciskami − i + zmieniaj czas jego pracy w ciągu doby. Scena liczy energię dla 30 dni; jedna zielona kratka to 1 kWh. Cena 1 zł za kWh jest uproszczona, jak w tabeli poniżej.'
height: 440
params: { zestaw: zagadka, dni: 30 }
controls:
  - id: zestaw
    label: Urządzenia
    type: choice
    value: zagadka
    options:
      - { value: zagadka, label: czajnik i router }
      - { value: zarowki, label: żarówka i LED }
      - { value: dom, label: cały dom }
  - { id: cena, label: Cena 1 kWh, type: slider, min: 0.5, max: 2, step: 0.05, value: 1, unit: zł }
steps:
  - title: Moc z tabliczki, czas z życia
    text: 'Czajnik ma na tabliczce znamionowej $2200\ \text{W}$, ale pracuje tylko $5$ minut dziennie. W miesiącu to $30 \cdot 5\ \text{min} = 2{,}5\ \text{h}$. Energia: $E = P \cdot t = 2{,}2\ \text{kW} \cdot 2{,}5\ \text{h} = 5{,}5\ \text{kWh}$. Każda zielona kratka to $1\ \text{kWh}$.'
    state: { zestaw: zagadka, cena: 1, wybrane: czajnik }
  - title: Słaby, ale wytrwały
    text: 'Router pobiera tylko $10\ \text{W}$, za to bez przerwy: $30 \cdot 24\ \text{h} = 720\ \text{h}$. Wychodzi $0{,}01\ \text{kW} \cdot 720\ \text{h} = 7{,}2\ \text{kWh}$ – więcej niż czajnik! O rachunku decyduje iloczyn mocy i czasu, a nie sama moc.'
    state: { zestaw: zagadka, cena: 1, wybrane: router }
  - title: Kilowatogodziny i megadżule
    text: 'Ta sama energia w dwóch jednostkach: $5{,}5\ \text{kWh} = 5{,}5 \cdot 3{,}6\ \text{MJ} = 19{,}8\ \text{MJ}$, czyli prawie $20$ milionów dżuli. Dlatego domowy licznik liczy w kilowatogodzinach.'
    state: { zestaw: zagadka, cena: 1, wybrane: czajnik }
  - title: Stara żarówka kontra LED
    text: 'Obie dają tyle samo światła i świecą po $4$ godziny dziennie. Żarówka żarowa $60\ \text{W}$ zużywa $7{,}2\ \text{kWh}$, a LED $9\ \text{W}$ tylko $1{,}08\ \text{kWh}$, czyli o $85\%$ mniej.'
    state: { zestaw: zarowki, cena: 1, wybrane: zarowka }
  - title: Cały dom
    text: 'Sześć urządzeń z tabeli poniżej. Długie paski mają nie tylko lodówka i czajnik, ale też sprzęty w trybie czuwania, które przez całą dobę „nic nie robią”. Razem $53{,}48\ \text{kWh}$, czyli przy cenie $1\ \text{zł}$ za kilowatogodzinę $53{,}48\ \text{zł}$ miesięcznie.'
    state: { zestaw: dom, cena: 1, wybrane: lodowka }
  - title: Cena kilowatogodziny
    text: 'Zużycie energii zostało takie samo, zmieniła się tylko cena: $53{,}48\ \text{kWh} \cdot 1{,}20\ \text{zł} \approx 64{,}18\ \text{zł}$. Fizyka liczy kilowatogodziny, a rachunek przelicza je na złotówki.'
    state: { zestaw: dom, cena: 1.2, wybrane: lodowka }
  - title: Twoja kolej
    text: 'Wybierz urządzenie i przyciskami − i + zmieniaj czas jego pracy. O ile spadnie rachunek, gdy sprzęty w trybie czuwania będą wyłączane na noc ($16\ \text{h}$ zamiast $24\ \text{h}$)? A ile kosztowałby czajnik włączany na $20$ minut dziennie?'
    state: { zestaw: dom, cena: 1, wybrane: czuwanie }
parts:
  - id: tabliczka
    name: Moc z tabliczki znamionowej
    text: 'Moc urządzenia podczas pełnej pracy, w watach. Mówi, **jak szybko** urządzenie pobiera energię, a nie ile jej zużyje.'
  - id: czas
    name: Czas pracy
    text: 'Ile urządzenie pracuje w ciągu doby. Przyciski − i + zmieniają czas wybranego urządzenia. Dla lodówki liczy się tylko czas pracy sprężarki, nie cała doba.'
  - id: slupek
    name: Energia w kilowatogodzinach
    text: 'Długość paska to energia zużyta w miesiącu: $E = P \cdot t$. Małe urządzenie pracujące całą dobę może mieć dłuższy pasek niż mocne, ale włączane na chwilę.'
  - id: kratka
    name: Jedna kilowatogodzina
    text: 'Kratka to $1\ \text{kWh} = 1000\ \text{W} \cdot 3600\ \text{s} = 3{,}6\ \text{MJ}$. Przy bardzo dużym zużyciu scena przechodzi na kratki po $10$ albo $100\ \text{kWh}$ i zapisuje to w tym miejscu.'
  - id: rachunek
    name: Rachunek krok po kroku
    text: 'Dla wybranego urządzenia: czas pracy w miesiącu w godzinach, potem energia w kilowatogodzinach i w megadżulach.'
  - id: razem
    name: Suma
    text: 'Energia wszystkich urządzeń razem i jej koszt: liczba kilowatogodzin razy cena jednej kilowatogodziny.'
```

Porównajmy miesięczne zużycie energii i orientacyjny koszt (przy uproszczonej cenie **$1\ \text{zł}$ za $1\ \text{kWh}$**) dla popularnych urządzeń domowych przez 30 dni:

| Urządzenie | Moc znamionowa | Typowy czas pracy w miesiącu | Energia miesięczna | Orientacyjny koszt ($1\ \text{zł/kWh}$) |
| --- | --- | --- | --- | --- |
| Czajnik elektryczny | $2200\ \text{W}$ ($2{,}2\ \text{kW}$) | $5\ \text{h}$ ($10\ \text{min}$ dziennie) | $11{,}0\ \text{kWh}$ | $11{,}00\ \text{zł}$ |
| Tradycyjna żarówka żarowa | $60\ \text{W}$ ($0{,}06\ \text{kW}$) | $120\ \text{h}$ ($4\ \text{h}$ dziennie) | $7{,}2\ \text{kWh}$ | $7{,}20\ \text{zł}$ |
| Żarówka LED (taka sama jasność) | $9\ \text{W}$ ($0{,}009\ \text{kW}$) | $120\ \text{h}$ ($4\ \text{h}$ dziennie) | $1{,}08\ \text{kWh}$ | $1{,}08\ \text{zł}$ |
| Ładowarka smartfona | $20\ \text{W}$ ($0{,}02\ \text{kW}$) | $45\ \text{h}$ ($1{,}5\ \text{h}$ dziennie) | $0{,}9\ \text{kWh}$ | $0{,}90\ \text{zł}$ |
| Lodówka (praca okresowa sprężarki) | $150\ \text{W}$ ($0{,}15\ \text{kW}$) | ok. $150\ \text{h}$ aktywnego chłodzenia | $22{,}5\ \text{kWh}$ | $22{,}50\ \text{zł}$ |
| Sprzęty w trybie czuwania (*standby*) razem | $15\ \text{W}$ ($0{,}015\ \text{kW}$) | $720\ \text{h}$ ($24\ \text{h}$ dziennie) | $10{,}8\ \text{kWh}$ | $10{,}80\ \text{zł}$ |

```steps
title: Jak policzyć koszt prądu dla dowolnego urządzenia
steps:
  - icon: 1️⃣
    title: Zamień moc z watów na kilowaty
    text: 'Odczytaj moc z tabliczki znamionowej i podziel ją przez $1000$. Przykład: $1800\ \text{W} = 1{,}8\ \text{kW}$, a $9\ \text{W} = 0{,}009\ \text{kW}$.'
  - icon: 2️⃣
    title: Wyraź czas pracy w godzinach
    text: 'Jeśli czas podano w minutach, podziel go przez $60$. Przykład: $15\ \text{min}$ po podzieleniu przez $60$ daje $0{,}25\ \text{h}$.'
  - icon: 3️⃣
    title: Oblicz energię w kilowatogodzinach
    text: 'Pomnóż moc w kilowatach przez czas w godzinach: $E = P\ [\text{kW}] \cdot t\ [\text{h}]$.'
  - icon: 4️⃣
    title: Pomnóż przez cenę jednej kilowatogodziny
    text: 'Wynik w $\text{kWh}$ pomnóż przez stawkę z rachunku (np. $1\ \text{zł/kWh}$). Otrzymasz dokładny koszt w złotych.'
done: Rachunek policzony!
```

## Jak oszczędzać energię elektryczną z głową?

Znajomość fizyki pozwala odróżnić realne oszczędności od drobnych gestów, które niewiele zmieniają. Najwięcej energii w domu pochłaniają **urządzenia grzejne i chłodzące** oraz te, które pracują przez wiele godzin dziennie:

- **Gotuj tyle wody, ile faktycznie potrzebujesz:** woda ma bardzo duże ciepło właściwe. Zagotowanie pełnego czajnika ($1{,}5\ \text{l}$) zamiast jednego kubka ($0{,}3\ \text{l}$) zużywa pięć razy więcej energii elektrycznej – nadmiar gorącej wody po prostu stygnie i ogrzewa powietrze w kuchni.
- **Zamień żarówki żarowe na LED:** stara żarówka $60\ \text{W}$ zamienia około 95% energii w ciepło i zaledwie 5% w światło widzialne. Dioda LED $9\ \text{W}$ daje tyle samo światła, pobierając **85% mniej energii**.
- **Korzystaj z niższych temperatur prania i programów Eco:** większość energii zużywanej przez pralkę i zmywarkę idzie na podgrzewanie wody, a nie na obracanie bębna. Pranie w $30^\circ\text{C}$ zamiast $60^\circ\text{C}$ może zmniejszyć zużycie prądu o ponad połowę.
- **Zadbaj o lodówkę i klasę energetyczną:** nie stawiaj lodówki tuż obok piekarnika ani grzejnika, nie wkładaj do niej gorących garnków i dbaj o szczelność uszczelek. Przy zakupie nowego sprzętu sprawdzaj unijną **etykietę energetyczną** (skala od A do G) oraz konkretną liczbę $\text{kWh/rok}$ podaną na naklejce.
- **Ogranicz zbędny tryb czuwania (*standby*):** pojedyncza nowoczesna ładowarka pozostawiona w gniazdku bez telefonu pobiera znikome ułamki wata, ale stare dekodery, konsole w trybie szybkiego startu czy wzmacniacze pracujące całą dobę mogą w skali roku kosztować ponad sto złotych.

```callout
kind: wskazowka
title: Jak czytać unijną etykietę energetyczną?
text: 'Nowe etykiety energetyczne (od A do G) zlikwidowały mylące oznaczenia typu A+++. Obok kolorowej skali zawsze znajduje się konkretna liczba – na przykład roczne zużycie energii lodówki w $\text{kWh/rok}$ albo zużycie pralki w $\text{kWh}$ na $100$ cykli prania. Dzięki niej w kilka sekund obliczysz różnicę w kosztach prądu przez 10 lat używania sprzętu.'
```

## Zadania i utrwalenie

```reveal
title: 'Zadanie 1: Suszenie włosów w kWh, MJ i złotówkach'
prompt: 'Suszarka do włosów o mocy znamionowej $1800\ \text{W}$ pracowała bez przerwy przez $15\ \text{minut}$. Oblicz zużytą energię elektryczną w kilowatogodzinach oraz w megadżulach, a także koszt tego suszenia przy cenie $1\ \text{zł/kWh}$.'
hint: 'Zamień $1800\ \text{W}$ na kilowaty, a $15\ \text{min}$ na ułamek godziny. Pamiętaj, że $1\ \text{kWh} = 3{,}6\ \text{MJ}$.'
steps:
  - label: 'Krok 1 – Zamiana mocy na kilowaty i czasu na godziny'
    text: 'Zamieniamy moc suszarki z watów na kilowaty (dzielimy przez $1000$):'
    eq: 'P = \frac{1800}{1000}\ \text{kW} = 1{,}8\ \text{kW}'
    op: 'Zamieniamy czas z minut na godziny (dzielimy przez $60$)'
    why: 'Aby otrzymać energię od razu w kilowatogodzinach ($\text{kWh}$), moc $P$ (od ang. *power*) wyrażamy w $\text{kW}$, a czas $t$ (od ang. *time*) w godzinach ($\text{h}$).'
  - eq: 't = \frac{15}{60}\ \text{h} = 0{,}25\ \text{h}'
    op: 'Obliczamy energię elektryczną ze wzoru $E = P \cdot t$'
    why: 'Mnożymy moc w kilowatach przez czas w godzinach, otrzymując wynik bezpośrednio w $\text{kWh}$.'
  - label: 'Krok 2 – Energia w kilowatogodzinach'
    eq: 'E = 1{,}8\ \text{kW} \cdot 0{,}25\ \text{h} = 0{,}45\ \text{kWh}'
    op: 'Przeliczamy kilowatogodziny na megadżule (mnożymy przez $3{,}6$)'
    why: 'Każda kilowatogodzina odpowiada dokładnie $3{,}6\ \text{MJ}$ ($1000\ \text{W} \cdot 3600\ \text{s}$).'
  - label: 'Krok 3 – Energia w megadżulach'
    eq: 'E = 0{,}45 \cdot 3{,}6\ \text{MJ} = 1{,}62\ \text{MJ}'
    note: 'Sprawdzenie w jednostkach SI: $1800\ \text{W} \cdot 900\ \text{s}$ daje $1\,620\,000\ \text{J}$, czyli również $1{,}62\ \text{MJ}$.'
    op: 'Obliczamy koszt suszenia przy cenie $1\ \text{zł/kWh}$'
    why: 'Mnożymy zużycie energii w kilowatogodzinach przez stawkę za jedną kilowatogodzinę.'
  - label: 'Krok 4 – Koszt zużytej energii'
    eq: 'K = 0{,}45\ \text{kWh} \cdot 1\ \text{zł/kWh} = 0{,}45\ \text{zł}'
result: 'Suszarka zużyła $0{,}45\ \text{kWh}$ ($1{,}62\ \text{MJ}$) energii elektrycznej, a koszt tego suszenia wynosi **$0{,}45\ \text{zł}$** ($45$ groszy).'
```

```reveal
title: 'Zadanie 2: Ile oszczędza wymiana żarówek na LED w ciągu roku?'
prompt: 'W pokoju tradycyjna żarówka o mocy $60\ \text{W}$ świeci średnio $4\ \text{godziny}$ dziennie przez cały rok ($365\ \text{dni}$). Oblicz, ile pieniędzy zaoszczędzisz w ciągu roku, zastępując ją żarówką LED o mocy $9\ \text{W}$ (przyjmij cenę $1\ \text{zł/kWh}$). Ile wyniesie oszczędność dla całego mieszkania z $10$ takimi lampami?'
hint: 'Najwygodniej policzyć najpierw różnicę mocy $\Delta P = 60\ \text{W} - 9\ \text{W}$, zamienić ją na kilowaty i pomnożyć przez całkowity roczny czas świecenia.'
steps:
  - label: 'Krok 1 – Całkowity roczny czas świecenia'
    eq: 't = 4\ \text{h/dzień} \cdot 365\ \text{dni} = 1460\ \text{h}'
    op: 'Obliczamy różnicę mocy $\Delta P$ między żarówką tradycyjną a LED'
    why: 'Zamiast liczyć osobno koszty obu żarówek, szybciej od razu wyznaczyć moc zaoszczędzoną w każdej godzinie świecenia.'
  - label: 'Krok 2 – Oszczędność mocy na jednej lampie'
    eq: '\Delta P = 60\ \text{W} - 9\ \text{W} = 51\ \text{W}'
    op: 'Zamieniamy różnicę mocy z watów na kilowaty (dzielimy przez $1000$)'
    why: 'Moc w kilowatach pomnożona przez czas w godzinach da wynik od razu w kilowatogodzinach ($\text{kWh}$).'
  - eq: '\Delta P = 0{,}051\ \text{kW}'
    op: 'Obliczamy roczną oszczędność energii ze wzoru $\Delta E = \Delta P \cdot t$'
    why: 'Iloczyn zaoszczędzonej mocy $\Delta P$ i czasu świecenia $t$ określa ilość energii, której nie pobierzemy z sieci w ciągu roku.'
  - label: 'Krok 3 – Zaoszczędzona energia i pieniądze w ciągu roku'
    eq: '\Delta E = 0{,}051\ \text{kW} \cdot 1460\ \text{h} = 74{,}46\ \text{kWh}'
    op: 'Przeliczamy energię na koszt przy cenie $1\ \text{zł/kWh}$ i mnożymy przez $10$ lamp'
    why: 'Dla jednej lampy każda kilowatogodzina to $1\ \text{zł}$ (czyli $74{,}46\ \text{zł}$ rocznie), a dla $10$ identycznych punktów świetlnych oszczędność jest dziesięciokrotnie większa.'
  - eq: 'K_{10} = 10 \cdot 74{,}46\ \text{zł} = 744{,}60\ \text{zł}'
result: 'Roczna oszczędność na jednej żarówce to **$74{,}46\ \text{zł}$** (zakup LED zwraca się już po kilku tygodniach!), a dla $10$ lamp aż **$744{,}60\ \text{zł}$** każdego roku.'
```

```flashcards
title: Szybkie powtórzenie wzorów i jednostek
cards:
  - { front: 'Wzór na moc elektryczną $P$', back: '$P = U \cdot I$ (napięcie razy natężenie prądu; jednostka: wat, $\text{W}$)' }
  - { front: 'Wzór na energię elektryczną $E$', back: '$E = P \cdot t$ oraz $E = U \cdot I \cdot t$ (jednostki: dżul $\text{J}$ lub kilowatogodzina $\text{kWh}$)' }
  - { front: 'Ile dżuli ma $1\ \text{kWh}$?', back: '$1\ \text{kWh} = 3\,600\,000\ \text{J}$, czyli dokładnie $3{,}6\ \text{MJ}$ (ponieważ $1000\ \text{W} \cdot 3600\ \text{s}$)' }
  - { front: 'Dlaczego lodówka o mocy $150\ \text{W}$ nie zużywa $3{,}6\ \text{kWh}$ dziennie?', back: 'Ponieważ ma termostat – jej sprężarka włącza się okresowo tylko wtedy, gdy temperatura w środku lekko wzrośnie.' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Urządzenie podłączone do napięcia 230 V pobiera prąd o natężeniu 5 A. Jaką ma moc elektryczną?
    options:
      - text: '1150 W'
        correct: true
      - text: '46 W'
        feedback: 'Moc obliczamy jako iloczyn $P = U \cdot I$, a nie iloraz $\frac{U}{I}$ (iloraz dałby opór w omach!).'
      - text: '235 W'
        feedback: 'Napięcia i natężenia nie dodajemy – mnożymy je przez siebie.'
  - question: Ile dżuli energii odpowiada dokładnie 2 kWh?
    options:
      - text: '7 200 000 J (czyli 7,2 MJ)'
        correct: true
      - text: '2000 J'
        feedback: 'Pamiętaj, że $1\ \text{h} = 3600\ \text{s}$, więc jedna kilowatogodzina to $3{,}6\ \text{MJ}$, a dwie to $7{,}2\ \text{MJ}$.'
      - text: '72 000 J'
        feedback: 'Sprawdź liczbę zer: $2 \cdot 1000\ \text{W} \cdot 3600\ \text{s} = 7\,200\,000\ \text{J}$.'
  - question: Które zdanie poprawnie odróżnia kilowat (kW) od kilowatogodziny (kWh)?
    options:
      - text: Kilowat jest jednostką mocy (tempa zużycia energii), a kilowatogodzina jest jednostką samej energii.
        correct: true
      - text: Kilowatogodzina jest jednostką mocy, a kilowat jest jednostką energii.
        feedback: 'Jest dokładnie odwrotnie – moc mierzymy w watach i kilowatach, a energię w dżulach i kilowatogodzinach.'
      - text: Obie jednostki mierzą tę samą wielkość, tylko w różnej skali.
        feedback: 'Nie – jedna określa szybkość przekazywania energii, a druga jej łączną ilość w danym czasie.'
  - question: Które działania w domu realnie i zauważalnie obniżają zużycie energii elektrycznej?
    multiple: true
    options:
      - { text: 'Gotowanie w czajniku tylko takiej ilości wody, jaka jest aktualnie potrzebna.', correct: true }
      - { text: 'Zastąpienie starych żarówek żarowych oświetleniem LED.', correct: true }
      - { text: 'Obniżenie temperatury prania w pralce z 60 °C do 30–40 °C przy lekko zabrudzonych ubraniach.', correct: true }
      - { text: 'Korzystanie z tradycyjnej żarówki 60 W zamiast LED, bo ma większą moc i szybciej oświetla pokój.' }
    explanation: Największe oszczędności daje ograniczenie zbędnego grzania wody oraz wymiana nieefektywnych źródeł światła na LED. Światło z LED i żarówki rozchodzi się z tą samą prędkością światła!
  - question: Piecyk elektryczny o mocy 2000 W pracował przez 30 minut. Ile energii zużył?
    options:
      - text: '1 kWh'
        correct: true
      - text: '60 kWh'
        feedback: 'Minuty trzeba zamienić na godziny ($30\ \text{min} = 0{,}5\ \text{h}$), a waty na kilowaty ($2000\ \text{W} = 2\ \text{kW}$).'
      - text: '4 kWh'
        feedback: 'Zostało wykonane dzielenie zamiast mnożenia – iloczyn $2\ \text{kW} \cdot 0{,}5\ \text{h}$ wynosi dokładnie $1\ \text{kWh}$.'
```

## Podsumowanie

- **Moc elektryczna** określa tempo zamiany energii elektrycznej na inne formy energii i wynosi $P = U \cdot I$ (w watach, $1\ \text{W} = 1\ \text{J/s}$).
- **Energia elektryczna** zużyta przez odbiornik zależy zarówno od jego mocy, jak i od czasu pracy: $E = P \cdot t$ (czyli $E = U \cdot I \cdot t$).
- Na rachunkach za prąd energię podaje się w **kilowatogodzinach**, ponieważ dżul jest zbyt małą jednostką do skali domowej: $1\ \text{kWh} = 3\,600\,000\ \text{J}$ (czyli dokładnie $3{,}6\ \text{MJ}$).
- Odczytując **tabliczkę znamionową**, pamiętaj, że urządzenia z termostatem (np. lodówka) pracują okresowo, a urządzenia o małej mocy działające bez przerwy (np. router czy tryb *standby*) mogą w skali miesiąca zużyć zaskakująco dużo energii.
- Największe, oparte na fizyce oszczędności energii w domu przynoszą: rozsądne podgrzewanie wody (czajnik, pralka), oświetlenie LED, właściwe ustawienie lodówki oraz wybór urządzeń o wysokiej klasie energetycznej.
