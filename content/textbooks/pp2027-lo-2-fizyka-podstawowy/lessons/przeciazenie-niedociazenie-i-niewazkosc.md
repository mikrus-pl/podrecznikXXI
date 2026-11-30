---
title: "Przeciążenie, niedociążenie i nieważkość: co czuje ciało w windzie i na ISS?"
requirements: ["IX.4"]
minutes: 45
status: szkic
goals:
  - obalisz mit o „braku grawitacji na orbicie” i wyjaśnisz, dlaczego na ISS panuje stan nieważkości mimo silnej grawitacji Ziemi,
  - odróżnisz siłę ciężkości $F_g$ od siły nacisku (reakcji podłoża) $F_N$ w windzie, rakiecie i kolejce górskiej,
  - obliczysz siłę nacisku oraz współczynnik przeciążenia w ruchu przyspieszonym i opóźnionym w pionie,
  - omówisz wpływ dużych przeciążeń oraz długotrwałej nieważkości na organizm człowieka i sposoby ochrony astronautów i pilotów.
keywords: [przeciążenie, niedociążenie, nieważkość, mikrograwitacja, siła nacisku, reakcja podłoża, kombinezon anty-G, fizjologia w kosmosie]
---

## Obalmy największy szkolny mit o kosmosie!

Jeśli zapytasz dziesięć przypadkowych osób, dlaczego astronauci na pokładzie Międzynarodowej Stacji Kosmicznej (ISS) swobodnie unoszą się w powietrzu, dziewięć odpowie bez wahania: „Bo w kosmosie nie ma grawitacji!”.

Sprawdźmy to twierdzenie za pomocą prostego rachunku z poprzednich lekcji! Stacja ISS krąży na wysokości zaledwie $h = 400\text{ km}$ nad powierzchnią Ziemi, podczas gdy promień Ziemi wynosi $R_Z \approx 6370\text{ km}$. Odległość ISS od środka Ziemi to $r = 6370\text{ km} + 400\text{ km} = 6770\text{ km}$. Ile wynosi przyspieszenie grawitacyjne Ziemi na pokładzie ISS w porównaniu z wartością na gruncie ($g_0 = 9{,}81\text{ m/s}^2$)?

$$
\frac{g_{\text{ISS}}}{g_0} = \left(\frac{R_Z}{R_Z + h}\right)^2 = \left(\frac{6370}{6770}\right)^2 \approx 0{,}8853 \approx 89\%
$$

$$
g_{\text{ISS}} = \left(\frac{6370}{6770}\right)^2 \cdot 9{,}81\ \frac{\text{m}}{\text{s}^2} \approx 0{,}8853 \cdot 9{,}81\ \frac{\text{m}}{\text{s}^2} \approx 8{,}69\ \frac{\text{m}}{\text{s}^2}
$$

**Na Międzynarodowej Stacji Kosmicznej grawitacja Ziemi wcale nie wynosi zero – ma aż około $89\%$ swojej siły przy ziemi!** Zresztą wiesz już z poprzedniej lekcji, że gdyby grawitacja tam zniknęła, cała stacja w ułamku sekundy odleciałaby po linii prostej w głąb kosmosu! Dlaczego więc astronauci, krople wody i upuszczone długopisy szybują na ISS w stanie całkowitej **nieważkości**?

## Głębokie „dlaczego?”: czego TAK NAPRAWDĘ nie czuje ludzkie ciało?

Sekret kryje się w zaskakującym fakcie fizjologicznym i fizycznym: **nasze ciało w ogóle nie potrafi bezpośrednio wyczuć jednorodnej siły grawitacji!**

Dlaczego? Ponieważ grawitacja ciągnie z dokładnie takim samym przyspieszeniem **każdą cząsteczkę Twojego ciała jednocześnie**: kości, mięśnie, skórę, krew, żołądek i drobniutkie kryształki w uchu wewnętrznym. Sama z siebie grawitacja niczego nie ściska ani nie zgniata.

To, co każdego dnia odczuwasz jako „swój ciężar”, to w rzeczywistości **siła reakcji podłoża** (*normal force*, $F_N$), która zgodnie z III zasadą Newtona ma dokładnie tę samą wartość co siła Twojego nacisku na podłogę! Stoisz na podłodze, więc podłoga pcha Twoje stopy w górę, kości nóg podpierają biodra, kręgosłup podpiera głowę, a tkanki podtrzymują narządy wewnętrzne. Twoje nerwy czuciowe w podeszwach stóp, mięśniach oraz narząd równowagi (błędnik) rejestrują właśnie to **podparcie i wewnętrzne ściskanie**.

Podobnie działa zwykła waga łazienkowa! Waga wcale nie „czyta” siły grawitacji $F_g = mg$ – waga mierzy wyłącznie **siłę nacisku $F_N$**, z jaką Twoje buty ugniatają jej sprężynę (w języku angielskim tę odczuwaną siłę nazywa się niezwykle trafnie *apparent weight*, czyli **ciężar pozorny**).

Zanim wsiądziemy do windy z wagą łazienkową, poznaj zestawienie polsko-angielskie najważniejszych pojęć i symboli tej lekcji:

| pojęcie po polsku | po angielsku | symbol / wzór | skąd pochodzi nazwa lub symbol? |
|---|---|---|---|
| siła ciężkości (grawitacji) | *gravitational force / true weight* | $F_g = m \cdot g$ | *Force* + *gravity* (prawdziwe przyciąganie planety) |
| siła nacisku / reakcji podłoża | *normal force / apparent weight* | $F_N$ (lub $N$) | *Normal* = prostopadła do podłoża (od łac. *norma* = kąt prosty) |
| przeciążenie | *high g-force / hypergravity* (pot. *overload*) | $F_N > F_g$ | większy nacisk na ciało niż w spoczynku |
| niedociążenie | *reduced gravity / hypogravity* (pot. *underload*) | $0 < F_N < F_g$ | mniejszy nacisk na ciało niż w spoczynku |
| nieważkość | *weightlessness / zero-g* | $F_N = 0$ | całkowity brak nacisku na podłoże lub zawieszenie |
| mikrograwitacja | *microgravity* | $F_N \approx 10^{-6}\,mg$ | techniczna nazwa stanu na ISS (śladowe przyspieszenia od oporu i drgań) |
| współczynnik przeciążenia | *g-force / load factor* | $n = \frac{F_N}{mg}$ | wyraża odczuwany nacisk jako wielokrotność ciężaru (np. $3g$) |

## Eksperyment z wagą w windzie: trzy stany nacisku

Wyobraź sobie, że stajesz na wadze łazienkowej w szybkiej windzie w wysokim wieżowcu. Działają na Ciebie tylko dwie siły pionowe: stała siła grawitacji Ziemi $F_g = mg$ skierowana zawsze **w dół** oraz siła reakcji podłogi (wagi) $F_N$ skierowana **w górę**. Zgodnie z II zasadą Newtona o tym, jak duża musi być siła $F_N$, decyduje **wektor przyspieszenia windy $\vec{a}$**:

```text
  1. PRZECIAZENIE             2. NIEDOCIAZENIE            3. NIEWAZKOSC
  (a skierowane W GORE)       (a skierowane W DOL, a < g) (swobodny spadek: a = g)

        ^  FN (duza!)               ^  FN (mala)                FN = 0!
        |                           |
     +-----+                     +-----+                     +-----+
     |  O  |  ^                  |  O  |                     |  O  |
     | /|\ |  | a                | /|\ |  |                  | /|\ |  |
     | / \ |                     | / \ |  v a                | / \ |  v a = g
     |[===]|                     |[===]|                     |[===]|
     +-----+                     +-----+                     +-----+
        |                           |                           |
        v  Fg = mg                  v  Fg = mg                  v  Fg = mg

    FN = m(g + a) > mg          FN = m(g - a) < mg          FN = m(g - g) = 0
```

Wsiądź do windy z wagą i sprawdź to na liczbach:

```scene
model: fizyka/prawa-keplera-orbita
title: 'Waga w windzie: ciężar stały, nacisk się zmienia'
caption: 'Osoba ma masę 60 kg. Szara strzałka to siła ciężkości (zawsze taka sama), różowa – siła, z jaką waga podpiera stopy; to ją pokazuje wyświetlacz. Długości strzałek są proporcjonalne do wartości sił. Kreski przy szybie znaczą piętra co 3 m.'
height: 460
markers: false
params: { tryb: winda, m: 60 }
controls:
  - { id: a, label: 'Przyspieszenie windy (plus – w górę)', type: slider, min: -8, max: 6, step: 1, value: 0, unit: 'm/s²' }
  - id: v0
    label: Winda na początku
    type: choice
    value: 0
    options: [{ value: 0, label: stoi }, { value: 3, label: jedzie w górę }, { value: -3, label: jedzie w dół }]
  - { id: spadek, label: Swobodny spadek kabiny, type: toggle, value: false }
steps:
  - title: Winda stoi
    text: 'Dwie siły się równoważą: ciężar $F_g = 60 \cdot 9{,}81 = 588{,}6\ \text{N}$ w dół i nacisk wagi $F_N$ w górę – też $588{,}6\ \text{N}$. Waga pokazuje 60 kg.'
    state: { a: 0, v0: 0, spadek: false }
  - title: Rusza w górę – przeciążenie
    text: 'Przyspieszenie $2\ \text{m/s}^2$ w górę. Żeby rozpędzić ciało w górę, waga musi pchać **mocniej**, niż ciągnie grawitacja: $F_N = 60 \cdot (9{,}81 + 2) = 708{,}6\ \text{N}$. Wyświetlacz pokazuje 72,2 kg, choć ciężar (szara strzałka) się nie zmienił.'
    focus: sila-nacisku
    state: { a: 2, v0: 0, spadek: false }
  - title: Jedzie w górę ze stałą prędkością
    text: 'Winda mija piętra, ale $a = 0$. Siły znów się równoważą i waga wraca do 60 kg. Sam ruch niczego nie zmienia – liczy się przyspieszenie.'
    state: { a: 0, v0: 3, spadek: false }
  - title: Hamuje przed górnym piętrem – niedociążenie
    text: 'Winda wciąż jedzie w górę, ale zwalnia: przyspieszenie celuje **w dół** ($2\ \text{m/s}^2$). Waga podpiera słabiej: $F_N = 60 \cdot (9{,}81 - 2) = 468{,}6\ \text{N}$, czyli 47,8 kg.'
    state: { a: -2, v0: 3, spadek: false }
  - title: Jedzie w dół i hamuje – znów przeciążenie
    text: 'Podchwytliwe: ruch w dół, ale hamowanie, więc przyspieszenie celuje w górę. Liczby są takie same jak przy ruszaniu w górę: $708{,}6\ \text{N}$ i 72,2 kg. O wskazaniu wagi decyduje **zwrot przyspieszenia**, nie zwrot ruchu.'
    state: { a: 2, v0: -3, spadek: false }
  - title: Swobodny spadek – nieważkość
    text: 'Kabina spada z $a = g$. Osoba i waga spadają w tym samym tempie, więc waga niczego nie podpiera: $F_N = 60 \cdot (9{,}81 - 9{,}81) = 0$. Szara strzałka ciężaru jest tak samo długa jak na początku – grawitacja nie zniknęła. Tak samo, tylko bez przerwy, spada stacja ISS razem z załogą.'
    state: { a: 0, v0: 0, spadek: true }
  - title: Twoja kolej
    text: 'Znajdź suwakiem przyspieszenie, przy którym waga pokaże mniej więcej połowę zwykłego wskazania. W którą stronę musi być zwrócone i ile mniej więcej wynosi?'
    state: { a: 0, v0: 0, spadek: false }
parts:
  - id: kabina
    name: Kabina windy
    text: 'Jej przyspieszenie (nie prędkość) decyduje o tym, co pokaże waga.'
  - id: osoba
    name: Osoba
    text: 'Masa 60 kg. Odczuwa nie grawitację, lecz to, jak mocno podpiera ją podłoże.'
  - id: waga
    name: Waga łazienkowa
    text: 'Mierzy siłę nacisku $F_N$ i przelicza ją na kilogramy, dzieląc przez $9{,}81\ \text{m/s}^2$.'
  - id: sila-ciezkosci
    name: Siła ciężkości
    text: '$F_g = m \cdot g$ – taka sama w każdej fazie jazdy, także w swobodnym spadku.'
  - id: sila-nacisku
    name: Siła nacisku (reakcji wagi)
    text: '$F_N = m(g + a)$ dla przyspieszenia w górę, $F_N = m(g - a)$ dla przyspieszenia w dół. To „ciężar pozorny”.'
  - id: przyspieszenie
    name: Przyspieszenie windy
    text: 'W górę – przeciążenie, w dół – niedociążenie, równe $g$ w dół – nieważkość.'
```

Prześledźmy każdy etap jazdy windą krok po kroku – zwróć szczególną uwagę na to, że decyduje **kierunek przyspieszenia**, a NIE kierunek ruchu!

```steps
title: Co pokazuje waga podczas podróży windą?
steps:
  - icon: ⬆️
    title: 'Winda rusza w górę (przyspieszenie w górę) – PRZECIĄŻENIE'
    text: 'Aby rozpędzić Cię w górę z przyspieszeniem $a$, podłoga musi nie tylko zrównoważyć Twój ciężar $mg$, ale jeszcze pchnąć Cię mocniej o $ma$. Z II zasady Newtona: $F_N - mg = ma \Rightarrow F_N = m(g + a)$. Czujesz, jakby coś wciskało Cię w podłogę, kolana lekko się uginają, a wskazówka wagi idzie w górę!'
  - icon: ➖
    title: 'Winda jedzie w górę ze STAŁĄ prędkością ($a = 0$) – stan normalny'
    text: 'Gdy winda skończy przyspieszać i jedzie już równomiernie, przyspieszenie wynosi $a = 0$. Siły znów się równoważą: $F_N = mg$. Mimo że pędzisz wysoko w górę, nie odczuwasz żadnego przeciążenia – waga wraca do normalnego wyniku!'
  - icon: ⬇️
    title: 'Winda hamuje przed górnym piętrem (przyspieszenie w dół!) – NIEDOCIĄŻENIE'
    text: 'Winda wciąż jedzie w górę, ale zwalnia – więc jej wektor przyspieszenia skierowany jest **w dół**! Podłoga nie musi już tak mocno Cię podpierać: $mg - F_N = ma \Rightarrow F_N = m(g - a)$. Czujesz charakterystyczne „łaskotanie w żołądku” i lekkość, a waga pokazuje mniej niż zwykle.'
  - icon: 🛑
    title: 'Winda jedzie w dół i hamuje przed parterem (przyspieszenie w górę!) – PRZECIĄŻENIE'
    text: 'Podchwytliwy moment! Winda porusza się w dół, ale hamuje – a hamowanie ruchu w dół oznacza przyspieszenie skierowane **w górę**. Podłoga musi Cię wyhamować, więc znowu pcha mocniej: $F_N = m(g + a)$. Czujesz krótkie przeciążenie tuż przed zatrzymaniem!'
  - icon: 🛰️
    title: 'Swobodny spadek ($a = g$ w dół) – NIEWAŻKOŚĆ'
    text: 'Gdyby kabina (albo specjalny samolot w locie parabolicznym „Zero-G”) spadała swobodnie z przyspieszeniem $a = g$, to $F_N = m(g - g) = 0$. I Ty, i podłoga, i waga spadacie dokładnie w tym samym tempie – nikt na nikogo nie naciska! Dokładnie tak samo spada na orbicie stacja ISS razem z astronautami.'
done: Rozumiem, dlaczego decyduje przyspieszenie, a nie kierunek jazdy!
```

```callout
kind: definicja
title: Przeciążenie, niedociążenie i nieważkość
text: |
  - **Przeciążenie** (*overload*): stan, w którym siła nacisku na podłoże lub fotel jest **większa** niż ciężar ciała w spoczynku ($F_N > mg$). Występuje m.in. przy starcie rakiety, w windzie przyspieszającej w górę (lub hamującej w dół) oraz w ostrym zakręcie myśliwca czy na dnie pętli kolejki górskiej.
  - **Niedociążenie** (*underload*): stan, w którym siła nacisku jest **mniejsza** niż ciężar spoczynkowy, lecz wciąż większa od zera ($0 < F_N < mg$). Występuje w windzie ruszającej w dół (lub hamującej w górę) oraz na szczycie górki na rollercoasterze.
  - **Nieważkość** (*weightlessness*): stan, w którym ciało **w ogóle nie naciska na podłoże ani nie napina zawieszenia** ($F_N = 0$), ponieważ ciało i jego otoczenie poruszają się wyłącznie pod wpływem siły grawitacji (spadek swobodny, np. ruch po orbicie lub skok ze spadochronem w pierwszej chwili przed pojawieniem się oporu powietrza).
```

### Powrót do zagadki ISS: dlaczego astronauci unoszą się w powietrzu?

Teraz wszystkie klocki idealnie wskakują na miejsce! Jak wiesz z poprzedniej lekcji, stacja ISS pędzi z prędkością $7{,}67\text{ km/s}$ i **nieustannie spada swobodnie** ku Ziemi, lecz krzywizna planety równie szybko „ucieka” pod nią.

W każdej sekundzie i stacja ISS, i astronauta wewnątrz niej, i kropla soku przed jego twarzą mają dokładnie takie samo przyspieszenie dośrodkowe równe lokalnemu przyspieszeniu grawitacyjnemu ($a = g_{\text{ISS}} \approx 8{,}69\text{ m/s}^2$). Skoro wszystkie obiekty spadają razem w identycznym rytmie, stacja w ogóle nie naciska na stopy astronauty ($F_N = 0$). **Nieważkość na orbicie to nie brak grawitacji, lecz nieustanny, wspólny spadek swobodny!**

```callout
kind: ciekawostka
title: Dlaczego NASA częściej mówi „mikrograwitacja” niż „nieważkość”?
text: 'Na wysokości $400\text{ km}$ wciąż istnieją śladowe ilości rozrzedzonego powietrza, które minimalnie hamują stację ISS, a ponadto na pokładzie pracują wentylatory i pompy. Wywołuje to mikroskopijne siły nacisku rzędu jednej milionowej ziemskiego ciężaru ($10^{-6}\,g$) – stąd bardzo precyzyjna nazwa **mikrograwitacja** (*microgravity*).'
```

## Przykłady obliczeniowe i zadania

### Przykład rozwiązany: Waga w szybkiej windzie
Osoba o masie $m = 60\text{ kg}$ stoi na wadze łazienkowej w windzie, która rusza pionowo w górę z przyspieszeniem $a = 2\text{ m/s}^2$. Przyjmij $g = 9{,}81\text{ m/s}^2$. Oblicz siłę nacisku $F_N$, wskazanie wagi w kilogramach oraz współczynnik przeciążenia $n$.

1. **Ciężar spoczynkowy:**
   $$
   F_g = m \cdot g = 60\text{ kg} \cdot 9{,}81\ \frac{\text{m}}{\text{s}^2} = 588{,}6\text{ N}
   $$
2. **Siła nacisku na wagę (przyspieszenie w górę $\Rightarrow$ dodajemy):**
   $$
   F_N = m \cdot (g + a) = 60\text{ kg} \cdot (9{,}81 + 2)\ \frac{\text{m}}{\text{s}^2} = 60 \cdot 11{,}81\text{ N} = 708{,}6\text{ N}
   $$
3. **Co pokaże wyświetlacz wagi (wyskalowany w kilogramach przez podzielenie siły przez $9{,}81$)?**
   $$
   m_{\text{pozorne}} = \frac{F_N}{g} = \frac{708{,}6\text{ N}}{9{,}81\text{ m/s}^2} \approx 72{,}2\text{ kg}
   $$
4. **Współczynnik przeciążenia:**
   $$
   n = \frac{F_N}{F_g} = \frac{g + a}{g} = \frac{11{,}81}{9{,}81} \approx 1{,}20
   $$

Przez te dwie sekundy ruszania winda wytwarza łagodne przeciążenie około **$1{,}2g$**, więc waga chwilowo pokazuje o ponad $12\text{ kg}$ więcej!

```reveal
title: 'Zadanie 1: Pułapka przy starcie rakiety!'
prompt: 'Rakieta kosmiczna startuje pionowo w górę z przyspieszeniem $a = 3g$ (czyli $a = 29{,}43\text{ m/s}^2$). Jakie przeciążenie (w jednostkach $g$) odczuwa astronauta o masie $m = 75\text{ kg}$ i z jaką siłą $F_N$ naciska na niego fotel?'
hint: 'Uważaj na podchwytliwą jedynkę! Nawet gdy rakieta stoi na wyrzutni ($a = 0$), fotel naciska z siłą $1g$. Gdy rakieta przyspiesza w górę z $a = 3g$, do $1g$ od grawitacji dodajemy jeszcze $3g$ od przyspieszenia!'
answer: 'Siła nacisku fotela wynosi $F_N = m(g + a) = m(g + 3g) = 4mg$. Astronauta doświadcza więc przeciążenia aż **$4g$** (cztery razy większego niż normalny ciężar, a nie $3g$!). Wartość siły nacisku: $F_N = 4 \cdot 75\text{ kg} \cdot 9{,}81\text{ m/s}^2 = 2943\text{ N}$ – jakby na piersi astronauty położono dokładnie $225\text{ kg}$ dodatkowego obciążenia!'
```

```reveal
title: 'Zadanie 2: Hamowanie windy jadącej w górę'
prompt: 'Winda jedzie w górę i przed ostatnim piętrem hamuje z opóźnieniem $a = 2{,}5\text{ m/s}^2$. Czy pasażer o masie $m = 50\text{ kg}$ odczuwa w tym momencie przeciążenie czy niedociążenie? Oblicz siłę nacisku pasażera na podłogę ($g = 9{,}81\text{ m/s}^2$).'
hint: 'Skoro winda jedzie w górę i zwalnia, wektor jej przyspieszenia zwrócony jest przeciwnie do ruchu, czyli **w dół**.'
answer: 'Przyspieszenie jest skierowane w dół, więc pasażer doświadcza **niedociążenia**. Siła nacisku wynosi $F_N = m(g - a) = 50\text{ kg} \cdot (9{,}81 - 2{,}5)\text{ m/s}^2 = 50 \cdot 7{,}31\text{ N} = 365{,}5\text{ N}$ (zamiast normalnych $490{,}5\text{ N}$).'
```

## Co przeciążenia i długotrwała nieważkość robią z ludzkim ciałem?

Ludzki organizm kształtował się przez miliony lat ewolucji w stałym polu nacisku $1g$. Zarówno gwałtowne przeciążenia, jak i długie miesiące w nieważkości stanowią dla fizjologii człowieka ogromne wyzwanie!

### 1. Skutki dużych przeciążeń (start rakiety, lot myśliwca)

Gdy pilot myśliwca wchodzi w ciasny zakręt w górę przy przeciążeniu $6g\text{–}9g$ (skierowanym od głowy ku stopom), krew w naczyniach krwionośnych też ma masę i bezwładność – staje się pozornie nawet $9\text{ razy}$ cięższa i gwałtownie **odpływa w dół, do nóg i jamy brzusznej**. Serce nie jest w stanie przepompować jej w górę do mózgu. Skutki pojawiają się w ciągu kilku sekund:

- najpierw znika widzenie barw i zawęża się pole widzenia (**widzenie tunelowe / szare**, *grey-out*),
- potem następuje chwilowa całkowita utrata wzroku (*black-out*),
- na końcu dochodzi do **utraty przytomności** (**G-LOC**, *G-induced Loss of Consciousness*), śmiertelnie groźnej za sterami odrzutowca.

Jak fizyka i medycyna chronią pilotów i astronautów?
- **Kombinezony antyprzeciążeniowe (anty-G, *G-suits*):** podczas manewru automatyczne zawory pompują sprężone powietrze do komór uciskających łydki, uda i brzuch pilota, mechanicznie wypychając krew z powrotem ku sercu i mózgowi.
- **Techniki oddechowe i napinanie mięśni nóg** (manewr AGSM), które podnoszą ciśnienie krwi w klatce piersiowej.
- **Pozycja półleżąca w kapsule kosmicznej:** podczas startu i powrotu rakiety astronauci leżą na plecach z ugiętymi kolanami. Wtedy przeciążenie ($3g\text{–}4g$, a przy powrocie czasem $4g\text{–}5g$) działa w poprzek ciała – od klatki piersiowej ku plecom – więc krew nie odpływa z głowy do stóp, a organizm znosi takie przeciążenie znacznie lepiej!

### 2. Skutki długotrwałej nieważkości (miesiące na ISS)

W stanie nieważkości ciało szybko „zauważa”, że nie musi już walczyć z grawitacją – i z punktu widzenia biologii zaczyna oszczędzać zasoby, wywołując poważne zmiany:

| układ organizmu | co dzieje się na orbicie? | przyczyna fizjologiczna i sposób obrony na ISS |
|---|---|---|
| **układ krążenia i płyny** | tzw. „opuchnięta twarz” i „ptasie nogi”, uczucie zatkanego nosa, niekiedy zaburzenia ostrości wzroku | bez nacisku w dół krew i limfa przesuwają się z nóg ku klatce piersiowej i głowie (*fluid shift*), zwiększając ciśnienie w czaszce i gałkach ocznych |
| **mięśnie i serce** | szybki **zanik (atrofia) mięśni**, zwłaszcza mięśni łydek, ud i pleców, oraz spadek objętości krwi i osłabienie serca | mięśnie nie podtrzymują masy ciała, więc słabną; serce wykonuje lżejszą pracę |
| **szkielet (kości)** | **odwapnienie kości** – utrata nawet ok. $1\text{–}1{,}5\%$ gęstości mineralnej miesięcznie (jak przyspieszona osteoporoza!) oraz ryzyko kamicy nerkowej | kości wymagają mechanicznych obciążeń, by się odbudowywać; bez nacisku uwalniają wapń do krwi |
| **kręgosłup** | tymczasowe „urośnięcie” astronauty o $3\text{–}5\text{ cm}$ i bóle pleców | krążki międzykręgowe nie są ściskane ciężarem tułowia i rozszerzają się |
| **narząd równowagi** | **choroba kosmiczna** (zawroty głowy, mdłości) w pierwszych dniach lotu | kryształki otolitów w uchu wewnętrznym przestają wskazywać kierunek „w dół”, co kłóci się z obrazem z oczu |

**Jak astronauci walczą z tym na ISS?** Codziennie poświęcają około **2 godzin** na obowiązkowy, intensywny trening! Ponieważ zwykłe hantle i sztangi w nieważkości nic nie ważą, astronauci korzystają ze specjalnych urządzeń: bieżni, do której przypinają się elastyczną uprzężą dociskającą stopy do pasa, roweru stacjonarnego bez siodełka oraz maszyny siłowej **ARED** wykorzystującej opór cylindrów próżniowych zamiast grawitacyjnych odważników.

## Dopasuj sytuację do stanu fizycznego

```match
title: Przeciążenie, niedociążenie, nieważkość czy stan normalny?
pairs:
  - { left: 'Winda jedzie w dół i gwałtownie hamuje przed parterem', right: 'Przeciążenie przy hamowaniu w dół ($F_N > mg$)' }
  - { left: 'Rakieta startuje pionowo w górę z przyspieszeniem $a = 3g$', right: 'Silne przeciążenie przy starcie ($F_N = 4mg$)' }
  - { left: 'Winda jedzie w górę ze stałą prędkością $3\text{ m/s}$', right: 'Stan normalny ($F_N = mg$)' }
  - { left: 'Wagonik kolejki górskiej przejeżdża przez sam szczyt pagórka', right: 'Niedociążenie ($0 < F_N < mg$)' }
  - { left: 'Astronauta szybujący w module Międzynarodowej Stacji Kosmicznej', right: 'Nieważkość ($F_N = 0$)' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego astronauci na pokładzie Międzynarodowej Stacji Kosmicznej (400 km nad Ziemią) znajdują się w stanie nieważkości?'
    options:
      - text: 'Stacja i astronauci razem nieustannie spadają swobodnie w polu grawitacyjnym Ziemi, więc podłoga nie naciska na astronautów ($F_N = 0$).'
        correct: true
      - text: 'Na wysokości $400\text{ km}$ grawitacja Ziemi spada praktycznie do zera.'
        feedback: 'Wręcz przeciwnie! Na wysokości $400\text{ km}$ grawitacja Ziemi wynosi wciąż około $89\%$ swojej wartości przy powierzchni ($g_{\text{ISS}} \approx 8{,}7\text{ m/s}^2$).'
      - text: 'Wewnątrz stacji działa specjalna izolacja ekranująca przyciąganie ziemskie.'
        feedback: 'Grawitacji nie da się w żaden sposób zaekranować – przenika swobodnie przez ściany stacji.'
  - question: 'Winda zjeżdża w dół z 10. piętra i zaczyna hamować przed parterem. Jakiego stanu doświadcza pasażer stojący w środku?'
    options:
      - text: 'Przeciążenia, ponieważ hamowanie podczas jazdy w dół oznacza przyspieszenie skierowane w górę.'
        correct: true
      - text: 'Niedociążenia, ponieważ winda porusza się w dół.'
        feedback: 'O sile nacisku decyduje kierunek wektora **przyspieszenia**, a nie kierunek ruchu! Skoro winda jadąc w dół zwalnia, przyspieszenie działa w górę – podłoga pcha mocniej niż zwykle.'
      - text: 'Nieważkości, bo w chwili hamowania spada prędkość windy.'
        feedback: 'Nieważkość pojawia się wyłącznie w swobodnym spadku z przyspieszeniem równym $g$ skierowanym w dół.'
  - question: 'Rakieta startuje pionowo w górę z przyspieszeniem równym $a = 2g$. Jakie przeciążenie odczuwa astronauta w fotelu?'
    options:
      - text: '$3g$'
        correct: true
      - text: '$2g$'
        feedback: 'Pamiętaj o ciężarze własnym $1g$! Ze wzoru $F_N = m(g + a) = m(g + 2g) = 3mg$, więc fotel naciska z siłą $3\text{ razy}$ większą niż w spoczynku.'
      - text: '$1g$'
        feedback: '$1g$ panuje wtedy, gdy rakieta stoi nieruchomo lub porusza się ze stałą prędkością.'
    explanation: 'Współczynnik przeciążenia przy starcie pionowo w górę wynosi $n = \frac{g + a}{g} = 1 + \frac{a}{g}$. Dla $a = 2g$ daje to $n = 1 + 2 = 3$, czyli przeciążenie $3g$.'
  - question: 'Które z poniższych zdań POPRAWNIE opisuje sposób ochrony organizmu przed skutkami przeciążeń lub nieważkości?'
    options:
      - text: 'Kombinezon anty-G uciska nogi i brzuch pilota, aby zapobiec odpływowi krwi z mózgu podczas dużych przeciążeń.'
        correct: true
      - text: 'Aby utrzymać siłę mięśni na ISS, astronauci podnoszą codziennie tradycyjne żeliwne sztangi i hantle.'
        feedback: 'W nieważkości żeliwna sztanga nic nie waży! Na ISS ćwiczy się za pomocą urządzeń z cylindrami próżniowymi i elastycznymi uprzężami, które wytwarzają siłę oporu bez pomocy grawitacji.'
      - text: 'W nieważkości gęstość kości rośnie, bo kręgosłup rozciąga się i regeneruje.'
        feedback: 'Brak mechanicznego obciążenia kości w nieważkości powoduje ich szybkie **odwapnienie** (spadek gęstości mineralnej), a nie wzmocnienie!'
```

## Podsumowanie

- **Na orbicie grawitacja nie znika!** Na wysokości stacji ISS ($400\text{ km}$) przyciąganie Ziemi ma aż około **$89\%$** swojej wartości na gruncie.
- Człowiek nie czuje samej grawitacji, lecz **siłę nacisku (reakcji podłoża) $F_N$** – waga łazienkowa mierzy właśnie $F_N$, a nie $F_g = mg$.
- O wystąpieniu **przeciążenia** ($F_N = m(g+a) > mg$), **niedociążenia** ($F_N = m(g-a) < mg$) lub **nieważkości** ($F_N = 0$) decyduje **wektor przyspieszenia** (a nie kierunek ruchu!).
- **Nieważkość** na orbicie wynika ze wspólnego, nieustannego **swobodnego spadku** stacji i astronautów w polu grawitacyjnym Ziemi.
- Silne przeciążenia powodują **odpływ krwi z mózgu** (chronią przed tym kombinezony anty-G i półleżąca pozycja w fotelu), a długotrwała nieważkość wywołuje **przesunięcie płynów ku głowie, zanik mięśni i odwapnienie kości**, czemu astronauci zapobiegają dwiema godzinami codziennego treningu oporowego na ISS.
