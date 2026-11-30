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
text: 'Podczas misji Apollo 15 na Księżycu astronauta David Scott upuścił jednocześnie młotek geologiczny i sokole piórko – oba uderzyły o księżycowy pył w tej samej chwili! Dlaczego? Zapisz II zasadę Newtona dla swobodnego spadku bez powietrza: $a = \frac{F_{\text{g}}}{m} = \frac{m \cdot g}{m} = g$. Masa $m$ skraca się w liczniku i mianowniku! Grawitacja ciągnie młotek na przykład $1\,000$ razy mocniej niż piórko, ale młotek jest też $1\,000$ razy bardziej bezwładny, więc oba przyspieszają dokładnie tak samo.'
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

Samochód o masie $m = 1\,200\text{ kg}$ rusza z miejsca po prostej drodze. Silnik wytwarza siłę ciągu $F_{\text{c}}$ ($\text{c}$ od *ciąg*, ang. *driving force*) równą $3\,600\text{ N}$, a łączna siła oporów ruchu (tarcia toczenia i oporu powietrza) wynosi $F_{\text{op}} = 600\text{ N}$. Oblicz przyspieszenie samochodu oraz jego prędkość po $t = 5\text{ s}$.

**Rozwiązanie:**
1. Siła ciężkości i reakcja podłoża w pionie równoważą się. W poziomie działają dwie przeciwne siły, więc siła wypadkowa wynosi:
   $$
   F_{\text{w}} = F_{\text{c}} - F_{\text{op}} = 3\,600\text{ N} - 600\text{ N} = 3\,000\text{ N}
   $$
2. Z II zasady dynamiki Newtona obliczamy przyspieszenie:
   $$
   a = \frac{F_{\text{w}}}{m} = \frac{3\,000\text{ N}}{1\,200\text{ kg}} = 2{,}5\text{ m/s}^2
   $$
3. Samochód rusza z miejsca ($v_0 = 0$), więc po czasie $t = 5\text{ s}$ osiąga prędkość:
   $$
   v = a \cdot t = 2{,}5\text{ m/s}^2 \cdot 5\text{ s} = 12{,}5\text{ m/s} = 45\text{ km/h}
   $$

### Przykład 2: Winda ruszająca w górę

Kabina windy wraz z pasażerami ma masę $m = 500\text{ kg}$ i rusza pionowo w górę z przyspieszeniem $a = 1{,}2\text{ m/s}^2$. Jaką siłą $F_{\text{n}}$ ($\text{n}$ od *naciąg* liny, ang. *tension*) ciągnie ją w tej chwili lina nośna? Przyjmij $g = 9{,}8\text{ m/s}^2$.

**Rozwiązanie:**
1. Na kabinę działają w pionie dwie siły: ciężar w dół ($F_{\text{g}}$) i siła naciągu liny w górę ($F_{\text{n}}$). Obliczamy ciężar:
   $$
   F_{\text{g}} = m \cdot g = 500\text{ kg} \cdot 9{,}8\text{ m/s}^2 = 4\,900\text{ N}
   $$
2. Skoro winda przyspiesza **w górę**, siła wypadkowa musi być skierowana w górę ($F_{\text{n}} > F_{\text{g}}$):
   $$
   F_{\text{w}} = F_{\text{n}} - F_{\text{g}} = m \cdot a
   $$
3. Wyznaczamy siłę naciągu liny:
   $$
   F_{\text{n}} = F_{\text{g}} + m \cdot a = 4\,900\text{ N} + 500\text{ kg} \cdot 1{,}2\text{ m/s}^2 = 4\,900\text{ N} + 600\text{ N} = 5\,500\text{ N}
   $$

**Intuicja:** Lina musi wykonać dwa zadania naraz – najpierw zrównoważyć cały ciężar windy ($4\,900\text{ N}$), a ponadto dołożyć nadwyżkę $600\text{ N}$, by nadać masie $500\text{ kg}$ przyspieszenie w górę!

## Głębokie „dlaczego?”: skoczek spadochronowy i prędkość graniczna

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
answer: 'Prędkość spada z $10\text{ m/s}$ do $0\text{ m/s}$ w czasie $4\text{ s}$, więc wartość opóźnienia wynosi $a = \frac{10\text{ m/s}}{4\text{ s}} = 2{,}5\text{ m/s}^2$. Z II zasady Newtona wypadkowa siła hamująca ma wartość $F_{\text{w}} = m \cdot a = 70\text{ kg} \cdot 2{,}5\text{ m/s}^2 = 175\text{ N}$ i jest skierowana przeciwnie do kierunku jazdy.'
```

```reveal
title: 'Zadanie 2: Skrzynia na podłodze z tarciem'
prompt: 'Ciągniesz poziomo po podłodze skrzynię o masie $m = 20\text{ kg}$ stałą siłą $F = 90\text{ N}$. Siła tarcia ($\text{t}$ od *tarcie*, ang. *friction*) skrzyni o podłogę wynosi $F_{\text{t}} = 50\text{ N}$. Oblicz przyspieszenie skrzyni oraz drogę, jaką przebędzie ona ze spoczynku w ciągu $t = 3\text{ s}$.'
hint: 'Pamiętaj o wyznaczeniu siły wypadkowej $F_{\text{w}} = F - F_{\text{t}}$, zanim podzielisz przez masę! Drogę ze spoczynku obliczysz ze wzoru $s = \frac{1}{2}at^2$.'
answer: 'Siła wypadkowa działająca na skrzynię wynosi $F_{\text{w}} = 90\text{ N} - 50\text{ N} = 40\text{ N}$. Przyspieszenie z II zasady Newtona to $a = \frac{40\text{ N}}{20\text{ kg}} = 2\text{ m/s}^2$. W ciągu $3\text{ s}$ ze spoczynku skrzynia pokona drogę $s = \frac{1}{2} \cdot 2\text{ m/s}^2 \cdot (3\text{ s})^2 = 9\text{ m}$.'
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
        feedback: 'Podstaw nowe wielkości do ułamka: $a_{\text{nowe}} = \frac{2F_{\text{w}}}{2m} = \frac{F_{\text{w}}}{m} = a$.'
    explanation: 'Z II zasady Newtona $a = \frac{F_{\text{w}}}{m}$. Jeśli licznik i mianownik pomnożymy przez $2$, dwójki się skrócą i przyspieszenie nie zmieni się.'
  - question: 'Który zapis poprawnie wyraża jednostkę $1\text{ N}$ (niuton) za pomocą podstawowych jednostek układu SI?'
    options:
      - text: '$1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$'
        correct: true
      - text: '$1\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$'
        feedback: 'To jest jednostka pędu, a nie siły – w przyspieszeniu w mianowniku jest sekunda do kwadratu ($\text{s}^2$).'
      - text: '$1\,\frac{\text{kg}\cdot\text{s}^2}{\text{m}}$'
        feedback: 'Sprawdź wzór $F = m \cdot a$: mnożysz kilogram przez $\text{m/s}^2$.'
    explanation: 'Ze wzoru $F = m \cdot a$ mamy: $[F] = 1\text{ kg} \cdot 1\,\frac{\text{m}}{\text{s}^2} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$.'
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
    explanation: 'Potrzebna siła wypadkowa to $F_{\text{w}} = m \cdot a = 1\,000\text{ kg} \cdot 2\text{ m/s}^2 = 2\,000\text{ N}$. Ponieważ $F_{\text{w}} = F_{\text{c}} - F_{\text{op}}$, otrzymujemy $F_{\text{c}} = 2\,000\text{ N} + 400\text{ N} = 2\,400\text{ N}$.'
```

## Podsumowanie

- **II zasada dynamiki Newtona** mówi o przyczynie i skutku: przyspieszenie ciała zależy wprost proporcjonalnie od **siły wypadkowej** i odwrotnie proporcjonalnie od **masy** ($\vec{a} = \frac{\vec{F}_{\text{w}}}{m}$, czyli $\vec{F}_{\text{w}} = m \cdot \vec{a}$).
- **Jeden niuton** ($1\text{ N} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$) to siła nadająca masie $1\text{ kg}$ przyspieszenie $1\text{ m/s}^2$.
- **Masa** ($m$, w $\text{kg}$) jest stałą miarą bezwładności niezależną od miejsca we Wszechświecie, natomiast **ciężar** ($F_{\text{g}} = m \cdot g$, w $\text{N}$) jest siłą grawitacji zależną od planety.
- W zadaniach dynamicznych zawsze wstawiaj do wzoru **siłę wypadkową** (uwzględniającą opory, tarcie lub ciężar), a nie pojedynczą siłę ciągu.
- **Prędkość graniczna** spadochroniarza powstaje wtedy, gdy rosnący wraz z prędkością opór powietrza dokładnie zrównoważy ciężar ($\vec{F}_{\text{w}} = \vec{0}$, mimo że grawitacja nadal działa!).
