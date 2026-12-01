---
title: "Magnes i żelazo: materiały magnetyczne"
requirements: ["VII.3"]
minutes: 45
status: szkic
goals:
  - sprawdzisz, które materiały przyciąga magnes, a które nie,
  - wyjaśnisz, jak magnes namagnesowuje kawałek żelaza,
  - odróżnisz namagnesowanie chwilowe (żelazo) od trwałego (stal),
  - podasz przykłady wykorzystania oddziaływania magnesu z żelazem.
keywords: [materiał magnetyczny, żelazo, stal, nikiel, kobalt, namagnesowanie, domeny magnetyczne, magnes trwały]
---

## Nie każdy metal

Magnes trzyma się drzwi lodówki, ale nie trzyma się aluminiowej puszki po napoju. Przyciąga gwóźdź, ale nie miedzianą rurkę ani złotą obrączkę. Puszkę po groszku przyciąga, a puszki po napoju – nie, choć obie są metalowe.

To, czy magnes coś przyciągnie, nie zależy więc od tego, czy przedmiot jest metalowy. Zależy od tego, **z jakiego** metalu jest zrobiony.

## Materiały magnetyczne

```steps
title: Sprawdź magnesem
steps:
  - icon: 🧲
    text: 'Magnes przyciąga przedmioty z **żelaza** i ze **stali** (stal to głównie żelazo z niewielkim dodatkiem węgla i innych pierwiastków). Drzwi lodówki, gwóźdź, spinacz i puszka po groszku są ze stali.'
  - icon: ⚪
    text: 'Przyciąga też **nikiel** i **kobalt** oraz niektóre ich stopy. Te materiały nazywamy **magnetycznymi**.'
  - icon: 🥫
    text: 'Nie przyciąga **aluminium** (puszka po napoju, folia), **miedzi**, mosiądzu, srebra ani złota. Nie działa też na drewno, plastik, szkło i papier.'
  - icon: 🪙
    title: Ciekawostka z portfela
    text: 'Monety 1, 2 i 5 groszy bite od 2014 roku są ze stali pokrytej warstwą mosiądzu – magnes je przyciąga. Starsze, zrobione w całości ze stopu miedzi – nie. Sprawdź to w domu.'
done: Dlaczego tak jest?
```

```callout
kind: definicja
title: Materiały magnetyczne
text: '**Materiały magnetyczne** to substancje, które magnes wyraźnie przyciąga i które same mogą stać się magnesami. Najważniejsze z nich to **żelazo** (i stal), **nikiel** i **kobalt**. Większość innych substancji – także wiele metali, na przykład aluminium i miedź – magnes przyciąga tak słabo, że tego nie zauważamy.'
```

## Magnesiki w żelazie

W lekcji [Magnes, kompas i prąd](/lekcja/pp2025-sp-8-fizyka/magnes-kompas-prad) widać było, że każdy elektron jest maleńkim magnesem. W żelazie sąsiednie atomy ustawiają swoje magnesiki zgodnie – całymi grupami. Takie grupy nazywamy **domenami magnetycznymi**. W scenie każdą domenę rysujemy jak małą igłę kompasu.

```scene
model: fizyka/magnes-i-zelazo
title: Magnes namagnesowuje sztabkę
caption: 'Przeciągaj magnes albo używaj suwaka. Fioletowy koniec igiełki to jej biegun N. W rzeczywistości domen są miliony, a każda jest bardzo mała – rysujemy tylko dwanaście. Odległość na rysunku jest ściśnięta – prawdziwą podaje napis w centymetrach.'
height: 440
controls:
  - id: material
    label: Sztabka
    type: choice
    value: zelazo
    options:
      - { value: zelazo, label: żelazo }
      - { value: stal, label: stal }
      - { value: nikiel, label: nikiel }
      - { value: aluminium, label: aluminium }
      - { value: miedz, label: miedź }
      - { value: drewno, label: drewno }
  - { id: odleglosc, label: Odległość magnesu, type: slider, min: 0, max: 100, step: 1, value: 100 }
  - { id: magnes, label: Magnes na stole, type: toggle, value: true }
steps:
  - title: Żelazo bez magnesu
    text: 'Domeny w żelazie są ustawione **bezładnie** – każda w inną stronę. Ich pola się znoszą, więc sztabka nie jest magnesem. Spinacze leżą na stole.'
    state: { material: zelazo, odleglosc: 100, magnes: true, namagnesowana: false }
  - title: Magnes się zbliża
    text: 'Pole magnesu obraca domeny – najmocniej te najbliżej. Ustawiają się wzdłuż pola, biegunem N od magnesu. Koniec sztabki bliżej magnesu staje się biegunem **S**, więc magnes ją **przyciąga**.'
    state: { material: zelazo, odleglosc: 30, magnes: true, namagnesowana: false }
  - title: Magnes dotyka sztabki
    text: 'Prawie wszystkie domeny są ustawione zgodnie. Sztabka sama stała się magnesem – z drugiego końca zwisają spinacze.'
    state: { material: zelazo, odleglosc: 0, magnes: true, namagnesowana: false }
  - title: Zabieramy magnes
    text: 'Domeny w żelazie szybko wracają do bezładu. Sztabka przestaje być magnesem i spinacze spadają. To **namagnesowanie chwilowe**.'
    state: { material: zelazo, odleglosc: 0, magnes: false, namagnesowana: true }
  - title: Stal przy magnesie
    text: 'Stal hartowana namagnesowuje się trudniej niż żelazo – domeny obracają się dopiero w silniejszym polu, blisko magnesu.'
    state: { material: stal, odleglosc: 0, magnes: true, namagnesowana: false }
  - title: Stal bez magnesu
    text: 'Zabieramy magnes. Większość domen w stali **zostaje** ustawiona zgodnie. Stal sama stała się magnesem – to **namagnesowanie trwałe**. Tak powstają magnesy i igły kompasów.'
    state: { material: stal, odleglosc: 0, magnes: false, namagnesowana: true }
  - title: Aluminium
    text: 'W aluminium nie ma domen, które mogłyby się ustawić. Magnes może się zbliżyć – nic się nie dzieje.'
    state: { material: aluminium, odleglosc: 10, magnes: true, namagnesowana: false }
  - title: Twoja kolej
    text: 'Sprawdź nikiel, miedź i drewno. Potem weź stal, przysuń do niej magnes, zabierz go i uderz stal młotkiem (przycisk w scenie). Co się stało z domenami?'
    state: { material: nikiel, odleglosc: 100, magnes: true, namagnesowana: false }
parts:
  - id: magnes
    name: Magnes
    text: 'Magnes sztabkowy. Biegun S jest szary, biegun N – fioletowy, jak w innych scenach.'
  - id: biegun-n
    name: Biegun N magnesu
    text: 'Zwrócony do sztabki. Jego pole jest najsilniejsze tuż przy nim i szybko słabnie z odległością.'
  - id: probka
    name: Sztabka
    text: 'Badany materiał. Z żelaza, stali albo niklu staje się magnesem, gdy domeny ustawią się zgodnie.'
  - id: magnesiki
    name: Domeny magnetyczne
    text: 'Obszary, w których magnesiki atomów są już ustawione zgodnie. Pole magnesu obraca całe domeny.'
  - id: bieguny
    name: Bieguny sztabki
    text: 'Gdy domeny ustawią się zgodnie, na końcach sztabki pojawiają się bieguny. Bliżej bieguna N magnesu jest biegun S – dlatego sztabka jest przyciągana.'
  - id: spinacze
    name: Spinacze
    text: 'Namagnesowana sztabka sama przyciąga spinacze. Gdy przestaje być magnesem, spinacze spadają.'
  - id: sila
    name: Przyciąganie
    text: 'Strzałka pokazuje siłę, którą magnes działa na sztabkę. Rośnie, gdy magnes jest bliżej, a domeny bardziej uporządkowane.'
```

```callout
kind: zapamietaj
title: Dlaczego magnes przyciąga żelazo?
text: 'Magnes najpierw **namagnesowuje** żelazo: jego pole ustawia domeny zgodnie. Koniec żelaza bliższy magnesowi staje się biegunem przeciwnym do bieguna magnesu. Bieguny różnoimienne się przyciągają – i żelazo „przyskakuje” do magnesu. Dlatego magnes przyciąga żelazo **każdym** biegunem, N i S.'
```

```callout
kind: definicja
title: Namagnesowanie chwilowe i trwałe
text: '**Żelazo** (tak zwane miękkie) łatwo się namagnesowuje, ale po zabraniu magnesu prawie całkiem traci namagnesowanie – to **magnes chwilowy**. **Stal hartowana** namagnesowuje się trudniej, ale potem długo pozostaje magnesem – to **magnes trwały**. Magnes trwały można rozmagnesować: mocno nim uderzyć albo silnie go ogrzać (żelazo traci własności magnetyczne powyżej ok. 770 °C).'
```

## Doświadczenie: łańcuszek spinaczy

**Problem badawczy:** Czy stalowy spinacz przyciągnięty przez magnes sam staje się magnesem?

**Hipoteza:** Jeśli spinacz przy magnesie staje się magnesem, to przyciągnie następny spinacz.

**Potrzebujesz:** magnesu (najlepiej sztabkowego), kilku stalowych spinaczy biurowych, jednego spinacza aluminiowego albo plastikowego (jeśli masz).

1. Przyłóż spinacz do bieguna magnesu tak, żeby zwisał.
2. Dotknij dolnego końca tego spinacza drugim spinaczem. Potem trzecim, czwartym… Zapisz, ile spinaczy utworzy łańcuszek.
3. Przytrzymaj palcami górny spinacz i ostrożnie odsuń od niego magnes. Co dzieje się z łańcuszkiem?
4. Sprawdź, czy górny spinacz, już bez magnesu, przyciąga jeszcze inny spinacz.

```reveal
title: Wyniki i wniosek
prompt: 'Co zaobserwujesz w krokach 2–4? Jaki wniosek wynika z doświadczenia? Co, jeśli łańcuszek ma tylko jeden spinacz?'
hint: 'Spinacz jest ze stali, ale miękkiej – podobnej do żelaza w scenie.'
answer: 'Spinacze zwisają jeden pod drugim – każdy przyciągnięty spinacz sam stał się magnesem i przyciąga następny (zwykle uda się utworzyć łańcuszek z 3–6 spinaczy, zależnie od siły magnesu). Po odsunięciu magnesu łańcuszek się rozpada, a górny spinacz prawie nie przyciąga innych – jego namagnesowanie było **chwilowe**. **Wniosek:** hipoteza się potwierdziła. Jeśli łańcuszek ma tylko jeden spinacz, magnes jest za słaby albo spinacze są za ciężkie – użyj silniejszego magnesu albo mniejszych spinaczy. Spinacza aluminiowego ani plastikowego magnes w ogóle nie przyciągnie.'
```

## Gdzie wykorzystujemy przyciąganie żelaza?

```steps
title: Magnes i żelazo w codziennym życiu
steps:
  - icon: 🧊
    title: Drzwi lodówki
    text: 'W gumowej uszczelce drzwi jest pasek magnetyczny. Przylega do stalowej obudowy i szczelnie zamyka lodówkę.'
  - icon: ♻️
    title: Sortownia odpadów
    text: 'Taśmociąg z odpadami przejeżdża pod silnym magnesem. Stalowe puszki i złom żelazny „wyskakują” do góry, a aluminium, plastik i papier jadą dalej.'
  - icon: 👜
    title: Zapięcia i uchwyty
    text: 'Magnetyczne zapięcia torebek i drzwiczek szafek, listwy na noże, tablice magnetyczne ze stalowej blachy, namagnesowana końcówka śrubokręta, która trzyma wkręt.'
  - icon: 🧭
    title: Kompas
    text: 'Igła kompasu to namagnesowana stal – magnes trwały, który może się swobodnie obracać.'
  - icon: 💳
    title: Zapis informacji
    text: 'Pasek na starszych kartach płatniczych i taśmy w dawnych kasetach mają drobinki materiału magnetycznego. Ich namagnesowanie zapisuje informację.'
done: Rozumiem
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Które przedmioty przyciągnie magnes?
    multiple: true
    options:
      - { text: stalowy gwóźdź, correct: true }
      - { text: niklowa blaszka, correct: true }
      - text: aluminiowa puszka po napoju
        feedback: Aluminium nie jest materiałem magnetycznym.
      - text: miedziana rurka
        feedback: Miedź nie jest materiałem magnetycznym.
  - question: Dlaczego zwykły kawałek żelaza, który leży z dala od magnesu, nie jest magnesem?
    options:
      - text: Jego domeny magnetyczne są ustawione bezładnie i ich pola się znoszą.
        correct: true
      - text: W żelazie nie ma żadnych magnesików.
        feedback: Są – to domeny. Tylko bez magnesu są ustawione w różne strony.
      - text: Żelazo ma tylko biegun N.
        feedback: Nie istnieje magnes z jednym biegunem.
  - question: Biegun S magnesu zbliżamy do żelaznego gwoździa. Jakim biegunem staje się koniec gwoździa bliższy magnesowi?
    options:
      - text: N
        correct: true
      - text: S
        feedback: Gdyby był biegunem S, magnes odpychałby gwóźdź. A magnes zawsze przyciąga żelazo.
      - text: żadnym – gwóźdź nie ma biegunów
        feedback: Gwóźdź przy magnesie sam staje się magnesem, więc ma dwa bieguny.
    explanation: 'Koniec bliższy magnesowi staje się biegunem przeciwnym – dlatego magnes przyciąga żelazo każdym biegunem.'
  - question: Z czego lepiej zrobić igłę kompasu?
    options:
      - text: ze stali hartowanej – długo pozostaje magnesem
        correct: true
      - text: z miękkiego żelaza – łatwo się namagnesowuje
        feedback: Miękkie żelazo po odsunięciu magnesu prawie całkiem traci namagnesowanie. Igła szybko przestałaby działać.
      - text: z aluminium – jest lekkie
        feedback: Aluminium nie jest materiałem magnetycznym – nie da się z niego zrobić magnesu.
  - question: Jak w sortowni oddziela się stalowe puszki od aluminiowych?
    options:
      - text: Magnes przyciąga stalowe puszki, a aluminiowe jadą dalej.
        correct: true
      - text: Magnes przyciąga aluminiowe puszki, bo są lżejsze.
        feedback: O przyciąganiu decyduje rodzaj metalu, a nie masa. Aluminium nie jest magnetyczne.
      - text: Tego nie da się zrobić magnesem.
        feedback: Da się – magnes przyciąga stalowe puszki, a aluminiowych nie.
```

## Podsumowanie

- Magnes wyraźnie przyciąga tylko **materiały magnetyczne**: żelazo i stal, nikiel, kobalt. Nie przyciąga na przykład aluminium, miedzi, drewna ani plastiku.
- W materiale magnetycznym są **domeny** – obszary, w których magnesiki atomów są ustawione zgodnie. Bez magnesu domeny są ustawione bezładnie.
- Pole magnesu porządkuje domeny. Bliższy koniec żelaza staje się biegunem przeciwnym do bieguna magnesu, dlatego magnes przyciąga żelazo każdym biegunem.
- Żelazo staje się magnesem **chwilowym**, a stal hartowana – **trwałym**.
- Przyciąganie żelaza wykorzystujemy w lodówkach, sortowniach odpadów, zapięciach, kompasach i zapisie informacji.
