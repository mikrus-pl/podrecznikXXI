---
title: "II zasada Newtona (F = ma): silnik całej mechaniki"
requirements: ["VIII.4", "VIII.5"]
minutes: 45
status: szkic
goals:
  - zapiszesz drugą zasadę dynamiki Newtona w postaci przyczynowo-skutkowej oraz rachunkowej i wyprowadzisz z niej definicję niutona,
  - precyzyjnie rozróżnisz masę i ciężar (siłę grawitacji) oraz obliczysz ciężar ciała na Ziemi i na innych obiektach kosmicznych,
  - rozwiążesz zadania obliczeniowe w ruchu prostoliniowym z udziałem siły ciągu, tarcia, siły naciągu i oporu powietrza,
  - wyjaśnisz zjawisko prędkości granicznej skoczka spadochronowego na podstawie analizy siły wypadkowej.
keywords: [II zasada Newtona, przyspieszenie, siła wypadkowa, niuton, masa, ciężar, siła grawitacji, prędkość graniczna]
---

## Dlaczego pusty wózek sklepowy rusza jak rakieta, a pełny ani drgnie?

Popchnij w supermarkecie pusty wózek – lekkie pchnięcie wystarcza, by natychmiast nabrał prędkości. Teraz zapakuj do tego samego wózka $40\text{ kg}$ zgrzewek z wodą i popchnij dokładnie tak samo mocno. Wózek ledwo rusza z miejsca! Żeby przyspieszył tak żwawo jak pusty, musisz przyłożyć znacznie większą siłę.

W tej jednej, banalnej sytuacji z zakupów kryje się najważniejsze równanie całej fizyki klasycznej – **druga zasada dynamiki Newtona**. To ona jest „silnikiem” mechaniki: pozwala przewidzieć ruch wszystkiego, od hamującego roweru i ruszającej windy po lot rakiety na orbitę.

Sprawdź to na modelu: najpierw wózek pusty, potem z ładunkiem.

```scene
model: fizyka/wozek-sily
title: Wózek pusty i pełny – siła, masa, przyspieszenie
caption: 'Pusty wózek ma w modelu masę 20 kg, a z 40 kg zgrzewek – 60 kg. Scena w każdej chwili liczy przyspieszenie z siły wypadkowej i masy (rachunek pod wózkiem). Fioletowa strzałka to Twoje pchanie $F$, pomarańczowa – opory ruchu, limonkowa – siła wypadkowa $F_w$. Kreski na torze są co 1 m; blada przerywana linia na wykresie to poprzedni przebieg.'
height: 480
params: { tryb: wozek, lewa: tarcie, rachunek: a, skala: 100, czas: 4, v0: 4, vmax: 6, n1: F, n2: opory, poprzedni: true }
controls:
  - { id: f1, label: Pchasz siłą F, type: slider, min: 0, max: 100, step: 10, value: 30, unit: N }
  - { id: f2, label: Opory ruchu, type: slider, min: 0, max: 100, step: 10, value: 0, unit: N }
  - { id: m, label: Masa wózka z zakupami, type: slider, min: 20, max: 100, step: 10, value: 20, unit: kg }
  - { id: rozped, label: Rozpędź wcześniej wózek, type: toggle, value: false }
steps:
  - title: Pusty wózek
    text: 'Pchasz pusty wózek (20 kg) siłą **30 N**, oporów na razie nie ma. W każdej sekundzie prędkość rośnie o 1,5 m/s – po 4 s wózek jedzie już 6 m/s. Wykres $v(t)$ to prosta wznosząca się w górę.'
    state: { f1: 30, f2: 0, m: 20, rozped: false, graj: true }
  - title: To samo pchnięcie, pełny wózek
    text: 'Dokładamy 40 kg zgrzewek: masa rośnie **trzy razy**, do 60 kg. Pchasz tak samo – 30 N. Prędkość rośnie teraz tylko o 0,5 m/s w każdej sekundzie, czyli **trzy razy wolniej** (porównaj z bladą linią). Ta sama siła musi zmienić ruch trzy razy większej ilości materii.'
    state: { f1: 30, f2: 0, m: 60, rozped: false, graj: true }
  - title: Dwa razy większa siła
    text: 'Pełny wózek pchasz teraz siłą **60 N**. Linia na wykresie jest dwa razy bardziej stroma niż poprzednia: prędkość rośnie o 1 m/s w każdej sekundzie. Dwa razy większa siła wypadkowa – dwa razy większe przyspieszenie.'
    state: { f1: 60, f2: 0, m: 60, rozped: false, graj: true }
  - title: Żeby ruszał jak pusty
    text: 'Dopiero **90 N** – trzy razy więcej niż na początku – rozpędza pełny wózek tak jak 30 N pusty: 1,5 m/s w każdej sekundzie. Trzy razy większa masa wymaga trzy razy większej siły.'
    state: { f1: 90, f2: 0, m: 60, rozped: false, graj: true }
  - title: Liczy się siła wypadkowa
    text: 'Kółka i powietrze stawiają opór **30 N**. Pchasz nadal siłą 90 N, ale na zmianę prędkości zostaje tylko nadwyżka: $F_w = 90\ \text{N} - 30\ \text{N} = 60\ \text{N}$. Przyspieszenie spada do 1 m/s² – takie, jakie dawało samo pchanie 60 N bez oporów.'
    state: { f1: 90, f2: 30, m: 60, rozped: false, graj: true }
  - title: Wypadkowa przeciwna do prędkości
    text: 'Rozpędzony wózek (4 m/s) puszczasz. Zostają same opory: $F_w = 30\ \text{N}$ **w lewo**, a wózek wciąż jedzie w prawo. Przyspieszenie ma zwrot siły wypadkowej, nie prędkości – dlatego prędkość maleje o 0,5 m/s w każdej sekundzie.'
    state: { f1: 0, f2: 30, m: 60, rozped: true, graj: true }
  - title: Twoja kolej
    text: 'Ustaw pchanie, opory i masę. Zanim naciśniesz start, policz siłę wypadkową i przewidź, o ile będzie się zmieniać prędkość w każdej sekundzie. Sprawdź na wykresie.'
    state: { f1: 80, f2: 20, m: 40, rozped: false, graj: false }
parts:
  - id: wozek
    name: Wózek
    text: 'Napis na wózku to jego masa $m$ razem z ładunkiem. Im większa masa, tym większa bezwładność – tym trudniej zmienić prędkość wózka.'
  - id: sila-ciagu
    name: Pchanie F
    text: 'Siła, którą pchasz wózek w prawo. Długość strzałki pokazuje jej wartość.'
  - id: sila-oporu
    name: Opory ruchu
    text: 'Tarcie kółek i opór powietrza działają przeciwnie do ruchu. Stojącego wózka nie ruszą: gdy pchanie jest za słabe, opory dokładnie je równoważą.'
  - id: sila-wypadkowa
    name: Siła wypadkowa Fw
    text: 'Jedna siła zastępująca wszystkie siły poziome. To od niej – a nie od samego pchania – zależy przyspieszenie, które zawsze ma jej kierunek i zwrot.'
  - id: tor
    name: Tor
    text: 'Kreski co 1 m, liczby co 5 m. Kamera jedzie razem z wózkiem, więc to tor przesuwa się pod kołami.'
  - id: wykres
    name: Wykres v(t)
    text: 'Prędkość od czasu. Przy stałej sile wypadkowej to prosta: im bardziej stroma, tym większe przyspieszenie. Opadająca linia oznacza hamowanie.'
```

Zanim ułożysz równanie, spójrz na zestawienie symboli i angielskich nazw, które za chwilę pojawią się we wzorach.

| Pojęcie po polsku | Po angielsku | Symbol i źródło | Jednostka SI |
|---|---|---|---|
| Przyspieszenie | *Acceleration* | $\vec{a}$ (od ang. *Acceleration*) | $\text{m/s}^2$ |
| Siła wypadkowa | *Net force* | $\vec{F}_{\text{w}}$ ($\text{w}$ od *wypadkowa*, $\vec{F}$ od *Force*) | $\text{N}$ |
| Masa | *Mass* | $m$ (od ang. *Mass*) | $\text{kg}$ |
| Ciężar / siła grawitacji | *Weight* / *Gravitational force* | $\vec{F}_{\text{g}}$ ($\text{g}$ od *grawitacja*; czasem $\vec{Q}$) | $\text{N}$ |
| Siła oporu | *Drag* / *Resistance force* | $\vec{F}_{\text{op}}$ ($\text{op}$ od *opór*) | $\text{N}$ |
| Prędkość graniczna | *Terminal velocity* | $v_{\text{gr}}$ ($\text{gr}$ od *graniczna*) | $\text{m/s}$ |

## Przyczyna i skutek: dlaczego lepiej zaczynać od a = Fw/m?

Niemal każdy zna na pamięć krótkie hasło $F = m \cdot a$. Taki zapis świetnie sprawdza się w szybkich rachunkach, ale **ukrywa, co jest przyczyną, a co skutkiem**! Ciało wcale nie „wytwarza siły dlatego, że przyspieszyło”. Jest dokładnie odwrotnie: ciało **przyspiesza DLATEGO, że działa na nie niezrównoważona siła wypadkowa**, a jego własna masa stawia temu opór!

Dlatego fizycy lubią zaczynać od zapisu przyczynowo-skutkowego:

$$
\vec{a} = \frac{\vec{F}_{\text{w}}}{m}
$$

Przeczytaj fizykę wprost z tego jednego ułamka:
- **Licznik ($\vec{F}_{\text{w}}$) – „napęd zmiany”:** im większa siła wypadkowa działa na ciało, tym **proporcjonalnie większe** przyspieszenie uzyskuje ciało (dwa razy większa siła wypadkowa = dwa razy większe przyspieszenie). A gdy $\vec{F}_{\text{w}} = \vec{0}$, dostajesz automatycznie $\vec{a} = \vec{0}$ – czyli I zasadę Newtona!
- **Mianownik ($m$) – „opór bezwładności”:** im większa masa ciała, tym **odwrotnie proporcjonalnie mniejsze** przyspieszenie wywoła ta sama siła (dwa razy większa masa = dwa razy mniejsze przyspieszenie).
- **Wektory nad literami:** kierunek i zwrot przyspieszenia $\vec{a}$ są **ZAWSZE** takie same jak kierunek i zwrot **siły wypadkowej** $\vec{F}_{\text{w}}$! (Uwaga: nie zawsze takie same jak zwrot prędkości $\vec{v}$ – gdy samochód hamuje, jedzie nadal do przodu, ale $\vec{F}_{\text{w}}$ i $\vec{a}$ wskazują do tyłu!).

Gdy pomnożysz obie strony równania przez masę $m$, otrzymasz klasyczną postać rachunkową:

$$
\vec{F}_{\text{w}} = m \cdot \vec{a}
$$

```callout
kind: definicja
title: Druga zasada dynamiki Newtona i definicja niutona
text: 'Jeżeli na ciało o masie $m$ działa niezrównoważona siła wypadkowa $\vec{F}_{\text{w}}$, to ciało porusza się z przyspieszeniem $\vec{a}$ wprost proporcjonalnym do siły wypadkowej i odwrotnie proporcjonalnym do masy: $\vec{a} = \frac{\vec{F}_{\text{w}}}{m}$, czyli $\vec{F}_{\text{w}} = m \cdot \vec{a}$. Stąd wynika ścisła definicja jednostki siły: **$1\text{ N} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$** – to taka siła, która ciału o masie $1\text{ kg}$ nadaje przyspieszenie $1\text{ m/s}^2$.'
```

## Masa i ciężar: dwie zupełnie różne wielkości

W sklepie i u lekarza mówimy potocznie „ważę $60\text{ kg}$”, mieszając dwa zupełnie różne pojęcia fizyczne. W fizyce warto je ostro rozdzielić:

- **Masa** ($m$, ang. *mass*, jednostka $\text{kg}$, **skalar**) – mówi, ile materii tworzy ciało i jak silną ma bezwładność. Jest **niezmienna**: czy stoisz w klasie, na Księżycu, czy dryfujesz w pustej przestrzeni między galaktykami, Twoja masa wynosi dokładnie tyle samo!
- **Siła ciężkości i ciężar** ($\vec{F}_{\text{g}}$, ang. *gravitational force* / *weight*, jednostka $\text{N}$, **wektor**) – siła ciężkości to siła, z jaką planeta przyciąga dane ciało ku swojemu środkowi. Z II zasady Newtona (skoro przy swobodnym spadku bez oporów ciało ma przyspieszenie grawitacyjne $g$) wynika wzór:

$$
F_{\text{g}} = m \cdot g
$$

W spoczynku lub ruchu jednostajnym ciężar ciała (nacisk na wagę lub naciąg linki, na której wisi) jest liczbowo równy sile ciężkości $mg$ – choć w przyspieszającej lub hamującej windzie nacisk na podłogę się zmienia, mimo że sama siła grawitacji pozostaje taka sama! Na Ziemi przyspieszenie grawitacyjne wynosi średnio $g \approx 9{,}81\text{ m/s}^2$ (w zadaniach szacunkowych często przyjmuje się $g \approx 9{,}8\text{ m/s}^2$ lub $g \approx 10\text{ m/s}^2$ – zawsze sprawdzaj w treści zadania, jaką wartość przyjęto). Na Księżycu grawitacja jest około $6$ razy słabsza: $g_{\text{Ks}} \approx 1{,}62\text{ m/s}^2$.

| Cecha | Masa ($m$) | Siła ciężkości / ciężar ($F_{\text{g}}$) |
|---|---|---|
| Nazwa angielska | *Mass* | *Weight* / *Gravitational force* |
| Rodzaj wielkości | Skalar (sama liczba) | Wektor (skierowany ku środkowi planety) |
| Jednostka SI | kilogram ($\text{kg}$) | niuton ($\text{N}$) |
| Astronauta ($60\text{ kg}$) na Ziemi | $60\text{ kg}$ | $60\text{ kg} \cdot 9{,}81\text{ m/s}^2 = 588{,}6\text{ N}$ |
| Ten sam astronauta na Księżycu | $60\text{ kg}$ (bez zmian!) | $60\text{ kg} \cdot 1{,}62\text{ m/s}^2 = 97{,}2\text{ N}$ |

```callout
kind: ciekawostka
title: 'Głębokie „dlaczego?”: dlaczego młotek i piórko w próżni spadają równo?'
text: |
  Podczas misji Apollo 15 na Księżycu astronauta David Scott upuścił jednocześnie młotek geologiczny i sokole piórko – oba uderzyły o księżycowy pył w tej samej chwili! Dlaczego? Zapisz II zasadę Newtona dla swobodnego spadku bez oporu powietrza:

  $$
  a = \frac{F_{\text{g}}}{m}
  $$

  Po podstawieniu wzoru na siłę ciężkości $F_{\text{g}} = m \cdot g$ otrzymujemy:

  $$
  a = \frac{m \cdot g}{m}
  $$

  Masa $m$ skraca się w liczniku i mianowniku:

  $$
  a = g
  $$

  Grawitacja ciągnie młotek na przykład $1\,000$ razy mocniej niż piórko, ale młotek jest też $1\,000$ razy bardziej bezwładny, więc oba przyspieszają dokładnie tak samo.
```

## Jak stosować II zasadę w ruchu prostoliniowym?

Najczęstszy błąd w zadaniach z dynamiki to wrzucanie do wzoru $F = ma$ pierwszej lepszej siły z treści zadania (np. samej siły silnika!), z pominięciem oporów ruchu albo ciężaru. Zawsze pamiętaj o literce **„w”** w $\vec{F}_{\text{w}}$: we wzorze stoi **SIŁA WYPADKOWA**!

```steps
title: Cztery kroki do rozwiązania każdego zadania z dynamiki
steps:
  - icon: ✏️
    title: 'Krok 1: Narysuj wszystkie siły działające na badane ciało'
    text: 'Zaznacz tylko siły przyłożone **do tego jednego ciała** (np. ciąg silnika w przód, opór powietrza i tarcie w tył, ciężar w dół, naciąg liny w górę).'
  - icon: ➕
    title: 'Krok 2: Wyznacz siłę wypadkową wzdłuż linii ruchu'
    text: 'Wybierz kierunek dodatni (najwygodniej: zgodny z przewidywanym przyspieszeniem). Siły zgodne z nim bierz ze znakiem $+$, a przeciwne ze znakiem $-$: np. $F_{\text{w}} = F_{\text{c}} - F_{\text{op}}$.'
  - icon: ⚙️
    title: 'Krok 3: Zastosuj II zasadę Newtona'
    text: 'Wstaw wypadkową do równania $a = \frac{F_{\text{w}}}{m}$ lub $F_{\text{w}} = m \cdot a$ i wyznacz szukaną wielkość.'
  - icon: 🔍
    title: 'Krok 4: Połącz z kinematyką i sprawdź sens wyniku'
    text: 'Jeśli zadanie pyta o prędkość albo drogę, użyj znanych wzorów ruchu jednostajnie zmiennego ($\Delta v = a \cdot t$, $s = v_0 t + \frac{1}{2}at^2$). Sprawdź jednostki ($1\text{ N} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$) i upewnij się, czy wynik jest realistyczny.'
done: Mam gotowy schemat rozwiązywania zadań
```

### Przykład 1: Samochód z oporem ruchu

```derivation
title: 'Przykład 1 – Samochód z oporem ruchu'
intro: 'Samochód o masie $m = 1\,200\text{ kg}$ rusza z miejsca po prostej drodze. Silnik wytwarza siłę ciągu $F_{\text{c}}$ ($\text{c}$ od *ciąg*, ang. *driving force*) równą $3\,600\text{ N}$, a łączna siła oporów ruchu (tarcia toczenia i oporu powietrza) wynosi $F_{\text{op}} = 600\text{ N}$. Oblicz przyspieszenie samochodu oraz jego prędkość po $t = 5\text{ s}$.'
steps:
  - label: 'Krok 1 – Siła wypadkowa w poziomie'
    text: 'Siła ciężkości i reakcja podłoża w pionie równoważą się. W poziomie działają dwie przeciwne siły:'
    eq: 'F_{\text{w}} = F_{\text{c}} - F_{\text{op}}'
    op: 'Podstawiamy siłę ciągu $F_{\text{c}} = 3\,600\text{ N}$ oraz opory $F_{\text{op}} = 600\text{ N}$'
    why: 'Symbol $F$ pochodzi od ang. *force* (siła, jednostka niuton $\text{N}$). Ponieważ siła oporów działa przeciwnie do ciągu, ich wartości odejmujemy, aby uzyskać siłę wypadkową $F_{\text{w}}$.'
  - eq: 'F_{\text{w}} = 3\,600\text{ N} - 600\text{ N}'
    op: 'Obliczamy różnicę'
    why: 'Do wzoru Newtona nigdy nie wstawiamy samej siły silnika – przyspieszenie wywołuje wyłącznie nadwyżka ponad opory ruchu.'
  - eq: 'F_{\text{w}} = 3\,000\text{ N}'
    op: 'Stosujemy II zasadę dynamiki Newtona'
    why: 'Przyspieszenie $a$ (od ang. *acceleration*) jest równe ilorazowi siły wypadkowej $F_{\text{w}}$ i masy $m$ (od ang. *mass*).'
  - label: 'Krok 2 – Przyspieszenie samochodu'
    eq: 'a = \frac{F_{\text{w}}}{m}'
    op: 'Podstawiamy $F_{\text{w}} = 3\,000\text{ N}$ oraz $m = 1\,200\text{ kg}$'
    why: 'Ponieważ $1\text{ N} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$, po podzieleniu niutonów przez kilogramy otrzymamy bezpośrednio $\text{m/s}^2$.'
  - eq: 'a = \frac{3\,000\text{ N}}{1\,200\text{ kg}}'
    op: 'Wykonujemy dzielenie'
    why: 'Skracamy zera i dzielimy $30$ przez $12$, otrzymując $2{,}5$.'
  - eq: 'a = 2{,}5\text{ m/s}^2'
    op: 'Obliczamy prędkość po czasie $t = 5\text{ s}$'
    why: 'Samochód rusza ze spoczynku ($v_0 = 0$), więc w ruchu jednostajnie przyspieszonym prędkość $v$ (od ang. *velocity*) jest iloczynem przyspieszenia $a$ i czasu $t$ (od ang. *time*).'
  - label: 'Krok 3 – Prędkość po 5 sekundach'
    eq: 'v = a \cdot t'
    op: 'Podstawiamy $a = 2{,}5\text{ m/s}^2$ oraz $t = 5\text{ s}$'
    why: 'Jedna sekunda z mianownika $\text{m/s}^2$ skraca się z sekundą z czasu $t$, więc jednostką wyniku jest $\text{m/s}$.'
  - eq: 'v = 2{,}5\text{ m/s}^2 \cdot 5\text{ s}'
    op: 'Wykonujemy mnożenie'
    why: 'Otrzymujemy prędkość samochodu w układzie SI.'
  - eq: 'v = 12{,}5\text{ m/s}'
    note: 'Po przeliczeniu na kilometry na godzinę ($\times 3{,}6$) jest to $45\text{ km/h}$.'
result: 'Samochód przyspiesza z wartością $a = 2{,}5\text{ m/s}^2$, a po $5\text{ s}$ osiąga prędkość $v = 12{,}5\text{ m/s}$ ($45\text{ km/h}$).'
```

### Przykład 2: Winda ruszająca w górę

```derivation
title: 'Przykład 2 – Winda ruszająca w górę'
intro: 'Kabina windy wraz z pasażerami ma masę $m = 500\text{ kg}$ i rusza pionowo w górę z przyspieszeniem $a = 1{,}2\text{ m/s}^2$. Jaką siłą $F_{\text{n}}$ ($\text{n}$ od *naciąg* liny, ang. *tension*) ciągnie ją w tej chwili lina nośna? Przyjmij $g = 9{,}8\text{ m/s}^2$.'
steps:
  - label: 'Krok 1 – Ciężar kabiny windy'
    text: 'Na kabinę działają w pionie dwie siły: ciężar $\vec{F}_{\text{g}}$ w dół i siła naciągu liny $\vec{F}_{\text{n}}$ w górę.'
    eq: 'F_{\text{g}} = m \cdot g'
    op: 'Podstawiamy $m = 500\text{ kg}$ oraz $g = 9{,}8\text{ m/s}^2$'
    why: 'Symbol $F_{\text{g}}$ oznacza siłę grawitacji (ciężar, w $\text{N}$), a $g$ to przyspieszenie grawitacyjne (od ang. *gravity*).'
  - eq: 'F_{\text{g}} = 500\text{ kg} \cdot 9{,}8\text{ m/s}^2'
    op: 'Wykonujemy mnożenie'
    why: 'Iloczyn $\text{kg} \cdot \text{m/s}^2$ tworzy jednostkę siły – niuton ($\text{N}$).'
  - eq: 'F_{\text{g}} = 4\,900\text{ N}'
    op: 'Zapisujemy II zasadę Newtona dla przyspieszenia w górę'
    why: 'Skoro winda przyspiesza w górę, siła wypadkowa jest skierowana w górę, więc siła naciągu musi być większa od ciężaru ($F_{\text{n}} > F_{\text{g}}$).'
  - label: 'Krok 2 – Wyznaczenie wzoru na siłę naciągu'
    eq: 'F_{\text{n}} - F_{\text{g}} = m \cdot a'
    op: 'Przenosimy $F_{\text{g}}$ na prawą stronę równania'
    why: 'Dodając $F_{\text{g}}$ do obu stron, izolujemy szukaną siłę naciągu liny $F_{\text{n}}$.'
  - eq: 'F_{\text{n}} = F_{\text{g}} + m \cdot a'
    op: 'Podstawiamy dane liczbowe z jednostkami'
    why: 'Wstawiamy obliczony ciężar $F_{\text{g}} = 4\,900\text{ N}$, masę $m = 500\text{ kg}$ oraz przyspieszenie $a = 1{,}2\text{ m/s}^2$.'
  - label: 'Krok 3 – Obliczenie siły naciągu'
    eq: 'F_{\text{n}} = 4\,900\text{ N} + 500\text{ kg} \cdot 1{,}2\text{ m/s}^2'
    op: 'Obliczamy nadwyżkę siły $m \cdot a$'
    why: 'Zgodnie z kolejnością działań najpierw wykonujemy mnożenie: $500 \cdot 1{,}2 = 600\text{ N}$.'
  - eq: 'F_{\text{n}} = 4\,900\text{ N} + 600\text{ N}'
    op: 'Dodajemy oba składniki'
    why: 'Łączymy siłę równoważącą ciężar z nadwyżką potrzebną do nadania przyspieszenia.'
  - eq: 'F_{\text{n}} = 5\,500\text{ N}'
result: 'Lina ciągnie kabinę siłą $F_{\text{n}} = 5\,500\text{ N}$. **Intuicja:** lina musi wykonać dwa zadania naraz – najpierw zrównoważyć cały ciężar windy ($4\,900\text{ N}$), a ponadto dołożyć nadwyżkę $600\text{ N}$, by nadać masie $500\text{ kg}$ przyspieszenie w górę.'
```

## Głębokie „dlaczego?”: skoczek spadochronowy i prędkość graniczna

Zacznij od doświadczenia w dwóch szklanych rurach – najpierw bez powietrza, potem z powietrzem.

```scene
model: fizyka/spadanie
title: Spadanie w próżni i w powietrzu – skąd prędkość graniczna?
caption: 'Zaczepy puszczają oba ciała z wysokości 2 m w tej samej chwili. Ruch jest zwolniony, ale stopery pokazują prawdziwy czas spadania. Żółte kropki („ślady”) zaznaczają położenie ciała co 0,1 s. „Zgnieciona” i „płaska” to ta sama kartka papieru (5 g). Model liczy opór powietrza rosnący z kwadratem prędkości.'
height: 480
controls:
  - id: lewe
    label: Lewa rura
    type: choice
    value: stal
    options:
      - { value: stal, label: stal }
      - { value: jablko, label: jabłko }
      - { value: pingpong, label: pingpong }
      - { value: papier, label: zgnieciona }
      - { value: kartka, label: płaska }
      - { value: piorko, label: piórko }
  - id: prawe
    label: Prawa rura
    type: choice
    value: piorko
    options:
      - { value: stal, label: stal }
      - { value: jablko, label: jabłko }
      - { value: pingpong, label: pingpong }
      - { value: papier, label: zgnieciona }
      - { value: kartka, label: płaska }
      - { value: piorko, label: piórko }
  - { id: powietrze, label: Powietrze w rurach, type: toggle, value: false }
  - { id: slady, label: 'Ślady co 0,1 s', type: toggle, value: false }
steps:
  - title: Próżnia – młotek i piórko w wersji szkolnej
    text: 'Z rur wypompowano powietrze. Stalowa kulka (33 g) i piórko (0,2 g) lądują **razem**, po 0,64 s – jak młotek i piórko na Księżycu. Ziemia ciągnie kulkę ponad sto razy mocniej, ale kulka ma też ponad sto razy większą masę do rozpędzenia: $a = \frac{m \cdot g}{m} = g$.'
    state: { lewe: stal, prawe: piorko, powietrze: false, slady: false, tempo: 0.25 }
  - title: Ślady w próżni – stałe przyspieszenie
    text: 'Włączamy ślady. Odstępy między kropkami **rosną**: w kolejnych dziesiątych częściach sekundy ciało przebywa ok. 5, 15, 25 i 34 cm. Działa stała siła wypadkowa (sam ciężar), więc prędkość rośnie cały czas w tym samym tempie – o ok. 1 m/s co 0,1 s.'
    state: { lewe: stal, prawe: piorko, powietrze: false, slady: true, tempo: 0.25 }
  - title: Wpuszczamy powietrze
    text: 'Po lewej stalowa kulka, po prawej płaska kartka. Kulka spada prawie tak jak w próżni (0,64 s), kartka potrzebuje ok. 1,6 s. Na kartkę działa teraz druga siła – **opór powietrza** skierowany w górę, przeciwnie do ruchu.'
    state: { lewe: stal, prawe: kartka, powietrze: true, slady: false, tempo: 0.25 }
  - title: Ślady kartki – prędkość przestaje rosnąć
    text: 'Popatrz na kropki kartki: pierwsze odstępy rosną (5, 10, 13 cm), a potem są już **jednakowe** – po ok. 13 cm co 0,1 s. Kartka spada ze stałą prędkością ok. 1,3 m/s. Dlaczego? Im szybciej leci, tym mocniej hamuje ją powietrze. Gdy opór dorówna ciężarowi (ok. 0,05 N), siła wypadkowa spada do zera i przyspieszenie znika. To jest **prędkość graniczna**.'
    state: { lewe: stal, prawe: kartka, powietrze: true, slady: true, tempo: 0.25 }
  - title: Ta sama masa, inny kształt
    text: 'Po lewej ta sama kartka zgnieciona w kulkę, po prawej płaska. Ciężar jest identyczny, ale zgnieciona spada w 0,68 s, a płaska w 1,6 s. Mała kulka rozpycha mniej powietrza, więc opór dorównałby jej ciężarowi dopiero przy dużo większej prędkości – na 2 metrach nie zdąży jej osiągnąć.'
    state: { lewe: papier, prawe: kartka, powietrze: true, slady: true, tempo: 0.25 }
  - title: Piórko – prędkość graniczna prawie od razu
    text: 'Piórko jest tak lekkie, że opór równoważy jego ciężar już przy 0,5 m/s. Kropki są równo rozstawione co 5 cm niemal od samej góry, a cały spadek trwa ok. 4 s. Skoczek ze spadochronem robi to samo co kartka po rozprostowaniu: zwiększa powierzchnię, więc opór równoważy jego ciężar przy znacznie mniejszej prędkości.'
    state: { lewe: kartka, prawe: piorko, powietrze: true, slady: true, tempo: 0.5 }
  - title: Twoja kolej
    text: 'Wybierz dwa ciała, zdecyduj, czy w rurach ma być powietrze, i przewidź przed puszczeniem: które wyląduje pierwsze i jak będą rozstawione kropki? Sprawdź piłeczkę pingpongową i jabłko.'
    state: { lewe: pingpong, prawe: jablko, powietrze: true, slady: true, tempo: 0.25 }
parts:
  - id: cialo-lewe
    name: Ciało w lewej rurze
    text: 'Wybierasz je pierwszym wyborem pod modelem. Masa jest podana nad rurą.'
  - id: cialo-prawe
    name: Ciało w prawej rurze
    text: 'Wybierasz je drugim wyborem pod modelem. Porównuj ciała parami: ta sama masa i różny kształt albo ten sam kształt i różna masa.'
  - id: rury
    name: Szklane rury
    text: 'Wysokie rury, w których można zostawić powietrze albo je wypompować. Dzięki nim oba ciała spadają w tych samych warunkach.'
  - id: powietrze
    name: Powietrze
    text: 'Kropki to umowny obraz cząsteczek powietrza. Spadające ciało musi je rozpychać – im szybciej leci i im większą ma powierzchnię, tym większy opór.'
  - id: pompa
    name: Pompa próżniowa
    text: 'Wypompowuje powietrze z rur. W próżni na spadające ciało działa tylko siła ciężkości.'
  - id: miarka
    name: Miarka
    text: 'Wysokość w metrach. Żółta kreska to wysokość, z której puszczamy ciała (2 m).'
  - id: zaczep
    name: Zaczepy
    text: 'Elektromagnesy puszczają oba ciała w tej samej chwili – ręką trudno to zrobić równo.'
```

Skoczek wyskakuje z samolotu na wysokości $4\,000\text{ m}$. Grawitacja ciągnie go w dół przez cały lot – nie słabnie ani na chwilę. Dlaczego więc po kilkunastu sekundach skoczek **przestaje przyspieszać** i spada dalej ze stałą prędkością około $200\text{ km/h}$ (tzw. **prędkością graniczną**, ang. *terminal velocity*)?

Tajemnica tkwi w **oporze powietrza**, który gwałtownie rośnie wraz z prędkością! Im szybciej spadasz, tym więcej cząsteczek powietrza uderza w Ciebie w każdej sekundzie i z tym większą siłą. Prześledź cztery etapy skoku na schemacie:

```text
ETAP 1: Wyskakuje       ETAP 2: Rozpedza sie    ETAP 3: Predkosc        ETAP 4: Otwiera
(v = 0, F_op = 0)       (v rosnie -> F_op       graniczna               spadochron!
                         rosnie!)               (F_op = F_g)            (F_op >> F_g!)

                        ^ F_op (male)           ^ F_op (duze)           ^
                        |                       |                       | F_op (OGROMNE!)
    [SKOCZEK]           [SKOCZEK]               [SKOCZEK]               |
        |                   |                       |                   [SKOCZEK]
        | F_g               | F_g                   | F_g                   | F_g
        v                   v                       v                       v

Fw = F_g w dol          Fw maleje (w dol)       Fw = 0 -> a = 0!        Fw w GORE!
a = 9,8 m/s^2           a maleje, ale v         v = const (~200 km/h)   Skoczek nadal leci
                        nadal rosnie!           Grawitacja NIE znikla!  w dol, ale ostro HAMUJE!
```

Zwróć szczególną uwagę na **Etap 4**, tuż po otwarciu czaszy spadochronu! Na nagraniach z kamery drugiego skoczka wygląda to czasem tak, jakby skoczek otwierający spadochron „wystrzelił w górę”. To tylko złudzenie optyczne! On **nadal leci w dół**, tyle że jego prędkość gwałtownie maleje (bo $\vec{F}_{\text{w}}$ i $\vec{a}$ wskazują w górę, przeciwnie do prędkości!), aż opór znów zrównoważy ciężar przy nowej, bezpiecznej prędkości granicznej około $5\text{ m/s}$ ($18\text{ km/h}$).

## Twoja kolej: policz jak inżynier

```reveal
title: 'Zadanie 1: Hamowanie rowerzystki'
prompt: 'Rowerzystka wraz z rowerem ma łączną masę $m = 70\text{ kg}$ i jedzie po prostej ścieżce z prędkością $v_0 = 10\text{ m/s}$ ($36\text{ km/h}$). Przed przejściem hamuje jednostajnie do całkowitego zatrzymania w czasie $t = 4\text{ s}$. Oblicz wartość opóźnienia oraz wartość wypadkowej siły hamującej.'
hint: 'Najpierw oblicz wartość przyspieszenia (opóźnienia) ze wzoru $a = \frac{\Delta v}{t}$, a potem zastosuj II zasadę Newtona $F_{\text{w}} = m \cdot a$.'
steps:
  - label: 'Krok 1 – Wartość opóźnienia'
    eq: 'a = \frac{\Delta v}{t}'
    op: 'Podstawiamy wartość zmiany prędkości $\Delta v = 10\text{ m/s}$ oraz czas $t = 4\text{ s}$'
    why: 'Prędkość $v$ (od ang. *velocity*) maleje z $10\text{ m/s}$ do $0\text{ m/s}$ w czasie $t = 4\text{ s}$ ($t$ od *time*), więc wartość zmiany prędkości wynosi $10\text{ m/s}$.'
  - eq: 'a = \frac{10\text{ m/s}}{4\text{ s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Podzielenie $\text{m/s}$ przez $\text{s}$ daje jednostkę przyspieszenia $\text{m/s}^2$.'
  - eq: 'a = 2{,}5\text{ m/s}^2'
    op: 'Obliczamy wartość wypadkowej siły hamującej z II zasady Newtona'
    why: 'Siła wypadkowa $F_{\text{w}}$ ($F$ od ang. *force*) jest iloczynem łącznej masy $m$ (rowerzystka i rower) oraz wartości opóźnienia $a$.'
  - label: 'Krok 2 – Wartość wypadkowej siły hamującej'
    eq: 'F_{\text{w}} = m \cdot a'
    op: 'Podstawiamy $m = 70\text{ kg}$ oraz $a = 2{,}5\text{ m/s}^2$'
    why: 'Z definicji niutona $1\text{ kg} \cdot 1\text{ m/s}^2 = 1\text{ N}$.'
  - eq: 'F_{\text{w}} = 70\text{ kg} \cdot 2{,}5\text{ m/s}^2'
    op: 'Wykonujemy mnożenie'
    why: 'Obliczamy wartość siły hamującej w niutonach.'
  - eq: 'F_{\text{w}} = 175\text{ N}'
result: 'Wartość opóźnienia wynosi $a = 2{,}5\text{ m/s}^2$, a wartość wypadkowej siły hamującej to $F_{\text{w}} = 175\text{ N}$ (wektor tej siły jest skierowany przeciwnie do kierunku jazdy).'
```

```reveal
title: 'Zadanie 2: Skrzynia na podłodze z tarciem'
prompt: 'Ciągniesz poziomo po podłodze skrzynię o masie $m = 20\text{ kg}$ stałą siłą $F = 90\text{ N}$. Siła tarcia ($\text{t}$ od *tarcie*, ang. *friction*) skrzyni o podłogę wynosi $F_{\text{t}} = 50\text{ N}$. Oblicz przyspieszenie skrzyni oraz drogę, jaką przebędzie ona ze spoczynku w ciągu $t = 3\text{ s}$.'
hint: 'Pamiętaj o wyznaczeniu siły wypadkowej $F_{\text{w}} = F - F_{\text{t}}$, zanim podzielisz przez masę! Drogę ze spoczynku obliczysz ze wzoru $s = \frac{1}{2}at^2$.'
steps:
  - label: 'Krok 1 – Siła wypadkowa w poziomie'
    eq: 'F_{\text{w}} = F - F_{\text{t}}'
    op: 'Podstawiamy siłę ciągnącą $F = 90\text{ N}$ i siłę tarcia $F_{\text{t}} = 50\text{ N}$'
    why: 'Tarcie zawsze przeciwdziała ruchowi, więc odejmujemy je od siły ciągnącej. Pominięcie tarcia to najczęstsza pułapka w zadaniach z dynamiki!'
  - eq: 'F_{\text{w}} = 90\text{ N} - 50\text{ N}'
    op: 'Wykonujemy odejmowanie'
    why: 'Wyznaczamy siłę wypadkową $F_{\text{w}}$, która rzeczywiście przyspiesza skrzynię.'
  - eq: 'F_{\text{w}} = 40\text{ N}'
    op: 'Stosujemy II zasadę dynamiki Newtona'
    why: 'Przyspieszenie $a$ (ang. *acceleration*) wyznaczamy jako iloraz siły wypadkowej $F_{\text{w}}$ i masy $m$ (ang. *mass*).'
  - label: 'Krok 2 – Przyspieszenie skrzyni'
    eq: 'a = \frac{F_{\text{w}}}{m}'
    op: 'Podstawiamy $F_{\text{w}} = 40\text{ N}$ oraz $m = 20\text{ kg}$'
    why: 'Iloraz niutonów przez kilogramy daje jednostkę $\text{m/s}^2$.'
  - eq: 'a = \frac{40\text{ N}}{20\text{ kg}}'
    op: 'Wykonujemy dzielenie'
    why: 'Wyznaczamy stałe przyspieszenie skrzyni.'
  - eq: 'a = 2\text{ m/s}^2'
    op: 'Obliczamy drogę przebytą ze spoczynku w czasie $t = 3\text{ s}$'
    why: 'Skoro skrzynia rusza ze spoczynku ($v_0 = 0$) ze stałym przyspieszeniem $a$, droga $s$ wynosi $s = \frac{1}{2}at^2$.'
  - label: 'Krok 3 – Droga pokonana w 3 sekundy'
    eq: 's = \frac{1}{2} \cdot a \cdot t^2'
    op: 'Podstawiamy $a = 2\text{ m/s}^2$ oraz $t = 3\text{ s}$'
    why: 'Pamiętamy o podniesieniu czasu $t$ wraz z jednostką $\text{s}$ do kwadratu: $(3\text{ s})^2 = 9\text{ s}^2$.'
  - eq: 's = \frac{1}{2} \cdot 2\text{ m/s}^2 \cdot (3\text{ s})^2'
    op: 'Upraszczamy czynnik $\frac{1}{2} \cdot 2 = 1$ i podnosimy $3\text{ s}$ do kwadratu'
    why: 'Jednostki $\text{s}^2$ w liczniku i mianowniku skracają się, więc wynik otrzymujemy w metrach.'
  - eq: 's = 9\text{ m}'
result: 'Skrzynia uzyskuje przyspieszenie $a = 2\text{ m/s}^2$ i w ciągu $3\text{ s}$ przebywa drogę $s = 9\text{ m}$.'
```

```order
title: 'Historia jednego skoku ze spadochronem'
task: 'Ułóż etapy skoku ze spadochronem w poprawnej kolejności chronologicznej – od chwili wyskoku z samolotu do lądowania.'
items:
  - 'W chwili wyskoku opór powietrza wynosi zero, więc siła wypadkowa jest równa ciężarowi ($a \approx 9{,}8\text{ m/s}^2$).'
  - 'Prędkość rośnie, więc rośnie też opór powietrza – siła wypadkowa i przyspieszenie maleją, ale skoczek nadal przyspiesza.'
  - 'Opór powietrza zrównuje się z ciężarem ($\vec{F}_{\text{w}} = \vec{0}$) – skoczek osiąga stałą prędkość graniczną około $200\text{ km/h}$.'
  - 'Otwiera się czasza spadochronu – opór powietrza staje się nagle znacznie większy od ciężaru, więc wypadkowa działa w górę i skoczek gwałtownie hamuje.'
  - 'Opór powietrza ponownie zrównuje się z ciężarem – skoczek opada jednostajnie z bezpieczną, małą prędkością aż do ziemi.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Na klocek o masie $m$ działa siła wypadkowa $F_{\text{w}}$, nadając mu przyspieszenie $a$. Co stanie się z przyspieszeniem, jeśli jednocześnie podwoimy siłę wypadkową ($2F_{\text{w}}$) i podwoimy masę klocka ($2m$)?'
    options:
      - text: 'Przyspieszenie pozostanie dokładnie takie samo ($a$).'
        correct: true
      - text: 'Przyspieszenie wzrośnie dwukrotnie ($2a$).'
        feedback: 'Większa siła zwiększa przyspieszenie $2\times$, ale jednocześnie większa masa (bezwładność) zmniejsza je $2\times$.'
      - text: 'Przyspieszenie wzrośnie czterokrotnie ($4a$).'
        feedback: 'Masa stoi w mianowniku wzoru $a = F_{\text{w}}/m$, nie w liczniku!'
      - text: 'Przyspieszenie zmaleje dwukrotnie ($a/2$).'
        feedback: 'W ułamku $\frac{2F_{\text{w}}}{2m}$ dwójki w liczniku i mianowniku skracają się, więc przyspieszenie pozostaje równe $a$.'
    explanation: 'Z II zasady Newtona $a = \frac{F_{\text{w}}}{m}$. Jeśli licznik i mianownik pomnożymy przez $2$, dwójki się skrócą i przyspieszenie nie zmieni się.'
  - question: 'Który zapis poprawnie wyraża jednostkę $1\text{ N}$ (niuton) za pomocą podstawowych jednostek układu SI?'
    options:
      - text: '$1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$'
        correct: true
      - text: '$1\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$'
        feedback: 'To jest jednostka pędu, a nie siły – w przyspieszeniu w mianowniku jest sekunda do kwadratu ($\text{s}^2$).'
      - text: '$1\,\frac{\text{kg}\cdot\text{s}^2}{\text{m}}$'
        feedback: 'Sprawdź wzór $F = m \cdot a$: mnożysz kilogram przez $\text{m/s}^2$.'
    explanation: |
      Jednostkę siły wyprowadzamy z II zasady Newtona ($F = m \cdot a$), podstawiając jednostki masy ($\text{kg}$) oraz przyspieszenia ($\text{m/s}^2$):

      $$
      [F] = 1\text{ kg} \cdot 1\,\frac{\text{m}}{\text{s}^2}
      $$

      $$
      1\text{ N} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}
      $$
  - question: 'W pierwszej sekundzie tuż po pełnym otwarciu czaszy spadochronu skoczek gwałtownie zwalnia swój spadek. W którą stronę skierowane są wtedy: prędkość skoczka oraz siła wypadkowa działająca na niego?'
    options:
      - text: 'Prędkość skierowana jest nadal w dół, a siła wypadkowa w górę.'
        correct: true
      - text: 'Zarówno prędkość, jak i siła wypadkowa skierowane są w górę.'
        feedback: 'Skoczek nie leci w górę jak rakieta – wciąż spada w dół, tyle że coraz wolniej.'
      - text: 'Prędkość skierowana jest w dół, a siła wypadkowa wynosi zero.'
        feedback: 'Gdyby wypadkowa wynosiła zero, prędkość przestałaby maleć i skoczek spadałby nadal z zawrotną prędkością $200\text{ km/h}$!'
    explanation: 'Aby ciało lecące w dół mogło wyhamować, przyspieszenie – a więc i siła wypadkowa – musi mieć zwrot przeciwny do prędkości, czyli pionowo w górę (bo opór spadochronu chwilowo przewyższa ciężar).'
  - question: 'Samochód o masie $m = 1\,000\text{ kg}$ przyspiesza na prostej drodze z przyspieszeniem $a = 2\text{ m/s}^2$, pokonując opory ruchu o łącznej wartości $F_{\text{op}} = 400\text{ N}$. Jaką siłę ciągu $F_{\text{c}}$ wytwarza jego napęd?'
    options:
      - text: '$2\,400\text{ N}$'
        correct: true
      - text: '$2\,000\text{ N}$'
        feedback: '$2\,000\text{ N}$ to sama siła wypadkowa ($m \cdot a$). Napęd musi dodatkowo pokonać $400\text{ N}$ oporów ruchu!'
      - text: '$1\,600\text{ N}$'
        feedback: 'Gdyby ciąg wynosił $1\,600\text{ N}$, to po odjęciu $400\text{ N}$ oporów zostałoby tylko $1\,200\text{ N}$ wypadkowej, co dałoby przyspieszenie $1{,}2\text{ m/s}^2$.'
    explanation: |
      Najpierw wyznaczamy potrzebną siłę wypadkową z II zasady Newtona ($F_{\text{w}} = m \cdot a$):

      $$
      F_{\text{w}} = 1\,000\text{ kg} \cdot 2\text{ m/s}^2
      $$

      $$
      F_{\text{w}} = 2\,000\text{ N}
      $$

      Ponieważ $F_{\text{w}} = F_{\text{c}} - F_{\text{op}}$, siła ciągu musi zrównoważyć także opory ruchu ($F_{\text{c}} = F_{\text{w}} + F_{\text{op}}$):

      $$
      F_{\text{c}} = 2\,000\text{ N} + 400\text{ N}
      $$

      $$
      F_{\text{c}} = 2\,400\text{ N}
      $$
```

## Podsumowanie

- **II zasada dynamiki Newtona** mówi o przyczynie i skutku: przyspieszenie ciała zależy wprost proporcjonalnie od **siły wypadkowej** i odwrotnie proporcjonalnie od **masy** ($\vec{a} = \frac{\vec{F}_{\text{w}}}{m}$, czyli $\vec{F}_{\text{w}} = m \cdot \vec{a}$).
- **Jeden niuton** ($1\text{ N} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$) to siła nadająca masie $1\text{ kg}$ przyspieszenie $1\text{ m/s}^2$.
- **Masa** ($m$, w $\text{kg}$) jest stałą miarą bezwładności niezależną od miejsca we Wszechświecie, natomiast **ciężar** ($F_{\text{g}} = m \cdot g$, w $\text{N}$) jest siłą grawitacji zależną od planety.
- W zadaniach dynamicznych zawsze wstawiaj do wzoru **siłę wypadkową** (uwzględniającą opory, tarcie lub ciężar), a nie pojedynczą siłę ciągu.
- **Prędkość graniczna** spadochroniarza powstaje wtedy, gdy rosnący wraz z prędkością opór powietrza dokładnie zrównoważy ciężar ($\vec{F}_{\text{w}} = \vec{0}$, mimo że grawitacja nadal działa!).
