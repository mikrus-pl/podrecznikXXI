# Plan prac — kolejna faza: zespoły przedmiotowe

Stan na 2026-11-30: portal, API, format treści i baza wiedzy są gotowe. Baza wiedzy zawiera 188 zestawów wymagań
(15 058 wymagań) dla SP i LO w wersjach pp2024–pp2027. Jest **27 podręczników** i **789 lekcji**, z czego **742**
ma scenę interaktywną (widżet `scene`); w `apps/web/src/scenes/` jest 351 scen (matematyka 154, fizyka 77,
biologia 81, chemia 39). Wszystkie podręczniki mają komplet lekcji z rozkładu tematów; bez sceny zostały celowo tylko
sprawdziany, próbny egzamin ósmoklasisty i próbne arkusze maturalne. Wszystkie lekcje mają status `szkic`. Na żywo ten sam stan pokazuje strona
`/mapa` w portalu.

**Runda jakości (2026-11-29) zakończona.** Automatyczny przegląd wszystkich 609 lekcji w przeglądarce (375 i 1280 px:
błędy konsoli i widżetów, montaż scen, szerokość strony, surowe `\n`) kończy się bez uwag. Poprawiono teksty według
raportu `docs/REVIEW-KLAROWNOSC-TEKSTOW.md` (żargon podstawy, kody wymagań, interpunkcja po wzorach, błędy merytoryczne
w chemii), słownik ma 100 haseł (dodano chemię i genetykę), liczby dziesiętne we wzorach mają przecinek bez odstępu
(`0{,}25`), wzory wyróżnione stoją w osobnych liniach (`content:validate` pilnuje zapisu), a sceny wołają hooki bez
warunku. Najbliższy krok: recenzja lekcji z nauczycielem; drobne rzeczy odłożone z rundy – sekcja niżej.

**Liceum kl. 2–4, zakres podstawowy (2026-11-30).** Neon (Gemini) dopisał 9 podręczników (135 lekcji, PP 2027).
Dziewięć zespołów scen (po jednym na podręcznik) dodało 28 nowych scen, rozszerzyło 6 istniejących o opcjonalne
parametry i osadziło sceny w 134 lekcjach (244 osadzenia); przy okazji zrecenzowało lekcje – ok. 50 poprawek
merytorycznych opisanych w `CHANGELOG.md` podręczników (wersja 1.1.0). Przegląd w przeglądarce (1280 px przed
scenami, 375 px po) bez uwag. Sporne uwagi recenzentów, których nie zmieniano, są w sekcji „Odłożone” niżej.

**Matematyka rozszerzona LO kl. 2–4 i wyprowadzenia (2026-11-30).** Neon dopisał 3 podręczniki matematyki rozszerzonej
(45 lekcji) i zamienił rachunki w 458 lekcjach SP i liceum na wyprowadzenia krok po kroku (nowe widżety `derivation` i
`recap`, `reveal` z krokami). Sześć zespołów scen dodało 20 nowych scen (m.in. okrąg jednostkowy sprzężony z wykresem,
sieczna obracająca się w styczną, siatka 1000 osób do reguły Bayesa, zegar reszt, „wężyk znaków” wielomianu) i osadziło
sceny w 44 lekcjach (116 osadzeń; bez sceny celowo tylko próbny arkusz). Recenzja widżetów poprawiła m.in. wzory w
tytułach, obsługę dotyku i klawiatury (opis przejścia rozwija się kliknięciem; dymek obok widżetu dopiero od ok. 1410 px)
i ucinanie długich wzorów w tekście na telefonie. Audyt przeróbki porównał liczby, wzory i bloki widżetów z wersją
poprzednią i przeliczył ok. 47 tys. wyrażeń – bez ubytków treści (5 przywróconych ogniw rachunków). Przegląd w
przeglądarce (458 przerobionych lekcji przy 375 px, 45 lekcji rozszerzonych ze wszystkimi scenami przy 375 i
1280 px: błędy konsoli i widżetów, montaż scen, kroki i „Odkrywaj”, szerokość strony, ucięte wzory) – bez uwag.

**Rozwiązania krok po kroku w kl. IV–V (2026-11-30).** Po uwagach autora projektu (nagłówki kroków nie mówiły, jakie
zadanie liczymy; „Dlaczego tak?” powtarzało rachunek; strzałki łączyły osobne podpunkty) widżety `derivation` i
`reveal` dostały układ: zadanie z liczbami (`task`) → „Sposób” jednym zdaniem (`idea`) → wiersze rachunku → „Wynik”
(`final`), a osobne podpunkty – własne karty (`parts`). Autor zatwierdził go na dwóch wzorcach; sześć zespołów
przerobiło 119 lekcji matematyki kl. IV i V (objaśnień „Dlaczego tak?” 1543 → 263). Rachunki przeliczone automatycznie
(3687 równości), wyniki porównane z poprzednią wersją, przegląd w przeglądarce z rozwiniętymi rozwiązaniami przy 375
i 1280 px – bez uwag. Zasady pisania – `docs/CONTENT_GUIDE.md`, „Jak pisać rozwiązania krok po kroku”.

**Rozwiązania krok po kroku w pozostałych klasach (2026-11-30).** Ten sam układ wdrożony w SP kl. VI–VIII (matematyka,
fizyka, chemia, biologia) i we wszystkich podręcznikach liceum – 378 lekcji, 27 zespołów. Zgodnie z uwagą autora
(„im trudniejsze lekcje, tym większy krok wstecz przy tłumaczeniu”) w starszych klasach objaśnień nie ścinano jak w
kl. IV–V: „Sposób” przypomina regułę lub prawo i mówi prostymi słowami, co znaczy, „Dlaczego tak?” zostaje przy każdym
kroku, który coś stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia; w fizyce i chemii dane i szukane
na początku, jednostki w każdym wierszu. Rachunki: ok. 111 tys. wzorów przez KaTeX, równości przeliczone, wyniki
porównane z poprzednią wersją; przegląd w przeglądarce z rozwiniętymi rozwiązaniami (378 lekcji, 375 i 1280 px) – bez
uwag. Przy okazji poprawione błędy merytoryczne: skręt promienia przy odbiciu ($180^\circ - 2\alpha$, także w scenie
`prawo-odbicia`), zadanie „detektyw” o ostrosłupie, zderzenie piłki ze ścianą nazwane sprężystym, zdanie o neutronach
w reaktorze, tytuły zadań niezgodne z treścią.

| podręcznik | wersja | lekcje (z tematów) | ze sceną | co dalej |
|---|---|---|---|---|
| `pp2026-sp-4-matematyka` | 0.6.1 | 106 / 106 | 98 | przegląd dydaktyczny z nauczycielem, test przeciągania w scenach na telefonie |
| `pp2026-sp-5-matematyka` | 0.4.1 | 56 / 56 | 56 | przegląd dydaktyczny z nauczycielem; lupa na osi liczbowej dla zakresu ujemnego (`lupa-na-osi`) |
| `pp2026-sp-6-matematyka` | 0.3.1 | 46 / 46 | 40 | recenzja nowych lekcji z nauczycielem; runda dopieszczania scen (drobne napisy na telefonie, własne dane z lekcji w starszych scenach klas IV–V) |
| `pp2026-sp-7-matematyka` | 0.3.1 | 48 / 48 | 41 | recenzja nowych lekcji z nauczycielem; runda dopieszczania scen; scena wykresu droga–czas |
| `pp2026-sp-8-matematyka` | 0.3.1 | 36 / 36 | 30 | recenzja nowych lekcji z nauczycielem; litery wierzchołków prostopadłościanu w tekście (A–H) zgodne ze sceną przekrojów |
| `pp2026-sp-7-fizyka` | 0.9.1 | 37 / 37 | 35 | recenzja 22 nowych lekcji z nauczycielem, test dotyku w scenach na telefonie, odsłuch dźwięku w `dzwonek-pod-kloszem` i `wysokosc-i-glosnosc` |
| `pp2026-sp-8-fizyka` | 0.5.1 | 40 / 40 | 40 | recenzja 37 nowych lekcji z nauczycielem; drobne napisy w `rachunek-za-prad` i `rozdzielnica-domowa` |
| `pp2026-sp-7-biologia` | 0.5.0 | 62 / 62 | 56 | recenzja 54 nowych lekcji z nauczycielem (rozmnażanie, zdrowie, substancje), test dotyku na telefonie |
| `pp2026-sp-8-biologia` | 0.5.1 | 33 / 33 | 32 | recenzja nowych lekcji z nauczycielem; runda dopieszczania scen (napisy ok. 11 px na telefonie, podpisy w `siec-pokarmowa`) |
| `pp2026-sp-7-chemia` | 0.4.1 | 28 / 28 | 25 | recenzja nowych lekcji z nauczycielem; przeniesienie powtarzających się rysunków (jony, cząsteczki, probówki) do `chemia/svg-wspolne.tsx` |
| `pp2026-sp-8-chemia` | 0.3.1 | 42 / 42 | 39 | recenzja nowych lekcji z nauczycielem |
| `pp2027-lo-1-matematyka-podstawowy` | 0.7.1 | 14 / 14 | 14 | recenzja z nauczycielem; długie przekształcenia (t-i-11, t-ii-4, t-ii-5, t-iv-2) rozbić na `aligned`; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-1-fizyka-podstawowy` | 0.6.1 | 18 / 18 | 18 | recenzja z nauczycielem; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-1-biologia-podstawowy` | 0.7.1 | 15 / 15 | 15 | recenzja z nauczycielem; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-1-chemia-podstawowy` | 0.3.1 | 28 / 28 | 25 | recenzja z nauczycielem (długie zdania wg raportu przeglądu); po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-2-matematyka-podstawowy` | 1.2.1 | 14 / 14 | 14 | recenzja z nauczycielem; zapis przedziałów domkniętych – kl. 1 ma ⟨ ⟩, kl. 2 ma [ ] (do ujednolicenia); po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-3-matematyka-podstawowy` | 1.2.1 | 14 / 14 | 14 | recenzja z nauczycielem; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-4-matematyka-podstawowy` | 1.2.1 | 13 / 13 | 12 | recenzja z nauczycielem; oznaczenie krawędzi bocznej (k / b) w powtórce geometrii; powtórka algebry deklaruje III.4 bez omówienia; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-2-fizyka-podstawowy` | 1.2.1 | 19 / 19 | 19 | recenzja z nauczycielem; scena składania sił pod kątem (VIII.1), pole pod v(t) w `ruch-wykresy`; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-3-fizyka-podstawowy` | 1.2.1 | 19 / 19 | 19 | recenzja z nauczycielem; obrazy klatki Faradaya, domen magnetycznych, zwojnicy, poziomów energetycznych i siatki dyfrakcyjnej; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-2-biologia-podstawowy` | 1.2.1 | 17 / 17 | 17 | recenzja z nauczycielem; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-3-biologia-podstawowy` | 1.2.1 | 14 / 14 | 14 | recenzja z nauczycielem; scena aldosteronu (dziś obraz tylko dla ADH); po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-2-chemia-podstawowy` | 1.2.1 | 11 / 11 | 11 | recenzja z nauczycielem; związki pierścieniowe i nienasycone w scenie wzorów (cykloheksan, chlorek allilu); po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-3-chemia-podstawowy` | 1.2.1 | 14 / 14 | 14 | recenzja z nauczycielem; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-2-matematyka-rozszerzony` | 0.2.1 | 15 / 15 | 15 | recenzja z nauczycielem; zapis przedziałów ⟨ ⟩ / [ ] różny w lekcjach; rysunki ASCII w lekcjach o logarytmach i wielomianach dublują sceny; obraz „logarytm = odbicie aˣ względem y = x”; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-3-matematyka-rozszerzony` | 0.2.1 | 15 / 15 | 15 | recenzja z nauczycielem; scena czworokąta wpisanego i opisanego (dziś przypomnienia na `kat-wpisany`); równania z tangensem bez obrazu; rysunki ASCII ćwiartek i wykresów dublują scenę; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-4-matematyka-rozszerzony` | 0.2.1 | 15 / 15 | 14 | recenzja z nauczycielem; zapis przedziałów (lekcje 4–5 vs powtórka); drzewko z prawdopodobieństwami na gałęziach (Bayes, trzy linie produkcyjne); powtórka kl. II nie powtarza układów (II.9, II.10); po wydaniu rozporządzenia porównanie z projektem IBE |

W przygotowaniu (na mapie jako szkic spisu tematów z podstawy): wszystkie pozostałe przedmioty z planu projektu
(SP kl. IV–VIII i LO kl. 1–4), w tym język polski i przyroda kl. IV z priorytetu 1. Podręczniki LO pp2027 powstają
na projektach IBE, więc mogą wymagać zmian po wydaniu rozporządzenia.

Liczby policzono z plików (z katalogu repozytorium):

```bash
for d in content/textbooks/*/; do
  echo "$(basename $d) $(node -p "require('./$d/textbook.json').version") \
    $(ls $d/lessons/*.md | wc -l) $(grep -l '^```scene' $d/lessons/*.md | wc -l)"
done
```

## Odłożone z rundy jakości (2026-11-29)

Sprawy, które czekają na decyzję autora (brakujące działy, wybór podstawy na półce, licznik lekcji, strona główna),
są zebrane osobno: [DO_DECYZJI.md](DO_DECYZJI.md).

Rzeczy, które działają, ale można je dopracować przy recenzji z nauczycielem:

- Sceny: napisy 11–12 px na telefonie (część scen biologii i matematyki); nowe sceny `wykres-liniowy` (droga–czas)
  i portret populacji; wydzielenie trybu „mapa” ze sceny `zegar-i-podroz`; przeniesienie powtarzających się rysunków
  chemii (jony, cząsteczki, probówki) do `chemia/svg-wspolne.tsx`; tunel 192 cm³ w `kostki-objetosci` (lekcja liczy go
  tylko w tekście); suwak H nieaktywny w trybie prostopadłościanu w `przekroje-graniastoslupa-i-ostroslupa`.
- Kilka scen ma w spoczynku 250–350 ms/s pracy procesora (fizyka VIII `t-3-6` „Ślady co sekundę”, biologia VII
  `ucho`, `temperatura-i-woda`, `homeostaza-i-skora`, fizyka LO `t-ii-2`, `t-iii-1`, `t-iii-5`, `t-vi-3`, `t-vi-6`) – warto zatrzymywać
  animację po zakończeniu ruchu.
- Słownik: hasło „pierwiastek chemiczny” (dziś „pierwiastek” to hasło matematyczne), „cząsteczka”; mechanizm wykluczeń
  (np. „ciepła” jako przymiotnik łapane przez hasło „ciepło”, „zmienna badawcza” w tabelach wartościowości).
- Testy ręczne na telefonie: przeciąganie i dotyk w scenach, odsłuch dźwięku (`dzwonek-pod-kloszem`, `wysokosc-i-glosnosc`).
- Liceum kl. 2–4 (2026-11-30), sceny: zespoły obejrzały każdą nową scenę raz przy 1280 i raz przy 375 px; nie oglądano
  trybu „Odkrywaj”, ograniczenia ruchu i części stanów (m.in. erytrocyt w osmozie, etapy miceli, silnik przy 375 px,
  tryby x² = a i x³ = b, suma Gaussa, silos i kula w walcu) – do przeglądu przycisków i stanów. Najmniejsze napisy
  scen SVG na telefonie mają ok. 12 px. W spoczynku 250–290 ms/s procesora: `ruch-wykresy` (hulajnoga),
  `silomierz-planety` i `zakret-i-sila-dosrodkowa` (ciężarek na lince) w fizyce LO kl. 2. Widżet `match` z długim wzorem
  (`symetrie-odleglosc-i-srodek-odcinka`, wzór na odległość) przewija się na telefonie w kafelku – lepiej skrócić zapis.
- Zestaw scen (`kit`) – braki zgłoszone przez zespoły LO: `setValue` dla klucza spoza `controls` przykleja się i
  nadpisuje `state` kolejnych kroków; kliknięcie uchwytu przeciągania wewnątrz elementu przełącza przewodnik w
  „Odkrywaj”; wspólny kadr SVG dla telefonu (`useKadr` skopiowany w trzech scenach fizyki), barwa z długości fali bez
  three.js (`wavelengthToCss` jest w `em.tsx`), przejście po zmianie stanu dla scen SVG (`useTween` lokalnie w
  biologii), indeksy dolne w napisach SVG.
- Liceum kl. 2–4, sporne uwagi z recenzji (bez zmian w tekście): `obserwacje-nieba…` – schematy tekstowe bez polskich
  znaków; `druga-zasada-newtona` – F_n raz jako naciąg, raz jako reakcja podłoża; `optymalizacja-z-funkcja-kwadratowa` –
  ramka „najlepszy wynik ZAWSZE na krańcu” (prawda tylko dla ekstremum tego samego rodzaju co wierzchołek);
  `dzialania-na-przedzialach` – zdanie „Zatem $B \setminus A$…” przyklejone do listy; nagłówki „na chłopski rozum”
  w fizyce kl. 3; `rozpoznawanie-grup-w-lekach…` – porada o aspirynie na pusty żołądek; `uprawy-wertykalne…` –
  transpiracja jako „marnowanie” wody; `ai-w-biotechnologii…` – 96% → 64% w zadaniu, 10/10 → 6/10 w scenie.
- Matematyka rozszerzona (2026-11-30), sceny: zespoły obejrzały nowe sceny po razie (część trybów tylko przy jednej
  szerokości); nie oglądano układu szerokiego (pełny ekran – tylko tam linia łącząca punkt na okręgu z sinusoidą),
  trybu „Odkrywaj”, przeciągania myszą i palcem, 320 px. Do dopieszczenia: napisy ok. 11,5 px w trybach `cieciwa` i
  `okrag`; podpis „min −15” na stycznej; prostokąt pod parabolą i zbiornik małe na telefonie; w scenie pajęczynowej na
  telefonie brak przycisku „Następny wyraz” (jest suwak). Znaki ∥ i ∼ nie wyświetlają się w czcionkach SVG portalu
  (zespoły piszą „||” i „~”).
- Zestaw scen – nowe braki: `PartMaterial` nie przebudowuje shadera przy zmianie `opacity` z 1 na mniejszą po zamontowaniu
  (obejście: `key`); brak wspólnego komponentu osi i wykresu funkcji dla scen SVG (kopie w `*-wspolne`); `useKadr`
  i odtwarzacz `usePlay` żyją w plikach fizyki i biologii (sceny matematyki importują je między przedmiotami);
  kontrolka `choice` ustawia jeden klucz.
- Wyprowadzenia (`derivation`): wszystkie podręczniki mają nowy układ (zadanie → Sposób → kroki → Wynik, podpunkty
  osobno). Do recenzji z nauczycielem: długość objaśnień w liceum (matematyka rozszerzona ma ich celowo dużo) oraz
  zapisy, których automatyczny kalkulator nie umie sprawdzić (stopnie i radiany w jednej równości, „x = a lub x = b”,
  jednostki typu „z”, „po”). Z audytu Neona zostaje: w wyjaśnieniach quizów i tabelach część ogniw
  pośrednich znikła (np. `\sqrt{125}` w SP8 `graniastoslupy-proste-i-prawidlowe`); w 15 lekcjach SP Neon zmienił teksty
  kroków scen (rozbite łańcuchy równości, rachunek przeniesiony pod scenę – zostawione); angielskie nazwy wielkości
  w nawiasach w fizyce liceum. Wygląd: zmiana Neona zmniejszyła wzory także w innych widżetach; przy 320 px wzór w
  zadaniu z krokami ma ok. 200 px szerokości (przewija się w bloku).
- Matematyka rozszerzona, sporne uwagi z recenzji (bez zmian w tekście): `wzory-vieta…` – pytanie 2 quizu prawie
  powtarza przykład z ramki; `rownania-i-nierownosci-z-parametrem` – zadanie 3 mówi o „ujemnych ramionach”, a odpowiedź
  obejmuje m = 1 (brak paraboli); `twierdzenie-sinusow…` – „Wiesz z podstawówki” o środku okręgu opisanego na trójkącie
  prostokątnym; `ciagi-rekurencyjne…` – mętne zdanie o aₙ „po 36 miesiącach”; `dzielenie-z-reszta…` – różna kolejność
  czynników (4·5 + 3 i 7·(−8) + 3); `trygonometria-w-zadaniach…` – stereometria bez sceny (przykład ma nieregularną podstawę).
- Podręczniki obecnej podstawy (2026-12-01), po włączeniu do `main`: 56 nowych scen obejrzano na zrzutach tylko
  w pierwszym kroku przewodnika (jasny motyw, szeroki ekran; cztery także w ciemnym) – zostają dalsze kroki, tryb
  „Odkrywaj”, telefon i przeciąganie. 91 dopisanych lekcji przeszło korektę językową na gałęzi, po scaleniu nie były
  czytane ponownie. Przełącznik podstawy, spis tematów i półkę sprawdzono przy 320–1440 px.
- Działy dopisane 4 grudnia (fizyka kl. VII „Zjawiska cieplne”, chemia kl. VIII dział X, biologia kl. VI – zwierzęta;
  30 lekcji Neona, 30 nowych scen): każde osadzenie obejrzano na zrzucie przy 1280 px (dwa kroki) i 375 px (jeden krok),
  konsola bez błędów. Nie sprawdzano trybu „Odkrywaj”, ograniczenia ruchu, ciemnego motywu, pauzy w połowie animacji
  ani przeciągania. Napisy w nowych scenach mają na telefonie ok. 11–12 px. Teksty lekcji przeszły tylko przegląd
  „przy okazji” (błędy merytoryczne i formy rodzajowe); zostały personifikacje i nadmiar wykrzykników w tekstach Neona
  („przyroda rozwałkowała je jak naleśnik”, „genialny wynalazek”, „ucieczka cząsteczek”) – do korekty językowej.
  Wątki bez obrazu: przewodzenie ciepła w łyżeczce, przepławki i przejścia dla dużych zwierząt.
- Matematyka rozszerzona LO kl. 1 (2026-12-05; 12 lekcji Neona, 4 nowe sceny, 8 rozszerzonych): każde osadzenie obejrzano
  na zrzutach przy 1280 i 375 px. Nie sprawdzano trybu „Odkrywaj”, ograniczenia ruchu, ciemnego motywu, przeciągania
  i układu po „Powiększ”. Napisy w scenach z wykresami mają na telefonie ok. 11–12 px. Do dopracowania: `kwadrat-wzorow`
  ma w scenie własne przyciski „◀ Wstecz / Dalej ▶” (etapy), które mylą się z nawigacją przewodnika; trójkąt Pascala na telefonie jest gęsty (droga
  przecina liczby); przy $A(m) = 0$ w `nierownosc-liniowa-z-parametrem` prosta zlewa się z osią x. Na telefonie w trybie `roznica` sceny 3D
  `szescian-sumy-klocki` wynik nad rozsuniętymi blokami bywa ucięty u góry. Sporne w tekstach:
  pytanie 2 quizu w `przeksztalcenia-wykresow-i-zlozenia-funkcji` używa funkcji logarytmicznej (klasa 2), zakładka
  przypomnienia tej lekcji prowadzi do lekcji klasy 2; lekcja o układach deklaruje tylko wymaganie III.6.
- Fizyka rozszerzona LO kl. 1 i chemia rozszerzona LO kl. 1–4 (2026-12-07; 75 lekcji Neona, 45 nowych scen, 127 osadzeń,
  dziesięć zespołów na Opusie). Każde osadzenie obejrzano na zrzucie przy 1280 i 375 px. Nie sprawdzano trybu „Odkrywaj”,
  ograniczenia ruchu, ciemnego motywu, przeciągania ani animacji w trakcie (tylko stany kroków). Napisy w nowych scenach
  mają na telefonie ok. 10–12 px (cel 13 px) – sceny chemii są gęste; do rozważenia osobny układ wąski.
  Sporne fakty z przeglądu (do recenzji z nauczycielem): fizyka – wysokość Mars Climate Orbiter, beczka Pascala z 1646 r.,
  „praca jest miarą energii mechanicznej”, wagony jadące „z połową prędkości” bez założenia, że jeden stał; chemia kl. 1 –
  przykłady H₃O⁺, PCl₃, H₂S w tabeli VSEPR, „wodorki 1. i 2. grupy są jonowe” (BeH₂, MgH₂), próg ΔE 0,4 (≤ czy <),
  definicja orbitalu „90%”, granica koloidu 100 nm, próg destylacji 30 °C; kl. 2 – pH FeCl₃ i AlCl₃, „CaO + NaOH(aq):
  brak objawów”, SiO jako tlenek obojętny, barwa CuCl₂; kl. 3 – chrom w rozcieńczonym HNO₃, barwa roztworu miedzi
  w stężonych kwasach, Kₐ(H₂O) ≈ 10⁻¹⁴ (to Kw), nazwy „propano-1-amina” i „1-bromo-1-fenyloetan”, benzen z Br₂ na świetle;
  kl. 4 – zdanie o kluczu CKE dla prób Tollensa i Trommera, Kₐ kwasu dichlorooctowego, hydroliza Mg²⁺, utlenianie kwasu
  mlekowego dichromianem, „kolanko 120°” w łańcuchu nienasyconym, „pH < pI → kation”, Al₂S₃ przy czyszczeniu srebra,
  fruktoza jako furanoza. W tekstach Neona zostały personifikacje i nadmiar wykrzykników (do korekty językowej), a 75 ramek
  `callout` ma niezdefiniowany rodzaj `podsumowanie` (wyświetla się jak „Zapamiętaj”).
  Propozycje scen na następną rundę: fizyka – linearyzacja wykresu h(t²), pole pod wykresem v(t) w `ruch-wykresy`, U-rurka
  z dwiema cieczami i wypór z różnicy ciśnień, pęd jako pole pod F(t), wahadło balistyczne; chemia – chromatografia (Rf),
  typy kryształów, wychwyt K i β⁺ w `fizyka/rozpad-jadra`, wypieranie kwasów (gaz, osad, słaby elektrolit), akumulator
  ołowiowy, rząd reakcji z tabeli v(c), równowaga estryfikacji, zasadowość amin, poziomy struktury białek, sorpcja glebowa.

## Co obowiązuje kiedy (macierz wdrażania)

| rok szkolny | SP I | II | III | IV | V | VI | VII | VIII | LO 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026/2027 (teraz) | **26** | 25 | 25 | **26** | 25 | 25 | 25 | 25 | 26 | 26 | 26 | 26 |
| 2027/2028 | 26 | **26** | 25 | 26 | **26** | 25 | 25 | 25 | **27** | 26 | 26 | 26 |
| 2028/2029 | 26 | 26 | **26** | 26 | 26 | **26** | 25 | 25 | 27 | **27** | 26 | 26 |
| 2029/2030 | 26 | 26 | 26 | 26 | 26 | 26 | **26** | 25 | 27 | 27 | **27** | 26 |
| 2030/2031 | 26 | 26 | 26 | 26 | 26 | 26 | 26 | **26** | 27 | 27 | 27 | **27** |

Pogrubione komórki oznaczają rocznik, który w danym roku przechodzi na nową podstawę. Źródło: `content/catalog/implementation-matrix.json`.
Dla LO wersja **pp2027 to na razie wyłącznie projekty IBE** — rozporządzenia jeszcze nie ma. Patrz `knowledge/notes/lo-podstawy.md`.

## Priorytety

1. **SP kl. IV — pp2026.** Ta klasa uczy się według nowej podstawy już teraz.
   - Klasa IV: język polski, matematyka (kontynuacja wzorca), przyroda, historia, informatyka, muzyka.
2. **SP kl. V — pp2026.** Klasa V przechodzi na nową podstawę od 2027/28. Podręczniki muszą być gotowe przed wrześniem 2027.
3. **SP kl. VII–VIII — pp2025.** Ten rocznik zostaje na starej podstawie do 2029/30, a uczniowie zdają w tym czasie egzamin ósmoklasisty. Warto zrobić matematykę i język polski pod egzamin (`knowledge/notes/egzaminy.md`).
4. **LO kl. 1 — pp2027.** Najpierw trzeba poczekać na rozporządzenie. Na projektach IBE warto zrobić tylko szkielety i jedną lekcję wzorcową na przedmiot, bo wymagania mogą się zmienić. Matematyka, fizyka i biologia (zakres podstawowy, rok bazowy) mają już komplet lekcji w statusie `szkic` – po wydaniu rozporządzenia trzeba je porównać z ostatecznym tekstem.
5. **LO kl. 2–4 — pp2026 (= pp2024 + zmiany 2025/26).** Podstawa wygasa rocznikami do 2030/31. Zakres rozszerzony z myślą o maturze.

**Poza planem projektu** (decyzje z 2026-11-29 i 2026-11-30): cała edukacja wczesnoszkolna (klasy I–III SP: wszystkie
edukacje wczesnoszkolne oraz etyka w kl. I–III), języki obce nowożytne (pierwszy i drugi), język regionalny (kaszubski)
i języki mniejszości, plastyka, sztuki wizualne, historia tańca, technika / zajęcia praktyczno-techniczne, wychowanie
fizyczne, wychowanie do życia w rodzinie i edukacja zdrowotna (obie podstawy). Nie przygotowujemy do nich podręczników.
Tabela przedmiotów i konfigurator wyszarzają je, a mapa pokazuje je na dole, w zwiniętej, wyszarzonej tabeli – ich
podstawę i szkic spisu tematów nadal można obejrzeć. Lista: pole `outOfScope` w `content/catalog/subjects.json`.

## Jak pracuje agent przedmiotowy

Jeden agent odpowiada za jeden podręcznik, czyli katalog `content/textbooks/<id>/`.

```bash
npm run content:new-textbook -- pp2026 sp 4 przyroda   # szkielet z podstawy
# … redakcja textbook.json (rozdziały, tematy, przypisanie wymagań) …
# … lekcje lessons/<id>.md według docs/CONTENT_GUIDE.md …
npm run content:validate && npm test
```

Kryteria ukończenia jednego podręcznika (wersja 0.x → 1.0):

- Każde wymaganie szczegółowe przewidziane dla tej klasy ma co najmniej jedną lekcję. Portal pokazuje to jako „Pokrycie podstawy”.
- W każdej lekcji jest co najmniej jeden widżet interaktywny oraz sekcje „Sprawdź się” i „Podsumowanie”.
- Lekcje mają status `recenzja` lub `gotowa`, a `CHANGELOG.md` jest aktualny.

## Wzór zlecenia dla agenta przedmiotowego

> Jesteś autorem podręcznika **{przedmiot}, klasa {klasa} ({SP/LO}), podstawa {wersja}** w repozytorium Podręcznik XXI.
> Najpierw przeczytaj `CLAUDE.md` i `docs/CONTENT_GUIDE.md`. Potem przejrzyj wymagania w `content/curricula/{wersja}/{szkoła}/{plik}.json`
> oraz pełny tekst rozporządzenia, którego ścieżka jest w polu `source.textPath`. Jako wzorca stylu użyj lekcji w `content/textbooks/pp2026-sp-4-matematyka/lessons/`.
> 1. Załóż podręcznik: `npm run content:new-textbook -- {wersja} {szkoła} {klasa} {przedmiot} [{poziom}]`.
> 2. Przeredaguj `textbook.json`: zrób rozdziały na ok. 4–8 tygodni nauki i tematy na 45 minut, z tytułami dla ucznia. Przypisz wymagania i dodaj lekcje powtórkowe.
> 3. Napisz pełne lekcje dla pierwszego rozdziału (status `szkic`). Nie kopiuj materiałów wydawnictw.
> 4. Uruchom `npm run content:validate`, uzupełnij `CHANGELOG.md` i podbij `version`.
> Pracuj tylko w `content/textbooks/{id}/`. Na koniec raport: spis rozdziałów, pokrycie wymagań, wątpliwości merytoryczne.

## Rozwój platformy (równolegle)

- Nowe widżety:
  - fizyka i chemia: symulacje, wykresy funkcji, układ okresowy;
  - geometria: konstrukcje;
  - geografia: mapa;
  - języki: nagrania i wymowa.
- Tryb nauczyciela: plan lekcji, przydział tematów, raport pokrycia podstawy dla klasy.
- Konta i synchronizacja postępu ucznia. Dopiero tu pojawi się baza danych (PostgreSQL).
- Audyt dostępności (WCAG 2.1 AA) i wymagania dopuszczenia e-podręcznika do użytku szkolnego (`knowledge/notes/materialy.md`).
- Weryfikacja pp2025 SP: agent zrekonstruował ją z aktów zmieniających, bo ISAP nie udostępnił tekstu ujednoliconego. Warto raz porównać ją ręcznie.
