---
title: "Wielka powtórka: paliwa, polimery, alkohole, estry, tłuszcze, mydła i leki"
requirements: ["XIII.4", "XIII.5", "XIII.7", "XIII.8", "XIV.3", "XIV.5", "XVI.1", "XVI.6.a", "XVII.2", "XVII.3", "XVII.4", "XVII.5.a", "XVII.5.b", "XXI.1", "XXI.2", "XXI.3"]
minutes: 45
status: szkic
goals:
  - 'połączysz w jedną spójną mapę wszystkie główne grupy związków organicznych i mechanizmów spotykanych w życiu codziennym,'
  - 'utrwalisz wyznaczanie monomeru ze wzoru polimeru, zapisywanie równań estryfikacji do 5 atomów węgla oraz reakcji mydła z twardą wodą,'
  - 'wyjaśnisz związek budowy molekularnej ze stanem skupienia tłuszczów, działaniem miceli, rozpuszczalnością witamin i pracą receptorów w mózgu,'
  - 'sprawdzisz swoją gotowość do końcowego sprawdzianu na czterech wieloetapowych zadaniach problemowych i quizie przekrojowym.'
keywords: [paliwa, polimery addycyjne, alkohole, kwasy karboksylowe, estryfikacja, tłuszcze właściwe, mydła, micele, adsorpcja, używki]
---

## Jedna opowieść o budowie cząsteczek – od stacji paliw po domową apteczkę

Cała tegoroczna chemia organiczna w życiu człowieka opiera się na jednej zasadzie: **budowa cząsteczki decyduje o jej właściwościach i działaniu**. Wystarczy zmienić jeden atom węgla, dołączyć grupę funkcyjną $-\text{OH}$, wstawić wiązanie podwójne *cis* albo połączyć tysiące ogniw w łańcuch – i powstaje zupełnie inna substancja.

Ta powtórka zbiera w jedną mapę wszystko, co spotykasz od stacji paliw i kuchni po apteczkę. Pomoże Ci szybko powiązać mechanizmy i sprawdzić gotowość przed sprawdzianem.

```recap
title: Przypomnienie – szybki powrót do kluczowych tematów
tabs:
  - label: Grupy funkcyjne
    text: |
      Grupa funkcyjna to stały fragment atomów (np. $-\text{OH}$, $-\text{COOH}$, $-\text{COO}-$) przyłączony do łańcucha węglowego. To ona decyduje o reakcjach i rozpuszczalności związku.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
  - label: Wiązania wodorowe i polarność
    text: |
      Polarne grupy tworzą wiązania wodorowe z wodą i podnoszą temperaturę wrzenia. Długie, niepolarne łańcuchy węglowodorowe odpychają wodę i oddziałują siłami van der Waalsa.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/wiazania-wodorowe-i-wlasciwosci-fizyczne
  - label: Polimery addycyjne
    text: |
      Polimeryzacja addycyjna łączy małe cząsteczki z wiązaniem podwójnym (monomery) w długi łańcuch powtarzających się merów bez produktu ubocznego.
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/polimery-addycyjne-od-monomeru-do-plastiku
  - label: Mydła i twarda woda
    text: |
      Aniony mydła otaczają kropelki tłuszczu w kuliste micele. W twardej wodzie jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ strącają je w postaci nierozpuszczalnego osadu.
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/mydla-surfaktanty-i-twarda-woda
```

Prześledź na jednej mapie cały łańcuch tematów z tego roku:

```text
  [PALIWA: LPG, benzyna, diesel]      Dlugosc i rozgalezienie lancucha C-C
               |                      --> temp. wrzenia, liczba oktanowa (LO), E10/B7
               v
  [POLIMERY: PE, PP, PCW, PTFE, PS]   Pekniecie wiazania C=C w monomerze -> mer
               |                      --> trwale lancuchy C-C, recykling, mikroplastik
               v
  [ALKOHOLE (-OH) i KWASY (-COOH)]    Polarne grupy funkcyjne kontra ogon weglowodorowy
               |                      --> toksycznosc (CH3OH vs glicerol), rozpuszczalnosc
               v
  [ESTRY (-COO-) i TLUSZCZE WLASCIWE] Kwas + alkohol <=> ester + woda (st. H2SO4)
               |                      Glicerol + kwasy tluszczowe; wiazanie cis -> ciekly olej!
               v
  [MYDLA I SURFAKTANTY]               Glowa hydrofilowa (-COO-) + ogon hydrofobowy
               |                      --> micele usuwaja tluszcz; Ca2+/Mg2+ stracaja osad!
               v
  [LEKI I UZYWKI]                     Zobojetnianie (HCl), adsorpcja (wegiel), witaminy
                                      (woda vs tluszcz), enzymy COX i receptory w mozgu!
```

Zanim przejdziesz do tabeli, sprawdź dwa kluczowe mechanizmy na modelach. Najpierw **polimeryzacja addycyjna**: łączenie cząsteczek wyjściowych z wiązaniem podwójnym (**monomerów**) w łańcuch powtarzających się klocków (**merów**) bez produktu ubocznego.

```scene
model: chemia/polimeryzacja-addycyjna
title: 'Przypomnij i sprawdź: od monomeru do meru'
caption: 'Pytanie w jednym kroku, odpowiedź w następnym. Cztery cząsteczki to wycinek łańcucha; zapis płaski, jak we wzorze strukturalnym.'
height: 470
params: { monomer: styren }
steps:
  - title: 'Przypomnij: co się otwiera?'
    text: 'Cztery cząsteczki styrenu. Które wiązanie pęka w polimeryzacji addycyjnej i co dzieje się z pierścieniem $\text{C}_6\text{H}_5$? Odpowiedz, a potem naciśnij **Polimeryzuj**.'
    state: { polimer: false, mer: false, zagadka: false }
  - title: Sprawdź
    text: 'Otwiera się słabsze wiązanie z $\text{C}=\text{C}$, a cząsteczki łączą się pojedynczymi wiązaniami $\text{C}-\text{C}$. Pierścień przepisuje się bez zmian – wisi przy co drugim atomie węgla.'
    state: { polimer: true, mer: false, zagadka: false }
    focus: lancuch
  - title: 'Przypomnij: gdzie jest mer?'
    text: 'Ile atomów węgla łańcucha głównego obejmuje jeden mer? Ile wiązań podwójnych zostało po reakcji i ile powstało produktów ubocznych?'
    state: { polimer: true, mer: false, zagadka: false }
  - title: Sprawdź
    text: 'Mer to **dwa** atomy węgla łańcucha głównego z podstawnikami. Wiązań $\text{C}=\text{C}$ w łańcuchu głównym nie ma, produktu ubocznego też nie – liczba atomów się nie zmieniła.'
    state: { polimer: true, mer: true, zagadka: false }
    focus: mer
parts:
  - id: lancuch
    name: Łańcuch główny
    text: 'Atomy węgla połączone pojedynczymi wiązaniami.'
  - id: mer
    name: Mer
    text: 'Powtarzający się fragment: dwa atomy węgla łańcucha głównego z podstawnikami.'
  - id: podstawnik
    name: Podstawniki
    text: 'W polistyrenie: atomy wodoru i pierścień $\text{C}_6\text{H}_5$.'
  - id: licznik
    name: Liczniki
    text: 'Cząsteczki, wiązania podwójne i atomy – liczone z rysunku.'
```

Teraz **mydło i twarda woda**: aniony mydła tworzą wokół tłuszczu kuliste **micele**, ale w twardej wodzie jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ strącają je jako nierozpuszczalny osad.

```scene
model: chemia/cis-tluszcze-i-micele-mydla
title: 'Przypomnij i sprawdź: ile mydła zabierze wapń?'
caption: 'Pytanie w jednym kroku, odpowiedź w następnym. Model umowny: 14 anionów mydła, proporcje nie w skali.'
height: 520
markers: false
params: { widok: micela }
steps:
  - title: 'Przypomnij: gdzie staną głowy?'
    text: 'Aniony mydła pływają wokół kropelki tłuszczu. Która część anionu wejdzie w tłuszcz, a która zostanie po stronie wody?'
    state: { etap: 0, ca: 0 }
  - title: Sprawdź
    text: 'Niepolarne ogony wchodzą w tłuszcz, ujemne głowy $-\text{COO}^-$ zostają na zewnątrz. Powierzchnia miceli jest ujemna.'
    state: { etap: 1, ca: 0 }
  - title: 'Przypomnij: cztery jony wapnia'
    text: 'Do wody trafiają cztery jony $\text{Ca}^{2+}$. Ile z 14 anionów mydła zostanie w miceli?'
    state: { etap: 1, ca: 0 }
  - title: Sprawdź
    text: 'Każdy jon wiąże dwa aniony: $4 \cdot 2 = 8$ trafia do osadu, w miceli zostaje $14 - 8 = 6$.'
    state: { etap: 1, ca: 4 }
    focus: bilans
parts:
  - id: glowa
    name: Głowa hydrofilowa
    text: 'Grupa $-\text{COO}^-$.'
  - id: ogon
    name: Ogon hydrofobowy
    text: 'Łańcuch węglowodorowy.'
  - id: osad
    name: Osad
    text: 'Sól wapniowa kwasu tłuszczowego – nierozpuszczalna w wodzie.'
  - id: bilans
    name: Bilans anionów
    text: 'Suma zawsze wynosi 14.'
```

## Kompletna tabela syntetyczna chemii w życiu człowieka

Traktuj tę tabelę jako swoją mapę nawigacyjną – w jednym miejscu masz zebrane wszystkie dziewięć obszarów i ich najważniejsze mechanizmy:

| Grupa / temat | Kluczowe substancje i wzory | Najważniejszy mechanizm „dlaczego to działa?” | Zastosowania, korzyści lub zagrożenia |
| :--- | :--- | :--- | :--- |
| **Paliwa i dystrybutory** | LPG ($\text{C}_3\text{H}_8, \text{C}_4\text{H}_{10}$), benzyna ($\text{C}_5$–$\text{C}_{12}$), diesel ($\text{C}_{12}$–$\text{C}_{20}$), bioetanol, FAME | Rozdział ropy w destylacji frakcyjnej wg temp. wrzenia; **liczba oktanowa (LO)** mierzy odporność benzyny na spalanie stukowe (im bardziej rozgałęzione łańcuchy, tym wyższa LO). | **E10** = do $10\%$ bioetanolu w benzynie; **B7** = do $7\%$ estrów (biodiesla) w oleju napędowym; spalanie paliw kopalnych emituje $\text{CO}_2$. |
| **Polimery addycyjne** | PE, PP, PCW (z monomeru $\text{CH}_2=\text{CHCl}$), PTFE (z monomeru $\text{CF}_2=\text{CF}_2$), PS, PMMA | **Polimeryzacja addycyjna:** pęka wiązanie podwójne $\text{C}=\text{C}$ w **monomerze**, a cząsteczki łączą się bez produktu ubocznego w powtarzalny **mer** i gigantyczny łańcuch. | Lekkie, trwałe i odporne na wodę – ale właśnie trwałe wiązania $\text{C}-\text{C}$ utrudniają biodegradację (mikroplastik, potrzeba recyklingu). |
| **Alkohole** | Metanol $\text{CH}_3\text{OH}$, etanol $\text{C}_2\text{H}_5\text{OH}$, propan-1-ol, propan-2-ol, etano-1,2-diol, glicerol $\text{C}_3\text{H}_5(\text{OH})_3$ | Polarna grupa $-\text{OH}$ tworzy wiązania wodorowe z wodą. Wzrost liczby grup $-\text{OH}$ zwiększa lepkość, temp. wrzenia i higroskopijność (glicerol!). | Metanol (uszkadza nerw wzrokowy przez kwas mrówkowy) i etano-1,2-diol (uszkadza nerki kryształami szczawianu wapnia) są **silnie toksyczne**; izopropanol dezynfekuje; glicerol nawilża w kosmetykach. |
| **Kwasy karboksylowe i tłuszczowe** | Mrówkowy, octowy, propanowy, szczawiowy vs palmitynowy ($\text{C}_{15}\text{H}_{31}\text{COOH}$), stearynowy ($\text{C}_{17}\text{H}_{35}\text{COOH}$), oleinowy ($\text{C}_{17}\text{H}_{33}\text{COOH}$) | Krótkie kwasy zdominowane są przez polarną grupę $-\text{COOH}$ (mieszają się z wodą, ostre zapachy). Długie kwasy tłuszczowe mają wielki niepolarny łańcuch (nierozpuszczalne w wodzie!). | Krótkie: konserwacja żywności, odkamienianie. Wyższe kwasy tłuszczowe: budulec tłuszczów, wosków i mydeł. |
| **Estry (do 5 atomów C)** | Np. etanian etylu $\text{CH}_3\text{COOC}_2\text{H}_5$, propanian etylu $\text{C}_2\text{H}_5\text{COOC}_2\text{H}_5$ | **Estryfikacja:** kwas + alkohol $\rightleftharpoons$ ester + woda (katalizator: stęż. $\text{H}_2\text{SO}_4$). Brak wiązań wodorowych między cząsteczkami samego estru $\to$ niższa temp. wrzenia, lotność i intensywne zapachy! | Naturalne i syntetyczne aromaty owocowe, perfumy, rozpuszczalniki farb i lakierów. |
| **Tłuszcze właściwe** | Triacyloglicerole (estry glicerolu i kwasów palmitynowego, stearynowego, oleinowego) | Nasycone, proste łańcuchy układają się ciasno (silne oddziaływania van der Waalsa $\to$ stałe masło/smalec). **Wiązanie podwójne *cis*** w kwasie oleinowym zagina łańcuch $\to$ luźne upakowanie $\to$ ciekły olej! | Zapas energii w organizmach, budulec błon i nośnik witamin rozpuszczalnych w tłuszczach (A, D, E, K). |
| **Mydła i surfaktanty** | Sole sodowe lub potasowe wyższych kwasów tłuszczowych, np. $\text{C}_{17}\text{H}_{35}\text{COONa}$ | **Budowa amfifilowa:** ogon hydrofobowy wchodzi w kroplę tłuszczu, a polarna głowa hydrofilowa ($-\text{COO}^-$) zwraca się do wody – powstają kuliste **micele**. | W **twardej wodzie** jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ strącają nierozpuszczalny osad mydła – mydło traci zdolność pienienia się i mycia! |
| **Leki z apteczki** | Antacida ($\text{CaCO}_3, \text{Mg(OH)}_2$), węgiel aktywny, witaminy (C, B vs A, D, E, K), paracetamol, ibuprofen, aspiryna | Zobojętnianie $\text{HCl}$; fizyczna **adsorpcja** w mikroporach węgla; rozpuszczalność witamin; hamowanie enzymów **COX** (prostaglandyny). | Zawsze czytaj **substancję czynną** i ulotkę (ryzyko dublowania paracetamolu!), odróżniaj **lek OTC** od suplementu, zachowaj 2 h odstępu od węgla aktywnego i konsultuj wątpliwości z lekarzem lub farmaceutą! |
| **Używki (psychoaktywne)** | Kofeina, nikotyna (papierosy, e-papierosy, saszetki), etanol | Kofeina blokuje receptory **adenozyny** ($t_{1/2} \approx 5$–$6\text{ h}$); nikotyna naśladuje **acetylocholinę** (dopamina, skurcz naczyń); etanol wzmacnia **GABA** i utlenia się do **aldehydu octowego**. | Brak dymu nie oznacza braku uzależnienia ani szkód; według WHO nie istnieje bezpieczna dawka etanolu. |

## Fiszki kluczowych mechanizmów przed sprawdzianem

Zanim odwrócisz kartę, spróbuj własnymi słowami wyjaśnić mechanizm – nie samo hasło, ale odpowiedź na pytanie „dlaczego?”.

```flashcards
title: '10 najważniejszych mechanizmów klasy III'
cards:
  - { front: 'Liczba oktanowa (LO) oraz etykiety E10 i B7', back: '**LO** określa odporność benzyny na przedwczesne, niszczące spalanie stukowe (wzorzec: n-heptan = $0$, izooktan = $100$). **E10** to benzyna zawierająca do $10\%$ bioetanolu, a **B7** to olej napędowy zawierający do $7\%$ biokomponentów (estrów metylowych kwasów tłuszczowych).' }
  - { front: 'Mer, monomer i polimeryzacja addycyjna – jak odtworzyć monomer z polimeru?', back: '**Mer** to najmniejszy powtarzający się fragment łańcucha polimeru. Aby odtworzyć **monomer**, wytnij jeden mer (dwa atomy węgla w głównym łańcuchu wraz z ich podstawnikami), usuń boczne kreski łączące go z sąsiednimi merami i **wstaw między te dwa węgle wiązanie podwójne $\text{C}=\text{C}$**!' }
  - { front: 'Jak 1 atom węgla i liczba grup $-\text{OH}$ zmieniają alkohole?', back: '**Metanol** ($\text{CH}_3\text{OH}$) jest śmiertelną trucizną (utlenia się do formaldehydu i kwasu mrówkowego, niszczy nerw wzrokowy). **Etanol** ($\text{C}_2\text{H}_5\text{OH}$) to depresant i kancerogen. **Etano-1,2-diol** ($2$ grupy $-\text{OH}$) jest bardzo toksyczny, a **glicerol** ($3$ grupy $-\text{OH}$) jest nietoksyczny, lepki, słodkawy i silnie higroskopijny!' }
  - { front: 'Krótkie kwasy karboksylowe kontra wyższe kwasy tłuszczowe', back: 'W kwasach mrówkowym ($\text{HCOOH}$) i octowym ($\text{CH}_3\text{COOH}$) dominuje polarna grupa $-\text{COOH}$ $\to$ są ciekłe, ostre w zapachu i mieszają się z wodą. W kwasach palmitynowym ($\text{C}_{15}\text{H}_{31}\text{COOH}$), stearynowym ($\text{C}_{17}\text{H}_{35}\text{COOH}$) i oleinowym ($\text{C}_{17}\text{H}_{33}\text{COOH}$) dominuje długi niepolarny ogon $\to$ nie rozpuszczają się w wodzie.' }
  - { front: 'Reakcja estryfikacji i rola kwasu siarkowego(VI)', back: '$\text{kwas karboksylowy} + \text{alkohol} \rightleftharpoons \text{ester} + \text{woda}$. Stężony $\text{H}_2\text{SO}_4$ pełni podwójną rolę: jest **katalizatorem** (przyspiesza reakcję) oraz **wiąże wodę** (przesuwa równowagę reakcji odwracalnej w stronę estru).' }
  - { front: 'Wiązanie podwójne cis – dlaczego olej roślinny jest ciekły, a masło stałe?', back: 'Tłuszcze stałe (masło, smalec) mają dużo **nasyconych**, prostych łańcuchów (palmitynowy, stearynowy), które upakowują się ciasno $\to$ silne oddziaływania van der Waalsa $\to$ wyższa temperatura topnienia. **Wiązanie podwójne *cis*** w kwasie oleinowym tworzy trwałe **zagięcie** w łańcuchu, utrudnia ciasne ułożenie i obniża temp. topnienia $\to$ olej jest ciekły!' }
  - { front: 'Micela i działanie mydła w twardej wodzie', back: 'Cząsteczka mydła (np. $\text{C}_{17}\text{H}_{35}\text{COONa}$) ma hydrofobowy ogon i hydrofilową głowę ($-\text{COO}^-$). Otaczając kroplę tłuszczu, tworzy **micelę**, która unosi się w wodzie. W **twardej wodzie** jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ strącają nierozpuszczalny osad: $2\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \to (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow$.' }
  - { front: 'Adsorpcja vs absorpcja i zasada węgla aktywnego', back: '**Adsorpcja** to wiązanie cząsteczek na powierzchni mikroporów (węgiel aktywny nie wchłania się do krwi!); **absorpcja** to wchłanianie w całą objętość. Uwaga: węgiel adsorbuje także inne przyjęte leki $\to$ konieczne min. **2 godziny odstępu**!' }
  - { front: 'Witaminy wodne vs tłuszczowe oraz lek OTC vs suplement diety', back: 'Witaminy **C i grupy B** rozpuszczają się w wodzie (nadmiar wydalany z moczem). Witaminy **A, D, E, K** rozpuszczają się w tłuszczach (kumulują się w organizmie $\to$ ryzyko **hiperwitaminozy**). **Lek OTC** ma potwierdzoną skuteczność i nadzór URPL; **suplement diety** jest prawnie żywnością (GIS) i nie leczy chorób.' }
  - { front: 'Receptory adenozyny (kofeina), acetylocholiny (nikotyna) i metabolizm etanolu', back: '**Kofeina** blokuje receptory **adenozyny** (maskuje zmęczenie; $t_{1/2} \approx 5$–$6\text{ h}$). **Nikotyna** naśladuje **acetylocholinę** (wyrzut dopaminy, uzależnienie, skurcz naczyń). **Etanol** wzmacnia hamujący **GABA**, a w wątrobie utlenia się do toksycznego, rakotwórczego **aldehydu octowego** ($\text{CH}_3\text{CHO}$).' }
```

## Najczęstsze pułapki na sprawdzianie – sprawdź, czy nie wpadniesz!

| Częsty błąd na sprawdzianie | Poprawne rozumowanie chemiczne |
| :--- | :--- |
| Zostawianie wiązania pojedynczego $\text{C}-\text{C}$ w zapisanym wzorze monomeru (np. $\text{CH}_3-\text{CH}_3$ jako monomer PE) | Monomer w polimeryzacji addycyjnej **musi mieć wiązanie podwójne $\text{C}=\text{C}$** (dla PE jest to eten $\text{CH}_2=\text{CH}_2$, a nie etan!). |
| Zapisywanie nazwy estru w odwrotnej kolejności (np. mylenie etanianu metylu z metanianem etylu) | Pierwszy człon nazwy zawsze pochodzi od **kwasu** (fragment z $\text{C}=\text{O}$), a drugi od **alkoholu** (fragment przy $-\text{O}-$): $\text{CH}_3\text{COOCH}_3$ to etanian metylu, a $\text{HCOOC}_2\text{H}_5$ to metanian etylu. |
| Twierdzenie, że wiązanie podwójne w oleju „łatwo pęka w wodzie” i dlatego olej jest ciekły | Wiązanie $\text{C}=\text{C}$ w kwasie oleinowym wcale nie pęka! Jego geometria ***cis*** wygina łańcuch, przez co cząsteczki nie mogą ciasno do siebie przylegać i słabiej się przyciągają. |
| Pisanie, że w twardej wodzie mydło nie działa, bo „twarda woda ma za niskie $\text{pH}$” | Przyczyną osadu i braku piany są **jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$**, które reagują z anionami mydła, strącając nierozpuszczalne sole wapniowe i magnezowe! |
| Mylenie nazwy handlowej leku z substancją czynną albo sumowanie tylko tabletek z jednego pudełka | Dwa różne preparaty (np. saszetka na przeziębienie i tabletka przeciwbólowa) często mają tę samą substancję czynną (np. **paracetamol**) – ich dawki **zawsze się sumują**! |
| Przekonanie, że kofeina „dodaje komórkom energii”, a e-papieros jest „nieszkodliwy, bo nie ma dymu” | Kofeina tylko blokuje receptory adenozyny, a e-papieros nadal dostarcza silnie uzależniającej nikotyny oraz szkodliwych produktów termicznego rozkładu liquidu. |

```callout
kind: zapamietaj
title: 'Trzy złote reguły na sprawdzian z chemii organicznej'
text: '**1. Policz wiązania węgla:** każdy atom węgla w zapisanym wzorze (monomeru, alkoholu, kwasu czy estru) musi tworzyć dokładnie **4 wiązania**! **2. Szukaj polarności i kształtu:** grupy $-\text{OH}$, $-\text{COOH}$ i $-\text{COO}^-$ lubią wodę; długie łańcuchy $\text{C}-\text{C}$ lubią tłuszcze; zagięcie wiązania *cis* obniża temperaturę topnienia. **3. Czytaj mechanizm, nie etykietę:** w zadaniach z apteczki i używek zawsze sprowadzaj odpowiedź do konkretnej cząsteczki (np. paracetamol $\to$ wątroba, $\text{CaCO}_3 \to \text{CO}_2$, kofeina $\to$ adenozyna).'
```

## Interaktywny trening skojarzeń

```match
title: 'Połącz substancję lub oznaczenie z jej chemiczną wizytówką'
task: 'Dopasuj każdy element z lewej kolumny do poprawnego opisu po prawej stronie.'
pairs:
  - { left: 'Benzyna E10 (LO 95)', right: 'Mieszanina węglowodorów $\text{C}_5$–$\text{C}_{12}$ z udziałem do $10\%$ bioetanolu, odporna na spalanie stukowe' }
  - { left: 'Poli(chlorek winylu) (PCW)', right: 'Polimer addycyjny powstający z monomeru chloroetenu ($\text{CH}_2=\text{CHCl}$)' }
  - { left: 'Glicerol ($\text{C}_3\text{H}_5(\text{OH})_3$)', right: 'Nietoksyczny, lepki alkohol trihydroksylowy wchodzący w skład tłuszczów właściwych' }
  - { left: 'Kwas oleinowy ($\text{C}_{17}\text{H}_{33}\text{COOH}$)', right: 'Nienasycony kwas tłuszczowy z zagięciem cis – nadaje olejom stan ciekły' }
  - { left: 'Stearynian sodu ($\text{C}_{17}\text{H}_{35}\text{COONa}$)', right: 'Amfifilowe mydło tworzące micele, ale strącające osad z jonami $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$' }
  - { left: 'Węgiel aktywny', right: 'Mikroporowaty sorbent działający przez fizyczną adsorpcję toksyn (i innych leków!)' }
```

## Cztery wieloetapowe zadania problemowe

Spróbuj rozwiązać każde zadanie samodzielnie na kartce, zanim otworzysz odpowiedź. Wszystkie cztery odpowiadają typowi zadań przekrojowych z całego roku!

```reveal
title: 'Zadanie 1: Wyznaczanie monomeru z fragmentu łańcucha polimeru'
prompt: |
  Dane są fragmenty łańcuchów dwóch powszechnych polimerów addycyjnych:

  (I) poli(chlorek winylu) (PCW):

  $$
  -\text{CH}_2-\text{CHCl}-\text{CH}_2-\text{CHCl}-\text{CH}_2-\text{CHCl}-
  $$

  (II) polipropylen (PP):

  $$
  -\text{CH}_2-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{CH}(\text{CH}_3)-
  $$

  (a) Zapisz wzór meru dla każdego polimeru.
  (b) Zapisz wzór półstrukturalny oraz nazwę monomeru dla obu tworzyw.
  (c) Wyjaśnij, co dzieje się z wiązaniami chemicznymi podczas polimeryzacji addycyjnej i dlaczego gotowe tworzywa z PE, PP czy PCW tak trudno ulegają rozkładowi w przyrodzie.
hint: 'Wytnij powtarzający się dwuwęglowy fragment łańcucha głównego, zamknij wolne końce w wiązanie podwójne $\text{C}=\text{C}$ między tymi dwoma atomami węgla.'
idea: 'Każdy mer to jedna cząsteczka monomeru, w której polimeryzacja otworzyła wiązanie $\text{C}=\text{C}$. Monomer odzyskujemy, cofając to otwarcie: bierzemy dwa węgle łańcucha głównego, odcinamy wiązania do sąsiadów i zamykamy je w wiązanie podwójne. Podstawniki boczne przepisujemy bez zmian.'
parts:
  - label: '(a), (b) PCW'
    steps:
      - text: 'W łańcuchu (I) co dwa atomy węgla powtarza się fragment $-\text{CH}_2-\text{CHCl}-$:'
        eq: '\left[-\text{CH}_2-\text{CHCl}-\right]_n'
        op: 'Usuwamy nawias, indeks $n$ i wiązania zewnętrzne'
        why: 'Kreski wychodzące poza nawias łączyły mer z sąsiadami – w cząsteczce monomeru ich nie ma. Atom chloru przy drugim węglu przepisujemy bez zmian.'
      - eq: '\cdot\text{CH}_2-\text{CHCl}\cdot'
        op: 'Zamykamy wolne końce w wiązanie $\text{C}=\text{C}$'
        why: 'Każdy z dwóch węgli szkieletu ma teraz tylko $3$ wiązania. Drugie wiązanie między nimi przywraca czterowartościowość – odtwarzamy wiązanie podwójne, które otworzyła polimeryzacja.'
    final: '\text{CH}_2=\text{CHCl}\ \ (\text{chloroeten, chlorek winylu})'
  - label: '(a), (b) PP'
    steps:
      - text: 'W łańcuchu (II) co drugi atom węgla szkieletu ma boczną grupę $-\text{CH}_3$; merem jest $-\text{CH}_2-\text{CH}(\text{CH}_3)-$:'
        eq: '\left[-\text{CH}_2-\text{CH}(\text{CH}_3)-\right]_n'
        op: 'Usuwamy nawias, indeks $n$ i wiązania zewnętrzne'
        why: 'Pracujemy tylko na dwóch węglach łańcucha głównego – grupa metylowa to podstawnik boczny i zostaje przy drugim węglu bez zmian.'
      - eq: '\cdot\text{CH}_2-\text{CH}(\text{CH}_3)\cdot'
        op: 'Zamykamy wolne końce w wiązanie $\text{C}=\text{C}$'
    final: '\text{CH}_2=\text{CH}-\text{CH}_3\ \ (\text{propen, propylen})'
  - label: '(c) wiązania i trwałość tworzyw'
    steps:
      - text: 'W polimeryzacji addycyjnej w każdej cząsteczce monomeru pęka słabsza składowa wiązania podwójnego $\text{C}=\text{C}$, a uwolnione elektrony tworzą nowe, pojedyncze wiązania $\text{C}-\text{C}$ z sąsiednimi cząsteczkami – bez wydzielania produktów ubocznych.'
        op: 'Dlaczego gotowe tworzywo rozkłada się tak wolno?'
        why: 'Łańcuch to same trwałe, niepolarne wiązania $\text{C}-\text{C}$ i $\text{C}-\text{H}$ – nie ma w nim grup podatnych na hydrolizę. Enzymy większości mikroorganizmów nie potrafią takiego łańcucha rozłożyć, więc odpady zalegają w środowisku przez setki lat i wymagają selektywnej zbiórki oraz recyklingu.'
    final: '\text{C}=\text{C}\ \longrightarrow\ -\text{C}-\text{C}-'
```

```reveal
title: 'Zadanie 2: Reakcja estryfikacji (ester o 5 atomach węgla)'
prompt: 'Pewien owocowy ester o aromacie przypominającym ananasa zawiera dokładnie **5 atomów węgla** w cząsteczce i powstaje w reakcji **kwasu propanowego** z **etanolem**. (a) Zapisz pełne równanie tej reakcji z użyciem wzorów półstrukturalnych, zaznacz odwracalność reakcji, podaj nazwę otrzymanego estru i wskaż rolę stężonego $\text{H}_2\text{SO}_4$. (b) Zapisz wzór półstrukturalny oraz nazwę jednego **izomerycznego estru** (o takim samym wzorze sumarycznym $\text{C}_5\text{H}_{10}\text{O}_2$), a także podaj nazwy kwasu i alkoholu potrzebnych do jego syntezy.'
hint: 'Kwas propanowy ma 3 atomy C ($\text{CH}_3\text{CH}_2\text{COOH}$), a etanol 2 atomy C ($\text{CH}_3\text{CH}_2\text{OH}$). Dla izomeru możesz rozdzielić 5 atomów C inaczej, np. $2 + 3$!'
idea: 'W estryfikacji kwas i alkohol łączą się mostkiem $-\text{COO}-$: z grupy $-\text{COOH}$ kwasu odchodzi $-\text{OH}$, z grupy $-\text{OH}$ alkoholu – atom $\text{H}$, i razem tworzą cząsteczkę wody. Nazwa estru: najpierw część od kwasu (-ian), potem od alkoholu (-ylu).'
parts:
  - label: '(a) kwas propanowy i etanol'
    steps:
      - text: 'Kwas propanowy ($3$ atomy C) i etanol ($2$ atomy C):'
        eq: '\text{CH}_3\text{CH}_2\text{COOH} + \text{CH}_3\text{CH}_2\text{OH}'
        op: 'Odłącza się woda, powstaje mostek $-\text{COO}-$'
        why: 'Reakcja jest odwracalna: ester z wodą może z powrotem dać kwas i alkohol. Stężony $\text{H}_2\text{SO}_4$ jest **katalizatorem** (przyspiesza reakcję) i **wiąże wodę** – zabierając jeden z produktów, przesuwa równowagę w prawo i zwiększa wydajność estru.'
    final: '\text{CH}_3\text{CH}_2\text{COOH} + \text{CH}_3\text{CH}_2\text{OH} \xrightleftharpoons{\text{stęż. }\text{H}_2\text{SO}_4,\ T} \text{CH}_3\text{CH}_2\text{COOCH}_2\text{CH}_3 + \text{H}_2\text{O}'
  - label: '(b) izomeryczny ester'
    steps:
      - text: 'W propanianie etylu $5$ atomów węgla dzieli się $3 + 2$ (kwas + alkohol). Dzielimy je inaczej, $2 + 3$: kwas octowy (etanowy) i propan-1-ol:'
        eq: '\text{CH}_3\text{COOH} + \text{CH}_3\text{CH}_2\text{CH}_2\text{OH}'
        op: 'Estryfikacja przebiega tak samo – odłącza się woda'
        why: 'Wzór sumaryczny się nie zmienia: nadal $5$ atomów C, $10$ atomów H i $2$ atomy O w estrze. Zmienia się tylko to, ile węgli stoi po każdej stronie mostka $-\text{COO}-$ – to inny związek, izomer.'
    final: '\text{CH}_3\text{COOH} + \text{CH}_3\text{CH}_2\text{CH}_2\text{OH} \xrightleftharpoons{\text{stęż. }\text{H}_2\text{SO}_4,\ T} \text{CH}_3\text{COOCH}_2\text{CH}_2\text{CH}_3 + \text{H}_2\text{O}'
result: '**(a)** Produktem jest **propanian etylu** ($\text{CH}_3\text{CH}_2\text{COOCH}_2\text{CH}_3$, grupa estrowa $-\text{COO}-$), a stężony $\text{H}_2\text{SO}_4$ przyspiesza reakcję i wiąże wodę. **(b)** Przykładowym izomerem jest **etanian propylu (octan propylu)** o aromacie gruszki, otrzymywany z **kwasu etanowego (octowego)** i **propan-1-olu**. Inne poprawne izomery to np. butanian metylu ($\text{CH}_3\text{CH}_2\text{CH}_2\text{COOCH}_3$, z kwasu butanowego i metanolu) lub metanian butylu ($\text{HCOOCH}_2\text{CH}_2\text{CH}_2\text{CH}_3$, z kwasu metanowego i butan-1-olu).'
```

```reveal
title: 'Zadanie 3: Masło kontra olej roślinny oraz mydło w twardej wodzie'
prompt: 'W kuchni stoi kostka masła (bogata w reszty kwasów palmitynowego i stearynowego) oraz butelka oliwy z oliwek (bogata w reszty kwasu oleinowego $\text{C}_{17}\text{H}_{33}\text{COOH}$). (a) Wyjaśnij na poziomie budowy cząsteczek, dlaczego w temperaturze $20^\circ\text{C}$ masło jest ciałem stałym, a oliwa cieczą. (b) Do umycia tłustej patelni użyto klasycznego mydła sodowego (stearynianu sodu $\text{C}_{17}\text{H}_{35}\text{COONa}$) w bardzo twardej wodzie studziennej bogatej w jony $\text{Ca}^{2+}$. Opisz mechanizm usuwania tłuszczu przez mydło w miękkiej wodzie, a następnie wyjaśnij, dlaczego w twardej wodzie pojawił się szarobiały osad i zapisz równanie tej reakcji w formie jonowej skróconej.'
hint: 'W (a) porównaj prosty łańcuch nasycony z zagięciem wiązania podwójnego *cis*. W (b) pamiętaj, że jon $\text{Ca}^{2+}$ ma ładunek $2+$, więc wiąże **dwa** aniony stearynianowe!'
parts:
  - label: '(a) masło stałe, oliwa ciekła'
    steps:
      - text: 'Tłuszcze to estry glicerolu i wyższych kwasów tłuszczowych. W maśle przeważają reszty **nasyconych** kwasów (stearynowego $\text{C}_{17}\text{H}_{35}\text{COOH}$ i palmitynowego $\text{C}_{15}\text{H}_{31}\text{COOH}$) – ich łańcuchy są proste. W oliwie dominują reszty kwasu oleinowego z wiązaniem podwójnym ***cis***, które trwale **zagina** łańcuch.'
        op: 'Porównujemy, jak cząsteczki się układają'
        why: 'Proste łańcuchy przylegają do siebie ciasno jak ołówki w pudełku – na całej ich długości działają siły van der Waalsa, więc do stopienia potrzeba wyższej temperatury. Zagięte łańcuchy nie dają się ciasno upakować, przyciągają się słabiej i topnieją niżej.'
    final: '\text{proste łańcuchy – ciało stałe};\ \ \text{zagięte łańcuchy – ciecz}'
  - label: '(b) mydło w miękkiej i w twardej wodzie'
    steps:
      - text: 'W miękkiej wodzie aniony stearynianowe wbijają niepolarne, hydrofobowe ogony ($\text{C}_{17}\text{H}_{35}-$) w kroplę tłuszczu, a polarne, hydrofilowe głowy ($-\text{COO}^-$) wystawiają ku wodzie. Powstają **micele**, które odrywają tłuszcz i utrzymują go w zawiesinie.'
        op: 'W twardej wodzie aniony mydła spotykają jony $\text{Ca}^{2+}$'
        why: 'Stearynian wapnia jest nierozpuszczalny, więc aniony mydła wypadają z roztworu jako szarobiały osad i nie tworzą już miceli ani piany. Jon $\text{Ca}^{2+}$ ma ładunek $2+$, a anion stearynianowy $1-$ – obojętna sól potrzebuje dwóch anionów na jeden kation.'
    final: '2\,\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \to (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow'
result: 'Proste łańcuchy nasycone zapewniają masłu stan stały, a zagięcia wiązań *cis* obniżają temperaturę topnienia oliwy do stanu ciekłego. W twardej wodzie mydło traci skuteczność, ponieważ aniony stearynianowe wytrącają się jako nierozpuszczalny osad $(\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow$.'
```

```reveal
title: 'Zadanie 4: Analiza składu domowej apteczki i ulotki leków'
prompt: 'Podczas przeziębienia dorosła osoba sięgnęła po cztery produkty z apteczki: (1) saszetki „GripMax” (lek OTC; w 1 saszetce: **paracetamol $750\text{ mg}$**, witamina C $60\text{ mg}$), (2) tabletki „BólStop” (lek OTC; w 1 tabletce: **paracetamol $500\text{ mg}$**), (3) kapsułki z **węglem aktywnym** $300\text{ mg}$, (4) **suplement diety** „Witamina D3 w oleju słonecznikowym”. W ciągu jednej doby ta osoba wypiła 4 saszetki „GripMax” i połknęła 3 tabletki „BólStop”. (a) Oblicz łączną dawkę dobową paracetamolu i oceń bezpieczeństwo (limit dla zdrowego dorosłego o masie powyżej $50\text{ kg}$: $4{,}0\text{ g}$/dobę) – który narząd jest szczególnie zagrożony? (b) Dlaczego nie wolno połykać kapsułek z węglem aktywnym razem z lekami na przeziębienie? (c) Wyjaśnij chemicznie, dlaczego witamina D3 jest podana w oleju, a witamina C w saszetce rozpuszczanej w wodzie, oraz czym prawnie różni się suplement (4) od leków OTC (1) i (2).'
hint: 'Przelicz łączną masę paracetamolu w miligramach na gramy ($1\,000\text{ mg} = 1\text{ g}$). Przypomnij sobie zasadę polarności („podobne rozpuszcza się w podobnym”) i mechanizm adsorpcji.'
parts:
  - label: '(a) dobowa dawka paracetamolu'
    steps:
      - eq: 'm_{\text{paracetamol}} = 4 \cdot 750\text{ mg} + 3 \cdot 500\text{ mg}'
        op: 'Liczymy dawkę z każdego preparatu'
        why: 'Oba produkty mają różne nazwy handlowe, ale tę samą substancję czynną – trafia ona do tej samej krwi i tej samej wątroby, więc dawki ze wszystkich leków się sumują.'
      - eq: 'm_{\text{paracetamol}} = 3\,000\text{ mg} + 1\,500\text{ mg} = 4\,500\text{ mg}'
        op: 'Zamieniamy miligramy na gramy'
        why: 'Limit podano w gramach, a $1\,000\text{ mg} = 1\text{ g}$ – dzielimy więc przez $1\,000$, żeby porównać liczby w tej samej jednostce.'
      - eq: 'm_{\text{paracetamol}} = 4{,}5\text{ g}'
        op: 'Odejmujemy limit dobowy $4{,}0\text{ g}$'
        why: 'Ponad tym progiem wątroba nie nadąża z unieszkodliwianiem toksycznego metabolitu paracetamolu – wyczerpuje się glutation i metabolit niszczy komórki wątroby. W razie przedawkowania potrzebny jest pilny kontakt z lekarzem lub pogotowiem.'
    final: '4{,}5\text{ g} - 4{,}0\text{ g} = 0{,}5\text{ g ponad limit}'
  - label: '(b) węgiel aktywny i inne leki'
    steps:
      - text: 'Węgiel aktywny działa przez **adsorpcję**: na jego ogromnej, porowatej powierzchni osiadają cząsteczki z przewodu pokarmowego – nie tylko toksyny, ale też leki.'
        op: 'Leki połknięte razem z węglem zostaną na nim związane'
        why: 'Cząsteczka przyczepiona do węgla nie wchłonie się do krwi, więc lek nie zadziała. Dlatego zachowujemy odstęp czasu i w razie wątpliwości pytamy farmaceutę lub lekarza.'
    final: '\text{co najmniej 2 godziny odstępu}'
  - label: '(c) witaminy w oleju i w wodzie; lek czy suplement'
    steps:
      - text: '**Witamina D3** należy do grupy ADEK – jej cząsteczki są niepolarne. **Witamina C** ma wiele polarnych grup $-\text{OH}$.'
        op: 'Podobne rozpuszcza się w podobnym'
        why: 'Niepolarna witamina D3 rozpuszcza się w oleju, który poprawia jej wchłanianie; jej nadmiar odkłada się w organizmie (ryzyko hiperwitaminozy), więc dużych dawek nie bierze się bez badań i porady lekarza. Polarna witamina C rozpuszcza się w wodzie, a jej nadmiar wydalają nerki.'
      - text: 'Status prawny: (1) i (2) to **leki OTC** – rejestrowane w URPL lub EMA, z udowodnioną skutecznością, kontrolą każdej serii i obowiązkową ulotką. (4) to **suplement diety** – prawnie żywność pod nadzorem GIS: uzupełnia dietę, ale nie przechodzi badań klinicznych skuteczności jak lek.'
    final: '\text{D3 – olej, C – woda};\ \ (1), (2) \text{ – leki OTC, } (4) \text{ – suplement}'
result: '**(a)** Przyjęto **$4{,}5\text{ g}$ paracetamolu** (o $500\text{ mg}$ ponad limit $4{,}0\text{ g}$); najbardziej zagrożona jest **wątroba**. **(b)** Węgiel aktywny zaadsorbowałby leki – wymagane są min. $2$ godziny odstępu. **(c)** Niepolarna witamina D3 rozpuszcza się w oleju, polarna witamina C w wodzie; produkty (1) i (2) to **leki OTC** (URPL/EMA), a (4) to **suplement diety** (GIS).'
```

## Sprawdź się – quiz przekrojowy

```quiz
title: 'Wielki quiz powtórkowy: chemia organiczna w życiu człowieka'
questions:
  - question: 'Dany jest fragment łańcucha polimeru addycyjnego: $-\text{CF}_2-\text{CF}_2-\text{CF}_2-\text{CF}_2-$ (PTFE, czyli teflon). Jaki jest wzór monomeru, z którego otrzymano ten polimer?'
    options:
      - text: '$\text{CF}_2=\text{CF}_2$ (tetrafluoroeten)'
        correct: true
      - text: '$\text{CF}_3-\text{CF}_3$ (heksafluoroetan)'
        feedback: 'Monomer w polimeryzacji addycyjnej musi zawierać wiązanie podwójne $\text{C}=\text{C}$, które pęka podczas łączenia łańcucha – alkan $\text{CF}_3-\text{CF}_3$ nie ulega polimeryzacji.'
      - text: '$\text{CH}_2=\text{CF}_2$ (1,1-difluoroeten)'
        feedback: 'W podanym fragmencie łańcucha przy każdym atomie węgla znajdują się dwa atomy fluoru, nie ma w nim ani jednego atomu wodoru.'
    explanation: 'Wycinając powtarzający się mer $-\text{CF}_2-\text{CF}_2-$ i łącząc wolne wartościowości węgli w wiązanie podwójne, dostajemy monomer $\text{CF}_2=\text{CF}_2$.'
  - question: 'Który czynnik molekularny bezpośrednio sprawia, że olej słonecznikowy jest w temperaturze pokojowej cieczą, a masło ciałem stałym?'
    options:
      - text: 'Obecność wiązań podwójnych o geometrii cis w resztach nienasyconych kwasów tłuszczowych oleju, które zaginają łańcuchy i osłabiają ich wzajemne upakowanie.'
        correct: true
      - text: 'Brak reszty glicerolu w cząsteczkach oleju roślinnego.'
        feedback: 'Zarówno tłuszcze stałe (masło), jak i ciekłe oleje roślinne są tłuszczami właściwymi – estrami glicerolu i wyższych kwasów tłuszczowych.'
      - text: 'Obecność jonów sodu $\text{Na}^+$ w cząsteczkach masła.'
        feedback: 'Jony $\text{Na}^+$ występują w mydłach (solach kwasów tłuszczowych), a nie w obojętnych estrach tworzących masło.'
    explanation: 'Zagięte łańcuchy z wiązaniem *cis* nie mogą ciasno do siebie przylegać, więc oddziaływania van der Waalsa są słabsze i temperatura topnienia spada poniżej $20^\circ\text{C}$.'
  - question: 'Dlaczego klasyczne mydło sodowe (np. stearynian sodu) słabo się pieni i zostawia osad na brzegach wanny w twardej wodzie?'
    options:
      - text: 'Jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ obecne w twardej wodzie reagują z anionami mydła, strącając nierozpuszczalne sole wapniowe i magnezowe kwasów tłuszczowych.'
        correct: true
      - text: 'W twardej wodzie mydło rozkłada się z wydzieleniem gazowego dwutlenku węgla.'
        feedback: 'Reakcja z wydzieleniem $\text{CO}_2$ zachodzi między węglanami (np. $\text{CaCO}_3$ w leku na zgagę) a kwasem, a nie między mydłem a twardą wodą.'
      - text: 'Twarda woda zamienia hydrofilowe głowy mydła w grupy całkowicie obojętne wobec tłuszczu.'
        feedback: 'Głowy hydrofilowe ($-\text{COO}^-$) nie znikają – zostają związane jonowo z kationami $\text{Ca}^{2+}$ lub $\text{Mg}^{2+}$ w nierozpuszczalny osad.'
    explanation: 'Strącanie osadów $(\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow$ oraz $(\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Mg}\downarrow$ wyłącza aniony mydła z roztworu, uniemożliwiając im tworzenie miceli i piany.'
  - question: 'Który zestaw par „substancja – mechanizm działania” jest w całości POPRAWNY?'
    options:
      - text: '$\text{Mg(OH)}_2$ – zobojętnianie $\text{HCl}$ w żołądku; węgiel aktywny – fizyczna adsorpcja na porowatej powierzchni; kofeina – blokada receptorów adenozyny w mózgu.'
        correct: true
      - text: 'Węgiel aktywny – zobojętnianie kwasu w żołądku; kofeina – bezpośrednie źródło ATP dla neuronów; etanol – pobudzanie kory mózgowej bez toksycznych metabolitów.'
        feedback: 'Każda z trzech par jest błędna: węgiel adsorbuje (nie zobojętnia), kofeina nie dostarcza ATP, a etanol jest depresantem utlenianym do toksycznego aldehydu octowego.'
      - text: '$\text{CaCO}_3$ – adsorpcja toksyn w jelitach; paracetamol – silne podrażnienie żołądka przez blokadę śluzu; nikotyna – blokada receptorów adenozyny.'
        feedback: '$\text{CaCO}_3$ zobojętnia kwas, paracetamol oszczędza żołądek (ale zagraża wątrobie przy przedawkowaniu), a nikotyna naśladuje acetylocholinę, nie adenozynę.'
    explanation: 'Każda z tych substancji działa według odmiennego, ściśle określonego mechanizmu chemicznego, fizycznego lub receptorowego.'
```

## Podsumowanie – Twoja checklista końcowa

Przed sprawdzianem upewnij się, że potrafisz bez zaglądania do notatek:
- [ ] wyjaśnić sens **liczby oktanowej (LO)**, skład LPG, benzyny i oleju napędowego oraz rozszyfrować etykiety **E10** i **B7** na dystrybutorze;
- [ ] wskazać **mer** w łańcuchu polimeru addycyjnego (PE, PP, PCW, PTFE, PS, PMMA) i odtworzyć na jego podstawie wzór **monomeru** z wiązaniem $\text{C}=\text{C}$;
- [ ] porównać budowę, polarność i toksyczność alkoholi (od metanolu po glicerol) oraz krótkich kwasów karboksylowych i wyższych kwasów tłuszczowych;
- [ ] zapisać równanie **estryfikacji** (estry do 5 atomów C), wyjaśnić rolę wiązania podwójnego ***cis*** w stanie skupienia tłuszczów oraz działanie **miceli** mydła i wpływ jonów $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ w twardej wodzie;
- [ ] porównać mechanizmy działania **leków z apteczki** (antacida, węgiel aktywny, witaminy wodne i tłuszczowe, przeciwbólowe) i **używek** (kofeina, nikotyna, etanol), czytać ulotkę ze zrozumieniem oraz odróżniać fakty naukowe od reklam i mitów.
