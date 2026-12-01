---
title: "Złamana łyżeczka: załamanie światła"
requirements: ["IX.6", "IX.12.a"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego światło zmienia kierunek na granicy dwóch różnych ośrodków przezroczystych,'
  - 'zastosujesz jakościowe prawo załamania (ku normalnej przy zwolnieniu, od normalnej przy przyspieszeniu),'
  - 'przewidzisz bieg promienia padającego na granicę ośrodków prostopadle,'
  - 'wytłumaczysz zjawisko „złamanej” łyżeczki, wracającej monety w kubku i pozornej głębokości basenu.'
keywords: [załamanie światła, refrakcja, granica ośrodków, prędkość światła, kąt padania, kąt załamania]
---

## Złamana łyżeczka i znikająca moneta

Włóż prostą metalową łyżeczkę albo słomkę do szklanki z wodą i popatrz z boku. Na granicy powietrza i wody łyżeczka wygląda jak złamana – jej zanurzona część wydaje się przesunięta i lekko uniesiona!

Możesz też wykonać w 30 sekund sztuczkę, która wygląda jak czysta magia: połóż monetę na dnie nieprzezroczystego kubka i powoli odsuwaj głowę, aż krawędź kubka dokładnie zasłoni monetę. Teraz nie ruszaj głowy i poproś kogoś o powolne nalanie wody do kubka. Nagle moneta „wypływa” z powrotem na widok, choć w ogóle nie poruszyła się na dnie!

Dotąd powtarzaliśmy jak mantrę: światło biegnie prosto! Tylko uważaj – dokładne brzmienie tej zasady to: **w jednorodnym ośrodku** światło biegnie prosto. Gdy światło przekracza granicę między **dwoma różnymi ośrodkami** (na przykład powietrzem i wodą albo powietrzem i szkłem), dzieje się coś nowego – promień potrafi **skręcić**!

## Dlaczego światło skręca? Analogia wózka na granicy asfaltu i piasku

Żeby zrozumieć, skąd bierze się skręt światła, musisz poznać jedną bardzo ważną własność światła: **w różnych substancjach światło pędzi z różną prędkością!**

Najszybciej światło biegnie w próżni – niemal dokładnie $300\,000\ \text{km/s}$ (w powietrzu tylko minimalnie wolniej). Kiedy jednak wchodzi w wodę, szkło albo diament, wyraźnie zwalnia:

| Ośrodek przezroczysty | Przybliżona prędkość światła | Jak szybko w porównaniu z powietrzem? |
| --- | --- | --- |
| Próżnia i powietrze | ok. $300\,000\ \text{km/s}$ | najszybciej |
| Woda | ok. $225\,000\ \text{km/s}$ | o jedną czwartą wolniej |
| Zwykłe szkło | ok. $200\,000\ \text{km/s}$ | o jedną trzecią wolniej |
| Diament | ok. $125\,000\ \text{km/s}$ | ponad dwa razy wolniej! |

```callout
kind: ciekawostka
title: Dlaczego światło zwalnia w wodzie i szkle?
text: 'Jak zobaczysz w rozdziale 5 („Fale elektromagnetyczne”), światło jest falą elektromagnetyczną. Kiedy ta fala wpada w gęstą materię (wodę albo szkło), oddziałuje z elektronami w atomach ośrodka i cała fala posuwa się naprzód wolniej niż w pustej przestrzeni.'
```

Ale chwileczkę – dlaczego sama zmiana prędkości miałaby powodować **skręcanie**?! Pomaga genialna codzienna analogia: wyobraź sobie zabawkowy wózek (albo kosiarkę) z dwoma kołami na jednej osi, który toczy się z gładkiego **asfaltu** na grząski **piasek**.

```scene
model: fizyka/zalamanie-swiatla
title: Wózek na granicy asfaltu i piasku
caption: 'Widok z góry. Strzałki przy kołach pokazują, jak szybko toczy się każde koło. Umownie w piasku wózek jedzie o jedną czwartą wolniej – tak jak światło w wodzie. Przycisk „jedź” puszcza wózek jeszcze raz, a w trakcie jazdy „pauza” zatrzymuje go w dowolnym miejscu.'
height: 460
params: { tryb: wozek }
controls:
  - { id: alfa, label: Kąt wjazdu (od normalnej), type: slider, min: 0, max: 80, step: 1, value: 40, unit: "°" }
  - id: jazda
    label: Kierunek jazdy
    type: choice
    options: [{ value: wjazd, label: z asfaltu na piasek }, { value: wyjazd, label: z piasku na asfalt }]
steps:
  - title: Ukośny wjazd
    text: 'Wózek ma dwa koła na jednej osi i jedzie **pod skosem** do granicy asfaltu i piasku. Na asfalcie oba koła toczą się równo szybko, więc wózek jedzie prosto.'
    state: { alfa: 40, jazda: wjazd }
  - title: Jedno koło hamuje pierwsze
    text: 'Patrz na strzałki przy kołach. **Prawe** koło (P) wpada w piasek pierwsze i zwalnia. Lewe (L) jeszcze pędzi po asfalcie – wyprzedza prawe, więc oś się obraca i wózek **skręca**.'
    state: { alfa: 40, jazda: wjazd }
  - title: Bliżej normalnej
    text: 'Przerywana pionowa linia to **normalna** – prostopadła do granicy. Gdy oba koła są już w piasku, wózek znów jedzie prosto, ale jego tor leży **bliżej normalnej**: kąt β jest mniejszy od kąta α.'
    state: { alfa: 40, jazda: wjazd }
  - title: Wjazd na wprost
    text: 'Teraz wózek wjeżdża prostopadle do granicy. Oba koła trafiają w piasek **w tej samej chwili** i hamują razem. Wózek zwalnia, ale **nie skręca**.'
    state: { alfa: 0, jazda: wjazd }
  - title: Wyjazd z piasku
    text: 'Odwracamy drogę: wózek wyjeżdża ukośnie z piasku na asfalt. Teraz jedno koło **przyspiesza** wcześniej niż drugie – i wózek skręca **od normalnej**: β jest większy od α.'
    state: { alfa: 30, jazda: wyjazd }
  - title: Twoja kolej
    text: 'Zmieniaj kąt wjazdu i kierunek jazdy. Sprawdź: czy im bardziej ukośnie wózek wjeżdża, tym mocniej skręca?'
    state: { alfa: 60, jazda: wjazd }
parts:
  - id: asfalt
    name: Asfalt
    text: Gładka nawierzchnia – koła toczą się po niej szybko. W analogii to **powietrze**, w którym światło biegnie szybciej.
  - id: piasek
    name: Piasek
    text: Grząska nawierzchnia – koła toczą się wolniej. W analogii to **woda** albo **szkło**, w których światło zwalnia.
  - id: kolo-prawe
    name: Prawe koło
    text: Strzałka pokazuje, jak szybko toczy się to koło. Koło w piasku ma krótszą strzałkę.
  - id: kolo-lewe
    name: Lewe koło
    text: Dopóki jedno koło jest na asfalcie, a drugie w piasku, koła jadą z różną prędkością – i właśnie wtedy oś się obraca.
  - id: tor
    name: Tor wózka
    text: Ślad środka osi. Przed granicą i za nią jest prosty – zakręca tylko przy przejeżdżaniu przez granicę.
  - id: normalna
    name: Normalna
    text: Prosta prostopadła do granicy w miejscu przejazdu. Kąty mierzymy **od normalnej**.
```

```steps
title: Wózek z asfaltu na piasek – klucz do załamania światła
steps:
  - icon: 🛞
    title: Ukośny wjazd na granicę
    text: Wózek jedzie szybko po gładkim asfalcie i zbliża się **pod skosem** do granicy z miękkim piaskiem.
  - icon: 🏖️
    title: Pierwsze koło wpada w piasek
    text: Prawe koło dotyka piasku wcześniej niż lewe i natychmiast **hamuje**!
  - icon: ↪️
    title: Oś wózka skręca!
    text: Przez krótką chwilę lewe koło wciąż pędzi szybko po asfalcie, podczas gdy prawe już grzęźnie w piasku. Skoro lewa strona wyprzedza prawą, cały wózek **skręca w stronę piasku** (czyli bliżej normalnej do granicy!).
  - icon: ➡️
    title: Jazda prosto w piasku
    text: Gdy oba koła znajdą się już w piasku, znów jadą z taką samą (mniejszą) prędkością – wózek jedzie dalej **po linii prostej**, ale już pod nowym kierunkiem!
  - icon: ⬆️
    title: A gdy wózek wjeżdża prostopadle?
    text: Jeśli wózek wjedzie na granicę dokładnie na wprost (prostopadle), oba koła hamują w **tej samej chwili**. Wózek zwalnia, ale **wcale nie skręca**!
  - icon: ↩️
    title: Wyjazd z piasku na asfalt
    text: Gdy wózek wyjeżdża ukośnie z piasku z powrotem na asfalt, jedno koło przyspiesza wcześniej niż drugie – i wózek skręca w przeciwną stronę (dalej od normalnej!).
done: Teraz wszystko jest jasne!
```

Dokładnie tak samo zachowuje się fala świetlna na granicy powietrza i wody albo powietrza i szkła!

## Jakościowe prawo załamania światła

```callout
kind: definicja
title: Załamanie światła (refrakcja)
text: '**Załamanie światła** to zmiana kierunku rozchodzenia się światła na granicy dwóch różnych ośrodków przezroczystych, spowodowana zmianą prędkości światła przy przejściu z jednego ośrodka do drugiego.'
```

```scene
model: fizyka/zalamanie-swiatla
title: Promień na granicy dwóch ośrodków
caption: 'Żółta linia to promień światła, przerywana pionowa linia – normalna. Wybierz ośrodki i zmieniaj kąt padania. Przycisk „błysk” puszcza kropkę światła (w trakcie można ją zatrzymać pauzą): w wodzie i w szkle jedzie wolniej.'
height: 460
params: { tryb: promien }
controls:
  - id: para
    label: Skąd dokąd biegnie światło?
    type: choice
    options: [{ value: powietrze-woda, label: powietrze → woda }, { value: woda-powietrze, label: woda → powietrze }, { value: powietrze-szklo, label: powietrze → szkło }]
  - { id: alfa, label: Kąt padania α, type: slider, min: 0, max: 80, step: 1, value: 50, unit: "°" }
  - { id: prosto, label: Gdyby biegł prosto, type: toggle, value: true }
  - { id: odbicie, label: Część się odbija, type: toggle, value: false }
steps:
  - title: Normalna i kąt padania
    text: 'Promień pada z powietrza na wodę. W punkcie padania rysujemy **normalną** – prostą prostopadłą do granicy. **Kąt padania α** to kąt między promieniem a normalną (nie powierzchnią wody!).'
    state: { para: powietrze-woda, alfa: 50, prosto: false, odbicie: false }
  - title: W wodzie promień skręca
    text: 'Szara przerywana linia pokazuje, gdzie biegłby promień, gdyby się nie załamał. W wodzie światło **zwalnia**, więc promień skręca **ku normalnej**. Kąt załamania β jest mniejszy od α.'
    state: { para: powietrze-woda, alfa: 50, prosto: true }
  - title: Szkło – jeszcze wolniej
    text: 'W szkle światło biegnie jeszcze wolniej niż w wodzie. Promień skręca ku normalnej **jeszcze mocniej** – β wychodzi mniejszy niż w wodzie.'
    state: { para: powietrze-szklo, alfa: 50, prosto: true }
  - title: Padanie prostopadłe
    text: 'Gdy promień pada wzdłuż normalnej (α = 0°), światło zwalnia, ale **nie zmienia kierunku**. Tak jak wózek, który wjeżdża w piasek na wprost.'
    state: { para: powietrze-woda, alfa: 0, prosto: true }
  - title: Z wody do powietrza
    text: 'Teraz światło wychodzi z wody, na przykład z latarki nurka. W powietrzu **przyspiesza**, więc skręca **od normalnej**: β jest większy od α.'
    state: { para: woda-powietrze, alfa: 35, prosto: true }
  - title: Część światła się odbija
    text: 'Na granicy zawsze część światła **odbija się** (słabszy promień, kąt odbicia równy α), a reszta wchodzi do wody i się załamuje. Załamanie i odbicie dzieją się naraz.'
    state: { para: powietrze-woda, alfa: 50, prosto: false, odbicie: true }
  - title: Twoja kolej
    text: 'Wybierz parę ośrodków i przesuwaj suwak. Zanim spojrzysz na β, powiedz na głos: zwolni czy przyspieszy? Ku normalnej czy od normalnej?'
    state: { para: powietrze-woda, alfa: 60, prosto: true, odbicie: false }
parts:
  - id: osrodek-gorny
    name: Powietrze
    text: Ośrodek, w którym światło biegnie najszybciej – ok. 300 000 km/s.
  - id: osrodek-dolny
    name: Woda albo szkło
    text: 'Ośrodek, w którym światło biegnie wolniej: w wodzie ok. 225 000 km/s, w szkle ok. 200 000 km/s.'
  - id: granica
    name: Granica ośrodków
    text: Powierzchnia, na której światło zmienia prędkość – i dlatego ukośny promień zmienia kierunek.
  - id: normalna
    name: Normalna
    text: Prosta prostopadła do granicy w punkcie padania. Od niej mierzymy kąt padania i kąt załamania.
  - id: padajacy
    name: Promień padający
    text: Promień, który dobiega do granicy ośrodków.
  - id: zalamany
    name: Promień załamany
    text: Promień po przejściu do drugiego ośrodka. Biegnie dalej prosto, ale w innym kierunku.
  - id: kat-padania
    name: Kąt padania α
    text: Kąt między promieniem padającym a normalną.
  - id: kat-zalamania
    name: Kąt załamania β
    text: Kąt między promieniem załamanym a normalną. Gdy światło zwalnia, β < α; gdy przyspiesza, β > α.
```

Tak jak przy odbiciu, wszystkie kąty mierzymy **ZAWSZE od normalnej** (prostej prostopadłej do granicy ośrodków w punkcie padania!):
- **$\alpha$ (kąt padania)** – kąt między promieniem padającym a normalną,
- **$\beta$ (kąt załamania)** – kąt między promieniem załamanym a normalną.

Zapamiętaj trzy złote reguły **jakościowego prawa załamania światła**:

| Sytuacja | Prędkość światła | Jak skręca promień? | Związek kątów |
| --- | --- | --- | --- |
| Z szybszego do wolniejszego (np. powietrze → woda, powietrze → szkło) | Maleje (zwalnia) | **Ku normalnej** | $\beta < \alpha$ |
| Z wolniejszego do szybszego (np. woda → powietrze, szkło → powietrze) | Rośnie (przyspiesza) | **Od normalnej** | $\beta > \alpha$ |
| Padanie prostopadłe ($\alpha = 0^\circ$) | Zmienia się, ale równo po obu stronach wiązki | **Nie skręca!** | $\beta = 0^\circ$ |

```callout
kind: zapamietaj
title: Proste skojarzenie na sprawdzian
text: '**Wolniej = bliżej normalnej** ($\beta < \alpha$). **Szybciej = dalej od normalnej** ($\beta > \alpha$). W ośrodku, w którym światło biegnie wolniej (woda, szkło), promień zawsze przytula się bliżej do normalnej!'
```

```callout
kind: uwaga
title: Załamanie i odbicie zachodzą razem!
text: 'Gdy światło pada z powietrza na wodę albo na szybę, nigdy nie załamuje się w 100% – **część światła zawsze się odbija** (zgodnie z prawem odbicia), a **część wchodzi w głąb i się załamuje**. Właśnie dlatego wieczorem w szybie okna widzisz jednocześnie swoje słabe odbicie i podwórko na zewnątrz!'
```

## Rozwiązujemy zagadki: moneta, łyżeczka i płytki basen

Teraz bez wysiłku wyjaśnisz wszystkie trzy zagadki z początku lekcji!

```scene
model: fizyka/zalamanie-swiatla
title: Moneta, basen i łyżeczka
caption: 'Widok z boku. Żółta linia to promień, który biegnie od przedmiotu do oka. Przerywana żółta linia pokazuje, jak mózg przedłuża ten promień prosto – tam „widzi” przedmiot.'
height: 460
params: { tryb: moneta }
controls:
  - id: tryb
    label: Zagadka
    type: choice
    options: [{ value: moneta, label: moneta w kubku }, { value: basen, label: dno basenu }, { value: lyzeczka, label: łyżeczka }]
  - { id: woda, label: Poziom wody, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
  - { id: oko, label: Oko w bok (basen), type: slider, min: 0, max: 100, step: 5, value: 70 }
  - { id: pozorny, label: Przedłużenie promienia, type: toggle, value: true }
steps:
  - title: Pusty kubek
    text: 'Oko patrzy ponad krawędzią kubka. Promień od monety biegnie prosto i **uderza w ściankę** – monety nie widać.'
    state: { tryb: moneta, woda: 0, pozorny: false }
  - title: Dolewamy wody
    text: 'Promień od monety wychodzi z **wody do powietrza** i przyspiesza, więc na powierzchni skręca **od normalnej**. Teraz omija krawędź kubka i trafia do oka. Przesuń suwak poziomu wody i znajdź chwilę, w której moneta się pojawia.'
    state: { tryb: moneta, woda: 100, pozorny: false }
  - title: Gdzie mózg widzi monetę?
    text: 'Mózg nie wie o załamaniu. Przedłuża promień **prosto** w głąb wody (przerywana linia) i widzi monetę **wyżej**, niż leży naprawdę.'
    state: { tryb: moneta, woda: 100, pozorny: true }
  - title: Basen widziany z góry
    text: 'Patrzymy na dno basenu głębokiego na 2 m prawie pionowo z góry. Promień od białego kafelka skręca od normalnej i dno wydaje się na głębokości ok. **1,5 m** – o jedną czwartą płycej.'
    state: { tryb: basen, oko: 0, pozorny: true }
  - title: Basen widziany z brzegu
    text: 'Odsuwamy oko w bok. Im bardziej ukośnie patrzysz, tym płytsze wydaje się dno. Limonkowa przerywana linia to **pozorne dno** – im dalej od Ciebie, tym wyżej się „unosi”.'
    state: { tryb: basen, oko: 90, pozorny: true }
  - title: Złamana łyżeczka
    text: 'Każdy punkt zanurzonej części łyżeczki wydaje się uniesiony – tak jak moneta. Część nad wodą widać tam, gdzie jest naprawdę. Dlatego łyżeczka wygląda na **złamaną** na powierzchni wody.'
    state: { tryb: lyzeczka, woda: 60, pozorny: true }
  - title: Twoja kolej
    text: 'Przełączaj zagadki i zmieniaj poziom wody. W kubku znajdź najniższy poziom wody, przy którym moneta jest już widoczna.'
    state: { tryb: moneta, woda: 40, pozorny: true }
parts:
  - id: moneta
    name: Moneta
    text: Leży cały czas w tym samym miejscu na dnie kubka.
  - id: kubek
    name: Ścianka
    text: Nieprzezroczysta ścianka kubka (albo szklanki). Zatrzymuje promienie, które w nią trafią.
  - id: powierzchnia
    name: Powierzchnia wody
    text: Tu światło przechodzi z wody do powietrza, przyspiesza i skręca od normalnej.
  - id: promien
    name: Promień do oka
    text: Prawdziwa droga światła od przedmiotu do oka – załamana na powierzchni wody.
  - id: przedluzenie
    name: Przedłużenie promienia
    text: Tak „myśli” mózg – przedłuża promień wpadający do oka po prostej. Naprawdę światło tamtędy nie biegnie.
  - id: obraz
    name: Obraz pozorny
    text: Miejsce, w którym widzimy przedmiot. Leży płycej niż przedmiot.
  - id: oko
    name: Oko
    text: Odbiornik światła. Widzi przedmiot w kierunku, z którego przychodzi do niego promień.
```

**1. Wracająca moneta w kubku:**
- W pustym kubku wszystkie proste promienie biegnące od monety w Twoją stronę zatrzymują się na nieprzezroczystej ściance kubka.
- Po dolaniu wody promienie biegnące od monety ku górze docierają do powierzchni wody i przechodzą z **wody do powietrza** (z ośrodka wolniejszego do szybszego).
- Zgodnie z prawem załamania skręcają **od normalnej** – czyli pochylają się mocniej w stronę krawędzi kubka i wpadają prosto do oka!
- Nasz mózg (zawsze wierny zasadzie „światło biegnie prosto”) przedłuża te promienie prosto w głąb wody – i „widzi” monetę **wyżej**, niż ona naprawdę leży!

**2. Dlaczego basen wydaje się płytszy?**
Dokładnie przez ten sam efekt! Promienie od kafelków na dnie basenu wychodzą z wody w powietrze i skręcają **od normalnej**. Przedłużone przez mózg przecinają się płycej – dlatego woda w czystym basenie albo jeziorze wydaje się **o około jedną czwartą płytsza** niż w rzeczywistości! Basen głęboki na $2\ \text{m}$ wygląda z brzegu na zaledwie około $1{,}5\ \text{m}$. (To bardzo ważna przestroga przed skakaniem do nieznanej wody!).

**3. Złamana łyżeczka w szklance:**
Światło z części łyżeczki nad wodą biegnie prosto w powietrzu. Światło z części zanurzonej wychodzi z wody przez szkło i powietrze, załamując się – więc zanurzona część wydaje się uniesiona i przesunięta (dodatkowo okrągła szklanka nieco poszerza obraz jak lupa).

```callout
kind: ciekawostka
title: Jak czapla poluje na ryby?
text: 'Jeśli spojrzysz ukośnie z pomostu na rybę pływającą pod wodą, ryba w rzeczywistości jest **głębiej**, niż pokazuje wzrok. Gdyby czapla albo rybak z oszczepem celowali dokładnie tam, gdzie widać rybę, uderzyliby nad nią! Ptaki brodzące uczą się instynktownie brać poprawkę na załamanie światła i celują nieco niżej niż pozorny obraz ryby.'
```

## Doświadczenie do domu i ćwiczenia

```match
title: W którą stronę skręci promień?
pairs:
  - { left: 'z powietrza do wody (ukośnie)', right: 'zwalnia i skręca ku normalnej (β < α)' }
  - { left: 'z wody do powietrza (ukośnie)', right: 'przyspiesza i skręca od normalnej (β > α)' }
  - { left: 'z powietrza do szkła (ukośnie)', right: 'zwalnia i skręca ku normalnej (β < α)' }
  - { left: 'ze szkła do powietrza (ukośnie)', right: 'przyspiesza i skręca od normalnej (β > α)' }
  - { left: 'z powietrza do wody dokładnie prostopadle (α = 0°)', right: 'zwalnia, ale nie zmienia kierunku (β = 0°)' }
```

```reveal
title: Doświadczenie do domu – znikająca moneta w kubku
prompt: 'Przeprowadź w domu doświadczenie z monetą i nieprzezroczystym kubkiem. Napisz krótki wniosek: z jakiego ośrodka do jakiego przechodzi światło od monety do Twojego oka i w którą stronę względem normalnej skręca?'
hint: Światło biegnie OD monety DO oka (nigdy na odwrót!).
answer: 'Światło odbite od monety biegnie najpierw w **wodzie**, a na powierzchni przechodzi do **powietrza** – czyli z ośrodka, w którym biegnie wolniej, do ośrodka, w którym biegnie szybciej. Skręca więc **od normalnej** ($\beta > \alpha$), dzięki czemu omija krawędź kubka i trafia do oka. Mózg przedłuża promień prosto i widzi pozorny obraz monety wyżej niż dno kubka.'
```

```reveal
title: Zadanie 1 – wybierz możliwy kąt załamania
prompt: 'Wiązka lasera pada ukośnie z powietrza na taflę wody pod kątem padania $\alpha = 40^\circ$. Która z poniższych wartości może być kątem załamania $\beta$ w wodzie: $29^\circ$, $40^\circ$ czy $58^\circ$? Wyjaśnij swój wybór.'
hint: Czy światło przechodząc z powietrza do wody zwalnia, czy przyspiesza?
answer: 'Poprawna odpowiedź to **$29^\circ$**! Przechodząc z powietrza do wody, światło zwalnia, więc skręca **ku normalnej** – kąt załamania musi być **mniejszy** niż kąt padania ($\beta < 40^\circ$). Kąt $40^\circ$ oznaczałby brak załamania, a $58^\circ$ dotyczyłoby przejścia w przeciwną stronę (z wody do powietrza).'
```

```reveal
title: Zadanie 2 – latarka nurka
prompt: 'Nurek świeci latarką spod wody ukośnie ku powierzchni pod kątem padania $\alpha = 30^\circ$ względem normalnej. a) Czy kąt załamania w powietrzu będzie większy, równy czy mniejszy niż $30^\circ$? b) Co się stanie, jeśli nurek skieruje latarkę idealnie pionowo w górę ($\alpha = 0^\circ$)?'
answer: 'a) Światło przechodzi z wody do powietrza (przyspiesza), więc skręca **od normalnej** – kąt załamania w powietrzu będzie **większy niż $30^\circ$** (wyniesie około $42^\circ$). b) Gdy nurek świeci dokładnie pionowo w górę ($\alpha = 0^\circ$), promień przechodzi przez powierzchnię wody bez zmiany kierunku ($\beta = 0^\circ$), choć jego prędkość w powietrzu rośnie.'
```

## Sprawdź się

```quiz
title: Sprawdź się – załamanie światła
questions:
  - question: Jaka jest fizyczna przyczyna załamania światła na granicy powietrza i wody?
    options:
      - text: Zmiana prędkości światła przy przejściu z jednego ośrodka do drugiego.
        correct: true
      - text: Przyciąganie promieni przez dno naczynia.
        feedback: Grawitacja nie zakrzywia tu widocznie promienia – decyduje zmiana prędkości światła w wodzie!
      - text: Woda pochłania połowę promienia i zgina resztę.
        feedback: Pochłanianie osłabia jasność światła, ale nie powoduje załamania.
  - question: Promień światła przechodzi ukośnie z powietrza do szkła. Jak zachowa się po przekroczeniu granicy?
    options:
      - text: Zwolni i skręci ku normalnej (kąt załamania jest mniejszy niż kąt padania).
        correct: true
      - text: Przyspieszy i skręci od normalnej (kąt załamania jest większy niż kąt padania).
        feedback: W szkle światło biegnie wolniej niż w powietrzu – zwalniając, skręca ku normalnej!
      - text: Nie zmieni kierunku, bo oba ośrodki są przezroczyste.
        feedback: Mimo że oba są przezroczyste, światło ma w nich inną prędkość, więc ukośny promień skręca.
  - question: Co się stanie z promieniem światła, który pada z powietrza na powierzchnię wody dokładnie prostopadle (kąt padania α = 0°)?
    options:
      - text: Światło zwolni, ale pobiegnie dalej prosto bez zmiany kierunku (β = 0°).
        correct: true
      - text: Światło skręci pod kątem 90° wzdłuż powierzchni wody.
        feedback: Przypomnij sobie analogię wózka wjeżdżającego na wprost w piasek – oba koła hamują jednocześnie, więc nie ma żadnego skrętu!
      - text: Światło zatrzyma się na powierzchni i w ogóle nie wejdzie do wody.
        feedback: Tylko mała część światła się odbija – większość przechodzi prosto w głąb wody.
  - question: Gdy patrzysz z góry do czystego basenu pełnego wody, jego dno wydaje się…
    options:
      - text: płytsze niż w rzeczywistości.
        correct: true
      - text: głębsze niż w rzeczywistości.
        feedback: Promienie wychodzące z wody w powietrze skręcają od normalnej – ich przedłużenia przecinają się wyżej, więc dno wygląda na bliższe (płytsze)!
      - text: dokładnie na prawdziwej głębokości.
        feedback: Załamanie światła na powierzchni wody oszukuje wzrok i „podnosi” pozorny obraz dna.
  - question: W analogii wózka toczącego się ukośnie z asfaltu na grząski piasek, dlaczego wózek skręca w stronę piasku?
    options:
      - text: Bo koło, które wjechało w piasek jako pierwsze, zwalnia wcześniej niż drugie koło jadące jeszcze po asfalcie.
        correct: true
      - text: Bo w piasku oba koła nagle zaczynają kręcić się szybciej.
        feedback: W piasku wózek zwalnia, a nie przyspiesza!
      - text: Bo asfalt odpycha opony w bok.
        feedback: Skręt wynika wyłącznie z różnicy prędkości obu stron osi na granicy nawierzchni.
```

## Podsumowanie

- **Załamanie światła** to zmiana kierunku biegu światła na granicy dwóch różnych ośrodków, wynikająca ze **zmiany jego prędkości**.
- W powietrzu światło biegnie szybciej (ok. $300\,000\ \text{km/s}$) niż w wodzie (ok. $225\,000\ \text{km/s}$) i w szkle (ok. $200\,000\ \text{km/s}$).
- Przechodząc do ośrodka wolniejszego (np. powietrze → woda), światło skręca **ku normalnej** ($\beta < \alpha$); przechodząc do szybszego (np. woda → powietrze), skręca **od normalnej** ($\beta > \alpha$).
- Gdy promień pada **prostopadle** ($\alpha = 0^\circ$), zmienia prędkość, ale **nie zmienia kierunku** ($\beta = 0^\circ$).
- Załamanie światła wyjaśnia złudzenie „złamanej” łyżeczki, pojawianie się zasłoniętej monety po dolaniu wody oraz to, że basen wydaje się płytszy niż w rzeczywistości.
