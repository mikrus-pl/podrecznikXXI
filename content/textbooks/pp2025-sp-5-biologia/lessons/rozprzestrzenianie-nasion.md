---
title: "Jak podróżują nasiona?"
requirements: ["II.4.4.e"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego roślinom opłaca się rozsiewać nasiona daleko,'
  - 'opiszesz cztery sposoby rozprzestrzeniania się nasion i owoców,'
  - 'powiążesz budowę owocu albo nasienia ze sposobem jego podróży,'
  - 'rozpoznasz po wyglądzie owocu, jak podróżuje.'
keywords: [rozprzestrzenianie się nasion, owoc, nasiono, wiatr, aparat lotny, skrzydlak, zwierzęta, owoce czepne, woda, samorzutne rozsiewanie]
---

## Dlaczego nie tuż obok?

Wielki klon wytwarza co roku tysiące nasion. Gdyby wszystkie spadły pod koroną, młode klony wyrosłyby w cieniu. Zabrakłoby im światła do fotosyntezy. Korzenie starego drzewa zabrałyby im wodę i sole mineralne.

Dlatego roślinom opłaca się wysyłać nasiona jak najdalej. Część trafi w miejsca, gdzie jest więcej światła i mniej konkurentów – roślin, które potrzebują tego samego. Tak rośliny zasiedlają też nowe tereny – na przykład polanę po pożarze albo porzucone pole.

Roślina nie może sama zanieść nasion daleko. Niosą je wiatr, woda i zwierzęta. Niektóre rośliny same wyrzucają nasiona z owocu. Często podróżuje cały owoc z nasionami w środku.

## Cztery sposoby podróży

```scene
model: biologia/nasiona-podroz-i-kielkowanie
title: 'Jak podróżują nasiona?'
caption: 'Schemat, nie w skali – owoce i nasiona są powiększone. Wybierz sposób pod sceną i kliknij „Puść nasiona”.'
height: 480
start: steps
params: { widok: rozsiewanie, sposob: wiatr, koniec: false }
controls:
  - id: sposob
    label: Sposób
    type: choice
    value: wiatr
    options:
      - { value: wiatr, label: wiatr }
      - { value: zwierzeta, label: zwierzęta }
      - { value: woda, label: woda }
      - { value: samorzutnie, label: sama roślina }
steps:
  - title: Wiatr
    text: 'Owocki **mniszka** mają **puch** – lekki aparat lotny, który działa jak spadochron. Kliknij „Puść nasiona” i zobacz, jak daleko poniesie je wiatr.'
    focus: przystosowanie
    state: { sposob: wiatr, koniec: false }
  - title: Zwierzęta zjadają owoce
    text: 'Kos zjada soczysty owoc **jarzębiny** i odlatuje. Nasiono w twardej osłonce przechodzi przez jego przewód pokarmowy i wypada z odchodami daleko od drzewa.'
    focus: droga
    state: { sposob: zwierzeta, koniec: false }
  - title: Owoce z haczykami
    text: 'Owoc **łopianu** – rzep – ma haczyki. Czepia się sierści zwierząt albo ubrań ludzi i podróżuje razem z nimi.'
    focus: przystosowanie
    state: { sposob: zwierzeta, koniec: true }
  - title: Woda
    text: 'Owocki **olchy** zawierają powietrze, więc nie toną. Spadają do strumienia i płyną z prądem, czasem bardzo daleko.'
    focus: nasiona
    state: { sposob: woda, koniec: false }
  - title: Sama roślina
    text: 'Dojrzały owoc **niecierpka** – torebka – pęka przy najlżejszym dotyku. Jego ścianki gwałtownie się zwijają i wyrzucają nasiona na odległość nawet dwóch metrów. To rozsiewanie **samorzutne**.'
    focus: przystosowanie
    state: { sposob: samorzutnie, koniec: false }
parts:
  - id: roslina
    name: Roślina rodzicielska
    text: 'Roślina, na której dojrzały owoce i nasiona.'
  - id: przystosowanie
    name: Przystosowanie do podróży
    text: 'Budowa owocu albo nasienia, która pomaga w podróży: puch, haczyki, powietrze w środku, pękająca torebka.'
  - id: nasiona
    name: Nasiona i owoce w podróży
    text: 'Z każdego z nich może wyrosnąć nowa roślina – jeśli trafi na dobre warunki.'
  - id: droga
    name: Droga podróży
    text: 'Kto albo co niesie nasiona: wiatr, zwierzę, woda albo sama roślina.'
```

## Przystosowania do podróży

Po budowie owocu poznasz, jak podróżuje. Zobacz więcej przykładów.

| sposób | przystosowanie | przykłady |
|---|---|---|
| wiatr | puch (aparat lotny), skrzydełka albo bardzo małe, lekkie nasiona | mniszek, oset, wierzba, klon, jesion, lipa, brzoza, sosna |
| zwierzęta zjadające owoce | soczyste, barwne owoce; nasiona w twardej osłonce | jarzębina, czereśnia, borówka, bez czarny |
| zwierzęta – owoce czepne | haczyki i kolce czepiają się sierści | łopian, przytulia, uczep |
| zwierzęta robiące zapasy | zakopane na zimę nasiona – część zostaje zapomniana | żołędzie (sójka), orzechy laskowe (wiewiórka) |
| mrówki | nasiona z mięsistym, pożywnym dodatkiem | fiołek, glistnik |
| woda | lekkie owoce z powietrzem w środku | olcha, grzybień, kokos |
| sama roślina | owoc pęka i wyrzuca nasiona | niecierpek, groch, łubin, fiołek |

```callout
kind: ciekawostka
title: 'Sójka – leśny ogrodnik'
text: 'Jesienią jedna sójka zakopuje w ziemi nawet kilka tysięcy żołędzi – na zimę. Nie odnajdzie wszystkich. Z zapomnianych żołędzi wyrastają młode dęby, często setki metrów od starego drzewa.'
```

```callout
kind: ciekawostka
title: 'Rzep na kurtce'
text: 'W 1941 roku szwajcarski inżynier wrócił ze spaceru z psem. Obaj byli obsypani rzepami łopianu. Inżynier obejrzał rzepy pod mikroskopem i zobaczył drobne haczyki. Tak powstał pomysł zapięcia na rzepy – dziś mają je buty i plecaki.'
```

```callout
kind: uwaga
title: 'Człowiek też rozsiewa nasiona'
text: 'Nasiona podróżują na naszych butach, kołach samochodów i w ziemi z doniczek. Tak do polskich lasów trafiły rośliny z innych kontynentów. Niektóre, jak niecierpek gruczołowaty z Himalajów, rozrastają się tak bardzo, że wypierają rośliny rodzime.'
```

## Poćwicz

```match
title: 'Połącz owoc ze sposobem podróży'
pairs:
  - { left: 'owocek mniszka z puchem', right: 'niesie go wiatr' }
  - { left: 'jagoda borówki', right: 'zjadają ją ptaki' }
  - { left: 'rzep łopianu z haczykami', right: 'czepia się sierści' }
  - { left: 'owocek olchy z powietrzem', right: 'płynie z wodą' }
  - { left: 'torebka niecierpka', right: 'pęka i wyrzuca nasiona' }
```

```reveal
title: 'Zadanie – dlaczego czerwone i słodkie?'
prompt: 'Owoce, które zjadają ptaki, są zwykle czerwone albo czarne i słodkie, a nasiona mają w nich twardą osłonkę. Wyjaśnij, do czego roślinie potrzebna jest każda z tych cech.'
hint: 'Pomyśl o ptaku, który szuka jedzenia, i o tym, co dzieje się z nasionem w jego przewodzie pokarmowym.'
answer: 'Wyraźny **kolor** sprawia, że ptak łatwo zauważa owoc wśród liści. **Słodki miąższ** – mięsista część owocu – to nagroda – ptak chętnie go zjada i odlatuje. **Twarda osłonka** chroni nasiono przed strawieniem, więc wypada ono z odchodami całe i może wykiełkować daleko od rośliny.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o podróże nasion'
questions:
  - question: 'Dlaczego roślinom opłaca się rozsiewać nasiona daleko od siebie?'
    options:
      - text: 'Bo pod rośliną rodzicielską młodym roślinom brakuje światła, wody i soli mineralnych.'
        correct: true
      - text: 'Bo nasiona w pobliżu rośliny nie mogą kiełkować.'
        feedback: 'Mogą kiełkować, ale młode rośliny w cieniu i obok korzeni dorosłej rośliny rosną słabo.'
      - text: 'Bo roślina nie lubi swoich nasion.'
        feedback: 'Chodzi o konkurencję o światło, wodę i sole mineralne.'
  - question: 'Jak podróżują owoce klonu ze skrzydełkami?'
    options:
      - text: 'z wiatrem'
        correct: true
      - text: 'z wodą'
        feedback: 'Skrzydełka działają w powietrzu – owoc wiruje jak śmigło i wiatr go unosi.'
      - text: 'w sierści zwierząt'
        feedback: 'Do sierści czepiają się owoce z haczykami, np. łopianu.'
  - question: 'Zaznacz wszystkie owoce, które rozsiewają zwierzęta.'
    multiple: true
    options:
      - text: 'owoce jarzębiny'
        correct: true
      - text: 'żołędzie'
        correct: true
      - text: 'rzepy łopianu'
        correct: true
      - text: 'owocki mniszka z puchem'
        feedback: 'Puch to aparat lotny – owocki mniszka niesie wiatr.'
  - question: 'Które przystosowanie pomaga owocom podróżować z wodą?'
    options:
      - text: 'Powietrze w środku owocu, dzięki któremu owoc nie tonie.'
        correct: true
      - text: 'Haczyki na powierzchni.'
        feedback: 'Haczyki pomagają czepiać się sierści zwierząt.'
      - text: 'Słodki miąższ.'
        feedback: 'Słodki miąższ zachęca zwierzęta do zjedzenia owocu.'
  - question: 'Torebka niecierpka pęka i wyrzuca nasiona. Jak nazywamy taki sposób rozsiewania?'
    options:
      - text: 'samorzutny – nasiona rozsiewa sama roślina'
        correct: true
      - text: 'przez wiatr'
        feedback: 'Wiatr nie jest tu potrzebny – nasiona wyrzucają zwijające się ścianki owocu.'
      - text: 'przez zwierzęta'
        feedback: 'Wystarczy lekki dotyk, nawet kropli deszczu – owoc pęka sam.'
```

## Podsumowanie

- Roślinom opłaca się rozsiewać nasiona **daleko**: młode rośliny mają wtedy więcej światła, wody i soli mineralnych, a gatunek zasiedla nowe miejsca.
- **Wiatr** niesie lekkie owoce i nasiona z puchem albo skrzydełkami (mniszek, klon, brzoza, sosna).
- **Zwierzęta** zjadają soczyste owoce, przenoszą owoce z haczykami w sierści i zakopują nasiona na zimę (jarzębina, łopian, dąb).
- **Woda** niesie owoce z powietrzem w środku (olcha, kokos).
- **Sama roślina** wyrzuca nasiona z pękającego owocu (niecierpek, groch, łubin).
