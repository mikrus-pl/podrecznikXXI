---
title: "Dwie twarze cząsteczki: fragmenty polarne (–OH, –COOH) i niepolarne łańcuchy węglowodorowe"
requirements: ["IV.7"]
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

Wyobraź sobie dwie szklanki napełnione wodą. Do pierwszej wlewasz łyżkę etanolu ($\text{C}_2\text{H}_5\text{OH}$) – w ułamku sekundy obie ciecze łączą się w idealnie klarowny, jednorodny roztwór. Do drugiej wlewasz łyżkę heksan-1-olu ($\text{C}_6\text{H}_{13}\text{OH}$) – cieczy należącej do dokładnie tej samej klasy alkoholi, wyposażonej w dokładnie tę samą grupę $-\text{OH}$. A jednak zamiast się rozpuścić, heksan-1-ol niemal w całości wypływa na wierzch jako osobna, oleista warstwa!

Jak to możliwe, że dwa alkohole z identyczną grupą funkcyjną zachowują się wobec wody jak dwa zupełnie inne światy? I dlaczego kwas octowy ($\text{CH}_3\text{COOH}$) miesza się z wodą bez ograniczeń, tworząc zwykły ocet kuchenny, podczas gdy kwas stearynowy ($\text{C}_{17}\text{H}_{35}\text{COOH}$) – również kwas karboksylowy – tworzy w temperaturze pokojowej biały, woskowaty proszek, po którym woda spływa jak po świeczce?

Odpowiedź kryje się we wnętrzu każdej cząsteczki organicznej. Większość z nich ma bowiem **dwie twarze** – część lubiącą wodę i część, która od wody stroni. O tym, jak substancja zachowa się w probówce, kuchni albo ludzkiej komórce, decyduje to, która z tych dwóch twarzy wygra wewnętrzne przeciąganie liny.

## Głębokie „dlaczego?”: jak elektroujemność dzieli cząsteczkę na dwie strefy

Żeby nie zgadywać, lecz naprawdę rozumieć, co się dzieje w środku cząsteczki, trzeba zajrzeć do chmury elektronów tworzących wiązania kowalencyjne. Pamiętasz pojęcie **elektroujemności** ze skali Paulinga – to miara tego, jak mocno jądro danego atomu przyciąga ku sobie wspólną parę elektronową.

W zdecydowanej większości związków organicznych spotykamy trzy główne pierwiastki: **węgiel ($\text{C}$)**, **wodór ($\text{H}$)** i **tlen ($\text{O}$)**. Spójrz na ich elektroujemności w skali Paulinga:

- wodór ($\text{H}$): $E_{\text{H}} = 2{,}20$,
- węgiel ($\text{C}$): $E_{\text{C}} = 2{,}55$,
- tlen ($\text{O}$): $E_{\text{O}} = 3{,}44$.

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

Policzmy teraz różnice elektroujemności ($\Delta E$) dla każdego typu wiązania, które buduje alkohole i kwasy karboksylowe. Liczby nie kłamią – natychmiast ujawniają przepaść między dwoma światami wewnątrz jednej cząsteczki:

| Wiązanie | Obliczenie $\Delta E$ | Co dzieje się z chmurą elektronową? | Charakter wiązania |
| :---: | :---: | :--- | :--- |
| $\text{C}-\text{C}$ | $2{,}55 - 2{,}55 = 0{,}00$ | Idealny remis – elektrony są dokładnie pośrodku | Całkowicie niepolarne |
| $\text{C}-\text{H}$ | $2{,}55 - 2{,}20 = 0{,}35$ | Niemal remis (poniżej progu $0{,}4$) – brak wyraźnych biegunów | Praktycznie niepolarne |
| $\text{C}-\text{O}$ | $3{,}44 - 2{,}55 = 0{,}89$ | Tlen mocno ściąga elektrony ku sobie ($\text{C}^{\delta+}-\text{O}^{\delta-}$) | Silnie spolaryzowane |
| $\text{C}=\text{O}$ | $3{,}44 - 2{,}55 = 0{,}89$ | Tlen ściąga obie pary elektronowe ($\text{C}^{\delta+}=\text{O}^{\delta-}$) | Silnie spolaryzowane |
| $\text{O}-\text{H}$ | $3{,}44 - 2{,}20 = 1{,}24$ | Ogromna asymetria! Elektron ucieka od wodoru do tlenu ($\text{O}^{\delta-}-\text{H}^{\delta+}$) | Bardzo silnie spolaryzowane |

Zatrzymajmy się na chwilę przy tych dwóch światach.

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

W łańcuchu węglowodorowym (np. $-\text{CH}_2-\text{CH}_2-\text{CH}_3$) są wyłącznie wiązania $\text{C}-\text{C}$ ($\Delta E = 0{,}00$) i $\text{C}-\text{H}$ ($\Delta E = 0{,}35$). Chmura elektronowa okrywa taki łańcuch gładko i równomiernie – nigdzie nie gromadzi się wyraźny nadmiar ani niedobór ładunku. Cząsteczka wody (silny dipol $\text{H}^{\delta+}-\text{O}^{\delta-}-\text{H}^{\delta+}$) nie ma się tam czego „chwycić” elektrostatycznie! Dlatego łańcuch węglowodorowy nazywamy **fragmentem niepolarnym (hydrofobowym)**.

Tymczasem na końcu cząsteczki, w grupie hydroksylowej ($-\text{OH}$) lub karboksylowej ($-\text{COOH}$), siedzi „elektronowy odkurzacz” – atom tlenu ($E_{\text{O}} = 3{,}44$). Ściąga on elektrony zarówno od sąsiedniego węgla, jak i – z jeszcze większą siłą ($\Delta E = 1{,}24$) – od malutkiego atomu wodoru. Powstają trwałe, silne bieguny elektryczne: ujemny $\delta^-$ na atomie tlenu i dodatni $\delta^+$ na atomie wodoru (oraz na węglu połączonym z tlenem). To prawdziwe elektrostatyczne „zaczepy”, dzięki którym ta część cząsteczki świetnie oddziałuje z dipolami wody! Dlatego nazywamy ją **fragmentem polarnym (hydrofilowym)**.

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
text: '**Fragment polarny (hydrofilowy**, z gr. *hydor* – woda, *philos* – lubiący) to część cząsteczki zawierająca silnie spolaryzowane wiązania (w szczególności grupy $-\text{OH}$ i $-\text{COOH}$), na których występują wyraźne ładunki cząstkowe $\delta^+$ i $\delta^-$, umożliwiające silne oddziaływanie z cząsteczkami wody. **Fragment niepolarny (hydrofobowy**, z gr. *phobos* – unikanie; inaczej **lipofilowy**, czyli lubiący tłuszcze) to część węglowodorowa (łańcuch lub pierścień zbudowany z wiązań $\text{C}-\text{C}$ i $\text{C}-\text{H}$), o równomiernym rozkładzie ładunku elektrycznego.'
```

## Dwie grupy polarne pod lupą: –OH kontra –COOH

Nie każda polarna „główka” ma jednak taką samą siłę przyciągania wody. Porównaj dokładnie grupę hydroksylową ($-\text{OH}$) z grupą karboksylową ($-\text{COOH}$):

- W grupie **$-\text{OH}$** pracuje **jeden** atom tlenu, tworząc dwa spolaryzowane wiązania ($\text{C}^{\delta+}-\text{O}^{\delta-}-\text{H}^{\delta+}$). Cząsteczka ma tu dwa główne punkty oddziaływania z wodą: tlen (przyciąga dodatnie wodory wody) oraz wodór (przyciąga ujemne tleny wody).
- W grupie **$-\text{COOH}$** pracują aż **dwa** atomy tlenu przy jednym atomie węgla: jeden połączony podwójnie ($\text{C}=\text{O}$), a drugi tworzący grupę $-\text{OH}$. To podwójnie wzmocniona strefa polarna! Co więcej, tlen karbonylowy ($\text{C}=\text{O}$) dodatkowo wyciąga gęstość elektronową z sąsiedniego wiązania $\text{O}-\text{H}$, dzięki czemu wodór w grupie karboksylowej ma jeszcze silniejszy ładunek $\delta^+$ (i w wodzie może się nawet odłączać jako kation $\text{H}^+$ w procesie dysocjacji słabego kwasu).

Praktyczny efekt tego wzmocnienia zobaczysz natychmiast w tabeli rozpuszczalności: przy czterech atomach węgla alkohol (butan-1-ol) ma już wyraźnie ograniczoną rozpuszczalność w wodzie, natomiast kwas karboksylowy (kwas butanowy) nadal miesza się z wodą bez żadnych ograniczeń!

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
text: 'Obecność wyraźnej polarnej główki i długiego niepolarnego ogona (tzw. budowa **amfifilowa**) to jeden z najbardziej genialnych wynalazków natury i chemii. Kiedy myjesz zatłuszczone ręce **mydłem** (solą kwasu tłuszczowego, np. stearynianem sodu $\text{C}_{17}\text{H}_{35}\text{COONa}$), niepolarne ogony wbijają się w kropelkę tłuszczu, a polarne główki wystają na zewnątrz w stronę wody, tworząc kuliste **micele**, które woda łatwo spłukuje. Dokładnie ta sama zasada trzyma w całości **błony wszystkich Twoich komórek** – budują je fosfolipidy ułożone ogonami do środka, a polarnymi główkami w stronę wody wewnątrz i na zewnątrz komórki!'
```

## Trening analizy: jak wskazywać fragmenty polarne i niepolarne?

### Przykład rozwiązany krok po kroku

```derivation
title: 'Przykład – Analiza kwasu mlekowego i kwasu oleinowego'
intro: 'Przeanalizujmy budowę **kwasu mlekowego** ($\text{CH}_3-\text{CH}(\text{OH})-\text{COOH}$) oraz **kwasu oleinowego** ($\text{CH}_3-(\text{CH}_2)_7-\text{CH}=\text{CH}-(\text{CH}_2)_7-\text{COOH}$). Wskażemy w obu cząsteczkach fragmenty polarne i niepolarne oraz ocenimy, który związek rozpuści się lepiej w wodzie, a który w oleju roślinnym.'
steps:
  - label: 'Krok 1 – Kwas mlekowy: podział na strefy'
    text: 'Rozdzielamy wzór półstrukturalny kwasu mlekowego na fragment niepolarny oraz grupy polarne:'
    eq: '\underbrace{\text{CH}_3-\text{CH}}_{\text{niepolarny }(2\,\text{C})}(\underbrace{\text{OH}}_{\text{polarny}})-\underbrace{\text{COOH}}_{\text{polarny}}'
    note: 'W cząsteczce obecne są dwie silne grupy polarne ($-\text{OH}$ i $-\text{COOH}$) oraz krótki, $2$-węglowy szkielet niepolarny poza grupą karboksylową.'
    op: 'Wyznaczamy stosunek grup polarnych do liczby atomów węgla w kwasie mlekowym'
    why: 'O zachowaniu cząsteczki wobec wody decyduje równowaga między liczbą polarnych biegunów a rozmiarem niepolarnego szkieletu węglowodorowego.'
  - label: 'Krok 2 – Bilans polarności kwasu mlekowego'
    eq: '\text{kwas mlekowy: } \frac{2\text{ grupy polarne}}{3\text{ atomy C}}'
    note: 'Aż $2$ grupy polarne na zaledwie $3$ atomy węgla zapewniają silny charakter hydrofilowy – kwas mlekowy świetnie rozpuszcza się w wodzie (występuje m.in. w jogurcie, maślance i kiszonkach).'
    op: 'Przechodzimy do analizy kwasu oleinowego'
    why: 'Stosujemy dokładnie ten sam schemat podziału: oddzielamy część węglowodorową od grupy funkcyjnej z atomami tlenu.'
  - label: 'Krok 3 – Kwas oleinowy: podział na strefy'
    text: 'Wyróżniamy długi łańcuch węglowodorowy oraz końcową grupę karboksylową:'
    eq: '\underbrace{\text{CH}_3-(\text{CH}_2)_7-\text{CH}=\text{CH}-(\text{CH}_2)_7}_{\text{niepolarny }(17\,\text{C})}-\underbrace{\text{COOH}}_{\text{polarny}}'
    note: 'Wiązanie podwójne $\text{C}=\text{C}$ łączy dwa identyczne atomy węgla ($\Delta E = 0{,}00$), więc należy w całości do fragmentu niepolarnego.'
    op: 'Wyznaczamy stosunek grup polarnych do liczby atomów węgla w kwasie oleinowym'
    why: 'Porównujemy jedną grupę $-\text{COOH}$ z masywnym, $17$-węglowym ogonem hydrofobowym (łącznie $18$ atomów węgla w całej cząsteczce).'
  - label: 'Krok 4 – Bilans polarności kwasu oleinowego'
    eq: '\text{kwas oleinowy: } \frac{1\text{ grupa polarna}}{18\text{ atomów C}}'
    note: 'Olbrzymi łańcuch węglowodorowy całkowicie dominuje nad pojedynczą grupą $-\text{COOH}$ – kwas oleinowy jest głównym składnikiem oliwy z oliwek i świetnie rozpuszcza się w tłuszczach.'
result: '**Kwas mlekowy** ma wyraźny charakter **polarny** i dobrze rozpuszcza się w **wodzie**, natomiast **kwas oleinowy** ma charakter **niepolarny** i dobrze rozpuszcza się w **oleju roślinnym**.'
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
steps:
  - label: 'Krok 1 – Bilans polarności heksan-1-olu'
    text: 'Zestawiamy liczbę grup hydroksylowych z długością szkieletu węglowego heksan-1-olu:'
    eq: '\text{heksan-1-ol } (\text{C}_6\text{H}_{13}\text{OH}): \quad \frac{1\text{ grupa } (-\text{OH})}{6\text{ atomów C}}'
    note: 'Na $6$-węglowy łańcuch hydrofobowy przypada tylko jedna grupa polarna $-\text{OH}$, więc przeważa charakter niepolarny.'
    op: 'Porównujemy z budową glukozy o tej samej liczbie atomów węgla'
    why: 'Taka sama liczba atomów węgla ($6$) pozwala bezpośrednio porównać wpływ liczby grup polarnych na rozpuszczalność w wodzie.'
  - label: 'Krok 2 – Bilans polarności glukozy'
    text: 'W cząsteczce glukozy niemal przy każdym atomie węgla znajduje się grupa hydroksylowa (oraz dodatkowy atom tlenu w pierścieniu):'
    eq: '\text{glukoza } (\text{C}_6\text{H}_{12}\text{O}_6): \quad \frac{5\text{ grup } (-\text{OH})}{6\text{ atomów C}}'
    note: 'Pięć grup $-\text{OH}$ tworzy gęstą „otoczkę” polarnych biegunów $\delta^+$ i $\delta^-$, która bez trudu przeważa nad szkieletem węglowym.'
    op: 'Porównujemy iloraz rozpuszczalności obu substancji w $100\text{ g}$ wody'
    why: 'Zestawienie danych doświadczalnych potwierdza, jak gwałtownie rośnie hydrofilowość po dodaniu kolejnych grup $-\text{OH}$.'
  - label: 'Krok 3 – Skala różnicy rozpuszczalności'
    eq: '\frac{91\text{ g}}{0{,}59\text{ g}} \approx 154'
result: 'Mimo identycznej liczby atomów węgla ($6$), **heksan-1-ol** ma tylko **jedną** grupę $-\text{OH}$ (dominuje charakter hydrofobowy), natomiast **glukoza** ma aż **$5$ grup hydroksylowych ($-\text{OH}$)** i dodatkowy atom tlenu w pierścieniu, co nadaje jej silny charakter hydrofilowy i ponad $150$-krotnie większą rozpuszczalność w wodzie.'
```

```reveal
title: 'Zadanie 2: Płyn chłodniczy kontra wosk świeczki'
prompt: 'Porównaj dwie substancje: **etano-1,2-diol** ($\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$, składnik płynów do chłodnic samochodowych) oraz **kwas palmitynowy** ($\text{C}_{15}\text{H}_{31}\text{COOH}$). Wskaż w obu cząsteczkach fragmenty polarne i niepolarne oraz wyjaśnij, dlaczego płyn chłodniczy na bazie etano-1,2-diolu miesza się z wodą w każdym stosunku, a kwas palmitynowy nie.'
hint: 'Porównaj stosunek liczby atomów węgla w szkielecie niepolarnym do liczby grup polarnych w obu związkach.'
steps:
  - label: 'Krok 1 – Fragmenty polarne i niepolarne etano-1,2-diolu'
    text: 'Rozdzielamy cząsteczkę etano-1,2-diolu na krótki szkielet węglowy i dwie końcowe grupy hydroksylowe:'
    eq: '\underbrace{\text{HO}}_{\text{polarny}}-\underbrace{\text{CH}_2-\text{CH}_2}_{\text{niepolarny }(2\,\text{C})}-\underbrace{\text{OH}}_{\text{polarny}}'
    note: 'Na zaledwie $2$ atomy węgla przypadają aż $2$ polarne grupy $-\text{OH}$ (po jednej na każdy atom $\text{C}$).'
    op: 'Przechodzimy do podziału cząsteczki kwasu palmitynowego'
    why: 'W etano-1,2-diolu polarne bieguny całkowicie dominują, co tłumaczy jego nieograniczoną mieszalność z wodą; sprawdzamy, jak wypada ten bilans w kwasie palmitynowym.'
  - label: 'Krok 2 – Fragmenty polarne i niepolarne kwasu palmitynowego'
    text: 'Wskazujemy długi łańcuch węglowodorowy oraz końcową grupę karboksylową:'
    eq: '\underbrace{\text{C}_{15}\text{H}_{31}}_{\text{niepolarny }(15\,\text{C})}-\underbrace{\text{COOH}}_{\text{polarny}}'
    note: 'Silnie polarna grupa $-\text{COOH}$ przegrywa z potężnym, $15$-węglowym ogonem hydrofobowym ($16$ atomów $\text{C}$ łącznie).'
result: 'W **etano-1,2-diolu** dwie polarne grupy $-\text{OH}$ z łatwością dominują nad $2$-węglowym fragmentem niepolarnym ($-\text{CH}_2-\text{CH}_2-$), więc ciecz ma silny charakter **hydrofilowy** i miesza się z wodą w każdym stosunku. W **kwasie palmitynowym** $15$-węglowy łańcuch niepolarny ($-\text{C}_{15}\text{H}_{31}$) przytłacza jedną grupę $-\text{COOH}$, nadając cząsteczce charakter **hydrofobowy** (nierozpuszczalny w wodzie).'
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
- **Polarny (hydrofilowy)** fragment cząsteczki tworzą przede wszystkim grupy z bardzo elektroujemnym tlenem ($E_{\text{O}} = 3{,}44$) – w szczególności **grupa hydroksylowa ($-\text{OH}$)** i jeszcze silniej polarna **grupa karboksylowa ($-\text{COOH}$)**, w których powstają wyraźne bieguny $\delta^-$ i $\delta^+$.
- Wiązanie podwójne $\text{C}=\text{C}$ również ma $\Delta E = 0{,}00$ i **pozostaje fragmentem niepolarnym**.
- O charakterze całej cząsteczki decyduje **bilans (przeciąganie liny)**: krótkie alkohole (metanol, etanol, propan-1-ol) i krótkie kwasy (do butanowego) mieszają się z wodą bez ograniczeń, natomiast długie ogony (heksan-1-ol, kwas stearynowy) sprawiają, że dominuje charakter hydrofobowy.
- Nawet cząsteczka z dłuższym szkieletem może być świetnie rozpuszczalna w wodzie, jeśli ma **wiele grup polarnych** – tak jak glukoza ($5$ grup $-\text{OH}$ na $6$ atomów węgla).
