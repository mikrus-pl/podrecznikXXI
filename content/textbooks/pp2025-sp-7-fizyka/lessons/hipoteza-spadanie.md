---
title: "Hipoteza: czy cięższe spada szybciej?"
requirements: ["I.2", "II.16"]
minutes: 45
status: szkic
goals:
  - dowiesz się, czym jest hipoteza i jak ją sprawdzić,
  - przekonasz się, że nawet bardzo „oczywista” hipoteza może być fałszywa,
  - wyjaśnisz, dlaczego w powietrzu niektóre ciała spadają wolniej.
keywords: [hipoteza, przewidywanie, doświadczenie, wniosek, spadanie, opór powietrza, próżnia]
---

## Gumka i kartka

Weź do jednej ręki gumkę do mazania, a do drugiej kartkę z zeszytu. Unieś obie na tę samą wysokość i puść w tej samej chwili.

Gumka uderza o podłogę od razu, a kartka szybuje, kołysze się i ląduje dużo później. Wniosek wydaje się oczywisty: **cięższe spada szybciej**.

Tak myślał też Arystoteles, jeden z najsłynniejszych uczonych starożytnej Grecji. Przez prawie dwa tysiące lat mało kto w to wątpił. Sprawdźmy, czy miał rację.

## Hipoteza – przypuszczenie, które można sprawdzić

```steps
title: Od pytania do hipotezy
steps:
  - icon: ❓
    text: '**Pytanie badawcze:** czy czas spadania ciała zależy od jego masy?'
  - icon: 💡
    text: '**Hipoteza** to przypuszczalna odpowiedź na pytanie badawcze. Na przykład: „Cięższe ciała spadają szybciej niż lżejsze”.'
  - icon: 🔮
    text: '**Przewidywanie** mówi, co zobaczysz w doświadczeniu, jeśli hipoteza jest prawdziwa: „Jeśli puszczę jednocześnie jabłko (150 g) i stalową kulkę (33 g), jabłko spadnie pierwsze”.'
  - icon: 🧪
    text: '**Doświadczenie** rozstrzyga. Jeśli wynik zgadza się z przewidywaniem, hipoteza się **potwierdza**. Jeśli nie – hipotezę trzeba **odrzucić** albo poprawić.'
  - title: Odwaga badacza
    text: 'Najwięcej uczą hipotezy **ryzykowne** – takie, które łatwo mogą okazać się fałszywe. Nie bój się, że Twoja hipoteza nie przejdzie testu. To też jest odkrycie!'
done: Sprawdzamy!
```

```callout
kind: definicja
title: Hipoteza
text: '**Hipoteza** to przypuszczenie, które da się sprawdzić doświadczeniem albo obserwacją. Z hipotezy wynika **przewidywanie** – co powinno się wydarzyć, jeśli hipoteza jest prawdziwa.'
```

## Laboratorium spadania

W laboratorium są dwie wysokie szklane rury. Na górze każdej jest zaczep (elektromagnes), który puszcza ciało w dokładnie tej samej chwili co drugi. Stopery mierzą czas spadania z wysokości 2 m. Pompa potrafi wypompować z rur powietrze.

Przejdź przewodnik, a potem sprawdzaj własne pary ciał.

```scene
model: fizyka/spadanie
title: Czy cięższe spada szybciej?
caption: Wybierz ciała w obu rurach („zgnieciona” i „płaska” to ta sama kartka papieru, 5 g). Ruch jest zwolniony 4 razy, ale stopery pokazują prawdziwy czas spadania.
height: 520
controls:
  - id: lewe
    label: Lewa rura
    type: choice
    value: stal
    options:
      - { value: stal, label: stal }
      - { value: jablko, label: jabłko }
      - { value: pingpong, label: pingpong }
      - { value: papier, label: zgnieciona }
      - { value: kartka, label: płaska }
      - { value: piorko, label: piórko }
  - id: prawe
    label: Prawa rura
    type: choice
    value: jablko
    options:
      - { value: stal, label: stal }
      - { value: jablko, label: jabłko }
      - { value: pingpong, label: pingpong }
      - { value: papier, label: zgnieciona }
      - { value: kartka, label: płaska }
      - { value: piorko, label: piórko }
  - { id: powietrze, label: Powietrze w rurach, type: toggle, value: true }
  - { id: slady, label: "Ślady co 0,1 s", type: toggle, value: false }
steps:
  - title: Dwa ciała, jedna chwila
    text: Zaczepy puszczają oba ciała w **tej samej chwili**. Po lewej stalowa kulka (33 g), po prawej jabłko (150 g) – prawie pięć razy cięższe. **Przewiduj:** które spadnie pierwsze?
    focus: zaczep
    state: { lewe: stal, prawe: jablko, powietrze: true, slady: false }
  - title: Remis!
    text: 'Oba czasy wynoszą około **0,64 s**. Jabłko wcale nie wyprzedziło kulki. Przewidywanie się nie sprawdziło – hipoteza „cięższe spada szybciej” ma kłopot.'
    focus: miarka
  - title: A jednak kartka przegrywa
    text: 'Zamieńmy jabłko na płaską kartkę (5 g). Kartka spada około **1,6 s** – dwa i pół raza dłużej. Może jednak chodzi o masę? Kartka jest przecież lekka…'
    focus: cialo-prawe
    state: { lewe: stal, prawe: kartka, powietrze: true }
  - title: Ta sama kartka, inny kształt
    text: 'Najsprytniejsze doświadczenie: po lewej **zgnieciona** kartka, po prawej **płaska** kartka. Masa jest **taka sama** – 5 g. A czasy spadania są zupełnie różne! Skoro masa jest ta sama, to różnicy nie może robić masa.'
    focus: cialo-lewe
    state: { lewe: papier, prawe: kartka, powietrze: true }
  - title: Winne jest powietrze
    text: 'Spadające ciało musi rozpychać **powietrze**. Płaska kartka ma dużą powierzchnię, więc powietrze mocno ją hamuje. To hamowanie nazywamy **oporem powietrza**.'
    focus: powietrze
  - title: Wypompujmy powietrze
    text: 'Włączamy pompę. W rurach nie zostaje powietrze – jest **próżnia**. Teraz zgnieciona i płaska kartka lądują **jednocześnie**, po 0,64 s.'
    focus: pompa
    camera: [1.9, 1.5, 3.8]
    target: [0.4, 0.95, 0]
    state: { lewe: papier, prawe: kartka, powietrze: false }
  - title: Piórko i stalowa kulka
    text: 'W próżni nawet piórko spada tak samo szybko jak stalowa kulka, choć jest od niej sto kilkadziesiąt razy lżejsze. Tak samo spadałyby na Księżycu, gdzie nie ma powietrza.'
    focus: cialo-prawe
    state: { lewe: stal, prawe: piorko, powietrze: false }
  - title: Zdjęcie co 0,1 sekundy
    text: 'Żółte kropki pokazują, gdzie było ciało co 0,1 s. Odstępy między kropkami **rosną** – spadające ciało coraz bardziej się rozpędza. Włącz powietrze i sprawdź, jak wyglądają kropki płaskiej kartki.'
    focus: miarka
    state: { lewe: stal, prawe: kartka, powietrze: false, slady: true }
parts:
  - id: cialo-lewe
    name: Ciało w lewej rurze
    text: Wybierasz je pierwszym wyborem pod modelem. Masa jest podana nad rurą.
  - id: cialo-prawe
    name: Ciało w prawej rurze
    text: Wybierasz je drugim wyborem pod modelem. Porównuj ciała **parami**.
  - id: rury
    name: Szklane rury
    text: Wysokie rury o wysokości ponad 2 m. W rurach można zostawić powietrze albo je wypompować.
  - id: powietrze
    name: Powietrze
    text: Powietrze składa się z drobin, których nie widać. W modelu pokazujemy je jako kropki. Spadające ciało musi je rozpychać – to **opór powietrza**.
  - id: pompa
    name: Pompa próżniowa
    text: Wypompowuje powietrze z rur. Gdy powietrza nie ma, mówimy, że w rurze jest **próżnia**.
  - id: miarka
    name: Miarka
    text: Pokazuje wysokość w metrach. Żółta kreska to wysokość, z której puszczamy ciała (2 m).
  - id: zaczep
    name: Zaczepy
    text: Elektromagnesy trzymają ciała i puszczają je w **tej samej chwili**. Ręką trudno puścić dwa ciała naraz – zaczepy usuwają ten kłopot.
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: 'Czasy spadania obliczyliśmy z prawdziwych mas i rozmiarów ciał. Prawdziwa płaska kartka nie spada jednak równo: szybuje na boki i obraca się. W modelu kołysze się tylko dla ozdoby. Kropki powietrza są narysowane umownie – prawdziwych drobin powietrza nie zobaczysz nawet pod mikroskopem.'
```

## Co wynika z doświadczeń?

Zbierzmy wyniki (spadanie z wysokości 2 m):

| ciało | masa | czas w powietrzu | czas w próżni |
|---|---|---|---|
| stalowa kulka | 33 g | 0,64 s | 0,64 s |
| jabłko | 150 g | 0,64 s | 0,64 s |
| piłeczka pingpongowa | 2,7 g | 0,67 s | 0,64 s |
| zgnieciona kartka | 5 g | 0,68 s | 0,64 s |
| płaska kartka | 5 g | 1,6 s | 0,64 s |
| piórko | 0,2 g | ok. 4 s | 0,64 s |

```callout
kind: zapamietaj
title: Wniosek
text: 'W **próżni** wszystkie ciała spadają jednakowo szybko, niezależnie od masy. W **powietrzu** spadanie spowalnia **opór powietrza**. Najbardziej hamuje on ciała lekkie i o dużej powierzchni – kartkę, piórko, liść. Hipoteza „cięższe zawsze spada szybciej” okazała się **fałszywa**.'
```

Zwróć uwagę na piłeczkę pingpongową. Ma ten sam kształt co kulka stalowa, a spada trochę dłużej. W powietrzu masa ma więc pewne znaczenie – ale tylko dlatego, że jest powietrze.

## Jak to było naprawdę?

Około 400 lat temu włoski uczony **Galileusz** zauważył, że hipoteza Arystotelesa prowadzi do sprzeczności. Wyobraź sobie ciężki kamień przywiązany sznurkiem do lekkiego. Lekki powinien hamować ciężki, więc razem spadną wolniej niż sam ciężki kamień. Ale razem są przecież **cięższe** niż sam ciężki kamień, więc powinny spadać szybciej! Oba wnioski nie mogą być prawdziwe naraz.

W 1971 roku astronauta David Scott z misji Apollo 15 upuścił na Księżycu jednocześnie młotek i sokole pióro. Oba spadły na powierzchnię Księżyca w tej samej chwili. Na Księżycu nie ma powietrza, więc nic nie hamowało pióra.

```callout
kind: ciekawostka
title: Nauka to rozmowa
text: Hipoteza Arystotelesa przetrwała wieki, bo zgadzała się z codziennym doświadczeniem – liście naprawdę spadają wolniej niż kamienie. Dopiero staranne doświadczenia i rozumowanie pokazały, że przyczyną jest powietrze, a nie masa. Nauka ciągle się poprawia.
```

## Doświadczenie do domu: kartka i książka

Potrzebujesz: książki (twarda okładka) i kartki mniejszej niż okładka.

1. Puść obok siebie książkę i kartkę z tej samej wysokości. Zapisz, co zobaczysz.
2. Połóż kartkę **na** książce i puść książkę. Zanim puścisz, zapisz przewidywanie: czy kartka zostanie w tyle?
3. Zgnieć kartkę w ciasną kulkę i puść ją obok książki.

```reveal
title: Co się stanie w kroku 2 i dlaczego?
prompt: Kartka leży na książce. Czy podczas spadania oddzieli się od książki?
hint: Pomyśl, co hamuje kartkę, gdy spada sama. Czy na książce to coś nadal działa?
answer: 'Kartka spada **razem** z książką i się nie oddziela. Książka rozpycha powietrze przed sobą i osłania kartkę, więc opór powietrza prawie na nią nie działa. Bez oporu powietrza kartka spada tak samo szybko jak książka – dokładnie jak w próżni.'
```

## Dyskusja

Porozmawiajcie w grupach:

- Dlaczego warto sprawdzać nawet hipotezy, które „wszyscy znają”?
- Kuba twierdzi: „Ciężkie spada szybciej, bo przecież kamień spada szybciej niż liść”. Jakie doświadczenie pokażecie Kubie, żeby sprawdzić jego hipotezę?

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Czym jest hipoteza?
    options:
      - text: przypuszczeniem, które można sprawdzić doświadczeniem
        correct: true
      - text: prawem fizyki, które zawsze jest prawdziwe
        feedback: Hipoteza może okazać się fałszywa. Właśnie dlatego ją sprawdzamy.
      - text: wynikiem pomiaru
        feedback: Wynik pomiaru dostajemy z doświadczenia. Hipoteza jest przed doświadczeniem.
  - question: Zgnieciona kartka spada szybciej niż płaska kartka. Co z tego wynika?
    options:
      - text: Czas spadania w powietrzu zależy od kształtu ciała.
        correct: true
      - text: Zgnieciona kartka jest cięższa.
        feedback: To ta sama kartka – ma tę samą masę.
      - text: Cięższe ciała spadają szybciej.
        feedback: W tym doświadczeniu masy są równe, więc o masie nic się nie dowiemy.
    explanation: Masa się nie zmieniła, zmienił się kształt. Zmiana kształtu zmieniła opór powietrza.
  - question: Jak spadają piórko i stalowa kulka w rurze, z której wypompowano powietrze?
    options:
      - text: jednakowo szybko
        correct: true
      - text: kulka znacznie szybciej
        feedback: Tak jest w powietrzu. W próżni nie ma oporu powietrza.
      - text: piórko szybciej
  - question: Hipoteza nie zgodziła się z wynikiem doświadczenia. Co robi badacz?
    options:
      - text: odrzuca albo poprawia hipotezę i sprawdza nową
        correct: true
      - text: zmienia wyniki, żeby pasowały do hipotezy
        feedback: Tak nie wolno! Wyniki są ważniejsze od hipotezy.
      - text: przestaje badać
    explanation: Fałszywa hipoteza to też odkrycie – wiemy już, że świat działa inaczej.
```

## Podsumowanie

- **Hipoteza** to przypuszczalna odpowiedź na pytanie badawcze. Wynika z niej **przewidywanie**, które sprawdzamy doświadczeniem.
- Doświadczenie może hipotezę **potwierdzić** albo **obalić**. Obalona hipoteza też uczy.
- W **próżni** wszystkie ciała spadają jednakowo szybko, niezależnie od masy.
- W powietrzu ciała hamuje **opór powietrza** – najmocniej lekkie ciała o dużej powierzchni.
