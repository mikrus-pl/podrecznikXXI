---
title: "Laboratorium: rozpoznaj tkankę pod mikroskopem"
requirements: ["2.2", "1.2"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz siedem poznanych tkanek człowieka na podstawie charakterystycznych cech widocznych pod mikroskopem optycznym,'
  - 'zastosujesz klucz detektywistyczny do krok po kroku poprawnego oznaczenia niepodpisanego preparatu,'
  - 'poprawnie udokumentujesz obserwację mikroskopową za pomocą czytelnego, podpisanego rysunku biologicznego,'
  - 'połączysz cechy mikroskopowej budowy każdej tkanki z funkcją, jaką pełni w organizmie.'
keywords: [laboratorium, obserwacja mikroskopowa, preparat trwały, rysunek biologiczny, klucz oznaczania, tkanki człowieka, powiększenie]
---

## Siedem niepodpisanych szkiełek – czas na śledztwo!

Wyobraź sobie, że w szkolnej pracowni z pudełka wypadło siedem **preparatów trwałych** tkanek człowieka i odkleiły się z nich etykiety! Wszystkie szkiełka wyglądają gołym okiem jak cienkie, lekko różowe lub fioletowe smugi na szkle. Dopiero pod mikroskopem optycznym każda tkanka ujawnia swój niepowtarzalny „odcisk palca”.

Znasz już wszystkie **siedem tkanek** z czterech wielkich grup:
- **nabłonkowa** (1),
- **mięśniowa** (2 – w trzech odmianach: szkieletowa, gładka i serca),
- **łączne**: **kostna** (3), **chrzęstna** (4), **tłuszczowa** (5) oraz **krew** (6),
- **nerwowa** (7).

Dziś połączysz umiejętności z rozdziału 1 (obsługa mikroskopu i dokumentacja) z wiedzą z rozdziału 2, żeby bezbłędnie rozpoznać każdy preparat!

```callout
kind: uwaga
title: Preparat trwały to nie preparat świeży
text: 'Gotowe preparaty tkanek z pracowni to **preparaty trwałe** – cienkie skrawki tkanek zostały już profesjonalnie wybarwione i na stałe zatopione pod szkiełkiem nakrywkowym. Nie dodajesz do nich wody ani barwnika! Pamiętaj o żelaznej zasadzie z rozdziału 1: **zaczynaj zawsze od najmniejszego obiektywu ($4\times$)**, ustaw ostrość śrubą makrometryczną, a przy dużym powiększeniu ($40\times$) kręć **wyłącznie śrubą mikrometryczną**.'
```

## Klucz detektywistyczny – siedem pytań do obrazu z okularu

```scene
model: biologia/mikroskop-tkanek
title: Mikroskop z dziewięcioma preparatami
caption: 'Najpierw ustaw mikroskop, potem przełącz barwnik. W trybie „Odkrywaj” kliknij nazwę tkanki na liście – zobaczysz jej preparat z podpisami. Wycinek w kółku jest ok. 3 razy węższy niż w szkolnym mikroskopie, za to komórki są lepiej widoczne.'
height: 480
params: { preparat: kosc, obiektyw: 4, barwnik: he, ostrosc: 30 }
controls:
  - id: preparat
    label: Preparat
    type: choice
    value: kosc
    options:
      - { value: nablonek-migawkowy, label: nabłonek }
      - { value: miesien-szkieletowy, label: m. szkieletowy }
      - { value: miesien-gladki, label: m. gładki }
      - { value: miesien-sercowy, label: m. serca }
      - { value: kosc, label: kość }
      - { value: chrzastka, label: chrząstka }
      - { value: tluszczowa, label: tłuszcz }
      - { value: krew, label: krew }
      - { value: nerwowa, label: nerwowa }
  - id: obiektyw
    label: Obiektyw
    type: choice
    value: 4
    options: [{ value: 4, label: "4×" }, { value: 10, label: "10×" }, { value: 40, label: "40×" }]
  - { id: ostrosc, label: Śruba (ostrość), type: slider, min: 0, max: 100, step: 1, value: 30 }
  - id: barwnik
    label: Barwnik
    type: choice
    value: he
    options: [{ value: he, label: róż i fiolet }, { value: niebieski, label: błękit }, { value: brak, label: bez barwnika }]
  - { id: podpisy, label: Podpisy, type: toggle, value: true }
steps:
  - title: Zacznij od 4×
    text: 'Preparat trwały kładziesz na stolik i zaczynasz od najmniejszego obiektywu. Okular 10× razy obiektyw 4× daje powiększenie **40×**. Na razie obraz jest rozmyty.'
    state: { preparat: kosc, obiektyw: 4, ostrosc: 30, barwnik: he }
    focus: powiekszenie
  - title: Śruba makrometryczna
    text: 'Kręcisz śrubą makrometryczną, aż obraz będzie ostry. Przy małym powiększeniu widać duży kawałek preparatu – tu kość z wieloma osteonami.'
    state: { preparat: kosc, obiektyw: 4, ostrosc: 60 }
  - title: Obiektyw 10×
    text: 'Obracasz rewolwer na 10×. Wycinek jest 2,5 raza węższy, ale widać więcej szczegółów. **Podziałka** pokazuje, ile mikrometrów ma odcinek – zmienia się razem z obiektywem.'
    state: { preparat: kosc, obiektyw: 10, ostrosc: 60 }
    focus: podzialka
  - title: 400× i śruba mikrometryczna
    text: 'Przy obiektywie 40× obraz lekko się rozmył. Teraz kręcisz **tylko śrubą mikrometryczną** – przesuń suwak „Śruba” tak, żeby obraz był ostry.'
    state: { preparat: kosc, obiektyw: 40, ostrosc: 52 }
  - title: Ten sam preparat, inny barwnik
    text: 'Ta sama kość wybarwiona błękitem. Kolor się zmienił, kształt – nie. Dlatego tkankę rozpoznajesz po kształcie i układzie komórek.'
    state: { preparat: kosc, obiektyw: 10, ostrosc: 60, barwnik: niebieski }
  - title: Bez barwnika
    text: 'Bez barwnika tkanki są prawie przezroczyste i mało co widać. Dlatego preparaty trwałe barwi się już w laboratorium.'
    state: { preparat: kosc, obiektyw: 10, ostrosc: 60, barwnik: brak }
  - title: Twoja kolej
    text: 'Przejdź do „Odkrywaj” i klikaj nazwy tkanek na liście. Przy każdej zmieniaj obiektyw i barwnik – kształt zostaje ten sam.'
    state: { preparat: krew, obiektyw: 40, ostrosc: 60, barwnik: he }
parts:
  - id: nablonek-migawkowy
    name: Nabłonek (tchawica)
    text: Komórki stoją ciasno w jednym szeregu, prawie bez substancji międzykomórkowej. Na górze rzęski i śluz.
  - id: miesien-szkieletowy
    name: Mięsień szkieletowy
    text: Długie, grube włókna z poprzecznymi prążkami i wieloma jądrami przy brzegu.
  - id: miesien-gladki
    name: Mięsień gładki
    text: Wrzecionowate komórki z jednym jądrem pośrodku, bez prążków.
  - id: miesien-sercowy
    name: Mięsień serca
    text: Rozgałęzione komórki z prążkami, wstawkami i jądrem w środku.
  - id: kosc
    name: Tkanka kostna
    text: Koncentryczne kręgi blaszek (osteony) wokół kanałów i komórki w jamkach z kanalikami.
  - id: chrzastka
    name: Tkanka chrzęstna
    text: Gładkie, jednolite tło i jasne jamki z 1–3 komórkami. Bez kręgów i bez naczyń.
  - id: tluszczowa
    name: Tkanka tłuszczowa
    text: Duże, jasne komórki jak plaster miodu; jądro zepchnięte na brzeg – „pierścionek z oczkiem”.
  - id: krew
    name: Krew
    text: Luźne, drobne krążki bez jądra (erytrocyty), nieliczne komórki z jądrem (leukocyty) i okruchy płytek krwi.
  - id: nerwowa
    name: Tkanka nerwowa
    text: Duże, gwiaździste neurony z wypustkami i drobne jądra komórek glejowych w tle.
  - id: powiekszenie
    name: Powiększenie
    text: 'Okular razy obiektyw. Przy okularze 10× i obiektywie 40× obraz jest powiększony **400×**. Wpisz to w metryczce rysunku.'
  - id: podzialka
    name: Podziałka
    text: 'Odcinek o znanej długości. Porównaj z nim komórki: erytrocyt ma ok. 7,5 µm, komórka tłuszczowa – ok. 90 µm.'
```

Kiedy patrzysz w okular, nie zgaduj po kolorze! Kolor zależy od tego, jakiego barwnika użył producent preparatu (ta sama tkanka raz bywa różowa, a raz niebieskawa). Patrz wyłącznie na **kształt komórek, ich ułożenie i ilość substancji międzykomórkowej**. Przejdź po kolei przez 7 pytań diagnostycznych:

```steps
title: Jak rozpoznać tkankę pod mikroskopem krok po kroku?
steps:
  - icon: 🧱
    title: '1. Czy komórki przylegają ściśle bez przerw (jak cegły)?'
    text: 'Komórki stykają się bokami niemal bez substancji międzykomórkowej, leżą w jednej lub wielu równych warstwach na brzegu wolnej przestrzeni (czasem z „szczoteczką” rzęsek na górze). **Werdykt: tkanka nabłonkowa!**'
  - icon: 💪
    title: '2. Czy widzisz wydłużone włókna lub wrzeciona w pasmach?'
    text: 'To **tkanka mięśniowa**! Rozpoznaj odmianę: (a) bardzo długie cylindry + wyraźne poprzeczne prążki + wiele jąder przy krawędzi = **szkieletowa**; (b) krótkie wrzeciona + 1 jądro pośrodku + brak prążków = **gładka**; (c) rozgałęzione prążkowane komórki + poprzeczne **wstawki** = **serca**.'
  - icon: 🪵
    title: '3. Czy widać koncentryczne kręgi jak słoje ściętego drzewa?'
    text: 'Wokół okrągłego, ciemnego kanału układają się pierścienie twardej substancji z drobnymi ciemnymi plamkami przypominającymi „pajączki” (komórki kostne w jamkach). Te kręgi to osteony. **Werdykt: tkanka kostna!**'
  - icon: 🫧
    title: '4. Czy na gładkim, jednolitym tle widać „okienka” z komórkami po 1–3?'
    text: 'Ogromna ilość gładkiej, jednolitej substancji międzykomórkowej bez koncentrycznych słojów, a w niej jasne jamki kryjące pojedyncze komórki, pary lub trójki. **Werdykt: tkanka chrzęstna!**'
  - icon: 💍
    title: '5. Czy obraz przypomina siatkę pustych baniek lub „pierścionki z oczkiem”?'
    text: 'Duże, jasne, wielokątne lub kuliste pola (krople tłuszczu często wypłukują się podczas robienia preparatu i wyglądają na puste!) z cienką obwódką cytozolu i spłaszczonym jądrem zepchniętym na sam brzeg. **Werdykt: tkanka tłuszczowa!**'
  - icon: 🩸
    title: '6. Czy na jasnym tle pływają dziesiątki różowych krążków bez jądra?'
    text: 'Mnóstwo małych, okrągłych, lekko wklęsłych krążków bez jądra (erytrocyty), a między nimi tylko gdzieniegdzie większe komórki z ciemnym, płatowatym jądrem (leukocyty) i drobne pyłki (płytki krwi). **Werdykt: krew!**'
  - icon: ⚡
    title: '7. Czy widzisz gwiaździste komórki z długimi wypustkami?'
    text: 'Duże, nieregularne ciała komórek z wyraźnym dużym jądrem i odchodzącymi w różne strony rozgałęzionymi wypustkami (dendryty i akson), a dookoła mnóstwo drobniejszych ciemnych kropek (jąder komórek glejowych). **Werdykt: tkanka nerwowa!**'
done: Klucz opanowany – pora na zagadki!
```

## Ściągawka detektywa – 7 tkanek w jednej tabeli

| tkanka | znak rozpoznawczy w okularze | substancja międzykomórkowa | główna funkcja |
|---|---|---|---|
| **nabłonkowa** | ciasno ułożone warstwy (płaskie, słupki, rzęski) | minimalna ilość | ochrona, wchłanianie, wydzielanie, odbiór bodźców |
| **mięśniowa** | długie cylindry z prążkami, wrzeciona lub rozgałęzienia ze wstawkami | niewielka ilość | ruch ciała, skurcze narządów i pompowanie krwi |
| **kostna** | koncentryczne kręgi (**osteony**) wokół kanałów | bardzo dużo, twarda i sprężysta | podpora, ochrona narządów, dźwignie dla mięśni |
| **chrzęstna** | gładkie tło + jamki z komórkami po 1–3 | bardzo dużo, gładka i elastyczna | amortyzacja, gładkie powierzchnie stawów |
| **tłuszczowa** | duże jasne komórki jak „pierścionki z oczkiem” | niewielka (cienkie włókna) | magazyn energii, izolacja cieplna, amortyzacja |
| **krew** | różowe bezjądrzaste krążki + nieliczne komórki z jądrem | bardzo dużo, **płynna** (osocze) | transport gazów i pokarmu, obrona, krzepnięcie |
| **nerwowa** | gwiaździste ciała neuronów z wypustkami + drobne komórki glejowe | niewielka ilość | odbiór bodźców i błyskawiczne przewodzenie impulsów |

## Jak profesjonalnie narysować preparat mikroskopowy?

Dobre obserwacje wymagają dobrej dokumentacji. W pracowni biologicznej rysunek nie jest pracą plastyczną – to **precyzyjny schemat naukowy**, z którego każda inna osoba odczyta dokładnie to, co widać w okularze.

```callout
kind: wskazowka
title: Pięć zasad rysunku mikroskopowego
text: |
  1. **Ołówek i gładka kartka:** Rysuj dobrze zaostrzonym ołówkiem (HB) na gładkim, białym papierze bez kratek. Nie używaj długopisu ani kredek!
  2. **Czyste, ciągłe linie:** Prowadź wyraźne, pojedyncze kreski (nie „kudłate” szkicowanie) i **nie cieniuj** ołówkiem – w biologii cieniowanie myli się ze strukturami komórki.
  3. **Wycinek, nie cały tłum:** Zamiast rysować 500 malutkich kropek w całym kółku pola widzenia, narysuj dokładnie i wyraźnie **fragment** (np. 3–5 komórek nabłonka, jeden osteon albo 1–2 neurony z otoczeniem).
  4. **Podpisy z boku, od linijki:** Wszystkie opisy ustaw równiutko w kolumnie z boku rysunku i połącz je ze strukturami **prostymi, niekrzyżującymi się liniami** (bez strzałek!).
  5. **Metryczka pod rysunkiem:** Zapisz nazwę tkanki, **całkowite powiększenie** (np. okular $10\times$ i obiektyw $40\times$ → `pow. 400×`), datę oraz jedno zdanie o znaku rozpoznawczym.
```

## Pięć zagadek z okularu – jaka to tkanka?

Sprawdź się w roli detektywa! Przeczytaj opis obrazu widocznego przy powiększeniu $400\times$, wskaż tkankę i pomyśl, jaką cechę przystosowawczą właśnie widać, a potem sprawdź odpowiedź.

```reveal
title: Preparat A – różowe krążki i fioletowe płatki
prompt: 'Na jasnym, równym tle pływa kilkadziesiąt identycznych, okrągłych, różowych krążków z wyraźnie jaśniejszym środkiem – żaden z nich nie ma jądra. Między nimi widać tylko dwie większe komórki z ciemnym, fioletowym, wielopłatowym jądrem. Jaka to tkanka i jak nazywają się oba rodzaje komórek?'
hint: 'Skorzystaj z kroku 6 w kluczu detektywistycznym.'
answer: 'To **krew** (rozmaz krwi). Liczne różowe krążki bez jądra z jaśniejszym (wklęsłym) środkiem to **krwinki czerwone (erytrocyty)** – brak jądra daje im miejsce na hemoglobinę. Dwie duże komórki z fioletowym, płatowatym jądrem to **krwinki białe (leukocyty)** broniące organizm przed drobnoustrojami.'
```

```reveal
title: Preparat B – długie pasma w paski
prompt: 'Przez całe pole widzenia ciągną się równoległe, długie, grube cylindry. Na całej długości każdego cylindra widać drobniutkie, powtarzające się jasne i ciemne prążki poprzeczne, a tuż przy samych brzegach włókien widać liczne spłaszczone fioletowe jądra. Nie widać żadnych rozgałęzień ani wstawek. Jaka to tkanka i jak działa?'
hint: 'Zwróć uwagę na położenie wielu jąder oraz brak rozgałęzień.'
answer: 'To **tkanka mięśniowa poprzecznie prążkowana szkieletowa**. Regularne ułożenie włókien białkowych tworzy widoczne poprzeczne prążki i pozwala na bardzo **szybkie, silne skurcze zależne od naszej woli** (np. w mięśniach kończyn).'
```

```reveal
title: Preparat C – las ściętych pni
prompt: 'Obraz wygląda jak przekrój wiązki ściętych pni drzew ułożonych ciasno obok siebie. Każdy „pień” ma w środku ciemne, okrągłe oczko, a wokół niego biegną równe, koncentryczne pierścienie nakrapiane drobnymi ciemnymi „pajączkami” z cieniutkimi kanalikami. Jaka to tkanka i co biegnie w środkowych oczkach?'
hint: 'Przypomnij sobie budowę osteonu.'
answer: 'To **tkanka kostna** (zbita). Koncentryczne struktury to **osteony**, drobne „pajączki” w jamkach to żywe **komórki kostne**, a przez środkowe kanały biegną **naczynia krwionośne i nerwy** odżywiające kość.'
```

```reveal
title: Preparat D – rząd słupków ze szczoteczką
prompt: 'Wzdłuż krawędzi wolnej, białej przestrzeni stoi jeden równy szereg wysokich, słupkowatych komórek ściśle przylegających do siebie bokami. Na górnym brzegu każdej komórki widać delikatną, puszystą „szczoteczkę” drobnych nitek wystających w wolną przestrzeń. Gdzie w organizmie występuje ta tkanka?'
hint: 'Komórki przylegają ściśle w jednej warstwie i mają ruchome nitki na powierzchni.'
answer: 'To **tkanka nabłonkowa – nabłonek jednowarstwowy migawkowy (z rzęskami)**. Występuje w **drogach oddechowych** (np. w tchawicy i oskrzelach), gdzie ruchome rzęski wymiatają śluz z kurzem i bakteriami w stronę gardła.'
```

```reveal
title: Preparat E – gwiazdy w gęstej pajęczynie
prompt: 'Na preparacie widać kilka dużych, nieregularnych, gwiaździstych komórek z ogromnym jasnym jądrem. Od każdej z nich odchodzi wiele rozgałęzionych „gałązek” oraz jedna dłuższa, prosta nić biegnąca poza pole widzenia. Dookoła w tle rozsianych jest kilkadziesiąt drobnych, ciemnych punkcików. Jaka to tkanka i czym są małe punkciki w tle?'
hint: 'Która tkanka składa się z dwóch typów komórek: przewodzących sygnały i wspierających?'
answer: 'To **tkanka nerwowa**. Duże gwiaździste komórki z wypustkami (dendrytami i aksonem) to **neurony**, przystosowane do szybkiego przesyłania impulsów nerwowych. Liczne drobniejsze kropki w tle to jądra **komórek glejowych**, które odżywiają, chronią i podpierają neurony.'
```

Teraz sprawdź się przy prawdziwym obrazie: pod wirtualnym mikroskopem czeka osiem niepodpisanych preparatów.

```scene
model: biologia/mikroskop-tkanek
title: Rozpoznaj preparat
caption: 'Każdy krok to inny, niepodpisany preparat. Zmieniaj obiektyw i barwnik, a potem wybierz nazwę tkanki pod obrazem – scena powie, czy masz rację.'
height: 480
params: { tryb: rozpoznaj, preparat: chrzastka, zagadka: "1", obiektyw: 10, barwnik: he }
controls:
  - id: odpowiedz
    label: To jest
    type: choice
    value: ''
    options:
      - { value: nablonek, label: nabłonek }
      - { value: miesien-szkieletowy, label: m. szkieletowy }
      - { value: miesien-gladki, label: m. gładki }
      - { value: miesien-sercowy, label: m. serca }
      - { value: kosc, label: kość }
      - { value: chrzastka, label: chrząstka }
      - { value: tluszczowa, label: tłuszcz }
      - { value: krew, label: krew }
      - { value: nerwowa, label: nerwowa }
  - id: obiektyw
    label: Obiektyw
    type: choice
    value: 10
    options: [{ value: 4, label: "4×" }, { value: 10, label: "10×" }, { value: 40, label: "40×" }]
  - id: barwnik
    label: Barwnik
    type: choice
    value: he
    options: [{ value: he, label: róż i fiolet }, { value: niebieski, label: błękit }]
steps:
  - title: Preparat 1
    text: Przyjrzyj się tłu i jasnym okienkom. Wybierz nazwę tkanki pod obrazem.
    state: { preparat: chrzastka, zagadka: "1", odpowiedz: '', obiektyw: 10, barwnik: he }
  - title: Preparat 2
    text: Zacznij od 10×, potem przełącz na 40×. Czy małe krążki mają jądra?
    state: { preparat: krew, zagadka: "2", odpowiedz: '', obiektyw: 10, barwnik: niebieski }
  - title: Preparat 3
    text: Policz jądra w jednej komórce i sprawdź, gdzie leżą.
    state: { preparat: miesien-gladki, zagadka: "3", odpowiedz: '', obiektyw: 40, barwnik: he }
  - title: Preparat 4
    text: Spójrz na górny brzeg preparatu. Jak ułożone są komórki?
    state: { preparat: nablonek-migawkowy, zagadka: "4", odpowiedz: '', obiektyw: 40, barwnik: niebieski }
  - title: Preparat 5
    text: Zacznij od małego powiększenia i przybliżaj.
    state: { preparat: kosc, zagadka: "5", odpowiedz: '', obiektyw: 4, barwnik: he }
  - title: Preparat 6
    text: Przyjrzyj się kształtowi komórek i temu, gdzie leżą jądra.
    state: { preparat: miesien-sercowy, zagadka: "6", odpowiedz: '', obiektyw: 40, barwnik: niebieski }
  - title: Preparat 7
    text: Duże, jasne pola – ale gdzie są jądra?
    state: { preparat: tluszczowa, zagadka: "7", odpowiedz: '', obiektyw: 10, barwnik: he }
  - title: Preparat 8
    text: Zacznij od 10×, potem przybliż komórkę w środku pola.
    state: { preparat: nerwowa, zagadka: "8", odpowiedz: '', obiektyw: 10, barwnik: niebieski }
parts:
  - id: powiekszenie
    name: Powiększenie
    text: 'Okular razy obiektyw. Przy okularze 10× i obiektywie 40× obraz jest powiększony **400×**.'
  - id: podzialka
    name: Podziałka
    text: 'Odcinek o znanej długości. Porównaj z nim komórki: erytrocyt ma ok. 7,5 µm, komórka tłuszczowa – ok. 90 µm.'
```

## Połącz budowę z funkcją

```match
title: Cecha widoczna pod mikroskopem ↔ funkcja w organizmie
pairs:
  - { left: 'komórki ściśle stykające się w wielu warstwach', right: 'ochrona przed otarciami i wnikaniem drobnoustrojów' }
  - { left: 'rozgałęzione prążkowane komórki ze wstawkami', right: 'zgodne, rytmiczne i niestrudzone pompowanie krwi' }
  - { left: 'twarde osteony z solami wapnia i kolagenem', right: 'sztywna podpora ciała odporna na zgniatanie i złamanie' }
  - { left: 'wielka kropla tłuszczu wypełniająca komórkę', right: 'magazynowanie energii, izolacja cieplna i amortyzacja' }
  - { left: 'elastyczne dwuwklęsłe krążki bez jądra', right: 'wydajny transport tlenu nawet w najcieńszych naczyniach' }
  - { left: 'długi akson w izolującej osłonce mielinowej', right: 'błyskawiczne przesyłanie impulsów na duże odległości' }
```

## Sprawdź się

```quiz
title: Quiz laboratoryjny – rozpoznawanie tkanek i praca z mikroskopem
questions:
  - question: '1. Oglądasz niepodpisany preparat trwały i widzisz gładkie, jednolite tło z jasnymi jamkami, w których siedzą po 2–3 komórki. Nie ma koncentrycznych kręgów ani naczyń krwionośnych. Jaka to tkanka?'
    options:
      - text: 'tkanka chrzęstna'
        correct: true
      - text: 'tkanka kostna'
        feedback: 'W tkance kostnej widać wyraźne koncentryczne pierścienie (osteony) wokół kanałów z naczyniami.'
      - text: 'tkanka nabłonkowa'
        feedback: 'W nabłonku komórki ściśle do siebie przylegają – nie są zanurzone w gładkiej substancji międzykomórkowej.'
  - question: '2. Dlaczego przy rozpoznawaniu tkanki pod mikroskopem NIE wolno polegać na jej kolorze?'
    options:
      - text: 'Ponieważ większość tkanek jest naturalnie niemal przezroczysta, a kolor zależy od wybranego barwnika laboratoryjnego.'
        correct: true
      - text: 'Ponieważ mikroskop optyczny pokazuje wyłącznie obraz czarno-biały.'
        feedback: 'Mikroskop optyczny pokazuje kolory – ale są to barwy sztucznych barwników dodanych do preparatu.'
      - text: 'Ponieważ wszystkie tkanki człowieka w naturze są fioletowe.'
  - question: '3. Na preparacie widać komórki przypominające wielkie puste bańki z cienką obwódką i jądrem zepchniętym na sam brzeg. Jaką tkankę obserwujesz?'
    options:
      - text: 'tkankę tłuszczową'
        correct: true
      - text: 'tkankę mięśniową gładką'
        feedback: 'Tkanka mięśniowa gładka składa się z wąskich, wrzecionowatych komórek z jądrem pośrodku.'
      - text: 'krew'
        feedback: 'W rozmazie krwi dominują małe, okrągłe, bezjądrzaste erytrocyty pływające luźno na jasnym tle.'
  - question: '4. Podczas obserwacji preparatu trwałego na obiektywie 40× obraz stał się lekko rozmyty. Co należy zrobić?'
    options:
      - text: 'Delikatnie pokręcić śrubą mikrometryczną, aby poprawić ostrość.'
        correct: true
      - text: 'Szybko podnieść stolik śrubą makrometryczną.'
        feedback: 'Przy obiektywie 40× śruba makrometryczna grozi zgnieceniem preparatu i uszkodzeniem soczewki!'
      - text: 'Dodać kroplę wody pod szkiełko nakrywkowe.'
        feedback: 'Preparaty trwałe są na stałe zaklejone – nie dodajemy do nich wody ani barwnika.'
  - question: '5. Które zasady poprawnego rysunku mikroskopowego są PRAWDZIWE? Zaznacz wszystkie poprawne odpowiedzi.'
    multiple: true
    options:
      - { text: 'Rysujemy zaostrzonym ołówkiem na gładkiej kartce czystymi, ciągłymi liniami.', correct: true }
      - { text: 'Podpisy umieszczamy z boku i łączymy ze strukturami prostymi liniami od linijki.', correct: true }
      - { text: 'Pod rysunkiem wpisujemy nazwę preparatu i całkowite powiększenie (np. 400×).', correct: true }
      - { text: 'Cieniujemy tło kredkami i rysujemy na kartce w kratkę, żeby rysunek wyglądał jak obrazek.', feedback: 'W dokumentacji biologicznej unikamy kratek, kredek i cieniowania – liczy się czytelny, precyzyjny schemat!' }
  - question: '6. Który zestaw wymienia WYŁĄCZNIE tkanki należące do grupy tkanek łącznych?'
    options:
      - text: 'tkanka kostna, tkanka chrzęstna, tkanka tłuszczowa, krew'
        correct: true
      - text: 'tkanka kostna, tkanka chrzęstna, tkanka mięśniowa gładka, krew'
        feedback: 'Tkanka mięśniowa gładka należy do tkanek mięśniowych, nie łącznych.'
      - text: 'tkanka nabłonkowa, tkanka tłuszczowa, krew, tkanka nerwowa'
        feedback: 'Nabłonkowa i nerwowa to odrębne główne grupy tkanek.'
```

## Podsumowanie

- Siedem tkanek człowieka rozpoznajemy pod mikroskopem po **kształcie komórek**, ich **ułożeniu** i **ilości substancji międzykomórkowej**, a nigdy po samym kolorze barwnika.
- **Klucz znaków rozpoznawczych:** nabłonek = ciasne warstwy; mięśnie = włókna z prążkami / wrzeciona / wstawki; kość = koncentryczne osteony; chrząstka = gładkie tło z jamkami; tłuszcz = „pierścionki z oczkiem”; krew = różowe krążki bez jądra; tkanka nerwowa = gwiaździste neurony z wypustkami.
- Preparaty trwałe oglądamy zaczynając od **najmniejszego powiększenia**, a przy obiektywie $40\times$ używamy wyłącznie **śruby mikrometrycznej**.
- Poprawny **rysunek mikroskopowy** wykonujemy ołówkiem na gładkiej kartce, czystymi liniami bez cieniowania, z równymi podpisami połączonymi prostymi liniami oraz podanym **powiększeniem** i nazwą tkanki.
- W każdej tkance budowa widoczna pod mikroskopem jest ściśle dopasowana do pełnionej funkcji.
