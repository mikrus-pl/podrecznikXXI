---
title: "Debata naukowa: fizyka, technologia i przyszłość"
requirements: ["p1.2.e"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz weryfikowalny fakt naukowy od opinii oraz rozpoznasz najczęstsze błędy logiczne w dyskusji,'
  - 'przygotujesz rzetelne argumenty „za” i „przeciw” poparte liczbami z wiarygodnych źródeł,'
  - 'zastosujesz zasady debaty oksfordzkiej i kultury sporu (atakowanie argumentów, a nie osób),'
  - 'wykorzystasz wiedzę fizyczną w dyskusji o współczesnych wyzwaniach technologicznych.'
keywords: [debata naukowa, debata oksfordzka, fakt naukowy, opinia, błąd logiczny, argument ad personam, dowód anegdotyczny, źródła naukowe]
---

## Tam, gdzie sam wzór już nie wystarcza

Ile energii potrzeba, żeby wystrzelić statek kosmiczny na Marsa? Ile prądu zużywa wielkie centrum danych obsługujące modele sztucznej inteligencji? Na takie pytania fizyka i inżynieria odpowiadają liczbami.

Ale zaraz potem pojawiają się pytania trudniejsze: *Czy ludzkość powinna wydawać miliardy na bazę na Marsie jeszcze w XXI wieku? Czy warto ograniczać rozwój energochłonnej sztucznej inteligencji?* Tu nie ma jednej liczby w kluczu odpowiedzi – decyzje zależą od wartości, priorytetów i rzetelnej oceny zysków oraz kosztów.

Właśnie dlatego w nauce i życiu publicznym potrzebujemy **debaty naukowej** – nie kłótni, w której wygrywa głośniejszy krzyk, lecz uporządkowanego sporu opartego na faktach, logice i szacunku.

## Fakty, opinie i pułapki myślenia

Pierwsza zasada rzetelnej dyskusji to jasne rozróżnienie dwóch rodzajów zdań:

- **Fakt naukowy** – twierdzenie, które można sprawdzić pomiarami, obliczeniami lub w wiarygodnych raportach (np. „Sygnał radiowy z Marsa na Ziemię leci z prędkością światła około $300\,000\ \text{km/s}$, więc opóźnienie rozmowy wynosi od około $3$ do $22\ \text{minut}$ w jedną stronę”).
- **Opinia** – osobista ocena lub wybór priorytetów (np. „Tak duże opóźnienie łączności sprawia, że budowa bazy załogowej na Marsie jest obecnie zbyt ryzykowna”).

Sprawdźmy ten fakt samodzielnie – i zobaczmy, jak łatwo prawdziwą liczbą wprowadzić kogoś w błąd.

```scene
model: fizyka/projekt-mars
title: Ile leci sygnał z Marsa?
caption: 'Orbity Ziemi i Marsa w skali (widok z góry) i czas lotu sygnału radiowego między planetami. Położenia planet są liczone z prawdziwych okresów obiegu i kształtu orbit (model uproszczony). Dzień 0 to 28 sierpnia 2003 r. – Mars był wtedy najbliżej Ziemi od tysięcy lat. Przycisk wysyła pytanie na Marsa; w scenie $1\ \text{s}$ to $6$ minut.'
height: 460
params: { dzien: 0, wybor: zakres }
controls:
  - { id: dzien, label: Dzień od 28 sierpnia 2003, type: slider, min: 0, max: 800, step: 2, value: 0, unit: dni }
  - id: wybor
    label: Co pokazuje drużyna
    type: choice
    options: [{ value: zakres, label: cały wykres }, { value: min, label: tylko najlepszy dzień }, { value: max, label: tylko najgorszy dzień }]
steps:
  - title: Fakt, który każdy może sprawdzić
    text: 'Dzień 0: Ziemia i Mars są po tej samej stronie Słońca, w odległości $s \approx 55\,700\,000\ \text{km}$ (ok. $56$ mln km). Fala radiowa leci z prędkością $c \approx 300\,000\ \text{km/s}$, więc ze wzoru $t = s : c$ dostajemy ok. $186\ \text{s}$, czyli $3{,}1\ \text{min}$. To **fakt** – każdy może go przeliczyć.'
    state: { dzien: 0, wybor: zakres }
  - title: Planety się rozjeżdżają
    text: 'Ziemia okrąża Słońce prawie dwa razy szybciej niż Mars i wyprzedza go. Nieco ponad rok później Mars jest po drugiej stronie Słońca: ok. $400$ mln km od Ziemi, a sygnał leci ponad $22$ minuty.'
    state: { dzien: 374, wybor: zakres }
  - title: 'Wybiórcze dane: Propozycja'
    text: 'Drużyna Propozycji mówi: „Sygnał z Marsa leci tylko 3 minuty!”. Liczba jest prawdziwa, ale pochodzi z jednego, najlepszego dnia, a reszta wykresu została przemilczana. To **wybiórcze dane**.'
    state: { dzien: 0, wybor: min }
  - title: 'Wybiórcze dane: Opozycja'
    text: '„Aż 22 minuty!” – też prawda i też jeden dzień, tylko najgorszy. Obie drużyny podają prawdziwe liczby, a mimo to wprowadzają publiczność w błąd.'
    state: { dzien: 374, wybor: max }
  - title: 'Uczciwy dowód: cały zakres'
    text: 'Rzetelny argument pokazuje cały wykres: od ok. $3$ do ok. $22$ minut w jedną stronę, zależnie od położenia planet. Przez mniej więcej dwie trzecie czasu sygnał leci dłużej niż $10$ minut.'
    state: { dzien: 200, wybor: zakres }
  - title: Pytanie i odpowiedź
    text: 'Rozmowa to sygnał w obie strony. Naciśnij „wyślij pytanie”: odpowiedź z Marsa wraca po dwa razy dłuższym czasie. Tego dnia to prawie pół godziny – łazikiem nie da się sterować jak autkiem na pilota.'
    state: { dzien: 200, wybor: zakres }
  - title: 'Twoja kolej: Twierdzenie – Dowód – Wniosek'
    text: 'Zbuduj argument dla swojej drużyny: **twierdzenie** (np. o łączności z bazą), **dowód** (liczba z wykresu i rachunek $t = s : c$) i **wniosek**. Podaj uczciwie cały zakres – druga drużyna i tak go pokaże.'
    state: { wybor: zakres }
parts:
  - id: orbity
    name: Orbity i Słońce
    text: 'Widok z góry w prawdziwej skali: Ziemia krąży $150$ mln km od Słońca, Mars średnio ok. $228$ mln km. Orbita Marsa jest wyraźnie spłaszczona, dlatego jedne zbliżenia są bliższe, a inne dalsze.'
  - id: ziemia
    name: Ziemia
    text: 'Obiega Słońce w ok. $365$ dni – prawie dwa razy szybciej niż Mars.'
  - id: mars
    name: Mars
    text: 'Obiega Słońce w ok. $687$ dni. Gdy jest dokładnie po drugiej stronie Słońca, łączność z łazikami przez około dwa tygodnie jest zakłócona.'
  - id: odleglosc
    name: Odległość i czas sygnału
    text: 'Odległość $s$ między planetami w wybranym dniu i czas lotu sygnału $t = s : c$, gdzie $c \approx 300\,000\ \text{km/s}$.'
  - id: sygnal
    name: Sygnał radiowy
    text: 'Pytanie leci z Ziemi na Marsa, a odpowiedź wraca tą samą drogą. Czas w scenie jest przyspieszony: $1\ \text{s}$ to $6$ minut.'
  - id: wykres
    name: Wykres czasu sygnału
    text: 'Czas lotu sygnału w jedną stronę przez $800$ dni. Pionowa kreska to wybrany dzień.'
  - id: zakres
    name: Najkrótszy i najdłuższy czas
    text: 'Skrajne wartości z wykresu. Cytowanie tylko jednej z nich, bez reszty danych, to wybiórcze dane.'
```

```derivation
title: 'Sprawdzenie faktu z dnia 0: ile leci sygnał z Marsa?'
intro: 'Dzień najbliższego zbliżenia Ziemi i Marsa. Dane: $s \approx 55\,700\,000\ \text{km}$, prędkość światła $c \approx 300\,000\ \text{km/s}$. Szukane: czas lotu sygnału $t$ w jedną stronę.'
idea: 'Fale radiowe biegną w próżni ze stałą prędkością światła, więc czas liczymy jak w ruchu jednostajnym: $t = \frac{s}{c}$. Sprawdzamy, ile razy po $300\,000\ \text{km}$ – drogę przebytą w jednej sekundzie – mieści się w całej odległości.'
task: 't = \frac{s}{c}'
steps:
  - eq: 't = \frac{55\,700\,000\ \text{km}}{300\,000\ \text{km/s}}'
    op: 'Skracamy pięć zer w liczniku i mianowniku'
    why: 'Podzielenie licznika i mianownika przez $100\,000$ nie zmienia ułamka, a upraszcza rachunek. Kilometry się skracają i zostają sekundy.'
  - eq: 't = \frac{557}{3}\ \text{s} \approx 186\ \text{s}'
    op: 'Zamieniamy sekundy na minuty: dzielimy przez $60$'
    why: 'Jedna minuta ma $60\ \text{s}$, więc minut jest $60$ razy mniej niż sekund. W minutach łatwiej porównać wynik z całym wykresem opóźnień.'
  - eq: 't \approx \frac{186}{60}\ \text{min} = 3{,}1\ \text{min}'
final: 't \approx 3{,}1\ \text{min}'
result: 'W dniu największego zbliżenia sygnał z Marsa leci w jedną stronę około **$3{,}1\ \text{min}$** – to weryfikowalny fakt fizyczny, ale podany bez reszty zakresu (aż do $22\ \text{min}$) staje się wybiórczą daną.'
```

W debacie wolno – a nawet trzeba – bronić opinii, ale **dobra opinia stoi na twardych faktach**, a nie na manipulacjach i **błędach logicznych**. Poznaj pięć najczęstszych pułapek, które łatwo rozbroić w trakcie dyskusji:

| Błąd logiczny | Na czym polega? | Przykład ze szkolnej debaty | Jak spokojnie odpowiedzieć? |
|---|---|---|---|
| **Argument *ad personam*** | Atak na osobę rozmówcy zamiast na jej argument | „Nie znasz się na energii, bo masz czwórkę z fizyki!” | „Rozmawiajmy o danych i obliczeniach, a nie o ocenach.” |
| **Dowód anegdotyczny** | Wyciąganie ogólnej reguły z jednego zasłyszanego przykładu | „Mój sąsiad nigdy nie uczył się fizyki i zbudował świetny domek, więc fizyka nikomu się nie przydaje.” | „Jeden przykład nie zmienia faktu, że w projekcie mostu czy sieci elektrycznej bez praw fizyki nie da się obejść.” |
| **Wybiórcze dane (*cherry picking*)** | Pokazanie jednej wygodnej liczby i przemilczenie całego kontekstu | „Nowa farma serwerów AI zużywa tyle prądu co małe miasto!” (bez porównania z zyskami lub udziałem w całej energetyce) | „Pokażmy całą skalę – ile to jest procent krajowego zużycia i jakie korzyści daje ta technologia?” |
| **Fałszywa dychotomia** | Udawanie, że istnieją tylko dwie skrajne opcje | „Albo natychmiast wyłączymy AI, albo zabraknie prądu w szpitalach.” | „Istnieją rozwiązania pośrednie: efektywniejsze układy, chłodzenie odzyskujące ciepło i zasilanie z OZE.” |
| **Fałszywy autorytet** | Powoływanie się na osobę znaną, ale niebędącą ekspertem w tej dziedzinie | „Znany aktor powiedział w wywiadzie, że lot na Marsa jest niemożliwy.” | „Sprawdźmy raczej raporty inżynierów z ESA i NASA oraz konkretne obliczenia.” |

```match
title: Wytrop błąd logiczny w dyskusji!
task: Dopasuj wypowiedź uczestnika debaty do błędu logicznego, który zawiera.
pairs:
  - { left: '„Nie słuchajcie jej argumentu o prądzie, przecież spóźniła się na lekcję!”', right: 'Argument ad personam' }
  - { left: '„Znam jednego sportowca, który nie zna wzoru na tarcie, a świetnie jeździ na nartach – fizyka jest zbędna.”', right: 'Dowód anegdotyczny' }
  - { left: '„Albo zakażemy lotów w Kosmos, albo zniszczymy atmosferę Ziemi – nie ma innej drogi.”', right: 'Fałszywa dychotomia' }
  - { left: '„Piosenkarz na kanale wideo stwierdził, że elektrownie jądrowe działają jak bomby.”', right: 'Fałszywy autorytet' }
  - { left: '„W zeszły wtorek wiał słaby wiatr, więc energetyka wiatrowa w ogóle nie działa.”', right: 'Wybiórcze dane (cherry picking)' }
```

## Trzy gotowe tezy na debatę klasową

Dobra teza debaty musi być krótka, konkretna i budzić prawdziwe spory – taka, dla której obie strony znajdą silne argumenty. Oto trzy propozycje osadzone w fizyce i współczesnej technologii:

1. **Teza 1 (na rozgrzewkę): „Fizyka nie przydaje się w codziennym życiu.”**
   - *Tropy fizyczne:* strona „za” może wskazywać, że na co dzień rzadko liczymy wzory z kartki, bo korzystamy z gotowych urządzeń; strona „przeciw” pokaże bezpieczeństwo w ruchu drogowym ($E_k \propto v^2$), bezpieczne korzystanie z prądu $230\ \text{V}$, oszczędzanie energii w domu, gotowanie, sport i medycynę (USG, RTG, okulary).
2. **Teza 2: „Ludzie powinni założyć stałą bazę na Marsie jeszcze w XXI wieku.”**
   - *Tropy fizyczne:* odległość od $55$ do $400\ \text{mln km}$, ogromna energia potrzebna do pokonania grawitacji Ziemi, rzadka atmosfera Marsa (poniżej $1\%$ ciśnienia ziemskiego), brak globalnego pola magnetycznego i ekspozycja na promieniowanie kosmiczne kontra rozwój nowych technologii materiałowych, napędów, robotyki i badań planetarnych.
3. **Teza 3: „Sztuczna inteligencja zużywa zbyt dużo energii – jej rozwój należy ograniczyć.”**
   - *Tropy fizyczne:* pobór mocy wielkich centrów danych (dziesiątki i setki megawatów – $\text{MW}$), zasada zachowania energii (prawie cała energia elektryczna w procesorach zamienia się w ciepło wymagające chłodzenia), źródła energii elektrycznej kontra możliwość wykorzystania AI do optymalizacji sieci elektroenergetycznych, prognozowania pogody dla OZE czy projektowania wydajniejszych baterii.

```callout
kind: wskazowka
title: Jak sprawdzać wiarygodność źródeł przed debatą?
text: 'Szukaj informacji w raportach uznanych instytucji naukowych i technicznych (np. **NASA, ESA, Międzynarodowa Agencja Energetyczna IEA, GUS, instytuty badawcze, podręczniki i rzetelne pisma popularnonaukowe**). Zawsze sprawdzaj trzy rzeczy: **kto** jest autorem, **kiedy** opublikowano dane oraz czy podano **konkretne liczby i jednostki**, a nie tylko ogólne hasła typu „ogromnie dużo”.'
```

## Jak działa debata oksfordzka?

Aby dyskusja nie zamieniła się w chaos, warto skorzystać z eleganckich reguł **debaty oksfordzkiej**. Występują w niej dwie drużyny – zwykle po 3 lub 4 osoby:

- **Propozycja** – broni tezy (mówi „TAK dla tezy”).
- **Opozycja** – obala tezę (mówi „NIE dla tezy”).
- **Osoba prowadząca (Marszałek debaty)** – pilnuje limitu czasu wystąpień, kolejności głosów i kultury rozmowy.

Ciekawy trik: czasem warto **wylosować** stronę sporu! Obrona stanowiska innego niż własne prywatne zdanie jest genialnym ćwiczeniem – uczy patrzeć na problem szerzej i wyłapywać słabe punkty własnych przekonań.

```steps
title: Przebieg przygotowania i debaty klasowej – 5 kroków
steps:
  - icon: ⚖️
    title: '1. Wybór tezy i losowanie drużyn'
    text: 'Wybierzcie jedną sporną tezę, podzielcie się na drużynę Propozycji, drużynę Opozycji, osobę prowadzącą oraz publiczność z kartami oceny.'
  - icon: 📚
    title: '2. Zbieranie faktów po OBU stronach'
    text: 'Każda drużyna przygotowuje 3–4 główne argumenty ze źródłami ORAZ wypisuje przewidywane argumenty przeciwników, żeby mieć gotowe rzeczowe odpowiedzi.'
  - icon: 🧱
    title: '3. Budowa argumentu: T – D – W'
    text: 'Każdy argument ułóż według prostego szkieletu: **Twierdzenie** (jasna myśl) $\rightarrow$ **Dowód fizyczny** (liczba, prawo fizyki, źródło) $\rightarrow$ **Wniosek** (jak to wspiera naszą tezę).'
  - icon: ⏱️
    title: '4. Wystąpienia naprzemienne i pytania'
    text: 'Mówcy zabierają głos na zmianę (np. po 2 minuty): pierwsza osoba wprowadza tezę, kolejne rozwijają dowody i odpowiadają na argumenty drugiej strony, a ostatnia podsumowuje spór.'
  - icon: 🤝
    title: '5. Głosowanie i podsumowanie po debacie'
    text: 'Publiczność ocenia siłę argumentów i rzetelność danych (najlepiej głosując przed i po debacie, by zobaczyć, kto lepiej przekonał). Na koniec wszyscy podają sobie ręce.'
done: Gotowość do debaty osiągnięta!
```

```callout
kind: zapamietaj
title: Złota zasada kultury sporu
text: 'W debacie naukowej **atakujemy argumenty, nigdy ludzi**. Jeśli druga drużyna poda prawdziwy, sprawdzony fakt, nie zaprzeczaj mu na siłę – lepiej powiedzieć: *„Zgadzamy się, że ta liczba jest prawdziwa, jednak należy ją zestawić z…”*. Taka uczciwość buduje ogromną wiarygodność!'
```

## Warsztat argumentacji – sprawdź przykłady

Zobacz, jak w praktyce zamienić ogólnik w mocny argument fizyczny według schematu **Twierdzenie – Dowód – Wniosek**, oraz przećwicz wychwytywanie opinii i braków w danych.

```reveal
title: Przykład pary argumentów – „Ludzie powinni założyć stałą bazę na Marsie w XXI wieku”
prompt: 'Jak mogłaby brzmieć dobrze zbudowana wypowiedź Opozycji (przeciw) i Propozycji (za) oparta na fizyce i źródłach, a nie na samych emocjach?'
hint: 'Pamiętaj o trzyczęściowej budowie: Twierdzenie $\rightarrow$ Konkretny fakt fizyczny / liczba $\rightarrow$ Wniosek dla tezy.'
answer: |
  **Argument Opozycji (przeciw tezie):**
  - *Twierdzenie:* Utrzymanie stałej bazy ludzkiej na Marsie wiąże się dziś z ogromnym ryzykiem fizycznym i niemożnością szybkiej pomocy z Ziemi.
  - *Dowód fizyczny:* Odległość między Ziemią a Marsem wynosi od około $55\ \text{mln km}$ do ponad $400\ \text{mln km}$, więc fala radiowa (mimo prędkości $c \approx 300\,000\ \text{km/s}$) potrzebuje od $3$ do ponad $22\ \text{minut}$ w jedną stronę. Co więcej, Mars nie ma globalnego pola magnetycznego, a jego atmosfera ma ciśnienie poniżej $1\%$ ziemskiego, więc nie chroni dobrze przed promieniowaniem kosmicznym (dane misji łazika Curiosity, NASA).
  - *Wniosek:* Zamiast ryzykować życie ludzi w tym stuleciu, znacznie bezpieczniej i taniej wysyłać bezzałogowe roboty badawcze.

  **Kontrargument Propozycji (za tezą):**
  - *Twierdzenie:* Trudne warunki fizyczne są wyzwaniem inżynierskim do rozwiązania, a nie powodem do rezygnacji, a prace nad misją przynoszą korzyści także na Ziemi.
  - *Dowód fizyczny:* Przed promieniowaniem może chronić warstwa marsjańskiego gruntu (regolitu) lub naturalne jaskinie lawowe, a energia słoneczna i kompaktowe reaktory jądrowe pozwalają produkować tlen z obecnego w atmosferze Marsa $\text{CO}_2$ – co potwierdził już eksperyment MOXIE na łaziku Perseverance (NASA).
  - *Wniosek:* Budowa technologii zamkniętego obiegu wody, energii i powietrza dla bazy marsjańskiej przyspieszy jednocześnie rozwój czystych technologii na Ziemi.
```

```reveal
title: Trening krytycznego czytania – rozłóż krótki wpis z sieci
prompt: 'Przeczytaj wpis z mediów społecznościowych: *„Nowe centra danych AI zużywają miliony kilowatogodzin rocznie. To dowód, że sztuczna inteligencja jest największym zagrożeniem dla planety i trzeba ją całkowicie wyłączyć!”* Wskaż w tej wypowiedzi: (1) element faktu, (2) opinię, (3) błąd logiczny lub brakującą informację.'
hint: 'Zastanów się, czy sama fraza „miliony kilowatogodzin” bez punktu odniesienia wystarcza do wyciągnięcia tak skrajnego wniosku.'
answer: |
  1. **Element faktu:** Duże centra danych rzeczywiście zużywają miliony kilowatogodzin energii elektrycznej rocznie (dla porównania: obiekt o stałej mocy $10\ \text{MW}$, czyli $10\,000\ \text{kW}$, w ciągu roku liczącego $8760\ \text{h}$ zużywa $10\,000\ \text{kW} \cdot 8760\ \text{h} = 87{,}6\ \text{mln kWh}$).
  2. **Opinia:** Stwierdzenie, że AI jest „największym zagrożeniem dla planety” i „trzeba ją całkowicie wyłączyć”.
  3. **Braki i błędy logiczne:**
     - **Brak skali porównawczej (wybiórcze dane):** „miliony kWh” brzmią groźnie, ale nie podano, jaki to procent światowego zużycia energii (wobec transportu, ogrzewania czy przemysłu) ani z jakich źródeł (węgiel czy OZE) pochodzi prąd.
     - **Fałszywa dychotomia:** autor sugeruje wyłącznie całkowite wyłączenie, pomijając poprawę efektywności energetycznej, zasilanie odnawialne czy odzysk ciepła do ogrzewania miast.
```

## Sprawdź się

```quiz
title: Logika, fakty i kultura debaty naukowej
questions:
  - question: 'Które z poniższych zdań jest weryfikowalnym faktem naukowym, a nie opinią?'
    options:
      - text: 'Eksploracja Marsa jest ciekawsza niż badanie głębin oceanów.'
        feedback: 'To osobista ocena (opinia) – różni ludzie mogą uważać inaczej.'
      - text: 'Ciśnienie atmosferyczne na powierzchni Marsa jest ponad stukrotnie niższe niż na poziomie morza na Ziemi.'
        correct: true
      - text: 'Sztuczna inteligencja przyniesie ludzkości więcej szkód niż korzyści.'
        feedback: 'To prognoza i ocena wartościująca, którą można dopiero wspierać różnymi argumentami.'
    explanation: 'Fakt naukowy można zmierzyć i niezależnie zweryfikować; opinia wyraża ocenę lub priorytet.'

  - question: 'Podczas dyskusji ktoś mówi: „Mój dziadek nigdy nie uczył się praw fizyki, a całe życie naprawiał traktory – dlatego fizyka w szkole jest nikomu niepotrzebna”. Jaki błąd logiczny popełniono?'
    options:
      - text: 'Dowód anegdotyczny – wyciągnięcie ogólnego wniosku na podstawie jednego indywidualnego przypadku.'
        correct: true
      - text: 'Powołanie się na wiarygodny raport statystyczny.'
        feedback: 'Historia jednej osoby to anegdota, nie dane statystyczne ani analiza.'
      - text: 'Argument ad personam.'
        feedback: 'Wypowiedź nie atakuje osoby rozmówcy, lecz nieuprawnienie uogólnia pojedynczą historię.'
    explanation: 'Pojedyncza historia z życia bywa dobrą ilustracją, ale nigdy nie zastępuje ogólnego dowodu.'

  - question: 'Jaką rolę pełni drużyna Opozycji w debacie oksfordzkiej?'
    options:
      - text: 'Odmierza czas wystąpień i pilnuje ciszy na sali.'
        feedback: 'Tym zajmuje się Marszałek (osoba prowadząca debatę).'
      - text: 'Przedstawia rzetelne argumenty podważające tezę debaty oraz odpowiada na dowody Propozycji.'
        correct: true
      - text: 'Ma za zadanie przerywać drużynie Propozycji i wyśmiewać jej wypowiedzi.'
        feedback: 'Debata oksfordzka opiera się na wysokiej kulturze słowa i wzajemnym szacunku.'
    explanation: 'Propozycja broni tezy, Opozycja ją obala – obie drużyny robią to na podstawie rzeczowych argumentów.'

  - question: 'Co powinno wzbudzić Twoją czujność przy sprawdzaniu artykułu z internetu jako źródła do debaty?'
    options:
      - text: 'Podanie konkretnych liczb z jednostkami i odsyłaczy do raportów instytucji badawczych.'
        feedback: 'To właśnie cecha bardzo rzetelnego źródła!'
      - text: 'Brak autora, brak daty publikacji, sensacyjny tytuł i operowanie samymi ogólnikami bez liczb i źródeł.'
        correct: true
      - text: 'Przedstawienie zarówno zalet, jak i ograniczeń omawianej technologii.'
        feedback: 'Pokazanie obu stron świadczy o rzetelności, nie o manipulacji.'
    explanation: 'Wiarygodne źródło pozwala sprawdzić, kto, kiedy i na podstawie jakich danych sformułował swoje twierdzenia.'

  - question: 'Drużyna przeciwna podała prawdziwą, dobrze udokumentowaną liczbę, która osłabia jeden z Twoich argumentów. Jak najlepiej zareagować?'
    options:
      - text: 'Udawać, że nic takiego nie padło, albo krzyczeć głośniej.'
        feedback: 'Publiczność natychmiast zauważy unikanie odpowiedzi, co osłabi wiarygodność drużyny.'
      - text: 'Przyznać prawdziwość tej danej, a następnie osadzić ją w szerszym kontekście i pokazać własne, silniejsze argumenty.'
        correct: true
      - text: 'Zaatakować osobiście mówcę drużyny przeciwnej.'
        feedback: 'Argument ad personam jest błędem logicznym i łamie zasady kultury debaty.'
    explanation: 'Uczciwe odniesienie się do faktów przeciwnika pokazuje dojrzałość naukową i wzmacnia zaufanie widowni.'
```

## Podsumowanie

- **Debata naukowa** łączy twarde, weryfikowalne **fakty fizyczne** z odpowiedzialną dyskusją o priorytetach i decyzjach technologicznych.
- Mocny argument ma trzy piętra: **Twierdzenie $\rightarrow$ Dowód (liczba, prawo fizyki, wiarygodne źródło) $\rightarrow$ Wniosek**.
- Umiejętność rozpoznawania **błędów logicznych** (*ad personam*, dowód anegdotyczny, wybiórcze dane, fałszywa dychotomia) chroni przed manipulacją w szkole i w internecie.
- W **debacie oksfordzkiej** drużyny Propozycji i Opozycji spierają się w ramach jasnych limitów czasu i zasad wzajemnego szacunku.
- Zawsze rozmawiamy o **argumentach i dowodach, nigdy przeciwko ludziom** – a przygotowanie argumentów po obu stronach pozwala głębiej zrozumieć problem.
