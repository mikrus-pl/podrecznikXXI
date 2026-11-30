---
title: 'Powtórka: procenty, równania i prędkość'
kind: powtorka
requirements: ["kl4-6.1.33", "kl4-6.1.34", "kl4-6.2.12", "kl4-6.3.1", "kl4-6.3.5"]
minutes: 45
status: szkic
goals:
  - 'połączysz najważniejsze idee rozdziału: procenty, wyrażenia algebraiczne, proste równania oraz prędkość, drogę i czas,'
  - przećwiczysz błyskawiczne liczenie procentów metodą klocków i rozwiązywanie równań ze sprawdzeniem,
  - rozwiążesz zadania praktyczne łączące zakupy, układanie równań i planowanie podróży,
  - rozpoznasz najczęstsze pułapki rachunkowe i unikniesz ich na sprawdzianie.
keywords: [powtórka, procenty, rabat, wyrażenia algebraiczne, równania, waga szalkowa, prędkość, droga, czas]
---

## Mapa rozdziału

Ten rozdział połączył trzy narzędzia, które przydają się nie tylko w szkole, ale przede wszystkim poza nią: na zakupach, w grach, podczas oszczędzania i w podróży. Przejdź szybko całą mapę, żeby upewnić się, że każdy klocek leży na swoim miejscu!

```steps
title: Pięć filarów tego rozdziału
steps:
  - icon: '🟩'
    title: '1. Procent to część ze stu'
    text: 'Na siatce $10 \times 10$ każda kratka to $1\% = \frac{1}{100} = 0{,}01$. Od ręki kojarzysz: $100\% = 1$, $50\% = \frac{1}{2}$, $25\% = \frac{1}{4}$, $10\% = \frac{1}{10}$ oraz $75\% = \frac{3}{4}$.'
  - icon: '🧱'
    title: '2. Obliczanie procentu liczby'
    text: 'Z prostych klocków ($10\%$, $5\%$, $1\%$, $25\%$, $50\%$) zbudujesz każdy codzienny procent, np. $15\% = 10\% + 5\%$. Przy rabacie pamiętaj, aby odjąć kwotę obniżki od starej ceny!'
  - icon: '🔤'
    title: '3. Wyrażenia algebraiczne i wzory'
    text: 'Litera ($x$, $a$, $n$) to pudełko na liczbę. W zapisie $4x + 5$ między $4$ a $x$ ukrywa się znak mnożenia, który wraca przy podstawianiu liczby. Zawsze stosuj kolejność działań.'
  - icon: '⚖️'
    title: '4. Proste równania jak waga szalkowa'
    text: 'Co zrobisz z jedną stroną równania, zrób dokładnie to samo z drugą. W równaniu $2x + 5 = 17$ najpierw usuń $+5$, potem podziel przez $2$ – i zawsze sprawdź wynik ($L = P$).'
  - icon: '🚆'
    title: '5. Prędkość, droga i czas'
    text: 'Prędkość to droga w jednej jednostce czasu ($s = v \cdot t$, $v = s : t$, $t = s : v$). Zawsze dopasowuj jednostki: $30\text{ min} = 0{,}5\text{ h}$, $15\text{ min} = 0{,}25\text{ h}$, a $1\text{ m/s} = 3{,}6\text{ km/h}$.'
done: Cały rozdział w jednym obrazie!
```

Procent danej liczby i rabat to klocki: z $10\%$, $5\%$ i $1\%$ zbudujesz każdy codzienny procent. Przypomnij sobie to na cenach z dzisiejszych zadań.

```scene
model: matematyka/klocki-rabatu
title: 'Przypomnij sobie w obrazie: procent z klocków i rabat'
caption: Przejdź przewodnik, a potem ustaw własną cenę i procent. Przełącznik odcina rabat od ceny.
height: 440
controls:
  - { id: cena, label: Cena, type: slider, min: 10, max: 400, step: 10, value: 150, unit: zł }
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 10, unit: "%" }
  - { id: rabat, label: Odetnij rabat, type: toggle, value: false }
steps:
  - title: 'Jeden klocek: 10%'
    text: 'Cena $150\text{ zł}$ to cały pasek, czyli $100\%$. Jeden z dziesięciu klocków to $10\%$: $150 : 10 = 15\text{ zł}$.'
    state: { cena: 150, p: 10, rabat: false }
  - title: 'Dwa klocki: 20%'
    text: '$20\% = 2 \cdot 10\%$, czyli $2 \cdot 15 = 30\text{ zł}$.'
    state: { cena: 150, p: 20, rabat: false }
  - title: Rabat odcinamy
    text: 'Obniżka o $20\%$: odcinamy $30\text{ zł}$ i zostaje $150 - 30 = 120\text{ zł}$.'
    state: { cena: 150, p: 20, rabat: true }
  - title: '15% to 10% i 5%'
    text: 'Kurtka za $300\text{ zł}$ tańsza o $15\%$: $30\text{ zł} + 15\text{ zł} = 45\text{ zł}$ rabatu, nowa cena $255\text{ zł}$.'
    state: { cena: 300, p: 15, rabat: true }
  - title: 'Pułapka: 25% to nie 25 zł'
    text: '$25\%$ ze $120\text{ zł}$ to ćwierć ceny, czyli $30\text{ zł}$ – a nie $25\text{ zł}$. Po obniżce: $120 - 30 = 90\text{ zł}$.'
    state: { cena: 120, p: 25, rabat: true }
parts:
  - id: pasek
    name: Cała cena
    text: 'Pasek to $100\%$ ceny, pocięty na $10$ klocków po $10\%$.'
  - id: klocek-10
    name: Klocek 10%
    text: 'Jedna dziesiąta ceny – dzielimy cenę przez $10$.'
  - id: klocek-5
    name: Klocek 5%
    text: 'Połowa klocka $10\%$.'
  - id: klocek-1
    name: Klocek 1%
    text: 'Dziesiąta część klocka $10\%$, czyli setna część ceny.'
  - id: rabat
    name: Rabat
    text: 'Odcięte klocki – o tyle złotych obniżono cenę.'
  - id: zostaje
    name: Cena po obniżce
    text: 'To, co zostało na pasku: stara cena minus rabat.'
```

## Fiszki i szybkie skojarzenia

Klikaj fiszki i sprawdzaj, czy odpowiedź pojawia się w Twojej głowie, zanim odwrócisz kartę!

```flashcards
title: Najważniejsze zasady rozdziału
cards:
  - { front: 'Jakim ułamkiem zwykłym i dziesiętnym jest $25\%$?', back: 'Ćwiercią całości: $\frac{1}{4} = 0{,}25$. Liczysz je przez dzielenie przez $4$.' }
  - { front: 'Jak szybko obliczyć $15\%$ z danej kwoty w pamięci?', back: 'Rozbij na $10\% + 5\%$: podziel liczbę przez $10$, potem weź połowę wyniku i dodaj obie liczby.' }
  - { front: 'Co znaczy zapis $5x$ i jaka jest jego wartość dla $x = 3$?', back: 'Oznacza mnożenie $5 \cdot x$. Dla $x = 3$ wynosi $5 \cdot 3 = 15$ (nie $53$!).' }
  - { front: 'Od czego zacząć rozwiązywanie równania $3x - 4 = 17$?', back: 'Od dodania $4$ do obu stron ($3x = 21$), a dopiero potem podziel obie strony przez $3$ ($x = 7$).' }
  - { front: 'Jak upewnić się, że rozwiązanie równania jest bezbłędne?', back: 'Podstawić wynik za $x$ do początkowego równania i sprawdzić, czy lewa strona równa się prawej ($L = P$).' }
  - { front: 'Jak policzyć czas podróży $t$, znając drogę $s$ i prędkość $v$?', back: 'Podziel drogę przez prędkość: $t = s : v$ (pamiętając o zgodności jednostek!).' }
  - { front: 'Ile to $45\text{ minut}$ zapisane w godzinach?', back: '$\frac{45}{60}\text{ h} = \frac{3}{4}\text{ h} = 0{,}75\text{ h}$ (trzy kwadranse).' }
  - { front: 'Ile kilometrów na godzinę to $10\text{ m/s}$?', back: '$36\text{ km/h}$ (ponieważ $1\text{ m/s} = 3{,}6\text{ km/h}$, a w godzinie jest $3600$ sekund).' }
```

```match
title: Połącz problem z właściwym rachunkiem lub wzorem
pairs:
  - { left: 'Rabat $20\%$ od ceny $150\text{ zł}$', right: '$30\text{ zł}$ obniżki (nowa cena $120\text{ zł}$)' }
  - { left: 'Liczba o $5$ mniejsza niż potrojone $x$', right: '$3x - 5$' }
  - { left: 'Rozwiązanie równania $4x + 8 = 36$', right: '$x = 7$' }
  - { left: 'Droga przy $80\text{ km/h}$ w $1\text{ h } 30\text{ min}$', right: '$120\text{ km}$' }
  - { left: 'Prędkość $15\text{ m/s}$ w $\text{km/h}$', right: '$54\text{ km/h}$' }
  - { left: 'Zamiana $\frac{3}{4}$ na procenty', right: '$75\%$' }
```

## Zadania mieszane – sprawdź swoją gotowość

```quiz
title: Wielki test powtórkowy rozdziału 7
questions:
  - question: 'W klasie jest 25 uczniów, a $20\%$ klasy chodzi na kółko szachowe. Ilu uczniów chodzi na to kółko?'
    options:
      - text: '5 uczniów'
        correct: true
      - text: '20 uczniów'
        feedback: '$20\%$ to jedna piąta całości ($\frac{20}{100} = \frac{1}{5}$), a nie $20$ osób!'
      - text: '4 uczniów'
      - text: '10 uczniów'
    explanation: '$20\% = \frac{1}{5}$, więc $25 : 5 = 5$ uczniów (albo $10\%$ z $25 = 2{,}5$, więc $20\% = 5$).'
  - question: 'Kurtka kosztowała $300\text{ zł}$ i została przeceniona o $15\%$. Ile kosztuje teraz?'
    options:
      - text: '$255\text{ zł}$'
        correct: true
      - text: '$45\text{ zł}$'
        feedback: '$45\text{ zł}$ to sama wysokość obniżki! Odejmij ją od pierwotnej ceny $300\text{ zł}$.'
      - text: '$285\text{ zł}$'
        feedback: 'Obniżka wynosi $15\%$, czyli $45\text{ zł}$, a nie $15\text{ zł}$!'
      - text: '$245\text{ zł}$'
    explanation: |
      Liczymy $15\%$ metodą klocków ($10\%$ oraz $5\%$):

      $$
      10\% \text{ z } 300\text{ zł} = 30\text{ zł}
      $$

      $$
      5\% \text{ z } 300\text{ zł} = 15\text{ zł}
      $$

      Dodajemy oba klocki ($30 + 15 = 45\text{ zł}$) i odejmujemy rabat od starej ceny:

      $$
      300\text{ zł} - 45\text{ zł} = 255\text{ zł}
      $$
  - question: 'Bilet do muzeum kosztuje $16\text{ zł}$, a wypożyczenie audioprzewodnika dla całej rodziny kosztuje jednorazowo $10\text{ zł}$. Ile zapłaci rodzina licząca $n = 4$ osoby według wyrażenia $16n + 10$?'
    options:
      - text: '$74\text{ zł}$'
        correct: true
      - text: '$104\text{ zł}$'
        feedback: 'Najpierw pomnóż $16 \cdot 4$, a dopiero potem dodaj $10\text{ zł}$ (pamiętaj o kolejności działań!).'
      - text: '$30\text{ zł}$'
      - text: '$64\text{ zł}$'
    explanation: |
      Podstawiamy $n = 4$ i najpierw wykonujemy mnożenie:

      $$
      16 \cdot 4 + 10
      $$

      $$
      64 + 10 = 74\text{ zł}
      $$
  - question: 'Która liczba jest rozwiązaniem równania $5x - 9 = 26$?'
    options:
      - text: '$x = 7$'
        correct: true
      - text: '$x = 3{,}4$'
        feedback: 'Przy odejmowaniu $-9$ dodajemy $9$ do obu stron ($26 + 9 = 35$), a nie odejmujemy!'
      - text: '$x = 35$'
        feedback: '$35$ to wartość $5x$ – podziel jeszcze obie strony przez $5$.'
      - text: '$x = 5$'
    explanation: |
      Dodajemy $9$ do obu stron równania:

      $$
      5x = 35
      $$

      Dzielimy obie strony przez $5$:

      $$
      x = 7
      $$

      Sprawdzenie: $5 \cdot 7 = 35$, a $35 - 9 = 26$ ($L = P$).
  - question: 'Filip kupił 3 jednakowe komiksy i zakładkę za $4\text{ zł}$. Zapłacił w sumie $49\text{ zł}$. Które równanie pozwala obliczyć cenę $x$ jednego komiksu?'
    options:
      - text: '$3x + 4 = 49$'
        correct: true
      - text: '$4x + 3 = 49$'
        feedback: 'Kupiono $3$ komiksy po $x\text{ zł}$ ($3x$) i jedną zakładkę za $4\text{ zł}$.'
      - text: '$3x - 4 = 49$'
      - text: '$x + 12 = 49$'
    explanation: 'Trzy komiksy kosztują $3x$, a razem z zakładką za $4\text{ zł}$ dają $49\text{ zł}$: $3x + 4 = 49$ (skąd $x = 15\text{ zł}$).'
  - question: 'Rowerzystka jedzie z prędkością $20\text{ km/h}$ przez $15\text{ minut}$. Jaką drogę pokona w tym czasie?'
    options:
      - text: '$5\text{ km}$'
        correct: true
      - text: '$300\text{ km}$'
        feedback: 'Nie wolno mnożyć $\text{km/h}$ przez minuty! Zamień $15\text{ min}$ na $\frac{1}{4}$ godziny.'
      - text: '$3\text{ km}$'
      - text: '$10\text{ km}$'
    explanation: |
      Najpierw zamieniamy minuty na ułamek godziny:

      $$
      15\text{ min} = \frac{1}{4}\text{ h}
      $$

      Obliczamy drogę ze wzoru $s = v \cdot t$:

      $$
      s = 20 \cdot \frac{1}{4} = 5\text{ km}
      $$
  - question: 'Pies biegnie po parku ze stałą prędkością $8\text{ m/s}$. Ile sekund zajmie mu przebiegnięcie alejki o długości $120\text{ m}$?'
    options:
      - text: '$15\text{ sekund}$'
        correct: true
      - text: '$960\text{ sekund}$'
        feedback: 'Aby znaleźć czas, dzielimy drogę przez prędkość ($120 : 8$), a nie mnożymy!'
      - text: '$12\text{ sekund}$'
      - text: '$20\text{ sekund}$'
    explanation: 'Jednostki się zgadzają ($\text{m}$ i $\text{m/s}$): $t = 120 : 8 = 15\text{ s}$.'
  - question: 'Która z poniższych prędkości jest największa?'
    options:
      - text: '$15\text{ m/s}$'
        correct: true
      - text: '$50\text{ km/h}$'
        feedback: 'Przelicz $15\text{ m/s}$ na $\text{km/h}$: $15 \cdot 3{,}6 = 54\text{ km/h}$, czyli więcej niż $50\text{ km/h}$!'
      - text: '$10\text{ m/s}$'
      - text: '$45\text{ km/h}$'
    explanation: |
      Zamieniamy obie prędkości podane w $\text{m/s}$ na $\text{km/h}$ (mnożąc przez $3{,}6$):

      $$
      10\text{ m/s} = 36\text{ km/h}
      $$

      $$
      15\text{ m/s} = 15 \cdot 3{,}6 = 54\text{ km/h}
      $$

      Porównujemy wszystkie prędkości ($54 > 50 > 45 > 36$), więc największa to $15\text{ m/s}$.
```

## Wyzwania na myślenie

Spróbuj rozwiązać poniższe zadania samodzielnie na kartce, zanim odsłonisz wzorcowe rozwiązania. Każde z nich łączy ze sobą kilka umiejętności z tego rozdziału!

```reveal
title: Wyzwanie 1 – rabat procentowy i równanie w jednym paragonie
prompt: 'Maja kupiła plecak, który początkowo kosztował 150 zł, ale był przeceniony o 20%. Dodatkowo wzięła 3 jednakowe piórniki. Cały rachunek przy kasie wyniósł 174 zł. Ile kosztował jeden piórnik?'
hint: 'Najpierw oblicz cenę plecaka po rabacie 20%, a potem ułóż równanie z niewiadomą $x$ oznaczającą cenę jednego piórnika.'
steps:
  - label: 'Krok 1 – Obliczenie rabatu $20\%$ metodą klocków'
    text: 'Najpierw liczymy $10\%$ ze $150\text{ zł}$, czyli $150 : 10 = 15\text{ zł}$, a potem mnożymy przez $2$.'
    eq: '2 \cdot 15\text{ zł} = 30\text{ zł}'
    op: 'Odejmujemy rabat od starej ceny plecaka'
    why: 'Obniżka o $20\%$ zmniejsza cenę plecaka o $30\text{ zł}$.'
  - label: 'Krok 2 – Cena plecaka po obniżce'
    eq: '150\text{ zł} - 30\text{ zł} = 120\text{ zł}'
    op: 'Układamy równanie z niewiadomą $x$ (ceną jednego piórnika)'
    why: 'Trzy piórniki po $x\text{ zł}$ i plecak za $120\text{ zł}$ dały razem rachunek $174\text{ zł}$.'
  - label: 'Krok 3 – Równanie opisujące zakupy'
    eq: '3x + 120 = 174'
    op: 'Odejmujemy $120$ od obu stron równania'
    why: 'Na wadze szalkowej zdejmujemy cenę plecaka z obu stron, żeby po lewej zostało samo $3x$.'
  - label: 'Krok 4 – Koszt samych trzech piórników'
    eq: '3x = 54'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Skoro $3$ jednakowe piórniki kosztowały $54\text{ zł}$, dzielenie przez $3$ da cenę jednego piórnika.'
  - label: 'Krok 5 – Cena jednego piórnika'
    eq: 'x = 18'
    note: 'Sprawdzenie: $3 \cdot 18 = 54$, a $54 + 120 = 174\text{ zł}$ ($L = P$). Zgadza się!'
result: 'Jeden piórnik kosztował **$18\text{ zł}$**.'
```

```reveal
title: Wyzwanie 2 – procenty na trasie rowerowej
prompt: 'Kacper i Lena zaplanowali wycieczkę rowerową o długości 40 km. Przejechali już 75% całej trasy ze stałą prędkością 15 km/h. a) Ile kilometrów przejechali i ile godzin dotąd jechali? b) Pozostały odcinek jest z górki, więc pokonają go z prędkością 20 km/h. Ile minut zajmie im dokończenie trasy?'
hint: 'Pamiętaj, że $75\%$ to trzy czwarte trasy, a na koniec zamień ułamek godziny na minuty!'
steps:
  - label: 'Podpunkt a) – Ćwierć całej trasy ($25\%$)'
    text: 'Dzielimy długość całej trasy przez $4$, aby wyznaczyć $25\%$.'
    eq: '40\text{ km} : 4 = 10\text{ km}'
    op: 'Mnożymy przez $3$, aby obliczyć $75\%$ trasy'
    why: 'Skoro $75\%$ to trzy czwarte trasy, potrzebujemy trzech takich kawałków po $10\text{ km}$.'
  - label: 'Podpunkt a) – Przejechany dystans ($75\%$)'
    eq: 's_1 = 3 \cdot 10\text{ km} = 30\text{ km}'
    op: 'Dzielimy przejechaną drogę przez prędkość ($15\text{ km/h}$)'
    why: 'Ze wzoru $t = s : v$ wyznaczamy czas dotychczasowej jazdy w godzinach.'
  - label: 'Podpunkt a) – Czas dotychczasowej jazdy'
    eq: 't_1 = 30 : 15 = 2\text{ h}'
    op: 'Obliczamy, ile kilometrów zostało do końca trasy (podpunkt b)'
    why: 'Odejmujemy przejechane $30\text{ km}$ od całej wycieczki o długości $40\text{ km}$.'
  - label: 'Podpunkt b) – Pozostały odcinek trasy'
    eq: 's_2 = 40\text{ km} - 30\text{ km} = 10\text{ km}'
    op: 'Dzielimy pozostałą drogę przez prędkość $20\text{ km/h}$'
    why: 'Z górki jadą szybciej, więc obliczamy czas jako iloraz drogi i nowej prędkości.'
  - label: 'Podpunkt b) – Czas dokończenia trasy w godzinach'
    eq: 't_2 = 10 : 20 = \frac{1}{2}\text{ h}'
    op: 'Zamieniamy pół godziny na minuty'
    why: 'W pytaniu proszono o czas w minutach, a $1\text{ h} = 60\text{ min}$.'
  - label: 'Podpunkt b) – Czas dokończenia trasy w minutach'
    eq: 't_2 = \frac{1}{2} \cdot 60\text{ min} = 30\text{ min}'
result: 'a) Przejechali **$30\text{ km}$** w czasie **$2\text{ godzin}$**. b) Dokończenie trasy zajmie im **$30\text{ minut}$**.'
```

```reveal
title: Wyzwanie 3 – znajdź i napraw trzy podchwytliwe błędy!
prompt: 'W zeszycie treningowym pojawiły się trzy błędne rozwiązania. Wskaż, na czym polega pomyłka w każdym przykładzie, i zapisz poprawne obliczenie: a) „Obniżka o $25\%$ ze $120\text{ zł}$: $120 - 25 = 95\text{ zł}$.” b) „Rozwiązanie równania $2x + 4 = 16$: dzielę przez $2$ i mam $x + 4 = 8$, czyli $x = 4$.” c) „Rowerzysta jedzie $12\text{ km/h}$ przez $30\text{ min}$, więc przejechał $12 \cdot 30 = 360\text{ km}$.”'
hint: 'W a) odróżnij procenty od złotówek, w b) sprawdź wynik podstawieniem $L = P$, a w c) spójrz na jednostki czasu!'
steps:
  - label: 'Podpunkt a) – Naprawa błędu z obniżką $25\%$'
    text: '**Błąd:** odjęto $25\text{ zł}$ zamiast $25\%$! Najpierw obliczamy ćwierć ceny ($25\% = \frac{1}{4}$).'
    eq: '120\text{ zł} : 4 = 30\text{ zł}'
    op: 'Odejmujemy kwotę rabatu ($30\text{ zł}$) od starej ceny'
    why: 'Obniżka wynosi $30\text{ zł}$, więc cena po rabacie to $120\text{ zł} - 30\text{ zł}$.'
  - label: 'Podpunkt a) – Poprawna cena po obniżce'
    eq: '120\text{ zł} - 30\text{ zł} = 90\text{ zł}'
    op: 'Sprawdzamy równanie z podpunktu b)'
    why: 'W zeszycie przy dzieleniu przez $2$ zapomniano podzielić liczbę $4$ (dla $x = 4$ lewa strona daje $2 \cdot 4 + 4 = 12 \neq 16$).'
  - label: 'Podpunkt b) – Równanie wyjściowe'
    eq: '2x + 4 = 16'
    op: 'Odejmujemy $4$ od obu stron równania'
    why: 'Najbezpieczniej najpierw usunąć $+4$, żeby po lewej stronie zostało samo $2x$.'
  - label: 'Podpunkt b) – Po odjęciu $4$'
    eq: '2x = 12'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wyznaczamy wartość niewiadomej $x$.'
  - label: 'Podpunkt b) – Poprawne rozwiązanie równania'
    eq: 'x = 6'
    note: 'Sprawdzenie: $2 \cdot 6 + 4 = 16$, czyli $L = P$.'
    op: 'Naprawiamy błąd z jednostkami czasu w podpunkcie c)'
    why: 'W zeszycie pomnożono $\text{km/h}$ przez minuty – najpierw trzeba zamienić $30\text{ min}$ na $0{,}5\text{ h}$!'
  - label: 'Podpunkt c) – Poprawne obliczenie drogi'
    text: 'Mnożymy prędkość w $\text{km/h}$ przez czas w godzinach ($30\text{ min} = 0{,}5\text{ h}$).'
    eq: 's = 12\text{ km/h} \cdot 0{,}5\text{ h} = 6\text{ km}'
result: 'Poprawne wyniki: a) **$90\text{ zł}$**, b) **$x = 6$**, c) **$6\text{ km}$**.'
```

## Podsumowanie

- **Procenty** to po prostu ułamki o mianowniku $100$: metodą klocków ($10\%$, $5\%$, $1\%$, $25\%$, $50\%$) policzysz rabat i każdą część całości bez stresu.
- **Wyrażenia algebraiczne** pozwalają jednym zapisem (np. $14n + 5$) opisać całą rodzinę sytuacji, a podstawienie liczby za literę daje konkretny wynik.
- **Proste równania** rozwiązujesz zgodnie z zasadą wagi szalkowej i zawsze weryfikujesz sprawdzeniem **$L = P$**.
- W zadaniach z **prędkością, drogą i czasem** pilnuj zgodności jednostek i pamiętaj o szybkich zamianach minut na ułamki godziny oraz zależności $1\text{ m/s} = 3{,}6\text{ km/h}$.
