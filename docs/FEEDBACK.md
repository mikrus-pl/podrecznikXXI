# Feedback – spojrzenie z perspektywy człowieka (ucznia, rodzica i nauczyciela)

## Co już działa świetnie (warto tego bronić)

- **Dydaktyka lekcji jest ponadprzeciętnie dobra.** Zasada „od najprostszego przykładu z życia → obraz i działanie → definicja → ćwiczenie → podsumowanie” jest konsekwentnie realizowana we wszystkich trzech opracowanych podręcznikach. Teksty są zwięzłe, przyjazne, neutralne płciowo i szanują inteligencję ucznia (nie infantylizują, a jednocześnie tłumaczą prosto).
- **Sceny interaktywne naprawdę uczą, zamiast tylko zdobić.** Klocki dziesiątkowe z wymianą 10 → 1, toczenie kulki przy zaokrąglaniu, wirtualny mikroskop z ostrością i pęcherzykiem powietrza, porównanie czterech komórek z podświetlaniem wspólnych elementów oraz fizyczne laboratoria spadania, wahadła i stygnięcia herbaty to poziom, który bije na głowę większość komercyjnych e-podręczników.
- **Uczciwość naukowa.** Informowanie ucznia, co w modelu jest uproszczone (skala, kolory, brak oporu powietrza), oraz pokazywanie odrzuconej hipotezy jako wartościowego odkrycia budują świetne nawyki myślenia.

---

## Co poprawiono od razu w ramach tego przeglądu

- **Błędy psujące odbiór lekcji:**
  - naprawiono surowe wzory matematyczne widoczne dotąd jako kod w poleceniach osi liczbowej (a także włączono pełną obsługę formatowania i wzorów w poleceniach laboratorium ułamków, dopasowywania par, układania w kolejności, podpisach scen oraz podpowiedziach odpowiedzi w quizach),
  - naprawiono przykładową notatkę z doświadczenia w fizyce, w której zamiast nowych linii pojawiały się dosłowne znaki `\n`,
  - naprawiono nakładające się punkty i zlewające się daty na osi czasu (np. lata 1838 i 1839 w historii teorii komórkowej oraz 1665–1676 w historii mikroskopu).
- **Język i klarowność treści:**
  - usunięto błędy gramatyczne, pleonazmy, zbitki żargonu urzędowego („w podstawie programowej” w tekście dla ucznia), nadużywane wersaliki i nieczytelne skróty w 26 lekcjach,
  - skrócono i napisano na nowo opisy wszystkich trzech podręczników w spisie treści – tak, by uczeń i rodzic od razu rozumieli, czego się nauczą, zamiast przedzierać się przez 25-linijkowe uzasadnienie rozkładu godzin (które nadal bezpiecznie zostaje w dziennikach zmian dla redakcji i nauczycieli),
  - poprawiono mylące pytanie wielokrotnego wyboru z jedną poprawną odpowiedzią w powtórce biologii i rozpisano listę kontrolną przed sprawdzianem na czytelne punkty,
  - usunięto techniczne komunikaty dla autorów z widoków dostępnych dla ucznia (m.in. odwołania do plików i instrukcji tworzenia treści, etykiety pewności ekstrakcji, komunikaty o „agentach”).
- **Ergonomia, elegancja i interaktywność portalu:**
  - dodano na stronie głównej sekcję **„Zacznij od razu”** z bezpośrednim wejściem do gotowych podręczników,
  - naprawiono układ lekcji na telefonach i tabletach (usunięto pustą ramkę spisu sekcji, przeniesiono wymagania i słowa kluczowe pod treść lekcji zamiast przed jej tytuł, poprawiono zawijanie paska górnego i kolizję dolnej nawigacji ze stopką),
  - zablokowano „ślepe uliczki” w nawigacji między lekcjami – niezapisane jeszcze tematy nie prowadzą już do strony błędu, lecz wyraźnie informują, że są w przygotowaniu,
  - ulepszono interaktywność: aktywne podświetlanie bieżącej sekcji lekcji w bocznym spisie, bieżący wynik w quizach, podpowiedź kierunku na osi liczbowej, przycisk resetu w dopasowywaniu i układaniu, obsługę strzałek klawiatury w fiszkach, klikalną macierz wdrażania podstaw programowych, wyraźniejszą legendę na mapie wiedzy oraz otwieranie gotowych lekcji jednym kliknięciem z wyszukiwarki (z przeszukiwaniem także krótkich opisów tematów).

---

## Uwagi fundamentalne – kierunki dalszych zmian

Poniżej zebrano głębsze kwestie produktowe, architektoniczne i dydaktyczne, które wymagają świadomych decyzji i większych zmian, a kluczowo wpływają na to, jak portal odbiera człowiek.

### 1. Odwrócona kolejność wyboru w ścieżce „Nauka” (najpierw urzędnik, dopiero potem uczeń) – **priorytet: wysoki**

**Problem:** Aby dotrzeć do podręcznika przez konfigurator, uczeń lub rodzic musi najpierw wybrać **rok podstawy programowej** (2024, 2025, 2026 lub 2027), a dopiero potem szkołę, klasę i przedmiot. Prawie żaden uczeń ani rodzic nie wie, numerem której podstawy objęty jest jego rocznik – wie natomiast, do jakiej szkoły i klasy chodzi. Paradoksalnie portal już posiada pełną macierz wdrażania i *zna odpowiedź za użytkownika*.

**Konsekwencja dla człowieka:** Zamiast w 2 kliknięcia zacząć się uczyć, użytkownik na pierwszym kroku dostaje barierę poznawczą z nazwami reform i rozporządzeń. Dodatkowo wejście w przedmiot z „Układu okresowego przedmiotów” na stronie głównej przenosi na krok 1 z zablokowanymi kolejnymi krokami.

**Rekomendacja:**
- Odwrócić naturalną ścieżkę dla człowieka na: **Szkoła → Klasa → Przedmiot**.
- Na podstawie bieżącego roku szkolnego i macierzy wdrażania **automatycznie** dobierać właściwą podstawę programową i pokazywać ją jedynie jako czytelną informację z subtelnym przyciskiem „Zmień wersję podstawy” (dla nauczycieli, korepetytorów i osób sprawdzających inne roczniki).
- Zapamiętywać ostatni wybór szkoły i klasy w przeglądarce („Twoja klasa: SP kl. IV”), żeby powracający uczeń trafiał od razu na swoją półkę z podręcznikami.

---

### 2. Mieszanie perspektywy ucznia z perspektywą nauczyciela i urzędnika – **priorytet: wysoki**

**Problem:** W tych samych widokach współistnieją dziś dwie zupełnie różne potrzeby:
- **uczeń** chce spokojnie przeczytać lekcję, pobawić się modelem i sprawdzić, co już umie,
- **nauczyciel / recenzent** chce zobaczyć oficjalne kody wymagań (`kl4-6.1.1`), stopień pokrycia podstawy, status redakcyjny (`szkic`, `w recenzji`) i plan nieopracowanych jeszcze tematów.

Obecnie 10-latek otwierający matematykę widzi w spisie treści obok „Twojego postępu” drugie kółko „Pokrycie podstawy: 18%”, przy każdym temacie kody typu `kl4-6.6.2.b`, a w każdej lekcji żółtą etykietę „szkic”. Wprowadza to szum i myli postęp ucznia ze stanem prac nad podręcznikiem.

**Rekomendacja:**
- Wprowadzić prosty przełącznik trybu w górnym pasku lub spisie treści: domyślny **Tryb ucznia** (czysty spis treści, własny postęp, przyjazne podsumowania, wymagania schowane w rozwijanej sekcji „Dla nauczyciela i rodzica”) oraz **Tryb nauczyciela** (kody wymagań, pokrycie podstawy, statusy redakcyjne, plan godzinowy, podgląd tematów w planie).
- W trybie ucznia wyraźnie odróżniać gotowe, interaktywne rozdziały od planu całego roku – np. przez podświetlenie rozdziałów z dostępnymi lekcjami oraz szybki przełącznik „Pokaż tylko gotowe lekcje” (obecnie w matematyce kl. IV rozdział 6 „Ułamki zwykłe” ma 3 świetne lekcje, ale na starcie jest zwinięty i łatwo go przeoczyć).

---

### 3. Wyłącznie ciemny, neonowy motyw a komfort czytania i warunki szkolne – **priorytet: wysoki**

**Problem:** Styl „Kosmosu wiedzy” jest wyrazisty i robi znakomite pierwsze wrażenie na ekranie startowym. Natomiast podręcznik służy przede wszystkim do **czytania i skupienia** – często w ciągu dnia, w jasnej sali lekcyjnej, na tablicy interaktywnej lub na tanim laptopie z odblaskowym ekranem.
- Jasny tekst na niemal czarnym tle przy dłuższej lekturze męczy część uczniów (szczególnie osoby z astygmatyzmem).
- Ciągle animowane ziarno na całym ekranie i ruszające się tło gwiazd rozpraszają uwagę i obciążają słabsze urządzenia szkolne.
- Stopniowe rozmywanie i „wpływanie” akapitów podczas przewijania lekcji potrafi przeszkadzać, gdy uczeń szybko przewija w górę i w dół, żeby wrócić do definicji albo tabeli.
- Na rzutniku szkolnym ciemny motyw jest znacznie mniej czytelny niż jasna karta.

**Rekomendacja:**
- Dodać przełącznik **Motyw jasny (do czytania / na tablicę) ↔ Motyw ciemny (kosmos)**, z możliwością pozostawienia scen 3D w ich naturalnej, kontrastowej oprawie.
- Na samej stronie lekcji wprowadzić spokojniejszy „tryb czytania” (bez ciągłej animacji ziarna i z natychmiastową widocznością tekstu podczas szybkiego przewijania).
- Przygotować dopracowany widok do druku / PDF (na potrzeby kart pracy, sprawdzianów i podsumowań „ściągawek” przed klasówką).

---

### 4. Spójność terminologiczna między przedmiotami tej samej klasy – **priorytet: średni/wysoki**

**Problem:** Siódmoklasista we wrześniu uczy się metody naukowej równolegle na biologii i na fizyce. Oba podręczniki są świetnie napisane osobno, ale używają innych pojęć na te same idee bez wzajemnego powiązania:
- **problem badawczy** (biologia) vs **pytanie badawcze** (fizyka),
- **próba badawcza i kontrolna** (biologia) vs **zmienna niezależna, zależna, warunki stałe i wzorzec** (fizyka),
- **obserwacja** definiowana raz jako „oglądanie bez zmieniania warunków” (biologia), a raz jako „opis tego, co widać, bez zgadywania przyczyn” – również w trakcie eksperymentu (fizyka).

**Rekomendacja:**
- Stworzyć krótki, wspólny słownik pojęć międzyprzedmiotowych (zwłaszcza dla przyrody, biologii, fizyki, chemii i geografii).
- Wprowadzić krótkie ramki-mosty między przedmiotami (np. „Na biologii tę samą rolę pełni próba kontrolna”, „Na fizyce nazywamy to pytaniem badawczym”). To unikalna przewaga spójnej platformy podręcznikowej, której nie dają tradycyjne książki.

---

### 5. Interaktywność sprawdzania wiedzy: myślenie zamiast natychmiastowego odkrywania odpowiedzi – **priorytet: średni/wysoki**

**Problem:**
- W pytaniach jednokrotnego wyboru błędne kliknięcie od razu podświetla na zielono poprawną odpowiedź i pokazuje całe wyjaśnienie, mimo że poniżej pojawia się przycisk „Spróbuj ponownie”. To odbiera uczniowi szansę poprawienia się samodzielnie na podstawie wskazówki.
- Wszystkie zadania sprawdzające opierają się obecnie na wyborze (quiz, dopasowanie, kolejność) albo samoocenie („Pokaż rozwiązanie”). W matematyce i fizyce bardzo brakuje prostych zadań z **wpisaniem własnej odpowiedzi** (liczby, zapisu rzymskiego, ułamka, wyniku z jednostką) i natychmiastową informacją zwrotną.

**Rekomendacja:**
- Zmienić zachowanie quizu przy błędzie: najpierw pokazać informację zwrotną dla błędnie wybranej opcji i pozwolić wybrać ponownie; poprawną odpowiedź i pełne wyjaśnienie odsłaniać po trafieniu albo po kliknięciu „Pokaż odpowiedź”.
- Dodać lekki widżet zadania z krótkim polem odpowiedzi (z inteligentnym sprawdzaniem np. spacji w dużych liczbach, przecinka dziesiętnego i jednostki) – idealny do zaokrąglania, zapisu dużych liczb, liczb rzymskich i obliczeń z fizyki.
- W zadaniach typu „Ułóż w kolejności” i „Dopasuj pary” uzupełnić przyciski o naturalne przeciąganie (drag & drop), szczególnie intuicyjne dla młodszych uczniów.

---

### 6. Mapa wiedzy powinna prowadzić za rękę również na tabletach i telefonach – **priorytet: średni**

**Problem:** Kosmiczna mapa wiedzy w spisie treści wygląda atrakcyjnie, ale obecnie pokazuje wyłącznie numery rozdziałów i drobne kropki tematów – nazwy pojawiają się dopiero po najechaniu myszką. Na ekranie dotykowym użytkownik musi klikać „w ciemno”, a przy większej liczbie rozdziałów (np. 12 w matematyce kl. IV) mapa nie daje szybkiej orientacji w strukturze całego roku.

**Rekomendacja:**
- Dodać zwięzłe, czytelne podpisy nazw rozdziałów bezpośrednio przy węzłach na mapie (albo czytelny panel boczny po kliknięciu rozdziału z listą jego tematów).
- Wyróżnić wizualnie „Twój następny krok” – pierwszą nieukończoną gotową lekcję w podręczniku.

---

### 7. Wyszukiwarka dla człowieka, a nie tylko dla spisu tytułów i paragrafów – **priorytet: średni**

**Problem:** Obecnie wyszukiwarka szuka w nazwach przedmiotów, tytułach i krótkich opisach lekcji oraz w treści wymagań MEN. Jeśli uczeń wpisze pojęcie ze środka lekcji (np. „chlorofil”, „błąd paralaksy”, „Galileusz”, „komórka z policzka”, „Arystoteles”), często dostanie wyłącznie surowe wymagania z podstawy programowej zamiast lekcji, w której to zagadnienie jest przystępnie wyjaśnione z modelem 3D.

**Rekomendacja:**
- Zaindeksować również słowa kluczowe (`keywords`), nagłówki sekcji i treść lekcji.
- Priorytetowo wyświetlać na górze wyników gotowe lekcje (z wyraźnym oznaczeniem klasy i przedmiotu oraz fragmentem tekstu, w którym wystąpiło szukane słowo), a wymagania podstawy programowej pokazywać niżej lub w osobnej zakładce.

---

### 8. Ciągłość nauki i osobisty rytm ucznia – **priorytet: średni**

**Problem:** Portal zapisuje już lokalnie ukończone lekcje, ale nie pomaga wrócić dokładnie tam, gdzie uczeń skończył. Brakuje prostego poczucia ciągłości między wizytami.

**Rekomendacja:**
- Dodać na stronie głównej (tylko gdy użytkownik już otwierał lekcje) dyskretną kartę **„Kontynuuj naukę”** z ostatnio czytaną lekcją i paskiem postępu rozdziału.
- Na końcu każdej lekcji po kliknięciu „Oznacz jako ukończoną” dać drobny, przyjazny akcent nagradzający postęp i naturalnie prowadzący do kolejnego gotowego tematu.

---

### 9. Ergonomia mobilna, dostępność (WCAG) i bohaterowie zadań – **priorytet: średni/niski**

- **Kontrast i dostępność:** warto wykonać przegląd kontrastu drugorzędnych tekstów (szczególnie etykiet pomocniczych na ciemnym tle) oraz dopisać opisowe podsumowania tekstowe aktualnego stanu scen 3D dla osób korzystających z czytników ekranu i klawiatury.
- **Sceny 3D na telefonach:** warto przetestować wygodę obsługi suwaków i obracania modelu jednym palcem na małych ekranach (gdzie dolny pasek nawigacji zabiera dodatkową przestrzeń – na stronie lekcji mógłby się chować podczas przewijania w dół).
- **Urozmaicenie przykładów pod wiek:** w klasie IV i klasie VII przewijają się dokładnie te same cztery imiona bohaterów zadań (Ola, Kuba, Zosia, Tymek). Warto stopniowo różnicować bohaterów i konteksty między klasą IV a VII–VIII i liceum, by starsi uczniowie czuli naturalną dojrzałość materiału.

---

### 10. Nowe rozdziały fizyki („Pole, fala, foton” w kl. VII i „Prąd elektryczny” w kl. VIII) – widoczność i ciągłość opowieści – **priorytet: wysoki**

**Co działa znakomicie:** Te 10 lekcji i 11 scen 3D tworzy jeden z najlepiej pomyślanych wykładów podstaw elektromagnetyzmu dla szkoły podstawowej – spójny wizualnie (ten sam kod kolorów we wszystkich scenach), fizycznie uczciwy (pole jako realny składnik przestrzeni, energia płynąca w polu wokół przewodów, jasne rozdzielenie pola statycznego, fali i fotonu) i oparty na prawdziwych modelach liczbowych zamiast makiet.

**Co nadal utrudnia odbiór człowiekowi:**
- **Gotowe rozdziały giną za ścianą niegotowych szkiców z podstawy programowej.** W fizyce kl. VIII pierwszy ekran spisu treści to 18 nieopracowanych tematów z surowym opisem rozdziału „Uczeń:” i tytułami wprost z rozporządzenia MEN („Obserwuje i opisuje skutki działania sił…”), a 3 gotowe lekcje z animacjami 3D są schowane niżej. W fizyce kl. VII znakomity rozdział „Pole, fala, foton” leży na samym końcu jako Rozdział 5, za trzema jeszcze pustymi rozdziałami.
- **Brak bezpośredniego mostka nawigacyjnego między końcem rozdziału w kl. VII a początkiem rozdziału o prądzie w kl. VIII.** Obie części zostały napisane jako jedna ciągła opowieść („ładunek → pole → fala → foton → prąd w przewodzie → energia w polu → antena”), a lekcje kl. VIII wprost odwołują się do odkrycia Oersteda i sceny drgającego ładunku z kl. VII. Warto dodać na końcu powtórki kl. VII wyraźny odnośnik „Ciąg dalszy opowieści: Prąd elektryczny od środka (kl. VIII)”, a na początku kl. VIII – link przypominający dla osób, które chcą najpierw odświeżyć pojęcie pola.
- **Wspólny kod kolorów 11 scen zasługuje na mini-legendę dostępną na kliknięcie.** Autorzy konsekwentnie trzymają genialny kod: różowy `+`, niebieski `−`, żółte pole elektryczne, fioletowe pole magnetyczne, limonkowa energia/kierunek biegu. Krótka, rozwijana „Legenda kolorów” w pasku sceny (albo na początku rozdziału) pozwoli uczniowi natychmiast odczytywać każdą kolejną scenę bez ponownego domyślania się, co oznacza który kolor.

---

### 11. Zunifikowane programy (ścieżki tematyczne ponad klasami i reformami) jako drugi wymiar patrzenia – **priorytet: strategiczny**

**Obserwacja:** Urzędowe podstawy programowe (`pp2024`, `pp2026`, `pp2027`) tną jedną spójną opowieść naukową na poszatkowane kawałki rozrzucone po klasach IV, VII, VIII i liceum. Przykład widać już dziś w samym portalu: historia elektromagnetyzmu zaczyna się w kl. VII SP (`Pole, fala, foton`), ciągnie w kl. VIII SP (`Prąd elektryczny od środka`) i rozwija ilościowo w I klasie liceum (`Drgania, fale i efekt cieplarniany`), a z kolei fundamenty matematyczne (nawiasy, ułamki, potęgi, pierwiastki, język symboli) wracają w każdym kolejnym dziale szkoły podstawowej i średniej.

**Wizja drugiego wymiaru („Zunifikowane programy / Ścieżki zrozumienia”):**
- Obok oficjalnego widoku „szkoła → klasa → podstawa programowa” warto wprowadzić równoległy, drugi wymiar nawigacji: **ścieżki tematyczne od absolutnego zera do pełnego zrozumienia**, niezależne od klasy i rocznika reformy (np. *„Cała matematyka od nawiasów do funkcji”*, *„Pole, światło i prąd – jedna opowieść fizyki”*, *„Jak działa życie: od komórki do ewolucji i mózgu”*).
- Taki widok opierałby się na **tych samych plikach lekcji**, ułożonych jedynie w dodatkowych manifestach ścieżek tematycznych (bez duplikowania treści!), z wyraźnym podziałem na warstwy głębokości: **Absolutne podstawy → Intuicja i modele → Wzory i zastosowania licealne**.
- Pierwszym praktycznym fundamentem tej idei jest już wdrożony **słownik pojęć od podstaw z dymkami po najechaniu** (kropkowane podkreślenie + bezpośredni powrót do lekcji źródłowej) oraz rozdział **„Absolutne podstawy”** w matematyce licealnej, który pełni rolę bezpiecznej bazy powrotnej dla trudniejszych tematów.

---

### Postęp wdrożeń po pierwszym przeglądzie

Część postulatów z poprzednich rozmów została już zrealizowana:
- wdrożono **słownik pojęć od podstaw z kropkowanym podkreśleniem i dymkiem definicji po najechaniu / kliknięciu** (z głębokim wyjaśnieniem „Co to właściwie znaczy?” dla pojęć elementarnych jak *pole*, *ładunek*, *energia*, *foton*, *funkcja*, *logarytm* oraz bezpośrednim linkiem powrotnym do lekcji wprowadzającej),
- rozbudowano głębokie, nieokrężne wyjaśnienia pojęć elementarnych w fizyce (ładunek elektryczny, stan przestrzeni zwany polem, natura energii) i dodano mostek powrotny między klasą VIII a VII,
- utworzono trzy nowe podręczniki dla klasy I liceum (rok bazowy `pp2027` – fizyka, matematyka, biologia), w tym dedykowany w matematyce rozdział **„Absolutne podstawy”** (nawiasy i kolejność działań, potęgi i pierwiastki w złożonych wyrażeniach, słownik znaków i liter we wzorach) z przyjaznymi linkami powrotnymi z trudniejszych tematów,
- ujednolicono polską typografię w całym portalu (zamiana długich myślników na polskie półpauzy, poprawa oczywistości zdań, naprawa obciętych definicji w fiszkach i dopasowywaniach biologii oraz renderowania wzorów w tytułach kroków i na osi liczbowej).
