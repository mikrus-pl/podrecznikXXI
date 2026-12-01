---
title: "Przewodnik czy izolator? Badamy to w obwodzie"
requirements: ["VI.3", "VI.15.c"]
minutes: 45
status: szkic
goals:
  - zaplanujesz i przeprowadzisz badanie, czy dana substancja przewodzi prąd,
  - odróżnisz przewodniki od izolatorów i podasz ich przykłady,
  - wyjaśnisz, dlaczego amperomierz jest czulszym próbnikiem niż żarówka,
  - wyjaśnisz, co przenosi ładunek w metalu, a co w wodzie z solą.
keywords: [przewodnik, izolator, obwód elektryczny, żarówka, amperomierz, elektrony swobodne, jony, woda z solą]
---

## Plastik na miedzi

Przetnij stary kabel od ładowarki. W środku są błyszczące miedziane druciki, a dookoła – plastikowa osłonka. Elektryk pracuje narzędziami z gumowymi albo plastikowymi rączkami.

Te materiały nie są dobrane przypadkiem. Przez miedź prąd płynie łatwo, a przez plastik i gumę – praktycznie wcale. Jak sprawdzić, do której grupy należy dana substancja? Wystarczy prosty obwód.

## Przewodniki i izolatory

Z lekcji [Co płynie w przewodzie?](/lekcja/pp2025-sp-8-fizyka/co-plynie-w-przewodzie) wiesz, że w metalu są **elektrony swobodne**. Pole elektryczne w przewodzie popycha je wszystkie naraz – i płynie prąd.

```callout
kind: definicja
title: Przewodnik i izolator
text: '**Przewodnik** to substancja, w której są ładunki mogące się swobodnie przemieszczać – dlatego płynie przez nią prąd. Przykłady: metale (miedź, aluminium, żelazo), grafit, woda z rozpuszczoną solą, ciało człowieka. **Izolator** to substancja, w której takich ładunków prawie nie ma – prąd przez nią praktycznie nie płynie. Przykłady: plastik, guma, szkło, porcelana, suche drewno, papier, suche powietrze.'
```

Nie każdy przewodnik przewodzi tak samo dobrze. Właśnie to – oprócz samego podziału – zobaczysz w badaniu.

## Planujemy badanie

```steps
title: Jak to zbadać?
steps:
  - icon: ❓
    title: Problem badawczy
    text: 'Które z przygotowanych materiałów przewodzą prąd elektryczny, a które są izolatorami?'
  - icon: 💡
    title: Hipoteza
    text: 'Zapisz ją, zanim zaczniesz. Na przykład: „Metale przewodzą prąd, a plastik, guma, szkło i drewno – nie”. Dopisz, co sądzisz o graficie i o wodzie.'
  - icon: 🔋
    title: Przyrządy
    text: 'Bateria 4,5 V, żarówka w oprawce, amperomierz, przewody i dwa zaciski. Próbki: drut miedziany, gwóźdź, folia aluminiowa, rysik ołówka, plastikowa słomka, gumka, patyczek, szklany pręcik, papier, woda z kranu, woda z solą.'
  - icon: 🔌
    title: Obwód
    text: 'Łączymy szeregowo: bateria – żarówka – amperomierz – zacisk… próbka …zacisk – z powrotem do baterii. Próbka zamyka obwód. Jeśli przewodzi, płynie prąd.'
  - icon: 🧪
    title: Najpierw próba kontrolna
    text: 'Zaczynamy od kawałka miedzianego drutu. Jeśli żarówka nie świeci nawet z nim, wina leży w obwodzie (luźny styk, słaba bateria), a nie w próbkach.'
  - icon: 📋
    title: Pomiary
    text: 'Każdą próbkę wpinamy między zaciski i zapisujemy w tabeli: czy żarówka świeci (jasno, słabo, wcale) i co pokazuje amperomierz.'
done: Do dzieła
```

Bezpieczeństwo: używaj tylko baterii. **Nigdy** nie badaj przewodnictwa w gniazdku sieciowym. Nie łącz zacisków samym drutem bez żarówki – to zwarcie, bateria szybko się grzeje i rozładowuje.

## Wirtualna pracownia

```scene
model: fizyka/przewodnik-czy-izolator
title: Badamy próbki
caption: 'Wybierz próbkę pod rysunkiem. Model: bateria 4,5 V, żarówka o stałym oporze, próbki długości ok. 5 cm. Strzałki na przewodach pokazują umowny kierunek prądu – im wyraźniejsze, tym większy prąd. Wyniki dla wody zależą od tego, ile soli jest w niej rozpuszczonej.'
height: 450
controls:
  - id: probka
    label: Próbka
    type: choice
    value: brak
    options:
      - { value: brak, label: nic }
      - { value: miedz, label: miedź }
      - { value: gwozdz, label: gwóźdź }
      - { value: folia, label: folia aluminiowa }
      - { value: grafit, label: grafit }
      - { value: plastik, label: plastik }
      - { value: guma, label: gumka }
      - { value: drewno, label: drewno }
      - { value: szklo, label: szkło }
      - { value: papier, label: papier }
      - { value: woda, label: woda z kranu }
      - { value: woda-sol, label: woda z solą }
      - { value: destylowana, label: woda destylowana }
  - { id: amperomierz, label: Amperomierz w obwodzie, type: toggle, value: true }
steps:
  - title: Obwód z przerwą
    text: 'Między zaciskami nic nie ma. Obwód jest otwarty: żarówka nie świeci, amperomierz pokazuje zero.'
    state: { probka: brak, amperomierz: true }
  - title: Próba kontrolna – miedź
    text: 'Wpinamy miedziany drut. Żarówka świeci jasno, amperomierz pokazuje ok. 280 mA. Obwód działa.'
    state: { probka: miedz, amperomierz: true }
  - title: Plastik
    text: 'Plastikowa słomka. Żarówka nie świeci, amperomierz pokazuje zero. Plastik jest **izolatorem**.'
    state: { probka: plastik, amperomierz: true }
  - title: Grafit
    text: 'Rysik ołówka to grafit – odmiana węgla. Żarówka świeci, ale słabiej niż z miedzią. Grafit **przewodzi**, tylko gorzej niż metal.'
    state: { probka: grafit, amperomierz: true }
  - title: Woda z kranu
    text: 'Elektrody w wodzie z kranu. Żarówka nie świeci – ale amperomierz pokazuje ok. 2 mA. Prąd płynie, tylko jest za słaby, żeby rozgrzać żarnik.'
    state: { probka: woda, amperomierz: true }
  - title: Bez amperomierza
    text: 'Gdybyśmy mieli tylko żarówkę, uznalibyśmy wodę z kranu za izolator. Amperomierz wykrywa dużo słabszy prąd – jest **czulszym** próbnikiem.'
    state: { probka: woda, amperomierz: false }
  - title: Woda z solą
    text: 'Rozpuszczamy w wodzie dużo soli. Żarówka słabo świeci, a natężenie prądu wzrosło kilkadziesiąt razy. Sól daje wodzie ładunki, które mogą się przemieszczać.'
    state: { probka: woda-sol, amperomierz: true }
  - title: Twoja kolej
    text: 'Zbadaj pozostałe próbki: gwóźdź, folię, gumkę, drewno, szkło, papier i wodę destylowaną. Wpisz wyniki do tabeli w zeszycie.'
    state: { probka: brak, amperomierz: true }
parts:
  - id: bateria
    name: Bateria
    text: 'Źródło napięcia 4,5 V. Jej pole elektryczne popycha ładunki w całym obwodzie.'
  - id: zarowka
    name: Żarówka
    text: 'Świeci, gdy płynie przez nią dość duży prąd – wtedy żarnik rozgrzewa się do białości. Słaby prąd jej nie rozgrzeje.'
  - id: amperomierz
    name: Amperomierz
    text: 'Mierzy natężenie prądu. Wpina się go szeregowo. Wykrywa nawet tysięczne części ampera.'
  - id: zaciski
    name: Zaciski
    text: 'Między nimi wpinamy próbkę. Ciecze badamy w zlewce z dwiema metalowymi blaszkami – elektrodami.'
  - id: probka
    name: Próbka
    text: 'Badany materiał. Jeśli przewodzi, zamyka obwód i płynie prąd.'
  - id: przewody
    name: Przewody
    text: 'Miedziane druty w izolacji. Łączą wszystkie elementy w jeden zamknięty obwód.'
```

## Wyniki i wnioski

Wyniki takiego badania układają się w cztery grupy:

| Grupa | Próbki | Żarówka | Amperomierz |
|---|---|---|---|
| dobre przewodniki | miedź, stal (gwóźdź), aluminium | świeci jasno | ok. 280 mA |
| słabsze przewodniki | grafit, woda z solą | świeci słabo | ok. 110–160 mA |
| przewodzą bardzo słabo | woda z kranu | nie świeci | kilka mA |
| izolatory | plastik, guma, szkło, suche drewno, papier, woda destylowana | nie świeci | 0,00–0,02 mA |

```callout
kind: zapamietaj
title: Co przenosi ładunek?
text: 'W **metalach** i w **graficie** ładunek przenoszą elektrony swobodne. W **wodzie z solą** – jony: sól rozpada się w wodzie na jony dodatnie (jony sodu) i ujemne (jony chlorkowe), które wędrują do elektrod. Czysta, destylowana woda prawie nie ma jonów, dlatego jest izolatorem. Woda z kranu zawiera trochę rozpuszczonych soli i przewodzi słabo.'
```

```steps
title: Co zrobić, gdy wynik wyjdzie inaczej?
steps:
  - icon: 🔎
    title: Grafit nie przewodzi?
    text: 'Zaciski muszą dotykać samego grafitu, nie drewna ołówka. Zastrugaj ołówek z obu stron albo użyj rysika do ołówka automatycznego.'
  - icon: 💧
    title: Woda z kranu przewodzi jak woda z solą?
    text: 'To możliwe – w niektórych miejscowościach woda zawiera więcej rozpuszczonych soli. Porównaj wynik z wodą destylowaną i z wodą z solą.'
  - icon: 🪵
    title: Drewno przewodzi?
    text: 'Mokre drewno zawiera wodę z solami mineralnymi i może słabo przewodzić. Izolatorem jest tylko drewno **suche**.'
  - icon: 🔋
    title: Nic nie świeci
    text: 'Powtórz próbę kontrolną z miedzią. Sprawdź styki i baterię.'
done: Rozumiem
```

```callout
kind: uwaga
title: Ciało człowieka przewodzi
text: 'W ciele człowieka jest woda z rozpuszczonymi solami, więc ciało jest przewodnikiem. Mokra skóra przewodzi jeszcze lepiej niż sucha. Dlatego nie dotykamy urządzeń elektrycznych mokrymi rękami i nie używamy ich w wannie. Przy wysokim napięciu nawet „izolatory” mogą przewodzić – piorun przebija powietrze.'
```

```reveal
title: Zadanie – co wybrać na rączkę śrubokręta elektryka?
prompt: 'Elektryk ma do wyboru rączkę z aluminium, z drewna albo z twardego plastiku. Którą wybierze i dlaczego? Czy drewno jest równie dobrym wyborem jak plastik?'
hint: 'Pomyśl, co by się stało z drewnem w wilgotnej piwnicy.'
answer: 'Wybierze **plastik**. Aluminium jest przewodnikiem – prąd mógłby popłynąć przez narzędzie do ręki. Suche drewno jest izolatorem, ale wilgotne zaczyna przewodzić, więc jest gorszym wyborem. Plastik nie wchłania wody i pozostaje izolatorem także w wilgotnym miejscu.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Po co w badaniu najpierw wpinamy kawałek miedzianego drutu?
    options:
      - text: Żeby sprawdzić, czy sam obwód działa (próba kontrolna).
        correct: true
      - text: Żeby naładować baterię.
        feedback: Drut nie ładuje baterii. Sprawdzamy nim, czy styki, żarówka i bateria są w porządku.
      - text: Żeby rozgrzać żarówkę przed pomiarami.
        feedback: Żarówki nie trzeba rozgrzewać. Miedź, dobry przewodnik, pokazuje, czy obwód działa.
  - question: Żarówka nie świeci, ale amperomierz pokazuje 3 mA. Co wiemy o próbce?
    options:
      - text: Przewodzi, ale bardzo słabo.
        correct: true
      - text: Jest dobrym izolatorem.
        feedback: Przez dobry izolator prąd praktycznie nie płynie. Tu płyną 3 mA.
      - text: Jest dobrym przewodnikiem.
        feedback: Dobry przewodnik dałby prąd na tyle duży, że żarówka by świeciła.
  - question: Dlaczego woda z solą przewodzi lepiej niż woda destylowana?
    options:
      - text: Bo sól rozpada się w wodzie na jony, które mogą się przemieszczać.
        correct: true
      - text: Bo sól zawiera elektrony swobodne jak metal.
        feedback: W wodzie z solą ładunek niosą jony, a nie elektrony swobodne.
      - text: Bo woda z solą jest cięższa.
        feedback: Masa nie ma tu znaczenia. Liczą się ładunki, które mogą się przemieszczać.
  - question: Które materiały są przewodnikami?
    multiple: true
    options:
      - { text: grafit, correct: true }
      - { text: aluminium, correct: true }
      - text: suche drewno
        feedback: Suche drewno jest izolatorem.
      - text: szkło
        feedback: Szkło jest izolatorem.
    explanation: 'Grafit i aluminium mają elektrony swobodne. Suche drewno i szkło – nie.'
  - question: Dlaczego przewód w kablu ma osłonkę z plastiku?
    options:
      - text: Plastik jest izolatorem i nie przepuszcza prądu na zewnątrz – do ręki ani do innych przewodów.
        correct: true
      - text: Plastik przyspiesza elektrony w miedzi.
        feedback: Osłonka nie zmienia ruchu elektronów w środku. Chroni otoczenie przed prądem.
      - text: Plastik przewodzi lepiej niż miedź.
        feedback: Jest odwrotnie – plastik jest izolatorem, a miedź bardzo dobrym przewodnikiem.
```

## Podsumowanie

- **Przewodniki** (metale, grafit, woda z solą, ciało człowieka) mają ładunki, które mogą się swobodnie przemieszczać. **Izolatory** (plastik, guma, szkło, suche drewno, papier) – praktycznie nie mają.
- Czy substancja przewodzi, sprawdzamy w obwodzie: bateria, żarówka albo amperomierz i badana próbka połączone szeregowo.
- Badanie zaczynamy od próby kontrolnej z przewodnikiem, żeby wykluczyć usterkę obwodu.
- Amperomierz jest czulszy niż żarówka: wykrywa prąd, który jest za słaby, by rozgrzać żarnik.
- W metalu ładunek przenoszą elektrony swobodne, a w wodzie z solą – jony.
