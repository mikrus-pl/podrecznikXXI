---
title: 'Sprytne dodawanie: przemienność i łączność'
requirements: ["kl4-6.1.12"]
minutes: 45
status: szkic
goals:
  - zastosujesz przemienność i łączność dodawania, by dobierać przyjazne pary liczb,
  - policzysz długie sumy w pamięci znacznie szybciej niż po kolei,
  - wyjaśnisz, dlaczego odejmowanie nie jest ani przemienne, ani łączne.
keywords: [przemienność dodawania, łączność dodawania, przyjazne pary, sprytne liczenie, odejmowanie]
---

## Wspólna skarbonka na prezent

Nina, Bartek i Igor wrzucają swoje oszczędności do wspólnej skarbonki na prezent urodzinowy dla mamy: Nina wrzuca **17 zł**, Bartek **29 zł**, a Igor **23 zł**. Ile pieniędzy jest w skarbonce?

Jeśli policzysz ściśle po kolei: $17 + 29 = 46$, a potem $46 + 23 = 69$, trzeba się chwilę zastanowić. A co się stanie, jeśli najpierw połączysz oszczędności Niny i Igora?

```derivation
title: 'Przykład – Skarbonka Niny, Bartka i Igora'
intro: 'Sprawdźmy, jak szybko policzymy tę samą sumę, gdy najpierw połączymy $17$ i $23$:'
steps:
  - label: 'Krok 1 – Zapisanie całej sumy'
    eq: '17 + 29 + 23'
    op: 'Przestawiamy $23$ obok $17$ i łączymy je w nawias'
    why: 'Cyfry jedności $7$ i $3$ dają razem $10$, więc $17$ i $23$ tworzą przyjazną parę do pełnej dziesiątki.'
  - label: 'Krok 2 – Dodanie przyjaznej pary'
    eq: '(17 + 23) + 29'
    op: 'Obliczamy sumę w nawiasie ($17 + 23 = 40$)'
    why: 'Okrągłą czterdziestkę dodamy potem do $29$ w jednej sekundzie.'
  - label: 'Krok 3 – Wynik końcowy'
    eq: '40 + 29 = 69'
result: 'W skarbonce jest dokładnie **$69\text{ zł}$** – ten sam wynik, a obliczenie zajmuje dwie sekundy!'
```

Dlaczego wolno tak przestawiać i grupować składniki?

## Dwie supermoce dodawania

```scene
model: matematyka/przyjazne-pary
title: Paski, które można przestawiać
caption: Każdy pasek jest tak długi, jak liczba. Kliknij dwa paski, żeby zamienić je miejscami – cały rząd (suma) ma ciągle tę samą długość. „Połącz w pary” stawia przyjazne pary obok siebie i łączy je klamrą.
height: 440
params: { tryb: pary, liczby: '17,29,23' }
controls:
  - id: liczby
    label: Liczby
    type: choice
    value: '17,29,23'
    options:
      - { value: '17,29,23', label: '17 + 29 + 23' }
      - { value: '37,48,63,52', label: '37 + 48 + 63 + 52' }
      - { value: '26,58,74,42', label: '26 + 58 + 74 + 42' }
  - { id: wynik, label: Pokaż sumę, type: toggle, value: false }
steps:
  - title: Skarbonka na paskach
    text: 'Nina wrzuca 17 zł, Bartek 29 zł, Igor 23 zł. Każda kwota to pasek. Cały rząd pasków to razem pieniądze w skarbonce.'
    state: { liczby: '17,29,23', uloz: false, nawiasy: false, sumy: false, wynik: false, jednosci: false, kolory: false }
  - title: Zamiana miejsc
    text: 'Przestawiamy pasek 23 obok 17. Rząd ma **tę samą długość** – suma się nie zmieniła. To **przemienność dodawania**.'
    state: { liczby: '17,29,23', uloz: true, nawiasy: false, sumy: false, wynik: false, jednosci: false, kolory: true }
  - title: Klamra łączy sąsiadów
    text: 'Klamra (nawias) łączy 17 i 23: razem **40** – pełne dziesiątki. Potem $40 + 29 = 69$. Grupowanie w nawiasy to **łączność dodawania**.'
    state: { liczby: '17,29,23', uloz: true, nawiasy: true, sumy: true, wynik: true, jednosci: false, kolory: true }
  - title: Długa suma
    text: 'Teraz $37 + 48 + 63 + 52$. Zamiast dodawać po kolei, spójrz na **cyfry jedności**: 7, 8, 3, 2.'
    state: { liczby: '37,48,63,52', uloz: false, nawiasy: false, sumy: false, wynik: false, jednosci: true, kolory: false }
  - title: Przyjazne pary
    text: '7 i 3 dają 10, 8 i 2 też. Paski 37 i 63 mają wspólny kolor, 48 i 52 – drugi. To **przyjazne pary**.'
    state: { liczby: '37,48,63,52', uloz: false, nawiasy: false, sumy: false, wynik: false, jednosci: true, kolory: true }
  - title: Przestaw i połącz
    text: 'Przestawiamy paski i łączymy pary klamrami: $(37 + 63) + (48 + 52)$. Rząd jest dalej tak samo długi.'
    state: { liczby: '37,48,63,52', uloz: true, nawiasy: true, sumy: false, wynik: false, jednosci: false, kolory: true }
  - title: Wynik
    text: 'Każda para to **100**, razem $100 + 100 = 200$. Cztery liczby dodane w trzy sekundy!'
    state: { liczby: '37,48,63,52', uloz: true, nawiasy: true, sumy: true, wynik: true, jednosci: false, kolory: true }
  - title: Twoja kolej
    text: 'Paski stoją po kolei. Znajdź pary samodzielnie: klikaj po dwa paski, aż przyjazne pary staną obok siebie. Możesz też wybrać inne liczby.'
    state: { liczby: '26,58,74,42', uloz: false, nawiasy: false, sumy: false, wynik: false, jednosci: true, kolory: false }
parts:
  - id: pasek
    name: Pasek-składnik
    text: 'Długość paska odpowiada liczbie. Kliknij dwa paski, a zamienią się miejscami.'
  - id: suma
    name: Cały rząd
    text: 'Długość całego rzędu to suma. Przestawianie pasków jej nie zmienia – to przemienność.'
  - id: klamra
    name: Klamra (nawias)
    text: 'Łączy dwa sąsiednie paski w przyjazną parę. Pod klamrą – suma pary, pełne dziesiątki albo setki.'
  - id: zapis
    name: Zapis
    text: 'To, co widać na paskach, zapisane liczbami: kolejność składników i nawiasy.'
  - id: przyciski
    name: Przyciski
    text: '„Połącz w pary” ustawia przyjazne pary obok siebie, „po kolei” wraca do początku.'
```

Wyobraź sobie dwa pudełka klocków: w jednym jest 17 klocków, w drugim 23. Nie ma znaczenia, czy dosypiesz pierwszy zestaw do drugiego, czy odwrotnie – łączna liczba klocków jest taka sama. To **przemienność dodawania**.

A gdy masz trzy pudełka (17, 29 i 23), możesz najpierw zsypać dwa pierwsze i dodać trzecie, albo najpierw zsypać dwa ostatnie i dodać pierwsze – razem znów będzie dokładnie tyle samo klocków. To **łączność dodawania**.

```callout
kind: definicja
title: Przemienność i łączność dodawania
text: |
  **Przemienność dodawania**: zmiana kolejności składników nie zmienia sumy ($a + b = b + a$, np. $17 + 23 = 23 + 17$).

  **Łączność dodawania**: sposób grupowania składników w nawiasy nie zmienia sumy ($(a + b) + c = a + (b + c)$).
```

Kiedy połączymy obie te własności, możemy w długiej sumie dowolnie przestawiać składniki i łączyć je w **przyjazne pary** – takie, które dają pełne dziesiątki, setki albo tysiące!

```steps
title: 'Polowanie na przyjazne pary: 37 + 48 + 63 + 52'
steps:
  - icon: 👀
    text: 'Zamiast dodawać po kolei, spójrz na **cyfry jedności**: 7, 8, 3, 2.'
  - icon: 🤝
    text: 'Szukamy par dających 10: **7 i 3** (czyli 37 i 63) oraz **8 i 2** (czyli 48 i 52).'
  - icon: 🔄
    text: 'Przestawiamy i grupujemy składniki: $(37 + 63) + (48 + 52)$.'
  - icon: ⚡
    text: 'Obliczamy każdą parę: $37 + 63 = 100$ oraz $48 + 52 = 100$.'
  - title: Wynik
    text: '$100 + 100 = 200$. Cztery liczby dodane w trzy sekundy!'
done: Spryt wygrywa z mozolnym liczeniem!
```

Zapamiętaj pięć przyjaznych par cyfr jedności, które razem dają 10:
**1 i 9 · 2 i 8 · 3 i 7 · 4 i 6 · 5 i 5**

```scene
model: matematyka/przyjazne-pary
title: Schodki małego Gaussa
caption: Każda liczba od 1 do n to pasek. „Połącz skrajne” dokłada największy pasek do najmniejszego – zobacz, jak długie są rzędy.
height: 440
params: { tryb: gauss, n: 10 }
controls:
  - { id: n, label: Do ilu dodajemy, type: slider, min: 3, max: 12, step: 1, value: 10 }
steps:
  - title: Schodki
    text: 'Suma $1 + 2 + 3 + \dots + 10$. Każda liczba to pasek – razem wyglądają jak schodki.'
    state: { n: 10, pary: false, wynik: false }
  - title: Skrajne liczby w parę
    text: 'Najdłuższy pasek (10) dokładamy do najkrótszego (1), 9 do 2, 8 do 3… Każdy rząd ma teraz tę samą długość!'
    state: { n: 10, pary: true, wynik: false }
  - title: Pięć par po 11
    text: 'Jest 5 par, każda daje **11**: $5 \cdot 11 = 55$. Tak liczył Gauss – tylko u niego było 50 par po **101**.'
    state: { n: 10, pary: true, wynik: true }
  - title: Gdy liczb jest nieparzyście
    text: 'Dla $1 + 2 + \dots + 9$ środkowa liczba **5** zostaje bez pary. Pozostałe pary dają po 10.'
    state: { n: 9, pary: true, wynik: false }
  - title: Twoja kolej
    text: 'Ustaw suwakiem inną liczbę i kliknij „Połącz skrajne”. Ile par wychodzi i ile daje każda?'
    state: { n: 12, pary: false, wynik: false }
parts:
  - id: schodki
    name: Schodki
    text: 'Pasek liczby 1 jest najkrótszy, pasek ostatniej liczby – najdłuższy. Każdy następny jest o 1 dłuższy.'
  - id: rzad
    name: Równe rzędy
    text: 'Para skrajnych liczb: gdy jedna rośnie o 1, druga maleje o 1 – suma pary się nie zmienia.'
  - id: zapis
    name: Zapis
    text: 'Pary zapisane w nawiasach i liczba par.'
  - id: przyciski
    name: Przycisk
    text: 'Łączy skrajne paski w pary albo rozkłada je z powrotem na schodki.'
```

```callout
kind: ciekawostka
title: Sztuczka małego Gaussa
text: 'Ponad 200 lat temu nauczyciel zadał uczniom w szkole podstawowej długie zadanie: dodać liczby od 1 do 100. Dziewięcioletni Carl Friedrich Gauss – później jeden z najsłynniejszych matematyków świata – podał wynik po chwili! Połączył liczby w przyjazne pary z obu końców: $(1 + 100) + (2 + 99) + (3 + 98) + \dots$ Każda z pięćdziesięciu par dawała **101**!'
```

## Uwaga na odejmowanie!

Skoro przy dodawaniu można dowolnie przestawiać liczby i stawiać nawiasy, kusi, żeby robić tak samo przy odejmowaniu. Sprawdźmy, czy wolno!

```scene
model: matematyka/przyjazne-pary
title: Odejmowanie na paskach
caption: Odjemna to niebieski pasek, odjemnik (wydatek) – fioletowy. Odejmując, odcinamy go od prawego końca. Przycisk „Dalej” w scenie prowadzi krok po kroku.
height: 440
params: { tryb: wydatki, dzialanie: '10-3', wariant: zamiana, krok: 0, jedn: '' }
controls:
  - id: dzialanie
    label: Działanie
    type: choice
    value: '10-3'
    options:
      - { value: '10-3', label: '10 − 3' }
      - { value: '10-6-2', label: '10 − 6 − 2' }
      - { value: '100-24-36', label: '100 − 24 − 36' }
      - { value: '500-137-63', label: '500 − 137 − 63' }
  - id: wariant
    label: Sposób
    type: choice
    value: zamiana
    options:
      - { value: zamiana, label: zamiana liczb }
      - { value: nawias, label: nawias }
      - { value: po-kolei, label: po kolei }
      - { value: suma, label: najpierw suma }
steps:
  - title: 10 − 3
    text: 'Od paska 10 odcinamy pasek 3. Zostaje **7**.'
    state: { dzialanie: '10-3', wariant: zamiana, krok: 0, jedn: '' }
  - title: Zamieniamy liczby
    text: 'A $3 - 10$? Pasek 10 jest dłuższy niż 3 i wystaje – od 3 nie zabierzesz 10. **Odejmowanie nie jest przemienne.**'
    state: { dzialanie: '10-3', wariant: zamiana, krok: 1, jedn: '' }
  - title: Dwa odejmowania
    text: 'Teraz $10 - 6 - 2$. Czy nawias może stać gdziekolwiek, jak przy dodawaniu?'
    state: { dzialanie: '10-6-2', wariant: nawias, krok: 0, jedn: '' }
  - title: Od lewej do prawej
    text: '$(10 - 6) - 2$: odcinamy 6, potem 2. Zostają **2**.'
    state: { dzialanie: '10-6-2', wariant: nawias, krok: 1, jedn: '' }
  - title: Nawias w złym miejscu
    text: '$10 - (6 - 2)$: najpierw $6 - 2 = 4$, więc odcinamy tylko 4 i zostaje **6**. Inny wynik! **Odejmowanie nie jest łączne.**'
    state: { dzialanie: '10-6-2', wariant: nawias, krok: 2, jedn: '' }
  - title: Wydatki po kolei
    text: 'Ze 100 zł wydajesz 24 zł, potem 36 zł: $100 - 24 = 76$, $76 - 36 = 40$.'
    state: { dzialanie: '100-24-36', wariant: po-kolei, krok: 2, jedn: 'zł' }
  - title: Najpierw zsumuj wydatki
    text: 'Fioletowe paski łączymy w jeden: $24 + 36 = 60$ zł – tyle razem ubyło z portfela.'
    state: { dzialanie: '100-24-36', wariant: suma, krok: 1, jedn: 'zł' }
  - title: Jedno odejmowanie
    text: '$100 - 60 = 40$ zł – ten sam wynik, a odejmujemy tylko raz: $100 - 24 - 36 = 100 - (24 + 36)$.'
    state: { dzialanie: '100-24-36', wariant: suma, krok: 2, jedn: 'zł' }
parts:
  - id: budzet
    name: Odjemna (budżet)
    text: 'Niebieski pasek – liczba, od której odejmujemy (pieniądze na start).'
  - id: wydatek
    name: Odjemnik (wydatek)
    text: 'Fioletowy pasek – to, co odejmujemy. Odcinamy go od prawego końca niebieskiego paska.'
  - id: reszta
    name: Reszta
    text: 'Część niebieskiego paska, która została – to wynik odejmowania (różnica). Różowa ramka pokazuje, czego brakuje.'
  - id: zapis
    name: Zapis
    text: 'Rachunek zapisany linijka po linijce.'
  - id: przyciski
    name: Przyciski
    text: '„Dalej” pokazuje następny krok, „od początku” wraca do pierwszego.'
```

1. **Czy odejmowanie jest przemienne?**
   Porównaj $10 - 3$ oraz $3 - 10$.
   - $10 - 3 = 7$.
   - Czy od 3 jabłek możesz zabrać 10 jabłek? W liczbach naturalnych w ogóle nie da się wykonać $3 - 10$ (a wynik na pewno nie wynosi 7).
   **Odejmowanie NIE jest przemienne!**

2. **Czy odejmowanie jest łączne?**
   Porównaj $(10 - 6) - 2$ oraz $10 - (6 - 2)$:
   - dla $(10 - 6) - 2$: najpierw w nawiasie $10 - 6 = 4$, a potem $4 - 2 = 2$,
   - dla $10 - (6 - 2)$: najpierw w nawiasie $6 - 2 = 4$, a potem $10 - 4 = 6$.
   Dwa zupełnie różne wyniki! **Odejmowanie NIE jest łączne!**

```callout
kind: uwaga
title: Jak sprytnie odejmować kilka wydatków?
text: 'Nie wolno przestawiać liczb w odejmowaniu, ale jest jeden świetny sposób na dwa odejmowania z rzędu! Zamiast odejmować dwie liczby po kolei, możesz **odjąć ich sumę**: $a - b - c = a - (b + c)$.'
```

```derivation
title: 'Przykład – Dwa wydatki ze 100 zł'
intro: 'Ze $100\text{ zł}$ wydajesz najpierw $24\text{ zł}$, a potem $36\text{ zł}$. Zobacz, jak policzyć resztę jednym odejmowaniem:'
steps:
  - label: 'Krok 1 – Zapisanie obu wydatków'
    eq: '100 - 24 - 36'
    op: 'Łączymy oba wydatki w jedną sumę w nawiasie'
    why: 'Zamiast odejmować dwa razy po kolei, możemy najpierw zsumować, ile pieniędzy razem ubyło z portfela.'
  - label: 'Krok 2 – Suma wydatków'
    eq: '100 - (24 + 36)'
    op: 'Obliczamy przyjazną parę w nawiasie ($24 + 36 = 60$)'
    why: 'Cyfry jedności $4$ i $6$ dają $10$, więc od razu powstaje okrągłe $60$.'
  - label: 'Krok 3 – Jedno proste odejmowanie'
    eq: '100 - 60 = 40'
result: 'W portfelu zostaje **$40\text{ zł}$** – ten sam wynik, a odejmujemy tylko raz!'
```

## Twoja kolej

```match
title: Połącz liczby w przyjazne pary dające 100
pairs:
  - { left: '34', right: '66' }
  - { left: '18', right: '82' }
  - { left: '47', right: '53' }
  - { left: '75', right: '25' }
  - { left: '91', right: '9' }
```

```reveal
title: Zadanie 1 – jak młody Gauss
prompt: 'Oblicz w pamięci sumę wszystkich liczb od 1 do 9: $1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9$.'
hint: 'Połącz liczby z brzegów w pary dające 10: (1 + 9), (2 + 8)... Która liczba zostanie bez pary w środku?'
steps:
  - label: 'Krok 1 – Zapisanie całej sumy'
    eq: '1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9'
    op: 'Łączymy liczby z brzegów w przyjazne pary do $10$'
    why: 'Dodawanie jest przemienne i łączne, więc możemy dowolnie przestawiać i grupować składniki.'
  - label: 'Krok 2 – Grupowanie w nawiasy'
    eq: '(1 + 9) + (2 + 8) + (3 + 7) + (4 + 6) + 5'
    op: 'Obliczamy każdą parę w nawiasie'
    why: 'Każda z czterech par daje dokładnie $10$, a środkowa piątka zostaje bez pary.'
  - label: 'Krok 3 – Dodanie dziesiątek i piątki'
    eq: '10 + 10 + 10 + 10 + 5'
    op: 'Sumujemy cztery dziesiątki ($40$) i dodajemy $5$'
    why: 'Okrągłe dziesiątki liczy się w głowie błyskawicznie.'
  - eq: '40 + 5 = 45'
result: '**Odpowiedź:** Suma wynosi **$45$**.'
```

```reveal
title: Zadanie 2 – duże okrągłe sumy
prompt: |
  Oblicz sprytnie w pamięci:
  (a) $125 + 340 + 75 + 160$,
  (b) $299 + 458 + 1 + 42$.
hint: 'W obu przykładach szukaj par, które dają pełne setki.'
steps:
  - label: 'Podpunkt (a) – Szukanie przyjaznych par'
    eq: '125 + 340 + 75 + 160'
    op: 'Łączymy $125$ z $75$ oraz $340$ ze $160$'
    why: 'Końcówki $25 + 75 = 100$ i $40 + 60 = 100$ dają pełne setki.'
  - eq: '(125 + 75) + (340 + 160)'
    op: 'Obliczamy każdą parę w nawiasie'
    why: 'Otrzymujemy dwie proste, okrągłe liczby: $200$ i $500$.'
  - eq: '200 + 500 = 700'
    op: 'Przechodzimy do podpunktu (b)'
    why: 'Tutaj również szukamy par dopełniających się do pełnych setek.'
  - label: 'Podpunkt (b) – Szukanie przyjaznych par'
    eq: '299 + 458 + 1 + 42'
    op: 'Łączymy $299$ z $1$ oraz $458$ z $42$'
    why: 'Liczbie $299$ brakuje tylko $1$ do $300$, a $58 + 42 = 100$ dopełnia $458$ do $500$.'
  - eq: '(299 + 1) + (458 + 42)'
    op: 'Obliczamy każdą parę w nawiasie'
    why: 'Zamieniamy długą sumę na proste dodawanie pełnych setek.'
  - eq: '300 + 500 = 800'
result: '**Odpowiedź:** (a) **$700$**, (b) **$800$**.'
```

```reveal
title: Zadanie 3 – wydatki z budżetu
prompt: 'Pola dostała 200 zł na zakupy szkolne. Wydała 47 zł na plecak, 68 zł na buty na WF i 53 zł na przybory. Ile pieniędzy jej zostało? Policz sprytnie.'
hint: 'Zsumuj wszystkie wydatki, najpierw łącząc 47 i 53 w przyjazną parę, a dopiero potem odejmij całość od 200.'
steps:
  - label: 'Krok 1 – Suma wszystkich wydatków'
    eq: '47\text{ zł} + 68\text{ zł} + 53\text{ zł}'
    op: 'Łączymy przyjazną parę $47$ i $53$ w nawias'
    why: 'Cyfry jedności $7$ i $3$ dają $10$, więc $47 + 53 = 100$ – pełna setka!'
  - eq: '(47 + 53) + 68'
    op: 'Obliczamy nawias ($47 + 53 = 100$) i dodajemy $68$'
    why: 'Do setki bardzo łatwo dodać dowolną liczbę dwucyfrową.'
  - eq: '100 + 68 = 168\text{ zł}'
    op: 'Odejmujemy łączne wydatki od $200\text{ zł}$'
    why: 'Różnica powie nam, ile pieniędzy zostało Poli po zakupach.'
  - label: 'Krok 2 – Ile pieniędzy zostało Poli?'
    eq: '200\text{ zł} - 168\text{ zł} = 32\text{ zł}'
result: '**Odpowiedź:** Poli zostało **$32\text{ zł}$**.'
```

## Sprawdź się

```quiz
title: Przemienność i łączność
questions:
  - question: 'Ile wynosi suma 46 + 89 + 54 + 11?'
    options:
      - text: '200'
        correct: true
      - text: '190'
        feedback: 'Sprawdź pary: 46 + 54 = 100 oraz 89 + 11 = 100.'
      - text: '210'
      - text: '180'
    explanation: |
      Łączymy składniki w przyjazne pary dające po $100$:

      $$
      (46 + 54) + (89 + 11)
      $$

      Dodajemy obie setki:

      $$
      100 + 100 = 200
      $$
  - question: 'Która równość ilustruje łączność dodawania?'
    options:
      - text: '(18 + 25) + 75 = 18 + (25 + 75)'
        correct: true
      - text: '18 + 25 = 25 + 18'
        feedback: 'To przemienność dodawania (zamiana kolejności dwóch składników).'
      - text: '(30 − 10) − 5 = 30 − (10 − 5)'
        feedback: 'Ta równość jest fałszywa: lewa strona to 15, a prawa to 25.'
      - text: '18 + 0 = 18'
    explanation: 'Łączność pozwala zmienić sposób grupowania (położenie nawiasów) bez zmiany sumy.'
  - question: 'Ile to jest 500 − 137 − 63?'
    options:
      - text: '300'
        correct: true
      - text: '426'
        feedback: 'Uwaga! Nie odejmuj 63 od 137! Obie liczby są odejmowane od 500, więc razem odejmujemy 137 + 63 = 200.'
      - text: '310'
        feedback: '137 + 63 = 200, a 500 − 200 = 300.'
      - text: '200'
    explanation: |
      Zamiast odejmować dwa razy po kolei, odejmujemy sumę obu liczb:

      $$
      500 - (137 + 63)
      $$

      Najpierw dodajemy w nawiasie ($137 + 63 = 200$), a potem odejmujemy:

      $$
      500 - 200 = 300
      $$
  - question: 'Które wyrażenie NIE jest równe 120 − 40 − 15?'
    options:
      - text: '120 − (40 − 15)'
        correct: true
      - text: '(120 − 40) − 15'
        feedback: 'To dokładnie ta sama kolejność od lewej: 80 − 15 = 65.'
      - text: '120 − (40 + 15)'
        feedback: 'Odjęcie 40 i potem 15 to tyle samo co odjęcie ich sumy 55: 120 − 55 = 65.'
      - text: '120 − 15 − 40'
        feedback: 'Jeśli najpierw wydasz 15 zł, a potem 40 zł, ubędzie tyle samo co w odwrotnej kolejności (65 zł).'
    explanation: |
      Licząc od lewej do prawej, dostajemy:

      $$
      120 - 40 - 15 = 65
      $$

      Natomiast po wstawieniu nawiasu najpierw obliczamy $40 - 15 = 25$:

      $$
      120 - 25 = 95
      $$

      Wyniki są różne ($65 \neq 95$), więc to wyrażenie nie jest równe wyjściowemu.
  - question: 'Oblicz sprytnie sumę 10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90.'
    options:
      - text: '450'
        correct: true
      - text: '400'
        feedback: 'Nie zapomnij o 50 w samym środku!'
      - text: '500'
        feedback: 'Mamy cztery pary po 100 i jedną pięćdziesiątkę.'
      - text: '440'
    explanation: |
      Łączymy liczby z obu końców w cztery pary po $100$, a w środku zostaje $50$:

      $$
      (10 + 90) + (20 + 80) + (30 + 70) + (40 + 60) + 50
      $$

      Cztery setki dają $400$, więc na koniec dodajemy jeszcze $50$:

      $$
      400 + 50 = 450
      $$
```

## Podsumowanie

- **Przemienność dodawania** ($a + b = b + a$) pozwala zamieniać kolejność składników.
- **Łączność dodawania** ($(a + b) + c = a + (b + c)$) pozwala dowolnie grupować składniki w nawiasy.
- Szukaj **przyjaznych par** dopełniających się do 10, 100 lub 1000 – rachunki stają się błyskawiczne!
- **Odejmowanie nie jest ani przemienne, ani łączne.** Jeśli jednak odejmujesz kilka liczb po kolei, możesz dodać je do siebie i odjąć ich sumę: $a - b - c = a - (b + c)$.
