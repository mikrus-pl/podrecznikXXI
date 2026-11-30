---
title: "Laboratorium: sporządzamy roztwór o zadanym stężeniu"
requirements: ["4.1", "4.2"]
minutes: 45
status: szkic
goals:
  - 'obliczysz masę soli kuchennej i objętość wody potrzebne do sporządzenia 150 g roztworu NaCl o stężeniu 10%,'
  - 'dobierzesz właściwe szkło i sprzęt laboratoryjny oraz bezpiecznie wykonasz kolejne czynności (tarowanie, odważanie, odmierzanie menisku, mieszanie),'
  - 'zapiszesz pomiary w tabeli laboratoryjnej i ocenisz wpływ typowych błędów na stężenie otrzymanego roztworu,'
  - 'opiszesz na modelu drobinowym, co stało się z solą w zlewce i co zaszłoby po dolaniu kolejnej porcji wody.'
keywords: [sporządzanie roztworu, tarowanie, waga laboratoryjna, cylinder miarowy, menisk dolny, szkiełko zegarkowe, bagietka, zlewka]
---

## Cel laboratorium

Na poprzednich lekcjach roztwory istniały na kartce papieru. Dzisiaj wchodzimy do pracowni i przygotowujemy prawdziwy roztwór o dokładnie określonym składzie – dokładnie tak, jak robią to farmaceuci przygotowujący leki albo analitycy w stacji uzdatniania wody.

**Zadanie laboratoryjne:** Sporządzić **$150\ \text{g}$ wodnego roztworu chlorku sodu ($\text{NaCl}$, soli kuchennej) o stężeniu procentowym $10\%$**, udokumentować pomiary i wyjaśnić zachodzące zjawisko za pomocą modelu drobinowego.

## Etap 1: Obliczenia przed podejściem do stołu

W laboratorium nigdy nie odważamy niczego „na wyczucie”. Zanim włączysz wagę, wykonaj trzy krótkie obliczenia w dzienniku laboratoryjnym:

```derivation
title: 'Obliczenia wstępne – 150 g roztworu NaCl o stężeniu 10%'
intro: 'Wyznaczamy kolejno masę soli kuchennej ($m_s$), masę wody ($m_{\text{wody}}$) oraz objętość wody do odmierzenia cylindrem miarowym ($V_{\text{wody}}$).'
steps:
  - label: 'Krok 1 – Wzór na masę soli kuchennej'
    eq: 'm_s = \frac{c_p \cdot m_r}{100\%}'
    op: 'Podstawiamy $c_p = 10\%$ oraz $m_r = 150\ \text{g}$'
    why: 'Sól ma stanowić $10\%$ całkowitej masy gotowego roztworu równej $150\ \text{g}$.'
  - eq: 'm_s = \frac{10\% \cdot 150\ \text{g}}{100\%}'
    op: 'Skracamy procenty i obliczamy wartość liczbową'
    why: 'Dziesięć procent ze $150\ \text{g}$ to dokładnie jedna dziesiąta tej masy.'
  - eq: 'm_s = 15\ \text{g}'
    op: 'Odejmujemy masę soli od masy całego roztworu ($m_{\text{wody}} = m_r - m_s$)'
    why: 'Roztwór składa się z soli i wody – nie wolno odmierzyć pełnych $150\ \text{g}$ wody, bo otrzymalibyśmy $165\ \text{g}$ roztworu o zbyt niskim stężeniu.'
  - label: 'Krok 2 – Masa potrzebnej wody'
    eq: 'm_{\text{wody}} = 150\ \text{g} - 15\ \text{g}'
    op: 'Obliczamy różnicę'
    why: 'Otrzymujemy dokładną masę czystej wody destylowanej.'
  - eq: 'm_{\text{wody}} = 135\ \text{g}'
    op: 'Przeliczamy masę wody na objętość z gęstości $d = 1\ \text{g/cm}^3$'
    why: 'Wodę znacznie wygodniej odmierzyć cylindrem miarowym niż ważyć. W temperaturze pokojowej $1\ \text{g}$ czystej wody ma objętość $1\ \text{cm}^3$ ($1\ \text{ml}$).'
  - label: 'Krok 3 – Objętość wody do cylindra miarowego'
    eq: 'V_{\text{wody}} = \frac{135\ \text{g}}{1\ \text{g/cm}^3}'
    op: 'Dzielimy przez gęstość i skracamy gramy'
    why: 'Otrzymujemy objętość bezpośrednio w centymetrach sześciennych.'
  - eq: 'V_{\text{wody}} = 135\ \text{cm}^3'
    note: 'Pamiętaj, że $1\ \text{cm}^3 = 1\ \text{ml}$, czyli odmierzamy dokładnie $135\ \text{ml}$ wody.'
result: 'Aby sporządzić $150\ \text{g}$ roztworu $10\%$, odważamy **$15\ \text{g}$ soli kuchennej** i odmierzamy **$135\ \text{cm}^3$ wody destylowanej**.'
```

Sprawdźmy jeszcze jedno: czy $15\ \text{g}$ soli bez problemu rozpuści się w $135\ \text{g}$ wody w temperaturze pokojowej? Tak – w $100\ \text{g}$ wody rozpuszcza się aż około $36\ \text{g}$ $\text{NaCl}$, więc w $135\ \text{g}$ wody nasza sól rozpuści się w całości i z ogromnym zapasem!

## Etap 2: Dobór sprzętu, szkła i odczynników

Zestaw na stanowisku nie jest przypadkowy – każde naczynie ma w nim konkretną funkcję.

| Sprzęt lub odczynnik | Do czego dokładnie służy w tym doświadczeniu? |
| :--- | :--- |
| **Waga laboratoryjna** (elektroniczna) | Dokładne odważenie $15\ \text{g}$ chlorku sodu oraz kontrolne zważenie gotowego roztworu. |
| **Szkiełko zegarkowe** (lub szalka wagowa) | Bezpieczne położenie soli na wadze – substancji chemicznych nigdy nie sypiemy bezpośrednio na szalkę wagi! |
| **Szpatułka** (łyżeczka laboratoryjna) | Czyste nabieranie i precyzyjne dosypywanie małych porcji soli na szkiełko zegarkowe. |
| **Cylinder miarowy** (np. $250\ \text{cm}^3$) | Dokładne odmierzenie $135\ \text{cm}^3$ wody destylowanej (z odczytem dolnego menisku). |
| **Zlewka** (pojemność $250\ \text{cm}^3$) | Naczynie, w którym łączymy sól z wodą i mieszamy cały roztwór. |
| **Bagietka szklana** | Delikatne mieszanie roztworu aż do zniknięcia ostatniego kryształka soli. |
| **Tryskawka z wodą destylowaną** | Wygodne dopełnianie cylindra do dokładnej kreski $135\ \text{cm}^3$ oraz opłukiwanie szkiełka zegarkowego. |
| **Odczynniki:** chlorek sodu ($\text{NaCl}$), woda destylowana | Substancja rozpuszczona i rozpuszczalnik. |

```callout
kind: uwaga
title: Zasady bezpieczeństwa (BHP) i kultury pracy w pracowni
text: 'Pracuj w **fartuchu i okularach ochronnych** – dobre nawyki buduje się nawet przy bezpiecznych odczynnikach. **Nie smakuj** żadnego roztworu w pracowni (nawet gdy wiesz, że na etykiecie stoi „chlorek sodu”). Do mieszania używaj wyłącznie **bagietki** (nigdy termometru!) i nie stukaj nią w cienkie dno zlewki. Po zakończeniu pracy opisz naczynie etykietą i posprzątaj stanowisko.'
```

## Etap 3: Instrukcja wykonania krok po kroku

```scene
model: chemia/stezenie-procentowe
title: 'Przebieg doświadczenia: od szkiełka na wadze do roztworu 10%'
caption: 'Schemat stanowiska w pracowni. Masa szkiełka zegarkowego (8,4 g) jest przykładowa; masa zlewki (112,4 g) pochodzi z tabeli pomiarów w tej lekcji.'
height: 440
params: { skala: 320, dokl: 1 }
controls:
  - { id: tarowanie, label: Waga wytarowana (TARE), type: toggle, value: false }
  - { id: rozpuszczone, label: Mieszanie bagietką, type: slider, min: 0, max: 100, step: 10, value: 100, unit: '% soli rozpuszczone' }
steps:
  - title: Szkiełko zegarkowe na wadze
    text: 'Puste, suche szkiełko też ma masę – waga pokazuje **8,4 g**. Gdyby teraz dosypywać sól „do 15 g”, część wskazania należałaby do szkła.'
    state: { naczynie: szkielko, tara: 8.4, tarowanie: false, ms: 0, woda: 0, pokaz: waga, rozpuszczone: 100 }
  - title: Tarowanie
    text: 'Po naciśnięciu **TARE** waga pokazuje $0{,}0\ \text{g}$. Od tej chwili liczy tylko to, co dosypiemy na szkiełko.'
    state: { naczynie: szkielko, tara: 8.4, tarowanie: true, ms: 0, woda: 0, pokaz: waga, rozpuszczone: 100 }
  - title: 'Odważamy 15,0 g soli'
    text: 'Szpatułką dosypujemy $\text{NaCl}$, aż wskazanie dojdzie do **15,0 g**. To jest $m_s$ z obliczeń.'
    state: { naczynie: szkielko, tara: 8.4, tarowanie: true, ms: 15, woda: 0, pokaz: masy, rozpuszczone: 100 }
  - title: Sól i woda w zlewce
    text: 'Sól trafia do zlewki, a za nią $135\ \text{cm}^3$ wody z cylindra, czyli **135 g**. Zlewka nie była tarowana, więc waga pokazuje masę zlewki i zawartości: $112{,}4 + 15{,}0 + 135{,}0 = 262{,}4\ \text{g}$. Kryształki leżą jeszcze na dnie.'
    state: { naczynie: zlewka, tara: 112.4, tarowanie: false, ms: 15, woda: 135, pokaz: masy, rozpuszczone: 0 }
  - title: Mieszamy do rozpuszczenia
    text: 'Kryształki znikają, ciecz jest klarowna. Wskazanie wagi się **nie zmienia** – drobiny soli są nadal w zlewce. Roztwór ma masę 150 g i stężenie $15 : 150 \cdot 100\% = 10\%$.'
    state: { naczynie: zlewka, tara: 112.4, tarowanie: false, ms: 15, woda: 135, pokaz: cp, rozpuszczone: 100 }
  - title: A gdyby dolać jeszcze 150 g wody?
    text: 'Kremowy klocek (15 g soli) zostaje taki sam, pasek roztworu wydłuża się do 300 g. Stężenie spada o połowę – do $5\%$. Dlatego szkiełko spłukujemy tylko wodą, która była już odmierzona.'
    state: { naczynie: zlewka, tara: 112.4, tarowanie: false, ms: 15, woda: 135, dolej: 150, pokaz: cp, rozpuszczone: 100 }
parts:
  - id: waga
    name: Waga laboratoryjna
    text: 'Bez tarowania pokazuje masę naczynia razem z zawartością. Napis TARE świeci, gdy masa naczynia została odjęta.'
  - id: naczynie
    name: Szkiełko zegarkowe i zlewka
    text: 'Sól odważamy na szkiełku (nigdy bezpośrednio na szalce), a roztwór sporządzamy w zlewce.'
  - id: odczyty
    name: Masy składników
    text: 'Masa soli, masa wody i masa roztworu – bez masy szkła.'
  - id: klocki
    name: Klocki masy
    text: 'Kremowy klocek to odważona sól, niebieski – odmierzona woda.'
  - id: klocki-po
    name: Porcja 100 g albo stan po dolaniu wody
    text: 'Dla gotowego roztworu: ile gramów soli przypada na 100 g roztworu. W ostatnim kroku: roztwór po dolaniu dodatkowej wody.'
```

```steps
title: Procedura sporządzania 150 g roztworu NaCl o stężeniu 10%
steps:
  - icon: '1'
    title: 'Wytaruj szkiełko zegarkowe'
    text: 'Postaw czyste, suche szkiełko zegarkowe na szalce wagi elektronicznej i naciśnij przycisk **TARE** (tarowanie), aby wyświetlacz pokazał dokładnie $0{,}00\ \text{g}$. Dzięki temu waga automatycznie odejmie masę szkła.'
  - icon: '2'
    title: 'Odważ dokładnie 15,0 g soli kuchennej'
    text: 'Czystą szpatułką dosypuj $\text{NaCl}$ na wytarowane szkiełko, aż wskazanie wagi osiągnie $15{,}0\ \text{g}$. Jeśli wsypiesz odrobinę za dużo, zbierz nadmiar czystą szpatułką (nigdy nie wsypuj odczynnika z powrotem do fabrycznej butelki, aby go nie zanieczyścić!).'
  - icon: '3'
    title: 'Odmierz 135 cm³ wody cylindrem miarowym'
    text: 'Postaw cylinder na równym blacie i nalej wodę destylowaną nieco poniżej kreski $135\ \text{cm}^3$. Następnie dopełniaj ostrożnie tryskawką lub pipetą. Ustaw oczy **na wysokości powierzchni cieczy** – spód wklęsłego łuku wody (**menisk dolny**) musi dokładnie dotykać kreski $135\ \text{cm}^3$.'
  - icon: '4'
    title: 'Przenieś sól i wodę do zlewki bez strat'
    text: 'Przesyp ostrożnie sól ze szkiełka do zlewki o pojemności $250\ \text{cm}^3$. Jeśli na szkiełku zostały drobne kryształki, spłucz je do zlewki **niewielką częścią wody z cylindra** (nie dolewaj nowej wody z zewnątrz!), a potem wlej pozostałą wodę z cylindra.'
  - icon: '5'
    title: 'Mieszaj do całkowitego rozpuszczenia'
    text: 'Mieszaj zawartość zlewki szklaną bagietką kolistymi ruchami, aż w całej zlewce powstanie idealnie klarowny, przezroczysty roztwór bez śladu kryształków na dnie.'
  - icon: '6'
    title: 'Wykonaj kontrolę masy i opisz etykietę'
    text: 'Jeśli przed wsypaniem soli zważono pustą zlewkę ($m_{\text{zlewki}}$), można na końcu zważyć zlewkę z gotowym roztworem i sprawdzić, czy różnica wynosi blisko $150\ \text{g}$. Przyklej etykietę z napisem: „$\text{NaCl}$ (aq), $10\%$, data”.'
done: 'Roztwór sporządzony! Teraz zapisz obserwacje i zinterpretuj wyniki.'
```

```callout
kind: wskazowka
title: 'Jak bezbłędnie odczytać menisk dolny?'
text: 'Woda w szklanym cylindrze lekko „wspina się” po ściankach, tworząc wklęsłą powierzchnię przypominającą uśmiech – to **menisk wklęsły**. Jeśli patrzysz na podziałkę z góry lub z dołu, popełniasz błąd paralaksy. Zawsze pochyl głowę tak, aby oczy były dokładnie na poziomie menisku, i odczytuj kreskę przy jego **najniższym punkcie**.'
```

## Etap 4: Karta obserwacji i przykładowa tabela pomiarów

W dzienniku laboratoryjnym każda pomiarowa wielkość musi mieć jednostkę oraz porównanie z wartością zaplanowaną. Zobacz przykładowy zapis z pracowni:

| Mierzona wielkość | Wartość planowana | Przykładowy pomiar z pracowni | Uwagi |
| :--- | :---: | :---: | :--- |
| Masa pustej zlewki $m_{\text{zlewki}}$ | – | $112{,}4\ \text{g}$ | do kontroli końcowej |
| Masa odważonego $\text{NaCl}$ ($m_s$) | $15{,}0\ \text{g}$ | $15{,}0\ \text{g}$ | po tarowaniu szkiełka |
| Objętość wody ($V_{\text{wody}}$) | $135\ \text{cm}^3$ | $135\ \text{cm}^3$ | odczyt menisku dolnego |
| Masa zlewki z roztworem | $262{,}4\ \text{g}$ | $261{,}9\ \text{g}$ | różnica: $149{,}5\ \text{g}$ roztworu |
| Wygląd zawartości zlewki | bezbarwna, klarowna ciecz | bezbarwna, klarowna ciecz | brak osadu na dnie |

Skąd może wziąć się niewielka różnica $0{,}5\ \text{g}$ między zaplanowanym $150{,}0\ \text{g}$ a zmierzonym $149{,}5\ \text{g}$? Kilka kropel wody zawsze zostaje na wewnętrznych ściankach cylindra miarowego oraz na bagietce po wyjęciu jej ze zlewki!

## Etap 5: Co wydarzyło się w mikroświecie? (Model drobinowy)

Z pozoru w zlewce zaszło niewiele: biały proszek zniknął w wodzie. Na poziomie drobin doszło jednak do pełnego rozproszenia substancji stałej w rozpuszczalniku:

- Zanim sól wpadła do wody, jej drobiny tworzyły na dnie zlewki uporządkowane kryształki.
- Ruchliwe cząsteczki wody otoczyły drobiny soli, oderwały je od kryształków i – dzięki mieszaniu bagietką – rozprowadziły równomiernie po całej zlewce.
- Dlatego na wadze nie „ubyło” $15\ \text{g}$: wszystkie drobiny soli pozostały w zlewce, więc masa roztworu jest sumą mas obu składników.
- **Co stałoby się po dolaniu jeszcze $150\ \text{g}$ czystej wody?** Masa roztworu wzrosłaby dwukrotnie (ze $150\ \text{g}$ do $300\ \text{g}$), liczba drobin soli w całej zlewce pozostałaby identyczna, ale stężenie spadłoby o połowę (do $5\%$) – w każdej nabranej kropli byłoby teraz dwa razy mniej drobin soli!

## Tropimy błędy laboratoryjne

```order
title: Ułóż czynności w pracowni w poprawnej kolejności
task: 'Przesuń kroki tak, aby utworzyły bezpieczną i dokładną procedurę sporządzania 150 g roztworu 10%.'
items:
  - 'Obliczenie w zeszycie potrzebnej masy soli (15 g) i objętości wody (135 cm³).'
  - 'Postawienie szkiełka zegarkowego na wadze i naciśnięcie przycisku TARE.'
  - 'Odważenie szpatułką 15,0 g chlorku sodu na wytarowanym szkiełku.'
  - 'Odmierzenie 135 cm³ wody destylowanej cylindrem miarowym (odczyt dolnego menisku).'
  - 'Przesypanie soli do zlewki, spłukanie szkiełka częścią odmierzonej wody i dolanie reszty wody.'
  - 'Wymieszanie roztworu szklaną bagietką do całkowitego rozpuszczenia kryształków i naklejenie etykiety.'
```

```match
title: Połącz element wyposażenia z jego rolą w doświadczeniu
pairs:
  - { left: 'Szkiełko zegarkowe', right: 'Chroni szalkę wagi przed bezpośrednim kontaktem z odczynnikiem stałym' }
  - { left: 'Cylinder miarowy', right: 'Pozwala precyzyjnie odmierzyć 135 cm³ wody destylowanej' }
  - { left: 'Szklana bagietka', right: 'Służy do bezpiecznego mieszania zawartości zlewki' }
  - { left: 'Przycisk TARE na wadze', right: 'Zeruje wskazanie wagi po położeniu pustego szkiełka lub zlewki' }
```

```reveal
title: 'Detektyw laboratoryjny 1 – zapomniane tarowanie'
prompt: 'Zespół A położył na wadze szkiełko zegarkowe o masie $5\ \text{g}$, ale **zapomniał nacisnąć przycisk TARE**. Następnie dosypał sól, aż waga wskazała $15\ \text{g}$, po czym wsypał tę sól do $135\ \text{cm}^3$ wody. Czy stężenie otrzymanego roztworu jest większe czy mniejsze niż $10\%$? Oblicz rzeczywiste stężenie tego roztworu.'
hint: 'Skoro szkiełko ważyło $5\ \text{g}$, a razem z solą było $15\ \text{g}$, to ile gramów samej soli znalazło się na szkiełku?'
steps:
  - label: 'Krok 1 – Rzeczywista masa odważonej soli'
    eq: 'm_s = 15\ \text{g} - 5\ \text{g}'
    op: 'Odejmujemy masę niewytarowanego szkiełka zegarkowego'
    why: 'Z pokazanych na wadze $15\ \text{g}$ aż $5\ \text{g}$ stanowiło samo szkiełko, więc samej soli było mniej.'
  - eq: 'm_s = 10\ \text{g}'
    op: 'Dodajemy masę wody ($135\ \text{g}$), aby wyznaczyć masę otrzymanego roztworu'
    why: 'Całkowita masa roztworu to suma rzeczywistej masy soli i masy wody.'
  - label: 'Krok 2 – Rzeczywista masa roztworu'
    eq: 'm_r = 10\ \text{g} + 135\ \text{g}'
    op: 'Sumujemy oba składniki'
    why: 'Otrzymujemy masę roztworu potrzebną w mianowniku wzoru na stężenie procentowe.'
  - eq: 'm_r = 145\ \text{g}'
    op: 'Podstawiamy $m_s = 10\ \text{g}$ i $m_r = 145\ \text{g}$ do wzoru na stężenie procentowe'
    why: 'Stężenie procentowe pokazuje, jaki procent masy całego roztworu stanowi rozpuszczona sól.'
  - label: 'Krok 3 – Rzeczywiste stężenie roztworu'
    eq: 'c_p = \frac{10\ \text{g}}{145\ \text{g}} \cdot 100\%'
    op: 'Obliczamy ułamek i zaokrąglamy do jednego miejsca po przecinku'
    why: 'Gramy się skracają, a $\frac{10}{145} \approx 0{,}0690$, czyli około $6{,}9\%$.'
  - eq: 'c_p \approx 6{,}9\%'
result: 'Rzeczywiste stężenie roztworu wynosi około **$6{,}9\%$** – jest **znacznie mniejsze** niż zaplanowane $10\%$.'
```

```reveal
title: 'Detektyw laboratoryjny 2 – spłukiwanie „dodatkową” wodą'
prompt: 'Zespół B odważył dokładnie $15\ \text{g}$ soli i odmierzył $135\ \text{cm}^3$ wody. Po przesypaniu soli do zlewki i wlaniu całej wody z cylindra zauważono kilka ziarenek soli na szkiełku, więc spłukano je do zlewki dodatkowymi $15\ \text{cm}^3$ wody prosto z tryskawki. Jak ten błąd wpłynął na stężenie roztworu?'
hint: 'Policz łączną masę wody, która trafiła do zlewki!'
steps:
  - label: 'Krok 1 – Łączna masa wody w zlewce'
    eq: 'm_{\text{wody}} = 135\ \text{g} + 15\ \text{g}'
    op: 'Sumujemy wodę z cylindra i dodatkową wodę z tryskawki'
    why: 'Dodatkowe $15\ \text{cm}^3$ wody ($15\ \text{g}$) powiększyło ilość rozpuszczalnika w zlewce.'
  - eq: 'm_{\text{wody}} = 150\ \text{g}'
    op: 'Dodajemy $15\ \text{g}$ soli, aby policzyć masę całego roztworu'
    why: 'Masa roztworu to suma masy soli i całej wody obecnej w zlewce.'
  - label: 'Krok 2 – Rzeczywista masa roztworu'
    eq: 'm_r = 150\ \text{g} + 15\ \text{g}'
    op: 'Obliczamy sumę i przechodzimy do wzoru na stężenie procentowe'
    why: 'Masa soli nie zmieniła się, ale roztwór stał się cięższy niż planowane $150\ \text{g}$.'
  - eq: 'm_r = 165\ \text{g}'
    op: 'Podstawiamy $m_s = 15\ \text{g}$ i $m_r = 165\ \text{g}$ do wzoru na $c_p$'
    why: 'Sprawdzamy, ile procent nowej masy roztworu stanowi $15\ \text{g}$ soli.'
  - label: 'Krok 3 – Nowe stężenie roztworu'
    eq: 'c_p = \frac{15\ \text{g}}{165\ \text{g}} \cdot 100\%'
    op: 'Skracamy gramy, dzielimy i zaokrąglamy wynik'
    why: 'Gramy się skracają, a po skróceniu ułamka dostajemy $\frac{1}{11}$, czyli w przybliżeniu $0{,}0909$ (około $9{,}1\%$).'
  - eq: 'c_p \approx 9{,}1\%'
result: 'Stężenie spadło do około **$9{,}1\%$** (jest **niższe** niż $10\%$). Poprawnie należało spłukać szkiełko **częścią już odmierzonej wody** z cylindra!'
```

## Sprawdź się

```quiz
title: Sprawdź się – laboratorium sporządzania roztworu
questions:
  - question: 'Ile soli kuchennej i ile wody (d = 1 g/cm³) trzeba przygotować do sporządzenia 150 g roztworu NaCl o stężeniu 10%?'
    options:
      - text: '15 g soli i 135 cm³ wody'
        correct: true
      - text: '15 g soli i 150 cm³ wody'
        feedback: 'Jeśli dodasz 15 g soli do 150 g wody, otrzymasz 165 g roztworu o stężeniu ok. 9,1%, a nie 150 g roztworu 10%.'
      - text: '10 g soli i 140 cm³ wody'
        feedback: '10 g soli byłoby potrzebne do 100 g roztworu 10%. Dla 150 g roztworu potrzeba 1,5 razy więcej soli, czyli 15 g.'
      - text: '30 g soli i 120 cm³ wody'
        feedback: '30 g soli w 150 g roztworu dałoby stężenie 20%, dwa razy wyższe niż planowane.'
  - question: 'Dlaczego podczas odważania soli na wadze elektronicznej kładziemy ją na szkiełku zegarkowym, a nie bezpośrednio na metalowej szalce?'
    options:
      - text: 'Aby chronić szalkę wagi przed korozją i zabrudzeniem oraz łatwo przesypać sól do zlewki.'
        correct: true
      - text: 'Ponieważ bez szkiełka zegarkowego waga w ogóle nie działa.'
        feedback: 'Waga działałaby, ale bezpośredni kontakt soli i innych odczynników z metalową szalką niszczy sprzęt i zanieczyszcza substancje.'
      - text: 'Ponieważ szkiełko zegarkowe zwiększa dokładność podziałki wagi.'
        feedback: 'Szkiełko nie zmienia rozdzielczości wagi – chroni sprzęt i ułatwia bezpieczne przeniesienie próbki.'
  - question: 'Jak prawidłowo odczytać objętość 135 cm³ wody w szklanym cylindrze miarowym?'
    options:
      - text: 'Ustawić cylinder na równym stole, zrównać wzrok z poziomem cieczy i dopasować najniższy punkt menisku wklęsłego do kreski 135 cm³.'
        correct: true
      - text: 'Unieść cylinder w dłoni na wysokość oczu i odczytać górny brzeg menisku przy ściance.'
        feedback: 'W dłoni cylinder może być lekko przechylony, a dla wody zawsze odczytujemy dolny (wklęsły), a nie górny brzeg menisku.'
      - text: 'Patrzeć z góry pod kątem, aby jednocześnie widzieć całą skalę cylindra.'
        feedback: 'Patrzenie pod kątem z góry powoduje błąd paralaksy i fałszuje odczyt objętości.'
  - question: 'Który błąd podczas wykonywania doświadczenia spowodowałby otrzymanie roztworu o stężeniu WYŻSZYM niż zaplanowane 10%?'
    options:
      - text: 'Odmierzenie tylko 120 cm³ wody zamiast 135 cm³ (przy poprawnie odważonych 15 g soli).'
        correct: true
      - text: 'Pozostawienie części odważonej soli na szkiełku zegarkowym.'
        feedback: 'Mniejsza ilość soli w zlewce oznacza niższe, a nie wyższe stężenie.'
      - text: 'Zapomnienie o wytarowaniu szkiełka zegarkowego przed odważeniem soli.'
        feedback: 'Bez tarowania odważono za mało soli (część wskazania stanowiła masa szkiełka), więc stężenie wyszło niższe.'
      - text: 'Dolanie dodatkowej wody z tryskawki po przelaniu już 135 cm³ wody z cylindra.'
        feedback: 'Dodatkowa woda rozcieńcza roztwór, czyli obniża jego stężenie.'
  - question: 'Do gotowych 150 g roztworu 10% dolano drugie 150 g czystej wody. Co stało się na poziomie drobin?'
    options:
      - text: 'Łączna liczba drobin soli w zlewce nie zmieniła się, ale w każdej łyżeczce roztworu jest ich teraz dwa razy mniej.'
        correct: true
      - text: 'Połowa drobin soli zniknęła z roztworu.'
        feedback: 'Dolewanie czystej wody nie usuwa żadnych drobin substancji rozpuszczonej ze zlewki.'
      - text: 'W każdej łyżeczce roztworu nadal znajduje się dokładnie tyle samo drobin soli.'
        feedback: 'Ponieważ objętość roztworu wzrosła, a liczba drobin soli została taka sama, drobiny soli rozsunęły się dalej od siebie.'
```

## Podsumowanie

- Przed sporządzeniem roztworu zawsze obliczamy trzy wartości: masę substancji ($m_s$), masę wody ($m_{\text{wody}}$) oraz objętość wody ($V_{\text{wody}}$ z gęstości $d = 1\ \text{g/cm}^3$).
- Aby otrzymać $150\ \text{g}$ roztworu $\text{NaCl}$ o stężeniu $10\%$, odważamy $15\ \text{g}$ soli na wytarowanym szkiełku zegarkowym i rozpuszczamy w $135\ \text{cm}^3$ wody destylowanej.
- Objętość wody w cylindrze miarowym odczytujemy na płaskim blacie, na linii wzroku, według **menisku dolnego**.
- Pozostałości soli ze szkiełka spłukujemy wyłącznie częścią wcześniej odmierzonej wody, aby nie rozcieńczyć roztworu.
- Każde niedokładne tarowanie, zgubienie ziarenek soli lub dolanie nadmiaru wody obniża stężenie roztworu, natomiast użycie mniejszej ilości wody lub nadmiaru soli – podwyższa je.
