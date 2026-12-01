---
title: "Hormony – chemiczni posłańcy"
requirements: ["III.10.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym są gruczoły dokrewne i hormony oraz na czym polega współpraca układu hormonalnego z układem krwionośnym,'
  - 'porównasz sposób działania sygnałów nerwowych i hormonalnych,'
  - 'wskażesz miejsce wydzielania i funkcje tyroksyny, insuliny, glukagonu oraz adrenaliny,'
  - 'wyjaśnisz, dlaczego przysadkę mózgową nazywamy „dyrygentem” układu hormonalnego.'
keywords: [układ hormonalny, gruczoły dokrewne, hormon, receptor, przysadka mózgowa, tarczyca, tyroksyna, trzustka, insulina, glukagon, nadnercza, adrenalina]
---

## Dwa systemy wiadomości w Twoim ciele

Wyobraź sobie dwie zupełnie różne chwile. Pierwsza: niechcący dotykasz gorącego garnka i ręka odskakuje w ułamku sekundy, zanim jeszcze w pełni zrozumiesz, co się stało. Druga: idziesz wieczorem ulicą i nagle zza ogrodzenia wyskakuje z głośnym szczekaniem wielki pies. Serce zaczyna bić jak młot, oddech przyspiesza, mięśnie są napięte – i chociaż po chwili widzisz, że brama jest zamknięta, serce wali jeszcze przez kilka minut!

Dlaczego jedna reakcja trwa ułamek sekundy, a druga utrzymuje się znacznie dłużej i obejmuje naraz serce, płuca, mięśnie i wątrobę? Bo organizm korzysta z **dwóch systemów sterowania**. Błyskawiczne impulsy po „kablach” przesyła układ nerwowy. Natomiast wiadomości długodystansowe, rozsyłane po całym ciele przez krew, należą do **układu hormonalnego (dokrewnego)**.

## Jak działają gruczoły dokrewne i hormony?

Zanim przeczytasz, jak to działa, wypuść hormon do krwi i zobacz, dokąd płynie.

```scene
model: biologia/gruczoly-dokrewne
title: Hormon płynie z krwią – klucz i zamek
caption: 'Schemat ciała bez skali (widok z przodu). Znaczek w kolorze hormonu to jego cząsteczka, a przerywany obrys przy narządzie – receptor. Przycisk „Wydziel hormon” odtwarza przebieg i go zatrzymuje; pod schematem możesz wybrać inny hormon.'
height: 480
params: { hormon: adrenalina, widok: hormon, od: 0, do: 1 }
controls:
  - id: hormon
    label: Hormon
    type: choice
    value: adrenalina
    options: [{ value: adrenalina, label: adrenalina }, { value: tyroksyna, label: tyroksyna }, { value: insulina, label: insulina }, { value: glukagon, label: glukagon }, { value: przysadka, label: hormony przysadki }]
steps:
  - title: Gruczoły dokrewne
    text: 'Te cztery gruczoły nie mają przewodów wyprowadzających. Swoje substancje – **hormony** – wydzielają prosto do krwi.'
    state: { widok: gruczoly, hormon: adrenalina, od: 0, do: 0 }
  - title: Hormon trafia do krwi
    text: 'Weźmy **adrenalinę**. Mózg wysyła nerwem błyskawiczny sygnał (żółta kropka) do **nadnerczy**, a one wypuszczają adrenalinę prosto do naczynia krwionośnego.'
    state: { widok: hormon, hormon: adrenalina, od: 0, do: 0.35 }
  - title: Krew rozwozi hormon wszędzie
    text: 'Krew niesie adrenalinę przez serce do **wszystkich** narządów: do mózgu, płuc, jelita, mięśni, a nawet do kości. Trwa to dłużej niż impuls nerwowy.'
    state: { widok: hormon, hormon: adrenalina, od: 0.35, do: 0.7 }
  - title: Klucz i zamek
    text: 'Hormon „zatrzaskuje się” tylko tam, gdzie czeka pasujący **receptor** – zamek o tym samym kształcie. Komórki z innym receptorem nie reagują, a hormon płynie obok nich dalej.'
    focus: receptor
    state: { widok: hormon, hormon: adrenalina, od: 0.7, do: 1 }
  - title: Tyroksyna – prawie wszędzie
    text: '**Tarczyca** wydziela **tyroksynę**. Receptory dla niej mają prawie wszystkie komórki ciała, więc tyroksyna ustala tempo przemiany materii w całym organizmie.'
    state: { widok: hormon, hormon: tyroksyna, od: 0, do: 1 }
  - title: Insulina i glukagon z trzustki
    text: '**Trzustka** wydziela **insulinę** – działa ona na mięśnie, tkankę tłuszczową i wątrobę. Twoja kolej: przełącz na **glukagon** i sprawdź, który narząd ma dla niego receptor.'
    state: { widok: hormon, hormon: insulina, od: 0, do: 1 }
  - title: Przysadka – dyrygent
    text: 'Hormony **przysadki** płyną m.in. do innych gruczołów – tarczycy i nadnerczy – i pobudzają je do pracy. Hormon wzrostu działa na kości i mięśnie.'
    state: { widok: hormon, hormon: przysadka, od: 0, do: 1 }
parts:
  - id: przysadka
    name: Przysadka mózgowa
    text: 'Gruczoł wielkości ziarnka grochu u podstawy mózgu. „Dyrygent”: wydziela hormon wzrostu i hormony sterujące innymi gruczołami.'
  - id: tarczyca
    name: Tarczyca
    text: 'Gruczoł na szyi w kształcie motyla. Wydziela **tyroksynę**, która reguluje tempo przemiany materii.'
  - id: trzustka
    name: Trzustka
    text: 'Leży w jamie brzusznej, za żołądkiem. Jej wyspy wydzielają do krwi **insulinę** i **glukagon**.'
  - id: nadnercza
    name: Nadnercza
    text: 'Dwa małe gruczoły jak „czapeczki” na nerkach. W nagłym stresie wydzielają **adrenalinę**.'
  - id: krew
    name: Naczynia krwionośne
    text: 'Poczta układu hormonalnego: krew rozwozi hormony po całym ciele – do każdego narządu.'
  - id: receptor
    name: Receptor – zamek
    text: 'Białko komórki docelowej dopasowane do jednego hormonu jak zamek do klucza. Bez pasującego receptora komórka nie reaguje.'
  - id: lista
    name: Komórki docelowe
    text: 'Narządy, które mają receptor dla wybranego hormonu, i ich reakcja.'
```

Znasz już gruczoły, które mają własne rurki wyprowadzające – np. gruczoły potowe wylewają pot na powierzchnię skóry, a ślinianki kierują ślinę do jamy ustnej. **Gruczoły dokrewne** (wydzielania wewnętrznego) działają inaczej: **nie mają przewodów wyprowadzających**. Zamiast tego wpuszczają swoje substancje – **hormony** – bezpośrednio do otaczających je naczyń krwionośnych!

```callout
kind: definicja
title: Hormon i gruczoł dokrewny
text: '**Hormon** to związek chemiczny wytwarzany przez **gruczoł dokrewny** i wydzielany wprost do krwi. Krążąca krew rozwozi hormon po całym organizmie, gdzie reguluje on pracę wybranych narządów i komórek.'
```

Tu pojawia się świetne pytanie: skoro krew rozwozi hormon od czubka głowy aż po palce stóp, dlaczego np. hormon pobudzający serce nie zmusza do pracy żołądka albo skóry?

Odpowiedzią jest **zasada klucza i zamka**. Komórki, które mają zareagować na dany hormon (tzw. komórki docelowe), mają dopasowane do niego białkowe „zamki” – **receptory**. Hormon krąży we krwi jak klucz: mija miliardy komórek, ale otwiera reakcję tylko w tych, których zamek idealnie do niego pasuje!

Widzisz więc wyraźnie, że układ hormonalny i **układ krwionośny** są ze sobą nierozerwalnie złączone. Gruczoły dokrewne piszą chemiczne listy, a układ krwionośny pełni rolę niezawodnej poczty, która dostarcza je do wszystkich odbiorców w ciele. Gdyby zatrzymało się krążenie, hormony nie dotarłyby do narządów docelowych i homeostaza natychmiast by się załamała.

| Cecha | Układ nerwowy | Układ hormonalny (dokrewny) |
|---|---|---|
| **rodzaj sygnału** | impuls nerwowy (elektryczno-chemiczny) | **hormon** (cząsteczka chemiczna) |
| **droga przekazu** | wzdłuż komórek nerwowych (nerwów) | przez **krew** w naczyniach krwionośnych |
| **szybkość reakcji** | błyskawiczna (ułamki sekundy) | wolniejsza (od kilku sekund do godzin i dni) |
| **czas trwania efektu** | krótki (kończy się niemal od razu po ustaniu impulsu) | dłuższy (trwa, dopóki hormon krąży we krwi) |
| **zasięg działania** | bardzo precyzyjny (np. konkretny mięsień) | szeroki – działa naraz na wiele narządów mających odpowiednie receptory |

## Dyrygent orkiestry i najważniejsze gruczoły

W ludzkim ciele pracuje cały zespół gruczołów dokrewnych. Na ich czele stoi malutki gruczoł wielkości ziarnka grochu, ukryty u podstawy mózgu – **przysadka mózgowa**. Nazywamy ją „dyrygentem” układu hormonalnego, ponieważ oprócz własnych hormonów (takich jak **hormon wzrostu**) wydziela hormony sterujące pracą innych gruczołów, m.in. tarczycy, nadnerczy oraz narządów rozrodczych (jajników i jąder). Przysadka ściśle współpracuje z mózgiem (podwzgórzem), łącząc układ nerwowy i hormonalny w jeden zgrany zespół.

Przyjrzyjmy się bliżej czterem hormonom, bez których codzienna równowaga organizmu byłaby niemożliwa.

| Hormon | Gruczoł dokrewny (miejsce wydzielania) | Położenie gruczołu | Najważniejsze funkcje hormonu |
|---|---|---|---|
| **tyroksyna** | **tarczyca** | z przodu szyi, poniżej krtani (ma kształt motyla) | reguluje tempo przemiany materii (metabolizmu) i uwalniania energii; niezbędna do prawidłowego wzrostu i rozwoju (szczególnie mózgu) |
| **insulina** | **trzustka** | w jamie brzusznej, za żołądkiem | **obniża** stężenie glukozy we krwi – ułatwia jej wnikanie do komórek i magazynowanie w wątrobie i mięśniach |
| **glukagon** | **trzustka** | w jamie brzusznej, za żołądkiem | **podwyższa** stężenie glukozy we krwi – daje wątrobie sygnał do uwolnienia zapasów glukozy do krwi |
| **adrenalina** | **nadnercza** (dwa gruczoły) | leżą jak małe „czapeczki” na górnych biegunach nerek | uruchamia reakcję **„walcz lub uciekaj”** w nagłym stresie i wysiłku – przyspiesza bicie serca i oddech, podnosi poziom glukozy dla mięśni |

```callout
kind: ciekawostka
title: 'Trzustka – gruczoł z dwoma etatami!'
text: 'Trzustka jest wyjątkowym gruczołem mieszanym. Większość jej komórek wytwarza sok trzustkowy z enzymami trawiennymi i wysyła go przewodem do jelita cienkiego (praca dla układu pokarmowego). Ale rozsiane w niej małe skupiska komórek – wyspy trzustkowe – działają jak gruczoł dokrewny i wydzielają prosto do krwi **insulinę** i **glukagon**!'
```

## Adrenalina w akcji – tryb „walcz lub uciekaj”

Wracamy do spotkania ze szczekającym psem albo nagłego startu w wyścigu na WF-ie. Mózg rozpoznaje zagrożenie lub wyzwanie i w ułamku sekundy wysyła nerwami sygnał do **nadnerczy**. Nadnercza wyrzucają do krwi **adrenalinę**, a krew w kilka sekund przestawia cały organizm w tryb maksymalnej gotowości!

```steps
title: Jak adrenalina przygotowuje ciało do wysiłku lub ucieczki?
steps:
  - icon: ❤️
    title: 'Serce bije szybciej i mocniej'
    text: 'Krew krąży w wyższym tempie i pod wyższym ciśnieniem, błyskawicznie dowożąc tlen oraz glukozę do pracujących mięśni.'
  - icon: 🫁
    title: 'Oddech staje się szybszy i głębszy'
    text: 'Drogi oddechowe lekko się rozszerzają, więc do płuc i krwi trafia więcej tlenu potrzebnego do uwalniania energii.'
  - icon: ⚡
    title: 'Zastrzyk paliwa z wątroby'
    text: 'Wątroba uwalnia do krwi zapasową glukozę, aby mięśnie nóg i rąk miały natychmiastowe paliwo do biegu.'
  - icon: 👁️
    title: 'Wyostrzona uwaga i oszczędzanie na trawieniu'
    text: 'Rozszerzają się źrenice (łatwiej wypatrzyć przeszkody), a dopływ krwi do żołądka i jelit chwilowo maleje – w chwili ucieczki trawienie kanapki może poczekać!'
done: Rozumiem działanie adrenaliny!
```

## Kiedy hormonu jest za mało albo za dużo?

Hormony działają w mikroskopijnych ilościach, dlatego nawet niewielkie zaburzenie ich poziomu mocno wpływa na całe ciało. Świetnym przykładem jest **tyroksyna** z tarczycy, do której wytwarzania organizm potrzebuje pierwiastka o nazwie **jod** (dlatego sól kuchenna w Polsce jest jodowana, a cennym źródłem jodu są ryby morskie).

Tarczycą steruje przysadka, a przysadką – podwzgórze w mózgu. Zobacz, co się dzieje, gdy tarczyca pracuje za słabo albo za mocno.

```scene
model: biologia/sprzezenie-zwrotne
title: Tarczyca pod kontrolą przysadki
caption: 'Schemat osi podwzgórze – przysadka – tarczyca. Kropki płynące strzałkami to hormony: im gęściej, tym więcej. TRH to hormon podwzgórza, TSH – hormon przysadki pobudzający tarczycę. Poziomy są umowne.'
height: 480
params: { os: tarczyca, bodziec: false }
controls:
  - { id: sprawnosc, label: Praca tarczycy, type: slider, min: 30, max: 150, step: 10, value: 100, unit: "%" }
  - { id: hamowanie, label: Tyroksyna hamuje przysadkę, type: toggle, value: true }
steps:
  - title: Kto steruje tarczycą?
    text: '**Podwzgórze** (część mózgu) wysyła hormon TRH do **przysadki**, przysadka – hormon TSH do **tarczycy**, a tarczyca wydziela do krwi **tyroksynę**.'
    state: { sprawnosc: 100, hamowanie: true }
  - title: Tyroksyna sama się pilnuje
    text: 'Tyroksyna z krwi **hamuje** podwzgórze i przysadkę (różowe linie). Gdy jest jej dużo, przysadka zwalnia; gdy mało – przyspiesza. To **sprzężenie zwrotne ujemne**.'
    focus: hamowanie
    state: { sprawnosc: 100, hamowanie: true }
  - title: Za mało tyroksyny – niedoczynność
    text: 'Tarczyca pracuje słabo (np. przy braku **jodu**). Przysadka wysyła coraz więcej TSH, a tyroksyny i tak jest **za mało** – przemiana materii zwalnia: senność, marznięcie.'
    state: { sprawnosc: 40, hamowanie: true }
  - title: Bez hamowania – za dużo
    text: 'Gdyby tyroksyna nie hamowała przysadki, przysadka pobudzałaby tarczycę bez przerwy i tyroksyny byłoby **za dużo** – komórki pracowałyby „na zbyt wysokich obrotach”, jak przy nadczynności.'
    state: { sprawnosc: 100, hamowanie: false }
  - title: Twoja kolej
    text: 'Włącz z powrotem hamowanie i przesuwaj suwak „Praca tarczycy”. Sprawdź, od jakiego ustawienia tyroksyny robi się za mało i co wtedy robi przysadka.'
    state: { sprawnosc: 100, hamowanie: true }
parts:
  - id: podwzgorze
    name: Podwzgórze
    text: 'Część mózgu, która łączy układ nerwowy z hormonalnym. Wysyła hormon pobudzający przysadkę.'
  - id: przysadka
    name: Przysadka
    text: '„Dyrygent” – wysyła TSH, który pobudza tarczycę do pracy.'
  - id: gruczol
    name: Tarczyca
    text: 'Wydziela **tyroksynę**. Do jej wytwarzania potrzebny jest **jod**.'
  - id: krew
    name: Krew i komórki
    text: 'Krew rozwozi tyroksynę do komórek całego ciała.'
  - id: hamowanie
    name: Hamowanie zwrotne
    text: 'Tyroksyna hamuje podwzgórze i przysadkę – dzięki temu jej poziom nie ucieka ani w górę, ani w dół.'
  - id: wykres
    name: Wykres
    text: 'Poziom tyroksyny (linia ciągła) i TSH (przerywana) w czasie. Pasmo to norma.'
```

- Gdy tarczyca wytwarza **za mało tyroksyny** (niedoczynność), tempo przemiany materii spada – pojawia się senność, spowolnienie, łatwe marznięcie i przybieranie na wadze.
- Gdy tarczyca wytwarza **za dużo tyroksyny** (nadczynność), komórki pracują „na zbyt wysokich obrotach” – pojawia się chudnięcie mimo apetytu, szybkie bicie serca, pocenie się i nerwowość.

O niezwykłym duecie z trzustki – **insulinie i glukagonie** – porozmawiamy szczegółowo już na następnej lekcji!

## Ćwiczenia praktyczne

```match
title: Połącz hormon z miejscem jego wydzielania i zadaniem
pairs:
  - { left: 'tyroksyna', right: 'tarczyca – reguluje tempo metabolizmu i wspiera wzrost' }
  - { left: 'insulina', right: 'trzustka – obniża stężenie glukozy we krwi' }
  - { left: 'glukagon', right: 'trzustka – podwyższa stężenie glukozy we krwi' }
  - { left: 'adrenalina', right: 'nadnercza – przyspiesza akcję serca i oddech w sytuacji stresu' }
  - { left: 'hormon wzrostu', right: 'przysadka mózgowa – pobudza wzrastanie organizmu' }
```

```flashcards
title: Fiszki – kluczowe pojęcia o hormonach
cards:
  - { front: 'gruczoł dokrewny', back: 'Gruczoł bez przewodów wyprowadzających, wydzielający hormony bezpośrednio do krwi.' }
  - { front: 'receptor hormonalny', back: 'Dopasowane białko w komórce docelowej, które rozpoznaje konkretny hormon jak zamek rozpoznaje klucz.' }
  - { front: 'przysadka mózgowa', back: 'Gruczoł u podstawy mózgu, „dyrygent” sterujący pracą innych gruczołów dokrewnych i wydzielający hormon wzrostu.' }
  - { front: 'tyroksyna', back: 'Hormon tarczycy zawierający jod; reguluje tempo przemiany materii oraz prawidłowy wzrost i rozwój.' }
  - { front: 'adrenalina', back: 'Hormon nadnerczy uruchamiający reakcję „walcz lub uciekaj”: przyspiesza tętno, oddech i uwalnia glukozę.' }
  - { front: 'insulina i glukagon', back: 'Para hormonów trzustki regulujących stężenie glukozy we krwi w przeciwnych kierunkach.' }
```

```reveal
title: 'Zadanie 1 – podróż wiadomości z nadnerczy do serca'
prompt: 'Nadnercza leżą w jamie brzusznej na szczycie nerek, a serce znajduje się wysoko w klatce piersiowej. Wyjaśnij w dwóch–trzech zdaniach, w jaki sposób adrenalina wydzielona przez nadnercza sprawia, że serce zaczyna bić szybciej, i dlaczego nie pobudza w ten sam sposób np. komórek skóry głowy.'
hint: 'Wykorzystaj pojęcia: gruczoł dokrewny, układ krwionośny oraz receptor.'
answer: 'Nadnercza jako gruczoły dokrewne wydzielają adrenalinę bezpośrednio do krwi. Układ krwionośny szybko przenosi ją w strumieniu krwi po całym ciele, w tym do mięśnia sercowego. Adrenalina wywołuje reakcję tylko w tych narządach (np. w sercu, płucach, wątrobie), których komórki mają dopasowane do niej **receptory** – komórki bez odpowiednich receptorów po prostu na nią nie reagują.'
```

```reveal
title: 'Zadanie 2 – nerwy czy hormony?'
prompt: 'Porównaj dwie reakcje: (A) natychmiastowe mrugnięcie powieką, gdy w stronę oka leci owad, oraz (B) stopniowy wzrost kości i całego ciała u nastolatka w okresie dorastania. Wyjaśnij, który układ sterowania przeważa w każdej sytuacji i dlaczego.'
hint: 'Zwróć uwagę na szybkość reakcji, jej zasięg i czas trwania.'
answer: 'W sytuacji (A) działa **układ nerwowy** – reakcja musi zajść w ułamku sekundy i dotyczy precyzyjnie wybranego mięśnia powieki. W sytuacji (B) główną rolę gra **układ hormonalny** (m.in. hormon wzrostu z przysadki i tyroksyna z tarczycy), ponieważ wzrost trwa miesiącami i latami oraz musi obejmować równomiernie wiele tkanek w całym ciele.'
```

## Sprawdź się

```quiz
title: 'Hormony – pięć pytań'
questions:
  - question: 'Czym różnią się gruczoły dokrewne (np. tarczyca) od gruczołów potowych?'
    options:
      - text: 'Gruczoły dokrewne nie mają przewodów wyprowadzających i wydzielają hormony wprost do krwi.'
        correct: true
      - text: 'Gruczoły dokrewne wydzielają swoje substancje na powierzchnię skóry.'
        feedback: 'Na powierzchnię skóry wydzielają gruczoły potowe i łojowe – to nie są gruczoły dokrewne.'
      - text: 'Gruczoły dokrewne działają wyłącznie bez udziału układu krwionośnego.'
        feedback: 'Bez układu krwionośnego hormony w ogóle nie dotarłyby do narządów docelowych!'
  - question: 'Dlaczego hormon krążący we krwi po całym organizmie wywołuje odpowiedź tylko w wybranych narządach?'
    options:
      - text: 'Tylko komórki docelowe mają odpowiednie receptory pasujące do danego hormonu.'
        correct: true
      - text: 'Krew płynie z gruczołu dokrewnego wyłącznie do jednego wybranego narządu.'
        feedback: 'Krew miesza się w krążeniu i rozwozi hormony do wszystkich części ciała.'
      - text: 'Hormon sam wybiera sobie naczynia krwionośne jak kierowca na skrzyżowaniu.'
        feedback: 'Cząsteczki hormonu płyną biernie z krwią, a o reakcji decyduje dopasowanie do receptora.'
  - question: 'Które zestawienie prawidłowo łączy hormon z gruczołem, który go wydziela?'
    options:
      - { text: 'tyroksyna – tarczyca', correct: true }
      - { text: 'adrenalina – trzustka', feedback: 'Adrenalinę wydzielają nadnercza, a trzustka produkuje insulinę i glukagon.' }
      - { text: 'insulina – przysadka mózgowa', feedback: 'Insulinę wytwarza trzustka.' }
      - { text: 'glukagon – nadnercza', feedback: 'Glukagon powstaje w trzustce.' }
  - question: 'Które z poniższych zmian są skutkiem działania adrenaliny w nagłej sytuacji stresowej?'
    multiple: true
    options:
      - { text: 'przyspieszenie bicia serca', correct: true }
      - { text: 'szybszy i głębszy oddech', correct: true }
      - { text: 'uwalnianie zapasowej glukozy do krwi dla mięśni', correct: true }
      - { text: 'przyspieszenie trawienia obfitego posiłku', feedback: 'W trybie „walcz lub uciekaj” trawienie chwilowo zwalnia, żeby skierować więcej krwi do mięśni.' }
  - question: 'Dlaczego przysadkę mózgową nazywamy „dyrygentem” układu hormonalnego?'
    options:
      - text: 'Wydziela hormony regulujące pracę wielu innych gruczołów dokrewnych (np. tarczycy i nadnerczy).'
        correct: true
      - text: 'Jest największym gruczołem w całym ludzkim ciele.'
        feedback: 'Przysadka jest malutka – ma wielkość ziarnka grochu, a jednak zarządza wieloma innymi gruczołami.'
      - text: 'Jako jedyna produkuje wszystkie hormony występujące u człowieka.'
        feedback: 'Inne gruczoły same wytwarzają swoje hormony (np. tyroksynę czy adrenalinę), ale przysadka steruje ich aktywnością.'
```

## Podsumowanie

- **Układ hormonalny (dokrewny)** steruje organizmem za pomocą **hormonów** – chemicznych posłańców wydzielanych przez gruczoły dokrewne bezpośrednio do krwi.
- **Układ hormonalny i układ krwionośny** ściśle współpracują: krew rozwozi hormony po całym ciele, a reagują wyłącznie komórki mające pasujący **receptor**.
- W porównaniu z sygnałem nerwowym sygnał hormonalny działa wolniej, ale dłużej i szerzej; nad całym układem czuwa „dyrygent” – **przysadka mózgowa**.
- Cztery kluczowe hormony homeostazy to: **tyroksyna** (tarczyca – tempo metabolizmu i wzrost), **insulina** i **glukagon** (trzustka – poziom glukozy we krwi) oraz **adrenalina** (nadnercza – reakcja „walcz lub uciekaj”).
