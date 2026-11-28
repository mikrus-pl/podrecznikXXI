---
title: "Prąd zmienny i antena: z przewodu w przestrzeń"
requirements: ["4.1", "2.p1.3"]
minutes: 45
status: szkic
goals:
  - dowiesz się, jak poruszają się elektrony w przewodzie z prądem zmiennym,
  - wyjaśnisz, dlaczego energia dociera do czajnika, choć elektrony tylko drgają w miejscu,
  - zobaczysz, jak drgające elektrony w antenie wysyłają falę elektromagnetyczną,
  - połączysz w całość to, co wiesz o ładunku, polu, prądzie i świetle.
keywords: [prąd stały, prąd zmienny, częstotliwość, antena, nadajnik, odbiornik, fala elektromagnetyczna, pole elektromagnetyczne]
---

## Elektrony, które nigdzie nie docierają

W baterii biegun dodatni jest zawsze dodatni. Pole w przewodzie ma stały zwrot, a elektrony suną ciągle w tę samą stronę. To **prąd stały**.

W gniazdku jest inaczej. Elektrownia wytwarza **prąd zmienny**: pole elektryczne w przewodzie wykonuje w Europie **50 pełnych cykli na sekundę** (tam i z powrotem) – czyli zmienia zwrot aż **100 razy w każdej sekundzie**, co setną część sekundy!

Co wtedy robią elektrony? Skoro dryfują wolniej niż ślimak, a co setną część sekundy muszą zawracać, to… nigdzie nie odpływają.

```scene
model: fizyka/przewodnik-od-srodka
title: Prąd stały i prąd zmienny od środka
caption: Porównaj ruch chmury elektronów przy prądzie stałym i zmiennym. Limonkowa obręcz pokazuje średnie położenie chmury.
height: 480
controls:
  - { id: napiecie, label: Napięcie, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
  - { id: zmienny, label: Prąd zmienny, type: toggle, value: false }
  - { id: sledz, label: Śledź jeden elektron, type: toggle, value: true }
steps:
  - title: Prąd stały
    text: Pole (żółte strzałki) ma stały zwrot. Chmura elektronów pełznie cały czas w jedną stronę – przeciwnie do strzałek.
    focus: srednia
    state: { napiecie: 100, zmienny: false, sledz: true }
  - title: Prąd zmienny
    text: Teraz pole co chwilę zmienia zwrot. Chmura elektronów kołysze się tam i z powrotem. **Nigdzie nie odpływa.**
    focus: srednia
    state: { napiecie: 100, zmienny: true, sledz: true }
  - title: Jeden elektron
    text: Śledzony elektron dalej pędzi chaotycznie. Pole tylko odrobinę przesuwa go raz w lewo, raz w prawo.
    focus: sledzony
    state: { napiecie: 100, zmienny: true, sledz: true }
  - title: W prawdziwym przewodzie
    text: W gniazdku pole wykonuje 50 pełnych drgań na sekundę (zawraca 100 razy na sekundę). Chmura elektronów kołysze się wtedy tam i z powrotem na odległość mniejszą niż **tysięczna część milimetra**.
    state: { napiecie: 100, zmienny: true }
```

```callout
kind: definicja
title: Prąd stały i prąd zmienny
text: 'Przy **prądzie stałym** elektrony przesuwają się cały czas w tę samą stronę (bateria, akumulator, ładowarka telefonu). Przy **prądzie zmiennym** kierunek ich ruchu okresowo się odwraca (gniazdko). W Polsce częstotliwość prądu w sieci wynosi **50 Hz** – czyli 50 pełnych cykli „tam i z powrotem” na sekundę.'
```

## To skąd czajnik ma energię?

Elektrony w przewodzie czajnika drgają w miejscu. Te same elektrony były w nim, gdy wyjmowano go z pudełka w sklepie. Z elektrowni nie dotarł do niego ani jeden.

A jednak woda się gotuje. Z poprzedniej lekcji wiesz dlaczego.

```steps
title: Energia płynie w jedną stronę
steps:
  - icon: 🔁
    text: Elektrony drgają tam i z powrotem. W żarniku czy grzałce zderzają się z jonami **przy każdym ruchu** – w obie strony. Grzałka grzeje bez przerwy.
  - icon: ✨
    text: Energię do grzałki dostarcza **pole elektromagnetyczne** wokół przewodów – tak samo jak przy prądzie stałym.
  - icon: ➡️
    text: 'Gdy pole elektryczne odwraca się na przeciwną stronę, razem z prądem odwraca się też pole magnetyczne. Oba zmieniają znak jednocześnie – dlatego kierunek przepływu energii **się nie odwraca**: energia płynie stale w jedną stronę, od elektrowni do czajnika.'
  - title: Wniosek
    text: 'Przy prądzie zmiennym najlepiej widać, że energię niesie **pole**, a nie elektrony. Elektrony nie ruszają się z miejsca, a energia przebywa setki kilometrów.'
done: Rozumiem!
```

## Drgający ładunek – coś Ci to przypomina?

W klasie VII była scena z ładunkiem, którym można było potrząsać. Drgający ładunek wysyłał w pole zmarszczki: **falę elektromagnetyczną**.

W przewodzie z prądem zmiennym drgają miliardy miliardów elektronów naraz, wszystkie w tym samym rytmie. Taki przewód **musi** więc wysyłać falę.

Przewód zbudowany specjalnie po to, żeby dobrze wysyłał fale, to **antena**.

```scene
model: fizyka/fala-elektromagnetyczna
title: Antena nadaje, antena odbiera
caption: W lewym pręcie prąd zmienny kołysze elektronami. Zobacz, co dzieje się w prawym.
height: 480
controls:
  - { id: czestotliwosc, label: Częstotliwość drgań, type: slider, min: 0.4, max: 1.6, step: 0.1, value: 0.8 }
  - { id: pokazE, label: Pole elektryczne, type: toggle, value: true }
  - { id: pokazB, label: Pole magnetyczne, type: toggle, value: true }
  - { id: nadajnik, label: Nadajnik włączony, type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Prąd zmienny w pręcie
    text: W antenie nadawczej prąd zmienny kołysze elektronami w górę i w dół. To drgające ładunki.
    focus: nadajnik
    state: { nadajnik: true, pokazE: false, pokazB: false, czestotliwosc: 0.8 }
  - title: Fala odrywa się od anteny
    text: Drgające elektrony zmieniają pole wokół anteny. Zmiana odrywa się i biegnie w przestrzeń – bez żadnych przewodów.
    state: { pokazE: true, pokazB: true }
  - title: Druga antena
    text: Fala dociera do drugiego pręta. Jej pole elektryczne popycha elektrony w górę i w dół, więc w antenie odbiorczej zaczyna **płynąć prąd zmienny** o dokładnie takim samym rytmie jak w nadajniku, tylko słabszy.
    focus: odbiornik
    distance: 5
  - title: Bez nadajnika – cisza
    text: Wyłączamy nadajnik. Ostatnie fale dobiegają do odbiornika i prąd w nim zanika.
    state: { nadajnik: false }
  - title: Większa częstotliwość
    text: Im szybciej drgają elektrony, tym krótsza fala. Krótszym falom wystarczają krótsze anteny – dlatego antena w telefonie mieści się w obudowie.
    state: { nadajnik: true, czestotliwosc: 1.5 }
parts:
  - id: nadajnik
    name: Antena nadawcza
    text: Metalowy pręt, w którym prąd zmienny kołysze elektronami.
  - id: odbiornik
    name: Antena odbiorcza
    text: Taki sam pręt. Pole fali wymusza w nim prąd zmienny o tej samej częstotliwości.
  - id: pole-e
    name: Pole elektryczne fali
    text: To ono popycha elektrony w antenie odbiorczej.
  - id: pole-b
    name: Pole magnetyczne fali
    text: Drga razem z polem elektrycznym, prostopadle do niego.
```

```callout
kind: zapamietaj
title: Radio w trzech zdaniach
text: 'W **nadajniku** prąd zmienny kołysze elektronami w antenie. Drgające elektrony wysyłają **falę elektromagnetyczną**. W **odbiorniku** fala kołysze elektronami w drugiej antenie – i znów mamy prąd zmienny. Tak działają radio, telewizja, telefon komórkowy, Wi-Fi i Bluetooth.'
```

```callout
kind: ciekawostka
title: Czy przewody w ścianie też nadają?
text: 'Tak, ale bardzo słabo. Antena wysyła fale dobrze wtedy, gdy jej długość jest podobna do długości fali. Fala o częstotliwości 50 Hz ma długość **6000 km** – tyle co z Polski do Indii. Przewód w ścianie jest przy niej maleńki. Antena telefonu pracuje przy miliardach drgań na sekundę, a jej fale mają kilkanaście centymetrów.'
```

## Wielkie podsumowanie: co się właściwie przemieszcza?

Dwa rozdziały – o świetle w klasie VII i o prądzie teraz – opowiadały tak naprawdę o tym samym: o **ładunkach i polu elektromagnetycznym**. Zbierzmy cały ten obraz w jednej tabeli.

| co robi ładunek | co dzieje się z polem | co się przemieszcza |
|---|---|---|
| **stoi** (naelektryzowany balon) | pole elektryczne stoi w miejscu | nic – pole jest gotowe do działania, ale żadna energia nigdzie nie płynie |
| **płynie równo w obwodzie** (prąd stały) | wokół przewodów istnieje stałe pole elektryczne i magnetyczne | elektrony przesuwają się powoli w kółko; energia płynie szybko przez pole wokół przewodów |
| **drga w przewodzie sieci** (prąd zmienny 50 Hz) | pole wokół przewodów pulsuje, ale trzyma się przewodów | elektrony tylko drgają w miejscu; energia nadal płynie w jedną stronę przez pole wzdłuż przewodów |
| **drga szybko w antenie lub w atomach** (radio, Wi-Fi, żarnik, Słońce) | zaburzenie pola odrywa się i biegnie swobodnie w przestrzeń jako fala | elektrony zostają w źródle; energia leci przez przestrzeń z prędkością światła, porcjami (fotonami) |

```steps
title: Czym jest pole elektromagnetyczne?
steps:
  - icon: 🌌
    text: 'Pole elektromagnetyczne **jest wszędzie** – w powietrzu, w metalowych przewodach i w próżni między gwiazdami. Nie jest zrobione z żadnej substancji: to podstawowy składnik świata.'
  - icon: ➕
    text: 'Jego źródłem są **ładunki elektryczne** (elektrony i protony). Pole „mówi” każdemu ładunkowi w danym punkcie, w którą stronę i jak mocno ma zostać popchnięty.'
  - icon: 🔋
    text: 'W polu zapisana jest **energia**. To właśnie pole przenosi ją wszędzie tam, gdzie jej potrzebujemy: z baterii do żarówki, z elektrowni do czajnika i ze Słońca na Ziemię.'
  - icon: 〰️
    text: 'Zmiana pola nie pojawia się natychmiast w całym kosmosie – musi dobiec. Biegnie z **prędkością światła**: albo prowadzona wzdłuż przewodów, albo swobodnie przez przestrzeń jako fala (która oddaje energię porcjami – fotonami).'
  - title: Jedno zdanie
    text: 'Prąd w przewodzie, sygnał Wi-Fi i światło ze Słońca to oblicza tej samej historii: **ładunki poruszają pole, a pole porusza ładunki**.'
done: Mam cały obraz!
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Jak poruszają się elektrony w przewodzie lampki podłączonej do gniazdka?
    options:
      - text: drgają tam i z powrotem wokół tego samego miejsca
        correct: true
      - text: płyną z elektrowni do lampki
        feedback: Przy prądzie zmiennym elektrony zawracają 100 razy na sekundę i nigdzie nie odpływają.
      - text: stoją nieruchomo
  - question: Elektrony w grzałce czajnika tylko drgają. Skąd woda dostaje energię?
    options:
      - text: Energię dostarcza pole elektromagnetyczne wokół przewodów; elektrony w grzałce zamieniają ją w ciepło przy każdym ruchu.
        correct: true
      - text: Z elektronów, które dotarły z elektrowni.
        feedback: Z elektrowni nie dociera do czajnika ani jeden elektron.
      - text: Znikąd – to złudzenie.
  - question: Co wysyła antena nadawcza?
    options:
      - text: falę elektromagnetyczną
        correct: true
      - text: elektrony
        feedback: Elektrony zostają w antenie. W przestrzeń biegnie zmiana pola.
      - text: dźwięk
        feedback: Dźwięk to drgania powietrza. Radio zamienia go na falę elektromagnetyczną i z powrotem.
  - question: Co dzieje się w antenie odbiorczej, gdy dociera do niej fala?
    options:
      - text: Pole elektryczne fali wprawia elektrony w drgania – płynie prąd zmienny.
        correct: true
      - text: Antena się nagrzewa i świeci.
      - text: Fala odbija się i wraca do nadajnika.
  - question: Co łączy prąd w przewodzie i światło?
    options:
      - text: W obu przypadkach energię przenosi pole elektromagnetyczne, a jego źródłem są ładunki elektryczne.
        correct: true
      - text: Nic – to dwa osobne działy fizyki.
        feedback: Tak myślano dwieście lat temu. Od czasów Maxwella wiemy, że to jedno i to samo pole.
      - text: W obu przypadkach przez próżnię lecą elektrony.
```

## Podsumowanie

- Przy **prądzie stałym** elektrony przesuwają się cały czas w jedną stronę. Przy **prądzie zmiennym** tylko drgają w miejscu (w domowej sieci wykonują 50 pełnych drgań na sekundę).
- Energię w obu przypadkach niesie **pole elektromagnetyczne**, zawsze od źródła do odbiornika.
- Drgające elektrony w **antenie** wysyłają falę elektromagnetyczną. W antenie odbiorczej fala wymusza prąd zmienny.
- Ładunek, który stoi, ma pole. Ładunek, który płynie, prowadzi energię polem wzdłuż przewodów. Ładunek, który drga, wysyła energię falą w przestrzeń.
- Prąd i światło to dwa oblicza **pola elektromagnetycznego**.
