---
title: "Prądnica i prąd przemienny (AC): dlaczego w gniazdku mamy 50 Hz?"
requirements: ["VIII.4", "VIII.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz budowę i zasadę działania prądnicy prądu przemiennego oraz skąd na wykresie napięcia bierze się sinusoida,
  - porównasz prąd stały (DC) z prądem przemiennym (AC) i wskażesz ich typowe źródła oraz zastosowania w codziennych urządzeniach,
  - zinterpretujesz parametry polskiej sieci energetycznej ($50\text{ Hz}$, $230\text{ V}$) i wyjaśnisz, dlaczego oko nie dostrzega migotania żarówki,
  - rozróżnisz napięcie skuteczne ($U_{\text{sk}}$) od amplitudy napięcia ($U_{\max}$) i zastosujesz związek $U_{\max} = U_{\text{sk}} \cdot \sqrt{2}$ w obliczeniach.
keywords: [prądnica, alternator, prąd przemienny, prąd stały, częstotliwość 50 Hz, wykres sinusoidalny, napięcie skuteczne, amplituda napięcia]
---

## Zagadka z tabliczki czajnika: co oznacza „230 V ~ 50 Hz”?

Gdy zajrzysz pod spód czajnika elektrycznego albo na obudowę ładowarki do laptopa, niemal zawsze znajdziesz drobny napis: `230 V ~ 50 Hz`. Z pozoru to nudne dane techniczne, ale kryje się za nimi zadziwiająca fizyka.

Ten mały falisty znaczek `~` oznacza, że z gniazdka w ścianie płynie **prąd przemienny** (ang. *AC – Alternating Current*). Elektrony w przewodzie czajnika wcale nie biegną spokojnym pochodem z elektrowni do Twojej kuchni – zamiast tego **drgają tam i z powrotem dokładnie 50 razy na sekundę**, zawracając aż **100 razy w każdej sekundzie**! W dodatku napięcie w gniazdku wcale nie wynosi cały czas $230\text{ V}$: przez chwilę spada do zera, a ułamek sekundy później sięga aż **$325\text{ V}$**!

Dlaczego elektrownie produkują taki „falujący” prąd zamiast równego prądu jak z baterii? Dlaczego żarówka w pokoju świeci równym światłem, skoro prąd gaśnie w niej sto razy na sekundę? I skąd na naklejce wzięło się tajemnicze $230\text{ V}$, skoro szczyt fali to $325\text{ V}$? Rozłóżmy to od samych fundamentów.

## Jak zamienić ruch w ciągły prąd? Zasada działania prądnicy

W poprzedniej lekcji wystarczyło wsuwać i wysuwać magnes ze zwojnicy, aby uzyskać impulsy prądu. Nikt jednak nie będzie w elektrowni machać magnesem w przód i w tył – w inżynierii najłatwiej wytwarzać i podtrzymywać **ruch obrotowy**. Turbinę może obracać para wodna (w elektrowni węglowej, gazowej lub jądrowej), strumień spadającej wody (w elektrowni wodnej), wiatr (w turbinie wiatrowej) albo po prostu opona roweru (w dynamie rowerowym).

Urządzenie zamieniające energię mechaniczną ruchu obrotowego w energię elektryczną nazywamy **prądnicą** lub **generatorem** (ang. *AC generator* lub *alternator*). W najprostszej, szkolnej wersji składa się ono z czterech elementów:

1. **Stojan** (ang. *stator* – od łac. *stare*, stać) – nieruchoma część z magnesem lub elektromagnesem wytwarzającym pole magnetyczne $B$.
2. **Wirnik** (ang. *rotor* – od łac. *rotare*, obracać się) – obracająca się w polu magnetycznym ramka z drutu (zwojnica o $N$ zwojach).
3. **Pierścienie ślizgowe** (ang. *slip rings*) – dwa gładkie, osobne metalowe pierścienie połączone z końcami drutu ramki; obracają się razem z wirnikiem, dzięki czemu przewody zewnętrzne nie plączą się jak skręcony kabel słuchawek.
4. **Szczotki** (ang. *brushes*) – nieruchome grafitowe styki delikatnie dociskane do wirujących pierścieni, które odbierają wyindukowany prąd i przekazują go do obwodu zewnętrznego.

```callout
kind: wskazowka
title: Jak to wygląda w prawdziwej elektrowni i w samochodzie?
text: 'W wielkich elektrowniach oraz w samochodowym **alternatorze** role są sprytnie odwrócone: wirnikiem jest obracający się elektromagnes, a prąd o ogromnym natężeniu odbiera się z nieruchomych zwojnic stojana na zewnątrz. Dzięki temu potężny prąd nie musi przechodzić przez iskrzące ruchome szczotki! Z punktu widzenia fizyki nic się nie zmienia – nadal liczy się względny obrót cewek i pola magnetycznego.'
```

### Głębokie „dlaczego?”: skąd w prądnicy bierze się piękna sinusoida?

Przypomnij sobie wzór na strumień magnetyczny przez ramkę o polu powierzchni $S$ obracającą się w stałym polu $B$:

$$
\Phi = B \cdot S \cdot \cos\alpha
$$

Kiedy ramka obraca się ze stałą prędkością, kąt $\alpha$ rośnie jednostajnie od $0^\circ$ do $360^\circ$. Ale uwaga – tutaj kryje się jedna z najważniejszych niespodzianek całej lekcji! **Napięcie indukcyjne NIE jest największe wtedy, gdy strumień $\Phi$ jest największy, lecz wtedy, gdy strumień NAJSZYBCIEJ SIĘ ZMIENIA!**

Najpierw zobacz to w przekroju prądnicy: ramka obraca się między biegunami, a obok rysuje się wykres napięcia.

```scene
model: fizyka/pradnica-i-transformator
title: 'Obrót ramki rysuje sinusoidę'
caption: 'Patrzysz wzdłuż osi obrotu: ramkę widać jako odcinek, a jej dwa długie boki jako kółka. Zielona strzałka to ta część prędkości boku, która jest skierowana w poprzek linii pola. Ruch jest zwolniony – w sieci jeden obrót trwa 20 ms.'
height: 460
markers: false
params: { tryb: pradnica, poziomy: false }
controls:
  - { id: kat, label: Kąt obrotu ramki, type: slider, min: 0, max: 720, step: 15, value: 0, unit: '°' }
  - { id: ruch, label: Obracaj ramkę, type: toggle, value: false }
steps:
  - title: '0°: boki suną wzdłuż linii pola'
    text: 'Płaszczyzna ramki jest prostopadła do pola, przez ramkę przechodzi największy strumień. Jej boki poruszają się w tej chwili **wzdłuż** linii pola (szara strzałka prędkości jest pozioma), więc ich nie przecinają. Zielonej strzałki nie ma i napięcie $u = 0$.'
    state: { kat: 0, ruch: false, kwadrat: false, poziomy: false }
  - title: '45°: boki zaczynają ciąć linie'
    text: 'Prędkość boku ma już składową w poprzek linii pola – to zielona strzałka. Tylko ta składowa popycha elektrony wzdłuż drutu (siła Lorentza), więc napięcie jest do niej proporcjonalne: $u = U_{\max} \sin\alpha$.'
    state: { kat: 45, ruch: false, kwadrat: false, poziomy: false }
  - title: '90°: napięcie największe'
    text: 'Przez ramkę nie przechodzi teraz żadna linia pola ($\Phi = 0$), ale boki tną linie prostopadle: cała prędkość jest „w poprzek”. Strumień zmienia się najszybciej i napięcie osiąga $+U_{\max}$. Kropka i krzyżyk w bokach pokazują zwrot prądu.'
    state: { kat: 90, ruch: false, kwadrat: false, poziomy: false }
  - title: '180°: znów zero'
    text: 'Ramka stoi jak na początku, tylko „do góry nogami”. Boki znów suną wzdłuż linii pola i napięcie spada do zera.'
    state: { kat: 180, ruch: false, kwadrat: false, poziomy: false }
  - title: '270°: ten sam bok idzie w drugą stronę'
    text: 'Jasny bok, który przy $90^\circ$ szedł w dół, teraz idzie w górę przez to samo pole (drugi bok – odwrotnie). Siła Lorentza popycha elektrony w przeciwną stronę – kropka i krzyżyk zamieniły się miejscami, a napięcie wynosi $-U_{\max}$.'
    state: { kat: 270, ruch: false, kwadrat: false, poziomy: false }
  - title: Dwa pełne obroty
    text: 'Teraz ramka obraca się jednostajnie. Kąt rośnie równomiernie, a zielona strzałka rośnie i maleje jak $\sin\alpha$ – na wykresie powstaje sinusoida. Jeden obrót to jeden okres: przy $50\text{ Hz}$ trwa $20\text{ ms}$, a napięcie zmienia znak co $10\text{ ms}$.'
    state: { kat: 0, ruch: true, kwadrat: false, poziomy: false }
parts:
  - id: magnes
    name: Stojan
    text: 'Bieguny magnesu wytwarzają pole $\vec{B}$ skierowane od N do S.'
  - id: ramka
    name: 'Wirnik (ramka)'
    text: 'Dwa długie boki ramki krążą po okręgu. Napięcie powstaje tylko wtedy, gdy przecinają linie pola.'
  - id: wykres
    name: 'Wykres u(t)'
    text: 'Napięcie chwilowe w kolejnych chwilach obrotu. Dwa obroty ramki to dwa okresy sinusoidy.'
```

Prześledźmy jeden pełny obrót ramki krok po kroku i sprawdźmy, co czują elektrony w jej długich bokach:

```steps
title: Jeden pełny obrót ramki w prądnicy (0° -> 360°)
steps:
  - icon: 1️⃣
    title: 'Położenie 0° (płaszczyzna ramki prostopadła do linii pola B)'
    text: 'Przez ramkę wpada maksymalna liczba linii pola ($\Phi = \Phi_{\max}$). W tej ułamkowej chwili górny i dolny bok ramki poruszają się **równolegle** do linii pola – nie przecinają ich wcale! Szybkość zmiany strumienia wynosi zero, więc napięcie $u = 0\text{ V}$.'
  - icon: 2️⃣
    title: 'Położenie 90° (płaszczyzna ramki równoległa do linii pola B)'
    text: 'Ramka obróciła się o ćwierć obrotu. Chwilowo przez jej środek nie przechodzi żadna linia pola ($\Phi = 0$), ALE boki ramki tną teraz linie pola idealnie **prostopadle**! Strumień zmienia się najszybciej, siła Lorentza na elektrony jest maksymalna i napięcie osiąga szczyt $+U_{\max}$.'
  - icon: 3️⃣
    title: 'Położenie 180° (ramka znów prostopadła do linii pola)'
    text: 'Po połowie obrotu ramka znów stoi prostopadle do pola (tylko „do góry nogami”). Boki znów na moment suną wzdłuż linii pola, więc napięcie opada dokładnie do $u = 0\text{ V}$.'
  - icon: 4️⃣
    title: 'Położenie 270° (ramka znów równoległa – kierunek prądu się odwraca!)'
    text: 'Ten sam bok ramki, który przy $90^\circ$ szedł w górę, teraz w tym samym polu magnetycznym idzie w dół! Siła Lorentza popycha elektrony w **przeciwną stronę**. Napięcie znów osiąga maksymalną wartość, ale z przeciwnym znakiem: $-U_{\max}$.'
  - icon: 5️⃣
    title: 'Położenie 360° (powrót do punktu wyjścia)'
    text: 'Ramka kończy pełny obrót, napięcie wraca do $0\text{ V}$ i cały cykl zaczyna się od nowa. Taki płynny, powtarzalny wykres ma dokładnie kształt matematycznej **sinusoidy** (ang. *sine wave*).'
done: Widzę, dlaczego obrót ramki daje falę sinusoidalną
```

Na wykresie napięcia chwilowego $u(t)$ w czasie wygląda to jak piękna, regularna fala:

```text
   u(t) [V]
    ^
+325|        ***                 (U_max = +325 V)
    |      *     *
+230|- - -*-------*- - - - - - - (U_sk  =  230 V  - poziom skuteczny)
    |    *         *
   0+---*-----------*-----------*---> t [ms]
    |   0     5    10    15    20
    |                *         *
-230|                 *       *
    |                  *     *
-325|                    ***      (-U_max = -325 V)

        |<---- 10 ms ---->|
        |<--------- T = 20 ms = 0,02 s --------->|
          (1 pelny cykl przy f = 50 Hz;
           kierunek zmienia sie co 10 ms = 100 razy/s!)
```

Matematycznie przebieg napięcia przemiennego opisuje wzór:

$$
u(t) = U_{\max} \cdot \sin\left(\frac{2\pi}{T} \cdot t\right)
$$

gdzie $U_{\max}$ to **amplituda napięcia** (maksymalna wartość szczytowa, ang. *peak voltage*), a $T$ to **okres** jednego pełnego obrotu ramki (jednego pełnego cyklu fali). Nie musisz wkuwać wartości funkcji sinus z pamięci – najważniejsze, aby rozumieć sens tego wykresu: płynny obrót po okręgu nieuchronnie rodzi falę sinusoidalną, która co pół okresu odwraca znak!

## Prąd stały (DC) kontra prąd przemienny (AC)

W życiu codziennym korzystamy z obu rodzajów prądu – i każdy z nich ma swoje niezastąpione zastosowania. Zanim je porównamy, spójrzmy na pochodzenie angielskich skrótów i symboli, które spotkasz na każdym zasilaczu i mierniku elektronicznym.

| Pojęcie (polski) | Odpowiednik angielski | Symbol / skrót | Skąd oznaczenie i znaczenie? |
| :--- | :--- | :---: | :--- |
| Prąd przemienny | *Alternating Current* | **AC** / `~` | Ang. *alternate* = występować naprzemiennie; zmienia wartość i kierunek |
| Prąd stały | *Direct Current* | **DC** / `=` | Ang. *direct* = w jednym kierunku; płynie stale w tę samą stronę |
| Napięcie elektryczne | *voltage* | $U$ (w ang. często $V$) | W Polsce symbol $U$ od niem. *Unterschied* (różnica potencjałów); jednostka wolt ($\text{V}$) |
| Natężenie prądu | *electric current* | $I$ | Od fr. *intensité*; jednostka amper ($\text{A}$) |
| Częstotliwość | *frequency* | $f$ | Ang. *frequency*; liczba pełnych cykli w $1\text{ s}$, jednostka herc ($\text{Hz}$) |
| Okres | *period* | $T$ | Od ang. *time*; czas jednego pełnego cyklu, $T = \frac{1}{f}$, jednostka sekunda ($\text{s}$) |
| Amplituda napięcia (maksymalne) | *peak voltage* / *amplitude* | $U_{\max}$ (lub $U_0$) | Najwyższy punkt grzbietu sinusoidy; jednostka wolt ($\text{V}$) |
| Napięcie skuteczne | *RMS voltage* (*Root Mean Square*) | $U_{\text{sk}}$ (lub $U_{\text{RMS}}$) | Odpowiednik napięcia stałego dającego tę samą moc średnią grzania |
| Natężenie skuteczne | *RMS current* | $I_{\text{sk}}$ (lub $I_{\text{RMS}}$) | Odpowiednik natężenia stałego dającego tę samą moc średnią |

Jak w praktyce dzielą się rolami DC i AC?

- **Prąd stały (DC)** wytwarzają **baterie, akumulatory** (w smartfonach, laptopach, samochodach elektrycznych) oraz **panele fotowoltaiczne (PV)**. Prądu stałego potrzebuje też niemal cała współczesna **elektronika** (procesory, ekrany, diody LED), bo układy cyfrowe wymagają stabilnych poziomów napięcia $0$ i $1$.
- **Prąd przemienny (AC)** wytwarzają **prądnice w elektrowniach** – to właśnie on płynie w sieci energetycznej i w domowych gniazdkach. Dlaczego sieć energetyczna na całym świecie postawiła na AC? O tym przekonasz się w następnej lekcji (kluczem okaże się **transformator**!).

Skoro gniazdko daje $230\text{ V AC}$, a smartfon potrzebuje np. $5\text{ V DC}$ (lub $20\text{ V DC}$ przy szybkim ładowaniu), to co siedzi w kostce ładowarki? Układ elektroniczny z **prostownikiem** (ang. *rectifier*), który „wyprostowuje” falę przemienną i obniża napięcie do równego prądu stałego. Z kolei w domach z panelami słonecznymi na dachu działa urządzenie odwrotne – **falownik**, zwany też **inwerterem** (ang. *inverter*), który zamienia prąd stały z paneli na idealnie zsynchronizowany prąd przemienny $230\text{ V}$, $50\text{ Hz}$!

## Co naprawdę oznacza 50 Hz – i dlaczego żarówka nie migocze?

W Polsce i całej Europie częstotliwość prądu w sieci wynosi dokładnie $f = 50\text{ Hz}$ (w USA, Kanadzie czy części Japonii przyjęto $f = 60\text{ Hz}$). Policzmy czas jednego pełnego cyklu (okres $T$):

```derivation
title: 'Okres prądu w polskiej sieci'
intro: 'Dane: częstotliwość prądu w sieci $f = 50\text{ Hz}$. Szukane: okres $T$, czyli czas jednego pełnego cyklu prądu przemiennego.'
task: 'T = \frac{1}{f}'
idea: 'Częstotliwość mówi, ile pełnych cykli – w prądnicy: pełnych obrotów ramki – przypada na jedną sekundę. Skoro w sekundzie mieści się $50$ cykli, jeden cykl trwa pięćdziesiątą część sekundy.'
steps:
  - eq: 'T = \frac{1}{50\text{ Hz}}'
    op: 'Dzielimy; herc to „razy na sekundę”'
    why: '$1\text{ Hz} = 1\text{ s}^{-1}$, czyli „jeden raz na sekundę”. Dzieląc $1$ przez $50$ razy na sekundę, dostajemy czas w sekundach: $\frac{1}{50}\text{ s}$.'
  - eq: 'T = 0{,}02\text{ s}'
    op: 'Zamieniamy na milisekundy: mnożymy przez $1000$'
    why: 'Mili to tysięczna część: $1\text{ s} = 1000\text{ ms}$, więc milisekund jest $1000$ razy więcej niż sekund.'
final: 'T = 20\text{ ms}'
```

Przyjrzyj się wykresowi sinusoidy z poprzedniej sekcji:
- Jeden pełny cykl trwa $0{,}02\text{ s}$ ($20$ tysięcznych sekundy).
- W ciągu jednego cyklu prąd **dwa razy** przechodzi przez zero i **dwa razy** zmienia kierunek (co pół okresu, czyli co $0{,}01\text{ s} = 10\text{ ms}$).
- Skoro cykli jest $50$ w każdej sekundzie, to prąd w domowej instalacji **zmienia kierunek aż $100$ razy na sekundę**!

Pojawia się naturalne pytanie: jeśli prąd w żarówce gaśnie do zera sto razy na sekundę, **dlaczego widzimy równomierne, spokojne światło zamiast oszałamiającego stroboskopu?**

Chronią nas przed tym dwa współpracujące zjawiska:

1. **Bezwładność cieplna żarnika** (ang. *thermal inertia*) – w klasycznej żarówce wolframowe włókno rozgrzane jest do około $2500^\circ\text{C}$. W ciągu zaledwie $0{,}01\text{ s}$ (jednej setnej sekundy), gdy prąd na ułamek chwili znika, rozżarzony metal po prostu nie zdąży wystygnąć – świeci praktycznie bez przerwy!
2. **Bezwładność ludzkiego wzroku** (ang. *persistence of vision*) – ludzka siatkówka i mózg nie rejestrują pojedynczych błysków szybszych niż około $50$–$60$ na sekundę, lecz zlewają je w ciągły, płynny obraz. Sto impulsów mocy na sekundę ($100\text{ Hz}$) to dla oka znacznie za szybko! Jeśli jednak nagrasz kamerą telefonu w trybie *slow motion* ($240\text{ kl./s}$) tanią świetlówkę albo słabej jakości diodę LED (które w przeciwieństwie do żarnika niemal nie mają bezwładności cieplnej), na nagraniu od razu zobaczysz wyraźne pulsowanie jasności!

```callout
kind: ciekawostka
title: Jedna wielka europejska orkiestra 50,00 Hz
text: 'Niemal cała kontynentalna Europa (od Portugalii i Hiszpanii aż po Polskę i Grecję) jest połączona w jedną wspólną sieć synchroniczną. Oznacza to, że potężne wirniki turbin w tysiącach elektrowni kręcą się w idealnie wspólnym rytmie $50{,}00\text{ Hz}$! Gdy wieczorem miliony ludzi jednocześnie włączają czajniki i telewizory, obciążenie sieci rośnie i wszystkie turbiny w Europie zwalniają o ułamek herca (np. do $49{,}95\text{ Hz}$). Automatyka w elektrowniach błyskawicznie wykrywa ten spadek częstotliwości i dokłada pary lub wody do turbin, przywracając idealne $50{,}00\text{ Hz}$.'
```

## Napięcie skuteczne 230 V kontra amplituda 325 V – na chłopski rozum!

Rozwiążmy teraz największą zagadkę z tabliczki czajnika. Jeśli napięcie w gniazdku nieustannie wędruje od $0\text{ V}$ do $+325\text{ V}$, wraca do $0\text{ V}$ i spada do $-325\text{ V}$, to **skąd wzięła się liczba $230\text{ V}$**?

```scene
model: fizyka/pradnica-i-transformator
title: 'Skąd 230 V, skoro szczyt to 325 V?'
caption: 'Ten sam wykres napięcia w gniazdku co wcześniej. Przełącznik zamienia go na wykres $u^2$ – od tej wielkości zależy moc grzania.'
height: 460
markers: false
params: { tryb: pradnica, kat: 720, poziomy: true }
controls:
  - { id: kwadrat, label: 'Pokaż u² zamiast u', type: toggle, value: false }
  - { id: poziomy, label: Poziomy na wykresie, type: toggle, value: true }
  - { id: kat, label: Kąt obrotu ramki, type: slider, min: 0, max: 720, step: 15, value: 720, unit: '°' }
steps:
  - title: Dwa poziomy na jednym wykresie
    text: 'Napięcie w gniazdku wędruje między $+325\text{ V}$ a $-325\text{ V}$. Żółta linia $230\text{ V}$ leży poniżej szczytów – przez część okresu napięcie jest od niej większe, przez resztę mniejsze.'
    state: { kat: 720, ruch: false, kwadrat: false, poziomy: true }
  - title: Zwykła średnia nic nie mówi
    text: 'Połówka dodatnia i ujemna mają ten sam kształt, więc średnia arytmetyczna napięcia w całym okresie wynosi $0\text{ V}$. Czajnik jednak grzeje – trzeba uśredniać coś innego.'
    state: { kat: 720, ruch: false, kwadrat: false, poziomy: true }
  - title: 'Moc zależy od u²'
    text: 'Moc chwilowa grzałki to $P(t) = \frac{u(t)^2}{R}$. Kwadrat jest dodatni także wtedy, gdy napięcie jest ujemne, więc wykres $u^2$ leży cały nad osią i ma dwa garby na każdy okres napięcia.'
    state: { kat: 720, ruch: false, kwadrat: true, poziomy: false }
  - title: Średnia leży w połowie
    text: 'Wykres $u^2$ faluje symetrycznie między $0$ a $U_{\max}^2$: garby nad żółtą linią dokładnie wypełniają doliny pod nią. Średnia wynosi więc $\frac{1}{2} U_{\max}^2$. Napięcie stałe o tej samej mocy grzania musi spełniać $U_{\text{sk}}^2 = \frac{1}{2} U_{\max}^2$.'
    focus: poziom-sk
    state: { kat: 720, ruch: false, kwadrat: true, poziomy: true }
  - title: Z powrotem do woltów
    text: 'Po spierwiastkowaniu: $U_{\text{sk}} = \frac{U_{\max}}{\sqrt{2}} \approx \frac{325\text{ V}}{1{,}414} \approx 230\text{ V}$. To właśnie żółta linia na wykresie napięcia i liczba z tabliczki czajnika.'
    state: { kat: 720, ruch: false, kwadrat: false, poziomy: true }
parts:
  - id: wykres
    name: Wykres
    text: 'Napięcie chwilowe $u(t)$ albo – po przełączeniu – jego kwadrat, od którego zależy moc grzania.'
  - id: poziom-sk
    name: Napięcie skuteczne
    text: 'Poziom $U_{\text{sk}} = \frac{U_{\max}}{\sqrt{2}}$: takie napięcie stałe grzałoby ten sam opornik z tą samą średnią mocą.'
```

Na początek uważaj na pierwszą pułapkę: gdyby policzyć **zwykłą średnią arytmetyczną** napięcia w pełnym okresie, wyszłoby dokładnie **$0\text{ V}$**, bo tyle samo czasu fala spędza na plusie, co na minusie! Gdyby patrzeć na zwykłą średnią, czajnik nigdy nie zagotowałby wody.

Dlaczego jednak czajnik grzeje wyśmienicie? Zastanów się, jak prąd ogrzewa grzałkę: elektrony drgające w metalowym drucie zderzają się z atomami sieci krystalicznej i przekazują im energię cieplną. Atomom drutu jest zupełnie obojętne, czy elektrony uderzają w nie od lewej, czy od prawej strony! Matematycznie widać to we wzorze na chwilową moc wydzielaną na oporniku $R$:

$$
P(t) = \frac{u(t)^2}{R}
$$

Kwadrat każdej liczby (zarówno $+325\text{ V}$, jak i $-325\text{ V}$) jest **dodatni**! Wykres $u(t)^2$ leży całkowicie nad osią czasu i symetrycznie faluje między $0$ a $U_{\max}^2$ (dokładnie jak podniesiona fala o podwójnej częstotliwości). Skoro faluje symetrycznie między $0$ a $U_{\max}^2$, to jego **średnia wartość** leży dokładnie w połowie maksymalnej wysokości:

$$
P_{\text{śr}} = \frac{1}{2} \cdot \frac{U_{\max}^2}{R}
$$

I teraz zadajemy genialnie praktyczne pytanie „na chłopski rozum”: **jakie STAŁE napięcie $U_{\text{sk}}$ musiałoby zasilać ten sam czajnik, żeby zagotował wodę w tym samym czasie (czyli wydzielał taką samą moc średnią)?**

Porównajmy moc prądu stałego o napięciu $U_{\text{sk}}$ ze średnią mocą prądu przemiennego i obliczmy od razu szczytową amplitudę w domowym gniazdku:

```derivation
title: 'Wyprowadzenie: napięcie skuteczne i amplituda w gniazdku'
intro: 'Szukamy stałego napięcia $U_{\text{sk}}$, które grzałoby ten sam opornik $R$ z taką samą mocą jak prąd przemienny o amplitudzie $U_{\max}$. Potem liczymy amplitudę w gniazdku o napięciu skutecznym $U_{\text{sk}} = 230\text{ V}$.'
idea: 'Grzałka nie rozróżnia kierunku prądu – liczy się moc, a moc zależy od kwadratu napięcia: $P = \frac{U^2}{R}$. Średnia moc prądu przemiennego to połowa mocy szczytowej, $\frac{U_{\max}^2}{2R}$. Napięcie skuteczne to takie stałe napięcie, które daje tę samą moc.'
parts:
  - label: 'a) Wzór na napięcie skuteczne'
    task: 'U_{\text{sk}} = \frac{U_{\max}}{\sqrt{2}}'
    steps:
      - eq: '\frac{U_{\text{sk}}^2}{R} = \frac{U_{\max}^2}{2R}'
        op: 'Mnożymy obie strony przez $R$'
        why: 'Po lewej jest moc prądu stałego o napięciu $U_{\text{sk}}$, po prawej – średnia moc prądu przemiennego: ten sam opornik ma grzać tak samo. Opór $R$ stoi w mianowniku po obu stronach, więc po pomnożeniu znika – związek nie zależy od tego, jaki opornik podłączymy.'
      - eq: 'U_{\text{sk}}^2 = \frac{U_{\max}^2}{2}'
        op: 'Pierwiastkujemy obie strony'
        why: 'Oba napięcia są dodatnie, więc bierzemy dodatnie pierwiastki. Pierwiastek z ilorazu to iloraz pierwiastków: w liczniku $\sqrt{U_{\max}^2} = U_{\max}$, w mianowniku $\sqrt{2}$.'
    final: 'U_{\text{sk}} = \frac{U_{\max}}{\sqrt{2}}'
  - label: 'b) Amplituda napięcia w gniazdku'
    task: 'U_{\max} = U_{\text{sk}} \cdot \sqrt{2}'
    idea: 'W opisie sieci podaje się napięcie skuteczne $230\text{ V}$. Żeby poznać wysokość szczytu sinusoidy, odwracamy wzór z a) – mnożymy obie strony przez $\sqrt{2}$.'
    steps:
      - eq: 'U_{\max} \approx 230\text{ V} \cdot 1{,}414'
        op: 'Mnożymy, $\sqrt{2} \approx 1{,}414$'
        why: 'Szczyt musi być wyższy od napięcia skutecznego: przez większą część okresu napięcie jest niższe od szczytowego, więc żeby grzać tak samo jak stałe $230\text{ V}$, w szczycie musi sięgać wyżej.'
    final: 'U_{\max} \approx 325\text{ V}'
result: 'Dla prądu sinusoidalnego $U_{\text{sk}} = \frac{U_{\max}}{\sqrt{2}}$ – i tak samo $I_{\text{sk}} = \frac{I_{\max}}{\sqrt{2}}$. W gniazdku $230\text{ V}$ napięcie w szczycie fali sięga ok. $325\text{ V}$.'
```

```callout
kind: definicja
title: Napięcie skuteczne i natężenie skuteczne (RMS)
text: |
  **Napięcie skuteczne** $U_{\text{sk}}$ (ang. *RMS voltage* – *Root Mean Square*) prądu przemiennego to taka wartość napięcia **stałego**, przy której na tym samym oporniku w takim samym czasie wydzieliłaby się dokładnie taka sama ilość ciepła (taka sama średnia moc).

  Dla przebiegu sinusoidalnego: $U_{\text{sk}} = \frac{U_{\max}}{\sqrt{2}}$ oraz $I_{\text{sk}} = \frac{I_{\max}}{\sqrt{2}}$, a średnia moc opornika (np. czajnika, żelazka, grzałki) wynosi po prostu $P = U_{\text{sk}} \cdot I_{\text{sk}}$.
```

Zwróć uwagę na cudowną przejrzystość angielskiego skrótu **RMS (*Root Mean Square*)**, który często widzisz na głośnikach, wzmacniaczach i miernikach! Czytany od końca opisuje dokładnie te trzy kroki matematyczne, które właśnie zrobiliśmy:
1. *Square* – podnieś napięcie do kwadratu ($u^2$),
2. *Mean* – policz wartość średnią w czasie ($\frac{1}{2} U_{\max}^2$),
3. *Root* – wyciągnij pierwiastek kwadratowy ($\frac{U_{\max}}{\sqrt{2}}$)!

```callout
kind: uwaga
title: 230 V na naklejce, 325 V w szczycie – dlaczego to ważne dla bezpieczeństwa?
text: 'Izolacja przewodów w ścianach oraz elementy elektroniczne w zasilaczach muszą być zaprojektowane tak, by bez przebicia wytrzymać **szczytową** wartość napięcia, czyli co najmniej $325\text{ V}$ (a w praktyce z dużym zapasem bezpieczeństwa). Z tego samego powodu prąd przemienny o napięciu skutecznym $230\text{ V}$ jest dla człowieka bardzo niebezpieczny – co więcej, częstotliwość $50\text{ Hz}$ potrafi łatwo zakłócić naturalny rytm pracy serca.'
```

## Przykład rozwiązany krok po kroku

```derivation
title: 'Przykład: Czajnik elektryczny w gniazdku'
intro: 'Czajnik jest podłączony do domowego gniazdka. Dane: $U_{\text{sk}} = 230\text{ V}$, $f = 50\text{ Hz}$, moc średnia $P = 2300\text{ W}$, czas gotowania $t = 2\text{ min}$. Szukane: a) natężenie skuteczne $I_{\text{sk}}$, b) amplituda natężenia $I_{\max}$, c) opór grzałki $R$, d) ile razy prąd zmienia kierunek podczas gotowania.'
idea: 'Wartości skuteczne wprowadzono po to, żeby dla prądu przemiennego działały zwykłe wzory z prądu stałego: $P = U \cdot I$ i prawo Ohma $R = \frac{U}{I}$. Amplitudę dostajemy, mnożąc wartość skuteczną przez $\sqrt{2}$.'
parts:
  - label: 'a) Natężenie skuteczne'
    task: 'I_{\text{sk}} = \frac{P}{U_{\text{sk}}}'
    steps:
      - eq: 'I_{\text{sk}} = \frac{2300\text{ W}}{230\text{ V}}'
        op: 'Dzielimy: $2300 : 230 = 10$; wat przez wolt to amper'
        why: 'Wzór wynika z $P = U_{\text{sk}} \cdot I_{\text{sk}}$ po podzieleniu obu stron przez $U_{\text{sk}}$. Moc to energia na sekundę: napięcie mówi, ile energii niesie każdy kulomb, a natężenie – ile kulombów przepływa w sekundzie.'
    final: 'I_{\text{sk}} = 10\text{ A}'
  - label: 'b) Amplituda natężenia'
    task: 'I_{\max} = I_{\text{sk}} \cdot \sqrt{2}'
    steps:
      - eq: 'I_{\max} = 10\text{ A} \cdot \sqrt{2} \approx 10\text{ A} \cdot 1{,}414'
        op: 'Mnożymy'
        why: 'Prąd w grzałce zmienia się w takt napięcia, więc wartość szczytową i skuteczną łączy ten sam związek co dla napięcia: $I_{\text{sk}} = \frac{I_{\max}}{\sqrt{2}}$.'
    final: 'I_{\max} \approx 14{,}1\text{ A}'
  - label: 'c) Opór grzałki'
    task: 'R = \frac{U_{\text{sk}}}{I_{\text{sk}}}'
    steps:
      - eq: 'R = \frac{230\text{ V}}{10\text{ A}}'
        op: 'Dzielimy: wolt przez amper to om'
        why: 'Grzałka to zwykły opornik: w każdej chwili prąd jest proporcjonalny do napięcia, więc prawo Ohma działa także dla wartości skutecznych.'
    final: 'R = 23\,\Omega'
  - label: 'd) Liczba zmian kierunku prądu'
    task: 'N_{\text{zmian}} = t \cdot 2f'
    steps:
      - eq: '2f = 2 \cdot 50\text{ s}^{-1} = 100\text{ s}^{-1}'
        op: 'Mnożymy przez czas gotowania w sekundach: $2\text{ min} = 120\text{ s}$'
        why: 'W każdym cyklu – jednym obrocie ramki prądnicy – prąd płynie raz w jedną, raz w drugą stronę, czyli zmienia kierunek dwa razy. Przy $50$ cyklach na sekundę to $100$ zmian na sekundę.'
      - eq: 'N_{\text{zmian}} = 120\text{ s} \cdot 100\text{ s}^{-1}'
    final: 'N_{\text{zmian}} = 12\,000'
result: 'Podczas dwuminutowego gotowania prąd zmienia kierunek aż $12\,000$ razy – a woda grzeje się równo, bo grzałce kierunek prądu jest obojętny.'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Amerykańskie gniazdko elektryczne'
prompt: 'W Stanach Zjednoczonych gniazdka sieciowe mają napięcie skuteczne $U_{\text{sk}} = 120\text{ V}$ i częstotliwość $f = 60\text{ Hz}$. Oblicz okres $T$ (w milisekundach) oraz maksymalną wartość (amplitudę) napięcia $U_{\max}$ w amerykańskiej sieci.'
hint: 'Skorzystaj ze wzorów $T = \frac{1}{f}$ oraz $U_{\max} = U_{\text{sk}} \cdot \sqrt{2}$ (przyjmij $\sqrt{2} \approx 1{,}414$). Pamiętaj, że $1\text{ s} = 1000\text{ ms}$.'
intro: 'Dane: $U_{\text{sk}} = 120\text{ V}$, $f = 60\text{ Hz}$. Szukane: okres $T$ w milisekundach i amplituda napięcia $U_{\max}$.'
parts:
  - label: 'a) Okres'
    task: 'T = \frac{1}{f}'
    idea: '$60\text{ Hz}$ to $60$ pełnych cykli w każdej sekundzie, więc jeden cykl trwa sześćdziesiątą część sekundy.'
    steps:
      - eq: 'T = \frac{1}{60\text{ Hz}} \approx 0{,}0167\text{ s}'
        op: 'Zamieniamy na milisekundy: mnożymy przez $1000$'
        why: '$1\text{ s} = 1000\text{ ms}$, więc przecinek przesuwamy o trzy miejsca w prawo.'
    final: 'T \approx 16{,}7\text{ ms}'
  - label: 'b) Amplituda napięcia'
    task: 'U_{\max} = U_{\text{sk}} \cdot \sqrt{2}'
    idea: 'Napięcie skuteczne to stałe napięcie, które grzeje tak samo jak prąd przemienny. Szczyt sinusoidy jest od niego $\sqrt{2}$ razy wyższy – przez większą część okresu napięcie jest niższe od szczytowego, więc w szczycie musi sięgać wyżej.'
    steps:
      - eq: 'U_{\max} \approx 120\text{ V} \cdot 1{,}414'
        op: 'Mnożymy: $120 \cdot 1{,}414 = 169{,}68 \approx 169{,}7$'
    final: 'U_{\max} \approx 170\text{ V}'
result: 'W sieci amerykańskiej jeden cykl trwa ok. $16{,}7\text{ ms}$, a napięcie w szczycie sięga ok. $170\text{ V}$ (dokładniej $169{,}7\text{ V}$). Przy $60$ cyklach na sekundę prąd zmienia tam kierunek $120$ razy w każdej sekundzie.'
```

```reveal
title: 'Zadanie 2: Szybsza jazda z rowerową prądnicą (dynamem)'
prompt: 'Klasyczne dynamo rowerowe to miniaturowa prądnica prądu przemiennego napędzana obrotem koła. Wyobraź sobie, że przyspieszasz na rowerze dokładnie dwukrotnie (z $10\text{ km/h}$ do $20\text{ km/h}$). Co dzieje się z: a) częstotliwością $f$ wytwarzanego prądu, b) amplitudą napięcia $U_{\max}$?'
hint: 'Pomyśl nie tylko o liczbie obrotów na sekundę, ale także o prawie Faradaya $\lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}$ – w jakim czasie zmienia się teraz strumień?'
intro: 'Dane: prędkość jazdy rośnie dwukrotnie, więc wirnik dynama obraca się dwa razy szybciej. Szukane: jak zmieni się a) częstotliwość $f$, b) amplituda napięcia $U_{\max}$.'
idea: 'Dynamo to prądnica: jeden obrót wirnika to jeden pełny cykl prądu. Dwa razy szybsza jazda to dwa razy więcej obrotów na sekundę – a więc każdy obrót trwa dwa razy krócej.'
parts:
  - label: 'a) Częstotliwość'
    task: 'f'' = \frac{1}{T''}, \qquad T'' = \frac{T}{2}'
    steps:
      - eq: 'f'' = \frac{1}{\frac{T}{2}}'
        op: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność'
      - eq: 'f'' = \frac{2}{T} = 2 \cdot \frac{1}{T}'
        op: '$\frac{1}{T}$ to dawna częstotliwość $f$'
    final: 'f'' = 2f'
  - label: 'b) Amplituda napięcia'
    task: '\lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}'
    idea: 'Prawo Faradaya: napięcie zależy od tego, jak szybko zmienia się strumień. W każdym obrocie strumień zmienia się o tyle samo, $\Delta \Phi$, ale teraz w dwa razy krótszym czasie: $\Delta t'' = \frac{\Delta t}{2}$.'
    steps:
      - eq: '\lvert U''_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\frac{\Delta t}{2}}'
        op: 'Dzielenie przez $\frac{\Delta t}{2}$ to mnożenie przez $\frac{2}{\Delta t}$'
        why: 'Ta sama zmiana strumienia w połowie czasu to dwa razy szybsza zmiana – tak jak ta sama droga przebyta w połowie czasu oznacza dwa razy większą prędkość.'
      - eq: '\lvert U''_{\text{ind}} \rvert = 2 \cdot N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t} = 2 \cdot \lvert U_{\text{ind}} \rvert'
        op: 'Napięcie w każdej chwili obrotu jest dwa razy większe – także w szczycie'
    final: 'U''_{\max} = 2 U_{\max}'
result: 'Zarówno **częstotliwość $f$**, jak i **amplituda napięcia $U_{\max}$ rosną dwukrotnie** – dlatego w dawnych rowerach bez elektronicznego stabilizatora lampka świeciła znacznie jaśniej przy szybkim zjeździe z górki.'
```

## Poćwicz pojęcia i symbole

```match
title: Połącz pojęcie lub symbol z jego poprawnym opisem
pairs:
  - { left: 'AC (*Alternating Current*)', right: 'Prąd przemienny – okresowo zmienia swoją wartość i kierunek (np. sieć $230\text{ V}$, $50\text{ Hz}$)' }
  - { left: 'DC (*Direct Current*)', right: 'Prąd stały – płynie zawsze w jednym kierunku (np. bateria, akumulator, panel fotowoltaiczny)' }
  - { left: '$U_{\text{sk}}$ (*RMS voltage*)', right: 'Wartość napięcia stałego, które grzałoby ten sam opornik z taką samą średnią mocą ($\frac{U_{\max}}{\sqrt{2}}$)' }
  - { left: '$U_{\max}$ (*peak voltage*)', right: 'Amplituda napięcia przemiennego – w polskim gniazdku sięga około $325\text{ V}$' }
  - { left: 'Prostownik (*rectifier*)', right: 'Układ w ładowarce zamieniający prąd przemienny AC na prąd stały DC' }
  - { left: 'Falownik / inwerter (*inverter*)', right: 'Urządzenie przy panelach słonecznych zamieniające prąd stały DC na sieciowy AC ($50\text{ Hz}$)' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'W którym położeniu obracającej się w jednorodnym polu magnetycznym ramki prądnicy indukowane napięcie osiąga wartość maksymalną ($+U_{\max}$ lub $-U_{\max}$)?'
    explanation: 'Napięcie zależy od szybkości zmiany strumienia, a nie od jego wartości! Gdy ramka jest ustawiona równolegle do linii pola, jej boki tną linie pola pod kątem prostym – strumień wynosi chwilowo $0$, ale zmienia się najszybciej.'
    options:
      - text: 'Gdy płaszczyzna ramki jest równoległa do linii pola magnetycznego – wtedy strumień chwilowo wynosi zero, ale zmienia się najszybciej.'
        correct: true
      - text: 'Gdy płaszczyzna ramki jest prostopadła do linii pola – wtedy przez ramkę przechodzi największy strumień.'
        feedback: 'Gdy strumień osiąga maksimum, jego chwilowa szybkość zmiany wynosi zero (jak piłka w najwyższym punkcie lotu), więc indukowane napięcie w tej chwili wynosi dokładnie $0\text{ V}$!'
      - text: 'Napięcie jest identyczne w każdym położeniu ramki podczas równomiernego obrotu.'
        feedback: 'Kąt między ramką a liniami pola ciągle się zmienia, dlatego szybkość zmiany strumienia (a więc napięcie) płynnie rośnie i maleje według sinusoidy.'
  - question: 'Częstotliwość prądu w polskich gniazdkach wynosi $f = 50\text{ Hz}$. Ile razy w ciągu jednej sekundy prąd zmienia kierunek przepływu?'
    explanation: 'W każdym z $50$ pełnych cykli na sekundę prąd przez pół okresu płynie w jedną stronę, a przez drugie pół w przeciwną – zmienia więc kierunek $2$ razy w cyklu, czyli $2 \cdot 50 = 100$ razy w ciągu sekundy.'
    options:
      - text: '100 razy'
        correct: true
      - text: '50 razy'
        feedback: '$50$ to liczba pełnych cykli na sekundę. W każdym pełnym cyklu prąd dwukrotnie przechodzi przez zero i dwukrotnie odwraca kierunek!'
      - text: '25 razy'
        feedback: 'Okres trwa $0{,}02\text{ s}$, a zmiana kierunku zachodzi co pół okresu ($0{,}01\text{ s}$), czyli $\frac{1\text{ s}}{0{,}01\text{ s}} = 100$ razy na sekundę.'
  - question: 'Na mierniku podłączonym do źródła sinusoidalnego prądu przemiennego odczytujesz napięcie skuteczne $U_{\text{sk}} = 100\text{ V}$. Co oznacza ta liczba?'
    explanation: 'Wartość skuteczna $U_{\text{sk}}$ równa się stałemu napięciu o tym samym efekcie cieplnym (tej samej średniej mocy na oporniku), a amplituda jest większa $\sqrt{2}$ razy ($100\text{ V} \cdot 1{,}414 \approx 141\text{ V}$).'
    options:
      - text: 'Takie samo grzanie opornika dałoby stałe napięcie $100\text{ V}$, natomiast chwilowe szczyty fali osiągają około $141\text{ V}$.'
        correct: true
      - text: 'Napięcie nigdy nie przekracza $100\text{ V}$, a przez większość czasu jest mniejsze.'
        feedback: 'Mylisz wartość skuteczną z amplitudą $U_{\max}$. Szczyt sinusoidy jest zawsze $\sqrt{2} \approx 1{,}414$ razy wyższy od wartości skutecznej!'
      - text: 'Jest to średnia arytmetyczna napięcia w ciągu jednego pełnego okresu.'
        feedback: 'Średnia arytmetyczna sinusoidalnego napięcia w pełnym okresie wynosi zawsze $0\text{ V}$, bo połówki dodatnia i ujemna dokładnie się znoszą.'
  - question: 'Dlaczego ludzkie oko nie zauważa migotania klasycznej żarówki wolframowej zasilanej prądem $50\text{ Hz}$?'
    explanation: 'Moc grzania pulsuje z częstotliwością $100\text{ Hz}$ (co $10\text{ ms}$). W tak krótkim czasie rozżarzone włókno nie zdąży ostygnąć, a nasz układ wzrokowy zlewa błyski szybsze niż ok. $50$–$60\text{ Hz}$ w ciągły obraz.'
    options:
      - text: 'Z powodu bezwładności cieplnej rozgrzanego żarnika oraz bezwładności ludzkiego wzroku przy $100$ pulsach mocy na sekundę.'
        correct: true
      - text: 'Ponieważ w każdej żarówce wbudowany jest prostownik zamieniający prąd AC na idealnie stały DC.'
        feedback: 'Klasyczna żarówka wolframowa to po prostu cienki drucik oporowy w szklanej bańce – nie zawiera żadnej elektroniki ani prostownika.'
      - text: 'Ponieważ przy prądzie przemiennym elektrony nigdy nie zatrzymują się w drucie.'
        feedback: 'Podczas zmiany kierunku prądu (100 razy na sekundę) natężenie chwilowo spada dokładnie do zera – światło nie gaśnie dzięki temperaturze włókna i właściwościom oka.'
```

## Podsumowanie

- **Prądnica (generator AC / alternator)** zamienia ruch obrotowy turbiny lub koła w prąd elektryczny: obracająca się w polu magnetycznym ramka cyklicznie zmienia kąt względem linii pola, co naturalnie wytwarza **sinusoidalne napięcie przemienne**.
- **Prąd przemienny (AC)** zmienia okresowo wartość i kierunek (sieć energetyczna), natomiast **prąd stały (DC)** płynie zawsze w tę samą stronę (baterie, akumulatory, panele PV, wnętrze elektroniki).
- Częstotliwość $f = 50\text{ Hz}$ oznacza okres $T = 0{,}02\text{ s}$ ($20\text{ ms}$) oraz **$100$ zmian kierunku prądu na sekundę**; oko nie widzi migotania żarówki dzięki bezwładności cieplnej włókna i bezwładności wzroku.
- **Napięcie skuteczne** $U_{\text{sk}} = \frac{U_{\max}}{\sqrt{2}}$ (ang. *RMS*) to takie napięcie stałe, które wydzielałoby na oporniku tę samą średnią moc co dany prąd przemienny.
- W domowym gniazdku $U_{\text{sk}} = 230\text{ V}$, ale szczytowa **amplituda napięcia** wynosi $U_{\max} = U_{\text{sk}} \cdot \sqrt{2}$, czyli aż ok. $325\text{ V}$.
