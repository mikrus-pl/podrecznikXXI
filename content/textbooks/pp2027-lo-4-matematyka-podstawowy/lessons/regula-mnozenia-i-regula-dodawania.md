---
title: "Jak liczyć bez wypisywania wszystkiego? Reguła mnożenia, reguła dodawania i kody PIN"
requirements: ["I.12"]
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

Wyobraź sobie zgubiony telefon albo walizkę z szyfrowym zamkiem na **4 cyfry** (od $0$ do $9$). Ile różnych kodów PIN można ustawić, skoro cyfry mogą się powtarzać, a kod może zaczynać się nawet od zera (jak `0042` albo `0000`)?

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

Teraz zmień sytuację. Chcesz dojechać do szkoły i na przystanku masz do wyboru **3 linie autobusowe** **albo** **2 linie tramwajowe**. Nie wsiadasz jednocześnie do autobusu **i** do tramwaju – wybierasz **jeden** pojazd, który dowiezie Cię na miejsce. Zbiór autobusów i zbiór tramwajów są od siebie całkowicie oddzielne (nie istnieje pojazd będący jednocześnie autobusem i tramwajem). Dlatego liczby możliwości po prostu **dodajesz**: $3 + 2 = 5$ sposobów dojazdu.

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

Najpierw zobacz tę pułapkę na liczbach dwucyfrowych – w tabelce $10 \times 10$ widać je wszystkie naraz.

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

Spróbuj najpierw zobaczyć, **dlaczego naiwne jedno pudełko na końcu zawodzi**. Liczba jest parzysta, gdy jej ostatnia cyfra należy do zbioru $\{0, 2, 4, 6, 8\}$ (5 możliwości). W zadaniach z warunkami zaczynamy wypełniać pudełka od pozycji z najsilniejszym ograniczeniem. Gdy jednak wpiszesz $[5]$ w ostatnie pudełko (jedności) i przejdziesz do pierwszego pudełka (setki), trafiasz na zgrzyt:

- Jeśli na końcu wylądowało **$0$**, to zero jest już wykorzystane. W pierwszym pudełku wciąż możesz użyć **wszystkich $9$ cyfr** od $1$ do $9$.
- Jeśli na końcu wylądowała jedna z cyfr **$2, 4, 6, 8$**, to w pierwszym pudełku nie możesz użyć ani zera, ani tej wybranej cyfry z końca – zostaje więc tylko **$8$ cyfr**!

Liczba możliwości w pierwszym pudełku **zależy od tego, co wpadło do ostatniego pudełka**. Jedno mnożenie nie potrafi jednocześnie wpisać i dziewiątki, i ósemki. Wyjście z pułapki jest genialne w swojej prostocie: **rozbij zbiór szukanych liczb na dwa całkowicie rozłączne przypadki** (reguła dodawania!), a w każdym z nich zastosuj regułę mnożenia.

```steps
title: Liczby 3-cyfrowe parzyste o różnych cyfrach – bezbłędny plan
steps:
  - icon: 1️⃣
    title: 'Przypadek I: ostatnia cyfra to $0$'
    text: 'Do ostatniego pudełka wkładamy wyłącznie zero ($1$ możliwość). Ponieważ zero jest już zajęte, w pierwszym pudełku (setki) mamy pełne $9$ cyfr ($1$–$9$). W środkowym pudełku (dziesiątki) ze wszystkich $10$ cyfr zostały już wykorzystane dwie, więc zostaje $8$ możliwości. Łącznie: $9 \cdot 8 \cdot 1 = 72$ liczby.'
  - icon: 2️⃣
    title: 'Przypadek II: ostatnia cyfra to $2, 4, 6$ albo $8$'
    text: 'Do ostatniego pudełka trafia jedna z $4$ niezerowych cyfr parzystych ($4$ możliwości). Teraz wypełniamy pierwsze pudełko (setki): nie może być zerem i nie może powtarzać cyfry z końca, więc mamy $8$ możliwości. Na koniec środkowe pudełko (dziesiątki): tu zero jest dozwolone, odpadają tylko dwie użyte już cyfry, więc ponownie mamy $8$ możliwości. Łącznie: $8 \cdot 8 \cdot 4 = 256$ liczb.'
  - icon: ➕
    title: 'Łączymy rozłączne przypadki (reguła dodawania)'
    text: 'Żadna liczba nie kończy się jednocześnie zerem i inną cyfrą, więc oba zbiory są całkowicie rozłączne. Dodajemy wyniki: $72 + 256 = 328$ liczb.'
  - icon: ✅
    title: 'Błyskawiczny test kontrolny przez liczby nieparzyste'
    text: 'Policzmy dla kontroli liczby 3-cyfrowe **nieparzyste** o różnych cyfrach. Ostatnia cyfra to jedna z $5$ cyfr ($1, 3, 5, 7, 9$) – nigdy nie jest zerem! Dlatego zawsze w 1. pudełku jest $8$ możliwości, a w 2. pudełku $8$ możliwości: $8 \cdot 8 \cdot 5 = 320$ liczb nieparzystych. Sprawdź sumę: $328 + 320 = 648$ – dokładnie tyle, ile wynosiła liczba wszystkich liczb 3-cyfrowych o różnych cyfrach! (Dlaczego parzystych jest o $8$ więcej niż nieparzystych? Bo $0$ może stać na końcu liczby parzystej i otwiera wtedy $9$ opcji na starcie zamiast $8$.)'
done: Rozbicie względem zera rozwiązuje problem za każdym razem!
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

**Rozwiązanie:** Liczba dzieli się przez $5$, gdy jej cyfrą jedności jest $0$ albo $5$. Cyfra $0$ ponownie pojawia się w warunku na końcu i w zakazie na początku – rozbijamy więc zadanie na dwa rozłączne przypadki:

- **Przypadek I (cyfra jedności to $0$):**
  Ostatnie pudełko: $1$ możliwość ($0$).
  Pierwsze pudełko (setki): $9$ możliwości (dowolna z cyfr $1$–$9$).
  Środkowe pudełko (dziesiątki): $8$ możliwości (pozostałe $8$ cyfr).
  Liczba możliwości: $9 \cdot 8 \cdot 1 = 72$.
- **Przypadek II (cyfra jedności to $5$):**
  Ostatnie pudełko: $1$ możliwość ($5$).
  Pierwsze pudełko (setki): $8$ możliwości (nie wolno wpisać ani $0$, ani już użytej cyfry $5$).
  Środkowe pudełko (dziesiątki): $8$ możliwości (ze wszystkich $10$ cyfr odpadają tylko te dwie z pierwszego i ostatniego pudełka; zero jest tu dozwolone).
  Liczba możliwości: $8 \cdot 8 \cdot 1 = 64$.

Z reguły dodawania (przypadki są rozłączne):

$$
72 + 64 = 136
$$

**Szybkie oszacowanie kontrolne:** Co piąta liczba naturalna ($20\%$) dzieli się przez $5$, a $20\%$ z wszystkich $648$ liczb 3-cyfrowych o różnych cyfrach to ok. $130$. Wynik $136$ (ok. $21\%$) leży tuż obok i słusznie jest minimalnie większy, bo końcówka $0$ zostawia aż $9$ cyfr na początku zamiast $8$.

**Odpowiedź:** Istnieje $136$ takich liczb.

### Przykład 2: Polskie tablice rejestracyjne

**Treść:** W pewnym powiecie tablica rejestracyjna zaczyna się od dwóch stałych liter oznaczających powiat (np. `KR`), a po nich następuje blok $5$ znaków: **cztery cyfry** (od $0$ do $9$, mogą się powtarzać, z zerami włącznie) oraz na samym końcu **jedna litera** wybrana z $20$ dozwolonych liter alfabetu. Ile różnych numerów rejestracyjnych można wydać w tym formacie?

**Rozwiązanie:** Dwie pierwsze litery są narzucone z góry ($1$ możliwość). Pozostałe pięć pól wybieramy kolejno po sobie (spójnik „i” – reguła mnożenia):

```text
[KR] - [ 10 ] [ 10 ] [ 10 ] [ 10 ] [ 20 ]
        cyfra  cyfra  cyfra  cyfra  litera
```

Mnożymy liczby możliwości na kolejnych pozycjach:

$$
10 \cdot 10 \cdot 10 \cdot 10 \cdot 20 = 200\,000
$$

**Odpowiedź:** W tym formacie można wydać $200\,000$ różnych tablic rejestracyjnych.

## Poćwicz samodzielnie

```reveal
title: 'Zadanie 1: Liczby 4-cyfrowe nieparzyste o różnych cyfrach'
prompt: 'Ile istnieje liczb 4-cyfrowych nieparzystych, w których wszystkie cyfry są różne?'
hint: 'Zacznij od ostatniej cyfry (jedności). Czy zero może stać na końcu liczby nieparzystej? Zastanów się, czy w tym zadaniu w ogóle trzeba rozbijać zliczanie na przypadki.'
answer: |
  Cyfrą jedności liczby nieparzystej może być jedna z $5$ cyfr: $1, 3, 5, 7, 9$. Ponieważ zero nigdy nie jest cyfrą nieparzystą, w pierwszym pudełku (tysiące) zawsze odpada zero oraz wybrana cyfra jedności – zostaje więc zawsze $8$ możliwości.

  Wypełniamy pudełka po kolei:
  - ostatnie pudełko (jedności): $5$ możliwości,
  - pierwsze pudełko (tysiące): $8$ możliwości,
  - drugie pudełko (setki): $8$ możliwości (wraca zero, odpadają dwie już użyte cyfry),
  - trzecie pudełko (dziesiątki): $7$ możliwości (odpadają trzy już użyte cyfry).

  Z reguły mnożenia: $8 \cdot 8 \cdot 7 \cdot 5 = 2\,240$. Istnieje $2\,240$ takich liczb.
```

```reveal
title: 'Zadanie 2: Liczby z ograniczonego zestawu cyfr'
prompt: 'Ile istnieje liczb 3-cyfrowych większych od $400$ o różnych cyfrach, zbudowanych wyłącznie z cyfr ze zbioru $\{1, 2, 3, 4, 5, 6\}$?'
hint: 'W tym zbiorze w ogóle nie ma cyfry $0$. Jakie cyfry mogą stać na miejscu setek, aby liczba była większa od $400$?'
answer: |
  Aby liczba 3-cyfrowa zbudowana z cyfr $\{1, 2, 3, 4, 5, 6\}$ była większa od $400$, jej cyfra setek musi wynosić $4$, $5$ albo $6$ (najmniejsza taka liczba to $412 > 400$).
  - Pierwsze pudełko (setki): $3$ możliwości ($4, 5, 6$).
  - Drugie pudełko (dziesiątki): $5$ możliwości (z $6$ cyfr zbioru odpada jedna już użyta).
  - Trzecie pudełko (jedności): $4$ możliwości (odpadają dwie użyte cyfry).

  Z reguły mnożenia: $3 \cdot 5 \cdot 4 = 60$. Można utworzyć $60$ takich liczb.
```

```reveal
title: 'Zadanie 3: Kody do domofonu o różnej długości'
prompt: 'Administrator bloku pozwala ustawić kod do domofonu o długości **3 cyfr** albo **4 cyfr**. W obu wersjach kod nie może zaczynać się od zera, ale pozostałe cyfry mogą się powtarzać. Ile różnych kodów można ustawić?'
hint: 'Kody 3-cyfrowe i 4-cyfrowe tworzą dwa całkowicie rozłączne zbiory. Policz każdy z nich regułą mnożenia, a potem połącz wyniki regułą dodawania.'
answer: |
  - Liczba kodów 3-cyfrowych bez zera na początku: $9 \cdot 10 \cdot 10 = 900$.
  - Liczba kodów 4-cyfrowych bez zera na początku: $9 \cdot 10 \cdot 10 \cdot 10 = 9\,000$.

  Ponieważ żaden kod nie ma jednocześnie 3 i 4 cyfr, stosujemy regułę dodawania:
  $900 + 9\,000 = 9\,900$ możliwych kodów.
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
    explanation: 'Pierwsza cyfra: $5$ możliwości ($0, 2, 4, 6, 8$), druga i trzecia: po $10$ możliwości, czwarta: $5$ możliwości ($1, 3, 5, 7, 9$). Razem $5 \cdot 10 \cdot 10 \cdot 5 = 2\,500$.'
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
    explanation: 'Najpierw stosujemy regułę dodawania dla wyboru jednego napoju ($5 + 4 = 9$), a potem regułę mnożenia dla dobrania ciasta ($9 \cdot 3 = 27$).'
  - question: 'Ile jest wszystkich liczb **dwucyfrowych parzystych o różnych cyfrach**?'
    options:
      - text: '$41$'
        correct: true
      - text: '$45$'
        feedback: '$45$ to wszystkie liczby dwucyfrowe parzyste (od $10$ do $98$). Wśród nich są jednak cztery liczby o jednakowych cyfrach: $22, 44, 66, 88$.'
      - text: '$40$'
        feedback: 'Sprawdź oba przypadki: gdy na końcu stoi $0$, mamy $9$ liczb ($10, 20, \ldots, 90$); gdy na końcu stoi $2, 4, 6$ lub $8$, mamy $8 \cdot 4 = 32$ liczby. Razem $9 + 32 = 41$.'
      - text: '$36$'
        feedback: 'Wynik $9 \cdot 4 = 36$ pomija liczby kończące się zerem albo błędnie liczy liczbę wyborów na pierwszym miejscu.'
    explanation: 'Przypadek I (kończy się na $0$): $9 \cdot 1 = 9$. Przypadek II (kończy się na $2, 4, 6, 8$): $8 \cdot 4 = 32$. Razem $9 + 32 = 41$. Kontrolnie: spośród $45$ parzystych liczb dwucyfrowych odrzucamy $22, 44, 66, 88$, zostaje $41$.'
```

## Podsumowanie

- **Reguła mnożenia („i”)** działa wtedy, gdy budujesz wynik z kolejnych etapów – każdy wybór z poprzedniego kroku rozgałęzia się w osobne drzewo możliwości kolejnego kroku.
- **Reguła dodawania („albo”)** działa wtedy, gdy dzielisz wszystkie możliwości na **całkowicie rozłączne** przypadki, z których żaden wynik nie jest liczony dwukrotnie.
- **Metoda pudełek** zastępuje wkuwanie wzorów: rysujesz pozycje, zaczynasz od najostrzejszych warunków i pamiętasz, że liczba wielocyfrowa nie zaczyna się od zera (w przeciwieństwie do kodu PIN).
- Gdy **zero** jednocześnie jest zakazane na początku i dozwolone na końcu (np. liczby parzyste albo podzielne przez $5$ o różnych cyfrach), zawsze rozbijaj zadanie na dwa przypadki: „zero stoi na końcu” oraz „zero nie stoi na końcu”.
- Warto robić szybki **test kontrolny** (np. dodać liczby parzyste i nieparzyste o różnych cyfrach i sprawdzić, czy dadzą komplet wszystkich liczb o różnych cyfrach).
