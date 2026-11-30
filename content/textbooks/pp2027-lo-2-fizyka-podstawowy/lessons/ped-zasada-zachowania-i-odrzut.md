---
title: "Pęd, zderzenia i zjawisko odrzutu: od kałamarnicy do rakiety"
requirements: ["VIII.6", "VIII.7"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz pojęcie pędu jako wielkości wektorowej i odróżnisz pęd od energii kinetycznej,
  - wyprowadzisz związek między siłą, czasem jej działania (popędem) a zmianą pędu oraz wytłumaczysz działanie poduszek powietrznych i stref zgniotu,
  - zastosujesz zasadę zachowania pędu do obliczeń w zderzeniach prostoliniowych,
  - wyjaśnisz mechanizm zjawiska odrzutu w próżni kosmicznej oraz wskażesz jego przykłady w przyrodzie i technice.
keywords: [pęd, popęd siły, zasada zachowania pędu, układ izolowany, zderzenie niesprężyste, zjawisko odrzutu, napęd odrzutowy]
---

## Jak rakieta przyspiesza w kosmosie, skoro nie ma się od czego odepchnąć?

W 1920 roku prestiżowa gazeta *The New York Times* wyśmiała w artykule redakcyjnym Roberta Goddarda – pioniera budowy rakiet kosmicznych. Dziennikarze napisali z pełnym przekonaniem, że rakieta nigdy nie doleci na Księżyc, bo w próżni kosmicznej „nie ma powietrza, od którego silnik mógłby się odepchnąć”. Prawie pięćdziesiąt lat później, dzień po starcie misji Apollo 11 w 1969 roku, redakcja musiała opublikować słynne przeprosiny.

Jak to właściwie możliwe, że rakieta nabiera ogromnej prędkości w absolutnej pustce kosmosu? I dlaczego ugięcie kolan przy zeskoku z murku chroni stawy przed kontuzją? Oba te zagadnienia – kosmiczne i całkiem przyziemne – spina jedna potężna wielkość fizyczna: **pęd**.

Poznaj najpierw słowniczek polsko-angielski i pochodzenie symboli tej lekcji.

| Pojęcie po polsku | Po angielsku | Symbol i źródło | Jednostka SI |
|---|---|---|---|
| Pęd | *Momentum* | $\vec{p}$ (z łac. *petere* – dążyć, lub *impetus* – pęd) | $\frac{\text{kg}\cdot\text{m}}{\text{s}} = \text{N}\cdot\text{s}$ |
| Popęd (impuls) siły | *Impulse* | $\vec{J} = \vec{F}\cdot\Delta t = \Delta\vec{p}$ (umowny symbol, bo $I$ oznacza prąd) | $\text{N}\cdot\text{s}$ |
| Układ izolowany | *Isolated system* | $\vec{F}_{\text{zewn}} = \vec{0}$ ($\text{zewn}$ od *zewnętrzne*) | – |
| Zderzenie niesprężyste / sprężyste | *Inelastic / Elastic collision* | – | – |
| Zjawisko odrzutu | *Recoil* / *Jet propulsion* | – | – |

## Pęd: ile „rozpędu” ma ciało i dokąd go niesie?

Zastanów się na chłopski rozum: co jest trudniej zatrzymać – lekką piłkę tenisową ($0{,}06\text{ kg}$) lecącą z prędkością $30\text{ m/s}$, czy załadowaną ciężarówkę ($20\,000\text{ kg}$) toczącą się powoli z prędkością zaledwie $2\text{ m/s}$? Każdy instynktownie wie, że o „sile rozpędu” decydują jednocześnie **dwie rzeczy**: jak ciężkie (masywne) jest ciało oraz jak szybko i w którą stronę się porusza.

Fizycy łączą masę $m$ i wektor prędkości $\vec{v}$ w prosty iloczyn nazywany **pędem** (*momentum*):

$$
\vec{p} = m \cdot \vec{v}
$$

```callout
kind: definicja
title: Pęd ciała
text: '**Pęd** ($\vec{p}$, ang. *momentum*) to wielkość **wektorowa** równa iloczynowi masy ciała i jego prędkości: $\vec{p} = m \cdot \vec{v}$. Kierunek i zwrot pędu są zawsze identyczne z kierunkiem i zwrotem prędkości $\vec{v}$. Jednostką pędu w układzie SI jest $1\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$, co jest równoważne $1\text{ N}\cdot\text{s}$.'
```

### Głębokie „dlaczego?”: czym pęd różni się od energii kinetycznej?

Uczniowie często pytają: „Skoro mamy już energię kinetyczną $E_{\text{k}} = \frac{1}{2}mv^2$, która też zależy od masy i prędkości, po co fizyce jeszcze pęd?”. Odpowiedź kryje dwie fundamentalne różnice!

| Cecha | Pęd ($\vec{p} = m\vec{v}$) | Energia kinetyczna ($E_{\text{k}} = \frac{1}{2}mv^2$) |
|---|---|---|
| Skalar czy wektor? | **Wektor** – kierunek i zwrot mają kluczowe znaczenie! | **Skalar** – zwykła liczba nieujemna (nie zależy od kierunku) |
| Dwa identyczne auta jadące naprzeciw siebie | Łączny pęd wynosi **zero** ($\vec{p}_1 + \vec{p}_2 = \vec{0}$), bo zwroty są przeciwne! | Łączna energia kinetyczna jest **duża i dodatnia** (dlatego zderzenie czołowe jest tak niszczące!) |
| Zderzenie niesprężyste (sklejenie kulek z plasteliny) | **Zawsze ściśle zachowany** w układzie izolowanym! | **Nie jest zachowana** jako energia mechaniczna – spora część ucieka w ciepło, odkształcenie i huk! |

To właśnie dlatego w analizie zderzeń pęd jest prawdziwym asem w rękawie fizyka: nawet kiedy podczas wypadku gnie się blacha, rozgrzewają hamulce i słychać potężny trzask (energia mechaniczna zamienia się w inne formy), **całkowity pęd zderzających się ciał nie może zniknąć**!

## Popęd siły: jak wydłużenie czasu ratuje kości i życie?

Połącz pęd z drugą zasadą dynamiki Newtona! Przypomnij sobie, że przyspieszenie to zmiana prędkości w czasie ($\vec{a} = \frac{\Delta\vec{v}}{\Delta t}$). Wstaw ten wzór do $\vec{F}_{\text{w}} = m \cdot \vec{a}$:

$$
\vec{F}_{\text{w}} = m \cdot \frac{\Delta\vec{v}}{\Delta t} = \frac{\Delta(m\vec{v})}{\Delta t} = \frac{\Delta\vec{p}}{\Delta t}
$$

(Ciekawostka: sam Isaac Newton w swoim słynnym dziele *Principia* zapisał II zasadę dynamiki właśnie w tej postaci: siła jest równa szybkości zmiany pędu w czasie – i to ujęcie działa nawet wtedy, gdy masa ciała się zmienia, jak w rakiecie spalającej paliwo!). Pomnóż obie strony przez czas działania siły $\Delta t$:

$$
\vec{F}_{\text{w}} \cdot \Delta t = \Delta\vec{p}
$$

Iloczyn siły i czasu jej działania ($\vec{F}_{\text{w}} \cdot \Delta t$) nazywamy **popędem siły** (lub **impulsem siły**, ang. *impulse*). Ten niepozorny wzór ratuje codziennie tysiące ludzkich żyć!

Wyobraź sobie kierowcę o masie $m = 70\text{ kg}$ jadącego z prędkością $20\text{ m/s}$ ($72\text{ km/h}$). W chwili zderzenia z przeszkodą prędkość musi spaść do zera – czyli wartość zmiany pędu kierowcy **musi** wynieść:

$$
\lvert \Delta p \rvert = 70\text{ kg} \cdot 20\text{ m/s} = 1\,400\,\frac{\text{kg}\cdot\text{m}}{\text{s}}
$$

Tego jednego rachunku nie zmieni żaden inżynier – zmiana pędu $\lvert \Delta p \rvert$ jest z góry ustalona! Ale można drastycznie zmienić **czas hamowania $\Delta t$**:
- **Bez pasów i poduszki (uderzenie w twardą kierownicę):** hamowanie trwa ułamek oka, np. $\Delta t = 0{,}01\text{ s}$. Średnia siła uderzenia wynosi wtedy aż $F = \frac{1\,400}{0{,}01}\text{ N} = 140\,000\text{ N}$ – jak ciężar $14$-tonowej ciężarówki!
- **Ze strefą zgniotu, pasem i poduszką powietrzną:** przód auta celowo się gniecie, a poduszka miękko przyjmuje ciało, wydłużając czas hamowania choćby $10$-krotnie, do $\Delta t = 0{,}1\text{ s}$. Wtedy średnia siła spada **$10$ razy**, do $F = \frac{1\,400}{0{,}1}\text{ N} = 14\,000\text{ N}$!

Dokładnie z tego samego powodu:
- zeskakując z murku, instynktownie **uginasz kolana** (wydłużasz $\Delta t$, zmniejszasz siłę na stawy),
- bokserzy walczą w **miękkich rękawicach**, a gimnastycy lądują na **grubych materacach**,
- łapiąc rzucone jajko, **cofasz dłonie** razem z nim, by wyhamować je powoli.

## Zasada zachowania pędu: rachunek, który zawsze się zgadza

**Głębokie „dlaczego?”: skąd się bierze zasada zachowania pędu?**

Wyobraź sobie dwie kule bilardowe zderzające się na gładkim stole. Zgodnie z **III zasadą Newtona** siła, jaką pierwsza kula działa na drugą ($\vec{F}_{12}$), jest w każdym ułamku sekundy dokładnie przeciwna do siły, jaką druga kula działa na pierwszą ($\vec{F}_{21} = -\vec{F}_{12}$). Co więcej, kontakt obu kul trwa dokładnie tyle samo czasu $\Delta t$!

Zatem popędy obu sił są sobie równe co do wartości i przeciwne co do zwrotu:

$$
\Delta\vec{p}_1 = -\Delta\vec{p}_2 \implies \Delta\vec{p}_1 + \Delta\vec{p}_2 = \vec{0}
$$

Ile pędu straci pierwsza kula, dokładnie tyle samo zyska druga! Suma ich pędów nie może się zmienić, dopóki z zewnątrz nie wtrąci się żadna niezrównoważona siła (taki zbiór ciał nazywamy **układem izolowanym**, ang. *isolated system*).

```callout
kind: definicja
title: Zasada zachowania pędu
text: 'W **układzie izolowanym** (gdy na układ nie działają siły zewnętrzne lub siły te się równoważą) suma wektorowa pędów wszystkich ciał pozostaje stała w czasie: $\vec{p}_{\text{przed}} = \vec{p}_{\text{po}}$. W zderzeniu dwóch ciał zapisujemy to wektorowo jako: $m_1\vec{v}_1 + m_2\vec{v}_2 = m_1\vec{v}_1'' + m_2\vec{v}_2''$.'
```

Sprawdź tę zasadę na torze powietrznym – wózki suną po nim bez tarcia, więc tworzą układ izolowany:

```scene
model: fizyka/zderzenia-i-odrzut-rakiety
title: 'Tor powietrzny: bilans pędu i energii w zderzeniu'
caption: 'Prędkości mają znak: plus – w prawo, minus – w lewo. Słupki pędu rosną od osi zera w prawo albo w lewo. Wszystkie liczby są liczone na bieżąco z mas i prędkości wózków.'
height: 450
markers: false
params: { tryb: zderzenie }
controls:
  - { id: ma, label: Masa wózka A, type: slider, min: 1, max: 5, step: 1, value: 2, unit: kg }
  - { id: va, label: Prędkość wózka A, type: slider, min: 0, max: 6, step: 1, value: 4, unit: 'm/s' }
  - { id: mb, label: Masa wózka B, type: slider, min: 1, max: 5, step: 1, value: 3, unit: kg }
  - { id: vb, label: Prędkość wózka B, type: slider, min: -4, max: 2, step: 1, value: 0, unit: 'm/s' }
  - id: rodzaj
    label: Zderzenie
    type: choice
    value: niesprezyste
    options: [{ value: niesprezyste, label: niesprężyste (sczepiają się) }, { value: sprezyste, label: sprężyste (odbijają się) }]
steps:
  - title: Jeden wózek jedzie, drugi stoi
    text: 'Wózek A (2 kg) jedzie w prawo $4\ \text{m/s}$, wózek B (3 kg) stoi. Pęd układu to $2 \cdot 4 + 3 \cdot 0 = +8\ \text{kg·m/s}$. Po sczepieniu ten sam pęd niesie masa 5 kg, więc $v = \frac{8}{5} = 1{,}6\ \text{m/s}$. Słupek sumy pędów nawet nie drgnął.'
    state: { ma: 2, va: 4, mb: 3, vb: 0, rodzaj: niesprezyste }
  - title: Kto stracił, kto zyskał
    text: 'Puść wózki jeszcze raz i patrz na dwa górne słupki. Pęd A spada z $+8$ do $+3{,}2$, pęd B rośnie z $0$ do $+4{,}8$. A stracił dokładnie tyle, ile zyskał B – bo w czasie zderzenia wózki działają na siebie siłami równymi i przeciwnymi przez ten sam czas.'
    focus: ped
    state: { ma: 2, va: 4, mb: 3, vb: 0, rodzaj: niesprezyste }
  - title: Naprzeciw siebie – pędy ze znakiem
    text: 'Teraz B jedzie w lewo: $v_2 = -1\ \text{m/s}$. Jego słupek rośnie w lewo od zera. Suma: $2 \cdot 4 + 3 \cdot (-1) = +5\ \text{kg·m/s}$. Po sczepieniu $v = \frac{+5}{5} = +1\ \text{m/s}$ – wynik dodatni, więc oba jadą w prawo.'
    state: { ma: 2, va: 4, mb: 3, vb: -1, rodzaj: niesprezyste }
  - title: A energia kinetyczna?
    text: 'Przed zderzeniem wózki miały razem $\frac{1}{2} \cdot 2 \cdot 4^2 + \frac{1}{2} \cdot 3 \cdot 1^2 = 17{,}5\ \text{J}$, po sczepieniu zostaje $\frac{1}{2} \cdot 5 \cdot 1^2 = 2{,}5\ \text{J}$. Ubyło $15\ \text{J}$: poszło w odkształcenie zderzaków i ciepło. Pęd nie ma takiej „furtki” – jest wektorem i nie może zamienić się w ciepło.'
    focus: energia
    state: { ma: 2, va: 4, mb: 3, vb: -1, rodzaj: niesprezyste }
  - title: Te same wózki, zderzenie sprężyste
    text: 'Wózki ze sprężystymi zderzakami odbijają się: A wraca z prędkością $-2\ \text{m/s}$, B odjeżdża z $+3\ \text{m/s}$. Pęd: $2 \cdot (-2) + 3 \cdot 3 = +5$ – ten sam. Tym razem zachowana jest także energia kinetyczna: $17{,}5\ \text{J}$.'
    state: { ma: 2, va: 4, mb: 3, vb: -1, rodzaj: sprezyste }
  - title: Pędy, które się znoszą
    text: 'Dwa wózki po 3 kg jadą naprzeciw siebie z prędkościami $+2$ i $-2\ \text{m/s}$. Suma pędów wynosi zero, choć energii kinetycznej jest $12\ \text{J}$. Po sczepieniu oba stają: pęd nadal 0, a cała energia kinetyczna zamieniła się w ciepło i odkształcenie.'
    state: { ma: 3, va: 2, mb: 3, vb: -2, rodzaj: niesprezyste }
  - title: Twoja kolej
    text: 'Ustaw wózek A: 4 kg i $3\ \text{m/s}$, wózek B: 2 kg i $-3\ \text{m/s}$. Zanim puścisz wózki, policz sumę pędów i przewidź, w którą stronę pojadą po sczepieniu. Potem sprawdź to samo dla zderzenia sprężystego.'
    state: { ma: 4, va: 3, mb: 2, vb: -3, rodzaj: niesprezyste }
parts:
  - id: wozek-a
    name: Wózek A
    text: 'Strzałka nad wózkiem to jego prędkość ze znakiem. Pęd wózka: $p = m \cdot v$.'
  - id: wozek-b
    name: Wózek B
    text: 'Gdy jedzie w lewo, jego prędkość i pęd są ujemne.'
  - id: tor-powietrzny
    name: Tor powietrzny
    text: 'Z otworków wydmuchiwane jest powietrze, wózki unoszą się na jego poduszce i suną prawie bez tarcia – siły zewnętrzne w poziomie są pomijalne.'
  - id: ped
    name: Bilans pędu
    text: 'Pęd każdego wózka osobno i ich suma. Suma jest taka sama przed zderzeniem i po nim – w każdym rodzaju zderzenia.'
  - id: energia
    name: Energia kinetyczna
    text: 'Łączna energia kinetyczna obu wózków. Zachowuje się tylko w zderzeniu sprężystym.'
```

```steps
title: Jak bezbłędnie liczyć zderzenia prostoliniowe?
steps:
  - icon: ↔️
    title: 'Krok 1: Ustal oś i znaki prędkości (+ oraz -)'
    text: 'Pęd jest wektorem! Wybierz jeden zwrot (np. w prawo) jako dodatni ($+$). Każda prędkość skierowana w przeciwną stronę (w lewo) **musi** dostać znak minus ($-$)!'
  - icon: ⏪
    title: 'Krok 2: Policz pęd całkowity PRZED zderzeniem'
    text: 'Zsumuj pędy wszystkich ciał przed zdarzeniem: $p_{\text{przed}} = m_1 v_1 + m_2 v_2$ (pamiętając o znakach!).'
  - icon: ⏩
    title: 'Krok 3: Zapisz pęd całkowity PO zderzeniu'
    text: 'Jeśli ciała sczepiają się i jadą razem (zderzenie doskonale niesprężyste), ich wspólny pęd wynosi $p_{\text{po}} = (m_1 + m_2) \cdot v$.'
  - icon: ⚖️
    title: 'Krok 4: Przyrównaj i odczytaj znak wyniku'
    text: 'Rozwiąż równanie $p_{\text{przed}} = p_{\text{po}}$. Znak obliczonej prędkości $v$ sam pokaże, w którą stronę poruszają się ciała po zderzeniu!'
done: Potrafię rozpisać każde zderzenie wzdłuż prostej
```

### Przykład 1: Sprzęganie wagonów kolejowych

Wagon towarowy o masie $m_1 = 20\,000\text{ kg}$ toczy się po prostym torze z prędkością $v_1 = 3\text{ m/s}$ i uderza w stojący wagon o masie $m_2 = 10\,000\text{ kg}$. Po zderzeniu oba wagony automatycznie sprzęgają się i jadą razem. Z jaką prędkością $v$ będą się poruszać (pomijamy opory toczenia)?

**Rozwiązanie:**
1. Pęd całkowity przed zderzeniem:
   $$
   p_{\text{przed}} = m_1 v_1 + m_2 \cdot 0 = 20\,000\text{ kg} \cdot 3\text{ m/s} = 60\,000\,\frac{\text{kg}\cdot\text{m}}{\text{s}}
   $$
2. Po sprzęgnięciu wagony mają łączną masę $m_1 + m_2 = 30\,000\text{ kg}$ i wspólną prędkość $v$. Z zasady zachowania pędu:
   $$
   60\,000\,\frac{\text{kg}\cdot\text{m}}{\text{s}} = 30\,000\text{ kg} \cdot v \implies v = \frac{60\,000}{30\,000}\text{ m/s} = 2\text{ m/s}
   $$

### Przykład 2: Zderzenie czołowe ze znakami plus i minus

Na poziomym torze powietrznym wózek A o masie $m_1 = 2\text{ kg}$ jedzie w prawo z prędkością $v_1 = +4\text{ m/s}$, a naprzeciw niego wózek B o masie $m_2 = 3\text{ kg}$ jedzie w lewo z prędkością $v_2 = -1\text{ m/s}$. Wózki zderzają się i sklejają rzepem. Dokąd i z jaką prędkością pojadą po zderzeniu?

**Rozwiązanie:**
1. Przyjmujemy zwrot w prawo za dodatni ($+$):
   $$
   p_{\text{przed}} = m_1 v_1 + m_2 v_2 = 2\text{ kg} \cdot 4\text{ m/s} + 3\text{ kg} \cdot (-1\text{ m/s}) = 8 - 3 = +5\,\frac{\text{kg}\cdot\text{m}}{\text{s}}
   $$
2. Łączna masa po sklejeniu to $m_1 + m_2 = 5\text{ kg}$:
   $$
   v = \frac{p_{\text{przed}}}{m_1 + m_2} = \frac{+5\,\frac{\text{kg}\cdot\text{m}}{\text{s}}}{5\text{ kg}} = +1\text{ m/s}
   $$

Wynik ma znak **plus**, więc po zderzeniu oba złączone wózki pojadą **w prawo** z prędkością $1\text{ m/s}$.

## Zjawisko odrzutu: od kałamarnicy i balonika po rakiety kosmiczne

A co się stanie, gdy na początku układ **spoczywa** ($\vec{p}_{\text{przed}} = \vec{0}$), a potem rozpada się na dwie części, które odpychają się od siebie siłami wewnętrznymi? Aby całkowity pęd pozostał równy zeru, obie części muszą polecieć w **przeciwnych kierunkach** z równymi co do wartości pędami!

$$
\vec{0} = m_1 \vec{v}_1 + m_2 \vec{v}_2 \implies m_1 v_1 = m_2 v_2 \quad \text{(przeciwne zwroty!)}
$$

To zjawisko nazywamy **odrzutem** (*recoil*). Teraz w sekundę odpowiesz redakcji *The New York Times* z 1920 roku!

Zanim odpowiesz, wyrzuć z rakiety kilka porcji gazu i obserwuj bilans pędu:

```scene
model: fizyka/zderzenia-i-odrzut-rakiety
title: 'Rakieta w próżni: odrzut porcja po porcji'
caption: 'Rakieta z paliwem ma 10 t i spoczywa. Każda porcja gazu ma 1 t i wylatuje z prędkością 3 km/s względem rakiety. Masy w tonach, prędkości w km/s; odległości i rozmiary są umowne. Kamera stoi tam, gdzie rakieta była na początku.'
height: 450
markers: false
params: { tryb: rakieta, m0: 10, mg: 1 }
controls:
  - { id: porcje, label: Wyrzucone porcje gazu, type: slider, min: 0, max: 5, step: 1, value: 0 }
  - { id: u, label: Prędkość gazów względem rakiety, type: slider, min: 2, max: 4, step: 0.5, value: 3, unit: 'km/s' }
steps:
  - title: Start – wszystko stoi
    text: 'Rakieta wisi nieruchomo w próżni. Nie ma powietrza, ziemi ani niczego, od czego mogłaby się odepchnąć. Pęd całkowity układu: zero.'
    state: { porcje: 0, u: 3 }
  - title: Pierwsza porcja gazu
    text: 'Silnik wyrzuca do tyłu 1 t gazu. Gaz dostaje pęd w lewo, więc rakieta (teraz 9 t) musi dostać taki sam pęd w prawo: jej prędkość rośnie o $\Delta v = \frac{1 \cdot 3}{10} = 0{,}30\ \text{km/s}$. Słupki: $+2{,}7$ i $-2{,}7\ \text{t·km/s}$, suma 0.'
    state: { porcje: 1, u: 3 }
  - title: Od czego odepchnęła się rakieta?
    text: 'Od własnego gazu. W komorze spalania gaz i rakieta działają na siebie siłami równymi i przeciwnymi (III zasada dynamiki): rakieta pcha gaz do tyłu, gaz pcha rakietę do przodu. Otoczenie nie jest do tego potrzebne.'
    focus: gazy
    state: { porcje: 1, u: 3 }
  - title: Druga porcja – większy przyrost
    text: 'Przed drugim wyrzutem rakieta ma już tylko 9 t, więc ta sama porcja gazu rozpędza ją bardziej: $\Delta v = \frac{1 \cdot 3}{9} \approx 0{,}33\ \text{km/s}$, razem $0{,}63\ \text{km/s}$. Im lżejsza rakieta, tym więcej zyskuje na każdym wyrzucie.'
    state: { porcje: 2, u: 3 }
  - title: Pięć porcji
    text: 'Po pięciu wyrzutach rakieta waży 5 t i leci $1{,}94\ \text{km/s}$. Suma pędów rakiety i wszystkich gazów nadal wynosi zero, a środek masy całego układu (linia przerywana) nie ruszył się z miejsca.'
    focus: ped
    state: { porcje: 5, u: 3 }
  - title: Twoja kolej
    text: 'Zwiększ prędkość gazów do $4\ \text{km/s}$ i wyrzuć porcje jeszcze raz. O ile szybciej leci rakieta po pięciu wyrzutach? Dlatego konstruktorzy silników walczą o jak najszybszy wypływ gazów z dyszy.'
    state: { porcje: 0, u: 4 }
parts:
  - id: rakieta
    name: Rakieta
    text: 'Pomarańczowe kratki w kadłubie to zapas paliwa. Z każdą wyrzuconą porcją rakieta jest lżejsza i szybsza.'
  - id: gazy
    name: Porcje gazu
    text: 'Każda wylatuje z dyszy z prędkością $u$ względem rakiety. Unosi pęd skierowany do tyłu.'
  - id: srodek-masy
    name: Środek masy układu
    text: 'Na układ rakieta + gazy nie działają siły zewnętrzne, więc jego środek masy zostaje tam, gdzie był na początku.'
  - id: ped
    name: Bilans pędu
    text: 'Pęd rakiety (w prawo), łączny pęd wszystkich gazów (w lewo) i ich suma – zawsze zero.'
```

**Jak rakieta przyspiesza w kosmicznej próżni?**

Rakieta w ogóle **nie potrzebuje powietrza, żeby się od czegoś odepchnąć**! Ona zabiera ze sobą masę do odpychania we własnych zbiornikach – paliwo i utleniacz. W komorze spalania powstają gorące gazy, które silnik wyrzuca przez dyszę do tyłu z ogromną prędkością ($3\,000\text{–}4\,500\text{ m/s}$). Skoro gazy niosą ogromny pęd w jedną stronę, rakieta (zgodnie z zasadą zachowania pędu i III zasadą Newtona) dostaje dokładnie taki sam pęd w **przeciwną stronę**! Rakieta odpycha się od **własnych gazów wylotowych** – a w próżni działa nawet lepiej niż w atmosferze, bo nic jej nie hamuje!

```text
PRZED WYRZUTEM GAZOW (p = 0):
         [   RAKIETA + PALIWO   ]     v = 0

PO WYRZUCIE GAZOW (p_gazow + p_rakiety = 0):
   <=====( gazy wylotowe )    [ RAKIETA ]=====>
   p_gazow (w lewo)           p_rakiety (w prawo)
```

Zjawisko odrzutu można spotkać zarówno w technice, jak i w naturze – ewolucja „wynalazła” napęd odrzutowy setki milionów lat przed ludźmi:
- **W przyrodzie:** **kałamarnice, mątwy i ośmiornice** nabierają wody do umięśnionej jamy płaszczowej, a w obliczu zagrożenia gwałtownie wyrzucają strumień wody przez specjalny lejek – i błyskawicznie strzelają w przeciwną stronę! Podobny napęd wykorzystują meduzy oraz żyjące w wodzie larwy ważek.
- **Domowy eksperyment z balonikiem:** nadmuchaj zwykły balonik i puść go bez zawiązywania. Ściśnięta guma wypycha powietrze z szyjki w jedną stronę, a balonik szaleńczo śmiga w przeciwną stronę – dokładnie jak miniaturowa rakieta!
- **W technice:** obrotowe **zraszacze ogrodowe** (działające jak historyczny młynek Segnera – woda tryska z zagiętych dysz w jedną stronę, obracając ramię w drugą), silniki odrzutowe samolotów oraz **odrzut broni palnej** i armaty w chwili wystrzału (pocisk ma małą masę i ogromną prędkość w przód, cięższa lufa dostaje mniejszą prędkość w tył).

### Przykład 3: Wyskakiwanie z łódki na pomost

Osoba o masie $m_1 = 60\text{ kg}$ stoi na dziobie nieruchomej łódki o masie $m_2 = 120\text{ kg}$ na spokojnym jeziorze i wyskakuje poziomo na pomost z prędkością $v_1 = +2\text{ m/s}$. Z jaką prędkością $v_2$ łódka odpłynie od pomostu (pomijamy opór wody)?

**Rozwiązanie:**
1. Przed skokiem układ spoczywał: $p_{\text{przed}} = 0$.
2. Z zasady zachowania pędu po skoku:
   $$
   0 = m_1 v_1 + m_2 v_2
   $$
   $$
   0 = 60\text{ kg} \cdot 2\text{ m/s} + 120\text{ kg} \cdot v_2 \implies 120\text{ kg} \cdot v_2 = -120\,\frac{\text{kg}\cdot\text{m}}{\text{s}} \implies v_2 = -1\text{ m/s}
   $$
Znak minus potwierdza, że łódka odpłynie w **przeciwną stronę** (od pomostu) z prędkością o wartości $1\text{ m/s}$ (dwukrotnie mniejszą niż prędkość skoku, bo łódka jest dwukrotnie cięższa!). Dlatego wyskakując z lekkiego kajaka, łatwo wpaść do wody – lekki kajak ucieka spod stóp bardzo szybko!

## Poćwicz obliczenia z pędem i odrzutem

```reveal
title: 'Zadanie 1: Pułapka ze znakiem – odbicie piłki od ściany'
prompt: 'Piłka o masie $m = 0{,}5\text{ kg}$ leci poziomo w prawo z prędkością $10\text{ m/s}$, uderza prostopadle w mur i odbija się dokładnie w lewo z prędkością $8\text{ m/s}$. Oblicz wartość zmiany pędu piłki $\lvert \Delta p \rvert$.'
hint: 'Uwaga na znaki wektorów! Jeśli prędkość w prawo zapiszesz jako $+10\text{ m/s}$, to prędkość po odbiciu w lewo wynosi $-8\text{ m/s}$. Zmiana pędu to $\Delta p = p_2 - p_1$.'
answer: 'Pęd przed uderzeniem (w prawo): $p_1 = 0{,}5\text{ kg} \cdot (+10\text{ m/s}) = +5\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$. Pęd po odbiciu (w lewo): $p_2 = 0{,}5\text{ kg} \cdot (-8\text{ m/s}) = -4\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$. Zmiana pędu wynosi $\Delta p = p_2 - p_1 = (-4) - (+5) = -9\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$. Wartość zmiany pędu to aż $9\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$ (ściana najpierw wyhamowała piłkę z $+5$ do $0$, a potem jeszcze rozpędziła ją do $-4$ w drugą stronę!).'
```

```reveal
title: 'Zadanie 2: Rzut piłką lekarską na deskorolce'
prompt: 'Stoisz nieruchomo na gładkiej deskorolce (Twoja łączna masa z deskorolką wynosi $m_1 = 55\text{ kg}$), trzymając ciężką piłkę lekarską o masie $m_2 = 5\text{ kg}$. Rzucasz piłkę poziomo do przodu z prędkością $v_2 = 11\text{ m/s}$. Z jaką prędkością odjedziesz na deskorolce do tyłu (pomijamy opory toczenia)?'
hint: 'Początkowy pęd całego układu (osoba + deskorolka + piłka) wynosi zero. Zastosuj zasadę zachowania pędu.'
answer: 'Przed rzutem $p_{\text{przed}} = 0$. Po rzucie pęd piłki w przód wynosi $p_2 = 5\text{ kg} \cdot 11\text{ m/s} = 55\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$. Aby całkowity pęd pozostał równy zeru, pęd osoby na deskorolce musi wynosić $p_1 = -55\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$. Stąd $v_1 = \frac{-55}{55}\text{ m/s} = -1\text{ m/s}$, czyli odjedziesz do tyłu z prędkością $1\text{ m/s}$.'
```

```flashcards
title: 'Fiszki: pęd, popęd i odrzut po polsku i angielsku'
cards:
  - { front: 'Pęd (ang. *momentum*, symbol $\vec{p}$)', back: 'Wektor równy iloczynowi masy i prędkości: $\vec{p} = m\vec{v}$. Symbol $p$ pochodzi od łacińskiego słowa *petere* (dążyć) lub *impetus*.' }
  - { front: 'Popęd siły (ang. *impulse*, $\vec{F}\cdot\Delta t = \Delta\vec{p}$)', back: 'Iloczyn siły i czasu jej działania równy zmianie pędu ciała. Pozwala zrozumieć, dlaczego wydłużenie czasu hamowania zmniejsza siłę uderzenia.' }
  - { front: 'Dlaczego poduszka powietrzna ratuje życie?', back: 'Zmiana pędu $\Delta p$ podczas wypadku jest ustalona, ale poduszka i strefa zgniotu wielokrotnie wydłużają czas $\Delta t$, przez co średnia siła $F = \Delta p / \Delta t$ drastycznie maleje.' }
  - { front: 'Układ izolowany (ang. *isolated system*)', back: 'Układ ciał, na który nie działają niezrównoważone siły zewnętrzne. W takim układzie całkowity pęd jest zawsze zachowany.' }
  - { front: 'Zjawisko odrzutu (ang. *recoil*)', back: 'Ruch ciała w stronę przeciwną do kierunku wyrzucanej z niego masy (gazów w rakiecie, wody u kałamarnicy, pocisku z działa) wynikający z zasady zachowania pędu.' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego rakieta kosmiczna potrafi przyspieszać w całkowitej próżni między planetami?'
    options:
      - text: 'Ponieważ wyrzuca z ogromną prędkością gorące gazy spalinowe do tyłu i zgodnie z zasadą zachowania pędu (oraz III zasadą Newtona) odpycha się właśnie od własnych gazów wylotowych.'
        correct: true
      - text: 'Ponieważ w kosmosie odpycha się od pola magnetycznego Słońca.'
        feedback: 'Zwykłe silniki rakietowe nie korzystają z odpychania magnetycznego – napędza je wyrzut masy spalin.'
      - text: 'Ponieważ w przestrzeni kosmicznej zawsze znajduje się warstwa powietrza wystarczająca do odepchnięcia.'
        feedback: 'W próżni kosmicznej powietrza praktycznie nie ma – a mimo to rakiety działają tam jeszcze sprawniej niż w atmosferze.'
    explanation: 'Rakieta nie potrzebuje ośrodka zewnętrznego: wyrzucając spaliny z dużym pędem w jedną stronę, sama zyskuje dokładnie przeciwny pęd w drugą stronę.'
  - question: 'Zeskakując z metrowego murku na beton, uginasz kolana zamiast lądować na wyprostowanych nogach. Jak wyjaśnia to fizyka pędu?'
    options:
      - text: 'Ugięcie kolan wydłuża czas hamowania $\Delta t$ przy tej samej zmianie pędu $\Delta p$, co zmniejsza średnią siłę działającą na stawy.'
        correct: true
      - text: 'Ugięcie kolan zmniejsza Twoją masę i zmianę pędu $\Delta p$ przy zderzeniu z ziemią.'
        feedback: 'Twoja masa i prędkość tuż przed dotknięciem ziemi (a więc i całkowita zmiana pędu do zera) są dokładnie takie same!'
      - text: 'Ugięcie kolan sprawia, że pęd przestaje być wielkością wektorową.'
        feedback: 'Pęd zawsze pozostaje wielkością wektorową.'
    explanation: 'Ze związku $F \cdot \Delta t = \Delta p$ wynika $F = \frac{\Delta p}{\Delta t}$. Ponieważ $\Delta p$ jest takie samo, wydłużenie czasu hamowania $\Delta t$ obniża siłę uderzenia.'
  - question: 'Wózek o masie $m_1 = 4\text{ kg}$ jedzie z prędkością $v_1 = 5\text{ m/s}$ i uderza w stojący wózek o masie $m_2 = 6\text{ kg}$, po czym oba sczepiają się i jadą razem (bez tarcia). Jaka jest ich wspólna prędkość po zderzeniu?'
    options:
      - text: '$2\text{ m/s}$'
        correct: true
      - text: '$5\text{ m/s}$'
        feedback: 'Pęd rozkłada się teraz na znacznie większą wspólną masę ($10\text{ kg}$ zamiast $4\text{ kg}$), więc prędkość musi zmaleć.'
      - text: '$3{,}3\text{ m/s}$'
        feedback: 'Podziel początkowy pęd $20\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$ przez sumę obu mas ($4\text{ kg} + 6\text{ kg} = 10\text{ kg}$), a nie przez samą masę $6\text{ kg}$.'
      - text: '$0\text{ m/s}$'
        feedback: 'Gdyby wózki stanęły, początkowy pęd $20\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$ po prostu by zniknął – łamiąc zasadę zachowania pędu!'
    explanation: 'Pęd przed zderzeniem wynosi $4\text{ kg} \cdot 5\text{ m/s} = 20\,\frac{\text{kg}\cdot\text{m}}{\text{s}}$. Łączna masa po sczepieniu to $4\text{ kg} + 6\text{ kg} = 10\text{ kg}$, więc $v = \frac{20}{10}\text{ m/s} = 2\text{ m/s}$.'
  - question: 'Dwa identyczne samochody o równej masie jadą dokładnie naprzeciw siebie z taką samą szybkością $15\text{ m/s}$. Co jest prawdą o ich łącznym pędzie i łącznej energii kinetycznej przed zderzeniem?'
    options:
      - text: 'Łączny pęd układu wynosi zero, natomiast łączna energia kinetyczna jest duża i dodatnia.'
        correct: true
      - text: 'Zarówno łączny pęd, jak i łączna energia kinetyczna wynoszą zero.'
        feedback: 'Energia kinetyczna jest skalarem zawsze dodatnim w ruchu – nigdy nie znosi się z energią drugiego jadącego auta!'
      - text: 'Łączny pęd jest dwukrotnie większy od pędu jednego auta, a energia kinetyczna wynosi zero.'
        feedback: 'Jest dokładnie odwrotnie: wektory pędów mają przeciwne zwroty i się znoszą, a energie skalarne się dodają.'
    explanation: 'Pęd jest wektorem ($\vec{p}_1 + \vec{p}_2 = \vec{0}$ dla przeciwnych zwrotów), a energia kinetyczna skalarem ($E_{\text{k}1} + E_{\text{k}2} > 0$).'
```

## Podsumowanie

- **Pęd** ($\vec{p} = m\vec{v}$, ang. *momentum*, jednostka $\frac{\text{kg}\cdot\text{m}}{\text{s}} = \text{N}\cdot\text{s}$) jest wielkością **wektorową** – w odróżnieniu od energii kinetycznej zachowuje się nawet w zderzeniach niesprężystych.
- Z II zasady Newtona wynika wzór na **popęd siły**: $\vec{F}_{\text{w}} \cdot \Delta t = \Delta\vec{p}$ – wydłużając czas hamowania $\Delta t$ (poduszka powietrzna, strefa zgniotu, ugięcie kolan), drastycznie zmniejszasz siłę uderzenia.
- **Zasada zachowania pędu:** w układzie izolowanym wektorowa suma pędów przed zdarzeniem jest równa wektorowej sumie pędów po zdarzeniu ($\vec{p}_{\text{przed}} = \vec{p}_{\text{po}}$); w zadaniach zawsze pilnuj znaków $+$ i $-$.
- **Zjawisko odrzutu** (*recoil*) zachodzi wtedy, gdy układ rozdziela się na części lecące w przeciwne strony – tak działają rakiety w próżni (odpychają się od własnych spalin!), zraszacze ogrodowe, balonik oraz kałamarnice i mątwy w oceanach.
