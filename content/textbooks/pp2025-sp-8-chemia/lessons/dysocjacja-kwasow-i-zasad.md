---
title: "Dysocjacja elektrolityczna: skąd biorą się jony H⁺ i OH⁻"
requirements: ["VI.4", "VI.6"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, na czym polega dysocjacja elektrolityczna kwasów i zasad pod wpływem wody,'
  - 'zapiszesz jednoetapowe równania dysocjacji elektrolitycznej dla sześciu poznanych kwasów oraz zasad metali 1. i 2. grupy,'
  - 'powiążesz odczyn kwasowy roztworu z nadmiarem kationów wodoru H⁺, a odczyn zasadowy z nadmiarem anionów wodorotlenkowych OH⁻.'
keywords: [dysocjacja elektrolityczna, elektrolit, kation wodoru, anion wodorotlenkowy, anion reszty kwasowej, odczyn kwasowy, odczyn zasadowy, odczyn obojętny, równanie dysocjacji]
---

## Zagadka żarówki i czystej wody

Wyobraź sobie prosty obwód elektryczny: bateria, mała żarówka i dwa metalowe pręty (elektrody) zanurzone w zlewce. Kiedy wlejesz do zlewki idealnie czystą **wodę destylowaną** – żarówka nie świeci. Jeśli wsypiesz do suchej zlewki same białe granulki stałego **wodorotlenku sodu** ($\text{NaOH}$) – żarówka również pozostaje ciemna.

Teraz dzieje się coś fascynującego: wrzucasz kilka granulek $\text{NaOH}$ do wody destylowanej i mieszasz. W tej samej chwili **żarówka jasno rozbłyska**! Dokładnie tak samo zachowa się obwód, jeśli do czystej wody dolejesz odrobinę kwasu chlorowodorowego lub siarkowego(VI).

Jak to możliwe, że ani czysta woda, ani suchy wodorotlenek same nie przewodzą prądu, a po połączeniu nagle zaczynają go przewodzić? Żeby prąd popłynął przez ciecz, muszą pojawić się w niej **swobodnie poruszające się ładunki elektryczne** – czyli **jony**. Skąd się tam wzięły?

## Co woda robi z kwasem i zasadą?

Tajemnica tkwi w samej cząsteczce wody ($\text{H}_2\text{O}$). Nie jest ona całkiem symetryczna – tworzy **dipol elektryczny**, czyli drobinę o dwóch przeciwnych biegunach elektrycznych: od strony atomów wodoru ma leciutki ładunek dodatni, a od strony atomu tlenu – leciutki ładunek ujemny.

Zobacz, co woda robi z cząsteczką kwasu i z wodorotlenkiem.

```scene
model: chemia/dysocjacja
title: 'Woda rozdziela związek na jony'
caption: 'Model jednej cząsteczki kwasu i jednej porcji jonów wodorotlenku; cząsteczek wody nie narysowano. Wielkości drobin są umowne.'
height: 440
params: { jony: true, rownanie: true }
controls:
  - id: zwiazek
    label: Związek
    type: choice
    options: [{ value: hcl, label: 'HCl' }, { value: naoh, label: 'NaOH' }]
  - { id: rozpad, label: W wodzie, type: toggle, value: false }
steps:
  - title: Cząsteczka chlorowodoru
    text: 'Poza wodą wodór i chlor są połączone wiązaniem. W cząsteczce nie ma swobodnych ładunków – taki gaz nie przewodzi prądu.'
    state: { zwiazek: hcl, rozpad: false }
  - title: Woda rozrywa wiązanie
    text: 'W wodzie wiązanie pęka. Powstają dwa jony: **kation wodoru** $\text{H}^+$ i **anion chlorkowy** $\text{Cl}^-$. Pod zlewką pojawiło się równanie – z wodą nad strzałką.'
    state: { zwiazek: hcl, rozpad: true }
  - title: Suchy wodorotlenek sodu
    text: 'Tu jony istnieją od początku, ale w krysztale są unieruchomione. Dlatego suche granulki $\text{NaOH}$ też nie przewodzą prądu.'
    state: { zwiazek: naoh, rozpad: false }
  - title: Woda uwalnia jony
    text: 'Woda odrywa jony od kryształu. Kation $\text{Na}^+$ i anion $\text{OH}^-$ pływają teraz swobodnie – roztwór przewodzi prąd i żarówka świeci.'
    state: { zwiazek: naoh, rozpad: true }
parts:
  - id: wodor
    name: Kation wodoru
    text: 'Atom wodoru, który w wodzie odłączył się od cząsteczki kwasu jako jon $\text{H}^+$. Każdy kwas uwalnia takie kationy.'
  - id: reszta
    name: Anion reszty kwasowej
    text: 'To, co zostało z cząsteczki kwasu. Ma tyle ładunków ujemnych, ile kationów $\text{H}^+$ się odłączyło.'
  - id: metal
    name: Kation metalu
    text: 'Jon dodatni z wodorotlenku. Jego ładunek równa się wartościowości metalu.'
  - id: grupa-oh
    name: Anion wodorotlenkowy
    text: 'Jon $\text{OH}^-$. Każda zasada uwalnia takie aniony – to one odpowiadają za odczyn zasadowy.'
  - id: woda
    name: Woda
    text: 'Przyczyna dysocjacji. Dlatego jej wzór piszemy **nad strzałką** równania.'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Po lewej związek, po prawej jony. Policz: atomów jest tyle samo po obu stronach, a suma ładunków po prawej wynosi zero.'
  - id: osad
    name: Osad
    text: 'Wodorotlenek nierozpuszczalny w wodzie nie rozpada się na swobodne jony – równania dysocjacji dla niego nie piszemy.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Stężone kwasy i wodorotlenki metali 1. i 2. grupy są żrące: okulary ochronne i rękawice.'
```

- Kiedy do wody wrzucisz kryształ zasady (np. $\text{NaOH}$), miliardy ruchliwych cząsteczek wody otaczają jony stojące na brzegu kryształu i delikatnie je odrywają. Uwięzione dotąd w sztywnej sieci kationy $\text{Na}^+$ i aniony $\text{OH}^-$ zaczynają **swobodnie pływać** w całej objętości cieczy.
- Kiedy w wodzie rozpuszcza się cząsteczka kwasu (np. $\text{HCl}$), cząsteczki wody przyciągają jej końce w przeciwne strony tak silnie, że rozrywają wiązanie przy wodorze – powstają swobodne **kationy wodoru $\text{H}^+$** oraz **aniony reszty kwasowej** (tu $\text{Cl}^-$).

```text
Kryształ zasady NaOH w wodzie:          Cząsteczka HCl w wodzie:

  [Na+][OH-][Na+]                          H - Cl
  [OH-][Na+][OH-]                           |  |
         |                                  v  v  (woda rozrywa wiązanie)
         v  (woda rozdziela jony)
                                          H+  +  Cl-
   Na+     OH-     Na+   OH-             (swobodne jony w roztworze)
```

Ten proces rozpadu związku chemicznego na swobodne jony pod wpływem rozpuszczalnika (wody) nazywamy **dysocjacją elektrolityczną** (od łacińskiego *dissociatio* – rozdzielenie).

```callout
kind: definicja
title: Dysocjacja elektrolityczna i elektrolit
text: '**Dysocjacja elektrolityczna** to rozpad cząsteczek lub kryształów jonowych substancji na swobodne jony (kationy i aniony) pod wpływem wody. Substancję, której wodny roztwór przewodzi prąd elektryczny dzięki obecności swobodnych jonów, nazywamy **elektrolitem**.'
```

## Dysocjacja elektrolityczna kwasów (zapis jednoetapowy)

Prześledź to w scenie: wybierz kwas, wlej wodę i porównaj równanie pod zlewką z zapisem w lekcji.

```scene
model: chemia/dysocjacja
title: 'Dysocjacja kwasów: kationy wodoru i anion reszty kwasowej'
caption: 'Scena pokazuje rozpad jednej cząsteczki. W roztworach kwasów słabych (węglowego i octowego) na jony rozpada się tylko niewielka część cząsteczek.'
height: 440
params: { jony: true, rownanie: true }
controls:
  - id: zwiazek
    label: Kwas
    type: choice
    options: [{ value: hcl, label: 'HCl' }, { value: hno3, label: 'HNO₃' }, { value: h2so4, label: 'H₂SO₄' }, { value: h2co3, label: 'H₂CO₃' }, { value: h3po4, label: 'H₃PO₄' }, { value: ch3cooh, label: 'CH₃COOH' }]
  - { id: rozpad, label: W wodzie, type: toggle, value: true }
steps:
  - title: Jeden wodór – jeden minus
    text: 'Kwas chlorowodorowy: odłącza się **1** kation $\text{H}^+$, więc anion chlorkowy ma **1** ładunek ujemny.'
    state: { zwiazek: hcl, rozpad: true }
  - title: 'Dwa wodory – ładunek 2−'
    text: 'Od kwasu siarkowego(VI) odłączają się **2** kationy $\text{H}^+$. Reszta kwasowa zostaje z ładunkiem $2-$: to anion siarczanowy(VI). W równaniu dwójka stoi **przed** $\text{H}^+$.'
    state: { zwiazek: h2so4, rozpad: true }
  - title: 'Trzy wodory – ładunek 3−'
    text: 'Kwas fosforowy(V): $3\,\text{H}^+$ i anion fosforanowy(V) $\text{PO}_4^{3-}$. Policz ładunki: trzy plusy i trzy minusy dają zero.'
    state: { zwiazek: h3po4, rozpad: true }
  - title: Kwas azotowy(V)
    text: 'Zanim wlejesz wodę: ile kationów $\text{H}^+$ powstanie i jaki ładunek będzie miał anion? Sprawdź przełącznikiem „W wodzie”.'
    state: { zwiazek: hno3, rozpad: false }
  - title: 'Kwas octowy: tylko jeden wodór'
    text: 'Odłącza się wyłącznie wodór z grupy $-\text{COOH}$. W równaniu zapisujemy najpierw anion octanowy $\text{CH}_3\text{COO}^-$, potem jeden $\text{H}^+$.'
    state: { zwiazek: ch3cooh, rozpad: true }
  - title: Kwas węglowy
    text: 'Równanie zapisujemy tak samo jak dla kwasu siarkowego(VI), ale to kwas **słaby i nietrwały** – większość jego cząsteczek rozpada się na wodę i dwutlenek węgla.'
    state: { zwiazek: h2co3, rozpad: true }
parts:
  - id: wodor
    name: Kation wodoru
    text: 'Atom wodoru, który w wodzie odłączył się od cząsteczki kwasu jako jon $\text{H}^+$. Każdy kwas uwalnia takie kationy.'
  - id: reszta
    name: Anion reszty kwasowej
    text: 'To, co zostało z cząsteczki kwasu. Ma tyle ładunków ujemnych, ile kationów $\text{H}^+$ się odłączyło.'
  - id: metal
    name: Kation metalu
    text: 'Jon dodatni z wodorotlenku. Jego ładunek równa się wartościowości metalu.'
  - id: grupa-oh
    name: Anion wodorotlenkowy
    text: 'Jon $\text{OH}^-$. Każda zasada uwalnia takie aniony – to one odpowiadają za odczyn zasadowy.'
  - id: woda
    name: Woda
    text: 'Przyczyna dysocjacji. Dlatego jej wzór piszemy **nad strzałką** równania.'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Po lewej związek, po prawej jony. Policz: atomów jest tyle samo po obu stronach, a suma ładunków po prawej wynosi zero.'
  - id: osad
    name: Osad
    text: 'Wodorotlenek nierozpuszczalny w wodzie nie rozpada się na swobodne jony – równania dysocjacji dla niego nie piszemy.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Stężone kwasy i wodorotlenki metali 1. i 2. grupy są żrące: okulary ochronne i rękawice.'
```

Co łączy wszystkie kwasy po rozpuszczeniu w wodzie? Każdy z nich dysocjuje na **kationy wodoru $\text{H}^+$** oraz **aniony reszty kwasowej**! Ładunek anionu reszty kwasowej zawsze odpowiada jej wartościowości – tyle minusów, ile kationów $\text{H}^+$ się oderwało.

Nad strzałką w równaniu dysocjacji zawsze piszemy wzór wody ($\text{H}_2\text{O}$), ponieważ to ona jest przyczyną rozpadu na jony. W szkole podstawowej dysocjację wszystkich kwasów zapisujemy **jednoetapowo** (odrywamy od razu wszystkie zdolne do tego atomy wodoru):

**1. Kwas chlorowodorowy (solny)** *(kation wodoru i anion chlorkowy)*:

$$
\text{HCl} \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{Cl}^-
$$

**2. Kwas azotowy(V)** *(kation wodoru i anion azotanowy(V))*:

$$
\text{HNO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{NO}_3^-
$$

**3. Kwas siarkowy(VI)** *(dwa kationy wodoru i anion siarczanowy(VI))*:

$$
\text{H}_2\text{SO}_4 \xrightarrow{\text{H}_2\text{O}} 2\,\text{H}^+ + \text{SO}_4^{2-}
$$

**4. Kwas węglowy** *(kwas słaby i nietrwały – w wodzie dysocjuje tylko niewielka część jego cząsteczek, a większość łatwo rozpada się na $\text{H}_2\text{O}$ i $\text{CO}_2$; dwa kationy wodoru i anion węglanowy)*:

$$
\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} 2\,\text{H}^+ + \text{CO}_3^{2-}
$$

**5. Kwas fosforowy(V)** *(trzy kationy wodoru i anion fosforanowy(V))*:

$$
\text{H}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} 3\,\text{H}^+ + \text{PO}_4^{3-}
$$

**6. Kwas octowy (etanowy)** *(kwas słaby – w wodzie dysocjuje tylko niewielki ułamek cząsteczek; anion octanowy i jeden kation wodoru)*:

$$
\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{COO}^- + \text{H}^+
$$

```callout
kind: uwaga
title: 'Pamiętaj o kolejności i liczbie jonów w kwasie octowym!'
text: 'W kwasie octowym ($\text{CH}_3\text{COOH}$) odrywa się wyłącznie ten ostatni atom wodoru z grupy $-\text{COOH}$. Zwyczajowo w równaniu dysocjacji zapisujemy najpierw anion octanowy $\text{CH}_3\text{COO}^-$, a potem jeden kation $\text{H}^+$. Nigdy nie pisz „$4\,\text{H}^+$”!'
```

## Dysocjacja elektrolityczna zasad

Teraz zasady: wybierz wodorotlenek i wsyp go do wody.

```scene
model: chemia/dysocjacja
title: 'Dysocjacja zasad: kation metalu i aniony OH⁻'
caption: 'Model jednej porcji jonów. Wodorotlenek magnezu rozpuszcza się w wodzie tylko w śladowej ilości – scena pokazuje tę część, która przeszła do roztworu.'
height: 440
params: { jony: true, rownanie: true }
controls:
  - id: zwiazek
    label: Wodorotlenek
    type: choice
    options: [{ value: naoh, label: 'NaOH' }, { value: koh, label: 'KOH' }, { value: lioh, label: 'LiOH' }, { value: caoh2, label: 'Ca(OH)₂' }, { value: baoh2, label: 'Ba(OH)₂' }, { value: mgoh2, label: 'Mg(OH)₂' }, { value: cuoh2, label: 'Cu(OH)₂' }, { value: feoh3, label: 'Fe(OH)₃' }]
  - { id: rozpad, label: W wodzie, type: toggle, value: true }
steps:
  - title: Zasada sodowa
    text: 'Jeden kation $\text{Na}^+$ i jeden anion $\text{OH}^-$. Tak samo rozpadają się $\text{KOH}$ i $\text{LiOH}$ – zmienia się tylko kation metalu.'
    state: { zwiazek: naoh, rozpad: true }
  - title: Dwa aniony z jednego wzoru
    text: 'Wodorotlenek wapnia daje kation $\text{Ca}^{2+}$ i **dwa osobne** aniony $\text{OH}^-$. Dlatego w równaniu dwójka stoi z przodu: $2\,\text{OH}^-$.'
    state: { zwiazek: caoh2, rozpad: true }
  - title: Wodorotlenek baru
    text: 'Przewidź równanie, zanim wsypiesz go do wody. Potem włącz „W wodzie” i porównaj.'
    state: { zwiazek: baoh2, rozpad: false }
  - title: Wodorotlenek miedzi(II)
    text: 'Nie rozpuszcza się, więc nie rozpada się na swobodne jony. To nie zasada – **równania dysocjacji nie piszemy**.'
    state: { zwiazek: cuoh2, rozpad: true }
  - title: Wspólna cecha zasad
    text: 'Przełączaj wodorotlenki pod sceną. Kation za każdym razem jest inny, ale anion zawsze ten sam: $\text{OH}^-$.'
    state: { zwiazek: koh, rozpad: true }
parts:
  - id: wodor
    name: Kation wodoru
    text: 'Atom wodoru, który w wodzie odłączył się od cząsteczki kwasu jako jon $\text{H}^+$. Każdy kwas uwalnia takie kationy.'
  - id: reszta
    name: Anion reszty kwasowej
    text: 'To, co zostało z cząsteczki kwasu. Ma tyle ładunków ujemnych, ile kationów $\text{H}^+$ się odłączyło.'
  - id: metal
    name: Kation metalu
    text: 'Jon dodatni z wodorotlenku. Jego ładunek równa się wartościowości metalu.'
  - id: grupa-oh
    name: Anion wodorotlenkowy
    text: 'Jon $\text{OH}^-$. Każda zasada uwalnia takie aniony – to one odpowiadają za odczyn zasadowy.'
  - id: woda
    name: Woda
    text: 'Przyczyna dysocjacji. Dlatego jej wzór piszemy **nad strzałką** równania.'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Po lewej związek, po prawej jony. Policz: atomów jest tyle samo po obu stronach, a suma ładunków po prawej wynosi zero.'
  - id: osad
    name: Osad
    text: 'Wodorotlenek nierozpuszczalny w wodzie nie rozpada się na swobodne jony – równania dysocjacji dla niego nie piszemy.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Stężone kwasy i wodorotlenki metali 1. i 2. grupy są żrące: okulary ochronne i rękawice.'
```

A co łączy wszystkie **zasady**, czyli wodne roztwory wodorotlenków dobrze rozpuszczalnych w wodzie (przede wszystkim metali 1. grupy i większości metali 2. grupy)? Każdy taki wodorotlenek rozpada się w wodzie na **kation metalu** oraz **aniony wodorotlenkowe $\text{OH}^-$**!

**1. Zasada sodowa (wodorotlenek sodu):**

$$
\text{NaOH} \xrightarrow{\text{H}_2\text{O}} \text{Na}^+ + \text{OH}^-
$$

**2. Zasada potasowa (wodorotlenek potasu):**

$$
\text{KOH} \xrightarrow{\text{H}_2\text{O}} \text{K}^+ + \text{OH}^-
$$

**3. Zasada litowa (wodorotlenek litu):**

$$
\text{LiOH} \xrightarrow{\text{H}_2\text{O}} \text{Li}^+ + \text{OH}^-
$$

**4. Zasada wapniowa (wodorotlenek wapnia):**

$$
\text{Ca(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ca}^{2+} + 2\,\text{OH}^-
$$

**5. Zasada barowa (wodorotlenek baru):**

$$
\text{Ba(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ba}^{2+} + 2\,\text{OH}^-
$$

**6. Wodorotlenek magnezu** *(w wodzie rozpuszcza się w śladowej ilości, ale rozpuszczona część dysocjuje)*:

$$
\text{Mg(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Mg}^{2+} + 2\,\text{OH}^-
$$

A co z wodorotlenkiem miedzi(II) $\text{Cu(OH)}_2$ albo wodorotlenkiem żelaza(III) $\text{Fe(OH)}_3$? Ponieważ są **praktycznie nierozpuszczalne w wodzie**, nie tworzą zasad i **nie piszemy** dla nich równania dysocjacji elektrolitycznej w wodzie!

```callout
kind: wskazowka
title: 'Zwróć uwagę na dwójkę PRZED jonem $\text{OH}^-$!'
text: 'W równaniu $\text{Ca(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ca}^{2+} + 2\,\text{OH}^-$ dwójka stoi **z przodu** jako współczynnik (oznacza dwa oddzielne aniony wodorotlenkowe). Zapis „$(\text{OH})_2^-$” albo „$\text{OH}_2^-$” jest błędny, bo w wodzie obie grupy $\text{OH}^-$ odłączają się od siebie i pływają osobno!'
```

## Skąd bierze się odczyn roztworu?

Teraz potrafisz już odpowiedzieć na najważniejsze pytanie całej lekcji: **dlaczego roztwór kwasu ma odczyn kwasowy, a roztwór zasady – odczyn zasadowy?**

Zajrzyj przez „lupę” do trzech roztworów i policz jony.

```scene
model: chemia/skala-ph-i-zobojetnianie
title: 'Których jonów jest więcej?'
caption: 'W lupie widać tylko jony $\text{H}^+$ i $\text{OH}^-$ oraz kilka cząsteczek wody; pominięto aniony reszty kwasowej i kationy metalu. Liczby drobin są umowne – pokazują, których jonów jest więcej.'
height: 420
params: { widok: skala, skala: false, wskaznik: brak }
controls:
  - id: roztwor
    label: Roztwór
    type: choice
    options: [{ value: kwas, label: kwas }, { value: woda, label: woda }, { value: zasada, label: zasada }]
steps:
  - title: Czysta woda
    text: 'W wodzie destylowanej tylko śladowa część cząsteczek rozpada się na jony – zawsze na **tyle samo** $\text{H}^+$ co $\text{OH}^-$. Odczyn jest **obojętny**.'
    state: { roztwor: woda }
  - title: Roztwór kwasu
    text: 'Kwas dołożył do wody swoje kationy $\text{H}^+$. Jest ich teraz dużo więcej niż anionów $\text{OH}^-$ – odczyn **kwasowy**.'
    state: { roztwor: kwas }
    focus: jon-h
  - title: Roztwór zasady
    text: 'Zasada dołożyła aniony $\text{OH}^-$. To one mają teraz przewagę – odczyn **zasadowy**.'
    state: { roztwor: zasada }
    focus: jon-oh
  - title: Tylko dwa jony decydują
    text: 'Przełączaj roztwory i patrz na liczby pod lupą. O odczynie decyduje wyłącznie to, których jonów jest więcej: $\text{H}^+$ czy $\text{OH}^-$.'
    state: { roztwor: woda }
parts:
  - id: zlewka
    name: Zlewka z roztworem
    text: 'Wszystkie trzy roztwory są bezbarwne. Gołym okiem nie da się ich odróżnić – i nie wolno sprawdzać ich smakiem ani dotykiem.'
  - id: lupa
    name: Lupa
    text: 'Powiększenie, jakiego nie daje żaden mikroskop: widać pojedyncze drobiny w roztworze.'
  - id: jon-h
    name: Kation wodoru
    text: 'Jon $\text{H}^+$. Jego nadmiar oznacza odczyn kwasowy.'
  - id: jon-oh
    name: Anion wodorotlenkowy
    text: 'Jon $\text{OH}^-$. Jego nadmiar oznacza odczyn zasadowy.'
  - id: woda
    name: Cząsteczki wody
    text: 'Stanowią ogromną większość drobin w każdym roztworze wodnym. W lupie narysowano ich tylko kilka.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Roztwory kwasu solnego i zasady sodowej są żrące – pracuje się z nimi w okularach ochronnych i rękawicach.'
```

W samej czystej wodzie śladowa liczba cząsteczek rozpada się samorzutnie na równą liczbę kationów $\text{H}^+$ i anionów $\text{OH}^-$ – panuje idealna równowaga, czyli **odczyn obojętny**. Kiedy jednak dodamy kwas albo zasadę, ta równowaga zostaje zaburzona:

| Rodzaj odczynu | Których jonów jest więcej w roztworze? | Przykład roztworu |
|---|---|---|
| **odczyn kwasowy** | nadmiar **kationów wodoru** $\text{H}^+$ (więcej $\text{H}^+$ niż $\text{OH}^-$) | $\text{HCl(aq)}$, $\text{H}_2\text{SO}_4\text{(aq)}$, ocet, sok z cytryny |
| **odczyn obojętny** | równowaga (tyle samo $\text{H}^+$ co $\text{OH}^-$) | czysta woda destylowana |
| **odczyn zasadowy** | nadmiar **anionów wodorotlenkowych** $\text{OH}^-$ (więcej $\text{OH}^-$ niż $\text{H}^+$) | $\text{NaOH(aq)}$, $\text{KOH(aq)}$, $\text{Ca(OH)}_2\text{(aq)}$ |

```callout
kind: zapamietaj
title: Winowajcy odczynu – tylko dwa jony!
text: 'Za **odczyn kwasowy** roztworu wodnego odpowiada nadmiar **kationów wodoru $\text{H}^+$**. Za **odczyn zasadowy** odpowiada nadmiar **anionów wodorotlenkowych $\text{OH}^-$**. Wszystkie kwasy są do siebie podobne właśnie dlatego, że uwalniają $\text{H}^+$, a wszystkie zasady – dlatego, że uwalniają $\text{OH}^-$.'
```

## Jak sprawdzić każde równanie dysocjacji?

Zanim postawisz kropkę po napisaniu równania dysocjacji, wykonaj szybki test kontrolny – zajmuje pięć sekund i chroni przed każdym błędem:

```steps
title: Trzystopniowa kontrola równania dysocjacji
steps:
  - icon: 💧
    title: Sprawdź strzałkę
    text: 'Czy nad strzałką widnieje wzór wody ($\text{H}_2\text{O}$)? Bez wody nie zachodzi dysocjacja w roztworze wodnym.'
  - icon: 🔢
    title: Policz atomy po obu stronach
    text: 'W równaniu $\text{H}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} 3\,\text{H}^+ + \text{PO}_4^{3-}$ po lewej stronie są $3$ atomy $\text{H}$, $1$ atom $\text{P}$ i $4$ atomy $\text{O}$ – po prawej dokładnie tyle samo.'
  - icon: ⚖️
    title: Sprawdź bilans ładunków!
    text: 'Po lewej stronie wzór substancji ma ładunek $0$. Po prawej suma ładunków dodatnich i ujemnych też **musi dać zero**: dla $\text{H}_3\text{PO}_4$ mamy $3 \cdot (+1) = +3$ oraz $1 \cdot (-3) = -3$, a razem $+3 - 3 = 0$. Zgadza się!'
done: Równanie zaliczone bez błędu!
```

## Poćwicz równania dysocjacji

```match
title: Połącz substancję z produktami jej dysocjacji w wodzie
pairs:
  - { left: '$\text{HNO}_3$', right: '$\text{H}^+ + \text{NO}_3^-$' }
  - { left: '$\text{H}_2\text{SO}_4$', right: '$2\,\text{H}^+ + \text{SO}_4^{2-}$' }
  - { left: '$\text{H}_3\text{PO}_4$', right: '$3\,\text{H}^+ + \text{PO}_4^{3-}$' }
  - { left: '$\text{CH}_3\text{COOH}$', right: '$\text{CH}_3\text{COO}^- + \text{H}^+$' }
  - { left: '$\text{KOH}$', right: '$\text{K}^+ + \text{OH}^-$' }
  - { left: '$\text{Ca(OH)}_2$', right: '$\text{Ca}^{2+} + 2\,\text{OH}^-$' }
```

```reveal
title: 'Zadanie: Znajdź i popraw cztery błędy w notatce z lekcji'
prompt: |
  W zeszycie zapisano cztery niepoprawne równania dysocjacji elektrolitycznej. W każdym wskaż błąd i zapisz poprawną wersję:
  - a) $\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}_2^+ + \text{CO}_3^-$
  - b) $\text{Ba(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ba}^{2+} + \text{OH}_2^-$
  - c) $\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} 4\,\text{H}^+ + \text{C}_2\text{O}_2^{4-}$
  - d) $\text{Cu(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Cu}^{2+} + 2\,\text{OH}^-$
hint: 'Sprawdź osobno: czy dwa jony $\text{H}^+$ pływają osobno czy razem, jak zapisuje się dwa aniony $\text{OH}^-$, ile wodorów odrywa się z kwasu octowego oraz czy $\text{Cu(OH)}_2$ rozpuszcza się w wodzie.'
idea: 'Przy dysocjacji obojętna drobina rozpada się w wodzie na jony. Atomy zostają te same, a ładunki dodatnie i ujemne powstają razem – więc po prawej stronie suma ładunków musi wynosić $0$. Każdy jon pływa osobno, dlatego liczbę jonów zapisujemy współczynnikiem **przed** jonem.'
parts:
  - label: 'a) kwas węglowy'
    task: '\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}_2^+ + \text{CO}_3^-'
    idea: 'Każdy atom wodoru odrywa się od kwasu **osobno** jako $\text{H}^+$ – dwa kationy to $2\,\text{H}^+$, nie $\text{H}_2^+$. Reszta kwasowa zabiera tyle ładunków ujemnych, ile wodorów oddał kwas: $\text{CO}_3^{2-}$.'
    steps:
      - eq: '2 \cdot (+1) + (-2) = 0'
        op: 'Zapisujemy poprawne równanie'
        why: 'Dwa plusy dwóch kationów $\text{H}^+$ i dwa minusy reszty $\text{CO}_3^{2-}$ dają razem zero – tak jak cząsteczka kwasu przed rozpadem.'
    final: '\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} 2\,\text{H}^+ + \text{CO}_3^{2-}'
  - label: 'b) zasada barowa'
    task: '\text{Ba(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ba}^{2+} + \text{OH}_2^-'
    idea: 'Wodorotlenek oddaje dwa osobne aniony $\text{OH}^-$, więc dwójka stoi **przed** jonem jako współczynnik. Indeks w „$\text{OH}_2^-$” zmieniałby budowę jonu – oznaczałby jeden jon z dwoma atomami wodoru.'
    steps:
      - eq: '(+2) + 2 \cdot (-1) = 0'
        op: 'Zapisujemy poprawne równanie'
        why: 'Kation baru ma ładunek $2+$, więc do równowagi potrzeba dwóch anionów o ładunku $1-$.'
    final: '\text{Ba(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ba}^{2+} + 2\,\text{OH}^-'
  - label: 'c) kwas octowy'
    task: '\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} 4\,\text{H}^+ + \text{C}_2\text{O}_2^{4-}'
    idea: 'Kwas octowy ma cztery atomy wodoru, ale w wodzie odrywa się tylko **jeden** – ten z grupy $-\text{COOH}$. Trzy wodory grupy $\text{CH}_3$ zostają w anionie octanowym.'
    steps:
      - eq: '-1 + (+1) = 0'
        op: 'Zapisujemy poprawne równanie'
        why: 'Z obojętnej cząsteczki odchodzi jeden $\text{H}^+$, więc reszta zostaje z jednym ładunkiem ujemnym: $\text{CH}_3\text{COO}^-$.'
    final: '\text{CH}_3\text{COOH} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{COO}^- + \text{H}^+'
  - label: 'd) wodorotlenek miedzi(II)'
    task: '\text{Cu(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Cu}^{2+} + 2\,\text{OH}^-'
    idea: 'Atomy i ładunki się tu zgadzają – błąd jest chemiczny. Na jony rozpada się tylko substancja, która rozpuściła się w wodzie. Wodorotlenek miedzi(II) jest praktycznie **nierozpuszczalny**: zostaje osadem, jego jony nie przechodzą do roztworu, więc nie tworzy zasady.'
    final: '\text{Cu(OH)}_2\text{: nie zapisujemy równania dysocjacji}'
result: 'Pamiętaj o trzech zasadach: współczynnik stoi przed jonem (nigdy jako indeks), z kwasu octowego odrywa się tylko jeden jon $\text{H}^+$, a dla wodorotlenków nierozpuszczalnych nie zapisujemy dysocjacji.'
```

## Sprawdź się

```quiz
title: Sprawdź swoją wiedzę o dysocjacji elektrolitycznej
questions:
  - question: 'Dlaczego wodny roztwór wodorotlenku sodu przewodzi prąd elektryczny, podczas gdy suchy, stały $\text{NaOH}$ go nie przewodzi?'
    options:
      - text: 'Woda rozdziela kryształ $\text{NaOH}$ na swobodnie poruszające się jony $\text{Na}^+$ i $\text{OH}^-$.'
        correct: true
      - text: 'Woda zamienia atomy sodu w elektrony swobodne.'
        feedback: 'W roztworach wodnych prąd przenoszą swobodne jony (kationy i aniony), a nie elektrony swobodne jak w metalach.'
      - text: 'Sama czysta woda jest świetnym przewodnikiem prądu.'
        feedback: 'Czysta woda destylowana prawie nie przewodzi prądu, ponieważ zawiera znikomą liczbę jonów.'
  - question: 'Które jony odpowiadają za odczyn kwasowy, a które za odczyn zasadowy roztworu wodnego?'
    options:
      - text: 'Za odczyn kwasowy – nadmiar kationów $\text{H}^+$; za odczyn zasadowy – nadmiar anionów $\text{OH}^-$.'
        correct: true
      - text: 'Za odczyn kwasowy – aniony reszt kwasowych; za odczyn zasadowy – kationy metali.'
        feedback: 'Aniony reszt kwasowych są różne w każdym kwasie, podobnie jak kationy metali w zasadach. Wspólnym jonem wszystkich kwasów jest $\text{H}^+$, a wszystkich zasad – $\text{OH}^-$.'
      - text: 'Za odczyn kwasowy – nadmiar $\text{OH}^-$; za odczyn zasadowy – nadmiar $\text{H}^+$.'
        feedback: 'Jest dokładnie odwrotnie: kwas uwalnia kationy wodoru $\text{H}^+$, a zasada aniony wodorotlenkowe $\text{OH}^-$.'
  - question: 'Które równanie poprawnie przedstawia jednoetapową dysocjację elektrolityczną kwasu fosforowego(V)?'
    options:
      - text: '$\text{H}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} 3\,\text{H}^+ + \text{PO}_4^{3-}$'
        correct: true
      - text: '$\text{H}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} \text{H}_3^+ + \text{PO}_4^-$'
        feedback: 'Odrywają się trzy oddzielne kationy $\text{H}^+$, a reszta fosforanowa zyskuje ładunek $3-$.'
      - text: '$\text{H}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} 3\,\text{H}^+ + \text{P}^{5+} + 4\,\text{O}^{2-}$'
        feedback: 'Podczas dysocjacji reszta kwasowa $\text{PO}_4^{3-}$ pozostaje w całości – nie rozpada się na osobne atomy fosforu i tlenu.'
  - question: 'Które równanie poprawnie przedstawia dysocjację zasady wapniowej?'
    options:
      - text: '$\text{Ca(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ca}^{2+} + 2\,\text{OH}^-$'
        correct: true
      - text: '$\text{Ca(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ca}^+ + 2\,\text{OH}^-$'
        feedback: 'Sprawdź bilans ładunków! Wapń leży w 2. grupie i tworzy kation $\text{Ca}^{2+}$, więc $+2 + 2 \cdot (-1) = 0$.'
      - text: '$\text{Ca(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ca}^{2+} + (\text{OH})_2^{2-}$'
        feedback: 'W wodzie dwa aniony wodorotlenkowe nie są ze sobą sklejone – pływają osobno jako $2\,\text{OH}^-$.'
  - question: 'Co jest prawdą o dysocjacji kwasu węglowego ($\text{H}_2\text{CO}_3$) i kwasu octowego ($\text{CH}_3\text{COOH}$)?'
    options:
      - text: 'Oba są kwasami słabymi (dysocjuje tylko część ich cząsteczek), a kwas węglowy dodatkowo łatwo rozpada się na wodę i $\text{CO}_2$.'
        correct: true
      - text: 'Oba nie ulegają w ogóle dysocjacji w wodzie.'
        feedback: 'Oba ulegają dysocjacji (dlatego ocet i woda gazowana mają wyraźnie kwasowy odczyn), lecz robi to tylko część ich cząsteczek.'
      - text: 'Kwas octowy uwalnia cztery kationy $\text{H}^+$ z jednej cząsteczki.'
        feedback: 'Z jednej cząsteczki $\text{CH}_3\text{COOH}$ odrywa się tylko jeden kation $\text{H}^+$.'
```

## Podsumowanie

- **Dysocjacja elektrolityczna** to rozpad kwasu lub zasady pod wpływem wody na swobodnie poruszające się jony (kationy i aniony). Dzięki tym jonom wodny roztwór przewodzi prąd elektryczny.
- Wszystkie **kwasy** w wodzie dysocjują na **kationy wodoru $\text{H}^+$** oraz **aniony reszty kwasowej** (np. $\text{Cl}^-$, $\text{NO}_3^-$, $\text{SO}_4^{2-}$, $\text{CO}_3^{2-}$, $\text{PO}_4^{3-}$, $\text{CH}_3\text{COO}^-$).
- **Wodorotlenki rozpuszczalne w wodzie** (głównie metali 1. i 2. grupy) dysocjują w wodzie na **kationy metalu** i **aniony wodorotlenkowe $\text{OH}^-$** – ich roztwory to **zasady**.
- Za **odczyn kwasowy** odpowiada nadmiar kationów $\text{H}^+$, za **odczyn zasadowy** nadmiar anionów $\text{OH}^-$, a za **odczyn obojętny** – ich równowaga.
- W każdym poprawnym równaniu dysocjacji nad strzałką stoi $\text{H}_2\text{O}$, liczba atomów po obu stronach jest równa, a suma ładunków po prawej stronie wynosi zero.
