---
title: "Wielka powtórka: elektromagnetyzm, światło kwantowe i współczesny Wszechświat"
requirements: ["VI.2", "VIII.2", "VIII.4", "VIII.6", "IX.3", "X.2", "X.4", "XI.12"]
minutes: 45
status: szkic
goals:
  - połączysz w jeden spójny obraz zjawiska elektrostatyki, magnetyzmu, indukcji elektromagnetycznej, fizyki kwantowej światła i astrofizyki,
  - utrwalisz wszystkie kluczowe wielkości fizyczne klasy III wraz z ich symbolami i angielskimi odpowiednikami,
  - rozwiążesz przekrojowe zadania rachunkowe i koncepcyjne z prawa Coulomba, transformatora, zjawiska fotoelektrycznego oraz teorii względności,
  - sprawdzisz swoją gotowość na przekrojowym quizie podsumowującym cały rok nauki.
keywords: [elektromagnetyzm, prawo Coulomba, indukcja elektromagnetyczna, transformator, dualizm korpuskularno-falowy, foton, widma liniowe, teorie względności]
---

## Jedno zdjęcie nocnego nieba i cały rok fizyki w jednej sekundzie

Wyobraź sobie, że robisz wieczorem zdjęcie rozgwieżdżonego nieba smartfonem. W tej pojedynczej sekundzie spotykają się niemal wszystkie wielkie idee fizyki, które towarzyszyły Ci przez cały rok szkolny:
- akumulator i układy w telefonie korzystają z praw **elektrostatyki** i **prądu elektrycznego**, a prąd w domowym gniazdku dotarł z elektrowni dzięki **indukcji elektromagnetycznej**, prądnicy i **transformatorom**;
- światło odległej gwiazdy – powstałej z obłoku gazu i rozgrzewanej **syntezą termojądrową** – biegło przez zakrzywioną **czasoprzestrzeń**, ugięło się lekko w obiektywie przez **dyfrakcję**, a w krzemowej matrycy aparatu uwolniło elektrony dzięki **efektowi fotoelektrycznemu** (wewnętrznemu, pokrewnemu zjawisku fotoelektrycznemu zewnętrznemu);
- wreszcie sam telefon zapisał dokładne współrzędne zdjęcia dzięki satelitom **GPS**, których zegary wymagają poprawek ze **szczególnej i ogólnej teorii względności**.

To dowód, że elektrostatyka i magnetyzm, indukcja elektromagnetyczna, fizyka kwantowa i kosmologia nie są osobnymi szufladkami – to cztery rozdziały jednej opowieści o oddziaływaniach, polach i energii.

## Mapa wielkich połączeń

```text
  ============================================================================
                  MAPA WIELKICH POLACZEN FIZYKI KLASY III
  ============================================================================

    [LADUNEK q] --- spoczywa ---> [POLE ELEKTRYCZNE E] (prawo Coulomba)
         |
     porusza sie (prad I)
         v
    [POLE MAGNETYCZNE B] <===> [SILA LORENTZA] ---> silniki, glosniki, zorze
         |
    zmienia sie w czasie!
         v
    [INDUKCJA FARADAYA] ---> pradnica AC (50 Hz) ---> transformator (U1/U2=n1/n2)
         |
    wzajemnie napedzajace sie zmienne pola E i B
         v
    [FALA ELEKTROMAGNETYCZNA / SWIATLO]
       |                                     |
       +--> natura FALOWA                    +--> natura KWANTOWA (fotony E = hf)
       |    polaryzacja, dyfrakcja,          |    zjawisko fotoelektryczne,
       |    interferencja                    |    widma liniowe atomow
       |                                     |
       +------------------+------------------+
                          v
    [WSPOLCZESNY WSZECHSWIAT]
       - widma gwiazd zdradzaja ich sklad i predkosc (ciemna materia!)
       - synteza jadrowa i ewolucja gwiazd tworza pierwiastki
       - stalosc predkosci c ---> dylatacja czasu, OTW i nawigacja GPS
```

## Cztery filary roku w pigułce

```steps
title: Przegląd czterech filarów fizyki klasy III
steps:
  - icon: ⚡
    title: 'Filar 1: Ładunki, pola i siła magnetyczna'
    text: 'Prawo Coulomba $F_e = k \frac{\lvert q_1 q_2 \rvert}{r^2}$ przypomina wzór na grawitację, ale siła elektryczna może zarówno przyciągać, jak i odpychać oraz dla dwóch protonów jest około $10^{36}$ razy silniejsza. Poruszające się ładunki tworzą pole magnetyczne $B$ i doświadczają w nim **siły Lorentza** (lub elektrodynamicznej) skierowanej prostopadle do ruchu – na tym opierają się silniki elektryczne i zorze polarne.'
  - icon: 🧲
    title: 'Filar 2: Indukcja, prąd przemienny (AC) i transformator'
    text: 'Odkrycie Faradaya głosi, że prąd indukcyjny rodzi się wtedy, gdy strumień pola magnetycznego **zmienia się w czasie** (a reguła Lenza gwarantuje zachowanie energii). Obracająca się ramka w prądnicy daje napięcie przemienne (AC, w Polsce $50\text{ Hz}$ i $230\text{ V}$ skutecznego). **Transformator** ($\frac{U_1}{U_2} = \frac{n_1}{n_2}$) wymaga zmiennego prądu (nie działa dla stałego napięcia z baterii DC) i pozwala podnosić napięcie do setek kilowoltów, co drastycznie zmniejsza prąd i straty cieplne $P_{\text{str}} = I^2 R$ w sieci.'
  - icon: 🌈
    title: 'Filar 3: Fala, foton i kod kreskowy atomów'
    text: 'Światło ma podwójną naturę (**dualizm korpuskularno-falowy**). **Polaryzacja** dowodzi, że jest falą poprzeczną, a **dyfrakcja i interferencja** ujawniają jego nakładanie się jak fale na wodzie. W zderzeniu z materią światło działa jednak jak strumień porcji energii – **fotonów** ($E = h f$, czyli $E = \frac{h c}{\lambda}$). Wyjaśnia to **zjawisko fotoelektryczne** ($h f = W + E_{k,\text{maks}}$) oraz **widma liniowe**, będące odciskiem palca skwantowanych poziomów energetycznych każdego pierwiastka.'
  - icon: 🌌
    title: 'Filar 4: Gwiazdy, teorie Einsteina i otwarte zagadki kosmosu'
    text: 'Gwiazdy trwają dzięki równowadze hydrostatycznej, a ich los zależy od masy (białe karły vs wybuchy supernowych, gwiazdy neutronowe i czarne dziury; supernowe oraz zderzenia gwiazd neutronowych wykuwają ciężkie pierwiastki). Stałość prędkości światła $c$ wymusza **dylatację czasu** ($\Delta t = \gamma \Delta t_0$) i **skrócenie długości**, a **ogólna teoria względności** tłumaczy grawitację zakrzywieniem czasoprzestrzeni (potwierdzonym każdego dnia przez GPS). Około $95\%$ Wszechświata wciąż kryją przed nami ciemna materia i ciemna energia.'
done: Mam przed oczami całą mapę fizyki klasy III
```

Trzy pierwsze filary sprawdź teraz w obrazie: w każdej scenie krok z pytaniem poprzedza krok z odpowiedzią – najpierw odpowiedz po swojemu, dopiero potem przejdź dalej.

```scene
model: fizyka/pole-ladunku
title: 'Przypomnij → sprawdź: ładunek i jego pole'
caption: 'Mały dodatni ładunek próbny można przeciągać po stole. Odległość jest w kratkach stołu, a siła w jednostkach umownych: 1 to siła w odległości jednej kratki od pojedynczego ładunku. Długości strzałek są złagodzone, liczby w etykiecie – dokładne.'
height: 500
controls:
  - id: zrodlo
    label: Ładunek
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - id: drugi
    label: Drugi ładunek
    type: choice
    value: brak
    options:
      - { value: brak, label: brak }
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: probnik, label: Ładunek próbny, type: toggle, value: true }
  - { id: pole, label: Mapa pola, type: toggle, value: false }
  - { id: linie, label: Linie pola, type: toggle, value: false }
steps:
  - title: 'Przypomnij: siła na ładunek próbny'
    text: 'Duży ładunek dodatni zmienia przestrzeń wokół siebie. Mały ładunek próbny to ujawnia: żółta strzałka pokazuje siłę, a etykieta – odległość i wartość siły. Dwa plusy się odpychają.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, linie: false, przestrzen: false }
  - title: 'Pytanie 1: dwa i trzy razy dalej'
    text: 'Przeciągnij ładunek próbny na odległość 1 kratki i odczytaj siłę. Zanim przesuniesz go dalej, zapisz przewidywanie: jaka będzie siła w odległości 2 kratek, a jaka w odległości 3 kratek?'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, linie: false, przestrzen: false }
  - title: 'Sprawdź 1: kwadrat odległości'
    text: 'Siła maleje do $\frac{1}{4}$ i do $\frac{1}{9}$ – sprawdź to próbnikiem. Linie pola pokazują powód: ta sama liczba linii przebija sferę o promieniu $2r$, która ma $4$ razy większą powierzchnię, więc pole jest tam $4$ razy rzadsze. Stąd $r^2$ w mianowniku prawa Coulomba – i prawa grawitacji.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, linie: true, przestrzen: false }
  - title: 'Pytanie 2: zmiana znaku'
    text: 'Ładunek próbny zostaje na miejscu, a duży ładunek zamieniamy na ujemny o tej samej wartości. Co stanie się ze strzałką siły: zmieni długość, zwrot, czy jedno i drugie?'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, linie: false, przestrzen: false }
  - title: 'Sprawdź 2: tylko zwrot'
    text: 'Strzałka odwróciła się ku ładunkowi – plus i minus się przyciągają – ale liczba w etykiecie jest ta sama. We wzorze $F_e = k \frac{\lvert q_1 q_2 \rvert}{r^2}$ stoi wartość bezwzględna: znaki ładunków decydują o zwrocie, nie o wartości siły. Grawitacja takiej zamiany nie zna, bo masa ma jeden znak.'
    state: { zrodlo: minus, drugi: brak, probnik: true, pole: false, linie: false, przestrzen: false }
  - title: 'Pytanie 3: między plusem a minusem'
    text: 'Na stole stoją teraz dwa ładunki: dodatni i ujemny. Wyobraź sobie dodatni ładunek próbny dokładnie w połowie odległości między nimi. Czy siły od obu ładunków się tam znoszą, czy dodają?'
    state: { zrodlo: plus, drugi: minus, probnik: false, pole: false, linie: false, przestrzen: false }
  - title: 'Sprawdź 3: siły się dodają'
    text: 'Plus odpycha próbnik, minus go przyciąga – oba pchnięcia mają ten sam zwrot, więc się **dodają**. Przeciągnij próbnik na środek i sprawdź liczbę. Pola pochodzące od kilku ładunków sumują się jak wektory w każdym punkcie.'
    state: { zrodlo: plus, drugi: minus, probnik: true, pole: true, linie: false, przestrzen: false }
  - title: 'Twoja kolej: dwa plusy'
    text: 'Zamień drugi ładunek na dodatni. Znajdź próbnikiem miejsce, w którym siła spada do zera, i wyjaśnij, dlaczego leży ono właśnie tam.'
    state: { zrodlo: plus, drugi: plus, probnik: true, pole: false, linie: false, przestrzen: false }
parts:
  - id: zrodlo
    name: Ładunek źródłowy
    text: 'Źródło pola elektrycznego. Dodatni jest różowy, ujemny – niebieski.'
  - id: drugi
    name: Drugi ładunek
    text: 'Ma tę samą wartość co pierwszy. Pola obu ładunków dodają się wektorowo.'
  - id: probnik
    name: Ładunek próbny
    text: 'Mały ładunek dodatni $q$, którym „pytamy” pole o siłę w danym punkcie: $E = \frac{F_e}{q}$.'
  - id: sila
    name: Siła elektryczna
    text: 'Żółta strzałka: kierunek, zwrot i wartość siły działającej na ładunek próbny.'
  - id: pole
    name: Mapa pola
    text: 'Strzałki pokazują, dokąd pole pchnęłoby dodatni ładunek w każdym punkcie stołu.'
  - id: linie
    name: Linie pola
    text: 'Wychodzą z plusa i wchodzą do minusa. Im gęściej biegną, tym silniejsze pole.'
```

```scene
model: fizyka/magnes-i-cewka
title: 'Przypomnij → sprawdź: indukcja elektromagnetyczna'
caption: 'Cewka jest połączona z żaróweczką i wskaźnikiem prądu, bez baterii. Napięcie jest liczone ze zmiany strumienia pola magnesu przez zwoje. Uproszczenia: brak oporu i samoindukcji, elektrony są ogromne i szybkie. Magnes można przeciągać.'
height: 430
controls:
  - { id: ruch, label: Magnes sam się rusza, type: toggle, value: false }
  - { id: tempo, label: Tempo, type: slider, min: 0.2, max: 2, step: 0.1, value: 1 }
  - id: biegun
    label: Biegun zwrócony do cewki
    type: choice
    value: n
    options:
      - { value: n, label: N }
      - { value: s, label: S }
  - { id: pokaz-pole, label: Pole elektryczne, type: toggle, value: false }
steps:
  - title: 'Przypomnij: obwód bez baterii'
    text: 'Cewka, żaróweczka i wskaźnik prądu tworzą zamknięty obwód, w którym nie ma żadnego źródła napięcia. Magnes leży daleko. Wskazówka stoi na zerze.'
    state: { scenka: daleko, ruch: false, pokaz-pole: false }
  - title: 'Pytanie 1: magnes w środku cewki'
    text: 'Magnes leży tuż przy cewce i jego pole już przenika zwoje – a prądu nie ma. Za chwilę wsuniemy go do środka, gdzie pole jest najsilniejsze, i tam zostawimy. Czy żaróweczka zaświeci na stałe?'
    state: { scenka: obok, ruch: false, pokaz-pole: false }
  - title: 'Sprawdź 1: tylko błysk'
    text: 'Żaróweczka błysnęła wyłącznie **w czasie ruchu**. Gdy magnes stanął, wskazówka wróciła na zero, choć strumień pola przez cewkę jest teraz największy. Napięcie indukuje nie sam strumień, lecz jego **zmiana w czasie**.'
    state: { scenka: wsun, ruch: false, pokaz-pole: false }
  - title: 'Pytanie 2: wysuwamy magnes'
    text: 'Magnes spoczywa w cewce. Teraz go wysuniemy. W którą stronę wychyli się wskazówka – tak samo jak przy wsuwaniu czy przeciwnie? Spróbuj uzasadnić odpowiedź regułą Lenza.'
    state: { scenka: w-srodku, ruch: false, pokaz-pole: false }
  - title: 'Sprawdź 2: przeciwny kierunek prądu'
    text: 'Przy wsuwaniu strumień rósł, przy wysuwaniu maleje – prąd płynie w drugą stronę. Za każdym razem cewka staje się elektromagnesem, który **przeszkadza** ruchowi: odpycha nadjeżdżający biegun i przyciąga odjeżdżający. Trzeba więc wykonać pracę, i to ona zamienia się w energię elektryczną.'
    state: { scenka: wysun, ruch: false, pokaz-pole: false }
  - title: 'Pytanie 3: dwa razy szybciej'
    text: 'Magnes jeździ teraz powoli tam i z powrotem, a żaróweczka ledwie się żarzy. Podwoimy tempo ruchu. Czy żaróweczka zaświeci dwa razy jaśniej, czy zmiana będzie większa?'
    state: { scenka: tam-i-z-powrotem, ruch: false, tempo: 0.6, pokaz-pole: false }
  - title: 'Sprawdź 3: szybciej znaczy mocniej'
    text: 'Ta sama zmiana strumienia zachodzi w dwa razy krótszym czasie, więc napięcie jest dwa razy większe. Moc wydzielana w żaróweczce rośnie z kwadratem napięcia – około czterokrotnie. Zauważ też, że wskazówka wychyla się na przemian w obie strony: tak powstaje prąd przemienny w prądnicy.'
    state: { scenka: tam-i-z-powrotem, ruch: false, tempo: 1.2, pokaz-pole: false }
  - title: 'Twoja kolej: odwróć magnes'
    text: 'Złap magnes i poruszaj nim samodzielnie. Potem przełącz biegun zwrócony do cewki na S. Zanim ruszysz magnesem, przewidź, co zmieni się we wskazaniach.'
    state: { scenka: swobodnie, ruch: false, pokaz-pole: false }
parts:
  - id: cewka
    name: Cewka
    text: 'Kilkanaście zwojów miedzianego drutu. Napięcia indukowane w zwojach się dodają – dlatego o napięciu transformatora decyduje liczba zwojów.'
  - id: magnes
    name: Magnes
    text: 'Magnes sztabkowy z biegunami N i S. Fioletowe linie to jego pole; liczba linii przechodzących przez zwoje obrazuje strumień.'
  - id: zarowka
    name: Żaróweczka
    text: 'Świeci tym jaśniej, im większe napięcie indukuje się w cewce. Jedynym źródłem energii jest praca wykonana przy poruszaniu magnesu.'
  - id: wskaznik
    name: Wskaźnik prądu
    text: 'Miernik z zerem pośrodku. Strona wychylenia pokazuje kierunek prądu indukcyjnego.'
  - id: elektrony
    name: Elektrony
    text: 'Ruszają tylko wtedy, gdy strumień pola przez cewkę się zmienia – i wszystkie naraz, w całym obwodzie.'
  - id: pole-e
    name: Wirowe pole elektryczne
    text: 'Powstaje wokół zmieniającego się pola magnetycznego i popycha elektrony wzdłuż drutu. Włącz przełącznik „Pole elektryczne”, żeby je zobaczyć.'
```

```scene
model: fizyka/foton-i-elektron
title: 'Przypomnij → sprawdź: foton i elektron'
caption: 'Płytka w modelu jest z cezu ($W \approx 2{,}1\text{ eV}$). Słupek pokazuje energię jednego fotonu w porównaniu z fotonem czerwonym (1 ×), biały pierścień – pracę wyjścia. Fotony i elektrony są ogromnie powiększone.'
height: 460
controls:
  - id: barwa
    label: Światło
    type: choice
    value: zielone
    options:
      - { value: podczerwien, label: podczerwień }
      - { value: czerwone, label: czerwone }
      - { value: zielone, label: zielone }
      - { value: niebieskie, label: niebieskie }
      - { value: nadfiolet, label: nadfiolet }
  - { id: jasnosc, label: Jasność lampy, type: slider, min: 0, max: 100, step: 1, value: 45, unit: "%" }
  - { id: ksiegowosc, label: Księgowość energii, type: toggle, value: false }
steps:
  - title: 'Przypomnij: jeden foton, jeden elektron'
    text: 'Zielone światło ($530\text{ nm}$) pada na cez. Każdy foton niesie $E = \frac{h c}{\lambda} \approx 2{,}3\text{ eV}$ i oddaje wszystko jednemu elektronowi. To odrobinę więcej niż praca wyjścia $W \approx 2{,}1\text{ eV}$, więc elektrony wylatują – powoli.'
    state: { barwa: zielone, jasnosc: 45, ksiegowosc: false }
  - title: 'Pytanie 1: zmieniamy barwę'
    text: 'Za chwilę zielone światło zastąpimy niebieskim ($460\text{ nm}$) o tej samej jasności. Co się zmieni: liczba wybijanych elektronów, ich prędkość, czy jedno i drugie? Oszacuj też $E_{k,\text{maks}}$.'
    state: { barwa: zielone, jasnosc: 45, ksiegowosc: false }
  - title: 'Sprawdź 1: rośnie energia elektronów'
    text: 'Foton niebieski ma ok. $2{,}7\text{ eV}$. Na wyjście z metalu nadal idzie $2{,}1\text{ eV}$, więc na ruch zostaje $E_{k,\text{maks}} \approx 0{,}6\text{ eV}$ zamiast $0{,}2\text{ eV}$ – elektrony wylatują szybciej. Fotonów na sekundę jest tyle samo, więc elektronów też.'
    focus: energia
    state: { barwa: niebieskie, jasnosc: 45, ksiegowosc: true }
  - title: 'Pytanie 2: przyciemniamy lampę'
    text: 'Niebieska lampa świeci teraz kilkakrotnie słabiej. Czy elektrony będą wylatywać wolniej? Czy przy bardzo słabym świetle trzeba poczekać, aż elektron „uzbiera” energię?'
    state: { barwa: niebieskie, jasnosc: 45, ksiegowosc: false }
  - title: 'Sprawdź 2: rzadziej, ale tak samo szybko'
    text: 'Elektronów jest mniej, bo mniej jest fotonów. Każdy trafiony elektron wylatuje jednak od razu i z tą samą energią, bo porcja $h f$ się nie zmieniła. Jasność decyduje o **liczbie** elektronów, częstotliwość – o ich **energii**.'
    state: { barwa: niebieskie, jasnosc: 8, ksiegowosc: false }
  - title: 'Pytanie 3: nadfiolet'
    text: 'Foton nadfioletu o długości fali $300\text{ nm}$ niesie ok. $4{,}1\text{ eV}$. Ile wyniesie $E_{k,\text{maks}}$ elektronów wybitych z cezu? Ile razy to więcej niż dla światła niebieskiego?'
    state: { barwa: niebieskie, jasnosc: 45, ksiegowosc: false }
  - title: 'Sprawdź 3: równanie Einsteina'
    text: '$E_{k,\text{maks}} = h f - W \approx 4{,}1\text{ eV} - 2{,}1\text{ eV} = 2{,}0\text{ eV}$ – ponad trzy razy więcej niż dla światła niebieskiego, choć energia fotonu wzrosła tylko półtora raza. Praca wyjścia jest stałą „opłatą”, więc cała nadwyżka trafia do energii kinetycznej.'
    focus: energia
    state: { barwa: nadfiolet, jasnosc: 45, ksiegowosc: true }
  - title: Twoja kolej
    text: 'Sprawdź pozostałe barwy przy różnych jasnościach i ułóż własne pytanie typu „co się stanie, gdy…” dla osoby z ławki. Odpowiedź uzasadnij równaniem $h f = W + E_{k,\text{maks}}$.'
    state: { barwa: zielone, jasnosc: 60, ksiegowosc: false }
parts:
  - id: lampa
    name: Lampa
    text: 'Jasność zmienia liczbę fotonów na sekundę, barwa – energię każdego z nich.'
  - id: foton
    name: Foton
    text: 'Kwant światła o energii $E = h f = \frac{h c}{\lambda}$. Oddaje ją w całości jednemu elektronowi.'
  - id: metal
    name: Płytka z cezu
    text: 'Metal o małej pracy wyjścia, $W \approx 2{,}1\text{ eV}$. Każdy metal ma własną wartość $W$.'
  - id: elektrony
    name: Elektrony
    text: 'Elektrony przy powierzchni metalu. Trafiony elektron albo od razu wylatuje, albo oddaje energię sieci metalu jako ciepło.'
  - id: zbieracz
    name: Zbieracz
    text: 'Elektroda zbierająca wybite elektrony. Ich liczba na sekundę to natężenie prądu fotoelektrycznego.'
  - id: energia
    name: Energia jednego fotonu
    text: 'Z włączoną „księgowością” słupek dzieli się na część „na wyjście” ($W$) i część „na ruch” ($E_{k,\text{maks}}$).'
  - id: prog
    name: Próg – praca wyjścia
    text: 'Poziom, który musi przekroczyć energia pojedynczego fotonu, żeby elektron opuścił metal.'
```

## Wielki słowniczek polsko-angielski i fiszki symboli

Zestaw poniżej zbiera kluczowe terminy i pochodzenie liter ze wszystkich rozdziałów. Najpierw przejrzyj tabelę, a potem przetestuj swoją pamięć na interaktywnych fiszkach!

| Pojęcie po polsku | Po angielsku | Symbol / kluczowy wzór i pochodzenie liter |
| :--- | :--- | :--- |
| Ładunek elektryczny | *Electric charge* | $q$ (od *quantity*); prawo Coulomba $F_e = k\frac{\lvert q_1 q_2 \rvert}{r^2}$ |
| Natężenie pola elektrycznego | *Electric field* | $E = \frac{F_e}{q}$ ($E$ od *Electric*, $F$ od *Force*) |
| Natężenie prądu, napięcie i opór | *Current*, *Voltage*, *Resistance* | $I$ (*Intensity*), $U$ (niem. *Unterschied*; ang. $V$ – *Voltage*), $R$ (*Resistance*) |
| Indukcja pola magnetycznego | *Magnetic field / flux density* | $B$ (jednostka: tesla $\text{T}$) |
| Siła Lorentza | *Lorentz force* | $F_L$ (działa na ładunek w ruchu z prędkością $v$ od *velocity* w polu $B$) |
| Indukcja elektromagnetyczna | *Electromagnetic induction* | wzbudzanie napięcia przez zmianę strumienia pola magnetycznego w czasie |
| Prąd przemienny | *Alternating current* | AC (okresowo zmienia kierunek; w sieci $f = 50\text{ Hz}$ od *frequency*) |
| Transformator | *Transformer* | $\frac{U_1}{U_2} = \frac{n_1}{n_2}$ ($n$ – *number of turns*, liczba zwojów) |
| Polaryzacja | *Polarization* | uporządkowanie kierunku drgań fali poprzecznej |
| Dyfrakcja i interferencja | *Diffraction* & *Interference* | uginanie fal na przeszkodach i nakładanie się (wzmocnienia / wygaszenia) |
| Foton | *Photon* | kwant światła; $E = h f$ oraz $E = \frac{h c}{\lambda}$ ($h$ – stała Plancka, $\lambda$ – długość fali) |
| Praca wyjścia | *Work function* | $W$ (od *Work*); minimalna energia potrzebna do wyrwania elektronu z metalu |
| Dylatacja czasu | *Time dilation* | $\Delta t = \gamma \Delta t_0$, gdzie $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}$ ($t$ – *time*, $c$ z łac. *celeritas*) |

```flashcards
title: 'Fiszki powtórkowe PL–EN: symbole, wzory i zjawiska klasy III'
cards:
  - { front: 'Ładunek elektryczny ($q$) – skąd litera i jak nazywa się po angielsku?', back: '*Electric charge*; litera $q$ pochodzi od *quantity* (ilość ładunku). Jednostka: kulomb ($\text{C}$).' }
  - { front: 'Pole elektryczne ($E$) i pole magnetyczne ($B$) – nazwy angielskie i główne źródła', back: '*Electric field* ($E$, wytwarzane przez każdy ładunek) oraz *Magnetic field* ($B$, wytwarzane przez ładunki w ruchu – prąd i spiny elektronów).' }
  - { front: 'Siła Lorentza (*Lorentz force*) – kiedy znika i w którą stronę działa?', back: 'Działa wyłącznie na **poruszające się** ładunki ($v \neq 0$) nierównolegle do linii pola $B$. Jest zawsze prostopadła do prędkości $v$ i do pola $B$, więc zakrzywia tor, ale nie zmienia wartości prędkości.' }
  - { front: 'Indukcja elektromagnetyczna (*electromagnetic induction*) – jeden warunek konieczny', back: 'Pole magnetyczne przenikające obwód (strumień) musi się **zmieniać w czasie**! Sam nieruchomy magnes w nieruchomej cewce nie daje żadnego prądu.' }
  - { front: 'Prąd przemienny (*Alternating current*, AC) i transformator (*transformer*)', back: 'Transformator ($\frac{U_1}{U_2} = \frac{n_1}{n_2}$) działa tylko dla AC, bo potrzebuje zmiennego pola magnetycznego w rdzeniu. Podnosząc napięcie, obniża prąd i straty cieplne $I^2 R$.' }
  - { front: 'Polaryzacja (*polarization*) – czego dokładnie dowodzi w przypadku światła?', back: 'Dowodzi, że światło jest **falą poprzeczną** (drgania pola elektrycznego zachodzą prostopadle do kierunku biegu fali). Fale podłużne, jak dźwięk w powietrzu, nie ulegają polaryzacji.' }
  - { front: 'Dyfrakcja (*diffraction*) i interferencja (*interference*) – jak je odróżnić?', back: 'Dyfrakcja to uginanie się fali na krawędzi lub szczelinie. Interferencja to nakładanie się spójnych fal, dające na ekranie na zmianę jasne (wzmocnienie) i ciemne (wygaszenie) prążki.' }
  - { front: 'Foton (*photon*) i praca wyjścia (*work function*, $W$) – związek w efekcie fotoelektrycznym', back: 'Jeden foton o energii $E = hf$ trafia jeden elektron: $h f = W + E_{k,\text{maks}}$. Jeśli $hf < W$, elektrony w ogóle nie wylatują, niezależnie od jasności światła!' }
  - { front: 'Widmo liniowe (*line spectrum*) – dlaczego jest „kodem kreskowym” pierwiastka?', back: 'Elektrony w atomie mogą zajmować tylko **skwantowane** poziomy energetyczne, więc atom emituje i pochłania fotony o ściśle określonych częstotliwościach, niepowtarzalnych dla każdego pierwiastka.' }
  - { front: 'Dylatacja czasu (*time dilation*) i korekta GPS', back: '$\Delta t = \gamma \Delta t_0$ (zegar w ruchu tyka wolniej) oraz grawitacyjna dylatacja czasu (w słabszej grawitacji czas biegnie szybciej). W GPS łącznie daje to $+38\,\mu\text{s/dobę}$, czyli ponad $11\text{ km}$ błędu dziennie bez poprawek!' }
```

## Cztery zadania przekrojowe z pełnym rozwiązaniem

Spróbuj rozwiązać każde zadanie samodzielnie na kartce, zanim otworzysz podpowiedź i odpowiedź. Każde z nich łączy rachunek ze zrozumieniem mechanizmu fizycznego.

```reveal
title: 'Zadanie 1: Prawo Coulomba kontra grawitacja'
prompt: 'Dwa małe naelektryzowane ciała o ładunkach $q_1 = 2\,\mu\text{C}$ ($2 \cdot 10^{-6}\text{ C}$) oraz $q_2 = 3\,\mu\text{C}$ ($3 \cdot 10^{-6}\text{ C}$) znajdują się w próżni w odległości $r = 0{,}3\text{ m}$ ($k = 9 \cdot 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$). (a) Oblicz wartość siły odpychania elektrostatycznego między nimi. (b) Ile wyniesie ta siła, jeśli zwiększymy odległość $3$ razy, a ładunek $q_1$ podwoimy? (c) Wyjaśnij, dlaczego między Słońcem a Ziemią dominuje grawitacja, skoro siła elektryczna między dwoma protonami jest ok. $10^{36}$ razy silniejsza.'
hint: 'W (a) pamiętaj o podniesieniu odległości $0{,}3\text{ m}$ do kwadratu ($0{,}09\text{ m}^2$). W (b) zauważ, że $F_e \propto \frac{q_1}{r^2}$, więc podwojenie $q_1$ mnoży siłę przez $2$, a potrojenie $r$ dzieli ją przez $3^2 = 9$.'
intro: 'Dane: $q_1 = 2\,\mu\text{C}$, $q_2 = 3\,\mu\text{C}$, $r = 0{,}3\text{ m}$, $k = 9 \cdot 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$. Szukane: (a) siła $F_e$; (b) siła po potrojeniu odległości i podwojeniu $q_1$; (c) powód, dla którego w kosmosie dominuje grawitacja.'
idea: 'Prawo Coulomba $F_e = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}$ jest zbudowane jak prawo grawitacji: siła rośnie z iloczynem ładunków i maleje z kwadratem odległości. Różnica jest jedna, ale kluczowa: ładunki mają dwa znaki, a masa – tylko jeden.'
parts:
  - label: '(a) Siła elektrostatyczna'
    task: 'F_e = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}'
    steps:
      - eq: 'r^2 = (0{,}3\text{ m})^2 = 9 \cdot 10^{-2}\text{ m}^2'
        op: 'Podstawiamy dane do prawa Coulomba'
        why: '$0{,}3^2 = 0{,}09 = 9 \cdot 10^{-2}$ – w tym zapisie widać dziewiątkę, która skróci się z dziewiątką w stałej $k$.'
      - eq: 'F_e = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot \frac{2 \cdot 10^{-6}\text{ C} \cdot 3 \cdot 10^{-6}\text{ C}}{9 \cdot 10^{-2}\text{ m}^2}'
        op: 'Skracamy $9$ i jednostki, mnożymy $2 \cdot 3 = 6$ i łączymy potęgi: $9 - 6 - 6 + 2 = -1$'
        why: '$\text{C}^2$ i $\text{m}^2$ skracają się z jednostką stałej $k$ – zostaje niuton. Wykładniki z licznika dodajemy, a wykładnik z mianownika odejmujemy: $-(-2) = +2$.'
    final: 'F_e = 6 \cdot 10^{-1}\text{ N} = 0{,}6\text{ N}'
  - label: '(b) Siła po zmianach'
    task: 'F''_e = F_e \cdot \frac{2}{3^2}'
    idea: 'Stałej $k$ nie potrzebujemy: siła jest proporcjonalna do $q_1$, więc podwojenie $q_1$ mnoży ją przez $2$, a potrojenie odległości dzieli ją przez $3^2 = 9$ – jak w grawitacji, trzy razy dalej to dziewięć razy słabiej.'
    steps:
      - eq: 'F''_e = 0{,}6\text{ N} \cdot \frac{2}{9} = \frac{1{,}2}{9}\text{ N}'
        op: 'Rozszerzamy ułamek przez $10$ i skracamy przez $6$: $\frac{12}{90} = \frac{2}{15}$'
        why: 'Rozszerzanie (mnożenie licznika i mianownika przez $10$) usuwa przecinek, a skracanie (dzielenie obu przez $6$) upraszcza ułamek – wartość się nie zmienia.'
    final: 'F''_e = \frac{2}{15}\text{ N} \approx 0{,}133\text{ N}'
  - label: '(c) Dlaczego w kosmosie rządzi grawitacja?'
    idea: 'Między dwoma protonami siła elektryczna wygrywa ok. $10^{36}$ razy. O skali kosmicznej decyduje jednak to, że ładunki mają dwa znaki, a masa – tylko jeden.'
    steps:
      - text: 'Gwiazdy i planety zawierają niemal dokładnie tyle samo protonów co elektronów, więc w dużej skali są elektrycznie obojętne: przyciągania i odpychania wzajemnie się znoszą. Masa jest zawsze dodatnia – grawitacja wszystkich kawałków materii się sumuje, dlatego to ona kształtuje orbity planet i galaktyki.'
    final: '\text{w dużej skali dominuje grawitacja}'
```

```reveal
title: 'Zadanie 2: Transformator i straty przesyłu mocy w sieci energetycznej'
prompt: 'Elektrownia przesyła moc $P = 200\text{ kW}$ ($200\,000\text{ W}$) linią o oporze $R = 5\,\Omega$. Na wyjściu stoi idealny transformator podwyższający o liczbie zwojów $n_1 = 500$ i $n_2 = 10\,000$, zasilany napięciem $U_1 = 1000\text{ V}$. (a) Oblicz napięcie wyjściowe $U_2$ za transformatorem. (b) Oblicz natężenie prądu w linii $I_2$ i straty cieplne $P_{\text{str}} = I_2^2 R$. (c) Policz, jakie byłyby straty, gdyby przesłano tę samą moc bezpośrednio przy napięciu $U_1 = 1000\text{ V}$.'
hint: 'Najpierw z przekładni $\frac{U_2}{U_1} = \frac{n_2}{n_1}$ wyznacz $U_2$. Następnie natężenie prądu znajdziesz ze wzoru $I = \frac{P}{U}$ (przekształconego z $P = U \cdot I$).'
intro: 'Dane: $P = 200\,000\text{ W}$, $R = 5\,\Omega$, $n_1 = 500$, $n_2 = 10\,000$, $U_1 = 1000\text{ V}$, transformator idealny. Szukane: (a) napięcie $U_2$; (b) prąd $I_2$ i straty w linii; (c) straty bez transformatora.'
idea: 'Transformator zmienia napięcie tyle razy, ile razy zmienia się liczba zwojów – przez każdy zwój przechodzi ten sam strumień. Tę samą moc $P = U \cdot I$ przy wyższym napięciu niesie mniejszy prąd, a przewody grzeje prąd: straty $P_{\text{str}} = I^2 \cdot R$ rosną z kwadratem natężenia.'
parts:
  - label: '(a) Napięcie za transformatorem'
    task: '\frac{U_2}{U_1} = \frac{n_2}{n_1}'
    steps:
      - eq: '\frac{U_2}{U_1} = \frac{n_2}{n_1}'
        op: 'Mnożymy obie strony przez $U_1$'
        why: 'Na każdy zwój przypada tyle samo woltów, więc napięcia mają się tak jak liczby zwojów. Mnożenie przez $U_1$ zostawia po lewej samo $U_2$.'
      - eq: 'U_2 = U_1 \cdot \frac{n_2}{n_1} = 1000\text{ V} \cdot \frac{10\,000}{500}'
        op: 'Liczymy przekładnię: $10\,000 : 500 = 20$'
      - eq: 'U_2 = 1000\text{ V} \cdot 20'
    final: 'U_2 = 20\,000\text{ V} = 20\text{ kV}'
  - label: '(b) Prąd i straty w linii wysokiego napięcia'
    task: 'I_2 = \frac{P}{U_2}, \qquad P_{\text{str},2} = I_2^2 \cdot R'
    steps:
      - eq: 'I_2 = \frac{200\,000\text{ W}}{20\,000\text{ V}} = 10\text{ A}'
        op: 'Podstawiamy prąd do wzoru na straty'
        why: '$I = \frac{P}{U}$ to wzór $P = U \cdot I$ podzielony stronami przez $U$; wat przez wolt to amper. A straty: na przewodzie każdy kulomb traci energię $I \cdot R$, a w każdej sekundzie przepływa ich $I$ – razem $I^2 \cdot R$.'
      - eq: 'P_{\text{str},2} = (10\text{ A})^2 \cdot 5\,\Omega = 100\text{ A}^2 \cdot 5\,\Omega'
    final: 'P_{\text{str},2} = 500\text{ W} = 0{,}5\text{ kW}'
  - label: '(c) Bez transformatora'
    task: 'I_1 = \frac{P}{U_1}, \qquad P_{\text{str},1} = I_1^2 \cdot R'
    steps:
      - eq: 'I_1 = \frac{200\,000\text{ W}}{1000\text{ V}} = 200\text{ A}'
        op: 'Podstawiamy prąd do wzoru na straty'
        why: 'Napięcie jest $20$ razy niższe, więc tę samą moc niesie prąd $20$ razy większy – a straty, zależne od kwadratu prądu, rosną $20^2 = 400$ razy.'
      - eq: 'P_{\text{str},1} = (200\text{ A})^2 \cdot 5\,\Omega = 40\,000\text{ A}^2 \cdot 5\,\Omega'
    final: 'P_{\text{str},1} = 200\,000\text{ W} = 200\text{ kW}'
result: 'Z transformatorem tracimy $500\text{ W}$, czyli zaledwie $0{,}25\%$ przesyłanej mocy; bez niego – całe $200\text{ kW}$, czyli $400$ razy więcej. Spadek napięcia na linii $\Delta U = I_1 \cdot R = 200\text{ A} \cdot 5\,\Omega$ wyniósłby wtedy całe $1000\text{ V}$ – do odbiorców nie dotarłaby żadna energia.'
```

```reveal
title: 'Zadanie 3: Foton, praca wyjścia i zjawisko fotoelektryczne'
prompt: 'Na płytkę z sodu o pracy wyjścia $W = 2{,}3\text{ eV}$ padają kolejno: światło czerwone (energia pojedynczego fotonu $E_1 = 2{,}0\text{ eV}$) oraz światło ultrafioletowe o częstotliwości $f_2 = 1{,}0 \cdot 10^{15}\text{ Hz}$. Przyjmij $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$ oraz $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$. (a) Oblicz energię fotonu UV w dżulach i w elektronowoltach. (b) Która wiązka wywoła efekt fotoelektryczny i jaką maksymalną energię kinetyczną (w $\text{eV}$) uzyskają wybite elektrony? (c) Czy $1000$-krotne zwiększenie jasności światła czerwonego spowoduje wybicie elektronów?'
hint: 'Skorzystaj ze wzoru $E = h f$, a potem podziel wynik w dżulach przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$. Maksymalna energia kinetyczna to $E_{k,\text{maks}} = E_{\text{fotonu}} - W$.'
intro: 'Dane: $W = 2{,}3\text{ eV}$, $E_1 = 2{,}0\text{ eV}$ (światło czerwone), $f_2 = 1{,}0 \cdot 10^{15}\text{ Hz}$ (ultrafiolet), $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$, $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$. Szukane: (a) energia fotonu UV; (b) która wiązka wybija elektrony i z jaką $E_{k,\text{maks}}$; (c) skutek zwiększenia jasności światła czerwonego.'
idea: 'Światło oddaje energię porcjami – fotonami o energii $E = h \cdot f$. Jeden elektron pochłania jeden foton, więc zostanie wybity tylko wtedy, gdy pojedyncza porcja wystarczy na pracę wyjścia ($E \ge W$); nadwyżka zostaje mu jako energia ruchu.'
parts:
  - label: '(a) Energia fotonu UV'
    task: 'E_2 = h \cdot f_2'
    steps:
      - eq: 'E_2 = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s} \cdot 1{,}0 \cdot 10^{15}\text{ Hz} = 6{,}63 \cdot 10^{-19}\text{ J}'
        op: 'Zamieniamy na elektronowolty: dzielimy przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$'
        why: 'Herc to „na sekundę”, więc sekunda ze stałej Plancka się skraca i zostają dżule; wykładniki: $-34 + 15 = -19$. Praca wyjścia jest podana w $\text{eV}$, więc w tej jednostce łatwo porównać.'
      - eq: 'E_2 = \frac{6{,}63 \cdot 10^{-19}\text{ J}}{1{,}6 \cdot 10^{-19}\text{ J/eV}}'
        op: 'Skracamy $10^{-19}$ i dzielimy: $6{,}63 : 1{,}6 \approx 4{,}14$'
    final: 'E_2 = 6{,}63 \cdot 10^{-19}\text{ J} \approx 4{,}14\text{ eV}'
  - label: '(b) Która wiązka wybija elektrony?'
    task: 'E_{k,\text{maks}} = E_2 - W'
    steps:
      - eq: 'E_1 = 2{,}0\text{ eV} < W = 2{,}3\text{ eV}, \qquad E_2 = 4{,}14\text{ eV} > W'
        op: 'Elektrony wybija tylko ultrafiolet – liczymy nadwyżkę'
        why: 'Foton czerwony ma za mało energii, żeby wyrwać elektron z sodu; foton UV ma jej więcej, niż potrzeba. Nadwyżka ponad pracę wyjścia staje się energią kinetyczną elektronu – to równanie Einsteina $h f = W + E_{k,\text{maks}}$.'
      - eq: 'E_{k,\text{maks}} = 4{,}14\text{ eV} - 2{,}3\text{ eV}'
    final: 'E_{k,\text{maks}} = 1{,}84\text{ eV}'
  - label: '(c) Tysiąc razy jaśniejsze światło czerwone'
    idea: 'Jasność wiązki to liczba fotonów padających w każdej sekundzie, a nie energia pojedynczego fotonu – ta zależy tylko od częstotliwości.'
    steps:
      - text: 'Tysiąc razy jaśniejsza wiązka czerwona to tysiąc razy więcej fotonów, ale każdy nadal niesie tylko $2{,}0\text{ eV}$. Elektron pochłania jeden foton naraz i nie może „zbierać” energii wielu zbyt słabych fotonów – więc żaden nie wyleci.'
    final: '\text{nie – elektrony nie zostaną wybite}'
```

```reveal
title: 'Zadanie 4: Widmo masywnej gwiazdy i dylatacja czasu cząstek z supernowej'
prompt: 'Astronomowie badają widmo gwiazdy o masie początkowej $15\,M_\odot$. (a) Na tle ciągłej tęczy widać ciemne linie absorpcyjne wodoru i helu – wyjaśnij, skąd się biorą. (b) Gdy ta gwiazda zakończy życie wybuchem supernowej, jaki obiekt najprawdopodobniej pozostanie w jej centrum? (c) Podczas wybuchu powstają cząstki pędzące z prędkością $v = 0{,}8\,c$ (dla której $\sqrt{1 - v^2/c^2} = 0{,}6$). Ile czasu na ziemskich zegarach trwa rozpad, który w układzie własnym takiej cząstki trwa $\Delta t_0 = 3\,\mu\text{s}$?'
hint: 'Przypomnij sobie granicę mas dla gwiazdy neutronowej ($8$–$20\,M_\odot$) i wzór na dylatację czasu $\Delta t = \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}}$.'
intro: 'Dane: masa początkowa gwiazdy $15\,M_\odot$; cząstki z wybuchu mają prędkość $v = 0{,}8\,c$, dla której $\sqrt{1 - v^2/c^2} = 0{,}6$; czas rozpadu w układzie cząstki $\Delta t_0 = 3\,\mu\text{s}$. Szukane: (a) pochodzenie linii absorpcyjnych, (b) pozostałość po supernowej, (c) czas rozpadu na ziemskich zegarach.'
parts:
  - label: '(a) Skąd ciemne linie w widmie?'
    idea: 'Elektron w atomie może mieć tylko określone energie – jak szczeble drabiny. Atom pochłania więc tylko taki foton, którego energia $E = h f$ dokładnie równa się odstępowi między szczeblami.'
    steps:
      - text: 'Gorące wnętrze gwiazdy świeci widmem ciągłym. Chłodniejsza zewnętrzna atmosfera przepuszcza większość fotonów, ale atomy wodoru i helu pochłaniają dokładnie te, które pasują do odstępów między ich poziomami energetycznymi – w tęczy brakuje tych barw. Dzięki temu z samego światła znamy skład chemiczny gwiazd oddalonych o tysiące lat świetlnych.'
    final: '\text{pochłanianie fotonów przez atomy atmosfery gwiazdy}'
  - label: '(b) Co zostanie po wybuchu?'
    idea: 'O tym, co zostaje po supernowej, decyduje masa początkowa gwiazdy: z gwiazd o masie ok. $8$–$20\,M_\odot$ powstają gwiazdy neutronowe, a z jeszcze cięższych – czarne dziury.'
    steps:
      - text: 'Masa $15\,M_\odot$ mieści się w przedziale ok. $8$–$20\,M_\odot$, więc w centrum najprawdopodobniej powstanie ultragęsta gwiazda neutronowa – często obserwowana jako pulsar.'
    final: '\text{gwiazda neutronowa}'
  - label: '(c) Czas rozpadu na Ziemi'
    task: '\Delta t = \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}}'
    idea: 'Dylatacja czasu: z punktu widzenia Ziemi zegar pędzącej cząstki tyka wolniej, więc czas zmierzony na Ziemi jest dłuższy od czasu własnego cząstki.'
    steps:
      - eq: '\Delta t = \frac{3\,\mu\text{s}}{0{,}6}'
        op: 'Dzielimy: $3 : 0{,}6 = 30 : 6 = 5$'
        why: 'Dzielenie przez liczbę mniejszą od $1$ daje wynik większy – czas na Ziemi się wydłuża.'
    final: '\Delta t = 5\,\mu\text{s}'
result: 'Na ziemskich zegarach pędząca cząstka żyje $5\,\mu\text{s}$ zamiast $3\,\mu\text{s}$.'
```

## Sprawdź się

```quiz
title: Wielki test powtórkowy z fizyki klasy III
questions:
  - question: 'Dlaczego transformator podłączony do baterii prądu stałego (DC) nie wytworzy ciągłego napięcia na uzwojeniu wtórnym?'
    options:
      - text: 'Ponieważ stały prąd tworzy stałe pole magnetyczne, a zgodnie z prawem indukcji Faradaya napięcie w uzwojeniu wtórnym powstaje tylko wtedy, gdy strumień magnetyczny zmienia się w czasie.'
        correct: true
      - text: 'Ponieważ prąd stały nie potrafi wytwarzać żadnego pola magnetycznego.'
        feedback: 'Prąd stały jak najbardziej wytwarza pole magnetyczne (tak działa elektromagnes), ale pole to nie zmienia się w czasie.'
      - text: 'Ponieważ żelazny rdzeń transformatora przewodzi tylko prąd przemienny.'
        feedback: 'Rdzeń nie służy do przewodzenia prądu między uzwojeniami (uzwojenia są od siebie elektrycznie izolowane!), lecz do prowadzenia zmiennego pola magnetycznego.'
  - question: 'Które z poniższych zjawisk optycznych jednoznacznie dowodzi, że światło jest falą poprzeczną (a nie podłużną jak dźwięk w powietrzu)?'
    options:
      - text: 'Polaryzacja światła (np. wygaszanie wiązki przez dwa skrzyżowane polaryzatory).'
        correct: true
      - text: 'Zjawisko fotoelektryczne.'
        feedback: 'Zjawisko fotoelektryczne dowodzi kwantowej (fotonowej) natury światła, a nie poprzeczności fali.'
      - text: 'Odbicie światła od płaskiego lustra.'
        feedback: 'Odbijać mogą się zarówno fale poprzeczne, jak i fale podłużne (np. echo dźwiękowe) oraz strumienie piłeczek.'
  - question: 'Dlaczego atomy rozrzedzonego wodoru ogrzanego w rurce wyładowczej świecą tylko kilkoma ostrymi, barwnymi liniami zamiast pełnej, ciągłej tęczy?'
    options:
      - text: 'Ponieważ energia elektronu w atomie jest skwantowana, więc przeskakując na niższy poziom, elektron może wyemitować foton tylko o ściśle określonej energii $E = h f$ równej różnicy poziomów $\Delta E$.'
        correct: true
      - text: 'Ponieważ szkło rurki wyładowczej przepuszcza tylko cztery kolory światła.'
        feedback: 'Zwykłe szkło przepuszcza całe światło widzialne – brakujące barwy w ogóle nie są emitowane przez atomy wodoru.'
      - text: 'Ponieważ wodorowi brakuje neutronów w jądrze.'
        feedback: 'O liniach widmowych decydują skwantowane poziomy energetyczne elektronów w atomie, a nie liczba neutronów.'
  - question: 'Które stwierdzenie poprawnie łączy wiedzę o ewolucji gwiazd i teoriach względności Einsteina?'
    options:
      - text: 'Masywne gwiazdy spalają wodór wielokrotnie szybciej od Słońca, a w satelitach GPS na tempo zegarów wpływają jednocześnie ich duża prędkość (STW) oraz słabsza grawitacja na orbicie (OTW).'
        correct: true
      - text: 'Masywne gwiazdy żyją najdłużej, a w GPS trzeba uwzględniać wyłącznie efekt prędkości bez grawitacji.'
        feedback: 'Oba człony są błędne: masywne gwiazdy żyją najkrócej, a w GPS efekt grawitacyjny OTW ($+45\,\mu\text{s/dobę}$) jest nawet silniejszy niż efekt prędkości STW ($-7\,\mu\text{s/dobę}$).'
      - text: 'Słońce zakończy życie jako czarna dziura, a prędkość światła $c$ zależy od prędkości obserwatora.'
        feedback: 'Słońce ma za małą masę na czarną dziurę (stanie się białym karłem), a stałość prędkości światła $c$ dla każdego obserwatora to fundament szczególnej teorii względności.'
```

## Podsumowanie

- **Elektromagnetyzm** łączy siły elektryczne i magnetyczne w jedno spójne oddziaływanie: ruch ładunków tworzy pole $B$, a zmiana pola $B$ w czasie indukuje napięcie (prądnice, prąd przemienny AC i transformatory obniżające straty $I^2 R$).
- **Światło** łączy cechy fali poprzecznej (polaryzacja, dyfrakcja, interferencja) oraz strumienia **fotonów** ($E = h f$), co tłumaczy zjawisko fotoelektryczne i widma liniowe pierwiastków.
- **Astrofizyka i względność** pokazują, jak prawa mikroświata (synteza jądrowa i widma) oraz makroświata (grawitacja jako zakrzywienie czasoprzestrzeni i stałość $c$) kształtują ewolucję gwiazd, pochodzenie pierwiastków i działanie codziennych technologii, takich jak GPS.
- Znasz już angielskie odpowiedniki i źródła symboli najważniejszych pojęć klasy III – od *Charge* ($q$) i *Magnetic field* ($B$) po *Photon* ($E = hf$) i *Time dilation* ($\Delta t = \gamma \Delta t_0$).
