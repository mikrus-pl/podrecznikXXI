---
title: "Potrząśnij ładunkiem: skąd się bierze światło"
requirements: ["2.p1.3"]
minutes: 45
status: szkic
goals:
  - zobaczysz, co dzieje się z polem, gdy ładunek nagle się poruszy,
  - wyjaśnisz, czym jest fala elektromagnetyczna i dlaczego nie potrzebuje żadnego ośrodka,
  - odróżnisz pole, które „stoi”, od fali, która biegnie,
  - powiesz, skąd bierze się światło.
keywords: [fala elektromagnetyczna, linie pola, prędkość światła, próżnia, antena, drgający ładunek]
---

## Osiem minut ze Słońca

Słońce znajduje się 150 milionów kilometrów stąd. Między nim a Ziemią jest prawie idealna **próżnia**, czyli przestrzeń bez powietrza ani żadnej innej substancji.

Żeby po powierzchni wody mogła rozchodzić się fala, oczywiście potrzebna jest woda. Żeby fala pobiegła po sznurze, musi istnieć sznur, a dźwięk potrzebuje powietrza, żeby dotrzeć do naszych uszu. W próżni nie usłyszysz więc nic.

A jednak światło Słońca do nas dociera, i to w zaledwie osiem minut. **Co** właściwie leci przez tę pustkę? I w czym się rozchodzi, skoro w kosmosie nie ma ani wody, ani powietrza?

Odpowiedź masz już niemal w ręku z poprzedniej lekcji: „pusta” przestrzeń wcale nie jest pusta w środku, ponieważ wypełnia ją **pole elektromagnetyczne**. Zobaczmy, co dzieje się z tym polem, gdy nagle poruszymy ładunkiem.

## Ładunek, który stoi, i ładunek szarpnięty

Przed Tobą jeden ładunek dodatni i jego pole. Tym razem rysujemy je **liniami**: linia pokazuje, w którą stronę pole pcha.

```scene
model: fizyka/drgajacy-ladunek
title: Ładunek i jego linie pola
caption: Przejdź przewodnik, a potem złap różowy ładunek i porusz nim w górę i w dół – najpierw powoli, potem gwałtownie.
height: 480
controls:
  - { id: przesun, label: Ładunek wyżej, type: toggle, value: false }
  - { id: drgania, label: Drgania, type: toggle, value: false }
  - { id: czestotliwosc, label: Częstotliwość drgań, type: slider, min: 0.5, max: 1.6, step: 0.1, value: 1, unit: Hz }
  - { id: odbiornik, label: Daleki ładunek, type: toggle, value: false }
  - { id: zwolnij, label: Zwolnij czas, type: toggle, value: false }
steps:
  - title: Ładunek stoi
    text: Żółte linie to **linie pola elektrycznego** ładunku. Są proste i nieruchome. Pole jest wszędzie wokół, ale nic w nim nie biegnie.
    state: { przesun: false, drgania: false, odbiornik: false, zwolnij: false }
  - title: Szarpnięcie
    text: Przesuwamy ładunek w górę (w zwolnionym tempie). Blisko ładunku linie już „wiedzą”, gdzie on teraz jest. Daleko wciąż celują w **stare** miejsce. Pomiędzy nimi powstaje **załamanie**.
    state: { przesun: true, zwolnij: true }
  - title: Wiadomość biegnie
    text: Ładunek wraca i znów wysyła załamanie. Limonkowy pierścień to jego czoło. Poza pierścieniem pole jeszcze „nie wie”, że ładunek się ruszył.
    state: { przesun: false, zwolnij: true }
  - title: Jak garb na sznurze
    text: Każda linia zachowuje się jak napięty sznurek przyczepiony do ładunku. Szarpnięcie biegnie po niej jak garb po sznurze. Tyle że tu nie ma żadnego sznurka – biegnie sama **zmiana pola**.
    state: { przesun: true, zwolnij: true }
  - title: Daleki ładunek
    text: Po prawej czeka drugi ładunek. Może się ruszać tylko w górę i w dół. Drgnie dopiero wtedy, gdy załamanie do niego dotrze – żółta strzałka pokazuje pole, które nim szarpie. Tak fala **przenosi energię** na odległość, bez dotyku.
    state: { odbiornik: true, przesun: false, zwolnij: true }
  - title: Rytmiczne drgania
    text: Teraz ładunek drga bez przerwy. Załamania wychodzą jedno za drugim, jak kręgi na wodzie. To jest **fala elektromagnetyczna**.
    state: { drgania: true, zwolnij: false, odbiornik: true, czestotliwosc: 1 }
  - title: Szybciej
    text: Szybsze drgania dają gęstsze zmarszczki, czyli krótszą długość fali. Biegną one jednak **dokładnie tak samo szybko** jak przedtem.
    state: { drgania: true, czestotliwosc: 1.6 }
  - title: Twoja kolej
    text: Złap różowy ładunek i porusz nim. Gdy ruszasz powoli, linie nadążają i prawie nic nie ucieka. Gdy szarpiesz – w świat biegnie fala.
    state: { drgania: false, zwolnij: false, odbiornik: true }
parts:
  - id: ladunek
    name: Ładunek
    text: Ładunek dodatni. Złap go i porusz nim w górę albo w dół. Fala powstaje tylko wtedy, gdy ładunek **zmienia** swój ruch – rusza, hamuje albo zawraca.
  - id: linie
    name: Linie pola
    text: Linie pola elektrycznego. Narysowaliśmy tylko te, które leżą w jednej płaszczyźnie. Naprawdę rozchodzą się we wszystkie strony.
  - id: odbiornik
    name: Daleki ładunek
    text: Drugi ładunek, daleko od pierwszego. Pole fali szarpie nim **z opóźnieniem** – tyle czasu fala potrzebuje na drogę.
```

```callout
kind: definicja
title: Fala elektromagnetyczna
text: '**Fala elektromagnetyczna** to zaburzenie (zmiana) pola elektromagnetycznego, które odrywa się od ładunku i biegnie przez przestrzeń. Wysyła ją każdy ładunek, który **zmienia swój ruch** – przyspiesza, hamuje albo drga tam i z powrotem.'
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: 'W modelu fala biegnie powoli przez ekran, żeby dało się ją śledzić wzrokiem – prawdziwa pędzi z prędkością światła. Linie narysowaliśmy tylko w jednej płaszczyźnie. Daleko od ładunku załamania linii są coraz większe – to **nie** znaczy, że fala rośnie. Linia pokazuje tylko kierunek pola, a siła pola fali z odległością maleje.'
```

## Z jaką prędkością biegnie wiadomość?

Załamanie w polu biegnie w próżni zawsze z tą samą prędkością: około **300 000 kilometrów na sekundę**. Nazywamy ją **prędkością światła**. Nic nie porusza się szybciej.

```steps
title: Jak szybko to jest?
steps:
  - icon: 🌍
    text: W ciągu jednej sekundy fala elektromagnetyczna mogłaby okrążyć Ziemię ponad **7 razy**.
  - icon: 🌙
    text: Z Księżyca na Ziemię światło leci około **1,3 sekundy**.
  - icon: ☀️
    text: Ze Słońca na Ziemię światło leci około **8 minut**. Gdyby Słońce nagle zgasło, przez 8 minut nic byśmy o tym nie wiedzieli.
  - icon: 📱
    text: Sygnał z telefonu do masztu oddalonego o 3 km leci jedną stutysięczną sekundy.
  - title: Wniosek
    text: 'Pole nie zmienia się wszędzie naraz. Wiadomość o tym, że ładunek się ruszył, **musi dolecieć** – a leci z prędkością światła.'
done: Rozumiem!
```

## Dwa pola w jednej fali

W scenie wyżej widać tylko pole elektryczne. Z poprzedniej lekcji wiesz jednak, że **zmieniające się pole elektryczne wytwarza pole magnetyczne**, a zmieniające się pole magnetyczne z powrotem wytwarza pole elektryczne.

W fali dzieje się to bez przerwy: oba pola nawzajem się podtrzymują i razem biegną naprzód. Właśnie dlatego fala elektromagnetyczna nie potrzebuje sznura, wody ani powietrza.

```scene
model: fizyka/fala-z-czastek
title: Dwa pola, jedna fala
caption: 'Rysunek z cząstek światła – możesz go złapać i obrócić. Strzałka na osi pokazuje kierunek, w którym fala biegnie.'
height: 420
steps:
  - title: Pole elektryczne
    text: 'Żółtozielona wstęga to **pole elektryczne**. Wzdłuż fali raz rośnie, raz maleje i zmienia zwrot – w górę, w dół, w górę…'
    state: { ksztalt: fala-e }
  - title: Pole magnetyczne
    text: 'Jasna wstęga to **pole magnetyczne**. Drga **prostopadle** do elektrycznego i dokładnie w tym samym rytmie: gdzie jedno jest największe, tam i drugie.'
    state: { ksztalt: fala-b }
  - title: Razem biegną naprzód
    text: 'Oba pola podtrzymują się nawzajem i razem biegną wzdłuż osi. To jest **fala elektromagnetyczna**.'
    state: { ksztalt: fala-eb }
```

Zobacz to z bliska. Zamiast jednego ładunku mamy **antenę**, czyli metalowy pręt, w którym elektrony kołyszą się w górę i w dół.

```scene
model: fizyka/fala-elektromagnetyczna
title: "Fala z bliska: antena nadaje, antena odbiera"
caption: Przejdź kroki, a potem zmieniaj częstotliwość i wyłączaj nadajnik. Żółte strzałki pokazują pole elektryczne, a fioletowe pokazują pole magnetyczne.
height: 500
controls:
  - { id: czestotliwosc, label: Częstotliwość drgań, type: slider, min: 0.4, max: 1.6, step: 0.1, value: 0.8 }
  - { id: pokazE, label: Pole elektryczne, type: toggle, value: true }
  - { id: pokazB, label: Pole magnetyczne, type: toggle, value: true }
  - { id: nadajnik, label: Nadajnik włączony, type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Antena nadawcza
    text: 'W metalowym pręcie są **elektrony**. Nadajnik przepycha je rytmicznie w górę i w dół. To nic innego jak **drgający ładunek** – tylko w wielu egzemplarzach naraz.'
    camera: [-2.3, 0.7, 5.3]
    target: [-3.5, -0.3, 0]
    state: { pokazE: false, pokazB: false, nadajnik: true, czestotliwosc: 0.8, zwolnij: false }
  - title: Zmarszczka pola elektrycznego
    text: 'Wokół elektronów jest **pole elektryczne** (żółte strzałki). Gdy elektrony drgają, pole przy antenie zwraca się raz w górę, raz w dół. Ta zmiana nie zostaje na miejscu – **odjeżdża** od anteny.'
    state: { pokazE: true, pokazB: false }
  - title: Pole magnetyczne idzie razem
    text: 'Zmieniające się pole elektryczne wytwarza **pole magnetyczne** (fioletowe), a zmieniające się pole magnetyczne z powrotem wytwarza pole elektryczne. Oba pola podtrzymują się nawzajem, dlatego ta fala nie potrzebuje powietrza ani wody i biegnie nawet przez **próżnię**.'
    camera: [2.4, 4.8, 9.6]
    target: [0, -0.4, 0]
    state: { pokazE: true, pokazB: true }
  - title: Trzy kierunki
    text: 'Spójrz z ukosa. Pole elektryczne drga **pionowo**, pole magnetyczne drga **poziomo**, a cała fala biegnie **w poprzek obu kierunków** – tam, gdzie wskazuje limonkowa strzałka. Oba pola rosną i maleją w tym samym rytmie.'
    camera: [8.2, 3.0, 5.2]
    target: [0.4, -0.2, 0]
    state: { pokazE: true, pokazB: true }
  - title: Długość fali
    text: 'Odległość od jednego grzbietu do następnego to **długość fali**. Klamra jedzie razem z falą i cały czas obejmuje dokładnie jedną długość fali.'
    camera: [0, 0.9, 11.8]
    target: [0, -0.3, 0]
    state: { pokazE: true, pokazB: false, czestotliwosc: 0.8, klamra: true }
  - title: Szybsze drgania, krótsza fala
    text: 'Elektrony drgają teraz prawie dwa razy szybciej. Nowe fale są **krótsze**, ale biegną **tak samo szybko** jak stare – popatrz, jak jadą jedna za drugą. W próżni każda taka fala pędzi około 300 000 km na sekundę.'
    camera: [0, 0.9, 11.8]
    target: [0, -0.3, 0]
    state: { pokazE: true, pokazB: false, czestotliwosc: 1.5, klamra: true }
  - title: Antena odbiorcza
    text: 'Fala dociera do drugiego pręta. Jej pole elektryczne **szarpie elektronami** w górę i w dół – płynie prąd i lampka świeci. Tak odbiera radio, telefon i Wi-Fi. W oku jest podobnie: fala porusza ładunkami w cząsteczkach siatkówki.'
    focus: odbiornik
    camera: [1.6, 1.4, 6.6]
    target: [2.6, -0.4, 0]
    state: { pokazE: true, pokazB: true, nadajnik: true }
  - title: Wyłącz nadajnik
    text: 'Nadajnik milknie i elektrony w nim przestają drgać. Ale fala, która już wyszła, **biegnie dalej sama**. Lampka gaśnie dopiero wtedy, gdy minie ją ostatnia zmarszczka. **Twoja kolej:** włącz nadajnik i złap chwilę, w której fala dociera do odbiornika.'
    state: { nadajnik: false, pokazE: true, pokazB: true, czestotliwosc: 0.8 }
parts:
  - id: nadajnik
    name: Antena nadawcza
    text: Metalowy pręt i nadajnik, który rytmicznie przepycha w nim elektrony. Tak wysyłają fale maszty radiowe, telefony i routery Wi-Fi.
  - id: elektrony
    name: Drgające elektrony
    text: Ładunki ujemne, które kołyszą się w górę i w dół pręta. Każde ich szarpnięcie zmienia pole wokół anteny – i ta zmiana rusza w drogę.
  - id: pole-e
    name: Pole elektryczne
    text: Żółte strzałki pokazują, w którą stronę i jak mocno pole pchnęłoby ładunek dodatni w danym miejscu. W fali zwrot pola zmienia się raz po raz.
  - id: pole-b
    name: Pole magnetyczne
    text: Fioletowe strzałki. Pole magnetyczne drga **prostopadle** do elektrycznego i dokładnie w tym samym rytmie. Jednego bez drugiego w fali nie ma.
  - id: dlugosc-fali
    name: Długość fali
    text: Odległość między sąsiednimi grzbietami. Im szybciej drga ładunek, tym krótsza fala.
  - id: kierunek
    name: Kierunek biegu fali
    text: Fala biegnie od nadajnika, prostopadle do obu pól. Niesie **energię** – to dzięki niej świeci lampka odbiornika.
  - id: odbiornik
    name: Antena odbiorcza
    text: Drugi pręt z elektronami. Pole fali porusza nimi w rytmie nadajnika, więc w pręcie płynie prąd, który zapala lampkę.
```

```callout
kind: zapamietaj
title: Fala elektromagnetyczna w pigułce
text: 'W fali drgają **razem** dwa pola: elektryczne i magnetyczne. Są do siebie prostopadłe i oba są prostopadłe do kierunku, w którym fala biegnie. Fala niesie **energię** i rozchodzi się także w **próżni**.'
```

## Światło to właśnie taka fala

Szkocki fizyk **James Clerk Maxwell** około 1865 roku zebrał wszystko, co wiedziano o elektryczności i magnetyzmie, w kilka równań. Wynikało z nich, że zmiana pola może biec przez przestrzeń jako fala. Maxwell obliczył jej prędkość. Wyszło… 300 000 km/s.

Tyle samo, ile astronomowie zmierzyli wcześniej dla światła. To nie mógł być przypadek. Maxwell wyciągnął odważny wniosek: **światło jest falą elektromagnetyczną**.

Ponad dwadzieścia lat później, w 1887 roku, **Heinrich Hertz** wytworzył takie fale iskrą elektryczną i wykrył je po drugiej stronie pracowni. Były to pierwsze fale radiowe.

```callout
kind: ciekawostka
title: Skąd się bierze światło żarówki, ognia i Słońca?
text: 'Wszystko składa się z ładunków: elektronów i jąder atomowych. W gorącym ciele ładunki te bezładnie drgają – im wyższa temperatura, tym szybciej. A drgający ładunek wysyła falę elektromagnetyczną. Dlatego rozgrzany żarnik, płomień i Słońce świecą.'
```

## Pole a fala – co się właściwie przemieszcza?

To rozróżnienie jest kluczowe dla zrozumienia całej fizyki pola, więc zatrzymajmy się przy nim na chwilę.

```steps
title: Kiedy pole stoi, a kiedy biegnie fala?
steps:
  - icon: 🎈
    text: '**Naelektryzowany balon** ma wokół siebie pole elektryczne. Gdy balon leży spokojnie, pole **stoi w miejscu**. Nic z balonu nie wylatuje.'
  - icon: 🧲
    text: '**Magnes na lodówce** ma wokół siebie pole magnetyczne. Ono też stoi w miejscu. Magnes może tak wisieć sto lat – nie świeci i nie traci energii.'
  - icon: 〰️
    text: '**Drgający ładunek** bez przerwy zaburza pole wokół siebie. To zaburzenie odrywa się i biegnie w świat. To właśnie jest **fala elektromagnetyczna** – i ona unosi ze sobą **energię**.'
  - icon: 🌊
    text: '**Porównanie z jeziorem:** pole elektromagnetyczne jest jak **tafla jeziora** – istnieje zawsze, także gdy jest idealnie gładka. Fala (a więc i światło) to **zmarszczka**, która po tej tafli biegnie. Gdy zmarszczka mknie przez jezioro, woda nie płynie z brzegu na brzeg – przemieszcza się samo drganie i energia.'
  - title: Kluczowa różnica
    text: 'Z jeziorem jest jedna ważna różnica: pole nie jest zrobione z wody ani z żadnej substancji. Po prostu wypełnia przestrzeń – a światło to **biegnąca w nim zmarszczka** energii.'
done: Jasne!
```

Zmarszczkę, która biegnie, choć nic nie płynie z miejsca na miejsce, najłatwiej zobaczyć na długiej sprężynie – to ta sama idea co z taflą jeziora.

```scene
model: fizyka/fala-na-linie
title: Co biegnie, a co zostaje?
caption: Śledź niebieski zwój. Potem zabierz sprężynę i porównaj z falą elektromagnetyczną.
height: 420
params: { liczby: false }
controls:
  - { id: osrodek, label: Sprężyna (ośrodek), type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Garb biegnie
    text: Ręka rusza końcem długiej sprężyny w górę i w dół. Garb za garbem biegnie wzdłuż sprężyny – jak zmarszczka po tafli jeziora.
    focus: zrodlo
    camera: [-2.0, 1.8, 9.9]
    target: [-0.4, -0.12, 0]
    state: { rodzaj: poprzeczna, czestotliwosc: 1, amplituda: 30, osrodek: true, zwolnij: false }
  - title: Zwój zostaje na miejscu
    text: Śledź niebieski zwój. Podskakuje, ale zawsze wraca nad tę samą kreskę. Sprężyna nie płynie razem z falą – biegnie samo **drganie** i **energia**.
    focus: zwoj
    distance: 4.2
    state: { rodzaj: poprzeczna, osrodek: true, zwolnij: true }
  - title: Zabieramy sprężynę
    text: Ręka dalej drga, ale fala nie ma czym biec. Fala na sprężynie albo na wodzie potrzebuje **ośrodka**. Pole elektromagnetyczne nie jest zrobione z żadnej substancji – a jego zmarszczka, światło, biegnie także przez pustą przestrzeń.
    focus: zrodlo
    camera: [-2.0, 1.8, 9.9]
    target: [-0.4, -0.12, 0]
    state: { rodzaj: poprzeczna, osrodek: false, zwolnij: false }
parts:
  - id: zrodlo
    name: Ręka
    text: Porusza końcem sprężyny. Bez drgającego źródła nie ma fali – tak jak bez drgającego ładunku nie ma fali elektromagnetycznej.
  - id: sprezyna
    name: Sprężyna
    text: Zwoje przekazują sobie ruch – każdy ciągnie sąsiada. Na jeziorze robią to cząsteczki wody.
  - id: zwoj
    name: Jeden zwój
    text: Drga wokół jednego miejsca (niebieska kreska). Nie wędruje razem z falą.
```

```callout
kind: zapamietaj
title: Jedno zdanie do zapamiętania
text: '**Światło nie jest „osobną rzeczą” obok pola elektromagnetycznego.** Światło to **fala w polu elektromagnetycznym** – czyli biegnąca przez przestrzeń zmiana tego pola.'
```

## Doświadczenie do domu: trzask w radiu

Potrzebujesz: starego radia z zakresem fal średnich lub długich (AM), baterii 9 V i monety albo kawałka drutu.

1. Ustaw radio między stacjami, tak żeby było słychać tylko szum.
2. Tuż obok radia dotknij monetą na **ułamek sekundy** obu biegunów baterii naraz i od razu ją zabierz. (Nie trzymaj dłużej – bateria szybko się nagrzeje.)
3. Posłuchaj radia w chwili dotknięcia.

```reveal
title: Co słychać i dlaczego?
prompt: Radio trzeszczy dokładnie w chwili, gdy moneta dotyka baterii albo się od niej odrywa. Dlaczego?
hint: Co dzieje się z elektronami w monecie, gdy obwód nagle się zamyka albo przerywa?
answer: 'W chwili dotknięcia monetą obu biegunów elektrony w metalu gwałtownie ruszają, a w chwili oderwania – gwałtownie hamują. Ładunek, który **zmienia swój ruch**, wysyła falę elektromagnetyczną – dokładnie jak szarpnięty ładunek w scenie. Antena radia tę falę odbiera i słyszysz trzask. Tak samo, tylko za pomocą iskry, wytwarzał swoje fale Hertz.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Kiedy ładunek wysyła falę elektromagnetyczną?
    options:
      - text: gdy zmienia swój ruch, na przykład drga
        correct: true
      - text: zawsze, nawet gdy spoczywa
        feedback: Ładunek w spoczynku ma wokół siebie pole, ale to pole stoi w miejscu. Nic z niego nie ucieka.
      - text: tylko wtedy, gdy jest dodatni
        feedback: Znak ładunku nie ma znaczenia. Liczy się to, czy ładunek zmienia swój ruch.
  - question: Ładunek nagle się przesunął. Co dzieje się z jego polem daleko od niego?
    options:
      - text: Zmienia się dopiero po chwili – gdy doleci tam załamanie pola.
        correct: true
      - text: Zmienia się natychmiast w całej przestrzeni.
        feedback: Wiadomość o ruchu ładunku biegnie z prędkością światła. To bardzo szybko, ale nie natychmiast.
      - text: Nie zmienia się nigdy.
    explanation: Zmiana pola rozchodzi się z prędkością około 300 000 km/s.
  - question: Dlaczego fala elektromagnetyczna może biec przez próżnię?
    options:
      - text: Bo zmienne pole elektryczne i zmienne pole magnetyczne podtrzymują się nawzajem.
        correct: true
      - text: Bo w próżni jest rozrzedzone powietrze.
        feedback: W próżni nie ma powietrza. Fala elektromagnetyczna nie potrzebuje żadnego ośrodka.
      - text: Bo jest bardzo głośna.
        feedback: Głośność dotyczy dźwięku. Dźwięk w próżni się nie rozchodzi.
  - question: Które zdanie jest prawdziwe?
    options:
      - text: Światło to biegnąca zmiana pola elektromagnetycznego.
        correct: true
      - text: Magnes na lodówce cały czas wysyła światło, tylko słabe.
        feedback: Pole magnesu stoi w miejscu. Nic się w nim nie zmienia, więc nie powstaje fala.
      - text: Fale radiowe biegną wolniej niż światło, bo są dłuższe.
        feedback: W próżni wszystkie fale elektromagnetyczne biegną tak samo szybko.
  - question: Ładunek drga coraz szybciej. Co się dzieje z falą, którą wysyła?
    options:
      - text: Ma coraz krótszą długość, ale biegnie tak samo szybko.
        correct: true
      - text: Biegnie coraz szybciej.
        feedback: Prędkość fali w próżni jest zawsze taka sama. Zmienia się długość fali.
      - text: Nic się nie zmienia.
```

## Podsumowanie

- Ładunek, który **spoczywa**, ma wokół siebie pole, ale to pole stoi w miejscu.
- Ładunek, który **zmienia swój ruch**, wysyła w pole załamanie. Załamanie biegnie z prędkością światła: około **300 000 km/s**.
- Drgający ładunek wysyła załamania jedno za drugim – **falę elektromagnetyczną**. Pole elektryczne i magnetyczne drgają w niej razem i podtrzymują się nawzajem, więc fala biegnie także przez **próżnię**.
- **Światło jest falą elektromagnetyczną.** Wysyłają ją drgające ładunki w atomach.
- Warto wyraźnie odróżniać samo pole od fali: pole elektromagnetyczne jest w przestrzeni cały czas, a fala to dopiero **biegnąca zmiana** tego pola.
