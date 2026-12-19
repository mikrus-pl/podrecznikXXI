---
title: 'Warsztat zadań maturalnych: optyka, fotony, relatywistyka i reakcje jądrowe'
requirements: ["X.6", "X.14", "X.16", "XI.4", "XI.6", "XI.7", "XII.2", "XII.8", "XII.12", "XII.19"]
minutes: 50
status: recenzja
goals:
  - połączysz w jednym wieloetapowym rozumowaniu przejścia kwantowe w atomie wodoru, zjawisko fotoelektryczne oraz długość fali de Broglie'a fotoelektronów,
  - wyznaczysz bieg światła i parametry obrazu w zadaniach łączących prawo załamania Snelliusa, siatkę dyfrakcyjną oraz równanie cienkiej soczewki,
  - zastosujesz równocześnie deficyt masy, zasadę zachowania energii i zasadę zachowania pędu do wyznaczenia podziału energii w rozpadzie α oraz parametrów fotonów w anihilacji par,
  - ocenisz granice stosowalności wzorów klasycznych i zastosujesz czynnik Lorentza oraz prawo rozpadu promieniotwórczego z logarytmami w złożonych zadaniach maturalnych.
keywords:
  - zadania przekrojowe
  - atom wodoru i fotoefekt
  - fala de Broglie'a
  - prawo Snelliusa i soczewka
  - siatka dyfrakcyjna
  - rozpad alfa i odrzut jądra
  - deficyt masy
  - diagnostyka PET
  - anihilacja par
  - czynnik Lorentza
---

## Dlaczego zadania maturalne z optyki i fizyki współczesnej to łańcuchy przyczyn i skutków?

Na sprawdzianie z pojedynczego tematu wiadomo z góry, którego wzoru szukać w karcie wzorów. Na maturze rozszerzonej zadania z optyki i fizyki współczesnej mają zupełnie inną architekturę: **tworzą łańcuchy powiązanych ze sobą zjawisk**. Atom wodoru przechodzi na niższy poziom energetyczny i emituje foton, ten foton pada na katodę fotokomórki i wybija fotoelektron, a z prędkości fotoelektronu trzeba wyznaczyć jego długość fali de Broglie'a. W innym zadaniu spoczywające jądro promieniotwórcze ulega rozpadowi $\alpha$: deficyt masy określa energię wydzieloną $Q$, ale dopiero **zasada zachowania pędu z mechaniki klasy I** zdradza, dlaczego aż ponad $98\%$ tej energii zabiera lekka cząstka $\alpha$, a nie ciężkie jądro odrzutu.

Ten warsztat uczy prowadzenia pełnego, bezbłędnego rozumowania w takich wieloetapowych łańcuchach. Zamiast skakać od razu do podstawiania liczb, rozpiszesz najpierw schemat zależności na literach, sprawdzisz jednostki układu SI i rzędy wielkości, a dopiero na końcu wykonasz rachunki.

```recap
title: Zanim zaczniesz – zestaw startowy optyki i fizyki współczesnej
prompt: Otwórz odpowiednią kartę, jeśli chcesz szybko odświeżyć główne prawa z działów optyki, fizyki atomowej, relatywistyki lub fizyki jądrowej.
tabs:
  - label: Foton i fotoefekt
    text: 'Energia fotonu wynosi $E_{\text{fot}} = hf = \frac{hc}{\lambda}$, a jego pęd $p = \frac{E_{\text{fot}}}{c} = \frac{h}{\lambda}$. W zjawisku fotoelektrycznym obowiązuje równanie Einsteina–Millikana: $hf = W + E_{k,\max} = W + eU_h$, gdzie $W$ jest pracą wyjścia elektronu z metalu, a $U_h$ napięciem hamowania.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/promieniowanie-termiczne-fotony-i-zjawisko-fotoelektryczne
    linkLabel: Otwórz lekcję o fotonach i fotoefekcie
  - label: Atom wodoru i fale de Broglie'a
    text: 'Poziomy energetyczne atomu wodoru dane są wzorem $E_n = -\frac{13{,}6\ \text{eV}}{n^2}$, a energia fotonu emitowanego przy przejściu $n_2 \to n_1$ wynosi $E_{\text{fot}} = E_{n_2} - E_{n_1}$. Każdej cząstce o pędzie $p$ odpowiada długość fali materii $\lambda = \frac{h}{p}$ (dla cząstki nierelatywistycznej $\lambda = \frac{h}{\sqrt{2m E_k}}$).'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/fale-de-brogliea-i-dualizm-materii
    linkLabel: Otwórz lekcję o falach de Broglie'a
  - label: Szczególna teoria względności
    text: 'Dla cząstki o masie spoczynkowej $m$ poruszającej się z prędkością $v$ czynnik Lorentza wynosi $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}} \ge 1$. Energia spoczynkowa to $E_0 = mc^2$, energia całkowita $E = \gamma mc^2$, a relatywistyczna energia kinetyczna $E_k = (\gamma - 1)mc^2$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/szczegolna-teoria-wzglednosci-i-energia-relatywistyczna
    linkLabel: Otwórz lekcję o energii relatywistycznej
  - label: Deficyt masy, rozpady i anihilacja
    text: 'Energia wydzielona w reakcji jądrowej wynosi $Q = (m_{\text{sub}} - m_{\text{prod}})c^2$, przy czym $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$. Liczba nierozpadłych jąder maleje zgodnie z prawem $N(t) = N_0 \left(\frac{1}{2}\right)^{t/T}$, a anihilacja spoczywającej pary $e^- + e^+$ daje dwa przeciwnie skierowane fotony o energii $E_\gamma = m_e c^2 = 0{,}511\ \text{MeV}$ każdy.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/rozszczepienie-synteza-gwiazdy-i-anihilacja-par
    linkLabel: Otwórz lekcję o reakcjach jądrowych i anihilacji
```

```callout
kind: wskazowka
title: Czteroetapowa strategia rozbrajania zadań przekrojowych
text: |
  1. **Rozrysuj łańcuch zjawisk:** wypisz kolejno etapy (na przykład: przejście w atomie $\to$ emisja fotonu $\to$ wybicie fotoelektronu $\to$ fala de Broglie'a) i wskaż wielkość, która spina sąsiednie ogniwa (np. $E_{\text{fot}}$ albo $E_{k,\max}$).
  2. **Pilnuj jednostek energii i długości:** w zadaniach z fizyki współczesnej mieszają się $\text{eV}$, $\text{MeV}$, $\text{J}$, $\text{nm}$, $\text{pm}$ oraz $\text{u}$. Zanim użyjesz wzoru ze stałą Plancka $h$ lub masą w kilogramach, przelicz energię na dżule ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$, $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$).
  3. **Wyprowadź wzór na literach:** w zadaniach z rozpadem jądra, siatką lub soczewką operacje symboliczne skracają stałe i chronią przed utratą dokładności przez wczesne zaokrąglenia.
  4. **Sprawdź warunki modelu:** oceń, czy prędkość cząstki pozwala na wzór nierelatywistyczny ($E_k \ll mc^2$), czy obraz w soczewce jest rzeczywisty ($y > 0$) lub pozorny ($y < 0$), oraz czy kąt ugięcia na siatce spełnia warunek $\sin\theta_n < 1$.
```

## Wzorcowe rozwiązania krok po kroku

Zanim przejdziesz do samodzielnych prób, przeanalizuj dwa rozbudowane zadania wzorcowe. Pierwsze łączy model atomu wodoru, zjawisko fotoelektryczne i fale de Broglie'a; drugie spina deficyt masy z zasadą zachowania pędu w rozpadzie $\alpha$.

```derivation
prediction:
  question: 'Szukasz najkrótszej fali wybitego elektronu. Jaką wielkość wyznaczysz tuż przed użyciem wzoru de Broglie’a?'
  choices:
    - label: 'Pęd fotonu padającego na metal'
      correct: false
      feedback: 'Część energii pochłania wyrwanie elektronu. Sieć krystaliczna może przejąć pęd. Zacznij od bilansu energii i dopiero potem wyznacz pęd elektronu.'
    - label: 'Maksymalny pęd elektronu'
      correct: true
      feedback: 'Czytaj od końca. Najmniejsze $\lambda=h/p$ wymaga największego $p$. Wstaw $p=\sqrt{2m(E_\gamma-W)}$, gdy energia fotonu przekracza próg emisji.'
  figure:
    model: fizyka/od-fotonu-do-elektronu
    alt: 'Energia fotonu, próg fotoemisji i energia elektronu dla dwóch przejść w wodorze.'
title: 'Wzór 1: Od przejścia w atomie wodoru do napięcia hamowania i fali de Broglie''a fotoelektronu'
intro: 'Atom wodoru przechodzi ze stanu wzbudzonego $n = 3$ do stanu podstawowego $n = 1$ (poziomy energetyczne wodoru spełniają zależność $E_n = -\frac{13{,}60\ \text{eV}}{n^2}$). Wyemitowany foton pada na płytkę wolframową o pracy wyjścia $W = 4{,}55\ \text{eV}$. Przyjmujemy stałe fizyczne: $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$. a) Oblicz energię fotonu $E_{\text{fot}}$ w elektronowoltach oraz jego długość fali $\lambda_{\text{fot}}$ w nanometrach. b) Oblicz maksymalną energię kinetyczną $E_{k,\max}$ fotoelektronów oraz napięcie hamowania $U_h$. c) Oblicz najmniejszą długość fali de Broglie''a $\lambda_{\min}$ wybijanych fotoelektronów i sprawdź poprawność przybliżenia nierelatywistycznego.'
idea: 'Zadanie tworzy trzyogniwowy łańcuch: różnica poziomów atomu wodoru wyznacza energię fotonu $E_{\text{fot}}$, bilans Einsteina–Millikana zamienia $E_{\text{fot}}$ na $E_{k,\max}$ i $U_h$, a związek $p_{\max} = \sqrt{2 m_e E_{k,\max}}$ pozwala wyznaczyć najkrótszą falę materii $\lambda_{\min} = \frac{h}{p_{\max}}$.'
parts:
  - label: 'a) Energia i długość fali emitowanego fotonu'
    task: 'E_{\text{fot}} = \;?, \quad \lambda_{\text{fot}} = \;?'
    steps:
      - text: 'Wyznaczamy energie obu stanów atomu wodoru ze wzoru Bohra $E_n = -\frac{13{,}60\ \text{eV}}{n^2}$:'
        eq: '\begin{gathered} E_1 = -\frac{13{,}60\ \text{eV}}{1^2} = -13{,}60\ \text{eV} \\ E_3 = -\frac{13{,}60\ \text{eV}}{3^2} = -\frac{13{,}60\ \text{eV}}{9} \approx -1{,}511\ \text{eV} \end{gathered}'
        op: 'Obliczamy energię wyemitowanego fotonu jako różnicę energii stanu wyższego i niższego'
        why: 'Z zasady zachowania energii w atomie (warunek częstotliwości Bohra) foton unosi dokładnie nadwyżkę energii $E_{\text{fot}} = E_3 - E_1 > 0$; zachowujemy cztery cyfry znaczące $E_3$, aby uniknąć błędu podwójnego zaokrąglenia.'
      - eq: '\begin{gathered} E_{\text{fot}} = E_3 - E_1 \\ \approx -1{,}511\ \text{eV} - (-13{,}60\ \text{eV}) = 12{,}089\ \text{eV} \end{gathered}'
        op: 'Przeliczamy energię fotonu z elektronowoltów na dżule ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$)'
        why: 'Aby podstawić energię do wzoru ze stałą Plancka $h$ w $\text{J}\cdot\text{s}$ i prędkością światła $c$ w $\text{m/s}$, potrzebujemy jednostki SI (dżula).'
      - eq: '\begin{gathered} E_{\text{fot}} = 12{,}089 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ \approx 1{,}937 \cdot 10^{-18}\ \text{J} \end{gathered}'
        op: 'Ze wzoru $E_{\text{fot}} = \frac{hc}{\lambda_{\text{fot}}}$ wyznaczamy na literach długość fali $\lambda_{\text{fot}}$ i podstawiamy dane liczbowe'
        why: 'Mnożymy obie strony przez $\lambda_{\text{fot}}$ i dzielimy przez $E_{\text{fot}}$; sprawdzamy jednostki: $\frac{(\text{J}\cdot\text{s})\cdot(\text{m/s})}{\text{J}} = \text{m}$.'
      - eq: '\begin{gathered} \lambda_{\text{fot}} = \frac{hc}{E_{\text{fot}}} \\ = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s}}{1{,}937 \cdot 10^{-18}\ \text{J}} \end{gathered}'
        op: 'Wykonujemy mnożenie w liczniku ($1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}$) i dzielenie, a wynik zapisujemy w nanometrach ($1\ \text{nm} = 10^{-9}\ \text{m}$)'
        why: 'Przejście $n = 3 \to 1$ należy do serii Lymana, więc długość fali musi leżeć w dalekim ultrafiolecie ($\lambda < 380\ \text{nm}$).'
    final: '\begin{gathered} E_{\text{fot}} \approx 12{,}09\ \text{eV} \approx 1{,}94 \cdot 10^{-18}\ \text{J} \\ \lambda_{\text{fot}} \approx 1{,}03 \cdot 10^{-7}\ \text{m} = 103\ \text{nm} \end{gathered}'
  - label: 'b) Maksymalna energia kinetyczna fotoelektronów i napięcie hamowania'
    task: 'E_{k,\max} = \;?, \quad U_h = \;?'
    steps:
      - text: 'Porównujemy energię padającego fotonu z pracą wyjścia wolframu: $E_{\text{fot}} \approx 12{,}09\ \text{eV} > W = 4{,}55\ \text{eV}$, więc zjawisko fotoelektryczne zachodzi. Zapisujemy równanie Einsteina–Millikana:'
        eq: 'E_{\text{fot}} = W + E_{k,\max}'
        op: 'Wyznaczamy $E_{k,\max}$ i podstawiamy obie wielkości w elektronowoltach'
        why: 'Odejmowanie w tej samej jednostce ($\text{eV}$) jest najkrótsze i chroni przed błędami w wykładnikach potęg $10$.'
      - eq: '\begin{gathered} E_{k,\max} = E_{\text{fot}} - W \\ \approx 12{,}089\ \text{eV} - 4{,}55\ \text{eV} \approx 7{,}54\ \text{eV} \end{gathered}'
        op: 'Przeliczamy $E_{k,\max}$ na dżule, aby przygotować dokładną wartość pośrednią do podpunktu c)'
        why: 'W podpunkcie c) połączymy energię kinetyczną z masą elektronu $m_e$ wyrażoną w kilogramach i stałą $h$ w $\text{J}\cdot\text{s}$.'
      - eq: '\begin{gathered} E_{k,\max} = 7{,}539 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ \approx 1{,}208 \cdot 10^{-18}\ \text{J} \end{gathered}'
        op: 'Korzystamy ze związku $E_{k,\max} = e U_h$, aby obliczyć napięcie hamowania $U_h$, oraz zaokrąglamy $E_{k,\max}$ w dżulach do trzech cyfr znaczących'
        why: 'Jednostka $1\ \text{eV}$ to z definicji energia $1\ \text{V} \cdot e$, więc po podzieleniu energii w elektronowoltach przez ładunek elementarny $e$ otrzymujemy napięcie wprost w woltach.'
    final: '\begin{gathered} E_{k,\max} \approx 7{,}54\ \text{eV} \approx 1{,}21 \cdot 10^{-18}\ \text{J} \\ U_h = \frac{E_{k,\max}}{e} \approx 7{,}54\ \text{V} \end{gathered}'
  - label: 'c) Najmniejsza długość fali de Broglie''a fotoelektronów'
    task: '\lambda_{\min} = \;?'
    steps:
      - text: 'Długość fali de Broglie''a wynosi $\lambda = \frac{h}{p}$, więc **najmniejszą** długość fali $\lambda_{\min}$ mają fotoelektrony o **największym** pędzie $p_{\max}$ (czyli o największej energii kinetycznej $E_{k,\max}$). Sprawdzamy warunek nierelatywistyczny: $E_{k,\max} \approx 7{,}54\ \text{eV}$ stanowi poniżej $0{,}002\%$ energii spoczynkowej elektronu ($m_e c^2 = 511\,000\ \text{eV}$), zatem wzór klasyczny $E_{k,\max} = \frac{p_{\max}^2}{2m_e}$ działa z doskonałą dokładnością.'
        eq: 'E_{k,\max} = \frac{p_{\max}^2}{2 m_e} \implies p_{\max} = \sqrt{2 m_e E_{k,\max}}'
        op: 'Podstawiamy wyrażenie na $p_{\max}$ do wzoru de Broglie''a $\lambda_{\min} = \frac{h}{p_{\max}}$ i wstawiamy dane liczbowe (z niezaokrągloną wartością $E_{k,\max} = 1{,}208 \cdot 10^{-18}\ \text{J}$)'
        why: 'Zapis na literach pozwala skontrolować wymiar wyniku przed liczeniem: $\frac{\text{J}\cdot\text{s}}{\sqrt{\text{kg}\cdot\text{J}}} = \frac{\text{kg}\cdot\text{m}^2/\text{s}}{\text{kg}\cdot\text{m}/\text{s}} = \text{m}$.'
      - eq: '\begin{gathered} \lambda_{\min} = \frac{h}{\sqrt{2 m_e E_{k,\max}}} \\ = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}}{\sqrt{2 \cdot 9{,}11 \cdot 10^{-31}\ \text{kg} \cdot 1{,}208 \cdot 10^{-18}\ \text{J}}} \end{gathered}'
        op: 'Obliczamy wartość wyrażenia pod pierwiastkiem, a następnie wyciągamy pierwiastek kwadratowy, aby otrzymać $p_{\max}$'
        why: 'Rozdzielenie wykładników daje $10^{-31} \cdot 10^{-18} = 10^{-49} = 10 \cdot 10^{-50}$, a po pomnożeniu $2 \cdot 9{,}11 \cdot 1{,}208 = 22{,}01$ otrzymujemy $2{,}201 \cdot 10^{-48}$, skąd łatwo wziąć parzysty wykładnik $10^{-24}$.'
      - eq: '\begin{gathered} p_{\max} = \sqrt{2{,}201 \cdot 10^{-48}}\ \text{kg}\cdot\text{m/s} \approx 1{,}484 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s} \\ \lambda_{\min} = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}}{1{,}484 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s}} \end{gathered}'
        op: 'Wykonujemy dzielenie końcowe i zamieniamy metry na nanometry'
        why: 'Otrzymana długość fali rzędu ułamka nanometra jest porównywalna z odległościami między atomami w kryształach, co wyjaśnia możliwość obserwacji dyfrakcji elektronów na sieci krystalicznej.'
    final: '\lambda_{\min} \approx 4{,}47 \cdot 10^{-10}\ \text{m} = 0{,}447\ \text{nm}'
result: 'Emitowany foton serii Lymana ma energię $12{,}09\ \text{eV}$ i długość fali $103\ \text{nm}$ (daleki UV). Wybite z wolframu fotoelektrony osiągają maksymalną energię kinetyczną $7{,}54\ \text{eV}$, co odpowiada napięciu hamowania $7{,}54\ \text{V}$ i najmniejszej długości fali de Broglie''a równej $0{,}447\ \text{nm}$.'
```

Zwróć uwagę na narzędzia, z których skorzystaliśmy w Wzorze 1 i z których zaraz skorzystamy w Wzorze 2: elektronowolty i mechaniczna zasada zachowania pędu z wcześniejszych klas wracają w fizyce współczesnej na każdym kroku.

```recap
title: Kontekstowe przypomnienie – elektronowolt, pęd i działania na pierwiastkach
prompt: Rozwiń kartę, jeśli chcesz przypomnieć definicję elektronowolta, związek $E_k = \frac{p^2}{2m}$ albo reguły działań na potęgach i pierwiastkach.
tabs:
  - label: Elektronowolt i napięcie hamowania
    text: 'Gdy cząstka o ładunku elementarnym $e = 1{,}602 \cdot 10^{-19}\ \text{C}$ pokonuje różnicę potencjałów $U = 1\ \text{V}$, jej energia zmienia się o $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$. Dlatego przy napięciu hamowania $U_h$ wyrażonym w woltach energia kinetyczna w elektronowoltach ma dokładnie tę samą wartość liczbową: $E_{k,\max}\ [\text{eV}] = U_h\ [\text{V}]$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o potencjale i elektronowolcie
  - label: Zasada zachowania pędu i energia kinetyczna
    text: 'W układzie izolowanym (np. rozpadające się jądro atomowe) całkowity pęd jest zachowany: jeśli przed rozpadem jądro spoczywało ($\vec{p} = \vec{0}$), to oba produkty odlatują w dokładnie przeciwnych kierunkach z równymi wartościami pędu $p_1 = p_2 = p$. Ponieważ $E_k = \frac{p^2}{2m}$, lżejszy fragment zabiera proporcjonalnie większą część energii kinetycznej.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ped-poped-i-zasada-zachowania-pedu
    linkLabel: Otwórz lekcję o pędzie i zasadzie jego zachowania
  - label: Potęgi o wykładnikach całkowitych i pierwiastki
    text: 'Przy obliczaniu pierwiastka z liczby zapisanej w notacji wykładniczej zawsze przekształć wykładnik potęgi $10$ na liczbę parzystą, na przykład $\sqrt{22{,}0 \cdot 10^{-49}} = \sqrt{2{,}20 \cdot 10^{-48}} = \sqrt{2{,}20} \cdot 10^{-24}$. Chroni to przed błędem o czynnik $\sqrt{10} \approx 3{,}16$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
```

Przejdźmy do drugiego wzorcowego zadania przekrojowego – absolutnego klasyka matury rozszerzonej, który łączy deficyt masy z mechaniczną zasadą zachowania pędu.

```derivation
title: 'Wzór 2: Rozpad α spoczywającego jądra radu-226 – deficyt masy i podział energii kinetycznej'
intro: 'Spoczywające jądro izotopu radu ${}^{226}_{88}\text{Ra}$ ulega rozpadowi $\alpha$, przekształcając się w jądro radonu ${}^{222}_{86}\text{Rn}$ i cząstkę $\alpha$ (${}^{4}_{2}\text{He}$). Dane masy jąder: $m_{\text{Ra}} = 225{,}9771\ \text{u}$, $m_{\text{Rn}} = 221{,}9704\ \text{u}$, $m_\alpha = 4{,}0015\ \text{u}$, a równoważnik energetyczny jednostki masy atomowej wynosi $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$. a) Zapisz pełne równanie rozpadu $\alpha$ i oblicz energię wydzieloną $Q$ (w $\text{MeV}$). b) Wyprowadź na literach wzór na stosunek energii kinetycznych $\frac{E_{k,\alpha}}{E_{k,\text{Rn}}}$ oraz oblicz energię kinetyczną cząstki $\alpha$ i jądra odrzutu ${}^{222}_{86}\text{Rn}$ (w $\text{MeV}$ i jako procent energii $Q$).'
idea: 'Różnica masy substratu i sumy mas produktów pomnożona przez $c^2$ wyznacza całkowitą energię kinetyczną produktów $Q = E_{k,\alpha} + E_{k,\text{Rn}}$. Ponieważ jądro radu spoczywało, oba produkty mają równe co do wartości pędy $p_\alpha = p_{\text{Rn}}$, więc z relacji $E_k = \frac{p^2}{2m}$ energie dzielą się odwrotnie proporcjonalnie do mas.'
parts:
  - label: 'a) Równanie rozpadu α i energia wydzielona Q'
    task: 'Q = \;?'
    steps:
      - text: 'Zapisujemy równanie rozpadu $\alpha$ i weryfikujemy obie zasady zachowania: sumy liczb masowych ($226 = 222 + 4$) oraz sumy liczb atomowych ($88 = 86 + 2$).'
        eq: '{}^{226}_{88}\text{Ra} \longrightarrow {}^{222}_{86}\text{Rn} + {}^{4}_{2}\text{He}'
        op: 'Obliczamy ubytek masy $\Delta m = m_{\text{sub}} - m_{\text{prod}}$ towarzyszący rozpadowi'
        why: 'Reakcja jest samorzutna i egzoenergetyczna, więc masa spoczynkowa jądra macierzystego musi być większa od sumy mas spoczynkowych produktów.'
      - eq: '\begin{gathered} \Delta m = m_{\text{Ra}} - (m_{\text{Rn}} + m_\alpha) \\ = 225{,}9771\ \text{u} - (221{,}9704\ \text{u} + 4{,}0015\ \text{u}) \end{gathered}'
        op: 'Dodajemy masy produktów w nawiasie ($225{,}9719\ \text{u}$) i wykonujemy odejmowanie'
        why: 'W zadaniach z deficytem masy należy zachowywać wszystkie podane cyfry po przecinku, bo ubytek pojawia się dopiero na trzecim lub czwartym miejscu po przecinku.'
      - eq: '\Delta m = 225{,}9771\ \text{u} - 225{,}9719\ \text{u} = 0{,}0052\ \text{u}'
        op: 'Mnożymy ubytek masy $\Delta m$ przez równoważnik energetyczny $931{,}5\ \text{MeV/u}$'
        why: 'Z równoważności masy i energii $Q = \Delta m \cdot c^2$; jednostka $\text{u}$ skraca się z mianownikiem $\text{MeV/u}$, dając wynik bezpośrednio w megaelektronowoltach.'
      - eq: '\begin{gathered} Q = \Delta m \cdot c^2 \\ = 0{,}0052\ \text{u} \cdot 931{,}5\ \frac{\text{MeV}}{\text{u}} \end{gathered}'
        op: 'Wykonujemy mnożenie ($4{,}8438\ \text{MeV}$) i zaokrąglamy energię wydzieloną $Q$ do trzech cyfr znaczących'
        why: 'Do dalszych obliczeń w podpunkcie b) zachowujemy pełną wartość pośrednią $4{,}8438\ \text{MeV}$, aby uniknąć błędu zaokrąglenia.'
    final: 'Q = 4{,}8438\ \text{MeV} \approx 4{,}84\ \text{MeV}'
  - label: 'b) Podział energii kinetycznej z zasady zachowania pędu'
    task: '\frac{E_{k,\alpha}}{E_{k,\text{Rn}}} = \;?, \quad E_{k,\alpha} = \;?, \quad E_{k,\text{Rn}} = \;?'
    steps:
      - text: 'Przed rozpadem jądro radu spoczywało, więc całkowity pęd układu wynosił $\vec{0}$. Z zasady zachowania pędu oba produkty odlatują wzdłuż jednej prostej w przeciwnych kierunkach z równymi wartościami pędu $p_\alpha = p_{\text{Rn}} = p$. Ponieważ energia wydzielona $Q \approx 4{,}84\ \text{MeV}$ jest znikomo mała wobec energii spoczynkowej cząstki $\alpha$ ($m_\alpha c^2 \approx 3727\ \text{MeV}$), stosujemy wzór nierelatywistyczny $E_k = \frac{p^2}{2m}$:'
        eq: '\begin{gathered} p_\alpha = p_{\text{Rn}} = p \\ E_{k,\alpha} = \frac{p^2}{2 m_\alpha}, \qquad E_{k,\text{Rn}} = \frac{p^2}{2 m_{\text{Rn}}} \end{gathered}'
        op: 'Dzielimy równanie na $E_{k,\alpha}$ stronami przez równanie na $E_{k,\text{Rn}}$'
        why: 'Czynnik $\frac{p^2}{2}$ skraca się dokładnie, ujawniając odwrotną proporcjonalność energii kinetycznej do masy fragmentu.'
      - eq: '\frac{E_{k,\alpha}}{E_{k,\text{Rn}}} = \frac{\frac{p^2}{2 m_\alpha}}{\frac{p^2}{2 m_{\text{Rn}}}} = \frac{m_{\text{Rn}}}{m_\alpha}'
        op: 'Wstawiamy zależność $E_{k,\text{Rn}} = E_{k,\alpha} \cdot \frac{m_\alpha}{m_{\text{Rn}}}$ do bilansu energii $E_{k,\alpha} + E_{k,\text{Rn}} = Q$'
        why: 'Cała energia wydzielona $Q$ zamienia się w sumę energii kinetycznych obu produktów rozpadu (gdy produkt powstaje w stanie podstawowym, bez emisji fotonu $\gamma$).'
      - eq: '\begin{gathered} E_{k,\alpha} + E_{k,\alpha} \cdot \frac{m_\alpha}{m_{\text{Rn}}} = Q \\ E_{k,\alpha} \left(1 + \frac{m_\alpha}{m_{\text{Rn}}}\right) = Q \\ E_{k,\alpha} \cdot \frac{m_{\text{Rn}} + m_\alpha}{m_{\text{Rn}}} = Q \end{gathered}'
        op: 'Wyznaczamy $E_{k,\alpha}$ i podstawiamy masy produktów oraz pełną wartość $Q = 4{,}8438\ \text{MeV}$'
        why: 'W ułamku masowym jednostki $\text{u}$ skracają się, więc otrzymujemy czysty, bezwymiarowy ułamek energii całkowitej $Q$.'
      - eq: '\begin{gathered} E_{k,\alpha} = Q \cdot \frac{m_{\text{Rn}}}{m_{\text{Rn}} + m_\alpha} \\ = 4{,}8438\ \text{MeV} \cdot \frac{221{,}9704\ \text{u}}{225{,}9719\ \text{u}} \end{gathered}'
        op: 'Obliczamy wartość ułamka ($0{,}9823 = 98{,}2\%$), wyznaczamy $E_{k,\alpha}$ ($4{,}758\ \text{MeV}$) oraz z różnicy $Q - E_{k,\alpha}$ wyznaczamy $E_{k,\text{Rn}}$ ($0{,}0858\ \text{MeV}$)'
        why: 'Znakomita kontrola rachunkowa: stosunek $E_{k,\alpha}/E_{k,\text{Rn}} = 4{,}758 / 0{,}0858 \approx 55{,}5$, co dokładnie zgadza się ze stosunkiem mas $221{,}9704 / 4{,}0015 \approx 55{,}5$.'
    final: '\begin{gathered} \frac{E_{k,\alpha}}{E_{k,\text{Rn}}} = \frac{m_{\text{Rn}}}{m_\alpha} \approx 55{,}5 \\ E_{k,\alpha} \approx 4{,}76\ \text{MeV}\ (98{,}2\%), \quad E_{k,\text{Rn}} \approx 0{,}086\ \text{MeV}\ (1{,}8\%) \end{gathered}'
result: 'W rozpadzie α spoczywającego jądra radu-226 wydziela się energia $Q \approx 4{,}84\ \text{MeV}$. Z zasady zachowania pędu aż $98{,}2\%$ tej energii ($4{,}76\ \text{MeV}$) zabiera lekka cząstka α, a ciężkie jądro odrzutu radonu-222 otrzymuje jedynie $1{,}8\%$ ($0{,}086\ \text{MeV}$).'
```

```scene
experiment: 'Znajdź przejście, w którym foton uniesie ponad 4,55 eV. Jak zmieni się nadwyżka energii ponad pracę wyjścia przy zmianie poziomu końcowego?'
model: fizyka/poziomy-wodoru
title: 'Od wodoru do fali fotoelektronu'
caption: 'Poziomy energii pokazano w skali liniowej. Foton z wodoru pada na wolfram o pracy wyjścia 4,55 eV. Gdy dojdzie do emisji, widzisz maksymalną energię kinetyczną i odpowiadającą jej najkrótszą falę elektronu. Pomijamy odrzut.'
height: 434
start: steps
controls:
  - id: poczatek
    type: choice
    label: 'Poziom początkowy'
    value: 3
    options: [{ value: 3, label: 'n = 3' }, { value: 4, label: 'n = 4' }]
  - id: koniec
    type: choice
    label: 'Poziom końcowy'
    value: 1
    options: [{ value: 1, label: 'n = 1' }, { value: 2, label: 'n = 2' }]
steps:
  - title: 'Duży skok'
    text: 'Przy przejściu 3 → 1 od różnicy energii poziomów odejmij pracę wyjścia. Porównaj wynik z energią elektronu przy płytce.'
    state: { poczatek: 3, koniec: 1 }
  - title: 'Ta sama energia początkowa'
    text: 'Przejście 3 → 2 daje czerwony foton. Jego energia jest za mała, żeby wybić elektron z wolframu.'
    state: { poczatek: 3, koniec: 2 }
  - title: 'Zmień poziom początkowy'
    text: 'Porównaj długość fali z przejściem 3 → 1. Czy większa różnica energii wydłuża, czy skraca falę fotonu?'
    state: { poczatek: 4, koniec: 1 }
```

## Zadania przekrojowe do samodzielnego rozwiązania

Przed przystąpieniem do trzech wieloetapowych zadań otwartych możesz rozwinąć krótką zakładkę przypomnienia łączącą równania optyki geometrycznej i falowej oraz logarytmy w prawie rozpadu.

```recap
title: Kontekstowe przypomnienie – optyka i logarytmy w rozpadzie promieniotwórczym
prompt: Wybierz kartę, jeśli przed zadaniami chcesz odświeżyć konwencję znaków soczewki, warunek siatki dyfrakcyjnej lub rozwiązywanie równań wykładniczych logarytmem.
tabs:
  - label: Prawo Snelliusa i zmiana λ w ośrodku
    text: 'Na granicy dwóch ośrodków o bezwzględnych współczynnikach załamania $n_1$ i $n_2$ obowiązuje prawo $n_1 \sin\alpha = n_2 \sin\beta$. Przy przejściu światła z próżni/powietrza ($n_1 \approx 1$) do szkła ($n_2 > 1$) częstotliwość $f$ pozostaje stała, natomiast prędkość i długość fali maleją $n_2$ razy: $v = \frac{c}{n_2}$, $\lambda_{\text{ośr}} = \frac{\lambda_0}{n_2}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/odbicie-zalamanie-swiatlowod-i-zjawiska-optyczne
    linkLabel: Otwórz lekcję o załamaniu i światłowodzie
  - label: Soczewka cienka i siatka dyfrakcyjna
    text: 'Równanie cienkiej soczewki $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$ wymaga ścisłej konwencji znaków: $f > 0$ dla skupiającej, $f < 0$ dla rozpraszającej, $y > 0$ dla obrazu rzeczywistego, $y < 0$ dla pozornego; zdolność skupiająca $Z = \frac{1}{f}\ [\text{D}]$, powiększenie $p = \frac{|y|}{x}$. Dla siatki dyfrakcyjnej o stałej $d = \frac{1}{N}$ maksima spełniają $d\sin\theta_n = n\lambda$ (na płaski ekran padają prążki z $\sin\theta_n < 1$).'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/soczewki-rownanie-soczewki-i-konstrukcje-obrazow
    linkLabel: Otwórz lekcję o równaniu soczewki
  - label: Siatka dyfrakcyjna – liczba prążków
    text: 'Gdy z warunku $\sin\theta_n = \frac{n\lambda}{d} \le 1$ wychodzi dokładnie $\sin\theta_n = 1$, to kąt ugięcia wynosi $\theta_n = 90^\circ$ – taki promień biegnie równolegle do płaszczyzny siatki i nie trafi w płaski ekran! Całkowita liczba prążków na płaskim ekranie to $2 n_{\max} + 1$, gdzie $n_{\max}$ jest największą liczbą całkowitą spełniającą $n\lambda < d$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/siatka-dyfrakcyjna-i-polaryzacja-swiatla
    linkLabel: Otwórz lekcję o siatce dyfrakcyjnej
  - label: Logarytm w prawie rozpadu
    text: 'Aby z równania $\left(\frac{1}{2}\right)^{t/T} = k$ (gdzie $0 < k < 1$) wyznaczyć czas $t$, odwracamy ułamki: $2^{t/T} = \frac{1}{k}$, a następnie logarytmujemy obie strony logarytmem dziesiętnym: $\frac{t}{T}\log_{10} 2 = \log_{10}\left(\frac{1}{k}\right)$, skąd $t = T \cdot \frac{\log_{10}(1/k)}{\log_{10} 2}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm
    linkLabel: Otwórz lekcję o logarytmach
```

Rozwiąż każde z trzech zadań samodzielnie na kartce, a dopiero potem odsłoń pełne rozwiązanie krok po kroku.

```reveal
title: 'Zadanie 1: Układ optyczny – prawo Snelliusa, siatka dyfrakcyjna i cienka soczewka'
prompt: 'Monochromatyczna wiązka laserowa biegnąca w powietrzu ($n_1 = 1{,}00$) pada pod kątem $\alpha = 45^\circ$ na płaską powierzchnię szklanej płytki równoległościennej ($n_2 = 1{,}50$). Po wyjściu z płytki do powietrza ta sama wiązka pada prostopadle na siatkę dyfrakcyjną o $N = 500\ \text{rys/mm}$, tworząc maksimum drugiego rzędu pod kątem $\theta_2 = 30^\circ$. Następnie wiązką tą oświetlono szczelinę ustawioną w odległości $x = 30\ \text{cm}$ przed cienką soczewką skupiającą o zdolności skupiającej $Z = +5{,}0\ \text{D}$. a) Oblicz kąt załamania $\beta$ wiązki wewnątrz szkła. b) Oblicz długość fali $\lambda$ światła w powietrzu oraz wewnątrz szkła ($\lambda_{\text{szkło}}$), a także wyznacz łączną liczbę jasnych prążków, jakie można zaobserwować na płaskim ekranie ustawionym równolegle do siatki. c) Wyznacz ogniskową $f$, odległość obrazu $y$, powiększenie liniowe $p$ oraz cechy obrazu szczeliny utworzonego przez soczewkę.'
hint: 'W podpunkcie a) użyj prawa Snelliusa $n_1 \sin\alpha = n_2 \sin\beta$. W podpunkcie b) zamień $500\ \text{rys/mm}$ na stałą siatki $d = \frac{1\ \text{mm}}{500}$ i sprawdź ostrożnie, czy najwyższy rząd z warunku $d/\lambda$ daje $\sin\theta_n = 1$ (kąt $90^\circ$ nie trafia w płaski ekran!). W podpunkcie c) przelicz $f = \frac{1}{Z}$ na centymetry i rozwiąż równanie soczewki.'
idea: 'Zadanie łączy trzy filary działu optyki: załamanie na granicy ośrodków zmienia kąt biegu i długość fali w szkle, dyfrakcja na siatce pozwala precyzyjnie zmierzyć długość fali w powietrzu, a cienka soczewka tworzy ostry obraz na ekranie zgodnie z równaniem soczewki.'
parts:
  - label: 'a) Kąt załamania wiązki w szkle'
    task: '\beta = \;?'
    steps:
      - text: 'Zapisujemy prawo załamania Snelliusa na granicy powietrze–szkło ($n_1 = 1{,}00$, $n_2 = 1{,}50$, $\alpha = 45^\circ$):'
        eq: 'n_1 \sin\alpha = n_2 \sin\beta'
        op: 'Dzielimy obie strony przez współczynnik załamania szkła $n_2$ i podstawiamy dane liczbowe'
        why: 'Ponieważ światło przechodzi do ośrodka optycznie gęstszego ($n_2 > n_1$), promień łamie się ku normalnej ($\beta < \alpha$).'
      - eq: '\begin{gathered} \sin\beta = \frac{n_1}{n_2} \sin\alpha \\ = \frac{1{,}00}{1{,}50} \cdot \sin 45^\circ = \frac{2}{3} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2}}{3} \end{gathered}'
        op: 'Obliczamy wartość dziesiętną $\sin\beta \approx 0{,}4714$ i odczytujemy kąt załamania z tablic lub funkcji $\arcsin$'
        why: 'Obie strony równania są wielkościami bezwymiarowymi, a warunek $0 < \sin\beta < 1$ jest spełniony.'
    final: '\sin\beta \approx 0{,}471 \implies \beta \approx 28{,}1^\circ'
  - label: 'b) Długość fali w powietrzu i szkle oraz liczba prążków na płaskim ekranie'
    task: '\lambda = \;?, \quad \lambda_{\text{szkło}} = \;?, \quad N_{\text{prążków}} = \;?'
    steps:
      - text: 'Obliczamy stałą siatki dyfrakcyjnej $d$ z liczby rys na milimetr $N = 500\ \text{rys/mm}$:'
        eq: 'd = \frac{1\ \text{mm}}{500} = \frac{10^{-3}\ \text{m}}{500} = 2{,}00 \cdot 10^{-6}\ \text{m} = 2000\ \text{nm}'
        op: 'Zapisujemy warunek maksimum $n$-tego rzędu $d \sin\theta_n = n \lambda$ dla $n = 2$, wyznaczamy $\lambda$ i podstawiamy dane liczbowe'
        why: 'Wiązka po przejściu przez płytkę równoległościenną wraca do powietrza z pierwotną długością fali $\lambda$, a na siatkę pada prostopadle.'
      - eq: '\begin{gathered} \lambda = \frac{d \sin\theta_2}{2} \\ = \frac{2{,}00 \cdot 10^{-6}\ \text{m} \cdot \sin 30^\circ}{2} = \frac{2{,}00 \cdot 10^{-6}\ \text{m} \cdot 0{,}50}{2} \end{gathered}'
        op: 'Obliczamy $\lambda$ w metrach i nanometrach, a następnie dzielimy ją przez $n_2 = 1{,}50$, aby otrzymać długość fali wewnątrz szkła'
        why: 'W szkle częstotliwość światła nie zmienia się, lecz prędkość spada $n_2$ razy, więc $\lambda_{\text{szkło}} = \frac{\lambda}{n_2}$.'
      - eq: '\begin{gathered} \lambda = 5{,}00 \cdot 10^{-7}\ \text{m} = 500\ \text{nm} \\ \lambda_{\text{szkło}} = \frac{500\ \text{nm}}{1{,}50} \approx 333\ \text{nm} \end{gathered}'
        op: 'Sprawdzamy maksymalny rząd widma z warunku $\sin\theta_n = \frac{n\lambda}{d} < 1$ dla płaskiego ekranu'
        why: 'Obliczamy iloraz $\frac{d}{\lambda} = \frac{2000\ \text{nm}}{500\ \text{nm}} = 4{,}00$; dla $n = 4$ dostajemy dokładnie $\sin\theta_4 = 1$, czyli $\theta_4 = 90^\circ$ – taki promień biegnie wzdłuż siatki i nie pada na płaski ekran!'
      - eq: '\begin{gathered} \frac{n \lambda}{d} < 1 \iff n < \frac{2000\ \text{nm}}{500\ \text{nm}} = 4 \implies n_{\max} = 3 \\ N_{\text{prążków}} = 2 n_{\max} + 1 = 2 \cdot 3 + 1 \end{gathered}'
        op: 'Zliczamy prążek zerowy oraz po trzy prążki po obu stronach osi optycznej'
        why: 'Obraz dyfrakcyjny na ekranie jest symetryczny względem prążka centralnego $n = 0$ (rzędy $-3, -2, -1, 0, +1, +2, +3$).'
    final: '\lambda = 500\ \text{nm}, \quad \lambda_{\text{szkło}} \approx 333\ \text{nm}, \quad N_{\text{prążków}} = 7'
  - label: 'c) Położenie, powiększenie i cechy obrazu w cienkiej soczewce'
    task: 'f = \;?, \quad y = \;?, \quad p = \;?'
    steps:
      - text: 'Wyznaczamy ogniskową soczewki ze zdolności skupiającej $Z = +5{,}0\ \text{D} = +5{,}0\ \text{m}^{-1}$ (znak dodatni potwierdza, że soczewka jest skupiająca):'
        eq: 'f = \frac{1}{Z} = \frac{1}{5{,}0\ \text{m}^{-1}} = 0{,}20\ \text{m} = 20\ \text{cm}'
        op: 'Zapisujemy równanie cienkiej soczewki, wyznaczamy $\frac{1}{y}$ i podstawiamy $f = 20\ \text{cm}$ oraz $x = 30\ \text{cm}$'
        why: 'Przedmiot leży w przedziale $f < x < 2f$ ($20\ \text{cm} < 30\ \text{cm} < 40\ \text{cm}$), więc przewidujemy obraz rzeczywisty, odwrócony i powiększony.'
      - eq: '\begin{gathered} \frac{1}{y} = \frac{1}{f} - \frac{1}{x} \\ = \frac{1}{20\ \text{cm}} - \frac{1}{30\ \text{cm}} = \frac{3 - 2}{60\ \text{cm}} = \frac{1}{60\ \text{cm}} \end{gathered}'
        op: 'Odwracamy ułamek, aby otrzymać $y$, i obliczamy powiększenie liniowe $p = \frac{|y|}{x}$'
        why: 'Znak $y = +60\ \text{cm} > 0$ i powiększenie $p = 2{,}0 > 1$ potwierdzają wszystkie trzy cechy obrazu: rzeczywisty (do rzutowania na ekran), odwrócony i dwukrotnie powiększony.'
    final: 'f = 20\ \text{cm}, \quad y = +60\ \text{cm}, \quad p = \frac{60\ \text{cm}}{30\ \text{cm}} = 2{,}0'
result: 'Światło załamuje się w szkle pod kątem $28{,}1^\circ$, ma długość fali $500\ \text{nm}$ w powietrzu ($333\ \text{nm}$ w szkle) i tworzy na płaskim ekranie $7$ jasnych prążków (bo 4. rząd ugiąłby się o $90^\circ$). Cienka soczewka o ogniskowej $20\ \text{cm}$ tworzy w odległości $60\ \text{cm}$ obraz rzeczywisty, odwrócony i dwukrotnie powiększony.'
```

```reveal
title: 'Zadanie 2: Diagnostyka PET – rozpad β⁺ fluoru-18, transport próbki i anihilacja pary'
prompt: 'W pozytonowej tomografii emisyjnej (PET) wykorzystuje się glukozę znakowaną izotopem fluoru ${}^{18}_{9}\text{F}$, który ulega rozpadowi $\beta^+$ z czasem połowicznego rozpadu $T = 110\ \text{min}$. Wyemitowany pozyton po wyhamowaniu w tkance anihiluje z napotkanym elektronem (przy zaniedbywalnie małych energiach kinetycznych obu cząstek) z emisją dwóch fotonów $\gamma$. Dane: $m_e c^2 = 0{,}511\ \text{MeV}$, $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$. a) Zapisz równanie rozpadu $\beta^+$ jądra ${}^{18}_{9}\text{F}$ (powstaje izotop tlenu $\text{O}$) oraz oblicz, jaki procent początkowej aktywności próbki pozostanie po czasie transportu $t_1 = 275\ \text{min}$. b) Oblicz, po jakim czasie $t_2$ od wytworzenia próbki jej aktywność spadnie do $10\%$ wartości początkowej. c) Uzasadnij na podstawie zasady zachowania pędu, dlaczego w tej anihilacji powstają dwa fotony lecące w przeciwnych kierunkach, oraz oblicz energię (w $\text{MeV}$ i $\text{J}$), częstotliwość $f$ i długość fali $\lambda$ każdego z nich.'
hint: 'W podpunkcie a) w rozpadzie $\beta^+$ proton zmienia się w neutron, więc liczba atomowa $Z$ maleje o $1$, a liczba masowa $A$ pozostaje bez zmian (nie zapomnij o neutrinie elektronowym $\nu_e$!). Dla wykładnika $t_1/T = 2{,}5$ użyj własności $\left(\frac{1}{2}\right)^{2{,}5} = \frac{1}{2^2 \sqrt{2}}$. W podpunkcie b) zlogarytmuj równanie $2^{t_2/T} = 10$. W podpunkcie c) całkowita energia spoczynkowa pary wynosi $2 m_e c^2$, a oba fotony są jednakowe.'
idea: 'Zadanie prezentuje realne zastosowanie medyczne fizyki jądrowej: aktywność radiofarmaceutyku maleje wykładniczo podczas transportu ze względu na krótki czas połowicznego rozpadu, a detektory pierścieniowe PET wykorzystują fakt, że dwa fotony anihilacyjne o energii $0{,}511\ \text{MeV}$ biegną dokładnie w przeciwnych kierunkach wzdłuż jednej prostej.'
parts:
  - label: 'a) Równanie rozpadu β⁺ i ułamek aktywności po 275 min'
    task: '\frac{A(t_1)}{A_0} = \;?'
    steps:
      - text: 'W rozpadzie $\beta^+$ jądro emituje pozyton ${}^{0}_{+1}\text{e}$ oraz neutrino elektronowe $\nu_e$, więc liczba atomowa maleje z $9$ do $8$ (tlen), a liczba masowa $18$ nie ulega zmianie:'
        eq: '{}^{18}_{9}\text{F} \longrightarrow {}^{18}_{8}\text{O} + {}^{0}_{+1}\text{e} + \nu_e'
        op: 'Obliczamy krotność czasu połowicznego rozpadu $\frac{t_1}{T}$ dla $t_1 = 275\ \text{min}$ i $T = 110\ \text{min}$'
        why: 'Aktywność próbki jest wprost proporcjonalna do liczby nierozpadłych jąder, więc spełnia to samo prawo rozpadu $A(t) = A_0 \left(\frac{1}{2}\right)^{t/T}$.'
      - eq: '\frac{t_1}{T} = \frac{275\ \text{min}}{110\ \text{min}} = 2{,}5'
        op: 'Podstawiamy wykładnik $2{,}5 = 2 + \frac{1}{2}$ do prawa rozpadu promieniotwórczego'
        why: 'Rozbicie wykładnika na część całkowitą i ułamkową pozwala obliczyć wartość potęgi zarówno bez kalkulatora naukowego, jak i skontrolować wynik kalkulatora.'
      - eq: '\begin{gathered} \frac{A(t_1)}{A_0} = \left(\frac{1}{2}\right)^{2{,}5} = \frac{1}{2^2 \cdot \sqrt{2}} \\ = \frac{1}{4 \cdot 1{,}4142} \approx 0{,}1768 \end{gathered}'
        op: 'Zapisujemy wynik w procentach'
        why: 'Wartość leży rozsądnie pomiędzy $\left(\frac{1}{2}\right)^2 = 25\%$ a $\left(\frac{1}{2}\right)^3 = 12{,}5\%$.'
    final: '\frac{A(275\ \text{min})}{A_0} \approx 17{,}7\%'
  - label: 'b) Czas spadku aktywności do 10% wartości początkowej'
    task: 't_2 = \;?'
    steps:
      - text: 'Wstawiamy warunek $\frac{A(t_2)}{A_0} = 0{,}10 = \frac{1}{10}$ do prawa rozpadu promieniotwórczego:'
        eq: '\left(\frac{1}{2}\right)^{t_2/T} = \frac{1}{10} \iff 2^{t_2/T} = 10'
        op: 'Logarytmujemy obie strony równania logarytmem dziesiętnym ($\log_{10} 10 = 1$)'
        why: 'Niewiadoma $t_2$ stoi w wykładniku potęgi, a własność $\log_{10}(a^b) = b\log_{10} a$ sprowadza wykładnik przed logarytm.'
      - eq: '\frac{t_2}{T} \cdot \log_{10} 2 = \log_{10} 10 = 1 \implies t_2 = \frac{T}{\log_{10} 2}'
        op: 'Podstawiamy $T = 110\ \text{min}$ oraz $\log_{10} 2 \approx 0{,}30103$ i obliczamy $t_2$'
        why: 'Kontrola szacunkowa: $2^3 = 8 < 10 < 16 = 2^4$, więc czas $t_2$ musi być nieco większy niż $3T = 330\ \text{min}$.'
      - eq: 't_2 = \frac{110\ \text{min}}{0{,}30103}'
        op: 'Wykonujemy dzielenie ($365{,}4\ \text{min}$), zaokrąglamy wynik do pełnych minut i podajemy równoważnik w godzinach i minutach'
        why: 'Czas $365\ \text{min} = 6\ \text{h}\ 5\ \text{min}$ tłumaczy, dlaczego radiofarmaceutyki PET muszą być wytwarzane w cyklotronach blisko szpitali.'
    final: 't_2 \approx 365\ \text{min} = 6\ \text{h}\ 5\ \text{min}'
  - label: 'c) Uzasadnienie emisji dwóch fotonów oraz ich energia, częstotliwość i długość fali'
    task: 'E_\gamma = \;?, \quad f = \;?, \quad \lambda = \;?'
    steps:
      - text: 'Całkowity pęd spoczywającej pary elektron–pozyton przed anihilacją wynosi $\vec{p}_{\text{przed}} = \vec{0}$. Ponieważ każdy foton niesie niezerowy pęd o wartości $p_\gamma = \frac{E_\gamma}{c} > 0$, emisja jednego fotonu złamałaby zasadę zachowania pędu! Aby suma wektorowa pędów po anihilacji również wynosiła $\vec{0}$, muszą powstać co najmniej **dwa** fotony o równych co do wartości pędach ($\vec{p}_1 + \vec{p}_2 = \vec{0} \implies p_1 = p_2$), lecące w dokładnie przeciwnych kierunkach. Z równości pędów wynika równość ich energii ($E_{\gamma 1} = E_{\gamma 2} = E_\gamma$).'
        eq: '\begin{gathered} 2 E_\gamma = 2 m_e c^2 \\ \implies E_\gamma = m_e c^2 = 0{,}511\ \text{MeV} \end{gathered}'
        op: 'Przeliczamy energię pojedynczego fotonu z megaelektronowoltów na dżule'
        why: 'Do obliczenia częstotliwości z $E_\gamma = hf$ potrzebujemy energii w dżulach.'
      - eq: '\begin{gathered} E_\gamma = 0{,}511 \cdot 1{,}602 \cdot 10^{-13}\ \text{J} \\ \approx 8{,}186 \cdot 10^{-14}\ \text{J} \end{gathered}'
        op: 'Zapisujemy wzory na częstotliwość $f = \frac{E_\gamma}{h}$ oraz bezpośrednio na długość fali $\lambda = \frac{hc}{E_\gamma}$ i podstawiamy dane liczbowe'
        why: 'Bezpośredni wzór $\lambda = \frac{hc}{E_\gamma}$ chroni przed podwójnym zaokrągleniem, a kontrola jednostek daje $\frac{\text{J}}{\text{J}\cdot\text{s}} = \text{Hz}$ oraz $\frac{\text{J}\cdot\text{s}\cdot\text{m/s}}{\text{J}} = \text{m}$.'
      - eq: '\begin{gathered} f = \frac{8{,}186 \cdot 10^{-14}\ \text{J}}{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}} \\ \lambda = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s}}{8{,}186 \cdot 10^{-14}\ \text{J}} \end{gathered}'
        op: 'Wykonujemy oba dzielenia ($f \approx 1{,}2347 \cdot 10^{20}\ \text{Hz}$, $\lambda \approx 2{,}430 \cdot 10^{-12}\ \text{m}$) i zapisujemy wyniki z użyciem pikometrów ($1\ \text{pm} = 10^{-12}\ \text{m}$)'
        why: 'Długość fali $2{,}43\ \text{pm}$ (równa komptonowskiej długości fali elektronu) leży głęboko w zakresie twardego promieniowania $\gamma$.'
    final: '\begin{gathered} E_\gamma = 0{,}511\ \text{MeV} \approx 8{,}19 \cdot 10^{-14}\ \text{J} \\ f \approx 1{,}23 \cdot 10^{20}\ \text{Hz}, \quad \lambda \approx 2{,}43\ \text{pm} \end{gathered}'
result: 'Po $275\ \text{min}$ pozostaje $17{,}7\%$ aktywności fluoru-18, a spadek do $10\%$ następuje po ok. $365\ \text{min}$. Zasada zachowania pędu wymusza emisję dwóch przeciwnie skierowanych fotonów γ o energii $0{,}511\ \text{MeV}$, częstotliwości $1{,}23 \cdot 10^{20}\ \text{Hz}$ i długości fali $2{,}43\ \text{pm}$.'
```

```reveal
title: 'Zadanie 3: Relatywistyczny akcelerator elektronów i promieniowanie hamowania'
prompt: 'W akceleratorze medycznym elektrony rozpędzono ze spoczynku do prędkości $v = 0{,}80\,c$. Następnie strumień elektronów uderza w wolframową tarczę, gdzie część elektronów oddaje całą swoją energię kinetyczną w jednym akcie emisji fotonu promieniowania rentgenowskiego (tzw. promieniowania hamowania). Dane: energia spoczynkowa elektronu $E_0 = m_e c^2 = 0{,}511\ \text{MeV}$, $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$. a) Oblicz czynnik Lorentza $\gamma$, energię całkowitą $E$ oraz relatywistyczną energię kinetyczną $E_k$ elektronu (w $\text{MeV}$) i porównaj ją z wartością obliczoną błędnie ze wzoru klasycznego $E_{k,\text{klas}} = \frac{1}{2}m_e v^2$. b) Oblicz napięcie przyspieszające $U$ (w $\text{kV}$) potrzebne do nadania elektronowi tej energii kinetycznej oraz najkrótszą możliwą długość fali $\lambda_{\min}$ fotonu emitowanego w tarczy.'
hint: 'W podpunkcie a) dla $v/c = 0{,}80$ zwróć uwagę na trójkę pitagorejską $3\text{–}4\text{–}5$: $\sqrt{1 - 0{,}80^2} = \sqrt{0{,}36} = 0{,}60$, więc $\gamma = \frac{5}{3}$ jest dokładnym ułamkiem! W podpunkcie b) praca pola elektrycznego $eU$ jest równa relatywistycznej energii kinetycznej $E_k$, a najkrótszą falę $\lambda_{\min}$ ma foton unoszący całą tę energię ($E_{\text{fot},\max} = E_k$).'
idea: 'Przy prędkościach porównywalnych z $c$ klasyczne wyrażenie $\frac{1}{2}mv^2$ daje ponad dwukrotnie zaniżony wynik – zarówno do wyznaczenia wymaganego napięcia przyspieszającego, jak i krótkofalowej granicy widma rentgenowskiego trzeba użyć relatywistycznej energii kinetycznej $E_k = (\gamma - 1)m_e c^2$.'
parts:
  - label: 'a) Czynnik Lorentza, energia całkowita i relatywistyczna energia kinetyczna'
    task: '\gamma = \;?, \quad E = \;?, \quad E_k = \;?'
    steps:
      - text: 'Wyznaczamy czynnik Lorentza $\gamma$ dla prędkości $v = 0{,}80\,c$:'
        eq: '\begin{gathered} \gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}} = \frac{1}{\sqrt{1 - 0{,}80^2}} \\ = \frac{1}{\sqrt{1 - 0{,}64}} = \frac{1}{\sqrt{0{,}36}} = \frac{1}{0{,}60} = \frac{5}{3} \end{gathered}'
        op: 'Obliczamy energię całkowitą $E = \gamma E_0$ oraz relatywistyczną energię kinetyczną $E_k = (\gamma - 1)E_0$'
        why: 'Użycie dokładnego ułamka $\gamma = \frac{5}{3}$ (zatem $\gamma - 1 = \frac{2}{3}$) eliminuje błędy zaokrągleń pośrednich.'
      - eq: '\begin{gathered} E = \frac{5}{3} \cdot 0{,}511\ \text{MeV} \approx 0{,}852\ \text{MeV} \\ E_k = \left(\frac{5}{3} - 1\right) \cdot 0{,}511\ \text{MeV} = \frac{2}{3} \cdot 0{,}511\ \text{MeV} \approx 0{,}3407\ \text{MeV} \end{gathered}'
        op: 'Dla porównania obliczamy błędny wynik klasyczny $E_{k,\text{klas}} = \frac{1}{2} m_e v^2 = \frac{1}{2} \left(\frac{v}{c}\right)^2 m_e c^2$'
        why: 'Zapisanie $m_e v^2$ jako $(v/c)^2 E_0$ pozwala od razu porównać wynik klasyczny z relatywistycznym w tej samej jednostce $\text{MeV}$.'
      - eq: '\begin{gathered} E_{k,\text{klas}} = \frac{1}{2} \cdot 0{,}80^2 \cdot 0{,}511\ \text{MeV} \\ = 0{,}32 \cdot 0{,}511\ \text{MeV} \approx 0{,}164\ \text{MeV} \end{gathered}'
        op: 'Obliczamy dokładny stosunek $\frac{E_k}{E_{k,\text{klas}}} = \frac{2/3}{0{,}32} = \frac{25}{12} \approx 2{,}08$ i zaokrąglamy $E_k$ do trzech cyfr znaczących'
        why: 'Przy prędkości $0{,}80\,c$ wzór nierelatywistyczny zaniża rzeczywistą energię kinetyczną elektronu ponad dwukrotnie!'
    final: '\begin{gathered} \gamma = \frac{5}{3} \approx 1{,}67, \quad E \approx 0{,}852\ \text{MeV} \\ E_k \approx 0{,}341\ \text{MeV}\ (> 2 \cdot E_{k,\text{klas}}) \end{gathered}'
  - label: 'b) Napięcie przyspieszające i najkrótsza długość fali promieniowania hamowania'
    task: 'U = \;?, \quad \lambda_{\min} = \;?'
    steps:
      - text: 'Twierdzenie o pracy i energii kinetycznej $eU = E_k$ pozostaje ściśle słuszne w szczególnej teorii względności, o ile po prawej stronie stoi relatywistyczna energia kinetyczna $E_k = 0{,}3407\ \text{MeV} = 340{,}7\ \text{keV}$:'
        eq: 'U = \frac{E_k}{e} = \frac{340{,}7\ \text{keV}}{e} = 340{,}7\ \text{kV} \approx 341\ \text{kV}'
        op: 'Przeliczamy energię $E_k$ na dżule, aby wyznaczyć długość fali fotonu o maksymalnej energii $E_{\text{fot},\max} = E_k$'
        why: 'Foton o maksymalnej energii odpowiada najkrótszej długości fali $\lambda_{\min} = \frac{hc}{E_k}$, ponieważ energia jest odwrotnie proporcjonalna do długości fali.'
      - eq: '\begin{gathered} E_k = 0{,}3407 \cdot 1{,}602 \cdot 10^{-13}\ \text{J} \approx 5{,}458 \cdot 10^{-14}\ \text{J} \\ \lambda_{\min} = \frac{hc}{E_k} \\ = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s}}{5{,}458 \cdot 10^{-14}\ \text{J}} \end{gathered}'
        op: 'Wykonujemy dzielenie ($1{,}989 \cdot 10^{-25} / 5{,}458 \cdot 10^{-14}$) i zamieniamy metry na pikometry'
        why: 'Jednostki: $\frac{\text{J}\cdot\text{s}\cdot\text{m/s}}{\text{J}} = \text{m}$; wynik rzędu kilku pikometrów to twarde promieniowanie rentgenowskie używane m.in. w radioterapii.'
    final: 'U \approx 341\ \text{kV}, \quad \lambda_{\min} \approx 3{,}64 \cdot 10^{-12}\ \text{m} = 3{,}64\ \text{pm}'
result: 'Dla elektronu o prędkości $0{,}80\,c$ czynnik Lorentza wynosi $\frac{5}{3}$, energia całkowita $0{,}852\ \text{MeV}$, a energia kinetyczna $0{,}341\ \text{MeV}$ (ponad dwukrotnie więcej niż daje wzór klasyczny). Wymagane napięcie przyspieszające wynosi $341\ \text{kV}$, a najkrótsza fala promieniowania hamowania ma długość $3{,}64\ \text{pm}$.'
```

## Sprawdź swoją intuicję maturalną – quiz (5 pytań)

```quiz
title: 'Warsztat optyki i fizyki współczesnej – test kontrolny'
questions:
  - question: 'Światło monochromatyczne o długości fali $\lambda_0 = 600\ \text{nm}$ w próżni przechodzi do szkła o współczynniku załamania $n = 1{,}50$. Jak zmieniają się częstotliwość $f$, prędkość $v$ i długość fali $\lambda$ tego światła w szkle?'
    options:
      - text: 'Częstotliwość rośnie do $1{,}5 f$, prędkość maleje do $\frac{2}{3}c$, a długość fali nie zmienia się.'
        feedback: 'Częstotliwość fali zależy wyłącznie od źródła i nigdy nie zmienia się przy przejściu między ośrodkami!'
      - text: 'Częstotliwość pozostaje stała, prędkość maleje do $2{,}0 \cdot 10^8\ \text{m/s}$, a długość fali maleje do $400\ \text{nm}$.'
        correct: true
      - text: 'Częstotliwość maleje do $\frac{2}{3} f$, prędkość spada do $2{,}0 \cdot 10^8\ \text{m/s}$, a długość fali rośnie do $900\ \text{nm}$.'
        feedback: 'W ośrodku optycznie gęstszym światło porusza się wolniej, a grzbiety fali zagęszczają się – długość fali maleje $n$ razy, a nie rośnie.'
      - text: 'Wszystkie trzy wielkości ($f$, $v$, $\lambda$) maleją $1{,}5$ razy.'
        feedback: 'Gdyby jednocześnie malały $f$ i $\lambda$, to ze związku $v = \lambda f$ prędkość musiałaby spaść $n^2 = 2{,}25$ razy zamiast $1{,}5$ razy.'
    explanation: |
      Przy przejściu do ośrodka o współczynniku załamania $n = 1{,}50$ częstotliwość fali $f$ jest niezmienna, prędkość spada do $v = \frac{c}{n} = \frac{3{,}0 \cdot 10^8}{1{,}50} = 2{,}0 \cdot 10^8\ \text{m/s}$, a ze związku $\lambda = \frac{v}{f}$ długość fali maleje $n$ razy: $\lambda = \frac{600\ \text{nm}}{1{,}50} = 400\ \text{nm}$.
  - question: 'Foton o energii $6{,}0\ \text{eV}$ pada na metal o pracy wyjścia $W = 2{,}0\ \text{eV}$ i wybija fotoelektron o maksymalnej energii kinetycznej. Jak zmieni się najmniejsza długość fali de Broglie''a $\lambda_{\min}$ wybijanych fotoelektronów, jeśli zastąpimy to źródło światłem o dwukrotnie większym natężeniu, ale tej samej częstotliwości?'
    options:
      - text: 'Zmaleje dwukrotnie, bo fotony przekazują dwukrotnie większą energię.'
        feedback: 'Zwiększenie natężenia światła przy stałej częstotliwości podwaja liczbę fotonów na sekundę, ale nie zmienia energii pojedynczego fotonu $E = hf$.'
      - text: 'Zmaleje $\sqrt{2}$ razy, bo pęd rośnie proporcjonalnie do pierwiastka z energii.'
        feedback: 'To byłaby poprawna odpowiedź, gdyby dwukrotnie wzrosła energia kinetyczna $E_{k,\max}$ (np. ze wzrostem częstotliwości do odpowiedniej wartości), a nie natężenie światła.'
      - text: 'Wzrośnie dwukrotnie, bo wzrośnie natężenie fotoprądu nasycenia.'
        feedback: 'Natężenie fotoprądu nasycenia rzeczywiście wzrośnie dwukrotnie, ale nie zmienia ono prędkości ani pędu pojedynczego fotoelektronu.'
      - text: 'Nie zmieni się, ponieważ nie zmienia się maksymalna energia kinetyczna ani pęd pojedynczego fotoelektronu.'
        correct: true
    explanation: |
      Przy stałej częstotliwości $f$ energia pojedynczego fotonu $hf = 6{,}0\ \text{eV}$ pozostaje taka sama, więc z równania Einsteina–Millikana $E_{k,\max} = hf - W = 4{,}0\ \text{eV}$ nie ulega zmianie. Nie zmienia się zatem ani $p_{\max} = \sqrt{2m_e E_{k,\max}}$, ani $\lambda_{\min} = \frac{h}{p_{\max}}$. Podwojenie natężenia podwaja jedynie liczbę wybijanych elektronów na sekundę.
  - question: 'Spoczywające jądro ciężkie o masie $M$ rozpada się na lekką cząstkę o masie $m$ i jądro odrzutu o masie $M_{\text{odrz}} = 49\,m$. Jaką część całkowitej energii kinetycznej produktów rozpadu $Q$ uniesie lekka cząstka?'
    options:
      - text: '$\frac{49}{50} Q = 98\%\ Q$'
        correct: true
      - text: '$\frac{1}{50} Q = 2\%\ Q$'
        feedback: 'Pomylono role mas: $\frac{1}{50} Q$ to część energii, która przypada ciężkiemu jądru odrzutu, bo w relacji $E_k = \frac{p^2}{2m}$ masa stoi w mianowniku!'
      - text: '$\frac{1}{2} Q = 50\%\ Q$'
        feedback: 'Równe co do wartości są **pędy** obu produktów ($p_1 = p_2$), a nie ich energie kinetyczne! Energie dzielą się po równo tylko wtedy, gdy oba produkty mają identyczne masy.'
      - text: '$\frac{7}{8} Q = 87{,}5\%\ Q$'
        feedback: 'Stosunek energii kinetycznych jest równy odwrotności stosunku samych mas ($\frac{49}{1}$), a nie ich pierwiastków ($\frac{7}{1}$).'
    explanation: |
      Z zasady zachowania pędu oba produkty mają równe wartości pędu ($p_m = p_{\text{odrz}} = p$). Ponieważ $E_k = \frac{p^2}{2m}$, zachodzi $\frac{E_{k,m}}{E_{k,\text{odrz}}} = \frac{M_{\text{odrz}}}{m} = 49$. Stąd lekka cząstka otrzymuje ułamek $\frac{49}{49 + 1} = \frac{49}{50} = 98\%$ całej energii wydzielonej $Q$.
  - question: 'W pewnej próbce promieniotwórczej w ciągu $30\ \text{minut}$ **rozpadło się** $75\%$ początkowej liczby jąder izotopu. Ile wynosi czas połowicznego rozpadu $T$ tego izotopu?'
    options:
      - text: '$7{,}5\ \text{min}$'
        feedback: 'Podzielono $30\ \text{min}$ przez $4$, myląc krotność $4$-krotnego spadku liczby jąder ($\frac{1}{4} = \left(\frac{1}{2}\right)^2$) z czterema okresami połowicznego rozpadu.'
      - text: '$22{,}5\ \text{min}$'
        feedback: 'Pomnożono $30\ \text{min}$ przez $0{,}75$, co zakłada błędnie liniowy, a nie wykładniczy przebieg rozpadu.'
      - text: '$15\ \text{min}$'
        correct: true
      - text: '$10\ \text{min}$'
        feedback: 'Po trzech okresach połowicznego rozpadu ($3 \cdot 10\ \text{min}$) pozostałoby $\frac{1}{8} = 12{,}5\%$ jąder, czyli rozpadłoby się aż $87{,}5\%$, a nie $75\%$.'
    explanation: |
      Skoro rozpadło się $75\%$ początkowej liczby jąder, to **pozostało** $100\% - 75\% = 25\% = \frac{1}{4} = \left(\frac{1}{2}\right)^2$ jąder. Oznacza to, że w ciągu $30\ \text{min}$ upłynęły dokładnie $2$ czasy połowicznego rozpadu: $2T = 30\ \text{min} \implies T = 15\ \text{min}$.
  - question: 'Spoczywająca para elektron–pozyton ($m_e c^2 = 0{,}511\ \text{MeV}$) anihiluje z emisją dwóch fotonów $\gamma$. Dlaczego w próżni nie może dojść do emisji tylko jednego fotonu o energii $1{,}022\ \text{MeV}$?'
    options:
      - text: 'Ponieważ energia $1{,}022\ \text{MeV}$ przekracza maksymalną możliwą energię pojedynczego fotonu w przyrodzie.'
        feedback: 'Nie istnieje górne ograniczenie na energię fotonu – w promieniowaniu kosmicznym obserwuje się fotony o energiach miliardy razy większych.'
      - text: 'Ponieważ złamałoby to zasadę zachowania pędu: początkowy pęd układu wynosi zero, a pojedynczy foton ma niezerowy pęd $p = \frac{E}{c}$.'
        correct: true
      - text: 'Ponieważ złamałoby to zasadę zachowania ładunku elektrycznego.'
        feedback: 'Ładunek pary $e^- + e^+$ wynosi $(-e) + (+e) = 0$, a ładunek fotonu również wynosi $0$, więc ładunek byłby zachowany zarówno przy jednym, jak i przy dwóch fotonach.'
      - text: 'Ponieważ w anihilacji zawsze musi powstać jedno neutrino unoszące nadmiar energii.'
        feedback: 'W czystej anihilacji elektromagnetycznej pary $e^- + e^+$ nie powstają neutrina – cała energia przechodzi w fotony $\gamma$.'
    explanation: |
      Całkowity pęd spoczywającej pary elektron–pozyton wynosi $\vec{0}$. Pojedynczy foton poruszający się z prędkością $c$ ma niezerowy pęd o wartości $p = \frac{E}{c} \neq 0$, więc nie może zrównoważyć zerowego pędu początkowego. Dopiero dwa (lub więcej) fotony lecące w przeciwnych kierunkach dają zerowy pęd wypadkowy.
```

```callout
kind: podsumowanie
title: Pięć żelaznych nawyków w zadaniach z optyki i fizyki współczesnej
text: |
  - **Zawsze łącz ogniwa jedną wspólną wielkością:** w łańcuchach kwantowych mostem między atomem a fotoefektem jest energia fotonu $E_{\text{fot}}$, a mostem między fotoefektem a falą de Broglie'a jest maksymalna energia kinetyczna $E_{k,\max} = eU_h$.
  - **Odróżniaj „ile pozostało” od „ile się rozpadło”:** wzór $N(t) = N_0 \left(\frac{1}{2}\right)^{t/T}$ podaje liczbę jąder **nierozpadłych**, natomiast liczba jąder rozpadłych wynosi $\Delta N = N_0 - N(t)$.
  - **W rozpadach i anihilacji pilnuj jednocześnie energii i pędu:** deficyt masy daje energię wydzieloną $Q$, ale to zasada zachowania pędu decyduje, że w rozpadzie $\alpha$ ponad $98\%$ energii zabiera lekka cząstka $\alpha$, a w anihilacji spoczywającej pary powstają co najmniej dwa przeciwnie skierowane fotony.
  - **Kontroluj granice geometryczne i relatywistyczne:** w siatce dyfrakcyjnej rząd z $\sin\theta_n = 1$ ($\theta = 90^\circ$) nie pada na płaski ekran; przy prędkościach rzędu ułamka $c$ zawsze stosuj $E_k = (\gamma - 1)mc^2$ zamiast $\frac{1}{2}mv^2$.
  - **Ujednolicona arytmetyka jednostek:** przed podstawieniem do wzoru ze stałą $h$ lub masą $m$ przelicz $\text{eV}$ i $\text{MeV}$ na dżule, a $\text{nm}$ i $\text{pm}$ na metry – i zawsze sprawdź wymiar końcowego wyniku.
```
