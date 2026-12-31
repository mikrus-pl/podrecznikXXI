# Fizyka – pp2026-sp-8-fizyka

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

## [0.6.1] – 2026-12-31

### Zmieniono
- Model „Co by było, gdyby Słońce znikło?” w lekcji `t-5-p1-1`: pokaz działa na całym modelu, bez karty obok, a każde zdanie i dopisek są zrozumiałe bez poprzednich kroków.

## [0.6.0] – 2026-12-31

### Dodano
- „Działo Newtona: dlaczego planety i satelity nie spadają?” (`t-5-p1-1`): po zadaniu o znikającym Słońcu model 3D „Co by było, gdyby Słońce znikło?” (scena `fizyka/slonce-znika`). Pokaz w siedmiu krokach: Słońce ciągnie i pęd w bok, 8 minut do ostatniego światła, lot po prostej, zderzenie z Marsem jako zabawa (z informacją, że szansa jest mniejsza niż jedna na milion) i sklejanie się okruchów, od którego najpewniej wziął się Księżyc.

## [0.5.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 23 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę lub prawo, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia; dane i szukane na początku zadania, jednostki w każdym wierszu. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (220 → 136). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- Literówka „huśtawki wagowej” w zadaniu o dźwigni; dane $g = 10$ N/kg dopisane tam, gdzie zadanie ich wymaga.

## [0.5.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 23 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.4.1] – 2026-11-29

### Zmieniono
- „Jak poznajemy Kosmos?” (`t-5-1`): scena widma nie obraca się; taśmę można przeciągnąć w bok, kliknąć nazwę fali albo wybrać ją przyciskiem „Rodzaj fali”. Numerowane znaczniki w tej scenie są wyłączone.

## [0.4.0] – 2026-11-29

### Dodano
- „Układ Słoneczny, Galaktyka i miliardy innych światów” (`t-5-2`): nowy rysunek z cząstek „Trzy kształty galaktyk” (scena `fizyka/galaktyki-z-czastek`) – spiralna w proporcjach Drogi Mlecznej z zaznaczonym miejscem Słońca, eliptyczna i nieregularna.

## [0.3.1] – 2026-11-29

### Poprawiono
- Interpunkcja po wzorach w ramkach (kropka przed nowym zdaniem, przecinek przed „gdzie”): „Masa a ciężar” (`t-3-4`), „Prędkość, droga, czas i przyspieszenie” (`t-3-6`, 2 miejsca), „Siła zmienia ruch” (`t-3-7`, 2 miejsca), „Praca mechaniczna” (`t-3-8`, 3 miejsca).
- `t-3-4`: „w **dokładnie tym samym** skafandrze” (bez powtórzenia), $g$ „w przybliżeniu” $9{,}81\ \text{N/kg}$ (było: „dokładnie około”), fiszka i tabela o ciężarze w rodzaju męskim („ma wartość około 6 razy mniejszą”, „jest ok. 6 razy mniejszy”).
- `t-3-8`: mięśnie „zużywają energię chemiczną z jedzenia” (było: „spalając zapasy energii”), podpis sceny – pasek pokazuje, że mięśnie cały czas wydzielają ciepło.
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 11 lekcji.

## [0.3.0] – 2026-11-29

### Dodano

- **Sceny interaktywne w lekcjach z dopisanych rozdziałów** (wszystkie SVG, bez three.js; każda z przewodnikiem krok po kroku i trybem „Odkrywaj”):
  - **Siły, ruch i energia:** `fizyka/sily-wokol-nas`, `fizyka/silomierz-planety` (masa a ciężar na planetach), `fizyka/wozek-sily` (zasady dynamiki, siła wypadkowa), `fizyka/ruch-wykresy` (ruch z wykresami s(t) i v(t)), `fizyka/przemiany-energii` (łańcuchy przemian jak wykres Sankeya), `fizyka/archimedes`, `fizyka/cisnienie` (śnieg i narty, głębokość, prasa, szklanka, słomka, wysokość), `fizyka/dzwignia` (równowaga, złota zasada mechaniki); istniejące sceny `kolejka-energii`, `spadanie` i sceny pracy i mocy z nowymi przewodnikami.
  - **Prąd elektryczny:** `fizyka/charakterystyki-iu` (wykres I(U) na żywo dla opornika, żarówki i diod LED, opornik ochronny), `fizyka/multimetr-i-probnik` (gniazda i pokrętło miernika, typowe błędy podłączenia, przekrój próbnika z neonówką); `laboratorium-obwodow` i `rozdzielnica-domowa` z nowymi przewodnikami (przeciążenie B16, przebicie na obudowę, PE i RCD).
  - **Ziemia i Wszechświat:** `fizyka/skala-kosmosu` (od Ziemi do Andromedy, przełącznik „jedna skala”), `fizyka/tranzyt-planety` (krzywa blasku, głębokość dołka, okres, nachylenie orbity), `fizyka/dzialo-newtona` (rzut, orbita kołowa, elipsa, ucieczka; waga w windzie i na ISS), `fizyka/rozszerzanie-wszechswiata` (balon z galaktykami, widok z wybranej galaktyki); `widmo` i `efekt-cieplarniany` z nowymi przewodnikami.
  - **Doświadczenia edukacyjne i projekty:** `fizyka/nocne-niebo` (prawdziwe położenia gwiazd nad Polską: kompas na niebie, adaptacja wzroku i zanieczyszczenie światłem, planeta na tle Lwa), `fizyka/uczciwe-badanie` (jedna zmienna naraz, powtarzanie pomiaru, średnia i niepewność z „wąsami”), `fizyka/projekt-mars` (czas lotu sygnału Ziemia–Mars i wybiórcze dane w debacie); istniejące sceny jako pokaz „przewidź → zobacz → wyjaśnij” (`archimedes`), audyt energetyczny domu (`rachunek-za-prad`), oryginał dla modelu (`tranzyt-planety`) i spacer po instalacji – tylko oglądamy (`rozdzielnica-domowa`).
- Scenę ma teraz każda z 40 lekcji podręcznika.

### Zmieniono

- *Formy energii w przyrodzie i w urządzeniach* (t-3-9): w łańcuchu przemian lampki rowerowej energia cieplna nie jest już „trochę” – świecąca żarówka mocno się grzeje (tekst kroków i pozycja w zadaniu na kolejność).
- *Ciśnienie: dlaczego narty nie zapadają się w śniegu?* (t-3-p1-3): narty rozkładają ciężar na powierzchnię „kilka razy”, a nie „kilkanaście razy” większą.

## [0.2.0] – 2026-11-28

### Dodano

- **Domknięcie całego podręcznika fizyki dla klasy VIII (40/40 lekcji, 100%)** – przeredagowano surowe tytuły z podstawy na przyjazne tytuły dla ucznia i dopisano wszystkie 37 brakujących lekcji (status `szkic`), nie modyfikując trzech istniejących lekcji o prądzie:
  - **Siły, ruch i energia (18 lekcji):** siły wokół nas, siła wypadkowa i równowaga, siłomierz, masa a ciężar, I i III zasada dynamiki, prędkość i przyspieszenie, II zasada dynamiki, praca mechaniczna, formy i zasada zachowania energii oraz wymagania do wyboru: prawo Archimedesa, spadek swobodny, ciśnienie (wzór, przyroda/technika, ciśnienie atmosferyczne), obliczanie $E_k$ i $\Delta E_p$, moc oraz zasada dźwigni.
  - **Prąd elektryczny (+5 lekcji → 8/8):** budowanie obwodów i skutki prądu, napięcie/natężenie i miernik uniwersalny, domowa sieć i bezpieczeństwo, badanie zależności $I(U)$ dla opornika, żarówki i diody LED oraz obsługa próbnika napięcia.
  - **Ziemia i Wszechświat (7 lekcji):** metody poznawania Kosmosu, Układ Słoneczny i galaktyki, metoda tranzytu egzoplanet, bilans energetyczny planety i klimat, działo Newtona i ruch orbitalny, stan nieważkości oraz rozszerzający się Wszechświat.
  - **Doświadczenia edukacyjne i projekty (7 jednostek):** laboratorium badawcze, doświadczenie pokazowe, projekt interdyscyplinarny, model fizyczny, obserwacje nocnego nieba, debata naukowa i spacer badawczy po instalacji elektrycznej.

## [0.1.1] – 2026-11-28

### Zmieniono

- Redakcja językowa i dydaktyczna 3 lekcji rozdziału „Prąd elektryczny”:
  - wyjaśniono różnicę między 50 pełnymi cyklami na sekundę a 100 zmianami zwrotu przy prądzie zmiennym oraz dlaczego sygnał w przewodzie w izolacji biegnie ok. 200 000 km/s (a nie 300 000 km/s jak w próżni),
  - dopisano krok domykający obieg energii (wnikanie energii pola w żarnik) oraz rozszerzono wielką tabelę podsumowującą do czterech stanów ładunku (spoczynek → prąd stały → prąd zmienny 50 Hz w sieci → drgania w antenie/atomach wysyłające falę),
  - usunięto drobne rozbieżności między tekstem a scenami 3D („iskierki” vs limonkowe strzałki energii, proporcja prędkości w modelu Drudego, dokładniejsze etykiety odczytów „pole (sygnał)” i „energia w polu”),
  - uproszczono opis podręcznika w spisie treści (usunięto redakcyjną wzmiankę o „szkielecie z podstawy programowej”).

## [0.1.0] – 2026-11-28

### Dodano

- Szkielet spisu treści wygenerowany z podstawy programowej (działy 3, 4, 5 i doświadczenia edukacyjne) –
  **do przeredagowania** przez zespół przedmiotowy: tytuły tematów w rozdziałach innych niż „Prąd elektryczny”
  to na razie treść wymagań.
- **Trzy pierwsze lekcje rozdziału „Prąd elektryczny”** (status `szkic`), kontynuacja rozdziału „Pole, fala, foton”
  z klasy VII:
  1. *Co płynie w przewodzie? Metal od środka* (4.1) – jony, elektrony swobodne, pole w przewodzie; trzy prędkości:
     ruch chaotyczny, dryf, sygnał,
  2. *Obwód: elektrony krążą, a energia?* (4.1, 4.2, 3.9) – elektrony się nie zużywają; energię niesie pole
     wokół przewodów; skutki przepływu prądu,
  3. *Prąd zmienny i antena: z przewodu w przestrzeń* (4.1, 2.p1.3) – elektrony drgają w miejscu, drgające ładunki
     wysyłają falę; wspólne podsumowanie tematów światła i prądu.
- **2 sceny three.js**: `fizyka/przewodnik-od-srodka` (sieć jonów, elektrony w modelu Drudego, dryf, prąd zmienny)
  i `fizyka/obwod-energia` (elektrony w pętli, pole między przewodami i wokół nich, przepływ energii zgodny
  z E × B). Lekcja 3 korzysta też ze sceny `fizyka/fala-elektromagnetyczna` z klasy VII.

### Wątpliwości merytoryczne (do recenzji nauczyciela)

- **Przepływ energii przez pole wokół przewodów** (wektor Poyntinga, jakościowo) wykracza poza wymaganie 4.1.
  Wprowadzony świadomie – odpowiada na pytanie, co zużywa żarówka i którędy to dociera. Do decyzji, czy zostawić
  w lekcji podstawowej, czy przenieść do materiału dla dociekliwych.
- **Liczby**: dryf ok. 0,07 mm/s (przewód miedziany 1 mm², prąd 1 A), prędkość chaotyczna elektronów ponad 1000 km/s
  (prędkość Fermiego w miedzi ok. 1600 km/s), sygnał ok. 200 000 km/s, przesunięcie elektronów przy 50 Hz poniżej
  0,001 mm, długość fali 50 Hz – 6000 km.
- **Scena `przewodnik-od-srodka`**: elektrony jako kulki odbijające się od jonów; dryf tylko 9 razy wolniejszy
  od ruchu chaotycznego (naprawdę ok. 10¹⁰ razy); w prądzie zmiennym okres 4 s.
- **Scena `obwod-energia`**: pola rysowane tylko przy zamkniętym obwodzie; iskierki energii to rysunek kierunku
  przepływu; elektrony 40 razy wolniejsze od iskierek.
- **Porównania** (wąż z wodą, łańcuch rowerowy, kolejka, przewody jak szyny) – każde opisane razem z miejscem,
  w którym zawodzi.

### Do zrobienia

- Rozkład materiału na cały rok (2 h tygodniowo) i tytuły tematów zrozumiałe dla ucznia.
- Dalsze lekcje działu 4: budowanie obwodów, napięcie i natężenie, pomiary miernikiem, bezpieczeństwo w domowej
  sieci (4.2–4.4).
