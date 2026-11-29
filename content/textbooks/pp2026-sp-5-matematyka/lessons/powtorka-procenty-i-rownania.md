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
    explanation: '$10\%$ z $300\text{ zł} = 30\text{ zł}$, $5\% = 15\text{ zł}$, więc rabat to $45\text{ zł}$. Nowa cena: $300 - 45 = 255\text{ zł}$.'
  - question: 'Bilet do muzeum kosztuje $16\text{ zł}$, a wypożyczenie audioprzewodnika dla całej rodziny kosztuje jednorazowo $10\text{ zł}$. Ile zapłaci rodzina licząca $n = 4$ osoby według wyrażenia $16n + 10$?'
    options:
      - text: '$74\text{ zł}$'
        correct: true
      - text: '$104\text{ zł}$'
        feedback: 'Najpierw pomnóż $16 \cdot 4$, a dopiero potem dodaj $10\text{ zł}$ (pamiętaj o kolejności działań!).'
      - text: '$30\text{ zł}$'
      - text: '$64\text{ zł}$'
    explanation: 'Podstawiamy $n = 4$: $16 \cdot 4 + 10 = 64 + 10 = 74\text{ zł}$.'
  - question: 'Która liczba jest rozwiązaniem równania $5x - 9 = 26$?'
    options:
      - text: '$x = 7$'
        correct: true
      - text: '$x = 3{,}4$'
        feedback: 'Przy odejmowaniu $-9$ dodajemy $9$ do obu stron ($26 + 9 = 35$), a nie odejmujemy!'
      - text: '$x = 35$'
        feedback: '$35$ to wartość $5x$ – podziel jeszcze obie strony przez $5$.'
      - text: '$x = 5$'
    explanation: 'Dodajemy $9$: $5x = 35$. Dzielimy przez $5$: $x = 7$. Sprawdzenie: $5 \cdot 7 - 9 = 35 - 9 = 26$.'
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
    explanation: '$15\text{ min} = \frac{1}{4}\text{ h}$, więc droga wynosi $20 \cdot \frac{1}{4} = 5\text{ km}$.'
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
    explanation: 'Zamieniamy wszystko na $\text{km/h}$: $10\text{ m/s} = 36\text{ km/h}$, natomiast $15\text{ m/s} = 15 \cdot 3{,}6 = 54\text{ km/h}$, więc $15\text{ m/s}$ jest największą prędkością.'
```

## Wyzwania na myślenie

Spróbuj rozwiązać poniższe zadania samodzielnie na kartce, zanim odsłonisz wzorcowe rozwiązania. Każde z nich łączy ze sobą kilka umiejętności z tego rozdziału!

```reveal
title: Wyzwanie 1 – rabat procentowy i równanie w jednym paragonie
prompt: 'Maja kupiła plecak, który początkowo kosztował 150 zł, ale był przeceniony o 20%. Dodatkowo wzięła 3 jednakowe piórniki. Cały rachunek przy kasie wyniósł 174 zł. Ile kosztował jeden piórnik?'
hint: 'Najpierw oblicz cenę plecaka po rabacie 20%, a potem ułóż równanie z niewiadomą $x$ oznaczającą cenę jednego piórnika.'
answer: |-
  **Krok 1 – cena plecaka po rabacie:**
  - $10\%$ ze $150\text{ zł} = 15\text{ zł}$, więc $20\% = 30\text{ zł}$.
  - Cena plecaka po obniżce: $150 - 30 = 120\text{ zł}$.

  **Krok 2 – równanie na cenę piórnika ($x$):**
  - $3x + 120 = 174$
  - Odejmujemy $120$ z obu stron: $3x = 54$.
  - Dzielimy przez $3$: $x = 18$.

  **Sprawdzenie:** $3 \cdot 18 + 120 = 54 + 120 = 174\text{ zł}$.

  **Odpowiedź:** Jeden piórnik kosztował **18 zł**.
```

```reveal
title: Wyzwanie 2 – procenty na trasie rowerowej
prompt: 'Kacper i Lena zaplanowali wycieczkę rowerową o długości 40 km. Przejechali już 75% całej trasy ze stałą prędkością 15 km/h. a) Ile kilometrów przejechali i ile godzin dotąd jechali? b) Pozostały odcinek jest z górki, więc pokonają go z prędkością 20 km/h. Ile minut zajmie im dokończenie trasy?'
hint: 'Pamiętaj, że $75\%$ to trzy czwarte trasy, a na koniec zamień ułamek godziny na minuty!'
answer: |-
  - a) $25\%$ z $40\text{ km} = 40 : 4 = 10\text{ km}$, więc $75\%$ to $3 \cdot 10 = 30\text{ km}$. Czas dotychczasowej jazdy: $t = 30 : 15 = 2\text{ godziny}$.
  - b) Do końca trasy zostało $40 - 30 = 10\text{ km}$ (czyli pozostałe $25\%$). Przy prędkości $20\text{ km/h}$ zajmie to $t = 10 : 20 = \frac{1}{2}\text{ h} = 30\text{ minut}$.

  **Odpowiedź:** Przejechali **30 km** w czasie **2 godzin**, a dokończenie trasy zajmie im **30 minut**.
```

```reveal
title: Wyzwanie 3 – znajdź i napraw trzy podchwytliwe błędy!
prompt: 'W zeszycie treningowym pojawiły się trzy błędne rozwiązania. Wskaż, na czym polega pomyłka w każdym przykładzie, i zapisz poprawne obliczenie: a) „Obniżka o $25\%$ ze $120\text{ zł}$: $120 - 25 = 95\text{ zł}$.” b) „Rozwiązanie równania $2x + 4 = 16$: dzielę przez $2$ i mam $x + 4 = 8$, czyli $x = 4$.” c) „Rowerzysta jedzie $12\text{ km/h}$ przez $30\text{ min}$, więc przejechał $12 \cdot 30 = 360\text{ km}$.”'
hint: 'W a) odróżnij procenty od złotówek, w b) sprawdź wynik podstawieniem $L = P$, a w c) spójrz na jednostki czasu!'
answer: |-
  - a) **Błąd:** odjęto $25\text{ zł}$ zamiast $25\%$! Poprawnie: $25\%$ ze $120\text{ zł}$ to ćwierć, czyli $120 : 4 = 30\text{ zł}$. Nowa cena po obniżce to $120 - 30 = \mathbf{90\text{ zł}}$.
  - b) **Błąd:** przy dzieleniu przez $2$ zapomniano podzielić także liczbę $4$ (sprawdzenie: $2 \cdot 4 + 4 = 12 \neq 16$). Najbezpieczniej najpierw odjąć $4$ od obu stron: $2x = 12$, a potem podzielić przez $2$: $\mathbf{x = 6}$ ($L = 2 \cdot 6 + 4 = 16 = P$).
  - c) **Błąd:** pomnożono $\text{km/h}$ przez minuty bez zamiany jednostek! Poprawnie: $30\text{ min} = 0{,}5\text{ h}$, więc droga wynosi $12 \cdot 0{,}5 = \mathbf{6\text{ km}}$.
```

## Podsumowanie

- **Procenty** to po prostu ułamki o mianowniku $100$: metodą klocków ($10\%$, $5\%$, $1\%$, $25\%$, $50\%$) policzysz rabat i każdą część całości bez stresu.
- **Wyrażenia algebraiczne** pozwalają jednym zapisem (np. $14n + 5$) opisać całą rodzinę sytuacji, a podstawienie liczby za literę daje konkretny wynik.
- **Proste równania** rozwiązujesz zgodnie z zasadą wagi szalkowej i zawsze weryfikujesz sprawdzeniem **$L = P$**.
- W zadaniach z **prędkością, drogą i czasem** pilnuj zgodności jednostek i pamiętaj o szybkich zamianach minut na ułamki godziny oraz zależności $1\text{ m/s} = 3{,}6\text{ km/h}$.
