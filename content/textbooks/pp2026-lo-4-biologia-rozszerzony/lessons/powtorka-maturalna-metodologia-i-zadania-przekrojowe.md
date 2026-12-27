---
title: "Powtórka maturalna: metodologia badań i zadania przekrojowe"
kind: powtorka
requirements: ["III.3.5", "IX.3.4", "XI.2.3.g", "XIII.4", "XIV.1.4", "XV.4", "XVI.9", "XVII.3.7"]
minutes: 60
status: recenzja
goals:
  - bezbłędnie sformułujesz problem badawczy, hipotezę, zmienne (niezależną, zależną, kontrolowane), próbę kontrolną oraz poprawny wniosek z doświadczenia,
  - zastosujesz właściwe czasowniki operacyjne i styl przyczynowo-skutkowy wymagany w zadaniach otwartych na maturze rozszerzonej,
  - połączysz w zadaniach przekrojowych kinetykę enzymów, bilans wodny roślin, fizjologię oddychania, kod genetyczny, mapowanie Morgana, techniki DNA, prawo Hardy'ego – Weinberga i przepływ energii.
keywords: [metodologia badań, problem badawczy, hipoteza, próba kontrolna, próba badawcza, zmienna niezależna, zmienna zależna, wnioskowanie, katalaza, transpiracja, pęcherzyki płucne, kod genetyczny, mapowanie genów, PCR, elektroforeza DNA, prawo Hardy'ego-Weinberga, przepływ energii]
---

## Dlaczego nawet świetna znajomość teorii nie wystarcza na maturze z biologii?

Wielu maturzystów bezbłędnie zna przebieg fotosyntezy, cyklu Krebsa i translacji, a mimo to traci na egzaminie kilkanaście procent punktów. Najczęstszą przyczyną nie są luki pamięciowe, lecz błędy metodologiczne: mylenie problemu badawczego z hipotezą, zbyt ogólny opis próby kontrolnej albo odpowiedź bez łańcucha „przyczyna → mechanizm → skutek”.

Opanowanie metodologii badań chroni przed tymi stratami na arkuszu CKE, a w codziennym życiu pozwala krytycznie oceniać badania medyczne i doniesienia medialne. Ta lekcja porządkuje kluczowe zasady projektowania doświadczeń i spina zadania z całego kursu, przygotowując do pełnego próbnego arkusza maturalnego w kolejnym temacie.

```recap
title: 'Szybkie odsyłacze do powtarzanych działów'
prompt: 'Jeśli któryś z tematów w zadaniach przekrojowych wymaga głębszego odświeżenia, wróć bezpośrednio do źródłowej lekcji.'
tabs:
  - label: Enzymy i doświadczenia z katalazą
    text: 'Temperatura, pH i stężenie substratu determinują szybkość katalizy; wysoka temperatura powoduje nieodwracalną denaturację centrum aktywnego.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/enzymy-kataliza-inhibicja-i-czynniki-fizykochemiczne
    linkLabel: Enzymy – kataliza, inhibicja i czynniki fizykochemiczne
  - label: Bilans wodny i transpiracja roślin
    text: 'Ruch powietrza, wysoka temperatura, niska wilgotność i światło przyspieszają wyparowywanie wody przez aparaty szparkowe.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/gospodarka-wodna-potencjal-wody-i-szparki
    linkLabel: Gospodarka wodna, potencjał wody i aparaty szparkowe
  - label: Mapowanie genów i teoria Morgana
    text: 'Geny leżące na tym samym chromosomie są sprzężone, a procent rekombinantów z crossing-over wyznacza ich odległość w centymorganach.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/teoria-morgana-sprzezenie-genow-plec-i-rodowody
    linkLabel: Teoria Morgana, sprzężenie genów, płeć i rodowody
  - label: PCR i elektroforeza DNA
    text: 'Metoda PCR selektywnie powiela wybrany odcinek DNA, a elektroforeza rozdziela ujemnie naładowane fragmenty według ich długości.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/techniki-dna-pcr-elektroforeza-sekwencjonowanie-i-gmo
    linkLabel: Techniki DNA – PCR, elektroforeza, sekwencjonowanie i GMO
  - label: Prawo Hardy'ego – Weinberga
    text: 'Wszystkie obliczenia w równowadze populacyjnej zaczynaj od wyznaczenia $q^2$, a następnie $q$, $p = 1 - q$ oraz $2pq$.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/prawo-hardyego-weinberga-specjacja-radiacja-i-konwergencja
    linkLabel: Prawo Hardy'ego – Weinberga, specjacja, radiacja i konwergencja
  - label: Przepływ energii i sieci pokarmowe
    text: 'Na każdy kolejny poziom troficzny przechodzi ok. $10\%$ energii produkcji netto, a pozostałe ok. $90\%$ rozprasza się jako ciepło.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/sieci-pokarmowe-przeplyw-energii-obieg-wegla-azotu-i-sukcesja
    linkLabel: Sieci pokarmowe, przepływ energii, obieg węgla i azotu oraz sukcesja
```

## Pięć filarów metodologii badań biologicznych

W biologii ostro odróżniamy **obserwację** od **doświadczenia (eksperymentu)**. Obserwacja polega na rejestrowaniu zjawisk bez ingerencji badacza (np. liczenie ptaków na łące), natomiast w doświadczeniu badacz celowo zmienia dokładnie jeden wybrany czynnik, aby zmierzyć jego wpływ na badany parametr biologiczny.

```steps
title: Checklist metodologiczny – jak zdobyć 100% punktów w zadaniach z doświadczeń?
steps:
  - icon: ❓
    title: 1. Problem badawczy (zawsze z obiema zmiennymi, bez przesądzania wyniku)
    text: 'Problem badawczy to otwarte pytanie („Czy temperatura wpływa na aktywność katalazy?”) albo równoważnik zdania („Wpływ temperatury na aktywność katalazy”). Nie jest to hipoteza – nigdy nie przesądzaj w nim kierunku wyniku.'
  - icon: 💡
    title: 2. Hipoteza badawcza (zdanie twierdzące i weryfikowalne)
    text: '**Hipoteza** to sprawdzalne **zdanie twierdzące** wskazujące konkretny kierunek zależności, a nie pytanie ani udowodniony pewnik: „Podwyższenie temperatury powyżej $70\,^\circ\text{C}$ powoduje utratę aktywności katalazy”. Hipoteza obalona w badaniu nadal była poprawna metodologicznie.'
  - icon: 🎛️
    title: '3. Zmienne: niezależna, zależna i kontrolowane'
    text: '**Zmienna niezależna** to czynnik świadomie zmieniany przez badacza (np. temperatura) – nie myl jej z wynikiem. **Zmienna zależna** to mierzony efekt (np. objętość $\text{O}_2$), a **zmienne kontrolowane** to warunki utrzymane identycznie we wszystkich próbach (masa tkanki, stężenie $\text{H}_2\text{O}_2$, pH, czas).'
  - icon: 🧪
    title: 4. Próba badawcza i próba kontrolna
    text: '**Próba badawcza** jest poddawana działaniu badanego czynnika, a **próba kontrolna** (np. surowa tkanka w $20\,^\circ\text{C}$ lub układ bez enzymu) stanowi punkt odniesienia – nie jest to zwykłe powtórzenie próby badawczej. Obie próby mogą różnić się **wyłącznie jednym czynnikiem**.'
  - icon: 📊
    title: 5. Powtórzenia, statystyka i wniosek
    text: 'Wiele powtórzeń pozwala obliczyć **średnią arytmetyczną** i **odchylenie standardowe** (miarę rozrzutu wyników) oraz ogranicza błąd losowy. **Wniosek** odpowiada wprost na problem badawczy na podstawie danych – nie dopisuj w nim niebadanych mechanizmów.'
done: 'Sprawdź, czy każdy z pięciu elementów jest w pełni jasny, zanim przejdziesz do zadań przekrojowych.'
```

```callout
kind: wskazowka
title: 'Słownik maturalnych czasowników operacyjnych'
text: '**Wymień / Podaj** – wystarczy sama nazwa. **Porównaj** – podaj cechę wspólną lub jawną różnicę dla OBU porównywanych obiektów (nie opisuj tylko jednego!). **Wyjaśnij / Wykaż związek** – zbuduj pełny łańcuch: cecha budowy lub przyczyna → mechanizm fizjologiczny → konkretny skutek dla organizmu.'
```

```scene
model: biologia/kontrola-doswiadczenia
title: Który układ pozwala zbadać wpływ światła?
experiment: Spróbuj zmienić badane pytanie. Jak ustawić porównanie, żeby badać sam wpływ ilości wody?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Podlewanie
    type: choice
    options:
      - label: Różne
        value: 0
      - label: Takie samo
        value: 1
      - label: Powtórzenia
        value: 2
    value: 0
  - id: rowne
    label: Wyrównaj oświetlenie
    type: toggle
    value: false
steps:
  - title: Co właściwie się zmienia?
    text: Porównujemy przyrost roślin tej samej odmiany w tym samym czasie. Prawa grupa dostaje mniej wody. Gdy różni się też oświetlenie, nie rozstrzygniesz, co wywołało różnicę.
    state:
      wartosc: 0
  - title: Jeden czynnik
    text: Woda, temperatura i podłoże są teraz takie same. Sprawdź włącznikiem, czy różne oświetlenie zostawia jeden badany czynnik i co się stanie po jego wyrównaniu.
    state:
      wartosc: 1
  - title: Niezależne powtórzenia
    text: Porównujemy więcej doniczek. Pojedyncza nietypowa roślina ma wtedy mniejszy wpływ na średnią. Czy same powtórzenia wystarczą, jeśli obie grupy dostają takie samo światło?
    state:
      wartosc: 2
```

## Zadanie przekrojowe 1: Metodologia – katalaza i transpiracja roślin

```reveal
title: 'Zadanie 1: Doświadczenie enzymatyczne z katalazą oraz bilans wodny rośliny'
prompt: |
  **Część A.** Uczniowie zbadali wpływ temperatury na aktywność katalazy w bulwie ziemniaka. Do probówki 1 włożyli $2\text{ g}$ surowego ziemniaka, a do probówki 2 włożyli $2\text{ g}$ ziemniaka gotowanego przez $10$ minut w $100\,^\circ\text{C}$ i ostudzonego. Do obu probówek wlali po $5\text{ ml}$ $3\%$ roztworu $\text{H}_2\text{O}_2$ w temperaturze $20\,^\circ\text{C}$. W probówce 1 zaszło intensywne pienienie, a w probówce 2 brak zmian. Sformułuj problem badawczy, wskaż zmienną niezależną oraz uzasadnij, dlaczego gotowany ziemniak ostudzono przed dolaniem $\text{H}_2\text{O}_2$.

  **Część B.** Dwa identyczne ulistnione pędy rośliny wstawiono do potometrów mierzących pobór wody. Zestaw A pozostawiono w nieruchomym powietrzu, a na zestaw B skierowano delikatny strumień powietrza z wentylatora (przy tej samej temperaturze i oświetleniu). Przewidź, w którym zestawie intensywność transpiracji będzie większa, i wyjaśnij mechanizm tego zjawiska.
hint: 'W części A pomyśl o zasadzie jednej zmiennej – gorąca próbka mogłaby przyspieszyć samorzutny rozpad $\text{H}_2\text{O}_2$. W części B zwróć uwagę na warstwę pary wodnej wokół aparatów szparkowych.'
steps:
  - label: 'Część A – problem badawczy i zmienna niezależna'
    eq: '\text{Zmienna niezależna: wstępna obróbka termiczna tkanki (gotowanie w } 100\,^\circ\text{C}\text{)}'
    op: 'Sformułowanie problemu i identyfikacja zmiennej'
    why: 'Poprawny problem badawczy brzmi: „Wpływ wysokiej temperatury (gotowania tkanki) na aktywność katalazy z ziemniaka”.'
  - label: 'Część A – rola ostudzenia próby 2 przed dodaniem substratu'
    eq: 'T_{\text{próba 1}} = T_{\text{próba 2}} = 20\,^\circ\text{C}'
    op: 'Zachowanie stałości zmiennych kontrolowanych'
    why: 'Ostudzenie zapewnia identyczną temperaturę roztworu $\text{H}_2\text{O}_2$ w obu probówkach. Eliminuje to ryzyko, że wysoka temperatura wywoła nieenzymatyczny (termiczny) rozkład $\text{H}_2\text{O}_2$, i dowodzi, że denaturacja katalazy jest nieodwracalna.'
  - label: 'Część B – wpływ ruchu powietrza na transpirację'
    eq: '\text{Wiatr} \longrightarrow \text{usunięcie pary wodnej znad szparek} \longrightarrow \uparrow\Delta\text{stężenia pary} \longrightarrow \uparrow\text{transpiracja}'
    op: 'Wyjaśnienie przyczynowo-skutkowe bilansu wodnego'
    why: 'W zestawie B transpiracja będzie większa, ponieważ ruch powietrza usuwa warstwę wilgotnego powietrza z otoczenia otwartych aparatów szparkowych. Zwiększa to różnicę stężeń pary wodnej między wnętrzem liścia a otoczeniem i przyspiesza dyfuzję wody.'
final: '\text{A: wpływ temperatury na katalazę; B: większa transpiracja w zestawie B (z ruchem powietrza)}'
result: 'W obu zadaniach kluczowa jest jedna zmienna niezależna oraz pełny ciąg przyczynowy (nieodwracalna denaturacja enzymu; szybsza dyfuzja pary wodnej po zwianiu warstwy granicznej).'
```

## Zadanie przekrojowe 2: Budowa płuc a funkcja oraz cechy kodu genetycznego

```reveal
title: 'Zadanie 2: Związek budowy z funkcją w płucach i odporność kodu genetycznego na mutacje'
prompt: |
  **Część A.** Podaj dwie konkretne cechy budowy pęcherzyków płucnych człowieka i dla każdej wykaż, w jaki sposób ułatwia ona wydajną wymianę gazową.

  **Część B.** W pewnej sekwencji kodującej mRNA kodon `GCU` (kodujący alaninę) uległ mutacji punktowej i zmienił się w kodon `GCC`, który również koduje alaninę. Nazwij cechę kodu genetycznego odpowiedzialną za brak zmiany w sekwencji aminokwasów białka oraz wyjaśnij jej znaczenie biologiczne.
hint: 'W części A pamiętaj o grubości bariery dyfuzyjnej, powierzchni i ukrwieniu. W części B odróżnij zdegenerowanie kodu od jego jednoznaczności.'
steps:
  - label: 'Część A – dwie adaptacje pęcherzyków płucnych'
    eq: '\text{Nabłonek jednowarstwowy płaski} \implies \downarrow\text{droga dyfuzji}; \quad \text{liczne pęcherzyki} \implies \uparrow\text{powierzchnia}'
    op: 'Związek struktury pęcherzyków z prawem dyfuzji'
    why: '1) Ściana pęcherzyka zbudowana z cienkiego nabłonka jednowarstwowego płaskiego skraca drogę dyfuzji $\text{O}_2$ i $\text{CO}_2$ do gęstej sieci naczyń włosowatych. 2) Miliony drobnych pęcherzyków tworzą ogromną łączną powierzchnię wymiany gazowej (ok. $70$–$100\text{ m}^2$), a obecność **surfaktantu** obniża napięcie powierzchniowe i zapobiega ich zapadaniu się.'
  - label: 'Część B – cecha kodu genetycznego'
    eq: '\text{GCU} \to \text{Ala}, \quad \text{GCC} \to \text{Ala} \implies \text{kod zdegenerowany}'
    op: 'Rozpoznanie zdegenerowania kodu genetycznego'
    why: '**Zdegenerowanie** oznacza, że jeden aminokwas (z wyjątkiem metioniny i tryptofanu) może być kodowany przez więcej niż jeden kodon (często różniący się trzecią zasadą). Zmniejsza to szkodliwe skutki wielu mutacji punktowych (tzw. mutacji cichych).'
final: '\text{A: cienki nabłonek płaski + ogromna powierzchnia (i surfaktant); B: kod zdegenerowany}'
result: 'Pamiętaj o różnicy: **zdegenerowanie** = jeden aminokwas ma kilka kodonów; **jednoznaczność** = jeden konkretny kodon koduje zawsze wyłącznie jeden aminokwas.'
```

## Zadanie przekrojowe 3: Mapowanie genów sprzężonych w centymorganach

Przypomnijmy krótko: **geny sprzężone** to geny leżące na tym samym chromosomie, które dziedziczą się wspólnie i nie podlegają niezależnej segregacji jak w II prawie Mendla. Podczas mejozy proces **crossing-over** może rozdzielać sprzężone allele i tworzyć gamety rekombinowane. Im dalej od siebie leżą dwa geny na chromosomie, tym większy jest odsetek rekombinantów ($1\%$ rekombinantów odpowiada odległości $1\text{ cM}$ – jednego centymorgana).

```derivation
title: 'Wyznaczanie kolejności trzech genów sprzężonych na chromosomie (teoria Morgana)'
intro: 'W serii krzyżówek testowych u muszki owocowej wyznaczono odsetek rekombinantów między parami sprzężonych genów $A$, $B$ i $C$. Wyniósł on $18\%$ między $A$ i $B$, $7\%$ między $B$ i $C$ oraz $11\%$ między $A$ i $C$. Oblicz odległości w centymorganach ($\text{cM}$) i ustal kolejność genów na chromosomie.'
idea: 'Największa odległość wyznacza parę genów leżących najbardziej na zewnątrz; trzeci gen leży pomiędzy nimi, jeśli suma dwóch mniejszych odległości równa się największej.'
steps:
  - eq: 'd(A, B) = 18\text{ cM}, \quad d(B, C) = 7\text{ cM}, \quad d(A, C) = 11\text{ cM}'
    op: 'Przeliczenie procentu rekombinantów na jednostki mapowe ($1\% = 1\text{ cM}$)'
    why: 'Częstość crossing-over między dwoma genami jest wprost proporcjonalna do dzielącej je odległości na chromosomie.'
  - eq: 'd(A, C) + d(C, B) = 11\text{ cM} + 7\text{ cM} = 18\text{ cM} = d(A, B)'
    op: 'Sprawdzenie addytywności odległości dla wyznaczenia genu środkowego'
    why: 'Skoro odległość $A$–$B$ ($18\text{ cM}$) jest największa i równa sumie odległości $A$–$C$ oraz $C$–$B$, to gen $C$ musi leżeć między $A$ i $B$.'
  - eq: '\text{Kolejność na chromosomie: } A \xleftrightarrow{11\text{ cM}} C \xleftrightarrow{7\text{ cM}} B \quad (\text{lub równoważnie } B - C - A)'
    op: 'Zapisanie mapy genetycznej chromosomu'
    why: 'Kolejność $A - C - B$ oraz $B - C - A$ opisują dokładnie tę samą mapę (chromosom nie ma „lewej” ani „prawej” strony).'
final: 'A - C - B \quad (11\text{ cM} \text{ oraz } 7\text{ cM})'
result: 'Geny leżą na chromosomie w kolejności **$A - C - B$** (lub $B - C - A$), w odległościach $11\text{ cM}$ i $7\text{ cM}$.'
```

## Zadanie przekrojowe 4: PCR, elektroforeza DNA, równowaga populacyjna i przepływ energii

Zanim rozwiążesz to zadanie, rozróżnij dwie podstawowe techniki molekularne. **PCR** (łańcuchowa reakcja polimerazy) służy wyłącznie do wielokrotnego powielenia wybranego odcinka DNA w probówce. **Elektroforeza** nie namnaża DNA, lecz rozdziela gotowe fragmenty w żelu według ich długości w polu elektrycznym.

```reveal
title: 'Zadanie 4: Biotechnologia (PCR i elektroforeza), równanie Hardy-Weinberga i piramida energii'
prompt: |
  **Część A.** Po powieleniu fragmentów DNA metodą **PCR** próbki naniesiono na żel agarozowy do elektroforezy: fragment $X$ ma długość $300\text{ pz}$, a fragment $Y$ ma długość $1200\text{ pz}$. Wskaż kierunek wędrówki DNA w polu elektrycznym oraz określ, który fragment znajdzie się dalej od studzienki startowej.

  **Część B.** W populacji w równowadze genetycznej częstość homozygot recesywnych ($aa$) wynosi $0{,}04$. Oblicz częstość heterozygot ($Aa$) w tej populacji.

  **Część C.** Produkcja pierwotna netto traw na pastwisku wynosi $150\,000\text{ kJ}$. Oblicz przybliżoną energię zgromadzoną przez konsumentów II rzędu (reguła $10\%$).
hint: 'Pamiętaj o ładunku grup fosforanowych w DNA oraz o regule $q^2 \to q \to p \to 2pq$.'
steps:
  - label: 'Część A – zasady elektroforezy DNA'
    eq: '\text{DNA (ładunek ujemny)} \longrightarrow \text{anoda } (+); \quad d(300\text{ pz}) > d(1200\text{ pz})'
    op: 'Kierunek migracji i rozdział według długości fragmentów'
    why: 'Cząsteczki DNA są naładowane ujemnie (grupy fosforanowe), więc wędrują od katody ($-$) do **anody ($+$)**. Krótszy fragment $X$ ($300\text{ pz}$) napotyka mniejszy opór w porach żelu i przemieszcza się szybciej – znajdzie się **dalej od studzienki** niż fragment $Y$.'
  - label: 'Część B – równanie Hardy-Weinberga'
    eq: 'q^2 = 0{,}04 \implies q = 0{,}2 \implies p = 1 - 0{,}2 = 0{,}8'
    op: 'Wyznaczenie częstości alleli $q$ i $p$'
    why: 'Zawsze pierwiastkujemy $q^2$, aby wyznaczyć $q$, a następnie odejmujemy od $1$, aby uzyskać $p$.'
  - label: 'Część B – częstość heterozygot'
    eq: '2pq = 2 \cdot 0{,}8 \cdot 0{,}2 = 0{,}32 = 32\%'
    op: 'Obliczenie $2pq$'
    why: 'Heterozygoty stanowią dokładnie $32\%$ badanej populacji.'
  - label: 'Część C – reguła 10% w przepływie energii'
    eq: 'E_{\text{K I}} = 0{,}10 \cdot 150\,000 = 15\,000\text{ kJ} \implies E_{\text{K II}} = 0{,}10 \cdot 15\,000 = 1\,500\text{ kJ}'
    op: 'Dwukrotne przeniesienie $10\%$ energii netto'
    why: 'Przejście z producentów do konsumentów I rzędu i dalej do konsumentów II rzędu zachowuje łącznie $1\%$ energii wyjściowej.'
final: '\text{A: do anody (+), dalej fragment X; B: } 2pq = 0{,}32; \text{ C: } 1\,500\text{ kJ}'
result: 'Wszystkie trzy obliczenia opierają się na krótkich, pewnych algorytmach, które warto odruchowo sprawdzać w brudnopisie.'
```

## Sprawdź się

```quiz
title: Sprawdź się – metodologia badań i zadania przekrojowe
questions:
  - question: 'Uczeń chce zbadać wpływ stężenia soli kuchennej na tempo kiełkowania nasion rzeżuchy. Który zapis jest poprawną hipotezą badawczą?'
    options:
      - text: 'Wzrost stężenia roztworu soli kuchennej zmniejsza odsetek kiełkujących nasion rzeżuchy.'
        correct: true
      - text: 'Czy stężenie soli kuchennej wpływa na kiełkowanie nasion rzeżuchy?'
        feedback: 'Pytanie to problem badawczy, a nie hipoteza – hipoteza musi być zdaniem twierdzącym.'
      - text: 'Wpływ soli kuchennej na nasiona rzeżuchy.'
        feedback: 'Równoważnik zdania również jest problemem badawczym, ponieważ nie przewiduje kierunku zależności.'
    explanation: 'Hipoteza badawcza to konkretne, weryfikowalne zdanie twierdzące określające przewidywaną zależność między zmienną niezależną a zależną.'
  - question: 'Dlaczego podczas planowania doświadczenia biologicznego próba badawcza i próba kontrolna powinny różnić się wyłącznie jednym czynnikiem?'
    options:
      - text: 'Aby można było jednoznacznie przypisać zaobserwowaną różnicę wyników działaniu jednej konkretnej zmiennej niezależnej.'
        correct: true
      - text: 'Aby przyspieszyć przebieg reakcji chemicznych w obu probówkach.'
        feedback: 'Zasada jednej zmiennej nie służy przyspieszaniu reakcji, lecz poprawności wnioskowania.'
      - text: 'Ponieważ w biologii nie można mierzyć więcej niż jednej cechy organizmu.'
        feedback: 'Można mierzyć wiele zmiennych zależnych, ale aby ustalić przyczynę, zmieniamy w parze prób tylko jedną zmienną niezależną.'
    explanation: 'Zmiana dwóch czynników naraz uniemożliwia rozstrzygnięcie, który z nich wywołał obserwowany skutek.'
  - question: 'W krzyżówce testowej dwóch sprzężonych genów D i E uzyskano łącznie 500 osobników potomnych, z czego 60 było rekombinantami. Jaka jest odległość między genami D i E?'
    options:
      - text: '12 cM.'
        correct: true
      - text: '60 cM.'
        feedback: 'Centymorgany odpowiadają procentowi rekombinantów, a nie ich bezwzględnej liczbie (60 z 500 to 12%).'
      - text: '88 cM.'
        feedback: '88% to odsetek osobników o układach rodzicielskich, nie zrekombinowanych.'
    explanation: 'Udział rekombinantów wynosi (60 / 500) · 100% = 12%, co odpowiada odległości 12 cM.'
  - question: 'Podczas elektroforezy DNA na żelu agarozowym krótsze fragmenty DNA zatrzymują się:'
    options:
      - text: 'bliżej elektrody dodatniej (anody), czyli dalej od studzienki startowej niż fragmenty dłuższe.'
        correct: true
      - text: 'bliżej elektrody ujemnej (katody), tuż przy studzience startowej.'
        feedback: 'Tuż przy studzience zatrzymują się najdłuższe, najwolniej przeciskające się przez żel fragmenty DNA.'
      - text: 'w tym samym miejscu co fragmenty długie, ponieważ wszystkie mają ten sam stosunek ładunku do masy.'
        feedback: 'Stały stosunek ładunku do masy sprawia, że o szybkości w porowatym żelu decyduje właśnie długość cząsteczki.'
    explanation: 'Ujemnie naładowany DNA płynie ku anodzie (+), a sitowa struktura żelu słabiej hamuje krótkie odcinki.'
```

## Podsumowanie

- **Metodologia:** problem badawczy nie przesądza wyniku, hipoteza jest zdaniem twierdzącym, zmienna niezależna to czynnik zmieniany, zmienna zależna to mierzony wynik, a próba kontrolna stanowi punkt odniesienia przy zachowaniu jednej zmiennej.
- **Styl maturalny:** w pytaniach typu „Wyjaśnij” i „Wykaż związek” zawsze zapisuj kompletny ciąg **cecha/przyczyna → mechanizm → skutek**, a przy poleceniu „Porównaj” odnoś się wyraźnie do obu porównywanych obiektów.
- **Algorytmy obliczeniowe:** $1\%$ rekombinantów $= 1\text{ cM}$ (mapowanie Morgana), $q^2 \to q \to p \to 2pq$ (równowaga populacyjna) oraz $PPN = PPB - R$ i reguła $10\%$ (przepływ energii).
- Kolejny krok to samodzielne rozwiązanie pełnego próbnego arkusza maturalnego w ostatniej lekcji kursu.
