---
title: 'Szacowanie wyników i mądre używanie kalkulatora'
requirements: ["kl4-6.II.10", "kl4-6.V.6", "kl4-6.XIV.6"]
minutes: 45
status: szkic
goals:
  - 'szybko oszacujesz rząd wielkości wyniku za pomocą zaokrąglania i „przyjaznych liczb”,'
  - 'zastosujesz szacowanie z dołu i z góry, aby bez dokładnego dodawania ocenić, czy wystarczy budżetu,'
  - 'wyłapiesz typowe błędy powstałe przy wpisywaniu liczb na kalkulatorze,'
  - 'wykorzystasz kalkulator z głową do rozwiązywania zadań na prawdziwych danych z Polski i codziennego życia.'
keywords: [szacowanie, rząd wielkości, zaokrąglanie, szacowanie z dołu, szacowanie z góry, kalkulator, dane rzeczywiste]
---

## 372 zł za cztery zeszyty i dwa długopisy?!

Wyobraź sobie taką scenkę przy kasie w sklepie papierniczym. Kupujesz **4 zeszyty po 6,90 zł** oraz **2 długopisy po 4,80 zł**. Kasjer szybko wpisuje liczby na kalkulatorze i podaje rachunek: **372 zł**!

Nie potrzebujesz kartki ani drugiego kalkulatora, żeby w dwie sekundy zaprotestować. W głowie przelatuje błyskawiczna myśl: 4 zeszyty po niecałe 7 zł to około $28\ \text{zł}$, 2 długopisy po niecałe 5 zł to około $10\ \text{zł}$ – razem **około 38 zł**! Rzeczywiście: dokładnie 4 zeszyty kosztują $27{,}60\ \text{zł}$, a 2 długopisy $9{,}60\ \text{zł}$, co daje razem $37{,}20\ \text{zł}$. Na kalkulatorze ktoś po prostu zapomniał wcisnąć przecinek!

Właśnie przed takimi wpadkami ratuje **szacowanie**. Kalkulator jest świetnym pomocnikiem przy żmudnych rachunkach na prawdziwych danych, ale nie myśli za człowieka – to Twoja głowa jest jego systemem alarmowym!

## Czym jest szacowanie i rząd wielkości?

```callout
kind: definicja
title: Szacowanie i rząd wielkości
text: |
  - **Szacowanie wyniku** to szybkie wyznaczenie przybliżonej wartości działania przed jego dokładnym obliczeniem – zwykle przez zastąpienie trudnych liczb bliskimi, wygodnymi liczbami zaokrąglonymi.
  - **Rząd wielkości** określa skalę wyniku: czy odpowiedź to kilka, kilkadziesiąt, kilkaset, kilka tysięcy, czy może miliony. Jedna pomyłka o przecinek zmienia rząd wielkości aż dziesięciokrotnie!
```

## Trzy sprytne techniki szacowania

### 1. Zaokrąglanie składników i czynników
Gdy chcesz szybko ocenić sumę lub iloczyn, zaokrąglij liczby do wygodnych dziesiątek, setek albo całości:

```derivation
title: 'Szacowanie przez zaokrąglanie składników i czynników'
idea: 'Trudne liczby zastępujemy bliskimi, okrągłymi liczbami (pełnymi dziesiątkami, setkami, całościami) – z nimi rachunek zrobimy w pamięci. Wynik jest tylko przybliżony, dlatego zamiast $=$ piszemy $\approx$ („w przybliżeniu równa się”).'
parts:
  - label: 'a)'
    task: '49{,}80 \cdot 6'
    idea: 'Liczba $49{,}80$ leży tuż poniżej $50$ – brakuje jej tylko $0{,}20$. A razy $50$ łatwo pomnożyć w pamięci.'
    steps:
      - eq: '49{,}80 \cdot 6 \approx 50 \cdot 6'
        op: 'Mnożymy w pamięci'
        why: '$50$ to $5$ dziesiątek, więc $50 \cdot 6$ to $5 \cdot 6 = 30$ dziesiątek, czyli $300$.'
      - eq: '50 \cdot 6 = 300'
        note: 'Dokładnie: $298{,}80$ – wynik leży tuż poniżej $300$!'
    final: '49{,}80 \cdot 6 \approx 300'
  - label: 'b)'
    task: '198 + 403 + 297'
    idea: 'Wszystkie trzy liczby leżą bardzo blisko pełnych setek: $198 \approx 200$, $403 \approx 400$, $297 \approx 300$.'
    steps:
      - eq: '198 + 403 + 297 \approx 200 + 400 + 300'
        op: 'Dodajemy pełne setki'
        why: 'Setki dodajemy jak zwykłe liczby: dwie setki, cztery setki i trzy setki to razem dziewięć setek.'
      - eq: '200 + 400 + 300 = 900'
        note: 'Dokładny wynik to $898$ – nasze oszacowanie pomyliło się zaledwie o $2$!'
    final: '198 + 403 + 297 \approx 900'
result: 'Zaokrąglenie do pełnych dziesiątek lub setek pozwala błyskawicznie ocenić wynik w pamięci.'
```

### 2. Szacowanie z góry i z dołu – „widełki budżetowe”
Często w życiu nie potrzebujesz dokładnej kwoty co do grosza – chcesz tylko wiedzieć, **czy pieniędzy wystarczy**!
- Masz **$100\ \text{zł}$** i planujesz kupić plecak za $42{,}50\ \text{zł}$, piórnik za $23{,}40\ \text{zł}$ i bidon za $31{,}80\ \text{zł}$.
  Zaokrąglij każdą cenę **w górę**: $43 + 24 + 32 = 99\ \text{zł}$. Skoro nawet **zawyżona** suma jest mniejsza od $100\ \text{zł}$, pieniędzy **na pewno wystarczy**! (Dokładnie: $97{,}70\ \text{zł}$).
- A gdyby bidon kosztował $36{,}80\ \text{zł}$?
  Zaokrąglij każdą cenę **w dół**: $42 + 23 + 36 = 101\ \text{zł}$. Skoro nawet **zaniżona** suma przekracza $100\ \text{zł}$, pieniędzy **na pewno zabraknie**! (Dokładnie: $102{,}70\ \text{zł}$).

### 3. „Przyjazne liczby” przy dzieleniu
W dzieleniu nie musisz zawsze zaokrąglać do najbliższej setki – wybierz liczby, które **ładnie się przez siebie dzielą**!

```derivation
title: 'Przyjazne liczby przy dzieleniu'
task: '738 : 8{,}9'
idea: 'Zamiast $8{,}9$ bierzemy $9$, a zamiast $738$ – bliską liczbę, która dzieli się przez $9$ bez reszty: $720$ (bo $72 = 8 \cdot 9$). Takie „przyjazne” liczby podzielimy w pamięci.'
steps:
  - eq: '738 : 8{,}9 \approx 720 : 9'
    op: 'Dzielimy w pamięci'
    why: 'Skoro $72 : 9 = 8$, to $720 : 9 = 80$ – dziesięć razy większa dzielna daje dziesięć razy większy wynik.'
  - eq: '720 : 9 = 80'
final: '738 : 8{,}9 \approx 80'
result: 'Sprawdzenie na kalkulatorze: $738 : 8{,}9 \approx 82{,}92$ – nasze oszacowanie trafiło w dziesiątkę!'
```

## Kalkulator z głową – trzy pułapki, o których warto wiedzieć

Kiedy warto sięgnąć po kalkulator? Gdy pracujesz na **prawdziwych danych** z wieloma cyframi (zużycie wody, rachunki, mapy, statystyka), a celem zadania jest wyciągnięcie wniosku, nie pisemne mnożenie pięciocyfrowych liczb w słupku. Trzymaj się wtedy trzyetapowego nawyku:

```steps
title: Złoty nawyk pracy z kalkulatorem
steps:
  - icon: 🎯
    title: '1. Oszacuj w głowie'
    text: 'Zanim dotkniesz klawiszy, w 5 sekund oceń przybliżony wynik i jego rząd wielkości.'
  - icon: 🧮
    title: '2. Policz na kalkulatorze'
    text: 'Wpisz działanie spokojnie. Jeśli wyrażenie ma kilka działań i nawiasy, licz etapami albo sprawdź, czy Twój kalkulator zna kolejność działań.'
  - icon: ✅
    title: '3. Sprawdź sens i zaokrąglij'
    text: 'Porównaj ekran z oszacowaniem. Jeśli wynik różni się 10 razy albo ma ujemną długość – szukaj literówki! Na koniec zaokrąglij wynik odpowiednio do sytuacji (np. pieniądze do groszy).'
done: Kalkulator pracuje dla Ciebie, a nie odwrotnie!
```

Zanim sprawdzisz swój kalkulator, zobacz, jak dwa różne kalkulatory **czytają** te same klawisze.

```scene
model: matematyka/kolejnosc-i-nawiasy-drzewko
title: Dwa kalkulatory, jedne klawisze
caption: 'U góry wpisane działanie, pod nim drzewko: każde działanie wisi pod liczbami, których potrzebuje. Przełącz „Kalkulator” i klikaj „Dalej”. Przerywany nawias to ten, który prosty kalkulator dokłada po cichu.'
height: 460
params: { wyrazenie: kalkulator, odczyt: zasady, krok: 0 }
controls:
  - id: odczyt
    label: Kalkulator
    type: choice
    options: [{ value: zasady, label: naukowy }, { value: zly, label: prosty (po kolei) }]
steps:
  - title: Kalkulator naukowy
    text: 'Naukowy kalkulator czyta $2 + 3 \times 4$ według zasad: mnożenie wisi wyżej w drzewku, więc liczy się pierwsze.'
    focus: nastepne
    state: { odczyt: zasady, krok: 0 }
  - title: Wychodzi 14
    text: '$3 \times 4 = 12$, potem $2 + 12 = 14$.'
    focus: komunikat
    state: { odczyt: zasady, krok: 2 }
  - title: Prosty kalkulator
    text: 'Prosty kalkulator liczy od razu po każdym klawiszu: po wciśnięciu $\times$ ma już $2 + 3 = 5$. Tak jakby ktoś dopisał nawias.'
    focus: nawias
    state: { odczyt: zly, krok: 1 }
  - title: Wychodzi 20
    text: '$5 \times 4 = 20$. Te same klawisze, inne drzewko – i wynik większy o $6$. Dlatego przy kilku działaniach licz etapami albo najpierw sprawdź, czy Twój kalkulator zna kolejność działań.'
    focus: komunikat
    state: { odczyt: zly, krok: 2 }
parts:
  - id: zapis
    name: Wpisane działanie
    text: 'Klawisze w kolejności wciskania: $2 + 3 \times 4 =$.'
  - id: drzewko
    name: Drzewko działań
    text: 'Pokazuje, co z czym kalkulator naprawdę liczy. Im niżej działanie, tym później.'
  - id: nawias
    name: Dołożony nawias
    text: 'Prosty kalkulator zamyka w nawiasie wszystko, co już wpisano – stąd błędne $20$.'
  - id: komunikat
    name: Wynik
    text: 'Ostatni rachunek, wynik i to, co wyszłoby według zasad.'
```

```callout
kind: uwaga
title: Test kolejności działań na Twoim kalkulatorze!
text: |
  Wpisz na swoim kalkulatorze kolejno: `2 + 3 × 4 =`.
  - Kalkulator **naukowy** (i większość kalkulatorów w smartfonie po obróceniu ekranu) pokaże poprawne **`14`**.
  - Prosty kalkulator czterodziałaniowy liczy wszystko po kolei od lewej i pokaże **`20`**!

  Warto przetestować swój kalkulator już teraz, zanim użyjesz go na ważnym zadaniu!
```

```callout
kind: wskazowka
title: Kiedy zaokrąglamy ZAWSZE w górę, a kiedy w dół?
text: |
  Kalkulator wyświetla samą liczbę, ale o sensie decyduje sytuacja z życia:
  - Na wycieczkę jedzie $145$ osób, a autokar mieści $48$ pasażerów: $145 : 48 \approx 3{,}02$. Trzeba zamówić **4 autokary** (zaokrąglenie w górę!), bo inaczej $1$ osoba zostanie na parkingu.
  - Masz $50\ \text{zł}$, a bilet kosztuje $14\ \text{zł}$: $50 : 14 \approx 3{,}57$. Kupisz najwyżej **3 pełne bilety** (zaokrąglenie w dół!).
```

## Prawdziwe dane na warsztacie: woda w domu i Polska w liczbach

### Przykład 1 – prysznic czy wanna? (Rachunek ekologiczny i domowy)
Pięciominutowy prysznic zużywa około $9\ \text{l}$ wody na minutę, czyli $5 \cdot 9 = 45\ \text{l}$. Pełna kąpiel w wannie to około $150\ \text{l}$ wody. Ile litrów wody i ile złotych zaoszczędzi **4-osobowa rodzina** w ciągu całego roku ($365$ dni), jeśli zamiast codziennej wanny wybierze prysznic? Przyjmijmy średni koszt $1\ \text{m}^3$ ($1000\ \text{l}$) wody ze ściekami równy **$14{,}50\ \text{zł}$**.

```derivation
title: 'Przykład 1 – Oszczędność wody i pieniędzy w ciągu roku'
idea: 'Najpierw liczymy, ile wody rodzina oszczędza w jeden dzień. Potem szacujemy wynik roczny w głowie – to nasz „alarm”, który podpowiada rząd wielkości. Na końcu liczymy dokładnie na kalkulatorze i porównujemy oba wyniki.'
parts:
  - label: 'a) Jeden dzień'
    task: '150\text{ l} - 45\text{ l}'
    idea: 'Wanna zużywa $150\text{ l}$, prysznic $45\text{ l}$ – różnica to dzienna oszczędność jednej osoby. Każda z czterech osób oszczędza tyle samo.'
    steps:
      - eq: '150\text{ l} - 45\text{ l} = 105\text{ l}'
        op: 'Mnożymy przez $4$ osoby w rodzinie'
      - eq: '4 \cdot 105\text{ l} = 420\text{ l}'
    final: '\text{rodzina oszczędza dziennie } 420\text{ l}'
  - label: 'b) Szacowanie w głowie – cały rok'
    task: '420\text{ l} \cdot 365'
    idea: 'Zaokrąglamy obie liczby do pełnych setek: $420 \approx 400$, $365 \approx 400$. Z setkami mnożenie zrobimy w pamięci, a cenę $14{,}50\text{ zł}$ zaokrąglamy do $15\text{ zł}$.'
    steps:
      - eq: '420\text{ l} \cdot 365 \approx 400\text{ l} \cdot 400'
        op: 'Mnożymy: $4 \cdot 4 = 16$ i dopisujemy cztery zera'
        why: '$400 \cdot 400$ to $4 \cdot 4$ razy $100 \cdot 100$, czyli $16 \cdot 10\,000$.'
      - eq: '400\text{ l} \cdot 400 = 160\,000\text{ l}'
        op: 'Zamieniamy litry na metry sześcienne'
        why: 'Cena wody jest podana za $1\text{ m}^3$, a $1\text{ m}^3 = 1000\text{ l}$. Liczbę litrów dzielimy więc przez $1000$ – skreślamy trzy zera.'
      - eq: '160\,000\text{ l} = 160\text{ m}^3'
        op: 'Mnożymy przez zaokrągloną cenę $15\text{ zł}$ za $1\text{ m}^3$'
      - eq: '160 \cdot 15\text{ zł} = 2400\text{ zł}'
        note: 'Mamy już „alarm” w głowie: dokładny wynik powinien wyjść w okolicach $160\text{ m}^3$ i nieco poniżej $2400\text{ zł}$.'
    final: '\text{woda} \approx 160\text{ m}^3,\ \text{pieniądze} \approx 2400\text{ zł}'
  - label: 'c) Dokładnie – na kalkulatorze'
    task: '420\text{ l} \cdot 365'
    steps:
      - eq: '420\text{ l} \cdot 365 = 153\,300\text{ l}'
        op: 'Zamieniamy litry na metry sześcienne'
        why: 'Dzielenie przez $1000$ przesuwa przecinek o trzy miejsca w lewo: $153\,300\text{ l} = 153{,}300\text{ m}^3$, a zer na końcu ułamka dziesiętnego nie piszemy.'
      - eq: '153\,300\text{ l} = 153{,}3\text{ m}^3'
        op: 'Mnożymy przez cenę $14{,}50\text{ zł}$ za $1\text{ m}^3$'
      - eq: '153{,}3 \cdot 14{,}50\text{ zł} = 2222{,}85\text{ zł}'
    final: '\text{woda: } 153{,}3\text{ m}^3,\ \text{pieniądze: } 2222{,}85\text{ zł}'
result: '**Test sensu zdany!** Wynik **$153{,}3\text{ m}^3$** leży bardzo blisko oszacowanego $160\text{ m}^3$, a **$2222{,}85\text{ zł}$** blisko $2400\text{ zł}$ – w rachunku nie ma pomyłki o przecinek ani o zero.'
```

### Przykład 2 – ilu mieszkańców przypada na 1 km² Polski?
Powierzchnia Polski wynosi **$312\,696\ \text{km}^2$**, a liczba ludności to około **$37\,600\,000$** osób.

```derivation
title: 'Przykład 2 – Gęstość zaludnienia Polski'
idea: 'Gęstość zaludnienia to liczba mieszkańców podzielona przez powierzchnię – mówi, ile osób przypada średnio na $1\text{ km}^2$. Najpierw szacujemy iloraz przyjaznymi liczbami, a potem sprawdzamy go na kalkulatorze.'
parts:
  - label: 'a) Szacowanie przyjaznymi liczbami'
    task: '37\,600\,000 : 312\,696'
    idea: 'Zaokrąglamy: $312\,696 \approx 300\,000$, a $37\,600\,000 \approx 36\,000\,000$ – bo $36$ dzieli się przez $3$ bez reszty.'
    steps:
      - eq: '37\,600\,000 : 312\,696 \approx 36\,000\,000 : 300\,000'
        op: 'Skreślamy w obu liczbach po pięć zer'
        why: 'To tak, jakby obie liczby podzielić przez $100\,000$. Gdy dzielną i dzielnik zmniejszymy tyle samo razy, wynik dzielenia się nie zmienia – tak jak $10 : 2 = 5 : 1$.'
      - eq: '36\,000\,000 : 300\,000 = 360 : 3'
        op: 'Dzielimy w pamięci'
      - eq: '360 : 3 = 120'
    final: '37\,600\,000 : 312\,696 \approx 120\text{ os./km}^2'
  - label: 'b) Wynik z kalkulatora'
    final: '37\,600\,000 : 312\,696 \approx 120{,}24\text{ os./km}^2'
result: 'Po zaokrągleniu do jedności w Polsce przypada średnio około **$120$ osób na $1\text{ km}^2$** – dokładnie tyle, ile wyszło z szacowania!'
```

## Poćwicz w praktyce

```match
title: 'Dopasuj działanie do najbardziej rozsądnego oszacowania'
pairs:
  - { left: '$49{,}6 \cdot 8{,}1$', right: 'około $400$' }
  - { left: '$792 : 3{,}9$', right: 'około $200$' }
  - { left: '$3{,}05^3$', right: 'około $27$' }
  - { left: '$19{,}80 + 30{,}15 + 49{,}90$', right: 'około $100$' }
  - { left: '$635 : 8{,}1$', right: 'około $80$' }
```

```reveal
title: 'Zadanie 1 – alarm kalkulatorowy! Wyłap błędy bez dokładnego liczenia'
prompt: |
  Ktoś policzył trzy działania na kalkulatorze i zapisał wyniki:
  - (a) $19{,}8 \cdot 5{,}1 = 1009{,}8$
  - (b) $812{,}4 : 4{,}1 = 19{,}81$
  - (c) $3{,}9^3 = 59{,}319$

  Użyj szacowania, aby wskazać, które wyniki są **ewidentnie błędne**, a który jest poprawny.
hint: 'Oszacuj kolejno: $20 \cdot 5$, $800 : 4$ oraz $4^3$.'
idea: 'Każdą liczbę zaokrąglamy do bliskiej, wygodnej liczby i liczymy w pamięci. Poprawny wynik leży blisko oszacowania; wynik mniej więcej $10$ razy większy albo $10$ razy mniejszy to znak pomyłki o przecinek.'
parts:
  - label: '(a)'
    task: '19{,}8 \cdot 5{,}1'
    steps:
      - eq: '19{,}8 \cdot 5{,}1 \approx 20 \cdot 5'
        op: 'Mnożymy w pamięci'
      - eq: '20 \cdot 5 = 100'
        note: '**BŁĄD!** Wynik $1009{,}8$ jest $10$ razy za duży – ktoś pomylił miejsce przecinka (poprawny wynik to $100{,}98$).'
    final: '19{,}8 \cdot 5{,}1 \approx 100 \neq 1009{,}8'
  - label: '(b)'
    task: '812{,}4 : 4{,}1'
    steps:
      - eq: '812{,}4 : 4{,}1 \approx 800 : 4'
        op: 'Dzielimy w pamięci'
        why: 'Osiem setek dzielimy na cztery równe części – w każdej są dwie setki, bo $8 : 4 = 2$.'
      - eq: '800 : 4 = 200'
        note: '**BŁĄD!** Wynik $19{,}81$ jest $10$ razy za mały (poprawny wynik to około $198{,}15$).'
    final: '812{,}4 : 4{,}1 \approx 200 \neq 19{,}81'
  - label: '(c)'
    task: '3{,}9^3'
    idea: 'Zaokrąglamy $3{,}9 \approx 4$ i liczymy w pamięci $4^3$.'
    steps:
      - eq: '4^3 = 4 \cdot 4 \cdot 4'
        op: 'Mnożymy po kolei'
        why: 'Trzecia potęga to liczba pomnożona trzy razy przez siebie.'
      - eq: '4 \cdot 4 \cdot 4 = 16 \cdot 4 = 64'
        op: 'Porównujemy z $3{,}9^3$'
        why: '$3{,}9$ jest nieco mniejsze od $4$, więc i $3{,}9 \cdot 3{,}9 \cdot 3{,}9$ jest nieco mniejsze od $4 \cdot 4 \cdot 4$.'
      - eq: '3{,}9^3 < 64'
        note: '**POPRAWNIE!** Wynik $59{,}319$ leży we właściwym miejscu – tuż poniżej $64$!'
    final: '3{,}9^3 = 59{,}319 < 64'
```

```reveal
title: 'Zadanie 2 – widełki budżetowe w kinie'
prompt: 'Masz w portfelu **$50\ \text{zł}$** i chcesz kupić **3 bilety do kina** po **$17{,}40\ \text{zł}$** każdy. Pokaż za pomocą szacowania (bez mnożenia z przecinkiem!), czy wystarczy Ci pieniędzy.'
hint: 'Spróbuj oszacować cenę biletu w dół – do pełnych $17\ \text{zł}$.'
idea: 'Szacujemy **z dołu**: cenę biletu zaokrąglamy w dół, do $17\text{ zł}$. Jeśli nawet ta zaniżona kwota przekroczy $50\text{ zł}$, to prawdziwa – jeszcze większa – tym bardziej.'
steps:
  - eq: '17{,}40\text{ zł} > 17\text{ zł}'
    op: 'Liczymy zaniżony koszt $3$ biletów'
    why: 'Każdy bilet kosztuje więcej niż $17\text{ zł}$, więc trzy bilety kosztują więcej niż $3 \cdot 17\text{ zł}$.'
  - eq: '3 \cdot 17\text{ zł} = 51\text{ zł}'
    op: 'Porównujemy z budżetem'
  - eq: '51\text{ zł} > 50\text{ zł}'
final: '3 \cdot 17{,}40\text{ zł} > 51\text{ zł} > 50\text{ zł}'
result: 'Skoro nawet **zaniżony** koszt trzech biletów przekracza $50\text{ zł}$, pieniędzy **na pewno nie wystarczy**! (Dokładny koszt to $52{,}20\text{ zł}$).'
```

```reveal
title: 'Zadanie 3 – piesza wyprawa wzdłuż Wisły (z kalkulatorem)'
prompt: 'Długość Wisły wynosi **$1047\ \text{km}$**. Piechur pokonuje średnio **$28{,}5\ \text{km}$** dziennie. Najpierw **oszacuj w pamięci**, a potem oblicz na kalkulatorze, ile dni zajmie mu przejście całej długości rzeki. Jak zaokrąglisz wynik, aby piechur dotarł do samego morza?'
hint: 'Do szacowania użyj przyjaznych liczb: np. $1050 : 30$.'
idea: 'Liczbę dni daje dzielenie: cała trasa przez trasę jednego dnia. Najpierw szacujemy przyjaznymi liczbami, żeby znać rząd wielkości, potem liczymy dokładnie. O tym, jak zaokrąglić, decyduje sytuacja, a nie sam kalkulator.'
parts:
  - label: 'a) Szacowanie w pamięci'
    task: '1047 : 28{,}5'
    idea: 'Wybieramy przyjazne liczby: $1047 \approx 1050$, $28{,}5 \approx 30$.'
    steps:
      - eq: '1047 : 28{,}5 \approx 1050 : 30'
        op: 'Skreślamy po jednym zerze i dzielimy'
        why: 'Gdy dzielną i dzielnik zmniejszymy tyle samo razy (tu $10$ razy), wynik dzielenia się nie zmienia. A $105 : 3$ łatwo policzyć w pamięci.'
      - eq: '1050 : 30 = 105 : 3 = 35'
        note: 'Dokładny wynik będzie nieco większy, bo dzieliliśmy przez trochę zawyżoną liczbę $30$ – im większy dzielnik, tym mniejszy wynik.'
    final: '1047 : 28{,}5 \approx 35\text{ dni}'
  - label: 'b) Na kalkulatorze – i jak zaokrąglić?'
    task: '1047 : 28{,}5'
    steps:
      - eq: '1047 : 28{,}5 \approx 36{,}74\text{ dnia}'
        op: 'Sprawdzamy, ile piechur przejdzie w $36$ pełnych dni'
        why: 'O zaokrągleniu decyduje sytuacja: piechur ma dojść do samego morza, więc sprawdzamy, czy $36$ pełnych dni wystarczy na całą trasę.'
      - eq: '36 \cdot 28{,}5\text{ km} = 1026\text{ km}'
        op: 'Liczymy, ile zostaje do morza'
      - eq: '1047\text{ km} - 1026\text{ km} = 21\text{ km}'
        note: 'Po $36$ dniach zostaje jeszcze $21\text{ km}$ do morza – potrzebny jest kolejny dzień, więc trzeba zaokrąglić **w górę**!'
    final: '\text{potrzeba } 37\text{ dni}'
result: 'Aby dotrzeć do samego ujścia Wisły, piechur potrzebuje **$37$ dni** ($36$ pełnych dni i część $37.$ dnia).'
```

## Sprawdź się

```quiz
title: 'Sprawdź szacowanie i pracę z kalkulatorem'
questions:
  - question: 'Które oszacowanie najlepiej oddaje rząd wielkości iloczynu $39{,}7 \cdot 21{,}2$?'
    options:
      - text: 'około $800$'
        correct: true
      - text: 'około $80$'
        feedback: '$40 \cdot 20$ to $800$, a nie $80$ – wynik $80$ jest dziesięć razy za mały.'
      - text: 'około $8000$'
        feedback: '$40 \cdot 20 = 800$ (jedno zero z $40$ i jedno z $20$ dają dwa zera, nie trzy).'
      - text: 'około $60$'
        feedback: '$40 + 20 = 60$ to suma, a tu mamy mnożenie!'
    explanation: |
      Zaokrąglamy oba czynniki do pełnych dziesiątek ($39{,}7 \approx 40$ oraz $21{,}2 \approx 20$):

      $$
      40 \cdot 20 = 800
      $$

      Dokładny wynik to $841{,}64$, więc rząd wielkości to właśnie około $800$.
  - question: 'Po wpisaniu $6{,}12 \cdot 4{,}95$ na ekranie kalkulatora pojawiło się `302,94`. Co najprawdopodobniej poszło nie tak?'
    options:
      - text: 'Pomylono miejsce przecinka – wynik powinien być około $30$.'
        correct: true
      - text: 'Wynik jest dobry, bo $6 \cdot 5 = 30$, a cyfry po przecinku powiększają wynik.'
        feedback: 'Cyfry po przecinku w $6{,}12$ i $4{,}95$ nie mogą powiększyć wyniku $10$ razy!'
      - text: 'Kalkulator pomylił mnożenie z dodawaniem.'
        feedback: 'Suma $6{,}12 + 4{,}95$ wyniosłaby około $11$, a nie $302{,}94$.'
      - text: 'Wynik powinien być około $3$.'
        feedback: 'Oszacowanie $6 \cdot 5$ daje $30$, a nie $3$.'
    explanation: |
      Oszacowanie w pamięci od razu zdradza błąd przecinka:

      $$
      6 \cdot 5 = 30
      $$

      Dokładny iloczyn wynosi $30{,}294$ (dziesięć razy mniej niż błędne $302{,}94$).
  - question: 'Klasa kupuje $24$ bilety do muzeum po $18{,}90\ \text{zł}$ każdy. Które oszacowanie daje **100% pewności**, że $500\ \text{zł}$ wystarczy?'
    options:
      - text: 'Zaokrąglenie w górę: $25 \cdot 20\ \text{zł} = 500\ \text{zł}$, więc dokładny koszt jest mniejszy od $500\ \text{zł}$.'
        correct: true
      - text: 'Zaokrąglenie w dół: $20 \cdot 18\ \text{zł} = 360\ \text{zł} < 500\ \text{zł}$.'
        feedback: 'Zaniżony wynik mniejszy od $500\ \text{zł}$ nie daje pewności – dokładna kwota jest większa niż $360\ \text{zł}$!'
      - text: 'Dodanie liczb: $24 + 19 = 43 < 500$.'
        feedback: 'Koszt biletów to iloczyn liczby biletów i ceny jednego biletu, nie suma.'
      - text: 'Zaokrąglenie w górę: $30 \cdot 20\ \text{zł} = 600\ \text{zł} > 500\ \text{zł}$.'
        feedback: 'Zawyżenie aż do $600\ \text{zł}$ nie rozstrzyga, czy dokładna kwota zmieści się w $500\ \text{zł}$.'
    explanation: |
      Zwiększamy oba czynniki ($24 < 25$ oraz $18{,}90 < 20$):

      $$
      25 \cdot 20\text{ zł} = 500\text{ zł}
      $$

      Skoro nawet zawyżony iloczyn mieści się w $500\text{ zł}$, to prawdziwy koszt ($453{,}60\text{ zł}$) na pewno jest mniejszy.
  - question: 'Na wycieczkę jedzie $145$ osób, a jeden autokar ma $48$ miejsc. Kalkulator pokazuje $145 : 48 \approx 3{,}0208$. Ile autokarów trzeba zamówić?'
    options:
      - text: '$4$ autokary'
        correct: true
      - text: '$3$ autokary'
        feedback: 'Trzy autokary pomieszczą tylko $3 \cdot 48 = 144$ osoby – jeden uczestnik zostałby bez miejsca!'
      - text: '$3{,}02$ autokara'
        feedback: 'Nie da się wynająć dwóch setnych autokara – trzeba wybrać liczbę całkowitą pasującą do sytuacji.'
      - text: '$5$ autokarów'
        feedback: 'Cztery autokary pomieszczą aż $192$ osoby – piąty jest zupełnie niepotrzebny.'
    explanation: |
      Sprawdzamy, ile osób pomieszczą $3$ autokary:

      $$
      3 \cdot 48 = 144\text{ osoby}
      $$

      Zostaje jeszcze jedna osoba bez miejsca, dlatego w zadaniach o transport zaokrąglamy w górę – potrzebne są **$4$ autokary**.
  - question: 'Która para „przyjaznych liczb” najlepiej służy do oszacowania ilorazu $554 : 6{,}9$?'
    options:
      - text: '$560 : 7 = 80$'
        correct: true
      - text: '$500 : 10 = 50$'
        feedback: 'Zaokrąglenie $6{,}9$ aż do $10$ i $554$ w dół do $500$ mocno zniekształca wynik (dokładny to ponad $80$!).'
      - text: '$600 : 6 = 100$'
        feedback: '$6{,}9$ jest znacznie bliższe liczbie $7$ niż liczbie $6$.'
      - text: '$550 : 5 = 110$'
        feedback: 'Dzielnik $6{,}9$ jest daleki od $5$ – lepszy dzielnik to $7$.'
    explanation: |
      Liczba $6{,}9$ leży bardzo blisko $7$, a najbliższa wielokrotność siódemki przy $554$ to $560$:

      $$
      560 : 7 = 80
      $$

      Dokładny wynik to około $80{,}29$, więc oszacowanie jest bardzo trafne.
```

## Podsumowanie

- **Szacowanie** przed liczeniem pozwala błyskawicznie określić **rząd wielkości** wyniku i wyłapać błędy przecinka albo literówki na kalkulatorze.
- Aby pewnie sprawdzić, czy wystarczy pieniędzy, używaj **szacowania z góry** (gdy zawyżony wynik mieści się w budżecie) lub **szacowania z dołu** (gdy nawet zaniżony wynik przekracza budżet).
- W dzieleniu dobieraj bliskie **przyjazne liczby**, które dzielą się w pamięci bez reszty (np. zamieniając $738 : 8{,}9$ na $720 : 9 = 80$).
- Zawsze pracuj z kalkulatorem w trzech krokach: **Oszacuj → Policz → Sprawdź sens i sensownie zaokrąglij** (pamiętając, czy dany kalkulator zna kolejność działań!).
