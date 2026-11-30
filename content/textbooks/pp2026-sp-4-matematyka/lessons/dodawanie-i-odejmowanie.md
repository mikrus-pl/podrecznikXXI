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

```derivation
title: 'Dodawanie $47 + 36$ przez rozkład na dziesiątki i jedności'
steps:
  - label: 'Krok 1 – Zapisujemy działanie'
    eq: '47 + 36'
    op: 'Rozdzielamy obie liczby na dziesiątki i jedności'
    why: 'Osobne dodawanie okrągłych dziesiątek ($40$ i $30$) oraz jedności ($7$ i $6$) jest znacznie łatwiejsze w pamięci.'
  - label: 'Krok 2 – Grupujemy dziesiątki i jedności'
    eq: '(40 + 30) + (7 + 6)'
    op: 'Obliczamy obie sumy w nawiasach'
    why: 'Dziesiątki dają $70$, a jedności dają $13$.'
  - label: 'Krok 3 – Dodajemy otrzymane wyniki'
    eq: '70 + 13 = 83'
result: 'Suma $47 + 36$ wynosi **$83$**.'
```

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

```derivation
title: 'Odejmowanie $83 - 27$ po kawałku'
intro: 'Rozbijamy odjemnik $27$ na wygodne skoki: najpierw pełne dziesiątki ($20$), a potem jedności ($7$) w dwóch małych krokach.'
steps:
  - label: 'Krok 1 – Odejmujemy dziesiątki ($20$)'
    eq: '83 - 20 = 63'
    op: 'Zostało odjąć $7$: najpierw odejmujemy $3$ do pełnej dziesiątki'
    why: 'Odejmując $3$ od $63$, lądujemy w okrągłej liczbie $60$.'
  - label: 'Krok 2 – Skok do okrągłej dziesiątki'
    eq: '63 - 3 = 60'
    op: 'Odejmujemy pozostałe $4$ (bo $7 = 3 + 4$)'
    why: 'Od pełnej sześćdziesiątki bardzo łatwo odjąć $4$ w pamięci.'
  - label: 'Krok 3 – Ostatni mały skok'
    eq: '60 - 4 = 56'
result: 'Różnica $83 - 27$ wynosi **$56$**.'
```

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

- **Dodawanie 19**: zamiast dodawać $19$, dodaj **$20$**, a potem **odejmij $1$** (bo dodano o $1$ za dużo).

```derivation
title: 'Dodawanie liczby prawie okrągłej: $64 + 19$'
steps:
  - label: 'Krok 1 – Zamieniamy $19$ na okrągłe $20$ z poprawką'
    eq: '64 + 19'
    op: 'Dodajemy $20$ i odejmujemy $1$'
    why: 'Liczba $19$ jest o $1$ mniejsza od $20$, więc łatwiej dodać $20$ i cofnąć się o $1$.'
  - eq: '64 + 20 - 1'
    op: 'Najpierw dodajemy pełne dziesiątki ($64 + 20$)'
    why: 'Dodanie $20$ zmienia tylko cyfrę dziesiątek: $64 + 20 = 84$.'
  - label: 'Krok 2 – Wykonujemy poprawkę'
    eq: '84 - 1 = 83'
result: 'Wynik dodawania $64 + 19$ to **$83$**.'
```

- **Odejmowanie 29**: zamiast odejmować $29$, odejmij **$30$**, a potem **dodaj $1$**!

```callout
kind: uwaga
title: Dlaczego przy odejmowaniu 29 na końcu DODAJEMY 1?
text: 'Pomyśl o pieniądzach! Masz 72 zł i kupujesz książkę za 29 zł. Jeśli wyjmiesz z portfela równe 30 zł, to zapłacisz o **1 zł za dużo**. Sprzedawca musi Ci tę złotówkę **oddać**! Dlatego najpierw odejmujemy $72 - 30 = 42$, a potem oddajemy złotówkę: $42 + 1 = 43$.'
```

Ten sam trik działa z setkami – zobacz dwa przykłady krok po kroku:

```derivation
title: 'Dodawanie z setkami: $345 + 99$'
steps:
  - label: 'Krok 1 – Zamieniamy $99$ na $100 - 1$'
    eq: '345 + 99'
    op: 'Dodajemy okrągłe $100$ i odejmujemy $1$'
    why: 'Liczba $99$ to prawie $100$ – dodając $100$, przeskakujemy o $1$ za daleko.'
  - eq: '345 + 100 - 1'
    op: 'Obliczamy $345 + 100$, a potem odejmujemy $1$'
    why: 'Dodanie $100$ daje od razu $445$, skąd łatwo cofnąć się o $1$.'
  - label: 'Krok 2 – Poprawka'
    eq: '445 - 1 = 444'
result: 'Suma $345 + 99$ wynosi **$444$**.'
```

```derivation
title: 'Odejmowanie z setkami: $520 - 198$'
steps:
  - label: 'Krok 1 – Zamieniamy odejmowanie $198$ na $- 200 + 2$'
    eq: '520 - 198'
    op: 'Odejmujemy okrągłe $200$ i oddajemy $2$'
    why: 'Odjęliśmy o $2$ za dużo ($200$ zamiast $198$), więc musimy tę dwójkę oddać.'
  - eq: '520 - 200 + 2'
    op: 'Obliczamy $520 - 200$, a potem dodajemy $2$'
    why: 'Odjęcie pełnych dwustu daje od razu $320$.'
  - label: 'Krok 2 – Poprawka'
    eq: '320 + 2 = 322'
result: 'Różnica $520 - 198$ wynosi **$322$**.'
```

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
steps:
  - label: 'Krok 1 – Cena zakupów ($14\text{ zł} + 29\text{ zł}$)'
    eq: '14 + 29'
    op: 'Zamiast $29$ dodajemy okrągłe $30$ i odejmujemy $1$'
    why: 'Łatwiej dodać pełną dziesiątkę ($30$), a potem zrobić małą poprawkę w dół.'
  - eq: '14 + 30 - 1'
    op: 'Dodajemy $14 + 30 = 44$, a potem odejmujemy $1$'
    why: 'Dzięki temu szybko obliczamy koszt całego zakupu w pamięci.'
  - eq: '44 - 1 = 43'
    note: 'Zakupy kosztowały razem $43\text{ zł}$.'
    op: 'Dopełniamy od $43$ do $100$ metodą kasjerki'
    why: 'Skaczemy w górę przez pełne dziesiątki: od $43$ do $50$ brakuje $7$, a od $50$ do $100$ brakuje $50$.'
  - label: 'Krok 2 – Suma skoków (reszta z $100\text{ zł}$)'
    eq: '7 + 50 = 57'
result: 'Zakupy kosztowały **$43\text{ zł}$**, więc Bartek otrzymał **$57\text{ zł}$** reszty.'
```

```reveal
title: Zadanie 2 – licznik kroków
prompt: 'W sobotę Hania przeszła 3800 kroków, a w niedzielę 2500 kroków. Ile kroków przeszła łącznie przez cały weekend? O ile więcej kroków zrobiła w sobotę niż w niedzielę?'
hint: 'Myśl w setkach: 38 setek + 25 setek oraz 38 setek − 25 setek.'
intro: 'Liczymy w setkach: $3800$ to $38$ setek, a $2500$ to $25$ setek.'
steps:
  - label: 'Krok 1 – Łączna liczba kroków (w setkach)'
    eq: '38 + 25'
    op: 'Dopełniamy $38$ do $40$, rozcinając $25 = 2 + 23$'
    why: 'Od okrągłej czterdziestki dużo łatwiej dodać pozostałe $23$.'
  - eq: '38 + 2 + 23'
    op: 'Dodajemy $38 + 2 = 40$ i dokładamy $23$'
    why: 'Otrzymujemy łączną liczbę setek kroków.'
  - eq: '40 + 23 = 63'
    note: '$63$ setki to $6300$ kroków przez cały weekend.'
  - label: 'Krok 2 – Różnica między sobotą a niedzielą (w setkach)'
    eq: '38 - 25'
    op: 'Odejmujemy po kawałku: najpierw $20$, potem $5$'
    why: 'Podział na dziesiątki i jedności ułatwia szybkie odejmowanie w pamięci.'
  - eq: '38 - 20 - 5'
    op: 'Obliczamy $38 - 20 = 18$, a następnie odejmujemy $5$'
    why: 'Dostajemy różnicę w setkach kroków.'
  - eq: '18 - 5 = 13'
    note: '$13$ setek to $1300$ kroków.'
result: 'Przez cały weekend Hania przeszła łącznie **$6300$ kroków**. W sobotę zrobiła o **$1300$ kroków** więcej niż w niedzielę.'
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
    explanation: |
      Dopełniamy $48$ do $50$, rozcinając $37 = 2 + 35$:

      $$
      48 + 37 = 48 + 2 + 35
      $$

      $$
      50 + 35 = 85
      $$
  - question: 'Który zapis poprawnie ułatwia obliczenie 93 − 39 w pamięci?'
    options:
      - text: '93 − 40 + 1'
        correct: true
      - text: '93 − 40 − 1'
        feedback: 'Jeśli odejmiesz 40, to już jest o 1 za dużo – musisz 1 oddać (dodać), a nie jeszcze raz odjąć.'
      - text: '93 − 30 + 9'
        feedback: 'Trzeba odjąć 30 i jeszcze odjąć 9, a nie dodać 9.'
      - text: '93 + 40 − 1'
    explanation: |
      Zamiast odejmować $39$, odejmujemy okrągłe $40$ i oddajemy nadmiarowe $1$:

      $$
      93 - 39 = 93 - 40 + 1
      $$

      $$
      53 + 1 = 54
      $$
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
    explanation: |
      Zamiast dodawać $290$, dodajemy okrągłe $300$ i odejmujemy $10$:

      $$
      460 + 290 = 460 + 300 - 10
      $$

      $$
      760 - 10 = 750
      $$
```

## Podsumowanie

- W dodawaniu liczby to **składniki**, a wynik to **suma**. W odejmowaniu mamy **odjemną**, **odjemnik** i **różnicę**.
- Aby sprawnie dodawać w pamięci, **dopełniaj do pełnej dziesiątki lub setki** (np. w $28 + 15$ najpierw dopełniamy $28 + 2 = 30$, a potem dodajemy $30 + 13 = 43$).
- Odejmując w pamięci, możesz odejmować po kawałku albo **dopełniać w górę metodą kasjerki** (np. $100 - 36$: od 36 do 40 jest 4, do 100 jeszcze 60, razem 64).
- Gdy dodajesz liczbę kończącą się na 8 lub 9, dodaj pełną dziesiątkę i odejmij nadmiar. Gdy odejmujesz taką liczbę, odejmij pełną dziesiątkę i **oddaj** (dodaj) nadmiar.
