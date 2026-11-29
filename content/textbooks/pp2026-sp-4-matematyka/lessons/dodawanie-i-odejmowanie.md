---
title: 'Dodawanie i odejmowanie w pamięci'
requirements: ["kl4-6.1.9"]
minutes: 45
status: szkic
goals:
  - dodasz i odejmiesz liczby w pamięci, dopełniając do pełnych dziesiątek i setek,
  - wykorzystasz sprytne zaokrąglanie i poprawkę przy liczbach kończących się na 8 lub 9,
  - nazwiesz składniki, sumę, odjemną, odjemnik i różnicę.
keywords: [dodawanie w pamięci, odejmowanie w pamięci, składnik, suma, odjemna, odjemnik, różnica, dopełnianie]
---

## Zakupy w piekarni bez kalkulatora

Maja wchodzi do piekarni po śniadanie dla rodziny. Wybiera chleb za **18 zł** i trzy bułki maślane za **15 zł**. Chce szybko sprawdzić w głowie, ile zapłaci i ile reszty dostanie z banknotu **50 zł**.

W kolejce nikt nie wyciąga zeszytu w kratkę. Zamiast tego nasz mózg stosuje sprytne skróty – zamienia trudniejszy rachunek na taki, w którym pojawiają się okrągłe dziesiątki!

## Dopełnianie do pełnej dziesiątki

Wyobraź sobie klocki dziesiątkowe. Masz 18 kostek (jeden słupek i 8 luźnych kostek) oraz 15 kostek (jeden słupek i 5 luźnych kostek). Do pełnego słupka przy 18 brakuje tylko 2 kostek – bierzemy je z piętnastki!

```scene
model: matematyka/skoki-na-osi
title: Skoki po pustej osi – dopełnianie do dziesiątki
caption: Kliknij „Następny skok”. Nad łukiem widać, o ile skaczesz, na osi – gdzie lądujesz, a pod osią rośnie zapis rachunku.
height: 460
params: { rachunek: '28+15', sposob: dopelnianie, porownaj: false, skok: 99 }
controls:
  - id: rachunek
    label: Rachunek
    type: choice
    value: '28+15'
    options: [{ value: '28+15', label: '28 + 15' }, { value: '47+36', label: '47 + 36' }]
  - id: sposob
    label: Sposób
    type: choice
    value: dopelnianie
    options: [{ value: dopelnianie, label: dopełnianie }, { value: kawalki, label: po kawałku }]
  - { id: porownaj, label: Porównaj dwa sposoby, type: toggle, value: false }
steps:
  - title: Start w 28
    text: 'Dodawanie to skoki **w prawo**. Stoimy w punkcie **28**. Do pełnej dziesiątki, czyli do **30**, brakuje tylko **2**.'
    state: { rachunek: '28+15', sposob: dopelnianie, porownaj: false, skok: 0 }
  - title: Mały skok do 30
    text: 'Pierwszy skok: $28 + 2 = 30$. Z piętnastki zostało jeszcze $15 - 2 = 13$.'
    state: { rachunek: '28+15', sposob: dopelnianie, porownaj: false, skok: 1 }
  - title: Skok o resztę
    text: 'Od okrągłej liczby skacze się łatwo: $30 + 13 = 43$. Dwa skoki, razem 15 – lądujemy w **43**.'
    state: { rachunek: '28+15', sposob: dopelnianie, porownaj: false, skok: 2 }
  - title: Inaczej – po kawałku
    text: 'Ten sam rachunek można policzyć inaczej: najpierw dziesiątka ($28 + 10 = 38$), potem jedności ($38 + 5 = 43$).'
    state: { rachunek: '28+15', sposob: kawalki, porownaj: false, skok: 2 }
  - title: Dwa sposoby, jeden wynik
    text: 'Dwie drogi, ten sam koniec: **43**. Wybierz sposób, który w danym przykładzie jest dla Ciebie łatwiejszy.'
    state: { rachunek: '28+15', sposob: dopelnianie, porownaj: true, skok: 3 }
  - title: Twoja kolej – 47 + 36
    text: 'Policz $47 + 36$ po kawałku ($+30$, potem $+6$). Klikaj „Następny skok”, a potem włącz porównanie z dopełnianiem do 50.'
    state: { rachunek: '47+36', sposob: kawalki, porownaj: false, skok: 0 }
parts:
  - id: wynik
    name: Rachunek
    text: 'Działanie, które liczymy. Znak zapytania zamienia się w wynik, gdy wykonamy wszystkie skoki.'
  - id: os
    name: Pusta oś
    text: 'Oś bez podziałki – zaznaczamy na niej tylko liczby, na których lądujemy. Odległości są tylko w przybliżeniu.'
  - id: skok
    name: Skok
    text: 'Łuk to jeden krok rachunku. Nad nim jest wartość skoku: **+** – w prawo (dodajemy), **−** – w lewo (odejmujemy).'
  - id: ladowanie
    name: Miejsce lądowania
    text: 'Liczba, w której kończy się skok. Ostatnia – w kolorze akcentu – to wynik.'
  - id: zapis
    name: Zapis rachunku
    text: 'Każdy skok to jedno łatwe działanie. Zapis rośnie razem ze skokami.'
  - id: przyciski
    name: Następny skok
    text: 'Wykonaj kolejny skok albo zacznij od nowa.'
```

```steps
title: Jak w pamięci policzyć 28 + 15?
steps:
  - icon: 🎯
    text: 'Patrzymy na **28**. Ile brakuje do pełnej dziesiątki, czyli do **30**? Tylko **2**!'
  - icon: ✂️
    text: 'Rozcinamy drugą liczbę: $15 = 2 + 13$.'
  - icon: ➕
    text: 'Najpierw dopełniamy do okrągłej liczby: $28 + 2 = 30$.'
  - icon: ✅
    text: 'Teraz dokładamy resztę: $30 + 13 = 43$. Wynik to **43**!'
done: To naprawdę szybkie!
```

Możesz też użyć drugiego sposobu – rozłożyć obie liczby na dziesiątki i jedności, jak przy segregowaniu klocków:
$$
47 + 36 = (40 + 30) + (7 + 6) = 70 + 13 = 83
$$

Oba sposoby są świetne! Wybieraj ten, który w danym przykładzie wydaje się łatwiejszy.

```callout
kind: definicja
title: Jak nazywamy liczby w dodawaniu i odejmowaniu?
text: 'W dodawaniu $28 + 15 = 43$ liczby 28 i 15 to **składniki**, a wynik 43 to **suma**. W odejmowaniu $50 - 33 = 17$ liczba 50 to **odjemna**, liczba 33 to **odjemnik**, a wynik 17 to **różnica**.'
```

## Odejmowanie w pamięci – dwa niezawodne sposoby

Wróćmy do Mai w piekarni. Chleb i bułki kosztują razem $18 + 15 = 33$ zł. Maja płaci banknotem 50 zł. Jak w pamięci obliczyć $50 - 33$ albo trudniejsze $83 - 27$?

```scene
model: matematyka/skoki-na-osi
title: Odejmowanie w pamięci – dwie drogi na osi
caption: 'Odejmowanie po kawałku to skoki w lewo. Metoda kasjerki to skoki w prawo: od odjemnika do odjemnej.'
height: 460
params: { rachunek: '83-27', sposob: kawalki, porownaj: false, skok: 99 }
controls:
  - id: rachunek
    label: Rachunek
    type: choice
    value: '83-27'
    options: [{ value: '83-27', label: '83 − 27' }, { value: '50-33', label: '50 − 33' }, { value: '100-64', label: '100 − 64' }]
  - id: sposob
    label: Sposób
    type: choice
    value: kawalki
    options: [{ value: kawalki, label: po kawałku }, { value: kasjerka, label: metoda kasjerki }]
  - { id: porownaj, label: Porównaj dwa sposoby, type: toggle, value: false }
steps:
  - title: Start w 83
    text: 'Odejmowanie to skoki **w lewo**. Zaczynamy w **83** i odejmujemy 27 po kawałku.'
    state: { rachunek: '83-27', sposob: kawalki, porownaj: false, skok: 0 }
  - title: Najpierw dziesiątki
    text: 'Duży skok o 20 w lewo: $83 - 20 = 63$.'
    state: { rachunek: '83-27', sposob: kawalki, porownaj: false, skok: 1 }
  - title: Jedności w dwóch małych skokach
    text: 'Zostało odjąć 7. Najpierw 3 – do pełnej dziesiątki: $63 - 3 = 60$. Potem jeszcze 4: $60 - 4 = 56$.'
    state: { rachunek: '83-27', sposob: kawalki, porownaj: false, skok: 3 }
  - title: Metoda kasjerki
    text: 'Teraz inaczej: startujemy w **27** i skaczemy **w prawo**, aż dojdziemy do **83**. Pytamy: ile trzeba dodać?'
    state: { rachunek: '83-27', sposob: kasjerka, porownaj: false, skok: 0 }
  - title: Trzy wygodne skoki
    text: 'Od 27 do 30 – **3**, od 30 do 80 – **50**, od 80 do 83 – **3**. Wynikiem jest suma skoków: $3 + 50 + 3 = 56$.'
    state: { rachunek: '83-27', sposob: kasjerka, porownaj: false, skok: 3 }
  - title: Ten sam wynik
    text: 'Po kawałku lądujemy w **56**. Kasjerka mierzy drogę od 27 do 83 – też **56**. Odejmowanie to odległość między liczbami.'
    state: { rachunek: '83-27', sposob: kawalki, drugi: kasjerka, porownaj: true, skok: 3 }
  - title: Twoja kolej – 100 − 64
    text: 'Policz $100 - 64$ metodą kasjerki: od 64 do 70, potem od 70 do 100. Klikaj „Następny skok”.'
    state: { rachunek: '100-64', sposob: kasjerka, porownaj: false, skok: 0 }
parts:
  - id: wynik
    name: Rachunek
    text: 'Działanie, które liczymy. Wynik pojawia się, gdy wykonamy wszystkie skoki.'
  - id: os
    name: Pusta oś
    text: 'Oś bez podziałki – zaznaczamy tylko liczby, na których lądujemy.'
  - id: skok
    name: Skok
    text: 'Skok w lewo (**−**) odejmuje, skok w prawo (**+**) dodaje. W metodzie kasjerki wszystkie skoki są w prawo.'
  - id: ladowanie
    name: Miejsce lądowania
    text: 'W odejmowaniu po kawałku wynikiem jest ostatnie miejsce lądowania. W metodzie kasjerki lądujemy w odjemnej.'
  - id: razem
    name: Suma skoków
    text: 'W metodzie kasjerki wynik to długość całej drogi od odjemnika do odjemnej, czyli suma wszystkich skoków.'
  - id: zapis
    name: Zapis rachunku
    text: 'Jedno łatwe działanie na każdy skok.'
  - id: przyciski
    name: Następny skok
    text: 'Wykonaj kolejny skok albo zacznij od nowa.'
```

**Sposób 1: Odejmuj po kawałku (najpierw dziesiątki, potem jedności).**
Aby policzyć $83 - 27$:
- Najpierw odejmij 20: $83 - 20 = 63$.
- Potem odejmij 7 (możesz w dwóch małych skokach, najpierw 3 do 60, potem jeszcze 4): $63 - 3 = 60$, $60 - 4 = 56$.

**Sposób 2: Metoda kasjerki, czyli dopełnianie w górę.**
Zauważ, jak w sklepie wydaje się resztę! Kasjerka nie odejmuje w dół – ona **dopełnia** od ceny do banknotu.

```steps
title: Metoda kasjerki dla 83 − 27
steps:
  - icon: 🏪
    text: 'Zamiast cofać się od 83, pytamy: ile trzeba **dodać** do 27, żeby dojść do 83?'
  - icon: 🪜
    text: 'Skok do najbliższej dziesiątki: od **27** do **30** dokładamy **3**.'
  - icon: 🚀
    text: 'Duży skok po dziesiątkach: od **30** do **80** dokładamy **50**.'
  - icon: 🎯
    text: 'Ostatni mały skok: od **80** do **83** dokładamy **3**.'
  - title: Wniosek
    text: 'Sumujemy wszystkie skoki: $3 + 50 + 3 = 56$. Zatem $83 - 27 = 56$!'
done: Sprytne!
```

Metoda kasjerki jest bezcenna, gdy odejmujesz od okrągłej liczby, na przykład $100 - 64$: od 64 do 70 brakuje **6**, a od 70 do 100 brakuje **30**, więc $100 - 64 = 36$.

## Skok na osi liczbowej

Dodawanie to skok w prawo na osi liczbowej, a odejmowanie to skok w lewo. Sprawdź to na krótkim zadaniu.

```numberline
title: Skok z dopełnianiem
task: 'Zaczynasz w punkcie 28 i robisz skok o 15 w prawo (czyli 28 + 15). Gdzie wylądujesz? Zaznacz wynik na osi.'
min: 20
max: 50
subdivisions: 1
target: 43
tolerance: 0.01
```

## Trik z liczbą „prawie okrągłą”

Co zrobić, gdy musisz dodać **19**, **29** albo **98**? Te liczby są o włos od pełnej dziesiątki albo setki!

```scene
model: matematyka/skoki-na-osi
title: Liczba prawie okrągła – skok za daleko i powrót
caption: Skok o pełną dziesiątkę jest za daleki. Mały skok pod osią wraca w przeciwną stronę – to poprawka.
height: 460
params: { rachunek: '64+19', sposob: prawie, porownaj: false, skok: 99 }
controls:
  - id: rachunek
    label: Rachunek
    type: choice
    value: '64+19'
    options: [{ value: '64+19', label: '64 + 19' }, { value: '72-29', label: '72 − 29' }, { value: '345+99', label: '345 + 99' }, { value: '520-198', label: '520 − 198' }]
  - id: sposob
    label: Sposób
    type: choice
    value: prawie
    options: [{ value: prawie, label: okrągła liczba i poprawka }, { value: kawalki, label: po kawałku }]
  - { id: porownaj, label: Porównaj dwa sposoby, type: toggle, value: false }
steps:
  - title: 19 to prawie 20
    text: 'Mamy policzyć $64 + 19$. Zamiast 19 dodamy okrągłe **20** – łatwiej.'
    state: { rachunek: '64+19', sposob: prawie, porownaj: false, skok: 0 }
  - title: Skok za daleko
    text: '$64 + 20 = 84$. Ale mieliśmy dodać tylko 19 – wylądowaliśmy **o 1 za daleko**.'
    state: { rachunek: '64+19', sposob: prawie, porownaj: false, skok: 1 }
  - title: Mały skok z powrotem
    text: 'Cofamy się o 1: $84 - 1 = 83$. Zatem $64 + 19 = 64 + 20 - 1 = 83$.'
    state: { rachunek: '64+19', sposob: prawie, porownaj: false, skok: 2 }
  - title: Odejmowanie 29
    text: 'Teraz $72 - 29$. Skaczemy o okrągłe **30 w lewo**: $72 - 30 = 42$. Odjęliśmy o 1 za dużo, więc jesteśmy o 1 za daleko w lewo.'
    state: { rachunek: '72-29', sposob: prawie, porownaj: false, skok: 1 }
  - title: Dlaczego DODAJEMY 1?
    text: 'Żeby wrócić, skaczemy **w prawo** – czyli dodajemy: $42 + 1 = 43$. Jak sprzedawca, który oddaje nadpłaconą złotówkę.'
    state: { rachunek: '72-29', sposob: prawie, porownaj: false, skok: 2 }
  - title: Po kawałku – dłużej
    text: 'Po kawałku też wychodzi 43, ale skoków jest więcej: $72 - 20 - 2 - 7 = 43$.'
    state: { rachunek: '72-29', sposob: prawie, drugi: kawalki, porownaj: true, skok: 3 }
  - title: Z setkami tak samo
    text: '$520 - 198$: odejmij okrągłe 200 i oddaj 2. $520 - 200 + 2 = 322$. Klikaj „Następny skok”.'
    state: { rachunek: '520-198', sposob: prawie, porownaj: false, skok: 0 }
parts:
  - id: wynik
    name: Rachunek
    text: 'Działanie, które liczymy. Wynik pojawia się po ostatnim skoku.'
  - id: skok
    name: Skok o okrągłą liczbę
    text: 'Zamiast 19 skaczemy o 20, zamiast 29 – o 30. Taki skok jest łatwy, ale trochę za daleki.'
  - id: poprawka
    name: Poprawka
    text: 'Mały skok pod osią, w **przeciwną stronę** niż duży. Po dodaniu 20 zabieramy 1, po odjęciu 30 – oddajemy (dodajemy) 1.'
  - id: ladowanie
    name: Miejsce lądowania
    text: 'Liczby, na których lądujemy. Ostatnia – w kolorze akcentu – to wynik.'
  - id: os
    name: Pusta oś
    text: 'Oś bez podziałki – zaznaczamy tylko liczby, na których lądujemy.'
  - id: zapis
    name: Zapis rachunku
    text: 'Jedno łatwe działanie na każdy skok – z notatką, co robi poprawka.'
  - id: przyciski
    name: Następny skok
    text: 'Wykonaj kolejny skok albo zacznij od nowa.'
```

- **Dodawanie 19**: zamiast dodawać 19, dodaj **20**, a potem **odejmij 1** (bo dodano o 1 za dużo).
  $$64 + 19 = 64 + 20 - 1 = 84 - 1 = 83$$
- **Odejmowanie 29**: zamiast odejmować 29, odejmij **30**, a potem **dodaj 1**!

```callout
kind: uwaga
title: Dlaczego przy odejmowaniu 29 na końcu DODAJEMY 1?
text: 'Pomyśl o pieniądzach! Masz 72 zł i kupujesz książkę za 29 zł. Jeśli wyjmiesz z portfela równe 30 zł, to zapłacisz o **1 zł za dużo**. Sprzedawca musi Ci tę złotówkę **oddać**! Dlatego $72 - 29 = 72 - 30 + 1 = 42 + 1 = 43$.'
```

Ten sam trik działa z setkami:
- $345 + 99 = 345 + 100 - 1 = 444$,
- $520 - 198 = 520 - 200 + 2 = 322$.

## Twoja kolej

```match
title: Połącz działanie ze sprytnym sposobem w pamięci
pairs:
  - { left: '56 + 19', right: '56 + 20 − 1' }
  - { left: '74 − 29', right: '74 − 30 + 1' }
  - { left: '38 + 25', right: '38 + 2 + 23' }
  - { left: '215 + 98', right: '215 + 100 − 2' }
  - { left: '430 − 199', right: '430 − 200 + 1' }
```

```reveal
title: Zadanie 1 – reszta w sklepie
prompt: 'Bartek kupił zeszyt za 14 zł i zestaw zakreślaczy za 29 zł. Zapłacił banknotem 100 zł. Ile reszty otrzymał? Policz wszystko w pamięci.'
hint: 'Najpierw dodaj 14 + 29 (użyj triku z 30 − 1), a potem od wyniku dopełnij do 100 metodą kasjerki.'
answer: |
  1. Cena zakupów: $14 + 29 = 14 + 30 - 1 = 44 - 1 = 43$ zł.
  2. Reszta z 100 zł (metodą kasjerki): od 43 do 50 brakuje **7**, od 50 do 100 brakuje **50**.
  3. Razem reszty: $7 + 50 = 57$ zł. Bartek otrzymał **57 zł** reszty.
```

```reveal
title: Zadanie 2 – licznik kroków
prompt: 'W sobotę Hania przeszła 3800 kroków, a w niedzielę 2500 kroków. Ile kroków przeszła łącznie przez cały weekend? O ile więcej kroków zrobiła w sobotę niż w niedzielę?'
hint: 'Myśl w setkach: 38 setek + 25 setek oraz 38 setek − 25 setek.'
answer: |
  Liczymy setkami:
  - Suma: $38 + 25 = 38 + 2 + 23 = 63$ setki, czyli **6300 kroków**.
  - Różnica: $38 - 25 = 38 - 20 - 5 = 13$ setek, czyli o **1300 kroków** więcej w sobotę.
```

## Sprawdź się

```quiz
title: Rachunki w pamięci
questions:
  - question: 'Ile wynosi suma 48 + 37?'
    options:
      - text: '85'
        correct: true
      - text: '75'
        feedback: 'Pamiętaj, że 8 + 7 = 15, czyli powstaje dodatkowa dziesiątka.'
      - text: '95'
        feedback: 'Sprawdź: 48 + 2 = 50, a 50 + 35 = 85.'
      - text: '84'
    explanation: 'Dopełniamy 48 do 50: 48 + 2 + 35 = 50 + 35 = 85.'
  - question: 'Który zapis poprawnie ułatwia obliczenie 93 − 39 w pamięci?'
    options:
      - text: '93 − 40 + 1'
        correct: true
      - text: '93 − 40 − 1'
        feedback: 'Jeśli odejmiesz 40, to już jest o 1 za dużo – musisz 1 oddać (dodać), a nie jeszcze raz odjąć.'
      - text: '93 − 30 + 9'
        feedback: 'Trzeba odjąć 30 i jeszcze odjąć 9, a nie dodać 9.'
      - text: '93 + 40 − 1'
    explanation: 'Odejmujemy okrągłe 40 i oddajemy nadmiarowe 1: 93 − 40 + 1 = 53 + 1 = 54.'
  - question: 'Ile wynosi różnica 100 − 36?'
    options:
      - text: '64'
        correct: true
      - text: '74'
        feedback: 'Sprawdź dodawaniem: 74 + 36 = 110, to za dużo o 10!'
      - text: '66'
        feedback: 'Sprawdź: 66 + 36 = 102.'
      - text: '54'
    explanation: 'Od 36 do 40 brakuje 4, a od 40 do 100 brakuje 60. Razem 64.'
  - question: 'Jak nazywa się liczba 45 w działaniu 45 − 18 = 27?'
    options:
      - text: 'odjemna'
        correct: true
      - text: 'odjemnik'
        feedback: 'Odjemnik to liczba, którą odejmujemy (tu 18).'
      - text: 'różnica'
        feedback: 'Różnica to wynik odejmowania (tu 27).'
      - text: 'składnik'
        feedback: 'Składniki występują w dodawaniu.'
    explanation: 'W odejmowaniu pierwsza liczba (ta, od której odejmujemy) to odjemna.'
  - question: 'Ile to jest 460 + 290?'
    options:
      - text: '750'
        correct: true
      - text: '650'
        feedback: '460 + 300 = 760, a teraz odejmij tylko 10.'
      - text: '770'
        feedback: '290 to o 10 mniej niż 300, nie więcej.'
      - text: '740'
    explanation: '460 + 290 = 460 + 300 − 10 = 760 − 10 = 750.'
```

## Podsumowanie

- W dodawaniu liczby to **składniki**, a wynik to **suma**. W odejmowaniu mamy **odjemną**, **odjemnik** i **różnicę**.
- Aby sprawnie dodawać w pamięci, **dopełniaj do pełnej dziesiątki lub setki** (np. $28 + 15 = 28 + 2 + 13 = 43$).
- Odejmując w pamięci, możesz odejmować po kawałku albo **dopełniać w górę metodą kasjerki** (np. $100 - 36$: od 36 do 40 jest 4, do 100 jeszcze 60, razem 64).
- Gdy dodajesz liczbę kończącą się na 8 lub 9, dodaj pełną dziesiątkę i odejmij nadmiar. Gdy odejmujesz taką liczbę, odejmij pełną dziesiątkę i **oddaj** (dodaj) nadmiar.
