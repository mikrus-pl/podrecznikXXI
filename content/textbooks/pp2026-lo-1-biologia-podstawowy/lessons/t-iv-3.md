---
title: "Łuk odruchowy i odruchy w codziennych czynnościach"
requirements: ["V.7.3", "V.7.4"]
minutes: 45
status: szkic
goals:
  - 'prześledzisz drogę impulsu nerwowego przez pięć kolejnych elementów łuku odruchowego,'
  - 'wyjaśnisz, dlaczego odruch obronny zachodzi szybciej niż świadome odczucie bólu i jaką rolę pełni rdzeń kręgowy,'
  - 'odróżnisz odruchy bezwarunkowe od warunkowych oraz wyjaśnisz znaczenie wzmocnienia i wygasania,'
  - 'zaobserwujesz i przeanalizujesz działanie prostych odruchów w codziennych sytuacjach.'
keywords: [łuk odruchowy, odruch, receptor, neuron czuciowy, ośrodek nerwowy, rdzeń kręgowy, neuron pośredniczący, neuron ruchowy, efektor, odruch bezwarunkowy, odruch warunkowy, wygasanie odruchu]
---

## Dlaczego ręka ucieka, zanim pomyślisz „parzy!”?

Dotykasz przypadkiem rozgrzanego uchwytu patelni. Twoja dłoń odskakuje błyskawicznie w bok – i dopiero ułamek sekundy później w głowie pojawia się wyraźne, kłujące uczucie bólu oraz myśl: „Ale gorące!”.

Zastanów się przez chwilę nad tą kolejnością zdarzeń. Gdyby każdy ruch wymagał najpierw wysłania meldunku aż do kory mózgowej, spokojnej oceny zagrożenia i podjęcia świadomej decyzji o skurczu mięśni ramienia, skóra zdążyłaby się głęboko poparzyć. Układ nerwowy ma jednak wbudowany **szybki skrót ratunkowy**, który działa automatycznie i bez pytania świadomości o zgodę. Taką błyskawiczną, automatyczną reakcję organizmu na bodziec nazywamy **odruchem**.

## Pięć przystanków impulsu – budowa łuku odruchowego

W poprzedniej lekcji było widać, jak impuls nerwowy przeskakuje z neuronu na neuron przez synapsę za pomocą neuroprzekaźników. W przypadku odruchu ten sygnał nie rozchodzi się przypadkowo, lecz pokonuje dokładnie wyznaczoną trasę nazywaną **łukiem odruchowym**.

```callout
kind: definicja
title: 'Odruch i łuk odruchowy'
text: '**Odruch** to automatyczna (mimowolna) reakcja organizmu na konkretny bodziec ze środowiska zewnętrznego lub z wnętrza ciała. **Łuk odruchowy** to anatomiczna droga, którą pokonuje impuls nerwowy od momentu odebrania bodźca aż do wykonania reakcji. Składa się z pięciu stałych elementów.'
```

```scene
model: biologia/luk-odruchowy
title: Pięć przystanków impulsu
caption: 'Schemat nie zachowuje proporcji – rdzeń kręgowy narysowano w przekroju i w powiększeniu. Bursztynowa kropka to impuls nerwowy. Czas biegnie 25 razy wolniej niż naprawdę.'
height: 460
start: steps
params: { czas: 0, przerwijCzuciowy: false, przerwijRuchowy: false }
controls:
  - { id: czas, label: Czas od dotknięcia, type: slider, min: 0, max: 60, step: 1, value: 0, unit: ms }
steps:
  - title: Dotyk gorącego garnka
    text: 'Dłoń leży na brzegu gorącego garnka. W skórze dłoni czeka **receptor** – czujnik bólu i temperatury. Stoper stoi na zerze.'
    focus: receptor
    state: { czas: 0 }
  - title: 1. Receptor zamienia ciepło na impuls
    text: 'Receptor odbiera bodziec i wytwarza **impuls nerwowy** (bursztynowa kropka). Od tej chwili liczymy czas.'
    focus: receptor
    state: { czas: 2 }
  - title: 2. Neuron czuciowy niesie impuls do rdzenia
    text: 'Impuls biegnie długim włóknem **neuronu czuciowego** (aferentnego) – z dłoni przez przedramię i ramię aż do rdzenia kręgowego. To ok. 15 ms.'
    focus: neuron-czuciowy
    state: { czas: 9 }
  - title: 3. Ośrodek w rdzeniu kręgowym
    text: 'W istocie szarej rdzenia impuls przechodzi na **neuron pośredniczący**. To on przekazuje sygnał dalej – i jednocześnie wysyła jego kopię w górę, do mózgu.'
    focus: neuron-posredniczacy
    state: { czas: 18 }
  - title: 4. Neuron ruchowy wraca do ręki
    text: '**Neuron ruchowy** (eferentny) wyprowadza polecenie z rdzenia z powrotem do kończyny.'
    focus: neuron-ruchowy
    state: { czas: 29 }
  - title: 5. Efektor – mięsień zgina łokieć
    text: '**Mięsień dwugłowy ramienia** kurczy się i odciąga dłoń od garnka. Od dotknięcia minęło ok. 40 ms. Przesuń suwak czasu w przód i w tył, żeby obejrzeć całą trasę jeszcze raz.'
    focus: efektor
    state: { czas: 60 }
parts:
  - id: receptor
    name: Receptor
    text: 'Zakończenia nerwowe w skórze dłoni, wrażliwe na ból i wysoką temperaturę. Zamieniają energię bodźca na impuls nerwowy.'
  - id: neuron-czuciowy
    name: Neuron czuciowy (aferentny)
    text: 'Przewodzi impuls **do** ośrodka – z receptora w dłoni do rdzenia kręgowego. Zgrubienie przy rdzeniu to skupisko ciał tych neuronów.'
  - id: rdzen
    name: Rdzeń kręgowy – ośrodek odruchu
    text: 'Tu, w istocie szarej, zamyka się łuk odruchu cofnięcia ręki. Mózg nie musi niczego decydować.'
  - id: neuron-posredniczacy
    name: Neuron pośredniczący
    text: 'Łączy neuron czuciowy z ruchowym. Wysyła też kopię sygnału w górę rdzenia, do mózgu.'
  - id: neuron-ruchowy
    name: Neuron ruchowy (eferentny)
    text: 'Przewodzi polecenie **z** ośrodka do efektora – z rdzenia kręgowego do mięśnia ramienia.'
  - id: efektor
    name: Efektor – mięsień dwugłowy ramienia
    text: 'Narząd wykonawczy. Kurczy się, zgina rękę w łokciu i odciąga dłoń od gorącego garnka.'
  - id: garnek
    name: Bodziec – gorący garnek
    text: 'Wysoka temperatura to bodziec, na który odpowiada cały łuk odruchowy.'
```

Prześledź tę pięcioetapową trasę dokładnie w chwili, gdy palce dotykają gorącego garnka:

```steps
title: 'Droga impulsu w pięcioelementowym łuku odruchowym'
steps:
  - icon: 🌡️
    title: '1. Receptor (czujnik bodźca)'
    text: 'W skórze dłoni znajdują się **receptory** (w tym przypadku receptory bólu i temperatury). Odbierają bodziec termiczny i zamieniają jego energię na impuls nerwowy.'
  - icon: 📡
    title: '2. Neuron czuciowy (aferentny / dośrodkowy)'
    text: 'Impuls biegnie długim włóknem **neuronu czuciowego** ze skóry ręki w stronę ośrodkowego układu nerwowego – prosto do rdzenia kręgowego.'
  - icon: ⚡
    title: '3. Ośrodek nerwowy (rdzeń kręgowy lub mózgowie)'
    text: 'W istocie szarej rdzenia kręgowego sygnał trafia do **ośrodka nerwowego**. W większości odruchów (w tym przy cofnięciu ręki) impuls przechodzi tu przez **neuron pośredniczący (interneuron)**, który natychmiast przekazuje go dalej – a jednocześnie wysyła boczną kopię sygnału w górę, w stronę mózgu.'
  - icon: 🔌
    title: '4. Neuron ruchowy (eferentny / odśrodkowy)'
    text: 'Z rdzenia kręgowego wypływa polecenie wzdłuż **neuronu ruchowego**, który kieruje impuls z powrotem w stronę kończyny.'
  - icon: 💪
    title: '5. Efektor (narząd wykonawczy)'
    text: 'Impuls dociera do **efektora** – w tym przykładzie do mięśni zginających ramię (np. mięśnia dwugłowego). Mięśnie gwałtownie się kurczą i odciągają dłoń od gorącego metalu. W innych odruchach efektorem może być **gruczoł** (np. ślinianka wydzielająca ślinę).'
done: 'Pięć przystanków – i reakcja gotowa!'
```

```callout
kind: wskazowka
title: 'Prosty sposób, jak nie mylić neuronów aferentnych i eferentnych'
text: 'Zapamiętaj pierwsze litery: neuron **A**ferentny (**A**dresat to ośrodek, czyli dośrodkowy) dostarcza informacje z receptorów **do** rdzenia lub mózgu. Neuron **E**ferentny (**E**xit z ośrodka, prosto do **E**fektora, czyli odśrodkowy) wyprowadza rozkaz **z** ośrodka do mięśnia albo gruczołu.'
```

Warto znać jeszcze jeden drobny, ale ważny szczegół: w najprostszym odruchu – **odruchu kolanowym** (lekkie uderzenie młoteczkiem poniżej rzepki powoduje wyprost podudzia) – neuron czuciowy łączy się w rdzeniu kręgowym **bezpośrednio** z neuronem ruchowym, bez neuronu pośredniczącego. Taki łuk nazywa się **dwuneuronowym** (jednosynaptycznym). W bardziej złożonych odruchach (jak cofnięcie ręki od gorącego garnka) między neuronem czuciowym a ruchowym pracują jeden lub więcej **neuronów pośredniczących** – to łuk **wieloneuronowy**.

## Rdzeń kręgowy jako skrót ratunkowy: skąd się bierze opóźniony ból?

```scene
model: biologia/luk-odruchowy
title: Wyścig dwóch impulsów
caption: 'Naciśnij „Dotknij garnka” i patrz na stoper. Czasy w modelu – 40 ms i 250 ms – leżą w przedziałach podanych w lekcji (30–50 ms i 200–300 ms); u różnych osób trochę się różnią. Ruch 25 razy wolniejszy niż naprawdę, proporcje umowne.'
height: 480
start: steps
params: { czas: 0, przerwijCzuciowy: false, przerwijRuchowy: false, odtwarzaj: false }
controls:
  - { id: czas, label: Czas od dotknięcia, type: slider, min: 0, max: 300, step: 1, value: 0, unit: ms }
  - { id: przerwijCzuciowy, label: Przerwij neuron czuciowy, type: toggle, value: false }
  - { id: przerwijRuchowy, label: Przerwij neuron ruchowy, type: toggle, value: false }
steps:
  - title: Dwie drogi naraz
    text: 'Naciśnij w scenie **„Dotknij garnka”**. Z neuronu pośredniczącego wyruszają dwa impulsy: jeden do mięśnia ramienia, drugi w górę rdzenia – do mózgu. Kto będzie pierwszy?'
    state: { czas: 0, przerwijCzuciowy: false, przerwijRuchowy: false }
  - title: 40 ms – ręka już ucieka
    text: 'Pętla **dłoń → rdzeń kręgowy → mięsień** jest krótka. Po ok. 40 ms dłoń odrywa się od garnka. Impuls do mózgu dopiero zaczął wędrówkę w górę rdzenia.'
    state: { czas: 40, przerwijCzuciowy: false, przerwijRuchowy: false }
  - title: Przystanek we wzgórzu
    text: 'Kopia sygnału dociera do **wzgórza** w mózgu i jest tam przełączana na kolejne neurony. Dłoń jest już daleko od garnka, a Ty wciąż nic nie czujesz.'
    focus: droga-do-mozgu
    state: { czas: 130, przerwijCzuciowy: false, przerwijRuchowy: false }
  - title: 250 ms – „Parzy!”
    text: 'Dopiero gdy impuls zostanie przetworzony w **korze czuciowej**, pojawia się świadome odczucie bólu – po ok. 250 ms, ponad sześć razy później niż ruch ręki.'
    state: { czas: 250, przerwijCzuciowy: false, przerwijRuchowy: false }
  - title: Przerwany neuron czuciowy
    text: 'Impuls z receptora zatrzymuje się w miejscu przerwania. Do rdzenia nic nie dociera, więc **nie ma ani odruchu, ani bólu** – dłoń parzy się, a osoba tego nie czuje.'
    state: { czas: 300, przerwijCzuciowy: true, przerwijRuchowy: false }
  - title: Przerwany neuron ruchowy
    text: 'Najpierw przewidź: co się stanie? Potem naciśnij „Dotknij garnka”. Rdzeń i mózg dostają sygnał, więc ból **jest** odczuwany po 250 ms, ale polecenie nie dociera do mięśnia – dłoń zostaje na garnku.'
    state: { czas: 0, przerwijCzuciowy: false, przerwijRuchowy: true }
parts:
  - id: stoper
    name: Stoper
    text: 'Liczy milisekundy od dotknięcia garnka i zapisuje dwa zdarzenia: cofnięcie dłoni i świadome odczucie bólu.'
  - id: rdzen
    name: Rdzeń kręgowy – skrót ratunkowy
    text: 'Łuk odruchowy zamyka się tutaj. Rdzeń uruchamia mięsień, zanim mózg w ogóle dowie się o bodźcu.'
  - id: droga-do-mozgu
    name: Droga w górę rdzenia
    text: 'Kopia sygnału wędruje w górę rdzenia do wzgórza i kory. Droga jest dłuższa i ma więcej przełączeń między neuronami, więc trwa dłużej.'
  - id: kora
    name: Kora czuciowa mózgu
    text: 'Tu powstaje świadome odczucie bólu i myśl „parzy!”. Dzieje się to ok. 200–300 ms po dotknięciu.'
  - id: neuron-czuciowy
    name: Neuron czuciowy
    text: 'Jedyna droga sygnału z dłoni. Gdy jest przerwany, nie działa ani odruch, ani czucie bólu.'
  - id: neuron-ruchowy
    name: Neuron ruchowy
    text: 'Jedyna droga polecenia do mięśnia. Gdy jest przerwany, ból jest odczuwany, ale ręka się nie cofa.'
  - id: efektor
    name: Mięsień dwugłowy ramienia
    text: 'Efektor odruchu. Jego skurcz zgina łokieć i odciąga dłoń.'
```

Dlaczego zatem czujesz ból chwilę **po** tym, jak dłoń już odskoczyła? Wszystko zależy od długości trasy i liczby synaps:

- **Tor odruchowy (rdzeniowy):** dłoń → rdzeń kręgowy → mięśnie ramienia. Cała pętla zamyka się w około **30–50 milisekund** (mniej niż jedna dwudziesta sekundy!).
- **Tor świadomy (do kory mózgowej):** w tym samym momencie, gdy rdzeń kręgowy uruchamia mięśnie ramienia, neuron pośredniczący wysyła **równoległą kopię sygnału** w górę rdzenia kręgowego aż do wzgórza i kory czuciowej mózgu. Ta droga jest dłuższa i wymaga przetworzenia w wielu skupiskach neuronów, więc świadome odczucie „parzy!” pojawia się dopiero po ok. **200–300 milisekundach**.

Nie wszystkie odruchy zamykają się jednak w rdzeniu kręgowym. Część odruchów ma swój ośrodek w **pniu mózgu** – należą do nich między innymi mruganie powiekami, zwężanie źrenicy na jasnym świetle, kaszel, kichanie oraz odruch połykania. One również działają błyskawicznie i automatycznie, bez udziału naszej woli.

## Odruchy bezwarunkowe a warunkowe: pakiet startowy kontra trening

Spójrz na dwie codzienne reakcje:
1. Kiedy wiatr dmuchnie ziarnkiem piasku w stronę oka, powieki zamykają się same. Robi to nawet kilkutygodniowe niemowlę.
2. Kiedy podczas jazdy rowerem widzisz przed skrzyżowaniem czerwone światło, dłoń odruchowo zaciska klamkę hamulca. Niemowlę albo osoba, która nigdy nie znała przepisów ruchu drogowego, na kolor czerwony w ten sposób nie zareaguje.

Pierwsza reakcja to **odruch bezwarunkowy**, druga – **odruch warunkowy**. Zestawmy ich najważniejsze cechy:

| cecha | odruch bezwarunkowy | odruch warunkowy |
|---|---|---|
| **pochodzenie** | wrodzony (zapisany w planie rozwoju układu nerwowego) | nabyty w ciągu życia (wyuczony przez powtarzanie i kojarzenie) |
| **czy występuje u wszystkich ludzi?** | tak, jest cechą gatunkową | nie, jest indywidualny – zależy od doświadczeń danej osoby |
| **ośrodek nerwowy** | rdzeń kręgowy lub pień mózgu | wymaga udziału **kory mózgowej** |
| **trwałość** | trwały przez całe życie (nie wygasa) | nietrwały – wymaga **wzmocnienia**, a bez powtarzania może **wygasać** |
| **znaczenie biologiczne** | błyskawiczna ochrona organizmu i podtrzymanie podstawowych funkcji życiowych | elastyczne dopasowanie zachowania do zmieniającego się środowiska i uczenie się nawyków |
| **przykłady** | cofnięcie ręki od gorącego przedmiotu, odruch kolanowy, zwężanie źrenicy, mruganie, kaszel, kichanie, wydzielanie śliny po włożeniu cytryny do ust | hamowanie na czerwonym świetle, łapanie lecącej piłki, ślinienie się na sam zapach lub widok pizzy, chwytanie telefonu na dźwięk powiadomienia, pisanie na klawiaturze bez patrzenia |

Jak powstaje odruch warunkowy? Najprościej pokazać to na przykładzie ślinienia się. Włożenie jedzenia do ust wywołuje wrodzony, **bezwarunkowy** odruch wydzielania śliny. Jeśli jednak wielokrotnie przed zjedzeniem gorącej pizzy czujesz jej charakterystyczny zapach (początkowo bodziec obojętny dla ślinianek), w korze mózgowej utrwalają się połączenia synaptyczne między obszarami rozpoznającymi zapach a ośrodkiem pokarmowym – dokładnie dzięki **plastyczności synaptycznej**, znanej z poprzedniej lekcji! Po pewnym czasie sam zapach albo nawet zdjęcie ulubionego dania wystarcza, by ślinianki zaczęły pracować.

Co się dzieje, gdy bodziec warunkowy przestaje mieć związek z nagrodą lub zdarzeniem (brak **wzmocnienia**)? Jeśli przez wiele tygodni będziesz słyszeć dźwięk starego dzwonka szkolnego w miejscu, gdzie nikt już nie ogłasza przerwy, odruch automatycznego pakowania plecaka stopniowo słabnie aż do zaniku. To **wygasanie odruchu warunkowego** – dzięki niemu mózg nie trzyma nieaktualnych nawyków przez całe życie.

```callout
kind: ciekawostka
title: 'Dlaczego odruch kolanowy interesuje lekarza neurologa?'
text: 'Kiedy lekarz stuka gumowym młoteczkiem pod kolanem, nie sprawdza „refleksu sportowego”. Testuje, czy cały pięcioelementowy łuk odruchowy – receptory rozciągania w mięśniu czworogłowym uda, nerwy obwodowe oraz konkretny odcinek rdzenia kręgowego – jest nieuszkodzony i prawidłowo przewodzi impulsy.'
```

## Zaobserwuj własne odruchy i przeanalizuj przypadki

```reveal
title: 'Bezpieczna obserwacja do domu lub szkoły: Odruch źreniczny na światło'
prompt: '**Instrukcja:** Stań przed lustrem w lekko przyciemnionym pomieszczeniu (nie używaj mocnych latarek ani laserów!). Przyjrzyj się wielkości swoich źrenic, a następnie zasłoń dłońmi oczy na 15 sekund (nie uciskając powiek) i gwałtownie odsłoń je przy zapalonym świetle pokojowym. Zrób też drugi test: zasłoń tylko **jedno** oko, odsłoń je i obserwuj, co dzieje się ze źrenicą w **drugim** oku. Zastanów się: (1) jaki to rodzaj odruchu, (2) co jest w nim receptorem, a co efektorem, (3) jaką pełni funkcję?'
hint: 'Pamiętaj, że za zmianę średnicy źrenicy odpowiadają drobne mięśnie gładkie w tęczówce, a światło rejestruje siatkówka oka.'
answer: 'Po odsłonięciu oczu źrenice gwałtownie się **zwężają** (a w ciemności rozszerzają). Co ciekawe, przy oświetleniu jednego oka zwężają się **obie** źrenice jednocześnie (tzw. reakcja konsensualna). Jest to **odruch bezwarunkowy** z ośrodkiem w pniu mózgu. **Receptor:** fotoreceptory siatkówki oka. **Efektor:** mięśnie gładkie tęczówki. **Rola:** regulacja ilości światła wpadającego do oka – ochrona wrażliwej siatkówki przed uszkodzeniem w ostrym świetle oraz poprawa ostrości widzenia.'
```

```order
title: 'Nadepnięcie na klocek – ścieżka impulsu'
task: 'Ułóż w prawidłowej kolejności etapy odruchu cofnięcia stopy po nadepnięciu bosą nogą na ostry klocek.'
items:
  - 'Receptory bólu i nacisku w skórze stopy rejestrują bodziec i wytwarzają impuls nerwowy.'
  - 'Neuron czuciowy (aferentny) przewodzi impuls w górę nogi do rdzenia kręgowego.'
  - 'Neuron pośredniczący w rdzeniu kręgowym przekazuje sygnał do neuronu ruchowego (i wysyła kopię do mózgu).'
  - 'Neuron ruchowy (eferentny) przewodzi polecenie z rdzenia kręgowego do mięśni nogi.'
  - 'Efektor (mięśnie zginacze nogi) kurczy się i błyskawicznie unosi stopę nad podłogę.'
```

```match
title: 'Rozpoznaj rodzaj odruchu w codziennych czynnościach'
pairs:
  - { left: 'gwałtowne mrugnięcie, gdy tuż przed okiem przemknie owad', right: 'odruch bezwarunkowy (obronny)' }
  - { left: 'naciśnięcie hamulca w rowerze na widok czerwonego światła', right: 'odruch warunkowy (wyuczony)' }
  - { left: 'kaszel po przypadkowym zachłyśnięciu się okruszkiem', right: 'odruch bezwarunkowy (oczyszczanie dróg oddechowych)' }
  - { left: 'wydzielanie śliny na dźwięk otwieranej paczki ulubionych przekąsek', right: 'odruch warunkowy (skojarzenie bodźców)' }
```

```flashcards
title: 'Kluczowe pojęcia lekcji'
cards:
  - { front: 'Wymień 5 elementów łuku odruchowego w kolejności przepływu impulsu.', back: '1. Receptor → 2. Neuron czuciowy (aferentny) → 3. Ośrodek nerwowy (często z neuronem pośredniczącym) → 4. Neuron ruchowy (eferentny) → 5. Efektor (mięsień lub gruczoł).' }
  - { front: 'Czym różni się receptor od efektora?', back: 'Receptor to struktura odbierająca bodziec i zamieniająca go w impuls nerwowy, natomiast efektor (mięsień lub gruczoł) to narząd wykonujący końcową reakcję organizmu.' }
  - { front: 'Dlaczego niektóre odruchy znikają, jeśli przestajemy je ćwiczyć?', back: 'Dotyczy to odruchów warunkowych: bez regularnego wzmocnienia połączenia synaptyczne w korze mózgowej słabną i zachodzi wygasanie odruchu.' }
  - { front: 'Gdzie leży ośrodek odruchu cofnięcia ręki, a gdzie ośrodek zwężania źrenicy?', back: 'Ośrodek odruchu cofnięcia ręki (i kolanowego) mieści się w rdzeniu kręgowym, natomiast ośrodek zwężania źrenicy, mrugania czy kaszlu – w pniu mózgu.' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: łuk odruchowy i odruchy'
questions:
  - question: 'Wyobraź sobie, że w wyniku urazu u pewnej osoby został przerwany wyłącznie neuron ruchowy (eferentny) unerwiający mięśnie prawej dłoni, a neuron czuciowy i rdzeń kręgowy działają prawidłowo. Co się stanie, gdy ta osoba dotknie tą dłonią gorącego przedmiotu?'
    options:
      - text: 'Poczuje ból i gorąco, ale nie cofnie dłoni odruchowo.'
        correct: true
      - text: 'Cofnie dłoń odruchowo, ale w ogóle nie poczuje bólu.'
        feedback: 'Aby mięsień wykonał skurcz, impuls musi dotrzeć neuronem ruchowym do efektora. Tutaj droga czuciowa do mózgu działa, więc ból będzie odczuwany, ale brak rozkazu do mięśnia uniemożliwi ruch.'
      - text: 'Ani nie poczuje bólu, ani nie cofnie dłoni.'
        feedback: 'Taki skutek wystąpiłby przy uszkodzeniu receptora lub neuronu czuciowego (aferentnego), kiedy sygnał w ogóle nie dociera do rdzenia i mózgu.'
  - question: 'Która sekwencja poprawnie przedstawia kierunek przepływu impulsu nerwowego w łuku odruchowym?'
    options:
      - text: 'receptor → neuron czuciowy → ośrodek nerwowy → neuron ruchowy → efektor'
        correct: true
      - text: 'efektor → neuron ruchowy → ośrodek nerwowy → neuron czuciowy → receptor'
        feedback: 'To dokładnie odwrócona kolejność! Sygnał zawsze zaczyna się w receptorze odbierającym bodziec, a kończy w efektorze wykonującym reakcję.'
      - text: 'receptor → neuron ruchowy → kora mózgowa → neuron czuciowy → efektor'
        feedback: 'Od receptora biegnie neuron czuciowy (aferentny), a do efektora prowadzi neuron ruchowy (eferentny). Ponadto proste odruchy bezwarunkowe zamykają się w rdzeniu kręgowym lub pniu mózgu.'
  - question: 'Dlaczego po przypadkowym ukłuciu palca igłą ręka odskakuje ułamek sekundy wcześniej, niż pojawia się świadome uczucie bólu?'
    options:
      - text: 'Pętla odruchu zamyka się szybko w rdzeniu kręgowym, podczas gdy równoległa kopia sygnału musi przebyć dłuższą drogę do kory mózgowej, gdzie powstaje świadome wrażenie bólu.'
        correct: true
      - text: 'Mięśnie ręki same wykrywają igłę bez udziału układu nerwowego.'
        feedback: 'Mięsień jest efektorem – do skurczu w tym odruchu potrzebuje impulsu z rdzenia kręgowego.'
      - text: 'Impuls bólowy porusza się dopiero wtedy, gdy mięśnie zakończą ruch.'
        feedback: 'Oba sygnały rozchodzą się równolegle z rdzenia kręgowego, ale droga do kory mózgowej i jej przetworzenie trwają po prostu dłużej.'
  - question: 'Który z poniższych przykładów jest odruchem warunkowym?'
    options:
      - text: 'Automatyczne sięganie ręką do kieszeni na dźwięk powiadomienia ze smartfona.'
        correct: true
      - text: 'Zwężanie źrenicy oka po wyjściu z ciemnego pokoju na pełne słońce.'
        feedback: 'Odruch źreniczny na światło jest wrodzony (bezwarunkowy) – działa od urodzenia u każdego zdrowego człowieka.'
      - text: 'Kichnięcie po dostaniu się pieprzu do jamy nosowej.'
        feedback: 'Kichanie to wrodzony odruch bezwarunkowy, który chroni drogi oddechowe przed ciałami obcymi.'
  - question: 'Co może pełnić funkcję efektora w łuku odruchowym?'
    options:
      - text: 'Mięsień (szkieletowy lub gładki) albo gruczoł (np. ślinianka).'
        correct: true
      - text: 'Wyłącznie mięsień szkieletowy kończyny.'
        feedback: 'Efektorem bywają także mięśnie gładkie (np. tęczówki oka) oraz gruczoły, takie jak ślinianki czy gruczoły łzowe.'
      - text: 'Wyłącznie komórki skóry odbierające temperaturę i dotyk.'
        feedback: 'Komórki odbierające bodźce to receptory, czyli początek, a nie koniec łuku odruchowego.'
```

## Podsumowanie

- **Odruch** to automatyczna reakcja na bodziec, a **łuk odruchowy** to droga impulsu złożona z pięciu elementów: **receptor → neuron czuciowy (aferentny) → ośrodek nerwowy → neuron ruchowy (eferentny) → efektor**.
- W odruchach obronnych (np. cofnięcie dłoni od gorącego przedmiotu) **rdzeń kręgowy** działa jak szybki skrót ratunkowy, podczas gdy równoległa kopia sygnału biegnie do mózgu – dlatego reakcja mięśni wyprzedza świadome uczucie bólu.
- **Odruchy bezwarunkowe** są wrodzone, trwałe i chronią podstawowe funkcje organizmu (np. odruch kolanowy, mruganie, zwężanie źrenicy, kaszel).
- **Odruchy warunkowe** powstają w wyniku uczenia się z udziałem kory mózgowej (np. hamowanie na czerwonym świetle, łapanie piłki, ślinienie na zapach potrawy), wymagają **wzmocnienia** i bez powtarzania mogą **wygasać**.
- Efektorem w łuku odruchowym może być nie tylko **mięsień**, ale również **gruczoł**.
