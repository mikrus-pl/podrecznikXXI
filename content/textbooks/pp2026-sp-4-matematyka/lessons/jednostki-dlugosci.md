---
title: Milimetr, centymetr, metr, kilometr
requirements: ["kl4-6.2.2"]
minutes: 45
status: szkic
goals:
  - poznasz jednostki długości od milimetra do kilometra i ich skróty,
  - zrozumiesz znaczenie przedrostków kilo, decy, centy i mili,
  - dobierzesz właściwą jednostkę długości i oszacujesz wymiary przedmiotów wokół siebie.
keywords: [długość, milimetr, centymetr, decymetr, metr, kilometr, przedrostki, szacowanie]
---

## Dlaczego ławka miała dwie różne długości?

Filip i Maja chcieli sprawdzić, czy ich biurko zmieści się pod oknem. Nie mieli pod ręką linijki, więc zmierzyli blat rozstawioną dłonią. Filipowi wyszło **6 dłoni**, a Mai **7 dłoni** – przecież mierzyli ten sam stół!

Skąd wzięła się różnica? Dłoń Filipa była trochę szersza niż dłoń Mai. Dawniej ludzie często mierzyli łokciami, stopami albo krokami, ale każdy człowiek ma inną stopę i inny krok. W sklepie z materiałami albo na budowie kończyło się to ciągłymi kłótniami.

Dlatego umówiliśmy się na **wspólne jednostki długości**, takie same w każdym mieście i niemal na całym świecie. Podstawową jednostką długości jest **metr (1 m)**.

```callout
kind: ciekawostka
title: Dawne miary z ciała człowieka
text: 'Zanim wymyślono metr, używano stopy (długości ludzkiej stopy), cala (szerokości kciuka) i łokcia (od łokcia do czubka palców). Do dziś niektóre ekrany telefonów czy telewizorów podaje się w calach – jeden cal to w przybliżeniu 2 cm i 5 mm.'
```

## Pięć jednostek i ich tajemnicze przedrostki

Gdy mierzysz grubość monety, metr jest stanowczo za duży. Gdy mierzysz drogę z domu do parku w sąsiednim mieście, metr jest o wiele za mały. Zamiast wymyślać zupełnie nowe nazwy, dokładamy do słowa **metr** krótkie cząstki na początku – **przedrostki**. Każdy przedrostek ma stałe znaczenie.

Wszystkie jednostki długości mieszczą się w jednej tablicy – każda kolumna jest 10 razy większa od sąsiadki z prawej.

```scene
model: matematyka/tablica-jednostek
title: Tablica jednostek długości
caption: Kliknij nazwę jednostki nad kolumną, żeby przeczytać tę samą długość w innej jednostce. Strzałki dokładają i zabierają po jednej jednostce.
height: 450
params: { uklad: dlugosc, zakres: km-mm }
controls:
  - { id: miarka, label: Pasek-linijka, type: toggle, value: true }
steps:
  - title: Milimetr
    text: 'Najmniejsza kolumna to **milimetry**. Tu leży **1 mm**.'
    state: { uklad: dlugosc, zakres: km-mm, wartosc: 1, w: mm, jednostka: mm, para: "" }
  - title: Centymetr
    text: '**1 cm** zajmuje kolumnę cm. Czytany w milimetrach daje zero w kolumnie mm: $1\text{ cm} = 10\text{ mm}$.'
    state: { uklad: dlugosc, zakres: km-mm, wartosc: 1, w: cm, jednostka: mm, para: "" }
  - title: Decymetr
    text: '**1 dm** to 10 cm – o jedną kolumnę dalej w lewo.'
    state: { uklad: dlugosc, zakres: km-mm, wartosc: 1, w: dm, jednostka: cm, para: "" }
  - title: Metr
    text: '**1 m** = 10 dm = 100 cm = 1000 mm. Kliknij „mm” – przecinek przeskoczy, a do niego dojdą zera.'
    state: { uklad: dlugosc, zakres: km-mm, wartosc: 1, w: m, jednostka: cm, para: "" }
  - title: Kilometr
    text: 'Między kolumną m a kolumną km są jeszcze dwie kolumny bez nazwy. Dlatego $1\text{ km} = 1000\text{ m}$.'
    state: { uklad: dlugosc, zakres: km-mm, wartosc: 1, w: km, jednostka: m, para: "" }
  - title: Twoja kolej
    text: 'Ustaw strzałkami **35 cm** i przeczytaj tę długość w milimetrach i w decymetrach.'
    state: { uklad: dlugosc, zakres: km-mm, wartosc: 0, w: cm, jednostka: cm, para: "" }
parts:
  - id: tablica
    name: Tablica jednostek
    text: 'Kolumny od kilometrów do milimetrów. Każda jest 10 razy większa od kolumny po prawej.'
  - id: jednostka
    name: Wybrana jednostka
    text: 'W tej jednostce czytamy długość. Kliknij inną nazwę nad kolumną, żeby ją zmienić.'
  - id: odczyt
    name: Odczyt
    text: 'Ta sama długość w wybranej jednostce i w pozostałych.'
  - id: miarka
    name: Pasek-linijka
    text: 'Obraz długości: żółte pole to jedna cała jednostka.'
```

```steps
title: Rodzina metra – od najmniejszej do największej jednostki
steps:
  - icon: 🔬
    title: Milimetr (mm)
    text: 'Przedrostek **mili** oznacza jedną tysięczną część ($\frac{1}{1000}$). Gdy podzielisz metr na **1000** równych kawałków, jeden taki kawałeczek to **1 milimetr (1 mm)**. Tyle wynosi mniej więcej grubość karty do gry albo cienkiej kreski narysowanej twardym ołówkiem.'
  - icon: 📏
    title: Centymetr (cm)
    text: 'Przedrostek **centy** oznacza jedną setną część ($\frac{1}{100}$). Metr mieści dokładnie **100 centymetrów**. Na linijce **1 cm** to 10 milimetrów, a w zeszycie w kratkę – dokładnie **2 kratki**. Szerokość paznokcia małego palca to około 1 cm.'
  - icon: ✋
    title: Decymetr (dm)
    text: 'Przedrostek **decy** oznacza jedną dziesiątą część ($\frac{1}{10}$). Metr składa się z **10 decymetrów**, więc **1 dm = 10 cm** (czyli 20 kratek w zeszycie). Szerokość dłoni czwartoklasisty wraz z kciukiem to właśnie około 1 dm.'
  - icon: 🚪
    title: Metr (m)
    text: 'To nasza główna jednostka. Klamka w drzwiach jest zwykle umieszczona na wysokości około **1 m** od podłogi. Jeden duży krok dorosłego człowieka albo szerokość zwykłych drzwi w szkole to też około **1 m**.'
  - icon: 🛣️
    title: Kilometr (km)
    text: 'Przedrostek **kilo** oznacza **1000 razy więcej**. Zatem **1 kilometr (1 km) = 1000 m**. Taki dystans przejdziesz spokojnym marszem w około 12–15 minut. Na dużym stadionie lekkoatletycznym (jedna pętla ma 400 m) kilometr to dwa i pół okrążenia.'
done: Znam już całą piątkę!
```

```callout
kind: definicja
title: Co oznaczają przedrostki?
text: '**kilo** – tysiąc razy więcej ($1000$), **decy** – dziesiąta część ($\frac{1}{10}$), **centy** – setna część ($\frac{1}{100}$), **mili** – tysięczna część ($\frac{1}{1000}$). Te same przedrostki spotkasz później w jednostkach masy, pojemności, a nawet w informatyce!'
```

## Ściągawka z przykładami z życia

Spójrz na tabelę. Dzięki prostym porównaniom łatwo zapamiętasz, jak duża jest każda jednostka.

| Jednostka | Skrót | Związek z innymi jednostkami | Z czym łatwo skojarzyć? |
|---|:---:|---|---|
| milimetr | **mm** | $10\text{ mm} = 1\text{ cm}$ | grubość monety 1 gr (ok. 1 mm) |
| centymetr | **cm** | $1\text{ cm} = 10\text{ mm}$ | dwie kratki w zeszycie |
| decymetr | **dm** | $1\text{ dm} = 10\text{ cm}$ | długość nowego małego telefonu albo szerokość dłoni |
| metr | **m** | $1\text{ m} = 10\text{ dm}$, $1\text{ m} = 100\text{ cm}$ | wysokość klamki od podłogi |
| kilometr | **km** | $1\text{ km} = 1000\text{ m}$ | droga z domu do oddalonej szkoły (ok. 15 min spaceru) |

```callout
kind: zapamietaj
title: Złota drabinka długości
text: '$1\text{ km} = 1000\text{ m}$ · $1\text{ m} = 10\text{ dm}$ · $1\text{ dm} = 10\text{ cm}$ · $1\text{ cm} = 10\text{ mm}$. Zauważ też, że $1\text{ m} = 100\text{ cm}$ oraz $1\text{ m} = 1000\text{ mm}$.'
```

## Jak dobrze szacować długości?

Nie zawsze masz przy sobie miarkę. Umiejętność **szacowania** (czyli mądrego oceniania na oko) przydaje się każdego dnia – na przykład wtedy, gdy zastanawiasz się, czy nowy plecak zmieści się w szafce albo czy wynik w zadaniu ma sens.

Jeśli w zadaniu wyjdzie komuś, że ołówek ma długość `18 m`, to od razu zapala się czerwona lampka: ołówek jest przecież krótszy niż zeszyt, więc chodziło o `18 cm`!

```callout
kind: wskazowka
title: Twoje własne miarki zawsze pod ręką
text: 'Zmierz raz linijką: szerokość swojego palca wskazującego (często blisko 1 cm), rozpiętość dłoni od kciuka do małego palca (często około 15–17 cm) i długość swojego kroku (około 50–60 cm). Dzięki temu zawsze szybko oszacujesz wymiary!'
```

## Twoja kolej

```order
title: Od najmniejszej do największej
task: Ułóż jednostki długości w kolejności rosnącej – od najmniejszej do największej.
items:
  - milimetr (mm)
  - centymetr (cm)
  - decymetr (dm)
  - metr (m)
  - kilometr (km)
```

```match
title: Dobierz sensowną miarę do przedmiotu
pairs:
  - { left: 'długość biedronki', right: '6 mm' }
  - { left: 'długość szkolnej linijki', right: '20 cm' }
  - { left: 'wysokość szkolnej tablicy', right: '12 dm' }
  - { left: 'długość boiska szkolnego', right: '45 m' }
  - { left: 'trasa wycieczki rowerowej', right: '14 km' }
```

```reveal
title: Zadanie 1 – detektyw jednostek
prompt: 'W notatce Kacpra pogubiły się nazwy jednostek. Uzupełnij luki tak, aby zdania miały sens: „Mój piesek ma w kłębie 35 ___, długość smyczy to 2 ___, mrówka na chodniku miała 4 ___, a do parku szliśmy dokładnie 1 ___.”'
hint: Pomyśl o przykładach z tabeli – czym mierzymy małego owada, a czym trasę spaceru?
answer: 'Piesek ma **35 cm** (około trzech i pół decymetra), smycz ma **2 m**, mrówka miała **4 mm**, a droga do parku to **1 km**.'
```

```reveal
title: Zadanie 2 – sprawdzamy w zeszycie
prompt: 'Jedna kratka w zeszycie ma bok długości 5 mm. Ile kratek ma odcinek o długości 1 cm? A ile kratek ma odcinek o długości 1 dm?'
hint: Przypomnij sobie, ile milimetrów mieści się w 1 cm oraz ile centymetrów mieści się w 1 dm.
steps:
  - label: 'Krok 1 – Zamieniamy $1\text{ cm}$ na milimetry'
    eq: '1\text{ cm} = 10\text{ mm}'
    op: 'Dzielimy $10\text{ mm}$ przez bok jednej kratki ($5\text{ mm}$)'
    why: 'Sprawdzamy, ile kratek po $5\text{ mm}$ zmieści się w jednym centymetrze.'
  - label: 'Krok 2 – Liczba kratek w $1\text{ cm}$'
    eq: '10\text{ mm} : 5\text{ mm} = 2'
    note: 'Odcinek długości $1\text{ cm}$ ma dokładnie $2$ kratki.'
    op: 'Zamieniamy $1\text{ dm}$ na centymetry'
    why: 'Skoro wiemy, ile kratek ma $1\text{ cm}$, łatwo policzymy liczbę kratek w całym decymetrze.'
  - label: 'Krok 3 – Zamiana $1\text{ dm}$ na centymetry'
    eq: '1\text{ dm} = 10\text{ cm}'
    op: 'Mnożymy $10\text{ cm}$ przez $2$ kratki na każdy centymetr'
    why: 'Każdy z dziesięciu centymetrów to dokładnie $2$ kratki.'
  - label: 'Krok 4 – Liczba kratek w $1\text{ dm}$'
    eq: '10 \cdot 2 = 20'
result: 'Odcinek długości **$1\text{ cm}$** ma **$2$ kratki**, a odcinek długości **$1\text{ dm}$** ma **$20$ kratek**.'
```

## Sprawdź się

```quiz
title: Jednostki długości i przedrostki
questions:
  - question: Co oznacza przedrostek „kilo” w słowie kilometr?
    options:
      - text: '1000 razy więcej'
        correct: true
      - text: '100 razy więcej'
        feedback: Z liczbą 100 wiąże się przedrostek „centy” (setna część), a nie „kilo”.
      - text: '10 razy mniej'
        feedback: Jedna dziesiąta to przedrostek „decy”.
      - text: '1000 razy mniej'
        feedback: Jedna tysięczna to przedrostek „mili”.
    explanation: 'Przedrostek „kilo” zawsze oznacza tysiąc: 1 kilometr = 1000 metrów.'
  - question: Która jednostka najlepiej nadaje się do podania grubości zeszytu?
    options:
      - text: milimetr (mm)
        correct: true
      - text: metr (m)
        feedback: Metr to wysokość klamki w drzwiach – zeszyt jest o wiele cieńszy.
      - text: decymetr (dm)
        feedback: 1 dm to 10 cm – tyle miałby stos kilkunastu zeszytów.
      - text: kilometr (km)
  - question: Ile centymetrów mieści się w jednym decymetrze (1 dm)?
    options:
      - text: '10 cm'
        correct: true
      - text: '100 cm'
        feedback: 100 cm to cały metr, a decymetr to dziesiąta część metra.
      - text: '1000 cm'
      - text: '5 cm'
  - question: Który zapis najlepiej pasuje do wzrostu ucznia klasy czwartej?
    options:
      - text: '142 cm'
        correct: true
      - text: '142 mm'
        feedback: 142 mm to trochę ponad 14 cm – tyle ma długopis!
      - text: '142 dm'
        feedback: 142 dm to ponad 14 metrów – wysokość czteropiętrowego budynku!
      - text: '142 m'
  - question: Zaznacz wszystkie zdania prawdziwe.
    multiple: true
    options:
      - text: '1 m to 100 cm.'
        correct: true
      - text: '1 cm to 10 mm.'
        correct: true
      - text: 'Przedrostek „mili” oznacza tysięczną część.'
        correct: true
      - text: '1 km to 100 m.'
        feedback: Kilometr to 1000 metrów, a nie 100.
```

## Podsumowanie

- Podstawową jednostką długości jest **metr (m)**. Mniejsze jednostki to **decymetr (dm)**, **centymetr (cm)** i **milimetr (mm)**, a większą jednostką jest **kilometr (km)**.
- Przedrostki mówią od razu, jaka to część lub wielokrotność: **kilo** = $1000$, **decy** = $\frac{1}{10}$, **centy** = $\frac{1}{100}$, **mili** = $\frac{1}{1000}$.
- Zapamiętaj kluczowe równości: $1\text{ km} = 1000\text{ m}$, $1\text{ m} = 10\text{ dm}$, $1\text{ m} = 100\text{ cm}$, $1\text{ m} = 1000\text{ mm}$, $1\text{ dm} = 10\text{ cm}$, $1\text{ cm} = 10\text{ mm}$.
- Przed każdym pomiarem warto **oszacować** długość i sprawdzić, czy wybrana jednostka ma sens w życiu codziennym.
