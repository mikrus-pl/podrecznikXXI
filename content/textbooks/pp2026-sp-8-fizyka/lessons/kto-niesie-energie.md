---
title: "Obwód: elektrony krążą, a energia?"
requirements: ["4.1", "4.2", "3.9"]
minutes: 45
status: szkic
goals:
  - prześledzisz drogę elektronów w zamkniętym obwodzie i przekonasz się, że się nie zużywają,
  - wyjaśnisz, co bateria oddaje żarówce,
  - dowiesz się, którędy energia wędruje z baterii do żarówki,
  - wymienisz skutki przepływu prądu.
keywords: [obwód elektryczny, bateria, żarówka, energia elektryczna, pole elektromagnetyczne, przepływ energii, skutki przepływu prądu]
---

## Co ubyło z baterii?

Latarka świeciła cały wieczór i w końcu zgasła. Mówimy: „bateria się wyczerpała”.

Ale co się z niej wyczerpało? Pierwsze, co przychodzi do głowy, to elektrony: wypłynęły z baterii, „spaliły się” w żarówce i już ich nie ma.

Ta odpowiedź jest **błędna** – i warto zobaczyć dlaczego. Zważ nową baterię i zużytą na dokładnej wadze: ważą tyle samo. Elektronów jest w nich tyle samo. Ubyło czegoś innego.

## Najprostszy obwód

Bateria, dwa przewody, żarówka i wyłącznik. Przyjrzyjmy się temu, co się w takim obwodzie porusza – po kolei, warstwa po warstwie.

```scene
model: fizyka/obwod-energia
title: Obwód – co krąży, a co dociera
caption: Zamknij obwód, a potem włączaj po kolei elektrony, przepływ energii i pole. Obracaj model, żeby zajrzeć między przewody.
height: 500
controls:
  - { id: wlacznik, label: Obwód zamknięty, type: toggle, value: false }
  - { id: zwolnij, label: Zwolnij start, type: toggle, value: false }
  - { id: elektrony, label: Elektrony, type: toggle, value: false }
  - { id: energia, label: Przepływ energii, type: toggle, value: false }
  - { id: pole, label: Pole wokół przewodów, type: toggle, value: false }
steps:
  - title: Najprostszy obwód
    text: 'Bateria, dwa przewody, żarówka i wyłącznik. Wyłącznik jest otwarty, więc w obwodzie jest przerwa. Nic nie płynie i żarówka nie świeci.'
    state: { wlacznik: false, zwolnij: false, elektrony: false, energia: false, pole: false }
  - title: Zamykamy obwód
    text: 'Dźwignia opada i przerwa znika. Żarówka świeci **od razu**. Co dotarło do niej tak szybko?'
    state: { wlacznik: true, zwolnij: false, elektrony: false, energia: false, pole: false }
  - title: Ruszają wszystkie naraz
    text: 'Powtórka w zwolnionym tempie. Przewody są pełne elektronów **od początku** – bateria ich nie wlewa, tylko wprawia w ruch. Żółte punkty to czoło pola („wiadomość o włączeniu”): biegną od wyłącznika w obie strony i kogo miną, ten rusza – podobnie jak cały łańcuch rowerowy, gdy naciśniesz pedał.'
    state: { wlacznik: true, zwolnij: true, elektrony: true, energia: false, pole: false }
  - title: Krążą i wracają
    text: 'Elektron z obwódką pełznie w stronę żarówki. Wejdzie do niej jedną stroną i wyjdzie drugą – nie zużyje się. Do baterii wraca tyle elektronów, ile z niej wyszło.'
    camera: [1.9, 2.5, 5.2]
    target: [1.3, 0.45, 0.7]
    state: { wlacznik: true, zwolnij: false, elektrony: true, energia: false, pole: false }
  - title: Co zużywa żarówka?
    text: 'Skoro nie elektrony, to co? **Energię**. Bateria ją oddaje, a żarówka zamienia na światło i ciepło.'
    camera: [4.4, 2.3, 4.2]
    target: [2.6, 0.75, 0]
    state: { wlacznik: true, zwolnij: false, elektrony: true, energia: false, pole: false }
  - title: Którędy biegnie energia?
    text: 'Nie jedzie w elektronach jak w wagonikach – one pełzną wolniej niż ślimak. Energia płynie **wokół przewodów**: od baterii do żarówki, wzdłuż obu przewodów naraz.'
    state: { wlacznik: true, zwolnij: false, elektrony: true, energia: true, pole: false }
  - title: Dwa pola naraz
    text: 'Co niesie energię? **Pole elektromagnetyczne.** Między przewodami działa jego część elektryczna (żółte strzałki), a wokół każdego przewodu powstaje część magnetyczna (fioletowe pierścienie). Tam, gdzie oba składniki istnieją naraz, w przestrzeni płynie energia.'
    camera: [-0.4, 2.7, 5.6]
    target: [0.3, 0.4, 0]
    state: { wlacznik: true, zwolnij: false, elektrony: false, energia: true, pole: true }
  - title: W żarniku
    text: 'W cienkim żarniku pole rozpędza elektrony, a one zderzają się z jonami. Żarnik rozgrzewa się i świeci: jego drgające ładunki wysyłają falę elektromagnetyczną – **światło**.'
    camera: [4.3, 1.9, 2.9]
    target: [2.9, 0.95, 0]
    state: { wlacznik: true, zwolnij: false, elektrony: true, energia: true, pole: false }
parts:
  - id: bateria
    name: Bateria
    text: Źródło energii. Ma dwa bieguny – dodatni (+) i ujemny (−). Popycha elektrony, które już są w przewodach. Sama ich nie wytwarza.
  - id: przewody
    name: Przewody
    text: Miedziane przewody łączą baterię z żarówką. Są pełne elektronów swobodnych także wtedy, gdy obwód jest otwarty.
  - id: wylacznik
    name: Wyłącznik
    text: Otwarty robi w obwodzie przerwę i elektrony nie mają którędy krążyć. Zamknięty łączy przewód w całość.
  - id: zarowka
    name: Żarówka
    text: W środku jest cienki drucik – **żarnik**. Gdy płynie prąd, żarnik rozgrzewa się i świeci. Żarówka zamienia energię z baterii na światło i ciepło.
  - id: elektrony
    name: Elektrony
    text: Wypełniają całą pętlę, także baterię i żarnik. Suną od bieguna „−” przez żarówkę do bieguna „+” – bardzo powoli i wszystkie jednocześnie.
  - id: wyrozniony
    name: Elektron z obwódką
    text: Zwykły elektron, wyróżniony, żeby łatwiej go śledzić. Na przebycie jednego metra przewodu potrzebuje około czterech godzin.
  - id: pole-e
    name: Pole elektryczne
    text: Żółte strzałki między przewodami – od przewodu połączonego z „+” do przewodu połączonego z „−”. W modelu widać je przy zamkniętym obwodzie.
  - id: pole-b
    name: Pole magnetyczne
    text: Fioletowe pierścienie wokół przewodów. Wytwarza je płynący prąd, więc pojawia się dopiero po zamknięciu obwodu.
  - id: energia
    name: Przepływ energii
    text: Limonkowe strzałki. Energia płynie w przestrzeni wokół przewodów – od baterii do żarówki, wzdłuż obu przewodów. Zamknij obwód, żeby ją zobaczyć.
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: 'Elektrony w scenie okrążają obwód w kilkanaście sekund. Prawdziwe pełzną mniej niż 0,1 mm na sekundę – jeden metr przewodu pokonują w kilka godzin. Płynące limonkowe strzałki to tylko rysunek: energia nie składa się z kulek ani strzałek. Pokazują one wyłącznie, **którędy i w którą stronę** energia wędruje przez pole.'
```

## Elektrony krążą w kółko

```steps
title: Dlaczego obwód musi być zamknięty?
steps:
  - icon: 🔁
    text: Elektrony nie mają dokąd „wypłynąć”. Wychodzą z bieguna ujemnego baterii, przechodzą przez żarówkę i wracają do bieguna dodatniego. Bateria przepycha je z powrotem – i tak w kółko.
  - icon: ✂️
    text: Gdy obwód jest przerwany, elektrony nie mogą krążyć. Prąd nie płynie nigdzie, nawet w kawałku przewodu przy samej baterii.
  - icon: 🟰
    text: Do żarówki wpływa w każdej sekundzie **dokładnie tyle** elektronów, ile z niej wypływa. Żarówka żadnego nie zatrzymuje ani nie niszczy.
  - title: Wniosek
    text: 'Prąd przed żarówką i za żarówką jest **taki sam**. Elektrony się nie zużywają. Bateria nie jest zbiornikiem elektronów – jest **pompą**, która je przepycha.'
done: Dalej!
```

```callout
kind: zapamietaj
title: Częsty błąd
text: 'Nieprawda, że „prąd zużywa się w żarówce” i za żarówką jest go mniej. Elektronów wraca do baterii tyle samo, ile z niej wyszło. Żarówka zużywa **energię**, a nie elektrony.'
```

## Bateria oddaje energię

Skoro elektrony wracają, to co ubywa z baterii? **Energia.**

W baterii zachodzą reakcje chemiczne. Dzięki nim bateria może popychać elektrony – a to kosztuje energię. Gdy substancje w baterii przereagują, bateria nie ma już czym „pchać”. Wtedy mówimy, że się wyczerpała.

```steps
title: Przemiany energii w latarce
steps:
  - icon: 🔋
    text: W baterii jest zmagazynowana **energia chemiczna**.
  - icon: ⚡
    text: Bateria zamienia ją na **energię elektryczną** – energię pola, które popycha elektrony.
  - icon: 💡
    text: W żarniku elektrony zderzają się z jonami i rozgrzewają go. Energia elektryczna zamienia się w **ciepło i światło**.
  - title: Bilans
    text: 'Energia nie znika. Tyle, ile oddała bateria, tyle dostało otoczenie – jako światło i ciepło.'
done: Jasne
```

## Którędy biegnie energia?

To najciekawsze pytanie tej lekcji – i odpowiedź zaskakuje nawet dorosłych.

Nasuwa się obraz: elektrony są jak wagoniki. Ładują się energią w baterii, wiozą ją przewodem do żarówki, tam ją wysypują i puste wracają.

Ten obraz **nie może być prawdziwy**. Wiesz już dlaczego: elektrony pełzną wolniej niż ślimak. Wagonik z baterii dotarłby do żarówki po godzinach – a żarówka świeci od razu i od razu zużywa energię.

```steps
title: Energia płynie przez pole
steps:
  - icon: ➕
    text: Bateria ładuje jeden przewód trochę dodatnio, a drugi trochę ujemnie. Między przewodami jest więc **pole elektryczne**.
  - icon: 🧲
    text: W przewodach płynie prąd, a wokół prądu jest **pole magnetyczne** – to odkrycie Oersteda z klasy VII.
  - icon: ✨
    text: Tam, gdzie są oba składniki naraz, **płynie energia** – przez przestrzeń wokół przewodów, od baterii do żarówki.
  - icon: ➡️
    text: 'Wzdłuż **obu** przewodów energia płynie w tę samą stronę: do żarówki. Żadna jej część nie „wraca” drugim przewodem.'
  - icon: 💡
    text: 'Przy samej żarówce energia z pola **wnika w cienki żarnik**: pole napędza tam elektrony, one zderzają się z jonami i rozgrzewają drucik do białości. Energia pola zamienia się w ciepło i światło.'
  - title: Po co więc przewody?
    text: 'Przewody są jak **szyny**. Nie przenoszą energii w sobie jak rury z wodą – prowadzą pole elektromagnetyczne, a z nim energię, dokładnie tam, gdzie trzeba. Bez przewodów pole rozeszłoby się na wszystkie strony.'
done: Niezwykłe!
```

```callout
kind: zapamietaj
title: Trzy rzeczy, które się poruszają
text: '**Elektrony** krążą bardzo powoli w kółko po przewodach i wcale się nie zużywają. **Zmiana pola (sygnał)** biegnie wzdłuż przewodów prawie z prędkością światła, dlatego wszystkie elektrony ruszają niemal naraz. **Energia** płynie w jedną stronę, od źródła do odbiornika, przez pole elektromagnetyczne wokół przewodów.'
```

```callout
kind: ciekawostka
title: Elektrownia 300 kilometrów stąd
text: 'Gdy włączasz czajnik, energia z elektrowni oddalonej o 300 km zaczyna do niego płynąć po trochę ponad **tysięcznej części sekundy**. Żaden elektron nie przebywa tej drogi – w tym czasie każdy przesuwa się o ułamek grubości włosa (a w domowym gniazdku wręcz drga w miejscu, o czym w następnej lekcji). Przez te 300 km przebiega **pole**, prowadzone przez przewody linii wysokiego napięcia.'
```

## Skutki przepływu prądu

Prądu nie widać. Poznajemy go po tym, co robi.

| skutek | co się dzieje | gdzie to wykorzystujemy |
|---|---|---|
| **cieplny** | przewodnik się nagrzewa | czajnik, żelazko, grzejnik, bezpiecznik |
| **świetlny** | przewodnik albo gaz świeci | żarówka, dioda LED, świetlówka |
| **magnetyczny** | wokół przewodu powstaje pole magnetyczne | elektromagnes, silnik, głośnik, dzwonek |
| **chemiczny** | w cieczy zachodzą reakcje | ładowanie akumulatora, pokrywanie metali |

Wszystkie cztery możesz obserwować, budując proste obwody – to zadanie na najbliższe lekcje.

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Latarka świeciła, aż bateria się wyczerpała. Czego ubyło z baterii?
    options:
      - text: energii chemicznej
        correct: true
      - text: elektronów
        feedback: Do baterii wraca tyle elektronów, ile z niej wyszło. Zużyta bateria waży tyle samo co nowa.
      - text: prądu
        feedback: Bateria nie jest zbiornikiem prądu. Prąd to ruch ładunków, a nie substancja.
  - question: W każdej sekundzie do żarówki wpływa miliard miliardów elektronów. Ile z niej wypływa?
    options:
      - text: dokładnie tyle samo
        correct: true
      - text: mniej, bo część zamieniła się w światło
        feedback: Elektrony nie zamieniają się w światło. W światło i ciepło zamienia się energia.
      - text: żaden – zostają w żarówce
  - question: Którędy energia dociera z baterii do żarówki?
    options:
      - text: przez pole elektromagnetyczne wokół przewodów
        correct: true
      - text: wiozą ją elektrony, które przebiegają od baterii do żarówki
        feedback: Elektrony pełzną zbyt wolno. Energia dociera od razu.
      - text: tylko jednym przewodem, tym od bieguna dodatniego
        feedback: Energia płynie wzdłuż obu przewodów, w obu przypadkach w stronę żarówki.
  - question: Po co są przewody, skoro energia płynie obok nich?
    options:
      - text: Prowadzą pole, a z nim energię, do odbiornika – i zamykają drogę dla elektronów.
        correct: true
      - text: Są niepotrzebne, to tylko tradycja.
        feedback: Bez przewodów elektrony nie mogłyby krążyć, a pole rozchodziłoby się na wszystkie strony.
      - text: Magazynują energię.
  - question: Zaznacz wszystkie skutki przepływu prądu.
    multiple: true
    options:
      - { text: nagrzewanie przewodnika, correct: true }
      - { text: pole magnetyczne wokół przewodu, correct: true }
      - { text: świecenie żarówki, correct: true }
      - { text: zmniejszanie się masy przewodu }
```

## Podsumowanie

- Prąd płynie tylko w **zamkniętym obwodzie**. Elektrony krążą w kółko i **się nie zużywają**.
- Bateria jest **pompą** dla elektronów i źródłem **energii** – nie zbiornikiem elektronów.
- Żarówka zużywa energię: zamienia ją w światło i ciepło.
- Energia płynie od źródła do odbiornika **przez pole elektromagnetyczne wokół przewodów**. Przewody to pole prowadzą.
- Prąd poznajemy po skutkach: cieplnym, świetlnym, magnetycznym i chemicznym.
