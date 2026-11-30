---
title: "Skąd się biorą temperatury wrzenia, zapach i lepkość związków organicznych?"
requirements: ["IV.4", "IV.7", "IV.8"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz mechanizm powstawania wiązania wodorowego (mostka wodorowego) w alkoholach i kwasach karboksylowych oraz jego wpływ na temperaturę wrzenia i lepkość,'
  - 'wytłumaczysz działanie sił van der Waalsa (dyspersyjnych) i zmianę stanu skupienia w szeregu homologicznym alkanów od metanu przez heksan po parafinę,'
  - 'porównasz temperatury wrzenia związków z różnych klas (alkanów, estrów, alkoholi, kwasów karboksylowych) o zbliżonych masach cząsteczkowych,'
  - 'powiążesz siłę oddziaływań międzycząsteczkowych z lotnością i wyczuwalnością zapachu substancji organicznych.'
keywords: [wiązanie wodorowe, mostek wodorowy, siły van der Waalsa, siły dyspersyjne, temperatura wrzenia, lepkość, lotność, zapach]
---

## Zagadka trzech sąsiadów: gaz, płyn do dezynfekcji i gęsty syrop

Postaw obok siebie trzy zupełnie zwyczajne substancje organiczne zbudowane z niewielkich cząsteczek:

- **etan** ($\text{C}_2\text{H}_6$, masa $30\text{ u}$) – w temperaturze pokojowej jest niewidzialnym **gazem**, który skrapla się dopiero przy mrozie **$-89^\circ\text{C}$**,
- **etanol** ($\text{C}_2\text{H}_5\text{OH}$, masa $46\text{ u}$) – wystarczyło włożyć między węgiel a jeden wodór pojedynczy atom tlenu, a substancja stała się ruchliwą **cieczą** wrzącą dopiero w **$+78^\circ\text{C}$** (skok aż o $167^\circ\text{C}$!),
- **glicerol** ($\text{HOCH}_2-\text{CH(OH)}-\text{CH}_2\text{OH}$, masa $92\text{ u}$) – ma trzy grupy $-\text{OH}$, przelewa się powoli jak gęsty, **lepki syrop** i wrze dopiero w oszałamiających **$+290^\circ\text{C}$**!

Możesz pomyśleć: „A może etanol wrze wyżej niż etan po prostu dlatego, że jego cząsteczka jest cięższa ($46\text{ u}$ zamiast $30\text{ u}$)?”. To bardzo rozsądna hipoteza – sprawdźmy ją natychmiast na twardym teście!

Istnieje związek o **dokładnie tym samym wzorze sumarycznym** ($\text{C}_2\text{H}_6\text{O}$) i **dokładnie tej samej masie** ($46\text{ u}$) co etanol – jego izomer zwany **eterem dimetylowym** ($\text{CH}_3-\text{O}-\text{CH}_3$). Różnica polega wyłącznie na tym, że w eterze atom tlenu siedzi w środku między dwoma węglami, więc żaden wodór nie jest połączony z tlenem. Jaka jest jego temperatura wrzenia? Zaledwie **$-24^\circ\text{C}$** – w temperaturze pokojowej to **gaz**!

Ta sama masa ($46\text{ u}$), te same atomy, a różnica temperatury wrzenia wynosi ponad **$100^\circ\text{C}$** ($-24^\circ\text{C}$ kontra $+78^\circ\text{C}$)! Oznacza to, że między cząsteczkami etanolu i glicerolu działa jakaś potężna siła klejąca, której całkowicie brakuje w etanie i eterze dimetylowym. Zobaczmy, co to za klej.

## Głębokie „dlaczego?”: jak działa wiązanie wodorowe (mostek wodorowy)?

Najpierw pamiętaj o fundamentalnej zasadzie fizyki zmian stanu skupienia: **gdy ciecz paruje lub wrze, NIE rozrywamy wiązań kowalencyjnych wewnątrz cząsteczek!** Para nad wrzącym etanolem to wciąż całe cząsteczki $\text{C}_2\text{H}_5\text{OH}$, a nie chmura osobnych atomów węgla, wodoru i tlenu. Aby ciecz zamieniła się w gaz, musimy dostarczyć tyle energii cieplnej, by pokonać **oddziaływania międzycząsteczkowe** – czyli oderwać całe sąsiednie cząsteczki jedną od drugiej.

```scene
model: chemia/wiazania-wodorowe-i-wrzenie
title: 'Co trzyma cząsteczki cieczy razem?'
caption: 'Rysunek jest płaski i umowny: atomów wodoru przy węglu nie rysujemy, cząsteczek jest tylko kilka, a w gazie byłyby od siebie dużo dalej.'
height: 470
params: { substancja: etanol, temperatura: 20 }
controls:
  - id: substancja
    label: Substancja
    type: choice
    value: etanol
    options: [{ value: etan, label: etan }, { value: eter, label: eter dimetylowy }, { value: etanol, label: etanol }, { value: ester, label: mrówczan metylu }, { value: propanol, label: propan-1-ol }, { value: kwas, label: kwas octowy }, { value: glicerol, label: glicerol }]
  - { id: temperatura, label: Temperatura, type: slider, min: -100, max: 300, step: 2, value: 20, unit: '°C' }
  - { id: ladunki, label: 'Pokaż δ⁺ i δ⁻', type: toggle, value: false }
steps:
  - title: Etanol w 20 °C
    text: 'Sześć cząsteczek etanolu leży ciasno – to ciecz. Kropkowane linie łączą wodór grupy $-\text{OH}$ jednej cząsteczki z tlenem sąsiedniej.'
    state: { substancja: etanol, temperatura: 20, ladunki: false }
  - title: Plus przyciąga minus
    text: 'Tlen ściąga elektrony wiązania $\text{O}-\text{H}$: sam ma $\delta^-$, a „odsłonięty” wodór $\delta^+$. Ten wodór przyciąga wolną parę elektronową tlenu z sąsiedniej cząsteczki.'
    state: { substancja: etanol, temperatura: 20, ladunki: true }
    focus: grupa-oh
  - title: Wrzenie
    text: 'Powyżej $78^\circ\text{C}$ ruch cieplny zrywa mostki i cząsteczki się rozlatują. Policz atomy w dowolnej z nich: **żadna cząsteczka się nie rozpadła**.'
    state: { substancja: etanol, temperatura: 90, ladunki: false }
  - title: Ten sam skład, inny układ
    text: 'Eter dimetylowy ma tę samą masę ($46\text{ u}$), ale żaden wodór nie jest związany z tlenem. Mostków nie ma – w $20^\circ\text{C}$ to gaz.'
    state: { substancja: eter, temperatura: 20, ladunki: false }
  - title: Dwa mostki naraz
    text: 'Dwie cząsteczki kwasu octowego ustawiają się naprzeciw siebie: wodór każdej trafia na tlen $\text{C}=\text{O}$ drugiej. Taka para to **dimer**.'
    state: { substancja: kwas, temperatura: 20, ladunki: false }
  - title: Trzy grupy –OH
    text: 'Każda cząsteczka glicerolu trzyma sąsiadki w trzech miejscach naraz. Policz mostki na rysunku i porównaj z etanolem.'
    state: { substancja: glicerol, temperatura: 20, ladunki: false }
  - title: Twoja kolej
    text: 'Trzy substancje o masie $60\text{ u}$: mrówczan metylu, propan-1-ol i kwas octowy. Ustaw $50^\circ\text{C}$ i sprawdź, która jest już gazem. Dlaczego właśnie ta?'
    state: { substancja: propanol, temperatura: 50, ladunki: false }
parts:
  - id: czasteczka
    name: Cząsteczka
    text: 'Szara kulka to atom węgla razem ze swoimi atomami wodoru (nie są narysowane), czerwona – tlen, mała jasna – atom wodoru związany z tlenem. Pełne kreski to wiązania kowalencyjne: nie zrywają się ani podczas parowania, ani wrzenia.'
  - id: grupa-oh
    name: Grupa O–H
    text: 'Tlen mocno ściąga wspólną parę elektronów ($\Delta E = 1{,}24$): przy tlenie jest $\delta^-$, przy wodorze $\delta^+$. Tylko taki „odsłonięty” wodór może utworzyć mostek.'
  - id: wiazanie-wodorowe
    name: Wiązanie wodorowe
    text: 'Kropkowana linia: przyciąganie między wodorem $\delta^+$ z grupy $\text{O}-\text{H}$ a wolną parą elektronową tlenu $\delta^-$ **sąsiedniej** cząsteczki. Dużo słabsze od wiązania kowalencyjnego, ale ok. 10 razy silniejsze od zwykłych oddziaływań między cząsteczkami niepolarnymi.'
  - id: termometr
    name: Temperatura i punkt wrzenia
    text: 'Limonkowa kreska to temperatura wrzenia wybranej substancji. Im mocniej cząsteczki trzymają się nawzajem, tym dalej w prawo leży.'
  - id: odczyty
    name: Odczyty
    text: 'Masa cząsteczkowa policzona z atomów, liczba wiązań $\text{O}-\text{H}$ w jednej cząsteczce i liczba mostków wodorowych widocznych na rysunku.'
```

W alkoholach i kwasach karboksylowych występuje wiązanie $\text{O}-\text{H}$. Ponieważ tlen ma bardzo wysoką elektroujemność ($3{,}44$), a wodór niską ($2{,}20$), chmura elektronowa w wiązaniu $\text{O}-\text{H}$ jest drastycznie przesunięta na stronę tlenu ($\Delta E = 1{,}24$). Co z tego wynika dla atomu wodoru?

Atom wodoru ma w ogóle tylko jeden elektron – gdy tlen zabiera go niemal w całości ku sobie, maleńkie dodatnie jądro wodoru (pojedynczy proton!) zostaje mocno „odsłonięte” i niesie silny ładunek dodatni $\delta^+$. Ten skoncentrowany biegun $\delta^+$ z ogromną siłą przyciąga elektrostatycznie **wolną parę elektronową** na ujemnym atomie tlenu ($\delta^-$) z *sąsiedniej* cząsteczki!

Tak właśnie powstaje **wiązanie wodorowe** (zwane też **mostkiem wodorowym**). Zaznaczamy je linią kropkowaną (`...`), żeby odróżnić je od wiązania kowalencyjnego (`-`) wewnątrz cząsteczki:

```text
  WIAZANIE WODOROWE W ETANOLU               ETER DIMETYLOWY (brak grupy -OH!)

                (delta+)    (delta-)
  CH3 - CH2 - O - H ........ :O - H              H3C - O - CH3
           (delta-)           |
                             CH2 - CH3      Brak wodoru przy tlenie ->
                                            brak wiazan wodorowych miedzy
  (1 "rzep" -OH na czasteczke ->            czasteczkami eteru!
   wrze w +78 st. C, CIECZ)                 Wrze juz w -24 st. C (GAZ)!


  PODWOJNY MOSTEK W KWASIE OCTOWYM (dimer z 2 wiazaniami wodorowymi!)

                O ..... H - O
              //              \
     CH3 - C                    C - CH3
              \              //
                O - H ..... O
```

```callout
kind: definicja
title: Wiązanie wodorowe (mostek wodorowy)
text: '**Wiązanie wodorowe** to silne oddziaływanie elektrostatyczne między atomem wodoru ($\delta^+$) połączonym kowalencyjnie z bardzo elektroujemnym atomem (w związkach organicznych najczęściej z tlenem $\text{O}$ lub azotem $\text{N}$) a wolną parą elektronową takiego elektroujemnego atomu ($\delta^-$) z sąsiedniej cząsteczki. Wiązanie wodorowe jest kilkanaście razy słabsze od wiązania kowalencyjnego, ale ok. **$10$ razy silniejsze** od zwykłych oddziaływań między niepolarnymi cząsteczkami.'
```

Teraz zagadka glicerolu i kwasów karboksylowych staje się całkowicie przejrzysta!

- **Etanol** ma **jedną** grupę $-\text{OH}$ – jego cząsteczki sczepiają się jak łańcuszek połączony pojedynczymi rzepami ($T_{\text{wrz}} = +78^\circ\text{C}$).
- **Etano-1,2-diol (glikol)** ma **dwie** grupy $-\text{OH}$ – każda cząsteczka chwyta sąsiadki w dwóch miejscach ($T_{\text{wrz}} = +197^\circ\text{C}$).
- **Glicerol** ($\text{C}_3\text{H}_5(\text{OH})_3$) ma aż **trzy** grupy $-\text{OH}$ – tworzy gęstą, trójwymiarową sieć mostków wodorowych! Oderwanie cząsteczki glicerolu z takiej sieci wymaga ogromnej energii cieplnej ($T_{\text{wrz}} = +290^\circ\text{C}$).

A co z **estrami** i **kwasami karboksylowymi**? W grupie karboksylowej ($-\text{COOH}$) cząsteczka ma jednocześnie idealnego „dawcę” wodoru ($-\text{OH}$) oraz drugi tlen karbonylowy ($=\text{O}$) z wolnymi parami elektronowymi. Dzięki temu dwie cząsteczki kwasu octowego ustawiają się naprzeciw siebie i spinają jak dwa magnesy aż **podwójnym mostkiem wodorowym**, tworząc trwałą parę zwaną **dimerem** (część takich par utrzymuje się nawet tuż po przejściu w parę!). Zobacz niesamowity pojedynek trzech substancji o **dokładnie takiej samej masie cząsteczkowej $60\text{ u}$**:

| Związek | Klasa | Wzór półstrukturalny | Masa | Wiązania wodorowe między własnymi cząsteczkami? | $T_{\text{wrz}}$ |
| :--- | :--- | :--- | :---: | :--- | :---: |
| Mrówczan metylu (metanian metylu) | Ester | $\text{HCOOCH}_3$ | $60\text{ u}$ | **NIE** (brak wiązania $\text{O}-\text{H}$!) | $+32^\circ\text{C}$ |
| Propan-1-ol | Alkohol | $\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$ | $60\text{ u}$ | **TAK** (pojedyncze mostki z grupy $-\text{OH}$) | $+97^\circ\text{C}$ |
| Kwas octowy | Kwas karboksylowy | $\text{CH}_3\text{COOH}$ | $60\text{ u}$ | **TAK, PODWÓJNE!** (pary cząsteczek – dimery – spięte $2$ mostkami) | $+118^\circ\text{C}$ |

Zobacz, jak potężne jest to narzędzie: znając samą **klasę związku** i jego grupę funkcyjną, potrafisz z góry przewidzieć hierarchię temperatur wrzenia związków o zbliżonej masie:

$$
\text{alkany} < \text{estry} < \text{alkohole} < \text{kwasy karboksylowe} < \text{alkohole wielowodorotlenowe (np. glicerol)}
$$

## Drugie „dlaczego?”: co trzyma razem niepolarny heksan i stałą parafinę?

Mamy jeszcze jedną fascynującą zagadkę. Skoro **alkany** są całkowicie niepolarne i nie tworzą żadnych wiązań wodorowych, to dlaczego w temperaturze pokojowej:

- **metan** ($\text{CH}_4$, $16\text{ u}$) i **etan** ($\text{C}_2\text{H}_6$, $30\text{ u}$) są **gazami**,
- **heksan** ($\text{C}_6\text{H}_{14}$, $86\text{ u}$) jest **cieczą** ($T_{\text{wrz}} = +69^\circ\text{C}$),
- a **parafina** (mieszanina długich alkanów ok. $\text{C}_{20}-\text{C}_{30}$) jest **ciałem stałym**, z którego odlewamy świeczki?

Skąd bierze się przyciąganie między całkowicie niepolarnymi cząsteczkami?

Odpowiedź tkwi w naturze chmury elektronowej. Elektrony w cząsteczce nie stoją nieruchomo – są w nieustannym ruchu. Wyobraź sobie wodę w wannie, która lekko faluje: chociaż średnio po obu stronach jest jej dokładnie tyle samo, w konkretnym ułamku sekundy po lewej stronie może się przypadkiem zebrać odrobina więcej elektronów niż po prawej!

Na ten ułamek sekundy niepolarna cząsteczka staje się **chwilowym dipolem** ($\delta^-$ po jednej stronie, $\delta^+$ po drugiej). Ten chwilowy nadmiar ładunku natychmiast odpycha elektrony w sąsiedniej cząsteczce, wywołując w niej **dipol indukowany** – i przez ułamek sekundy obie cząsteczki się przyciągają! Po chwili chmura przesuwa się w inną stronę, ale znów synchronizuje się z sąsiadką. Te słabe, wszechobecne przyciągania nazywamy **siłami dyspersyjnymi** (głównym rodzajem **sił van der Waalsa**).

```steps
title: Dlaczego metan to gaz, heksan to ciecz, a parafina to ciało stałe?
steps:
  - icon: '💨'
    title: 'Metan (CH₄) i etan (C₂H₆): malutkie cząsteczki'
    text: 'Mała liczba elektronów i maleńka powierzchnia styku sprawiają, że chwilowe dipole są skrajnie słabe. Nawet w temperaturze $-100^\circ\text{C}$ ruch cieplny bez trudu rozrzuca cząsteczki – metan ($-162^\circ\text{C}$) i etan ($-89^\circ\text{C}$) są gazami.'
  - icon: '🔥'
    title: 'Butan (C₄H₁₀): tuż na granicy'
    text: 'Przy $4$ atomach węgla siły dyspersyjne rosną na tyle, że temperatura wrzenia dochodzi do $-0{,}5^\circ\text{C}$. Wystarczy lekkie zwiększenie ciśnienia, by butan w zapalniczce stał się przejrzystą cieczą.'
  - icon: '🧪'
    title: 'Pentan (C₅H₁₂) i heksan (C₆H₁₄): ciecze w temperaturze pokojowej'
    text: 'Dłuższe łańcuchy mają znacznie więcej ruchliwych elektronów i dotykają się na większej powierzchni. Pentan wrze w $+36^\circ\text{C}$, heksan w $+69^\circ\text{C}$, a oktan (składnik benzyny) aż w $+126^\circ\text{C}$.'
  - icon: '🕯️'
    title: 'Parafina (C₂₀–C₃₀): setki punktów styku = ciało stałe!'
    text: 'Pojedyncze przyciąganie na jednym fragmencie $-\text{CH}_2-$ jest mikroskopijne, ale w dwudziestowęglowym łańcuchu takie słabe przyciągania sumują się na całej długości jak długi pasek rzepu! Razem są tak mocne, że cząsteczki nieruchomieją w temperaturze pokojowej – powstaje stały wosk parafinowy.'
  - icon: '⚽'
    title: 'Bonus dla dociekliwych: kształt też ma znaczenie!'
    text: 'Porównaj dwa izomery $\text{C}_5\text{H}_{12}$: prosty **pentan** wrze w $+36^\circ\text{C}$, a silnie rozgałęziony, „kulisty” **2,2-dimetylopropan** wrze już w $+9{,}5^\circ\text{C}$! Dlaczego? Dwa długie pręty stykają się całą długością, a dwie kulki dotykają się tylko w jednym punkcie – stąd słabsze siły van der Waalsa!'
done: 'Siły van der Waalsa rosną wraz ze wzrostem masy cząsteczkowej (długości łańcucha) oraz powierzchni styku między cząsteczkami.'
```

Obejrzyj izomery z ostatniego kroku jako modele – obracaj je i porównaj kształty.

```scene
model: chemia/wzory-i-izomery-wegla
title: 'Trzy izomery pentanu: pręt, widełki i kulka'
caption: 'Wszystkie trzy mają wzór $\text{C}_5\text{H}_{12}$ i tę samą masę. Kliknij miniaturę, żeby zmienić izomer. Wielkość kulek jest umowna.'
height: 480
params: { widok: izomery, wzor: C5H12 }
controls:
  - id: zapis
    label: Zapis
    type: choice
    value: model
    options: [{ value: model, label: model 3D }, { value: strukturalny, label: strukturalny }, { value: polstrukturalny, label: półstrukturalny }, { value: szkieletowy, label: szkieletowy }]
  - { id: obrot, label: Obróć model, type: slider, min: 0, max: 360, step: 15, value: 0, unit: '°' }
steps:
  - title: Pentan
    text: 'Długa, wyciągnięta cząsteczka. Dwie takie cząsteczki mogą przylegać do siebie na całej długości – dużo punktów styku, wrze w $+36^\circ\text{C}$.'
    state: { nr: 1, zapis: model, obrot: 0 }
  - title: 2-metylobutan
    text: 'Jedna gałązka skraca cząsteczkę i odsuwa sąsiadki. Temperatura wrzenia spada do $+28^\circ\text{C}$.'
    state: { nr: 2, zapis: model, obrot: 0 }
  - title: 2,2-dimetylopropan
    text: 'Środkowy węgiel i cztery grupy $-\text{CH}_3$ dookoła – prawie kulka. Dwie kulki stykają się w jednym miejscu: najsłabsze siły dyspersyjne, wrze już w $+9{,}5^\circ\text{C}$.'
    state: { nr: 3, zapis: model, obrot: 0 }
  - title: Obróć kulkę
    text: 'Z każdej strony wygląda podobnie. Porównaj z pentanem, który z boku jest długi, a „od czoła” wąski.'
    state: { nr: 3, zapis: model, obrot: 90 }
  - title: Twoja kolej
    text: 'Przełącz na wzory szkieletowe. Czy z samego kształtu zygzaka umiesz przewidzieć, który izomer wrze najniżej?'
    state: { nr: 1, zapis: szkieletowy, obrot: 0 }
parts:
  - id: atom-c
    name: Atomy węgla
    text: 'Węgiel tworzy zawsze **4 wiązania**. W modelu to grafitowe kulki, we wzorze szkieletowym – każdy koniec kreski i każde załamanie.'
  - id: atom-h
    name: Atomy wodoru
    text: 'Wodór tworzy **1 wiązanie**. We wzorze półstrukturalnym jest zwinięty w grupy $\text{CH}_3$, $\text{CH}_2$, $\text{CH}$, a we wzorze szkieletowym przy węglu nie rysuje się go wcale.'
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: 'Podaje tylko, ile jest atomów każdego pierwiastka. Nie mówi nic o tym, jak są połączone – dlatego ten sam wzór sumaryczny może mieć kilka izomerów.'
  - id: nazwa
    name: Nazwa i klasa związku
    text: 'Nazwa systematyczna jednoznacznie opisuje kolejność połączeń atomów. Dwa rysunki o tej samej nazwie to ta sama cząsteczka.'
  - id: izomery
    name: Pasek izomerów
    text: 'Każda miniatura to inny izomer konstytucyjny – ten sam wzór sumaryczny, inna kolejność połączeń. Kliknij miniaturę, żeby obejrzeć izomer w dużym polu.'
```

## Lepkość i zapach: makroskopowy portret sił międzycząsteczkowych

Te same dwa mechanizmy – **wiązania wodorowe** i **siły van der Waalsa** – wyjaśniają dwie kolejne cechy, które wyczuwasz zmysłami każdego dnia: **lepkość** i **zapach**.

### Skąd bierze się lepkość?

**Lepkość** to wewnętrzne tarcie cieczy – opór, jaki stawiają cząsteczki, gdy jedna warstwa cieczy próbuje ześlizgnąć się po drugiej.

- Przechyl probówkę z heksanem albo etanolem: ciecz przelewa się błyskawicznie, bo pojedyncze cząsteczki łatwo mijają się ze sobą.
- Przechyl probówkę z **glicerolem**: płynie powoli, ciągnie się w grubą strugę. Powód jest prosty – każda cząsteczka glicerolu trzyma sąsiadki aż **trzema mostkami wodorowymi** naraz! Zanim jedna cząsteczka przesunie się dalej, musi rozerwać kilka wiązań i natychmiast zahacza o kolejne.
- Podobnie zachowują się ciężkie oleje roślinne i silnikowe – nie mają wiązań wodorowych, ale ich bardzo długie łańcuchy węglowodorowe plączą się ze sobą i sklejają silnymi sumarycznymi siłami van der Waalsa.

### Dlaczego czujemy zapach benzyny i owocowych estrów, ale nie czujemy wosku?

Aby Twój nos wyczuł zapach jakiejkolwiek substancji, jej pojedyncze cząsteczki muszą **oderwać się od cieczy lub ciała stałego (wyparować)**, unieść się w powietrzu i dotrzeć do receptorów węchowych w jamie nosowej. Łatwość przechodzenia substancji w parę nazywamy **lotnością** – a lotność jest tym większa, im **słabsze** są siły międzycząsteczkowe i im **niższa** temperatura wrzenia.

- **Benzyna** (mieszanina lekkich alkanów ok. $\text{C}_5-\text{C}_8$) oraz **małe estry** (np. octan etylu – owocowy zapach, typowy dla zmywacza do paznokci, $T_{\text{wrz}} = 77^\circ\text{C}$, czy octan izopentylu – aromat gruszek i bananów) **nie tworzą wiązań wodorowych** między własnymi cząsteczkami i mają umiarkowane masy. Ich cząsteczki bez trudu odrywają się od powierzchni cieczy i wypełniają powietrze – stąd natychmiastowy, intensywny zapach!
- **Stały wosk parafinowy** ($\text{C}_{20}-\text{C}_{30}$) albo **kwas stearynowy** ($\text{C}_{18}$) mają tak wielkie siły van der Waalsa, że w temperaturze pokojowej niemal żadna cząsteczka nie ma energii, by oderwać się w powietrze. Skoro cząsteczki nie dolatują do receptorów w nosie, stały wosk jest **praktycznie bezwonny** (dopiero po roztopieniu świeczki wysoka temperatura wyrywa część cząsteczek i pojawia się lekki zapach!).

```callout
kind: ciekawostka
title: Dlaczego ocet czuć z daleka, a krem z kwasem stearynowym nie pachnie kwasem?
text: 'Kwas octowy ($\text{CH}_3\text{COOH}$, $2$ atomy $\text{C}$) mimo wiązań wodorowych ma na tyle małą cząsteczkę, że w temperaturze pokojowej spora część jego cząsteczek paruje i dociera do nosa jako ostry zapach octu. Natomiast kwas stearynowy ($\text{C}_{17}\text{H}_{35}\text{COOH}$, $18$ atomów $\text{C}$) łączy wiązania wodorowe grupy $-\text{COOH}$ z ogromnymi siłami van der Waalsa $17$-węglowego łańcucha – jego lotność w $20^\circ\text{C}$ jest bliska zeru, więc nie pachnie wcale!'
```

## Sprawdź swoje wyczucie fizykochemiczne

```order
task: 'Ułóż poniższe substancje w kolejności od NAJNIŻSZEJ do NAJWYŻSZEJ temperatury wrzenia.'
items:
  - 'Metan CH₄ (16 u, niepolarny – bardzo słabe siły van der Waalsa)'
  - 'Etan C₂H₆ (30 u, niepolarny – nieco większe siły van der Waalsa)'
  - 'Eter dimetylowy CH₃–O–CH₃ (46 u, brak wiązania O–H – brak wiązań wodorowych)'
  - 'Etanol C₂H₅OH (46 u, 1 grupa –OH – wiązania wodorowe)'
  - 'Glicerol C₃H₅(OH)₃ (92 u, 3 grupy –OH – gęsta sieć wiązań wodorowych)'
```

```reveal
title: 'Zadanie 1: Ten sam wzór sumaryczny, 87 stopni różnicy!'
prompt: '**Octan etylu** ($\text{CH}_3\text{COOCH}_2\text{CH}_3$) i **kwas butanowy** ($\text{CH}_3\text{CH}_2\text{CH}_2\text{COOH}$) są izomerami – oba mają dokładnie ten sam wzór sumaryczny $\text{C}_4\text{H}_8\text{O}_2$ i tę samą masę cząsteczkową ($88\text{ u}$). Mimo to octan etylu wrze już w $+77^\circ\text{C}$ i ma intensywny, słodkawy zapach zmywacza, natomiast kwas butanowy wrze dopiero w $+164^\circ\text{C}$. Wyjaśnij tę ogromną różnicę na poziomie wiązań międzycząsteczkowych.'
hint: 'Sprawdź, w którym z tych dwóch związków atom wodoru jest połączony bezpośrednio z atomem tlenu ($\text{O}-\text{H}$), a w którym nie.'
answer: 'Kluczowa różnica dotyczy **wiązań wodorowych**. W cząsteczce **kwasu butanowego** jest grupa karboksylowa ($-\text{COOH}$) zawierająca silnie spolaryzowane wiązanie $\text{O}-\text{H}$: cząsteczki kwasu łączą się ze sobą w mocne pary (dimery) za pomocą dwóch wiązań wodorowych, co wymaga dostarczenia dużo energii cieplnej do wrzenia ($+164^\circ\text{C}$). W **octanie etylu** (estrze) żaden atom wodoru nie jest połączony z tlenem (wszystkie wodory siedzą przy węglach!), więc między cząsteczkami estru **nie powstają wiązania wodorowe** – stąd niska temperatura wrzenia ($+77^\circ\text{C}$) i wysoka lotność wyczuwalna jako mocny zapach.'
```

```reveal
title: 'Zadanie 2: Glicerol jako składnik kremów do rąk'
prompt: 'Glicerol (gliceryna) jest jednym z najpopularniejszych składników nawilżających w kremach do rąk, a jednocześnie jest gęstą, lepką cieczą o temperaturze wrzenia $+290^\circ\text{C}$. Jak jedna cecha budowy cząsteczki glicerolu wyjaśnia jednocześnie jego wysoką lepkość, wysoką temperaturę wrzenia oraz zdolność do silnego wiązania (zatrzymywania) wody na skórze?'
hint: 'Policz grupy hydroksylowe w cząsteczce $\text{HOCH}_2-\text{CH(OH)}-\text{CH}_2\text{OH}$ i pomyśl, z czym mogą tworzyć wiązania wodorowe.'
answer: 'Wszystkie trzy właściwości wynikają z obecności aż **trzech grup hydroksylowych ($-\text{OH}$)** w niewielkiej, trójwęglowej cząsteczce glicerolu. Po pierwsze, w czystym glicerolu te trzy grupy tworzą gęstą sieć **wiązań wodorowych** między sąsiednimi cząsteczkami – stąd bardzo wysoka temperatura wrzenia ($+290^\circ\text{C}$) i trudność ześlizgiwania się warstw cieczy (duża **lepkość**). Po drugie, w kontakcie z wilgocią te same trzy grupy $-\text{OH}$ bardzo silnie wiążą wodorowo cząsteczki wody ($\text{H}_2\text{O}$), zatrzymując ją w naskórku.'
```

## Sprawdź się

```quiz
title: Wiązania wodorowe, siły van der Waalsa i właściwości – quiz
questions:
  - question: 'Etanol ($\text{C}_2\text{H}_5\text{OH}$) i eter dimetylowy ($\text{CH}_3-\text{O}-\text{CH}_3$) mają identyczną masę cząsteczkową ($46\text{ u}$). Dlaczego etanol wrze w $+78^\circ\text{C}$, a eter dimetylowy w $-24^\circ\text{C}$?'
    options:
      - text: 'Cząsteczki etanolu mają wiązanie $\text{O}-\text{H}$ i tworzą między sobą silne wiązania wodorowe, natomiast cząsteczki eteru dimetylowego nie mają wodoru przyłączonego do tlenu, więc nie tworzą między sobą wiązań wodorowych.'
        correct: true
      - text: 'Podczas wrzenia etanolu trzeba rozerwać wiązania kowalencyjne $\text{C}-\text{C}$, a w eterze nie ma wiązania $\text{C}-\text{C}$.'
        feedback: 'Podczas wrzenia (zmiany stanu skupienia) w żadnej z tych substancji NIE zrywają się wiązania kowalencyjne wewnątrz cząsteczek! Zrywają się wyłącznie oddziaływania międzycząsteczkowe.'
      - text: 'Atom tlenu w etanolu ma większą elektroujemność niż atom tlenu w eterze dimetylowym.'
        feedback: 'Elektroujemność tlenu jest stała ($3{,}44$). Różnica polega na tym, z jakimi atomami tlen jest połączony (w etanolu z $\text{H}$, w eterze tylko z dwoma atomami $\text{C}$).'
    explanation: 'O obecności wiązań wodorowych w czystej substancji decyduje to, czy atom wodoru jest przyłączony bezpośrednio do silnie elektroujemnego atomu (jak $\text{O}$ w grupie $-\text{OH}$).'
  - question: 'Dlaczego w temperaturze pokojowej heksan ($\text{C}_6\text{H}_{14}$) jest cieczą, a parafina ($\text{C}_{20}-\text{C}_{30}$) ciałem stałym, mimo że oba materiały są niepolarne?'
    options:
      - text: 'Dłuższe łańcuchy węglowodorowe parafiny mają znacznie więcej elektronów i większą powierzchnię styku, co powoduje silniejsze sumaryczne siły dyspersyjne (van der Waalsa) między cząsteczkami.'
        correct: true
      - text: 'Cząsteczki parafiny tworzą między sobą wiązania wodorowe za pomocą wiązań $\text{C}-\text{H}$.'
        feedback: 'Wiązania $\text{C}-\text{H}$ są niemal niespolaryzowane ($\Delta E = 0{,}35$) i nie tworzą wiązań wodorowych.'
      - text: 'W parafinie wszystkie wiązania $\text{C}-\text{C}$ zamieniają się w wiązania jonowe.'
        feedback: 'Parafina jest zbudowana z alkanów o wyłącznie kowalencyjnych wiązaniach $\text{C}-\text{C}$ i $\text{C}-\text{H}$.'
    explanation: 'Chociaż pojedyncze oddziaływanie chwilowych dipoli jest słabe, w długich łańcuchach alkanów sumuje się na dużej powierzchni styku – wystarczająco, by unieruchomić cząsteczki w ciele stałym.'
  - question: 'Która z poniższych substancji ma NAJWYŻSZĄ lepkość i NAJWYŻSZĄ temperaturę wrzenia?'
    options:
      - text: 'glicerol ($\text{HOCH}_2-\text{CH(OH)}-\text{CH}_2\text{OH}$)'
        correct: true
      - text: 'propan-1-ol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$)'
        feedback: 'Propan-1-ol ma tylko jedną grupę $-\text{OH}$ (wrze w $+97^\circ\text{C}$), podczas gdy glicerol ma aż trzy grupy $-\text{OH}$ ($+290^\circ\text{C}$).'
      - text: 'octan metylu ($\text{CH}_3\text{COOCH}_3$)'
        feedback: 'To ester – jego cząsteczki nie tworzą między sobą wiązań wodorowych (wrze w $+57^\circ\text{C}$ i jest bardzo lotny).'
      - text: 'pentan ($\text{C}_5\text{H}_{12}$)'
        feedback: 'Pentan to niepolarny alkan o słabych siłach dyspersyjnych – bardzo lotna, rzadka ciecz wrząca w $+36^\circ\text{C}$.'
    explanation: 'Trzy grupy hydroksylowe w glicerolu tworzą rozbudowaną, trójwymiarową sieć wiązań wodorowych, co daje zarówno gigantyczną temperaturę wrzenia ($+290^\circ\text{C}$), jak i bardzo dużą lepkość.'
  - question: 'Dlaczego małe estry (np. o zapachu gruszki czy ananasa) mają bardzo silny zapach, a stała świeczka parafinowa w temperaturze pokojowej jest praktycznie bezwonna?'
    options:
      - text: 'Małe estry nie tworzą między sobą wiązań wodorowych i łatwo parują (są lotne), więc ich cząsteczki docierają powietrzem do receptorów w nosie; ciężkie cząsteczki parafiny mają tak silne przyciąganie van der Waalsa, że prawie nie parują.'
        correct: true
      - text: 'Ludzki nos potrafi wykrywać wyłącznie cząsteczki zawierające atomy tlenu.'
        feedback: 'Czujemy przecież bardzo wyraźnie zapach benzyny (węglowodorów bez tlenu!) czy limonenu ze skórki cytryny – kluczowa jest lotność, czyli zdolność cząsteczek do przejścia w stan gazowy.'
      - text: 'Parafina paruje szybciej niż estry, więc jej zapach znika, zanim go poczujemy.'
        feedback: 'Jest dokładnie odwrotnie – parafina ma bardzo wysoką temperaturę wrzenia ($> 300^\circ\text{C}$) i praktycznie nie paruje w temperaturze pokojowej.'
    explanation: 'Warunkiem wyczucia zapachu jest lotność substancji – do nosa muszą dotrzeć swobodne cząsteczki unoszące się w powietrzu.'
```

## Podsumowanie

- Podczas parowania i wrzenia **nie rozrywamy wiązań kowalencyjnych** w cząsteczkach – pokonujemy wyłącznie **oddziaływania międzycząsteczkowe**.
- **Wiązanie wodorowe (mostek wodorowy)** powstaje między silnie dodatnim wodorem ($\delta^+$) z grupy $-\text{OH}$ lub $-\text{COOH}$ a wolną parą elektronową ujemnego tlenu ($\delta^-$) z sąsiedniej cząsteczki. Wyjaśnia gigantyczny skok temperatury wrzenia z etanu ($-89^\circ\text{C}$) i eteru dimetylowego ($-24^\circ\text{C}$) do etanolu ($+78^\circ\text{C}$), kwasu octowego ($+118^\circ\text{C}$, dimery) i glicerolu ($+290^\circ\text{C}$, trzy grupy $-\text{OH}$).
- W niepolarnych węglowodorach działają **siły dyspersyjne (van der Waalsa)** wywołane przez chwilowe i indukowane dipole falujących chmur elektronowych. Rosną wraz z długością łańcucha i powierzchnią styku – dlatego metan to gaz, heksan to ciecz, a parafina to ciało stałe.
- **Lepkość** rośnie, gdy cząsteczki mocno „zahaczają się” wieloma wiązaniami wodorowymi (glicerol) albo długimi łańcuchami (oleje).
- **Zapach** wymaga **lotności**: łatwo parujące małe estry i składniki benzyny pachną intensywnie, natomiast ciężki wosk parafinowy czy kwas stearynowy niemal nie parują w temperaturze pokojowej i są bezwonne.
