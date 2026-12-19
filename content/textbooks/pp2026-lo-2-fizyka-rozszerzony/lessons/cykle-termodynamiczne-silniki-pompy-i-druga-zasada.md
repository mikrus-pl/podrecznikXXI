---
title: 'Cykle termodynamiczne, sprawność silników, pompy ciepła i druga zasada termodynamiki'
requirements: ["VI.11", "VI.14", "VI.15", "VI.16"]
minutes: 50
status: recenzja
goals:
  - wyznaczysz pracę użyteczną silnika cieplnego jako pole pętli zamkniętej na wykresie $p(V)$ i odróżnisz obieg silnika od obiegu chłodziarki lub pompy ciepła,
  - obliczysz sprawność silnika pracującego w dowolnym cyklu zamkniętym, poprawnie wydzielając wyłącznie etapy z pobranym ciepłem ($Q_i > 0$),
  - zastosujesz wzór na graniczną sprawność idealnego silnika Carnota $\eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}$ (w kelwinach) i przeanalizujesz bilans energetyczny lodówki oraz pompy ciepła,
  - sformułujesz drugą zasadę termodynamiki i wyjaśnisz różnicę między procesami odwracalnymi a nieodwracalnymi w przyrodzie.
keywords: [cykl termodynamiczny, silnik cieplny, sprawność silnika, silnik Carnota, sprawność maksymalna, lodówka, chłodziarka, pompa ciepła, współczynnik COP, druga zasada termodynamiki, procesy nieodwracalne]
---

## Dlaczego elektrownia oddaje część ciepła do otoczenia?

Nad chłodnią kominową elektrowni widać biały obłok. Tworzą go drobne krople wody powstające przy skraplaniu pary. Chłodnia odprowadza ciepło z obiegu chłodzącego skraplacz. Czy lepsza turbina mogłaby zamienić w pracę całe ciepło pobrane z kotła?

**Druga zasada termodynamiki** wyznacza granicę także dla silnika bez tarcia. W cyklu między dwoma zbiornikami część ciepła musi trafić do chłodniejszego z nich. To, jaką część energii można zamienić w pracę, zależy od temperatur obu zbiorników. Ten sam bilans pozwoli wyjaśnić, dlaczego otwarta lodówka ogrzewa kuchnię i skąd pompa ciepła bierze dodatkową energię.

```recap
title: Zanim zaczniesz – odśwież I zasadę termodynamiki, sprawność mechaniczną i podstawy lodówki
prompt: Ta lekcja spina całą termodynamikę w jeden spójny obraz maszyn cieplnych. Rozwiń kartę, jeśli chcesz odświeżyć konwencję znaków z poprzedniej lekcji, sprawność z klasy I albo działanie chłodziarki.
tabs:
  - label: I zasada i cztery przemiany
    text: 'Dla każdego etapu przemiany gazu stosujemy $\Delta U = Q + W = Q - W_{\text{gazu}}$ (czyli $Q = \Delta U + W_{\text{gazu}}$), gdzie $W_{\text{gazu}}$ to pole pod wykresem $p(V)$ (dodatnie w prawo, ujemne w lewo), a dla gazu jednoatomowego $\Delta U = \frac{3}{2}(p_2 V_2 - p_1 V_1)$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/pierwsza-zasada-termodynamiki-i-przemiany-gazowe
    linkLabel: Otwórz lekcję o I zasadzie i przemianach gazowych
  - label: Sprawność urządzeń mechanicznych
    text: 'Sprawność to zawsze stosunek tego, na czym nam zależy (pracy użytecznej $W_{\text{uż}}$), do tego, za co płacimy (energii dostarczonej): $\eta = \frac{W_{\text{uż}}}{E_{\text{dost}}}$. W maszynach rzeczywistych zawsze $\eta < 1$ ($< 100\%$).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o pracy, mocy i sprawności
  - label: Lodówka i pompa ciepła z podstawy
    text: 'W lodówce i pompie ciepła krąży czynnik chłodniczy w zamkniętej pętli: w parowniku wrze w niskiej temperaturze (pobiera ciepło $Q_{\text{zimne}}$), a po sprężeniu przez sprężarkę (praca $W$) skrapla się w wysokiej temperaturze, oddając $Q_{\text{ciepłe}} = Q_{\text{zimne}} + W$.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iii-5
    linkLabel: Otwórz lekcję o lodówce i pompie ciepła
```

## Przemiana cykliczna i praca użyteczna silnika cieplnego

Pojedyncze rozprężanie gazu w cylindrze potrafi wypchnąć tłok tylko raz – potem cylinder się kończy i proces staje. Aby zbudować maszynę pracującą nieprzerwanie (silnik spalinowy, turbinę parową, lodówkę), gaz roboczy musi wrócić do swojego **stanu początkowego**, czyli wykonać **przemianę cykliczną (obieg zamknięty)** – zamkniętą pętlę na wykresie $p(V)$.

Z samego faktu powrotu do punktu startowego ($T_{\text{kon}} = T_{\text{pocz}}$) wynikają dwa niezwykle potężne wnioski:
1. **Całkowita zmiana energii wewnętrznej w jednym pełnym cyklu wynosi dokładnie ZERO:**
   $$
   \Delta U_{\text{cykl}} = U_{\text{pocz}} - U_{\text{pocz}} = 0
   $$
2. Podstawiając $\Delta U_{\text{cykl}} = 0$ do pierwszej zasady termodynamiki $\Delta U_{\text{cykl}} = Q_{\text{cykl}} + W_{\text{cykl}} = Q_{\text{cykl}} - W_{\text{uż}}$, otrzymujemy bilans całego cyklu:
   $$
   W_{\text{uż}} = W_{\text{gazu, cykl}} = Q_{\text{cykl}} = Q_{\text{pobr}} - |Q_{\text{odd}}|
   $$
   gdzie $Q_{\text{pobr}} > 0$ to suma ciepła pobranego ze źródła gorącego (grzejnicy) na wszystkich etapach, gdzie $Q_i > 0$, a $|Q_{\text{odd}}|$ to wartość bezwzględna ciepła oddanego do chłodnicy na wszystkich etapach, gdzie $Q_i < 0$.

### Geometria cyklu na wykresie p(V) – kierunek zegara decyduje o rodzaju maszyny!

Rozważ zamkniętą pętlę na standardowym wykresie $p(V)$ (z ciśnieniem $p$ na osi pionowej i objętością $V$ na osi poziomej), obieganą **zgodnie z ruchem wskazówek zegara** (np. prostokąt $A \to B \to C \to D \to A$):
- na górnej gałęzi ($B \to C$) gaz rozpręża się pod **wysokim ciśnieniem**, wykonując dużą dodatnią pracę $W_{\text{gazu}, \text{góra}} = +\text{Pole}_{\text{pod górą}}$,
- na dolnej gałęzi ($D \to A$) gaz wraca do mniejszej objętości (jest sprężany) pod **niskim ciśnieniem**, więc praca gazu jest ujemna o mniejszej wartości bezwzględnej $W_{\text{gazu}, \text{dół}} = -\text{Pole}_{\text{pod dołem}}$.

Po zsumowaniu obu prac wspólny obszar pod dolną gałęzią się znosi i zostaje dokładnie **pole figury zamkniętej wewnątrz pętli**!
- **Obieg zgodny z ruchem wskazówek zegara na wykresie $p(V)$** $\implies W_{\text{uż}} = +\text{Pole}_{\text{pętli}} > 0$: to **silnik cieplny** (zamienia część pobranego ciepła w dodatnią pracę mechaniczną przekazywaną na zewnątrz).
- **Obieg przeciwny do ruchu wskazówek zegara na wykresie $p(V)$** $\implies W_{\text{gazu, cykl}} = -\text{Pole}_{\text{pętli}} < 0$, czyli praca sił zewnętrznych nad gazem jest dodatnia ($W_{\text{zewn}} = +\text{Pole}_{\text{pętli}} > 0$): to **chłodziarka (lodówka) lub pompa ciepła** (zużywa pracę sprężarki, by przenieść ciepło od ciała chłodniejszego do cieplejszego!).

```recap
title: Pole figur na wykresie p(V) przed obliczaniem sprawności cyklu
prompt: Aby błyskawicznie znaleźć pracę użyteczną cyklu $W_{\text{uż}}$, obliczamy pole prostokąta, trójkąta albo trapezu na wykresie $p(V)$. Rozwiń kartę, jeśli chcesz odświeżyć wzory na pola i jednostki.
tabs:
  - label: Pole pętli w jednostkach SI
    text: 'Pole prostokąta to $\Delta p \cdot \Delta V$, a pole trójkąta to $\frac{1}{2} \Delta p \cdot \Delta V$. Pamiętaj o zamianie ciśnienia na paskale ($\text{Pa}$) i objętości na metry sześcienne ($\text{m}^3$), bo $1\ \text{Pa}\cdot\text{m}^3 = 1\ \text{J}$!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o polu pod wykresem
  - label: Pola czworokątów i trójkątów
    text: 'W zadaniach z cyklami pojawiają się głównie prostokąty ($P = a b$), trójkąty prostokątne ($P = \frac{1}{2} a b$) oraz trapezy ($P = \frac{a + b}{2} h$). Zawsze odczytuj długości boków jako różnice współrzędnych ($p_{\max} - p_{\min}$, $V_{\max} - V_{\min}$), a nie pojedyncze wartości!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/katy-i-przekatne-czworokatow
    linkLabel: Otwórz lekcję o własnościach czworokątów
```

## Sprawność silnika cieplnego i żelazny algorytm maturalny

W silniku cieplnym płacimy (spalając paliwo lub dostarczając energię w kotle) wyłącznie za **ciepło pobrane z grzejnicy $Q_{\text{pobr}}$**. Zyskiem jest **praca użyteczna $W_{\text{uż}}$**. Ciepło oddane do chłodnicy $|Q_{\text{odd}}|$ jest kosztem ubocznym, którego nie da się z powrotem wykorzystać w tym samym cyklu.

```callout
kind: definicja
title: Sprawność silnika cieplnego i graniczna sprawność silnika Carnota
text: |
  1. **Sprawność dowolnego silnika cieplnego** $\eta$ (definicja ogólna):

  $$
  \eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}} = \frac{Q_{\text{pobr}} - |Q_{\text{odd}}|}{Q_{\text{pobr}}} = 1 - \frac{|Q_{\text{odd}}|}{Q_{\text{pobr}}}
  $$

  2. **Silnik idealny Carnota** (cykl odwracalny złożony z **dwóch izoterm** w temperaturach $T_{\text{grz}}$ i $T_{\text{chł}}$ oraz **dwóch adiabat**): ze wszystkich możliwych silników pracujących między grzejnicą o temperaturze $T_{\text{grz}}$ a chłodnicą o temperaturze $T_{\text{chł}}$ silnik Carnota osiąga **najwyższą fizycznie możliwą sprawność**:

  $$
  \eta_C = \frac{T_{\text{grz}} - T_{\text{chł}}}{T_{\text{grz}}} = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}
  $$

  **Każdy silnik cieplny** pracujący między tymi samymi temperaturami spełnia nierówność (przy czym w silnikach rzeczywistych wskutek nieodwracalności i strat zachodzi ostra nierówność $\eta_{\text{rzecz}} < \eta_C$):

  $$
  \eta \le \eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}} < 1 \quad (100\%)
  $$

  **UWAGA:** do wzoru na $\eta_C$ wolno podstawiać **WYŁĄCZNIE temperatury bezwzględne w kelwinach!**
```

```callout
kind: uwaga
title: Żelazny algorytm obliczania sprawności z wykresu p(V) – jak NIE wpaść w najczęstszą pułapkę?
text: |
  Największy błąd maturalny polega na wstawieniu do mianownika **całkowitego ciepła netto** $Q_{\text{cykl}} = Q_1 + Q_2 + Q_3 + Q_4$. Ponieważ $Q_{\text{cykl}} = W_{\text{uż}}$, taki iloraz dałby absurdalny wynik $\eta = 100\%$!

  **Stosuj ZAWSZE ten 4-krokowy algorytm:**
  1. Wyznacz pracę użyteczną $W_{\text{uż}}$ jako pole figury zamkniętej pętlą cyklu (dla obiegu zgodnego z ruchem wskazówek zegara).
  2. Dla **każdego odcinka cyklu z osobna** oblicz $\Delta U_i$ i $W_{\text{gazu}, i}$, a potem z I zasady $Q_i = \Delta U_i + W_{\text{gazu}, i}$ i **oznacz jego znak ($+$ lub $-$)**.
  3. Zrób szybką kontrolę rachunków: musi zachodzić $\sum \Delta U_i = 0$ oraz $\sum Q_i = W_{\text{uż}}$!
  4. Zsumuj do mianownika **WYŁĄCZNIE dodatnie wartości $Q_i > 0$** jako $Q_{\text{pobr}}$, a następnie podziel $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}}$.
```

### Przykład 1: Pełna analiza cyklu prostokątnego (2 izochory + 2 izobary)

```derivation
title: 'Przykład 1: Sprawność silnika pracującego w cyklu prostokątnym dla gazu jednoatomowego'
intro: 'Silnik cieplny z $n$ molami gazu doskonałego jednoatomowego ($C_V = \frac{3}{2}R$, $C_p = \frac{5}{2}R$) pracuje w zamkniętym cyklu prostokątnym $A \to B \to C \to D \to A$ obieganym zgodnie z ruchem wskazówek zegara na wykresie $p(V)$: $A(p_0, V_0) \to B(3p_0, V_0) \to C(3p_0, 2V_0) \to D(p_0, 2V_0) \to A(p_0, V_0)$. Oblicz pracę użyteczną $W_{\text{uż}}$ (w jednostkach $p_0 V_0$), wyznacz ze znakami $\Delta U$, $W_{\text{gazu}}$ i $Q$ na każdym boku oraz oblicz sprawność $\eta$ tego silnika.'
task: '\begin{gathered}A(p_0, V_0) \to B(3p_0, V_0) \to C(3p_0, 2V_0) \\ \to D(p_0, 2V_0) \to A(p_0, V_0) \implies W_{\text{uż}},\; Q_{\text{pobr}},\; \eta =\;?\end{gathered}'
idea: 'Stosujemy 4-krokowy algorytm: najpierw liczymy pole prostokąta $W_{\text{uż}}$, potem dla każdego z czterech boków wyznaczamy $\Delta U_i = \frac{3}{2}\Delta(pV)$, $W_{\text{gazu}, i} = p\Delta V$ oraz $Q_i = \Delta U_i + W_{\text{gazu}, i}$, sprawdzamy sumy kontrolne, a na koniec dzielimy $W_{\text{uż}}$ wyłącznie przez sumę dodatnich $Q_i$.'
steps:
  - label: 'Krok 1: Praca użyteczna z pola prostokąta'
    eq: 'W_{\text{uż}} = (3p_0 - p_0)(2V_0 - V_0) = 2p_0 \cdot V_0 = 2 p_0 V_0'
    op: 'Obliczamy $\Delta U$, $W_{\text{gazu}}$ i $Q = \Delta U + W_{\text{gazu}}$ na etapach ogrzewania $A \to B$ (izochora) oraz $B \to C$ (izobara)'
    why: 'Znak $W_{\text{uż}}$ jest dodatni, bo pętla na wykresie $p(V)$ biegnie zgodnie z ruchem wskazówek zegara (górne rozprężanie pod $3p_0$ ma większe pole niż dolne sprężanie pod $p_0$).'
  - label: 'Krok 2a: Boki A → B i B → C (gaz POBIERA ciepło)'
    eq: '\begin{gathered}A \to B:\; W_{\text{gazu}, AB} = 0,\quad \Delta U_{AB} = \frac{3}{2}(3 - 1)p_0 V_0 = +3 p_0 V_0 \\ Q_{AB} = \Delta U_{AB} + W_{\text{gazu}, AB} = +3 p_0 V_0 > 0 \\ B \to C:\; W_{\text{gazu}, BC} = 3p_0(2V_0 - V_0) = +3 p_0 V_0 \\ \Delta U_{BC} = \frac{3}{2}(6 - 3)p_0 V_0 = +4{,}5 p_0 V_0 \implies Q_{BC} = +7{,}5 p_0 V_0 > 0\end{gathered}'
    op: 'Obliczamy analogicznie oba pozostałe boki: $C \to D$ (izochoryczne chłodzenie) oraz $D \to A$ (izobaryczne sprężanie)'
    why: 'Na obu pierwszych etapach rośnie temperatura (iloczyn $pV$ rośnie z $1$ przez $3$ do $6 p_0 V_0$), więc ciepło jest pobierane ($Q > 0$).'
  - label: 'Krok 2b: Boki C → D i D → A (gaz ODDAJE ciepło)'
    eq: '\begin{gathered}C \to D:\; W_{\text{gazu}, CD} = 0,\quad \Delta U_{CD} = \frac{3}{2}(2 - 6)p_0 V_0 = -6 p_0 V_0 \\ Q_{CD} = \Delta U_{CD} + W_{\text{gazu}, CD} = -6 p_0 V_0 < 0 \\ D \to A:\; W_{\text{gazu}, DA} = p_0(V_0 - 2V_0) = -p_0 V_0 \\ \Delta U_{DA} = \frac{3}{2}(1 - 2)p_0 V_0 = -1{,}5 p_0 V_0 \implies Q_{DA} = -2{,}5 p_0 V_0 < 0\end{gathered}'
    op: 'Wykonujemy kontrolę sum w całym cyklu i sumujemy WYŁĄCZNIE dodatnie ciepła jako $Q_{\text{pobr}}$'
    why: 'Kontrola: $\sum \Delta U = 3 + 4{,}5 - 6 - 1{,}5 = 0$! $\sum W_{\text{gazu}} = 0 + 3 + 0 - 1 = 2 p_0 V_0 = W_{\text{uż}}$! $|Q_{\text{odd}}| = 6 + 2{,}5 = 8{,}5 p_0 V_0$, a $10{,}5 - 8{,}5 = 2 p_0 V_0$!'
  - label: 'Krok 3–4: Wyznaczenie Q_pobr i sprawności η'
    eq: '\begin{gathered}Q_{\text{pobr}} = Q_{AB} + Q_{BC} = 3 p_0 V_0 + 7{,}5 p_0 V_0 \\ = 10{,}5 p_0 V_0 = \frac{21}{2} p_0 V_0 \\ \eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}} = \frac{2 p_0 V_0}{\frac{21}{2} p_0 V_0}\end{gathered}'
    op: 'Skracamy $p_0 V_0$ i zamieniamy ułamek piętrowy na $\frac{4}{21}$ oraz na procenty'
    why: 'Sprawność cyklu zależy wyłącznie od jego geometrii i rodzaju gazu, a nie od konkretnych wartości $p_0$ i $V_0$!'
  - eq: '\eta = \frac{4}{21} \approx 0{,}1905'
    op: 'Mnożymy przez $100\%$'
    why: 'Sprawdzenie z drugiej postaci: $\eta = 1 - \frac{8{,}5}{10{,}5} = 1 - \frac{17}{21} = \frac{4}{21} \approx 19{,}0\%$.'
final: 'W_{\text{uż}} = 2 p_0 V_0, \quad Q_{\text{pobr}} = 10{,}5 p_0 V_0, \quad \eta = \frac{4}{21} \approx 19{,}0\%'
result: 'Sprawność tego prostokątnego cyklu wynosi $\frac{4}{21} \approx 19{,}0\%$. Zwróć uwagę na porównanie z granicą Carnota: między najniższą temperaturą cyklu ($T_A = T_0$) a najwyższą ($T_C = 6T_0$) idealny silnik Carnota osiągnąłby $\eta_C = 1 - \frac{1}{6} \approx 83{,}3\%$ – prostokątny cykl jest znacznie mniej sprawny, bo ciepło nie jest wymieniane izotermicznie.'
```

```recap
title: Działania na ułamkach i procentach w obliczeniach sprawności
prompt: W zadaniach ze sprawnością Carnota $\eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}$ często wyznaczamy nieznaną temperaturę z równania z ułamkiem. Rozwiń kartę, jeśli chcesz odświeżyć kolejność działań na ułamkach.
tabs:
  - label: Przekształcanie 1 − a/b = η
    text: 'Jeśli znasz $\eta$ i chcesz wyznaczyć ułamek $\frac{T_{\text{chł}}}{T_{\text{grz}}}$, przenieś go na stronę przeciwną: $\frac{T_{\text{chł}}}{T_{\text{grz}}} = 1 - \eta$! Na przykład dla $\eta = 40\% = 0{,}40$ mamy $\frac{T_{\text{chł}}}{T_{\text{grz}}} = 0{,}60$, skąd $T_{\text{grz}} = \frac{T_{\text{chł}}}{0{,}60}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o kolejności działań i ułamkach
  - label: Zawsze w kelwinach!
    text: 'Przypomnienie: $T[\text{K}] = t[^\circ\text{C}] + 273{,}15$ (w zadaniach szkolnych często przyjmuje się $273$). Wstawienie stopni Celsjusza do $1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}$ dla $t_{\text{chł}} = 0\ ^\circ\text{C}$ dałoby absurdalną sprawność $100\%$!'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/gaz-doskonaly-teoria-kinetyczna-i-rownanie-clapeyrona
    linkLabel: Otwórz lekcję o skali bezwzględnej Kelvina
```

### Przykład 2: Elektrownia cieplna kontra idealny silnik Carnota

```derivation
prediction:
  question: 'Oba zbiorniki ogrzewasz o tyle samo kelwinów. Co dzieje się z graniczną sprawnością silnika Carnota?'
  choices:
    - label: 'Maleje'
      correct: true
      feedback: 'Zapisz $\eta_C = (T_{\text{grz}} - T_{\text{chł}})/T_{\text{grz}}$. Licznik się nie zmienił, a mianownik urósł. Temperatury zawsze podstawiaj w kelwinach.'
    - label: 'Pozostaje stała'
      correct: false
      feedback: 'Różnica temperatur się nie zmienia, ale sprawność to ułamek. Sprawdź też, jak zmieniła się temperatura grzejnika w mianowniku.'
title: 'Przykład 2: Elektrownia parowa a graniczna sprawność silnika Carnota'
intro: 'Blok energetyczny elektrowni cieplnej wytwarza moc elektryczną (użyteczną) $P_{\text{uż}} = 400\ \text{MW}$ ze sprawnością rzeczywistą $\eta_{\text{rzecz}} = 40\%$. Para wodna dopływająca z kotła do turbiny ma temperaturę $t_{\text{grz}} = 527\ ^\circ\text{C}$, a skraplacz oddaje ciepło wodzie chłodzącej o temperaturze $t_{\text{chł}} = 27\ ^\circ\text{C}$. Oblicz: a) maksymalną teoretyczną sprawność Carnota $\eta_C$ między tymi temperaturami, b) moc cieplną $P_{\text{pobr}}$ dostarczaną przez kocioł oraz moc cieplną $P_{\text{odd}}$ oddawaną przez chłodnie kominowe do otoczenia.'
parts:
  - label: 'a) Maksymalna sprawność Carnota między 527 °C i 27 °C'
    task: 't_{\text{grz}} = 527\ ^\circ\text{C},\; t_{\text{chł}} = 27\ ^\circ\text{C} \implies \eta_C =\;?'
    idea: 'Przeliczamy obie temperatury na kelwiny ($+273$) i podstawiamy do wzoru $\eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}$.'
    steps:
      - eq: '\begin{gathered}T_{\text{grz}} = 527 + 273 = 800\ \text{K}, \quad T_{\text{chł}} = 27 + 273 = 300\ \text{K} \\ \eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}\end{gathered}'
        op: 'Podstawiamy $T_{\text{chł}} = 300\ \text{K}$ oraz $T_{\text{grz}} = 800\ \text{K}$'
        why: 'W ilorazie kelwiny skracają się, dając bezwymiarowy ułamek.'
      - eq: '\eta_C = 1 - \frac{300\ \text{K}}{800\ \text{K}} = 1 - \frac{3}{8} = \frac{5}{8} = 0{,}625'
        op: 'Zamieniamy ułamek na procenty ($62{,}5\%$)'
        why: 'Nawet idealny bezstratny silnik Carnota w tych temperaturach nie przekroczyłby $62{,}5\%$! Rzeczywista sprawność $40\%$ spełnia więc warunek $\eta_{\text{rzecz}} < \eta_C$.'
    final: '\eta_C = 62{,}5\%'
  - label: 'b) Moc cieplna kotła i moc cieplna oddawana w chłodniach'
    task: 'P_{\text{uż}} = 400\ \text{MW},\; \eta_{\text{rzecz}} = 0{,}40 \implies P_{\text{pobr}},\; P_{\text{odd}} =\;?'
    idea: 'Ponieważ sprawność to także stosunek mocy $\eta = \frac{P_{\text{uż}}}{P_{\text{pobr}}}$, wyznaczamy $P_{\text{pobr}} = \frac{P_{\text{uż}}}{\eta_{\text{rzecz}}}$, a z zasady zachowania energii $P_{\text{odd}} = P_{\text{pobr}} - P_{\text{uż}}$.'
    steps:
      - eq: 'P_{\text{pobr}} = \frac{P_{\text{uż}}}{\eta_{\text{rzecz}}}'
        op: 'Podstawiamy $P_{\text{uż}} = 400\ \text{MW}$ i $\eta_{\text{rzecz}} = 0{,}40$'
        why: 'Sprawność jest bezwymiarowa, więc wynik dostajemy od razu w megawatach ($\text{MW}$).'
      - eq: '\begin{gathered}P_{\text{pobr}} = \frac{400\ \text{MW}}{0{,}40} = 1000\ \text{MW} \\ P_{\text{odd}} = P_{\text{pobr}} - P_{\text{uż}} = 1000\ \text{MW} - 400\ \text{MW}\end{gathered}'
        op: 'Wykonujemy odejmowanie $1000 - 400 = 600\ \text{MW}$'
        why: 'Z każdych $1000\ \text{MJ}$ ciepła spalanego paliwa na sekundę $400\ \text{MJ/s}$ trafia do sieci elektrycznej, a aż $600\ \text{MJ/s}$ musi zostać odprowadzone do otoczenia (lub wykorzystane jako ciepło systemowe w elektrociepłowni!).'
    final: 'P_{\text{pobr}} = 1000\ \text{MW}, \quad P_{\text{odd}} = 600\ \text{MW}'
result: 'Graniczna sprawność Carnota wynosi $62{,}5\%$. Aby blok o sprawności $40\%$ oddawał do sieci $400\ \text{MW}$ mocy elektrycznej, kocioł musi dostarczać $1000\ \text{MW}$ mocy cieplnej, z czego $600\ \text{MW}$ opuszcza skraplacz jako ciepło odpadowe.'
```

```scene
experiment: 'Porównaj dwa układy o podobnej różnicy temperatur. Oblicz, jaka część temperatury grzejnika przypada na tę różnicę.'
model: fizyka/granica-carnota
title: 'Ile z 1000 J może stać się pracą?'
caption: 'Grubości pasm odpowiadają energii w jednym cyklu. Grzejnik ma temperaturę T₁, chłodnica T₂. To granica dla idealnego silnika odwracalnego.'
height: 434
start: steps
controls:
  - { id: 'grzejnik', label: 'Grzejnik', type: 'slider', min: 500, max: 1000, step: 50, unit: 'K', value: 600 }
  - { id: 'chlodnica', label: 'Chłodnica', type: 'slider', min: 250, max: 400, step: 10, unit: 'K', value: 300 }
steps:
  - title: 'Połowa ciepła'
    text: 'Grzejnik ma temperaturę dwa razy wyższą w kelwinach. Ile energii musi odebrać chłodnica?'
    state: { grzejnik: 600, chlodnica: 300 }
  - title: 'Gorętszy grzejnik'
    text: 'Przy tej samej chłodnicy wzrost temperatury grzejnika zwiększa maksymalną sprawność. Może ona przekroczyć 50%.'
    state: { grzejnik: 900, chlodnica: 300 }
  - title: 'Inne temperatury, ten sam stosunek'
    text: 'Porównaj z pierwszym krokiem. Sprawność zależy od stosunku temperatur bezwzględnych.'
    state: { grzejnik: 800, chlodnica: 400 }
```

## Chłodziarka (lodówka) i pompa ciepła – silnik odwrócony

W silniku cieplnym ciepło przepływa z gorącego źródła do chłodnicy, a po drodze „odbieramy” jego część jako użyteczną pracę ($Q_{\text{pobr}} = W_{\text{uż}} + |Q_{\text{odd}}|$). Jeśli odwrócimy kierunek tego cyklu, dostaniemy urządzenie, które **zużywa pracę mechaniczną $W$** (zasilaną np. silnikiem elektrycznym sprężarki), aby **pobrać ciepło $Q_{\text{zimne}}$ ze zbiornika zimnego i oddać większe ciepło $Q_{\text{ciepłe}}$ do zbiornika ciepłego**:

$$
Q_{\text{ciepłe}} = Q_{\text{zimne}} + W
$$

Zależnie od tego, która strona tego obiegu jest dla nas użyteczna, to samo urządzenie nazywamy **lodówką (chłodziarką)** albo **pompą ciepła**! Prześledź oba tryby pracy w interaktywnych symulacjach poniżej.

```scene
experiment: 'Prześledź obieg od zimnej strony do gorącej. W którym miejscu energia jest dostarczana dzięki pracy sprężarki?'
model: fizyka/obieg-lodowki
title: Obieg czynnika w lodówce
caption: 'Pełne kropki – ciekły czynnik, puste kółka – gaz; niebieskie są zimne, pomarańczowe gorące. Grubość strzałek odpowiada ilości energii. Liczby energii są przykładowe: sprężarka o mocy $100\ \text{W}$ pracuje przez godzinę i przenosi dwa razy więcej ciepła, niż zużywa prądu.'
height: 470
start: steps
params: { tryb: lodowka, odtwarzaj: false }
controls:
  - id: tryb
    label: Lodówka
    type: choice
    value: lodowka
    options:
      - { value: lodowka, label: drzwi zamknięte }
      - { value: otwarta, label: drzwi otwarte }
  - { id: odtwarzaj, label: Obieg bez przerwy, type: toggle, value: false }
steps:
  - title: Zamknięta pętla
    text: 'Czynnik chłodniczy krąży w szczelnych rurkach. Lewa strona to wnętrze lodówki ($+4\ ^\circ\text{C}$), prawa – kuchnia ($+22\ ^\circ\text{C}$). Ten sam czynnik raz jest cieczą, raz gazem.'
    state: { tryb: lodowka }
  - title: 1. Parownik
    text: 'Pod niskim ciśnieniem ciekły czynnik wrze już w $-20\ ^\circ\text{C}$ – jest zimniejszy od jedzenia. Ciepło $Q_{\text{zimne}}$ płynie więc samo z wnętrza lodówki do czynnika, a ciecz zamienia się w gaz.'
    focus: parownik
    state: { tryb: lodowka }
  - title: 2. Sprężarka
    text: 'Zasilana prądem sprężarka wykonuje pracę $W$: ściska gaz. Jego ciśnienie i temperatura rosną do ok. $+50\ ^\circ\text{C}$.'
    focus: sprezarka
    state: { tryb: lodowka }
  - title: 3. Skraplacz
    text: 'Gorący gaz jest cieplejszy od powietrza w kuchni, więc oddaje mu ciepło $Q_{\text{ciepłe}}$ i skrapla się w ciecz. To dlatego kratka z tyłu lodówki jest ciepła.'
    focus: skraplacz
    state: { tryb: lodowka }
  - title: 4. Zawór rozprężny
    text: 'Ciecz przeciska się przez wąską rurkę do obszaru niskiego ciśnienia, gwałtownie się ochładza i wraca do parownika. Obieg się zamyka.'
    focus: zawor
    state: { tryb: lodowka }
  - title: Bilans energii
    text: 'Do czynnika wpływa ciepło z wnętrza i praca sprężarki, a wszystko wypływa przez skraplacz: $Q_{\text{zimne}} + W = Q_{\text{ciepłe}}$. Pasek ciepłego ciepła jest równy sumie dwóch pozostałych.'
    state: { tryb: lodowka }
  - title: Drzwi otwarte
    text: 'Teraz parownik zabiera ciepło z powietrza **kuchni**, a skraplacz oddaje do tej samej kuchni więcej – o pracę $W$. Netto kuchnia zyskuje energię: otwarta lodówka działa jak grzejnik.'
    state: { tryb: otwarta }
parts:
  - id: parownik
    name: Parownik
    text: 'Rurki we wnętrzu lodówki. Czynnik wrze tu pod niskim ciśnieniem w ok. $-20\ ^\circ\text{C}$ i pobiera ciepło $Q_{\text{zimne}}$.'
  - id: sprezarka
    name: Sprężarka
    text: 'Silnik zasilany prądem ściska gazowy czynnik – jego ciśnienie i temperatura rosną.'
  - id: skraplacz
    name: Skraplacz
    text: 'Kratka z tyłu lodówki. Gorący gaz oddaje ciepło $Q_{\text{ciepłe}}$ do kuchni i skrapla się.'
  - id: zawor
    name: Zawór rozprężny
    text: 'Wąskie przewężenie (rurka kapilarna). Za nim ciśnienie spada, a czynnik gwałtownie się ochładza.'
  - id: czynnik
    name: Czynnik chłodniczy
    text: 'Krąży w zamkniętej pętli. Po lewej stronie (niskie ciśnienie) jest zimny, po prawej (wysokie ciśnienie) gorący.'
  - id: q-zimne
    name: Ciepło pobrane Q zimne
    text: 'Ciepło płynie z cieplejszego wnętrza do zimniejszego czynnika – zupełnie samo, bez łamania żadnych praw.'
  - id: q-cieple
    name: Ciepło oddane Q ciepłe
    text: 'Ciepło płynie z gorącego czynnika do chłodniejszej kuchni. Jest go więcej niż Q zimne – o pracę sprężarki.'
  - id: praca
    name: Praca sprężarki W
    text: 'Energia elektryczna z gniazdka. Bez niej czynnik nie wróciłby na stronę wysokiego ciśnienia.'
  - id: bilans
    name: Bilans energii
    text: '$Q_{\text{zimne}} + W = Q_{\text{ciepłe}}$ – zasada zachowania energii.'
```

A teraz odwróćmy zastosowanie: wystawiamy zimny parownik na dwór (lub zakopujemy rurki w gruncie), a ciepły skraplacz przenosimy do instalacji grzewczej wewnątrz domu – powstaje **pompa ciepła**!

```scene
experiment: 'Przy większej różnicy temperatur porównaj potrzebną pracę i ilość przenoszonego ciepła. Co zmienia koszt ogrzewania?'
model: fizyka/obieg-lodowki
title: Pompa ciepła zimą
caption: 'Ten sam obieg co w lodówce: parownik stoi na zewnątrz, skraplacz grzeje wodę w podłogówce ($35\ ^\circ\text{C}$). Model uproszczony – COP przyjęto jako połowę wartości dla maszyny idealnej; prawdziwe pompy mają trochę inne liczby.'
height: 470
start: steps
params: { tryb: pompa, tZew: 0, odtwarzaj: false }
controls:
  - { id: tZew, label: Temperatura na zewnątrz, type: slider, min: -20, max: 15, step: 1, value: 0, unit: "°C" }
  - { id: odtwarzaj, label: Obieg bez przerwy, type: toggle, value: false }
steps:
  - title: Lodówka odwrócona
    text: 'Zimny **parownik** stoi teraz na dworze, a gorący **skraplacz** – w domu. Na dworze jest $0\ ^\circ\text{C}$, ale czynnik w parowniku jest jeszcze zimniejszy, więc ciepło z powietrza i tak do niego płynie.'
    state: { tZew: 0 }
  - title: Bilans na 1 kWh prądu
    text: 'Za $1\ \text{kWh}$ prądu sprężarka „przepompowuje” do domu ok. $2{,}3\ \text{kWh}$ ciepła z powietrza. Razem dom dostaje ok. $3{,}3\ \text{kWh}$ – zasada zachowania energii jest spełniona.'
    focus: bilans
    state: { tZew: 0 }
  - title: Współczynnik COP
    text: '$\text{COP} = \frac{Q_{\text{ciepłe}}}{W}$ mówi, ile kWh ciepła daje $1\ \text{kWh}$ prądu. Zwykły grzejnik elektryczny ma „COP” równe $1$.'
    state: { tZew: 0 }
  - title: Siarczysty mróz
    text: 'Przy $-20\ ^\circ\text{C}$ ciepło trzeba „przepchnąć” pod dużo wyższą górkę – COP spada do ok. $2{,}3$. Pompa wciąż jest ponad dwa razy lepsza od grzejnika, ale zużywa więcej prądu.'
    state: { tZew: -20 }
  - title: Łagodna zima
    text: 'Przy $+7\ ^\circ\text{C}$ różnica temperatur jest mniejsza i COP rośnie do ok. $3{,}8$.'
    state: { tZew: 7 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak temperatury na zewnątrz. Jak zmienia się COP, gdy robi się coraz zimniej? Dlaczego pompy gruntowe (grunt ma cały rok ok. $+8\ ^\circ\text{C}$) lepiej znoszą mrozy?'
    state: { tZew: -5 }
parts:
  - id: parownik
    name: Parownik na zewnątrz
    text: 'Czynnik wrze w temperaturze niższej niż powietrze na dworze, więc pobiera z niego ciepło nawet przy mrozie.'
  - id: skraplacz
    name: Skraplacz w domu
    text: 'Oddaje ciepło wodzie w ogrzewaniu podłogowym lub grzejnikach.'
  - id: sprezarka
    name: Sprężarka
    text: 'Zużywa prąd. Im większa różnica temperatur między dworem a domem, tym więcej pracy na każdą kWh ciepła.'
  - id: q-zimne
    name: Ciepło z otoczenia
    text: 'Energia wewnętrzna powietrza na zewnątrz – pompa jej nie tworzy, tylko przenosi do domu.'
  - id: q-cieple
    name: Ciepło do domu
    text: 'Suma ciepła z zewnątrz i pracy sprężarki.'
  - id: bilans
    name: Bilans i COP
    text: '$Q_{\text{ciepłe}} = Q_{\text{zimne}} + W$ oraz $\text{COP} = \frac{Q_{\text{ciepłe}}}{W}$.'
```

Dlaczego współczynnik efektywności pompy ciepła $\text{COP} = \frac{Q_{\text{ciepłe}}}{W}$ jest większy od $1$ (np. $3{,}5$, czyli $350\%$) i **wcale nie łamie zasady zachowania energii**? Ponieważ $\text{COP}$ nie jest sprawnością zamiany jednej energii w drugą – pompa **nie wytwarza** dodatkowej energii z niczego, lecz za cenę $1\ \text{kWh}$ pracy sprężarki **przenosi** $2{,}5\ \text{kWh}$ istniejącej energii wewnętrznej z gruntu lub powietrza zewnętrznego do domu ($Q_{\text{ciepłe}} = Q_{\text{zimne}} + W = 2{,}5 + 1 = 3{,}5\ \text{kWh}$)!

### Przykład 3: Bilans energetyczny pompy ciepła ogrzewającej dom

```derivation
title: 'Przykład 3: Energia elektryczna i ciepło z gruntu dla pompy ciepła o COP = 3,5'
intro: 'Gruntowa pompa ciepła o współczynniku efektywności $\text{COP} = 3{,}5$ dostarcza do instalacji grzewczej domu w ciągu doby ciepło $Q_{\text{ciepłe}} = 70\ \text{kWh}$. Oblicz: a) energię elektryczną (pracę sprężarki) $W$ pobraną z sieci w ciągu tej doby (w $\text{kWh}$ i w $\text{MJ}$), b) ilość ciepła $Q_{\text{zimne}}$ pobraną w tym czasie z gruntu (w $\text{kWh}$ i w $\text{MJ}$).'
parts:
  - label: 'a) Praca sprężarki W (energia elektryczna)'
    task: 'Q_{\text{ciepłe}} = 70\ \text{kWh},\; \text{COP} = 3{,}5 \implies W =\;?'
    idea: 'Przekształcamy definicję $\text{COP} = \frac{Q_{\text{ciepłe}}}{W}$ względem $W$, a następnie przeliczamy kilowatogodziny na megadżule ($1\ \text{kWh} = 3{,}6\ \text{MJ}$).'
    steps:
      - eq: '\text{COP} = \frac{Q_{\text{ciepłe}}}{W} \implies W = \frac{Q_{\text{ciepłe}}}{\text{COP}}'
        op: 'Podstawiamy $Q_{\text{ciepłe}} = 70\ \text{kWh}$ oraz $\text{COP} = 3{,}5$'
        why: 'Współczynnik $\text{COP}$ jest bezwymiarowy, więc $W$ dostajemy najpierw w $\text{kWh}$.'
      - eq: 'W = \frac{70\ \text{kWh}}{3{,}5} = 20\ \text{kWh}'
        op: 'Przeliczamy $20\ \text{kWh}$ na megadżule, mnożąc przez $3{,}6\ \text{MJ/kWh}$'
        why: 'Ponieważ $1\ \text{kWh} = 1000\ \text{W} \cdot 3600\ \text{s} = 3{,}6 \cdot 10^6\ \text{J} = 3{,}6\ \text{MJ}$.'
      - eq: 'W = 20\ \text{kWh} \cdot 3{,}6\ \text{MJ/kWh}'
        op: 'Wykonujemy mnożenie $20 \cdot 3{,}6 = 72$ i zestawiamy wynik w obu jednostkach'
        why: 'Zwykły grzejnik elektryczny zużyłby na te same $70\ \text{kWh}$ ciepła dokładnie $70\ \text{kWh}$ prądu – $3{,}5$ razy więcej!'
    final: 'W = 20\ \text{kWh} = 72\ \text{MJ}'
  - label: 'b) Ciepło pobrane z gruntu Q_zimne'
    task: 'Q_{\text{ciepłe}} = 70\ \text{kWh},\; W = 20\ \text{kWh} \implies Q_{\text{zimne}} =\;?'
    idea: 'Z zasady zachowania energii dla cyklu pompy ciepła $Q_{\text{ciepłe}} = Q_{\text{zimne}} + W$ wyznaczamy $Q_{\text{zimne}} = Q_{\text{ciepłe}} - W$.'
    steps:
      - eq: 'Q_{\text{zimne}} = Q_{\text{ciepłe}} - W = 70\ \text{kWh} - 20\ \text{kWh} = 50\ \text{kWh}'
        op: 'Przeliczamy $50\ \text{kWh}$ na megadżule, mnożąc przez $3{,}6\ \text{MJ/kWh}$'
        why: 'Sprawdzenie bilansu w megadżulach: $Q_{\text{ciepłe}} = 70 \cdot 3{,}6 = 252\ \text{MJ}$, a $Q_{\text{zimne}} + W = 180\ \text{MJ} + 72\ \text{MJ} = 252\ \text{MJ}$!'
      - eq: 'Q_{\text{zimne}} = 50\ \text{kWh} \cdot 3{,}6\ \text{MJ/kWh}'
        op: 'Wykonujemy mnożenie $50 \cdot 3{,}6 = 180$ i zapisujemy wynik w obu jednostkach'
        why: 'Ponad $71\%$ ciepła ogrzewającego dom pochodzi bezpośrednio z gruntu!'
    final: 'Q_{\text{zimne}} = 50\ \text{kWh} = 180\ \text{MJ}'
result: 'W ciągu doby pompa zużyła $20\ \text{kWh}$ ($72\ \text{MJ}$) prądu i przepompowała do domu $50\ \text{kWh}$ ($180\ \text{MJ}$) ciepła z gruntu, dostarczając łącznie $70\ \text{kWh}$ ($252\ \text{MJ}$) ciepła grzewczego.'
```

## Druga zasada termodynamiki i nieodwracalność procesów (strzałka czasu)

Pierwsza zasada termodynamiki pilnuje wyłącznie **rachunku księgowego energii**: mówi, że suma energii musi się zgadzać. Nie zabrania jednak rzeczy, których **nigdy w życiu nie zobaczysz**:
- stojący na stole kubek letniej herbaty nigdy nie rozdzieli się samoczynnie na wrzątek przy krawędzi i kostkę lodu w środku, choć suma energii byłaby dokładnie taka sama;
- hamujący samochód zamienia energię kinetyczną w ciepło tarcz hamulcowych, ale gorące tarcze nigdy nie ochłodzą się same z siebie, by rozpędzić stojące auto;
- perfumy rozpylone w jednym rogu pokoju nigdy nie zbiorą się z powrotem w otwartym flakonie.

Kierunek wszystkich naturalnych procesów w przyrodzie – tak zwaną **termodynamiczną strzałkę czasu** – wyznacza **druga zasada termodynamiki**.

```callout
kind: definicja
title: Dwa równoważne sformułowania drugiej zasady termodynamiki
text: |
  1. **Sformułowanie Clausiusa (o kierunku przepływu ciepła):**
     Ciepło **nie może samorzutnie** (bez wykonania pracy z zewnątrz) przepływać od ciała o niższej temperaturze do ciała o wyższej temperaturze.

  2. **Sformułowanie Kelvina–Plancka (o niemożliwości perpetuum mobile II rodzaju):**
     Nie można zbudować cyklicznie działającego silnika cieplnego, którego jedynym skutkiem byłoby pobieranie ciepła z jednego źródła (np. z oceanu) i zamienianie go w **100%** w pracę mechaniczną. Każdy silnik cykliczny musi mieć chłodnicę i oddawać jej część ciepła ($|Q_{\text{odd}}| > 0 \implies \eta < 100\%$).

  Oba sformułowania są ściśle równoważne – gdyby udało się złamać jedno z nich, dałoby się natychmiast złamać również drugie!
```

### Procesy odwracalne i nieodwracalne

- **Proces odwracalny** to wyidealizowana granica (tak jak brak tarcia w mechanice): proces przebiegający nieskończenie powoli (kwazistatycznie) przez stany równowagi, bez tarcia i bez skokowych różnic temperatur, który można cofnąć dokładnie tą samą drogą bez pozostawienia najmniejszego śladu w otoczeniu. Przykładem jest teoretyczny cykl Carnota.
- **Procesy nieodwracalne** to **wszystkie realne procesy makroskopowe w przyrodzie**: wyrównywanie się temperatur ciał w kontakcie, dyfuzja i mieszanie gazów lub cieczy, tarcie i opór powietrza zamieniające energię mechaniczną w ciepło, gwałtowne rozprężanie gazu do próżni. Mikroskopowo nieodwracalność wynika ze statystyki ogromnych liczb: stanów nieuporządkowanych (np. wymieszanych cząsteczek albo wyrównanej temperatury) jest niewyobrażalnie więcej niż stanów uporządkowanych, więc układ samorzutnie zmierza ku stanowi bardziej prawdopodobnemu (większego nieuporządkowania – większej entropii).

## Zadania do samodzielnej próby

Rozwiąż trzy zadania samodzielnie. W pierwszym wyznaczysz pracę, sprawność i moc silnika, w drugim przekształcisz wzór Carnota w kelwinach, a w trzecim przećwiczysz 4-krokowy algorytm na nowym prostokątnym cyklu!

```reveal
title: 'Zadanie 1: Bilans energii, sprawność i moc silnika cieplnego'
prompt: 'Silnik spalinowy w każdym cyklu pracy pobiera ze spalania paliwa ciepło $Q_{\text{pobr}} = 2{,}50\ \text{kJ}$ i oddaje do układu chłodzenia oraz spalin ciepło $|Q_{\text{odd}}| = 1{,}60\ \text{kJ}$. Silnik wykonuje $f = 20$ pełnych cykli na sekundę. Oblicz: a) pracę użyteczną $W_{\text{uż}}$ w jednym cyklu i sprawność $\eta$ silnika, b) moc użyteczną $P_{\text{uż}}$ tego silnika.'
hint: 'W jednym cyklu $W_{\text{uż}} = Q_{\text{pobr}} - |Q_{\text{odd}}|$, a sprawność to $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}}$. Moc to praca w jednym cyklu pomnożona przez liczbę cykli w jednej sekundzie ($P_{\text{uż}} = W_{\text{uż}} \cdot f$)!'
parts:
  - label: 'a) Praca użyteczna w cyklu i sprawność silnika'
    task: 'Q_{\text{pobr}} = 2{,}50\ \text{kJ},\; |Q_{\text{odd}}| = 1{,}60\ \text{kJ} \implies W_{\text{uż}},\; \eta =\;?'
    idea: 'Z bilansu cyklu ($\Delta U_{\text{cykl}} = 0$) odejmujemy oddane ciepło od pobranego, a następnie dzielimy pracę przez ciepło pobrane.'
    steps:
      - eq: 'W_{\text{uż}} = Q_{\text{pobr}} - |Q_{\text{odd}}| = 2{,}50\ \text{kJ} - 1{,}60\ \text{kJ} = 0{,}90\ \text{kJ}'
        op: 'Obliczamy sprawność ze wzoru $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}}$'
        why: 'Kilodżule skracają się w ułamku, dając bezwymiarową sprawność.'
      - eq: '\eta = \frac{0{,}90\ \text{kJ}}{2{,}50\ \text{kJ}} = \frac{9}{25} = 0{,}36'
        op: 'Wyrażamy sprawność w procentach oraz pracę użyteczną w dżulach'
        why: 'Typowa sprawność dobrego współczesnego silnika spalinowego wynosi właśnie ok. $35$–$40\%$.'
    final: 'W_{\text{uż}} = 0{,}90\ \text{kJ} = 900\ \text{J}, \quad \eta = 36\%'
  - label: 'b) Moc użyteczna silnika przy 20 cyklach na sekundę'
    task: 'W_{\text{uż}} = 900\ \text{J},\; f = 20\ \text{s}^{-1} \implies P_{\text{uż}} =\;?'
    idea: 'W czasie $1\ \text{s}$ silnik wykonuje $20$ cykli, więc całkowita praca w sekundzie (moc) wynosi $P_{\text{uż}} = W_{\text{uż}} \cdot f$.'
    steps:
      - eq: 'P_{\text{uż}} = W_{\text{uż}} \cdot f = 900\ \text{J} \cdot 20\ \text{s}^{-1}'
        op: 'Mnożymy $900 \cdot 20 = 18\,000\ \text{W}$ i zamieniamy waty na kilowaty'
        why: 'Jednostka $\text{J}\cdot\text{s}^{-1} = \text{W}$ (wat).'
    final: 'P_{\text{uż}} = 18\,000\ \text{W} = 18\ \text{kW}'
result: 'Silnik wykonuje $900\ \text{J}$ pracy użytecznej w każdym cyklu, ma sprawność $36\%$ i rozwija moc użyteczną $18\ \text{kW}$.'
```

```reveal
title: 'Zadanie 2: Wyznaczanie temperatury grzejnicy z granicznej sprawności Carnota'
prompt: 'Idealny silnik Carnota oddaje ciepło do chłodnicy o temperaturze $t_{\text{chł}} = 27\ ^\circ\text{C}$ i osiąga sprawność $\eta_1 = 40\%$. Oblicz: a) temperaturę grzejnicy $T_{\text{grz}, 1}$ (w kelwinach i stopniach Celsjusza), b) nową sprawność $\eta_2$ tego silnika, jeśli temperaturę grzejnicy podniesiemy o $100\ \text{K}$ przy niezmienionej temperaturze chłodnicy.'
hint: 'Zamień $t_{\text{chł}} = 27\ ^\circ\text{C}$ na kelwiny ($300\ \text{K}$)! Ze wzoru $\eta_1 = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}, 1}}$ wyznacz najpierw $\frac{T_{\text{chł}}}{T_{\text{grz}, 1}} = 1 - \eta_1 = 0{,}60$.'
parts:
  - label: 'a) Temperatura grzejnicy T_grz,1'
    task: 'T_{\text{chł}} = 300\ \text{K},\; \eta_1 = 0{,}40 \implies T_{\text{grz}, 1} =\;?'
    idea: 'Przekształcamy wzór Carnota na literach: $T_{\text{grz}, 1} = \frac{T_{\text{chł}}}{1 - \eta_1}$.'
    steps:
      - eq: '\eta_1 = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}, 1}} \implies \frac{T_{\text{chł}}}{T_{\text{grz}, 1}} = 1 - \eta_1'
        op: 'Wyznaczamy $T_{\text{grz}, 1}$ i podstawiamy $T_{\text{chł}} = 27 + 273 = 300\ \text{K}$ oraz $1 - \eta_1 = 0{,}60$'
        why: 'Sprawdzamy jednostki: kelwiny dzielone przez liczbę bezwymiarową dają kelwiny.'
      - eq: 'T_{\text{grz}, 1} = \frac{300\ \text{K}}{0{,}60} = 500\ \text{K}'
        op: 'Przeliczamy $500\ \text{K}$ na stopnie Celsjusza, odejmując $273$'
        why: 'Mamy $t_{\text{grz}, 1} = 500 - 273 = 227\ ^\circ\text{C}$.'
    final: 'T_{\text{grz}, 1} = 500\ \text{K}\; (227\ ^\circ\text{C})'
  - label: 'b) Nowa sprawność po ogrzaniu grzejnicy o 100 K'
    task: 'T_{\text{grz}, 2} = 600\ \text{K},\; T_{\text{chł}} = 300\ \text{K} \implies \eta_2 =\;?'
    idea: 'Podstawiamy $T_{\text{grz}, 2} = 500\ \text{K} + 100\ \text{K} = 600\ \text{K}$ do wzoru Carnota.'
    steps:
      - eq: '\eta_2 = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}, 2}} = 1 - \frac{300\ \text{K}}{600\ \text{K}}'
        op: 'Obliczamy $1 - 0{,}50 = 0{,}50 = 50\%$'
        why: 'Podniesienie temperatury grzejnicy z $500\ \text{K}$ do $600\ \text{K}$ zwiększyło sprawność o $10$ punktów procentowych (z $40\%$ do $50\%$).'
    final: '\eta_2 = 50\%'
result: 'Początkowa temperatura grzejnicy wynosi $500\ \text{K}$ ($227\ ^\circ\text{C}$). Po jej podniesieniu o $100\ \text{K}$ (do $600\ \text{K}$) sprawność wzrasta do $50\%$.'
```

```reveal
title: 'Zadanie 3: Samodzielny trening algorytmu – prostokątny cykl (p₀ → 2p₀, V₀ → 3V₀)'
prompt: 'Silnik z gazem doskonałym jednoatomowym pracuje w cyklu prostokątnym obieganym zgodnie z ruchem wskazówek zegara na wykresie $p(V)$: $A(p_0, V_0) \to B(2p_0, V_0) \to C(2p_0, 3V_0) \to D(p_0, 3V_0) \to A(p_0, V_0)$. Oblicz pracę użyteczną $W_{\text{uż}}$, ciepło pobrane $Q_{\text{pobr}}$ (wyrażone przez $p_0 V_0$) oraz sprawność $\eta$ tego silnika.'
hint: 'Wyznacz pole prostokąta $W_{\text{uż}} = (2p_0 - p_0)(3V_0 - V_0)$. Ciepło jest pobierane na boku $A \to B$ (izochora w górę) oraz $B \to C$ (izobara w prawo). Użyj $\Delta U = \frac{3}{2}\Delta(pV)$ oraz $Q = \Delta U + W_{\text{gazu}}$!'
idea: 'Wyznaczamy $W_{\text{uż}}$ jako pole pętli, sprawdzamy znaki $Q_i$ na wszystkich czterech bokach, sumujemy wyłącznie dodatnie $Q_{AB} + Q_{BC}$ jako $Q_{\text{pobr}}$ i obliczamy $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}}$.'
steps:
  - label: 'Praca użyteczna z pola prostokąta'
    eq: 'W_{\text{uż}} = (2p_0 - p_0)(3V_0 - V_0) = p_0 \cdot 2V_0 = 2 p_0 V_0'
    op: 'Obliczamy $\Delta U$, $W_{\text{gazu}}$ i $Q$ na etapach ogrzewania ($A \to B$ oraz $B \to C$)'
    why: 'Na tych dwóch odcinkach rośnie iloczyn $pV$ (od $p_0 V_0$ przez $2p_0 V_0$ do $6p_0 V_0$), a objętość nie maleje, więc $Q_i > 0$.'
  - eq: '\begin{gathered}A \to B:\; W_{\text{gazu}, AB} = 0,\quad \Delta U_{AB} = \frac{3}{2}(2 - 1)p_0 V_0 = +1{,}5 p_0 V_0 \\ Q_{AB} = \Delta U_{AB} + W_{\text{gazu}, AB} = +1{,}5 p_0 V_0 > 0 \\ B \to C:\; W_{\text{gazu}, BC} = 2p_0(3V_0 - V_0) = +4 p_0 V_0 \\ \Delta U_{BC} = \frac{3}{2}(6 - 2)p_0 V_0 = +6 p_0 V_0 \implies Q_{BC} = +10 p_0 V_0 > 0\end{gathered}'
    op: 'Sprawdzamy znaki ciepła na pozostałych dwóch bokach ($C \to D$ oraz $D \to A$)'
    why: 'Weryfikacja wszystkich czterech boków pozwala potwierdzić sumę kontrolną $\sum Q_i = W_{\text{uż}}$.'
  - eq: '\begin{gathered}C \to D:\; W_{\text{gazu}, CD} = 0,\quad \Delta U_{CD} = \frac{3}{2}(3 - 6)p_0 V_0 = -4{,}5 p_0 V_0 \\ Q_{CD} = \Delta U_{CD} + W_{\text{gazu}, CD} = -4{,}5 p_0 V_0 < 0 \\ D \to A:\; W_{\text{gazu}, DA} = p_0(V_0 - 3V_0) = -2 p_0 V_0 \\ \Delta U_{DA} = \frac{3}{2}(1 - 3)p_0 V_0 = -3 p_0 V_0 \implies Q_{DA} = -5 p_0 V_0 < 0\end{gathered}'
    op: 'Sumujemy wyłącznie dodatnie ciepła jako $Q_{\text{pobr}}$ i obliczamy $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}}$'
    why: 'Kontrola: $Q_{\text{pobr}} = 1{,}5 + 10 = 11{,}5 p_0 V_0$, $|Q_{\text{odd}}| = 4{,}5 + 5 = 9{,}5 p_0 V_0$, różnica $11{,}5 - 9{,}5 = 2 p_0 V_0 = W_{\text{uż}}$ – rachunki są bezbłędne!'
  - eq: '\begin{gathered}Q_{\text{pobr}} = 11{,}5 p_0 V_0 = \frac{23}{2} p_0 V_0 \\ \eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}} = \frac{2 p_0 V_0}{\frac{23}{2} p_0 V_0} = \frac{4}{23}\end{gathered}'
    op: 'Obliczamy wartość przybliżoną $\frac{4}{23} \approx 0{,}1739$ i wyrażamy w procentach'
    why: 'Czynnik $p_0 V_0$ skraca się całkowicie.'
final: 'W_{\text{uż}} = 2 p_0 V_0,\quad Q_{\text{pobr}} = 11{,}5 p_0 V_0,\quad \eta = \frac{4}{23} \approx 17{,}4\%'
result: 'Sprawność silnika w tym cyklu wynosi $\frac{4}{23} \approx 17{,}4\%$ (przy pracy użytecznej $2 p_0 V_0$ i pobranym cieple $11{,}5 p_0 V_0$).'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie analizujesz cykle, sprawność, pompy ciepła i II zasadę termodynamiki
questions:
  - question: 'Zamknięta pętla cyklu gazu doskonałego na standardowym wykresie $p(V)$ (z ciśnieniem $p$ na osi pionowej i objętością $V$ na osi poziomej) ma pole $600\ \text{J}$ i jest obiegana **przeciwnie** do ruchu wskazówek zegara. Jaką maszynę opisuje ten cykl i ile wynosi zmiana energii wewnętrznej gazu $\Delta U_{\text{cykl}}$ po jednym pełnym obiegu?'
    options:
      - text: 'Silnik cieplny; $\Delta U_{\text{cykl}} = +600\ \text{J}$'
        feedback: 'W każdym cyklu zamkniętym gaz wraca do stanu początkowego, więc $\Delta U_{\text{cykl}} = 0$! Ponadto obieg przeciwny do zegara nie jest silnikiem.'
      - text: 'Chłodziarkę lub pompę ciepła; $\Delta U_{\text{cykl}} = 0$'
        correct: true
      - text: 'Silnik cieplny; $\Delta U_{\text{cykl}} = 0$'
        feedback: 'Obieg przeciwny do ruchu wskazówek zegara oznacza, że gaz rozpręża się pod niższym ciśnieniem, a sprężany jest pod wyższym – to otoczenie wykonuje nad nim dodatnią pracę ($W_{\text{zewn}} = +600\ \text{J}$), czyli to chłodziarka/pompa ciepła!'
      - text: 'Chłodziarkę lub pompę ciepła; $\Delta U_{\text{cykl}} = -600\ \text{J}$'
        feedback: 'Ponieważ stan końcowy pokrywa się ze stanem początkowym, energia wewnętrzna po pełnym cyklu wraca do wartości startowej ($\Delta U_{\text{cykl}} = 0$).'
    explanation: 'W każdym cyklu zamkniętym $\Delta U_{\text{cykl}} = 0$. Kierunek przeciwny do ruchu wskazówek zegara na $p(V)$ oznacza dodatnią pracę sił zewnętrznych nad gazem ($W_{\text{zewn}} = +600\ \text{J}$), co charakteryzuje chłodziarkę lub pompę ciepła.'
  - question: 'Co się stanie ze średnią temperaturą powietrza w szczelnie zamkniętej, zaizolowanej cieplnie kuchni, jeśli zostawimy w niej włączoną lodówkę z szeroko otwartymi drzwiami?'
    options:
      - text: 'Temperatura w kuchni spadnie, bo lodówka chłodzi powietrze wokół siebie'
        feedback: 'Parownik faktycznie zabiera ciepło $Q_{\text{zimne}}$ z powietrza kuchni, ale skraplacz z tyłu tej samej lodówki oddaje do kuchni WIĘCEJ ciepła: $Q_{\text{ciepłe}} = Q_{\text{zimne}} + W$!'
      - text: 'Temperatura w kuchni nie zmieni się, bo chłodzenie z przodu i grzanie z tyłu dokładnie się znoszą'
        feedback: 'Nie znoszą się! Sprężarka pobiera energię elektryczną $W$ z gniazdka i ta dodatkowa energia trafia ostatecznie jako ciepło do kuchni.'
      - text: 'Temperatura w kuchni najpierw spadnie, a potem wróci do początkowej'
        feedback: 'Od samego początku bilans netto energii dopływającej do kuchni jest dodatni i równy mocy elektrycznej sprężarki!'
      - text: 'Temperatura w kuchni wzrośnie, ponieważ cała energia elektryczna pobierana przez sprężarkę zamienia się ostatecznie w ciepło w pokoju'
        correct: true
    explanation: 'W zamkniętym pomieszczeniu parownik pobiera $Q_{\text{zimne}}$ z kuchni, a skraplacz oddaje do tej samej kuchni $Q_{\text{ciepłe}} = Q_{\text{zimne}} + W$. Bilans netto dla powietrza w kuchni wynosi $+W > 0$, więc otwarta lodówka działa jak grzejnik elektryczny o mocy sprężarki!'
  - question: 'Pompa ciepła ma współczynnik efektywności $\text{COP} = 4{,}0$. Czy oznacza to, że pompa łamie zasadę zachowania energii (wytwarzając cztery razy więcej energii, niż pobiera)?'
    options:
      - text: 'Nie – pompa pobiera $1$ część energii elektrycznej i przepompowuje $3$ części ciepła z chłodniejszego otoczenia, oddając w domu sumę $4$ części'
        correct: true
      - text: 'Tak – dlatego pompy ciepła działają tylko powyżej $0\ ^\circ\text{C}$'
        feedback: 'Żadne urządzenie nie może złamać zasady zachowania energii, a pompy ciepła potrafią pobierać ciepło z powietrza nawet przy $-20\ ^\circ\text{C}$!'
      - text: 'Nie – ponieważ $\text{COP} = 4{,}0$ oznacza sprawność równą $\frac{1}{4} = 25\%$'
        feedback: '$\text{COP} = \frac{Q_{\text{ciepłe}}}{W} = 4{,}0$ oznacza dosłownie $4\ \text{kWh}$ ciepła dostarczonego do domu na każdą $1\ \text{kWh}$ zużytego prądu.'
      - text: 'Nie – brakujące $3$ części energii pochodzą z rozpadu jądrowego czynnika chłodniczego'
        feedback: 'W pompie ciepła nie zachodzą żadne reakcje jądrowe ani chemiczne – czynnik wyłącznie krąży w zamkniętej pętli i przenosi ciepło z otoczenia.'
    explanation: 'Zasada zachowania energii ma postać $Q_{\text{ciepłe}} = Q_{\text{zimne}} + W$. Gdy $\text{COP} = \frac{Q_{\text{ciepłe}}}{W} = 4{,}0$, to $Q_{\text{zimne}} = 3W$: pompa nie tworzy energii, lecz przenosi ją z gruntu lub powietrza na zewnątrz.'
  - question: 'Która z poniższych zmian najbardziej zwiększy sprawność idealnego silnika Carnota pracującego między $T_{\text{grz}} = 600\ \text{K}$ a $T_{\text{chł}} = 300\ \text{K}$?'
    options:
      - text: 'Podniesienie temperatury grzejnicy o $60\ \text{K}$ (do $660\ \text{K}$) przy stałej $T_{\text{chł}} = 300\ \text{K}$'
        feedback: 'Policzmy: $\eta_A = 1 - \frac{300}{660} = 1 - 0{,}455 = 54{,}5\%$. Sprawdź, co da obniżenie temperatury chłodnicy o te same $60\ \text{K}$!'
      - text: 'Podniesienie obu temperatur jednocześnie o $60\ \text{K}$'
        feedback: 'Wtedy $\eta = 1 - \frac{360}{660} \approx 45{,}5\%$ – sprawność nawet SPADNIE (z $50\%$ do $45{,}5\%$)!'
      - text: 'Obniżenie temperatury chłodnicy o $60\ \text{K}$ (do $240\ \text{K}$) przy stałej $T_{\text{grz}} = 600\ \text{K}$'
        correct: true
      - text: 'Podniesienie temperatury grzejnicy o $60\ \text{K}$ i obniżenie chłodnicy o $60\ \text{K}$ dadzą identyczny wzrost sprawności'
        feedback: 'Porównaj ułamki: $1 - \frac{300}{660} \approx 54{,}5\%$, natomiast $1 - \frac{240}{600} = 60{,}0\%$ – obniżenie chłodnicy o tyle samo kelwinów daje wyraźnie większy zysk!'
    explanation: 'Wyjściowa sprawność to $1 - \frac{300}{600} = 50\%$. Podniesienie $T_{\text{grz}}$ o $60\ \text{K}$ daje $1 - \frac{300}{660} \approx 54{,}5\%$, natomiast obniżenie $T_{\text{chł}}$ o $60\ \text{K}$ daje $1 - \frac{240}{600} = 60{,}0\%$!'
  - question: 'Dlaczego statek nie może płynąć przez ocean, pobierając ciepło z wody morskiej, zamieniając je w 100% na pracę śruby napędowej i wyrzucając za burtę bloki lodu (mimo że nie łamałoby to zasady zachowania energii)?'
    options:
      - text: 'Ponieważ woda morska ma zbyt małe ciepło właściwe'
        feedback: 'Woda ma wręcz rekordowo duże ciepło właściwe i ogromne zasoby energii wewnętrznej – przeszkodą nie jest brak energii!'
      - text: 'Ponieważ zakazuje tego II zasada termodynamiki (sformułowanie Kelvina–Plancka): nie da się w cyklu zamienić w 100% ciepła z jednego źródła w pracę bez istnienia chłodnicy o niższej temperaturze'
        correct: true
      - text: 'Ponieważ lód ma mniejszą gęstość niż woda i zablokowałby śrubę'
        feedback: 'To byłaby najwyżej trudność techniczna – w rzeczywistości taki silnik (perpetuum mobile II rodzaju) jest fizycznie niemożliwy z zasady.'
      - text: 'Ponieważ woda w oceanie ma temperaturę niższą niż $100\ ^\circ\text{C}$, więc nie można z niej pobrać ciepła'
        feedback: 'Ciepło można pobierać nawet z zimnego powietrza (jak robi to pompa ciepła), ale do wykonania użytecznej pracy w silniku cyklicznym konieczna jest RÓŻNICA temperatur między grzejnicą a chłodnicą!'
    explanation: 'Taka maszyna byłaby perpetuum mobile II rodzaju – pobierałaby ciepło z jednego źródła (oceanu) i zamieniała je w 100% na pracę bez oddawania ciepła do chłodnicy. Istnienie takiego silnika wyklucza II zasada termodynamiki.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – cykle termodynamiczne, sprawność, pompy ciepła i II zasada
text: |
  - **Przemiana cykliczna:** po pełnym obiegu $\Delta U_{\text{cykl}} = 0$, więc praca użyteczna silnika wynosi $W_{\text{uż}} = Q_{\text{pobr}} - |Q_{\text{odd}}|$ i jest równa polu pętli na wykresie $p(V)$ (zgodnie z zegarem = silnik; przeciwnie = chłodziarka/pompa ciepła).
  - **Sprawność silnika i żelazny algorytm:** $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}} = 1 - \frac{|Q_{\text{odd}}|}{Q_{\text{pobr}}}$. Do mianownika $Q_{\text{pobr}}$ sumuj WYŁĄCZNIE etapy, na których gaz pobiera ciepło ($Q_i > 0$)!
  - **Granica Carnota:** żaden silnik między temperaturami $T_{\text{grz}}$ i $T_{\text{chł}}$ (zawsze w kelwinach!) nie przekroczy sprawności idealnego silnika Carnota $\eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}} < 100\%$.
  - **Lodówka i pompa ciepła:** zużywają pracę sprężarki $W$, by przenieść ciepło $Q_{\text{zimne}}$ ze źródła zimnego i oddać $Q_{\text{ciepłe}} = Q_{\text{zimne}} + W$ do źródła ciepłego; efektywność pompy ciepła $\text{COP} = \frac{Q_{\text{ciepłe}}}{W} > 1$ nie łamie zasady zachowania energii.
  - **II zasada termodynamiki i nieodwracalność:** ciepło nie płynie samorzutnie od ciała chłodniejszego do cieplejszego (Clausius) i nie istnieje silnik cykliczny zamieniający w 100% ciepło z jednego źródła w pracę (Kelvin–Planck); rzeczywiste procesy makroskopowe (tarcie, mieszanie, wyrównywanie temperatur) są nieodwracalne.
```
