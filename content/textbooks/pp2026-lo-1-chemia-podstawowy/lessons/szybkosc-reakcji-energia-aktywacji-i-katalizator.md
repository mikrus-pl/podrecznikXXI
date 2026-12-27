---
title: "Szybkość reakcji, energia aktywacji i działanie katalizatora"
requirements: ["IV.1", "IV.3", "IV.4"]
minutes: 45
status: recenzja
goals:
  - 'zdefiniujesz szybkość reakcji chemicznej jako zmianę stężenia reagenta w czasie i wykonasz proste obliczenie średniej szybkości,'
  - 'wyjaśnisz pojęcie energii aktywacji i zaznaczysz ją na wykresie energetycznym reakcji,'
  - 'porównasz wartość energii aktywacji tej samej reakcji z udziałem katalizatora i bez katalizatora,'
  - 'wyjaśnisz, dlaczego katalizator przyspiesza reakcję, ale nie zmienia jej efektu energetycznego ani nie ulega zużyciu.'
keywords: [szybkość reakcji, stężenie, zderzenia efektywne, energia aktywacji, kompleks aktywny, katalizator]
---

## Dlaczego zapałka nie zapala się sama w pudełku?

Główka zapałki styka się nieustannie z tlenem w powietrzu, a mimo to pudełko zapałek leży bezpiecznie na stole całymi latami. W naszym ciele z kolei trawienie posiłku zachodzi w łagodnej temperaturze trzydziestu siedmiu stopni, choć w laboratorium wymagałoby silnego podgrzewania. Z podobnego powodu nowoczesne samochody oczyszczają spaliny w ułamku sekundy wewnątrz konwertera katalitycznego.

Te trzy zjawiska łączy tempo przemian chemicznych oraz próg energii, który drobiny muszą pokonać na starcie. Zrozumienie tej bariery pozwoli Ci świadomie przyspieszać pożądane reakcje i hamować procesy szkodliwe, takie jak psucie się żywności. Na kolejnej lekcji połączysz tę wiedzę z bilansem ciepła, a później zastosujesz ją w przemyśle chemicznym i biologii.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja rozwija czynniki szybkości reakcji oraz obliczenia molowe. Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Cztery czynniki szybkości reakcji'
    text: 'Na szybkość reakcji wpływają: temperatura, stężenie (lub ciśnienie gazów), stopień rozdrobnienia ciał stałych oraz obecność katalizatora.'
    link: /lekcja/pp2026-sp-8-chemia/cztery-czynniki-szybkosci-reakcji
    linkLabel: 'Wróć do lekcji o czynnikach szybkości'
  - label: 'Mol i liczenie drobin'
    text: 'Stężenie molowe określa liczbę moli substancji w jednym decymetrze sześciennym roztworu ($\text{mol/dm}^3$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/mol-stala-avogadra-i-wzory-empiryczne
    linkLabel: 'Wróć do lekcji o molu'
  - label: 'Rozkład wody utlenionej z MnO₂'
    text: 'Dodanie tlenku manganu(IV) gwałtownie przyspiesza rozkład nadtlenku wodoru do wody i tlenu, mimo że ten tlenek pozostaje na dnie naczynia.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-gazy-powietrza
    linkLabel: 'Wróć do doświadczenia z otrzymywaniem tlenu'
```

## Jak mierzymy szybkość reakcji chemicznej?

W fizyce szybkość samochodu opisujemy zmianą położenia w jednostce czasu. W chemii w trakcie reakcji stale ubywa substratów i przybywa produktów. Miarą tempa przemiany jest więc **szybkość reakcji** – zmiana stężenia wybranego reagenta przypadająca na jednostkę czasu. Szybkość reakcji **nie oznacza** całkowitego czasu trwania doświadczenia w sekundach ani prędkości lotu pojedynczej cząsteczki.

```callout
kind: definicja
title: 'Szybkość reakcji chemicznej'
text: '**Szybkość reakcji chemicznej** ($v$) definiujemy jako zmianę stężenia substratu lub produktu w jednostce czasu. Ponieważ stężenie substratu maleje ($\Delta c_{\text{sub}} < 0$), przed jego zmianą stawiamy znak minus, aby wartość szybkości była zawsze dodatnia.'
```

Średnią szybkość reakcji w przedziale czasu $\Delta t$ zapisujemy za pomocą wzorów:

$$
v = -\frac{\Delta c_{\text{substratu}}}{\Delta t} = \frac{\Delta c_{\text{produktu}}}{\Delta t}
$$

Najczęstszą jednostką szybkości reakcji w roztworach jest mol na decymetr sześcienny na sekundę ($\frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}$). W trakcie biegu reakcji stężenie substratów stopniowo maleje, dlatego drobiny zderzają się coraz rzadziej i szybkość reakcji spada aż do jej zakończenia.

```derivation
title: 'Przykład 1: Obliczanie średniej szybkości reakcji'
intro: 'Dane: w ciągu $\Delta t = 20\ \text{s}$ stężenie substratu w roztworze zmalało z $c_1 = 0{,}80\ \text{mol/dm}^3$ do $c_2 = 0{,}30\ \text{mol/dm}^3$. Szukane: średnia szybkość reakcji $v$ w tym przedziale czasu.'
idea: 'Obliczamy zmianę stężenia substratu jako różnicę wartości końcowej i początkowej, a następnie podstawiamy ją do definicji ze znakiem minus.'
steps:
  - eq: '\Delta c_{\text{substratu}} = c_2 - c_1 = 0{,}30\ \text{mol/dm}^3 - 0{,}80\ \text{mol/dm}^3 = -0{,}50\ \text{mol/dm}^3'
    op: 'Wyznaczamy zmianę stężenia substratu'
    why: 'Znak minus oznacza, że w trakcie reakcji ubyło $0{,}50\ \text{mol/dm}^3$ substratu.'
  - eq: 'v = -\frac{\Delta c_{\text{substratu}}}{\Delta t} = -\frac{-0{,}50\ \text{mol/dm}^3}{20\ \text{s}}'
    op: 'Podstawiamy dane do wzoru na szybkość reakcji'
    why: 'Dwa znaki minus znoszą się wzajemnie, dzięki czemu szybkość jest liczbą dodatnią.'
  - eq: 'v = 0{,}025\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
    op: 'Wykonujemy dzielenie'
    why: 'W każdej sekundzie tego przedziału stężenie substratu malało średnio o $0{,}025\ \text{mol/dm}^3$.'
final: 'v = 0{,}025\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
result: 'Średnia szybkość reakcji w badanych $20\ \text{s}$ wynosiła **$0{,}025\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}$**.'
```

```scene
model: chemia/nachylenie-szybkosci
title: Co oznacza coraz bardziej płaski wykres?
experiment: Porównaj pierwszą i ostatnią sekundę. O ile wzrosła ilość produktu w każdej z nich? Który z dwóch odcinków jest bardziej stromy?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Czas
    min: 1
    max: 6
    step: 1
    unit: s
    value: 1
steps:
  - state:
      wartosc: 1
    title: Odczytaj dwie wartości
    text: Śledzimy ilość produktu co sekundę. Po lewej stronie żółtego pasa odczytaj 0 mmol, po prawej 18 mmol. Różnica to przyrost w pierwszej sekundzie.
  - state:
      wartosc: 3
    title: Zacznij powyżej zera
    text: W trzeciej sekundzie ilość produktu rośnie od 31 do 40 mmol. Od końcowej wartości odejmij początkową. Otrzymujesz 9 mmol w sekundę.
  - state:
      wartosc: 6
    title: Prawie poziomo
    text: Od 49 do 50 mmol przybył tylko 1 mmol. Produktu jest najwięcej, a jego przyrost jest najmniejszy. O szybkości mówi nachylenie odcinka.
```

## Zderzenia efektywne i bariera energii aktywacji

Aby cząsteczki substratów mogły zamienić się w produkty, muszą się najpierw ze sobą zderzyć. Nie każde zderzenie kończy się jednak reakcją chemiczną. Większość zderzeń w temperaturze pokojowej to zwykłe, elastyczne odbicia.

Skuteczne (**efektywne**) okazują się wyłącznie te zderzenia, w których drobiny są odpowiednio ustawione względem siebie oraz posiadają dostatecznie dużą energię kinetyczną. Ta minimalna energia jest potrzebna do osłabienia starych wiązań i utworzenia przejściowego układu atomów zwanego **kompleksem aktywnym**.

```callout
kind: definicja
title: 'Energia aktywacji ($E_a$)'
text: '**Energia aktywacji ($E_a$)** to minimalna porcja energii, jaką muszą posiadać zderzające się drobiny substratów, aby pokonać barierę energetyczną i zapoczątkować przemianę w produkty.'
```

Pamiętaj, że energia aktywacji **nie jest** ciepłem wydzielanym ani pobieranym w całym bilansie reakcji. Nawet gwałtowne spalanie drewna, które oddaje ogromne ilości ciepła, wymaga wysokiej energii aktywacji na samym początku – właśnie dlatego zapałka potrzebuje potarcia o draskę.

Obejrzyj w poniższym modelu, jak zmienia się tempo zderzeń skutecznych oraz kształt wykresu w trakcie przebiegu reakcji, a także jaki wpływ na próg energii ma obecność katalizatora.

```scene
model: chemia/szybkosc-reakcji-zderzenia
title: 'Zderzenia drobin, próg energii i działanie katalizatora'
caption: 'Uruchom stoper przyciskiem Start. Zielone obwódki oznaczają drobiny mające wystarczającą energię, by pokonać próg reakcji.'
height: 500
start: steps
params: { doswiadczenie: katalizator, katalizator: brak, wszystkie: false }
controls:
  - id: doswiadczenie
    label: Doświadczenie
    type: choice
    options:
      - { value: pomiar, label: 'Przebieg w czasie (kreda + kwas)' }
      - { value: temperatura, label: 'Wpływ temperatury' }
      - { value: katalizator, label: 'Wpływ katalizatora (H₂O₂)' }
  - id: katalizator
    label: 'Wariant katalizatora'
    type: choice
    options:
      - { value: brak, label: 'Bez katalizatora' }
      - { value: mno2, label: 'Z tlenkiem manganu(IV) MnO₂' }
      - { value: ziemniak, label: 'Z katalazą (ziemniak)' }
steps:
  - title: 'Dlaczego reakcja zwalnia z czasem?'
    text: 'W doświadczeniu z kredą i kwasem na początku przybywa dużo gazu w ciągu każdych $10\ \text{s}$. Później stężenie kwasu maleje, zderzeń jest mniej i krzywa na wykresie się wypłaszcza.'
    focus: wykres
    state: { doswiadczenie: pomiar, przyrosty: true }
  - title: 'Wysoka bariera bez katalizatora'
    text: 'Rozkład nadtlenku wodoru ($\text{H}_2\text{O}_2$) bez katalizatora ma wysoką energię aktywacji. Niemal żadna drobina nie ma dość energii, więc pęcherzyków tlenu prawie nie widać.'
    focus: energia
    state: { doswiadczenie: katalizator, katalizator: brak }
  - title: 'Niski próg z tlenkiem manganu(IV)'
    text: 'Po dodaniu $\text{MnO}_2$ próg energii gwałtownie spada. Nagle znacznie większa część drobin ma zieloną obwódkę (dość energii), a tlen wydziela się błyskawicznie.'
    focus: katalizator
    state: { doswiadczenie: katalizator, katalizator: mno2 }
  - title: 'Porównaj wykresy wszystkich wariantów'
    text: 'Włączenie widoku porównawczego pokazuje różnicę czasu zebrania $50\ \text{cm}^3$ tlenu. Sam katalizator $\text{MnO}_2$ pozostaje po reakcji niezmieniony.'
    focus: wynik
    state: { doswiadczenie: katalizator, katalizator: mno2, wszystkie: true }
parts:
  - id: warunki
    name: 'Równanie i stałe warunki'
    text: 'Określa badaną reakcję oraz parametry utrzymywane na stałym poziomie podczas pomiaru.'
  - id: drobiny
    name: 'Drobiny substratu'
    text: 'Fioletowe cząsteczki poruszające się w roztworze i zderzające się z powierzchnią.'
  - id: energia
    name: 'Drobiny o wystarczającej energii'
    text: 'Obwódka wyróżnia drobiny, których energia przekracza energię aktywacji $E_a$.'
  - id: katalizator
    name: 'Powierzchnia katalizatora'
    text: 'Ziarna substancji obniżającej próg energii; nie ulegają one zużyciu w reakcji.'
  - id: zderzenia
    name: 'Zderzenia skuteczne i nieskuteczne'
    text: 'Jasny błysk oznacza reakcję i powstanie pęcherzyka gazu; szary pierścień to zwykłe odbicie.'
  - id: wykres
    name: 'Wykres postępu reakcji'
    text: 'Im bardziej stroma jest krzywa na wykresie, tym większa jest szybkość reakcji.'
  - id: wynik
    name: 'Odczyt pomiaru'
    text: 'Podsumowanie objętości zebranego gazu lub czasu trwania przemiany.'
```

## Energia aktywacji na wykresie – jak działa katalizator?

Przemiany chemiczne dzielimy pod względem energetycznym na **egzoenergetyczne** (produkty mają niższą energię niż substraty – energia jest oddawana do otoczenia) oraz **endoenergetyczne** (produkty mają wyższą energię niż substraty – układ pobiera energię z otoczenia).

W obu typach reakcji drobiny muszą najpierw wspiąć się na „przełęcz energetyczną”. Wysokość tej bariery mierzona zawsze **od poziomu substratów do szczytu krzywej (kompleksu aktywnego)** to właśnie energia aktywacji $E_a$.

Jak działa **katalizator**? **Katalizator** to substancja przyspieszająca reakcję chemiczną przez umożliwienie jej przebiegu **inną, wieloetapową drogą o znacznie niższej energii aktywacji** – niczym tunel wydrążony pod górską przełęczą. Katalizator **nie jest** jednak substratem zużywającym się w reakcji, nie podnosi temperatury roztworu i nie zwiększa końcowej ilości produktu.

```scene
model: chemia/kinetyka-profil-energetyczny
title: 'Wykres energetyczny: energia aktywacji bez katalizatora i z katalizatorem'
caption: 'Przełączaj typ reakcji oraz obecność katalizatora. Zwróć uwagę na strzałkę Eₐ oraz na niezmienne poziomy substratów i produktów.'
height: 500
start: steps
params: { reakcja: egzo, katalizator: false, strzalki: 3, wyroznij: ea }
controls:
  - id: reakcja
    label: 'Typ reakcji'
    type: choice
    options:
      - { value: egzo, label: 'Reakcja egzoenergetyczna' }
      - { value: endo, label: 'Reakcja endoenergetyczna' }
  - id: katalizator
    label: 'Dodaj katalizator'
    type: toggle
    value: false
steps:
  - title: 'Bariera energii aktywacji w reakcji egzoenergetycznej'
    text: 'Substraty leżą na poziomie $120\ \text{kJ/mol}$, a kompleks aktywny na poziomie $270\ \text{kJ/mol}$. Strzałka $E_a$ biegnie od substratów do szczytu i wynosi $150\ \text{kJ/mol}$.'
    focus: ea
    state: { reakcja: egzo, katalizator: false, strzalki: 1, wyroznij: ea }
  - title: 'Katalizator obniża barierę energetyczną'
    text: 'Fioletowa krzywa przedstawia nową, dwuetapową ścieżkę z katalizatorem. Najwyższy szczyt spada do $210\ \text{kJ/mol}$, więc energia aktywacji maleje ze $150$ do $90\ \text{kJ/mol}$.'
    focus: katalizator
    state: { reakcja: egzo, katalizator: true, strzalki: 1, wyroznij: ea }
  - title: 'Efekt energetyczny pozostaje bez zmian'
    text: 'Poziomy substratów ($120\ \text{kJ/mol}$) i produktów ($40\ \text{kJ/mol}$) w ogóle się nie przesunęły. Różnica energii $\Delta H = -80\ \text{kJ/mol}$ jest dokładnie taka sama z katalizatorem i bez niego.'
    focus: dh
    state: { reakcja: egzo, katalizator: true, strzalki: 3, wyroznij: dh }
  - title: 'Reakcja endoenergetyczna na wykresie'
    text: 'W reakcji endoenergetycznej produkty leżą wyżej niż substraty, dlatego bariera $E_a$ jest szczególnie wysoka ($315\ \text{kJ}$). Katalizator obniża ją o $45\ \text{kJ}$, ułatwiając przebieg przemiany.'
    focus: odczyt
    state: { reakcja: endo, katalizator: true, strzalki: 3, wyroznij: ea }
parts:
  - id: substraty
    name: 'Poziom energii substratów'
    text: 'Punkt wyjścia, od którego zawsze odmierzamy energię aktywacji $E_a$.'
  - id: produkty
    name: 'Poziom energii produktów'
    text: 'Końcowy poziom energii układu; obecność katalizatora nigdy go nie zmienia.'
  - id: kompleks
    name: 'Kompleks aktywny'
    text: 'Nietrwały stan przejściowy o maksymalnej energii w trakcie zrywania starych i tworzenia nowych wiązań.'
  - id: ea
    name: 'Energia aktywacji Eₐ'
    text: 'Różnica energii między kompleksem aktywnym a substratami; mniejsza wartość $E_a$ oznacza szybszą reakcję.'
  - id: dh
    name: 'Efekt energetyczny ΔH'
    text: 'Różnica energii między produktami a substratami; nie zależy od obecności katalizatora.'
  - id: katalizator
    name: 'Ścieżka katalityczna'
    text: 'Alternatywna droga reakcji z niższą barierą energetyczną.'
  - id: odczyt
    name: 'Odczyt wartości liczbowych'
    text: 'Zestawienie wartości $E_a$ bez katalizatora i z katalizatorem.'
```

```callout
kind: uwaga
title: 'Czego katalizator NIE zmienia?'
text: 'Katalizator obniża wyłącznie energię aktywacji $E_a$ i przyspiesza reakcję. Nie zmienia poziomów energii substratów ani produktów, nie zmienia efektu energetycznego reakcji ($\Delta H$) oraz nie zużywa się w bilansie końcowym – po zakończeniu przemiany regeneruje się w pierwotnej postaci.'
```

W praktyce katalizatory mają ogromne znaczenie. W układach wydechowych samochodów cienka warstwa platyny, palladu i rodu przyspiesza zamianę toksycznego tlenku węgla(II) i tlenków azotu w mniej szkodliwe gazy ($\text{CO}_2$, $\text{N}_2$). W naszych komórkach rolę wysoce wyspecjalizowanych biokatalizatorów pełnią **enzymy**, umożliwiając przebieg reakcji życiowych w temperaturze $36{,}6^\circ\text{C}$.

```reveal
title: 'Zadanie do przećwiczenia: Odczyt z profilu energetycznego'
prompt: 'Dla pewnej reakcji poziom energii substratów wynosi $80\ \text{kJ/mol}$, poziom energii produktów wynosi $20\ \text{kJ/mol}$, a energia kompleksu aktywnego bez katalizatora to $200\ \text{kJ/mol}$. Po dodaniu katalizatora energia aktywacji zmalała o $40\ \text{kJ/mol}$. Oblicz energię aktywacji bez katalizatora, energię aktywacji z katalizatorem oraz określ, czy reakcja jest egzo-, czy endoenergetyczna.'
hint: 'Energię aktywacji obliczysz, odejmując energię substratów od energii kompleksu aktywnego. Typ reakcji rozpoznasz, porównując poziom produktów z poziomem substratów.'
steps:
  - eq: 'E_{a,\text{bez}} = E_{\text{kompleksu}} - E_{\text{substratów}} = 200\ \text{kJ/mol} - 80\ \text{kJ/mol} = 120\ \text{kJ/mol}'
    op: 'Obliczamy energię aktywacji bez katalizatora'
    why: 'Barierę aktywacji zawsze mierzymy od poziomu substratów do najwyższego szczytu krzywej.'
  - eq: 'E_{a,\text{z kat.}} = 120\ \text{kJ/mol} - 40\ \text{kJ/mol} = 80\ \text{kJ/mol}'
    op: 'Obliczamy energię aktywacji z udziałem katalizatora'
    why: 'Katalizator obniżył barierę o $40\ \text{kJ/mol}$, nie zmieniając poziomu substratów.'
  - eq: 'E_{\text{produktów}} = 20\ \text{kJ/mol} < E_{\text{substratów}} = 80\ \text{kJ/mol}'
    op: 'Porównujemy poziomy produktów i substratów'
    why: 'Skoro produkty mają niższą energię niż substraty, układ oddał nadwyżkę energii do otoczenia – reakcja jest egzoenergetyczna.'
final: 'E_{a,\text{bez}} = 120\ \text{kJ/mol},\quad E_{a,\text{z kat.}} = 80\ \text{kJ/mol},\quad \text{reakcja egzoenergetyczna}'
result: 'Energia aktywacji bez katalizatora wynosi **$120\ \text{kJ/mol}$**, z katalizatorem **$80\ \text{kJ/mol}$**, a reakcja jest **egzoenergetyczna**.'
```

## Sprawdź się

```quiz
title: 'Szybkość reakcji, energia aktywacji i katalizator'
questions:
  - question: 'W ciągu $50\ \text{s}$ stężenie produktu reakcji wzrosło od $0{,}00\ \text{mol/dm}^3$ do $0{,}40\ \text{mol/dm}^3$. Ile wynosi średnia szybkość tej reakcji?'
    options:
      - text: '$0{,}0080\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}$'
        correct: true
      - text: '$20\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}$'
        feedback: 'Pomnożono stężenie przez czas zamiast podzielić zmianę stężenia przez czas.'
      - text: '$125\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}$'
        feedback: 'Podzielono czas przez stężenie zamiast zmiany stężenia przez czas.'
      - text: '$-0{,}0080\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}$'
        feedback: 'Szybkość reakcji jest zawsze wielkością dodatnią, a stężenie produktu rośnie.'
    explanation: 'Podstawiamy dane do definicji szybkości: $v = \frac{\Delta c_{\text{produktu}}}{\Delta t} = \frac{0{,}40}{50} = 0{,}0080\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}$.'

  - question: 'Który odcinek na wykresie energetycznym reakcji wyznacza wartość energii aktywacji $E_a$?'
    options:
      - text: 'Odległość pionowa między poziomem substratów a poziomem produktów.'
        feedback: 'To jest efekt energetyczny reakcji ($\Delta H$), a nie energia aktywacji.'
      - text: 'Odległość pionowa od poziomu substratów do najwyższego szczytu krzywej (kompleksu aktywnego).'
        correct: true
      - text: 'Odległość pionowa od zera na osi energii do poziomu produktów.'
        feedback: 'Energia aktywacji zależy od różnicy między szczytem bariery a substratami, nie od zera skali.'
      - text: 'Długość poziomej osi postępu reakcji.'
        feedback: 'Oś pozioma nie wyraża energii, lecz postęp przemiany od substratów do produktów.'
    explanation: 'Energia aktywacji $E_a$ to wysokość bariery, jaką muszą pokonać substraty, dlatego mierzymy ją od poziomu substratów do kompleksu aktywnego.'

  - question: 'Jak dodanie katalizatora wpływa na przebieg reakcji chemicznej?'
    options:
      - text: 'Podnosi energię kinetyczną wszystkich cząsteczek w roztworze.'
        feedback: 'Energię kinetyczną cząsteczek podnosi wzrost temperatury, a nie dodatek katalizatora.'
      - text: 'Zmienia reakcję endoenergetyczną w egzoenergetyczną.'
        feedback: 'Katalizator nie zmienia poziomów energii substratów ani produktów, więc nie może zmienić znaku efektu energetycznego.'
      - text: 'Obniża energię aktywacji przez skierowanie reakcji na inną ścieżkę, dzięki czemu więcej zderzeń jest skutecznych.'
        correct: true
      - text: 'Zwiększa masę otrzymanego produktu, ponieważ katalizator zamienia się w produkt.'
        feedback: 'Katalizator bierze udział w etapach pośrednich, ale odtwarza się w pierwotnej postaci i nie zwiększa ilości produktu.'
    explanation: 'Katalizator obniża próg energii aktywacji $E_a$, co zwiększa ułamek zderzeń efektywnych bez zmiany $\Delta H$ i bez zużycia katalizatora.'

  - question: 'Dlaczego w trakcie przebiegu reakcji w zamkniętym naczyniu jej szybkość zwykle maleje z upływem czasu?'
    options:
      - text: 'Ponieważ z każdą sekundą rośnie energia aktywacji reakcji.'
        feedback: 'Energia aktywacji jest cechą danej ścieżki reakcji i nie rośnie podczas zużywania substratów.'
      - text: 'Ponieważ maleje stężenie substratów, więc drobiny zderzają się ze sobą coraz rzadziej.'
        correct: true
      - text: 'Ponieważ cząsteczki produktów blokują działanie termometru.'
        feedback: 'Pomiar temperatury nie wpływa na częstość zderzeń substratów.'
      - text: 'Ponieważ w każdej reakcji ubywa katalizatora.'
        feedback: 'Katalizator nie zużywa się podczas reakcji.'
    explanation: 'W miarę powstawania produktów maleje liczba drobin substratów w jednostce objętości, co bezpośrednio zmniejsza częstość skutecznych zderzeń.'
```

## Podsumowanie

- **Szybkość reakcji chemicznej** definiujemy jako zmianę stężenia reagenta w czasie: $v = -\frac{\Delta c_{\text{sub}}}{\Delta t} = \frac{\Delta c_{\text{prod}}}{\Delta t}$.
- Do zajścia reakcji konieczne są **zderzenia efektywne** drobin o energii przekraczającej **energię aktywacji ($E_a$)**.
- Na wykresie energetycznym $E_a$ zaznaczamy zawsze jako różnicę energii między kompleksem aktywnym (szczytem krzywej) a poziomem substratów.
- **Katalizator** obniża energię aktywacji $E_a$, tworząc alternatywną drogę reakcji, ale nie zmienia poziomów energii substratów i produktów ani nie ulega zużyciu.
