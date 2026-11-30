# Brief dla agenta animacji (Opus / Fable): Pełna podstawa licealna – klasy II–IV LO (PP 2027)

Dokument zbiera rekomendowane sceny interaktywne (` ```scene `) dla **9 nowo napisanych podręczników zakresu podstawowego liceum** (łącznie **135 lekcji**, 0 wbudowanych scen – gotowych do podpięcia bez konfliktów):

- **Fizyka kl. II i III LO** (`pp2027-lo-2-fizyka-podstawowy` – 19 lekcji; `pp2027-lo-3-fizyka-podstawowy` – 19 lekcji)
- **Chemia kl. II i III LO** (`pp2027-lo-2-chemia-podstawowy` – 11 lekcji; `pp2027-lo-3-chemia-podstawowy` – 14 lekcji)
- **Biologia kl. II i III LO** (`pp2027-lo-2-biologia-podstawowy` – 17 lekcji; `pp2027-lo-3-biologia-podstawowy` – 14 lekcji)
- **Matematyka kl. II, III i IV LO** (`pp2027-lo-2-matematyka-podstawowy` – 14 lekcji; `pp2027-lo-3-matematyka-podstawowy` – 14 lekcji; `pp2027-lo-4-matematyka-podstawowy` – 13 lekcji)

---

## 1. Szybkie ponowne użycie istniejących scen (ZERO nowego kodu TSX!)

W repozytorium istnieje już bogaty katalog gotowych scen, które można błyskawicznie podpiąć do kilkudziesięciu nowych lekcji (wystarczy napisać świeże, licealne `steps` i wartości początkowe `controls` w YAML):

| Przedmiot | Istniejąca scena (`model`) | Podręcznik i lekcje docelowe | Kontekst dydaktyczny |
|---|---|---|---|
| Fizyka | `fizyka/ruch-wykresy` | `lo-2-fizyka` / `ruch-jednostajny-prostoliniowy`, `ruch-jednostajnie-zmienny-i-przyspieszenie`, `wykresy-ruchu-i-dane-pomiarowe` | Powiązane wykresy $x(t), v(t), a(t)$ i pole pod wykresem $v(t)$. |
| Fizyka | `fizyka/wozek-sily`, `fizyka/sily-wokol-nas`, `fizyka/spadanie` | `lo-2-fizyka` / `sila-jako-wektor-i-wypadkowa`, `pierwsza-i-trzecia-zasada-newtona`, `druga-zasada-newtona` | Wypadkowa sił, bezwładność, tarcie i swobodny spadek. |
| Fizyka | `fizyka/dzialo-newtona`, `fizyka/silomierz-planety` | `lo-2-fizyka` / `prawo-powszechnego-ciazenia`, `orbity-i-pierwsza-predkosc-kosmiczna` | Armata Newtona (orbita jako nieustanne spadanie) oraz ciężar na różnych planetach. |
| Fizyka | `fizyka/skala-kosmosu`, `fizyka/rozszerzanie-wszechswiata`, `fizyka/galaktyki-z-czastek`, `fizyka/nocne-niebo`, `fizyka/tranzyt-planety` | `lo-2-fizyka` / `obiekty-kosmiczne-i-ewolucja-wszechswiata`, `obserwacje-nieba-i-nauka-obywatelska` | Hierarchia Kosmosu, ekspansja przestrzeni, nocne niebo i metoda tranzytu. |
| Fizyka | `fizyka/po-czym-poznac-ladunek`, `fizyka/pole-ladunku`, `fizyka/pole-magnesu`, `fizyka/magnes-z-czastek` | `lo-3-fizyka` / `elektryzowanie-i-zachowanie-ladunku`, `pole-elektrostatyczne-i-klatka-faradaya`, `magnesy-i-pole-magnetyczne` | Przepływ elektronów, linie pola $\vec{E}$ i $\vec{B}$ oraz domeny magnetyczne. |
| Fizyka | `fizyka/prad-i-kompasy`, `fizyka/magnes-i-cewka` | `lo-3-fizyka` / `prad-wytwarza-pole-magnetyczne`, `indukcja-elektromagnetyczna` | Doświadczenie Oersteda, reguła prawej dłoni i indukcja Faradaya. |
| Fizyka | `fizyka/foton-i-elektron`, `fizyka/fotony`, `fizyka/widmo`, `fizyka/synteza-jadrowa` | `lo-3-fizyka` / `zjawisko-fotoelektryczne-i-fotony`, `widma-liniowe-i-kwantyzacja-atomu`, `ewolucja-gwiazd` | Fotony $E = hf$, przeskoki między poziomami atomu, widma i synteza w gwiazdach. |
| Chemia | `chemia/modele-czasteczek`, `chemia/alkany-i-alkohole`, `chemia/wiazanie-kowalencyjne-i-dipol` | `lo-2-chemia` / `teoria-strukturalna-i-wzory-organiczne`, `fragmenty-polarne-i-niepolarne`, `lo-3-chemia` / `alkohole-w-zyciu-i-toksycznosc` | Modele 3D łańcuchów węglowych i polaryzacja wiązań $-\text{OH}$. |
| Chemia | `chemia/roztwor-i-rozpuszczalnosc`, `chemia/wieza-destylacyjna-i-spalanie`, `chemia/skala-ph-i-zobojetnianie` | `lo-2-chemia` / `laboratorium-rozpuszczalnosci-organicznej`; `lo-3-chemia` / `paliwa-liczba-oktanowa-i-dystrybutory`, `leki-i-czytanie-ulotek` | Rozpuszczanie, frakcje ropy naftowej oraz zobojętnianie kwasu żołądkowego. |
| Biologia | `biologia/dobor-naturalny`, `biologia/cztery-komorki`, `biologia/komorka-zwierzeca`, `biologia/mikroskop` | `lo-2-biologia` / `modelowanie-doboru-naturalnego`, `cztery-typy-komorek-pod-mikroskopem` | Przesunięcia rozkładu cech oraz rozpoznawanie czterech planów komórkowych. |
| Biologia | `biologia/oddychanie-komorkowe`, `biologia/talerz-skladnikow`, `biologia/tetno-po-wysilku` | `lo-2-biologia` / `materia-energia-i-dobor-paliw-organizmu`, `atp-oddychanie-tlenowe-i-fermentacja`, `tetno-oddech-i-cisnienie-krwi` | Bilans energetyczny, cykl ATP i reakcja krążeniowo-oddechowa na wysiłek. |
| Biologia | `biologia/skora-termostat`, `biologia/rytm-dobowy`, `biologia/nefron`, `biologia/sprzezenie-zwrotne` | `lo-3-biologia` / `termoregulacja-i-struktury-regulacji-temperatury`, `adaptacja-termiczna-i-rytm-dobowy`, `nerka-filtracja-resorpcja-i-wplyw-soli`, `wazopresyna-i-aldosteron-sterowanie-nerkami` | Termoregulacja, oscylacje dobowe, filtracja/resorpcja w nefronie i regulacja hormonalna. |
| Biologia | `biologia/eksperyment-drozdze`, `biologia/biomimetyka-galeria`, `biologia/bioinformatyka`, `biologia/blekitno-zielone-miasto` | `lo-3-biologia` / `eksperyment-fermentacji-drozdzy`, `ai-w-biotechnologii-i-biomimetyka`; `lo-2-biologia` / `spacer-badawczy-antropopresja-i-przystosowania` | Tempo fermentacji drożdży, rozwiązania bioniczne, AI w biologii i zieleń miejska. |
| Matematyka | `matematyka/przedzialy`, `matematyka/os-liczbowa`, `matematyka/skala-logarytmiczna` | `lo-2-matematyka` / `dzialania-na-przedzialach`, `wartosc-bezwzgledna-jako-odleglosc`, `prawa-dzialan-na-logarytmach` | Działania na przedziałach, odległość na osi i skala logarytmiczna. |
| Matematyka | `matematyka/parabola-i-delta`, `matematyka/wykres-funkcji`, `matematyka/uczciwa-os` | `lo-2-matematyka` / `funkcja-kwadratowa-trzy-postacie-paraboli`, `nierownosci-kwadratowe`, `eksploracja-wykresow-i-danych-w-sieci` | Parametry paraboli, wyróżnik $\Delta$ i wykrywanie manipulacji osią. |
| Matematyka | `matematyka/lokata-i-podatek`, `matematyka/trygonometria-trojkata`, `matematyka/uklad-wspolrzednych`, `matematyka/dwie-proste`, `matematyka/symetralna-i-dwusieczna` | `lo-3-matematyka` / `matematyka-finansowa-lokaty-i-kredyty`, `trygonometria-w-obliczeniach-geometrycznych`, `symetrie-odleglosc-i-srodek-odcinka`, `rownanie-prostej-i-wspolczynnik-kierunkowy`, `proste-rownolegle-i-prostopadle` | Procent składany, trygonometria, współrzędne i układ dwóch prostych. |
| Matematyka | `matematyka/przekroje-graniastoslupa-i-ostroslupa`, `matematyka/bryly-obrotowe`, `matematyka/podobienstwo-i-skala`, `matematyka/drzewko-i-tabelka-losowania` | `lo-4-matematyka` / `katy-w-graniastoslupach-i-ostroslupach`, `walec-stozek-i-kula`, `skalowanie-obwodow-pol-i-objetosci`, `prawdopodobienstwo-klasyczne`, `kombinatoryka-i-szanse-w-zadaniach` | Trójkąty prostokątne w bryłach 3D, przekroje obrotowe, skala $k^2/k^3$ i model klasyczny. |

---

## 2. Priorytet 1 – nowe flagowe sceny (największy efekt „aha!” w całym liceum)

### A. Fizyka LO kl. II i III
1. **`fizyka/autobus-uklad-nieinercjalny`** → `lo-2-fizyka` / `uklady-inercjalne-i-sila-bezwladnosci`
   - **Co pokazuje:** Podzielony ekran (przełącznik kamery: **Z chodnika – układ inercjalny** vs **Z wnętrza autobusu – układ nieinercjalny**) przy ruszaniu i hamowaniu, z wahadełkiem, pasażerem na rolkach i **balonikiem z helem**, który przy przyspieszaniu wychyla się DO PRZODU, bo gęstsze powietrze spływa do tyłu!
2. **`fizyka/zakret-i-sila-dosrodkowa`** → `lo-2-fizyka` / `ruch-jednostajny-po-okregu`, `sila-dosrodkowa`
   - **Co pokazuje:** Samochód na zakręcie (lub ciężarek na lince) z żywymi wektorami $\vec{v}$ (styczny) i $\vec{F}_d$ (do środka), suwakiem prędkości i przyczepności nawierzchni (suchy asfalt / deszcz / lód) oraz przyciskiem „utrata przyczepności / przetnij linkę”, po którym ciało leci idealnie **po stycznej**, a nie promieniowo na zewnątrz!
3. **`fizyka/zderzenia-i-odrzut-rakiety`** → `lo-2-fizyka` / `ped-zasada-zachowania-i-odrzut`
   - **Co pokazuje:** Dwa tryby: (a) tor powietrzny z dwoma wózkami o suwakach mas i prędkości – zderzenie sprężyste/niesprężyste z żywym paskiem bilansu pędu $\vec{p}_1 + \vec{p}_2 = \text{const}$ (wektory mogą się znosić!) i energii; (b) rakieta w próżni kosmicznej wyrzucająca pakiety gazów w tył, pokazująca, dlaczego do przyspieszania w kosmosie nie trzeba powietrza.
4. **`fizyka/prawa-keplera-orbita`** → `lo-2-fizyka` / `uklad-sloneczny-i-prawa-keplera`, `przeciazenie-niedociazenie-i-niewazkosc`
   - **Co pokazuje:** Elipsa z suwakiem mimośrodu $e$ i Słońcem w jednym ognisku, automatyczne zakreślanie równych pól wycinków w tym samym czasie $\Delta t$ (planeta wyraźnie przyspiesza w peryhelium!), plus drugi tryb „winda i stacja ISS” z żywym wskazaniem wagi $F_N$ kontra niezmienny wektor grawitacji $F_g$!
5. **`fizyka/silnik-dc-i-komutator`** → `lo-3-fizyka` / `sila-elektrodynamiczna-lorentza-i-silnik`
   - **Co pokazuje:** Obracająca się 3D ramka z prądem między biegunami N–S z widocznymi wektorami $\vec{B}$, $\vec{I}$ i sił $\vec{F}$ po obu bokach oraz przełącznikiem **„Z komutatorem / Bez komutatora”** – po wyłączeniu komutatora uczeń widzi od razu, dlaczego ramka wykonuje tylko pół obrotu i blokuje się w pionie!
6. **`fizyka/pradnica-i-transformator`** → `lo-3-fizyka` / `pradnica-i-prad-przemienny`, `transformator-i-przesyl-energii`
   - **Co pokazuje:** Dwie zakładki: (a) prądnica AC z jednoczesnym rysowaniem sinusoidy $u(t)$ i zaznaczeniem poziomu $U_{\text{sk}} = 230\text{ V}$ wobec $U_{\max} \approx 325\text{ V}$; (b) transformator z suwakami liczby zwojów $n_1, n_2$, przełącznikiem **AC / DC** (na DC żarówka na wtórnym gaśnie!) oraz kalkulatorem strat przesyłowych $I^2 R$ w linii przesyłowej.
7. **`fizyka/polaryzacja-i-interferencja`** → `lo-3-fizyka` / `polaryzacja-swiatla`, `dyfrakcja-i-interferencja-swiatla`
   - **Co pokazuje:** Dwie zakładki falowe: (a) dwa (i opcjonalnie trzeci!) polaryzatory z suwakiem kąta $\alpha$ pokazujące gaszenie fali poprzecznej i „paradoks trzeciego filtru pod kątem $45^\circ$”; (b) doświadczenie Younga z dwiema szczelinami, suwakiem długości fali $\lambda$ (zmiana koloru!) i rozstawu szczelin, pokazujące na bieżąco różnicę dróg $\Delta r$ i prążki jasne/ciemne.
8. **`fizyka/zegar-swietlny-einsteina`** → `lo-3-fizyka` / `szczegolna-i-ogolna-teoria-wzglednosci`, `ewolucja-gwiazd`
   - **Co pokazuje:** Pędzący pociąg z pionowym zegarem świetlnym i suwakiem prędkości $v/c$ od $0$ do $0{,}95\,c$ – obserwator w pociągu widzi bieg promienia w górę i w dół, obserwator na peronie widzi ukośny trójkąt prostokątny z twierdzenia Pitagorasa i żywy licznik dylatacji czasu $\gamma$ oraz skrócenia długości!

### B. Chemia LO kl. II i III
9. **`chemia/wzory-i-izomery-wegla`** → `lo-2-chemia` / `teoria-strukturalna-i-wzory-organiczne`, `izomeria-konstytucyjna`
   - **Co pokazuje:** Przełącznik 4 reprezentacji tej samej cząsteczki (model 3D ↔ wzór strukturalny ↔ półstrukturalny ↔ szkieletowy) oraz kreator izomerów pentanu/heksanu i $\text{C}_4\text{H}_{10}\text{O}$ z funkcją „obróć w 3D”, obalającą pułapkę zgiętego łańcucha!
10. **`chemia/polimeryzacja-addycyjna`** → `lo-3-chemia` / `polimery-addycyjne-od-monomeru-do-plastiku`
    - **Co pokazuje:** Wybór monomeru (eten, propen, chlorek winylu, tetrafluoroeten, styren) i animacja „otwierania” podwójnego wiązania $\text{C}=\text{C}$ oraz łączenia kolejnych cząsteczek w długi łańcuch z podświetleniem jednego **meru** w nawiasach $[-\text{CH}_2-\text{CHX}-]_n$.
11. **`chemia/cis-tluszcze-i-micele-mydla`** → `lo-3-chemia` / `tluszcze-wlasciwe-i-wiazania-podwojne`, `mydla-surfaktanty-i-twarda-woda`
    - **Co pokazuje:** Dwie genialne mikrosceny: (a) porównanie upakowania 3D nasyconych łańcuchów stearynowych (proste „zapałki” → ciało stałe) z łańcuchami oleinowymi z kolankiem *cis* (luźne upakowanie → ciekły olej!); (b) cząsteczki mydła wbijające hydrofobowe ogony w kropelkę tłuszczu i tworzące ujemnie naładowaną **micelę**, plus przycisk „dodaj twardą wodę ($\text{Ca}^{2+}$)”, który skleja mydło w nierozpuszczalny biały osad!

### C. Biologia LO kl. II i III
12. **`biologia/blona-plynna-mozaika-i-plazmoliza`** → `lo-2-biologia` / `blona-biologiczna-bariera-dynamiczna`, `plazmoliza-deplazmoliza-i-osmoza-w-zywnosci`
    - **Co pokazuje:** Dwie zakładki: (a) animowana dwuwarstwa fosfolipidowa z cząsteczkami cholesterolu (suwak temperatury pokazuje buforowanie płynności!) i transportem przez kanały/pompy; (b) widok mikroskopowy komórki skórki czerwonej cebuli z suwakiem stężenia roztworu zewnętrznego (hipotoniczny → izotoniczny → hipertoniczny: pełna plazmoliza i deplazmoliza z żywym ruchem cząsteczek wody!).
13. **`biologia/szlak-bialka-er-golgi`** → `lo-2-biologia` / `retikulum-aparat-golgiego-i-ruch-cytoplazmy`, `plastydy-i-wplyw-swiatla`
    - **Co pokazuje:** Droga białka od rybosomu na RER przez pęcherzyki transportowe i cysterny aparatu Golgiego (doklejanie etykiet cukrowych) aż do egzocytozy w błonie komórkowej, plus podgląd ruchu cytoplazmy (cyklozy) napędzanego ATP.
14. **`biologia/stan-zapalny-i-mikrobiota`** → `lo-2-biologia` / `stan-zapalny-mechanizm-i-objawy`, `mikrobiota-jelitowa-prebiotyki-i-probiotyki`
    - **Co pokazuje:** Przekrój skóry po wbiciu drzazgi: uwolnienie histaminy → rozszerzenie naczynia krwionośnego (zaczerwienienie + ciepło) → przeciskanie neutrofili i płynu przez ścianę naczynia (obrzęk) → ucisk na receptor bólowy (ból) → pochłanianie bakterii przez makrofagi.
15. **`biologia/farma-wertykalna-i-bioreaktor`** → `lo-3-biologia` / `uprawy-wertykalne-hydroponika-i-aeroponika`, `bioreaktory-bioremediacja-i-biopaliwa`
    - **Co pokazuje:** Interaktywne porównanie tradycyjnego pola, szklarni hydroponicznej i hali aeroponicznej LED (przełącznik barwy światła LED: zielone vs czerwono-niebieskie z wykresem absorpcji chlorofilu!) oraz żywe wskaźniki zużycia wody ($-95\%$), pestycydów i prądu!

### D. Matematyka LO kl. II, III i IV
16. **`matematyka/wartosc-bezwzgledna-odleglosc`** → `lo-2-matematyka` / `wartosc-bezwzgledna-jako-odleglosc`, `rownania-i-nierownosci-z-wartoscia-bezwzgledna`
    - **Co pokazuje:** Oś liczbowa z ruchomym środkiem $a$ i suwakiem promienia $r$ oraz przełącznikiem znaku (`=`, `<`, `<=`, `>`, `>=`), kolorującym od razu punkty, wnętrze odcinka albo dwie półproste zewnętrzne.
17. **`matematyka/przesuniecia-wykresu-i-optymalizacja`** → `lo-2-matematyka` / `przesuwanie-wykresu-funkcji`, `wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru`, `optymalizacja-z-funkcja-kwadratowa`
    - **Co pokazuje:** Dwie zakładki: (a) suwaki $a, b$ w $y = f(x - a) + b$ z podświetleniem punktu kontrolnego pokazującego, dlaczego $x - 3$ przesuwa wykres w PRAWO; (b) interaktywna działka przy ścianie o stałej długości siatki – przesuwanie boku $x$ jednocześnie rysuje punkt na paraboli pola $P(x)$ aż do wierzchołka maksimum!
18. **`matematyka/wykladnicza-hiperbola-i-ciagi`** → `lo-3-matematyka` / `funkcja-wykladnicza`, `funkcja-odwrotna-proporcjonalnosc`, `ciag-arytmetyczny`, `ciag-geometryczny`
    - **Co pokazuje:** Przełącznik między wzrostem/zanikiem $f(x) = a^x$ (suwak podstawy $a$ przechodzący płynnie przez $a = 1$!), hiperbolą $f(x) = a/x$ (stałe pole prostokąta $x \cdot y = a$!) oraz schodkami ciągu arytmetycznego kontra słupkami geometrycznego.
19. **`matematyka/trygonometria-polokregu-0-180`** → `lo-3-matematyka` / `trygonometria-kata-rozwartego`
    - **Co pokazuje:** Półokrąg jednostkowy w I i II ćwiartce z przeciąganym promieniem $\alpha \in [0^\circ, 180^\circ]$: na żywo podświetla dodatnią wysokość $y = \sin\alpha$ i przechodzącą przez zero na ujemną współrzędną $x = \cos\alpha$, wraz z symetrią $\alpha$ i $180^\circ - \alpha$!

---

## 3. Rekomendowana kolejność wdrożenia

1. **Tura 1 (błyskawiczne 55+ lekcji bez pisania nowego TSX):** Podpiąć istniejące sceny z sekcji 1 do nowych lekcji LO II–IV (dobierając świeże kroki `steps`).
2. **Tura 2 (flagowe sceny Fizyki i Chemii – największa bariera intuicyjna w LO):** `autobus-uklad-nieinercjalny`, `zakret-i-sila-dosrodkowa`, `silnik-dc-i-komutator`, `polaryzacja-i-interferencja`, `zegar-swietlny-einsteina`, `cis-tluszcze-i-micele-mydla`, `polimeryzacja-addycyjna`.
3. **Tura 3 (flagowe sceny Biologii i Matematyki):** `blona-plynna-mozaika-i-plazmoliza`, `szlak-bialka-er-golgi`, `stan-zapalny-i-mikrobiota`, `farma-wertykalna-i-bioreaktor`, `wartosc-bezwzgledna-odleglosc`, `przesuniecia-wykresu-i-optymalizacja`, `trygonometria-polokregu-0-180`, `wykladnicza-hiperbola-i-ciagi`.
