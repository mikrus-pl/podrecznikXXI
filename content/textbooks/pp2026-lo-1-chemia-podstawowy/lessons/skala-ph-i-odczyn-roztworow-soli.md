---
title: "Skala pH oraz przyczyny odczynu roztworów kwasów, zasad, amoniaku i soli"
requirements: ["VI.3", "VI.4"]
minutes: 45
status: recenzja
goals:
  - 'zinterpretujesz wartości skali pH jakościowo oraz ilościowo jako związek ze stężeniem jonów wodorowych [H⁺],'
  - 'przeliczysz proste potęgowe wartości [H⁺] na pH oraz pH na [H⁺],'
  - 'uzasadnisz równaniami reakcji kwasowy odczyn roztworów kwasów oraz zasadowy odczyn zasad i wodnego roztworu amoniaku,'
  - 'wyjaśnisz przyczyny kwasowego, zasadowego lub obojętnego odczynu wodnych roztworów wybranych soli i zapiszesz równania ich reakcji z wodą.'
keywords: [skala pH, stężenie jonów wodorowych, odczyn roztworu, zasada, woda amoniakalna, hydroliza soli]
---

## Dlaczego soda piorąca zmiękcza wodę i ma odczyn zasadowy?

W domu i ogrodzie spotykasz wiele substancji zmieniających odczyn wody: sok z cytryny, szampony o zrównoważonym odczynie dla skóry, wodę w akwarium oraz sodę piorącą w proszkach do prania. Jeszcze bardziej zaskakujące są roztwory trzech białych soli – soli kuchennej, sody piorącej i chlorku amonu stosowanego w nawozach. Żadna z nich nie wygląda na kwas ani zasadę, a jednak w wodzie dają trzy zupełnie różne odczyny.

Zrozumienie skali pH oraz tego, jak jony soli reagują z wodą, wyjaśnia działanie środków czystości, utrzymanie stałego pH ludzkiej krwi oraz zakwaszanie gleby przez niektóre nawozy. Ta wiedza przyda Ci się w kolejnych tematach przy klasyfikacji wodorków, badaniu kwasowości gleby oraz w praktyce laboratoryjnej i codziennym bezpieczeństwie chemicznym.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja rozwija skalę pH o ujęcie ilościowe i wyjaśnia reakcje jonów z wodą. Otwórz kartę, jeśli chcesz odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Wskaźniki kwasowo-zasadowe i skala pH'
    text: 'W temperaturze $25^\circ\text{C}$ roztwór o $\text{pH} < 7$ ma odczyn kwasowy, o $\text{pH} = 7$ obojętny, a o $\text{pH} > 7$ zasadowy. Barwę zmieniają wskaźniki, takie jak papierek uniwersalny, oranż metylowy czy fenoloftaleina.'
    link: /lekcja/pp2026-sp-8-chemia/laboratorium-skala-ph-i-wskazniki
    linkLabel: 'Wróć do lekcji o wskaźnikach pH'
  - label: 'Dysocjacja związków jonowych w wodzie'
    text: 'Rozpuszczalne sole rozpadają się pod wpływem dipoli wody na swobodne kationy metalu (lub $\text{NH}_4^+$) oraz aniony reszty kwasowej.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-jonowe-i-dysocjacja-dipolowa
    linkLabel: 'Wróć do lekcji o dysocjacji soli'
  - label: 'Stopień dysocjacji i moc elektrolitów'
    text: 'Elektrolity mocne rozpadają się w wodzie całkowicie na jony, a słabe elektrolity dysocjują tylko częściowo.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/mieszaniny-emulsje-i-stopien-dysocjacji
    linkLabel: 'Wróć do lekcji o stopniu dysocjacji'
```

## Skala pH w ujęciu jakościowym i ilościowym

W czystej wodzie w temperaturze $25^\circ\text{C}$ znikoma część cząsteczek ulega autodysocjacji ($\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-$). Stężenie jonów wodorowych oraz jonów wodorotlenkowych jest wtedy jednakowe i wynosi dokładnie $10^{-7}\ \text{mol/dm}^3$.

Zapisywanie bardzo małych potęg dziesiątki ($10^{-1}, 10^{-4}, 10^{-12}\ \text{mol/dm}^3$) na etykietach i wynikach badań byłoby niewygodne. Dlatego duński chemik Søren Sørensen wprowadził **skalę pH**, w której zamiast pełnej potęgi podajemy jedynie jej wykładnik ze zmienionym znakiem.

```callout
kind: definicja
title: 'Ilościowa definicja pH'
text: '**pH** to ujemny logarytm dziesiętny ze stężenia molowego jonów wodorowych $[\text{H}^+]$ wyrażonego w $\text{mol/dm}^3$: $\text{pH} = -\log[\text{H}^+]$. Oznacza to prostą zależność: jeśli $[\text{H}^+] = 10^{-a}\ \text{mol/dm}^3$, to $\text{pH} = a$.'
```

Skala pH **nie jest** jednak skalą liniową, lecz **logarytmiczną**, a niższa wartość oznacza większą (nie mniejszą) kwasowość. Każda zmiana pH o **1 jednostkę** odpowiada **dziesięciokrotnej** zmianie stężenia jonów $\text{H}^+$.

- Roztwór o $\text{pH} = 2$ ($[\text{H}^+] = 10^{-2}\ \text{mol/dm}^3$) ma **$10$ razy większe** stężenie jonów $\text{H}^+$ niż roztwór o $\text{pH} = 3$ ($[\text{H}^+] = 10^{-3}\ \text{mol/dm}^3$).
- Roztwór o $\text{pH} = 1$ ($[\text{H}^+] = 10^{-1}\ \text{mol/dm}^3$) ma aż **$1000$ razy większe** stężenie jonów $\text{H}^+$ niż roztwór o $\text{pH} = 4$ ($[\text{H}^+] = 10^{-4}\ \text{mol/dm}^3$).

Związek między odczynem, pH oraz stężeniem jonów w temperaturze $25^\circ\text{C}$ porządkuje poniższa tabela.

| Odczyn roztworu | Zakres pH | Stężenie $[\text{H}^+]$ ($\text{mol/dm}^3$) | Relacja między jonami |
| :--- | :---: | :---: | :---: |
| **Kwasowy** | $\text{pH} < 7$ | $[\text{H}^+] > 10^{-7}$ | $[\text{H}^+] > [\text{OH}^-]$ |
| **Obojętny** | $\text{pH} = 7$ | $[\text{H}^+] = 10^{-7}$ | $[\text{H}^+] = [\text{OH}^-]$ |
| **Zasadowy** | $\text{pH} > 7$ | $[\text{H}^+] < 10^{-7}$ | $[\text{H}^+] < [\text{OH}^-]$ |

```scene
model: chemia/skala-ph-i-zobojetnianie
title: 'Skala pH, barwy wskaźników i proporcje jonów H⁺ oraz OH⁻'
caption: 'Przesuwaj suwak pH oraz zmieniaj wskaźniki. Obserwuj, jak w lupie zmienia się przewaga jonów H⁺ nad jonami OH⁻.'
height: 500
start: steps
params: { widok: skala, ph: 7, wskaznik: papierek, skala: true }
controls:
  - id: ph
    label: 'Wartość pH'
    type: slider
    min: 0
    max: 14
    step: 0.5
    value: 7
  - id: wskaznik
    label: Wskaźnik
    type: choice
    options:
      - { value: papierek, label: 'Papierek uniwersalny' }
      - { value: oranz, label: 'Oranż metylowy' }
      - { value: fenoloftaleina, label: 'Fenoloftaleina' }
      - { value: kapusta, label: 'Wywar z czerwonej kapusty' }
steps:
  - title: 'Roztwór obojętny (pH = 7)'
    text: 'W czystej wodzie liczba jonów $\text{H}^+$ jest równa liczbie jonów $\text{OH}^-$ ($10^{-7}\ \text{mol/dm}^3$). Papierek uniwersalny pozostaje zielonkawy.'
    focus: lupa
    state: { widok: skala, ph: 7, wskaznik: papierek, skala: true }
  - title: 'Roztwór silnie kwasowy (pH = 2)'
    text: 'Przy $\text{pH} = 2$ stężenie jonów $\text{H}^+$ wynosi $10^{-2}\ \text{mol/dm}^3$ – to $100\,000$ razy więcej niż w czystej wodzie. Oranż metylowy barwi się na czerwono.'
    focus: jon-h
    state: { widok: skala, ph: 2, wskaznik: oranz, skala: true }
  - title: 'Roztwór zasadowy (pH = 12)'
    text: 'Przy $\text{pH} = 12$ w roztworze zdecydowanie przeważają jony $\text{OH}^-$ ($[\text{H}^+] = 10^{-12}\ \text{mol/dm}^3$). Fenoloftaleina przyjmuje intensywną barwę malinową.'
    focus: wskaznik
    state: { widok: skala, ph: 12, wskaznik: fenoloftaleina, skala: true }
parts:
  - id: zlewka
    name: 'Zlewka z roztworem i wskaźnikiem'
    text: 'Barwa roztworu zależy od wybranego wskaźnika oraz od bieżącej wartości pH.'
  - id: lupa
    name: 'Powiększenie jonowe'
    text: 'Symbolicznie pokazuje, które jony ($\text{H}^+$ czy $\text{OH}^-$) dominują w roztworze.'
  - id: jon-h
    name: 'Kationy wodorowe H⁺'
    text: 'Ich przewaga nad jonami $\text{OH}^-$ odpowiada za odczyn kwasowy ($\text{pH} < 7$).'
  - id: jon-oh
    name: 'Aniony wodorotlenkowe OH⁻'
    text: 'Ich przewaga nad jonami $\text{H}^+$ odpowiada za odczyn zasadowy ($\text{pH} > 7$).'
  - id: wskaznik
    name: 'Wskaźnik kwasowo-zasadowy'
    text: 'Substancja zmieniająca barwę w określonym przedziale skali pH.'
  - id: skala
    name: 'Skala pH (0–14)'
    text: 'Każdy krok o jedną jednostkę w lewo oznacza dziesięciokrotny wzrost stężenia $[\text{H}^+]$.'
```

```derivation
title: 'Przykład 1: Wyznaczanie pH z podanego stężenia mocnego kwasu'
intro: 'Dane: wodny roztwór mocnego kwasu solnego ($\text{HCl}$) o stężeniu $C = 0{,}001\ \text{mol/dm}^3$. Szukane: wartość $\text{pH}$ tego roztworu oraz wpływ dziesięciokrotnego rozcieńczenia.'
idea: 'Mocny kwas dysocjuje całkowicie, więc stężenie jonów $\text{H}^+$ jest równe stężeniu kwasu. Zapisujemy to stężenie w postaci potęgi liczby $10$.'
steps:
  - eq: '\text{HCl} \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{Cl}^-'
    op: 'Zapisujemy równanie całkowitej dysocjacji $\text{HCl}$'
    why: 'Z każdego mola $\text{HCl}$ powstaje dokładnie jeden mol jonów $\text{H}^+$.'
  - eq: '[\text{H}^+] = 0{,}001\ \text{mol/dm}^3 = 10^{-3}\ \text{mol/dm}^3'
    op: 'Zapisujemy stężenie jonów wodorowych jako potęgę dziesiątki'
    why: 'Wykładnik przy liczbie $10$ od razu podaje wartość pH po zmianie znaku.'
  - eq: '\text{pH} = -\log(10^{-3}) = 3'
    op: 'Obliczamy wartość pH'
    why: 'Logarytm dziesiętny z $10^{-3}$ wynosi $-3$, a ze znakiem minus daje $3$.'
  - eq: '[\text{H}^+]_{\text{po rozcieńczeniu}} = 10^{-4}\ \text{mol/dm}^3 \implies \text{pH} = 4'
    op: 'Sprawdzamy efekt dziesięciokrotnego rozcieńczenia'
    why: 'Dziesięciokrotny spadek stężenia jonów $\text{H}^+$ zawsze podnosi pH kwasu dokładnie o jedną jednostkę.'
final: '\text{pH} = 3 \quad (\text{po 10-krotnym rozcieńczeniu: pH} = 4)'
result: 'Roztwór ma **$\text{pH} = 3$** (odczyn kwasowy), a po dziesięciokrotnym rozcieńczeniu jego pH wzrasta do **$4$**.'
```

```scene
model: chemia/ph-dziesieciokrotnie
title: Czy różnica dwóch jednostek pH to dwa razy więcej jonów?
experiment: Wróć od pH 3 do 5. Ile razy musisz podzielić liczbę kropek przez dziesięć?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: pH roztworu
    min: 3
    max: 5
    step: 1
    value: 5
steps:
  - title: Mała próbka
    text: Przyjmijmy, że jedna kropka oznacza pewną porcję jonów H₃O⁺ w stałej objętości rozcieńczonego roztworu.
    state:
      wartosc: 5
  - title: O jeden mniej
    text: Gdy pH maleje o jeden, stężenie jonów H₃O⁺ rośnie dziesięciokrotnie. Teraz zapełnia się cały rząd.
    state:
      wartosc: 4
  - title: Kolejna dziesiątka
    text: Jeszcze jeden krok mnoży wynik przez dziesięć. Dziesięć rzędów po dziesięć daje sto.
    state:
      wartosc: 3
```

## Skąd bierze się odczyn kwasów, zasad i amoniaku?

Przyczynę odczynu każdego roztworu wodnego zawsze sprowadzamy do tego, **które jony ($\text{H}^+$ czy $\text{OH}^-$) powstają w nadmiarze** w wyniku reakcji lub dysocjacji:

1. **Roztwory kwasów mają odczyn kwasowy ($\text{pH} < 7$)**, ponieważ w wyniku dysocjacji kwasu wzrasta stężenie kationów wodorowych $\text{H}^+$ (w wodzie tworzących jony oksoniowe $\text{H}_3\text{O}^+$):
   $$
   \text{HNO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{NO}_3^-
   $$
2. **Roztwory rozpuszczalnych wodorotlenków (zasad) mają odczyn zasadowy ($\text{pH} > 7$)**, ponieważ podczas dysocjacji uwalniają do roztworu nadmiar anionów wodorotlenkowych $\text{OH}^-$:
   $$
   \text{KOH} \xrightarrow{\text{H}_2\text{O}} \text{K}^+ + \text{OH}^-
   $$
3. **Wodny roztwór amoniaku ($\text{NH}_3$) ma odczyn zasadowy ($\text{pH} > 7$)**, mimo że cząsteczka $\text{NH}_3$ nie zawiera grupy $\text{OH}$. Amoniak wiąże proton $\text{H}^+$ od cząsteczki wody, uwalniając jony $\text{OH}^-$:
   $$
   \text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-
   $$

## Dlaczego roztwory niektórych soli nie są obojętne?

Kiedy sól rozpuszcza się w wodzie, ulega najpierw dysocjacji na kationy i aniony. Następnie sprawdzamy, czy powstałe jony pochodzą od **mocnych**, czy od **słabych** kwasów i zasad.

**Hydroliza soli** to odwracalna reakcja jonów soli pochodzących od słabego kwasu lub słabej zasady z cząsteczkami wody, w wyniku której pojawia się nadmiar jonów $\text{OH}^-$ albo $\text{H}_3\text{O}^+$ ($\text{H}^+$). Hydroliza **nie jest** zwykłym rozpuszczaniem ani samą dysocjacją kryształu na jony. Jony mocnych kwasów ($\text{Cl}^-, \text{NO}_3^-, \text{SO}_4^{2-}$) i mocnych zasad ($\text{Na}^+, \text{K}^+, \text{Ca}^{2+}$) dysocjują całkowicie, lecz **nie ulegają hydrolizie**, dlatego roztwór soli kuchennej ($\text{NaCl}$) pozostaje obojętny.

```steps
title: 'Trzy przypadki odczynu wodnych roztworów soli'
steps:
  - icon: '🟢'
    title: '1. Sól mocnego kwasu i mocnej zasady → odczyn obojętny (pH = 7)'
    text: 'Przykład: $\text{NaCl}$, $\text{KNO}_3$. Ani kation $\text{Na}^+$, ani anion $\text{Cl}^-$ nie reagują z cząsteczkami wody. Stężenia jonów $\text{H}^+$ i $\text{OH}^-$ pozostają równe.'
  - icon: '🔵'
    title: '2. Sól słabego kwasu i mocnej zasady → odczyn zasadowy (pH > 7)'
    text: 'Przykład: $\text{CH}_3\text{COONa}$, $\text{Na}_2\text{CO}_3$. Anion słabego kwasu odbiera proton $\text{H}^+$ cząsteczce wody i uwalnia jony $\text{OH}^-$: $\text{CO}_3^{2-} + \text{H}_2\text{O} \rightleftharpoons \text{HCO}_3^- + \text{OH}^-$.'
  - icon: '🔴'
    title: '3. Sól mocnego kwasu i słabej zasady → odczyn kwasowy (pH < 7)'
    text: 'Przykład: $\text{NH}_4\text{Cl}$, $\text{FeCl}_3$. Kation słabej zasady przekazuje proton wodzie, tworząc jony oksoniowe: $\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+$.'
done: 'Potrafię przewidzieć odczyn roztworu soli i zapisać równanie'
```

```scene
model: chemia/bronsted-hydroliza-soli
title: 'Reakcja amoniaku i jonów soli z wodą (przeniesienie protonu)'
caption: 'Wybierz substancję z listy i kliknij przycisk, aby zobaczyć przeniesienie protonu H⁺, równanie reakcji oraz wynikowe pH roztworu.'
height: 500
start: steps
params: { uklad: nh3, gotowe: false, ph: true }
controls:
  - id: uklad
    label: 'Badany roztwór'
    type: choice
    options:
      - { value: nh3, label: 'Amoniak w wodzie (NH₃)' }
      - { value: nacl, label: 'Chlorek sodu (NaCl)' }
      - { value: ch3coona, label: 'Octan sodu (CH₃COONa)' }
      - { value: na2co3, label: 'Węglan sodu (Na₂CO₃)' }
      - { value: nh4cl, label: 'Chlorek amonu (NH₄Cl)' }
steps:
  - title: 'Zasadowy odczyn wody amoniakalnej'
    text: 'Cząsteczka $\text{NH}_3$ przejmuje proton $\text{H}^+$ od wody. Powstają jony $\text{NH}_4^+$ i $\text{OH}^-$, co podnosi pH powyżej $11$.'
    focus: rownanie
    state: { uklad: nh3, gotowe: true, ph: true }
  - title: 'Brak hydrolizy w roztworze NaCl'
    text: 'Jony $\text{Na}^+$ i $\text{Cl}^-$ nie wymieniają protonów z wodą. Odczyn pozostaje idealnie obojętny ($\text{pH} = 7{,}0$).'
    focus: widz
    state: { uklad: nacl, gotowe: true, ph: true }
  - title: 'Węglan sodu – hydroliza anionowa'
    text: 'Anion $\text{CO}_3^{2-}$ pochodzi od słabego kwasu węglowego. Odbiera proton wodzie i uwalnia jony $\text{OH}^-$, nadając roztworowi silnie zasadowy odczyn.'
    focus: skala
    state: { uklad: na2co3, gotowe: true, ph: true }
  - title: 'Chlorek amonu – hydroliza kationowa'
    text: 'Kation $\text{NH}_4^+$ oddaje proton cząsteczce wody. Powstają jony $\text{H}_3\text{O}^+$ i cząsteczki $\text{NH}_3$, dlatego roztwór ma odczyn kwasowy ($\text{pH} \approx 5{,}1$).'
    focus: rownanie
    state: { uklad: nh4cl, gotowe: true, ph: true }
parts:
  - id: donor
    name: 'Drobina oddająca proton H⁺'
    text: 'W zależności od układu proton oddaje cząsteczka wody albo kation soli (np. $\text{NH}_4^+$).'
  - id: akceptor
    name: 'Drobina przyjmująca proton H⁺'
    text: 'Proton przyjmuje cząsteczka $\text{NH}_3$, anion słabego kwasu (np. $\text{CO}_3^{2-}$) albo cząsteczka wody.'
  - id: proton
    name: 'Przeniesienie protonu H⁺'
    text: 'Przekazanie jonu $\text{H}^+$ decyduje o tym, czy w roztworze powstanie nadmiar $\text{OH}^-$, czy $\text{H}_3\text{O}^+$.'
  - id: widz
    name: 'Jony obojętne (niehydrolizujące)'
    text: 'Jony mocnych kwasów i mocnych zasad (np. $\text{Na}^+$, $\text{Cl}^-$) nie biorą udziału w reakcji z wodą.'
  - id: rownanie
    name: 'Równanie jonowe reakcji z wodą'
    text: 'Pokazuje bezpośrednią przyczynę kwasowego lub zasadowego odczynu roztworu.'
  - id: skala
    name: 'Wynikowe pH roztworu'
    text: 'Położenie na skali pH dla roztworu o stężeniu $0{,}10\ \text{mol/dm}^3$.'
```

```reveal
title: 'Zadanie do przećwiczenia: Uzasadnij odczyn roztworu octanu sodu'
prompt: 'Przewidź odczyn wodnego roztworu octanu sodu ($\text{CH}_3\text{COONa}$) oraz uzasadnij odpowiedź odpowiednim równaniem dysocjacji i reakcji jonowej z wodą.'
hint: 'Ustal, od jakiej zasady pochodzi kation $\text{Na}^+$ i od jakiego kwasu pochodzi anion $\text{CH}_3\text{COO}^-$. Z wodą reaguje wyłącznie jon pochodzący od słabego elektrolitu.'
answer: |
  1. **Dysocjacja soli:**
     $$
     \text{CH}_3\text{COONa} \xrightarrow{\text{H}_2\text{O}} \text{Na}^+ + \text{CH}_3\text{COO}^-
     $$
  2. **Analiza jonów:** Kation $\text{Na}^+$ pochodzi od mocnej zasady ($\text{NaOH}$), więc nie reaguje z wodą. Anion $\text{CH}_3\text{COO}^-$ pochodzi od słabego kwasu octowego ($\text{CH}_3\text{COOH}$), dlatego ulega hydrolizie.
  3. **Równanie reakcji z wodą:**
     $$
     \text{CH}_3\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COOH} + \text{OH}^-
     $$
  4. **Wniosek:** W roztworze powstaje nadmiar jonów $\text{OH}^-$, dlatego wodny roztwór octanu sodu ma **odczyn zasadowy ($\text{pH} > 7$)**.
```

## Sprawdź się

```quiz
title: 'Skala pH i odczyn roztworów'
questions:
  - question: 'Stężenie jonów wodorowych w pewnym roztworze wynosi $[\text{H}^+] = 10^{-5}\ \text{mol/dm}^3$. Jakie jest pH oraz odczyn tego roztworu w $25^\circ\text{C}$?'
    options:
      - text: '$\text{pH} = 5$, odczyn kwasowy'
        correct: true
      - text: '$\text{pH} = -5$, odczyn kwasowy'
        feedback: 'We wzorze $\text{pH} = -\log[\text{H}^+]$ występuje znak minus, który zmienia $-5$ na $+5$.'
      - text: '$\text{pH} = 9$, odczyn zasadowy'
        feedback: 'Wartość $9$ odpowiadałaby stężeniu $[\text{H}^+] = 10^{-9}\ \text{mol/dm}^3$.'
      - text: '$\text{pH} = 5$, odczyn zasadowy'
        feedback: 'Wartości $\text{pH}$ mniejsze niż $7$ oznaczają zawsze odczyn kwasowy.'
    explanation: 'Dla $[\text{H}^+] = 10^{-5}\ \text{mol/dm}^3$ mamy $\text{pH} = 5$. Ponieważ $5 < 7$, roztwór ma odczyn kwasowy.'

  - question: 'Ile razy większe jest stężenie jonów $\text{H}^+$ w roztworze o $\text{pH} = 2$ w porównaniu z roztworem o $\text{pH} = 4$?'
    options:
      - text: '$2$ razy większe'
        feedback: 'Skala pH nie jest liniowa – różnica $2$ jednostek nie oznacza dwukrotnej zmiany stężenia.'
      - text: '$20$ razy większe'
        feedback: 'Każda jednostka pH to czynnik $10$, więc dwie jednostki to $10 \cdot 10$, a nie $2 \cdot 10$.'
      - text: '$100$ razy większe'
        correct: true
      - text: '$100$ razy mniejsze'
        feedback: 'Niższe pH oznacza zawsze większe stężenie jonów wodorowych.'
    explanation: 'Przy $\text{pH} = 2$ mamy $[\text{H}^+] = 10^{-2}\ \text{mol/dm}^3$, a przy $\text{pH} = 4$ mamy $10^{-4}\ \text{mol/dm}^3$. Iloraz wynosi $10^{-2} / 10^{-4} = 100$.'

  - question: 'Dlaczego wodny roztwór amoniaku barwi fenoloftaleinę na kolor malinowy?'
    options:
      - text: 'Ponieważ amoniak dysocjuje, odłączając ze swojej cząsteczki gotowe jony $\text{OH}^-$.'
        feedback: 'W cząsteczce $\text{NH}_3$ nie ma w ogóle atomów tlenu ani grup $\text{OH}$.'
      - text: 'Ponieważ cząsteczki $\text{NH}_3$ przyłączają protony $\text{H}^+$ od wody, uwalniając jony $\text{OH}^-$.'
        correct: true
      - text: 'Ponieważ amoniak niszczy fenoloftaleinę w reakcji spalania.'
        feedback: 'Zmiana barwy fenoloftaleiny jest odwracalną reakcją kwasowo-zasadową.'
      - text: 'Ponieważ woda amoniakalna ma $\text{pH} < 7$.'
        feedback: 'Malinowa barwa fenoloftaleiny pojawia się wyłącznie w środowisku zasadowym ($\text{pH} > 8{,}2$).'
    explanation: 'Zgodnie z równaniem $\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$ w roztworze powstaje nadmiar jonów $\text{OH}^-$.'

  - question: 'Która z poniższych soli po rozpuszczeniu w wodzie tworzy roztwór o odczynie kwasowym ($\text{pH} < 7$)?'
    options:
      - text: '$\text{KCl}$'
        feedback: 'Chlorek potasu to sól mocnej zasady ($\text{KOH}$) i mocnego kwasu ($\text{HCl}$), więc jej roztwór jest obojętny.'
      - text: '$\text{Na}_2\text{CO}_3$'
        feedback: 'Węglan sodu pochodzi od mocnej zasady i słabego kwasu, więc daje odczyn zasadowy.'
      - text: '$\text{NH}_4\text{NO}_3$'
        correct: true
      - text: '$\text{Na}_2\text{SO}_4$'
        feedback: 'Siarczan(VI) sodu to sól mocnej zasady i mocnego kwasu – daje odczyn obojętny.'
    explanation: 'W roztworze $\text{NH}_4\text{NO}_3$ kation $\text{NH}_4^+$ (ze słabej zasady amonowej) reaguje z wodą: $\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+$, obniżając pH poniżej $7$.'
```

## Podsumowanie

- **Skala pH** jest skalą logarytmiczną: $\text{pH} = -\log[\text{H}^+]$, więc spadek pH o $1$ jednostkę oznacza dziesięciokrotny wzrost stężenia jonów $\text{H}^+$.
- Roztwory **kwasów** są kwasowe przez nadmiar jonów $\text{H}^+$ ($\text{H}_3\text{O}^+$), natomiast roztwory **zasad** oraz **amoniaku** ($\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$) są zasadowe przez nadmiar jonów $\text{OH}^-$.
- **Roztwory soli mocnych kwasów i mocnych zasad** (np. $\text{NaCl}$, $\text{KNO}_3$) mają odczyn obojętny, bo ich jony nie reagują z wodą.
- **Hydroliza soli** zachodzi, gdy sól zawiera jon pochodzący od słabego elektrolitu: aniony słabych kwasów (np. $\text{CO}_3^{2-}$, $\text{CH}_3\text{COO}^-$) dają odczyn zasadowy, a kationy słabych zasad (np. $\text{NH}_4^+$, $\text{Fe}^{3+}$) – odczyn kwasowy.
