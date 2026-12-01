---
title: "Odbicie i załamanie naraz: całkowite wewnętrzne odbicie i światłowód"
requirements: ["IX.5"]
minutes: 45
status: szkic
goals:
  - opiszesz, co dzieje się ze światłem na granicy dwóch ośrodków, w których ma ono różne prędkości – część się odbija, a część przechodzi i się załamuje,
  - wyjaśnisz, od czego zależy, jaka część światła się odbija,
  - wyjaśnisz, kiedy zachodzi całkowite wewnętrzne odbicie, i obliczysz kąt graniczny,
  - opiszesz budowę i działanie światłowodu oraz inne zastosowania całkowitego wewnętrznego odbicia.
keywords: [odbicie światła, załamanie światła, prawo załamania, kąt graniczny, całkowite wewnętrzne odbicie, światłowód, rdzeń, płaszcz, pryzmat, diament]
---

## Szyba, która jest i oknem, i lustrem

Wieczorem w oświetlonym pokoju podejdź do okna. Za szybą widzisz ciemną ulicę, a jednocześnie w szybie – siebie i pokój. Ta sama szyba część światła przepuszcza, a część odbija.

Druga obserwacja: nurek na dnie basenu patrzy ukośnie w górę. Poza okrągłym „oknem” nad jego głową powierzchnia wody wygląda jak srebrne lustro, w którym odbija się dno. I trzecia: dane, które czytasz w internecie, przez setki kilometrów biegły jako błyski światła w szklanym włóknie cienkim jak włos. Wszystkie trzy zjawiska mają wspólną przyczynę.

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te pojęcia znasz z wcześniejszych lekcji.
tabs:
  - label: Załamanie światła
    text: 'Gdy światło przechodzi ukośnie do ośrodka, w którym jest wolniejsze, skręca ku normalnej. Gdy przechodzi do ośrodka, w którym jest szybsze – skręca od normalnej. Normalna to prosta prostopadła do granicy.'
    link: /lekcja/pp2025-sp-8-fizyka/zalamanie-swiatla
    linkLabel: Wróć do lekcji o załamaniu światła (klasa VIII)
  - label: Załamanie fali na wodzie
    text: 'Fala, która wchodzi ukośnie tam, gdzie biegnie wolniej, skręca – bo jedna część grzbietu zwalnia wcześniej niż druga.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/powierzchnie-falowe-i-promienie
    linkLabel: Wróć do lekcji o powierzchniach falowych
```

## Na granicy: część się odbija, część przechodzi

Światło biegnie w różnych ośrodkach z różną prędkością:

| ośrodek | prędkość światła |
|---|---|
| próżnia, powietrze | ok. 300 000 km/s |
| woda | ok. 225 000 km/s |
| szkło | ok. 200 000 km/s |
| diament | ok. 124 000 km/s |

Na granicy dwóch takich ośrodków światło się rozdziela. Część **odbija się** – kąt odbicia jest równy kątowi padania. Część **przechodzi** do drugiego ośrodka i **załamuje się**, bo zmienia prędkość.

Dlaczego światło się rozdziela? Fala świetlna to drgające pole elektryczne. W szkle to pole kołysze elektronami w atomach, a drgające elektrony same wysyłają światło – do przodu i do tyłu. Fale wysłane do przodu składają się ze światłem, które przyszło, w jedną falę biegnącą wolniej – to światło załamane. Fale wysłane do tyłu przez elektrony przy powierzchni tworzą światło odbite.

Zobacz, jak dzieli się światło na granicy i jak zależy to od kąta padania.

```scene
model: fizyka/swiatlowod
title: Odbicie i załamanie na granicy dwóch ośrodków
caption: 'Grubość i jasność promieni pokazują, jaka część energii światła biegnie w danym kierunku (liczone wzorami Fresnela dla zwykłego, niespolaryzowanego światła). Kąty mierzymy od normalnej – przerywanej linii prostopadłej do granicy.'
height: 470
params: { tryb: granica }
controls:
  - id: para
    label: Ośrodki
    type: choice
    options: [{ value: powietrze-szklo, label: z powietrza do szkła }, { value: szklo-powietrze, label: ze szkła do powietrza }, { value: woda-powietrze, label: z wody do powietrza }]
  - { id: alfa, label: 'Kąt padania α', type: slider, min: 0, max: 89, step: 1, value: 30, unit: "°" }
  - { id: graniczny, label: Pokaż kąt graniczny, type: toggle, value: true }
steps:
  - title: Z powietrza do szkła
    text: 'Światło pada pod kątem 30°. Około 96% przechodzi do szkła i skręca ku normalnej, bo w szkle jest wolniejsze. Około 4% się odbija – to dlatego widzisz w szybie swoje odbicie.'
    focus: zalamany
    state: { para: powietrze-szklo, alfa: 30 }
  - title: Coraz bardziej ukośnie
    text: 'Przy kącie 75° odbija się już co czwarta porcja światła. Im bardziej ukośnie pada światło, tym więcej się odbija – tafla jeziora o zachodzie Słońca świeci jak lustro.'
    focus: odbity
    state: { para: powietrze-szklo, alfa: 75 }
  - title: Ze szkła do powietrza
    text: 'Teraz światło wychodzi ze szkła. W powietrzu jest szybsze, więc skręca **od normalnej**: kąt załamania $\beta$ jest większy od kąta padania $\alpha$.'
    focus: zalamany
    state: { para: szklo-powietrze, alfa: 30, graniczny: false }
  - title: Promień załamany kładzie się na granicy
    text: 'Zwiększamy kąt padania. Kąt załamania rośnie szybciej i przy 41° promień załamany biegnie już prawie wzdłuż granicy. Jest coraz słabszy, a odbity – coraz jaśniejszy.'
    focus: zalamany
    state: { para: szklo-powietrze, alfa: 41, graniczny: true }
  - title: Całkowite wewnętrzne odbicie
    text: 'Powyżej kąta granicznego (dla szkła 41,8°) promienia załamanego nie ma wcale. **Całe** światło odbija się z powrotem do szkła.'
    focus: odbity
    state: { para: szklo-powietrze, alfa: 50, graniczny: true }
  - title: Z powietrza do szkła – nigdy
    text: 'Dla porównania: gdy światło wchodzi do szkła, nawet pod kątem 85° część przechodzi. Całkowite wewnętrzne odbicie zachodzi tylko wtedy, gdy światło wychodzi z ośrodka, w którym jest wolniejsze.'
    focus: zalamany
    state: { para: powietrze-szklo, alfa: 85 }
  - title: Twoja kolej
    text: 'Wybierz granicę wody z powietrzem i znajdź suwakiem kąt, przy którym promień załamany znika. Porównaj go z kątem granicznym dla szkła.'
    state: { para: woda-powietrze, alfa: 30, graniczny: false }
parts:
  - id: osrodek-dolny
    name: Ośrodek, z którego przychodzi światło
    text: 'Światło nadbiega z dołu. Napis podaje jego prędkość w tym ośrodku.'
  - id: osrodek-gorny
    name: Drugi ośrodek
    text: 'Do niego przechodzi światło załamane.'
  - id: granica
    name: Granica ośrodków
    text: 'Tu światło się rozdziela: część się odbija, część przechodzi.'
  - id: normalna
    name: Normalna
    text: 'Prosta prostopadła do granicy. Od niej mierzymy kąty padania, odbicia i załamania.'
  - id: padajacy
    name: Promień padający
    text: 'Całe światło, które dociera do granicy (100%).'
  - id: odbity
    name: Promień odbity
    text: 'Kąt odbicia jest równy kątowi padania. Jasność rośnie wraz z kątem padania, a powyżej kąta granicznego odbija się 100%.'
  - id: zalamany
    name: Promień załamany
    text: 'Przechodzi do drugiego ośrodka i zmienia kierunek, bo zmienia prędkość.'
  - id: kat-graniczny
    name: Kąt graniczny
    text: 'Kąt padania, przy którym promień załamany biegnie wzdłuż granicy ($\beta = 90^\circ$).'
```

## Prawo załamania i kąt graniczny

Jak bardzo skręca promień? Rozstrzyga stosunek prędkości światła w obu ośrodkach – tak jak dla fal na wodzie. Kąty padania $\alpha$ i załamania $\beta$ spełniają **prawo załamania** (prawo Snelliusa):

$$
\frac{\sin \alpha}{\sin \beta} = \frac{v_1}{v_2}
$$

Gdy $v_2 > v_1$ (światło wychodzi do ośrodka, w którym jest szybsze), kąt $\beta$ jest większy od $\alpha$. Przy pewnym kącie padania $\beta$ osiąga $90^\circ$ – promień załamany biegnie wzdłuż granicy. Ten kąt padania to **kąt graniczny** $\alpha_{\text{gr}}$.

```derivation
title: Kąt graniczny dla szkła i powietrza
task: 'v_1 = 200\,000\ \tfrac{\text{km}}{\text{s}}\ (\text{szkło}),\quad v_2 = 300\,000\ \tfrac{\text{km}}{\text{s}}\ (\text{powietrze})'
idea: 'W prawie załamania wstaw $\beta = 90^\circ$. Ponieważ $\sin 90^\circ = 1$, sinus kąta granicznego jest równy stosunkowi prędkości.'
steps:
  - eq: '\frac{\sin \alpha_{\text{gr}}}{\sin 90^\circ} = \frac{v_1}{v_2}'
    op: 'Podstawiamy $\sin 90^\circ = 1$'
  - eq: '\sin \alpha_{\text{gr}} = \frac{200\,000}{300\,000} \approx 0{,}667'
    op: 'Odczytujemy kąt z tablic albo z kalkulatora'
  - eq: '\alpha_{\text{gr}} \approx 41{,}8^\circ'
final: '\alpha_{\text{gr}} \approx 41{,}8^\circ'
result: 'Światło biegnące w szkle, które pada na granicę z powietrzem pod kątem większym niż 41,8°, w całości odbija się z powrotem do szkła.'
```

```callout
kind: zapamietaj
title: Całkowite wewnętrzne odbicie
text: 'Na granicy dwóch ośrodków światło zwykle częściowo się odbija i częściowo załamuje. **Całkowite wewnętrzne odbicie** zachodzi, gdy spełnione są oba warunki: (1) światło przechodzi z ośrodka, w którym jest wolniejsze, do ośrodka, w którym jest szybsze (np. ze szkła do powietrza), (2) kąt padania jest większy od **kąta granicznego**, dla którego $\sin \alpha_{\text{gr}} = \frac{v_1}{v_2}$. Wtedy 100% światła wraca do pierwszego ośrodka.'
```

Fizycy często zamiast prędkości podają **współczynnik załamania** $n = \frac{c}{v}$ – ile razy światło jest w danym ośrodku wolniejsze niż w próżni. Dla wody $n \approx 1{,}33$, dla szkła $n \approx 1{,}5$, a dla diamentu $n \approx 2{,}42$.

## Światłowód: światło uwięzione w szkle

Światłowód to bardzo cienkie włókno z dwóch warstw. W środku jest **rdzeń**, a wokół niego **płaszcz** z materiału, w którym światło jest trochę szybsze. Światło wpuszczone do rdzenia pada na granicę z płaszczem pod dużym kątem – większym od granicznego – i odbija się w całości. Odbicie po odbiciu biegnie wzdłuż włókna, nawet gdy włókno łagodnie się wygina.

```scene
model: fizyka/swiatlowod
title: Promień w światłowodzie
caption: 'Odcinek światłowodu w ogromnym powiększeniu: rdzeń (n = 1,49), płaszcz (n = 1,40) i osłona, która pochłania światło. Grubość włókna jest przesadzona względem jego długości. Kąt padania φ mierzymy od normalnej do granicy rdzeń–płaszcz.'
height: 460
params: { tryb: swiatlowod }
controls:
  - { id: kat, label: 'Kąt wejścia θ', type: slider, min: 0, max: 60, step: 1, value: 15, unit: "°" }
steps:
  - title: Wzdłuż osi
    text: 'Laser świeci dokładnie wzdłuż osi włókna. Światło biegnie prosto i całe dociera do końca.'
    focus: promien
    state: { kat: 0 }
  - title: Pod niewielkim kątem
    text: 'Światło wpada pod kątem 15°. Na czole rdzenia załamuje się, a potem trafia na granicę z płaszczem pod kątem około 80°. To więcej niż kąt graniczny (70°), więc odbija się w całości – i tak przy każdym odbiciu.'
    focus: rdzen
    state: { kat: 15 }
  - title: Po co płaszcz?
    text: 'Gdyby rdzeń graniczył wprost z powietrzem, każdy brud, rysa czy dotknięcie palcem psułyby odbicie i wypuszczały światło. Płaszcz chroni granicę, na której zachodzi całkowite odbicie.'
    focus: plaszcz
    state: { kat: 15 }
  - title: Za duży kąt
    text: 'Przy kącie wejścia 40° światło trafia na granicę z płaszczem pod kątem około 64°, mniejszym od granicznego. Przy każdym odbiciu większość światła ucieka do płaszcza i ginie w osłonie. Do końca włókna prawie nic nie dociera.'
    focus: wyciek
    state: { kat: 40 }
  - title: Twoja kolej
    text: 'Znajdź suwakiem największy kąt wejścia, przy którym całe światło dociera do końca włókna.'
    state: { kat: 20 }
parts:
  - id: laser
    name: Laser
    text: 'Źródło wąskiej wiązki światła. W telekomunikacji to laser podczerwieni, który miga miliardy razy na sekundę.'
  - id: rdzen
    name: Rdzeń
    text: 'Środek włókna. Tu biegnie światło. Prędkość światła jest w nim nieco mniejsza niż w płaszczu.'
  - id: plaszcz
    name: Płaszcz
    text: 'Warstwa wokół rdzenia, w której światło jest trochę szybsze. Na granicy rdzenia i płaszcza zachodzi całkowite wewnętrzne odbicie.'
  - id: oslona
    name: Osłona
    text: 'Zewnętrzna warstwa z tworzywa. Chroni włókno przed zgięciem i uszkodzeniem i pochłania światło, które uciekło z rdzenia.'
  - id: promien
    name: Promień światła
    text: 'Biegnie zygzakiem, odbijając się od granicy rdzeń–płaszcz.'
  - id: wyciek
    name: Światło uciekające do płaszcza
    text: 'Gdy kąt padania jest mniejszy od granicznego, przy każdym odbiciu część światła przechodzi do płaszcza.'
  - id: koniec
    name: Koniec włókna
    text: 'Pokazuje, jaka część światła dotarła do końca.'
```

W światłowodach telekomunikacyjnych rdzeń ma średnicę od kilku do kilkudziesięciu mikrometrów, a płaszcz – 125 µm. Biegnie w nich podczerwień o długości fali około 1,5 µm. Szkło jest tak czyste, że po 15 km we włóknie zostaje jeszcze połowa światła. Informacja płynie jako bardzo szybkie błyski: jest światło albo go nie ma. Jednym włóknem biegnie naraz wiele sygnałów o różnych długościach fali. Takie kable leżą też na dnie oceanów i łączą kontynenty.

Wiązki światłowodów pracują także w medycynie. **Endoskop** to giętka rurka z włóknami, którą lekarz wprowadza na przykład do żołądka. Jedne włókna niosą światło do wnętrza ciała, a uporządkowana wiązka innych przenosi obraz na zewnątrz.

## Doświadczenie: światło w strumieniu wody

To doświadczenie pokazał po raz pierwszy Daniel Colladon w 1842 roku.

```steps
title: Strumień wody prowadzi światło
steps:
  - title: Bezpieczeństwo
    text: 'Użyj wskaźnika laserowego o mocy do 1 mW (klasa 2). Nigdy nie kieruj wiązki w oczy – ani swoje, ani innych osób – ani na lustra. Pracuj nad zlewem albo miską, z dala od gniazdek.'
  - title: Przygotowanie
    text: 'W przezroczystej plastikowej butelce zrób z boku, kilka centymetrów nad dnem, otwór o średnicy około 5 mm. Zaklej go taśmą i nalej wody.'
  - title: Celowanie
    text: 'Zaciemnij pokój. Poświeć laserem przez butelkę z przeciwnej strony tak, żeby wiązka trafiała dokładnie w otwór.'
  - title: Obserwacja
    text: 'Odklej taśmę. Woda wypływa łukiem, a światło lasera biegnie razem z nią – strumień świeci, a w miejscu, gdzie woda uderza w miskę, widać jasną plamkę.'
  - title: Wyjaśnienie
    text: 'Światło w wodzie pada na powierzchnię strumienia pod kątem większym niż kąt graniczny (48,8°), więc całkowicie się odbija i podąża za łukiem. Tam, gdzie strumień rozpada się na krople, światło wydostaje się na zewnątrz.'
done: Gotowe
```

**Co, jeśli strumień nie świeci?** Najczęściej wiązka nie trafia dokładnie w otwór – popraw celowanie. Pomagają też szerszy, gładki strumień (większy otwór) i odrobina mleka dodana do wody – dzięki niej widać drogę światła.

## Gdzie jeszcze zachodzi całkowite wewnętrzne odbicie?

- **Pryzmaty w lornetkach i peryskopach.** Światło pada na wewnętrzną ściankę szklanego pryzmatu pod kątem 45°, większym od kąta granicznego 41,8°. Ścianka odbija 100% światła – lepiej niż zwykłe lustro.
- **Blask diamentu.** W diamencie światło jest bardzo wolne, więc kąt graniczny jest mały – około 24°. Światło, które wpadnie do oszlifowanego diamentu, odbija się w nim wiele razy i wychodzi górą.
- **Lustro pod wodą.** Nurek widzi niebo tylko w kręgu nad głową. Światło spod wody, które pada na powierzchnię pod kątem większym niż 48,8°, odbija się w całości – dlatego dalej powierzchnia wygląda jak lustro.

## Zadania

```reveal
title: Zadanie 1 – kąt graniczny diamentu
prompt: 'W diamencie światło biegnie z prędkością około 124 000 km/s. Oblicz kąt graniczny dla granicy diamentu z powietrzem.'
hint: 'Skorzystaj ze wzoru $\sin \alpha_{\text{gr}} = \frac{v_1}{v_2}$, gdzie $v_1$ to prędkość w diamencie.'
steps:
  - eq: '\sin \alpha_{\text{gr}} = \frac{124\,000\ \text{km/s}}{300\,000\ \text{km/s}} \approx 0{,}413'
    op: 'Odczytujemy kąt'
  - eq: '\alpha_{\text{gr}} \approx 24{,}4^\circ'
final: '\alpha_{\text{gr}} \approx 24{,}4^\circ'
result: 'Kąt graniczny diamentu jest prawie dwa razy mniejszy niż szkła, więc światło w diamencie dużo łatwiej ulega całkowitemu odbiciu.'
```

```reveal
title: Zadanie 2 – pryzmat pod wodą
prompt: 'W powietrzu szklany pryzmat odbija całe światło, które pada na jego ściankę od środka pod kątem 45°. Czy tak samo będzie, gdy zanurzymy pryzmat w wodzie? Prędkość światła w szkle: 200 000 km/s, w wodzie: 225 000 km/s.'
hint: 'Oblicz kąt graniczny dla granicy szkła z wodą i porównaj go z kątem 45°.'
idea: 'Kąt graniczny zależy od obu ośrodków. Policz go dla szkła i wody, a potem sprawdź, czy 45° jest od niego większe.'
steps:
  - eq: '\sin \alpha_{\text{gr}} = \frac{200\,000}{225\,000} \approx 0{,}889'
    op: 'Odczytujemy kąt'
  - eq: '\alpha_{\text{gr}} \approx 62{,}7^\circ'
final: '\alpha_{\text{gr}} \approx 62{,}7^\circ > 45^\circ'
result: 'Nie. Pod wodą kąt graniczny wynosi około 62,7°, a światło pada pod kątem 45° – mniejszym. Większość światła przejdzie do wody, a odbije się tylko niewielka część. Prędkości światła w szkle i w wodzie różnią się mniej niż w szkle i w powietrzu, dlatego kąt graniczny jest większy.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Światło pada z powietrza na szybę pod kątem 30°. Co się z nim dzieje?'
    options:
      - text: 'Większość przechodzi do szkła i skręca ku normalnej, a niewielka część się odbija.'
        correct: true
      - text: 'Całe przechodzi do szkła i skręca od normalnej.'
        feedback: 'W szkle światło jest wolniejsze, więc skręca ku normalnej. Poza tym zawsze część światła się odbija.'
      - text: 'Całe się odbija.'
        feedback: 'Całkowite odbicie może zajść tylko wtedy, gdy światło wychodzi z ośrodka, w którym jest wolniejsze.'
      - text: 'Przechodzi bez zmiany kierunku, bo szkło jest przezroczyste.'
        feedback: 'Przezroczystość nie wystarcza. Światło zmienia prędkość na granicy, więc pod kątem innym niż 0° zmienia też kierunek.'
  - question: 'Kiedy zachodzi całkowite wewnętrzne odbicie? Zaznacz oba warunki.'
    multiple: true
    options:
      - text: 'Światło przechodzi z ośrodka, w którym jest wolniejsze, do ośrodka, w którym jest szybsze.'
        correct: true
      - text: 'Kąt padania jest większy od kąta granicznego.'
        correct: true
      - text: 'Kąt padania jest równy 0°.'
        feedback: 'Przy kącie 0° światło przechodzi prosto i odbija się tylko jego niewielka część.'
      - text: 'Światło przechodzi z powietrza do szkła.'
        feedback: 'Wtedy światło zwalnia i promień załamany istnieje przy każdym kącie padania.'
  - question: 'Czym jest kąt graniczny?'
    options:
      - text: 'Kątem padania, przy którym kąt załamania wynosi 90°.'
        correct: true
      - text: 'Kątem załamania, przy którym kąt padania wynosi 90°.'
        feedback: 'Odwrotnie: to kąt padania, przy którym promień załamany biegnie wzdłuż granicy.'
      - text: 'Kątem między promieniem padającym a granicą ośrodków.'
        feedback: 'Kąty padania i załamania mierzymy od normalnej, a nie od granicy.'
      - text: 'Największym kątem, pod jakim światło może odbić się od lustra.'
        feedback: 'Kąt graniczny dotyczy granicy dwóch przezroczystych ośrodków, a nie lustra.'
  - question: 'Dlaczego światło nie wydostaje się z rdzenia światłowodu, nawet gdy włókno jest długie i lekko wygięte?'
    options:
      - text: 'Pada na granicę rdzenia z płaszczem pod kątem większym od granicznego i całkowicie się odbija.'
        correct: true
      - text: 'Płaszcz jest pomalowany od środka na srebrno jak lustro.'
        feedback: 'Płaszcz jest przezroczysty. Światło odbija się, bo jest w nim nieco szybsze niż w rdzeniu.'
      - text: 'Rdzeń pochłania światło i oddaje je dopiero na końcu.'
        feedback: 'Pochłanianie oznaczałoby straty. Rdzeń jest bardzo przezroczysty, a światło odbija się od granicy z płaszczem.'
      - text: 'Światło w rdzeniu biegnie zawsze dokładnie wzdłuż osi.'
        feedback: 'Światło biegnie zygzakiem i wielokrotnie odbija się od granicy z płaszczem.'
  - question: 'Kąt padania światła wychodzącego ze szkła do powietrza rośnie od 0° do 40°. Co się dzieje z promieniem odbitym?'
    options:
      - text: 'Staje się coraz jaśniejszy.'
        correct: true
      - text: 'Staje się coraz słabszy.'
        feedback: 'Im bardziej ukośnie pada światło, tym większa jego część się odbija.'
      - text: 'Nie zmienia jasności – odbija się zawsze 4% światła.'
        feedback: 'Około 4% odbija się tylko przy padaniu prostopadłym. Przy większych kątach odbija się więcej.'
      - text: 'Znika, bo całe światło przechodzi do powietrza.'
        feedback: 'Część światła zawsze się odbija, a przy kątach bliskich granicznemu – coraz większa.'
```

## Podsumowanie

- Na granicy dwóch ośrodków, w których światło ma różne prędkości, część światła się **odbija** (kąt odbicia = kąt padania), a część przechodzi i się **załamuje**. Im bardziej ukośnie pada światło, tym większa część się odbija.
- Prawo załamania: $\frac{\sin \alpha}{\sin \beta} = \frac{v_1}{v_2}$. Światło skręca ku normalnej, gdy zwalnia, a od normalnej, gdy przyspiesza.
- **Całkowite wewnętrzne odbicie** zachodzi, gdy światło wychodzi z ośrodka, w którym jest wolniejsze, pod kątem większym od **kąta granicznego**: $\sin \alpha_{\text{gr}} = \frac{v_1}{v_2}$ (szkło–powietrze 41,8°, woda–powietrze 48,8°, diament–powietrze 24,4°).
- **Światłowód** ma rdzeń i płaszcz, w którym światło jest nieco szybsze. Światło odbija się całkowicie od granicy rdzenia z płaszczem i biegnie wzdłuż włókna na duże odległości – tak przesyła się dane w internecie i obraz w endoskopach.
- Całkowite odbicie wykorzystują też pryzmaty w lornetkach, a dzięki niemu błyszczą diamenty.
