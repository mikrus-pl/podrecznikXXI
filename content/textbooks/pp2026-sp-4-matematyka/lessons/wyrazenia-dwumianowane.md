---
title: 'Złotówki i grosze, metry i centymetry'
requirements: ["kl4-6.2.10"]
minutes: 45
status: szkic
goals:
  - zapiszesz kwoty (złotówki i grosze) oraz długości (metry, centymetry, milimetry) za pomocą jednego ułamka dziesiętnego,
  - unikniesz klasycznej pułapki przy jednocyfrowych groszach i centymetrach (np. 1 m 5 cm = 1,05 m),
  - zamienisz zapis dziesiętny z powrotem na wyrażenie dwumianowane.
keywords: [wyrażenie dwumianowane, złotówki i grosze, metry i centymetry, jednostki, zamiana jednostek]
---

## Zapis w dwóch jednostkach albo w jednej z przecinkiem

Nina i Bartek robili notatki przed rodzinnym wyjazdem. Mama poprosiła, żeby zmierzyli walizkę i sprawdzili cenę biletu na kolejkę linową. Nina zapisała w zeszycie: „bilet kosztuje **7 zł 5 gr**, a wzrost Bartka to **1 m 42 cm**”. Kiedy Bartek wpisał te dane do tabeli w komputerze, napisał krócej: **7,05 zł** i **1,42 m**.

Zapis z dwiema jednostkami (np. $1\text{ m }42\text{ cm}$ albo $7\text{ zł }5\text{ gr}$) nazywamy **wyrażeniem dwumianowanym**. Dzięki ułamkom dziesiętnym możemy zapisać taką samą wielkość z użyciem tylko **jednej** jednostki!

```scene
model: matematyka/tablica-jednostek
title: Tablica jednostek – dwa zapisy jednej wielkości
caption: Kliknij nazwę jednostki nad kolumną – przecinek przeskoczy za tę kolumnę. Strzałkami dokładasz i zabierasz po jednej jednostce.
height: 450
controls:
  - { id: miarka, label: Pasek-linijka, type: toggle, value: true }
steps:
  - title: 7 zł 5 gr
    text: '1 zł to 100 gr, więc grosze zajmują **dwie** kolumny. 5 groszy stoi w drugiej, a w pierwszej – zero: **7,05 zł**.'
    state: { uklad: pieniadze, zakres: zł-gr, wartosc: 705, w: gr, jednostka: zł, para: zł-gr }
  - title: 1 m 42 cm
    text: '1 m to 100 cm. Cyfry centymetrów zajmują dwie kolumny za metrami: $1\text{ m }42\text{ cm} = 1{,}42\text{ m}$.'
    state: { uklad: dlugosc, zakres: m-cm, wartosc: 142, w: cm, jednostka: m, para: m-cm }
  - title: 1 m 5 cm – pułapka
    text: 'Pięć centymetrów stoi w kolumnie **cm**, a w kolumnie dm zostaje zero. Dlatego $1\text{ m }5\text{ cm} = 1{,}05\text{ m}$, a nie $1{,}5\text{ m}$.'
    state: { uklad: dlugosc, zakres: m-cm, wartosc: 105, w: cm, jednostka: m, para: m-cm }
  - title: A to jest 1,5 m
    text: '$1{,}5\text{ m} = 1{,}50\text{ m}$ – piątka stoi w kolumnie dm. To 1 m i **50 cm**, półtora metra. Porównaj paski-linijki.'
    state: { uklad: dlugosc, zakres: m-cm, wartosc: 150, w: cm, jednostka: m, para: m-cm }
  - title: Centymetry i milimetry
    text: '1 cm to 10 mm – milimetry zajmują jedną kolumnę: $7\text{ cm }3\text{ mm} = 7{,}3\text{ cm}$.'
    state: { uklad: dlugosc, zakres: cm-mm, wartosc: 73, w: mm, jednostka: cm, para: cm-mm }
  - title: Kilogramy i dekagramy
    text: '1 kg to 100 dag – znowu dwie kolumny: $1\text{ kg }25\text{ dag} = 1{,}25\text{ kg}$.'
    state: { uklad: masa, zakres: kg-dag, wartosc: 125, w: dag, jednostka: kg, para: kg-dag }
  - title: Twoja kolej
    text: 'Ustaw strzałkami **2 m 6 cm** i kliknij „m” nad kolumną. Czy wyszło $2{,}06\text{ m}$?'
    state: { uklad: dlugosc, zakres: m-cm, wartosc: 0, w: cm, jednostka: cm, para: m-cm }
parts:
  - id: tablica
    name: Tablica rzędów
    text: 'Każda kolumna jest 10 razy większa od kolumny po prawej. Nad niektórymi stoją nazwy jednostek.'
  - id: przecinek
    name: Przecinek
    text: 'Stoi zawsze tuż za kolumną jednostki, w której czytamy wynik.'
  - id: jednostka
    name: Wybrana jednostka
    text: 'Ta kolumna to całości. Kolumna na prawo od niej to dziesiąte, następna – setne.'
  - id: odczyt
    name: Odczyt
    text: 'Ta sama wielkość zapisana na kilka sposobów: w dwóch jednostkach i w jednej z przecinkiem.'
  - id: miarka
    name: Pasek-linijka
    text: 'Żółte pola to całe jednostki, ostatnie pole jest podzielone na 10 części.'
```

```steps
title: Dlaczego pieniądze i metry tak bardzo lubią przecinek?
steps:
  - icon: 🪙
    text: 'W jednej złotówce jest dokładnie **100 groszy** ($1\text{ zł} = 100\text{ gr}$). Jeden grosz to $\frac{1}{100}$ złotówki, czyli **$0{,}01\text{ zł}$**.'
  - icon: 📏
    text: 'W jednym metrze jest dokładnie **100 centymetrów** ($1\text{ m} = 100\text{ cm}$). Jeden centymetr to $\frac{1}{100}$ metra, czyli **$0{,}01\text{ m}$**.'
  - icon: 📐
    text: 'W jednym centymetrze jest **10 milimetrów** ($1\text{ cm} = 10\text{ mm}$). Jeden milimetr to $\frac{1}{10}$ centymetra, czyli **$0{,}1\text{ cm}$**.'
  - icon: 🎯
    text: 'Klucz jest ten sam co przy ułamkach zwykłych: ile **zer** ma przelicznik ($10$ albo $100$), tyle **miejsc po przecinku** rezerwujemy dla mniejszej jednostki!'
done: Rozumiem!
```

## Największa pułapka rozdziału: 1 m 5 cm to NIE 1,5 m!

Zatrzymaj się na chwilę i sprawdź, na czym łapie się mnóstwo uczniów – nawet w starszych klasach!

Bartek miał zapisać długość skoku **1 m 5 cm** w metrach. Najpierw chciał napisać $1{,}5\text{ m}$. Dobrze, że Nina w porę go zatrzymała!

Popatrz na różnicę:
- **$1{,}5\text{ m}$** to tyle samo co **$1{,}50\text{ m}$**, czyli $1\text{ m}$ i **50 cm** (półtora metra!).
- **$1\text{ m }5\text{ cm}$** to $1\text{ m}$ i pięć setnych metra: $1\frac{5}{100}\text{ m} = \mathbf{1{,}05\text{ m}}$.

Pół metra ($50\text{ cm}$) a szerokość trzech palców ($5\text{ cm}$) to ogromna różnica! Tak samo przy pieniądzach:
- $3\text{ zł }50\text{ gr} = 3{,}50\text{ zł}$, czyli $3{,}5\text{ zł}$ (trzy i pół złotego),
- $3\text{ zł }5\text{ gr} = \mathbf{3{,}05\text{ zł}}$ (tylko pięć groszy ponad 3 złote!).

```callout
kind: uwaga
title: Dwa miejsca po przecinku na grosze i centymetry!
text: 'Ponieważ $1\text{ zł} = 100\text{ gr}$ i $1\text{ m} = 100\text{ cm}$, **grosze i centymetry ZAWSZE zajmują dwa miejsca po przecinku**. Jeśli liczba groszy lub centymetrów jest jednocyfrowa (od 1 do 9), na pierwsze miejsce po przecinku **wpisz zero**! Przykłady: $8\text{ gr} = 0{,}08\text{ zł}$, $2\text{ m }4\text{ cm} = 2{,}04\text{ m}$, $1\text{ m }5\text{ cm} = 1{,}05\text{ m}$.'
```

## Ściągawka z najważniejszych jednostek

Zobacz obok siebie przeliczniki dziesiętne, z których korzystasz w klasie czwartej:

| większa i mniejsza jednostka | przelicznik | ile miejsc po przecinku? | przykłady |
|---|---|---|---|
| złotówki i grosze | $1\text{ zł} = 100\text{ gr}$ | **2** miejsca | $4\text{ zł }35\text{ gr} = 4{,}35\text{ zł}$; $4\text{ zł }5\text{ gr} = 4{,}05\text{ zł}$ |
| metry i centymetry | $1\text{ m} = 100\text{ cm}$ | **2** miejsca | $2\text{ m }60\text{ cm} = 2{,}60\text{ m}$ (czyli $2{,}6\text{ m}$); $2\text{ m }6\text{ cm} = 2{,}06\text{ m}$ |
| centymetry i milimetry | $1\text{ cm} = 10\text{ mm}$ | **1** miejsce | $7\text{ cm }3\text{ mm} = 7{,}3\text{ cm}$; $8\text{ mm} = 0{,}8\text{ cm}$ |
| metry i decymetry | $1\text{ m} = 10\text{ dm}$ | **1** miejsce | $3\text{ m }4\text{ dm} = 3{,}4\text{ m}$; $9\text{ dm} = 0{,}9\text{ m}$ |
| dekagramy i gramy | $1\text{ dag} = 10\text{ g}$ | **1** miejsce | $6\text{ dag }5\text{ g} = 6{,}5\text{ dag}$; $4\text{ g} = 0{,}4\text{ dag}$ |
| kilogramy i dekagramy | $1\text{ kg} = 100\text{ dag}$ | **2** miejsca | $1\text{ kg }25\text{ dag} = 1{,}25\text{ kg}$; $1\text{ kg }5\text{ dag} = 1{,}05\text{ kg}$ |

## A jak wrócić do dwóch jednostek?

Co zrobić, kiedy widzisz napis **$2{,}4\text{ m}$** i chcesz powiedzieć, ile to metrów i centymetrów? Uważaj, żeby nie powiedzieć „2 m 4 cm”!

Zastosuj prosty trik: **dopisz zero na końcu**, żeby mieć **dwie** cyfry po przecinku (bo w metrze jest $100$ centymetrów, a w złotówce $100$ groszy).

```derivation
title: Przykład – Trik z dopisanym zerem przy powrocie do dwóch jednostek
intro: 'Zamieńmy $2{,}4\text{ m}$ na metry i centymetry oraz $6{,}8\text{ zł}$ na złote i grosze.'
steps:
  - label: 'Przykład A – Długość $2{,}4\text{ m}$'
    eq: '2{,}4\text{ m}'
    op: 'Dopisujemy zero na końcu po przecinku'
    why: 'W metrze jest $100$ centymetrów, więc potrzebujemy dokładnie dwóch cyfr po przecinku. Dopisanie zera na końcu nie zmienia wartości liczby.'
  - eq: '2{,}40\text{ m}'
    op: 'Odczytujemy całe metry i centymetry'
    why: 'Przed przecinkiem stoją $2$ metry, a po przecinku liczba $40$, czyli $40$ centymetrów (nie $4$!).'
  - eq: '2\text{ m }40\text{ cm}'
    op: 'Sprawdzamy ten sam trik na kwocie $6{,}8\text{ zł}$'
    why: 'W złotówce także jest $100$ groszy, więc zasada działa identycznie.'
  - label: 'Przykład B – Kwota $6{,}8\text{ zł}$'
    eq: '6{,}8\text{ zł}'
    op: 'Dopisujemy zero na końcu po przecinku'
    why: 'Dzięki temu od razu widzimy pełną dwucyfrową liczbę groszy.'
  - eq: '6{,}80\text{ zł}'
    op: 'Odczytujemy złote i grosze'
    why: 'Przed przecinkiem jest $6$ złotych, a po przecinku $80$ groszy.'
  - eq: '6\text{ zł }80\text{ gr}'
result: 'Zatem $2{,}4\text{ m}$ to **$2\text{ m }40\text{ cm}$**, a $6{,}8\text{ zł}$ to **$6\text{ zł }80\text{ gr}$**.'
```

A przy centymetrach i milimetrach wystarczy jedna cyfra po przecinku, bo $1\text{ cm} = 10\text{ mm}$:

$$
9{,}3\text{ cm} = 9\text{ cm }3\text{ mm}
$$

```callout
kind: wskazowka
title: Trik z dopisanym zerem
text: 'Gdy zamieniasz metry na metry i centymetry albo złotówki na złotówki i grosze, **najpierw dopisz zero**, jeśli po przecinku stoi tylko jedna cyfra! Wtedy od razu widzisz pełną liczbę centymetrów lub groszy: dla $5{,}2\text{ m}$ dopisujemy zero i dostajemy $5{,}20\text{ m}$, czyli $5\text{ m }20\text{ cm}$.'
```

## Twoja kolej

```match
title: Połącz wyrażenie dwumianowane z zapisem dziesiętnym
pairs:
  - { left: '1 m 5 cm', right: '1,05 m' }
  - { left: '1 m 50 cm', right: '1,5 m' }
  - { left: '15 cm', right: '0,15 m' }
  - { left: '5 cm', right: '0,05 m' }
  - { left: '1 cm 5 mm', right: '1,5 cm' }
```

```reveal
title: Zadanie 1 – portfel Niny
prompt: 'W portfelu Niny leżą: moneta 5 zł, moneta 2 zł, moneta 5 gr i moneta 2 gr. Zapisz całą tę kwotę w złotówkach za pomocą ułamka dziesiętnego.'
hint: 'Policz osobno złotówki i osobno grosze. Pamiętaj, ile miejsc po przecinku zajmują grosze!'
steps:
  - label: 'Krok 1 – Liczymy złotówki'
    eq: '5\text{ zł} + 2\text{ zł} = 7\text{ zł}'
    op: 'Dodajemy osobno grosze'
    why: 'Osobne zsumowanie monet złotowych i groszowych pomaga uniknąć pomyłki.'
  - label: 'Krok 2 – Liczymy grosze'
    eq: '5\text{ gr} + 2\text{ gr} = 7\text{ gr}'
    op: 'Zapisujemy całą kwotę z przecinkiem w złotówkach'
    why: 'W złotówce jest $100$ groszy, więc grosze zawsze zajmują dwa miejsca po przecinku.'
  - label: 'Krok 3 – Zapis z zerem pomocniczym'
    eq: '7\text{ zł }7\text{ gr} = 7{,}07\text{ zł}'
    note: 'Nie $7{,}7\text{ zł}$, bo $7{,}7\text{ zł}$ oznaczałoby $7\text{ zł }70\text{ gr}$!'
result: 'W portfelu Niny jest **$7{,}07\text{ zł}$**.'
```

```reveal
title: Zadanie 2 – wzrost rodzeństwa
prompt: 'Wzrost trzech osób zapisano w różnych jednostkach: Maja ma $1\text{ m }38\text{ cm}$, Bartek ma $1{,}4\text{ m}$, a mały Antek ma $98\text{ cm}$. Zapisz wzrost każdego z nich w metrach i wskaż, kto jest najwyższy.'
hint: 'W metrze jest 100 centymetrów, więc $98\text{ cm} = \frac{98}{100}\text{ m}$, a $1{,}4\text{ m} = 1{,}40\text{ m}$.'
steps:
  - label: 'Krok 1 – Wzrost Mai w metrach'
    text: 'Maja ma $1\text{ m }38\text{ cm}$. Centymetry zajmują dwa miejsca po przecinku.'
    eq: '1\text{ m }38\text{ cm} = 1{,}38\text{ m}'
    op: 'Dopisujemy zero na końcu wzrostu Bartka'
    why: 'Gdy wszystkie liczby mają dwie cyfry po przecinku, łatwiej je porównać.'
  - label: 'Krok 2 – Wzrost Bartka z dwiema cyframi po przecinku'
    eq: '1{,}4\text{ m} = 1{,}40\text{ m}'
    note: 'To dokładnie $1\text{ m }40\text{ cm}$.'
    op: 'Zamieniamy wzrost Antka z centymetrów na metry'
    why: 'Antek ma $98\text{ cm}$, czyli mniej niż $1$ metr – przed przecinkiem stanie zero.'
  - label: 'Krok 3 – Wzrost Antka w metrach'
    eq: '98\text{ cm} = 0{,}98\text{ m}'
    op: 'Porównujemy wszystkie trzy wzrosty'
    why: 'Wszystkie wielkości są już wyrażone w metrach z dwiema cyframi po przecinku.'
  - label: 'Krok 4 – Porównanie'
    eq: '1{,}40\text{ m} > 1{,}38\text{ m} > 0{,}98\text{ m}'
result: 'Wzrost rodzeństwa to: Maja **$1{,}38\text{ m}$**, Bartek **$1{,}4\text{ m}$** ($1{,}40\text{ m}$), Antek **$0{,}98\text{ m}$**. Najwyższy jest **Bartek**.'
```

```reveal
title: Zadanie 3 – waga w sklepie owocowym
prompt: 'Na wadze położono jabłko o masie $18\text{ dag }4\text{ g}$ oraz woreczek orzechów o masie $1\text{ kg }8\text{ dag}$. Zapisz masę jabłka w dekagramach, a masę orzechów w kilogramach.'
hint: 'Pamiętaj: $1\text{ dag} = 10\text{ g}$ (jedno miejsce po przecinku), a $1\text{ kg} = 100\text{ dag}$ (dwa miejsca po przecinku).'
steps:
  - label: 'Krok 1 – Masa jabłka w dekagramach'
    text: 'Ponieważ $1\text{ dag} = 10\text{ g}$, gramy zajmują **jedno** miejsce po przecinku.'
    eq: '18\text{ dag }4\text{ g} = 18{,}4\text{ dag}'
    op: 'Przechodzimy do masy orzechów w kilogramach'
    why: 'W kilogramie jest $100$ dekagramów, więc dekagramy zajmują dwa miejsca po przecinku.'
  - label: 'Krok 2 – Masa orzechów w kilogramach'
    text: 'Liczba dekagramów ($8$) jest jednocyfrowa, więc na pierwszym miejscu po przecinku wpisujemy zero pomocnicze.'
    eq: '1\text{ kg }8\text{ dag} = 1{,}08\text{ kg}'
result: 'Jabłko waży **$18{,}4\text{ dag}$**, a woreczek orzechów **$1{,}08\text{ kg}$**.'
```

## Sprawdź się

```quiz
title: Pięć pytań – bez wpadek z zerem!
questions:
  - question: 'Jak zapisać w metrach długość $3\text{ m }7\text{ cm}$?'
    options:
      - text: '$3{,}07\text{ m}$'
        correct: true
      - text: '$3{,}7\text{ m}$'
        feedback: '$3{,}7\text{ m} = 3{,}70\text{ m}$, czyli $3\text{ m }70\text{ cm}$!'
      - text: '$3{,}70\text{ m}$'
        feedback: 'To 3 metry i 70 centymetrów.'
      - text: '$0{,}37\text{ m}$'
        feedback: 'To tylko 37 centymetrów – bez trzech pełnych metrów.'
    explanation: |
      W metrze jest $100$ centymetrów, więc $7$ centymetrów to siedem setnych metra:

      $$
      7\text{ cm} = \frac{7}{100}\text{ m}
      $$

      $$
      \frac{7}{100}\text{ m} = 0{,}07\text{ m}
      $$

      Razem z trzema pełnymi metrami daje to $3{,}07\text{ m}$.
  - question: 'Ile to złotych i groszy: $4{,}6\text{ zł}$?'
    options:
      - text: '4 zł 60 gr'
        correct: true
      - text: '4 zł 6 gr'
        feedback: '4 zł 6 gr zapisujemy jako $4{,}06\text{ zł}$. Dopisz zero na końcu: $4{,}6\text{ zł} = 4{,}60\text{ zł}$!'
      - text: '46 zł'
      - text: '40 zł 6 gr'
  - question: 'Który zapis oznacza $6\text{ cm }9\text{ mm}$ w centymetrach?'
    options:
      - text: '$6{,}9\text{ cm}$'
        correct: true
      - text: '$6{,}09\text{ cm}$'
        feedback: 'W centymetrze jest 10 milimetrów, a nie 100! Dlatego wystarczy jedno miejsce po przecinku.'
      - text: '$0{,}69\text{ cm}$'
      - text: '$69\text{ cm}$'
  - question: 'Ile centymetrów to $0{,}09\text{ m}$?'
    options:
      - text: '$9\text{ cm}$'
        correct: true
      - text: '$90\text{ cm}$'
        feedback: '$90\text{ cm}$ to $0{,}90\text{ m}$, czyli $0{,}9\text{ m}$.'
      - text: '$0{,}9\text{ cm}$'
      - text: '$900\text{ cm}$'
  - question: 'Zaznacz wszystkie poprawne równości.'
    multiple: true
    options:
      - text: '$2\text{ zł }5\text{ gr} = 2{,}05\text{ zł}$'
        correct: true
      - text: '$5\text{ cm }2\text{ mm} = 5{,}2\text{ cm}$'
        correct: true
      - text: '$1\text{ kg }30\text{ dag} = 1{,}3\text{ kg}$'
        correct: true
      - text: '$1\text{ m }8\text{ cm} = 1{,}8\text{ m}$'
        feedback: 'Pułapka! $1\text{ m }8\text{ cm} = 1{,}08\text{ m}$, a $1{,}8\text{ m} = 1\text{ m }80\text{ cm}$.'
      - text: '$4\text{ gr} = 0{,}4\text{ zł}$'
        feedback: '$0{,}4\text{ zł} = 40\text{ gr}$, a $4\text{ gr} = 0{,}04\text{ zł}$.'
```

## Podsumowanie

- Kiedy większa jednostka dzieli się na **100** mniejszych ($1\text{ zł} = 100\text{ gr}$, $1\text{ m} = 100\text{ cm}$, $1\text{ kg} = 100\text{ dag}$), mniejsza jednostka zajmuje **dwa miejsca po przecinku**.
- Przy jednocyfrowej liczbie groszy, centymetrów lub dekagramów pamiętaj o zerze pomocniczym: $1\text{ m }5\text{ cm} = 1{,}05\text{ m}$, $3\text{ zł }5\text{ gr} = 3{,}05\text{ zł}$.
- Kiedy większa jednostka dzieli się na **10** mniejszych ($1\text{ cm} = 10\text{ mm}$, $1\text{ m} = 10\text{ dm}$, $1\text{ dag} = 10\text{ g}$), mniejsza jednostka zajmuje **jedno miejsce po przecinku**: $4\text{ cm }7\text{ mm} = 4{,}7\text{ cm}$.
- Wracając do dwóch jednostek przy przeliczniku 100, dopisz najpierw zero na końcu, jeśli brakuje drugiej cyfry po przecinku: na przykład $2{,}4\text{ m}$ zapisujemy jako $2{,}40\text{ m}$, czyli $2\text{ m }40\text{ cm}$.
