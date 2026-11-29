---
title: "Imiona gatunków i moc fotosyntezy"
requirements: ["9.p1.2", "1.p1.2", "9.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego nazwy gatunkowe organizmów są dwuimienne i po co biolodzy stosują jednolite nazewnictwo łacińskie,'
  - 'opowiesz o wkładzie Karola Linneusza w rozwój systematyki,'
  - 'wymienisz podstawowe czynności życiowe wszystkich organizmów oraz odróżnisz samożywność od cudzożywności,'
  - 'wskażesz substraty i produkty fotosyntezy oraz wyjaśnisz jej znaczenie dla życia na Ziemi i klimatu.'
keywords: [systematyka, Karol Linneusz, nazwa dwuimienna, gatunek, rodzaj, czynności życiowe, samożywność, cudzożywność, fotosynteza, chlorofil, glukoza, klimat]
---

## Ten sam kwiatek, dziesięć różnych nazw

Wyobraź sobie taką rozmowę w gronie osób z różnych części Polski. Ktoś pokazuje żółty kwiat na trawniku i mówi: „O, kwitnie mlecz!”. Druga osoba poprawia: „Jaki mlecz? To przecież dmuchawiec!”. Trzecia dodaje: „U mojej babci mówi się na to majówka albo pampuch”. A botanik kręci głową i odpowiada: „W dodatku prawdziwy mlecz to zupełnie inna roślina niż mniszek lekarski!”.

Teraz przenieś ten problem na skalę całej planety. Na Ziemi opisano już ponad dwa miliony gatunków organizmów, a w każdym kraju, a nawet w każdym regionie, te same zwierzęta i rośliny nazywa się inaczej. Gdyby naukowcy z Polski, Brazylii i Japonii używali wyłącznie nazw potocznych, nie mogliby mieć pewności, czy badają tego samego owada, to samo drzewo albo tę samą bakterię.

Rozwiązanie tego chaosu wymyślił prawie 300 lat temu pewien niezwykle uporządkowany szwedzki przyrodnik.

## Karol Linneusz i uniwersalny język przyrody

W XVIII wieku opisy gatunków w książkach przyrodniczych wyglądały jak krótkie wypracowania. Jedna roślina mogła mieć łacińską „nazwę” złożoną z kilkunastu słów opisujących kształt jej liści, kolor płatków i miejsce występowania. Nikt nie był w stanie tego zapamiętać.

Wszystko zmienił **Karol Linneusz** – szwedzki lekarz i botanik, uznawany za twórcę nowoczesnej **systematyki** (działu biologii zajmującego się opisywaniem, nazywaniem i porządkowaniem organizmów według ich pokrewieństwa). W swoim słynnym dziele *Systema Naturae* wprowadził genialnie prostą zasadę: **każdy gatunek dostaje dokładnie dwa łacińskie słowa**.

```callout
kind: definicja
title: 'Dwuimienne (binominalne) nazewnictwo gatunków'
text: 'Każda naukowa nazwa gatunku składa się z dwóch wyrazów pisanych po łacinie (kursywą): pierwszy, pisany wielką literą, to **nazwa rodzajowa** (wskazuje na grupę blisko spokrewnionych gatunków), a drugi, pisany małą literą, to **epitet gatunkowy** (wyróżnia konkretny gatunek w obrębie rodzaju).'
```

```scene
model: biologia/fotosynteza-i-oddychanie
title: 'Dwa wyrazy – jedna nazwa gatunku'
caption: 'Sześć gatunków z tabeli poniżej. Kliknij kartę, żeby rozłożyć nazwę na dwie części; karty z tą samą nazwą rodzajową podświetlą się razem.'
height: 440
start: steps
params: { widok: nazwy, gatunek: wilk }
controls:
  - id: gatunek
    label: Gatunek
    type: choice
    value: wilk
    options:
      - { value: wilk, label: wilk szary }
      - { value: pies, label: pies domowy }
      - { value: sosna, label: sosna zwyczajna }
      - { value: kosodrzewina, label: sosna górska }
      - { value: czlowiek, label: człowiek rozumny }
      - { value: mniszek, label: mniszek lekarski }
steps:
  - title: Dwa wyrazy
    text: 'Naukowa nazwa wilka szarego to *Canis lupus* – dokładnie **dwa łacińskie słowa**, pisane kursywą.'
    state: { gatunek: wilk }
  - title: Pierwszy wyraz – nazwa rodzajowa
    text: '*Canis* to **nazwa rodzajowa** – jak nazwisko całej rodziny. Zawsze zaczyna się **wielką literą**.'
    focus: rodzaj
    state: { gatunek: wilk }
  - title: Drugi wyraz – epitet gatunkowy
    text: '*lupus* to **epitet gatunkowy** – jak imię jednej osoby w rodzinie. Piszemy go **małą literą**.'
    focus: epitet
    state: { gatunek: wilk }
  - title: To samo „nazwisko”
    text: 'Pies domowy to *Canis familiaris*. Ta sama nazwa rodzajowa *Canis* zdradza, że wilk i pies są **bliskimi krewnymi** – obie karty się podświetliły.'
    state: { gatunek: pies }
  - title: Inny rodzaj
    text: 'Sosna zwyczajna to *Pinus sylvestris*, a sosna górska – *Pinus mugo*. Obie należą do rodzaju *Pinus*, ale z rodzajem *Canis* nie mają nic wspólnego.'
    state: { gatunek: sosna }
  - title: Twoja kolej
    text: 'Człowiek (*Homo sapiens*) jest w tej tabeli jedynym gatunkiem swojego rodzaju. Kliknij kartę mniszka, a potem inne – sprawdź, kto z kim dzieli „nazwisko”.'
    state: { gatunek: czlowiek }
parts:
  - id: rodzaj
    name: Nazwa rodzajowa
    text: 'Pierwszy wyraz nazwy, pisany wielką literą. Wskazuje rodzaj – grupę blisko spokrewnionych gatunków.'
  - id: epitet
    name: Epitet gatunkowy
    text: 'Drugi wyraz nazwy, pisany małą literą. Wyróżnia jeden gatunek w obrębie rodzaju.'
```

Działa to bardzo podobnie do naszego nazwiska i imienia, tylko zapisanych w kolejności: najpierw nazwisko rodziny, potem imię konkretnej osoby. Spójrz na przykłady w tabeli:

| nazwa polska | nazwa naukowa (łacińska) | nazwa rodzajowa („nazwisko”) | epitet gatunkowy („imię”) |
|---|---|---|---|
| wilk szary | *Canis lupus* | *Canis* | *lupus* |
| pies domowy | *Canis familiaris* | *Canis* | *familiaris* |
| sosna zwyczajna | *Pinus sylvestris* | *Pinus* | *sylvestris* |
| sosna górska (kosodrzewina) | *Pinus mugo* | *Pinus* | *mugo* |
| człowiek rozumny | *Homo sapiens* | *Homo* | *sapiens* |
| mniszek lekarski | *Taraxacum officinale* | *Taraxacum* | *officinale* |

Zauważ od razu dwie ogromne zalety tego systemu:

1. **Zero nieporozumień na całym świecie.** Kiedy przyrodnik w Warszawie napisze *Pinus sylvestris*, botanik w Tokio i leśnik w Kanadzie natychmiast wiedzą, że chodzi dokładnie o sosnę zwyczajną – i żadną inną sosnę.
2. **Nazwa zdradza pokrewieństwo.** Nawet bez zaglądania do encyklopedii widać, że *Canis lupus* (wilk) i *Canis familiaris* (pies) są bliskimi krewnymi, bo dzielą tę samą nazwę rodzajową *Canis*. Podobnie *Pinus sylvestris* i *Pinus mugo* należą do jednego rodzaju – sosna.

Dlaczego akurat **łacina**? Ponieważ jest to język martwy – nie zmienia się już tak szybko jak języki współczesne, nie zmieniają się w nim znaczenia słów, a ponadto nie faworyzuje żadnego współczesnego państwa.

```timeline
title: 'Jak powstawał porządek w świecie organizmów'
events:
  - { year: 1735, label: 'Pierwsze wydanie „Systema Naturae”', text: 'Karol Linneusz publikuje przełomowy system klasyfikacji roślin, zwierząt i minerałów.' }
  - { year: 1753, label: '„Species Plantarum”', text: 'Linneusz konsekwentnie stosuje dwuimienne nazwy dla tysięcy gatunków roślin – to oficjalny początek nowoczesnego nazewnictwa botanicznego.' }
  - { year: 1758, label: 'Dziesiąte wydanie „Systema Naturae”', text: 'Wprowadzenie pełnego dwuimiennego nazewnictwa dla zwierząt, w tym nazwy *Homo sapiens* dla człowieka.' }
  - { year: 2000, label: 'Systematyka wspierana przez DNA', text: 'Współcześni biolodzy wciąż używają systemu Linneusza, ale pokrewieństwo gatunków sprawdzają także poprzez porównywanie ich DNA.' }
```

```callout
kind: ciekawostka
title: 'Tajemnica trzech wielkich kotów'
text: 'Lew to *Panthera leo*, tygrys to *Panthera tigris*, a lampart to *Panthera pardus*. Natomiast kot domowy to *Felis catus*. Już same nazwy rodzajowe zdradzają, że lew, tygrys i lampart tworzą jedną, bardzo bliską gałąź wielkich kotów, a kot domowy należy do osobnego rodzaju!'
```

## Co łączy każdy żywy organizm? Podstawowe czynności życiowe

W systematyce porządkujemy wyłącznie istoty żywe – od mikroskopijnej bakterii, przez stokrotkę i borowika, po płetwala błękitnego. Ale skąd w ogóle wiadomo, że coś **żyje**? Kryształ soli potrafi „rosnąć” w słoiku, a robot potrafi się poruszać, jednak żadne z nich nie jest organizmem.

Żywy organizm rozpoznajemy po tym, że wykonuje **zestaw podstawowych czynności życiowych**:

```steps
title: 'Siedem czynności życiowych wszystkich organizmów'
steps:
  - icon: 🍽️
    title: 'Odżywianie się'
    text: 'Pobieranie albo wytwarzanie substancji odżywczych, z których organizm buduje swoje ciało i czerpie energię.'
  - icon: 🫁
    title: 'Oddychanie'
    text: 'Uwalnianie energii z pokarmu w komórkach (zwykle z udziałem tlenu). Oddychają wszystkie organizmy – zwierzęta, grzyby, bakterie i rośliny.'
  - icon: 💧
    title: 'Wydalanie'
    text: 'Usuwanie z organizmu zbędnych lub szkodliwych produktów przemiany materii, np. dwutlenku węgla czy mocznika.'
  - icon: 🌱
    title: 'Wzrost i rozwój'
    text: 'Zwiększanie rozmiarów ciała (wzrost) oraz nabywanie nowych cech i zdolności w trakcie życia (rozwój).'
  - icon: 🐣
    title: 'Rozmnażanie się'
    text: 'Wydawanie na świat potomstwa, dzięki czemu gatunek nie znika po śmierci pojedynczych osobników.'
  - icon: ☀️
    title: 'Reagowanie na bodźce'
    text: 'Odbieranie sygnałów z otoczenia i odpowiadanie na nie – kot ucieka przed psem, a liście pelargonii odwracają się w stronę okna.'
  - icon: 🏃
    title: 'Ruch'
    text: 'Zmiana położenia całego ciała (u większości zwierząt) albo ruchy części ciała (u roślin: otwieranie kwiatów, owijanie się pędów grochu wokół podpory).'
done: 'To właśnie życie!'
```

Największa różnica w sposobie życia organizmów dotyczy pierwszej z tych czynności – **odżywiania się**. Pod tym względem przyroda dzieli się na dwa obozy:

- **Organizmy samożywne (autotrofy)** – potrafią same wytwarzać złożone związki organiczne (swój pokarm, głównie cukry) z prostych, nieorganicznych składników otoczenia: dwutlenku węgla i wody. Należą tu **rośliny**, glony oraz część bakterii (np. sinice).
- **Organizmy cudzożywne (heterotrofy)** – nie potrafią same „wyprodukować” pokarmu z powietrza i wody. Muszą pobierać gotowe związki organiczne, zjadając inne organizmy albo ich szczątki. Należą tu **zwierzęta**, **grzyby** oraz większość bakterii.

```callout
kind: uwaga
title: 'Rośliny owadożerne też są samożywne!'
text: 'Rosiczka czy muchołówka łapią drobne owady, ale nie dlatego, że nie potrafią przeprowadzać fotosyntezy. Rosną na ubogich torfowiskach, gdzie w glebie brakuje związków azotu – owady są więc dla nich raczej „witaminowym nawozem”, a główny pokarm (glukozę) wciąż produkują same dzięki światłu!'
```

## Fotosynteza – słoneczna kuchnia, która napędza planetę

Skąd wielki dąb bierze kilka ton twardego drewna? Większość ludzi odruchowo odpowiada: „wyssał je z ziemi przez korzenie”. W XVII wieku belgijski uczony Jan Baptysta van Helmont sprawdził to w genialnie prostym doświadczeniu. Posadził małą gałązkę wierzby w donicy zawierającej dokładnie 90 kg wysuszonej ziemi i przez pięć lat podlewał ją tylko wodą deszczową. Po pięciu latach drzewo ważyło ponad 76 kg, a ziemi w donicy ubyło zaledwie… 57 gramów!

Skąd zatem wzięło się ponad 74 kilogramy żywego drzewa? Prawie w całości z **wody** oraz niewidzialnego gazu z powietrza – **dwutlenku węgla**!

Przemiana prostych składników nieorganicznych w pokarm za pomocą energii słonecznej nazywa się **fotosyntezą** (z greckiego: *photos* = światło, *synthesis* = łączenie). Zachodzi w zielonych komórkach roślin, wewnątrz specjalnych struktur zwanych **chloroplastami**, które zawierają zielony barwnik – **chlorofil**. To właśnie chlorofil potrafi pochłaniać energię światła.

```scene
model: biologia/fotosynteza-i-oddychanie
title: 'Fotosynteza: od liścia do chloroplastu'
caption: 'Schemat, nie w skali. Fioletowe kropki – dwutlenek węgla, niebieskie – woda, żółte romby – glukoza, czerwone bąbelki – tlen. Tempo liczymy umownie: decyduje składnik, którego jest najmniej (100% = największe tempo), a oddychanie ma stale 10 jednostek. W prawdziwym liściu zależności są mniej „kanciaste”.'
height: 460
start: steps
params: { widok: lisc, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: false }
controls:
  - id: widok
    label: Widok
    type: choice
    value: lisc
    options:
      - { value: lisc, label: liść }
      - { value: komorka, label: komórka }
      - { value: chloroplast, label: chloroplast }
      - { value: bilans, label: dzień i noc }
  - { id: swiatlo, label: Światło, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
  - { id: co2, label: Dwutlenek węgla, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
  - { id: woda, label: Woda, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
  - { id: odtwarzaj, label: Odtwarzaj ruch, type: toggle, value: false }
steps:
  - title: Liść w przekroju
    text: 'Tak wygląda cienki plasterek liścia oglądany z boku. Na górze i na dole – skórka, w środku – zielone komórki. Zielone ziarenka w komórkach to **chloroplasty**.'
    state: { widok: lisc, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: false }
  - title: Którędy wchodzą składniki?
    text: '**Dwutlenek węgla** wnika z powietrza przez **aparat szparkowy** w dolnej skórce. **Woda** przypływa z korzeni wiązką przewodzącą. Tą samą szparką ucieka **tlen**.'
    state: { widok: lisc, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: true }
  - title: Jedna zielona komórka
    text: 'Zbliżamy się do jednej komórki liścia. Ma ścianę komórkową, dużą wakuolę, jądro i wiele **chloroplastów**. Przy pracujących chloroplastach pojawiają się glukoza i tlen.'
    state: { widok: komorka, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: false }
  - title: Wnętrze chloroplastu
    text: 'Chloroplast zawiera **chlorofil** – zielony barwnik, który pochłania energię światła. Z dwutlenku węgla i wody powstają tu **glukoza** i **tlen**. Zapis pod rysunkiem to schemat fotosyntezy.'
    state: { widok: chloroplast, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: true }
  - title: Mniej światła
    text: 'Chmura zasłoniła słońce: światło spadło do 30%. Tempo fotosyntezy też spadło do 30% – mniej glukozy i mniej bąbelków tlenu. **Światło ogranicza** teraz cały proces.'
    state: { widok: chloroplast, swiatlo: 30, co2: 100, woda: 100, odtwarzaj: false }
  - title: Czego brakuje najbardziej?
    text: 'Teraz światła jest pod dostatkiem, ale dwutlenku węgla tylko 40%. Przesuń suwak światła albo wody – tempo ani drgnie. Wzrośnie dopiero wtedy, gdy przybędzie tego składnika, którego **brakuje najbardziej**.'
    state: { widok: chloroplast, swiatlo: 100, co2: 40, woda: 100, odtwarzaj: false }
  - title: Jasny dzień
    text: 'Liść robi dwie rzeczy naraz. **Fotosynteza** pobiera CO₂ i oddaje dużo tlenu. **Oddychanie** pobiera trochę tlenu i oddaje CO₂. W jasny dzień tlenu powstaje wielokrotnie więcej, niż liść zużywa.'
    state: { widok: bilans, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: false }
  - title: Noc
    text: 'Zgasło światło – fotosynteza **stoi**. Oddychanie trwa tak samo jak w dzień: liść nadal pobiera tlen i oddaje CO₂. Rośliny oddychają całą dobę!'
    state: { widok: bilans, swiatlo: 0, co2: 100, woda: 100, odtwarzaj: false }
parts:
  - id: swiatlo
    name: Światło
    text: 'Źródło energii dla fotosyntezy. Bez światła fotosynteza nie zachodzi.'
  - id: skorka
    name: Skórka liścia
    text: 'Warstwa komórek okrywająca liść z góry i z dołu. Chroni wnętrze liścia.'
  - id: miekisz
    name: Zielone komórki liścia
    text: 'Komórki pełne chloroplastów – to w nich zachodzi fotosynteza. Żółte romby to powstająca glukoza.'
  - id: szparka
    name: Aparat szparkowy
    text: 'Otwór w skórce między dwiema komórkami. Tędy wnika dwutlenek węgla, a uchodzi tlen.'
  - id: wiazka
    name: Wiązka przewodząca
    text: 'Doprowadza do liścia wodę pobraną z gleby przez korzenie.'
  - id: sciana
    name: Ściana komórkowa
    text: 'Sztywna osłona komórki roślinnej.'
  - id: chloroplast
    name: Chloroplast
    text: 'Zawiera chlorofil – zielony barwnik pochłaniający energię światła. Tu z dwutlenku węgla i wody powstają glukoza i tlen.'
  - id: wakuola
    name: Wakuola
    text: 'Duży pęcherzyk wypełniony wodnym sokiem komórkowym.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Kieruje pracą komórki.'
  - id: mitochondrium
    name: Mitochondrium
    text: 'Tu zachodzi oddychanie – uwalnianie energii z glukozy z udziałem tlenu. Trwa w dzień i w nocy.'
  - id: substraty
    name: 'Substraty: dwutlenek węgla i woda'
    text: 'Składniki pobierane przez roślinę: dwutlenek węgla z powietrza i woda z gleby. Kropki przy podpisach pokazują, ile ich jest do dyspozycji.'
  - id: produkty
    name: 'Produkty: glukoza i tlen'
    text: 'Glukoza to pokarm i budulec rośliny, tlen uchodzi do atmosfery.'
  - id: fotosynteza
    name: Fotosynteza
    text: 'Tylko na świetle: liść pobiera dwutlenek węgla i oddaje tlen. Grubość strzałek pokazuje tempo.'
  - id: oddychanie
    name: Oddychanie
    text: 'Całą dobę: liść pobiera tlen i oddaje dwutlenek węgla – tak jak wszystkie organizmy.'
  - id: tempo
    name: Tempo i czynnik ograniczający
    text: 'Przerywana kreska pokazuje tempo fotosyntezy. Wyznacza je najkrótszy pasek – składnik, którego jest najmniej.'
```

```callout
kind: definicja
title: 'Przebieg fotosyntezy – substraty i produkty'
text: '**Substraty** (składniki pobierane przez roślinę): **dwutlenek węgla** (z powietrza przez aparaty szparkowe w liściach) oraz **woda** (z gleby przez korzenie). Przy udziale **energii świetlnej** i **chlorofilu** powstają **produkty**: **glukoza** (cukier – pokarm i budulec rośliny) oraz **tlen** (uwalniany do atmosfery).'
```

Można to zapisać jednym przejrzystym schematem:

$$
\text{dwutlenek węgla} + \text{woda} \xrightarrow{\text{światło,\ chlorofil}} \text{glukoza} + \text{tlen}
$$

Dlaczego fotosynteza jest najważniejszym procesem chemicznym na Ziemi – także w obliczu współczesnych zmian klimatu?

1. **Karmi cały świat.** Glukoza wyprodukowana przez rośliny i glony (często magazynowana później jako skrobia albo zamieniana w celulozę, białka i tłuszcze) stanowi źródło pokarmu i energii dla niemal wszystkich łańcuchów pokarmowych na Ziemi. Bez roślin nie byłoby ani roślinożerców, ani drapieżników, ani ludzi.
2. **Daje tlen do oddychania.** Tlen, który w tym momencie wypełnia płuca przy każdym wdechu, jest „produktem ubocznym” fotosyntezy lądowych roślin oraz mikroskopijnych glonów i sinic żyjących w oceanach.
3. **Chroni klimat Ziemi.** Dwutlenek węgla ($\text{CO}_2$) jest głównym gazem cieplarnianym, którego nadmiar w atmosferze zatrzymuje ciepło i przyspiesza ocieplanie klimatu. Rośliny działają jak gigantyczne naturalne pochłaniacze węgla – wbudowują węgiel z $\text{CO}_2$ w pnie, gałęzie, korzenie i glebę, zmniejszając jego stężenie w powietrzu.

```callout
kind: zapamietaj
title: 'Fotosynteza to nie „oddychanie roślin”!'
text: 'To bardzo częsty błąd! Rośliny **oddychają całą dobę** (w dzień i w nocy pobierają tlen, aby uwalniać energię z glukozy w swoich komórkach). **Fotosyntezę** prowadzą natomiast tylko na świetle – i w jasny dzień wytwarzają wielokrotnie więcej tlenu, niż same zużywają podczas oddychania.'
```

## Poćwicz, zanim przejdziesz do quizu

```match
title: 'Połącz pojęcie z jego właściwym opisem'
pairs:
  - { left: 'nazwa rodzajowa', right: 'pierwszy wyraz nazwy łacińskiej, pisany wielką literą' }
  - { left: 'epitet gatunkowy', right: 'drugi wyraz nazwy łacińskiej, pisany małą literą' }
  - { left: 'substraty fotosyntezy', right: 'dwutlenek węgla i woda' }
  - { left: 'produkty fotosyntezy', right: 'glukoza i tlen' }
  - { left: 'chlorofil', right: 'zielony barwnik pochłaniający energię światła' }
  - { left: 'organizm cudzożywny', right: 'pobiera gotowe związki organiczne z pokarmem' }
```

```reveal
title: 'Zagadka systematyka – kto jest czyim kuzynem?'
prompt: 'Na liście zwierząt widnieją trzy nazwy łacińskie: *Ursus arctos* (niedźwiedź brunatny), *Ursus maritimus* (niedźwiedź polarny) oraz *Vulpes vulpes* (lis rudy). Które dwa gatunki są ze sobą najbliżej spokrewnione i skąd to wiadomo bez oglądania zdjęć?'
hint: 'Spójrz na pierwsze wyrazy w każdej nazwie łacińskiej.'
answer: 'Najbliżej spokrewnione są *Ursus arctos* i *Ursus maritimus*, ponieważ mają tę samą **nazwę rodzajową** (*Ursus*) – należą więc do tego samego rodzaju niedźwiedzi. *Vulpes vulpes* należy do zupełnie innego rodzaju.'
```

```reveal
title: 'Doświadczenie myślowe – roślina w ciemnej szafie'
prompt: 'Dwie identyczne, zdrowe rośliny doniczkowe są tak samo podlewane. Pierwsza stoi na słonecznym parapecie, a druga w całkowicie ciemnej szafie. Po dwóch tygodniach roślina z szafy blednie i marnieje. Wyjaśnij, którego elementu potrzebnego do fotosyntezy zabrakło i jakie ma to skutki dla rośliny.'
hint: 'Przypomnij sobie, co musi zadziałać na wodę i dwutlenek węgla w chloroplastach.'
answer: 'Roślinie w szafie zabrakło **energii światła**. Mimo dostępu do wody i dwutlenku węgla fotosynteza została zatrzymana, więc roślina przestała produkować **glukozę** (pokarm i źródło energii). Po wyczerpaniu zapasów zaczyna zamierać.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań z systematyki i fotosyntezy'
questions:
  - question: 'Dlaczego Karol Linneusz wprowadził dwuimienne nazewnictwo łacińskie?'
    options:
      - text: 'Aby każdy gatunek miał na całym świecie jedną, krótką i jednoznaczną nazwę wskazującą też na jego pokrewieństwo.'
        correct: true
      - text: 'Aby utrudnić amatorom zapamiętanie nazw roślin.'
        feedback: 'Wręcz przeciwnie! Wcześniej opisy gatunków składały się z kilkunastu łacińskich słów – dwa wyrazy ogromnie ułatwiły pracę.'
      - text: 'Ponieważ w XVIII wieku łacina była jedynym językiem mówionym w Europie.'
        feedback: 'Łacina była już wtedy językiem martwym, używanym głównie przez uczonych – właśnie dlatego nie ulegała ciągłym zmianom.'
    explanation: 'Jednolite nazewnictwo dwuimienne zapobiega pomyłkom wynikającym z różnic między językami i nazwami lokalnymi.'
  - question: 'Który zapis nazwy gatunkowej psa domowego jest całkowicie poprawny zgodnie z zasadami Linneusza?'
    options:
      - text: '*Canis familiaris*'
        correct: true
      - text: '*Canis Familiaris*'
        feedback: 'Drugi wyraz (epitet gatunkowy) zawsze piszemy małą literą.'
      - text: '*canis familiaris*'
        feedback: 'Pierwszy wyraz (nazwa rodzajowa) zawsze zaczyna się wielką literą.'
      - text: '*Familiaris canis*'
        feedback: 'Kolejność jest odwrotna: najpierw nazwa rodzajowa wielką literą, potem epitet gatunkowy małą.'
  - question: 'Które substancje są **substratami** (składnikami pobieranymi) w procesie fotosyntezy?'
    options:
      - text: 'Dwutlenek węgla i woda.'
        correct: true
      - text: 'Glukoza i tlen.'
        feedback: 'To produkty, czyli substancje powstające w wyniku fotosyntezy.'
      - text: 'Tlen i woda.'
        feedback: 'Tlen powstaje w fotosyntezie, a roślina pobiera z powietrza dwutlenek węgla.'
      - text: 'Glukoza i dwutlenek węgla.'
        feedback: 'Glukoza jest produktem fotosyntezy, a drugim substratem obok dwutlenku węgla jest woda.'
  - question: 'Zaznacz wszystkie prawdziwe stwierdzenia dotyczące roli fotosyntezy dla życia i klimatu.'
    multiple: true
    options:
      - text: 'Pochłania dwutlenek węgla z atmosfery, ograniczając efekt cieplarniany.'
        correct: true
      - text: 'Dostarcza tlenu niezbędnego do oddychania większości organizmów.'
        correct: true
      - text: 'Wytwarza związki organiczne stanowiące pokarm dla organizmów samożywnych i cudzożywnych.'
        correct: true
      - text: 'Zastępuje roślinom oddychanie komórkowe, dlatego rośliny nigdy nie pobierają tlenu.'
        feedback: 'Rośliny oddychają tlenowo przez całą dobę – fotosynteza produkuje pokarm, a oddychanie uwalnia z niego energię.'
  - question: 'Który zestaw zawiera **wyłącznie** organizmy samożywne?'
    options:
      - text: 'Sosna zwyczajna, mech płonnik, glon skrętnica.'
        correct: true
      - text: 'Borowik szlachetny, paproć, dąb.'
        feedback: 'Borowik jest grzybem – wszystkie grzyby są cudzożywne!'
      - text: 'Mniszek lekarski, dżdżownica, jabłoń.'
        feedback: 'Dżdżownica jest zwierzęciem, czyli organizmem cudzożywnym.'
      - text: 'Wilk szary, pieczarka, człowiek.'
        feedback: 'Wszystkie trzy organizmy w tym zestawie są cudzożywne.'
```

## Podsumowanie

- **Karol Linneusz** stworzył podstawy nowoczesnej **systematyki** i wprowadził **dwuimienne nazewnictwo łacińskie**, które pozwala naukowcom z całego świata bezbłędnie rozpoznawać gatunki.
- Nazwa gatunkowa składa się z **nazwy rodzajowej** (wielką literą) i **epitetu gatunkowego** (małą literą), np. *Pinus sylvestris*, *Canis lupus*, *Homo sapiens*.
- Wszystkie organizmy łączą podstawowe **czynności życiowe**: odżywianie, oddychanie, wydalanie, wzrost i rozwój, rozmnażanie, reagowanie na bodźce oraz ruch.
- Organizmy **samożywne** (np. rośliny) same wytwarzają pokarm, a **cudzożywne** (np. zwierzęta i grzyby) pobierają gotowe związki organiczne.
- W **fotosyntezie** z dwutlenku węgla i wody przy udziale światła i chlorofilu powstają **glukoza i tlen** – proces ten karmi biosferę, utrzymuje tlen w powietrzu i stabilizuje klimat przez pochłanianie $\text{CO}_2$.
