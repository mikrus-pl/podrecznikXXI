---
title: "Praca i moc w fizyce"
requirements: ["II.10"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz pracę mechaniczną w fizyce od wysiłku fizycznego i „pracy” w języku potocznym,'
  - 'zastosujesz wzór W = F · s oraz powiążesz pracę mechaniczną ze zmianą energii (W = ΔE),'
  - 'wyjaśnisz, dlaczego trzymanie ciężaru w bezruchu lub niesienie go poziomo ze stałą prędkością daje W = 0 J,'
  - 'obliczysz moc ze wzoru P = W/t = ΔE/t i przeliczysz waty, kilowaty oraz konie mechaniczne.'
keywords: [praca mechaniczna, moc, dżul, wat, kilowat, koń mechaniczny, przekaz energii]
---

## Ciężki plecak, bolące ramiona i… zero dżuli pracy?

Wyobraź sobie, że stoisz przez dziesięć minut na przystanku z ciężkim plecakiem ($10\ \text{kg}$) w ręku. Po kilku minutach palce drętwieją, ramiona pieką, a organizm wyraźnie zużywa energię. Tymczasem fizyk spogląda na zegarek i bez wahania ogłasza: „Praca mechaniczna wykonana nad plecakiem wynosi dokładnie **$0\ \text{J}$**!”.

Podobnie dzieje się, gdy idziesz z tym plecakiem idealnie prostym, poziomym chodnikiem ze stałą prędkością – fizyk znowu powie, że praca wykonana nad plecakiem to $0\ \text{J}$.

Czy fizyka przeczy zdrowemu rozsądkowi? Wcale nie! Po prostu w fizyce słowo **praca** nie oznacza „męczenia się” ani „siedzenia w biurze”. Oznacza bardzo konkretną rzecz: **mechaniczne przekazanie energii** wybranemu ciału za pomocą siły.

## Praca mechaniczna – przelew energii za pomocą siły

Kiedy pchasz wózek na zakupy i rozpędzasz go albo podnosisz sztangę do góry, działasz siłą i jednocześnie **przemieszczasz** ciało wzdłuż linii działania tej siły. W efekcie rośnie energia mechaniczna ciała (jego energia kinetyczna lub potencjalna). Ilość energii przekazanej w ten sposób nazywamy **pracą mechaniczną** $W$.

```callout
kind: definicja
title: Praca mechaniczna
text: |
  Gdy stała siła o wartości $F$ działa **zgodnie z kierunkiem i zwrotem ruchu** ciała na drodze $s$, wykonuje pracę mechaniczną:

  $$
  W = F \cdot s
  $$

  Jednostką pracy jest **dżul** ($1\ \text{J} = 1\ \text{N} \cdot 1\ \text{m}$) – dokładnie ta sama jednostka co energii, ponieważ praca mechaniczna jest po prostu sposobem zmiany energii układu:

  $$
  W = \Delta E
  $$
```

Zobacz najpierw na modelu, kiedy siła ręki naprawdę przekazuje plecakowi energię.

```scene
model: fizyka/praca-i-moc
title: Kiedy siła wykonuje pracę?
caption: 'Plecak ma masę 10 kg, więc jego ciężar to ok. 100 N ($g = 10\ \text{m/s}^2$). Żółta strzałka to siła ręki, jasna – przesunięcie plecaka. Pasek „ciepło w mięśniach” nie ma skali: pokazuje tylko, że ciepła przybywa.'
height: 460
params: { tryb: praca }
controls:
  - id: sytuacja
    label: Co robisz z plecakiem?
    type: choice
    value: podnoszenie
    options:
      - { value: podnoszenie, label: podnoszę }
      - { value: trzymanie, label: trzymam }
      - { value: niesienie, label: niosę }
      - { value: opuszczanie, label: opuszczam }
  - { id: masa, label: Masa plecaka, type: slider, min: 5, max: 15, step: 1, value: 10, unit: kg }
  - { id: start, label: Start, type: toggle, value: false }
steps:
  - title: Siła ręki
    text: 'Plecak stoi na podłodze. Łapiesz za uchwyt i ciągniesz w górę siłą równą jego ciężarowi: **100 N** (żółta strzałka). Plecak jeszcze się nie przesunął, więc $s = 0$ i praca też wynosi zero.'
    state: { sytuacja: podnoszenie, masa: 10, start: false }
  - title: 'Podnoszenie: siła zgodna z ruchem'
    text: 'Plecak jedzie w górę o **1 m**. Siła działa w tę samą stronę co ruch, więc wykonuje pracę $W = F \cdot s = 100\ \text{N} \cdot 1\ \text{m} = 100\ \text{J}$. Dokładnie o tyle rośnie energia plecaka – fioletowy pasek.'
    state: { sytuacja: podnoszenie, masa: 10, start: true }
  - title: 'Trzymanie: siła jest, drogi nie ma'
    text: 'Stoisz z plecakiem dziesięć minut. Siła wciąż wynosi 100 N, ale plecak nie przesuwa się ani o milimetr: $W = 100\ \text{N} \cdot 0\ \text{m} = 0\ \text{J}$. Energia plecaka się nie zmienia.'
    state: { sytuacja: trzymanie, masa: 10, start: true }
  - title: 'Niesienie: siła prostopadła do ruchu'
    text: 'Idziesz równym krokiem po poziomym chodniku. Siła ręki działa **w górę**, a plecak przesuwa się **w bok** – pod kątem prostym. Plecak nie zyskuje ani wysokości, ani prędkości, więc praca znów wynosi $0\ \text{J}$.'
    state: { sytuacja: niesienie, masa: 10, start: true }
  - title: To dlaczego ręka się męczy?
    text: 'Spójrz na pomarańczowy pasek: rośnie w każdej sytuacji. Żeby utrzymać napięcie, mięśnie zużywają energię chemiczną i zamieniają ją w ciepło w Twoim ciele. Plecak nic z tej energii nie dostaje.'
    focus: cieplo-miesni
    state: { sytuacja: trzymanie, masa: 10, start: true }
  - title: 'Opuszczanie: siła przeciwna do ruchu'
    text: 'Powoli odstawiasz plecak na podłogę. Ręka nadal ciągnie w górę, a plecak jedzie w dół. Siła przeciwna do ruchu **odbiera** ciału energię: $W = -100\ \text{J}$. Tak samo działają tarcie i hamulce. Teraz Ty: zmień masę plecaka.'
    state: { sytuacja: opuszczanie, masa: 10, start: true }
parts:
  - id: plecak
    name: Plecak
    text: 'Ma masę 10 kg, więc Ziemia przyciąga go siłą ok. 100 N. To jego energię śledzimy: rośnie tylko wtedy, gdy siła ręki przesuwa go w górę.'
  - id: sila
    name: Siła ręki
    text: 'Żółta strzałka. Jest skierowana pionowo w górę i równoważy ciężar plecaka (plecak porusza się ruchem jednostajnym albo stoi). Im cięższy plecak, tym dłuższa strzałka.'
  - id: przesuniecie
    name: Przesunięcie
    text: 'Jasna strzałka: droga $s$, o którą przesunął się plecak. Do pracy liczy się tylko przesunięcie wzdłuż kierunku działania siły.'
  - id: wzor-pracy
    name: Praca
    text: 'Siła zgodna z ruchem: $W = F \cdot s$. Brak przesunięcia albo siła prostopadła do ruchu: $W = 0$. Siła przeciwna do ruchu: $W = -F \cdot s$.'
  - id: energia-plecaka
    name: Zmiana energii plecaka
    text: 'Praca to przekaz energii: $W = \Delta E$. Pasek w prawo – plecak zyskał energię potencjalną. Pasek w lewo – stracił ją. Pusty pasek – energia plecaka się nie zmieniła.'
  - id: cieplo-miesni
    name: Ciepło w mięśniach
    text: 'Włókna napiętego mięśnia bez przerwy kurczą się i rozluźniają. Zużywają energię chemiczną z pożywienia i zamieniają ją w ciepło – także wtedy, gdy praca mechaniczna nad plecakiem jest równa zero.'
```

Teraz zagadka z plecakiem staje się krystalicznie przejrzysta! Sprawdźmy trzy zupełnie różne sytuacje z tym samym plecakiem o ciężarze $F_g \approx 100\ \text{N}$:

1. **Podnoszenie plecaka z podłogi na wysokość $1\ \text{m}$**: działasz siłą $100\ \text{N}$ w górę i plecak przemieszcza się o $1\ \text{m}$ w górę. Jego energia potencjalna rośnie o $100\ \text{J}$ ($100\ \text{N} \cdot 1\ \text{m}$), więc wykonana praca mechaniczna wynosi **$W = 100\ \text{J}$**.
2. **Trzymanie plecaka w bezruchu**: działasz siłą $100\ \text{N}$ w górę, ale przemieszczenie wynosi $s = 0\ \text{m}$. Plecak nie zyskuje ani wysokości, ani prędkości ($\Delta E = 0$), dlatego po pomnożeniu siły przez zerową drogę praca mechaniczna wynosi **$W = 0\ \text{J}$**.
3. **Niesienie plecaka poziomo ze stałą prędkością**: siła Twojej ręki skierowana jest **pionowo w górę** (równoważy grawitację), a ruch odbywa się **poziomo** – czyli **prostopadle** do siły! Ani wysokość, ani prędkość plecaka się nie zmieniają ($\Delta E_p = 0$, $\Delta E_k = 0$), więc praca mechaniczna nad plecakiem wynosi **$W = 0\ \text{J}$**.

**To dlaczego ręka i tak się męczy?!** Bo ludzki mięsień nie jest sztywnym stalowym hakiem. Aby utrzymać napięcie, miliony mikroskopijnych włókien mięśniowych nieustannie się kurczą i rozluźniają. Zużywają przy tym **energię chemiczną** z pożywienia i zamieniają ją niemal w całości w **ciepło** w Twoim ciele. Organizm zużywa więc energię (dlatego czujesz wysiłek i ciepło), ale żadna część tej energii nie zostaje przekazana plecakowi jako energia mechaniczna!

```callout
kind: uwaga
title: Praca może być też ujemna!
text: 'Jeśli siła działa **przeciwnie do kierunku ruchu** – tak jak siła tarcia lub siła hamulców w rowerze – to zabiera ciału energię mechaniczną (zamienia ją na ciepło). Mówimy wtedy, że siła wykonuje **pracę ujemną**: $W = -F \cdot s$.'
```

| Sytuacja | Kierunek siły względem ruchu | Czy zmienia się energia mechaniczna ciała? | Praca mechaniczna |
| --- | --- | --- | --- |
| Pchanie szafy po podłodze (w przód) | Zgodny z ruchem | Pokonuje tarcie / rozpędza szafę | Dodatnia ($W = F \cdot s$) |
| Podnoszenie sztangi pionowo w górę | Zgodny z ruchem | Rośnie $E_p$ sztangi | Dodatnia ($W = mgh$) |
| Trzymanie sztangi nieruchomo nad głową | Brak ruchu ($s = 0$) | Nie ($\Delta E = 0$) | Zero ($W = 0\ \text{J}$) |
| Niesienie torby poziomo ze stałą prędkością | Prostopadły ($90^\circ$) | Nie ($\Delta E = 0$) | Zero ($W = 0\ \text{J}$) |
| Siła tarcia hamująca jadący rower | Przeciwny do ruchu | Maleje $E_k$ roweru | Ujemna ($W = -F_t \cdot s$) |

## Moc – ta sama praca, ale inne tempo

Wyobraź sobie dwie osoby o identycznej masie $60\ \text{kg}$, które muszą dostać się z parteru na czwarte piętro (różnica wysokości $h = 12\ \text{m}$).
- Pierwsza wchodzi spokojnym, spacerowym krokiem w czasie $30\ \text{s}$.
- Druga wbiega po dwa stopnie naraz w zaledwie $6\ \text{s}$ i na górze ledwo łapie oddech.

```scene
model: fizyka/praca-i-moc
title: Te same schody, inny czas
caption: 'Obie osoby mają masę 60 kg i wchodzą 12 m w górę ($g = 10\ \text{m/s}^2$). Stopery pokazują prawdziwy czas, ale film biegnie szybciej.'
height: 460
params: { tryb: moc, wysokosc: 12 }
controls:
  - { id: czas1, label: Czas osoby A, type: slider, min: 10, max: 60, step: 1, value: 30, unit: s }
  - { id: czas2, label: Czas osoby B, type: slider, min: 3, max: 30, step: 1, value: 6, unit: s }
  - { id: masa, label: Masa każdej osoby, type: slider, min: 40, max: 100, step: 5, value: 60, unit: kg }
  - { id: start, label: Start, type: toggle, value: false }
steps:
  - title: Dwie osoby, te same schody
    text: 'Osoba A i osoba B mają po **60 kg** i wchodzą z parteru na czwarte piętro, **12 m** wyżej. A idzie spokojnie, B wbiega po dwa stopnie.'
    state: { czas1: 30, czas2: 6, masa: 60, start: false, pokaz: 0 }
  - title: Start!
    text: 'B jest na górze po **6 s**, A dopiero po **30 s**. Która osoba wykonała większą pracę przeciwko grawitacji? Zastanów się, zanim przejdziesz dalej.'
    state: { czas1: 30, czas2: 6, masa: 60, start: true, pokaz: 0 }
  - title: Ta sama praca
    text: 'Fioletowe słupki to energia potencjalna zyskana przez każdą osobę. Rosną razem z wysokością i kończą na tej samej wartości: $W = mgh = 60 \cdot 10 \cdot 12 = 7200\ \text{J}$. Ta sama masa i ta sama wysokość – **ta sama praca**.'
    state: { czas1: 30, czas2: 6, masa: 60, start: true, pokaz: 1 }
  - title: Ile dżuli w każdej sekundzie?
    text: 'Teraz słupki są pokrojone na plasterki: każdy to energia zyskana w ciągu **jednej sekundy**. U osoby A powstaje 30 cienkich plasterków po 240 J. U osoby B tylko 6, ale każdy ma aż 1200 J.'
    state: { czas1: 30, czas2: 6, masa: 60, start: true, pokaz: 2 }
  - title: Moc to tempo przekazywania energii
    text: 'Grubość plasterka to **moc**: $P = \frac{W}{t}$. Osoba A: $\frac{7200\ \text{J}}{30\ \text{s}} = 240\ \text{W}$. Osoba B: $\frac{7200\ \text{J}}{6\ \text{s}} = 1200\ \text{W}$. Jeden wat to jeden dżul w każdej sekundzie.'
    focus: odczyty
    state: { czas1: 30, czas2: 6, masa: 60, start: false, pokaz: 2, odrazu: true }
  - title: Kilowaty i konie mechaniczne
    text: 'Ta sama praca w pięć razy krótszym czasie to pięć razy większa moc. $1200\ \text{W} = 1{,}2\ \text{kW}$, czyli ponad półtora konia mechanicznego. Teraz Ty: zmień czasy i masę, a potem naciśnij start.'
    state: { czas1: 30, czas2: 6, masa: 60, start: false, pokaz: 3, odrazu: true }
parts:
  - id: schody
    name: Klatka schodowa
    text: 'Cztery piętra po 3 m, razem 12 m w górę. Obie osoby pokonują dokładnie tę samą wysokość.'
  - id: osoba-a
    name: Osoba A
    text: 'Wchodzi spokojnym krokiem. Jej czas ustawiasz pierwszym suwakiem.'
  - id: osoba-b
    name: Osoba B
    text: 'Wbiega po schodach. Jej czas ustawiasz drugim suwakiem. Ma taką samą masę jak osoba A.'
  - id: energia-a
    name: Energia zyskana przez osobę A
    text: 'Słupek rośnie razem z wysokością: to energia potencjalna zyskana od startu, czyli praca wykonana przeciwko grawitacji, $W = mgh$.'
  - id: energia-b
    name: Energia zyskana przez osobę B
    text: 'Na górze jest dokładnie taka sama jak u osoby A. Słupek zapełnił się tylko szybciej.'
  - id: sekunda
    name: Plasterek jednej sekundy
    text: 'Energia zyskana w ciągu jednej sekundy. Im grubszy plasterek, tym większa moc.'
  - id: odczyty
    name: Czas, praca i moc
    text: 'Stoper $t$, praca $W$ wykonana do tej chwili i moc $P = \frac{W}{t}$. Gdy tempo wchodzenia jest równe, moc jest taka sama przez całą drogę.'
  - id: porownanie
    name: Porównanie mocy
    text: 'Gdy obie osoby są już na górze: ile razy różnią się moce i ile to kilowatów oraz koni mechanicznych ($1\ \text{KM} \approx 735{,}5\ \text{W}$).'
```

Która z nich wykonała większą **pracę mechaniczną** przeciwko grawitacji? **Obie wykonały dokładnie taką samą pracę!** Podniosły tę samą masę na tę samą wysokość:

```derivation
title: 'Przykład – praca przy wchodzeniu na czwarte piętro'
intro: 'Dane: każda z dwóch osób ma masę $m = 60\ \text{kg}$ i pokonuje różnicę wysokości $h = 12\ \text{m}$; $g = 10\ \text{m/s}^2$. Szukane: praca $W$ wykonana przeciwko grawitacji.'
idea: 'Praca to energia przekazana ciału za pomocą siły. Wchodząc po schodach, przekazujemy energię samym sobie – rośnie nasza energia potencjalna grawitacji. Wykonana praca jest więc równa temu przyrostowi.'
steps:
  - eq: 'W = \Delta E_p'
    op: 'Przyrost energii potencjalnej zapisujemy jako $m g h$'
    why: 'Na dole i na górze osoba porusza się tak samo wolno, więc jej energia ruchu się nie zmieniła – cała praca poszła na wzrost energii potencjalnej. A ta rośnie o $m g h$, gdy ciało o masie $m$ wznosi się o $h$.'
  - eq: 'W = m g h'
    op: 'Podstawiamy dane'
    why: 'To samo daje definicja pracy $W = F \cdot s$: żeby wejść wyżej, trzeba działać siłą równą ciężarowi $m g$ na drodze $h$.'
  - eq: 'W = 60\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 12\ \text{m}'
    op: 'Mnożymy'
    why: '$60\ \text{kg} \cdot 10\ \text{m/s}^2 = 600\ \text{N}$ to ciężar osoby, a niuton razy metr to dżul: $600\ \text{N} \cdot 12\ \text{m} = 7200\ \text{J}$.'
final: 'W = 7200\ \text{J}'
result: 'Obie osoby wykonały dokładnie taką samą pracę mechaniczną: $7200\ \text{J}$ ($7{,}2\ \text{kJ}$).'
```

Skąd więc ogromna różnica w zadyszce? Chodzi o **czas**, w jakim wykonano tę samą pracę – czyli o **tempo przekazywania energii**. W fizyce tę wielkość nazywamy **mocą** $P$.

```callout
kind: definicja
title: Moc
text: |
  **Moc** to iloraz wykonanej pracy (lub przekazanej energii) i czasu, w którym to nastąpiło:

  $$
  P = \frac{W}{t}
  $$

  Ponieważ praca jest równa zmianie energii ($W = \Delta E$), moc zapisujemy także jako:

  $$
  P = \frac{\Delta E}{t}
  $$

  Podstawową jednostką mocy w układzie SI jest **wat** ($\text{W}$):

  $$
  1\ \text{W} = 1\ \frac{\text{J}}{\text{s}}
  $$

  Urządzenie o mocy $1\ \text{W}$ przekazuje $1$ dżul energii w każdej sekundzie.
```

```derivation
title: 'Przykład – porównanie mocy obu osób na schodach'
intro: 'Dane: obie osoby wykonały tę samą pracę $W = 7200\ \text{J}$ – pierwsza w czasie $t_1 = 30\ \text{s}$, druga w czasie $t_2 = 6\ \text{s}$. Szukane: moce $P_1$ i $P_2$.'
idea: 'Moc mówi, ile dżuli pracy przypada na jedną sekundę – to tempo przekazywania energii, $P = \frac{W}{t}$. Tę samą pracę dzielimy raz przez dłuższy, raz przez krótszy czas.'
parts:
  - label: 'a) spokojne wejście ($t_1 = 30\ \text{s}$)'
    task: 'P_1 = \frac{W}{t_1}'
    steps:
      - eq: 'P_1 = \frac{7200\ \text{J}}{30\ \text{s}}'
        op: 'Dzielimy'
        why: 'Dżul na sekundę to wat: $1\ \text{W} = 1\ \text{J/s}$. Wynik mówi, ile dżuli energii osoba zyskiwała w każdej sekundzie wchodzenia.'
    final: 'P_1 = 240\ \text{W}'
  - label: 'b) sprint po schodach ($t_2 = 6\ \text{s}$)'
    task: 'P_2 = \frac{W}{t_2}'
    steps:
      - eq: 'P_2 = \frac{7200\ \text{J}}{6\ \text{s}}'
        op: 'Dzielimy i zamieniamy na kilowaty'
        why: 'Ta sama praca w czasie $5$ razy krótszym: w każdej sekundzie trzeba przekazać $5$ razy więcej energii. Kilo to tysiąc: $1\ \text{kW} = 1000\ \text{W}$.'
    final: 'P_2 = 1200\ \text{W} = 1{,}2\ \text{kW}'
result: 'Biegnąca osoba osiągnęła moc $1200\ \text{W}$ ($1{,}2\ \text{kW}$), czyli **pięciokrotnie większą** niż osoba wchodząca spokojnie ($240\ \text{W}$).'
```

Biegnąca osoba osiągnęła **pięciokrotnie większą moc** – w każdej sekundzie jej mięśnie musiały dostarczyć pięć razy więcej dżuli energii!

W codziennej technice obok watów często spotykamy **kilowaty** ($1\ \text{kW} = 1000\ \text{W}$), **megawaty** ($1\ \text{MW} = 1\ 000\ 000\ \text{W}$) oraz historyczną jednostkę w motoryzacji – **konia mechanicznego** ($1\ \text{KM} \approx 735{,}5\ \text{W}$, czyli ok. $0{,}74\ \text{kW}$).

| Obiekt lub urządzenie | Typowa moc | Ile energii przekazuje w ciągu $1\ \text{s}$? |
| --- | --- | --- |
| Serce człowieka w spoczynku | ok. $1{,}5\ \text{W}$ | $1{,}5\ \text{J}$ |
| Żarówka LED oświetlająca pokój | $10\ \text{W}$ | $10\ \text{J}$ |
| Kolarz podczas intensywnej jazdy | $250\text{–}400\ \text{W}$ | $250\text{–}400\ \text{J}$ |
| Czajnik elektryczny | $2000\ \text{W} = 2\ \text{kW}$ | $2000\ \text{J}$ |
| Samochód osobowy ($136\ \text{KM}$) | $100\ \text{kW}$ | $100\ 000\ \text{J}$ |
| Duża turbina wiatrowa na morzu | $10\ \text{MW}$ | $10\ 000\ 000\ \text{J}$ |

```callout
kind: ciekawostka
title: Czy człowiek bywa mocniejszy od konia?
text: 'Nazwa „koń mechaniczny” została wprowadzona przez Jamesa Watta w XVIII wieku, aby porównywać moc maszyn parowych z ciężką, wielogodzinną pracą konia pociągowego (ok. $735\ \text{W}$). Zdrowy nastolatek wbiegający sprintem po schodach potrafi przez $3\text{–}5$ sekund rozwinąć moc ponad $1000\ \text{W}$ (ok. $1{,}4\ \text{KM}$) – jest więc chwilowo „mocniejszy od konia”, choć nie potrafiłby utrzymać tego tempa przez godzinę!'
```

## Zadania obliczeniowe i doświadczenie do domu

```reveal
title: 'Zadanie 1: Praca przy przesuwaniu skrzyni'
prompt: 'Przesuwając ciężką skrzynię po poziomej podłodze na odległość $s = 6\ \text{m}$, działasz stałą poziomą siłą $F = 150\ \text{N}$ zgodnie z kierunkiem ruchu. Oblicz wykonaną pracę mechaniczną. Jeśli cała operacja trwała $12\ \text{s}$, jaka była średnia moc?'
hint: 'Najpierw policz pracę ze wzoru $W = F \cdot s$, a potem moc ze wzoru $P = \frac{W}{t}$.'
intro: 'Dane: siła $F = 150\ \text{N}$ działa zgodnie z kierunkiem ruchu na drodze $s = 6\ \text{m}$, czas $t = 12\ \text{s}$. Szukane: praca $W$ i średnia moc $P$.'
idea: 'Praca to energia przekazana siłą: siła działająca wzdłuż drogi razy ta droga. Moc to tempo tego przekazywania – praca podzielona przez czas.'
parts:
  - label: 'a) praca'
    task: 'W = F \cdot s'
    steps:
      - eq: 'W = 150\ \text{N} \cdot 6\ \text{m}'
        op: 'Mnożymy; niuton razy metr to dżul'
        why: 'Siła jest stała i działa dokładnie w kierunku ruchu, więc „pracuje” na całej drodze. Jednostka: $1\ \text{N} \cdot 1\ \text{m} = 1\ \text{J}$.'
    final: 'W = 900\ \text{J}'
  - label: 'b) średnia moc'
    task: 'P = \frac{W}{t}'
    steps:
      - eq: 'P = \frac{900\ \text{J}}{12\ \text{s}}'
        op: 'Dzielimy'
        why: 'Dżul na sekundę to wat: $1\ \text{W} = 1\ \text{J/s}$. To moc średnia – w niektórych chwilach mogła być większa, w innych mniejsza.'
    final: 'P = 75\ \text{W}'
result: 'Wykonana praca mechaniczna wynosi $900\ \text{J}$, a średnia moc to $75\ \text{W}$.'
```

```reveal
title: 'Zadanie 2: Dźwig na placu budowy'
prompt: 'Dźwig podnosi paletę cegieł o masie $m = 400\ \text{kg}$ ze stałą prędkością na wysokość $h = 15\ \text{m}$ (przyjmij $g = 10\ \text{m/s}^2$). a) Jaką pracę mechaniczną wykonuje dźwig? b) Ile czasu zajmie to podnoszenie, jeśli moc użyteczna silnika dźwigu wynosi $P = 6\ \text{kW}$?'
hint: 'Zamień $6\ \text{kW}$ na waty ($6000\ \text{W}$). Ze wzoru $P = \frac{W}{t}$ wyznacz czas $t = \frac{W}{P}$.'
intro: 'Dane: $m = 400\ \text{kg}$, $h = 15\ \text{m}$, $g = 10\ \text{m/s}^2$, moc użyteczna $P = 6\ \text{kW} = 6000\ \text{W}$. Szukane: a) praca $W$, b) czas podnoszenia $t$.'
idea: 'Paleta jedzie w górę ze stałą prędkością, więc jej energia ruchu się nie zmienia – cała praca dźwigu idzie na wzrost energii potencjalnej. Moc mówi, ile dżuli dźwig przekazuje w każdej sekundzie, więc czas to praca podzielona przez moc.'
parts:
  - label: 'a) praca dźwigu'
    task: 'W = \Delta E_p = m g h'
    steps:
      - eq: 'W = 400\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 15\ \text{m}'
        op: 'Mnożymy'
        why: '$400\ \text{kg} \cdot 10\ \text{m/s}^2 = 4000\ \text{N}$ to ciężar palety – taką siłą musi ciągnąć dźwig, żeby paleta jechała równo, bez przyspieszania. Niuton razy metr to dżul.'
    final: 'W = 60\,000\ \text{J} = 60\ \text{kJ}'
  - label: 'b) czas podnoszenia'
    steps:
      - eq: 'P = \frac{W}{t}'
        op: 'Mnożymy obie strony przez $t$'
        why: 'Szukany czas stoi w mianowniku. Mnożenie obu stron przez $t$ wyciąga go stamtąd – równość zostaje zachowana, jak na wadze, gdy obie szalki zmienimy tak samo.'
      - eq: 'P \cdot t = W'
        op: 'Dzielimy obie strony przez $P$'
        why: 'Sens: dźwig daje $P$ dżuli w każdej sekundzie, więc $W$ dżuli zbierze po $W : P$ sekundach.'
      - eq: 't = \frac{W}{P}'
        op: 'Podstawiamy pracę i moc w watach'
        why: 'Wat to dżul na sekundę, więc $\frac{\text{J}}{\text{J/s}} = \text{s}$ – dżule się skracają i zostają sekundy. Dlatego kilowaty zamieniamy na waty.'
      - eq: 't = \frac{60\,000\ \text{J}}{6000\ \text{W}}'
    final: 't = 10\ \text{s}'
result: 'a) Dźwig wykonuje pracę $60\ \text{kJ}$ ($60\,000\ \text{J}$). b) Podnoszenie palety zajmie $10\ \text{s}$.'
```

```reveal
title: 'Doświadczenie domowe: Zmierz własną moc na schodach!'
prompt: 'Jak w pięć minut wyznaczyć własną moc mechaniczną przy wejściu i wbiegnięciu na jedno piętro w bloku lub w szkole, używając tylko wagi, linijki i stopera w telefonie?'
hint: 'Zmierz wysokość jednego stopnia i pomnóż przez liczbę stopni, aby uzyskać całkowitą wysokość $h$ piętra.'
answer: |
  1. Sprawdź swoją masę $m$ (w kilogramach).
  2. Zmierz linijką wysokość jednego stopnia (zwykle $16\text{–}18\ \text{cm}$) i pomnóż przez liczbę stopni między piętrami, by otrzymać całkowitą wysokość $h$ w metrach (zwykle ok. $3\ \text{m}$).
  3. Oblicz pracę potrzebną na pokonanie piętra ze wzoru $W = m \cdot 9{,}81 \cdot h$.
  4. Zmierz stoperem czas spokojnego wejścia $t_1$ oraz bezpiecznego, szybkiego wbiegnięcia $t_2$.
  5. Podziel $W$ przez $t_1$ i $t_2$, żeby porównać swoją moc spacerową z mocą sprintu w watach (a po podzieleniu przez $735{,}5$ sprawdzisz, ile to koni mechanicznych!).
```

```flashcards
title: Wzory i jednostki pracy i mocy
cards:
  - { front: 'Wzór na pracę mechaniczną (siła zgodna z ruchem)', back: '$W = F \cdot s$' }
  - { front: 'Związek pracy ze zmianą energii', back: '$W = \Delta E$' }
  - { front: 'Jednostka pracy i energii', back: 'Dżul: $1\ \text{J} = 1\ \text{N} \cdot \text{m}$' }
  - { front: 'Wzór na moc', back: '$P = \frac{W}{t}$ (równoważnie $P = \frac{\Delta E}{t}$)' }
  - { front: 'Jednostka mocy', back: 'Wat: $1\ \text{W} = 1\ \frac{\text{J}}{\text{s}}$ ($1\ \text{kW} = 1000\ \text{W}$)' }
  - { front: 'Koń mechaniczny w watach', back: '$1\ \text{KM} \approx 735{,}5\ \text{W}$ (czyli ok. $0{,}74\ \text{kW}$)' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'W której z poniższych sytuacji wykonano największą pracę mechaniczną (w sensie fizycznym) nad walizką o masie $15\ \text{kg}$?'
    options:
      - text: 'Podniesienie walizki z podłogi na półkę w pociągu na wysokość $2\ \text{m}$.'
        correct: true
      - text: 'Trzymanie walizki w bezruchu przez $20\ \text{min}$ w kolejce na dworcu.'
        feedback: 'Brak przemieszczenia oznacza $s = 0$, czyli praca mechaniczna wynosi $0\ \text{J}$.'
      - text: 'Przeniesienie walizki po idealnie poziomym peronie na odległość $100\ \text{m}$ ze stałą prędkością.'
        feedback: 'Siła podtrzymująca działa pionowo, czyli prostopadle do poziomego ruchu – praca nad walizką wynosi $0\ \text{J}$.'
      - text: 'Stanie obok walizki stojącej na podłodze.'
        feedback: 'Nie działa tu żadna siła przemieszczająca walizkę.'
  - question: 'Dwie identyczne windy podnoszą taki sam ładunek na 10. piętro. Winda A jedzie $20\ \text{s}$, a winda B jedzie $10\ \text{s}$. Które zdanie jest prawdziwe?'
    options:
      - text: 'Obie windy wykonują taką samą pracę mechaniczną, ale winda B ma dwa razy większą moc.'
        correct: true
      - text: 'Winda B wykonuje dwa razy większą pracę i ma dwa razy większą moc.'
        feedback: 'Masa i wysokość są identyczne, więc praca $W = mgh$ jest dokładnie taka sama dla obu wind.'
      - text: 'Winda A ma dwa razy większą moc, bo jedzie dłużej.'
        feedback: 'Dłuższy czas w mianowniku ($P = W/t$) oznacza mniejszą moc!'
      - text: 'Obie windy mają taką samą moc, bo podniosły ten sam ciężar.'
        feedback: 'Moc zależy również od czasu – krótszy czas daje większą moc.'
  - question: 'Czajnik elektryczny o mocy $2\ \text{kW}$ pracuje przez $100\ \text{s}$. Ile energii elektrycznej pobrał z sieci w tym czasie?'
    options:
      - text: '$200\ \text{kJ}$'
        correct: true
      - text: '$20\ \text{J}$'
        feedback: 'Najpierw zamień moc na waty ($2\ \text{kW} = 2000\ \text{W}$), a potem pomnóż przez $100\ \text{s}$ – otrzymasz $200\,000\ \text{J}$, czyli $200\ \text{kJ}$.'
      - text: '$200\ \text{J}$'
        feedback: 'Brakuje przedrostka „kilo” – $2\ \text{kW}$ to $2000\ \text{W}$, a nie $2\ \text{W}$!'
      - text: '$0{,}02\ \text{kJ}$'
        feedback: 'Energię obliczamy przez mnożenie mocy i czasu ($\Delta E = P \cdot t$), a nie dzielenie.'
  - question: 'Dlaczego trzymając przez kilka minut ciężkie zakupy w bezruchu, odczuwamy zmęczenie, mimo że praca mechaniczna nad torbą wynosi $0\ \text{J}$?'
    options:
      - text: 'Mięśnie zużywają energię chemiczną na podtrzymywanie napięcia włókien i zamieniają ją na ciepło, nie zwiększając energii mechanicznej torby.'
        correct: true
      - text: 'Ponieważ siła grawitacji rośnie z czasem.'
        feedback: 'Ciężar torby jest stały i nie zależy od czasu trzymania.'
      - text: 'Ponieważ praca mechaniczna wynosi $0\ \text{J}$ tylko w próżni.'
        feedback: 'Wzór $W = F \cdot s$ przy $s = 0$ daje $0\ \text{J}$ również w powietrzu.'
      - text: 'Ponieważ energia torby rośnie w miarę upływu czasu.'
        feedback: 'Nieruchoma torba na stałej wysokości ma stałą energię potencjalną i zerową energię kinetyczną.'
  - question: 'Silnik motocykla ma moc około $74\ \text{kW}$. Ile to w przybliżeniu koni mechanicznych (KM)?'
    options:
      - text: 'Około $100\ \text{KM}$'
        correct: true
      - text: 'Około $55\ \text{KM}$'
        feedback: 'Jeden koń mechaniczny to około $0{,}74\ \text{kW}$, więc $74\ \text{kW}$ to więcej niż $74\ \text{KM}$: $\frac{74}{0{,}74} = 100\ \text{KM}$.'
      - text: 'Około $10\ \text{KM}$'
        feedback: 'Sprawdź dzielenie: $74\ 000\ \text{W} : 735{,}5\ \text{W} \approx 100{,}6\ \text{KM}$.'
      - text: 'Około $740\ \text{KM}$'
        feedback: 'Pomylono rząd wielkości – $1\ \text{KM} \approx 0{,}74\ \text{kW}$, czyli $74\ \text{kW} \approx 100\ \text{KM}$.'
```

## Podsumowanie

- **Praca mechaniczna** $W = F \cdot s$ (dla siły zgodnej z ruchem) jest fizycznym sposobem przekazywania energii układowi ($W = \Delta E$). Jej jednostką jest **dżul** ($\text{J}$).
- Gdy ciało nie przemieszcza się ($s = 0$) lub gdy siła jest prostopadła do ruchu (np. niesienie plecaka poziomo ze stałą prędkością), praca mechaniczna wynosi $0\ \text{J}$ – mimo że mięśnie zamieniają energię chemiczną w ciepło.
- Siła skierowana przeciwnie do ruchu (np. tarcie) wykonuje **pracę ujemną**, odbierając ciału energię mechaniczną.
- **Moc** $P = \frac{W}{t}$ (równoważnie $P = \frac{\Delta E}{t}$) określa tempo wykonywania pracy (przekazywania energii). Jej jednostką jest **wat** ($1\ \text{W} = 1\ \text{J/s}$), a w technice używa się też kilowatów ($1\ \text{kW} = 1000\ \text{W}$) oraz koni mechanicznych ($1\ \text{KM} \approx 735{,}5\ \text{W}$).
- Ta sama praca wykonana w krótszym czasie wymaga proporcjonalnie większej mocy.
