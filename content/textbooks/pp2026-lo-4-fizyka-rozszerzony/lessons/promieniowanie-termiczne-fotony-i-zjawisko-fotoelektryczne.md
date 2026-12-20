---
title: 'Promieniowanie termiczne, fotony i ilościowe zjawisko fotoelektryczne'
requirements: ["XI.1", "XI.2", "XI.6"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz zależność mocy oraz widma promieniowania termicznego ciał od temperatury bezwzględnej T i powiążesz ją z barwą rozgrzanych metali i gwiazd,
  - obliczysz energię fotonu w dżulach i elektronowoltach oraz wyjaśnisz dualizm korpuskularno-falowy światła i proces jonizacji,
  - zastosujesz równanie Einsteina-Millikana do wyznaczania częstotliwości granicznej, maksymalnej energii kinetycznej, prędkości fotoelektronów i napięcia hamowania,
  - wyznaczysz stałą Plancka h i pracę wyjścia W z wykresu liniowego zależności napięcia hamowania lub maksymalnej energii kinetycznej od częstotliwości światła.
keywords:
  - promieniowanie termiczne
  - kwant energii
  - foton
  - stała Plancka
  - dualizm korpuskularno-falowy
  - zjawisko fotoelektryczne zewnętrzne
  - praca wyjścia
  - częstotliwość graniczna
  - napięcie hamowania
  - równanie Einsteina-Millikana
---

## Jak światło, które dopiero co okazało się falą, rozbiło fizykę klasyczną na przełomie XIX i XX wieku?

W dwóch poprzednich lekcjach obejrzeliśmy niepodważalne dowody falowej natury światła: dyfrakcję, interferencję w doświadczeniu Younga, siatkę dyfrakcyjną oraz polaryzację. Pod koniec XIX wieku fizycy byli niemal pewni, że tajemnica światła została rozwiązana raz na zawsze. A jednak na początku XX wieku dwa pozornie niewinne eksperymenty laboratoryjne całkowicie wywróciły ten obraz do góry nogami.

Pierwszym było **promieniowanie rozgrzanych ciał** (np. wnętrza gorącego pieca lub rozżarzonego pręta żelaza): klasyczna elektrodynamika przewidywała, że każde ciepłe ciało powinno wypromieniowywać nieskończoną ilość energii w nadfiolecie (tzw. katastrofa nadfioletowa), co jest oczywistym absurdem. Drugim było **zjawisko fotoelektryczne**: gdy na metalową płytkę z cezu kierowano potężną, oślepiającą wiązkę czerwonego światła, z metalu nie wylatywał **ani jeden elektron**. Tymczasem po zastąpieniu jej bardzo słabą, ledwo widoczną lampką fioletową lub nadfioletową elektrony zaczynały wylatywać natychmiast i z dużą prędkością!

Aby ocalić fizykę, Max Planck i Albert Einstein musieli przyjąć rewolucyjną ideę: energia promieniowania elektromagnetycznego nie jest przekazywana w sposób ciągły, lecz w niepodzielnych porcjach – **fotonach**.

```recap
title: Zanim zaczniesz – przypomnij sobie promieniowanie ciał, fotoefekt i elektronowolt
prompt: Jeśli chcesz odświeżyć jakościowy opis zjawiska fotoelektrycznego, definicję elektronowolta albo podstawowe wzory na fale elektromagnetyczne, otwórz wybraną kartę.
tabs:
  - label: Fotony i fotoefekt – intuicja
    text: 'Foton oddaje całą swoją energię $E = hf$ jednemu elektronowi naraz. Aby elektron opuścił metal, energia pojedynczego fotonu musi być co najmniej równa pracy wyjścia $W$.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/zjawisko-fotoelektryczne-i-fotony
    linkLabel: Otwórz lekcję o fotonach i fotoefekcie
  - label: Promieniowanie termiczne ciał
    text: 'Każde ciało o temperaturze powyżej zera bezwzględnego emituje fale elektromagnetyczne. Chłodne ciała (jak człowiek lub Ziemia) emitują głównie podczerwień, a bardzo gorące (jak Słońce) – światło widzialne.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/efekt-cieplarniany
    linkLabel: Otwórz lekcję o promieniowaniu ciał
  - label: Elektronowolt (eV) i praca pola
    text: 'Praca pola elektrycznego nad elektronem o ładunku $e = 1{,}602 \cdot 10^{-19}\ \text{C}$ przy różnicy potencjałów $U$ wynosi $W_{\text{el}} = eU$. Jeden elektronowolt to $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o potencjale i elektronowolcie
  - label: Prędkość, długość i częstotliwość światła
    text: 'W próżni wszystkie fale elektromagnetyczne rozchodzą się z prędkością $c = 3{,}00 \cdot 10^8\ \text{m/s}$, a ich długość fali i częstotliwość wiąże równanie $c = \lambda f$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/prad-przemienny-transformator-i-fale-em
    linkLabel: Otwórz lekcję o falach elektromagnetycznych
```

## Promieniowanie termiczne ciał: od termowizji po barwy gwiazd

Każde ciało zbudowane z atomów i cząsteczek, którego temperatura bezwzględna przekracza zero kelwinów ($T > 0\ \text{K}$), nieustannie emituje fale elektromagnetyczne – nazywamy je **promieniowaniem termicznym (cieplnym)**. Jego źródłem są chaotyczne drgania cieplne ładunków elektrycznych (elektronów i jonów) wewnątrz ciała: im wyższa temperatura, tym gwałtowniejsze drgania ładunków.

Dla idealizowanego wzorca – **ciała doskonale czarnego** (obiektu pochłaniającego $100\%$ padającego promieniowania, dla którego dobrym przybliżeniem jest wnętrze pieca z małym otworem, rozżarzony węgiel czy fotosfera gwiazdy) – rozkład widmowy promieniowania zależy **wyłącznie od jego temperatury bezwzględnej $T$** (a nie od rodzaju substancji!). Rządzą nim dwie potężne zależności:

1. **Gwałtowny wzrost mocy promieniowania z temperaturą (prawo Stefana-Boltzmanna):**
   Całkowita moc $P$ wypromieniowywana ze wszystkich długości fal przez powierzchnię $S$ ciała doskonale czarnego jest wprost proporcjonalna do **czwartej potęgi temperatury bezwzględnej $T$**:

$$
I_{\text{term}} = \frac{P}{S} = \sigma T^4 \propto T^4
$$

gdzie $\sigma \approx 5{,}67 \cdot 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)$ to stała Stefana-Boltzmanna. Oznacza to, że **dwukrotny wzrost temperatury w kelwinach** (np. z $3000\ \text{K}$ do $6000\ \text{K}$) zwiększa moc promieniowania każdego metra kwadratowego powierzchni aż **$2^4 = 16$-krotnie**!

2. **Przesuwanie się maksimum widma ku krótszym falom (prawo przesunięć Wiena):**
   Długość fali $\lambda_{\max}$, dla której ciało promieniuje najintensywniej, jest **odwrotnie proporcjonalna do temperatury bezwzględnej $T$**:

$$
\lambda_{\max} = \frac{b}{T} \propto \frac{1}{T}, \qquad b \approx 2{,}90 \cdot 10^{-3}\ \text{m}\cdot\text{K}
$$

Te dwa prawa natychmiast tłumaczą znane z życia i astronomii obserwacje:
- **Ludzkie ciało ($T \approx 310\ \text{K}$):** maksimum wypada przy $\lambda_{\max} \approx \frac{2{,}90 \cdot 10^{-3}\ \text{m}\cdot\text{K}}{310\ \text{K}} \approx 9{,}4\ \mu\text{m}$ – głęboko w **podczerwieni**! Dlatego w ciemności nie świecimy dla ludzkiego oka, ale jesteśmy doskonale widoczni w kamerze termowizyjnej.
- **Rozgrzewany pręt żelazny w kuźni:** w temperaturze ok. $800\text{–}1000\ \text{K}$ krótka krawędź widma wchodzi w zakres czerwieni (metal żarzy się na ciemnoczerwono); przy $1200\text{–}1400\ \text{K}$ świeci na pomarańczowo i żółto; powyżej $1500\text{–}2000\ \text{K}$ emituje intensywnie wszystkie barwy widzialne naraz, więc staje się **biały** (żarówka wolframowa ma temperaturę ok. $2800\ \text{K}$).
- **Barwy gwiazd na nocnym niebie:** czerwone nadolbrzymy (jak Betelgeza, $T \approx 3500\ \text{K}$) są stosunkowo **chłodne**; żółto-białe Słońce ma temperaturę powierzchni $T \approx 5800\ \text{K}$ ($\lambda_{\max} \approx 500\ \text{nm}$, dokładnie środek zakresu widzialnego!); natomiast najgorętsze gwiazdy ($T > 10\,000\ \text{K}$, jak Syriusz czy Rigel) mają maksimum w nadfiolecie i w zakresie widzialnym dominuje u nich światło **błękitnobiałe**.

```scene
experiment: 'Przy 6000 K przełącz widok na same kształty i wróć do wspólnej skali. Co zmienia się na wykresie, a co pozostaje takie samo na siatce mocy?'
model: fizyka/widmo-termiczne
title: 'Jak temperatura zmienia widmo i moc promieniowania?'
caption: 'Linia przerywana pokazuje widmo przy 3000 K. Barwny pas oznacza światło widzialne. Na wspólnej skali porównujesz moc w równych przedziałach długości fali. Siatka poniżej obejmuje wszystkie fale, także te poza wykresem.'
height: 488
start: steps
controls:
  - { id: 'temperatura', label: 'Temperatura', type: 'slider', min: 2500, max: 9000, step: 250, unit: 'K', value: 3000, playbackSeconds: 10 }
  - { id: 'ksztalty', label: 'Porównaj tylko kształty', type: 'toggle', value: false }
steps:
  - title: 'Ustal punkt odniesienia'
    text: 'Przy 3000 K krzywe pokrywają się, a maksimum leży w podczerwieni. Moc ze wszystkich fal wypromieniowaną przez 1 m² oznaczamy jedną kratką. Ile kratek zajmie moc po podwojeniu temperatury?'
    state: { temperatura: 3000, ksztalty: false }
  - title: 'Dwa razy wyższa temperatura'
    text: 'Maksimum przesuwa się z około 966 do 483 nm. Jednocześnie z jednego metra kwadratowego wypływa w każdej sekundzie $2^4=16$ razy więcej energii. Policz kratki w żółtym kwadracie.'
    state: { temperatura: 6000, ksztalty: false }
  - title: 'Dlaczego szczyt rośnie 32 razy?'
    text: 'Po wyrównaniu szczytów widać, że zielona krzywa jest dwukrotnie węższa. W rzeczywistości pole pod całą krzywą wzrosło 16 razy. Skoro szerokość zmalała o połowę, wysokość musiała wzrosnąć $16 \div \frac12 = 32$ razy. Wyłącz porównanie kształtów i sprawdź.'
    state: { temperatura: 6000, ksztalty: true }
  - title: 'Czy światło widzialne znika?'
    text: 'Przy 9000 K maksimum wpada w nadfiolet. Krzywa nadal przebiega nad całym barwnym pasem. Moc ze wszystkich fal wzrosła $3^4=81$ razy względem 3000 K.'
    state: { temperatura: 9000, ksztalty: false }
```

## Hipoteza kwantów Plancka i Einsteina: fotony i dualizm korpuskularno-falowy

W 1900 roku Max Planck odkrył, że dokładny kształt krzywej promieniowania ciała doskonale czarnego daje się wyprowadzić teoretycznie tylko wtedy, gdy przyjmiemy, że drgające atomy mogą oddawać i pochłaniać energię promieniowania wyłącznie w dyskretnych porcjach (kwantach) proporcjonalnych do częstotliwości $f$. Pięć lat później, w 1905 roku, Albert Einstein poszedł o krok dalej: uznał, że **samo pole elektromagnetyczne (światło)** składa się ze zlokalizowanych porcji energii – nazwanych później **fotonami**.

```callout
kind: definicja
title: Energia fotonu i wygodny przelicznik maturalny hc
text: |
  Każdy **foton** fali elektromagnetycznej o częstotliwości $f$ i długości fali w próżni $\lambda$ niesie niepodzielną porcję energii:

  $$
  E = hf = \frac{hc}{\lambda}
  $$

  gdzie:
  - $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$ (dokładniej $6{,}626 \cdot 10^{-34}\ \text{J}\cdot\text{s}$) – **stała Plancka**,
  - $c = 3{,}00 \cdot 10^8\ \text{m/s}$ – prędkość światła w próżni.

  W fizyce atomowej i kwantowej energię fotonów niezwykle wygodnie wyraża się w **elektronowoltach** ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$), a długości fal w nanometrach ($1\ \text{nm} = 10^{-9}\ \text{m}$). Policzmy krok po kroku iloczyn $hc$ w tych jednostkach:

  $$
  \begin{gathered}
  hc = 6{,}626 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s} \approx 1{,}988 \cdot 10^{-25}\ \text{J}\cdot\text{m} \\
  \frac{hc}{e} = \frac{1{,}988 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}} \approx 1{,}241 \cdot 10^{-6}\ \text{eV}\cdot\text{m} \approx 1240\ \text{eV}\cdot\text{nm}
  \end{gathered}
  $$

  Stąd błyskawiczny wzór kontrolny: $E\ [\text{eV}] \approx \frac{1240\ \text{eV}\cdot\text{nm}}{\lambda\ [\text{nm}]}$!
```

Spójrzmy na skalę energii fotonów w całym widmie elektromagnetycznym:
- foton światła czerwonego ($\lambda \approx 700\ \text{nm}$) ma energię $E \approx \frac{1240}{700} \approx 1{,}8\ \text{eV}$,
- foton światła fioletowego ($\lambda \approx 400\ \text{nm}$) ma energię $E \approx \frac{1240}{400} \approx 3{,}1\ \text{eV}$,
- foton promieniowania rentgenowskiego ($\lambda \approx 0{,}1\ \text{nm}$) niesie aż ok. $12\,400\ \text{eV} = 12{,}4\ \text{keV}$!

Jak sprawdzić, czy jeden foton może zjonizować atom? Porównaj jego energię z energią jonizacji tego atomu. Na przykład do oderwania elektronu od atomu wodoru w stanie podstawowym potrzeba $13{,}6\ \text{eV}$. Foton bliskiej podczerwieni o długości fali $1000\ \text{nm}$ ma energię około $1240/1000 = 1{,}24\ \text{eV}$, czyli około $11$ razy mniejszą od tego progu.

Dla wodoru w tym stanie graniczna długość fali wynosi około $1240/13{,}6 \approx 91\ \text{nm}$. Foton o krótszej fali ma dość energii do jonizacji. Warunek ten spełniają fotony części nadfioletu, promieniowania rentgenowskiego i gamma. Zwiększanie mocy wiązki przy tej samej długości fali zwiększa liczbę fotonów wysyłanych w ciągu sekundy. Energia każdego z nich pozostaje taka sama.

Zobacz w interaktywnej scenie, jak przy bardzo słabym oświetleniu ciągły, „falowy” obraz na matrycy rozpada się na pojedyncze trafienia kwantów światła.

```scene
experiment: 'Porównaj zwiększenie jasności ze zmianą barwy. Kiedy rośnie liczba fotonów, a kiedy energia jednego fotonu?'
model: fizyka/fotony
title: 'Gładki obraz z pojedynczych trafień'
caption: 'Lampa oświetla ekran z czujników – jak matrycę aparatu. Każdy „pakiecik” to jeden foton; jego długość fali jest narysowana w proporcji do prawdziwej. Wskaźnik pokazuje energię fotonu w porównaniu z fotonem czerwonym.'
height: 460
controls:
  - { id: jasnosc, label: Jasność lampy, type: slider, min: 0, max: 100, step: 1, value: 100, unit: "%" }
  - id: barwa
    label: Światło
    type: choice
    value: zielone
    options:
      - { value: podczerwien, label: podczerwień }
      - { value: czerwone, label: czerwone }
      - { value: zielone, label: zielone }
      - { value: niebieskie, label: niebieskie }
      - { value: nadfiolet, label: nadfiolet }
  - { id: sumuj, label: Sumuj trafienia, type: toggle, value: false }
steps:
  - title: Jasna lampa – obraz jak z fali
    text: 'Przy pełnej jasności ekran świeci gładko i równo. Tak wygląda światło, gdy patrzymy na nie jak na ciągłą falę: energia zdaje się docierać wszędzie naraz.'
    state: { jasnosc: 100, barwa: zielone, sumuj: false }
  - title: Przyciemniamy – pojawiają się ziarna
    text: 'Gdyby światło było tylko falą, słabsza lampa dawałaby ten sam obraz, tylko ciemniejszy. Tymczasem rozbłyskują **pojedyncze czujniki** – raz tu, raz tam. Każdy rozbłysk to cała energia jednego fotonu oddana w jednym miejscu.'
    state: { jasnosc: 22, barwa: zielone, sumuj: false }
  - title: Porcja się nie zmniejszyła
    text: 'Zielony foton ($530\text{ nm}$) niesie ok. $2{,}3\text{ eV}$ – przy pełnej jasności i przy prawie zgaszonej lampie tyle samo. Przyciemnienie zmienia liczbę fotonów na sekundę, nie wielkość porcji $E = h \cdot f$.'
    focus: energia
    state: { jasnosc: 5, barwa: zielone, sumuj: false }
  - title: Gdzie trafi następny foton?
    text: 'Tego nie da się przewidzieć. Wiadomo tylko, **z jakim prawdopodobieństwem** trafi w dane miejsce – i właśnie ten rozkład opisuje fala. Włączamy sumowanie: ekran zapamiętuje każde trafienie.'
    state: { jasnosc: 22, barwa: zielone, sumuj: true }
  - title: Z ziaren wyłania się obraz
    text: 'Po tysiącach trafień znów widać gładki obraz. Tak samo w doświadczeniu Younga przy bardzo słabym świetle prążki interferencyjne składają się z pojedynczych punktów. Światło **rozchodzi się jak fala**, a **oddaje energię jak cząstka**.'
    state: { jasnosc: 75, barwa: zielone, sumuj: true }
  - title: Twoja kolej
    text: 'Zmień barwę na niebieską, a potem na nadfiolet i obserwuj wskaźnik energii. Przy której barwie jeden foton niesie największą porcję? Jak zmienia się przy tym długość narysowanego pakiecika fali?'
    state: { jasnosc: 22, barwa: niebieskie, sumuj: false }
parts:
  - id: lampa
    name: Lampa
    text: 'Wysyła fotony w przypadkowych chwilach. Jasność (natężenie światła) to liczba fotonów na sekundę.'
  - id: foton
    name: Foton
    text: 'Kwant światła o energii $E = h \cdot f = \frac{h \cdot c}{\lambda}$. W drodze opisuje go fala, a przy pochłonięciu oddaje całą energię jednemu czujnikowi.'
  - id: ekran
    name: Ekran z czujników
    text: 'Model matrycy CMOS/CCD: foton uwalnia ładunek w jednym pikselu. To korpuskularna strona światła z tabeli poniżej.'
  - id: energia
    name: Energia jednego fotonu
    text: 'Zależy tylko od barwy, czyli od częstotliwości. Fotony światła widzialnego mają od ok. $1{,}7\text{ eV}$ (czerwień) do ok. $3{,}2\text{ eV}$ (fiolet).'
```

Tak dochodzimy do pojęcia **dualizmu korpuskularno-falowego światła**: światło nie jest ani „zwykłą falą na wodzie”, ani „zwykłą kulką bilardową” – jest obiektem kwantowym, który w różnych doświadczeniach ujawnia albo oblicze falowe, albo oblicze korpuskularne (kwantowe).

| Oblicze światła | Kiedy się ujawnia? | Kluczowe zjawiska doświadczalne |
| :--- | :--- | :--- |
| **Falowe** | Podczas **rozchodzenia się** w przestrzeni i omijania przeszkód (opisuje rozkład prawdopodobieństwa trafienia fotonów) | Dyfrakcja, interferencja (Young, cienkie warstwy, siatka dyfrakcyjna), polaryzacja |
| **Korpuskularne (kwantowe)** | Podczas **emisji i pochłaniania** – oddziaływania z elektronami, atomami i detektorami | Zjawisko fotoelektryczne zewnętrzne, jonizacja, rejestracja pojedynczych trafień na matrycy CCD/CMOS, efekt Comptona |

## Zjawisko fotoelektryczne zewnętrzne i równanie Einsteina-Millikana

**Zjawisko fotoelektryczne zewnętrzne** polega na wybijaniu elektronów (zwanych **fotoelektronami**) z powierzchni metalu (fotokatody) pod wpływem padającego promieniowania elektromagnetycznego.

Dlaczego klasyczna teoria falowa poniosła w tym doświadczeniu całkowitą klęskę?
1. **Istnienie częstotliwości granicznej $f_{\text{gr}}$:** klasyczna fala o dużej amplitudzie (bardzo jasne światło czerwone) niesie ogromną energię, więc powinna z łatwością wyrwać elektrony z metalu. Tymczasem doświadczenie pokazało, że poniżej pewnej charakterystycznej dla danego metalu częstotliwości granicznej $f_{\text{gr}}$ zjawisko **nie zachodzi wcale**, niezależnie od tego, jak silną lampą świecimy!
2. **Brak opóźnienia czasowego:** gdyby energia rozkładała się równomiernie na całą powierzchnię metalu jak ciągła fala, przy ekstremalnie słabym świetle pojedynczy elektron musiałby „zbierać” energię przez sekundy lub minuty. W rzeczywistości przy świetle o $f > f_{\text{gr}}$ elektrony wylatują **natychmiast** (w czasie poniżej $10^{-9}\ \text{s}$).
3. **Niezależność $E_{k,\max}$ od jasności lampy:** w obrazie falowym silniejsze pole elektryczne $\vec{E}$ powinno nadawać elektronom większe prędkości. W doświadczeniu zwiększenie jasności lampy zwiększa wyłącznie **liczbę** wybijanych elektronów na sekundę, ale maksymalna prędkość (i energia kinetyczna) pojedynczego elektronu zależy **wyłącznie od częstotliwości światła $f$**!

### Księgowość energii Einsteina-Millikana

Wyjaśnienie Einsteina (nagrodzone Nagrodą Nobla z 1921 roku) i jego precyzyjne potwierdzenie doświadczalne przez Roberta Millikana opierają się na zasadzie zachowania energii dla pojedynczego zderzenia **1 foton $\to$ 1 elektron**.

Elektron w metalu jest uwięziony w „studni potencjału”: aby wydobyć go na zewnątrz z samej powierzchni metalu, trzeba dostarczyć minimalną energię zwaną **pracą wyjścia $W$** (charakterystyczną dla rodzaju metalu, np. dla cezu $W \approx 2{,}1\ \text{eV}$, dla potasu $2{,}3\ \text{eV}$, dla cynku $4{,}3\ \text{eV}$, dla platyny $5{,}6\ \text{eV}$). Jeśli pojedynczy foton o energii $E = hf$ zostanie pochłonięty przez elektron przy powierzchni metalu, to część energii $W$ idzie na pokonanie wiązania w metalu, a cała nadwyżka zamienia się w **maksymalną energię kinetyczną $E_{k,\max}$** fotoelektronu (elektrony wybijane z głębszych warstw tracą po drodze część energii w zderzeniach, więc wylatują z energią $E_k \le E_{k,\max}$).

```recap
title: Narzędzie fizyczne – napięcie hamowania i energia kinetyczna
prompt: Maksymalną energię kinetyczną fotoelektronów mierzymy w fotokomórce za pomocą napięcia hamowania. Przypomnij sobie związek pracy pola elektrycznego ze zmianą energii kinetycznej.
tabs:
  - label: Praca pola elektrycznego i elektronowolt
    text: 'Jeżeli elektron o ładunku $e = 1{,}602 \cdot 10^{-19}\ \text{C}$ porusza się w hamującym polu elektrycznym o napięciu $U_h$ i zatrzymuje tuż przed anodą, to praca hamująca pola jest równa jego początkowej energii kinetycznej: $E_{k,\max} = e U_h$. Jeśli $E_{k,\max}$ wynosi np. $1{,}40\ \text{eV}$, to $U_h = 1{,}40\ \text{V}$!'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o napięciu i elektronowolcie
  - label: Energia kinetyczna i prędkość
    text: 'Dla prędkości znacznie mniejszych od prędkości światła ($v \ll c$) energia kinetyczna elektronu o masie $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$ wynosi $E_k = \frac{1}{2}m_e v^2$, skąd $v = \sqrt{\frac{2 E_k}{m_e}}$ (pamiętaj o przeliczeniu $E_k$ na dżule!).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o pracy i energii kinetycznej
```

```callout
kind: definicja
title: Równanie Einsteina-Millikana dla zjawiska fotoelektrycznego
text: |
  Bilans energii dla najszybszych fotoelektronów wybijanych z metalu o pracy wyjścia $W$ przez fotony o częstotliwości $f$ (długości fali $\lambda$) ma postać:

  $$
  hf = W + E_{k,\max}
  $$

  Ponieważ $E_{k,\max} = \frac{1}{2} m_e v_{\max}^2 = e U_h$ (gdzie $U_h$ to **napięcie hamowania**, czyli minimalne napięcie zaporowe, przy którym fotoprąd spada do zera), równanie zapisujemy także jako:

  $$
  hf = \frac{hc}{\lambda} = W + e U_h
  $$

  Zjawisko fotoelektryczne zachodzi **wyłącznie wtedy**, gdy energia fotonu jest nie mniejsza od pracy wyjścia ($hf \ge W$), co wyznacza:
  - **częstotliwość graniczną (minimalną):** $f_{\text{gr}} = \frac{W}{h}$,
  - **graniczną długość fali (maksymalną):** $\lambda_{\max} = \frac{c}{f_{\text{gr}}} = \frac{hc}{W}$.
```

Przetestuj cztery scenariusze na płytce z cezu (poniżej progu, na progu, wysoko nad progiem oraz wpływ jasności lampy) w interaktywnej symulacji!

```scene
experiment: 'Zwiększ jasność poniżej progu, następnie zmień barwę. Co decyduje o energii pojedynczego wybitego elektronu?'
model: fizyka/foton-i-elektron
title: 'Cztery scenariusze na płytce z cezu'
caption: 'Płytka w modelu jest z cezu ($W \approx 2{,}1\text{ eV}$). Słupek pokazuje energię jednego fotonu w porównaniu z fotonem czerwonym (1 ×), a biały pierścień – pracę wyjścia (1,10 ×). Fotony i elektrony są ogromnie powiększone, a lampa wysyła najwyżej kilkadziesiąt fotonów na sekundę.'
height: 460
controls:
  - id: barwa
    label: Światło
    type: choice
    value: czerwone
    options:
      - { value: podczerwien, label: podczerwień }
      - { value: czerwone, label: czerwone }
      - { value: zielone, label: zielone }
      - { value: niebieskie, label: niebieskie }
      - { value: nadfiolet, label: nadfiolet }
  - { id: jasnosc, label: Jasność lampy, type: slider, min: 0, max: 100, step: 1, value: 40, unit: "%" }
  - { id: ksiegowosc, label: Księgowość energii, type: toggle, value: false }
steps:
  - title: Studnia z elektronami
    text: 'Niebieskie kulki to elektrony przy powierzchni cezu. Każdy siedzi w studni o głębokości $W \approx 2{,}1\text{ eV}$ – na wskaźniku energii to **biały pierścień**. Lampa świeci słabą czerwienią, więc fotony padają pojedynczo.'
    focus: elektrony
    state: { barwa: czerwone, jasnosc: 5, ksiegowosc: false }
  - title: '1. Foton za słaby (h·f < W)'
    text: 'Czerwony foton ($650\text{ nm}$) niesie $E = \frac{h \cdot c}{\lambda} \approx 1{,}9\text{ eV}$ – mniej niż $2{,}1\text{ eV}$. Trafiony elektron podskakuje w studni i opada, a energia fotonu rozchodzi się w metalu jako ciepło. Słupek nie sięga pierścienia.'
    state: { barwa: czerwone, jasnosc: 45, ksiegowosc: false }
  - title: Milion piłeczek pingpongowych
    text: 'Jasność na maksimum: fotonów leci wielokrotnie więcej, a **żaden** elektron nie wylatuje. Elektron pochłania jeden foton naraz, a zanim trafi w niego następny, zdąży oddać energię sąsiadom w zderzeniach – za małe porcje się nie sumują.'
    state: { barwa: czerwone, jasnosc: 100, ksiegowosc: false }
  - title: '2. i 3. Tuż nad progiem'
    text: 'Wracamy do jasności 45% z drugiego kroku i wybieramy światło zielone. Foton o długości fali $530\ \text{nm}$ niesie około $2{,}3\ \text{eV}$. To więcej niż praca wyjścia cezu, więc elektrony mogą opuścić metal. Na ich ruch zostaje najwyżej około $2{,}3 - 2{,}1 = 0{,}2\ \text{eV}$.'
    state: { barwa: zielone, jasnosc: 45, ksiegowosc: false }
  - title: '3. Daleko nad progiem'
    text: 'Foton nadfioletu ($300\text{ nm}$) niesie ok. $4{,}1\text{ eV}$. Wskaźnik rozpisuje równanie Einsteina: $2{,}1\text{ eV}$ idzie na wyjście ze studni, a reszta, ok. $2{,}0\text{ eV}$, staje się energią kinetyczną. Elektrony wylatują wyraźnie szybciej niż po świetle zielonym.'
    focus: energia
    state: { barwa: nadfiolet, jasnosc: 45, ksiegowosc: true }
  - title: '4. Słaba lampa UV'
    text: 'Przyciemniamy nadfiolet. Fotonów jest mało, więc elektrony wylatują rzadko – ale każdy trafiony ucieka **od razu** i tak samo szybko jak przedtem. Nie ma „rozgrzewki”, której wymagałby obraz falowy.'
    state: { barwa: nadfiolet, jasnosc: 8, ksiegowosc: false }
  - title: '4. Mocna lampa UV'
    text: 'Ta sama barwa, pełna jasność. Więcej fotonów na sekundę to **więcej elektronów** na sekundę, czyli większy prąd fotoelektryczny. Prędkość pojedynczego elektronu się nie zmieniła, bo $h \cdot f$ i $W$ zostały te same.'
    state: { barwa: nadfiolet, jasnosc: 100, ksiegowosc: false }
  - title: 'Czy te same lampy zadziałają na cynk?'
    text: 'Na ekranie nadal jest **cez**. Wyobraź sobie, że zastępujesz go cynkiem o pracy wyjścia $4{,}30\ \text{eV}$. Spośród pięciu lamp największą energię fotonu daje nadfiolet o długości fali $300\ \text{nm}$, około $4{,}1\ \text{eV}$. Czy choć jedna lampa wybije elektron z cynku?'
    state: { barwa: nadfiolet, jasnosc: 60, ksiegowosc: true }
  - title: 'Dwie lampy UV, dwa wyniki'
    text: '**Żadna z pięciu lamp.** Nawet przy $300\ \text{nm}$ energia fotonu jest mniejsza od $4{,}30\ \text{eV}$. Widzisz emisję z cezu, bo wystarcza mu $2{,}1\ \text{eV}$. W zadaniu 2 użyjemy innej lampy UV. Jej fala ma $250\ \text{nm}$, więc foton niesie około $4{,}97\ \text{eV}$ i wystarcza już także dla cynku.'
    state: { barwa: nadfiolet, jasnosc: 60, ksiegowosc: true }
parts:
  - id: lampa
    name: Lampa
    text: 'Wysyła fotony wybranej barwy. Suwak jasności zmienia tylko ich **liczbę** na sekundę, a nie energię pojedynczego fotonu.'
  - id: foton
    name: Foton
    text: 'Niepodzielna porcja energii $E = h \cdot f$. Trafia w **jeden** elektron i oddaje mu wszystko naraz (oddziaływanie 1-do-1).'
  - id: metal
    name: Płytka z cezu
    text: 'Cez ma wyjątkowo płytką studnię: $W \approx 2{,}1\text{ eV}$. Dla cynku ($4{,}3\text{ eV}$) i miedzi ($4{,}7\text{ eV}$) biały pierścień leżałby ponad dwa razy wyżej.'
  - id: elektrony
    name: Elektrony
    text: 'Elektrony swobodne przy powierzchni metalu. Na miejsce wybitego po chwili dopływa następny – w prawdziwej fotokomórce zamyka to obwód prądu.'
  - id: zbieracz
    name: Zbieracz
    text: 'Druga elektroda zbiera wybite elektrony. Natężenie fotoprądu to wartość ładunku zebranego w jednostce czasu. Gdy w czasie $\Delta t$ dociera $N$ elektronów, średnie natężenie wynosi $I = Ne/\Delta t$.'
  - id: energia
    name: Energia jednego fotonu
    text: 'Słupek rośnie z częstotliwością światła. Po włączeniu „księgowości” widać podział $h \cdot f = W + E_{k\max}$: część „na wyjście” i część „na ruch”.'
  - id: prog
    name: Próg – praca wyjścia
    text: 'Poziom $W$. Odpowiada mu częstotliwość graniczna $f_0 = \frac{W}{h}$; dla cezu to ok. $5 \cdot 10^{14}\text{ Hz}$, czyli światło żółte.'
```

```callout
kind: zapamietaj
title: 'Żelazny podział ról: częstotliwość f kontra natężenie (jasność) światła I'
text: |
  To jedna z najczęściej sprawdzanych zależności na maturze z fizyki rozszerzonej:
  - **Częstotliwość $f$ (barwa światła)** decyduje o **energii pojedynczego fotonu** ($E = hf$), a więc o tym:
    - czy zjawisko w ogóle zajdzie ($f \ge f_{\text{gr}}$),
    - jaka będzie maksymalna energia kinetyczna fotoelektronów $E_{k,\max}$, ich maksymalna prędkość $v_{\max}$ oraz **napięcie hamowania $U_h$**.
  - **Natężenie światła $I$ (moc wiązki $P$)** przy ustalonej częstotliwości $f > f_{\text{gr}}$ decyduje wyłącznie o **liczbie fotonów padających w jednostce czasu** ($\frac{N}{t} = \frac{P}{hf}$), a więc o liczbie wybijanych elektronów na sekundę, czyli o **natężeniu fotoprądu nasycenia $I_{\text{nas}}$**! Zwiększenie natężenia światła przy stałej barwie **NIE zmienia** $E_{k,\max}$ ani $U_h$!
```

### Wykres liniowy energii kinetycznej i napięcia hamowania od częstotliwości – jak zmierzyć stałą Plancka h?

Przekształćmy równanie Einsteina-Millikana tak, aby po lewej stronie stała maksymalna energia kinetyczna lub napięcie hamowania w funkcji częstotliwości $f$:

$$
E_{k,\max}(f) = h \cdot f - W \qquad \text{oraz} \qquad U_h(f) = \frac{h}{e} \cdot f - \frac{W}{e}
$$

Dla $f \ge f_{\text{gr}}$ oba wykresy są **półprostymi** postaci $y = ax + b$!

```recap
title: Narzędzie matematyczno-pomiarowe – równanie prostej i sens fizyczny jej nachylenia
prompt: Na maturze bardzo często dostajemy wykres napięcia hamowania lub maksymalnej energii kinetycznej od częstotliwości z zaznaczonymi punktami pomiarowymi. Przypomnij sobie odczytywanie współczynnika kierunkowego a i wyrazu wolnego b.
tabs:
  - label: Równanie prostej y = ax + b
    text: 'Dla dwóch punktów $(x_1, y_1)$ i $(x_2, y_2)$ leżących na dopasowanej prostej współczynnik kierunkowy (nachylenie) wynosi $a = \frac{y_2 - y_1}{x_2 - x_1}$, a wyraz wolny $b = y_1 - a x_1$ to punkt przecięcia z osią pionową.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Otwórz lekcję o równaniu prostej
  - label: Dopasowanie prostej i jednostki nachylenia
    text: 'Nachylenie prostej fizycznej ma wymiar równy ilorazowi jednostki osi pionowej przez jednostkę osi poziomej! Z wykresu $U_h(f)$ odczytujemy nachylenie $a = \frac{\Delta U_h}{\Delta f}$ w $\frac{\text{V}}{\text{Hz}} = \text{V}\cdot\text{s}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Otwórz lekcję o dopasowaniu prostej
```

Z porównania z równaniem prostej $y = a x + b$ odczytujemy natychmiast trzy fundamentalne wielkości fizyczne:
1. **Nachylenie prostej $a$:**
   - na wykresie $E_{k,\max}(f)$ nachylenie jest równe dokładnie **stałej Plancka**: $a = h$,
   - na wykresie $U_h(f)$ nachylenie wynosi $a = \frac{h}{e}$, skąd $h = a \cdot e$.
   Ponieważ $h$ i $e$ są stałymi uniwersalnymi przyrody, **proste dla różnych metali (cezu, sodu, cynku, platyny) są zawsze do siebie dokładnie równoległe!**
2. **Punkt przecięcia z osią poziomą ($f$):** dla $E_{k,\max} = 0$ (lub $U_h = 0$) odczytujemy **częstotliwość graniczną** $f_{\text{gr}} = \frac{W}{h}$ danego metalu.
3. **Punkt przecięcia przedłużenia prostej z osią pionową ($f = 0$):**
   - na wykresie $E_{k,\max}(f)$ wyraz wolny wynosi $b = -W$,
   - na wykresie $U_h(f)$ wyraz wolny wynosi $b = -\frac{W}{e}$, skąd $W = -e b$.

## Przykłady rozwiązane krok po kroku

Przeanalizuj trzy kompletne zadania obliczeniowe: energię i liczbę fotonów lasera, pełną analizę zjawiska fotoelektrycznego na cezie oraz wyznaczanie $h$ i $W$ z wykresu $U_h(f)$.

```derivation
title: 'Przykład 1: Energia fotonu światła fioletowego i strumień fotonów z lasera 5 mW'
intro: 'Laser diodowy emituje światło fioletowe o długości fali $\lambda = 400\ \text{nm}$ ze stałą mocą $P = 5{,}0\ \text{mW}$. Przyjmij stałe: $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. Oblicz: a) energię pojedynczego fotonu w dżulach oraz w elektronowoltach, b) liczbę fotonów $N$ emitowanych przez ten laser w czasie $t = 1{,}0\ \text{s}$.'
idea: 'Ze wzoru $E = \frac{hc}{\lambda}$ wyznaczamy energię fotonu w dżulach, dzielimy przez $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$, aby wyrazić ją w elektronowoltach, a liczbę fotonów obliczamy jako stosunek całkowitej energii wyemitowanej $E_{\text{całk}} = P \cdot t$ do energii jednego fotonu $E$.'
parts:
  - label: 'a) Energia pojedynczego fotonu E w dżulach i elektronowoltach'
    task: 'E = \;?'
    steps:
      - text: 'Sprowadzamy długość fali do metrów ($\lambda = 400\ \text{nm} = 4{,}00 \cdot 10^{-7}\ \text{m}$) i zapisujemy wzór na energię fotonu:'
        eq: 'E = \frac{hc}{\lambda}'
        op: 'Podstawiamy $h$, $c$ oraz $\lambda$ i kontrolujemy jednostkę SI'
        why: 'Jednostką wyniku jest $\frac{\text{J}\cdot\text{s} \cdot \text{m/s}}{\text{m}} = \text{J}$.'
      - eq: '\begin{gathered} E = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s}}{4{,}00 \cdot 10^{-7}\ \text{m}} \\ = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{4{,}00 \cdot 10^{-7}\ \text{m}} = 4{,}9725 \cdot 10^{-19}\ \text{J} \end{gathered}'
        op: 'Przeliczamy energię z dżuli na elektronowolty, dzieląc przez $1{,}602 \cdot 10^{-19}\ \text{J/eV}$'
        why: 'Używamy niezaokrąglonej wartości pośredniej, aby uniknąć błędu zaokrąglenia.'
      - eq: 'E = \frac{4{,}9725 \cdot 10^{-19}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}} \approx 3{,}104\ \text{eV}'
        op: 'Zaokrąglamy oba wyniki do trzech cyfr znaczących (sprawdzenie szybkim wzorem: $\frac{1240}{400} = 3{,}10\ \text{eV}$!)'
    final: 'E \approx 4{,}97 \cdot 10^{-19}\ \text{J} \approx 3{,}10\ \text{eV}'
  - label: 'b) Liczba fotonów N emitowanych w ciągu 1,0 s'
    task: 'N = \;?'
    steps:
      - text: 'Całkowita energia wyemitowana w czasie $t = 1{,}0\ \text{s}$ przez laser o mocy $P = 5{,}0\ \text{mW} = 5{,}0 \cdot 10^{-3}\ \text{W}$ jest sumą energii $N$ identycznych fotonów:'
        eq: 'E_{\text{całk}} = P \cdot t = N \cdot E \implies N = \frac{P \cdot t}{E}'
        op: 'Podstawiamy $P = 5{,}0 \cdot 10^{-3}\ \text{W}$, $t = 1{,}0\ \text{s}$ oraz $E = 4{,}9725 \cdot 10^{-19}\ \text{J}$'
        why: 'Jednostka to $\frac{\text{W}\cdot\text{s}}{\text{J}} = \frac{\text{J}}{\text{J}} = 1$ (liczba bezwymiarowa).'
      - eq: '\begin{gathered} N = \frac{5{,}0 \cdot 10^{-3}\ \text{W} \cdot 1{,}0\ \text{s}}{4{,}9725 \cdot 10^{-19}\ \text{J}} \\ = \frac{5{,}0 \cdot 10^{-3}\ \text{J}}{4{,}9725 \cdot 10^{-19}\ \text{J}} \approx 1{,}006 \cdot 10^{16} \end{gathered}'
        op: 'Zaokrąglamy wynik do dwóch cyfr znaczących (zgodnie z $5{,}0\ \text{mW}$ i $1{,}0\ \text{s}$)'
    final: 'N \approx 1{,}0 \cdot 10^{16}\ \text{fotonów}'
result: 'Jeden foton światła $400\ \text{nm}$ niesie ok. $4{,}97 \cdot 10^{-19}\ \text{J}$ ($3{,}10\ \text{eV}$). Nawet niewielki laser o mocy $5{,}0\ \text{mW}$ wysyła w każdej sekundzie aż $10$ biliardów ($1{,}0 \cdot 10^{16}$) takich fotonów – dlatego w codziennych warunkach wiązka wydaje się idealnie ciągła!'
```

```derivation
title: 'Przykład 2: Zjawisko fotoelektryczne na płytce z cezu (próg, energia, napięcie hamowania i prędkość)'
intro: 'Płytkę z cezu o pracy wyjścia $W = 2{,}10\ \text{eV}$ oświetlono światłem fioletowym o długości fali $\lambda = 400\ \text{nm}$ (niezaokrąglona energia fotonu z Przykładu 1 wynosi $E = 4{,}9725 \cdot 10^{-19}\ \text{J} \approx 3{,}104\ \text{eV}$). Przyjmij $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $e = 1{,}602 \cdot 10^{-19}\ \text{C}$ oraz masę elektronu $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$. Oblicz: a) graniczną długość fali $\lambda_{\max}$ dla cezu, b) maksymalną energię kinetyczną $E_{k,\max}$ fotoelektronów oraz napięcie hamowania $U_h$, c) maksymalną prędkość $v_{\max}$ wybijanych fotoelektronów.'
idea: 'Próg fotoefektu wyznaczamy z warunku $\frac{hc}{\lambda_{\max}} = W$, energię kinetyczną i napięcie hamowania z równania Einsteina-Millikana $E_{k,\max} = e U_h = E - W$ (używając niezaokrąglonych wartości pośrednich!), a prędkość ze wzoru $E_{k,\max} = \frac{1}{2}m_e v_{\max}^2$.'
parts:
  - label: 'a) Graniczna długość fali dla cezu'
    task: '\lambda_{\max} = \;?'
    steps:
      - text: 'Na granicy zjawiska fotoelektrycznego energia fotonu równa się dokładnie pracy wyjścia ($E_{k,\max} = 0$):'
        eq: '\frac{hc}{\lambda_{\max}} = W \implies \lambda_{\max} = \frac{hc}{W}'
        op: 'Przeliczamy pracę wyjścia na dżule bez przedwczesnego zaokrąglania: $W = 2{,}10 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} = 3{,}3642 \cdot 10^{-19}\ \text{J}$ i podstawiamy dane'
        why: 'Jednostką wyniku jest $\frac{\text{J}\cdot\text{m}}{\text{J}} = \text{m}$.'
      - eq: '\begin{gathered} \lambda_{\max} = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s}}{3{,}3642 \cdot 10^{-19}\ \text{J}} \\ = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{3{,}3642 \cdot 10^{-19}\ \text{J}} \approx 5{,}912 \cdot 10^{-7}\ \text{m} \end{gathered}'
        op: 'Zapisujemy wynik w nanometrach z trzema cyframi znaczącymi'
        why: 'Ponieważ $\lambda = 400\ \text{nm} < 591\ \text{nm}$, światło fioletowe bez problemu wybija elektrony z cezu.'
    final: '\lambda_{\max} \approx 591\ \text{nm} \quad (\text{światło żółto-pomarańczowe})'
  - label: 'b) Maksymalna energia kinetyczna i napięcie hamowania'
    task: 'E_{k,\max},\ U_h = \;?'
    steps:
      - text: 'Z równania Einsteina-Millikana obliczamy nadwyżkę energii fotonu ponad pracę wyjścia, korzystając z niezaokrąglonych wartości w dżulach (aby uniknąć błędu podwójnego zaokrąglenia):'
        eq: '\begin{gathered} E_{k,\max} = E - W \\ = 4{,}9725 \cdot 10^{-19}\ \text{J} - 3{,}3642 \cdot 10^{-19}\ \text{J} = 1{,}6083 \cdot 10^{-19}\ \text{J} \end{gathered}'
        op: 'Przeliczamy $E_{k,\max}$ na elektronowolty i wyznaczamy napięcie hamowania ze związku $e U_h = E_{k,\max}$'
        why: 'Skoro $1\ \text{eV} = e \cdot 1\ \text{V}$, to wartość napięcia hamowania w woltach jest liczbowo równa energii $E_{k,\max}$ wyrażonej w elektronowoltach.'
      - eq: '\begin{gathered} E_{k,\max} = \frac{1{,}6083 \cdot 10^{-19}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}} \approx 1{,}004\ \text{eV} \\ U_h = \frac{E_{k,\max}}{e} \approx 1{,}004\ \text{V} \end{gathered}'
        op: 'Zaokrąglamy wyniki końcowe do trzech cyfr znaczących'
    final: 'E_{k,\max} \approx 1{,}61 \cdot 10^{-19}\ \text{J} \approx 1{,}00\ \text{eV}, \qquad U_h \approx 1{,}00\ \text{V}'
  - label: 'c) Maksymalna prędkość fotoelektronów'
    task: 'v_{\max} = \;?'
    steps:
      - text: 'Ze wzoru na nierelatywistyczną energię kinetyczną $E_{k,\max} = \frac{1}{2} m_e v_{\max}^2$ wyznaczamy prędkość $v_{\max}$ na literach:'
        eq: 'v_{\max} = \sqrt{\frac{2 E_{k,\max}}{m_e}}'
        op: 'Podstawiamy niezaokrągloną wartość $E_{k,\max} = 1{,}6083 \cdot 10^{-19}\ \text{J}$ oraz $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$ i kontrolujemy jednostkę'
        why: 'Jednostką pod pierwiastkiem jest $\frac{\text{J}}{\text{kg}} = \frac{\text{kg}\cdot\text{m}^2/\text{s}^2}{\text{kg}} = \frac{\text{m}^2}{\text{s}^2}$, więc po spierwiastkowaniu dostajemy $\text{m/s}$.'
      - eq: '\begin{gathered} v_{\max} = \sqrt{\frac{2 \cdot 1{,}6083 \cdot 10^{-19}\ \text{J}}{9{,}11 \cdot 10^{-31}\ \text{kg}}} \\ = \sqrt{3{,}531 \cdot 10^{11}\ \text{m}^2/\text{s}^2} = \sqrt{35{,}31 \cdot 10^{10}}\ \text{m/s} \end{gathered}'
        op: 'Wyciągamy pierwiastek i weryfikujemy założenie nierelatywistyczne $v_{\max} \ll c$'
        why: 'Ponieważ $5{,}94 \cdot 10^5\ \text{m/s} \approx 0{,}002\,c \ll c$, użycie klasycznego wzoru $\frac{1}{2}m_e v^2$ było w pełni uzasadnione.'
    final: 'v_{\max} \approx 5{,}94 \cdot 10^5\ \text{m/s}'
result: 'Dla cezu graniczna długość fali wynosi ok. $591\ \text{nm}$. Światło $400\ \text{nm}$ nadaje najszybszym fotoelektronom energię ok. $1{,}61 \cdot 10^{-19}\ \text{J}$ ($1{,}00\ \text{eV}$, napięcie hamowania $1{,}00\ \text{V}$) oraz prędkość ok. $5{,}94 \cdot 10^5\ \text{m/s}$.'
```

```derivation
prediction:
  question: 'Jak z dwóch punktów prostej $U_h(f)$ usuniesz nieznaną pracę wyjścia metalu?'
  choices:
    - label: 'Podzielę równania'
      correct: false
      feedback: 'Skracają się wspólne czynniki. Praca wyjścia jest wyrazem dodanym z minusem, więc zniknie w różnicy.'
    - label: 'Odejmę równania'
      correct: true
      feedback: 'W obu zapisach $eU_h=hf-W$ odejmujesz to samo $W$. Zostaje $e\Delta U_h=h\Delta f$. Nachylenie wykresu trzeba pomnożyć przez $e$.'
title: 'Przykład 3: Wyznaczenie stałej Plancka h i pracy wyjścia W z wykresu napięcia hamowania'
intro: 'Podczas badania zjawiska fotoelektrycznego w fotokomórce zmierzono napięcie hamowania $U_h$ dla różnych częstotliwości światła $f$ i dopasowano do wyników prostą liniową. Z dopasowanej prostej odczytano dwa odległe punkty: dla $f_1 = 6{,}0 \cdot 10^{14}\ \text{Hz}$ napięcie hamowania wyniosło $U_{h,1} = 0{,}48\ \text{V}$, a dla $f_2 = 10{,}0 \cdot 10^{14}\ \text{Hz}$ wyniosło $U_{h,2} = 2{,}14\ \text{V}$. Przyjmij $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. Wyznacz z tych danych doświadczalną wartość stałej Plancka $h$ oraz pracę wyjścia $W$ materiału fotokatody (w elektronowoltach).'
idea: 'Z równania $U_h(f) = \frac{h}{e} f - \frac{W}{e}$ odczytujemy, że nachylenie prostej wynosi $a = \frac{\Delta U_h}{\Delta f} = \frac{h}{e}$, skąd natychmiast wyznaczamy $h = a \cdot e$. Następnie wyraz wolny $b = U_{h,1} - a f_1 = -\frac{W}{e}$ daje wprost wartość pracy wyjścia w elektronowoltach!'
parts:
  - label: 'a) Doświadczalna wartość stałej Plancka h z nachylenia prostej'
    task: 'h = \;?'
    steps:
      - text: 'Obliczamy współczynnik kierunkowy (nachylenie) $a$ dopasowanej prostej $U_h(f)$:'
        eq: 'a = \frac{U_{h,2} - U_{h,1}}{f_2 - f_1}'
        op: 'Podstawiamy współrzędne obu punktów odczytanych z prostej'
        why: 'Jednostką nachylenia jest $\frac{\text{V}}{\text{Hz}} = \frac{\text{V}}{\text{s}^{-1}} = \text{V}\cdot\text{s}$.'
      - eq: '\begin{gathered} a = \frac{2{,}14\ \text{V} - 0{,}48\ \text{V}}{10{,}0 \cdot 10^{14}\ \text{Hz} - 6{,}0 \cdot 10^{14}\ \text{Hz}} \\ = \frac{1{,}66\ \text{V}}{4{,}0 \cdot 10^{14}\ \text{s}^{-1}} = 4{,}15 \cdot 10^{-15}\ \text{V}\cdot\text{s} \end{gathered}'
        op: 'Porównujemy nachylenie z równaniem Einsteina-Millikana ($a = \frac{h}{e}$) i wyznaczamy $h = a \cdot e$'
        why: 'Jednostką iloczynu $\text{V}\cdot\text{s} \cdot \text{C}$ jest $(\text{V}\cdot\text{C})\cdot\text{s} = \text{J}\cdot\text{s}$ – dokładnie jednostka stałej Plancka!'
      - eq: '\begin{gathered} h = a \cdot e \\ = 4{,}15 \cdot 10^{-15}\ \text{V}\cdot\text{s} \cdot 1{,}602 \cdot 10^{-19}\ \text{C} \end{gathered}'
        op: 'Wykonujemy mnożenie i zaokrąglamy do trzech cyfr znaczących'
    final: 'h \approx 6{,}65 \cdot 10^{-34}\ \text{J}\cdot\text{s}'
  - label: 'b) Praca wyjścia W z punktu przecięcia prostej z osią pionową'
    task: 'W = \;?'
    steps:
      - text: 'Wyznaczamy wyraz wolny $b = -\frac{W}{e}$ prostej $U_h = a f + b$, podstawiając punkt $(f_1, U_{h,1})$ oraz $a = 4{,}15 \cdot 10^{-15}\ \text{V}\cdot\text{s}$:'
        eq: '\begin{gathered} b = U_{h,1} - a f_1 \\ = 0{,}48\ \text{V} - 4{,}15 \cdot 10^{-15}\ \text{V}\cdot\text{s} \cdot 6{,}0 \cdot 10^{14}\ \text{s}^{-1} \end{gathered}'
        op: 'Obliczamy iloczyn $a f_1 = 2{,}49\ \text{V}$ i wykonujemy odejmowanie'
        why: 'Znak ujemny wyrazu wolnego zgadza się z wzorem $b = -\frac{W}{e}$ (ponieważ $W > 0$).'
      - eq: 'b = 0{,}48\ \text{V} - 2{,}49\ \text{V} = -2{,}01\ \text{V}'
        op: 'Mnożymy $-b$ przez ładunek elementarny $e$, otrzymując pracę wyjścia bezpośrednio w elektronowoltach'
        why: 'Ponieważ $b = -\frac{W}{e}$, to $W = -e b = e \cdot 2{,}01\ \text{V} = 2{,}01\ \text{eV}$.'
    final: 'W \approx 2{,}01\ \text{eV}'
result: 'Z nachylenia prostej $U_h(f)$ otrzymaliśmy $h \approx 6{,}65 \cdot 10^{-34}\ \text{J}\cdot\text{s}$ (zaledwie $0{,}3\%$ różnicy od wartości tablicowej $6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$!), a z przecięcia z osią pionową wyznaczyliśmy pracę wyjścia $W \approx 2{,}01\ \text{eV}$ (zbliżoną do pracy wyjścia cezu).'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, a następnie odsłoń pełne rozwiązania krok po kroku.

```reveal
title: 'Zadanie 1: Promieniowanie termiczne gorącej gwiazdy w porównaniu ze Słońcem'
prompt: 'Powierzchnia Słońca ma temperaturę $T_1 = 5800\ \text{K}$, a maksimum jego promieniowania termicznego przypada na długość fali $\lambda_{\max,1} = 500\ \text{nm}$. Pewna gorąca gwiazda ma temperaturę powierzchni dokładnie dwukrotnie wyższą: $T_2 = 11\,600\ \text{K}$. Traktując obie gwiazdy jak ciała doskonale czarne, oblicz: a) ile razy więcej energii wypromieniowuje w ciągu każdej sekundy $1\ \text{m}^2$ powierzchni gorącej gwiazdy w porównaniu z $1\ \text{m}^2$ powierzchni Słońca, b) długość fali $\lambda_{\max,2}$ odpowiadającą maksimum promieniowania tej gwiazdy i wskaż, do jakiego zakresu widma ona należy.'
hint: 'Skorzystaj z proporcjonalności prawa Stefana-Boltzmanna ($I_{\text{term}} \propto T^4$) oraz prawa przesunięć Wiena ($\lambda_{\max} \propto \frac{1}{T}$).'
idea: 'Obliczamy stosunek temperatur $\frac{T_2}{T_1} = 2$, podnosimy go do czwartej potęgi dla mocy z jednostki powierzchni oraz dzielimy $\lambda_{\max,1}$ przez ten stosunek dla maksimum widma.'
parts:
  - label: 'a) Stosunek mocy promieniowania z 1 m² powierzchni'
    task: '\frac{I_2}{I_1} = \;?'
    steps:
      - text: 'Z prawa Stefana-Boltzmanna $I_{\text{term}} = \sigma T^4$ dzielimy stronami równania dla obu gwiazd:'
        eq: '\frac{I_2}{I_1} = \left(\frac{T_2}{T_1}\right)^4'
        op: 'Podstawiamy $T_2 = 11\,600\ \text{K}$ oraz $T_1 = 5800\ \text{K}$'
        why: 'Stała $\sigma$ i jednostki temperatury ($\text{K}$) skracają się.'
      - eq: '\frac{I_2}{I_1} = \left(\frac{11\,600\ \text{K}}{5800\ \text{K}}\right)^4 = 2^4'
        op: 'Obliczamy czwartą potęgę dwójki'
    final: '\frac{I_2}{I_1} = 16 \quad (\text{16 razy większa moc z } 1\ \text{m}^2)'
  - label: 'b) Długość fali maksimum promieniowania gorącej gwiazdy'
    task: '\lambda_{\max,2} = \;?'
    steps:
      - text: 'Z prawa przesunięć Wiena $\lambda_{\max} \cdot T = b = \text{const}$ zapisujemy proporcję odwrotną:'
        eq: '\lambda_{\max,2} \cdot T_2 = \lambda_{\max,1} \cdot T_1 \implies \lambda_{\max,2} = \lambda_{\max,1} \cdot \frac{T_1}{T_2}'
        op: 'Podstawiamy $\lambda_{\max,1} = 500\ \text{nm}$ oraz $\frac{T_1}{T_2} = \frac{1}{2}$'
        why: 'Dwukrotnie wyższa temperatura skraca długość fali maksimum dokładnie dwukrotnie.'
      - eq: '\lambda_{\max,2} = 500\ \text{nm} \cdot \frac{1}{2}'
        op: 'Wykonujemy mnożenie i klasyfikujemy zakres widma'
    final: '\lambda_{\max,2} = 250\ \text{nm} \quad (\text{nadfiolet – UV})'
result: 'Każdy metr kwadratowy powierzchni gwiazdy o temperaturze $11\,600\ \text{K}$ promieniuje aż $16$ razy większą mocą niż metr kwadratowy Słońca, a maksimum jej widma leży przy $250\ \text{nm}$ (w nadfiolecie), dzięki czemu w zakresie widzialnym gwiazda świeci intensywnym błękitnobiałym blaskiem.'
```

```reveal
title: 'Zadanie 2 – cynk i dwie inne lampy o długościach fali 450 nm i 250 nm'
prompt: 'Płytkę z cynku o pracy wyjścia $W = 4{,}30\ \text{eV}$ oświetlono kolejno dwiema wiązkami: najpierw światłem niebieskim o długości fali $\lambda_1 = 450\ \text{nm}$, a następnie promieniowaniem nadfioletowym o długości fali $\lambda_2 = 250\ \text{nm}$. Przyjmij $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. a) Sprawdź obliczeniowo, dla której wiązki zajdzie zjawisko fotoelektryczne. b) Dla wiązki wywołującej fotoefekt oblicz maksymalną energię kinetyczną fotoelektronów (w elektronowoltach) oraz napięcie hamowania $U_h$.'
hint: 'Oblicz energię jednego fotonu $E = \frac{hc}{\lambda}$ w elektronowoltach dla obu długości fal i porównaj je z pracą wyjścia $W = 4{,}30\ \text{eV}$.'
idea: 'Wyznaczamy energie fotonów dla $450\ \text{nm}$ i $250\ \text{nm}$, sprawdzamy warunek progowy $E \ge W$, a dla nadfioletu obliczamy $E_{k,\max} = E_2 - W$ i $U_h = \frac{E_{k,\max}}{e}$.'
parts:
  - label: 'a) Sprawdzenie warunku progowego dla 450 nm oraz 250 nm'
    task: 'E_1,\ E_2 = \;?'
    steps:
      - text: 'Wykorzystujemy iloczyn $hc = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s} = 1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}$ i obliczamy energię fotonu niebieskiego ($\lambda_1 = 4{,}50 \cdot 10^{-7}\ \text{m}$):'
        eq: '\begin{gathered} E_1 = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{4{,}50 \cdot 10^{-7}\ \text{m}} = 4{,}420 \cdot 10^{-19}\ \text{J} \\ E_1 = \frac{4{,}420 \cdot 10^{-19}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}} \approx 2{,}76\ \text{eV} \end{gathered}'
        op: 'Obliczamy energię fotonu nadfioletu ($\lambda_2 = 2{,}50 \cdot 10^{-7}\ \text{m}$)'
        why: 'Ponieważ $E_1 \approx 2{,}76\ \text{eV} < 4{,}30\ \text{eV}$, światło niebieskie NIE wybije elektronów z cynku!'
      - eq: '\begin{gathered} E_2 = \frac{1{,}989 \cdot 10^{-25}\ \text{J}\cdot\text{m}}{2{,}50 \cdot 10^{-7}\ \text{m}} = 7{,}956 \cdot 10^{-19}\ \text{J} \\ E_2 = \frac{7{,}956 \cdot 10^{-19}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}} \approx 4{,}966\ \text{eV} \end{gathered}'
        op: 'Porównujemy $E_2$ z pracą wyjścia cynku $W = 4{,}30\ \text{eV}$ i zaokrąglamy wyniki do trzech cyfr znaczących'
        why: 'Foton o długości $250\ \text{nm}$ ma energię większą niż $4{,}30\ \text{eV}$, więc wywoła fotoefekt.'
    final: 'E_1 \approx 2{,}76\ \text{eV} < W\ (\text{brak}), \qquad E_2 \approx 4{,}97\ \text{eV} > W\ (\text{zachodzi})'
  - label: 'b) Maksymalna energia kinetyczna i napięcie hamowania dla 250 nm'
    task: 'E_{k,\max},\ U_h = \;?'
    steps:
      - text: 'Stosujemy równanie Einsteina-Millikana dla promieniowania nadfioletowego, korzystając z niezaokrąglonej energii $E_2 \approx 4{,}966\ \text{eV}$:'
        eq: 'E_{k,\max} = E_2 - W = 4{,}966\ \text{eV} - 4{,}30\ \text{eV} = 0{,}666\ \text{eV}'
        op: 'Wyznaczamy napięcie hamowania ze związku $e U_h = E_{k,\max}$'
        why: 'Elektron o energii kinetycznej $0{,}666\ \text{eV}$ zostaje zatrzymany przez napięcie $0{,}666\ \text{V}$.'
      - eq: 'U_h = \frac{0{,}666\ \text{eV}}{e} = 0{,}666\ \text{V}'
        op: 'Zaokrąglamy oba wyniki do dwóch miejsc po przecinku (zgodnie z dokładnością $W = 4{,}30\ \text{eV}$)'
    final: 'E_{k,\max} \approx 0{,}67\ \text{eV}, \qquad U_h \approx 0{,}67\ \text{V}'
result: 'Światło niebieskie ($450\ \text{nm}$, $2{,}76\ \text{eV}$) jest za słabe, aby wybić elektrony z cynku ($W = 4{,}30\ \text{eV}$). Dopiero nadfiolet ($250\ \text{nm}$, $4{,}97\ \text{eV}$) wywołuje zjawisko fotoelektryczne, nadając fotoelektronom maksymalną energię kinetyczną ok. $0{,}67\ \text{eV}$ (napięcie hamowania ok. $0{,}67\ \text{V}$).'
```

```reveal
title: 'Zadanie 3: Podwójne oświetlenie nieznanej fotokatody (klasyk maturalny!)'
prompt: 'Nieznaną płytkę metalową oświetlono promieniowaniem nadfioletowym o długości fali $\lambda_1 = 300\ \text{nm}$ i zmierzono napięcie hamowania fotoelektronów $U_{h,1} = 1{,}64\ \text{V}$. Następnie tę samą płytkę oświetlono krótszym promieniowaniem o długości fali $\lambda_2 = 200\ \text{nm}$. Przyjmij $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. Oblicz: a) pracę wyjścia $W$ tej płytki w elektronowoltach, b) nowe napięcie hamowania $U_{h,2}$ dla długości fali $\lambda_2 = 200\ \text{nm}$.'
hint: 'W podpunkcie a) wyznacz energię fotonu $E_1$ dla $300\ \text{nm}$ w elektronowoltach i oblicz $W = E_1 - eU_{h,1}$. W podpunkcie b) zauważ, że skrócenie $\lambda$ z $300\ \text{nm}$ do $200\ \text{nm}$ zwiększa energię fotonu dokładnie w stosunku $\frac{300}{200} = 1{,}5$!'
idea: 'Praca wyjścia $W$ jest stałą cechą metalu i nie zależy od oświetlenia. Wyznaczamy ją z pierwszego pomiaru, a następnie wstawiamy do równania Einsteina-Millikana dla drugiego oświetlenia.'
parts:
  - label: 'a) Praca wyjścia W nieznanego metalu'
    task: 'W = \;?'
    steps:
      - text: 'Obliczamy energię pojedynczego fotonu dla $\lambda_1 = 300\ \text{nm} = 3{,}00 \cdot 10^{-7}\ \text{m}$:'
        eq: '\begin{gathered} E_1 = \frac{hc}{\lambda_1} = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s}}{3{,}00 \cdot 10^{-7}\ \text{m}} \\ = 6{,}63 \cdot 10^{-19}\ \text{J} \end{gathered}'
        op: 'Przeliczamy $E_1$ na elektronowolty (zauważ, że trójki w liczniku i mianowniku skróciły się dokładnie!)'
        why: 'Z napięcia hamowania $U_{h,1} = 1{,}64\ \text{V}$ wiemy od razu, że $E_{k,\max,1} = 1{,}64\ \text{eV}$.'
      - eq: 'E_1 = \frac{6{,}63 \cdot 10^{-19}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}} \approx 4{,}139\ \text{eV}'
        op: 'Z równania Einsteina-Millikana $E_1 = W + e U_{h,1}$ wyznaczamy pracę wyjścia $W$'
        why: 'Zachowujemy dodatkową cyfrę ($4{,}139\ \text{eV}$), aby uniknąć błędu zaokrąglenia.'
      - eq: 'W = E_1 - e U_{h,1} = 4{,}139\ \text{eV} - 1{,}64\ \text{eV} = 2{,}499\ \text{eV}'
        op: 'Zaokrąglamy wynik do trzech cyfr znaczących'
    final: 'W \approx 2{,}50\ \text{eV}'
  - label: 'b) Napięcie hamowania dla długości fali λ₂ = 200 nm'
    task: 'U_{h,2} = \;?'
    steps:
      - text: 'Ponieważ energia fotonu jest odwrotnie proporcjonalna do długości fali ($E \propto \frac{1}{\lambda}$), obliczamy $E_2$ z niezaokrąglonej wartości $E_1 \approx 4{,}1386\ \text{eV}$:'
        eq: '\begin{gathered} E_2 = E_1 \cdot \frac{\lambda_1}{\lambda_2} = E_1 \cdot \frac{300\ \text{nm}}{200\ \text{nm}} \\ = 4{,}1386\ \text{eV} \cdot 1{,}5 \approx 6{,}208\ \text{eV} \end{gathered}'
        op: 'Podstawiamy $E_2 \approx 6{,}208\ \text{eV}$ i stałą dla tego metalu pracę wyjścia $W \approx 2{,}499\ \text{eV}$ do równania Einsteina-Millikana'
        why: 'Praca wyjścia $W$ zależy wyłącznie od rodzaju metalu, a nie od barwy światła.'
      - eq: '\begin{gathered} e U_{h,2} = E_2 - W \\ = 6{,}208\ \text{eV} - 2{,}499\ \text{eV} = 3{,}709\ \text{eV} \end{gathered}'
        op: 'Dzielimy obie strony przez ładunek elementarny $e$ i zaokrąglamy wynik do trzech cyfr znaczących'
    final: 'U_{h,2} \approx 3{,}71\ \text{V}'
result: 'Praca wyjścia badanego metalu wynosi ok. $2{,}50\ \text{eV}$. Po zmianie oświetlenia na $\lambda_2 = 200\ \text{nm}$ napięcie hamowania wzrasta ponad dwukrotnie – do ok. $3{,}71\ \text{V}$ (zauważ: $1{,}5$-krotny wzrost energii fotonu zwiększył $U_h$ znacznie bardziej niż $1{,}5$-krotnie, bo praca wyjścia $W$ pozostała stała!).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: promieniowanie termiczne, fotony i zjawisko fotoelektryczne'
questions:
  - question: 'Jeśli temperaturę bezwzględną ciała doskonale czarnego zwiększymy **trzykrotnie** ($T_2 = 3 T_1$), to całkowita moc promieniowana przez jednostkę jego powierzchni oraz długość fali odpowiadająca maksimum widma zmienią się następująco:'
    options:
      - text: 'Moc wzrośnie $3$-krotnie, a $\lambda_{\max}$ zmaleje $3$-krotnie.'
        feedback: 'W prawie Stefana-Boltzmanna występuje **czwarta potęga** temperatury ($I \propto T^4$), a nie pierwsza!'
      - text: 'Moc wzrośnie $9$-krotnie, a $\lambda_{\max}$ wzrośnie $3$-krotnie.'
        feedback: 'Dwa błędy: moc rośnie jak $T^4$ ($3^4 = 81$), a ze wzrostem temperatury maksimum przesuwa się ku **krótszym** falom ($\lambda_{\max} \propto 1/T$).'
      - text: 'Moc wzrośnie $81$-krotnie, a $\lambda_{\max}$ wzrośnie $3$-krotnie.'
        feedback: 'Moc wzrośnie rzeczywiście $3^4 = 81$-krotnie, ale z prawa przesunięć Wiena $\lambda_{\max} \propto \frac{1}{T}$ długość fali maksimum **maleje** $3$-krotnie!'
      - text: 'Moc wzrośnie $81$-krotnie, a $\lambda_{\max}$ zmaleje $3$-krotnie.'
        correct: true
    explanation: |
      Z prawa Stefana-Boltzmanna $I_{\text{term}} \propto T^4$, więc przy $T_2 = 3 T_1$ moc z $1\ \text{m}^2$ rośnie $3^4 = 81$-krotnie. Z prawa przesunięć Wiena $\lambda_{\max} \propto \frac{1}{T}$, więc maksimum widma przesuwa się ku $3$-krotnie krótszym falom.
  - question: 'Fotokatoda fotokomórki jest oświetlana monochromatycznym światłem nadfioletowym o częstotliwości większej od częstotliwości granicznej ($f > f_{\text{gr}}$). Co się stanie, jeśli **dwukrotnie zwiększymy natężenie (jasność)** tej samej wiązki światła bez zmiany jej częstotliwości?'
    options:
      - text: 'Napięcie hamowania $U_h$ wzrośnie dwukrotnie, a natężenie fotoprądu nasycenia nie ulegnie zmianie.'
        feedback: 'Dokładnie odwrotnie! Napięcie hamowania $U_h$ zależy wyłącznie od częstotliwości $f$ i pracy wyjścia $W$, a nie od jasności lampy.'
      - text: 'Napięcie hamowania $U_h$ i maksymalna prędkość fotoelektronów nie zmienią się, natomiast natężenie fotoprądu nasycenia wzrośnie dwukrotnie.'
        correct: true
      - text: 'Zarówno napięcie hamowania $U_h$, jak i natężenie fotoprądu nasycenia wzrosną dwukrotnie.'
        feedback: 'Zwiększenie jasności przy stałej barwie nie zmienia energii pojedynczego fotonu $E = hf$, więc każdy wybity elektron dostaje dokładnie taką samą maksymalną energię kinetyczną jak wcześniej.'
      - text: 'Zjawisko fotoelektryczne ustanie, ponieważ elektrony będą się wzajemnie odpychać.'
        feedback: 'Większa liczba fotonów na sekundę wybija proporcjonalnie więcej elektronów na sekundę, zwiększając natężenie fotoprądu nasycenia.'
    explanation: |
      Przy ustalonej częstotliwości $f$ energia pojedynczego fotonu $E = hf$ jest stała, więc $E_{k,\max} = hf - W$, $v_{\max}$ i $U_h = \frac{E_{k,\max}}{e}$ pozostają bez zmian. Dwukrotny wzrost natężenia światła oznacza dwukrotnie więcej fotonów na sekundę, a więc dwukrotnie większy fotoprąd nasycenia.
  - question: 'Dla dwóch różnych metali A ($W_A = 2{,}1\ \text{eV}$) i B ($W_B = 4{,}2\ \text{eV}$) sporządzono w jednym układzie współrzędnych wykresy zależności maksymalnej energii kinetycznej fotoelektronów $E_{k,\max}$ od częstotliwości światła $f$. Który opis tych dwóch półprostych jest poprawny?'
    options:
      - text: 'Obie półproste są równoległe (mają takie samo nachylenie równe stałej Plancka $h$), a półprosta dla metalu B przecina oś częstotliwości w dwukrotnie większej wartości $f_{\text{gr}}$ niż dla metalu A.'
        correct: true
      - text: 'Półprosta dla metalu B ma dwukrotnie większe nachylenie niż dla metalu A, bo praca wyjścia metalu B jest dwukrotnie większa.'
        feedback: 'Nachylenie wykresu $E_{k,\max}(f) = hf - W$ jest równe uniwersalnej stałej Plancka $h$ – nie zależy od rodzaju metalu!'
      - text: 'Obie półproste wychodzą z początku układu współrzędnych $(0, 0)$, ale mają różne nachylenia.'
        feedback: 'Wykresy nie przechodzą przez $(0, 0)$ – zaczynają się na osi częstotliwości w punkcie $f_{\text{gr}} = \frac{W}{h} > 0$.'
      - text: 'Półprosta dla metalu B jest przesunięta w lewo względem półprostej dla metalu A (ma mniejszą częstotliwość graniczną).'
        feedback: 'Większa praca wyjścia wymaga fotonów o **większej** energii ($f_{\text{gr}} = \frac{W}{h}$), więc wykres dla metalu B leży bardziej na prawo.'
    explanation: |
      Z równania $E_{k,\max}(f) = h f - W$ wynika, że współczynnik kierunkowy prostej dla każdego metalu wynosi $h$ (proste są równoległe), natomiast częstotliwość graniczna $f_{\text{gr}} = \frac{W}{h}$ jest wprost proporcjonalna do pracy wyjścia $W$ – zatem dla metalu B jest dwa razy większa.
  - question: 'Zjawisko fotoelektryczne na pewnej płytce metalowej zachodzi dla światła zielonego ($\lambda = 530\ \text{nm}$), ale **nie zachodzi** dla światła czerwonego ($\lambda = 660\ \text{nm}$). Co się stanie, gdy na tę samą płytkę skierujemy światło niebieskie ($\lambda = 450\ \text{nm}$)?'
    options:
      - text: 'Zjawisko nie zajdzie, bo krótsza fala ma mniejszą energię fotonu.'
        feedback: 'Odwrotnie: energia fotonu $E = \frac{hc}{\lambda}$ jest **odwrotnie** proporcjonalna do długości fali – krótsza fala niesie większą energię!'
      - text: 'Zjawisko zajdzie, ale maksymalna prędkość fotoelektronów będzie mniejsza niż dla światła zielonego.'
        feedback: 'Foton niebieski ma większą energię niż zielony, więc po odjęciu tej samej pracy wyjścia $W$ zostaje mu **większa** energia kinetyczna!'
      - text: 'Zjawisko zajdzie, a maksymalna energia kinetyczna fotoelektronów będzie większa niż dla światła zielonego.'
        correct: true
      - text: 'Nie można tego rozstrzygnąć bez znajomości jasności lampy niebieskiej.'
        feedback: 'O zajściu fotoefektu i o wartości $E_{k,\max}$ decyduje wyłącznie długość fali (częstotliwość), a nie jasność lampy!'
    explanation: |
      Ponieważ $\lambda_{\text{nieb}} = 450\ \text{nm} < \lambda_{\text{ziel}} = 530\ \text{nm}$, energia fotonu niebieskiego jest większa niż energia fotonu zielonego ($E = \frac{hc}{\lambda}$). Skoro foton zielony przekracza pracę wyjścia $W$, to foton niebieski przekracza ją jeszcze bardziej, nadając elektronom większą $E_{k,\max}$.
  - question: 'Dlaczego promieniowanie rentgenowskie ($\lambda \approx 0{,}1\ \text{nm}$) jest promieniowaniem silnie jonizującym, podczas gdy fale radiowe ($\lambda \approx 1\ \text{m}$) używane w telefonii komórkowej i radiu nie jonizują atomów w organizmie człowieka?'
    options:
      - text: 'Pojedynczy foton rentgenowski ma energię rzędu tysięcy elektronowoltów (wystarczającą do wybicia elektronu z atomu), a foton radiowy ma energię miliony razy mniejszą od energii jonizacji.'
        correct: true
      - text: 'Fale radiowe poruszają się w tkankach znacznie wolniej niż promieniowanie rentgenowskie.'
        feedback: 'O zdolności do jonizacji decyduje energia pojedynczego fotonu $E = hf = \frac{hc}{\lambda}$, a nie prędkość fali.'
      - text: 'Fale radiowe nie składają się z fotonów, w przeciwieństwie do promieniowania rentgenowskiego.'
        feedback: 'Każde promieniowanie elektromagnetyczne ma naturę kwantową i składa się z fotonów o energii $E = hf$ – fotony radiowe mają jednak znikomo małą częstotliwość $f$.'
      - text: 'Fale radiowe są falami podłużnymi i nie oddziałują z elektronami.'
        feedback: 'Wszystkie fale elektromagnetyczne są poprzeczne i oddziałują z ładunkami (np. wzbudzają prąd w antenie odbiorczej), lecz pojedynczy kwant radiowy nie ma energii zdolnej zjonizować atom.'
    explanation: |
      Jonizacja atomu wymaga przekazania elektronowi energii co najmniej kilku elektronowoltów w pojedynczym akcie pochłonięcia fotonu. Foton promieniowania X ($\lambda \sim 0{,}1\ \text{nm}$) niesie ok. $12\ \text{keV} \gg E_{\text{jon}}$, natomiast foton fali radiowej ($\lambda \sim 1\ \text{m}$) niesie zaledwie ok. $1{,}2 \cdot 10^{-6}\ \text{eV}$ – o wiele rzędów wielkości za mało, by zjonizować jakikolwiek atom.
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Promieniowanie termiczne ciała doskonale czarnego:** moc z jednostki powierzchni rośnie jak $T^4$ ($I_{\text{term}} = \sigma T^4$), a maksimum widma przesuwa się ku krótszym falom jak $\frac{1}{T}$ ($\lambda_{\max} = \frac{b}{T}$) – stąd przejście barw od podczerwieni przez czerwień do bieli i błękitu najgorętszych gwiazd.
  - **Foton i dualizm światła:** światło rozchodzi się jak fala, ale przekazuje energię w kwantach (fotonach) o energii $E = hf = \frac{hc}{\lambda}$, gdzie $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$ oraz $hc \approx 1240\ \text{eV}\cdot\text{nm}$.
  - **Równanie Einsteina-Millikana:** $hf = \frac{hc}{\lambda} = W + E_{k,\max} = W + e U_h$. Zjawisko fotoelektryczne zachodzi tylko dla $f \ge f_{\text{gr}} = \frac{W}{h}$ (czyli $\lambda \le \lambda_{\max} = \frac{hc}{W}$).
  - **Częstotliwość kontra jasność:** częstotliwość $f$ (barwa) wyznacza $E_{k,\max}$, $v_{\max}$ i napięcie hamowania $U_h$; natężenie światła $I$ (jasność) przy $f > f_{\text{gr}}$ zmienia wyłącznie liczbę fotonów na sekundę, czyli natężenie fotoprądu nasycenia $I_{\text{nas}}$.
  - **Wykresy liniowe:** wykres $E_{k,\max}(f) = hf - W$ ma nachylenie równe stałej Plancka $h$, a wykres $U_h(f) = \frac{h}{e}f - \frac{W}{e}$ ma nachylenie $\frac{h}{e}$ (proste dla różnych metali są zawsze równoległe!).
```
