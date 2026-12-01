---
title: "Zwierciadła wklęsłe i wypukłe"
requirements: ["IX.2", "IX.4"]
minutes: 45
status: szkic
goals:
  - odróżnisz zwierciadło wklęsłe od wypukłego i podasz ich przykłady,
  - wyjaśnisz, jak światło odbija się od powierzchni kulistej,
  - prześledzisz bieg promieni wychodzących z punktu i odbitych od zwierciadła płaskiego, wklęsłego i wypukłego,
  - opiszesz skupianie promieni w zwierciadle wklęsłym i wyznaczysz jego ognisko.
keywords: [zwierciadło kuliste, zwierciadło wklęsłe, zwierciadło wypukłe, środek krzywizny, oś optyczna, ognisko, ogniskowa, obraz rzeczywisty, obraz pozorny]
---

## Łyżka zamiast lustra

Weź błyszczącą metalową łyżkę i spójrz w nią z odległości wyciągniętej ręki. Od strony, którą nabiera się zupę, widzisz siebie **do góry nogami**. Obróć łyżkę – od spodu Twoje odbicie jest proste, ale małe, a dookoła mieści się prawie cały pokój.

Łyżka to dwa krzywe lustra naraz. Takie lustra spotykasz częściej, niż myślisz: na skrzyżowaniach z ograniczoną widocznością, w latarce, w lusterku do makijażu. Każde z nich inaczej kieruje światło.

## Lustro z kawałka kuli

```steps
title: Zwierciadło kuliste
steps:
  - icon: 🔮
    text: 'Wyobraź sobie wydrążoną kulę z błyszczącą powierzchnią. Wytnij z niej mały kawałek. Taki kawałek to **zwierciadło kuliste**.'
  - icon: 🥣
    text: 'Jeśli błyszczy od środka kuli – jak wnętrze miski – to **zwierciadło wklęsłe**. Jeśli od zewnątrz – jak grzbiet łyżki – to **zwierciadło wypukłe**.'
  - icon: 📍
    text: 'Środek tej kuli nazywamy **środkiem krzywizny** (C). Prosta przez środek krzywizny i środek zwierciadła to **oś optyczna**.'
  - icon: 📐
    title: Jak tu działa prawo odbicia?
    text: 'Każdy promień odbija się zgodnie z [prawem odbicia](/lekcja/pp2025-sp-8-fizyka/prawo-odbicia): kąt odbicia równa się kątowi padania. Kąty mierzymy od **normalnej**. W każdym punkcie kuli normalna biegnie wzdłuż promienia kuli, czyli przez środek krzywizny C.'
  - icon: ↗️
    title: Dlatego promienie skręcają różnie
    text: 'W lustrze płaskim normalne są wszędzie równoległe. W zwierciadle kulistym w każdym punkcie normalna jest nachylona inaczej. Dlatego równoległe promienie po odbiciu przestają być równoległe.'
done: Zobaczmy to
```

## Promienie w zwierciadłach

```scene
model: fizyka/zwierciadla-kuliste
title: Bieg promieni w zwierciadłach
caption: 'Wybierz zwierciadło i źródło światła. Punkt świecący możesz przeciągać. Każdy promień odbija się dokładnie według prawa odbicia. Przerywane linie to przedłużenia promieni odbitych w głąb zwierciadła – samo światło tam nie dociera.'
height: 470
controls:
  - id: zwierciadlo
    label: Zwierciadło
    type: choice
    value: wklesle
    options:
      - { value: plaskie, label: płaskie }
      - { value: wklesle, label: wklęsłe }
      - { value: wypukle, label: wypukłe }
  - id: zrodlo
    label: Światło
    type: choice
    value: rownolegle
    options:
      - { value: rownolegle, label: promienie równoległe }
      - { value: punkt, label: punkt świecący }
  - { id: odleglosc, label: Odległość punktu, type: slider, min: 4, max: 22, step: 1, value: 18, unit: cm }
  - { id: normalne, label: Normalne i kąty, type: toggle, value: false }
steps:
  - title: Lustro płaskie
    text: 'Na lustro płaskie padają promienie równoległe – na przykład od dalekiej lampy. Po odbiciu nadal są równoległe.'
    state: { zwierciadlo: plaskie, zrodlo: rownolegle, odleglosc: 18, normalne: false }
  - title: Zwierciadło wklęsłe
    text: 'Te same promienie padają na zwierciadło wklęsłe. Po odbiciu **zbiegają się** w jednym miejscu na osi optycznej.'
    state: { zwierciadlo: wklesle, zrodlo: rownolegle, odleglosc: 18, normalne: false }
  - title: Prawo odbicia w każdym punkcie
    text: 'Szare przerywane linie to normalne – przechodzą przez środek krzywizny C. Dla górnego promienia kąt padania α i kąt odbicia β są równe. Tak samo jest w każdym innym punkcie.'
    state: { zwierciadlo: wklesle, zrodlo: rownolegle, odleglosc: 18, normalne: true }
  - title: Ognisko i ogniskowa
    text: 'Punkt, w którym zbiegają się promienie równoległe do osi, to **ognisko** F. Leży w połowie drogi między zwierciadłem a środkiem krzywizny. Odległość ogniska od zwierciadła to **ogniskowa** f – tu 10 cm.'
    focus: ognisko
    state: { zwierciadlo: wklesle, zrodlo: rownolegle, odleglosc: 18, normalne: false }
  - title: Zwierciadło wypukłe
    text: 'Zwierciadło wypukłe **rozprasza** promienie równoległe. Po odbiciu rozchodzą się tak, jakby wybiegały z punktu za zwierciadłem. Tam spotykają się tylko ich przedłużenia – to **ognisko pozorne**.'
    state: { zwierciadlo: wypukle, zrodlo: rownolegle, odleglosc: 18, normalne: false }
  - title: Punkt przed lustrem płaskim
    text: 'Teraz światło wychodzi z jednego punktu we wszystkie strony. Po odbiciu od lustra płaskiego promienie się rozchodzą. Ich przedłużenia spotykają się za lustrem, tak samo daleko jak punkt przed nim. Tam widzisz **obraz pozorny**.'
    state: { zwierciadlo: plaskie, zrodlo: punkt, odleglosc: 8, normalne: false }
  - title: Punkt dalej niż ognisko
    text: 'Punkt świecący stoi 18 cm przed zwierciadłem wklęsłym. Promienie po odbiciu **naprawdę się przecinają** przed zwierciadłem. To **obraz rzeczywisty** – można go złapać na kartce.'
    focus: obraz
    state: { zwierciadlo: wklesle, zrodlo: punkt, odleglosc: 18, normalne: false }
  - title: Punkt w ognisku
    text: 'Przesuwamy punkt do ogniska. Promienie po odbiciu biegną **równolegle** do osi. Tak działa reflektor latarki: żarówka stoi w ognisku, a zwierciadło wysyła równoległą wiązkę daleko przed siebie.'
    state: { zwierciadlo: wklesle, zrodlo: punkt, odleglosc: 10, normalne: false }
  - title: Punkt bliżej niż ognisko
    text: 'Punkt jest 5 cm od zwierciadła. Promienie po odbiciu się rozchodzą, a ich przedłużenia spotykają się za zwierciadłem. Obraz jest pozorny i leży dalej od zwierciadła niż sam punkt – tak powiększa lusterko do makijażu.'
    state: { zwierciadlo: wklesle, zrodlo: punkt, odleglosc: 5, normalne: false }
  - title: Punkt przed zwierciadłem wypukłym
    text: 'Zwierciadło wypukłe zawsze rozprasza promienie. Obraz punktu jest pozorny i leży za zwierciadłem, bliżej niż ognisko.'
    state: { zwierciadlo: wypukle, zrodlo: punkt, odleglosc: 12, normalne: false }
  - title: Twoja kolej
    text: 'Wybierz zwierciadło wklęsłe i punkt świecący. Przesuwaj punkt od 22 cm do 4 cm. W którym miejscu obraz rzeczywisty zmienia się w pozorny?'
    state: { zwierciadlo: wklesle, zrodlo: punkt, odleglosc: 22, normalne: false }
parts:
  - id: zwierciadlo
    name: Zwierciadło
    text: 'Wycinek kuli o promieniu 20 cm (albo płaskie lustro). Kreski z tyłu pokazują stronę, która nie odbija światła.'
  - id: os
    name: Oś optyczna
    text: 'Prosta przez środek zwierciadła i środek krzywizny C.'
  - id: srodek
    name: Środek krzywizny C
    text: 'Środek kuli, z której wycięto zwierciadło. Normalna w każdym punkcie zwierciadła przechodzi przez C.'
  - id: ognisko
    name: Ognisko F
    text: 'Tu zbiegają się promienie równoległe do osi odbite od zwierciadła wklęsłego. W wypukłym – tylko ich przedłużenia.'
  - id: ogniskowa
    name: Ogniskowa f
    text: 'Odległość ogniska od zwierciadła. W zwierciadle kulistym to połowa promienia kuli: f = R : 2.'
  - id: promienie
    name: Promienie
    text: 'Każdy odbija się według prawa odbicia: kąt odbicia równa się kątowi padania, oba mierzone od normalnej.'
  - id: przedluzenia
    name: Przedłużenia
    text: 'Przedłużenia promieni odbitych w głąb zwierciadła. Światło tam nie dociera, ale oko widzi obraz tam, gdzie się spotykają.'
  - id: zrodlo
    name: Punkt świecący
    text: 'Wysyła promienie we wszystkie strony. Rysujemy tylko te, które trafiają w zwierciadło.'
  - id: obraz
    name: Obraz punktu
    text: 'Pełne kółko – obraz rzeczywisty (przecinają się same promienie). Kółko z przerywanym brzegiem – obraz pozorny (przecinają się przedłużenia).'
```

```callout
kind: definicja
title: Ognisko i ogniskowa zwierciadła
text: 'Promienie równoległe do osi optycznej po odbiciu od **zwierciadła wklęsłego** zbiegają się w jednym punkcie – **ognisku** F. Po odbiciu od **zwierciadła wypukłego** rozchodzą się tak, jakby wybiegały z punktu za zwierciadłem – **ogniska pozornego**. Odległość ogniska od zwierciadła to **ogniskowa** f. W zwierciadle kulistym jest równa połowie promienia kuli: $f = \frac{R}{2}$.'
```

## Co się dzieje z promieniami z jednego punktu?

| Zwierciadło | Gdzie stoi punkt świecący | Promienie po odbiciu | Obraz punktu |
|---|---|---|---|
| płaskie | gdziekolwiek | rozchodzą się | pozorny, za lustrem, tak samo daleko |
| wklęsłe | dalej niż ognisko | zbiegają się | rzeczywisty, przed zwierciadłem |
| wklęsłe | w ognisku | biegną równolegle | brak – promienie się nie przecinają |
| wklęsłe | bliżej niż ognisko | rozchodzą się | pozorny, za zwierciadłem |
| wypukłe | gdziekolwiek | rozchodzą się | pozorny, za zwierciadłem, bliżej niż ognisko |

```callout
kind: zapamietaj
title: Obraz rzeczywisty i pozorny
text: '**Obraz rzeczywisty** powstaje tam, gdzie przecinają się same promienie. Można go zobaczyć na ekranie albo kartce. **Obraz pozorny** powstaje tam, gdzie przecinają się tylko przedłużenia promieni – za zwierciadłem. Widzi go oko, ale na ekranie go nie złapiesz, bo światło tam nie dociera.'
```

```callout
kind: ciekawostka
title: Kula czy parabola?
text: 'W scenie promienie najdalej od osi przecinają oś odrobinę bliżej zwierciadła niż ognisko. Zwierciadło kuliste skupia dokładnie tylko promienie biegnące blisko osi. W teleskopach, reflektorach samochodów i antenach satelitarnych stosuje się więc zwierciadła **paraboliczne** (ich przekrój ma kształt paraboli). Skupiają one wszystkie promienie równoległe w jednym punkcie.'
```

## Doświadczenie: okno na kartce

**Problem badawczy:** Czy zwierciadło wklęsłe daje obraz rzeczywisty i jak wyznaczyć jego ogniskową?

**Hipoteza:** Jeśli światło z dalekiego okna odbije się od zwierciadła wklęsłego, to w pewnej odległości przed zwierciadłem powstanie na kartce obraz okna. Ta odległość będzie w przybliżeniu równa ogniskowej, bo promienie z dalekiego przedmiotu są prawie równoległe.

**Potrzebujesz:** lusterka kosmetycznego powiększającego (to zwierciadło wklęsłe), białej kartki, linijki albo taśmy mierniczej. Pokój z oknem w słoneczny dzień – zasłoń pozostałe okna.

1. Stań bokiem do okna, kilka metrów od niego. Zwierciadło skieruj w stronę okna.
2. Trzymaj kartkę przed zwierciadłem, trochę z boku, żeby nie zasłaniała światła z okna.
3. Powoli przybliżaj i oddalaj kartkę, aż zobaczysz na niej ostry obraz okna.
4. Zmierz odległość kartki od zwierciadła. Powtórz pomiar trzy razy i oblicz średnią.

Nigdy nie kieruj zwierciadła wklęsłego na Słońce: skupione światło może poparzyć skórę, podpalić kartkę i uszkodzić oczy.

```reveal
title: Wyniki i wniosek
prompt: 'Jaki obraz okna zobaczysz na kartce? Co oznacza zmierzona odległość? Co zrobić, jeśli obrazu nie widać?'
hint: 'Przypomnij sobie, gdzie zbiegają się promienie równoległe po odbiciu od zwierciadła wklęsłego.'
answer: 'Na kartce widać mały, **odwrócony** obraz okna – obraz rzeczywisty, bo tworzą go same promienie, które padają na kartkę. Okno jest daleko, więc promienie z każdego jego punktu są prawie równoległe i zbiegają się blisko ogniska. Zmierzona odległość to w przybliżeniu **ogniskowa** zwierciadła (dla typowych lusterek kosmetycznych – od kilkunastu do kilkudziesięciu centymetrów). **Wniosek:** zwierciadło wklęsłe daje obraz rzeczywisty, a pomiar pozwala wyznaczyć ogniskową. Jeśli obrazu nie widać, pokój jest za jasny – zasłoń inne okna albo zgaś światło; sprawdź też, czy używasz strony powiększającej lusterka.'
```

## Gdzie spotykasz zwierciadła kuliste?

```match
title: Połącz zwierciadło z zastosowaniem
pairs:
  - { left: reflektor latarki, right: 'wklęsłe – żarówka w ognisku, wiązka równoległa' }
  - { left: kuchenka słoneczna, right: 'wklęsłe – skupia promienie Słońca na garnku' }
  - { left: teleskop zwierciadlany, right: 'wklęsłe – zbiera słabe światło gwiazd' }
  - { left: lusterko do makijażu, right: 'wklęsłe – twarz bliżej niż ognisko, obraz powiększony' }
  - { left: lustro na skrzyżowaniu, right: 'wypukłe – pokazuje szeroki kawałek drogi' }
  - { left: lusterko boczne w samochodzie, right: 'wypukłe – większe pole widzenia, mniejsze obrazy' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Która strona łyżki działa jak zwierciadło wypukłe?
    options:
      - text: spód łyżki (grzbiet)
        correct: true
      - text: strona, którą nabiera się zupę
        feedback: To strona wklęsła – błyszczy od „środka kuli”.
      - text: obie strony działają tak samo
        feedback: Strony łyżki są różne – jedna jest wklęsła, druga wypukła.
  - question: Promień pada na zwierciadło kuliste. Wzdłuż jakiej prostej leży normalna w punkcie padania?
    options:
      - text: wzdłuż prostej przechodzącej przez środek krzywizny C
        correct: true
      - text: zawsze wzdłuż osi optycznej
        feedback: Tylko w samym środku zwierciadła. W innych punktach normalna jest nachylona – przechodzi przez C.
      - text: równolegle do powierzchni zwierciadła
        feedback: Normalna jest zawsze prostopadła do powierzchni w punkcie padania.
  - question: Zwierciadło kuliste ma promień krzywizny 30 cm. Ile wynosi jego ogniskowa?
    options:
      - text: 15 cm
        correct: true
      - text: 30 cm
        feedback: 'Ognisko leży w połowie drogi między zwierciadłem a środkiem krzywizny: $f = R : 2$.'
      - text: 60 cm
        feedback: 'To dwa razy więcej niż promień krzywizny. Ogniskowa to jego połowa: $30\ \text{cm} : 2 = 15\ \text{cm}$.'
  - question: Gdzie trzeba ustawić żarówkę w reflektorze latarki, żeby wiązka była równoległa?
    options:
      - text: w ognisku zwierciadła wklęsłego
        correct: true
      - text: w środku krzywizny
        feedback: Promienie z punktu w środku krzywizny wracają do tego samego punktu, a nie biegną równolegle.
      - text: przed zwierciadłem wypukłym
        feedback: Zwierciadło wypukłe zawsze rozprasza promienie.
  - question: Dlaczego obrazu w zwierciadle wypukłym nie da się złapać na kartce?
    options:
      - text: Bo jest pozorny – za zwierciadłem przecinają się tylko przedłużenia promieni.
        correct: true
      - text: Bo jest za mały.
        feedback: Wielkość nie ma znaczenia. Na kartce widać tylko obraz utworzony przez same promienie.
      - text: Bo zwierciadło wypukłe pochłania światło.
        feedback: Zwierciadło odbija światło. Obraz jest pozorny, bo za zwierciadłem przecinają się tylko przedłużenia promieni.
```

## Podsumowanie

- **Zwierciadło kuliste** to wycinek kuli: **wklęsłe** odbija światło od wewnętrznej strony, **wypukłe** – od zewnętrznej.
- Prawo odbicia obowiązuje w każdym punkcie zwierciadła. Normalna przechodzi przez środek krzywizny C, dlatego w różnych punktach promienie skręcają różnie.
- Zwierciadło wklęsłe **skupia** promienie równoległe do osi w **ognisku** F. Wypukłe je **rozprasza** – w ognisku pozornym spotykają się tylko przedłużenia. Ogniskowa $f = \frac{R}{2}$.
- Promienie z punktu dalej niż ognisko zwierciadło wklęsłe zbiera w **obraz rzeczywisty**. Promienie z punktu w ognisku kieruje równolegle do osi. Lustro płaskie, zwierciadło wypukłe i wklęsłe z punktem bliżej niż ognisko dają **obraz pozorny**.
- Zwierciadła wklęsłe są w reflektorach, teleskopach i lusterkach powiększających, a wypukłe – na skrzyżowaniach i w lusterkach samochodów.
