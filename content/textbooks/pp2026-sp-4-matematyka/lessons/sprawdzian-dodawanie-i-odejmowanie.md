---
title: 'Sprawdzian: dodawanie i odejmowanie'
requirements: ["kl4-6.1.9", "kl4-6.1.12", "kl4-6.1.14", "kl4-6.1.37"]
minutes: 45
status: szkic
goals:
  - sprawdzisz swoją sprawność w dodawaniu i odejmowaniu w pamięci oraz pisemnie,
  - zastosujesz przemienność, łączność, działania odwrotne i szacowanie w zadaniach mieszanych,
  - rozwiążesz wieloetapowe zadanie tekstowe z porównywaniem różnicowym i sprawdzeniem sensu wyniku.
keywords: [sprawdzian, dodawanie, odejmowanie, słupek, sprytne liczenie, szacowanie, zadania tekstowe]
---

## Jak korzystać ze sprawdzianu

Przed Tobą sprawdzian podsumowujący cały rozdział o dodawaniu i odejmowaniu. Traktuj go jak trening bez stresu – pokaże dokładnie, które umiejętności działają bezbłędnie, a nad czym jeszcze warto popracować.

```callout
kind: wskazowka
title: Zasady pracy ze sprawdzianem
text: 'Przygotuj kartkę w kratkę i długopis. Rozwiąż najpierw wszystkie zadania **samodzielnie** (około 35–40 minut). Przy rachunkach pisemnych zapisuj słupki czytelnie, po jednej cyfrze w kratce, a na końcu sprawdzaj wyniki dodawaniem i szacowaniem.'
```

## Część I – zadania testowe

W siedmiu pierwszych pytaniach jest jedna poprawna odpowiedź, a w ostatnim – więcej niż jedna.

```quiz
title: Sprawdzian – część testowa (8 pytań)
questions:
  - question: 'Ile wynosi wynik działania 63 + 29 − 18?'
    options:
      - text: '74'
        correct: true
      - text: '76'
        feedback: 'Policz po kolei: najpierw $63 + 29 = 92$, a potem $92 - 18 = 74$.'
      - text: '64'
        feedback: '63 + 29 to 92 (nie 82).'
      - text: '84'
    explanation: |
      Liczymy od lewej do prawej. Najpierw dodajemy $29$ jako $30 - 1$:

      $$
      63 + 30 - 1 = 92
      $$

      Następnie odejmujemy $18$ jako $20 - 2$:

      $$
      92 - 20 + 2 = 74
      $$
  - question: 'Ile wynosi suma 4875 + 2649 obliczona pisemnie?'
    options:
      - text: '7524'
        correct: true
      - text: '6524'
        feedback: 'Pamiętaj o przeniesieniu 1 z kolumny setek do tysięcy!'
      - text: '7424'
        feedback: 'W setkach: 8 + 6 + 1 (z przeniesienia) = 15.'
      - text: '7514'
        feedback: 'W dziesiątkach: 7 + 4 + 1 (z przeniesienia) = 12.'
    explanation: |
      Dodajemy kolumnami od prawej strony, pamiętając o przeniesieniach:

      - jedności: $5 + 9 = 14$ (zapisujemy $4$, przenosimy $+1$),
      - dziesiątki: $7 + 4 + 1 = 12$ (zapisujemy $2$, przenosimy $+1$),
      - setki: $8 + 6 + 1 = 15$ (zapisujemy $5$, przenosimy $+1$),
      - tysiące: $4 + 2 + 1 = 7$.

      $$
      4875 + 2649 = 7524
      $$
  - question: 'Ile wynosi różnica 6004 − 1738?'
    options:
      - text: '4266'
        correct: true
      - text: '5734'
        feedback: 'Nie odwracaj odejmowania w kolumnach! Rozmieniamy tysiąc przez zera.'
      - text: '4366'
        feedback: 'Sprawdź dodawaniem: 4366 + 1738 = 6104 – o 100 za dużo.'
      - text: '4276'
        feedback: 'Sprawdź dodawaniem: 4276 + 1738 = 6014.'
    explanation: |
      Rozmieniamy tysiąc przez zera i otrzymujemy $5\text{T}$, $9\text{S}$, $9\text{D}$, $14\text{J}$. Odejmujemy w kolejnych kolumnach:

      - jedności: $14 - 8 = 6$,
      - dziesiątki: $9 - 3 = 6$,
      - setki: $9 - 7 = 2$,
      - tysiące: $5 - 1 = 4$.

      $$
      6004 - 1738 = 4266
      $$
  - question: 'Jak najwygodniej obliczyć sumę 273 + 189 + 27 + 111?'
    options:
      - text: '(273 + 27) + (189 + 111) = 300 + 300 = 600'
        correct: true
      - text: '(273 + 189) + (27 + 111) = 462 + 138 = 590'
        feedback: 'Oprócz tego, że nie jest to najprostsze grupowanie, 462 + 138 to 600, nie 590.'
      - text: '(273 + 111) + (189 + 27) = 384 + 216 = 500'
        feedback: '384 + 216 = 600, a pary do 300 dają wynik bez wysiłku.'
      - text: 'Nie wolno zmieniać kolejności składników.'
        feedback: 'Dodawanie jest przemienne i łączne!'
    explanation: |
      Korzystamy z przemienności i łączności dodawania, łącząc składniki w przyjazne pary dające $300$:

      $$
      (273 + 27) + (189 + 111)
      $$

      Dodajemy obie pary:

      $$
      300 + 300 = 600
      $$
  - question: 'Książka przyrodnicza ma 216 stron – to o 48 stron mniej niż ma album o kosmosie. Ile stron ma album o kosmosie?'
    options:
      - text: '264'
        correct: true
      - text: '168'
        feedback: 'Uważaj na szyk zdania! To książka ma mniej stron (216), więc album jest grubszy.'
      - text: '254'
        feedback: 'Sprawdź dodawanie: dodajemy $50$ i odejmujemy $2$, więc $216 + 48 = 264$.'
      - text: '262'
    explanation: 'Album ma o 48 stron więcej niż książka: 216 + 48 = 264 strony.'
  - question: 'Jaka liczba kryje się w okienku: 840 − ☐ = 365?'
    options:
      - text: '475'
        correct: true
      - text: '1205'
        feedback: 'Sprawdź podstawieniem: od 840 nie można odjąć 1205, żeby dostać 365!'
      - text: '525'
        feedback: 'Sprawdź dodawaniem: 525 + 365 = 890 ≠ 840.'
      - text: '485'
    explanation: '840 to całość, więc brakującą część (odjemnik) liczymy odejmowaniem: 840 − 365 = 475.'
  - question: 'Które z poniższych oszacowań najlepiej pasuje do różnicy 7914 − 2089?'
    options:
      - text: 'ok. 6000'
        correct: true
      - text: 'ok. 5000'
        feedback: '7914 ≈ 8000, a 2089 ≈ 2000; 8000 − 2000 = 6000.'
      - text: 'ok. 10 000'
        feedback: 'Tu dodano liczby zamiast je odjąć.'
      - text: 'ok. 4000'
    explanation: 'Zaokrąglamy do tysięcy: 8000 − 2000 = 6000 (dokładny wynik to 5825).'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Różnica liczb 5000 i 1642 jest równa różnicy liczb 4999 i 1641.'
        correct: true
      - text: 'Jeśli z 200 zł wydasz 63 zł i 37 zł, to zostanie Ci 100 zł.'
        correct: true
      - text: 'W zapisie 120 + 50 = 170 + 30 = 200 znak równości został użyty poprawnie.'
        feedback: '120 + 50 = 170, a 170 + 30 = 200 – to fałszywa równość!'
      - text: 'Jeśli w działaniu ☐ − 55 = 140 szukamy ukrytej liczby, musimy wykonać dodawanie 140 + 55.'
        correct: true
    explanation: 'Odjęcie 1 od obu liczb nie zmienia różnicy; 63 + 37 = 100; odjemną (całość) znajdujemy dodawaniem.'
```

## Część II – zadania otwarte

Rozwiąż zadania na kartce, zapisując pełne rachunki, plan i odpowiedź słowną. Dopiero potem sprawdź rozwiązanie wzorcowe.

```reveal
title: Zadanie 1 – słupek, szacowanie i sprawdzenie
prompt: |
  (a) Oszacuj wynik odejmowania $7015 - 2869$, zaokrąglając liczby do tysięcy.
  (b) Oblicz to odejmowanie pisemnie w słupku.
  (c) Sprawdź wynik dodawaniem pisemnym i oceń, czy zgadza się z oszacowaniem.
hint: 'W odejmowaniu pisemnym w kolumnie setek stoi zero – pamiętaj o rozmienieniu z rzędu tysięcy!'
steps:
  - label: 'Podpunkt (a) – Oszacowanie do pełnych tysięcy'
    text: 'Zaokrąglamy obie liczby: $7015 \approx 7000$ oraz $2869 \approx 3000$.'
    eq: '7000 - 3000 = 4000'
    op: 'Przechodzimy do dokładnego odejmowania pisemnego (podpunkt b)'
    why: 'Oszacowanie ($4000$) od razu podpowiada, w jakiej okolicy powinien leżeć dokładny wynik.'
  - label: 'Podpunkt (b) – Kolumna jedności'
    text: 'Ponieważ $5 < 9$, rozmieniamy $1$ dziesiątkę – zostaje $0\text{D}$, a w jednościach mamy $15\text{J}$.'
    eq: '15 - 9 = 6'
    op: 'Przechodzimy do kolumny dziesiątek'
    why: 'W dziesiątkach zostało $0\text{D}$, a musimy odjąć $6\text{D}$, więc trzeba rozmienić z wyższych rzędów.'
  - label: 'Podpunkt (b) – Kolumna dziesiątek (przez zero w setkach)'
    text: 'W setkach stoi $0\text{S}$, więc rozmieniamy $1\text{T}$ (zostaje $6\text{T}$) na $10\text{S}$, a potem $1\text{S}$ (zostaje $9\text{S}$) na $10\text{D}$.'
    eq: '10 - 6 = 4'
    op: 'Odejmujemy w kolumnach setek i tysięcy'
    why: 'Po rozmienieniu zostały nam $9\text{S}$ oraz $6\text{T}$.'
  - label: 'Podpunkt (b) – Setki, tysiące i wynik odejmowania'
    text: 'W setkach mamy $9 - 8 = 1$, a w tysiącach $6 - 2 = 4$.'
    eq: '7015 - 2869 = 4146'
    op: 'Sprawdzamy wynik dodawaniem pisemnym (podpunkt c)'
    why: 'Dodawanie jest działaniem odwrotnym do odejmowania – jeśli suma da $7015$, obliczenia są bezbłędne.'
  - label: 'Podpunkt (c) – Sprawdzenie dodawaniem'
    eq: '4146 + 2869 = 7015'
    note: 'Zgadza się! Wynik $4146$ jest bardzo bliski oszacowaniu $4000$.'
result: '(a) Oszacowanie: ok. **$4000$**; (b) dokładna różnica: **$4146$**; (c) sprawdzenie: $4146 + 2869 = 7015$, wynik zgadza się z oszacowaniem.'
answer: '*Sprawdź siebie*: Czy w kolumnie dziesiątek udało się pamiętać, że z $1$ dziesiątki zostało $0$ przed rozmienieniem z tysięcy?'
```

```reveal
title: Zadanie 2 – sprytne rachowanie i zagadka liczbowa
prompt: |
  (a) Oblicz sprytnie bez słupka: $45 + 178 + 55 + 122$ oraz $600 - 147 - 53$.
  (b) Pola pomyślała pewną liczbę, dodała do niej 36, potem odjęła 19 i otrzymała 82. Jaką liczbę pomyślała Pola? Zapisz sprawdzenie.
hint: 'W (a) połącz składniki w przyjazne pary, a przy dwóch odejmowaniach odejmij ich sumę. W (b) cofaj maszynę od 82.'
steps:
  - label: 'Podpunkt (a) – Pierwszy rachunek (przyjazne pary)'
    eq: '45 + 178 + 55 + 122'
    op: 'Łączymy składniki w pary dające pełne setki'
    why: 'Dodawanie jest przemienne i łączne, więc możemy zamienić kolejność liczb.'
  - eq: '(45 + 55) + (178 + 122)'
    op: 'Dodajemy liczby w nawiasach'
    why: '$45 + 55 = 100$, a $178 + 122 = 300$.'
  - eq: '100 + 300 = 400'
  - label: 'Podpunkt (a) – Drugi rachunek (odejmowanie sumy)'
    eq: '600 - 147 - 53'
    op: 'Odejmujemy sumę liczb $147$ i $53$'
    why: 'Zamiast odejmować dwa razy po kawałku, łatwiej dodać $147 + 53 = 200$ i odjąć raz.'
  - eq: '600 - (147 + 53)'
    op: 'Obliczamy sumę w nawiasie i odejmujemy od $600$'
    why: 'Odjęcie pełnej dwusetki od $600$ wykonujemy w sekundę.'
  - eq: '600 - 200 = 400'
  - label: 'Podpunkt (b) – Cofamy odjęcie 19'
    text: 'Cofamy działania od końca – przed odjęciem $19$ liczba była o $19$ większa:'
    eq: '82 + 19 = 101'
    op: 'Cofamy dodanie $36$'
    why: 'Działaniem odwrotnym do dodania $36$ jest odjęcie $36$.'
  - label: 'Podpunkt (b) – Cofamy dodanie 36'
    eq: '101 - 36 = 65'
    op: 'Sprawdzamy wynik od początku'
    why: 'Podstawienie liczby $65$ do polecenia daje pewność, że nie popełniono błędu w kolejności.'
  - label: 'Podpunkt (b) – Sprawdzenie'
    text: 'Dodajemy $36$ ($65 + 36 = 101$), a następnie odejmujemy $19$:'
    eq: '101 - 19 = 82'
result: '(a) Oba wyniki są równe **$400$**; (b) Pola pomyślała o liczbie **$65$**.'
answer: '*Sprawdź siebie*: Czy w (b) udało się odwrócić oba znaki we właściwej kolejności (najpierw $+19$, potem $-36$)?'
```

```reveal
title: Zadanie 3 – festyn szkolny (zadanie tekstowe z planem)
prompt: 'Na szkolny festyn upieczono trzy rodzaje babeczek. Babeczek czekoladowych było 145 – to o 28 mniej niż babeczek waniliowych. Babeczek malinowych było o 37 mniej niż waniliowych. Na festynie sprzedano 390 babeczek. Ile babeczek zostało po festynie? Zapisz plan rozwiązania, obliczenia i pełną odpowiedź.'
hint: 'Uważaj na drugie zdanie! Których babeczek było więcej: czekoladowych czy waniliowych? Narysuj trzy paski!'
steps:
  - label: 'Krok 1 – Liczba babeczek waniliowych'
    text: 'Czekoladowych ($145$) było o $28$ mniej niż waniliowych, więc **waniliowych było więcej** o $28$.'
    eq: '145 + 28 = 173'
    op: 'Obliczamy liczbę babeczek malinowych'
    why: 'Malinowych było o $37$ mniej niż waniliowych, więc odejmujemy $37$ od $173$.'
  - label: 'Krok 2 – Liczba babeczek malinowych'
    eq: '173 - 37 = 136'
    op: 'Dodajemy babeczki czekoladowe i waniliowe'
    why: 'Zliczamy wszystkie upieczone babeczki w dwóch wygodnych krokach.'
  - label: 'Krok 3 – Suma babeczek czekoladowych i waniliowych'
    eq: '145 + 173 = 318'
    op: 'Dodajemy babeczki malinowe'
    why: 'Otrzymamy łączną liczbę wszystkich babeczek przygotowanych na festyn.'
  - label: 'Krok 4 – Łączna liczba upieczonych babeczek'
    eq: '318 + 136 = 454'
    op: 'Odejmujemy $390$ sprzedanych babeczek'
    why: 'Różnica wskaże, ile babeczek zostało na stoisku po festynie.'
  - label: 'Krok 5 – Babeczki, które zostały'
    eq: '454 - 390 = 64'
    note: 'Sprawdzenie oszacowaniem: $150 + 170 + 140 = 460$, a $460 - 390 = 70$ (blisko $64$ – wynik ma sens!).'
result: 'Po festynie zostały **$64$ babeczki**.'
answer: '*Sprawdź siebie*: Czy w kroku 1 dodano $28$ (zamiast odjąć)? Czy na końcu odjęto sprzedane $390$ babeczek?'
```

## Co warto powtórzyć?

Sprawdź swoje rozwiązania i zobacz, do której lekcji wrócić, gdyby jakaś część sprawiła kłopot:

| Jeśli pomyłka dotyczyła... | Wróć do lekcji |
|---|---|
| liczenia w głowie liczb z 8 lub 9 na końcu | Dodawanie i odejmowanie w pamięci |
| poprawnego używania znaku równości w krokach | Rachunki z zapisem obliczeń pośrednich |
| wyrównania kolumn lub przeniesień w słupku | Dodawanie pisemne – słupki i wymiana |
| rozmieniania dziesiątek i przechodzenia przez zera | Odejmowanie pisemne – rozmienianie dziesiątki |
| grupowania składników w przyjazne pary | Sprytne dodawanie: przemienność i łączność |
| zadań-pułapek ze słowami „więcej” i „mniej” | O ile więcej? O ile mniej? |
| szukania liczby w okienku i cofania działań | Ukryta liczba – działania odwrotne |
| oceniania sensu wyniku bez dokładnego liczenia | Szacowanie wyników – czy to ma sens? |
| układania planu wieloetapowego zadania | Zadanie tekstowe krok po kroku: rysunek, plan, sprawdzenie |

Świetna robota! Masz już solidne fundamenty z dodawania i odejmowania – czas na kolejny rozdział: mnożenie i dzielenie.
