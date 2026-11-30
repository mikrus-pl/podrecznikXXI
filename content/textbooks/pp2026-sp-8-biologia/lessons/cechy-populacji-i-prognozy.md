---
title: "Portret populacji: jak przewidzieć jej przyszłość"
requirements: ["11.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz sześć podstawowych cech populacji: liczebność (wraz z zagęszczeniem), rozmieszczenie, strukturę płciową, strukturę wiekową, rozrodczość i śmiertelność,'
  - 'wskażesz, w jakich warunkach przyrodniczych powstaje rozmieszczenie skupiskowe, równomierne i losowe,'
  - 'odczytasz piramidę wiekową i rozpoznasz populację rosnącą, ustabilizowaną oraz wymierającą,'
  - 'na podstawie danych liczbowych ocenisz stan populacji i sformułujesz prognozę jej zmian.'
keywords: [populacja, liczebność, zagęszczenie, rozmieszczenie skupiskowe, rozmieszczenie równomierne, rozmieszczenie losowe, struktura płciowa, struktura wiekowa, piramida wiekowa, rozrodczość, śmiertelność]
---

## Czy 40 żółwi na torfowisku to powód do radości?

Wyobraź sobie, że badasz rzadkiego żółwia błotnego na niewielkim torfowisku w Polsce. Po tygodniu żmudnego liczenia notujesz w zeszycie wynik: **40 osobników**. Brzmi nieźle? Zanim otworzysz szampana, sprawdź dokładniej, kim są te żółwie.

Okazuje się, że 30 z nich ma ponad 40 lat, 8 to dorosłe samce, tylko 2 to dorosłe samice, a wśród wszystkich 40 nie ma ani jednego młodego osobnika – lisy i jenoty od lat wykopują niemal każde gniazdo z jajami. Ta populacja tylko z pozoru ma się dobrze. Bez pomocy człowieka za kilkanaście lat całkowicie zniknie.

Właśnie dlatego sama liczba głów nigdy nie wystarcza. Aby przewidzieć przyszłość gatunku, ekolog musi sporządzić pełny **portret populacji** oparty na **sześciu podstawowych cechach**.

## 1. Liczebność i zagęszczenie: ile ich jest i czy mają ciasno?

**Liczebność ($N$)** to po prostu łączna liczba osobników tworzących populację na danym obszarze w określonym momencie – na przykład 120 saren w lesie albo 800 żubrów w puszczy.

Sama liczebność potrafi jednak zmylić, jeśli nie znamy wielkości terenu. Porównaj dwie sytuacje:
- w małym lasku o powierzchni $2\ \text{km}^2$ żyje 100 saren,
- w rozległej puszczy o powierzchni $50\ \text{km}^2$ również żyje 100 saren.

W obu miejscach liczebność jest taka sama ($N = 100$), ale warunki życia są zupełnie inne! W pierwszym lasku panuje ogromny tłok – zwierzęta ostro konkurują o pokarm i łatwiej przenoszą choroby. Żeby opisać ten „tłok”, obliczamy **zagęszczenie ($D$)**, czyli liczbę osobników przypadającą na jednostkę powierzchni (np. na $1\ \text{km}^2$, $1\ \text{ha}$ lub $1\ \text{m}^2$) albo objętości (np. bakterie lub plankton w $1\ \text{dm}^3$ wody):

$$
D = \frac{N}{S}
$$

gdzie $N$ to liczebność populacji, a $S$ to powierzchnia (lub objętość) zajmowanego terenu.

```derivation
title: 'Przykład – Porównanie zagęszczenia saren w lasku i w puszczy'
intro: 'W obu miejscach żyje tyle samo saren ($N = 100$), ale zajmują one tereny o zupełnie innej powierzchni.'
steps:
  - label: 'Krok 1 – Zagęszczenie w małym lasku ($S = 2\ \text{km}^2$)'
    text: 'Podstawiamy liczebność $N = 100$ i powierzchnię $S = 2\ \text{km}^2$ do wzoru $D = \frac{N}{S}$:'
    eq: 'D_{\text{lasek}} = \frac{100}{2\ \text{km}^2}'
    op: 'Dzielimy $100$ przez $2$'
    why: 'Obliczamy, ile saren przypada średnio na jeden kilometr kwadratowy małego lasku.'
  - eq: 'D_{\text{lasek}} = 50\ \text{os./km}^2'
    note: 'Bardzo wysokie zagęszczenie – zwierzętom jest bardzo ciasno.'
    op: 'Wykonujemy to samo obliczenie dla rozległej puszczy ($S = 50\ \text{km}^2$)'
    why: 'Tę samą liczebność $N = 100$ podzielimy teraz przez znacznie większą powierzchnię.'
  - label: 'Krok 2 – Zagęszczenie w rozległej puszczy ($S = 50\ \text{km}^2$)'
    eq: 'D_{\text{puszcza}} = \frac{100}{50\ \text{km}^2}'
    op: 'Dzielimy $100$ przez $50$'
    why: 'Większy mianownik daje mniejszy wynik – sarny mają znacznie więcej wolnej przestrzeni.'
  - eq: 'D_{\text{puszcza}} = 2\ \text{os./km}^2'
    note: 'Niskie zagęszczenie – znacznie słabsza konkurencja o pokarm.'
result: 'Przy identycznej liczebności ($N = 100$) zagęszczenie w małym lasku ($50\ \text{os./km}^2$) jest aż **$25$ razy większe** niż w rozległej puszczy ($2\ \text{os./km}^2$).'
```

```callout
kind: definicja
title: 'Liczebność a zagęszczenie'
text: '**Liczebność** mówi, ile łącznie osobników liczy populacja. **Zagęszczenie** mówi, ile osobników przypada na jednostkę powierzchni lub objętości środowiska. Zbyt duże zagęszczenie nasila konkurencję i choroby, a zbyt małe utrudnia znalezienie partnera do rozrodu.'
```

## 2. Rozmieszczenie w przestrzeni: stado, szachownica czy przypadek?

Nawet przy tym samym zagęszczeniu osobniki mogą zajmować teren na trzy różne sposoby. Sam kształt ich rozmieszczenia podpowiada ekologowi, co dzieje się w środowisku.

| Typ rozmieszczenia | Jak wygląda na mapie | Kiedy i dlaczego powstaje | Przykłady z przyrody |
|---|---|---|---|
| **Skupiskowe** (najczęstsze) | osobniki tworzą grupy, stada, kępy z pustymi przestrzeniami między nimi | zasoby (woda, żyzna gleba, cień) występują płatami; zwierzęta łączą się do obrony lub wspólnego polowania; nasiona spadają blisko rośliny matecznej | wataha wilków, stado żubrów, ławica śledzi, kępy borówek w lesie |
| **Równomierne** | osobniki zachowują zbliżone odstępy, jak pola na szachownicy | silna konkurencja o wodę lub światło albo zacięta obrona własnego terytorium; także celowe sadzenie przez człowieka | gniazda ptaków morskich (głuptaków) na klifie, krzewy na suchej pustyni, młode sosny w szkółce leśnej |
| **Losowe** (najrzadsze) | brak wyraźnego wzoru, położenie jednego osobnika nie wpływa na sąsiadów | środowisko jest niemal jednakowe w każdym punkcie, a osobniki ani się nie przyciągają, ani się nie odpychają | pająki na jednolitej łące, mniszki rozsiane przez wiatr na równym trawniku |

```callout
kind: ciekawostka
title: 'Dziób jako linijka'
text: 'Na skalistych wyspach ptaki morskie, takie jak głuptaki, budują gniazda w niemal idealnie równych odstępach. Skąd ta geometria? Każdy ptak siedzący w gnieździe dziobie każdego sąsiada, który podejdzie bliżej niż na długość wyciągniętej szyi! Odległość między gniazdami to więc dokładnie podwójny zasięg dzioba.'
```

## 3. Struktura płciowa i 4. Struktura wiekowa: kto da nowe pokolenie?

### Struktura płciowa

**Struktura płciowa** to proporcja (stosunek) liczby samic do liczby samców w populacji. U wielu gatunków w momencie narodzin wynosi ona w przybliżeniu $1:1$ (po połowie samic i samców), ale w dorosłym życiu może się zmieniać – na przykład samce niektórych ssaków częściej giną podczas walk o terytorium lub dalekich wędrówek.

Dlaczego to ważne dla przyszłości populacji? Ponieważ o liczbie potomstwa najczęściej decyduje **liczba samic**. U gatunków, u których jeden samiec może mieć potomstwo z wieloma samicami (np. u jeleni czy fok), niewielka przewaga samic przyspiesza rozwój populacji. Jeśli jednak w małej populacji niemal zabraknie samic – albo odwrotnie, zostaną same samice – populacja nie zdoła się rozmnażać.

### Struktura wiekowa i piramidy wieku

**Struktura wiekowa** pokazuje udział w populacji trzech grup:
- **osobników młodocianych (przedrozrodczych)** – dopiero dorastają; to od nich zależy liczebność za kilka lat,
- **osobników dorosłych (rozrodczych)** – wydają potomstwo w tej chwili,
- **osobników starych (porozrodczych)** – już się nie rozmnażają.

Najwygodniej przedstawiać strukturę wiekową na wykresie zwanym **piramidą wieku** (na dole są najmłodsi, pośrodku dorośli, na samej górze najstarsi). Jej kształt działa jak prognoza pogody dla gatunku:

| Typ populacji | Kształt piramidy | Przykładowy udział grup | Co to oznacza na przyszłość |
|---|---|---|---|
| **Rosnąca (rozwijająca się)** | szeroka podstawa, wąski wierzchołek (trójkąt) | młode 55%, dorosłe 35%, stare 10% | bardzo dużo młodych wejdzie w wiek rozrodczy – populacja będzie **rosnąć** |
| **Ustabilizowana (w równowadze)** | podstawa zbliżona szerokością do środka (dzwon) | młode 38%, dorosłe 42%, stare 20% | liczba nowych osobników równoważy zgony – liczebność pozostanie **stabilna** |
| **Wymierająca (starzejąca się)** | bardzo wąska podstawa, szeroka góra (odwrócona piramida) | młode 10%, dorosłe 35%, stare 55% | brakuje zastępstwa dla starzejących się pokoleń – populacja **maleje i grozi jej wyginięcie** |

```callout
kind: zapamietaj
title: 'Pierwsze spojrzenie zawsze na dół piramidy'
text: 'Kiedy oceniasz piramidę wiekową, zacznij od jej **podstawy** (osobników młodocianych). Szeroka podstawa zapowiada wzrost, a wąska podstawa – nawet przy dużej liczbie dorosłych i starych osobników – jest sygnałem alarmowym!'
```

## 5. Rozrodczość i 6. Śmiertelność: bilans, który napędza zmianę

Liczebność populacji nigdy nie jest zamrożona. Każdego roku jedni mieszkańcy przybywają, a inni odchodzą:
- **Rozrodczość ($U$)** to liczba nowych osobników przychodzących na świat (wykluwających się, kiełkujących) w określonym czasie, np. w ciągu roku.
- **Śmiertelność ($Z$)** to liczba osobników ginących w tym samym czasie (ze starości, z powodu drapieżników, chorób, mrozu czy głodu).

Do pełnego rachunku trzeba jeszcze dodać **migracje** – czyli przemieszczanie się osobników z innych terenów (**imigracja**, $I$, zwiększa liczebność) albo opuszczenie populacji (**emigracja**, $E$, zmniejsza liczebność). Roczną zmianę liczebności ($\Delta N$) można policzyć prostym bilansem:

$$
\Delta N = (U + I) - (Z + E)
$$

W populacji izolowanej (na przykład na wyspie albo w zamkniętym jeziorze), gdzie nikt nie przychodzi i nie odchodzi ($I = 0$, $E = 0$), decyduje samo porównanie rozrodczości i śmiertelności:
- gdy **$U > Z$** ($\Delta N > 0$) – populacja **rośnie**,
- gdy **$U = Z$** ($\Delta N = 0$) – populacja jest **ustabilizowana**,
- gdy **$U < Z$** ($\Delta N < 0$) – populacja **maleje**.

Co się dzieje, gdy przez wiele dni $U > Z$? Zobacz na przykładzie rzęsy wodnej, która zarasta staw.

```scene
model: biologia/wzrost-populacji
title: Rzęsa wodna zarasta staw
caption: 'Model: bez oporu środowiska powierzchnia zajęta przez rzęsę podwaja się co dzień i cały staw zarasta 14. dnia. Z oporem środowiska rośnie po krzywej S aż do pojemności stawu. Liczby pochodzą z modelu, nie z pomiaru.'
height: 460
start: steps
params: { dzien: 0, dni: 20, odtwarzaj: false, liniowy: false, opor: false }
steps:
  - title: Jedna kępka
    text: 'Do stawu trafiła jedna kępka **rzęsy wodnej** – drobnej rośliny pływającej po wodzie. Populacja jest mała, a jej zagęszczenie znikome: wolnego miejsca, światła i soli mineralnych jest pod dostatkiem.'
    state: { dzien: 0, dni: 20, odtwarzaj: false, liniowy: false, opor: false }
  - title: Rozrodczość większa niż śmiertelność
    text: 'Nowych roślinek przybywa dużo szybciej, niż ich obumiera ($U > Z$). W modelu zajęta powierzchnia podwaja się co dzień. A jednak po tygodniu rzęsa pokrywa dopiero ok. 0,8% stawu.'
    state: { dzien: 7, dni: 20, odtwarzaj: false, opor: false }
  - title: Coraz szybciej
    text: 'Im więcej rzęsy, tym więcej nowych roślinek przybywa każdego dnia. Połowę stawu rzęsa zajmuje 13. dnia, a cały – już 14. Co dalej? Model bez hamulca wymagałby więcej niż całego stawu.'
    state: { dzien: 0, dni: 20, odtwarzaj: true, opor: false }
  - title: Robi się ciasno
    text: 'W prawdziwym stawie nie da się rosnąć bez końca. Gdy **zagęszczenie** rośnie, roślinki konkurują o światło i sole mineralne: rozrodczość spada, śmiertelność rośnie. Wzrost zwalnia – to **opór środowiska**.'
    state: { dzien: 0, dni: 20, odtwarzaj: true, opor: true }
  - title: Populacja ustabilizowana
    text: 'Gdy staw jest prawie pełny, rzęsy przybywa mniej więcej tyle, ile jej obumiera: $U = Z$, więc $\Delta N \approx 0$. Liczebność stoi na poziomie, na który pozwala środowisko.'
    focus: pojemnosc
    state: { dzien: 20, dni: 20, odtwarzaj: false, opor: true }
  - title: Twoja kolej
    text: 'Przesuwaj dni i przełączaj opór środowiska. Którego dnia rzęsa zajmuje połowę stawu bez oporu środowiska, a którego – z oporem?'
    state: { dzien: 0, dni: 20, odtwarzaj: false, opor: false }
parts:
  - id: staw
    name: Staw z góry
    text: Każdy listek to część populacji rzęsy wodnej. Im większa część stawu jest pokryta, tym większe zagęszczenie.
  - id: odczyt
    name: Odczyt dnia
    text: Jaką część stawu rzęsa zajmuje danego dnia i ile przybyło jej w ciągu doby.
  - id: wykres
    name: Wykres pokrycia stawu
    text: Na osi poziomej dni, na pionowej – jaka część stawu jest zarośnięta.
  - id: krzywa-j
    name: Wzrost bez oporu środowiska
    text: 'Gdy $U > Z$ i nic nie hamuje wzrostu, przybywa coraz szybciej – krzywa wygina się w górę jak litera J.'
  - id: polowa
    name: Połowa stawu
    text: Pomocnicza linia na wysokości 50% – łatwo odczytasz, kiedy rzęsa zajmuje połowę stawu.
  - id: pojemnosc
    name: Pojemność środowiska
    text: 'Najwięcej rzęsy, ile może utrzymać ten staw. Gdy populacja się do niej zbliża, rozrodczość i śmiertelność wyrównują się ($U = Z$).'
controls:
  - { id: opor, label: Opór środowiska, type: toggle, value: false }
  - { id: dzien, label: Dzień, type: slider, min: 0, max: 20, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

```steps
title: 'Jak ekolog stawia diagnozę populacji – 4 kroki'
steps:
  - icon: 📏
    title: 'Sprawdź liczebność i zagęszczenie'
    text: 'Policz osobniki i podziel wynik przez powierzchnię terenu. Oceń, czy w środowisku nie robi się za ciasno albo zbyt pusto.'
  - icon: 🗺️
    title: 'Przyjrzyj się rozmieszczeniu'
    text: 'Skupiska wskazują na nierówne zasoby lub życie w stadzie; równe odstępy zdradzają silną konkurencję albo terytorializm.'
  - icon: 🔺
    title: 'Odczytaj strukturę wiekową i płciową'
    text: 'Sprawdź, czy podstawa piramidy jest szeroka i czy w populacji jest wystarczająco dużo samic i samców zdolnych do rozrodu.'
  - icon: ⚖️
    title: 'Policz bilans rozrodczości, śmiertelności i migracji'
    text: 'Porównaj roczny przyrost z ubytkami. Połącz wszystkie wskazówki w jedną logiczną prognozę na kolejne lata.'
done: 'Można stawiać diagnozy jak prawdziwy ekolog!'
```

## Studia przypadków: sprawdź swoje prognozy!

```reveal
title: 'Przypadek 1: Bobry w dolinie rzeki (obliczenia)'
prompt: 'Na odcinku doliny rzecznej o powierzchni $4\ \text{km}^2$ na początku roku żyły 24 bobry. W ciągu roku urodziło się 14 młodych, a 2 osobniki przypłynęły z sąsiedniego dorzecza. W tym samym czasie 4 bobry zginęły, a 4 wyemigrowały w górę rzeki. Oblicz: 1) początkowe zagęszczenie bobrów, 2) zmianę liczebności w ciągu roku, 3) liczebność i zagęszczenie pod koniec roku oraz określ kierunek zmian populacji.'
hint: 'Skorzystaj ze wzorów $D = \frac{N}{S}$ oraz $\Delta N = (U + I) - (Z + E)$. Pamiętaj o jednostkach!'
intro: 'Wypisujemy dane z zadania: $S = 4\ \text{km}^2$, $N_0 = 24$, $U = 14$, $I = 2$, $Z = 4$, $E = 4$.'
steps:
  - label: 'Krok 1 – Początkowe zagęszczenie bobrów'
    text: 'Podstawiamy początkową liczebność $N_0 = 24$ i powierzchnię $S = 4\ \text{km}^2$ do wzoru $D = \frac{N}{S}$:'
    eq: 'D_0 = \frac{24}{4\ \text{km}^2}'
    op: 'Dzielimy $24$ przez $4$'
    why: 'Sprawdzamy, ile bobrów przypadało średnio na jeden kilometr kwadratowy na początku roku.'
  - eq: 'D_0 = 6\ \text{os./km}^2'
    op: 'Przechodzimy do obliczenia rocznej zmiany liczebności $\Delta N$'
    why: 'Łączymy wszystko, co zwiększa populację ($U + I$), i odejmujemy wszystko, co ją zmniejsza ($Z + E$).'
  - label: 'Krok 2 – Zmiana liczebności w ciągu roku'
    text: 'Podstawiamy dane do wzoru $\Delta N = (U + I) - (Z + E)$:'
    eq: '\Delta N = (14 + 2) - (4 + 4)'
    op: 'Obliczamy osobno sumy w obu nawiasach'
    why: 'W pierwszym nawiasie liczymy łączny przyrost ($14 + 2 = 16$), a w drugim łączny ubytek ($4 + 4 = 8$).'
  - eq: '\Delta N = 16 - 8'
    op: 'Odejmujemy ubytek od przyrostu'
    why: 'Dodatni wynik oznacza wzrost populacji, a ujemny – jej spadek.'
  - eq: '\Delta N = +8'
    note: 'W ciągu roku populacja powiększyła się o $8$ osobników.'
    op: 'Dodajemy przyrost ($8$) do początkowej liczebności ($24$)'
    why: 'Skoro bobrów przybyło, nowa liczebność będzie sumą liczby początkowej i rocznego przyrostu.'
  - label: 'Krok 3 – Liczebność pod koniec roku'
    eq: 'N_1 = 24 + 8'
    op: 'Wykonujemy dodawanie'
    why: 'Wyznaczamy nową liczebność potrzebną do obliczenia zagęszczenia pod koniec roku.'
  - eq: 'N_1 = 32'
    op: 'Dzielimy nową liczebność ($32$) przez powierzchnię doliny ($4\ \text{km}^2$)'
    why: 'Powierzchnia odcinka rzeki się nie zmieniła, więc w mianowniku nadal stoi $4\ \text{km}^2$.'
  - label: 'Krok 4 – Zagęszczenie pod koniec roku'
    eq: 'D_1 = \frac{32}{4\ \text{km}^2}'
    op: 'Dzielimy $32$ przez $4$'
    why: 'Otrzymujemy zagęszczenie bobrów po roku.'
  - eq: 'D_1 = 8\ \text{os./km}^2'
result: '1) Początkowe zagęszczenie: **$6\ \text{os./km}^2$**. 2) Roczna zmiana liczebności: **$+8$ osobników**. 3) Liczebność na koniec roku: **$32$ bobry**, a nowe zagęszczenie: **$8\ \text{os./km}^2$**. **Prognoza:** populacja wyraźnie **rośnie**, a jeśli zagęszczenie będzie dalej rosło, młode bobry zaczną coraz częściej emigrować w poszukiwaniu wolnych odcinków rzek.'
```

```reveal
title: 'Przypadek 2: Dwie wyspy z dzikimi królikami'
prompt: 'Porównaj dwie izolowane populacje królików tej samej liczebności ($N = 200$ osobników): **Wyspa A:** 110 osobników młodocianych, 70 dorosłych (w tym 38 samic), 20 starych; rocznie rodzi się 95 młodych, ginie 60 królików. **Wyspa B:** 18 osobników młodocianych, 62 dorosłe (w tym 14 samic), 120 starych; rocznie rodzi się 22 młodych, ginie 55 królików. Która populacja rozwija się, a której grozi wymarcie? Policz liczebność obu wysp po jednym roku.'
hint: 'Sprawdź zarówno udział młodych (podstawę piramidy), jak i bilans $U - Z$ dla obu wysp.'
intro: 'Obie populacje są izolowane ($I = 0$, $E = 0$) i startują od liczebności $N_0 = 200$. Porównujemy udział grup wiekowych oraz roczny bilans $\Delta N = U - Z$.'
steps:
  - label: 'Krok 1 – Wyspa A: struktura wiekowa i bilans roczny'
    text: 'Młode stanowią ponad połowę osobników ($\frac{110}{200} = 55\%$, szeroka podstawa piramidy), a wśród $70$ dorosłych jest $38$ samic (struktura płciowa jest wyrównana). Liczymy bilans $\Delta N_A = U - Z$:'
    eq: '\Delta N_A = 95 - 60'
    op: 'Odejmujemy zgony ($60$) od urodzeń ($95$)'
    why: 'Urodzeń jest wyraźnie więcej niż zgonów, więc bilans będzie dodatni.'
  - eq: '\Delta N_A = +35'
    op: 'Dodajemy przyrost ($35$) do początkowej liczebności ($200$)'
    why: 'Obliczamy, ile królików będzie żyło na Wyspie A po jednym roku.'
  - label: 'Krok 2 – Wyspa A: liczebność po roku'
    eq: 'N_{A,1} = 200 + 35'
    op: 'Wykonujemy dodawanie'
    why: 'Wyznaczamy liczebność populacji Wyspy A na koniec roku.'
  - eq: 'N_{A,1} = 235'
    op: 'Sprawdzamy teraz strukturę wiekową i bilans na Wyspie B'
    why: 'Zastosujemy te same kroki do drugiej wyspy, aby porównać kierunek zmian obu populacji.'
  - label: 'Krok 3 – Wyspa B: struktura wiekowa i bilans roczny'
    text: 'Aż $\frac{120}{200} = 60\%$ stanowią osobniki stare, a młode to zaledwie $\frac{18}{200} = 9\%$ (bardzo wąska podstawa piramidy); brakuje też dorosłych samic ($14$ na $62$ dorosłe). Liczymy bilans $\Delta N_B = U - Z$:'
    eq: '\Delta N_B = 22 - 55'
    op: 'Odejmujemy większą liczbę zgonów ($55$) od mniejszej liczby urodzeń ($22$)'
    why: 'Śmiertelność przewyższa rozrodczość, więc roczny bilans będzie ujemny.'
  - eq: '\Delta N_B = -33'
    op: 'Odejmujemy ubytek ($33$) od początkowej liczebności ($200$)'
    why: 'Skoro ubyło $33$ króliki, po roku populacja będzie mniejsza.'
  - label: 'Krok 4 – Wyspa B: liczebność po roku'
    eq: 'N_{B,1} = 200 - 33'
    op: 'Wykonujemy odejmowanie'
    why: 'Wyznaczamy liczebność populacji Wyspy B na koniec roku.'
  - eq: 'N_{B,1} = 167'
result: '**Wyspa A** to populacja **rosnąca** – po roku liczebność wzrośnie do **$235$ osobników**. **Wyspa B** to populacja **wymierająca** – po roku zostanie już tylko **$167$ królików**, a bez poprawy warunków populacja będzie się dalej gwałtownie kurczyć.'
```

```match
title: 'Połącz obserwację z właściwą cechą lub wnioskiem'
pairs:
  - { left: 'krzewy pustynne rosnące w równych odstępach od siebie', right: 'rozmieszczenie równomierne (silna konkurencja o wodę)' }
  - { left: '60% osobników starych i tylko 8% młodych', right: 'piramida populacji wymierającej' }
  - { left: '35 saren na powierzchni 5 km² (czyli 7 os./km²)', right: 'zagęszczenie populacji' }
  - { left: 'ławica kilku tysięcy śledzi w otwartym morzu', right: 'rozmieszczenie skupiskowe (ochrona przed drapieżnikami)' }
  - { left: '18 samic i 2 samce w małej populacji jeleni', right: 'struktura płciowa z przewagą samic' }
  - { left: 'w roku urodziło się 40 młodych, a zginęło 40 osobników (brak migracji)', right: 'populacja ustabilizowana (ΔN = 0)' }
```

## Sprawdź się

```quiz
title: 'Sprawdź, czy umiesz odczytać portret populacji'
questions:
  - question: 'W lesie o powierzchni $15\ \text{km}^2$ żyje 60 dzików. Jakie jest zagęszczenie tej populacji?'
    options:
      - { text: '$4\ \text{os./km}^2$', correct: true }
      - { text: '$0{,}25\ \text{os./km}^2$', feedback: 'Dzielimy liczebność przez powierzchnię ($60 / 15$), a nie powierzchnię przez liczebność.' }
      - { text: '$45\ \text{os./km}^2$', feedback: 'Zagęszczenia nie liczymy przez odejmowanie, tylko przez dzielenie $N / S$.' }
      - { text: '$900\ \text{os./km}^2$', feedback: 'Pomnożenie $60 \cdot 15$ nie daje liczby osobników na jeden kilometr kwadratowy.' }
    explanation: |
      Korzystamy ze wzoru na zagęszczenie $D = \frac{N}{S}$ i podstawiamy dane:

      $$
      D = \frac{60}{15\ \text{km}^2}
      $$

      $$
      D = 4\ \text{os./km}^2
      $$
  - question: 'Który typ rozmieszczenia występuje w przyrodzie **najczęściej** i powstaje m.in. przez nierównomierny rozkład pokarmu oraz życie w stadach?'
    options:
      - { text: 'rozmieszczenie skupiskowe', correct: true }
      - { text: 'rozmieszczenie równomierne', feedback: 'Równomierne powstaje przy silnej konkurencji lub terytorializmie, gdy osobniki utrzymują odstęp.' }
      - { text: 'rozmieszczenie losowe', feedback: 'Losowe jest najrzadsze – wymaga niemal idealnie jednorodnego środowiska.' }
    explanation: 'W przyrodzie zasoby rzadko są rozłożone idealnie równo, a wiele zwierząt łączy się w grupy – dlatego dominuje rozmieszczenie skupiskowe.'
  - question: 'Piramida wiekowa populacji sów ma **bardzo szeroką podstawę** (58% młodych) i wąski wierzchołek (9% starych). Co można prognozować na najbliższe lata, jeśli warunki się nie pogorszą?'
    options:
      - { text: 'Liczebność populacji będzie rosła.', correct: true }
      - { text: 'Populacja wkrótce wymrze.', feedback: 'O wymieraniu świadczy wąska podstawa i przewaga starych osobników.' }
      - { text: 'Liczebność natychmiast spadnie o połowę.', feedback: 'Duża liczba młodych zapowiada przypływ nowych dorosłych osobników zdolnych do rozrodu.' }
    explanation: 'Szeroka podstawa piramidy to znak rozpoznawczy populacji rosnącej (rozwijającej się).'
  - question: 'W izolowanej populacji zajęcy (bez imigracji i emigracji) w ciągu roku urodziło się 36 młodych, a zginęło 48 osobników. Które zdanie jest prawdziwe?'
    options:
      - { text: 'Śmiertelność przewyższa rozrodczość – liczebność spadła o 12 osobników.', correct: true }
      - { text: 'Rozrodczość przewyższa śmiertelność – liczebność wzrosła o 12 osobników.', feedback: 'Zginęło więcej osobników (48) niż się urodziło (36), więc bilans jest ujemny.' }
      - { text: 'Populacja jest ustabilizowana.', feedback: 'Stabilizacja wymagałaby równowagi urodzeń i zgonów ($\Delta N \approx 0$).' }
    explanation: |
      W populacji izolowanej liczymy różnicę urodzeń i zgonów ($\Delta N = U - Z$):

      $$
      \Delta N = 36 - 48
      $$

      $$
      \Delta N = -12
      $$

      Wynik jest ujemny, więc populacja kurczy się o $12$ osobników.
  - question: 'Na małym torfowisku żyje 40 żółwi, ale aż 80% z nich to osobniki stare, a od lat nie przeżywają żadne młode. Dlaczego ta populacja jest zagrożona mimo pozornie sporej liczebności?'
    options:
      - { text: 'Ponieważ ma strukturę wiekową populacji wymierającej i brakuje młodego pokolenia, które zastąpi stare osobniki.', correct: true }
      - { text: 'Ponieważ 40 żółwi na jednym torfowisku zawsze oznacza zbyt duże zagęszczenie.', feedback: 'Problemem nie jest tu tłok, lecz brak młodych osobników.' }
      - { text: 'Ponieważ stare żółwie rozmnażają się szybciej niż dorosłe.', feedback: 'Osobniki porozrodcze nie biorą już udziału w rozrodzie.' }
    explanation: 'Sama liczebność bez struktury wiekowej może uśpić czujność – brak młodych oznacza, że populacja nie odnawia się.'
```

## Podsumowanie

- Stan i przyszłość populacji opisuje **sześć podstawowych cech**: **liczebność** (wraz z **zagęszczeniem**), **rozmieszczenie**, **struktura płciowa**, **struktura wiekowa**, **rozrodczość** i **śmiertelność**.
- **Zagęszczenie** ($D = N / S$) pokazuje, ile osobników przypada na jednostkę powierzchni lub objętości środowiska.
- **Rozmieszczenie skupiskowe** jest najczęstsze (płaty zasobów, życie w grupach), **równomierne** wynika z silnej konkurencji lub terytorializmu, a **losowe** pojawia się w jednorodnym środowisku bez silnych oddziaływań między sąsiadami.
- Kształt **piramidy wiekowej** pozwala szybko ocenić perspektywy gatunku: szeroka podstawa to **populacja rosnąca**, wyrównany kształt to **ustabilizowana**, a wąska podstawa to **wymierająca**.
- Roczną zmianę liczebności wyznacza bilans: $\Delta N = (\text{rozrodczość} + \text{imigracja}) - (\text{śmiertelność} + \text{emigracja})$.
