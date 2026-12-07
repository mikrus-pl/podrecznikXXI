---
title: "Energetyka reakcji: entalpia ΔH, wykres energetyczny i energia aktywacji Ea"
requirements: ["IV.4", "IV.5", "IV.9"]
minutes: 45
status: recenzja
goals:
  - zdefiniujesz entalpię reakcji ΔH oraz rozróżnisz przemiany egzoenergetyczne (ΔH < 0) i endoenergetyczne (ΔH > 0),
  - narysujesz i zinterpretujesz wykres zmian energii w trakcie reakcji egzo- i endoenergetycznej, zaznaczając Ea oraz ΔH,
  - porównasz przebieg wykresu energetycznego tej samej reakcji bez katalizatora i z katalizatorem, wykazując, że katalizator nie zmienia ΔH,
  - zaprojektujesz doświadczenia ilustrujące efekty energetyczne procesów rozpuszczania i reakcji chemicznych.
keywords: [entalpia reakcji, reakcja egzoenergetyczna, reakcja endoenergetyczna, energia aktywacji, kompleks aktywny, wykres energetyczny, katalizator]
---

## Dlaczego zapałka nie zapala się sama w pudełku?

Spalanie drewna, węgla czy benzyny uwalnia ogromne ilości energii – produkty tych reakcji leżą znacznie niżej energetycznie niż substraty. Dlaczego więc kartka papieru na biurku w obecności tlenu z powietrza nie staje natychmiast w płomieniach? Bo nawet „zjazd z górki” wymaga najpierw pokonania progu startowego – **energii aktywacji**.

Z kolei w jednorazowym kompresie chłodzącym ze sportowej apteczki po ściśnięciu saszetki rozpuszcza się azotan(V) amonu $\text{NH}_4\text{NO}_3$ i w kilka sekund torebka staje się lodowata. Tym razem proces pobiera ciepło z otoczenia, aby „wspiąć się” na wyższy poziom energetyczny produktów.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli potrzebujesz szybkiego przypomnienia pojęć ze szkoły podstawowej lub z budowy wiązań, wybierz kartę.
tabs:
  - label: Reakcje egzotermiczne i endotermiczne
    text: 'Reakcja egzotermiczna oddaje ciepło do otoczenia (temperatura naczynia rośnie), a reakcja endotermiczna pobiera ciepło z otoczenia (temperatura spada).'
    link: /lekcja/pp2025-sp-7-chemia/reakcje-egzotermiczne-i-endotermiczne
    linkLabel: Wróć do lekcji o reakcjach egzo- i endotermicznych
  - label: Rola katalizatora
    text: 'Katalizator przyspiesza reakcję, ale nie pojawia się jako substrat ani produkt w równaniu sumarycznym – po zakończeniu procesu pozostaje chemicznie niezmieniony.'
    link: /lekcja/pp2025-sp-7-chemia/odczytywanie-rownan-i-katalizator
    linkLabel: Przypomnij sobie działanie katalizatora
  - label: Energia wiązań chemicznych
    text: 'Każde wiązanie kowalencyjne ma określoną energię: rozerwanie wiązań wymaga dostarczenia energii, a powstanie nowych wiązań energię uwalnia.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: Wróć do lekcji o wiązaniach kowalencyjnych
```

## Entalpia reakcji ΔH: procesy egzo- i endoenergetyczne

W termochemii dzielimy świat na **układ** (reagujące substancje) oraz **otoczenie** (rozpuszczalnik, ścianki naczynia, termometr, powietrze w pracowni). Bilans energii układu w warunkach stałego ciśnienia opisuje wielkość termodynamiczna zwana **entalpią ($H$)**. Nie mierzymy bezwzględnej entalpii substancji, lecz jej zmianę podczas przemiany – **entalpię reakcji ($\Delta H$)**:

$$
\Delta H = H_{\text{produktów}} - H_{\text{substratów}}
$$

Gdy reakcja przebiega w warunkach standardowych (temperatura $T = 298{,}15\ \text{K} = 25\ ^\circ\text{C}$, ciśnienie $p = 1000\ \text{hPa}$ lub $1013\ \text{hPa}$, czyste substancje lub roztwory $1\ \text{mol/dm}^3$), mówimy o **standardowej entalpii przemiany $\Delta H^\circ$**.

```callout
kind: definicja
title: Znak ΔH a efekt energetyczny przemiany
text: |
  - **Przemiana egzoenergetyczna ($\Delta H < 0$):** $H_{\text{produktów}} < H_{\text{substratów}}$. Układ **oddaje energię do otoczenia** (gdy jest to głównie ciepło, mówimy o przemianie *egzotermicznej*). Temperatura otoczenia (roztworu, naczynia) **rośnie**.
  - **Przemiana endoenergetyczna ($\Delta H > 0$):** $H_{\text{produktów}} > H_{\text{substratów}}$. Układ **pobiera energię z otoczenia** (dla wymiany ciepła – przemiana *endotermiczna*). Temperatura otoczenia **spada**.
```

Pojęcia *egzoenergetyczny* i *endoenergetyczny* są szersze niż *egzotermiczny* i *endotermiczny*: obejmują każdą formę przekazywanej energii (ciepło, światło, energię elektryczną w ogniwach).

### Skąd bierze się efekt cieplny reakcji?

Podczas reakcji chemicznej najpierw trzeba **rozerwać** część wiązań w substratach (proces zawsze pochłaniający energię), a potem **utworzyć** nowe wiązania w produktach (proces zawsze uwalniający energię):
- jeśli energia uwalniana przy tworzeniu nowych wiązań jest większa niż energia zużyta na rozerwanie starych $\Rightarrow \Delta H < 0$ (reakcja egzoenergetyczna),
- jeśli na rozerwanie wiązań w substratach trzeba zużyć więcej energii, niż odzyska się przy powstawaniu produktów $\Rightarrow \Delta H > 0$ (reakcja endoenergetyczna).

### Równanie termochemiczne

Zapisując równanie reakcji wraz z wartością $\Delta H$, pamiętaj o trzech regułach:
1. Podajemy stany skupienia reagentów, np. (s), (c), (g), (aq), ponieważ np. skroplenie pary wodnej ma własny efekt cieplny.
2. Wartość $\Delta H$ dotyczy **dokładnie takiej liczby moli**, jaka wynika ze współczynników stechiometrycznych (np. podwojenie wszystkich współczynników podwaja $\Delta H$).
3. Odwrócenie kierunku reakcji zmienia znak $\Delta H$ na przeciwny przy zachowaniu tej samej wartości bezwzględnej:

$$
2\text{H}_2\text{(g)} + \text{O}_2\text{(g)} \longrightarrow 2\text{H}_2\text{O(g)} \qquad \Delta H^\circ = -484\ \text{kJ}
$$

$$
2\text{H}_2\text{O(g)} \longrightarrow 2\text{H}_2\text{(g)} + \text{O}_2\text{(g)} \qquad \Delta H^\circ = +484\ \text{kJ}
$$

Porównaj w poniższej scenie przepływ energii i zmianę temperatury otoczenia dla dwóch procesów z doświadczeń opisanych niżej: reakcji egzoenergetycznej i endoenergetycznego rozpuszczania soli.

```scene
model: chemia/egzo-i-endo
title: Przepływ energii i poziomy entalpii w dwóch procesach
caption: 'Przyciskiem w scenie uruchamiasz proces. Liczby to przykładowy pomiar: wstążka magnezu (ok. $0{,}1\ \text{g}$) w $30\ \text{cm}^3$ kwasu solnego oraz $5\ \text{g}$ $\text{NH}_4\text{NO}_3$ w $50\ \text{cm}^3$ wody. Strzałki pokazują kierunek przepływu energii między układem a otoczeniem; poziomy na wykresie są schematyczne.'
height: 470
controls:
  - id: reakcja
    label: Proces
    type: choice
    value: magnez
    options: [{ value: magnez, label: 'magnez + kwas solny' }, { value: saletra, label: 'NH₄NO₃ + woda' }]
  - { id: wykres, label: Poziomy energii, type: toggle, value: false }
steps:
  - title: Układ i otoczenie
    text: 'W zlewce jest kwas solny o temperaturze $20\ ^\circ\text{C}$. Magnez i kwas to **układ**, a woda roztworu, szkło, termometr i powietrze – **otoczenie**. Naciśnij **Wrzuć** i obserwuj termometr.'
    state: { reakcja: magnez, wykres: false }
    focus: termometr
  - title: 'ΔH < 0 – otoczenie się ogrzewa'
    text: 'Zachodzi reakcja $\text{Mg} + 2\text{HCl} \rightarrow \text{MgCl}_2 + \text{H}_2\uparrow$: wydziela się wodór, wstążka znika, a temperatura rośnie do ok. $35\ ^\circ\text{C}$. Układ oddał energię do otoczenia, więc $\Delta H < 0$.'
    state: { reakcja: magnez, wykres: false, gotowe: true }
    focus: strzalki
  - title: Rozpuszczanie azotanu(V) amonu
    text: 'Do wody o temperaturze $20\ ^\circ\text{C}$ trafia $5\ \text{g}$ $\text{NH}_4\text{NO}_3$. Naciśnij **Wsyp**.'
    state: { reakcja: saletra, wykres: false }
  - title: 'ΔH > 0 – otoczenie się ochładza'
    text: 'Kryształy znikają, a temperatura spada do ok. $13\ ^\circ\text{C}$. Na rozbicie sieci krystalicznej soli układ pobrał więcej energii, niż oddał przy hydratacji jonów – wziął ją z wody i ścianek zlewki, więc $\Delta H > 0$.'
    state: { reakcja: saletra, wykres: false, gotowe: true }
    focus: strzalki
  - title: 'Poziomy entalpii: proces egzoenergetyczny'
    text: 'Produkty leżą niżej energetycznie niż substraty ($H_{\text{prod}} < H_{\text{sub}}$), więc różnica $\Delta H = H_{\text{prod}} - H_{\text{sub}}$ jest ujemna.'
    state: { reakcja: magnez, wykres: true, gotowe: true }
    focus: wykres
  - title: 'Poziomy entalpii: proces endoenergetyczny'
    text: 'Produkty leżą wyżej niż substraty ($H_{\text{prod}} > H_{\text{sub}}$), dlatego $\Delta H > 0$ – brakującą energię układ pobiera z otoczenia.'
    state: { reakcja: saletra, wykres: true, gotowe: true }
    focus: wykres
parts:
  - id: zlewka
    name: Zlewka z układem
    text: 'Reagujące albo rozpuszczające się substancje to układ; woda, szkło i powietrze – otoczenie.'
  - id: termometr
    name: Termometr
    text: 'Mierzy temperaturę otoczenia (roztworu): wzrost $T$ wskazuje $\Delta H < 0$, spadek $T$ wskazuje $\Delta H > 0$.'
  - id: strzalki
    name: Kierunek przepływu energii
    text: 'Strzałki na zewnątrz – układ oddaje ciepło ($\Delta H < 0$); do środka – pobiera ciepło ($\Delta H > 0$).'
  - id: odczyt
    name: Odczyt temperatury
    text: 'Temperatura początkowa, aktualna oraz zmiana $\Delta T = T_2 - T_1$.'
  - id: wykres
    name: Poziomy energii
    text: 'Porównanie entalpii substratów i produktów – różnica poziomów odpowiada wartości $|\Delta H|$.'
```

## Energia aktywacji Ea i wykres energetyczny reakcji

Same poziomy $H_{\text{sub}}$ i $H_{\text{prod}}$ nie pokazują drogi pomiędzy nimi. Aby przejść ze stanu substratów do produktów, zderzające się drobiny muszą utworzyć nietrwały, wysokoenergetyczny **kompleks aktywny (stan przejściowy)**, w którym stare wiązania są już częściowo osłabione, a nowe dopiero się tworzą.

```callout
kind: definicja
title: Energia aktywacji (Ea)
text: |
  **Energia aktywacji ($E_a$)** to minimalna nadwyżka energii (ponad średnią energię substratów), jaką muszą mieć zderzające się drobiny, aby utworzyć kompleks aktywny i ulec reakcji chemicznej:

  $$
  E_{a,\text{wprost}} = E_{\text{kompleksu aktywnego}} - H_{\text{substratów}}
  $$

  Energia aktywacji jest **zawsze dodatnia** ($E_a > 0$) – zarówno dla reakcji egzo-, jak i endoenergetycznych!
```

Na wykresie energetycznym reakcji (oś pozioma: *postęp reakcji*, oś pionowa: *energia / entalpia*) musimy umieć bezbłędnie wskazać cztery elementy. Przejdź poniższą scenę krok po kroku.

```scene
model: chemia/kinetyka-profil-energetyczny
title: Wykres energetyczny reakcji krok po kroku
caption: 'Liczby z Przykładu 1 (reakcja egzoenergetyczna) i Przykładu 3 (synteza $\text{NO}$, poziom substratów przyjęty jako $0$). Kształt krzywej jest umowny – liczą się wysokości poziomów i szczytów. Pod wykresem odczyt i sprawdzenie $\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}}$.'
height: 480
controls:
  - id: reakcja
    label: Reakcja
    type: choice
    value: egzo
    options: [{ value: egzo, label: 'egzoenergetyczna (Przykład 1)' }, { value: endo, label: 'endoenergetyczna (Przykład 3)' }]
  - { id: katalizator, label: Katalizator, type: toggle, value: false }
steps:
  - title: Poziom substratów i poziom produktów
    text: 'Po lewej poziom energii substratów ($120\ \text{kJ/mol}$), po prawej – produktów ($40\ \text{kJ/mol}$). Produkty leżą **niżej**, więc reakcja jest egzoenergetyczna. Po drodze krzywa zawsze wznosi się do szczytu – **kompleksu aktywnego** ($270\ \text{kJ/mol}$).'
    state: { reakcja: egzo, katalizator: false, strzalki: 0, wyroznij: '' }
  - title: Energia aktywacji reakcji wprost
    text: 'Pionowa odległość od poziomu **substratów** do szczytu to energia aktywacji: $E_{a,\text{wprost}} = 270 - 120$, czyli $150\ \text{kJ/mol}$. Co najmniej tyle energii muszą mieć zderzające się drobiny, żeby utworzyć kompleks aktywny.'
    state: { reakcja: egzo, katalizator: false, strzalki: 1, wyroznij: ea }
  - title: Energia aktywacji reakcji odwrotnej
    text: 'Reakcja biegnąca od produktów musi wspiąć się na **ten sam** szczyt, ale od poziomu produktów: $E_{a,\text{odwr}} = 270 - 40$, czyli $230\ \text{kJ/mol}$. W reakcji egzoenergetycznej bariera odwrotna jest wyższa.'
    state: { reakcja: egzo, katalizator: false, strzalki: 2, wyroznij: odwr }
  - title: ΔH z różnicy barier
    text: 'Strzałka $\Delta H$ łączy poziom substratów z poziomem produktów: $\Delta H = H_{\text{prod}} - H_{\text{sub}}$, czyli $40 - 120 = -80\ \text{kJ/mol}$. Tę samą liczbę daje różnica barier: $150 - 230 = -80\ \text{kJ/mol}$ (odczyt pod wykresem).'
    state: { reakcja: egzo, katalizator: false, strzalki: 3, wyroznij: dh }
  - title: Katalizator – niższy szczyt
    text: 'Z katalizatorem reakcja biegnie inną drogą (fiolet), np. w dwóch etapach z niższymi szczytami. Najwyższy z nich ma $210\ \text{kJ/mol}$: $E_{a,\text{wprost}}$ spada ze $150$ do $90$, a $E_{a,\text{odwr}}$ z $230$ do $170\ \text{kJ/mol}$ – obie o $60\ \text{kJ/mol}$.'
    state: { reakcja: egzo, katalizator: true, strzalki: 3, wyroznij: '' }
  - title: ΔH bez zmian
    text: 'Poziomy substratów i produktów się nie przesunęły – to te same substancje. Dlatego $\Delta H = 90 - 170 = -80\ \text{kJ/mol}$, dokładnie tyle co bez katalizatora.'
    state: { reakcja: egzo, katalizator: true, strzalki: 3, wyroznij: dh }
  - title: Reakcja endoenergetyczna
    text: 'Synteza $\text{NO}$ z Przykładu 3: produkty leżą **wyżej** niż substraty, $\Delta H = +180\ \text{kJ}$. Bariera wprost ($315\ \text{kJ}$) jest tu wyższa niż odwrotna ($135\ \text{kJ}$) i zawsze większa od $\Delta H$.'
    state: { reakcja: endo, katalizator: false, strzalki: 3, wyroznij: '' }
  - title: Twoja kolej
    text: 'Włącz **Katalizator** dla reakcji endoenergetycznej. O ile obniżyły się obie bariery? Czy zmieniło się $\Delta H$? Porównaj odczyt z wynikiem Przykładu 3.'
    state: { reakcja: endo, katalizator: false, strzalki: 3, wyroznij: '' }
parts:
  - id: substraty
    name: Poziom substratów
    text: 'Energia (entalpia) substratów, $H_{\text{sub}}$.'
  - id: produkty
    name: Poziom produktów
    text: 'Energia (entalpia) produktów, $H_{\text{prod}}$. Niżej niż substraty – reakcja egzoenergetyczna, wyżej – endoenergetyczna.'
  - id: kompleks
    name: Kompleks aktywny
    text: 'Nietrwały stan przejściowy na szczycie bariery: stare wiązania są osłabione, nowe dopiero powstają.'
  - id: ea
    name: Energia aktywacji
    text: 'Od poziomu substratów do szczytu. Zawsze dodatnia.'
  - id: ea-odwr
    name: Energia aktywacji reakcji odwrotnej
    text: 'Od poziomu produktów do tego samego szczytu.'
  - id: dh
    name: Entalpia reakcji
    text: 'Od poziomu substratów do poziomu produktów: $\Delta H = H_{\text{prod}} - H_{\text{sub}} = E_{a,\text{wprost}} - E_{a,\text{odwr}}$.'
  - id: katalizator
    name: Droga z katalizatorem
    text: 'Inny mechanizm z niższą najwyższą barierą. Te same poziomy substratów i produktów, więc to samo $\Delta H$.'
  - id: odczyt
    name: Odczyt liczb
    text: 'Wartości z modelu i sprawdzenie zależności między barierami a $\Delta H$.'
```

| Cecha wykresu | Reakcja egzoenergetyczna | Reakcja endoenergetyczna |
| --- | --- | --- |
| Położenie poziomów | $H_{\text{prod}} < H_{\text{sub}}$ | $H_{\text{prod}} > H_{\text{sub}}$ |
| Znak $\Delta H$ | $\Delta H < 0$ | $\Delta H > 0$ |
| Zależność $E_{a,\text{wprost}}$ i $E_{a,\text{odwr}}$ | $E_{a,\text{wprost}} < E_{a,\text{odwr}}$ | $E_{a,\text{wprost}} > E_{a,\text{odwr}}$ |
| Związek z $\Delta H$ | $\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}} < 0$ | $\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}} > 0$ |

## Jak katalizator zmienia wykres energetyczny?

Katalizator kieruje reakcję na inną ścieżkę (często wieloetapową, z własnymi niższymi maksimami), której najwyższa bariera energetyczna leży wyraźnie niżej niż w reakcji niekatalizowanej:

$$
E_{a,\text{kat}} < E_{a,\text{bez kat}}
$$

Kluczowy wniosek na maturę dotyczy tego, czego katalizator **nie zmienia**:

```callout
kind: zapamietaj
title: Katalizator obniża Ea, ale NIE zmienia ΔH!
text: |
  1. Katalizator **nie zmienia** energii substratów ($H_{\text{sub}}$) ani energii produktów ($H_{\text{prod}}$), ponieważ są to dokładnie te same substancje przed i po reakcji.
  2. Dlatego **entalpia reakcji $\Delta H$ pozostaje identyczna** z katalizatorem i bez niego.
  3. Katalizator obniża $E_{a,\text{wprost}}$ oraz $E_{a,\text{odwr}}$ o **dokładnie tę samą wartość** $\Delta E_a$ – stąd w reakcjach odwracalnych przyspiesza jednakowo reakcję w prawo i w lewo!
```

## Obowiązkowe doświadczenia: badanie efektu energetycznego

W pracowni szkolnej efekt energetyczny procesów badamy za pomocą termometru (lub czujnika temperatury) w izolowanym naczyniu (np. kubku styropianowym pełniącym rolę prostego kalorymetru):

1. **Rozpuszczanie soli i wodorotlenków w wodzie:**
   - Do zlewki 1 z $50\ \text{cm}^3$ wody o zmierzonej temperaturze $T_1$ wsypujemy $5\ \text{g}$ azotanu(V) amonu $\text{NH}_4\text{NO}_3$ i mieszamy bagietką. Termometr wyraźnie spada ($\Delta T < 0$, o ok. $7\ ^\circ\text{C}$) $\Rightarrow$ rozpuszczanie $\text{NH}_4\text{NO}_3$ jest procesem **endoenergetycznym ($\Delta H > 0$)**.
   - Do zlewki 2 z $50\ \text{cm}^3$ wody o temperaturze $T_1$ wsypujemy $5\ \text{g}$ bezwodnego $\text{CaCl}_2$ lub kilka granulek $\text{NaOH}$ (zachowując ostrożność – substancja żrąca!). Temperatura roztworu wyraźnie rośnie ($\Delta T > 0$) $\Rightarrow$ proces jest **egzoenergetyczny ($\Delta H < 0$)**.
2. **Reakcja magnezu z kwasem solnym:**
   - Do zlewki z $30\ \text{cm}^3$ rozcieńczonego $\text{HCl(aq)}$ o zmierzonej temperaturze początkowej $T_1$ wrzucamy oczyszczoną wstążkę magnezową:
     $$
     \text{Mg(s)} + 2\text{HCl(aq)} \longrightarrow \text{MgCl}_2\text{(aq)} + \text{H}_2\text{(g)}\uparrow \qquad \Delta H < 0
     $$
   - Obserwujemy burzliwe wydzielanie pęcherzyków wodoru, zanik metalu oraz silny wzrost temperatury roztworu (ścianki zlewki stają się gorące) $\Rightarrow$ reakcja silnie **egzoenergetyczna**.

## Przykłady obliczeniowe krok po kroku

```derivation
title: 'Przykład 1 – analiza wykresu energetycznego bez katalizatora i z katalizatorem'
intro: 'Dla pewnej reakcji chemicznej odczytano z wykresu: poziom energii substratów $H_{\text{sub}} = 120\ \text{kJ/mol}$, energia kompleksu aktywnego bez katalizatora $E_{\text{KA}} = 270\ \text{kJ/mol}$, energia kompleksu aktywnego z katalizatorem $E_{\text{KA,kat}} = 210\ \text{kJ/mol}$ oraz poziom energii produktów $H_{\text{prod}} = 40\ \text{kJ/mol}$. Oblicz $\Delta H$ oraz energie aktywacji reakcji wprost i odwrotnej bez katalizatora i z katalizatorem.'
steps:
  - label: 'Krok 1 – Entalpia reakcji ΔH'
    eq: '\Delta H = H_{\text{prod}} - H_{\text{sub}} = 40\ \frac{\text{kJ}}{\text{mol}} - 120\ \frac{\text{kJ}}{\text{mol}} = -80\ \frac{\text{kJ}}{\text{mol}}'
    op: 'Obliczamy $E_{a,\text{wprost}}$ bez katalizatora i z katalizatorem'
    why: 'Ujemna wartość $\Delta H$ oznacza reakcję egzoenergetyczną – wartość ta nie zależy od obecności katalizatora.'
  - label: 'Krok 2 – Energia aktywacji reakcji wprost'
    eq: 'E_{a,\text{wprost}} = 270 - 120 = 150\ \frac{\text{kJ}}{\text{mol}}, \qquad E_{a,\text{wprost,kat}} = 210 - 120 = 90\ \frac{\text{kJ}}{\text{mol}}'
    op: 'Obliczamy $E_{a,\text{odwr}}$ bez katalizatora i z katalizatorem'
  - label: 'Krok 3 – Energia aktywacji reakcji odwrotnej'
    eq: 'E_{a,\text{odwr}} = 270 - 40 = 230\ \frac{\text{kJ}}{\text{mol}}, \qquad E_{a,\text{odwr,kat}} = 210 - 40 = 170\ \frac{\text{kJ}}{\text{mol}}'
    op: 'Sprawdzamy zgodność ze wzorem $\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}}$'
  - label: 'Krok 4 – Weryfikacja dla obu ścieżek'
    eq: '150 - 230 = -80\ \frac{\text{kJ}}{\text{mol}} \quad \text{oraz} \quad 90 - 170 = -80\ \frac{\text{kJ}}{\text{mol}}'
final: '\Delta H = -80\ \frac{\text{kJ}}{\text{mol}}, \quad E_{a,\text{wprost}}: 150 \rightarrow 90\ \frac{\text{kJ}}{\text{mol}}, \quad E_{a,\text{odwr}}: 230 \rightarrow 170\ \frac{\text{kJ}}{\text{mol}}'
result: 'Katalizator obniżył obie energie aktywacji dokładnie o $60\ \text{kJ/mol}$, pozostawiając $\Delta H = -80\ \text{kJ/mol}$ bez zmian.'
```

```derivation
title: 'Przykład 2 – obliczenia z równania termochemicznego'
intro: 'Spalanie całkowite metanu opisuje równanie termochemiczne: $\text{CH}_4\text{(g)} + 2\text{O}_2\text{(g)} \rightarrow \text{CO}_2\text{(g)} + 2\text{H}_2\text{O(c)}$, $\Delta H^\circ = -890\ \text{kJ}$. Oblicz, ile ciepła wydzieli się do otoczenia podczas całkowitego spalenia $4{,}0\ \text{g}$ metanu ($M_{\text{CH}_4} = 16\ \text{g/mol}$).'
steps:
  - label: 'Krok 1 – Liczba moli metanu'
    eq: 'n_{\text{CH}_4} = \frac{m}{M} = \frac{4{,}0\ \text{g}}{16\ \frac{\text{g}}{\text{mol}}} = 0{,}25\ \text{mol}'
    op: 'Układamy proporcję między liczbą moli metanu a wydzielonym ciepłem'
    why: 'Współczynnik stechiometryczny przy $\text{CH}_4$ wynosi $1$, więc $\Delta H^\circ = -890\ \text{kJ}$ odpowiada spaleniu dokładnie $1\ \text{mola}$ metanu.'
  - label: 'Krok 2 – Efekt cieplny dla 0,25 mola metanu'
    eq: '\Delta H = 0{,}25\ \text{mol} \cdot \left(-890\ \frac{\text{kJ}}{\text{mol}}\right) = -222{,}5\ \text{kJ}'
final: 'Q_{\text{wydzielone}} = 222{,}5\ \text{kJ}'
result: 'Podczas spalenia $4{,}0\ \text{g}$ metanu do otoczenia wydzieli się $222{,}5\ \text{kJ}$ ciepła.'
```

```derivation
title: 'Przykład 3 – reakcja endoenergetyczna i energia aktywacji reakcji odwrotnej'
intro: 'Dla endoenergetycznej reakcji $\text{N}_2\text{(g)} + \text{O}_2\text{(g)} \rightleftharpoons 2\text{NO(g)}$ entalpia wynosi $\Delta H = +180\ \text{kJ}$, a energia aktywacji reakcji wprost $E_{a,\text{wprost}} = 315\ \text{kJ}$. Oblicz energię aktywacji reakcji odwrotnej ($2\text{NO} \rightarrow \text{N}_2 + \text{O}_2$) oraz obie energie aktywacji po zastosowaniu katalizatora obniżającego barierę o $45\ \text{kJ}$.'
steps:
  - label: 'Krok 1 – Wyznaczenie E_a dla reakcji odwrotnej'
    eq: '\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}} \implies E_{a,\text{odwr}} = E_{a,\text{wprost}} - \Delta H'
    op: 'Podstawiamy dane liczbowe'
  - eq: 'E_{a,\text{odwr}} = 315\ \text{kJ} - 180\ \text{kJ} = 135\ \text{kJ}'
    op: 'Obniżamy obie bariery o $45\ \text{kJ}$ w obecności katalizatora'
  - label: 'Krok 2 – Energie aktywacji z katalizatorem'
    eq: 'E_{a,\text{wprost,kat}} = 315\ \text{kJ} - 45\ \text{kJ} = 270\ \text{kJ}'
    op: 'Analogicznie dla reakcji odwrotnej'
  - eq: 'E_{a,\text{odwr,kat}} = 135\ \text{kJ} - 45\ \text{kJ} = 90\ \text{kJ}'
final: 'E_{a,\text{odwr}} = 135\ \text{kJ}, \quad E_{a,\text{wprost,kat}} = 270\ \text{kJ}, \quad E_{a,\text{odwr,kat}} = 90\ \text{kJ}'
result: 'Sprawdzenie: $270\ \text{kJ} - 90\ \text{kJ} = +180\ \text{kJ} = \Delta H$.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – operacje na równaniach termochemicznych'
prompt: 'Dla reakcji $2\text{H}_2\text{(g)} + \text{O}_2\text{(g)} \rightarrow 2\text{H}_2\text{O(g)}$ zmiana entalpii wynosi $\Delta H^\circ = -484\ \text{kJ}$. Oblicz: a) standardową entalpię tworzenia $1\ \text{mola}$ pary wodnej, b) entalpię reakcji rozkładu $2\ \text{moli}$ pary wodnej na pierwiastki, c) ilość ciepła wydzieloną podczas powstania $9{,}0\ \text{g}$ pary wodnej ($M_{\text{H}_2\text{O}} = 18\ \text{g/mol}$).'
hint: 'Zwróć uwagę na współczynnik $2$ przy $\text{H}_2\text{O}$ w podanym równaniu.'
parts:
  - label: 'a) Entalpia dla 1 mola H₂O(g)'
    task: '\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \longrightarrow \text{H}_2\text{O(g)}'
    steps:
      - eq: '\Delta H_a^\circ = \frac{-484\ \text{kJ}}{2\ \text{mol}} = -242\ \frac{\text{kJ}}{\text{mol}}'
    final: '\Delta H_a^\circ = -242\ \frac{\text{kJ}}{\text{mol}}'
  - label: 'b) Rozkład 2 moli H₂O(g)'
    task: '2\text{H}_2\text{O(g)} \longrightarrow 2\text{H}_2\text{(g)} + \text{O}_2\text{(g)}'
    idea: 'Odwrócenie kierunku reakcji zmienia znak $\Delta H$ na przeciwny.'
    steps:
      - eq: '\Delta H_b^\circ = -(-484\ \text{kJ}) = +484\ \text{kJ}'
    final: '\Delta H_b^\circ = +484\ \text{kJ}'
  - label: 'c) Ciepło przy otrzymaniu 9,0 g pary wodnej'
    task: 'n_{\text{H}_2\text{O}} = \frac{9{,}0\ \text{g}}{18\ \text{g/mol}}'
    steps:
      - eq: 'n_{\text{H}_2\text{O}} = 0{,}50\ \text{mol}'
        op: 'Mnożymy liczbę moli przez entalpię molową z podpunktu a)'
      - eq: '\Delta H_c = 0{,}50\ \text{mol} \cdot \left(-242\ \frac{\text{kJ}}{\text{mol}}\right) = -121\ \text{kJ}'
    final: 'Q_{\text{wydzielone}} = 121\ \text{kJ}'
```

```reveal
title: 'Zadanie 2 – odczyt z danych o barierach aktywacji'
prompt: 'Dla pewnej reakcji odwracalnej $\text{A} \rightleftharpoons \text{B}$ energia aktywacji reakcji wprost wynosi $E_{a,\text{wprost}} = 140\ \text{kJ/mol}$, a energia aktywacji reakcji odwrotnej $E_{a,\text{odwr}} = 95\ \text{kJ/mol}$. Określ efekt energetyczny reakcji wprost, oblicz $\Delta H$ oraz podaj nowe wartości $E_{a,\text{wprost}}$, $E_{a,\text{odwr}}$ i $\Delta H$ po dodaniu katalizatora obniżającego barierę o $30\ \text{kJ/mol}$.'
hint: 'Skorzystaj ze wzoru $\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}}$ i pamiętaj, że katalizator obniża oba progi o tyle samo.'
idea: 'Wyznacz $\Delta H$ jako różnicę energii aktywacji, a następnie odejmij $30\ \text{kJ/mol}$ od obu barier.'
steps:
  - eq: '\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}} = 140\ \frac{\text{kJ}}{\text{mol}} - 95\ \frac{\text{kJ}}{\text{mol}} = +45\ \frac{\text{kJ}}{\text{mol}}'
    op: 'Znak dodatni oznacza reakcję endoenergetyczną wprost (a egzoenergetyczną w lewo)'
  - eq: 'E_{a,\text{wprost,kat}} = 140 - 30 = 110\ \frac{\text{kJ}}{\text{mol}}, \qquad E_{a,\text{odwr,kat}} = 95 - 30 = 65\ \frac{\text{kJ}}{\text{mol}}'
    op: 'Sprawdzamy entalpię z katalizatorem'
  - eq: '\Delta H_{\text{kat}} = 110 - 65 = +45\ \frac{\text{kJ}}{\text{mol}}'
final: '\Delta H = +45\ \frac{\text{kJ}}{\text{mol}}, \quad E_{a,\text{wprost,kat}} = 110\ \frac{\text{kJ}}{\text{mol}}, \quad E_{a,\text{odwr,kat}} = 65\ \frac{\text{kJ}}{\text{mol}}'
result: 'Reakcja $\text{A} \rightarrow \text{B}$ jest endoenergetyczna ($\Delta H = +45\ \text{kJ/mol}$); katalizator obniżył obie energie aktywacji, nie zmieniając $\Delta H$.'
```

```reveal
title: 'Zadanie 3 – odróżnienie soli na podstawie efektu cieplnego'
prompt: 'W dwóch nieopisanych słoikach znajdują się białe ciała stałe: $\text{NH}_4\text{NO}_3$ oraz bezwodny $\text{CaCl}_2$. Zaprojektuj proste doświadczenie (z wykorzystaniem wody destylowanej, zlewek i termometru), które pozwoli zidentyfikować obie substancje. Podaj obserwacje i wniosek ze znakiem $\Delta H$.'
hint: 'Porównaj znak zmiany temperatury roztworu $\Delta T = T_2 - T_1$ dla obu soli.'
answer: |
  - **Czynności:** Do dwóch zlewek wlewamy po $50\ \text{cm}^3$ wody destylowanej i mierzymy temperaturę początkową $T_1$. Do zlewki 1 wsypujemy $5\ \text{g}$ substancji z pierwszego słoika, a do zlewki 2 – $5\ \text{g}$ substancji z drugiego słoika. Mieszamy bagietkami i odczytujemy temperatury końcowe $T_2$.
  - **Obserwacje:** W jednej zlewce temperatura wyraźnie **spada** ($T_2 < T_1$), a w drugiej wyraźnie **rośnie** ($T_2 > T_1$).
  - **Wniosek:** Tam, gdzie temperatura wody spadła, znajduje się $\text{NH}_4\text{NO}_3$ (rozpuszczanie endoenergetyczne, $\Delta H > 0$). Tam, gdzie temperatura wzrosła, znajduje się bezwodny $\text{CaCl}_2$ (rozpuszczanie egzoenergetyczne, $\Delta H < 0$).
```

```flashcards
title: Słowniczek termochemii i energetyki reakcji
cards:
  - front: 'Reakcja egzoenergetyczna'
    back: 'Reakcja, w której układ oddaje energię do otoczenia: $H_{\text{prod}} < H_{\text{sub}}$, czyli $\Delta H < 0$. Temperatura otoczenia rośnie.'
  - front: 'Reakcja endoenergetyczna'
    back: 'Reakcja, w której układ pobiera energię z otoczenia: $H_{\text{prod}} > H_{\text{sub}}$, czyli $\Delta H > 0$. Temperatura otoczenia spada.'
  - front: 'Energia aktywacji $E_a$'
    back: 'Minimalna nadwyżka energii potrzebna zderzającym się drobinom substratów do utworzenia kompleksu aktywnego. Zawsze $E_a > 0$.'
  - front: 'Kompleks aktywny'
    back: 'Krótkotrwały, wysokoenergetyczny stan przejściowy na szczycie bariery energetycznej wykresu reakcji.'
  - front: 'Zależność $\Delta H$ od $E_{a,\text{wprost}}$ i $E_{a,\text{odwr}}$'
    back: '$\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}}$ (dla każdej reakcji – z katalizatorem i bez).'
```

## Sprawdź się

```quiz
title: Sprawdź się – entalpia i energia aktywacji
questions:
  - question: 'Podczas rozpuszczania pewnej soli w wodzie temperatura roztworu spadła z $22{,}0\ ^\circ\text{C}$ do $14{,}5\ ^\circ\text{C}$. Który opis tego procesu jest poprawny?'
    options:
      - text: 'Proces jest endoenergetyczny, $\Delta H > 0$, a entalpia roztworu końcowego jest większa niż przed rozpuszczeniem'
        correct: true
      - text: 'Proces jest egzoenergetyczny, $\Delta H < 0$, ponieważ temperatura zmalała'
        feedback: 'Spadek temperatury otoczenia (wody) oznacza, że układ pobrał ciepło z wody – to proces endoenergetyczny ($\Delta H > 0$).'
      - text: 'Proces jest endoenergetyczny, więc $\Delta H < 0$'
        feedback: 'Dla procesów endoenergetycznych $\Delta H = H_{\text{prod}} - H_{\text{sub}} > 0$.'
      - text: 'Proces ma zerową energię aktywacji, ponieważ zachodzi samorzutnie'
        feedback: 'Każda przemiana z barierą kinetyczną ma $E_a > 0$; samorzutność nie oznacza $E_a = 0$.'
    explanation: 'Spadek temperatury wody świadczy o pobraniu ciepła przez układ z otoczenia, czyli o procesie endoenergetycznym ($\Delta H > 0$, $H_{\text{końc}} > H_{\text{pocz}}$).'

  - question: 'Które zdanie poprawnie opisuje wpływ katalizatora na wykres energetyczny reakcji chemicznej?'
    options:
      - text: 'Katalizator obniża energię aktywacji reakcji wprost i reakcji odwrotnej o tę samą wartość, nie zmieniając $\Delta H$'
        correct: true
      - text: 'Katalizator obniża tylko energię aktywacji reakcji wprost, zwiększając wartość $|\Delta H|$'
        feedback: 'Katalizator nie zmienia poziomów energii substratów ani produktów, więc $\Delta H$ się nie zmienia, a obie energie aktywacji spadają o tyle samo.'
      - text: 'Katalizator obniża poziom energetyczny produktów, czyniąc reakcję bardziej egzoenergetyczną'
        feedback: 'Poziom produktów zależy wyłącznie od ich budowy chemicznej i warunków ($p, T$), a nie od obecności katalizatora.'
      - text: 'Katalizator podwyższa średnią energię kinetyczną substratów'
        feedback: 'Średnią energię kinetyczną substratów podwyższa wzrost temperatury, a nie katalizator.'
    explanation: 'Katalizator kieruje reakcję na inną ścieżkę o niższym kompleksie aktywnym, co obniża $E_{a,\text{wprost}}$ i $E_{a,\text{odwr}}$ dokładnie o tę samą różnicę i pozostawia $\Delta H$ niezmienione.'

  - question: 'Dla pewnej reakcji chemicznej $\Delta H = -65\ \text{kJ/mol}$, a energia aktywacji reakcji wprost wynosi $E_{a,\text{wprost}} = 85\ \text{kJ/mol}$. Ile wynosi energia aktywacji reakcji odwrotnej?'
    options:
      - text: '$150\ \text{kJ/mol}$'
        correct: true
      - text: '$20\ \text{kJ/mol}$'
        feedback: 'Dla reakcji egzoenergetycznej produkty leżą niżej niż substraty, więc powrót od produktów na szczyt bariery wymaga większej energii niż $E_{a,\text{wprost}}$.'
      - text: '$-150\ \text{kJ/mol}$'
        feedback: 'Energia aktywacji jest zawsze dodatnia.'
      - text: '$65\ \text{kJ/mol}$'
        feedback: 'To wartość bezwzględna samej entalpii $\Delta H$, bez uwzględnienia $E_{a,\text{wprost}}$.'
    explanation: 'Ze wzoru $\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}}$ mamy $E_{a,\text{odwr}} = E_{a,\text{wprost}} - \Delta H = 85 - (-65) = 150\ \text{kJ/mol}$.'

  - question: 'Dlaczego reakcja spalania węgla w powietrzu ($\Delta H^\circ = -393{,}5\ \text{kJ/mol}$) nie zachodzi w zauważalnym tempie w temperaturze pokojowej?'
    options:
      - text: 'Ponieważ ma wysoką energię aktywacji i w $20\ ^\circ\text{C}$ znikomy ułamek drobin ma energię wystarczającą do zderzeń skutecznych'
        correct: true
      - text: 'Ponieważ w temperaturze pokojowej staje się reakcją endoenergetyczną'
        feedback: 'Znak $\Delta H$ pozostaje silnie ujemny również w temperaturze pokojowej.'
      - text: 'Ponieważ w powietrzu nie ma tlenu'
        feedback: 'Powietrze zawiera ok. $21\%$ objętościowych tlenu.'
      - text: 'Ponieważ węgiel jest ciałem stałym, a ciała stałe nie reagują w $20\ ^\circ\text{C}$'
        feedback: 'Wiele ciał stałych (np. sód z wodą czy magnez z kwasem) reaguje burzliwie już w temperaturze pokojowej, jeśli ich $E_a$ jest niska.'
    explanation: 'Ujemna entalpia nie gwarantuje dużej szybkości reakcji – o szybkości decyduje wysokość bariery kinetycznej $E_a$. Dopiero ogrzanie węgla (zapłon) dostarcza energii do pokonania $E_a$.'

  - question: 'Dla reakcji endoenergetycznej $\text{X} \rightarrow \text{Y}$ o entalpii $\Delta H = +90\ \text{kJ/mol}$ energia aktywacji $E_{a,\text{wprost}}$ musi spełniać warunek:'
    options:
      - text: '$E_{a,\text{wprost}} > 90\ \text{kJ/mol}$'
        correct: true
      - text: '$E_{a,\text{wprost}} < 90\ \text{kJ/mol}$'
        feedback: 'Kompleks aktywny leży ponad poziomem produktów, więc droga od substratów na szczyt jest dłuższa niż różnica $H_{\text{prod}} - H_{\text{sub}}$.'
      - text: '$E_{a,\text{wprost}} = 90\ \text{kJ/mol}$'
        feedback: 'Oznaczałoby to zerową barierę reakcji odwrotnej; w realnych reakcjach chemicznych kompleks aktywny leży ponad poziomem produktów.'
      - text: '$E_{a,\text{wprost}} = -90\ \text{kJ/mol}$'
        feedback: 'Energia aktywacji jest zawsze dodatnia.'
    explanation: 'Ponieważ $E_{a,\text{wprost}} = \Delta H + E_{a,\text{odwr}}$ oraz $E_{a,\text{odwr}} > 0$, w każdej reakcji endoenergetycznej energia aktywacji wprost jest większa od $\Delta H$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - **Entalpia reakcji** $\Delta H = H_{\text{prod}} - H_{\text{sub}}$ określa efekt energetyczny przemiany pod stałym ciśnieniem: dla przemian **egzoenergetycznych** $\Delta H < 0$ (temperatura otoczenia rośnie), a dla **endoenergetycznych** $\Delta H > 0$ (temperatura otoczenia spada).
  - **Energia aktywacji $E_a$** (zawsze dodatnia) to minimalna bariera energetyczna potrzebna do utworzenia kompleksu aktywnego; wiąże się z entalpią równaniem $\Delta H = E_{a,\text{wprost}} - E_{a,\text{odwr}}$.
  - **Katalizator** tworzy alternatywną ścieżkę reakcji o niższej $E_a$ (obniżając $E_{a,\text{wprost}}$ i $E_{a,\text{odwr}}$ o tę samą wartość), lecz **nie zmienia $\Delta H$**.
  - W laboratorium efekt energetyczny badamy termometrem w izolowanym naczyniu – np. rozpuszczanie $\text{NH}_4\text{NO}_3$ ($\Delta H > 0$) wyraźnie ochładza wodę, natomiast rozpuszczanie bezwodnego $\text{CaCl}_2$/$\text{NaOH}$ czy reakcja $\text{Mg} + \text{HCl}$ ($\Delta H < 0$) silnie podnosi temperaturę.
```
