---
title: 'Siła elektromotoryczna, opór wewnętrzny źródła, moc i sieć domowa'
requirements: ["VIII.7", "VIII.8", "VIII.9", "VIII.11", "VIII.15.b"]
minutes: 50
status: recenzja
goals:
  - zastosujesz prawo Ohma dla całego obwodu z uwzględnieniem siły elektromotorycznej oraz oporu wewnętrznego źródła i odczytasz te parametry z wykresu U(I),
  - wyznaczysz ciepło Joule'a–Lenza, bilans mocy oraz sprawność źródła i przeprowadzisz algebraiczny dowód warunku maksymalnej mocy użytecznej (R = r_w),
  - obliczysz opór i rzeczywistą moc odbiorników z ich danych znamionowych w połączeniu równoległym i szeregowym,
  - wyjaśnisz budowę domowej sieci elektrycznej (L, N, PE) oraz odmienne zadania wyłącznika nadprądowego i różnicowoprądowego (RCD).
keywords: [siła elektromotoryczna, opór wewnętrzny, prawo Ohma dla całego obwodu, prąd zwarcia, ciepło Joule'a–Lenza, sprawność źródła, maksymalna moc użyteczna, dane znamionowe, przewód PE, wyłącznik RCD]
---

## Dlaczego światła w samochodzie przygasają podczas uruchamiania silnika?

Zimą wsiadasz do samochodu, włączasz światła mijania – świecą jasno i równo. Gdy jednak przekręcasz kluczyk w stacyjce, rozrusznik zaczyna kręcić silnikiem, a reflektory w tej samej sekundzie wyraźnie przygasają, by po chwili znów odzyskać pełną jasność. Akumulator ma przecież tabliczkowe $12\ \text{V}$, a reflektory są podłączone równolegle do rozrusznika, więc wydawałoby się, że oba odbiorniki powinny dostawać niezmienne $12\ \text{V}$.

Dlaczego napięcie na zaciskach akumulatora spadło w chwili rozruchu? Ponieważ żadne rzeczywiste źródło napięcia nie jest idealne – elektrolit i płyty wewnątrz akumulatora stawiają prądowi **opór wewnętrzny $r_w$**. Gdy rozrusznik pobiera potężny prąd rzędu kilkuset amperów, część energii każdego kulomba tracona jest w postaci ciepła już wewnątrz samego akumulatora, zanim ładunek w ogóle opuści jego zaciski. W tej lekcji opiszemy rzeczywiste źródło prądu, zbadamy łączenie ogniw szeregowo, udowodnimy warunek przekazywania maksymalnej mocy do odbiornika oraz przeanalizujemy moc urządzeń i zabezpieczenia w domowej instalacji elektrycznej.

```recap
title: Zanim zaczniesz – odśwież moc prądu, łączenie ogniw i instalację domową
prompt: Rozwiń odpowiednią kartę, jeśli chcesz przypomnieć sobie podstawowe wiadomości o ogniwach, energii elektrycznej lub zasadach bezpieczeństwa w sieci domowej.
tabs:
  - label: Ogniwa szeregowo
    text: 'Gdy łączymy ogniwa szeregowo zgodnie („$+$” jednego z „$-$” następnego), ich napięcia dodają się. Odwrócenie jednego ogniwa powoduje, że jego napięcie odejmuje się od sumy pozostałych.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/ogniwa-szeregowo-i-prawo-kirchhoffa
    linkLabel: Otwórz lekcję o szeregowym łączeniu ogniw
  - label: Moc i kilowatogodziny
    text: 'Moc prądu elektrycznego wynosi $P = UI\ [\text{W}]$, a energia elektryczna $E = P t\ [\text{J}]$. W rachunkach za prąd stosujemy jednostkę kilowatogodzinę: $1\ \text{kWh} = 1000\ \text{W} \cdot 3600\ \text{s} = 3{,}6\ \text{MJ}$.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o mocy i energii elektrycznej
  - label: Domowa sieć elektryczna
    text: 'Gniazdka w domu są połączone równolegle pod skutecznym napięciem $230\ \text{V}$. Przewód fazowy (L), neutralny (N) oraz ochronny (PE) wraz z bezpiecznikami chronią instalację i człowieka.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iv-3
    linkLabel: Otwórz lekcję o domowej sieci elektrycznej
  - label: Prawo Ohma
    text: 'Dla opornika omowego $U = I R$. W tej lekcji rozszerzymy ten związek na cały obwód zamknięty zawierający również opór wewnętrzny źródła $r_w$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/prawo-ohma-charakterystyki-iu-i-dioda
    linkLabel: Otwórz lekcję o prawie Ohma
```

## Siła elektromotoryczna, opór wewnętrzny i charakterystyka U(I) źródła

W obwodzie zewnętrznym ładunki dodatnie (umowny kierunek prądu) płyną samoistnie od wyższego potencjału (biegun „$+$”) do niższego (biegun „$-$”), oddając swoją energię w opornikach i żarówkach – dokładnie tak jak woda spływająca z góry w dół. Aby jednak prąd mógł krążyć w sposób ciągły, **wewnątrz źródła** musi działać „pompa” wnosząca ładunki z powrotem pod górę, od bieguna „$-$” do bieguna „$+$” wbrew siłom elektrostatycznym.

Tę pracę wykonują **siły nieelektrostatyczne** (np. reakcje chemiczne w ogniwie lub siła Lorentza w prądnicy). Wielkością mierzącą energię, jaką te siły dostarczają każdemu kulombowi ładunku podczas jednego przejścia przez źródło, jest **siła elektromotoryczna (SEM)** oznaczana symbolem $\mathcal{E}$. Mimo historycznej nazwy „siła”, SEM **nie jest siłą w niutonach** – jest pracą na jednostkę ładunku, więc jej jednostką jest wolt ($\text{V} = \text{J/C}$)!

Jednocześnie wnętrze każdego rzeczywistego ogniwa (elektrolit, elektrody, styki) stawia płynącym ładunkom **opór wewnętrzny $r_w$**. Dlatego w modelu rzeczywistego źródła traktujemy je jako idealną pompę o SEM równej $\mathcal{E}$ połączoną **szeregowo** z opornikiem $r_w$.

```callout
kind: definicja
title: Siła elektromotoryczna, prawo Ohma dla całego obwodu i napięcie na zaciskach
text: |
  1. **Siła elektromotoryczna (SEM)** źródła to stosunek pracy $W_{\text{nieel}}$ wykonanej przez siły nieelektrostatyczne wewnątrz źródła do przeniesionego ładunku $q$:

  $$
  \mathcal{E} = \frac{W_{\text{nieel}}}{q} \qquad [\mathcal{E}] = 1\ \frac{\text{J}}{\text{C}} = 1\ \text{V}
  $$

  2. **Prawo Ohma dla całego obwodu** zawierającego źródło $(\mathcal{E}, r_w)$ oraz opór zewnętrzny $R$: całkowity opór pętli wynosi $R + r_w$, więc natężenie prądu określa wzór:

  $$
  I = \frac{\mathcal{E}}{R + r_w} \qquad \Longleftrightarrow \qquad \mathcal{E} = I R + I r_w
  $$

  3. **Napięcie na zaciskach obciążonego źródła $U$** jest równe spadkowi napięcia na odbiorniku zewnętrznym ($U = I R$). Podstawiając $I R = \mathcal{E} - I r_w$, otrzymujemy kluczową zależność liniową $U(I)$:

  $$
  U(I) = \mathcal{E} - I\,r_w
  $$
```

Przyjrzyj się uważnie równaniu $U(I) = -r_w \cdot I + \mathcal{E}$ – ma ono dokładnie postać równania linii prostej $y = ax + b$! Dzięki temu z wykresu napięcia na zaciskach $U$ w funkcji natężenia prądu $I$ możemy od razu odczytać wszystkie trzy parametry źródła:
- **Bieg jałowy ($I = 0$, obwód otwarty lub pomiar idealnym woltomierzem):** punkt przecięcia prostej z osią pionową $U$ daje dokładnie siłę elektromotoryczną **$U(0) = \mathcal{E}$**.
- **Nachylenie prostej:** współczynnik kierunkowy wynosi **$a = \frac{\Delta U}{\Delta I} = -r_w$** (jest ujemny – im większy prąd pobieramy ze źródła, tym niższe napięcie na jego zaciskach!). Im mniejszy opór wewnętrzny $r_w$ ma akumulator, tym bardziej płaski jest jego wykres $U(I)$ i tym lepiej „trzyma napięcie” pod obciążeniem.
- **Stan zwarcia ($R = 0$, czyli $U = 0$):** punkt przecięcia prostej z osią poziomą $I$ wyznacza największy możliwy prąd, jaki źródło może oddać przy bezpośrednim połączeniu biegunów drutem bez oporu – **prąd zwarcia**:

$$
I_{\text{zw}} = \frac{\mathcal{E}}{r_w}
$$

```recap
title: Równanie prostej i rozwiązywanie układów równań liniowych
prompt: 'Rozwiń kartę, jeśli chcesz przypomnieć sobie znaczenie współczynników $a$ i $b$ w równaniu prostej albo metodę rozwiązywania układu dwóch równań.'
tabs:
  - label: Równanie prostej y = ax + b
    text: 'Dla prostej $U(I) = -r_w I + \mathcal{E}$ wyraz wolny $b = \mathcal{E}$ to punkt przecięcia z osią pionową, a ujemny współczynnik kierunkowy $a = -r_w$ oznacza, że funkcja maleje o $r_w$ woltów na każdy amper przyrostu prądu.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Otwórz lekcję o równaniu prostej
  - label: Układ dwóch równań liniowych
    text: 'Aby wyznaczyć dwie niewiadome ($\mathcal{E}$ oraz $r_w$) z dwóch pomiarów $(I_1, U_1)$ i $(I_2, U_2)$, zapisujemy dwa równania i odejmujemy je stronami – wtedy niewiadoma $\mathcal{E}$ znika od razu!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o układach równań
```

### Przykład 1: Wyznaczanie SEM i oporu wewnętrznego baterii z dwóch pomiarów

```derivation
title: 'Przykład 1: Wyznaczenie SEM, oporu wewnętrznego i prądu zwarcia baterii'
intro: 'Podczas badania płaskiej baterii zmierzono napięcie na jej zaciskach przy dwóch różnych obciążeniach. Gdy z baterii płynął prąd $I_1 = 0{,}50\ \text{A}$, woltomierz wskazał $U_1 = 4{,}20\ \text{V}$. Po zmniejszeniu oporu zewnętrznego prąd wzrósł do $I_2 = 1{,}50\ \text{A}$, a napięcie na zaciskach spadło do $U_2 = 3{,}60\ \text{V}$. Wyznacz siłę elektromotoryczną $\mathcal{E}$, opór wewnętrzny $r_w$ oraz prąd zwarcia $I_{\text{zw}}$ tej baterii.'
task: '\begin{gathered}(I_1 = 0{,}50\ \text{A},\; U_1 = 4{,}20\ \text{V}),\quad (I_2 = 1{,}50\ \text{A},\; U_2 = 3{,}60\ \text{V}) \\ \implies \mathcal{E},\; r_w,\; I_{\text{zw}} =\;?\end{gathered}'
idea: 'Dla obu stanów pracy baterii spełnione jest równanie $U = \mathcal{E} - I r_w$. Zapisujemy układ dwóch równań z niewiadomymi $\mathcal{E}$ i $r_w$, odejmujemy je stronami, aby wyeliminować $\mathcal{E}$ i obliczyć $r_w$, a potem wyznaczamy $\mathcal{E}$ i $I_{\text{zw}} = \frac{\mathcal{E}}{r_w}$.'
steps:
  - label: 'Układ równań dla dwóch punktów charakterystyki U(I)'
    eq: '\begin{gathered}U_1 = \mathcal{E} - I_1 r_w \\ U_2 = \mathcal{E} - I_2 r_w\end{gathered}'
    op: 'Odejmujemy drugie równanie stronami od pierwszego: $U_1 - U_2 = (\mathcal{E} - I_1 r_w) - (\mathcal{E} - I_2 r_w)$'
    why: 'Niewiadoma $\mathcal{E}$ redukuje się natychmiast i zostaje jedno równanie z samym $r_w$.'
  - eq: 'U_1 - U_2 = (I_2 - I_1)\,r_w'
    op: 'Dzielimy obie strony przez $(I_2 - I_1)$ i podstawiamy dane liczbowe'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\text{A}} = \Omega$. Zauważ, że $r_w = -\frac{\Delta U}{\Delta I}$ to po prostu minus nachylenie prostej $U(I)$!'
  - eq: '\begin{gathered}r_w = \frac{U_1 - U_2}{I_2 - I_1} \\ = \frac{4{,}20\ \text{V} - 3{,}60\ \text{V}}{1{,}50\ \text{A} - 0{,}50\ \text{A}} = \frac{0{,}60\ \text{V}}{1{,}00\ \text{A}} = 0{,}60\ \Omega\end{gathered}'
    op: 'Wyznaczamy $\mathcal{E} = U_1 + I_1 r_w$ z pierwszego równania układu i podstawiamy $r_w = 0{,}60\ \Omega$'
    why: 'Sprawdzimy od razu wynik w drugim równaniu: $3{,}60 + 1{,}50 \cdot 0{,}60 = 3{,}60 + 0{,}90 = 4{,}50\ \text{V}$ – pełna zgodność!'
  - eq: '\mathcal{E} = 4{,}20\ \text{V} + 0{,}50\ \text{A} \cdot 0{,}60\ \Omega = 4{,}50\ \text{V}'
    op: 'Zapisujemy wzór na prąd zwarcia $I_{\text{zw}} = \frac{\mathcal{E}}{r_w}$ i podstawiamy wyznaczone wartości $\mathcal{E} = 4{,}50\ \text{V}$ oraz $r_w = 0{,}60\ \Omega$'
    why: 'Przy zwarciu ($R = 0$) prąd ogranicza wyłącznie opór wewnętrzny baterii.'
  - eq: 'I_{\text{zw}} = \frac{\mathcal{E}}{r_w} = \frac{4{,}50\ \text{V}}{0{,}60\ \Omega}'
    op: 'Wykonujemy dzielenie ($7{,}5\ \text{A}$) i zestawiamy wszystkie trzy wyznaczone parametry baterii'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\Omega} = \text{A}$. Otrzymane wartości są typowe dla płaskiej baterii $4{,}5\ \text{V}$ złożonej z trzech ogniw $1{,}5\ \text{V}$.'
final: '\mathcal{E} = 4{,}50\ \text{V}, \quad r_w = 0{,}60\ \Omega, \quad I_{\text{zw}} = 7{,}5\ \text{A}'
result: 'Siła elektromotoryczna baterii wynosi $4{,}50\ \text{V}$, jej opór wewnętrzny to $0{,}60\ \Omega$, a maksymalny prąd zwarcia sięga $7{,}5\ \text{A}$.'
```

### Łączenie ogniw szeregowo – „schody energii” i pułapka odwróconego ogniwa

Zastanówmy się, co dzieje się z energią jednego kulomba ładunku, gdy w pilocie albo latarce łączymy szeregowo kilka baterii $1{,}5\ \text{V}$. Jeśli wszystkie ogniwa są ułożone **zgodnie** (biegun „$+$” jednego dotyka bieguna „$-$” kolejnego), każde ogniwo podnosi energię każdego kulomba o kolejny stopień – wypadkowa SEM jest sumą sił elektromotorycznych: $\mathcal{E}_z = \mathcal{E}_1 + \mathcal{E}_2 + \dots + \mathcal{E}_n$. Jeśli jedno ogniwo włożymy **przeciwstawnie** (odwrotnie), ładunek przechodząc przez nie traci energię, więc jego SEM wchodzi do sumy ze **znakiem minus**.

Prześledź tę „drabinę potencjału” w interaktywnej symulacji!

```scene
experiment: 'Porównaj napięcia przy różnej liczbie ogniw połączonych szeregowo. Jaką energię może otrzymać jeden kulomb ładunku?'
model: fizyka/ogniwa-szeregowo
title: Schody energii
caption: 'Ogniwa 1,5 V połączone szeregowo. Kliknięcie ogniwa je odwraca. Wykres pod obwodem pokazuje, ile energii ma każdy kulomb ładunku w kolejnych miejscach obwodu. Model: opór wewnętrzny ogniw pomijamy, żarówka ma stały opór 15 Ω.'
height: 490
controls:
  - { id: liczba, label: Liczba ogniw, type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: zarowka, label: Żarówka, type: toggle, value: false }
steps:
  - title: Jedno ogniwo
    text: 'Woltomierz pokazuje $1{,}50\ \text{V}$. Na wykresie pod spodem jeden stopień: każdy kulomb, który przechodzi przez ogniwo od bieguna „−” do „+”, zyskuje $1{,}5\ \text{J}$.'
    focus: schody
    state: { liczba: 1, odwrocone: "", zarowka: false, schody: true }
  - title: Trzy ogniwa w rzędzie
    text: 'Biegun „+” każdego ogniwa dotyka bieguna „−” następnego. Ten sam ładunek przechodzi przez wszystkie trzy i w każdym zyskuje $1{,}5\ \text{J}$. Razem: $4{,}5\ \text{J}$ na kulomb, czyli $4{,}5\ \text{V}$.'
    focus: suma
    state: { liczba: 3, odwrocone: "", zarowka: false, schody: true }
  - title: Energia trafia do żarówki
    text: 'Dołączamy żarówkę. Ładunek, który zyskał w ogniwach $4{,}5\ \text{J}$ na kulomb, oddaje dokładnie tyle samo w żarówce. Kliknij „puść ładunek” i obserwuj, jak wspina się po schodach w ogniwach i schodzi w żarówce.'
    focus: zarowka
    state: { liczba: 3, odwrocone: "", zarowka: true, schody: true }
  - title: Jedno ogniwo odwrócone
    text: 'Środkowe ogniwo włożono odwrotnie. Przechodząc przez nie, ładunek **traci** $1{,}5\ \text{J}$ na kulomb – schodek prowadzi w dół. Napięcie zestawu: $1{,}5\ \text{V} - 1{,}5\ \text{V} + 1{,}5\ \text{V} = 1{,}5\ \text{V}$. Dlatego pilot z jedną baterią włożoną odwrotnie zwykle nie działa.'
    focus: ogniwo
    state: { liczba: 3, odwrocone: "2", zarowka: true, schody: true }
  - title: Za dużo napięcia
    text: 'Cztery ogniwa dają $6\ \text{V}$. Żarówka przeznaczona na $4{,}5\ \text{V}$ dostaje więcej energii, niż powinna – świeci jaśniej, ale szybko się przepali.'
    focus: zarowka
    state: { liczba: 4, odwrocone: "", zarowka: true, schody: true }
  - title: Twoja kolej
    text: 'Ustaw cztery ogniwa i odwracaj je kliknięciem. Przewiduj odczyt woltomierza, zanim spojrzysz na wynik.'
    state: { liczba: 4, odwrocone: "", zarowka: false, schody: true }
parts:
  - id: ogniwo
    name: Ogniwa
    text: 'Każde ma napięcie $1{,}5\ \text{V}$. Kliknięcie odwraca ogniwo – zamienia miejscami jego bieguny.'
  - id: woltomierz
    name: Woltomierz
    text: 'Jego sondy dotykają skrajnych zacisków zestawu. Woltomierz pokazuje napięcie całego zestawu ze znakiem.'
  - id: suma
    name: Zapis dodawania
    text: 'Napięcia ogniw dodajemy z uwzględnieniem kierunku: odwrócone ogniwo wchodzi do sumy z minusem.'
  - id: zarowka
    name: Żarówka
    text: 'Przeznaczona na $4{,}5\ \text{V}$ i $0{,}3\ \text{A}$. Ładunek oddaje jej całą energię, którą zyskał w ogniwach.'
  - id: schody
    name: Schody energii
    text: 'Energia przypadająca na $1\ \text{C}$ ładunku w kolejnych miejscach obwodu. Ogniwo to stopień w górę, odbiornik – zejście w dół.'
  - id: ladunek
    name: Ładunek 1 C
    text: 'Umowny ładunek dodatni okrąża obwód w kierunku umownym prądu. Elektrony płyną w przeciwną stronę.'
```

```callout
kind: uwaga
title: Kluczowa pułapka przy odwróconym ogniwie – co dzieje się z oporem wewnętrznym?
text: |
  Gdy w szeregu $n$ ogniw odwrócisz jedno ogniwo, jego **SEM odejmuje się**, ale jego **opór wewnętrzny $r_w$ NADAL SIĘ DODAJE**! Prąd musi przecież przepłynąć przez elektrolit tego odwróconego ogniwa tak samo jak przez pozostałe:

  $$
  \mathcal{E}_z = \mathcal{E}_1 + \mathcal{E}_2 - \mathcal{E}_3, \qquad \text{natomiast} \qquad r_{w,z} = r_{w,1} + r_{w,2} + r_{w,3}
  $$
```

```callout
kind: doswiadczenie
title: 'Doświadczenie: Badanie dodawania napięć ogniw połączonych szeregowo'
text: |
  - **Cel:** doświadczalne sprawdzenie reguły dodawania i odejmowania sił elektromotorycznych ogniw połączonych szeregowo (zgodnie i przeciwstawnie).
  - **Układ pomiarowy:** trzy jednakowe ogniwa alkaliczne AA $1{,}5\ \text{V}$ w koszyczkach z wyprowadzeniami, woltomierz cyfrowy o dużym oporze wewnętrznym (rozdzielczość $0{,}01\ \text{V}$), opcjonalnie żarówka $4{,}5\ \text{V}$ i przewody połączeniowe.
  - **Zmienne:** niezależna – liczba ogniw ($1, 2, 3$) oraz sposób ich ułożenia (zgodny lub z jednym ogniwem odwróconym); zależna – napięcie na zaciskach zestawu $U$ zmierzone woltomierzem (na biegu jałowym $U \approx \mathcal{E}_z$).
  - **Przebieg i BHP:** zmierz najpierw SEM każdego ogniwa z osobna ($\mathcal{E}_1, \mathcal{E}_2, \mathcal{E}_3$ – świeże ogniwo daje zwykle ok. $1{,}55\text{–}1{,}60\ \text{V}$). Następnie połącz szeregowo kolejno 2 i 3 ogniwa zgodnie („$+$” do „$-$”) i zapisz wskazania woltomierza. W kolejnym kroku odwróć środkowe ogniwo (połączenie przeciwstawne: „$+$” do „$+$” oraz „$-$” do „$-$”) i zmierz napięcie skrajnych zacisków. **BHP:** nigdy nie zwieraj biegunów zestawu ogniw samym przewodem ani amperomierzem – ogniwa szybko się rozgrzewają i mogą ulec rozszczelnieniu!
  - **Opracowanie wyników i wniosek:** w granicach rozdzielczości woltomierza dla połączenia zgodnego otrzymujemy $\mathcal{E}_z = \mathcal{E}_1 + \mathcal{E}_2 + \mathcal{E}_3 \approx 4{,}5\ \text{V}$, a po odwróceniu jednego ogniwa $\mathcal{E}_z = \mathcal{E}_1 - \mathcal{E}_2 + \mathcal{E}_3 \approx 1{,}5\ \text{V}$. Po dołączeniu żarówki napięcie na zaciskach spada nieco poniżej zmierzonej SEM właśnie wskutek sumarycznego oporu wewnętrznego $r_{w,z} = r_{w,1} + r_{w,2} + r_{w,3}$.
```

## Ciepło Joule'a–Lenza, bilans mocy i maksymalna moc użyteczna

Gdy przez opornik $R$ płynie prąd $I$, dryfujące elektrony zderzają się nieustannie z jonami sieci krystalicznej i przekazują im swoją energię kinetyczną, zwiększając energię wewnętrzną przewodnika. W czystym oporniku (grzałce, żarniku) cała praca prądu elektrycznego zamienia się w ciepło – zjawisko to opisuje **prawo Joule'a–Lenza**.

```callout
kind: definicja
title: 'Prawo Joule''a–Lenza, bilans mocy i sprawność źródła'
text: |
  1. **Moc i ciepło wydzielone na oporniku $R$ w czasie $t$ (prawo Joule'a–Lenza):** korzystając z $P = U I$ oraz prawa Ohma $U = I R$, otrzymujemy trzy równoważne wzory (wybieraj ten, w którym występuje wielkość stała w Twoim obwodzie!):

  $$
  P = U I = I^2 R = \frac{U^2}{R}, \qquad Q = P\,t = U I t = I^2 R t = \frac{U^2}{R}\,t
  $$

  2. **Bilans mocy w pełnym obwodzie:** mnożąc równanie $\mathcal{E} = I R + I r_w$ obustronnie przez $I$, dostajemy zasadę zachowania energii w jednostce czasu:

  $$
  \underbrace{\mathcal{E}\,I}_{P_{\text{całk}}} = \underbrace{I^2 R}_{P_u} + \underbrace{I^2 r_w}_{P_{\text{str}}}
  $$

  gdzie $P_{\text{całk}} = \mathcal{E} I$ to moc całkowita wytwarzana przez źródło, $P_u = U I = I^2 R$ to **moc użyteczna** wydzielana w odbiorniku zewnętrznym, a $P_{\text{str}} = I^2 r_w$ to moc tracona na nagrzewanie wnętrza źródła.

  3. **Sprawność źródła prądu $\eta$** to stosunek mocy użytecznej do mocy całkowitej:

  $$
  \eta = \frac{P_u}{P_{\text{całk}}} = \frac{I^2 R}{I^2 (R + r_w)} = \frac{R}{R + r_w} = \frac{U}{\mathcal{E}}
  $$
```

### Kiedy odbiornik dostaje największą moc? Twierdzenie o dopasowaniu oporu

Wyobraź sobie, że masz dane źródło o stałych parametrach $\mathcal{E}$ i $r_w$ (np. wzmacniacz audio i głośnik albo ogniwo słoneczne) i możesz swobodnie dobierać opór zewnętrzny $R$. Zauważ ciekawy paradoks na dwóch skrajach:
- Gdy $R \to 0$ (zwarcie), prąd jest maksymalny, ale opór odbiornika dąży do zera, więc moc użyteczna $P_u = I^2 R \to 0$ (cała moc grzeje źródło!).
- Gdy $R \to \infty$ (obwód otwarty), sprawność $\eta = \frac{R}{R + r_w} \to 100\%$, ale prąd $I \to 0$, więc moc użyteczna $P_u = I^2 R \to 0$!

Pomiędzy $0$ a $\infty$ musi więc istnieć optymalny opór $R$, dla którego moc $P_u$ osiąga **maksimum**. Możemy go wyznaczyć bez rachunku różniczkowego – za pomocą genialnej sztuczki algebraicznej ze zwijaniem do kwadratu!

```recap
title: Zwijanie do kwadratu w dowodach nierówności
prompt: Rozwiń kartę, jeśli chcesz odświeżyć zasadę, że kwadrat każdej liczby rzeczywistej jest nieujemny i kiedy zamienia się w zero.
tabs:
  - label: 'Kwadrat różnicy ≥ 0'
    text: 'Dla dowolnych dodatnich liczb $a, b$ zachodzi $(\sqrt{a} - \sqrt{b})^2 \ge 0$, co po rozpisaniu daje $a - 2\sqrt{ab} + b \ge 0$, czyli $a + b \ge 2\sqrt{ab}$. Równość zachodzi wtedy i tylko wtedy, gdy $a = b$.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/dowodzenie-nierownosci-algebraicznych
    linkLabel: Otwórz lekcję o dowodzeniu nierówności algebraicznych
  - label: Wzory skróconego mnożenia
    text: 'Kwadrat różnicy spełnia $(x - y)^2 = x^2 - 2xy + y^2$, a kwadrat sumy $(x + y)^2 = x^2 + 2xy + y^2$. Stąd $(x + y)^2 - 4xy = (x - y)^2 \ge 0$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
```

### Przykład 2: Algebraiczny dowód maksimum mocy użytecznej i obliczenia dla źródła

```derivation
prediction:
  question: 'Gdy obciążenie ma opór równy wewnętrznemu, odbiera największą moc. Jaka część mocy źródła do niego trafia?'
  choices:
    - label: 'Cała'
      correct: false
      feedback: 'Na oporze wewnętrznym także wydziela się ciepło. Zapisz sprawność jako $R/(R+r)$ i podstaw warunek maksymalnej mocy.'
    - label: 'Połowa'
      correct: true
      feedback: 'Przez oba opory płynie ten sam prąd. Przy $R=r$ obie moce $I^2R$ i $I^2r$ są równe, więc sprawność wynosi 50%.'
title: 'Przykład 2: Dowód twierdzenia o maksymalnej mocy użytecznej (R = r_w) i przykład liczbowy'
intro: 'Udowodnij algebraicznie, że moc użyteczna $P_u$ wydzielana na oporniku zewnętrznym $R$ zasilanym ze źródła o sile elektromotorycznej $\mathcal{E}$ i oporze wewnętrznym $r_w$ osiąga maksimum dla $R = r_w$, a następnie oblicz $P_{\max}$, prąd $I$ oraz sprawność $\eta$ dla źródła o $\mathcal{E} = 12{,}0\ \text{V}$ i $r_w = 2{,}0\ \Omega$.'
parts:
  - label: 'a) Dowód algebraiczny warunku R = r_w i wzoru na P_max'
    task: 'P_u(R) = I^2 R = \frac{\mathcal{E}^2 R}{(R + r_w)^2} \implies \text{wykaż, że } P_u \le \frac{\mathcal{E}^2}{4 r_w}'
    idea: 'Ponieważ $R > 0$ i $r_w > 0$, korzystamy z nieujemności kwadratu różnicy $(\sqrt{R} - \sqrt{r_w})^2 \ge 0$, aby oszacować z dołu mianownik $(R + r_w)^2$ w wyrażeniu na moc $P_u$.'
    steps:
      - label: 'Zapis mocy użytecznej jako funkcji oporu R'
        eq: 'P_u = I^2 R = \left(\frac{\mathcal{E}}{R + r_w}\right)^2 R = \frac{\mathcal{E}^2 R}{(R + r_w)^2}'
        op: 'Zapisujemy dla $R > 0$ i $r_w > 0$ nierówność wynikającą z nieujemności kwadratu $(\sqrt{R} - \sqrt{r_w})^2 \ge 0$'
        why: 'Szukamy dolnego ograniczenia dla dodatniego mianownika $(R + r_w)^2$.'
      - eq: '(\sqrt{R} - \sqrt{r_w})^2 \ge 0 \iff R - 2\sqrt{R\,r_w} + r_w \ge 0'
        op: 'Przenosimy $-2\sqrt{R\,r_w}$ na prawą stronę i podnosimy obie dodatnie strony do kwadratu'
        why: 'Ponieważ $R + r_w > 0$ oraz $2\sqrt{R\,r_w} > 0$, podniesienie do kwadratu zachowuje zwrot nierówności.'
      - eq: 'R + r_w \ge 2\sqrt{R\,r_w} \implies (R + r_w)^2 \ge 4\,R\,r_w'
        op: 'Wstawiamy nierówność $(R + r_w)^2 \ge 4 R r_w$ do mianownika wzoru na moc użyteczną $P_u$'
        why: 'Zmniejszenie dodatniego mianownika zwiększa (lub zachowuje) wartość całego ułamka.'
      - eq: 'P_u = \frac{\mathcal{E}^2 R}{(R + r_w)^2} \le \frac{\mathcal{E}^2 R}{4\,R\,r_w} = \frac{\mathcal{E}^2}{4\,r_w}'
        op: 'Sprawdzamy, kiedy zachodzi równość: $(\sqrt{R} - \sqrt{r_w})^2 = 0 \iff \sqrt{R} = \sqrt{r_w} \iff R = r_w$'
        why: 'Dla $R = r_w$ moc użyteczna osiąga globalne maksimum, a sprawność źródła wynosi wtedy $\eta = \frac{r_w}{r_w + r_w} = 50\%$.'
    final: 'P_{\max} = \frac{\mathcal{E}^2}{4\,r_w}\quad \text{dla}\quad R = r_w\quad (\eta = 50\%)'
  - label: 'b) Obliczenie maksymalnej mocy, prądu i sprawności dla konkretnego źródła'
    task: '\mathcal{E} = 12{,}0\ \text{V},\; r_w = 2{,}0\ \Omega \implies R_{\text{opt}},\; P_{\max},\; I,\; \eta =\;?'
    idea: 'Korzystamy wprost z udowodnionego warunku $R_{\text{opt}} = r_w$, obliczamy $P_{\max} = \frac{\mathcal{E}^2}{4 r_w}$ oraz prąd $I = \frac{\mathcal{E}}{R_{\text{opt}} + r_w}$ i sprawdzamy jednostki SI.'
    steps:
      - eq: '\begin{gathered}R_{\text{opt}} = r_w = 2{,}0\ \Omega \\ P_{\max} = \frac{\mathcal{E}^2}{4\,r_w}, \qquad I = \frac{\mathcal{E}}{R_{\text{opt}} + r_w}\end{gathered}'
        op: 'Podstawiamy $\mathcal{E} = 12{,}0\ \text{V}$ oraz $R_{\text{opt}} = r_w = 2{,}0\ \Omega$ do obu wzorów'
        why: 'Kontrola jednostek: $\frac{\text{V}^2}{\Omega} = \text{W}$ oraz $\frac{\text{V}}{\Omega} = \text{A}$.'
      - eq: '\begin{gathered}P_{\max} = \frac{(12{,}0\ \text{V})^2}{4 \cdot 2{,}0\ \Omega} = \frac{144\ \text{V}^2}{8{,}0\ \Omega} = 18{,}0\ \text{W} \\ I = \frac{12{,}0\ \text{V}}{2{,}0\ \Omega + 2{,}0\ \Omega} = 3{,}0\ \text{A}\end{gathered}'
        op: 'Obliczamy sprawność źródła $\eta = \frac{R_{\text{opt}}}{R_{\text{opt}} + r_w} = \frac{2{,}0\ \Omega}{4{,}0\ \Omega} = 50\%$ i zestawiamy wyniki'
        why: 'W stanie dopasowania dokładnie połowa mocy źródła ($18{,}0\ \text{W}$) trafia do odbiornika, a druga połowa ($18{,}0\ \text{W}$) grzeje samo źródło!'
    final: 'R_{\text{opt}} = 2{,}0\ \Omega,\quad P_{\max} = 18{,}0\ \text{W},\quad I = 3{,}0\ \text{A},\quad \eta = 50\%'
result: 'Maksymalną moc użyteczną $P_{\max} = \frac{\mathcal{E}^2}{4 r_w}$ odbiornik pobiera przy dopasowaniu $R = r_w$, ale dzieje się to kosztem sprawności wynoszącej zaledwie $50\%$. W energetyce (elektrownie i sieci przesyłowe) dążymy do $R \gg r_w$, aby sprawność zbliżała się do $100\%$, natomiast dopasowanie $R = r_w$ stosuje się w elektronice sygnałowej (np. między wzmacniaczem a głośnikiem lub anteną).'
```

```scene
experiment: 'Znajdź dwa opory o podobnej mocy na odbiorniku, po przeciwnych stronach maksimum. Porównaj straty wewnątrz źródła.'
model: fizyka/moc-zrodla
title: 'Kiedy odbiornik dostaje największą moc?'
caption: 'Model źródła o SEM 12 V i oporze wewnętrznym r = 2 Ω. Badaj moc na zewnętrznym oporniku R. Napięcie na zaciskach zmienia się razem z natężeniem.'
height: 434
start: steps
controls:
  - { id: 'opor', label: 'Opór odbiornika', type: 'slider', min: 0.5, max: 10, step: 0.25, unit: 'Ω', value: 8 }
steps:
  - title: 'Duży opór'
    text: 'Zmniejszaj opór. Obserwuj, jak rośnie prąd i jak spada napięcie na zaciskach.'
    state: { opor: 8 }
  - title: 'Dopasowanie'
    text: 'Przy R = r napięcie zaciskowe jest równe połowie SEM. Moc odbiornika osiąga maksimum, a sprawność wynosi 50%.'
    state: { opor: 2 }
  - title: 'Jeszcze większy prąd'
    text: 'Porównaj moc z pierwszą próbą. Przy większym prądzie rosną straty wewnątrz źródła.'
    state: { opor: 0.5 }
```

## Dane znamionowe odbiorników i domowa sieć elektryczna

Na tabliczce znamionowej każdego urządzenia domowego widnieją dwie liczby – np. na czajniku `230 V / 2000 W`, a na tradycyjnej żarówce `230 V / 40 W`. Te liczby to **napięcie znamionowe $U_{\text{zn}}$** oraz **moc znamionowa $P_{\text{zn}}$**. Oznaczają one, że odbiornik wydziela moc $P_{\text{zn}}$ **wyłącznie wtedy, gdy podłączysz go do napięcia $U_{\text{zn}}$**!

Jeśli podłączysz urządzenie do innego napięcia (albo połączysz dwa urządzenia szeregowo), jego moc **ulegnie zmianie**, natomiast jego opór roboczy (w przybliżeniu stały dla danego zakresu temperatur) wyznaczymy bezpośrednio z tabliczki znamionowej:

$$
P_{\text{zn}} = \frac{U_{\text{zn}}^2}{R} \qquad \Longrightarrow \qquad R = \frac{U_{\text{zn}}^2}{P_{\text{zn}}}
$$

Zwróć uwagę na niezwykle ważny wniosek: spośród dwóch żarówek na to samo napięcie $230\ \text{V}$, żarówka o **mniejszej mocy znamionowej** (np. $40\ \text{W}$) ma **WIĘKSZY opór elektryczny** niż żarówka $100\ \text{W}$! Zobaczmy w Przykładzie 3, do jak zaskakującego efektu to prowadzi!

### Przykład 3: Dwie żarówki połączone równolegle kontra szeregowo

```derivation
title: 'Przykład 3: Która żarówka świeci jaśniej – 40 W czy 100 W – w połączeniu równoległym i szeregowym?'
intro: 'Dwie żarówki o danych znamionowych `230 V / 40 W` (żarówka 1) oraz `230 V / 100 W` (żarówka 2) podłączono do sieci o napięciu $U = 230\ \text{V}$: najpierw równolegle, a następnie szeregowo. Przyjmując uproszczony model stałych oporów równych ich oporom znamionowym, oblicz moc wydzielaną w każdej żarówce w obu połączeniach i wskaż, która świeci jaśniej.'
parts:
  - label: 'a) Wyznaczenie oporów znamionowych i połączenie równoległe'
    task: '\begin{gathered}U_{\text{zn}} = 230\ \text{V},\; P_{1,\text{zn}} = 40\ \text{W},\; P_{2,\text{zn}} = 100\ \text{W} \\ \implies R_1,\; R_2,\; P_{1,\text{równ}},\; P_{2,\text{równ}} =\;?\end{gathered}'
    idea: 'Wyznaczamy opory żarówek ze wzoru $R = \frac{U_{\text{zn}}^2}{P_{\text{zn}}}$. W połączeniu równoległym na każdej żarówce panuje pełne napięcie sieci $230\ \text{V}$, więc pracują one z mocami znamionowymi.'
    steps:
      - eq: 'R_1 = \frac{U_{\text{zn}}^2}{P_{1,\text{zn}}}, \qquad R_2 = \frac{U_{\text{zn}}^2}{P_{2,\text{zn}}}'
        op: 'Podstawiamy $U_{\text{zn}} = 230\ \text{V}$ ($230^2 = 52\,900\ \text{V}^2$) oraz $P_{1,\text{zn}} = 40\ \text{W}$, $P_{2,\text{zn}} = 100\ \text{W}$'
        why: 'Kontrola jednostek: $\frac{\text{V}^2}{\text{W}} = \Omega$.'
      - eq: '\begin{gathered}R_1 = \frac{52\,900\ \text{V}^2}{40\ \text{W}} = 1322{,}5\ \Omega \\ R_2 = \frac{52\,900\ \text{V}^2}{100\ \text{W}} = 529\ \Omega\end{gathered}'
        op: 'W połączeniu równoległym na obu żarówkach panuje pełne napięcie sieci $U = 230\ \text{V}$, więc obliczamy ich moce ze wzoru $P = \frac{U^2}{R}$'
        why: 'Żarówka $40\ \text{W}$ ma $2{,}5$ razy większy opór niż żarówka $100\ \text{W}$, dlatego przy stałym napięciu $U$ płynie przez nią $2{,}5$ razy mniejszy prąd.'
    final: '\begin{gathered}R_1 = 1322{,}5\ \Omega,\quad R_2 = 529\ \Omega \\ P_{1,\text{równ}} = 40\ \text{W},\quad P_{2,\text{równ}} = 100\ \text{W}\quad (\text{jaśniej świeci } 100\ \text{W})\end{gathered}'
  - label: 'b) Połączenie szeregowe pod napięciem 230 V'
    task: '\begin{gathered}R_1 = 1322{,}5\ \Omega,\; R_2 = 529\ \Omega,\; U = 230\ \text{V}\ (\text{szeregowo}) \\ \implies P_{1,\text{szer}},\; P_{2,\text{szer}} =\;?\end{gathered}'
    idea: 'W połączeniu szeregowym przez obie żarówki płynie TEN SAM prąd $I = \frac{U}{R_1 + R_2}$. Dlatego wybieramy wzór na moc $P = I^2 R$: im większy opór, tym WIĘKSZA moc!'
    steps:
      - eq: 'R_z = R_1 + R_2, \qquad I = \frac{U}{R_z}'
        op: 'Obliczamy opór zastępczy $R_z$ oraz wspólne natężenie prądu $I$'
        why: 'W gałęzi szeregowej bez rozgałęzień natężenie prądu jest jednakowe w każdym przekroju.'
      - eq: '\begin{gathered}R_z = 1322{,}5\ \Omega + 529\ \Omega = 1851{,}5\ \Omega \\ I = \frac{230\ \text{V}}{1851{,}5\ \Omega} \approx 0{,}1242\ \text{A}\end{gathered}'
        op: 'Podstawiamy niezaokrągloną wartość prądu $I = \frac{230\ \text{V}}{1851{,}5\ \Omega}$ oraz opory $R_1$ i $R_2$ do wzoru $P = I^2 R$'
        why: 'Użycie dokładnego ułamka zamiast zaokrąglonej liczby $0{,}1242\ \text{A}$ chroni przed podwójnym zaokrągleniem. Kontrola jednostek: $\text{A}^2 \cdot \Omega = \text{W}$.'
      - eq: '\begin{gathered}P_{1,\text{szer}} = \left(\frac{230\ \text{V}}{1851{,}5\ \Omega}\right)^2 \cdot 1322{,}5\ \Omega \\ P_{2,\text{szer}} = \left(\frac{230\ \text{V}}{1851{,}5\ \Omega}\right)^2 \cdot 529\ \Omega\end{gathered}'
        op: 'Obliczamy wartości liczbowe obu mocy (zaokrąglając dopiero wynik końcowy) i porównujemy je'
        why: 'Kontrola bilansu mocy: $P_{1,\text{szer}} + P_{2,\text{szer}} \approx 20{,}4\ \text{W} + 8{,}2\ \text{W} = 28{,}6\ \text{W} \approx U \cdot I = \frac{(230\ \text{V})^2}{1851{,}5\ \Omega}$.'
    final: 'P_{1,\text{szer}} \approx 20{,}4\ \text{W},\quad P_{2,\text{szer}} \approx 8{,}2\ \text{W}\quad (\text{jaśniej świeci } 40\ \text{W})'
result: 'Równolegle jaśniej świeci żarówka `100 W` (stałe $U \implies P = \frac{U^2}{R}$, mniejszy opór daje większą moc). Szeregowo role się odwracają: płynie przez nie ten sam prąd ($P = I^2 R$), więc żarówka `40 W` o $2{,}5$ razy większym oporze wydziela $2{,}5$ razy większą moc ($20{,}4\ \text{W}$ wobec $8{,}2\ \text{W}$) i świeci wyraźnie jaśniej!'
```

### Domowa sieć elektryczna i dwa niezależne zabezpieczenia

W mieszkaniu wszystkie gniazdka i punkty świetlne są połączone **równolegle** pod skutecznym napięciem przemiennym $U_{\text{sk}} = 230\ \text{V}$ ($50\ \text{Hz}$). Dzięki połączeniu równoległemu każde urządzenie dostaje pełne napięcie znamionowe $230\ \text{V}$ niezależnie od tego, ile innych sprzętów pracuje obok, a wyłączenie jednej lampy nie gasi reszty domu.

W nowoczesnej instalacji do każdego gniazdka z bolcem prowadzą **trzy przewody**:
- **L (fazowy – brązowy lub czarny):** względem ziemi ma napięcie skuteczne $230\ \text{V}$; dostarcza prąd do odbiornika.
- **N (neutralny – niebieski):** połączony z ziemią w stacji transformatorowej; zamyka obwód powrotny prądu roboczego.
- **PE (ochronny – żółto-zielony):** połączony z metalowym bolcem w gniazdku i metalową obudową urządzeń (pralki, zmywarki, lodówki). Nie jest drogą powrotną prądu roboczego. W sprawnym urządzeniu może nim płynąć niewielki prąd upływu.

W domowej rozdzielnicy współpracują dwa różne zabezpieczenia, których **nie wolno mylić**:
1. **Wyłącznik nadprądowy (np. `B16`)** chroni przewody przed skutkami przeciążeń i zwarć. Liczba 16 to **prąd znamionowy** w amperach. Czas wyłączenia zależy m.in. od wielkości przeciążenia. Niewielkie przekroczenie prądu znamionowego nie oznacza natychmiastowego wyłączenia.
2. **Wyłącznik różnicowoprądowy (RCD)** porównuje prądy w przewodach czynnych. W obwodzie jednofazowym wykrywa różnicę między prądem w L i N. Oznaczenie $30\ \text{mA}$ określa znamionowy prąd różnicowy. Czas zadziałania zależy od prądu różnicowego i typu aparatu. RCD zapewnia dodatkową ochronę, ale nie wykryje każdego porażenia, np. gdy cały prąd płynący przez ciało z L wraca przez N.

Przetestuj działanie przewodu PE, wyłącznika nadprądowego i RCD podczas awarii pralki w poniższej symulacji!

```scene
experiment: 'Prześledź na schemacie drogę prądu przy uszkodzeniu izolacji. Czy przez przewód neutralny wraca cały prąd, który wypłynął fazowym?'
model: fizyka/rozdzielnica-domowa
title: Przebicie na obudowę pralki – co robią PE i RCD
caption: 'Model pokazuje w zwolnieniu to, co w instalacji trwa ułamek sekundy. Liczby są przykładowe. To wyłącznie symulacja – uszkodzonego urządzenia nie dotykaj: odłącz zasilanie w rozdzielnicy i wezwij elektryka.'
height: 440
params: { widok: przebicie }
controls:
  - { id: przebicie, label: Przebicie na obudowę, type: toggle, value: false }
  - { id: pe, label: Przewód ochronny PE, type: toggle, value: true }
  - { id: rcd, label: Wyłącznik RCD, type: toggle, value: true }
  - { id: dotyk, label: Dotknięcie obudowy, type: toggle, value: false }
steps:
  - title: Sprawna pralka
    text: 'Grzałka pralki jest wpięta między przewody L i N. Ile prądu wpływa przewodem L, tyle samo wraca przewodem N. Metalowa obudowa jest połączona z przewodem ochronnym **PE**, którym prąd nie płynie.'
    state: { przebicie: false, pe: true, rcd: true, dotyk: false }
  - title: Przebicie w starej instalacji
    text: 'Przetarty przewód L dotknął metalowej obudowy. W tej instalacji nie ma ani przewodu PE, ani RCD. Obudowa jest pod napięciem $230\ \text{V}$, a pralka działa dalej – nic tego nie zdradza.'
    state: { przebicie: true, pe: false, rcd: false, dotyk: false }
  - title: Dotknięcie obudowy
    text: 'Dopiero człowiek zamyka obwód: prąd płynie z obudowy przez ciało do ziemi. W modelu to $80\ \text{mA}$ – groźne dla życia. Tak mały dodatkowy prąd nie wyzwoli w tej sytuacji wyłącznika `B16`.'
    state: { przebicie: true, pe: false, rcd: false, dotyk: true }
  - title: Co zmienia przewód PE
    text: 'Ta sama awaria, ale obudowa jest połączona z bolcem PE. Prąd od razu ucieka przewodem ochronnym do ziemi. Płynie przy tym tak duży prąd, że wyłącznik nadprądowy natychmiast odcina zasilanie – nikt nie musi dotknąć pralki.'
    state: { przebicie: true, pe: true, rcd: false, dotyk: false }
  - title: Co zmienia RCD
    text: 'Znów bez PE, ale z wyłącznikiem różnicowoprądowym. Gdy ktoś dotyka obudowy, przewodem L wpływa o $80\ \text{mA}$ więcej, niż wraca przewodem N. To więcej niż $30\ \text{mA}$, więc RCD odcina zasilanie w ułamku sekundy.'
    state: { przebicie: true, pe: false, rcd: true, dotyk: true }
  - title: PE i RCD razem
    text: 'Nowoczesna instalacja ma oba zabezpieczenia: przewód PE odprowadza prąd do ziemi, a RCD wykrywa różnicę prądów i wyłącza zasilanie, zanim ktokolwiek dotknie obudowy. Dlatego pralki nie podłączamy do gniazdka bez bolca.'
    state: { przebicie: true, pe: true, rcd: true, dotyk: false }
parts:
  - id: pralka
    name: Metalowa obudowa
    text: 'Dobrze przewodzi prąd, więc po przebiciu cała jest pod napięciem. Dlatego urządzenia z metalową obudową podłączamy do gniazdka z bolcem.'
  - id: przebicie
    name: Przebicie
    text: 'Uszkodzona izolacja: przewód fazowy L dotyka metalowej obudowy. Z zewnątrz niczego nie widać, urządzenie może nawet działać.'
  - id: przewod-pe
    name: Przewód ochronny PE
    text: 'Przewód PE łączy metalową obudowę z układem ochronnym instalacji. W sprawnym urządzeniu może nim płynąć niewielki prąd upływu. Gdy przewód fazowy zetknie się z obudową, PE zapewnia drogę przepływu prądu uszkodzeniowego, co umożliwia zadziałanie zabezpieczenia.'
  - id: uziemienie
    name: Uziemienie
    text: 'Połączenie przewodu PE z ziemią. Względem ziemi przewód L ma $230\ \text{V}$.'
  - id: rcd
    name: Wyłącznik różnicowoprądowy (RCD)
    text: 'Bez przerwy porównuje prąd w przewodach L i N. Gdy różnica przekroczy $30\ \text{mA}$, odcina zasilanie w ok. $0{,}03\ \text{s}$. Chroni **życie człowieka**. Poznasz go po przycisku `TEST`.'
  - id: nadpradowy
    name: Wyłącznik nadprądowy B16
    text: 'Jego prąd znamionowy wynosi $16\ \text{A}$. Prądu $80\ \text{mA}$ płynącego przez człowieka w ogóle nie zauważa.'
  - id: osoba
    name: Człowiek
    text: 'Stoi na podłodze, czyli ma kontakt z ziemią. Dotykając obudowy pod napięciem, zamyka obwód własnym ciałem. Mokra skóra ma dużo mniejszy opór, więc prąd byłby jeszcze większy.'
```

## Zadania do samodzielnej próby

Rozwiąż trzy zadania samodzielnie. W pierwszym sporządź pełny bilans mocy obwodu ze źródłem rzeczywistym, w drugim sprawdź efekt odwrócenia jednego ogniwa w latarce, a w trzecim połącz moc elektryczną z bilansem cieplnym i zabezpieczeniem domowej sieci.

```reveal
title: 'Zadanie 1: Pełny bilans mocy i sprawność baterii 9 V'
prompt: 'Do baterii o sile elektromotorycznej $\mathcal{E} = 9{,}0\ \text{V}$ i oporze wewnętrznym $r_w = 1{,}5\ \Omega$ podłączono opornik zewnętrzny o oporze $R = 7{,}5\ \Omega$. Oblicz natężenie prądu $I$, napięcie na zaciskach baterii $U$, moc użyteczną $P_u$, moc traconą na nagrzewanie wnętrza baterii $P_{\text{str}}$ oraz sprawność źródła $\eta$.'
hint: 'Zacznij od prawa Ohma dla całego obwodu $I = \frac{\mathcal{E}}{R + r_w}$. Następnie sprawdź, czy suma $P_u + P_{\text{str}}$ zgadza się z mocą całkowitą $\mathcal{E} I$!'
idea: 'Obliczamy natężenie prądu z prawa Ohma dla całego obwodu, wyznaczamy napięcie na zaciskach $U = I R$, obie moce $P_u = I^2 R$ i $P_{\text{str}} = I^2 r_w$ oraz sprawność $\eta = \frac{R}{R + r_w}$.'
steps:
  - eq: 'I = \frac{\mathcal{E}}{R + r_w}'
    op: 'Podstawiamy $\mathcal{E} = 9{,}0\ \text{V}$, $R = 7{,}5\ \Omega$ oraz $r_w = 1{,}5\ \Omega$'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\Omega} = \text{A}$.'
  - eq: 'I = \frac{9{,}0\ \text{V}}{7{,}5\ \Omega + 1{,}5\ \Omega} = \frac{9{,}0\ \text{V}}{9{,}0\ \Omega} = 1{,}0\ \text{A}'
    op: 'Obliczamy napięcie na zaciskach $U = I R$ (oraz kontrolnie $U = \mathcal{E} - I r_w$)'
    why: 'Oba wzory muszą dać identyczny wynik – to świetny szybki test rachunkowy.'
  - eq: 'U = 1{,}0\ \text{A} \cdot 7{,}5\ \Omega = 7{,}5\ \text{V} \quad (= 9{,}0\ \text{V} - 1{,}0\ \text{A} \cdot 1{,}5\ \Omega)'
    op: 'Obliczamy moc użyteczną $P_u = I^2 R$ oraz moc strat $P_{\text{str}} = I^2 r_w$, a także zapisujemy iloraz na sprawność $\eta = \frac{R}{R + r_w}$'
    why: 'Kontrola bilansu mocy: $P_u + P_{\text{str}} = 7{,}5\ \text{W} + 1{,}5\ \text{W} = 9{,}0\ \text{W} = \mathcal{E} I$.'
  - eq: '\begin{gathered}P_u = (1{,}0\ \text{A})^2 \cdot 7{,}5\ \Omega = 7{,}5\ \text{W} \\ P_{\text{str}} = (1{,}0\ \text{A})^2 \cdot 1{,}5\ \Omega = 1{,}5\ \text{W}, \quad \eta = \frac{7{,}5\ \Omega}{7{,}5\ \Omega + 1{,}5\ \Omega}\end{gathered}'
    op: 'Obliczamy iloraz $\frac{7{,}5\ \Omega}{9{,}0\ \Omega} = \frac{5}{6} \approx 83{,}3\%$ i zestawiamy kompletny zestaw odpowiedzi'
    why: 'Ponieważ opór zewnętrzny $R$ jest pięciokrotnie większy od oporu wewnętrznego $r_w$, ponad $83\%$ energii baterii trafia do odbiornika.'
final: '\begin{gathered}I = 1{,}0\ \text{A},\; U = 7{,}5\ \text{V},\; P_u = 7{,}5\ \text{W}, \\ P_{\text{str}} = 1{,}5\ \text{W},\; \eta \approx 83{,}3\%\end{gathered}'
result: 'W obwodzie płynie prąd $1{,}0\ \text{A}$, napięcie na zaciskach baterii spada z $9{,}0\ \text{V}$ do $7{,}5\ \text{V}$, na oporniku wydziela się $7{,}5\ \text{W}$, wewnątrz baterii $1{,}5\ \text{W}$, a sprawność źródła wynosi ok. $83{,}3\%$.'
```

```reveal
title: 'Zadanie 2: Latarka z jednym ogniwem włożonym odwrotnie'
prompt: 'W latarce umieszczono szeregowo cztery jednakowe ogniwa, każde o $\mathcal{E}_1 = 1{,}5\ \text{V}$ i oporze wewnętrznym $r_{w1} = 0{,}25\ \Omega$, zasilające żarówkę o stałym oporze $R = 5{,}0\ \Omega$. Oblicz natężenie prądu i moc żarówki w dwóch sytuacjach: a) wszystkie cztery ogniwa są włożone zgodnie, b) jedno z czterech ogniw włożono odwrotnie.'
hint: 'Pamiętaj o pułapce z lekcji: po odwróceniu jednego ogniwa zastępcza SEM spada z $4\mathcal{E}_1$ do $3\mathcal{E}_1 - \mathcal{E}_1 = 2\mathcal{E}_1$, ale łączny opór wewnętrzny WSZYSTKICH czterech ogniw NADAL wynosi $4 r_{w1}$!'
idea: 'Dla obu konfiguracji obliczamy zastępczą siłę elektromotoryczną $\mathcal{E}_z$ i ten sam łączny opór wewnętrzny $r_{w,z} = 4 r_{w1}$, a następnie stosujemy prawo Ohma dla całego obwodu i wzór na moc $P = I^2 R$.'
steps:
  - label: 'Łączny opór wewnętrzny i obwód przy zgodnym ułożeniu ogniw'
    eq: '\begin{gathered}r_{w,z} = 4\,r_{w1} = 4 \cdot 0{,}25\ \Omega = 1{,}0\ \Omega \\ \mathcal{E}_{z,1} = 4\,\mathcal{E}_1 = 4 \cdot 1{,}5\ \text{V} = 6{,}0\ \text{V}\end{gathered}'
    op: 'Obliczamy natężenie prądu $I_1 = \frac{\mathcal{E}_{z,1}}{R + r_{w,z}}$ oraz moc żarówki $P_1 = I_1^2 R$'
    why: 'Całkowity opór obwodu wynosi $R + r_{w,z} = 5{,}0\ \Omega + 1{,}0\ \Omega = 6{,}0\ \Omega$.'
  - eq: '\begin{gathered}I_1 = \frac{6{,}0\ \text{V}}{6{,}0\ \Omega} = 1{,}0\ \text{A} \\ P_1 = (1{,}0\ \text{A})^2 \cdot 5{,}0\ \Omega = 5{,}0\ \text{W}\end{gathered}'
    op: 'Obliczamy nową zastępczą SEM po odwróceniu jednego ogniwa ($\mathcal{E}_{z,2} = 3\,\mathcal{E}_1 - \mathcal{E}_1$) oraz nowe natężenie prądu $I_2 = \frac{\mathcal{E}_{z,2}}{R + r_{w,z}}$'
    why: 'Opór wewnętrzny $r_{w,z} = 1{,}0\ \Omega$ NIE maleje – prąd nadal płynie przez wszystkie cztery ogniwa!'
  - eq: '\begin{gathered}\mathcal{E}_{z,2} = 3 \cdot 1{,}5\ \text{V} - 1{,}5\ \text{V} = 3{,}0\ \text{V} \\ I_2 = \frac{3{,}0\ \text{V}}{6{,}0\ \Omega} = 0{,}50\ \text{A}\end{gathered}'
    op: 'Zapisujemy podstawienie do wzoru na nową moc żarówki $P_2 = I_2^2 R$'
    why: 'Dwukrotny spadek natężenia prądu powoduje aż czterokrotny spadek mocy ($P \propto I^2$).'
  - eq: 'P_2 = I_2^2 R = (0{,}50\ \text{A})^2 \cdot 5{,}0\ \Omega'
    op: 'Obliczamy $0{,}25 \cdot 5{,}0\ \text{W} = 1{,}25\ \text{W}$ i zestawiamy wyniki obu podpunktów'
    why: 'Widać wyraźnie, dlaczego odwrócenie jednej z czterech baterii sprawia, że latarka ledwie się żarzy.'
final: '\begin{gathered}\text{a) } I_1 = 1{,}0\ \text{A},\; P_1 = 5{,}0\ \text{W} \\ \text{b) } I_2 = 0{,}50\ \text{A},\; P_2 = 1{,}25\ \text{W}\end{gathered}'
result: 'Przy poprawnym ułożeniu ogniw żarówka pracuje z mocą $5{,}0\ \text{W}$ ($I_1 = 1{,}0\ \text{A}$). Odwrócenie jednego ogniwa zmniejsza prąd o połowę (do $0{,}50\ \text{A}$), a moc żarówki aż czterokrotnie – do $1{,}25\ \text{W}$!'
```

```reveal
title: 'Zadanie 3: Czajnik elektryczny w sieci 230 V, czas gotowania wody i bezpiecznik B16'
prompt: 'Na czajniku elektrycznym widnieje napis `230 V / 2000 W`. Czajnik włączono do domowego gniazdka $230\ \text{V}$ zabezpieczonego wyłącznikiem nadprądowym `B16` ($I_n = 16\ \text{A}$). Oblicz: a) opór grzałki czajnika i natężenie pobieranego prądu, b) czas zagotowania $m = 1{,}0\ \text{kg}$ wody o temperaturze początkowej $20\ ^\circ\text{C}$ do $100\ ^\circ\text{C}$ przy sprawności cieplnej czajnika $\eta_c = 84\%$ ($c_w = 4200\ \text{J/(kg}\cdot\text{K)}$), c) czy łączny prąd przekroczy wartość znamionową `B16`, gdy równocześnie pracuje grzałka zmywarki o mocy $2200\ \text{W}$.'
hint: 'W podpunkcie b) tylko $84\%$ mocy elektrycznej grzałki trafia do wody ($P_{\text{ef}} = \eta_c P$), więc $\eta_c P t = m c_w \Delta T$. W podpunkcie c) zsumuj prądy (lub moce) obu równoległych urządzeń i porównaj wynik z $16\ \text{A}$.'
idea: 'Z danych znamionowych wyznaczamy $R = \frac{U^2}{P}$ i $I_{\text{cz}} = \frac{P}{U}$. Z bilansu energii elektrycznej i cieplnej obliczamy czas $t$, a z I prawa Kirchhoffa dla obwodu równoległego sprawdzamy łączne obciążenie bezpiecznika.'
steps:
  - label: 'Opór i prąd roboczy czajnika'
    eq: 'R = \frac{U^2}{P}, \qquad I_{\text{cz}} = \frac{P}{U}'
    op: 'Podstawiamy $U = 230\ \text{V}$ oraz $P = 2000\ \text{W}$'
    why: 'Kontrola jednostek: $\frac{\text{V}^2}{\text{W}} = \Omega$ oraz $\frac{\text{W}}{\text{V}} = \text{A}$.'
  - eq: '\begin{gathered}R = \frac{(230\ \text{V})^2}{2000\ \text{W}} = \frac{52\,900\ \text{V}^2}{2000\ \text{W}} = 26{,}45\ \Omega \\ I_{\text{cz}} = \frac{2000\ \text{W}}{230\ \text{V}} \approx 8{,}70\ \text{A}\end{gathered}'
    op: 'Układamy bilans energii do zagotowania wody ($\eta_c P t = m c_w \Delta T$) i wyznaczamy czas $t$'
    why: 'Ciepło pobrane przez wodę wynosi $Q = m c_w (100\ ^\circ\text{C} - 20\ ^\circ\text{C}) = m c_w \cdot 80\ \text{K}$.'
  - eq: '\begin{gathered}t = \frac{m\,c_w\,\Delta T}{\eta_c\,P} \\ = \frac{1{,}0\ \text{kg} \cdot 4200\ \text{J/(kg}\cdot\text{K)} \cdot 80\ \text{K}}{0{,}84 \cdot 2000\ \text{W}}\end{gathered}'
    op: 'Obliczamy licznik ($336\,000\ \text{J}$) i mianownik ($1680\ \text{W}$) oraz dzielimy'
    why: 'Kontrola jednostek: $\frac{\text{J}}{\text{W}} = \text{s}$. Zauważ dokładne skrócenie: $336\,000 : 1680 = 200\ \text{s}$.'
  - eq: 't = \frac{336\,000\ \text{J}}{1680\ \text{W}} = 200\ \text{s} = 3\ \text{min}\ 20\ \text{s}'
    op: 'Obliczamy łączny prąd czajnika i zmywarki ($P_{\text{razem}} = 2000\ \text{W} + 2200\ \text{W} = 4200\ \text{W}$)'
    why: 'W domowej instalacji równoległej moce oraz natężenia prądów włączonych urządzeń po prostu się dodają.'
  - eq: 'I_{\text{razem}} = \frac{4200\ \text{W}}{230\ \text{V}} \approx 18{,}3\ \text{A}'
    op: 'Porównujemy $18{,}3\ \text{A} > 16\ \text{A}$ z prądem znamionowym wyłącznika `B16` i formułujemy odpowiedź'
    why: 'Przekroczenie $16\ \text{A}$ oznacza przeciążenie obwodu – sam wynik nie wystarcza do ustalenia, czy wyłącznik zadziała podczas gotowania wody.'
final: '\begin{gathered}\text{a) } R \approx 26{,}5\ \Omega,\; I_{\text{cz}} \approx 8{,}70\ \text{A} \\ \text{b) } t = 200\ \text{s}\ (3\ \text{min}\ 20\ \text{s}),\quad \text{c) Tak, prąd przekroczy 16 A}\end{gathered}'
result: 'Czajnik ma opór ok. $26{,}5\ \Omega$, pobiera ok. $8{,}70\ \text{A}$ i zagotuje litr wody w dokładnie $3\ \text{min}\ 20\ \text{s}$. Jednoczesne włączenie zmywarki $2200\ \text{W}$ na tym samym obwodzie dałoby $18{,}3\ \text{A}$ i oznaczałoby przeciążenie. Z samego oznaczenia `B16` nie wynika, czy do wyłączenia dojdzie w ciągu tych $200\ \text{s}$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie opanowujesz SEM, opór wewnętrzny, moc i sieć domową
questions:
  - question: 'Na wykresie $U(I)$ dla rzeczywistego ogniwa prosta przecina oś pionową $U$ w punkcie $6{,}0\ \text{V}$, a oś poziomą $I$ w punkcie $12\ \text{A}$. Ile wynoszą siła elektromotoryczna $\mathcal{E}$ oraz opór wewnętrzny $r_w$ tego ogniwa?'
    options:
      - text: '$\mathcal{E} = 6{,}0\ \text{V}$, $r_w = 2{,}0\ \Omega$'
        feedback: 'Odwrócono ułamek i podzielono prąd zwarcia $12\ \text{A}$ przez $6{,}0\ \text{V}$ zamiast $r_w = \frac{\mathcal{E}}{I_{\text{zw}}}$.'
      - text: '$\mathcal{E} = 6{,}0\ \text{V}$, $r_w = 0{,}50\ \Omega$'
        correct: true
      - text: '$\mathcal{E} = 12\ \text{V}$, $r_w = 2{,}0\ \Omega$'
        feedback: 'Pomylono osie wykresu! Wartość na osi pionowej $U$ przy $I = 0$ to $\mathcal{E}$, a na osi poziomej $I$ przy $U = 0$ to prąd zwarcia $I_{\text{zw}}$.'
      - text: '$\mathcal{E} = 6{,}0\ \text{V}$, $r_w = 72\ \Omega$'
        feedback: 'Pomnożono $6{,}0\ \text{V} \cdot 12\ \text{A} = 72\ \text{W}$ – to nie jest opór, lecz moc tracona przy zwarciu.'
    explanation: 'Dla $I = 0$ napięcie na zaciskach jest równe SEM: $\mathcal{E} = 6{,}0\ \text{V}$. Punkt $I_{\text{zw}} = 12\ \text{A}$ odpowiada zwarciu ($U = 0$), skąd $r_w = \frac{\mathcal{E}}{I_{\text{zw}}} = \frac{6{,}0\ \text{V}}{12\ \text{A}} = 0{,}50\ \Omega$.'
  - question: 'Źródło o sile elektromotorycznej $\mathcal{E} = 10\ \text{V}$ i oporze wewnętrznym $r_w = 2{,}5\ \Omega$ zasila zmienny opornik zewnętrzny $R$. Dla jakiej wartości $R$ moc wydzielana na tym oporniku będzie największa i ile wyniesie wtedy sprawność źródła?'
    options:
      - text: '$R = 0\ \Omega$, sprawność $\eta = 100\%$'
        feedback: 'Przy $R = 0\ \Omega$ (zwarcie) moc użyteczna na odbiorniku wynosi $P_u = I^2 \cdot 0 = 0\ \text{W}$, a sprawność $\eta = 0\%$!'
      - text: '$R = 10\ \Omega$, sprawność $\eta = 80\%$'
        feedback: 'Przy $R = 10\ \Omega$ sprawność rzeczywiście jest wysoka ($80\%$), ale moc użyteczna wynosi $P_u = 6{,}4\ \text{W}$ i jest mniejsza od maksimum $P_{\max} = 10\ \text{W}$ osiąganego dla $R = r_w$.'
      - text: '$R = 2{,}5\ \Omega$, sprawność $\eta = 50\%$'
        correct: true
      - text: '$R = 5{,}0\ \Omega$, sprawność $\eta = 50\%$'
        feedback: 'Dla $R = 5{,}0\ \Omega$ sprawność wynosi $\frac{5{,}0}{7{,}5} \approx 67\%$, a warunek maksymalnej mocy brzmi $R = r_w$, nie $R = 2 r_w$.'
    explanation: 'Z twierdzenia o maksymalnej mocy użytecznej $P_u$ osiąga maksimum dla $R = r_w = 2{,}5\ \Omega$ ($P_{\max} = \frac{\mathcal{E}^2}{4 r_w} = 10\ \text{W}$). Wówczas sprawność wynosi dokładnie $\eta = \frac{r_w}{r_w + r_w} = 50\%$.'
  - question: 'Dwie żarówki `230 V / 60 W` oraz `230 V / 15 W` połączono SZEREGOWO i podłączono do źródła $230\ \text{V}$. Zakładając stałość ich oporów znamionowych, która żarówka wydzieli większą moc i dlaczego?'
    options:
      - text: 'Żarówka `15 W`, ponieważ ma czterokrotnie większy opór, a przez obie płynie ten sam prąd ($P = I^2 R$)'
        correct: true
      - text: 'Żarówka `60 W`, ponieważ ma czterokrotnie większą moc znamionową'
        feedback: 'Moc znamionowa obowiązuje tylko przy podłączeniu do pełnych $230\ \text{V}$ (połączenie równoległe). W połączeniu szeregowym napięcie dzieli się proporcjonalnie do oporów!'
      - text: 'Obie wydzielą identyczną moc, bo płynie przez nie ten sam prąd'
        feedback: 'Równy prąd $I$ oznacza równe moce tylko wtedy, gdy opory są równe. Tutaj opór żarówki `15 W` jest $4$ razy większy od oporu żarówki `60 W`.'
      - text: 'Żadna nie zaświeci, ponieważ suma ich mocy znamionowych jest mniejsza od $230\ \text{W}$'
        feedback: 'Nie porównuje się mocy w watach z napięciem w woltach! Prąd w obwodzie szeregowym popłynie bez przeszkód.'
    explanation: 'Ze wzoru $R = \frac{U_{\text{zn}}^2}{P_{\text{zn}}}$ żarówka `15 W` ma $4$ razy większy opór niż żarówka `60 W`. W połączeniu szeregowym prąd $I$ jest wspólny, więc z $P = I^2 R$ żarówka `15 W` wydzieli $4$ razy większą moc.'
  - question: 'Dlaczego w domowej rozdzielnicy montuje się wyłącznik różnicowoprądowy (RCD) obok wyłącznika nadprądowego `B16`?'
    options:
      - text: 'Ponieważ RCD zmniejsza rachunki za prąd, ograniczając pobór mocy w nocy'
        feedback: 'RCD nie reguluje poboru energii – jest wyłącznie urządzeniem bezpieczeństwa.'
      - text: 'Ponieważ wyłącznik `B16` działa wyłącznie dla prądu stałego, a RCD dla przemiennego'
        feedback: 'Oba wyłączniki pracują w domowej sieci prądu przemiennego $230\ \text{V}$, $50\ \text{Hz}$.'
      - text: 'Ponieważ RCD zastępuje przewód neutralny N w gniazdkach bez bolca'
        feedback: 'RCD nie zastępuje przewodu N – musi wręcz mierzyć prąd zarówno w przewodzie L, jak i w przewodzie N.'
      - text: 'B16 chroni przewody przed przeciążeniem i zwarciem. RCD wykrywa prąd różnicowy, który może być zbyt mały, by zadziałał wyłącznik nadprądowy.'
        correct: true
    explanation: 'RCD reaguje na różnicę prądów w przewodach czynnych. Wartość $30\ \text{mA}$ to znamionowy prąd różnicowy. Nie określa czasu wyłączenia i nie oznacza, że każdy przypadek porażenia zostanie wykryty.'
  - question: 'Gdy prąd płynący przez grzałkę o stałym oporze $R$ zwiększy się trzykrotnie, ilość ciepła wydzielanego w grzałce w każdej sekundzie (jej moc):'
    options:
      - text: 'wzrośnie $3$ razy'
        feedback: 'W prawie Joule''a–Lenza $P = I^2 R$ natężenie prądu występuje w KWADRACIE (trzykrotnie większy prąd przy stałym $R$ wymaga też trzykrotnie większego napięcia $U$!).'
      - text: 'wzrośnie $9$ razy'
        correct: true
      - text: 'zmaleje $3$ razy'
        feedback: 'Większy prąd przy stałym oporze oznacza częstsze i bardziej energetyczne zderzenia elektronów z siecią, więc wydziela się więcej ciepła.'
      - text: 'pozostanie bez zmian, ponieważ opór grzałki jest stały'
        feedback: 'Stałość oporu $R$ nie oznacza stałości mocy – moc zależy od $I^2 R$.'
    explanation: 'Z prawa Joule''a–Lenza moc cieplna na oporniku wynosi $P = I^2 R$. Przy stałym oporze $R$ trzykrotny wzrost natężenia prądu daje $P_2 = (3I)^2 R = 9 I^2 R = 9 P_1$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – SEM, opór wewnętrzny, moc i sieć domowa
text: |
  - **Prawo Ohma dla pełnego obwodu:** rzeczywiste źródło opisują siła elektromotoryczna $\mathcal{E} = \frac{W_{\text{nieel}}}{q}\ [\text{V}]$ oraz opór wewnętrzny $r_w\ [\Omega]$. Natężenie prądu wynosi $I = \frac{\mathcal{E}}{R + r_w}$, a napięcie na zaciskach $U = \mathcal{E} - I r_w$.
  - **Czytanie charakterystyki $U(I)$ źródła:** przecięcie z osią pionową ($I = 0$) daje $\mathcal{E}$, nachylenie prostej wynosi $-r_w$, a przecięcie z osią poziomą ($U = 0$) daje prąd zwarcia $I_{\text{zw}} = \frac{\mathcal{E}}{r_w}$. Przy szeregowym łączeniu ogniw SEM dodajemy ze znakiem, ale opory wewnętrzne **zawsze** dodajemy!
  - **Ciepło Joule'a–Lenza i bilans mocy:** $Q = P t = U I t = I^2 R t = \frac{U^2}{R} t$. W pełnym obwodzie $\mathcal{E} I = I^2 R + I^2 r_w$, a sprawność źródła wynosi $\eta = \frac{R}{R + r_w} = \frac{U}{\mathcal{E}}$.
  - **Dopasowanie mocy:** moc użyteczna $P_u = \frac{\mathcal{E}^2 R}{(R + r_w)^2}$ osiąga maksimum $P_{\max} = \frac{\mathcal{E}^2}{4 r_w}$ wtedy i tylko wtedy, gdy $R = r_w$ (sprawność wynosi wówczas $\eta = 50\%$).
  - **Dane znamionowe i sieć domowa:** opór znamionowy odbiornika to $R = \frac{U_{\text{zn}}^2}{P_{\text{zn}}}$ (mniejsza moc znamionowa = większy opór!). W równoległej sieci domowej ($230\ \text{V}$) wyłącznik nadprądowy (`B16`) chroni przewody przed przeciążeniem, a przewód ochronny PE i wyłącznik różnicowoprądowy RCD ($30\ \text{mA}$) ograniczają ryzyko porażenia.
```
