---
title: "Pitagoras w świecie realnym: drabina, dach, ekran i najkrótsza droga"
requirements: ["kl7-8.3.4", "kl7-8.3.9"]
minutes: 45
status: szkic
goals:
  - 'zbudujesz prosty model geometryczny z trójkątem prostokątnym dla rzeczywistych obiektów i wskażesz przyjęte uproszczenia,'
  - 'obliczysz wysokość sięgania drabiny, długość krokwi dachu, szerokość i przekątną ekranu oraz zysk na trasie skrótem,'
  - 'wykorzystasz trójkę 3–4–5 do sprawdzania kąta prostego w terenie i ocenisz sensowność otrzymanego wyniku.'
keywords: [modelowanie geometryczne, twierdzenie Pitagorasa, drabina, dach, przekątna ekranu, skrót, kąt prosty na budowie]
---

## Czy nowy telewizor zmieści się we wnęce?

Wyobraź sobie, że planujesz zakup 55-calowego telewizora i chcesz go wstawić do wnęki w meblościance o szerokości **115 cm**. Producent na wielkiej naklejce podaje wyłącznie **przekątną ekranu** (55 cali) i proporcję boków **16 : 9**, ale nigdzie nie widać szerokości w centymetrach. Czy pudło wejdzie do wnęki, czy skończy się kłopotliwym zwrotem do sklepu?

To idealne zadanie dla **modelowania geometrycznego**: prawdziwy przedmiot (telewizor, drabina, dach czy boisko) zamieniasz na prosty rysunek z figurą geometryczną – najczęściej z trójkątem prostokątnym – liczysz brakujący wymiar i wracasz z odpowiedzią do realnego świata!

## Jak zbudować dobry model geometryczny?

Rzeczywiste przedmioty mają zaokrąglone rogi, wystające śrubki, grubość belek i lekkie nierówności. Żeby użyć matematyki, trzeba przyjąć **rozsądne uproszczenia** – na przykład potraktować drabinę jako prosty odcinek, a ścianę jako linię idealnie prostopadłą do równego podłoża.

```steps
title: Cztery kroki modelowania z twierdzeniem Pitagorasa
steps:
  - icon: '✏️'
    title: '1. Naszkicuj sytuację i znajdź kąt prosty'
    text: 'Narysuj prosty schemat i zaznacz, gdzie w naturze powstaje kąt $90^\circ$ (pionowa ściana i pozioma ziemia, krawędzie prostokątnego boiska, narożnik ekranu).'
  - icon: '🔍'
    title: '2. Nazwij przyjęte uproszczenia'
    text: 'Zastanów się, co pomijasz (np. grubość ramki ekranu, ugięcie linki latawca, grubość szczebli drabiny) – dzięki temu wiesz, jak dokładny jest wynik i czy trzeba zostawić margines zapasu.'
  - icon: '📏'
    title: '3. Ujednolić jednostki i policz brakujący bok'
    text: 'Zanim podniesiesz cokolwiek do kwadratu, zamień wszystkie wymiary na tę samą jednostkę (np. wszystko na metry albo wszystko na centymetry).'
  - icon: '🧠'
    title: '4. Sprawdź realny sens odpowiedzi'
    text: 'Czy drabina o długości $5\ \text{m}$ może sięgać na wysokość $6\ \text{m}$? Oczywiście nie! Krótka kontrola zdrowym rozsądkiem natychmiast wyłapuje pomyłkę w dodawaniu i odejmowaniu kwadratów.'
done: Model gotowy do działania!
```

## Cztery klasyki z codziennego życia

### 1. Drabina oparta o ścianę

```scene
model: matematyka/pitagoras-ukladanka
title: Drabina oparta o ścianę
caption: 'Model: ściana pionowa, ziemia pozioma, drabina to prosty odcinek długości $5\ \text{m}$. Suwak odsuwa dół drabiny od ściany.'
height: 470
params: { tryb: praktyka, obiekt: drabina, dlugosc: 5 }
controls:
  - { id: odl, label: Odległość dołu od ściany, type: slider, min: 0.6, max: 4.8, step: 0.2, value: 1.4, unit: m }
steps:
  - title: Sytuacja
    text: 'Drabina ma $5\ \text{m}$, jej dół stoi $1{,}4\ \text{m}$ od ściany. Jak wysoko sięga czubek?'
    state: { odl: 1.4, pokaz: 0 }
  - title: Model z trójkątem
    text: 'Ściana i ziemia tworzą kąt prosty. Drabina leży naprzeciwko niego, więc jest przeciwprostokątną. Pomijamy grubość drabiny i nierówności podłoża.'
    state: { odl: 1.4, pokaz: 1 }
  - title: Rachunek
    text: 'Szukamy przyprostokątnej: $h^2 = 5^2 - 1{,}4^2 = 25 - 1{,}96 = 23{,}04$, więc $h = 4{,}8\ \text{m}$. Kontrola sensu: $4{,}8 < 5$, czubek jest niżej, niż wynosi długość drabiny.'
    state: { odl: 1.4, pokaz: 2 }
  - title: Dół odjeżdża
    text: 'Dół stoi teraz $3\ \text{m}$ od ściany: $h^2 = 25 - 9 = 16$, $h = 4\ \text{m}$. Dół przesunął się o $1{,}6\ \text{m}$, a czubek opadł tylko o $0{,}8\ \text{m}$.'
    state: { odl: 3, pokaz: 2 }
  - title: Twoja kolej
    text: 'Odsuwaj dół po $20\ \text{cm}$ i patrz na wysokość. Kiedy czubek opada powoli, a kiedy gwałtownie?'
    state: { odl: 4, pokaz: 2 }
parts:
  - id: figura
    name: Ściana, ziemia i drabina
    text: 'Ściana jest pionowa, ziemia pozioma – to uproszczenie daje kąt prosty.'
  - id: kat-prosty
    name: Ukryty trójkąt prostokątny
    text: 'Kąt prosty jest tam, gdzie spotykają się kierunek poziomy i pionowy albo wysokość z podstawą.'
  - id: przyprostokatne
    name: Przyprostokątne
    text: 'Dwa boki przy kącie prostym.'
  - id: przeciwprostokatna
    name: Przeciwprostokątna
    text: 'Bok naprzeciwko kąta prostego – najdłuższy w trójkącie.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tego trójkąta: wzór, liczby, wynik.'
```

Drabina o długości $5\ \text{m}$ stoi oparta o pionową ścianę tak, że jej podstawa jest odsunięta od ściany o $1{,}4\ \text{m}$. Na jaką wysokość sięga czubek drabiny?

- **Model**: drabina to przeciwprostokątna ($5\ \text{m}$), odległość od ściany ($1{,}4\ \text{m}$) i wysokość ściany ($h$) to przyprostokątne. Zakładamy, że ściana jest pionowa, podłoże płaskie, a drabina prosta.

```derivation
title: 'Przykład 1 – jak wysoko sięga drabina?'
task: 'h^2 + 1{,}4^2 = 5^2'
idea: 'Twierdzenie Pitagorasa: w trójkącie prostokątnym kwadraty dwóch krótszych boków (przyprostokątnych) razem dają kwadrat najdłuższego boku – przeciwprostokątnej, która leży naprzeciw kąta prostego. Tu przeciwprostokątną jest drabina, a szukana wysokość $h$ to przyprostokątna – więc od kwadratu długości drabiny odejmiemy kwadrat odległości od ściany.'
steps:
  - eq: 'h^2 + 1{,}4^2 = 5^2'
    op: 'Liczymy kwadraty: $1{,}4^2 = 1{,}96$ i $5^2 = 25$'
    why: 'Kwadrat to liczba pomnożona przez siebie: $1{,}4^2 = 1{,}4 \cdot 1{,}4$, a nie $1{,}4 \cdot 2$. Liczymy $14 \cdot 14 = 196$ i oddzielamy dwa miejsca po przecinku – po jednym z każdego czynnika.'
  - eq: 'h^2 + 1{,}96 = 25'
    op: 'Odejmujemy $1{,}96$ od obu stron'
    why: 'Jak na wadze szalkowej: zdejmujemy to samo z obu szalek i równowaga zostaje. Po lewej zostaje samo $h^2$.'
  - eq: 'h^2 = 25 - 1{,}96 = 23{,}04'
    op: 'Szukamy dodatniej liczby, której kwadrat to $23{,}04$'
    why: 'Pierwiastek odwraca podnoszenie do kwadratu, a długość jest dodatnia. Bez kalkulatora: w decymetrach boki to $14$ i $50$, a trójka $14, 48, 50$ to podwojona trójka pitagorejska $7, 24, 25$ – więc $h = 48\ \text{dm} = 4{,}8\ \text{m}$ (sprawdzenie: $4{,}8 \cdot 4{,}8 = 23{,}04$).'
  - eq: 'h = \sqrt{23{,}04} = 4{,}8\ \text{m}'
final: 'h = 4{,}8\ \text{m}'
result: 'Czubek drabiny sięga na wysokość **$4{,}8\ \text{m}$** (kontrola sensu: $4{,}8\ \text{m} < 5\ \text{m}$).'
```

```derivation
title: 'Co się stanie, gdy dół drabiny odjedzie dalej od ściany?'
intro: 'Podstawa drabiny odjeżdża o kolejne $1{,}6\ \text{m}$, więc stoi teraz $3\ \text{m}$ od ściany. Sprawdzamy nową wysokość $h$.'
parts:
  - label: 'a) Na jakiej wysokości jest teraz czubek?'
    task: 'h^2 = 5^2 - 3^2'
    idea: 'Ten sam trójkąt prostokątny co w przykładzie 1: drabina ($5\ \text{m}$) jest przeciwprostokątną, tylko przyprostokątna przy ziemi ma teraz $3\ \text{m}$. Szukamy przyprostokątnej, więc od kwadratu drabiny odejmujemy kwadrat odległości od ściany.'
    steps:
      - eq: 'h^2 = 5^2 - 3^2'
        op: 'Liczymy kwadraty'
      - eq: 'h^2 = 25 - 9 = 16'
        op: 'Szukamy dodatniej liczby, której kwadrat to $16$'
        why: 'Pierwiastek odwraca podnoszenie do kwadratu: $4 \cdot 4 = 16$. Ujemne $-4$ też daje $16$ po podniesieniu do kwadratu, ale wysokość nie może być ujemna.'
      - eq: 'h = \sqrt{16} = 4\ \text{m}'
    final: 'h = 4\ \text{m}'
  - label: 'b) O ile opadł czubek drabiny?'
    task: '4{,}8\ \text{m} - 4\ \text{m}'
    idea: 'Porównujemy nową wysokość z wysokością z przykładu 1 ($4{,}8\ \text{m}$) – różnica to obniżenie czubka.'
    final: '4{,}8\ \text{m} - 4\ \text{m} = 0{,}8\ \text{m}'
result: 'Przesunięcie dołu drabiny o $1{,}6\ \text{m}$ obniżyło jej górny koniec tylko o **$0{,}8\ \text{m}$** (sięga teraz na **$4\ \text{m}$**).'
```

### 2. Przekątna i szerokość ekranu (telewizor 55 cali)

```scene
model: matematyka/pitagoras-ukladanka
title: 'Ekran: boki i przekątna'
caption: 'Wybierz, co jest znane: boki ekranu albo jego przekątna w calach (proporcje $16 : 9$). Przerywane linie to wnęka w meblościance.'
height: 470
params: { tryb: praktyka, obiekt: ekran }
controls:
  - id: dane
    label: Co znasz?
    type: choice
    options: [{ value: boki, label: boki ekranu }, { value: przekatna, label: 'przekątną (16 : 9)' }]
  - { id: szer, label: Szerokość, type: slider, min: 30, max: 130, step: 2, value: 48, unit: cm }
  - { id: wys, label: Wysokość, type: slider, min: 20, max: 80, step: 2, value: 36, unit: cm }
  - { id: cale, label: Przekątna, type: slider, min: 24, max: 75, step: 1, value: 55, unit: cali }
steps:
  - title: Monitor 48 na 36
    text: 'Ekran ma $48\ \text{cm}$ szerokości i $36\ \text{cm}$ wysokości. Narożnik ekranu to kąt prosty, a przekątna jest przeciwprostokątną.'
    state: { dane: boki, szer: 48, wys: 36, wneka: 0, pokaz: 1 }
  - title: Przekątna w centymetrach i calach
    text: '$d^2 = 48^2 + 36^2 = 3600$, więc $d = 60\ \text{cm}$. Jeden cal to $2{,}54\ \text{cm}$, stąd $60 : 2{,}54 \approx 23{,}6$ cala.'
    state: { dane: boki, szer: 48, wys: 36, wneka: 0, pokaz: 2 }
  - title: Telewizor 55 cali
    text: 'Teraz odwrotnie: znamy przekątną $55$ cali i proporcje $16 : 9$. Boki zapisujemy jako $16x$ i $9x$. Czy ekran zmieści się we wnęce o szerokości $115\ \text{cm}$?'
    state: { dane: przekatna, cale: 55, wneka: 115, pokaz: 1 }
  - title: Jednostka x
    text: '$(16x)^2 + (9x)^2 = 337x^2$, więc przekątna to $x\sqrt{337} \approx 18{,}36x$. Stąd $x \approx 7{,}61\ \text{cm}$, a szerokość $16x \approx 121{,}8\ \text{cm}$ – więcej niż $115\ \text{cm}$.'
    state: { dane: przekatna, cale: 55, wneka: 115, pokaz: 2 }
  - title: Twoja kolej
    text: 'Zmniejszaj przekątną suwakiem. Jaki największy ekran $16 : 9$ zmieści się we wnęce? Pamiętaj, że obudowa jest jeszcze trochę szersza od samego ekranu.'
    state: { dane: przekatna, cale: 55, wneka: 115, pokaz: 2 }
parts:
  - id: figura
    name: Ekran
    text: 'Prostokąt. Producent podaje jego przekątną w calach.'
  - id: kat-prosty
    name: Ukryty trójkąt prostokątny
    text: 'Kąt prosty jest tam, gdzie spotykają się kierunek poziomy i pionowy albo wysokość z podstawą.'
  - id: przyprostokatne
    name: Przyprostokątne
    text: 'Dwa boki przy kącie prostym.'
  - id: przeciwprostokatna
    name: Przeciwprostokątna
    text: 'Bok naprzeciwko kąta prostego – najdłuższy w trójkącie.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tego trójkąta: wzór, liczby, wynik.'
```

```derivation
title: 'Przykład 2a – przekątna monitora'
intro: 'Ekran monitora ma $48\ \text{cm}$ szerokości i $36\ \text{cm}$ wysokości. Szukamy jego przekątnej w centymetrach i w calach ($1\ \text{cal} = 2{,}54\ \text{cm}$).'
parts:
  - label: 'a) Przekątna w centymetrach'
    task: 'd^2 = 48^2 + 36^2'
    idea: 'Narożnik ekranu to kąt prosty, więc szerokość i wysokość są przyprostokątnymi, a przekątna – przeciwprostokątną. Z twierdzenia Pitagorasa kwadrat przekątnej to suma kwadratów boków.'
    steps:
      - eq: 'd^2 = 48^2 + 36^2'
        op: 'Liczymy kwadraty boków: $48^2 = 2304$, $36^2 = 1296$'
      - eq: 'd^2 = 2304 + 1296 = 3600'
        op: 'Szukamy dodatniej liczby, której kwadrat to $3600$'
        why: 'Pierwiastek odwraca podnoszenie do kwadratu. $60 \cdot 60 = 3600$ (bo $6 \cdot 6 = 36$ i dwa zera), a długość jest dodatnia.'
      - eq: 'd = \sqrt{3600} = 60\ \text{cm}'
    final: 'd = 60\ \text{cm}'
  - label: 'b) Przekątna w calach'
    task: '60 : 2{,}54'
    idea: 'Producenci podają przekątną w calach. Pytamy, ile razy odcinek $2{,}54\ \text{cm}$ (jeden cal) mieści się w $60\ \text{cm}$ – więc dzielimy.'
    steps:
      - eq: '60 : 2{,}54 = 6000 : 254'
        op: 'Dzielimy pisemnie (albo kalkulatorem)'
        why: 'Mnożymy dzielną i dzielnik przez $100$ – iloraz się nie zmienia (ile razy $2{,}54$ mieści się w $60$, tyle razy $254$ mieści się w $6000$), a dzielimy już przez liczbę naturalną.'
      - eq: '6000 : 254 \approx 23{,}6'
    final: 'd \approx 23{,}6\ \text{cala}'
result: 'To klasyczny monitor **24-calowy** (przekątna **$60\ \text{cm}$**, czyli około **$23{,}6\ \text{cala}$**).'
```

```derivation
title: 'Przykład 2b – czy telewizor zmieści się we wnęce?'
intro: 'Wracamy do zagadki z początku lekcji: telewizor ma przekątną $55\ \text{cali}$ i proporcje boków $16 : 9$, a wnęka – $115\ \text{cm}$ szerokości. Szukamy szerokości ekranu.'
parts:
  - label: 'a) Przekątna w centymetrach'
    task: '55 \cdot 2{,}54'
    idea: 'Jeden cal to $2{,}54\ \text{cm}$, więc $55$ cali to $55$ odcinków po $2{,}54\ \text{cm}$ – mnożymy.'
    final: 'd = 55 \cdot 2{,}54 = 139{,}7\ \text{cm}'
  - label: 'b) Szerokość ekranu'
    task: '(16x)^2 + (9x)^2 = d^2'
    idea: 'Proporcja $16 : 9$ znaczy, że szerokość to $16$ jednakowych odcinków $x$, a wysokość – $9$ takich odcinków. Szerokość, wysokość i przekątna tworzą trójkąt prostokątny, więc z twierdzenia Pitagorasa wyznaczamy $x$, a szerokość to $16x$.'
    steps:
      - eq: '(16x)^2 + (9x)^2 = d^2'
        op: 'Podnosimy do kwadratu oba czynniki w nawiasie'
        why: 'Kwadrat to mnożenie przez siebie: $(16x)^2 = 16x \cdot 16x = 16 \cdot 16 \cdot x \cdot x = 256x^2$. Do kwadratu idzie i liczba, i $x$; tak samo $(9x)^2 = 81x^2$.'
      - eq: '256x^2 + 81x^2 = d^2'
        op: 'Dodajemy wyrazy podobne'
        why: '$256$ kawałków $x^2$ i jeszcze $81$ takich kawałków to razem $256 + 81 = 337$ kawałków $x^2$.'
      - eq: '337x^2 = d^2'
        op: 'Pierwiastkujemy obie strony'
        why: 'Równe liczby dodatnie mają równe pierwiastki. $\sqrt{337x^2} = \sqrt{337} \cdot x$, bo pierwiastek z iloczynu to iloczyn pierwiastków, a $x > 0$. Liczba $337$ nie jest kwadratem liczby całkowitej, więc z kalkulatora $\sqrt{337} \approx 18{,}36$.'
      - eq: 'd = x\sqrt{337} \approx 18{,}36x'
        op: 'Podstawiamy $d = 139{,}7\ \text{cm}$ z punktu a)'
      - eq: '139{,}7 \approx 18{,}36x'
        op: 'Dzielimy obie strony przez $18{,}36$'
        why: '$18{,}36$ odcinków $x$ daje razem $139{,}7\ \text{cm}$, więc jeden odcinek jest $18{,}36$ razy krótszy.'
      - eq: 'x \approx 139{,}7 : 18{,}36 \approx 7{,}61\ \text{cm}'
        op: 'Szerokość to $16$ takich odcinków'
      - eq: '16x \approx 16 \cdot 7{,}61 \approx 121{,}8\ \text{cm}'
    final: '16x \approx 121{,}8\ \text{cm}'
result: 'Sam obraz ma szerokość około **$121{,}8\ \text{cm}$** (a z obudową jeszcze nieco więcej). Do wnęki o szerokości $115\ \text{cm}$ telewizor **się nie zmieści** – brakuje prawie $7\ \text{cm}$!'
```

### 3. Krokwie dachu dwuspadowego

```scene
model: matematyka/pitagoras-ukladanka
title: Krokiew dachu dwuspadowego
caption: 'Przekrój dachu to trójkąt równoramienny. Ustaw szerokość domu i wysokość dachu.'
height: 470
params: { tryb: praktyka, obiekt: dach }
controls:
  - { id: szer, label: Szerokość domu, type: slider, min: 6, max: 16, step: 1, value: 12, unit: m }
  - { id: wys, label: Wysokość dachu, type: slider, min: 1, max: 6, step: 0.5, value: 2.5, unit: m }
steps:
  - title: Przekrój dachu
    text: 'Dom ma $12\ \text{m}$ szerokości, kalenica wznosi się $2{,}5\ \text{m}$ ponad strop. Jak długa jest krokiew od kalenicy do krawędzi muru?'
    state: { szer: 12, wys: 2.5, pokaz: 0 }
  - title: Połowa szerokości
    text: 'Wysokość dachu dzieli przekrój na dwa trójkąty prostokątne. Przyprostokątne to $2{,}5\ \text{m}$ i **połowa** szerokości domu, czyli $6\ \text{m}$ – nie całe $12\ \text{m}$.'
    state: { szer: 12, wys: 2.5, pokaz: 1 }
  - title: Długość krokwi
    text: '$k^2 = 6^2 + 2{,}5^2 = 36 + 6{,}25 = 42{,}25$, więc $k = 6{,}5\ \text{m}$. Z okapem $0{,}5\ \text{m}$ cieśla zamawia belki po $7\ \text{m}$.'
    state: { szer: 12, wys: 2.5, pokaz: 2 }
  - title: Twoja kolej
    text: 'Dom o szerokości $8\ \text{m}$ i dach wysoki na $3\ \text{m}$. Oblicz długość krokwi, a potem sprawdź w następnym kroku.'
    state: { szer: 8, wys: 3, pokaz: 1 }
  - title: Sprawdzenie
    text: 'Połowa szerokości to $4\ \text{m}$, więc $k^2 = 16 + 9 = 25$ i $k = 5\ \text{m}$.'
    state: { szer: 8, wys: 3, pokaz: 2 }
parts:
  - id: figura
    name: Dom i dach
    text: 'Dach jest symetryczny, więc kalenica leży dokładnie nad środkiem domu.'
  - id: kat-prosty
    name: Ukryty trójkąt prostokątny
    text: 'Kąt prosty jest tam, gdzie spotykają się kierunek poziomy i pionowy albo wysokość z podstawą.'
  - id: przyprostokatne
    name: Przyprostokątne
    text: 'Dwa boki przy kącie prostym.'
  - id: przeciwprostokatna
    name: Przeciwprostokątna
    text: 'Bok naprzeciwko kąta prostego – najdłuższy w trójkącie.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tego trójkąta: wzór, liczby, wynik.'
```

Dom ma szerokość $12\ \text{m}$, a symetryczny dach dwuspadowy wznosi się w środku (w kalenicy) na wysokość $2{,}5\ \text{m}$ ponad strop. Jaką długość ma jedna ukośna belka dachu (krokiew) od kalenicy do krawędzi muru?

- **Model**: przekrój dachu to trójkąt równoramienny o podstawie $12\ \text{m}$ i wysokości $2{,}5\ \text{m}$. Wysokość dzieli go na dwa trójkąty prostokątne o przyprostokątnych $6\ \text{m}$ (połowa szerokości domu!) i $2{,}5\ \text{m}$.

```derivation
title: 'Przykład 3 – długość krokwi dachu dwuspadowego'
intro: 'Krokiew jest przeciwprostokątną trójkąta o przyprostokątnych $6\ \text{m}$ (połowa szerokości domu) i $2{,}5\ \text{m}$ (wysokość dachu). Cieśla dolicza jeszcze $0{,}5\ \text{m}$ okapu.'
parts:
  - label: 'a) Długość krokwi'
    task: 'k^2 = 6^2 + 2{,}5^2'
    idea: 'Wysokość dachu stoi prostopadle do stropu, więc krokiew leży naprzeciw kąta prostego. Z twierdzenia Pitagorasa jej kwadrat to suma kwadratów dwóch krótszych boków.'
    steps:
      - eq: 'k^2 = 6^2 + 2{,}5^2'
        op: 'Liczymy kwadraty: $6^2 = 36$, $2{,}5^2 = 6{,}25$'
        why: '$2{,}5^2 = 2{,}5 \cdot 2{,}5 = 6{,}25$, a nie $5$ – kwadrat to mnożenie liczby przez siebie, nie przez $2$.'
      - eq: 'k^2 = 36 + 6{,}25 = 42{,}25'
        op: 'Szukamy dodatniej liczby, której kwadrat to $42{,}25$'
        why: 'W decymetrach przyprostokątne to $25$ i $60$ – pięć razy więcej niż w trójce pitagorejskiej $5, 12, 13$. Krokiew ma więc $5 \cdot 13 = 65\ \text{dm} = 6{,}5\ \text{m}$ (sprawdzenie: $6{,}5 \cdot 6{,}5 = 42{,}25$).'
      - eq: 'k = \sqrt{42{,}25} = 6{,}5\ \text{m}'
    final: 'k = 6{,}5\ \text{m}'
  - label: 'b) Belka z okapem'
    task: '6{,}5\ \text{m} + 0{,}5\ \text{m}'
    idea: 'Okap chroniący ścianę przed deszczem wystaje $0{,}5\ \text{m}$ poza mur wzdłuż skosu dachu – belka musi być dłuższa o ten kawałek.'
    final: '6{,}5\ \text{m} + 0{,}5\ \text{m} = 7\ \text{m}'
result: 'Sama krokiew nad budynkiem ma **$6{,}5\ \text{m}$**, a z okapem cieśla musi zamówić belki długości **$7\ \text{m}$**.'
```

### 4. Skrót po przekątnej boiska i kontrola kąta prostego 3–4–5

```derivation
title: 'Przykład 4 – ile metrów oszczędza skrót po przekątnej boiska?'
intro: 'Prostokątne boisko ma wymiary $80\ \text{m} \times 60\ \text{m}$. Porównujemy drogę wzdłuż dwóch boków z drogą na skróty po przekątnej.'
parts:
  - label: 'a) Droga wzdłuż dwóch boków'
    task: '80\ \text{m} + 60\ \text{m}'
    idea: 'Idąc wzdłuż linii, przechodzimy całą długość i całą szerokość boiska.'
    final: 's_{\text{boki}} = 80 + 60 = 140\ \text{m}'
  - label: 'b) Droga po przekątnej'
    task: 'd^2 = 80^2 + 60^2'
    idea: 'Dwa sąsiednie boki boiska tworzą kąt prosty, a przekątna leży naprzeciw niego – jest przeciwprostokątną. Z twierdzenia Pitagorasa jej kwadrat to suma kwadratów boków.'
    steps:
      - eq: 'd^2 = 80^2 + 60^2'
        op: 'Liczymy kwadraty: $80^2 = 6400$, $60^2 = 3600$'
        why: '$80^2 = 80 \cdot 80$: mnożymy $8 \cdot 8 = 64$ i dopisujemy dwa zera – po jednym z każdego czynnika.'
      - eq: 'd^2 = 6400 + 3600 = 10\,000'
        op: 'Szukamy dodatniej liczby, której kwadrat to $10\,000$'
        why: '$100 \cdot 100 = 10\,000$. Można też zauważyć, że w dziesiątkach metrów boki to $8$ i $6$ – podwojona trójka $3, 4, 5$, więc przekątna to $10$ dziesiątek metrów.'
      - eq: 'd = \sqrt{10\,000} = 100\ \text{m}'
    final: 'd = 100\ \text{m}'
  - label: 'c) Ile metrów oszczędza skrót?'
    task: '140\ \text{m} - 100\ \text{m}'
    idea: 'Od drogi wzdłuż boków odejmujemy drogę po przekątnej.'
    final: '140\ \text{m} - 100\ \text{m} = 40\ \text{m}'
result: 'Skrót po przekątnej ma **$100\ \text{m}$** i jest krótszy aż o **$40\ \text{m}$**!'
```

```scene
model: matematyka/pitagoras-ukladanka
title: Kąt prosty na budowie
caption: 'Wzdłuż ścian odmierzono $3\ \text{m}$ i $4\ \text{m}$. Suwak to odczyt z miarki między tymi dwoma punktami. Rysunek pokazuje kąt między ścianami.'
height: 470
params: { tryb: odwrotne, a: 3, b: 4 }
controls:
  - { id: c, label: Odczyt z miarki, type: slider, min: 4, max: 6, step: 0.1, value: 5, unit: m }
steps:
  - title: Miarka pokazuje 5 m
    text: '$3^2 + 4^2 = 25$ i $5^2 = 25$. Równość zachodzi, więc – z twierdzenia odwrotnego – narożnik ma dokładnie $90^\circ$.'
    state: { c: 5, pokaz: 2 }
  - title: Miarka pokazuje 5,1 m
    text: '$5{,}1^2 = 26{,}01$ to więcej niż $25$. Kąt jest za szeroki, czyli rozwarty – sznurki trzeba zsunąć.'
    state: { c: 5.1, pokaz: 2 }
  - title: Miarka pokazuje 4,9 m
    text: '$4{,}9^2 = 24{,}01$ to mniej niż $25$. Kąt jest za wąski, czyli ostry – sznurki trzeba rozsunąć.'
    state: { c: 4.9, pokaz: 2 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak co $10\ \text{cm}$. O ile stopni zmienia się kąt, gdy odczyt różni się od $5\ \text{m}$ o $20\ \text{cm}$?'
    state: { c: 5.2, pokaz: 2 }
parts:
  - id: trojkat
    name: Trójkąt
    text: 'Kąt badamy zawsze naprzeciwko najdłuższego boku.'
  - id: kwadrat-a
    name: Kwadrat na pierwszym krótszym boku
    text: 'Jego pole to kwadrat długości boku.'
  - id: kwadrat-b
    name: Kwadrat na drugim krótszym boku
    text: 'Jego pole dodajemy do pola pierwszego kwadratu.'
  - id: kwadrat-c
    name: Kwadrat na najdłuższym boku
    text: 'Gdy trójkąt jest prostokątny, ma dokładnie takie pole jak dwa pozostałe kwadraty razem.'
  - id: rachunek
    name: Rachunek
    text: 'Suma kwadratów dwóch krótszych boków porównana z kwadratem najdłuższego.'
```

A jak na budowie sprawdzić, czy dwie ściany fundamentu tworzą idealny kąt prosty? Wystarczy zwykła miarka zwijana i **twierdzenie odwrotne do twierdzenia Pitagorasa**! Budowlaniec odmierza od narożnika $3\ \text{m}$ wzdłuż pierwszej ściany (albo $6\ \text{m}$ przy większym budynku) i $4\ \text{m}$ wzdłuż drugiej (albo $8\ \text{m}$), po czym mierzy odległość między tymi dwoma punktami. Jeśli miarka pokazuje dokładnie **$5\ \text{m}$** (lub $10\ \text{m}$), narożnik ma pewne $90^\circ$. Jeśli wychodzi na przykład $5{,}1\ \text{m}$ – kąt jest zbyt szeroki (rozwarty) i sznurki trzeba zsunąć!

```callout
kind: uwaga
title: Najczęstsza pułapka – mieszanie jednostek i zapomniany kontekst!
text: 'W zadaniach praktycznych wymiary często są podane w różnych jednostkach – np. długość drabiny w metrach ($4\ \text{m}$), a odsunięcie od ściany w centymetrach ($80\ \text{cm}$). Zawsze ujednolić je przed rachunkiem! Po drugie: czytaj uważnie pytanie – np. przy latawcu trzeba dodać wysokość ręki trzymającej sznurek, a przy zamawianiu lin czy belek uwzględnić zapas.'
```

## Ułóż etapy modelowania i rozwiąż zadania z życia

```order
task: 'Ułóż etapy rozwiązywania problemu z życia metodą modelowania geometrycznego we właściwej kolejności:'
items:
  - 'Zrób uproszczony szkic sytuacji i wskaż ukryty trójkąt prostokątny.'
  - 'Zapisz przyjęte uproszczenia i ujednolić wszystkie jednostki długości.'
  - 'Oblicz szukaną długość z twierdzenia Pitagorasa (lub trójkąta szczególnego).'
  - 'Zinterpretuj wynik w kontekście zadania (uwzględnij np. zapas lub wysokość startową) i sprawdź jego realny sens.'
```

```reveal
title: Zadanie 1 – jak wysoko leci latawiec?
prompt: 'Latawiec wisi na napiętej lince o długości $50\ \text{m}$. Kolega stoi dokładnie pod latawcem w odległości $30\ \text{m}$ od osoby puszczającej latawiec. Dłoń trzymająca szpulkę znajduje się na wysokości $1{,}5\ \text{m}$ nad ziemią. Na jakiej wysokości nad ziemią leci latawiec? Jakie uproszczenie przyjmujemy?'
hint: 'Najpierw oblicz pionową wysokość latawca powyżej dłoni (z trójkąta o przeciwprostokątnej $50\ \text{m}$ i podstawie $30\ \text{m}$), a potem dodaj $1{,}5\ \text{m}$!'
idea: 'Przyjmujemy, że linka jest idealnie prosta i napięta (bez zwisu), a teren między osobami – poziomy. Wtedy linka ($50\ \text{m}$), poziomy odcinek $30\ \text{m}$ na wysokości dłoni i pion pod latawcem tworzą trójkąt prostokątny: linka to przeciwprostokątna, a szukana wysokość $h$ ponad dłonią – przyprostokątna. Na koniec doliczamy wysokość dłoni.'
steps:
  - eq: 'h^2 + 30^2 = 50^2'
    op: 'Liczymy kwadraty: $30^2 = 900$, $50^2 = 2500$'
  - eq: 'h^2 + 900 = 2500'
    op: 'Odejmujemy $900$ od obu stron'
    why: 'Jak na wadze szalkowej: zdejmujemy po $900$ z obu szalek, równowaga zostaje, a po lewej zostaje samo $h^2$.'
  - eq: 'h^2 = 2500 - 900 = 1600'
    op: 'Szukamy dodatniej liczby, której kwadrat to $1600$'
    why: '$40 \cdot 40 = 1600$ (bo $4 \cdot 4 = 16$ i dwa zera), a wysokość jest dodatnia. Tyle latawiec wisi nad dłonią.'
  - eq: 'h = \sqrt{1600} = 40\ \text{m}'
    op: 'Doliczamy wysokość dłoni nad ziemią'
    why: 'Trójkąt zaczyna się na wysokości dłoni, a pytanie dotyczy wysokości nad ziemią – trzeba dodać te $1{,}5\ \text{m}$.'
  - eq: 'H = 40 + 1{,}5 = 41{,}5\ \text{m}'
final: 'H = 41{,}5\ \text{m}'
result: 'Latawiec leci na wysokości **$41{,}5\ \text{m}$** nad ziemią – przy założeniu, że linka jest prosta i napięta, a podłoże płaskie.'
```

```reveal
title: Zadanie 2 – liny odciągowe masztu
prompt: 'Pionowy maszt antenowy o wysokości $12\ \text{m}$ ma być podtrzymywany przez cztery jednakowe liny przyczepione do jego czubka i zakotwiczone w ziemi w odległości $5\ \text{m}$ od podstawy masztu. Ile metrów liny trzeba kupić, jeśli na węzły i mocowania należy doliczyć $10\%$ zapasu?'
hint: 'Policz najpierw długość jednej liny, potem pomnóż przez $4$, a na koniec powiększ wynik o $10\%$.'
idea: 'Maszt ($12\ \text{m}$) i odcinek na ziemi ($5\ \text{m}$) tworzą kąt prosty, a lina leży naprzeciw niego – jest przeciwprostokątną. Długość jednej liny daje twierdzenie Pitagorasa; potem mnożymy przez liczbę lin i doliczamy zapas.'
steps:
  - eq: 'l^2 = 12^2 + 5^2'
    op: 'Liczymy kwadraty: $12^2 = 144$, $5^2 = 25$'
  - eq: 'l^2 = 144 + 25 = 169'
    op: 'Szukamy dodatniej liczby, której kwadrat to $169$'
    why: '$13 \cdot 13 = 169$ – to znana trójka pitagorejska $5, 12, 13$. Długość jest dodatnia, więc jedna lina ma $13\ \text{m}$.'
  - eq: 'l = \sqrt{169} = 13\ \text{m}'
    op: 'Mnożymy przez $4$ – tyle jest lin'
  - eq: '4 \cdot 13\ \text{m} = 52\ \text{m}'
    op: 'Doliczamy $10\%$ zapasu – mnożymy przez $1{,}1$'
    why: 'Cała długość to $100\%$, a z zapasem potrzeba $100\% + 10\% = 110\%$ tej długości. $110\% = 1{,}1$, więc zamiast liczyć osobno $10\%$ i dodawać, mnożymy od razu przez $1{,}1$.'
  - eq: '52 \cdot 1{,}1 = 57{,}2\ \text{m}'
final: '4 \cdot 13 \cdot 1{,}1 = 57{,}2\ \text{m}'
result: 'Potrzeba **$57{,}2\ \text{m}$** liny (w sklepie warto kupić **$58\ \text{m}$**).'
```

```reveal
title: Zadanie 3 – czy wielka płyta przejdzie przez drzwi?
prompt: 'Stolarz chce wnieść do pracowni płaską kwadratową płytę o boku $2{,}2\ \text{m}$. Otwór prostokątnych drzwi ma wymiary $0{,}9\ \text{m}$ szerokości na $2\ \text{m}$ wysokości. Czy płyta zmieści się przez drzwi nawet po przekątnej?'
hint: 'Nie potrzebujesz kalkulatora! Policz kwadrat przekątnej drzwi ($d^2 = 0{,}9^2 + 2^2$) i porównaj go z kwadratem boku płyty ($2{,}2^2$).'
idea: 'Najdłuższy odcinek, który mieści się w otworze drzwi, to jego przekątna $d$ – płyta przejdzie tylko wtedy, gdy jej bok nie jest dłuższy. Zamiast liczyć trudny pierwiastek, porównamy kwadraty obu długości.'
parts:
  - label: 'a) Kwadrat przekątnej drzwi'
    task: 'd^2 = 0{,}9^2 + 2^2'
    idea: 'Szerokość i wysokość drzwi tworzą kąt prosty, a przekątna leży naprzeciw niego – z twierdzenia Pitagorasa jej kwadrat to suma kwadratów boków.'
    steps:
      - eq: 'd^2 = 0{,}9^2 + 2^2'
        op: 'Liczymy kwadraty: $0{,}9^2 = 0{,}81$, $2^2 = 4$'
        why: '$0{,}9 \cdot 0{,}9$: $9 \cdot 9 = 81$ i dwa miejsca po przecinku (po jednym z każdego czynnika), więc $0{,}81$ – mniej niż $0{,}9$, bo mnożymy przez liczbę mniejszą od $1$.'
      - eq: 'd^2 = 0{,}81 + 4 = 4{,}81'
    final: 'd^2 = 4{,}81'
  - label: 'b) Kwadrat boku płyty'
    task: '2{,}2^2'
    idea: 'Kwadrat to liczba pomnożona przez siebie: $22 \cdot 22 = 484$ i dwa miejsca po przecinku.'
    final: '2{,}2^2 = 4{,}84'
  - label: 'c) Porównanie'
    task: 'd \;\; ? \;\; 2{,}2\ \text{m}'
    idea: 'Porównujemy kwadraty z punktów a) i b).'
    steps:
      - eq: '4{,}81 < 4{,}84'
        op: 'Mniejszy kwadrat – krótszy odcinek'
        why: 'Dla liczb dodatnich im dłuższy odcinek, tym większy jego kwadrat (większy bok to większe pole kwadratu). Skoro $d^2 < 2{,}2^2$, to $d < 2{,}2$.'
      - eq: 'd < 2{,}2\ \text{m}'
        note: 'Przekątna drzwi wynosi $d = \sqrt{4{,}81} \approx 2{,}193\ \text{m}$, czyli jest nieco krótsza niż $2{,}2\ \text{m}$.'
    final: 'd \approx 2{,}193\ \text{m} < 2{,}2\ \text{m}'
result: 'Płyta **nie przejdzie** przez drzwi nawet po przekątnej – brakuje niecałego centymetra!'
```

## Sprawdź się

```quiz
title: Modelowanie obiektów rzeczywistych
questions:
  - question: 'Drabina o długości $10\ \text{m}$ opiera się o pionową ścianę, a jej dół stoi w odległości $6\ \text{m}$ od ściany. Na jaką wysokość sięga czubek drabiny?'
    options:
      - text: '$8\ \text{m}$'
        correct: true
      - text: '$4\ \text{m}$'
        feedback: 'Nie odejmujemy samych długości ($10 - 6$), lecz ich kwadraty: $\sqrt{10^2 - 6^2}$.'
      - text: '$\sqrt{136}\ \text{m}$'
        feedback: 'Drabina ($10\ \text{m}$) jest przeciwprostokątną, więc szukana wysokość nie może być większa od $10\ \text{m}$!'
      - text: '$9\ \text{m}$'
        feedback: 'Sprawdź: $9^2 + 6^2 = 117$, podczas gdy $10^2 = 100$.'
    explanation: |
      Wysokość jest przyprostokątną, więc odejmujemy kwadraty:

      $$
      h^2 = 10^2 - 6^2
      $$

      $$
      h^2 = 100 - 36 = 64
      $$

      Wyciągamy pierwiastek kwadratowy:

      $$
      h = \sqrt{64} = 8\ \text{m}
      $$
  - question: 'Prostokątny park ma wymiary $120\ \text{m} \times 50\ \text{m}$. Ile metrów drogi zaoszczędzisz, idąc przekątną parku z jednego narożnika do przeciwległego zamiast dwoma bokami?'
    options:
      - text: '$40\ \text{m}$'
        correct: true
      - text: '$130\ \text{m}$'
        feedback: '$130\ \text{m}$ to długość samej przekątnej – pytanie jest o to, ile metrów ZAOSZCZĘDZISZ!'
      - text: '$170\ \text{m}$'
        feedback: '$170\ \text{m}$ to droga dwoma bokami ($120 + 50$). Odejmij od niej długość przekątnej!'
      - text: '$30\ \text{m}$'
        feedback: 'Przekątna to $\sqrt{120^2 + 50^2} = 130\ \text{m}$, a $170 - 130 = 40\ \text{m}$.'
    explanation: |
      Droga dwoma bokami wynosi:

      $$
      120 + 50 = 170\ \text{m}
      $$

      Przekątną obliczamy z twierdzenia Pitagorasa:

      $$
      d^2 = 120^2 + 50^2 = 14\,400 + 2500
      $$

      $$
      d = \sqrt{16\,900} = 130\ \text{m}
      $$

      Zysk na długości trasy to różnica obu dróg:

      $$
      170 - 130 = 40\ \text{m}
      $$
  - question: 'Murarz wyznacza kąt prosty fundamentu metodą sznura. Od narożnika odmierzył wzdłuż jednej ściany $6\ \text{m}$, a wzdłuż drugiej $8\ \text{m}$. Jaką odległość między tymi punktami powinna wskazać taśma, aby kąt był idealnie prosty?'
    options:
      - text: '$10\ \text{m}$'
        correct: true
      - text: '$14\ \text{m}$'
        feedback: '$6 + 8 = 14\ \text{m}$ oznaczałoby, że obie ściany tworzą jedną linię prostą ($180^\circ$)!'
      - text: '$9\ \text{m}$'
        feedback: 'Sprawdź: $6^2 + 8^2 = 100$, a $9^2 = 81$. Przy $9\ \text{m}$ kąt byłby ostry.'
      - text: '$12\ \text{m}$'
        feedback: 'Przy $12\ \text{m}$ mamy $12^2 = 144 > 100$, więc kąt byłby rozwarty.'
    explanation: |
      Na mocy twierdzenia odwrotnego do twierdzenia Pitagorasa kąt jest prosty dokładnie wtedy, gdy kwadrat przekątnej równa się sumie kwadratów boków:

      $$
      c^2 = 6^2 + 8^2
      $$

      $$
      c^2 = 36 + 64 = 100
      $$

      Stąd wymagany odczyt na taśmie to:

      $$
      c = \sqrt{100} = 10\ \text{m}
      $$
  - question: 'Ekran tabletu ma wymiary $24\ \text{cm}$ na $18\ \text{cm}$. Jaką długość ma przekątna tego ekranu?'
    options:
      - text: '$30\ \text{cm}$'
        correct: true
      - text: '$42\ \text{cm}$'
        feedback: 'Dodajemy kwadraty wymiarów, a nie same wymiary: $\sqrt{24^2 + 18^2}$.'
      - text: '$28\ \text{cm}$'
        feedback: 'Zauważ, że $18$ i $24$ to sześciokrotności liczb $3$ i $4$, więc przeciwprostokątna to $6 \cdot 5 = 30\ \text{cm}$!'
      - text: '$32\ \text{cm}$'
        feedback: 'Sprawdź: $24^2 + 18^2 = 900$, czyli $30^2$.'
    explanation: |
      Z twierdzenia Pitagorasa obliczamy kwadrat przekątnej ekranu:

      $$
      d^2 = 24^2 + 18^2
      $$

      $$
      d^2 = 576 + 324 = 900
      $$

      Po wyciągnięciu pierwiastka otrzymujemy:

      $$
      d = \sqrt{900} = 30\ \text{cm}
      $$
  - question: 'Które z poniższych założeń są typowymi, rozsądnymi uproszczeniami w zadaniu o drabinie opartej o budynek?'
    multiple: true
    options:
      - text: 'Ściana budynku jest idealnie pionowa, a podłoże poziome (tworzą kąt $90^\circ$).'
        correct: true
      - text: 'Drabinę traktujemy jako prosty odcinek (pomijamy jej grubość i ugięcie).'
        correct: true
      - text: 'Wysokość sięgania drabiny jest zawsze większa od długości samej drabiny.'
        feedback: 'Przeciwnie! Drabina jest przeciwprostokątną, więc musi być dłuższa niż pionowa wysokość ściany.'
      - text: 'Długość drabiny zmienia się w zależności od tego, pod jakim kątem stoi.'
        feedback: 'Sztywna drabina ma stałą długość – zmienia się tylko wysokość sięgania i odległość od ściany.'
```

## Podsumowanie

- **Modelowanie geometryczne** polega na zamianie obiektu ze świata realnego w uproszczony rysunek geometryczny, wykonaniu obliczeń i powrocie z wynikiem do rzeczywistości.
- Zawsze pilnuj **jednakowych jednostek** przed podniesieniem liczb do kwadratu oraz sprawdzaj, czy wynik ma fizyczny sens (np. przeciwprostokątna musi być najdłuższa!).
- W praktyce twierdzenie Pitagorasa pozwala m.in. dobrać długość **krokwi dachu** (pamiętaj o połowie szerokości domu!), policzyć zasięg **drabiny**, zmierzyć **ekran** czy oszacować oszczędność **skrótu po przekątnej**.
- Na budowie **twierdzenie odwrotne** i trójka **3–4–5** (albo 6–8–10) pozwalają wyznaczyć idealny kąt prosty samą taśmą mierniczą.
