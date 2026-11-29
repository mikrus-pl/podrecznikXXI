---
title: "Światło, którego nie widać: rodzina fal elektromagnetycznych"
requirements: ["2.p1.1", "2.p1.3"]
minutes: 45
status: szkic
goals:
  - poznasz siedem rodzajów fal elektromagnetycznych i przekonasz się, że różni je tylko częstotliwość,
  - powiążesz barwę światła z częstotliwością fali,
  - podasz przykłady, gdzie te fale występują i do czego służą,
  - wyjaśnisz, dlaczego mówimy osobno o „świetle” i o „falach radiowych”, choć to to samo zjawisko.
keywords: [widmo fal elektromagnetycznych, fale radiowe, mikrofale, podczerwień, światło widzialne, nadfiolet, promieniowanie rentgenowskie, promieniowanie gamma, barwa, częstotliwość]
---

## Niewidzialny błysk z pilota

Weź pilota od telewizora. Skieruj go w swoją stronę i naciśnij dowolny przycisk. Nic nie widać.

Teraz włącz w telefonie aparat (najlepiej przedni, ten do selfie), skieruj pilota w obiektyw i naciśnij przycisk jeszcze raz. Na ekranie telefonu dioda pilota **błyska**.

Pilot naprawdę świeci – tylko takim światłem, którego ludzkie oko nie rejestruje, a matryca aparatu tak. Ile jeszcze jest wokół nas takiego „światła”, którego nie widzimy?

## Jedno zjawisko, różne częstotliwości

Z poprzedniej lekcji wiesz, że drgający ładunek wysyła falę elektromagnetyczną. Wiesz też, że im szybciej drga, tym krótsza fala.

Nic nie każe ładunkowi drgać akurat tak, żeby wyszło światło widzialne. Może drgać wolniej albo szybciej – **dowolnie**.

```steps
title: Co się zmienia, a co nie?
steps:
  - icon: 🚀
    text: '**Prędkość** się nie zmienia. W próżni każda fala elektromagnetyczna biegnie około 300 000 km/s.'
  - icon: 🔁
    text: '**Częstotliwość** może być dowolna: od kilku drgań na sekundę do tryliardów drgań na sekundę.'
  - icon: 📏
    text: '**Długość fali** wynika z częstotliwości. Skoro każda fala biegnie z tą samą prędkością, to szybsze drgania wysyłają grzbiety gęściej, jeden tuż za drugim – więc **im większa częstotliwość, tym krótsza fala**. (Zapisujemy to krótko: prędkość = długość fali · częstotliwość.)'
  - title: Wniosek
    text: 'Fale elektromagnetyczne tworzą **jedną rodzinę**. Ustawione według częstotliwości tworzą **widmo fal elektromagnetycznych**. Nazwy takie jak „fale radiowe”, „światło” czy „nadfiolet” to tylko etykiety kolejnych odcinków tego samego widma.'
done: Zobaczmy całość
```

```scene
model: fizyka/widmo
title: Rodzina fal elektromagnetycznych
caption: 'Wybierz rodzaj fali przyciskiem albo złap taśmę i przeciągnij ją w bok, jak skalę starego radia. Nad taśmą zmienia się fala, a oko pokazuje, czy ją widzi.'
height: 520
markers: false
controls:
  - id: pasmo
    label: Rodzaj fali
    type: choice
    value: widzialne
    options:
      - { value: radio, label: radiowe }
      - { value: mikrofale, label: mikrofale }
      - { value: podczerwien, label: podczerwień }
      - { value: widzialne, label: światło }
      - { value: nadfiolet, label: nadfiolet }
      - { value: rentgen, label: rentgenowskie }
      - { value: gamma, label: gamma }
  - { id: miejsce, label: Przesuń taśmę, type: slider, min: 0, max: 100, step: 0.1, value: 61.7 }
  - { id: lupa, label: Powiększ pasmo widzialne, type: toggle, value: false }
  - { id: calosc, label: Całe widmo naraz, type: toggle, value: false }
steps:
  - title: Jedna fala, wiele nazw
    text: 'Na taśmie leży cała rodzina fal elektromagnetycznych – od radiowych po gamma. To wciąż **to samo zjawisko**: drgające pole, które w próżni biegnie zawsze tak samo szybko. Różni je tylko **częstotliwość** drgań, a więc i długość fali.'
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: true, lupa: false, miejsce: 61.7 }
  - title: Fale radiowe
    text: 'Najdłuższe fale: od metra do wielu kilometrów. Ta ma około 3 metrów i drga 100 milionów razy na sekundę – na takich nadaje radio UKF. Oko jej nie widzi.'
    focus: radio
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: false, miejsce: 16.8 }
  - title: Mikrofale
    text: 'Fale wielkości dłoni albo ziarnka maku. Taką, długości około 12 cm, wysyła router **Wi-Fi** i kuchenka mikrofalowa. Podobnych używają telefony i radary.'
    focus: mikrofale
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: false, miejsce: 26 }
  - title: Podczerwień
    text: 'Wysyła ją każde ciało – tym silniej, im jest cieplejsze: kubek herbaty, kaloryfer, a także Ty. Skóra czuje ją jako ciepło. Widzi ją kamera termowizyjna, a pilot od telewizora „mruga” nią do odbiornika.'
    focus: podczerwien
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: false, miejsce: 53.3 }
  - title: Światło widzialne
    text: 'Wąziutki pasek, na który reaguje **oko**. W tym pasku częstotliwość widzimy jako **barwę**: światło czerwone drga najwolniej, a światło fioletowe drga najszybciej. Przesuń taśmę o odrobinę i obserwuj tęczę pod nią.'
    focus: widzialne
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: true, miejsce: 61.7 }
  - title: Nadfiolet
    text: 'Tuż za fioletem oko znów nic nie widzi, choć fala prawie się nie zmieniła. Nadfiolet ze Słońca opala skórę i może ją poparzyć – dlatego latem przydaje się krem z filtrem.'
    focus: nadfiolet
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: true, miejsce: 63.6 }
  - title: Rentgenowskie i gamma
    text: 'Fale wielkości atomu i jeszcze krótsze. Przenikają przez skórę i mięśnie, a kości je zatrzymują – tak powstaje zdjęcie rentgenowskie. Jeszcze krótsze fale **gamma** wysyłają jądra atomów. Lekarze niszczą nimi komórki nowotworu.'
    focus: rentgen
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: false, lupa: false, miejsce: 90 }
  - title: Dlaczego akurat ten pasek?
    text: 'Spójrz jeszcze raz na całość: to, co widzimy, jest maleńkim wycinkiem. Słońce świeci najmocniej właśnie w nim, a ziemska atmosfera dobrze go przepuszcza – dlatego w toku ewolucji oczy zwierząt dopasowały się akurat do tego światła. Pszczoły widzą też nadfiolet, a niektóre węże wyczuwają podczerwień. Co dokładnie dzieje się w oku z każdą z tych fal, zobaczysz niżej – w ciekawostce.'
    camera: [0, 1.3, 10.4]
    target: [0, 1.3, 0]
    state: { calosc: true, lupa: true, miejsce: 61.7 }
parts:
  - id: radio
    name: Fale radiowe
    text: Najdłuższe fale, dłuższe niż metr. Wysyłają je anteny nadajników, ale też burze i odległe galaktyki. Niosą radio, telewizję i łączność statków oraz samolotów.
  - id: mikrofale
    name: Mikrofale
    text: Fale od milimetra do metra. Wi-Fi, telefony komórkowe, GPS, radary i kuchenka mikrofalowa, w której rozgrzewają wodę zawartą w jedzeniu.
  - id: podczerwien
    name: Podczerwień
    text: Wysyłają ją wszystkie ciała – tym silniej, im są cieplejsze. Korzystają z niej piloty, czujniki ruchu, kamery termowizyjne i światłowody.
  - id: widzialne
    name: Światło widzialne
    text: 'Jedyne fale, które widzi ludzkie oko: od czerwieni (około 750 nm) do fioletu (około 380 nm). Świecą nimi Słońce, żarówki, ekrany i ogień.'
  - id: nadfiolet
    name: Nadfiolet
    text: Fale krótsze od fioletu. Najwięcej wysyła ich Słońce. Nadfiolet opala skórę i pomaga jej wytwarzać witaminę D, a w lampach służy do odkażania i sprawdzania banknotów.
  - id: rentgen
    name: Promieniowanie rentgenowskie
    text: Bardzo krótkie fale, które przenikają przez ciało. Powstają w lampach rentgenowskich. Zdjęcia kości i zębów, tomografia, prześwietlanie bagażu na lotnisku.
  - id: gamma
    name: Promieniowanie gamma
    text: Najkrótsze fale. Wysyłają je jądra atomów i wybuchy gwiazd. W szpitalach niszczą komórki nowotworowe i sterylizują sprzęt.
  - id: oko
    name: Oko
    text: Otwiera się tylko dla fal o długości od około 380 do 750 nanometrów. Pozostałych fal nie widzimy, choć cały czas nas otaczają.
  - id: tasma
    name: Taśma widma
    text: 'Skala długości fal. Każda duża kreska oznacza falę **10 razy krótszą** od poprzedniej – od kilometra do bilionowej części metra.'
```

## Siedmioro rodzeństwa

Na taśmie pojawiają się bardzo małe jednostki długości – warto je rozszyfrować raz, bo będą wracać w całej fizyce: **1 µm** (mikrometr) to tysięczna część milimetra, **1 nm** (nanometr) to milionowa część milimetra, a **1 pm** (pikometr) to tysięczna część nanometra (mniej niż rozmiar atomu).

| rodzaj fali | długość fali | gdzie występuje | do czego służy |
|---|---|---|---|
| **fale radiowe** | ponad 1 m | nadajniki, błyskawice, gwiazdy | radio, telewizja, łączność |
| **mikrofale** | od 1 mm do 1 m | nadajniki, tło całego kosmosu | Wi-Fi, telefony komórkowe, radar, kuchenka mikrofalowa |
| **podczerwień** | od 750 nm do 1 mm | każde ciało (tym silniej, im cieplejsze), także Ty | pilot, kamera termowizyjna, ogrzewanie |
| **światło widzialne** | od 380 nm do 750 nm | Słońce, żarówki, ekrany | widzenie, fotografia, fotosynteza |
| **nadfiolet** | od 10 nm do 380 nm | Słońce, lampy UV | wytwarzanie witaminy D w skórze, odkażanie, sprawdzanie banknotów |
| **promieniowanie rentgenowskie** | od 0,01 nm do 10 nm (wielkość atomu) | lampy rentgenowskie, gorący gaz w kosmosie | zdjęcia kości i zębów, kontrola bagażu |
| **promieniowanie gamma** | poniżej 0,01 nm (mniejsza niż atom) | rozpady promieniotwórcze, wybuchy gwiazd | leczenie nowotworów, sterylizacja sprzętu medycznego |

```callout
kind: zapamietaj
title: To wszystko jest to samo
text: 'Fale radiowe, mikrofale, podczerwień, światło widzialne, nadfiolet, promieniowanie rentgenowskie i gamma to **dokładnie to samo zjawisko**: fala biegnąca w polu elektromagnetycznym. W próżni wszystkie pędzą z tą samą prędkością. Różnią się wyłącznie **częstotliwością** (a więc długością fali). Potocznie „światłem” nazywamy po prostu ten wąski wycinek, który potrafi wykryć ludzkie oko.'
```

## Barwa to częstotliwość

W wąskim pasku, który widzi oko, częstotliwość odbieramy jako **barwę**.

```steps
title: Od czerwieni do fioletu
steps:
  - icon: 🔴
    text: Światło **czerwone** ma najmniejszą częstotliwość i najdłuższą falę ze światła widzialnego.
  - icon: 🟢
    text: Dalej, w stronę coraz większej częstotliwości, są barwy pomarańczowa, żółta, **zielona**, niebieska.
  - icon: 🟣
    text: Światło **fioletowe** ma największą częstotliwość i najkrótszą falę. Jego fala jest prawie dwa razy krótsza niż czerwonego.
  - icon: ⚪
    text: Światło **białe** nie ma własnej częstotliwości. To mieszanina wszystkich barw naraz – tęcza rozdziela je z powrotem.
  - title: Porównanie z dźwiękiem
    text: 'Przy dźwięku częstotliwość słyszysz jako **wysokość** tonu. Przy świetle częstotliwość widzisz jako **barwę**. Nadfiolet i podczerwień są dla oka tym, czym ultradźwięki i infradźwięki dla ucha.'
done: Rozumiem!
```

```callout
kind: definicja
title: Barwa a częstotliwość
text: 'Barwa światła zależy od **częstotliwości** fali świetlnej. Najmniejszą częstotliwość ma światło czerwone, a największą częstotliwość ma światło fioletowe. Tuż poniżej czerwieni zaczyna się **podczerwień**, a tuż powyżej fioletu zaczyna się **nadfiolet** – stąd właśnie wzięły się ich nazwy.'
```

## Skoro to to samo, skąd tyle nazw?

W codziennym języku mówimy osobno o **świetle**, osobno o **cieple z kaloryfera**, osobno o **falach Wi-Fi** i osobno o **promieniowaniu rentgenowskim** albo **polu elektromagnetycznym**. Tymczasem fizycznie wszystko to są fale tego samego pola. Skąd więc wzięły się te osobne nazwy? Z trzech bardzo ludzkich powodów.

**Po pierwsze – historia.** Każdy rodzaj fal odkryto osobno, innym przyrządem, i długo nikt nie wiedział, że to jedna rodzina.

```timeline
title: Jak odkrywano niewidzialne światło
events:
  - { year: 1800, label: Podczerwień, text: 'William Herschel rozszczepił światło Słońca pryzmatem i położył termometr **obok** czerwieni, tam gdzie nic nie było widać. Termometr się ogrzał.' }
  - { year: 1801, label: Nadfiolet, text: 'Johann Ritter zauważył, że papier nasączony solami srebra ciemnieje najszybciej **za** fioletowym końcem tęczy.' }
  - { year: 1865, label: Teoria Maxwella, text: 'James Clerk Maxwell wykazał, że światło jest falą elektromagnetyczną, i przewidział, że muszą istnieć także fale o innych częstotliwościach.' }
  - { year: 1887, label: Fale radiowe, text: 'Heinrich Hertz wytworzył i wykrył fale przewidziane przez Maxwella.' }
  - { year: 1895, label: Promieniowanie rentgenowskie, text: 'Wilhelm Röntgen odkrył promieniowanie, które przenika przez ciało, i zrobił pierwsze zdjęcie kości dłoni.' }
  - { year: 1900, label: Promieniowanie gamma, text: 'Paul Villard wykrył bardzo przenikliwe promieniowanie wysyłane przez rad.' }
```

**Po drugie – nasze zmysły.** Ludzkie oko jest jak odbiornik radiowy nastawiony tylko na jedną, cieniutką stację. Reaguje wyłącznie na fale z wąskiego paska między czerwienią a fioletem – i właśnie ten wycinek od tysięcy lat nazywamy **światłem**. Podczerwień czujemy skórą jako ciepło, a pozostałych fal nie wyczuwamy żadnym zmysłem. Gdyby nasze oczy odbierały mikrofale, widzielibyśmy, jak router Wi-Fi świeci jak mała żarówka!

Łatwo powiedzieć: „bo tak ukształtowała je ewolucja”. Ale co dokładnie – fizycznie – sprawia, że oko reaguje na jedne fale, a na inne nie? Zajrzyj do środka.

```scene
model: fizyka/oko-i-fale
title: 'Ciekawostka: co sprawia, że oko jedne fale widzi, a innych nie?'
caption: 'Przekrój oka z boku – fala nadbiega z lewej. Wybierz rodzaj fali i patrz, dokąd dociera i co robi z cząsteczką barwnika. Długości fal i rozmiar cząsteczki są umowne.'
height: 400
markers: false
controls:
  - id: fala
    label: Rodzaj fali
    type: choice
    value: swiatlo
    options:
      - { value: radio, label: radiowe }
      - { value: podczerwien, label: podczerwień }
      - { value: swiatlo, label: światło }
      - { value: nadfiolet, label: nadfiolet }
      - { value: rentgen, label: rentgenowskie }
steps:
  - title: Czujnik to zgięta cząsteczka
    text: 'Na dnie oka leży **siatkówka** – miliony komórek, a w każdej mnóstwo cząsteczek barwnika. Sercem takiej cząsteczki jest mały, **zgięty** łańcuszek atomów (powstaje z witaminy A). Dopóki jest zgięty, komórka nie zgłasza światła.'
    focus: czasteczka
    state: { fala: swiatlo }
  - title: Światło widzialne ją prostuje
    text: 'Fala z widzialnego paska potrafi ten łańcuszek **wyprostować** – w czasie krótszym niż bilionowa część sekundy. Wyprostowana cząsteczka rozpycha białko, w którym siedzi, i komórka uruchamia sygnał, który biegnie nerwem wzrokowym do mózgu. To jest właśnie „widzę”.'
    state: { fala: swiatlo }
  - title: Podczerwień – za słabe pchnięcie
    text: 'Bliska podczerwień dociera do siatkówki, ale drga zbyt wolno: jej pchnięcia są za słabe, żeby wyprostować cząsteczkę. Potrafi nią najwyżej potrząsnąć – a drgające cząsteczki to po prostu **ciepło**. Dlatego podczerwień czujesz skórą, a nie widzisz. Jaśniejsze źródło tu nie pomoże: milion za słabych pchnięć nie zastąpi jednego dość mocnego. Dlaczego? To zagadka następnej lekcji.'
    state: { fala: podczerwien }
  - title: Nadfiolet – zatrzymany po drodze
    text: 'Nadfiolet miałby dość siły, żeby wyprostować cząsteczkę. Ale prawie cały pochłaniają wcześniej **rogówka** i **soczewka** – działają jak wbudowany filtr, który chroni siatkówkę. Dowód: ludzie, którym usunięto soczewkę i nie wstawiono sztucznej z filtrem, widzą bliski nadfiolet jako białawoniebieskie światło.'
    state: { fala: nadfiolet }
  - title: Rentgenowskie i radiowe – przelatują
    text: 'Promieniowanie rentgenowskie przenika przez oko na wylot i prawie nigdy nie trafia w cząsteczkę barwnika. A jeśli trafi, nie prostuje jej delikatnie, tylko wyrywa z niej elektron. Fale radiowe też przechodzą przez oko – są z kolei o wiele za słabe, żeby wyprostować cząsteczkę.'
    state: { fala: rentgen }
  - title: Dwa warunki naraz
    text: 'Oko widzi falę tylko wtedy, gdy ta **dociera do siatkówki** i ma **akurat tyle siły**, żeby wyprostować cząsteczkę barwnika – nie za mało i nie za dużo. Oba warunki spełnia tylko wąski pasek od czerwieni do fioletu. Pszczoły mają inne barwniki i oczy bez takiego filtra, więc widzą także nadfiolet.'
    state: { fala: swiatlo }
parts:
  - id: rogowka
    name: Rogówka
    text: 'Przezroczysta przednia ścianka oka. Przepuszcza światło widzialne, ale pochłania dużą część nadfioletu.'
  - id: soczewka
    name: Soczewka
    text: 'Skupia światło na siatkówce. Pochłania resztę nadfioletu, która przeszła przez rogówkę – chroni w ten sposób siatkówkę.'
  - id: siatkowka
    name: Siatkówka
    text: 'Warstwa komórek światłoczułych na dnie oka: czopków i pręcików. To w nich siedzą cząsteczki barwnika.'
  - id: nerw
    name: Nerw wzrokowy
    text: 'Przewodzi sygnały z siatkówki do mózgu. Dopiero mózg składa z nich obraz.'
  - id: czasteczka
    name: Cząsteczka barwnika
    text: 'Białko z małym, zgiętym łańcuszkiem atomów (retinalem). Światło widzialne prostuje ten łańcuszek – i to uruchamia sygnał. Na rysunku jest ogromnie powiększona: naprawdę jest miliony razy mniejsza od oka.'
```

**Po trzecie – różne zachowanie.** Choć to to samo zjawisko, fale o różnych częstotliwościach zupełnie inaczej zachowują się wobec przeszkód:

- fale radiowe bez problemu przechodzą przez ściany budynku, podczas gdy światło widzialne zatrzymuje się już na cienkiej kartce,
- światło widzialne swobodnie przechodzi przez okienną szybę, ale nadfiolet w dużej części zostaje na niej zatrzymany,
- promieniowanie rentgenowskie przenika przez skórę i mięśnie, ale zatrzymuje się na kościach.

Dlaczego tak jest? Częściowo zależy to od długości fali. Najważniejszy powód poznasz jednak w następnej lekcji – i będzie to jedno z największych odkryć fizyki.

```callout
kind: uwaga
title: Ostrożnie z dużymi częstotliwościami
text: 'Nadfiolet uszkadza skórę i oczy – stąd krem z filtrem i okulary przeciwsłoneczne. Promieniowanie rentgenowskie i gamma w dużych dawkach niszczy komórki. Dlatego zdjęcia rentgenowskie robi się tylko wtedy, gdy są potrzebne, a osoba, która je wykonuje, wychodzi z pokoju.'
```

## Doświadczenie do domu: gdzie kończy się tęcza?

Potrzebujesz: telefonu z aparatem i pilota od telewizora. Do drugiej części – płyty CD albo DVD i latarki.

1. Powtórz doświadczenie z początku lekcji. Sprawdź oba aparaty telefonu: przedni i tylny. Czy oba „widzą” pilota tak samo?
2. Poświeć latarką na płytę CD pod kątem. Na płycie pojawi się tęcza. Zapisz kolejność barw.
3. Która barwa jest na jednym końcu tęczy, a która na drugim? Co byłoby „dalej”, gdyby dało się to zobaczyć?

```reveal
title: Co wyszło?
prompt: Dlaczego jeden aparat widzi błysk pilota wyraźnie, a drugi słabo albo wcale? I co leży za końcami tęczy?
hint: Producenci wstawiają przed matrycę filtr, żeby zdjęcia miały naturalne kolory.
answer: 'Matryca aparatu reaguje na podczerwień, choć oko jej nie widzi. Główny aparat ma zwykle filtr, który podczerwień zatrzymuje, a przedni często ma filtr słabszy – dlatego lepiej widzi pilota. Tęcza na płycie biegnie od czerwieni do fioletu. Za czerwonym końcem jest **podczerwień**, a za fioletowym **nadfiolet** – są tam, tylko oko ich nie rejestruje.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Czym różnią się fale radiowe od światła widzialnego?
    options:
      - text: częstotliwością, a więc i długością fali
        correct: true
      - text: prędkością w próżni
        feedback: W próżni wszystkie fale elektromagnetyczne biegną z tą samą prędkością.
      - text: tym, że fale radiowe nie są falami elektromagnetycznymi
        feedback: Są. To ta sama rodzina fal, tylko o dużo mniejszej częstotliwości.
  - question: Która barwa światła ma największą częstotliwość?
    options:
      - text: fioletowa
        correct: true
      - text: czerwona
        feedback: Czerwona ma najmniejszą częstotliwość ze światła widzialnego.
      - text: zielona
  - question: Ułóż w myśli fale od najmniejszej do największej częstotliwości. Który szereg jest poprawny?
    options:
      - text: fale radiowe → mikrofale → podczerwień → światło widzialne → nadfiolet
        correct: true
      - text: nadfiolet → światło widzialne → podczerwień → mikrofale → fale radiowe
        feedback: To kolejność od największej częstotliwości do najmniejszej.
      - text: podczerwień → fale radiowe → światło widzialne → mikrofale → nadfiolet
  - question: Kamera termowizyjna pokazuje ludzi w całkowitej ciemności. Jakie fale rejestruje?
    options:
      - text: podczerwień, którą wysyła każde ciało – tym silniej, im jest cieplejsze
        correct: true
      - text: nadfiolet
        feedback: Nadfiolet wysyłają ciała bardzo gorące, jak Słońce. Ludzkie ciało świeci w podczerwieni.
      - text: fale radiowe
  - question: Zaznacz wszystkie zastosowania mikrofal.
    multiple: true
    options:
      - { text: Wi-Fi, correct: true }
      - { text: radar, correct: true }
      - { text: zdjęcie kości }
      - { text: podgrzewanie jedzenia w kuchence, correct: true }
    explanation: Zdjęcia kości robi się promieniowaniem rentgenowskim.
```

## Podsumowanie

- Fale elektromagnetyczne tworzą jedną rodzinę: **fale radiowe, mikrofale, podczerwień, światło widzialne, nadfiolet, promieniowanie rentgenowskie i gamma**.
- W próżni wszystkie biegną z tą samą prędkością. Różnią się **częstotliwością** i długością fali.
- **Światło widzialne** to wąski pasek tego widma, na który reaguje oko.
- **Barwa** światła zależy od częstotliwości: najmniejszą ma czerwień, największą fiolet.
- Osobne nazwy wzięły się z historii odkryć, z ograniczeń naszych zmysłów i z tego, że fale o różnych częstotliwościach różnie działają na materię.
