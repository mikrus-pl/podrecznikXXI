---
title: "Powtórka i sprawdzian: roztwory wodne"
requirements: ["4.1", "4.2", "4.3", "4.4", "4.5"]
minutes: 45
status: szkic
goals:
  - 'utrwalisz w jednym miejscu najważniejsze wzory, modele i pułapki z całego rozdziału o roztworach wodnych i rozpuszczalności,'
  - 'rozwiążesz osiem zróżnicowanych zadań otwartych i obliczeniowych obejmujących wszystkie tematy rozdziału,'
  - 'sprawdzisz swoją gotowość na przekrojowym teście końcowym i zidentyfikujesz tematy warte krótkiej powtórki.'
keywords: [sprawdzian, powtórka, roztwory wodne, model drobinowy, stężenie procentowe, rozcieńczanie, zatężanie, rozpuszczalność, krzywa rozpuszczalności]
---

## Ściągawka z całego Rozdziału 1

Zanim rozpoczniesz sprawdzian, rzuć okiem na zwięzłe podsumowanie najważniejszych tematów rozdziału o roztworach wodnych:

| Obszar | Najważniejsza zasada lub wzór | Na co uważać? |
| :--- | :--- | :--- |
| **Model drobinowy** | Rozpuszczanie to zjawisko fizyczne: drobiny cukru/etanolu rozpraszają się równomiernie między drobinami wody. Przy rozcieńczaniu łączna liczba drobin substancji **nie zmienia się**, rosną odstępy między nimi. | Rysuj równomierne rozłożenie drobin po wymieszaniu oraz **tę samą liczbę** drobin substancji przed i po dolaniu wody! |
| **Stężenie procentowe i laboratorium** | $m_r = m_s + m_{\text{rozp}}$, $\quad c_p = \frac{m_s}{m_r} \cdot 100\%$, $\quad d_{\text{wody}} = 1\ \text{g/cm}^3$ | $20\%$ to $20\ \text{g}$ soli + **$80\ \text{g}$ wody** (razem $100\ \text{g}$), a nie $100\ \text{g}$ wody! W cylindrze odczytuj **menisk dolny**. |
| **Rozcieńczanie i zatężanie** | Tabelka **przed / zmiana / po**: dolewanie lub odparowanie wody zmienia tylko $m_r$ ($m_s$ stałe); dosypanie substancji zwiększa **oba**: $m_s$ i $m_r$. | Przy dosypywaniu substancji dodaj jej masę i do licznika, i do mianownika! |
| **Wyznaczanie rozpuszczalności** | Metoda 1 (odparowanie): $m_s = m_3 - m_1$, $m_{\text{wody}} = m_2 - m_3$. Metoda 2 (nadmiar i sączenie): $m_s = m_{\text{wsyp}} - m_{\text{osadu}}$. Potem $R = \frac{m_s}{m_{\text{wody}}} \cdot 100\ \text{g}$. | Susz do stałej masy, studź parownicę przed ważeniem, osad spłukuj **przesączem**, a nie czystą wodą! |
| **Krzywe rozpuszczalności** | Punkt **pod krzywą** = nienasycony, **na krzywej** = nasycony, **nad krzywą** = nasycony + osad. Schładzanie wywołuje **krystalizację**. | Zawsze sprawdź, czy w zadaniu jest $100\ \text{g}$ wody, czy inna masa (np. $50\ \text{g}$ lub $200\ \text{g}$)! |
| **Most $R \leftrightarrow c_p$** | Dla roztworu nasyconego: $m_r = 100 + R$, więc $c_p = \frac{R}{100 + R} \cdot 100\%$. Dla dowolnej porcji użyj proporcji ze wzorcowych $(100 + R)\ \text{g}$. | Liczba $c_p$ (w $\%$) jest zawsze **mniejsza** od liczby $R$ (w $\text{g}/100\ \text{g}$ wody)! |

## Rozgrzewka przed sprawdzianem

```scene
model: chemia/stezenie-procentowe
title: 'Przypomnij i sprawdź: stężenie, rozcieńczanie, zatężanie'
caption: 'Pytanie w jednym kroku, odpowiedź w następnym. Górny pasek – roztwór przed zmianą, dolny – po zmianie.'
height: 440
params: { skala: 320 }
steps:
  - title: 'Pytanie 1'
    text: 'W zlewce jest 40 g cukru i 160 g wody. Ile waży roztwór i jakie ma stężenie procentowe? Policz, zanim przejdziesz dalej.'
    state: { ms: 40, woda: 160, dolej: 0, odparuj: 0, dosyp: 0, wynik: false }
  - title: 'Odpowiedź 1'
    text: '$m_r = 40 + 160 = 200\ \text{g}$, więc $c_p = 40 : 200 \cdot 100\% = 20\%$. Dzielimy przez masę roztworu, nie przez masę wody.'
    state: { ms: 40, woda: 160, dolej: 0, odparuj: 0, dosyp: 0, wynik: true }
  - title: 'Pytanie 2'
    text: 'Do tego roztworu dolano 200 g wody. Która masa się zmieniła, a która nie? Jakie jest nowe stężenie?'
    state: { ms: 40, woda: 160, dolej: 200, odparuj: 0, dosyp: 0, wynik: false, skala: 420 }
  - title: 'Odpowiedź 2'
    text: 'Cukru jest nadal 40 g, roztworu – 400 g. Masa roztworu wzrosła dwa razy, więc stężenie spadło dwa razy: do $10\%$.'
    state: { ms: 40, woda: 160, dolej: 200, odparuj: 0, dosyp: 0, wynik: true, skala: 420 }
  - title: 'Pytanie 3'
    text: 'Wracamy do 200 g roztworu $20\%$ i dosypujemy 50 g cukru. Przez ile trzeba podzielić nową masę cukru: przez 200 czy przez 250?'
    state: { ms: 40, woda: 160, dolej: 0, odparuj: 0, dosyp: 50, wynik: false }
  - title: 'Odpowiedź 3'
    text: 'Przez 250! Dosypany cukier wydłuża i kremowy klocek, i cały pasek: $m_s = 90\ \text{g}$, $m_r = 250\ \text{g}$, $c_p = 36\%$.'
    state: { ms: 40, woda: 160, dolej: 0, odparuj: 0, dosyp: 50, wynik: true }
  - title: 'Pytanie 4'
    text: 'Jeszcze raz 200 g roztworu $20\%$. Tym razem odparowano 40 g wody. Jakie jest stężenie?'
    state: { ms: 40, woda: 160, dolej: 0, odparuj: 40, dosyp: 0, wynik: false }
  - title: 'Odpowiedź 4'
    text: 'Cukier został (40 g), roztworu ubyło: $200 - 40 = 160\ \text{g}$. Stężenie wzrosło do $40 : 160 \cdot 100\% = 25\%$.'
    state: { ms: 40, woda: 160, dolej: 0, odparuj: 40, dosyp: 0, wynik: true }
parts:
  - id: klocki
    name: Roztwór przed zmianą
    text: 'Kremowy klocek – substancja, niebieski – woda.'
  - id: klocki-po
    name: Roztwór po zmianie
    text: 'Przerywana obwódka – to, co dodano. Pusty zarys – woda, która odparowała.'
  - id: odczyty
    name: Masy i stężenie
    text: 'Masy po zmianie. Wynik jest zakryty w krokach z pytaniem.'
  - id: waga
    name: Waga
    text: 'Masa całego roztworu.'
```

```scene
model: chemia/roztwor-i-rozpuszczalnosc
title: 'Przypomnij i sprawdź: krzywa rozpuszczalności'
caption: 'W krokach z pytaniem zlewka pokazuje stan sprzed zmiany – odpowiedź zobaczysz w następnym kroku.'
height: 460
params: { sol: KNO3, woda: 100 }
steps:
  - title: 'Pytanie 1'
    text: 'W zlewce jest 100 g wody o temperaturze $40^\circ\text{C}$. Rozpuszczalność $\text{KNO}_3$ w tej temperaturze to 64 g. Wsypiemy **80 g** tej soli. Jaki roztwór powstanie i ile osadu zostanie na dnie?'
    state: { sol: KNO3, temperatura: 40, masa: 0, woda: 100 }
  - title: 'Odpowiedź 1'
    text: 'Punkt jest nad krzywą: roztwór nasycony z osadem. Rozpuściły się 64 g, na dnie leży $80 - 64 = 16\ \text{g}$.'
    state: { sol: KNO3, temperatura: 40, masa: 80, woda: 100 }
  - title: 'Pytanie 2'
    text: 'Ogrzejemy tę zlewkę do $60^\circ\text{C}$ (rozpuszczalność 110 g). Co stanie się z osadem? Czy roztwór będzie nasycony?'
    state: { sol: KNO3, temperatura: 40, masa: 80, woda: 100 }
  - title: 'Odpowiedź 2'
    text: 'Osad się rozpuścił. Punkt przesunął się w prawo i znalazł się pod krzywą: roztwór jest nienasycony, zmieściłoby się jeszcze $110 - 80 = 30\ \text{g}$ soli.'
    state: { sol: KNO3, temperatura: 60, masa: 80, woda: 100, zT: 40 }
  - title: 'Pytanie 3'
    text: 'Inna zlewka: tylko **50 g** wody w $20^\circ\text{C}$. Rozpuszczalność bezwodnego $\text{CuSO}_4$ to 21 g na 100 g wody. Wsypiemy 15 g. Ile się rozpuści? Jakie stężenie procentowe będzie miał roztwór nad osadem?'
    state: { sol: CuSO4, temperatura: 20, masa: 0, woda: 50 }
  - title: 'Odpowiedź 3'
    text: 'W 50 g wody mieści się połowa: 10,5 g. Na dnie zostaje 4,5 g. Roztwór nad osadem jest nasycony, więc $c_p = 21 : 121 \cdot 100\% \approx 17{,}4\%$ – mniej niż liczba $R$.'
    state: { sol: CuSO4, temperatura: 20, masa: 15, woda: 50 }
parts:
  - id: wykres
    name: Krzywe rozpuszczalności
    text: 'Granica między roztworem nienasyconym (pod krzywą) a nasyconym z osadem (nad krzywą).'
  - id: punkt
    name: Punkt mieszaniny
    text: 'Temperatura i masa substancji przeliczona na 100 g wody.'
  - id: osad
    name: Osad
    text: 'To, co nie zmieściło się w roztworze.'
  - id: odczyty
    name: Odczyty
    text: 'Rodzaj roztworu, limit dla tej ilości wody, masa w roztworze, osad i stężenie procentowe.'
```

```flashcards
title: Sześć szybkich fiszek – sprawdź najczęstsze pułapki
cards:
  - { front: 'Czy po dolaniu czystej wody do słodkiej herbaty zmniejsza się liczba cząsteczek cukru w szklance?', back: 'Nie! Liczba cząsteczek cukru w całej szklance pozostaje stała – zmniejsza się tylko ich liczba w pojedynczej łyżeczce.' }
  - { front: 'Co się dzieje z masą substancji $m_s$ i masą roztworu $m_r$, gdy dosypiemy $15\ \text{g}$ soli do roztworu?', back: 'Obie masy rosną o $15\ \text{g}$: $m_{s2} = m_{s1} + 15\ \text{g}$ oraz $m_{r2} = m_{r1} + 15\ \text{g}$.' }
  - { front: 'Jaką masę wody i jaką objętość wody zawiera $100\ \text{g}$ roztworu $15\%$?', back: '$85\ \text{g}$ wody, czyli $85\ \text{cm}^3$ wody (przy $d = 1\ \text{g/cm}^3$).' }
  - { front: 'Co oznacza punkt leżący powyżej krzywej rozpuszczalności?', back: 'Roztwór nasycony z nierozpuszczonym osadem na dnie naczynia.' }
  - { front: 'Jak niedosuszenie sączka z osadem (Metoda 2) wpływa na wyznaczoną rozpuszczalność $R$?', back: 'Zaniża $R$, bo woda zwiększa zmierzoną masę osadu, więc po odjęciu wychodzi mniej rozpuszczonej soli.' }
  - { front: 'Jak z $c_p = 20\%$ roztworu nasyconego policzyć $R$ bez kucia wzoru?', back: 'W $100\ \text{g}$ roztworu jest $20\ \text{g}$ soli i $80\ \text{g}$ wody; z proporcji na $100\ \text{g}$ wody wychodzi $R = 25\ \text{g}/100\ \text{g}$ wody.' }
```

## Sprawdzian – 8 zadań otwartych i obliczeniowych

Rozwiąż każde z ośmiu zadań samodzielnie w zeszycie (z pełnymi obliczeniami, jednostkami i krótkim komentarzem), zanim odsłonisz wzorcowe rozwiązanie.

```reveal
title: 'Zadanie 1 – model drobinowy rozpuszczania i rozcieńczania'
prompt: 'Do szklanki z $100\ \text{cm}^3$ wody wrzucono kostkę cukru i dokładnie wymieszano. Następnie dolano drugie $100\ \text{cm}^3$ czystej wody i ponownie wymieszano. a) Opisz (lub narysuj w zeszycie z legendą), jak zmieniło się ułożenie cząsteczek cukru od chwili wrzucenia kostki do pełnego rozpuszczenia. b) Jak po dolaniu drugiej porcji wody zmieniły się: całkowita liczba cząsteczek cukru w szklance, ich średnie odstępy oraz masa całej zawartości szklanki?'
hint: 'Pamiętaj, że rozpuszczanie i rozcieńczanie to zjawiska fizyczne – żadne cząsteczki cukru nie znikają ani nie powstają.'
answer: 'a) Na początku cząsteczki cukru tworzyły zwarty, uporządkowany kryształ na dnie. Cząsteczki wody oderwały pojedyncze cząsteczki cukru z jego powierzchni i rozproszyły je **równomiernie** w całej objętości cieczy (powstał jednorodny roztwór). b) Po dolaniu $100\ \text{cm}^3$ wody: **całkowita liczba cząsteczek cukru nie zmieniła się**, ich **średnie odstępy wzrosły** (w każdej łyżeczce jest ich dwa razy mniej), a **masa zawartości szklanki wzrosła o $100\ \text{g}$** (masę dolanej wody).'
```

```reveal
title: 'Zadanie 2 – przygotowanie roztworu w laboratorium'
prompt: 'W pracowni trzeba sporządzić dokładnie $200\ \text{g}$ wodnego roztworu chlorku sodu ($\text{NaCl}$) o stężeniu $5\%$. a) Oblicz potrzebną masę soli oraz masę i objętość wody (przy $d = 1\ \text{g/cm}^3$). b) Wymień cztery podstawowe elementy sprzętu lub szkła laboratoryjnego potrzebne do wykonania tej czynności.'
hint: 'Najpierw policz $m_s = \frac{c_p \cdot m_r}{100\%}$, potem odejmij $m_s$ od $200\ \text{g}$, aby znaleźć masę i objętość wody.'
steps:
  - label: 'a) Krok 1 – Wzór na masę substancji rozpuszczonej'
    eq: 'm_s = \frac{c_p \cdot m_r}{100\%}'
    op: 'Podstawiamy $c_p = 5\%$ oraz $m_r = 200\ \text{g}$'
    why: 'Stężenie $5\%$ oznacza, że sól stanowi $5$ setnych masy całego roztworu.'
  - eq: 'm_s = \frac{5\% \cdot 200\ \text{g}}{100\%}'
    op: 'Skracamy procenty i obliczamy wynik'
    why: 'Dzielimy $200$ przez $100$ (dostajemy $2$), a potem mnożymy $5 \cdot 2$.'
  - eq: 'm_s = 10\ \text{g}'
    op: 'Odejmujemy masę soli od masy całego roztworu'
    why: 'Cały roztwór ma ważyć $200\ \text{g}$ ($m_r = m_s + m_{\text{wody}}$), więc nie dolewamy $200\ \text{g}$ wody, tylko różnicę.'
  - label: 'a) Krok 2 – Masa i objętość wody'
    eq: 'm_{\text{wody}} = 200\ \text{g} - 10\ \text{g} = 190\ \text{g}'
    op: 'Przeliczamy masę wody na objętość przy gęstości $d = 1\ \text{g/cm}^3$'
    why: 'Każdy $1\ \text{g}$ wody zajmuje objętość dokładnie $1\ \text{cm}^3$, dzięki czemu wodę możemy wygodnie odmierzyć cylindrem miarowym.'
  - eq: 'V_{\text{wody}} = 190\ \text{cm}^3'
result: 'a) Potrzeba **$10\ \text{g}$ $\text{NaCl}$** oraz **$190\ \text{g}$ ($190\ \text{cm}^3$) wody**.'
answer: '**b) Przykładowy zestaw sprzętu:** **waga laboratoryjna** (z funkcją tarowania), **szkiełko zegarkowe** i **szpatułka** do odważenia soli, **cylinder miarowy** do odmierzenia wody oraz **zlewka** i **bagietka szklana** do sporządzenia roztworu.'
```

```reveal
title: 'Zadanie 3 – trzy operacje na tym samym roztworze'
prompt: 'Mamy trzy jednakowe zlewki, w każdej znajduje się $200\ \text{g}$ wodnego roztworu cukru o stężeniu $12\%$. Oblicz końcowe stężenie procentowe w każdej zlewce po wykonaniu jednej z operacji: a) do pierwszej zlewki dolano $100\ \text{g}$ wody; b) z drugiej zlewki odparowano $50\ \text{g}$ wody; c) do trzeciej zlewki dosypano $50\ \text{g}$ cukru i całkowicie rozpuszczono.'
hint: 'Policz najpierw początkową masę cukru w każdej zlewce ($12\%$ z $200\ \text{g}$). Pamiętaj o tabelce „przed / zmiana / po” – szczególnie w podpunkcie c!'
intro: 'Na starcie w każdej z trzech zlewek mamy $m_{r1} = 200\ \text{g}$ roztworu o stężeniu $c_{p1} = 12\%$.'
steps:
  - label: 'Stan początkowy – masa cukru w każdej zlewce'
    eq: 'm_{s1} = \frac{12\% \cdot 200\ \text{g}}{100\%} = 24\ \text{g}'
    note: 'W każdej zlewce startujemy z $m_{s1} = 24\ \text{g}$ cukru oraz $m_{r1} = 200\ \text{g}$ roztworu.'
  - label: 'a) Dolanie $100\ \text{g}$ wody – nowe masy'
    text: 'Masa cukru nie zmienia się ($m_{s2} = 24\ \text{g}$), rośnie wyłącznie masa roztworu:'
    eq: 'm_{r2} = 200\ \text{g} + 100\ \text{g} = 300\ \text{g}'
    op: 'Podstawiamy nowe masy do wzoru na stężenie procentowe'
    why: 'Dolanie czystej wody zwiększa mianownik ułamka, więc stężenie roztworu musi zmaleć.'
  - eq: 'c_{p2} = \frac{24\ \text{g}}{300\ \text{g}} \cdot 100\% = 8\%'
  - label: 'b) Odparowanie $50\ \text{g}$ wody – nowe masy'
    text: 'Cukier zostaje w zlewce ($m_{s2} = 24\ \text{g}$), a masa roztworu maleje:'
    eq: 'm_{r2} = 200\ \text{g} - 50\ \text{g} = 150\ \text{g}'
    op: 'Obliczamy nowe stężenie po odparowaniu wody'
    why: 'Taka sama masa cukru znajduje się teraz w mniejszej masie roztworu, więc stężenie rośnie.'
  - eq: 'c_{p2} = \frac{24\ \text{g}}{150\ \text{g}} \cdot 100\% = 16\%'
  - label: 'c) Dosypanie $50\ \text{g}$ cukru – nowe masy'
    eq: '\begin{aligned} m_{s2} &= 24\ \text{g} + 50\ \text{g} = 74\ \text{g} \\ m_{r2} &= 200\ \text{g} + 50\ \text{g} = 250\ \text{g} \end{aligned}'
    op: 'Podstawiamy obie zwiększone masy do wzoru na $c_p$'
    why: 'Dosypany cukier zwiększa jednocześnie masę substancji (licznik) i masę całego roztworu (mianownik).'
  - eq: 'c_{p2} = \frac{74\ \text{g}}{250\ \text{g}} \cdot 100\% = 29{,}6\%'
result: 'Końcowe stężenia wynoszą: a) **$8\%$**, b) **$16\%$**, c) **$29{,}6\%$**.'
```

```reveal
title: 'Zadanie 4 – ile wody dolać, aby rozcieńczyć ocet?'
prompt: 'W naczyniu znajduje się $150\ \text{g}$ octu spirytusowego o stężeniu $10\%$. Ile gramów (i ile $\text{cm}^3$) czystej wody należy dolać, aby otrzymać roztwór octu o stężeniu $6\%$?'
hint: 'Oblicz stałą masę kwasu octowego ($m_s$), następnie wyznacz masę końcowego roztworu $6\%$ i odejmij początkowe $150\ \text{g}$.'
steps:
  - label: 'Krok 1 – Stała masa kwasu octowego'
    eq: 'm_s = \frac{10\% \cdot 150\ \text{g}}{100\%} = 15\ \text{g}'
    op: 'Wyznaczamy masę końcowego roztworu $6\%$'
    why: 'Dolewamy tylko czystą wodę, więc masa kwasu octowego nie zmienia się – te $15\ \text{g}$ ma teraz stanowić $6\%$ całego roztworu.'
  - label: 'Krok 2 – Masa końcowego roztworu $6\%$'
    eq: 'm_{r2} = \frac{15\ \text{g} \cdot 100\%}{6\%} = 250\ \text{g}'
    op: 'Odejmujemy początkową masę roztworu ($150\ \text{g}$)'
    why: 'W naczyniu już mamy $150\ \text{g}$ octu, więc różnica to dokładnie masa czystej wody, którą trzeba dolać.'
  - label: 'Krok 3 – Masa i objętość dolanej wody'
    eq: 'm_{\text{wody}} = 250\ \text{g} - 150\ \text{g} = 100\ \text{g}'
    note: 'Przy gęstości wody $d = 1\ \text{g/cm}^3$ masa $100\ \text{g}$ odpowiada objętości $100\ \text{cm}^3$.'
result: 'Należy dolać **$100\ \text{g}$ ($100\ \text{cm}^3$) wody**.'
```

```reveal
title: 'Zadanie 5 – wyznaczanie rozpuszczalności i analiza błędu'
prompt: 'Podczas laboratorium metodą odparowania (w temperaturze $20^\circ\text{C}$) uzyskano pomiary: masa pustej parownicy $m_1 = 40{,}0\ \text{g}$, masa parownicy z porcją klarownego roztworu nasyconego soli X $m_2 = 74{,}0\ \text{g}$, masa parownicy z suchą solą po odparowaniu i ostudzeniu $m_3 = 49{,}0\ \text{g}$. a) Oblicz wyznaczoną rozpuszczalność soli X w $20^\circ\text{C}$. b) Jak zmieniłby się obliczony wynik, gdyby sól w parownicy nie została dokładnie dosuszona do stałej masy? Uzasadnij.'
hint: 'W podpunkcie a policz $m_s = m_3 - m_1$ oraz $m_{\text{wody}} = m_2 - m_3$. W podpunkcie b zastanów się, czy woda pozostała w soli zwiększa czy zmniejsza $m_3$.'
steps:
  - label: 'a) Krok 1 – Masa suchej soli i masa odparowanej wody'
    eq: '\begin{aligned} m_s &= 49{,}0\ \text{g} - 40{,}0\ \text{g} = 9{,}0\ \text{g} \\ m_{\text{wody}} &= 74{,}0\ \text{g} - 49{,}0\ \text{g} = 25{,}0\ \text{g} \end{aligned}'
    op: 'Przeliczamy masę rozpuszczonej soli na $100\ \text{g}$ wody'
    why: 'Rozpuszczalność $R$ zawsze podajemy dla $100\ \text{g}$ wody, więc dzielimy masę soli przez masę wody i mnożymy przez $100\ \text{g}$.'
  - label: 'a) Krok 2 – Rozpuszczalność soli X w $20^\circ\text{C}$'
    eq: 'R = \frac{9{,}0\ \text{g}}{25{,}0\ \text{g}} \cdot 100\ \text{g}'
    op: 'Skracamy $\frac{100}{25} = 4$ i mnożymy przez $9{,}0$'
    why: '$100\ \text{g}$ wody to cztery razy więcej niż $25{,}0\ \text{g}$, więc rozpuści się w niej cztery razy więcej soli.'
  - eq: 'R = 36{,}0\ \text{g}/100\ \text{g}\ \text{wody}'
result: 'a) Wyznaczona rozpuszczalność soli X w $20^\circ\text{C}$ wynosi **$36{,}0\ \text{g}/100\ \text{g}$ wody** (wynik odpowiada np. $\text{NaCl}$).'
answer: '**b) Analiza błędu:** Niedosuszenie soli **zawyżyłoby** wynik rozpuszczalności – pozostała wilgoć zwiększyłaby masę $m_3$, przez co obliczona masa soli $m_s$ byłaby sztucznie za duża, a masa odparowanej wody $m_{\text{wody}}$ za mała.'
```

```reveal
title: 'Zadanie 6 – rodzaj roztworu i krystalizacja przy schładzaniu'
prompt: 'Rozpuszczalność azotanu(V) potasu ($\text{KNO}_3$) wynosi $110\ \text{g}/100\ \text{g}$ wody w temperaturze $60^\circ\text{C}$ oraz $32\ \text{g}/100\ \text{g}$ wody w temperaturze $20^\circ\text{C}$. Do $50\ \text{g}$ wody o temperaturze $60^\circ\text{C}$ wsypano $50\ \text{g}$ $\text{KNO}_3$ i dokładnie wymieszano. a) Czy otrzymano roztwór nienasycony, czy nasycony? Uzasadnij obliczeniem. b) Następnie ten roztwór schłodzono do $20^\circ\text{C}$. Oblicz masę $\text{KNO}_3$, która wykrystalizuje na dnie.'
hint: 'Przelicz obie wartości rozpuszczalności na $50\ \text{g}$ wody (podziel przez $2$!).'
steps:
  - label: 'a) Limit rozpuszczalności w $50\ \text{g}$ wody w $60^\circ\text{C}$'
    text: '$50\ \text{g}$ wody to połowa ze $100\ \text{g}$, więc dzielimy wartość $R$ przez $2$:'
    eq: 'm_{\max}(60^\circ\text{C}) = \frac{110\ \text{g}}{2} = 55\ \text{g}'
    note: 'Wsypano $50\ \text{g}$ soli, czyli mniej niż limit $55\ \text{g}$ – otrzymano **roztwór nienasycony** (do nasycenia brakuje $5\ \text{g}$ soli).'
  - label: 'b) Krok 1 – Limit rozpuszczalności w $50\ \text{g}$ wody w $20^\circ\text{C}$'
    eq: 'm_{\max}(20^\circ\text{C}) = \frac{32\ \text{g}}{2} = 16\ \text{g}'
    op: 'Odejmujemy nowy limit ($16\ \text{g}$) od wsypanej masy soli ($50\ \text{g}$)'
    why: 'W chłodnej wodzie mieści się już tylko $16\ \text{g}$ soli – cała reszta z wsypanych $50\ \text{g}$ musi wykrystalizować na dnie.'
  - label: 'b) Krok 2 – Masa wykrystalizowanej soli'
    eq: 'm_{\text{kryst}} = 50\ \text{g} - 16\ \text{g} = 34\ \text{g}'
result: 'a) Powstał **roztwór nienasycony** ($50\ \text{g} < 55\ \text{g}$). b) Po schłodzeniu do $20^\circ\text{C}$ wykrystalizuje **$34\ \text{g}$ $\text{KNO}_3$**.'
```

```reveal
title: 'Zadanie 7 – przeliczanie rozpuszczalności i stężenia procentowego'
prompt: 'a) W temperaturze $40^\circ\text{C}$ rozpuszczalność pewnej soli wynosi $R = 60\ \text{g}/100\ \text{g}$ wody. Oblicz stężenie procentowe roztworu nasyconego tej soli w $40^\circ\text{C}$. b) W temperaturze $20^\circ\text{C}$ nasycony roztwór innej soli ma stężenie procentowe $c_p = 20\%$. Oblicz rozpuszczalność tej soli w $20^\circ\text{C}$.'
hint: 'W podpunkcie a użyj $c_p = \frac{R}{100 + R} \cdot 100\%$. W podpunkcie b zapisz, ile soli i ile wody znajduje się w $100\ \text{g}$ roztworu $20\%$, i przelicz na $100\ \text{g}$ wody.'
steps:
  - label: 'a) Krok 1 – Masa wzorcowego roztworu nasyconego'
    eq: 'm_r = 100\ \text{g} + 60\ \text{g} = 160\ \text{g}'
    op: 'Obliczamy stężenie procentowe z definicji $c_p = \frac{m_s}{m_r} \cdot 100\%$'
    why: 'Stężenie procentowe zawsze odnosimy do masy całego roztworu ($160\ \text{g}$), a nie samej wody ($100\ \text{g}$).'
  - label: 'a) Krok 2 – Stężenie procentowe roztworu nasyconego'
    eq: 'c_p = \frac{60\ \text{g}}{160\ \text{g}} \cdot 100\% = 37{,}5\%'
  - label: 'b) Krok 1 – Masa wody w $100\ \text{g}$ roztworu $20\%$'
    text: 'W $100\ \text{g}$ roztworu nasyconego o stężeniu $20\%$ znajduje się $20\ \text{g}$ soli, więc resztę stanowi woda:'
    eq: 'm_{\text{wody}} = 100\ \text{g} - 20\ \text{g} = 80\ \text{g}'
    op: 'Przeliczamy masę soli z proporcji na $100\ \text{g}$ wody'
    why: 'Skoro $80\ \text{g}$ wody mieści maksymalnie $20\ \text{g}$ soli, to rozpuszczalność $R$ wyznaczamy dla $100\ \text{g}$ wody.'
  - label: 'b) Krok 2 – Rozpuszczalność soli w $20^\circ\text{C}$'
    eq: 'R = \frac{20\ \text{g} \cdot 100\ \text{g}}{80\ \text{g}} = 25\ \text{g}/100\ \text{g}\ \text{wody}'
result: 'a) Stężenie procentowe roztworu nasyconego wynosi **$37{,}5\%$**. b) Rozpuszczalność tej soli w $20^\circ\text{C}$ wynosi **$25\ \text{g}/100\ \text{g}$ wody**.'
```

```reveal
title: 'Zadanie 8 – skład 450 g roztworu nasyconego'
prompt: 'Rozpuszczalność pewnej soli Y w temperaturze $50^\circ\text{C}$ wynosi $R = 80\ \text{g}/100\ \text{g}$ wody. Oblicz masę soli Y oraz masę wody zawarte w $450\ \text{g}$ roztworu nasyconego tej soli w temperaturze $50^\circ\text{C}$.'
hint: 'Zbuduj porcję wzorcową z $100\ \text{g}$ wody i $80\ \text{g}$ soli (razem $180\ \text{g}$ roztworu), a następnie ułóż proporcję dla $450\ \text{g}$.'
steps:
  - label: 'Krok 1 – Masa porcji wzorcowej roztworu nasyconego'
    text: 'Dla $R = 80\ \text{g}/100\ \text{g}$ wody łączymy $100\ \text{g}$ wody i $80\ \text{g}$ soli:'
    eq: 'm_{r,\text{wzorc}} = 100\ \text{g} + 80\ \text{g} = 180\ \text{g}'
    op: 'Sprawdzamy, ile razy większa jest nasza porcja ($450\ \text{g}$)'
    why: 'Skład roztworu nasyconego skaluje się proporcjonalnie – wystarczy znaleźć krotność porcji wzorcowej.'
  - label: 'Krok 2 – Krotność porcji wzorcowej'
    eq: 'k = \frac{450\ \text{g}}{180\ \text{g}} = 2{,}5'
    op: 'Mnożymy masę soli i masę wody z porcji wzorcowej przez $2{,}5$'
    why: 'W porcji $2{,}5$ razy cięższej znajduje się $2{,}5$ razy więcej soli i $2{,}5$ razy więcej wody.'
  - label: 'Krok 3 – Masa soli Y oraz masa wody w $450\ \text{g}$ roztworu'
    eq: '\begin{aligned} m_s &= 2{,}5 \cdot 80\ \text{g} = 200\ \text{g} \\ m_{\text{wody}} &= 2{,}5 \cdot 100\ \text{g} = 250\ \text{g} \end{aligned}'
    note: 'Sprawdzenie: $200\ \text{g} + 250\ \text{g} = 450\ \text{g}$ oraz $\frac{200}{250} \cdot 100 = 80\ \text{g}$.'
result: 'W $450\ \text{g}$ roztworu nasyconego znajduje się **$200\ \text{g}$ soli Y** oraz **$250\ \text{g}$ wody**.'
```

## Sprawdź się – przekrojowy test końcowy

```quiz
title: Sprawdzian końcowy – Rozdział 1 (roztwory wodne i rozpuszczalność)
questions:
  - question: 'Do szklanki z wodnym roztworem etanolu dolano czystej wody i wymieszano. Które zdanie poprawnie opisuje zmianę na poziomie drobin?'
    options:
      - text: 'Całkowita liczba cząsteczek etanolu w szklance nie zmieniła się, ale zwiększyły się odległości między nimi.'
        correct: true
      - text: 'Liczba cząsteczek etanolu zmalała proporcjonalnie do objętości dolanej wody.'
        feedback: 'Dolanie wody nie usuwa cząsteczek etanolu – rozprowadza tę samą ich liczbę w większej objętości rozpuszczalnika.'
      - text: 'Cząsteczki etanolu zebrały się w górnej warstwie, a dolana woda opadła na dno.'
        feedback: 'Woda i etanol tworzą mieszaninę jednorodną – po wymieszaniu drobiny obu cieczy są rozłożone równomiernie.'
  - question: 'Jaką masę soli kuchennej i jaką objętość wody (d = 1 g/cm³) należy zmieszać, aby sporządzić 300 g roztworu o stężeniu 5%?'
    options:
      - text: '15 g soli i 285 cm³ wody'
        correct: true
      - text: '15 g soli i 300 cm³ wody'
        feedback: '15 g soli + 300 g wody daje 315 g roztworu o stężeniu niższym niż 5%!'
      - text: '5 g soli i 295 cm³ wody'
        feedback: '5 g soli przypada na każde 100 g roztworu – dla 300 g potrzeba trzy razy więcej soli, czyli 15 g.'
  - question: 'Do 160 g roztworu cukru o stężeniu 10% dosypano 40 g cukru i całkowicie go rozpuszczono. Ile wynosi stężenie końcowe?'
    options:
      - text: '28%'
        correct: true
      - text: '35%'
        feedback: 'Uwaga! Po dosypaniu 40 g cukru wzrosła też masa roztworu (ze 160 g do 200 g). Nowa masa cukru to 16 g + 40 g = 56 g, więc 56 / 200 · 100% = 28%.'
      - text: '50%'
        feedback: 'Nie dodajemy 40 g wprost do 10%! Policz osobno nową masę cukru (56 g) i nową masę roztworu (200 g).'
  - question: 'Z 250 g roztworu soli o stężeniu 12% odparowano 50 g wody. Jakie jest nowe stężenie roztworu?'
    options:
      - text: '15%'
        correct: true
      - text: '10%'
        feedback: 'Odparowanie wody zatęża roztwór, więc końcowe stężenie musi być wyższe niż początkowe 12%!'
      - text: '12%'
        feedback: 'Masa soli (30 g) została stała, ale masa roztworu spadła z 250 g do 200 g, więc stężenie wzrosło do 30 / 200 · 100% = 15%.'
  - question: 'Podczas sporządzania 150 g roztworu 10% w pracowni zapomniano wytarować szkiełko zegarkowe o masie 4 g, a następnie odważono sól do wskazania 15 g. Otrzymany roztwór będzie miał stężenie:'
    options:
      - text: 'niższe niż 10%, ponieważ odważono tylko 11 g soli zamiast 15 g'
        correct: true
      - text: 'wyższe niż 10%, ponieważ dodano masę szkiełka'
        feedback: 'Szkiełko nie trafiło do zlewki – zabrało 4 g ze wskazania wagi, więc samej soli odważono za mało (15 g - 4 g = 11 g).'
      - text: 'dokładnie 10%, ponieważ tarowanie nie wpływa na wynik'
        feedback: 'Brak tarowania fałszuje masę odważonej substancji dokładnie o masę szkiełka zegarkowego.'
  - question: 'W Metodzie 2 wyznaczania rozpuszczalności (dodanie nadmiaru soli i odsączenie osadu) część nierozpuszczonej soli została przyklejona do ścianek zlewki i nie trafiła na sączek. Jak ten błąd wpłynie na obliczoną rozpuszczalność R?'
    options:
      - text: 'Zawyży wynik R, ponieważ zmierzona masa osadu będzie za mała, więc obliczona masa soli rozpuszczonej wyjdzie za duża.'
        correct: true
      - text: 'Zaniży wynik R, ponieważ zważono mniej soli.'
        feedback: 'W Metodzie 2 ważymy sól NIEROZPUSZCZONĄ i odejmujemy ją od masy wsypanej. Mniejszy osad oznacza większą różnicę, czyli zawyżone R!'
      - text: 'Nie zmieni wyniku, bo osad i tak nie rozpuścił się w wodzie.'
        feedback: 'Każda zgubiona część osadu zostaje w obliczeniach błędnie zaliczona do soli, która rzekomo się rozpuściła.'
  - question: 'W 40 °C rozpuszczalność pewnej soli wynosi 50 g/100 g wody. Do 200 g wody w 40 °C wsypano 90 g tej soli. Jaki roztwór otrzymano?'
    options:
      - text: 'Roztwór nienasycony (w 200 g wody zmieściłoby się maksymalnie 100 g tej soli).'
        correct: true
      - text: 'Roztwór nasycony bez osadu.'
        feedback: 'W 200 g wody limit wynosi 2 · 50 g = 100 g, a wsypano tylko 90 g.'
      - text: 'Roztwór nasycony z 40 g osadu na dnie.'
        feedback: 'Zwróć uwagę na masę wody: w zadaniu jest 200 g wody, a nie 100 g!'
  - question: 'Rozpuszczalność pewnej substancji w danej temperaturze wynosi $R = 25\ \text{g}/100\ \text{g}$ wody. Ile wynosi stężenie procentowe jej roztworu nasyconego oraz ile gramów substancji zawiera $500\ \text{g}$ takiego roztworu?'
    options:
      - text: '$c_p = 20\%$, a w $500\ \text{g}$ roztworu nasyconego znajduje się $100\ \text{g}$ substancji'
        correct: true
      - text: '$c_p = 25\%$, a w $500\ \text{g}$ roztworu nasyconego znajduje się $125\ \text{g}$ substancji'
        feedback: 'Uwaga na klasyczną pułapkę! Masa wzorcowego roztworu to $100\ \text{g} + 25\ \text{g} = 125\ \text{g}$, więc $c_p = \frac{25}{125} \cdot 100\% = 20\%$, a $20\%$ z $500\ \text{g}$ to $100\ \text{g}$.'
      - text: '$c_p = 20\%$, a w $500\ \text{g}$ roztworu nasyconego znajduje się $400\ \text{g}$ substancji'
        feedback: '$400\ \text{g}$ w tym roztworze to masa wody, a masa substancji rozpuszczonej wynosi $100\ \text{g}$.'
```

## Podsumowanie – sprawdź, co warto jeszcze powtórzyć

- Jeśli trudność sprawiło **Zadanie 1** (model drobinowy i rozcieńczanie) – wróć na kilka minut do lekcji **Co dzieje się w szklance? Model drobinowy roztworu**.
- Jeśli pomyłka dotyczyła **Zadań 2–4** ($m_r$ zamiast $m_{\text{wody}}$, dosypanie substancji lub tarowanie w laboratorium) – odśwież lekcje o **stężeniu procentowym**, **rozcieńczaniu i zatężaniu** oraz **laboratorium sporządzania roztworu**.
- Jeśli kłopot sprawiło **Zadanie 5** (obliczenia z parownicy i analiza błędów) – zajrzyj ponownie do tabeli błędów w lekcji **Laboratorium: wyznaczamy rozpuszczalność soli i szukamy błędów**.
- Jeśli wątpliwości wzbudziły **Zadania 6–8** (skalowanie na $50\ \text{g}$ wody, krystalizacja lub przeliczanie $R \leftrightarrow c_p$) – przypomnij sobie dwie ostatnie lekcje o **krzywych rozpuszczalności** oraz **przeliczaniu rozpuszczalności na stężenie procentowe**.
