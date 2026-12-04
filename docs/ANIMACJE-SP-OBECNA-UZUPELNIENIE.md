# Brief dla agenta animacji: uzupełnienie obecnej SP (Fizyka kl. VII, Chemia kl. VIII, Biologia kl. VI)

Data: 2026-12-04.

Dokument obejmuje **30 nowo napisanych lekcji**, które domknęły wszystkie cztery przedmioty ścisłe obecnej podstawy szkoły podstawowej (kl. IV–VIII) do **100% pokrycia wymagań**:

- **Fizyka kl. VII (`pp2025-sp-7-fizyka`)** – rozdział „Zjawiska cieplne” (8 lekcji: 6 tematycznych + powtórka i sprawdzian),
- **Chemia kl. VIII (`pp2025-sp-8-chemia`)** – rozdział „Substancje chemiczne o znaczeniu biologicznym” (7 lekcji: 5 tematycznych + powtórka i sprawdzian),
- **Biologia kl. VI (`pp2025-sp-6-biologia`)** – przegląd bezkręgowców i kręgowców (15 lekcji: 11 tematycznych + 2 powtórki i 2 sprawdziany).

---

## 1. Już osadzone istniejące sceny (6 lekcji gotowych od razu!)

W sześciu nowych lekcjach podpięto istniejące, idealnie dopasowane sceny interaktywne z repozytorium:

| Scena (`model`) | Podręcznik / lekcja | Zastosowany tryb |
|---|---|---|
| `fizyka/temperatura-i-energia-wewnetrzna` | `pp2025-sp-7-fizyka` / `temperatura-i-skale-temperatur` | `tryb: skale` (Celsjusz ↔ Kelwin, zero bezwzględne, $\Delta T = \Delta t$) |
| `fizyka/temperatura-i-energia-wewnetrzna` | `pp2025-sp-7-fizyka` / `energia-wewnetrzna-praca-i-cieplo` | `tryb: kubek-jezioro` (temperatura vs energia wewnętrzna) |
| `fizyka/temperatura-i-energia-wewnetrzna` | `pp2025-sp-7-fizyka` / `przewodnictwo-cieplne-i-izolacja` | `tryb: plytka-dywanik` (strumień ciepła i przewodnictwo vs izolacja) |
| `fizyka/krzywa-grzania` | `pp2025-sp-7-fizyka` / `topnienie-i-krzepniecie` | Jakościowy wykres temperatury i wiązań (bez wzorów LO!) |
| `chemia/cis-tluszcze-i-micele-mydla` | `pp2025-sp-8-chemia` / `tluszcze-estry-glicerolu` | `widok: upakowanie, przyklad: tluszcz` (proste vs zgięte łańcuchy) |
| `biologia/gatunki-inwazyjne` | `pp2025-sp-6-biologia` / `czlowiek-a-roznorodnosc-kregowcow` | `widok: sukcesja` (ochrona czynna otwartej łąki dla ptaków łąkowych) |

Sprawdziany (`sprawdzian-*`, 4 lekcje) celowo pozostają bez scen interaktywnych. Poniżej opisano rekomendowane nowe sceny dla pozostałych lekcji tematycznych i laboratoriów (16 lekcji).

---

## 2. Fizyka SP kl. VII (`apps/web/src/scenes/fizyka/`)

1. **`fizyka/konwekcja-prady`** → `konwekcja-w-cieczach-i-gazach`
   - **Dwa widoki (`tryb: pokoj | zlewka`):**
     - `zlewka`: podgrzewana od dołu kolba/zlewka z fioletową smugą nadmanganianu potasu (suwak `palnik: 0–100%`, przełącznik `gestosc` pokazujący lżejsze, rozrzedzone paczki ciepłej wody unoszone przez siłę wyporu i opadające chłodne).
     - `pokoj`: przekrój pokoju z oknem – przełącznik położenia źródła (`grzejnik-dol` vs `grzejnik-gora`, `klimatyzator-gora` vs `klimatyzator-dol`), strzałki obiegu konwekcyjnego i mapa temperatury powietrza w pokoju.
2. **`fizyka/parowanie-wrzenie-sublimacja`** → `parowanie-wrzenie-skraplanie-sublimacja`
   - **Widok:** naczynie z cząsteczkami cieczy i szybki suwak temperatury ($20\ ^\circ\text{C} \to 100\ ^\circ\text{C}$) + przełącznik `wiatr` (parowanie z powierzchni najszybszych cząsteczek i spadek średniej energii reszty!) oraz przejście w `wrzenie` (pęcherzyki pary powstające w całej objętości przy stałych $100\ ^\circ\text{C}$) + zimna pokrywka nad parą pokazująca skraplanie. Drugi tryb: mapa 6 przemian stanów skupienia z podświetlaniem kierunku poboru/oddawania ciepła.

---

## 3. Chemia SP kl. VIII (`apps/web/src/scenes/chemia/`)

1. **`chemia/kwasy-tluszczowe-woda-bromowa`** → `wyzsze-kwasy-karboksylowe-tluszczowe`
   - **Widok:** dwie probówki obok siebie (kwas stearynowy / palmitynowy vs kwas oleinowy) + zakraplacz z wodą bromową i lupa cząsteczkowa pokazująca długi łańcuch nasycony bez reakcji oraz wiązanie podwójne $\text{C}=\text{C}$ w kwasie oleinowym otwierające się i wiążące atomy bromu (z natychmiastowym odbarwieniem roztworu).
2. **`chemia/kondensacja-glicyny`** → `aminokwasy-i-bialka`
   - **Widok:** dwie cząsteczki glicyny ustawione naprzeciw siebie (`etap: 0..3`): podświetlenie grupy $-\text{OH}$ z grupy karboksylowej pierwszej glicyny i $-\text{H}$ z grupy aminowej drugiej → odłączenie cząsteczki $\text{H}_2\text{O}$ → zatrzaśnięcie wiązania peptydowego $-\text{CO}-\text{NH}-$ → opcja wydłużenia do polipeptydu i zwinięcia w kształt białka.
3. **`chemia/cukry-i-proba-jodowa`** → `cukry-proste-i-dwucukry` oraz `wielocukry-skrobia-celuloza-i-proba-jodowa`
   - **Tryb `cukry` (dla lekcji o glukozie, fruktozie i sacharozie):** złączenie pierścienia glukozy i fruktozy z wydzieleniem $\text{H}_2\text{O}$ w cząsteczkę sacharozy (żywy licznik atomów $\text{C}$, $\text{H}$, $\text{O}$ tłumaczący skąd bierze się $\text{C}_{12}\text{H}_{22}\text{O}_{11}$!).
   - **Tryb `proba-jodowa` (dla laboratorium o skrobi i celulozie):** wybór próbki (`ziemniak`, `chleb`, `jablko`, `cukier`, `bialko`, `papier/celuloza`), kropla płynu Lugola ($\text{I}_2$ w $\text{KI}$) i lupa molekularna: spiralna helisa skrobi chwytająca cząsteczki jodu (barwa granatowoczarna) kontra proste, sztywne włókna celulozy bez barwy granatowej.

---

## 4. Biologia SP kl. VI (`apps/web/src/scenes/biologia/`)

Zestaw lekkich, klikalnych tablic anatomiczno-adaptacyjnych SVG (wspólny styl z `biologia/klucz-zwierzat.scene.tsx`):

1. **`biologia/plazince-nicienie-pierscienice`** (tryby `plazince-nicienie` i `pierscienice`) → `plazince-i-nicienie`, `pierscienice-skaposzczety-i-pijawki`
   - Porównanie przekroju poprzecznego (płaski wypławek bez jamy vs obła glista z oskórkiem vs segmentowana dżdżownica ze szczecinkami) oraz ruch dżdżownicy w glebie (skurcz/rozkurcz segmentów i zakotwiczanie szczecinek) obok budowy pijawki z dwiema przyssawkami.
2. **`biologia/stawonogi-budowa`** (tryby `skorupiak-pajeczak` i `owad`) → `stawonogi-skorupiaki-i-pajeczaki`, `stawonogi-owady-mistrzowie-przystosowan`
   - Klikalne plany ciała (głowotułów + odwłok u raka i pająka vs głowa + tułów + odwłok u owada) z interaktywnym licznikiem odnóży i czułków oraz przełącznikiem aparatów gębowych owadów (gryzący, ssący, kłująco-ssący, liżący) i tchawek doprowadzających tlen bezpośrednio do mięśni.
3. **`biologia/mieczaki-trzy-gromady`** → `mieczaki-slimaki-malze-glowonogi`
   - Przełącznik `slimak | malz | osmiornica` kolorujący te same 4 wspólne elementy budowy (głowa/jej brak, worek trzewiowy, noga/ramiona+lejek, płaszcz/muszla) w trzech zupełnie różnych kształtach – z animacją filtracji przez syfony u małża i odrzutu z lejka u ośmiornicy.
4. **`biologia/ryba-i-plaz`** (tryby `ryba` i `plaz-przeobrazenie`) → `ryby-kostnoszkieletowe`, `plazy-zycie-na-granicy-dwoch-swiatow`
   - `ryba`: klikalne przystosowania (płetwy parzyste vs nieparzyste, linia boczna, pęcherz pławny ze suwakiem głębokości, zbliżenie na listki skrzelowe w wodzie vs sklejone na powietrzu!).
   - `plaz-przeobrazenie`: suwak czasu rozwoju od skrzeku przez kijankę ze skrzelami do dorosłej żaby z płucami i oddychaniem przez wilgotną skórę.
5. **`biologia/gad-ptak-ssak`** (tryby `gad`, `ptak`, `ssak`) → `gady-podboj-ladu`, `ptaki-mistrzowie-przestworzy`, `ssaki-lozyskowe`
   - `gad`: 4 lądowe „tarcze” (suche łuski, gąbczaste płuca, zapłodnienie wewnętrzne, jajo z owodnią i skorupką).
   - `ptak`: przełącznik dziobów i nóg + przekrój kości pneumatycznej, grzebienia na mostku, lotek/puchu i worków powietrznych.
   - `ssak`: różnorodność kończyn (wilk, kret, nietoperz, delfin) + przekrój skóry (włosy, gruczoły potowe i mlekowe) oraz schemat odżywiania płodu przez łożysko i pępowinę.

---

## 5. Wykonanie (4 grudnia 2026)

Sceny są gotowe i osadzone: 30 nowych scen SVG, 59 osadzeń w 26 lekcjach (sprawdziany bez scen). Sceny wielotrybowe
z tego briefu zostały rozbite na osobne pliki – jedna scena pokazuje jedną rzecz. Nazwy, które faktycznie powstały:

| Lekcja | Sceny (`model`) |
|---|---|
| `temperatura-i-skale-temperatur` | `fizyka/rownowaga-termiczna` (nowa), `fizyka/temperatura-i-energia-wewnetrzna` |
| `energia-wewnetrzna-praca-i-cieplo` | `fizyka/temperatura-i-energia-wewnetrzna` (`jakosciowo: true`), `fizyka/praca-i-cieplo` (nowa) |
| `przewodnictwo-cieplne-i-izolacja` | `fizyka/temperatura-i-energia-wewnetrzna`, `fizyka/rownowaga-termiczna` |
| `konwekcja-w-cieczach-i-gazach` | `fizyka/konwekcja-prady` (nowa), `fizyka/konwekcja-w-pokoju` (nowa), `fizyka/sily-miedzyczasteczkowe` |
| `topnienie-i-krzepniecie` | `fizyka/krzywa-grzania` (`jakosciowo: true`) |
| `parowanie-wrzenie-skraplanie-sublimacja` | `fizyka/parowanie-wrzenie-sublimacja` (nowa, dwa osadzenia), `fizyka/przemiany-stanow-skupienia` (nowa) |
| `powtorka-zjawiska-cieplne` | `fizyka/rownowaga-termiczna`, `fizyka/przemiany-stanow-skupienia` |
| `wyzsze-kwasy-karboksylowe-tluszczowe` | `chemia/kwasy-tluszczowe-woda-bromowa` (nowa) |
| `tluszcze-estry-glicerolu` | `chemia/tluszcz-z-glicerolu-i-kwasow` (nowa), `chemia/cis-tluszcze-i-micele-mydla` (`etykiety: sp`) |
| `aminokwasy-i-bialka` | `chemia/kondensacja-glicyny` (nowa), `chemia/bialko-wysalanie-i-denaturacja` (nowa) |
| `cukry-proste-i-dwucukry` | `chemia/sacharoza-z-glukozy-i-fruktozy` (nowa) |
| `wielocukry-skrobia-celuloza-i-proba-jodowa` | `chemia/proba-jodowa-skrobia` (nowa) |
| `powtorka-substancje-biologiczne` | `chemia/kwasy-tluszczowe-woda-bromowa`, `chemia/bialko-wysalanie-i-denaturacja` |
| `plazince-i-nicienie` | `biologia/plazince-i-nicienie-budowa` (nowa, dwa osadzenia), `biologia/tlen-a-grubosc-ciala` (nowa) |
| `pierscienice-skaposzczety-i-pijawki` | `biologia/pierscienice-budowa-i-ruch` (nowa, dwa osadzenia), `biologia/tlen-a-grubosc-ciala` |
| `stawonogi-skorupiaki-i-pajeczaki` | `biologia/stawonogi-plan-budowy` (nowa, dwa osadzenia) |
| `stawonogi-owady-mistrzowie-przystosowan` | `biologia/stawonogi-plan-budowy`, `biologia/owad-tchawki`, `biologia/owad-przystosowania`, `biologia/owad-przeobrazenie` (trzy nowe) |
| `mieczaki-slimaki-malze-glowonogi` | `biologia/mieczaki-trzy-gromady` (nowa, trzy osadzenia) |
| `powtorka-bezkregowce` | `biologia/stawonogi-plan-budowy` |
| `ryby-kostnoszkieletowe` | `biologia/ryba-skrzela`, `biologia/ryba-przystosowania` (dwa osadzenia), `biologia/ryba-rozwoj` (trzy nowe) |
| `plazy-zycie-na-granicy-dwoch-swiatow` | `biologia/plaz-skora`, `biologia/plaz-przeobrazenie` (dwie nowe) |
| `gady-podboj-ladu` | `biologia/gad-przystosowania-do-ladu` (nowa) |
| `ptaki-mistrzowie-przestworzy` | `biologia/ptak-dzioby-i-nogi` (nowa), `biologia/ptak-przystosowania-do-lotu` (nowa, cztery osadzenia) |
| `ssaki-lozyskowe` | `biologia/ssak-cechy-i-konczyny` (nowa, dwa osadzenia), `biologia/ciaza-i-lozysko` |
| `czlowiek-a-roznorodnosc-kregowcow` | `biologia/plaz-przejscie-dla-zwierzat` (nowa), `biologia/gatunki-inwazyjne` |
| `powtorka-kregowce` | `biologia/klucz-zwierzat`, `biologia/zmienno-stalocieplne` |

Sceny `fizyka/krzywa-grzania`, `fizyka/temperatura-i-energia-wewnetrzna` i `chemia/cis-tluszcze-i-micele-mydla` powstały
dla liceum. Dostały opcjonalne parametry (`jakosciowo`, `etykiety`), które w lekcjach szkoły podstawowej chowają
wzory, wielkości i terminy spoza klasy; bez tych parametrów działają jak dotąd.

Co zostało do rundy testów na końcu: tryb „Odkrywaj”, ograniczenie ruchu i ciemny motyw portalu w nowych scenach;
napisy w scenach na telefonie mają ok. 11–12 px (cel to 13 px); wątki bez obrazu – przewodzenie ciepła w łyżeczce
(drgania cząsteczek, elektrony swobodne), przepławki i przejścia nad drogą dla dużych zwierząt.
