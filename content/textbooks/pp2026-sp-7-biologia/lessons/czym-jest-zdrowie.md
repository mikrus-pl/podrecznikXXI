---
title: "Czym jest zdrowie?"
requirements: ["7.1", "7.p1.2"]
minutes: 45
status: szkic
goals:
  - 'zinterpretujesz definicję zdrowia Światowej Organizacji Zdrowia (WHO) i jej trzy wymiary,'
  - 'wymienisz cztery grupy czynników wpływających na zdrowie (pola Lalonde’a) i ocenisz swój wpływ na zdrowie własne i innych,'
  - 'wyjaśnisz znaczenie wiedzy o najczęstszych wyzwaniach zdrowotnych dzieci i młodzieży (otyłość, cukrzyca typu 2, alergie, nadciśnienie tętnicze, depresja i zaburzenia lękowe) w codziennych wyborach.'
keywords: [zdrowie, WHO, dobrostan fizyczny, dobrostan psychiczny, dobrostan społeczny, styl życia, pola Lalonde’a, otyłość, cukrzyca typu 2, alergia, nadciśnienie tętnicze, depresja, zaburzenia lękowe]
---

## Czy brak gorączki oznacza pełne zdrowie?

Wyobraź sobie nastoletnią osobę, która nie ma gorączki, nie kaszle, nie boli jej gardło, a wyniki badania krwi ma wzorowe. Mimo to od wielu tygodni zasypia dopiero nad ranem, odczuwa ciągły niepokój przed pójściem do szkoły, straciła chęć do spotkań ze znajomymi i przestała cieszyć się ulubionym sportem.

Czy można powiedzieć, że ta osoba jest w pełni zdrowa? Intuicja od razu podpowiada: **nie!** Zdrowie to znacznie więcej niż sam brak kataru czy złamanej kości.

## Definicja zdrowia według WHO – trzy wymiary

W 1948 roku **Światowa Organizacja Zdrowia (WHO)** – agenda ONZ zajmująca się zdrowiem ludzi na całym świecie – sformułowała definicję, która na zawsze zmieniła sposób myślenia o człowieku.

```callout
kind: definicja
title: Definicja zdrowia według WHO
text: '**Zdrowie** to stan pełnego **dobrostanu fizycznego, psychicznego i społecznego**, a nie wyłącznie brak choroby lub niepełnosprawności.'
```

Co w praktyce oznacza każdy z tych trzech wymiarów? Zobaczmy krok po kroku:

```steps
title: Trzy filary zdrowia człowieka
steps:
  - icon: 🏃
    title: Dobrostan fizyczny
    text: 'Prawidłowe działanie narządów i układów organizmu (homeostaza), dobra kondycja, energia do codziennych zajęć, regenerujący sen oraz brak przewlekłych dolegliwości.'
  - icon: 🧠
    title: Dobrostan psychiczny
    text: 'Umiejętność rozpoznawania i wyrażania emocji, radzenia sobie ze stresem, realistyczne poczucie własnej wartości, zdolność do nauki, odpoczynku i odczuwania radości.'
  - icon: 🤝
    title: Dobrostan społeczny
    text: 'Zdolność do budowania bezpiecznych, życzliwych relacji z rodziną, przyjaciółmi i otoczeniem, empatia, współpraca oraz poczucie przynależności.'
done: Rozumiem trzy wymiary zdrowia
```

Jak te trzy wymiary są ze sobą powiązane? Zobacz.

```scene
model: biologia/wymiary-zdrowia
title: Trzy wymiary jak połączone naczynia
caption: 'To obraz, nie pomiar: poziom w naczyniu pokazuje tylko, czy dobrostan jest wyższy, czy niższy niż zwykle (przerywana kreska). Zdrowia nie da się zmierzyć jedną liczbą.'
height: 460
start: steps
params: { nawyk: brak }
controls:
  - id: nawyk
    label: Co się dzieje?
    type: choice
    value: brak
    options:
      - { value: brak, label: trzy wymiary }
      - { value: przypadek, label: osoba z początku lekcji }
      - { value: stres, label: przewlekły stres }
      - { value: ruch, label: ruch na świeżym powietrzu }
steps:
  - title: Trzy naczynia
    text: 'Zdrowie według WHO ma trzy wymiary: **fizyczny**, **psychiczny** i **społeczny**. Narysowaliśmy je jak trzy naczynia połączone rurką – to, co dzieje się w jednym, przepływa do pozostałych.'
    state: { nawyk: brak }
  - title: Osoba z początku lekcji
    text: 'Nie ma gorączki, wyniki krwi są wzorowe – naczynie fizyczne jest na zwykłym poziomie. Ale ciągły niepokój i unikanie znajomych obniżają dwa pozostałe. Czy to pełne zdrowie? **Nie.**'
    state: { nawyk: przypadek }
  - title: Stres przepływa do ciała
    text: 'Przewlekły stres zaczyna się w naczyniu psychicznym, ale w nim nie zostaje: wywołuje bóle brzucha i bezsenność, osłabia odporność i odbiera chęć do spotkań.'
    state: { nawyk: stres }
    focus: psychiczny
  - title: Ruch pomaga wszystkim trzem
    text: 'Ruch na świeżym powietrzu najpierw poprawia kondycję. Potem obniża poziom hormonów stresu i poprawia nastrój, a wspólna aktywność ułatwia nawiązywanie znajomości.'
    state: { nawyk: ruch }
  - title: Twoja kolej
    text: 'Przełączaj sytuacje pod sceną i obserwuj, w którym naczyniu zaczyna się zmiana i dokąd płynie. Pomyśl o jednym swoim nawyku: na które wymiary zdrowia wpływa?'
    state: { nawyk: brak }
parts:
  - id: fizyczny
    name: Dobrostan fizyczny
    text: 'Prawidłowa praca narządów, dobra kondycja, energia do codziennych zajęć, regenerujący sen i brak przewlekłych dolegliwości.'
  - id: psychiczny
    name: Dobrostan psychiczny
    text: 'Rozpoznawanie i wyrażanie emocji, radzenie sobie ze stresem, realistyczne poczucie własnej wartości, radość z nauki i odpoczynku.'
  - id: spoleczny
    name: Dobrostan społeczny
    text: 'Bezpieczne, życzliwe relacje z rodziną, przyjaciółmi i otoczeniem, empatia, współpraca i poczucie przynależności.'
  - id: polaczenie
    name: Połączenie naczyń
    text: 'Wymiary nie są od siebie oddzielone: zmiana w jednym z czasem udziela się pozostałym – na gorsze albo na lepsze.'
  - id: nawyk
    name: Nawyk albo sytuacja
    text: 'Codzienne wybory (ruch, sen, sposób radzenia sobie ze stresem, relacje) to **styl życia** – według pól Lalonde’a ma on największy wpływ na zdrowie.'
```

Te trzy sfery działają jak połączone naczynia. Przewlekły stres psychiczny potrafi wywołać bóle brzucha, bezsenność i osłabić odporność fizyczną. Z kolei regularny ruch fizyczny na świeżym powietrzu obniża poziom hormonów stresu, poprawia nastrój i ułatwia nawiązywanie znajomości.

## Od czego zależy nasze zdrowie? Cztery pola Lalonde’a

Czy zdrowie jest jak los na loterii, który zależy wyłącznie od genów albo od jakości szpitali? W 1974 roku kanadyjski minister zdrowia Marc Lalonde przedstawił raport oparty na szeroko zakrojonych badaniach. Wyniki zaskoczyły wielu ludzi – okazało się, że za zdrowie odpowiadają **cztery główne grupy czynników**, zwane **polami zdrowia Lalonde’a**:

| Czynnik wpływający na zdrowie | Udział (orientacyjny) | Co się na niego składa? | Jak duży mamy na niego wpływ? |
| --- | --- | --- | --- |
| **Styl życia** | **ok. 50–53%** | Sposób odżywiania, aktywność fizyczna, ilość i jakość snu, higiena, radzenie sobie ze stresem, unikanie używek, profilaktyka | **Ogromny** – to nasze codzienne decyzje! |
| **Środowisko** | **ok. 20%** | Czystość powietrza i wody, hałas, warunki w domu i szkole, bezpieczeństwo, relacje w otoczeniu | Częściowy – jako obywatele i społeczność możemy dbać o czyste środowisko i dobre relacje |
| **Czynniki biologiczne i genetyczne** | **ok. 16–20%** | Geny odziedziczone po rodzicach, wiek, płeć, wrodzone predyspozycje | Niewielki – nie zmienimy genów, ale stylem życia możemy zmniejszyć ryzyko chorób, do których mamy skłonność |
| **Opieka medyczna** | **ok. 10%** | Dostęp do lekarzy, szpitali, nowoczesnych leków, szczepień i badań diagnostycznych | Pośredni – warto mądrze korzystać z profilaktyki i zgłaszać się do lekarza na czas |

```callout
kind: zapamietaj
title: Ponad połowa zdrowia jest w naszych rękach!
text: 'Szpitale i lekarze ratują życie w nagłych sytuacjach, ale odpowiadają tylko za około **10%** naszego zdrowia. Ponad **50%** zależy od **stylu życia** – codziennych wyborów dotyczących jedzenia, ruchu, snu, odpoczynku i unikania używek.'
```

### Twój wpływ na zdrowie własne i innych

Nasze codzienne wybory działają jak kręgi na wodzie – rzadko dotyczą wyłącznie jednej osoby:
- **Zostając w domu podczas infekcji** z gorączką i kaszlem, chronisz rówieśników, nauczycieli oraz ich starszych lub przewlekle chorych bliskich.
- **Nie sięgając po papierosy i e-papierosy**, chronisz własne płuca i nie narażasz otoczenia na szkodliwy dym ani aerozol.
- **Reagując życzliwie i sprzeciwiając się hejtowi** (w klasie i w internecie), realnie wspierasz zdrowie psychiczne i społeczne innych osób.
- **Zapraszając znajomych na rower, spacer lub grę na boisku**, budujesz zdrowe nawyki całej grupy.

## Najczęstsze wyzwania zdrowotne dzieci i młodzieży

Świadome decyzje są dużo prostsze, gdy rozumiemy, jakie problemy zdrowotne coraz częściej dotykają dziś dzieci i młodzież – oraz skąd się biorą. Wiedza nie służy do straszenia, lecz do mądrego działania.

| Wyzwanie zdrowotne | Na czym polega? | Jak wiedza i styl życia pomagają w profilaktyce i działaniu? |
| --- | --- | --- |
| **Otyłość** | Przewlekła choroba polegająca na nadmiernym nagromadzeniu tkanki tłuszczowej; przeciąża stawy, serce i zaburza gospodarkę hormonalną | Nie wynika ze „złego charakteru” – sprzyjają jej słodkie napoje, żywność wysokoprzetworzona, mała ilość ruchu i niedobór snu. Pomaga woda zamiast słodzonych napojów, regularne posiłki, codzienny ruch oraz – gdy to potrzebne – spokojne wsparcie lekarza i dietetyka |
| **Cukrzyca typu 2** | Komórki organizmu słabiej reagują na insulinę, przez co rośnie stężenie glukozy we krwi; dawniej dotyczyła głównie dorosłych, dziś pojawia się już u nastolatków | Regularna aktywność fizyczna (mięśnie zużywają glukozę!), ograniczenie cukrów prostych i utrzymywanie prawidłowej masy ciała ogromnie zmniejszają ryzyko zachorowania |
| **Nadciśnienie tętnicze** | Przewlekle zbyt wysokie ciśnienie krwi w tętnicach, które po cichu obciąża serce, nerki i naczynia krwionośne | Sprzyjają mu nadmiar soli (chipsy, fast food), napoje energetyczne z dużą dawką kofeiny, nadwaga i przewlekły stres. Pomaga ograniczenie soli, rezygnacja z „energetyków”, ruch i regularne pomiary ciśnienia na bilansach |
| **Alergie** | Nadmierna, błędna reakcja układu odpornościowego na nieszkodliwe substancje – **alergeny** (np. pyłki traw, roztocza kurzu, sierść, orzechy) | Znajomość własnych alergenów, unikanie kontaktu z nimi, przyjmowanie zaleconych leków i informowanie bliskich (zwłaszcza przy ciężkiej alergii pokarmowej) pozwala żyć bezpiecznie i aktywnie |
| **Depresja i zaburzenia lękowe** | **Prawdziwe choroby** wynikające ze zmian w funkcjonowaniu mózgu i równowagi neuroprzekaźników – objawiają się m.in. długotrwałym smutkiem, utratą radości, ciągłym napięciem, problemami ze snem i koncentracją | To **nie jest** lenistwo ani „słabość”! Pomaga dbanie o sen, ruch, relacje i higienę cyfrową, a przede wszystkim **wczesne szukanie pomocy** u zaufanego dorosłego, psychologa lub lekarza psychiatry – te choroby można skutecznie leczyć! |

```callout
kind: wskazowka
title: Zdrowie psychiczne jest równie ważne jak fizyczne
text: 'Nikt nie wstydzi się pójść do lekarza ze złamaną nogą albo zapaleniem płuc. Dokładnie tak samo naturalne jest szukanie pomocy w kryzysie psychicznym! Jeśli przez dłuższy czas towarzyszy przygnębienie, silny lęk lub poczucie bezradności, warto porozmawiać z rodzicem, szkolnym psychologiem albo zadzwonić na bezpłatny, całodobowy **Telefon Zaufania dla Dzieci i Młodzieży: 116 111**.'
```

```callout
kind: ciekawostka
title: Ruch – naturalny sprzymierzeniec mózgu
text: 'Regularna aktywność fizyczna (spacer, rower, pływanie, taniec) nie wzmacnia wyłącznie mięśni i serca. W czasie ruchu mózg uwalnia neuroprzekaźniki poprawiające nastrój (m.in. serotoninę i endorfiny), obniża poziom hormonu stresu (kortyzolu) i ułatwia głęboki, regenerujący sen. To świetny dowód na to, jak ściśle zdrowie fizyczne łączy się z psychicznym!'
```

## Poćwicz w praktyce

Sprawdź najważniejsze fakty o wyzwaniach zdrowotnych młodzieży na fiszkach.

```flashcards
title: Fiszki – wyzwania zdrowotne dzieci i młodzieży
cards:
  - { front: 'Dlaczego otyłość nazywamy chorobą, a nie kwestią wyglądu?', back: 'Ponieważ nadmiar tkanki tłuszczowej zaburza pracę hormonów, przeciąża stawy i serce oraz zwiększa ryzyko cukrzycy typu 2 i nadciśnienia – wymaga mądrego wsparcia medycznego i zmiany nawyków, nigdy oceniania.' }
  - { front: 'Czym różni się alergia od choroby zakaźnej?', back: 'Alergia to nadmierna reakcja układu odpornościowego na nieszkodliwe substancje (alergeny), np. pyłki lub orzechy – nie można się nią od nikogo zarazić.' }
  - { front: 'Co sprzyja nadciśnieniu tętniczemu u nastolatków?', back: 'Nadmiar soli w diecie, picie napojów energetycznych, nadwaga, brak ruchu i przewlekły stres.' }
  - { front: 'Co odróżnia depresję od zwykłego gorszego dnia?', back: 'Gorszy dzień mija po odpoczynku lub miłym wydarzeniu. Depresja to choroba utrzymująca się tygodniami – odbiera energię, radość, sen i wymaga pomocy specjalisty.' }
  - { front: 'Czym są zaburzenia lękowe?', back: 'Stanem, w którym układ nerwowy uruchamia silny, częsty alarm lękowy nawet bez realnego zagrożenia, utrudniając naukę, sen i codzienne funkcjonowanie; można je skutecznie leczyć terapią i wsparciem.' }
```

Połącz wyzwanie zdrowotne z konkretną codzienną decyzją, która mu przeciwdziała lub wspiera osobę z tym problemem.

```match
title: Wiedza w działaniu – mądre codzienne wybory
pairs:
  - { left: 'profilaktyka cukrzycy typu 2', right: 'codzienny ruch i zamiana słodzonych napojów na wodę' }
  - { left: 'profilaktyka nadciśnienia tętniczego', right: 'unikanie napojów energetycznych i ograniczenie słonych przekąsek' }
  - { left: 'życie z alergią', right: 'znajomość własnych alergenów i stosowanie się do zaleceń alergologa' }
  - { left: 'wsparcie przy podejrzeniu depresji', right: 'rozmowa z zaufanym dorosłym i szybka konsultacja ze specjalistą' }
  - { left: 'troska o zdrowie społeczne innych', right: 'reagowanie przeciw hejtowi i budowanie życzliwej atmosfery w klasie' }
```

```reveal
title: Analiza przypadku – jedna decyzja, trzy wymiary zdrowia
prompt: 'Siedmioklasista od tygodnia codziennie po szkole pije puszkę napoju energetycznego, gra w gry do 1:30 w nocy, a rano z niewyspania kłóci się z rodziną i nie ma siły na lekcję WF-u. Wyjaśnij, w jaki sposób ten jeden nawyk wpływa na wszystkie trzy wymiary zdrowia według definicji WHO.'
hint: 'Rozdziel skutki na ciało (fizyczne), nastrój i koncentrację (psychiczne) oraz relacje z innymi (społeczne).'
answer: '1. **Zdrowie fizyczne:** nadmiar kofeiny i cukru podnosi ciśnienie tętnicze i tętno, a niedobór snu osłabia regenerację i kondycję na WF-ie. 2. **Zdrowie psychiczne:** brak snu i kofeina zwiększają drażliwość, obniżają koncentrację na lekcjach i pogarszają nastrój. 3. **Zdrowie społeczne:** rozdrażnienie prowadzi do konfliktów z bliskimi i wycofania ze wspólnych zajęć. Zmiana nawyku na wcześniejszy sen i wodę poprawia wszystkie trzy wymiary naraz!'
```

## Sprawdź się

```quiz
title: Pięć pytań o zdrowiu
questions:
  - question: Jak Światowa Organizacja Zdrowia (WHO) definiuje zdrowie?
    options:
      - { text: 'Jako stan pełnego dobrostanu fizycznego, psychicznego i społecznego, a nie tylko brak choroby lub niepełnosprawności.', correct: true }
      - { text: 'Jako brak gorączki i prawidłowy wynik morfologii krwi.', feedback: 'Brak choroby fizycznej to tylko fragment obrazu – zdrowie obejmuje też sferę psychiczną i społeczną.' }
      - { text: 'Jako wysoką sprawność sportową i brak alergii.', feedback: 'Definicja WHO obejmuje dobrostan fizyczny, psychiczny i społeczny każdego człowieka.' }
  - question: Który czynnik według pól zdrowia Lalonde’a ma największy (ponad 50%) wpływ na nasze zdrowie?
    options:
      - { text: 'styl życia', correct: true }
      - { text: 'opieka medyczna', feedback: 'Opieka medyczna odpowiada za około 10% zdrowia – ponad pięć razy mniej niż styl życia.' }
      - { text: 'czynniki genetyczne', feedback: 'Czynniki genetyczne i biologiczne to ok. 16–20%.' }
      - { text: 'środowisko fizyczne', feedback: 'Środowisko odpowiada za ok. 20% – najważniejszy jest nasz codzienny styl życia.' }
  - question: Które stwierdzenie o depresji i zaburzeniach lękowych u młodzieży jest prawdziwe?
    options:
      - { text: 'Są to prawdziwe choroby wymagające zrozumienia oraz profesjonalnej pomocy, które można skutecznie leczyć.', correct: true }
      - { text: 'Są oznaką lenistwa i zawsze mijają same, gdy ktoś „weźmie się w garść”.', feedback: 'Depresja i zaburzenia lękowe wynikają z realnych zmian w działaniu układu nerwowego i wymagają wsparcia oraz leczenia, a nie oceniania.' }
      - { text: 'Dotyczą wyłącznie osób dorosłych po czterdziestym roku życia.', feedback: 'Zaburzenia lękowe i depresja występują także u dzieci i nastolatków.' }
  - question: Dlaczego regularny ruch i ograniczenie słodzonych napojów pomagają zapobiegać cukrzycy typu 2?
    options:
      - { text: 'Pomagają utrzymać prawidłową masę ciała i sprawiają, że komórki mięśni dobrze wykorzystują glukozę oraz lepiej reagują na insulinę.', correct: true }
      - { text: 'Całkowicie zatrzymują produkcję insuliny przez trzustkę.', feedback: 'Organizm potrzebuje insuliny – ruch sprawia, że komórki skuteczniej na nią reagują.' }
      - { text: 'Eliminują wszystkie alergeny z powietrza.', feedback: 'Ruch i dieta nie usuwają alergenów, ale silnie chronią przed zaburzeniami gospodarki cukrowej.' }
  - question: Zaznacz wszystkie działania, dzięki którym realnie dbasz o zdrowie innych osób.
    multiple: true
    options:
      - { text: 'Pozostanie w domu w czasie gorączki i silnej infekcji dróg oddechowych.', correct: true }
      - { text: 'Przeciwstawianie się wyśmiewaniu i hejtowi w klasie oraz w sieci.', correct: true }
      - { text: 'Niepalenie papierosów ani e-papierosów w obecności innych.', correct: true }
      - { text: 'Częstowanie rówieśników napojami energetycznymi przed sprawdzianem.', feedback: 'Napoje energetyczne nie są bezpieczne dla dzieci i młodzieży – podnoszą ciśnienie i zaburzają sen.' }
```

## Podsumowanie

- Według **WHO** zdrowie to pełny dobrostan **fizyczny, psychiczny i społeczny**, a nie tylko brak choroby lub niepełnosprawności.
- Zgodnie z **polami Lalonde’a** ponad **50%** naszego zdrowia zależy od **stylu życia**, ok. 20% od środowiska, ok. 16–20% od genów i biologii, a tylko ok. 10% od opieki medycznej.
- Codzienne wybory (sen, ruch, odżywianie, higiena, sposób traktowania innych) wpływają zarówno na zdrowie własne, jak i na dobrostan otoczenia.
- Znajomość współczesnych wyzwań zdrowotnych młodzieży – **otyłości, cukrzycy typu 2, nadciśnienia tętniczego, alergii, depresji i zaburzeń lękowych** – pomaga podejmować mądre decyzje profilaktyczne.
- Zdrowie psychiczne jest tak samo ważne jak fizyczne, a wczesne sięgnięcie po pomoc specjalisty daje najlepsze efekty.
