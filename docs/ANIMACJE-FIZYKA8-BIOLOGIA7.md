# Brief dla agenta od animacji (Opus / Fable) – Fizyka kl. VIII SP oraz Biologia kl. VII SP (PP 2026)

> **Stan realizacji (2026-11-29): brief zrealizowany.** Sceny mają wszystkie 40 lekcji fizyki kl. VIII
> i 56 z 62 jednostek biologii kl. VII (bez sceny celowo tylko sprawdziany). Powstały 44 nowe sceny SVG
> (fizyka 17, biologia 27, bez three.js), a gotowe sceny z innych podręczników dostały nowe przewodniki.
> Pełna lista – w dziennikach zmian `content/textbooks/pp2026-sp-8-fizyka/CHANGELOG.md` i
> `content/textbooks/pp2026-sp-7-biologia/CHANGELOG.md` (wersje 0.3.0). Część propozycji z tego briefu
> zrealizowano inaczej, niż tu opisano (np. jedna scena `mikroskop-tkanek` zamiast osobnych scen tkanek).

Wszystkie **91 nowych lekcji** domykających dwa ostatnie nieukończone podręczniki do **100%** (dzięki czemu wszystkie 8 podręczników w repozytorium ma pełne pokrycie treści – łącznie **348/348 lekcji**) są napisane z kompletnym tekstem, intuicyjnymi wyjaśnieniami i widżetami (`steps`, `callout`, `quiz`, `reveal`, `match`, `order`, `flashcards`, `numberline`, `timeline`):

- **Fizyka kl. VIII SP (`pp2026-sp-8-fizyka`)**: +37 lekcji → **40/40 (100%)**
- **Biologia kl. VII SP (`pp2026-sp-7-biologia`)**: +54 lekcje → **62/62 (100%)**

Celowo nie umieszczono w nowych lekcjach bloków `scene`, żeby można było bezpiecznie dopinać zarówno już gotowe sceny (szybki re-use), jak i zupełnie nowe sceny 3D/SVG.

---

## Szybkie wygrane – gotowe sceny z repozytorium do niemal natychmiastowego wpięcia (re-use)

W `apps/web/src/scenes/` działa już ponad tuzin scen idealnie pasujących do nowo dopisanych lekcji (wystarczy osadzić je z parametrami dopasowanymi do poziomu klasy VII–VIII SP):

### Fizyka kl. VIII SP
1. `fizyka/kolejka-energii` → `t-3-9`, `t-3-10`, `t-3-p1-6` (formy energii, zasada zachowania, rozpraszanie przez tarcie, $E_k$ i $E_p$).
2. `fizyka/praca-i-moc` → `t-3-8`, `t-3-p1-7` (praca mechaniczna $W = F \cdot s$ i moc $P = W/t$).
3. `fizyka/spadanie` → `t-3-p1-2` (spadek swobodny w próżni i w powietrzu jako ruch jednostajnie przyspieszony).
4. `fizyka/laboratorium-obwodow` → `t-4-2`, `t-4-3` (obwody szeregowe/równoległe, amperomierz i woltomierz).
5. `fizyka/rozdzielnica-domowa` oraz `fizyka/rachunek-za-prad` → `t-4-4`, `t-p1-2-f`, `t-p1-2-b` (L/N/PE, RCD, przeciążenie, audyt i oszczędzanie prądu).
6. `fizyka/efekt-cieplarniany` → `t-5-4` (bilans energetyczny planety i równowaga radiacyjna).
7. `fizyka/widmo` → `t-5-1` (poznawanie Kosmosu w różnych pasmach fal elektromagnetycznych).

### Biologia kl. VII SP
8. `biologia/luk-odruchowy` → `odruchy` (szybka ścieżka rdzeniowa cofająca dłoń przed świadomym sygnałem bólu w mózgu).
9. `biologia/transport-we-krwi` → `serce-i-naczynia`, `droga-tlenu` (współpraca płuc, podwójnej pompy serca i krwi).
10. `biologia/cykl-menstruacyjny` → `cykl-miesiaczkowy` (cztery fazy cyklu, hormony i zmienna długość cyklu).
11. `biologia/ciaza-i-lozysko` → `zaplodnienie-i-ciaza` (rozwój płodu i selektywna bariera łożyskowa).
12. `biologia/odpornosc-populacyjna`, `biologia/odpowiedz-immunologiczna` oraz `biologia/bakteria-a-wirus` → `epidemie-i-szczepienia`, `drogi-zakazenia`.
13. `biologia/synapsa` → `tkanka-nerwowa`, `substancje-psychoaktywne`.
14. `biologia/sprzezenie-zwrotne` → `hormony` (regulacja hormonalna).

---

## Priorytet 1 – Nowe flagowe modele o najwyższym zysku zrozumienia

### Fizyka kl. VIII SP (`pp2026-sp-8-fizyka`)

1. **Wózek na torze: siła wypadkowa, równowaga w ruchu i II zasada dynamiki** (`t-3-2`, `t-3-5`, `t-3-7`)
   - Suwaki siły ciągu w prawo $F_1$ (`0–40 N`), siły oporu/tarcia w lewo $F_2$ (`0–40 N`), masy $m$ (`1–10 kg`) oraz przełącznik „Rozpędź wcześniej wózek” i żywy wykres $v(t)$.
   - Wizualnie obala mit, że równowaga sił ($F_1 = F_2$) oznacza bezruch – rozpędzony wózek jedzie dalej ze stałą prędkością! A przy $F_w \neq 0$ pokazuje wprost $a = F_w / m$.
2. **Interaktywny siłomierz w podróży kosmicznej (masa vs ciężar)** (`t-3-3`, `t-3-4`)
   - Wybór odważnika (`0,1–1 kg`), wybór planety (`Ziemia`, `Księżyc`, `Mars`, `Jowisz`), waga szalkowa obok siłomierza (masa ani drgnie, wskazanie siłomierza w niutonach zmienia się dramatycznie!) + suwak wysokości oka (błąd paralaksy) i tryb przeciążenia sprężyny.
3. **Laboratorium prawa Archimedesa i statku** (`t-3-p1-1`)
   - Naczynie przelewowe z klockiem zawieszonym na siłomierzu oraz zlewka na wadze zbierająca wypartą ciecz (ubytek wskazania siłomierza = ciężar wypartej wody!).
   - Przełącznik gęstości materiału (`korek / lód / żelazo / pusty kadłub statku / zbiorniki balastowe okrętu podwodnego`) i gęstości cieczy (`woda słodka / Morze Martwe`) z wektorami $F_g$ i $F_w$.
4. **Zasada dźwigni i złota zasada mechaniki** (`t-3-p1-8`)
   - Belka na ruchomej osi z odważnikami (plus tryby: huśtawka, łom, taczka, przedramię z bicepsem), suwaki $F_1, F_2, r_1, r_2$ oraz animacja podnoszenia pokazująca, że mniejsza siła pokonuje proporcjonalnie dłuższą drogę ($W_1 = W_2$).
5. **Laboratorium charakterystyk I(U): opornik, żarówka wolframowa i dioda LED** (`t-4-p1-1`)
   - Wybór elementu (`opornik 20 Ω / żarówka / LED czerwona / LED niebieska`), przełącznik polaryzacji (`przewodzenie / zaporowo`) i suwak napięcia (`0–6 V`) z rysowanym na żywo wykresem $I(U)$.
   - Okienko powiększenia dla żarówki pokazuje rosnące drgania gorących jonów wolframu hamujących elektrony (nieliniowość!), a dla diody – napięcie progowe i spalenie przy braku opornika ograniczającego.
6. **Działo Newtona na orbicie i stan nieważkości w ISS** (`t-5-p1-1`, `t-5-p1-2`)
   - Ziemia 3D z górą i działem ponad atmosferą, suwak prędkości początkowej (`2–12 km/s` ze znacznikami $7{,}9\ \text{km/s}$ i $11{,}2\ \text{km/s}$) oraz przełącznik „Wyłącz grawitację w locie” (kula ucieka po stycznej!).
   - Tryb ISS obok: wektor grawitacji wciąż ~89% ziemskiej, a w kabinie jabłko unosi się obok wagi pokazującej `0 N` – z porównaniem ze spadającą windą.
7. **Metoda tranzytu egzoplanety z krzywą blasku na żywo** (`t-5-3`)
   - Podzielony widok: gwiazda 3D z obiegającą egzoplanetą oraz rysowana w czasie rzeczywistym krzywa blasku.
   - Suwaki: rozmiar planety (głębokość dołka), okres obiegu (odstęp między dołkami) oraz nachylenie orbity (pokazujące, dlaczego tylko część układów daje widoczny tranzyt!).

### Biologia kl. VII SP (`pp2026-sp-7-biologia`)

8. **Wirtualny mikroskop siedmiu tkanek człowieka** (`tkanka-nablonkowa`, `tkanki-miesniowe`, `kosc-chrzastka-tluszcz`, `krew`, `tkanka-nerwowa`, `tkanki-pod-mikroskopem`)
   - Pole widzenia z przełącznikiem preparatu (7 tkanek + 3 typy mięśni), obiektywami `4× / 10× / 40×`, ostrością, podpisami cech diagnostycznych (osteony, wstawki, brak jądra erytrocytów, rzęski) oraz przełącznikiem koloru barwnika (uczy rozpoznawać kształt i układ komórek, a nie kolor!).
9. **Interaktywna mapa 3D trzynastu narządów człowieka (przód / tył + warstwy)** (`narzady-czlowieka`, `organizm-jako-calosc`)
   - Przezroczystość przedniej warstwy odsłaniająca głęboko ukrytą trzustkę oraz nerki położone wysoko z tyłu pod żebrami, wyraźne oznaczenie stron prawa/lewa ciała oraz suwak wysiłku synchronizujący pracę układów.
10. **Oko: akomodacja soczewki, źrenica i korekcja wad wzroku** (`oko`)
    - Przekrój gałki ocznej z suwakiem odległości przedmiotu (soczewka spłaszcza się lub uwypukla, rysując odwrócony obraz na siatkówce), suwakiem jasności (źrenica + czopki/pręciki) oraz przełącznikiem wad (`zdrowe / krótkowzroczność / dalekowzroczność / astygmatyzm`) z zakładaniem okularów korekcyjnych.
11. **Ucho: droga dźwięku przez kosteczki i ślimak + błędnik** (`ucho`)
    - Przekrój ucha z suwakami częstotliwości i głośności (`30–115 dB`): drgająca błona bębenkowa, młoteczek–kowadełko–strzemiączko, pobudzenie odpowiedniego odcinka ślimaka oraz wizualne ostrzeżenie przy głośności uszkadzającej komórki rzęsate; tryb dodatkowy: kanały półkoliste błędnika (równowaga).
12. **Przekrój 3D skóry „Termostat w akcji” i ochrona przed UV** (`homeostaza-i-skora`, `temperatura-i-woda`, `profilaktyka`)
    - Suwak temperatury otoczenia (`−15 °C → +38 °C`): zwężanie/rozszerzanie naczyń skóry właściwej, gęsia skórka, wydzielanie i parowanie potu; osobny tryb promieniowania UV z wyborem filtra `SPF` pokazujący ochronę DNA w jądrach naskórka przez melaninę i krem z filtrem.
13. **Wirtualny nefron – filtracja i wchłanianie zwrotne** (`nerki-i-wydalanie`)
    - Animacja 4 typów cząsteczek (duże krwinki/białka, glukoza, mocznik, woda/sole) z przełącznikiem nawodnienia (`odwodnienie / norma / dużo wody`) – widać, że 100% glukozy wraca do krwi, a nerka reguluje ilość i barwę moczu.
14. **Pętla insulina–glukagon, wątroba i cukrzyca typu 2** (`insulina-i-glukagon`)
    - Obieg krwi między jelitem, trzustką, wątrobą (magazyn glikogenu) i mięśniami z wykresem glukozy (`70–99 mg/dl`), przyciskami zdarzeń (`Posiłek / Głód / Trening`) oraz trybem `Zdrowa osoba / Insulinooporność`.
15. **Mechanika oddechu, podwójna pompa serca i „nożyczki enzymatyczne”** (`uklad-oddechowy`, `serce-i-naczynia`, `droga-pokarmu`, `trawienie-i-wchlanianie`)
    - Przepona i barometr w klatce piersiowej + wymiana $\text{O}_2/\text{CO}_2$ w pęcherzyku; przekrój serca z zastawkami i przełącznikiem „prawdziwe kolory krwi (jasno- i ciemnoczerwona) vs podręcznikowe”; podróż kęsa z rozbijaniem tłuszczu przez żółć i mikroskopem kosmka jelitowego.

---

## Priorytet 2 – Bardzo wartościowe uzupełnienia

### Fizyka kl. VIII SP
- **Ciśnienie: narty vs buty + szklanka z kartką i słomka** (`t-3-p1-3`, `t-3-p1-4`, `t-3-p1-5`): porównanie nacisku i pola powierzchni, prasa hydrauliczna oraz animacja strzałek ciśnienia atmosferycznego wpychających napój do słomki.
- **Rozszerzający się balon z galaktykami** (`t-5-p1-3`): suwak czasu rozciągający przestrzeń i przełącznik obserwatora (z każdej galaktyki widać dokładnie takie samo oddalanie pozostałych!).
- **Interaktywny multimetr i próbnik napięcia** (`t-4-3`, `t-4-p1-2`): wybór zakresów, wykrywanie `OL`, symulacja zwarcia amperomierza oraz wnętrze próbnika z megaomowym opornikiem.
- **Obrotowa kopuła nocnego nieba i zanieczyszczenie światłem** (`t-p1-2-d`): znajdowanie Gwiazdy Polarnej, sezonowe gwiazdozbiory, adaptacja wzroku i suwak zanieczyszczenia światłem.

### Biologia kl. VII SP
- **Laboratorium kości 3D (ocet vs ogień) i ramię z bicepsem, tricepsem i termowizją** (`szkielet`, `miesnie-i-stawy`): test zginania kości kontrolnej, bez wapnia i bez kolagenu oraz antagonistyczna praca mięśni ze stawem zawiasowym/kulistym i wydzielaniem ciepła.
- **Model 3D mózgowia (4 płaty, móżdżek, pień, rdzeń i warstwy ochronne)** (`mozg-i-rdzen`, `uklad-nerwowy`) z podświetleniem skrzyżowania półkul.
- **Wirtualny test czułości dotyku (dyskryminacja dwupunktowa)** (`receptory-dotyku`): suwak rozstawu `2–40 mm` na opuszku palca, dłoni i ramieniu z podglądem pól receptorowych.
- **Autonomiczny układ nerwowy („gaz” i „hamulec”) oraz wpływ kofeiny/nikotyny** (`stres-i-przyroda`, `substancje-psychoaktywne`): reakcja narządów na stres vs oddech i spacer w parku oraz blokowanie receptorów adenozyny przez kofeinę i paraliż rzęsek oskrzeli przez aerozol z e-papierosa.
- **Gamety w prawdziwej skali i zapłodnienie ($23 + 23 = 46$)** (`komorki-macierzyste-i-rozrodcze`).
