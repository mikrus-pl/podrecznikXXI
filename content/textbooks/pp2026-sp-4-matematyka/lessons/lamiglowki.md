---
title: 'Łamigłówki i gry liczbowe na wakacje'
requirements: ["kl4-6.1.8", "kl4-6.6.3.b", "kl4-6.6.3.c"]
minutes: 45
status: szkic
goals:
  - odkryjesz matematyczną sztuczkę „zgadywania liczby” i zrozumiesz, dlaczego działa zawsze,
  - rozwiążesz kwadraty magiczne, zagadki zapałkowe i klasyczne łamigłówki logiczne,
  - poznasz strategię wygrywającą w wakacyjnej grze liczbowej „Kto powie 21”.
keywords: [łamigłówki, gry liczbowe, kwadrat magiczny, sztuczka matematyczna, strategia wygrywająca, zagadki logiczne]
---

## Matematyka bez zeszytu i ocen!

Koniec roku szkolnego tuż-tuż! Zanim zamkniesz podręcznik na wakacje, odkryj, że matematyka to nie tylko słupki i linijka – to także **sztuczki magiczne, szyfry, zapałkowe zagadki i gry, w których można wygrać za każdym razem**, jeśli tylko odkryje się ukryty wzór. Wszystkie zabawy z tej lekcji możesz zabrać ze sobą do pociągu, na plażę albo na ognisko!

## Sztuczka magiczna: „Zgaduję Twój wynik!”

Zrób teraz ten mały eksperyment w myślach (nie zdradzaj nikomu swojej liczby!). Odsłaniaj kolejne kroki po kolei.

```steps
title: Czytanie w myślach – krok po kroku
steps:
  - icon: 🎩
    text: 'Pomyśl dowolną liczbę naturalną (na przykład między $1$ a $20$). Nie mów jej nikomu!'
  - icon: ➕
    text: 'Dodaj do niej **$3$**.'
  - icon: ✖️
    text: 'Otrzymany wynik **pomnóż przez $2$**.'
  - icon: ➖
    text: 'Od nowego wyniku **odejmij $4$**.'
  - icon: ➗
    text: 'To, co wyszło, **podziel przez $2$**.'
  - icon: ✨
    text: 'Na sam koniec **odejmij liczbę, o której pomyślano na samym początku**.'
  - title: Abrakadabra!
    text: 'Twój ostateczny wynik to dokładnie **$1$**! Zgadza się? Sprawdź z inną liczbą początkową – znowu wyjdzie $1$!'
done: Jak to możliwe?!
```

Żadnych czarów! Zobacz, jak działa ten trik, wyobrażając sobie, że Twoja tajna liczba to **zamknięty woreczek z kulkami**:

1. Start: `1 woreczek`
2. Dodaj $3$: `1 woreczek + 3 kulki`
3. Pomnóż przez $2$ (podwój wszystko!): `2 woreczki + 6 kulek`
4. Odejmij $4$: `2 woreczki + 2 kulki`
5. Podziel na pół (przez $2$): `1 woreczek + 1 kulka`
6. Zabierz początkowy woreczek: zostaje zawsze dokładnie **`1 kulka`**!

Nieważne, czy w woreczku było $5$ kulek, $17$ kulek, czy milion – w ostatnim kroku woreczek znika i zostaje sama jedynka! Możesz teraz zadziwić tą sztuczką rodzinę i znajomych na wakacjach.

## Kwadrat magiczny – równowaga w każdym kierunku

W **kwadracie magicznym** $3 \times 3$ wpisujemy liczby od $1$ do $9$ (każdą dokładnie raz) tak, aby **suma w każdym wierszu, w każdej kolumnie i na obu przekątnych była identyczna** – dla liczb $1$–$9$ ta magiczna suma to zawsze **$15$**!

```scene
model: matematyka/kwadrat-magiczny
title: Kwadrat magiczny 3 × 3
caption: Przy każdym wierszu, kolumnie i przekątnej stoi jej suma – zielona, gdy to 15. Kliknij dwa pola, żeby zamienić liczby miejscami, albo pole i liczbę pod kwadratem, żeby ją wpisać.
height: 440
params: { uklad: wzor, pokaz: '' }
controls:
  - id: uklad
    label: Kwadrat
    type: choice
    options: [{ value: wzor, label: gotowy }, { value: pomieszany, label: zepsuty }, { value: zadanie, label: 'łamigłówka 1' }]
  - id: pokaz
    label: Podpowiedź
    type: choice
    options: [{ value: '', label: brak }, { value: '45', label: 'dlaczego 15' }, { value: srodek, label: środek }, { value: pary, label: pary }]
steps:
  - title: Osiem sum
    text: 'Kwadrat ma **3 wiersze**, **3 kolumny** i **2 przekątne** – razem 8 linii. Przy każdej stoi jej suma. Tu wszystkie są równe **15**.'
    state: { uklad: wzor, pokaz: '' }
  - title: Dlaczego akurat 15?
    text: 'Liczby od 1 do 9 dają razem $1 + 2 + \ldots + 9 = 45$. Trzy wiersze zawierają wszystkie liczby, a mają mieć równe sumy – więc każdy wiersz to $45 : 3 = 15$.'
    state: { uklad: wzor, pokaz: '45' }
  - title: Środek pracuje najwięcej
    text: 'Pole w środku należy aż do **czterech** linii: środkowego wiersza, środkowej kolumny i obu przekątnych. Stoi tam **5** – liczba dokładnie w połowie między 1 a 9.'
    state: { uklad: wzor, pokaz: srodek }
  - title: Pary naprzeciw siebie
    text: 'Liczby leżące naprzeciw siebie przez środek tworzą pary: $8 + 2$, $1 + 9$, $6 + 4$, $3 + 7$ – każda daje **10**. Każda linia przez środek to więc $10 + 5 = 15$.'
    state: { uklad: wzor, pokaz: pary }
  - title: Zepsuty kwadrat
    text: 'Ktoś zamienił miejscami dwie liczby. Dwa wiersze mają złe sumy (23 i 7). Znajdź te dwie liczby i **zamień je z powrotem** – kliknij jedną, potem drugą.'
    state: { uklad: pomieszany, pokaz: '' }
  - title: Twoja kolej – łamigłówka 1
    text: 'To kwadrat z łamigłówki poniżej. Kliknij pole **A**, **B** albo **C** i wybierz liczbę. Sumy z „?” zamienią się w liczby – szukaj, aż wszystkie będą zielone.'
    state: { uklad: zadanie, pokaz: '' }
parts:
  - id: kwadrat
    name: Pola kwadratu
    text: 'Dziewięć pól, w każdym jedna z liczb od 1 do 9 – każda dokładnie raz. Kliknij dwa pola, żeby zamienić je miejscami.'
  - id: srodek
    name: Środek
    text: 'Leży na czterech liniach naraz. W kwadracie z liczb 1–9 zawsze stoi tu **5**.'
  - id: sumy-wierszy
    name: Sumy wierszy
    text: 'Suma każdego wiersza. Zielona = 15, w innym kolorze = coś jest nie tak.'
  - id: sumy-kolumn
    name: Sumy kolumn
    text: 'Suma każdej kolumny – też ma być 15.'
  - id: przekatne
    name: Sumy przekątnych
    text: 'Strzałka ↘ to przekątna od lewego górnego rogu, ↙ – od prawego górnego rogu.'
  - id: cyfry
    name: Liczby do wpisania
    text: 'Zaznacz pole, potem kliknij liczbę – trafi do pola. Liczba wpisana dwa razy świeci na różowo.'
  - id: stan
    name: Kontrola
    text: 'Ile linii z ośmiu ma już sumę 15.'
```

Sprawdź gotowy przykład:

| 8 | 1 | 6 |
|---|---|---|
| 3 | 5 | 7 |
| 4 | 9 | 2 |

Policz w myślach: $8 + 1 + 6 = 15$, $3 + 5 + 7 = 15$, $4 + 9 + 2 = 15$, a po przekątnych $8 + 5 + 2 = 15$ oraz $6 + 5 + 4 = 15$! Zauważ, że w samym środku zawsze siedzi **piątka**, bo leży dokładnie w połowie między $1$ a $9$.

```reveal
title: Łamigłówka 1 – napraw kwadrat magiczny!
prompt: 'W poniższym kwadracie magicznym (suma w każdym wierszu, kolumnie i po przekątnej wynosi 15) wiatr wywiał trzy liczby oznaczone literami A, B i C. Górny wiersz: 2, A, 6. Środkowy wiersz: 9, 5, B. Dolny wiersz: C, 3, 8. Jakie liczby kryją się pod A, B i C?'
hint: W każdym wierszu i kolumnie brakuje tylko jednej liczby – odejmij dwie znane liczby od 15!
steps:
  - label: 'Górny wiersz – szukamy liczby $A$'
    eq: '2 + A + 6 = 15'
    op: 'Dodajemy dwie znane liczby: $2 + 6$'
    why: 'Znamy już sumę $8$, więc łatwo sprawdzimy, ile brakuje do $15$.'
  - eq: '8 + A = 15'
    op: 'Odejmujemy $8$ od $15$'
    why: 'Szukamy liczby, która dodana do $8$ daje magiczną sumę $15$.'
  - eq: 'A = 7'
  - label: 'Środkowy wiersz – szukamy liczby $B$'
    eq: '9 + 5 + B = 15'
    op: 'Dodajemy $9 + 5$'
    why: 'Łączymy znane liczby w tym wierszu.'
  - eq: '14 + B = 15'
    op: 'Odejmujemy $14$ od $15$'
    why: 'Do $15$ brakuje dokładnie jedynki.'
  - eq: 'B = 1'
  - label: 'Dolny wiersz – szukamy liczby $C$'
    eq: 'C + 3 + 8 = 15'
    op: 'Dodajemy $3 + 8$'
    why: 'Sumujemy dwie znane liczby w dolnym wierszu.'
  - eq: 'C + 11 = 15'
    op: 'Odejmujemy $11$ od $15$'
    why: 'Wyznaczamy brakującą liczbę w tym wierszu.'
  - eq: 'C = 4'
    note: 'Sprawdzenie po przekątnych: $2 + 5 + 8 = 15$ oraz $6 + 5 + 4 = 15$. Wszystkie cyfry od $1$ do $9$ wystąpiły dokładnie raz!'
result: 'Szukane liczby to **$A = 7$**, **$B = 1$** oraz **$C = 4$**.'
```

## Gra na plażę i do pociągu: „Kto powie 21, ten wygrywa!”

Do tej gry nie potrzebujesz planszy, kostki ani nawet kartki – wystarczą dwie osoby!

**Zasady gry:**
- Zaczynacie od zera.
- Na zmianę dodajecie **$1$ albo $2$** i mówicie głośno nową liczbę. (Na przykład pierwsza osoba mówi „$2$”, druga może powiedzieć „$3$” albo „$4$”.)
- **Wygrywa ten, kto powie dokładnie $21$!**

```scene
model: matematyka/gra-21
title: Kto powie 21, ten wygrywa
caption: Pionek stoi na ostatnio powiedzianej liczbie. Dodaj 1 albo 2 przyciskiem – przeciwnik odpowie sam. Wyłącz przeciwnika, żeby zagrać we dwoje.
height: 440
params: { przeciwnik: true, zaczyna: przeciwnik, przystanki: false, odkonca: 0, ruchy: '' }
controls:
  - { id: przeciwnik, label: Gra z przeciwnikiem, type: toggle, value: true }
  - id: zaczyna
    label: Zaczyna
    type: choice
    options: [{ value: przeciwnik, label: przeciwnik }, { value: ty, label: Ty }]
  - { id: przystanki, label: Pokaż magiczne przystanki, type: toggle, value: false }
steps:
  - title: Tor do 21
    text: 'Zaczynamy od **0**. Na zmianę dodajecie **1 albo 2**. Spróbuj kilku ruchów – przeciwnik odpowie sam.'
    state: { odkonca: 0, przystanki: false, zaczyna: przeciwnik, ruchy: '' }
  - title: Myślimy od końca
    text: 'Cel to powiedzieć **21**. Zamiast zaczynać od zera, zacznijmy od mety i cofajmy się.'
    state: { odkonca: 1, przystanki: false, ruchy: '' }
  - title: Przystanek 18
    text: 'Jeśli powiesz **18**, przeciwnik powie 19 albo 20 (przerywane strzałki). Ty wtedy dodasz 2 albo 1 i powiesz **21** (ciągłe strzałki).'
    state: { odkonca: 2, przystanki: false, ruchy: '' }
  - title: Przystanek 15
    text: 'Żeby na pewno powiedzieć 18, wcześniej musisz powiedzieć **15** – z tego samego powodu. Każdy przystanek leży o **3** niżej.'
    state: { odkonca: 3, przystanki: false, ruchy: '' }
  - title: Aż do 3
    text: 'Cofając się dalej, dostajemy **3, 6, 9, 12, 15, 18, 21** – wielokrotności trójki. To magiczne przystanki.'
    state: { odkonca: 7, przystanki: false, ruchy: '' }
  - title: Przeciwnik powiedział 13
    text: 'Przeciwnik właśnie powiedział **13**. Na który przystanek możesz wskoczyć? Kliknij właściwy przycisk.'
    state: { odkonca: 0, przystanki: true, zaczyna: przeciwnik, ruchy: '1,2,1,2,2,1,1,2,1' }
  - title: Plan mistrza
    text: 'Oddaj pierwszy ruch przeciwnikowi. Gdy doda 1 – dodaj 2, gdy doda 2 – dodaj 1. Zagraj całą partię i wygraj!'
    state: { odkonca: 0, przystanki: true, zaczyna: przeciwnik, ruchy: '' }
  - title: A gdy zaczynasz Ty?
    text: 'Przeciwnik też zna plan. Gdy zaczynasz z zera, to on trafia na 3, 6, 9… Spróbuj – i zobacz, kto mówi 21.'
    state: { odkonca: 0, przystanki: true, zaczyna: ty, ruchy: '' }
parts:
  - id: tor
    name: Tor liczb
    text: 'Liczby od 0 do 21. Niebieskie liczby mówisz Ty, fioletowe – przeciwnik. Bez przeciwnika: gracz 1 i gracz 2.'
  - id: pionek
    name: Pionek
    text: 'Stoi na liczbie, którą powiedziano ostatnio.'
  - id: przystanki
    name: Magiczne przystanki
    text: 'Wielokrotności trójki: 3, 6, 9, 12, 15, 18, 21. Kto na nich staje, ten wygrywa.'
  - id: ruch
    name: Twój ruch
    text: 'Dodaj 1 albo 2. „Nowa gra” wraca na 0.'
  - id: stan
    name: Czyja kolej
    text: 'Kto teraz mówi i jaki był ostatni ruch.'
```

```callout
kind: ciekawostka
title: Sekret wygrywającej strategii
text: |
  Jak wygrać za każdym razem? Pomyśl **od końca**!  
  Aby na pewno powiedzieć **$21$**, musisz wcześniej powiedzieć **$18$** – wtedy, cokolwiek zrobi przeciwnik ($19$ albo $20$), Ty w kolejnym ruchu dojdziesz prosto do $21$!  
  A żeby na pewno powiedzieć $18$, musisz wcześniej powiedzieć **$15$**, wcześniej **$12$**, **$9$**, **$6$** i **$3$**!  
  **Plan mistrza:** oddaj pierwszy ruch przeciwnikowi. Jeśli przeciwnik doda $1$, dodaj $2$. Jeśli przeciwnik doda $2$, dodaj $1$. W każdej parze ruchów zawsze rośniecie o $3$, więc trafiasz na $3, 6, 9, 12, 15, 18$ i triumfalnie mówisz **$21$**!
```

## Zapałki, ślimak i szyfry – trzy wakacyjne zagadki

```reveal
title: Łamigłówka 2 – jedno przełożenie zapałki
prompt: 'Z zapałek ułożono nieprawdziwe rzymskie równanie: VI + I = V. Przełóż dokładnie JEDNĄ zapałkę w inne miejsce tak, aby równanie stało się prawdziwe!'
hint: Zobacz, gdzie po lewej stronie jest za dużo o 1, a po prawej za mało o 1!
answer: |
  Zabieramy zapałkę **I** z liczby **VI** (zostaje **V**) i dokładamy ją za **V** po prawej stronie (powstaje **VI**).  
  Otrzymujemy prawdziwe równanie: **V + I = VI** ($5 + 1 = 6$)!
```

```reveal
title: Łamigłówka 3 – ślimak na murze
prompt: 'Ambitny ślimak wspina się na ogrodowy mur o wysokości 10 m. W ciągu dnia wchodzi 3 m w górę, ale w nocy podczas snu zsuwa się 2 m w dół. Jeśli wyruszył w poniedziałek rano, którego dnia dotrze na sam szczyt muru?'
hint: Nie odpowiadaj od razu „dziesiątego”! Policz wysokość ślimaka pod koniec siódmej nocy i zobacz, co wydarzy się ósmego dnia rano!
steps:
  - label: 'Krok 1 – Zysk w jedną pełną dobę (dzień i noc)'
    eq: '3\text{ m} - 2\text{ m} = 1\text{ m}'
    op: 'Sprawdzamy wysokość ślimaka po $7$ pełnych dobach'
    why: 'Nie liczymy od razu do $10$ dób, bo ostatniego dnia ślimak dotrze na szczyt jeszcze przed nocą!'
  - label: 'Krok 2 – Wysokość rano ósmego dnia'
    eq: '7 \cdot 1\text{ m} = 7\text{ m}'
    op: 'Dodajemy $3\text{ m}$, które ślimak pokona w ciągu 8. dnia'
    why: 'Rano ósmego dnia ślimak wspina się w górę o $3\text{ m}$.'
  - label: 'Krok 3 – Wejście na szczyt ósmego dnia'
    eq: '7\text{ m} + 3\text{ m} = 10\text{ m}'
    note: 'Ślimak osiąga szczyt muru i w nocy nie musi się już zsuwać!'
result: 'Ślimak dotrze na sam szczyt **8. dnia** (w następny poniedziałek).'
```

## Wakacyjny turniej łamigłówek

```quiz
title: Pięć szybkich zagadek dla bystrego umysłu
questions:
  - question: 'Odkryj ukrytą zasadę i wskaż kolejną liczbę w ciągu: $2, 5, 11, 23, 47, \ldots$'
    options:
      - text: '$95$'
        correct: true
      - text: '$71$'
        feedback: 'Sprawdź, jak z jednej liczby powstaje następna: $2 \cdot 2 + 1 = 5$, $5 \cdot 2 + 1 = 11$, $11 \cdot 2 + 1 = 23$!'
      - text: '$94$'
        feedback: 'Prawie! Pomnożono przez $2$, ale zapomniano dodać $1$.'
      - text: '$60$'
    explanation: |
      Każdą kolejną liczbę dostajemy, mnożąc poprzednią przez $2$ i dodając $1$. Dla liczby $47$ liczymy:

      $$
      47 \cdot 2 = 94
      $$

      $$
      94 + 1 = 95
      $$
  - question: 'Gracie w „Kto powie 21” (dodajecie 1 lub 2). Twój przeciwnik powiedział właśnie $13$. Jaką liczbę warto powiedzieć, aby przejąć zwycięską strategię?'
    options:
      - text: '$15$'
        correct: true
      - text: '$14$'
        feedback: Jeśli powiesz $14$, przeciwnik będzie mógł powiedzieć $15$ i sam przejmie wygrywającą ścieżkę!
      - text: '$16$'
        feedback: Można dodać maksymalnie $2$, więc z $13$ nie dojdziesz od razu do $16$.
      - text: 'To nie ma znaczenia.'
    explanation: 'Magiczne liczby prowadzące do $21$ to wielokrotności trójki: $3, 6, 9, 12, \mathbf{15}, 18, 21$. Z $13$ dodajemy $2$ i lądujemy dokładnie na $15$!'
  - question: 'Na płocie siedzi 5 wróbli. Dwa z nich postanowiły odlecieć. Ile wróbli zostało na płocie?'
    options:
      - text: '$5$ wróbli – postanowienie to jeszcze nie odlot!'
        correct: true
      - text: '$3$ wróble'
        feedback: 'Przeczytaj jeszcze raz bardzo uważnie: czy wróble już odleciały, czy dopiero „postanowiły” odlecieć?'
      - text: '$2$ wróble'
      - text: '$0$ wróbli'
    explanation: 'Klasyczna zagadka na uważne czytanie! „Postanowić coś zrobić” nie oznacza jeszcze „zrobić to” – na płocie nadal siedzą wszystkie $5$ wróbli.'
  - question: 'W magicznym kwadracie $3 \times 3$ o sumie równej $30$ (każdą liczbę z klasycznego kwadratu podwojono!) jaka liczba stoi w samym środku?'
    options:
      - text: '$10$'
        correct: true
      - text: '$5$'
        feedback: Skoro wszystkie liczby podwojono (z $15$ zrobiło się $30$), podwoiła się również środkowa piątka!
      - text: '$15$'
      - text: '$3$'
    explanation: 'W kwadracie o sumie $15$ w środku stoi $5$. Po podwojeniu wszystkich liczb suma wynosi $30$, a w środku stoi $2 \cdot 5 = 10$.'
  - question: 'Dwie osoby zjadły razem 12 pierogów, przy czym jedna zjadła o 2 pierogi więcej niż druga. Ile pierogów zjadła osoba, która zjadła więcej?'
    options:
      - text: '$7$ pierogów'
        correct: true
      - text: '$8$ pierogów'
        feedback: 'Gdyby jedna zjadła $8$, to druga zjadłaby $4$, a różnica wynosiłaby $4$, a nie $2$!'
      - text: '$6$ pierogów'
      - text: '$10$ pierogów'
    explanation: |
      Odłóżmy na bok $2$ dodatkowe pierogi, a resztę podzielmy po równo między obie osoby:

      $$
      12 - 2 = 10
      $$

      $$
      10 : 2 = 5
      $$

      Teraz dokładamy odłożone $2$ pierogi osobie, która zjadła więcej:

      $$
      5 + 2 = 7
      $$

      Sprawdzenie: $7 + 5 = 12$ oraz $7 - 5 = 2$.
```

## Ułóż strategię od końca!

```order
title: Magiczne przystanki w grze „Kto powie 21”
task: Ułóż wygrywające liczby (wielokrotności trójki) w kolejności, w jakiej pojawią się w trakcie partii – od początku gry do zwycięstwa!
items:
  - '$3$'
  - '$6$'
  - '$9$'
  - '$12$'
  - '$15$'
  - '$18$'
  - '$21$'
```

## Podsumowanie

- Matematyczne „sztuczki magiczne” to po prostu sprytne przekształcenia – gdy wyobrazisz sobie tajną liczbę jako woreczek z kulkami, łatwo zobaczysz, dlaczego wynik jest zawsze taki sam!
- W grach logicznych (takich jak „Kto powie 21”) najlepszym sposobem na odkrycie zwycięskiej strategii jest **myślenie od końca**.
- Kwadraty magiczne, ciągi liczbowe i zagadki na uważne czytanie świetnie ćwiczą bystrość umysłu – zupełnie bez ocen i szkolnego stresu.
- Wspaniałych, ciekawych i pełnych przygód wakacji – do zobaczenia w klasie V!
