---
title: "Fale mechaniczne i elektromagnetyczne"
requirements: ["V.2", "V.3"]
minutes: 45
status: szkic
goals:
  - odróżnisz fale mechaniczne od fal elektromagnetycznych i wyjaśnisz, dlaczego jedne potrzebują ośrodka, a drugie nie,
  - posłużysz się pojęciami amplitudy, okresu, częstotliwości, długości, prędkości oraz czoła fali,
  - obliczysz prędkość, długość lub częstotliwość fali ze wzoru $v = \lambda \cdot f$,
  - porównasz zakresy widma elektromagnetycznego, ich zastosowania oraz wpływ na człowieka i środowisko.
keywords: [fala mechaniczna, fala elektromagnetyczna, fala poprzeczna, fala podłużna, czoło fali, długość fali, widmo elektromagnetyczne, promieniowanie jonizujące]
---

## Co łączy zmarszczkę na wodzie ze światłem ze Słońca?

Wrzuć kamyk do spokojnego jeziora. Na wodzie powstają rozchodzące się kręgi. Pływający niedaleko korek podskakuje w górę i w dół, ale prawie nie przesuwa się w stronę brzegu. To pokazuje najważniejszą prawdę o każdej fali: **fala przenosi energię i informację z jednego miejsca do drugiego, ale nie przenosi samej materii**.

Każda fala ma swoje źródło (coś musi zadrgać), ma określoną prędkość rozchodzenia się i można opisać ją wspólnym językiem. Między falą na wodzie albo dźwiękiem a światłem istnieje jednak jedna zasadnicza różnica, którą warto zrozumieć od samych podstaw.

## Dwa wielkie rodzaje fal

Żeby po powierzchni wody mogła rozchodzić się fala, oczywiście potrzebna jest woda. Żeby fala pobiegła wzdłuż napiętego sznura, musi istnieć sznur, a dźwięk potrzebuje powietrza, wody lub ciała stałego, żeby dotrzeć do naszych uszu. Wszystkie fale, które polegają na drganiach cząsteczek jakiegoś ośrodka materialnego, nazywamy **falami mechanicznymi**. W próżni fale mechaniczne nie mogą istnieć, bo nie ma w niej cząsteczek, które mogłyby przekazywać sobie drgania.

Zobacz to na długiej sprężynie. Jej zwoje grają rolę cząsteczek ośrodka.

```scene
model: fizyka/fala-na-linie
title: Fala na sprężynie
caption: Poruszaj ręką w poprzek albo wzdłuż sprężyny, zmieniaj częstotliwość i śledź niebieski zwój. Możesz też zabrać sprężynę.
height: 440
controls:
  - id: rodzaj
    label: Ruch ręki
    type: choice
    options: [{ value: poprzeczna, label: w poprzek }, { value: podluzna, label: wzdłuż }]
    value: poprzeczna
  - { id: czestotliwosc, label: Częstotliwość, type: slider, min: 0.5, max: 2, step: 0.25, value: 1, unit: Hz }
  - { id: amplituda, label: Wychylenie ręki, type: slider, min: 10, max: 50, step: 5, value: 30, unit: cm }
  - { id: osrodek, label: Sprężyna (ośrodek), type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Ręka porusza końcem sprężyny
    text: Ręka rusza końcem długiej sprężyny w górę i w dół. Garb za garbem biegnie wzdłuż sprężyny – to **fala**. Limonkowa strzałka pokazuje, dokąd fala niesie energię.
    focus: zrodlo
    camera: [-2.0, 1.8, 9.9]
    target: [-0.4, -0.12, 0]
    state: { rodzaj: poprzeczna, czestotliwosc: 1, amplituda: 30, osrodek: true, zwolnij: false }
  - title: Zwój drga w miejscu
    text: Śledź niebieski zwój. Podskakuje w górę i w dół, ale zawsze wraca nad tę samą niebieską kreskę. Fala biegnie dalej, a zwoje zostają na swoich miejscach – fala przenosi **energię, nie materię**.
    focus: zwoj
    distance: 4.2
    state: { rodzaj: poprzeczna, zwolnij: true }
  - title: 'Fala poprzeczna i podłużna'
    text: Teraz ręka pcha i ciągnie sprężynę wzdłuż. Zwoje na przemian zbliżają się do siebie i oddalają – biegną **zagęszczenia** i **rozrzedzenia**. To fala podłużna, tak rozchodzi się dźwięk w powietrzu. Niebieski zwój drga teraz wzdłuż sprężyny.
    focus: sprezyna
    camera: [-2.0, 1.8, 9.9]
    target: [-0.4, -0.12, 0]
    state: { rodzaj: podluzna, zwolnij: false }
  - title: Długość fali
    text: Wracamy do fali poprzecznej. Klamra pokazuje **długość fali** λ – odległość między sąsiednimi grzbietami. W czasie jednego drgania ręki fala przesuwa się dokładnie o λ.
    focus: dlugosc-fali
    camera: [-2.0, 1.8, 9.9]
    target: [-0.4, -0.12, 0]
    state: { rodzaj: poprzeczna, czestotliwosc: 1 }
  - title: Dwa razy częściej – dwa razy krótsza fala
    text: Ręka drga dwa razy częściej. Fala biegnie tak samo szybko, więc grzbiety leżą dwa razy gęściej. Odczyt nad sprężyną pokazuje, że iloczyn λ · f się nie zmienia – to **prędkość fali** v.
    focus: dlugosc-fali
    camera: [-2.0, 1.8, 9.9]
    target: [-0.4, -0.12, 0]
    state: { rodzaj: poprzeczna, czestotliwosc: 2 }
  - title: Zabieramy ośrodek
    text: Sprężyny już nie ma. Ręka dalej drga, ale fala nie ma czym biec. Tak jest z każdą falą mechaniczną w próżni. Fala elektromagnetyczna, którą zobaczysz niżej, ośrodka nie potrzebuje.
    focus: zrodlo
    camera: [-2.0, 1.8, 9.9]
    target: [-0.4, -0.12, 0]
    state: { rodzaj: poprzeczna, czestotliwosc: 1, osrodek: false }
parts:
  - id: zrodlo
    name: Źródło drgań
    text: Ręka porusza końcem sprężyny. Bez drgającego źródła nie ma fali.
  - id: sprezyna
    name: Ośrodek (sprężyna)
    text: Zwoje przekazują sobie ruch – każdy ciągnie sąsiada. W wodzie robią to cząsteczki wody, w powietrzu cząsteczki powietrza.
  - id: zwoj
    name: Jeden zwój
    text: Drga wokół jednego miejsca (niebieska kreska). W fali poprzecznej w górę i w dół, w podłużnej – wzdłuż sprężyny.
  - id: dlugosc-fali
    name: Długość fali (λ)
    text: Odległość między sąsiednimi grzbietami albo sąsiednimi zagęszczeniami. Im częściej drga ręka, tym krótsza fala.
  - id: kierunek
    name: Kierunek biegu fali
    text: Tędy płynie energia – od ręki wzdłuż sprężyny.
```

Ze światłem, sygnałem Wi-Fi czy promieniowaniem cieplnym Słońca jest inaczej. Między Słońcem a Ziemią panuje niemal idealna próżnia, a mimo to światło bez problemu do nas dociera. Dzieje się tak dlatego, że **fala elektromagnetyczna** nie jest drganiem powietrza ani żadnej substancji. Jest ona rozchodzącym się zaburzeniem samego **pola elektromagnetycznego**, w którym zmieniające się pole elektryczne wytwarza pole magnetyczne, a zmieniające się pole magnetyczne z powrotem wytwarza pole elektryczne.

| cecha | fala mechaniczna | fala elektromagnetyczna |
|---|---|---|
| co drga | cząsteczki ośrodka (np. wody, powietrza, stali) | pole elektryczne i pole magnetyczne |
| czy potrzebuje ośrodka | tak, w próżni się nie rozchodzi | nie, biegnie nawet przez próżnię |
| przykłady | dźwięk, fale na wodzie, fale sejsmiczne | światło, podczerwień, Wi-Fi, radio, promieniowanie X |
| typ drgań | poprzeczna (np. sznur) lub podłużna (np. dźwięk w powietrzu) | w próżni zawsze poprzeczna |
| prędkość w próżni | nie rozchodzi się | około $300\,000\text{ km/s}$ ($c \approx 3 \cdot 10^8\text{ m/s}$) |

```callout
kind: definicja
title: Fala poprzeczna, podłużna i czoło fali
text: 'W **fali poprzecznej** drgania odbywają się prostopadle do kierunku rozchodzenia się fali (jak przy machaniu sznurem w górę i w dół, gdy garb biegnie przed siebie). W **fali podłużnej** cząsteczki drgają wzdłuż kierunku biegu fali, tworząc naprzemienne zagęszczenia i rozrzedzenia (tak rozchodzi się dźwięk w powietrzu). **Czoło fali** to powierzchnia (lub linia, np. okrąg na wodzie) łącząca punkty, do których fala dotarła w tej samej chwili i które drgają w tej samej fazie.'
```

## Jak wygląda fala elektromagnetyczna i jak liczymy jej prędkość?

W scenie poniżej zobaczysz, jak drgające elektrony w antenie nadawczej wysyłają falę elektromagnetyczną. Zwróć uwagę na to, że oba pola są do siebie prostopadłe i oba są prostopadłe do kierunku biegu fali, a także na klamrę oznaczającą **długość fali** ($\lambda$, czytamy „lambda”).

```scene
model: fizyka/fala-elektromagnetyczna
title: Fala elektromagnetyczna z bliska
caption: Zmieniaj częstotliwość drgań i obserwuj długość fali. Możesz włączać i wyłączać osobno pole elektryczne (żółte) oraz magnetyczne (fioletowe).
height: 480
controls:
  - { id: czestotliwosc, label: Częstotliwość drgań, type: slider, min: 0.4, max: 1.6, step: 0.1, value: 0.8 }
  - { id: pokazE, label: Pole elektryczne, type: toggle, value: true }
  - { id: pokazB, label: Pole magnetyczne, type: toggle, value: true }
  - { id: nadajnik, label: Nadajnik włączony, type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Drgające ładunki w antenie
    text: Nadajnik wprawia elektrony w pręcie anteny w rytmiczne drgania w górę i w dół. Każdy ładunek, który przyspiesza lub hamuje, zaburza pole elektromagnetyczne wokół siebie.
    camera: [-2.3, 0.7, 5.3]
    target: [-3.5, -0.3, 0]
    state: { pokazE: false, pokazB: false, nadajnik: true, czestotliwosc: 0.8, zwolnij: false }
  - title: Fala poprzeczna dwóch pól
    text: Zmieniające się pole elektryczne (żółte, pionowe) i pole magnetyczne (fioletowe, poziome) podtrzymują się nawzajem i biegną naprzód wzdłuż limonkowej strzałki. Ponieważ oba pola drgają prostopadle do kierunku biegu, fala elektromagnetyczna w próżni jest falą poprzeczną.
    camera: [8.2, 3.0, 5.2]
    target: [0.4, -0.2, 0]
    state: { pokazE: true, pokazB: true }
  - title: Długość fali a częstotliwość
    text: Klamra zaznacza jedną długość fali ($\lambda$), czyli odległość między sąsiednimi grzbietami. Gdy zwiększysz częstotliwość drgań prawie dwukrotnie, fala nadal biegnie z tą samą prędkością, ale jej grzbiety leżą bliżej siebie, więc długość fali skraca się dwukrotnie.
    camera: [0, 0.9, 11.8]
    target: [0, -0.3, 0]
    state: { pokazE: true, pokazB: false, czestotliwosc: 1.5, klamra: true }
  - title: Przekaz energii do odbiornika
    text: Gdy fala dociera do anteny odbiorczej, jej pole elektryczne zaczyna poruszać elektronami w drugim pręcie. Wyłącz nadajnik, a przekonasz się, że wysłany już fragment fali biegnie dalej samodzielnie, dopóki nie minie odbiornika.
    focus: odbiornik
    camera: [1.6, 1.4, 6.6]
    target: [2.6, -0.4, 0]
    state: { pokazE: true, pokazB: true, nadajnik: true }
parts:
  - id: nadajnik
    name: Antena nadawcza
    text: Metalowy pręt z układem zasilającym, który wymusza rytmiczne drgania elektronów.
  - id: elektrony
    name: Elektrony w antenie
    text: Drgające ładunki ujemne będące źródłem fali elektromagnetycznej.
  - id: pole-e
    name: Pole elektryczne
    text: Składowa elektryczna fali, drgająca pionowo i prostopadle do kierunku rozchodzenia się fali.
  - id: pole-b
    name: Pole magnetyczne
    text: Składowa magnetyczna fali, drgająca poziomo, w zgodnej fazie z polem elektrycznym.
  - id: dlugosc-fali
    name: Długość fali
    text: Odległość między dwoma najbliższymi punktami drgającymi w tej samej fazie (na przykład sąsiednimi grzbietami).
  - id: kierunek
    name: Kierunek rozchodzenia się fali
    text: Wskazuje, dokąd fala przenosi energię. Jest prostopadły zarówno do pola elektrycznego, jak i magnetycznego.
  - id: odbiornik
    name: Antena odbiorcza
    text: Pręt, w którym pole elektryczne fali wprawia elektrony w drgania, zamieniając energię fali z powrotem na sygnał elektryczny.
```

```derivation
title: 'Wyprowadzenie wzoru na prędkość fali'
intro: 'W czasie jednego okresu $T$ źródło wykonuje jedno pełne drganie, a fala przesuwa się dokładnie o jedną długość fali $\lambda$. Wyprowadźmy podstawowy wzór obowiązujący dla **każdej** fali (zarówno mechanicznej, jak i elektromagnetycznej).'
steps:
  - label: 'Krok 1 – Prędkość jako droga przez czas'
    text: 'W jednorodnym ośrodku fala przebywa drogę $s = \lambda$ w czasie jednego okresu $t = T$:'
    eq: 'v = \frac{\lambda}{T}'
    op: 'Rozpisujemy ułamek jako iloczyn długości fali i odwrotności okresu'
    why: 'Symbol $v$ pochodzi od ang. *velocity* (prędkość fali w $\text{m/s}$), $\lambda$ (*lambda*) oznacza długość fali w metrach ($\text{m}$), a $T$ (od *time*) okres w sekundach ($\text{s}$). Wyodrębnienie czynnika $\frac{1}{T}$ pozwoli wprowadzić częstotliwość.'
  - eq: 'v = \lambda \cdot \frac{1}{T}'
    op: 'Podstawiamy związek częstotliwości z okresem $f = \frac{1}{T}$'
    why: 'Częstotliwość $f$ (od ang. *frequency*) jest odwrotnością okresu i wyraża się w hercach ($\text{Hz} = \text{s}^{-1}$). Jednostki zgadzają się: $\text{m} \cdot \text{Hz} = \text{m} \cdot \text{s}^{-1} = \text{m/s}$.'
  - label: 'Krok 2 – Podstawowy wzór falowy'
    eq: 'v = \lambda \cdot f'
    op: 'Dla fal elektromagnetycznych w próżni oznaczamy prędkość literą $c$'
    why: 'W próżni każda fala elektromagnetyczna biegnie z prędkością światła $c \approx 3 \cdot 10^8\ \text{m/s}$ (symbol $c$ od łac. *celeritas* – szybkość).'
  - label: 'Przypadek szczególny – fale elektromagnetyczne w próżni'
    eq: 'c = \lambda \cdot f'
result: 'Dla każdej fali obowiązuje zależność $v = \lambda \cdot f$, a dla fal elektromagnetycznych w próżni związek ten przyjmuje postać $c = \lambda \cdot f$ (gdzie $c \approx 3 \cdot 10^8\ \text{m/s}$).'
```

## Całe widmo fal elektromagnetycznych i jego wpływ na człowieka

Wszystkie fale elektromagnetyczne mają tę samą naturę fizyczną i w próżni biegną z jednakową prędkością $c$. Różnią się wyłącznie częstotliwością (a więc długością fali oraz energią pojedynczego fotonu, $E = h \cdot f$). Przesuń suwak na poniższej skali, aby obejrzeć całą rodzinę fal.

```scene
model: fizyka/widmo
title: Widmo fal elektromagnetycznych
caption: 'Wybierz rodzaj fali przyciskiem albo przeciągnij taśmę w bok, żeby przejść od fal radiowych do promieniowania gamma. Włącz powiększenie, aby zobaczyć barwy światła widzialnego.'
height: 500
markers: false
controls:
  - id: pasmo
    label: Rodzaj fali
    type: choice
    value: widzialne
    options:
      - { value: radio, label: radiowe }
      - { value: mikrofale, label: mikrofale }
      - { value: podczerwien, label: podczerwień }
      - { value: widzialne, label: światło }
      - { value: nadfiolet, label: nadfiolet }
      - { value: rentgen, label: rentgenowskie }
      - { value: gamma, label: gamma }
  - { id: miejsce, label: Przesuń taśmę, type: slider, min: 0, max: 100, step: 0.1, value: 61.7 }
  - { id: lupa, label: Powiększ pasmo widzialne, type: toggle, value: false }
  - { id: calosc, label: Całe widmo naraz, type: toggle, value: false }
steps:
  - title: Jedno ciągłe widmo
    text: Cała taśma obejmuje piętnaście rzędów wielkości długości fali, od kilometrów po pikometry. Każda kolejna główna kreska oznacza falę dziesięć razy krótszą i o dziesięć razy większej częstotliwości.
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: true, lupa: false, miejsce: 61.7 }
  - title: Fale radiowe i mikrofale
    text: To fale o najmniejszych częstotliwościach. Przenikają przez chmury i ściany budynków, dlatego służą do radiofonii, telewizji, telefonii komórkowej, nawigacji GPS, radarów i sieci Wi-Fi. Ich fotony mają zbyt małą energię, aby uszkadzać wiązania chemiczne w komórkach.
    focus: mikrofale
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: false, miejsce: 26 }
  - title: Podczerwień i światło widzialne
    text: Podczerwień wysyła niemal każde ciało wokół nas (tym silniej, im ma wyższą temperaturę); wykorzystują ją kamery termowizyjne, piloty i światłowody. Tuż obok leży wąskie pasmo światła widzialnego ($380\text{ nm}$ do $750\text{ nm}$), które odpowiada za widzenie oraz napędza fotosyntezę roślin.
    focus: widzialne
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: true, miejsce: 61.7 }
  - title: Nadfiolet, rentgen i gamma
    text: Po prawej stronie widma częstotliwość i energia pojedynczego fotonu rosną tak bardzo, że promieniowanie staje się **jonizujące**, czyli potrafi wyrywać elektrony z atomów i uszkadzać DNA. Daje to cenne zastosowania medyczne (diagnostyka RTG, radioterapia), ale wymaga rozsądnej ochrony.
    focus: rentgen
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: false, miejsce: 90 }
parts:
  - id: radio
    name: Fale radiowe
    text: Długość fali powyżej $1\text{ m}$. Łączność radiowa, telewizyjna i radioastronomia.
  - id: mikrofale
    name: Mikrofale
    text: Długość od $1\text{ mm}$ do $1\text{ m}$. Telefonia komórkowa, Wi-Fi, radary, łączność satelitarna i kuchenki mikrofalowe.
  - id: podczerwien
    name: Podczerwień
    text: Długość od $750\text{ nm}$ do $1\text{ mm}$. Promieniowanie cieplne ciał, termowizja, zdalne sterowanie, ogrzewanie.
  - id: widzialne
    name: Światło widzialne
    text: Wąski zakres od około $380\text{ nm}$ (fiolet) do $750\text{ nm}$ (czerwień), wykrywany przez ludzkie oko.
  - id: nadfiolet
    name: Nadfiolet (UV)
    text: Długość od $10\text{ nm}$ do $380\text{ nm}$. Pobudza syntezę witaminy D, ale w nadmiarze niszczy skórę i wzrok; warstwa ozonowa w atmosferze zatrzymuje najbardziej szkodliwą jego część.
  - id: rentgen
    name: Promieniowanie rentgenowskie (X)
    text: Fale rzędu rozmiarów atomu. Przenikają przez tkanki miękkie, a są silniej pochłaniane przez kości (diagnostyka medyczna i kontrola bagażu).
  - id: gamma
    name: Promieniowanie gamma
    text: Najkrótsze fale o największej energii fotonów, emitowane przez jądra atomowe i gwałtowne zjawiska kosmiczne. Stosowane w radioterapii i sterylizacji.
  - id: oko
    name: Ludzkie oko
    text: Reaguje wyłącznie na wąski wycinek widma elektromagnetycznego, w którym Słońce świeci najmocniej i który dobrze przechodzi przez ziemską atmosferę.
  - id: tasma
    name: Skala logarytmiczna widma
    text: Każda kolejna podziałka oznacza dziesięciokrotne skrócenie długości fali i dziesięciokrotny wzrost częstotliwości.
```

```callout
kind: uwaga
title: 'Wpływ fal na zdrowie: kluczowa jest granica jonizacji'
text: 'Fale radiowe, mikrofale (w tym Wi-Fi i sieci komórkowe) oraz podczerwień są promieniowaniem **niejonizującym**. Ich fotony mają zbyt małą energię, aby rozerwać wiązania w cząsteczce DNA (fotony fal radiowych i mikrofal – aż miliony razy za małą). Przy bardzo dużych mocach mogą jedynie ogrzewać tkanki – dlatego kuchenka mikrofalowa ma metalową osłonę. Dopiero silny nadfiolet, promieniowanie rentgenowskie oraz promieniowanie gamma są **jonizujące** i mogą bezpośrednio uszkadzać komórki.'
```

## Zadania i utrwalenie

```reveal
title: 'Zadanie: Długość fali stacji radiowej'
prompt: 'Stacja radiowa nadaje na częstotliwości $f = 100\text{ MHz}$ (czyli $10^8\text{ Hz}$). Oblicz długość tej fali w powietrzu, przyjmując prędkość fali elektromagnetycznej równą $c = 3 \cdot 10^8\text{ m/s}$.'
hint: 'Przekształć wzór $c = \lambda \cdot f$, aby wyznaczyć długość fali $\lambda$.'
steps:
  - label: 'Krok 1 – Zapisanie danych w jednostkach SI'
    eq: 'f = 100\ \text{MHz} = 10^8\ \text{Hz}, \qquad c = 3 \cdot 10^8\ \text{m/s}'
    op: 'Zapisujemy związek między prędkością, długością i częstotliwością fali elektromagnetycznej'
    why: 'Przedrostek mega ($\text{M}$) oznacza milion ($10^6$), więc $100\ \text{MHz} = 10^8\ \text{Hz}$. Symbol $c$ (od łac. *celeritas*) oznacza prędkość fali elektromagnetycznej w próżni, która w powietrzu ma niemal identyczną wartość.'
  - label: 'Krok 2 – Przekształcenie wzoru względem długości fali $\lambda$'
    eq: 'c = \lambda \cdot f'
    op: 'Dzielimy obie strony równania przez częstotliwość $f$'
    why: 'Szukamy długości fali $\lambda$ (*lambda*), która jest pomnożona przez częstotliwość $f$ (od ang. *frequency*). Ponieważ $f > 0$, dzielenie obu stron przez $f$ bezpiecznie wyizoluje $\lambda$.'
  - eq: '\lambda = \frac{c}{f}'
    op: 'Podstawiamy dane liczbowe z jednostkami'
    why: 'Ponieważ $1\ \text{Hz} = 1\ \text{s}^{-1}$, iloraz jednostek $\frac{\text{m/s}}{\text{s}^{-1}}$ upraszcza się dokładnie do metra ($\text{m}$).'
  - label: 'Krok 3 – Obliczenie długości fali'
    eq: '\lambda = \frac{3 \cdot 10^8\ \text{m/s}}{10^8\ \text{Hz}}'
    op: 'Skracamy potęgę $10^8$ w liczniku i mianowniku'
    why: 'Identyczny czynnik $10^8$ w liczniku i mianowniku znosi się od razu, więc nie trzeba rozpisywać milionów.'
  - eq: '\lambda = 3\ \text{m}'
result: 'Długość fali wynosi $\lambda = 3\ \text{m}$. Grzbiety fali nadawanej przez taką stację radiową są oddalone od siebie o trzy metry.'
```

```match
title: Dopasuj zakres widma do głównego zastosowania lub skutku
pairs:
  - { left: 'mikrofale', right: 'łączność Wi-Fi, telefony komórkowe i radary' }
  - { left: 'podczerwień', right: 'kamery termowizyjne i odczuwanie ciepła od grzejnika' }
  - { left: 'nadfiolet', right: 'synteza witaminy D, oparzenia słoneczne i odkażanie' }
  - { left: 'promieniowanie rentgenowskie', right: 'obrazowanie kości i tomografia komputerowa' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Dlaczego dźwięk nie rozchodzi się w przestrzeni kosmicznej, podczas gdy światło dociera do nas nawet z odległych galaktyk?
    options:
      - text: Dźwięk jest falą mechaniczną i wymaga cząsteczek ośrodka, natomiast światło jest falą elektromagnetyczną rozchodzącą się w polu również w próżni.
        correct: true
      - text: Dźwięk ma za małą prędkość, żeby pokonać odległość ze Słońca.
        feedback: Nawet powolna fala dotarłaby z czasem, gdyby istniał ośrodek. W próżni dźwięk w ogóle nie powstaje.
      - text: Fale świetlne są falami podłużnymi, a dźwiękowe poprzecznymi.
        feedback: 'Jest dokładnie odwrotnie: w powietrzu dźwięk jest falą podłużną, a światło w próżni jest falą poprzeczną.'
  - question: 'Dźwięk w powietrzu rozchodzi się z prędkością około $340\text{ m/s}$. Ile wynosi długość fali dźwiękowej o częstotliwości $170\text{ Hz}$?'
    options:
      - text: '$2\text{ m}$'
        correct: true
      - text: '$0{,}5\text{ m}$'
        feedback: 'Dzielimy prędkość przez częstotliwość ($\lambda = \frac{v}{f}$): dzielenie $340\ \text{m/s}$ przez $170\ \text{Hz}$ daje $2\ \text{m}$.'
      - text: '$510\text{ m}$'
  - question: Które z wymienionych fal należą do promieniowania jonizującego?
    multiple: true
    options:
      - { text: promieniowanie rentgenowskie, correct: true }
      - { text: promieniowanie gamma, correct: true }
      - { text: fale radiowe FM }
      - { text: mikrofale z routera Wi-Fi }
    explanation: Promieniowanie jonizujące wymaga dużej energii pojedynczego fotonu, więc obejmuje dopiero silny nadfiolet, promieniowanie rentgenowskie i promieniowanie gamma.
```

## Podsumowanie

- Każda fala przenosi **energię i informację** bez przemieszczania samej materii na duże odległości.
- **Fale mechaniczne** (np. dźwięk, fale na wodzie) wymagają ośrodka materialnego, natomiast **fale elektromagnetyczne** są zaburzeniem pola i rozchodzą się także w próżni z prędkością $c \approx 300\,000\text{ km/s}$.
- Związek między prędkością, długością i częstotliwością fali ma postać $v = \lambda \cdot f$.
- Zakresy widma elektromagnetycznego różnią się wyłącznie częstotliwością (a więc długością fali i energią fotonu); dopiero promieniowanie o dużych częstotliwościach (daleki UV, X, gamma) działa jonizująco.
