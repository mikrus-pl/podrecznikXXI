---
title: 'Wykresy zależności w czasie: droga, płace, koszty życia i inflacja'
requirements: ["kl7-8.4.1", "kl7-8.4.3"]
minutes: 45
status: szkic
goals:
  - 'wskażesz wiarygodne źródła danych publicznych (np. GUS, NBP, IMGW) i ocenisz rzetelność informacji znalezionych w sieci,'
  - 'zinterpretujesz wykres zależności drogi od czasu (postój, powrót, porównanie prędkości),'
  - 'wyjaśnisz, czym jest inflacja i dlaczego spadek inflacji z 12% do 4% nie oznacza spadku cen w sklepach,'
  - 'porównasz wzrost wynagrodzeń z inflacją, aby ocenić zmianę siły nabywczej pieniądza.'
keywords: [wykres zależności, wiarygodność danych, GUS, NBP, IMGW, wykres drogi od czasu, inflacja, dezinflacja, deflacja, siła nabywcza]
---

## Nagłówek, który potrafi zmylić każdego

Otwierasz portal informacyjny i widzisz wielki tytuł: **„Inflacja spadła z 12% do 4%! Dobra wiadomość dla portfeli!”**. Pod artykułem natychmiast pojawiają się komentarze: „To jakim cudem bułki i bilety wciąż są droższe niż rok temu? Wykres kłamie!”.

Czy wykres rzeczywiście kłamie? Nie – ale wielu czytelników myli **poziom cen** z **tempem wzrostu cen**. Podobne pułapki czyhają na wykresach wycieczek rowerowych, rachunków za prąd czy wynagrodzeń. W tej lekcji nauczysz się czytać wykresy zmian w czasie jak uważny analityk – i zawsze pytać, skąd w ogóle wzięły się liczby!

## Skąd brać wiarygodne dane?

Zanim wyciągniesz jakikolwiek wniosek z tabeli lub wykresu, sprawdź jego **źródło**. W internecie pełno jest grafik bez autora, z nieznanego okresu albo przygotowanych specjalnie po to, by sprzedać jakiś produkt.

| wiarygodna instytucja | pełna nazwa | jakie dane tam znajdziesz? |
|---|---|---|
| **GUS** | Główny Urząd Statystyczny | inflacja, średnie i mediany wynagrodzeń, ceny towarów, liczba ludności |
| **NBP** | Narodowy Bank Polski | kursy walut, stopy procentowe, raporty o inflacji i kredytach |
| **IMGW** | Instytut Meteorologii i Gospodarki Wodnej | temperatury, sumy opadów, poziomy rzek, dane klimatyczne |
| **Eurostat** | Urząd Statystyczny Unii Europejskiej | porównania gospodarcze, cenowe i środowiskowe krajów UE |

```callout
kind: wskazowka
title: 'Cztery pytania kontrolne przed zaufaniem danym'
text: |-
  Zanim uwierzysz wykresowi z sieci lub gazety, sprawdź:
  1. **Kto** zebrał i opublikował dane (czy podano oficjalne źródło)?
  2. **Z jakiego okresu** pochodzą (czy nie są sprzed kilku lat)?
  3. **Czy jasno podano jednostki i skale** na obu osiach?
  4. **Czy autor ma interes**, żeby pokazać zjawisko w szczególnie korzystnym albo alarmującym świetle?
```

## Wykres drogi od czasu – opowieść zapisana łamaną linią

Wyobraź sobie wycieczkę rowerową Zuzi. Na osi poziomej zaznaczono **czas od wyjazdu z domu** (w godzinach), a na osi pionowej – **odległość od domu** (w kilometrach). Spójrz na punkty jej trasy:

| czas od startu $t$ | $0\ \text{h}$ | $1\ \text{h}$ | $1{,}5\ \text{h}$ | $2{,}5\ \text{h}$ | $4\ \text{h}$ |
|---:|---:|---:|---:|---:|---:|
| odległość od domu $s$ | $0\ \text{km}$ | $15\ \text{km}$ | $15\ \text{km}$ | $35\ \text{km}$ | $0\ \text{km}$ |

Gdy połączysz te punkty odcinkami, zobaczysz całą historię wycieczki bez ani jednego słowa opisu:
1. **Od $0\ \text{h}$ do $1\ \text{h}$:** linia wznosi się od $0$ do $15\ \text{km}$. Zuzia oddala się od domu ze średnią prędkością $\frac{15\ \text{km}}{1\ \text{h}} = 15\ \text{km/h}$.
2. **Od $1\ \text{h}$ do $1{,}5\ \text{h}$:** odcinek jest **poziomy** – czas płynie ($30$ minut), a odległość nie zmienia się ($15\ \text{km}$). To **postój** (np. przerwa na odpoczynek)!
3. **Od $1{,}5\ \text{h}$ do $2{,}5\ \text{h}$:** linia wznosi się **bardziej stromo** niż wcześniej – w $1$ godzinę Zuzia pokonuje aż $35 - 15 = 20\ \text{km}$ (prędkość $20\ \text{km/h}$).
4. **Od $2{,}5\ \text{h}$ do $4\ \text{h}$:** linia **opada** z $35\ \text{km}$ do $0\ \text{km}$ – Zuzia wraca do domu! Ponieważ pokonała $35\ \text{km}$ w $1{,}5\ \text{h}$, jechała jeszcze szybciej (ok. $23{,}3\ \text{km/h}$), a łączny dystans całej wycieczki wyniósł $35 + 35 = 70\ \text{km}$!

```callout
kind: zapamietaj
title: 'Jak błyskawicznie czytać wykres odległości od czasu?'
text: |-
  - **Odcinek wznoszący się:** oddalanie się od punktu startu.
  - **Odcinek poziomy:** **postój** (prędkość wynosi $0$).
  - **Odcinek opadający:** **powrót** w stronę punktu startu (uwaga: to nie znaczy, że rower jedzie z górki!).
  - **Nachylenie (stromość) odcinka:** im bardziej stromy odcinek (w górę lub w dół), tym **większa prędkość**! Jeśli na jednym wykresie widać dwie osoby, szybciej jedzie ta, której linia jest bardziej stroma.
```

## Płace, koszty życia i wielka pułapka inflacji

Teraz wróćmy do naszego nagłówka z początku lekcji. Czym właściwie jest **inflacja**?

```callout
kind: definicja
title: 'Inflacja'
text: |-
  **Inflacja** to ogólny wzrost poziomu cen towarów i usług w gospodarce w pewnym okresie (najczęściej podawany w procentach w skali roku). Gdy inflacja wynosi $5\%$, oznacza to, że przeciętny „koszyk zakupów” (żywność, energia, transport, usługi) podrożał w ciągu roku średnio o $5\%$.
```

Prześledź krok po kroku, co dzieje się z ceną koszyka zakupów, gdy inflacja „spada” z $12\%$ do $4\%$!

```scene
model: matematyka/punkty-procentowe
title: Poziom cen a tempo ich wzrostu
caption: 'Górny wykres to cena tego samego koszyka zakupów w kolejnych latach (oś od zera), dolny – inflacja, czyli tempo wzrostu cen w danym roku. Kliknij słupek albo przesuń suwak lat.'
height: 460
params: { tryb: zmiany, start: 100, zmiany: '12;4', kolumny: 'rok 1;rok 2;rok 3;rok 4', tempo: true, nazwaTempa: inflacja }
controls:
  - id: zmiany
    label: Inflacja w kolejnych latach
    type: choice
    value: '12;4'
    options:
      - { value: '12;4', label: '12%, potem 4%' }
      - { value: '12;4;-2', label: '12%, 4%, potem −2%' }
  - { id: etap, label: Pokaż lata, type: slider, min: 0, max: 3, step: 1, value: 2 }
steps:
  - title: 'Rok 1: koszyk za 100 zł'
    text: 'Przykładowy koszyk zakupów kosztuje $100\ \text{zł}$. Górny wykres pokaże **poziom cen**, dolny – **inflację**, czyli tempo ich wzrostu.'
    focus: poziom
    state: { zmiany: '12;4', etap: 0 }
  - title: 'Rok 2: inflacja 12%'
    text: 'Ceny rosną o $12\%$: $100 \cdot 1{,}12 = 112\ \text{zł}$. Na dolnym wykresie słupek $12\%$.'
    focus: zmiana
    state: { zmiany: '12;4', etap: 1 }
  - title: 'Rok 3: inflacja spada do 4%'
    text: 'Słupek inflacji maleje z $12\%$ do $4\%$ – to spadek o $8$ punktów procentowych…'
    focus: tempo
    state: { zmiany: '12;4', etap: 2 }
  - title: …a ceny dalej rosną
    text: '…ale słupek ceny **rośnie**: $112 \cdot 1{,}04 = 116{,}48\ \text{zł}$. Spadek dodatniej inflacji (dezinflacja) to wolniejszy wzrost cen, a nie ich spadek.'
    focus: poziom
    state: { zmiany: '12;4', etap: 2 }
  - title: Wzrost liczony od nowej ceny
    text: 'W roku 3 cztery procent liczymy już od $112\ \text{zł}$, a nie od $100\ \text{zł}$ – stąd $4{,}48\ \text{zł}$. Po dwóch latach koszyk jest droższy o $16{,}48\%$.'
    focus: baza
    state: { zmiany: '12;4', etap: 2 }
  - title: Kiedy ceny spadają?
    text: 'Dopiero przy ujemnej inflacji – **deflacji**. Przy $-2\%$ w roku 4: $116{,}48 \cdot 0{,}98 \approx 114{,}15\ \text{zł}$.'
    focus: tempo
    state: { zmiany: '12;4;-2', etap: 3 }
parts:
  - id: poziom
    name: Poziom cen
    text: 'Cena tego samego koszyka w kolejnych latach.'
  - id: zmiana
    name: Wzrost ceny
    text: 'O ile złotych koszyk podrożał (albo potaniał) w danym roku.'
  - id: baza
    name: Baza 100%
    text: 'Inflację w danym roku liczymy od ceny z poprzedniego roku.'
  - id: mnoznik
    name: Mnożniki
    text: 'Inflacja $12\%$ to mnożenie przez $1{,}12$, a $4\%$ – przez $1{,}04$.'
  - id: tempo
    name: Inflacja (tempo)
    text: 'Procentowy wzrost cen w danym roku. Gdy maleje, ale jest dodatnia, ceny dalej rosną – tylko wolniej.'
```

```steps
title: 'Co naprawdę oznacza spadek inflacji z 12% do 4%?'
steps:
  - icon: '🛒'
    title: 'Rok 1 (punkt wyjścia)'
    text: 'Przykładowy koszyk zakupów kosztuje dokładnie **$100\ \text{zł}$**.'
  - icon: '📈'
    title: 'Rok 2 – inflacja wynosi 12%'
    text: 'Ceny rosną o $12\%$, więc ten sam koszyk kosztuje teraz $100 \cdot 1{,}12 = 112\ \text{zł}$.'
  - icon: '📊'
    title: 'Rok 3 – inflacja spada z 12% do 4%'
    text: 'Inflacja nadal jest **dodatnia** ($+4\%$), więc ceny znów rosną – tylko wolniej! Koszyk kosztuje teraz $112 \cdot 1{,}04 = 116{,}48\ \text{zł}$.'
  - icon: '💡'
    title: 'Kluczowy wniosek!'
    text: 'Spadek dodatniej inflacji (nazywany **dezinflacją**) **NIE oznacza spadku cen**! Ceny wciąż rosną, tyle że w wolniejszym tempie. Żeby ceny naprawdę spadały, inflacja musiałaby być **ujemna** (zjawisko to nazywa się **deflacją**, np. $-2\%$).'
done: 'Już żaden nagłówek Cię nie zmyli!'
```

A jak porównywać wykres **wynagrodzeń** z wykresem **kosztów życia (inflacji)**? Wyobraź sobie, że Twoja pensja wzrosła w ciągu roku o $5\%$, ale w tym samym czasie inflacja (wzrost cen) wyniosła $8\%$. Choć na koncie pojawia się większa liczba złotówek, za całą pensję możesz kupić **mniej towarów niż rok wcześniej** – spadła tzw. **realna siła nabywcza**! Natomiast jeśli płace rosną szybciej niż inflacja (np. płace $+7\%$, inflacja $+3\%$), to siła nabywcza rośnie i stać Cię na więcej.

## Poćwicz w praktyce

```match
title: 'Połącz zjawisko z jego poprawną interpretacją'
pairs:
  - { left: 'Poziomy odcinek na wykresie odległości od czasu', right: 'postój (brak zmiany odległości)' }
  - { left: 'Bardziej stromy odcinek wykresu drogi od czasu', right: 'większa prędkość poruszania się' }
  - { left: 'Spadek inflacji z 10% do 3%', right: 'ceny nadal rosną, ale wolniej (dezinflacja)' }
  - { left: 'Ujemna inflacja, np. −2%', right: 'przeciętny poziom cen spada (deflacja)' }
  - { left: 'Płace rosną o 4%, a inflacja wynosi 7%', right: 'spadek siły nabywczej (za pensję kupimy mniej)' }
```

```reveal
title: 'Zadanie 1 – analiza trasy biegacza'
prompt: 'Biegacz oddalał się od stadionu. W tabeli zapisano jego odległość od stadionu co $15$ minut: $0\ \text{min} \to 0\ \text{km}$; $15\ \text{min} \to 3\ \text{km}$; $30\ \text{min} \to 3\ \text{km}$; $45\ \text{min} \to 7\ \text{km}$; $60\ \text{min} \to 0\ \text{km}$. a) Kiedy biegacz odpoczywał? b) W którym kwadransie biegł najszybciej? c) Ile kilometrów przebiegł łącznie?'
hint: 'Sprawdź, w którym $15$-minutowym przedziale odległość nie uległa zmianie, a w którym zmieniła się najbardziej (pamiętaj też o powrocie!).'
steps:
  - label: 'Podpunkt a) – Kiedy był postój?'
    text: 'Między **$15.$ a $30.$ minutą** odległość od stadionu stale wynosiła $3\ \text{km}$ – wtedy biegacz miał $15$-minutowy postój.'
    op: 'Porównujemy dystans pokonany w każdym kwadransie ($15\ \text{min} = 0{,}25\ \text{h}$)'
    why: 'Wszystkie przedziały trwają tyle samo czasu, więc najszybszy był ten kwadrans, w którym zmieniła się największa liczba kilometrów.'
  - label: 'Podpunkt b) – Kwadrans 1 ($0\text{–}15\ \text{min}$) i Kwadrans 2 ($15\text{–}30\ \text{min}$)'
    eq: '3\ \text{km} - 0\ \text{km} = 3\ \text{km} \quad (12\ \text{km/h})'
    note: 'W drugim kwadransie ($15\text{–}30\ \text{min}$): $3 - 3 = 0\ \text{km}$ (postój).'
    op: 'Sprawdzamy trzeci kwadrans ($30\text{–}45\ \text{min}$)'
    why: 'Odległość od stadionu wzrosła z $3\ \text{km}$ do $7\ \text{km}$.'
  - label: 'Kwadrans 3 ($30\text{–}45\ \text{min}$)'
    eq: '7\ \text{km} - 3\ \text{km} = 4\ \text{km} \quad (16\ \text{km/h})'
    op: 'Sprawdzamy czwarty kwadrans ($45\text{–}60\ \text{min}$) – powrót na stadion'
    why: 'Odległość spadła z $7\ \text{km}$ do $0\ \text{km}$ w zaledwie $15$ minut.'
  - label: 'Kwadrans 4 ($45\text{–}60\ \text{min}$)'
    eq: '7\ \text{km} - 0\ \text{km} = 7\ \text{km} \quad (28\ \text{km/h})'
    note: 'To największa prędkość – prawdopodobnie biegacz wracał już rowerem lub autobusem!'
    op: 'Sumujemy trasę w obie strony, aby odpowiedzieć na podpunkt c)'
    why: 'Biegacz oddalił się na $7\ \text{km}$, a potem pokonał tę samą odległość w drodze powrotnej.'
  - label: 'Podpunkt c) – Łączny dystans'
    eq: '7\ \text{km} + 7\ \text{km} = 14\ \text{km}'
result: 'a) Postój trwał między **$15.$ a $30.$ minutą**. b) Najszybciej przemieszczał się w kwadransie **$45\text{–}60\ \text{min}$** ($28\ \text{km/h}$). c) Łączna trasa wyniosła **$14\ \text{km}$**.'
```

```reveal
title: 'Zadanie 2 – cena koszyka po dwóch latach spadającej inflacji'
prompt: 'Koszyk podstawowych zakupów kosztował $200\ \text{zł}$. W pierwszym roku inflacja wyniosła $10\%$, a w drugim roku spadła do $5\%$. Ile kosztował ten koszyk po dwóch latach i o ile procent był droższy niż na początku?'
hint: 'Policz cenę po pierwszym roku ($+10\%$), a potem zwiększ NOWĄ cenę o $5\%$.'
steps:
  - label: 'Krok 1 – Cena po pierwszym roku ($+10\%$)'
    eq: '200\ \text{zł} \cdot 1{,}10 = 220\ \text{zł}'
    op: 'Zwiększamy NOWĄ cenę ($220\ \text{zł}$) o $5\%$ w drugim roku'
    why: 'Inflację w drugim roku naliczamy od ceny z końca pierwszego roku, a nie od początkowych $200\ \text{zł}$.'
  - label: 'Krok 2 – Cena po drugim roku ($+5\%$ od $220\ \text{zł}$)'
    eq: '220\ \text{zł} \cdot 1{,}05 = 231\ \text{zł}'
    op: 'Obliczamy łączny wzrost ceny w złotówkach'
    why: 'Odejmujemy cenę wyjściową ($200\ \text{zł}$) od ceny po dwóch latach ($231\ \text{zł}$).'
  - label: 'Krok 3 – Łączny wzrost w złotówkach'
    eq: '231\ \text{zł} - 200\ \text{zł} = 31\ \text{zł}'
    op: 'Zapisujemy wzrost jako ułamek ceny początkowej ($200\ \text{zł}$)'
    why: 'Porównujemy przyrost $31\ \text{zł}$ z początkową ceną $200\ \text{zł}$, aby uzyskać wynik procentowy.'
  - label: 'Krok 4 – Łączny wzrost procentowy'
    eq: '\frac{31}{200}'
    op: 'Dzielimy licznik i mianownik przez $2$, aby dostać mianownik $100$'
    why: 'Ułamek o mianowniku $100$ od razu odczytujemy jako procent.'
  - eq: '\frac{15{,}5}{100} = 15{,}5\%'
    note: 'To więcej niż $10\% + 5\% = 15\%$, bo drugie $5\%$ nalicza się od już podwyższonej ceny!'
result: 'Po dwóch latach koszyk kosztował **$231\ \text{zł}$** – mimo spadku inflacji był droższy o **$15{,}5\%$**.'
```

```reveal
title: 'Zadanie 3 – podwyżka pensji kontra inflacja'
prompt: 'Pani Anna zarabiała $5000\ \text{zł}$ miesięcznie i otrzymała $6\%$ podwyżki. Oceń zmianę siły nabywczej jej pensji w dwóch wariantach: a) roczna inflacja wyniosła $4\%$, b) roczna inflacja wyniosła $9\%$.'
hint: 'Porównaj nową pensję z nowym kosztem koszyka zakupów, który wcześniej kosztował $5000\ \text{zł}$.'
steps:
  - label: 'Krok 1 – Nowa pensja pani Anny po podwyżce o $6\%$'
    eq: '5000\ \text{zł} \cdot 1{,}06 = 5300\ \text{zł}'
    op: 'Obliczamy koszt tego samego koszyka w wariancie a) (inflacja $4\%$)'
    why: 'Sprawdzamy, ile kosztują teraz zakupy, które rok wcześniej kosztowały $5000\ \text{zł}$.'
  - label: 'Krok 2 – Wariant a): koszt koszyka przy inflacji $4\%$'
    eq: '5000\ \text{zł} \cdot 1{,}04 = 5200\ \text{zł}'
    op: 'Porównujemy nową pensję ($5300\ \text{zł}$) z kosztem koszyka ($5200\ \text{zł}$)'
    why: 'Różnica pokaże, czy po zakupie tych samych towarów zostanie nadwyżka.'
  - eq: '5300\ \text{zł} - 5200\ \text{zł} = 100\ \text{zł}'
    note: 'Pani Annie zostaje $100\ \text{zł}$ nadwyżki – jej **siła nabywcza wzrosła**.'
    op: 'Obliczamy koszt koszyka w wariancie b) (inflacja $9\%$)'
    why: 'Sprawdzamy teraz sytuację, gdy ceny wzrosły szybciej niż pensja.'
  - label: 'Krok 3 – Wariant b): koszt koszyka przy inflacji $9\%$'
    eq: '5000\ \text{zł} \cdot 1{,}09 = 5450\ \text{zł}'
    op: 'Porównujemy nową pensję ($5300\ \text{zł}$) z kosztem koszyka ($5450\ \text{zł}$)'
    why: 'Odejmujemy koszt zakupów od pensji, aby sprawdzić bilans.'
  - eq: '5300\ \text{zł} - 5450\ \text{zł} = -150\ \text{zł}'
    note: 'Brakuje $150\ \text{zł}$, by kupić tyle samo co rok wcześniej – **siła nabywcza spadła**, mimo wyższej wypłaty na koncie!'
result: 'Nowa pensja wynosi **$5300\ \text{zł}$**. W wariancie a) **siła nabywcza wzrosła** ($100\ \text{zł}$ nadwyżki), a w wariancie b) **spadła** (brakuje $150\ \text{zł}$).'
```

## Sprawdź się

```quiz
title: 'Wykresy zależności, źródła danych i inflacja'
questions:
  - question: 'Która instytucja jest oficjalnym, najbardziej wiarygodnym źródłem danych o inflacji i wynagrodzeniach w Polsce?'
    options:
      - text: 'GUS (Główny Urząd Statystyczny)'
        correct: true
      - text: 'Anonimowy wpis w mediach społecznościowych bez podanego źródła'
        feedback: 'Dane bez weryfikowalnego źródła mogą być nieaktualne lub zmanipulowane.'
      - text: 'IMGW (Instytut Meteorologii i Gospodarki Wodnej)'
        feedback: 'IMGW jest wiarygodnym źródłem, ale zajmuje się pogodą, wodą i klimatem, a nie inflacją.'
      - text: 'Ulotka reklamowa jednego ze sklepów'
    explanation: 'Oficjalne statystyki cen, inflacji i płac w Polsce publikuje Główny Urząd Statystyczny (GUS).'
  - question: 'Na wykresie zależności odległości rowerzysty od domu względem czasu widać odcinek idealnie poziomy od godziny 10:30 do 11:00. Co robił wtedy rowerzysta?'
    options:
      - text: 'Miał półgodzinny postój.'
        correct: true
      - text: 'Jechał ze stałą, dodatnią prędkością.'
        feedback: 'Stała dodatnia prędkość daje linię prostą wznoszącą się lub opadającą pod stałym kątem, a nie poziomą!'
      - text: 'Wracał do domu.'
        feedback: 'Powrót do domu widać jako odcinek opadający w dół w stronę osi czasu.'
      - text: 'Jechał po płaskiej drodze bez górek.'
        feedback: 'Oś pionowa pokazuje odległość od domu, a nie wysokość terenu nad poziomem morza!'
    explanation: 'Poziomy odcinek oznacza, że upływa czas, lecz odległość od domu się nie zmienia – to postój.'
  - question: 'Na jednym wykresie odległości od startu w funkcji czasu narysowano trasy dwóch biegaczy: niebieska linia jest wyraźnie bardziej stroma niż zielona. Który wniosek jest poprawny?'
    options:
      - text: 'Biegacz oznaczony kolorem niebieskim porusza się szybciej.'
        correct: true
      - text: 'Biegacz niebieski biegnie pod bardziej stromą górkę.'
        feedback: 'Wykres nie przedstawia kształtu terenu, tylko przyrost odległości w czasie!'
      - text: 'Biegacz zielony porusza się szybciej.'
      - text: 'Obaj biegną z tą samą prędkością.'
    explanation: 'Większe nachylenie wykresu oznacza pokonanie większej odległości w tym samym czasie, czyli wyższą prędkość.'
  - question: 'W 2023 roku inflacja wynosiła $11\%$, a w 2024 roku spadła do $3\%$. Które zdanie jest PRAWDZIWE?'
    options:
      - text: 'W 2024 roku przeciętny poziom cen nadal rósł, ale wyraźnie wolniej niż w 2023 roku.'
        correct: true
      - text: 'W 2024 roku ceny w sklepach spadły o $8\%$.'
        feedback: 'Nie! Spadło TEMPO wzrostu cen (z $11\%$ do $3\%$), a nie same ceny!'
      - text: 'W 2024 roku ceny wróciły do poziomu z 2022 roku.'
      - text: 'W 2024 roku wystąpiła deflacja.'
        feedback: 'Deflacja występuje dopiero wtedy, gdy inflacja jest ujemna (poniżej $0\%$).'
    explanation: 'Dodatnia inflacja ($3\% > 0$) nadal oznacza wzrost cen – tylko wolniejszy niż rok wcześniej.'
  - question: 'Wynagrodzenie pracownika wzrosło w ciągu roku o $8\%$, a inflacja w tym samym roku wyniosła $5\%$. Co stało się z siłą nabywczą jego wynagrodzenia?'
    options:
      - text: 'Wzrosła – za swoją pensję może kupić więcej niż rok wcześniej.'
        correct: true
      - text: 'Spadła, bo ceny wzrosły.'
        feedback: 'Ceny wzrosły o $5\%$, ale pensja wzrosła jeszcze bardziej – o $8\%$, więc realnie pracownik zyskał!'
      - text: 'Nie zmieniła się.'
      - text: 'Nie można tego ocenić bez znajomości dokładnej kwoty w złotówkach.'
    explanation: 'Gdy płace rosną szybciej niż inflacja ($8\% > 5\%$), realna siła nabywcza rośnie.'
```

## Podsumowanie

- Zawsze weryfikuj **źródło danych** (np. GUS, NBP, IMGW, Eurostat), okres badania oraz jednostki na osiach wykresu.
- Na wykresie odległości od czasu: linia **pozioma** oznacza postój, **opadająca** – powrót, a **bardziej stroma** – większą prędkość.
- **Spadek dodatniej inflacji** (np. z $12\%$ do $4\%$) oznacza wolniejszy wzrost cen, a **nie spadek cen** (ceny maleją dopiero przy ujemnej inflacji, czyli deflacji).
- Aby ocenić realny dobrobyt, porównuj tempo wzrostu **wynagrodzeń** z tempem **inflacji** (kosztów życia).
