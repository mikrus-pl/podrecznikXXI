---
title: "Praca i moc w fizyce"
requirements: ["II.4"]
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

  $$W = F \cdot s$$

  Jednostką pracy jest **dżul** ($1\ \text{J} = 1\ \text{N} \cdot 1\ \text{m}$) – dokładnie ta sama jednostka co energii, ponieważ praca mechaniczna jest po prostu sposobem zmiany energii układu:

  $$W = \Delta E$$
```

Teraz zagadka z plecakiem staje się krystalicznie przejrzysta! Sprawdźmy trzy zupełnie różne sytuacje z tym samym plecakiem o ciężarze $F_g \approx 100\ \text{N}$:

1. **Podnoszenie plecaka z podłogi na wysokość $1\ \text{m}$**: działasz siłą w górę i plecak przemieszcza się w górę. Rośnie jego energia potencjalna o $\Delta E_p = 100\ \text{N} \cdot 1\ \text{m} = 100\ \text{J}$. Wykonana praca mechaniczna: **$W = 100\ \text{J}$**.
2. **Trzymanie plecaka w bezruchu**: działasz siłą $100\ \text{N}$ w górę, ale przemieszczenie wynosi $s = 0\ \text{m}$. Plecak nie zyskuje ani wysokości, ani prędkości ($\Delta E = 0$). Praca mechaniczna: **$W = 100\ \text{N} \cdot 0\ \text{m} = 0\ \text{J}$**.
3. **Niesienie plecaka poziomo ze stałą prędkością**: siła Twojej ręki skierowana jest **pionowo w górę** (równoważy grawitację), a ruch odbywa się **poziomo** – czyli **prostopadle** do siły! Ani wysokość, ani prędkość plecaka się nie zmieniają ($\Delta E_p = 0$, $\Delta E_k = 0$), więc praca mechaniczna nad plecakiem wynosi **$W = 0\ \text{J}$**.

**To dlaczego ręka i tak się męczy?!** Bo ludzki mięsień nie jest sztywnym stalowym hakiem. Aby utrzymać napięcie, miliony mikroskopijnych włókien mięśniowych nieustannie się kurczą i rozluźniają. Zużywają przy tym **energię chemiczną** z pożywienia i zamieniają ją niemal w całości w **ciepło** w Twoim ciele. Mięśnie spalają energię (dlatego czujesz wysiłek i ciepło), ale żadna część tej energii nie zostaje przekazana plecakowi jako energia mechaniczna!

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

Która z nich wykonała większą **pracę mechaniczną** przeciwko grawitacji? **Obie wykonały dokładnie taką samą pracę!** Podniosły tę samą masę na tę samą wysokość:

$$W = \Delta E_p = mgh = 60\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 12\ \text{m} = 7200\ \text{J}$$

Skąd więc ogromna różnica w zadyszce? Chodzi o **czas**, w jakim wykonano tę samą pracę – czyli o **tempo przekazywania energii**. W fizyce tę wielkość nazywamy **mocą** $P$.

```callout
kind: definicja
title: Moc
text: |
  **Moc** to iloraz wykonanej pracy (lub przekazanej energii) i czasu, w którym to nastąpiło:

  $$P = \frac{W}{t} = \frac{\Delta E}{t}$$

  Podstawową jednostką mocy w układzie SI jest **wat** ($\text{W}$):

  $$1\ \text{W} = 1\ \frac{\text{J}}{\text{s}}$$

  Urządzenie o mocy $1\ \text{W}$ przekazuje $1$ dżul energii w każdej sekundzie.
```

Policzmy moc obu osób na schodach:
- Spokojne wejście ($30\ \text{s}$): $P_1 = \frac{7200\ \text{J}}{30\ \text{s}} = 240\ \text{W}$.
- Sprint po schodach ($6\ \text{s}$): $P_2 = \frac{7200\ \text{J}}{6\ \text{s}} = 1200\ \text{W} = 1{,}2\ \text{kW}$.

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
answer: 'Praca mechaniczna: $W = 150\ \text{N} \cdot 6\ \text{m} = 900\ \text{J}$. Średnia moc: $P = \frac{900\ \text{J}}{12\ \text{s}} = 75\ \text{W}$.'
```

```reveal
title: 'Zadanie 2: Dźwig na placu budowy'
prompt: 'Dźwig podnosi paletę cegieł o masie $m = 400\ \text{kg}$ ze stałą prędkością na wysokość $h = 15\ \text{m}$ (przyjmij $g = 10\ \text{m/s}^2$). a) Jaką pracę mechaniczną wykonuje dźwig? b) Ile czasu zajmie to podnoszenie, jeśli moc użyteczna silnika dźwigu wynosi $P = 6\ \text{kW}$?'
hint: 'Zamień $6\ \text{kW}$ na waty ($6000\ \text{W}$). Ze wzoru $P = \frac{W}{t}$ wyznacz czas $t = \frac{W}{P}$.'
answer: 'a) Praca równa się przyrostowi energii potencjalnej palety: $W = mgh = 400\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 15\ \text{m} = 60\ 000\ \text{J} = 60\ \text{kJ}$. b) Moc $P = 6\ \text{kW} = 6000\ \text{W}$, więc czas podnoszenia wynosi $t = \frac{W}{P} = \frac{60\ 000\ \text{J}}{6000\ \text{W}} = 10\ \text{s}$.'
```

```reveal
title: 'Doświadczenie domowe: Zmierz własną moc na schodach!'
prompt: 'Jak w pięć minut wyznaczyć własną moc mechaniczną przy wejściu i wbiegnięciu na jedno piętro w bloku lub w szkole, używając tylko wagi, linijki i stopera w telefonie?'
hint: 'Zmierz wysokość jednego stopnia i pomnóż przez liczbę stopni, aby uzyskać całkowitą wysokość $h$ piętra.'
answer: '1. Sprawdź swoją masę $m$ (w kilogramach). 2. Zmierz linijką wysokość jednego stopnia (zwykle $16\text{–}18\ \text{cm}$) i pomnóż przez liczbę stopni między piętrami, by otrzymać całkowitą wysokość $h$ w metrach (zwykle ok. $3\ \text{m}$). 3. Oblicz pracę potrzebną na pokonanie piętra: $W = m \cdot 9{,}81 \cdot h$. 4. Zmierz stoperem czas spokojnego wejścia $t_1$ oraz bezpiecznego, szybkiego wbiegnięcia $t_2$. 5. Podziel $W$ przez $t_1$ i $t_2$, żeby porównać swoją moc spacerową z mocą sprintu w watach (i podziel przez $735{,}5$, by sprawdzić, ile to koni mechanicznych!).'
```

```flashcards
title: Wzory i jednostki pracy i mocy
cards:
  - { front: 'Wzór na pracę mechaniczną (siła zgodna z ruchem)', back: '$W = F \cdot s$' }
  - { front: 'Związek pracy ze zmianą energii', back: '$W = \Delta E$' }
  - { front: 'Jednostka pracy i energii', back: 'Dżul: $1\ \text{J} = 1\ \text{N} \cdot \text{m}$' }
  - { front: 'Wzór na moc', back: '$P = \frac{W}{t} = \frac{\Delta E}{t}$' }
  - { front: 'Jednostka mocy', back: 'Wat: $1\ \text{W} = 1\ \frac{\text{J}}{\text{s}}$ ($1\ \text{kW} = 1000\ \text{W}$)' }
  - { front: 'Koń mechaniczny w watach', back: '$1\ \text{KM} \approx 735{,}5\ \text{W} \approx 0{,}74\ \text{kW}$' }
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
        feedback: 'Pamiętaj, że $2\ \text{kW} = 2000\ \text{W}$ i $\Delta E = P \cdot t = 2000\ \text{W} \cdot 100\ \text{s} = 200\ 000\ \text{J} = 200\ \text{kJ}$.'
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
- Gdy ciało nie przemieszcza się ($s = 0$) lub gdy siła jest prostopadła do ruchu (np. niesienie plecaka poziomo ze stałą prędkością), praca mechaniczna wynosi $0\ \text{J}$ – mimo że mięśnie spalają energię chemiczną na ciepło.
- Siła skierowana przeciwnie do ruchu (np. tarcie) wykonuje **pracę ujemną**, odbierając ciału energię mechaniczną.
- **Moc** $P = \frac{W}{t} = \frac{\Delta E}{t}$ określa tempo wykonywania pracy (przekazywania energii). Jej jednostką jest **wat** ($1\ \text{W} = 1\ \text{J/s}$), a w technice używa się też kilowatów ($1\ \text{kW} = 1000\ \text{W}$) oraz koni mechanicznych ($1\ \text{KM} \approx 735{,}5\ \text{W}$).
- Ta sama praca wykonana w krótszym czasie wymaga proporcjonalnie większej mocy.
