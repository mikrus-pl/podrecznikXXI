---
title: 'Ukryta liczba – działania odwrotne'
requirements: ["kl4-6.1.9", "kl4-6.3.5", "kl4-6.6.3.b"]
minutes: 45
status: szkic
goals:
  - znajdziesz brakującą liczbę w działaniach z okienkiem dla dodawania i odejmowania,
  - wykorzystasz działania odwrotne jak „cofanie filmu”, żeby rozwikłać zagadkę liczbową,
  - sprawdzisz znalezioną liczbę, podstawiając ją z powrotem do równości.
keywords: [ukryta liczba, działania odwrotne, równanie z okienkiem, całość i części, sprawdzenie]
---

## Tajemnicze pudełko Filipa

Filip i Hania bawią się w zgadywankę z pudełkiem guzików. Filip wrzuca po kryjomu pewną liczbę guzików do pudełka, po czym na oczach Hani dokłada jeszcze **17** guzików i mówi: „Teraz w pudełku jest razem **45** guzików! Zgadnij, ile było na początku?”.

Jak Hania może to odkryć bez otwierania pudełka? Wystarczy **cofnąć film**! Skoro Filip dołożył 17 guzików, żeby zobaczyć stan sprzed chwili, trzeba te 17 guzików **odjąć**:
$$
45 - 17 = 28
$$

Na początku w pudełku było **28** guzików! Sprawdzenie: $28 + 17 = 45$. Zgadza się!

## Dodawanie i odejmowanie odwracają się nawzajem

Dodawanie i odejmowanie to para **działań odwrotnych** – dokładnie tak jak wejście o 5 schodków w górę i zejście o 5 schodków w dół sprowadza Cię w to samo miejsce.

```callout
kind: definicja
title: Działania odwrotne
text: '**Dodawanie i odejmowanie** to działania odwrotne: jeśli do jakiejś liczby dodasz 17, a potem odejmiesz 17, wrócisz do liczby początkowej. Podobnie, jeśli najpierw odejmiesz 19, a potem dodasz 19, wrócisz na start.'
```

W matematyce ukrytą liczbę często oznaczamy pustym okienkiem $\square$ (albo małą literą, na przykład $x$). Są **trzy** podstawowe rodzaje zagadek z okienkiem. Zamiast wkuwać trzy różne regułki na pamięć, spójrz na każdy z nich jak na **całość złożoną z dwóch części**!

```scene
model: matematyka/maszyna-liczbowa
title: Całość i dwie części
caption: 'Górny pasek to całość, dolne – jej dwie części. Kreskowany pasek to okienko ☐. Wybierz zagadkę i klikaj „Dalej” w scenie: najpierw ustal, czy okienko jest całością, czy częścią, potem policz i odkryj okienko.'
height: 460
params: { widok: czesci, rownanie: '?+17=45', etap: 0, pulapka: false }
controls:
  - id: rownanie
    label: Zagadka
    type: choice
    value: '?+17=45'
    options:
      - { value: '?+17=45', label: '☐ + 17 = 45' }
      - { value: '?-19=35', label: '☐ − 19 = 35' }
      - { value: '62-?=28', label: '62 − ☐ = 28' }
  - { id: pulapka, label: Wstaw wynik złego działania, type: toggle, value: false }
steps:
  - title: Pudełko Filipa
    text: 'Zagadka $\square + 17 = 45$. Górny pasek to **wszystkie** guziki – całość 45. Pod nim dwie części: guziki, które były na początku ($\square$), i 17 dołożonych.'
    state: { rownanie: '?+17=45', etap: 0, pulapka: false }
  - title: Okienko to część
    text: 'Okienko jest jedną z dwóch części. Brakującą część dostajemy, gdy od całości odejmiemy drugą część: $45 - 17 = 28$.'
    state: { rownanie: '?+17=45', etap: 2, pulapka: false }
  - title: Teraz okienko to całość
    text: 'Zagadka $\square - 19 = 35$: z pudełka wyjęto 19 cukierków, zostało 35. Okienko to **pełne pudełko**, czyli górny pasek – całość.'
    state: { rownanie: '?-19=35', etap: 1, pulapka: false }
  - title: Składamy części
    text: 'Szukamy całości, więc dodajemy obie części: $35 + 19 = 54$. Test: $54 - 19 = 35$ – zgadza się.'
    state: { rownanie: '?-19=35', etap: 3, pulapka: false }
  - title: Zagadka z pułapką
    text: 'Zagadka $62 - \square = 28$. Całością jest **62** – od niej coś zabrano. Okienko to część, która została zabrana.'
    state: { rownanie: '62-?=28', etap: 1, pulapka: false }
  - title: Ręka ciągnie do dodawania
    text: 'Gdyby dodać $62 + 28 = 90$, część miałaby 90 – pasek wystaje poza całość 62. Test $62 - 90 = 28$ nie wychodzi.'
    state: { rownanie: '62-?=28', etap: 3, pulapka: true }
  - title: Złoty test poprawności
    text: 'Okienko to część, więc odejmujemy od całości: $62 - 28 = 34$. Wstawiamy 34: $62 - 34 = 28$. Paski pasują, lewa strona równa się prawej.'
    state: { rownanie: '62-?=28', etap: 3, pulapka: false }
parts:
  - id: rownanie
    name: Zagadka z okienkiem
    text: 'Działanie, w którym jedna liczba jest ukryta. Po pierwszym „Dalej” całość ma kolor akcentu, a części – niebieski.'
  - id: okienko
    name: Okienko ☐
    text: 'Ukryta liczba. Może być **całością** (największą liczbą) albo jedną z **części**.'
  - id: calosc
    name: Całość
    text: 'Górny pasek. Przy dodawaniu całością jest suma, przy odejmowaniu – liczba, od której odejmujemy.'
  - id: czesci
    name: Dwie części
    text: 'Dwa dolne paski razem są tak długie jak całość. Kreska pokazuje, gdzie kończy się całość.'
  - id: rachunek
    name: Rachunek
    text: 'Szukasz całości – dodaj części. Szukasz części – od całości odejmij drugą część.'
  - id: sprawdzenie
    name: Złoty test
    text: 'Wstaw wynik do okienka i sprawdź, czy lewa strona równa się prawej. Pojawia się po odkryciu okienka.'
  - id: przyciski
    name: Dalej i Od nowa
    text: 'Prowadzą przez zagadkę: gdzie jest okienko, rachunek, odkrycie okienka.'
```

```steps
title: Trzy zagadki – jeden pomysł (całość i dwie części)
steps:
  - icon: 📦
    text: '**Typ 1 – brakuje składnika:** $\square + 17 = 45$ (albo $17 + \square = 45$). Liczba **45** to **całość**, a 17 i $\square$ to jej dwie części. Szukamy części → odejmujemy od całości: $45 - 17 = 28$, więc $\square = 28$.'
  - icon: 🍬
    text: '**Typ 2 – brakuje odjemnej:** $\square - 19 = 35$. Z pudełka wyjęto 19 cukierków i zostało jeszcze 35. Okienko $\square$ to pełne pudełko, czyli **całość**! Składamy obie części z powrotem → dodajemy: $35 + 19 = 54$, więc $\square = 54$.'
  - icon: 🔍
    text: '**Typ 3 – brakuje odjemnika:** $62 - \square = 28$. W pudełku były **62** cukierki (**całość**), wyjęto część ($\square$) i zostało 28 (druga część). Szukamy brakującej części → odejmujemy od całości: $62 - 28 = 34$, więc $\square = 34$.'
  - title: Jedna zasada zamiast trzech regułek
    text: 'Zawsze zapytaj: **czy okienko jest całością (największą liczbą), czy jedną z dwóch części?** Jeśli szukasz **całości** – dodaj części. Jeśli szukasz **części** – odejmij drugą część od całości!'
done: Genialnie proste!
```

```callout
kind: uwaga
title: 'Najczęstsza pułapka: 62 − ☐ = 28'
text: 'Gdy widać znak minus, ręka sama ciągnie do dodawania: $62 + 28 = 90$. STOP! Wstaw 90 do okienka i przeczytaj na głos: $62 - 90 = 28$?! To zupełnie bez sensu – od 62 nie można zabrać 90! Dlatego **zawsze sprawdzaj wynik, wstawiając go z powrotem do okienka**.'
```

```callout
kind: zapamietaj
title: Złoty test poprawności
text: 'Po obliczeniu ukrytej liczby wstaw ją w miejsce okienka i sprawdź, czy lewa strona równa się prawej. Dla $62 - \square = 28$: wstawiamy 34 → $62 - 34 = 28$. Lewa strona = prawa strona, czyli odpowiedź jest pewna w stu procentach!'
```

## Cofanie maszyny liczbowej

```scene
model: matematyka/maszyna-liczbowa
title: Maszyna liczbowa
caption: 'Liczba jedzie przez działania od lewej do prawej. Przełącz kierunek na „cofnij maszynę” i klikaj w scenie – wynik wraca przez działania odwrotne, od końca.'
height: 440
params: { widok: maszyna, przyklad: hania, kierunek: zagadka, etap: 0 }
controls:
  - id: przyklad
    label: Zagadka
    type: choice
    value: hania
    options:
      - { value: filip, label: pudełko Filipa }
      - { value: hania, label: Hania }
      - { value: stas, label: Staś }
      - { value: pola, label: skarbonka Poli }
  - id: kierunek
    label: Kierunek
    type: choice
    value: zagadka
    options:
      - { value: zagadka, label: maszyna działa }
      - { value: cofnij, label: cofnij maszynę }
      - { value: sprawdz, label: sprawdzenie }
steps:
  - title: Jedno działanie
    text: 'Pudełko Filipa: na początku $\square$ guzików, Filip dokłada 17, jest 45. Cofamy film: zamiast dodać 17, odejmujemy 17.'
    state: { przyklad: filip, kierunek: cofnij, etap: 1 }
  - title: Maszyna z dwoma działaniami
    text: 'Hania pomyślała liczbę, dodała 15, potem odjęła 8 i dostała 30. Znamy tylko koniec.'
    state: { przyklad: hania, kierunek: zagadka, etap: 2 }
  - title: Cofamy ostatni krok
    text: 'Od końca! Ostatnie było $-8$, więc cofając, robimy $+8$: $30 + 8 = 38$ – tyle było po środku.'
    state: { przyklad: hania, kierunek: cofnij, etap: 1 }
  - title: Cofamy pierwszy krok
    text: 'Pierwsze było $+15$, więc robimy $-15$: $38 - 15 = 23$. Hania pomyślała o liczbie 23.'
    state: { przyklad: hania, kierunek: cofnij, etap: 2 }
  - title: Sprawdzenie od początku
    text: 'Puszczamy 23 przez maszynę: $23 + 15 = 38$, $38 - 8 = 30$. Zgadza się!'
    state: { przyklad: hania, kierunek: sprawdz, etap: 2 }
  - title: Ile było w skarbonce?
    text: 'Pola: prezent $+45$ zł, gra $-38$ zł, zostały 72 zł. Cofnij maszynę przyciskiem „Cofnij o krok” w scenie.'
    state: { przyklad: pola, kierunek: cofnij, etap: 0 }
parts:
  - id: start
    name: Start ☐
    text: 'Liczba, której szukamy. Dopóki maszyny nie cofniemy, jest ukryta.'
  - id: dzialania
    name: Działania
    text: 'Każde działanie zmienia liczbę. Przy cofaniu zamienia się na odwrotne: $+15$ na $-15$, $-8$ na $+8$.'
  - id: srodek
    name: Po środku
    text: 'Liczba między działaniami. Przy cofaniu poznajemy ją pierwszą.'
  - id: wynik
    name: Koniec
    text: 'Jedyna liczba, którą znamy od początku. Od niej zaczyna się cofanie.'
  - id: zapis
    name: Zapis rachunków
    text: 'Każdy przejazd przez działanie to jeden rachunek. Na końcu – liczba ze startu albo sprawdzenie.'
  - id: przyciski
    name: Przyciski maszyny
    text: '„Uruchom”, „Cofnij o krok”, „Dalej” przesuwają liczbę o jedno działanie, „Od nowa” wraca na start.'
```

Wyobraź sobie maszynę, która wykonuje **dwa** działania po kolei. Hania myśli o pewnej liczbie, najpierw **dodaje 15**, potem **odejmuje 8** i na końcu dostaje **30**. O jakiej liczbie pomyślała Hania?

$$
[\text{start } \square] \xrightarrow{+15} [\text{po środku}] \xrightarrow{-8} [30]
$$

```derivation
title: 'Przykład – Cofamy maszynę liczbową Hani'
intro: 'Puszczamy maszynę **od końca do początku**, zamieniając każdy krok na działanie odwrotne.'
steps:
  - label: 'Krok 1 – Cofamy ostatnie działanie (−8)'
    text: 'Zaczynamy od wyniku końcowego $30$. Ostatni krok to było $-8$, więc cofając się, robimy $+8$:'
    eq: '30 + 8 = 38'
    note: 'Tyle było w maszynie po środku!'
    op: 'Cofamy pierwsze działanie ($+15$), czyli odejmujemy $15$'
    why: 'Działaniem odwrotnym do dodania $15$ jest odjęcie $15$ – w ten sposób wracamy na sam start.'
  - label: 'Krok 2 – Cofamy pierwsze działanie (+15)'
    eq: '38 - 15 = 23'
    note: 'Sprawdzenie od początku: $23 + 15 = 38$, a następnie $38 - 8 = 30$. Zgadza się!'
result: 'Hania pomyślała o liczbie **$23$**.'
```

## Twoja kolej

```match
title: Połącz zagadkę z działaniem, które ją rozwiązuje
pairs:
  - { left: '☐ + 26 = 80', right: '80 − 26' }
  - { left: '☐ − 26 = 80', right: '80 + 26' }
  - { left: '80 − ☐ = 26', right: '80 − 26' }
  - { left: '26 + ☐ = 80', right: '80 − 26' }
```

```reveal
title: Zadanie 1 – trzy okienka
prompt: |
  Znajdź ukrytą liczbę w każdym działaniu i sprawdź wynik przez podstawienie:
  (a) $\square + 146 = 320$,
  (b) $\square - 88 = 154$,
  (c) $500 - \square = 237$.
hint: 'W każdym przykładzie najpierw wskaż, która liczba jest całością (największą z trzech).'
steps:
  - label: 'Podpunkt (a) – Szukamy brakującego składnika'
    text: 'W równaniu $\square + 146 = 320$ całością jest $320$. Szukamy części, więc odejmujemy:'
    eq: '\square = 320 - 146'
    op: 'Obliczamy różnicę'
    why: 'Od całości odejmujemy znaną część, a potem sprawdzamy wynik przez podstawienie.'
  - eq: '\square = 174'
    note: 'Sprawdzenie: $174 + 146 = 320$ – zgadza się!'
    op: 'Przechodzimy do podpunktu (b): $\square - 88 = 154$'
    why: 'Od okienka odejmowano $88$, więc okienko jest całością (największą liczbą).'
  - label: 'Podpunkt (b) – Szukamy odjemnej (całości)'
    eq: '\square = 154 + 88'
    op: 'Dodajemy obie części'
    why: 'Gdy szukamy całości, składamy z powrotem obie części przez dodawanie.'
  - eq: '\square = 242'
    note: 'Sprawdzenie: $242 - 88 = 154$ – zgadza się!'
    op: 'Przechodzimy do podpunktu (c): $500 - \square = 237$'
    why: 'Uwaga na pułapkę! Całością jest $500$, a okienko to zabrana część.'
  - label: 'Podpunkt (c) – Szukamy odjemnika (części)'
    eq: '\square = 500 - 237'
    op: 'Odejmujemy drugą część od całości'
    why: 'Szukamy części, więc odejmujemy $237$ od $500$.'
  - eq: '\square = 263'
    note: 'Sprawdzenie: $500 - 263 = 237$ – zgadza się!'
result: '**Odpowiedź:** (a) **$174$**, (b) **$242$**, (c) **$263$**.'
```

```reveal
title: Zadanie 2 – cofamy maszynę liczbową
prompt: 'Staś pomyślał pewną liczbę, odjął od niej 24, potem dodał 17 i otrzymał 51. O jakiej liczbie pomyślał Staś?'
hint: 'Zacznij od 51 i odwracaj kroki od końca: zamiast „+17” zrób „−17”, a zamiast „−24” zrób „+24”.'
steps:
  - label: 'Krok 1 – Cofamy ostatnie działanie (+17)'
    text: 'Na końcu Staś dostał $51$ po dodaniu $17$. Cofamy ten krok, odejmując $17$:'
    eq: '51 - 17 = 34'
    note: 'Tyle było przed dodaniem $17$.'
    op: 'Cofamy pierwsze działanie ($-24$), czyli dodajemy $24$'
    why: 'Działaniem odwrotnym do odejmowania jest dodawanie – w ten sposób wracamy do liczby ze startu.'
  - label: 'Krok 2 – Cofamy pierwsze działanie (−24)'
    eq: '34 + 24 = 58'
    note: 'Sprawdzenie od początku: $58 - 24 = 34$, a następnie $34 + 17 = 51$. Idealnie!'
result: '**Odpowiedź:** Staś pomyślał o liczbie **$58$**.'
```

```reveal
title: Zadanie 3 – ile było w skarbonce?
prompt: 'Pola miała w skarbonce pewną kwotę. Na urodziny dostała od dziadka 45 zł, a następnego dnia wydała 38 zł na grę planszową. Po tych zakupach w skarbonce zostały jej 72 zł. Ile pieniędzy miała Pola przed urodzinami?'
hint: 'Odtwórz historię od końca: najpierw „oddaj” do skarbonki 38 zł wydane na grę, a potem zabierz 45 zł prezentu od dziadka.'
steps:
  - label: 'Krok 1 – Cofamy zakup gry (−38 zł)'
    text: 'Na końcu zostały $72\text{ zł}$. Najpierw „oddajemy” do skarbonki $38\text{ zł}$ wydane na grę:'
    eq: '72\text{ zł} + 38\text{ zł} = 110\text{ zł}'
    note: 'Tyle miała Pola tuż przed kupieniem gry.'
    op: 'Cofamy prezent od dziadka ($+45\text{ zł}$), czyli odejmujemy $45\text{ zł}$'
    why: 'Cofamy się jeszcze o jeden krok wstecz – do stanu sprzed urodzin.'
  - label: 'Krok 2 – Cofamy prezent od dziadka (+45 zł)'
    eq: '110\text{ zł} - 45\text{ zł} = 65\text{ zł}'
    note: 'Sprawdzenie od początku: $65 + 45 = 110\text{ zł}$, a następnie $110 - 38 = 72\text{ zł}$.'
result: '**Odpowiedź:** Przed urodzinami Pola miała w skarbonce **$65\text{ zł}$**.'
```

## Sprawdź się

```quiz
title: Ukryta liczba i działania odwrotne
questions:
  - question: 'Jaka liczba kryje się w okienku: ☐ − 37 = 65?'
    options:
      - text: '102'
        correct: true
      - text: '28'
        feedback: 'Sprawdź przez podstawienie: czy 28 − 37 daje 65? Okienko musi być większe niż 65!'
      - text: '92'
        feedback: 'Policz uważnie 65 + 37: 65 + 30 = 95, 95 + 7 = 102.'
      - text: '112'
    explanation: |
      Okienko jest całością (odjemną), więc dodajemy obie części:

      $$
      65 + 37 = 102
      $$

      Sprawdzenie:

      $$
      102 - 37 = 65
      $$
  - question: 'Jaka liczba kryje się w okienku: 94 − ☐ = 38?'
    options:
      - text: '56'
        correct: true
      - text: '132'
        feedback: 'Uwaga! Jeśli wstawisz 132, dostaniesz 94 − 132, a okienko musi być mniejsze niż 94.'
      - text: '66'
        feedback: 'Sprawdź: 94 − 66 = 28, a nie 38.'
      - text: '54'
    explanation: |
      Liczba $94$ to całość, a okienko to brakująca część, więc odejmujemy:

      $$
      94 - 38 = 56
      $$

      Sprawdzenie:

      $$
      94 - 56 = 38
      $$
  - question: 'Jaka liczba kryje się w okienku: 275 + ☐ = 600?'
    options:
      - text: '325'
        correct: true
      - text: '335'
        feedback: 'Sprawdź: 275 + 335 = 610 – o 10 za dużo.'
      - text: '875'
        feedback: '600 to suma (całość), więc brakujący składnik musi być mniejszy od 600.'
      - text: '425'
    explanation: |
      Szukamy brakującego składnika (części), więc odejmujemy od całości:

      $$
      600 - 275 = 325
      $$

      Sprawdzenie:

      $$
      275 + 325 = 600
      $$
  - question: 'Pomyślano liczbę, dodano do niej 25, a potem odjęto 12 i otrzymano 40. Jaka to liczba?'
    options:
      - text: '27'
        correct: true
      - text: '53'
        feedback: 'Sprawdź od początku: $53 + 25 - 12 = 66$, czyli nie $40$. Pamiętaj o odwracaniu znaków przy cofaniu!'
      - text: '3'
        feedback: 'Od końca: najpierw dodajemy 12 (40 + 12 = 52), dopiero potem odejmujemy 25 (52 − 25 = 27).'
      - text: '37'
    explanation: |
      Cofamy działania od końca.

      Zamiast $-12$ robimy $+12$:

      $$
      40 + 12 = 52
      $$

      Następnie zamiast $+25$ robimy $-25$:

      $$
      52 - 25 = 27
      $$

      Sprawdzenie od początku:

      $$
      27 + 25 - 12 = 40
      $$
  - question: 'W którym z poniższych równań ukrytą liczbę obliczymy przez DODAWANIE?'
    options:
      - text: '☐ − 45 = 120'
        correct: true
      - text: '☐ + 45 = 120'
        feedback: 'Tu 120 jest całością, więc liczymy 120 − 45.'
      - text: '120 − ☐ = 45'
        feedback: 'Tu 120 jest całością, więc liczymy 120 − 45.'
      - text: '45 + ☐ = 120'
        feedback: 'Tu również 120 jest całością, więc odejmujemy.'
    explanation: 'Tylko gdy brakuje odjemnej ($\square - 45 = 120$), szukamy całości – wtedy dodajemy: $120 + 45 = 165$.'
```

## Podsumowanie

- **Dodawanie i odejmowanie** to działania odwrotne: jedno cofa skutek drugiego.
- W równaniu z okienkiem sprawdź, czy szukasz **całości** (największej liczby – wtedy **dodajesz**), czy jednej z **części** (wtedy **odejmujesz** od całości).
- Wielokrokowe zagadki rozwiązujemy, **cofając się od końca** i odwracając każde działanie ($+$ na $-$, a $-$ na $+$).
- Zawsze wykonaj **sprawdzenie**: wstaw wynik w miejsce okienka i upewnij się, że równość jest prawdziwa.
