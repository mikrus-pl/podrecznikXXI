---
title: Jedna komórka czy miliardy? Od komórki do organizmu
requirements: ["9.2", "2.4"]
minutes: 45
status: szkic
goals:
  - wymienisz czynności życiowe wspólne dla wszystkich organizmów,
  - opiszesz, jak jedna komórka pantofelka wykonuje wszystkie czynności życiowe,
  - uporządkujesz poziomy budowy organizmu człowieka — od komórki do organizmu,
  - wyjaśnisz, dlaczego organizm działa jak jedna całość.
keywords: [czynności życiowe, organizm jednokomórkowy, organizm wielokomórkowy, pantofelek, komórka, tkanka, narząd, układ narządów, organizm, specjalizacja komórek]
---

## Co znaczy „żyć”?

Kamień leży i nic się z nim nie dzieje. Kot je, oddycha, biega, rośnie, reaguje na Twój głos i może mieć kocięta. Różnica jest oczywista — ale jak ją opisać?

Biolodzy wymieniają **czynności życiowe**. Wykonuje je każdy organizm — od bakterii po słonia.

```callout
kind: zapamietaj
title: Czynności życiowe
text: "**Odżywianie** (pobieranie pokarmu), **oddychanie** (uwalnianie energii z pokarmu), **wydalanie** (usuwanie zbędnych produktów przemiany materii), **ruch**, **reagowanie na bodźce**, **wzrost i rozwój**, **rozmnażanie**."
```

## Pantofelek: wszystko w jednej komórce

**Pantofelek** żyje w stawach. To tylko jedna komórka — a wykonuje wszystkie czynności życiowe. Zobacz, jak to robi.

```scene
model: biologia/pantofelek
title: Pantofelek — jedna komórka, cały organizm
caption: Przewodnik pokazuje czynności życiowe pantofelka. Potem przełącz się na „Odkrywaj” i obejrzyj jego budowę.
height: 470
controls:
  - { id: swim, label: Pantofelek płynie, type: toggle }
  - { id: feeding, label: Pobieranie pokarmu, type: toggle }
steps:
  - title: Jedna komórka
    text: Pantofelek ma około 0,2 mm długości. Całe jego ciało to **jedna komórka** — i jednocześnie cały **organizm**.
    state: { swim: false, feeding: false }
  - title: Ruch
    text: Tysiące **rzęsek** biją falami. Odpychają wodę — pantofelek płynie, obracając się wokół własnej osi.
    focus: rzeski
    state: { swim: true, feeding: false }
  - title: Odżywianie
    text: Rzęski w **bruździe gębowej** napędzają wodę z bakteriami do **otworu gębowego**. Pantofelek odżywia się gotowym pokarmem.
    focus: bruzda
    state: { swim: false, feeding: true }
  - title: Trawienie
    text: Pokarm zamyka się w **wodniczkach pokarmowych**. Krążą one po komórce, a pokarm w nich się trawi.
    focus: wodniczka-pokarmowa
    state: { feeding: false }
  - title: Oddychanie
    text: Tlen z wody przenika do komórki przez **błonę komórkową**. W komórce uwalnia energię z pokarmu. Dwutlenek węgla wychodzi tą samą drogą.
    focus: blona
  - title: Wydalanie i nadmiar wody
    text: '**Wodniczki tętniące** zbierają nadmiar wody, który ciągle wnika do komórki, i rytmicznie wypychają go na zewnątrz — razem z częścią zbędnych substancji.'
    focus: wodniczka-tetniaca
  - title: Niestrawione resztki
    text: To, czego nie da się strawić, komórka usuwa przez **otwór odbytowy**. Uwaga — to nie jest wydalanie, bo te resztki nigdy nie były częścią komórki.
    focus: otwor-odbytowy
  - title: Reagowanie i rozmnażanie
    text: Pantofelek omija przeszkody i odpływa od szkodliwych substancji — **reaguje na bodźce**. Kieruje tym **jądro duże**. Gdy urośnie, **dzieli się** na dwa pantofelki.
    focus: jadro-duze
parts:
  - id: rzeski
    name: Rzęski
    text: Krótkie wypustki pokrywające całą komórkę. Służą do **ruchu** i do napędzania pokarmu do bruzdy gębowej.
  - id: blona
    name: Błona komórkowa
    text: Okrywa komórkę. Przez nią do wnętrza dostaje się **tlen**, a wychodzi **dwutlenek węgla**.
  - id: cytoplazma
    name: Cytoplazma
    text: Wnętrze komórki. Powoli krąży i przenosi wodniczki pokarmowe.
  - id: jadro-duze
    name: Jądro duże
    text: Kieruje codziennymi czynnościami życiowymi — odżywianiem, ruchem, reagowaniem na bodźce.
  - id: jadro-male
    name: Jądro małe
    text: Ważne przy rozmnażaniu.
  - id: bruzda
    name: Bruzda gębowa
    text: Zagłębienie, którym rzęski kierują wodę z pokarmem do otworu gębowego.
  - id: cytostom
    name: Otwór gębowy
    text: Tędy pokarm dostaje się do komórki.
  - id: wodniczka-pokarmowa
    name: Wodniczki pokarmowe
    text: Pęcherzyki, w których pokarm jest **trawiony**.
  - id: otwor-odbytowy
    name: Otwór odbytowy
    text: Tędy komórka usuwa **niestrawione resztki** pokarmu.
  - id: wodniczka-tetniaca
    name: Wodniczki tętniące
    text: Usuwają z komórki **nadmiar wody** i część zbędnych substancji.
```

```match
title: Czynność życiowa — jak radzi sobie z nią pantofelek?
pairs:
  - { left: ruch, right: rzęski biją falami }
  - { left: odżywianie, right: bruzda i otwór gębowy zagarniają bakterie }
  - { left: oddychanie, right: tlen przenika przez błonę komórkową }
  - { left: usuwanie nadmiaru wody, right: wodniczki tętniące }
  - { left: rozmnażanie, right: podział komórki na dwie }
```

## Wiele komórek — podział pracy

Twoje ciało to nie jedna komórka, tylko dziesiątki bilionów. Gdyby każda robiła wszystko po trochu, nic nie działałoby dobrze. Dlatego komórki **specjalizują się** — każdy rodzaj robi jedną rzecz bardzo dobrze.

```steps
title: Komórki-specjaliści
steps:
  - icon: 💪
    text: '**Komórki mięśniowe** są wydłużone i potrafią się kurczyć. Dzięki nim się ruszasz, a serce bije.'
  - icon: ⚡
    text: '**Komórki nerwowe** mają długie wypustki i przewodzą sygnały. Niektóre robią to szybciej, niż jedzie samochód na autostradzie.'
  - icon: 🩸
    text: '**Krwinki czerwone** są małe, spłaszczone i nie mają jądra. Przenoszą tlen po całym ciele.'
  - icon: 🧱
    text: '**Komórki nabłonka** przylegają ściśle do siebie jak kafelki. Tworzą osłonę — np. naskórek albo wyściółkę jamy ustnej.'
  - title: Ale uwaga
    text: Komórka-specjalista nie przeżyje sama. Krwinka nie zdobędzie pokarmu, a komórka mięśniowa nie dostarczy sobie tlenu. Komórki organizmu potrzebują siebie nawzajem.
done: Rozumiem
```

## Od komórki do organizmu

Podobne komórki, które razem wykonują to samo zadanie, tworzą **tkankę**. Z kilku tkanek zbudowany jest **narząd**. Narządy współpracują w **układach narządów**, a wszystkie układy razem tworzą **organizm**.

Zobacz to na przykładzie serca. Przewodnik zaczyna od tego, co znasz najlepiej — od całego człowieka — i krok po kroku schodzi w głąb.

```scene
model: biologia/poziomy-organizacji
title: Poziomy budowy organizmu człowieka
caption: Wybierz poziom pod modelem albo w trybie „Odkrywaj”. Skala jest umowna — w rzeczywistości komórka mięśnia sercowego jest ok. 1000 razy mniejsza od serca.
height: 520
controls:
  - id: poziom
    label: Poziom
    type: choice
    value: 4
    options:
      - { value: 0, label: komórka }
      - { value: 1, label: tkanka }
      - { value: 2, label: narząd }
      - { value: 3, label: układ narządów }
      - { value: 4, label: organizm }
  - { id: bicie, label: Serce bije, type: toggle, value: true }
steps:
  - title: Organizm
    text: To człowiek — **organizm**. Żyje dzięki temu, że wszystkie jego części pracują razem.
    state: { poziom: 4 }
  - title: Układ narządów
    text: Zajrzyjmy do środka. Oto **układ krwionośny** — serce i naczynia krwionośne. Razem rozprowadzają krew po całym ciele. Kolory są umowne — czerwone są tętnice, niebieskie żyły. Krew w żyłach nie jest niebieska, tylko ciemnoczerwona.
    state: { poziom: 3 }
  - title: Narząd
    text: Przybliżmy jeden element układu — **serce**. Serce jest **narządem**. Ma kształt, położenie i zadanie — pompuje krew. Zbudowane jest z kilku tkanek, ale najwięcej w nim tkanki mięśniowej.
    state: { poziom: 2 }
  - title: Tkanka
    text: 'Ściana serca z bliska. Widać mnóstwo podobnych, połączonych komórek. To **tkanka mięśniowa serca** — grupa komórek o podobnej budowie, które razem wykonują to samo zadanie: kurczą się.'
    state: { poziom: 1 }
  - title: Komórka
    text: Jedna **komórka mięśnia sercowego**. Jest rozgałęziona i prążkowana — prążki to włókienka, które się kurczą. Jądro leży w środku. Mitochondriów jest mnóstwo, bo serce pracuje bez przerwy. Zielonkawe płytki na końcach — **wstawki** — łączą ją z sąsiednimi komórkami.
    state: { poziom: 0 }
  - title: I z powrotem
    text: 'Komórki tworzą tkankę, tkanki — narząd, narządy — układ narządów, a układy — organizm. Każdy wyższy poziom potrafi więcej niż jego części osobno: pojedyncza komórka mięśniowa tylko się kurczy, a serce pompuje krew.'
    state: { poziom: 4 }
parts:
  - id: komorka
    name: Komórka
    text: Najmniejsza żywa część organizmu. Tu — **komórka mięśnia sercowego**, która potrafi się kurczyć.
  - id: tkanka
    name: Tkanka
    text: Zespół komórek o podobnej budowie, które razem pełnią to samo zadanie. Tu — **tkanka mięśniowa serca**.
  - id: narzad
    name: Narząd
    text: Część ciała o określonym kształcie i położeniu, zbudowana z kilku tkanek i pełniąca określone zadanie. Tu — **serce**, które pompuje krew.
  - id: uklad
    name: Układ narządów
    text: 'Narządy, które razem wykonują jedno ważne zadanie. Tu — **układ krwionośny**: serce i naczynia krwionośne rozprowadzają krew po ciele.'
  - id: organizm
    name: Organizm
    text: Wszystkie układy narządów razem — **człowiek**. Działa jako całość, bo jego układy stale współpracują.
```

```order
task: Ułóż poziomy budowy organizmu — od najmniejszego do największego.
items: [komórka, tkanka, narząd, układ narządów, organizm]
```

## Organizm to zespół

Biegniesz na autobus. Co się dzieje w Twoim ciele?

```steps
title: Jeden bieg — wiele układów
steps:
  - icon: 🦵
    text: '**Układ ruchu**: mięśnie nóg kurczą się szybko i mocno. Zużywają dużo energii i tlenu.'
  - icon: 🫁
    text: '**Układ oddechowy**: oddychasz szybciej i głębiej — do krwi trafia więcej tlenu.'
  - icon: ❤️
    text: '**Układ krwionośny**: serce bije szybciej i szybciej rozwozi tlen do mięśni.'
  - icon: 🧠
    text: '**Układ nerwowy**: steruje tym wszystkim i dba, żeby układy pracowały w tym samym rytmie.'
  - icon: 💧
    text: '**Skóra**: pocisz się — pot paruje i chłodzi rozgrzane ciało.'
  - title: Wniosek
    text: Żaden układ nie działa w pojedynkę. Organizm jest **całością** — gdy zmienia się praca jednego układu, zmienia się praca innych.
done: Rozumiem
```

## Sprawdź się

```quiz
title: Pięć pytań
questions:
  - question: Zaznacz wszystkie czynności życiowe.
    multiple: true
    options:
      - { text: odżywianie, correct: true }
      - { text: oddychanie, correct: true }
      - { text: rozmnażanie, correct: true }
      - { text: reagowanie na bodźce, correct: true }
      - { text: spanie w nocy, feedback: Nie wszystkie organizmy śpią — to nie jest czynność życiowa wspólna dla wszystkich. }
  - question: Jak pantofelek pozbywa się nadmiaru wody?
    options:
      - { text: dzięki wodniczkom tętniącym, correct: true }
      - { text: przez otwór gębowy, feedback: Tędy pokarm wnika do komórki. }
      - { text: dzięki rzęskom }
  - question: Czym jest tkanka?
    options:
      - text: Zespołem komórek o podobnej budowie, które pełnią to samo zadanie.
        correct: true
      - text: Jedną dużą komórką.
      - text: Kilkoma narządami, które ze sobą współpracują.
        feedback: To układ narządów.
  - question: Które zestawienie jest ułożone od najmniejszego do największego?
    options:
      - text: komórka → tkanka → narząd → układ narządów → organizm
        correct: true
      - text: tkanka → komórka → narząd → organizm → układ narządów
      - text: komórka → narząd → tkanka → układ narządów → organizm
        feedback: Narząd jest zbudowany z tkanek, więc tkanka jest „niżej”.
  - question: Dlaczego mówimy, że organizm człowieka działa jako całość?
    options:
      - text: Bo jego układy narządów stale ze sobą współpracują.
        correct: true
      - text: Bo każda komórka wykonuje wszystkie czynności życiowe.
        feedback: Tak jest u pantofelka. U człowieka komórki się specjalizują.
      - text: Bo człowiek ma tylko jeden układ narządów.
```

```reveal
title: Zadanie — przykład z innego układu
prompt: 'Ułóż własny przykład poziomów budowy organizmu dla żołądka: komórka → tkanka → narząd → układ narządów → organizm.'
hint: Żołądek wyściela nabłonek, a jego ściana kurczy się dzięki mięśniom. Do jakiego układu należy żołądek?
answer: 'Na przykład: **komórka** nabłonka żołądka → **tkanka** nabłonkowa (wyściela żołądek od środka) → **narząd**: żołądek → **układ narządów**: układ pokarmowy → **organizm**: człowiek. Można też zacząć od komórki mięśniowej — ściana żołądka zawiera tkankę mięśniową, która miesza pokarm.'
```

## Podsumowanie

- Każdy organizm wykonuje **czynności życiowe**: odżywia się, oddycha, wydala, porusza się, reaguje na bodźce, rośnie i rozmnaża się.
- **Pantofelek** jest organizmem jednokomórkowym — wszystkie czynności życiowe wykonuje jedna komórka.
- W organizmie wielokomórkowym komórki się **specjalizują** i tworzą **tkanki**.
- Poziomy budowy: **komórka → tkanka → narząd → układ narządów → organizm**.
- Organizm działa jako **całość**, bo jego układy narządów stale współpracują.
