---
title: "Cień i półcień"
requirements: ["IX.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz powstawanie cienia przy punktowym źródle światła i półcienia przy źródle rozciągłym lub wielu źródłach,'
  - 'narysujesz bieg promieni wyznaczających obszar cienia i półcienia za przeszkodą,'
  - 'wywnioskujesz na podstawie obserwacji cienia i oświetlonej strony przedmiotu, gdzie znajduje się źródło światła,'
  - 'opiszesz zaćmienie Słońca i zaćmienie Księżyca jako zjawiska cienia i półcienia.'
keywords: [cień, półcień, źródło punktowe, źródło rozciągłe, zaćmienie Słońca, zaćmienie Księżyca]
---

## Cztery cienie piłkarza i miękki brzeg dłoni

Obejrzyj kiedyś wieczorny mecz piłki nożnej na oświetlonym stadionie. Pod stopami każdego zawodnika widać nie jeden, ale aż **cztery** blade cienie rozchodzące się jak promienie gwiazdy! A teraz zrób prosty test w słoneczny dzień: zbliż dłoń na centymetr do asfaltu – jej cień ma bardzo ostrą, wyraźną krawędź. Unieś dłoń na metr nad ziemię – brzeg cienia robi się rozmyty, miękki i szary.

Skąd biorą się te różnice? Wszystko wynika z jednej zasady, którą już znasz: **światło w jednorodnym ośrodku biegnie prosto**.

## Małe źródło światła i ostry cień

Wyobraź sobie ciemny pokój, białą ścianę, nieprzezroczystą piłkę i bardzo małe źródło światła – na przykład pojedynczą diodę latarki w smartfonie. Takie źródło, którego rozmiary są malutkie w porównaniu z przeszkodą i odległościami, nazywamy **źródłem punktowym**.

Promienie wybiegają ze źródła we wszystkie strony po liniach prostych. Część z nich mija piłkę i oświetla ścianę, ale część uderza w piłkę i zostaje zatrzymana. Ponieważ światło nie potrafi skręcić za przeszkodę, za piłką tworzy się ciemny obszar.

```scene
model: fizyka/cien-i-polcien
title: Lampka, piłka i ściana
caption: 'Widok z góry. Lampka stoi 2 m od ściany, piłka ma średnicę 20 cm. Pasek nad ścianą pokazuje, ile światła dociera do każdego jej miejsca. Przeciągnij piłkę bliżej lampki albo bliżej ściany.'
height: 460
params: { tryb: cien, dwie: false, zrodlo: 0 }
controls:
  - { id: odleglosc, label: Odległość piłki od lampki, type: slider, min: 0.3, max: 1.9, step: 0.1, value: 1, unit: m }
  - { id: promienie, label: Promienie skrajne, type: toggle, value: true }
steps:
  - title: Punktowe źródło
    text: Mała lampka świeci we wszystkie strony. Za piłką na ścianie powstaje ciemny obszar z **ostrą** krawędzią.
    state: { odleglosc: 1, promienie: false }
  - title: Promienie skrajne
    text: Dwa promienie ledwie muskają brzegi piłki. Między nimi nie dociera żadne światło – to **cień**. Ma on 40 cm, choć piłka ma tylko 20 cm.
    state: { odleglosc: 1, promienie: true }
  - title: Piłka bliżej lampki
    text: Piłka stoi 0,4 m od lampki. Promienie skrajne rozchylają się pod dużym kątem i cień rośnie aż do 103 cm.
    state: { odleglosc: 0.4, promienie: true }
  - title: Piłka przy ścianie
    text: Piłka prawie dotyka ściany. Cień ma 21 cm – niewiele więcej niż sama piłka.
    state: { odleglosc: 1.9, promienie: true }
  - title: Twoja kolej
    text: Przeciągnij piłkę na 1,5 m od lampki, a potem na 1 m i 0,4 m. Ustaw te cienie od najmniejszego do największego.
    state: { odleglosc: 1.5, promienie: true }
parts:
  - id: lampa
    name: Źródło punktowe
    text: Lampka tak mała w porównaniu z piłką i odległościami, że traktujemy ją jak punkt.
  - id: pilka
    name: Przeszkoda
    text: Nieprzezroczysta piłka zatrzymuje promienie, które w nią trafią. Przeciągnij ją w górę albo w dół.
  - id: promienie
    name: Promienie skrajne
    text: Promienie styczne do brzegów piłki. Wyznaczają, dokąd sięga cień.
  - id: cien
    name: Cień
    text: Obszar za piłką, do którego nie dociera żaden promień z lampki. Na ścianie zaznaczony limonkową kreską.
  - id: sciana
    name: Ściana
    text: Pasek nad ścianą pokazuje jej jasność – im jaśniejszy, tym więcej światła dociera w to miejsce.
```

```callout
kind: definicja
title: Cień (cień całkowity)
text: '**Cień** to obszar przestrzeni za nieprzezroczystą przeszkodą, do którego **nie dociera żaden promień światła** z danego źródła.'
```

Jak wyznaczyć na rysunku dokładnie, dokąd sięga cień? Wystarczy narysować od punktowego źródła dwa **promienie skrajne**, które ledwie muskają górny i dolny brzeg przeszkody:
- poza tymi promieniami światło swobodnie pada na ścianę,
- dokładnie między nimi leży ostry, jednolity **cień**.

Zauważ jeszcze jedną rzecz: gdy przesuniesz dłoń **bliżej latarki**, promienie skrajne rozchylają się pod znacznie większym kątem i cień na ścianie rośnie do gigantycznych rozmiarów! Gdy odsuniesz dłoń bliżej ściany, cień maleje i zbliża się do prawdziwego rozmiaru dłoni. Na tej prostej geometrii opiera się cały teatr cieni.

## Dwie lampy i duże źródło: skąd bierze się półcień?

Co się stanie, gdy obok pierwszej małej lampki zapalisz **drugą** – kilka centymetrów dalej? Prześledźmy to krok po kroku!

```scene
model: fizyka/cien-i-polcien
title: Dwie lampki i duże źródło
caption: 'Widok z góry. Lampki A i B stoją 30 cm od siebie. Włączaj je i wyłączaj, zmieniaj wielkość źródła i odległość piłki. Kliny za piłką to cienie rzucane przez poszczególne punkty źródła – tam, gdzie nakładają się wszystkie, jest cień.'
height: 460
params: { tryb: cien }
controls:
  - { id: dwie, label: Dwie lampki (A i B), type: toggle, value: true }
  - { id: lampaA, label: Lampka A, type: toggle, value: true }
  - { id: lampaB, label: Lampka B, type: toggle, value: true }
  - { id: zrodlo, label: Wielkość źródła, type: slider, min: 0, max: 40, step: 2, value: 0, unit: cm }
  - { id: odleglosc, label: Odległość piłki od lampek, type: slider, min: 0.3, max: 1.9, step: 0.1, value: 1, unit: m }
  - { id: promienie, label: Promienie skrajne, type: toggle, value: true }
steps:
  - title: Świeci tylko lampka A
    text: Lewa lampka A rzuca jeden ostry cień, przesunięty w prawo.
    state: { dwie: true, lampaA: true, lampaB: false, zrodlo: 0, odleglosc: 1, promienie: true }
  - title: Włączamy lampkę B
    text: Prawa lampka B rzuca swój cień, przesunięty w lewo (jej promienie są przerywane). Oba cienie częściowo się nakładają.
    state: { dwie: true, lampaA: true, lampaB: true, zrodlo: 0, odleglosc: 1 }
  - title: Środek – cień
    text: W środkowej strefie piłka zasłania **obie** lampki naraz. Nie dociera tam żaden promień – to cień. Ma tylko 10 cm.
    focus: cien
    state: { dwie: true, lampaA: true, lampaB: true }
  - title: Boki – półcień
    text: Po bokach piłka zasłania tylko jedną lampkę, a światło z drugiej dociera. Te szare pasy po 31 cm to **półcień**.
    focus: polcien
    state: { dwie: true, lampaA: true, lampaB: true }
  - title: Jedno duże źródło
    text: 'Zamiast dwóch lampek – jedna szeroka na 30 cm. Działa jak mnóstwo maleńkich lampek obok siebie: ich cienie przesuwają się po trochu, więc półcień jaśnieje płynnie, bez schodków.'
    state: { dwie: false, zrodlo: 30, odleglosc: 1, promienie: true }
  - title: Sam półcień
    text: Źródło ma 40 cm, a piłka stoi 0,5 m od niego – daleko od ściany. Żadne miejsce ściany nie jest zasłonięte od całego źródła naraz. Cienia nie ma, jest tylko szeroki półcień.
    state: { dwie: false, zrodlo: 40, odleglosc: 0.5, promienie: true }
  - title: Twoja kolej
    text: Włącz obie lampki i przewidź, co się stanie po wyłączeniu lampki B. Potem ją wyłącz i sprawdź.
    state: { dwie: true, lampaA: true, lampaB: true, zrodlo: 0, odleglosc: 1, promienie: false }
parts:
  - id: lampa
    name: Źródła światła
    text: Dwie małe lampki A i B albo jedno duże źródło. Każdy punkt źródła rzuca za piłką własny cień.
  - id: pilka
    name: Piłka
    text: Przeciągnij ją bliżej źródła albo bliżej ściany i patrz, jak zmienia się cień i półcień.
  - id: cien
    name: Cień
    text: Tu piłka zasłania **całe** źródło (obie lampki). Na ścianie – limonkowa kreska.
  - id: polcien
    name: Półcień
    text: Tu piłka zasłania tylko **część** źródła. Jest jaśniej niż w cieniu, ale ciemniej niż w pełnym świetle. Na ścianie – szara przerywana kreska.
  - id: promienie
    name: Promienie skrajne
    text: Styczne do piłki, poprowadzone od skrajnych punktów każdego źródła. Linie ciągłe biegną od lampki A, przerywane – od lampki B.
```

```steps
title: Jak powstaje półcień?
steps:
  - icon: 💡
    title: Świeci tylko lewa lampka (A)
    text: Za piłką na ścianie powstaje jeden ciemny, ostry cień przesunięty lekko w prawo.
  - icon: 🔦
    title: Włączamy prawą lampkę (B)
    text: Druga lampka rzuca swój własny cień – przesunięty lekko w lewo. Oba cienie częściowo się na siebie nakładają!
  - icon: 🌑
    title: Środek – cień całkowity
    text: W środkowej strefie piłka zasłania **obie** lampki naraz. Nie dociera tam żaden promień – to najciemniejszy **cień właściwy**.
  - icon: 🌗
    title: Boki – strefy półcienia
    text: Po lewej i prawej stronie od środka piłka zasłania tylko jedną lampkę, a światło z drugiej bez przeszkód tam dociera. Te szare, częściowo oświetlone obszary to **półcień**.
  - icon: ☀️
    title: A gdy źródło jest duże (rozciągłe)?
    text: Duża mleczna żarówka, długi świetlik albo tarcza Słońca działają jak tysiące maleńkich lampek ustawionych jedna przy drugiej! Ich cienie lekko się przesuwają i nakładają – dlatego wokół ciemnego cienia powstaje miękki, płynny **półcień**.
done: Widzę różnicę między cieniem a półcieniem!
```

```callout
kind: definicja
title: Półcień
text: '**Półcień** to obszar przestrzeni, do którego dociera światło tylko z **części** źródła rozciągłego (albo tylko z niektórych źródeł, gdy jest ich więcej niż jedno). Jest jaśniejszy od cienia całkowitego, ale ciemniejszy od obszaru w pełni oświetlonego.'
```

Porównajmy oba przypadki w jednej tabeli.

| Cecha | Źródło punktowe (małe) | Źródło rozciągłe (duże) lub kilka źródeł |
| --- | --- | --- |
| Co powstaje za przeszkodą? | Wyłącznie ostry cień całkowity | Cień właściwy otoczony półcieniem (a bardzo daleko od małej przeszkody – sam półcień) |
| Krawędź cienia na ekranie | Wyraźna i ostra | Miękka, rozmyta (lub kilka wyraźnych szarych cieni przy kilku osobnych lampach) |
| Przykłady z życia | Mała dioda LED w ciemnym pokoju, żarówka punktowa | Słońce (ma sporą tarczę na niebie), duża lampa z kloszem, 4 reflektory na stadionie |

```callout
kind: ciekawostka
title: Dlaczego na sali operacyjnej nie ma ostrych cieni?
text: 'Gdy chirurg pochyla się nad pacjentem, jego głowa i dłonie przy zwykłej żarówce rzucałyby na pole operacji czarny cień. Dlatego nad stołem operacyjnym wisi ogromna **lampa bezcieniowa** – szeroka czasza z dziesiątkami świateł ułożonych w pierścień. Kiedy dłoń zasłoni część diod, światło z pozostałych nadal dociera z boku i praktycznie usuwa głęboki cień!'
```

## Detektyw cienia: gdzie znajduje się źródło światła?

Cień i oświetlona strona przedmiotu to doskonałe poszlaki! Wystarczy rzut oka na rysunek albo fotografię, żeby odgadnąć, gdzie dokładnie znajduje się źródło światła – nawet jeśli w ogóle nie ma go w kadrze.

Kieruj się trzema prostymi regułami detektywa:
1. **Kierunek:** źródło światła, przeszkoda i jej cień leżą na jednej linii prostej. Jeśli prawa strona budynku jest jasna, a cień pada w lewo, źródło światła jest po **prawej** stronie.
2. **Wysokość:** im **wyżej** znajduje się źródło światła, tym **krótszy** cień rzuca pionowy słupek. W samo południe, gdy Słońce jest wysoko, cienie są najkrótsze; rano i późnym popołudniem, gdy Słońce wisi nisko nad horyzontem, cienie rozciągają się na wiele metrów!
3. **Ostrość krawędzi i liczba cieni:** ostry, pojedynczy cień zdradza jedno małe źródło (np. mocne słońce lub pojedynczą latarnię); kilka rozchodzących się półcieni oznacza kilka lamp w różnych miejscach.

## Kosmiczna gra cienia: zaćmienie Słońca i Księżyca

Najbardziej spektakularny teatr cienia i półcienia rozgrywa się w kosmosie. Słońce jest ogromnym, rozciągłym źródłem światła, więc zarówno Ziemia, jak i Księżyc ciągną za sobą długi stożek **cienia całkowitego** otoczony szerokim pasem **półcienia**.

```scene
model: fizyka/cien-i-polcien
title: Cień Księżyca i cień Ziemi
caption: 'Widok z boku, bez zachowania skali: naprawdę Słońce jest dużo większe i dużo dalej. Wybierz zaćmienie i przesuwaj Księżyc. Okienko pokazuje, co widać wtedy z Ziemi.'
height: 460
params: { tryb: zacmienie }
controls:
  - id: zacmienie
    label: Zaćmienie
    type: choice
    options: [{ value: slonca, label: Słońca }, { value: ksiezyca, label: Księżyca }]
    value: slonca
  - { id: ksiezyc, label: Położenie Księżyca, type: slider, min: -100, max: 100, step: 1, value: 0 }
  - { id: promienie, label: Promienie skrajne, type: toggle, value: true }
steps:
  - title: Księżyc między Słońcem a Ziemią
    text: Słońce to ogromne źródło rozciągłe. Księżyc ciągnie za sobą ciemny stożek **cienia** i szeroki pas **półcienia**.
    state: { zacmienie: slonca, ksiezyc: 0, promienie: true }
  - title: Wąski cień na Ziemi
    text: Stożek cienia Księżyca ledwie sięga Ziemi. Kto stoi w tym wąskim pasie, widzi **całkowite zaćmienie Słońca** – Księżyc zakrywa całą tarczę.
    state: { zacmienie: slonca, ksiezyc: 0 }
  - title: W półcieniu
    text: Księżyc przesunął się trochę. Obserwator jest teraz w półcieniu i widzi **częściowe zaćmienie** – Słońce jak nadgryzione jabłko.
    state: { zacmienie: slonca, ksiezyc: 25 }
  - title: Cień mija Ziemię
    text: Gdy Księżyc nie stoi dokładnie na linii Słońce–Ziemia, jego cień i półcień mijają obserwatora. Zaćmienia nie ma.
    state: { zacmienie: slonca, ksiezyc: 60 }
  - title: Ziemia między Słońcem a Księżycem
    text: Teraz to Ziemia rzuca cień. Jest dużo większa od Księżyca, więc jej cień jest szeroki i cały Księżyc mieści się w nim – to **całkowite zaćmienie Księżyca**.
    state: { zacmienie: ksiezyca, ksiezyc: 0 }
  - title: Częściowe zaćmienie Księżyca
    text: Księżyc jest tylko częściowo w cieniu Ziemi. Na jego tarczę nachodzi ciemny łuk – to brzeg cienia Ziemi.
    state: { zacmienie: ksiezyca, ksiezyc: 25 }
  - title: Twoja kolej
    text: Przesuwaj Księżyc suwakiem w obu zaćmieniach. Gdzie trzeba stać na Ziemi, żeby zobaczyć całkowite zaćmienie Słońca?
    state: { zacmienie: slonca, ksiezyc: 0 }
parts:
  - id: slonce
    name: Słońce
    text: Źródło rozciągłe – dlatego za Księżycem i za Ziemią powstaje i cień, i półcień.
  - id: ksiezyc
    name: Księżyc
    text: Ciało oświetlone. W zaćmieniu Słońca jest przeszkodą, w zaćmieniu Księżyca – „ekranem”, na który pada cień Ziemi.
  - id: ziemia
    name: Ziemia
    text: W zaćmieniu Słońca na jej powierzchnię pada cień Księżyca. W zaćmieniu Księżyca sama jest przeszkodą.
  - id: cien
    name: Cień
    text: Stożek między stycznymi zewnętrznymi (linie ciągłe). Tu przeszkoda zasłania całą tarczę Słońca.
  - id: polcien
    name: Półcień
    text: Obszar między liniami ciągłymi a przerywanymi. Tu przeszkoda zasłania tylko część tarczy Słońca.
  - id: widok
    name: Widok z Ziemi
    text: Co widzi obserwator – limonkowa kropka na Ziemi (zaćmienie Słońca) albo każdy, kto patrzy w nocy na Księżyc (zaćmienie Księżyca).
```

- **Zaćmienie Słońca** następuje wtedy, gdy **Księżyc** znajdzie się dokładnie między Słońcem a Ziemią (podczas nowiu). Księżyc rzuca swój cień na powierzchnię Ziemi!
  - Osoby znajdujące się w wąskim pasie **cienia całkowitego** (ma on średnicę najwyżej ok. 270 km) widzą **całkowite zaćmienie Słońca** – w środku dnia robi się ciemno jak o zmierzchu i widać gwiazdy!
  - Osoby znajdujące się w szerokim pasie **półcienia** widzą **częściowe zaćmienie Słońca** – tarcza Słońca wygląda jak nadgryzione jabłko.
- **Zaćmienie Księżyca** następuje wtedy, gdy **Ziemia** znajdzie się między Słońcem a Księżycem (podczas pełni) i Księżyc wchodzi w ogromny cień Ziemi. Ponieważ Ziemia jest dużo większa od Księżyca, potrafi go całkowicie schować w swoim cieniu nawet na ponad godzinę – i zjawisko widać z całej nocnej półkuli Ziemi naraz!

```callout
kind: uwaga
title: Bezpieczeństwo podczas zaćmienia Słońca!
text: 'Nigdy nie patrz bezpośrednio w Słońce gołym okiem, przez zwykłe okulary przeciwsłoneczne ani tym bardziej przez lornetkę! Nawet podczas częściowego zaćmienia promieniowanie słoneczne może trwale uszkodzić wzrok. Do obserwacji służą wyłącznie specjalne okulary z certyfikowanym filtrem słonecznym albo rzutowanie obrazu przez mały otworek na kartkę (poznasz tę metodę w lekcji o camerze obscurze).'
```

## Zagadki detektywistyczne i ćwiczenia

```order
task: Ustaw wielkość cienia piłki rzucanego na ścianę – od NAJMNIEJSZEGO do NAJWIĘKSZEGO. Punktowa latarka stoi 2 m od ściany.
items:
  - Piłka dotyka ściany (2 m od latarki)
  - Piłka znajduje się 1,5 m od latarki (0,5 m od ściany)
  - Piłka stoi dokładnie w połowie drogi (1 m od latarki)
  - Piłka znajduje się 0,4 m od latarki (1,6 m od ściany)
```

```reveal
title: Zagadka detektywa 1 – która godzina na zdjęciu?
prompt: 'Na zdjęciu zrobionym latem w Polsce cienie drzew w parku są bardzo długie i wszystkie wskazują dokładnie na zachód. O jakiej porze dnia zrobiono to zdjęcie: wczesnym rankiem, w południe czy późnym popołudniem?'
hint: Źródło światła zawsze leży po przeciwnej stronie drzewa niż jego cień. A co mówią bardzo długie cienie o wysokości Słońca?
answer: 'Zdjęcie zrobiono **wczesnym rankiem**! Skoro cienie padają na zachód, Słońce musi świecić od **wschodu**. Bardzo długie cienie zdradzają dodatkowo, że Słońce jest jeszcze bardzo nisko nad horyzontem – krótko po wschodzie.'
```

```reveal
title: Zagadka detektywa 2 – znikający półcień
prompt: 'Piłka stoi przed ekranem oświetlona dwiema małymi latarkami: lewą i prawą. Na ekranie widać ciemny środkowy obszar (cień) oraz dwa szare półcienie po bokach. Co zmieni się na ekranie w chwili, gdy wyłączysz prawą latarkę?'
hint: Pomyśl, którą strefę oświetlała prawa latarka, a którą wciąż oświetla lewa!
answer: 'Zostaje tylko jedna, lewa latarka. Obszar, do którego wcześniej docierało światło **tylko** z prawej latarki (prawy półcień), staje się teraz zupełnie ciemny i łączy się ze środkiem w jeden większy, ostry **cień całkowity**! Natomiast lewy półcień (oświetlany przez lewą latarkę) znika, bo staje się tak samo jasny jak reszta oświetlonego ekranu.'
```

```reveal
title: Zagadka kosmiczna – dlaczego zaćmienie Słońca jest tak rzadkie w jednym mieście?
prompt: 'Zaćmienie Księżyca można obejrzeć z Polski co kilka lat, natomiast na całkowite zaćmienie Słońca w tym samym mieście czeka się średnio kilkaset lat. Jak wyjaśnisz tę różnicę za pomocą geometrii cienia?'
hint: Porównaj rozmiar Ziemi i rozmiar Księżyca!
answer: 'Księżyc jest niemal cztery razy mniejszy od Ziemi, więc stożek jego cienia całkowitego ledwie sięga powierzchni Ziemi i ma na niej szerokość najwyżej około 270 km. Żeby zobaczyć całkowite zaćmienie Słońca, trzeba znaleźć się dokładnie w tym wąskim pasie! Tymczasem Ziemia jest znacznie większa i rzuca szeroki cień, w którym cały Księżyc mieści się bez trudu – a gdy Księżyc ciemnieje, widać to jednocześnie z całej nocnej połowy Ziemi.'
```

## Sprawdź się

```quiz
title: Sprawdź się – cień i półcień
questions:
  - question: Jak powstaje cień całkowity za nieprzezroczystą przeszkodą?
    options:
      - text: Przeszkoda zatrzymuje biegnące prosto promienie, więc za nią istnieje obszar, dokąd nie dociera żaden promień ze źródła.
        correct: true
      - text: Przeszkoda wysyła w tył ciemne promienie pochłaniające światło na ścianie.
        feedback: Cień nie jest „czymś wysyłanym” – to po prostu brak światła w danym obszarze.
      - text: Światło omija przeszkodę i zbiera się wyłącznie na jej krawędziach.
        feedback: W jednorodnym ośrodku światło biegnie prosto, nie omija dużych przeszkód.
  - question: Kiedy za przeszkodą powstaje oprócz cienia także wyraźny półcień?
    options:
      - text: Gdy źródło światła jest duże (rozciągłe) albo gdy świeci kilka źródeł z różnych miejsc.
        correct: true
      - text: Wyłącznie wtedy, gdy źródło światła jest idealnie punktowe.
        feedback: Punktowe źródło daje ostry cień bez półcienia!
      - text: Tylko wtedy, gdy przeszkoda jest przezroczysta jak szkło.
        feedback: Przez przezroczystą przeszkodę światło przechodzi – półcień tworzy się za przeszkodą nieprzezroczystą przy rozciągłym lub wielopunktowym źródle.
  - question: Co stanie się z cieniem dłoni na ścianie, gdy przysuniesz dłoń bliżej punktowej latarki?
    options:
      - text: Cień stanie się większy.
        correct: true
      - text: Cień stanie się mniejszy.
        feedback: 'Sprawdź bieg skrajnych promieni: im bliżej źródła jest dłoń, tym szerszy kąt zasłania!'
      - text: Wielkość cienia się nie zmieni.
        feedback: Promienie z latarki są rozbieżne, więc położenie dłoni mocno wpływa na rozmiar cienia.
  - question: W południe cień drzewa jest krótki, a wieczorem – bardzo długi. Z czego to wynika?
    options:
      - text: Wieczorem Słońce znajduje się znacznie niżej nad horyzontem niż w południe.
        correct: true
      - text: Wieczorem Słońce świeci słabiej, więc cień się wydłuża.
        feedback: Jasność źródła nie zmienia długości cienia – decyduje wyłącznie kąt padania promieni!
      - text: Drzewo w ciągu dnia pochłania więcej światła.
        feedback: O długości cienia decyduje geometria – położenie źródła światła względem przeszkody.
  - question: Jakie jest ustawienie ciał niebieskich podczas zaćmienia Słońca?
    options:
      - text: Słońce – Księżyc – Ziemia (Księżyc rzuca cień na Ziemię).
        correct: true
      - text: Słońce – Ziemia – Księżyc (Ziemia rzuca cień na Księżyc).
        feedback: Takie ustawienie daje zaćmienie Księżyca, a nie Słońca!
      - text: Księżyc – Słońce – Ziemia.
        feedback: Księżyc krąży bardzo blisko Ziemi, nie może znaleźć się po drugiej stronie Słońca.
```

## Podsumowanie

- **Cień** to obszar, do którego nie dociera żaden promień ze źródła światła; powstaje dlatego, że światło biegnie prosto.
- **Źródło punktowe** (małe) daje ostry cień; **źródło rozciągłe** (duże) albo **kilka źródeł** tworzy dodatkowo **półcień** – strefę oświetloną tylko przez część źródła.
- Źródło światła, przeszkoda i jej cień leżą na jednej linii prostej; im wyżej źródło, tym krótszy cień.
- Przysuwanie przeszkody bliżej punktowego źródła **powiększa** cień na ekranie.
- **Zaćmienie Słońca** (cień Księżyca na Ziemi) i **zaćmienie Księżyca** (Księżyc w cieniu Ziemi) to wielkoskalowe zjawiska cienia i półcienia.
