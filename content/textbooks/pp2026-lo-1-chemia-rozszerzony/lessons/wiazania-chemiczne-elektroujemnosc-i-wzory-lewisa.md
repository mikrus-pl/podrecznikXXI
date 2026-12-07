---
title: "Wiązania chemiczne, elektroujemność Paulinga i wzory elektronowe Lewisa"
requirements: ["III.1", "III.2"]
minutes: 45
status: recenzja
goals:
  - przewidzisz rodzaj wiązania chemicznego (jonowe, kowalencyjne niespolaryzowane i spolaryzowane, metaliczne) z wykorzystaniem skali elektroujemności Paulinga i uwzględnieniem znanych wyjątków,
  - wyjaśnisz mechanizm powstawania wiązania koordynacyjnego (donorowo-akceptorowego) oraz wskażesz donora i akceptora w typowych cząsteczkach i jonach,
  - systematycznie narysujesz wzory elektronowe Lewisa z zaznaczeniem wszystkich par wiążących i wolnych par elektronowych dla $\text{H}_3\text{O}^+$, $\text{NH}_4^+$, $\text{CO}$, $\text{O}_3$, $\text{SO}_2$, $\text{SO}_3$, $\text{HNO}_3$ i $\text{H}_2\text{SO}_4$,
  - rozpoznasz związki o mieszanym charakterze wiązań (np. sole amonowe, wodorotlenki i sole kwasów tlenowych).
keywords: [elektroujemność Paulinga, wiązanie jonowe, wiązanie kowalencyjne, polaryzacja wiązania, wiązanie koordynacyjne, wiązanie metaliczne, wzory Lewisa, wolne pary elektronowe]
---

## Dlaczego azot w HNO₃ nie może utworzyć pięciu „zwykłych” wiązań?

W szkole podstawowej wzory strukturalne budowano jak układankę z wartościowości: skoro azot w kwasie azotowym(V) jest pięciowartościowy, rysowano od niego pięć kresek. Na poziomie rozszerzonym widzisz od razu sprzeczność: azot leży w 2. okresie, ma wyłącznie cztery orbitale walencyjne ($2s, 2p_x, 2p_y, 2p_z$), więc **nigdy nie może otoczyć się więcej niż ośmioma elektronami** (czterema parami elektronowymi)! Rozwiązaniem tej zagadki jest **wiązanie koordynacyjne (donorowo-akceptorowe)** oraz precyzyjne rysowanie **wzorów elektronowych Lewisa**.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli chcesz odświeżyć podstawy wiązań kowalencyjnych, jonowych i metalicznych z poziomu podstawowego, wybierz odpowiednią kartę.'
tabs:
  - label: 'Wiązanie kowalencyjne i wzory elektronowe'
    text: 'Atomy niemetali uwspólniają elektrony walencyjne, dążąc do trwałego dubletu (dla $\text{H}$) lub oktetu elektronowego.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: 'Wróć do lekcji o wiązaniu kowalencyjnym'
  - label: 'Elektroujemność i polaryzacja'
    text: 'W wiązaniu spolaryzowanym wspólna para elektronów przesuwa się ku atomowi bardziej elektroujemnemu, tworząc ładunki cząstkowe $\delta^+$ i $\delta^-$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: 'Wróć do lekcji o elektroujemności'
  - label: 'Wiązanie jonowe'
    text: 'Przy dużej różnicy elektroujemności (metal + niemetal) powstają kationy i aniony przyciągające się elektrostatycznie w sieci krystalicznej.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-jonowe-i-dysocjacja-dipolowa
    linkLabel: 'Przypomnij wiązanie jonowe'
  - label: 'Wiązanie metaliczne'
    text: 'W metalach kationy zanurzone są w zdelokalizowanej chmurze („morzu”) elektronów walencyjnych.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-metaliczne-i-przewodnictwo
    linkLabel: 'Przypomnij wiązanie metaliczne'
```

---

## Skala elektroujemności Paulinga i ciągłość rodzajów wiązań

**Elektroujemność ($E$)** to zdolność atomu danego pierwiastka do przyciągania elektronów biorących udział w tworzeniu wiązania chemicznego. W **skali Paulinga** wartości mieszczą się od $0{,}7$ (frans, cez) do $4{,}0$ (dokładniej $3{,}98$ – fluor). Elektroujemność **rośnie w okresie od lewej do prawej** i **maleje w grupie z góry na dół**.

Zbadaj na poniższej scenie, jak zmiana różnicy elektroujemności $\Delta E = |E_A - E_B|$ płynnie przesuwa gęstość elektronową od wiązania kowalencyjnego niespolaryzowanego aż do wiązania jonowego.

```scene
model: chemia/wiazanie-kowalencyjne-i-dipol
title: 'Wspólna para elektronów a różnica elektroujemności ΔE'
caption: 'Niebieska chmura przedstawia wspólną parę elektronów. Wybierz parę atomów lub przesuwaj suwak ΔE, aby zaobserwować przejście od wiązania niespolaryzowanego przez spolaryzowane aż do jonowego.'
height: 460
params: { tryb: polaryzacja }
controls:
  - id: para
    label: Wiązanie
    type: choice
    value: HH
    options: [{ value: HH, label: H–H }, { value: CH, label: C–H }, { value: HCl, label: H–Cl }, { value: OH, label: O–H }, { value: NaCl, label: Na i Cl }]
  - { id: de, label: ΔE, type: slider, min: 0, max: 3.3, step: 0.1, value: 0 }
steps:
  - title: 'Wiązanie kowalencyjne niespolaryzowane (ΔE = 0)'
    text: 'W cząsteczce $\text{H}_2$ oba atomy przyciągają wspólną parę jednakowo ($\Delta E = 0$). Chmura jest idealnie symetryczna – brak ładunków cząstkowych.'
    state: { para: HH, de: 0 }
  - title: 'Granica wiązania niespolaryzowanego (C–H)'
    text: 'Dla wiązania $\text{C}-\text{H}$ różnica elektroujemności wynosi ok. $0{,}3$–$0{,}35$. Przy $\Delta E < 0{,}4$ wiązanie traktujemy jako **kowalencyjne niespolaryzowane** (w chemii organicznej uznaje się je czasem za bardzo słabo spolaryzowane).'
    state: { para: CH, de: 0.3 }
  - title: 'Wiązanie kowalencyjne spolaryzowane (H–Cl i O–H)'
    text: 'W $\text{HCl}$ ($\Delta E \approx 1{,}0$) oraz $\text{O}-\text{H}$ ($\Delta E \approx 1{,}2$) para elektronów jest przesunięta ku atomowi bardziej elektroujemnemu, co rodzi ładunki cząstkowe $\delta^+$ i $\delta^-$.'
    state: { para: HCl, de: 1.0 }
    focus: ladunki
  - title: 'Przejście w wiązanie jonowe (NaCl)'
    text: 'W $\text{NaCl}$ ($\Delta E = 3{,}16 - 0{,}93 \approx 2{,}2 \ge 1{,}7$) para elektronów przechodzi w całości do chloru. Powstają odrębne jony $\text{Na}^+$ i $\text{Cl}^-$.'
    state: { para: NaCl, de: 2.2 }
  - title: 'Twoja kolej'
    text: 'Przesuwaj suwak $\Delta E$ od $0$ do $3{,}0$ i obserwuj zachowanie chmury elektronowej oraz moment pojawienia się ładunków $\delta$ i pełnych jonów.'
    state: { para: OH, de: 1.2 }
parts:
  - id: chmura
    name: Wspólna para elektronów
    text: 'Im większe $\Delta E$, tym silniej gęstość elektronowa przesuwa się w stronę atomu bardziej elektroujemnego.'
  - id: atom-slabszy
    name: Atom mniej elektroujemny
    text: 'Zyskuje ładunek cząstkowy $\delta^+$, a przy wiązaniu jonowym oddaje elektron i staje się kationem.'
  - id: atom-silniejszy
    name: Atom bardziej elektroujemny
    text: 'Zyskuje ładunek cząstkowy $\delta^-$, a przy wiązaniu jonowym przyjmuje elektron i staje się anionem.'
  - id: ladunki
    name: Ładunki cząstkowe
    text: '$\delta^+$ i $\delta^-$ to ułamkowe ładunki wynikające z niesymetrycznego rozkładu wspólnej chmury elektronowej.'
  - id: skala
    name: Skala ΔE
    text: 'Orientacyjne progi: do ok. $0{,}4$ – wiązanie niespolaryzowane, od $0{,}4$ do $1{,}7$ – spolaryzowane, od $1{,}7$ – jonowe. Wyjątki (np. $\text{HF}$, $\text{NaH}$) opisuje tabela niżej.'
```

### Przegląd typów wiązań i ważne wyjątki od kryterium ΔE

| Typ wiązania | Kryterium orientacyjne | Istota oddziaływania | Przykłady |
|---|---|---|---|
| **Kowalencyjne niespolaryzowane** | $0 \le \Delta E < 0{,}4$ | Symetryczne uwspólnienie pary (lub par) elektronów między atomami niemetali | $\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{Cl}_2$, $\text{PH}_3$, $\text{CS}_2$, wiązania $\text{C}-\text{C}$ i $\text{C}-\text{H}$ |
| **Kowalencyjne spolaryzowane** | $0{,}4 \le \Delta E < 1{,}7$ | Niesymetryczne uwspólnienie elektronów (przesunięcie w stronę bardziej elektroujemnego atomu, $\delta^+$ i $\delta^-$) | $\text{HCl}$, $\text{H}_2\text{O}$, $\text{NH}_3$, $\text{CO}_2$, $\text{SO}_2$, **$\text{HF}$** (wyjątek!) |
| **Kowalencyjne koordynacyjne** | Podtyp wiązania kowalencyjnego | Oba elektrony wspólnej pary pochodzą od **jednego** atomu (**donora**), a drugi atom (**akceptor**) udostępnia pusty orbital | $\text{H}_3\text{O}^+$, $\text{NH}_4^+$, $\text{CO}$, $\text{O}_3$, $\text{HNO}_3$, $\text{SO}_2$, $\text{SO}_3$, $\text{H}_2\text{SO}_4$ |
| **Jonowe** | $\Delta E \ge 1{,}7$ (zwykle metal + niemetal) | Bezkierunkowe przyciąganie elektrostatyczne kationów i anionów w sieci krystalicznej | $\text{NaCl}$, $\text{KBr}$, $\text{MgO}$, $\text{CaF}_2$, **$\text{LiH}$, $\text{NaH}$** (wyjątki!), wiązanie $\text{NH}_4^+$–$\text{Cl}^-$ |
| **Metaliczne** | Atomy metali (małe $E$, wolne orbitale walencyjne) | Bezkierunkowe przyciąganie kationów metalu w węzłach sieci przez wspólny, zdelokalizowany gaz elektronowy | $\text{Na}$, $\text{Fe}$, $\text{Cu}$, $\text{Al}$, stopy metali |

```callout
kind: uwaga
title: 'Kryterium ΔE = 1,7 nie jest absolutne – zapamiętaj wyjątki maturalne!'
text: |
  1. **Fluorowodór $\text{HF}$** oraz **$\text{SiF}_4$**: mimo że $\Delta E(\text{H}-\text{F}) = 4{,}0 - 2{,}2 = 1{,}8 \ge 1{,}7$ (a dla $\text{Si}-\text{F}$ aż $2{,}1$), są to związki niemetalu z niemetalem albo z półmetalem (krzem), tworzące odrębne cząsteczki o wiązaniach **kowalencyjnych silnie spolaryzowanych** (ciekły $\text{HF}$ nie przewodzi prądu jak stopione sole!).
  2. **Wodorki metali 1. i 2. grupy** ($\text{LiH}$, $\text{NaH}$, $\text{CaH}_2$): mimo że $\Delta E \approx 1{,}2\text{–}1{,}3 < 1{,}7$, tworzą sieci jonowe z kationem metalu i anionem wodorkowym $\text{H}^-$ – mają **wiązanie jonowe**.
  3. **Sole kwasów tlenowych, wodorotlenki i sole amonowe** (np. $\text{NaOH}$, $\text{K}_2\text{SO}_4$, $\text{NH}_4\text{Cl}$): zawierają jednocześnie wiązania **jonowe** (między kationem a anionem) oraz **kowalencyjne** (wewnątrz jonu złożonego)! W $\text{NH}_4\text{Cl}$ występują aż trzy rodzaje wiązań: kowalencyjne spolaryzowane, koordynacyjne i jonowe.
```

---

## Wiązanie koordynacyjne (donorowo-akceptorowe)

Zobacz najpierw, skąd pochodzą elektrony wspólnej pary – każda kropka ma kolor atomu, od którego pochodzi.

```scene
model: chemia/lewis-wiazanie-koordynacyjne
title: 'Skąd pochodzi para elektronowa? Wiązanie koordynacyjne krok po kroku'
caption: 'Kropka to elektron walencyjny w kolorze atomu, od którego pochodzi: wodór – jasny, azot – niebieski, tlen – czerwony, siarka – żółta, węgiel – szary; pomarańczowa kropka to elektron z ładunku anionu. Wybierz drobinę i przechodź etapy. Wzory w modelu oktetowym, jak w tabeli lekcji; układ atomów jak na kartce, nie kształt cząsteczki.'
height: 460
params: { drobina: 'NH4+', etap: 0 }
controls:
  - id: drobina
    label: Drobina
    type: choice
    value: 'NH4+'
    options: [{ value: 'NH4+', label: 'NH₄⁺' }, { value: 'H3O+', label: 'H₃O⁺' }, { value: CO, label: 'CO' }, { value: O3, label: 'O₃' }, { value: SO2, label: 'SO₂' }, { value: SO3, label: 'SO₃' }, { value: HNO3, label: 'HNO₃' }, { value: H2SO4, label: 'H₂SO₄' }, { value: 'NO3-', label: 'NO₃⁻' }]
  - id: etap
    label: Etap
    type: choice
    value: 0
    options: [{ value: 0, label: '1. atomy' }, { value: 1, label: '2. wiązania' }, { value: 2, label: '3. koordynacyjne' }, { value: 3, label: '4. wzór' }]
steps:
  - title: 'Amoniak i jon H⁺: same elektrony walencyjne'
    text: 'Azot ma $5$ elektronów walencyjnych (niebieskie kropki), każdy z trzech atomów wodoru – po jednym (jasne). Jon $\text{H}^+$ nie ma żadnego elektronu. Razem $5 + 3 \cdot 1 + 0 = 8$ elektronów, czyli $4$ pary.'
    state: { drobina: 'NH4+', etap: 0 }
  - title: 'Zwykłe wiązania N–H'
    text: 'W każdej wspólnej parze $\text{N}-\text{H}$ jedna kropka jest niebieska, a druga jasna – każdy atom daje jeden elektron. Azotowi zostaje wolna para, a $\text{H}^+$ ma pusty orbital $1s$ (przerywane kółko).'
    state: { drobina: 'NH4+', etap: 1 }
    focus: luka
  - title: 'Wiązanie koordynacyjne N → H'
    text: 'Wolna para azotu przechodzi między $\text{N}$ i $\text{H}^+$ – obie kropki tej pary są niebieskie. Azot jest **donorem** pary, $\text{H}^+$ – **akceptorem**. Strzałka biegnie od donora do akceptora.'
    state: { drobina: 'NH4+', etap: 2 }
    focus: para-koordynacyjna
  - title: 'Wzór elektronowy kationu amonowego'
    text: 'We wzorze każda wspólna para to kreska, a wiązanie koordynacyjne – strzałka $\text{N} \to \text{H}$. Po utworzeniu jonu wszystkie cztery wiązania $\text{N}-\text{H}$ są jednakowe, a ładunek $+$ należy do całego jonu (nawias kwadratowy).'
    state: { drobina: 'NH4+', etap: 3 }
  - title: 'CO: donorem jest tlen'
    text: 'W tlenku węgla(II) dwie wspólne pary są zwykłe – w każdej jedna kropka od węgla, jedna od tlenu. Trzecia para pochodzi w całości od tlenu (dwie czerwone kropki). Dzięki niej węgiel ma oktet.'
    state: { drobina: CO, etap: 2 }
    focus: para-koordynacyjna
  - title: 'HNO₃: czwarta para azotu'
    text: 'Azot tworzy wiązanie z grupą $-\text{OH}$ i wiązanie podwójne z tlenem – ma już $8$ elektronów, w tym jedną wolną parę. Tę parę oddaje trzeciemu atomowi tlenu, który ma pusty orbital. Azot nie ma więc pięciu zwykłych wiązań, tylko cztery pary wiążące.'
    state: { drobina: HNO3, etap: 2 }
    focus: para-koordynacyjna
  - title: 'Twoja kolej'
    text: 'Wybierz anion $\text{NO}_3^-$ – ten sam, który opisuje algorytm niżej – i przejdź wszystkie etapy. Skąd wzięła się pomarańczowa kropka i przy którym atomie tlenu zostaje?'
    state: { drobina: 'NO3-', etap: 0 }
parts:
  - id: donor
    name: Donor pary
    text: 'Atom, który daje do wiązania koordynacyjnego swoją wolną parę elektronową.'
  - id: akceptor
    name: Akceptor pary
    text: 'Atom albo jon z pustym orbitalem (np. $\text{H}^+$), który przyjmuje parę od donora.'
  - id: para-koordynacyjna
    name: Para koordynacyjna
    text: 'Wspólna para, w której oba elektrony pochodzą od donora. Po utworzeniu nie różni się od innych wiązań kowalencyjnych.'
  - id: luka
    name: Pusty orbital akceptora
    text: 'Miejsce na parę elektronów donora.'
  - id: pary-wiazace
    name: Zwykłe pary wiążące
    text: 'Każdy z dwóch atomów daje do pary jeden elektron.'
  - id: wolne-pary
    name: Wolne pary elektronowe
    text: 'Pary, które należą do jednego atomu i nie tworzą wiązania.'
  - id: bilans
    name: Bilans elektronów
    text: 'Suma elektronów walencyjnych (z poprawką na ładunek jonu) i liczba par – liczone z kropek na rysunku.'
```

```callout
kind: definicja
title: 'Wiązanie koordynacyjne (donorowo-akceptorowe)'
text: |
  **Wiązanie koordynacyjne** to odmiana wiązania kowalencyjnego, w której wspólna para elektronowa pochodzi w całości od jednego atomu (lub jonu) – **donora** (posiadającego wolną parę elektronową) – i zostaje udostępniona drugiemu atomowi (lub jonowi) – **akceptorowi** (posiadającemu pusty orbital / lukę elektronową). W schematach zaznacza się je czasem strzałką $\to$ skierowaną od donora do akceptora, lecz **po utworzeniu niczym nie różni się od zwykłego wiązania kowalencyjnego**.
```

Najważniejsze przykłady powstawania wiązania koordynacyjnego:
- **Kation oksoniowy $\text{H}_3\text{O}^+$**: cząsteczka wody (donor – tlen ma $2$ wolne pary) przyłącza proton $\text{H}^+$ (akceptor – ma pusty orbital $1s^0$). Po powstaniu wszystkie trzy wiązania $\text{O}-\text{H}$ są identyczne (jednakowa długość i energia), a na atomie tlenu zostaje $1$ wolna para.
- **Kation amonowy $\text{NH}_4^+$**: cząsteczka amoniaku $\text{NH}_3$ (donor – azot ma $1$ wolną parę) przyłącza proton $\text{H}^+$ (akceptor). Wszystkie cztery wiązania $\text{N}-\text{H}$ są równocenne; na atomie azotu nie zostaje żadna wolna para.
- **Tlenek węgla(II) $\text{CO}$**: węgiel ($4\ \text{e}^-$ walencyjne) i tlen ($6\ \text{e}^-$ walencyjnych) tworzą dwa zwykłe wiązania kowalencyjne, po czym węgiel ma dopiero $6$ elektronów (brakuje mu pary do oktetu). Tlen oddaje więc jedną ze swoich wolnych par na **trzecie, koordynacyjne wiązanie $\text{O} \to \text{C}$**. W efekcie powstaje wiązanie potrójne ($:\text{C}\equiv\text{O}:$), a oba atomy uzyskują oktet i mają po jednej wolnej parze elektronowej!
- **Ozon $\text{O}_3$, tlenki $\text{SO}_2$, $\text{SO}_3$ oraz kwasy $\text{HNO}_3$, $\text{H}_2\text{SO}_4$**: gdy atom centralny osiągnie już oktet, a musi przyłączyć kolejne atomy tlenu (każdy atom tlenu potrzebuje $2$ elektronów do oktetu), atom centralny oddaje im po swojej wolnej parze elektronowej, tworząc wiązania koordynacyjne ($\text{O} \to \text{O}$, $\text{N} \to \text{O}$, $\text{S} \to \text{O}$).

```callout
kind: wskazowka
title: 'Model oktetowy a model wiązań podwójnych dla siarki (SO₂, SO₃, H₂SO₄)'
text: |
  Pierwiastki **2. okresu** ($\text{C}, \text{N}, \text{O}, \text{F}$) mają tylko $4$ orbitale walencyjne ($2s, 2p$) – **bezwzględnie podlegają regule oktetu** (dlatego w $\text{HNO}_3$ i $\text{O}_3$ wiązanie koordynacyjne jest jedynym poprawnym zapisem!). Natomiast dla pierwiastków **3. okresu** (np. siarki w $\text{SO}_2$, $\text{SO}_3$, $\text{H}_2\text{SO}_4$ czy fosforu w $\text{H}_3\text{PO}_4$) na maturze CKE dopuszcza się zarówno zapis **z zachowaniem oktetu** (z wiązaniami koordynacyjnymi $\text{S} \to \text{O}$, bez rozszerzania oktetu), jak i zapis **z wiązaniami podwójnymi $\text{S}=\text{O}$** (rozszerzony oktet). W tej lekcji pokażemy przede wszystkim klasyczny model oktetowy z wiązaniami koordynacyjnymi, zaznaczając, gdzie dopuszczalna jest postać z wiązaniami podwójnymi.
```

---

## Systematyczny algorytm rysowania wzorów elektronowych Lewisa

Zamiast zgadywać kreski i kropki, stosuj zawsze ten sam pięciokrokowy algorytm – działa dla każdej cząsteczki i jonu złożonego!

```steps
title: 'Pięć kroków do bezbłędnego wzoru Lewisa (przykład: anion azotanowy(V) NO₃⁻)'
steps:
  - title: 'Krok 1 – Policz całkowitą liczbę elektronów walencyjnych (N_e)'
    text: 'Zsumuj elektrony walencyjne wszystkich atomów. Dla **anionu** dodaj liczbę elektronów równą ładunkowi, dla **kationu** – odejmij! Dla $\text{NO}_3^-$: $N_e = 5\ (\text{N}) + 3 \cdot 6\ (\text{O}) + 1\ (\text{ładunek } -1) = 24\ \text{e}^-$, czyli **$12$ par elektronowych**.'
  - title: 'Krok 2 – Ustaw atom centralny i połącz go wiązaniami pojedynczymi'
    text: 'Atomem centralnym jest zazwyczaj atom mniej elektroujemny (ale nigdy wodór!). W $\text{NO}_3^-$ w środku stoi $\text{N}$, połączony pojedynczo z trzema atomami $\text{O}$. Zużyliśmy $3$ pary wiążące; zostało $12 - 3 = 9$ par.'
  - title: 'Krok 3 – Uzupełnij oktety (lub dublety dla H) atomów zewnętrznych'
    text: 'Każdemu z trzech atomów tlenu dopisujemy po $3$ wolne pary elektronowe, aby miał oktet ($3 \cdot 3 = 9$ par). Pozostało $9 - 9 = 0$ wolnych par do rozdania.'
  - title: 'Krok 4 – Sprawdź oktet atomu centralnego i w razie potrzeby utwórz wiązania wielokrotne'
    text: 'Azot ma na razie tylko $3$ pary ($6$ elektronów) – brakuje mu $1$ pary do oktetu! Przesuwamy więc $1$ wolną parę z jednego z atomów tlenu między $\text{N}$ i $\text{O}$, tworząc wiązanie podwójne $\text{N}=\text{O}$. Teraz azot ma $4$ pary ($8\ \text{e}^-$), każdy tlen ma $4$ pary ($8\ \text{e}^-$), a łączna liczba par to nadal $12$.'
  - title: 'Krok 5 – Wskaż wiązanie koordynacyjne i zamknij jon w nawiasie kwadratowym'
    text: 'W $\text{NO}_3^-$ azot wnosi $5$ elektronów, więc po utworzeniu wiązania podwójnego ($\text{N}=\text{O}$) i jednego pojedynczego ($\text{N}-\text{O}^-$) zostaje mu $1$ wolna para, którą oddaje trzeciemu tlenowi jako **wiązanie koordynacyjne $\text{N} \to \text{O}$**. Cały jon ujmujemy w nawias $[\dots]^-$ (w rzeczywistości wszystkie trzy wiązania $\text{N}-\text{O}$ są równocenne wskutek delokalizacji elektronów).'
done: 'Algorytm Lewisa gotowy!'
```

### Zestawienie obowiązkowych wzorów Lewisa (model oktetowy)

| Drobina | Liczba $\text{e}^-$ walencyjnych (par) | Liczba wiązań przy atomie centralnym | Wolne pary na atomie centralnym | Wolne pary na atomach zewnętrznych (łącznie) | Wiązanie koordynacyjne |
|---|---|---|---|---|---|
| $\text{H}_3\text{O}^+$ | $8\ \text{e}^-$ ($4$ pary) | $3$ pojedyncze $\text{O}-\text{H}$ | $1$ | $0$ | $1$ ($\text{O} \to \text{H}^+$) |
| $\text{NH}_4^+$ | $8\ \text{e}^-$ ($4$ pary) | $4$ pojedyncze $\text{N}-\text{H}$ | $0$ | $0$ | $1$ ($\text{N} \to \text{H}^+$) |
| $\text{CO}$ | $10\ \text{e}^-$ ($5$ par) | $1$ potrójne $\text{C}\equiv\text{O}$ | $1$ (na $\text{C}$) | $1$ (na $\text{O}$) | $1$ ($\text{O} \to \text{C}$) |
| $\text{O}_3$ | $18\ \text{e}^-$ ($9$ par) | $1$ podwójne, $1$ pojedyncze (koord.) | $1$ | $5$ ($2$ i $3$) | $1$ ($\text{O} \to \text{O}$) |
| $\text{SO}_2$ | $18\ \text{e}^-$ ($9$ par) | $1$ podwójne $\text{S}=\text{O}$, $1$ koord. $\text{S}\to\text{O}$ | $1$ | $5$ ($2$ i $3$) | $1$ ($\text{S} \to \text{O}$) |
| $\text{SO}_3$ | $24\ \text{e}^-$ ($12$ par) | $1$ podwójne $\text{S}=\text{O}$, $2$ koord. $\text{S}\to\text{O}$ | $0$ | $8$ ($2$, $3$, $3$) | $2$ ($\text{S} \to \text{O}$) |
| $\text{HNO}_3$ | $24\ \text{e}^-$ ($12$ par) | $\text{H}-\text{O}-\text{N}(=\text{O})(\to\text{O})$ | $0$ | $7$ ($2$ na $-\text{OH}$, $2$ na $=\text{O}$, $3$ na $\to\text{O}$) | $1$ ($\text{N} \to \text{O}$) |
| $\text{H}_2\text{SO}_4$ | $32\ \text{e}^-$ ($16$ par) | $(\text{H}-\text{O}-)_2\text{S}(\to\text{O})_2$ | $0$ | $10$ ($2\times 2$ na $-\text{OH}$, $2\times 3$ na $\to\text{O}$) | $2$ ($\text{S} \to \text{O}$) |

*(Uwaga: w kwasach tlenowych takich jak $\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{H}_2\text{CO}_3$, $\text{H}_3\text{PO}_4$ atomy wodoru są zawsze przyłączone do **atomów tlenu** jako grupy $-\text{OH}$, a nie bezpośrednio do atomu centralnego! Wyjątkami poznawanymi później są m.in. kwasy $\text{H}_3\text{PO}_3$ i $\text{H}_3\text{PO}_2$.)*

---

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1 – Wzór elektronowy Lewisa cząsteczki kwasu azotowego(V) HNO₃'
intro: 'Wyznacz liczbę elektronów walencyjnych, par wiążących i wolnych par elektronowych w cząsteczce $\text{HNO}_3$ oraz zapisz jej schemat wiązań z zaznaczeniem wiązania koordynacyjnego.'
steps:
  - label: 'Bilans elektronów walencyjnych'
    eq: 'N_e(\text{HNO}_3) = 1 \cdot 1\ (\text{H}) + 1 \cdot 5\ (\text{N}) + 3 \cdot 6\ (\text{O}) = 24\ \text{e}^- = 12\ \text{par}'
    op: 'Sumujemy elektrony walencyjne wszystkich pięciu atomów'
  - label: 'Szkielet atomów (wodór połączony z tlenem!)'
    eq: '\text{H}-\text{O}-\text{N}(-\text{O})(-\text{O}) \implies 4\ \text{pary wiążące},\ \text{zostaje } 8\ \text{par}'
    op: 'Łączymy szkielet pojedynczymi wiązaniami ($\text{H}$ zawsze przy tlenie grupy $-\text{OH}$)'
  - label: 'Dopełnienie oktetu azotu i atomów tlenu'
    eq: '\text{H}-\ddot{\text{O}}:-\text{N}(=\ddot{\text{O}}:)(\to\ddot{\text{O}}\text{:}:)'
    op: 'Jedną parę z tlenu przesuwamy na wiązanie podwójne $\text{N}=\text{O}$, aby azot uzyskał oktet'
    why: 'Azot ($2.$ okres) ma dokładnie $4$ pary wiążące ($8\ \text{e}^-$): jedno wiązanie pojedyncze z $-\text{OH}$, jedno podwójne $=\text{O}$ i jedno koordynacyjne $\text{N} \to \text{O}$. Nie ma wolnej pary.'
  - label: 'Sprawdzenie bilansu par elektronowych'
    eq: '\text{pary wiążące} = 5\ (\text{w tym } 1\ \text{koord.}), \qquad \text{wolne pary} = 2 + 2 + 3 = 7, \qquad 5 + 7 = 12'
    op: 'Liczymy pary wiążące i wolne pary na trzech atomach tlenu'
final: '\text{HNO}_3:\ 5\ \text{par wiążących (w tym } 1\ \text{koord. N}\to\text{O)},\ 7\ \text{wolnych par}'
```

```derivation
title: 'Przykład 2 – Donor, akceptor i wzory Lewisa dla NH₄⁺ oraz CO'
intro: 'Zapisz mechanizm powstawania kationu amonowego $\text{NH}_4^+$ i cząsteczki $\text{CO}$ z wyraźnym wskazaniem donora i akceptora pary elektronowej.'
parts:
  - label: 'a) Kation amonowy NH₄⁺'
    task: '\text{NH}_3 + \text{H}^+ \longrightarrow \text{NH}_4^+'
    idea: 'Policz elektrony walencyjne kationu (odejmij $1$ za ładunek $+1$) i wskaż źródło czwartej pary wiążącej.'
    steps:
      - eq: 'N_e(\text{NH}_4^+) = 5 + 4 \cdot 1 - 1 = 8\ \text{e}^- = 4\ \text{pary}'
        op: 'Obliczamy całkowitą liczbę par elektronowych w kationie'
      - eq: '\text{H}_3\text{N}: + \text{H}^+\ (1s^0) \longrightarrow [\text{H}_3\text{N}\to\text{H}]^+'
        op: 'Amoniak (donor) oddaje wolną parę azotu na pusty orbital $1s$ kationu $\text{H}^+$ (akceptor)'
        why: 'W gotowym jonie $\text{NH}_4^+$ wszystkie cztery wiązania $\text{N}-\text{H}$ są całkowicie równocenne, a ładunek $+1$ rozkłada się na cały jon.'
    final: '\text{NH}_4^+:\ 4\ \text{pary wiążące},\ 0\ \text{wolnych par};\ \text{donor: N w }\text{NH}_3,\ \text{akceptor: }\text{H}^+'
  - label: 'b) Tlenek węgla(II) CO'
    task: 'N_e(\text{CO}) = 4 + 6 = 10\ \text{e}^- = 5\ \text{par}'
    idea: 'Po utworzeniu wiązania podwójnego węgiel wciąż ma tylko $6\ \text{e}^-$ – potrzebuje trzeciego, koordynacyjnego wiązania od tlenu.'
    steps:
      - eq: '\text{C}\ (4\ \text{e}^-) + \text{O}\ (6\ \text{e}^-) \longrightarrow\ :\!\text{C}\equiv\text{O}\!:'
        op: 'Tworzą się $2$ zwykłe wiązania kowalencyjne i $1$ wiązanie koordynacyjne $\text{O} \to \text{C}$'
      - eq: '\text{oktet C: } 3\ \text{pary wiążące} + 1\ \text{wolna} = 8\ \text{e}^-;\quad \text{oktet O: } 3 + 1 = 8\ \text{e}^-'
        op: 'Weryfikujemy oktet obu atomów i sumę par ($3 + 1 + 1 = 5$)'
    final: '\text{CO}:\ 3\ \text{pary wiążące (w tym } 1\ \text{koord. O}\to\text{C)},\ 2\ \text{wolne pary}'
```

```derivation
title: 'Przykład 3 – Rozpoznawanie wszystkich typów wiązań w NH₄Cl, NaOH i K₂SO₄'
intro: 'Wymień wszystkie rodzaje wiązań chemicznych występujących w ciałach stałych o wzorach: $\text{NH}_4\text{Cl}$, $\text{NaOH}$ oraz $\text{K}_2\text{SO}_4$.'
steps:
  - label: 'Chlorek amonu NH₄Cl'
    eq: '\text{NH}_4\text{Cl} \leftrightarrow \text{NH}_4^+\ \text{i}\ \text{Cl}^-'
    op: 'Rozdzielamy sól na kation złożony i anion prosty'
    why: 'Między $\text{NH}_4^+$ i $\text{Cl}^-$ działa wiązanie **jonowe**, a wewnątrz $\text{NH}_4^+$ występują wiązania **kowalencyjne spolaryzowane** oraz **koordynacyjne** (wszystkie cztery $\text{N}-\text{H}$ są po utworzeniu równocenne).'
  - label: 'Wodorotlenek sodu NaOH'
    eq: '\text{NaOH} \leftrightarrow \text{Na}^+\ \text{i}\ \text{OH}^-'
    op: 'Rozdzielamy na kation metalu i anion wodorotlenkowy'
    why: 'Między $\text{Na}^+$ i $\text{OH}^-$ działa wiązanie **jonowe**, a między $\text{O}$ i $\text{H}$ wewnątrz $\text{OH}^-$ wiązanie **kowalencyjne spolaryzowane** ($\Delta E = 3{,}4 - 2{,}2 = 1{,}2$).'
  - label: 'Siarczan(VI) potasu K₂SO₄'
    eq: '\text{K}_2\text{SO}_4 \leftrightarrow 2\,\text{K}^+\ \text{i}\ \text{SO}_4^{2-}'
    op: 'Rozdzielamy na kationy potasu i anion siarczanowy(VI)'
    why: 'Między $\text{K}^+$ i $\text{SO}_4^{2-}$ działa wiązanie **jonowe**, a wewnątrz $\text{SO}_4^{2-}$ wiązania **kowalencyjne spolaryzowane** (w modelu oktetowym w tym $2$ wiązania **koordynacyjne** $\text{S} \to \text{O}$).'
result: 'Wszystkie trzy substancje są związkami o budowie jonowej, ale zawierają też wiązania kowalencyjne wewnątrz swoich jonów wieloatomowych.'
```

---

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Przewidywanie typu wiązania na podstawie ΔE i wyjątków'
prompt: 'Korzystając z elektroujemności Paulinga ($E_{\text{H}} = 2{,}2$, $E_{\text{C}} = 2{,}5$, $E_{\text{N}} = 3{,}0$, $E_{\text{F}} = 4{,}0$, $E_{\text{Na}} = 0{,}9$, $E_{\text{Cl}} = 3{,}2$), określ rodzaj wiązań w: a) $\text{CH}_4$, b) $\text{NH}_3$, c) $\text{HF}$, d) $\text{NaH}$, e) $\text{NaCl}$.'
hint: 'Oblicz $\Delta E$, ale dla $\text{HF}$ i $\text{NaH}$ sprawdź wyjątki od reguły $\Delta E = 1{,}7$!'
parts:
  - label: 'a) CH₄'
    task: '\Delta E(\text{C}-\text{H}) = |2{,}5 - 2{,}2| = 0{,}3 < 0{,}4'
    final: '\text{Wiązania kowalencyjne niespolaryzowane}'
  - label: 'b) NH₃'
    task: '\Delta E(\text{N}-\text{H}) = |3{,}0 - 2{,}2| = 0{,}8 \in [0{,}4;\ 1{,}7)'
    final: '\text{Wiązania kowalencyjne spolaryzowane}'
  - label: 'c) HF (wyjątek!)'
    task: '\Delta E(\text{H}-\text{F}) = |4{,}0 - 2{,}2| = 1{,}8 \ge 1{,}7'
    idea: 'Oba pierwiastki są niemetalami, a $\text{HF}$ tworzy cząsteczki, a nie kryształ jonowy.'
    final: '\text{Wiązanie kowalencyjne silnie spolaryzowane}'
  - label: 'd) NaH (wyjątek!)'
    task: '\Delta E(\text{Na}-\text{H}) = |2{,}2 - 0{,}9| = 1{,}3 < 1{,}7'
    idea: 'Sód jest aktywnym metalem 1. grupy – oddaje elektron wodorowi, tworząc jonową sieć $\text{Na}^+\text{H}^-$.'
    final: '\text{Wiązanie jonowe}'
  - label: 'e) NaCl'
    task: '\Delta E(\text{Na}-\text{Cl}) = |3{,}2 - 0{,}9| = 2{,}3 \ge 1{,}7'
    final: '\text{Wiązanie jonowe}'
```

```reveal
title: 'Ćwiczenie 2 – Wzory Lewisa dla H₃O⁺, SO₂ i O₃'
prompt: 'Dla drobin: a) $\text{H}_3\text{O}^+$, b) $\text{SO}_2$ (w modelu oktetowym), c) $\text{O}_3$ oblicz całkowitą liczbę par elektronowych, liczbę par wiążących oraz liczbę wolnych par elektronowych na atomie centralnym.'
hint: 'Dla kationu $\text{H}_3\text{O}^+$ odejmij $1$ elektron od sumy elektronów walencyjnych; $\text{SO}_2$ i $\text{O}_3$ są izoelektronowe (mają tyle samo elektronów walencyjnych!).'
parts:
  - label: 'a) Kation H₃O⁺'
    task: 'N_e = 3 \cdot 1 + 6 - 1 = 8\ \text{e}^- = 4\ \text{pary}'
    steps:
      - eq: '[\text{H}_2\text{O}\to\text{H}]^+:\ 3\ \text{pary wiążące}\ (\text{w tym } 1\ \text{koord.}),\ 1\ \text{wolna para na O}'
        op: 'Tlen wiąże $3$ atomy wodoru i zachowuje $1$ wolną parę (oktet: $3 + 1 = 4$ pary)'
    final: '4\ \text{pary łącznie}:\ 3\ \text{wiążące},\ 1\ \text{wolna na O}'
  - label: 'b) Tlenek siarki(IV) SO₂ (model oktetowy)'
    task: 'N_e = 6 + 2 \cdot 6 = 18\ \text{e}^- = 9\ \text{par}'
    steps:
      - eq: '\text{O}=\text{S}\to\text{O}:\ 3\ \text{pary wiążące},\ 1\ \text{wolna para na S},\ 5\ \text{wolnych par na atomach O}'
        op: 'Jedno wiązanie podwójne $\text{S}=\text{O}$ i jedno koordynacyjne $\text{S} \to \text{O}$ dają oktet wszystkim trzem atomom'
    final: '9\ \text{par łącznie}:\ 3\ \text{wiążące},\ 1\ \text{wolna na S}\ (6\ \text{wolnych łącznie})'
  - label: 'c) Ozon O₃'
    task: 'N_e = 3 \cdot 6 = 18\ \text{e}^- = 9\ \text{par}'
    steps:
      - eq: '\text{O}=\text{O}\to\text{O}:\ 3\ \text{pary wiążące},\ 1\ \text{wolna para na środkowym O},\ 5\ \text{wolnych na skrajnych O}'
        op: 'Identyczny rozkład elektronów walencyjnych jak w $\text{SO}_2$'
    final: '9\ \text{par łącznie}:\ 3\ \text{wiążące},\ 1\ \text{wolna na centralnym O}'
```

```reveal
title: 'Ćwiczenie 3 – Bilans elektronowy H₂SO₄ i CO₃²⁻'
prompt: 'Oblicz liczbę elektronów walencyjnych, par wiążących oraz wszystkich wolnych par elektronowych w cząsteczce $\text{H}_2\text{SO}_4$ (w modelu oktetowym) oraz w anionie węglanowym $\text{CO}_3^{2-}$.'
hint: 'W $\text{H}_2\text{SO}_4$ dwa atomy wodoru łączą się z dwoma atomami tlenu (dwie grupy $-\text{OH}$), a pozostałe dwa tleny łączą się koordynacyjnie z siarką. W $\text{CO}_3^{2-}$ dodaj $2$ elektrony za ładunek $2-$.'
parts:
  - label: 'a) Kwas siarkowy(VI) H₂SO₄ (model oktetowy)'
    task: 'N_e(\text{H}_2\text{SO}_4) = 2 \cdot 1 + 6 + 4 \cdot 6 = 32\ \text{e}^- = 16\ \text{par}'
    steps:
      - eq: '(\text{H}-\text{O}-)_2\text{S}(\to\text{O})_2 \implies 6\ \text{par wiążących}\ (2\ \text{O}-\text{H},\ 2\ \text{S}-\text{O},\ 2\ \text{S}\to\text{O})'
        op: 'Zliczamy wszystkie wiązania pojedyncze (w tym $2$ koordynacyjne)'
      - eq: '\text{wolne pary} = 16 - 6 = 10\ (\text{po } 2\ \text{na tlenach } -\text{OH},\ \text{po } 3\ \text{na tlenach } \to\text{O};\ 0\ \text{na S})'
        op: 'Odejmujemy pary wiążące od wszystkich par'
    final: '\text{H}_2\text{SO}_4:\ 6\ \text{par wiążących},\ 10\ \text{wolnych par}\ (0\ \text{na S})'
  - label: 'b) Anion węglanowy CO₃²⁻'
    task: 'N_e(\text{CO}_3^{2-}) = 4 + 3 \cdot 6 + 2 = 24\ \text{e}^- = 12\ \text{par}'
    steps:
      - eq: '[\text{O}=\text{C}(-\text{O})_2]^{2-} \implies 4\ \text{pary wiążące}\ (1\ \text{podwójne},\ 2\ \text{pojedyncze})'
        op: 'Węgiel tworzy $4$ wiązania (oktet) i nie ma wolnej pary'
      - eq: '\text{wolne pary} = 12 - 4 = 8\ (2\ \text{na } =\text{O},\ \text{po } 3\ \text{na dwóch } -\text{O})'
        op: 'Wszystkie wolne pary leżą na atomach tlenu'
    final: '\text{CO}_3^{2-}:\ 4\ \text{pary wiążące},\ 8\ \text{wolnych par}\ (0\ \text{na C})'
```

---

## Utrwal rodzaje wiązań i pojęcia

```match
title: 'Dopasuj substancję lub drobinę do charakteru jej wiązań'
pairs:
  - left: '$\text{N}_2$'
    right: 'Potrójne wiązanie kowalencyjne niespolaryzowane ($\Delta E = 0$)'
  - left: '$\text{HF}$'
    right: 'Wiązanie kowalencyjne silnie spolaryzowane (wyjątek od $\Delta E \ge 1{,}7$)'
  - left: '$\text{CO}$'
    right: 'Dwa wiązania kowalencyjne i jedno koordynacyjne $\text{O} \to \text{C}$'
  - left: '$\text{NH}_4\text{Cl}$'
    right: 'Wiązania jonowe, kowalencyjne spolaryzowane i koordynacyjne jednocześnie'
  - left: '$\text{NaH}$'
    right: 'Wiązanie jonowe mimo $\Delta E < 1{,}7$ (metal 1. grupy + wodór)'
  - left: '$\text{Cu}$ (drut miedziany)'
    right: 'Wiązanie metaliczne (kationy w morzu zdelokalizowanych elektronów)'
```

```flashcards
title: 'Fiszki – wiązania i wzory Lewisa'
cards:
  - front: 'Donor pary elektronowej'
    back: 'Atom lub jon, który w wiązaniu koordynacyjnym dostarcza oba elektrony wspólnej pary (posiada wolną parę elektronową).'
  - front: 'Akceptor pary elektronowej'
    back: 'Atom lub jon, który w wiązaniu koordynacyjnym udostępnia pusty orbital (np. kation $\text{H}^+$ z pustym $1s^0$).'
  - front: 'Dlaczego w $\text{HNO}_3$ azot tworzy wiązanie koordynacyjne?'
    back: 'Azot należy do $2.$ okresu i ma tylko $4$ orbitale walencyjne ($2s, 2p$) – nie może rozszerzyć oktetu powyżej $8$ elektronów.'
  - front: 'Czy wiązanie koordynacyjne w $\text{NH}_4^+$ jest słabsze od pozostałych $\text{N}-\text{H}$?'
    back: 'Nie! Po utworzeniu wiązanie koordynacyjne jest całkowicie nierozróżnialne od zwykłego wiązania kowalencyjnego – wszystkie cztery wiązania $\text{N}-\text{H}$ są identyczne.'
```

---

## Sprawdź się

```quiz
title: 'Sprawdź się – elektroujemność, wiązania i wzory Lewisa'
questions:
  - question: 'W którym z poniższych związków występują **jednocześnie** wiązania jonowe, kowalencyjne spolaryzowane oraz koordynacyjne?'
    options:
      - text: '$\text{NaCl}$'
        feedback: 'W chlorku sodu występują wyłącznie wiązania jonowe.'
      - text: '$\text{NH}_3$'
        feedback: 'W cząsteczce amoniaku są tylko wiązania kowalencyjne spolaryzowane (nie ma jonów ani wiązania koordynacyjnego).'
      - text: '$\text{NH}_4\text{NO}_3$'
        correct: true
      - text: '$\text{H}_2\text{O}_2$'
        feedback: 'W nadtlenku wodoru występują wiązania kowalencyjne spolaryzowane ($\text{O}-\text{H}$) i niespolaryzowane ($\text{O}-\text{O}$), bez wiązań jonowych.'
    explanation: 'Azotan(V) amonu $\text{NH}_4\text{NO}_3$ jest zbudowany z kationów $\text{NH}_4^+$ i anionów $\text{NO}_3^-$ (wiązanie jonowe), a wewnątrz obu jonów występują wiązania kowalencyjne spolaryzowane i koordynacyjne.'
  - question: 'Ile wolnych par elektronowych znajduje się na atomie centralnym w drobinach: $\text{H}_3\text{O}^+$, $\text{NH}_4^+$ oraz $\text{SO}_2$?'
    options:
      - text: '$\text{H}_3\text{O}^+$: $1$, $\text{NH}_4^+$: $0$, $\text{SO}_2$: $1$'
        correct: true
      - text: '$\text{H}_3\text{O}^+$: $2$, $\text{NH}_4^+$: $1$, $\text{SO}_2$: $0$'
        feedback: 'Po przyłączeniu $\text{H}^+$ tlen zużył jedną ze swoich dwóch wolnych par (została $1$), a azot zużył swoją jedyną wolną parę (zostało $0$).'
      - text: '$\text{H}_3\text{O}^+$: $1$, $\text{NH}_4^+$: $0$, $\text{SO}_2$: $0$'
        feedback: 'W $\text{SO}_2$ siarka ($6\ \text{e}^-$) zużywa $4$ elektrony na wiązania ($=\text{O}$ i $\to\text{O}$), więc pozostaje jej jeszcze $1$ wolna para elektronowa!'
      - text: '$\text{H}_3\text{O}^+$: $0$, $\text{NH}_4^+$: $0$, $\text{SO}_2$: $2$'
        feedback: 'W $\text{H}_3\text{O}^+$ tlen ma $3$ wiązania i $1$ wolną parę ($3 + 1 = 4$ pary = oktet).'
    explanation: 'Tlen w $\text{H}_3\text{O}^+$ zachowuje $1$ wolną parę, azot w $\text{NH}_4^+$ nie ma wolnych par ($0$), a siarka w $\text{SO}_2$ ma dokładnie $1$ wolną parę (co odpowiada za kątowy kształt $\text{SO}_2$).'
  - question: 'Która z podanych par przedstawia poprawnie donora i akceptora podczas tworzenia wiązania koordynacyjnego w cząsteczce $\text{CO}$?'
    options:
      - text: 'Donor: węgiel, akceptor: tlen'
        feedback: 'Po utworzeniu dwóch zwykłych wiązań tlen ma już oktet ($8\ \text{e}^-$), a węgiel ma tylko $6\ \text{e}^-$ i pusty orbital – więc to tlen musi oddać parę węglowi.'
      - text: 'Donor: tlen, akceptor: węgiel'
        correct: true
      - text: 'W $\text{CO}$ nie ma wiązania koordynacyjnego – jest tylko wiązanie podwójne.'
        feedback: 'Przy samym wiązaniu podwójnym węgiel miałby tylko $6$ elektronów walencyjnych; doświadczalnie $\text{CO}$ ma bardzo krótkie, potrójne wiązanie.'
      - text: 'Donor: tlen, akceptor: tlen'
        feedback: 'Cząsteczka $\text{CO}$ zawiera jeden atom węgla i jeden atom tlenu.'
    explanation: 'Po utworzeniu wiązania podwójnego $\text{C}=\text{O}$ tlen dysponuje dwiema wolnymi parami, a węgiel ma deficyt elektronów ($6\ \text{e}^-$). Tlen jako donor udostępnia parę węglowi (akceptorowi), tworząc trzecie wiązanie.'
  - question: 'Które stwierdzenie na temat skali elektroujemności Paulinga i typów wiązań jest **prawdziwe**?'
    options:
      - text: 'Każdy związek, w którym $\Delta E \ge 1{,}7$, jest związkiem jonowym.'
        feedback: 'Wyjątkiem jest np. $\text{HF}$ ($\Delta E = 1{,}8$) oraz $\text{SiF}_4$ ($\Delta E = 2{,}1$), które mają wiązania kowalencyjne silnie spolaryzowane.'
      - text: 'W cząsteczce $\text{HF}$ wiązanie ma charakter kowalencyjny silnie spolaryzowany, mimo że $\Delta E = 1{,}8$.'
        correct: true
      - text: 'Wiązanie koordynacyjne po utworzeniu jest zawsze dłuższe i słabsze od zwykłego wiązania kowalencyjnego tego samego rodzaju.'
        feedback: 'Po utworzeniu wiązanie koordynacyjne jest w pełni równocenne zwykłemu wiązaniu kowalencyjnemu (np. wszystkie $4$ wiązania w $\text{NH}_4^+$ mają identyczną długość).'
      - text: 'W kwasie azotowym(V) $\text{HNO}_3$ atom wodoru jest połączony bezpośrednio z atomem azotu.'
        feedback: 'W kwasach tlenowych takich jak $\text{HNO}_3$ i $\text{H}_2\text{SO}_4$ atom wodoru łączy się z atomem tlenu (grupa $-\text{OH}$).'
    explanation: 'Kryterium $\Delta E = 1{,}7$ jest orientacyjne; fluorowodór $\text{HF}$ jako związek dwóch niemetali tworzy dyskretne cząsteczki o wiązaniu kowalencyjnym silnie spolaryzowanym.'
  - question: 'Ile łącznie wolnych par elektronowych znajduje się w całej cząsteczce kwasu azotowego(V) $\text{HNO}_3$?'
    options:
      - text: '$5$'
        feedback: '$5$ to liczba par wiążących w $\text{HNO}_3$, a pytanie dotyczy wolnych par.'
      - text: '$6$'
        feedback: 'Policz ponownie wolne pary na trzech atomach tlenu: $2$ na tlenie w $-\text{OH}$, $2$ na tlenie $=\text{O}$ i $3$ na tlenie przyłączonym koordynacyjnie.'
      - text: '$7$'
        correct: true
      - text: '$8$'
        feedback: 'Osiem wolnych par znajduje się w anionie $\text{NO}_3^-$ (po oderwaniu $\text{H}^+$), a w obojętnej cząsteczce $\text{HNO}_3$ jedna z nich wiąże wodór.'
    explanation: '$\text{HNO}_3$ ma $24$ elektrony walencyjne ($12$ par). Pięć par tworzy wiązania ($\text{H}-\text{O}$, $\text{O}-\text{N}$, $\text{N}=\text{O}$ i $\text{N}\to\text{O}$), więc pozostaje $12 - 5 = 7$ wolnych par elektronowych.'
```

---

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Skala elektroujemności Paulinga** pozwala szacować polarność wiązania ($\Delta E < 0{,}4$ niespolaryzowane, $0{,}4\text{–}1{,}7$ spolaryzowane, $\ge 1{,}7$ jonowe), ale zawsze pamiętaj o wyjątkach ($\text{HF}$ – kowalencyjne silnie spolaryzowane; $\text{NaH}$, $\text{LiH}$ – jonowe).
  - **Wiązanie koordynacyjne (donorowo-akceptorowe)** powstaje przez przekazanie wolnej pary elektronowej od **donora** na pusty orbital **akceptora**; po utworzeniu jest nieodróżnialne od zwykłego wiązania kowalencyjnego.
  - Pierwiastki **2. okresu** ($\text{C}, \text{N}, \text{O}, \text{F}$) nigdy nie przekraczają oktetu ($4$ pary elektronowe) – stąd wiązania koordynacyjne w $\text{HNO}_3$, $\text{O}_3$, $\text{CO}$, $\text{NH}_4^+$ i $\text{H}_3\text{O}^+$.
  - **Wzory Lewisa** rysujemy systematycznie: bilans elektronów walencyjnych (z korektą o ładunek jonu!) → szkielet wiązań pojedynczych → oktety atomów zewnętrznych → wiązania wielokrotne/koordynacyjne dla oktetu atomu centralnego.
  - W związkach zawierających jony złożone (np. $\text{NH}_4\text{Cl}$, $\text{NaOH}$, $\text{K}_2\text{SO}_4$) współistnieją wiązania jonowe i kowalencyjne (w tym koordynacyjne).
```
