---
title: "Entalpia i efekty energetyczne reakcji chemicznych"
requirements: ["IV.3", "IV.5"]
minutes: 45
status: recenzja
goals:
  - 'rozróżnisz przemiany egzoenergetyczne i endoenergetyczne na podstawie obserwacji temperatury otoczenia,'
  - 'zastosujesz pojęcie entalpii (H) oraz zmiany entalpii (ΔH) do opisu efektu energetycznego reakcji,'
  - 'zinterpretujesz zapisy ΔH < 0 oraz ΔH > 0 na równaniach i schematach energetycznych,'
  - 'zaznaczysz energię aktywacji oraz ΔH na wykresach reakcji egzo- i endoenergetycznej.'
keywords: [entalpia, zmiana entalpii, reakcja egzoenergetyczna, reakcja endoenergetyczna, energia aktywacji, efekt energetyczny]
---

## Ogrzewacz do rąk i zimny okład ze sportowej apteczki

Podczas zimowego wyjścia w góry otwierasz jednorazowy ogrzewacz do rąk, który w kilka minut nagrzewa się dzięki utlenianiu żelaza. Z kolei po skręceniu kostki ściskasz apteczny kompres chłodzący, a saszetka natychmiast staje się lodowata bez żadnego zasilania prądem. Takie same przepływy ciepła towarzyszą spalaniu gazu w kuchence, twardnieniu opatrunku gipsowego oraz przemianom pokarmu w komórkach.

Zrozumienie bilansu energii pozwala przewidzieć, czy dana przemiana ogrzeje otoczenie, czy je ochłodzi, oraz obliczyć dokładnie ilość wydzielonego ciepła. Ta wiedza chroni przemysł przed przegrzaniem reaktorów, pomaga porównywać wydajność paliw i łączy energetykę z obliczeniami molowymi. Wykorzystasz ją w kolejnych tematach przy twardnieniu zapraw budowlanych, syntezie przemysłowej oraz biologicznych przemianach materii.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja rozwija wykresy energetyczne i obliczenia molowe. Otwórz wybraną kartę, jeśli chcesz przypomnieć sobie wcześniejsze zagadnienia.'
tabs:
  - label: 'Energia aktywacji na wykresie'
    text: 'Energia aktywacji $E_a$ to wysokość bariery od poziomu substratów do szczytu krzywej (kompleksu aktywnego). Wyznacza ona, jak trudno rozpocząć reakcję.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/szybkosc-reakcji-energia-aktywacji-i-katalizator
    linkLabel: 'Wróć do lekcji o energii aktywacji'
  - label: 'Mol i masa molowa'
    text: 'Masę próbki przeliczamy na liczbę moli ze wzoru $n = \frac{m}{M}$, co pozwala obliczyć ilość ciepła dla dowolnej masy reagenta.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/mol-stala-avogadra-i-wzory-empiryczne
    linkLabel: 'Wróć do lekcji o molu'
  - label: 'Przemiany energii w reakcjach'
    text: 'Podczas reakcji chemicznych stare wiązania ulegają rozerwaniu (co wymaga pobrania energii), a nowe wiązania tworzą się (co uwalnia energię).'
    link: /lekcja/pp2026-sp-8-chemia/przemiany-energii-i-elektroliza
    linkLabel: 'Wróć do lekcji z klasy VIII'
```

## Układ reagujący i jego otoczenie

W każdej reakcji chemicznej rozróżniamy dwie części przestrzeni. **Układ** to same reagujące substancje (substraty zamieniające się w produkty). **Otoczenie** to wszystko pozostałe: woda pełniąca rolę rozpuszczalnika, szkło zlewki, termometr i powietrze w pracowni.

Zauważ ważną konsekwencję tego podziału. Kiedy termometr zanurzony w roztworze pokazuje **wzrost temperatury**, oznacza to, że układ reagujący **oddał energię** do otoczenia (czyli ogrzał wodę i termometr). Gdy temperatura na termometrze **spada**, układ **pobrał energię** z otoczenia.

```scene
model: chemia/egzo-i-endo
title: 'Pomiar temperatury w reakcjach egzo- i endoenergetycznych'
caption: 'Wybierz układ, włącz wykres poziomów energii i uruchom doświadczenie przyciskiem pod zlewką.'
height: 490
start: steps
params: { reakcja: wapno, wykres: true, gotowe: false }
controls:
  - id: reakcja
    label: Przemiana
    type: choice
    options:
      - { value: wapno, label: 'Tlenek wapnia + woda (gaszenie wapna)' }
      - { value: magnez, label: 'Magnez + kwas solny' }
      - { value: saletra, label: 'Azotan(V) amonu + woda' }
      - { value: soda, label: 'Soda + kwas cytrynowy' }
  - id: wykres
    label: 'Pokaż poziomy energii'
    type: toggle
    value: true
steps:
  - title: 'Gaszenie wapna – energia płynie do otoczenia'
    text: 'Po wsypaniu tlenku wapnia ($\text{CaO}$) do wody temperatura rośnie z $20^\circ\text{C}$ do około $45^\circ\text{C}$. Produkty mają niższą energię niż substraty – to przemiana **egzoenergetyczna**.'
    focus: strzalki
    state: { reakcja: wapno, wykres: true, gotowe: true }
  - title: 'Magnez i kwas solny'
    text: 'Roztwarzanie magnezu w kwasie solnym także podnosi temperaturę roztworu o około $15^\circ\text{C}$. Strzałki energii są skierowane ze zlewki na zewnątrz.'
    focus: odczyt
    state: { reakcja: magnez, wykres: true, gotowe: true }
  - title: 'Zimny kompres w zlewce'
    text: 'Rozpuszczanie azotanu(V) amonu ($\text{NH}_4\text{NO}_3$) w wodzie obniża temperaturę z $20^\circ\text{C}$ do około $13^\circ\text{C}$. Układ pobrał energię z wody – to przemiana **endoenergetyczna**.'
    focus: wykres
    state: { reakcja: saletra, wykres: true, gotowe: true }
  - title: 'Soda z kwasem cytrynowym'
    text: 'Reakcja sody oczyszczonej z kwasem cytrynowym również ochładza roztwór. Na wykresie poziom produktów leży wyraźnie wyżej niż poziom substratów.'
    focus: termometr
    state: { reakcja: soda, wykres: true, gotowe: true }
parts:
  - id: zlewka
    name: 'Zlewka z układem reagującym'
    text: 'Woda i ścianki zlewki należą do otoczenia, które przyjmuje lub oddaje ciepło.'
  - id: termometr
    name: 'Termometr'
    text: 'Rejestruje temperaturę otoczenia: jej wzrost oznacza proces egzoenergetyczny, a spadek – endoenergetyczny.'
  - id: strzalki
    name: 'Kierunek przepływu energii'
    text: 'Strzałki na zewnątrz wskazują oddawanie energii, a do wewnątrz – pobieranie energii z otoczenia.'
  - id: odczyt
    name: 'Odczyt zmiany temperatury'
    text: 'Pokazuje temperaturę początkową, końcową oraz różnicę $\Delta T$.'
  - id: wykres
    name: 'Porównanie poziomów energii'
    text: 'Pokazuje, czy produkty mają niższą, czy wyższą energię wewnętrzną niż substraty.'
```

## Entalpia ($H$) i jej zmiana ($\Delta H$)

W laboratorium niemal wszystkie doświadczenia wykonujemy w otwartych naczyniach, czyli pod stałym ciśnieniem atmosferycznym. Do opisu zasobu energii zmagazynowanej w substancjach w takich warunkach chemicy stosują wielkość zwaną **entalpią** (symbol $H$). Entalpia **nie jest** jednak temperaturą mierzoną termometrem ani energią aktywacji – opisuje całkowity zasób energii samego układu reagującego.

Nie mierzymy bezwzględnej wartości entalpii pojedynczej substancji, lecz wyznaczamy **zmianę entalpii reakcji ($\Delta H$)** podczas przejścia od substratów do produktów. Zmiana entalpii mówi, ile energii układ oddał lub pobrał w bilansie końcowym, a nie jak szybko zachodzi przemiana. Wyrażamy ją zwykle w kilodżulach ($\text{kJ}$) lub w kilodżulach na mol ($\text{kJ/mol}$).

```callout
kind: definicja
title: 'Zmiana entalpii reakcji (ΔH)'
text: '**Zmiana entalpii reakcji** ($\Delta H$) to różnica między entalpią produktów a entalpią substratów (mierzona pod stałym ciśnieniem): $\Delta H = H_{\text{produktów}} - H_{\text{substratów}}$.'
```

Znak liczby $\Delta H$ natychmiast informuje o kierunku przepływu energii między układem a otoczeniem:

1. **$\Delta H < 0$ (wartość ujemna)** – entalpia produktów jest mniejsza niż entalpia substratów ($H_{\text{prod}} < H_{\text{sub}}$). Układ stracił część swojej energii, oddając ją do otoczenia (najczęściej w postaci ciepła). Jest to **reakcja egzoenergetyczna** (egzotermiczna).
   Przykład: spalanie węgla
   $$
   \text{C(s)} + \text{O}_2\text{(g)} \to \text{CO}_2\text{(g)} \qquad \Delta H = -393{,}5\ \text{kJ}
   $$

2. **$\Delta H > 0$ (wartość dodatnia)** – entalpia produktów jest większa niż entalpia substratów ($H_{\text{prod}} > H_{\text{sub}}$). Układ zyskał energię, pobierając ją z otoczenia. Jest to **reakcja endoenergetyczna** (endotermiczna).
   Przykład: rozkład termiczny węglanu wapnia
   $$
   \text{CaCO}_3\text{(s)} \to \text{CaO(s)} + \text{CO}_2\text{(g)} \qquad \Delta H = +178\ \text{kJ}
   $$

```callout
kind: wskazowka
title: 'Jak nie pomylić znaku ΔH z temperaturą na termometrze?'
text: 'Znak $\Delta H$ opisuje zawsze **konto energetyczne układu reagującego**, a nie termometru. Gdy układ oddaje energię ($\Delta H < 0$, bilans układu maleje), tę energię przejmuje woda w zlewce, więc temperatura otoczenia **rośnie**.'
```

## Odczytywanie $E_a$ oraz $\Delta H$ na pełnym schemacie energetycznym

Na jednym schemacie energetycznym zaznaczamy jednocześnie dwie wielkości: **energię aktywacji ($E_a$)** oraz **zmianę entalpii ($\Delta H$)**. Wartość $E_a$ decyduje o tym, jak szybko reakcja przebiega, natomiast $\Delta H$ określa całkowity bilans energetyczny przemiany.

Zwróć uwagę na kierunek strzałki $\Delta H$: zawsze prowadzi ona **od poziomu substratów do poziomu produktów**. W reakcji egzoenergetycznej strzałka $\Delta H$ wskazuje w dół ($\Delta H < 0$), a w endoenergetycznej w górę ($\Delta H > 0$).

```scene
model: chemia/kinetyka-profil-energetyczny
title: 'Pełny schemat energetyczny: ΔH i Eₐ w reakcji egzo- oraz endoenergetycznej'
caption: 'Porównaj zwrot strzałki ΔH oraz wysokość bariery Eₐ dla obu typów reakcji.'
height: 500
start: steps
params: { reakcja: egzo, katalizator: false, strzalki: 3, wyroznij: dh }
controls:
  - id: reakcja
    label: 'Typ reakcji'
    type: choice
    options:
      - { value: egzo, label: 'Egzoenergetyczna (ΔH < 0)' }
      - { value: endo, label: 'Endoenergetyczna (ΔH > 0)' }
steps:
  - title: 'Schemat reakcji egzoenergetycznej (ΔH < 0)'
    text: 'Substraty leżą na poziomie $120\ \text{kJ/mol}$, a produkty niżej – na poziomie $40\ \text{kJ/mol}$. Strzałka $\Delta H$ wskazuje w dół: $\Delta H = 40 - 120 = -80\ \text{kJ/mol}$.'
    focus: dh
    state: { reakcja: egzo, katalizator: false, strzalki: 3, wyroznij: dh }
  - title: 'Schemat reakcji endoenergetycznej (ΔH > 0)'
    text: 'W syntezie $\text{N}_2 + \text{O}_2 \to 2\text{NO}$ produkty mają wyższą entalpię niż substraty. Strzałka $\Delta H$ skierowana jest w górę i wynosi $+180\ \text{kJ}$.'
    focus: dh
    state: { reakcja: endo, katalizator: false, strzalki: 3, wyroznij: dh }
  - title: 'Bariera Eₐ zawsze większa od zera'
    text: 'W reakcji endoenergetycznej energia aktywacji ($315\ \text{kJ}$) musi być zawsze większa niż $\Delta H$ ($+180\ \text{kJ}$), ponieważ kompleks aktywny leży wyżej niż produkty.'
    focus: ea
    state: { reakcja: endo, katalizator: false, strzalki: 3, wyroznij: ea }
parts:
  - id: substraty
    name: 'Entalpia substratów'
    text: 'Poziom startowy, od którego zaczynają się zarówno strzałka $E_a$, jak i strzałka $\Delta H$.'
  - id: produkty
    name: 'Entalpia produktów'
    text: 'Poziom końcowy; jego położenie względem substratów wyznacza znak $\Delta H$.'
  - id: ea
    name: 'Energia aktywacji Eₐ'
    text: 'Bariera energetyczna mierzona od substratów do kompleksu aktywnego.'
  - id: dh
    name: 'Zmiana entalpii ΔH'
    text: 'Strzałka od substratów do produktów: skierowana w dół oznacza $\Delta H < 0$, a w górę $\Delta H > 0$.'
  - id: odczyt
    name: 'Wartości liczbowe'
    text: 'Zestawienie $E_a$ oraz $\Delta H$ wyznaczonych bezpośrednio z wykresu.'
```

## Jak przeliczać efekt energetyczny z równania reakcji?

Wartość $\Delta H$ podana przy równaniu reakcji odpowiada dokładnie liczbom moli zapisanym za pomocą współczynników stechiometrycznych. Jeżeli przereaguje dwa razy więcej substratów, efekt energetyczny również będzie dwa razy większy.

```derivation
title: 'Przykład 1: Ile ciepła wydzieli się podczas spalania węgla?'
intro: 'Dane: równanie spalania węgla $\text{C(s)} + \text{O}_2\text{(g)} \to \text{CO}_2\text{(g)}$, $\Delta H = -393{,}5\ \text{kJ}$, masa węgla $m = 6{,}0\ \text{g}$, $M_{\text{C}} = 12\ \text{g/mol}$. Szukane: ilość ciepła wydzielona podczas całkowitego spalenia tej próbki.'
idea: 'Przeliczamy masę spalonego węgla na liczbę moli, a następnie układamy prostą proporcję z wartością $\Delta H$ dla jednego mola węgla.'
steps:
  - eq: 'n_{\text{C}} = \frac{m}{M_{\text{C}}} = \frac{6{,}0\ \text{g}}{12\ \text{g/mol}} = 0{,}50\ \text{mol}'
    op: 'Obliczamy liczbę moli spalonego węgla'
    why: 'Wartość $\Delta H = -393{,}5\ \text{kJ}$ odnosi się do jednego mola węgla z równania reakcji.'
  - eq: 'Q = 0{,}50\ \text{mol} \cdot 393{,}5\ \text{kJ/mol} = 196{,}75\ \text{kJ}'
    op: 'Mnożymy liczbę moli przez ilość energii uwalnianej przez jeden mol'
    why: 'Znak minus przy $\Delta H$ informuje, że energia została wydzielona do otoczenia; ilość wydzielonego ciepła podajemy jako liczbę dodatnią.'
  - eq: 'Q \approx 197\ \text{kJ}'
    op: 'Zaokrąglamy wynik'
    why: 'Połowa mola węgla uwalnia dokładnie połowę energii podanej w równaniu.'
final: 'Q \approx 197\ \text{kJ}'
result: 'Spalenie $6{,}0\ \text{g}$ węgla powoduje wydzielenie do otoczenia około **$197\ \text{kJ}$** energii na sposób ciepła.'
```

```reveal
title: 'Zadanie do przećwiczenia: Interpretacja znaku ΔH i wyznaczenie efektu energetycznego'
prompt: 'Dla reakcji syntezy wody $2\text{H}_2\text{(g)} + \text{O}_2\text{(g)} \to 2\text{H}_2\text{O(c)}$ zmiana entalpii wynosi $\Delta H = -572\ \text{kJ}$. Określ typ energetyczny tej reakcji oraz oblicz, ile ciepła wydzieli się podczas powstania $1\ \text{mol}$ ciekłej wody.'
hint: 'Sprawdź znak $\Delta H$ oraz zwróć uwagę na współczynnik stechiometryczny $2$ stojący przed wzorem $\text{H}_2\text{O}$ w równaniu.'
steps:
  - eq: '\Delta H = -572\ \text{kJ} < 0'
    op: 'Interpretujemy znak zmiany entalpii'
    why: 'Wartość ujemna oznacza, że entalpia produktów jest mniejsza niż substratów – reakcja jest egzoenergetyczna.'
  - eq: 'Q_{1\ \text{mol}} = \frac{572\ \text{kJ}}{2} = 286\ \text{kJ}'
    op: 'Dzielimy efekt energetyczny przez $2$'
    why: 'W zapisanym równaniu powstają $2\ \text{mol}$ wody, więc na powstanie $1\ \text{mol}$ przypada połowa wydzielonej energii.'
final: '\text{reakcja egzoenergetyczna},\quad Q = 286\ \text{kJ}'
result: 'Synteza wody jest reakcją **egzoenergetyczną**, a podczas powstania $1\ \text{mol}$ ciekłej wody wydziela się **$286\ \text{kJ}$** ciepła.'
```

```scene
model: chemia/skalowanie-entalpii
title: Czy dwa razy więcej paliwa daje dwa razy więcej ciepła?
experiment: Ustaw trzy mole wodoru. Odczytaj wartość dla układu i dla otoczenia. Dlaczego znaki są przeciwne?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Ilość H₂
    min: 1
    max: 6
    step: 1
    unit: mol
    value: 1
steps:
  - title: Jedna porcja
    text: Spalenie mola wodoru z wytworzeniem ciekłej wody w warunkach standardowych uwalnia około 286 kJ. Przy stałym ciśnieniu tyle ciepła przechodzi do otoczenia.
    state:
      wartosc: 1
  - title: Dwie porcje
    text: Dwa mole dają dwa razy większy efekt. Każda kreska odpowiada tej samej ilości ciepła.
    state:
      wartosc: 2
  - title: Cztery porcje
    text: Entalpia układu maleje. Energia przechodzi do otoczenia. Zakładamy pełne spalanie przy wystarczającej ilości tlenu.
    state:
      wartosc: 4
```

## Sprawdź się

```quiz
title: 'Entalpia i efekty energetyczne reakcji'
questions:
  - question: 'Dla pewnej reakcji chemicznej zapisano warunek $\Delta H > 0$. Co oznacza ten zapis?'
    options:
      - text: 'Reakcja jest egzoenergetyczna i ogrzewa otoczenie.'
        feedback: 'Dla reakcji egzoenergetycznych zachodzi $\Delta H < 0$.'
      - text: 'Produkty mają wyższą entalpię niż substraty, więc układ pobiera energię z otoczenia.'
        correct: true
      - text: 'Reakcja przebiega bardzo szybko i nie wymaga energii aktywacji.'
        feedback: 'Znak $\Delta H$ nie mówi o szybkości reakcji ani o braku bariery aktywacji.'
      - text: 'Substraty mają wyższą entalpię niż produkty.'
        feedback: 'Gdyby substraty miały wyższą entalpię, różnica $H_{\text{prod}} - H_{\text{sub}}$ byłaby ujemna.'
    explanation: 'Ponieważ $\Delta H = H_{\text{prod}} - H_{\text{sub}} > 0$, produkty mają wyższą entalpię niż substraty. Układ musi pobrać tę nadwyżkę energii z otoczenia (reakcja endoenergetyczna).'

  - question: 'Po wrzuceniu kawałka magnezu do zlewki z kwasem solnym termometr zanurzony w roztworze pokazał wzrost temperatury z $20^\circ\text{C}$ do $35^\circ\text{C}$. Który wniosek jest poprawny?'
    options:
      - text: 'Reakcja jest endoenergetyczna, a jej $\Delta H > 0$.'
        feedback: 'Wzrost temperatury roztworu świadczy o tym, że reakcja oddała ciepło do wody, a nie pobrała go z niej.'
      - text: 'Reakcja jest egzoenergetyczna, a jej $\Delta H < 0$.'
        correct: true
      - text: 'Reakcja nie ma żadnego efektu energetycznego, bo $\Delta H = 0$.'
        feedback: 'Wyraźna zmiana temperatury o $15^\circ\text{C}$ dowodzi wymiany ciepła.'
      - text: 'Entalpia produktów jest większa niż entalpia substratów.'
        feedback: 'Oddanie ciepła do otoczenia oznacza spadek entalpii układu reagującego.'
    explanation: 'Ogrzanie się roztworu dowodzi oddawania energii przez układ reagujący do otoczenia, co odpowiada reakcji egzoenergetycznej ($\Delta H < 0$).'

  - question: 'Na wykresie energetycznym poziom substratów wynosi $150\ \text{kJ/mol}$, szczyt krzywej leży na poziomie $260\ \text{kJ/mol}$, a poziom produktów wynosi $210\ \text{kJ/mol}$. Ile wynosi $\Delta H$ tej reakcji?'
    options:
      - text: '$-60\ \text{kJ/mol}$'
        feedback: 'Odjęto w odwrotnej kolejności: $\Delta H$ liczymy zawsze jako $H_{\text{produktów}} - H_{\text{substratów}}$.'
      - text: '$+60\ \text{kJ/mol}$'
        correct: true
      - text: '$+110\ \text{kJ/mol}$'
        feedback: 'Różnica $260 - 150 = 110\ \text{kJ/mol}$ to energia aktywacji $E_a$, a nie zmiana entalpii $\Delta H$.'
      - text: '$+50\ \text{kJ/mol}$'
        feedback: 'Różnica $260 - 210 = 50\ \text{kJ/mol}$ dotyczy reakcji odwrotnej.'
    explanation: 'Zmiana entalpii to różnica poziomów końcowego i początkowego: $\Delta H = 210 - 150 = +60\ \text{kJ/mol}$ (reakcja endoenergetyczna).'

  - question: 'Które z poniższych zdań opisuje prawdziwą zależność dla reakcji endoenergetycznej?'
    options:
      - text: 'Energia aktywacji $E_a$ może być równa zeru.'
        feedback: 'Każda reakcja endoenergetyczna musi pokonać co najmniej różnicę poziomów między substratami a produktami.'
      - text: 'Energia aktywacji $E_a$ jest zawsze większa od wartości $\Delta H$ (lub co najmniej jej równa).'
        correct: true
      - text: 'Poziom produktów leży niżej niż poziom substratów.'
        feedback: 'Niższe położenie produktów jest cechą reakcji egzoenergetycznej.'
      - text: 'Podczas tej reakcji temperatura otoczenia rośnie.'
        feedback: 'Reakcja endoenergetyczna pobiera ciepło, więc obniża temperaturę otoczenia.'
    explanation: 'Ponieważ kompleks aktywny leży ponad poziomem produktów, wysokość bariery od substratów do szczytu ($E_a$) przekracza różnicę entalpii między produktami a substratami ($\Delta H$).'
```

## Podsumowanie

- **Entalpia ($H$)** opisuje zasób energii układu pod stałym ciśnieniem, a **zmiana entalpii reakcji** wynosi $\Delta H = H_{\text{produktów}} - H_{\text{substratów}}$.
- Zapis **$\Delta H < 0$** oznacza **reakcję egzoenergetyczną**: układ oddaje energię do otoczenia, co zwykle powoduje wzrost temperatury roztworu lub naczynia.
- Zapis **$\Delta H > 0$** oznacza **reakcję endoenergetyczną**: układ pobiera energię z otoczenia, co powoduje spadek temperatury otoczenia.
- Na wykresie energetycznym strzałka **$E_a$** biegnie od substratów do kompleksu aktywnego, a strzałka **$\Delta H$** prowadzi od poziomu substratów do poziomu produktów.
