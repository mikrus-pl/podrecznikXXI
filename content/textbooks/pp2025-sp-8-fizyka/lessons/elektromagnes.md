---
title: "Elektromagnes: magnes, który można wyłączyć"
requirements: ["VII.5"]
minutes: 45
status: szkic
goals:
  - opiszesz budowę elektromagnesu i wyjaśnisz, jak działa,
  - wyznaczysz bieguny elektromagnesu i sprawdzisz, od czego zależy jego siła,
  - opiszesz, jak elektromagnes oddziałuje z magnesem,
  - podasz przykłady zastosowania elektromagnesów.
keywords: [elektromagnes, zwojnica, rdzeń, bieguny, reguła prawej dłoni, dźwig elektromagnetyczny, dzwonek, przekaźnik, głośnik]
---

## Dźwig na złomowisku

Na złomowisku dźwig opuszcza nad stos złomu wielki płaski krążek. Krążek unosi karoserię samochodu i przenosi ją nad prasę. Operator naciska przycisk – i karoseria spada.

Krążek to magnes, ale niezwykły: można go **włączyć i wyłączyć**. Zwykły magnes ze sklepu trzymałby złom cały czas. Jak zbudować magnes z wyłącznikiem?

## Od przewodu do zwojnicy

W lekcji [Magnes, kompas i prąd](/lekcja/pp2025-sp-8-fizyka/magnes-kompas-prad) igła kompasu odchylała się obok przewodu z prądem. Wokół przewodu z prądem jest pole magnetyczne – linie pola to okręgi wokół drutu.

```steps
title: Jak z drutu zrobić magnes?
steps:
  - icon: ➖
    text: 'Pole wokół prostego przewodu jest słabe – ledwo odchyla igłę kompasu.'
  - icon: 🌀
    text: 'Zwijamy drut w spiralę, zwój przy zwoju. Taki zwinięty przewód nazywamy **zwojnicą** (albo cewką).'
  - icon: ➕
    text: 'W środku zwojnicy pola wszystkich zwojów skierowane są w tę samą stronę i **dodają się**. Im więcej zwojów, tym silniejsze pole.'
  - icon: 🧲
    text: 'Zwojnica z prądem zachowuje się jak magnes sztabkowy: ma biegun **N** na jednym końcu i biegun **S** na drugim.'
  - icon: 🔩
    title: Rdzeń
    text: 'Do środka wkładamy pręt z miękkiego żelaza – **rdzeń**. Pole zwojnicy porządkuje jego domeny i rdzeń staje się silnym magnesem. Gdy wyłączamy prąd, domeny w miękkim żelazie wracają do bezładu i magnes znika.'
done: Zbudujmy go
```

```callout
kind: definicja
title: Elektromagnes
text: '**Elektromagnes** to zwojnica z rdzeniem z miękkiego żelaza, przez którą płynie prąd. Jest magnesem tylko wtedy, gdy płynie prąd. Ma dwa bieguny, N i S, jak magnes sztabkowy.'
```

## Laboratorium elektromagnesu

```scene
model: fizyka/elektromagnes
title: Elektromagnes i spinacze
caption: 'Zmieniaj natężenie prądu, liczbę zwojów i rdzeń. Rysujemy tylko część zwojów. Niebieskie strzałki na przednich zwojach pokazują umowny kierunek prądu. Model nie uwzględnia nasycenia rdzenia – w prawdziwym elektromagnesie siła przy bardzo dużym prądzie rośnie coraz wolniej.'
height: 450
params: { tryb: elektromagnes }
controls:
  - { id: wlacznik, label: Wyłącznik, type: toggle, value: true }
  - { id: prad, label: Natężenie prądu, type: slider, min: 0, max: 2, step: 0.5, value: 1, unit: A }
  - id: zwoje
    label: Liczba zwojów
    type: choice
    value: 100
    options:
      - { value: 50, label: "50" }
      - { value: 100, label: "100" }
      - { value: 200, label: "200" }
  - { id: rdzen, label: Żelazny rdzeń, type: toggle, value: true }
  - id: kierunek
    label: Kierunek prądu
    type: choice
    value: a
    options:
      - { value: a, label: w jedną stronę }
      - { value: b, label: w drugą stronę }
  - { id: linie, label: Linie pola, type: toggle, value: false }
  - { id: magnes, label: Magnes obok, type: toggle, value: false }
steps:
  - title: Prąd nie płynie
    text: 'Zwojnica ma 100 zwojów nawiniętych na żelazny rdzeń. Wyłącznik jest otwarty – prąd nie płynie. Elektromagnes nie jest magnesem i spinacze leżą na stole.'
    state: { wlacznik: false, prad: 1, zwoje: 100, rdzen: true, kierunek: a, linie: false, magnes: false }
  - title: Włączamy prąd
    text: 'Płynie prąd o natężeniu 1 A. Na końcach zwojnicy pojawiają się bieguny **N** i **S**, a elektromagnes podnosi spinacze.'
    state: { wlacznik: true, prad: 1, zwoje: 100, rdzen: true, kierunek: a, linie: false, magnes: false }
  - title: Jak magnes sztabkowy
    text: 'Linie pola wychodzą z bieguna N, okrążają zwojnicę i wracają do bieguna S. Wyglądają tak samo jak wokół magnesu sztabkowego.'
    focus: linie
    state: { wlacznik: true, prad: 1, zwoje: 100, rdzen: true, kierunek: a, linie: true, magnes: false }
  - title: Większy prąd
    text: 'Zwiększamy natężenie prądu do 2 A. Pole jest silniejsze, więc elektromagnes podnosi więcej spinaczy.'
    state: { wlacznik: true, prad: 2, zwoje: 100, rdzen: true, kierunek: a, linie: false, magnes: false }
  - title: Więcej zwojów
    text: 'Przy tym samym prądzie nawijamy dwa razy więcej zwojów. Pola zwojów się dodają – elektromagnes znowu jest silniejszy.'
    state: { wlacznik: true, prad: 2, zwoje: 200, rdzen: true, kierunek: a, linie: false, magnes: false }
  - title: Bez rdzenia
    text: 'Wyjmujemy rdzeń. Zwojnica nadal ma bieguny, ale jej pole jest wiele razy słabsze – nie podniesie ani jednego spinacza. To rdzeń robi z niej mocny magnes.'
    state: { wlacznik: true, prad: 2, zwoje: 200, rdzen: false, kierunek: a, linie: true, magnes: false }
  - title: Odwracamy prąd
    text: 'Zamieniamy bieguny baterii. Prąd płynie w drugą stronę i bieguny elektromagnesu **zamieniają się miejscami**.'
    state: { wlacznik: true, prad: 1, zwoje: 100, rdzen: true, kierunek: b, linie: true, magnes: false }
  - title: Elektromagnes i magnes – przyciąganie
    text: 'Obok stoi magnes na wózku, zwrócony do elektromagnesu biegunem N. Prawy koniec elektromagnesu to biegun S – bieguny różnoimienne się **przyciągają**.'
    state: { wlacznik: true, prad: 2, zwoje: 100, rdzen: true, kierunek: a, linie: false, magnes: true }
  - title: Elektromagnes i magnes – odpychanie
    text: 'Odwracamy prąd. Prawy koniec elektromagnesu to teraz biegun N – bieguny jednoimienne się **odpychają**. Kierunkiem prądu sterujemy więc tym, czy magnes jest przyciągany, czy odpychany.'
    state: { wlacznik: true, prad: 2, zwoje: 100, rdzen: true, kierunek: b, linie: false, magnes: true }
  - title: Twoja kolej
    text: 'Wyłącz prąd. Magnes nadal jest lekko przyciągany – dlaczego? Potem znajdź ustawienie, przy którym elektromagnes podniesie dokładnie 6 spinaczy.'
    state: { wlacznik: true, prad: 1, zwoje: 100, rdzen: true, kierunek: a, linie: false, magnes: true }
parts:
  - id: zwojnica
    name: Zwojnica
    text: 'Miedziany drut w izolacji, nawinięty zwój przy zwoju. Gdy płynie przez niego prąd, pola wszystkich zwojów się dodają.'
  - id: rdzen
    name: Rdzeń
    text: 'Pręt z miękkiego żelaza. Pole zwojnicy namagnesowuje go i wzmacnia pole elektromagnesu wiele razy – w dobrze zbudowanym elektromagnesie nawet kilkaset razy.'
  - id: bieguny
    name: Bieguny
    text: 'Elektromagnes ma biegun N i biegun S. Zamieniają się miejscami, gdy zmienimy kierunek prądu.'
  - id: linie
    name: Linie pola
    text: 'Na zewnątrz biegną od bieguna N do bieguna S, w środku zwojnicy – od S do N. Tak samo jak w magnesie sztabkowym.'
  - id: bateria
    name: Bateria
    text: 'Źródło prądu. Zamiana jej biegunów odwraca kierunek prądu w zwojnicy.'
  - id: wylacznik
    name: Wyłącznik
    text: 'Otwiera i zamyka obwód – czyli włącza i wyłącza elektromagnes.'
  - id: spinacze
    name: Spinacze
    text: 'Stalowe spinacze. Ich liczba pokazuje, jak silny jest elektromagnes.'
  - id: magnes
    name: Magnes na wózku
    text: 'Zwrócony do elektromagnesu biegunem N. Strzałka pokazuje, czy jest przyciągany, czy odpychany.'
```

## Gdzie jest biegun N?

Bieguny elektromagnesu wyznaczamy **regułą prawej dłoni**.

```callout
kind: zapamietaj
title: Reguła prawej dłoni dla zwojnicy
text: 'Obejmij zwojnicę prawą dłonią tak, żeby cztery zgięte palce wskazywały kierunek prądu w zwojach (od + do − baterii). Odchylony kciuk wskaże wtedy **biegun N** zwojnicy.'
```

Sprawdź regułę na scenie: w kroku „Włączamy prąd” prąd w przednich zwojach płynie w górę. Gdy obejmiesz zwojnicę prawą dłonią tak, żeby palce z przodu biegły w górę, kciuk wskaże w lewo – i tam jest biegun N.

```callout
kind: zapamietaj
title: Od czego zależy siła elektromagnesu?
text: 'Elektromagnes jest tym silniejszy, im **większe natężenie prądu**, im **więcej zwojów** ma zwojnica i im lepszy jest **rdzeń** (z miękkiego żelaza). Kierunek prądu decyduje o tym, gdzie jest biegun N, a gdzie S.'
```

## Doświadczenie: elektromagnes z gwoździa

**Problem badawczy:** Czy elektromagnes z większą liczbą zwojów podnosi więcej spinaczy?

**Hipoteza:** Jeśli zwiększymy liczbę zwojów przy tej samej baterii, elektromagnes podniesie więcej spinaczy.

**Potrzebujesz:** dużego stalowego gwoździa (ok. 10 cm), ok. 2 m cienkiego drutu miedzianego w izolacji, baterii 4,5 V, małych stalowych spinaczy, taśmy klejącej.

1. Nawiń na gwóźdź **20 zwojów** drutu, ciasno, zwój przy zwoju. Zostaw wolne końce drutu i usuń z nich izolację.
2. Dotknij końcówkami drutu biegunów baterii. Zbliż gwóźdź do kupki spinaczy i policz, ile podniósł. Odłącz baterię.
3. Powtórz pomiar jeszcze dwa razy i oblicz średnią.
4. Dowiń drugą warstwę – razem **40 zwojów**. Tą samą baterią i tymi samymi spinaczami powtórz pomiary.
5. Na koniec odłącz baterię, gdy gwóźdź trzyma spinacze. Co się stanie?

Bateria i drut szybko się nagrzewają – zamykaj obwód tylko na kilka sekund. Nie używaj zasilacza ani gniazdka.

```reveal
title: Wyniki i wniosek
prompt: 'Jakie wyniki są spodziewane? Co mówi krok 5? Co zrobić, jeśli gwóźdź nie podnosi żadnego spinacza?'
hint: 'Przy tej samej baterii zmieniasz tylko jedną rzecz – liczbę zwojów.'
answer: 'Przy 40 zwojach gwóźdź zwykle podnosi wyraźnie więcej spinaczy niż przy 20 – pola zwojów się dodają. Średnia z trzech pomiarów zmniejsza wpływ przypadku (na przykład tego, jak spinacze się zaczepiły). Po odłączeniu baterii spinacze spadają (może zostać jeden czy dwa – gwóźdź nie jest z idealnie miękkiego żelaza). **Wniosek:** hipoteza się potwierdziła. Jeśli gwóźdź nie podnosi nic, sprawdź, czy końcówki drutu są odizolowane i dotykają biegunów, czy bateria nie jest rozładowana i czy gwóźdź jest stalowy (sprawdź go zwykłym magnesem).'
```

## Gdzie pracują elektromagnesy?

```match
title: Połącz urządzenie z tym, co robi w nim elektromagnes
pairs:
  - { left: dźwig na złomowisku, right: podnosi złom i puszcza go po wyłączeniu prądu }
  - { left: zamek w drzwiach z domofonem, right: po naciśnięciu przycisku zwalnia zatrzask drzwi }
  - { left: dzwonek elektryczny, right: 'przyciąga młoteczek, który uderza w czaszę' }
  - { left: przekaźnik, right: słabym prądem włącza obwód z silnym prądem }
  - { left: głośnik, right: 'zwojnica z prądem raz przyciąga się, raz odpycha od magnesu i porusza membraną' }
  - { left: rezonans magnetyczny w szpitalu, right: wytwarza bardzo silne pole potrzebne do badania wnętrza ciała }
```

```callout
kind: ciekawostka
title: Pociąg, który unosi się nad torem
text: 'W kolejach magnetycznych (maglev) elektromagnesy w pociągu i w torze przyciągają się albo odpychają tak, że pociąg unosi się około centymetra nad torem. Pociąg nie ma kół, więc nie ma też tarcia kół o szyny. Taka kolej w Szanghaju jeździ z prędkością ok. 300 km/h.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Z czego składa się elektromagnes?
    options:
      - text: ze zwojnicy, przez którą płynie prąd, i rdzenia z miękkiego żelaza
        correct: true
      - text: z magnesu sztabkowego owiniętego drutem
        feedback: W elektromagnesie nie ma magnesu trwałego. Magnesem staje się rdzeń – tylko wtedy, gdy płynie prąd.
      - text: z dwóch magnesów połączonych drutem
        feedback: W elektromagnesie nie ma magnesów trwałych. Magnesem staje się rdzeń – tylko wtedy, gdy płynie prąd.
  - question: Dlaczego rdzeń elektromagnesu robi się z miękkiego żelaza, a nie ze stali hartowanej?
    options:
      - text: Bo po wyłączeniu prądu miękkie żelazo przestaje być magnesem.
        correct: true
      - text: Bo stal nie jest materiałem magnetycznym.
        feedback: Stal jest materiałem magnetycznym. Kłopot w tym, że po wyłączeniu prądu zostałaby magnesem.
      - text: Bo miękkie żelazo przewodzi prąd lepiej niż stal.
        feedback: Prąd płynie przez zwojnicę, a nie przez rdzeń. Rdzeń ma się namagnesować.
  - question: Jak zwiększyć siłę elektromagnesu?
    multiple: true
    options:
      - { text: zwiększyć natężenie prądu, correct: true }
      - { text: nawinąć więcej zwojów, correct: true }
      - text: odwrócić kierunek prądu
        feedback: To zamienia bieguny miejscami, ale nie zmienia siły.
      - text: wyjąć żelazny rdzeń
        feedback: Bez rdzenia elektromagnes jest dużo słabszy.
  - question: Biegun N magnesu zbliżamy do bieguna N elektromagnesu. Co się stanie, gdy zmienimy kierunek prądu w zwojnicy?
    options:
      - text: Odpychanie zmieni się w przyciąganie.
        correct: true
      - text: Odpychanie będzie silniejsze.
        feedback: Zmiana kierunku prądu zamienia bieguny elektromagnesu. Naprzeciw N magnesu będzie teraz biegun S.
      - text: Nic się nie zmieni.
        feedback: Zmiana kierunku prądu zamienia bieguny elektromagnesu, więc zmieni się też oddziaływanie z magnesem.
  - question: Dlaczego dźwig na złomowisku ma elektromagnes, a nie zwykły magnes?
    options:
      - text: Bo elektromagnes można wyłączyć i upuścić złom we właściwym miejscu.
        correct: true
      - text: Bo zwykły magnes nie przyciąga żelaza.
        feedback: Przyciąga – ale nie dałoby się go „wyłączyć”, żeby puścić złom.
      - text: Bo elektromagnes przyciąga też aluminium.
        feedback: Elektromagnes, tak jak zwykły magnes, przyciąga materiały magnetyczne, a nie aluminium.
```

## Podsumowanie

- **Elektromagnes** to zwojnica z prądem i rdzeniem z miękkiego żelaza. Jest magnesem tylko wtedy, gdy płynie prąd.
- Zwojnica z prądem ma bieguny N i S, jak magnes sztabkowy. Biegun N wskazuje kciuk prawej dłoni, gdy palce obejmujące zwojnicę pokazują kierunek prądu.
- Siła elektromagnesu rośnie z natężeniem prądu i z liczbą zwojów. Żelazny rdzeń wzmacnia ją wielokrotnie.
- Zmiana kierunku prądu zamienia bieguny – elektromagnes, który przyciągał magnes, zaczyna go odpychać.
- Elektromagnesy pracują w dźwigach, zamkach elektrycznych, dzwonkach, przekaźnikach, głośnikach i aparatach do rezonansu magnetycznego.
