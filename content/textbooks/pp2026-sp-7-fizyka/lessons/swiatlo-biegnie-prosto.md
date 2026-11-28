---
title: "Dlaczego widzimy? Światło biegnie prosto"
requirements: ["2.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego widzimy przedmioty dopiero wtedy, gdy światło dotrze od nich do oka,'
  - 'odróżnisz źródła światła (naturalne i sztuczne) od ciał oświetlonych,'
  - 'pokażesz doświadczalnie, że w jednorodnym ośrodku światło biegnie po liniach prostych,'
  - 'wyjaśnisz, czym jest promień świetlny i jak rysujemy go na schematach.'
keywords: [światło, źródło światła, ciało oświetlone, bieg prostoliniowy, promień świetlny, wiązka światła]
---

## Zagadka ciemnego pokoju

Wejdź wieczorem do pokoju bez okna, zamknij drzwi i zgaś lampę. Twoje oczy są szeroko otwarte i zupełnie sprawne – a mimo to nie widzisz ani biurka, ani książki, ani nawet własnej dłoni tuż przed nosem.

W starożytnej Grecji wielu mądrych filozofów sądziło, że z ludzkich oczu wybiegają niewidzialne „promienie wzroku”, które jak długie macki dotykają przedmiotów. Podobny pomysł często pojawia się w kreskówkach: bohater patrzy i z jego oczu strzelają kreski w stronę ściany.

Prosty test w ciemnym pokoju natychmiast obala ten mit! Gdyby oczy naprawdę wysyłały własne światło, w ciemnej piwnicy widziałoby się równie dobrze jak w słoneczne południe. Tymczasem nic nie widać, dopóki nie zapalisz choćby maleńkiej lampki.

```scene
model: fizyka/swiatlo-i-widzenie
title: Lampa, książka i oko
caption: 'Widok z boku, w ciemnym pokoju. Przejdź kroki, a potem przeciągaj oko, książkę i czarną zasłonę. Żółte linie to promienie światła: strzałki biegną zawsze od lampy albo od książki w stronę oka.'
height: 460
params: { tryb: pokoj }
controls:
  - { id: lampa, label: Lampa włączona, type: toggle, value: true }
  - { id: oko, label: Wysokość oka, type: slider, min: 0, max: 100, step: 1, value: 45 }
  - { id: ksiazka, label: Położenie książki na stole, type: slider, min: 0, max: 100, step: 1, value: 50 }
  - { id: zaslona, label: Czarna zasłona, type: toggle, value: true }
  - { id: zaslonaY, label: Wysokość zasłony, type: slider, min: 0, max: 100, step: 1, value: 0 }
  - { id: promienie, label: Wszystkie promienie z lampy, type: toggle, value: true }
steps:
  - title: Ciemny pokój
    text: Lampa jest zgaszona. Oko jest otwarte i zupełnie sprawne, a jednak **nic nie widzi**. Do oka nie dociera żadne światło.
    state: { lampa: false, zaslona: false, ksiazkaNaStole: true, oko: 45, ksiazka: 50, promienie: true }
  - title: Zapalamy lampę
    text: Zdejmujemy na chwilę książkę ze stołu i zapalamy lampę. Z lampy światło biegnie **we wszystkie strony**, po liniach prostych. Jeden z promieni trafia prosto do oka – dlatego widzisz świecącą lampę.
    state: { lampa: true, zaslona: false, ksiazkaNaStole: false }
  - title: Książka sama nie świeci
    text: Kładziemy książkę z powrotem. Światło z lampy pada na okładkę i **odbija się** od niej we wszystkie strony. Jeden z odbitych promieni trafia do oka – teraz widzisz też książkę.
    state: { lampa: true, zaslona: false, ksiazkaNaStole: true, promienie: false }
  - title: Zasłona przed książką
    text: Czarna zasłona stoi na drodze od książki do oka. Światło nie umie jej ominąć, więc oko **nie widzi książki**. Lampę nadal widzi, bo droga od lampy do oka jest wolna.
    state: { zaslona: true, zaslonaY: 10, promienie: false }
  - title: Zasłona przed lampą
    text: Podnosimy zasłonę. Teraz zasłania lampę, a droga od książki do oka jest wolna. Oko widzi książkę, chociaż nie widzi samej lampy – książka wciąż jest przez nią oświetlona.
    state: { zaslona: true, zaslonaY: 55 }
  - title: Twoja kolej
    text: Przeciągnij oko nisko, pod blat stołu. Co widzi? Potem przesuń zasłonę albo książkę i sprawdź, kiedy oko widzi lampę, a kiedy książkę.
    state: { zaslona: true, zaslonaY: 0, promienie: true }
parts:
  - id: lampa
    name: Lampa – źródło światła
    text: Wytwarza i wysyła **własne** światło we wszystkie strony. Gdy ją zgasisz, w pokoju nic nie widać.
  - id: ksiazka
    name: Książka – ciało oświetlone
    text: Sama nie świeci. Widzisz ją tylko wtedy, gdy pada na nią światło z lampy i **odbite** od niej trafia do oka. Przeciągnij ją wzdłuż stołu.
  - id: oko
    name: Oko – odbiornik
    text: Oko niczego nie wysyła, tylko **odbiera** światło. Źrenica zmienia kolor, gdy dociera do niej światło. Przeciągnij oko w górę albo w dół.
  - id: zaslona
    name: Czarna zasłona
    text: Nieprzezroczysta przeszkoda zawieszona na nitce – przeciągnij ją w górę albo w dół. Zatrzymuje promienie, które w nią trafią – światło nie skręca, żeby ją ominąć.
  - id: promien
    name: Promienie, które docierają do oka
    text: 'Grube żółte linie: od lampy do oka, od lampy do książki i od książki do oka. Żółta kropka pokazuje miejsce, w którym promień zatrzymał się na przeszkodzie.'
```

```callout
kind: zapamietaj
title: Jak działa widzenie?
text: 'Oko **nie wysyła** żadnych promieni – oko jest **odbiornikiem**. Widzimy przedmiot wyłącznie wtedy, gdy **światło dotrze od tego przedmiotu do naszego oka**.'
```

Dlatego strzałki na rysunkach w optyce biegną zawsze **od źródła lub przedmiotu w stronę oka** – nigdy odwrotnie!

## Źródła światła i ciała oświetlone

Kiedy zapalasz lampkę na biurku, od razu widzisz dwie rzeczy: świecącą żarówkę oraz leżącą obok książkę. Dlaczego widać obie, skoro książka w ciemności wcale nie świeciła?

Żarówka wytwarza własne światło i wysyła je w otoczenie – część tego światła biegnie prosto do oka. Książka sama nie świeci, ale światło z żarówki pada na jej strony, odbija się od nich i dopiero wtedy trafia do oka. W ten sposób dzielimy wszystko wokół nas na dwie grupy.

```callout
kind: definicja
title: Źródło światła i ciało oświetlone
text: '**Źródło światła** to ciało, które wytwarza i wysyła własne światło. **Ciało oświetlone** samo nie świeci – widzimy je dlatego, że odbija światło pochodzące z jakiegoś źródła.'
```

Wśród źródeł światła wyróżniamy **naturalne** (powstające w przyrodzie bez udziału człowieka) oraz **sztuczne** (skonstruowane przez człowieka). Spójrz na zestawienie.

| Źródła naturalne | Źródła sztuczne | Ciała oświetlone |
| --- | --- | --- |
| Słońce i inne gwiazdy | żarówka, świetlówka, dioda LED | książka, ławka, drzewo |
| błyskawica, ogień, lawa | ekran telefonu i telewizora | Księżyc i planety (np. Wenus, Mars) |
| świetliki i niektóre ryby głębinowe | płomień świecy, fajerwerki, laser | chmury, lustro, znaki odblaskowe |

```callout
kind: uwaga
title: Czy Księżyc jest źródłem światła?
text: 'Choć w bezchmurną noc Księżyc pięknie rozjaśnia okolicę, **nie jest źródłem światła**! To zimna, skalista kula – ciało oświetlone, które odbija światło Słońca. Dokładnie tak samo działają widoczne na niebie planety, na przykład jasna Wenus.'
```

```callout
kind: ciekawostka
title: Co właściwie leci od żarówki do oka?
text: 'W tym rozdziale skupiamy się na tym, **dokąd** biegnie światło i jakie obrazy tworzy. Jeśli ciekawi Cię, czym światło naprawdę jest „w środku” i jak powstaje, zajrzyj później do rozdziału 5 („Pole, fala, foton”) – tam zobaczysz, że światło to drgająca fala pola elektromagnetycznego niosąca energię w porcjach zwanych fotonami!'
```

## Światło biegnie po liniach prostych

Zauważ, jak wygląda snop światła z projektora w zakurzonym kinie albo promienie Słońca przedzierające się przez szpary między chmurami. Zawsze układają się w idealnie **proste smugi**. Nie wyginają się w łuki i nie potrafią same z siebie skręcić za róg korytarza.

```callout
kind: wskazowka
title: Dlaczego w ogóle widać snop latarki we mgle?
text: 'Samego światła przelatującego bokiem przez czyste powietrze nie widać, bo nie trafia ono do naszego oka. Smugę latarki we mgle albo wiązkę z projektora w kinie widzisz tylko dlatego, że część światła rozprasza się na kroplach wody albo drobinkach kurzu i dopiero stamtąd wpada do oka!'
```

Prostoliniowy bieg światła łatwo sprawdzić w klasycznym doświadczeniu z trzema kartonikami.

```scene
model: fizyka/swiatlo-i-widzenie
title: Trzy tekturki z otworkiem
caption: 'Widok z boku. Przejdź kroki, a potem przeciągnij środkową tekturkę w górę. Wiązka jest liczona z prostych linii: przechodzą tylko te promienie, które trafiają we wszystkie otworki.'
height: 440
params: { tryb: kartoniki }
controls:
  - { id: przesun, label: Przesunięcie środkowej tekturki, type: slider, min: 0, max: 3, step: 0.1, value: 0, unit: cm }
  - { id: nitka, label: Napięta nitka, type: toggle, value: false }
steps:
  - title: Latarka i trzy tekturki
    text: Latarka oświetla pierwszą tekturkę. Przez jej otworek przechodzi tylko **wąska wiązka** światła.
    state: { przesun: 0, nitka: false }
  - title: Otworki w jednej linii
    text: Napięta nitka przechodzi przez wszystkie trzy otworki bez zginania się. Otworki leżą na **jednej prostej**.
    state: { przesun: 0, nitka: true }
  - title: Oko widzi latarkę
    text: Wiązka przechodzi przez wszystkie trzy otworki i wpada do oka. Źrenica się rozjaśnia.
    state: { przesun: 0, nitka: false }
  - title: Przesuwamy środkową tekturkę
    text: Środkowa tekturka jest przesunięta o **2 cm**. Wiązka uderza w nią obok otworka – widać tam jasną plamkę. Dalej światło nie biegnie i oko nic nie widzi.
    state: { przesun: 2, nitka: false }
  - title: Wystarczy 1 cm
    text: Przy przesunięciu o 1 cm część wiązki jeszcze przejdzie przez środkowy otworek, ale trafi w trzecią tekturkę obok otworka. Światło nie skręci z powrotem do trzeciego otworka.
    state: { przesun: 1, nitka: true }
  - title: Twoja kolej
    text: Przeciągaj środkową tekturkę i znajdź największe przesunięcie, przy którym oko jeszcze widzi światło.
    state: { przesun: 0, nitka: false }
parts:
  - id: latarka
    name: Latarka
    text: Małe źródło światła. Jej światło biegnie po liniach prostych we wszystkie strony przed nią.
  - id: kartonik
    name: Środkowa tekturka
    text: Przeciągnij ją w górę. Gdy otworek wyjdzie z linii prostej, wiązka zatrzymuje się na tekturce.
  - id: wiazka
    name: Wiązka światła
    text: Jasny pas między skrajnymi promieniami. Za każdym otworkiem jest węższa, bo przechodzą tylko promienie, które trafiły w otworek.
  - id: oko
    name: Oko
    text: Widzi latarkę tylko wtedy, gdy wiązka dotrze do niego **po linii prostej**.
```

```steps
title: Doświadczenie – trzy kartoniki z dziurką
steps:
  - icon: 🃏
    title: Przygotuj trzy jednakowe tekturki
    text: W środku każdej z trzech tekturek wytnij mały okrągły otworek na dokładnie tej samej wysokości i ustaw je pionowo w rzędzie przed włączoną latarką (lub płomieniem świecy).
  - icon: 📏
    title: Ustaw otwory w jednej linii
    text: Przeciągnij przez wszystkie trzy otwory napiętą nitkę, żeby mieć pewność, że leżą dokładnie na jednej linii prostej, a potem wyjmij nitkę.
  - icon: 👀
    title: Spójrz przez ostatni otworek
    text: Gdy wszystkie trzy otwory są w jednej linii, widzisz wyraźnie światło latarki po drugiej stronie.
  - icon: ↔️
    title: Przesuń środkową tekturkę
    text: Przesuń środkowy kartonik o zaledwie dwa centymetry w bok. Światło natychmiast znika! Nie potrafi ominąć przeszkody i skręcić z powrotem do trzeciego otworu.
  - icon: ✅
    title: Wniosek
    text: 'W **jednorodnym ośrodku** (na przykład w samym powietrzu o tej samej gęstości) światło rozchodzi się zawsze po liniach prostych.'
done: Rozumiem doświadczenie!
```

Słowo **jednorodny** jest tu bardzo ważne: oznacza ośrodek wszędzie taki sam (np. samo powietrze, samą wodę albo próżnię). Na granicy dwóch różnych ośrodków, na przykład powietrza i wody, światło potrafi skręcić – zbadamy to dokładnie pod koniec rozdziału w lekcji o załamaniu światła.

## Czym jest promień świetlny?

W codziennym języku mówimy o „promieniach Słońca”, mając na myśli jasne smugi światła. W fizyce słowo **promień świetlny** ma bardzo konkretne, umowne znaczenie.

```callout
kind: definicja
title: Promień świetlny i wiązka światła
text: '**Promień świetlny** to nie jest fizyczna „nitka” ani kawałek sznurka – to **umowna linia ze strzałką**, którą rysujemy na schematach, żeby wskazać kierunek rozchodzenia się światła. W rzeczywistości zawsze mamy do czynienia z **wiązką światła**, czyli całym zbiorem wielu promieni biegnących obok siebie.'
```

```scene
model: fizyka/swiatlo-i-widzenie
title: Promień i trzy rodzaje wiązek
caption: Wybierz rodzaj wiązki. Każda żółta linia ze strzałką to jeden promień – umowny znak kierunku, w którym biegnie światło.
height: 420
params: { tryb: wiazki }
controls:
  - id: wiazka
    label: Wiązka
    type: choice
    options: [{ value: rozbiezna, label: rozbieżna }, { value: rownolegla, label: równoległa }, { value: zbiezna, label: zbieżna }]
    value: rozbiezna
  - { id: promien, label: Wyróżnij jeden promień, type: toggle, value: false }
steps:
  - title: Jeden promień
    text: Wyróżniona linia ze strzałką to **promień świetlny**. To nie jest nitka ani smuga – to znak na rysunku, który pokazuje, dokąd biegnie światło.
    state: { wiazka: rozbiezna, promien: true }
  - title: Wiązka rozbieżna
    text: Z małej żarówki promienie rozchodzą się na boki z jednego miejsca. Im dalej od żarówki, tym bardziej są od siebie oddalone.
    state: { wiazka: rozbiezna, promien: false }
  - title: Wiązka równoległa
    text: Promienie biegną obok siebie w stałej odległości. Tak wygląda (prawie) wiązka lasera albo światło dalekiego Słońca.
    state: { wiazka: rownolegla, promien: false }
  - title: Wiązka zbieżna
    text: Lupa skupia równoległe promienie Słońca w jednym punkcie. Za tym punktem promienie biegną dalej prosto i znów się rozchodzą.
    state: { wiazka: zbiezna, promien: false }
parts:
  - id: zrodlo
    name: Skąd biegnie światło
    text: Żarówka daje wiązkę rozbieżną, laser i dalekie Słońce – prawie równoległą.
  - id: wiazka
    name: Wiązka światła
    text: Zbiór wielu promieni biegnących obok siebie. Na rysunku pokazujemy tylko kilka z nich.
```

W zależności od źródła i użytych przyrządów wiązka światła może mieć trzy kształty:
- **wiązka rozbieżna** – promienie rozchodzą się na boki z jednego miejsca (np. ze zwykłej żarówki lub świecy),
- **wiązka równoległa** – promienie biegną obok siebie w stałej odległości (bardzo blisko takiego ideału jest wiązka wskaźnika laserowego albo dalekiego światła słonecznego),
- **wiązka zbieżna** – promienie zbiegają się w jednym punkcie (taką wiązkę tworzy na przykład lupa w słoneczny dzień).

## Ćwiczenia i doświadczenie do domu

```match
title: Źródło światła czy ciało oświetlone?
pairs:
  - { left: 'Słońce', right: 'naturalne źródło światła' }
  - { left: 'Księżyc w pełni', right: 'ciało oświetlone (odbija światło Słońca)' }
  - { left: 'ekran włączonego smartfona', right: 'sztuczne źródło światła' }
  - { left: 'błyskawica podczas burzy', right: 'naturalne źródło światła' }
  - { left: 'biała kartka w zeszycie', right: 'ciało oświetlone' }
  - { left: 'świetlik lecący w nocy', right: 'naturalne źródło światła' }
```

```reveal
title: Zagadka 1 – czy kocie oczy świecą w całkowitej ciemności?
prompt: 'Często słyszy się, że „koty świecą oczami w nocy”. Wyobraź sobie kota w całkowicie szczelnej, czarnej piwnicy bez ani jednego promyka światła. Czy w takiej sytuacji zobaczysz świecące oczy kota?'
hint: Zastanów się, czy oko kota wytwarza własne światło, czy tylko odbija światło z otoczenia.
answer: '**Nie – w absolutnej ciemności oczy kota są zupełnie niewidoczne!** Kocie oczy nie są źródłem światła. Na ich dnie znajduje się specjalna warstwa odblaskowa (zwana błoną odblaskową), która jak małe lusterko odbija nawet najsłabsze światło z ulicy, latarni czy reflektorów auta. Dlatego w półmroku oczy kota błyszczą jak odblaski, ale przy zerowej ilości światła nie mają czego odbić.'
```

```reveal
title: Zagadka 2 – jak narysować drogę światła podczas czytania?
prompt: 'Wieczorem czytasz książkę przy zapalonej lampce biurkowej. Opisz albo narysuj w zeszycie poprawny kierunek strzałek promieni świetlnych między trzema elementami: lampką, stroną książki i Twoim okiem.'
hint: Pamiętaj – oko jest odbiornikiem, a książka jest ciałem oświetlonym.
answer: 'Pierwsza strzałka biegnie **od żarówki lampki do strony książki**. Tam światło odbija się od kartki, więc druga strzałka biegnie **od strony książki do oka**. Żadna strzałka nie może wychodzić z oka!'
```

```reveal
title: Doświadczenie do domu – prosta i zgięta rurka
prompt: 'Weź papierową rolkę po ręczniku kuchennym (albo zwiń kartkę w prostą rurkę) i spójrz przez nią na zapaloną lampkę. Następnie lekko zegnij rurkę w połowie i znów spójrz przez jej koniec. Co obserwujesz i jaki z tego płynie wniosek?'
answer: 'Przez prostą rurkę wyraźnie widać lampkę, ponieważ promienie biegną od niej po linii prostej prosto do oka. Po zgięciu rurki lampka znika – światło uderza w wewnętrzną ściankę zagięcia i nie potrafi zakręcić za róg. To najprostszy domowy dowód prostoliniowego rozchodzenia się światła w powietrzu.'
```

## Sprawdź się

```quiz
title: Sprawdź się – dlaczego widzimy?
questions:
  - question: Dlaczego widzimy jabłko leżące na stole w oświetlonym pokoju?
    options:
      - text: Ponieważ światło z lampy lub okna odbija się od jabłka i dociera do naszego oka.
        correct: true
      - text: Ponieważ z naszych oczu wychodzą promienie wzroku i dotykają jabłka.
        feedback: Oko niczego nie wysyła – jest tylko odbiornikiem światła!
      - text: Ponieważ jabłko samo wytwarza słabe światło widzialne.
        feedback: Jabłko jest ciałem oświetlonym, a nie źródłem światła.
  - question: Który zestaw zawiera WYŁĄCZNIE źródła światła?
    options:
      - text: Słońce, płomień świecy, dioda LED
        correct: true
      - text: Słońce, Księżyc, żarówka
        feedback: Uwaga! Księżyc nie wytwarza własnego światła – tylko odbija światło Słońca.
      - text: lustro, latarka, świetlik
        feedback: Lustro nie jest źródłem światła, lecz ciałem odbijającym światło.
      - text: Wenus, gwiazda polarna, błyskawica
        feedback: Planeta Wenus świeci wyłącznie światłem odbitym od Słońca.
  - question: Czym w fizyce jest promień świetlny?
    options:
      - text: Umowną linią ze strzałką, która pokazuje kierunek rozchodzenia się światła.
        correct: true
      - text: Pojedynczą, cienką nitką świecącego gazu.
        feedback: Promień to model geometryczny na rysunku, a nie nitka materii.
      - text: Promieniem wysyłanym z ludzkiej źrenicy.
        feedback: Z oka nie wychodzą żadne promienie.
  - question: W doświadczeniu z trzema kartonikami z otworkiem światło latarki dotrze do oka tylko wtedy, gdy…
    options:
      - text: wszystkie trzy otworki, źródło światła i oko leżą na jednej linii prostej.
        correct: true
      - text: środkowy kartonik jest ustawiony nieco wyżej niż pozostałe.
        feedback: Światło w jednorodnym powietrzu nie skręci w górę ani w dół.
      - text: latarka świeci wyjątkowo mocno – wtedy światło ominie przeszkodę.
        feedback: Jasność latarki nie zmienia faktu, że światło biegnie prosto.
  - question: Dlaczego w całkowicie czystym powietrzu nie widać z boku wiązki latarki, a we mgle albo w kurzu widać wyraźny prosty snop?
    options:
      - text: Krople mgły i drobinki kurzu rozpraszają część światła z wiązki w stronę naszego oka.
        correct: true
      - text: Dopiero we mgle światło zaczyna biec po linii prostej.
        feedback: Światło biegnie prosto także w czystym powietrzu – po prostu bez kurzu nic nie kieruje go z boku w stronę oka.
      - text: Mgła sama zaczyna świecić jak świetlówka.
        feedback: Krople wody nie są źródłem światła, lecz drobnymi przeszkodami, od których światło się odbija.
```

## Podsumowanie

- Oko jest **odbiornikiem światła** – widzimy przedmiot wyłącznie wtedy, gdy światło dotrze od niego do oka.
- **Źródła światła** (naturalne, np. Słońce, i sztuczne, np. żarówka) świecą własnym światłem; **ciała oświetlone** (np. książka, Księżyc, planety) widać dzięki światłu odbitemu.
- W **jednorodnym ośrodku** (np. w powietrzu, w wodzie, w próżni) światło biegnie zawsze **po liniach prostych**.
- **Promień świetlny** to umowna linia ze strzałką wskazująca kierunek biegu światła; w praktyce obserwujemy **wiązki** (równoległe, rozbieżne lub zbieżne).
- Na schematach optycznych strzałka promienia biegnie zawsze **od źródła lub przedmiotu do oka**.
