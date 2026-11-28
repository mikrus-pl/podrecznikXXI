# Brief dla agenta od animacji (Opus / Fable) – Fizyka kl. VII SP oraz rok bazowy kl. I LO (PP 2026 / PP 2027)

> **Stan 2026-11-28:** sceny są już dopięte do 55 z 57 nowych lekcji (bez sceny zostały 2 sprawdziany fizyki kl. VII – celowo). Akapit „Celowo nie umieszczono w nowych lekcjach bloków `scene`…” poniżej opisuje stan sprzed dopinania scen.

Wszystkie **57 nowych lekcji** domykających cztery pełne podręczniki do **100%** są napisane z kompletnym tekstem, intuicyjnymi wyprowadzeniami i widżetami (`steps`, `callout`, `quiz`, `reveal`, `match`, `order`, `flashcards`, `numberline`, `timeline`):

- **Fizyka kl. VII SP (`pp2026-sp-7-fizyka`)**: +22 lekcje → **37/37 (100%)**
- **Matematyka kl. I LO (`pp2027-lo-1-matematyka-podstawowy`)**: +8 lekcji → **14/14 (100%)**
- **Fizyka kl. I LO (`pp2027-lo-1-fizyka-podstawowy`)**: +15 lekcji → **18/18 (100%)**
- **Biologia kl. I LO (`pp2027-lo-1-biologia-podstawowy`)**: +12 lekcji → **15/15 (100%)**

Celowo nie umieszczono w nowych lekcjach bloków `scene`, żeby można było bezpiecznie dopinać gotowe sceny 3D/SVG w miarę ich powstawania – bez konfliktów w plikach i bez pustych referencji.

---

## Szybkie wygrane (re-use istniejących scen – niemal zerowy koszt)

W repozytorium istnieje już kilka świetnych scen, które idealnie pasują do nowo napisanych lekcji (wystarczy osadzić je z odpowiednimi parametrami lub lekkim wariantem):

1. **`fizyka/drgania-wykres` + `fizyka/wahadlo`** → Fizyka kl. VII: `drgania-okres-czestotliwosc` (odczyt pełnego drgania, okresu $T$ i częstotliwości $f$).
2. **`fizyka/fala-na-linie`** (tryb bez liczb lub z liczbami!) → Fizyka kl. VII: `fala-na-sznurze` (wyróżniony zwój/wstążka drga na miejscu, wędruje samo zaburzenie) oraz `dlugosc-i-predkosc-fali` (suwak częstotliwości i odczyt $\lambda$ oraz $v = \lambda \cdot f$ dla sznura/wody).
3. **`fizyka/stygniecie`** → Fizyka kl. VII: `tabela-pomiarow` / `wykres-z-pomiarow` / `zmiana-i-tempo` (gotowe pomiary stygnięcia herbaty jako źródło danych do tabeli i wykresu).
4. **`matematyka/przedzialy`** → Matematyka kl. I LO: `t-i-5` (osadzenie z rozszerzeniem o porównanie kółek otwartych/domkniętych, nierówności podwójne i przedziały nieograniczone z $-\infty$ / $+\infty$).
5. **`fizyka/rozrzut`** → Fizyka kl. I LO: `t-i-3` (szacowanie niepewności serii pomiarowej i spójne zaokrąglanie wyniku).

---

## Priorytet 1 – „Najwyższy zysk zrozumienia” (nowe, flagowe modele pojęciowe)

### Fizyka kl. VII SP (`pp2026-sp-7-fizyka`)

1. **Ława optyczna: prawo odbicia z normalną, chropowata powierzchnia i obraz pozorny w lustrze** (`prawo-odbicia`, `odbicie-gladkie-chropowate`, `obraz-w-lustrze`)
   - Suwak kąta padania $\alpha$ ($0^\circ\text{–}85^\circ$), przełącznik „Pokaż normalną i kątomierz” (natychmiast rozbraja błąd mierzenia kąta od lustra zamiast od normalnej!).
   - Przełącznik trybu: (a) płaskie lustro, (b) mikroskopowe zbliżenie na kartkę papieru pokazujące lokalne normalne (w każdym punkcie nadal działa $\alpha = \beta$, ale promienie się rozpraszają!), (c) odblask rowerowy $90^\circ$, (d) świeczka przed lustrem z przerywanymi przedłużeniami promieni za lustrem i suwakiem odległości $d$ (w tym zagadka lustra o wysokości połowy wzrostu!).
2. **Symulator cienia, półcienia i zaćmień** (`cien-i-polcien`)
   - Suwak średnicy źródła (punktowe → rozciągłe) oraz przełącznik „Dwie lampy (A / B)”, suwak odległości przeszkody od źródła i opcja rysowania promieni skrajnych.
   - Rozjaśnia skąd bierze się miękki brzeg półcienia i pozwala sprawdzić zagadkę wyłączenia jednej z dwóch lamp na żywo.
3. **Interaktywna camera obscura z regulacją otworka** (`camera-obscura`)
   - Suwak średnicy otworka (`1 mm – 20 mm`), suwak odległości świeczki, przełącznik liczby otworków (`1 / 2 / 3`) oraz promienie z góry i dołu płomienia.
   - Wizualnie pokazuje odwrócenie obrazu i kompromis „mały otworek = ostry, ale ciemny; duży otworek = jasny, ale rozmazany przez nakładające się plamki”.
4. **Załamanie światła i analogia wózka na granicy asfaltu i piasku** (`zalamanie-swiatla`)
   - Wybór pary ośrodków (powietrze → woda, woda → powietrze, powietrze → szkło), suwak kąta padania $\alpha$ ($0^\circ\text{–}80^\circ$), przełącznik „Tryb wózka” (jedno koło hamuje wcześniej, więc cały tor skręca ku normalnej!) oraz tryb „Moneta w kubku / dno basenu” z pozornym położeniem dna.
5. **Dzwonek pod kloszem próżniowym + roje cząsteczek powietrza oraz laboratorium wysokości i głośności dźwięku** (`dzwiek-drgania-powietrza`, `wysokosc-dzwieku`)
   - Suwak ilości powietrza pod kloszem ($100\% \to 0\%$) połączony z opcjonalnym dźwiękiem (Web Audio API) cichnącym do zera w próżni + zbliżenie na wędrujące zagęszczenia i rozrzedzenia powietrza (z kilkoma czerwonymi cząsteczkami drgającymi w miejscu!).
   - W lekcji o wysokości dźwięku: niezależne suwaki `Częstotliwość f` (wysokość) i `Amplituda A` (głośność) oraz trzy butelki z regulacją poziomu wody i wyborem `Stuknij łyżeczką` vs `Dmuchnij w szyjkę` (odwrócona kolejność tonów!).

### Matematyka kl. I LO (`pp2027-lo-1-matematyka-podstawowy`)

6. **Geometryczny kwadrat wzorów skróconego mnożenia** (`t-ii-4`)
   - Kwadrat o boku $a + b$ podzielony na 4 kolorowe pola ($a^2$, $b^2$ i dwa prostokąty $ab$) z suwakami $a$ i $b$ oraz przełącznikiem „Błąd $(a+b)^2 = a^2 + b^2$” wysuwającym brakujące prostokąty $2ab$ na bok.
   - Drugi tryb: różnica kwadratów $a^2 - b^2$ – odcięcie kwadratu $b^2$ i obrót paska w prostokąt $(a - b)(a + b)$.
7. **Miliarder w kawiarni + manipulator uciętej osi Y** (`t-i-11`; świetnie nada się też do `dane-z-innych-zrodel` w Fizyce kl. VII!)
   - Tryb A: 10 punktów na osi liczbowej + jeden punkt odstający przeciągany daleko w prawo – znacznik **średniej** ucieka za nim, podczas gdy **mediana** pozostaje nieruchoma.
   - Tryb B: dwa słupki (`48%` vs `50%` albo `10,0 h` vs `10,4 h`) z suwakiem początku osi pionowej od `0` wzwyż, zamieniającym mikroskopijną różnicę w pozorną przepaść.
8. **Trygonometria z podobieństwa trójkątów** (`t-iv-2`, powiązane z `t-iv-1`)
   - Trójkąt prostokątny z dwoma suwakami: kątem ostrym $\alpha$ ($15^\circ\text{–}75^\circ$, presety $30^\circ, 45^\circ, 60^\circ$) oraz **skalą powiększenia $k$** ($0{,}5\text{–}2{,}5$).
   - Przy zmianie skali $k$ wszystkie trzy boki rosną, ale ułamki $\sin\alpha$, $\cos\alpha$, $\operatorname{tg}\alpha$ i jedynka trygonometryczna $\sin^2\alpha + \cos^2\alpha = 1$ stoją jak skała – dopóki nie zmieni się sam kąt $\alpha$.
9. **Ruchomy okrąg: kąt wpisany, środkowy, styczna i położenie dwóch okręgów** (`t-iv-4`)
   - Tryb A: dwa ruchome punkty $A, B$ i trzeci punkt $C$ przesuwany po okręgu – kąt wpisany $\angle ACB$ utrzymuje stałą miarę równą połowie kąta środkowego $\angle AOB$, a na średnicy zapala się idealne $90^\circ$.
   - Tryb B: dwa okręgi o regulowanych promieniach $r_1, r_2$ i suwaku odległości środków $d$, oznaczające na żywo wszystkie 5 położeń wzajemnych i progi $|r_1 - r_2|$ oraz $r_1 + r_2$.

### Fizyka kl. I LO (`pp2027-lo-1-fizyka-podstawowy`)

10. **Tor kolejki górskiej ze słupkami energii i regulacją tarcia** (`t-ii-1`, `t-ii-2`)
    - Kulka/wagonik na falistym torze z żywymi słupkami $E_p$, $E_k$, $E_{\text{rozpr}}$ i stałą sumą $E_{\text{całk}}$.
    - Suwaki: wysokość startowa $h$, masa $m$ (prędkość na dole nie zależy od masy!), tarcie (widoczne rozgrzewanie toru i rozpraszanie energii) oraz przesuwany poziom odniesienia $h = 0$ (zmienia $E_p$, ale nie zmienia $\Delta E_p$ ani ruchu!).
11. **Krzywa grzania lodu z podglądem cząsteczek na płaskich odcinkach** (`t-iii-3`)
    - Obok siebie wykres $T(Q)$ (płaskie półki w $0\ ^\circ\text{C}$ i $100\ ^\circ\text{C}$) oraz okno z cząsteczkami $\text{H}_2\text{O}$ i sprężynkami wiązań + dwa wskaźniki: „średnia $E_k$ cząsteczek (temperatura)” oraz „energia zrywania wiązań”.
    - Na płaskich odcinkach widać na własne oczy, że prędkość drgań cząsteczek zatrzymuje się, a cała dostarczana energia zrywa wiązania między nimi.
12. **Zamknięty obieg czynnika w lodówce, otwartych drzwiach i pompie ciepła** (`t-iii-5`)
    - Pętla rurek (parownik → sprężarka → skraplacz → zawór rozprężny) ze zmianą stanu skupienia i koloru czynnika oraz bilansem strzałek $Q_{\text{zimne}} + W_{\text{prąd}} = Q_{\text{ciepłe}}$.
    - Przełącznik: *Lodówka zamknięta* / *Lodówka z otwartymi drzwiami* (temperatura pokoju rośnie!) / *Pompa ciepła zimą* z suwakiem temperatury na zewnątrz i odczytem współczynnika $\text{COP}$.
13. **Laboratorium obwodów szeregowych i równoległych z wpinaniem mierników** (`t-iv-1`)
    - Bateria ($3\text{–}12\ \text{V}$), dwie żarówki o regulowanym oporze, przełącznik `Szeregowy / Równoległy` oraz przycisk `Przepal żarówkę 1`.
    - Bezpieczny tryb wpinania amperomierza i woltomierza (w tym symulacja błędów: amperomierz równolegle → alarm zwarcia i bezpiecznik; woltomierz szeregowo → żarówki gasną).
14. **Domowa rozdzielnica 230 V, przeciążenie i zadziałanie PE / RCD** (`t-iv-3`)
    - Przekrój kuchni/łazienki z trzema żyłami (`L`, `N`, `PE`), przełącznikami urządzeń (`Czajnik 2300 W`, `Toster`, `Pralka`) z licznikiem prądu wybijającym bezpiecznik `16 A` oraz trybem przebicia na obudowę z przełącznikiem `Uziemienie PE i RCD: WŁ / WYŁ` pokazującym różnicę $I_L \neq I_N$ i odcięcie prądu w $<40\ \text{ms}$.
15. **Przenikliwość promieniowania $\alpha, \beta^-, \gamma$ + rozpady jądrowe i rdzeń reaktora / tokamak** (`t-vi-3`, `t-vi-6`)
    - W `t-vi-3`: jądro z policzalnymi protonami i neutronami wykonujące rozpad $\alpha$, $\beta^-$ lub emisję $\gamma$ z aktualizacją równania i liczników $A, Z, N$, obok tor wiązki przez kartkę papieru, blachę aluminiową i blok ołowiu + suwak odległości (prawo $1/r^2$).
    - W `t-vi-6`: przełącznik między (a) rozszczepieniem łańcuchowym ${}^{235}\text{U}$ z suwakiem zanurzenia prętów regulacyjnych i trzema rozdzielonymi obiegami wody, a (b) syntezą D+T z suwakiem temperatury plazmy ($1\text{–}150\ \text{mln }^\circ\text{C}$) przełamującym odpychanie elektrostatyczne jąder.

### Biologia kl. I LO (`pp2027-lo-1-biologia-podstawowy`)

16. **Symulator łuku odruchowego ze stoperem milisekundowym** (`t-iv-3`)
    - Gorący garnek + receptor w dłoni, przekrój rdzenia kręgowego z neuronem pośredniczącym oraz równoległa ścieżka w górę do kory mózgowej.
    - Przycisk „Dotknij garnka” pokazuje wyścig dwóch impulsów: cofnięcie dłoni przez rdzeń w `~40 ms`, a świadome odczucie bólu w mózgu dopiero w `~250 ms`, plus przełączniki „Przerwij neuron czuciowy / ruchowy”.
17. **Krzywa odpowiedzi pierwotnej vs wtórnej i symulator odporności populacyjnej** (`t-v-3`, `t-v-6`)
    - W `t-v-3`: synchronizowana oś dni `0–60` z wykresem przeciwciał, progiem objawów i porównaniem `Pierwsze zakażenie` / `Szczepionka + kontakt` / `Surowica (odporność bierna)`.
    - W `t-v-6`: ruchoma populacja ~120 osób (podatni, zaszczepieni, medycznie niezdolni do szczepienia np. niemowlę, zakażeni) z presetami zakaźności (`Grypa R₀ ≈ 2`, `Błonica R₀ ≈ 5`, `Odra R₀ ≈ 15`) i suwakiem odsetka zaszczepionych pokazującym próg $p = 1 - 1/R_0$.
18. **Zsynchronizowany symulator cyklu menstruacyjnego (4 hormony + jajnik + endometrium)** (`t-vi-1`)
    - Cztery zsynchronizowane pasma (FSH i LH, estrogeny i progesteron, przemiany pęcherzyka/ciałka żółtego w jajniku, grubość endometrium) sterowane suwakiem dnia cyklu oraz suwakiem **długości cyklu (`21–35 dni`)** – natychmiast obalającym mit „owulacji zawsze 14. dnia” (faza lutealna jest względnie stała ~14 dni, przesuwa się faza folikularna!).
19. **Interaktywna sieć pokarmowa z kaskadą troficzną i piramidą 10%** (`t-ii-2`)
    - Dwa ekosystemy (lasy wodorostów: wydry–jeżowce–brunatnice; Yellowstone: wilki–jelenie–wierzby–bobry) z przełącznikiem „Usuń / przywróć gatunek kluczowy” oraz porównaniem „Ubogi łańcuch” vs „Rozbudowana sieć” i dynamiczną piramidą energii 10%.

---

## Priorytet 2 – Bardzo wartościowe uzupełnienia

### Fizyka kl. VII SP
- **Kreator wykresu z punktów pomiarowych** (`wykres-z-pomiarow`): tabela pomiarów połączona z wykresem, przełącznik *Łamana od kropki do kropki vs Gładka linia trendu*, suwak niepewności (rozrzutu punktów) i przełącznik *Równa vs zepsuta skala*.
- **Trójkąt przyrostów i tempo zmiany na żywo** (`zmiana-i-tempo`): dwa przesuwane znaczniki `t₁, t₂` na wykresie stygnięcia herbaty / wycieczki rowerowej z odczytem $\Delta T$, $\Delta t$ i tempa zmiany w `°C/min` lub `km/h` oraz punktem interpolacji.
- **Wirtualne stanowisko wypływu wody z butelki** (`laboratorium-badanie-od-a-do-z`): suwak wysokości słupa wody (`5–20 cm`), średnicy otworu i realistyczny pomiar czasu wypływu 200 ml.

### Matematyka kl. I LO
- **Interaktywna skala podobieństwa pól $k^2$ i cień Talesa** (`t-iv-1`): kafelkowanie powiększanego trójkąta/kwadratu (skala $k = 2 \Rightarrow 4$ kopie, $k = 3 \Rightarrow 9$ kopii) oraz słońce z drzewem i kijem do pomiaru wysokości z cienia.
- **Kwadratowa parabola i wyróżnik $\Delta$ oraz przecięcie dwóch prostych** (`t-ii-5`): suwaki $a, b, c$ pokazujące liczbę miejsc zerowych dla $\Delta > 0, = 0, < 0$, oraz dwie proste dla układu oznaczonego, nieoznaczonego i sprzecznego.

### Fizyka kl. I LO
- **Kubek wrzątku vs chłodne jezioro oraz płytka łazienkowa vs dywanik** (`t-iii-1`): porównanie średniej $E_k$ cząsteczki (temperatura) i sumarycznej energii wszystkich cząsteczek (energia wewnętrzna) oraz strumień ciepła ze stopy w płytkę vs dywanik w tej samej temperaturze $21\ ^\circ\text{C}$.
- **Interaktywny kalkulator tabliczek znamionowych i rachunku za prąd** (`t-iv-2`): dobór domowych urządzeń i czasu ich pracy w dobie z podglądem zużycia w $\text{MJ}$ oraz $\text{kWh}$ i kosztu miesięcznego (np. LED 9 W vs stara żarówka 60 W).

### Biologia kl. I LO
- **Krzywa J i zagadka zarastającego stawu z rzęsą wodną** (`t-ii-1`): widok stawu z góry zsynchronizowany z wykresem $N(t)$, przełącznikiem porównania ze wzrostem liniowym i opcją włączenia oporu środowiska (pojemność $K$).
- **Wyścig tempa zmian klimatu z długością pokoleń** (`t-i-5`) oraz **mapa bioindykacji porostowej i wyspy ciepła** (`t-ii-3`): suwak stężenia $\text{SO}_2$ zmieniający plechy porostów na korze oraz kafelki projektowe szkolnego podwórka (kostka → ogród deszczowy, trawnik → łąka kwietna).
- **Zintegrowana sieć logistyczna: przepona + podwójna pompa serca + krew i limfa** (`t-iv-5`): suwak wysiłku fizycznego przyspieszający oddech i tętno z kolorystycznie oznaczonymi ładunkami ($\text{O}_2$ w erytrocytach, $\text{HCO}_3^-$ i glukoza w osoczu, tłuszcze w limfie).
- **Mapa nieswoistych barier ochronnych** (`t-v-3`, w tym przełącznik `Dym tytoniowy` paraliżujący rzęski w tchawicy!) oraz **oś 40 tygodni ciąży i selektywna bariera łożyskowa** (`t-vi-2`, pokazująca przenikanie tlenu, glukozy, przeciwciał IgG oraz etanolu/nikotyny bez mieszania się krwi matki i płodu).
