---
title: "Dwie twarze cząsteczki: fragmenty polarne (–OH, –COOH) i niepolarne łańcuchy węglowodorowe"
requirements: ["III.4", "XII.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na podstawie różnicy elektroujemności, dlaczego wiązania C–C i C–H tworzą fragmenty niepolarne, a grupy –OH i –COOH tworzą silnie polarne bieguny,'
  - 'wskażesz we wzorach związków organicznych fragmenty polarne (hydrofilowe) oraz fragmenty niepolarne (hydrofobowe),'
  - 'przewidzisz dominujący charakter cząsteczki na podstawie równowagi między długością łańcucha węglowodorowego a liczbą grup polarnych,'
  - 'powiążesz budowę cząsteczek o „dwóch twarzach” z ich rozpuszczalnością w wodzie oraz rolą w przyrodzie i życiu codziennym.'
keywords: [elektroujemność, fragment polarny, fragment niepolarny, hydrofilowość, hydrofobowość, grupa hydroksylowa, grupa karboksylowa, łańcuch węglowodorowy]
---

## Dlaczego spirytus znika w wodzie, a heksan-1-ol odmawia współpracy?

Wlewasz do szklanki wody łyżkę etanolu ($\text{C}_2\text{H}_5\text{OH}$) i od razu powstaje klarowny, jednorodny roztwór. Wlewasz do drugiej szklanki łyżkę heksan-1-olu ($\text{C}_6\text{H}_{13}\text{OH}$) – alkoholu z dokładnie tą samą grupą $-\text{OH}$ – a ciecz wypływa na wierzch jako oleista warstwa. Podobnie zachowują się kwasy: **kwas octowy** ($\text{CH}_3\text{COOH}$) miesza się z wodą w każdym stosunku, a **kwas stearynowy** ($\text{C}_{17}\text{H}_{35}\text{COOH}$) ze świec wcale się w niej nie rozpuszcza.

Większość cząsteczek organicznych ma **dwie twarze** – część przyciągającą wodę i część, która od wody stroni. Zrozumienie tej równowagi pozwala z samego wzoru przewidywać, jak leki, witaminy, mydła i składniki żywności zachowają się w wodzie, tłuszczu i ludzkich komórkach.

```recap
title: Zanim zaczniesz – odśwież elektroujemność i grupy funkcyjne
prompt: Jeśli potrzebujesz szybkiego przypomnienia polaryzacji wiązań, grup tlenowych lub nazewnictwa alkoholi i kwasów, otwórz odpowiednią kartę.
tabs:
  - label: Elektroujemność i dipol
    text: 'Elektroujemność w skali Paulinga określa, jak mocno atom przyciąga wspólną parę elektronów. Duża różnica elektroujemności ($\Delta E > 0{,}4$) daje wiązanie spolaryzowane.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: Wróć do elektroujemności i polaryzacji
  - label: Grupy funkcyjne –OH i –COOH
    text: 'Grupa hydroksylowa ($-\text{OH}$) w alkoholach i grupa karboksylowa ($-\text{COOH}$) w kwasach zawierają silnie elektroujemny tlen, który nadaje cząsteczce bieguny.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: Wróć do grup funkcyjnych i klas związków
  - label: Nazwy alkoholi i kwasów
    text: 'Długość łańcucha węglowego rozpoznasz po rdzeniu nazwy (np. et- to $2\text{ C}$, but- to $4\text{ C}$, heks- to $6\text{ C}$).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/nazewnictwo-systematyczne-i-zwyczajowe
    linkLabel: Wróć do nazewnictwa IUPAC
```

## Głębokie „dlaczego?”: jak elektroujemność dzieli cząsteczkę na dwie strefy

Aby zrozumieć, co dzieje się wewnątrz cząsteczki, zajrzyj do **chmury elektronowej** (obszaru, w którym poruszają się wspólne elektrony wiązania). **Elektroujemność ($E$)** w skali Paulinga mówi, jak mocno atom przyciąga wspólną parę elektronów.

W większości związków organicznych spotykamy trzy główne pierwiastki:
- wodór ($\text{H}$): $E_{\text{H}} = 2{,}20$,
- węgiel ($\text{C}$): $E_{\text{C}} = 2{,}55$,
- tlen ($\text{O}$): $E_{\text{O}} = 3{,}44$.

O rozkładzie ładunku w wiązaniu decyduje **różnica elektroujemności ($\Delta E$)** obu atomów. Gdy $\Delta E$ nie przekracza $0{,}4$, chmura elektronowa leży niemal pośrodku i wiązanie jest **niespolaryzowane**. Gdy $\Delta E$ jest większa niż $0{,}4$, silniejszy atom ściąga elektrony ku sobie i powstaje **wiązanie spolaryzowane** z **ładunkami cząstkowymi** $\delta^-$ (lekki nadmiar ładunku ujemnego) oraz $\delta^+$ (lekki niedobór). Uwaga: $\delta^+$ i $\delta^-$ to tylko ułamki ładunku, a nie pełne jony – para elektronów wciąż pozostaje wspólna.

Zobacz tę różnicę w trzech najważniejszych wiązaniach związków organicznych:

```scene
model: chemia/wiazanie-kowalencyjne-i-dipol
title: 'Kto mocniej ciągnie wspólną parę?'
caption: 'Niebieska chmura to wspólna para elektronów. Rysunek jest umowny, a scena zaokrągla $\Delta E$ do jednej cyfry po przecinku (w tabeli niżej znajdziesz wartości dokładniejsze: 0,35; 0,89; 1,24).'
height: 460
params: { tryb: polaryzacja, para: CH, de: 0.3 }
controls:
  - id: para
    label: Wiązanie
    type: choice
    value: CH
    options: [{ value: CH, label: C–H }, { value: CO, label: C–O }, { value: OH, label: O–H }]
  - { id: de, label: ΔE, type: slider, min: 0, max: 3.3, step: 0.1, value: 0.3 }
steps:
  - title: Węgiel i wodór
    text: 'Węgiel ciągnie wspólną parę tylko odrobinę mocniej niż wodór. Chmura leży prawie pośrodku – nie ma wyraźnych biegunów.'
    state: { para: CH, de: 0.3 }
  - title: Węgiel i tlen
    text: 'Tlen jest dużo bardziej elektroujemny od węgla. Chmura przesuwa się ku niemu: przy tlenie pojawia się $\delta^-$, przy węglu $\delta^+$.'
    state: { para: CO, de: 0.9 }
    focus: ladunki
  - title: Tlen i wodór
    text: 'Największa różnica z całej trójki. Wodór ma tylko jeden elektron, a tlen odciąga go prawie w całości – stąd silny biegun $\delta^+$ na wodorze.'
    state: { para: OH, de: 1.2 }
  - title: Gdzie na skali?
    text: 'Wiązanie $\text{C}-\text{H}$ leży poniżej progu $0{,}4$ (niespolaryzowane). Wiązania $\text{C}-\text{O}$ i $\text{O}-\text{H}$ są spolaryzowane, ale daleko im do jonowych.'
    state: { para: OH, de: 1.2 }
    focus: skala
  - title: Twoja kolej
    text: 'Przełączaj trzy wiązania. Które z nich znajdziesz w łańcuchu węglowodorowym, a które w grupach $-\text{OH}$ i $-\text{COOH}$?'
    state: { para: CH, de: 0.3 }
parts:
  - id: chmura
    name: Wspólna para elektronów
    text: 'Im większa różnica elektroujemności, tym bardziej chmura przesuwa się ku atomowi, który ciągnie mocniej.'
  - id: atom-slabszy
    name: Atom o mniejszej elektroujemności
    text: 'Elektrony częściowo się od niego odsuwają, więc zyskuje ładunek cząstkowy $\delta^+$.'
  - id: atom-silniejszy
    name: Atom o większej elektroujemności
    text: 'Po jego stronie gromadzi się nadmiar ładunku ujemnego: $\delta^-$.'
  - id: ladunki
    name: Ładunki cząstkowe
    text: '$\delta^+$ i $\delta^-$ to ułamki ładunku elementarnego – elektron nie został oddany, para nadal jest wspólna.'
  - id: skala
    name: Skala ΔE
    text: 'Do $0{,}4$ wiązanie uznajemy za niespolaryzowane, między $0{,}4$ a $1{,}7$ za spolaryzowane.'
```

Policzmy dokładnie $\Delta E$ dla wiązań budujących alkohole i kwasy karboksylowe:

| Wiązanie | Obliczenie $\Delta E$ | Co dzieje się z chmurą elektronową? | Charakter wiązania |
| :---: | :---: | :--- | :--- |
| $\text{C}-\text{C}$ | $2{,}55 - 2{,}55 = 0{,}00$ | Idealny remis – elektrony są dokładnie pośrodku | Całkowicie niepolarne |
| $\text{C}-\text{H}$ | $2{,}55 - 2{,}20 = 0{,}35$ | Niemal remis (poniżej progu $0{,}4$) – brak wyraźnych biegunów | Praktycznie niepolarne |
| $\text{C}-\text{O}$ | $3{,}44 - 2{,}55 = 0{,}89$ | Tlen mocno ściąga elektrony ku sobie ($\text{C}^{\delta+}-\text{O}^{\delta-}$) | Silnie spolaryzowane |
| $\text{C}=\text{O}$ | $3{,}44 - 2{,}55 = 0{,}89$ | Tlen ściąga obie pary elektronowe ($\text{C}^{\delta+}=\text{O}^{\delta-}$) | Silnie spolaryzowane |
| $\text{O}-\text{H}$ | $3{,}44 - 2{,}20 = 1{,}24$ | Ogromna asymetria! Elektron ucieka od wodoru do tlenu ($\text{O}^{\delta-}-\text{H}^{\delta+}$) | Bardzo silnie spolaryzowane |

W ten sposób w jednej cząsteczce powstają dwie zupełnie różne strefy:

- **Fragment niepolarny (hydrofobowy):** w łańcuchu węglowodorowym są same wiązania $\text{C}-\text{C}$ ($\Delta E = 0{,}00$) i $\text{C}-\text{H}$ ($\Delta E = 0{,}35$). Ładunek rozkłada się równomiernie, więc **dipol** wody (cząsteczka $\text{H}_2\text{O}$ mająca trwały biegun dodatni $\delta^+$ i ujemny $\delta^-$) nie ma się tam czego chwycić elektrostatycznie.
- **Fragment polarny (hydrofilowy):** w grupach $-\text{OH}$ i $-\text{COOH}$ atom tlenu ($E_{\text{O}} = 3{,}44$) mocno ściąga elektrony od węgla i wodoru. Powstają trwałe bieguny $\delta^-$ i $\delta^+$, które silnie przyciągają dipole wody.

```text
  FRAGMENT NIEPOLARNY (hydrofobowy)       FRAGMENT POLARNY (hydrofilowy)
  wiazania C-C (dE=0,00) i C-H (dE=0,35)  silne bieguny od atomow tlenu (dE=0,89 i 1,24)

      H   H   H                                          O (delta-)
      |   |   |                                         //
  H - C - C - C -  ...                           ... - C (delta+)   (grupa karboksylowa
      |   |   |                                         \            ma AZ DWA atomy tlenu!)
      H   H   H                                          O - H
                                                     (delta-)(delta+)
  rownomierna chmura elektronow,
  brak trwalych biegunow
```

```callout
kind: definicja
title: Fragment polarny (hydrofilowy) i fragment niepolarny (hydrofobowy)
text: '**Fragment polarny (hydrofilowy**, z gr. *hydor* – woda, *philos* – lubiący) to część cząsteczki z silnie spolaryzowanymi wiązaniami (szczególnie w grupach $-\text{OH}$ i $-\text{COOH}$), niosąca wyraźne ładunki $\delta^+$ i $\delta^-$ przyciągające wodę. **Fragment niepolarny (hydrofobowy**, z gr. *phobos* – unikanie; inaczej **lipofilowy**, czyli lubiący tłuszcze) to część węglowodorowa z wiązaniami $\text{C}-\text{C}$ i $\text{C}-\text{H}$ o równomiernym rozkładzie ładunku.'
```

Zobacz w prostym doświadczeniu, jak na naelektryzowaną pałeczkę reaguje ciecz zbudowana z dipoli (woda), a jak ciecz całkowicie niepolarna (np. heksan lub olej):

```scene
model: chemia/wiazanie-kowalencyjne-i-dipol
title: 'Ciecz polarna i niepolarna przy naelektryzowanej pałeczce'
caption: 'Schemat doświadczenia: cienka strużka cieczy i naelektryzowana pałeczka. Odchylenie strużki i rozmiary drobin są umowne. „Ciecz niepolarna” to np. heksan albo olej – same łańcuchy węglowodorowe.'
height: 460
params: { tryb: strumien }
controls:
  - { id: zblizenie, label: Zbliż pałeczkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - id: ciecz
    label: Ciecz
    type: choice
    value: woda
    options: [{ value: woda, label: woda }, { value: olej, label: ciecz niepolarna }]
  - { id: lupa, label: Pokaż drobiny, type: toggle, value: false }
steps:
  - title: Strużka wody
    text: 'Naelektryzowana pałeczka jest daleko – woda leci pionowo.'
    state: { zblizenie: 0, ciecz: woda, lupa: false }
  - title: Woda skręca
    text: 'Pałeczka nie dotyka wody, a strużka się odchyla. Cząsteczki wody mają trwałe bieguny $\delta^+$ i $\delta^-$ – jest za co „chwycić”.'
    state: { zblizenie: 100, ciecz: woda, lupa: true }
    focus: strumien
  - title: Ciecz niepolarna leci prosto
    text: 'W drobinach zbudowanych z samych wiązań $\text{C}-\text{C}$ i $\text{C}-\text{H}$ ładunek jest rozłożony równomiernie. Pałeczka nie ma czego przyciągać.'
    state: { zblizenie: 100, ciecz: olej, lupa: true }
  - title: Dwie strefy w jednej cząsteczce
    text: 'Cząsteczka alkoholu ma oba te fragmenty naraz: łańcuch zachowuje się jak ciecz niepolarna, a grupa $-\text{OH}$ jak woda.'
    state: { zblizenie: 100, ciecz: woda, lupa: true }
parts:
  - id: strumien
    name: Strużka cieczy
    text: 'Przerywana linia pokazuje tor bez pałeczki. Odchyla się tylko ciecz zbudowana z dipoli.'
  - id: paleczka
    name: Naelektryzowana pałeczka
    text: 'Ma ładunek ujemny i nie dotyka cieczy.'
  - id: lupa
    name: Drobiny w powiększeniu
    text: 'Dipole wody obracają się biegunem $\delta^+$ (wodorami) do pałeczki. Drobiny niepolarne nie mają biegunów, więc układają się bezładnie.'
```

## Dwie grupy polarne pod lupą: –OH kontra –COOH

Nie każda polarna „główka” przyciąga wodę z taką samą siłą. Porównaj grupę hydroksylową ($-\text{OH}$) z grupą karboksylową ($-\text{COOH}$):

- W grupie **$-\text{OH}$** pracuje **jeden** atom tlenu, tworząc dwa spolaryzowane wiązania ($\text{C}^{\delta+}-\text{O}^{\delta-}-\text{H}^{\delta+}$). Tlen przyciąga dodatnie wodory wody, a wodór przyciąga ujemne tleny wody.
- W grupie **$-\text{COOH}$** pracują aż **dwa** atomy tlenu przy jednym węglu: jeden w wiązaniu podwójnym $\text{C}=\text{O}$ (tzw. **tlen karbonylowy**), a drugi w grupie $-\text{OH}$. Tlen karbonylowy dodatkowo odciąga elektrony z wiązania $\text{O}-\text{H}$, więc wodór ma jeszcze silniejszy ładunek $\delta^+$. W wodzie część cząsteczek odłącza ten wodór jako kation $\text{H}^+$ – to **dysocjacja słabego kwasu** (częściowy rozpad cząsteczek kwasu na jony).

Praktyczny efekt zobaczysz od razu przy czterech atomach węgla: alkohol (butan-1-ol) rozpuszcza się w wodzie już w ograniczony sposób, a kwas butanowy nadal miesza się z wodą bez ograniczeń.

## Przeciąganie liny wewnątrz jednej cząsteczki

Wróćmy teraz do zagadki ze wstępu. Skoro każda cząsteczka alkoholu albo kwasu karboksylowego ma w sobie jednocześnie część polarną (lubiącą wodę) i niepolarną (unikającą wody), o właściwościach całej substancji decyduje **stosunek rozmiaru fragmentu niepolarnego do liczby i siły grup polarnych**. Prześledź tę walkę krok po kroku.

```steps
title: Kto wygrywa przeciąganie liny – główka czy ogon?
steps:
  - icon: '1️⃣'
    title: 'Metanol (CH₃OH) i etanol (C₂H₅OH): wygrywa polarna główka'
    text: 'Łańcuch węglowodorowy ma tu zaledwie $1$ albo $2$ atomy węgla. Jest tak krótki, że grupa $-\text{OH}$ całkowicie dominuje nad całą cząsteczką. Cząsteczki wody chętnie otaczają etanol ze wszystkich stron – **miesza się z wodą w każdym stosunku**.'
  - icon: '2️⃣'
    title: 'Butan-1-ol (C₄H₉OH): pojawia się granica'
    text: 'Cztery atomy węgla to już zauważalny niepolarny ogon. Grupa $-\text{OH}$ nadal wciąga cząsteczkę do wody, ale nie bez końca: w $100\text{ g}$ wody w $20^\circ\text{C}$ rozpuści się najwyżej ok. $7{,}7\text{ g}$ butan-1-olu. Nadmiar tworzy drugą warstwę.'
  - icon: '3️⃣'
    title: 'Heksan-1-ol (C₆H₁₃OH): wygrywa niepolarny ogon'
    text: 'Sześciowęglowy łańcuch hydrofobowy wyraźnie przeważa nad jedną małą grupą $-\text{OH}$. Rozpuszczalność spada drastycznie do zaledwie ok. $0{,}59\text{ g}$ na $100\text{ g}$ wody – ponad $13$ razy mniej niż dla butan-1-olu!'
  - icon: '4️⃣'
    title: 'Kwas stearynowy (C₁₇H₃₅COOH): gigantyczny ogon dominuje w 100%'
    text: 'Mimo bardzo silnie polarnej grupy $-\text{COOH}$, ciągnie się za nią aż $17$-węglowy łańcuch niepolarny (razem $18$ atomów $\text{C}$). Jedna polarna końcówka nie ma szans wciągnąć takiego olbrzyma do wody – kwas stearynowy jest w wodzie **praktycznie nierozpuszczalny**, ale świetnie rozpuszcza się w tłuszczach i rozpuszczalnikach niepolarnych.'
  - icon: '5️⃣'
    title: 'A co, jeśli dodamy więcej grup –OH? Przypadek glukozy!'
    text: 'Długi łańcuch nie zawsze skazuje cząsteczkę na nierozpuszczalność w wodzie. **Glukoza** ($\text{C}_6\text{H}_{12}\text{O}_6$) ma dokładnie tyle samo atomów węgla co heksan-1-ol ($6$), ale zamiast jednej grupy $-\text{OH}$ ma ich aż **pięć**! Pięć polarnych zaczepów bez trudu zwycięża i glukoza znakomicie rozpuszcza się w wodzie.'
done: 'Zapamiętaj regułę równowagi: im dłuższy ogon węglowodorowy, tym silniejszy charakter niepolarny; im więcej grup –OH lub –COOH na tę samą liczbę atomów C, tym silniejszy charakter polarny.'
```

Spójrz na twarde dane eksperymentalne (temperatura $20^\circ\text{C}$) – widać w nich ten trend z matematyczną precyzją:

| Związek chemiczny | Wzór półstrukturalny | Liczba atomów $\text{C}$ | Grupy polarne | Rozpuszczalność w $100\text{ g}$ wody ($20^\circ\text{C}$) | Dominujący charakter |
| :--- | :--- | :---: | :---: | :---: | :--- |
| Metanol | $\text{CH}_3\text{OH}$ | $1$ | $1 \times (-\text{OH})$ | nieograniczona ($\infty$) | Polarny |
| Etanol | $\text{CH}_3\text{CH}_2\text{OH}$ | $2$ | $1 \times (-\text{OH})$ | nieograniczona ($\infty$) | Polarny |
| Propan-1-ol | $\text{CH}_3(\text{CH}_2)_2\text{OH}$ | $3$ | $1 \times (-\text{OH})$ | nieograniczona ($\infty$) | Polarny |
| Butan-1-ol | $\text{CH}_3(\text{CH}_2)_3\text{OH}$ | $4$ | $1 \times (-\text{OH})$ | ok. $7{,}7\text{ g}$ | Pośredni |
| Heksan-1-ol | $\text{CH}_3(\text{CH}_2)_5\text{OH}$ | $6$ | $1 \times (-\text{OH})$ | ok. $0{,}59\text{ g}$ | Głównie niepolarny |
| Kwas octowy | $\text{CH}_3\text{COOH}$ | $2$ | $1 \times (-\text{COOH})$ | nieograniczona ($\infty$) | Silnie polarny |
| Kwas butanowy | $\text{CH}_3(\text{CH}_2)_2\text{COOH}$ | $4$ | $1 \times (-\text{COOH})$ | nieograniczona ($\infty$) | Polarny |
| Kwas heksanowy | $\text{CH}_3(\text{CH}_2)_4\text{COOH}$ | $6$ | $1 \times (-\text{COOH})$ | ok. $1{,}0\text{ g}$ | Głównie niepolarny |
| Kwas stearynowy | $\text{CH}_3(\text{CH}_2)_{16}\text{COOH}$ | $18$ | $1 \times (-\text{COOH})$ | $< 0{,}001\text{ g}$ (praktycznie $0$) | Skrajnie niepolarny |

```callout
kind: ciekawostka
title: Jak cząsteczki o „dwóch twarzach” budują Twoje komórki i myją ręce?
text: 'Połączenie polarnej główki i długiego niepolarnego ogona (tzw. budowa **amfifilowa**) ma kluczowe znaczenie w przyrodzie. Gdy myjesz ręce **mydłem** (np. stearynianem sodu $\text{C}_{17}\text{H}_{35}\text{COONa}$), niepolarne ogony wnikają w kroplę tłuszczu, a polarne główki zwracają się ku wodzie. Powstają kuliste skupiska zwane **micelami**, które woda łatwo spłukuje. Podobnie **fosfolipidy** (tłuszcze z polarną główką) budują **błony komórkowe** – ich ogony chowają się do środka, a główki stykają się z wodą.'
```

## Trening analizy: jak wskazywać fragmenty polarne i niepolarne?

### Przykład rozwiązany krok po kroku

```derivation
title: 'Przykład – kwas mlekowy i kwas oleinowy'
intro: 'Dane: kwas mlekowy $\text{CH}_3-\text{CH}(\text{OH})-\text{COOH}$ i kwas oleinowy $\text{CH}_3-(\text{CH}_2)_7-\text{CH}=\text{CH}-(\text{CH}_2)_7-\text{COOH}$. Szukane: fragmenty polarne i niepolarne obu cząsteczek oraz to, który związek rozpuści się lepiej w wodzie, a który w oleju roślinnym.'
idea: 'Woda to dipol – „chwyta się” tylko tych miejsc cząsteczki, które też mają bieguny. Takie bieguny są w grupach $-\text{OH}$ i $-\text{COOH}$: tlen, „elektronowy odkurzacz”, ściąga elektrony od wodoru i węgla. Łańcuch z wiązań $\text{C}-\text{C}$ i $\text{C}-\text{H}$ biegunów nie ma. Dzielimy więc wzór na strefy i porównujemy liczbę grup polarnych z liczbą atomów węgla.'
parts:
  - label: 'a) kwas mlekowy'
    steps:
      - eq: '\underbrace{\text{CH}_3-\text{CH}}_{\text{niepolarny }(2\,\text{C})}(\underbrace{\text{OH}}_{\text{polarny}})-\underbrace{\text{COOH}}_{\text{polarny}}'
        op: 'Porównujemy liczbę grup polarnych z liczbą atomów węgla'
        why: 'O zachowaniu cząsteczki w wodzie decyduje przewaga: ile „zaczepów” dla dipoli wody przypada na niepolarny szkielet. Liczymy wszystkie atomy węgla – także ten w grupie $-\text{COOH}$, razem $3$.'
    final: '\text{kwas mlekowy: } \frac{2\text{ grupy polarne}}{3\text{ atomy C}}'
  - label: 'b) kwas oleinowy'
    steps:
      - eq: '\underbrace{\text{CH}_3-(\text{CH}_2)_7-\text{CH}=\text{CH}-(\text{CH}_2)_7}_{\text{niepolarny }(17\,\text{C})}-\underbrace{\text{COOH}}_{\text{polarny}}'
        op: 'Porównujemy liczbę grup polarnych z liczbą atomów węgla'
        why: 'Wiązanie podwójne $\text{C}=\text{C}$ łączy dwa jednakowe atomy węgla ($\Delta E = 0{,}00$), więc nie tworzy biegunów i należy do części niepolarnej. Jedyną grupą polarną jest $-\text{COOH}$ na końcu; razem z jej węglem cząsteczka ma $18$ atomów $\text{C}$.'
    final: '\text{kwas oleinowy: } \frac{1\text{ grupa polarna}}{18\text{ atomów C}}'
result: '**Kwas mlekowy** – $2$ grupy polarne na zaledwie $3$ atomy węgla – ma charakter **polarny** i świetnie rozpuszcza się w **wodzie** (jest m.in. w jogurcie, maślance i kiszonkach). W **kwasie oleinowym** jedna grupa $-\text{COOH}$ ginie przy $17$-węglowym łańcuchu – związek ma charakter **niepolarny** i dobrze rozpuszcza się w **oleju roślinnym** (jest głównym składnikiem oliwy z oliwek).'
```

```callout
kind: uwaga
title: Pułapka z wiązaniem podwójnym C=C!
text: 'Częsty błąd w zadaniach polega na uznaniu, że wiązanie podwójne $\text{C}=\text{C}$ czyni fragment cząsteczki polarnym. Sprawdź $\Delta E$: w wiązaniu $\text{C}=\text{C}$ nadal łączą się dwa identyczne atomy węgla ($E_{\text{C}} = 2{,}55$, więc $\Delta E = 0{,}00$)! Wiązanie $\text{C}=\text{C}$ zmienia kształt łańcucha i reaktywność chemiczną, ale **pozostaje całkowicie niepolarne**.'
```

### Sprawdź swoje oko na dwóch kolejnych cząsteczkach

```reveal
title: 'Zadanie 1: Dlaczego glukoza wygrywa z heksan-1-olem?'
prompt: 'Heksan-1-ol ($\text{C}_6\text{H}_{13}\text{OH}$) i glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$) mają dokładnie tyle samo atomów węgla w cząsteczce ($6$). Mimo to $100\text{ g}$ wody w $20^\circ\text{C}$ rozpuszcza zaledwie ok. $0{,}59\text{ g}$ heksan-1-olu, ale aż ok. $91\text{ g}$ glukozy – ponad $150$ razy więcej! Wyjaśnij tę różnicę na poziomie fragmentów polarnych i niepolarnych.'
hint: 'Policz, ile grup hydroksylowych ($-\text{OH}$) przypada w każdej z tych cząsteczek na $6$ atomów węgla.'
idea: 'Obie cząsteczki mają po $6$ atomów węgla, więc różnicę robi liczba grup polarnych. Każda grupa $-\text{OH}$ to „zaczep”, którego chwytają się dipole wody: im więcej zaczepów na ten sam szkielet, tym łatwiej woda otacza cząsteczkę i odciąga ją od sąsiadek.'
parts:
  - label: 'a) heksan-1-ol'
    steps:
      - eq: '\text{C}_6\text{H}_{13}\text{OH}'
        op: 'Liczymy „zaczepy” dla wody'
        why: 'Jedyną grupą polarną jest $-\text{OH}$ na końcu łańcucha. Woda chwyta się tylko tego końca, a długi łańcuch nie ma jej czym przyciągnąć – przeważa charakter hydrofobowy.'
    final: '\frac{1\text{ grupa } (-\text{OH})}{6\text{ atomów C}}'
  - label: 'b) glukoza'
    steps:
      - eq: '\text{C}_6\text{H}_{12}\text{O}_6'
        op: 'Liczymy „zaczepy” dla wody'
        why: 'Niemal przy każdym atomie węgla jest grupa $-\text{OH}$ – jest ich pięć, a szósty atom tlenu tkwi w pierścieniu. Bieguny $\delta^+$ i $\delta^-$ okrywają cząsteczkę ze wszystkich stron, więc woda bez trudu ją oblepia.'
    final: '\frac{5\text{ grup } (-\text{OH})}{6\text{ atomów C}}'
  - label: 'c) ile razy lepiej rozpuszcza się glukoza'
    task: '\frac{m_{\text{glukozy}}}{m_{\text{heksan-1-olu}}}'
    final: '\frac{91\text{ g}}{0{,}59\text{ g}} \approx 154'
result: 'Przy tej samej liczbie atomów węgla ($6$) o rozpuszczalności decyduje liczba grup polarnych: **heksan-1-ol** ma tylko **jedną** grupę $-\text{OH}$ i przeważa w nim charakter hydrofobowy, a **glukoza** – aż **$5$ grup $-\text{OH}$** i tlen w pierścieniu, więc jest silnie hydrofilowa i rozpuszcza się w wodzie ponad $150$ razy lepiej.'
```

```reveal
title: 'Zadanie 2: Płyn chłodniczy kontra wosk świeczki'
prompt: 'Porównaj dwie substancje: **etano-1,2-diol** ($\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$, składnik płynów do chłodnic samochodowych) oraz **kwas palmitynowy** ($\text{C}_{15}\text{H}_{31}\text{COOH}$). Wskaż w obu cząsteczkach fragmenty polarne i niepolarne oraz wyjaśnij, dlaczego płyn chłodniczy na bazie etano-1,2-diolu miesza się z wodą w każdym stosunku, a kwas palmitynowy nie.'
hint: 'Porównaj stosunek liczby atomów węgla w szkielecie niepolarnym do liczby grup polarnych w obu związkach.'
idea: 'Liczymy, ile grup polarnych przypada na niepolarny szkielet węglowy. Grupy $-\text{OH}$ i $-\text{COOH}$ mają bieguny, których chwytają się dipole wody; łańcuch z wiązań $\text{C}-\text{C}$ i $\text{C}-\text{H}$ ich nie ma.'
parts:
  - label: 'a) etano-1,2-diol'
    steps:
      - eq: '\underbrace{\text{HO}}_{\text{polarny}}-\underbrace{\text{CH}_2-\text{CH}_2}_{\text{niepolarny }(2\,\text{C})}-\underbrace{\text{OH}}_{\text{polarny}}'
        op: 'Porównujemy: $2$ grupy polarne na $2$ atomy węgla'
        why: 'Na każdy atom węgla przypada jedna grupa $-\text{OH}$. Woda chwyta cząsteczkę z obu końców, a krótki mostek $-\text{CH}_2-\text{CH}_2-$ nie ma jak jej przeszkodzić – stąd mieszanie się z wodą w każdym stosunku.'
    final: '\text{charakter hydrofilowy}'
  - label: 'b) kwas palmitynowy'
    steps:
      - eq: '\underbrace{\text{C}_{15}\text{H}_{31}}_{\text{niepolarny }(15\,\text{C})}-\underbrace{\text{COOH}}_{\text{polarny}}'
        op: 'Porównujemy: $1$ grupa polarna na $16$ atomów węgla'
        why: 'Grupa $-\text{COOH}$ jest silnie polarna, ale to tylko jeden „zaczep” na końcu $15$-węglowego ogona. Na całej długości łańcucha woda nie ma się czego chwycić, więc nie wciąga cząsteczki między swoje.'
    final: '\text{charakter hydrofobowy (nierozpuszczalny w wodzie)}'
result: 'W **etano-1,2-diolu** dwie polarne grupy $-\text{OH}$ z łatwością dominują nad $2$-węglowym fragmentem niepolarnym, więc ciecz miesza się z wodą w każdym stosunku. W **kwasie palmitynowym** $15$-węglowy łańcuch niepolarny przytłacza jedną grupę $-\text{COOH}$ – cząsteczka jest hydrofobowa.'
```

```match
title: 'Połącz związek lub fragment z jego charakterem'
pairs:
  - { left: 'wiązanie O–H (ΔE = 1,24)', right: 'bardzo silnie spolaryzowane: trwałe bieguny δ⁻ na tlenie i δ⁺ na wodorze' }
  - { left: 'łańcuch C–C i C–H w heksanie', right: 'fragment niepolarny (hydrofobowy) – brak wyraźnych biegunów elektrycznych' }
  - { left: 'etanol (CH₃CH₂OH)', right: 'krótki ogon węglowodorowy + grupa –OH: miesza się z wodą bez ograniczeń' }
  - { left: 'kwas stearynowy (C₁₇H₃₅COOH)', right: '17-węglowy łańcuch wygrywa z jedną grupą –COOH: praktycznie nierozpuszczalny w wodzie' }
  - { left: 'glicerol (HOCH₂–CH(OH)–CH₂OH)', right: '3 grupy –OH na 3 atomy C: silnie hydrofilowy, chłonie wodę' }
```

## Sprawdź się

```quiz
title: Fragmenty polarne i niepolarne – test zrozumienia
questions:
  - question: 'Dlaczego łańcuch węglowodorowy (np. w heksanie $\text{C}_6\text{H}_{14}$) ma charakter niepolarny?'
    options:
      - text: 'Ponieważ różnice elektroujemności w wiązaniach $\text{C}-\text{C}$ ($\Delta E = 0{,}00$) i $\text{C}-\text{H}$ ($\Delta E = 0{,}35$) są bardzo małe, więc chmura elektronowa rozkłada się równomiernie.'
        correct: true
      - text: 'Ponieważ atomy węgla i wodoru nie posiadają w ogóle elektronów walencyjnych.'
        feedback: 'Oba pierwiastki mają elektrony walencyjne (węgiel $4$, wodór $1$) i tworzą nimi wiązania kowalencyjne – kluczowe jest to, że dzielą się nimi niemal po równo.'
      - text: 'Ponieważ wiązania $\text{C}-\text{H}$ są wiązaniami jonowymi o znoszących się ładunkach.'
        feedback: 'Wiązania $\text{C}-\text{H}$ to wiązania kowalencyjne niespolaryzowane ($\Delta E = 0{,}35$), dalekie od progu wiązania jonowego.'
    explanation: 'W łańcuchach węglowodorowych brak silnie elektroujemnych pierwiastków (takich jak tlen). Różnice elektroujemności $\Delta E(\text{C}-\text{C}) = 0{,}00$ i $\Delta E(\text{C}-\text{H}) = 0{,}35$ nie wystarczają do wytworzenia wyraźnych biegunów elektrycznych.'
  - question: 'Heksan-1-ol ($\text{C}_6\text{H}_{13}\text{OH}$) ma grupę polarną $-\text{OH}$, a mimo to rozpuszcza się w wodzie bardzo słabo ($0{,}59\text{ g}$ w $100\text{ g}$ wody). Co jest tego prawdziwą przyczyną?'
    options:
      - text: 'Długi, sześciowęglowy niepolarny łańcuch dominuje nad jedną małą grupą $-\text{OH}$, nadając całej cząsteczce przewagę charakteru hydrofobowego.'
        correct: true
      - text: 'Grupa $-\text{OH}$ w heksan-1-olu traci swoją polarność, bo tlen zmienia w niej elektroujemność.'
        feedback: 'Elektroujemność tlenu jest stałą cechą pierwiastka – sama grupa $-\text{OH}$ pozostaje polarna, ale stanowi tylko mały ułamek dużej cząsteczki.'
      - text: 'Heksan-1-ol reaguje z wodą, tworząc nierozpuszczalny osad soli.'
        feedback: 'Alkohole nie reagują z wodą z utworzeniem osadu – o słabej rozpuszczalności decydują oddziaływania międzycząsteczkowe i bilans fragmentów polarnych do niepolarnych.'
    explanation: 'W cząsteczce trwa „przeciąganie liny” między polarną główką a niepolarnym ogonem. W heksan-1-olu sześciowęglowy ogon wyraźnie wygrywa z jedną grupą $-\text{OH}$.'
  - question: 'Która z poniższych cząsteczek będzie NAJLEPIEJ rozpuszczać się w wodzie w temperaturze $20^\circ\text{C}$?'
    options:
      - text: 'kwas butanowy ($\text{CH}_3\text{CH}_2\text{CH}_2\text{COOH}$)'
        correct: true
      - text: 'pentan-1-ol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{CH}_2\text{OH}$)'
        feedback: 'Pentan-1-ol ma aż $5$ atomów węgla w ogonie niepolarnym i tylko jedną grupę $-\text{OH}$ (rozpuszczalność ok. $2{,}2\text{ g}$ / $100\text{ g}$ wody).'
      - text: 'kwas palmitynowy ($\text{C}_{15}\text{H}_{31}\text{COOH}$)'
        feedback: 'Kwas palmitynowy ma ogromny $15$-węglowy łańcuch hydrofobowy i praktycznie nie rozpuszcza się w wodzie.'
      - text: 'heks-1-en ($\text{CH}_2=\text{CH}-\text{CH}_2\text{CH}_2\text{CH}_2\text{CH}_3$)'
        feedback: 'Heks-1-en jest węglowodorem bez żadnych grup polarnych – nawet obecność wiązania podwójnego $\text{C}=\text{C}$ nie czyni go polarnym.'
    explanation: 'Kwas butanowy ma krótki ogon ($3$ atomy $\text{C}$ poza grupą funkcyjną) i bardzo silnie polarną grupę $-\text{COOH}$ z dwoma atomami tlenu – miesza się z wodą w każdym stosunku!'
  - question: 'Porównaj grupę $-\text{OH}$ i grupę $-\text{COOH}$. Które stwierdzenie jest prawdziwe?'
    options:
      - text: 'Grupa $-\text{COOH}$ zawiera dwa silnie elektroujemne atomy tlenu (w wiązaniach $\text{C}=\text{O}$ i $\text{O}-\text{H}$), dlatego przy tej samej liczbie atomów węgla zapewnia silniejszy charakter polarny niż pojedyncza grupa $-\text{OH}$.'
        correct: true
      - text: 'Grupa $-\text{COOH}$ jest mniej polarna niż $-\text{OH}$, ponieważ zawiera dodatkowy atom węgla.'
        feedback: 'Ten atom węgla jest związany aż z dwoma atomami tlenu, co sprawia, że cała grupa ma jeszcze silniejsze rozdzielenie ładunków.'
      - text: 'Obie grupy są niepolarne, dopóki nie przyłączy się ich do pierścienia benzenowego.'
        feedback: 'Pierścień benzenowy jest niepolarny, natomiast grupy $-\text{OH}$ i $-\text{COOH}$ są silnie polarne w każdej cząsteczce.'
    explanation: 'Dwa atomy tlenu w grupie karboksylowej ($\text{C}=\text{O}$ oraz $-\text{OH}$) tworzą wyjątkowo silny fragment hydrofilowy.'
```

## Podsumowanie

- **Niepolarny (hydrofobowy)** fragment cząsteczki organicznej to łańcuch lub pierścień węglowodorowy: w wiązaniach $\text{C}-\text{C}$ ($\Delta E = 0{,}00$) i $\text{C}-\text{H}$ ($\Delta E = 0{,}35$) chmura elektronowa rozkłada się niemal równomiernie.
- **Polarny (hydrofilowy)** fragment cząsteczki tworzą grupy z silnie elektroujemnym tlenem ($E_{\text{O}} = 3{,}44$) – zwłaszcza **grupa hydroksylowa ($-\text{OH}$)** i jeszcze silniej polarna **grupa karboksylowa ($-\text{COOH}$)**.
- Wiązanie podwójne $\text{C}=\text{C}$ ma $\Delta E = 0{,}00$ i **pozostaje fragmentem niepolarnym**.
- O charakterze całej cząsteczki decyduje **równowaga między główką a ogonem**. Krótkie alkohole (do propan-1-olu) i kwasy (do butanowego) mieszają się z wodą bez ograniczeń, a długie ogony (heksan-1-ol, kwas stearynowy) nadają przewagę charakteru hydrofobowego.
- Nawet cząsteczka z dłuższym szkieletem może być świetnie rozpuszczalna w wodzie, jeśli ma **wiele grup polarnych** – tak jak glukoza ($5$ grup $-\text{OH}$ na $6$ atomów węgla).
