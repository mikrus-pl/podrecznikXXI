---
title: "Prąd elektryczny jako źródło pola magnetycznego i reguła prawej dłoni"
requirements: ["VIII.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz znaczenie doświadczenia Oersteda i związek między poruszającymi się ładunkami a polem magnetycznym,
  - opiszesz kształt linii pola magnetycznego wokół przewodnika prostoliniowego, pętli oraz zwojnicy (solenoidu),
  - wyznaczysz zwrot linii pola magnetycznego i bieguny zwojnicy za pomocą reguły prawej dłoni,
  - wytłumaczysz, jak działa elektromagnes, dlaczego stosuje się w nim rdzeń z miękkiego żelaza oraz jak zwiększyć jego siłę.
keywords: [doświadczenie Oersteda, elektromagnes, zwojnica, solenoid, reguła prawej dłoni, umowny kierunek prądu, rdzeń z miękkiego żelaza, pole magnetyczne przewodnika]
---

## Kopenhaga, kwiecień 1820 roku: wieczór, który połączył dwa światy

Wyobraź sobie salę wykładową uniwersytetu w Kopenhadze ponad dwieście lat temu. Duński fizyk **Hans Christian Oersted** prowadzi pokaz z obwodem elektrycznym podłączonym do baterii. Przypadkiem tuż obok miedzianego przewodu leży na biurku zwykły kompas. Nikt w sali nie spodziewa się niczego niezwykłego – od stuleci wszyscy uczeni są przekonani, że **elektryczność** (bursztyn, iskry, baterie) i **magnetyzm** (magnesy, kompasy) to dwa zupełnie odrębne, niezwiązane ze sobą zjawiska.

Oersted zamyka wyłącznik – przez drut zaczyna płynąć prąd elektryczny. I w tej samej sekundzie igła kompasu gwałtownie drga i ustawia się **prostopadle** do miedzianego przewodu! Oersted wyłącza prąd – igła wraca na północ. Zamienia bieguny baterii na odwrotne – igła odchyla się dokładnie w przeciwną stronę!

To była jedna z największych sensacji w historii nauki. Oersted udowodnił, że zwykły, niemagnetyczny drut miedziany zachowuje się jak magnes, gdy tylko płynie przez niego prąd!

## Głębokie „dlaczego?”: skąd prąd bierze pole magnetyczne?

Odkrycie Oersteda odsłoniło jedno z fundamentalnych praw przyrody:

- **Spoczywający ładunek elektryczny** wytwarza wokół siebie wyłącznie **pole elektrostatyczne** $\vec{E}$.
- **Poruszający się ładunek elektryczny** (a więc każdy prąd elektryczny!) wytwarza wokół siebie **pole magnetyczne** $\vec{B}$!

Elektryczność i magnetyzm nie są dwiema osobnymi siłami – to dwie twarze jednego, wspólnego zjawiska zwanego **elektromagnetyzmem** (ang. *electromagnetism*). W tej chwili łączy się też w jedną całość wiedza z poprzedniej lekcji: dlaczego magnes sztabkowy w ogóle jest magnesem? Bo wewnątrz jego atomów elektrony również są ładunkami w ruchu (mają ruch orbitalny i kwantowy spin). **Każde pole magnetyczne we Wszechświecie pochodzi od poruszających się ładunków elektrycznych i spinu cząstek!**

Zanim nauczysz się wyznaczać zwrot tego pola, przypomnij sobie jedną absolutnie kluczową umowę z fizyki prądu stałego:

```callout
kind: uwaga
title: 'Umowny kierunek prądu vs ruch elektronów – nie daj się złapać!'
text: 'W przewodach metalowych fizycznie płyną ujemne elektrony (od bieguna $-$ do bieguna $+$ baterii). Historycznie jednak, zanim odkryto elektrony, ustalono **umowny kierunek prądu** (ang. *conventional current*): **od bieguna dodatniego ($+$) do bieguna ujemnego ($-$)**. Wszystkie podręcznikowe reguły dłoni dla natężenia prądu $I$ odnoszą się ZAWSZE do **umownego kierunku prądu ($+ \to -$)**!'
```

Sprawdźmy polsko-angielski słowniczek symboli i pojęć tej lekcji:

| pojęcie po polsku | po angielsku (źródło symbolu) | symbol | jednostka SI |
|---|---|---|---|
| natężenie prądu elektrycznego | *electric current* (symbol $I$ od fr. *intensité*) | $I$ | amper ($\text{A}$) |
| indukcja magnetyczna | *magnetic field / flux density* | $\vec{B}$ | tesla ($\text{T}$) |
| odległość od przewodu | *distance / radius* | $r$ | metr ($\text{m}$) |
| zwojnica (solenoid) | *solenoid / coil* | – | liczba zwojów $N$ |
| elektromagnes | *electromagnet* | – | – |
| rdzeń z miękkiego żelaza | *soft iron core* | – | – |
| reguła prawej dłoni | *right-hand grip rule* | – | – |

## Pole wokół prostoliniowego przewodnika i reguła prawej dłoni nr 1

Powtórz najpierw doświadczenie Oersteda w scenie. Jego przewód leżał poziomo nad kompasem; tutaj stoi pionowo, żeby było widać pole dookoła całego drutu.

```scene
model: fizyka/prad-i-kompasy
title: 'Doświadczenie Oersteda: pole wokół prostego przewodu'
caption: 'Pionowy miedziany przewód przechodzi przez szklaną płytkę z kompasami. Włącz prąd, zmieniaj natężenie i kierunek. Strzałka przy przewodzie pokazuje umowny kierunek prądu; „północ” jest w głębi sceny. Model 3D – możesz go obrócić i spojrzeć z góry.'
height: 500
controls:
  - { id: prad, label: Prąd płynie, type: toggle, value: false }
  - { id: natezenie, label: Natężenie prądu I, type: slider, min: 0, max: 10, step: 0.5, value: 6, unit: A }
  - id: kierunek
    label: Umowny kierunek prądu
    type: choice
    value: gora
    options:
      - { value: gora, label: w górę }
      - { value: dol, label: w dół }
  - { id: linie, label: Linie pola, type: toggle, value: false }
steps:
  - title: Obwód otwarty
    text: 'Prąd nie płynie. Miedź nie jest ferromagnetykiem, więc sam drut nic nie robi z igłami: wszystkie fioletowe końce (bieguny N igieł) wskazują północ, bo ustawia je pole magnetyczne Ziemi.'
    state: { prad: false, natezenie: 8, kierunek: gora, linie: false }
  - title: Zamykamy obwód
    text: 'W przewodzie płynie prąd $I = 8\text{ A}$, umownie w górę. Igły natychmiast się obracają, choć nic ich nie dotknęło, a drut dalej jest zwykłą miedzią. Źródłem nowego pola magnetycznego są **ładunki w ruchu**.'
    state: { prad: true, natezenie: 8, kierunek: gora, linie: false }
  - title: Współśrodkowe okręgi
    text: 'Fioletowe linie to linie pola $\vec{B}$ przewodu: okręgi w płaszczyźnie prostopadłej do drutu, ze środkiem na jego osi. Nie ma tu bieguna N ani S – linie po prostu zamykają się wokół prądu. Igły ustawiają się stycznie do okręgów.'
    state: { prad: true, natezenie: 8, kierunek: gora, linie: true }
  - title: Reguła prawej dłoni nr 1
    text: 'Obejmij w wyobraźni przewód **prawą** dłonią, kciuk w górę – zgodnie z umownym kierunkiem prądu. Zgięte palce pokazują zwrot linii pola. Obróć model i spójrz na płytkę z góry: czy fioletowe końce igieł okrążają przewód tak, jak Twoje palce?'
    state: { prad: true, natezenie: 8, kierunek: gora, linie: true }
  - title: 'Mniejszy prąd, większa odległość'
    text: 'Zmniejszamy natężenie do $2\text{ A}$ – cztery razy, więc i pole przewodu jest cztery razy słabsze ($B \propto \frac{I}{r}$). Staje się porównywalne z polem Ziemi i igły tylko częściowo odchylają się od północy. Najmniej odchylają się kompasy z zewnętrznego pierścienia: dalej od osi przewodu $B$ jest mniejsze.'
    state: { prad: true, natezenie: 2, kierunek: gora, linie: true }
  - title: Zamiana biegunów baterii
    text: 'Prąd płynie teraz w dół. Wszystkie igły obróciły się na drugą stronę – tak jak u Oersteda po zamianie biegunów baterii. Sprawdź regułą prawej dłoni: skieruj kciuk w dół i porównaj zwrot palców z igłami.'
    state: { prad: true, natezenie: 8, kierunek: dol, linie: true }
  - title: Co naprawdę płynie w drucie?
    text: 'Niebieskie kulki to elektrony. Suną **przeciwnie** do strzałki prądu, bo umowny kierunek prądu ustalono od $+$ do $-$, zanim odkryto elektrony. Reguła prawej dłoni dotyczy zawsze kierunku umownego – kciuk ustawiaj według strzałki, nie według elektronów.'
    focus: elektrony
    distance: 4.8
    state: { prad: true, natezenie: 8, kierunek: dol, linie: false }
parts:
  - id: przewod
    name: Przewód z prądem
    text: 'Prosty miedziany drut. Gdy płynie w nim prąd, wytwarza wokół siebie pole magnetyczne; po wyłączeniu prądu pole przewodu znika.'
  - id: elektrony
    name: Elektrony
    text: 'Ładunki ujemne poruszające się w metalu – przeciwnie do umownego kierunku prądu. Ich rozmiar i prędkość są w modelu umowne.'
  - id: kompasy
    name: Kompasy
    text: 'Igły ustawiają się wzdłuż sumy dwóch pól: przewodu i Ziemi. Fioletowy koniec to biegun N igły – wskazuje zwrot pola.'
  - id: linie
    name: 'Linie pola B'
    text: 'Współśrodkowe okręgi wokół przewodu, bez początku i końca. Bliżej przewodu pole jest silniejsze, dlatego linie są tam jaśniejsze.'
  - id: plytka
    name: Szklana płytka
    text: 'Podtrzymuje kompasy w płaszczyźnie prostopadłej do przewodu. Szkło nie zmienia pola magnetycznego.'
```

Przepuść silny prąd przez prosty, pionowy drut przebijający poziomą tekturkę posypaną opiłkami żelaza. Zobaczysz idealnie **współśrodkowe okręgi** (ang. *concentric circles*) otaczające drut w płaszczyźnie do niego prostopadłej! Nie ma tu żadnego bieguna N ani S – linie pola magnetycznego, tak jak zawsze, są krzywymi zamkniętymi.

Im bliżej przewodu, tym okręgi leżą gęściej (pole jest silniejsze). Wartość indukcji magnetycznej $B$ rośnie proporcjonalnie do natężenia prądu $I$ i maleje odwrotnie proporcjonalnie do odległości $r$ od osi przewodu:

$$
B \propto \frac{I}{r}
$$

Podwojenie natężenia prądu podwaja pole $B$; odsunięcie się od przewodu dwa razy dalej zmniejsza pole dwukrotnie.

### Jak rysować wektory wychodzące z kartki i wchodzące w kartkę?

Pole wokół drutu jest trójwymiarowe, a ekran i zeszyt są płaskie. Fizycy wymyślili genialny, obrazowy symbol strzały wystrzelonej z łuku:

- $\odot$ (**kropka w kółku**) – widzisz ostry **grot** strzały lecącej prosto **ku Tobie** (przed płaszczyznę rysunku).
- $\otimes$ (**krzyżyk w kółku**) – widzisz tylne **lotki** strzały uciekającej **od Ciebie** (w głąb płaszczyzny rysunku).

Teraz wyznacz zwrot okrężnych linii pola za pomocą **reguły prawej dłoni nr 1**:

```callout
kind: definicja
title: 'Reguła prawej dłoni nr 1 – dla przewodnika prostoliniowego (Right-hand grip rule)'
text: 'Obejmij w wyobraźni przewód **PRAWĄ** dłonią tak, aby wyprostowany **kciuk** wskazywał **umowny kierunek prądu $I$ (od $+$ do $-$)**. Wówczas zgięte cztery **palce** wskazują zwrot okrężnych linii pola magnetycznego $\vec{B}$ wokół przewodu!'
```

Sprawdź to na trzech poniższych schematach – koniecznie wykonaj ruch swoją **prawą** dłonią (nie lewą!):

```text
1) Prąd I wychodzi ku Tobie (o)     2) Prąd I wchodzi w ekran (x)     3) Prąd I płynie w GÓRĘ
   Kciuk do twarzy -> palce            Kciuk w ekran -> palce            Kciuk w górę:
   kręcą w LEWO (przeciwnie do         kręcą w PRAWO (zgodnie ze           po lewej: B do Ciebie
   wskazówek zegara):                  wskazówkami zegara):                po prawej: B w ekran
             <---                                --->                            ^ I
          .--------.                          .--------.                         |
         |    _     |                        |    _     |                (o)     |     (x)
         v   (o)    ^                        ^   (x)    v                 B      |      B
         |    I     |                        |    I     |                (o)     |     (x)
          '--------'                          '--------'                         |
             --->                                <---
```

Właśnie dlatego w doświadczeniu Oersteda, gdy poziomy przewód biegł z południa na północ i prąd płynął na północ, to **pod** przewodem (gdzie leżał kompas) palce prawej dłoni wskazywały zachód – i dokładnie na zachód odchylił się północny koniec igły!

## Od pojedynczej pętli do zwojnicy (solenoidu) i elektromagnesu

Pole wokół jednego prostego drutu jest stosunkowo słabe. Co zrobić, żeby skupić je w jednym miejscu i wielokrotnie wzmocnić? Przejdź krok po kroku od prostego drutu aż do potężnego elektromagnesu przemysłowego!

```steps
title: 'Jak z kawałka drutu zbudować potężny elektromagnes?'
steps:
  - title: '1. Zginamy drut w pojedynczą pętlę (current loop)'
    text: 'Zastosuj regułę prawej dłoni nr 1 w kilku punktach okrągłej pętli z prądem. Zauważysz magiczny efekt: **wewnątrz pętli** linie pola ze wszystkich stron zaginają się w **tę samą stronę** i wzajemnie się dodają! Jedna strona pętli działa jak biegun N, a druga jak biegun S.'
  - title: '2. Nawijamy wiele zwojów obok siebie – powstaje zwojnica (solenoid)'
    text: 'Gdy zwiniesz długi drut w ciasną sprężynę z kilkudziesięciu lub kilkuset zwojów, pola sąsiednich pętli nakładają się na siebie. **Wewnątrz zwojnicy** powstaje silne, niemal idealnie **jednorodne** pole magnetyczne (równoległe linie biegnące wzdłuż osi!). **Na zewnątrz** pole zwojnicy wygląda dokładnie tak samo jak pole magnesu sztabkowego!'
  - title: '3. Wyznaczamy bieguny zwojnicy – reguła prawej dłoni nr 2'
    text: 'Obejmij zwojnicę **PRAWĄ** dłonią tak, aby **cztery zgięte palce** wskazywały umowny kierunek prądu $I$ płynącego w zwojach (np. w górę na przedniej ściance). Wtedy wyprostowany **kciuk** wskazuje **biegun północny (N)** zwojnicy (stronę, z której wychodzą linie pola $\vec{B}$)!'
  - title: '4. Wsuwamy rdzeń z miękkiego żelaza – narodziny elektromagnesu'
    text: 'Wsuń do wnętrza zwojnicy sztabkę z **miękkiego żelaza**. Pole magnetyczne zwojnicy natychmiast porządkuje miliony **domen magnetycznych** w żelazie! Do pola samej cewki dodaje się potężne pole namagnesowanego żelaza – łączna indukcja $B$ rośnie **setki, a nawet tysiące razy**! To urządzenie to **elektromagnes** (ang. *electromagnet*).'
done: 'Masz magnes, który potrafi podnieść cały samochód i wyłącza się jednym kliknięciem przełącznika!'
```

Zobacz układ linii pola zwojnicy, w której na **przedniej** ściance (tej bliżej Ciebie) prąd płynie **w górę** (`^`). Obejmij taką zwojnicę prawą dłonią: zgięte palce idą z przodu w górę, więc kciuk wskazuje w **lewo** – tam powstaje biegun **N**!

```text
                  .------------->-------------.
                .'                             '.
               /    /^\   /^\   /^\   /^\   /^\  \
   Biegun N  <--   <-|--<-|--<-|--<-|--<-|--<-|  <--  Biegun S
   (wyjście)   \     |I|   |I|   |I|   |I|   |I| /     (wejście)
                '.   | |   | |   | |   | |   | .'
                  '------------->-------------'
          Na przednich zwojach prąd płynie w GÓRĘ (^):
          4 palce prawej dłoni w górę z przodu -> kciuk w LEWO = N!
```

## Głębokie „dlaczego?”: czemu rdzeń musi być z MIĘKKIEGO żelaza, a nie ze stali hartowanej?

Wyobraź sobie ogromny dźwig elektromagnetyczny na złomowisku, który podnosi dwutonowy wrak samochodu, przenosi go nad prasę i... chce go puścić.

- Gdy włączysz prąd, elektromagnes ma przyciągnąć samochód z ogromną siłą. W rdzeniu z **miękkiego żelaza** domeny magnetyczne niezwykle łatwo i szybko ustawiają się wzdłuż pola cewki, potężnie je wzmacniając.
- Gdy wyłączysz prąd ($I = 0$), samochód ma natychmiast spaść! W **miękkim żelazie** domeny magnetyczne bez trudu wracają do chaotycznego ustawienia niemal natychmiast po zaniku prądu – elektromagnes się rozmagnesowuje i puszcza ładunek.
- **Co by się stało, gdyby inżynier włożył do środka rdzeń z twardej stali hartowanej?** Stal hartowana jest materiałem magnetycznie twardym – po wyłączeniu prądu jej domeny pozostałyby „zablokowane” w uporządkowanym położeniu! Rdzeń zamieniłby się w zwykły magnes trwały i wrak samochodu zostałby przyklejony do dźwigu na stałe!

```callout
kind: zapamietaj
title: 'Trzy sposoby na wzmocnienie elektromagnesu'
text: |
  Siłę (indukcję magnetyczną $B$) elektromagnesu możesz zwiększyć na trzy sposoby:
  1. **Zwiększając natężenie prądu $I$** płynącego przez uzwojenie (np. podłączając źródło o większym napięciu).
  2. **Zwiększając gęstość nawinięcia zwojów** (więcej zwojów $N$ na tej samej długości zwojnicy).
  3. **Wkładając do środka rdzeń ferromagnetyczny** z miękkiego żelaza (lub specjalnej blachy krzemowej).
```

Gdzie na co dzień pracują elektromagnesy? Wszędzie wokół Ciebie! Działają w elektrycznych dzwonkach i zamkach domofonów, w przekaźnikach i bezpiecznikach nadprądowych w domowej rozdzielnicy, w głośnikach, w hamulcach pociągów, w szybkich pociągach lewitacji magnetycznej (Maglev) oraz jako potężne elektromagnesy nadprzewodzące w szpitalnych skanerach MRI i w Wielkim Zderzaczu Hadronów (LHC) pod Genewą!

## Przykłady zastosowania reguły prawej dłoni krok po kroku

### Przykład 1. W którą stronę odchyli się igła kompasu pod kablem?

Nad poziomo leżącym kompasem przebiega prosty, poziomy przewód dokładnie z południa (S) na północ (N). Włączono prąd stały, który płynie w przewodzie na **południe** (z N do S). W którą stronę (na wschód czy na zachód) odchyli się biegun północny (N) igły kompasu?

**Rozwiązanie:**
1. Stosujemy **regułę prawej dłoni nr 1** dla przewodu prostoliniowego.
2. Wyprostowany kciuk **prawej** dłoni kierujemy w stronę umownego prądu $I$, czyli na **południe** (ku sobie, jeśli patrzysz na północ).
3. Sprawdzamy, dokąd zawijają się cztery zgięte palce **pod** przewodem (tam leży kompas!). Nad przewodem palce idą na zachód, a **pod przewodem wskazują wschód**!
4. Ponieważ biegun N igły kompasu ustawia się zgodnie z kierunkiem pola $\vec{B}$, igła odchyli się na **wschód**.

### Przykład 2. Odwrócona zagadka: znany kierunek pola, szukany zwrot prądu

Patrzysz z góry na pionowy przewód przebijający blat stołu. Kompas położony **na wschód (po prawej)** od przewodu wskazuje swoim biegunem N kierunek na **północ (w górę kartki)**. Czy prąd w przewodzie płynie pionowo **w górę** ($\odot$, ku Tobie), czy pionowo **w dół** ($\otimes$, w głąb stołu)?

**Rozwiązanie:**
1. Skoro po prawej stronie przewodu linie okrężne biegną w górę kartki, to cały okrąg wokół przewodu kręci się **przeciwnie do ruchu wskazówek zegara** (w lewo u góry, w dół po lewej, w prawo u dołu, w górę po prawej).
2. Zginamy cztery palce **prawej** dłoni przeciwnie do ruchu wskazówek zegara (patrząc na kartkę z góry).
3. Dokąd patrzy wyprostowany kciuk? Prosto **w Twoją stronę (w górę, $\odot$)**!
4. Wniosek: umowny prąd $I$ płynie w przewodzie pionowo **w górę** (ku Tobie, $\odot$).

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Bieguny zwojnicy podłączonej do baterii'
prompt: 'Zwojnica leży poziomo na stole. Po jej lewej stronie znajduje się koniec A, a po prawej koniec B. Kiedy podłączono baterię, na **przedniej** ściance zwojów (tej zwróconej ku Tobie) umowny prąd $I$ płynie pionowo **w dół**. Gdzie powstał biegun północny (N), a gdzie południowy (S) zwojnicy? Co się stanie, jeśli odwrócisz baterię?'
hint: 'Użyj reguły prawej dłoni nr 2: zagnij cztery palce prawej dłoni tak, by po stronie bliższej Tobie schodziły pionowo w dół. Sprawdź, na który koniec pokazuje kciuk!'
answer: 'Gdy cztery palce prawej dłoni schodzą z przodu w dół (a z tyłu idą w górę), kciuk wskazuje w **prawo**, czyli w stronę końca B. Zatem **koniec B to biegun północny (N)**, a **koniec A to biegun południowy (S)**. Po odwróceniu baterii prąd popłynie z przodu w górę i bieguny zamienią się miejscami (A stanie się N, a B stanie się S).'
```

```reveal
title: 'Zadanie 2: Zwojnica i przyciąganie magnesu trwałego'
prompt: 'Obok zwojnicy z Zadania 1 (biegun N po prawej stronie na końcu B) wisi na nitce magnes sztabkowy, zwrócony do końca B swoim biegunem N. Co się wydarzy w momencie włączenia prądu? Jak można sprawić, by magnes został przyciągnięty zamiast odepchnięty?'
hint: 'Sprawdź, jakie bieguny stoją naprzeciw siebie oraz co zmienia biegunowość elektromagnesu.'
answer: 'Naprzeciw siebie znajdują się dwa bieguny północne (N elektromagnesu i N magnesu), więc w momencie włączenia prądu **magnes zostanie odepchnięty** od zwojnicy! Aby zamiast tego go przyciągnąć, wystarczy **zamienić miejscami podłączenie biegunów baterii** (odwrócić kierunek prądu $I$) – wówczas na końcu B powstanie biegun S, który przyciągnie biegun N wiszącego magnesu.'
```

## Dopasuj elementy i reguły

```match
title: 'Połącz sytuację z prawidłowym opisem'
pairs:
  - { left: 'Symbol $\odot$ na schemacie fizycznym', right: 'wektor skierowany przed kartkę (prosto ku obserwatorowi – grot strzały)' }
  - { left: 'Symbol $\otimes$ na schemacie fizycznym', right: 'wektor skierowany w głąb kartki (od obserwatora – lotki strzały)' }
  - { left: 'Kciuk w regule prawej dłoni nr 1 (drut prosty)', right: 'wskazuje umowny kierunek prądu $I$ (od $+$ do $-$)' }
  - { left: 'Kciuk w regule prawej dłoni nr 2 (zwojnica)', right: 'wskazuje biegun północny (N) zwojnicy i kierunek $\vec{B}$ w jej wnętrzu' }
  - { left: 'Rdzeń z miękkiego żelaza w elektromagnesie', right: 'wzmacnia pole setki razy i szybko się rozmagnesowuje po wyłączeniu prądu' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: pole magnetyczne prądu i reguła prawej dłoni'
questions:
  - question: 'Co było najważniejszym odkryciem doświadczenia Hansa Christiana Oersteda z 1820 roku?'
    options:
      - text: 'Przepływający prąd elektryczny (poruszające się ładunki) wytwarza wokół przewodnika pole magnetyczne zdolne odchylić igłę kompasu.'
        correct: true
      - text: 'Każdy drut miedziany jest naturalnym ferromagnetykiem, nawet gdy nie płynie w nim prąd.'
        feedback: 'Miedź jest diamagnetykiem i bez prądu nie odchyla igły kompasu – pole pochodzi wyłącznie od płynącego prądu.'
      - text: 'Spoczywający ładunek elektryczny przyciąga igłę magnetyczną z dużą siłą.'
        feedback: 'Spoczywający ładunek wytwarza tylko pole elektrostatyczne – dopiero ruch ładunków rodzi pole magnetyczne.'
  - question: 'Przez prosty przewód prostopadły do ekranu płynie umowny prąd $I$ skierowany **w głąb ekranu** ($\otimes$). Jak biegną linie pola magnetycznego wokół tego przewodu?'
    options:
      - text: 'Są współśrodkowymi okręgami skierowanymi zgodnie z ruchem wskazówek zegara.'
        correct: true
      - text: 'Są współśrodkowymi okręgami skierowanymi przeciwnie do ruchu wskazówek zegara.'
        feedback: 'Sprawdź prawą (nie lewą!) dłonią: skieruj kciuk w głąb ekranu, a zobaczysz, że zgięte palce zawijają się zgodnie ze wskazówkami zegara.'
      - text: 'Rozchodzą się promieniście od przewodu na wszystkie strony jak promienie Słońca.'
        feedback: 'Promieniście rozchodzą się linie pola elektrostatycznego wokół ładunku punktowego, a nie linie pola magnetycznego wokół prądu.'
  - question: 'Dlaczego w elektromagnesach (np. w dźwigach na złomowisku) jako rdzenia używa się miękkiego żelaza, a nie hartowanej stali?'
    options:
      - text: 'Miękkie żelazo silnie wzmacnia pole podczas przepływu prądu, ale po jego wyłączeniu szybko traci namagnesowanie, dzięki czemu można uwolnić podnoszony przedmiot.'
        correct: true
      - text: 'Hartowana stal w ogóle nie jest ferromagnetykiem i nie wzmacnia pola magnetycznego.'
        feedback: 'Stal jest ferromagnetykiem i świetnie wzmacnia pole, ale po wyłączeniu prądu pozostałaby namagnesowana na stałe!'
      - text: 'Miękkie żelazo przewodzi prąd słabiej niż stal, więc nie nagrzewa się w zwojnicy.'
        feedback: 'Prąd płynie w izolowanym drucie uzwojenia, a nie przez rdzeń – decydują właściwości magnetyczne (łatwość rozmagnesowania domen).'
  - question: 'Które zmiany spowodują **wzrost** wartości pola magnetycznego wewnątrz elektromagnesu?'
    multiple: true
    options:
      - { text: 'Zwiększenie natężenia prądu $I$ płynącego w uzwojeniu', correct: true }
      - { text: 'Zwiększenie liczby zwojów na tej samej długości zwojnicy', correct: true }
      - { text: 'Wprowadzenie do środka rdzenia z miękkiego żelaza', correct: true }
      - { text: 'Zamiana biegunów baterii podłączonej do uzwojenia' }
    explanation: 'Zamiana biegunów baterii jedynie odwraca zwrot linii pola (zamienia bieguny N i S miejscami), nie zwiększając samej wartości indukcji $B$.'
```

## Podsumowanie

- **Doświadczenie Oersteda (1820)** dowiodło, że **każdy prąd elektryczny (poruszający się ładunek) wytwarza pole magnetyczne**, łącząc elektryczność i magnetyzm w jedną dziedzinę – elektromagnetyzm.
- Wokół **przewodnika prostoliniowego** linie pola $\vec{B}$ są współśrodkowymi okręgami, a ich zwrot wyznacza **reguła prawej dłoni nr 1** (kciuk wzdłuż umownego prądu $I$ od $+$ do $-$, zgięte palce pokazują $\vec{B}$).
- Wewnątrz **zwojnicy (solenoidu)** pola pojedynczych zwojów sumują się w silne pole jednorodne, a na zewnątrz przypominają pole magnesu sztabkowego; biegun **N** wyznacza kciuk w **regule prawej dłoni nr 2** (palce wzdłuż prądu w zwojach).
- Wstawienie **rdzenia z miękkiego żelaza** tworzy **elektromagnes**: uporządkowanie domen żelaza wzmacnia pole setki razy, a po wyłączeniu prądu rdzeń błyskawicznie się rozmagnesowuje.
