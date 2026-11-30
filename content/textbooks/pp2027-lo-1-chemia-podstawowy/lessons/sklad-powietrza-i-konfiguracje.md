---
title: "Skład powietrza i powłoki elektronowe jego pierwiastków"
requirements: ["I.1", "I.2", "I.3", "I.4"]
minutes: 45
status: szkic
goals:
  - 'wymienisz główne i śladowe składniki powietrza oraz jego zanieczyszczenia, a także wskażesz ich pochodzenie naturalne i antropogeniczne,'
  - 'zapiszesz powłokową konfigurację elektronową atomów H, He, C, N, O, Ne, S i Ar na podstawie ich położenia w układzie okresowym,'
  - 'odczytasz liczbę elektronów walencyjnych pierwiastków grup 1, 2 oraz 13–17 wprost z numeru grupy.'
keywords: [powietrze, składniki śladowe, zanieczyszczenia powietrza, powłoka elektronowa, konfiguracja elektronowa, elektrony walencyjne, układ okresowy]
---

## Ile waży „nic”, którym oddychasz?

Rozejrzyj się po sali lekcyjnej. Przestrzeń między ławkami wydaje się pusta, ale w rzeczywistości poruszasz się po dnie gigantycznego oceanu gazu. Jeden metr sześcienny powietrza przy powierzchni Ziemi waży około $1{,}2\ \text{kg}$. Oznacza to, że w typowej klasie szkolnej unosi się ponad $200\ \text{kg}$ niewidzialnych cząsteczek!

Zauważ też ciekawą zagadkę z codziennego życia: kiedy otwierasz szczelną paczkę chrupek albo orzeszków, producent wypełnia ją nie zwykłym powietrzem, lecz czystym **azotem** ($\text{N}_2$). Azot stanowi niemal cztery piąte powietrza wokół nas, a mimo to nie podtrzymuje ognia i chroni jedzenie przed zepsuciem. Tymczasem **tlen** ($\text{O}_2$), którego jest prawie cztery razy mniej, podtrzymuje każde spalanie i pozwala oddychać wszystkim zwierzętom.

Dlaczego dwa bezbarwne gazy z tej samej mieszaniny zachowują się tak skrajnie różnie? Aby odpowiedzieć na to pytanie, połączymy w tej lekcji dwa spojrzenia: **makroskopowe** (czym właściwie jest powietrze i skąd biorą się jego składniki) oraz **submikroskopowe** (jak zbudowane są powłoki elektronowe atomów, które to powietrze tworzą).

## Skład powietrza: mieszanina głównych graczy i śladowych gości

Powietrze nie jest pojedynczym związkiem chemicznym – nie ma jednego wzoru sumarycznego. Jest **mieszaniną jednorodną** wielu gazów, które mieszają się ze sobą całkowicie i nie widać między nimi granic.

```scene
model: chemia/powloki-elektronowe
title: 'Suche powietrze w drobinach'
caption: 'Model: każda drobina na rysunku to jedna cząsteczka albo jeden atom (argon). Udziały objętościowe gazów odpowiadają udziałom liczby drobin. Rozmiary i odstępy są umowne.'
height: 470
params: { widok: powietrze }
controls:
  - id: probka
    label: Wielkość próbki
    type: choice
    value: 100
    options: [{ value: 100, label: 100 drobin }, { value: 10000, label: 10 000 drobin }]
steps:
  - title: 'Sto drobin powietrza'
    text: 'Wyobraź sobie, że z suchego powietrza wybierasz losowo **100 drobin**. Wymieszane są całkowicie – to mieszanina jednorodna. Pod spodem słupki pokazują, ile drobin którego gazu jest w próbce.'
    state: { probka: 100 }
  - title: 'Azot: prawie cztery piąte'
    text: 'Aż **78 na 100** drobin to dwuatomowe cząsteczki azotu $\text{N}_2$ (niebieskie pary).'
    state: { probka: 100 }
    focus: azot
  - title: 'Tlen: mniej więcej co piąta drobina'
    text: '**21 na 100** drobin to cząsteczki tlenu $\text{O}_2$ (czerwone pary) – prawie cztery razy mniej niż azotu.'
    state: { probka: 100 }
    focus: tlen
  - title: 'Argon i… brak dwutlenku węgla'
    text: 'Została jedna drobina: pojedynczy atom **argonu**. A $\text{CO}_2$? Jego udział to ok. $0{,}04\%$, więc w próbce 100 drobin najczęściej nie ma ani jednej cząsteczki.'
    state: { probka: 100 }
  - title: 'Dziesięć tysięcy drobin'
    text: 'Dopiero w próbce **10 000** drobin pojawiają się cząsteczki $\text{CO}_2$: zaledwie **4** (zaznaczone kółkami). Argonu jest 93 – ponad dwadzieścia razy więcej niż dwutlenku węgla.'
    state: { probka: 10000 }
  - title: 'Twoja kolej'
    text: 'Przełączaj wielkość próbki i odszukaj cztery cząsteczki $\text{CO}_2$. Tak mała domieszka wystarcza, żeby wpływać na klimat – o właściwościach gazu decyduje budowa jego cząsteczek, nie sama ilość.'
    state: { probka: 10000 }
parts:
  - id: probka
    name: Próbka powietrza
    text: 'Losowo wybrane drobiny suchego powietrza (bez pary wodnej, której ilość zmienia się z pogodą).'
  - id: azot
    name: 'Azot'
    text: 'Cząsteczki dwuatomowe $\text{N}_2$, ok. $78\%$ objętości suchego powietrza.'
  - id: tlen
    name: 'Tlen'
    text: 'Cząsteczki dwuatomowe $\text{O}_2$, ok. $21\%$. Podtrzymuje spalanie i oddychanie.'
  - id: argon
    name: Argon
    text: 'Gaz szlachetny, występuje jako pojedyncze atomy. Ok. $0{,}93\%$ – trzeci pod względem ilości składnik suchego powietrza.'
  - id: dwutlenek-wegla
    name: Dwutlenek węgla
    text: 'Ok. $0{,}04\%$, czyli 4 cząsteczki na 10 000 drobin. Składnik zmienny – jego ilość rośnie przez spalanie paliw kopalnych.'
  - id: udzialy
    name: Udziały objętościowe
    text: 'Te same liczby co w tabeli: procent objętości i liczba drobin w wybranej próbce.'
```

```callout
kind: definicja
title: Składniki stałe i zmienne powietrza
text: 'Udział najważniejszych gazów (azotu, tlenu i argonu) w czystym, suchym powietrzu przy powierzchni Ziemi jest praktycznie jednakowy na całej planecie – to **składniki stałe**. Natomiast zawartość pary wodnej ($\text{H}_2\text{O}_{(\text{g})}$), dwutlenku węgla oraz zanieczyszczeń zmienia się w zależności od pogody, pory roku i działalności człowieka – to **składniki zmienne**.'
```

Ponieważ ilość pary wodnej w powietrzu może wynosić od niespełna $0{,}1\%$ (na mroźnej Antarktydzie lub suchej pustyni) aż do około $4\%$ objętościowych (w parnym lesie równikowym), standardowy skład atmosfery podaje się zazwyczaj dla **powietrza suchego** w procentach objętościowych:

| Kategoria | Składnik | Przybliżony udział (powietrze suche) | Najważniejsze źródła naturalne | Najważniejsze źródła antropogeniczne (człowiek) |
| :--- | :--- | :--- | :--- | :--- |
| Główny | Azot ($\text{N}_2$) | ok. $78\%$ | aktywność wulkaniczna, obieg azotu (bakterie denitryfikacyjne) | śladowy wpływ (przemysł wykorzystuje $\text{N}_2$ z powietrza do produkcji nawozów) |
| Główny | Tlen ($\text{O}_2$) | ok. $21\%$ | fotosynteza roślin, glonów i sinic | brak istotnych źródeł (człowiek głównie zużywa $\text{O}_2$ w procesach spalania) |
| Główny | Argon ($\text{Ar}$) | ok. $0{,}93\%$ | rozpad promieniotwórczy izotopu potasu-40 w skałach skorupy ziemskiej | brak (pozyskuje się go z ciekłego powietrza) |
| Główny (zmienny) | Dwutlenek węgla ($\text{CO}_2$) | ok. $0{,}04\%$ | oddychanie organizmów, rozkład materii, wulkany, pożary lasów | spalanie paliw kopalnych (węgla, ropy, gazu), produkcja cementu, wylesianie |
| Zmienny | Para wodna ($\text{H}_2\text{O}_{(\text{g})}$) | zmienny (0,1–4%) | parowanie z oceanów, rzek i gleb, transpiracja roślin | chłodnie kominowe elektrowni, spalanie paliw (lokalny wpływ) |
| Śladowe | Gazy szlachetne ($\text{He, Ne, Kr, Xe}$) | łącznie ok. $0{,}0025\%$ | gazy pierwotne atmosfery; hel dodatkowo z rozpadów promieniotwórczych w skałach | niewielkie straty podczas zastosowań technicznych (balony, lasery, chłodnictwo) |
| Śladowy / cieplarniany | Metan ($\text{CH}_4$) | ok. $0{,}0002\%$ | mokradła, torfowiska, fermentacja beztlenowa, wieczna zmarzlina | hodowla bydła, uprawa ryżu, wysypiska odpadów, wydobycie węgla i gazu |
| Śladowy | Wodór ($\text{H}_2$) | ok. $0{,}00005\%$ | reakcje fotochemiczne w atmosferze, mikroorganizmy, wulkany | niepełne spalanie paliw, wycieki z przemysłu chemicznego |
| Śladowy / zanieczyszczenie | Ozon ($\text{O}_3$) | śladowy (zmienny) | stratosfera: działanie promieniowania UV na tlen; wyładowania atmosferyczne | przy ziemi (troposfera): reakcje fotochemiczne spalin ($\text{NO}_x$ i węglowodorów) w silnym słońcu |
| Zanieczyszczenie | Dwutlenek siarki ($\text{SO}_2$) | śladowy (zależny od miejsca) | erupcje wulkaniczne, utlenianie gazów z terenów bagiennych | spalanie zasiarczonego węgla i olejów opałowych, hutnictwo metali |
| Zanieczyszczenie | Tlenki azotu ($\text{NO}_x$: głównie $\text{NO}$ i $\text{NO}_2$) | śladowy (zależny od miejsca) | wyładowania atmosferyczne (pioruny), procesy mikrobiologiczne w glebie | silniki spalinowe (szczególnie wysokoprężne), elektrociepłownie, przemysł |

```callout
kind: ciekawostka
title: Ten sam ozon, ale dwie zupełnie różne role
text: 'Ozon ($\text{O}_3$) jest świetnym przykładem tego, że w chemii środowiska liczy się nie tylko „co”, ale też „gdzie”. Wysoko w **stratosferze** (15–35 km nad ziemią) tworzy warstwę ozonową, która pochłania szkodliwe promieniowanie ultrafioletowe Słońca. Ten sam gaz przy samej ziemi (w **troposferze**) powstaje ze spalin w upalne, słoneczne dni jako składnik smogu fotochemicznego i silnie drażni drogi oddechowe.'
```

Zwróć uwagę na pierwiastki, które tworzą niemal wszystkie wymienione wyżej gazy: wodór ($\text{H}$), hel ($\text{He}$), węgiel ($\text{C}$), azot ($\text{N}$), tlen ($\text{O}$), neon ($\text{Ne}$), siarka ($\text{S}$) i argon ($\text{Ar}$). Czas zajrzeć do wnętrza ich atomów!

## Powłoki elektronowe: piętra wokół jądra atomowego

Z pierwszego rozdziału pamiętasz, że atom składa się z maleńkiego, dodatnio naładowanego **jądra atomowego** (protony i neutrony) oraz otaczających je ujemnych **elektronów**. Liczba protonów w jądrze – czyli **liczba atomowa $Z$**, którą odczytujesz z układu okresowego – jest w elektrycznie obojętnym atomie dokładnie równa liczbie elektronów.

Elektrony nie krążą jednak chaotycznie w jednej chmurze o dowolnej energii. Układają się na ściśle określonych poziomach energetycznych, które w szkolnym modelu nazywamy **powłokami elektronowymi**. Najłatwiej wyobrazić je sobie jako kolejne rzędy miejsc na stadionie otaczającym boisko (jądro):

- Im bliżej jądra leży powłoka, tym niższą energię mają jej elektrony i tym mniej miejsc pomieści.
- Powłoki oznaczamy kolejnymi numerami $n = 1, 2, 3, 4, \dots$ oraz wielkimi literami alfabetu: **$\text{K}, \text{L}, \text{M}, \text{N}, \dots$**
- Maksymalną liczbę elektronów na powłoce o numerze $n$ opisuje prosty wzór $2n^2$:
  - powłoka **$\text{K}$** ($n = 1$): maksymalnie $2 \cdot 1^2 = 2$ elektrony,
  - powłoka **$\text{L}$** ($n = 2$): maksymalnie $2 \cdot 2^2 = 8$ elektronów,
  - powłoka **$\text{M}$** ($n = 3$): maksymalnie $2 \cdot 3^2 = 18$ elektronów (uwaga: dla pierwszych 18 pierwiastków, kończących się na argonie, na powłoce $\text{M}$ umieszcza się najpierw maksymalnie $8$ elektronów).

```callout
kind: definicja
title: Powłoka elektronowa i powłoka walencyjna
text: '**Powłoka elektronowa** to zbiór elektronów o zbliżonej energii, znajdujących się w podobnej średniej odległości od jądra atomowego. Najbardziej zewnętrzna (ostatnia zajęta) powłoka atomu nazywa się **powłoką walencyjną**, a znajdujące się na niej elektrony to **elektrony walencyjne**.'
```

```scene
model: chemia/powloki-elektronowe
title: 'Powłoki elektronowe pierwiastków powietrza'
caption: 'Model powłokowy: okręgi to powłoki K, L, M, niebieskie kulki to elektrony, liczba w jądrze to jego ładunek. Rozmiary są umowne. Kliknij kolorowe pole układu okresowego, żeby zmienić pierwiastek.'
height: 470
params: { widok: atom }
controls:
  - id: pierwiastek
    label: Pierwiastek
    type: choice
    value: H
    options: [{ value: H, label: H }, { value: He, label: He }, { value: C, label: C }, { value: N, label: N }, { value: O, label: O }, { value: Ne, label: Ne }, { value: S, label: S }, { value: Ar, label: Ar }]
  - { id: walencyjne, label: Elektrony walencyjne, type: toggle, value: false }
steps:
  - title: 'Wodór: jeden elektron'
    text: 'Najprostszy atom: jądro o ładunku $1+$ i **jeden elektron** na powłoce K. Zapis: $\text{K}^1$. Wodór leży w 1. okresie – ma jedną powłokę.'
    state: { pierwiastek: H, walencyjne: false }
  - title: 'Hel: powłoka K jest pełna'
    text: 'Powłoka K mieści najwyżej $2$ elektrony. Hel ($Z = 2$) ma ją zapełnioną: $\text{K}^2$.'
    state: { pierwiastek: He, walencyjne: false }
  - title: 'Azot: zaczyna się powłoka L'
    text: 'Azot ma $7$ elektronów. Dwa zajmują powłokę K, pozostałe $5$ musi przejść na drugą powłokę: $\text{K}^2\text{L}^5$. Dwie powłoki – 2. okres.'
    state: { pierwiastek: N, walencyjne: false }
  - title: 'Neon: osiem elektronów na L'
    text: 'Powłoka L mieści $8$ elektronów. U neonu ($Z = 10$) jest pełna: $\text{K}^2\text{L}^8$. Następny elektron musiałby trafić już na powłokę M.'
    state: { pierwiastek: Ne, walencyjne: false }
  - title: 'Siarka: trzy powłoki'
    text: 'Siarka ma $16$ elektronów: $2$ na K, $8$ na L, a pozostałe $6$ na M. Zapis $\text{K}^2\text{L}^8\text{M}^6$, kontrola: $2 + 8 + 6 = 16$. Trzy powłoki – 3. okres.'
    state: { pierwiastek: S, walencyjne: false }
  - title: 'Elektrony walencyjne'
    text: 'Zewnętrzna powłoka to **powłoka walencyjna**. U siarki jest na niej $6$ elektronów – tyle, ile wynosi numer grupy pomniejszony o $10$: $16 - 10 = 6$.'
    state: { pierwiastek: S, walencyjne: true }
  - title: 'Ta sama grupa, tyle samo elektronów walencyjnych'
    text: 'Tlen leży nad siarką, w tej samej 16. grupie. Ma o jedną powłokę mniej, ale na zewnętrznej też **6 elektronów**. Dlatego oba pierwiastki zachowują się chemicznie podobnie.'
    state: { pierwiastek: O, walencyjne: true }
  - title: 'Twoja kolej'
    text: 'Wybieraj pierwiastki w układzie okresowym. Zanim klikniesz, przewidź z numeru okresu liczbę powłok, a z numeru grupy liczbę elektronów walencyjnych. Sprawdź, co się dzieje z helem.'
    state: { pierwiastek: Ar, walencyjne: true }
parts:
  - id: jadro
    name: Jądro atomowe
    text: 'Zawiera protony i neutrony. Liczba ze znakiem plus to ładunek jądra, równy liczbie atomowej $Z$ – i liczbie elektronów w obojętnym atomie.'
  - id: powloka-k
    name: Powłoka K
    text: 'Pierwsza powłoka ($n = 1$), najbliżej jądra. Mieści najwyżej $2$ elektrony.'
  - id: powloka-l
    name: Powłoka L
    text: 'Druga powłoka ($n = 2$). Mieści najwyżej $8$ elektronów.'
  - id: powloka-m
    name: Powłoka M
    text: 'Trzecia powłoka ($n = 3$). U pierwiastków do argonu trafia na nią najwyżej $8$ elektronów.'
  - id: konfiguracja
    name: Konfiguracja powłokowa
    text: 'Zapis rozmieszczenia elektronów: litera powłoki i liczba elektronów. Suma liczb musi być równa $Z$.'
  - id: walencyjne
    name: Elektrony walencyjne
    text: 'Elektrony zewnętrznej powłoki. To one biorą udział w tworzeniu wiązań chemicznych.'
  - id: uklad-okresowy
    name: Wycinek układu okresowego
    text: 'Okresy 1–3 i grupy główne. Numer okresu to liczba powłok, numer grupy wskazuje liczbę elektronów walencyjnych. Kolorowe pola to osiem pierwiastków z tej lekcji.'
```

Jak szybko zapisać **powłokową konfigurację elektronową** dowolnego z ośmiu pierwiastków powietrza, mając przed sobą jedynie układ okresowy? Przejdź przez cztery proste kroki na przykładzie atomu siarki ($\text{S}$).

```derivation
title: 'Przykład – Konfiguracja powłokowa z układu okresowego na przykładzie siarki (S)'
intro: 'Wyznaczamy powłokową konfigurację elektronową atomu siarki ($\text{S}$), korzystając wyłącznie z jego położenia w układzie okresowym.'
steps:
  - label: 'Krok 1 – Liczba atomowa i numer okresu'
    text: 'Odczytujemy z układu okresowego liczbę atomową siarki oraz jej okres ($3$. okres oznacza dokładnie $3$ zajęte powłoki elektronowe: $\text{K}$, $\text{L}$ i $\text{M}$).'
    eq: 'Z = 16'
    note: 'Obojętny atom siarki posiada dokładnie $16$ elektronów do rozmieszczenia.'
    op: 'Zapełniamy pierwszą powłokę $\text{K}$ ($n = 1$)'
    why: 'Zawsze zaczynamy od powłoki położonej najbliżej jądra. Jej maksymalna pojemność wynosi $2 \cdot 1^2 = 2$ elektrony.'
  - label: 'Krok 2 – Zapełnienie powłoki K'
    eq: '16 - 2 = 14'
    note: 'Na powłoce $\text{K}$ umieszczamy $2$ elektrony ($\text{K}^2$); do rozmieszczenia pozostaje $14$ elektronów.'
    op: 'Zapełniamy drugą powłokę $\text{L}$ ($n = 2$)'
    why: 'Druga powłoka mieści maksymalnie $2 \cdot 2^2 = 8$ elektronów. Ponieważ pozostało $14$ elektronów, powłoka $\text{L}$ zapełnia się całkowicie.'
  - label: 'Krok 3 – Zapełnienie powłok L i M'
    eq: '14 - 8 = 6'
    note: 'Na powłoce $\text{L}$ umieszczamy $8$ elektronów ($\text{L}^8$), a pozostałe $6$ elektronów trafia na ostatnią powłokę $\text{M}$ ($\text{M}^6$).'
    op: 'Zapisujemy pełną konfigurację powłokową i wykonujemy kontrolę'
    why: 'Suma wykładników musi równać się liczbie atomowej $Z = 16$, a liczba elektronów walencyjnych powinna zgadzać się z numerem grupy $16$ ($16 - 10 = 6$).'
  - label: 'Krok 4 – Zapis konfiguracji i sprawdzenie sumy'
    eq: '\text{S}:\ \text{K}^2\text{L}^8\text{M}^6'
    note: 'Kontrola sumy elektronów: $2 + 8 + 6 = 16$, zgodnie z $Z = 16$.'
result: 'Atom siarki ma konfigurację $\text{K}^2\text{L}^8\text{M}^6$ – trzy powłoki ($3$. okres) i $6$ elektronów walencyjnych ($16$. grupa).'
```

Poniżej znajduje się kompletne zestawienie konfiguracji powłokowych **wszystkich ośmiu pierwiastków wchodzących w skład powietrza**. Przyjrzyj się, jak idealnie numer okresu zgadza się z liczbą liter ($\text{K}, \text{L}, \text{M}$):

| Pierwiastek | Liczba atomowa $Z$ | Okres | Grupa | Konfiguracja powłokowa | Liczba elektronów walencyjnych |
| :--- | :---: | :---: | :---: | :--- | :---: |
| Wodór ($\text{H}$) | $1$ | $1$ | $1$ | $\text{K}^1$ | $1$ |
| Hel ($\text{He}$) | $2$ | $1$ | $18$ | $\text{K}^2$ | $2$ (pełna powłoka $\text{K}$) |
| Węgiel ($\text{C}$) | $6$ | $2$ | $14$ | $\text{K}^2\text{L}^4$ | $4$ |
| Azot ($\text{N}$) | $7$ | $2$ | $15$ | $\text{K}^2\text{L}^5$ | $5$ |
| Tlen ($\text{O}$) | $8$ | $2$ | $16$ | $\text{K}^2\text{L}^6$ | $6$ |
| Neon ($\text{Ne}$) | $10$ | $2$ | $18$ | $\text{K}^2\text{L}^8$ | $8$ (oktet) |
| Siarka ($\text{S}$) | $16$ | $3$ | $16$ | $\text{K}^2\text{L}^8\text{M}^6$ | $6$ |
| Argon ($\text{Ar}$) | $18$ | $3$ | $18$ | $\text{K}^2\text{L}^8\text{M}^8$ | $8$ (oktet) |

## Elektrony walencyjne: dlaczego układ okresowy działa jak mapa?

Wyobraź sobie dwie osoby w grubych zimowych kurtkach, które zderzają się na szkolnym korytarzu. Nie stykają się warstwami podkoszulków pod spodem – stykają się wyłącznie zewnętrznymi warstwami swoich kurtek. Dokładnie tak samo zachowują się atomy w reakcjach chemicznych!

Wewnętrzne powłoki elektronowe są schowane głęboko przy jądrze i mocno przez nie trzymane. W kontakcie z innymi atomami biorą udział niemal wyłącznie **elektrony walencyjne** z ostatniej powłoki. To one decydują o tym, czy atom chętnie tworzy wiązania, ile wiązań potrafi utworzyć i jakie właściwości chemiczne ma pierwiastek.

Zauważ w tabeli powyżej coś niesamowitego: tlen ($\text{O}: \text{K}^2\text{L}^6$) i siarka ($\text{S}: \text{K}^2\text{L}^8\text{M}^6$) leżą w tej samej **16. grupie** i oba mają po **$6$ elektronów walencyjnych**. Nic dziwnego, że oba pierwiastki wykazują podobne zachowanie chemiczne i oba potrafią tworzyć cząsteczki z wodorem o zbliżonym wzorze ($\text{H}_2\text{O}$ oraz $\text{H}_2\text{S}$).

```callout
kind: zapamietaj
title: 'Szybka zasada: liczba elektronów walencyjnych z numeru grupy'
text: |
  Nie musisz za każdym razem rozpisywać wszystkich powłok, żeby poznać liczbę elektronów walencyjnych pierwiastków głównych grup układu okresowego:
  - **grupy 1 i 2:** liczba elektronów walencyjnych = **numer grupy** (grupa 1 ma $1$, grupa 2 ma $2$),
  - **grupy 13–17:** liczba elektronów walencyjnych = **numer grupy minus 10** (czyli cyfra jedności numeru grupy: grupa 13 ma $3$, grupa 14 ma $4$, grupa 15 ma $5$, grupa 16 ma $6$, grupa 17 ma $7$),
  - **grupa 18 (gazy szlachetne):** wszystkie mają $8$ elektronów walencyjnych, **z wyjątkiem helu ($\text{He}$)**, który ma tylko $2$ elektrony na powłoce $\text{K}$.
```

```callout
kind: uwaga
title: Najczęstsza pułapka z helem
text: 'Hel ($\text{He}$) stoi w 18. grupie obok neonu i argonu, ale jego liczba atomowa to zaledwie $Z = 2$. Nie może więc mieć $8$ elektronów walencyjnych! Umieszcza się go w grupie 18, ponieważ – podobnie jak neon i argon – ma **całkowicie zapełnioną** ostatnią powłokę elektronową ($\text{K}^2$) i z tego powodu jest skrajnie mało reaktywny.'
```

## Poćwicz odczytywanie konfiguracji i składu powietrza

```match
title: Dopasuj pierwiastek do jego konfiguracji lub roli w powietrzu
pairs:
  - { left: 'Azot ($\text{N}$, $Z = 7$)', right: 'konfiguracja $\text{K}^2\text{L}^5$, główny składnik powietrza ($78\%$)' }
  - { left: 'Tlen ($\text{O}$, $Z = 8$)', right: 'konfiguracja $\text{K}^2\text{L}^6$, $6$ elektronów walencyjnych' }
  - { left: 'Argon ($\text{Ar}$, $Z = 18$)', right: 'konfiguracja $\text{K}^2\text{L}^8\text{M}^8$, najliczniejszy gaz szlachetny w atmosferze' }
  - { left: 'Węgiel ($\text{C}$, $Z = 6$)', right: 'konfiguracja $\text{K}^2\text{L}^4$, składnik $\text{CO}_2$ i $\text{CH}_4$' }
  - { left: 'Siarka ($\text{S}$, $Z = 16$)', right: 'konfiguracja $\text{K}^2\text{L}^8\text{M}^6$, składnik zanieczyszczenia $\text{SO}_2$' }
  - { left: 'Hel ($\text{He}$, $Z = 2$)', right: 'konfiguracja $\text{K}^2$, składnik śladowy z pełną powłoką $\text{K}$' }
```

```reveal
title: 'Ćwiczenie 1: Rozpoznaj pierwiastek bez zaglądania do nazwy'
prompt: 'Pewien pierwiastek leży w 3. okresie i 17. grupie układu okresowego. Podaj liczbę jego powłok elektronowych, liczbę elektronów walencyjnych, zapisz jego konfigurację powłokową i sprawdź w układzie okresowym, jaki to pierwiastek.'
hint: 'Numer okresu to liczba powłok ($\text{K, L, M}$), a dla grupy 17 odejmujesz $10$ od numeru grupy, aby uzyskać liczbę elektronów na ostatniej powłoce.'
steps:
  - label: 'Krok 1 – Liczba powłok elektronowych'
    text: 'Pierwiastek leży w **3. okresie**, więc ma dokładnie **$3$ zajęte powłoki elektronowe**: $\text{K}$, $\text{L}$ oraz $\text{M}$.'
    op: 'Wyznaczamy liczbę elektronów walencyjnych z numeru grupy'
    why: 'Dla pierwiastków głównych z grup 13–17 liczbę elektronów na ostatniej powłoce obliczamy, odejmując $10$ od numeru grupy.'
  - label: 'Krok 2 – Elektrony walencyjne (grupa 17)'
    eq: '17 - 10 = 7'
    note: 'Na zewnętrznej powłoce $\text{M}$ znajduje się $7$ elektronów walencyjnych.'
    op: 'Zapisujemy pełną konfigurację powłokową'
    why: 'Skoro elektrony trafiają już na trzecią powłokę $\text{M}$, dwie wewnętrzne powłoki muszą być całkowicie zapełnione: $\text{K}^2$ ($2$ elektrony) oraz $\text{L}^8$ ($8$ elektronów).'
  - label: 'Krok 3 – Konfiguracja powłokowa'
    eq: '\text{K}^2\text{L}^8\text{M}^7'
    op: 'Sumujemy wszystkie elektrony, aby wyznaczyć liczbę atomową $Z$'
    why: 'W elektrycznie obojętnym atomie suma wszystkich elektronów jest równa liczbie protonów w jądrze ($Z$), która jednoznacznie wskazuje pierwiastek w układzie okresowym.'
  - label: 'Krok 4 – Liczba atomowa i identyfikacja'
    eq: 'Z = 2 + 8 + 7 = 17'
result: 'Pierwiastek ma $3$ powłoki, $7$ elektronów walencyjnych, konfigurację $\text{K}^2\text{L}^8\text{M}^7$ oraz $Z = 17$ – jest to **chlor ($\text{Cl}$)**.'
```

```reveal
title: 'Ćwiczenie 2: Odczyt ekspresowy dla grup 1, 2 i 13–17'
prompt: 'Podaj liczbę elektronów walencyjnych dla atomów: magnezu ($\text{Mg}$, grupa 2), glinu ($\text{Al}$, grupa 13), fosforu ($\text{P}$, grupa 15) oraz fluoru ($\text{F}$, grupa 17). Który z tych pierwiastków ma tyle samo elektronów walencyjnych co azot?'
hint: 'Dla grup 1 i 2 liczba elektronów walencyjnych równa się numerowi grupy; dla grup 13–17 to numer grupy pomniejszony o 10.'
steps:
  - label: 'Krok 1 – Magnez (Mg, grupa 2)'
    text: 'Dla grup 1 i 2 liczba elektronów walencyjnych równa się wprost numerowi grupy – atom magnezu ma więc **$2$ elektrony walencyjne**.'
    op: 'Stosujemy regułę odejmowania $10$ dla pierwiastków z grup 13–17'
    why: 'W grupach 13–17 cyfra jedności numeru grupy (numer grupy minus $10$) wskazuje liczbę elektronów na powłoce walencyjnej.'
  - label: 'Krok 2 – Glin (Al, grupa 13)'
    eq: '13 - 10 = 3'
    note: 'Atom glinu ($\text{Al}$) ma $3$ elektrony walencyjne.'
    op: 'Obliczamy dla fosforu (grupa 15)'
    why: 'Postępujemy identycznie, odejmując $10$ od numeru grupy.'
  - label: 'Krok 3 – Fosfor (P, grupa 15)'
    eq: '15 - 10 = 5'
    note: 'Atom fosforu ($\text{P}$) ma $5$ elektronów walencyjnych.'
    op: 'Obliczamy dla fluoru (grupa 17)'
    why: 'Fluor należy do 17. grupy, więc również odejmujemy $10$.'
  - label: 'Krok 4 – Fluor (F, grupa 17)'
    eq: '17 - 10 = 7'
    note: 'Atom fluoru ($\text{F}$) ma $7$ elektronów walencyjnych.'
    op: 'Porównujemy wynik z atomem azotu ($\text{N}$, grupa 15)'
    why: 'Pierwiastki z tej samej grupy głównej mają jednakową liczbę elektronów walencyjnych.'
  - label: 'Krok 5 – Porównanie z azotem (N, grupa 15)'
    eq: '15 - 10 = 5'
    note: 'Azot ma $5$ elektronów walencyjnych – tyle samo co fosfor.'
result: 'Liczba elektronów walencyjnych wynosi kolejno: $\text{Mg}$ – **$2$**, $\text{Al}$ – **$3$**, $\text{P}$ – **$5$**, $\text{F}$ – **$7$**. Tyle samo elektronów walencyjnych co azot ($5$) ma **fosfor ($\text{P}$)**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Który zestaw wymienia wyłącznie trzy najliczniejsze składniki suchego powietrza w kolejności malejącej?'
    options:
      - text: 'azot ($\text{N}_2$), tlen ($\text{O}_2$), argon ($\text{Ar}$)'
        correct: true
      - text: 'azot ($\text{N}_2$), tlen ($\text{O}_2$), dwutlenek węgla ($\text{CO}_2$)'
        feedback: 'Argonu ($\text{Ar}$, ok. $0{,}93\%$) jest w powietrzu ponad dwadzieścia razy więcej niż dwutlenku węgla ($\text{CO}_2$, ok. $0{,}04\%$)! To bardzo częsty błąd.'
      - text: 'tlen ($\text{O}_2$), azot ($\text{N}_2$), wodór ($\text{H}_2$)'
        feedback: 'W powietrzu najwięcej jest azotu (ok. $78\%$), a wodór występuje wyłącznie w ilościach śladowych.'
  - question: 'Które z poniższych gazów mają istotne źródła antropogeniczne związane ze spalaniem paliw kopalnych i transportem?'
    multiple: true
    options:
      - { text: 'dwutlenek węgla ($\text{CO}_2$)', correct: true }
      - { text: 'dwutlenek siarki ($\text{SO}_2$)', correct: true }
      - { text: 'tlenki azotu ($\text{NO}_x$)', correct: true }
      - { text: 'argon ($\text{Ar}$)' }
    explanation: 'Spalanie paliw kopalnych i praca silników spalinowych są głównymi źródłami antropogenicznej emisji $\text{CO}_2$, $\text{SO}_2$ i $\text{NO}_x$. Argon pochodzi niemal wyłącznie z naturalnego rozpadu promieniotwórczego potasu w skałach.'
  - question: 'Jaka jest poprawna konfiguracja powłokowa atomu tlenu ($\text{O}$, $Z = 8$) oraz atomu argonu ($\text{Ar}$, $Z = 18$)?'
    options:
      - text: '$\text{O}: \text{K}^2\text{L}^6$ oraz $\text{Ar}: \text{K}^2\text{L}^8\text{M}^8$'
        correct: true
      - text: '$\text{O}: \text{K}^4\text{L}^4$ oraz $\text{Ar}: \text{K}^2\text{L}^8\text{M}^8$'
        feedback: 'Powłoka $\text{K}$ ($n = 1$) może pomieścić maksymalnie $2 \cdot 1^2 = 2$ elektrony, nigdy $4$.'
      - text: '$\text{O}: \text{K}^2\text{L}^6$ oraz $\text{Ar}: \text{K}^2\text{L}^{10}\text{M}^6$'
        feedback: 'Powłoka $\text{L}$ ($n = 2$) ma pojemność maksymalnie $2 \cdot 2^2 = 8$ elektronów.'
  - question: 'Atom pewnego pierwiastka ma konfigurację powłokową $\text{K}^2\text{L}^8\text{M}^6$. W którym okresie i w której grupie układu okresowego znajduje się ten pierwiastek?'
    options:
      - text: 'w 3. okresie i 16. grupie'
        correct: true
      - text: 'w 3. okresie i 6. grupie'
        feedback: 'Pierwiastki główne mające $6$ elektronów walencyjnych leżą w grupie $6 + 10 = 16$, a nie w 6. (w grupie 6 znajdują się metale przejściowe, jak chrom).'
      - text: 'w 6. okresie i 3. grupie'
        feedback: 'Odwrotnie! Liczba zajętych powłok ($\text{K, L, M} \to 3$) wskazuje numer okresu, a liczba elektronów walencyjnych ($6$) wskazuje 16. grupę.'
  - question: 'Ile elektronów walencyjnych mają atomy: węgla (grupa 14), azotu (grupa 15) oraz helu (grupa 18)?'
    options:
      - text: 'odpowiednio: $4$, $5$ i $2$'
        correct: true
      - text: 'odpowiednio: $4$, $5$ i $8$'
        feedback: 'Uważaj na hel! Ma liczbę atomową $Z = 2$, więc ma tylko jedną powłokę $\text{K}^2$ i dokładnie $2$ elektrony walencyjne.'
      - text: 'odpowiednio: $14$, $15$ i $18$'
        feedback: 'Dla grup 13–17 liczbę elektronów walencyjnych obliczamy, odejmując $10$ od numeru grupy.'
```

## Podsumowanie

- Powietrze to **mieszanina jednorodna** gazów: główne składniki suchego powietrza to $\text{N}_2$ (ok. $78\%$), $\text{O}_2$ (ok. $21\%$), $\text{Ar}$ (ok. $0{,}93\%$) i $\text{CO}_2$ (ok. $0{,}04\%$), a dodatkowo występuje zmienna ilość pary wodnej $\text{H}_2\text{O}_{(\text{g})}$.
- Składniki śladowe ($\text{He, Ne, Kr, Xe, CH}_4, \text{H}_2, \text{O}_3$) oraz zanieczyszczenia ($\text{SO}_2, \text{NO}_x$, przyziemny $\text{O}_3$) pochodzą zarówno ze źródeł naturalnych, jak i antropogenicznych (spalanie paliw, transport, rolnictwo, przemysł).
- Elektrony w atomie rozmieszczone są na **powłokach elektronowych** ($\text{K}, \text{L}, \text{M}, \dots$) o maksymalnej pojemności $2n^2$ dla podstawowych powłok ($\text{K}$: $2$, $\text{L}$: $8$, $\text{M}$: $18$, przy czym u argonu zapełnia się do $8$).
- Numer **okresu** odpowiada liczbie zajętych powłok elektronowych atomu. Konfiguracje ośmiu kluczowych pierwiastków powietrza to: $\text{H}: \text{K}^1$, $\text{He}: \text{K}^2$, $\text{C}: \text{K}^2\text{L}^4$, $\text{N}: \text{K}^2\text{L}^5$, $\text{O}: \text{K}^2\text{L}^6$, $\text{Ne}: \text{K}^2\text{L}^8$, $\text{S}: \text{K}^2\text{L}^8\text{M}^6$, $\text{Ar}: \text{K}^2\text{L}^8\text{M}^8$.
- Liczbę **elektronów walencyjnych** w grupach 1 i 2 odczytujemy wprost z numeru grupy ($1$ i $2$), a w grupach 13–17 jako numer grupy minus $10$ ($3, 4, 5, 6, 7$).
