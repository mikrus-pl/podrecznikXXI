---
title: 'Rozkład jazdy i plan dnia'
requirements: ["kl4-6.2.9", "kl4-6.5.1"]
minutes: 45
status: szkic
goals:
  - odczytasz godziny odjazdu z tabeli przystankowego rozkładu jazdy,
  - porównasz połączenia kolejowe pod względem czasu przejazdu i godziny przyjazdu,
  - uwzględnisz dzień tygodnia, przypisy w rozkładzie oraz zapas czasu na dojście,
  - ułożysz realistyczny plan dnia na podstawie czasu trwania różnych zajęć.
keywords: [rozkład jazdy, tabela, plan dnia, odjazd, przyjazd, czas przejazdu, częstotliwość]
---

## Przystankowa zagadka Antka i Niny

Antek i Nina umówili się w środę po lekcjach na basen. Dochodzą na przystanek „Szkoła” o **15:10**, patrzą na tabliczkę z rozkładem jazdy autobusu linii 14 i widzą gęstą tabelę pełną liczb. Który autobus ich zabierze? O której dojadą na miejsce? I dlaczego przy jednej z liczb stoi mała litera **k**?

Umiejętność czytania tabel z rozkładem jazdy przydaje się każdego dnia – na przystanku, na dworcu i przy układaniu własnego planu dnia.

## Jak czytać rozkład jazdy autobusu?

W rozkładach miejskich w pierwszej kolumnie stoją **godziny**, a w kolejnych kolumnach – **minuty odjazdu** w różne dni tygodnia. Zobacz fragment rozkładu autobusu linii **14** z przystanku „Szkoła” w kierunku „Basen” (czas przejazdu: **18 minut**):

| Godzina | Dni robocze (pn–pt) | Soboty | Niedziele i święta |
|:---:|:---:|:---:|:---:|
| **13** | 05, 20, 35, 50 | 10, 40 | 20 |
| **14** | 05, 20, 35, 50 | 10, 40 | 20 |
| **15** | 05, 20k, 35, 50 | 10, 40 | 20 |
| **16** | 10, 30, 50 | 10, 40 | 20 |

**Legenda:** `k` – kurs skrócony (kończy trasę przed przystankiem „Basen”).

```steps
title: Jak bezbłędnie odczytać rozkład jazdy?
steps:
  - icon: 📅
    text: '**Krok 1 (dzień tygodnia):** Najpierw znajdź właściwą kolumnę! W środę patrzymy na kolumnę **Dni robocze (pn–pt)**.'
  - icon: 🕒
    text: '**Krok 2 (wiersz godziny):** Antek i Nina są na przystanku o 15:10, więc szukamy wiersza z godziną **15**.'
  - icon: 🔍
    text: '**Krok 3 (łączymy godzinę z minutami):** W wierszu 15 stoją liczby `05, 20k, 35, 50`. Oznacza to odjazdy o **15:05**, **15:20k**, **15:35** i **15:50**.'
  - icon: ⚠️
    text: '**Krok 4 (czytaj przypisy!):** Kurs o 15:05 już odjechał. Najbliższy to 15:20k, ale litera **k** ostrzega, że ten autobus nie dojeżdża na Basen!'
  - title: Wniosek
    text: 'Antek i Nina muszą poczekać na autobus o **15:35** (czekają 25 minut). Dojadą na Basen o $15:35 + 18\text{ min} = \mathbf{15:53}$.'
```

Zauważ jeszcze jedną rzecz: między 13:00 a 15:59 w dni robocze minuty to `05, 20, 35, 50`, czyli autobus jeździ regularnie **co 15 minut**. Od 16:00 kursuje rzadziej – `10, 30, 50`, czyli **co 20 minut**. W soboty jeździ **co 30 minut**, a w niedziele – tylko **raz na godzinę**!

```callout
kind: uwaga
title: Najczęstszy błąd na przystanku
text: 'Zawsze sprawdzaj **kolumnę dnia tygodnia** oraz **małe literki przy minutach**. W sobotę i niedzielę autobusy jeżdżą znacznie rzadziej niż w dni nauki szkolnej, a litera przy godzinie potrafi oznaczać inną trasę.'
```

## Rozkład pociągów – który wybrać?

W weekend Antek jedzie z mamą pociągiem z Warszawy do Krakowa. Na tablicy odjazdów widzą cztery połączenia:

| Pociąg | Odjazd z Warszawy | Przyjazd do Krakowa | Uwagi |
|---|:---:|:---:|---|
| InterCity „Smok” | 08:15 | 10:45 | bez przesiadek |
| Regio „Wisła” | 08:40 | 12:15 | bez przesiadek |
| Ekspres „Tatry” | 10:25 | 12:50 | bez przesiadek |
| InterCity „Lajkonik” | 13:50 | 16:25 | bez przesiadek |

```scene
model: matematyka/zegar-skoki
title: Pociągi na osi czasu
caption: Każdy pasek to jeden pociąg – od odjazdu do przyjazdu. Kliknij pasek albo wybierz pociąg, żeby zobaczyć skoki do pełnej godziny.
height: 440
params: { tryb: rozklad, pociag: smok }
controls:
  - id: pociag
    label: Pociąg
    type: choice
    value: smok
    options: [{ value: smok, label: Smok }, { value: wisla, label: Wisła }, { value: tatry, label: Tatry }, { value: lajkonik, label: Lajkonik }]
steps:
  - title: Tablica na osi
    text: 'Cztery pociągi z tablicy odjazdów. Początek paska to **odjazd** z Warszawy, koniec – **przyjazd** do Krakowa.'
    focus: os
    state: { pociag: smok }
  - title: Najdłuższy pasek
    text: 'Regio „Wisła”: 20 min do 9:00, 3 h do 12:00 i 15 min – razem **3 h 35 min**. Najdłuższy pasek to najdłuższa jazda.'
    focus: pociag
    state: { pociag: wisla }
  - title: Najkrótszy pasek
    text: 'Ekspres „Tatry”: 2 h do 12:25 i jeszcze 25 min – **2 h 25 min**. To najszybszy pociąg.'
    focus: pociag
    state: { pociag: tatry }
  - title: Liczy się też godzina przyjazdu
    text: 'Antek i mama muszą być w Krakowie najpóźniej o 11:00. Przed kreską kończy się tylko pasek „Smoka” (przyjazd 10:45) – to on wygrywa, choć nie jest najszybszy.'
    focus: termin
    state: { pociag: smok, termin: '11:00' }
parts:
  - id: os
    name: Oś godzin
    text: Pełne godziny od 8:00 do 17:00 – na nich robimy skoki.
  - id: pociag
    name: Wybrany pociąg
    text: 'Długość paska to czas przejazdu. Napis w środku: ile trwa jazda.'
  - id: termin
    name: Najpóźniejsza godzina
    text: 'Kreska „najpóźniej” – pociąg musi przyjechać przed nią, nawet jeśli jest wolniejszy.'
  - id: wynik
    name: Skoki dla pociągu
    text: Rozkład czasu przejazdu na skok do pełnej godziny, pełne godziny i ogonek minut.
```

Sprawdźmy czas przejazdu każdego z pociągów metodą skoku do pełnej godziny:
- **„Smok”**: $08:15 \to 10:45$ trwa **2 h 30 min**.
- **„Wisła”**: $08:40 \to 09:00$ (20 min) + $09:00 \to 12:00$ (3 h) + $12:00 \to 12:15$ (15 min) = **3 h 35 min**.
- **„Tatry”**: $10:25 \to 12:25$ (2 h) + $12:25 \to 12:50$ (25 min) = **2 h 25 min**.
- **„Lajkonik”**: $13:50 \to 14:00$ (10 min) + $14:00 \to 16:00$ (2 h) + $16:00 \to 16:25$ (25 min) = **2 h 35 min**.

Najszybciej jedzie **Ekspres „Tatry”** (2 h 25 min) – o całą godzinę i 10 minut szybciej niż Regio „Wisła”! Zauważ jednak, że jeśli Antek i mama muszą być u cioci w Krakowie najpóźniej o 11:00, to i tak wybiorą wcześniejszy pociąg **„Smok”**, bo przyjeżdża o 10:45.

```callout
kind: wskazowka
title: Zawsze zostawiaj zapas czasu
text: 'Planując wyjazd pociągiem lub przesiadkę, dodaj **10–15 minut zapasu** na kupienie biletu, znalezienie peronu i spokojne wejście do wagonu. W planie dnia zapas chroni przed stresem!'
```

## Układamy rozsądny plan dnia

Rozkład jazdy uczy planowania – tak samo jak codzienny **plan dnia**. Zobacz popołudniowy plan Niny we wtorek:

| Zajęcie | Czas trwania | Zaplanowane godziny |
|---|:---:|:---:|
| Powrót ze szkoły i obiad | 45 min | 14:15 – 15:00 |
| Odpoczynek | 30 min | 15:00 – 15:30 |
| Odrabianie lekcji | 50 min | 15:30 – 16:20 |
| Droga na koło plastyczne | 20 min | 16:20 – 16:40 |
| Koło plastyczne (start o 16:45) | 1 h 15 min | 16:45 – 18:00 |

Zwróć uwagę na małą, sprytną przerwę między **16:40 a 16:45**: Nina zostawiła sobie 5 minut zapasu, żeby spokojnie zdjąć kurtkę i przygotować farby przed rozpoczęciem zajęć!

## Twoja kolej

```order
title: Kolejność przed podróżą pociągiem
task: 'Antek jedzie pociągiem „Tatry” (odjazd 10:25). Ułóż wydarzenia z jego poranka od najwcześniejszego do najpóźniejszego.'
items:
  - '09:30 – wyjście z domu na przystanek autobusowy'
  - '09:40 – odjazd autobusu na dworzec kolejowy'
  - '10:05 – przyjazd na dworzec i szukanie peronu'
  - '10:25 – odjazd pociągu Ekspres „Tatry”'
  - '12:50 – przyjazd do Krakowa'
```

```reveal
title: Zadanie 1 – autobus w sobotę
prompt: 'Korzystając z rozkładu linii 14, sprawdź: Nina przyszła na przystanek „Szkoła” w sobotę o 14:15. O której godzinie odjedzie najbliższy autobus, ile minut Nina poczeka i o której wysiądzie na przystanku „Basen”?'
hint: 'Popatrz na kolumnę „Soboty” w wierszu 14. Przejazd trwa 18 minut.'
answer: 'W sobotę po 14:15 najbliższy autobus odjeżdża o **14:40**. Nina poczeka $40 - 15 = \mathbf{25\text{ minut}}$. Przejazd trwa 18 minut, więc wysiądzie na Basenie o $14:40 + 18\text{ min} = \mathbf{14:58}$.'
```

```reveal
title: Zadanie 2 – o ile dłużej jedzie „Wisła”?
prompt: 'Z tabeli pociągów wiemy, że „Smok” jedzie 2 h 30 min, a „Wisła” – 3 h 35 min. O ile dłużej trwa podróż pociągiem „Wisła” niż pociągiem „Smok”?'
hint: 'Odejmij osobno godziny i osobno minuty.'
answer: 'Odejmujemy: $3\text{ h} - 2\text{ h} = 1\text{ h}$ oraz $35\text{ min} - 30\text{ min} = 5\text{ min}$. Podróż pociągiem „Wisła” trwa o **1 godzinę i 5 minut** dłużej.'
```

```reveal
title: Zadanie 3 – czy zdążysz na trening?
prompt: 'Antek kończy lekcje w piątek o 14:25. Dojście ze szkoły na przystanek zajmuje mu 5 minut, a przejazd autobusem linii 14 na Basen trwa 18 minut. Czy zdąży na trening pływacki, który zaczyna się o 15:00? Wykorzystaj rozkład linii 14 z lekcji.'
hint: 'Sprawdź, o której Antek będzie na przystanku, który kurs w kolumnie dni roboczych złapie i o której dojedzie.'
answer: 'Antek dochodzi na przystanek o $14:25 + 5\text{ min} = 14:30$. W piątek (dzień roboczy) najbliższy autobus linii 14 odjeżdża o **14:35**. Przejazd trwa 18 minut, więc Antek jest na Basenie o $14:35 + 18\text{ min} = \mathbf{14:53}$. **Tak, zdąży** – będzie miał jeszcze 7 minut na przebranie się!'
```

## Sprawdź się

```quiz
title: Rozkład jazdy i plan dnia
questions:
  - question: 'Co ile minut odjeżdża autobus linii 14 w dni robocze między godziną 16:00 a 16:59 (zobacz tabelę w lekcji)?'
    options:
      - text: 'co 20 minut'
        correct: true
      - text: 'co 15 minut'
        feedback: 'Co 15 minut autobus jeździ między 13:00 a 15:59. Sprawdź wiersz z godziną 16!'
      - text: 'co 30 minut'
        feedback: 'Co 30 minut autobus jeździ w soboty.'
      - text: 'co 10 minut'
    explanation: 'W wierszu 16 w dni robocze stoją minuty 10, 30, 50 – odstęp między kursami to 20 minut.'
  - question: 'Ile autobusów linii 14 odjeżdża z przystanku „Szkoła” w niedzielę między godziną 13:00 a 16:59?'
    options:
      - text: '4 autobusy'
        correct: true
      - text: '8 autobusów'
        feedback: '8 kursów jest w soboty (po 2 na każdą z czterech godzin).'
      - text: '1 autobus'
        feedback: '1 autobus jest w każdej godzinie, a pytamy o cztery godziny (13, 14, 15 i 16).'
      - text: '15 autobusów'
    explanation: 'W niedzielę odjazdy są o 13:20, 14:20, 15:20 i 16:20 – razem 4 autobusy.'
  - question: 'Który pociąg z tabeli w lekcji przyjeżdża do Krakowa przed godziną 13:00 i jedzie najkrócej?'
    options:
      - text: 'Ekspres „Tatry”'
        correct: true
      - text: 'InterCity „Smok”'
        feedback: '„Smok” jedzie 2 h 30 min, a „Tatry” – tylko 2 h 25 min.'
      - text: 'Regio „Wisła”'
        feedback: '„Wisła” jedzie aż 3 h 35 min.'
      - text: 'InterCity „Lajkonik”'
        feedback: '„Lajkonik” przyjeżdża dopiero o 16:25.'
  - question: 'Pociąg z Gdańska przyjeżdża na stację przesiadkową o 11:48. Następny pociąg odjeżdża o 12:12. Ile czasu trwa przesiadka?'
    options:
      - text: '24 minuty'
        correct: true
      - text: '36 minut'
        feedback: 'Policz skokiem: od 11:48 do 12:00 to 12 minut, plus 12 minut po 12:00.'
      - text: '14 minut'
      - text: '1 h 24 min'
    explanation: '$11:48 \to 12:00$ to 12 minut, a $12:00 \to 12:12$ to kolejne 12 minut. Razem 24 minuty.'
  - question: 'W planie dnia Niny odrabianie lekcji trwa 50 minut i zaczyna się o 15:30. Gdyby Nina zaczęła odrabiać lekcje o 15:45, o której godzinie by skończyła?'
    options:
      - text: '16:35'
        correct: true
      - text: '16:25'
        feedback: 'Przesunęliśmy początek o 15 minut później, więc koniec też przesuwa się z 16:20 o 15 minut.'
      - text: '16:45'
      - text: '15:95'
    explanation: '15:45 + 15 min = 16:00, zostaje 35 min → 16:35.'
```

## Podsumowanie

- W przystankowym rozkładzie jazdy łączymy **godzinę z lewej kolumny** z **minutami z kolumny właściwego dnia tygodnia**.
- Zawsze sprawdzamy **legendę i oznaczenia** przy godzinach (np. kursy skrócone).
- Porównując połączenia, zwracamy uwagę nie tylko na **czas przejazdu**, ale też na **godzinę przyjazdu** i **zapas czasu** na dojście lub przesiadkę.
- Dobry **plan dnia** uwzględnia czas trwania zajęć, czas dojazdu oraz krótkie przerwy na odpoczynek.
