---
title: "Jak rozchodzą się fale? Powierzchnie falowe i promienie na wodzie i w powietrzu"
requirements: ["IX.1"]
minutes: 45
status: szkic
goals:
  - opiszesz fale na powierzchni wody i dźwięk w powietrzu za pomocą powierzchni falowych i promieni fali,
  - odczytasz z obrazu powierzchni falowych długość fali i kierunek rozchodzenia się fali,
  - wyjaśnisz, czym różni się fala kolista, kulista i płaska oraz dlaczego fala słabnie z odległością od źródła,
  - wyjaśnisz, dlaczego fala skręca, gdy zmienia się jej prędkość.
keywords: [powierzchnia falowa, czoło fali, promień fali, fala kolista, fala kulista, fala płaska, długość fali, natężenie fali, załamanie fali]
---

## Kamień w stawie i grzmot za oknem

Wrzuć kamień do stawu. Od miejsca, w które wpadł, rozbiegają się okręgi – coraz większe, ale zawsze o wspólnym środku. Grzmot burzy słychać w pokoju, na balkonie i w ogrodzie: dźwięk też rozchodzi się na wszystkie strony.

Jak opisać, gdzie w danej chwili jest fala i dokąd biegnie? Fizycy rysują dwa rodzaje linii. Jedne pokazują, gdzie fala jest – to **powierzchnie falowe**. Drugie pokazują, dokąd fala biegnie – to **promienie fali**. Na tej lekcji nauczysz się czytać taki rysunek.

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te pojęcia znasz z wcześniejszych lekcji. Otwórz kartę, jeśli chcesz je odświeżyć.
tabs:
  - label: Długość i prędkość fali
    text: 'Fala przenosi energię, a nie materię – cząsteczki drgają wokół swoich miejsc. **Długość fali** $\lambda$ to odległość między sąsiednimi grzbietami. Fala w czasie jednego drgania przesuwa się o $\lambda$, więc $v = \lambda \cdot f$.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/fale-mechaniczne-i-elektromagnetyczne
    linkLabel: Wróć do lekcji o falach mechanicznych i elektromagnetycznych
  - label: Dźwięk to fala podłużna
    text: 'W fali dźwiękowej cząsteczki powietrza drgają wzdłuż kierunku biegu fali. Powstają na przemian **zagęszczenia** i **rozrzedzenia** powietrza.'
    link: /lekcja/pp2025-sp-8-fizyka/dzwiek-drgania-powietrza
    linkLabel: Wróć do lekcji o dźwięku (klasa VIII)
```

## Fala na wodzie widziana z góry

Popatrzmy z góry na płytką kuwetę z wodą. Nad wodą wisi pręcik, który stuka w jej powierzchnię. Najpierw stuknie raz, potem zacznie stukać rytmicznie.

```scene
model: fizyka/powierzchnie-falowe
title: Fala na wodzie z góry
caption: 'Jasne linie to grzbiety fali, cienkie – doliny. Limonkowe strzałki to promienie fali. Ruch jest zwolniony 10 razy; przycisk w scenie zatrzymuje i wznawia ruch.'
height: 460
params: { tryb: woda }
controls:
  - id: zrodlo
    label: Źródło
    type: choice
    options: [{ value: punkt, label: pręcik (punkt) }, { value: prosta, label: listewka (linia) }]
  - { id: czestotliwosc, label: Częstotliwość, type: slider, min: 6, max: 16, step: 1, value: 10, unit: Hz }
  - { id: promienie, label: Promienie, type: toggle, value: true }
steps:
  - title: Jedno stuknięcie
    text: 'Pręcik stuka w wodę jeden raz. Zaburzenie biegnie we wszystkie strony z tą samą prędkością, więc w każdej chwili tworzy okrąg. Wszystkie punkty tego okręgu fala osiągnęła w tej samej chwili – to **czoło fali**.'
    focus: powierzchnie
    state: { zrodlo: punkt, impuls: true, promienie: false, czestotliwosc: 10 }
  - title: Kierunek biegu fali
    text: 'Limonkowe strzałki pokazują, dokąd biegnie fala i dokąd płynie energia. To **promienie fali**. Każdy promień jest prostopadły do czoła fali.'
    focus: promienie
    state: { zrodlo: punkt, impuls: true, promienie: true, czestotliwosc: 10 }
  - title: Stukanie rytmiczne
    text: 'Pręcik stuka 10 razy na sekundę. Każde stuknięcie wysyła nowy grzbiet. Na wodzie widać rodzinę okręgów o wspólnym środku. Każdy okrąg łączy punkty, które drgają dokładnie tak samo – to **powierzchnie falowe**.'
    focus: powierzchnie
    state: { zrodlo: punkt, impuls: false, promienie: false, czestotliwosc: 10 }
  - title: Odstęp to długość fali
    text: 'Odległość między sąsiednimi grzbietami to **długość fali** $\lambda$. Przy 10 Hz wynosi 2,4 cm. Fala przesuwa się o $\lambda$ w czasie jednego stuknięcia.'
    focus: dlugosc-fali
    state: { zrodlo: punkt, impuls: false, promienie: true, czestotliwosc: 10 }
  - title: Częściej – gęściej
    text: 'Pręcik stuka 16 razy na sekundę. Prędkość fali się nie zmienia – zależy od wody, nie od pręcika. Grzbiety wysyłane częściej leżą więc bliżej siebie: $\lambda = \frac{v}{f}$.'
    focus: dlugosc-fali
    state: { zrodlo: punkt, impuls: false, promienie: true, czestotliwosc: 16 }
  - title: Listewka – fala płaska
    text: 'Zamiast pręcika w wodę uderza długa listewka. Grzbiety są proste i równoległe, a promienie to równoległe strzałki. To **fala płaska**.'
    focus: powierzchnie
    state: { zrodlo: prosta, impuls: false, promienie: true, czestotliwosc: 10 }
  - title: Twoja kolej
    text: 'Wróć do pręcika. Zmieniaj częstotliwość i sprawdź, że iloczyn $\lambda \cdot f$ za każdym razem daje tę samą prędkość.'
    state: { zrodlo: punkt, impuls: false, promienie: true, czestotliwosc: 8 }
parts:
  - id: zrodlo
    name: Źródło fali
    text: 'Pręcik albo listewka, która rytmicznie uderza w wodę. Częstotliwość fali to częstotliwość uderzeń.'
  - id: powierzchnie
    name: Powierzchnie falowe
    text: 'Linie łączące punkty, które drgają tak samo, na przykład wszystkie punkty jednego grzbietu. Na wodzie są to okręgi albo proste.'
  - id: promienie
    name: Promienie fali
    text: 'Pokazują kierunek rozchodzenia się fali i przenoszenia energii. Są zawsze prostopadłe do powierzchni falowych.'
  - id: dlugosc-fali
    name: Długość fali
    text: 'Odległość między sąsiednimi powierzchniami falowymi tego samego rodzaju, na przykład między dwoma grzbietami.'
```

```callout
kind: definicja
title: Powierzchnia falowa i promień fali
text: '**Powierzchnia falowa** to zbiór punktów ośrodka, które drgają tak samo (w tej samej fazie) – na przykład wszystkie punkty jednego grzbietu. Najdalej wysunięta powierzchnia falowa to **czoło fali**. **Promień fali** to linia prostopadła do powierzchni falowych. Pokazuje kierunek, w którym fala się rozchodzi i przenosi energię. Sąsiednie powierzchnie falowe tego samego rodzaju (np. dwa grzbiety) dzieli odległość równa **długości fali** $\lambda$.'
```

Fala na wodzie biegnie po powierzchni, więc jej powierzchnie falowe są liniami: okręgami wokół pręcika albo prostymi przed listewką. W przestrzeni – jak za chwilę zobaczysz w powietrzu – są to prawdziwe powierzchnie.

## Dźwięk: kule zagęszczeń

Mały głośnik pcha i ciągnie powietrze we wszystkie strony jednakowo. Popatrz na przekrój powietrza wokół niego. Kropki to cząsteczki powietrza (w ogromnym powiększeniu i w bardzo zwolnionym ruchu).

```scene
model: fizyka/powierzchnie-falowe
title: Dźwięk wokół głośnika – przekrój
caption: 'Kropki to cząsteczki powietrza, przerywane okręgi – zagęszczenia. W przestrzeni zagęszczenia są kulami, a rysunek pokazuje ich przekrój. Wychylenia cząsteczek są ogromnie powiększone, a ruch spowolniony tak, że jedno drganie tonu 340 Hz trwa na ekranie sekundę.'
height: 460
params: { tryb: dzwiek }
controls:
  - { id: czestotliwosc, label: Częstotliwość, type: slider, min: 170, max: 680, step: 85, value: 340, unit: Hz }
  - { id: zageszczenia, label: Zaznacz zagęszczenia, type: toggle, value: true }
  - { id: promienie, label: Promienie, type: toggle, value: true }
steps:
  - title: Klaśnięcie
    text: 'Jedno klaśnięcie pcha powietrze na wszystkie strony. Biegnie jedno zagęszczenie – w przestrzeni ma kształt rosnącej kuli. To czoło fali dźwiękowej.'
    focus: powierzchnie
    state: { impuls: true, czestotliwosc: 340, zageszczenia: true, promienie: false }
  - title: Głośnik gra ton 340 Hz
    text: 'Membrana drga 340 razy na sekundę. Zagęszczenia wychodzą jedno za drugim i tworzą rodzinę kul o wspólnym środku. Każda kula to powierzchnia falowa.'
    focus: powierzchnie
    state: { impuls: false, czestotliwosc: 340, zageszczenia: true, promienie: false }
  - title: Cząsteczki drgają wzdłuż promieni
    text: 'Wyłączamy zaznaczenie zagęszczeń. Każda cząsteczka drga tam i z powrotem wzdłuż promienia – fala jest podłużna. Kule zagęszczeń i tak widać, bo tam cząsteczki leżą gęściej.'
    focus: czasteczki
    state: { impuls: false, czestotliwosc: 340, zageszczenia: false, promienie: true }
  - title: Długość fali dźwięku
    text: 'Sąsiednie zagęszczenia dzieli długość fali. Przy 340 Hz to $\lambda = \frac{340\ \text{m/s}}{340\ \text{Hz}} = 1\ \text{m}$.'
    focus: dlugosc-fali
    state: { impuls: false, czestotliwosc: 340, zageszczenia: true, promienie: true }
  - title: Wyższy ton
    text: 'Przy 680 Hz zagęszczenia leżą dwa razy gęściej: $\lambda = 0{,}5\ \text{m}$. Prędkość dźwięku się nie zmienia.'
    focus: dlugosc-fali
    state: { impuls: false, czestotliwosc: 680, zageszczenia: true, promienie: true }
  - title: Słabiej z daleka
    text: 'Zauważ, że daleko od głośnika cząsteczki drgają słabiej. Ta sama energia rozkłada się na coraz większą kulę.'
    focus: czasteczki
    state: { impuls: false, czestotliwosc: 340, zageszczenia: true, promienie: true }
parts:
  - id: zrodlo
    name: Głośnik
    text: 'Membrana drga i na zmianę pcha i ciągnie powietrze we wszystkie strony.'
  - id: czasteczki
    name: Cząsteczki powietrza
    text: 'Drgają wokół swoich miejsc wzdłuż promieni fali. Fala przenosi energię, a nie powietrze.'
  - id: powierzchnie
    name: Zagęszczenia – powierzchnie falowe
    text: 'Miejsca, w których powietrze jest najbardziej ściśnięte. W przestrzeni są to kule o środku w źródle.'
  - id: promienie
    name: Promienie fali
    text: 'Biegną od źródła na wszystkie strony, prostopadle do kul zagęszczeń.'
  - id: dlugosc-fali
    name: Długość fali
    text: 'Odległość między sąsiednimi zagęszczeniami.'
```

Fala wysyłana przez małe źródło we wszystkie strony nazywa się **falą kulistą** (na wodzie: **kolistą**). Jej promienie rozchodzą się od źródła jak szprychy koła rowerowego.

## Daleko od źródła fala staje się płaska

Wyobraź sobie bardzo dużą kulę zagęszczeń – o promieniu kilku kilometrów. Jej mały fragment, na przykład o szerokości Twojego pokoju, jest prawie płaski. Tak samo powierzchnia Ziemi wydaje się płaska, choć jest kulą.

Dlatego grzmot dalekiej burzy dociera do nas jako **fala płaska**: powierzchnie falowe są prawie płaszczyznami, a promienie – prawie równoległe. Tak samo fale morskie, które powstały daleko na oceanie, docierają do brzegu jako długie, prawie proste grzbiety.

```callout
kind: zapamietaj
title: Trzy obrazy fali
text: '**Fala kolista** (na wodzie) i **kulista** (w przestrzeni) – rozchodzi się od małego źródła; powierzchnie falowe to okręgi lub kule, a promienie rozbiegają się od źródła. **Fala płaska** – powierzchnie falowe są prostymi lub płaszczyznami, a promienie są równoległe. Tak wygląda fala daleko od źródła albo z długiego źródła (listewki).'
```

## Dlaczego fala słabnie z odległością?

Grzbiet fali na wodzie niesie pewną energię. Gdy okrąg rośnie, ta sama energia rozkłada się na coraz dłuższy obwód $2\pi r$. W powietrzu fala słabnie jeszcze szybciej: energia rozkłada się na powierzchnię kuli $4\pi r^2$.

Siłę fali opisuje **natężenie** $I$ – energia, którą fala przenosi w ciągu 1 s przez 1 m² powierzchni ustawionej prostopadle do promieni. Dla źródła, które wysyła moc $P$ równo na wszystkie strony:

$$
I = \frac{P}{4\pi r^2}
$$

```derivation
title: 'Przykład – ile razy ciszej?'
task: 'r_1 = 2\ \text{m},\quad r_2 = 6\ \text{m},\quad \frac{I_1}{I_2} = ?'
idea: 'Moc źródła jest ta sama, zmienia się tylko powierzchnia kuli, na którą się rozkłada. Podziel oba wzory przez siebie – moc i $4\pi$ się skrócą.'
steps:
  - eq: '\frac{I_1}{I_2} = \frac{P / (4\pi r_1^2)}{P / (4\pi r_2^2)}'
    op: 'Skracamy $P$ i $4\pi$'
  - eq: '\frac{I_1}{I_2} = \frac{r_2^2}{r_1^2} = \left(\frac{6\ \text{m}}{2\ \text{m}}\right)^2'
  - eq: '\frac{I_1}{I_2} = 3^2 = 9'
final: '\frac{I_1}{I_2} = 9'
result: 'Trzy razy dalej od źródła natężenie dźwięku jest **9 razy** mniejsze. Na wodzie, gdzie energia rozkłada się na obwód okręgu, spadłoby tylko 3 razy. Do tego dochodzi tłumienie – część energii zamienia się po drodze w ciepło.'
```

## Gdy fala zmienia prędkość, skręca

Fala na wodzie biegnie wolniej tam, gdzie woda jest płytsza. Co się stanie, gdy fala płaska wejdzie ukośnie na płyciznę?

```scene
model: fizyka/powierzchnie-falowe
title: Fala wchodzi na płyciznę
caption: 'Widok z góry. Z lewej głęboka woda, z prawej płycizna, przerywana linia to granica. Częstotliwość jest wszędzie ta sama. Prędkości są orientacyjne.'
height: 460
params: { tryb: plycizna }
controls:
  - { id: kat, label: 'Kąt padania α', type: slider, min: 0, max: 60, step: 5, value: 35, unit: "°" }
  - { id: czestotliwosc, label: Częstotliwość, type: slider, min: 6, max: 16, step: 1, value: 10, unit: Hz }
steps:
  - title: Fala płaska na głębokiej wodzie
    text: 'Proste grzbiety biegną ukośnie w stronę płycizny. Promienie są równoległe.'
    focus: glebia
    state: { kat: 35, czestotliwosc: 10, klamra: false }
  - title: Na płyciźnie wolniej
    text: 'Na płyciźnie fala biegnie wolniej: 0,15 m/s zamiast 0,24 m/s. Częstotliwość się nie zmienia, bo każdy grzbiet z głębokiej wody przechodzi na płyciznę. Skoro $\lambda = \frac{v}{f}$, długość fali maleje.'
    focus: dlugosc-fali
    state: { kat: 35, czestotliwosc: 10, klamra: true }
  - title: Grzbiety się łamią
    text: 'Ta część grzbietu, która już weszła na płyciznę, zwalnia. Reszta grzbietu biegnie jeszcze szybko po głębokiej wodzie. Grzbiet obraca się jak szereg maszerujących, którego jeden koniec wszedł w błoto.'
    focus: granica
    state: { kat: 35, czestotliwosc: 10, klamra: false }
  - title: Promień skręca
    text: 'Promienie są prostopadłe do grzbietów, więc też skręcają – **ku normalnej** (przerywana linia prostopadła do granicy). Kąt $\beta$ za granicą jest mniejszy od kąta $\alpha$.'
    focus: promienie
    state: { kat: 35, czestotliwosc: 10, klamra: false }
  - title: Prostopadle – bez skrętu
    text: 'Gdy fala nadbiega prostopadle do granicy, cały grzbiet zwalnia naraz. Długość fali maleje, ale kierunek się nie zmienia.'
    focus: promienie
    state: { kat: 0, czestotliwosc: 10, klamra: true }
parts:
  - id: glebia
    name: Głęboka woda
    text: 'Tu fala biegnie szybciej: v = 0,24 m/s.'
  - id: plycizna
    name: Płycizna
    text: 'Tu fala biegnie wolniej: v = 0,15 m/s. Przy tej samej częstotliwości długość fali jest mniejsza.'
  - id: granica
    name: Granica
    text: 'Miejsce, w którym zmienia się głębokość wody, a więc prędkość fali.'
  - id: promienie
    name: Promienie
    text: 'Za granicą skręcają ku normalnej, bo na płyciźnie fala jest wolniejsza.'
  - id: dlugosc-fali
    name: Długość fali przed i za granicą
    text: 'Na płyciźnie mniejsza, bo prędkość mniejsza, a częstotliwość ta sama.'
```

To zjawisko to **załamanie fali**. Widać je na każdej plaży: fale z otwartego morza nadbiegają ukośnie, ale przy brzegu, gdzie robi się płytko, skręcają i docierają do niego grzbietami ustawionymi prawie równolegle do linii brzegu.

Z dźwiękiem jest tak samo. Wieczorem nad jeziorem powietrze tuż przy wodzie bywa chłodniejsze niż wyżej, a w chłodnym powietrzu dźwięk biegnie wolniej. Promienie dźwięku skręcają w stronę chłodnej warstwy, czyli w dół, ku wodzie – i rozmowę z drugiego brzegu słychać zaskakująco wyraźnie. Według tej samej reguły załamuje się światło – zajmiemy się nim na następnych lekcjach.

## Zadania

```reveal
title: Zadanie 1 – zdjęcie fali w kuwecie
prompt: 'Na zdjęciu fali w kuwecie widać 6 kolejnych grzbietów. Odległość między pierwszym a szóstym wynosi 10 cm. Źródło drga z częstotliwością 15 Hz. Oblicz długość i prędkość fali.'
hint: 'Policz odstępy, a nie grzbiety: między 6 grzbietami jest 5 odstępów.'
parts:
  - label: 'a) Długość fali'
    task: '\lambda = ?'
    idea: '6 grzbietów to 5 odstępów, a każdy odstęp to jedna długość fali.'
    steps:
      - eq: '5\lambda = 10\ \text{cm}'
        op: 'Dzielimy przez $5$'
      - eq: '\lambda = 2\ \text{cm} = 0{,}02\ \text{m}'
    final: '\lambda = 2\ \text{cm}'
  - label: 'b) Prędkość fali'
    task: 'v = \lambda \cdot f'
    steps:
      - eq: 'v = 0{,}02\ \text{m} \cdot 15\ \text{Hz}'
      - eq: 'v = 0{,}3\ \frac{\text{m}}{\text{s}}'
    final: 'v = 0{,}3\ \text{m/s}'
```

```reveal
title: Zadanie 2 – fala na płyciźnie
prompt: 'Fala o częstotliwości 8 Hz i długości 3 cm wchodzi na płyciznę, gdzie biegnie z prędkością 0,16 m/s. Co dzieje się z jej częstotliwością, prędkością i długością? Oblicz długość fali na płyciźnie.'
hint: 'Każdy grzbiet z głębokiej wody przechodzi na płyciznę – ile grzbietów na sekundę dociera do granicy, tyle z niej wychodzi.'
idea: 'Częstotliwość się nie zmienia. Najpierw policz prędkość na głębokiej wodzie, potem długość fali na płyciźnie z nową prędkością.'
steps:
  - eq: 'v_1 = 0{,}03\ \text{m} \cdot 8\ \text{Hz} = 0{,}24\ \frac{\text{m}}{\text{s}}'
    op: 'Na płyciźnie: ta sama częstotliwość, mniejsza prędkość'
  - eq: '\lambda_2 = \frac{v_2}{f} = \frac{0{,}16\ \text{m/s}}{8\ \text{Hz}}'
  - eq: '\lambda_2 = 0{,}02\ \text{m} = 2\ \text{cm}'
final: '\lambda_2 = 2\ \text{cm}'
result: 'Częstotliwość zostaje 8 Hz, prędkość maleje z 0,24 m/s do 0,16 m/s, a długość fali z 3 cm do 2 cm.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jak jest ustawiony promień fali względem powierzchni falowych?'
    options:
      - text: 'Prostopadle do nich.'
        correct: true
      - text: 'Równolegle do nich.'
        feedback: 'Wzdłuż powierzchni falowej wszystkie punkty drgają tak samo – fala nie biegnie w tym kierunku. Biegnie w poprzek grzbietów.'
      - text: 'Pod kątem 45°.'
        feedback: 'Promień pokazuje kierunek biegu fali, a fala przesuwa grzbiety w poprzek, czyli prostopadle.'
      - text: 'Zależy to od częstotliwości fali.'
        feedback: 'Częstotliwość zmienia odstępy między grzbietami, ale nie kierunek promieni.'
  - question: 'Jaki kształt mają powierzchnie falowe dźwięku wysyłanego we wszystkie strony przez mały głośnik?'
    options:
      - text: 'Kule o środku w głośniku.'
        correct: true
      - text: 'Okręgi leżące na podłodze.'
        feedback: 'Okręgi widać na wodzie, bo tam fala biegnie po powierzchni. W powietrzu fala rozchodzi się w przestrzeni – na rysunku widzisz tylko przekrój kul.'
      - text: 'Płaszczyzny równoległe do membrany – w każdej odległości.'
        feedback: 'Tak wygląda fala z bardzo dużego źródła albo bardzo daleko od źródła. Blisko małego głośnika powierzchnie falowe są kuliste.'
      - text: 'Proste promienie biegnące od głośnika.'
        feedback: 'Proste od głośnika to promienie fali, a nie powierzchnie falowe.'
  - question: 'Co oznacza odległość między dwiema sąsiednimi powierzchniami falowymi tego samego rodzaju (np. grzbietami)?'
    options:
      - text: 'Długość fali.'
        correct: true
      - text: 'Amplitudę fali.'
        feedback: 'Amplituda to największe wychylenie z położenia równowagi, a nie odległość między grzbietami.'
      - text: 'Prędkość fali.'
        feedback: 'Prędkość to droga przebyta przez falę w ciągu sekundy. Odstęp grzbietów to długość fali.'
      - text: 'Okres fali.'
        feedback: 'Okres to czas, a nie odległość – mierzy się go w sekundach.'
  - question: 'Odsuwasz się od małego głośnika z 1 m na 4 m. Ile razy zmaleje natężenie dźwięku (pomiń tłumienie)?'
    options:
      - text: '16 razy'
        correct: true
      - text: '4 razy'
        feedback: 'Energia rozkłada się na powierzchnię kuli, która rośnie z kwadratem promienia: $4^2 = 16$.'
      - text: '2 razy'
        feedback: 'Natężenie maleje z kwadratem odległości, a odległość wzrosła 4 razy.'
      - text: 'Nie zmieni się – głośnik ma tę samą moc.'
        feedback: 'Moc jest ta sama, ale rozkłada się na coraz większą kulę.'
  - question: 'Fala na wodzie wchodzi ukośnie na płyciznę, gdzie biegnie wolniej. Co się zmienia? Zaznacz wszystkie poprawne odpowiedzi.'
    multiple: true
    options:
      - text: 'Długość fali maleje.'
        correct: true
      - text: 'Kierunek biegu fali – promienie skręcają ku normalnej.'
        correct: true
      - text: 'Częstotliwość maleje.'
        feedback: 'Ile grzbietów dociera do granicy w ciągu sekundy, tyle z niej wychodzi. Częstotliwość wyznacza źródło.'
      - text: 'Fala zmienia się z poprzecznej w podłużną.'
        feedback: 'Rodzaj fali zależy od tego, jak drga ośrodek, a nie od głębokości wody.'
```

## Podsumowanie

- **Powierzchnia falowa** łączy punkty, które drgają tak samo; najdalej wysunięta to **czoło fali**. **Promień fali** jest do nich prostopadły i pokazuje kierunek biegu fali i przenoszenia energii.
- Odległość między sąsiednimi powierzchniami falowymi tego samego rodzaju to długość fali $\lambda = \frac{v}{f}$.
- Małe źródło na wodzie daje **falę kolistą**, a w powietrzu – **kulistą** (kule zagęszczeń wokół głośnika). Daleko od źródła fala staje się prawie **płaska**, a promienie – równoległe.
- Natężenie fali kulistej maleje z kwadratem odległości, $I = \frac{P}{4\pi r^2}$, bo energia rozkłada się na coraz większą kulę.
- Gdy fala przechodzi do miejsca, gdzie biegnie wolniej, jej częstotliwość się nie zmienia, długość fali maleje, a promienie skręcają ku normalnej – to **załamanie fali**.
