---
title: "Laboratorium: nasze badanie od pytania do wniosku"
requirements: ["1.1", "1.2", "1.5", "1.6", "1.7", "p1.1"]
minutes: 45
status: szkic
goals:
  - 'wybierzesz w zespole problem badawczy, postawisz pytanie i ryzykowną hipotezę,'
  - 'zaplanujesz uczciwe doświadczenie (zmienne, warunki stałe, przyrządy) i zbierzesz serię pomiarów,'
  - 'zapiszesz wyniki w poprawnej tabeli, naszkicujesz wykres i oszacujesz niepewność pomiaru,'
  - 'sformułujesz wniosek poparty liczbami i przedyskutujesz go z innymi zespołami.'
keywords: [laboratorium, badanie naukowe, ryzykowna hipoteza, zmienne, niepewność, dyskusja wyników]
---

## Dziś stery przejmuje Wasz zespół

Przez poprzednie lekcje krok po kroku udało się poznać całe rzemiosło osoby badającej: od uważnej obserwacji i uczciwego zmieniania jednej rzeczy naraz, przez mierzenie z niepewnością, aż po budowanie tabel, rysowanie wykresów i liczenie tempa zmiany.

Dziś łączysz wszystkie te umiejętności w jedno prawdziwe **zespołowe badanie** (w grupach 2–4-osobowych). To Wy wybieracie temat, stawiacie odważną hipotezę, planujecie pomiary, pilnujecie dokładności i na końcu bronicie swoich wniosków przed klasą.

## Wybierzcie jeden z trzech tematów badawczych

Każdy z poniższych tematów da się zbadać za pomocą prostych materiałów codziennego użytku i daje wyraźne, mierzalne wyniki.

| nr | temat i pytanie badawcze | potrzebne materiały | co zmieniamy (oś pozioma) | co mierzymy (oś pionowa) |
|---|---|---|---|---|
| **1** | **Strumień z butelki:** Jak prędkość wypływu (lub zasięg strumienia) wody z otworu przy dnie zależy od wysokości słupa wody? | butelka 1,5 l z małym otworem 2 cm nad dnem, taśma klejąca, linijka, marker, miska lub kuweta, stoper, dzbanek z wodą | wysokość słupa wody $h$ [cm] (np. 5, 10, 15, 20) | zasięg strumienia $z$ [cm] na tacce **albo** czas wypływu 200 ml wody $t$ [s] |
| **2** | **Walka o ciepło:** Jak rodzaj izolacji kubka (brak, pokrywka, ręcznik kuchenny lub folia bąbelkowa) wpływa na tempo stygnięcia wody? | 2–3 jednakowe kubki, pokrywka, ręcznik lub folia z gumką, ciepła woda (ok. 60 °C), termometry, stoper, miarka | czas stygnięcia $t$ [min] (co 2 min przez 12 min) dla każdego wariantu | temperatura wody $T$ [°C], a potem tempo stygnięcia [°C/min] |
| **3** | **Kulka na pochylni:** Jak droga toczenia się kulki (lub małej puszki) po płaskiej podłodze zależy od wysokości startu na pochylni? | sztywna deseczka lub długa linijka jako pochylnia, kilka książek, szklana kulka lub puszka, taśma miernicza, karteczki | wysokość startu $h$ [cm] (np. 5, 10, 15, 20) | droga toczenia się od końca pochylni $s$ [cm] (3 próby dla każdej wysokości) |

```callout
kind: uwaga
title: Bezpieczeństwo w laboratorium
text: 'W temacie 1 otwór w plastikowej butelce wykonuje wcześniej osoba dorosła (np. rozgrzanym gwoździem lub szydłem), a rozlaną wodę natychmiast wycieramy do sucha, żeby nikt się nie poślizgnął. W temacie 2 gorącą wodę nalewa wyłącznie nauczyciel lub osoba dorosła, a kubki stoją z dala od krawędzi stołu. W temacie 3 puszczamy kulkę spokojnie wzdłuż wyznaczonego toru – nie rzucamy nią po sali.'
```

Temat 1 możesz najpierw wypróbować na wirtualnym stanowisku – zanim napełnicie prawdziwą butelkę.

```scene
model: fizyka/wyplyw-z-butelki
title: 'Wirtualne stanowisko: strumień z butelki'
caption: 'Przesuwaj suwaki i klikaj „Zmierz czas” – każdy pomiar trafia do tabeli. Butelka stoi na podstawce, otwór jest 12 cm nad tacką. Liczby liczy model prawdziwej butelki, a pomiar czasu pokazujemy w przyspieszonym filmie.'
height: 460
params: { h: 20, d: 5, seria: '' }
controls:
  - { id: h, label: Wysokość słupa wody h, type: slider, min: 5, max: 20, step: 1, value: 20, unit: cm }
  - { id: d, label: Średnica otworu d, type: slider, min: 2, max: 6, step: 0.1, value: 5, unit: mm }
steps:
  - title: Stanowisko
    text: 'Butelka stoi na podstawce nad tacką, a otwór jest **2 cm nad dnem**. Niebieska strzałka pokazuje **wysokość słupa wody $h$** – od otworu do powierzchni wody. Biała kreska to znak markerem na butelce.'
    state: { h: 20, d: 5, seria: '', mierz: false }
  - title: Zmieniamy jedną rzecz – wysokość
    text: 'Przy $h = 5\ \text{cm}$ strumień spada na linijkę ok. **15 cm** od butelki. Przesuń suwak $h$ w górę i patrz na zasięg $z$: strumień bije coraz dalej.'
    state: { h: 5, d: 5, seria: '', mierz: false }
  - title: Pomiar czasu wypływu 200 ml
    text: 'Podstawiamy kubek z kreską **200 ml** i włączamy stoper. W tym czasie dolewamy wodę z dzbanka do kreski na butelce, żeby $h$ się nie zmieniało. Wynik trafia do tabeli.'
    state: { h: 20, d: 5, seria: '', mierz: true }
  - title: Seria pomiarów
    text: 'Zespół zmierzył po kolei $h$ = 5, 10, 15 i 20 cm przy tym samym otworze (5 mm). W kolumnie „zmiana” stoi zawsze **tylko h** – tak ma być. Porównaj w tabeli zasięg $z$ i czas $t$ dla 5 cm i dla 20 cm.'
    state: { h: 20, d: 5, seria: h, mierz: false }
  - title: Dwie zmiany naraz
    focus: tabela
    text: 'W ostatnim wierszu ktoś podniósł słup wody **i** zmienił butelkę na taką z węższym otworem. Czas wypływu wyszedł dłuższy, choć słup jest wyższy. Która zmiana to zrobiła? Z tej tabeli tego nie wiadomo.'
    state: { h: 20, d: 3, seria: zle, mierz: false }
  - title: Trzy próby i niepewność
    text: 'Kliknij „Zmierz czas” trzy razy przy tym samym $h$. Wyniki różnią się o kilka dziesiątych sekundy, bo stoper włącza i wyłącza ręka. Policz średnią i połowę rozrzutu – jak w kroku 7 formularza.'
    state: { h: 15, d: 5, seria: '', mierz: false }
  - title: Twoja kolej
    text: 'Zapisz hipotezę, a potem sprawdź ją w scenie: zmieniaj **tylko jedną** rzecz naraz i obserwuj tabelę. Czy średnica otworu zmienia zasięg strumienia? A czas wypływu?'
    state: { seria: '', mierz: false }
parts:
  - id: butelka
    name: Butelka i słup wody
    text: 'Górę butelki odcięto, żeby łatwo dolewać wodę. Wysokość słupa $h$ mierzymy od otworu do powierzchni wody. Im wyższy słup, tym mocniej woda napiera na otwór.'
  - id: otwor
    name: Otwór
    text: 'Okrągły otwór o średnicy $d$, 2 cm nad dnem butelki. Większy otwór przepuszcza więcej wody w każdej sekundzie.'
  - id: strumien
    name: Strumień
    text: 'Woda wylatuje poziomo i spada łukiem, jak piłka rzucona z kraju stołu. Im szybciej wylatuje, tym dalej spada. W modelu prędkość zależy tylko od wysokości słupa wody.'
  - id: linijka
    name: Linijka na tacce
    text: 'Zasięg $z$ odczytujemy od ścianki butelki pod otworem do miejsca, w które uderza strumień. Strumień lekko drga, więc odczyt ma niepewność ok. pół centymetra.'
  - id: stoper
    name: Stoper i kubek 200 ml
    text: 'Stoper mierzy, ile trwa napełnienie kubka do kreski 200 ml. Włączamy go i wyłączamy ręką – stąd rozrzut kilku dziesiątych sekundy między próbami.'
  - id: tabela
    name: Tabela pomiarów
    text: 'Każdy pomiar to jeden wiersz. Kolumna „zmiana” mówi, co zmieniono względem wiersza wyżej. Napis **h i d naraz!** ostrzega: dwie zmiany jednocześnie psują uczciwe porównanie.'
```

## Formularz badawczy – krok po kroku

Zanim dotkniecie sprzętu, przejdźcie w zespole przez osiem etapów formularza. Pusta tabela i hipoteza muszą powstać **przed pierwszym pomiarem**!

```steps
title: Osiem kroków zespołu badawczego
steps:
  - icon: 🤝
    title: 1. Podzielcie role w zespole
    text: 'Ustalcie, kto obsługuje układ (np. puszcza kulkę bez popychania), kto odczytuje przyrząd na wprost podziałki, kto wpisuje liczby do tabeli, a kto pilnuje warunków stałych. W połowie badania możecie zamienić się rolami!'
  - icon: 💡
    title: 2. Zapiszcie pytanie i ryzykowną hipotezę
    text: 'Ryzykowna hipoteza to odważne, konkretne przewidywanie, które **da się obalić** pomiarem – na przykład: „Z dwa razy wyższej pochylni kulka potoczy się dokładnie dwa razy dalej” albo „Owinięcie kubka ręcznikiem spowolni stygnięcie bardziej niż samo przykrycie pokrywką”. Jeśli hipoteza się nie potwierdzi, też odkrywacie coś ciekawego!'
  - icon: ⚖️
    title: 3. Wypiszcie zmienne i warunki stałe
    text: 'Zapisz wyraźnie: **zmienna niezależna** (tylko jedna rzecz, którą zmieniacie!), **zmienna zależna** (to, co mierzycie) oraz **co najmniej trzy warunki stałe** (np. ta sama kulka, ta sama podłoga, ten sam punkt puszczenia bez popychania).'
  - icon: 🧰
    title: 4. Sprawdźcie przyrządy przed startem
    text: 'Zapiszcie w notatce **zakres** i **działkę elementarną** każdego używanego przyrządu (np. taśma miernicza: zakres 300 cm, działka 0,1 cm; termometr: zakres od 0 °C do 100 °C, działka 1 °C).'
  - icon: 📋
    title: 5. Narysujcie pustą tabelę pomiarową
    text: 'W pierwszej kolumnie umieśćcie zmienną niezależną w kolejności rosnącej. Dodajcie kolumny na **trzy powtórzenia** (próba 1, próba 2, próba 3) oraz kolumnę na **średnią**. Jednostki wpisujcie wyłącznie w nagłówkach!'
  - icon: 📈
    title: 6. Wykonajcie pomiary i naszkicujcie wykres
    text: 'Wpisujcie pomiary na bieżąco, policzcie średnie i przenieście je na kartkę w kratkę: oś pozioma = zmienna niezależna, oś pionowa = średnia zmiennej zależnej, równa skala, krzyżyki i **gładka linia trendu**.'
  - icon: 🔍
    title: 7. Policzcie niepewność i wypiszcie jej źródła
    text: 'Dla co najmniej jednego wiersza tabeli obliczcie rozrzut (największy minus najmniejszy wynik z trzech prób) i jego połowę. Wypiszcie **dwa konkretne źródła niedokładności** z Waszego stołu – nie ogólniki typu „błąd człowieka”, tylko np. „lekko nierówna podłoga” albo „odczyt w locie, gdy strumień wody drgał”.'
  - icon: 💬
    title: 8. Sformułujcie wniosek i porównajcie wyniki z klasą
    text: 'Odpowiedzcie na pytanie badawcze, podając konkretne liczby z tabeli lub wykresu (np. zmianę i tempo zmiany). Zapiszcie, czy ryzykowna hipoteza się potwierdziła, czy trzeba ją zmienić.'
done: Możemy zaczynać badanie!
```

## Szablon karty laboratoryjnej do zeszytu

Przerysuj ten krótki szkielet do zeszytu przed startem doświadczenia:

```callout
kind: zapamietaj
title: Karta naszego badania
text: |
  - **Zespół i wybrany temat:** …
  - **Pytanie badawcze:** …
  - **Ryzykowna hipoteza (zapisana przed startem):** …
  - **Zmienna niezależna:** … | **Zmienna zależna:** …
  - **Warunki stałe (min. 3):** …
  - **Przyrządy (zakres i działka):** …
  - **Tabela wyników** (rosnąco, 3 próby + średnia) **+ szkic wykresu**
  - **Analiza niepewności** (połowa rozrzutu + min. 2 konkretne źródła)
  - **Wniosek poparty liczbami:** …
```

## Mini-przykład opracowania wyników

Zobacz, jak opracować zebrane dane na przykładzie **Tematu 3 (kulka na pochylni)**. Zespół Oli i Tymka postawił ryzykowną hipotezę: *„Gdy wysokość startu wzrośnie dwa razy, kulka potoczy się po płaskiej podłodze dwa razy dalej”*. Oto ich tabela:

| wysokość startu $h$ [cm] | próba 1 [cm] | próba 2 [cm] | próba 3 [cm] | średnia droga $s$ [cm] |
|---|---|---|---|---|
| 5 | 44 | 48 | 46 | 46 |
| 10 | 91 | 95 | 90 | 92 |
| 15 | 135 | 141 | 138 | ? |
| 20 | 180 | 188 | 184 | 184 |

```reveal
title: Przećwicz opracowanie danych Oli i Tymka
prompt: |
  Na podstawie tabeli powyżej:
  1. Oblicz brakującą średnią drogę dla wysokości startu $h = 15\ \text{cm}$.
  2. Oszacuj niepewność pomiaru drogi dla wysokości $h = 20\ \text{cm}$ jako połowę rozrzutu i zapisz wynik z niepewnością.
  3. Sprawdź, czy ryzykowna hipoteza „dwa razy wyżej = dwa razy dalej” potwierdziła się w granicach niepewności (porównaj 5 cm z 10 cm oraz 10 cm z 20 cm).
  4. Podaj dwa realne źródła niedokładności w tym doświadczeniu.
hint: 'Dla 15 cm dodaj trzy wyniki i podziel przez 3. Dla 20 cm odejmij najmniejszy wynik (180 cm) od największego (188 cm) i podziel tę różnicę przez 2.'
intro: 'Dane: drogi kulki z tabeli Oli i Tymka (trzy próby dla każdej wysokości startu). Szukane: średnia droga dla $h = 15\ \text{cm}$, wynik z niepewnością dla $h = 20\ \text{cm}$ i ocena hipotezy.'
parts:
  - label: '1. Średnia droga dla $h = 15\ \text{cm}$'
    task: 's = \frac{\text{suma trzech prób}}{3}'
    idea: 'Średnia zastępuje trzy trochę różne wyniki jednym: dodajemy je i dzielimy sumę na trzy równe części – tak, jakby każda próba dała tyle samo.'
    steps:
      - eq: '135\ \text{cm} + 141\ \text{cm} + 138\ \text{cm} = 414\ \text{cm}'
        op: 'Dzielimy sumę przez liczbę prób, czyli przez $3$'
        why: 'Kulka za każdym razem toczy się trochę inaczej – raz dalej, raz bliżej. W średniej te przypadkowe różnice w górę i w dół częściowo się znoszą.'
      - eq: 's = \frac{414\ \text{cm}}{3}'
    final: 's = 138\ \text{cm}'
  - label: '2. Wynik z niepewnością dla $h = 20\ \text{cm}$'
    task: '\text{niepewność} = \frac{\text{rozrzut}}{2}'
    idea: '**Rozrzut** to odległość od najmniejszego do największego wyniku. Średnia ($184\ \text{cm}$) leży mniej więcej w jego środku, więc może się mylić o około połowę rozrzutu – w górę albo w dół.'
    steps:
      - text: 'Największy wynik to $188\ \text{cm}$, a najmniejszy $180\ \text{cm}$:'
        eq: '\text{rozrzut} = 188\ \text{cm} - 180\ \text{cm} = 8\ \text{cm}'
        op: 'Dzielimy rozrzut przez $2$'
        why: 'Niepewność odmierzamy od średniej w obie strony – tyle samo w górę i tyle samo w dół. Dwie takie połówki składają się na cały rozrzut.'
      - eq: '\text{niepewność} = 8\ \text{cm} : 2 = 4\ \text{cm}'
        op: 'Zapisujemy średnią razem z niepewnością'
        why: 'Zapis ze znakiem $\pm$ mówi, że prawdziwa droga leży najpewniej między $184\ \text{cm} - 4\ \text{cm} = 180\ \text{cm}$ a $184\ \text{cm} + 4\ \text{cm} = 188\ \text{cm}$.'
    final: 's = (184 \pm 4)\ \text{cm}'
  - label: '3. Czy „dwa razy wyżej = dwa razy dalej”?'
    idea: 'Hipoteza mówi: gdy wysokość startu rośnie dwa razy, droga też rośnie dwa razy. „Ile razy dalej” sprawdzamy dzieleniem – drogę przy podwojonej wysokości dzielimy przez drogę przy wysokości wyjściowej.'
    steps:
      - text: 'Średnie drogi: $46\ \text{cm}$ (start z $5\ \text{cm}$), $92\ \text{cm}$ (z $10\ \text{cm}$), $184\ \text{cm}$ (z $20\ \text{cm}$):'
        eq: |
          \begin{aligned}
          \frac{92\ \text{cm}}{46\ \text{cm}} &= 2 \\
          \frac{184\ \text{cm}}{92\ \text{cm}} &= 2
          \end{aligned}
        note: 'Na wykresie $s(h)$ punkty układają się wzdłuż prostej wychodzącej z zera (przyrost ok. $9{,}2\ \text{cm}$ drogi na każdy $1\ \text{cm}$ wysokości).'
        op: 'Porównujemy z hipotezą'
        why: 'Centymetry dzielone przez centymetry się skracają i zostaje sama liczba – mówi, ile razy dalej potoczyła się kulka. Przy obu podwojeniach wysokości wyszło dokładnie $2$, tak jak przewidywała hipoteza.'
    final: '\text{dwa razy wyżej} \;\to\; \text{dwa razy dalej}'
result: |
  1. Brakująca średnia dla $h = 15\ \text{cm}$ wynosi **$138\ \text{cm}$**.
  2. Wynik dla $h = 20\ \text{cm}$ z niepewnością: **$s = (184 \pm 4)\ \text{cm}$**.
  3. Hipoteza **potwierdziła się** – podwojenie wysokości startu dokładnie podwaja średnią drogę toczenia.
  4. Przykładowe źródła niedokładności: trudność z puszczeniem kulki za każdym razem idealnie bez lekkiego popchnięcia, drobne nierówności lub pyłki na podłodze, minimalne przesuwanie się końca pochylni przy uderzeniu kulki.
```

## Dyskusja wyników między zespołami

W prawdziwej nauce po pomiarach zawsze następuje rozmowa o wynikach. Nawet jeśli dwie grupy w klasie wybiorą ten sam temat, ich liczby niemal na pewno będą się różnić!

```reveal
title: Zagadka dyskusyjna – dwie grupy, różne liczby
prompt: 'Dwie grupy badały Temat 1 (wypływ wody z butelki z otworem przy dnie). Grupa A zmierzyła dla wysokości 20 cm czas wypływu 200 ml wody równy 8,2 s, a dla 5 cm – 16,5 s. Grupa B użyła butelki z węższym otworem i dostała odpowiednio 15,0 s oraz 30,2 s. Czy któraś z grup popełniła błąd? Co wspólnego pokazują oba zestawy danych?'
hint: 'Porównaj stosunek czasu przy 5 cm do czasu przy 20 cm w grupie A oraz w grupie B.'
intro: 'Dane: grupa A – $8{,}2\ \text{s}$ przy $20\ \text{cm}$ i $16{,}5\ \text{s}$ przy $5\ \text{cm}$; grupa B (węższy otwór) – $15{,}0\ \text{s}$ przy $20\ \text{cm}$ i $30{,}2\ \text{s}$ przy $5\ \text{cm}$. Szukane: czy któraś grupa się pomyliła i co wspólnego pokazują oba zestawy danych.'
idea: 'Grupa B miała węższy otwór – inny warunek stały – więc wszystkie jej czasy są dłuższe i samych liczb nie da się porównać wprost. Porównujemy więc, **ile razy** dłużej wypływa woda przy $5\ \text{cm}$ niż przy $20\ \text{cm}$ – czyli iloraz czasów w każdej grupie.'
parts:
  - label: 'a) Grupa A'
    task: '\frac{\text{czas przy } 5\ \text{cm}}{\text{czas przy } 20\ \text{cm}}'
    steps:
      - eq: '\frac{16{,}5\ \text{s}}{8{,}2\ \text{s}}'
        op: 'Dzielimy – sekundy się skracają'
        why: 'Sekundy dzielone przez sekundy znikają i zostaje sama liczba. Mówi ona, ile razy dłużej wypływała woda przy niższym słupie.'
    final: '\frac{16{,}5\ \text{s}}{8{,}2\ \text{s}} \approx 2{,}0'
  - label: 'b) Grupa B'
    task: '\frac{\text{czas przy } 5\ \text{cm}}{\text{czas przy } 20\ \text{cm}}'
    steps:
      - eq: '\frac{30{,}2\ \text{s}}{15{,}0\ \text{s}}'
        op: 'Dzielimy – sekundy się skracają'
        why: 'Czasy grupy B są dłuższe niż w grupie A, ale iloraz liczymy tak samo. To on pozwala porównać obie grupy mimo różnych otworów.'
    final: '\frac{30{,}2\ \text{s}}{15{,}0\ \text{s}} \approx 2{,}0'
result: 'Żadna z grup nie popełniła błędu – różne liczby wynikają z innej wielkości otworu. Obie grupy odkryły jednak **tę samą regułę fizyczną**: przy czterokrotnie mniejszej wysokości słupa wody (z $20\ \text{cm}$ na $5\ \text{cm}$) woda wypływa mniej więcej **dwa razy wolniej**. Gdy niezależne zespoły dochodzą do tej samej zależności, wynik jest dużo bardziej wiarygodny!'
```

```callout
kind: wskazowka
title: Zasady dobrej dyskusji naukowej
text: 'Rozmawiaj o **wynikach i warunkach doświadczenia**, a nie o tym, kto „wygrał”. Zadawaj koleżeńskie pytania: „Jaka była powierzchnia podłogi na Waszym stanowisku?”, „Jaka była temperatura początkowa wody?”, „Czy Wasz wykres ma taki sam kształt jak nasz?”.'
```

## Sprawdź się

```quiz
title: Sprawdź się – gotowość do laboratorium
questions:
  - question: Dlaczego w badaniu naukowym warto postawić konkretną, „ryzykowną” hipotezę przed wykonaniem pomiarów?
    options:
      - text: 'bo daje jasne przewidywanie, które można uczciwie potwierdzić albo obalić pomiarami'
        correct: true
      - text: 'bo trzeba za wszelką cenę udowodnić, że miało się rację'
        feedback: W nauce obalenie hipotezy jest równie wartościowe jak jej potwierdzenie – prowadzi do odkrycia!
      - text: 'bo bez potwierdzonej hipotezy doświadczenie jest nieudane'
  - question: 'Zespół bada, jak wysokość startu kulki na pochylni wpływa na drogę toczenia się po podłodze. Który zestaw warunków stałych jest poprawny?'
    options:
      - text: 'ta sama kulka, ta sama pochylnia, ta sama podłoga, puszczanie bez popychania'
        correct: true
      - text: 'ta sama wysokość startu i różne kulki'
        feedback: Wysokość startu to właśnie zmienna niezależna, którą zmieniamy! Kulka musi pozostać ta sama.
      - text: 'ta sama droga toczenia i różne podłogi'
        feedback: Droga jest mierzonym skutkiem (zmienną zależną), nie warunkiem stałym.
  - question: 'Trzy pomiary czasu wypływu wody z butelki dały: 11,6 s; 12,2 s; 11,9 s. Ile wynoszą średnia i niepewność oszacowana jako połowa rozrzutu?'
    options:
      - text: 'średnia 11,9 s; niepewność 0,3 s'
        correct: true
      - text: 'średnia 11,9 s; niepewność 0,6 s'
        feedback: 0,6 s to cały rozrzut (12,2 − 11,6). Niepewność szacujemy jako połowę rozrzutu.
      - text: 'średnia 12,0 s; niepewność 0,2 s'
    explanation: |
      Najpierw obliczamy średnią z trzech pomiarów:

      $$
      11{,}6\ \text{s} + 12{,}2\ \text{s} + 11{,}9\ \text{s} = 35{,}7\ \text{s}
      $$

      $$
      35{,}7\ \text{s} : 3 = 11{,}9\ \text{s}
      $$

      Następnie wyznaczamy rozrzut wyników i dzielimy go przez $2$:

      $$
      12{,}2\ \text{s} - 11{,}6\ \text{s} = 0{,}6\ \text{s}
      $$

      $$
      0{,}6\ \text{s} : 2 = 0{,}3\ \text{s}
      $$
  - question: Który opis źródła niedokładności jest konkretny i przydatny w notatce laboratoryjnej?
    options:
      - text: 'Woda w butelce opadała podczas odczytu zasięgu, a linijka miała działkę 0,5 cm.'
        correct: true
      - text: 'Zespół zrobił błąd ludzki.'
        feedback: Sformułowanie „błąd ludzki” nic nie wyjaśnia – napisz konkretnie, co i dlaczego było trudne do zmierzenia.
      - text: 'Wszystko wyszło idealnie, bez żadnych niedokładności.'
        feedback: Każdy rzeczywisty pomiar jest obarczony niepewnością!
  - question: Co robisz, jeśli Twoje pomiary zaprzeczają hipotezie zapisanej przed doświadczeniem?
    options:
      - text: 'sprawdzasz przebieg pomiarów, zostawiasz uczciwe wyniki i we wniosku zapisujesz, że hipoteza się nie potwierdziła'
        correct: true
      - text: 'zmieniasz hipotezę po fakcie, żeby wyglądało, że od początku była trafna'
        feedback: Zmienianie hipotezy po pomiarach jest nieuczciwe naukowo.
      - text: 'poprawiasz wyniki w tabeli, żeby pasowały do hipotezy'
        feedback: Fałszowanie wyników niszczy sens całego badania!
```

## Podsumowanie

- Samodzielne badanie zaczyna się od **wyboru problemu**, **pytania badawczego** i **ryzykownej hipotezy** zapisanej przed startem.
- Uczciwe doświadczenie wymaga **jednej zmiennej niezależnej**, wyraźnie określonej **zmiennej zależnej** oraz starannie pilnowanych **warunków stałych**.
- Pustą **tabelę** (z jednostkami w nagłówkach i miejscem na powtórzenia) przygotowujemy przed pomiarami, a średnie przenosimy na **wykres** z gładką linią trendu.
- Zawsze szacujemy **niepewność pomiaru** i nazywamy konkretne, fizyczne źródła niedokładności ze swojego stanowiska.
- Różne liczby w różnych grupach nie muszą oznaczać błędu – w **dyskusji wyników** sprawdzamy warunki doświadczenia i szukamy wspólnej reguły przyrody.
