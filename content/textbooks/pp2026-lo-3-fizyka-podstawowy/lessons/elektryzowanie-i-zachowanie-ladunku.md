---
title: "Elektryzowanie ciał i zasada zachowania ładunku: dokąd uciekają elektrony?"
requirements: ["VI.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego podczas elektryzowania ciał stałych przemieszczają się wyłącznie elektrony, a nie protony,
  - porównasz trzy sposoby elektryzowania ciał (przez tarcie, dotyk i indukcję elektrostatyczną) i wskażesz różnice między przewodnikiem a izolatorem,
  - wytłumaczysz, dlaczego naelektryzowana linijka przyciąga elektrycznie obojętne skrawki papieru oraz cienki strumień wody,
  - zastosujesz zasadę zachowania ładunku i pojęcie ładunku elementarnego w prostych obliczeniach.
keywords: [ładunek elektryczny, ładunek elementarny, zasada zachowania ładunku, elektryzowanie przez tarcie, elektryzowanie przez dotyk, indukcja elektrostatyczna, szereg tryboelektryczny, polaryzacja dielektryka]
---

## Iskra z klamki i balonik przyklejony do ściany

Zimą zdejmujesz wełniany sweter i słyszysz cichy trzask, a w ciemnym pokoju widać nawet drobne niebieskawe iskierki. Chwilę później dotykasz metalowej klamki i czujesz nieprzyjemne ukłucie w palec. Innym razem pocierasz gumowy balonik o suche włosy – włosy stają dęba, a balonik przykleja się do ściany albo przyciąga z biurka drobne skrawki papieru.

W języku potocznym mówimy wtedy, że sweter, włosy albo balonik „naelektryzowały się” lub „złapały prąd”. Fizyka zadaje jednak dwa znacznie głębsze pytania. Po pierwsze: **co właściwie przeskoczyło między swetrem a włosami, skoro nic nie było widać?** Po drugie: **skąd balonik „wziął” ten ładunek – czy go wyprodukował, czy komuś zabrał?**

## Głębokie „dlaczego?”: czemu wędrują tylko elektrony?

Zacznij od obrazu: po czym w ogóle poznajemy ładunek cząstki i dlaczego cały atom jest obojętny?

```scene
model: fizyka/po-czym-poznac-ladunek
title: 'Proton, elektron, neutron: kto ma jaki ładunek?'
caption: 'Przesuwaj cząstki po stole i patrz na żółte strzałki sił. Siła jest podana w jednostkach umownych (1 = siła w odległości jednej kratki). Rozmiary są umowne: elektron narysowano mniejszy, bo jest 1836 razy lżejszy od protonu.'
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
steps:
  - title: 'Proton: ładunek +e'
    text: 'Obok dużego ładunku dodatniego leży **proton**. Żółta strzałka pokazuje siłę: proton jest odpychany. Ładunku nie widać – poznajemy go po tym, jak cząstka reaguje na inne ładunki. Proton niesie porcję $+e$.'
    focus: proton
    state: { pokaz: 1, zrodlo: plus, atom: false, nazwy: znaki }
  - title: 'Elektron: ładunek −e'
    text: 'W tej samej odległości kładziemy **elektron**. Strzałka ma **tę samą długość**, ale przeciwny zwrot – elektron jest przyciągany. Jest 1836 razy lżejszy od protonu, a mimo to jego ładunek ma dokładnie tę samą wartość: $-e$.'
    state: { pokaz: 2, zrodlo: plus, atom: false, nazwy: znaki }
  - title: 'Neutron: ładunek zero'
    text: 'Przy **neutronie** nie ma żadnej strzałki. Siła elektryczna jest proporcjonalna do ładunku cząstki, a ładunek neutronu to zero – więc siły nie ma, niezależnie od odległości.'
    state: { pokaz: 3, zrodlo: plus, atom: false, nazwy: znaki }
  - title: Atom jest obojętny
    text: 'Elektron otacza proton chmurą – to atom wodoru. Odpychanie protonu i przyciąganie elektronu mają równe wartości i przeciwne zwroty, więc się znoszą: $(+e) + (-e) = 0$. Tak samo jest w każdym atomie, w którym liczba protonów równa się liczbie elektronów.'
    state: { pokaz: 3, zrodlo: plus, atom: true, nazwy: znaki }
  - title: Atom traci elektron
    text: 'Rozdzielamy atom. Elektron odchodzi – jest lekki i leży na zewnątrz atomu. Zostaje proton z ładunkiem $+e$, na który znów działa siła. Nikt nie dołożył tu protonu: ładunek dodatni to po prostu **niedobór elektronów**.'
    state: { pokaz: 3, zrodlo: plus, atom: false, nazwy: znaki }
  - title: Ujemna linijka zamiast dużego ładunku
    text: 'Zamieniamy duży ładunek na ujemny – tak działa potarta o sweter linijka. Zwroty obu sił się odwracają: teraz to elektron jest odpychany, a proton przyciągany. Na tym odpychaniu elektronów opierają się elektryzowanie przez indukcję i polaryzacja, które poznasz niżej.'
    state: { pokaz: 3, zrodlo: minus, atom: false, nazwy: znaki }
parts:
  - id: zrodlo
    name: Duży ładunek
    text: 'Ciało naelektryzowane, obok którego badamy cząstki. Znak zmienisz pod sceną: dodatni (niedobór elektronów) albo ujemny (nadmiar elektronów).'
  - id: proton
    name: Proton
    text: 'Cząstka z jądra atomu, ładunek $+e \approx +1{,}6 \cdot 10^{-19}\text{ C}$. W ciele stałym siedzi w jądrze uwięzionym w sieci krystalicznej, więc przy elektryzowaniu nie wędruje.'
  - id: elektron
    name: Elektron
    text: 'Ładunek $-e$ – tej samej wartości co ładunek protonu, przeciwnego znaku. Jest 1836 razy lżejszy i leży na zewnątrz atomu, dlatego to on przechodzi z ciała na ciało.'
  - id: neutron
    name: Neutron
    text: 'Druga cząstka z jądra. Ma ładunek zero, więc naelektryzowane ciało nie działa na niego siłą elektryczną.'
  - id: sila
    name: Siła elektryczna
    text: 'Żółta strzałka: zwrot i wartość siły, jaką duży ładunek działa na cząstkę. Bliżej dużego ładunku strzałka rośnie, dalej maleje.'
  - id: atom
    name: Atom wodoru
    text: 'Jeden proton i jeden elektron. Ładunki $+e$ i $-e$ dają razem zero, więc siły na atom jako całość się znoszą – atom jest elektrycznie obojętny.'
```

Każde ciało wokół Ciebie – kartka papieru, kubek, powietrze i Twój własny organizm – składa się z niewyobrażalnie wielkiej liczby atomów. W zwykłym, elektrycznie obojętnym atomie liczba dodatnich **protonów** w jądrze jest dokładnie równa liczbie ujemnych **elektronów** krążących wokół niego. Ich ładunki znoszą się do zera.

Żeby ciało przestało być obojętne, czyli uzyskało wypadkowy **ładunek elektryczny** (ang. *electric charge*), trzeba tę równowagę naruszyć: albo dodać trochę ładunków jednego znaku, albo trochę zabrać. I tutaj pojawia się kluczowa zagadka: **dlaczego przy pocieraniu balonika o włosy wędrują wyłącznie elektrony, a nigdy protony?**

Przyczyny są dwie i obie kryją się w budowie materii:

1. **Protony są uwięzione w ciężkich jądrach atomowych.** Jądra atomów tworzą szkielet cząsteczek i sieci krystalicznej ciał stałych – trzymają je potężne wiązania chemiczne. Przesunięcie protonu oznaczałoby wyrwanie całego jądra atomowego, czyli po prostu zniszczenie lub chemiczne przerobienie substancji!
2. **Elektron jest aż 1836 razy lżejszy od protonu** ($m_p \approx 1836\,m_e$) i leży na zewnętrznych powłokach atomu. Zewnętrzne (walencyjne) elektrony są związane ze swoim jądrem nieporównanie słabiej niż protony wewnątrz jądra. Wystarczy bliskie zetknięcie dwóch różnych powierzchni, aby część zewnętrznych elektronów przeszła z jednego ciała na drugie.

Zapamiętaj tę fundamentalną konsekwencję, która natychmiast porządkuje całą elektrostatykę ciał stałych:

- Ciało **naelektryzowane ujemnie** ma **nadmiar elektronów** (zabrało je innemu ciału).
- Ciało **naelektryzowane dodatnio** ma **niedobór elektronów** (oddało część swoich elektronów; nigdzie nie „dostarczono” mu dodatkowych protonów!).

```text
Atom obojętny:   6 protonów (+), 6 elektronów (-)  ->  ładunek wypadkowy: 0
Oddał 1 e-:      6 protonów (+), 5 elektronów (-)  ->  ładunek wypadkowy: +1e  (niedobór e-)
Przyjął 1 e-:    6 protonów (+), 7 elektronów (-)  ->  ładunek wypadkowy: -1e  (nadmiar e-)
```

## Skąd biorą się litery we wzorach? Słowniczek polsko-angielski

W fizyce symbole wielkości niemal zawsze pochodzą od angielskich lub łacińskich słów. Gdy poznasz to źródło, wzory przestają być zbiorem przypadkowych liter:

| wielkość / pojęcie po polsku | po angielsku (i źródło symbolu) | symbol | jednostka SI / wartość |
|---|---|---|---|
| ładunek elektryczny | *electric charge* (symbol z ang./łac. *quantity* – ilość ładunku) | $q$ lub $Q$ | kulomb ($\text{C}$, ang. *coulomb*) |
| ładunek elementarny | *elementary charge* (od *elementary* / *electron*) | $e$ | kulomb ($\text{C}$); $e \approx 1{,}6 \cdot 10^{-19}\text{ C}$ |
| liczba elektronów | *number of electrons* | $N$ lub $n$ | bezwymiarowa (sztuki) |
| przewodnik | *conductor* | – | – |
| izolator (dielektryk) | *insulator* / *dielectric* | – | – |

Każdy elektron niesie identyczną, niepodzielną w zwykłych zjawiskach „porcję” ładunku ujemnego równą $-e$, a każdy proton dokładnie $+e$. Mówimy, że **ładunek elektryczny jest skwantowany** (ang. *quantized*): nie może przyjąć zupełnie dowolnej wartości, lecz zawsze jest całkowitą wielokrotnością ładunku elementarnego:

$$
q = \pm N \cdot e, \qquad \text{gdzie } e \approx 1{,}6 \cdot 10^{-19}\text{ C}
$$

```callout
kind: ciekawostka
title: 'Ile elektronów mieści się w jednym kulombie?'
text: |
  Jednostka $1\text{ C}$ (kulomb, nazwana na cześć francuskiego fizyka Charles'a Coulomba) jest w elektrostatyce gigantyczna. Żeby zebrać ładunek $-1\text{ C}$, trzeba zgromadzić ponad sześć trylionów elektronów:

  $$
  N = \frac{1\text{ C}}{1{,}6 \cdot 10^{-19}\text{ C}}
  $$

  $$
  N = 6{,}25 \cdot 10^{18}
  $$

  Typowy naelektryzowany balonik nosi ładunek milion do miliarda razy mniejszy: rzędu nanokulombów ($1\text{ nC} = 10^{-9}\text{ C}$) albo mikrokulombów ($1\text{ }\mu\text{C} = 10^{-6}\text{ C}$).
```

## Zasada zachowania ładunku: portfel elektronów

Wyobraź sobie dwie osoby w zamkniętym pokoju. Pierwsza ma w portfelu $50\text{ zł}$, druga ma $50\text{ zł}$. Razem mają $100\text{ zł}$. Jeśli pierwsza odda drugiej $20\text{ zł}$, to teraz jedna ma $30\text{ zł}$, a druga $70\text{ zł}$ – zmienił się podział, ale łączna kwota w pokoju nadal wynosi $100\text{ zł}$.

Dokładnie tak samo działa natura z elektronami podczas elektryzowania. Tarcie nie „wytwarza” ładunku z niczego. Elektrony jedynie zmieniają właściciela: tyle, ile zyskało jedno ciało, dokładnie tyle musiało stracić drugie.

```callout
kind: definicja
title: 'Zasada zachowania ładunku elektrycznego (Conservation of electric charge)'
text: 'W układzie odizolowanym elektrycznie (czyli takim, który nie wymienia ładunków z otoczeniem) **algebraiczna suma ładunków wszystkich ciał jest stała**. Ładunku elektrycznego nie można stworzyć z niczego ani zniszczyć – można go jedynie przemieszczać między ciałami lub przesuwać wewnątrz jednego ciała.'
```

Zapis matematyczny tej zasady dla dwóch ciał, które wymieniły między sobą elektrony, jest bardzo prosty:

$$
q_1 + q_2 = q_1' + q_2'
$$

W szczególności, jeśli dwa początkowo obojętne ciała ($q_1 = 0$, $q_2 = 0$) potrą o siebie i jedno zyska ładunek $-4\text{ nC}$, to drugie musi mieć w tej samej chwili dokładnie $+4\text{ nC}$, bo $(-4\text{ nC}) + (+4\text{ nC}) = 0$.

## Przewodniki i izolatory – gdzie elektrony mogą spacerować?

Zajrzyj najpierw do wnętrza miedzianego drutu – zobaczysz, co w metalu może się poruszać, a co nie.

```scene
model: fizyka/przewodnik-od-srodka
title: 'Przewodnik od środka: sieć jonów i gaz elektronowy'
caption: 'Odcinek miedzianego drutu w ogromnym powiększeniu (model 3D – możesz go obracać). Proporcje są umowne: prawdziwy dryf elektronów jest miliardy razy wolniejszy od ich ruchu chaotycznego.'
height: 480
controls:
  - { id: napiecie, label: Pole elektryczne w metalu, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: sledz, label: Śledź jeden elektron, type: toggle, value: false }
steps:
  - title: Co w metalu stoi w miejscu?
    text: 'Dodatnie **jony** miedzi – jądra atomów z elektronami wewnętrznych powłok – tworzą sieć krystaliczną. Trzymają je sąsiedzi, więc tylko drgają wokół swoich miejsc. To w nich siedzą protony: żeby je przenieść, trzeba by wyrwać cały jon z sieci.'
    focus: jony
    state: { elektrony: false, obrecz: false, napiecie: 0, sledz: false, zmienny: false }
  - title: Gaz elektronowy
    text: 'Każdy atom miedzi oddał do wspólnej puli elektron z zewnętrznej powłoki. Te **swobodne elektrony** nie należą do żadnego atomu – wypełniają cały kawałek metalu jak gaz. Metal jako całość pozostaje obojętny: ładunek jonów równoważy ładunek elektronów.'
    focus: elektrony
    state: { elektrony: true, obrecz: false, napiecie: 0, sledz: false, zmienny: false }
  - title: Jeden elektron wędruje po całym metalu
    text: 'Śledzimy jeden elektron. Pędzi, odbija się od jonów, zmienia kierunek – i po chwili jest w zupełnie innym miejscu drutu. W izolatorze taki spacer jest niemożliwy: tam każdy elektron zostaje przy swoim atomie lub cząsteczce.'
    state: { elektrony: true, obrecz: false, napiecie: 0, sledz: true, zmienny: false }
  - title: Zbliżamy naelektryzowane ciało
    text: 'W metalu pojawia się pole elektryczne (żółte strzałki). Elektrony są ujemne, więc siła pcha je **przeciwnie** do strzałek: cała chmura powoli odpływa w jedną stronę, a jony zostają na miejscach. Tak właśnie elektrony w walcu uciekają od ujemnej pałeczki przy elektryzowaniu przez indukcję.'
    state: { elektrony: true, obrecz: true, napiecie: 60, sledz: true, zmienny: false }
  - title: Czego ten model nie pokazuje
    text: 'Scena pokazuje odcinek drutu w obwodzie: elektron, który wypłynie jednym końcem, wraca drugim. W odizolowanym walcu elektrony nie mają dokąd odpłynąć – gromadzą się na dalszym końcu, aż ich własne odpychanie zrównoważy pchnięcie z zewnątrz. Bliższy koniec zostaje wtedy z niedoborem elektronów, czyli dodatni.'
    state: { elektrony: true, obrecz: true, napiecie: 60, sledz: false, zmienny: false }
  - title: Twoja kolej
    text: 'Zmieniaj suwak i obserwuj limonkową obręcz – średnie położenie chmury elektronów. Przy zerze stoi w miejscu, przy silniejszym polu pełznie szybciej. Jony ani drgną z miejsca.'
    state: { elektrony: true, obrecz: true, napiecie: 30, sledz: false, zmienny: false }
parts:
  - id: przewod
    name: Kawałek metalu
    text: 'Odcinek miedzianego drutu. Jako całość jest obojętny – dodatni ładunek jonów równoważy ujemny ładunek swobodnych elektronów.'
  - id: jony
    name: Jony w sieci krystalicznej
    text: 'Dodatnie jony miedzi w węzłach sieci. Zawierają jądra z protonami i nie przemieszczają się – dlatego podczas elektryzowania ciał stałych protony nie wędrują.'
  - id: elektrony
    name: Swobodne elektrony
    text: 'Gaz elektronowy: elektrony z zewnętrznych powłok, wspólne dla całego kawałka metalu. To one przechodzą z ciała na ciało i przesuwają się wewnątrz przewodnika.'
  - id: sledzony
    name: Śledzony elektron
    text: 'Zwykły elektron z gazu elektronowego. Włącz „Śledź jeden elektron”, żeby zobaczyć jego drogę przez metal.'
  - id: pole
    name: Pole elektryczne
    text: 'Pchnięcie pochodzące od ładunków z zewnątrz, np. od zbliżonej naelektryzowanej pałeczki. Elektrony przesuwają się **przeciwnie** do strzałek, bo mają ładunek ujemny.'
  - id: srednia
    name: Średnie położenie elektronów
    text: 'Bez pola stoi w miejscu, choć każdy elektron z osobna pędzi. W polu cała chmura przesuwa się w jedną stronę.'
```

Zanim omówimy sposoby elektryzowania, warto rozróżnić dwie wielkie grupy materiałów ze względu na swobodę ruchu elektronów:

- **Przewodniki** (ang. *conductors*), np. metale (miedź, aluminium, stal), grafit, woda z rozpuszczonymi solami, ciało człowieka. W metalach część zewnętrznych elektronów odrywa się od macierzystych atomów i tworzy tzw. **gaz elektronowy** – chmurę swobodnych elektronów, które mogą błyskawicznie przemieszczać się po całym przedmiocie.
- **Izolatory / dielektryki** (ang. *insulators* / *dielectrics*), np. szkło, guma, plastik, suche drewno, bursztyn, suchy papier, suche powietrze. Tutaj wszystkie elektrony są mocno przywiązane do swoich atomów lub cząsteczek – nie potrafią wędrować z jednego końca przedmiotu na drugi, mogą się jedynie odrobinę przesunąć w obrębie własnej cząsteczki.

```callout
kind: wskazowka
title: 'Dlaczego metalowej łyżeczki trzymanej w gołej ręce nie naelektryzujesz tarciem?'
text: 'Podczas tarcia elektrony rzeczywiście przeskakują między metalem a tkaniną, ale ponieważ i metal, i ludzkie ciało są przewodnikami, nadmiarowy ładunek natychmiast spływa przez Twoją dłoń i buty do Ziemi. Jeśli jednak chwycisz metalowy pręt przez gumową rękawicę lub plastikową rączkę (izolator!), bez trudu go naelektryzujesz.'
```

## Trzy sposoby elektryzowania ciał

Ciało można naelektryzować na trzy główne sposoby: przez **tarcie**, przez **dotyk** oraz przez **indukcję elektrostatyczną**. Przejdź przez nie krok po kroku i zwróć uwagę na to, co w każdym przypadku robią elektrony.

```steps
title: 'Trzy mechanizmy elektryzowania – co dzieje się z elektronami?'
steps:
  - title: '1. Elektryzowanie przez tarcie (charging by friction)'
    text: 'Zetknij i potrzyj o siebie dwa różne materiały, na przykład gumowy balonik i suche włosy. Różne substancje przyciągają zewnętrzne elektrony z różną siłą – porządkuje to tzw. **szereg tryboelektryczny** (ang. *triboelectric series*). Guma „chce” elektronów mocniej niż keratyna włosów, więc przy ścisłym kontakcie powierzchnie wymieniają ładunek: balonik kradnie elektrony (staje się ujemny), a włosy tracą elektrony (stają się dodatnie). Oba ciała uzyskują ładunki **równych wartości, ale przeciwnych znaków**.'
  - title: '2. Elektryzowanie przez dotyk (charging by conduction)'
    text: 'Dotknij ujemnie naelektryzowaną pałeczką do obojętnej metalowej kuli zawieszonej na izolującej nitce. Nadmiarowe elektrony na pałeczce odpychają się nawzajem, więc część z nich ucieka w momencie styku na metalową kulę. Jeśli pałeczka była dodatnia (miała brak elektronów), to przyciągnie część elektronów z obojętnej kuli. W obu przypadkach dotyk dzieli ładunek tak, że oba ciała mają na końcu ładunek **tego samego znaku**.'
  - title: '3. Elektryzowanie przez indukcję (electrostatic induction)'
    text: 'Zbliż ujemnie naelektryzowaną pałeczkę do obojętnego metalowego walca – **bez dotykania!** Swobodne elektrony w metalu czują odpychanie i uciekają na dalszy koniec walca. Bliższy koniec zostaje z niedoborem elektronów (jest dodatni), a dalszy ma ich nadmiar (jest ujemny). Walec jako całość nadal jest obojętny, ale ładunki się rozsunęły. Gdy dotkniesz palcem dalszego końca (uziemienie), odpychane elektrony uciekną do Ziemi; po zabraniu palca i odsunięciu pałeczki walec pozostanie trwale naelektryzowany **przeciwnym znakiem** do pałeczki! (A gdyby pałeczka była dodatnia, elektrony podczas uziemienia przypłynęłyby z Ziemi na walec, czyniąc go ujemnym – Ziemia potrafi zarówno przyjmować, jak i oddawać elektrony).'
done: 'Wszystkie trzy mechanizmy opierają się wyłącznie na ruchu elektronów.'
```

Sprawdź, jak wygląda fragment szeregu tryboelektrycznego. Im wyżej substancja leży na liście, tym chętniej **oddaje** elektrony (elektryzuje się dodatnio); im niżej – tym silniej je **przyjmuje** (elektryzuje się ujemnie):

```text
(+) Łatwo oddaje elektrony (elektryzuje się dodatnio)
  ^  skóra ludzka
  |  szkło
  |  włosy ludzkie
  |  wełna, futro
  |  jedwab
  |  papier, bawełna
  |  bursztyn, guma (balon)
  |  ebonit, poliester
  |  PVC (plastikowa linijka / rura)
  v  teflon
(-) Silnie przyciąga elektrony (elektryzuje się ujemnie)
```

Właśnie dlatego potarcie szklanej pałeczki jedwabiem daje szkłu ładunek dodatni (jedwabowi ujemny), natomiast potarcie plastikowej linijki wełnianym swetrem daje linijce ładunek ujemny (swetrowi dodatni).

## Głębokie „dlaczego?”: czemu naelektryzowana linijka przyciąga obojętny papier i wodę?

To jedno z najciekawszych doświadczeń, jakie możesz wykonać w domu w trzydzieści sekund. Potrzyj plastikową linijkę o sweter, a potem zbliż ją do drobnych, całkowicie **obojętnych** skrawków papieru albo do bardzo cienkiego, spokojnego strumienia wody z kranu. Skrawki podskoczą do linijki, a strumień wody wyraźnie się ku niej wygnie!

Chwileczkę – skoro papier i woda są elektrycznie **obojętne**, to dlaczego ujemnie naelektryzowana linijka w ogóle je przyciąga?!

Odpowiedzią jest **polaryzacja dielektryka** (odmiana indukcji elektrostatycznej w izolatorze):

- W cząsteczkach papieru (celulozy) elektrony nie mogą wyjść ze swoich cząsteczek, ale ujemna linijka lekko odpycha chmury elektronowe w głąb każdej cząsteczki. Z kolei cząsteczki wody ($\text{H}_2\text{O}$) już same z siebie są naturalnymi **dipolami elektrycznymi** (mają lekko dodatnią stronę przy atomach wodoru i lekko ujemną przy atomie tlenu), więc pod wpływem ujemnej linijki obracają się dodatnim końcem w jej stronę!
- W rezultacie na powierzchni papieru lub wody zwróconej **ku linijce** pojawia się ładunek **dodatni**, a po przeciwnej stronie – ładunek **ujemny**.
- Teraz decyduje odległość! Ładunek dodatni (przyciągany przez linijkę) znajduje się **bliżej** linijki niż ładunek ujemny (odpychany przez linijkę). Siła elektryczna gwałtownie rośnie wraz ze zmniejszaniem odległości, dlatego **przyciąganie bliższych plusów wygrywa z odpychaniem dalszych minusów**.

```text
  Ujemna linijka      Skrawek papieru (obojętny, spolaryzowany)
  [ - - - - - ]   <== silne przyciąganie (+)   [ +  - ]  ==> słabsze odpychanie (-)
                       (bliżej!)                 (dalej!)
```

Z dokładnie tego samego powodu balonik przykleja się do neutralnej ściany – polaryzuje atomy farby i tynku, a potem przyciąga wyindukowane po bliższej stronie ładunki przeciwnego znaku. Natomiast w pracowni fizycznej obecność ładunku wykrywa **elektroskop** (ang. *electroscope*) – proste urządzenie z metalowym prętem i dwoma lekkimi listkami, które rozchylają się, gdy oba otrzymają ładunek tego samego znaku (przez dotyk albo chwilowo przez **indukcję elektrostatyczną w metalu**, gdy zbliżysz naelektryzowaną linijkę bez dotykania).

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1: Ile elektronów przeszło podczas tarcia?'
intro: 'Plastikową linijkę potarto o wełniany sweter; wcześniej oba ciała były obojętne. Dane: ładunek linijki $q = -3{,}2\text{ nC}$, ładunek elementarny $e = 1{,}6 \cdot 10^{-19}\text{ C}$. Szukane: liczba elektronów $N$, które przeszły ze swetra na linijkę, i ładunek swetra.'
idea: 'Tarcie nie wytwarza ładunku – przenosi gotowe elektrony z jednego ciała na drugie. Każdy elektron niesie tę samą, najmniejszą porcję ładunku $e$, więc ładunek ciała to „liczba elektronów razy $e$” – tak jak masa worka jednakowych ziaren to liczba ziaren razy masa jednego ziarna.'
parts:
  - label: 'a) Liczba elektronów'
    task: 'N = \frac{\lvert q \rvert}{e}'
    steps:
      - eq: 'q = -3{,}2\text{ nC} = -3{,}2 \cdot 10^{-9}\text{ C}'
        op: 'Zapisujemy, że ten ładunek to $N$ porcji po $e$'
        why: 'Przedrostek nano oznacza miliardową część: $1\text{ nC} = 10^{-9}\text{ C}$. Ładunek elementarny znamy w kulombach, więc ładunek linijki też wyrażamy w kulombach. Znak minus mówi, że linijka ma nadmiar elektronów.'
      - eq: '\lvert q \rvert = N \cdot e'
        op: 'Dzielimy obie strony przez $e$'
        why: 'Liczba elektronów jest dodatnia, dlatego bierzemy wartość ładunku bez znaku, $\lvert q \rvert$. Skoro $N$ porcji po $e$ daje razem $\lvert q \rvert$, to liczbę porcji dostaniemy, dzieląc całość przez jedną porcję.'
      - eq: 'N = \frac{\lvert q \rvert}{e}'
        op: 'Podstawiamy oba ładunki w kulombach'
      - eq: 'N = \frac{3{,}2 \cdot 10^{-9}\text{ C}}{1{,}6 \cdot 10^{-19}\text{ C}}'
        op: 'Skracamy kulomby i dzielimy osobno liczby, osobno potęgi'
        why: 'Kulomb przez kulomb daje samą liczbę – tak ma być, bo $N$ to liczba sztuk. Ułamek, w którym licznik i mianownik są iloczynami, możemy rozdzielić na iloczyn dwóch ułamków.'
      - eq: 'N = \frac{3{,}2}{1{,}6} \cdot \frac{10^{-9}}{10^{-19}}'
        op: 'Liczymy $3{,}2 : 1{,}6 = 2$ i odejmujemy wykładniki'
        why: '$\frac{10^{a}}{10^{b}} = 10^{a-b}$, bo przy dzieleniu wspólne czynniki $10$ się skracają. Tu $-9 - (-19) = -9 + 19 = 10$ – odjęcie liczby ujemnej to dodanie.'
    final: 'N = 2 \cdot 10^{10}'
  - label: 'b) Ładunek swetra'
    task: 'q_{\text{linijka}} + q_{\text{sweter}} = 0'
    idea: 'Zasada zachowania ładunku: przed potarciem oba ciała miały razem ładunek $0$. Elektrony tylko przeszły ze swetra na linijkę – nie zniknęły i nie powstały – więc suma ładunków nadal wynosi $0$.'
    steps:
      - eq: 'q_{\text{linijka}} + q_{\text{sweter}} = 0'
        op: 'Odejmujemy $q_{\text{linijka}}$ od obu stron'
      - eq: 'q_{\text{sweter}} = -q_{\text{linijka}}'
        op: 'Podstawiamy $q_{\text{linijka}} = -3{,}2\text{ nC}$'
        why: 'Minus przed liczbą ujemną daje plus. Fizycznie: sweter stracił dokładnie te elektrony, które zyskała linijka, więc ma ich niedobór – ładunek dodatni o tej samej wartości.'
      - eq: 'q_{\text{sweter}} = -(-3{,}2\text{ nC})'
    final: 'q_{\text{sweter}} = +3{,}2\text{ nC}'
result: 'Ze swetra na linijkę przeszło **$2 \cdot 10^{10}$**, czyli $20$ miliardów elektronów, a sweter ma ładunek **$+3{,}2\text{ nC}$**.'
```

```derivation
title: 'Przykład 2: Dwie identyczne metalowe kule po zetknięciu'
intro: 'Dwie identyczne metalowe kule na izolujących podstawkach zetknięto ze sobą, a potem rozsunięto. Dane: $q_1 = +6\text{ }\mu\text{C}$, $q_2 = -2\text{ }\mu\text{C}$. Szukane: ładunek każdej kuli po rozsunięciu i kierunek przepływu elektronów.'
idea: 'Ładunek nie powstaje i nie znika, więc po zetknięciu suma ładunków obu kul jest taka sama jak przed. W metalu elektrony płyną swobodnie – przepływają tak długo, aż dwie jednakowe kule podzielą się ładunkiem po równo, jak woda w dwóch jednakowych połączonych naczyniach.'
parts:
  - label: 'a) Ładunek każdej kuli'
    task: 'q_1'' = q_2'' = \frac{q_1 + q_2}{2}'
    steps:
      - eq: 'q_{\text{całk}} = q_1 + q_2 = (+6\text{ }\mu\text{C}) + (-2\text{ }\mu\text{C})'
        op: 'Dodajemy ładunki razem z ich znakami'
        why: 'Ładunki dodajemy jak liczby dodatnie i ujemne. Nadmiar elektronów na kuli 2 ($-$) zapełni część niedoboru elektronów na kuli 1 ($+$).'
      - eq: 'q_{\text{całk}} = +4\text{ }\mu\text{C}'
        op: 'Dzielimy ten ładunek po równo na dwie kule'
        why: 'Kule są jednakowe, więc żadna nie zatrzymuje elektronów mocniej niż druga – elektrony płyną, aż obie kule mają ten sam ładunek. Izolujące podstawki nie pozwalają ładunkowi uciec do otoczenia, więc dzielimy całe $+4\text{ }\mu\text{C}$.'
      - eq: 'q_1'' = q_2'' = \frac{+4\text{ }\mu\text{C}}{2}'
    final: 'q_1'' = q_2'' = +2\text{ }\mu\text{C}'
  - label: 'b) Kierunek przepływu elektronów'
    task: '\Delta q_2 = q_2'' - q_2'
    idea: 'W metalu płyną tylko elektrony, a one niosą ładunek ujemny. Gdy ładunek kuli rośnie, to znaczy, że kula oddała elektrony – ubyło jej „minusów”.'
    steps:
      - eq: '\Delta q_2 = (+2\text{ }\mu\text{C}) - (-2\text{ }\mu\text{C})'
        op: 'Odjęcie liczby ujemnej to dodanie: $2 + 2 = 4$'
        why: 'Kula 2 miała nadmiar elektronów ($-2\text{ }\mu\text{C}$), a teraz ma ich niedobór ($+2\text{ }\mu\text{C}$). Musiała więc oddać elektrony o łącznym ładunku $-4\text{ }\mu\text{C}$ – a jedyne miejsce, dokąd mogły odpłynąć, to kula 1.'
    final: '\Delta q_2 = +4\text{ }\mu\text{C}'
result: 'Po rozsunięciu każda kula ma ładunek **$+2\text{ }\mu\text{C}$**. **Elektrony przepłynęły z kuli 2 na kulę 1** i zmniejszyły niedobór elektronów na kuli 1 z $+6\text{ }\mu\text{C}$ do $+2\text{ }\mu\text{C}$.'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Szklana pałeczka i jedwab'
prompt: 'Obojętną szklaną pałeczkę potarto o obojętną chustkę z jedwabiu. W wyniku tarcia ze szkła na jedwab przeszło $5 \cdot 10^{11}$ elektronów. Oblicz ładunek pałeczki oraz ładunek jedwabiu po potarciu. Wynik wyraź w nanokulombach ($\text{nC}$).'
hint: 'Pomnóż liczbę elektronów $N$ przez ładunek elementarny $e = 1{,}6 \cdot 10^{-19}\text{ C}$. Pamiętaj, że utrata elektronów daje znak $+$, a ich zysk znak $-$.'
intro: 'Dane: $N = 5 \cdot 10^{11}$, $e = 1{,}6 \cdot 10^{-19}\text{ C}$. Szukane: ładunek pałeczki i ładunek jedwabiu w $\text{nC}$.'
idea: 'Przeniesiony ładunek to liczba elektronów razy ładunek jednego elektronu: $\lvert q \rvert = N \cdot e$. Znak ustalamy z tego, kto elektrony oddał (niedobór, $+$), a kto je dostał (nadmiar, $-$).'
steps:
  - eq: '\lvert q \rvert = N \cdot e'
    op: 'Podstawiamy $N$ i $e$'
  - eq: '\lvert q \rvert = 5 \cdot 10^{11} \cdot 1{,}6 \cdot 10^{-19}\text{ C}'
    op: 'Mnożymy osobno liczby, osobno potęgi'
    why: 'Kolejność mnożenia nie ma znaczenia, więc liczby zbieramy razem: $5 \cdot 1{,}6 = 8$. Potęgi o tej samej podstawie mnożymy, dodając wykładniki ($10^{a} \cdot 10^{b} = 10^{a+b}$, bo czynniki $10$ po prostu się zliczają): $11 + (-19) = -8$.'
  - eq: '\lvert q \rvert = 8 \cdot 10^{-8}\text{ C}'
    op: 'Przechodzimy na nanokulomby'
    why: '$1\text{ nC} = 10^{-9}\text{ C}$, więc potrzebujemy potęgi $10^{-9}$. Ponieważ $10^{-8} = 10 \cdot 10^{-9}$, jedną dziesiątkę przenosimy do liczby: $8 \cdot 10 = 80$.'
  - eq: '\lvert q \rvert = 80 \cdot 10^{-9}\text{ C} = 80\text{ nC}'
    op: 'Ustalamy znaki'
    why: 'Elektrony niosą ładunek ujemny. Szkło je oddało, więc ma ich niedobór – ładunek dodatni. Jedwab je przyjął, więc ma nadmiar – ładunek ujemny.'
final: 'q_{\text{szkło}} = +80\text{ nC}, \quad q_{\text{jedwab}} = -80\text{ nC}'
result: 'Pałeczka ma ładunek **$+80\text{ nC}$**, a jedwab **$-80\text{ nC}$**. Razem nadal $0$ – zgodnie z zasadą zachowania ładunku.'
```

```reveal
title: 'Zadanie 2: Dwa kolejne zetknięcia trzech metalowych kul'
prompt: 'Dwie jednakowe metalowe kule A i B mają ładunki $q_A = -10\text{ nC}$ oraz $q_B = +4\text{ nC}$. Kule zetknięto i rozsunięto, a potem kulę A zetknięto jeszcze z trzecią, identyczną, początkowo obojętną kulą C. Jakie są końcowe ładunki wszystkich trzech kul?'
hint: 'Zastosuj zasadę zachowania ładunku osobno dla pierwszego styku (A z B), a potem dla drugiego styku (A z C).'
intro: 'Dane: $q_A = -10\text{ nC}$, $q_B = +4\text{ nC}$, $q_C = 0$; kule są jednakowe. Szukane: końcowe ładunki kul A, B i C.'
idea: 'Przy każdym zetknięciu suma ładunków stykających się kul się nie zmienia, a dwie jednakowe kule dzielą ją po równo. Liczymy więc dwa razy to samo: najpierw dla pary A–B, potem dla pary A–C – z ładunkiem, który kula A ma po pierwszym styku.'
parts:
  - label: 'a) Pierwszy styk: A z B'
    task: 'q_A'' = q_B'' = \frac{q_A + q_B}{2}'
    steps:
      - eq: 'q_{AB} = q_A + q_B = (-10\text{ nC}) + (+4\text{ nC}) = -6\text{ nC}'
        op: 'Dzielimy po równo na dwie kule'
        why: 'Ujemna suma znaczy, że w parze A–B przeważa nadmiar elektronów. Ten nadmiar rozpływa się po obu jednakowych kulach po połowie.'
      - eq: 'q_A'' = q_B'' = \frac{-6\text{ nC}}{2}'
    final: 'q_A'' = q_B'' = -3\text{ nC}'
  - label: 'b) Drugi styk: A z obojętną kulą C'
    task: 'q_A'''' = q_C'''' = \frac{q_A'' + q_C}{2}'
    steps:
      - eq: 'q_{AC} = q_A'' + q_C = (-3\text{ nC}) + 0\text{ nC} = -3\text{ nC}'
        op: 'Znów dzielimy po równo'
        why: 'Kula B w drugim styku nie bierze udziału, więc zostaje z ładunkiem $-3\text{ nC}$. Nadmiar elektronów z kuli A rozpływa się teraz po kulach A i C.'
      - eq: 'q_A'''' = q_C'''' = \frac{-3\text{ nC}}{2}'
    final: 'q_A'''' = q_C'''' = -1{,}5\text{ nC}'
result: 'Końcowe ładunki: **$q_A = -1{,}5\text{ nC}$**, **$q_B = -3\text{ nC}$** oraz **$q_C = -1{,}5\text{ nC}$**. Sprawdzenie: $(-1{,}5\text{ nC}) + (-3\text{ nC}) + (-1{,}5\text{ nC}) = -6\text{ nC}$ – tyle, ile kule A, B i C miały razem na początku.'
```

## Utrwal pojęcia i terminologię angielską

```flashcards
title: 'Fiszki polsko-angielskie: elektrostatyka podstawowa'
cards:
  - { front: 'Ładunek elektryczny (symbol $q$, jednostka $\text{C}$)', back: 'ang. *electric charge* – symbol $q$ pochodzi od słowa *quantity* (ilość); jednostka to kulomb ($\text{C}$).' }
  - { front: 'Ładunek elementarny ($e$)', back: 'ang. *elementary charge* – najmniejsza swobodna porcja ładunku: $e \approx 1{,}6 \cdot 10^{-19}\text{ C}$.' }
  - { front: 'Elektryzowanie przez tarcie', back: 'ang. *charging by friction* – wymiana elektronów przy pocieraniu dwóch różnych materiałów; ciała zyskują ładunki przeciwnych znaków.' }
  - { front: 'Elektryzowanie przez dotyk', back: 'ang. *charging by conduction* – przekazanie części elektronów w punkcie styku; ciała uzyskują ładunek tego samego znaku.' }
  - { front: 'Indukcja elektrostatyczna', back: 'ang. *electrostatic induction* – rozsunięcie ładunków w ciele obojętnym pod wpływem zbliżonego (bez dotyku!) ciała naelektryzowanego.' }
  - { front: 'Przewodnik i izolator', back: 'ang. *conductor* (ma swobodne elektrony, np. metal) oraz *insulator / dielectric* (elektrony związane z atomami, np. plastik, szkło).' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: elektryzowanie i zachowanie ładunku'
questions:
  - question: 'Dlaczego podczas pocierania ebonitowej pałeczki o sukno przemieszczają się wyłącznie elektrony, a nigdy protony?'
    options:
      - text: 'Protony są uwięzione w ciężkich jądrach atomowych tworzących strukturę ciała stałego, a elektrony na zewnętrznych powłokach są 1836 razy lżejsze i znacznie słabiej związane.'
        correct: true
      - text: 'Protony mają ładunek dodatni, więc nie oddziałują z innymi atomami.'
        feedback: 'Protony oddziałują elektrycznie tak samo mocno jak elektrony (mają ładunek $+e$), ale są głęboko wewnątrz ciężkich jąder atomowych.'
      - text: 'W ebonicie i suknie nie ma protonów, są w nich same elektrony.'
        feedback: 'Każdy atom zawiera zarówno protony (w jądrze), jak i elektrony.'
  - question: 'Do obojętnej metalowej kulki zbliżono (bez dotykania) dodatnio naelektryzowaną pałeczkę szklaną. Co dzieje się w kulce?'
    options:
      - text: 'Swobodne elektrony przesuwają się ku pałeczce, więc bliższa strona kulki staje się ujemna, a dalsza dodatnia.'
        correct: true
      - text: 'Protony w metalu uciekają na dalszą stronę kulki.'
        feedback: 'Protony nie przemieszczają się w ciele stałym – wędrują wyłącznie swobodne elektrony, które są przyciągane przez dodatnią pałeczkę.'
      - text: 'Z powietrza przeskakują protony i kulka staje się ujemna jako całość.'
        feedback: 'Bez dotyku (i bez iskry lub uziemienia) całkowity ładunek kulki pozostaje równy zeru – zmienia się tylko jego rozkład.'
  - question: 'Dlaczego ujemnie naelektryzowany grzebień przyciąga elektrycznie obojętne skrawki papieru?'
    options:
      - text: 'Grzebień polaryzuje cząsteczki papieru tak, że ładunki dodatnie znajdują się bliżej grzebienia niż ujemne, dlatego siła przyciągania przeważa nad odpychaniem.'
        correct: true
      - text: 'Grzebień najpierw dotyka papieru na odległość i przekazuje mu swój ujemny ładunek.'
        feedback: 'Gdyby oba ciała były ujemne, to by się odpychały, a nie przyciągały!'
      - text: 'Papier jest dobrym przewodnikiem, z którego uciekają jądra atomowe.'
        feedback: 'Papier jest izolatorem, a jądra atomowe nie uciekają z materiału.'
  - question: 'Dwie identyczne metalowe kule o ładunkach $+8\text{ }\mu\text{C}$ i $-14\text{ }\mu\text{C}$ zetknięto i rozsunięto. Jaki ładunek ma teraz każda z nich?'
    options:
      - text: '$-3\text{ }\mu\text{C}$'
        correct: true
      - text: '$+3\text{ }\mu\text{C}$'
        feedback: 'Dodaj ładunki ze znakami: $(+8) + (-14) = -6\text{ }\mu\text{C}$. Podzielone na dwie równe kule daje $-3\text{ }\mu\text{C}$.'
      - text: '$-11\text{ }\mu\text{C}$'
        feedback: 'Nie odejmujemy wartości – dodajemy algebraicznie ze znakami (suma wynosi $-6\text{ }\mu\text{C}$), a potem dzielimy przez $2$.'
    explanation: |
      Z zasady zachowania ładunku obliczamy całkowity ładunek obu kul:

      $$
      q_{\text{całk}} = (+8\text{ }\mu\text{C}) + (-14\text{ }\mu\text{C})
      $$

      $$
      q_{\text{całk}} = -6\text{ }\mu\text{C}
      $$

      Ponieważ kule są identycznymi przewodnikami, każda z nich otrzymuje połowę całkowitego ładunku:

      $$
      q' = \frac{-6\text{ }\mu\text{C}}{2}
      $$

      $$
      q' = -3\text{ }\mu\text{C}
      $$
```

## Podsumowanie

- W ciałach stałych za elektryzowanie odpowiadają wyłącznie **elektrony** – protony są uwięzione w ciężkich jądrach atomowych ($m_p \approx 1836\,m_e$). Ciało dodatnie ma **niedobór** elektronów, a ciało ujemne ich **nadmiar**.
- **Zasada zachowania ładunku** (*conservation of electric charge*) mówi, że w układzie izolowanym całkowity ładunek nie zmienia się: elektrony nie powstają znikąd, lecz tylko przemieszczają się między ciałami.
- Ładunek jest skwantowany: każdy ładunek to wielokrotność ładunku elementarnego $e \approx 1{,}6 \cdot 10^{-19}\text{ C}$.
- Ciała elektryzujemy przez **tarcie** (różne znaki, decyduje szereg tryboelektryczny), **dotyk** (ten sam znak) oraz **indukcję elektrostatyczną** (rozsunięcie ładunków bez dotyku; po uziemieniu daje znak przeciwny).
- Obojętne skrawki papieru czy strumień wody są przyciągane przez naelektryzowane ciało wskutek **polaryzacji**: bliżej leżą ładunki przyciągane, więc siła przyciągania wygrywa z odpychaniem.
