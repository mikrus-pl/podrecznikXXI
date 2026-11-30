---
title: "Jądro atomowe, izotopy i promieniowanie jądrowe"
requirements: ["VI.3", "VI.4", "VI.5"]
minutes: 45
status: szkic
goals:
  - 'opiszesz budowę jądra atomowego za pomocą liczby atomowej Z i liczby masowej A oraz wyjaśnisz pojęcie izotopów,'
  - 'porównasz naturę, zdolność jonizacji i przenikliwość promieniowania alfa, beta minus oraz gamma,'
  - 'zapiszesz i uzupełnisz równania rozpadów alfa oraz beta minus, korzystając z zasad zachowania liczby nukleonów i ładunku,'
  - 'wymienisz źródła naturalnego promieniowania tła oraz trzy podstawowe zasady ochrony radiologicznej.'
keywords: [jądro atomowe, nukleony, proton, neutron, liczba atomowa, liczba masowa, izotopy, promieniotwórczość, promieniowanie alfa, promieniowanie beta, promieniowanie gamma, ochrona radiologiczna]
---

## Ziarnko grochu na środku stadionu

Wyobraź sobie wielki stadion piłkarski – cały obiekt od murawy po najwyższe rzędy trybun reprezentuje rozmiary pojedynczego atomu. Gdzie znajduje się **jądro atomowe**? Na samym środku boiska leży maleńkie ziarnko grochu! Elektrony tworzą rozległą chmurę sięgającą krawędzi trybun, a niemal cała reszta atomu to pusta przestrzeń.

A teraz najbardziej zaskakujący fakt: w tym drobnym ziarnku grochu skupione jest **ponad $99{,}9\%$ całej masy atomu**! Gdyby udało się ścisnąć samą materię jądrową (bez pustej przestrzeni elektronowej) do rozmiarów zwykłej kostki do gry, ważyłaby ona setki milionów ton. Właśnie w tym miniaturowym, niesamowicie gęstym centrum kryją się zjawiska fizyki jądrowej – od naturalnej promieniotwórczości skał po energię gwiazd.

## Z czego zbudowane jest jądro? Liczby Z, A oraz izotopy

```scene
model: fizyka/rozpad-jadra
title: Policz nukleony w jądrze
caption: 'Nukleony ułożyliśmy płasko, żeby każdy było widać: protony są różowe, neutrony szare. Model nie zachowuje skali – w dużych jądrach kulki są narysowane mniejsze.'
height: 440
params: { widok: izotopy, pierwiastek: wegiel, izotop: 0 }
controls:
  - id: pierwiastek
    label: Pierwiastek
    type: choice
    value: wegiel
    options:
      - { value: wodor, label: wodór }
      - { value: wegiel, label: węgiel }
      - { value: uran, label: uran }
steps:
  - title: Jądro węgla z bliska
    text: 'To jądro atomu węgla. Składa się z kulek dwóch rodzajów – razem nazywamy je **nukleonami**. Policz, ile ich jest.'
    state: { pierwiastek: wegiel, izotop: 0, podswietl: '' }
  - title: Protony, czyli liczba atomowa Z
    text: 'Różowe kulki z plusem to **protony** – mają ładunek dodatni. Jest ich $6$, więc **liczba atomowa** $Z = 6$. To ona decyduje, że patrzysz na węgiel.'
    state: { pierwiastek: wegiel, izotop: 0, podswietl: 'p' }
  - title: Neutrony, czyli liczba N
    text: 'Szare kulki to **neutrony** – nie mają ładunku. W tym jądrze też jest ich $6$, czyli $N = 6$.'
    state: { pierwiastek: wegiel, izotop: 0, podswietl: 'n' }
  - title: Razem, czyli liczba masowa A
    text: 'Wszystkich nukleonów jest $A = Z + N = 6 + 6 = 12$. Zapis ${}^{12}_{\ 6}\text{C}$ mówi to samo: u góry liczba masowa, u dołu liczba atomowa.'
    state: { pierwiastek: wegiel, izotop: 0, podswietl: '' }
  - title: Dwa neutrony więcej
    text: 'To nadal węgiel, bo protonów jest $6$. Neutronów jest jednak $8$, więc $A = 14$. Takie odmiany jednego pierwiastka to **izotopy**. Węgiel-14 jest nietrwały.'
    state: { pierwiastek: wegiel, izotop: 2, podswietl: '' }
  - title: Trzy izotopy wodoru
    text: 'Wodór ma zawsze jeden proton. Prot nie ma neutronów, **deuter** ma jeden, a promieniotwórczy **tryt** dwa. Klikaj izotopy pod jądrem i patrz, który licznik się zmienia.'
    state: { pierwiastek: wodor, izotop: 0, podswietl: '' }
  - title: Tłum nukleonów w uranie
    text: 'W jądrze uranu-235 są $92$ protony i $235 - 92 = 143$ neutrony. Tu liczenie kulek nie ma sensu – skład odczytasz z zapisu ${}^{235}_{\ 92}\text{U}$.'
    state: { pierwiastek: uran, izotop: 0, podswietl: '' }
parts:
  - id: proton
    name: Protony
    text: 'Różowe kulki z plusem. Każdy proton ma ładunek $+e$. Ich liczba to **liczba atomowa $Z$** – numer pierwiastka w układzie okresowym.'
  - id: neutron
    name: Neutrony
    text: 'Szare kulki bez ładunku. Dokładają przyciągające oddziaływanie silne, dzięki któremu odpychające się protony trzymają się razem. Ich liczbę oznaczamy $N$.'
  - id: liczniki
    name: Liczniki Z, N, A
    text: 'Scena liczy kulki za Ciebie: $Z$ – protony, $N$ – neutrony, $A = Z + N$ – wszystkie nukleony.'
  - id: zapis
    name: Zapis jądra
    text: 'Symbol ${}^A_Z\text{X}$: u góry liczba masowa $A$, u dołu liczba atomowa $Z$, obok symbol pierwiastka. Liczbę neutronów obliczysz jako $N = A - Z$.'
  - id: izotopy
    name: Izotopy pierwiastka
    text: 'Jądra o tej samej liczbie protonów i różnej liczbie neutronów. Kliknij jedno z nich. Węgiel-13 to rzadki, trwały izotop – stanowi ok. $1{,}1\%$ węgla w przyrodzie.'
```

Jądro atomowe składa się z cząstek nazywanych wspólnie **nukleonami**. Należą do nich dwa rodzaje cząstek o bardzo zbliżonej masie:

- **Protony** – mają elementarny ładunek elektryczny dodatni ($+e$). Ich liczba w jądrze to **liczba atomowa $Z$**. Liczba $Z$ działa jak numer identyfikacyjny pierwiastka: każdy atom z $6$ protonami w jądrze to węgiel, każdy z $2$ protonami to hel, a każdy z $92$ protonami to uran. Jeśli zmieni się $Z$, zmienia się sam pierwiastek!
- **Neutrony** – są elektrycznie obojętne (ładunek $0$). Ich liczbę oznaczamy przez $N$. Po co w jądrze neutrony, skoro nie mają ładunku? Dodatnie protony silnie się od siebie odpychają elektrostatycznie. Neutrony dokładają przyciągające, potężne (choć bardzo krótkozasięgowe) **oddziaływanie jądrowe silne**, dzięki któremu jądro nie rozpada się natychmiast na kawałki.

Łączną liczbę wszystkich nukleonów (protonów i neutronów razem) nazywamy **liczbą masową $A$**:

$$
A = Z + N
$$

Stąd liczbę neutronów w jądrze obliczamy jako różnicę liczby masowej i liczby atomowej:

$$
N = A - Z
$$

Skład dowolnego jądra zapisujemy skrótowo w postaci symbolu ${}^A_Z\text{X}$, gdzie $\text{X}$ to symbol chemiczny pierwiastka.

```derivation
title: 'Przykład – Odczytywanie składu jądra z symbolu izotopu'
intro: 'Sprawdźmy na przykładzie węgla-12 (${}^{12}_{\ 6}\text{C}$) oraz uranu-235 (${}^{235}_{\ 92}\text{U}$), jak odczytać liczbę protonów i obliczyć liczbę neutronów.'
steps:
  - label: 'Przykład 1 – Jądro węgla-12'
    eq: '{}^{12}_{\ 6}\text{C}'
    op: 'Odczytujemy liczbę atomową $Z = 6$ i liczbę masową $A = 12$, a następnie obliczamy liczbę neutronów ze wzoru $N = A - Z$'
    why: 'Dolny indeks to liczba atomowa $Z$ (z niem. *Zahl* – liczba), czyli liczba protonów określająca pierwiastek. Górny indeks $A$ oznacza łączną liczbę nukleonów (protonów i neutronów).'
  - eq: 'N = 12 - 6 = 6'
    note: 'Jądro węgla-12 zawiera $6$ protonów i $6$ neutronów.'
    op: 'Powtarzamy ten sam schemat dla ciężkiego jądra uranu-235'
    why: 'W ciężkich pierwiastkach liczba neutronów jest wyraźnie większa niż liczba protonów, ponieważ dodatkowe neutrony wzmacniają oddziaływanie jądrowe silne i stabilizują jądro.'
  - label: 'Przykład 2 – Jądro uranu-235'
    eq: '{}^{235}_{\ 92}\text{U}'
    op: 'Odczytujemy $Z = 92$ oraz $A = 235$ i obliczamy $N = A - Z$'
    why: 'Odejmowanie dolnego indeksu od górnego daje natychmiast liczbę neutronów $N$ dla każdego izotopu w układzie okresowym.'
  - eq: 'N = 235 - 92 = 143'
    note: 'Jądro uranu-235 zawiera $92$ protony i $143$ neutrony.'
result: 'Symbol ${}^A_Z\text{X}$ podaje pełny skład jądra: $Z$ oznacza liczbę protonów, a różnica $A - Z$ – liczbę neutronów.'
```

Często zdarza się, że jądra tego samego pierwiastka (mające dokładnie tyle samo protonów $Z$) różnią się liczbą neutronów $N$, a więc i liczbą masową $A$. Takie odmiany nazywamy **izotopami**.

- **Izotopy wodoru ($Z = 1$):** zwykły wodór (prot ${}^1_1\text{H}$ – $0$ neutronów), **deuter** (${}^2_1\text{H}$ – $1$ neutron) oraz promieniotwórczy **tryt** (${}^3_1\text{H}$ – $2$ neutrony).
- **Izotopy węgla ($Z = 6$):** stabilny węgiel-12 (${}^{12}_{\ 6}\text{C}$, ok. $98{,}9\%$ węgla w przyrodzie) oraz promieniotwórczy węgiel-14 (${}^{14}_{\ 6}\text{C}$), który pozwala archeologom wyznaczać wiek dawnych kości i drewna metodą datowania radiowęglowego.

```callout
kind: definicja
title: Izotopy
text: '**Izotopy** to atomy tego samego pierwiastka chemicznego, których jądra zawierają **tę samą liczbę protonów ($Z$)**, lecz **różną liczbę neutronów ($N$)**, a więc mają różne liczby masowe ($A$). Ponieważ mają tyle samo elektronów, ich właściwości chemiczne są praktycznie identyczne, ale ich właściwości jądrowe (np. stabilność) mogą się diametralnie różnić.'
```

## Promieniotwórczość i trzy oblicza promieniowania: α, β⁻ oraz γ

Nie każda kombinacja protonów i neutronów tworzy trwałe jądro. Gdy jądro jest bardzo ciężkie (wszystkie pierwiastki powyżej ołowiu, $Z > 82$) albo gdy stosunek liczby neutronów do protonów jest niekorzystny, jądro staje się **nietrwałe (promieniotwórcze)**. Dąży wtedy samoistnie do stabilniejszego stanu, wyrzucając z siebie cząstkę albo nadmiar energii. Proces ten nazywamy **rozpadem promieniotwórczym**, a wysyłane cząstki lub fale to **promieniowanie jądrowe**.

```scene
model: fizyka/przenikliwosc-promieniowania
title: Co zatrzyma promieniowanie α, β⁻ i γ?
caption: 'Każda kreska to tor grupy cząstek – kończy się tam, gdzie zostały pochłonięte. Rysunek nie zachowuje skali: źródło i licznik stoją blisko siebie, a grubości osłon są umowne.'
height: 440
params: { tryb: oslony }
controls:
  - { id: papier, label: Kartka papieru, type: toggle, value: true }
  - { id: aluminium, label: Blacha aluminiowa, type: toggle, value: true }
  - { id: olow, label: Grubość ołowiu, type: slider, min: 0, max: 5, step: 0.5, value: 3, unit: cm }
steps:
  - title: Trzy wiązki z jednego źródła
    text: 'Źródło wysyła trzy rodzaje promieniowania: **α** (jądra helu), **β⁻** (elektrony) i **γ** (fotony). Nic nie stoi im na drodze, więc wszystkie docierają do licznika.'
    state: { papier: false, aluminium: false, olow: 0, wiazka: wszystkie }
  - title: Kartka papieru
    text: 'Wstawiamy zwykłą kartkę. Ciężkie cząstki α grzęzną w niej od razu – do licznika nie dociera żadna. Elektrony i fotony lecą dalej.'
    state: { papier: true, aluminium: false, olow: 0, wiazka: alfa }
  - title: Blacha aluminiowa
    text: 'Kilka milimetrów aluminium zatrzymuje elektrony β⁻: ich tory kończą się wewnątrz blachy. Fotonów γ ubywa tylko trochę.'
    state: { papier: true, aluminium: true, olow: 0, wiazka: beta }
  - title: Ołów osłabia, ale nie zatrzymuje
    text: 'Fotony γ nie mają określonego zasięgu. Każdy centymetr ołowiu pochłania część z nich, więc tory kończą się na różnych głębokościach. Po $2\ \text{cm}$ zostaje jeszcze kilka procent.'
    state: { papier: true, aluminium: true, olow: 2, wiazka: gamma }
  - title: Grubszy ołów
    text: 'Przy $5\ \text{cm}$ ołowiu do licznika dociera już tylko ułamek procenta fotonów. To wciąż nie jest zero – promieniowanie γ można jedynie **osłabić**.'
    state: { papier: true, aluminium: true, olow: 5, wiazka: gamma }
  - title: Twoja kolej
    text: 'Zdejmij kartkę i blachę, zostaw sam ołów. Która wiązka zatrzymuje się w nim od razu, a która wnika najgłębiej? Ile centymetrów ołowiu trzeba, żeby do licznika docierało mniej niż $1\%$ fotonów γ?'
    state: { papier: true, aluminium: true, olow: 3, wiazka: wszystkie }
parts:
  - id: zrodlo
    name: Źródło promieniowania
    text: 'Próbka z nietrwałymi jądrami. W tej scenie wysyła naraz wszystkie trzy rodzaje promieniowania, żeby dało się je porównać.'
  - id: alfa
    name: Wiązka α
    text: 'Jądra helu: $2$ protony i $2$ neutrony, ładunek $+2e$. Są ciężkie i silnie jonizują, więc szybko tracą energię. W powietrzu przelatują zaledwie kilka centymetrów.'
  - id: beta
    name: Wiązka β⁻
    text: 'Bardzo szybkie elektrony o ładunku $-e$. Przenikają przez papier, ale zatrzymuje je kilka milimetrów aluminium.'
  - id: gamma
    name: Wiązka γ
    text: 'Fotony, czyli fala elektromagnetyczna o bardzo dużej energii, bez ładunku. W modelu mają energię fotonów z cezu-137: połowa z nich przechodzi przez około $0{,}55\ \text{cm}$ ołowiu.'
  - id: papier
    name: Kartka papieru
    text: 'Zatrzymuje wszystkie cząstki α. Podobnie działa naskórek – dlatego źródło α jest groźne dopiero wtedy, gdy dostanie się do wnętrza ciała.'
  - id: aluminium
    name: Blacha aluminiowa
    text: 'Blacha o grubości $5\ \text{mm}$ zatrzymuje elektrony β⁻. Fotonów γ pochłania tylko około $10\%$.'
  - id: olow
    name: Blok ołowiu
    text: 'Gęsty metal o ciężkich atomach. Każda kolejna warstwa pochłania tę samą część fotonów γ, więc wiązka słabnie coraz bardziej, ale nigdy do zera.'
  - id: licznik
    name: Licznik
    text: 'Pokazuje, jaka część każdej wiązki dociera za osłony.'
```

Wyróżniamy trzy podstawowe rodzaje promieniowania jądrowego – różnią się one drastycznie budową, zdolnością do wybijania elektronów z atomów (jonizacji) oraz tym, jak łatwo je zatrzymać:

| Rodzaj promieniowania | Czym jest fizycznie? | Zapis | Ładunek | Jonizacja materii | Przenikliwość i skuteczna osłona |
| --- | --- | --- | --- | --- | --- |
| **Alfa ($\alpha$)** | Strumień jąder helu ($2$ protony + $2$ neutrony) | ${}^4_2\text{He}$ | $+2e$ | Bardzo silna | Bardzo mała – zatrzymuje zwykła **kartka papieru** lub warstwa naskórka |
| **Beta minus ($\beta^-$)** | Strumień bardzo szybkich elektronów z jądra | ${}^{\ 0}_{-1}\text{e}$ | $-e$ | Średnia | Średnia – przenika przez papier, zatrzymuje **kilka milimetrów aluminium** lub pleksi |
| **Gamma ($\gamma$)** | Wysokoenergetyczne fale elektromagnetyczne (fotony) | $\gamma$ | $0$ | Słabsza bezpośrednio, lecz dociera głęboko | Bardzo duża – osłabia dopiero gruba warstwa **ołowiu** lub **betonu** |

Zwróć uwagę na bardzo ważny wniosek dotyczący **promieniowania $\alpha$**: z zewnątrz organizmu jest ono najłatwiejsze do zatrzymania (nie przebije nawet martwej warstwy naskórka ani ubrania). Jeśli jednak izotop emitujący cząstki $\alpha$ dostanie się **do wnętrza ciała** (np. z wdychanym powietrzem albo jedzeniem), jego ciężkie cząstki oddają całą swoją energię tuż obok żywych komórek, powodując silną jonizację i poważne uszkodzenia biologiczne.

## Równania rozpadów jądrowych – dwie proste zasady zachowania

Zapisywanie przemian jądrowych nie wymaga zgadywania ani pamięciowego uczenia się dziesiątek reakcji. W każdym rozpadzie obowiązują dwie żelazne reguły:

1. **Zasada zachowania liczby nukleonów ($A$):** suma górnych indeksów po lewej stronie strzałki musi być równa sumie górnych indeksów po prawej stronie.
2. **Zasada zachowania ładunku elektrycznego ($Z$):** suma dolnych indeksów po lewej stronie musi być równa sumie dolnych indeksów po prawej stronie.

```scene
model: fizyka/rozpad-jadra
title: Rozpad α, rozpad β⁻ i emisja γ
caption: 'Przyciski pod jądrem wykonują przemianę, której to jądro naprawdę ulega. Cząstka α, elektron i foton są powiększone; antyneutrina z rozpadu β⁻ nie rysujemy.'
height: 440
params: { widok: rozpad, jadro: Ra-226, wykonane: 0 }
controls:
  - id: jadro
    label: Jądro
    type: choice
    value: Ra-226
    options:
      - { value: Ra-226, label: rad-226 }
      - { value: C-14, label: węgiel-14 }
      - { value: Cs-137, label: cez-137 }
      - { value: H-3, label: tryt }
steps:
  - title: Rad-226 przed rozpadem
    text: 'Jądro radu-226 ma $88$ protonów i $138$ neutronów. Tak ciężkie jądro nie jest trwałe – prędzej czy później coś z siebie wyrzuci.'
    state: { jadro: Ra-226, wykonane: 0 }
  - title: Rozpad α
    text: 'Z brzegu jądra odlatuje **cząstka α**: $2$ protony i $2$ neutrony, czyli jądro helu ${}^4_2\text{He}$. W jądrze zostaje $86$ protonów, więc to już inny pierwiastek – radon.'
    state: { jadro: Ra-226, wykonane: 1 }
  - title: Sprawdź sumy indeksów
    text: 'Górne indeksy: $226 = 222 + 4$. Dolne indeksy: $88 = 86 + 2$. Nukleonów i ładunku jest po przemianie tyle samo, co przed nią.'
    focus: zapis
    state: { jadro: Ra-226, wykonane: 1 }
  - title: Węgiel-14 przed rozpadem
    text: 'W jądrze węgla-14 jest $6$ protonów i $8$ neutronów. Nie ma w nim żadnego elektronu. Skąd więc elektron w promieniowaniu $\beta^-$?'
    state: { jadro: C-14, wykonane: 0 }
  - title: Rozpad β⁻
    text: 'Jeden neutron (w obwódce) zmienił się w proton, a z jądra wyleciał elektron. Nukleonów jest nadal $14$, ale protonów już $7$ – powstał azot ${}^{14}_{\ 7}\text{N}$.'
    state: { jadro: C-14, wykonane: 1 }
  - title: Jądro z nadmiarem energii
    text: 'Cez-137 też ulega rozpadowi $\beta^-$. Powstałe jądro baru jest jednak **wzbudzone** – ma za dużo energii. W zapisie oznacza to gwiazdka, na rysunku przerywany okrąg.'
    state: { jadro: Cs-137, wykonane: 1 }
  - title: Emisja γ
    text: 'Wzbudzone jądro oddaje nadmiar energii jako **foton γ**. Żaden nukleon nie ubywa i żaden się nie zmienia, więc $A$ i $Z$ zostają takie same.'
    state: { jadro: Cs-137, wykonane: 2 }
  - title: 'Twoja kolej: od radu do ołowiu'
    text: 'Radon też jest nietrwały. Klikaj kolejne przemiany, aż dojdziesz do trwałego ołowiu-206. Przed każdym kliknięciem przewidź nowe $A$ i $Z$. Ile było rozpadów $\alpha$, a ile $\beta^-$?'
    state: { jadro: Ra-226, wykonane: 0 }
parts:
  - id: proton
    name: Protony
    text: 'Różowe kulki. W rozpadzie $\alpha$ ubywają dwa protony, w rozpadzie $\beta^-$ przybywa jeden.'
  - id: neutron
    name: Neutrony
    text: 'Szare kulki. W rozpadzie $\alpha$ ubywają dwa, a w rozpadzie $\beta^-$ jeden neutron zmienia się w proton.'
  - id: liczniki
    name: Liczniki Z, N, A
    text: 'Po każdej przemianie pokazują nowy skład jądra i zmianę: w rozpadzie $\alpha$ jest to $-2$, $-2$, $-4$, w rozpadzie $\beta^-$: $+1$, $-1$, $\pm 0$.'
  - id: zapis
    name: Równanie przemiany
    text: 'Po lewej jądro przed przemianą, po prawej jądro pochodne i wyrzucona cząstka. Sumy górnych indeksów i sumy dolnych indeksów po obu stronach strzałki są równe.'
  - id: czastka
    name: Wyrzucona cząstka
    text: 'Cząstka $\alpha$ to jądro helu ${}^4_2\text{He}$, promieniowanie $\beta^-$ to elektron ${}^{\ 0}_{-1}\text{e}$, a $\gamma$ to foton – porcja fali elektromagnetycznej bez ładunku i bez nukleonów.'
  - id: przemiany
    name: Przyciski przemian
    text: 'Jaśniejszy przycisk to przemiana, której ulega bieżące jądro. Pozostałe nie zadziałają, bo scena trzyma się prawdziwych rozpadów.'
```

### Rozpad alfa (α)

Jądro wyrzuca cząstkę $\alpha$ (${}^4_2\text{He}$), więc jego liczba masowa maleje o $4$, a liczba atomowa maleje o $2$ (powstaje pierwiastek przesunięty o dwa miejsca w lewo w układzie okresowym):

$$
{}^A_Z\text{X} \longrightarrow {}^{A-4}_{Z-2}\text{Y} + {}^4_2\text{He}
$$

```derivation
title: 'Przykład – Rozpad alfa radu-226 w radon-222'
intro: 'Zapisujemy rozpad jądra radu-226 (${}^{226}_{\ 88}\text{Ra}$) i weryfikujemy obie zasady zachowania.'
steps:
  - label: 'Krok 1 – Równanie rozpadu alfa'
    eq: '{}^{226}_{\ 88}\text{Ra} \longrightarrow {}^{222}_{\ 86}\text{Rn} + {}^4_2\text{He}'
    op: 'Sprawdzamy zasadę zachowania liczby nukleonów (górne indeksy $A$)'
    why: 'Cząstka $\alpha$ to jądro helu ${}^4_2\text{He}$ złożone z $4$ nukleonów. Łączna liczba masowa $A$ po lewej i prawej stronie równania musi być identyczna.'
  - label: 'Krok 2 – Bilans liczby masowej $A$'
    eq: '226 = 222 + 4'
    op: 'Sprawdzamy zasadę zachowania ładunku elektrycznego (dolne indeksy $Z$)'
    why: 'Cząstka $\alpha$ unosi $2$ protony (ładunek $+2e$), więc liczba atomowa $Z$ maleje z $88$ do $86$ – powstaje gaz szlachetny radon ($\text{Rn}$).'
  - label: 'Krok 3 – Bilans liczby atomowej $Z$'
    eq: '88 = 86 + 2'
result: 'Obie sumy indeksów po lewej i prawej stronie są równe – równanie rozpadu $\alpha$ jest w pełni poprawne.'
```

### Rozpad beta minus (β⁻)

Skąd w jądrze bierze się elektron, skoro w jądrze są tylko protony i neutrony? W rozpadzie $\beta^-$ **jeden z neutronów przekształca się w proton** oraz wylatujący z ogromną prędkością elektron (i niewidoczną tu lekką cząstkę – antyneutrino elektronowe). Łączna liczba nukleonów $A$ się nie zmienia, ale liczba protonów $Z$ **rośnie o $1$** (pierwiastek przesuwa się o jedno miejsce w prawo w układzie okresowym):

$$
{}^A_Z\text{X} \longrightarrow {}^{A}_{Z+1}\text{Y} + {}^{\ 0}_{-1}\text{e}
$$

```derivation
title: 'Przykład – Rozpad beta minus węgla-14 w azot-14'
intro: 'Zapisujemy przemianę wykorzystywaną w datowaniu archeologicznym i sprawdzamy bilans nukleonów oraz ładunku.'
steps:
  - label: 'Krok 1 – Równanie rozpadu beta minus'
    eq: '{}^{14}_{\ 6}\text{C} \longrightarrow {}^{14}_{\ 7}\text{N} + {}^{\ 0}_{-1}\text{e}'
    op: 'Sprawdzamy zasadę zachowania liczby nukleonów (górne indeksy $A$)'
    why: 'W rozpadzie $\beta^-$ neutron zamienia się w proton, więc liczba masowa $A$ pozostaje bez zmian, a elektron ${}^{\ 0}_{-1}\text{e}$ ma górny indeks równy $0$.'
  - label: 'Krok 2 – Bilans liczby masowej $A$'
    eq: '14 = 14 + 0'
    op: 'Sprawdzamy zasadę zachowania ładunku elektrycznego (dolne indeksy $Z$)'
    why: 'Elektron ma ładunek $-e$ (dolny indeks $-1$). Aby łączny ładunek pozostał równy $+6e$, liczba protonów rośnie z $6$ do $7$ – powstaje jądro azotu ($\text{N}$).'
  - label: 'Krok 3 – Bilans liczby atomowej $Z$'
    eq: '6 = 7 + (-1)'
result: 'Rachunek obu indeksów jest zgodny – jądro węgla-14 przekształca się w jądro azotu-14 z emisją elektronu.'
```

```callout
kind: zapamietaj
title: Co zmienia emisja promieniowania gamma?
text: 'Promieniowanie **$\gamma$** towarzyszy często rozpadom $\alpha$ lub $\beta^-$, gdy nowo powstałe jądro znajduje się w stanie wzbudzonym i pozbywa się nadmiaru energii w postaci fotonu. Emisja kwantu $\gamma$ **nie zmienia ani liczby masowej $A$, ani liczby atomowej $Z$** – pierwiastek i izotop pozostają dokładnie takie same.'
```

## Naturalne promieniowanie tła i ochrona radiologiczna

Słowo „promieniowanie” bywa w mediach używane do straszenia, dlatego warto znać fakty. Promieniowanie jonizujące towarzyszy życiu na Ziemi od jej narodzin. Każdego dnia na każdego z nas działa **naturalne promieniowanie tła**, pochodzące z kilku źródeł:

- **kosmosu** (promieniowanie kosmiczne docierające przez atmosferę – jego natężenie rośnie w górach i na pokładzie samolotu),
- **skorupy ziemskiej i materiałów budowlanych** (naturalne ślady uranu, toru i potasu w skałach takich jak granit, a także naturalny gaz **radon** gromadzący się czasem w niewietrzonych piwnicach),
- **pożywienia i własnego ciała** (każdy banan, ziemniak czy ludzki szkielet zawiera śladowe ilości naturalnego promieniotwórczego potasu ${}^{40}\text{K}$ oraz węgla ${}^{14}\text{C}$).

Organizmy żywe przez miliardy lat ewolucji wykształciły skuteczne mechanizmy naprawy DNA przy typowych, małych dawkach tła. Niebezpieczne stają się dopiero **duże dawki** promieniowania jonizującego, które mogą wybić zbyt wiele elektronów z cząsteczek w komórkach i uszkodzić materiał genetyczny.

Dlatego w pracowniach naukowych, szpitalach (np. przy badaniach RTG i tomografii) oraz w przemyśle obowiązują **trzy złote zasady ochrony radiologicznej**:

```scene
model: fizyka/przenikliwosc-promieniowania
title: Czas, odległość, osłona
caption: 'Źródło wysyła fotony γ równomiernie we wszystkie strony. Rysunek pokazuje 144 z nich – te, które lecą w stronę licznika. Liczby impulsów są umowne, a naturalne tło pominięto.'
height: 440
params: { tryb: odleglosc }
controls:
  - { id: odleglosc, label: Odległość od źródła, type: slider, min: 1, max: 6, step: 1, value: 1, unit: m }
  - { id: czas, label: Czas pomiaru, type: slider, min: 1, max: 10, step: 1, value: 1, unit: min }
  - { id: oslona, label: Osłona z ołowiu (2 cm), type: toggle, value: false }
steps:
  - title: Licznik metr od źródła
    text: 'Okienko licznika stoi $1\ \text{m}$ od źródła. Trafiają w nie wszystkie narysowane fotony – licznik pokazuje $3600$ impulsów na minutę.'
    state: { odleglosc: 1, czas: 1, oslona: false }
  - title: Dwa razy dalej
    text: 'Odsuwamy licznik na $2\ \text{m}$. Te same fotony rozchodzą się teraz na kwadrat o dwa razy dłuższym boku, czyli na $4$ okienka. Licznik łapie jedną czwartą: $900$ impulsów na minutę.'
    state: { odleglosc: 2, czas: 1, oslona: false }
  - title: Trzy razy dalej
    text: 'W odległości $3\ \text{m}$ wiązka pada na $3 \cdot 3 = 9$ okienek, więc licznik pokazuje $3600 : 9 = 400$. Natężenie maleje z **kwadratem odległości**.'
    state: { odleglosc: 3, czas: 1, oslona: false }
  - title: Czas
    text: 'Liczba pochłoniętych fotonów rośnie razem z czasem. W ciągu $5$ minut licznik zarejestruje pięć razy więcej impulsów niż w ciągu jednej.'
    state: { odleglosc: 3, czas: 5, oslona: false }
  - title: Osłona
    text: 'Dwa centymetry ołowiu przepuszczają tylko około $8\%$ fotonów γ. Reszta zostaje w osłonie.'
    state: { odleglosc: 3, czas: 5, oslona: true }
  - title: Twoja kolej
    text: 'Masz spędzić przy źródle $10$ minut. Ustaw suwaki tak, żeby licznik zarejestrował jak najmniej impulsów. Co pomaga bardziej: odejście z $1\ \text{m}$ na $3\ \text{m}$ czy osłona z ołowiu?'
    state: { odleglosc: 1, czas: 10, oslona: false }
parts:
  - id: zrodlo
    name: Źródło punktowe
    text: 'Mała próbka wysyłająca fotony γ jednakowo we wszystkie strony.'
  - id: wiazka
    name: Wiązka fotonów
    text: 'Fotony lecą po prostych, więc wiązka się rozszerza. Dwa razy dalej pada na kwadrat o dwa razy dłuższym boku, czyli na cztery razy większą powierzchnię.'
  - id: okienko
    name: Okienko licznika
    text: 'Ma zawsze tę samą wielkość. Im dalej od źródła, tym mniejszą część wiązki obejmuje.'
  - id: licznik
    name: Wskazanie licznika
    text: 'Tempo zliczeń w impulsach na minutę: $3600$ podzielone przez kwadrat odległości w metrach. Niżej łączna liczba impulsów w czasie pomiaru.'
  - id: oslona
    name: Osłona z ołowiu
    text: 'Blok o grubości $2\ \text{cm}$ pochłania około $92\%$ fotonów γ z tego źródła.'
  - id: podzialka
    name: Podziałka
    text: 'Odległość okienka licznika od źródła w metrach.'
```

```steps
title: Trzy zasady ochrony radiologicznej
steps:
  - icon: ⏱️
    title: Czas – jak najkrócej
    text: 'Pochłonięta dawka jest proporcjonalna do czasu przebywania przy źródle. Im krótsza ekspozycja, tym mniejsze ryzyko.'
  - icon: 📏
    title: Odległość – jak najdalej
    text: 'Natężenie promieniowania ze źródła punktowego maleje odwrotnie proporcjonalnie do kwadratu odległości: dwa razy większa odległość oznacza cztery razy słabsze promieniowanie!'
  - icon: 🛡️
    title: Osłona – dopasowana do promieniowania
    text: 'Między człowiekiem a źródłem umieszcza się barierę pochłaniającą dany rodzaj promieniowania – na przykład ołowiany fartuch podczas prześwietlenia zęba albo gruby beton wokół reaktora.'
done: Znam zasady ochrony radiologicznej!
```

```callout
kind: ciekawostka
title: Skala dawek w codziennym życiu
text: 'Dawkę promieniowania pochłoniętą przez organizm (uwzględniającą wrażliwość tkanek) mierzy się w siwertach ($\text{Sv}$) lub częściej w mikrosiwertach ($\mu\text{Sv}$, czyli milionowych częściach siwerta). Zjedzenie jednego banana daje około $0{,}1\ \mu\text{Sv}$, lot samolotem przez Atlantyk około $40\ \mu\text{Sv}$, pojedyncze zdjęcie RTG klatki piersiowej około $100\ \mu\text{Sv}$, a przeciętna **roczna dawka ze źródeł naturalnych w Polsce** wynosi około $2500\ \mu\text{Sv}$ ($2{,}5\ \text{mSv}$). Naturalnego tła nie trzeba się bać – ale nie należy lekceważyć niepotrzebnych dużych dawek.'
```

## Poćwicz zapisy jądrowe i rozpady

```flashcards
title: Jądro i promieniowanie – szybki trening
cards:
  - { front: 'Ile protonów i neutronów ma jądro ${}^{16}_{\ 8}\text{O}$?', back: 'Protony: $Z = 8$. Neutrony (ze wzoru $N = A - Z$): $N = 16 - 8$, czyli $8$ neutronów.' }
  - { front: 'Czym różnią się izotopy ${}^{12}_{\ 6}\text{C}$ i ${}^{14}_{\ 6}\text{C}$?', back: 'Oba mają po $6$ protonów (to wciąż węgiel), ale węgiel-12 ma $6$ neutronów, a węgiel-14 ma $8$ neutronów.' }
  - { front: 'Co zatrzyma promieniowanie $\alpha$, co $\beta^-$, a co $\gamma$?', back: '$\alpha$ – kartka papieru; $\beta^-$ – cienka blacha aluminiowa; $\gamma$ – gruba warstwa ołowiu lub betonu.' }
  - { front: 'Jak zmieniają się $A$ i $Z$ w rozpadzie $\beta^-$?', back: 'Liczba masowa $A$ nie zmienia się, a liczba atomowa $Z$ rośnie o $1$ (neutron zamienia się w proton i elektron).' }
```

```reveal
title: 'Zadanie 1: Uzupełnij równanie rozpadu alfa uranu-238'
prompt: |
  Jądro uranu-238 ulega rozpadowi $\alpha$, przekształcając się w jądro toru ($\text{Th}$):

  $$
  {}^{238}_{\ 92}\text{U} \longrightarrow {}^A_Z\text{Th} + {}^4_2\text{He}
  $$

  Wyznacz liczby $A$ i $Z$ powstałego jądra toru oraz określ, ile ma ono neutronów.
hint: 'Zastosuj zasadę zachowania liczby nukleonów (górne indeksy) i ładunku (dolne indeksy), a potem policz $N = A - Z$.'
steps:
  - label: 'Krok 1 – Wyznaczenie liczby masowej $A$'
    text: 'Z zasady zachowania liczby nukleonów porównujemy sumę górnych indeksów po obu stronach strzałki:'
    eq: '238 = A + 4'
    op: 'Odejmujemy $4$ od obu stron równania'
    why: 'Cząstka $\alpha$ (${}^4_2\text{He}$) zabiera $4$ nukleony ($2$ protony i $2$ neutrony), więc liczba masowa $A$ jądra pochodnego musi być o $4$ mniejsza od $238$.'
  - eq: 'A = 238 - 4 = 234'
    op: 'Zapisujemy zasadę zachowania ładunku elektrycznego dla dolnych indeksów'
    why: 'Łączny ładunek elektryczny pozostaje stały, więc suma dolnych indeksów (liczb atomowych $Z$) przed rozpadem i po nim jest taka sama.'
  - label: 'Krok 2 – Wyznaczenie liczby atomowej $Z$'
    eq: '92 = Z + 2'
    op: 'Odejmujemy $2$ od obu stron równania'
    why: 'Jądro helu ${}^4_2\text{He}$ unosi $2$ protony (ładunek $+2e$). Liczba atomowa $Z$ (z niem. *Zahl*) maleje z $92$ (uran) do $90$ (tor, $\text{Th}$).'
  - eq: 'Z = 92 - 2 = 90'
    op: 'Wstawiamy wyznaczone liczby $A = 234$ i $Z = 90$ do równania rozpadu'
    why: 'Zapisanie pełnego równania pozwala od razu zweryfikować poprawność obu bilansów.'
  - label: 'Krok 3 – Pełne równanie rozpadu i liczba neutronów'
    eq: '{}^{238}_{\ 92}\text{U} \longrightarrow {}^{234}_{\ 90}\text{Th} + {}^4_2\text{He}'
    op: 'Obliczamy liczbę neutronów $N$ w jądrze toru-234 ze wzoru $N = A - Z$'
    why: 'Liczba masowa $A$ to suma protonów ($Z$) i neutronów ($N$), dlatego od liczby wszystkich nukleonów odejmujemy liczbę protonów.'
  - eq: 'N = 234 - 90 = 144'
result: 'Powstaje jądro toru-234 (${}^{234}_{\ 90}\text{Th}$) o liczbie masowej $A = 234$, liczbie atomowej $Z = 90$ oraz $N = 144$ neutronach.'
```

```reveal
title: 'Zadanie 2: Uzupełnij równanie rozpadu beta minus jodu-131'
prompt: |
  Promieniotwórczy izotop jodu-131 (${}^{131}_{\ 53}\text{I}$), stosowany w medycynie do leczenia schorzeń tarczycy, ulega rozpadowi $\beta^-$, zamieniając się w jądro ksenonu ($\text{Xe}$):

  $$
  {}^{131}_{\ 53}\text{I} \longrightarrow {}^A_Z\text{Xe} + {}^{\ 0}_{-1}\text{e}
  $$

  Wyznacz liczby $A$ i $Z$ powstałego jądra ksenonu.
hint: 'Pamiętaj o znaku minus przy dolnym indeksie elektronu: $53 = Z + (-1)$.'
steps:
  - label: 'Krok 1 – Wyznaczenie liczby masowej $A$'
    text: 'Z zasady zachowania liczby nukleonów porównujemy górne indeksy po obu stronach równania:'
    eq: '131 = A + 0'
    op: 'Wyznaczamy $A$'
    why: 'Elektron ${}^{\ 0}_{-1}\text{e}$ nie jest nukleonem (ma górny indeks $0$). W rozpadzie $\beta^-$ neutron zamienia się w proton, więc łączna liczba nukleonów $A$ nie ulega zmianie.'
  - eq: 'A = 131'
    op: 'Zapisujemy zasadę zachowania ładunku elektrycznego dla dolnych indeksów'
    why: 'Dolny indeks wyraża ładunek w jednostkach ładunku elementarnego $e$. Ponieważ elektron ma ładunek $-e$, jego dolny indeks wynosi $-1$.'
  - label: 'Krok 2 – Wyznaczenie liczby atomowej $Z$'
    eq: '53 = Z + (-1)'
    op: 'Dodajemy $1$ do obu stron równania'
    why: 'Uwaga na pułapkę ze znakiem minus: zapis $Z + (-1)$ to inaczej $Z - 1$. Aby wyznaczyć $Z$, przenosimy $-1$ na drugą stronę jako $+1$ – w jądrze przybywa jeden proton.'
  - eq: 'Z = 53 + 1 = 54'
    op: 'Wpisujemy wyznaczone liczby $A = 131$ i $Z = 54$ do równania przemiany'
    why: 'Liczba atomowa $Z = 54$ odpowiada ksenonowi ($\text{Xe}$), który leży o jedno miejsce w prawo od jodu ($Z = 53$) w układzie okresowym.'
  - label: 'Krok 3 – Pełne równanie rozpadu beta minus'
    eq: '{}^{131}_{\ 53}\text{I} \longrightarrow {}^{131}_{\ 54}\text{Xe} + {}^{\ 0}_{-1}\text{e}'
result: 'Powstałe jądro ksenonu-131 (${}^{131}_{\ 54}\text{Xe}$) ma liczbę masową $A = 131$ oraz liczbę atomową $Z = 54$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jądro izotopu potasu zapisano symbolem ${}^{40}_{\ 19}\text{K}$. Ile protonów i ile neutronów znajduje się w tym jądrze?'
    options:
      - text: 19 protonów i 21 neutronów
        correct: true
      - text: 40 protonów i 19 neutronów
        feedback: 'Liczba protonów to dolny indeks $Z = 19$, a górny indeks $A = 40$ to suma protonów i neutronów.'
      - text: 21 protonów i 19 neutronów
        feedback: 'Liczbą protonów jest dolna liczba atomowa $Z = 19$, a liczbę neutronów daje różnica $40 - 19 = 21$.'
  - question: Co łączy wszystkie izotopy tego samego pierwiastka?
    options:
      - text: Identyczna liczba protonów w jądrze (ta sama liczba atomowa Z).
        correct: true
      - text: Identyczna liczba neutronów w jądrze.
        feedback: Izotopy różnią się właśnie liczbą neutronów (a przez to także liczbą masową A).
      - text: To, że wszystkie izotopy każdego pierwiastka są promieniotwórcze.
        feedback: Większość spotykanych na co dzień izotopów (np. węgiel-12, tlen-16, wodór-1) jest całkowicie stabilna.
  - question: Które z wymienionych rodzajów promieniowania jądrowego ma NAJWIĘKSZĄ przenikliwość i wymaga grubych osłon z ołowiu lub betonu?
    options:
      - text: promieniowanie gamma (γ)
        correct: true
      - text: promieniowanie alfa (α)
        feedback: Cząstki alfa są ciężkie i silnie jonizujące, ale zatrzymuje je zwykła kartka papieru.
      - text: promieniowanie beta minus (β⁻)
        feedback: Elektrony beta mają większą przenikliwość niż alfa, ale zatrzymuje je już kilkumilimetrowa płyta aluminiowa.
  - question: 'W wyniku rozpadu alfa z jądra polonu-210 (${}^{210}_{\ 84}\text{Po}$) powstaje stabilny izotop ołowiu ($\text{Pb}$). Jakie liczby $A$ i $Z$ ma to jądro ołowiu?'
    options:
      - text: 'A = 206, Z = 82'
        correct: true
      - text: 'A = 210, Z = 85'
        feedback: 'To byłby wynik rozpadu $\beta^-$, natomiast w rozpadzie $\alpha$ ubywają $4$ nukleony i $2$ protony.'
      - text: 'A = 208, Z = 80'
        feedback: 'Cząstka alfa to ${}^4_2\text{He}$, więc od górnej liczby odejmujemy $4$, a od dolnej $2$.'
  - question: Które stwierdzenia dotyczące promieniowania i ochrony radiologicznej są prawdziwe?
    multiple: true
    options:
      - { text: 'Trzy podstawowe zasady ochrony radiologicznej to ograniczanie czasu, zwiększanie odległości oraz stosowanie odpowiedniej osłony.', correct: true }
      - { text: 'Naturalne promieniowanie tła pochodzi m.in. z kosmosu, skał i śladowych izotopów w pożywieniu.', correct: true }
      - { text: 'Cząstki alfa są słabo przenikliwe z zewnątrz, ale bardzo groźne, gdy ich źródło dostanie się do wnętrza organizmu.', correct: true }
      - { text: 'W rozpadzie gamma jądro zmienia się w inny pierwiastek chemiczny.' }
    explanation: Emisja fotonu gamma nie zmienia liczby protonów Z ani nukleonów A, więc pierwiastek pozostaje ten sam. Pozostałe trzy zdania są poprawne.
```

## Podsumowanie

- Jądro atomowe zajmuje mikroskopijną część objętości atomu, ale skupia ponad $99{,}9\%$ jego masy; budują je **nukleony**: dodatnie **protony** (liczba atomowa $Z$ określająca pierwiastek) oraz obojętne **neutrony** ($N = A - Z$).
- **Izotopy** to odmiany tego samego pierwiastka o jednakowej liczbie protonów $Z$, lecz różnej liczbie neutronów $N$ (np. ${}^1_1\text{H}$, ${}^2_1\text{H}$, ${}^3_1\text{H}$ albo ${}^{12}_{\ 6}\text{C}$ i ${}^{14}_{\ 6}\text{C}$).
- Promieniowanie jądrowe występuje głównie jako cząstki **$\alpha$** (jądra helu, silnie jonizujące, zatrzymuje papier), **$\beta^-$** (szybkie elektrony, zatrzymuje cienkie aluminium) oraz fotony **$\gamma$** (fale elektromagnetyczne, osłabia gruby ołów lub beton).
- W każdym równaniu rozpadu jądrowego zachowana jest łączna **liczba nukleonów ($A$)** oraz całkowity **ładunek elektryczny ($Z$)**; w rozpadzie $\alpha$ wartości maleją o $(4, 2)$, w rozpadzie $\beta^-$ wartość $A$ nie zmienia się, a $Z$ rośnie o $1$.
- Małe dawki **naturalnego promieniowania tła** towarzyszą nam na co dzień; przed dużymi dawkami chronią trzy zasady ochrony radiologicznej: **czas, odległość i osłona**.
