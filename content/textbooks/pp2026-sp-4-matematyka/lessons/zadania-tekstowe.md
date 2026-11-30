---
title: 'Zadanie tekstowe krok po kroku: rysunek, plan, sprawdzenie'
requirements: ["kl4-6.6.1.a", "kl4-6.6.1.b", "kl4-6.6.1.c", "kl4-6.6.2.a"]
minutes: 45
status: szkic
goals:
  - przeanalizujesz treść zadania tekstowego, oddzielając dane potrzebne od zbędnych,
  - narysujesz schemat pomocniczy i ułożysz czytelny plan rozwiązania krok po kroku,
  - sprawdzisz sensowność wyniku przez szacowanie i zapiszesz pełną odpowiedź.
keywords: [zadanie tekstowe, plan rozwiązania, rysunek pomocniczy, dane zbędne, sprawdzenie sensu]
---

## Jak nie zgubić się w długim zadaniu?

Patrzysz na zadanie tekstowe z kilkoma zdaniami i liczbami, a pierwsza myśl brzmi: „Czy tu trzeba dodać, czy odjąć?”. Najgorsza strategia to wyłapywanie liczb na ślepo i próbowanie losowego działania.

Dobry matematyk działa jak detektyw – spokojnie przechodzi przez **cztery stałe kroki**. Zobacz, jak ten plan działa na przykładzie szkolnego biegu charytatywnego!

> **Treść zadania:** W sobotnim biegu charytatywnym na dystansie 2 km wystartowało **245** uczniów z klas I–III. Z klas IV–VI pobiegło o **68** uczniów więcej niż z klas I–III, a dorosłych było o **95** mniej niż uczniów z klas IV–VI. Ilu uczestników pobiegło łącznie w całym biegu?

## Cztery kroki detektywa matematycznego

```scene
model: matematyka/rysunek-do-zadania
title: Bieg charytatywny – od treści do rysunku
caption: Przejdź cztery kroki. W pierwszym kliknij daną, która nie jest potrzebna. W ostatnim włącz pomyłkę i zobacz, jak rysunek ją zdradza.
height: 480
params: { zadanie: bieg, etap: 1 }
controls:
  - { id: etap, label: Krok detektywa, type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: policz, label: Policzone działania (krok 3), type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: blad, label: 'Pomyłka w kroku 4 – dodano 95, zamiast odjąć', type: toggle, value: false }
steps:
  - title: 'Krok 1 – dane i pytanie'
    text: 'Na karteczkach są liczby z treści zadania. Kliknij tę, która nie jest potrzebna, żeby odpowiedzieć na pytanie – zostanie skreślona i nie trafi na rysunek.'
    state: { etap: 1, policz: 0, blad: false }
  - title: 'Krok 2 – rysunek'
    text: 'Trzy paski równo od lewej. Pasek klas IV–VI to pasek klas I–III i jeszcze $68$. Pasek dorosłych jest od niego krótszy o $95$. Klamra z boku to pytanie o sumę.'
    state: { etap: 2, policz: 0, blad: false }
  - title: 'Krok 3 – plan'
    text: 'Każde działanie ma podpis, więc wiadomo, co właśnie liczymy. Na razie znamy tylko pierwszy pasek – reszta to znaki zapytania.'
    state: { etap: 3, policz: 0, blad: false }
  - title: Liczymy po kolei
    text: 'Najpierw klasy IV–VI: $245 + 68 = 313$. Dopiero teraz da się policzyć dorosłych: $313 - 95 = 218$. Wyniki trafiają na paski.'
    state: { etap: 3, policz: 2, blad: false }
  - title: Odpowiedź na pytanie
    text: 'Suma trzech pasków: $245 + 313 + 218 = 776$. Liczba staje przy klamrze – tam, gdzie był znak zapytania.'
    state: { etap: 3, policz: 3, blad: false }
  - title: 'Krok 4 – sprawdzenie'
    text: 'Szacujemy: $250 + 300 + 220 = 770$ – blisko $776$. Rysunek też się zgadza: pasek dorosłych jest krótszy od paska klas IV–VI.'
    state: { etap: 4, blad: false }
  - title: Rysunek zdradza pomyłkę
    text: 'Kto zobaczy liczbę $95$ i odruchowo doda, dostanie $408$ dorosłych. Ich pasek wychodzi najdłuższy, a miał być krótszy od paska klas IV–VI – wracamy do planu.'
    state: { etap: 4, blad: true }
parts:
  - id: dane
    name: Dane z treści
    text: 'Liczby wypisane z zadania. Dystans $2\text{ km}$ to dana zbędna – nie mówi nic o liczbie osób.'
  - id: pytanie
    name: Pytanie
    text: 'To, czego szukamy. Odpowiedź na końcu musi dotyczyć właśnie tego pytania.'
  - id: paski
    name: Paski
    text: 'Każda wielkość to jeden pasek. Kawałek „o … więcej” jest limonkowy, kawałek „o … mniej” ma przerywany obrys.'
  - id: klamra
    name: Klamra
    text: 'Obejmuje wszystkie paski, bo pytanie dotyczy sumy. Znak zapytania zamienia się w wynik.'
  - id: plan
    name: Plan z podpisami
    text: 'Działania w kolejności, w jakiej da się je policzyć. Każde zaczyna się od krótkiego podpisu.'
  - id: sprawdzenie
    name: Sprawdzenie i odpowiedź
    text: 'Szacowanie pokazuje, czy wynik ma sens. Na końcu pełna odpowiedź na pytanie.'
```

```steps
title: Rozwiązujemy zadanie o biegu krok po kroku
steps:
  - icon: 🔎
    text: '**Krok 1 – Zrozum treść i wypisz dane.** Co wiemy? Klasy I–III: 245 osób; klasy IV–VI: o 68 więcej niż I–III; dorośli: o 95 mniej niż IV–VI. O co pytają? O **łączną liczbę wszystkich uczestników**. Uwaga: dystans **2 km** to dana zbędna – nie używamy jej w rachunkach!'
  - icon: ✏️
    text: '**Krok 2 – Narysuj prosty schemat paskowy.** Pasek klas I–III ma długość 245. Pasek klas IV–VI jest dłuższy o 68. Pasek dorosłych jest krótszy od paska IV–VI o 95. Z boku stawiamy dużą klamrę ze znakiem zapytania – szukamy sumy wszystkich trzech pasków!'
  - icon: 📋
    text: '**Krok 3 – Ułóż plan i policz po kolei.** Najpierw liczymy uczniów klas IV–VI, potem dorosłych, a na końcu sumę wszystkich trzech grup (sprawdź pełne obliczenia poniżej!).'
  - icon: ✅
    text: '**Krok 4 – Sprawdź sens i napisz odpowiedź.** Oszacowanie daje $770$, więc wynik **776** ma pełny sens! Zapisujemy pełną odpowiedź: „W biegu wystartowało łącznie 776 uczestników”.'
done: Cztery kroki działają w każdym zadaniu!
```

```derivation
title: Przykład – plan obliczeń i sprawdzenie dla biegu charytatywnego
intro: 'Z treści zadania wiemy: klasy I–III to $245$ osób, klasy IV–VI to o $68$ więcej, a dorośli to o $95$ mniej niż klasy IV–VI.'
idea: 'Plan: najpierw uczniowie klas IV–VI, potem dorośli, a na końcu wszyscy razem. Każde działanie podpisujemy krótko – co właśnie liczymy.'
steps:
  - eq: '245 + 68 = 313'
    op: 'Dorośli: o $95$ mniej niż klasy IV–VI'
    why: 'W treści dorosłych porównano z klasami IV–VI, dlatego najpierw trzeba było policzyć tę grupę.'
  - eq: '313 - 95 = 218'
    op: 'Wszyscy razem: dodajemy trzy grupy'
final: '245 + 313 + 218 = 776'
result: 'W biegu charytatywnym wystartowało łącznie **$776$ uczestników**. Sprawdzenie oszacowaniem: $250 + 300 + 220 = 770$ – bardzo blisko $776$, więc obliczenia mają sens.'
```

```callout
kind: zapamietaj
title: Cztery kroki do każdego zadania tekstowego
text: |
  1. **Dane i pytanie** – przeczytaj uważnie, podkreśl pytanie i odłóż na bok dane zbędne.
  2. **Rysunek** – narysuj paski, tabelkę albo oś liczbową, żeby *zobaczyć* zależności.
  3. **Plan i obliczenia** – każdy krok podpisz krótkim zdaniem (co właśnie liczysz?), a dopiero potem zapisz działanie.
  4. **Sprawdzenie i odpowiedź** – oszacuj, czy wynik ma sens, sprawdź jednostkę i napisz pełną odpowiedź na zadane pytanie.
```

## Pułapka 1: dane zbędne i brakujące

W prawdziwym życiu informacje nie przychodzą wyczyszczone jak w prostym ćwiczeniu. Na bilecie kolejowym masz numer pociągu, peron, godzinę odjazdu, cenę i numer wagonu – a gdy liczysz resztę, potrzebujesz tylko ceny!

```callout
kind: uwaga
title: Nie używaj każdej liczby z tekstu!
text: 'Jeśli w zadaniu pojawia się „autobus linii 154 wyjechał o 8:00 z 42 pasażerami”, to **154** jest nazwą linii, a nie liczbą pasażerów! Zawsze pytaj: *czy ta liczba naprawdę jest potrzebna, żeby odpowiedzieć na pytanie?*'
```

Zdarza się też odwrotnie: w treści **brakuje** jakiejś ważnej informacji. Zanim zaczniesz liczyć, upewnij się, czy masz wszystkie elementy potrzebne do planu.

## Pułapka 2: sprawdź, czy odpowiedź ma sens!

Zawsze na koniec zatrzymaj się na pięć sekund i zapytaj: **czy mój wynik mógłby wydarzyć się naprawdę?**
- Jeśli liczysz cenę zeszytu i wyszło **450 zł** – zatrzymaj się i sprawdź obliczenia!
- Jeśli liczysz, ile dzieci zostało w autobusie, i wyszło więcej niż było na początku, choć więcej wysiadło niż wsiadło – coś poszło nie tak!
- Jeśli zadanie pytało „o ile więcej?”, a w odpowiedzi podano sumę obu liczb – wróć do Kroku 1 i przeczytaj jeszcze raz ostatnie zdanie z pytaniem!

```callout
kind: wskazowka
title: Podpisuj każdy krok planu
text: 'Zamiast pisać w zeszycie gołe ciągi liczb, dopisz obok krótką etykietę, na przykład: *1. Uczniowie klas IV–VI: 245 + 68 = 313*. Dzięki temu nigdy nie pomylisz, co oznacza wynik pośredni, i łatwo znajdziesz odpowiedź na pytanie główne.'
```

## Twoja kolej

```order
title: Plan rozwiązania zadania tekstowego
task: 'Zadanie: „Hania miała 120 zł. Kupiła książkę za 38 zł i grę o 15 zł droższą od książki. Ile pieniędzy jej zostało?”. Ułóż kroki planu we właściwej kolejności.'
items:
  - 'Oblicz cenę gry: 38 + 15 = 53 zł.'
  - 'Oblicz łączny koszt obu zakupów: 38 + 53 = 91 zł.'
  - 'Oblicz, ile pieniędzy zostało Hani: 120 − 91 = 29 zł.'
  - 'Sprawdź sens (około 40 + 50 = 90 zł wydane ze 120 zł, zostaje ok. 30 zł) i zapisz odpowiedź.'
```

```reveal
title: Zadanie 1 – autobus pełen danych
prompt: 'Autobus linii 154 wyjechał o godzinie 8:00 z zajezdni z 42 pasażerami. Na pierwszym przystanku wysiadło 14 osób, a wsiadło 9. Na drugim przystanku wysiadło 11 osób, a wsiadło 16. Ilu pasażerów pojechało dalej? Wskaż w treści dane zbędne.'
hint: 'Które liczby w tekście są tylko nazwą albo porą dnia, a nie liczbą osób?'
intro: '**Dane zbędne:** numer linii (**154**) oraz godzina odjazdu (**8:00**) – nie wpływają na liczbę pasażerów.'
idea: 'Śledź pasażerów przystanek po przystanku: kto wysiada – odejmij, kto wsiada – dodaj.'
steps:
  - eq: '42 - 14 + 9 = 28 + 9 = 37'
    op: 'Drugi przystanek: wysiada $11$, wsiada $16$'
  - eq: '37 - 11 + 16 = 26 + 16 = 42'
final: '42 - 14 + 9 - 11 + 16 = 42'
result: 'Dalej pojechało **$42$ pasażerów**. Sprawdzenie: wysiadło $14 + 11 = 25$ osób i wsiadło $9 + 16 = 25$ – tyle samo, więc w autobusie nadal są $42$ osoby. Dane zbędne to numer linii ($154$) i godzina odjazdu ($8:00$).'
```

Do zadania 2 przyda się rysunek – zbuduj go i spróbuj policzyć w zeszycie, zanim przejdziesz do dwóch ostatnich kroków.

```scene
model: matematyka/rysunek-do-zadania
title: Regał w bibliotece – rysunek do zadania 2
caption: Trzy półki to trzy paski. Dolny jest sklejony z kopii dwóch pozostałych.
height: 460
params: { zadanie: regal, etap: 1 }
controls:
  - { id: etap, label: Krok detektywa, type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: policz, label: Policzone działania (krok 3), type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: 'Krok 1 – dane i pytanie'
    text: 'Trzy półki i trzy informacje. Kliknij każdą karteczkę: czy któraś dana jest tu zbędna?'
    state: { etap: 1, policz: 0 }
  - title: 'Krok 2 – rysunek'
    text: 'Pasek środkowej półki jest krótszy od górnego o $19$. Pasek dolnej półki to kopia górnego i kopia środkowego, jedna za drugą.'
    state: { etap: 2, policz: 0 }
  - title: Twoja kolej
    text: 'Plan ma trzy podpisane działania. Policz je w zeszycie, a potem przesuwaj suwak „Policzone działania” i porównuj wyniki.'
    state: { etap: 3, policz: 0 }
  - title: Sprawdzenie
    text: 'Szacowanie: $90 + 70 + 160 = 320$ – blisko $306$. Na rysunku dolny pasek jest najdłuższy, tak jak wynika z treści.'
    state: { etap: 4 }
parts:
  - id: dane
    name: Dane z treści
    text: 'W tym zadaniu wszystkie dane są potrzebne.'
  - id: paski
    name: Paski półek
    text: 'Jaśniejsze kawałki to kopie innych pasków: dolna półka mieści tyle książek, ile górna i środkowa razem.'
  - id: klamra
    name: Klamra
    text: 'Pytanie dotyczy wszystkich trzech półek, więc klamra obejmuje trzy paski.'
  - id: plan
    name: Plan z podpisami
    text: 'Najpierw środkowa półka, potem dolna, na końcu suma.'
```

```reveal
title: Zadanie 2 – regał w bibliotece
prompt: 'W szkolnej bibliotece na górnej półce stoi 86 książek. Na środkowej półce jest o 19 książek mniej niż na górnej, a na dolnej półce stoi dokładnie tyle książek, ile na górnej i środkowej razem. Ile książek stoi na wszystkich trzech półkach?'
hint: 'Zrób trzy paski (górna, środkowa, dolna). Policz najpierw środkową, potem dolną, a na końcu dodaj wszystkie trzy.'
idea: 'Plan: najpierw środkowa półka (o $19$ mniej niż górna), potem dolna (górna i środkowa razem), a na końcu wszystkie trzy półki.'
steps:
  - eq: '86 - 19 = 67'
    op: 'Dolna: tyle, co górna i środkowa razem'
  - eq: '86 + 67 = 153'
    op: 'Dodajemy wszystkie trzy półki'
    why: 'Górna i środkowa razem to już policzone $153$ – nie trzeba dodawać ich drugi raz, wystarczy $153 + 153$.'
final: '86 + 67 + 153 = 153 + 153 = 306'
result: 'Na wszystkich trzech półkach stoi łącznie **$306$ książek**. Sprawdzenie oszacowaniem: $90 + 70 + 160 = 320$ – blisko $306$, więc odpowiedź ma sens.'
```

```reveal
title: Zadanie 3 – czego brakuje w zadaniu?
prompt: 'Przeczytaj treść: „Kacper kupił w księgarni książkę za 34 zł i komiks. Zapłacił banknotem 100 zł. Ile reszty otrzymał?”. (a) Wyjaśnij, dlaczego nie da się rozwiązać tego zadania. (b) Dopisz brakujące zdanie: „Komiks był o 8 zł tańszy od książki” i rozwiąż zadanie do końca.'
hint: 'Sprawdź, co musisz wiedzieć, żeby policzyć łączną cenę zakupów.'
intro: '**(a)** Brakuje informacji o **cenie komiksu** – bez niej nie znamy łącznej kwoty zakupów. Poniżej rozwiązanie punktu **(b)** po dopisaniu brakującego zdania.'
idea: 'Najpierw cena komiksu (o $8\text{ zł}$ tańszy od książki), potem cena obu zakupów, a na końcu reszta ze $100\text{ zł}$.'
steps:
  - eq: '34\text{ zł} - 8\text{ zł} = 26\text{ zł}'
    op: 'Dodajemy książkę i komiks'
  - eq: '34\text{ zł} + 26\text{ zł} = 60\text{ zł}'
    op: 'Odejmujemy rachunek od $100\text{ zł}$'
final: '100\text{ zł} - 60\text{ zł} = 40\text{ zł}'
result: 'Kacper otrzymał **$40\text{ zł}$** reszty.'
```

## Sprawdź się

```quiz
title: Zadania tekstowe krok po kroku
questions:
  - question: 'Treść zadania: „Bartek ma 12 lat i 154 cm wzrostu. Kupił 2 bilety do kina po 24 zł i popcorn za 18 zł. Ile zapłacił razem?”. Które liczby są danymi zbędnymi?'
    options:
      - text: '12 lat i 154 cm'
        correct: true
      - text: '24 zł i 18 zł'
        feedback: 'To ceny biletów i popcornu – są niezbędne do policzenia rachunku.'
      - text: '2 bilety i 12 lat'
        feedback: 'Liczba biletów (2) jest potrzebna, bo Bartek kupił dwa bilety!'
      - text: 'Wszystkie liczby są potrzebne.'
    explanation: 'Wiek i wzrost Bartka nie mają żadnego wpływu na kwotę do zapłaty.'
  - question: 'W sadzie rośnie 48 jabłoni, grusz jest o 14 mniej niż jabłoni, a śliw o 9 więcej niż grusz. Ile rośnie śliw?'
    options:
      - text: '43'
        correct: true
      - text: '57'
        feedback: 'Uwaga! Śliw jest o 9 więcej niż GRUSZ, a nie niż jabłoni!'
      - text: '34'
        feedback: '34 to liczba grusz – brakuje jeszcze kroku ze śliwami.'
      - text: '25'
        feedback: 'Śliw jest o 9 WIĘCEJ niż grusz (34 + 9), nie mniej.'
    explanation: |
      Krok 1 – liczba grusz (o $14$ mniej niż jabłoni):

      $$
      48 - 14 = 34
      $$

      Krok 2 – liczba śliw (o $9$ więcej niż grusz):

      $$
      34 + 9 = 43
      $$
  - question: 'Lena rozwiązywała zadanie: „W zbiorniku było 450 l wody. Zużyto 175 l, a potem dolano 90 l. Ile wody jest teraz w zbiorniku?”. Wyszło jej 715 l. Jak od razu rozpoznać, że popełniła błąd?'
    options:
      - text: 'Zużyto więcej wody niż dolano, więc w zbiorniku musi być mniej niż 450 l!'
        correct: true
      - text: 'Liczba 715 nie kończy się zerem.'
        feedback: 'W wyniku może być piątka na końcu, bo 175 kończy się na 5 – tu problem polega na tym, że wynik jest za duży!'
      - text: 'Wynik zawsze musi być mniejszy niż 200.'
      - text: 'Nie da się tego ocenić bez dokładnego liczenia.'
    explanation: |
      Ubyło $175\text{ l}$, a przybyło tylko $90\text{ l}$, więc wody musi być mniej niż na początku ($450\text{ l}$). Dokładny rachunek krok po kroku:

      $$
      450 - 175 = 275
      $$

      $$
      275 + 90 = 365
      $$

      W zbiorniku zostało $365\text{ l}$ wody.
  - question: 'Jaką pierwszą czynność warto zrobić po przeczytaniu trudnego zadania tekstowego?'
    options:
      - text: 'Wypisać potrzebne dane, podkreślić pytanie i narysować prosty schemat.'
        correct: true
      - text: 'Od razu dodać wszystkie liczby, które widać w tekście.'
        feedback: 'W tekście mogą być dane zbędne albo odejmowanie!'
      - text: 'Poszukać słowa „więcej” i natychmiast zapisać dodawanie.'
        feedback: 'Pamiętaj o zdaniach-pułapkach: słowo „więcej” czasem prowadzi do odejmowania.'
      - text: 'Zgadnąć wynik i dopiero potem dobrać działanie.'
    explanation: 'Zrozumienie treści, oddzielenie danych i rysunek pomocniczy sprawiają, że plan rozwiązania układa się prawie sam.'
  - question: 'W klasie IV a jest 24 uczniów, a w IV b o 3 uczniów mniej. Ile uczniów jest łącznie w obu klasach?'
    options:
      - text: '45'
        correct: true
      - text: '21'
        feedback: '21 to liczba uczniów w klasie IV b, a pytanie dotyczy obu klas łącznie!'
      - text: '51'
        feedback: 'W IV b jest o 3 uczniów MNIEJ (24 − 3 = 21), nie więcej.'
      - text: '48'
    explanation: |
      Krok 1 – liczba uczniów w klasie IV b:

      $$
      24 - 3 = 21
      $$

      Krok 2 – obie klasy razem:

      $$
      24 + 21 = 45
      $$

      W obu klasach uczy się łącznie $45$ uczniów.
```

## Podsumowanie

- Każde zadanie tekstowe rozwiązuj w czterech krokach: **dane i pytanie → rysunek → plan i obliczenia → sprawdzenie i odpowiedź**.
- Uważaj na **dane zbędne** (nie każda liczba z treści trafia do rachunków) oraz sprawdzaj, czy nie brakuje żadnej informacji.
- Podpisuj każdy krok planu krótkim zdaniem – łatwiej pilnować, co zostało już policzone.
- Na końcu zawsze **sprawdź sens wyniku** (przez oszacowanie i zdrowy rozsądek) i upewnij się, że odpowiadasz dokładnie na zadane pytanie.
