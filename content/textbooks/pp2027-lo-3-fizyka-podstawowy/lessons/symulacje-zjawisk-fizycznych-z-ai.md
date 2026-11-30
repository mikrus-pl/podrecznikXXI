---
title: "Projektowanie symulacji zjawisk fizycznych z pomocą narzędzi cyfrowych i AI"
requirements: ["S1.G1.8"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, jak komputer oblicza ruch ciał krok po kroku za pomocą pętli czasowej i metody Eulera,
  - przygotujesz precyzyjną specyfikację (prompt) do wygenerowania prostej symulacji fizycznej w narzędziu AI,
  - zweryfikujesz fizyczną poprawność symulacji, sprawdzając jednostki, przypadki graniczne, zasady zachowania i wpływ kroku czasowego,
  - udokumentujesz testy i poprawki własnego modelu cyfrowego na karcie ewaluacji.
keywords: [symulacja fizyczna, metoda Eulera, krok czasowy, weryfikacja modelu, przypadek graniczny, zasady zachowania, narzędzia AI, analiza błędów]
---

## AI potrafi napisać kod w minutę – ale czy ten kod zna fizykę?

Wyobraź sobie, że prosisz model AI: *„Napisz interaktywną symulację planety krążącej wokół gwiazdy”*. Po kilku sekundach na ekranie pojawia się elegancka animacja z suwakami i kolorowym śladem orbity. Wygląda profesjonalnie – ale gdy przyjrzysz się jej po minucie, planeta coraz bardziej oddala się od gwiazdy po spirali, chociaż nikt nie włączył żadnego silnika!

Dlaczego tak się zdarza? Ponieważ współczesne narzędzia AI generują kod na podstawie statystycznych wzorców tekstu – same w sobie nie „czują” zasad zachowania ani nie sprawdzają jednostek fizycznych. Potrafią pomylić piksele z metrami, zgubić znak minus w sile grawitacji albo dobrać zbyt duży krok czasowy. W takim projekcie **AI pełni rolę szybkiego asystenta programistycznego, ale pełna kontrola fizyczna i weryfikacja wyników należy do Ciebie**. Aby móc sprawdzać symulację, musisz najpierw zrozumieć, jak komputer w ogóle „oblicza fizykę”.

## Głębokie „dlaczego?”: jak komputer udaje płynny ruch?

W prostych zadaniach szkolnych, na przykład podczas spadania kamienia bez oporu powietrza, możemy zapisać jeden gotowy wzór na drogę w dowolnej chwili $t$. Ale w prawdziwym świecie siła rzadko bywa stała! Gdy satelita krąży wokół Ziemi, kierunek siły grawitacji zmienia się nieustannie. Gdy piłka leci w powietrzu, siła oporu zależy od kwadratu jej chwilowej prędkości. Dla większości takich realnych układów **nie istnieje prosty, gotowy wzór szkolny**.

Przypomnij sobie w obrazie symulację, w której tor powstaje właśnie krok po kroku – działo Newtona.

```scene
model: fizyka/dzialo-newtona
title: 'Symulacja liczona krok po kroku: działo Newtona'
caption: 'Kula wylatuje poziomo ze szczytu góry wystającej ponad atmosferę (w modelu ok. 320 km). Tor jest liczony numerycznie z prawa ciążenia, małymi krokami czasu. Ziemia i tory są w skali, kula jest powiększona.'
height: 460
controls:
  - { id: v, label: Prędkość początkowa kuli, type: slider, min: 2, max: 12, step: 0.1, value: 5, unit: km/s }
  - { id: bezgrawitacji, label: Wyłącz grawitację w locie, type: toggle, value: false }
  - { id: wektory, label: Strzałki prędkości i siły, type: toggle, value: true }
steps:
  - title: Siła, która wciąż zmienia kierunek
    text: 'Kula leci z prędkością $5\ \text{km/s}$. Fioletowa strzałka – siła grawitacji – w każdym punkcie toru wskazuje środek Ziemi, więc jej kierunek ciągle się zmienia. Wzór $s = \frac{1}{2} g t^2$ zakłada stałą siłę i tu nie wystarcza.'
    state: { v: 5, bezgrawitacji: false, wektory: true }
  - title: Tor z małych kroków
    text: 'Program powtarza w kółko to samo: policz siłę w bieżącym położeniu, z niej przyspieszenie, popraw prędkość, przesuń kulę o mały kawałek. Z tysięcy takich kawałków powstaje gładki łuk, a kula spada ok. $1700\text{ km}$ od góry.'
    focus: tor
    state: { v: 5, bezgrawitacji: false, wektory: true }
  - title: 'Test z teorii: 7,9 km/s'
    text: 'Dla orbity kołowej tuż nad Ziemią wzór $v = \sqrt{\frac{G M}{r}}$ daje ok. $7{,}9\ \text{km/s}$. Symulacja to potwierdza: przy tej prędkości tor zamyka się w okrąg, choć nikt nie wpisał do programu słowa „okrąg” – wynika on z samych kroków.'
    state: { v: 7.9, bezgrawitacji: false, wektory: true }
  - title: 'Test zamkniętej orbity: 10 km/s'
    text: 'Kula zakreśla elipsę i wraca **dokładnie** nad szczyt góry. To znak, że rachunek nie gubi ani nie dopisuje energii. W źle napisanej symulacji (zbyt duży krok, jawna metoda Eulera) tor rozwijałby się w spiralę – jak planeta z początku lekcji.'
    state: { v: 10, bezgrawitacji: false, wektory: true }
  - title: 'Przypadek graniczny: siła równa zero'
    text: 'Wyłączamy grawitację w trakcie lotu. Jeśli program jest poprawny, kula musi od tej chwili lecieć po linii prostej ze stałą prędkością – zgodnie z I zasadą dynamiki. Każde zakrzywienie toru oznaczałoby błąd w kodzie.'
    state: { v: 7.9, bezgrawitacji: true, wektory: true }
  - title: 'Drugi próg: 11,2 km/s'
    text: 'Przy drugiej prędkości kosmicznej kula już nie wraca. Trzy liczby – $7{,}9$, między nimi elipsy, $11{,}2$ – znasz z teorii, więc możesz nimi sprawdzać każdą symulację orbity, także tę wygenerowaną przez AI.'
    state: { v: 11.2, bezgrawitacji: false, wektory: true }
  - title: Twoja kolej
    text: 'Ustaw $9\ \text{km/s}$, a potem $7\ \text{km/s}$. Zanim klikniesz strzał, przewidź kształt toru. Blade ślady poprzednich strzałów pozwalają porównać wyniki – tak samo porównasz tory w swoim teście kroku $\Delta t$.'
    state: { v: 9, bezgrawitacji: false, wektory: true }
parts:
  - id: ziemia
    name: Ziemia
    text: 'Źródło siły. W modelu przyciąganie dobrano tak, by prędkości graniczne miały podręcznikowe wartości $7{,}9$ i $11{,}2\ \text{km/s}$.'
  - id: gora
    name: Góra z działem
    text: 'Warunek początkowy symulacji: położenie startowe i pozioma prędkość początkowa. Szczyt wystaje ponad atmosferę, więc w modelu nie ma oporu powietrza.'
  - id: kula
    name: Kula
    text: 'Ciało, którego ruch liczymy. Działa na nie jedna siła – grawitacja Ziemi.'
  - id: tor
    name: Tor kuli
    text: 'Wynik pętli: siła → przyspieszenie → nowa prędkość → nowe położenie, powtarzanej dla kolejnych małych kroków czasu.'
  - id: predkosc
    name: Prędkość kuli
    text: 'Niebieska strzałka, zawsze styczna do toru. W każdym kroku grawitacja trochę ją zmienia.'
  - id: grawitacja
    name: Siła grawitacji
    text: 'Fioletowa strzałka skierowana do środka Ziemi. Dalej od Ziemi jest krótsza, bo siła maleje z kwadratem odległości – program musi ją liczyć od nowa w każdym kroku.'
  - id: skala-predkosci
    name: Skala prędkości
    text: 'Kliknij albo przeciągnij, żeby zmienić prędkość początkową. Znaczniki $7{,}9$ i $11{,}2\ \text{km/s}$ to pierwsza i druga prędkość kosmiczna.'
```

Jak więc radzą sobie symulatory NASA i silniki fizyczne w grach komputerowych? Zamiast szukać jednego wzoru na cały lot, **tną czas na maleńkie kawałki** zwane **krokiem czasowym** $\Delta t$ (ang. *time step*, na przykład $\Delta t = 0{,}01\text{ s}$ – jedna setna sekundy). W tak krótkiej chwili siła i przyspieszenie niemal nie zdążą się zmienić. Komputer oblicza malutki przeskok położenia i prędkości, przesuwa zegar o $\Delta t$ i powtarza tę samą prostą procedurę sto razy na sekundę!

Ten fundamentalny przepis nazywa się **metodą Eulera** (ang. *Euler method*).

```text
  =====================================================================
                  PETLA SYMULACJI FIZYCZNEJ (METODA EULERA)
  =====================================================================

       +----------------------------------------------------+
       | 1. Policz sile wypadkowa F (np. grawitacja + opor) |
       +----------------------------------------------------+
                                 |
                                 v
       +----------------------------------------------------+
       | 2. Oblicz przyspieszenie z II zasady Newtona:      |
       |    a = F / m                                       |
       +----------------------------------------------------+
                                 |
                                 v
       +----------------------------------------------------+
       | 3. Zaktualizuj predkosc i polozenie o krok dt:     |
       |    v_nowe = v + a * dt                             |
       |    x_nowe = x + v * dt   (lub z uzyciem v_nowe)    |
       +----------------------------------------------------+
                                 |
                                 v
       +----------------------------------------------------+
       | 4. Przesun czas: t = t + dt, narysuj klatke        |
       +----------------------------------------------------+
                                 |
                                 +-----> (powtorz w kolejnej klatce!)
```

```callout
kind: definicja
title: Krok czasowy Δt i metoda Eulera
text: '**Metoda Eulera** to numeryczny sposób rozwiązywania równań ruchu polegający na wielokrotnym powtarzaniu małych kroków w czasie $\Delta t$: wyznaczeniu siły $F$, przyspieszenia $a = \frac{F}{m}$, a następnie nowych wartości prędkości i położenia. Im mniejszy krok $\Delta t$, tym lepiej łamana trasa komputera przybliża prawdziwy, gładki tor fizyczny.'
```

```callout
kind: uwaga
title: Dlaczego jawna metoda Eulera nie zachowuje dokładnie energii w wahadle i na orbicie?
text: 'Wyobraź sobie wahadło lub planetę na orbicie kołowej. W klasycznej (jawnej) metodzie Eulera komputer przez cały krok $\Delta t$ używa **starej prędkości** z początku kroku: na orbicie leci po prostej stycznej, więc stale „odpycha” planetę na zewnątrz okręgu. W wahadle podczas opadania jedzie za wolno, a podczas wznoszenia wlecze starą, za dużą prędkość – przez co na każdym zakręcie przestrzeliwuje coraz wyżej i **sztucznie pompuje energię** nawet przy małym $\Delta t$ (a im większe $\Delta t$, tym szybciej wybucha błąd)! Prosta poprawka zwana **półjawną metodą Eulera** (*semi-implicit Euler*, gdzie w kroku 3 najpierw liczysz $v_{\text{nowe}} = v + a\,\Delta t$, a potem podstawiasz je do $x_{\text{nowe}} = x + v_{\text{nowe}}\,\Delta t$) natychmiast zawraca tor ku centrum. Całkowita energia $E_c$ nadal minimalnie oscyluje wokół stałej wartości zamiast być idealnie płaską linią, ale przy małym $\Delta t$ nie rośnie już w nieskończoność!'
```

## Jak zaprojektować własną symulację krok po kroku?

Wybierz jedno konkretne zjawisko fizyczne, które chcesz ożywić na ekranie (na przykład w prostym pliku HTML/JavaScript uruchamianym w przeglądarce lub w języku Python):
1. **Rzut ukośny z oporem powietrza** (porównanie toru w próżni z torem w powietrzu przy zmianie kąta wyrzutu $\alpha$ i prędkości początkowej $v_0$).
2. **Wahadło matematyczne lub ciężarek na sprężynie z tłumieniem** (badanie okresu drgań i zaniku amplitudy).
3. **Ruch satelity na orbicie wokół Ziemi** (kiedy orbita jest kołowa, kiedy eliptyczna, a kiedy satelita ucieka w kosmos?).
4. **Zderzenia sprężyste dwóch kulek o różnych masach** (podgląd przekazywania pędu i energii kinetycznej).

Aby AI nie wygenerowało bezużytecznej zabawki, przygotuj najpierw **specyfikację fizyka** zamiast zdawkowego hasła.

```steps
title: Cztery elementy dobrego promptu do symulacji fizycznej
steps:
  - icon: 🎯
    title: '1. Zjawisko i jawny model fizyczny'
    text: 'Napisz dokładnie, jakie siły działają i jakie wzory mają zostać użyte (np. „ruch ciała o masie $m$ w jednorodnym polu grawitacyjnym $g = 9{,}81\text{ m/s}^2$ z siłą oporu powietrza $F_{\text{op}} = k \cdot v^2$ skierowaną przeciwnie do prędkości”).'
  - icon: 📏
    title: '2. Rozdzielenie fizyki (jednostki SI) od grafiki (piksele)'
    text: 'Zażądaj wyraźnie, aby wszystkie obliczenia były prowadzone w układzie **SI** (metry, kilogramy, sekundy), a przeliczenie na piksele ekranu następowało dopiero podczas rysowania.'
  - icon: 🎛️
    title: '3. Suwaki do eksperymentowania'
    text: 'Poproś o przejrzyste suwaki kluczowych parametrów (np. $v_0$, masa $m$, współczynnik oporu, krok czasowy $\Delta t$) oraz przyciski Start / Pauza / Reset.'
  - icon: 📈
    title: '4. Wbudowany wykrywacz błędów (wykres energii lub pędu)'
    text: 'To trik zawodowych fizyków! Zażądaj, aby obok animacji wyświetlał się na żywo licznik **całkowitej energii mechanicznej** $E_c = E_k + E_p$ (lub całkowitego pędu $p$). Od razu zobaczysz, czy symulacja nie łamie praw przyrody!'
done: Wiem, jak napisać profesjonalną specyfikację dla AI
```

Oto gotowy szablon specyfikacji (promptu), który możesz dopasować do wybranego zjawiska:

```text
  =====================================================================
          SZABLON PROMPTU DO GENEROWANIA SYMULACJI FIZYCZNEJ
  =====================================================================
  Napisz pojedynczy plik HTML (z JavaScriptem i elementem Canvas)
  symulujacy [NAZWA ZJAWISKA, np. rzut ukosny z oporem powietrza].

  1. Model fizyczny (wylacznie jednostki SI: m, kg, s, N):
     - Sila grawitacji: F_g = m * g (g = 9.81 m/s^2 w dol).
     - Sila oporu: F_op = -k * |v| * v, gdzie |v| = sqrt(vx^2 + vy^2)
       (czyli skladowe: Fx_op = -k * |v| * vx, Fy_op = -k * |v| * vy).
     - Metoda calkowania: poljawna metoda Eulera z krokiem dt.
  2. Rozdzielenie fizyki od grafiki:
     - Obliczenia wykonuj w metrach i sekundach; dopiero przy rysowaniu
       przeliczaj metry na piksele (np. 1 m = 10 px).
  3. Interfejs sterowania:
     - Suwaki: v0 [m/s], kat alfa [deg], masa m [kg], wspolczynnik k,
       krok czasowy dt [s] oraz przyciski Start / Pauza / Reset.
  4. Panel diagnostyczny na zywo:
     - Wyswietlaj czas t, polozenie (x, y), predkosc v oraz energie:
       E_k, E_p i calkowita E_c = E_k + E_p (w dzulach).
```

## Cztery bezlitosne testy fizyka: jak złapać halucynację AI?

Zobacz najpierw, jak takie testy wyglądają na gotowej symulacji spadania z oporem powietrza $F_{\text{op}} = k \cdot v^2$ – tym samym modelem, który wpisujesz do promptu.

```scene
model: fizyka/spadanie
title: 'Testy fizyka na gotowej symulacji spadania'
caption: 'Dwie rury, w każdej zaczep puszcza ciało w tej samej chwili. Ruch liczy model $m \cdot a = m \cdot g - k \cdot v^2$ krok po kroku; masy i rozmiary ciał są realistyczne. Animacja jest zwolniona 4 razy, ale stopery pokazują prawdziwy czas spadania.'
height: 500
controls:
  - id: lewe
    label: Lewa rura
    type: choice
    value: stal
    options:
      - { value: stal, label: stal }
      - { value: pingpong, label: piłeczka }
      - { value: papier, label: kulka z papieru }
      - { value: kartka, label: płaska kartka }
      - { value: piorko, label: piórko }
  - id: prawe
    label: Prawa rura
    type: choice
    value: kartka
    options:
      - { value: stal, label: stal }
      - { value: pingpong, label: piłeczka }
      - { value: papier, label: kulka z papieru }
      - { value: kartka, label: płaska kartka }
      - { value: piorko, label: piórko }
  - { id: powietrze, label: Powietrze w rurach, type: toggle, value: true }
  - { id: slady, label: Ślady co 0,1 s, type: toggle, value: false }
steps:
  - title: Symulacja do sprawdzenia
    text: 'Stalowa kulka i płaska kartka spadają z $2\text{ m}$ w powietrzu. Wynik wygląda wiarygodnie – kartka opada wolniej. Ale „wygląda” to za mało: sprawdźmy model czterema testami.'
    state: { lewe: stal, prawe: kartka, powietrze: true, wysokosc: 2, slady: false }
  - title: 'Test jednostek i skali'
    text: 'Miarka jest w metrach, stopery w sekundach, masy w gramach (kartka $5\text{ g}$, stalowa kulka $33\text{ g}$). Fizyka liczy się w jednostkach SI, a zwolnienie filmu dotyczy tylko rysowania – stoper pokazuje czas z modelu, nie z animacji.'
    focus: miarka
    state: { lewe: stal, prawe: kartka, powietrze: true, wysokosc: 2, slady: false }
  - title: 'Przypadek graniczny: k = 0'
    text: 'Wypompowujemy powietrze, czyli zerujemy opór. Dla tego przypadku istnieje wzór: $t = \sqrt{\frac{2 h}{g}} = \sqrt{\frac{2 \cdot 2\text{ m}}{9{,}81\ \text{m/s}^2}} \approx 0{,}64\text{ s}$ – taki sam dla każdego ciała. Porównaj z oboma stoperami.'
    focus: pompa
    state: { lewe: stal, prawe: piorko, powietrze: false, wysokosc: 2, slady: false }
  - title: Drugi punkt kontrolny
    text: 'Jedna zgodna liczba mogłaby być przypadkiem. Zmieniamy wysokość na $1\text{ m}$: wzór daje $t = \sqrt{\frac{2 \cdot 1}{9{,}81}}\text{ s} \approx 0{,}45\text{ s}$, czyli $\sqrt{2}$ razy krócej, a nie dwa razy krócej. Symulacja powinna pokazać to samo.'
    state: { lewe: stal, prawe: piorko, powietrze: false, wysokosc: 1, slady: false }
  - title: 'Kontrola znaku: opór tylko hamuje'
    text: 'Wraca powietrze. Kulka z papieru spada ok. $0{,}68\text{ s}$, płaska kartka ok. $1{,}6\text{ s}$ – oba czasy są **dłuższe** niż $0{,}64\text{ s}$ w próżni. Gdyby jakieś ciało spadało w powietrzu szybciej niż w próżni, siła oporu miałaby w kodzie zły znak i dodawała energię.'
    state: { lewe: papier, prawe: kartka, powietrze: true, wysokosc: 2, slady: false }
  - title: Prędkość graniczna na śladach
    text: 'Ślady pokazują położenie co $0{,}1\text{ s}$. Odstępy między śladami stali rosną do samego dołu – kulka wciąż przyspiesza. Odstępy kartki szybko się wyrównują: opór $k \cdot v^2$ zrównał się z ciężarem $m \cdot g$ i dalej kartka opada ze stałą prędkością. Tego wymaga II zasada dynamiki, gdy siła wypadkowa spada do zera.'
    state: { lewe: stal, prawe: kartka, powietrze: true, wysokosc: 2, slady: true }
  - title: Twoja kolej
    text: 'Wybierz dwa inne ciała i najpierw przewidź, które spadnie pierwsze w powietrzu, a które w próżni. Tej sceny nie da się zapytać o krok $\Delta t$ – w swojej symulacji dodaj taki suwak i wykonaj czwarty test samodzielnie.'
    state: { lewe: pingpong, prawe: piorko, powietrze: true, wysokosc: 2, slady: false }
parts:
  - id: cialo-lewe
    name: Ciało w lewej rurze
    text: 'Wybierasz je pod modelem. Masa jest podana nad rurą – to parametr wejściowy symulacji.'
  - id: cialo-prawe
    name: Ciało w prawej rurze
    text: 'Porównuj ciała parami i zmieniaj jedną cechę naraz, inaczej nie rozstrzygniesz, co wpłynęło na wynik.'
  - id: rury
    name: Szklane rury
    text: 'Identyczne warunki dla obu ciał. W obu jest powietrze albo w obu próżnia.'
  - id: powietrze
    name: Powietrze
    text: 'Źródło siły oporu $F_{\text{op}} = k \cdot v^2$, skierowanej przeciwnie do prędkości. Współczynnik $k$ zależy od kształtu i przekroju ciała.'
  - id: pompa
    name: Pompa próżniowa
    text: 'Przełącznik przypadku granicznego: bez powietrza $k = 0$ i zostaje sama grawitacja.'
  - id: miarka
    name: Miarka
    text: 'Skala w metrach. Dzięki niej wynik symulacji można porównać z rachunkiem na kartce.'
  - id: zaczep
    name: Zaczepy
    text: 'Puszczają oba ciała w tej samej chwili i bez prędkości początkowej – to warunki początkowe symulacji.'
```

Gdy dostaniesz pierwszy działający kod, **nie wierz animacji na słowo**. Przeprowadź cztery systematyczne testy i zapisz ich wyniki w krótkiej karcie ewaluacji:

| Nr testu | Nazwa testu (PL / EN) | Jak go wykonać w Twojej symulacji? | Co oznacza błąd (halucynację)? |
| :--- | :--- | :--- | :--- |
| 1 | **Kontrola jednostek i skali** (*Dimensional check*) | Zajrzyj w kod: sprawdź wartości stałych ($g = 9{,}81\text{ m/s}^2$, $G = 6{,}67 \cdot 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$) oraz jednostki na osiach. | Stałe dobrane „na oko” w pikselach zamiast w układzie SI albo brak skali w metrach. |
| 2 | **Przypadki graniczne** (*Edge cases*) | Ustaw $g = 0$ i opór $= 0$: czy ciało leci po prostej ze stałą prędkością? Dla rzutu bez oporu z poziomu gruntu na płaski teren pod kątem $45^\circ$ sprawdź, czy zasięg wynosi $Z = \frac{v_0^2}{g}$. | Ciało zakręca mimo zerowej siły albo zasięg rzutu rażąco odbiega od wzoru analitycznego. |
| 3 | **Zasady zachowania** (*Conservation laws*) | Wyłącz tarcie i opór powietrza, a potem obserwuj licznik $E_c = E_k + E_p$ (lub pęd $p$) przez kilkadziesiąt sekund. | Energia całkowita systematycznie rośnie lub spada mimo braku sił oporu. |
| 4 | **Test kroku czasowego** (*Time-step test*) | Zmniejsz $\Delta t$ dwukrotnie (np. z $0{,}02\text{ s}$ do $0{,}01\text{ s}$) przy tych samych warunkach startowych i porównaj tor. | Tor wyraźnie się zmienia – oznacza to, że poprzedni krok $\Delta t$ był za duży i fałszował wynik. |

```text
  =====================================================================
                   KARTA EWALUACJI WLASNEJ SYMULACJI
  =====================================================================
  Temat symulacji: ...........................  Narzedzie AI: .........
  [ ] Test 1 (Jednostki SI): stale w kodzie zgadzaja sie z fizyka
  [ ] Test 2 (Przypadek graniczny): wynik przy g=0 / k=0 jest poprawny
  [ ] Test 3 (Zasada zachowania): E_c (lub ped p) jest stale bez oporu
  [ ] Test 4 (Krok dt): dwukrotne zmniejszenie dt nie zmienia toru
  Wykryty blad AI i opis poprawki: ....................................
```

## Słowniczek fizyka i programisty: polski, angielski i symbole

W kodzie i w dokumentacji narzędzi cyfrowych nazwy zmiennych oraz metod niemal zawsze występują po angielsku – warto znać je w parze z polskimi odpowiednikami.

| Pojęcie po polsku | Po angielsku | Symbol / typowa nazwa w kodzie |
| :--- | :--- | :--- |
| Masa | *Mass* | $m$ (od *mass*), `m` |
| Siła wypadkowa | *Net force* | $F$ (od *Force*), `Fx`, `Fy` |
| Przyspieszenie i przyspieszenie ziemskie | *Acceleration*, *Gravity* | $a = F/m$ (od *acceleration*), $g$ (od *gravity*), `ax`, `ay` |
| Prędkość | *Velocity* | $v$ (od *velocity*), `vx`, `vy` |
| Położenie i droga | *Position*, *Distance* | $x, y$, $s$ (`x`, `y`, `s`) |
| Krok czasowy | *Time step* | $\Delta t$ (`dt`) |
| Siła oporu (powietrza) | *Drag force* | $F_{\text{op}}$ (`F_drag`) |
| Pęd | *Momentum* | $p = m v$ (z łac. *petere* / *impetus*) |
| Energia całkowita | *Total mechanical energy* | $E_c = E_k + E_p$ (`E_total`) |
| Półjawna metoda Eulera | *Semi-implicit Euler method* | najpierw aktualizacja $v_{\text{nowe}}$, potem $x_{\text{nowe}}$ za pomocą $v_{\text{nowe}}$ |
| Przypadek graniczny | *Edge case* | skrajny zestaw danych do testowania poprawności kodu |

## Ćwiczenia i zadania z rozwiązaniem

Najpierw uporządkuj poprawną kolejność obliczeń w jednej klatce symulacji, a potem przetestuj metodę Eulera ręcznie i zdemaskuj błąd w kodzie AI!

```order
title: Kolejność obliczeń w jednej klatce symulacji (półjawna metoda Eulera)
task: 'Ułóż kroki wykonywane przez komputer w każdym pojedynczym kroku czasowym $\Delta t$.'
items:
  - 'Obliczenie wypadkowej siły $F$ działającej na ciało w jego bieżącym położeniu'
  - 'Wyznaczenie przyspieszenia ciała z II zasady dynamiki: $a = \frac{F}{m}$'
  - 'Aktualizacja prędkości: $v_{\text{nowe}} = v + a \cdot \Delta t$'
  - 'Aktualizacja położenia za pomocą nowej prędkości: $x_{\text{nowe}} = x + v_{\text{nowe}} \cdot \Delta t$'
  - 'Zwiększenie czasu o $\Delta t$ i narysowanie nowej pozycji ciała na ekranie'
```

```reveal
title: 'Zadanie 1: Bądź komputerem! Ręczna symulacja spadania i wpływ kroku Δt'
prompt: 'Upuszczasz kamień z wysokości bez prędkości początkowej ($s_0 = 0\text{ m}$, $v_0 = 0\text{ m/s}$) bez oporu powietrza, przyjmując $g = 10\text{ m/s}^2$. Wykonaj ręcznie dwa kroki klasycznej (jawnej) metody Eulera z bardzo dużym krokiem czasowym $\Delta t = 1\text{ s}$ (używając wzorów $s_{\text{nowe}} = s + v \cdot \Delta t$ oraz $v_{\text{nowe}} = v + g \cdot \Delta t$), aby wyznaczyć przebytą drogę po $t = 2\text{ s}$. Następnie porównaj wynik komputera z dokładnym wzorem szkolnym $s = \frac{1}{2} g t^2$.'
hint: 'W kroku 1 (od $t = 0\text{ s}$ do $t = 1\text{ s}$) do obliczenia nowej drogi podstawiasz prędkość z początku kroku ($v_0 = 0\text{ m/s}$), a dopiero potem uaktualniasz prędkość do $v_1$.'
intro: 'Stan początkowy w chwili $t = 0\text{ s}$: droga $s_0 = 0\text{ m}$, prędkość $v_0 = 0\text{ m/s}$, przyspieszenie ziemskie $g = 10\text{ m/s}^2$, krok czasowy $\Delta t = 1\text{ s}$.'
steps:
  - label: 'Krok 1 – Pierwszy krok czasowy (od $0\text{ s}$ do $1\text{ s}$)'
    text: 'W jawnej metodzie Eulera nową drogę wyznaczamy najpierw z prędkości początkowej $v_0$:'
    eq: 's_1 = s_0 + v_0 \cdot \Delta t'
    op: 'Podstawiamy $s_0 = 0\text{ m}$, $v_0 = 0\text{ m/s}$ oraz $\Delta t = 1\text{ s}$'
    why: 'W klasycznej (jawnej) metodzie Eulera komputer przez cały krok $\Delta t$ (*time step*) używa starej prędkości z początku kroku ($v$ od ang. *velocity*), mimo że grawitacja od razu zaczyna rozpędzać kamień.'
  - eq: 's_1 = 0\text{ m} + 0\text{ m/s} \cdot 1\text{ s} = 0\text{ m}'
    op: 'Aktualizujemy prędkość na koniec pierwszej sekundy ze wzoru $v_1 = v_0 + g \cdot \Delta t$'
    why: 'Przyspieszenie ziemskie $g$ (od ang. *gravity*, w $\text{m/s}^2$) zwiększa prędkość w każdym kroku o iloczyn $g \cdot \Delta t$ (jednostki: $\text{m/s}^2 \cdot \text{s} = \text{m/s}$).'
  - eq: 'v_1 = 0\text{ m/s} + 10\text{ m/s}^2 \cdot 1\text{ s} = 10\text{ m/s}'
    op: 'Przechodzimy do drugiego kroku czasowego (od $1\text{ s}$ do $2\text{ s}$)'
    why: 'Nowy stan ($s_1 = 0\text{ m}$, $v_1 = 10\text{ m/s}$) staje się punktem startowym kolejnej klatki symulacji.'
  - label: 'Krok 2 – Drugi krok czasowy (od $1\text{ s}$ do $2\text{ s}$)'
    eq: 's_2 = s_1 + v_1 \cdot \Delta t'
    op: 'Podstawiamy $s_1 = 0\text{ m}$, $v_1 = 10\text{ m/s}$ oraz $\Delta t = 1\text{ s}$'
    why: 'Przez całą drugą sekundę komputer przesuwa kamień ze stałą prędkością $v_1 = 10\text{ m/s}$ (jednostki: $\text{m/s} \cdot \text{s} = \text{m}$).'
  - eq: 's_2 = 0\text{ m} + 10\text{ m/s} \cdot 1\text{ s} = 10\text{ m}'
    op: 'Aktualizujemy prędkość po dwóch sekundach: $v_2 = v_1 + g \cdot \Delta t$'
    why: 'Wyznaczamy prędkość końcową po drugim kroku czasowym.'
  - eq: 'v_2 = 10\text{ m/s} + 10\text{ m/s}^2 \cdot 1\text{ s} = 20\text{ m/s}'
    op: 'Porównujemy wynik symulacji $s_2$ z dokładnym wzorem na drogę w spadku swobodnym'
    why: 'Dokładny wzór analityczny $s = \frac{1}{2} g t^2$ uwzględnia ciągły wzrost prędkości w każdej chwili, więc pozwala ocenić błąd numeryczny dużego kroku $\Delta t$.'
  - label: 'Krok 3 – Dokładna droga fizyczna dla $t = 2\text{ s}$'
    eq: 's_{\text{dokł}} = \frac{1}{2} g t^2'
    op: 'Podstawiamy $g = 10\text{ m/s}^2$ oraz $t = 2\text{ s}$'
    why: 'Obliczamy rzeczywistą drogę przebytą przez kamień bez oporu powietrza (jednostki: $\text{m/s}^2 \cdot \text{s}^2 = \text{m}$).'
  - eq: 's_{\text{dokł}} = \frac{1}{2} \cdot 10\text{ m/s}^2 \cdot (2\text{ s})^2 = 20\text{ m}'
result: 'Zbyt duży krok $\Delta t = 1\text{ s}$ sprawił, że komputer wyliczył zaledwie **$10\text{ m}$** zamiast dokładnych **$20\text{ m}$** (aż $50\%$ błędu!). Przy kroku $\Delta t = 0{,}5\text{ s}$ wynik rośnie już do $15\text{ m}$, a przy $\Delta t = 0{,}01\text{ s}$ wynosi $19{,}9\text{ m}$ (błąd spada do zaledwie $0{,}5\%$). To pokazuje na liczbach, dlaczego wybór małego kroku $\Delta t$ jest kluczowy!'
```

```reveal
title: 'Zadanie 2: Złap halucynację AI w symulacji zderzenia sprężystego!'
prompt: 'Narzędzie AI wygenerowało symulację czołowego zderzenia sprężystego dwóch kulek na stole bez tarcia. Przed zderzeniem kulka A ($m_A = 2\text{ kg}$) jedzie z prędkością $v_A = 6\text{ m/s}$, a kulka B ($m_B = 4\text{ kg}$) spoczywa ($v_B = 0\text{ m/s}$). Po zderzeniu symulacja wyświetla prędkości: $v''_A = -2\text{ m/s}$ (kulka A odbiła się w tył) oraz $v''_B = 5\text{ m/s}$ (kulka B pojechała w przód). Przeprowadź test zasad zachowania pędu i energii kinetycznej i rozstrzygnij, czy kod AI jest poprawny.'
hint: 'Oblicz całkowity pęd $p = m_A v_A + m_B v_B$ oraz całkowitą energię kinetyczną $E_k = \frac{1}{2} m_A v_A^2 + \frac{1}{2} m_B v_B^2$ przed zderzeniem i po zderzeniu.'
steps:
  - label: 'Krok 1 – Całkowity pęd przed zderzeniem'
    eq: 'p_{\text{przed}} = m_A v_A + m_B v_B'
    op: 'Podstawiamy $m_A = 2\text{ kg}$, $v_A = 6\text{ m/s}$, $m_B = 4\text{ kg}$ oraz $v_B = 0\text{ m/s}$'
    why: 'Pęd układu ($p = m v$, w $\text{kg}\cdot\text{m/s}$, ang. *momentum*) jest sumą pędów obu kulek. Kulka B spoczywa, więc jej pęd początkowy wynosi zero.'
  - eq: 'p_{\text{przed}} = 2\text{ kg} \cdot 6\text{ m/s} + 4\text{ kg} \cdot 0\text{ m/s} = 12\text{ kg}\cdot\text{m/s}'
    op: 'Obliczamy całkowitą energię kinetyczną układu przed zderzeniem'
    why: 'W zderzeniu idealnie sprężystym musi być zachowana nie tylko suma pędów, ale także całkowita energia kinetyczna $E_k = \frac{1}{2} m v^2$ (od ang. *kinetic energy*, w dżulach $\text{J}$).'
  - label: 'Krok 2 – Energia kinetyczna przed zderzeniem'
    eq: 'E_{k,\text{przed}} = \frac{1}{2} m_A v_A^2 + \frac{1}{2} m_B v_B^2'
    op: 'Podstawiamy masy i prędkości sprzed zderzenia'
    why: 'Wyznaczamy punkt odniesienia, do którego porównamy wynik wygenerowany przez kod AI.'
  - eq: 'E_{k,\text{przed}} = \frac{1}{2} \cdot 2\text{ kg} \cdot (6\text{ m/s})^2 + 0\text{ J} = 36\text{ J}'
    op: 'Obliczamy całkowity pęd po zderzeniu według symulacji AI'
    why: 'Pamiętamy o wektorowym charakterze pędu: kierunek w przód jest dodatni ($+$), więc odbicie kulki A w tył wpisujemy ze znakiem minus ($v''_A = -2\text{ m/s}$).'
  - label: 'Krok 3 – Pęd po zderzeniu według kodu AI'
    eq: 'p_{\text{po}} = m_A v''_A + m_B v''_B'
    op: 'Podstawiamy $v''_A = -2\text{ m/s}$ oraz $v''_B = 5\text{ m/s}$'
    why: 'Jeśli symulacja jest poprawna, całkowity pęd po zderzeniu musi pozostać równy $12\text{ kg}\cdot\text{m/s}$.'
  - eq: 'p_{\text{po}} = 2\text{ kg} \cdot (-2\text{ m/s}) + 4\text{ kg} \cdot 5\text{ m/s}'
    op: 'Wykonujemy mnożenia i sumujemy oba składniki'
    why: 'Kulka A ma pęd ujemny ($-4\text{ kg}\cdot\text{m/s}$), a kulka B dodatni ($+20\text{ kg}\cdot\text{m/s}$).'
  - eq: 'p_{\text{po}} = -4\text{ kg}\cdot\text{m/s} + 20\text{ kg}\cdot\text{m/s} = 16\text{ kg}\cdot\text{m/s}'
    note: 'Pęd wzrósł z $12\text{ kg}\cdot\text{m/s}$ do $16\text{ kg}\cdot\text{m/s}$ – zasada zachowania pędu została złamana!'
    op: 'Sprawdzamy również energię kinetyczną po zderzeniu'
    why: 'W energii kinetycznej prędkość występuje w kwadracie, więc ujemny znak prędkości kulki A znika: $(-2)^2 = 4$.'
  - label: 'Krok 4 – Energia kinetyczna po zderzeniu według kodu AI'
    eq: 'E_{k,\text{po}} = \frac{1}{2} \cdot 2\text{ kg} \cdot (-2\text{ m/s})^2 + \frac{1}{2} \cdot 4\text{ kg} \cdot (5\text{ m/s})^2'
    op: 'Obliczamy energię każdej kulki i dodajemy wyniki'
    why: 'Dla kulki A otrzymujemy $4\text{ J}$, a dla kulki B aż $50\text{ J}$.'
  - eq: 'E_{k,\text{po}} = 4\text{ J} + 50\text{ J} = 54\text{ J}'
    note: 'Energia kinetyczna wzrosła z $36\text{ J}$ do $54\text{ J}$ – kod stworzył $18\text{ J}$ energii znikąd!'
result: |
  **Symulacja jest błędna!** Złamała obie zasady zachowania naraz: pęd wzrósł z $12\text{ kg}\cdot\text{m/s}$ do $16\text{ kg}\cdot\text{m/s}$, a energia z $36\text{ J}$ do $54\text{ J}$. Prawidłowe prędkości po idealnym zderzeniu sprężystym wynoszą $v'_A = -2\text{ m/s}$ oraz $v'_B = 4\text{ m/s}$ (wtedy pęd po zderzeniu wynosi nadal $12\text{ kg}\cdot\text{m/s}$, a energia kinetyczna dokładnie $36\text{ J}$).
```

## Sprawdź się

```quiz
title: Sprawdź, czy potrafisz zaprojektować i zweryfikować symulację fizyczną
questions:
  - question: 'Dlaczego w symulacjach komputerowych (np. lotu satelity lub rzutu z oporem powietrza) używa się kroku czasowego $\Delta t$ i pętli metodą Eulera zamiast jednego prostego wzoru szkolnego?'
    options:
      - text: 'Ponieważ siła działająca na ciało nieustannie zmienia wartość lub kierunek, więc komputer przybliża płynny ruch serią bardzo krótkich kroków, w których siłę można uznać za niemal stałą.'
        correct: true
      - text: 'Ponieważ komputery nie potrafią wykonywać potęgowania ani dzielenia.'
        feedback: 'Komputery wykonują te działania błyskawicznie – chodzi o to, że dla wielu rzeczywistych równań ruchu w ogóle nie istnieje prosty jawny wzór na położenie w funkcji czasu.'
      - text: 'Ponieważ prawa Newtona przestają obowiązywać wewnątrz komputera.'
        feedback: 'Pętla Eulera opiera się dokładnie na II zasadzie dynamiki Newtona $a = F/m$.'
  - question: 'W symulacji idealnego wahadła bez żadnego tarcia ani oporu powietrza obserwujesz wykres całkowitej energii mechanicznej $E_c = E_k + E_p$ i widzisz, że energia powoli rośnie z każdą sekundą. Co jest najbardziej prawdopodobną przyczyną?'
    options:
      - text: 'Błąd numeryczny (np. użycie niestabilnej dla drgań jawnej metody Eulera lub zbyt duży krok czasowy $\Delta t$) albo błąd w równaniu siły napisanym przez AI.'
        correct: true
      - text: 'Prawdziwe zjawisko fizyczne, bo wahadła w przyrodzie zawsze same się rozpędzają.'
        feedback: 'W układzie bez napędu zewnętrznego energia mechaniczna nie ma prawa rosnąć – to pewny znak błędu symulacji.'
      - text: 'Zbyt duża liczba klatek na sekundę monitora.'
        feedback: 'Szybsze odświeżanie (mniejsze $\Delta t$) zmniejsza błąd numeryczny, a nie go powiększa.'
  - question: 'Na czym polega test „przypadku granicznego” (edge case) przy sprawdzaniu symulacji rzutu ukośnego?'
    options:
      - text: 'Na ustawieniu prostych, skrajnych parametrów (np. wyłączeniu grawitacji i oporu powietrza) i sprawdzeniu, czy ciało porusza się wtedy zgodnie z I zasadą Newtona po linii prostej ze stałą prędkością.'
        correct: true
      - text: 'Na zmianie koloru tła animacji na czarny i powiększeniu czcionki przycisków.'
        feedback: 'Wygląd interfejsu nie mówi nic o tym, czy równania fizyczne w kodzie są poprawne.'
      - text: 'Na poproszeniu AI, żeby samo oceniło w jednym zdaniu, czy kod jest dobry.'
        feedback: 'Model AI często z pełnym przekonaniem twierdzi, że jego błędny kod jest idealny – liczy się twardy test fizyczny.'
  - question: 'Dlaczego w specyfikacji (prompcie) dla AI warto wyraźnie rozdzielić obliczenia fizyczne w jednostkach SI od rysowania w pikselach?'
    options:
      - text: 'Ponieważ wtedy można łatwo sprawdzić stałe fizyczne (np. $g = 9{,}81\text{ m/s}^2$) i porównywać wyniki symulacji z obliczeniami na kartce bez zniekształcenia przez rozmiar ekranu.'
        correct: true
      - text: 'Ponieważ przeglądarki internetowe nie potrafią rysować kółek w pikselach.'
        feedback: 'Ekran zawsze rysuje w pikselach, ale silnik fizyczny powinien liczyć w metrach i sekundach, a skalować wynik dopiero na etapie wyświetlania.'
      - text: 'Ponieważ w jednostkach SI nie trzeba w ogóle używać kroku czasowego $\Delta t$.'
        feedback: 'Krok czasowy $\Delta t$ (w sekundach) nadal jest potrzebny do numerycznego całkowania ruchu.'
```

## Podsumowanie

- Komputer symuluje złożone zjawiska fizyczne, dzieląc czas na małe kroki **$\Delta t$** (*time step*) i powtarzając w pętli **metodę Eulera**: siła $F$ → przyspieszenie $a = \frac{F}{m}$ → nowa prędkość $v$ → nowe położenie $x$.
- Zbyt duży krok $\Delta t$ wprowadza poważny **błąd numeryczny**, który potrafi sztucznie „produkować” lub „gubić” energię.
- Dobra specyfikacja (prompt) dla narzędzia AI jasno podaje równania, wymusza **jednostki SI** oddzielone od pikseli i dodaje podgląd **zasad zachowania** (np. wykres energii całkowitej $E_c$).
- Każdej symulacji wygenerowanej przez AI należy wykonać cztery testy fizyka: **kontrolę jednostek**, **przypadki graniczne**, **zasady zachowania** oraz **test zmniejszania kroku czasowego $\Delta t$**.
