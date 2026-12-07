# Brief dla agenta animacji (Opus 5.5): Chemia LO – poziom rozszerzony, klasy I–IV (PP 2026)

> **BRAMKA JAKOŚCI (BLOKER PUBLIKACJI):**
> Wszystkie **60 lekcji** w czterech nowo napisanych podręcznikach chemii rozszerzonej LO (`pp2026-lo-1/2/3/4-chemia-rozszerzony`, 100% pokrycia wszystkich 162 wymagań działów I–XXII) to obecnie **SZKICE ROBOCZE (`status: szkic`)**, a **nie gotowe lekcje**.
>
> **Żadnej lekcji nie wolno awansować ze `szkic` na `recenzja` / `gotowa` ani usunąć z niej ramki `callout` („Szkic roboczy – przed przeglądem wizualizacji (Opus 5.5)”), dopóki Opus 5.5 nie przejdzie przez wizualizacje, nie zastąpi scen zastępczych i nie zbuduje brakujących scen rozszerzonych.**

## Podsumowanie zakresu

| Podręcznik | Działy podstawy | Liczba lekcji (`szkic`) | Tymczasowo osadzona istniejąca scena | Na razie bez sceny (`steps`) | Status |
|---|---|---|---|---|---|
| `pp2026-lo-1-chemia-rozszerzony` | I, II, III, V (25 wym.) | 12 | 11 | 1 (powtórka) | `w-budowie` (`szkic`) |
| `pp2026-lo-2-chemia-rozszerzony` | IV, VI, VII, VIII, IX (41 wym.) | 16 | 11 | 5 (4 lekcje + powtórka) | `w-budowie` (`szkic`) |
| `pp2026-lo-3-chemia-rozszerzony` | X, XI, XII, XIII, XIV (44 wym.) | 16 | 10 | 6 (5 lekcji + powtórka) | `w-budowie` (`szkic`) |
| `pp2026-lo-4-chemia-rozszerzony` | XV–XXII (52 wym.) | 16 | 9 | 7 (6 lekcji + powtórka) | `w-budowie` (`szkic`) |
| **RAZEM** | **I–XXII (162/162 = 100%)** | **60** | **41** | **19** | **100% `szkic` – czeka na Opus 5.5** |

---

## 1. Priorytet 1 – nowe flagowe sceny rozszerzone do zbudowania przez Opus 5.5 (efekt „aha!”)

W poniższych tematach istniejące sceny z SP lub podstawy LO nie obejmują mechanizmów poziomu rozszerzonego (albo lekcja ma na razie wyłącznie `steps`). To główne zadanie Opus 5.5 przed zdjęciem statusu `szkic`:

### Klasa I LO (`pp2026-lo-1-chemia-rozszerzony`)
1. **`chemia/orbitale-i-klatki-hunda`** → `liczby-kwantowe-orbitale-i-konfiguracje` oraz `konfiguracje-elektronowe-do-z38-i-bloki-spd`
   - **Zastępuje tymczasowo:** `chemia/ewolucja-modeli-atomu` (zbyt ogólna dla liczb kwantowych).
   - **Co pokazuje:** Wybór pierwiastka/jonu od $Z = 1$ do $Z = 38$ (w tym specjalne przełączniki dla promocji $\text{Cr}$ i $\text{Cu}$ oraz jonizacji $\text{Fe} \to \text{Fe}^{2+} \to \text{Fe}^{3+}$ pokazującej najpierw znikanie elektronów $4s$!). Na żywo wypełniają się klatki $1s \dots 5s$ z zaznaczeniem liczb $(n, l, m, m_s)$ wybranego elektronu oraz podglądem kształtu orbitali $s, p_x, p_y, p_z$.
2. **`chemia/hybrydyzacja-i-vsepr-3d`** → `hybrydyzacja-vsepr-i-wiazania-sigma-pi`
   - **Zastępuje tymczasowo:** `chemia/modele-czasteczek` (brak orbitali hybrydowych, wolnych par i kątów VSEPR).
   - **Co pokazuje:** Interaktywny wybór cząsteczki/jonu ($\text{BeCl}_2$, $\text{BF}_3$, $\text{SO}_2$, $\text{CH}_4$, $\text{NH}_3$, $\text{H}_2\text{O}$, $\text{CO}_2$, $\text{C}_2\text{H}_4$, $\text{C}_2\text{H}_2$) z przełącznikiem „pokaż wolne pary i wektory dipoli” oraz „pokaż nakładanie orbitali $\sigma$ i $\pi$” — natychmiast widać zgniatanie kąta $109{,}5^\circ \to 107^\circ \to 104{,}5^\circ$ oraz znoszenie się dipoli w $\text{CO}_2$ vs brak znoszenia w $\text{SO}_2$.
3. **`chemia/gaz-clapeyron-lab`** → `gazy-w-stechiometrii-i-rownanie-clapeyrona`
   - **Zastępuje tymczasowo:** `chemia/bilans-i-masa-reakcji`.
   - **Co pokazuje:** Cylinder z ruchomym tłokiem, manometrem, termometrem i licznikiem moli: suwaki $n$, $T$ (w $\text{K}$ i $^\circ\text{C}$) oraz $V$ lub $p$ na żywo przeliczają $pV = nRT$, objętość molową (z przypięciem warunków normalnych $22{,}4\ \text{dm}^3/\text{mol}$) i gęstość gazu $\rho = \frac{pM}{RT}$.

### Klasa II LO (`pp2026-lo-2-chemia-rozszerzony`)
4. **`chemia/rownowaga-le-chatelier`** → `rownowaga-chemiczna-stala-k-i-regula-przekory` *(obecnie brak sceny)*
   - **Co pokazuje:** Dwie sprzężone panele: (a) układ $\text{N}_2\text{O}_4\text{ (bezbarwny)} \rightleftharpoons 2\,\text{NO}_2\text{ (brunatny)}$ albo synteza $\text{NH}_3$ z suwakami temperatury, ciśnienia (tłok) i dodania substratu/produktu; (b) żywy wykres stężeń $c(t)$ pokazujący pik zaburzenia, powrót do nowej równowagi, stałość $K_c$ przy zmianie $c/p$ i zmianę $K_c$ przy zmianie $T$.
5. **`chemia/ostwald-i-miareczkowanie-ph`** → `dysocjacja-stopien-dysocjacji-i-prawo-ostwalda`, `skala-ph-iloczyn-jonowy-wody-i-odczyn-po-reakcji`
   - **Uzupełnia / rozbudowuje tymczasowo:** `chemia/dysocjacja` i `chemia/skala-ph-i-zobojetnianie`.
   - **Co pokazuje:** Suwak rozcieńczania $c_0$ słabego kwasu ($\text{CH}_3\text{COOH}$, $\text{HCOOH}$, $\text{HF}$) pokazujący jednocześnie wzrost $\alpha$ i spadek $[\text{H}_3\text{O}^+]$ (największy paradoks maturalny!) oraz moduł mieszania kwasu z zasadą wyliczający na żywo nadmiar i wynikowe $\text{pH}$ + barwę wskaźnika.
6. **`chemia/bronsted-i-hydroliza-soli`** → `teoria-bronsteda-lowryego-i-hydroliza-soli`
   - **Zastępuje tymczasowo:** `chemia/dysocjacja-soli`.
   - **Co pokazuje:** Animowany transfer protonu $\text{H}^+$ w sprzężonych parach kwas–zasada oraz wrzucanie kryształków soli ($\text{NaCl}$, $\text{CH}_3\text{COONa}$, $\text{NH}_4\text{Cl}$, $\text{AlCl}_3$, $\text{NaHCO}_3$) do wody ze zbliżeniem cząsteczkowym hydrolizy kationowej/anionowej i odczytem $\text{pH}$.
7. **`chemia/iloczyn-rozpuszczalnosci-ks`** → `iloczyn-rozpuszczalnosci-i-reakcje-stracania`
   - **Rozbudowuje tymczasowo:** `chemia/stracanie-osadow`.
   - **Co pokazuje:** Porównanie iloczynu stężeń $Q_s$ z progiem $K_s$ na skali logarytmicznej (roztwór nienasycony → nasycony → strącanie osadu) oraz przełącznik efektu wspólnego jonu (np. dodanie $\text{NaCl}$ do nasyconego $\text{AgCl}$).
8. **`chemia/amfoterycznosc-hydroksokompleksy`** → `wodorotlenki-amfoterycznosc-i-hydroksokompleksy` *(obecnie brak sceny)*
   - **Co pokazuje:** Trzy probówki ze świeżo strąconym $\text{Al(OH)}_3$ (biały galaretowaty), $\text{Zn(OH)}_2$ i $\text{Cr(OH)}_3$ (szarozielony): suwak dozowania $\text{HCl}$ po lewej i nadmiaru $\text{NaOH}$ po prawej pokazuje roztwarzanie osadu i przebudowę cząsteczkową do $[\text{Al(OH)}_4]^-$ / $[\text{Zn(OH)}_4]^{2-}$ / $[\text{Cr(OH)}_6]^{3-}$, w kontraście do nieamfoterycznego $\text{Cu(OH)}_2$ lub $\text{Fe(OH)}_3$.
9. **`chemia/bilans-redoks-i-potencjaly`** → `stopnie-utlenienia-utleniacz-i-reduktor`, `bilans-elektronowo-jonowy-i-kierunek-reakcji-redoks` *(obecnie brak sceny)*
   - **Co pokazuje:** Interaktywna „oś stopni utlenienia” ($\text{Mn}$, $\text{Cr}$, $\text{S}$, $\text{N}$, $\text{Cl}$: kto może być tylko utleniaczem, kto tylko reduktorem, a kto dysproporcjonuje) + wybór półogniw z szeregu $E^\circ$ wyznaczający automatycznie kierunek samorzutny ($\Delta E^\circ > 0$) i bilans elektronowy.
10. **`chemia/ogniwo-sem-i-klucz`** → `ogniwa-galwaniczne-schemat-i-obliczanie-sem`
    - **Rozbudowuje tymczasowo:** `chemia/ogniwo-volty-i-daniella`.
    - **Co pokazuje:** Dowolny dobór dwóch półogniw (metaliczne, gazowa SHE, redoks $\text{Pt}|\text{Fe}^{3+},\text{Fe}^{2+}$), automatyczny wybór anody `(-)` i katody `(+)`, animowany przepływ elektronów w obwodzie zewnętrznym i migrację kationów/anionów przez klucz elektrolityczny, zmiany masy elektrod oraz obliczenie $\text{SEM}^\circ = E^\circ_{\text{kat}} - E^\circ_{\text{an}}$.

### Klasa III LO (`pp2026-lo-3-chemia-rozszerzony`)
11. **`chemia/mno4-cr2o7-kolory-i-pasywacja`** → `reakcje-metali-z-kwasami-i-redukcja-mno4-cr2o7`
    - **Rozbudowuje tymczasowo:** `chemia/szereg-metali-i-kwas`.
    - **Co pokazuje:** Dwie zakładki: (a) metal ($\text{Cu}, \text{Fe}, \text{Al}, \text{Mg}$) × kwas ($\text{HCl}$, rozc./stęż. $\text{HNO}_3$, zimny/gorący stęż. $\text{H}_2\text{SO}_4$) z wyraźną pasywacją i kolorem wydzielanego gazu ($\text{NO}$ bezbarwny $\to$ brunatny $\text{NO}_2$ na powietrzu!); (b) probówki z fioletowym $\text{MnO}_4^-$ przy $\text{pH} = 1, 7, 13$ (bezbarwny $\text{Mn}^{2+}$, brunatny osad $\text{MnO}_2$, zielony $\text{MnO}_4^{2-}$) oraz pomarańczowy $\text{Cr}_2\text{O}_7^{2-} \to$ zielony $\text{Cr}^{3+}$.
12. **`chemia/cykl-wapienny-i-twardosc-wody`** → `krzemionka-szklo-skaly-wapienne-i-twardosc-wody`, `hydraty-gipsowe-i-nawozy-mineralne` *(obecnie brak sceny)*
    - **Co pokazuje:** Zamknięty cykl skały wapiennej ($\text{CaCO}_3 \to \text{CaO} \to \text{Ca(OH)}_2 \to \text{CaCO}_3$) z podglądem zjawisk krasowych oraz laboratorium zmiękczania wody (gotowanie vs soda vs wymieniacz jonowy dla twardości przemijającej i trwałej).
13. **`chemia/stereoizomeria-chiralnosc-i-fischer`** → `izomeria-geometryczna-i-optyczna-projekcja-fischera` *(obecnie brak sceny)*
    - **Co pokazuje:** Dwie zakładki: (a) blokada obrotu wokół $\text{C=C}$ (*cis* vs *trans*); (b) lustrzane odbicie chiralnego tetraedru $\text{C}^*$ z próbą nałożenia na oryginał (enancjomery nie nakładają się!) i płynną animacją spłaszczania wiązań klinowych/przerywanych do **projekcji Fischera** (w tym przykład kwasu *mezo*-winowego z płaszczyzną symetrii).
14. **`chemia/markownikow-i-kierowanie-benzenu`** → `alkeny-regula-markownikowa-alkiny-i-polimeryzacja`, `benzen-toluen-wplyw-kierujacy-i-odroznianie-weglowodorow`
    - **Rozbudowuje tymczasowo:** `chemia/alkeny-i-alkiny` i `chemia/woda-bromowa`.
    - **Co pokazuje:** (a) Dwie ścieżki ataku $\text{H}^+$ na propen/but-1-en z wykresem energii karbokationu I-rz. vs II-rz. (reguła Markownikowa); (b) pierścień benzenowy z wybranym podstawnikiem ($-\text{OH}, -\text{CH}_3, -\text{NO}_2, -\text{COOH}$) podświetlający mapę gęstości elektronowej w pozycjach *orto/para* vs *meta* oraz przełącznik toluen + $\text{Br}_2$: katalizator $\text{FeBr}_3$ (pierścień) vs światło $h\nu$ (łańcuch boczny).
15. **`chemia/utlenianie-alkoholi-i-fenol`** → `utlenianie-alkoholi-rzedowosc-i-reakcje-z-kmno4`, `fenole-kwasowosc-odroznianie-i-ciagi-przemian` *(obecnie brak sceny)*
    - **Co pokazuje:** Zestaw 4 probówek (etanol, propan-2-ol, 2-metylopropan-2-ol, fenol, glicerol) z możliwością dodania wybranego odczynnika ($\text{Cu(OH)}_2$, $\text{K}_2\text{Cr}_2\text{O}_7/\text{H}^+$, $\text{FeCl}_3$, $\text{NaOH}$, $\text{NaHCO}_3$, woda bromowa) i natychmiastową animacją obserwacji + równania reakcji.

### Klasa IV LO (`pp2026-lo-4-chemia-rozszerzony`)
16. **`chemia/tollens-i-trommer-lab`** → `aldehydy-i-ketony-proby-tollensa-i-trommera` *(obecnie brak sceny)*
    - **Co pokazuje:** Wirtualny statyw z dwiema probówkami (etanal vs propanon, plus przełącznik kwas mrówkowy i glukoza/fruktoza): przełącznik odczynnika (Tollens vs Trommer + łaźnia wodna) generuje na żywo lustro srebrowe albo przejście z niebieskiej zawiesiny $\text{Cu(OH)}_2$ w ceglastoczerwony osad $\text{Cu}_2\text{O}$ i podświetla redukcję $\text{Ag}^+ \to \text{Ag}$ / $\text{Cu}^{2+} \to \text{Cu}^+$ przy jednoczesnym utlenieniu grupy $-\text{CHO} \to -\text{COO}^-$.
17. **`chemia/aminokwas-jon-obojnaczy-i-pi`** → `aminokwasy-szeregu-l-i-jony-obojnacze`, `aminy-alifatyczne-i-aromatyczne-zasadowosc-i-reakcje` *(obecnie brak sceny)*
    - **Co pokazuje:** Suwak $\text{pH} \in [0, 14]$ dla wybranego aminokwasu (glicyna, alanina, kwas asparaginowy, lizyna): na żywo przełączają się formy jonowe (kation $\leftrightarrow$ jon obojnaczy $\leftrightarrow$ anion), wykres udziału procentowego form oraz animacja paska elektroforezy pokazująca ruch w stronę katody `(-)`, zatrzymanie przy $\text{pH} = \text{pI}$ i ruch ku anodzie `(+)`.
18. **`chemia/fischer-do-hawortha-anomery`** → `monosacharydy-fischer-haworth-anomery-i-proby-odrozniania` *(obecnie brak sceny)*
    - **Co pokazuje:** Krokowa, płynna animacja składania łańcucha D-glukozy (i D-fruktozy) z projekcji Fischera do pierścienia Hawortha: atak grupy $-\text{OH}$ przy $\text{C}5$ na węgiel karbonylowy $\text{C}1$, powstawanie anomerycznego węgla i przełącznik $\alpha$-D-glukopiranoza (dół) $\leftrightarrow$ forma łańcuchowa $\leftrightarrow$ $\beta$-D-glukopiranoza (góra) wyjaśniający mutarotację.

---

## 2. Pełna mapa 60 lekcji: stan obecny (szkic) i akcja dla Opus 5.5

Legenda akcji:
- **NOWA SCENA** – lekcja nie ma dziś bloku `scene` (korzysta z `steps`); Opus 5.5 buduje i podpina dedykowaną scenę.
- **ZASTĄP / ROZBUDUJ** – tymczasowo osadzono scenę z SP / podstawy LO; Opus 5.5 zastępuje ją sceną rozszerzoną lub rozbudowuje o tryb rozszerzony.
- **PRZEGLĄD** – istniejąca scena dobrze pasuje do tematu; Opus 5.5 weryfikuje wizualnie parametry, opisy, tryb jasny/ciemny i ewentualnie dopieszcza warstwę rozszerzoną.

| Kl. | ID lekcji (`lessons/<id>.md`) | Obecna tymczasowa scena | Akcja dla Opus 5.5 | Proponowana scena docelowa |
|---|---|---|---|---|
| LO 1 | `liczby-kwantowe-orbitale-i-konfiguracje` | `chemia/ewolucja-modeli-atomu` | ZASTĄP / ROZBUDUJ | `chemia/orbitale-i-klatki-hunda` |
| LO 1 | `konfiguracje-elektronowe-do-z38-i-bloki-spd` | `chemia/uklad-okresowy` | ZASTĄP / ROZBUDUJ | `chemia/orbitale-i-klatki-hunda` + `uklad-okresowy` |
| LO 1 | `izotopy-masa-atomowa-i-przemiany-jadrowe` | `fizyka/rozpad-jadra` | PRZEGLĄD | dopieścić izotopy i wychwyt $K$ |
| LO 1 | `wiazania-chemiczne-elektroujemnosc-i-wzory-lewisa` | `chemia/wiazanie-kowalencyjne-i-dipol` | ZASTĄP / ROZBUDUJ | dodać tryb wiązania koordynacyjnego i wzorów Lewisa |
| LO 1 | `hybrydyzacja-vsepr-i-wiazania-sigma-pi` | `chemia/modele-czasteczek` | ZASTĄP / ROZBUDUJ | `chemia/hybrydyzacja-i-vsepr-3d` |
| LO 1 | `oddzialywania-miedzyczasteczkowe-krysztaly-i-alotropia` | `chemia/wiazania-wodorowe-i-wrzenie` | PRZEGLĄD | ew. dodać drugą scenę `krysztal-jonowy-vs-molekularny` / alotropię C |
| LO 1 | `mol-masa-molowa-i-wzory-empiryczne` | `chemia/stechiometria-waga` | PRZEGLĄD | zweryfikować czytelność na poziomie rozszerzonym |
| LO 1 | `stechiometria-reakcji-niedomiar-nadmiar-i-wydajnosc` | `chemia/synteza-i-wydajnosc` | PRZEGLĄD | zweryfikować wyraźne pokazanie substratu w niedomiarze |
| LO 1 | `gazy-w-stechiometrii-i-rownanie-clapeyrona` | `chemia/bilans-i-masa-reakcji` | ZASTĄP / ROZBUDUJ | `chemia/gaz-clapeyron-lab` |
| LO 1 | `mieszaniny-emulsje-i-rozdzielanie-roztworow` | `chemia/plan-doswiadczenia` | ZASTĄP / ROZBUDUJ | dodać wizualizację efektu Tyndalla, emulsji i chromatografii |
| LO 1 | `stezenie-procentowe-molowe-i-rozpuszczalnosc` | `chemia/roztwor-i-rozpuszczalnosc` | PRZEGLĄD | ew. wzbogacić o wykres krzywej rozpuszczalności z chłodzeniem |
| LO 1 | `powtorka-i-sprawdzian-chemia-rozszerzona-lo1` | *(brak – `steps`)* | PRZEGLĄD | opcjonalnie mini-przegląd lub pozostawić bez sceny (powtórka) |
| LO 2 | `szybkosc-reakcji-czynniki-i-rownanie-kinetyczne` | `chemia/szybkosc-reakcji-zderzenia` | PRZEGLĄD | ew. dodać panel wyznaczania rzędu reakcji z tabeli $v(c)$ |
| LO 2 | `energetyka-reakcji-entalpia-i-energia-aktywacji` | `chemia/egzo-i-endo` | PRZEGLĄD | zweryfikować widoczność $E_a$ z katalizatorem i $\Delta H$ |
| LO 2 | `rownowaga-chemiczna-stala-k-i-regula-przekory` | *(brak – `steps`)* | NOWA SCENA | `chemia/rownowaga-le-chatelier` |
| LO 2 | `dysocjacja-stopien-dysocjacji-i-prawo-ostwalda` | `chemia/dysocjacja` | ZASTĄP / ROZBUDUJ | `chemia/ostwald-i-miareczkowanie-ph` |
| LO 2 | `teoria-bronsteda-lowryego-i-hydroliza-soli` | `chemia/dysocjacja-soli` | ZASTĄP / ROZBUDUJ | `chemia/bronsted-i-hydroliza-soli` |
| LO 2 | `skala-ph-iloczyn-jonowy-wody-i-odczyn-po-reakcji` | `chemia/skala-ph-i-zobojetnianie` | ZASTĄP / ROZBUDUJ | `chemia/ostwald-i-miareczkowanie-ph` |
| LO 2 | `iloczyn-rozpuszczalnosci-i-reakcje-stracania` | `chemia/stracanie-osadow` | ZASTĄP / ROZBUDUJ | `chemia/iloczyn-rozpuszczalnosci-ks` |
| LO 2 | `klasyfikacja-i-nazewnictwo-zwiazkow-nieorganicznych` | `chemia/ukladanka-wartosciowosci` | PRZEGLĄD | zweryfikować pokrycie wodorosoli i hydroksosoli |
| LO 2 | `tlenki-i-wodorki-charakter-chemiczny-i-doswiadczenia` | `chemia/otrzymywanie-wodorotlenkow-i-kwasow` | ZASTĄP / ROZBUDUJ | dodać trend 3. okresu i tlenków Cr/Mn |
| LO 2 | `wodorotlenki-amfoterycznosc-i-hydroksokompleksy` | *(brak – `steps`)* | NOWA SCENA | `chemia/amfoterycznosc-hydroksokompleksy` |
| LO 2 | `kwasy-sole-i-reakcje-wypierania-kwasow` | `chemia/sole-skladanka` | PRZEGLĄD | ew. dodać schemat wypierania słabszych/lotnych kwasów |
| LO 2 | `stopnie-utlenienia-utleniacz-i-reduktor` | *(brak – `steps`)* | NOWA SCENA | `chemia/bilans-redoks-i-potencjaly` (tryb stopni utlenienia) |
| LO 2 | `bilans-elektronowo-jonowy-i-kierunek-reakcji-redoks` | *(brak – `steps`)* | NOWA SCENA | `chemia/bilans-redoks-i-potencjaly` (tryb bilansu i $E^\circ$) |
| LO 2 | `ogniwa-galwaniczne-schemat-i-obliczanie-sem` | `chemia/ogniwo-volty-i-daniella` | ZASTĄP / ROZBUDUJ | `chemia/ogniwo-sem-i-klucz` |
| LO 2 | `korozja-elektrochemiczna-i-zrodla-pradu` | `chemia/rdzewienie-zelaza` | PRZEGLĄD | zweryfikować powłokę Zn vs Sn i akumulator Pb |
| LO 2 | `powtorka-i-sprawdzian-chemia-rozszerzona-lo2` | *(brak – `steps`)* | PRZEGLĄD | lekcja powtórkowa – opcjonalnie podsumowanie wizualne |
| LO 3 | `metale-grup-1-2-glin-pasywacja-i-wiazanie-metaliczne` | `chemia/wiazanie-metaliczne` | PRZEGLĄD | ew. dodać widok pasywacji warstewką $\text{Al}_2\text{O}_3$ |
| LO 3 | `reakcje-metali-z-kwasami-i-redukcja-mno4-cr2o7` | `chemia/szereg-metali-i-kwas` | ZASTĄP / ROZBUDUJ | `chemia/mno4-cr2o7-kolory-i-pasywacja` |
| LO 3 | `niemetale-fluorowce-i-otrzymywanie-gazow` | `chemia/gazy-powietrza-lab` | ZASTĄP / ROZBUDUJ | dodać zbieranie gazów ($\rho_{\text{gaz}}$ vs $\rho_{\text{pow}}$) i szereg fluorowców |
| LO 3 | `krzemionka-szklo-skaly-wapienne-i-twardosc-wody` | *(brak – `steps`)* | NOWA SCENA | `chemia/cykl-wapienny-i-twardosc-wody` |
| LO 3 | `hydraty-gipsowe-i-nawozy-mineralne` | *(brak – `steps`)* | NOWA SCENA | `chemia/cykl-wapienny-i-twardosc-wody` (lub osobna scena wiązania gipsu) |
| LO 3 | `klasyfikacja-nazewnictwo-i-izomeria-konstytucyjna` | `chemia/wzory-i-izomery-wegla` | PRZEGLĄD | zweryfikować nazewnictwo IUPAC i izomerię grup funkcyjnych |
| LO 3 | `izomeria-geometryczna-i-optyczna-projekcja-fischera` | *(brak – `steps`)* | NOWA SCENA | `chemia/stereoizomeria-chiralnosc-i-fischer` |
| LO 3 | `wlasciwosci-fizyczne-i-mechanizmy-reakcji-organicznych` | `chemia/wiazania-wodorowe-i-wrzenie` | PRZEGLĄD | ew. dodać wizualizację rozpadu homo- vs heterolitycznego |
| LO 3 | `alkany-rzedowosc-wegla-i-substytucja-rodnikowa` | `chemia/alkany-i-alkohole` | ZASTĄP / ROZBUDUJ | dodać animację mechanizmu $S_R$ i rzędowości atomów węgla |
| LO 3 | `alkeny-regula-markownikowa-alkiny-i-polimeryzacja` | `chemia/alkeny-i-alkiny` | ZASTĄP / ROZBUDUJ | `chemia/markownikow-i-kierowanie-benzenu` (zakładka $A_E$) |
| LO 3 | `benzen-toluen-wplyw-kierujacy-i-odroznianie-weglowodorow` | `chemia/woda-bromowa` | ZASTĄP / ROZBUDUJ | `chemia/markownikow-i-kierowanie-benzenu` (zakładka areny) |
| LO 3 | `ropa-naftowa-piroliza-wegla-kraking-i-liczba-oktanowa` | `chemia/wieza-destylacyjna-i-spalanie` | PRZEGLĄD | ew. dopisać kraking/reforming i liczbę oktanową |
| LO 3 | `alkohole-mono-i-polihydroksylowe-budowa-i-reakcje` | `chemia/wiazania-wodorowe-i-wrzenie` | ZASTĄP / ROZBUDUJ | `chemia/utlenianie-alkoholi-i-fenol` (próba z $\text{Cu(OH)}_2$) |
| LO 3 | `utlenianie-alkoholi-rzedowosc-i-reakcje-z-kmno4` | *(brak – `steps`)* | NOWA SCENA | `chemia/utlenianie-alkoholi-i-fenol` |
| LO 3 | `fenole-kwasowosc-odroznianie-i-ciagi-przemian` | *(brak – `steps`)* | NOWA SCENA | `chemia/utlenianie-alkoholi-i-fenol` (panel fenol + $\text{FeCl}_3$/$\text{Br}_2$) |
| LO 3 | `powtorka-i-sprawdzian-chemia-rozszerzona-lo3` | *(brak – `steps`)* | PRZEGLĄD | lekcja powtórkowa – opcjonalnie podsumowanie wizualne |
| LO 4 | `aldehydy-i-ketony-proby-tollensa-i-trommera` | *(brak – `steps`)* | NOWA SCENA | `chemia/tollens-i-trommer-lab` |
| LO 4 | `kwasy-karboksylowe-budowa-otrzymywanie-i-moc` | `chemia/wiazania-wodorowe-i-wrzenie` | ZASTĄP / ROZBUDUJ | dodać efekt indukcyjny podstawników ($-\text{Cl}$) i dimery kwasów |
| LO 4 | `reakcje-kwasow-karboksylowych-sole-i-zastosowania` | `chemia/kwasy-tluszczowe-woda-bromowa` | PRZEGLĄD | zweryfikować czytelność z perspektywy LO rozszerzonego |
| LO 4 | `hydroksykwasy-laktony-laktydy-i-poliestry` | *(brak – `steps`)* | NOWA SCENA | wizualizacja selektywnych reakcji kwasu salicylowego i cyklizacji do laktonu/laktydu |
| LO 4 | `estryfikacja-rownowaga-i-hydroliza-estrow` | `chemia/estryfikacja-kwas-i-alkohol` | PRZEGLĄD | zweryfikować znacznik $^{18}\text{O}$ i równowagę $K$ |
| LO 4 | `tluszcze-mydla-surfaktanty-i-proces-mycia` | `chemia/cis-tluszcze-i-micele-mydla` | PRZEGLĄD | zweryfikować mydło w wodzie twardej vs detergent |
| LO 4 | `ciagi-przemian-chemii-organicznej` | *(brak – `steps`)* | NOWA SCENA | interaktywna mapa połączeń klas związków organicznych (retrosynteza) |
| LO 4 | `aminy-alifatyczne-i-aromatyczne-zasadowosc-i-reakcje` | *(brak – `steps`)* | NOWA SCENA | porównanie zasadowości (delokalizacja pary wolnej w anilinie vs aminy alifatyczne) |
| LO 4 | `aminokwasy-szeregu-l-i-jony-obojnacze` | *(brak – `steps`)* | NOWA SCENA | `chemia/aminokwas-jon-obojnaczy-i-pi` |
| LO 4 | `peptydy-wiazanie-peptydowe-hydroliza-i-proba-biuretowa` | `chemia/kondensacja-glicyny` | PRZEGLĄD | ew. dodać podgląd hydrolizy w $\text{H}^+$ vs $\text{OH}^-$ i próby biuretowej |
| LO 4 | `bialka-struktura-wysalanie-denaturacja-i-proba-ksantoproteinowa` | `chemia/bialko-wysalanie-i-denaturacja` | PRZEGLĄD | ew. dodać podgląd 4 rzędów struktury i próby ksantoproteinowej |
| LO 4 | `monosacharydy-fischer-haworth-anomery-i-proby-odrozniania` | *(brak – `steps`)* | NOWA SCENA | `chemia/fischer-do-hawortha-anomery` |
| LO 4 | `disacharydy-i-polisacharydy-wiazanie-glikozydowe-skrobia-celuloza` | `chemia/sacharoza-z-glukozy-i-fruktozy` | PRZEGLĄD | ew. dodać drugą scenę `proba-jodowa-skrobia` i podgląd $\alpha$-1,4 vs $\beta$-1,4 |
| LO 4 | `chemia-wokol-nas-leki-uzywki-fermentacja-i-srodki-czystosci` | `biologia/eksperyment-drozdze` | PRZEGLĄD | zweryfikować przejrzystość dla fermentacji i leków |
| LO 4 | `sorpcja-gleby-zanieczyszczenia-i-zielona-chemia` | `chemia/kwasne-opady-i-ocean` | PRZEGLĄD | ew. dodać schemat 5 rodzajów sorpcji glebowej |
| LO 4 | `powtorka-maturalna-chemia-rozszerzona-lo4` | *(brak – `steps`)* | PRZEGLĄD | lekcja powtórkowa – opcjonalnie podsumowanie wizualne |

---

## 3. Lista kontrolna dla Opus 5.5 przed zdjęciem statusu `szkic`

Dopiero po przejściu przez wszystkie wizualizacje z powyższej tabeli:
1. Podpiąć nowe i zaktualizowane sceny `.scene.tsx` w odpowiadających im lekcjach oraz sprawdzić wizualnie ich działanie w trybie **jasnym i ciemnym** oraz na szerokości mobilnej i desktopowej.
2. W zrecenzowanych lekcjach usunąć tymczasową ramkę `callout` („Szkic roboczy – przed przeglądem wizualizacji (Opus 5.5)”) i zmienić `status: szkic` na `status: recenzja` (lub `gotowa` po decyzji redakcyjnej) zarówno we frontmatterze `.md`, jak i w odpowiadającym `textbook.json`.
3. Zaktualizować `subtitle`, `description`, `status` oraz `CHANGELOG.md` w podręcznikach `pp2026-lo-1/2/3/4-chemia-rozszerzony`, a także zaktualizować wpis w `docs/DO_DECYZJI.md` i opcjonalnie dodać wpis w `apps/web/src/content/updates.ts`.
4. Uruchomić pełną bramkę jakości: `npm run content:validate && npm run typecheck && npm test && npm run build && npm run check:bundle`.
