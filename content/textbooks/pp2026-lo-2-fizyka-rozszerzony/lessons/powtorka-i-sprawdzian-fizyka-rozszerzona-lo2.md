---
title: 'Powtórka i sprawdzian klasy II: bryła sztywna, grawitacja, drgania i termodynamika'
requirements: ["III.3", "III.5", "III.7", "IV.4", "IV.7", "V.4", "V.5", "V.6", "VI.3", "VI.5", "VI.8", "VI.12", "VI.15"]
minutes: 50
status: recenzja
goals:
  - rozpoznasz bez podpowiedzi w nagłówku zadania właściwe prawo z zakresu mechaniki bryły sztywnej, grawitacji, drgań harmonicznych lub termodynamiki,
  - ominiesz siedem najczęstszych pułapek egzaminacyjnych klasy II fizyki rozszerzonej,
  - rozwiążesz pięć przekrojowych zadań otwartych krok po kroku z pełną kontrolą znaków, jednostek SI i założeń modelu,
  - ocenisz samodzielnie swój poziom opanowania całego roku w ośmiopytaniowym sprawdzianie diagnostycznym.
keywords:
  - powtórka klasy II
  - sprawdzian fizyka rozszerzona
  - bryła sztywna i moment pędu
  - prawa Keplera i prędkości kosmiczne
  - ruch harmoniczny i energia drgań
  - równanie Clapeyrona
  - pierwsza zasada termodynamiki
  - sprawność silnika cieplnego
---

## Zanim przystąpisz do sprawdzianu: spójrz na cały rok z lotu ptaka

W klasie II fizyki rozszerzonej cztery pozornie odrębne działy – mechanika bryły sztywnej, grawitacja i astronomia, drgania harmoniczne oraz termodynamika – tworzą spójną opowieść o **prawach zachowania i bilansach energii**. Podczas sprawdzianu rocznego zadania są przemieszane, a punkty najrzadziej uciekają na trudnej algebrze: zazwyczaj decyduje jeden przeoczony człon energii obrotowej, zgubiony minus w potencjale grawitacyjnym, stopnie Celsjusza wstawione do równania Clapeyrona albo pomylona konwencja znaku pracy gazu.

Ta lekcja pełni funkcję pełnego centrum powtórkowego przed sprawdzianem klasy II. Znajdziesz w niej mapę ratunkową z podstaw, zestawienie siedmiu najczęstszych pułapek całego roku, ściągę po czterech rozdziałach, pięć przekrojowych zadań otwartych krok po kroku oraz ośmiopytaniowy sprawdzian diagnostyczny.

```recap
title: Mapa ratunkowa z podstaw fizyki i matematyki
prompt: Jeśli podczas zadań powtórkowych zacinają się narzędzia z klasy I albo z matematyki, odśwież właściwą kartę.
tabs:
  - label: Trygonometria i jedynka trygonometryczna
    text: 'W statyce bryły ($M = rF\sin\alpha$) oraz w dowodzie stałości energii oscylatora ($\sin^2\varphi + \cos^2\varphi = 1$) kluczowe są wartości funkcji trygonometrycznych kątów typowych ($\sin 30^\circ = \cos 60^\circ = \frac{1}{2}$, $\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$) oraz jedynka trygonometryczna.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Otwórz lekcję o trygonometrii i jedynce trygonometrycznej
  - label: Potęgi, pierwiastki i notacja wykładnicza
    text: 'W grawitacji i kosmologii stale operujesz dużymi i małymi potęgami dziesiątki ($G = 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$, $R_Z = 6{,}37 \cdot 10^6\ \text{m}$) oraz wykładnikami ułamkowymi z III prawa Keplera: $\frac{T_2}{T_1} = \left(\frac{r_2}{r_1}\right)^{3/2} = \left(\sqrt{\frac{r_2}{r_1}}\right)^3$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Zderzenia i zasada zachowania pędu
    text: 'W każdym zderzeniu niesprężystym (z klockiem na sprężynie, prętem na osi lub drugim krążkiem) podczas samego krótkiego kontaktu energia mechaniczna **nie jest** zachowana. Najpierw zastosuj zachowanie pędu lub momentu pędu, a bilans energii włącz dopiero po zderzeniu.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste
    linkLabel: Otwórz lekcję o zderzeniach sprężystych i niesprężystych
  - label: Linearyzacja wykresu i nachylenie prostej
    text: 'W pomiarach laboratoryjnych (na przykład wyznaczanie $g$ z wykresu $T^2(l) = \frac{4\pi^2}{g}l$ albo stałej Hubble''a z wykresu $v(d) = H_0 d$) wyznaczaj współczynnik kierunkowy $a_{\text{pr}} = \frac{\Delta y}{\Delta x}$ z dwóch szeroko rozstawionych punktów samej prostej trendu wraz z jednostką!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Otwórz lekcję o wykresach i dopasowaniu prostej
```

## Siedem najczęstszych pułapek klasy II

Przejrzyj tę listę przed rozwiązaniem zadań otwartych. Każdy wiersz wskazuje dokładną lekcję, do której warto wrócić, jeśli dany mechanizm wciąż sprawia trudność.

| Pułapka | Dlaczego prowadzi do błędu | Jak zrobić poprawnie |
|---|---|---|
| **1. Zapomnienie o energii obrotowej $\frac{1}{2}I_{\text{SM}}\omega^2$ przy toczeniu bez poślizgu** | Zapis $mgh = \frac{1}{2}mv^2$ dotyczy wyłącznie ślizgania punktu materialnego. Dla kuli, walca czy obręczy część energii potencjalnej musi rozkręcić bryłę, więc jej prędkość na dole równi jest zawsze mniejsza niż $\sqrt{2gh}$! | Zawsze zapisuj pełną energię kinetyczną toczenia $E_k = \frac{1}{2}mv^2 + \frac{1}{2}I_{\text{SM}}\omega^2$ z warunkiem $v = \omega r$. Dla $I_{\text{SM}} = c\,mr^2$ dostajesz $v = \sqrt{\frac{2gh}{1 + c}}$. Powtórka: [Dynamika ruchu obrotowego i toczenie](/lekcja/pp2026-lo-2-fizyka-rozszerzony/dynamika-ruchu-obrotowego-i-moment-bezwladnosci). |
| **2. Liczenie odległości $r$ od powierzchni zamiast od środka planety** | W prawie powszechnego ciążenia $F = G\frac{Mm}{r^2}$ oraz w $g(h) = \frac{GM}{r^2}$ zmienna $r$ to odległość od **środka** jednorodnej kulistej planety. Wstawienie samej wysokości $h$ daje absurdalnie wielkie przyspieszenie przy niskich orbitach! | Zawsze zamieniaj wysokość nad powierzchnią $h$ na promień wodzący $r = R + h$, więc $g(h) = g_0\left(\frac{R}{R+h}\right)^2$. Dla $h = R$ mamy $r = 2R$, więc $g$ maleje $4$ razy, a nie zostaje równe $g_0$. Powtórka: [Prawo powszechnego ciążenia i pole grawitacyjne](/lekcja/pp2026-lo-2-fizyka-rozszerzony/prawo-powszechnego-ciazenia-i-pole-grawitacyjne). |
| **3. Zapomnienie znaku minus w energii potencjalnej grawitacji $E_p(r) = -\frac{GMm}{r}$** | Zgubienie minusa sprawia, że przy oddalaniu rakiety od Ziemi energia potencjalna rzekomo „maleje”, a całkowita energia satelity na orbicie wychodzi dodatnia zamiast ujemnej. | Pamiętaj: przy poziomie zerowym w nieskończoności $E_p(r) = -\frac{GMm}{r} < 0$, a energia całkowita na orbicie kołowej to $E = -\frac{GMm}{2r} < 0$. Przy oddalaniu ($r_2 > r_1$) przyrost $\Delta E_p = E_p(r_2) - E_p(r_1) > 0$. Powtórka: [Orbity, prawa Keplera i prędkości kosmiczne](/lekcja/pp2026-lo-2-fizyka-rozszerzony/orbity-prawa-keplera-i-predkosci-kosmiczne). |
| **4. Mylenie $x = \frac{A}{2}$ z miejscem równości $E_k = E_p$** | Energia potencjalna sprężystości zależy od **kwadratu** wychylenia ($E_p = \frac{1}{2}kx^2$), a nie liniowo. W połowie amplitudy $E_p$ stanowi zaledwie $\frac{1}{4}E$, a nie połowę! | Zapamiętaj dwa punkty wzorcowe: dla $|x| = \frac{A}{2}$ zachodzi $E_p = \frac{1}{4}E$ i $E_k = \frac{3}{4}E$; dopiero dla $|x| = \frac{A}{\sqrt{2}} \approx 0{,}71\,A$ zachodzi $E_p = E_k = \frac{1}{2}E$. Powtórka: [Energia drgań, tłumienie i rezonans](/lekcja/pp2026-lo-2-fizyka-rozszerzony/energia-drgan-tlumienie-i-rezonans). |
| **5. Wstawianie stopni Celsjusza zamiast kelwinów do $pV = nRT$ i $\eta_C$** | W skali Celsjusza $0^\circ\text{C}$ nie oznacza zerowej energii kinetycznej cząsteczek. Wstawienie $t$ zamiast $T$ daje na przykład dzielenie przez zero w $0^\circ\text{C}$ albo absurdalną sprawność Carnota powyżej $90\%$. | Zawsze przeliczaj temperatury na kelwiny ($T[\text{K}] = t[^\circ\text{C}] + 273{,}15$ lub $+273$ zgodnie z treścią zadania) przed użyciem $pV = nRT$, $\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$ oraz $\eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}$. Powtórka: [Gaz doskonały i równanie Clapeyrona](/lekcja/pp2026-lo-2-fizyka-rozszerzony/gaz-doskonaly-teoria-kinetyczna-i-rownanie-clapeyrona). |
| **6. Sumowanie wszystkich $Q_i$ (z ujemnymi!) w mianowniku sprawności silnika** | Suma algebraiczna wszystkich $Q_i$ w cyklu zamkniętym równa się $W_{\text{uż}}$, więc wstawienie jej do mianownika $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}}$ daje zawsze fałszywe $100\%$! | Dla każdego odcinka cyklu najpierw ustal znak $Q_i$, a do mianownika $Q_{\text{pobr}}$ dodawaj **wyłącznie dodatnie** $Q_i > 0$ (ciepło pobrane z grzejnicy). Powtórka: [Cykle termodynamiczne, silniki i druga zasada](/lekcja/pp2026-lo-2-fizyka-rozszerzony/cykle-termodynamiczne-silniki-pompy-i-druga-zasada). |
| **7. Mylenie konwencji znaków $W$ (pracy sił zewnętrznych) i $W_{\text{gazu}}$** | Wstawienie $W = +p\Delta V$ dla rozprężania do równania $\Delta U = Q + W$ odwraca znak pracy i prowadzi do całkowicie błędnego ciepła $Q$ albo błędnej zmiany $\Delta U$. | Trzymaj się jednej konwencji CKE: $\Delta U = Q + W$, gdzie przy **rozprężaniu** ($\Delta V > 0$) mamy $W_{\text{gazu}} > 0$ i $W = -W_{\text{gazu}} < 0$, a przy **sprężaniu** ($\Delta V < 0$) mamy $W > 0$ (siły zewnętrzne wykonują dodatnią pracę nad gazem). Powtórka: [Pierwsza zasada termodynamiki i przemiany gazowe](/lekcja/pp2026-lo-2-fizyka-rozszerzony/pierwsza-zasada-termodynamiki-i-przemiany-gazowe). |

```scene
experiment: 'Znajdź chwilę, gdy obie energie są równe. Sprawdź, czy wychylenie wynosi wtedy połowę amplitudy.'
model: fizyka/faza-drgan
title: 'Sprawdź znaki i podział energii'
caption: 'Błękitna styczna na wykresie wychylenia pokazuje znak prędkości. Odczytuj trzy krzywe wzdłuż pionowej linii. Każdą wielkość dzielimy przez jej własną wartość maksymalną. Dół pokazuje udziały energii w ruchu bez tłumienia.'
height: 434
start: steps
controls:
  - { id: 'czas', playbackSeconds: 4, label: 'Część okresu', type: 'slider', min: 0, max: 100, step: 2.5, unit: '%', value: 12.5 }
steps:
  - title: 'W drodze do środka'
    text: 'W której części wykresu wychylenie jest dodatnie, a prędkość ujemna? Tutaj obie energie są równe.'
    state: { czas: 12.5 }
  - title: 'Równowaga'
    text: 'Zerowe wychylenie i zerowe przyspieszenie. Sprawdź, w którą stronę porusza się ciężarek i jaka część energii jest kinetyczna.'
    state: { czas: 25 }
  - title: 'Drugi skraj'
    text: 'Wychylenie jest ujemne, przyspieszenie dodatnie. Przesuń suwak jeszcze o ćwierć okresu i porównaj oba przejścia przez środek.'
    state: { czas: 50 }
```

## Pięć przekrojowych zadań otwartych krok po kroku

Zanim weźmiesz kartkę i kalkulator, możesz rozwinąć krótką ściągę po czterech rozdziałach klasy II.

```recap
title: Ściąga po czterech rozdziałach klasy II
prompt: Wybierz dział, aby przypomnieć sobie zestaw kluczowych równań i strategii przed pięcioma zadaniami otwartymi.
tabs:
  - label: Bryła sztywna
    text: '1) Statyka: $\sum F_x = 0$, $\sum F_y = 0$, $\sum M_O = 0$ (wybieraj oś $O$ w punkcie przyłożenia nieznanej reakcji!). 2) Dynamika obrotu: $M_{\text{wyp}} = I\varepsilon$, $E_{k,\text{tocz}} = \frac{1}{2}mv^2 + \frac{1}{2}I_{\text{SM}}\omega^2$ z $v = \omega r$. 3) Moment pędu: $L = I\omega$, przy $M_{\text{zewn}} = 0$ zachodzi $I_1\omega_1 = I_2\omega_2$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/srodek-masy-i-statyka-bryly-sztywnej
    linkLabel: Otwórz lekcję o statyce bryły sztywnej
  - label: Grawitacja i astronomia
    text: '1) $F = G\frac{Mm}{r^2}$, $g_0 = \frac{GM}{R^2}$, $g(h) = g_0\left(\frac{R}{R+h}\right)^2$. 2) Orbity kołowe: $v = \sqrt{\frac{GM}{r}}$, $\frac{T_1^2}{r_1^3} = \frac{T_2^2}{r_2^3}$, $E_p = -\frac{GMm}{r}$, $E = -\frac{GMm}{2r}$. 3) Prędkości kosmiczne: $v_I = \sqrt{g_0 R}$, $v_{II} = \sqrt{2g_0 R} = \sqrt{2}\,v_I$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/orbity-prawa-keplera-i-predkosci-kosmiczne
    linkLabel: Otwórz lekcję o orbitach i prędkościach kosmicznych
  - label: Drgania harmoniczne
    text: '1) $F_x = -kx$, $x(t) = A\sin(\omega t + \varphi_0)$, $v_{\max} = \omega A$, $a_{\max} = \omega^2 A$. 2) Sprężyna (pozioma i pionowa): $T = 2\pi\sqrt{\frac{m}{k}}$ (dla pionowej przy wydłużeniu statycznym $x_0$: także $T = 2\pi\sqrt{\frac{x_0}{g}}$); wahadło matematyczne (małe kąty): $T = 2\pi\sqrt{\frac{l}{g_{\text{ef}}}}$. 3) Energia: $E = \frac{1}{2}kA^2 = \frac{1}{2}kx^2 + \frac{1}{2}mv^2$, $v(x) = \pm\omega\sqrt{A^2 - x^2}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/wahadlo-sprezyna-i-wyznaczanie-g
    linkLabel: Otwórz lekcję o wahadle i sprężynie
  - label: Termodynamika i cykle
    text: '1) $pV = nRT$, dla gazu jednoatomowego $U = \frac{3}{2}nRT = \frac{3}{2}pV$, $C_V = \frac{3}{2}R$, $C_p = \frac{5}{2}R$. 2) $\Delta U = Q + W$ ($W = -W_{\text{gazu}}$). 3) Cykl silnika: $W_{\text{uż}} = Q_{\text{pobr}} - |Q_{\text{odd}}|$ (pole pętli na $p(V)$), $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}} \le \eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/pierwsza-zasada-termodynamiki-i-przemiany-gazowe
    linkLabel: Otwórz lekcję o I zasadzie i przemianach gazowych
```

Rozwiąż każde z pięciu zadań samodzielnie, a następnie odsłoń rozwiązanie i zweryfikuj każdy krok.

```reveal
title: 'Zadanie 1: Równowaga belki na dwóch podporach oraz toczenie walca z równi'
prompt: 'a) Jednorodna belka o masie $M = 15\ \text{kg}$ i długości $L = 4{,}0\ \text{m}$ spoczywa poziomo na dwóch podporach: podporze $A$ na samym lewym końcu oraz podporze $B$ w odległości $d = 3{,}0\ \text{m}$ od lewego końca. Na prawym końcu belki (w odległości $4{,}0\ \text{m}$ od $A$) położono mały ciężarek o masie $m = 3{,}0\ \text{kg}$. Oblicz wartości sił reakcji podpór $R_A$ i $R_B$ (przyjmujemy $g = 10\ \text{m/s}^2$). b) Pełny jednorodny walec ($I_{\text{SM}} = \frac{1}{2}m_w r^2$) stacza się bez poślizgu ze spoczynku z równi pochyłej, obniżając środek masy o wysokość $h = 1{,}20\ \text{m}$. Oblicz wartość prędkości środka masy walca $v$ u podnóża równi ($g = 10\ \text{m/s}^2$, zaniedbujemy opory powietrza i tarcie toczne).'
hint: 'W podpunkcie a) wybierz oś obrotu w punkcie $A$ (wtedy moment siły $R_A$ wynosi zero!), pamiętając, że ciężar jednorodnej belki $Mg$ jest przyłożony w jej środku ($\frac{L}{2} = 2{,}0\ \text{m}$ od $A$). W podpunkcie b) zapisz sumę energii postępowej i obrotowej z warunkiem $v = \omega r$.'
idea: 'Dwa warunki statyki bryły sztywnej wyznaczają reakcje podpór bez układu równań, a zasada zachowania energii z członem obrotowym wyznacza prędkość toczenia walca niezależnie od jego masy i promienia.'
parts:
  - label: 'a) Siły reakcji podpór belki'
    task: 'R_A = \;?, \quad R_B = \;?'
    steps:
      - text: 'Obieramy oś obrotu w punkcie $A$ oraz konwencję: momenty obracające przeciwnie do ruchu wskazówek zegara mają znak $+$, a zgodnie – znak $-$. Ciężar belki $Mg$ działa w dół w odległości $\frac{L}{2} = 2{,}0\ \text{m}$, ciężar $mg$ w dół w odległości $L = 4{,}0\ \text{m}$, a reakcja $R_B$ w górę w odległości $d = 3{,}0\ \text{m}$:'
        eq: 'R_B \cdot d - M g \cdot \frac{L}{2} - m g \cdot L = 0'
        op: 'Wyznaczamy $R_B$ i podstawiamy dane ($Mg = 150\ \text{N}$, $mg = 30\ \text{N}$)'
        why: 'Wybór osi w punkcie $A$ usuwa niewiadomą $R_A$ z równania momentów sił.'
      - eq: '\begin{gathered} R_B = \frac{M g \cdot \frac{L}{2} + m g \cdot L}{d} \\ = \frac{150\ \text{N} \cdot 2{,}0\ \text{m} + 30\ \text{N} \cdot 4{,}0\ \text{m}}{3{,}0\ \text{m}} = \frac{420\ \text{N}\cdot\text{m}}{3{,}0\ \text{m}} \end{gathered}'
        op: 'Obliczamy $R_B$, a następnie z warunku równowagi sił pionowych ($R_A + R_B = Mg + mg$) wyznaczamy $R_A$'
        why: 'Suma sił działających w górę musi równoważyć sumę ciężarów działających w dół.'
      - eq: '\begin{gathered} R_B = 140\ \text{N} \\ R_A = (M + m)g - R_B = (150\ \text{N} + 30\ \text{N}) - 140\ \text{N} \end{gathered}'
        op: 'Wykonujemy odejmowanie i sprawdzamy równowagę momentów względem punktu $B$'
        why: 'Kontrola względem $B$: $-R_A \cdot 3{,}0 + Mg \cdot 1{,}0 - mg \cdot 1{,}0 = -120 + 150 - 30 = 0\ \text{N}\cdot\text{m}$. Wynik jest w pełni poprawny!'
    final: 'R_A = 40\ \text{N}, \quad R_B = 140\ \text{N}'
  - label: 'b) Prędkość środka masy walca u podnóża równi'
    task: 'v = \;?'
    steps:
      - text: 'Z zasady zachowania energii mechanicznej energia potencjalna walca na szczycie równi zamienia się w energię kinetyczną ruchu postępowego i obrotowego (z warunkiem toczenia bez poślizgu $\omega = \frac{v}{r}$):'
        eq: '\begin{gathered} m_w g h = \frac{1}{2} m_w v^2 + \frac{1}{2} I_{\text{SM}} \omega^2 \\ = \frac{1}{2} m_w v^2 + \frac{1}{2}\left(\frac{1}{2} m_w r^2\right)\left(\frac{v}{r}\right)^2 \end{gathered}'
        op: 'Skracamy $r^2$ i sumujemy $\frac{1}{2} + \frac{1}{4} = \frac{3}{4}$'
        why: 'W pełnym walcu energia obrotowa stanowi dokładnie połowę energii postępowej ($\frac{1}{3}$ całkowitej energii kinetycznej).'
      - eq: 'm_w g h = \frac{3}{4} m_w v^2'
        op: 'Skracamy masę $m_w$, wyznaczamy $v$ i podstawiamy $g = 10\ \text{m/s}^2$, $h = 1{,}20\ \text{m}$'
        why: 'Kontrola jednostek: $\sqrt{\frac{\text{m}}{\text{s}^2}\cdot\text{m}} = \text{m/s}$.'
      - eq: '\begin{gathered} v = \sqrt{\frac{4}{3} g h} \\ = \sqrt{\frac{4}{3} \cdot 10\ \text{m/s}^2 \cdot 1{,}20\ \text{m}} = \sqrt{16\ \text{m}^2/\text{s}^2} \end{gathered}'
        op: 'Wyciągamy pierwiastek kwadratowy'
        why: 'Dla porównania: ślizgający się bez tarcia punkt materialny miałby $\sqrt{2gh} = \sqrt{24} \approx 4{,}9\ \text{m/s}$ – walec jest wolniejszy, bo część energii poszła na obrót.'
    final: 'v = 4{,}0\ \text{m/s}'
result: 'Reakcje podpór wynoszą $R_A = 40\ \text{N}$ i $R_B = 140\ \text{N}$, a pełny walec osiąga u podnóża równi prędkość $4{,}0\ \text{m/s}$.'
```

```reveal
prediction:
  question: 'Tarcie rozpędza drugi krążek. Co mimo tarcia możesz zbilansować dla obu krążków razem?'
  choices:
    - label: 'Energię kinetyczną bez strat'
      correct: false
      feedback: 'Zanim prędkości się wyrównają, powierzchnie ślizgają się po sobie. Część energii mechanicznej zamienia się w wewnętrzną.'
    - label: 'Moment pędu względem osi'
      correct: true
      feedback: 'Momenty tarcia są przeciwne. Dodaj równania dla krążków, a tarcie zniknie. Po połączeniu oba obracają się z tą samą $\omega$.'
title: 'Zadanie 2: Zderzenie współosiowe dwóch krążków – moment pędu i straty energii'
prompt: 'Jednorodna płyta obrotowa o momencie bezwładności $I_1 = 0{,}040\ \text{kg}\cdot\text{m}^2$ wiruje swobodnie bez tarcia z prędkością kątową $\omega_1 = 15\ \text{rad/s}$. Na tę płytę opuszczono współosiowo drugi, początkowo nieruchomy krążek o momencie bezwładności $I_2 = 0{,}020\ \text{kg}\cdot\text{m}^2$. Po krótkim poślizgu tarcie między krążkami wyrównało ich prędkości kątowe. a) Oblicz wspólną prędkość kątową $\omega_2$ obu krążków. b) Oblicz ilość ciepła $Q_{\text{tarcia}}$ wydzielonego podczas poślizgu krążków.'
hint: 'Tarcie między oboma krążkami jest siłą **wewnętrzną** dla układu dwóch krążków, więc ich łączny moment pędu jest zachowany ($I_1\omega_1 = (I_1 + I_2)\omega_2$). Ciepło tarcia to różnica początkowej i końcowej energii kinetycznej ruchu obrotowego.'
idea: 'Zasada zachowania momentu pędu daje wspólną prędkość kątową $\omega_2$, a ubytek energii kinetycznej ruchu obrotowego wskazuje dokładnie ilość energii rozproszonej jako ciepło.'
parts:
  - label: 'a) Wspólna prędkość kątowa po połączeniu'
    task: '\omega_2 = \;?'
    steps:
      - text: 'Wypadkowy moment sił zewnętrznych wokół osi obrotu wynosi zero (tarcie między krążkami działa w parach akcji i reakcji wewnątrz układu), więc zachowany jest moment pędu:'
        eq: 'I_1 \omega_1 = (I_1 + I_2) \omega_2'
        op: 'Dzielimy obie strony przez łączny moment bezwładności $(I_1 + I_2)$ i podstawiamy dane'
        why: 'Kontrola jednostek: $\frac{\text{kg}\cdot\text{m}^2 \cdot \text{rad/s}}{\text{kg}\cdot\text{m}^2} = \text{rad/s}$.'
      - eq: '\begin{gathered} \omega_2 = \frac{I_1 \omega_1}{I_1 + I_2} \\ = \frac{0{,}040\ \text{kg}\cdot\text{m}^2 \cdot 15\ \text{rad/s}}{(0{,}040 + 0{,}020)\ \text{kg}\cdot\text{m}^2} = \frac{0{,}60}{0{,}060}\ \text{rad/s} \end{gathered}'
        op: 'Wykonujemy dzielenie'
        why: 'Moment bezwładności wzrósł w stosunku $1{,}5:1$, więc prędkość kątowa zmalała dokładnie $1{,}5$ raza (z $15$ do $10\ \text{rad/s}$).'
    final: '\omega_2 = 10\ \text{rad/s}'
  - label: 'b) Ciepło wydzielone w wyniku tarcia'
    task: 'Q_{\text{tarcia}} = \;?'
    steps:
      - text: 'Obliczamy energię kinetyczną ruchu obrotowego przed opuszczeniem drugiego krążka ($E_{k,1}$) oraz po wyrównaniu prędkości kątowych ($E_{k,2}$):'
        eq: '\begin{gathered} E_{k,1} = \frac{1}{2} I_1 \omega_1^2 = \frac{1}{2} \cdot 0{,}040\ \text{kg}\cdot\text{m}^2 \cdot (15\ \text{rad/s})^2 = 4{,}50\ \text{J} \\ E_{k,2} = \frac{1}{2} (I_1 + I_2) \omega_2^2 = \frac{1}{2} \cdot 0{,}060\ \text{kg}\cdot\text{m}^2 \cdot (10\ \text{rad/s})^2 = 3{,}00\ \text{J} \end{gathered}'
        op: 'Odejmujemy $E_{k,2}$ od $E_{k,1}$, aby otrzymać energię rozproszoną w postaci ciepła'
        why: 'Zgodnie z zasadą zachowania energii całkowitej ubytek energii mechanicznej równał się pracy tarcia poślizgowego zamienionej w energię wewnętrzną krążków.'
      - eq: 'Q_{\text{tarcia}} = E_{k,1} - E_{k,2} = 4{,}50\ \text{J} - 3{,}00\ \text{J}'
        op: 'Wykonujemy odejmowanie'
        why: 'Podczas tego niesprężystego „zderzenia obrotowego” rozproszyła się dokładnie $\frac{1}{3}$ początkowej energii kinetycznej.'
    final: 'Q_{\text{tarcia}} = 1{,}50\ \text{J}'
result: 'Krążki wirują wspólnie z prędkością $\omega_2 = 10\ \text{rad/s}$, a tarcie wydzieliło $1{,}50\ \text{J}$ ciepła.'
```

```reveal
title: 'Zadanie 3: Prędkość ucieczki z planety i trzecie prawo Keplera'
prompt: 'Sonda kosmiczna o masie $m = 200\ \text{kg}$ ma wystartować z powierzchni jednorodnej kulistej planety o promieniu $R = 4{,}0 \cdot 10^6\ \text{m}$ i przyspieszeniu grawitacyjnym na powierzchni $g_0 = 8{,}0\ \text{m/s}^2$. a) Wyprowadź i oblicz drugą prędkość kosmiczną (ucieczki) $v_{II}$ z powierzchni tej planety oraz minimalną początkową energię kinetyczną $E_{k,\min}$ sondy (zaniedbujemy opór atmosfery i ruch obrotowy planety, przyjmujemy $E_p(\infty) = 0$). b) Wokół tej samej planety krąży naturalny księżyc po orbicie kołowej o promieniu $r_1 = 4R$ z okresem $T_1 = 12\ \text{h}$. Oblicz okres obiegu $T_2$ sztucznego satelity na orbicie kołowej o promieniu $r_2 = 16R$ (masy księżyca i satelity są pomijalne wobec masy planety).'
hint: 'W podpunkcie a) zapisz warunek ucieczki w nieskończoność $E = E_k + E_p = 0$, pamiętając o minusie w $E_p = -\frac{GMm}{R}$ oraz o zamianie $GM = g_0 R^2$. W podpunkcie b) użyj III prawa Keplera $\frac{T_2^2}{T_1^2} = \left(\frac{r_2}{r_1}\right)^3$.'
idea: 'Zerowa energia całkowita określa granicę ucieczki z pola grawitacyjnego, a III prawo Keplera wiąże okresy obu orbit bez znajomości masy planety.'
parts:
  - label: 'a) Prędkość ucieczki i minimalna energia kinetyczna'
    task: 'v_{II} = \;?, \quad E_{k,\min} = \;?'
    steps:
      - text: 'Aby sonda oddaliła się do nieskończoności z prędkością graniczną $v_\infty = 0$, jej początkowa energia całkowita na powierzchni planety musi wynosić co najmniej zero:'
        eq: '\frac{1}{2} m v_{II}^2 - \frac{G M m}{R} = 0'
        op: 'Przenosimy człon potencjalny na prawą stronę, skracamy $m$ i zastępujemy $GM$ przez $g_0 R^2$'
        why: 'Na powierzchni planety $g_0 = \frac{GM}{R^2}$, więc $GM = g_0 R^2$.'
      - eq: 'v_{II}^2 = \frac{2 G M}{R} = 2 g_0 R \implies v_{II} = \sqrt{2 g_0 R}'
        op: 'Kontrolujemy jednostki ($\sqrt{\frac{\text{m}}{\text{s}^2}\cdot\text{m}} = \text{m/s}$) i podstawiamy dane liczbowe'
        why: 'Mnożymy $2 \cdot 8{,}0 \cdot 4{,}0 \cdot 10^6 = 64 \cdot 10^6$, co daje dokładny pierwiastek!'
      - eq: '\begin{gathered} v_{II} = \sqrt{2 \cdot 8{,}0\ \text{m/s}^2 \cdot 4{,}0 \cdot 10^6\ \text{m}} \\ = \sqrt{64 \cdot 10^6\ \text{m}^2/\text{s}^2} = 8{,}0 \cdot 10^3\ \text{m/s} \end{gathered}'
        op: 'Obliczamy minimalną energię kinetyczną $E_{k,\min} = \frac{1}{2} m v_{II}^2$ (równoważnie $m g_0 R$)'
        why: 'Wyrażenie $\frac{1}{2} \cdot 200 \cdot (8{,}0 \cdot 10^3)^2$ oraz $200 \cdot 8{,}0 \cdot 4{,}0 \cdot 10^6$ dają identyczny wynik w dżulach.'
      - eq: 'E_{k,\min} = \frac{1}{2} \cdot 200\ \text{kg} \cdot (8{,}0 \cdot 10^3\ \text{m/s})^2 = 6{,}4 \cdot 10^9\ \text{J}'
        op: 'Zapisujemy wynik w kilometrach na sekundę i gigadżulach'
        why: '$1\ \text{km/s} = 10^3\ \text{m/s}$ oraz $1\ \text{GJ} = 10^9\ \text{J}$.'
    final: 'v_{II} = 8{,}0\ \text{km/s}, \quad E_{k,\min} = 6{,}4\ \text{GJ}'
  - label: 'b) Okres obiegu satelity z III prawa Keplera'
    task: 'T_2 = \;?'
    steps:
      - text: 'Księżyc i satelita krążą wokół tej samej planety, więc zachodzi III prawo Keplera:'
        eq: '\frac{T_2^2}{T_1^2} = \left(\frac{r_2}{r_1}\right)^3 = \left(\frac{16 R}{4 R}\right)^3 = 4^3 = 64'
        op: 'Wyciągamy pierwiastek kwadratowy z obu stron równania i wyznaczamy $T_2$'
        why: 'Czterokrotne zwiększenie promienia orbity wydłuża okres obiegu aż $\sqrt{64} = 8$ razy!'
      - eq: '\frac{T_2}{T_1} = \sqrt{64} = 8 \implies T_2 = 8 \cdot 12\ \text{h}'
        op: 'Obliczamy okres obiegu $T_2$ w godzinach'
        why: '$8 \cdot 12\ \text{h} = 96\ \text{h}$ (co odpowiada czterem dobom ziemskim po $24\ \text{h}$).'
    final: 'T_2 = 96\ \text{h}'
result: 'Prędkość ucieczki z planety wynosi $8{,}0\ \text{km/s}$ (energia $6{,}4\ \text{GJ}$), a okres obiegu satelity na orbicie $16R$ wynosi $96\ \text{h}$.'
```

```reveal
title: 'Zadanie 4: Oscylator na pionowej sprężynie – okres, energia i podział energii drgań'
prompt: 'Ciężarek o masie $m = 0{,}50\ \text{kg}$ zawieszony na pionowej nieważkiej sprężynie rozciąga ją w położeniu równowagi statycznej o $x_0 = 0{,}10\ \text{m}$ (przyjmujemy $g = 10\ \text{m/s}^2$). Następnie ciężarek odciągnięto dodatkowo w dół o $A = 0{,}080\ \text{m}$ od położenia równowagi i puszczono bez prędkości początkowej. a) Oblicz współczynnik sprężystości $k$, częstość kołową $\omega$ oraz okres drgań $T$. b) Oblicz całkowitą energię drgań $E$ (względem położenia równowagi), a następnie wyznacz wychylenie $|x|$ oraz wartość prędkości $v$ w chwili, gdy energia kinetyczna stanowi dokładnie $75\%$ energii całkowitej ($E_k = 0{,}75\,E$).'
hint: 'W położeniu równowagi na pionowej sprężynie zachodzi $k x_0 = mg$, a okres drgań wokół tego położenia równowagi jest dokładnie taki sam jak na sprężynie poziomej ($T = 2\pi\sqrt{\frac{m}{k}}$). W podpunkcie b) skoro $E_k = 0{,}75\,E$, to $E_p = 0{,}25\,E = \frac{1}{4}E$!'
idea: 'Wydłużenie statyczne wyznacza sztywność sprężyny $k$ i okres drgań, a rozkład energii $E = \frac{1}{2}kx^2 + \frac{1}{2}mv^2$ wyznacza dokładnie położenie i prędkość przy zadanym udziale energii kinetycznej.'
parts:
  - label: 'a) Sztywność sprężyny, częstość kołowa i okres drgań'
    task: 'k = \;?, \quad \omega = \;?, \quad T = \;?'
    steps:
      - text: 'W położeniu równowagi siła sprężystości równoważy ciężar ciężarka ($k x_0 = mg$):'
        eq: 'k = \frac{m g}{x_0} = \frac{0{,}50\ \text{kg} \cdot 10\ \text{m/s}^2}{0{,}10\ \text{m}} = 50\ \text{N/m}'
        op: 'Obliczamy częstość kołową $\omega = \sqrt{\frac{k}{m}}$ oraz okres $T = \frac{2\pi}{\omega}$'
        why: 'Na pionowej sprężynie stały ciężar jedynie przesuwa położenie równowagi o $x_0$, nie zmieniając częstości ani okresu drgań!'
      - eq: '\begin{gathered} \omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{50\ \text{N/m}}{0{,}50\ \text{kg}}} = \sqrt{100\ \text{s}^{-2}} = 10\ \text{rad/s} \\ T = \frac{2\pi}{\omega} = \frac{2\pi}{10\ \text{rad/s}} \end{gathered}'
        op: 'Obliczamy wartość przybliżoną okresu $T$'
        why: 'Kontrola: wzór skrócony $T = 2\pi\sqrt{\frac{x_0}{g}} = 2\pi\sqrt{\frac{0{,}10}{10}} = 0{,}2\pi \approx 0{,}63\ \text{s}$ daje identyczny wynik!'
    final: 'k = 50\ \text{N/m}, \quad \omega = 10\ \text{rad/s}, \quad T \approx 0{,}63\ \text{s}'
  - label: 'b) Energia całkowita oraz położenie i prędkość dla 75% energii kinetycznej'
    task: 'E = \;?, \quad |x| = \;?, \quad v = \;?'
    steps:
      - text: 'Względem położenia równowagi statycznej liniowe człony od ciężaru ($-mgx$) i początkowego rozciągnięcia sprężyny ($+kx_0 x$) wzajemnie się znoszą ($kx_0 = mg$), więc wypadkowa energia potencjalna drgań ma postać $E_p(x) = \frac{1}{2}kx^2$, a całkowita energia drgań wynosi $E = \frac{1}{2}kA^2$:'
        eq: 'E = \frac{1}{2} k A^2 = \frac{1}{2} \cdot 50\ \text{N/m} \cdot (0{,}080\ \text{m})^2 = 0{,}16\ \text{J}'
        op: 'Gdy $E_k = 0{,}75\,E$, energia potencjalna stanowi resztę: $E_p = E - 0{,}75\,E = 0{,}25\,E = \frac{1}{4}E$'
        why: 'Z zasady zachowania energii w drganiach nietłumionych $E_k + E_p = E$ w każdej chwili.'
      - eq: '\frac{1}{2} k x^2 = \frac{1}{4}\left(\frac{1}{2} k A^2\right) \implies x^2 = \frac{A^2}{4}'
        op: 'Wyciągamy pierwiastek, aby wyznaczyć $|x|$, oraz obliczamy prędkość z $E_k = \frac{1}{2}mv^2 = 0{,}75\,E$'
        why: 'Zauważ pułapkę nr 4: w połowie amplitudy ($|x| = \frac{A}{2}$) energia kinetyczna to aż $75\%$, a potencjalna tylko $25\%$!'
      - eq: '\begin{gathered} |x| = \frac{A}{2} = \frac{0{,}080\ \text{m}}{2} = 0{,}040\ \text{m} \\ \frac{1}{2} m v^2 = 0{,}75 \cdot 0{,}16\ \text{J} = 0{,}12\ \text{J} \implies v = \sqrt{\frac{2 \cdot 0{,}12\ \text{J}}{0{,}50\ \text{kg}}} \end{gathered}'
        op: 'Obliczamy $\sqrt{0{,}48\ \text{m}^2/\text{s}^2}$ i zapisujemy wynik końcowy'
        why: 'Kontrola przez $v = \omega\sqrt{A^2 - x^2} = 10\sqrt{0{,}0064 - 0{,}0016} = 10\sqrt{0{,}0048} \approx 0{,}69\ \text{m/s}$.'
    final: 'E = 0{,}16\ \text{J}, \quad |x| = 0{,}040\ \text{m}, \quad v \approx 0{,}69\ \text{m/s}'
result: 'Sztywność sprężyny to $50\ \text{N/m}$, okres $0{,}63\ \text{s}$, energia drgań $0{,}16\ \text{J}$, a udział $E_k = 75\%\,E$ zachodzi w połowie amplitudy ($4{,}0\ \text{cm}$) przy prędkości $0{,}69\ \text{m/s}$.'
```

```reveal
title: 'Zadanie 5: Dwuetapowa przemiana gazu doskonałego i pełny bilans I zasady termodynamiki'
prompt: 'W cylindrze z ruchomym tłokiem znajduje się $n = 0{,}50\ \text{mol}$ jednoatomowego gazu doskonałego ($C_V = \frac{3}{2}R$, $C_p = \frac{5}{2}R$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$) w stanie $1$ o ciśnieniu $p_1 = 100\ \text{kPa}$ i temperaturze $t_1 = 27^\circ\text{C}$ ($T_1 = 300\ \text{K}$, przyjmujemy $T[\text{K}] = t[^\circ\text{C}] + 273$). Gaz poddano kolejno dwóm równowagowym przemianom: ($1 \to 2$) ogrzewaniu izochorycznemu aż do podwojenia ciśnienia ($p_2 = 200\ \text{kPa}$), a następnie ($2 \to 3$) rozprężaniu izobarycznemu aż do podwojenia objętości ($V_3 = 2V_1$). a) Oblicz objętość początkową $V_1$ oraz temperatury bezwzględne $T_2$ i $T_3$. b) Oblicz dla całego procesu $1 \to 2 \to 3$ łączną zmianę energii wewnętrznej $\Delta U_{13}$, łączną pracę sił zewnętrznych $W_{13}$ (w konwencji $\Delta U = Q + W$) oraz łączne dostarczone ciepło $Q_{13}$.'
hint: 'Temperatura musi być wyrażona w kelwinach! W izochorze $p \propto T$, a w izobarze $V \propto T$. Energia wewnętrzna jest funkcją stanu, więc $\Delta U_{13}$ zależy wyłącznie od różnicy $T_3 - T_1$, a pracę gaz wykonuje wyłącznie w etapie $2 \to 3$ ($W_{\text{gazu},23} = nR(T_3 - T_2)$).'
idea: 'Równanie Clapeyrona wyznacza wszystkie parametry stanów $1, 2, 3$, a następnie z pierwszej zasady termodynamiki $\Delta U = Q + W$ obliczamy łączny bilans energii z rygorystyczną kontrolą znaków.'
parts:
  - label: 'a) Objętość początkowa oraz temperatury w stanach 2 i 3'
    task: 'V_1 = \;?, \quad T_2 = \;?, \quad T_3 = \;?'
    steps:
      - text: 'Z równania Clapeyrona $p_1 V_1 = n R T_1$ wyznaczamy objętość początkową $V_1$ (wstawiając $p_1 = 1{,}00 \cdot 10^5\ \text{Pa}$ i $T_1 = 300\ \text{K}$):'
        eq: '\begin{gathered} V_1 = \frac{n R T_1}{p_1} \\ = \frac{0{,}50\ \text{mol} \cdot 8{,}31\ \frac{\text{J}}{\text{mol}\cdot\text{K}} \cdot 300\ \text{K}}{1{,}00 \cdot 10^5\ \text{Pa}} = \frac{1\,246{,}5\ \text{J}}{1{,}00 \cdot 10^5\ \text{Pa}} \end{gathered}'
        op: 'Obliczamy $V_1$ w $\text{m}^3$ i $\text{dm}^3$, a następnie wyznaczamy $T_2$ (z izochory) oraz $T_3$ (z izobary)'
        why: 'Kontrola jednostek: $\frac{\text{J}}{\text{Pa}} = \frac{\text{N}\cdot\text{m}}{\text{N/m}^2} = \text{m}^3$.'
      - eq: '\begin{gathered} V_1 \approx 0{,}0125\ \text{m}^3 = 12{,}5\ \text{dm}^3 \\ T_2 = T_1 \frac{p_2}{p_1} = 300\ \text{K} \cdot 2 = 600\ \text{K} \\ T_3 = T_2 \frac{V_3}{V_2} = 600\ \text{K} \cdot 2 = 1\,200\ \text{K} \end{gathered}'
        op: 'Zestawiamy wyznaczone parametry stanów końcowych'
        why: 'Podwojenie ciśnienia przy stałej objętości podwaja temperaturę w kelwinach, a następnie podwojenie objętości przy stałym ciśnieniu podwaja ją ponownie.'
    final: 'V_1 \approx 12{,}5\ \text{dm}^3, \quad T_2 = 600\ \text{K}, \quad T_3 = 1\,200\ \text{K}'
  - label: 'b) Łączna zmiana energii wewnętrznej, praca i ciepło'
    task: '\Delta U_{13} = \;?, \quad W_{13} = \;?, \quad Q_{13} = \;?'
    steps:
      - text: 'Energia wewnętrzna jednoatomowego gazu doskonałego zależy wyłącznie od temperatury, więc łączna zmiana $\Delta U_{13}$ od stanu $1$ do stanu $3$ wynosi:'
        eq: '\begin{gathered} \Delta U_{13} = n C_V (T_3 - T_1) \\ = 0{,}50\ \text{mol} \cdot \frac{3}{2} \cdot 8{,}31\ \frac{\text{J}}{\text{mol}\cdot\text{K}} \cdot (1\,200 - 300)\ \text{K} \end{gathered}'
        op: 'Obliczamy $\Delta U_{13}$ i wyrażamy wynik w dżulach oraz kilodżulach'
        why: 'Jednostki $\text{mol}$ oraz $\text{K}$ skracają się z mianownikiem stałej gazowej $R$, pozostawiając dżule.'
      - eq: '\Delta U_{13} = 5\,609{,}25\ \text{J} \approx +5{,}61\ \text{kJ}'
        op: 'Wyznaczamy łączną pracę wykonaną przez gaz w obu etapach ($W_{\text{gazu},12} = 0$, $W_{\text{gazu},23} = nR(T_3 - T_2)$)'
        why: 'W przemianie izochorycznej $1 \to 2$ objętość się nie zmienia, więc praca wynosi zero; w izobarycznej $2 \to 3$ zachodzi $p_2\Delta V = nR(T_3 - T_2)$.'
      - eq: '\begin{gathered} W_{\text{gazu},13} = 0 + n R (T_3 - T_2) \\ = 0{,}50\ \text{mol} \cdot 8{,}31\ \frac{\text{J}}{\text{mol}\cdot\text{K}} \cdot 600\ \text{K} = +2\,493\ \text{J} \end{gathered}'
        op: 'Przeliczamy pracę wykonaną przez gaz na pracę sił zewnętrznych $W_{13} = -W_{\text{gazu},13}$ i wyznaczamy $Q_{13}$ z I zasady $\Delta U_{13} = Q_{13} + W_{13}$'
        why: 'Gaz się rozprężył, więc siły zewnętrzne wykonały pracę ujemną $W_{13} = -2\,493\ \text{J}$. Zatem $Q_{13} = \Delta U_{13} - W_{13} = \Delta U_{13} + W_{\text{gazu},13}$.'
      - eq: '\begin{gathered} W_{13} = -2\,493\ \text{J} \approx -2{,}49\ \text{kJ} \\ Q_{13} = 5\,609{,}25\ \text{J} - (-2\,493\ \text{J}) = 8\,102{,}25\ \text{J} \end{gathered}'
        op: 'Zaokrąglamy wyniki końcowe do trzech cyfr znaczących w kilodżulach'
        why: 'Kontrola etapami: $Q_{12} = n C_V(300) = 1\,869{,}75\ \text{J}$ oraz $Q_{23} = n C_p(600) = 6\,232{,}50\ \text{J}$, a suma wynosi dokładnie $8\,102{,}25\ \text{J}$!'
    final: '\Delta U_{13} \approx +5{,}61\ \text{kJ}, \quad W_{13} \approx -2{,}49\ \text{kJ}, \quad Q_{13} \approx +8{,}10\ \text{kJ}'
result: 'Gaz zwiększył energię wewnętrzną o $5{,}61\ \text{kJ}$, wykonał pracę $2{,}49\ \text{kJ}$ (praca sił zewnętrznych $W_{13} = -2{,}49\ \text{kJ}$) i pobrał łącznie $8{,}10\ \text{kJ}$ ciepła.'
```

## Sprawdzian diagnostyczny klasy II (8 pytań)

Zanim klikniesz pierwszą odpowiedź, możesz rzucić okiem na dwie krótkie karty dotyczące prawa Hubble'a oraz rozszerzalności cieplnej i własności wody.

```recap
title: Krótka kontrola przed sprawdzianem – kosmologia i rozszerzalność cieplna
prompt: Rozwiń kartę, jeśli chcesz przypomnieć prawo Hubble'a lub rozszerzalność ciał i anomalie wody.
tabs:
  - label: Prawo Hubble'a i rozszerzanie Wszechświata
    text: 'Galaktyki oddalają się od siebie z prędkością wprost proporcjonalną do odległości: $v = H_0 \cdot d$ ($H_0 \approx 70\ \text{km/(s}\cdot\text{Mpc)}$). Oznacza to, że przestrzeń rozszerza się jednorodnie bez żadnego wyróżnionego środka, a odwrotność stałej Hubble''a $\frac{1}{H_0}$ szacuje wiek Wszechświata (ok. $13{,}8\ \text{mld lat}$).'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/uklad-sloneczny-galaktyki-i-prawo-hubblea
    linkLabel: Otwórz lekcję o Wszechświecie i prawie Hubble'a
  - label: Rozszerzalność cieplna i anomalie wody
    text: 'Wydłużenie pręta wynosi $\Delta l = \alpha l_0 \Delta T$, a przyrost objętości izotropowego ciała stałego $\Delta V = \beta V_0 \Delta T$, gdzie $\beta \approx 3\alpha$. Woda ma maksimum gęstości w $4^\circ\text{C}$, a lód ma mniejszą gęstość niż woda ciekła, dzięki czemu jeziora zamarzają od góry.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/rozszerzalnosc-cieplna-energia-wewnetrzna-i-bilans-cieplny
    linkLabel: Otwórz lekcję o rozszerzalności cieplnej i anomaliach wody
```

```quiz
title: 'Sprawdzian końcowy klasy II: bryła sztywna, grawitacja, drgania i termodynamika'
questions:
  - question: 'Z tej samej wysokości na szczycie równi pochyłej puszczono jednocześnie ze spoczynku (bez poślizgu, pomijając opór powietrza i tarcie toczne) trzy jednorodne bryły: pełną kulę ($I = \frac{2}{5}mr^2$), pełny walec ($I = \frac{1}{2}mr^2$) oraz cienką obręcz ($I = mr^2$) o różnych masach i różnych promieniach. Która bryła dotrze do podnóża równi jako pierwsza?'
    options:
      - text: 'Bryła o największej masie – niezależnie od jej kształtu.'
        feedback: 'Masa $m$ oraz promień $r$ skracają się całkowicie w równaniu zachowania energii $mgh = \frac{1+c}{2}mv^2$!'
      - text: 'Pełna kula – ponieważ ma najmniejszy bezwymiarowy współczynnik rozkładu masy $c = \frac{2}{5}$.'
        correct: true
      - text: 'Cienka obręcz – ponieważ ma największy moment bezwładności $I = mr^2$.'
        feedback: 'Większy współczynnik $c$ oznacza, że większa część energii potencjalnej ucieka w ruch obrotowy zamiast w ruch postępowy, więc obręcz jest **najwolniejsza**!'
      - text: 'Wszystkie trzy bryły dotrą w tej samej chwili, bo przyspieszenie na równi zależy wyłącznie od $g\sin\alpha$.'
        feedback: 'Równość czasu zjazdu zachodzi tylko przy **ślizganiu bez tarcia** (punkt materialny). W toczeniu bez poślizgu decyduje kształt (współczynnik $c$).'
    explanation: |
      Z zasady zachowania energii dla bryły o $I_{\text{SM}} = c\,mr^2$ otrzymujemy $v = \sqrt{\frac{2gh}{1 + c}}$. Ponieważ dla kuli $c = 0{,}4$, dla walca $c = 0{,}5$, a dla obręczy $c = 1{,}0$, największą prędkość (i przyspieszenie) ma zawsze pełna kula – niezależnie od masy i promienia.
  - question: 'Osoba wirująca na łyżwach na lodzie bez tarcia ($M_{\text{zewn}} = 0$) przyciąga ramiona do tułowia, zmniejszając swój moment bezwładności dokładnie dwukrotnie ($I_2 = \frac{1}{2}I_1$). Jak zmieniają się jej prędkość kątowa $\omega$ oraz energia kinetyczna ruchu obrotowego $E_{k,\text{obr}}$?'
    options:
      - text: 'Prędkość kątowa rośnie $2$ razy, a energia kinetyczna pozostaje stała.'
        feedback: 'Sprawdź ze wzoru $E_{k,\text{obr}} = \frac{L^2}{2I}$: skoro $L = \text{const}$, a $I$ zmalało $2$ razy, to energia kinetyczna **nie może** pozostać stała!'
      - text: 'Prędkość kątowa rośnie $4$ razy, a energia kinetyczna rośnie $2$ razy.'
        feedback: 'Z zasady zachowania momentu pędu $I_1\omega_1 = I_2\omega_2$ prędkość kątowa rośnie odwrotnie proporcjonalnie do pierwszej potęgi $I$, czyli $2$ razy.'
      - text: 'Prędkość kątowa maleje $2$ razy, a energia kinetyczna maleje $2$ razy.'
        feedback: 'Przyciągnięcie ramion zmniejsza moment bezwładności i **przyspiesza** obrót, a nie go zwalnia.'
      - text: 'Prędkość kątowa rośnie $2$ razy, a energia kinetyczna rośnie $2$ razy (kosztem pracy mięśni).'
        correct: true
    explanation: |
      Z zasady zachowania momentu pędu $L = I_1\omega_1 = I_2\omega_2 = \text{const}$ wynika $\omega_2 = 2\omega_1$. Wtedy energia kinetyczna wynosi:

      $$
      E_{k,2} = \frac{1}{2}I_2\omega_2^2 = \frac{1}{2}\left(\frac{1}{2}I_1\right)(2\omega_1)^2 = 2 \cdot \left(\frac{1}{2}I_1\omega_1^2\right) = 2 E_{k,1}
      $$

      Dodatkowa energia pochodzi z dodatniej pracy mięśni przyciągających ręce do osi obrotu.
  - question: 'Przyspieszenie grawitacyjne na powierzchni Ziemi o promieniu $R_Z$ wynosi $g_0$. Ile wynosi wartość przyspieszenia grawitacyjnego $g(h)$ na wysokości $h = R_Z$ nad powierzchnią Ziemi?'
    options:
      - text: '$\frac{1}{4} g_0$'
        correct: true
      - text: '$\frac{1}{2} g_0$'
        feedback: 'Siła grawitacji maleje odwrotnie proporcjonalnie do **kwadratu** odległości od środka planety ($r = 2R_Z \implies r^2 = 4R_Z^2$), a nie liniowo!'
      - text: '$g_0$'
        feedback: 'Pułapka nr 2! Odległość od **środka** Ziemi wynosi $r = R_Z + h = 2R_Z$, a nie $h = R_Z$.'
      - text: '$0$'
        feedback: 'Na wysokości $R_Z$ (ok. $6\,370\ \text{km}$) grawitacja Ziemi jest wciąż bardzo silna (stanowi $25\%$ wartości na powierzchni) – to właśnie ona utrzymuje satelity na orbitach!'
    explanation: |
      Odległość punktu od środka Ziemi wynosi $r = R_Z + h = 2R_Z$. Ze wzoru $g(h) = g_0\left(\frac{R_Z}{R_Z + h}\right)^2$:

      $$
      g(R_Z) = g_0\left(\frac{R_Z}{2R_Z}\right)^2 = \frac{1}{4} g_0
      $$
  - question: 'Odległa galaktyka B leży trzy razy dalej od Drogi Mlecznej niż galaktyka A ($d_B = 3 d_A$). Zgodnie z prawem Hubble''a ($v = H_0 d$) jak ma się prędkość kosmologicznego oddalania galaktyki B ($v_B$) do prędkości oddalania galaktyki A ($v_A$)?'
    options:
      - text: '$v_B = v_A$'
        feedback: 'W jednorodnie rozszerzającej się przestrzeni odleglejsze galaktyki oddalają się szybciej – między nami a nimi przybywa więcej przestrzeni w każdej sekundzie.'
      - text: '$v_B = \frac{1}{3} v_A$'
        feedback: 'W prawie Hubble''a $v = H_0 d$ prędkość ucieczki jest **wprost**, a nie odwrotnie proporcjonalna do odległości.'
      - text: '$v_B = 3 v_A$'
        correct: true
      - text: '$v_B = 9 v_A$'
        feedback: 'Zależność Hubble''a jest liniowa względem odległości $d$, a nie kwadratowa.'
    explanation: |
      Z prawa Hubble'a $v = H_0 d$ dla stałej $H_0$ otrzymujemy $\frac{v_B}{v_A} = \frac{d_B}{d_A} = 3$, czyli $v_B = 3v_A$.
  - question: 'Oscylator harmoniczny wykonuje nietłumione drgania o amplitudzie $A$. Przy jakim wychyleniu $|x|$ energia kinetyczna oscylatora jest dokładnie równa jego energii potencjalnej ($E_k = E_p$)?'
    options:
      - text: '$|x| = \frac{A}{2}$'
        feedback: 'Pułapka nr 4! Dla $|x| = \frac{A}{2}$ mamy $E_p = \frac{1}{4}E$, a $E_k = \frac{3}{4}E$, czyli energia kinetyczna jest aż trzy razy większa od potencjalnej.'
      - text: '$|x| = \frac{A}{\sqrt{2}} \approx 0{,}71\,A$'
        correct: true
      - text: '$|x| = \frac{A}{4}$'
        feedback: 'Dla $|x| = \frac{A}{4}$ energia potencjalna stanowi zaledwie $\frac{1}{16}E$, a kinetyczna $\frac{15}{16}E$.'
      - text: '$|x| = A$'
        feedback: 'W punkcie skrajnym ($|x| = A$) oscylator chwilowo zatrzymuje się ($E_k = 0$), więc cała energia jest potencjalna ($E_p = E$).'
    explanation: |
      Równość $E_k = E_p$ oznacza $E_p = \frac{1}{2}E$, czyli:

      $$
      \frac{1}{2} k x^2 = \frac{1}{2}\left(\frac{1}{2} k A^2\right) \implies x^2 = \frac{A^2}{2} \implies |x| = \frac{A}{\sqrt{2}}
      $$
  - question: 'Wahadło matematyczne wykonujące drgania o małej amplitudzie i okresie $T_0 = 2{,}0\ \text{s}$ w spoczywającej windzie zaczyna drgać w windzie ruszającej pionowo **w górę** ze stałym przyspieszeniem o wartości $a = 3g$. Ile wynosi okres drgań tego wahadła $T$ podczas przyspieszania windy?'
    options:
      - text: '$1{,}0\ \text{s}$'
        correct: true
      - text: '$4{,}0\ \text{s}$'
        feedback: 'Przy przyspieszaniu w górę efektywne przyspieszenie rośnie ($g_{\text{ef}} = g + a$), co wzmacnia siłę zwracającą i **skraca** okres drgań, a nie go wydłuża!'
      - text: '$2{,}0\ \text{s}$'
        feedback: 'W układzie nieinercjalnym windy działa w dół siła bezwładności $ma$, która zwiększa efektywne przyspieszenie do $g_{\text{ef}} = g + a = 4g$.'
      - text: '$0{,}50\ \text{s}$'
        feedback: 'Okres zależy od **pierwiastka** z $g_{\text{ef}}$ ($T \propto \frac{1}{\sqrt{g_{\text{ef}}}}$), więc czterokrotny wzrost $g_{\text{ef}}$ skraca okres $\sqrt{4} = 2$ razy, a nie $4$ razy.'
    explanation: |
      W windzie przyspieszającej w górę z przyspieszeniem $a = 3g$ efektywne przyspieszenie wynosi $g_{\text{ef}} = g + a = 4g$. Zatem:

      $$
      T = 2\pi\sqrt{\frac{l}{4g}} = \frac{1}{2}\left(2\pi\sqrt{\frac{l}{g}}\right) = \frac{T_0}{2} = 1{,}0\ \text{s}
      $$
  - question: 'Gaz doskonały w izolowanym termicznie cylindrze (przemiana adiabatyczna, $Q = 0$) zostaje szybko sprężony, przy czym siły zewnętrzne wykonują nad gazem pracę $W = +300\ \text{J}$. Jak zmieniają się energia wewnętrzna $\Delta U$ oraz temperatura bezwzględna $T$ tego gazu?'
    options:
      - text: '$\Delta U = -300\ \text{J}$, temperatura gazu maleje.'
        feedback: 'Pułapka nr 7! Przy sprężaniu siły zewnętrzne dostarczają gazowi energię ($W > 0$), więc z $\Delta U = Q + W = 0 + 300\ \text{J}$ energia wewnętrzna **rośnie**!'
      - text: '$\Delta U = 0\ \text{J}$, temperatura gazu nie zmienia się.'
        feedback: 'Brak wymiany ciepła ($Q = 0$) nie oznacza stałej temperatury! Energię wewnętrzną gazu można zmienić pracą (tak nagrzewa się pompka rowerowa).'
      - text: '$\Delta U = +150\ \text{J}$, ponieważ połowa pracy ucieka jako ciepło.'
        feedback: 'W przemianie adiabatycznej cylinder jest izolowany termicznie ($Q = 0$), więc **cała** praca $W$ zwiększa energię wewnętrzną gazu.'
      - text: '$\Delta U = +300\ \text{J}$, temperatura gazu rośnie.'
        correct: true
    explanation: |
      Z pierwszej zasady termodynamiki $\Delta U = Q + W$ dla przemiany adiabatycznej ($Q = 0$) otrzymujemy $\Delta U = W = +300\ \text{J} > 0$. Ponieważ energia wewnętrzna gazu doskonałego rośnie, jego temperatura bezwzględna $T$ również rośnie.
  - question: 'W czterostopniowym zamkniętym cyklu silnika cieplnego gaz na kolejnych czterech odcinkach o stałym znaku wymiany ciepła wymienia z otoczeniem ciepło: $Q_1 = +500\ \text{J}$, $Q_2 = +300\ \text{J}$, $Q_3 = -400\ \text{J}$ oraz $Q_4 = -200\ \text{J}$. Ile wynosi sprawność $\eta$ tego silnika?'
    options:
      - text: '$100\%$'
        feedback: 'Pułapka nr 6! Wstawiono do mianownika sumę wszystkich czterech $Q_i$ (równą $200\ \text{J}$), podczas gdy w mianowniku ma być wyłącznie ciepło **pobrane** ($Q_{\text{pobr}} = Q_1 + Q_2 = 800\ \text{J}$).'
      - text: '$75\%$'
        feedback: '$75\% = \frac{600}{800}$ to ułamek ciepła **oddanego** do chłodnicy ($\frac{|Q_{\text{odd}}|}{Q_{\text{pobr}}}$), a nie sprawność!'
      - text: '$25\%$'
        correct: true
      - text: '$33{,}3\%$'
        feedback: 'Podzielono pracę użyteczną $200\ \text{J}$ przez $|Q_{\text{odd}}| = 600\ \text{J}$ zamiast przez ciepło pobrane $Q_{\text{pobr}} = 800\ \text{J}$.'
    explanation: |
      Ciepło pobrane to suma wyłącznie dodatnich wartości: $Q_{\text{pobr}} = 500\ \text{J} + 300\ \text{J} = 800\ \text{J}$. Ciepło oddane ma wartość $|Q_{\text{odd}}| = 400\ \text{J} + 200\ \text{J} = 600\ \text{J}$. Praca użyteczna w cyklu wynosi $W_{\text{uż}} = 800\ \text{J} - 600\ \text{J} = 200\ \text{J}$, stąd:

      $$
      \eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}} = \frac{200\ \text{J}}{800\ \text{J}} = 0{,}25 = 25\%
      $$
```

```callout
kind: podsumowanie
title: Podsumowanie i jak ocenić swój wynik sprawdzianu klasy II
text: |
  Policz liczbę poprawnych odpowiedzi uzyskanych przy pierwszej próbie (maksymalnie $8$ punktów):
  - **7–8 punktów:** znakomite opanowanie całego programu klasy II fizyki rozszerzonej – bryła sztywna, grawitacja, drgania harmoniczne i termodynamika tworzą już spójny warsztat maturalny.
  - **5–6 punktów:** bardzo dobra baza, lecz pojedyncze pułapki wciąż kosztują punkty – odszukaj w tabeli siedmiu pułapek lekcje odpowiadające pytaniom z pomyłką i powtórz odpowiednie zadania warsztatowe.
  - **0–4 punkty:** wróć systematycznie do fundamentów odpowiednich działów: [dynamiki ruchu obrotowego](/lekcja/pp2026-lo-2-fizyka-rozszerzony/dynamika-ruchu-obrotowego-i-moment-bezwladnosci), [orbit i prędkości kosmicznych](/lekcja/pp2026-lo-2-fizyka-rozszerzony/orbity-prawa-keplera-i-predkosci-kosmiczne), [energii drgań harmonicznych](/lekcja/pp2026-lo-2-fizyka-rozszerzony/energia-drgan-tlumienie-i-rezonans) oraz [pierwszej zasady i cykli termodynamicznych](/lekcja/pp2026-lo-2-fizyka-rozszerzony/cykle-termodynamiczne-silniki-pompy-i-druga-zasada), a następnie przelicz jeszcze raz oba warsztaty maturalne.
  - **Złota reguła przed klasą III i maturą:** każde zadanie rozpoczynaj od podziału procesu na etapy i sprawdzenia założeń modelu, wyprowadzaj wzór końcowy na literach z kontrolą jednostek SI, a temperatury w gazach i sprawności Carnota wyrażaj bezwzględnie w kelwinach.
```
