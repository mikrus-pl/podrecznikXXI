---
title: "Siła bez dotyku: ładunek i jego pole"
requirements: ["VI.1", "VI.2", "VI.15.b"]
minutes: 45
status: szkic
goals:
  - poznasz dwa rodzaje ładunku elektrycznego i sprawdzisz, jak na siebie działają,
  - dowiesz się, czym jest pole elektryczne i jak się je rysuje,
  - wyjaśnisz, dlaczego pole jest w przestrzeni także wtedy, gdy nic go „nie czuje”.
keywords: [ładunek elektryczny, elektron, proton, siła elektryczna, pole elektryczne, ładunek próbny, linie pola]
---

## Balon, który przyciąga włosy

Potrzyj balon o suche włosy albo o wełniany sweter. Potem powoli zbliż go do włosów.

Włosy podnoszą się i wyciągają w stronę balonu, zanim ten ich dotknie. Tak samo balon przyciągnie skrawki papieru i cienką strużkę wody z kranu.

Balon działa **na odległość**. Między nim a włosami jest tylko powietrze – a w próżni, zupełnie bez powietrza, doświadczenie zadziałałoby tak samo. Skąd więc włosy „wiedzą”, że obok jest balon?

## Dwa rodzaje ładunku

```steps
title: Skąd się bierze ta siła?
steps:
  - icon: ⚛️
    text: Wszystko jest zbudowane z atomów. W atomie są dwa rodzaje cząstek, które mają **ładunek elektryczny** – **elektrony** i **protony**.
  - icon: ➖
    text: 'Elektron ma ładunek **ujemny** (−). Proton ma ładunek **dodatni** (+), dokładnie takiej samej wielkości.'
  - icon: ⚖️
    text: Zwykle elektronów jest tyle samo co protonów. Ładunki się równoważą i ciało jest **obojętne** – jak balon przed potarciem.
  - icon: 🎈
    text: Pocieranie przenosi część elektronów z włosów na balon. Balon ma teraz **nadmiar elektronów**, więc staje się naładowany ujemnie. Włosom natomiast brakuje elektronów, dlatego są naładowane dodatnio.
  - title: Reguła
    text: 'Ładunki **różnych** znaków się **przyciągają**. Ładunki **tego samego** znaku się **odpychają**. Im dalej są od siebie, tym słabiej działają.'
done: Dalej!
```

```callout
kind: definicja
title: Ładunek elektryczny
text: '**Ładunek elektryczny** to pierwotna, wrodzona właściwość cząstek (podobnie jak masa), która decyduje o tym, czy i jak działają na siebie siłą elektryczną. Istnieją dwie przeciwstawne odmiany ładunku: **dodatnia (+)** i **ujemna (−)**. Różnoimienne się przyciągają, jednoimienne się odpychają, a równe co do wielkości plus i minus razem się znoszą.'
```

## Co to właściwie znaczy, że cząstka ma ładunek?

Zatrzymajmy się na chwilę, bo to jedno z tych najprostszych pytań, które szkoły często pomijają. Kiedy słyszysz, że „ładunek to cecha cząstek”, od razu chce się zapytać: **ale z czego ten ładunek jest zrobiony?** Czy elektron ma w środku jakąś elektryczną substancję albo namalowany minus?

Uczciwa odpowiedź fizyki brzmi: **nie**. Ładunek elektryczny nie składa się z niczego mniejszego ani prostszego. Nawet fizycy nie potrafią „otworzyć” elektronu i pokazać kawałka ładunku osobno. To jedna z najbardziej elementarnych właściwości przyrody – dokładnie tak samo jak masa.

Połóżmy więc trzy cząstki obok dużego ładunku i popatrzmy, co robią.

```scene
model: fizyka/po-czym-poznac-ladunek
title: Po czym poznajemy ładunek?
caption: Przesuwaj cząstki po stole. Siłę liczymy w tych samych jednostkach co w scenie z polem niżej. Elektron rysujemy mniejszy, bo jest prawie 2000 razy lżejszy od protonu – ładunek ma jednak tak samo duży.
height: 460
controls:
  - id: zrodlo
    label: Duży ładunek
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: atom, label: Złóż atom, type: toggle, value: false }
  - id: nazwy
    label: Nazwy odmian
    type: choice
    value: znaki
    options:
      - { value: znaki, label: "+ i −" }
      - { value: litery, label: "A i B" }
steps:
  - title: Proton
    text: Obok dużego ładunku dodatniego kładziemy **proton**. Żółta strzałka pokazuje siłę – proton jest **odpychany**.
    focus: proton
    state: { pokaz: 1, zrodlo: plus, atom: false, nazwy: znaki }
  - title: Elektron
    text: Teraz **elektron**, w tej samej odległości. Jego strzałka jest **tak samo długa**, ale wskazuje w przeciwną stronę – elektron jest **przyciągany**.
    state: { pokaz: 2, zrodlo: plus, atom: false, nazwy: znaki }
  - title: Neutron
    text: A **neutron**? Nie ma żadnej strzałki. Duży ładunek w ogóle na niego nie działa – neutron jest elektrycznie „głuchy”. Jego ładunek to **zero**.
    state: { pokaz: 3, zrodlo: plus, atom: false, nazwy: znaki }
  - title: Odwróć duży ładunek
    text: Zamieniamy duży ładunek na ujemny. Strzałki protonu i elektronu się odwracają, a neutron dalej nic nie czuje. Właśnie tak poznajemy ładunek – **po zachowaniu cząstki**, a nie po tym, z czego jest zrobiona.
    state: { pokaz: 3, zrodlo: minus, atom: false, nazwy: znaki }
  - title: Przesuwaj
    text: Złap dowolną cząstkę i przesuń ją. Bliżej dużego ładunku strzałka rośnie, dalej maleje. Proton i elektron w tej samej odległości zawsze dostają siłę **tej samej wielkości**.
    state: { pokaz: 3, zrodlo: plus, atom: false, nazwy: znaki }
  - title: Atom
    text: 'Elektron otacza proton chmurą – tak wygląda najprostszy atom, **atom wodoru**. Dwie strzałki są równe i przeciwne, więc się znoszą: +1 + (−1) = 0. Z zewnątrz atom jest **obojętny**.'
    state: { pokaz: 3, zrodlo: plus, atom: true, nazwy: znaki }
  - title: Nazwy są umowne
    text: Obie odmiany ładunku można by nazwać A i B – cząstki zachowywałyby się tak samo. Z literami trzeba jednak osobno pamiętać, że A i B razem dają zero. Ze znakami **+** i **−** wynika to wprost z rachunku. Dlatego fizycy ich używają.
    state: { pokaz: 3, zrodlo: plus, atom: true, nazwy: litery }
parts:
  - id: zrodlo
    name: Duży ładunek
    text: Ładunek, obok którego sprawdzamy cząstki. Jego znak zmienisz pod modelem.
  - id: proton
    name: Proton
    text: Cząstka z jądra atomu. Ma ładunek **dodatni** (+1).
  - id: elektron
    name: Elektron
    text: Ma ładunek **ujemny** (−1), dokładnie tej samej wielkości co proton, choć sam jest prawie 2000 razy lżejszy.
  - id: neutron
    name: Neutron
    text: Druga cząstka z jądra atomu. Ma ładunek **zero** – siła elektryczna na niego nie działa.
  - id: sila
    name: Siła
    text: Żółta strzałka pokazuje, w którą stronę i jak mocno duży ładunek pcha cząstkę. Neutron strzałki nie ma.
  - id: atom
    name: Atom wodoru
    text: Proton w środku, a dookoła chmura elektronu. Ładunki +1 i −1 dają razem 0, więc siły się znoszą. Bardzo silne pole potrafi chmurę lekko przesunąć – zobaczysz to niżej, w doświadczeniu ze strużką wody.
```

Skąd więc w ogóle wiemy, czym jest ładunek? **Poznajemy go po tym, jak cząstki zachowują się wobec siebie:**

- **Neutron** ma ładunek równy zero – jest zupełnie „głuchy” na oddziaływanie elektryczne. Inne ładunki nie przyciągają go ani nie odpychają.
- **Proton** i **elektron** reagują na siebie wyraźną siłą, i to w dokładnie przeciwny sposób. Jeśli jedna cząstka przyciąga elektron, to proton będzie odpychać dokładnie tak samo mocno.
- Dlaczego nazwaliśmy te dwie odmiany akurat **+** i **−**? Nie oznacza to „więcej” i „mniej” ani „lepszy” i „gorszy”. Równie dobrze moglibyśmy nazwać je „typ A” i „typ B”. Znaki `+` i `−` są jednak genialnie wygodne, ponieważ zachowują się jak liczby dodatnie i ujemne: gdy obok siebie stoi jeden proton (`+1`) i jeden elektron (`−1`), ich działania na otoczenie dokładnie się znoszą (`+1 + (−1) = 0`), więc cały atom na zewnątrz jest elektrycznie obojętny.

Właśnie dlatego włosy ciągną w stronę balonu (mają przeciwny znak), a jednocześnie odpychają się od siebie nawzajem i stają dęba (mają ten sam znak).

## Co jest między balonem a włosami?

Wróćmy do pytania z początku. Balon nie dotyka włosów. Nie wysyła do nich żadnych sznurków. A jednak siła działa.

Fizycy odkryli coś zaskakującego: **ładunek zmienia samą przestrzeń wokół siebie**. Sprawia, że w każdym punkcie dookoła czeka gotowe „pchnięcie” – o konkretnym kierunku i sile. Dopóki w tym miejscu nic nie ma, tego pchnięcia nie widać. Wystarczy jednak położyć tam drugi ładunek, żeby natychmiast je poczuł.

Zbadajmy to. Mały ładunek, którym sprawdzamy, co się dzieje w danym miejscu, nazywamy **ładunkiem próbnym**.

```scene
model: fizyka/pole-ladunku
title: "Pole elektryczne: mapa pchnięć"
caption: Złap mały ładunek próbny i przesuwaj go po stole. Odległość liczymy w kratkach stołu, a siła 1 to siła w odległości jednej kratki.
height: 500
controls:
  - id: zrodlo
    label: Ładunek
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - id: drugi
    label: Drugi ładunek
    type: choice
    value: brak
    options:
      - { value: brak, label: brak }
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: probnik, label: Ładunek próbny, type: toggle, value: true }
  - { id: pole, label: Mapa pola, type: toggle, value: false }
  - { id: linie, label: Linie pola, type: toggle, value: false }
  - { id: przestrzen, label: W całej przestrzeni, type: toggle, value: false }
steps:
  - title: Sam w pustce
    text: To **ładunek dodatni**. Dookoła jest pusto i nic się nie dzieje. Czy w tej pustce naprawdę nic nie ma?
    focus: zrodlo
    distance: 6
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: false, linie: false, przestrzen: false }
  - title: Ładunek próbny
    text: Kładziemy obok mały ładunek dodatni – **ładunek próbny**. Od razu coś go pcha, choć nic go nie dotyka. Żółta strzałka to **siła**. Dwa plusy się odpychają.
    camera: [0.5, 4.2, 5.6]
    target: [0.6, 0, 0.4]
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, linie: false, przestrzen: false }
  - title: Przeciągnij go
    text: 'Złap ładunek próbny i przesuwaj go po stole. Strzałka zawsze wskazuje **od** dużego ładunku. Im dalej, tym jest krótsza. Sprawdź liczby w etykiecie: porównaj siłę dla odległości 1 i dla odległości 2 – ile razy osłabła?'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, linie: false, przestrzen: false }
  - title: Zapytajmy o każde miejsce
    text: Rozstawiamy ładunki próbne po całym stole. Każdy z nich pokazuje swoją strzałkę. Blisko dużego ładunku strzałki są długie i jasne, natomiast im dalej od niego, tym stają się krótsze i ciemniejsze.
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: true, linie: false, przestrzen: false }
  - title: Zabieramy próbniki
    text: Ładunki próbne znikają, a strzałki zostają – pokazują stan **samej przestrzeni** wokół ładunku, czyli gotowe pchnięcie czekające w każdym punkcie. Właśnie tę zmienioną przestrzeń nazywamy **polem elektrycznym**. Pole jest tam także wtedy, gdy nic go nie „czuje”.
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: false, linie: false, przestrzen: false }
  - title: Ładunek ujemny
    text: 'Zamieniamy ładunek na **ujemny**. Wszystkie strzałki się odwracają: plus i minus się przyciągają. Umowa fizyków: strzałka pola pokazuje, dokąd pole pcha ładunek **dodatni**.'
    state: { zrodlo: minus, drugi: brak, probnik: true, pole: true, probniki: false, linie: false, przestrzen: false }
  - title: Dwa ładunki
    text: Obok plusa stawiamy minus. Każdy ma swoje pole, a w każdym miejscu oba pchnięcia **dodają się** w jedno. Strzałki prowadzą od plusa do minusa. Przeciągnij ładunek próbny między nimi.
    state: { zrodlo: plus, drugi: minus, probnik: true, pole: true, probniki: false, linie: false, przestrzen: false }
  - title: Nie tylko na stole
    text: Stół pokazywał tylko jeden płaski przekrój. Pole wypełnia **całą przestrzeń** wokół ładunku, we wszystkich kierunkach. Obróć model i zobacz.
    camera: [0, 5.4, 8.4]
    target: [0, 0.5, 0]
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: false, linie: false, przestrzen: true }
parts:
  - id: zrodlo
    name: Ładunek
    text: Źródło pola. Ładunek **dodatni** jest różowy i ma znak „+”, a ładunek **ujemny** jest niebieski i ma znak „−”. Znak możesz zmienić pod modelem.
  - id: probnik
    name: Ładunek próbny
    text: Mały ładunek dodatni, którym „pytamy” pole, co dzieje się w danym miejscu. Możesz go przeciągać po stole.
  - id: sila
    name: Siła
    text: Żółta strzałka pokazuje, w którą stronę i jak mocno pole pcha ładunek próbny. Dwa razy dalej od ładunku siła jest **cztery razy** słabsza.
  - id: pole
    name: Mapa pola
    text: Strzałki pokazują pchnięcie, które czeka w każdym miejscu. Dłuższa i jaśniejsza strzałka to silniejsze pole. Różnice długości są nieco złagodzone, żeby słabe pole z daleka też było dobrze widać.
  - id: linie
    name: Linie pola
    text: Inny sposób rysowania tego samego pola. Linia biegnie tak, jak wskazują strzałki – wychodzi z plusa i wchodzi do minusa. Tam, gdzie linie są gęsto, pole jest silne.
  - id: drugi
    name: Drugi ładunek
    text: Gdy ładunki są dwa, ich pola się **dodają**. Sprawdź dwa plusy, a potem plus i minus.
```

```callout
kind: definicja
title: Pole elektryczne
text: '**Pole elektryczne** to zmieniony, niewidzialny stan przestrzeni wokół każdego ładunku elektrycznego. W każdym punkcie tej przestrzeni (nawet w próżni bez powietrza) czeka gotowe pchnięcie o konkretnym **kierunku** i **wartości**: mówi ono, dokąd i jak mocno pole zadziałałoby na ładunek **dodatni**, gdyby go tam umieścić.'
```

## Jak pusta przestrzeń może mieć jakąś właściwość?

Możesz w tym miejscu słusznie zaprotestować: *„Zaraz, przecież przestrzeń wokół balonu może być zupełnie pusta! Jak pusta przestrzeń bez powietrza może mieć jakąś właściwość albo stan?”* To świetne i bardzo głębokie pytanie – rozbierzmy je na trzy proste kroki. Najpierw zobacz je na modelu.

```scene
model: fizyka/temperatura-a-pole
title: Termometr i ładunek próbny
caption: 'Przeciągaj próbnik po podłodze. Model jest uproszczony: w pokoju bez powietrza kaloryfer nadal ogrzewałby termometr promieniowaniem podczerwonym – pokazujemy tylko temperaturę samego powietrza.'
height: 470
controls:
  - id: widok
    label: Widok
    type: choice
    value: pokoj
    options:
      - { value: pokoj, label: pokój z kaloryferem }
      - { value: pole, label: ładunek }
  - { id: powietrze, label: Powietrze w pokoju, type: toggle, value: true }
steps:
  - title: Temperatura w każdym punkcie
    text: Przy kaloryferze jest ciepło, przy oknie zimno. Kolor podłogi pokazuje temperaturę **w każdym punkcie** pokoju – także tam, gdzie nie stoi żaden termometr.
    focus: temperatura
    state: { widok: pokoj, powietrze: true }
  - title: Termometr tylko odczytuje
    text: Przeciągnij termometr po pokoju. Odczyt się zmienia, bo w każdym miejscu jest inna temperatura. Termometr jej **nie tworzy** – tylko ją odczytuje.
    focus: termometr
    distance: 4.6
    state: { widok: pokoj, powietrze: true }
  - title: Czym jest ta temperatura?
    text: Temperatura powietrza to ruch jego cząsteczek. Przy kaloryferze cząsteczki pędzą szybciej, przy oknie wolniej. Bez cząsteczek nie byłoby czego mierzyć.
    focus: powietrze
    state: { widok: pokoj, powietrze: true }
  - title: Ładunek zamiast kaloryfera
    text: Teraz w pokoju stoi ładunek. W każdym punkcie dookoła czeka gotowe pchnięcie – żółte strzałki. To **pole elektryczne**. Jest wszędzie, także tam, gdzie nic go nie czuje.
    focus: ladunek
    distance: 5.5
    state: { widok: pole, powietrze: true }
  - title: Ładunek próbny to termometr pola
    text: Termometr zamienił się w **ładunek próbny**. Przeciągnij go – strzałka siły zmienia się z miejscem. Ładunek próbny pola nie tworzy. Odczytuje je, dokładnie tak jak termometr odczytuje temperaturę.
    state: { widok: pole, powietrze: true }
  - title: Wypompuj powietrze z pokoju
    text: Zabieramy całe powietrze. Nie ma już cząsteczek, które mogłyby być ciepłe albo zimne, więc znika też **temperatura powietrza**.
    state: { widok: pokoj, powietrze: false }
  - title: A pole?
    text: Wokół ładunku też nie ma już powietrza – a strzałki są dokładnie takie same jak przedtem. Pole **nie jest zrobione z powietrza** ani z niczego innego. To stan samej przestrzeni. Tu porównanie z temperaturą się kończy.
    state: { widok: pole, powietrze: false }
parts:
  - id: kaloryfer
    name: Kaloryfer
    text: Ogrzewa powietrze w pokoju. Najcieplej jest tuż przy nim.
  - id: okno
    name: Okno
    text: Zimna szyba chłodzi powietrze obok siebie.
  - id: temperatura
    name: Mapa temperatury
    text: Kolor podłogi pokazuje temperaturę powietrza w każdym miejscu – ciepły pomarańcz przy kaloryferze, chłodny niebieski przy oknie.
  - id: powietrze
    name: Cząsteczki powietrza
    text: Ich ruch to właśnie temperatura powietrza. Im cieplej, tym szybciej się poruszają. W modelu jest ich tylko kilkadziesiąt – naprawdę w każdym centymetrze sześciennym są ich miliardy miliardów.
  - id: termometr
    name: Termometr
    text: Odczytuje temperaturę w miejscu, w którym stoi. Możesz go przeciągać.
  - id: ladunek
    name: Ładunek
    text: Wytwarza wokół siebie pole elektryczne – także w pokoju bez powietrza.
  - id: pole
    name: Pole elektryczne
    text: Żółte strzałki pokazują pchnięcie, które czeka w każdym punkcie. Bliżej ładunku pole jest silniejsze.
  - id: probnik
    name: Ładunek próbny
    text: Odczytuje pole tak, jak termometr odczytuje temperaturę – sam go nie tworzy.
```

1. **Pomyśl najpierw o temperaturze w pokoju.** W pokoju grzeje kaloryfer. Przy samym kaloryferze jest ciepło, na środku pokoju chłodniej, a przy szybie zimno. W **każdym punkcie** pokoju panuje konkretna temperatura – nawet tam, gdzie w tej chwili nie wisi żaden termometr. Termometr nie *tworzy* temperatury; on ją tylko *odczytuje*.
2. **Teraz przenieś tę myśl na przestrzeń wokół ładunku.** Obecność naładowanego balonu zmienia samą przestrzeń dookoła niego. W każdym punkcie zapisana jest niewidzialna „instrukcja siły”: w którą stronę i jak mocno pchnąć inny ładunek, jeśli tylko tam trafi. **Ładunek próbny** pełni tu dokładnie taką rolę jak termometr w pokoju – nie tworzy pola, lecz pozwala nam je wykryć i zmierzyć.
3. **A skąd pewność, że to realny stan przestrzeni, a nie tylko nasz rysunek w zeszycie?** Sprawdź trzy dowody, które odróżniają pole od zwykłej mapy pogody.

```steps
title: Mapa na papierze czy coś prawdziwego?
steps:
  - icon: 🗺️
    text: Na mapie pogody strzałka wiatru opisuje ruch cząsteczek **powietrza**. Gdyby zabrać powietrze, nie byłoby ani wiatru, ani mapy.
  - icon: ✨
    text: Pole elektryczne nie potrzebuje powietrza ani żadnej innej substancji. Istnieje także w **próżni** – między gwiazdami albo w szklanej bańce, z której wypompowano cały gaz.
  - icon: 🔋
    text: 'W polu można **gromadzić energię**. Gdy rozsuwasz dwa przyciągające się ładunki, musisz wykonać pracę – dokładnie tak jak przy rozciąganiu gumki. Tu nie ma żadnej gumki, a jednak włożona energia nie znika: zostaje zapisana właśnie w **polu** między ładunkami. Gdy je puścisz, pole odda tę energię i rozpędzi ładunki z powrotem ku sobie.'
  - title: Wniosek
    text: 'Skoro pole istnieje bez powietrza, przechowuje prawdziwą energię, a jego zmiana (jak zobaczysz w rozdziale o falach elektromagnetycznych) potrafi oderwać się od ładunku i polecieć przez kosmos jako światło, to nie może być „niczym”. Pole to **prawdziwy, fizyczny składnik świata** – tak samo realny jak atomy.'
done: Rozumiem!
```

```callout
kind: zapamietaj
title: Dwa kroki zamiast jednego
text: 'Ładunek nie działa na drugi ładunek „przez pustkę”. Dzieje się to w dwóch krokach: **ładunek wytwarza pole**, a **pole działa na inny ładunek**, który się w nim znajdzie.'
```

## Doświadczenie do domu: zakrzywiona strużka

Potrzebujesz: balonu (albo plastikowej linijki), suchych włosów lub wełny i kranu.

1. Odkręć kran tak, żeby woda płynęła **cienką, równą strużką**.
2. Potrzyj balon o włosy i zbliż go do strużki, ale jej nie dotykaj.
3. Zapisz, co się dzieje ze strużką. Potem odsuwaj balon coraz dalej.

```reveal
title: Co widać i dlaczego?
prompt: Strużka wody wygina się w stronę balonu. Im bliżej balon, tym mocniej. Jak to wyjaśnić polem?
hint: Woda jako całość jest obojętna, ale są w niej ładunki dodatnie i ujemne, które mogą się odrobinę przesunąć.
answer: 'Naładowany balon wytwarza wokół siebie pole elektryczne. W wodzie bliżej balonu przesuwają się ładunki przeciwnego znaku, a ładunki tego samego znaku odsuwają się nieco dalej. Ponieważ te bliższe znajdują się w silniejszym polu, przyciąganie wygrywa z odpychaniem – i strużka wygina się w stronę balonu. Gdy odsuwasz balon, pole przy strużce słabnie (tak jak krótsze strzałki w scenie), więc strużka wygina się coraz mniej.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Dwa balony potarto o ten sam sweter. Jak działają na siebie?
    options:
      - text: odpychają się, bo mają ładunki tego samego znaku
        correct: true
      - text: przyciągają się
        feedback: Oba balony zebrały elektrony ze swetra, więc oba są naładowane ujemnie. Jednoimienne ładunki się odpychają.
      - text: nie działają na siebie
  - question: Czym jest pole elektryczne?
    options:
      - text: niewidzialnym stanem przestrzeni wokół ładunków – w każdym punkcie określa, w którą stronę i jak mocno zadziałałaby tam siła na ładunek
        correct: true
      - text: powietrzem naelektryzowanym przez ładunek
        feedback: Pole istnieje także w próżni. Nie jest zrobione z powietrza ani z żadnej substancji.
      - text: zbiorem ładunków próbnych
        feedback: Ładunki próbne tylko pokazują pole. Pole jest tam także wtedy, gdy je zabierzesz.
  - question: Ładunek próbny odsuwasz dwa razy dalej od ładunku. Co dzieje się z siłą?
    options:
      - text: maleje czterokrotnie
        correct: true
      - text: maleje dwukrotnie
        feedback: Sprawdź w scenie. Dla odległości 1 siła wynosi 1, a dla odległości 2 już tylko 0,25.
      - text: nie zmienia się
  - question: Strzałki pola wokół ładunku ujemnego są skierowane…
    options:
      - text: do ładunku
        correct: true
      - text: od ładunku
        feedback: Strzałka pokazuje, dokąd pole pcha ładunek dodatni. Ładunek ujemny przyciąga dodatni, więc strzałki celują w niego.
      - text: dookoła ładunku
  - question: Spod naelektryzowanego balonu zabrano wszystkie skrawki papieru. Wokół niego jest już pusto. Czy pole nadal tam jest?
    options:
      - text: tak – pole jest w przestrzeni niezależnie od tego, czy coś je „czuje”
        correct: true
      - text: nie – pole pojawia się dopiero, gdy jest na co działać
        feedback: Pole wytwarza sam ładunek. Skrawki papieru tylko je ujawniają.
```

## Podsumowanie

- Są dwa rodzaje **ładunku elektrycznego**: dodatni (protony) i ujemny (elektrony). Różnoimienne się przyciągają, jednoimienne odpychają.
- Ładunek wytwarza wokół siebie **pole elektryczne**. Pole działa siłą na każdy inny ładunek, który się w nim znajdzie.
- Pole rysujemy strzałkami: pokazują, dokąd pole pcha ładunek **dodatni**. Dłuższa strzałka to silniejsze pole. Im dalej od ładunku, tym pole słabsze.
- Gdy obok siebie jest kilka ładunków, ich pola w każdym punkcie **nakładają się i dodają**.
- Pole to nie tylko rysunek. To prawdziwy składnik świata – istnieje także w próżni i może gromadzić energię.
