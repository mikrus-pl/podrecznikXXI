---
title: "I i III zasada Newtona: bezwładność i pary oddziaływań"
requirements: ["VIII.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz treść pierwszej zasady dynamiki Newtona oraz zrozumiesz, dlaczego na Ziemi łatwo ulec złudzeniu, że ruch wymaga ciągłego pchania,
  - opiszesz zjawisko bezwładności oraz wyjaśnisz rolę masy jako miary bezwładności niezależnej od ciężaru,
  - sformułujesz trzecią zasadę dynamiki Newtona i wykażesz, dlaczego siły akcji i reakcji nigdy się nie równoważą,
  - wytłumaczysz mikroskopowe źródło siły reakcji podłoża oraz przeanalizujesz codzienne pokazy I i III zasady Newtona.
keywords: [I zasada Newtona, III zasada Newtona, bezwładność, masa, akcja i reakcja, oddziaływanie wzajemne, siła normalna, tarcie]
---

## Dlaczego przez 2000 lat wszyscy wierzyli Arystotelesowi?

Pchnij książkę po stole i puść ją. Po pół sekundy książka staje. Pchnij krzesło na kółkach – po dwóch metrach zatrzymuje się. Przez blisko dwa tysiące lat najtęższe umysły świata zgadzały się ze starożytnym filozofem Arystotelesem, który zapisał wniosek wyglądający na zdrowy rozsądek: „Naturalnym stanem każdego ciała jest spoczynek. Żeby coś jechało, trzeba to ciągle pchać”.

Dlaczego tak genialny obserwator się pomylił?

**Głębokie „dlaczego?”: niewidzialny złodziej prędkości w tle**

Na Ziemi w absolutnie każdym codziennym doświadczeniu czai się w tle niewidzialny hamulec: **tarcie** (*friction*) o podłoże oraz **opór powietrza** (*air resistance*). Kiedy puszczasz książkę, na jej ruch wcale nie „przestaje działać siła” – przestaje działać Twoja ręka, ale tarcie natychmiast przejmuje stery i kradnie prędkość!

Dopiero Galileusz w XVII wieku przeprowadził przełomowy eksperyment myślowy: wygładź stół – książka pojedzie dalej. Wylej na podłogę taflę lodu – krążek hokejowy przeleci całe lodowisko. A gdyby tak usunąć tarcie i powietrze **do zera**? Wtedy ciało pchnięte raz nie miałoby absolutnie żadnego powodu, żeby zwolnić – leciałoby prosto ze stałą prędkością w nieskończoność!

Dziś nie musimy sobie tego tylko wyobrażać. Sonda kosmiczna Voyager 1, wystrzelona w 1977 roku, od dziesięcioleci ma wyłączone główne silniki, a mimo to mknie przez próżnię międzygwiazdową z prędkością ponad $60\,000\text{ km/h}$. Nic jej nie pcha – i nic jej nie hamuje.

Zanim ujmiesz to w precyzyjne prawa Isaaca Newtona, poznaj angielskie i łacińskie korzenie kluczowych słów tej lekcji.

| Pojęcie po polsku | Po angielsku | Symbol / źródło | Sens fizyczny |
|---|---|---|---|
| Bezwładność | *Inertia* | z łac. *iners* – bierny, niechętny zmianie | Własność materii: opór przed zmianą wektora prędkości |
| Masa | *Mass* | $m$ (jednostka $\text{kg}$) | Ilościowa miara bezwładności ciała |
| Para akcja–reakcja | *Action–reaction pair* | $\vec{F}_{12} = -\vec{F}_{21}$ | Dwie wzajemne siły działające na dwa różne ciała |
| Siła reakcji podłoża | *Normal force* | $\vec{F}_{\text{n}}$ ($\text{n}$ od *normal* – prostopadła) lub $\vec{R}$ ($\text{R}$ od *reakcja*) | Siła sprężysta podłoża prostopadła do powierzchni |
| Tarcie | *Friction* | $\vec{F}_{\text{t}}$ ($\text{t}$ od *tarcie*; po ang. $\vec{f}$ / $\vec{F}_{\text{f}}$) | Siła oporu przy styku dwóch powierzchni |
| Siła ciężkości (grawitacji) | *Gravitational force* | $\vec{F}_{\text{g}}$ ($\text{g}$ od *grawitacja* / *gravity*) | Siła przyciągania przez Ziemię (lub inną planetę) |

## I zasada Newtona: upór materii i zagadka walizki na orbicie

Isaac Newton podsumował odkrycie Galileusza jako **pierwszą zasadę dynamiki**, nazywaną również **zasadą bezwładności**.

```callout
kind: definicja
title: Pierwsza zasada dynamiki Newtona (zasada bezwładności)
text: 'Jeżeli w układzie inercjalnym (o czym przeczytasz w następnej lekcji) na ciało nie działają żadne siły lub działające na nie siły się równoważą ($\vec{F}_{\text{w}} = \vec{0}$), to ciało **pozostaje w spoczynku** albo porusza się **ruchem jednostajnym prostoliniowym** (ze stałym wektorem prędkości $\vec{v} = \text{const}$).'
```

Tłumacząc na chłopski rozum: materia jest „leniwa” i uparta. Sama z siebie nigdy nie zmieni swojego stanu ruchu – nie ruszy, nie zwolni i nie skręci. Tę wrodzoną właściwość ciał nazywamy **bezwładnością** (*inertia*).

Zauważ ważną rzecz: **bezwładność to nie siła!** To cecha każdego kawałka materii. A czym mierzymy, jak bardzo dane ciało jest bezwładne? Właśnie jego **masą** ($m$, ang. *mass*)!

### Głębokie „dlaczego?”: dlaczego w kosmosie kopnięcie walizki i tak zaboli stopę?

Wyobraź sobie pobyt na pokładzie Międzynarodowej Stacji Kosmicznej (ISS). Panuje tam stan nieważkości: wszystko swobodnie unosi się w powietrzu. Obok Ciebie dryfują dwa przedmioty – plastikowa butelka po wodzie i ciężka skrzynia z narzędziami o masie $40\text{ kg}$. Gdy weźmiesz skrzynię w dłonie i potrzymasz nieruchomo, nie ciągnie Cię w dół – nic nie „waży”.

A teraz spróbuj kopnąć tę unoszącą się skrzynię gołą stopą z całych sił! Ból będzie potworny – możesz nawet złamać palce! Dlaczego, skoro skrzynia nic nie ważyła?

Ponieważ na orbicie zniknęło odczucie ciężaru, **ale nie zniknęła masa**! W skrzyni nadal siedzi dokładnie tyle samo miliardów miliardów atomów żelaza co na Ziemi. Skrzynia ma więc taką samą **masę** ($40\text{ kg}$), a zatem taką samą **bezwładność** – stawia gigantyczny opór przed nagłym rozpędzeniem. Twoja stopa musi uderzyć w nią z ogromną siłą, żeby w ułamku sekundy zmienić jej prędkość.

### Jak zademonstrować bezwładność w pół minuty?

- **Sztuczka z monetą i kartonikiem:** Połóż sztywną kartę na brzegu szklanki, a na środku karty połóż monetę. Pstryknij energicznie w krawędź karty poziomo. Karta wystrzeli w bok, a moneta spadnie pionowo wprost do szklanki! Dlaczego? Zanim niewielkie tarcie zdążyło rozpędzić monetę w poziomie, karta zdążyła uciec spod niej – moneta „została na miejscu” dzięki bezwładności, po czym ściągnęła ją w dół grawitacja.
- **Nabijanie luźnej głowicy młotka:** Gdy metalowa część młotka zsuwa się z drewnianego trzonka, stolarz nie uderza w sam metal, lecz stuka końcem trzonka pionowo o stół. Trzonek gwałtownie hamuje o blat, a ciężka, bezwładna głowica porusza się jeszcze chwilę w dół i ciasno wciska się na drewno.
- **Wytrząsanie ketchupu z butelki lub wody z mokrych dłoni:** Szybko machasz ręką w dół i nagle ją zatrzymujesz – krople wody nie chcą wyhamować razem ze skórą i lecą dalej!

## III zasada Newtona: nie da się dotknąć bez bycia dotkniętym

Połóż dłoń na ścianie i lekko ją popchnij. Potem popchnij mocniej. Czujesz, jak ściana coraz silniej wbija się w Twoją skórę? Newton odkrył, że w całym Wszechświecie **siły nigdy nie występują pojedynczo** – zawsze rodzą się dokładnie parami, jako dwie strony tego samego wzajemnego oddziaływania.

```callout
kind: definicja
title: Trzecia zasada dynamiki Newtona (zasada akcji i reakcji)
text: 'Jeżeli ciało A działa na ciało B pewną siłą $\vec{F}_{\text{AB}}$, to w tej samej chwili ciało B działa na ciało A siłą $\vec{F}_{\text{BA}}$ o **takiej samej wartości** i **tym samym kierunku**, ale o **przeciwnym zwrocie**: $\vec{F}_{\text{BA}} = -\vec{F}_{\text{AB}}$. Obie siły są przyłożone do **dwóch różnych ciał** i mają tę samą naturę fizyczną.'
```

### Głębokie „dlaczego?”: skąd stół „wie”, jaką siłą podeprzeć książkę?

Kładziesz na drewnianym stole lekką książkę ($1\text{ kg}$) – stół działa na nią w górę siłą około $10\text{ N}$. Dokładasz jeszcze cztery książki (razem $5\text{ kg}$) – stół natychmiast zwiększa swoją siłę reakcji w górę do około $50\text{ N}$! Czy blat ma wbudowaną wagę i komputer?

Wróć myślą do atomowych „sprężynek” z poprzedniej lekcji! Gdy kładziesz książkę na stole, jej dolne atomy zbliżają się do górnych atomów drewna. Chmury elektronów obu powierzchni zaczynają się odpychać elektrostatycznie, a cały blat ugina się mikroskopijnie w dół (jak niezwykle sztywna trampolina). Im większy ciężar położysz, tym głębiej ugnie się blat i tym mocniej ściśnięte wiązania między atomami wypchną książkę w górę. Ugięcie zatrzymuje się automatycznie dokładnie w tym punkcie, w którym odpychanie ze strony stołu zrównoważy ciężar książek. A jeśli postawisz na stole ciężarówkę, atomowe wiązania nie wytrzymają – pękną i stół się załamie!

### Głębokie „dlaczego?”: paradoks konia i wozu (dlaczego akcja i reakcja się nie znoszą?)

To jedna z najsłynniejszych pułapek myślowych w historii fizyki:

> „Skoro koń ciągnie wóz do przodu siłą $500\text{ N}$, a według III zasady Newtona wóz ciągnie konia do tyłu dokładnie taką samą siłą $500\text{ N}$, to te dwie siły powinny się znosić! Zatem żaden wóz nigdy nie powinien ruszyć z miejsca!”

Gdzie ukryty jest błąd tego rozumowania? Dwie siły mogą się wzajemnie znosić (równoważyć) **wyłącznie wtedy, gdy działają na TO SAMO ciało**! Tymczasem siły akcji i reakcji zawsze działają na **DWA RÓŻNE ciała**. Rozdzielmy konia i wóz na dwa osobne rysunki – natychmiast zobaczysz, dlaczego oba ruszają do przodu!

```text
PARA AKCJI I REAKCJI (rozne ciala - NIE znosza sie!):
  woz <--- F_kw = 500 N --- [K]          [W] --- F_wk = 500 N --->
  (woz ciagnie konia w lewo)             (kon ciagnie woz w prawo)

ANALIZA OSOBNO KAZDEGO CIALA:
  Na WOZ dziala:
    <-- opor toczenia 100 N -- [ WOZ ] ------- ciagnie kon 500 N ------->
    Wypadkowa na woz = 400 N w prawo -> WOZ PRZYSPIESZA W PRAWO!

  Na KONIA dziala:
    <-- ciagnie woz 500 N ---- [ KON ] -------- pcha ziemia 600 N -------->
    (kopyta odpychaja ziemie w lewo, wiec ziemia pcha konia w prawo!)
    Wypadkowa na konia = 100 N w prawo -> KON TEZ PRZYSPIESZA W PRAWO!
```

*(Zwróć uwagę, co konkretnie „pcha” konia do przodu: to **siła tarcia statycznego** między kopytami a gruntem – na idealnie gładkim lodzie koń nie mógłby odepchnąć podłoża w tył i nie ruszyłby wozu z miejsca!)*

Przejdź przez tę zasadę jeszcze raz na szkolnym przykładzie osoby na rolkach.

```steps
title: Odbicie od ściany na rolkach – III zasada w akcji
steps:
  - icon: 🛼
    title: 'Krok 1: Stoisz przy ścianie na rolkach'
    text: 'Dopóki nie dotykasz ściany, wypadkowa sił poziomych wynosi zero. Zgodnie z I zasadą Newtona stoisz w miejscu.'
  - icon: 🖐️
    title: 'Krok 2: Odpychasz ścianę do przodu'
    text: 'Prostujesz ręce i pchasz ścianę siłą $\vec{F}_{1}$ w prawo (np. $150\text{ N}$). Ta siła działa **na ścianę**, a nie na Ciebie.'
  - icon: ⬅️
    title: 'Krok 3: Ściana odpycha Ciebie do tyłu'
    text: 'W dokładnie tej samej chwili ściana działa **na Twoje dłonie** siłą reakcji $\vec{F}_{2} = -\vec{F}_{1}$ o wartości $150\text{ N}$ w lewo. Ponieważ rolki mają małe tarcie, ta siła rozpędza Cię w lewo! Ściana też dostaje $150\text{ N}$ w prawo, ale jest trwale zakotwiczona w gigantycznej masie budynku i Ziemi, więc jej ruch jest niemierzalnie mały.'
done: Rozumiem, dlaczego dwie siły z pary nie znoszą się wzajemnie
```

```callout
kind: uwaga
title: 'Nie myl pary równoważących się sił z parą akcji i reakcji!'
text: |
  Popatrz na książkę spoczywającą na stole. Działają na nią dwie siły: ciężar $\vec{F}_{\text{g}}$ (Ziemia ciągnie książkę w dół) oraz siła reakcji stołu $\vec{F}_{\text{n}}$ (stół pcha książkę w górę). Mają równe wartości i przeciwne zwroty, **ale to NIE jest para akcji i reakcji z III zasady Newtona!** Obie działają na to samo ciało (książkę) i mają różną naturę (grawitacyjna vs sprężysta/elektromagnetyczna) – to po prostu siły równoważące się (I zasada).

  Prawdziwe pary akcji i reakcji są tu dwie osobne:
  1. **Stół pcha książkę w górę** $\leftrightarrow$ **Książka naciska na stół w dół** (oddziaływanie sprężyste).
  2. **Ziemia przyciąga książkę w dół** $\leftrightarrow$ **Książka przyciąga całą Ziemię w górę** (oddziaływanie grawitacyjne!).
```

Zestawienie obu pojęć w jednej tabeli chroni przed tą pułapką na każdym sprawdzianie:

| Cecha porównawcza | Para sił równoważących się (I zasada) | Para akcji i reakcji (III zasada) |
|---|---|---|
| Na ile ciał działają siły? | Na **TO SAMO** jedno ciało | Na **DWA RÓŻNE** oddziałujące ciała |
| Czy mogą się wzajemnie znosić? | **Tak** – dają zerową siłę wypadkową | **Nigdy!** (działają na różne obiekty) |
| Natura obu sił | Może być **różna** (np. grawitacja i sprężystość) | Zawsze **taka sama** (np. obie grawitacyjne albo obie sprężyste) |
| Przykład dla książki na stole | Ciężar książki i siła podparcia stołu | Nacisk książki na stół i reakcja stołu na książkę |

## Sprawdź intuicję na trudnych przykładach

```reveal
title: 'Zadanie 1: Ciężarówka i mucha na autostradzie'
prompt: 'Ciężarówka o masie $20\,000\text{ kg}$ jedzie autostradą i uderza przednią szybą w muchę o masie $0{,}1\text{ g}$. Na które ciało w chwili zderzenia działa większa siła: na muchę czy na ciężarówkę? Dlaczego skutki dla obu obiektów są tak skrajnie różne?'
hint: 'Przypomnij sobie III zasadę Newtona o parze sił, a potem pomyśl o roli masy jako miary bezwładności.'
steps:
  - label: 'Krok 1 – Porównanie sił z III zasady Newtona'
    eq: '\vec{F}_{\text{m}} = -\vec{F}_{\text{c}}'
    op: 'Porównujemy masy obu ciał w tej samej jednostce (gramach)'
    why: 'Zgodnie z III zasadą dynamiki Newtona siły akcji i reakcji mają zawsze identyczną wartość i przeciwne zwroty – na muchę i ciężarówkę działa dokładnie taka sama siła.'
  - label: 'Krok 2 – Zamiana masy ciężarówki na gramy'
    eq: 'm_{\text{c}} = 20\,000\text{ kg}'
    note: 'Ponieważ $1\text{ kg} = 1\,000\text{ g}$, masa ciężarówki w gramach wynosi $m_{\text{c}} = 20\,000\,000\text{ g}$.'
    op: 'Dzielimy masę ciężarówki przez masę muchy $m_{\text{m}} = 0{,}1\text{ g}$'
    why: 'Symbol $m$ pochodzi od ang. *mass* (masa) i stanowi miarę bezwładności. Aby wyznaczyć bezwymiarowy stosunek mas, obie wartości muszą być wyrażone w tej samej jednostce.'
  - label: 'Krok 3 – Stosunek mas (miary bezwładności)'
    eq: '\frac{m_{\text{c}}}{m_{\text{m}}} = \frac{20\,000\,000\text{ g}}{0{,}1\text{ g}}'
    op: 'Wykonujemy dzielenie'
    why: 'Gramy skracają się, a dzielenie przez $0{,}1$ odpowiada pomnożeniu przez $10$.'
  - eq: '\frac{m_{\text{c}}}{m_{\text{m}}} = 200\,000\,000'
result: 'Siły działające na muchę i na ciężarówkę mają **dokładnie taką samą wartość** (i przeciwne zwroty). Skutki są skrajnie różne z powodu gigantycznej różnicy mas: ciężarówka jest aż $200\,000\,000$ razy bardziej bezwładna niż mucha, więc ta sama niewielka siła wywołuje w niej niezauważalną zmianę prędkości, natomiast dla lekkiej muchy oznacza natychmiastową, niszczącą zmianę ruchu.'
```

```reveal
title: 'Zadanie 2: Dwie osoby na gładkim lodzie'
prompt: 'Ola o masie $50\text{ kg}$ i Kuba o masie $75\text{ kg}$ stoją w łyżwach naprzeciwko siebie na idealnie gładkim lodowisku. W pewnej chwili Ola odpycha Kubę od siebie siłą $150\text{ N}$, podczas gdy Kuba w ogóle nie rusza rękami. Czy Ola również odjedzie? Jaką siłą Kuba zadziałał na Olę i kto uzyska większą prędkość?'
hint: 'Kuba nie musi „chcieć” pchać – oddziaływanie kontaktowe jest zawsze wzajemne!'
answer: 'Tak, Ola również odjedzie (w przeciwną stronę niż Kuba). Według III zasady Newtona w chwili, gdy Ola pcha Kubę siłą $150\text{ N}$, ciało Kuby automatycznie działa na dłonie Oli siłą dokładnie $150\text{ N}$ w przeciwną stronę. Większą prędkość uzyska **Ola**, ponieważ przy takiej samej sile ma mniejszą masę (mniejszą bezwładność), więc łatwiej ją rozpędzić.'
```

```flashcards
title: 'Fiszki: słowniczek i najczęstsze pułapki'
cards:
  - { front: 'Bezwładność (ang. *inertia*)', back: 'Własność każdego ciała polegająca na stawianiu oporu przed zmianą wektora prędkości. Nie jest siłą!' }
  - { front: 'Masa (ang. *mass*, symbol $m$)', back: 'Ilościowa miara bezwładności ciała wyrażana w kilogramach ($\text{kg}$). Nie znika w stanie nieważkości w kosmosie!' }
  - { front: 'Para akcja–reakcja (ang. *action–reaction*)', back: 'Dwie siły tego samego oddziaływania: równe wartości, ten sam kierunek, przeciwne zwroty, przyłożone do **dwóch różnych ciał**.' }
  - { front: 'Dlaczego akcja i reakcja się nie znoszą?', back: 'Ponieważ działają na **dwa różne ciała**. Znosić (równoważyć) mogą się wyłącznie siły przyłożone do tego samego ciała.' }
  - { front: 'Siła reakcji podłoża (ang. *normal force*)', back: 'Siła sprężysta wynikająca z mikroskopijnego ugięcia powierzchni i elektrostatycznego odpychania chmur elektronowych atomów.' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego w codziennym życiu na Ziemi rzucony po podłodze kamień zawsze w końcu się zatrzymuje, mimo że pierwsza zasada Newtona mówi o zachowaniu stałej prędkości?'
    options:
      - text: 'Ponieważ na kamień działa niezrównoważona siła tarcia (oraz oporu powietrza), więc wypadkowa sił nie wynosi zero.'
        correct: true
      - text: 'Ponieważ kamień stopniowo zużywa swoją bezwładność.'
        feedback: 'Bezwładność zależy wyłącznie od masy ciała i nigdy się nie „zużywa”.'
      - text: 'Ponieważ pierwsza zasada Newtona obowiązuje tylko w przestrzeni kosmicznej.'
        feedback: 'Zasady Newtona działają wszędzie tak samo – na Ziemi po prostu trudno wyeliminować tarcie.'
    explanation: 'Pierwsza zasada Newtona wymaga, by siła wypadkowa wynosiła zero. Na podłodze tarcie tworzy niezrównoważoną siłę skierowaną przeciwnie do ruchu, która wyhamowuje kamień.'
  - question: 'Podczas energicznego szarpnięcia kartonika spod monety leżącej na szklance moneta wpada prosto do środka szklanki. Które zjawisko najlepiej to wyjaśnia?'
    options:
      - text: 'Bezwładność monety – krótki czas szarpnięcia sprawia, że moneta niemal nie zyskuje prędkości poziomej i po zniknięciu podparcia spada pionowo w dół.'
        correct: true
      - text: 'Moneta została pociągnięta w dół siłą akcji z trzeciej zasady Newtona.'
        feedback: 'W dół działa stała siła grawitacji, ale to bezwładność sprawia, że moneta nie pojechała w bok razem z kartonikiem.'
      - text: 'Kartonik odepchnął monetę w dół przy zsuwaniu.'
        feedback: 'Kartonik podpierał monetę w górę; gdy zniknął, przestał ją podpierać.'
    explanation: 'Moneta spoczywała i ze względu na swoją bezwładność dążyła do pozostania w spoczynku w poziomie. Po błyskawicznym usunięciu kartonika straciła podparcie i spadła prosto w dół.'
  - question: 'Ziemia przyciąga Księżyc siłą grawitacji o wartości około $2 \cdot 10^{20}\text{ N}$. Jaką siłą grawitacji Księżyc przyciąga Ziemię?'
    options:
      - text: 'Dokładnie taką samą: około $2 \cdot 10^{20}\text{ N}$, lecz o przeciwnym zwrocie.'
        correct: true
      - text: 'Około $81$ razy mniejszą, bo Ziemia ma $81$ razy większą masę.'
        feedback: 'Większa masa Ziemi oznacza tylko, że ta sama siła wywołuje u niej $81$ razy mniejsze przyspieszenie, a nie że siła jest mniejsza!'
      - text: 'Zerową – to tylko większe ciało przyciąga mniejsze.'
        feedback: 'Grawitacja jest zawsze wzajemnym oddziaływaniem obu ciał (zgodnie z III zasadą Newtona; przyciąganie Księżyca wywołuje na Ziemi pływy oceanów!).'
    explanation: 'Zgodnie z III zasadą Newtona siły wzajemnego przyciągania Ziemi i Księżyca tworzą parę akcji i reakcji – mają więc identyczne wartości.'
  - question: 'Książka leży nieruchomo na poziomym blacie stołu. Która para sił stanowi parę akcji i reakcji z III zasady dynamiki Newtona?'
    options:
      - text: 'Siła nacisku książki na blat stołu oraz siła reakcji stołu działająca na książkę.'
        correct: true
      - text: 'Siła ciężkości książki oraz siła reakcji stołu działająca na książkę.'
        feedback: 'Obie te siły działają na to samo ciało (książkę), więc równoważą się zgodnie z I zasadą Newtona, ale nie są parą akcji i reakcji.'
      - text: 'Siła ciężkości stołu oraz siła ciężkości książki.'
        feedback: 'To dwa osobne oddziaływania z Ziemią, a nie wzajemne oddziaływanie książki i stołu.'
    explanation: 'Para akcji i reakcji musi dotyczyć dokładnie tego samego oddziaływania między dwoma ciałami: książka naciska na stół w dół, a stół podpiera książkę w górę.'
```

## Podsumowanie

- **I zasada Newtona (zasada bezwładności):** przy zerowej sile wypadkowej ($\vec{F}_{\text{w}} = \vec{0}$) ciało pozostaje w spoczynku albo porusza się ruchem jednostajnym prostoliniowym – do samego podtrzymania ruchu bez oporów nie trzeba żadnej siły.
- **Bezwładność** (*inertia*) to nie siła, lecz wrodzony opór materii przed zmianą prędkości; jej miarą jest **masa** ($m$), która nie znika nawet w stanie nieważkości.
- **III zasada Newtona (akcja i reakcja):** siły oddziaływań zawsze występują parami ($\vec{F}_{\text{BA}} = -\vec{F}_{\text{AB}}$), działają na **dwa różne ciała**, więc nigdy się wzajemnie nie znoszą.
- **Siła reakcji podłoża** (*normal force*) powstaje automatycznie dzięki mikroskopijnemu ugięciu powierzchni i odpychaniu chmur elektronowych w wiązaniach atomowych.
- Zawsze rozróżniaj parę sił równoważących się (działają na **jedno** ciało) od pary akcji i reakcji (działają na **dwa różne** ciała).
