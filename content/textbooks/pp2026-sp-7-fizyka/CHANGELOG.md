# Fizyka, klasa VII (PP 2026) – `pp2026-sp-7-fizyka`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.10.0] – 2026-12-16

### Dodano
- Termometr z powiększoną podziałką w zadaniu 2. Uzupełnione wartości widać dopiero w rozwiązaniu.
- Regulowany kąt promienia względem powierzchni lustra w rozwiązaniu zadania 3 o świetle.

## [0.9.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 17 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę lub prawo, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia; dane i szukane na początku zadania, jednostki w każdym wierszu. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (119 → 124). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- „Prawo odbicia”: przy jednym odbiciu promień skręca o $180^\circ - 2\alpha$, a $2\alpha$ to kąt między promieniem padającym i odbitym (wcześniej $2\alpha$ nazywano „skrętem”) – w rozwiązaniach, krokach sceny odblasku (pierwsze odbicie skręca o $120^\circ$, drugie o $60^\circ$), opisie peryskopu, wyjaśnieniu quizu i napisach sceny `prawo-odbicia`.

## [0.9.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 18 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.8.0] – 2026-11-29

### Dodano
- „Światło, którego nie widać”: ciekawostka z rysunkiem „Co sprawia, że oko jedne fale widzi, a innych nie?” (scena `fizyka/oko-i-fale`) – konkretny mechanizm zamiast „tak wyszło w ewolucji”: zgięta cząsteczka barwnika w siatkówce, którą prostuje tylko światło widzialne; podczerwień tylko nią potrząsa (ciepło), nadfiolet pochłaniają rogówka i soczewka, promieniowanie rentgenowskie i fale radiowe przelatują przez oko.

### Zmieniono
- Scena „Rodzina fal elektromagnetycznych” (`fizyka/widmo`): nie obraca się (to płaska taśma), za to taśmę można przeciągnąć w bok, kliknąć nazwę fali na taśmie albo wybrać ją przyciskiem „Rodzaj fali” pod rysunkiem. Numerowane znaczniki, które zasłaniały ikony, są w tej scenie wyłączone.

## [0.7.0] – 2026-11-29

### Dodano
- „Magnes, kompas i prąd: pole magnetyczne”: nowy rysunek z cząstek „Pole magnesu nie jest płaskie” (scena `fizyka/magnes-z-czastek`) – najpierw jedna warstwa linii pola (tyle pokazują kompasy i opiłki na stole), potem linie we wszystkich kierunkach wokół magnesu.

## [0.6.0] – 2026-11-29

### Dodano
- „Potrząśnij ładunkiem: skąd się bierze światło”: nowy rysunek z cząstek w części „Dwa pola w jednej fali” (scena `fizyka/fala-z-czastek`) – pole elektryczne, pole magnetyczne i oba razem.

## [0.5.1] – 2026-11-29

### Poprawiono
- „Światło, którego nie widać”: podczerwień wysyła każde ciało – tym silniej, im jest cieplejsze (było: „każde ciepłe ciało”), 4 miejsca.
- Opis rozdziału „Pole, fala, foton” (spis treści): usunięto zdanie z kodami wymagań („Wymagania do wyboru 2.p1.1 i 2.p1.3.”).
- „Sprawdzian: jak badamy świat”: z tytułów pięciu zadań, zapowiedzi testu i tytułu testu usunięto kody wymagań (7 miejsc).
- „Foton: światło w porcjach”: w scenie fotonu i elektronu energia czerwonego fotonu „zwiększa energię wewnętrzną metalu, czyli lekko go ogrzewa” (było: „zamienia się w ciepło metalu” – sprzeczne z definicją ciepła).
- „Fala na sznurze: drganie, które wędruje”: jednoznaczny krok „Co biegnie dalej?” (strzałka pokazuje kierunek biegu fali).
- „Odbicie światła: kąt padania i kąt odbicia”: kropka po wzorze przed kolejnym zdaniem w ramce.
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 6 lekcji.

## [0.5.0] – 2026-11-28

### Dodano

- **Sceny interaktywne w 20 nowych lekcjach** (scenę ma 35 z 37 lekcji; bez scen zostają dwa sprawdziany), według `docs/ANIMACJE-FIZYKA7-I-LO1.md`. Teksty lekcji zostały bez zmian – doszły bloki `scene` i pojedyncze zdania-pomosty.
  - *Dane mówią:* `wykres-z-punktow` (tabela ↔ wykres, łamana i linia trendu, rozrzut, zepsuta skala), `trojkat-przyrostow` (zmiana i tempo, odczyt między pomiarami), `wyplyw-z-butelki` (wirtualne stanowisko: jedna zmiana naraz, hipotezy i wniosek), `dane-z-wykresu` (odczyt cudzych danych, ucięta oś); istniejąca scena `stygniecie` jako źródło pomiarów.
  - *Drgania, fale i dźwięk:* istniejące sceny `wahadlo`, `drgania-wykres` i `fala-na-linie` z nowymi, opcjonalnymi parametrami (ćwiartki drgania, pomiar N wahnięć, sznur z czerwoną wstążką, pojedyncze szarpnięcie, zdjęcie fali, λ · f); `dzwonek-pod-kloszem` (fala podłużna w zbliżeniu na cząsteczki, klosz próżniowy), `wysokosc-i-glosnosc` (częstotliwość i amplituda osobno, trzy butelki z wodą). Dźwięk z głośnika jest opcjonalny i włącza go tylko przycisk w scenie.
  - *Światło:* `swiatlo-i-widzenie`, `cien-i-polcien` (źródło punktowe i rozciągłe, dwie lampy, zaćmienia), `camera-obscura`, `prawo-odbicia` (kąty od normalnej, powierzchnia chropowata, odblask), `obraz-w-lustrze`, `zalamanie-swiatla` (promień, wózek na piasku, moneta, basen, łyżeczka).

### Poprawiono

- „Jak powstaje obraz w lustrze?”: promienie odbiły się od lustra (było: załamały się).
- „Złamana łyżeczka”: w ciekawostce o czapli usunięty dopisek, że ryba jest „nieco bliżej Ciebie”.

## [0.4.0] – 2026-11-28

### Dodano

- **Domknięcie całego podręcznika fizyki dla klasy VII (37/37 lekcji, 100%)** – dopisano wszystkie 22 brakujące lekcje z rozdziałów 2, 3 i 4 (status `szkic`), każdą z codziennym doświadczeniem, przejrzystym wyprowadzeniem pojęć, ćwiczeniami i sprawdzianem wiedzy:
  - **Rozdział 2 „Dane mówią: tabele i wykresy” (7 jednostek):** *Tabela: porządek w wynikach*, *Rysujemy wykres z pomiarów*, *Wykres mówi: o ile i jak szybko?*, *Dane z innych źródeł: pogoda, klimat, sport*, *Laboratorium: nasze badanie od pytania do wniosku* (p1.1), *Projekt: zjawisko, które mnie zaciekawiło* (1.8, p1.2.a) oraz *Sprawdzian: jak badamy świat*.
  - **Rozdział 3 „Drgania, fale i dźwięk” (6 jednostek):** *Tam i z powrotem: drgania, okres i częstotliwość*, *Fala na sznurze: drganie, które wędruje*, *Długość fali i jej prędkość* (z obliczeniami wyłącznie dla realistycznych fal na sznurze, wodzie i dźwięku), *Dźwięk: drgania, które słyszymy*, *Wysoki czy niski? Wysokość dźwięku* oraz *Powtórka: drgania, fale i dźwięk*.
  - **Rozdział 4 „Światło: cienie, lustra i camera obscura” (9 jednostek):** *Dlaczego widzimy? Światło biegnie prosto*, *Cień i półcień*, *Odbicie światła: kąt padania i kąt odbicia*, *Lustro czy kartka? Odbicie od powierzchni gładkiej i chropowatej*, *Jak powstaje obraz w lustrze?*, *Camera obscura: pudełko, które rysuje światłem*, *Złamana łyżeczka: załamanie światła*, *Powtórka: światło* oraz *Sprawdzian: fale, dźwięk i światło*.

## [0.3.0] – 2026-11-28

### Dodano

- Obraz do pogłębionych wyjaśnień w lekcji „Siła bez dotyku: ładunek i jego pole” (teksty z redakcji 0.2.1 zostają, sceny je pokazują):
  - scena `po-czym-poznac-ladunek` do sekcji „Co to właściwie znaczy, że cząstka ma ładunek?”:
    - proton, elektron i neutron obok dużego ładunku; równe i przeciwne siły, neutron „głuchy”;
    - atom wodoru, w którym +1 + (−1) = 0;
    - przełącznik nazw „+ i −” / „A i B” pokazuje, że znaki są umowne, ale wygodne;
  - scena `temperatura-a-pole` do sekcji „Jak pusta przestrzeń może mieć jakąś właściwość?”:
    - ten sam przesuwany próbnik jest termometrem w pokoju z kaloryferem albo ładunkiem próbnym w polu;
    - po wypompowaniu powietrza znika temperatura powietrza, a pole zostaje – tu porównanie się kończy.
- „Foton: światło w porcjach”, scena `foton-i-elektron`:
  - przełącznik „Księgowość energii”: energia fotonu = opłata za wyjście + energia ruchu (albo ciepło);
  - dwa nowe kroki przewodnika („Księgowość energii”, „Za mały banknot”) nawiązują do ramki o energii jako walucie przyrody.
- „Potrząśnij ładunkiem: skąd się bierze światło”: w sekcji „Pole a fala – co się właściwie przemieszcza?” scena `fala-na-linie` (z podręcznika LO, w wersji bez liczb) pokazuje porównanie z taflą jeziora – biegnie drganie i energia, zwój zostaje na miejscu, a bez ośrodka fala mechaniczna nie ma czym biec.

## [0.2.1] – 2026-11-28

### Zmieniono

- Redakcja językowa i dydaktyczna 7 lekcji rozdziału „Pole, fala, foton: czym naprawdę jest światło”:
  - usunięto błędy gramatyczne i nienaturalne zwroty (m.in. nagłówek „na niewidzialnie”, błędny przypadek „ten sam balon potrząsać”, niezgodne z neutralnością płciową „Oboje”),
  - wyostrzono kluczowe rozróżnienia intuicyjne: pole jako fizyczny składnik przestrzeni vs mapa strzałek, pole spoczywające vs fala biegnąca (co się naprawdę przemieszcza), dlaczego potocznie oddzielamy „światło” od „fal i pola elektromagnetycznego”, czym dokładnie różnią się fotony różnych pasm oraz jak interpretować „wirtualne fotony”,
  - dopisano krótkie objaśnienie jednostek µm, nm i pm na taśmie widma i ujednolicono tabelę pasm z odczytami w scenie 3D,
  - doprecyzowano opisy scen i usunięto drobne rozbieżności (brak kratki w scenie drgającego ładunku, spójny opis ruchu elektronów w drucie z klasą VIII, objaśnienie skali „czerw. = 1” na wskaźnikach energii fotonu w scenach `fotony` i `foton-i-elektron`).

## [0.2.0] – 2026-11-28

### Dodano

- **Rozdział 5 „Pole, fala, foton: czym naprawdę jest światło”** – 7 jednostek (6 lekcji i powtórka), status `szkic`.
  Jedna opowieść prowadzona małymi krokami: ładunek → pole elektryczne → pole magnetyczne → jedno pole
  elektromagnetyczne → fala → rodzina fal → foton.
  1. *Siła bez dotyku: ładunek i jego pole* (3.1),
  2. *Magnes, kompas i prąd: pole magnetyczne* (3.1),
  3. *Dwa pola czy jedno? Pole elektromagnetyczne* (3.1, 2.p1.3),
  4. *Potrząśnij ładunkiem: skąd się bierze światło* (2.p1.3),
  5. *Światło, którego nie widać: rodzina fal elektromagnetycznych* (2.p1.1, 2.p1.3),
  6. *Foton: światło w porcjach* (2.p1.1, 2.p1.3),
  7. *Powtórka: pole, fala i foton w jednym obrazie* – z odpowiedziami na pytania „czy światło i pole to to samo?”
     i „czy każde pole składa się z fotonów?”.
- **9 scen three.js** w `apps/web/src/scenes/fizyka/`: `pole-ladunku`, `pole-magnesu`, `prad-i-kompasy`,
  `magnes-i-cewka`, `drgajacy-ladunek`, `fala-elektromagnetyczna`, `widmo`, `fotony`, `foton-i-elektron`.
  Wspólny język wizualny w `em.tsx` (pomocniczo `em-statyczne.tsx`): ładunek dodatni różowy, ujemny niebieski,
  pole elektryczne żółte, pole magnetyczne fioletowe, energia limonkowa – tak samo we wszystkich scenach,
  także w rozdziale o prądzie w klasie VIII.
- Sceny liczą zjawiska z modeli: pole jako suma pól ładunków, igły kompasów w sumie pola magnesu i pola Ziemi,
  napięcie indukowane z rzeczywistej zmiany strumienia przy ruchu magnesu, linie pola poruszającego się ładunku
  z jego historii ruchu (opóźnienie r/c), fotony jako proces losowy o energii E = h·c/λ, próg wybicia elektronu 2,1 eV.

### Uzasadnienie

- Rozdział realizuje wymagania **do wyboru** 2.p1.1 (barwa a częstotliwość) i 2.p1.3 (światło jako fala
  elektromagnetyczna, zastosowania fal), dotąd bez przydziału. Sięga też po fragment wymagania 3.1 (siły elektryczne
  i magnetyczne) z działu 3 – jest potrzebny jako fundament pojęcia pola.
- To rozdział **dodatkowy**: plan roku (30 jednostek, 1 h tygodniowo) jest już wypełniony rozdziałami 1–4.
  Nauczyciel może go zrealizować w całości na zajęciach dodatkowych, wybrać z niego lekcje 4–5 zamiast części
  powtórek albo polecić uczniom do samodzielnej pracy.
- **Foton i zjawisko fotoelektryczne wykraczają poza podstawę szkoły podstawowej** (to materiał liceum). Zostały
  wprowadzone świadomie i wyłącznie jakościowo, bo bez nich nie da się uczciwie odpowiedzieć, czym różnią się
  rodzaje fal elektromagnetycznych.

### Wątpliwości merytoryczne (do recenzji nauczyciela)

- **Pole jako „prawdziwy składnik świata”** i energia w polu – sformułowania jakościowe; do oceny, czy nie za mocne
  dla klasy VII.
- **Magnes od środka**: „elektron zachowuje się jak maleńki magnes” (spin) podany bez wyjaśnienia; ferromagnetyzm
  jako zgodne ustawienie „magnesików” to duże uproszczenie (pominięte domeny).
- **Pole elektryczne wytwarzane przez zmienne pole magnetyczne** i prawo Maxwella o zmiennym polu elektrycznym –
  tylko słownie, bez pojęcia strumienia.
- **Scena `drgajacy-ladunek`**: przybliżenie małych prędkości; linie w jednej płaszczyźnie; załamania linii rosną
  z odległością (linia pokazuje kierunek, nie wartość pola) – lekcja mówi o tym w ramce; amplituda drgań jest
  dobierana do częstotliwości, żeby fala była czytelna.
- **Scena `fala-elektromagnetyczna`**: fala biegnie po jednej prostej i nie słabnie, pominięte pole bliskie anteny.
- **Scena `widmo`**: ostre granice pasm (naprawdę zachodzą na siebie), umowna długość „żywej” fali na ekranie.
  Granice przyjęte w lekcji: radio > 1 m; mikrofale 1 mm–1 m; podczerwień 750 nm–1 mm; widzialne 380–750 nm;
  nadfiolet 10–380 nm; rentgenowskie 0,01–10 nm; gamma < 0,01 nm.
- **Sceny `fotony` i `foton-i-elektron`**: foton rysowany jako „pakiecik fali” – to rysunek, co lekcja zaznacza;
  liczby fotonów na sekundę zaniżone o kilkanaście rzędów wielkości; próg 2,1 eV (cez); elektron po wybiciu leci
  prosto do zbieracza. Energie fotonów podawane względem fotonu czerwonego (650 nm).
- **Tabela energii fotonów** w lekcji o fotonie – wartości przybliżone, liczone z E = h·c/λ dla granic pasm.
- **„Wirtualne fotony”** w ramce dla dociekliwych (powtórka) – jedno zdanie o elektrodynamice kwantowej; do decyzji,
  czy zostawić.
- **Dlaczego strużka wody wygina się przy balonie** – wyjaśnienie przez przesunięcie ładunków w wodzie
  (bez rozstrzygania między polaryzacją cząsteczek a jonami).
- **Daty i nazwiska**: Oersted 1820, Faraday 1831, Maxwell ok. 1865, Hertz 1887, Herschel 1800, Ritter 1801,
  Röntgen 1895, Villard 1900, Einstein 1905.
- Doświadczenia domowe (trzask w radiu AM, pilot w aparacie telefonu, latarka na potrząsanie, ziarno na zdjęciu)
  nie były sprawdzane przez autorów w praktyce.

## [0.1.1] – 2026-11-27

### Zmieniono
- Naprawiono formatowanie przykładowej notatki z doświadczenia (wcześniej w ramce wyświetlały się dosłowne znaki `\n` przez pojedyncze cudzysłowy w YAML).
- Skrócono i uproszczono opis podręcznika w spisie treści dla ucznia i rodzica (pełne uzasadnienie rozkładu zostaje w tym dzienniku zmian).
- Drobne poprawki językowe i ujednolicenie zapisu jednostek w lekcjach rozdziału „Jak fizyk bada świat”.

## [0.1.0] – 2026-11-27

### Dodano

- **Rozkład materiału na cały rok klasy VII: 4 rozdziały, 30 jednostek po 45 minut** (w tym 3 powtórki, 2 sprawdziany, laboratorium i projekt).
  1. *Jak fizyk bada świat* – 8 jednostek (dział 1, cz. 1),
  2. *Dane mówią: tabele i wykresy* – 7 jednostek (dział 1, cz. 2 + doświadczenia edukacyjne p1),
  3. *Drgania, fale i dźwięk* – 6 jednostek (dział 2, cz. 1),
  4. *Światło: cienie, lustra i camera obscura* – 9 jednostek (dział 2, cz. 2).
- **Pełne lekcje rozdziału 1** (status `szkic`): *Fizyka wokół nas*, *Hipoteza: czy cięższe spada szybciej?*,
  *Doświadczenie: zmieniam jedną rzecz naraz*, *Pomiar: liczba, jednostka i przyrząd*, *Jak odczytać przyrząd?*,
  *Każdy pomiar jest trochę niedokładny*, *Notatka z doświadczenia*, *Powtórka: droga badacza*.
  Każda lekcja: zjawisko z życia na start, przewodnik `steps`, scena 3D z suwakami i krokami, doświadczenie domowe,
  „Sprawdź się” i „Podsumowanie”.
- **7 scen three.js** w `apps/web/src/scenes/fizyka/` (+ plik pomocniczy `lab.tsx`):
  `pokoj-zjawisk`, `spadanie`, `wahadlo`, `przyrzady`, `menzurka`, `rozrzut`, `stygniecie`.
  Sceny liczą zjawiska z modeli fizycznych (opór powietrza ∝ v², nieliniowe wahadło RK4, prawo stygnięcia Newtona,
  paralaksa z geometrii linii wzroku), więc odczyty w scenach wynikają z modelu, a nie są wpisane na sztywno.

### Uzasadnienie rozkładu

- Ramowy plan nauczania (Dz.U. 2026 poz. 1028) daje fizyce w klasie VII **1 godzinę tygodniowo** (w klasie VIII – 2),
  czyli realnie ok. 30 lekcji w roku.
- Warunki realizacji podstawy mówią wprost, że dział 1 „Dociekanie naukowe” realizuje się **przez pierwsze pół roku
  klasy VII**, a doświadczenia w nim nauczyciel wybiera sam – także spoza pozostałych działów (np. ruch wahadła,
  stygnięcie cieczy). Dlatego półrocze I = rozdziały 1–2 (15 jednostek) na prostych, codziennych zjawiskach:
  spadanie, wahadło, stygnięcie herbaty, odczyt menzurki.
- Półrocze II = dział 2 „Fale, dźwięk i światło” (15 jednostek). To najbardziej obrazowy dział, w dużej części
  jakościowy. Rachunki (f = 1/T, v = λ·f) są w zasięgu ucznia klasy VII. Dział nie wymaga pojęć siły i energii.
- Działy 3 (siły, ruch, energia), 4 (prąd) i 5 (Ziemia i Wszechświat) zostają na klasę VIII (2 h tygodniowo):
  wymagają więcej obliczeń, a dział 5 (bilans energetyczny planety, orbity) korzysta z pojęć energii i siły.
- Wymagania do wyboru w dziale 2 (rozporządzenie: „przynajmniej jedno wymaganie w ramach danego działu”):
  wybraliśmy **2.p1.2** (długość i prędkość fali – naturalnie łączy się z falą na sznurze i dźwiękiem, warunki
  realizacji wprost o nim wspominają) oraz **2.p1.4** (załamanie światła – proste, efektowne doświadczenia).
- Doświadczenia edukacyjne: **p1.1** (własne badanie) w laboratorium rozdziału 2, **p1.2.a** (doświadczenie
  pokazowe) w projekcie na koniec półrocza. Pozostałe formy p1.2 (b–f) zostawiamy na klasę VIII.

### Pokrycie wymagań w klasie VII

- Dział 1: wszystkie wymagania 1.1–1.8.
- Dział 2: wszystkie wymagania obowiązkowe 2.1–2.7 oraz do wyboru 2.p1.2 i 2.p1.4.
  Bez przydziału w klasie VII: 2.p1.1, 2.p1.3, 2.p1.5, 2.p1.6 (do wyboru – nauczyciel może je dodać).
- Doświadczenia edukacyjne: p1.1, p1.2 (forma a).
- Działy 3, 4, 5 – klasa VIII.

### Wątpliwości merytoryczne (do recenzji nauczyciela)

- **Zapis niepewności** `T = (2,02 ± 0,09) s` jako połowy rozrzutu wykracza poza wymaganie 1.5 („wskazuje źródła
  niedokładności”). Wprowadziliśmy go jako prostą regułę, bo przyda się w laboratorium. Do decyzji, czy zostawić.
- **Definicja zjawiska fizycznego** („nie powstają nowe substancje”) to uproszczenie przejęte z chemii;
  przypadki graniczne (np. rozpuszczanie) celowo pominięto.
- **Okres wahadła** pojawia się już w dziale 1 (lekcja o zmiennych), przed wymaganiem 2.2 – świadomie,
  bo warunki realizacji pozwalają wprowadzać pojęcia, gdy są potrzebne.
- **Zmienna niezależna / zależna / warunki stałe** – nazwy z metodologii badań; sprawdzić zgodność z podręcznikiem
  biologii klasy VII (tam często „próba badawcza i kontrolna”).
- **Symbole**: `t` dla czasu i `t` lub `T` dla temperatury; `T` także dla okresu. W tabeli zaznaczono oba symbole
  temperatury – do ujednolicenia w całej serii.
- **Opór powietrza w scenie `spadanie`**: współczynniki oporu przyjęte szacunkowo (kula 0,47; zgnieciona kartka 0,6;
  płaska kartka efektywnie 0,75; piórko dobrane tak, by prędkość graniczna wynosiła 0,5 m/s). Prawdziwa kartka
  spada z 2 m w 1–2,5 s, zależnie od tego, jak szybuje. Czasy w tabeli lekcji pochodzą z modelu.
- **Scena `stygniecie`**: prawo stygnięcia Newtona z k = 0,03 1/min (250 ml, otwarty kubek); wpływ pokrywki (×0,55)
  i ilości herbaty (k ∝ V^(−1/3)) to oszacowania, nie dane pomiarowe. Lekcja nazywa to modelem.
- **Scena `menzurka`**: błąd paralaksy jest celowo przesadzony (szeroka menzurka, oko blisko), co lekcja mówi wprost.
- **Fakty historyczne**: Arystoteles; myślowy eksperyment Galileusza z dwoma związanymi kamieniami; Apollo 15 (1971),
  David Scott, młotek i sokole pióro na Księżycu. Legendę o wieży w Pizie pominięto.
- W przykładowej notatce zastosowano formy bezosobowe („nalano”, „odczytywano”), żeby nie wybierać rodzaju gramatycznego.

### Do zrobienia

- Lekcje rozdziałów 2–4 (status `plan`) oraz sceny do nich: fala na sznurze (suwaki częstotliwości i amplitudy),
  kamerton i zagęszczenia powietrza, promienie światła z cieniem i półcieniem, prawo odbicia, obraz w lustrze,
  camera obscura, załamanie w wodzie. Scenę `wahadlo` i `stygniecie` można użyć ponownie w rozdziałach 2 i 3.
- Recenzja merytoryczna lekcji rozdziału 1 przez nauczyciela fizyki.
