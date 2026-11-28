---
title: 'Badanie w klasie: zbieramy i porządkujemy dane'
requirements: ["kl4-6.5.2", "kl4-6.5.1"]
minutes: 90
status: szkic
goals:
  - zaplanujesz i przeprowadzisz proste badanie statystyczne w klasie,
  - uporządkujesz zebrane odpowiedzi w tabeli liczebności, zliczając je piątkami,
  - przedstawisz wyniki na diagramie i sformułujesz uczciwe wnioski z zebranych danych.
keywords: [badanie statystyczne, ankieta, zliczanie danych, tabela liczebności, diagram, wnioski, projekt]
---

## Zamiast zgadywać – zapytajmy wszystkich!

Samorząd szkolny chce zorganizować konkurs na najciekawszą akcję ekologiczną w klasach czwartych, a klasa IVa ma sprawdzić, **jak uczniowie najczęściej docierają rano do szkoły**.

Bartek od razu rzucił: „Prawie wszyscy przyjeżdżają samochodem, bo przed szkołą jest korek!”. Hania nie była tego pewna: „Moi znajomi z osiedla przychodzą pieszo albo jadą hulajnogą”. Kto ma rację?

Zamiast się spierać, najlepiej przeprowadzić krótkie **badanie statystyczne** – czyli zebrać dane od całej klasy, starannie je uporządkować i dopiero wtedy wyciągnąć wnioski!

## Pięć etapów udanego badania w klasie

```steps
title: Jak przeprowadzić własne badanie statystyczne?
steps:
  - icon: ❓
    title: 'Etap 1: Ułóż jasne i uczciwe pytanie'
    text: 'Pytanie musi być krótkie, zrozumiałe i nie może podpowiadać odpowiedzi. Źle: „Prawda, że piłka nożna jest najlepsza?”. Dobrze: „Jaką aktywność wybierasz na Dzień Sportu? Zaznacz jedną odpowiedź z listy”.'
  - icon: 📋
    title: 'Etap 2: Zbierz odpowiedzi od wszystkich'
    text: 'Ustalcie zasady: każda osoba głosuje dokładnie **raz**. Zapiszcie, ile osób wzięło udział w badaniu (np. w klasie IVa obecnych było **25 uczniów**). Anonimowe karteczki sprawdzają się najlepiej, bo nikt nie wstydzi się swojej odpowiedzi.'
  - icon: 🧱
    title: 'Etap 3: Zlicz dane w tabeli liczebności'
    text: 'Czytajcie karteczki po kolei i stawiajcie pionowe kreski przy odpowiedniej kategorii. Piątą kreską przekreślajcie cztery poprzednie w **pęczek po 5**! Na końcu **zawsze sprawdź sumę** – czy suma głosów równa się liczbie zebranych karteczek?'
  - icon: 📊
    title: 'Etap 4: Narysuj diagram lub piktogram'
    text: 'Przenieście liczby z tabeli na czytelny **diagram słupkowy** albo **piktogram z legendą**. Pamiętajcie o tytule, podpisach osi i równej podziałce od zera!'
  - icon: 💬
    title: 'Etap 5: Zapisz wnioski i zaprezentuj wynik'
    text: 'Opiszcie swoimi słowami, co naprawdę pokazują dane: która odpowiedź wygrała, która była najrzadsza, o ile więcej było jednych głosów niż drugich – i pamiętajcie, czego badanie NIE udowadnia.'
done: Zaczynamy ankietę!
```

```callout
kind: wskazowka
title: Dlaczego zliczamy w „płotkach” po 5?
text: 'Długi rząd 14 jednakowych kresek (`||||||||||||||`) łatwo pomylić przy liczeniu. Gdy co piątą kreską przekreślasz cztery poprzednie, dostajesz dwie pełne piątki i cztery kreski luzem (`5 + 5 + 4 = 14`). Liczysz wtedy błyskawicznie i bez błędów!'
```

## Przykład krok po kroku – jak dociera do szkoły klasa IVa?

Klasa IVa zebrała **25 karteczek** z jednym symbolem oznaczającym główny sposób dojścia lub dojazdu do szkoły:
- **P** – pieszo,
- **R** – rower lub hulajnoga,
- **A** – autobus lub tramwaj,
- **S** – samochód.

Oto surowe odpowiedzi spisane prosto z karteczek (25 liter):
> `P, R, A, P, S, P, A, P, R, P, S, A, P, R, P, S, P, A, R, P, P, S, R, A, P`

```scene
model: matematyka/plotki-i-diagram
title: Od karteczek do diagramu
caption: 'Kliknij „następna odpowiedź” – karteczka trafia do tabeli jako kreska, a słupek rośnie. Kliknięcie wiersza tabeli albo słupka dokłada głos bez karteczki: patrz, co pokaże kontrola sumy.'
height: 460
params: { n: 0, plotki: true }
controls:
  - { id: n, label: Przeczytane karteczki, type: slider, min: 0, max: 25, step: 1, value: 0 }
  - { id: plotki, label: Zliczaj płotkami po 5, type: toggle, value: true }
steps:
  - title: 25 karteczek
    text: 'Tak wyglądają surowe dane: 25 liter w przypadkowej kolejności. Na razie trudno powiedzieć, czego jest najwięcej.'
    state: { n: 0, plotki: true, wskaz: '' }
    focus: karteczki
  - title: Pierwsze karteczki
    text: 'Czytamy karteczki po kolei. Każda to **jedna kreska** przy swojej kategorii – i od razu słupek rośnie o jedną kratkę.'
    state: { n: 5, plotki: true, wskaz: '' }
  - title: Piąta kreska – płotek
    text: 'Dziesiąta karteczka to piąte **P**. Piątą kreskę rysujemy na ukos przez cztery poprzednie – powstaje płotek, czyli pęczek po 5.'
    state: { n: 10, plotki: true, wskaz: plotek }
    focus: tabela
  - title: Kreski bez płotków
    text: 'Wszystkie karteczki przeczytane, ale kreski stoją luzem. Policz kreski przy **P** bez pomyłki – nie jest łatwo!'
    state: { n: 25, plotki: false, wskaz: '' }
    focus: tabela
  - title: Z płotkami szybciej
    text: 'Te same kreski w płotkach: przy P są dwie pełne piątki i jedna kreska – $5 + 5 + 1 = 11$. Liczymy błyskawicznie.'
    state: { n: 25, plotki: true, wskaz: '' }
    focus: tabela
  - title: Kontrola sumy
    text: 'Dodajemy liczby z tabeli: $11 + 5 + 5 + 4 = 25$. Tyle samo było karteczek – każda policzona dokładnie raz.'
    state: { n: 25, plotki: true, wskaz: '' }
    focus: suma
  - title: Diagram
    text: 'Słupki pokazują to samo co tabela: najwyższy jest **P** (11), R i A są równe (po 5), najniższy **S** (4).'
    state: { n: 25, plotki: true, wskaz: '' }
    focus: diagram
  - title: Twoja kolej – pomyłka
    text: 'Kliknij dwa razy dowolny wiersz tabeli, jakby ktoś policzył karteczkę podwójnie. Kontrola sumy od razu pokaże, że głosów jest więcej niż karteczek.'
    state: { n: 25, plotki: true, wskaz: '' }
parts:
  - id: karteczki
    name: Surowe odpowiedzi
    text: '25 karteczek klasy IVa: P – pieszo, R – rower lub hulajnoga, A – autobus lub tramwaj, S – samochód. Przeczytane są przekreślone.'
  - id: tabela
    name: Tabela liczebności
    text: 'Każda karteczka to jedna kreska przy swojej kategorii. Kliknij wiersz, żeby dołożyć głos.'
  - id: plotek
    name: Płotek
    text: 'Cztery kreski i piąta na ukos – pęczek po 5. Płotki liczy się piątkami: 5, 10, 15…'
  - id: liczba
    name: Liczba uczniów
    text: 'Kreski zamienione na liczbę – to ją przenosimy na diagram.'
  - id: suma
    name: Kontrola sumy
    text: 'Suma głosów z tabeli ma się równać liczbie karteczek. Jeśli nie – ktoś zniknął albo został policzony dwa razy.'
  - id: diagram
    name: Diagram słupkowy
    text: 'Wysokość słupka = liczba uczniów. Oś zaczyna się od zera, podziałka jest równa.'
  - id: przyciski
    name: Następna odpowiedź
    text: 'Czyta jedną karteczkę. „Od nowa” wraca do surowych danych.'
```

Z samych liter trudno cokolwiek wyczytać! Zliczmy je więc w **tabeli liczebności**:

| Sposób dotarcia do szkoły | Zliczanie (piątkami) | Liczba uczniów |
|---|---|:---:|
| Pieszo (P) | 5 + 5 + 1 | **11** |
| Rower lub hulajnoga (R) | 5 | **5** |
| Autobus lub tramwaj (A) | 5 | **5** |
| Samochód (S) | 4 | **4** |
| **Razem (kontrola sumy)** | | **25** |

Sprawdzamy kontrolę sumy: $11 + 5 + 5 + 4 = \mathbf{25}$. Wszystkie 25 karteczek zostało policzonych – nikt nie zniknął i nikt nie został policzony dwa razy!

Spójrz na wnioski klasy IVa:
1. Najwięcej osób (**11 uczniów**) przychodzi do szkoły **pieszo** – to prawie połowa klasy!
2. Tyle samo uczniów (**po 5 osób**) wybiera rower/hulajnogę co komunikację miejską.
3. Najmniej osób (**4 uczniów**) przyjeżdża samochodem – przeczucie Bartka okazało się błędne! Korki przed szkołą mogą wynikać z tego, że samochody zajmują dużo miejsca na ulicy, a nie z tego, że większość klasy nimi przyjeżdża.
4. Pieszo, rowerem lub hulajnogą (aktywnie!) dociera aż $11 + 5 = \mathbf{16\text{ uczniów}}$.

```callout
kind: uwaga
title: Czego badanie w jednej klasie NIE mówi?
text: 'Ankieta w klasie IVa dokładnie opisuje klasę IVa, ale **nie musi** opisywać całej szkoły! Na przykład uczniowie ze starszych klas mogą mieszkać dalej i częściej jeździć autobusem. Zawsze podawaj, **kogo i ile osób** dotyczyło badanie.'
```

## Pomysły na Wasze badanie w klasie (wybierzcie temat!)

Podzielcie się w grupach po 3–4 osoby, wybierzcie jedno pytanie badawcze (albo wymyślcie własne!) i przeprowadźcie pełne badanie – od ankiety aż po plakat z diagramem i wnioskami:
1. **Jaką grę planszową warto kupić do szkolnej świetlicy?** (np. 4 konkretne tytuły do wyboru).
2. **Ile minut dziennie spędzasz na czytaniu książek w tygodniu szkolnym?** (przedziały: mniej niż 15 min, 15–30 min, więcej niż 30 min).
3. **Jaki owoc najchętniej zabierasz na drugie śniadanie?** (jabłko, banan, gruszka, winogrona, inny).
4. **Która pora roku jest ulubioną porą roku w naszej klasie?** (wiosna, lato, jesień, zima).

## Poćwicz na próbnych danych

```order
title: Kolejność prac w badaniu statystycznym
task: Ułóż etapy badania od pierwszego do ostatniego.
items:
  - Sformułuj jasne pytanie badawcze i listę odpowiedzi.
  - Zbierz po jednej odpowiedzi od każdej badanej osoby.
  - Zlicz odpowiedzi w tabeli liczebności i sprawdź sumę.
  - Przedstaw uporządkowane wyniki na diagramie słupkowym lub piktogramie.
  - Zapisz wnioski wynikające z zebranych danych.
```

```reveal
title: Zadanie 1 – uporządkuj surowe dane
prompt: 'Klasa IVc zapytała 20 osób o ulubiony owoc na drugie śniadanie (T – truskawka, J – jabłko, B – banan, W – winogrona). Oto zebrane karteczki: T, J, B, T, T, W, J, T, B, T, J, T, W, B, T, J, B, T, J, W. Zlicz odpowiedzi, sprawdź sumę i podaj, który owoc wygrał oraz o ile głosów wyprzedził drugie miejsce.'
hint: Policz osobno każde T, J, B i W, wykreślając policzone litery, a na końcu dodaj wszystkie cztery wyniki – musi wyjść 20!
answer: 'Wyniki w tabeli liczebności: **Truskawka (T): 8**, **Jabłko (J): 5**, **Banan (B): 4**, **Winogrona (W): 3**. Kontrola sumy: $8 + 5 + 4 + 3 = 20$ – zgadza się! Wygrała **truskawka** (8 głosów), wyprzedzając drugie w kolejności jabłko (5 głosów) o $8 - 5 = \mathbf{3\text{ głosy}}$.'
```

```reveal
title: Zadanie 2 – znajdź błąd w ankiecie
prompt: 'Maja chciała sprawdzić, jaki przedmiot jest ulubionym przedmiotem w całej szkole. Zapytała 6 kolegów z kółka matematycznego, czy najbardziej lubią matematykę, i ogłosiła: „Prawie cała szkoła najbardziej lubi matematykę!”. Wskaż dwa poważne błędy w tym badaniu.'
hint: Pomyśl o tym, kogo zapytała Maja, ile było tych osób oraz jak zadała pytanie.
answer: 'Błąd 1: **Źle dobrana i za mała grupa** – 6 osób z kółka matematycznego oczywiście lubi matematykę, ale to nie odzwierciedla zdania całej szkoły. Błąd 2: **Sugerujące pytanie** – zamiast zapytać „Jaki jest Twój ulubiony przedmiot?”, Maja zasugerowała odpowiedź („czy najbardziej lubisz matematykę?”).'
```

```reveal
title: Zadanie 3 – brakujące głosy
prompt: 'W klasie jest 24 uczniów, ale 2 osoby były chore w dniu ankiety. W tabeli liczebności zliczono: psy – 9 głosów, koty – 7 głosów, chomiki – 4 głosy, inne – 3 głosy. Dlaczego od razu widać, że w zliczaniu kryje się pomyłka?'
hint: Porównaj liczbę obecnych uczniów z sumą głosów w tabeli.
answer: 'Obecnych było $24 - 2 = \mathbf{22\text{ uczniów}}$. Tymczasem suma w tabeli wynosi $9 + 7 + 4 + 3 = \mathbf{23\text{ głosy}}$! Ktoś oddał dwa głosy albo jedna karteczka została policzona dwukrotnie – trzeba sprawdzić karteczki jeszcze raz.'
```

## Sprawdź się

```quiz
title: Badanie statystyczne w klasie
questions:
  - question: Które z poniższych pytań jest najlepiej sformułowane do uczciwej ankiety klasowej?
    options:
      - text: 'Jaką zupę ze szkolnej stołówki lubisz najbardziej? (wybierz jedną z listy)'
        correct: true
      - text: 'Prawda, że pomidorowa jest o wiele lepsza od ogórkowej?'
        feedback: To pytanie sugeruje odpowiedź – nie jest uczciwe.
      - text: 'Kto nie lubi zup, niech podniesie rękę, a reszta powie, co lubi.'
        feedback: Takie pytanie miesza kilka spraw naraz i trudno je potem policzyć.
      - text: 'Ile kroków przeszła każda osoba dokładnie dwa lata temu?'
        feedback: Nikt nie pamięta takich szczegółów – odpowiedzi byłyby zgadywane.
  - question: Po co na końcu tabeli liczebności robimy „kontrolę sumy”?
    options:
      - text: Żeby sprawdzić, czy wszystkie odpowiedzi zostały policzone dokładnie raz.
        correct: true
      - text: Żeby zwiększyć wynik ulubionej kategorii.
      - text: Żeby wybrać najładniejszy kolor słupków na diagramie.
      - text: Kontrola sumy nie jest potrzebna.
  - question: W ankiecie klasy IVa (25 uczniów) pieszo chodzi 11 osób, rowerem 5, autobusem 5, a samochodem 4. Jaką część klasy stanowią uczniowie dojeżdżający autobusem?
    options:
      - text: '5/25, czyli dokładnie 1/5 klasy'
        correct: true
      - text: '5/11 klasy'
        feedback: Mianownikiem musi być liczba wszystkich badanych osób (25), a nie głosów zwycięzcy.
      - text: '1/4 klasy'
        feedback: Ćwiartka z 25 to więcej niż 6 osób, a autobusem jedzie 5 osób.
      - text: '5/20 klasy'
    explanation: '5 osób z 25 badanych to $\frac{5}{25} = \frac{1}{5}$ klasy.'
  - question: Co jest najważniejsze przy tworzeniu piktogramu z wyników klasowej ankiety?
    options:
      - text: Dobranie wyraźnej legendy (np. 1 ikona = 2 osoby) i jednakowych symboli.
        correct: true
      - text: Narysowanie jak najbardziej skomplikowanych obrazków różnej wielkości.
        feedback: Obrazki różnej wielkości zniekształcają porównanie – wszystkie symbole muszą być jednakowe!
      - text: Pominięcie kategorii, które dostały mało głosów.
        feedback: W uczciwym badaniu pokazujemy wszystkie zebrane odpowiedzi.
      - text: Ukrycie liczby zapytanych osób.
  - question: Zaznacz wszystkie cechy dobrego badania statystycznego.
    multiple: true
    options:
      - text: Każda badana osoba odpowiada dokładnie raz.
        correct: true
      - text: Wyniki są uporządkowane w tabeli liczebności z kontrolą sumy.
        correct: true
      - text: Wnioski opierają się na liczbach, a nie na przeczuciach.
        correct: true
      - text: Wyniki z jednej klasy można bez sprawdzania uznać za zdanie całego miasta.
        feedback: Wnioski dotyczą wyłącznie tej grupy, którą zbadaliśmy!
```

## Podsumowanie

- Badanie statystyczne składa się z pięciu kroków: **pytanie → zbieranie danych → tabela liczebności z kontrolą sumy → diagram → uczciwe wnioski**.
- Dobre pytanie ankietowe jest krótkie, jasne i nikomu nie podpowiada odpowiedzi.
- Zliczanie w **pęczkach po 5** i **kontrola sumy** chronią przed zgubieniem lub podwójnym policzeniem głosu.
- Uczciwe wnioski wynikają wprost z zebranych danych i zawsze mówią, **kogo i ile osób** dotyczyło badanie.
