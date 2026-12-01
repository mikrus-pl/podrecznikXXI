---
title: "Ozon: tarcza przed promieniowaniem UV i dziura ozonowa"
requirements: ["IV.2.b"]
minutes: 45
status: szkic
goals:
  - 'opiszesz ozon i jego rolę w stratosferze: zatrzymywanie promieniowania nadfioletowego,'
  - 'wyjaśnisz, jak freony niszczą ozon, i wymienisz skutki spadku jego stężenia,'
  - 'opiszesz działania, które rozwiązały problem dziury ozonowej – z protokołem montrealskim na czele,'
  - 'wyszukasz i uporządkujesz informacje o ozonie i przedstawisz je w krótkiej prezentacji.'
keywords: [ozon, warstwa ozonowa, stratosfera, promieniowanie UV, freony, dziura ozonowa, protokół montrealski]
---

## Indeks UV w prognozie pogody

Latem w prognozie pogody pojawia się czasem **indeks UV**. Mówi, jak silne jest promieniowanie nadfioletowe ze Słońca. Przy wysokim indeksie lekarze radzą krem z filtrem, czapkę i okulary przeciwsłoneczne.

Promieniowania UV nie widać, ale opala ono skórę, a w nadmiarze – ją oparza. Mogłoby być znacznie silniejsze, gdyby nie cienka warstwa gazu wysoko nad naszymi głowami. To **ozon**. W latach osiemdziesiątych XX wieku okazało się, że tego gazu gwałtownie ubywa.

## Ozon – trzy atomy tlenu

Tlen, którym oddychasz, to cząsteczki dwuatomowe $\text{O}_2$. **Ozon** to inna substancja zbudowana z tego samego pierwiastka: jego cząsteczka ma trzy atomy tlenu, $\text{O}_3$.

Ozon to niebieskawy gaz o ostrym zapachu. Czasem czuć go po burzy. Przy powierzchni Ziemi jest szkodliwy – podrażnia drogi oddechowe i jest składnikiem smogu w upalne dni.

Wysoko w **stratosferze**, około 15–35 km nad Ziemią, ozon jest potrzebny. Promieniowanie UV rozbija tam cząsteczki $\text{O}_2$ na pojedyncze atomy tlenu. Atom tlenu łączy się z cząsteczką $\text{O}_2$ i powstaje ozon:

$$
\text{O} + \text{O}_2 \to \text{O}_3
$$

```callout
kind: zapamietaj
title: Ozon dobry i zły
text: 'Ten sam gaz, dwie role. **Wysoko** (w stratosferze) ozon chroni życie przed promieniowaniem UV. **Nisko** (przy ziemi) ozon szkodzi – podrażnia płuca i oczy.'
```

## Tarcza przed nadfioletem

Słońce wysyła trzy rodzaje promieniowania nadfioletowego. Różnią się energią: UV-C ma jej najwięcej, UV-A – najmniej. Sprawdź, które przechodzą przez warstwę ozonową.

```scene
model: chemia/ozon-tarcza
title: Warstwa ozonowa zatrzymuje UV
caption: 'Suwak zmienia ilość ozonu w stratosferze. Model umowny: grubość strzałki UV-B przy ziemi pokazuje, ile razy więcej promieniowania dociera, gdy ozonu ubywa. Odległości nie są w skali.'
height: 470
markers: false
params: { widok: tarcza }
controls:
  - { id: ozon, label: Ozon (% normy), type: slider, min: 30, max: 100, step: 5, value: 100, unit: "%" }
steps:
  - title: UV-C nie dociera
    text: 'Najbardziej niebezpieczne promieniowanie UV-C zostaje w całości zatrzymane wysoko w atmosferze – przez tlen i ozon.'
    state: { ozon: 100 }
    focus: uv-c
  - title: UV-B – przez filtr
    text: 'Warstwa ozonowa pochłania większość promieniowania UV-B. Do ziemi dociera tylko niewielka część – to ona nas opala.'
    state: { ozon: 100 }
    focus: uv-b
  - title: UV-A przechodzi
    text: 'Promieniowanie UV-A przechodzi przez atmosferę prawie bez strat. Ma najmniej energii z trzech rodzajów.'
    state: { ozon: 100 }
    focus: uv-a
  - title: Połowa ozonu
    text: 'Gdy ozonu ubywa o połowę, do ziemi dociera mniej więcej **dwa razy więcej** promieniowania UV-B.'
    state: { ozon: 50 }
    focus: odczyt
  - title: Dziura ozonowa
    text: 'Wiosną nad Antarktydą ozonu bywało nawet trzy razy mniej niż zwykle. To właśnie nazwano **dziurą ozonową** – nie jest to dziura na wylot, tylko obszar z bardzo cienką warstwą ozonu.'
    state: { ozon: 35 }
    focus: warstwa-ozonowa
parts:
  - id: slonce
    name: Słońce
    text: 'Źródło światła widzialnego, podczerwieni i promieniowania nadfioletowego (UV).'
  - id: uv-c
    name: UV-C
    text: 'Najwięcej energii. Zatrzymywane w całości w górnych warstwach atmosfery.'
  - id: uv-b
    name: UV-B
    text: 'Pochłaniane głównie przez ozon. Do ziemi dociera niewielka część – powoduje oparzenia słoneczne.'
  - id: uv-a
    name: UV-A
    text: 'Najmniej energii. Dociera do ziemi prawie w całości.'
  - id: warstwa-ozonowa
    name: Warstwa ozonowa
    text: 'Obszar stratosfery, ok. 15–35 km nad Ziemią, w którym jest najwięcej ozonu. Nawet tam ozon to tylko niewielka domieszka powietrza.'
  - id: ziemia
    name: Powierzchnia Ziemi
    text: 'Tu żyjemy my, rośliny i zwierzęta. Tu liczy się, ile promieniowania UV-B przeszło przez atmosferę.'
  - id: odczyt
    name: UV-B przy ziemi
    text: 'Ile razy więcej UV-B dociera do ziemi niż przy normalnej ilości ozonu.'
```

Nadmiar promieniowania UV-B szkodzi wszystkim organizmom:

| Dla ludzi | Dla przyrody |
|---|---|
| oparzenia słoneczne | uszkodzenie liści i słabsze plony roślin |
| większe ryzyko nowotworów skóry | ginie plankton w oceanach – pierwsze ogniwo wielu łańcuchów pokarmowych |
| zaćma (zmętnienie soczewki oka) | uszkodzenia ikry i larw ryb oraz płazów |
| osłabienie odporności | |

## Skąd wziął się problem? Freony

**Freony** to związki węgla z chlorem i fluorem, np. $\text{CCl}_2\text{F}_2$. Od lat trzydziestych XX wieku używano ich w lodówkach i klimatyzatorach, a także w sprayach i do produkcji pianek izolacyjnych. Wydawały się idealne: nie palą się, nie są trujące i prawie z niczym nie reagują.

Właśnie ta trwałość okazała się kłopotem. Freony nie rozkładają się przy ziemi. Przez kilka lat powoli wędrują w górę, aż docierają do stratosfery. Tam silne promieniowanie UV rozbija ich cząsteczki i uwalnia atomy chloru.

```scene
model: chemia/ozon-tarcza
title: Jak jeden atom chloru niszczy wiele cząsteczek ozonu
caption: 'Przycisk w scenie pokazuje trzy obroty cyklu. Kolorowe kulki to atomy (zielona – chlor, czerwone – tlen, jasnozielone – fluor, szara – węgiel). Kulki nie zachowują proporcji.'
height: 470
markers: false
params: { widok: chlor }
steps:
  - title: Freon w stratosferze
    text: 'Cząsteczka freonu $\text{CCl}_2\text{F}_2$ dotarła do stratosfery. Trafia w nią promieniowanie UV.'
    state: { etap: freon }
    focus: freon
  - title: Wolny atom chloru
    text: 'UV odrywa od freonu atom chloru. Wolny atom chloru jest bardzo aktywny.'
    state: { etap: chlor }
    focus: chlor
  - title: Chlor zabiera tlen
    text: 'Atom chloru odrywa od cząsteczki ozonu jeden atom tlenu. Powstaje $\text{ClO}$ i zwykła cząsteczka $\text{O}_2$. Ozonu ubyło.'
    state: { etap: ozon }
    focus: rownania
  - title: Chlor znów wolny
    text: 'W stratosferze UV stale rozbija cząsteczki tlenu, więc wolnych atomów tlenu jest tam sporo. $\text{ClO}$ spotyka taki atom, powstaje $\text{O}_2$, a chlor znów jest wolny.'
    state: { etap: tlen }
    focus: chlor
  - title: I od nowa
    text: 'Chlor wraca i niszczy następną cząsteczkę ozonu. Na rysunku są trzy obroty. Naprawdę jeden atom chloru może zniszczyć nawet ok. 100 000 cząsteczek ozonu.'
    state: { etap: koniec }
    focus: licznik
  - title: Twoja kolej
    text: 'Naciśnij **Pokaż cykl** i śledź atom chloru. Zwróć uwagę: na końcu każdego obrotu chlor jest taki sam jak na początku.'
    state: { etap: freon }
parts:
  - id: freon
    name: Freon
    text: 'Cząsteczka $\text{CCl}_2\text{F}_2$ – trwała przy ziemi, rozbijana dopiero przez silne UV w stratosferze.'
  - id: chlor
    name: Atom chloru
    text: 'Nie zużywa się w cyklu – po każdym obrocie znów jest wolny. Dlatego niszczy tak wiele cząsteczek ozonu.'
  - id: ozon
    name: Cząsteczka ozonu
    text: 'Trzy atomy tlenu, $\text{O}_3$. Po spotkaniu z chlorem zostaje z niej zwykły tlen $\text{O}_2$.'
  - id: tlen-atomowy
    name: Wolny atom tlenu
    text: 'Powstaje w stratosferze, gdy promieniowanie UV rozbija cząsteczki $\text{O}_2$ i $\text{O}_3$.'
  - id: rownania
    name: Równania cyklu
    text: 'Dwa etapy, które powtarzają się w kółko. Po dodaniu ich stronami chlor się skraca – to on prowadzi reakcję, ale się w niej nie zużywa.'
  - id: licznik
    name: Licznik
    text: 'Ile cząsteczek ozonu zniszczył jeden atom chloru.'
```

Atom chloru przypomina tu katalizator: bierze udział w reakcji, ale po każdym obrocie cyklu wraca niezmieniony. Dlatego nawet niewielka ilość freonów zniszczyła tak dużo ozonu.

Dlaczego dziura powstaje akurat nad Antarktydą? Podczas mroźnej polarnej zimy w stratosferze tworzą się chmury z kryształków lodu. Na ich powierzchni z trwałych związków chloru uwalnia się dużo aktywnego chloru. Gdy wiosną (we wrześniu i październiku) wraca słońce, chlor gwałtownie niszczy ozon.

## Historia, która skończyła się dobrze

```timeline
title: Od ostrzeżenia do naprawy
events:
  - { year: 1974, label: 'Ostrzeżenie', text: 'Mario Molina i Sherwood Rowland przewidują, że chlor z freonów będzie niszczył ozon w stratosferze.' }
  - { year: 1985, label: 'Odkrycie dziury', text: 'Brytyjscy badacze z Antarktydy ogłaszają, że wiosną nad biegunem południowym ozonu ubywa coraz bardziej. W tym samym roku państwa podpisują konwencję wiedeńską o ochronie warstwy ozonowej.' }
  - { year: 1987, label: 'Protokół montrealski', text: 'Państwa zobowiązują się ograniczyć, a potem zakończyć produkcję freonów i innych związków niszczących ozon.' }
  - { year: 1995, label: 'Nagroda Nobla', text: 'Paul Crutzen, Mario Molina i Sherwood Rowland otrzymują Nagrodę Nobla z chemii za badania ozonu.' }
  - { year: 2009, label: 'Cały świat', text: 'Protokół montrealski przyjęły wszystkie państwa świata. To pierwszy taki traktat w historii ONZ.' }
  - { year: 2066, label: 'Prognoza', text: 'Według naukowców warstwa ozonowa nad Antarktydą powinna wrócić do stanu z 1980 roku około 2066 roku, a w większości innych rejonów świata – wcześniej, około 2040 roku.' }
```

```callout
kind: definicja
title: Protokół montrealski
text: '**Protokół montrealski** (1987) to umowa międzynarodowa, w której państwa zobowiązały się wycofać z produkcji i użycia substancje niszczące warstwę ozonową – przede wszystkim freony. Najpierw zastąpiono je związkami, które niszczą ozon znacznie słabiej, a potem takimi, które w ogóle nie zawierają chloru.'
```

Co zmieniło się w praktyce?

- Producenci lodówek, klimatyzatorów i sprayów przeszli na substancje bez chloru.
- Stare lodówki i klimatyzatory oddaje się do punktów zbiórki. Tam bezpiecznie usuwa się z nich resztki freonów, żeby nie uciekły do powietrza.
- Stacje pomiarowe na całym świecie stale badają ilość ozonu i freonów w atmosferze. Od końca lat dziewięćdziesiątych freonów w powietrzu ubywa, a warstwa ozonowa powoli się odbudowuje.

```callout
kind: uwaga
title: Nie myl dziury ozonowej z efektem cieplarnianym
text: 'To dwa różne problemy. Dziura ozonowa to ubytek ozonu w stratosferze, przez który dociera do nas więcej UV-B. Efekt cieplarniany to zatrzymywanie ciepła przez gazy takie jak tlenek węgla(IV) – prowadzi do ocieplenia klimatu. Freony szkodzą jednak w obu sprawach, bo są też gazami cieplarnianymi. Gazami cieplarnianymi są także niektóre ich zamienniki.'
```

## Ćwiczenia

```order
title: Ułóż w kolejności
task: 'Ułóż etapy niszczenia ozonu przez freony od pierwszego do ostatniego.'
items:
  - 'Freon ucieka do powietrza z zepsutej lodówki albo z puszki sprayu.'
  - 'Przez kilka lat freon powoli wędruje do stratosfery.'
  - 'Promieniowanie UV odrywa od cząsteczki freonu atom chloru.'
  - 'Atom chloru zabiera cząsteczce ozonu jeden atom tlenu.'
  - 'Atom chloru znów jest wolny i niszczy kolejną cząsteczkę ozonu.'
```

```reveal
title: Zadanie – przygotuj krótką prezentację
prompt: 'Przygotuj prezentację (3–4 slajdy albo plakat) „Dziura ozonowa – problem, który świat rozwiązał”. Wyszukaj informacje w co najmniej dwóch wiarygodnych źródłach, np. na stronach instytucji naukowych i meteorologicznych. Uporządkuj je w trzech częściach: przyczyny, skutki, działania. Na końcu podaj źródła.'
hint: 'Do każdej części wybierz najwyżej trzy najważniejsze informacje i jedną liczbę albo datę.'
answer: |
  Przykładowy plan:

  1. **Przyczyny:** freony z lodówek, klimatyzatorów i sprayów; w stratosferze UV uwalnia z nich chlor; jeden atom chloru niszczy wiele tysięcy cząsteczek ozonu.
  2. **Skutki:** więcej promieniowania UV-B przy ziemi; większe ryzyko oparzeń, nowotworów skóry i zaćmy; szkody dla planktonu i roślin.
  3. **Działania:** konwencja wiedeńska (1985) i protokół montrealski (1987); zamienniki bez chloru; zbiórka starych lodówek; pomiary ozonu. Warstwa ozonowa odbudowuje się – nad Antarktydą do ok. 2066 roku.
  4. **Źródła:** np. strona Instytutu Meteorologii i Gospodarki Wodnej, Światowej Organizacji Meteorologicznej, encyklopedia.
```

## Sprawdź się

```quiz
title: Ozon i dziura ozonowa
questions:
  - question: 'Czym różni się ozon od tlenu, którym oddychamy?'
    options:
      - text: 'Cząsteczka ozonu ma trzy atomy tlenu, a cząsteczka tlenu – dwa.'
        correct: true
      - text: 'Ozon zawiera atomy chloru.'
        feedback: 'Ozon składa się wyłącznie z atomów tlenu: $\text{O}_3$.'
      - text: 'Ozon to pojedyncze atomy tlenu.'
        feedback: 'Pojedyncze atomy tlenu to jeszcze co innego. Ozon to cząsteczki trzyatomowe.'
      - text: 'Niczym – to dwie nazwy tej samej substancji.'
        feedback: 'To dwie różne substancje zbudowane z tego samego pierwiastka. Mają różne właściwości.'
  - question: 'Jaka jest rola warstwy ozonowej w stratosferze?'
    options:
      - text: 'pochłania większość promieniowania UV-B ze Słońca'
        correct: true
      - text: 'zatrzymuje ciepło przy powierzchni Ziemi'
        feedback: 'To efekt cieplarniany – inne zjawisko. Ozon w stratosferze chroni przed nadfioletem.'
      - text: 'dostarcza tlenu do oddychania'
        feedback: 'Do oddychania służy tlen $\text{O}_2$ z dolnej warstwy atmosfery.'
  - question: 'Dlaczego niewielka ilość freonów zniszczyła tak dużo ozonu?'
    options:
      - text: 'Atom chloru z freonu po każdej reakcji znów jest wolny i niszczy kolejne cząsteczki ozonu.'
        correct: true
      - text: 'Freonów wypuszczono do powietrza więcej, niż jest tam ozonu.'
        feedback: 'Wystarczyło dużo mniej – jeden atom chloru niszczy wiele tysięcy cząsteczek ozonu.'
      - text: 'Freony same są ozonem.'
        feedback: 'Freony to związki węgla z chlorem i fluorem, np. $\text{CCl}_2\text{F}_2$.'
  - question: 'Co ustalono w protokole montrealskim?'
    options:
      - text: 'wycofanie produkcji freonów i innych związków niszczących ozon'
        correct: true
      - text: 'zakaz używania kremów z filtrem UV'
        feedback: 'Kremy z filtrem chronią skórę – nikt ich nie zakazuje.'
      - text: 'budowę fabryk ozonu, który uzupełni dziurę'
        feedback: 'Ozonu nie da się „dowieźć” do stratosfery. Wystarczyło przestać go niszczyć – reszta to naturalna odbudowa.'
      - text: 'ograniczenie spalania węgla, żeby zmniejszyć efekt cieplarniany'
        feedback: 'To inny problem i inne umowy. Protokół montrealski dotyczy substancji niszczących ozon.'
  - question: 'Które skutki ma zwiększone promieniowanie UV-B przy ziemi? Zaznacz wszystkie.'
    multiple: true
    options:
      - text: 'częstsze oparzenia słoneczne i nowotwory skóry'
        correct: true
      - text: 'uszkodzenie planktonu w oceanach'
        correct: true
      - text: 'zaćma'
        correct: true
      - text: 'kwaśne deszcze'
        feedback: 'Kwaśne deszcze powodują tlenki siarki i azotu, a nie promieniowanie UV.'
```

## Podsumowanie

- **Ozon** $\text{O}_3$ to gaz zbudowany z trzyatomowych cząsteczek tlenu. W stratosferze (ok. 15–35 km) tworzy **warstwę ozonową**, która pochłania większość promieniowania UV-B, a razem z tlenem – całe UV-C.
- Nadmiar UV-B powoduje oparzenia, nowotwory skóry i zaćmę oraz szkodzi roślinom i planktonowi.
- **Przyczyna spadku stężenia ozonu:** freony. W stratosferze UV uwalnia z nich atomy chloru, a jeden atom chloru niszczy wiele tysięcy cząsteczek ozonu. Najsilniej widać to wiosną nad Antarktydą – to **dziura ozonowa**.
- **Rozwiązanie:** konwencja wiedeńska (1985) i **protokół montrealski** (1987) – wycofanie freonów i ich zastąpienie. Warstwa ozonowa się odbudowuje.
