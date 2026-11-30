---
title: 'Sprawdzian: figury na płaszczyźnie'
requirements: ["kl4-6.4.1", "kl4-6.4.2", "kl4-6.4.3", "kl4-6.4.5", "kl4-6.4.6", "kl4-6.4.11", "kl4-6.4.15"]
minutes: 45
status: szkic
goals:
  - sprawdzisz samodzielnie wszystkie umiejętności z rozdziału „Figury na płaszczyźnie”,
  - rozwiążesz test wyboru i trzy zadania otwarte z pełnym zapisem obliczeń,
  - odkryjesz, które tematy opanowane są na piątkę, a do których warto jeszcze na chwilę wrócić.
keywords: [sprawdzian, figury na płaszczyźnie, proste, kąty, wielokąty, prostokąt, kwadrat, obwód, koło, okrąg]
---

## Jak korzystać ze sprawdzianu

Ten próbny sprawdzian pomoże spokojnie przygotować się do szkolnej klasówki z całego rozdziału **Figury na płaszczyźnie**.

- Przygotuj czystą kartkę w kratkę, ołówek, linijkę, ekierkę i cyrkiel – do niektórych zadań pomocny będzie odręczny rysunek pomocniczy.
- Zaplanuj około **35–40 minut** spokojnej pracy bez podglądania notatek.
- Najpierw rozwiąż wszystkie 8 pytań testowych oraz 3 zadania otwarte na kartce, a dopiero na końcu odsłoń wzorcowe rozwiązania i sprawdź krok po kroku swoje rachunki.
- Pamiętaj: każda wyłapana tu pomyłka to świetna wiadomość – oznacza, że na prawdziwym sprawdzianie już się na nią nie nabierzesz!

## Część I – test wyboru

Wybierz poprawną odpowiedź (zwróć uwagę, że w ostatnim pytaniu należy zaznaczyć więcej niż jedną odpowiedź).

```quiz
title: Sprawdzian z figur na płaszczyźnie – test (8 pytań)
questions:
  - question: Na prostej zaznaczono punkty $A$ i $B$. Które zdanie jest prawdziwe?
    options:
      - text: Odcinek $AB$ ma dwa końce i można zmierzyć jego długość.
        correct: true
      - text: Prosta $AB$ kończy się w punktach $A$ i $B$.
        feedback: Prosta nie ma końców – przechodzi przez punkty $A$ i $B$ i ciągnie się dalej w obie strony bez końca.
      - text: Półprosta o początku $A$ kończy się w punkcie $B$.
        feedback: Półprosta ma tylko początek i nie ma drugiego końca.
      - text: Długość prostej $AB$ jest dwa razy większa od długości odcinka $AB$.
        feedback: Prosta jest nieskończona – nie można zmierzyć jej długości.
  - question: Na kartce w kratkę boki prostokąta $ABCD$ biegną wzdłuż linii kratki. Boki $AB$ i $CD$ są poziome, a boki $BC$ i $AD$ pionowe. Który zapis jest poprawny?
    options:
      - text: '$AB \parallel CD$ oraz $AB \perp BC$'
        correct: true
      - text: '$AB \perp CD$ oraz $AB \parallel BC$'
        feedback: Boki przeciwległe ($AB$ i $CD$) są równoległe ($\parallel$), a sąsiednie ($AB$ i $BC$) są prostopadłe ($\perp$).
      - text: '$AD \perp BC$ oraz $AB \parallel BC$'
      - text: '$AB \parallel BC$ oraz $CD \parallel AD$'
    explanation: Boki przeciwległe prostokąta są równoległe ($\parallel$), a sąsiednie tworzą kąt prosty, więc są prostopadłe ($\perp$).
  - question: Który kąt jest większy od kąta prostego, ale mniejszy od kąta półpełnego?
    options:
      - text: Kąt rozwarty
        correct: true
      - text: Kąt ostry
        feedback: Kąt ostry jest mniejszy od kąta prostego.
      - text: Kąt wklęsły
        feedback: Kąt wklęsły jest większy od kąta półpełnego.
      - text: Kąt pełny
        feedback: Kąt pełny to cały obrót – jest największy ze wszystkich.
  - question: Ile wierzchołków i ile boków ma sześciokąt?
    options:
      - text: 6 wierzchołków i 6 boków
        correct: true
      - text: 6 wierzchołków i 5 boków
        feedback: W każdym wielokącie liczba wierzchołków jest taka sama jak liczba boków.
      - text: 6 wierzchołków i 3 boki
      - text: 7 wierzchołków i 6 boków
  - question: Która cecha odróżnia kwadrat od podłużnego prostokąta o bokach 8 cm i 3 cm?
    options:
      - text: Przekątne kwadratu przecinają się pod kątem prostym.
        correct: true
      - text: Kwadrat ma cztery kąty proste.
        feedback: Podłużny prostokąt również ma cztery kąty proste!
      - text: Przekątne kwadratu mają jednakową długość.
        feedback: W każdym prostokącie przekątne mają równą długość.
      - text: Boki przeciwległe kwadratu są równoległe.
        feedback: To zachodzi w każdym prostokącie.
  - question: Jaki jest obwód prostokąta o bokach 3 dm i 15 cm?
    options:
      - text: '90 cm'
        correct: true
      - text: '36 cm'
        feedback: Najpierw zamień $3\text{ dm}$ na centymetry ($3\text{ dm} = 30\text{ cm}$)!
      - text: '45 cm'
        feedback: 45 cm to tylko połowa obwodu (jeden dłuższy i jeden krótszy bok).
      - text: '75 cm'
    explanation: |
      Najpierw zamieniamy decymetry na centymetry:

      $$
      3\text{ dm} = 30\text{ cm}
      $$

      Dodajemy długości dwóch sąsiednich boków prostokąta:

      $$
      30\text{ cm} + 15\text{ cm} = 45\text{ cm}
      $$

      Mnożymy połowę obwodu przez $2$:

      $$
      2 \cdot 45\text{ cm} = 90\text{ cm}
      $$
  - question: Koło i okrąg mają środek $S$ i promień 4 cm. Punkt $P$ leży w odległości 3 cm od punktu $S$, a punkt $R$ w odległości 4 cm od punktu $S$. Które zdanie jest prawdziwe?
    options:
      - text: Punkt $P$ należy tylko do koła, a punkt $R$ należy i do okręgu, i do koła.
        correct: true
      - text: Oba punkty należą do okręgu.
        feedback: Punkt $P$ leży bliżej środka niż 4 cm, więc znajduje się w środku koła, a nie na brzegu.
      - text: Żaden z tych punktów nie należy do koła.
      - text: Punkt $R$ należy do okręgu, ale nie należy do koła.
        feedback: Brzeg jest częścią koła – każdy punkt okręgu należy też do koła.
  - question: Zaznacz wszystkie zdania prawdziwe o okręgu o średnicy 10 cm.
    multiple: true
    options:
      - text: Aby narysować ten okrąg, rozstawiamy nóżki cyrkla na 5 cm.
        correct: true
      - text: Najdłuższa cięciwa tego okręgu ma długość 10 cm.
        correct: true
      - text: Cięciwa tego okręgu może mieć długość 12 cm.
        feedback: Żadna cięciwa nie może być dłuższa od średnicy (10 cm).
      - text: Każdy promień tego okręgu ma długość 5 cm.
        correct: true
```

## Część II – zadania otwarte

Zapisz pełne obliczenia na kartce, a potem porównaj swój tok rozumowania z rozwiązaniem wzorcowym.

```reveal
title: Zadanie otwarte 1 – obszywanie serwetki (3 punkty)
prompt: Bartek obszywa kolorową tasiemką brzegi prostokątnej serwetki o wymiarach 3 dm 5 cm na 20 cm. Kupił w pasmanterii dokładnie 1 m tasiemki. Czy wystarczy mu tasiemki na całą serwetkę? Jeśli tak, ile centymetrów zostanie; jeśli nie, ile centymetrów zabraknie?
hint: Zamień najpierw wszystkie podane długości (boki serwetki i długość kupionej tasiemki) na centymetry.
steps:
  - label: 'Krok 1 – Zamiana jednostek na centymetry (1 pkt)'
    eq: '3\text{ dm } 5\text{ cm} = 35\text{ cm}'
    note: 'Długość kupionej tasiemki to $1\text{ m} = 100\text{ cm}$.'
    op: 'Obliczamy obwód prostokątnej serwetki'
    why: 'Tasiemka obszywa wszystkie cztery boki serwetki dookoła, więc potrzebujemy jej obwodu.'
  - label: 'Krok 2 – Obwód serwetki (1 pkt)'
    eq: '\text{Obw} = 2 \cdot (35\text{ cm} + 20\text{ cm})'
    op: 'Dodajemy dwa sąsiednie boki w nawiasie'
    why: 'Działanie w nawiasie daje połowę obwodu serwetki.'
  - eq: '\text{Obw} = 2 \cdot 55\text{ cm}'
    op: 'Mnożymy przez $2$'
    why: 'Prostokąt ma po dwa jednakowe boki każdej długości.'
  - eq: '\text{Obw} = 110\text{ cm}'
    op: 'Porównujemy obwód z długością tasiemki ($100\text{ cm}$)'
    why: 'Sprawdzamy, czy $100\text{ cm}$ wystarczy na $110\text{ cm}$ brzegów, i liczymy brakujący kawałek.'
  - label: 'Krok 3 – Porównanie i brakująca długość (1 pkt)'
    text: 'Ponieważ $100\text{ cm} < 110\text{ cm}$, tasiemki **nie wystarczy**. Obliczamy, ile zabraknie:'
    eq: '110\text{ cm} - 100\text{ cm} = 10\text{ cm}'
result: 'Tasiemki **nie wystarczy** – Bartkowi zabraknie **$10\text{ cm}$** tasiemki.'
answer: '**Punktacja (3 pkt):** 1 pkt za zamianę jednostek; 1 pkt za obliczenie obwodu serwetki; 1 pkt za porównanie i odpowiedź.'
```

```reveal
title: Zadanie otwarte 2 – kwadrat i prostokąt o tym samym obwodzie (3 punkty)
prompt: Kwadrat ma obwód równy 32 cm. Prostokąt ma dokładnie taki sam obwód jak ten kwadrat, a jeden z jego boków ma długość 11 cm. Oblicz długość boku kwadratu oraz długość drugiego boku prostokąta.
hint: W kwadracie dzielisz obwód przez 4. W prostokącie podziel najpierw obwód przez 2, aby uzyskać sumę dwóch sąsiednich boków.
steps:
  - label: 'Krok 1 – Bok kwadratu (1 pkt)'
    eq: '32\text{ cm} : 4 = 8\text{ cm}'
    op: 'Obliczamy połowę obwodu prostokąta'
    why: 'Prostokąt ma taki sam obwód ($32\text{ cm}$), a jego połowa to suma dwóch sąsiednich boków.'
  - label: 'Krok 2 – Połowa obwodu prostokąta (1 pkt)'
    eq: '32\text{ cm} : 2 = 16\text{ cm}'
    op: 'Odejmujemy znany bok ($11\text{ cm}$)'
    why: 'Gdy od sumy dwóch sąsiednich boków odejmiemy jeden z nich, zostanie drugi bok.'
  - label: 'Krok 3 – Drugi bok prostokąta (1 pkt)'
    eq: '16\text{ cm} - 11\text{ cm} = 5\text{ cm}'
    op: 'Sprawdzamy wynik przez obliczenie obwodu prostokąta'
    why: 'Upewniamy się, że prostokąt o bokach $11\text{ cm}$ i $5\text{ cm}$ ma obwód $32\text{ cm}$.'
  - label: 'Sprawdzenie'
    eq: '2 \cdot (11\text{ cm} + 5\text{ cm})'
    op: 'Dodajemy w nawiasie i mnożymy przez $2$'
    why: 'Suma $11 + 5 = 16$, a podwojone $16$ daje dokładnie $32\text{ cm}$.'
  - eq: '2 \cdot 16\text{ cm} = 32\text{ cm}'
result: 'Bok kwadratu ma **$8\text{ cm}$**, a drugi bok prostokąta ma **$5\text{ cm}$**.'
answer: '**Punktacja (3 pkt):** 1 pkt za bok kwadratu; 1 pkt za połowę obwodu prostokąta; 1 pkt za drugi bok i sprawdzenie.'
```

```reveal
title: Zadanie otwarte 3 – trzy okręgi w jednym rzędzie (4 punkty)
prompt: Nina narysowała na jednej prostej trzy jednakowe okręgi, które stykają się brzegami jeden za drugim (ich środki leżą na tej prostej). Promień każdego okręgu wynosi 2 cm 5 mm. a) Jaka jest odległość od lewego brzegu pierwszego okręgu do prawego brzegu trzeciego okręgu? b) Jaka jest odległość między środkiem pierwszego a środkiem trzeciego okręgu?
hint: 'Zrób odręczny szkic trzech stykających się okręgów i zaznacz ich środki! Zamień promień na milimetry: 2 cm 5 mm = 25 mm.'
steps:
  - label: 'Krok 1 – Promień w milimetrach (1 pkt)'
    text: 'Zamieniamy promień $2\text{ cm } 5\text{ mm}$ na milimetry:'
    eq: 'r = 25\text{ mm}'
    op: 'Obliczamy średnicę jednego okręgu'
    why: 'Średnica każdego okręgu jest dwa razy dłuższa od jego promienia ($d = 2 \cdot r$).'
  - label: 'Krok 2 – Średnica jednego okręgu'
    eq: 'd = 2 \cdot 25\text{ mm}'
    op: 'Mnożymy i zamieniamy na centymetry'
    why: '$50\text{ mm}$ to równe $5\text{ cm}$, dzięki czemu dalsze rachunki będą bardzo proste.'
  - eq: 'd = 50\text{ mm}'
    note: 'Czyli $d = 5\text{ cm}$.'
    op: 'Obliczamy odległość między skrajnymi brzegami (podpunkt a)'
    why: 'Od lewego brzegu pierwszego do prawego brzegu trzeciego okręgu mieszczą się dokładnie trzy średnice.'
  - label: 'Krok 3 – Podpunkt a) (1 pkt)'
    eq: '3 \cdot 5\text{ cm} = 15\text{ cm}'
    op: 'Obliczamy odległość między środkami pierwszego i trzeciego okręgu (podpunkt b)'
    why: 'Od pierwszego środka do trzeciego idziemy kolejno przez: jeden promień ($25\text{ mm}$), całą średnicę środkowego okręgu ($50\text{ mm}$) i jeden promień trzeciego okręgu ($25\text{ mm}$).'
  - label: 'Krok 4 – Podpunkt b) (2 pkt)'
    eq: '25\text{ mm} + 50\text{ mm} + 25\text{ mm}'
    op: 'Dodajemy trzy odcinki i zamieniamy na centymetry'
    why: 'Łączymy wszystkie kawałki odcinka między środkami skrajnych okręgów.'
  - eq: '100\text{ mm}'
    note: 'Po zamianie na centymetry: $100\text{ mm} = 10\text{ cm}$.'
result: 'a) Odległość między skrajnymi brzegami wynosi **$15\text{ cm}$**; b) odległość między środkiem pierwszego a środkiem trzeciego okręgu wynosi **$100\text{ mm}$**, czyli **$10\text{ cm}$**.'
answer: '**Punktacja (4 pkt):** 1 pkt za promień i średnicę; 1 pkt za podpunkt a); 2 pkt za podpunkt b).'
```

## Co warto powtórzyć?

Sprawdź swoje wyniki w tabeli i zobacz, do której lekcji warto jeszcze zajrzeć przed prawdziwą klasówką.

| Jeśli trudność sprawiło… | Wróć do lekcji | Na co zwrócić uwagę? |
| :--- | :--- | :--- |
| pytanie 1 lub 2 | Punkt, prosta, półprosta, odcinek; Proste prostopadłe i równoległe | Różnica między prostą, półprostą i odcinkiem oraz znaki $\perp$ i $\parallel$ |
| pytanie 3 lub 4 | Kąty i ich rodzaje; Wielokąty | Kolejność kątów od ostrego do pełnego oraz wierzchołki, boki i przekątne |
| pytanie 5 | Prostokąt i kwadrat | Dlaczego każdy kwadrat jest prostokątem oraz własności przekątnych |
| pytanie 6, zadanie 1 lub 2 | Obwód wielokąta | Zamiana jednostek przed dodawaniem i wyznaczanie boku przez połowę obwodu |
| pytanie 7, 8 lub zadanie 3 | Koło i okrąg; Rysujemy cyrklem | Różnica między kołem a okręgiem oraz zależność $d = 2 \cdot r$ |

Świetna robota! Jeśli ponad większość zadań poszła gładko, możesz z dużym spokojem podejść do sprawdzianu w szkole.
