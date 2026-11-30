---
title: "Model fizyczny urządzenia lub zjawiska"
requirements: ["p1.2.c"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest model fizyczny i dlaczego celowe uproszczenia są w nauce potrzebne,'
  - 'zbudujesz działający model urządzenia lub zjawiska z łatwo dostępnych materiałów,'
  - 'przetestujesz swój prototyp i wprowadzisz poprawki na podstawie obserwacji,'
  - 'odpowiesz na kluczowe pytanie modelowania: co model dobrze oddaje, a w czym upraszcza rzeczywistość.'
keywords: [model fizyczny, uproszczenie, podnośnik hydrauliczny, silnik homopolarny, metoda tranzytu, egzoplaneta, dźwignia, prototyp]
---

## Dlaczego mapa metra nie pokazuje drzew ani dachów?

Spójrz na schemat linii metra albo tramwajów w dużym mieście. Nie ma na nim kształtu budynków, parków ani nawet dokładnych zakrętów ulic. Linie są wyprostowane, a odległości między przystankami równe, choć w rzeczywistości jedna stacja leży tuż obok drugiej, a kolejna o dwa kilometry dalej.

Czy to błąd? Wręcz przeciwnie! Właśnie dzięki pominięciu zbędnych szczegółów w dwie sekundy widzisz, gdzie się przesiąść.

Dokładnie tak działają **modele fizyczne**. Nie trzeba budować prawdziwej koparki, żeby zrozumieć przekazywanie ciśnienia w cieczy, ani wysyłać teleskopu w Kosmos, żeby zobaczyć, jak astronomowie odkrywają dalekie planety. Wystarczy prosty model – z tektury, strzykawek, baterii albo domowej lampki.

```callout
kind: definicja
title: Model fizyczny
text: '**Model fizyczny** to uproszczona wersja prawdziwego urządzenia, układu lub zjawiska, która zachowuje jego najważniejszy mechanizm działania. Dzięki modelowi możemy bezpiecznie obserwować, testować i wyjaśniać to, co w naturze jest zbyt duże, zbyt małe, zbyt drogie albo zbyt odległe.'
```

```callout
kind: zapamietaj
title: Najważniejsze pytanie każdego modelowania
text: 'Każdy model ma swoje granice. Dlatego prezentacja własnej konstrukcji nigdy nie kończy się na pokazaniu, że działa – zawsze trzeba odpowiedzieć na dwa pytania: **Co nasz model dobrze oddaje? W czym upraszcza rzeczywistość?**'
```

## Cztery modele z materiałów z recyklingu

Wszystkie poniższe modele można zbudować w domu lub w szkolnej pracowni z tanich elementów i materiałów z recyklingu (tektura, patyczki, plastikowe strzykawki, stare pudełka).

| Model do zbudowania | Jakie zjawisko lub urządzenie oddaje? | Potrzebne materiały | Jak działa mechanizm? |
|---|---|---|---|
| 1. Dźwig lub podnośnik hydrauliczny | Przekazywanie ciśnienia w cieczy i zwielokrotnianie siły (jak w koparkach i podnośnikach warsztatowych) | 2 strzykawki różnej pojemności (np. $5\ \text{ml}$ i $20\ \text{ml}$), elastyczny wężyk akwariowy, woda, tektura, patyczki, taśma | Woda przenosi ciśnienie z małego tłoka na duży: mniejszą siłą na małym tłoku podnosisz większy ciężar na dużym (kosztem krótszego ruchu) |
| 2. Silnik homopolarny | Najprostszy silnik elektryczny – zamiana energii elektrycznej w ruch obrotowy | Bateria AA ($1{,}5\ \text{V}$), okrągły magnes neodymowy, kawałek sztywnego, nieizolowanego drutu miedzianego | Przez wygięty drut płynie prąd w polu magnetycznym magnesu; pole wywiera siłę, która wprawia ramkę z drutu w szybki obrót |
| 3. Model metody tranzytu egzoplanety | Sposób wykrywania planet krążących wokół obcych gwiazd | Okrągła lampka bez klosza („gwiazda”), ciemna kulka na patyczku („planeta”), smartfon z aplikacją czujnika światła (np. Phyphox) | Gdy kulka przechodzi między lampką a czujnikiem telefonu, na wykresie natężenia światła pojawia się wyraźny, powtarzalny spadek jasności |
| 4. Waga szalkowa / dźwignia z linijki | Zasada dźwigni dwustronnej ($F_1 \cdot r_1 = F_2 \cdot r_2$) i równowaga momentów sił | Sztywna linijka, trójkątny ołówek lub klocek jako oś, sznurek, kubeczki papierowe lub komplet jednakowych monet | Mniejsza siła przyłożona dalej od punktu podparcia równoważy większą siłę położoną bliżej podpórki |

*Bonus z optyki:* jeśli interesuje Cię światło, z kartonu po mleku i dwóch małych lusterek wklejonych pod kątem $45^\circ$ można również zbudować prosty **peryskop** i zbadać prawo odbicia!

## Od pierwszego szkicu do działającego prototypu

Inżynierowie rzadko budują idealny prototyp za pierwszym podejściem. Prawdziwa praca konstruktorska to cykl: **zbuduj – przetestuj – znajdź słaby punkt – popraw**.

```steps
title: Jak zbudować dobry model fizyczny?
steps:
  - icon: ✏️
    title: '1. Szkic i zasada działania'
    text: 'Narysuj prosty schemat na kartce. Zaznacz, który element odpowiada za najważniejsze zjawisko fizyczne (np. które strzykawki tworzą układ hydrauliczny, gdzie leży oś obrotu dźwigni).'
  - icon: ♻️
    title: '2. Dobór materiałów z recyklingu'
    text: 'Zbierz lekkie, sztywne materiały (tektura falista, patyczki po lodach, zakrętki, czyste strzykawki bez igieł). Im prostsza i solidniejsza konstrukcja, tym mniej tarcia i zacięć.'
  - icon: 🛠️
    title: '3. Złożenie pierwszego prototypu'
    text: 'Zbuduj wersję testową. W modelu hydraulicznym koniecznie usuń pęcherzyki powietrza z wody w wężyku – powietrze się ściska jak sprężyna i psuje działanie podnośnika!'
  - icon: 🔬
    title: '4. Testy i kalibracja'
    text: 'Sprawdź, co zawodzi: czy drut silnika nie haczy o baterię, czy lampka nie oślepia czujnika telefonu, czy linijka jest dobrze wyważona w środku. Zapisz wprowadzone poprawki.'
  - icon: 🧭
    title: '5. Karta granic modelu'
    text: 'Przygotuj krótką tabliczkę lub slajd z dwiema kolumnami: „Co model dobrze oddaje” oraz „Czego nie oddaje (uproszczenia)”.'
done: Prototyp przetestowany!
```

```callout
kind: uwaga
title: Bezpieczeństwo w warsztacie konstruktorskim
text: 'W silniku homopolarnym drut zwiera baterię, dlatego **błyskawicznie się nagrzewa** – uruchamiaj go tylko na kilka sekund i nie dotykaj gołymi palcami zaraz po zatrzymaniu. Silne magnesy neodymowe trzymaj z dala od kart płatniczych, zegarków i młodszych dzieci (połknięcie magnesów jest śmiertelnie niebezpieczne). Sztywną tekturę tnij ostrym nożykiem wyłącznie pod nadzorem dorosłej osoby.'
```

## Analiza granic modelu i ukryta fizyka

Sprawdźmy na dwóch konkretnych przykładach, jak wygląda rzetelna ocena modelu oraz jak przeliczyć działanie podnośnika hydraulicznego.

Zacznij od oryginału: tak wygląda prawdziwy tranzyt, który naśladuje model z lampki i kulki.

```scene
model: fizyka/tranzyt-planety
title: 'Oryginał dla modelu: prawdziwy tranzyt'
caption: 'Gwiazda podobna do Słońca, planeta na orbicie i krzywa blasku – jasność gwiazdy w czasie. Tak wygląda zjawisko, które ma naśladować Twój model. Umowność: orbita jest narysowana dużo bliżej gwiazdy niż w prawdziwym układzie, a oś jasności zaczyna się od 97%.'
height: 480
params: { widok: dni, okres: 20, nachylenie: 0 }
controls:
  - { id: rp, label: Promień planety (w promieniach Ziemi), type: slider, min: 1, max: 18, step: 0.1, value: 11 }
  - { id: okres, label: Okres obiegu, type: slider, min: 5, max: 30, step: 1, value: 20, unit: dni }
  - { id: nachylenie, label: 'Nachylenie orbity (0° – widzimy ją krawędzią)', type: slider, min: 0, max: 45, step: 1, value: 0, unit: '°' }
steps:
  - title: Oryginał
    text: 'Planeta wielkości Jowisza przechodzi przed gwiazdą podobną do Słońca. Na krzywej blasku zostaje dołek: zbocze w dół, płaskie dno, zbocze w górę. Model ma oddać **ten mechanizm** – ciemne ciało zasłania część świecącej tarczy.'
    state: { widok: tranzyt, rp: 11, okres: 20, nachylenie: 0 }
  - title: Rozmiar planety
    text: 'Planeta o połowę mniejszego promienia daje dołek $4$ razy płytszy. **Pytanie do Twojego modelu:** czy mniejsza kulka przed lampką też da płytszy spadek na wykresie z telefonu?'
    state: { widok: dni, rp: 5.5, okres: 20, nachylenie: 0 }
  - title: Okres obiegu
    text: 'Planeta, która obiega gwiazdę w $10$ dni, daje dołki dwa razy częściej. Jak pokazać to w modelu, w którym kulkę porusza ręka?'
    state: { widok: dni, rp: 11, okres: 10, nachylenie: 0 }
  - title: Nachylona orbita
    text: 'Przy nachyleniu $30^\circ$ planeta przechodzi pod tarczą gwiazdy i krzywa blasku zostaje płaska. Co trzeba zrobić z kulką, żeby ta sama sytuacja wydarzyła się w modelu?'
    state: { widok: dni, rp: 11, okres: 20, nachylenie: 30 }
  - title: Skala w procentach
    text: 'Planeta wielkości Jowisza obniża jasność gwiazdy o ok. $1\%$, a planeta wielkości Ziemi – o ok. $0{,}01\%$ (przesuń suwak na $1$). Zmierz telefonem, o ile procent spada jasność w Twoim modelu, i porównaj z tymi liczbami.'
    state: { widok: dni, rp: 11, okres: 20, nachylenie: 0 }
  - title: 'Twoja kolej: karta granic modelu'
    text: 'Zapisz w dwóch kolumnach, co Twój model oddaje tak jak ta krzywa blasku, a czego nie oddaje. Potem porównaj swoją kartę z wzorem poniżej.'
    state: { widok: dni, rp: 11, okres: 20, nachylenie: 0 }
parts:
  - id: gwiazda
    name: Gwiazda
    text: 'Gwiazda podobna do Słońca, w ogromnym powiększeniu. W modelu jej rolę gra lampka – ale lampka ma oprawkę, a w pokoju świecą też okna i ściany.'
  - id: planeta
    name: Planeta
    text: 'Nie świeci sama, więc przed gwiazdą wygląda jak ciemna kropka. W modelu to kulka z plasteliny – nieporównanie większa względem lampki niż planeta względem gwiazdy.'
  - id: orbita
    name: Orbita
    text: 'Planetę prowadzi wokół gwiazdy grawitacja. W modelu kulkę prowadzi ręka i drucik.'
  - id: krzywa-blasku
    name: Krzywa blasku
    text: 'Jasność gwiazdy w czasie. W modelu taki wykres rysuje czujnik światła w telefonie (np. w aplikacji Phyphox).'
  - id: glebokosc
    name: Głębokość dołka
    text: 'Zależy od tego, jaką część tarczy gwiazdy zasłania planeta. Planeta o $2$ razy większym promieniu daje $4$ razy głębszy dołek.'
  - id: okres
    name: Okres obiegu
    text: 'Odstęp między kolejnymi dołkami – jeden obieg planety wokół gwiazdy.'
  - id: os-jasnosci
    name: Oś jasności
    text: 'Od $97\%$ do $100\%$ – inaczej dołek o głębokości $1\%$ byłby prawie niewidoczny.'
```

```reveal
title: Wzorowa karta analizy – Model metody tranzytu egzoplanety
prompt: 'Zespół ustawił świecącą żarówkę LED na biurku, obraca wokół niej czarną kulkę z plasteliny o średnicy $2\ \text{cm}$ na cienkim druciku, a w odległości $1\ \text{m}$ położył telefon rejestrujący natężenie światła w czasie. Co ten model dobrze oddaje, a co mocno upraszcza względem prawdziwych obserwacji kosmicznych?'
hint: 'Pomyśl o kształcie wykresu jasności, skali rozmiarów i odległości oraz o tym, co dzieje się z otoczeniem w szkolnej sali.'
answer: |
  **Co model dobrze oddaje:**
  - Samo przejście planety przed tarczą gwiazdy powoduje wyraźny, okresowy spadek rejestrowanej jasności (tzw. **krzywą blasku**).
  - Większa kulka daje głębszy spadek na wykresie (tak astronomowie szacują rozmiar egzoplanety).
  - Szybsze krążenie kulki oznacza częstsze spadki jasności (tak wyznacza się okres obiegu planety wokół gwiazdy).
  - Gdy płaszczyzna orbity jest mocno pochylona, kulka omija tarczę lampki i tranzytu nie widać – dokładnie tak samo w Kosmosie nie każdą egzoplanetę da się wykryć tą metodą.

  **W czym model upraszcza rzeczywistość:**
  - **Skala jest ogromnie zaburzona:** prawdziwe planety są znacznie mniejsze względem gwiazd i położone wielokrotnie dalej, więc spadek jasności w Kosmosie bywa rzędu zaledwie $0{,}01\%\text{–}1\%$ (w sali spadek wynosi często $10\text{–}30\%$).
  - **Światło tła i kształt źródła:** w pokoju dociera rozproszone światło z okien i ścian, a lampka ma oprawkę, podczas gdy gwiazda świeci kulą w ciemnej próżni.
  - **Ruch kulki:** porusza się dzięki naszej ręce i drucikowi, a nie dzięki sile grawitacji gwiazdy.
```

```reveal
title: Zagadka podnośnika hydraulicznego – czy dostajemy energię za darmo?
prompt: 'W modelu podnośnika ze strzykawek mały tłok ma powierzchnię $S_1 = 1\ \text{cm}^2$, a duży tłok ma powierzchnię $S_2 = 4\ \text{cm}^2$. Naciskasz mały tłok siłą $F_1 = 5\ \text{N}$ i wciskasz go na głębokość $h_1 = 4\ \text{cm}$. Pomijając tarcie, jaką maksymalną siłę $F_2$ uzyskasz na dużym tłoku i o ile centymetrów ($h_2$) wysunie się duży tłok?'
hint: 'Ciśnienie w cieczy przenosi się jednakowo: $\frac{F_1}{S_1} = \frac{F_2}{S_2}$. Objętość wypchniętej wody też jest stała: $S_1 \cdot h_1 = S_2 \cdot h_2$.'
intro: 'Dane: $S_1 = 1\ \text{cm}^2$, $S_2 = 4\ \text{cm}^2$, $F_1 = 5\ \text{N}$, $h_1 = 4\ \text{cm}$. Szukane: siła $F_2$ na dużym tłoku i jego przesunięcie $h_2$.'
idea: 'Dwie reguły. Ciśnienie – siła na każdy centymetr kwadratowy – rozchodzi się w zamkniętej cieczy jednakowo. A wody nie da się ścisnąć: ile wypchnie mały tłok, tyle musi się zmieścić pod dużym.'
parts:
  - label: 'Siła na dużym tłoku'
    task: '\frac{F_1}{S_1} = \frac{F_2}{S_2}'
    steps:
      - eq: 'p = \frac{F_1}{S_1} = \frac{5\ \text{N}}{1\ \text{cm}^2} = 5\ \frac{\text{N}}{\text{cm}^2}'
        op: 'To samo ciśnienie działa na duży tłok: $F_2 = p \cdot S_2$'
        why: 'Mały tłok naciska na każdy centymetr kwadratowy wody siłą $5\ \text{N}$, a woda przekazuje ten nacisk dalej – na każdy z $4$ centymetrów kwadratowych dużego tłoka.'
      - eq: 'F_2 = 5\ \frac{\text{N}}{\text{cm}^2} \cdot 4\ \text{cm}^2'
        op: 'Mnożymy; centymetry kwadratowe się skracają'
      - eq: 'F_2 = 20\ \text{N}'
        note: 'Zyskujemy aż **$4$ razy większą siłę**!'
    final: 'F_2 = 20\ \text{N}'
  - label: 'Przesunięcie dużego tłoka'
    task: 'S_1 \cdot h_1 = S_2 \cdot h_2'
    idea: 'Wsuwając się, mały tłok wypycha ze strzykawki „walec” wody: pole tłoka razy głębokość wciśnięcia.'
    steps:
      - eq: 'V = 1\ \text{cm}^2 \cdot 4\ \text{cm} = 4\ \text{cm}^3'
        op: 'Dzielimy tę objętość przez pole dużego tłoka'
        why: 'Woda jest praktycznie nieściśliwa, więc te same $4\ \text{cm}^3$ wpływają do dużej strzykawki. Tam rozkładają się na $4$ razy większe pole, więc tworzą $4$ razy niższy słup.'
      - eq: 'h_2 = \frac{4\ \text{cm}^3}{4\ \text{cm}^2} = 1\ \text{cm}'
    final: 'h_2 = 1\ \text{cm}'
  - label: 'Sprawdzenie: praca na obu tłokach'
    task: 'W = F \cdot h'
    idea: 'Praca to siła razy droga. Drogi zamieniamy na metry ($4\ \text{cm} = 0{,}04\ \text{m}$, $1\ \text{cm} = 0{,}01\ \text{m}$), żeby praca wyszła w dżulach ($\text{J} = \text{N} \cdot \text{m}$).'
    steps:
      - text: 'Praca wykonana na małym tłoku:'
        eq: 'W_1 = 5\ \text{N} \cdot 0{,}04\ \text{m} = 0{,}2\ \text{J}'
        op: 'Teraz praca dużego tłoka'
        why: 'Siła na dużym tłoku jest $4$ razy większa, ale droga $4$ razy krótsza – sprawdzamy, czy iloczyn się zmieni.'
      - eq: 'W_2 = 20\ \text{N} \cdot 0{,}01\ \text{m} = 0{,}2\ \text{J}'
    final: 'W_1 = W_2 = 0{,}2\ \text{J}'
result: 'Na dużym tłoku uzyskamy siłę **$F_2 = 20\ \text{N}$**, a tłok wysunie się na **$h_2 = 1\ \text{cm}$**. Obie prace są równe ($W_1 = W_2 = 0{,}2\ \text{J}$): nie dostajemy energii za darmo – zyskujemy czterokrotnie na sile, ale płacimy za to czterokrotnie krótszą drogą.'
```

```match
title: Rozpoznaj słaby punkt lub uproszczenie modelu
task: Połącz opisane ograniczenie z odpowiednim modelem fizycznym.
pairs:
  - { left: 'Pęcherzyki powietrza w wężyku uginają się jak sprężyna i osłabiają przenoszenie ruchu', right: 'Dźwig hydrauliczny ze strzykawek' }
  - { left: 'Bateria szybko się rozładowuje, a drut nagrzewa się przez niemal bezpośrednie zwarcie', right: 'Silnik homopolarny' }
  - { left: 'Kulka jest nieproporcjonalnie duża względem lampki i krąży zbyt blisko niej', right: 'Model metody tranzytu egzoplanety' }
  - { left: 'Plastikowa linijka lekko się ugina, a tarcie o ołówek zmniejsza czułość równowagi', right: 'Waga szalkowa / dźwignia' }
```

## Sprawdź się

```quiz
title: Modele fizyczne w praktyce
questions:
  - question: 'Dlaczego uproszczenia w modelu fizycznym są zaletą, a nie tylko wadą?'
    options:
      - text: 'Bo usuwają drugorzędne szczegóły i pozwalają wyraźnie zobaczyć główny mechanizm zjawiska.'
        correct: true
      - text: 'Bo dzięki uproszczeniom nie trzeba znać żadnego prawa fizyki.'
        feedback: 'Model służy właśnie do zrozumienia i sprawdzenia praw fizyki, a nie do ich omijania.'
      - text: 'Bo model zawsze musi być idealną, stuprocentową kopią oryginału.'
        feedback: 'Stuprocentowa kopia nie byłaby już modelem – często byłaby zbyt droga, wielka lub nieczytelna.'
    explanation: 'Uproszczenia czynią model zrozumiałym – pod warunkiem, że wyraźnie wiemy, co uproszczono.'

  - question: 'W modelu metody tranzytu wymieniamy małą kulkę na kulkę o dwukrotnie większej średnicy (przy tej samej lampce i prędkości obiegu). Jak zmieni się wykres natężenia światła?'
    options:
      - text: 'Spadek jasności („dołek” na wykresie) będzie znacznie głębszy.'
        correct: true
      - text: 'Jasność podczas przejścia kulki przed lampką wzrośnie.'
        feedback: 'Nieprzezroczysta kulka zasłania więcej światła, więc czujnik odnotuje większy spadek jasności.'
      - text: 'Wykres w ogóle się nie zmieni, bo odległość lampki od telefonu jest taka sama.'
        feedback: 'Większa kulka zasłania większą część tarczy źródła światła.'
    explanation: 'Głębokość spadku na krzywej blasku rośnie wraz z polem przekroju planety zasłaniającej gwiazdę.'

  - question: 'W podnośniku hydraulicznym mały tłok naciskany siłą $5\ \text{N}$ podnosi na dużym tłoku ciężar $20\ \text{N}$. Czy taki model łamie zasadę zachowania energii?'
    options:
      - text: 'Tak – skoro siła jest $4$ razy większa, to maszyna wytwarza energię z niczego.'
        feedback: 'Praca to iloczyn siły i drogi ($W = F \cdot s$). Sprawdź, o ile przesuwa się duży tłok!'
      - text: 'Nie – duży tłok przesuwa się $4$ razy krócej niż mały, więc wykonana praca nie jest większa od włożonej.'
        correct: true
      - text: 'Tak – woda dostarcza własnej energii chemicznej do podniesienia ciężaru.'
        feedback: 'Woda jedynie przenosi ciśnienie i nie ulega tu żadnej reakcji chemicznej.'
    explanation: 'Maszyny proste i układy hydrauliczne zwielokrotniają siłę kosztem drogi; w rzeczywistości z powodu tarcia praca użyteczna jest nawet nieco mniejsza od włożonej.'

  - question: 'Dlaczego z wężyka w modelu dźwigu hydraulicznego trzeba starannie usunąć pęcherzyki powietrza?'
    options:
      - text: 'Bo powietrze jest łatwo ściśliwe, więc zamiast od razu ruszać drugi tłok, będzie się ściskać wewnątrz wężyka.'
        correct: true
      - text: 'Bo powietrze zamraża wodę w strzykawce.'
        feedback: 'Powietrze nie obniża temperatury wody – problemem jest jego duża ściśliwość.'
      - text: 'Bo powietrze przewodzi prąd elektryczny w strzykawce.'
        feedback: 'W modelu hydraulicznym nie płynie prąd; chodzi o mechanikę płynów.'
    explanation: 'Ciecze są praktycznie nieściśliwe, dlatego niemal bez opóźnienia przenoszą ruch i ciśnienie z jednej strzykawki do drugiej.'

  - question: 'Czego absolutnie NIE powinno zabraknąć podczas prezentacji własnego modelu fizycznego przed klasą?'
    options:
      - text: 'Rzetelnego omówienia, co model dobrze odwzorowuje, a gdzie odbiega od rzeczywistości.'
        correct: true
      - text: 'Ukrycia przed klasą wszystkich usterek i poprawek z etapu budowania.'
        feedback: 'Opowiedzenie o napotkanych problemach i sposobie ich rozwiązania to bardzo cenna część pracy konstruktorskiej.'
      - text: 'Przekonywania widzów, że model działa dokładnie z taką samą skalą i sprawnością jak prawdziwe urządzenie.'
        feedback: 'Świadomość ograniczeń modelu świadczy o dojrzałym myśleniu naukowym.'
    explanation: 'Każdy naukowiec i inżynier zna granice stosowalności swojego modelu.'
```

## Podsumowanie

- **Model fizyczny** jest celowo uproszczoną wersją urządzenia lub zjawiska, która odsłania jego najważniejszy mechanizm działania.
- Proste materiały z recyklingu wystarczają, by zbudować podnośnik hydrauliczny, silnik homopolarny, model metody tranzytu egzoplanety czy wagę dźwigniową.
- Budowanie modelu to proces testowania i poprawiania prototypu (usuwanie tarcia, odpowietrzanie wężyków, wyważanie).
- Podczas pracy z magnesami neodymowymi, bateriami i ostrymi narzędziami zawsze przestrzegaj zasad bezpieczeństwa.
- Dojrzała prezentacja modelu odpowiada wprost na dwa pytania: **co model dobrze oddaje** i **w czym upraszcza rzeczywistość**.
