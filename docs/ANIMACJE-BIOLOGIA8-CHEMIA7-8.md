# Brief dla agenta animacji (Opus / Fable): Biologia kl. VIII oraz Chemia kl. VII i VIII

> **Stan realizacji (2026-11-29): brief zrealizowany.** Sceny mają wszystkie lekcje biologii kl. VIII (32/33) oraz chemii kl. VII (25/28) i VIII (39/42) – bez sceny celowo tylko sprawdziany. Powstała nowa rodzina scen `scenes/chemia/` z pomocnikiem `chemia/svg-wspolne.tsx`. Lista scen – w dziennikach zmian tych podręczników (wersje 0.2.0); część propozycji zrealizowano inaczej, niż tu opisano.

Dokument opisuje rekomendowane sceny interaktywne (` ```scene `) do wstawienia w trzech nowo napisanych podręcznikach (łącznie **103 lekcje** bez wbudowanych scen, gotowych na warstwę wizualną):

- **Biologia kl. VIII SP** (`pp2026-sp-8-biologia`) – 33 lekcje, 5 rozdziałów
- **Chemia kl. VII SP** (`pp2026-sp-7-chemia`) – 28 lekcji, 3 rozdziały
- **Chemia kl. VIII SP** (`pp2026-sp-8-chemia`) – 42 lekcje, 4 rozdziały

Wszystkie lekcje znajdują się na gałęzi `feat/biologia8-chemia7-8`. Żadna z nich nie zawiera jeszcze bloków `scene` – agent animacji może podpinać sceny bez konfliktów i bez przebudowywania treści.

---

## 1. Szybkie zwycięstwa: ponowne użycie istniejących scen (ZERO nowego kodu React!)

W repozytorium istnieje już bogaty zestaw dopracowanych scen z biologii i fizyki, które idealnie pasują do konkretnych lekcji nowych podręczników (ewentualnie z drobnym doborem `controls` i `steps` w YAML):

| Istniejąca scena (`model`) | Podręcznik i lekcja docelowa | Dlaczego pasuje od ręki |
|---|---|---|
| `biologia/dobor-naturalny` | `pp2026-sp-8-biologia` / `ewolucja-i-dobor-naturalny` | Bezpośrednio pokazuje mechanizm doboru naturalnego bez błędnego myślenia o „chceniu” organizmu. |
| `biologia/wzrost-populacji` | `pp2026-sp-8-biologia` / `cechy-populacji-i-prognozy` | Ilustruje liczebność, rozrodczość, śmiertelność i prognozowanie dynamiki populacji. |
| `biologia/porosty-i-miasto` | `pp2026-sp-8-biologia` / `tolerancja-i-gatunki-wskaznikowe` | Skala porostowa jako klasyczny przykład gatunku wskaźnikowego i zakresu tolerancji na SO₂. |
| `biologia/siec-pokarmowa` | `pp2026-sp-8-biologia` / `obieg-materii-i-sieci-troficzne` | Sieć troficzna oraz kaskadowe skutki eliminacji jednego gatunku (`11.p1.1`, `11.p1.3`). |
| `biologia/tempo-zmian-klimatu` | `pp2026-sp-8-biologia` / `dobor-sztuczny-i-wymieranie` oraz `slad-weglowy-i-wodny` | Kontekst klimatyczny wymierania gatunków i odpowiedzialności za emisje. |
| `biologia/lekoopornosc` | `pp2026-sp-8-biologia` / `ewolucja-i-dobor-naturalny` (lub `biotechnologia-i-bioinformatyka`) | Świetny współczesny dowód działania doboru naturalnego obserwowanego na żywo. |
| `fizyka/rozpad-jadra` | `pp2026-sp-7-chemia` / `reakcje-jadrowe-a-chemiczne` | Pokazuje, że w reakcji jądrowej zmienia się samo jądro (kontrast wobec reakcji chemicznej). |
| `fizyka/synteza-jadrowa` | `pp2026-sp-7-chemia` / `reakcje-jadrowe-a-chemiczne` | Przykład reakcji jądrowej zachodzącej w przyrodzie (Słońce). |
| `fizyka/reaktor-jadrowy` | `pp2026-sp-7-chemia` / `reakcje-jadrowe-a-chemiczne` oraz `pp2026-sp-8-chemia` / `przemiany-energii-i-elektroliza` | Zastosowanie reakcji jądrowych i przemiany energii w elektrowni atomowej. |
| `fizyka/efekt-cieplarniany` | `pp2026-sp-8-chemia` / `klimat-katalizatory-i-oze` | Bezpośrednio wiąże emisję CO₂ ze spalania paliw kopalnych ze zmianą klimatu. |
| `fizyka/zrodla-energii` | `pp2026-sp-8-chemia` / `przemiany-energii-i-elektroliza` | Porównanie elektrowni węglowej, jądrowej, wiatrowej i fotowoltaicznej. |
| `fizyka/przyrzady` / `fizyka/menzurka` | `pp2026-sp-7-chemia` / `szklo-i-sprzet-laboratoryjny` oraz `pp2026-sp-8-chemia` / `laboratorium-sporzadzanie-roztworu` | Odczyt objętości z cylindra miarowego (menisk wklęsły) i podstawy pomiaru. |

---

## 2. Priorytet 1 – nowe flagowe sceny (największy efekt dydaktyczny)

### A. Biologia kl. VIII (`apps/web/src/scenes/biologia/`)

1. **`biologia/krzyzowka-mendla`** → `mendel-i-krzyzowki` i `dziedziczenie-plci-i-choroby`
   - **Co pokazuje:** Interaktywna szachownica Punnetta $2 \times 2$ z wyborem genotypów rodziców (`AA`, `Aa`, `aa` – np. kolor kwiatów grochu lub gładkość nasion) oraz przełącznikiem trybu „Dziedziczenie płci (`XX` × `XY`)”.
   - **Interakcja:** Uczeń wybiera allele rodziców, animowane gamety „zjeżdżają” do pól szachownicy, a scena na żywo zlicza stosunek genotypów (np. $1:2:1$) i fenotypów (np. $3:1$ albo $50\% / 50\%$).

2. **`biologia/fotosynteza-i-oddychanie`** → `systematyka-i-fotosynteza`
   - **Co pokazuje:** Przekrój liścia i chloroplastu: suwaki natężenia światła, dostępności $\text{CO}_2$ i wody pokazują tempo wytwarzania glukozy i uwalniania bąbelków tlenu $\text{O}_2$, z bilansem dnia i nocy.

3. **`biologia/klucz-rosliny-i-zwierzeta`** → `laboratorium-nagonasienne-okrytonasienne`, `bezkregowce-rozpoznawanie`, `kregowce-zmienno-i-stalocieplne`
   - **Co pokazuje:** Interaktywny wizualny klucz do rozpoznawania (klikane cechy: liczba par odnóży, części ciała, pokrycie skóry, igły/kwiaty/szyszki, zmienno- vs stałocieplność) podświetlający właściwą grupę na schemacie anatomicznym.

4. **`biologia/blekitno-zielone-miasto`** → `powodzie-blyskawiczne-i-spacer`
   - **Co pokazuje:** Porównanie tej samej ulewy nad placem zabetonowanym i nad osiedlem z ogrodem deszczowym, drzewami, łąką kwietną i niecką retencyjną. Suwak „natężenie deszczu” i przełączniki elementów zielonej infrastruktury pokazują na żywo poziom spływu powierzchniowego, wchłanianie przez glebę i temperaturę powierzchni w upał.

5. **`biologia/slad-weglowy-i-wodny`** → `slad-weglowy-i-wodny`
   - **Co pokazuje:** Interaktywna waga/wykres słupkowy pozwalający wybrać kilka codziennych nawyków (transport, dieta, czas prysznica, zakupy ubrań) i od razu zobaczyć zmianę śladu węglowego ($\text{kg CO}_2\text{e}$) oraz śladu wodnego (w litrach wody ukrytej).

---

### B. Chemia kl. VII (`apps/web/src/scenes/chemia/` – nowa rodzina scen!)

6. **`chemia/budowa-atomu-i-izotopy`** → `budowa-atomu-i-czastki`, `atom-czasteczka-jon`, `izotopy-i-zapis-jadra`
   - **Co pokazuje:** Interaktywny kreator atomu / jonu / izotopu! Trzy suwaki/przyciski `+`/`-`: liczba protonów ($Z$), neutronów ($N$) i elektronów ($e^-$).
   - **Co się aktualizuje na żywo:** Nazwa i symbol pierwiastka z zapisem ${}^{A}_{Z}\text{E}$, ładunek wypadkowy (klasyfikacja: **atom obojętny / kation / anion**), informacja o izotopie (np. węgiel-12 vs węgiel-14) i delikatnie pulsująca chmura elektronowa (nie sztywne orbity planetarne!).

7. **`chemia/uklad-okresowy`** → `uklad-okresowy-mapa-pierwiastkow`, `jak-czytac-uklad-okresowy-cwiczenia`
   - **Co pokazuje:** Czysty, klikalny układ okresowy z podświetlaniem wybranej grupy (1–18), okresu (1–7), podziału na metale/niemetale/gazy szlachetne oraz trybem „wartościowości kluczowych grup” (1→I, 2→II, 13→III, 17→I).

8. **`chemia/krysztal-jonowy-vs-molekularny`** → `modele-czasteczek-i-krysztaly-molekularne`, `krysztal-jonowy-soli`
   - **Co pokazuje:** Dwa obracalne / przesuwane widoki obok siebie: sieć jonowa $\text{NaCl}$ (naprzemienne $\text{Na}^+$ i $\text{Cl}^-$) vs kryształ molekularny lodu ($\text{H}_2\text{O}$).
   - **Zabawny i genialny suwak „Uderzenie młotkiem”:** w krysztale jonowym przesunięcie warstwy o pół komórki ustawia `+` obok `+` i `-` obok `-` → odpychanie elektrostatyczne rozsadza kryształ (stąd kruchość soli!).

9. **`chemia/ukladanka-wartosciowosci`** → `wzory-zwiazkow-jonowych`, `wartosciowosc-pierwiastkow`, `wzory-strukturalne-proste`, `wzory-strukturalne-kwasy-i-wegiel`
   - **Co pokazuje:** Atomy z widocznymi „haczykami / rękami” odpowiadającymi wartościowości (lub ładunkami kationów/anionów). Uczeń dobiera liczbę atomów i łączy wszystkie haczyki tak, żeby żaden nie został wolny – w nagrodę pojawia się poprawny wzór sumaryczny i strukturalny (obsługa prostych cząsteczek, tlenków, kwasów tlenowych i alkanów).

10. **`chemia/piktogramy-i-szklo`** → `bezpieczenstwo-i-piktogramy`, `szklo-i-sprzet-laboratoryjny`
    - **Co pokazuje:** Interaktywny stół laboratoryjny z klikalnymi elementami szkła i sprzętu (pogrupowanymi jak w lekcji) oraz kartami 9 piktogramów GHS z przykładowym produktem z domu lub pracowni.

---

### C. Chemia kl. VIII (`apps/web/src/scenes/chemia/`)

11. **`chemia/roztwor-i-rozpuszczalnosc`** → `model-drobinowy-roztworu`, `rozcienczanie-i-zatezanie`, `rozpuszczalnosc-i-wykresy`
    - **Co pokazuje:** Zlewka z podglądem mikroskopowym drobin wody i substancji rozpuszczonej sprzężona z wykresem krzywych rozpuszczalności ($\text{KNO}_3$, $\text{NaCl}$, $\text{CuSO}_4$).
    - **Suwaki:** temperatura ($0$–$100^\circ\text{C}$), masa dosypanej substancji, masa wody. Punkt porusza się po wykresie, a w zlewce nadmiar ponad krzywą opada na dno jako kryształki osadu (i rozpuszcza się przy podgrzaniu!), przy jednoczesnym wyliczaniu $c_p$.

12. **`chemia/bilans-i-masa-reakcji`** → `bilansowanie-rownan-chemicznych`, `modele-reakcji-chemicznych`, `prawo-zachowania-masy-i-stalosci-skladu`
    - **Co pokazuje:** Dwie szalki wagi z kolorowymi modelami cząsteczek substratów po lewej i produktów po prawej. Zmiana współczynników stechiometrycznych dodaje całe cząsteczki i na bieżąco zlicza atomy każdego pierwiastka oraz przechyla wagę, aż przy poprawnym bilansie waga ustawi się idealnie poziomo! Tryb drugi: kolba z octem i sodą (otwarta vs zamknięta balonikiem) na wadze elektronicznej.

13. **`chemia/szybkosc-reakcji-zderzenia`** → `laboratorium-szybkosc-reakcji`, `cztery-czynniki-szybkosci-reakcji`
    - **Co pokazuje:** Komora z ruchomymi drobinami i stoperem + wykres narastającej objętości gazu. Cztery niezależne przełączniki/suwaki: **temperatura**, **stężenie**, **rozdrobnienie bryłki** (1 duża kostka vs 8 małych vs proszek) oraz **katalizator** (obniżający wizualny próg reakcji).

14. **`chemia/wieza-destylacyjna-i-spalanie`** → `paliwa-kopalne-i-destylacja-ropy`, `spalanie-alkanow`
    - **Co pokazuje:** Kolumna destylacji frakcyjnej ropy naftowej z gradientem temperatury (od $350^\circ\text{C}$ na dole do $<40^\circ\text{C}$ na górze) pokazująca odbiór gazu rafineryjnego, benzyny, nafty i oleju napędowego; druga zakładka: palnik z suwakiem „dopływ tlenu” zmieniający płomień z kopcącego żółtego (sadza $\text{C}$) przez półspalanie ($\text{CO}$) do niebieskiego (spalanie całkowite $\text{CO}_2 + \text{H}_2\text{O}$).

15. **`chemia/skala-ph-i-zobojetnianie`** → `dysocjacja-kwasow-i-zasad`, `laboratorium-skala-ph-i-wskazniki`, `laboratorium-reakcja-zobojetniania`
    - **Co pokazuje:** Zlewka z widokiem mikroskopowym jonów $\text{H}^+$ i $\text{OH}^-$ + pipeta wkraplająca kwas do zasady (lub odwrotnie) + wybór wskaźnika (**papierek uniwersalny / fenoloftaleina / oranż metylowy / czerwona kapusta**). W miarę wkraplania pary $\text{H}^+ + \text{OH}^-$ zamieniają się w cząsteczki $\text{H}_2\text{O}$, wskazówka pH przesuwa się płynnie po skali $0$–$14$, a roztwór spektakularnie zmienia barwę dokładnie w punkcie zobojętnienia ($\text{pH} = 7$)!

---

## 3. Priorytet 2 – sceny dopełniające (druga kolejność)

- `biologia/komorki-macierzyste-rozwoj` → `komorki-macierzyste-w-medycynie` (różnicowanie komórki macierzystej w neuron, kardiomiocyt, komórkę trzustki i krwinkę).
- `biologia/biomimetyka-galeria` → `mikroorganizmy-recykling-i-biomimetyka` (interaktywne porównanie: łopian→rzep, zimorodek→pociąg Shinkansen, liść lotosu→powłoka hydrofobowa, skóra rekina→powłoka aerodynamiczna).
- `chemia/elektroliza-i-wodor` → `laboratorium-wodor`, `wodor-nosnik-energii-przyszlosci` (aparat Hoffmana pokazujący stosunek objętości $2:1$ wodoru do tlenu oraz cykl: OZE → elektrolizer → magazyn $\text{H}_2$ → ogniwo paliwowe → prąd + woda).
- `chemia/denaturacja-bialka` → `toksycznosc-metanolu-i-etanolu` (zwinięty łańcuch białka w wodzie vs nieodwracalnie rozprostowany i splątany po dodaniu etanolu).
- `chemia/katalizator-samochodowy` → `klimat-katalizatory-i-oze` (przelot spalin $\text{CO}, \text{NO}_x$ przez strukturę plastra miodu z platyną/rodem i przemiana w $\text{CO}_2, \text{N}_2, \text{H}_2\text{O}$).

---

## 4. Kolejność prac rekomendowana dla agenta animacji

1. **Tura 1 (najszybszy efekt):** Podpiąć 12 istniejących scen z tabeli w sekcji 1 do nowych lekcji (0 linii nowego kodu TSX, od razu kilkanaście ożywionych lekcji w Biologii VIII, Chemii VII i Chemii VIII).
2. **Tura 2 (rdzeń chemii – nowa rodzina `chemia/`):** Zbudować 5 kluczowych scen Chemii VII i VIII: `budowa-atomu-i-izotopy`, `uklad-okresowy`, `roztwor-i-rozpuszczalnosc`, `bilans-i-masa-reakcji`, `skala-ph-i-zobojetnianie`.
3. **Tura 3 (rdzeń Biologii VIII + reszta Priorytetu 1):** Zbudować `krzyzowka-mendla`, `fotosynteza-i-oddychanie`, `blekitno-zielone-miasto`, `krysztal-jonowy-vs-molekularny`, `ukladanka-wartosciowosci`, `szybkosc-reakcji-zderzenia`, `wieza-destylacyjna-i-spalanie`.
4. **Tura 4 (Priorytet 2):** Sceny dopełniające dla projektów, laboratoriów i biologii jutra.
