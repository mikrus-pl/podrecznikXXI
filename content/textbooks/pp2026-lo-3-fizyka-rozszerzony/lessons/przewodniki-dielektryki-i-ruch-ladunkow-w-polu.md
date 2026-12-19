---
title: 'Przewodniki, klatka Faradaya, dielektryki i ruch cząstek w polu elektrycznym'
requirements: ["VII.6", "VII.7", "VII.11", "VII.12.a"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz rozkład ładunków w przewodniku w równowadze elektrostatycznej, działanie klatki Faradaya oraz powstawanie silnego pola elektrycznego przy ostrzach i piorunochronach,
  - opiszesz mechanizm polaryzacji dielektryków i obliczysz osłabienie natężenia pola oraz siły Coulomba w ośrodku o względnej przenikalności elektrycznej εᵣ,
  - zaplanujesz i zinterpretujesz doświadczenie ilustrujące przebieg linii pola elektrycznego oraz ekranowanie elektrostatyczne,
  - przeanalizujesz ilościowo ruch cząstki naładowanej w jednorodnym polu elektrycznym – zarówno wzdłuż linii pola, jak i po wstrzeleniu prostopadle do nich.
keywords: [przewodnik w polu elektrycznym, równowaga elektrostatyczna, indukcja elektrostatyczna, klatka Faradaya, ostrze, piorunochron, polaryzacja dielektryka, względna przenikalność elektryczna, ruch ładunku w polu elektrycznym, doświadczenie Millikana]
---

## Dlaczego samochód chroni przed piorunem, a w karcie graficznej siedzą metalowe ekrany?

Gdy w trakcie gwałtownej burzy piorun uderza w metalowy kadłub lecącego samolotu pasażerskiego albo w dach jadącego samochodu osobowego, prąd wyładowania o natężeniu dziesiątek tysięcy amperów spływa po zewnętrznej blasze – a pasażerowie w środku wychodzą z tego bez szwanku. Przez lata powtarzano błędny mit, że samochód chronią gumowe opony. Tymczasem piorun przebywa najpierw kilka kilometrów przez powietrze, więc kilkanaście centymetrów gumy nie stanowi dla niego żadnej przeszkody!

Prawdziwa tajemnica kryje się w zachowaniu swobodnych elektronów w metalu. Ta sama fizyka wyjaśnia, dlaczego ostrze piorunochronu na dachu budynku ma ostry czubek, dlaczego włożenie szkła między okładki osłabia pole elektryczne oraz w jaki sposób dawne telewizory kineskopowe i dzisiejsze spektrometry sterują wiązką elektronów z dokładnością do ułamka milimetra.

```recap
title: Zanim zaczniesz – przypomnij sobie pole elektryczne, klatkę Faradaya i rzut poziomy
prompt: Rozwiń odpowiednią kartę, jeśli chcesz szybko odświeżyć wcześniejsze pojęcia przed przejściem do analizy przewodników, dielektryków i toru cząstek.
tabs:
  - label: Natężenie pola i siła na ładunek
    text: 'W polu elektrycznym o natężeniu $\vec{E}$ na ładunek $q$ działa siła $\vec{F} = q\vec{E}$: dla ładunku dodatniego zgodna z $\vec{E}$, a dla ujemnego (np. elektronu) przeciwna do $\vec{E}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/prawo-coulomba-i-natezenie-pola-elektrycznego
    linkLabel: Otwórz lekcję o prawie Coulomba i natężeniu pola
  - label: Klatka Faradaya – podstawy
    text: 'Zamknięta metalowa obudowa (lub gęsta metalowa siatka) chroni swoje wnętrze przed zewnętrznym polem elektrostatycznym, ponieważ swobodne elektrony w ściankach kompensują pole zewnętrzne.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/pole-elektrostatyczne-i-klatka-faradaya
    linkLabel: Otwórz lekcję o polu i klatce Faradaya
  - label: Rzut poziomy w grawitacji
    text: 'Gdy ciało wpada poziomo z prędkością $v_0$ w obszar stałego przyspieszenia pionowego $a$, jego ruch składa się z ruchu jednostajnego w poziomie ($x = v_0 t$) i jednostajnie przyspieszonego w pionie ($y = \frac{1}{2}a t^2$).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruchy-zlozone-wzglednosc-i-rzut-poziomy
    linkLabel: Otwórz lekcję o rzucie poziomym
```

## Przewodnik w równowadze elektrostatycznej i klatka Faradaya

W metalach elektrony z zewnętrznych powłok atomów odrywają się od swoich jąder i tworzą **gaz elektronowy** – chmurę ładunków mogących swobodnie przesuwać się po całej objętości przewodnika. Co się dzieje, gdy umieścimy taki przewodnik w zewnętrznym polu elektrycznym $\vec{E}_0$ albo przekażemy mu nadmiarowy ładunek?

Przez ułamek nanosekundy swobodne elektrony przesuwają się pod wpływem pola elektrycznego, aż ustali się stan zwany **równowagą elektrostatyczną** (kiedy makroskopowy ruch ładunków ustaje). Z samego faktu, że w stanie równowagi swobodne elektrony przestają dryfować, wynikają natychmiast cztery fundamentalne własności każdego przewodnika:

```callout
kind: definicja
title: Cztery własności przewodnika w równowadze elektrostatycznej
text: |
  1. **Wewnątrz przewodnika natężenie pola elektrycznego wynosi zero ($\vec{E}_{\text{wew}} = \vec{0}$).** Gdyby w jakimkolwiek punkcie wnętrza metalu istniało niezerowe pole, swobodne elektrony natychmiast poruszałyby się pod wpływem siły $\vec{F} = -e\vec{E}$ – czyli nie byłoby równowagi!
  2. **Cały nadmiarowy ładunek gromadzi się wyłącznie na zewnętrznej powierzchni przewodnika.** Wewnątrz objętości przewodnika (nawet jeśli jest to wydrążona puszka) nie pozostaje żaden niekompensowany ładunek.
  3. **Tuż przy powierzchni przewodnika linie pola elektrycznego są zawsze prostopadłe do tej powierzchni.** Gdyby wektor $\vec{E}$ miał składową styczną do powierzchni, elektrony natychmiast płynęłyby wzdłuż powierzchni, aż ta składowa zaniknie.
  4. **Największa gęstość ładunku i najsilniejsze pole $\vec{E}$ występują na ostrzach** (w miejscach o najmniejszym promieniu krzywizny powierzchni).
```

Własność pierwsza i druga są fizycznym fundamentem działania **klatki Faradaya** (ekranowania elektrostatycznego). Jeśli umieścimy metalową puszkę lub gęstą siatkę w silnym zewnętrznym polu elektrycznym $\vec{E}_0$, swobodne elektrony w ściankach natychmiast przemieszczą się w jedną stronę (indukcja elektrostatyczna). Na jednej stronie obudowy powstanie nadmiar elektronów (ładunek ujemny), a na przeciwległej ich niedobór (ładunek dodatni). Ten wyindukowany rozkład ładunków wytworzy wewnątrz obudowy własne pole elektryczne $\vec{E}_{\text{ind}}$, dokładnie równe co do wartości i przeciwnie skierowane do pola zewnętrznego:

$$
\vec{E}_{\text{wew}} = \vec{E}_0 + \vec{E}_{\text{ind}} = \vec{0}
$$

Dzięki kompensacji pola zewnętrznego przez ładunki wyindukowane na powierzchni przewodnika metalowa karoseria samochodu, kadłub samolotu oraz miedziany oplot kabla antenowego skutecznie ekranują swoje wnętrze przed zewnętrznymi polami elektrostatycznymi (a podczas uderzenia pioruna metalowe poszycie o znikomym oporze elektrycznym bezpiecznie odprowadza również prąd wyładowania po zewnętrznej powierzchni).

Prześledź ruch swobodnych elektronów w przewodniku podczas **elektryzowania przez indukcję** w interaktywnej scenie z elektroskopem.

```scene
experiment: 'Zbliż ładunek przed uziemieniem, a potem zmień kolejność czynności. Kiedy elektrony mogą przepłynąć między elektroskopem i ziemią?'
model: fizyka/elektroskop
title: Elektryzowanie przez indukcję
caption: 'Przejdź kroki po kolei. Dotknięcie palcem łączy elektroskop z Ziemią – elektrony mogą wtedy odpłynąć do Ziemi albo z niej przypłynąć.'
height: 470
controls:
  - { id: odleglosc, label: Odległość laski, type: slider, min: 0, max: 100, step: 1, value: 29 }
  - { id: uziemienie, label: Dotknij kulki palcem, type: toggle, value: false }
  - id: widok
    label: Pokaż
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie ładunki }
      - { value: nadmiar, label: tylko nadmiar i niedobór }
steps:
  - title: Laska blisko
    text: 'Laska z ładunkiem ujemnym jest blisko kulki. Elektrony uciekły do listków, które się rozchyliły.'
    state: { laska: ujemna, odleglosc: 29, ladunek: 0, uziemienie: false, widok: wszystkie }
  - title: Dotykamy kulki palcem
    text: 'Elektrony odpychane przez laskę mają teraz drogę ucieczki dalej niż do listków – przez ciało do Ziemi. Odpływają, a listki **opadają**.'
    state: { laska: ujemna, odleglosc: 29, ladunek: 0, uziemienie: true, widok: wszystkie }
  - title: Zabieramy palec
    text: 'Najpierw zabieramy palec – laska wciąż jest blisko. Nic się nie zmienia, ale droga powrotu dla elektronów jest już zamknięta.'
    state: { laska: ujemna, odleglosc: 29, ladunek: 2, uziemienie: false, widok: wszystkie }
  - title: Odsuwamy laskę
    text: 'Teraz odsuwamy laskę. Brakujących elektronów nic już nie uzupełni. Niedobór rozkłada się po całym metalu i listki się rozchylają. Elektroskop ma ładunek **dodatni** – przeciwny do ładunku laski.'
    state: { laska: ujemna, odleglosc: 100, ladunek: 2, uziemienie: false, widok: wszystkie }
  - title: Laska nic nie straciła
    text: 'Policz minusy na lasce: wciąż są cztery. Laska tylko „przegoniła” elektrony z elektroskopu do Ziemi. Tym samym ładunkiem można naelektryzować wiele elektroskopów po kolei.'
    focus: laska
    state: { laska: ujemna, odleglosc: 100, ladunek: 2, uziemienie: false, widok: wszystkie }
parts:
  - id: palec
    name: Palec
    text: 'Ciało człowieka przewodzi. Palec łączy elektroskop z Ziemią – ogromnym zbiornikiem elektronów.'
  - id: laska
    name: Laska
    text: 'Przez cały czas zachowuje swój ładunek – niczego nie oddaje.'
  - id: listki
    name: Listki
    text: 'Opadają, gdy elektroskop jest połączony z Ziemią, i rozchylają się, gdy na końcu zostaje w nim niedobór elektronów.'
```

### Ostrza, wyładowania koronowe i zasada działania piorunochronu

Dlaczego ładunek na nieregularnym metalowym przewodniku nie rozkłada się równomiernie, lecz „tłoczy się” na ostrych krawędziach i czubkach? Wyobraź sobie jednoimienne ładunki rozłożone na gładkiej, dużej kuli oraz na ostrym szpicu. Na płaskiej powierzchni siły odpychania od sąsiednich ładunków działają niemal równolegle do powierzchni, spychając je daleko od siebie. Natomiast na silnie zakrzywionym ostrzu siły odpychania od sąsiednich ładunków są skierowane głównie prostopadle na zewnątrz metalu, więc znacznie słabiej wypychają ładunki wzdłuż powierzchni.

Skutek jest spektakularny: tuż przy ostrzu **gęstość powierzchniowa ładunku i natężenie pola elektrycznego $E$ osiągają ogromne wartości**. Gdy natężenie pola w powietrzu przekroczy wytrzymałość elektryczną suchego powietrza (ok. $E_{\text{przeb}} \approx 3 \cdot 10^6\ \text{V/m}$), swobodne elektrony obecne w powietrzu rozpędzają się między zderzeniami na tyle mocno, że wybijają kolejne elektrony z cząsteczek azotu i tlenu. Powstaje **wyładowanie koronowe** (ulot ładunku z ostrza, zwane dawniej ogniami św. Elma) – powietrze staje się lokalnie przewodzące.

Właśnie tę własność wykorzystuje **piorunochron** (instalacja odgromowa):
- ostro zakończony zwód umieszczony ponad najwyższymi elementami budynku (połączony grubym przewodem odprowadzającym z uziemieniem głęboko w gruncie) silnie zagęszcza linie pola między naładowaną chmurą burzową a ziemią,
- dzięki wyładowaniu z ostrza część ładunku może powoli neutralizować się bez gwałtownego uderzenia, a jeśli do wyładowania atmosferycznego już dojdzie, zjonizowany kanał wokół ostrza **przechwytuje piorun** i bezpiecznie odprowadza prąd po zewnętrznej stronie budynku wprost do ziemi, chroniąc dach i instalację wewnętrzną przed pożarem.

## Polaryzacja dielektryków i względna przenikalność elektryczna

W **dielektryku** (izolatorze, takim jak szkło, olej, parafina, polietylen czy woda destylowana) nie ma swobodnych elektronów – wszystkie elektrony są mocno związane ze swoimi atomami lub cząsteczkami. Czy oznacza to, że dielektryk jest zupełnie obojętny na zewnętrzne pole elektryczne $\vec{E}_0$? Przeciwnie – zachodzi w nim zjawisko **polaryzacji dielektryka**, które przebiega na dwa sposoby zależnie od budowy cząsteczek:

1. **Dielektryki polarne (np. woda $\text{H}_2\text{O}$):** cząsteczki są trwałymi **dipolami elektrycznymi** (mają trwale rozsunięte środki ładunku dodatniego i ujemnego). Bez pola zewnętrznego ruch cieplny ustawia je chaotycznie. Po włączeniu pola $\vec{E}_0$ momenty sił obracają dipole tak, że ich bieguny ujemne zwracają się przeciwnie do zwrotu wektora $\vec{E}_0$ (ku dodatniej okładce źródłowej), a bieguny dodatnie – zgodnie ze zwrotem $\vec{E}_0$.
2. **Dielektryki niepolarne (np. olej parafinowy, gazy szlachetne):** cząsteczki są symetryczne, ale zewnętrzne pole $\vec{E}_0$ lekko przesuwa chmurę elektronową przeciwnie do $\vec{E}_0$, a jądra zgodnie z $\vec{E}_0$ – powstają **dipole indukowane**.

W obu przypadkach na przeciwległych ściankach dielektryka pojawiają się **ładunki związane** (polaryzacyjne) o znakach przeciwnych do sąsiednich okładek lub źródeł pola. Wytwarzają one wewnątrz dielektryka własne pole polaryzacji $\vec{E}_{\text{pol}}$ o zwrocie **przeciwnym** do pola zewnętrznego $\vec{E}_0$. W przeciwieństwie do przewodnika pole wewnątrz dielektryka nie spada do zera, lecz ulega **osłabieniu**:

$$
\vec{E} = \vec{E}_0 + \vec{E}_{\text{pol}}, \qquad E = E_0 - E_{\text{pol}}
$$

```callout
kind: definicja
title: Względna przenikalność elektryczna dielektryka
text: |
  Stosunek wartości natężenia pola elektrycznego w próżni $E_0$ do wartości natężenia pola wewnątrz jednorodnego dielektryka $E$ (przy ustalonym rozkładzie ładunków swobodnych wytwarzających pole) nazywamy **względną przenikalnością elektryczną** (stałą dielektryczną) $\varepsilon_r$ danego ośrodka:

  $$
  \varepsilon_r = \frac{E_0}{E} \ge 1 \quad \text{(wielkość bezwymiarowa)}
  $$

  Gdy jednorodny dielektryk o względnej przenikalności $\varepsilon_r$ całkowicie wypełnia przestrzeń wokół ustalonych ładunków źródłowych, zarówno natężenie pola elektrycznego, jak i siła Coulomba między dwoma ładunkami punktowymi maleją dokładnie $\varepsilon_r$ razy względem próżni:

  $$
  E = \frac{E_0}{\varepsilon_r} = \frac{1}{4\pi \varepsilon_0 \varepsilon_r} \frac{|Q|}{r^2}, \qquad F = \frac{F_0}{\varepsilon_r} = \frac{1}{4\pi \varepsilon_0 \varepsilon_r} \frac{|q_1 q_2|}{r^2}
  $$
```

Przykładowe wartości względnej przenikalności elektrycznej w temperaturze pokojowej: próżnia $\varepsilon_r = 1$, suche powietrze $\varepsilon_r \approx 1{,}0006$ (dlatego w zadaniach szkolnych powietrze traktujemy niemal jak próżnię), nafta i olej transformatorowy $\varepsilon_r \approx 2{,}0\text{–}2{,}5$, olej rycynowy $\varepsilon_r \approx 4{,}0\text{–}4{,}7$, szkło $\varepsilon_r \approx 4\text{–}7$, a silnie polarna woda destylowana aż $\varepsilon_r \approx 81$!

```callout
kind: doswiadczenie
title: Ilustracja linii pola elektrycznego oraz ekranowanie elektrostatyczne (klatka Faradaya)
text: |
  **Cel doświadczenia:** (1) uwidocznienie kształtu linii pola elektrycznego w otoczeniu pojedynczej elektrody, dwóch elektrod różnoimiennych oraz płaskich okładek; (2) potwierdzenie, że wewnątrz metalowej klatki Faradaya pole elektrostatyczne zanika.

  **Układ badawczy i przyrządy:**
  - część 1: płaska kuweta szklana (szalka Petriego) z warstwą oleju rycynowego ($\varepsilon_r \approx 4$) z drobną zawiesiną ziaren kaszy manny lub krótkich włókien celulozowych, zestaw metalowych elektrod (punktowych, płaskich i pierścieniowych), źródło wysokiego napięcia elektrostatycznego (maszyna elektrostatyczna Wimshursta lub generator Van de Graaffa), przewody wysokonapięciowe;
  - część 2: czuły elektroskop lub elektrometr ze skalą działkową (rozdzielczość odczytu $1$ działki podziałki kątowej), metalowa siatka cylindryczna (klatka Faradaya) na izolującej podstawie, naelektryzowana pałeczka lub naładowana kula maszyny elektrostatycznej.

  **Zmienne w pokazie:**
  - *zmienna niezależna:* konfiguracja i kształt elektrod (punktowa, dipol, płyty równoległe, zamknięty metalowy pierścień) oraz obecność lub brak metalowej siatki wokół elektroskopu;
  - *zmienna zależna:* przestrzenny układ łańcuszków ziaren w oleju oraz kąt wychylenia wskazówki elektroskopu;
  - *czynniki kontrolowane:* jednorodność zawiesiny przed każdym pokazem, suchość izolatorów (duża wilgotność powietrza powoduje szybki upływ ładunku).

  **BHP:** podczas pracy z maszyną elektrostatyczną nie należy dotykać nieuziemionych elektrod w trakcie ładowania (choć natężenie wyładowania jest małe i bezpieczne dla zdrowego człowieka, przeskok iskry bywa nieprzyjemny i może uszkodzić wrażliwą elektronikę); po zakończeniu każdej próby rozładowujemy elektrody uziemionym prętem.

  **Przebieg i wyjaśnienie fizyczne:**
  1. Po włączeniu napięcia między elektrodami zanurzonymi w oleju każde ziarno kaszy manny ulega **polaryzacji** (staje się małym dipolem elektrycznym). Siły elektryczne obracają dipole zgodnie z lokalnym kierunkiem wektora $\vec{E}$, a przeciwne bieguny sąsiednich ziaren przyciągają się – powstają wyraźne łańcuszki odwzorowujące **linie pola elektrycznego**. Między dwiema równoległymi płaskimi elektrodami łańcuszki układają się równolegle i równoodlegle (pole jednorodne), a wewnątrz zamkniętego metalowego pierścienia ziarna pozostają ułożone zupełnie chaotycznie ($\vec{E}_{\text{wew}} = \vec{0}$!).
  2. Elektroskop umieszczony pod metalową siatką nie wychyla wskazówki (odczyt $0$ działek) nawet wtedy, gdy do siatki zbliżymy bardzo silnie naładowane ciało lub połączymy samą siatkę ze źródłem ładunku. Potwierdza to ekranowanie wnętrza przewodnika.

  **Opracowanie obserwacji i wnioski:** dla każdej konfiguracji elektrod wykonujemy szkic zaobserwowanych linii pola (z zaznaczeniem zwrotu od elektrody dodatniej do ujemnej oraz obszaru zerowego pola wewnątrz metalowego pierścienia) i zestawiamy odczyty wychylenia elektrometru bez osłony siatkowej oraz wewnątrz klatki Faradaya.
```

Przećwiczmy obliczenia z dielektrykiem w pierwszym przykładzie tej lekcji.

```derivation
title: 'Przykład 1 – ładunki zanurzone w oleju rycynowym i zachowanie tej samej siły'
intro: 'Dwa niewielkie ładunki punktowe $q_1 = +4{,}0\ \mu\text{C}$ oraz $q_2 = +2{,}0\ \mu\text{C}$ umieszczono w próżni w odległości $r = 0{,}20\ \text{m}$ od siebie. Przyjmij $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$. Następnie cały układ zanurzono w rozległym naczyniu z jednorodnym olejem rycynowym o względnej przenikalności elektrycznej $\varepsilon_r = 4{,}0$ (ładunki $q_1$ i $q_2$ nie ulegają zmianie). Oblicz: a) wartość siły Coulomba w próżni ($F_0$) oraz w oleju rycynowym ($F$) w tej samej odległości $r$, b) na jaką odległość $r''$ trzeba zbliżyć oba ładunki w oleju rycynowym, aby wartość siły odpychania była dokładnie taka sama jak wcześniej w próżni.'
idea: 'W jednorodnym dielektryku przy stałych ładunkach siła oddziaływania maleje $\varepsilon_r$ razy: $F = \frac{F_0}{\varepsilon_r}$. Aby zrekompensować $\varepsilon_r$-krotne osłabienie pola przez polaryzację oleju, należy zmniejszyć kwadrat odległości w mianowniku również $\varepsilon_r$ razy, czyli zmniejszyć samą odległość $\sqrt{\varepsilon_r}$ razy.'
parts:
  - label: 'a) Siła Coulomba w próżni i w oleju rycynowym'
    task: 'F_0 = \,?,\qquad F = \,?'
    steps:
      - text: 'Zapisujemy prawo Coulomba w próżni i kontrolujemy jednostkę SI:'
        eq: 'F_0 = k_e \frac{|q_1 q_2|}{r^2}, \qquad [F_0] = \frac{\text{N}\cdot\text{m}^2}{\text{C}^2}\cdot\frac{\text{C}^2}{\text{m}^2} = \text{N}'
        op: 'Podstawiamy $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $|q_1| = 4{,}0 \cdot 10^{-6}\ \text{C}$, $|q_2| = 2{,}0 \cdot 10^{-6}\ \text{C}$ oraz $r = 0{,}20\ \text{m}$'
        why: 'Zapisujemy wynik pośredni z zapasem cyfr znaczących, zanim podzielimy przez $\varepsilon_r$.'
      - eq: '\begin{gathered} F_0 = 8{,}99 \cdot 10^9 \cdot \frac{4{,}0 \cdot 10^{-6} \cdot 2{,}0 \cdot 10^{-6}}{(0{,}20)^2}\ \text{N} \\ = \frac{71{,}92 \cdot 10^{-3}}{0{,}04}\ \text{N} = 1{,}798\ \text{N} \end{gathered}'
        op: 'Stosujemy wzór $F = \frac{F_0}{\varepsilon_r}$ dla oleju rycynowego o $\varepsilon_r = 4{,}0$'
        why: 'Spolaryzowane cząsteczki oleju osłabiają pole każdego ładunku dokładnie $\varepsilon_r$ razy, więc siła oddziaływania maleje również $\varepsilon_r$ razy.'
      - eq: 'F = \frac{F_0}{\varepsilon_r} = \frac{1{,}798\ \text{N}}{4{,}0} \approx 0{,}4495\ \text{N}'
        op: 'Zaokrąglamy obie wartości do dwóch cyfr znaczących'
    final: 'F_0 \approx 1{,}8\ \text{N}, \qquad F \approx 0{,}45\ \text{N}'
  - label: 'b) Odległość w oleju dająca tę samą siłę co w próżni'
    task: 'r'' = \,?'
    steps:
      - text: 'Przyrównujemy siłę w dielektryku w szukanej odległości $r''$ do siły w próżni w odległości $r$:'
        eq: '\frac{k_e |q_1 q_2|}{\varepsilon_r (r'')^2} = \frac{k_e |q_1 q_2|}{r^2}'
        op: 'Dzielimy obie strony przez niezerowy licznik $k_e |q_1 q_2|$ i odwracamy równe ułamki'
        why: 'Zależność jest czysto geometryczna i nie zależy od wartości ładunków ani od stałej $k_e$.'
      - eq: '\varepsilon_r (r'')^2 = r^2'
        op: 'Dzielimy obie strony przez $\varepsilon_r > 0$'
        why: 'Izolujemy kwadrat szukanej odległości po lewej stronie równania.'
      - eq: '(r'')^2 = \frac{r^2}{\varepsilon_r}'
        op: 'Wyciągamy pierwiastek kwadratowy z obu dodatnich stron ($r'' > 0, r > 0, \varepsilon_r > 0$)'
        why: 'Sprawdzamy jednostkę: ponieważ $\varepsilon_r$ jest bezwymiarowe, $[r''] = [r] = \text{m}$.'
      - eq: 'r'' = \frac{r}{\sqrt{\varepsilon_r}}'
        op: 'Podstawiamy $r = 0{,}20\ \text{m}$ oraz $\varepsilon_r = 4{,}0$'
        why: 'Pierwiastek z $4{,}0$ wynosi dokładnie $2{,}0$, więc odległość musi zmaleć dwukrotnie.'
      - eq: 'r'' = \frac{0{,}20\ \text{m}}{\sqrt{4{,}0}} = \frac{0{,}20\ \text{m}}{2{,}0} = 0{,}10\ \text{m}'
        op: 'Zapisujemy wynik końcowy'
    final: 'r'' = 0{,}10\ \text{m}'
result: 'W ośrodku o $\varepsilon_r = 4{,}0$ siła w tej samej odległości spada $4$ razy, a do uzyskania tej samej siły wystarczy zbliżyć ładunki $\sqrt{4} = 2$ razy.'
```

## Ruch cząstki naładowanej w jednorodnym polu elektrycznym

Skoro w jednorodnym polu elektrycznym wektor natężenia $\vec{E}$ jest stały w całej przestrzeni (np. między dwiema równoległymi naładowanymi płytami), to na umieszczoną tam cząstkę o ładunku $q$ i masie $m$ działa **stała siła elektrostatyczna**:

$$
\vec{F}_{\text{e}} = q \vec{E} = \text{const}
$$

Z II zasady dynamiki Newtona wynika natychmiast, że w zakresie prędkości nierelatywistycznych ($v \ll c$, gdzie $c = 3{,}00 \cdot 10^8\ \text{m/s}$), jeśli można zaniedbać inne siły (np. opór ośrodka w próżni oraz siłę grawitacji dla lekkich cząstek elementarnych, gdzie $F_{\text{e}} \gg m g$), cząstka porusza się ze **stałym wektorem przyspieszenia**:

$$
\vec{a} = \frac{\vec{F}_{\text{e}}}{m} = \frac{q \vec{E}}{m}, \qquad a = \frac{|q| E}{m}
$$

Zauważ niesamowite podobieństwo do mechaniki z klasy I: stałe przyspieszenie $\vec{a} = \frac{q\vec{E}}{m}$ odgrywa tu **dokładnie taką samą rolę jak stałe przyspieszenie grawitacyjne $\vec{g}$** w pobliżu powierzchni Ziemi! Rozróżniamy trzy klasyczne sytuacje:

1. **Równowaga sił (np. doświadczenie Millikana):** dla większych obiektów (jak naładowana kropelka oleju lub pyłek) siła grawitacji $m g$ jest porównywalna z siłą elektrostatyczną $|q| E$. Dobierając wartość i zwrot pionowego pola $\vec{E}$, można zawiesić kropelkę nieruchomo w powietrzu ($|q| E = m g$).
2. **Ruch wzdłuż linii pola ($\vec{v}_0 \parallel \vec{E}$ lub $v_0 = 0$):** cząstka wykonuje prostoliniowy ruch jednostajnie przyspieszony (gdy $\vec{a}$ jest zgodne z $\vec{v}_0$) albo jednostajnie opóźniony (gdy $\vec{a}$ jest przeciwne do $\vec{v}_0$ – cząstka hamuje, zatrzymuje się i zawraca, dokładnie jak kamień rzucony pionowo w górę!).
3. **Wstrzelenie prostopadle do linii pola ($\vec{v}_0 \perp \vec{E}$):** cząstka porusza się dokładnie jak kamień w **rzucie poziomym**, zakreślając **parabolę**!

```recap
title: II zasada Newtona i równowaga sił przed doświadczeniem Millikana
prompt: Rozwiń kartę, jeśli chcesz szybko odświeżyć zapisywanie warunku równowagi sił i II zasady dynamiki.
tabs:
  - label: Zasady dynamiki Newtona
    text: 'Ciało pozostaje w spoczynku (lub ruchu jednostajnym), gdy siła wypadkowa wynosi zero ($\vec{F}_{\text{wyp}} = \vec{0}$). Przy niezerowej sile wypadkowej ciało doznaje przyspieszenia $\vec{a} = \frac{\vec{F}_{\text{wyp}}}{m}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Otwórz lekcję o zasadach dynamiki Newtona
```

Przeanalizujmy najpierw słynne doświadczenie Roberta Millikana (Nagroda Nobla w 1923 roku), za pomocą którego po raz pierwszy precyzyjnie zmierzono ładunek elementarny $e$.

```derivation
title: 'Przykład 2 – zawieszenie kropelki oleju w polu elektrycznym (doświadczenie Millikana)'
intro: 'Między dwiema poziomymi płytami metalowymi wytworzono w powietrzu jednorodne pole elektryczne o natężeniu $E = 2{,}00 \cdot 10^4\ \text{N/C}$ skierowane pionowo w dół. W tym obszarze unosi się nieruchomo naładowana kropelka oleju o masie $m = 3{,}27 \cdot 10^{-15}\ \text{kg}$ (pomijamy niewielką siłę wyporu powietrza). Przyjmij $g = 9{,}81\ \text{m/s}^2$ oraz $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. Wyznacz: a) znak ładunku kropelki, b) wartość ładunku $|q|$ oraz liczbę nadmiarowych lub brakujących elektronów na kropelce.'
idea: 'Kropelka spoczywa, więc działająca w dół siła ciężkości $m\vec{g}$ musi zostać dokładnie zrównoważona przez skierowaną w górę siłę elektrostatyczną $\vec{F}_{\text{e}} = q\vec{E}$. Porównanie zwrotu $\vec{F}_{\text{e}}$ ze zwrotem $\vec{E}$ daje znak ładunku, a równanie $|q| E = m g$ pozwala wyznaczyć ładunek i liczbę elektronów.'
parts:
  - label: 'a) Znak ładunku kropelki'
    task: '\text{znak}(q) = \,?'
    steps:
      - text: 'Siła ciężkości $\vec{F}_{\text{g}} = m\vec{g}$ działa pionowo w dół. Aby kropelka spoczywała, siła elektrostatyczna $\vec{F}_{\text{e}} = q\vec{E}$ musi być skierowana pionowo w górę. Ponieważ wektor natężenia pola $\vec{E}$ celuje w dół, wektory $\vec{F}_{\text{e}}$ i $\vec{E}$ mają przeciwne zwroty:'
        eq: '\vec{F}_{\text{e}} \uparrow\downarrow \vec{E} \implies q < 0'
        op: 'Odczytujemy sens fizyczny ujemnego znaku ładunku'
        why: 'Ciało stałe lub ciecz uzyskuje ładunek ujemny w wyniku zebrania nadmiaru elektronów.'
    final: 'q < 0\ (\text{ładunek ujemny – nadmiar elektronów})'
  - label: 'b) Wartość ładunku i liczba nadmiarowych elektronów'
    task: '|q| = \,?,\qquad N = \,?'
    steps:
      - text: 'Z warunku równowagi sił pionowych ($F_{\text{e}} = F_{\text{g}}$) zapisujemy:'
        eq: '|q| E = m g'
        op: 'Dzielimy obie strony przez $E > 0$ i sprawdzamy jednostkę w układzie SI'
        why: 'Pamiętamy, że $1\ \text{kg}\cdot\text{m/s}^2 = 1\ \text{N}$, więc niutony skracają się z mianownikiem natężenia $\text{N/C}$.'
      - eq: '\begin{gathered} |q| = \frac{m g}{E} \\ [|q|] = \frac{\text{kg}\cdot\text{m/s}^2}{\text{N/C}} = \frac{\text{N}}{\text{N/C}} = \text{C} \end{gathered}'
        op: 'Podstawiamy $m = 3{,}27 \cdot 10^{-15}\ \text{kg}$, $g = 9{,}81\ \text{m/s}^2$ oraz $E = 2{,}00 \cdot 10^4\ \text{N/C}$'
        why: 'Zapisujemy wynik pośredni z czterema cyframi znaczącymi, aby precyzyjnie wyznaczyć całkowitą liczbę elektronów $N$.'
      - eq: '\begin{gathered} |q| = \frac{3{,}27 \cdot 10^{-15} \cdot 9{,}81}{2{,}00 \cdot 10^4}\ \text{C} \\ = \frac{32{,}08 \cdot 10^{-15}}{2{,}00 \cdot 10^4}\ \text{C} = 1{,}604 \cdot 10^{-18}\ \text{C} \end{gathered}'
        op: 'Dzielimy wartość ładunku $|q|$ przez ładunek elementarny $e = 1{,}602 \cdot 10^{-19}\ \text{C}$'
        why: 'Zgodnie z kwantowaniem ładunku iloraz $N = \frac{|q|}{e}$ musi być (w granicach dokładności pomiaru) liczbą całkowitą.'
      - eq: 'N = \frac{|q|}{e} = \frac{1{,}604 \cdot 10^{-18}\ \text{C}}{1{,}602 \cdot 10^{-19}\ \text{C}} \approx 10{,}01'
        op: 'Zaokrąglamy liczbę elektronów do liczby całkowitej, a ładunek podajemy ze znakiem i trzema cyframi znaczącymi'
    final: 'q \approx -1{,}60 \cdot 10^{-18}\ \text{C},\qquad N = 10\ \text{nadmiarowych elektronów}'
result: 'Mierząc w laboratorium ładunki setek różnych kropelek oleju, Millikan odkrył, że każdy zmierzony ładunek jest całkowitą wielokrotnością tej samej najmniejszej porcji $e \approx 1{,}602 \cdot 10^{-19}\ \text{C}$!'
```

### Wstrzelenie cząstki prostopadle do linii pola – elektryczny „rzut poziomy”

Wyobraź sobie teraz strumień elektronów lecących w próżni z dużą prędkością poziomą $\vec{v}_0$ dokładnie wzdłuż osi symetrii między dwiema równoległymi, naładowanymi płytami o długości $l$. Między płytami panuje pionowe, jednorodne pole elektryczne $\vec{E}$ (na zewnątrz płyt przyjmujemy model idealny: $\vec{E} = \vec{0}$, bez efektów brzegowych).

```recap
title: Ruch złożony i kinematyka przed analizą toru elektronu w kondensatorze
prompt: Jeśli chcesz szybko przypomnieć sobie równania rzutu poziomego i ruchu jednostajnie przyspieszonego, rozwiń jedną z kart.
tabs:
  - label: Rzut poziomy – złożenie dwóch ruchów
    text: 'Ruch wzdłuż osi prostopadłej do siły jest jednostajny ($x = v_0 t$), a ruch wzdłuż siły jest jednostajnie przyspieszony ($y = \frac{1}{2}a t^2$, $v_y = a t$). Po wyeliminowaniu czasu $t = \frac{x}{v_0}$ otrzymujemy równanie paraboli.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruchy-zlozone-wzglednosc-i-rzut-poziomy
    linkLabel: Otwórz lekcję o rzucie poziomym
  - label: Kinematyka prostoliniowa
    text: 'W ruchu jednostajnie zmiennym bez prędkości początkowej w danym kierunku obowiązują związki $v = a t$, $s = \frac{1}{2} a t^2$ oraz bezczasowy związek $v^2 = 2 a s$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/kinematyka-prostoliniowa-i-wykresy-ruchu
    linkLabel: Otwórz lekcję o kinematyce prostoliniowej
```

Zapiszmy teraz kompletny zestaw równań dla cząstki o masie $m$ i ładunku $q$ wstrzelonej wzdłuż osi $x$ z prędkością $v_0$ prostopadle do jednorodnego pola $\vec{E}$ (oś $y$ wybieramy w stronę działania siły elektrostatycznej $\vec{F}_{\text{e}}$, czyli przeciwnie do $\vec{E}$ dla elektronu, a zgodnie z $\vec{E}$ dla protonu):

- **Oś $x$ (równolegle do okładek, $F_x = 0$):**
  $$
  v_x(t) = v_0 = \text{const}, \qquad x(t) = v_0 t \implies t_{\text{przel}} = \frac{l}{v_0}
  $$
- **Oś $y$ (prostopadle do okładek, $F_y = |q| E$):**
  $$
  a_y = \frac{|q| E}{m}, \qquad v_y(t) = \frac{|q| E}{m} t, \qquad y(t) = \frac{1}{2} \frac{|q| E}{m} t^2
  $$
- **Równanie toru (parabola) oraz kąt odchylenia $\alpha$ wektora prędkości przy wylocie ($x = l$):**
  $$
  y(x) = \frac{|q| E}{2 m v_0^2} x^2, \qquad \tan\alpha = \frac{v_y}{v_0} = \frac{|q| E l}{m v_0^2}
  $$

Po opuszczeniu obszaru między płytami ($x > l$) na cząstkę nie działa już siła elektryczna, więc zgodnie z I zasadą dynamiki Newtona leci ona dalej **po linii prostej** stycznej do paraboli w punkcie wylotu (pod kątem $\alpha$ do pierwotnego kierunku ruchu)!

```derivation
prediction:
  question: 'Elektron wylatuje między okładkami bez zderzenia z nimi. Podwajasz jego prędkość wlotu równoległą do płyt. Jak zmieni się odchylenie na wylocie?'
  choices:
    - label: 'Zmaleje dwukrotnie'
      correct: false
      feedback: 'Przez krótszy czas elektron zdąży też nabrać mniejszej prędkości pionowej. Sprawdź, ile razy $t$ występuje w drodze przy stałym przyspieszeniu.'
    - label: 'Zmaleje czterokrotnie'
      correct: true
      feedback: 'Ruch poziomy wyznacza czas $t=L/v$. W pionie $y=at^2/2$, więc połowa czasu daje jedną czwartą odchylenia.'
title: 'Przykład 3 – odchylenie elektronu między okładkami kondensatora'
intro: 'Elektron ($m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$, $q = -e = -1{,}602 \cdot 10^{-19}\ \text{C}$) wpada w próżni z prędkością poziomą $v_0 = 2{,}0 \cdot 10^7\ \text{m/s}$ w obszar jednorodnego pola elektrycznego między równoległymi okładkami o długości $l = 0{,}060\ \text{m}$ (zakładamy, że odstęp okładek jest wystarczająco duży, aby elektron wyleciał spomiędzy nich bez zderzenia). Wektor natężenia pola $\vec{E}$ o wartości $E = 5{,}0 \cdot 10^3\ \text{N/C}$ jest skierowany pionowo w dół (od górnej płyty dodatniej ku dolnej ujemnej). Pomijamy efekty brzegowe pola i siłę ciężkości, a ponieważ $v_0 \approx 0{,}067\,c \ll c = 3{,}00 \cdot 10^8\ \text{m/s}$, stosujemy mechanikę nierelatywistyczną. Oblicz: a) wartość i zwrot przyspieszenia pionowego $a_y$ elektronu (porównując je z $g = 9{,}81\ \text{m/s}^2$), b) czas przelotu $t$ oraz pionowe odchylenie $y$ elektronu przy wylocie z obszaru pola, c) wartość pionowej składowej prędkości $v_y$ oraz tangens kąta odchylenia $\alpha$ wiązki względem poziomu.'
idea: 'Rozkładamy ruch elektronu na ruch jednostajny wzdłuż okładek ($x = v_0 t$) i ruch jednostajnie przyspieszony prostopadle do nich (w górę, ku płycie dodatniej, ponieważ ładunek elektronu jest ujemny!).'
parts:
  - label: 'a) Przyspieszenie pionowe elektronu i uzasadnienie pominięcia grawitacji'
    task: 'a_y = \,?'
    steps:
      - text: 'Wektor $\vec{E}$ skierowany jest w dół, a elektron ma ładunek ujemny ($q = -e$), więc siła elektrostatyczna $\vec{F}_{\text{e}} = -e\vec{E}$ i przyspieszenie $\vec{a}_y$ działają **pionowo w górę** (ku okładce dodatniej). Z II zasady dynamiki:'
        eq: '\begin{gathered} a_y = \frac{e E}{m_e} \\ [a_y] = \frac{\text{C}\cdot(\text{N/C})}{\text{kg}} = \frac{\text{N}}{\text{kg}} = \frac{\text{m}}{\text{s}^2} \end{gathered}'
        op: 'Podstawiamy $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $E = 5{,}0 \cdot 10^3\ \text{N/C}$ oraz $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$'
        why: 'Zgrupowanie wykładników daje $10^{-19 + 3 - (-31)} = 10^{15}$, co ustala rząd wielkości przyspieszenia na $10^{14}\text{–}10^{15}\ \text{m/s}^2$.'
      - eq: '\begin{gathered} a_y = \frac{1{,}602 \cdot 10^{-19} \cdot 5{,}0 \cdot 10^3}{9{,}11 \cdot 10^{-31}}\ \frac{\text{m}}{\text{s}^2} \\ = \frac{8{,}01 \cdot 10^{-16}}{9{,}11 \cdot 10^{-31}}\ \frac{\text{m}}{\text{s}^2} \approx 8{,}793 \cdot 10^{14}\ \frac{\text{m}}{\text{s}^2} \end{gathered}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących i porównujemy z $g = 9{,}81\ \text{m/s}^2$'
        why: 'Przyspieszenie elektrostatyczne jest około $9 \cdot 10^{13}$ razy większe od ziemskiego przyspieszenia grawitacyjnego – pominięcie ciężaru elektronu nie wprowadza zauważalnego błędu!'
    final: 'a_y \approx 8{,}8 \cdot 10^{14}\ \text{m/s}^2\ (\text{pionowo w górę})'
  - label: 'b) Czas przelotu i odchylenie pionowe przy wylocie'
    task: 't = \,?,\qquad y = \,?'
    steps:
      - text: 'W kierunku poziomym na elektron nie działa żadna siła ($v_x = v_0 = \text{const}$), więc czas przelotu przez płyty o długości $l$ opisuje wzór:'
        eq: 't = \frac{l}{v_0}, \qquad [t] = \frac{\text{m}}{\text{m/s}} = \text{s}'
        op: 'Podstawiamy $l = 0{,}060\ \text{m}$ oraz $v_0 = 2{,}0 \cdot 10^7\ \text{m/s}$'
        why: 'Ruch poziomy jest jednostajny przez cały czas przebywania między okładkami.'
      - eq: 't = \frac{0{,}060\ \text{m}}{2{,}0 \cdot 10^7\ \text{m/s}} = 3{,}0 \cdot 10^{-9}\ \text{s} = 3{,}0\ \text{ns}'
        op: 'Zapisujemy wzór na przesunięcie pionowe $y = \frac{1}{2} a_y t^2$ (jednostka: $\frac{\text{m}}{\text{s}^2}\cdot\text{s}^2 = \text{m}$) i podstawiamy $a_y \approx 8{,}793 \cdot 10^{14}\ \text{m/s}^2$ oraz $t = 3{,}0 \cdot 10^{-9}\ \text{s}$'
        why: 'Początkowa składowa pionowa prędkości wynosi $v_{0y} = 0$, więc przesunięcie pionowe rośnie proporcjonalnie do $t^2$.'
      - eq: '\begin{gathered} y = \frac{1}{2} a_y t^2 = \frac{1}{2} \cdot 8{,}793 \cdot 10^{14}\ \frac{\text{m}}{\text{s}^2} \cdot (3{,}0 \cdot 10^{-9}\ \text{s})^2 \\ = 0{,}5 \cdot 8{,}793 \cdot 9{,}0 \cdot 10^{-4}\ \text{m} \approx 3{,}96 \cdot 10^{-3}\ \text{m} \end{gathered}'
        op: 'Zaokrąglamy odchylenie do dwóch cyfr znaczących i wyrażamy w milimetrach'
    final: 't = 3{,}0\ \text{ns}, \qquad y \approx 4{,}0\ \text{mm}\ (\text{w górę})'
  - label: 'c) Pionowa składowa prędkości i kąt odchylenia wiązki'
    task: 'v_y = \,?,\qquad \tan\alpha = \,?'
    steps:
      - text: 'Zapisujemy wzór na pionową składową prędkości w chwili opuszczania pola oraz kontrolujemy jednostkę:'
        eq: 'v_y = a_y t, \qquad [v_y] = \frac{\text{m}}{\text{s}^2}\cdot\text{s} = \frac{\text{m}}{\text{s}}'
        op: 'Podstawiamy $a_y \approx 8{,}793 \cdot 10^{14}\ \text{m/s}^2$ oraz $t = 3{,}0 \cdot 10^{-9}\ \text{s}$'
        why: 'Zauważamy przy okazji, że $v_y \ll v_0 \ll c$, więc całkowita prędkość końcowa pozostaje nierelatywistyczna.'
      - eq: 'v_y = 8{,}793 \cdot 10^{14}\ \frac{\text{m}}{\text{s}^2} \cdot 3{,}0 \cdot 10^{-9}\ \text{s} \approx 2{,}638 \cdot 10^6\ \frac{\text{m}}{\text{s}}'
        op: 'Wyznaczamy tangens kąta $\alpha$ między wektorem prędkości końcowej $\vec{v}$ a kierunkiem poziomym ze wzoru $\tan\alpha = \frac{v_y}{v_0}$'
        why: 'Ponieważ składowa pozioma $v_x = v_0$ nie uległa zmianie, iloraz składowej pionowej i poziomej jest bezwymiarowym tangensem kąta wylotu.'
      - eq: '\tan\alpha = \frac{v_y}{v_0} = \frac{2{,}638 \cdot 10^6\ \text{m/s}}{2{,}0 \cdot 10^7\ \text{m/s}} \approx 0{,}1319'
        op: 'Zaokrąglamy wyniki do dwóch cyfr znaczących i odczytujemy przybliżoną miarę kąta $\alpha$'
    final: 'v_y \approx 2{,}6 \cdot 10^6\ \text{m/s}, \qquad \tan\alpha \approx 0{,}13\ (\alpha \approx 7{,}5^\circ)'
result: 'Zmieniając natężenie pola $E$ między płytami, możemy płynnie i niemal natychmiastowo kierować wiązką elektronów pod zadanym kątem – dokładnie tak działają płyty odchylające w oscyloskopach analogowych i drukarkach atramentowych z odchylaniem kropelek!'
```

```scene
experiment: 'Poszukaj granicy, przy której elektron jeszcze wylatuje. Który parametr zmienia czas lotu, a który przyspieszenie poprzeczne?'
model: fizyka/wiazka-elektronow
title: 'Czy elektron opuści kondensator?'
caption: 'Elektron wpada poziomo w połowie szczeliny. Płyty mają długość 4 cm, odstęp 2 cm. Dodatnie napięcie oznacza dodatnią górną płytę. Żółte strzałki wskazują zwrot pola. Czas i wychylenie liczymy do wylotu lub zderzenia z płytą.'
height: 434
start: steps
controls:
  - { id: 'napiecie', label: 'Napięcie', type: 'slider', min: -240, max: 240, step: 20, unit: 'V', value: 120 }
  - { id: 'predkosc', label: 'Prędkość wlotu', type: 'slider', min: 8, max: 24, step: 1, unit: 'Mm/s', value: 20 }
steps:
  - title: 'Pod prąd pola'
    text: 'Elektron ma ujemny ładunek. Sprawdź, czy przyspieszenie ma ten sam zwrot co pole. Odwróć napięcie.'
    state: { napiecie: 120, predkosc: 20 }
  - title: 'Dwa razy wolniej'
    text: 'Dwukrotnie dłuższy czas w polu oznacza czterokrotnie większe wychylenie, o ile elektron nie trafi wcześniej w płytę.'
    state: { napiecie: 120, predkosc: 10 }
  - title: 'Granica toru'
    text: 'Przy tym napięciu elektron trafia w płytę. Zwiększaj prędkość i odszukaj pierwszy dostępny wynik, przy którym elektron wylatuje.'
    state: { napiecie: 200, predkosc: 10 }
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie. Zwróć szczególną uwagę na znaki ładunków i pełną kontrolę jednostek przed podstawieniem danych.

```reveal
title: 'Zadanie 1 – hamowanie protonu w jednorodnym polu elektrycznym'
prompt: 'Proton ($m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$, $q = +e = +1{,}602 \cdot 10^{-19}\ \text{C}$) wpada w próżni w obszar jednorodnego pola elektrycznego o natężeniu $E = 4{,}0 \cdot 10^4\ \text{N/C}$ z prędkością początkową $v_0 = 2{,}0 \cdot 10^5\ \text{m/s}$ ($v_0 \ll c$) skierowaną dokładnie **przeciwnie** do wektora $\vec{E}$. Pomijamy siłę grawitacji. Oblicz: a) wartość opóźnienia $a$ protonu, b) czas $t$ oraz drogę $s$, jaką przebędzie proton w polu do chwili chwilowego zatrzymania się.'
hint: 'Proton jest dodatni, więc siła $\vec{F} = +e\vec{E}$ działa zgodnie z $\vec{E}$, czyli PRZECIWNIE do prędkości początkowej $\vec{v}_0$ – proton hamuje jednostajnie! Użyj wzorów $a = \frac{e E}{m_p}$, $t = \frac{v_0}{a}$ oraz $s = \frac{v_0^2}{2a}$.'
idea: 'Ruch protonu stanowi elektryczny odpowiednik rzutu pionowo w górę w polu grawitacyjnym: stałe opóźnienie $a = \frac{e E}{m_p}$ zatrzymuje proton po czasie $t = \frac{v_0}{a}$ na drodze $s = \frac{v_0^2}{2a}$.'
parts:
  - label: 'a) Wartość opóźnienia protonu'
    task: 'a = \,?'
    steps:
      - text: 'Z II zasady dynamiki zapisujemy wzór na wartość opóźnienia protonu oraz sprawdzamy jednostkę SI:'
        eq: 'a = \frac{e E}{m_p}, \qquad [a] = \frac{\text{C}\cdot(\text{N/C})}{\text{kg}} = \frac{\text{N}}{\text{kg}} = \frac{\text{m}}{\text{s}^2}'
        op: 'Podstawiamy $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $E = 4{,}0 \cdot 10^4\ \text{N/C}$ oraz $m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$'
        why: 'Prędkość $v_0 = 2{,}0 \cdot 10^5\ \text{m/s}$ jest ponad tysiąc razy mniejsza od $c$, więc opis nierelatywistyczny jest w pełni dokładny.'
      - eq: '\begin{gathered} a = \frac{1{,}602 \cdot 10^{-19} \cdot 4{,}0 \cdot 10^4}{1{,}67 \cdot 10^{-27}}\ \frac{\text{m}}{\text{s}^2} \\ = \frac{6{,}408 \cdot 10^{-15}}{1{,}67 \cdot 10^{-27}}\ \frac{\text{m}}{\text{s}^2} \approx 3{,}837 \cdot 10^{12}\ \frac{\text{m}}{\text{s}^2} \end{gathered}'
        op: 'Zaokrąglamy wartość opóźnienia do dwóch cyfr znaczących'
    final: 'a \approx 3{,}8 \cdot 10^{12}\ \text{m/s}^2'
  - label: 'b) Czas hamowania i droga do zatrzymania'
    task: 't = \,?,\qquad s = \,?'
    steps:
      - text: 'W ruchu jednostajnie opóźnionym do chwilowego zatrzymania ($v = v_0 - a t = 0$) wyznaczamy czas i drogę na literach:'
        eq: 't = \frac{v_0}{a}\quad \left([t] = \text{s}\right), \qquad s = \frac{v_0^2}{2 a}\quad \left([s] = \frac{(\text{m/s})^2}{\text{m/s}^2} = \text{m}\right)'
        op: 'Podstawiamy $v_0 = 2{,}0 \cdot 10^5\ \text{m/s}$ oraz niezaokrąglone $a \approx 3{,}837 \cdot 10^{12}\ \text{m/s}^2$ do wzoru na czas $t$'
        why: 'Zachowanie czterech cyfr w wartości pośredniej $a$ zapobiega błędowi zaokrąglenia.'
      - eq: 't = \frac{2{,}0 \cdot 10^5\ \text{m/s}}{3{,}837 \cdot 10^{12}\ \text{m/s}^2} \approx 5{,}21 \cdot 10^{-8}\ \text{s} = 52{,}1\ \text{ns}'
        op: 'Podstawiamy $v_0$ oraz $a$ do wzoru na drogę hamowania $s = \frac{v_0^2}{2 a}$'
        why: 'Tę samą drogę można sprawdzić ze średniej prędkości: $s = \frac{1}{2} v_0 t$.'
      - eq: '\begin{gathered} s = \frac{(2{,}0 \cdot 10^5\ \text{m/s})^2}{2 \cdot 3{,}837 \cdot 10^{12}\ \text{m/s}^2} \\ = \frac{4{,}0 \cdot 10^{10}}{7{,}674 \cdot 10^{12}}\ \text{m} \approx 5{,}21 \cdot 10^{-3}\ \text{m} \end{gathered}'
        op: 'Zaokrąglamy oba wyniki do dwóch cyfr znaczących'
    final: 't \approx 52\ \text{ns}, \qquad s \approx 5{,}2\ \text{mm}'
```

```reveal
title: 'Zadanie 2 – porównanie odchylenia protonu i cząstki α w tym samym polu'
prompt: 'W obszar jednorodnego pola elektrycznego między równoległymi okładkami o długości $l$ wstrzelono w próżni prostopadle do linii pola – z **taką samą prędkością początkową** $v_0$ ($v_0 \ll c$) – najpierw proton (ładunek $+e$, masa $m_p$), a następnie cząstkę $\alpha$ (jądro helu o ładunku $q_\alpha = +2e$ i masie $m_\alpha = 4\,m_p$). Obie cząstki wylatują spomiędzy okładek bez zderzenia z nimi; pomijamy siłę grawitacji oraz efekty brzegowe pola. Oblicz stosunek pionowych odchyleń przy wylocie $\frac{y_\alpha}{y_p}$ i wskaż, czy obie cząstki odchylają się w tę samą stronę.'
hint: 'Zapisz wzór na odchylenie pionowe $y = \frac{|q| E l^2}{2 m v_0^2}$ i zauważ, że wszystkie wielkości oprócz stosunku $\frac{|q|}{m}$ (tzw. ładunku właściwego) skracają się!'
idea: 'Przy jednakowej prędkości $v_0$, długości płyt $l$ i natężeniu pola $E$ odchylenie cząstki zależy wyłącznie od stosunku jej ładunku do masy $\frac{|q|}{m}$.'
parts:
  - task: 'q_\alpha = 2 q_p,\quad m_\alpha = 4 m_p,\quad \frac{y_\alpha}{y_p} = \,?'
    steps:
      - text: 'Z równań ruchu prostopadle do linii pola ($t = \frac{l}{v_0}$ oraz $y = \frac{1}{2}a_y t^2 = \frac{1}{2}\frac{|q|E}{m}t^2$) otrzymujemy ogólny wzór na odchylenie przy wylocie:'
        eq: 'y = \frac{|q| E l^2}{2 m v_0^2}'
        op: 'Dzielimy odchylenie cząstki $\alpha$ przez odchylenie protonu dla tych samych wartości $E, l, v_0$'
        why: 'Czynnik $\frac{E l^2}{2 v_0^2}$ jest wspólny dla obu cząstek i skraca się całkowicie.'
      - eq: '\frac{y_\alpha}{y_p} = \frac{\frac{q_\alpha}{m_\alpha}}{\frac{q_p}{m_p}} = \frac{q_\alpha}{q_p} \cdot \frac{m_p}{m_\alpha}'
        op: 'Podstawiamy $q_\alpha = 2 q_p$ oraz $m_\alpha = 4 m_p$'
        why: 'Oba stosunki są bezwymiarowe i dokładnie skracają $q_p$ oraz $m_p$.'
      - eq: '\frac{y_\alpha}{y_p} = \frac{2 q_p}{q_p} \cdot \frac{m_p}{4 m_p} = \frac{2}{4} = \frac{1}{2} = 0{,}5'
        op: 'Określamy kierunek odchylenia obu cząstek na podstawie znaków ich ładunków'
        why: 'Zarówno proton ($+e$), jak i cząstka $\alpha$ ($+2e$) są naładowane dodatnio, więc obie odchylają się w stronę zgodną ze zwrotem $\vec{E}$ (ku okładce ujemnej).'
    final: '\frac{y_\alpha}{y_p} = \frac{1}{2}\ (\text{obie odchylają się w tę samą stronę})'
result: 'Choć na cząstkę $\alpha$ działa $2$ razy większa siła elektryczna, to jej bezwładność (masa) jest aż $4$ razy większa – dlatego przyspiesza i odchyla się dokładnie $2$ razy słabiej niż proton!'
```

```reveal
title: 'Zadanie 3 – wyznaczenie przenikalności dielektryka i pola polaryzacji'
prompt: 'W próżni między dużymi równoległymi płytami naładowanymi stałym ładunkiem (odłączonymi od źródła; pomijamy efekty brzegowe pola) panuje jednorodne pole elektryczne o natężeniu $E_0 = 6{,}0 \cdot 10^4\ \text{N/C}$. Po całkowitym wypełnieniu przestrzeni między płytami ciekłym dielektrykiem zmierzono, że natężenie pola wewnątrz cieczy zmalało do $E = 2{,}4 \cdot 10^4\ \text{N/C}$. Oblicz: a) względną przenikalność elektryczną $\varepsilon_r$ tej cieczy, b) wartość i zwrot natężenia pola $\vec{E}_{\text{pol}}$ wytwarzanego wewnątrz cieczy przez jej spolaryzowane cząsteczki.'
hint: 'Skorzystaj z definicji $\varepsilon_r = \frac{E_0}{E}$ oraz z faktu, że pole wypadkowe wewnątrz dielektryka to różnica wartości $E = E_0 - E_{\text{pol}}$ (ponieważ $\vec{E}_{\text{pol}}$ jest przeciwnie skierowane do $\vec{E}_0$).'
idea: 'Osłabienie pola zewnętrznego wewnątrz dielektryka wynika bezpośrednio z przeciwnego pola wytworzonego przez ustawione w polu dipole.'
parts:
  - label: 'a) Względna przenikalność elektryczna cieczy'
    task: '\varepsilon_r = \,?'
    steps:
      - text: 'Zapisujemy definicję względnej przenikalności elektrycznej (przy stałym ładunku okładek) i sprawdzamy, że wynik jest bezwymiarowy:'
        eq: '\varepsilon_r = \frac{E_0}{E}, \qquad [\varepsilon_r] = \frac{\text{N/C}}{\text{N/C}} = 1'
        op: 'Podstawiamy $E_0 = 6{,}0 \cdot 10^4\ \text{N/C}$ oraz $E = 2{,}4 \cdot 10^4\ \text{N/C}$'
        why: 'Jednakowe potęgi $10^4$ oraz jednostki $\text{N/C}$ skracają się w liczniku i mianowniku.'
      - eq: '\varepsilon_r = \frac{6{,}0 \cdot 10^4\ \text{N/C}}{2{,}4 \cdot 10^4\ \text{N/C}} = \frac{6{,}0}{2{,}4} = 2{,}5'
        op: 'Sprawdzamy fizyczny sens wyniku ($\varepsilon_r > 1$)'
        why: 'Wartość $\varepsilon_r = 2{,}5$ odpowiada typowym olejom transformatorowym lub nafcie.'
    final: '\varepsilon_r = 2{,}5'
  - label: 'b) Wartość i zwrot pola polaryzacji'
    task: 'E_{\text{pol}} = \,?'
    steps:
      - text: 'Wektor pola wypadkowego wynosi $\vec{E} = \vec{E}_0 + \vec{E}_{\text{pol}}$. Ponieważ $\vec{E}_{\text{pol}}$ ma zwrot przeciwny do $\vec{E}_0$, dla wartości natężeń zachodzi $E = E_0 - E_{\text{pol}}$, skąd:'
        eq: 'E_{\text{pol}} = E_0 - E, \qquad [E_{\text{pol}}] = \frac{\text{N}}{\text{C}}'
        op: 'Podstawiamy $E_0 = 6{,}0 \cdot 10^4\ \text{N/C}$ oraz $E = 2{,}4 \cdot 10^4\ \text{N/C}$'
        why: 'Im większe $\varepsilon_r$, tym większa część pola zewnętrznego zostaje skompensowana przez dipole dielektryka.'
      - eq: 'E_{\text{pol}} = (6{,}0 - 2{,}4) \cdot 10^4\ \text{N/C} = 3{,}6 \cdot 10^4\ \text{N/C}'
        op: 'Zapisujemy odpowiedź wraz ze zwrotem wektora'
    final: 'E_{\text{pol}} = 3{,}6 \cdot 10^4\ \text{N/C}\ (\text{zwrot przeciwny do } \vec{E}_0)'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – przewodniki, dielektryki i ruch cząstek w polu elektrycznym'
questions:
  - question: 'Pustą w środku, nienaładowaną kulę metalową umieszczono w silnym, jednorodnym zewnętrznym polu elektrycznym $\vec{E}_0$. Jakie jest natężenie pola elektrycznego wewnątrz wnęki tej kuli po ustaleniu się równowagi elektrostatycznej?'
    options:
      - text: 'Równe dokładnie $\vec{E}_0$, ponieważ ściana kuli jest pusta w środku.'
        feedback: 'Swobodne elektrony w metalowych ściankach przemieszczają się i wytwarzają pole wewnętrzne kompensujące $\vec{E}_0$ również w pustej wnęce!'
      - text: 'Dwa razy mniejsze od $\vec{E}_0$.'
        feedback: 'W przewodniku w równowadze ekranowanie nie jest połowiczne, lecz całkowite – inaczej elektrony wciąż by płynęły.'
      - text: 'Równe dokładnie zeru ($\vec{E}_{\text{wew}} = \vec{0}$).'
        correct: true
      - text: 'Skierowane przeciwnie do $\vec{E}_0$ i dwukrotnie od niego silniejsze.'
        feedback: 'Wyindukowane ładunki na powierzchni kuli wytwarzają pole dokładnie równe $-\vec{E}_0$, więc suma $\vec{E}_0 + (-\vec{E}_0)$ daje zero.'
    explanation: 'Zamknięta metalowa powłoka działa jak klatka Faradaya: swobodne elektrony w ściankach rozkładają się na zewnętrznej powierzchni tak, aby pole wypadkowe wewnątrz metalu i pustej wnęki wynosiło zero.'
  - question: 'Dlaczego w pobliżu ostrego czubka naładowanego metalowego pręta łatwiej dochodzi do wyładowania elektrycznego w powietrzu (ulotu ładunku) niż przy gładkiej powierzchni o dużym promieniu krzywizny?'
    options:
      - text: 'Ponieważ na ostrzu gromadzi się największa gęstość ładunku, co wytwarza tam bardzo silne pole elektryczne zdolne zjonizować powietrze.'
        correct: true
      - text: 'Ponieważ ostra końcówka ma wyższą temperaturę niż reszta pręta.'
        feedback: 'Zjawisko jest czysto elektrostatyczne i zachodzi już w temperaturze pokojowej wskutek dużej krzywizny powierzchni.'
      - text: 'Ponieważ wewnątrz ostrza natężenie pola elektrycznego jest większe niż na zewnątrz.'
        feedback: 'Wewnątrz całego metalowego przewodnika w równowadze natężenie pola wynosi zero – silne pole powstaje na ZEWNĄTRZ, tuż przy powierzchni ostrza.'
      - text: 'Ponieważ ostrze przyciąga wyłącznie jony ujemne z powietrza, niezależnie od znaku ładunku pręta.'
        feedback: 'Ulot zachodzi zarówno z ostrza dodatniego, jak i ujemnego – w obu przypadkach decyduje przekroczenie krytycznej wartości natężenia pola w powietrzu.'
    explanation: 'W miejscach o małym promieniu krzywizny (ostrzach) gęstość powierzchniowa ładunku i natężenie pola elektrycznego przy powierzchni są największe, co ułatwia lokalną jonizację cząsteczek powietrza.'
  - question: 'Dwa ładunki punktowe oddziałują w próżni siłą $F_0 = 12\ \text{N}$. Jaką siłą będą na siebie oddziaływać w tej samej odległości, jeśli cały układ zanurzymy w dielektryku o względnej przenikalności elektrycznej $\varepsilon_r = 3$?'
    options:
      - text: '$36\ \text{N}$'
        feedback: 'Dielektryk OSŁABIA oddziaływanie elektrostatyczne, a nie wzmacnia! Dzielimy przez $\varepsilon_r$, a nie mnożymy.'
      - text: '$12\ \text{N}$'
        feedback: 'Brak wpływu ośrodka dotyczy grawitacji, ale w elektrostatyce polaryzacja dielektryka wyraźnie osłabia pole i siłę.'
      - text: '$1{,}33\ \text{N}$'
        feedback: 'Siła maleje wprost jak $\frac{1}{\varepsilon_r}$, a nie jak $\frac{1}{\varepsilon_r^2}$ – nie podnosimy $\varepsilon_r$ do kwadratu!'
      - text: '$4\ \text{N}$'
        correct: true
    explanation: 'W jednorodnym dielektryku o względnej przenikalności $\varepsilon_r$ siła Coulomba maleje $\varepsilon_r$ razy: $F = \frac{F_0}{\varepsilon_r} = \frac{12\ \text{N}}{3} = 4\ \text{N}$.'
  - question: 'W jednorodnym poziomym polu elektrycznym skierowanym w prawo (wektor $\vec{E}$ w prawo) wstrzelono elektron pionowo w górę. W którą stronę zakrzywi się tor elektronu wewnątrz tego pola?'
    options:
      - text: 'W prawo (zgodnie ze zwrotem $\vec{E}$).'
        feedback: 'W prawo zakrzywiłby się tor ładunku DODATNIEGO (np. protonu). Elektron ma ładunek ujemny!'
      - text: 'W lewo (przeciwnie do zwrotu $\vec{E}$).'
        correct: true
      - text: 'Elektron poleci prosto w górę bez żadnego odchylenia.'
        feedback: 'Na ładunek w polu elektrycznym zawsze działa siła $\vec{F} = q\vec{E}$, niezależnie od tego, w którą stronę porusza się cząstka.'
      - text: 'Elektron zacznie poruszać się po pełnym okręgu.'
        feedback: 'Stała co do kierunku i wartości siła elektrostatyczna nadaje cząstce tor paraboliczny (jak w rzucie poziomym), a nie kołowy (który powstaje w polu magnetycznym).'
    explanation: 'Siła elektrostatyczna na elektron wynosi $\vec{F} = -e\vec{E}$, więc działa poziomo w lewo (przeciwnie do $\vec{E}$), zakrzywiając parabolicznie tor elektronu w lewą stronę.'
  - question: 'Elektron wpada prostopadle do linii jednorodnego pola między okładkami kondensatora i odchyla się o $y_1 = 4\ \text{mm}$. Jakie będzie odchylenie $y_2$, jeśli podwoimy prędkość początkową elektronu ($v_0'' = 2 v_0$) przy niezmienionym polu $E$ i długości płyt $l$?'
    options:
      - text: '$y_2 = 8\ \text{mm}$'
        feedback: 'Szybszy elektron spędza między płytami MNIEJ czasu, więc odchyli się mniej, a nie więcej!'
      - text: '$y_2 = 2\ \text{mm}$'
        feedback: 'Czas przelotu $t = \frac{l}{v_0}$ maleje $2$ razy, ale we wzorze $y = \frac{1}{2}a_y t^2$ czas występuje w KWADRACIE!'
      - text: '$y_2 = 1\ \text{mm}$'
        correct: true
      - text: '$y_2 = 4\ \text{mm}$'
        feedback: 'Odchylenie zależy silnie od czasu przebywania w polu, a więc od prędkości początkowej $v_0$.'
    explanation: 'Ze wzoru $y = \frac{e E l^2}{2 m_e v_0^2}$ odchylenie jest odwrotnie proporcjonalne do kwadratu prędkości początkowej ($y \propto \frac{1}{v_0^2}$). Dwukrotny wzrost $v_0$ zmniejsza odchylenie $2^2 = 4$ razy: $y_2 = \frac{4\ \text{mm}}{4} = 1\ \text{mm}$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Przewodnik w równowadze elektrostatycznej:** wewnątrz przewodnika (i w pustej wnęce zamkniętej obudowy – klatki Faradaya) $\vec{E}_{\text{wew}} = \vec{0}$, cały nadmiarowy ładunek leży na zewnętrznej powierzchni, a linie pola wychodzą z powierzchni lub do niej wchodzą prostopadle.
  - **Ostrza i piorunochron:** na silnie zakrzywionych końcówkach gromadzi się największa gęstość ładunku, co wytwarza bardzo silne pole $E$, wywołuje lokalną jonizację powietrza (ulot) i umożliwia przechwytywanie wyładowań przez piorunochron.
  - **Polaryzacja dielektryków:** dipole stałe lub indukowane ustawiają się w polu zewnętrznym $\vec{E}_0$, wytwarzając przeciwne pole $\vec{E}_{\text{pol}}$ i osłabiając pole wypadkowe oraz siłę Coulomba dokładnie $\varepsilon_r$ razy: $E = \frac{E_0}{\varepsilon_r}$, $F = \frac{F_0}{\varepsilon_r}$.
  - **Doświadczenie z olejem rycynowym i klatką Faradaya:** spolaryzowane ziarna w cieczy izolującej układają się w łańcuszki wzdłuż linii pola elektrycznego, a metalowa siatka wokół elektroskopu całkowicie ekranuje jego wnętrze.
  - **Ruch cząstki w jednorodnym polu $\vec{E}$:** stała siła $\vec{F} = q\vec{E}$ daje stałe przyspieszenie $a = \frac{|q|E}{m}$ (dla elektronu przeciwnie do $\vec{E}$). Wzdłuż linii pola ruch jest jednostajnie zmienny, a po wstrzeleniu prostopadle do linii pola cząstka porusza się po paraboli (analogia do rzutu poziomego): $t = \frac{l}{v_0}$, $y = \frac{|q| E l^2}{2 m v_0^2}$, $\tan\alpha = \frac{|q| E l}{m v_0^2}$.
```
