---
title: "Siła elektrodynamiczna, oddziaływanie dwóch przewodników z prądem i silnik elektryczny"
requirements: ["IX.2", "IX.5", "IX.7"]
minutes: 50
status: recenzja
goals:
  - zdefiniujesz wektor indukcji magnetycznej przez maksymalną siłę elektrodynamiczną oraz obliczysz siłę działającą na prostoliniowy przewód w polu magnetycznym,
  - wyznaczysz kierunek i zwrot siły elektrodynamicznej za pomocą reguły lewej dłoni i rozwiążesz zadania z równowagą przewodników w polu magnetycznym,
  - wyprowadzisz wzór na siłę oddziaływania dwóch długich równoległych przewodników z prądem i uzasadnisz przyciąganie prądów zgodnych oraz odpychanie przeciwnych,
  - obliczysz moment obrotowy działający na ramkę z prądem w jednorodnym polu magnetycznym oraz wyjaśnisz rolę komutatora w silniku prądu stałego.
keywords: [siła elektrodynamiczna, indukcja magnetyczna, tesla, reguła lewej dłoni, oddziaływanie przewodników z prądem, para sił, moment obrotowy ramki, silnik elektryczny, komutator, wirnik, stojan]
---

## Jak pole magnetyczne wprawia w ruch głośnik, pociąg i silnik elektryczny?

W poprzedniej lekcji przekonaliśmy się, że prąd płynący w miedzianym przewodzie wytwarza wokół siebie pole magnetyczne i potrafi obrócić igłę kompasu. Ale w fizyce obowiązuje **III zasada dynamiki Newtona** (zasada akcji i reakcji): skoro przewód z prądem działa siłą magnetyczną na magnes, to magnes musi działać taką samą co do wartości, lecz przeciwnie skierowaną siłą na przewód z prądem!

Działanie siły magnetycznej na prąd możesz zaobserwować na własne oczy w prostym eksperymencie szkolnym – i usłyszeć każdego dnia w słuchawkach lub głośniku. Miedziana cewka głośnika spoczywa między biegunami trwałego magnesu. Gdy płynie przez nią zmienny prąd z wzmacniacza, pole magnetyczne wypycha i wciąga cewkę razem z membraną setki razy na sekundę, wprawiając powietrze w drgania. Ta sama siła – zwana **siłą elektrodynamiczną** – obraca wirnik wiatraka, napędza tramwaje, samochody elektryczne i potężne dźwigi przemysłowe.

W tej lekcji zapiszemy ścisłą definicję indukcji magnetycznej, opanujemy regułę lewej dłoni bez ryzyka pomyłki, wyprowadzimy wzór na przyciąganie i odpychanie dwóch równoległych przewodów z prądem, a na koniec policzymy moment obrotowy w silniku elektrycznym i zrozumiemy, dlaczego silnik prądu stałego bez komutatora zatrzymałby się po ćwierć obrotu.

```recap
title: Zanim zaczniesz – odśwież pole magnetyczne, dynamikę i moment siły
prompt: Jeśli potrzebujesz szybkiego przypomnienia wcześniejszych wzorów lub reguł, otwórz wybraną kartę.
tabs:
  - label: Pole magnetyczne przewodu
    text: 'Długi prostoliniowy przewód z prądem $I$ wytwarza w odległości $r$ pole magnetyczne o indukcji $B = \frac{\mu_0 I}{2\pi r}$ ($\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$). Zwrot kołowych linii pola wyznacza reguła prawej dłoni.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/pole-magnetyczne-przewodnika-zwojnicy-i-ferromagnetyki
    linkLabel: Przypomnij pole magnetyczne przewodnika
  - label: Siła elektrodynamiczna (podstawy)
    text: 'Przewód z prądem umieszczony w zewnętrznym polu magnetycznym doznaje siły elektrodynamicznej, która znika, gdy przewód jest równoległy do linii pola, i osiąga maksimum, gdy jest do nich prostopadły.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/sila-elektrodynamiczna-lorentza-i-silnik
    linkLabel: Przypomnij podstawy siły elektrodynamicznej i silnika
  - label: Moment siły i para sił
    text: 'Dwie siły o równych wartościach $F$ i przeciwnych zwrotach działające na równoległych prostych odległych o $d_{\perp}$ tworzą **parę sił**. Ich wypadkowa siła wynosi zero, ale wypadkowy moment obrotowy wynosi $M = F \cdot d_{\perp}$ ($\text{N}\cdot\text{m}$).'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/srodek-masy-i-statyka-bryly-sztywnej
    linkLabel: Przypomnij moment siły i równowagę bryły sztywnej
  - label: Równowaga sił i III zasada Newtona
    text: 'Ciało pozostaje w spoczynku, gdy suma wektorowa działających na nie sił wynosi zero ($\sum F_x = 0$, $\sum F_y = 0$). Siły wzajemnego oddziaływania dwóch ciał (akcja i reakcja) mają zawsze równe wartości i przeciwne zwroty.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Przypomnij zasady dynamiki Newtona
```

## Siła elektrodynamiczna i ścisła definicja indukcji magnetycznej

Wyobraź sobie prosty, sztywny odcinek miedzianego drutu o długości $l$ zawieszony na dwóch miękkich przewodach między biegunami podkowiastego magnesu, gdzie pole magnetyczne $\vec{B}$ jest jednorodne. Gdy zamkniemy obwód i puścimy przez pręt prąd o natężeniu $I$, pręt wyraźnie wychyli się w bok – działa na niego **siła elektrodynamiczna** $\vec{F}$ (nazywana też **siłą Ampère’a**).

Seria pomiarów dynamometrem pozwala ustalić cztery proste prawidłowości:
- wartość siły $F$ jest wprost proporcjonalna do natężenia prądu $I$ (dwa razy większy prąd oznacza dwa razy większą siłę),
- wartość siły $F$ jest wprost proporcjonalna do długości odcinka przewodu $l$ zanurzonego w polu magnetycznym,
- siła zależy od kąta $\alpha$ między kierunkiem przewodu (umownym zwrotem prądu) a wektorem indukcji $\vec{B}$ dokładnie jak funkcja $\sin\alpha$: osiąga największą wartość $F_{\max}$, gdy przewód jest **prostopadły** do linii pola ($\alpha = 90^\circ$, $\sin 90^\circ = 1$), a spada do **zera**, gdy przewód leży **równolegle** do linii pola ($\alpha = 0^\circ$ lub $\alpha = 180^\circ$, $\sin\alpha = 0$),
- stosunek $\frac{F_{\max}}{I l}$ nie zależy od wybranego drutu ani natężenia prądu – zależy wyłącznie od właściwości samego pola magnetycznego w tym miejscu. To właśnie ten iloraz stanowi ścisłą definicję wartości wektora indukcji magnetycznej $B$!

```callout
kind: definicja
title: Definicja indukcji magnetycznej i wzór na siłę elektrodynamiczną
text: |
  Wartość wektora **indukcji magnetycznej** $\vec{B}$ w jednorodnym polu magnetycznym definiujemy jako iloraz maksymalnej siły elektrodynamicznej $F_{\max}$ działającej na prostoliniowy odcinek przewodu ustawiony prostopadle do linii pola przez iloczyn natężenia prądu $I$ i długości odcinka $l$:

  $$
  B = \frac{F_{\max}}{I l}
  $$

  Stąd wynika dokładna postać jednostki SI indukcji magnetycznej – **tesli** ($\text{T}$):

  $$
  1\ \text{T} = 1\ \frac{\text{N}}{\text{A}\cdot\text{m}} = 1\ \frac{\text{kg}}{\text{A}\cdot\text{s}^2}
  $$

  W ogólności, gdy prostoliniowy przewód o długości $l$ z prądem $I$ tworzy z liniami jednorodnego pola magnetycznego $\vec{B}$ kąt $\alpha$, wartość **siły elektrodynamicznej** wynosi:

  $$
  F = B I l \sin\alpha
  $$

  Kierunek wektora siły elektrodynamicznej $\vec{F}$ jest zawsze **prostopadły jednocześnie do przewodu oraz do wektora indukcji magnetycznej $\vec{B}$**.
```

### Jak bezbłędnie wyznaczyć zwrot siły elektrodynamicznej? Reguła lewej dłoni

W zadaniach z magnetyzmu mamy dwie różne reguły dłoni – nigdy ich nie myl!
- **Prawa dłoń** odpowiada na pytanie: „jakie **pole** $\vec{B}$ wytwarza dany prąd $I$?” (przyczyna $\to$ pole).
- **Lewa dłoń** odpowiada na pytanie: „jaka **siła** $\vec{F}$ działa na prąd $I$ umieszczony w zewnętrznym polu $\vec{B}$?” (pole + prąd $\to$ siła).

```callout
kind: zapamietaj
title: Reguła lewej dłoni (dla siły elektrodynamicznej)
text: |
  Wyprostuj otwartą **lewą dłoń** i odchyl kciuk pod kątem prostym ($90^\circ$) w płaszczyźnie dłoni (jak literę L). Ustaw dłoń tak, aby:
  1. **linie pola magnetycznego $\vec{B}$** (składowa prostopadła do przewodu) **wbijały się w wewnętrzną stronę dłoni** (tę, którą klaszczesz),
  2. **cztery wyprostowane palce** wskazywały **umowny kierunek prądu $I$** (od $+$ do $-$).

  Wówczas odchylony **kciuk** wskaże dokładny **kierunek i zwrot siły elektrodynamicznej $\vec{F}$**.

  *Szybka kontrola:* jeśli odwrócisz **albo** kierunek prądu $I$, **albo** zwrot pola $\vec{B}$, zwrot siły $\vec{F}$ odwraca się na przeciwny. Jeśli odwrócisz **oba naraz**, zwrot siły pozostaje ten sam!
```

Uwaga na typową pułapkę w zadaniach z prętem spoczywającym na równi pochyłej w pionowym polu magnetycznym! Ponieważ siła elektrodynamiczna $\vec{F}$ musi być prostopadła do wektora $\vec{B}$, to w **pionowym** polu magnetycznym siła działająca na poziomy pręt jest **ściśle pozioma**, a **NIE** równoległa do powierzchni równi. Prześledźmy to bardzo dokładnie w pierwszym przykładzie.

```recap
title: Narzędzie fizyczne – równowaga na równi pochyłej i trygonometria
prompt: W zadaniach z prętem w polu magnetycznym na równi pochyłej rozkładamy siły wzdłuż równi i prostopadle do niej, korzystając z funkcji trygonometrycznych kąta nachylenia równi.
tabs:
  - label: Rozkład sił na równi
    text: 'Na gładkiej równi pochyłej o kącie nachylenia $\theta$ składowa siły ciężkości ściągająca ciało w dół wzdłuż równi wynosi $Q_{\parallel} = mg\sin\theta$, natomiast siła pozioma $\vec{F}$ ma składową wzdłuż równi równą $F_{\parallel} = F\cos\theta$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-na-rowni-pochylej-i-pomiar-tarcia
    linkLabel: Przypomnij rozkład sił na równi pochyłej
  - label: Tangens kąta ostrego
    text: 'Iloraz sinusa i cosinusa tego samego kąta to tangens: $\frac{\sin\theta}{\cos\theta} = \tan\theta$. Dla kąta $30^\circ$: $\sin 30^\circ = \frac{1}{2}$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\tan 30^\circ = \frac{\sqrt{3}}{3}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Przypomnij funkcje trygonometryczne kąta ostrego
```

```derivation
title: 'Przykład 1 – Pręt z prądem w równowadze na gładkiej równi w pionowym polu B'
intro: 'Po dwóch równoległych, gładkich (beztarciowych) szynach nachylonych do poziomu pod kątem $\theta = 30^\circ$ (opadających w prawo na rysunku przekroju pionowego) może zsuwać się poziomy pręt miedziany o masie $m = 60\ \text{g}$ ($0{,}060\ \text{kg}$), ułożony prostopadle do szyn i do płaszczyzny przekroju rysunku. Odległość między szynami (długość aktywnej części pręta w obwodzie) wynosi $l = 0{,}40\ \text{m}$. Cały układ znajduje się w jednorodnym polu magnetycznym o indukcji $B = 0{,}50\ \text{T}$ skierowanym **pionowo w górę**. Przyjmujemy $g = 10\ \text{m/s}^2$. Wyznacz kierunek przepływu prądu oraz jego natężenie $I$, przy którym pręt pozostanie w spoczynku na równi.'
idea: 'Pręt leży poziomo (prostopadle do płaszczyzny przekroju równi), a pole $\vec{B}$ jest pionowe, więc kąt między prętem a $\vec{B}$ wynosi $\alpha = 90^\circ$ i siła elektrodynamiczna $F_e = B I l$ działa **poziomo**. Aby powstrzymać zsuwanie się pręta w dół w prawo, siła $\vec{F}_e$ musi działać poziomo w lewo (w głąb równi), a jej składowa skierowana wzdłuż równi w górę ($F_e\cos\theta$) musi zrównoważyć składową ciężaru skierowaną wzdłuż równi w dół ($mg\sin\theta$).'
task: 'I = \frac{m g \tan\theta}{B l}'
steps:
  - text: 'Najpierw ustalamy kierunek prądu z **reguły lewej dłoni**. Chcemy, aby siła $\vec{F}_e$ była skierowana poziomo **w lewo** (kciuk w lewo), podczas gdy linie pola $\vec{B}$ biegną **pionowo w górę** (wbijają się w wewnętrzną stronę dłoni od dołu – dłoń skierowana wnętrzem w dół). W takim ustawieniu cztery wyprostowane palce lewej dłoni wskazują **przed płaszczyznę rysunku, ku obserwatorowi ($\odot$)**. Ponieważ pręt jest prostopadły do pionowego pola ($\alpha = 90^\circ$), wartość siły elektrodynamicznej wynosi:'
    eq: 'F_e = B I l \sin 90^\circ = B I l'
    op: 'Zapisujemy warunek równowagi sił wzdłuż osi $OX$ skierowanej wzdłuż równi w górę'
    why: 'Pozioma siła $\vec{F}_e$ skierowana w lewo daje dodatnią składową $+F_e\cos\theta$ skierowaną w górę równi, natomiast składowa siły ciężkości $-mg\sin\theta$ ściąga pręt w dół równi (siła reakcji szyn $\vec{R}$ jest prostopadła do powierzchni równi, więc jej rzut na oś $OX$ wynosi zero).'
  - eq: 'F_e \cos\theta - m g \sin\theta = 0'
    op: 'Przenosimy $mg\sin\theta$ na prawą stronę i podstawiamy $F_e = B I l$'
    why: 'Otrzymujemy równanie wiążące natężenie prądu $I$ z ciężarem pręta i kątem nachylenia równi.'
  - eq: 'B I l \cos\theta = m g \sin\theta'
    op: 'Dzielimy obie strony przez $B l \cos\theta$ i zastępujemy iloraz $\frac{\sin\theta}{\cos\theta}$ przez $\tan\theta$'
    why: 'Wyznaczamy wzór symboliczny na szukane natężenie $I$. Przy polu **pionowym** we wzorze pojawia się $\tan\theta$ (gdyby pole $\vec{B}$ było prostopadłe do powierzchni równi, siła $\vec{F}_e$ działałaby równolegle do równi i zamiast $\tan\theta$ wystąpiłby $\sin\theta$!).'
  - eq: 'I = \frac{m g \tan\theta}{B l}'
    op: 'Kontrolujemy jednostki SI i podstawiamy dane liczbowe'
    why: 'Ponieważ $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$ oraz $1\ \text{T}\cdot\text{m} = 1\ \text{N/A}$, jednostką ułamka $\frac{\text{N}}{\text{T}\cdot\text{m}}$ jest amper ($\text{A}$), a $\tan 30^\circ = \frac{\sqrt{3}}{3}$ jest wielkością bezwymiarową.'
  - eq: '\begin{gathered} I = \frac{0{,}060\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot \frac{\sqrt{3}}{3}}{0{,}50\ \text{T} \cdot 0{,}40\ \text{m}} \\ I = \frac{0{,}60 \cdot \frac{\sqrt{3}}{3}}{0{,}20}\ \text{A} = \frac{0{,}20\sqrt{3}}{0{,}20}\ \text{A} \end{gathered}'
    op: 'Skracamy $0{,}20$ i podajemy wynik dokładny oraz przybliżony'
    why: '$\sqrt{3} \approx 1{,}732$, więc po zaokrągleniu do trzech cyfr znaczących otrzymujemy $1{,}73\ \text{A}$.'
final: 'I = \sqrt{3}\ \text{A} \approx 1{,}73\ \text{A}\ (\text{zwrot } \odot,\ \text{ku obserwatorowi})'
result: 'Aby pręt pozostał w spoczynku na gładkiej równi, musi w nim płynąć prąd o natężeniu $I = \sqrt{3}\ \text{A} \approx 1{,}73\ \text{A}$ skierowany ku obserwatorowi ($\odot$). Wartość siły nacisku pręta na szyny wynosi przy tym $R = mg\cos\theta + F_e\sin\theta$ – pozioma siła magnetyczna dodatkowo dociska pręt do równi.'
```

## Oddziaływanie dwóch długich równoległych przewodników z prądem

Postawmy teraz obok siebie dwa bardzo długie (w idealizacji: nieskończenie długie), cienkie, równoległe przewody w odległości $d$ znacznie mniejszej od ich długości i puśćmy w nich prądy o natężeniach $I_1$ oraz $I_2$. Czy te dwa miedziane druty będą na siebie działać siłą, choć oba są elektrycznie obojętne (ładunek dodatnich jonów sieci równoważy ładunek swobodnych elektronów)? **Tak!** Bo każdy z nich wytwarza pole magnetyczne, w którym znajduje się drugi przewód z prądem.

Wyprowadźmy tę siłę krok po kroku – to jedno z najbardziej eleganckich wyprowadzeń w całym elektromagnetyzmie:
1. **Przewód 1 jako źródło pola:** w odległości $d$ (czyli dokładnie w miejscu, gdzie biegnie przewód 2) przewód 1 wytwarza pole magnetyczne o wartości indukcji:
   $$
   B_1 = \frac{\mu_0 I_1}{2\pi d}
   $$
   Linie tego pola są okręgami leżącymi w płaszczyźnie prostopadłej do obu przewodów, więc wektor $\vec{B}_1$ w miejscu przewodu 2 jest **ściśle prostopadły do przewodu 2** ($\alpha = 90^\circ$).
2. **Przewód 2 jako odbiornik siły:** na odcinek o długości $l$ przewodu 2, w którym płynie prąd $I_2$, pole $\vec{B}_1$ działa siłą elektrodynamiczną:
   $$
   F_{12} = B_1 I_2 l \sin 90^\circ = \left(\frac{\mu_0 I_1}{2\pi d}\right) I_2 l = \frac{\mu_0 I_1 I_2 l}{2\pi d}
   $$
3. **Symetria i III zasada Newtona:** dokładnie tak samo przewód 2 wytwarza w miejscu przewodu 1 pole $B_2 = \frac{\mu_0 I_2}{2\pi d}$, które działa na odcinek $l$ przewodu 1 siłą $F_{21} = B_2 I_1 l$, czyli ponownie $F_{21} = \frac{\mu_0 I_1 I_2 l}{2\pi d}$. Obie siły mają identyczną wartość $F_{12} = F_{21}$ – nawet wtedy, gdy $I_1$ jest dziesięć razy większe od $I_2$!

A czy przewody się **przyciągają**, czy **odpychają**? Sprawdź to obiema dłońmi dla dwóch pionowych przewodów (przewód 1 po lewej, przewód 2 po prawej):
- **Prądy zgodne (oba w górę):** obejmij prawą dłonią przewód 1 (kciuk w górę) – po jego prawej stronie (w miejscu przewodu 2) palce wbijają się **za płaszczyznę rysunku ($\otimes$)**. Teraz przyłóż **lewą** dłoń do przewodu 2: linie $\vec{B}_1$ ($\otimes$) wbijają się w dłoń skierowaną wnętrzem ku Tobie, cztery palce w górę (zgodnie z $I_2$) – kciuk wskazuje **w lewo**, czyli w stronę przewodu 1! Oba przewody się **przyciągają**.
- **Prądy przeciwne ($I_1$ w górę, $I_2$ w dół):** w miejscu przewodu 2 pole $\vec{B}_1$ nadal idzie za kartkę ($\otimes$), ale cztery palce lewej dłoni kierujemy teraz w dół ($I_2$) – kciuk obraca się **w prawo**, czyli od przewodu 1! Oba przewody się **odpychają**.

```callout
kind: definicja
title: Siła wzajemnego oddziaływania dwóch równoległych przewodników z prądem
text: |
  W modelu dwóch bardzo długich (nieskończenie długich), cienkich, prostoliniowych i równoległych przewodów umieszczonych w próżni (lub powietrzu) w odległości $d$ od siebie, w których płyną prądy $I_1$ i $I_2$, na odcinki o długości $l$ obu przewodów działają równe co do wartości siły (zgodnie z III zasadą Newtona):

  $$
  F = \frac{\mu_0 I_1 I_2 l}{2\pi d} \qquad \text{lub w przeliczeniu na jednostkę długości:} \qquad \frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi d}
  $$

  **Zasada kierunku oddziaływania:**
  - prądy o **zwrotach zgodnych** **przyciągają się**,
  - prądy o **zwrotach przeciwnych** **odpychają się**.

  *Ciekawostka historyczna:* przez ponad 70 lat (do reformy układu SI w 2019 roku) dokładnie ten wzór służył jako definicja **ampera** – $1\ \text{A}$ był prądem, przy którym dwa przewody w odległości $1\ \text{m}$ przyciągały się siłą dokładnie $2 \cdot 10^{-7}\ \text{N}$ na każdy metr długości.
```

```derivation
title: 'Przykład 2 – Siła między przewodami i magnetyczna lewitacja górnego drutu'
intro: 'a) Dwa długie, równoległe przewody położone w odległości $d_1 = 5{,}0\ \text{cm}$ ($0{,}050\ \text{m}$) od siebie przewodzą prądy $I_1 = 20\ \text{A}$ i $I_2 = 30\ \text{A}$. Oblicz wartość siły działającej na odcinek $l = 1{,}0\ \text{m}$ każdego przewodu oraz określ jej charakter dla prądów zgodnych i przeciwnych. b) Przez sztywny, nieruchomy, poziomy dolny przewód płynie prąd $I_1'' = 80\ \text{A}$. Dokładnie $d_2 = 2{,}0\ \text{cm}$ ($0{,}020\ \text{m}$) pionowo nad nim umieszczono równoległy, lekki, swobodny przewód o masie przypadającej na jednostkę długości $\frac{m}{l} = 8{,}0\ \text{g/m}$ ($8{,}0 \cdot 10^{-3}\ \text{kg/m}$). Jaki zwrot i jakie natężenie prądu $I_2''$ musi płynąć w górnym przewodzie, aby unosił się on w powietrzu w równowadze? Przyjmujemy $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$ i $g = 10\ \text{m/s}^2$.'
idea: 'W części a) stosujemy wprost wzór na oddziaływanie długich równoległych przewodników. W części b) górny przewód musi być odpychany pionowo w górę (prądy przeciwne!), a siła odpychania przypadająca na jednostkę długości musi zrównoważyć ciężar jednostki długości przewodu: $\frac{F}{l} = \frac{m}{l} g$.'
parts:
  - label: 'a) siła na 1,0 m długości przewodów'
    task: 'F = \frac{\mu_0 I_1 I_2 l}{2\pi d_1}'
    steps:
      - text: 'Zapisujemy wzór na wartość siły wzajemnego oddziaływania dwóch równoległych przewodów:'
        eq: 'F = \frac{\mu_0 I_1 I_2 l}{2\pi d_1}'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe (skracając $\frac{\mu_0}{2\pi} = 2 \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$)'
        why: 'Jednostka: $\frac{\text{N}}{\text{A}^2} \cdot \frac{\text{A}\cdot\text{A}\cdot\text{m}}{\text{m}} = \text{N}$ (ponieważ $1\ \text{T}\cdot\text{m/A} = 1\ \text{N/A}^2$).'
      - eq: '\begin{gathered} F = 2 \cdot 10^{-7}\ \frac{\text{N}}{\text{A}^2} \cdot \frac{20\ \text{A} \cdot 30\ \text{A} \cdot 1{,}0\ \text{m}}{0{,}050\ \text{m}} \\ F = 2 \cdot 10^{-7}\ \text{N} \cdot \frac{600}{0{,}050} = 2 \cdot 10^{-7}\ \text{N} \cdot 12\,000 \end{gathered}'
        op: 'Wykonujemy mnożenie i zapisujemy wynik w miliniutonach'
        why: 'Iloczyn $2 \cdot 12\,000 \cdot 10^{-7}\ \text{N}$ daje $2{,}4 \cdot 10^{-3}\ \text{N}$, czyli $2{,}4\ \text{mN}$ (przyciąganie dla prądów zgodnych, odpychanie dla przeciwnych).'
    final: 'F = 2{,}4\ \text{mN}'
  - label: 'b) prąd potrzebny do lewitacji górnego przewodu'
    task: 'I_2'' = \frac{2\pi d_2 (m/l) g}{\mu_0 I_1''}'
    steps:
      - text: 'Aby dolny przewód działał na górny siłą skierowaną **pionowo w górę** (równoważącą ciężar), przewody muszą się **odpychać** – zatem prąd $I_2''$ musi mieć **zwrot przeciwny** do prądu $I_1''$. Przyrównujemy siłę magnetyczną na odcinek $l$ do ciężaru tego odcinka $mg$:'
        eq: '\frac{\mu_0 I_1'' I_2'' l}{2\pi d_2} = m g'
        op: 'Dzielimy obie strony przez długość $l$, aby wprowadzić daną masę jednostkową $\frac{m}{l}$'
        why: 'Długość odcinka skraca się, bo zarówno siła magnetyczna, jak i ciężar są proporcjonalne do $l$.'
      - eq: '\frac{\mu_0 I_1'' I_2''}{2\pi d_2} = \left(\frac{m}{l}\right) g'
        op: 'Wyznaczamy szukane natężenie $I_2''$ na literach'
        why: 'Mnożymy obie strony przez $2\pi d_2$ i dzielimy przez $\mu_0 I_1''$.'
      - eq: 'I_2'' = \frac{2\pi d_2}{\mu_0 I_1''} \left(\frac{m}{l}\right) g'
        op: 'Kontrolujemy jednostki SI i podstawiamy dane liczbowe (korzystając z $\frac{\mu_0}{2\pi} = 2 \cdot 10^{-7}\ \text{N/A}^2$)'
        why: 'W liczniku jednostką iloczynu $\text{m} \cdot \frac{\text{kg}}{\text{m}} \cdot \frac{\text{m}}{\text{s}^2}$ jest niuton ($\text{N}$), a w mianowniku $\frac{\text{N}}{\text{A}^2} \cdot \text{A}$ daje $\frac{\text{N}}{\text{A}}$; ich iloraz jest w amperach ($\text{A}$).'
      - eq: '\begin{gathered} I_2'' = \frac{0{,}020\ \text{m} \cdot 8{,}0 \cdot 10^{-3}\ \frac{\text{kg}}{\text{m}} \cdot 10\ \frac{\text{m}}{\text{s}^2}}{2 \cdot 10^{-7}\ \frac{\text{N}}{\text{A}^2} \cdot 80\ \text{A}} \\ I_2'' = \frac{1{,}6 \cdot 10^{-3}\ \text{N}}{1{,}6 \cdot 10^{-5}\ \frac{\text{N}}{\text{A}}} \end{gathered}'
        op: 'Dzielimy licznik przez mianownik'
        why: 'Czynnik $1{,}6$ skraca się całkowicie, a iloraz potęg $\frac{10^{-3}}{10^{-5}}$ wynosi $10^2$, czyli $100$.'
    final: 'I_2'' = 100\ \text{A}\ (\text{zwrot przeciwny do } I_1'')'
result: 'Na odcinek $1{,}0\ \text{m}$ obu przewodów działa siła $2{,}4\ \text{mN}$. Aby lekki górny przewód lewitował $2{,}0\ \text{cm}$ nad dolnym przewodem z prądem $80\ \text{A}$, musi w nim płynąć prąd $100\ \text{A}$ o zwrocie przeciwnym.'
```

## Ramka z prądem w polu magnetycznym i silnik prądu stałego

Wygnijmy teraz przewód w sztywną prostokątną ramkę o długości $l$ i szerokości $a$ (pole powierzchni ramki wynosi $S = a \cdot l$) i umieśćmy ją między biegunami magnesu w jednorodnym polu $\vec{B}$, tak aby mogła się swobodnie obracać wokół osi symetrii biegnącej środkiem ramki.

Zbadaj najpierw zachowanie takiej ramki oraz rolę przeciętego pierścienia (komutatora) w poniższej interaktywnej symulacji silnika prądu stałego!

```scene
experiment: 'Zatrzymaj wirnik i porównaj siły po obu stronach. W którym położeniu trzeba zmienić kierunek prądu, żeby podtrzymać obrót?'
model: fizyka/silnik-dc-i-komutator
title: 'Silnik prądu stałego: ramka, para sił i komutator'
caption: 'Fioletowe strzałki to pole $\vec{B}$ (od N do S), zielone – umowny kierunek prądu $I$, pomarańczowe – siły elektrodynamiczne $\vec{F}$. Bok A ramki ma jasną opaskę. Model ma jedną ramkę, a tarcie w łożyskach jest umowne.'
height: 480
controls:
  - { id: komutator, label: 'Komutator (przecięty pierścień)', type: toggle, value: true }
  - { id: graj, label: Ruch ramki, type: toggle, value: false }
  - { id: prad, label: Natężenie prądu, type: slider, min: 0, max: 5, step: 0.5, value: 5, unit: A }
  - { id: kat, label: Położenie startowe ramki, type: slider, min: 0, max: 180, step: 5, value: 0, unit: '°' }
  - { id: wektory, label: 'Strzałki B, I, F', type: toggle, value: true }
steps:
  - title: Pole między biegunami
    text: 'Między biegunami magnesu pole $\vec{B}$ biegnie poziomo od **N** do **S**. Ramka z drutu leży poziomo i może się obracać wokół osi skierowanej ku Tobie. Prąd jest wyłączony – na ramkę nie działa żadna siła magnetyczna.'
    state: { komutator: false, graj: false, prad: 0, kat: 0, wektory: true }
  - title: 'Włączamy prąd: para sił'
    text: 'W boku A (z lewej) prąd płynie ku Tobie, w prawym boku – w głąb. Ustaw lewą dłoń: linie $\vec{B}$ wbijają się w jej wnętrze, cztery palce wzdłuż prądu. Kciuk pokazuje siłę **w górę** na lewy bok i **w dół** na prawy. Każda ma wartość $F = B I l = 0{,}4\text{ T} \cdot 5\text{ A} \cdot 0{,}2\text{ m} = 0{,}4\text{ N}$. Taka para sił obraca ramkę.'
    state: { komutator: false, graj: false, prad: 5, kat: 0, wektory: true }
  - title: 'Ramka pionowo: siły są, obrotu nie ma'
    text: 'Po ćwierć obrotu boki nadal są prostopadłe do $\vec{B}$, więc siły mają tę samą wartość i ten sam kierunek: w górę i w dół. Teraz jednak leżą na jednej prostej przechodzącej przez oś – ich ramię jest równe zeru. Nie kręcą ramką, tylko ją rozciągają. Odczyt nad modelem pokazuje moment pary sił: $0\%$.'
    state: { komutator: false, graj: false, prad: 5, kat: 90, wektory: true }
  - title: Bez komutatora ramka staje
    text: 'Tu końce ramki są połączone ze źródłem na stałe, przez dwa pełne pierścienie. W boku A prąd zawsze płynie ku Tobie, więc siła zawsze pcha go w górę. Dopóki bok A jest z lewej, to napędza obrót. Gdy z rozpędu minie pion i znajdzie się z prawej, ta sama siła w górę **zawraca** ramkę. Ramka waha się wokół pionu i staje.'
    state: { komutator: false, graj: true, prad: 5, kat: 0, wektory: true }
  - title: Przecięty pierścień
    text: 'Zamieniamy dwa pierścienie na jeden, przecięty na dwie odizolowane połówki. Każda połówka jest połączona z jednym bokiem ramki i obraca się razem z nią, a szczotki stoją w miejscu. Gdy ramka mija pion, pod szczotkami przesuwają się przerwy i połówki zamieniają się szczotkami.'
    focus: komutator
    state: { komutator: true, graj: false, prad: 5, kat: 0, wektory: true }
  - title: Z komutatorem kręci się dalej
    text: 'Patrz na zielone strzałki prądu: przy każdym przejściu przez pion odwracają się. Dzięki temu w boku, który jest akurat z lewej, prąd zawsze płynie ku Tobie i siła zawsze pcha go w górę. W samym pionie moment jest równy zeru – ramkę przenosi przez to położenie jej bezwładność.'
    state: { komutator: true, graj: true, prad: 5, kat: 0, wektory: true }
  - title: Twoja kolej
    text: 'Zmniejsz natężenie prądu i porównaj siłę $F = B I l$ oraz tempo obrotu. Potem zatrzymaj ruch, ustaw ramkę pionowo ($90^\circ$) i włącz ruch jeszcze raz. Czy silnik z jedną ramką ruszy z tego położenia? Dlatego prawdziwe silniki mają wiele cewek ustawionych pod różnymi kątami.'
    state: { komutator: true, graj: true, prad: 2.5, kat: 0, wektory: true }
parts:
  - id: stojan
    name: Stojan
    text: 'Nieruchomy magnes. Jego bieguny **N** i **S** wytwarzają między sobą stałe pole $\vec{B}$.'
  - id: pole-b
    name: 'Pole magnetyczne B'
    text: 'Linie pola biegną od bieguna N do bieguna S. Długie boki ramki są do nich prostopadłe w każdym położeniu.'
  - id: wirnik
    name: 'Wirnik (ramka)'
    text: 'Obracająca się ramka z prądem. W prawdziwym silniku to wiele zwojów nawiniętych na żelazny rdzeń.'
  - id: sily
    name: Siły elektrodynamiczne
    text: 'Na każdy długi bok działa siła $F = B I l$, zawsze pionowa. O obrocie decyduje ramię tej pary sił: największe przy ramce poziomej, zerowe przy pionowej.'
  - id: komutator
    name: Komutator
    text: 'Pierścień przecięty na dwie odizolowane połówki, obraca się razem z ramką. Co pół obrotu zamienia połączenie boków ramki z biegunami źródła.'
  - id: szczotki
    name: Szczotki
    text: 'Nieruchome grafitowe styki, które ślizgają się po komutatorze i doprowadzają prąd do obracającej się ramki.'
  - id: zrodlo
    name: Źródło prądu stałego
    text: 'Bateria. Prąd umownie płynie od bieguna „+” przez prawą szczotkę, ramkę i lewą szczotkę do bieguna „−”.'
```

**Sprawdź na modelu.** Zatrzymaj ramkę przed zmianą kierunku prądu. Przewidź zwroty obu sił po przejściu przez to położenie i porównaj ruch z komutatorem i bez niego.

Policzmy teraz dokładnie **moment obrotowy** $M$ tej pary sił! Na dwa długie boki o długości $l$ (zawsze prostopadłe do $\vec{B}$) działają dwie pionowe siły o równych wartościach $F = B I l$ i przeciwnych zwrotach (w górę i w dół). Na dwa krótsze boki o długości $a$ działają wprawdzie siły skierowane wzdłuż osi obrotu – równe co do wartości i przeciwne – lecz leżą one na samej osi obrotu, więc znoszą się wzajemnie i nie wytwarzają żadnego momentu obrotowego. Suma wektorowa sił na wszystkie cztery boki ramki wynosi $\vec{F}_{\text{wyp}} = \vec{0}$, dlatego środek masy ramki w ogóle się nie przesuwa!

Oznaczymy przez **$\beta$ kąt między wektorem indukcji $\vec{B}$ a wektorem normalnym $\vec{n}$** (czyli prostą prostopadłą do płaszczyzny ramki). Zauważ, jaka jest odległość między prostymi działania obu pionowych sił (czyli ramię pary sił $d_{\perp}$):
- gdy ramka leży **poziomo** (równolegle do linii $\vec{B}$), jej normalna stoi pionowo, więc $\beta = 90^\circ$, a odległość między pionowymi prostymi działania obu sił to cała szerokość ramki: $d_{\perp} = a$ (zgodnie z $a\sin 90^\circ = a$),
- gdy ramka stoi **pionowo** (prostopadle do linii $\vec{B}$), jej normalna biegnie wzdłuż linii $\vec{B}$, więc $\beta = 0^\circ$, a obie siły leżą na jednej pionowej prostej: $d_{\perp} = 0$ (zgodnie z $a\sin 0^\circ = 0$),
- w dowolnym położeniu pośrednim rzut szerokości $a$ na kierunek poziomy (prostopadły do obu pionowych sił) wynosi dokładnie $d_{\perp} = a\sin\beta$.

Dla pojedynczej ramki otrzymujemy moment pary sił:

$$
M_1 = F \cdot d_{\perp} = (B I l) \cdot (a \sin\beta) = B I (l \cdot a) \sin\beta = B I S \sin\beta
$$

A jeśli zamiast jednego zwoju nawiniemy na wirnik cewkę złożoną z **$N$ jednakowych zwojów**, momenty wszystkich zwojów się dodają!

```recap
title: Narzędzie fizyczne – jak nie pomylić kąta normalnej z kątem płaszczyzny ramki?
prompt: W definicji momentu obrotowego ramki (a niedługo także strumienia magnetycznego) kluczowe jest odróżnienie kąta między polem a normalną od kąta między polem a samą płaszczyzną ramki.
tabs:
  - label: Kąt normalnej β a kąt płaszczyzny γ
    text: 'Wektor normalny $\vec{n}$ jest prostopadły do płaszczyzny ramki, więc jeśli płaszczyzna ramki tworzy z liniami pola $\vec{B}$ kąt $\gamma$, to normalna tworzy z nimi kąt dopełniający $\beta = 90^\circ - \gamma$. Zachodzi tożsamość trygonometryczna $\sin(90^\circ - \gamma) = \cos\gamma$, skąd $\sin\beta = \cos\gamma$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Przypomnij związek sinusa i cosinusa kątów dopełniających
  - label: Moment pary sił
    text: 'Moment pary dwóch równoległych, przeciwnych sił o wartości $F$ jest taki sam względem każdej osi prostopadłej do ich płaszczyzny i wynosi $M = F \cdot d_{\perp}$, gdzie $d_{\perp}$ to najkrótsza odległość między prostymi działania sił.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/srodek-masy-i-statyka-bryly-sztywnej
    linkLabel: Przypomnij moment siły w bryle sztywnej
```

```callout
kind: definicja
title: Moment obrotowy działający na cewkę z prądem w jednorodnym polu B
text: |
  Na płaską cewkę złożoną z $N$ zwojów o polu powierzchni $S$ każdy, przez którą płynie prąd o natężeniu $I$, umieszczoną w jednorodnym polu magnetycznym $\vec{B}$, działa wypadkowa siła równa zeru ($\vec{F}_{\text{wyp}} = \vec{0}$) oraz **moment obrotowy (moment pary sił)** o wartości:

  $$
  M = N B I S \sin\beta
  $$

  gdzie $\beta$ jest kątem między wektorem $\vec{B}$ a **normalną** do płaszczyzny ramki (dla kąta $\gamma$ między płaszczyzną ramki a liniami $\vec{B}$ mamy równoważnie $M = N B I S \cos\gamma$).
  - **Maksymalny moment** $M_{\max} = N B I S$ występuje, gdy płaszczyzna ramki jest **równoległa** do linii $\vec{B}$ ($\beta = 90^\circ$).
  - **Zerowy moment** $M = 0$ występuje, gdy płaszczyzna ramki jest **prostopadła** do linii $\vec{B}$ ($\beta = 0^\circ$ lub $180^\circ$).
```

### Jak działa silnik prądu stałego (DC)?

Wiesz już wszystko, aby zrozumieć konstrukcję silnika elektrycznego prądu stałego:
1. **Stojan** (magnes trwały lub elektromagnes) wytwarza stałe pole magnetyczne $\vec{B}$.
2. **Wirnik** (ramka albo wiele cewek nawiniętych na rdzeń z miękkiego ferromagnetyka wzmacniającego pole) obraca się pod wpływem momentu pary sił elektrodynamicznych.
3. **Szczotki i komutator** (pierścień rozcięty na izolowane wycinki obracający się razem z wirnikiem) automatycznie odwracają kierunek prądu w uzwojeniu wirnika co pół obrotu – dokładnie w chwili, gdy ramka mija martwe położenie pionowe ($\beta = 0^\circ$). Dzięki temu w boku znajdującym się po lewej stronie prąd płynie zawsze w tę samą stronę, moment obrotowy nie zawraca wirnika, a energia elektryczna zamienia się w sposób ciągły w energię mechaniczną ruchu obrotowego!

```derivation
prediction:
  question: 'Na przeciwległe boki ramki działają przeciwne siły o tym samym module. Czy taka para może obrócić wirnik?'
  choices:
    - label: 'Tak, jeśli linie działania są rozdzielone'
      correct: true
      feedback: 'Względem osi zmieniają znak i siła, i ramię. Momenty się dodają. Dla prostopadłej odległości $b$ między liniami działania dostajesz $2F(b/2)=Fb$.'
    - label: 'Nie, siły się znoszą'
      correct: false
      feedback: 'Znika wypadkowa siła. Spróbuj wyobrazić sobie obracanie kierownicy obiema rękami i sprawdź zwrot obu momentów.'
title: 'Przykład 3 – Moment obrotowy działający na 50-zwojową cewkę silnika DC'
intro: 'Prostokątny wirnik niewielkiego silnika prądu stałego stanowi cewka złożona z $N = 50$ zwojów o bokach $l = 12\ \text{cm}$ ($0{,}12\ \text{m}$) oraz $a = 8{,}0\ \text{cm}$ ($0{,}080\ \text{m}$), umieszczona w jednorodnym polu magnetycznym stojana o indukcji $B = 0{,}40\ \text{T}$. Przez uzwojenie płynie prąd o natężeniu $I = 2{,}5\ \text{A}$. Oblicz: a) maksymalny moment obrotowy $M_{\max}$ działający na cewkę, b) wartość momentu obrotowego $M$ w chwili, gdy płaszczyzna cewki tworzy z liniami pola magnetycznego kąt $\gamma = 60^\circ$.'
idea: 'Najpierw wyznaczamy pole powierzchni jednego zwoju $S = l \cdot a$ w metrach kwadratowych, a następnie korzystamy ze wzoru $M = N B I S \sin\beta$, pamiętając, że dla kąta $\gamma = 60^\circ$ między płaszczyzną ramki a $\vec{B}$ normalna tworzy z $\vec{B}$ kąt dopełniający $\beta = 30^\circ$ ($90^\circ - 60^\circ$).'
parts:
  - label: 'a) maksymalny moment obrotowy cewki'
    task: 'M_{\max} = N B I S'
    steps:
      - text: 'Obliczamy pole powierzchni pojedynczego prostokątnego zwoju w jednostkach SI ($\text{m}^2$):'
        eq: 'S = l \cdot a = 0{,}12\ \text{m} \cdot 0{,}080\ \text{m} = 9{,}6 \cdot 10^{-3}\ \text{m}^2'
        op: 'Zapisujemy wzór na maksymalny moment obrotowy (dla $\beta = 90^\circ$, czyli gdy cewka leży równolegle do $\vec{B}$)'
        why: 'Dla $\beta = 90^\circ$ funkcja $\sin\beta$ osiąga swoją największą wartość równą $1$.'
      - eq: 'M_{\max} = N B I S'
        op: 'Kontrolujemy jednostki SI i podstawiamy dane liczbowe'
        why: 'Jednostka: $1 \cdot \frac{\text{N}}{\text{A}\cdot\text{m}} \cdot \text{A} \cdot \text{m}^2 = \text{N}\cdot\text{m}$ (niutonometr, jednostka momentu siły).'
      - eq: '\begin{gathered} M_{\max} = 50 \cdot 0{,}40\ \text{T} \cdot 2{,}5\ \text{A} \cdot 9{,}6 \cdot 10^{-3}\ \text{m}^2 \\ M_{\max} = 50 \cdot 1{,}0 \cdot 9{,}6 \cdot 10^{-3}\ \text{N}\cdot\text{m} \end{gathered}'
        op: 'Wykonujemy mnożenie ($0{,}40 \cdot 2{,}5 = 1{,}0$, a następnie $50 \cdot 9{,}6 \cdot 10^{-3}$)'
        why: '$50 \cdot 9{,}6 = 480$, więc $480 \cdot 10^{-3}\ \text{N}\cdot\text{m} = 0{,}48\ \text{N}\cdot\text{m}$.'
    final: 'M_{\max} = 0{,}48\ \text{N}\cdot\text{m}'
  - label: 'b) moment obrotowy przy kącie 60° między płaszczyzną cewki a polem B'
    task: 'M = M_{\max} \sin\beta'
    steps:
      - text: 'Skoro płaszczyzna cewki tworzy z wektorem $\vec{B}$ kąt $\gamma = 60^\circ$, to normalna do cewki tworzy z $\vec{B}$ kąt dopełniający $\beta = 90^\circ - \gamma$, równy $30^\circ$:'
        eq: 'M = M_{\max} \sin\beta = M_{\max} \sin 30^\circ'
        op: 'Podstawiamy $M_{\max} = 0{,}48\ \text{N}\cdot\text{m}$ oraz $\sin 30^\circ = 0{,}5$'
        why: 'Przy tym nachyleniu ramię pary sił zmniejszyło się dokładnie do połowy szerokości cewki.'
      - eq: 'M = 0{,}48\ \text{N}\cdot\text{m} \cdot 0{,}5'
        op: 'Obliczamy ostateczną wartość momentu obrotowego'
        why: 'Otrzymujemy dokładnie połowę momentu maksymalnego, czyli $0{,}24\ \text{N}\cdot\text{m}$.'
    final: 'M = 0{,}24\ \text{N}\cdot\text{m}'
result: 'Maksymalny moment obrotowy działający na cewkę silnika wynosi $M_{\max} = 0{,}48\ \text{N}\cdot\text{m}$, a przy ustawieniu płaszczyzny cewki pod kątem $60^\circ$ do linii pola spada do $M = 0{,}24\ \text{N}\cdot\text{m}$.'
```

## Spróbuj samodzielnie

```reveal
title: 'Zadanie 1: Pręt zawieszony na dwóch przewodach w poziomym polu magnetycznym'
prompt: 'Jednorodny, poziomy pręt miedziany o masie $m = 40\ \text{g}$ ($0{,}040\ \text{kg}$) i długości $l = 0{,}50\ \text{m}$ zawieszono na dwóch lekkich, pionowych przewodach doprowadzających prąd. Pręt umieszczono w jednorodnym, poziomym polu magnetycznym o indukcji $B = 0{,}20\ \text{T}$ skierowanym prostopadle do pręta. Przyjmujemy $g = 10\ \text{m/s}^2$. Wyznacz: a) natężenie prądu $I$ płynącego przez pręt, przy którym siła naciągu obu przewodów spadnie dokładnie do zera, b) wartość siły naciągu $F_{\text{n}}$ każdego z dwóch przewodów po odwróceniu kierunku tego samego prądu o $180^\circ$.'
hint: 'W punkcie a) siła elektrodynamiczna musi być skierowana pionowo w górę i zrównoważyć ciężar $mg$. W punkcie b) po odwróceniu prądu siła elektrodynamiczna działa pionowo w dół, więc oba przewody muszą utrzymać sumę ciężaru i siły elektrodynamicznej.'
intro: 'Dane: $m = 0{,}040\ \text{kg}$, $l = 0{,}50\ \text{m}$, $B = 0{,}20\ \text{T}$, $\alpha = 90^\circ$, $g = 10\ \text{m/s}^2$.'
idea: 'Dla zerowego naciągu przewodów zachodzi $B I l = mg$. Po odwróceniu prądu wektor siły elektrodynamicznej odwraca się w dół, więc z równowagi pionowej mamy $2 F_{\text{n}} = mg + B I l$.'
parts:
  - label: 'a) natężenie prądu znoszące naciąg przewodów'
    task: 'I = \frac{m g}{B l}'
    steps:
      - text: 'Gdy naciąg obu przewodów wynosi zero, pionowo skierowana w górę siła elektrodynamiczna $F_e = B I l$ (bo $\alpha = 90^\circ$) równoważy siłę ciężkości pręta:'
        eq: 'B I l = m g'
        op: 'Dzielimy obie strony przez $B l$'
        why: 'Wyznaczamy wzór symboliczny na szukane natężenie prądu $I$.'
      - eq: 'I = \frac{m g}{B l}'
        op: 'Kontrolujemy jednostki SI i podstawiamy dane liczbowe'
        why: 'Ponieważ w liczniku mamy niutony ($1\ \text{kg}\cdot\text{m/s}^2 = 1\ \text{N}$), a w mianowniku $1\ \text{T}\cdot\text{m} = 1\ \text{N/A}$, jednostką ilorazu $\frac{\text{N}}{\text{N/A}}$ jest amper ($\text{A}$).'
      - eq: 'I = \frac{0{,}040\ \text{kg} \cdot 10\ \text{m/s}^2}{0{,}20\ \text{T} \cdot 0{,}50\ \text{m}} = \frac{0{,}40\ \text{N}}{0{,}10\ \text{T}\cdot\text{m}}'
        op: 'Wykonujemy dzielenie'
        why: '$\frac{0{,}40}{0{,}10} = 4{,}0$, więc szukane natężenie wynosi $4{,}0\ \text{A}$.'
    final: 'I = 4{,}0\ \text{A}'
  - label: 'b) siła naciągu każdego z dwóch przewodów po odwróceniu prądu'
    task: 'F_{\text{n}} = \frac{m g + F_e}{2}'
    steps:
      - text: 'Po odwróceniu kierunku prądu o $180^\circ$ wartość siły elektrodynamicznej pozostaje równa ciężarowi ($F_e = mg$, czyli $0{,}40\ \text{N}$), ale jej zwrot zmienia się na **pionowo w dół**. Ciężar i siłę elektrodynamiczną równoważą wspólnie dwa jednakowe naciągi przewodów:'
        eq: '2 F_{\text{n}} = m g + F_e = m g + m g = 2 m g'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Z symetrii zawieszenia na każdy z dwóch pionowych przewodów przypada dokładnie połowa całkowitego obciążenia.'
      - eq: 'F_{\text{n}} = m g = 0{,}040\ \text{kg} \cdot 10\ \text{m/s}^2'
        op: 'Obliczamy wartość liczbową siły naciągu'
        why: 'Przed włączeniem prądu każdy przewód przenosił $0{,}20\ \text{N}$ (połowę ciężaru), a teraz przenosi dwa razy więcej – $0{,}40\ \text{N}$.'
    final: 'F_{\text{n}} = 0{,}40\ \text{N}'
result: 'Naciąg przewodów znika przy prądzie $I = 4{,}0\ \text{A}$. Po odwróceniu kierunku tego prądu siła naciągu w każdym z dwóch przewodów wynosi $F_{\text{n}} = 0{,}40\ \text{N}$.'
```

```reveal
title: 'Zadanie 2: Oddziaływanie przewodów szyny prądowej i zmiana parametrów'
prompt: 'Dwa długie, równoległe miedziane przewody umieszczono w powietrzu w odległości $d = 3{,}0\ \text{cm}$ ($0{,}030\ \text{m}$) od siebie. W obu przewodach płyną prądy o zgodnych zwrotach i jednakowych natężeniach $I_1 = 15\ \text{A}$ oraz $I_2 = 15\ \text{A}$. Przyjmujemy $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$. a) Oblicz wartość i określ charakter (przyciąganie czy odpychanie) siły działającej na odcinek $l = 2{,}0\ \text{m}$ każdego z przewodów. b) Jaką wartość miałaby ta siła, gdyby natężenie prądu w pierwszym przewodzie zwiększyć dwukrotnie, a odległość między przewodami zwiększyć trzykrotnie?'
hint: 'Skorzystaj ze wzoru $F = \frac{\mu_0 I_1 I_2 l}{2\pi d}$ i sprawdź proporcjonalność do $I_1$ (w liczniku) oraz $d$ (w mianowniku).'
intro: 'Dane: $d = 0{,}030\ \text{m}$, $I_1 = 15\ \text{A}$, $I_2 = 15\ \text{A}$, $l = 2{,}0\ \text{m}$, $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$.'
idea: 'W części a) obliczamy siłę przyciągania wprost ze wzoru w modelu dwóch długich równoległych przewodów. W części b) zapisujemy iloraz $\frac{F''}{F}$, unikając powtarzania rachunków ze stałą $\mu_0$.'
parts:
  - label: 'a) wartość i charakter siły na odcinku 2,0 m'
    task: 'F = \frac{\mu_0 I_1 I_2 l}{2\pi d}'
    steps:
      - text: 'Ponieważ prądy płyną w tych samych kierunkach i o zgodnych zwrotach, przewody **przyciągają się**. Wartość siły na odcinku $l$ wynosi:'
        eq: 'F = \frac{\mu_0 I_1 I_2 l}{2\pi d}'
        op: 'Podstawiamy $\frac{\mu_0}{2\pi} = 2 \cdot 10^{-7}\ \text{N/A}^2$ oraz dane liczbowe'
        why: 'Wszystkie wielkości wyrażamy w podstawowych jednostkach SI ($\text{A}$ i $\text{m}$).'
      - eq: '\begin{gathered} F = 2 \cdot 10^{-7}\ \frac{\text{N}}{\text{A}^2} \cdot \frac{15\ \text{A} \cdot 15\ \text{A} \cdot 2{,}0\ \text{m}}{0{,}030\ \text{m}} \\ F = 2 \cdot 10^{-7}\ \text{N} \cdot \frac{450}{0{,}030} = 2 \cdot 10^{-7}\ \text{N} \cdot 15\,000 \end{gathered}'
        op: 'Wykonujemy mnożenie i zapisujemy wynik w miliniutonach'
        why: 'Iloczyn $2 \cdot 15\,000 \cdot 10^{-7}\ \text{N}$ daje $3{,}0 \cdot 10^{-3}\ \text{N}$, czyli $3{,}0\ \text{mN}$.'
    final: 'F = 3{,}0\ \text{mN}\ (\text{siła przyciągania})'
  - label: 'b) nowa siła po podwojeniu I₁ i potrojeniu odległości d'
    task: 'F'' = \frac{2}{3} F'
    steps:
      - text: 'Zapisujemy wzór dla nowych parametrów $I_1'' = 2 I_1$ oraz $d'' = 3 d$ i porównujemy go z siłą początkową $F$:'
        eq: 'F'' = \frac{\mu_0 (2 I_1) I_2 l}{2\pi (3 d)} = \frac{2}{3} \cdot \frac{\mu_0 I_1 I_2 l}{2\pi d} = \frac{2}{3} F'
        op: 'Podstawiamy $F = 3{,}0\ \text{mN}$'
        why: 'Podwojenie jednego prądu zwiększa siłę $2$ razy, a potrojenie odległości zmniejsza ją $3$ razy – łącznie siła maleje do $\frac{2}{3}$ wartości początkowej.'
      - eq: 'F'' = \frac{2}{3} \cdot 3{,}0\ \text{mN}'
        op: 'Wykonujemy mnożenie'
        why: 'Otrzymujemy dokładnie $2{,}0\ \text{mN}$.'
    final: 'F'' = 2{,}0\ \text{mN}'
result: 'Odcinki o długości $2{,}0\ \text{m}$ przyciągają się siłą $F = 3{,}0\ \text{mN}$. Po dwukrotnym zwiększeniu $I_1$ i trzykrotnym zwiększeniu odległości $d$ siła maleje do $F'' = 2{,}0\ \text{mN}$.'
```

```reveal
title: 'Zadanie 3: Kwadratowa cewka w polu magnetycznym miernika wychyłowego'
prompt: 'Kwadratowa cewka o boku $a = 10\ \text{cm}$ ($0{,}10\ \text{m}$) złożona z $N = 80$ zwojów znajduje się w jednorodnym polu magnetycznym o indukcji $B = 0{,}25\ \text{T}$. Przez cewkę płynie prąd o natężeniu $I = 1{,}5\ \text{A}$. Wyznacz: a) maksymalną wartość momentu obrotowego $M_{\max}$ działającego na cewkę, b) kąt ostry $\beta$ między wektorem normalnym do cewki a wektorem $\vec{B}$, przy którym moment obrotowy jest równy połowie wartości maksymalnej.'
hint: 'Pole kwadratu wynosi $S = a^2$. W części b) rozwiąż równanie $N B I S \sin\beta = \frac{1}{2} M_{\max}$.'
intro: 'Dane: $a = 0{,}10\ \text{m}$, $N = 80$, $B = 0{,}25\ \text{T}$, $I = 1{,}5\ \text{A}$.'
idea: 'Najpierw obliczamy pole powierzchni cewki $S = a^2$ i podstawiamy do $M_{\max} = N B I S$. Następnie z warunku $\sin\beta = \frac{1}{2}$ odczytujemy kąt ostry $\beta$.'
parts:
  - label: 'a) maksymalny moment obrotowy cewki'
    task: 'M_{\max} = N B I a^2'
    steps:
      - text: 'Obliczamy pole powierzchni kwadratowego zwoju w metrach kwadratowych:'
        eq: 'S = a^2 = (0{,}10\ \text{m})^2 = 0{,}010\ \text{m}^2'
        op: 'Zapisujemy wzór na maksymalny moment obrotowy cewki i podstawiamy dane'
        why: 'Maksimum zachodzi dla $\sin\beta = 1$; jednostką iloczynu $\text{T}\cdot\text{A}\cdot\text{m}^2$ jest $\text{N}\cdot\text{m}$.'
      - eq: '\begin{gathered} M_{\max} = N B I S \\ M_{\max} = 80 \cdot 0{,}25\ \text{T} \cdot 1{,}5\ \text{A} \cdot 0{,}010\ \text{m}^2 \end{gathered}'
        op: 'Mnożymy kolejno $80 \cdot 0{,}25 = 20$, potem $20 \cdot 1{,}5 = 30$, a na końcu $30 \cdot 0{,}010$'
        why: 'Otrzymujemy dokładną wartość $0{,}30\ \text{N}\cdot\text{m}$.'
    final: 'M_{\max} = 0{,}30\ \text{N}\cdot\text{m}'
  - label: 'b) kąt ostry β dla połowy momentu maksymalnego'
    task: '\sin\beta = \frac{1}{2}'
    steps:
      - text: 'Przyrównujemy moment w położeniu kątowym $\beta$ do połowy momentu maksymalnego:'
        eq: 'M_{\max} \sin\beta = \frac{1}{2} M_{\max}'
        op: 'Dzielimy obie strony przez $M_{\max} > 0$'
        why: 'Kąt nie zależy od liczby zwojów, indukcji ani natężenia prądu – wynika wyłącznie z geometrii pary sił.'
      - eq: '\sin\beta = \frac{1}{2}'
        op: 'Odczytujemy jedyny kąt ostry spełniający $\sin\beta = \frac{1}{2}$'
        why: 'Dla $\beta \in (0^\circ; 90^\circ)$ równanie $\sin\beta = \frac{1}{2}$ ma jedyne rozwiązanie $\beta = 30^\circ$ (co oznacza, że sama płaszczyzna cewki tworzy z polem $\vec{B}$ kąt $60^\circ$).'
    final: '\beta = 30^\circ'
result: 'Maksymalny moment obrotowy cewki wynosi $M_{\max} = 0{,}30\ \text{N}\cdot\text{m}$, a jego wartość spada o połowę przy kącie $\beta = 30^\circ$ między normalną do cewki a wektorem indukcji magnetycznej.'
```

## Sprawdź się

```quiz
title: 'Quiz: Siła elektrodynamiczna, oddziaływanie przewodników i silnik'
questions:
  - question: 'Prostoliniowy odcinek przewodu o długości $l = 0{,}40\ \text{m}$, w którym płynie prąd o natężeniu $I = 5{,}0\ \text{A}$, umieszczono w jednorodnym polu magnetycznym o indukcji $B = 0{,}60\ \text{T}$ pod kątem $\alpha = 30^\circ$ do linii pola. Ile wynosi wartość siły elektrodynamicznej działającej na ten odcinek?'
    options:
      - text: '$1{,}2\ \text{N}$'
        feedback: '$1{,}2\ \text{N} = 0{,}60 \cdot 5{,}0 \cdot 0{,}40\ \text{N}$ to siła dla kąta $90^\circ$ ($\sin 90^\circ = 1$). Tu przewód leży pod kątem $30^\circ$ do linii pola, więc wynik należy jeszcze pomnożyć przez $\sin 30^\circ = 0{,}5$.'
      - text: '$1{,}04\ \text{N}$'
        feedback: 'Taki wynik daje użycie $\cos 30^\circ \approx 0{,}866$ zamiast $\sin 30^\circ$. We wzorze $F = B I l \sin\alpha$ występuje sinus kąta między przewodem a polem $\vec{B}$!'
      - text: '$0{,}60\ \text{N}$'
        correct: true
      - text: '$0\ \text{N}$'
        feedback: 'Siła elektrodynamiczna zeruje się tylko wtedy, gdy przewód jest ściśle równoległy do linii pola ($\alpha = 0^\circ$ lub $180^\circ$).'
    explanation: 'Ze wzoru $F = B I l \sin\alpha$ po podstawieniu danych ($0{,}60\ \text{T} \cdot 5{,}0\ \text{A} \cdot 0{,}40\ \text{m} = 1{,}2\ \text{N}$ oraz $\sin 30^\circ = 0{,}5$) otrzymujemy wartość $F = 0{,}60\ \text{N}$.'
  - question: 'W poziomym przewodzie prąd płynie od lewej do prawej. Jednorodne pole magnetyczne $\vec{B}$ jest skierowane prostopadle za płaszczyznę ekranu ($\otimes$). W którą stronę skierowana jest siła elektrodynamiczna działająca na ten przewód?'
    options:
      - text: 'Pionowo w górę.'
        correct: true
      - text: 'Pionowo w dół.'
        feedback: 'Zwrot w dół wychodzi przy użyciu prawej dłoni albo gdy linie pola $\vec{B}$ wychodzą z ekranu ($\odot$). Ustaw lewą dłoń wnętrzem ku sobie (żeby linie $\otimes$ wbijały się w jej środek) i cztery palce w prawo!'
      - text: 'Przed płaszczyznę ekranu ($\odot$).'
        feedback: 'Siła elektrodynamiczna musi być prostopadła zarówno do prądu (poziomo), jak i do wektora $\vec{B}$ (w głąb ekranu), więc musi działać pionowo!'
      - text: 'Poziomo w lewo, przeciwnie do prądu.'
        feedback: 'Siła elektrodynamiczna nigdy nie działa wzdłuż przewodu – jest do niego zawsze prostopadła.'
    explanation: 'Zgodnie z regułą lewej dłoni kierujemy wnętrze lewej dłoni ku sobie (linie $\otimes$ wbijają się w dłoń od strony obserwatora), a cztery palce w prawo (wzdłuż prądu). Odchylony kciuk wskazuje pionowo w górę.'
  - question: 'W dwóch długich, równoległych przewodach płyną prądy w przeciwnych kierunkach: w pierwszym $I_1 = 2\ \text{A}$, a w drugim $I_2 = 10\ \text{A}$. Które zdanie poprawnie opisuje siły ich wzajemnego oddziaływania na odcinkach równej długości $l$?'
    options:
      - text: 'Przewody przyciągają się równymi siłami.'
        feedback: 'Przewody o prądach przeciwnych nie przyciągają się, lecz odpychają!'
      - text: 'Przewody odpychają się, przy czym na przewód z prądem $2\ \text{A}$ działa pięciokrotnie większa siła niż na przewód z prądem $10\ \text{A}$.'
        feedback: 'Z III zasady Newtona (oraz symetrii iloczynu $I_1 I_2$ we wzorze $F = \frac{\mu_0 I_1 I_2 l}{2\pi d}$) na oba przewody działają zawsze siły o jednakowej wartości.'
      - text: 'Przewody odpychają się, przy czym na przewód z prądem $10\ \text{A}$ działa pięciokrotnie większa siła niż na przewód z prądem $2\ \text{A}$.'
        feedback: 'Większy prąd $I_2$ wytwarza $5$ razy silniejsze pole $B_2$, ale działa ono na $5$ razy mniejszy prąd $I_1$, więc iloczyn $B_2 I_1 = B_1 I_2$ jest identyczny dla obu przewodów!'
      - text: 'Przewody odpychają się siłami o identycznej wartości.'
        correct: true
    explanation: 'Prądy o przeciwnych zwrotach odpychają się, a zgodnie z III zasadą dynamiki Newtona oraz wzorem $F = \frac{\mu_0 I_1 I_2 l}{2\pi d}$ wartości sił działających na równe odcinki obu przewodów są dokładnie równe.'
  - question: 'Prostokątna ramka z prądem umieszczona w jednorodnym polu magnetycznym $\vec{B}$ ustawiła się tak, że jej płaszczyzna jest **prostopadła** do linii pola magnetycznego. Co dzieje się z wypadkową siłą i momentem obrotowym działającymi na ramkę w tej chwili?'
    options:
      - text: 'Zarówno wypadkowa siła, jak i moment obrotowy osiągają wartość maksymalną.'
        feedback: 'W jednorodnym polu wypadkowa siła na zamkniętą ramkę wynosi zawsze zero, a w położeniu prostopadłym do $\vec{B}$ ramię pary sił też spada do zera!'
      - text: 'Wypadkowa siła wynosi zero i moment obrotowy również wynosi zero.'
        correct: true
      - text: 'Wypadkowa siła wynosi zero, ale moment obrotowy osiąga maksimum $M = B I S$.'
        feedback: 'Moment obrotowy osiąga maksimum, gdy płaszczyzna ramki jest RÓWNOLEGŁA do linii $\vec{B}$ ($\beta = 90^\circ$), a nie prostopadła!'
      - text: 'Siły na bokach ramki maleją do zera, dlatego ramka nie może się obracać.'
        feedback: 'Dwa długie boki ramki nadal są prostopadłe do $\vec{B}$, więc działają na nie niezerowe siły $F = B I l$ – jednak ich proste działania pokrywają się i tylko rozciągają ramkę, dając zerowy moment.'
    explanation: 'Gdy płaszczyzna ramki jest prostopadła do $\vec{B}$, kąt między normalną do ramki a $\vec{B}$ wynosi $\beta = 0^\circ$, więc ze wzoru $M = B I S \sin\beta$ otrzymujemy $M = 0$. W jednorodnym polu wektorowa suma sił na wszystkie boki zamkniętej ramki wynosi zawsze $\vec{0}$.'
  - question: 'Dlaczego prosty silnik prądu stałego z jedną ramką wymaga zastosowania komutatora (przeciętego pierścienia ze szczotkami)?'
    options:
      - text: 'Aby zwiększać indukcję magnetyczną stojana podczas każdego obrotu wirnika.'
        feedback: 'Komutator jest elementem obwodu wirnika i nie zmienia pola wytwarzanego przez stały magnes stojana.'
      - text: 'Aby ograniczać natężenie prądu i chronić uzwojenie przed przepaleniem.'
        feedback: 'Komutator służy do przełączania kierunku prądu, a nie jako opornik ochronny.'
      - text: 'Aby co pół obrotu odwracać kierunek prądu w ramce, dzięki czemu moment pary sił zawsze napędza obrót w tę samą stronę.'
        correct: true
      - text: 'Aby zamieniać prąd przemienny z sieci na prąd stały zasilający stojan.'
        feedback: 'Silnik prądu stałego jest zasilany ze źródła prądu stałego (np. baterii), a komutator odwraca prąd w samym obracającym się wirniku co $180^\circ$.'
    explanation: 'Bez komutatora po minięciu położenia pionowego ta sama siła elektrodynamiczna zaczęłaby hamować i zawracać ramkę. Komutator odwraca kierunek prądu w wirniku co pół obrotu, utrzymując stały zwrot momentu obrotowego.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - Wartość wektora **indukcji magnetycznej** definiujemy przez maksymalną siłę działającą na przewód prostopadły do linii pola: $B = \frac{F_{\max}}{I l}$, z jednostką $1\ \text{T} = 1\ \frac{\text{N}}{\text{A}\cdot\text{m}}$.
  - **Siła elektrodynamiczna** na prostoliniowy odcinek przewodu o długości $l$ z prądem $I$ pod kątem $\alpha$ do jednorodnego pola $\vec{B}$ wynosi $F = B I l \sin\alpha$. Jej zwrot wyznaczamy **regułą lewej dłoni** (linie $\vec{B}$ wbijają się we wnętrze lewej dłoni, cztery palce wzdłuż umownego prądu $I$, kciuk wskazuje $\vec{F}$).
  - Dwa długie równoległe przewody oddziałują na odcinki długości $l$ równymi siłami $F = \frac{\mu_0 I_1 I_2 l}{2\pi d}$ – **prądy zgodne przyciągają się, a przeciwne odpychają**.
  - Na $N$-zwojową cewkę o polu powierzchni $S$ w jednorodnym polu $\vec{B}$ działa zerowa siła wypadkowa oraz **moment obrotowy** pary sił $M = N B I S \sin\beta$ (gdzie $\beta$ to kąt między normalną do cewki a $\vec{B}$).
  - W **silniku prądu stałego** ciągły obrót wirnika zapewnia **komutator**, który co pół obrotu odwraca kierunek prądu w ramce przy przejściu przez położenie zerowego momentu obrotowego.
```
