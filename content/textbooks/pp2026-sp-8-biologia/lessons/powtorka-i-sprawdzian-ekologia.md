---
title: "Powtórka i sprawdzian: ekologia"
requirements: ["11.1", "11.2", "11.3", "11.p1.1", "11.p1.2", "11.p1.3"]
minutes: 45
status: szkic
goals:
  - 'powtórzysz kluczowe pojęcia działu: ekosystem, oddziaływania, cechy populacji, zakres tolerancji, gatunki wskaźnikowe, obieg materii, przepływ energii i sieci troficzne,'
  - 'rozwiążesz zadania praktyczne dotyczące oddziaływań, skali porostowej, piramid wiekowych i sieci troficznych,'
  - 'sprawdzisz swoją wiedzę w przekrojowym sprawdzianie z ośmioma zróżnicowanymi pytaniami.'
keywords: [powtórka, sprawdzian, ekologia, ekosystem, oddziaływania, populacja, piramida wiekowa, bioindykatory, skala porostowa, obieg materii, przepływ energii, sieć troficzna]
---

## Ściągawka rozdziału w czterech krokach

Czas zebrać wszystkie wiadomości z rozdziału „Ekologia – jak organizmy żyją razem” w jedną przejrzystą całość i przetestować je w praktyce. Najpierw przejrzyj cztery kroki ściągawki oraz tabelę szybkiego przypomnienia.

```steps
title: 'Cała ekologia klasy VIII – 4 filary'
steps:
  - icon: 🌳
    title: '1. Ekosystem i sześć oddziaływań (lekcja 1)'
    text: '**Osobnik → populacja → biocenoza (+ biotop = ekosystem).** Relacje antagonistyczne (jest minus): **roślinożerność (+/–)**, **drapieżnictwo (+/–)**, **pasożytnictwo (+/–)**, **konkurencja (–/–)**. Nieantagonistyczne (bez minusa): **mutualizm (+/+)** i **komensalizm (+/0)**.'
  - icon: 📊
    title: '2. Portret populacji i prognozy (lekcja 2)'
    text: 'Sześć cech: **liczebność** (i **zagęszczenie** $D = N / S$), **rozmieszczenie** (skupiskowe, równomierne, losowe), **struktura płciowa**, **struktura wiekowa** (piramida rosnąca, ustabilizowana, wymierająca), **rozrodczość** i **śmiertelność**. Bilans: $\Delta N = (U + I) - (Z + E)$.'
  - icon: 🌿
    title: '3. Zakres tolerancji i bioindykatory (lekcja 3)'
    text: 'Każdy gatunek ma wobec czynnika abiotycznego **minimum, optimum i maksimum**. **Gatunki wskaźnikowe** muszą mieć **wąski** zakres tolerancji: porosty (**skala porostowa** – $\text{SO}_2$), pstrąg i rak szlachetny (czysta, chłodna, natleniona woda), pokrzywa (gleba bogata w azot).'
  - icon: 🔁
    title: '4. Obieg materii, przepływ energii i kaskady (lekcja 4)'
    text: '**Producenci → konsumenci → destruenci.** Materia krąży w obiegu **zamkniętym**, a energia płynie **jednokierunkowo** (na wyższy poziom trafia tylko **ok. 10%**, reszta ucieka jako ciepło). Strzałka oznacza „jest zjadany przez”. Usunięcie gatunku kluczowego wywołuje **kaskadę ekologiczną**.'
done: 'Ściągawka powtórzona – czas na fiszki i zadania!'
```

| Zagadnienie | Szybka reguła do zapamiętania |
|---|---|
| Ekosystem | biocenoza (żywe) + biotop (nieożywione) |
| Antagonistyczne vs nieantagonistyczne | jest choć jeden `–` → antagonistyczne; brak `–` → nieantagonistyczne |
| Zagęszczenie populacji | $D = N / S$ (liczba osobników podzielona przez powierzchnię lub objętość) |
| Piramida wiekowa | szeroka podstawa = wzrost; równa = stabilizacja; wąska podstawa = wymieranie |
| Dobry bioindykator | **wąski** zakres tolerancji na badany czynnik (np. brodaczka, pstrąg, pokrzywa) |
| Materia vs energia | materia krąży w kółko; energia płynie raz (reguła ok. 10%, straty ciepła) |

Zanim sięgniesz po fiszki, przypomnij sobie bilans oddziaływań na trzech parach – najpierw odpowiedz w myślach, potem sprawdź.

```scene
model: biologia/oddzialywania-miedzygatunkowe
title: 'Przypomnij i sprawdź: oddziaływania'
caption: 'W każdej parze najpierw odpowiedz w myślach, potem przejdź dalej albo kliknij „Pokaż bilans”. Wykres wilków i jeleni to uproszczony model Lotki–Volterry, liczby są umowne.'
height: 480
start: steps
params: { para: konkurencja, pary: 'konkurencja,drapieznictwo,roslinozernosc', ukryj: true, czas: 0, odtwarzaj: false }
steps:
  - title: 'Przypomnij: lis i myszołów'
    text: 'Lis i myszołów polują na te same norniki. Jak nazywa się to oddziaływanie i jaki ma bilans dla każdej ze stron?'
    state: { para: konkurencja, ukryj: true }
  - title: Sprawdź
    text: '**Konkurencja (–/–)**: każdy nornik zjedzony przez lisa to jeden mniej dla myszołowa. Tracą oba, więc to oddziaływanie antagonistyczne.'
    state: { para: konkurencja, ukryj: false }
  - title: 'Przypomnij: wilk i jeleń'
    text: 'Jaki bilans ma polowanie wilka na jelenia? I jak myślisz – co dzieje się z liczbą wilków, gdy jeleni robi się coraz więcej?'
    state: { para: drapieznictwo, ukryj: true, czas: 0, odtwarzaj: false }
  - title: Sprawdź
    text: '**Drapieżnictwo (+/–)**. Gdy jeleni przybywa, wilki mają więcej pokarmu i też ich przybywa – ale z opóźnieniem. Potem jeleni ubywa, a za nimi wilków. Patrz, jak rysuje się wykres.'
    state: { para: drapieznictwo, ukryj: false, czas: 0, odtwarzaj: true }
  - title: 'Przypomnij: gąsienica i kapusta'
    text: 'Gąsienica bielinka zjada liście kapusty. Jakie to oddziaływanie i do której grupy należy?'
    state: { para: roslinozernosc, ukryj: true, czas: 30, odtwarzaj: false }
  - title: Sprawdź
    text: '**Roślinożerność (+/–)** – gąsienica zyskuje pokarm, kapusta traci liście. Jest minus, więc to oddziaływanie antagonistyczne.'
    state: { para: roslinozernosc, ukryj: false, czas: 30, odtwarzaj: false }
parts:
  - id: organizm-a
    name: Pierwszy organizm
    text: Ten, który w parze zyskuje (a w konkurencji – też traci).
  - id: organizm-b
    name: Drugi organizm
    text: Partner z pary.
  - id: znaki
    name: Bilans
    text: '**+** zysk, **–** strata, **0** ani zysk, ani strata.'
  - id: przeplyw
    name: Co przechodzi
    text: Strzałka pokazuje, co przechodzi od jednego organizmu do drugiego – tu pokarm.
  - id: grupy
    name: Zasada znaku minus
    text: Jest choć jeden minus – oddziaływanie antagonistyczne. Nie ma żadnego – nieantagonistyczne.
  - id: wykres
    name: Wilki i jelenie w czasie
    text: Uproszczony model liczebności drapieżnika i ofiary przez 30 lat.
controls:
  - id: para
    label: Para
    type: choice
    value: konkurencja
    options:
      - { value: konkurencja, label: lis i myszołów }
      - { value: drapieznictwo, label: wilk i jeleń }
      - { value: roslinozernosc, label: gąsienica i kapusta }
  - { id: ukryj, label: Zakryj bilans, type: toggle, value: true }
```

Krzywą tolerancji przypomnij sobie na koralowcach rafowych.

```scene
model: biologia/zakres-tolerancji
title: 'Przypomnij i sprawdź: krzywa tolerancji'
caption: 'Wartości dla koralowców rafowych są przybliżone (model, nie pomiar). Nazwy stref są zakryte – kliknij „Pokaż strefy”, gdy już odpowiesz.'
height: 470
start: steps
params: { gatunek: koralowiec, temperatura: 26, ukryj: true }
steps:
  - title: 'Przypomnij: pięć punktów krzywej'
    text: 'To krzywa tolerancji koralowców rafowych wobec temperatury wody. Pokaż na niej minimum, optimum i maksimum. Gdzie zaczyna się i kończy zakres tolerancji?'
    state: { gatunek: koralowiec, temperatura: 26, ukryj: true }
  - title: Sprawdź
    text: 'Minimum to ok. 18 °C, maksimum ok. 30 °C – między nimi leży **zakres tolerancji**. Szczyt krzywej (ok. 23–28 °C) to **optimum**, a strefy po bokach to strefy stresu.'
    state: { gatunek: koralowiec, temperatura: 26, ukryj: false }
  - title: 'Przypomnij: ocieplenie oceanu'
    text: 'Woda nad rafą ma 28 °C. Co stanie się z koralowcami, gdy ocean ogrzeje się o 2 °C? Czy ich zakres tolerancji jest wąski, czy szeroki?'
    state: { gatunek: koralowiec, temperatura: 28, ukryj: true }
  - title: Sprawdź
    text: '30 °C to już **maksimum**: koralowce blakną (bielenie) i zamierają. Ich zakres tolerancji jest **wąski** – wystarczy niewielka zmiana, żeby wyjść poza optimum.'
    state: { gatunek: koralowiec, temperatura: 30, ukryj: false }
parts:
  - id: krzywa
    name: Krzywa tolerancji
    text: Jak kondycja populacji zależy od temperatury wody.
  - id: optimum
    name: Optimum
    text: Najkorzystniejszy przedział – najlepsza kondycja, wzrost i rozmnażanie.
  - id: stres
    name: Strefa stresu (pesimum)
    text: Organizm żyje, ale słabnie. Koralowce w cieplejszej wodzie blakną.
  - id: minimum
    name: Minimum ekologiczne
    text: Najniższa wartość czynnika, przy której organizm jeszcze przeżywa.
  - id: maksimum
    name: Maksimum ekologiczne
    text: Najwyższa wartość czynnika, przy której organizm jeszcze przeżywa.
  - id: zakres
    name: Zakres tolerancji
    text: Cały przedział od minimum do maksimum.
  - id: srodowisko
    name: Rafa
    text: Zdrowe koralowce są barwne, w strefie stresu blakną, poza zakresem – martwe i białe.
controls:
  - { id: temperatura, label: Temperatura wody, type: slider, min: 0, max: 40, step: 1, value: 26, unit: " °C" }
```

A na koniec – dlaczego bogata sieć troficzna jest odporniejsza niż pojedynczy łańcuch.

```scene
model: biologia/siec-pokarmowa
title: 'Przypomnij i sprawdź: łańcuch czy sieć?'
caption: 'Strzałka biegnie od pokarmu do tego, kto go zjada. Słupek w ramce to liczebność gatunku, biała kreska – stan przed chorobą. Liczby są umowne.'
height: 460
start: steps
params: { widok: siec, siec: lancuch, choroba: false }
steps:
  - title: 'Przypomnij: łańcuch w tundrze'
    text: 'W tundrze lisy polarne i sowy śnieżne jedzą prawie wyłącznie lemingi. Co stanie się z tymi drapieżnikami, gdy choroba zdziesiątkuje lemingi?'
    state: { siec: lancuch, choroba: false }
  - title: Sprawdź
    text: 'Drapieżniki nie mają innego pokarmu, więc ich liczebność gwałtownie spada. Ubogi łańcuch jest bardzo wrażliwy na zniknięcie jednego ogniwa.'
    state: { siec: lancuch, choroba: true }
  - title: 'Przypomnij: sieć w lesie'
    text: 'W lesie choroba dziesiątkuje myszy. Czy lisy i puszczyki ucierpią tak samo jak lisy polarne w tundrze? Dlaczego?'
    state: { siec: siec, choroba: false }
  - title: Sprawdź
    text: 'Nie – drapieżniki przestawiają się na norniki, zające i inne ofiary, więc ich liczebność spada tylko trochę. Liczne połączenia w sieci troficznej chronią ekosystem przed skutkami drobnych zmian.'
    state: { siec: siec, choroba: true }
parts:
  - id: producenci
    name: Producenci
    text: Rośliny – podstawa każdej sieci pokarmowej.
  - id: roslinozercy
    name: Roślinożercy (konsumenci I rzędu)
    text: W tundrze jeden gatunek gryzonia, w lesie kilka gatunków o podobnej roli.
  - id: drapiezniki
    name: Drapieżniki (konsumenci II rzędu)
    text: Im więcej różnych ofiar ma drapieżnik, tym łatwiej przetrwa zniknięcie jednej z nich.
  - id: zaleznosci
    name: Kto kogo zjada
    text: Każda strzałka to jedno „zapasowe połączenie”.
controls:
  - id: siec
    label: Ekosystem
    type: choice
    value: lancuch
    options:
      - { value: lancuch, label: ubogi łańcuch (tundra) }
      - { value: siec, label: rozbudowana sieć (las) }
  - { id: choroba, label: Choroba gryzoni, type: toggle, value: false }
```

## Fiszki na rozgrzewkę

Zanim otworzysz sprawdzian, sprawdź w pamięci dziesięć najważniejszych terminów. Najpierw powiedz definicję na głos, a potem obróć kartę.

```flashcards
title: 'Dziesięć pojęć, które trzeba znać na sprawdzian'
cards:
  - { front: 'populacja', back: 'Wszystkie osobniki jednego gatunku żyjące w tym samym czasie na jednym określonym obszarze.' }
  - { front: 'biocenoza', back: 'Wszystkie populacje różnych gatunków zamieszkujące dany teren i powiązane zależnościami (część ożywiona ekosystemu).' }
  - { front: 'mutualizm (+/+)', back: 'Oddziaływanie nieantagonistyczne korzystne dla obu stron (np. pszczoła i kwiat, mikoryza drzewa z grzybem).' }
  - { front: 'komensalizm (+/0)', back: 'Oddziaływanie nieantagonistyczne, w którym jeden organizm zyskuje, a dla drugiego jest ono obojętne (np. remora i rekin).' }
  - { front: 'konkurencja (–/–)', back: 'Antagonistyczna rywalizacja osobników tego samego lub różnych gatunków o te same ograniczone zasoby (światło, wodę, pokarm).' }
  - { front: 'rozmieszczenie równomierne', back: 'Układ osobników w zbliżonych odstępach, powstający wskutek silnej konkurencji lub obrony terytorium.' }
  - { front: 'optimum ekologiczne', back: 'Najbardziej sprzyjający przedział wartości czynnika abiotycznego, w którym populacja najlepiej się rozwija i rozmnaża.' }
  - { front: 'gatunek wskaźnikowy (bioindykator)', back: 'Gatunek o wąskim zakresie tolerancji wobec wybranego czynnika, pozwalający ocenić stan powietrza, wody lub gleby.' }
  - { front: 'destruenci', back: 'Głównie bakterie i grzyby rozkładające martwą materię organiczną na związki nieorganiczne, co zamyka obieg materii.' }
  - { front: 'kaskada ekologiczna', back: 'Łańcuch zmian w całym ekosystemie wywołany usunięciem lub powrotem jednego kluczowego gatunku (np. wilki w Yellowstone).' }
```

## Rozgrzewka praktyczna: zadania 1–4

```match
title: 'Zadanie 1: Rozpoznaj sześć oddziaływań ekologicznych'
pairs:
  - { left: 'jemioła pobierająca wodę i sole mineralne z gałęzi lipy', right: 'pasożytnictwo (+/–)' }
  - { left: 'strzępki koźlarza oplatające korzenie brzozy (mikoryza)', right: 'mutualizm (+/+)' }
  - { left: 'buk i dąb walczące o dostęp do światła w lesie', right: 'konkurencja (–/–)' }
  - { left: 'szakal dojadający resztki pozostawione przez stado lwów', right: 'komensalizm (+/0)' }
  - { left: 'biedronka zjadająca mszyce na łodydze róży', right: 'drapieżnictwo (+/–)' }
  - { left: 'sarna ogryzająca młode pędy grabu', right: 'roślinożerność (+/–)' }
```

```order
title: 'Zadanie 2: Skala porostowa – od brudnego do czystego powietrza'
task: 'Ułóż cztery obserwacje na korze klonów w kolejności od najwyższego do najniższego stężenia dwutlenku siarki (SO₂).'
items:
  - 'brak jakichkolwiek porostów (pustynia porostowa)'
  - 'drobny, pylisty nalot porostów skorupiastych'
  - 'rozetki porostów listkowatych (np. pustułka pęcherzykowata)'
  - 'puszyste, zwisające porosty krzaczkowate (np. brodaczka)'
```

```reveal
title: 'Zadanie 3: Analiza piramidy wiekowej i obliczenia populacyjne'
prompt: 'Na chronionej polanie leśnej o powierzchni $5\ \text{km}^2$ zbadano populację zajęcy liczącą 90 osobników. Struktura wiekowa wynosi: 12% osobników młodocianych, 34% dorosłych i 54% starych. W ciągu roku urodziło się 15 młodych, 2 zające przyszły z sąsiedniego lasu, a 29 osobników zginęło (emigracja wynosiła 0). 1) Oblicz początkowe zagęszczenie. 2) Określ typ piramidy wiekowej. 3) Oblicz liczebność po roku i sformułuj prognozę.'
hint: 'Wykorzystaj wzory $D = \frac{N}{S}$ oraz $\Delta N = (U + I) - (Z + E)$. Zwróć uwagę na bardzo niski odsetek osobników młodocianych.'
intro: 'Wypisujemy dane z treści zadania: $S = 5\ \text{km}^2$, $N_0 = 90$, $U = 15$, $I = 2$, $Z = 29$, $E = 0$.'
steps:
  - label: 'Krok 1 – Początkowe zagęszczenie zajęcy'
    text: 'Podstawiamy liczebność początkową i powierzchnię polany do wzoru $D = \frac{N}{S}$:'
    eq: 'D = \frac{90}{5\ \text{km}^2}'
    op: 'Dzielimy $90$ przez $5$'
    why: 'Otrzymujemy średnią liczbę zajęcy przypadających na $1\ \text{km}^2$ polany.'
  - eq: 'D = 18\ \text{os./km}^2'
    op: 'Przechodzimy do oceny struktury wiekowej populacji'
    why: 'Sama liczebność nie wystarcza do prognozy – trzeba sprawdzić szerokość podstawy piramidy wieku.'
  - label: 'Krok 2 – Typ piramidy wiekowej'
    text: 'Osobniki młodociane stanowią zaledwie **$12\%$**, dorosłe **$34\%$**, a stare aż **$54\%$**. Piramida ma więc bardzo wąską podstawę i szeroką górę – to **populacja wymierająca (starzejąca się)**.'
    op: 'Obliczamy roczną zmianę liczebności ze wzoru $\Delta N = (U + I) - (Z + E)$'
    why: 'Sprawdzamy liczbowo, czy w ciągu roku zajęcy przybyło, czy ubyło.'
  - label: 'Krok 3 – Roczna zmiana liczebności'
    eq: '\Delta N = (15 + 2) - (29 + 0)'
    op: 'Dodajemy przyrosty w pierwszym nawiasie i ubytki w drugim'
    why: 'Łącznie przybyło $15 + 2 = 17$ zajęcy, a ubyło $29 + 0 = 29$ zajęcy.'
  - eq: '\Delta N = 17 - 29'
    op: 'Odejmujemy ubytki od przyrostów'
    why: 'Skoro ubytków jest więcej niż przyrostów, wynik będzie ujemny.'
  - eq: '\Delta N = -12'
    note: 'W ciągu roku liczebność populacji zmniejszyła się o $12$ osobników.'
    op: 'Odejmujemy $12$ od początkowej liczebności ($90$)'
    why: 'Wyznaczamy liczbę zajęcy żyjących na polanie po upływie roku.'
  - label: 'Krok 4 – Liczebność po roku'
    eq: 'N_1 = 90 - 12'
    op: 'Wykonujemy odejmowanie'
    why: 'Otrzymujemy końcową liczebność populacji po roku.'
  - eq: 'N_1 = 78'
result: '1) Początkowe zagęszczenie wynosi **$18\ \text{os./km}^2$**. 2) Jest to **populacja wymierająca (starzejąca się)**. 3) Po roku zostanie **$78$ zajęcy**. **Prognoza:** jeśli śmiertelność nie spadnie lub nie poprawią się warunki rozrodu, populacja będzie się dalej szybko kurczyć.'
```

```reveal
title: 'Zadanie 4: Skutki eliminacji gatunku w morskiej sieci troficznej'
prompt: 'W przybrzeżnym ekosystemie oceanu działa fragment sieci: `wodorosty (listownice) → jeżowce → wydry morskie` oraz `wodorosty (schronienie) → młode ryby → dorsz → człowiek`. Przewidź krok po kroku, co stanie się z jeżowcami, lasami wodorostów oraz połowami dorsza przez człowieka, jeśli z tego obszaru znikną wydry morskie.'
hint: 'Zacznij od bezpośredniego wpływu na jeżowce (brak drapieżnika), a potem prześledź konsekwencje dla wodorostów i ryb.'
answer: '1) Brak wydr morskich usuwa głównego drapieżnika kontrolującego **jeżowce** – ich liczebność gwałtownie rośnie. 2) Nadmiar jeżowców wyjada niemal całe podwodne lasy **wodorostów (listownic)**. 3) Zniszczenie wodorostów odbiera schronienie i żerowisko **młodym rybom**, więc maleje ich liczebność, a w ślad za tym kurczy się populacja **dorsza** – spada również wielkość połowów **człowieka**. To podręcznikowa **kaskada ekologiczna**.'
```

## Sprawdzian – test przekrojowy (8 pytań)

Rozwiąż wszystkie osiem pytań bez zaglądania do ściągawki. Po zakończeniu sprawdź w podsumowaniu, do której lekcji warto ewentualnie wrócić.

```quiz
title: 'Sprawdzian z działu: Ekologia (8 pytań)'
questions:
  - question: '1. Który zestaw pojęć został ułożony poprawnie od jednostki **najmniejszej do największej**?'
    options:
      - { text: 'osobnik → populacja → biocenoza → ekosystem', correct: true }
      - { text: 'osobnik → biocenoza → populacja → ekosystem', feedback: 'Populacja (jeden gatunek) jest mniejsza niż biocenoza (wszystkie gatunki na danym terenie).' }
      - { text: 'populacja → osobnik → ekosystem → biocenoza', feedback: 'Najmniejszą jednostką na tej liście jest pojedynczy osobnik, a największą ekosystem.' }
      - { text: 'osobnik → populacja → biotop → biocenoza', feedback: 'Biotop to część nieożywiona – połączony z biocenozą daje ekosystem.' }
    explanation: 'Prawidłowa drabina to: osobnik → populacja → biocenoza (+ biotop) → ekosystem.'
  - question: '2. Które zdanie **prawidłowo** opisuje parę organizmów i rodzaj ich oddziaływania?'
    options:
      - { text: 'Dwa młode dęby rosnące tuż obok siebie i walczące o światło – konkurencja wewnątrzgatunkowa (–/–).', correct: true }
      - { text: 'Kleszcz wysysający krew psa – komensalizm (+/0).', feedback: 'Pies ponosi stratę (utrata krwi, ryzyko chorób), więc to pasożytnictwo (+/–).' }
      - { text: 'Pszczoła zbierająca nektar z kwiatu jabłoni – drapieżnictwo (+/–).', feedback: 'Obie strony zyskują (owad pokarm, roślina zapylenie), więc to mutualizm (+/+).' }
      - { text: 'Remora płynąca przyczepiona do rekina – pasożytnictwo (+/–).', feedback: 'Remora nie rani rekina i nie wysysa z niego krwi – to komensalizm (+/0).' }
    explanation: 'Rywalizacja dwóch osobników tego samego gatunku o ograniczony zasób (światło) to konkurencja wewnątrzgatunkowa o bilansie –/–.'
  - question: '3. Na skalistym klifie gniazda ptaków morskich leżą w niemal jednakowych odstępach, ponieważ każdy ptak aktywnie broni najbliższego otoczenia przed sąsiadami. Jaki to typ rozmieszczenia?'
    options:
      - { text: 'rozmieszczenie równomierne', correct: true }
      - { text: 'rozmieszczenie skupiskowe', feedback: 'W skupiskowym osobniki trzymają się razem w grupach, a tu odpychają się, utrzymując równy odstęp.' }
      - { text: 'rozmieszczenie losowe', feedback: 'W losowym położenie sąsiada nie ma wpływu na wybór miejsca gniazdowania.' }
    explanation: 'Silny terytorializm oraz ostra konkurencja prowadzą do rozmieszczenia równomiernego.'
  - question: '4. W izolowanej populacji saren na wyspie żyje 100 osobników: 56% stanowią osobniki młodociane, 34% dorosłe, a 10% stare. Rocznie rodzi się 30 koźląt, a ginie 18 saren. Jaki to typ populacji i jaka będzie jej liczebność po roku?'
    options:
      - { text: 'populacja rosnąca; po roku 112 osobników', correct: true }
      - { text: 'populacja wymierająca; po roku 88 osobników', feedback: 'Piramida ma szeroką podstawę (56% młodych), a urodzeń jest więcej niż zgonów ($30 - 18 = +12$).' }
      - { text: 'populacja ustabilizowana; po roku 100 osobników', feedback: 'Liczebność nie jest stała, ponieważ rozrodczość wyraźnie przewyższa śmiertelność.' }
      - { text: 'populacja rosnąca; po roku 130 osobników', feedback: 'Trzeba jeszcze odjąć 18 osobników, które zginęły w ciągu roku.' }
    explanation: |
      Szeroka podstawa piramidy ($56\%$ młodych) wskazuje na populację rosnącą. Najpierw liczymy roczny bilans urodzeń i zgonów ($\Delta N = U - Z$):

      $$
      \Delta N = 30 - 18
      $$

      $$
      \Delta N = +12
      $$

      Następnie dodajemy ten przyrost do początkowej liczebności populacji:

      $$
      N_1 = 100 + 12 = 112
      $$

      Po roku populacja saren będzie liczyć $112$ osobników.
  - question: '5. Wskutek upałów i niskiego stanu wody temperatura górskiego potoku wzrosła z $10\ ^\circ\text{C}$ do $24\ ^\circ\text{C}$, a ilość tlenu w wodzie wyraźnie spadła. Dlaczego z potoku zniknął pstrąg potokowy, a pojawił się karaś?'
    options:
      - { text: 'Pstrąg ma wąski zakres tolerancji na temperaturę i natlenienie, więc zmiana przekroczyła jego granice; karaś ma szeroki zakres tolerancji.', correct: true }
      - { text: 'Karaś jest drapieżnikiem, który zjadł wszystkie dorosłe pstrągi.', feedback: 'Karaś nie poluje na pstrągi – o zmianie składu gatunkowego zadecydowały czynniki abiotyczne.' }
      - { text: 'Pstrąg ma szerszy zakres tolerancji niż karaś, ale wolał zmienić siedlisko.', feedback: 'Jest odwrotnie – to pstrąg jest gatunkiem wrażliwym (wąski zakres tolerancji).' }
    explanation: 'Wzrost temperatury i spadek natlenienia przekroczyły granice tolerancji pstrąga, ale zmieściły się w szerokim zakresie tolerancji karasia.'
  - question: '6. Uczniowie zbadali korę klonów w dwóch miejscach. W miejscu X znaleźli tylko słaby nalot porostów skorupiastych, a w miejscu Y – liczne porosty krzaczkowate (mąklę tarniową i brodaczkę). Co wynika z tej obserwacji?'
    options:
      - { text: 'Powietrze w miejscu Y jest znacznie czystsze (mniej SO₂) niż w miejscu X.', correct: true }
      - { text: 'Powietrze w miejscu X jest czystsze niż w miejscu Y.', feedback: 'Porosty krzaczkowate są najbardziej wrażliwe na SO₂ – rosną tylko tam, gdzie powietrze jest bardzo czyste.' }
      - { text: 'W miejscu Y gleba ma bardzo wysoką zawartość azotu.', feedback: 'Skala porostowa na korze drzew ocenia czystość powietrza (stężenie SO₂), a nie ilość azotu w glebie.' }
    explanation: 'W skali porostowej obecność porostów krzaczkowatych oznacza bardzo czyste powietrze, a same skorupiaste – powietrze zanieczyszczone.'
  - question: '7. Na łące rośliny zgromadziły $50\,000\ \text{kJ}$ energii. Które stwierdzenie poprawnie opisuje los **materii** i **energii** w tym ekosystemie?'
    options:
      - { text: 'Do konsumentów II rzędu trafi średnio ok. $500\ \text{kJ}$ energii, a atomy ze szczątków wrócą do roślin dzięki destruentom.', correct: true }
      - { text: 'Całe $50\,000\ \text{kJ}$ energii krąży w kółko bez strat między roślinami a zwierzętami.', feedback: 'Energia nie krąży w kółko – na każdym poziomie ok. 90% rozprasza się jako ciepło.' }
      - { text: 'Do konsumentów II rzędu trafi ok. $5\,000\ \text{kJ}$ energii, a destruenci zatrzymają materię na zawsze.', feedback: '$5\,000\ \text{kJ}$ to poziom konsumentów I rzędu; ponadto destruenci uwalniają materię z powrotem dla producentów.' }
    explanation: |
      Według reguły $10\%$ na każdy kolejny poziom troficzny przechodzi jedna dziesiąta energii z poprzedniego poziomu:

      $$
      E_{\text{I}} = 10\% \cdot 50\,000\ \text{kJ} = 5\,000\ \text{kJ}
      $$

      $$
      E_{\text{II}} = 10\% \cdot 5\,000\ \text{kJ} = 500\ \text{kJ}
      $$

      Do konsumentów II rzędu trafi więc ok. $500\ \text{kJ}$ energii, a materia wraca do obiegu dzięki bakteriom i grzybom.
  - question: '8. Rozważ fragment sieci troficznej lasu: `dąb → sarna → wilk` oraz `dąb → nornik → lis`, a także `krzew borówki → człowiek` i `sarna → człowiek`. Które dwa zdania są **prawdziwe**? Zaznacz wszystkie poprawne odpowiedzi.'
    multiple: true
    options:
      - { text: 'W tej sieci człowiek pełni jednocześnie rolę konsumenta I rzędu oraz konsumenta II rzędu.', correct: true }
      - { text: 'Usunięcie wilków może doprowadzić do nadmiernego wzrostu liczby saren i silniejszego zgryzania młodych dębów.', correct: true }
      - { text: 'Usunięcie dębów nie wpłynie na liczebność lisów, ponieważ lis nie je żołędzi.', feedback: 'Zniknięcie dębów zmniejszy bazę pokarmową norników, co pośrednio uderzy również w polujące na nie lisy.' }
      - { text: 'W tej sieci dąb jest konsumentem I rzędu.', feedback: 'Dąb jest rośliną prowadzącą fotosyntezę, czyli producentem.' }
    explanation: 'Człowiek zjadający jagody borówki jest konsumentem I rzędu, a zjadający sarnę – II rzędu. Usunięcie drapieżnika (wilka) powoduje wzrost liczby ofiar (saren) i silniejszą presję na roślinność (kaskada ekologiczna).'
```

## Podsumowanie i plan szybkiej powtórki

Sprawdź swój wynik i zobacz, do której lekcji rozdziału 3 warto zajrzeć, jeśli któreś pytanie sprawiło trudność:

- **Pytania 1–2** → wróć do lekcji *Sąsiedzi w ekosystemie: walka i współpraca* (drabina pojęć i bilans sześciu oddziaływań).
- **Pytania 3–4** → wróć do lekcji *Portret populacji: jak przewidzieć jej przyszłość* (typy rozmieszczenia, piramidy wiekowe i obliczenia $\Delta N$).
- **Pytania 5–6** → wróć do lekcji *Zakres tolerancji i gatunki wskaźnikowe* (krzywa tolerancji, wąski vs szeroki zakres, skala porostowa).
- **Pytania 7–8** → wróć do lekcji *Kto kogo zjada: obieg materii, energia i sieci troficzne* (reguła 10%, kierunek strzałek, rola człowieka i kaskady ekologiczne).
