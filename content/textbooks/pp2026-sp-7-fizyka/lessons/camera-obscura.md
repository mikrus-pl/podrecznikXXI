---
title: "Camera obscura: pudełko, które rysuje światłem"
requirements: ["2.7", "2.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, rysując bieg promieni, jak powstaje odwrócony obraz w camerze obscurze,'
  - 'odróżnisz obraz rzeczywisty (na matówce camery obscury) od obrazu pozornego (w płaskim lustrze),'
  - 'przewidzisz, jak zmiana wielkości otworka wpływa na jasność i ostrość obrazu,'
  - 'zbudujesz prostą kamerę otworkową z pudełka lub tuby i zbadasz jej działanie.'
keywords: [camera obscura, ciemnia optyczna, kamera otworkowa, obraz rzeczywisty, obraz odwrócony, matówka]
---

## Żywy film na ścianie ciemnego pokoju

Wyobraź sobie słoneczny dzień. Wchodzisz do pokoju, w którym szczelnie zasłonięto okna, zostawiając w okiennicy jedną jedyną małą dziurkę wielkości małego palca. Gdy oczy przyzwyczają się do ciemności, na przeciwległej białej ścianie pojawia się coś niesamowitego: kolorowy, ruchomy obraz ulicy za oknem! Jadą auta, kołyszą się drzewa, idą przechodnie – tylko **cały świat stoi do góry nogami**!

W środku nie ma żadnej soczewki, żadnego lustra, żadnego ekranu ani elektroniki. Jest tylko ciemne pomieszczenie i malutki otwór. Tak działa **camera obscura** – po łacinie dosłownie **„ciemna komnata”**. To właśnie od niej pochodzi współczesne słowo **kamera**!

## Od starożytnych uczonych do aparatu fotograficznego

Zjawisko ciemni optycznej fascynowało ludzi od ponad dwóch tysięcy lat – i odegrało ogromną rolę w historii fizyki, malarstwa i fotografii.

```timeline
title: Historia camery obscury
events:
  - year: -400
    label: 'Mozi i Arystoteles'
    text: 'Chiński myśliciel Mozi (ok. 400 r. p.n.e.), a nieco później grecki filozof Arystoteles opisują, że światło wpadające przez mały otwór tworzy odwrócony obraz. Arystoteles zauważa nawet, że podczas zaćmienia Słońca szczeliny między liśćmi drzew rzucają na ziemię dziesiątki maleńkich „rogalików”!'
  - year: 1021
    label: 'Ibn al-Hajsam (Alhazen)'
    text: 'Arabski uczony w przełomowej „Księdze optyki” buduje ciemnię optyczną z pięcioma świecami. Pokazuje, że światło każdej świecy biegnie prosto przez otworek na właściwe miejsce ściany – obalając tym samym mit o promieniach wychodzących z oczu!'
  - year: 1500
    label: 'Leonardo da Vinci i malarze renesansu'
    text: 'Leonardo da Vinci dokładnie opisuje działanie camery obscury i porównuje ją do ludzkiego oka. Przenośne drewniane skrzynki z matówką pomagają malarzom (m.in. Canalettowi i Vermeerowi) uchwycić idealną perspektywę miast i wnętrz.'
  - year: 1826
    label: 'Pierwsza fotografia'
    text: 'Francuski wynalazca Nicéphore Niépce umieszcza na tylnej ściance ciemni płytkę pokrytą substancją wrażliwą na światło i utrwala pierwszy w historii widok z okna. Camera obscura zamienia się w aparat fotograficzny!'
```

## Jak to działa? Bieg promieni przez mały otworek

Zacznijmy od sprytnego pytania: **dlaczego na zwykłej białej ścianie przed otwartym oknem NIE widać obrazu drzewa rosnącego na podwórku?**

Odpowiedź jest zaskakująco prosta! Z każdego punktu drzewa (z zielonej korony, brązowego pnia, z nieba nad nim) promienie biegną we wszystkie strony. Gdy okno jest szeroko otwarte, do **każdego** punktu ściany docierają naraz promienie ze wszystkich miejsc za oknem – zielone, brązowe i niebieskie mieszają się ze sobą i tworzą zwykłą jasną plamę.

```scene
model: fizyka/camera-obscura
title: Bieg promieni przez otworek
caption: 'Widok z boku i okienko z obrazem na matówce. Żółte promienie biegną od czubka płomienia, fioletowe – od podstawy świeczki. Przeciągnij świeczkę bliżej albo dalej od otworka.'
height: 460
params: { otworek: 1, otworki: 1 }
controls:
  - { id: odleglosc, label: Odległość świeczki od otworka, type: slider, min: 15, max: 50, step: 1, value: 40, unit: cm }
  - { id: promienie, label: Promienie, type: toggle, value: true }
steps:
  - title: Pudełko z otworkiem
    text: Świeczka stoi 40 cm przed pudełkiem. W przedniej ściance jest otworek o średnicy 1 mm, a z tyłu – półprzezroczysta **matówka**.
    state: { odleglosc: 40, promienie: false, pokaz: oba }
  - title: Z czubka płomienia
    text: Z czubka płomienia przez otworek przechodzi tylko wąziutka wiązka. Biegnie prosto **w dół** i trafia w dolną część matówki.
    state: { odleglosc: 40, promienie: true, pokaz: gora }
  - title: Z podstawy świeczki
    text: Z podstawy świeczki wiązka biegnie przez otworek prosto **w górę** i trafia w górną część matówki.
    state: { promienie: true, pokaz: dol }
  - title: Obraz odwrócony
    text: Każdy punkt świeczki rysuje na matówce własną kropkę. Razem tworzą obraz **odwrócony** do góry nogami. Promienie naprawdę padają na matówkę, więc to obraz **rzeczywisty**.
    state: { promienie: true, pokaz: oba }
  - title: Świeczka bliżej
    text: Świeczka stoi teraz 20 cm od otworka. Obraz ma 7,5 cm wysokości – dwa razy więcej niż przy 40 cm (3,75 cm).
    state: { odleglosc: 20, promienie: true, pokaz: oba }
  - title: Twoja kolej
    text: Przeciągnij świeczkę i sprawdź, przy jakiej odległości obraz ma tyle samo centymetrów co świeczka (10 cm).
    state: { odleglosc: 40, promienie: true, pokaz: oba }
parts:
  - id: swieczka
    name: Świeczka (przedmiot)
    text: Ma 10 cm od podstawy do czubka płomienia. Z każdego jej punktu światło biegnie we wszystkie strony. Przeciągnij ją.
  - id: otworek
    name: Otworek
    text: Przepuszcza z każdego punktu świeczki tylko wąską wiązkę – „strażnik porządku”.
  - id: promienie
    name: Promienie
    text: Biegną po liniach prostych i krzyżują się w otworku. Dlatego to, co było na górze, trafia na dół matówki.
  - id: matowka
    name: Matówka
    text: Półprzezroczysty ekran z kalki. Na nim powstaje obraz.
  - id: obraz
    name: Obraz na matówce
    text: 'Odwrócony i rzeczywisty. Wysokość obrazu = 10 cm · 15 cm (długość pudełka) : odległość świeczki.'
```

Malutki otworek w przedniej ściance pudełka działa jak surowy **strażnik porządku**:
- z **góry** przedmiotu (na przykład z czubka płomienia świeczki) przez otworek przechodzi tylko wąziutka wiązka, która biegnie **prosto w dół** i uderza w **dolną** część matówki (tylnej ścianki pudełka),
- ze **środka** płomienia promienie biegną prosto w środek matówki,
- z **dołu** (podstawy świeczki) promienie biegną przez otworek **prosto w górę** i trafiają w **górną** część matówki!
- dokładnie tak samo promienie z lewej strony przedmiotu trafiają na prawą stronę matówki, a z prawej – na lewą.

Każdy punkt przedmiotu rysuje teraz na matówce własną kropkę w innym miejscu – bez mieszania się z sąsiadami! Dlatego na półprzezroczystej kalce powstaje wyraźny, kolorowy i **odwrócony** obraz!

```callout
kind: definicja
title: Obraz rzeczywisty
text: '**Obraz rzeczywisty** to obraz powstający w miejscu, do którego **naprawdę docierają** promienie świetlne. Taki obraz można **wyświetlić na ekranie** (np. na matówce z kalki technicznej albo na białej ścianie) oraz utrwalić na matrycy światłoczułej aparatu fotograficznego.'
```

Porównajmy od razu oba urządzenia, które już znamy – zwierciadło płaskie i camerę obscurę!

| Cecha | Zwierciadło płaskie (lustro) | Camera obscura (kamera otworkowa) |
| --- | --- | --- |
| Na jakim zjawisku działa? | Prawo odbicia światła ($\beta = \alpha$) | Prostoliniowe rozchodzenie się światła |
| Jaki obraz powstaje? | **Pozorny** (na przecięciu przedłużeń promieni) | **Rzeczywisty** (promienie naprawdę padają na ekran) |
| Czy można go wyświetlić na ekranie? | **Nie** | **Tak** (np. na kalce lub ścianie) |
| Położenie obrazu | **Prosty** (góra u góry, symetryczny przód–tył) | **Odwrócony** (do góry nogami i zamieniony stronami) |
| Rozmiar obrazu | Zawsze taki sam jak przedmiot | Zależy od odległości – im bliżej przedmiot (lub dłuższe pudełko), tym większy obraz! |

## Złoty kompromis: duży otworek czy malutki?

Co się stanie, gdy w swojej camerze obscurze zaczniesz powiększać otworek – najpierw cienką igłą, potem gwoździem, a na koniec grubym ołówkiem?

```scene
model: fizyka/camera-obscura
title: Mały czy duży otworek?
caption: 'Zmieniaj średnicę otworka i liczbę otworków. Z każdego punktu płomienia na matówkę pada kółko światła wielkości „plamki” – im większy otworek, tym większe kółka i tym bardziej się nakładają. Jasność w okienku jest pokazana umownie.'
height: 460
params: { pokaz: oba }
controls:
  - { id: otworek, label: Średnica otworka, type: slider, min: 1, max: 20, step: 1, value: 1, unit: mm }
  - id: otworki
    label: Liczba otworków
    type: choice
    options: [{ value: 1, label: '1' }, { value: 2, label: '2' }, { value: 3, label: '3' }]
    value: 1
  - { id: odleglosc, label: Odległość świeczki, type: slider, min: 15, max: 50, step: 1, value: 40, unit: cm }
  - { id: promienie, label: Promienie, type: toggle, value: true }
steps:
  - title: Ukłucie szpilką – 1 mm
    text: Z jednego punktu płomienia na matówkę pada maleńka plamka (1,4 mm). Plamki nie nachodzą na siebie, więc obraz jest **ostry**. Ale przez taki otworek wpada mało światła – obraz jest **ciemny**.
    state: { otworek: 1, otworki: 1, odleglosc: 40, promienie: true }
  - title: Otworek 3 mm
    text: Otworek ma 3 razy większą średnicę, ale 9 razy większe pole – wpada 9 razy więcej światła. Plamki mają już 4,1 mm i obraz jest lekko rozmyty.
    state: { otworek: 3, otworki: 1, odleglosc: 40 }
  - title: Otworek 1 cm
    text: Wpada 100 razy więcej światła niż przez 1 mm, ale plamki mają prawie 14 mm. Plamki sąsiednich punktów płomienia nakładają się – obraz jest jasny i **rozmazany**.
    state: { otworek: 10, otworki: 1, odleglosc: 40 }
  - title: Otworek 2 cm
    text: Plamki są prawie tak duże jak cały obraz. Zostaje jasna, rozmyta plama – trudno w niej rozpoznać świeczkę. Przy jeszcze większym otworze obraz znika zupełnie.
    state: { otworek: 20, otworki: 1, odleglosc: 40 }
  - title: Dwa otworki
    text: Wracamy do 1 mm, ale nakłuwamy drugi otworek 2 cm obok pierwszego (na rysunku z boku oba wypadają w tym samym miejscu). Każdy otworek przepuszcza własne promienie i rysuje **własny** odwrócony obraz.
    state: { otworek: 1, otworki: 2, odleglosc: 40 }
  - title: Twoja kolej
    text: Ustaw trzy otworki. Potem powiększaj otworek i znajdź średnicę, przy której obraz jest jeszcze w miarę ostry, a już wyraźnie jaśniejszy.
    state: { otworek: 1, otworki: 3, odleglosc: 40 }
parts:
  - id: otworek
    name: Otworek
    text: Im większy, tym więcej światła wpada (tyle razy więcej, ile razy większe jest jego pole), ale tym większe plamki na matówce.
  - id: promienie
    name: Wiązka z jednego punktu
    text: Promienie z czubka płomienia przechodzą przez cały otworek. Na matówce tworzą kółko światła – plamkę.
  - id: obraz
    name: Obraz na matówce
    text: Złożony z plamek od wszystkich punktów świeczki. Małe plamki – ostry obraz, duże – rozmyty.
  - id: swieczka
    name: Świeczka
    text: Przeciągnij ją bliżej albo dalej. Bliższa świeczka daje większy obraz.
```

Każdy pojedynczy punkt płomienia nie trafia wtedy w pojedynczą kropkę na matówce, lecz tworzy na niej **małe kółko światła** (dokładnie takiego kształtu jak otworek!).
- Gdy otworek jest **bardzo mały** (ukłucie szpilką), kółka są maleńkie i nie nachodzą na siebie – obraz jest **bardzo ostry**, ale przez dziurkę wpada mało światła, więc obraz jest **ciemny**.
- Gdy otworek jest **duży** (np. średnicy ołówka), przez otwór wpada dużo światła – obraz staje się **jasny**, ale duże kółka od sąsiednich punktów płomienia zaczynają się na siebie nakładać i obraz robi się **rozmazany** (a przy bardzo dużym otworze całkowicie znika i zostaje zwykła jasna plama!).

| Wielkość otworu | Jasność obrazu | Ostrość obrazu | Co dzieje się na matówce? |
| --- | --- | --- | --- |
| Maleńki (ukłucie szpilką) | Ciemny | Bardzo ostry | Każdy punkt przedmiotu daje maleńką kropkę |
| Średni (2–3 mm) | Średnio jasny | Lekko miękki | Kompromis między jasnością a ostrością |
| Duży (1 cm i więcej) | Bardzo jasny | Rozmazany lub brak obrazu | Szerokie plamy światła nakładają się na siebie |

```callout
kind: ciekawostka
title: Po co aparat fotograficzny ma soczewkę?
text: 'Camera obscura ma jedną wadę: musisz wybierać między ostrym ale ciemnym obrazem a jasnym ale rozmazanym. Współczesny aparat fotograficzny rozwiązuje ten kłopot, wstawiając w duży otwór **soczewkę**! Dzięki zjawisku załamania światła (poznasz je już na następnej lekcji!) soczewka zbiera szeroką wiązkę z dużego otworu i skupia wszystkie promienie z jednego punktu przedmiotu z powrotem w jedną ostrą kropkę na matrycy.'
```

## Zbuduj własną camerę obscurę!

Nie ma lepszego sposobu na zrozumienie ciemni optycznej niż zbudowanie własnej w 10 minut z rzeczy znalezionych w domu.

```steps
title: Domowa kamera otworkowa krok po kroku
steps:
  - icon: 📦
    title: Wybierz pudełko lub tubę
    text: Świetnie sprawdzi się pudełko po butach albo długa kartonowa tuba po chipsach. Wnętrze warto wyłożyć czarnym papierem (albo pomalować ciemną farbą), żeby ściany nie rozpraszały zbędnego światła.
  - icon: 🥈
    title: Zrób precyzyjny otworek
    text: W środku jednej krótszej ścianki wytnij kwadracik ok. 2 cm na 2 cm i zaklej go płasko kawałkiem folii aluminiowej. W samym środku folii nakłuj **szpilką** idealnie okrągły, malutki otworek (ok. 1 mm).
  - icon: 📜
    title: Przygotuj matówkę
    text: Przeciwległą ściankę wytnij prawie w całości i zaklej napiętym kawałkiem białego papieru do pieczenia albo kalki technicznej – to będzie Twój ekran (matówka).
  - icon: 🕯️
    title: Oglądaj świat do góry nogami!
    text: Skieruj otworek w stronę jasnego okna w słoneczny dzień (albo w stronę zapalonej świeczki w ciemnym pokoju). Osłoń matówkę dłońmi albo ciemnym ręcznikiem przed światłem z boku i przyjrzyj się obrazowi!
  - icon: 🔬
    title: Poeksperymentuj!
    text: Zbliż świeczkę do otworka i zobacz, jak rośnie jej odwrócony obraz. Na koniec powiększ ostrożnie otworek ołówkiem i sprawdź na własne oczy, jak obraz staje się jaśniejszy, ale jednocześnie coraz bardziej rozmazany!
done: Czas na eksperyment!
```

```callout
kind: uwaga
title: Nie celuj kamerą w Słońce gołym okiem!
text: 'Camera obscura jest świetnym i bezpiecznym sposobem obserwacji tarczy Słońca (np. podczas zaćmienia), pod warunkiem że patrzysz wyłącznie na **ekran (matówkę)** z rzutowanym obrazem – nigdy nie przykładaj oka prosto do otworka w stronę Słońca!'
```

## Zadania i zagadki

```reveal
title: Zadanie 1 – co się stanie, gdy zbliżysz świeczkę?
prompt: 'Oglądasz w camerze obscurze obraz płomienia świeczki stojącej 40 cm przed otworkiem. Następnie przesuwasz świeczkę bliżej – na odległość 20 cm od otworka. Jak zmieni się wielkość obrazu na matówce? (Uzasadnij biegiem promieni!)'
hint: Wyobraź sobie kąt między promieniem z czubka płomienia a promieniem z podstawy płomienia przechodzącymi przez ten sam otworek.
answer: 'Obraz na matówce stanie się **dwa razy większy** (i pozostanie odwrócony)! Gdy świeczka jest dwa razy bliżej otworka, promienie biegnące od góry i od dołu płomienia przechodzą przez otworek pod znacznie większym kątem – dlatego po drugiej stronie otworka rozchodzą się szerzej i rysują dwa razy wyższy obraz.'
```

```reveal
title: Zadanie 2 – dwa otworki obok siebie
prompt: 'Co zobaczysz na matówce camery obscury skierowanej na jedną świeczkę, jeśli zamiast jednego nakłucia szpilką zrobisz w przedniej ściance **dwa** małe otworki oddalone od siebie o 2 cm?'
hint: Każdy otworek działa zupełnie niezależnie od drugiego!
answer: 'Na matówce pojawią się **dwa osobne, przesunięte względem siebie, odwrócone obrazy** tej samej świeczki! Każdy otworek przepuszcza własny zestaw promieni biegnących po liniach prostych i rysuje na ekranie własny obraz.'
```

```reveal
title: Zadanie 3 – tajemnica „rogalików” pod drzewami
prompt: 'Podczas częściowego zaćmienia Słońca (kiedy Księżyc zakrywa część tarczy słonecznej i Słońce ma kształt sierpa) pod gęstym drzewem liściastym na chodniku widać nie okrągłe plamki światła, lecz setki malutkich świecących sierpów! Wyjaśnij to zjawisko.'
hint: Czym są drobne szczeliny między zachodzącymi na siebie liśćmi?
answer: 'Każda mała szpara między liśćmi działa jak otworek w **camerze obscurze**, a chodnik pod drzewem pełni rolę matówki! W zwykły dzień okrągłe plamki pod gęstymi drzewami to w rzeczywistości setki odwróconych obrazów okrągłej tarczy Słońca. Podczas częściowego zaćmienia tarcza Słońca ma kształt sierpa, więc wszystkie te naturalne kamery otworkowe rysują na chodniku setki malutkich sierpów!'
```

## Sprawdź się

```quiz
title: Sprawdź się – camera obscura
questions:
  - question: Dlaczego obraz na matówce camery obscury jest odwrócony do góry nogami?
    options:
      - text: Ponieważ światło biegnie prosto – promienie z góry przedmiotu przechodzą przez otworek i trafiają na dół matówki, a z dołu przedmiotu na górę matówki.
        correct: true
      - text: Ponieważ wewnątrz pudełka promienie odbijają się od górnej i dolnej ścianki.
        feedback: W camerze obscurze ścianki powinny pochłaniać zbędne światło – obraz powstaje bez żadnego odbicia, wyłącznie przez bieg prostoliniowy!
      - text: Ponieważ mały otworek działa jak płaskie lustro.
        feedback: Otworek nie odbija światła – przepuszcza prostą wiązkę na wylot.
  - question: Jakie cechy ma obraz powstający na matówce camery obscury?
    options:
      - text: Jest rzeczywisty i odwrócony.
        correct: true
      - text: Jest pozorny i prosty.
        feedback: To cechy obrazu w płaskim lustrze, a nie w camerze obscurze!
      - text: Jest rzeczywisty i zawsze tej samej wielkości co przedmiot.
        feedback: Rozmiar obrazu w camerze obscurze zmienia się w zależności od odległości przedmiotu i długości pudełka.
  - question: Co się stanie z obrazem w camerze obscurze, gdy znacznie powiększysz otworek w przedniej ściance?
    options:
      - text: Obraz stanie się jaśniejszy, ale rozmazany (mniej ostry).
        correct: true
      - text: Obraz stanie się jednocześnie jaśniejszy i bardziej ostry.
        feedback: Niestety nie ma tak łatwo – większy otwór wpuszcza więcej światła, ale sprawia, że kółka światła od sąsiednich punktów się nakładają!
      - text: Obraz stanie się ciemniejszy i odwróci się z powrotem do pozycji prostej.
        feedback: Większy otwór wpuszcza więcej światła, a nie mniej, i nie potrafi wyprostować obrazu.
  - question: Dlaczego obraz w camerze obscurze nazywamy rzeczywistym, a obraz w lustrze płaskim – pozornym?
    options:
      - text: Na matówkę camery obscury naprawdę padają promienie światła i obraz można wyświetlić na ekranie; za lustrem światła nie ma i obraz powstaje tylko z przedłużeń promieni.
        correct: true
      - text: Obraz w camerze obscurze jest zawsze kolorowy, a w lustrze czarno-biały.
        feedback: Oba obrazy są kolorowe – różnica polega na tym, czy w miejscu obrazu naprawdę docierają promienie świetlne.
      - text: Obraz w lustrze znika, gdy zamkniemy drzwi do pokoju, a w camerze zostaje na zawsze.
        feedback: Oba obrazy istnieją tylko wtedy, gdy dociera światło – bez błony światłoczułej żaden sam się nie utrwala.
  - question: Co zobaczysz na matówce, jeśli w przedniej ściance camery obscury nakłujesz trzy malutkie otworki zamiast jednego?
    options:
      - text: Trzy osobne, lekko przesunięte, odwrócone obrazy tego samego przedmiotu.
        correct: true
      - text: Jeden obraz trzy razy większy niż wcześniej.
        feedback: Rozmiar obrazu zależy od długości pudełka i odległości przedmiotu, a nie od liczby otworków.
      - text: Obraz zniknie zupełnie, bo promienie z trzech otworków wzajemnie się wygaszą.
        feedback: Promienie światła przechodzą obok siebie bez przeszkód – każdy otworek tworzy własny obraz!
```

## Podsumowanie

- **Camera obscura** (ciemnia optyczna) to zamknięte pudełko z małym otworkiem i półprzezroczystą matówką – działa bez soczewek i luster, wyłącznie dzięki **prostoliniowemu rozchodzeniu się światła**.
- Promienie z góry przedmiotu biegną przez otworek na dół ekranu, a z dołu – w górę, więc obraz na matówce jest **odwrócony**.
- Obraz w camerze obscurze jest **rzeczywisty** – powstaje tam, gdzie naprawdę padają promienie światła, dlatego można go wyświetlić na ekranie lub utrwalić na matrycy aparatu.
- **Wielkość otworka to kompromis:** malutki otworek daje obraz ostry, ale ciemny; duży otwór daje obraz jasny, ale rozmazany.
- Im bliżej otworka znajduje się przedmiot (albo im dłuższe jest pudełko), tym większy obraz powstaje na matówce.
