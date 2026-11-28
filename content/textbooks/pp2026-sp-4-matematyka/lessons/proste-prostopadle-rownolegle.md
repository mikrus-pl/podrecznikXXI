---
title: "Proste prostopadłe i równoległe"
requirements: ["kl4-6.4.3"]
minutes: 45
status: szkic
goals:
  - rozpoznasz proste i odcinki prostopadłe oraz równoległe na rysunku i w otoczeniu,
  - sprawdzisz prostopadłość ekierką albo złożoną kartką papieru,
  - narysujesz prostą prostopadłą i prostą równoległą z pomocą ekierki i linijki.
keywords: [proste prostopadłe, proste równoległe, ekierka, kąt prosty, odległość punktu od prostej]
---

## Pasy na przejściu i słup latarni

Hania i Antek czekają przed przejściem dla pieszych. Zauważają dwa bardzo różne układy linii. Białe pasy zebry leżą obok siebie w równych odstępach i nigdy się nie przecinają – dokładnie jak szyny tramwajowe albo linie w zeszycie. Z kolei słup latarni stoi prosto na równym chodniku i tworzy z nim taki sam narożnik jak róg zeszytu albo okna.

W geometrii takie dwa położenia prostych mają swoje ważne nazwy: **prostopadłość** i **równoległość**.

## Kiedy dwie proste są prostopadłe?

Dwie proste są **prostopadłe**, gdy przecinają się i tworzą cztery jednakowe narożniki – dokładnie takie, jak rogi kartki z zeszytu. Taki narożnik nazywamy **kątem prostym**.

Prostopadłość zapisujemy za pomocą znaku $\perp$. Zapis $k \perp l$ czytamy: „prosta $k$ jest prostopadła do prostej $l$”. Spójrz na kształt symbolu $\perp$ – przypomina słup stojący prosto na ziemi!

```callout
kind: definicja
title: Proste i odcinki prostopadłe
text: 'Dwie proste przecinające się pod kątem prostym nazywamy **prostymi prostopadłymi** i piszemy $k \perp l$. Dwa odcinki są prostopadłe ($AB \perp CD$), jeśli leżą na prostych prostopadłych – nawet gdy same odcinki nie stykają się na rysunku!'
```

Nie masz przy sobie ekierki? Możesz zrobić **idealny sprawdzian kąta prostego** z dowolnego, nawet podartego kawałka papieru!

```steps
title: Domowy wykrywacz kąta prostego z kartki
steps:
  - icon: 📄
    text: 'Weź dowolny skrawek papieru – jego brzegi mogą być nawet zupełnie krzywe.'
  - text: 'Złóż papier raz w dowolnym miejscu i mocno przygnij zagięcie. Powstała idealnie prosta krawędź!'
  - text: 'Złóż kartkę drugi raz tak, aby jedna połowa prostej krawędzi dokładnie przykryła drugą połowę.'
  - icon: 📐
    text: 'Powstały w ten sposób róg jest **dokładnie kątem prostym**! Skąd ta pewność? Złożenie prostej krawędzi na pół podzieliło ją na dwie identyczne części.'
  - title: Sprawdzamy!
    text: 'Przyłóż ten złożony róg w miejsce przecięcia dwóch prostych. Jeśli obie proste biegną dokładnie wzdłuż krawędzi kartki, to proste są **prostopadłe**.'
done: Genialne!
```

## Kiedy dwie proste są równoległe?

Dwie proste leżące na jednej płaszczyźnie nazywamy **równoległymi**, jeśli nie mają żadnego punktu wspólnego – nigdy się nie przetną, choćbyśmy przedłużali je w nieskończoność w obie strony (albo też całkowicie się ze sobą pokrywają).

Równoległość zapisujemy symbolem $\parallel$. Zapis $a \parallel b$ czytamy: „prosta $a$ jest równoległa do prostej $b$”. Ten znak sam podpowiada znaczenie – wygląda jak dwa równoległe tory kolejowe!

```callout
kind: uwaga
title: Nie daj się nabrać krótkim odcinkom!
text: 'Dwa krótkie odcinki na kartce mogą się nie stykać, a mimo to **nie być równoległe**. Zawsze wyobraź sobie (albo przyłóż linijkę), co się stanie, gdy przedłużysz je daleko w obie strony. Jeśli linie zbliżają się do siebie, to kiedyś się przetną – więc nie są równoległe!'
```

## Jak rysować z ekierką i linijką?

Każda ekierka ma jeden róg z **kątem prostym** (ten przy dwóch najkrótszych bokach, między którymi stoi znak kąta prostego lub liczby zaczynają się przy narożniku). Zobacz, jak użyć jej do rysowania prostych prostopadłych i równoległych.

```scene
model: matematyka/ekierka-i-linijka
title: Ekierka przy prostej k
caption: Przesuwaj ekierkę wzdłuż prostej k (suwakiem albo palcem), aż jej bok dotknie punktu P. Potem włącz „Rysuj prostą”.
height: 440
params: { tryb: prostopadla }
controls:
  - { id: ekierka, label: Przesuń ekierkę, type: slider, min: 0, max: 100, step: 1, value: 15 }
  - { id: rysuj, label: Rysuj prostą, type: toggle, value: false }
  - { id: odleglosc, label: Najkrótsza droga, type: toggle, value: false }
steps:
  - title: Kąt prosty ekierki
    text: 'Fioletowa ekierka ma jeden róg z **kątem prostym**. Jeden bok tego kąta leży dokładnie na prostej $k$.'
    focus: ekierka
    state: { ekierka: 15, rysuj: false, odleglosc: false }
  - title: Przesuwamy wzdłuż k
    text: 'Przesuwamy ekierkę po prostej $k$. Dolny bok cały czas leży na $k$ – nie odrywamy go!'
    state: { ekierka: 40, rysuj: false, odleglosc: false }
  - title: Bok dotyka P
    text: 'Stop! Drugi bok kąta prostego dotknął punktu $P$. Punkt świeci na zielono.'
    focus: punkt-p
    state: { ekierka: 60, rysuj: false, odleglosc: false }
  - title: Rysujemy l
    text: 'Ołówkiem wzdłuż boku ekierki: prosta $l$ przechodzi przez $P$ i tworzy z $k$ **kąt prosty**. Zapisujemy $l \perp k$.'
    state: { ekierka: 60, rysuj: true, odleglosc: false }
  - title: Za wcześnie?
    text: 'Gdy ekierka nie dojedzie do $P$, prosta też będzie prostopadła do $k$, ale **minie punkt $P$**. Dlatego najpierw dosuwamy, potem rysujemy.'
    state: { ekierka: 45, rysuj: true, odleglosc: false }
  - title: Najkrótsza droga
    text: 'Z $P$ do prostej $k$ najkrócej jest wzdłuż $l$: **3 cm**. Ukośny odcinek ma aż **5 cm**. Długość odcinka prostopadłego to **odległość punktu od prostej**.'
    focus: odleglosc
    state: { ekierka: 60, rysuj: true, odleglosc: true }
parts:
  - id: prosta-k
    name: Prosta k
    text: 'Prosta, do której rysujemy prostopadłą. Ciągnie się bez końca w obie strony.'
  - id: ekierka
    name: Ekierka
    text: 'Ma jeden **kąt prosty**. Jeden bok kąta prostego leży na $k$, drugim prowadzimy prostą.'
  - id: punkt-p
    name: Punkt P
    text: 'Przez ten punkt ma przejść nowa prosta. Przez $P$ przechodzi **dokładnie jedna** prosta prostopadła do $k$.'
  - id: prosta-l
    name: Prosta l
    text: 'Prosta prostopadła: $l \perp k$. W miejscu przecięcia rysujemy znak kąta prostego.'
  - id: odleglosc
    name: Odległość punktu od prostej
    text: 'Najkrótszy odcinek z $P$ do $k$ jest prostopadły do $k$. Każdy ukośny jest dłuższy.'
```

```steps
title: Rysujemy prostą prostopadłą do prostej k przez punkt P
steps:
  - icon: 📐
    text: 'Znajdź kąt prosty swojej ekierki (ten przypominający róg kartki).'
  - text: 'Przyłóż jeden bok kąta prostego ekierki dokładnie do prostej $k$.'
  - text: 'Przesuwaj ekierkę wzdłuż prostej $k$, aż drugi bok kąta prostego dotknie punktu $P$.'
  - icon: ✏️
    text: 'Przytrzymaj ekierkę nieruchomo i pociągnij ołówkiem prostą $l$ przez punkt $P$.'
  - title: Sprawdzenie
    text: 'W miejscu przecięcia prostych $k$ i $l$ zaznacz mały łuk z kropką (symbol kąta prostego). Gotowe: $l \perp k$!'
done: Umiem narysować prostopadłą!
```

A jak narysować prostą równoległą? Wystarczy świetna metoda „szyny i wagonika”, w której ekierka jedzie po nieruchomej linijce!

```scene
model: matematyka/ekierka-i-linijka
title: Ekierka jedzie po szynie
caption: Niebieska linijka leży nieruchomo. Przesuwaj ekierkę po linijce, aż jej dolna krawędź dotrze do punktu P.
height: 460
params: { tryb: rownolegla }
controls:
  - { id: ekierka, label: Przesuń ekierkę po linijce, type: slider, min: 0, max: 100, step: 1, value: 0 }
  - { id: rysuj, label: Rysuj prostą, type: toggle, value: false }
  - { id: odleglosc, label: Mostki między prostymi, type: toggle, value: false }
steps:
  - title: Ekierka na prostej a
    text: 'Jeden bok kąta prostego ekierki leży na prostej $a$.'
    focus: ekierka
    state: { ekierka: 0, rysuj: false, odleglosc: false }
  - title: Linijka – szyna
    text: 'Do **drugiego** boku kąta prostego dociskamy linijkę. Linijka jest prostopadła do $a$ i odtąd się nie rusza.'
    focus: linijka
    state: { ekierka: 0, rysuj: false, odleglosc: false }
  - title: Wagonik jedzie
    text: 'Przesuwamy ekierkę wzdłuż linijki. Jej kąt prosty cały czas przylega do linijki – nie odrywamy jej!'
    state: { ekierka: 35, rysuj: false, odleglosc: false }
  - title: Krawędź w punkcie P
    text: 'Krawędź ekierki dotarła do punktu $P$. Trzymamy ekierkę i linijkę nieruchomo.'
    focus: punkt-p
    state: { ekierka: 60, rysuj: false, odleglosc: false }
  - title: Rysujemy b
    text: 'Prowadzimy prostą $b$ wzdłuż krawędzi. Prosta $a$ i prosta $b$ są **prostopadłe do tej samej linijki**, więc $a \parallel b$.'
    state: { ekierka: 60, rysuj: true, odleglosc: false }
  - title: Wszędzie tak samo daleko
    text: 'Mostki prostopadłe między $a$ i $b$ mają wszędzie **3 cm** – to odległość między prostymi równoległymi.'
    focus: odleglosc
    state: { ekierka: 60, rysuj: true, odleglosc: true }
parts:
  - id: prosta-a
    name: Prosta a
    text: 'Prosta, do której rysujemy równoległą. Znak kąta prostego: $a$ jest prostopadła do linijki.'
  - id: linijka
    name: Linijka – szyna
    text: 'Leży nieruchomo przy drugim boku kąta prostego. Po niej jedzie ekierka.'
  - id: ekierka
    name: Ekierka – wagonik
    text: 'Jedzie po szynie i cały czas tworzy z nią **kąt prosty**.'
  - id: punkt-p
    name: Punkt P
    text: 'Przez ten punkt ma przejść prosta równoległa do $a$.'
  - id: prosta-b
    name: Prosta b
    text: 'Nowa prosta: $b \parallel a$. Nigdy nie przetnie prostej $a$.'
  - id: odleglosc
    name: Mostki
    text: 'Odcinki prostopadłe do obu prostych. Wszystkie mają tę samą długość.'
```

```steps
title: Rysujemy prostą równoległą do prostej a – metoda „szyny”
steps:
  - icon: 📐
    text: 'Przyłóż jeden bok kąta prostego ekierki dokładnie do prostej $a$.'
  - icon: 📏
    text: 'Do **drugiego** boku kąta prostego ekierki dociśnij linijkę. Linijka będzie teraz naszą nieruchomą „szyną” – mocno ją przytrzymaj!'
  - text: 'Przesuwaj ekierkę wzdłuż linijki jak wagonik po torze, aż jej krawędź dotrze do wybranego punktu $P$. Nie odrywaj ekierki od linijki!'
  - icon: ✏️
    text: 'Poprowadź ołówkiem prostą $b$ wzdłuż krawędzi ekierki przez punkt $P$.'
  - title: Dlaczego to zawsze działa?
    text: 'Bo zarówno stara prosta $a$, jak i nowa prosta $b$ są **prostopadłe do tej samej szyny** (linijki)! A dwie różne proste prostopadłe do tej samej trzeciej prostej są zawsze do siebie równoległe.'
done: Teraz rozumiem dlaczego!
```

## Najkrótsza droga – odległość punktu od prostej

Wyobraź sobie, że stoisz w punkcie $P$ na łące i chcesz jak najszybciej dobiec do prostej asfaltowej drogi $k$. Czy pobiegniesz po skosie, czy dokładnie na wprost – pod kątem prostym do drogi?

Oczywiście pod kątem prostym! Długość prostopadłego odcinka od punktu $P$ do prostej $k$ nazywamy **odległością punktu od prostej**. Każdy inny odcinek (ukośny) jest dłuższy.

A jaka jest odległość między dwiema prostymi równoległymi $a$ i $b$? Wystarczy poprowadzić między nimi dowolny odcinek prostopadły do obu prostych (jak szczebel drabiny między dwoma bokami). W każdym miejscu ten „mostek” ma dokładnie taką samą długość!

## Poćwicz

```match
title: Połącz symbol lub opis z właściwym pojęciem
pairs:
  - { left: '$k \perp l$', right: 'prosta $k$ jest prostopadła do prostej $l$' }
  - { left: '$a \parallel b$', right: 'prosta $a$ jest równoległa do prostej $b$' }
  - { left: 'tory tramwajowe', right: 'przykład odcinków równoległych' }
  - { left: 'sąsiednie krawędzie kartki z zeszytu', right: 'przykład odcinków prostopadłych' }
  - { left: 'odległość punktu od prostej', right: 'długość najkrótszego (prostopadłego) odcinka do tej prostej' }
```

```reveal
title: Zadanie 1 – drabina z trzech prostych
prompt: 'Antek narysował prostą $m$, a potem dwie różne proste $k$ i $l$, tak że obie są prostopadłe do $m$ ($k \perp m$ oraz $l \perp m$). Jak leżą proste $k$ i $l$ względem siebie?'
hint: 'Wyobraź sobie dwa szczeble drabiny przybite pod kątem prostym do tego samego bocznego drążka.'
answer: 'Proste $k$ i $l$ są **równoległe** ($k \parallel l$). Właśnie na tej własności opiera się metoda rysowania prostych równoległych za pomocą ekierki przesuwanej wzdłuż linijki!'
```

```reveal
title: Zadanie 2 – trzy tory Niny
prompt: 'Nina narysowała prostą $a$, a następnie dwie inne proste $b$ i $c$ takie, że $b \parallel a$ oraz $c \parallel a$. Czy proste $b$ i $c$ mogą się gdzieś przeciąć?'
hint: 'Wyobraź sobie trzy równoległe linie w zeszycie albo trzy tory na stacji kolejowej.'
answer: '**Nie mogą** się przeciąć – proste $b$ i $c$ są do siebie **równoległe** ($b \parallel c$). Jeśli dwie proste są równoległe do tej samej trzeciej prostej, to są równoległe również do siebie.'
```

## Sprawdź się

```quiz
title: Proste prostopadłe i równoległe
questions:
  - question: 'Jak czytamy zapis $m \perp n$?'
    options:
      - text: 'Prosta $m$ jest prostopadła do prostej $n$.'
        correct: true
      - text: 'Prosta $m$ jest równoległa do prostej $n$.'
        feedback: 'Znak równoległości to dwie równoległe kreski: $\parallel$.'
      - text: 'Odcinek $m$ jest równy odcinkowi $n$.'
      - text: 'Proste $m$ i $n$ nigdy się nie przecinają.'
        feedback: 'Proste prostopadłe właśnie się przecinają – pod kątem prostym.'
  - question: 'Ile różnych prostych prostopadłych do prostej $k$ można poprowadzić przez jeden wybrany punkt $P$?'
    options:
      - text: 'dokładnie jedną'
        correct: true
      - text: 'dwie'
        feedback: 'Ekierkę przyłożoną do prostej $k$ można ustawić przy punkcie $P$ tylko w jeden sposób.'
      - text: 'nieskończenie wiele'
        feedback: 'Nieskończenie wiele prostych jest prostopadłych do $k$ w ogóle, ale tylko jedna z nich przechodzi przez konkretny punkt $P$.'
      - text: 'ani jednej'
    explanation: 'Przez dowolny punkt (leżący na prostej $k$ lub poza nią) przechodzi dokładnie jedna prosta prostopadła do $k$.'
  - question: 'Wiadomo, że $a \perp c$ oraz $b \perp c$, a proste $a$ i $b$ są różne. Jaki jest związek między prostymi $a$ i $b$?'
    options:
      - text: '$a \parallel b$'
        correct: true
      - text: '$a \perp b$'
        feedback: 'Obie proste biegną w tym samym kierunku – jak dwa szczeble drabiny.'
      - text: 'Przecinają się w jednym punkcie.'
        feedback: 'Dwie różne proste prostopadłe do tej samej prostej nigdy się nie spotkają.'
      - text: 'Nie da się tego określić.'
  - question: 'Jak zmierzyć odległość punktu $A$ od prostej $k$?'
    options:
      - text: 'Poprowadzić z punktu $A$ odcinek prostopadły do prostej $k$ i zmierzyć jego długość.'
        correct: true
      - text: 'Połączyć punkt $A$ z dowolnym punktem na prostej $k$ i zmierzyć odcinek.'
        feedback: 'Dowolny ukośny odcinek jest dłuższy od prawdziwej odległości.'
      - text: 'Poprowadzić przez punkt $A$ prostą równoległą do prostej $k$.'
      - text: 'Zmierzyć długość całej prostej $k$.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Przez punkt poza prostą $a$ przechodzi dokładnie jedna prosta równoległa do $a$.'
        correct: true
      - text: 'Odległość między dwiema prostymi równoległymi jest wszędzie taka sama.'
        correct: true
      - text: 'Jeśli dwa narysowane odcinki nie stykają się ze sobą, to na pewno są równoległe.'
        feedback: 'Po przedłużeniu mogłyby się przeciąć!'
      - text: 'Znak $\parallel$ oznacza prostopadłość.'
        feedback: 'Znak $\parallel$ oznacza równoległość, a prostopadłość oznaczamy przez $\perp$.'
```

## Podsumowanie

- **Proste prostopadłe** ($k \perp l$) przecinają się pod kątem prostym – takim jak róg kartki papieru lub ekierki.
- **Proste równoległe** ($a \parallel b$) leżą na jednej płaszczyźnie i nigdy się nie przecinają (albo się pokrywają); odległość między nimi jest wszędzie taka sama.
- Prostą prostopadłą rysujemy ekierką, a równoległą – przesuwając ekierkę wzdłuż nieruchomej linijki („szyny”).
- Dwie różne proste prostopadłe do tej samej trzeciej prostej są do siebie **równoległe**.
- **Odległość punktu od prostej** to długość najkrótszego, czyli prostopadłego odcinka łączącego ten punkt z prostą.
