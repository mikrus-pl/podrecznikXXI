---
title: "Lustro czy kartka? Odbicie od powierzchni gładkiej i chropowatej"
requirements: ["IX.3"]
minutes: 45
status: szkic
goals:
  - 'zbadasz doświadczalnie różnicę między odbiciem światła od powierzchni gładkiej i chropowatej,'
  - 'odróżnisz odbicie zwierciadlane od odbicia rozproszonego,'
  - 'wyjaśnisz, dlaczego na chropowatej kartce wciąż działa prawo odbicia, a mimo to nie widać w niej odbicia twarzy,'
  - 'wytłumaczysz codzienne zjawiska, takie jak czytelność ekranu w kinie oraz oślepianie na mokrym asfalcie.'
keywords: [odbicie zwierciadlane, odbicie rozproszone, powierzchnia gładka, powierzchnia chropowata, prawo odbicia]
---

## Zagadka białej kartki

Połóż na biurku obok siebie małe płaskie lusterko i białą kartkę z zeszytu. Który z tych przedmiotów odbija więcej światła?

Pewnie sądzisz, że lustro odbija wielokrotnie więcej! Tymczasem różnica jest zaskakująco niewielka: dobre domowe lustro odbija około 90–95% padającego światła, a zwykła biała kartka papieru – aż około 80–85%!

Skoro kartka odsyła w pokój niemal tyle samo światła co lustro, dlaczego w lustrze widzisz wyraźnie każdy szczegół swojej twarzy, a na kartce – wyłącznie równomierną białą powierzchnię?

## Doświadczenie: wiązka światła na lustrze, kartce i folii

Sprawdźmy to w prostym doświadczeniu w lekko przyciemnionym pokoju. Potrzebujesz latarki (najlepiej z kartonową nakładką z wąską szczeliną albo małym otworem), płaskiego lusterka, białej kartki i kawałka kuchennej folii aluminiowej.

```steps
title: Gładkie kontra chropowate – trzy próby
steps:
  - icon: 🪞
    title: Próba 1 – płaskie lusterko
    text: Poświeć ukośnie wąską wiązką na lusterko leżące na stole. Na ścianie lub suficie naprzeciwko pojawia się wyraźna, bardzo jasna plamka („zajączek”). Samo lusterko, gdy patrzysz na nie z boku, pozostaje dość ciemne.
  - icon: 📄
    title: Próba 2 – biała kartka papieru
    text: Podmień lusterko na białą kartkę i poświeć dokładnie w ten sam sposób. „Zajączek” na ścianie znika! Za to jasną plamę na samej kartce widać świetnie **z każdego miejsca w pokoju**.
  - icon: 🥈
    title: Próba 3 – gładka i pognieciona folia aluminiowa
    text: Wytnij kawałek gładkiej folii aluminiowej – zachowuje się prawie jak lustro i rzuca na ścianę wyraźny blask. Teraz mocno pognieć ten sam kawałek w kulkę i rozprostuj. Substancja (aluminium) jest ta sama, ale ostry „zajączek” znika – światło rozbiega się na wszystkie strony!
  - icon: 💡
    title: Wniosek
    text: 'O tym, czy powierzchnia działa jak lustro, decyduje nie tylko to, ile światła odbija, ale przede wszystkim to, jak bardzo jest **gładka**.'
done: Zobaczmy, co się dzieje w powiększeniu!
```

## Pod mikroskopem: odbicie zwierciadlane i rozproszone

Dlaczego pogniecenie folii albo zamiana lustra na papier tak drastycznie zmienia bieg światła? Zajrzyjmy na obie powierzchnie pod silnym mikroskopem!

```scene
model: fizyka/prawo-odbicia
title: Wiązka światła pod mikroskopem
caption: Przesuwaj suwak gładkości od lustra do kartki. Kropki na przerywanym łuku (ekranie) pokazują, gdzie trafiły odbite promienie. Nierówności są w modelu ogromnie powiększone.
height: 460
params: { tryb: chropowata, alfa: 40 }
controls:
  - { id: chropowatosc, label: Chropowatość, type: slider, min: 0, max: 1, step: 0.05, value: 0 }
  - { id: alfa, label: Kąt padania wiązki, type: slider, min: 0, max: 80, step: 1, value: 40, unit: "°" }
  - { id: normalna, label: Pokaż normalne, type: toggle, value: true }
  - { id: lupa, label: Zmierz jeden promień, type: toggle, value: false }
steps:
  - title: Gładkie lustro
    text: Na gładkie lustro pada równoległa wiązka siedmiu promieni. Wszystkie normalne stoją **równolegle**, więc odbite promienie też biegną równolegle i trafiają w jedno miejsce ekranu – to „zajączek”.
    state: { chropowatosc: 0, alfa: 40, normalna: true, lupa: false }
  - title: Trochę nierówności
    text: Gnieciemy folię. Powierzchnia składa się teraz z małych **mikrościanek** pochylonych w różne strony. Normalne się rozchodzą – i odbite promienie też.
    state: { chropowatosc: 0.4, normalna: true, lupa: false }
  - title: Kartka papieru
    text: Kartka pod mikroskopem to plątanina włókien. Odbite promienie lecą we wszystkie strony i trafiają w cały ekran. Jasną kartkę widać z każdego miejsca pokoju.
    state: { chropowatosc: 1, normalna: false, lupa: false }
  - title: Czy prawo odbicia przestało działać?
    text: Zmierzmy jeden promień. Jego kąt padania i kąt odbicia liczymy od **normalnej jego mikrościanki**. Są równe! Prawo odbicia działa w każdym punkcie.
    state: { chropowatosc: 1, normalna: true, lupa: true }
  - title: Odbicie rozproszone
    text: Każdy promień odbił się zgodnie z prawem odbicia. Rozbiegły się tylko dlatego, że mikrościanki są różnie pochylone. To jest **odbicie rozproszone**.
    state: { chropowatosc: 1, normalna: true, lupa: false }
  - title: Twoja kolej
    text: Ustaw dowolną chropowatość i kąt padania, a potem włącz pomiar jednego promienia. Sprawdź, czy kiedyś α i β się różnią.
    state: { chropowatosc: 0.6, lupa: true }
parts:
  - id: powierzchnia
    name: Powierzchnia w powiększeniu
    text: Lustro jest gładkie. Kartka i pognieciona folia składają się z mikrościanek pochylonych pod różnymi kątami.
  - id: wiazka
    name: Wiązka równoległa
    text: Siedem równoległych promieni z jednej latarki. Wszystkie padają pod tym samym kątem.
  - id: normalne
    name: Lokalne normalne
    text: W każdym punkcie padania normalna jest prostopadła do **tej mikrościanki**, w którą trafił promień.
  - id: promienie-odbite
    name: Promienie odbite
    text: Na gładkiej powierzchni zostają równoległe. Na chropowatej rozbiegają się w różne strony.
  - id: ekran
    name: Ekran
    text: Ściana, na którą padają odbite promienie. Kropki pokazują, gdzie trafił każdy promień.
  - id: lupa
    name: Pomiar jednego promienia
    text: Kąt padania i kąt odbicia jednego promienia, zmierzone od normalnej jego mikrościanki. Zawsze są równe.
```

- **Powierzchnia lustra** jest idealnie równa i wypolerowana – jej nierówności są tysiące razy mniejsze od grubości ludzkiego włosa. Wszystkie normalne w kolejnych punktach padania stoją **równolegle** do siebie, jak szeregi żołnierzy na baczność. Dlatego gdy na lustro pada równoległa wiązka światła, wszystkie promienie odbijają się w **jednym, wspólnym kierunku** i dalej biegną równolegle. To jest **odbicie zwierciadlane** (kierunkowe).
- **Powierzchnia kartki papieru** pod mikroskopem wcale nie jest płaska! Wygląda jak gęsta plątanina włókien drewna, pagórków i dolinek – składa się z milionów malutkich mikrościanek pochylonych pod najróżniejszymi kątami.

```callout
kind: uwaga
title: Czy na kartce przestaje działać prawo odbicia?!
text: 'To jeden z najczęstszych błędów! Na chropowatej kartce **prawo odbicia ($\alpha = \beta$) działa w KAŻDYM punkcie tak samo dokładnie jak na lustrze!** Tyle że w każdym punkcie powierzchnia jest nachylona pod innym kątem, więc lokalne normalne sterczą w najróżniejszych kierunkach. Dlatego odbite promienie rozbiegają się we wszystkie strony świata!'
```

```callout
kind: definicja
title: Odbicie zwierciadlane i odbicie rozproszone
text: '**Odbicie zwierciadlane** zachodzi na powierzchni gładkiej – równoległa wiązka promieni pozostaje po odbiciu równoległa, dzięki czemu widzimy wyraźny obraz. **Odbicie rozproszone** zachodzi na powierzchni chropowatej – w każdym mikropunkcie obowiązuje prawo odbicia, ale z powodu różnych nachyleń powierzchni promienie rozbiegają się we wszystkich kierunkach.'
```

Zbierzmy najważniejsze różnice w jednej tabeli:

| Cecha | Odbicie zwierciadlane | Odbicie rozproszone |
| --- | --- | --- |
| Powierzchnia pod mikroskopem | Gładka, równa | Chropowata (pagórki, włókna, mikrościanki) |
| Kierunek normalnych w różnych punktach | Wszystkie równoległe do siebie | Skierowane w najróżniejsze strony |
| Czy obowiązuje prawo odbicia $\alpha = \beta$? | **Tak**, w każdym punkcie | **Tak**, w każdym punkcie! |
| Co dzieje się z wiązką równoległą? | Zostaje równoległa (biegnie w jednym kierunku) | Rozbiega się chaotycznie we wszystkie strony |
| Czy widać wyraźny obraz odbitych przedmiotów? | Tak (np. własną twarz) | Nie (widać kolor i kształt samej powierzchni) |
| Przykłady | Lustro, spokojna tafla wody, wypolerowany metal | Kartka papieru, ściana, ekran kinowy, suchy asfalt |

## Świat bez odbicia rozproszonego i zagadka mokrego asfaltu

Wyobraź sobie przez chwilę, że wszystkie przedmioty w szkole zamieniają się w idealne lustra. Czy dałoby się uczyć? Absolutnie nie!

Gdyby strony podręcznika odbijały światło zwierciadlanie, z jednego jedynego kąta raziłaby Cię prosto w oczy oślepiająca plama od lampy na suficie, a z każdego innego kąta kartka wyglądałaby ciemno i odbijała wyłącznie twarz czytającej osoby. **Odbicie rozproszone jest bezcenne** – dzięki niemu:
- **widzimy przedmioty z każdego kąta**, niezależnie od tego, skąd pada światło,
- **ekran w kinie** (specjalnie matowy i lekko chropowaty!) wysyła światło z projektora równomiernie do całej sali – tak samo dobrze widzi osoba w pierwszym rzędzie z boku, jak i w ostatnim na środku,
- tablice szkolne i matowe monitory nie męczą oczu ostrymi odblaskami.

A teraz rozwiążmy codzienną zagadkę drogową: **dlaczego w deszczową noc asfalt potrafi oślepiać kierowców jak wielkie lustro?**

```scene
model: fizyka/prawo-odbicia
title: Asfalt suchy i mokry
caption: Włącz i wyłącz wodę. Pokazujemy tylko światło odbite od wierzchu – część światła wnika w wodę i odbija się od kamyczków.
height: 440
params: { tryb: chropowata, alfa: 70, chropowatosc: 1 }
controls:
  - { id: woda, label: Deszcz – woda w szczelinach, type: toggle, value: false }
  - { id: alfa, label: Kąt padania światła, type: slider, min: 0, max: 80, step: 1, value: 70, unit: "°" }
steps:
  - title: Suchy asfalt
    text: Światło reflektorów pada nisko, pod dużym kątem. Kamyczki asfaltu rozpraszają je na wszystkie strony – droga jest łagodnie oświetlona.
    state: { woda: false, alfa: 70, normalna: false }
  - title: Spada deszcz
    text: Woda wypełnia szczeliny między kamyczkami. Na wierzchu powstaje **gładka tafla** – i wszystkie promienie odbijają się w jedną stronę, jak od lustra.
    state: { woda: true, alfa: 70, normalna: true }
  - title: Oślepiający blask
    text: Ta skupiona wiązka trafia prosto w oczy kierowcy jadącego z naprzeciwka. Za to do własnych oczu kierowcy wraca od drogi mniej światła.
    state: { woda: true, alfa: 70, normalna: false }
parts:
  - id: powierzchnia
    name: Asfalt
    text: Kamyczki i smoła tworzą bardzo chropowatą powierzchnię.
  - id: woda
    name: Warstewka wody
    text: Wypełnia zagłębienia i tworzy gładką powierzchnię, która odbija światło zwierciadlanie.
  - id: promienie-odbite
    name: Światło odbite
    text: Od suchego asfaltu – rozproszone. Od mokrego – skupione w jednym kierunku.
```

Suchy asfalt to mieszanka drobnych kamyczków i smoły – jest bardzo chropowaty. Światło reflektorów nadjeżdżającego auta odbija się od niego w sposób **rozproszony**: rozchodzi się na boki, więc droga jest łagodnie oświetlona i widać pasy oraz krawężnik.

Kiedy jednak spada deszcz, **woda wypełnia wszystkie drobne szczeliny i zagłębienia** między kamyczkami! Na wierzchu tworzy się gładka, ciągła warstewka wody. Droga zamienia się w gigantyczne lustro – światło z reflektorów samochodu z naprzeciwka odbija się **zwierciadlanie** i trafia skupioną wiązką prosto w oczy kierowcy! Na dodatek własne reflektory kierowcy zamiast wracać rozproszone z drogi do oka, uciekają zwierciadlanie daleko do przodu, więc mokra szosa wydaje się zarazem ciemniejsza i bardziej oślepiająca.

Dokładnie tak samo działa **lakierowanie drewna** albo **woskowanie podłogi** – lakier wypełnia mikroskopijne pory i zamienia matową powierzchnię w błyszczącą!

```callout
kind: ciekawostka
title: Czy druciana siatka może być lustrem?
text: 'Okazuje się, że powierzchnia jest „gładka”, gdy jej nierówności są mniejsze niż długość fali, która na nią pada! Fale światła widzialnego są niewyobrażalnie krótkie (tysięczne części milimetra), więc kartka jest dla nich bardzo chropowata. Natomiast fale radiowe mają długość liczoną w centymetrach lub metrach – dlatego dla teleskopu radiowego nawet metalowa siatka z dużymi oczkami działa jak idealnie gładkie zwierciadło! Więcej o rodzinie fal elektromagnetycznych i ich długościach przeczytasz w rozdziale 5.'
```

## Ćwiczenia i zagadki

```match
title: Jaki to rodzaj odbicia?
pairs:
  - { left: 'spokojna tafla jeziora o świcie (widać odbite góry)', right: 'odbicie zwierciadlane' }
  - { left: 'biały ekran w sali kinowej', right: 'odbicie rozproszone' }
  - { left: 'mokra droga w nocy odbijająca światła aut w oczy kierowcy', right: 'odbicie zwierciadlane' }
  - { left: 'matowa kartka książki, którą widać pod każdym kątem', right: 'odbicie rozproszone' }
  - { left: 'pognieciona i rozprostowana folia aluminiowa', right: 'odbicie rozproszone' }
  - { left: 'wypolerowana karoseria nowego samochodu', right: 'odbicie zwierciadlane' }
```

```reveal
title: Zadanie 1 – ekran telefonu kontra czytnik e-booków
prompt: 'W słoneczny dzień w parku na błyszczącym, szklanym ekranie smartfona trudno przeczytać wiadomość, bo ciągle widać w nim odbicie nieba i własnej twarzy. Na matowym ekranie czytnika e-booków tekst pozostaje wyraźny nawet w pełnym słońcu. Wyjaśnij różnicę językiem fizyki.'
hint: Pomyśl, w jaki sposób oba ekrany odbijają równoległe promienie Słońca.
answer: 'Gładkie szkło smartfona daje **odbicie zwierciadlane** – światło Słońca i nieba odbija się w uporządkowanej wiązce wprost w stronę oczu, tworząc jasne, przeszkadzające odbicia. Matowa powierzchnia czytnika ma mikroskopijne nierówności, które powodują **odbicie rozproszone** – światło słoneczne rozchodzi się we wszystkie strony, dzięki czemu nie powstaje ostry odblask, a czarne litery na jasnym tle pozostają doskonale czytelne.'
```

```reveal
title: Zadanie 2 – wiatr na jeziorze
prompt: 'Rano, przy bezwietrznej pogodzie, w tafli jeziora widać idealne odbicie drzew rosnących na brzegu. Chwilę później zrywa się wiatr, powierzchnia wody marszczy się w drobne fale i obraz drzew znika – zostają tylko migoczące plamy. Czy zmieniła się substancja, z której składa się powierzchnia? Wyjaśnij, co się stało z promieniami.'
answer: 'Substancja (woda) pozostała ta sama, zmienił się wyłącznie **kształt jej powierzchni**. Z gładkiej płaszczyzny powstała powierzchnia pofałdowana, pełna nachylonych pod różnymi kątami zboczy fal. Nadal w każdym punkcie obowiązuje prawo odbicia, ale normalne patrzą już w różne strony, więc odbicie zwierciadlane zamieniło się w rozproszone i uporządkowany obraz drzew uległ rozpadowi.'
```

```reveal
title: Zadanie 3 – dwa razy większe bezpieczeństwo na drodze
prompt: 'Dlaczego znaki drogowe nie są zrobione ani ze zwykłego płaskiego lustra, ani wyłącznie z matowej farby? Jakie dwa różne triki optyczne przydają się na drodze?'
answer: 'Zwykłe płaskie lustro odbiłoby światło reflektorów w bok (nie do kierowcy), chyba że stałoby idealnie prostopadle do auta. Zwykła matowa farba rozprasza światło we wszystkie strony, więc w nocy wraca do kierowcy tylko niewielki ułamek światła i znak byłby słabo widoczny z daleka. Dlatego znaki pokrywa się folią odblaskową z milionami mikroskopijnych retroreflektorów (z poprzedniej lekcji!) – odsyłają światło z powrotem w stronę kierowcy, a jednocześnie rozpraszają je pod niewielkim kątem, żeby było czytelne z całego pasa ruchu.'
```

## Sprawdź się

```quiz
title: Sprawdź się – odbicie gładkie i chropowate
questions:
  - question: Dlaczego w białej kartce papieru nie widać własnego odbicia, choć odbija ona ponad 80% padającego światła?
    options:
      - text: Ponieważ powierzchnia papieru jest mikroskopowo chropowata i rozprasza odbite promienie we wszystkie strony.
        correct: true
      - text: Ponieważ papier pochłania wszystkie promienie tworzące obraz.
        feedback: Biała kartka pochłania mało światła – problemem jest kierunek odbicia, a nie jego ilość!
      - text: Ponieważ na papierze nie obowiązuje prawo odbicia światła.
        feedback: Uwaga – prawo odbicia obowiązuje w każdym punkcie powierzchni papieru!
  - question: Czy podczas odbicia rozproszonego w każdym mikropunkcie powierzchni obowiązuje prawo odbicia (α = β)?
    options:
      - text: Tak – w każdym punkcie kąt odbicia jest równy kątowi padania względem lokalnej normalnej.
        correct: true
      - text: Nie – na powierzchniach chropowatych promienie odbijają się pod zupełnie losowym kątem niezależnym od normalnej.
        feedback: Prawo odbicia działa zawsze! Rozproszenie wynika stąd, że lokalne normalne na nierównościach są różnie nachylone.
      - text: Tylko wtedy, gdy światło pada dokładnie pionowo z góry.
        feedback: Prawo odbicia działa dla każdego kąta padania i każdej mikrościanki.
  - question: Co dzieje się z równoległą wiązką światła po odbiciu zwierciadlanym od płaskiej, gładkiej powierzchni?
    options:
      - text: Pozostaje wiązką równoległą, biegnącą w jednym określonym kierunku.
        correct: true
      - text: Rozbiega się równomiernie we wszystkie strony pokoju.
        feedback: To opis odbicia rozproszonego, a nie zwierciadlanego!
      - text: Zbiega się w jednym punkcie tuż przed lustrem.
        feedback: Płaskie lustro nie skupia równoległej wiązki w jeden punkt.
  - question: Dlaczego mokry asfalt w nocy odbija światła samochodów jak lustro?
    options:
      - text: Woda wypełnia drobne nierówności asfaltu i tworzy gładką powierzchnię dającą odbicie zwierciadlane.
        correct: true
      - text: Woda sprawia, że asfalt staje się naturalnym źródłem światła.
        feedback: Woda nie świeci własnym światłem – zmienia tylko gładkość powierzchni.
      - text: Na mokrym asfalcie światło całkowicie przestaje się odbijać.
        feedback: Wręcz przeciwnie – odbija się kierunkowo prosto w oczy kierowcy jadącego z naprzeciwka!
  - question: Który z poniższych przedmiotów MUSI dawać odbicie rozproszone, aby dobrze spełniał swoją funkcję?
    options:
      - text: Ekran w sali kinowej.
        correct: true
      - text: Lusterko wsteczne w samochodzie.
        feedback: Lusterko samochodowe musi tworzyć wyraźny obraz – potrzebuje odbicia zwierciadlanego.
      - text: Lusterko w peryskopie.
        feedback: W peryskopie potrzebujemy uporządkowanej wiązki i wyraźnego obrazu, czyli odbicia zwierciadlanego.
```

## Podsumowanie

- O wyglądzie odbicia decyduje **gładkość powierzchni** w skali mikroskopowej, a nie tylko ilość odbijanego światła.
- **Odbicie zwierciadlane** (na powierzchni gładkiej): wszystkie normalne są równoległe, więc równoległa wiązka zostaje równoległa i powstaje wyraźny obraz.
- **Odbicie rozproszone** (na powierzchni chropowatej): lokalne normalne są pochylone w różne strony, więc promienie rozbiegają się we wszystkich kierunkach.
- **W obu rodzajach odbicia w każdym punkcie obowiązuje prawo odbicia ($\alpha = \beta$)!**
- Odbicie rozproszone pozwala widzieć przedmioty z każdego kąta (np. kartkę i ekran w kinie), a wypełnienie nierówności cieczą lub lakierem (np. **mokry asfalt**) zamienia odbicie rozproszone w zwierciadlane.
