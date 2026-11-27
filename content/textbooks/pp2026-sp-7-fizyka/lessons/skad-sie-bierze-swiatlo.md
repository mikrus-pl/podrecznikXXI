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

Słońce jest 150 milionów kilometrów stąd. Między nim a Ziemią jest prawie idealna **próżnia** — nie ma tam powietrza ani niczego innego.

Wiesz już, że fala na sznurze potrzebuje sznura, a dźwięk potrzebuje powietrza. W próżni dźwięku nie ma.

A jednak światło Słońca do nas dociera. **Co** właściwie leci przez tę pustkę? I w czym się rozchodzi, skoro tam nic nie ma?

Odpowiedź znasz z poprzedniej lekcji, tylko jeszcze o tym nie wiesz: w „pustej” przestrzeni jest **pole elektromagnetyczne**. Sprawdźmy, co się z nim dzieje, gdy ładunek się poruszy.

## Ładunek, który stoi, i ładunek szarpnięty

Przed Tobą jeden ładunek dodatni i jego pole. Tym razem rysujemy je **liniami**: linia pokazuje, w którą stronę pole pcha.

```scene
model: fizyka/drgajacy-ladunek
title: Ładunek i jego linie pola
caption: Przejdź przewodnik, a potem złap różowy ładunek i porusz nim w górę i w dół — najpierw powoli, potem gwałtownie.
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
    text: Przesuwamy ładunek w górę (w zwolnionym tempie). Blisko ładunku linie już „wiedzą”, gdzie on teraz jest. Daleko wciąż celują w **stare** miejsce. Pomiędzy powstaje **załamanie**.
    state: { przesun: true, zwolnij: true }
  - title: Wiadomość biegnie
    text: Ładunek wraca i znów wysyła załamanie. Limonkowy pierścień to jego czoło. Poza pierścieniem pole jeszcze „nie wie”, że ładunek się ruszył.
    state: { przesun: false, zwolnij: true }
  - title: Jak garb na sznurze
    text: Każda linia zachowuje się jak napięty sznurek przyczepiony do ładunku. Szarpnięcie biegnie po niej jak garb po sznurze. Tyle że tu nie ma żadnego sznurka — biegnie sama **zmiana pola**.
    state: { przesun: true, zwolnij: true }
  - title: Daleki ładunek
    text: Po prawej czeka drugi ładunek. Może się ruszać tylko w górę i w dół. Drgnie dopiero wtedy, gdy załamanie do niego dotrze. Żółta strzałka pokazuje pole, które nim wtedy szarpie.
    state: { odbiornik: true, przesun: false, zwolnij: true }
  - title: Rytmiczne drgania
    text: Teraz ładunek drga bez przerwy. Załamania wychodzą jedno za drugim, jak kręgi na wodzie. To jest **fala elektromagnetyczna**.
    state: { drgania: true, zwolnij: false, odbiornik: true, czestotliwosc: 1 }
  - title: Szybciej
    text: Szybsze drgania dają gęstsze zmarszczki, czyli krótszą długość fali. Biegną one jednak **dokładnie tak samo szybko** jak przedtem.
    state: { drgania: true, czestotliwosc: 1.6 }
  - title: Twoja kolej
    text: Złap różowy ładunek i porusz nim. Gdy ruszasz powoli, linie nadążają i prawie nic nie ucieka. Gdy szarpiesz — w świat biegnie fala.
    state: { drgania: false, zwolnij: false, odbiornik: true }
parts:
  - id: ladunek
    name: Ładunek
    text: Ładunek dodatni. Złap go i porusz nim w górę albo w dół. Fala powstaje tylko wtedy, gdy ładunek **zmienia** swój ruch — rusza, hamuje albo zawraca.
  - id: linie
    name: Linie pola
    text: Linie pola elektrycznego. Narysowaliśmy tylko te, które leżą w jednej płaszczyźnie. Naprawdę rozchodzą się we wszystkie strony.
  - id: odbiornik
    name: Daleki ładunek
    text: Drugi ładunek, daleko od pierwszego. Pole fali szarpie nim **z opóźnieniem** — tyle czasu fala potrzebuje na drogę.
```

```callout
kind: definicja
title: Fala elektromagnetyczna
text: '**Fala elektromagnetyczna** to zmiana pola elektromagnetycznego, która oderwała się od ładunku i biegnie przez przestrzeń. Wysyła ją ładunek, który **zmienia swój ruch** — na przykład drga.'
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: 'W modelu fala biegnie kilka kratek na sekundę, żeby dało się ją śledzić wzrokiem. Prawdziwa jest niewyobrażalnie szybsza. Linie narysowaliśmy tylko w jednej płaszczyźnie. Daleko od ładunku załamania linii są coraz większe — to **nie** znaczy, że fala rośnie. Linia pokazuje tylko kierunek pola, a siła pola fali z odległością maleje.'
```

## Z jaką prędkością biegnie wiadomość?

Załamanie w polu biegnie w próżni zawsze z tą samą prędkością: około **300 000 kilometrów na sekundę**. Nazywamy ją **prędkością światła**. Nic nie porusza się szybciej.

```steps
title: Jak szybko to jest?
steps:
  - icon: 🌍
    text: W ciągu jednej sekundy fala elektromagnetyczna mogłaby okrążyć Ziemię ponad **7 razy**.
  - icon: 🌙
    text: Z Księżyca na Ziemię leci około **1,3 sekundy**.
  - icon: ☀️
    text: Ze Słońca na Ziemię — około **8 minut**. Gdyby Słońce nagle zgasło, przez 8 minut nic byśmy o tym nie wiedzieli.
  - icon: 📱
    text: Sygnał z telefonu do masztu oddalonego o 3 km leci jedną stutysięczną sekundy.
  - title: Wniosek
    text: 'Pole nie zmienia się wszędzie naraz. Wiadomość o tym, że ładunek się ruszył, **musi dolecieć** — a leci z prędkością światła.'
done: Rozumiem!
```

## Dwa pola w jednej fali

W scenie wyżej widać tylko pole elektryczne. Z poprzedniej lekcji wiesz jednak, że **zmienne pole elektryczne wytwarza pole magnetyczne**, a zmienne magnetyczne — elektryczne.

W fali dzieje się to bez przerwy. Jedno pole podtrzymuje drugie i razem biegną naprzód. Dlatego fala elektromagnetyczna nie potrzebuje sznura, wody ani powietrza.

Zobacz to z bliska. Zamiast jednego ładunku mamy **antenę**: metalowy pręt, w którym elektrony przelewają się w górę i w dół.

```scene
model: fizyka/fala-elektromagnetyczna
title: "Fala z bliska: antena nadaje, antena odbiera"
caption: Przejdź kroki, a potem zmieniaj częstotliwość i wyłączaj nadajnik. Żółte strzałki to pole elektryczne, fioletowe — magnetyczne.
height: 500
controls:
  - { id: czestotliwosc, label: Częstotliwość drgań, type: slider, min: 0.4, max: 1.6, step: 0.1, value: 0.8 }
  - { id: pokazE, label: Pole elektryczne, type: toggle, value: true }
  - { id: pokazB, label: Pole magnetyczne, type: toggle, value: true }
  - { id: nadajnik, label: Nadajnik włączony, type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Antena nadawcza
    text: 'W metalowym pręcie są **elektrony**. Nadajnik przepycha je rytmicznie w górę i w dół. To nic innego jak **drgający ładunek** — tylko w wielu egzemplarzach naraz.'
    camera: [-2.3, 0.7, 5.3]
    target: [-3.5, -0.3, 0]
    state: { pokazE: false, pokazB: false, nadajnik: true, czestotliwosc: 0.8, zwolnij: false }
  - title: Zmarszczka pola elektrycznego
    text: 'Wokół elektronów jest **pole elektryczne** (żółte strzałki). Gdy elektrony drgają, pole przy antenie zwraca się raz w górę, raz w dół. Ta zmiana nie zostaje na miejscu — **odjeżdża** od anteny.'
    state: { pokazE: true, pokazB: false }
  - title: Pole magnetyczne idzie razem
    text: 'Zmienne pole elektryczne wytwarza **pole magnetyczne** (fioletowe), a zmienne magnetyczne — elektryczne. Jedno podtrzymuje drugie. Dlatego ta fala nie potrzebuje powietrza ani wody: biegnie nawet przez **próżnię**.'
    camera: [2.4, 4.8, 9.6]
    target: [0, -0.4, 0]
    state: { pokazE: true, pokazB: true }
  - title: Trzy kierunki
    text: 'Spójrz z ukosa. Pole elektryczne drga **pionowo**, magnetyczne **poziomo**, a fala biegnie **w poprzek obu** — tam, gdzie wskazuje limonkowa strzałka. Oba pola rosną i maleją razem.'
    camera: [8.2, 3.0, 5.2]
    target: [0.4, -0.2, 0]
    state: { pokazE: true, pokazB: true }
  - title: Długość fali
    text: 'Odległość od jednego grzbietu do następnego to **długość fali**. Klamra jedzie razem z falą i cały czas mieści dokładnie jedną falę.'
    camera: [0, 0.9, 11.8]
    target: [0, -0.3, 0]
    state: { pokazE: true, pokazB: false, czestotliwosc: 0.8, klamra: true }
  - title: Szybsze drgania, krótsza fala
    text: 'Elektrony drgają teraz prawie dwa razy szybciej. Nowe fale są **krótsze**, ale biegną **tak samo szybko** jak stare — popatrz, jak jadą jedna za drugą. W próżni każda taka fala pędzi około 300 000 km na sekundę.'
    camera: [0, 0.9, 11.8]
    target: [0, -0.3, 0]
    state: { pokazE: true, pokazB: false, czestotliwosc: 1.5, klamra: true }
  - title: Antena odbiorcza
    text: 'Fala dociera do drugiego pręta. Jej pole elektryczne **szarpie elektronami** w górę i w dół — płynie prąd i lampka świeci. Tak odbiera radio, telefon i Wi-Fi. W oku jest podobnie: fala porusza ładunkami w cząsteczkach siatkówki.'
    focus: odbiornik
    camera: [1.6, 1.4, 6.6]
    target: [2.6, -0.4, 0]
    state: { pokazE: true, pokazB: true, nadajnik: true }
  - title: Wyłącz nadajnik
    text: 'Nadajnik milknie, elektrony w nim stają. Ale fala, która już wyszła, **biegnie dalej sama**. Lampka gaśnie dopiero wtedy, gdy minie ją ostatnia zmarszczka. **Twoja kolej:** włącz nadajnik i złap chwilę, w której fala dociera do odbiornika.'
    state: { nadajnik: false, pokazE: true, pokazB: true, czestotliwosc: 0.8 }
parts:
  - id: nadajnik
    name: Antena nadawcza
    text: Metalowy pręt i nadajnik, który rytmicznie przepycha w nim elektrony. Tak wysyłają fale maszty radiowe, telefony i routery Wi-Fi.
  - id: elektrony
    name: Drgające elektrony
    text: Ładunki ujemne, które przelewają się w górę i w dół pręta. Każde ich szarpnięcie zmienia pole wokół anteny — i ta zmiana rusza w drogę.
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
    text: Fala biegnie od nadajnika, prostopadle do obu pól. Niesie **energię** — to dzięki niej świeci lampka odbiornika.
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
text: 'Wszystko składa się z ładunków: elektronów i jąder atomowych. W gorącym ciele ładunki te bezładnie drgają — im wyższa temperatura, tym szybciej. A drgający ładunek wysyła falę elektromagnetyczną. Dlatego rozgrzany żarnik, płomień i Słońce świecą.'
```

## Pole a fala — to nie to samo

To rozróżnienie jest bardzo ważne, więc zatrzymajmy się przy nim.

```steps
title: Kiedy pole, a kiedy fala?
steps:
  - icon: 🎈
    text: '**Naelektryzowany balon** ma wokół siebie pole elektryczne. Balon leży spokojnie, więc pole **stoi w miejscu**. Nic z balonu nie wylatuje.'
  - icon: 🧲
    text: '**Magnes na lodówce** ma wokół siebie pole magnetyczne. Też stoi w miejscu. Magnes może tak wisieć sto lat i nie traci energii.'
  - icon: 〰️
    text: '**Drgający ładunek** stale zmienia pole wokół siebie. Zmiana odrywa się i biegnie w świat. To już jest **fala** — i ona zabiera ze sobą energię.'
  - title: Porównanie
    text: 'Pole jest jak **powierzchnia jeziora**: jest zawsze, także gdy nic się nie dzieje. Fala elektromagnetyczna jest jak **zmarszczka** biegnąca po tym jeziorze. (Tyle że pole nie jest zrobione z wody ani z niczego innego — po prostu jest.)'
done: Jasne!
```

```callout
kind: zapamietaj
title: Jedno zdanie do zapamiętania
text: '**Światło to nie „pole” po prostu — światło to fala w polu elektromagnetycznym**, czyli biegnąca zmiana tego pola.'
```

## Doświadczenie do domu: trzask w radiu

Potrzebujesz: starego radia z falami AM (albo radia w starym telefonie), baterii 9 V i monety albo kawałka drutu.

1. Ustaw radio między stacjami, tak żeby było słychać tylko szum.
2. Tuż obok radia zewrzyj na **ułamek sekundy** oba bieguny baterii monetą i od razu ją zabierz. (Nie trzymaj dłużej — bateria się grzeje).
3. Posłuchaj radia w chwili dotknięcia.

```reveal
title: Co słychać i dlaczego?
prompt: Radio trzeszczy dokładnie w chwili, gdy moneta dotyka baterii albo się od niej odrywa. Dlaczego?
hint: Co dzieje się z elektronami w monecie, gdy obwód nagle się zamyka albo przerywa?
answer: 'W chwili zwarcia elektrony w monecie gwałtownie ruszają, a przy rozwarciu gwałtownie się zatrzymują. Ładunek, który **zmienia swój ruch**, wysyła falę elektromagnetyczną — dokładnie jak szarpnięty ładunek w scenie. Antena radia tę falę odbiera i słyszysz trzask. Tak samo, tylko iskrą, wytwarzał swoje fale Hertz.'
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
      - text: Zmienia się dopiero po chwili — gdy doleci tam załamanie pola.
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
- Drgający ładunek wysyła załamania jedno za drugim — **falę elektromagnetyczną**. Pole elektryczne i magnetyczne drgają w niej razem i podtrzymują się nawzajem, więc fala biegnie także przez **próżnię**.
- **Światło jest falą elektromagnetyczną.** Wysyłają ją drgające ładunki w atomach.
- Pole to nie fala: pole jest zawsze, a fala to **biegnąca zmiana** pola.
