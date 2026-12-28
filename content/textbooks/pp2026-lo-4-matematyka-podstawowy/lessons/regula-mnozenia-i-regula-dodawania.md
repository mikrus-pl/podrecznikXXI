---
title: "Jak liczyć bez wypisywania wszystkiego? Reguła mnożenia, reguła dodawania i kody PIN"
requirements: ["XI.1", "XI.2"]
minutes: 45
status: szkic
goals:
  - rozróżnisz sytuacje wymagające reguły mnożenia („i” – kolejne etapy wyboru) od sytuacji wymagających reguły dodawania („albo” – rozłączne przypadki),
  - policzysz liczby naturalne, kody PIN i kombinacje z ograniczeniami za pomocą metody „pudełek na cyfry” bez bezmyślnego wkuwania wzorów,
  - unikniesz głównej pułapki z zerem w zadaniach o liczbach parzystych lub podzielnych przez 5 o różnych cyfrach, rozbijając zliczanie na rozłączne przypadki,
  - sprawdzisz poprawność własnego wyniku przez dopełnienie albo szybkie oszacowanie.
keywords: [kombinatoryka, reguła mnożenia, reguła dodawania, przypadki rozłączne, metoda pudełek, kody PIN, liczby o różnych cyfrach]
---

## Ile trwa złamanie 4-cyfrowego PIN-u?

Zliczanie możliwości bez ręcznego wypisywania wszystkich wariantów to zadanie **kombinatoryki**. Te proste zasady decydują o bezpieczeństwie haseł i kodów PIN, pojemności systemów tablic rejestracyjnych oraz liczbie wariantów w informatyce, a na maturze stanowią fundament pod zadania z prawdopodobieństwa.

W tej lekcji opanujesz dwie zdroworozsądkowe zasady zliczania – **regułę mnożenia** i **regułę dodawania** – oraz metodę „pudełek na cyfry”, dzięki której bez wkuwania wzorów policzysz nawet podchwytliwe liczby z zerem.

```recap
title: Zanim zaczniesz – trzy proste umiejętności w tle
prompt: W kombinatoryce wystarczy sprawnie mnożyć, potęgować i precyzyjnie czytać zapis zbiorów. Otwórz kartę, jeśli chcesz odświeżyć notację.
tabs:
  - label: Symbole zbiorów matematycznych
    text: 'Zapis $\{0, 2, 4, 6, 8\}$ oznacza konkretny zbiór cyfr parzystych; nawiasy klamrowe zbierają wszystkie dopuszczalne elementy.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
  - label: Kolejność działań
    text: 'Gdy łączymy kilka rozłącznych przypadków, najpierw mnożymy liczby możliwości wewnątrz każdego przypadku, a dopiero na końcu dodajemy wyniki.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
  - label: Potęgi o wykładniku naturalnym
    text: 'Wielokrotne mnożenie tej samej liczby możliwości zapisujemy krótko jako potęgę, na przykład $10 \cdot 10 \cdot 10 \cdot 10 = 10^4 = 10\,000$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
```

Wyobraź sobie zgubiony telefon albo walizkę z zamkiem na **4 cyfry** (od $0$ do $9$). Ile różnych kodów PIN można ustawić, skoro cyfry mogą się powtarzać, a kod może zaczynać się od zera (jak `0042` albo `0000`)?

Nie trzeba ich wypisywać na kartce. Na pierwszym miejscu możesz wpisać jedną z $10$ cyfr, na drugim jedną z $10$, na trzecim jedną z $10$ i na czwartym znowu jedną z $10$. Wszystkich kodów jest dokładnie:

$$
10 \cdot 10 \cdot 10 \cdot 10 = 10\,000
$$

Gdyby sprawdzenie jednego kodu zajmowało $3$ sekundy, przetestowanie wszystkich $10\,000$ kombinacji trwałoby $30\,000$ sekund, czyli $500$ minut – aż **8 godzin i 20 minut** nieprzerwanego klikania. A teraz spójrz, co się dzieje, gdy producent telefonu wydłuży PIN zaledwie o **dwie cyfry** (do 6 cyfr): liczba kodów rośnie do $10^6 = 1\,000\,000$, czyli sto razy! Przy tempie $3$ sekund na próbę sprawdzanie wszystkich kodów zajęłoby ponad **34 doby** bez snu.

Dlaczego dopisanie zaledwie dwóch cyfr pomnożyło liczbę możliwości aż sto razy, zamiast dodać $20$? Żeby to dobrze zrozumieć, nie potrzebujesz słownika trudnych nazw z kombinatoryki. Całe zliczanie w szkolnej matematyce opiera się na **dwóch zdroworozsądkowych zasadach**: regule mnożenia i regule dodawania.

## Głębokie „dlaczego?”: dwa słowa kluczowe – „i” oraz „albo”

Zanim pojawi się jakikolwiek wzór, przyjrzyj się, co tak naprawdę dzieje się w głowie podczas zliczania wyborów.

### Dlaczego mnożymy? Bo każdy wybór rozgałęzia drzewo!

Załóżmy, że rano kompletujesz strój z **3 koszulek** (biała, czarna, niebieska) **i** **4 par spodni** (dżinsy, dresy, szorty, chinosy). Kompletny strój wymaga podjęcia **dwóch decyzji po kolei**: najpierw wybierasz koszulkę, **i** potem wybierasz spodnie.

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Koszulki i spodnie – drzewko i tabelka
caption: 'Suwak „Etap” rozgałęzia drzewko krok po kroku. Kliknij końcówkę gałęzi albo pole tabelki – zobaczysz, który to strój.'
height: 470
params: { temat: stroj, m: 3, n: 4 }
controls:
  - id: widok
    label: Rysunek
    type: choice
    value: drzewko
    options:
      - { value: drzewko, label: drzewko }
      - { value: tabelka, label: tabelka }
  - { id: etap, label: Etap, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Pierwsza decyzja
    text: 'Najpierw wybierasz koszulkę – trzy gałęzie.'
    state: { widok: drzewko, etap: 1 }
  - title: Druga decyzja – dla każdej koszulki
    text: 'Z końca **każdej** gałęzi wychodzą $4$ gałęzie spodni. Zamiast $4 + 4 + 4$ liczysz $3 \cdot 4 = 12$.'
    state: { widok: drzewko, etap: 2 }
  - title: Ten sam wynik w tabelce
    text: 'Wiersze to koszulki, kolumny to spodnie. Prostokąt $3 \times 4$ ma $12$ pól – tyle, ile końcówek drzewka.'
    state: { widok: tabelka, etap: 2 }
  - title: Jeden konkretny strój
    text: 'Strój nr $7$: czarna koszulka i szorty – w drzewku jedna ścieżka, w tabelce jedno pole.'
    state: { widok: drzewko, etap: 2, zaznacz: 7 }
parts:
  - id: wzor
    name: Reguła mnożenia
    text: 'Liczba możliwości na 1. etapie razy liczba możliwości na 2. etapie.'
  - id: etap1
    name: Koszulki
    text: 'Pierwszy etap – $3$ możliwości.'
  - id: etap2
    name: Spodnie
    text: 'Drugi etap – dla każdej koszulki te same $4$ możliwości.'
  - id: licznik
    name: Numery strojów
    text: 'Każda końcówka drzewka to inny strój.'
```

Zobacz na schemacie, jak wygląda drzewo wszystkich możliwości:

```text
Start
  |-- koszulka biala     --> [dzinsy | dresy | szorty | chinosy]  (4 zestawy)
  |-- koszulka czarna    --> [dzinsy | dresy | szorty | chinosy]  (4 zestawy)
  |-- koszulka niebieska --> [dzinsy | dresy | szorty | chinosy]  (4 zestawy)
                                                                  -----------
                                                     Razem: 3 * 4 = 12 zestawow
```

Dla **każdej** z 3 koszulek masz dokładnie 4 pełne gałęzie ze spodniami. Zamiast dodawać $4 + 4 + 4$, wykonujesz mnożenie $3 \cdot 4 = 12$. Gdyby do tego doszły jeszcze **2 pary butów**, to każda z $12$ końcówek drzewa rozgałęziłaby się na $2$ nowe gałęzie, dając $3 \cdot 4 \cdot 2 = 24$ stroje.

### Dlaczego dodajemy? Bo wybierasz jedną z osobnych dróg!

Teraz zmień sytuację. Chcesz dojechać do szkoły i na przystanku masz do wyboru **3 linie autobusowe** **albo** **2 linie tramwajowe**. Nie wsiadasz jednocześnie do autobusu **i** do tramwaju – wybierasz **jeden** pojazd, który dowiezie Cię na miejsce.

Zbiór autobusów i zbiór tramwajów to **przypadki rozłączne** – całkowicie się wykluczają (nie istnieje pojazd będący naraz autobusem i tramwajem, w przeciwieństwie do grup mających wspólną część). Dlatego liczby możliwości po prostu **dodajesz**: $3 + 2 = 5$ sposobów dojazdu.

```callout
kind: definicja
title: Reguła mnożenia i reguła dodawania
text: |
  - **Reguła mnożenia (spójnik „i” – etapy po sobie):** Jeżeli pewien obiekt budujesz w $k$ kolejnych etapach i na 1. etapie masz $n_1$ możliwości, dla każdej z nich na 2. etapie masz $n_2$ możliwości, ..., aż na $k$-tym etapie masz $n_k$ możliwości, to wszystkich sposobów wykonania całości jest $n_1 \cdot n_2 \cdot \ldots \cdot n_k$. *(Kluczowe jest słowo „dla każdej”: same opcje w 2. kroku mogą się zmieniać, ale ich **liczba** $n_2$ musi być zawsze taka sama!)*
  - **Reguła dodawania (spójnik „albo” – przypadki rozłączne):** Jeżeli problem rozpada się na rozłączne przypadki (żaden wynik nie należy do dwóch przypadków naraz) o licznościach $m_1, m_2, \ldots, m_r$, to łącznie istnieje $m_1 + m_2 + \ldots + m_r$ możliwości.
```

```callout
kind: uwaga
title: Pułapka przy regule dodawania – czy przypadki na pewno są rozłączne?
text: 'Wyobraź sobie, że na platformie filmowej jest $5$ komedii oraz $4$ filmy polskie. Czy do wyboru masz $5 + 4 = 9$ filmów? **Niekoniecznie!** Jeżeli wśród nich są $2$ polskie komedie, to zwykłe dodanie $5 + 4$ policzyłoby te dwa filmy podwójnie – w rzeczywistości do wyboru masz tylko $5 + 4 - 2 = 7$ różnych filmów. Reguła dodawania działa w czystej postaci tylko wtedy, gdy grupy nie mają żadnej części wspólnej.'
```

## Metoda „pudełek na cyfry” – liczenie bez wkuwania wzorów

W zadaniach z tworzeniem liczb naturalnych, tablic rejestracyjnych i haseł najlepiej działa **metoda pudełek** (klatek). Rysujesz tyle pustych miejsc, ile znaków ma tworzony obiekt, a nad albo pod każdym pudełkiem zapisujesz, **ile cyfr lub znaków wolno w nie wpisać**.

Zanim zaczniesz wypełniać pudełka, zapamiętaj fundamentalną różnicę między **kodem PIN** a **liczbą naturalną**:

- **Kod PIN** to napis z cyfr – może zaczynać się od zera (np. `0715` to pełnoprawny 4-cyfrowy PIN).
- **Liczba wielocyfrowa** (np. 3-cyfrowa albo 4-cyfrowa) **nigdy nie zaczyna się od zera**! Zapis `075` oznacza liczbę $75$, która jest dwucyfrowa, a nie trzycyfrową. Na pierwszym miejscu liczby wielocyfrowej mogą więc stać wyłącznie cyfry ze zbioru $\{1, 2, 3, 4, 5, 6, 7, 8, 9\}$ – czyli **$9$ możliwości**, a nie $10$.

Sprawdź, jak metoda pudełek działa w czterech podstawowych wariantach:

| Zadanie | Układ pudełek (setki – dziesiątki – jedności) | Obliczenie | Wynik |
|---|---|---|---|
| Wszystkie liczby 3-cyfrowe (cyfry mogą się powtarzać) | $[9] \cdot [10] \cdot [10]$ (bez $0$ na początku) | $9 \cdot 10 \cdot 10$ | $900$ |
| Liczby 3-cyfrowe o **różnych** cyfrach | $[9] \cdot [9] \cdot [8]$ (na 2. miejscu wraca $0$!) | $9 \cdot 9 \cdot 8$ | $648$ |
| Liczby 4-cyfrowe o **różnych** cyfrach | $[9] \cdot [9] \cdot [8] \cdot [7]$ | $9 \cdot 9 \cdot 8 \cdot 7$ | $4\,536$ |
| Liczby 3-cyfrowe podzielne przez $5$ (powtórzenia dozwolone) | $[9] \cdot [10] \cdot [2]$ (na końcu $0$ lub $5$) | $9 \cdot 10 \cdot 2$ | $180$ |

Przyjrzyj się uważnie drugiemu wierszowi: dlaczego dla liczb 3-cyfrowych o różnych cyfrach układ to $[9] \cdot [9] \cdot [8]$, a nie $[9] \cdot [8] \cdot [7]$?

1. W pierwszym pudełku (setki) mamy **$9$ cyfr** do wyboru, bo odpada zero. Wpisujemy jakąś jedną cyfrę (np. $4$).
2. W drugim pudełku (dziesiątki) nie wolno już użyć wpisanej czwórki, ale **wraca do gry cyfra $0$**! Ze wszystkich $10$ cyfr odpada tylko ta jedna z pierwszego pudełka, więc nadal zostaje **$9$ możliwości**.
3. W trzecim pudełku (jedności) ze wszystkich $10$ cyfr zajęte są już dwie różne cyfry, więc zostaje **$8$ możliwości**.

Wynik z pierwszego wiersza ($900$) warto natychmiast sprawdzić na chłopski rozum: liczby 3-cyfrowe to wszystkie liczby całkowite od $100$ do $999$. Od $1$ do $999$ jest $999$ liczb, a odrzucając jednocyfrowe i dwucyfrowe (od $1$ do $99$), dostajemy $999 - 99 = 900$. Zgadza się co do jednej liczby!

## Najważniejsza pułapka: liczby parzyste o różnych cyfrach!

Teraz zmierz się z klasycznym zadaniem, na którym potyka się zaskakująco wiele osób:

> **Ile jest liczb 3-cyfrowych parzystych o różnych cyfrach?**

Zanim obejrzysz interaktywną tabelkę, zobacz, **dlaczego naiwne jedno pudełko na końcu zawodzi**. Liczba jest parzysta, gdy jej ostatnia cyfra należy do zbioru $\{0, 2, 4, 6, 8\}$ (5 możliwości). Gdy wpiszesz $[5]$ w ostatnie pudełko (jedności) i przejdziesz do pierwszego pudełka (setki), trafiasz na zgrzyt:

- Jeśli na końcu wylądowało **$0$**, to zero jest już wykorzystane, więc na początku wciąż masz **wszystkie $9$ cyfr** od $1$ do $9$.
- Jeśli na końcu wylądowała jedna z cyfr **$2, 4, 6, 8$**, to na początku odpadają aż dwie cyfry (zero i cyfra z końca) – zostaje tylko **$8$ cyfr**!

Liczba możliwości w pierwszym pudełku **zależy od tego, co wpadło do ostatniego pudełka**. Jedno mnożenie nie potrafi jednocześnie wpisać dziewiątki i ósemki. Wyjście jest proste: **rozbij zadanie na dwa rozłączne przypadki** (z zerem na końcu i bez zera na końcu) i połącz je regułą dodawania!

Zobacz tę samą pułapkę na liczbach dwucyfrowych w tabelce $10 \times 10$ poniżej:

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Tabelka liczb dwucyfrowych i pułapka z zerem
caption: 'Wiersz – cyfra dziesiątek, kolumna – cyfra jedności. Przekreślone pola odpadają; kliknij pole, żeby zobaczyć dlaczego.'
height: 470
params: { widok: drzewko, temat: cyfry }
controls:
  - id: warunek
    label: Jakie liczby?
    type: choice
    value: liczba
    options:
      - { value: liczba, label: wszystkie }
      - { value: liczba-rozne, label: o różnych cyfrach }
      - { value: piatka-rozne, label: 'podzielne przez 5, różne cyfry' }
      - { value: nieparzyste-rozne, label: 'nieparzyste, różne cyfry' }
steps:
  - title: Zero na początku odpada
    text: 'Wiersz „$0$” to liczby jednocyfrowe. Zostaje $9 \cdot 10 = 90$ liczb dwucyfrowych.'
    state: { warunek: liczba, ukryj: false }
  - title: Różne cyfry
    text: 'Odpada jeszcze przekątna ($11, 22, \ldots$). Jedności: $10$ cyfr minus ta z dziesiątek – nadal $9$, bo zero wraca do gry: $9 \cdot 9 = 81$.'
    state: { warunek: liczba-rozne, ukryj: false }
  - title: Podzielne przez 5 – dwie kolumny
    text: 'Zostają kolumny $0$ i $5$. W kolumnie $0$ pasuje $9$ liczb, w kolumnie $5$ tylko $8$ – odpada $05$ i $55$. Jedno mnożenie nie wpisze naraz $9$ i $8$, więc dodajemy przypadki: $9 + 8 = 17$.'
    state: { warunek: piatka-rozne, ukryj: false }
  - title: Nieparzyste – bez przypadków
    text: 'Na końcu stoi $1, 3, 5, 7$ albo $9$ – nigdy zero. W każdej kolumnie odpada tyle samo pól: $5 \cdot 8 = 40$.'
    state: { warunek: nieparzyste-rozne, ukryj: false }
  - title: Twoja kolej
    text: 'Najpierw policz w myślach: ile liczb dwucyfrowych o różnych cyfrach dzieli się przez $5$? Wyniki są zakryte – sprawdź, klikając pola.'
    state: { warunek: piatka-rozne, ukryj: true }
parts:
  - id: wzor
    name: Rachunek
    text: 'Reguła mnożenia albo – gdy liczba możliwości zależy od innej cyfry – suma rozłącznych przypadków.'
  - id: cyfry-pierwsze
    name: Cyfra dziesiątek
    text: 'Wiersze tabelki. Zero odpada.'
  - id: cyfry-drugie
    name: Cyfra jedności
    text: 'Kolumny tabelki. Zero wolno.'
  - id: pola
    name: Pola tabelki
    text: 'Każde pole to jedna liczba. Kliknij przekreślone – scena powie, dlaczego odpada.'
```

Teraz policz dokładnie nasze zadanie z liczbami 3-cyfrowymi:

```derivation
title: 'Przykład – Liczby 3-cyfrowe parzyste o różnych cyfrach'
intro: 'Rozbijamy szukany zbiór na dwa całkowicie rozłączne przypadki w zależności od tego, czy ostatnią cyfrą jest $0$.'
idea: 'Reguła mnożenia: wypełniamy „pudełka” cyfr po kolei i mnożymy liczby możliwości – każdy wybór w jednym pudełku łączy się z każdym wyborem w następnym. Zaczynamy od pudełek z warunkiem (jedności – parzysta, setki – bez zera). Kłopot robi zero: zależnie od tego, czy stoi na końcu, na setkach odpada jedna albo dwie cyfry – dlatego liczymy dwa rozłączne przypadki i je dodajemy.'
parts:
  - label: 'a) przypadek I: na końcu $0$'
    task: 'n_1 = \text{setki} \cdot \text{dziesiątki} \cdot \text{jedności}'
    idea: 'Do jedności wkładamy zero – $1$ możliwość. Zero jest już zajęte, więc na setkach może stać każda z cyfr $1$–$9$ ($9$ możliwości), a na dziesiątkach każda z $8$ pozostałych.'
    steps:
      - eq: 'n_1 = 9 \cdot 8 \cdot 1'
    final: 'n_1 = 72'
  - label: 'b) przypadek II: na końcu $2$, $4$, $6$ albo $8$'
    task: 'n_2 = \text{setki} \cdot \text{dziesiątki} \cdot \text{jedności}'
    idea: 'Na końcu jedna z $4$ niezerowych cyfr parzystych. Na setkach nie wolno postawić ani zera, ani cyfry z końca – odpadają aż dwie cyfry i zostaje $8$ możliwości. Na dziesiątkach zero wraca do gry, odpadają tylko dwie użyte cyfry – też $8$.'
    steps:
      - eq: 'n_2 = 8 \cdot 8 \cdot 4'
    final: 'n_2 = 256'
  - label: 'c) razem'
    task: 'n = n_1 + n_2'
    idea: 'Reguła dodawania: gdy zbiór dzieli się na części bez wspólnych elementów, liczebności części dodajemy. Żadna liczba nie kończy się jednocześnie zerem i niezerową cyfrą parzystą.'
    steps:
      - eq: 'n = 72 + 256'
    final: 'n = 328'
  - label: 'd) sprawdzenie przez liczby nieparzyste'
    task: 'n + n_{\text{nieparz}} = 648'
    idea: 'Wszystkich liczb 3-cyfrowych o różnych cyfrach jest $648$, a każda jest albo parzysta, albo nieparzysta – obie grupy razem muszą dać dokładnie $648$.'
    steps:
      - text: 'Ostatnia cyfra to jedna z $5$ cyfr nieparzystych ($1, 3, 5, 7, 9$) – nigdy nie jest zerem, więc na setkach i dziesiątkach mamy zawsze po $8$ możliwości.'
        eq: 'n_{\text{nieparz}} = 8 \cdot 8 \cdot 5 = 320'
        op: 'Dodajemy liczby parzyste i nieparzyste'
    final: '328 + 320 = 648'
result: 'Istnieje $328$ liczb 3-cyfrowych parzystych o różnych cyfrach – sprawdzenie zgadza się co do jednej liczby. Parzystych jest o $8$ więcej niż nieparzystych, bo końcówka $0$ otwiera $9$ opcji na starcie zamiast $8$. Rozbicie względem zera rozwiązuje ten problem za każdym razem!'
```

```callout
kind: zapamietaj
title: Złota zasada kolejności wypełniania pudełek
text: |
  1. Zawsze zaczynaj od pudełek, na których ciążą **najostrzejsze warunki** (ostatnia cyfra przy podzielności, pierwsza cyfra bez zera).
  2. Jeśli ten sam element – najczęściej **cyfra $0$** – jednocześnie przeszkadza na początku i może pojawić się na końcu (np. w liczbach parzystych albo podzielnych przez $5$ o różnych cyfrach), **rozbij zadanie na dwa rozłączne przypadki**: „$0$ stoi na końcu” oraz „$0$ nie stoi na końcu”.
```

## Przykłady rozwiązane krok po kroku

### Przykład 1: Liczby 3-cyfrowe podzielne przez 5 o różnych cyfrach

**Treść:** Ile istnieje liczb 3-cyfrowych podzielnych przez $5$, w których żadna cyfra się nie powtarza?

```derivation
title: 'Przykład 1 – Liczby 3-cyfrowe podzielne przez 5 o różnych cyfrach'
intro: 'Liczba dzieli się przez $5$, gdy jej cyfrą jedności jest $0$ albo $5$. Ponieważ cyfra $0$ pojawia się jednocześnie w warunku na końcu i w zakazie na początku, rozbijamy zliczanie na dwa rozłączne przypadki.'
idea: 'W każdym przypadku wypełniamy pudełka cyfr i mnożymy liczby możliwości (reguła mnożenia), zaczynając od jedności i setek, bo tam są warunki. Zero na końcu nie zabiera setkom nic poza sobą, a piątka na końcu zabiera im dwie cyfry ($0$ i $5$) – stąd dwa przypadki, które na końcu dodajemy.'
parts:
  - label: 'a) przypadek I: na końcu $0$'
    task: 'n_1 = \text{setki} \cdot \text{dziesiątki} \cdot \text{jedności}'
    idea: 'Jedności: tylko $0$ ($1$ możliwość). Setki: dowolna z cyfr $1$–$9$ ($9$ możliwości). Dziesiątki: $8$ pozostałych cyfr.'
    steps:
      - eq: 'n_1 = 9 \cdot 8 \cdot 1'
    final: 'n_1 = 72'
  - label: 'b) przypadek II: na końcu $5$'
    task: 'n_2 = \text{setki} \cdot \text{dziesiątki} \cdot \text{jedności}'
    idea: 'Jedności: tylko $5$. Setki: bez zera i bez piątki – zamiast $9$ opcji zostaje $8$. Dziesiątki: zero wraca do gry, odpadają dwie już użyte cyfry – $8$ możliwości.'
    steps:
      - eq: 'n_2 = 8 \cdot 8 \cdot 1'
    final: 'n_2 = 64'
  - label: 'c) razem'
    task: 'n = n_1 + n_2'
    idea: 'Żadna liczba nie kończy się jednocześnie cyfrą $0$ i cyfrą $5$ – przypadki są rozłączne, więc je dodajemy (reguła dodawania).'
    steps:
      - eq: 'n = 72 + 64'
    final: 'n = 136'
result: 'Istnieje $136$ liczb 3-cyfrowych podzielnych przez $5$ o różnych cyfrach. Szybkie oszacowanie kontrolne: co piąta liczba ($20\%$) dzieli się przez $5$, a $20\%$ z $648$ liczb 3-cyfrowych o różnych cyfrach to ok. $130$. Wynik $136$ (ok. $21\%$) leży tuż obok i słusznie jest minimalnie większy dzięki końcówce $0$.'
```

### Przykład 2: Polskie tablice rejestracyjne

**Treść:** W pewnym powiecie tablica rejestracyjna zaczyna się od dwóch stałych liter oznaczających powiat (np. `KR`), a po nich następuje blok $5$ znaków: **cztery cyfry** (od $0$ do $9$, mogą się powtarzać, z zerami włącznie) oraz na samym końcu **jedna litera** wybrana z $20$ dozwolonych liter alfabetu. Ile różnych numerów rejestracyjnych można wydać w tym formacie?

```text
[KR] - [ 10 ] [ 10 ] [ 10 ] [ 10 ] [ 20 ]
        cyfra  cyfra  cyfra  cyfra  litera
```

```derivation
title: 'Przykład 2 – Polskie tablice rejestracyjne'
intro: 'Dwie pierwsze litery są narzucone z góry ($1$ możliwość). Pozostałe pięć pól wybieramy kolejno po sobie (spójnik „i” – reguła mnożenia).'
idea: 'Numer powstaje etapami: litery wyróżnika **i** cztery cyfry **i** ostatnia litera. Każdy wybór na jednym etapie łączy się z każdym wyborem na pozostałych, więc liczby możliwości mnożymy (reguła mnożenia).'
steps:
  - text: 'Każdą z czterech cyfr wybieramy spośród $10$ (od $0$ do $9$, mogą się powtarzać):'
    eq: 'n_{\text{cyfry}} = 10 \cdot 10 \cdot 10 \cdot 10 = 10\,000'
    op: 'Mnożymy przez $20$ dozwolonych liter na końcu i przez $1$ za narzucone litery'
    why: 'Do każdego z $10\,000$ układów cyfr możemy dopisać każdą z $20$ liter – to kolejny etap, więc znów mnożymy.'
final: 'n = 1 \cdot 10\,000 \cdot 20 = 200\,000'
result: 'W tym formacie można wydać $200\,000$ różnych tablic rejestracyjnych.'
```

## Poćwicz samodzielnie

```reveal
title: 'Zadanie 1 – Liczby 4-cyfrowe nieparzyste o różnych cyfrach'
prompt: 'Ile istnieje liczb 4-cyfrowych nieparzystych, w których wszystkie cyfry są różne?'
hint: 'Zacznij od ostatniej cyfry (jedności). Czy zero może stać na końcu liczby nieparzystej? Zastanów się, czy w tym zadaniu w ogóle trzeba rozbijać zliczanie na przypadki.'
idea: 'Najpierw wypełniamy pudełka z warunkami: jedności (cyfra nieparzysta), potem tysiące (bez zera). Zero nie jest nieparzyste, więc nigdy nie stoi na końcu – na tysiącach zawsze odpadają dokładnie dwie cyfry i nie trzeba rozbijać na przypadki. Na koniec mnożymy liczby możliwości (reguła mnożenia).'
steps:
  - text: 'Jedności: jedna z cyfr $1, 3, 5, 7, 9$.'
    eq: 'k_{\text{jedności}} = 5'
    op: 'Tysiące: odpada zero i cyfra z końca'
    why: 'Zero na początku dałoby liczbę 3-cyfrową, a cyfry nie mogą się powtarzać. Cyfra z końca jest nieparzysta, więc na pewno różna od zera – zawsze odpadają dokładnie dwie cyfry.'
  - eq: 'k_{\text{tysięcy}} = 10 - 2 = 8'
    op: 'Setki: zero wraca do gry, odpadają dwie użyte cyfry'
    why: 'Zakaz zera dotyczy tylko pierwszej pozycji. W środku liczby liczy się już tylko to, ile cyfr wykorzystaliśmy.'
  - eq: 'k_{\text{setek}} = 10 - 2 = 8'
    op: 'Dziesiątki: odpadają trzy użyte cyfry (jedności, tysięcy i setek)'
  - eq: 'k_{\text{dziesiątek}} = 10 - 3 = 7'
    op: 'Mnożymy liczby możliwości ze wszystkich czterech pozycji'
    why: 'Cyfry wybieramy kolejno (tysiące **i** setki **i** dziesiątki **i** jedności), a każdy wybór łączy się z każdym – reguła mnożenia.'
final: 'n = 8 \cdot 8 \cdot 7 \cdot 5 = 2\,240'
result: 'Istnieje $2\,240$ liczb 4-cyfrowych nieparzystych o różnych cyfrach.'
```

```reveal
title: 'Zadanie 2 – Liczby z ograniczonego zestawu cyfr'
prompt: 'Ile istnieje liczb 3-cyfrowych większych od $400$ o różnych cyfrach, zbudowanych wyłącznie z cyfr ze zbioru $\{1, 2, 3, 4, 5, 6\}$?'
hint: 'W tym zbiorze w ogóle nie ma cyfry $0$. Jakie cyfry mogą stać na miejscu setek, aby liczba była większa od $400$?'
idea: 'Najpierw pudełko z warunkiem – setki: żeby liczba była większa od $400$, na setkach musi stać $4$, $5$ albo $6$. Potem dziesiątki i jedności bez powtórzeń. Zera w zbiorze nie ma, więc nie ma też przypadków – liczby możliwości po prostu mnożymy.'
steps:
  - text: 'Setki: $4$, $5$ albo $6$ (najmniejsza taka liczba to $412 > 400$).'
    eq: 'k_{\text{setek}} = 3'
    op: 'Dziesiątki: z $6$ cyfr odpada cyfra setek'
    why: 'W zbiorze nie ma zera, więc poza wykorzystaną cyfrą nic nie odpada – zostaje $5$ wolnych cyfr.'
  - eq: 'k_{\text{dziesiątek}} = 6 - 1 = 5'
    op: 'Jedności: odpadają dwie użyte cyfry'
  - eq: 'k_{\text{jedności}} = 6 - 2 = 4'
    op: 'Mnożymy liczby możliwości'
    why: 'Wybieramy kolejno trzy cyfry jednej liczby (setki **i** dziesiątki **i** jedności), a każdy wybór łączy się z każdym – reguła mnożenia.'
final: 'n = 3 \cdot 5 \cdot 4 = 60'
result: 'Można utworzyć $60$ takich liczb.'
```

```reveal
title: 'Zadanie 3 – Kody do domofonu o różnej długości'
prompt: 'Administrator bloku pozwala ustawić kod do domofonu o długości **3 cyfr** albo **4 cyfr**. W obu wersjach kod nie może zaczynać się od zera, ale pozostałe cyfry mogą się powtarzać. Ile różnych kodów można ustawić?'
hint: 'Kody 3-cyfrowe i 4-cyfrowe tworzą dwa całkowicie rozłączne zbiory. Policz każdy z nich regułą mnożenia, a potem połącz wyniki regułą dodawania.'
idea: 'Kody 3-cyfrowe i 4-cyfrowe to dwa rozłączne zbiory. Każdy liczymy regułą mnożenia (pozycja po pozycji, możliwości mnożymy), a wyniki łączymy regułą dodawania.'
parts:
  - label: 'a) kody 3-cyfrowe'
    task: 'n_3 = 9 \cdot 10 \cdot 10'
    idea: 'Pierwsza cyfra bez zera – $9$ możliwości; dwie kolejne dowolne, z powtórzeniami – po $10$.'
    final: 'n_3 = 900'
  - label: 'b) kody 4-cyfrowe'
    task: 'n_4 = 9 \cdot 10 \cdot 10 \cdot 10'
    idea: 'Tak samo, tylko o jedną pozycję więcej – jeszcze raz razy $10$.'
    final: 'n_4 = 9\,000'
  - label: 'c) razem'
    task: 'n = n_3 + n_4'
    idea: 'Żaden kod nie ma jednocześnie $3$ i $4$ cyfr – zbiory są rozłączne, więc ich liczebności dodajemy.'
    final: 'n = 900 + 9\,000 = 9\,900'
result: 'Można ustawić $9\,900$ różnych kodów do domofonu.'
```

## Dopasuj sytuację do strategii liczenia

```match
title: Połącz zadanie z poprawnym działaniem
pairs:
  - { left: 'Wszystkie 4-cyfrowe kody PIN (zero na początku dozwolone, cyfry mogą się powtarzać)', right: '$10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$' }
  - { left: 'Liczby 3-cyfrowe o różnych cyfrach', right: '$9 \cdot 9 \cdot 8 = 648$' }
  - { left: 'Wybór jednej książki: jednej z $6$ kryminalnych albo jednej z $4$ science fiction', right: '$6 + 4 = 10$ (reguła dodawania)' }
  - { left: 'Liczby 3-cyfrowe parzyste o różnych cyfrach', right: '$9 \cdot 8 \cdot 1 + 8 \cdot 8 \cdot 4 = 328$ (dwa przypadki dla zera)' }
  - { left: 'Liczby 3-cyfrowe nieparzyste o różnych cyfrach', right: '$8 \cdot 8 \cdot 5 = 320$ (zero nigdy nie stoi na końcu)' }
```

## Sprawdź się

```quiz
title: Sprawdź, czy panujesz nad regułą mnożenia i dodawania
questions:
  - question: 'Dlaczego przy liczeniu liczb 3-cyfrowych **parzystych o różnych cyfrach** trzeba rozbić zadanie na dwa przypadki (ostatnia cyfra $0$ oraz ostatnia cyfra z $\{2, 4, 6, 8\}$)?'
    options:
      - text: 'Ponieważ liczba możliwych cyfr na pierwszym miejscu (setek) wynosi $9$, gdy na końcu stoi $0$, ale tylko $8$, gdy na końcu stoi inna cyfra parzysta.'
        correct: true
      - text: 'Ponieważ cyfra $0$ nie jest liczbą parzystą i trzeba ją policzyć oddzielnie.'
        feedback: 'Cyfra $0$ jak najbardziej daje liczbę parzystą (np. $120$ dzieli się przez $2$). Problem polega na tym, że $0$ nie może stać na początku liczby 3-cyfrowej.'
      - text: 'Ponieważ w każdym zadaniu z liczbami o różnych cyfrach trzeba stosować regułę dodawania.'
        feedback: 'Nie zawsze! Na przykład dla liczb 3-cyfrowych nieparzystych o różnych cyfrach wystarczy jedno mnożenie $8 \cdot 8 \cdot 5 = 320$, bo $0$ nigdy nie trafia na koniec.'
      - text: 'Ponieważ w liczbach 3-cyfrowych parzystych cyfra dziesiątek nie może być równa zero.'
        feedback: 'Cyfra dziesiątek może być zerem (np. $402$ to poprawna liczba parzysta o różnych cyfrach). Zakaz zera dotyczy tylko pierwszej cyfry.'
    explanation: 'Rozbicie na przypadki jest konieczne zawsze wtedy, gdy liczba wyborów w jednym pudełku zależy od tego, który dokładnie element trafił do innego pudełka.'
  - question: 'Ile istnieje 4-cyfrowych kodów PIN (cyfry od $0$ do $9$ mogą się powtarzać, a kod może zaczynać się od $0$), których pierwsza cyfra jest parzysta, a ostatnia nieparzysta?'
    options:
      - text: '$2\,500$'
        correct: true
      - text: '$2\,000$'
        feedback: 'Pamiętaj, że w kodzie PIN pierwsza cyfra może być zerem! Cyfr parzystych jest więc $5$ ($0, 2, 4, 6, 8$), a nie $4$.'
      - text: '$1\,600$'
        feedback: 'Sprawdź środkowe pudełka – cyfry w PIN-ie mogą się powtarzać, więc w drugim i trzecim pudełku jest po $10$ możliwości.'
      - text: '$100$'
        feedback: 'Tu łączymy cztery kolejne etapy spójnikiem „i”, więc mnożymy: $5 \cdot 10 \cdot 10 \cdot 5$.'
    explanation: |
      Wyznaczamy liczbę możliwości na każdej z czterech pozycji: pierwsza cyfra to jedna z $5$ parzystych ($0, 2, 4, 6, 8$), druga i trzecia dają po $10$ możliwości, a czwarta to jedna z $5$ nieparzystych ($1, 3, 5, 7, 9$). Z reguły mnożenia:

      $$
      5 \cdot 10 \cdot 10 \cdot 5 = 2\,500
      $$
  - question: 'W kawiarni jest $5$ rodzajów herbaty, $4$ rodzaje kawy i $3$ rodzaje ciast. Zamawiasz **jeden** ciepły napój oraz **jedno** ciasto. Ile różnych zestawów (napój + ciasto) możesz skomponować?'
    options:
      - text: '$27$'
        correct: true
      - text: '$60$'
        feedback: 'Wynik $5 \cdot 4 \cdot 3 = 60$ oznaczałby zamówienie herbaty **i** kawy **i** ciasta naraz. Wybierasz tylko jeden napój: herbatę albo kawę.'
      - text: '$12$'
        feedback: 'Dodanie $5 + 4 + 3 = 12$ policzyłoby wybór jednego dowolnego produktu z menu, a nie pary (napój + ciasto).'
      - text: '$23$'
        feedback: 'Najpierw dodaj rozłączne opcje napoju ($5 + 4 = 9$), a dopiero potem pomnóż przez $3$ rodzaje ciasta.'
    explanation: |
      Najpierw stosujemy regułę dodawania dla wyboru jednego ciepłego napoju (herbata albo kawa):

      $$
      5 + 4 = 9
      $$

      Następnie stosujemy regułę mnożenia, aby dobrać jedno z $3$ ciast:

      $$
      9 \cdot 3 = 27
      $$
  - question: 'Ile jest wszystkich liczb **dwucyfrowych parzystych o różnych cyfrach**?'
    options:
      - text: '$41$'
        correct: true
      - text: '$45$'
        feedback: '$45$ to wszystkie liczby dwucyfrowe parzyste (od $10$ do $98$). Wśród nich są jednak cztery liczby o jednakowych cyfrach: $22, 44, 66, 88$.'
      - text: '$40$'
        feedback: 'Sprawdź oba przypadki: gdy na końcu stoi $0$, mamy $9$ liczb ($10, 20, \ldots, 90$), a dla końcówek $2, 4, 6, 8$ jest ich $32$ – łącznie $41$.'
      - text: '$36$'
        feedback: 'Wynik $9 \cdot 4 = 36$ pomija liczby kończące się zerem albo błędnie liczy liczbę wyborów na pierwszym miejscu.'
    explanation: |
      Rozbijamy zliczanie na dwa rozłączne przypadki względem ostatniej cyfry.

      Przypadek I (ostatnia cyfra to $0$):

      $$
      9 \cdot 1 = 9
      $$

      Przypadek II (ostatnia cyfra to $2, 4, 6$ lub $8$):

      $$
      8 \cdot 4 = 32
      $$

      Łączymy oba wyniki regułą dodawania:

      $$
      9 + 32 = 41
      $$

      Kontrolnie: spośród $45$ parzystych liczb dwucyfrowych odrzucamy $22, 44, 66, 88$ i zostaje dokładnie $41$ liczb.
```

## Podsumowanie

- **Reguła mnożenia („i”)** działa wtedy, gdy budujesz wynik z kolejnych etapów – każdy wybór z poprzedniego kroku rozgałęzia się w osobne drzewo możliwości kolejnego kroku.
- **Reguła dodawania („albo”)** działa wtedy, gdy dzielisz wszystkie możliwości na **całkowicie rozłączne** przypadki, z których żaden wynik nie jest liczony dwukrotnie.
- **Metoda pudełek** zastępuje wkuwanie wzorów: rysujesz pozycje, zaczynasz od najostrzejszych warunków i pamiętasz, że liczba wielocyfrowa nie zaczyna się od zera (w przeciwieństwie do kodu PIN).
- Gdy **zero** jednocześnie jest zakazane na początku i dozwolone na końcu (np. liczby parzyste albo podzielne przez $5$ o różnych cyfrach), zawsze rozbijaj zadanie na dwa przypadki: „zero stoi na końcu” oraz „zero nie stoi na końcu”.
- Warto robić szybki **test kontrolny** (np. dodać liczby parzyste i nieparzyste o różnych cyfrach i sprawdzić, czy dadzą komplet wszystkich liczb o różnych cyfrach).
