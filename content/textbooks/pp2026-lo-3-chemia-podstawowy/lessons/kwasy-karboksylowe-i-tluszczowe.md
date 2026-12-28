---
title: "Od kwasu mrówkowego i octowego po kwasy tłuszczowe: budowa, właściwości i rola w codzienności"
requirements: ["XVI.1", "XVI.3", "XVI.6.a"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego grupa karboksylowa –COOH ma właściwości kwasowe, w przeciwieństwie do grupy –OH w alkoholach,'
  - 'porównasz budowę, właściwości fizyczne i zastosowania siedmiu ważnych kwasów: mrówkowego, octowego, propanowego, szczawiowego, palmitynowego, stearynowego i oleinowego,'
  - 'wytłumaczysz, jak długość łańcucha węglowodorowego i obecność wiązania podwójnego C=C decydują o zapachu, rozpuszczalności w wodzie oraz stanie skupienia kwasów.'
keywords: [kwasy karboksylowe, grupa karboksylowa, kwas mrówkowy, kwas octowy, kwas szczawiowy, kwasy tłuszczowe, kwas stearynowy, kwas oleinowy]
---

## Co łączy pokrzywę, ocet w czajniku, rabarbar, świecę i oliwę z oliwek?

Gdy przypadkiem dotkniesz liścia pokrzywy, po sekundzie czujesz piekące swędzenie. Kiedy wlejesz do zakamienionego czajnika ocet (wodny roztwór kwasu octowego), biały nalot syczy i znika. Z drugiej strony biała świeca stearynowa jest bezwonna, nie piecze skóry i nie rozpuszcza się w wodzie – podobnie jak łagodna oliwa z oliwek.

Wszystkie te substancje należą do jednej rodziny chemicznej – **kwasów karboksylowych**. Łączy je ta sama **grupa funkcyjna** (stały fragment atomów dołączony do łańcucha węglowego, nadający cząsteczce jej główne właściwości), czyli **grupa karboksylowa ($-\text{COOH}$)**.

Sprawdźmy, co dzieje się wewnątrz tej małej grupy atomów i dlaczego wydłużenie łańcucha węglowego zamienia ostrą, żrącą ciecz w łagodny wosk albo olej.

## Głębokie „dlaczego?” #1: czemu grupa –COOH oddaje proton, a alkoholowe –OH nie?

```recap
title: Przypomnienie – grupy funkcyjne, wiązania wodorowe i skala pH
tabs:
  - label: Grupy funkcyjne
    text: |
      Grupa funkcyjna to stały fragment atomów (np. $-\text{OH}$ w alkoholach, $-\text{COOH}$ w kwasach) przyłączony do szkieletu węglowego, który decyduje o właściwościach chemicznych związku.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
  - label: Skala pH i kwasy
    text: |
      Skala pH określa odczyn roztworu wodnego: $\text{pH} = 7$ oznacza odczyn obojętny, a $\text{pH} < 7$ – odczyn kwasowy (nadmiar kationów wodorowych $\text{H}^+$ powstałych w wyniku dysocjacji kwasu).
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/skala-ph-i-odczyn-roztworow-soli
  - label: Wiązania wodorowe i polarność
    text: |
      Polarne grupy funkcyjne tworzą wiązania wodorowe z wodą i ze sobą nawzajem. Gdy niepolarny łańcuch węglowy staje się bardzo długi, cząsteczka przestaje się rozpuszczać w wodzie.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/wiazania-wodorowe-i-wlasciwosci-fizyczne
```

Spójrz obok siebie na cząsteczkę etanolu ($\text{CH}_3\text{CH}_2-\text{OH}$) i kwasu octowego ($\text{CH}_3\text{CO}-\text{OH}$). Oba związki mają atom wodoru połączony z tlenem w fragmencie $-\text{OH}$.

A jednak wodny roztwór etanolu jest całkowicie **obojętny** ($\text{pH} = 7$), podczas gdy $10\%$ roztwór kwasu octowego (zwykły ocet) ma wyraźnie kwaśny odczyn ($\text{pH} \approx 2{,}4$). Skąd bierze się ta różnica?

Wszystko zmienia **drugi atom tlenu** połączony podwójnym wiązaniem z tym samym atomem węgla (tak zwana **grupa karbonylowa $\text{C}=\text{O}$**). Dzięki niej cząsteczka kwasu ulega w wodzie **dysocjacji elektrolitycznej**, czyli rozpadowi na jony: oddaje dodatni jon wodoru – **proton ($\text{H}^+$)** – i zostawia ujemny **anion** reszty kwasowej.

Zanim poznasz pełny mechanizm elektronowy, zobacz na modelu, który dokładnie atom wodoru odłącza się w wodzie.

```scene
model: chemia/dysocjacja
title: 'Przypomnij sobie w obrazie: kwas octowy oddaje H⁺'
caption: 'Model jednej cząsteczki – cząsteczek wody nie narysowano, wielkości drobin są umowne. W prawdziwym roztworze kwasu octowego na jony rozpada się tylko niewielka część cząsteczek (kwas słaby), a kwasu solnego – praktycznie wszystkie.'
height: 440
params: { jony: true, rownanie: true }
controls:
  - id: zwiazek
    label: Kwas
    type: choice
    value: ch3cooh
    options: [{ value: ch3cooh, label: 'CH₃COOH' }, { value: hcl, label: 'HCl' }]
  - { id: rozpad, label: W wodzie, type: toggle, value: false }
steps:
  - title: Cząsteczka kwasu octowego
    text: 'W cząsteczce są cztery atomy wodoru, ale tylko jeden jest połączony z atomem tlenu – ten z grupy $-\text{COOH}$. Który z nich odłączy się w wodzie?'
    state: { zwiazek: ch3cooh, rozpad: false }
  - title: W wodzie
    text: 'Odłącza się wyłącznie atom wodoru z grupy $-\text{COOH}$, jako kation $\text{H}^+$. Trzy atomy wodoru przy węglu zostają na miejscu.'
    state: { zwiazek: ch3cooh, rozpad: true }
    focus: wodor
  - title: Anion octanowy
    text: 'Reszta kwasowa $\text{CH}_3\text{COO}^-$ zostaje z ładunkiem ujemnym. Za chwilę przeczytasz, dlaczego ten anion jest trwały: ładunek rozkłada się na **oba** atomy tlenu.'
    state: { zwiazek: ch3cooh, rozpad: true }
    focus: reszta
  - title: Porównaj z kwasem solnym
    text: 'Zapis wygląda podobnie, ale w równaniu kwasu octowego stawiamy strzałki w obie strony: w tej samej chwili większość jego cząsteczek pozostaje niezdysocjowana.'
    state: { zwiazek: hcl, rozpad: true }
    focus: rownanie
parts:
  - id: wodor
    name: Wodór kwasowy
    text: 'Atom wodoru połączony z tlenem w grupie $-\text{COOH}$. Tylko on odłącza się jako $\text{H}^+$.'
  - id: reszta
    name: Reszta kwasowa
    text: 'To, co zostaje po odłączeniu wodoru: anion $\text{CH}_3\text{COO}^-$ albo $\text{Cl}^-$.'
  - id: woda
    name: Woda
    text: 'Polarne cząsteczki wody odrywają kation wodoru i otaczają jony.'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Zapis rozpadu na jony. Dla kwasów karboksylowych – ze strzałkami w obie strony.'
```

```steps
title: Dlaczego kwas karboksylowy oddaje kation H⁺ – mechanizm elektronowy
steps:
  - icon: 🧲
    title: 'Krok 1: Przeciąganie liny elektronowej'
    text: 'Atom tlenu w wiązaniu $\text{C}=\text{O}$ jest bardzo elektroujemny, więc mocno ściąga elektrony od atomu węgla. „Głodny” elektronów atom węgla przyciąga je z sąsiedniego tlenu grupy $-\text{OH}$, a ten jeszcze silniej odciąga parę elektronową od atomu wodoru! Wiązanie $\text{O}-\text{H}$ staje się osłabione i bardzo polarne.'
  - icon: 💧
    title: 'Krok 2: Woda z łatwością odbiera proton H⁺'
    text: 'Gdy kwas karboksylowy trafi do wody, polarna cząsteczka $\text{H}_2\text{O}$ może oderwać osłabiony kation wodorowy $\text{H}^+$, a w roztworze pozostaje anion karboksylanowy ($\text{R}-\text{COO}^-$).'
  - icon: 🎒
    title: 'Krok 3: Podział ciężaru – stabilizacja anionu –COO⁻'
    text: 'Gdyby alkohol oddał $\text{H}^+$, cały ładunek ujemny musiałby dźwigać jeden atom tlenu (stan niekorzystny energetycznie). W anionie karboksylanowym $-\text{COO}^-$ ładunek ujemny **rozkłada się równo na oba atomy tlenu** – jak ciężki plecak niesiony we dwie osoby zamiast w pojedynkę! Taka stabilizacja sprawia, że oddanie protonu jest znacznie łatwiejsze.'
done: Teraz rozumiesz, skąd bierze się kwasowość wszystkich kwasów karboksylowych!
```

```text
     Grupa karboksylowa (-COOH)              Anion karboksylanowy (-COO-)
                                             (ladunek ujemny podzielony na oba tleny!)
              O  <-- silnie ciagnie e-               O (delta -)
             //                                     /
      R --- C                                R --- C    [stabilny anion!]
             \                                      \
              O --- H  (oslabione wiazanie!)         O (delta -)
```

W roztworze wodnym krótkie kwasy karboksylowe dysocjują tylko częściowo (odwracalnie). Są więc **kwasami słabymi** – w przeciwieństwie do mocnych kwasów nieorganicznych (jak $\text{HCl}$ czy $\text{H}_2\text{SO}_4$) większość ich cząsteczek w danej chwili pozostaje nierozpadnięta.

Mimo to uwalniają dość jonów $\text{H}^+$, by obniżyć pH, nadać kwaśny smak i rozpuścić węglany:

$$
\text{CH}_3\text{COOH} \overset{\text{H}_2\text{O}}{\rightleftharpoons} \text{CH}_3\text{COO}^- + \text{H}^+
$$

```callout
kind: definicja
title: Kwasy karboksylowe i kwasy tłuszczowe
text: |
  - **Kwasy karboksylowe** to związki organiczne zawierające jedną lub więcej **grup karboksylowych ($-\text{COOH}$)**.
  - **Kwasy tłuszczowe** (wyższe kwasy karboksylowe) to kwasy monokarboksylowe o długim, nierozgałęzionym łańcuchu węglowodorowym (w przyrodzie najczęściej parzysta liczba atomów węgla, np. $16$ lub $18$), wchodzące w skład tłuszczów roślinnych i zwierzęcych. Dzielimy je na **nasycone** (same pojedyncze wiązania $\text{C}-\text{C}$) oraz **nienasycone** (co najmniej jedno wiązanie podwójne $\text{C}=\text{C}$ w łańcuchu).
```

## Głębokie „dlaczego?” #2: od lotnego octu po bezwonny wosk i ciekłą oliwę

Każda cząsteczka kwasu karboksylowego łączy w sobie dwa chemiczne przeciwieństwa:
- **polarną, hydrofilową (lubiącą wodę) główkę ($-\text{COOH}$)**, która tworzy wiązania wodorowe z wodą i innymi cząsteczkami kwasu;
- **niepolarny, hydrofobowy (odpychający wodę) ogon węglowodorowy ($\text{R}-$)**.

Zobacz, co się dzieje, gdy wydłużamy ogon:
- **Krótkie kwasy ($1\text{–}3$ atomy C: mrówkowy, octowy, propanowy):** polarna główka całkowicie wygrywa. Są to lotne ciecze o ostrym zapachu, które **mieszają się z wodą w każdym stosunku** i częściowo dysocjują na jony.
- **Długie kwasy tłuszczowe ($16\text{–}18$ atomów C: palmitynowy, stearynowy, oleinowy):** długi, niepolarny ogon przytłacza małą główkę $-\text{COOH}$. Dlatego **nie rozpuszczają się w wodzie**, są bezwonne, a sąsiednie łańcuchy przyciągają się słabymi **siłami van der Waalsa** (oddziaływaniami między stykającymi się niepolarnymi powierzchniami, które rosną wraz z długością styku).

### Zagadka 18 atomów węgla: dlaczego kwas stearynowy jest stały, a oleinowy ciekły?

Porównaj dwa kwasy tłuszczowe o identycznej liczbie **$18$ atomów węgla**:
- **Kwas stearynowy** ($\text{C}_{17}\text{H}_{35}\text{COOH}$) jest **nasycony** (ma same wiązania pojedyncze $\text{C}-\text{C}$), więc jego łańcuch układa się w prostą linię. Proste łańcuchy przylegają do siebie na całej długości i silnie się przyciągają – w $20^\circ\text{C}$ kwas jest ciałem stałym ($T_t \approx 70^\circ\text{C}$).
- **Kwas oleinowy** ($\text{C}_{17}\text{H}_{33}\text{COOH}$) jest **jednonienasycony** – ma o $2$ atomy wodoru mniej, ponieważ w połowie łańcucha znajduje się jedno **wiązanie podwójne $\text{C}=\text{C}$**. W przyrodzie ma ono tzw. **konfigurację *cis*** (obie połówki łańcucha odchodzą po tej samej stronie podwójnego wiązania), co na stałe **zagina** cząsteczkę jak łokieć.

Zagięte cząsteczki nie potrafią się ciasno upakować i słabiej się przyciągają, więc kwas oleinowy topnieje już w $13\text{–}14^\circ\text{C}$ (w pokoju jest cieczą). Zobacz różnicę w upakowaniu obu kwasów na interaktywnym modelu.

```scene
model: chemia/cis-tluszcze-i-micele-mydla
title: 'Dwa kwasy po 18 atomów węgla'
caption: 'Przesuwaj temperaturę. Model płaski i umowny: łańcuchy bez atomów wodoru, po pięć cząsteczek. Czerwona kropka to grupa –COOH, limonkowy odcinek – wiązanie podwójne, żółte kropki – atomy węgla, które mają tuż obok sąsiednią cząsteczkę.'
height: 520
markers: false
params: { widok: upakowanie, przyklad: kwas }
controls:
  - { id: temperatura, label: Temperatura, type: slider, min: -20, max: 100, step: 1, value: 20, unit: "°C" }
steps:
  - title: Tyle samo atomów węgla
    text: 'U góry kwas stearynowy, na dole oleinowy. Policz zygzak: w obu jest 18 atomów węgla. W $20^\circ\text{C}$ jeden jest ciałem stałym, drugi cieczą.'
    state: { temperatura: 20, uwodornienie: false, liczby: false }
  - title: Prosty jak zapałka
    text: 'Łańcuch nasycony to równy zygzak. Pięć cząsteczek leży jedna przy drugiej na całej długości.'
    state: { temperatura: 20, uwodornienie: false, liczby: false }
    focus: lancuch-nasycony
  - title: Zgięty łokieć
    text: 'W kwasie oleinowym w połowie łańcucha jest wiązanie podwójne $\text{C}=\text{C}$ w konfiguracji *cis*. Łańcuch jest tu na stałe zgięty.'
    state: { temperatura: 20, uwodornienie: false, liczby: false }
    focus: kolanko
  - title: Powierzchnia kontaktu
    text: 'Schłodź oba kwasy, żeby zastygły, i porównaj liczbę styków. Zgięte cząsteczki dotykają się tylko w kilku miejscach – przyciągają się znacznie słabiej.'
    state: { temperatura: 0, uwodornienie: false, liczby: true }
    focus: styki
  - title: Dwie temperatury topnienia
    text: 'Słabsze przyciąganie łatwiej pokonać: kwas oleinowy topnieje już w $13\text{–}14^\circ\text{C}$, stearynowy dopiero w ok. $70^\circ\text{C}$. Przesuń suwak przez obie granice.'
    state: { temperatura: 20, uwodornienie: false, liczby: true }
    focus: termometr
parts:
  - id: lancuch-nasycony
    name: Kwas stearynowy
    text: '$\text{C}_{17}\text{H}_{35}\text{COOH}$ – same wiązania pojedyncze, prosty łańcuch.'
  - id: lancuch-cis
    name: Kwas oleinowy
    text: '$\text{C}_{17}\text{H}_{33}\text{COOH}$ – jedno wiązanie podwójne *cis*, łańcuch zgięty.'
  - id: kolanko
    name: Wiązanie podwójne cis
    text: 'Zabiera dwa atomy wodoru i blokuje obrót – zgięcie jest sztywne.'
  - id: styki
    name: Styki
    text: 'Atomy węgla, które mają tuż obok sąsiednią cząsteczkę. Liczba liczona z rysunku.'
  - id: termometr
    name: Skala temperatury
    text: 'Bieżąca temperatura i temperatury topnienia obu kwasów.'
```

Podsumujmy to jednym schematem – zwróć uwagę na luki między zagiętymi łańcuchami:

```text
   Kwas stearynowy (nasycony, 18 C)            Kwas oleinowy (nienasycony, 18 C)
   Proste lancuchy - ciasne upakowanie:        Sztywne zagiecie na C=C - duze luzy:

   /\/\/\/\/\/\/\/\/\--COOH                    /\/\/\/\
   /\/\/\/\/\/\/\/\/\--COOH                            \==/
   /\/\/\/\/\/\/\/\/\--COOH                               \/\/\/\/\--COOH
                                                   /\/\/\/\
   Silne oddzialywania --> CIALO STALE                     \==/
         (Tt ok. 70 st. C)                                     \/\/\/\/\--COOH
                                               Slabsze oddzialywania --> CIECZ (Tt ok. 14 st. C)
```

## Wielka siódemka kwasów w życiu codziennym

### 1. Kwas mrówkowy (kwas metanowy, HCOOH)
To najprostszy kwas karboksylowy: ma tylko $1$ atom węgla, więc zamiast ogona węglowego przy grupie $-\text{COOH}$ stoi pojedynczy atom wodoru. Jest bezbarwną, lotną, **żrącą cieczą** o gryzącym zapachu i wykazuje wyraźnie większą moc niż kwas octowy (grupa $-\text{CH}_3$ w kwasie octowym lekko utrudnia oderwanie protonu $\text{H}^+$).

W przyrodzie kwas mrówkowy stanowi broń chemiczną **mrówek** i występuje w parzących włoskach **pokrzywy** (jad pszczół to inne związki – głównie białka, np. melityna). Stosuje się go w pszczelarstwie do zwalczania pasożyta *Varroa*, w garbarstwie, włókiennictwie oraz do zakwaszania kiszonek paszowych.

### 2. Kwas octowy (kwas etanowy, CH₃COOH)
Główny składnik domowego **octu** (zwykle $6\text{–}10\%$ roztwór wodny). Bezbarwna ciecz o ostrym zapachu; bezwodny ($100\%$) kwas octowy krzepnie już w chłodnym pokoju ($16{,}6^\circ\text{C}$), tworząc kryształy przypominające lód (stąd nazwa **kwas octowy lodowaty**).

W kuchni służy do marynat i konserwowania warzyw (niskie pH hamuje psucie). W domu świetnie **odkamienia czajniki**, zamieniając nierozpuszczalny osad węglanu wapnia w rozpuszczalną sól:

$$
2\,\text{CH}_3\text{COOH} + \text{CaCO}_3 \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + \text{H}_2\text{O} + \text{CO}_2\uparrow
$$

W przemyśle jest surowcem do produkcji tworzyw sztucznych, zapachowych estrów oraz leków (np. aspiryny).

### 3. Kwas propanowy (zwyczajowo propionowy, CH₃CH₂COOH)
Bezbarwna ciecz o ostrym, lekko zjełczałym zapachu (w śladowych ilościach powstaje podczas dojrzewania serów szwajcarskich z dziurami, np. ementalera). Kwas propanowy i jego sole (propioniany, np. propionian wapnia **E282**) hamują rozwój pleśni i bakterii, dlatego konserwują pakowane pieczywo i pasze.

### 4. Kwas szczawiowy (kwas etanodiowy, HOOC–COOH)
Wyjątek wśród krótkich kwasów: ma tylko $2$ atomy węgla, ale aż **dwie grupy karboksylowe** (jest **kwasem dikarboksylowym**). Dwie polarne główki tworzą gęstą sieć wiązań wodorowych, dlatego w temperaturze pokojowej tworzy **białe, krystaliczne ciało stałe** ($T_t \approx 189^\circ\text{C}$), dobrze rozpuszczalne w wodzie i znacznie mocniejsze niż kwas octowy. Naturalnie występuje w **szczawiu, rabarbarze i szpinaku**.

```callout
kind: ciekawostka
title: Dlaczego zupę szczawiową tradycyjnie podaje się ze śmietaną lub jajkiem?
text: 'Kwas szczawiowy reaguje w organizmie z jonami wapnia ($\text{Ca}^{2+}$), tworząc trudno rozpuszczalny **szczawian wapnia ($\text{CaC}_2\text{O}_4$)**. Jeśli nadmiar szczawianów trafi do krwi i nerek, mogą z nich powstać bolesne **kamienie nerkowe**. Nabiał (śmietana, jogurt, ser) dostarcza wapnia już w jelicie: osad wytrąca się tam i zostaje bezpiecznie wydalony, zanim wchłonie się do krwi.'
```

Poza kuchnią kwas szczawiowy służy do **usuwania plam z rdzy i atramentu** (łączy się z jonami żelaza w rozpuszczalne połączenia – tzw. kompleksy – które łatwo zmyć wodą), wybielania drewna oraz – podobnie jak kwas mrówkowy – w pszczelarstwie.

### 5. Kwas palmitynowy (C₁₅H₃₁COOH) i 6. Kwas stearynowy (C₁₇H₃₅COOH)
To dwa najważniejsze **nasycone kwasy tłuszczowe** (mają odpowiednio $16$ i $18$ atomów węgla). Oba są białymi, bezwonnymi, woskowatymi **ciałami stałymi**, nierozpuszczalnymi w wodzie ($T_t \approx 63^\circ\text{C}$ dla palmitynowego i $70^\circ\text{C}$ dla stearynowego).

Kwas palmitynowy występuje m.in. w oleju palmowym i tłuszczach zwierzęcych, a stearynowy – w łoju, smalcu i maśle kakaowym. Ich mieszanina (stearyna) służy do produkcji **świec**, a w reakcji z zasadami dają twarde **mydła**; stosuje się je także w kremach i farmacji (np. stearynian magnezu ułatwia formowanie tabletek).

### 7. Kwas oleinowy (C₁₇H₃₃COOH)
Najpowszechniejszy w przyrodzie **jednonienasycony kwas tłuszczowy** ($18$ atomów C, jedno wiązanie $\text{C}=\text{C}$). W temperaturze pokojowej jest żółtawą, bezwonną, oleistą **cieczą** ($T_t \approx 13\text{–}14^\circ\text{C}$), nierozpuszczalną w wodzie. Stanowi aż $70\text{–}80\%$ kwasów tłuszczowych w **oliwie z oliwek** i ponad połowę w oleju rzepakowym – jest cenionym składnikiem zdrowej diety śródziemnomorskiej, a także bazą delikatnych kosmetyków i łagodnych mydeł.

### Zestawienie wszystkich siedmiu kwasów

| Nazwa zwyczajowa (systematyczna) | Wzór | Liczba C | Typ budowy | Stan skupienia ($20^\circ\text{C}$) i rozpuszczalność w $\text{H}_2\text{O}$ | Główne występowanie i zastosowania |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **Mrówkowy** (metanowy) | $\text{HCOOH}$ | $1$ | krótki, monokarboksylowy | lotna ciecz, ostry zapach; b. dobrze rozp. | jad mrówek, pokrzywa; pszczelarstwo, garbarstwo |
| **Octowy** (etanowy) | $\text{CH}_3\text{COOH}$ | $2$ | krótki, monokarboksylowy | lotna ciecz, zapach octu; b. dobrze rozp. | ocet $6\text{–}10\%$, marynaty, odkamienianie, synteza |
| **Propionowy** (propanowy) | $\text{CH}_3\text{CH}_2\text{COOH}$ | $3$ | krótki, monokarboksylowy | ciecz, ostry zapach; b. dobrze rozp. | konserwacja pieczywa (propioniany E282) i pasz |
| **Szczawiowy** (etanodiowy) | $\text{HOOC}-\text{COOH}$ | $2$ | **dikarboksylowy** | białe **ciało stałe**; dobrze rozp. | szczaw, rabarbar (uwaga na kamienie nerkowe!); usuwanie rdzy |
| **Palmitynowy** (heksadekanowy) | $\text{C}_{15}\text{H}_{31}\text{COOH}$ | $16$ | tłuszczowy, **nasycony** | woskowate **ciało stałe** ($T_t \approx 63^\circ\text{C}$); nierozp. | olej palmowy, tłuszcze; świece, mydła, kosmetyki |
| **Stearynowy** (oktadekanowy) | $\text{C}_{17}\text{H}_{35}\text{COOH}$ | $18$ | tłuszczowy, **nasycony** | woskowate **ciało stałe** ($T_t \approx 70^\circ\text{C}$); nierozp. | tłuszcze zwierzęce, masło kakaowe; świece, mydła, farmacja |
| **Oleinowy** (*cis*-oktadek-9-enowy) | $\text{C}_{17}\text{H}_{33}\text{COOH}$ | $18$ | tłuszczowy, **nienasycony** ($1\times \text{C}=\text{C}$) | oleista **ciecz** ($T_t \approx 14^\circ\text{C}$); nierozp. | oliwa z oliwek, olej rzepakowy; dieta, kosmetyki, mydła |

```callout
kind: wskazowka
title: 'Błyskawiczny test ze wzoru: nasycony czy nienasycony kwas tłuszczowy?'
text: 'Sprawdź resztę węglowodorową $\text{C}_n\text{H}_m-$ stojącą przed grupą $-\text{COOH}$! Jeśli jest **nasycona**, spełnia wzór alkilu $\text{C}_n\text{H}_{2n+1}-$ (np. dla $n = 15$: $2 \cdot 15 + 1 = 31 \to \text{C}_{15}\text{H}_{31}\text{COOH}$; dla $n = 17$: $2 \cdot 17 + 1 = 35 \to \text{C}_{17}\text{H}_{35}\text{COOH}$). Każde **jedno wiązanie podwójne $\text{C}=\text{C}$** „zabiera” dokładnie **$2$ atomy wodoru** – stąd kwas oleinowy ma wzór $\text{C}_{17}\text{H}_{33}\text{COOH}$ ($35 - 2 = 33$)!'
```

## Przećwicz rozpoznawanie i właściwości kwasów

```match
title: Połącz kwas karboksylowy z jego charakterystyczną cechą lub zastosowaniem
pairs:
  - { left: 'Kwas mrówkowy (HCOOH)', right: 'najprostszy kwas karboksylowy; występuje w jadzie mrówek i włoskach pokrzywy' }
  - { left: 'Kwas octowy (CH₃COOH)', right: 'składnik octu 10%; usuwa kamień kotłowy (CaCO₃) z czajnika' }
  - { left: 'Kwas propanowy (C₂H₅COOH)', right: 'jego sole (propioniany) chronią pieczywo przed pleśnieniem' }
  - { left: 'Kwas szczawiowy (HOOC–COOH)', right: 'krystaliczny kwas dikarboksylowy z rabarbaru; wiąże Ca²⁺ w nierozpuszczalną sól' }
  - { left: 'Kwas palmitynowy (C₁₅H₃₁COOH)', right: 'nasycony kwas tłuszczowy o 16 atomach C; woskowate ciało stałe' }
  - { left: 'Kwas stearynowy (C₁₇H₃₅COOH)', right: 'nasycony kwas tłuszczowy o 18 atomach C; główny składnik świec stearynowych' }
  - { left: 'Kwas oleinowy (C₁₇H₃₃COOH)', right: 'jednonienasycony kwas tłuszczowy o 18 atomach C; ciekły składnik oliwy z oliwek' }
```

```reveal
title: 'Zadanie 1: Detektyw wzorów kwasów tłuszczowych'
prompt: 'Dane są dwa wzory kwasów tłuszczowych: **kwas A:** $\text{C}_{17}\text{H}_{35}\text{COOH}$ oraz **kwas B:** $\text{C}_{17}\text{H}_{33}\text{COOH}$. (a) Podaj nazwy zwyczajowe obu kwasów i wskaż, który z nich jest nienasycony. (b) Wyjaśnij, dlaczego w temperaturze $20^\circ\text{C}$ jeden z nich jest twardym woskiem, a drugi cieczą, mimo że oba mają po $18$ atomów węgla.'
hint: 'Porównaj liczbę atomów wodoru z regułą $2n + 1$ dla reszty nasyconej oraz przypomnij sobie wpływ wiązania podwójnego na kształt łańcucha.'
answer: |
  **(a)** Kwas A to **kwas stearynowy** (nasycony, bo $2 \cdot 17 + 1 = 35$). Kwas B to **kwas oleinowy** (**nienasycony**, ma o $2$ atomy H mniej – zawiera jedno wiązanie podwójne $\text{C}=\text{C}$).

  **(b)** Proste, nasycone łańcuchy kwasu stearynowego ściśle do siebie przylegają, więc oddziałują silnymi siłami van der Waalsa – stąd wysoka temperatura topnienia ($70^\circ\text{C}$, ciało stałe). Wiązanie podwójne *cis* w kwasie oleinowym wprowadza sztywne **zagięcie** łańcucha, które utrudnia ciasne upakowanie cząsteczek i osłabia oddziaływania międzycząsteczkowe – dlatego topi się już w ok. $14^\circ\text{C}$ i jest cieczą.
```

```reveal
title: 'Zadanie 2: Trzy zagadki z laboratorium i kuchni'
prompt: '(a) Dlaczego kwas octowy świetnie miesza się z wodą, a kwas palmitynowy pływa po niej jako nierozpuszczalne płatki? (b) Dlaczego kwas szczawiowy ($\text{HOOC}-\text{COOH}$, tylko $2$ atomy C) jest ciałem stałym, podczas gdy kwas octowy (też $2$ atomy C) jest cieczą?'
hint: 'W obu punktach pomyśl o proporcji między polarnymi grupami $-\text{COOH}$ (wiązania wodorowe) a niepolarnym łańcuchem węglowodorowym.'
answer: |
  **(a)** W kwasie octowym dominuje polarna, hydrofilowa grupa $-\text{COOH}$, która łatwo tworzy wiązania wodorowe z wodą (ogon $-\text{CH}_3$ jest maleńki). W kwasie palmitynowym ogromny, $15$-węglowy hydrofobowy ogon całkowicie przytłacza jedną małą główkę $-\text{COOH}$, uniemożliwiając rozpuszczenie w polarnej wodzie.

  **(b)** Kwas szczawiowy ma aż **dwie grupy karboksylowe** w bardzo małej cząsteczce (kwas dikarboksylowy) – tworzy więc gęstą, trójwymiarową sieć bardzo silnych wiązań wodorowych, co podnosi jego temperaturę topnienia aż do ok. $189^\circ\text{C}$ (ciało stałe).
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego wodny roztwór kwasu octowego (CH₃COOH) ma odczyn kwasowy, a wodny roztwór etanolu (CH₃CH₂OH) jest obojętny, choć oba związki mają fragment –OH?'
    options:
      - text: 'Ponieważ w grupie –COOH dodatkowy, silnie elektroujemny tlen z grupy C=O odciąga gęstość elektronową (osłabiając wiązanie O–H) oraz stabilizuje powstały anion –COO⁻ przez podział ładunku ujemnego.'
        correct: true
      - text: 'Ponieważ etanol w ogóle nie miesza się z wodą.'
        feedback: 'Etanol miesza się z wodą w każdym stosunku dzięki wiązaniom wodorowym, ale nie dysocjuje z oddaniem kationu $\text{H}^+$.'
      - text: 'Ponieważ kwas octowy oddaje do wody aniony wodorotlenkowe OH⁻.'
        feedback: 'Aniony $\text{OH}^-$ dają odczyn zasadowy; kwasy karboksylowe odłączają kationy wodorowe $\text{H}^+$.'
  - question: 'Który z poniższych kwasów jest kwasem dikarboksylowym występującym m.in. w rabarbarze i szczawiu oraz zdolnym do wiązania jonów wapnia Ca²⁺?'
    options:
      - text: 'kwas szczawiowy ($\text{HOOC}-\text{COOH}$)'
        correct: true
      - text: 'kwas mrówkowy ($\text{HCOOH}$)'
        feedback: 'Kwas mrówkowy ma tylko jedną grupę $-\text{COOH}$ i występuje m.in. w jadzie mrówek i pokrzywie.'
      - text: 'kwas propanowy ($\text{CH}_3\text{CH}_2\text{COOH}$)'
        feedback: 'Kwas propanowy jest monokarboksylowy i służy m.in. do konserwacji pieczywa.'
  - question: 'Który wzór odpowiada jednonienasyconemu kwasowi tłuszczowemu (kwasowi oleinowemu)?'
    options:
      - text: '$\text{C}_{17}\text{H}_{33}\text{COOH}$'
        correct: true
      - text: '$\text{C}_{17}\text{H}_{35}\text{COOH}$'
        feedback: 'To wzór nasyconego kwasu stearynowego ($2 \cdot 17 + 1 = 35$ – brak wiązania podwójnego w łańcuchu).'
      - text: '$\text{C}_{15}\text{H}_{31}\text{COOH}$'
        feedback: 'To wzór nasyconego kwasu palmitynowego ($16$ atomów węgla, $2 \cdot 15 + 1 = 31$).'
  - question: 'Wskaż wszystkie poprawne stwierdzenia dotyczące kwasów karboksylowych.'
    multiple: true
    options:
      - { text: 'Wraz z wydłużaniem łańcucha węglowodorowego maleje rozpuszczalność kwasów karboksylowych w wodzie oraz znika ich ostry zapach.', correct: true }
      - { text: 'Kwas octowy reaguje z węglanem wapnia ($\text{CaCO}_3$), uwalniając pęcherzyki $\text{CO}_2$, co wykorzystuje się do odkamieniania czajników.', correct: true }
      - { text: 'Kwas stearynowy i kwas palmitynowy to nasycone kwasy tłuszczowe będące w temperaturze pokojowej ciałami stałymi.', correct: true }
      - { text: 'Wszystkie kwasy karboksylowe w temperaturze pokojowej są lotnymi cieczami.' }
    explanation: 'Kwas szczawiowy (dwie grupy $-\text{COOH}$) oraz nasycone kwasy tłuszczowe (palmitynowy, stearynowy) są w temperaturze pokojowej ciałami stałymi.'
```

## Podsumowanie

- **Grupa karboksylowa ($-\text{COOH}$)** wykazuje charakter kwasowy dzięki obecności elektroujemnego tlenu w $\text{C}=\text{O}$, który osłabia wiązanie $\text{O}-\text{H}$ i stabilizuje anion karboksylanowy $-\text{COO}^-$ (w przeciwieństwie do obojętnych alkoholi).
- Krótkie kwasy monokarboksylowe – **mrówkowy** ($\text{HCOOH}$), **octowy** ($\text{CH}_3\text{COOH}$) i **propanowy** ($\text{C}_2\text{H}_5\text{COOH}$) – to lotne ciecze o ostrym zapachu, świetnie rozpuszczalne w wodzie (jad mrówek/pokrzyw, ocet i odkamienianie, konserwacja pieczywa).
- **Kwas szczawiowy** ($\text{HOOC}-\text{COOH}$) ma dwie grupy karboksylowe, więc jest krystalicznym ciałem stałym; wiąże jony $\text{Ca}^{2+}$ w trudno rozpuszczalny szczawian wapnia (kamienie nerkowe, ale też usuwanie rdzy).
- Długie **kwasy tłuszczowe** są nierozpuszczalne w wodzie i bezwonne. Nasycone kwasy **palmitynowy** ($\text{C}_{15}\text{H}_{31}\text{COOH}$) i **stearynowy** ($\text{C}_{17}\text{H}_{35}\text{COOH}$) mają proste łańcuchy i są stałe, a nienasycony **oleinowy** ($\text{C}_{17}\text{H}_{33}\text{COOH}$) ma zagięte wiązanie $\text{C}=\text{C}$ i jest cieczą.
