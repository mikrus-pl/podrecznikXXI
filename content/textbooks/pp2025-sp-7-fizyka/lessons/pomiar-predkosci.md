---
title: "Doświadczenie: wyznaczamy prędkość z pomiaru drogi i czasu"
requirements: ["II.18.b", "II.4"]
minutes: 45
status: szkic
goals:
  - zaplanujesz pomiar prędkości – problem badawczy, hipoteza, przyrządy i przebieg,
  - zmierzysz drogę przymiarem, a czas stoperem analogowym albo cyfrowym lub z nagrania wideo,
  - obliczysz prędkość z serii pomiarów i zapiszesz wynik z niepewnością,
  - ocenisz, co zrobić, gdy wynik wyjdzie inaczej, niż zakładała hipoteza.
keywords: [doświadczenie, pomiar prędkości, droga, czas, stoper, przymiar, taśma miernicza, nagranie wideo, seria pomiarów, niepewność pomiaru]
---

## Jak szybko chodzisz?

Na lekcji o prędkości była tabela: szybki marsz człowieka to około $1{,}5\ \text{m/s}$. A jak szybko idziesz zwykłym krokiem po szkolnym korytarzu – szybciej czy wolniej? Dziś to zmierzysz.

W tym doświadczeniu prędkości nie odczytamy z jednego przyrządu. Mierzymy dwie inne wielkości – **drogę** i **czas** – i liczymy prędkość ze wzoru:

$$
v = \frac{s}{t}
$$

## Plan doświadczenia

```callout
kind: definicja
title: Problem badawczy i hipoteza
text: '**Problem badawczy:** z jaką prędkością idzie uczeń zwykłym krokiem po szkolnym korytarzu? **Hipoteza (przykład):** prędkość zwykłego marszu wynosi około $1{,}5\ \text{m/s}$ – tyle, ile podano w tabeli dla szybkiego marszu.'
```

**Przyrządy i materiały:**

- **przymiar** – taśma miernicza (10 m albo 20 m), żeby odmierzyć drogę,
- **stoper** – cyfrowy w telefonie (pokazuje setne części sekundy) albo analogowy, wskazówkowy (zwykle co $0{,}2\ \text{s}$ lub $0{,}1\ \text{s}$),
- taśma malarska albo kreda do zaznaczenia linii,
- kartka z tabelą wyników i kalkulator,
- dla chętnych: telefon do nagrania filmu i program, który odtwarza film klatka po klatce.

```callout
kind: uwaga
title: Bezpiecznie na korytarzu
text: 'Mierzcie w czasie lekcji, gdy na korytarzu nie ma tłoku. Nie biegajcie po śliskiej podłodze. Osoba ze stoperem stoi z boku, nie na linii ruchu. Taśmę po pomiarze zwińcie, żeby nikt się o nią nie potknął.'
```

## Przebieg krok po kroku

```steps
title: Mierzymy prędkość marszu
steps:
  - icon: 📏
    title: Odmierz drogę
    text: 'Rozciągnij taśmę wzdłuż korytarza i odmierz **10,0 m**. Na początku przyklej linię **startu**, na końcu – linię **mety**.'
  - icon: 🚶
    title: Zaznacz rozbieg
    text: 'Przyklej trzecią linię **2–3 m przed startem**. Stamtąd rusza osoba, której prędkość mierzymy. Dzięki temu przez linię startu przechodzi już równym krokiem – na odcinku pomiarowym jej ruch jest jednostajny.'
  - icon: ⏱️
    title: Ustaw się z boku
    text: 'Osoba ze stoperem staje z boku, kilka metrów od toru, mniej więcej na wysokości środka odcinka. Stąd widzi obie linie.'
  - icon: ▶️
    title: Mierz czas
    text: 'Włącz stoper, gdy stopa idącej osoby przekroczy linię startu. Zatrzymaj go, gdy przekroczy linię mety. Zapisz wynik w tabeli.'
  - icon: 🔁
    title: Powtórz
    text: 'Powtórz pomiar **pięć razy**. Ta sama osoba, ten sam, zwykły krok. Jeden pomiar to za mało – za każdym razem reagujemy na linię trochę szybciej albo wolniej.'
  - icon: 🧮
    title: Policz
    text: 'Oblicz średni czas. Podziel drogę przez średni czas – wyjdzie prędkość. Oszacuj niepewność z rozrzutu wyników.'
done: Mierzymy!
```

## Wyniki i obliczenia

Klasa Kuby zmierzyła czas przejścia odcinka $s = 10{,}0\ \text{m}$. Stoper pokazywał czas z dokładnością do $0{,}01\ \text{s}$, ale zapisano go do dziesiątych części sekundy – pomyłka refleksu i tak jest większa.

| pomiar | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| czas $t$ | 8,1 s | 7,8 s | 8,4 s | 7,9 s | 8,3 s |

```derivation
title: Przykład – prędkość marszu Kuby
intro: 'Dane: droga $s = 10{,}0\ \text{m}$; pięć pomiarów czasu: $8{,}1\ \text{s}$; $7{,}8\ \text{s}$; $8{,}4\ \text{s}$; $7{,}9\ \text{s}$; $8{,}3\ \text{s}$. Szukane: prędkość $v$ razem z niepewnością.'
parts:
  - label: 'a) średni czas'
    task: 't_{\text{śr}} = \frac{\text{suma czasów}}{\text{liczba pomiarów}}'
    steps:
      - eq: '8{,}1 + 7{,}8 + 8{,}4 + 7{,}9 + 8{,}3 = 40{,}5\ \text{s}'
        op: 'Dzielimy przez liczbę pomiarów'
      - eq: 't_{\text{śr}} = 40{,}5\ \text{s} : 5 = 8{,}10\ \text{s}'
    final: 't_{\text{śr}} = 8{,}10\ \text{s}'
  - label: 'b) prędkość'
    task: 'v = \frac{s}{t_{\text{śr}}}'
    steps:
      - eq: 'v = 10{,}0\ \text{m} : 8{,}10\ \text{s} = 1{,}234\ldots\ \text{m/s}'
        op: 'Zaokrąglamy do trzech cyfr znaczących'
        why: 'Droga i średni czas mają po trzy cyfry znaczące, więc tyle zostawiamy w wyniku.'
      - eq: 'v \approx 1{,}23\ \text{m/s}'
    final: 'v \approx 1{,}23\ \text{m/s}'
  - label: 'c) niepewność'
    task: 'v_{\min} \ \text{i}\ v_{\max}'
    idea: 'Najkrótszy czas daje największą prędkość, a najdłuższy – najmniejszą. Niepewność to połowa różnicy między nimi, tak jak na lekcji o niepewności pomiaru.'
    steps:
      - eq: 'v_{\max} = 10{,}0\ \text{m} : 7{,}8\ \text{s} \approx 1{,}28\ \text{m/s}'
        op: 'Teraz najdłuższy czas'
      - eq: 'v_{\min} = 10{,}0\ \text{m} : 8{,}4\ \text{s} \approx 1{,}19\ \text{m/s}'
        op: 'Połowa różnicy'
      - eq: '(1{,}28 - 1{,}19) : 2 \approx 0{,}05\ \text{m/s}'
    final: 'v = (1{,}23 \pm 0{,}05)\ \text{m/s}'
result: 'Kuba idzie z prędkością $v = (1{,}23 \pm 0{,}05)\ \text{m/s}$, czyli około $4{,}4\ \text{km/h}$ (bo $1{,}23 \cdot 3{,}6 \approx 4{,}4$). Hipoteza ($1{,}5\ \text{m/s}$) **się nie potwierdziła**: zwykły krok jest wolniejszy od szybkiego marszu.'
```

```callout
kind: zapamietaj
title: Wniosek z doświadczenia
text: 'Prędkość wyznaczamy pośrednio: mierzymy **drogę** przymiarem i **czas** stoperem, a potem liczymy $v = s : t$. Czas mierzymy kilka razy i bierzemy średnią. Wynik zapisujemy z jednostką i niepewnością, np. $v = (1{,}23 \pm 0{,}05)\ \text{m/s}$.'
```

Niepewność wyniku bierze się tu prawie wyłącznie z pomiaru **czasu**. Taśmą odmierzymy 10 m z dokładnością do centymetra, czyli do jednej tysięcznej. Palec na stoperze myli się o kilka setnych, a nawet dziesiątych sekundy – to kilka setnych całego czasu.

## Co, gdy wynik wyjdzie inaczej?

| co widzisz | co mogło się stać | co zrobić |
|---|---|---|
| jeden czas wyraźnie odstaje od reszty | ktoś zwolnił, zagapił się albo spóźnił ze stoperem | sprawdź notatki, powtórz ten pomiar; nie wyrzucaj wyniku bez powodu |
| duży rozrzut wszystkich wyników | krótki odcinek – pomyłka refleksu to duża część czasu | wydłuż odcinek do 20 m albo zmierz więcej razy |
| prędkość inna niż w hipotezie | hipoteza była zbyt śmiała – to też jest wynik | zapisz to we wniosku i popraw hipotezę |
| czas pierwszych 5 m inny niż czas drugich 5 m | ruch nie był jednostajny (np. idący przyspieszał po starcie) | wydłuż rozbieg; pamiętaj, że policzona prędkość to wtedy prędkość średnia |

## Pomiar cyfrowy: nagranie wideo

Czas można zmierzyć bez palca na stoperze. Telefon nagrywa film, który składa się z **klatek** – zwykle 30 w każdej sekundzie. Jedna klatka to więc $\frac{1}{30}\ \text{s} \approx 0{,}03\ \text{s}$.

Odtwórz film klatka po klatce. Policz klatki od chwili, w której stopa mija linię startu, do chwili, w której mija linię mety. Na przykład **243 klatki** to $243 : 30 = 8{,}1\ \text{s}$.

Programy do analizy wideo idą krok dalej. Na kolejnych klatkach zaznaczasz położenie idącej osoby, a program rysuje tabelę i wykres drogi od czasu – tak jak w scenie poniżej.

```scene
model: fizyka/ruch-wykresy
title: Jak wygląda analiza nagrania
caption: 'Położenie idącej osoby zaznaczone co 1 s, jak w programie do analizy wideo. Pod torem ruchu rysują się wykresy drogi od czasu i prędkości od czasu. Postać jest narysowana umownie.'
height: 460
params: { ruch: jednostajny, czas: 8, odstepy: true, v: 1.25, v2: 0, n1: idąca osoba, rachunek: s }
steps:
  - title: Ślad co sekundę
    text: 'Osoba idzie przez 8 s. Co sekundę zaznaczamy jej położenie. Odstępy między śladami są równe – po 1,25 m. To znak, że ruch jest jednostajny.'
    state: { graj: true, przyrost: brak }
    focus: slady
  - title: Z filmu do wykresu
    text: 'Z położeń w kolejnych sekundach powstaje wykres drogi od czasu. Punkty leżą na prostej, a 10 m osoba przeszła w 8 s: $v = 10\ \text{m} : 8\ \text{s} = 1{,}25\ \text{m/s}$.'
    state: { graj: true, przyrost: s }
    focus: wykres-s
  - title: Gdy ruch nie jest jednostajny
    text: 'Gdyby osoba przyspieszała, odstępy między śladami rosłyby, a punkty na wykresie układałyby się w krzywą. Nagranie pozwala to sprawdzić – zwykły stoper nie.'
    state: { graj: false, przyrost: brak }
    focus: wykres-s
parts:
  - id: pojazd
    name: Idąca osoba
    text: 'Porusza się po linii prostej ze stałą prędkością.'
  - id: slady
    name: Ślady co 1 s
    text: 'Położenie w kolejnych sekundach nagrania. Równe odstępy – stała prędkość.'
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga od czasu zbudowana z położeń na kolejnych klatkach.'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Prędkość od czasu – w ruchu jednostajnym pozioma linia.'
```

| przyrząd | najmniejsza działka | co ogranicza dokładność |
|---|---|---|
| stoper analogowy (wskazówkowy) | zwykle $0{,}2\ \text{s}$ lub $0{,}1\ \text{s}$ | działka i refleks |
| stoper cyfrowy | $0{,}01\ \text{s}$ | głównie refleks (ok. $0{,}1$–$0{,}2\ \text{s}$) |
| nagranie wideo (30 klatek/s) | $\frac{1}{30}\ \text{s} \approx 0{,}03\ \text{s}$ | to, czy dobrze widać linię na klatce |

Stoper cyfrowy pokazuje setne części sekundy, ale to nie znaczy, że tak dokładnie mierzymy. Dokładność wyświetlacza to nie to samo co dokładność pomiaru.

## Twoja kolej

```reveal
title: Zadanie 1 – samochodzik na baterie
prompt: 'Zosia mierzyła, ile czasu jedzie samochodzik na baterie po odcinku $2{,}00\ \text{m}$. Wyniki: $3{,}2\ \text{s}$; $3{,}4\ \text{s}$; $3{,}3\ \text{s}$; $3{,}5\ \text{s}$; $3{,}1\ \text{s}$. Oblicz średni czas i prędkość samochodzika (wynik zaokrąglij do dwóch cyfr znaczących).'
hint: 'Dodaj pięć czasów i podziel przez 5. Potem podziel drogę przez średni czas.'
parts:
  - label: 'a) średni czas'
    task: 't_{\text{śr}}'
    steps:
      - eq: '3{,}2 + 3{,}4 + 3{,}3 + 3{,}5 + 3{,}1 = 16{,}5\ \text{s}'
        op: 'Dzielimy przez $5$'
      - eq: 't_{\text{śr}} = 16{,}5\ \text{s} : 5 = 3{,}3\ \text{s}'
    final: 't_{\text{śr}} = 3{,}3\ \text{s}'
  - label: 'b) prędkość'
    task: 'v = s : t_{\text{śr}}'
    steps:
      - eq: 'v = 2{,}00\ \text{m} : 3{,}3\ \text{s} = 0{,}606\ldots\ \text{m/s}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
      - eq: 'v \approx 0{,}61\ \text{m/s}'
    final: 'v \approx 0{,}61\ \text{m/s}'
```

```reveal
title: Zadanie 2 – notatka z doświadczenia
prompt: 'Napisz krótką notatkę z pomiaru prędkości marszu: problem, hipoteza, przyrządy, przebieg (3–4 zdania), wyniki, wniosek.'
hint: 'Skorzystaj z planu i tabeli z tej lekcji. Na lekcji „Notatka z doświadczenia” jest wzór notatki.'
answer: '**Problem:** z jaką prędkością idę zwykłym krokiem? **Hipoteza:** około $1{,}5\ \text{m/s}$. **Przyrządy:** taśma miernicza, stoper w telefonie, taśma malarska. **Przebieg:** odmierzono 10,0 m i zaznaczono start, metę i rozbieg. Druga osoba mierzyła stoperem czas przejścia od startu do mety, stojąc z boku. Pomiar powtórzono 5 razy. **Wyniki:** średni czas $8{,}10\ \text{s}$, prędkość $v = (1{,}23 \pm 0{,}05)\ \text{m/s}$. **Wniosek:** idę wolniej, niż zakładała hipoteza – około $1{,}2\ \text{m/s}$, czyli $4{,}4\ \text{km/h}$.'
```

## Sprawdź się

```quiz
title: Pomiar prędkości
questions:
  - question: 'Po co zaczynać marsz 2–3 m przed linią startu?'
    options:
      - text: 'żeby na odcinku pomiarowym iść już równym krokiem'
        correct: true
      - text: 'żeby droga była dłuższa'
        feedback: 'Drogę liczymy tylko od startu do mety. Rozbieg służy do tego, żeby na tym odcinku ruch był jednostajny.'
      - text: 'żeby stoper zdążył się włączyć'
        feedback: 'Stoper włączamy dopiero na linii startu. Rozbieg jest potrzebny osobie idącej, nie stoperowi.'
  - question: 'Odcinek 9,0 m przebyto w czasach: 5,8 s, 6,0 s i 6,2 s. Jaka jest prędkość?'
    options:
      - text: '1,5 m/s'
        correct: true
      - text: '0,67 m/s'
        feedback: 'Podzielono czas przez drogę. Prędkość to droga podzielona przez czas: $9{,}0\ \text{m} : 6{,}0\ \text{s}$.'
      - text: '54 m/s'
        feedback: 'Drogę trzeba podzielić przez czas, a nie pomnożyć.'
    explanation: 'Średni czas: $(5{,}8 + 6{,}0 + 6{,}2) : 3 = 6{,}0\ \text{s}$. Prędkość: $9{,}0\ \text{m} : 6{,}0\ \text{s} = 1{,}5\ \text{m/s}$.'
  - question: 'Stoper w telefonie pokazuje setne części sekundy. Dlaczego czas zapisujemy z niepewnością około 0,1–0,2 s?'
    options:
      - text: 'bo tyle wynosi pomyłka refleksu przy naciskaniu przycisku'
        correct: true
      - text: 'bo stoper w telefonie się spieszy'
        feedback: 'Stoper liczy czas bardzo dokładnie. Myli się palec, który go włącza i wyłącza.'
      - text: 'bo setne części sekundy nie istnieją'
        feedback: 'Stoper mierzy setne części sekundy. Kłopot w tym, że palec nie naciska przycisku tak dokładnie.'
  - question: 'Film nagrano z prędkością 30 klatek na sekundę. Między startem a metą jest 150 klatek. Ile trwało przejście od startu do mety?'
    options:
      - text: '5 s'
        correct: true
      - text: '4500 s'
        feedback: 'Klatek jest więcej niż sekund – liczbę klatek trzeba podzielić przez 30, a nie pomnożyć.'
      - text: '0,2 s'
        feedback: 'Podzielono 30 przez 150. Trzeba odwrotnie: $150 : 30$.'
    explanation: 'Każda sekunda to 30 klatek, więc $150 : 30 = 5\ \text{s}$.'
  - question: 'Zaznacz wszystkie sposoby, które zmniejszają wpływ refleksu na wynik.'
    multiple: true
    options:
      - text: 'wydłużenie odcinka pomiarowego'
        correct: true
      - text: 'wykonanie większej liczby pomiarów i obliczenie średniej'
        correct: true
      - text: 'pomiar czasu z nagrania wideo'
        correct: true
      - text: 'zapisanie czasu z dokładnością do tysięcznych części sekundy'
        feedback: 'Więcej cyfr nie zmniejszy pomyłki palca – tylko ją ukryje.'
```

## Podsumowanie

- Prędkość wyznaczamy z pomiaru **drogi** (przymiar) i **czasu** (stoper albo nagranie wideo): $v = s : t$.
- Rozbieg przed linią startu sprawia, że na odcinku pomiarowym ruch jest jednostajny.
- Czas mierzymy kilka razy, liczymy średnią i szacujemy niepewność z rozrzutu wyników. Wynik: $v = (1{,}23 \pm 0{,}05)\ \text{m/s}$.
- Największą niepewność daje refleks. Zmniejszamy ją, wydłużając odcinek, powtarzając pomiar albo mierząc czas z nagrania.
- Gdy wynik nie zgadza się z hipotezą, zapisujemy to we wniosku – to też jest wynik doświadczenia.
