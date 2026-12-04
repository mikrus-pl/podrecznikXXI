---
title: "Sprawdzian: zjawiska cieplne"
requirements: ["IV.1", "IV.2", "IV.3", "IV.4", "IV.5", "IV.6", "IV.7"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz rozumienie temperatury, równowagi termicznej i związku temperatury z ruchem cząsteczek,'
  - 'przeliczysz temperatury między skalą Celsjusza a skalą Kelvina i wyznaczysz różnice temperatur,'
  - 'wyjaśnisz działanie przewodnictwa, izolacji cieplnej i konwekcji w konkretnych sytuacjach z życia,'
  - 'rozpoznasz przemiany stanów skupienia i zinterpretujesz stałą temperaturę podczas topnienia oraz wrzenia.'
keywords: [sprawdzian, zjawiska cieplne, temperatura, równowaga termiczna, skala Kelvina, energia wewnętrzna, przewodnictwo cieplne, izolacja cieplna, konwekcja, topnienie, wrzenie, sublimacja, resublimacja]
---

## Instrukcja do sprawdzianu

Ten sprawdzian pozwala uczciwie sprawdzić opanowanie całego rozdziału „Zjawiska cieplne”. Przeznacz na niego **45 minut**. Przygotuj kartkę w kratkę, długopis oraz – jeśli chcesz – prosty kalkulator.

Sprawdzian składa się z dwóch części (łącznie **20 punktów**):

- **Część I – test zamknięty (8 pytań, po 1 punkcie = 8 punktów):** każde pytanie ma dokładnie jedną poprawną odpowiedź i sprawdza inny element rozdziału.
- **Część II – zadania otwarte i obliczeniowe (4 zadania, po 3 punkty = 12 punktów):** każde zadanie ma ukrytą podpowiedź oraz pełne rozwiązanie krok po kroku wraz z punktacją. Najpierw zapisz własne rozwiązanie na kartce, a dopiero potem kliknij „Pokaż rozwiązanie”.

```callout
kind: wskazowka
title: Jak zdobyć komplet punktów w zadaniach opisowych?
text: 'W zadaniach otwartych nie zatrzymuj się na samej nazwie zjawiska. Zawsze dopisz krótkie **„dlaczego?”** na poziomie cząsteczek: czy poruszają się szybciej, czy zderzają się z sąsiadami, czy zmienia się gęstość płynu i działa siła wyporu, albo czy dostarczane ciepło rozrywa wiązania między cząsteczkami.'
```

## Część I: Test zamknięty

Rozwiąż 8 pytań jednokrotnego wyboru (po 1 punkcie za każdą poprawną odpowiedź).

```quiz
title: Test zamknięty – zjawiska cieplne (8 pkt)
questions:
  - question: 'Ola włożyła metalową łyżkę o temperaturze $20\ ^\circ\text{C}$ do miski z gorącą zupą o temperaturze $65\ ^\circ\text{C}$ i zostawiła ją w środku. Kiedy między łyżką a zupą ustali się stan równowagi termicznej?'
    options:
      - text: 'Gdy łyżka odbierze zupie całe ciepło i zupa zamarznie.'
        feedback: 'Ciepło płynie z zupy do łyżki tylko do momentu wyrównania temperatur – zupa nie może oddać więcej energii, niż wynika z osiągnięcia wspólnej temperatury.'
      - text: 'Gdy łyżka i zupa osiągną jednakową temperaturę i ustanie sumaryczny przepływ ciepła między nimi.'
        correct: true
      - text: 'W chwili, gdy łyżka osiągnie dokładnie połowę temperatury zupy, czyli $32{,}5\ ^\circ\text{C}$.'
        feedback: 'Wspólna temperatura zależy od obu ciał i zwykle nie jest połową temperatury gorętszego z nich; liczy się samo wyrównanie temperatur.'
      - text: 'Gdy cząsteczki łyżki całkowicie przestaną się poruszać.'
        feedback: 'Cząsteczki poruszają się nieustannie w każdej temperaturze powyżej zera bezwzględnego.'
    explanation: 'Stan równowagi termicznej oznacza, że stykające się ciała mają jednakową temperaturę, więc nie zachodzi już między nimi sumaryczny przepływ ciepła.'
  - question: 'Ciekły azot wrze w temperaturze $77{,}15\ \text{K}$. Ile wynosi ta temperatura w skali Celsjusza?'
    options:
      - text: '$350{,}3\ ^\circ\text{C}$'
        feedback: 'Aby przejść z kelwinów na stopnie Celsjusza, odejmujemy $273{,}15$, a nie dodajemy.'
      - text: '$196\ ^\circ\text{C}$'
        feedback: 'Uwaga na znak minus! Temperatura $77{,}15\ \text{K}$ jest znacznie niższa niż $273{,}15\ \text{K}$ ($0\ ^\circ\text{C}$), więc w stopniach Celsjusza musi być ujemna.'
      - text: '$-77{,}15\ ^\circ\text{C}$'
        feedback: 'Skala Kelvina jest przesunięta względem Celsjusza o $273{,}15$, a nie tylko odwrócona znakiem.'
      - text: '$-196\ ^\circ\text{C}$'
        correct: true
    explanation: |
      Korzystamy ze związku $t[^\circ\text{C}] = T[\text{K}] - 273{,}15$:

      $$
      t = 77{,}15 - 273{,}15 = -196\ ^\circ\text{C}
      $$
  - question: 'W małej szklance i w pełnej wannie znajduje się woda o tej samej temperaturze $35\ ^\circ\text{C}$. Które porównanie jest poprawne?'
    options:
      - text: 'Średnia energia kinetyczna pojedynczej cząsteczki jest taka sama w obu naczyniach, ale energia wewnętrzna wody w wannie jest znacznie większa.'
        correct: true
      - text: 'W wannie zarówno temperatura, jak i średnia energia kinetyczna cząsteczek są znacznie większe niż w szklance.'
        feedback: 'Oba naczynia mają dokładnie tę samą temperaturę $35\ ^\circ\text{C}$, więc średnia energia kinetyczna pojedynczej cząsteczki jest w nich taka sama.'
      - text: 'Energia wewnętrzna wody w szklance i w wannie jest taka sama, bo woda ma tę samą temperaturę.'
        feedback: 'Energia wewnętrzna to suma energii wszystkich cząsteczek – wanna zawiera ich znacznie więcej niż szklanka.'
      - text: 'W szklance cząsteczki poruszają się szybciej, ponieważ mają mniej miejsca.'
        feedback: 'Średnią energię kinetyczną ruchu chaotycznego cząsteczek określa temperatura, a ta jest identyczna w obu naczyniach.'
    explanation: 'Temperatura wyznacza średnią energię kinetyczną pojedynczej cząsteczki (tu jest taka sama), natomiast energia wewnętrzna jest sumą energii wszystkich cząsteczek – a tych jest w wannie nieporównywalnie więcej.'
  - question: 'W której sytuacji energia wewnętrzna ciała wzrasta przede wszystkim wskutek wykonania pracy mechanicznej, a nie przekazania ciepła od cieplejszego ciała?'
    options:
      - text: 'Zimna woda w garnku nagrzewa się nad płomieniem palnika.'
        feedback: 'Nad palnikiem energia dociera do wody w postaci ciepła z gorących spalin i rozgrzanego dna.'
      - text: 'Zmarznięte dłonie ogrzewają się po objęciu gorącego kubka z herbatą.'
        feedback: 'Tu energia przepływa z cieplejszego kubka do chłodniejszych dłoni w postaci ciepła (przewodnictwo).'
      - text: 'Metalowe wiertło silnie się rozgrzewa podczas wiercenia otworu w twardym drewnie.'
        correct: true
      - text: 'Masło wyjęte z lodówki mięknie na blacie w ciepłej kuchni.'
        feedback: 'Masło pobiera ciepło od cieplejszego powietrza i blatu kuchennego.'
    explanation: 'Podczas wiercenia silnik wykonuje pracę przeciw sile tarcia między wiertłem a drewnem – w ten sposób rośnie energia wewnętrzna i temperatura wiertła.'
  - question: 'Kuba włożył jednocześnie do gorącej wody dwie jednakowej długości łyżki: stalową i drewnianą. Po minucie uchwyt stalowej łyżki był gorący, a drewnianej pozostał chłodny. Co najlepiej wyjaśnia tę różnicę?'
    options:
      - text: 'Drewno miało na początku niższą temperaturę niż stal.'
        feedback: 'Przed włożeniem do wody obie łyżki leżały w tym samym pomieszczeniu, więc miały jednakową temperaturę.'
      - text: 'Przez stalową łyżkę zachodzi szybka konwekcja, a przez drewnianą nie.'
        feedback: 'Konwekcja nie zachodzi w ciałach stałych – ani w stali, ani w drewnie.'
      - text: 'Gorąca woda przekazuje energię wyłącznie metalom.'
        feedback: 'Woda przekazuje energię obu łyżkom, lecz drewno transportuje ją wzdłuż uchwytu bardzo powoli.'
      - text: 'Stal jest dobrym przewodnikiem ciepła i szybko przekazuje energię wzdłuż uchwytu, a drewno jest izolatorem cieplnym.'
        correct: true
    explanation: 'Metale (takie jak stal) szybko przewodzą energię dzięki drganiom atomów i swobodnym elektronom, natomiast drewno (pełne drobnych porów z powietrzem) bardzo silnie spowalnia przewodnictwo cieplne.'
  - question: 'Nad rozgrzanym grzejnikiem w pokoju powstaje strumień powietrza unoszący się ku górze. Dlaczego ogrzane powietrze porusza się w górę?'
    options:
      - text: 'Ponieważ ciepło jest lekką substancją, która samoistnie przyciąga powietrze do sufitu.'
        feedback: 'Ciepło nie jest substancją, lecz energią przekazywaną między ciałami.'
      - text: 'Ponieważ ogrzane powietrze rozszerza się, jego gęstość maleje, więc chłodniejsze i gęstsze powietrze wypycha je w górę siłą wyporu.'
        correct: true
      - text: 'Ponieważ ogrzane cząsteczki powietrza przestają być przyciągane przez Ziemię.'
        feedback: 'Grawitacja działa na wszystkie cząsteczki tak samo – unoszenie wywołuje większa od ciężaru siła wyporu.'
      - text: 'Ponieważ powietrze świetnie przewodzi ciepło wyłącznie w kierunku pionowym.'
        feedback: 'Powietrze jest słabym przewodnikiem ciepła, a w pokoju ciepło roznosi głównie konwekcja.'
    explanation: 'Ogrzane powietrze zwiększa objętość i ma mniejszą gęstość niż chłodniejsze otoczenie, więc zgodnie z prawem Archimedesa zostaje wypchnięte w górę – tak powstaje prąd konwekcyjny.'
  - question: 'W mroźny, bezchmurny poranek para wodna z powietrza tworzy na bardzo zimnych źdźbłach trawy biały szron – bezpośrednio w postaci kryształków lodu, z pominięciem stanu ciekłego. Jak nazywa się ta przemiana i co dzieje się z ciepłem?'
    options:
      - text: 'sublimacja – para wodna pobiera ciepło z otoczenia'
        feedback: 'Sublimacja to przejście w odwrotną stronę: ze stanu stałego w gazowy.'
      - text: 'krzepnięcie – woda oddaje ciepło do otoczenia'
        feedback: 'Krzepnięcie to zamiana cieczy w ciało stałe, a szron powstaje bezpośrednio z gazu (pary wodnej).'
      - text: 'resublimacja – para wodna oddaje ciepło do otoczenia'
        correct: true
      - text: 'skraplanie – para wodna pobiera ciepło z otoczenia'
        feedback: 'Skraplanie prowadzi do powstania ciekłej rosy, a ponadto oddaje ciepło, nie pobiera.'
    explanation: 'Bezpośrednie przejście gazu w ciało stałe to resublimacja. Ponieważ cząsteczki przechodzą ze swobodnego gazu do uporządkowanego kryształu, oddają ciepło otoczeniu.'
  - question: 'Woda w garnku na kuchence wrze w temperaturze $100\ ^\circ\text{C}$. Palnik nadal grzeje z tą samą mocą, a w garnku wciąż jest woda. Co dzieje się z jej temperaturą i na co zużywana jest dostarczana energia?'
    options:
      - text: 'Temperatura pozostaje stała ($100\ ^\circ\text{C}$), bo dostarczane ciepło zużywa się na zrywanie wiązań między cząsteczkami cieczy i zamianę wody w parę.'
        correct: true
      - text: 'Temperatura rośnie coraz wyżej ponad $100\ ^\circ\text{C}$, bo cząsteczki cały czas dostają energię z palnika.'
        feedback: 'Przy normalnym ciśnieniu podczas wrzenia czystej wody termometr zatrzymuje się na $100\ ^\circ\text{C}$ aż do wyparowania cieczy.'
      - text: 'Temperatura spada poniżej $100\ ^\circ\text{C}$, bo para wodna zabiera z garnka całe ciepło.'
        feedback: 'Palnik stale dostarcza energię potrzebną do parowania w całej objętości, więc temperatura utrzymuje się na poziomie $100\ ^\circ\text{C}$.'
      - text: 'Temperatura nie rośnie, ponieważ woda w $100\ ^\circ\text{C}$ przestaje pobierać ciepło od palnika.'
        feedback: 'Woda nadal pobiera ciepło od palnika – inaczej wrzenie natychmiast by ustało.'
    explanation: 'Podczas wrzenia energia dostarczana z palnika służy do pokonania sił przyciągania między cząsteczkami cieczy, a nie do zwiększania ich średniej energii kinetycznej – dlatego wskazanie termometru pozostaje stałe.'
```

## Część II: Zadania otwarte i obliczeniowe

Rozwiąż poniższe cztery zadania na kartce. Przy każdym zadaniu sprawdzisz potem pełne rozwiązanie i przyznasz sobie punkty.

```reveal
title: Zadanie 1 (3 pkt) – Przeliczanie temperatur i różnica temperatur
prompt: |
  Wykonaj obliczenia, przyjmując dokładną zależność między skalami ($273{,}15$):

  - **a)** W chłodny jesienny dzień termometr za oknem wskazał $t_1 = 7\ ^\circ\text{C}$. Wyraź tę temperaturę w kelwinach.
  - **b)** Na stacji badawczej na Antarktydzie zmierzono temperaturę powietrza $T_2 = 235{,}15\ \text{K}$. Wyraź tę temperaturę w stopniach Celsjusza.
  - **c)** Zimą w pokoju Oli było $t_{\text{pok}} = 21\ ^\circ\text{C}$, a na dworze $t_{\text{zew}} = -5\ ^\circ\text{C}$. Oblicz różnicę tych temperatur w stopniach Celsjusza oraz w kelwinach.
hint: 'Przechodząc z $^\circ\text{C}$ na $\text{K}$, dodaj $273{,}15$; przechodząc z $\text{K}$ na $^\circ\text{C}$, odejmij $273{,}15$. W podpunkcie c) pamiętaj, że $1\ \text{K}$ ma taką samą szerokość jak $1\ ^\circ\text{C}$, więc $\Delta T = \Delta t$.'
intro: 'Dane: a) $t_1 = 7\ ^\circ\text{C}$; b) $T_2 = 235{,}15\ \text{K}$; c) $t_{\text{pok}} = 21\ ^\circ\text{C}$, $t_{\text{zew}} = -5\ ^\circ\text{C}$. Szukane: $T_1$, $t_2$, $\Delta t$ oraz $\Delta T$.'
parts:
  - label: 'a) Przeliczenie $7\ ^\circ\text{C}$ na kelwiny'
    task: 'T_1 = t_1 + 273{,}15'
    idea: 'Zero bezwzględne ($0\ \text{K}$) leży $273{,}15$ działki poniżej $0\ ^\circ\text{C}$, więc aby przejść na skalę Kelvina, dodajemy $273{,}15$.'
    steps:
      - eq: 'T_1 = 7 + 273{,}15'
        op: 'Dodajemy liczby i dopisujemy jednostkę $\text{K}$'
        why: 'Przy kelwinach nie piszemy kółka stopnia – poprawny zapis to $280{,}15\ \text{K}$.'
      - eq: 'T_1 = 280{,}15\ \text{K}'
    final: '7\ ^\circ\text{C} = 280{,}15\ \text{K}'
  - label: 'b) Przeliczenie $235{,}15\ \text{K}$ na stopnie Celsjusza'
    task: 't_2 = T_2 - 273{,}15'
    idea: 'Aby wrócić na skalę Celsjusza, odejmujemy $273{,}15$. Skoro $235{,}15 < 273{,}15$, temperatura na Antarktydzie jest poniżej zera Celsjusza.'
    steps:
      - eq: 't_2 = 235{,}15 - 273{,}15'
        op: 'Odejmujemy mniejszą liczbę od większej i wpisujemy znak minus'
        why: 'Części dziesiętne $0{,}15$ się znoszą, a $273 - 235 = 38$, więc wynik wynosi równo $-38\ ^\circ\text{C}$.'
      - eq: 't_2 = -38\ ^\circ\text{C}'
    final: '235{,}15\ \text{K} = -38\ ^\circ\text{C}'
  - label: 'c) Różnica temperatur w obu skalach'
    task: '\Delta t = t_{\text{pok}} - t_{\text{zew}}'
    idea: 'Odejmujemy niższą temperaturę od wyższej, pamiętając o znaku minus przed $-5\ ^\circ\text{C}$, a następnie korzystamy z równości działek obu skal ($\Delta T = \Delta t$).'
    steps:
      - eq: '\Delta t = 21\ ^\circ\text{C} - (-5\ ^\circ\text{C})'
        op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
        why: 'Od $-5\ ^\circ\text{C}$ do $0\ ^\circ\text{C}$ brakuje $5$ stopni, a od $0\ ^\circ\text{C}$ do $21\ ^\circ\text{C}$ jeszcze $21$ stopni – łącznie $26$ stopni.'
      - eq: '\Delta t = 21\ ^\circ\text{C} + 5\ ^\circ\text{C} = 26\ ^\circ\text{C}'
        op: 'Wyrażamy tę samą różnicę w kelwinach'
        why: 'Skale Celsjusza i Kelvina różnią się tylko stałym przesunięciem o $273{,}15$, które przy odejmowaniu się znosi: $294{,}15\ \text{K} - 268{,}15\ \text{K} = 26\ \text{K}$.'
      - eq: '\Delta T = \Delta t = 26\ \text{K}'
    final: '\Delta t = 26\ ^\circ\text{C}, \quad \Delta T = 26\ \text{K}'
result: '**Odpowiedź:** a) $280{,}15\ \text{K}$; b) $-38\ ^\circ\text{C}$; c) różnica temperatur wynosi $26\ ^\circ\text{C}$, czyli $26\ \text{K}$. **Punktacja:** po $1\ \text{pkt}$ za każdy poprawnie rozwiązany podpunkt z właściwą jednostką (bez znaku stopnia przy kelwinach).'
```

```reveal
title: Zadanie 2 (3 pkt) – Kubek herbaty, jezioro i pompka rowerowa
prompt: |
  - **a)** Porównaj kubek gorącej herbaty ($85\ ^\circ\text{C}$) z dużym, chłodnym jeziorem ($10\ ^\circ\text{C}$). W którym z tych ciał cząsteczki wody mają większą **średnią energię kinetyczną**, a które ciało ma znacznie większą **energię wewnętrzną**? Uzasadnij odpowiedź.
  - **b)** Podczas energicznego pompowania koła rowerowego ręczną pompką jej dolna część wyraźnie się nagrzewa, choć w pobliżu nie ma żadnego źródła ciepła. Wyjaśnij, w jaki sposób wzrosła energia wewnętrzna powietrza i pompki oraz co stało się z ruchem cząsteczek.
hint: 'W podpunkcie a) odróżnij energię przypadającą średnio na jedną cząsteczkę od sumy energii wszystkich cząsteczek. W podpunkcie b) przypomnij sobie dwa sposoby zmiany energii wewnętrznej.'
answer: |
  - **a) Kubek herbaty a jezioro (1,5 pkt):**
    - Większą **średnią energię kinetyczną** mają cząsteczki w **kubku gorącej herbaty**, ponieważ ma ona wyższą temperaturę ($85\ ^\circ\text{C} > 10\ ^\circ\text{C}$), a temperatura jest miarą średniej energii kinetycznej chaotycznego ruchu cząsteczek.
    - Znacznie większą **energię wewnętrzną** ma **chłodne jezioro**, ponieważ energia wewnętrzna to **suma** energii kinetycznych i potencjalnych **wszystkich** cząsteczek tworzących ciało. Jezioro zawiera miliardy razy więcej cząsteczek wody niż mały kubek, więc suma ich energii jest nieporównywalnie większa mimo niższej temperatury.
  - **b) Nagrzewanie pompki rowerowej (1,5 pkt):**
    - Naciskając tłok pompki, wykonujesz **pracę mechaniczną** nad sprężanym powietrzem (oraz pokonujesz tarcie tłoka o ścianki cylindra).
    - Ta praca powoduje **wzrost energii wewnętrznej** bez dostarczania ciepła z zewnątrz: poruszający się tłok uderza w cząsteczki powietrza i je rozpędza.
    - Rośnie średnia energia kinetyczna cząsteczek powietrza, więc rośnie jego temperatura; szybkie cząsteczki gazu (oraz tarcie tłoka) przekazują energię ściankom pompki, przez co pompka staje się ciepła.

  **Punktacja:** $0{,}5\ \text{pkt}$ za poprawne wskazanie i uzasadnienie dla kubka + $1\ \text{pkt}$ za poprawne wskazanie i uzasadnienie dla jeziora; $1{,}5\ \text{pkt}$ za wskazanie pracy mechanicznej jako sposobu zmiany energii wewnętrznej oraz opis przyspieszenia ruchu cząsteczek.
```

```reveal
title: Zadanie 3 (3 pkt) – Termos, grzejnik pod oknem i mokra skóra na wietrze
prompt: |
  Wyjaśnij fizycznie, odwołując się do konkretnych zjawisk cieplnych i zachowania cząsteczek, dlaczego:

  - **a)** dobry **termos** ma podwójne ścianki z próżnią w środku oraz korek z tworzywa sztucznego,
  - **b)** **grzejnik** w pokoju montuje się nisko pod oknem, a nie przy suficie,
  - **c)** po wyjściu z wody na wietrzną plażę odczuwasz **wyraźny chłód**, nawet gdy powietrze ma temperaturę $25\ ^\circ\text{C}$.
hint: 'W a) zastanów się, czego potrzebują przewodnictwo i konwekcja, żeby mogły zachodzić. W b) pomyśl o gęstości ogrzanego powietrza i sile wyporu. W c) przypomnij sobie, co dzieje się z ciepłem podczas parowania i jaką rolę gra wiatr.'
answer: |
  - **a) Termos (1 pkt):** Między podwójnymi ściankami znajduje się **próżnia** (praktycznie brak cząsteczek gazu). Bez cząsteczek nie może zachodzić ani **przewodnictwo cieplne** (brak sąsiednich cząsteczek przekazujących sobie drgania), ani **konwekcja** (brak gazu, który mógłby krążyć). Korek z tworzywa sztucznego jest **izolatorem cieplnym** (bardzo słabo przewodzi ciepło) i szczelnie blokuje ucieczkę ciepłego powietrza oraz pary w górę. (Lustrzana powierzchnia wewnętrznych ścianek dodatkowo ogranicza ucieczkę ciepła przez promieniowanie.)
  - **b) Grzejnik pod oknem (1 pkt):** Powietrze ogrzane przy grzejniku rozszerza się, jego **gęstość maleje**, więc chłodniejsze, gęstsze powietrze z otoczenia wypycha je w górę **siłą wyporu**. Powstaje **prąd konwekcyjny**: ciepłe powietrze unosi się przy chłodnej szybie okiennej, miesza się z zimnym powietrzem z okolic okna, rozchodzi po pokoju, stygnie, zagęszcza się i opada z powrotem w dół. Gdyby grzejnik wisiał pod sufitem, warstwa ciepłego powietrza zatrzymałaby się u góry, a przy podłodze pozostałoby zimno.
  - **c) Mokra skóra na wietrze (1 pkt):** Woda na skórze **paruje** – z jej powierzchni uciekają najszybsze cząsteczki, dlatego średnia energia kinetyczna cząsteczek pozostałej wody maleje. Ochłodzona warstwa wody **pobiera ciepło** z Twojej skóry i ją chłodzi. **Wiatr** stale zdmuchuje unoszącą się parę wodną znad skóry, dzięki czemu parowanie zachodzi znacznie szybciej, a skóra traci energię dużo intensywniej niż w bezwietrzny dzień.

  **Punktacja:** po $1\ \text{pkt}$ za każdy podpunkt zawierający poprawną nazwę zjawiska oraz wyjaśnienie mechanizmu.
```

```reveal
title: Zadanie 4 (3 pkt) – Podgrzewanie lodu od −12 °C do wrzenia wody
prompt: |
  Na lekcji wyjęto z zamrażarki pokruszony lód o temperaturze $-12\ ^\circ\text{C}$, wsypano go do zlewki i ogrzewano równomiernie nad palnikiem przy normalnym ciśnieniu atmosferycznym. Co 2 minuty zapisywano wskazanie termometru:

  | czas ogrzewania [min] | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 22 |
  |---|---|---|---|---|---|---|---|---|---|---|---|---|
  | temperatura [$^\circ\text{C}$] | $-12$ | $0$ | $0$ | $0$ | $0$ | $18$ | $40$ | $62$ | $84$ | $100$ | $100$ | $100$ |

  1. Wskaż **dwa przedziały czasu** z tabeli, w których temperatura stoi w miejscu, i podaj nazwy przemian stanów skupienia zachodzących w tych przedziałach.
  2. W jakim stanie (lub stanach) skupienia znajduje się substancja w zlewce w **6. minucie** oraz w **14. minucie** pomiaru?
  3. Wyjaśnij na poziomie cząsteczek, dlaczego w przedziałach stałej temperatury termometr nie pokazuje wzrostu, mimo że palnik bez przerwy dostarcza ciepło.
hint: 'Odszukaj w dolnym wierszu tabeli powtarzające się jednakowe wartości temperatury. Pamiętaj, na co idzie energia podczas zmiany stanu skupienia.'
answer: |
  1. **Dwa przedziały stałej temperatury (1 pkt):**
     - od **2. do 8. minuty** (stała temperatura $0\ ^\circ\text{C}$) – zachodzi **topnienie** lodu,
     - od **18. do 22. minuty** (stała temperatura $100\ ^\circ\text{C}$) – zachodzi **wrzenie** wody.
  2. **Stany skupienia w wybranych chwilach (1 pkt):**
     - w **6. minucie** lód jest w trakcie topnienia, więc w zlewce znajdują się jednocześnie **ciało stałe (lód) i ciecz (woda)**,
     - w **14. minucie** temperatura wynosi $62\ ^\circ\text{C}$ (między $0\ ^\circ\text{C}$ a $100\ ^\circ\text{C}$), więc cały lód już się stopił, a woda jeszcze nie wrze – w zlewce jest **ciecz (ciekła woda)**.
  3. **Dlaczego termometr stoi w miejscu? (1 pkt):** Podczas topnienia i wrzenia cała energia dostarczana w postaci ciepła przez palnik zużywana jest na **osłabianie i zrywanie wiązań (sił przyciągania) między cząsteczkami**, aby mogły one zmienić ułożenie (z kryształu w ciecz albo z cieczy w gaz). Dopóki trwa przemiana, nie rośnie **średnia energia kinetyczna** chaotycznego ruchu cząsteczek – a ponieważ właśnie ona decyduje o temperaturze, wskazanie termometru pozostaje stałe.

  **Punktacja:** po $1\ \text{pkt}$ za pełną odpowiedź na każde z trzech pytań.
```

## Podsumowanie

Policz swoje punkty z obu części (maksymalnie **20 punktów**) i sprawdź, na jakim etapie jesteś:

- **17–20 punktów:** Świetny wynik – pewnie łączysz obraz cząsteczkowy z codziennymi zjawiskami cieplnymi i sprawnie przeliczasz temperatury między skalami.
- **12–16 punktów:** Dobre podstawy! Zobacz, w których pytaniach pojawiły się drobne potknięcia, i odśwież tylko wybrane lekcje poniżej.
- **Poniżej 12 punktów:** Warto spokojnie wrócić do mapy pojęć i powtórzyć słabsze zagadnienia krok po kroku – poniższa ściągawka poprowadzi Cię prosto do odpowiedniego tematu.

### Co warto powtórzyć? Linki do lekcji

- Przeliczanie $^\circ\text{C} \leftrightarrow \text{K}$, różnica temperatur i równowaga termiczna – wróć do lekcji [Temperatura, równowaga termiczna oraz skale Celsjusza i Kelvina](/lekcja/pp2025-sp-7-fizyka/temperatura-i-skale-temperatur).
- Temperatura a energia wewnętrzna, zmiana energii przez pracę i ciepło – wróć do lekcji [Energia wewnętrzna: jak praca i ciepło rozpędzają cząsteczki?](/lekcja/pp2025-sp-7-fizyka/energia-wewnetrzna-praca-i-cieplo).
- Przewodniki, izolatory, termos i zagadka płytek oraz dywanu – wróć do lekcji [Przewodnictwo cieplne i izolacja](/lekcja/pp2025-sp-7-fizyka/przewodnictwo-cieplne-i-izolacja).
- Prądy konwekcyjne, grzejnik pod oknem, gęstość i siła wyporu – wróć do lekcji [Konwekcja w cieczach i gazach](/lekcja/pp2025-sp-7-fizyka/konwekcja-w-cieczach-i-gazach).
- Topnienie, krzepnięcie i stała temperatura $0\ ^\circ\text{C}$ – wróć do lekcji [Topnienie i krzepnięcie](/lekcja/pp2025-sp-7-fizyka/topnienie-i-krzepniecie).
- Parowanie, wrzenie, skraplanie, sublimacja i resublimacja – wróć do lekcji [Parowanie, wrzenie, skraplanie, sublimacja i resublimacja](/lekcja/pp2025-sp-7-fizyka/parowanie-wrzenie-skraplanie-sublimacja).
- Wszystkie tabele, mity i fiszki w jednym miejscu – zajrzyj do lekcji [Powtórka: zjawiska cieplne](/lekcja/pp2025-sp-7-fizyka/powtorka-zjawiska-cieplne).

Po zakończeniu rozdziału „Zjawiska cieplne” potrafisz:

- posługiwać się pojęciami **temperatury** i **równowagi termicznej** oraz przeliczać temperatury i ich różnice między skalami **Celsjusza i Kelvina**,
- odróżniać **temperaturę**, **energię wewnętrzną** i **ciepło** oraz wskazywać zmiany energii wewnętrznej przez **pracę** i **ciepło**,
- wyjaśniać mechanizm **przewodnictwa cieplnego**, **izolacji cieplnej** oraz **konwekcji** w codziennych urządzeniach i przyrodzie,
- nazywać wszystkie **sześć przemian stanów skupienia** i uzasadniać **stałą temperaturę podczas topnienia i wrzenia** na poziomie oddziaływań między cząsteczkami.
