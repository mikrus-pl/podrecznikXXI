---
title: "Domowa sieć elektryczna i bezpieczeństwo"
requirements: ["VII.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego gniazdka w domowej sieci elektrycznej są połączone równolegle i czym grozi przeciążenie jednego obwodu,'
  - 'rozróżnisz funkcje przewodów fazowego (L), neutralnego (N) i ochronnego (PE) oraz wytłumaczysz, jak uziemienie ratuje życie,'
  - 'porównasz rolę wyłącznika nadprądowego (bezpiecznika) oraz wyłącznika różnicowoprądowego (RCD),'
  - 'zastosujesz zasady bezpiecznego obchodzenia się z urządzeniami elektrycznymi i właściwej pierwszej pomocy przy porażeniu.'
keywords: [prąd przemienny, przewód fazowy, przewód neutralny, przewód ochronny, uziemienie, wyłącznik nadprądowy, wyłącznik różnicowoprądowy, RCD, przeciążenie, zwarcie]
---

## Dlaczego w kuchni nagle „wybiło korki”?

Wyobraź sobie poranny pośpiech w kuchni. Włączasz czajnik elektryczny, żeby zagotować wodę na herbatę, w tym samym czasie rusza toster, a chwilę potem ktoś uruchamia kuchenkę mikrofalową podpiętą do tej samej listwy. Nagle w przedpokoju słychać krótkie, głośne „pstryk” – w całej kuchni gaśnie zasilanie.

W pierwszej chwili może to irytować, ale w rzeczywistości system zabezpieczeń wykonał swoją pracę bezbłędnie i prawdopodobnie zapobiegł przegrzaniu przewodów w ścianie, a nawet pożarowi. Aby zrozumieć, jak to działa i jak chronić własne życie przed porażeniem prądem, zajrzyjmy „za ścianę” domowej sieci elektrycznej.

## Jak zbudowana jest domowa instalacja elektryczna?

W gniazdkach w Polsce i większości krajów Europy mamy **prąd przemienny** o napięciu skutecznym **$230\ \text{V}$** i częstotliwości **$50\ \text{Hz}$**. Prąd przemienny różni się od prądu stałego z baterii tym, że jego kierunek cyklicznie się odwraca – pięćdziesiąt pełnych cykli w ciągu każdej sekundy. Wybiera się go w energetyce dlatego, że napięcie przemienne można bardzo łatwo i z minimalnymi stratami zmieniać w transformatorach, przesyłając energię na setki kilometrów z elektrowni do naszych mieszkań.

Wszystkie gniazdka w obwodzie domowym są podłączone **równolegle** do przewodów zasilających. Dzięki temu:

- każde wpięte urządzenie dostaje dokładnie $230\ \text{V}$,
- włączenie lub wyłączenie telewizora nie wpływa na pracę lampki ani komputera.

Zobacz na modelu jednego obwodu, co się dzieje, gdy włączasz kolejne urządzenia.

```scene
model: fizyka/rozdzielnica-domowa
title: Jeden obwód gniazdek, kilka urządzeń
caption: 'Klikaj urządzenia i patrz na prąd w przewodzie fazowym L. To model na ekranie: czas zadziałania wyłącznika jest skrócony do kilku sekund, a jasne kreski pokazują w zwolnieniu drgania ładunków w prądzie przemiennym. W prawdziwej rozdzielnicy niczego nie sprawdzaj i nie naprawiaj – to praca dla elektryka.'
height: 440
params: { widok: obciazenie }
controls:
  - { id: czajnik, label: Czajnik 2300 W, type: toggle, value: false }
  - { id: toster, label: Toster 1150 W, type: toggle, value: false }
  - { id: mikrofalowka, label: Mikrofalówka 920 W, type: toggle, value: false }
  - { id: pralka, label: Pralka 2100 W, type: toggle, value: false }
steps:
  - title: Jeden obwód, wspólne przewody
    text: 'Z rozdzielnicy wychodzą trzy żyły: brązowa **L**, niebieska **N** i żółto-zielona **PE**. Każde urządzenie jest wpięte między L i N **równolegle**, więc każde dostaje pełne $230\ \text{V}$. Na razie wszystko jest wyłączone.'
    state: { czajnik: false, toster: false, mikrofalowka: false, pralka: false }
  - title: Czajnik
    text: 'Czajnik o mocy $2300\ \text{W}$ pobiera prąd $I = \frac{P}{U} = \frac{2300\ \text{W}}{230\ \text{V}} = 10\ \text{A}$. Ten prąd płynie przewodem L do czajnika i wraca przewodem N. W przewodzie PE prądu nie ma.'
    state: { czajnik: true, toster: false, mikrofalowka: false, pralka: false }
  - title: Prądy się sumują
    text: 'Dochodzi toster ($5\ \text{A}$). Czajnik pracuje jak przedtem, ale w odcinku przewodu przy rozdzielnicy płyną teraz oba prądy naraz: $10\ \text{A} + 5\ \text{A} = 15\ \text{A}$. Wyzwalacz wyłącznika jest już mocno nagrzany, choć jeszcze mieści się w granicy $16\ \text{A}$.'
    state: { czajnik: true, toster: true, mikrofalowka: false, pralka: false }
  - title: Przeciążenie
    text: 'Ktoś włącza mikrofalówkę ($4\ \text{A}$). Razem $19\ \text{A}$ – więcej, niż wolno przewodom tego obwodu. Wyzwalacz termiczny nagrzewa się i po chwili **wyłącznik nadprądowy** rozłącza obwód. W scenie trwa to kilka sekund, naprawdę nawet kilka minut.'
    state: { czajnik: true, toster: true, mikrofalowka: true, pralka: false }
  - title: Najpierw przyczyna
    text: 'Po wyłączeniu mikrofalówki obwód znów mieści się w granicy. Gdyby tylko podnieść dźwignię, nie zmniejszając obciążenia, wyłącznik za chwilę zadziałałby ponownie – i dobrze, bo chroni przewody w ścianie przed przegrzaniem.'
    state: { czajnik: true, toster: true, mikrofalowka: false, pralka: false }
  - title: Twoja kolej
    text: 'Sprawdź na modelu, które pary urządzeń mogą pracować jednocześnie na tym obwodzie, a które nie. Ile wynosi największa łączna moc, przy której prąd nie przekracza $16\ \text{A}$?'
    state: { czajnik: false, toster: false, mikrofalowka: false, pralka: false }
parts:
  - id: przewod-l
    name: Przewód fazowy L
    text: 'Brązowa żyła pod napięciem $230\ \text{V}$ względem ziemi. Płynie nią **suma** prądów wszystkich włączonych urządzeń – najwięcej w odcinku przy rozdzielnicy.'
  - id: przewod-n
    name: Przewód neutralny N
    text: 'Niebieska żyła, którą prąd wraca. W sprawnym obwodzie płynie nią dokładnie taki sam prąd jak przewodem L.'
  - id: przewod-pe
    name: Przewód ochronny PE
    text: 'Żółto-zielona żyła połączona z bolcem gniazdka i metalowymi obudowami. Podczas normalnej pracy **nie płynie nią prąd**.'
  - id: urzadzenia
    name: Urządzenia
    text: 'Każde jest wpięte równolegle i pobiera prąd $I = \frac{P}{U}$. Włączenie kolejnego nie zmienia prądu pozostałych, ale zwiększa prąd w przewodach zasilających.'
  - id: nadpradowy
    name: Wyłącznik nadprądowy B16
    text: 'Pilnuje, żeby prąd w obwodzie nie przekraczał $16\ \text{A}$. Przy przeciążeniu reaguje z opóźnieniem (element termiczny), przy zwarciu natychmiast (elektromagnes). Chroni **przewody**, nie człowieka.'
  - id: rcd
    name: Wyłącznik różnicowoprądowy
    text: 'Porównuje prąd w przewodach L i N. Tutaj oba są równe, więc różnica wynosi zero. Jego rolę pokazuje następna scena.'
  - id: komunikat
    name: Bilans obwodu
    text: 'Łączna moc włączonych urządzeń, prąd w przewodzie L i zapas do granicy $16\ \text{A}$, czyli do mocy $230\ \text{V} \cdot 16\ \text{A} = 3680\ \text{W}$.'
```

To właśnie z połączenia równoległego wynika jednak ważne ograniczenie. Pamiętasz, że w obwodzie równoległym prądy wszystkich gałęzi się **sumują** ($I = I_1 + I_2 + I_3$)? Policzmy, co wydarzyło się w naszej kuchennej scenie.

```derivation
title: 'Przykład – bilans prądu i mocy w kuchennym obwodzie'
intro: 'Dane: obwód gniazdkowy o napięciu $U = 230\ \text{V}$ z ograniczeniem $I_{\max} = 16\ \text{A}$; podłączone równolegle: czajnik $P_1 = 2300\ \text{W}$, toster $P_2 = 1150\ \text{W}$, kuchenka mikrofalowa $P_3 = 920\ \text{W}$. Szukane: prąd każdego urządzenia, prąd w przewodzie w ścianie i moc, na jaką pozwala obwód.'
idea: 'Moc elektryczna to napięcie razy natężenie, $P = U \cdot I$ – więc z mocy i napięcia wyznaczymy prąd. Urządzenia są połączone równolegle: każde dostaje pełne $230\ \text{V}$, a przez wspólny przewód w ścianie płynie suma ich prądów. Wyłącznik nadprądowy pilnuje właśnie tej sumy.'
parts:
  - label: 'a) prąd każdego urządzenia'
    steps:
      - eq: 'P = U \cdot I'
        op: 'Dzielimy obie strony przez $U$'
        why: 'Natężenie jest pomnożone przez napięcie; dzielenie obu stron przez $U$ zostawia samo $I$. Wat na wolt to amper.'
      - eq: 'I = \frac{P}{U}'
        op: 'Czajnik: $P_1 = 2300\ \text{W}$'
        why: 'W połączeniu równoległym każde urządzenie ma pełne napięcie $230\ \text{V}$, więc prąd każdego liczymy osobno – włączenie tostera nie zmienia prądu czajnika.'
      - eq: 'I_1 = \frac{2300\ \text{W}}{230\ \text{V}} = 10\ \text{A}'
        op: 'Toster: $P_2 = 1150\ \text{W}$'
        why: '$1150$ to połowa z $2300$, więc przy tym samym napięciu prąd też jest o połowę mniejszy.'
      - eq: 'I_2 = \frac{1150\ \text{W}}{230\ \text{V}} = 5\ \text{A}'
        op: 'Kuchenka mikrofalowa: $P_3 = 920\ \text{W}$'
      - eq: 'I_3 = \frac{920\ \text{W}}{230\ \text{V}} = 4\ \text{A}'
    final: 'I_1 = 10\ \text{A}, \quad I_2 = 5\ \text{A}, \quad I_3 = 4\ \text{A}'
  - label: 'b) prąd w przewodzie w ścianie'
    task: 'I = I_1 + I_2 + I_3'
    steps:
      - eq: 'I = 10\ \text{A} + 5\ \text{A} + 4\ \text{A}'
        op: 'Dodajemy'
        why: 'Prądy wszystkich gałęzi zbiegają się we wspólnym przewodzie i przechodzą przez jeden wyłącznik w rozdzielnicy. Ładunek nie ginie po drodze, więc natężenia się sumują.'
    final: 'I = 19\ \text{A}'
  - label: 'c) moc, na jaką pozwala obwód $16\ \text{A}$'
    task: 'P_{\max} = U \cdot I_{\max}'
    steps:
      - eq: 'P_{\max} = 230\ \text{V} \cdot 16\ \text{A}'
        op: 'Mnożymy; wolt razy amper to wat'
        why: 'Typowy domowy obwód gniazdkowy jest projektowany na najwyżej $16\ \text{A}$. Przy napięciu $230\ \text{V}$ ta granica odpowiada określonej mocy – łatwo porównać ją z mocami na tabliczkach urządzeń.'
    final: 'P_{\max} = 3680\ \text{W}'
result: 'Przez jeden przewód w ścianie płynie aż **$19\ \text{A}$** (przy łącznej mocy $2300 + 1150 + 920 = 4370\ \text{W}$), czyli więcej niż dopuszczalna granica **$16\ \text{A}$** ($3680\ \text{W}$).'
```

Przekroczenie tej granicy nazywamy **przeciążeniem obwodu**. Gdyby bezpiecznik nie zareagował, miedziane żyły w ścianie albo cienki przewód taniego przedłużacza zaczęłyby się silnie nagrzewać, aż do stopienia izolacji i pożaru.

```callout
kind: zapamietaj
title: Złota zasada listew i przedłużaczy
text: 'Łączenie ze sobą kaskadowo kilku przedłużaczy albo podłączanie wielu mocnych urządzeń grzejnych (czajnik, piekarnik, farelka, pralka) do jednej listwy to prosta droga do **przeciążenia**. Mocne urządzenia w kuchni i łazience powinny mieć w instalacji osobne obwody.'
```

## Trzy przewody w gniazdku – po co w środku sterczy bolec?

Jeśli przyjrzysz się polskiemu gniazdku elektrycznemu (typu E), zobaczysz dwa otwory oraz wystający metalowy **bolec**. Wewnątrz nowoczesnej ściany do takiego gniazdka biegną nie dwa, lecz **trzy przewody** o ściśle określonych kolorach izolacji:

| Przewód | Symbol | Kolor izolacji | Rola w instalacji elektrycznej | Czy płynie w nim prąd podczas normalnej pracy? |
| --- | --- | --- | --- | --- |
| **Fazowy** | L (*Line*) | brązowy lub czarny | Doprowadza napięcie $230\ \text{V}$ względem ziemi – jego dotknięcie jest groźne dla życia | Tak |
| **Neutralny** | N (*Neutral*) | niebieski | Zamyka obwód powrotny prądu; jego potencjał jest bliski potencjałowi ziemi | Tak |
| **Ochronny** | PE (*Protective Earth*) | żółto-zielony | Połączony z bolcem i uziemieniem – chroni przed porażeniem w razie awarii urządzenia | **Nie** (płynie tylko podczas awarii!) |

Wiele osób zastanawia się: skoro prąd wraca przewodem neutralnym, to po co w ogóle ten trzeci przewód i metalowy bolec? Zobacz krok po kroku, jak bolec ratuje życie w przypadku uszkodzenia pralki, lodówki albo tostera z metalową obudową.

```scene
model: fizyka/rozdzielnica-domowa
title: Przebicie na obudowę pralki
caption: 'Model pokazuje w zwolnieniu to, co w instalacji trwa krócej niż 0,04 s. Liczby są przykładowe: opór ciała 2875 Ω, opór drogi zwarcia 1,15 Ω. To wyłącznie symulacja – uszkodzonego urządzenia nie dotykaj, odłącz zasilanie w rozdzielnicy i wezwij fachowca.'
height: 440
params: { widok: przebicie }
controls:
  - { id: przebicie, label: Przebicie na obudowę, type: toggle, value: false }
  - { id: pe, label: Przewód ochronny PE, type: toggle, value: true }
  - { id: rcd, label: Wyłącznik RCD, type: toggle, value: true }
  - { id: dotyk, label: Dotknięcie obudowy, type: toggle, value: false }
steps:
  - title: Sprawna pralka
    text: 'Grzałka pralki jest włączona między przewody L i N. Prąd w obu jest taki sam ($I_L = I_N \approx 9{,}13\ \text{A}$), więc **wyłącznik różnicowoprądowy (RCD)**, który stale porównuje te dwa prądy, pokazuje różnicę zero. Metalowa obudowa łączy się z przewodem **PE**, w którym prąd nie płynie.'
    state: { przebicie: false, pe: true, rcd: true, dotyk: false }
  - title: Przebicie w starej instalacji
    text: 'Przetarty przewód L dotknął obudowy. W tej instalacji nie ma ani przewodu PE, ani RCD. Obudowa znalazła się pod napięciem $230\ \text{V}$, a pralka pracuje jak gdyby nigdy nic: prądy L i N nadal są równe i żadne zabezpieczenie nie ma powodu zadziałać.'
    state: { przebicie: true, pe: false, rcd: false, dotyk: false }
  - title: Dotknięcie obudowy
    text: 'Dopiero człowiek zamyka obwód: prąd płynie z obudowy przez ciało do ziemi. W modelu to $\frac{230\ \text{V}}{2875\ \Omega} = 80\ \text{mA}$ – dość, by zatrzymać serce. Wyłącznik B16 „widzi” tylko $9{,}21\ \text{A}$ i nie reaguje.'
    state: { przebicie: true, pe: false, rcd: false, dotyk: true }
  - title: Co zmienia przewód PE
    text: 'Ta sama awaria, ale obudowa jest połączona z przewodem ochronnym. Prąd od razu ma łatwą drogę do ziemi – robi się zwarcie o natężeniu około $200\ \text{A}$ i wyłącznik nadprądowy natychmiast odcina zasilanie. Nikt nie musi dotknąć pralki, żeby awaria wyszła na jaw.'
    state: { przebicie: true, pe: true, rcd: false, dotyk: false }
  - title: Co zmienia RCD
    text: 'Znów instalacja bez PE, ale z wyłącznikiem różnicowoprądowym. Gdy ktoś dotyka obudowy, przewodem L wpływa o $80\ \text{mA}$ więcej, niż wraca przewodem N. Różnica przekracza $30\ \text{mA}$, więc RCD odcina zasilanie w czasie krótszym niż $0{,}04\ \text{s}$.'
    state: { przebicie: true, pe: false, rcd: true, dotyk: true }
  - title: PE i RCD razem
    text: 'Nowoczesna instalacja ma oba zabezpieczenia. Prąd ucieka przewodem PE, bilans $I_L \neq I_N$ wykrywa RCD i zasilanie znika, zanim ktokolwiek zdąży dotknąć obudowy. Dlatego urządzeń z metalową obudową nie wolno podłączać do gniazdka bez bolca ani przez przedłużacz bez żyły ochronnej.'
    state: { przebicie: true, pe: true, rcd: true, dotyk: false }
parts:
  - id: pralka
    name: Metalowa obudowa
    text: 'Dobrze przewodzi prąd, więc po przebiciu cała znajduje się pod napięciem. Dlatego urządzenia z metalową obudową muszą być podłączone do gniazdka z bolcem.'
  - id: przebicie
    name: Przebicie
    text: 'Uszkodzona izolacja: przewód fazowy L dotyka metalowej obudowy. Z zewnątrz niczego nie widać, urządzenie może nawet działać.'
  - id: przewod-pe
    name: Przewód ochronny PE
    text: 'Łączy obudowę z uziemieniem. Prąd płynie nim **tylko podczas awarii** – i wtedy wymusza zadziałanie zabezpieczeń.'
  - id: uziemienie
    name: Uziemienie
    text: 'Połączenie przewodu PE z ziemią. Potencjał ziemi przyjmujemy za zero; względem niej przewód L ma $230\ \text{V}$.'
  - id: rcd
    name: Wyłącznik różnicowoprądowy
    text: 'Bez przerwy porównuje $I_L$ i $I_N$. Gdy różnica przekroczy $30\ \text{mA}$, odcina zasilanie w czasie krótszym niż $0{,}04\ \text{s}$. Chroni **życie**. W domu warto co kilka miesięcy wcisnąć jego przycisk TEST.'
  - id: nadpradowy
    name: Wyłącznik nadprądowy B16
    text: 'Reaguje dopiero na prąd większy niż $16\ \text{A}$. Prądu $80\ \text{mA}$ płynącego przez człowieka w ogóle nie zauważa.'
  - id: osoba
    name: Człowiek
    text: 'Stoi na podłodze, czyli ma kontakt z ziemią. Dotykając obudowy pod napięciem, zamyka obwód własnym ciałem. Mokra skóra ma dużo mniejszy opór, więc prąd byłby jeszcze większy.'
```

```steps
title: Jak przewód ochronny (PE) ratuje życie przy przebiciu na obudowę
steps:
  - icon: ⚠️
    title: Awaria wewnątrz urządzenia
    text: 'Wskutek drgań lub zużycia wewnątrz pralki przeciera się izolacja przewodu fazowego (L) i goły drut dotyka metalowej obudowy urządzenia.'
  - icon: 🚫
    title: Co stałoby się bez uziemienia?
    text: 'Gdyby nie było bolca (PE), metalowa obudowa znalazłaby się pod śmiertelnym napięciem $230\ \text{V}$, a pralka mogłaby dalej pracować jak gdyby nigdy nic – zamieniając się w śmiertelną pułapkę dla pierwszej osoby, która jej dotknie.'
  - icon: ⚡
    title: Natychmiastowe działanie bolca ochronnego
    text: 'Metalowa obudowa sprawnej pralki jest fabrycznie połączona przez wtyczkę z bolcem i przewodem ochronnym PE. W ułamku sekundy prąd z uszkodzonego przewodu L płynie najłatwiejszą drogą – bezpośrednio przez przewód PE do ziemi.'
  - icon: 🛡️
    title: Zabezpieczenie odcina prąd
    text: 'Gwałtowny przepływ prądu przez PE natychmiast wyzwala zabezpieczenia w rozdzielnicy (wyłącznik różnicowoprądowy albo nadprądowy). Zasilanie gaśnie, zanim ktokolwiek zdąży dotknąć pralki!'
done: Rozumiem rolę bolca ochronnego!
```

```callout
kind: ciekawostka
title: Dlaczego ładowarka do telefonu ma płaską wtyczkę bez otworu na bolec?
text: 'Ładowarka smartfona czy suszarka do włosów mają obudowy wykonane w całości z tworzywa sztucznego, a wewnątrz dodatkową warstwę izolacji – to urządzenia w tzw. **drugiej klasie ochronności** (oznaczone na tabliczce symbolem dwóch kwadratów jeden w drugim). Ponieważ nie mają dostępnych metalowych części, na których mogłoby pojawić się napięcie, nie wymagają połączenia z przewodem ochronnym.'
```

## Dwa strażniki w rozdzielnicy: nadprądowy i różnicowoprądowy (RCD)

W domowej skrzynce elektrycznej (rozdzielnicy) pracują ramię w ramię dwa zupełnie różne rodzaje zabezpieczeń. Warto umieć je odróżnić, bo każde chroni przed innym zagrożeniem.

1. **Wyłącznik nadprądowy (potocznie „bezpiecznik” lub „eska”):**
   - Ma określoną wartość znamionową, zwykle **$10\ \text{A}$** dla obwodów oświetleniowych i **$16\ \text{A}$** dla gniazdek.
   - Rozłącza obwód w dwóch sytuacjach: przy **przeciążeniu** (zbyt wiele urządzeń włączonych naraz – reaguje po kilku sekundach lub minutach dzięki elementowi termicznemu) oraz przy **zwarciu** (bezpośrednie zetknięcie przewodu L z N lub PE – reaguje natychmiast dzięki elektromagnesowi).
   - **Co chroni:** przede wszystkim **przewody i mieszkanie przed pożarem**. Nie uratuje człowieka, przez którego płynie śmiertelny prąd np. $0{,}08\ \text{A}$ ($80\ \text{mA}$), bo dla bezpiecznika $16\ \text{A}$ taki prąd wygląda jak mała lampka nocna!

2. **Wyłącznik różnicowoprądowy (RCD, potocznie „różnicówka”):**
   - Bez przerwy porównuje natężenie prądu wpływającego do mieszkania przewodem fazowym (L) z natężeniem prądu wracającego przewodem neutralnym (N).
   - W sprawnym obwodzie te dwa prądy są sobie dokładnie równe: $I_L = I_N$.
   - Jeśli choćby drobna część prądu „ucieka bokiem” – na przykład przez uszkodzoną izolację do obudowy albo **przez ciało człowieka do ziemi** – bilans przestaje się zgadzać ($I_L \neq I_N$). Gdy różnica przekroczy zaledwie **$30\ \text{mA}$** ($0{,}03\ \text{A}$), RCD odcina zasilanie w czasie krótszym niż $0{,}04\ \text{s}$!
   - **Co chroni:** przede wszystkim **życie i zdrowie człowieka**. Rozpoznasz go w rozdzielnicy po przycisku `TEST` (lub `T`), który warto raz na kilka miesięcy wcisnąć, aby sprawdzić, czy mechanizm nie zastał się i od razu wyłącza prąd.

```callout
kind: definicja
title: Przeciążenie i zwarcie
text: '**Przeciążenie** występuje wtedy, gdy do sprawnego obwodu podłączymy zbyt dużo odbiorników jednocześnie i suma ich prądów przekroczy bezpieczną granicę przewodów. **Zwarcie** to gwałtowne połączenie punktów o różnym potencjale (np. przewodu fazowego z neutralnym) drogą o niemal zerowym oporze, co wywołuje błyskawiczny, ogromny skok natężenia prądu.'
```

## Prąd, woda i pierwsza pomoc przy porażeniu

Dla ludzkiego organizmu najbardziej zabójcze jest **natężenie prądu** przepływającego przez ciało – zwłaszcza przez serce i układ nerwowy:

- ok. $1\text{–}5\ \text{mA}$ – wyraźne mrowienie,
- ok. $10\text{–}20\ \text{mA}$ – mimowolny skurcz mięśni, który może uniemożliwić samodzielne puszczenie przewodu,
- powyżej $50\text{–}100\ \text{mA}$ – poważne ryzyko zatrzymania akcji serca (migotania komór) i śmierci.

Dlaczego **woda i elektryczność** to tak śmiertelnie groźne połączenie? Zależność $I = \frac{U}{R}$ działa także w przypadku ciała człowieka. Sucha skóra ma stosunkowo duży opór (kilka tysięcy omów), ale **mokra skóra** oraz woda z kranu (zawierająca rozpuszczone sole i jony, więc dobrze przewodząca prąd!) zmniejszają opór ciała wielokrotnie. Przy tym samym napięciu $230\ \text{V}$ przez mokre ciało przepływa znacznie większy, śmiertelny prąd.

Dlatego w codziennym życiu należy bezwzględnie przestrzegać kilku prostych zasad:
- Nigdy nie używaj podłączonych do gniazdka urządzeń (suszarki, grzejnika, a nawet telefonu podpiętego do ładowarki!) podczas kąpieli w wannie lub pod prysznicem.
- Nie dotykaj wtyczek, gniazdek ani włączników mokrymi rękami.
- Natychmiast wycofuj z użycia przewody z przetartą, pękniętą izolacją oraz luźne, wyrwane ze ściany gniazdka.
- Przed każdą wymianą żarówki wyłącz nie tylko przełącznik na ścianie, lecz najlepiej odpowiedni wyłącznik w rozdzielnicy.

```callout
kind: uwaga
title: Pierwsza pomoc przy porażeniu prądem – NAJPIERW odłącz zasilanie!
text: 'Widząc osobę porażoną prądem, wiele osób instynktownie rzuca się, by ją odciągnąć. **Nigdy nie dotykaj gołymi rękami poszkodowanego, który wciąż ma kontakt z urządzeniem pod napięciem!** Prąd przepłynie wtedy także przez ratownika. **Zawsze zacznij od wyłączenia zasilania** (wyłącznik główny w rozdzielnicy, wyciągnięcie wtyczki suchą ręką albo odsunięcie przewodu suchym przedmiotem nieprzewodzącym, np. drewnianą szczotką). Dopiero gdy miejsce jest w pełni bezpieczne, wezwij pomoc ($112$), sprawdź przytomność i oddech oraz w razie potrzeby rozpocznij resuscytację krążeniowo-oddechową (RKO).'
```

## Sprawdź swoje reakcje i poćwicz

```order
task: Ułóż kroki pierwszej pomocy przy porażeniu prądem w mieszkaniu w prawidłowej, bezpiecznej kolejności.
items:
  - Zadbaj o własne bezpieczeństwo – nie dotykaj poszkodowanego przed przerwaniem obwodu.
  - Natychmiast odłącz zasilanie w rozdzielnicy lub bezpiecznie wyciągnij wtyczkę z gniazdka.
  - Sprawdź przytomność i oddech poszkodowanego w bezpiecznym już otoczeniu.
  - Wezwij pogotowie ratunkowe (numer 112), przekazując informację o porażeniu prądem.
  - Jeśli poszkodowany nie oddycha, rozpocznij resuscytację krążeniowo-oddechową (RKO) i prowadź ją do przyjazdu służb.
```

```match
title: Połącz element domowej sieci z jego rolą
pairs:
  - { left: 'Przewód fazowy (L)', right: 'Doprowadza zmienne napięcie 230 V; zwykle ma brązową lub czarną izolację' }
  - { left: 'Przewód ochronny (PE)', right: 'Żółto-zielony przewód połączony z bolcem i metalowymi obudowami urządzeń' }
  - { left: 'Wyłącznik nadprądowy', right: 'Chroni przewody przed pożarem przy przeciążeniu lub zwarciu (np. 16 A)' }
  - { left: 'Wyłącznik różnicowoprądowy (RCD)', right: 'Wykrywa „ucieczkę” prądu rzędu 30 mA i chroni życie człowieka przed porażeniem' }
  - { left: 'Przewód neutralny (N)', right: 'Niebieski przewód zamykający obwód powrotny prądu podczas normalnej pracy' }
```

```reveal
title: 'Zadanie praktyczne: Pralka i suszarka w jednej łazience'
prompt: 'Obwód gniazdek w łazience ma napięcie $230\ \text{V}$ i wyłącznik nadprądowy $16\ \text{A}$. Czy można na tym samym obwodzie włączyć jednocześnie pralkę w fazie grzania wody ($2100\ \text{W}$) oraz suszarkę do włosów ($1800\ \text{W}$)? Uzasadnij obliczeniami.'
hint: 'Oblicz łączną moc obu urządzeń i wyznacz całkowite natężenie prądu ze wzoru $I = \frac{P}{U}$, a potem porównaj wynik z limitem $16\ \text{A}$.'
intro: 'Dane: $U = 230\ \text{V}$, wyłącznik $16\ \text{A}$, pralka $P_1 = 2100\ \text{W}$, suszarka $P_2 = 1800\ \text{W}$. Szukane: prąd $I$ przy obu urządzeniach włączonych naraz i porównanie z granicą $16\ \text{A}$.'
idea: 'Urządzenia w gniazdkach jednego obwodu są połączone równolegle: każde ma pełne $230\ \text{V}$, a ich moce się sumują. Z łącznej mocy liczymy prąd i porównujemy go z granicą wyłącznika.'
steps:
  - eq: 'P = P_1 + P_2'
    op: 'Podstawiamy moce pralki i suszarki'
    why: 'Każde urządzenie pobiera z sieci swoją porcję energii w każdej sekundzie – obwód musi dostarczyć obie porcje naraz, czyli ich sumę.'
  - eq: 'P = 2100\ \text{W} + 1800\ \text{W} = 3900\ \text{W}'
    op: 'Z $P = U \cdot I$ wyznaczamy prąd – dzielimy obie strony przez $U$'
    why: 'Wyłącznik pilnuje natężenia prądu, a nie mocy – dlatego z mocy trzeba wyznaczyć prąd.'
  - eq: 'I = \frac{P}{U}'
    op: 'Podstawiamy łączną moc i napięcie'
    why: 'Wat na wolt to amper: $\frac{\text{W}}{\text{V}} = \frac{\text{V} \cdot \text{A}}{\text{V}} = \text{A}$ – wynik od razu porównamy z wyłącznikiem.'
  - eq: 'I = \frac{3900\ \text{W}}{230\ \text{V}} \approx 17{,}0\ \text{A}'
    op: 'Porównujemy z granicą wyłącznika'
    why: 'Wyłącznik $16\ \text{A}$ dopuszcza najwyżej $16\ \text{A}$, czyli moc $230\ \text{V} \cdot 16\ \text{A} = 3680\ \text{W}$. Większy prąd mocniej grzeje przewody – grozi ich przegrzaniem.'
final: '17{,}0\ \text{A} > 16\ \text{A}'
result: 'Nie należy uruchamiać obu tych urządzeń naraz na jednym obwodzie $16\ \text{A}$ – dochodzi do **przeciążenia** i wyłącznik nadprądowy po chwili rozłączy obwód. Równoważnie: łączna moc $3900\ \text{W}$ przekracza bezpieczny limit $3680\ \text{W}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Dlaczego wyłącznik różnicowoprądowy (RCD) chroni życie znacznie lepiej niż sam wyłącznik nadprądowy 16 A?
    options:
      - text: Ponieważ wykrywa ucieczkę prądu boczną drogą (np. przez ciało człowieka) już od ok. 30 mA i błyskawicznie odcina zasilanie.
        correct: true
      - text: Ponieważ obniża napięcie w gniazdkach z 230 V do bezpiecznych 12 V.
        feedback: RCD nie zmienia napięcia w sieci – wciąż wynosi ono 230 V, ale w razie upływu prądu wyłącznik odcina obwód w ułamku sekundy.
      - text: Ponieważ działa tylko wtedy, gdy prąd przekroczy 100 A.
        feedback: Przy 100 A człowiek dawno nie przeżyłby porażenia – siła RCD tkwi właśnie w wykrywaniu mikroskopijnej różnicy prądów ok. 30 mA.
  - question: Kiedy przez przewód ochronny PE (połączony z bolcem w gniazdku) płynie prąd?
    options:
      - text: Tylko w sytuacji awarii, na przykład przy przebiciu napięcia na metalową obudowę urządzenia.
        correct: true
      - text: Bez przerwy podczas normalnej pracy każdego włączonego urządzenia.
        feedback: Podczas normalnej pracy prąd płynie przewodem fazowym (L) i wraca neutralnym (N); w przewodzie PE prąd wynosi zero.
      - text: Tylko w nocy, gdy urządzenia przechodzą w tryb czuwania.
        feedback: Przewód ochronny służy wyłącznie bezpieczeństwu przy awarii izolacji.
  - question: Co należy zrobić w pierwszej kolejności, gdy ktoś w pokoju zostaje porażony prądem i wciąż trzyma uszkodzony przewód?
    options:
      - text: Natychmiast odłączyć zasilanie (np. wyłącznikiem w rozdzielnicy), nie dotykając poszkodowanego gołymi rękami.
        correct: true
      - text: Jak najszybciej złapać poszkodowanego za ręce i odciągnąć go od przewodu.
        feedback: To skrajnie niebezpieczne – bez odłączenia napięcia prąd przepłynie przez ciało ratownika!
      - text: Oblać uszkodzone urządzenie wodą, żeby nie doszło do pożaru.
        feedback: Woda przewodzi prąd i dramatycznie zwiększa ryzyko śmiertelnego porażenia wszystkich w pobliżu!
  - question: Dlaczego mokra skóra w łazience wielokrotnie zwiększa ryzyko śmiertelnego porażenia prądem?
    options:
      - text: Woda z rozpuszczonymi solami znacznie obniża opór elektryczny skóry, więc przy tym samym napięciu 230 V płynie dużo większy prąd.
        correct: true
      - text: Woda podnosi napięcie w gniazdku powyżej 230 V.
        feedback: 'Napięcie w sieci pozostaje równe $230\ \text{V}$, zmienia się opór ciała człowieka ($I = \frac{U}{R}$).'
      - text: Woda sprawia, że prąd przemienny zamienia się w prąd stały.
        feedback: Rodzaj prądu nie ulega zmianie; decyduje gwałtowny spadek oporu elektrycznego.
  - question: Które zdania o domowej sieci elektrycznej są prawdziwe?
    multiple: true
    options:
      - { text: 'Gniazdka w pokoju są połączone równolegle, dlatego prądy włączonych urządzeń sumują się w przewodzie zasilającym.', correct: true }
      - { text: 'Częstotliwość prądu przemiennego w polskich gniazdkach wynosi 50 Hz, a napięcie skuteczne 230 V.', correct: true }
      - { text: 'Przewód ochronny PE ma charakterystyczną żółto-zieloną izolację.', correct: true }
      - { text: 'Wyłącznik nadprądowy 16 A zadziała zawsze, gdy przez człowieka popłynie prąd o natężeniu 50 mA.' }
    explanation: Bezpiecznik nadprądowy 16 A chroni przewody przed prądami powyżej 16 A (przeciążenie i zwarcie), natomiast przed śmiertelnym prądem 50 mA płynącym przez ciało do ziemi chroni wyłącznik różnicowoprądowy (RCD).
```

## Podsumowanie

- W domowej sieci elektrycznej płynie **prąd przemienny** ($230\ \text{V}$, $50\ \text{Hz}$), a gniazdka są połączone **równolegle**, co zapewnia każdemu urządzeniu pełne napięcie, ale powoduje sumowanie się prądów i ryzyko **przeciążenia** obwodu.
- Do nowoczesnego gniazdka prowadzą trzy przewody: **fazowy (L)** doprowadzający napięcie, **neutralny (N)** zamykający obwód oraz **ochronny (PE, bolec)** połączony z uziemieniem i metalowymi obudowami urządzeń.
- **Wyłącznik nadprądowy** chroni instalację przed pożarem w razie przeciążenia lub zwarcia, natomiast **wyłącznik różnicowoprądowy (RCD)** wykrywa ucieczkę prądu już od $30\ \text{mA}$ i chroni życie człowieka.
- Woda drastycznie obniża opór skóry i wielokrotnie zwiększa natężenie prądu rażeniowego – dlatego w łazience i przy mokrych rękach należy zachować bezwzględną ostrożność.
- Przy porażeniu prądem **pierwszym i najważniejszym krokiem jest bezpieczne odłączenie zasilania**, a dopiero potem udzielanie pomocy poszkodowanemu i wezwanie numeru $112$.
