---
title: "Dwa pola czy jedno? Pole elektromagnetyczne"
requirements: ["3.1", "2.p1.3"]
minutes: 45
status: szkic
goals:
  - sprawdzisz, czy magnesem można wytworzyć prąd,
  - dowiesz się, że zmienne pole magnetyczne wytwarza pole elektryczne, a zmienne elektryczne – magnetyczne,
  - wyjaśnisz, dlaczego mówimy o jednym polu elektromagnetycznym.
keywords: [pole elektromagnetyczne, indukcja elektromagnetyczna, cewka, prądnica, Faraday, Maxwell]
---

## Pytanie Faradaya

Po odkryciu Oersteda wszyscy już wiedzieli: **prąd wytwarza pole magnetyczne**.

Angielski badacz **Michael Faraday** zadał wtedy proste pytanie. Skoro prąd elektryczny potrafi wytworzyć pole magnetyczne, to czy działa to także w drugą stronę? Czy **magnesem można wytworzyć prąd**?

Szukał odpowiedzi prawie dziesięć lat. Kładł silne magnesy obok przewodów, owijał przewody wokół magnesów – i nic. Żaden prąd nie płynął.

Aż w 1831 roku zauważył coś, co wcześniej mu umykało. Zanim przeczytasz dalej, spróbuj samodzielnie: w scenie jest zwój drutu z żaróweczką i magnes. **Nie ma żadnej baterii.**

## Magnes i zwój drutu

Zwój drutu nawinięty jak sprężyna nazywamy **cewką**.

```scene
model: fizyka/magnes-i-cewka
title: Ruch magnesu wytwarza prąd
caption: Przeciągnij magnes do cewki i z powrotem. Patrz na wskazówkę i żaróweczkę.
height: 430
controls:
  - { id: ruch, label: Magnes sam się rusza, type: toggle, value: false }
  - { id: tempo, label: Tempo, type: slider, min: 0.2, max: 2, step: 0.1, value: 1 }
  - id: biegun
    label: Biegun zwrócony do cewki
    type: choice
    value: n
    options:
      - { value: n, label: N }
      - { value: s, label: S }
  - { id: pokaz-pole, label: Pole elektryczne, type: toggle, value: false }
steps:
  - title: Cewka bez baterii
    text: 'To **cewka** – miedziany drut nawinięty w kilkanaście zwojów. Jej końce łączą się z żaróweczką i ze wskaźnikiem prądu. Baterii **nie ma**, więc nic nie świeci.'
    state: { scenka: daleko, ruch: false, pokaz-pole: false }
  - title: Magnes leży obok
    text: 'Przysuwamy magnes. Jego pole magnetyczne dociera do cewki, ale wskazówka stoi na zerze i ani drgnie. **Samo położenie magnesu obok drutu nie wystarcza.**'
    state: { scenka: obok, ruch: false, pokaz-pole: false }
  - title: Wsuwamy magnes
    text: 'Magnes wjeżdża do cewki. Wskazówka skacze, żaróweczka błyska, a w drucie ruszają elektrony. **Popłynął prąd!**'
    state: { scenka: wsun, ruch: false, pokaz-pole: false }
  - title: Magnes stoi w środku
    text: 'Magnes jest w cewce – tam, gdzie jego pole jest najsilniejsze. I znów nic się nie dzieje. Prąd płynie tylko wtedy, gdy pole magnetyczne w cewce **się zmienia**.'
    state: { scenka: w-srodku, ruch: false, pokaz-pole: false }
  - title: Wysuwamy magnes
    text: 'Magnes wyjeżdża z cewki. Wskazówka wychyla się **w drugą stronę**. Prąd płynie przeciwnie niż przy wsuwaniu.'
    state: { scenka: wysun, ruch: false, pokaz-pole: false }
  - title: Im szybciej, tym mocniej
    text: 'Magnes jeździ tam i z powrotem. Przesuń suwak tempa. Im **szybciej** zmienia się pole w cewce, tym większy prąd płynie i tym jaśniej świeci żaróweczka.'
    state: { scenka: swobodnie, ruch: true, tempo: 1.2, pokaz-pole: false }
  - title: Co popchnęło elektrony?
    text: 'Baterii nie ma, a elektrony ruszyły. Popchnęło je **pole elektryczne** – żółte strzałki. Powstało dlatego, że zmieniało się pole magnetyczne.'
    camera: [4.5, 2.2, 3.5]
    target: [0.15, 0.8, 0.15]
    state: { scenka: swobodnie, ruch: true, tempo: 1, pokaz-pole: true }
  - title: Twoja kolej
    text: 'Złap magnes i przesuwaj go palcem albo myszą: raz powoli, raz szybko. Potem przełącz biegun magnesu i sprawdź, co się zmieni.'
    state: { scenka: swobodnie, ruch: false, pokaz-pole: true }
parts:
  - id: cewka
    name: Cewka
    text: Miedziany drut nawinięty na przezroczystą rurkę. Każdy zwój „łapie” zmianę pola, więc kilkanaście zwojów daje dużo większy efekt niż jeden.
  - id: magnes
    name: Magnes
    text: 'Magnes sztabkowy z biegunami N i S. Fioletowe linie to jego pole magnetyczne – jadą razem z nim. Możesz go przeciągać.'
  - id: zarowka
    name: Żaróweczka
    text: Świeci tym jaśniej, im większy prąd przez nią płynie. Tutaj jedynym źródłem prądu jest ruch magnesu.
  - id: wskaznik
    name: Wskaźnik prądu
    text: 'Czuły miernik z zerem pośrodku. Wychylenie w prawo albo w lewo pokazuje, **w którą stronę** płynie prąd.'
  - id: elektrony
    name: Elektrony
    text: Ładunki ujemne w drucie. Gdy magnes stoi, nie płyną w żadną stronę (brak prądu). Gdy pole w cewce się zmienia, ruszają w jedną stronę wszystkie naraz – w całym obwodzie.
  - id: pole-e
    name: Pole elektryczne
    text: 'Powstaje wokół **zmieniającego się** pola magnetycznego. Układa się w pętlę, tak jak zwoje cewki, i popycha elektrony wzdłuż drutu. Elektrony są ujemne, więc suną **przeciwnie** do strzałek. Włącz przełącznik „Pole elektryczne” i rusz magnesem, żeby je zobaczyć.'
```

```callout
kind: zapamietaj
title: Odkrycie Faradaya
text: 'Samo pole magnetyczne nie wytwarza prądu. Prąd płynie tylko wtedy, gdy pole magnetyczne w cewce **się zmienia** – rośnie albo maleje. Im szybsza zmiana, tym silniejszy prąd.'
```

## Co właściwie popchnęło elektrony?

Zastanów się nad tym, co widać w scenie. W drucie cewki są elektrony. Gdy magnes się rusza, elektrony zaczynają płynąć. A przecież:

- nie ma baterii,
- magnes nie dotyka drutu,
- a na ładunek, żeby ruszył z miejsca, musi zadziałać **pole elektryczne** – tak było w lekcji o ładunku.

Wniosek jest tylko jeden.

```callout
kind: definicja
title: Indukcja elektromagnetyczna
text: '**Zmieniające się pole magnetyczne wytwarza pole elektryczne.** To pole elektryczne popycha elektrony w przewodzie – i płynie prąd. Zjawisko nazywamy **indukcją elektromagnetyczną**.'
```

To pole elektryczne powstaje zresztą także wtedy, gdy żadnego drutu nie ma. Drut tylko je ujawnia – tak jak ładunek próbny ujawniał pole wokół balonu.

```callout
kind: ciekawostka
title: Prawie cały prąd w gniazdkach
text: 'W elektrowni wodnej, wiatrowej, węglowej i jądrowej dzieje się to samo co w scenie: **magnesy wirują obok cewek** (albo cewki obok magnesów). Takie urządzenie to **prądnica**. Indukcja pracuje też w ładowarce bezprzewodowej, w płycie indukcyjnej i w dynamie rowerowym.'
```

## A w drugą stronę?

Mamy już trzy fakty. Ułóżmy je obok siebie.

```steps
title: Co wytwarza co?
steps:
  - icon: ➕
    text: '**Ładunek** wytwarza pole **elektryczne**. (Lekcja o balonie.)'
  - icon: 🔄
    text: '**Ładunek w ruchu** wytwarza pole **magnetyczne**. (Oersted.)'
  - icon: 🧲
    text: '**Zmienne pole magnetyczne** wytwarza pole **elektryczne**. (Faraday.)'
  - icon: ❓
    text: Czegoś tu brakuje do pary. Czy **zmienne pole elektryczne** wytwarza pole **magnetyczne**?
  - title: Odpowiedź Maxwella
    text: 'Tak. Szkocki fizyk **James Clerk Maxwell** około 1865 roku zapisał znane prawa elektryczności i magnetyzmu w postaci równań i zauważył, że układance brakuje właśnie tego czwartego elementu – bez niego równania były sprzeczne. Doświadczenia później potwierdziły, że miał rację.'
done: Komplet!
```

```callout
kind: zapamietaj
title: Dwa prawa, które się zazębiają
text: 'Zmienne pole **magnetyczne** wytwarza pole **elektryczne**. Zmienne pole **elektryczne** wytwarza pole **magnetyczne**. Każde z nich może więc powstać z drugiego – nawet tam, gdzie nie ma żadnych ładunków ani magnesów.'
```

## Jedno pole, dwie strony

Na początku tego rozdziału pole elektryczne i pole magnetyczne wyglądały jak dwie zupełnie osobne rzeczy – jak dwa różne światy: balon osobno, magnes osobno.

Teraz widać, że to **dwa oblicza tego samego zjawiska**:

- oba mają dokładnie to samo źródło – **ładunki elektryczne** (nieruchome wytwarzają część elektryczną, a poruszające się dodatkowo magnetyczną),
- zmiana jednego **zawsze** rodzi drugie,
- to, co jedna osoba mierzy jako samo pole elektryczne, ktoś poruszający się obok zmierzy już jako pole elektryczne **i** magnetyczne.

Dlatego fizycy mówią o **jednym polu elektromagnetycznym**. Pole elektryczne i magnetyczne to nie dwie różne substancje – to dwie strony tej samej monety.

```callout
kind: definicja
title: Pole elektromagnetyczne
text: '**Pole elektromagnetyczne** wypełnia całą przestrzeń. W każdym punkcie ma dwa składniki: **elektryczny** i **magnetyczny**. Wytwarzają je ładunki elektryczne, a zmiana jednego składnika wytwarza drugi.'
```

```callout
kind: ciekawostka
title: Dla dociekliwych – zależy, kto patrzy
text: 'Wyobraź sobie ładunek, który leży nieruchomo na stole. Ty widzisz wokół niego tylko pole elektryczne. Koleżanka przejeżdża obok na rowerze – dla niej ten sam ładunek **się porusza**, więc mierzy wokół niego także pole magnetyczne. Kto ma rację? **I Ty, i koleżanka.** To jedno i to samo pole elektromagnetyczne, tylko oglądane w różnym ruchu. Na tym spostrzeżeniu Albert Einstein zbudował teorię względności.'
```

## Pytanie na następną lekcję

Zmieniające się pole magnetyczne wytwarza pole elektryczne. Jeśli to nowe pole elektryczne też się zmienia, to samo z kolei wytwarza pole magnetyczne, a tamto znowu elektryczne…

Czy taka zmiana może **oderwać się od ładunków** i powędrować przez pustą przestrzeń zupełnie sama?

Maxwell obliczył, że tak – i że taka samopodtrzymująca się zmiana pobiegnie przez próżnię z prędkością około 300 000 kilometrów na sekundę. Fizycy od razu rozpoznali tę liczbę. Skąd? O tym w następnej lekcji.

## Doświadczenie dla chętnych: latarka na potrząsanie

Potrzebujesz: około 30 metrów cienkiego drutu nawojowego (w emalii), mocnego magnesu neodymowego w kształcie walca, diody LED i rurki tylko trochę szerszej od magnesu (na przykład korpusu grubego flamastra). Magnesy neodymowe są bardzo silne – uważaj na palce i trzymaj je z dala od telefonu.

1. Nawiń na środek rurki **kilkaset zwojów** drutu (około 500). Końce oczyść z emalii papierem ściernym i połącz z nóżkami diody.
2. Włóż magnes do rurki i zatkaj oba końce.
3. Zgaś światło i potrząsaj rurką energicznie. Potem potrzymaj ją nieruchomo.

Prostsza wersja: popatrz na lampkę rowerową zasilaną dynamem. Kiedy świeci jaśniej – przy wolnej czy przy szybkiej jeździe?

```reveal
title: Kiedy dioda błyska?
prompt: Dioda błyska tylko przy energicznym potrząsaniu, a i to tylko co drugi ruch magnesu. Dlaczego?
hint: Dioda przewodzi prąd tylko w jedną stronę. A w którą stronę płynie prąd, gdy magnes wpada do cewki, a w którą – gdy z niej wypada?
answer: 'Prąd płynie tylko wtedy, gdy pole magnetyczne w cewce **się zmienia**, a jest tym silniejszy, im szybsza zmiana – dlatego trzeba potrząsać energicznie. Gdy magnes wpada do cewki, prąd płynie w jedną stronę, a gdy wypada – w przeciwną. Dioda świeci tylko przy jednym kierunku prądu, więc błyska co drugi ruch. Tak samo jest z dynamem: im szybciej jedziesz, tym szybciej zmienia się pole w jego cewce i tym jaśniej świeci lampka.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Magnes leży nieruchomo wewnątrz cewki połączonej z żaróweczką. Co się dzieje?
    options:
      - text: nic – prąd nie płynie, bo pole magnetyczne w cewce się nie zmienia
        correct: true
      - text: żaróweczka świeci stale, bo magnes jest w środku
        feedback: Sama obecność pola magnetycznego nie wystarcza. Potrzebna jest jego zmiana.
      - text: żaróweczka świeci tym mocniej, im silniejszy magnes
  - question: Jak sprawić, żeby wskazówka miernika wychyliła się mocniej?
    options:
      - text: poruszać magnesem szybciej
        correct: true
      - text: trzymać magnes dłużej w cewce
        feedback: Gdy magnes stoi, prąd nie płynie wcale – niezależnie od tego, jak długo.
      - text: poruszać magnesem wolniej
    explanation: Im szybciej zmienia się pole magnetyczne w cewce, tym silniejsze pole elektryczne powstaje i tym większy prąd.
  - question: Co popycha elektrony w cewce, gdy zbliża się magnes?
    options:
      - text: pole elektryczne wytworzone przez zmieniające się pole magnetyczne
        correct: true
      - text: bateria ukryta w cewce
        feedback: W obwodzie nie ma baterii.
      - text: magnes, który dotyka elektronów
        feedback: Magnes niczego nie dotyka. Działa przez pole.
  - question: Dlaczego mówimy o jednym polu elektromagnetycznym, a nie o dwóch osobnych polach?
    options:
      - text: bo pole elektryczne i magnetyczne mają wspólne źródło, a zmiana jednego wytwarza drugie
        correct: true
      - text: bo zawsze są jednakowo silne
        feedback: Nie zawsze. Wokół nieruchomego balonu jest pole elektryczne, a magnetycznego nie ma.
      - text: bo tak jest krócej
  - question: Które urządzenie wytwarza prąd dzięki indukcji elektromagnetycznej?
    options:
      - text: prądnica w elektrowni
        correct: true
      - text: bateria
        feedback: W baterii energię dają reakcje chemiczne.
      - text: kompas
```

## Podsumowanie

- **Zmienne pole magnetyczne wytwarza pole elektryczne** – to indukcja elektromagnetyczna, odkryta przez Faradaya. Tak powstaje prąd w elektrowniach.
- Liczy się **zmiana**: magnes, który stoi, prądu nie wytwarza. Im szybsza zmiana, tym większy efekt.
- **Zmienne pole elektryczne wytwarza pole magnetyczne** – to dopowiedział Maxwell.
- Pole elektryczne i magnetyczne to dwa składniki jednego **pola elektromagnetycznego**. Jego źródłem są ładunki elektryczne.
