---
title: "Powtórka: metale, stopnie utlenienia, redoks i ogniwa galwaniczne"
requirements: ["II.3", "III.1", "VII.9", "VIII.1", "VIII.2", "VIII.3", "IX.1", "IX.2", "X.1", "X.2", "X.4"]
minutes: 45
status: szkic
goals:
  - 'połączysz w jedną spójną całość trendy układu okresowego, budowę wiązania metalicznego, tworzenie jonów prostych oraz stopnie utlenienia,'
  - 'utrwalisz bezbłędne rozpoznawanie utleniania, redukcji, utleniacza i reduktora,'
  - 'przećwiczysz przewidywanie reakcji metali z kwasami nieutleniającymi oraz zapis jonowy skrócony,'
  - 'sprawdzisz przed sprawdzianem pełne rozumienie budowy, przepływu ładunków i równań elektrodowych ogniwa Volty.'
keywords: [metale, niemetale, metaloidy, wiązanie metaliczne, jony proste, stopień utlenienia, redoks, szereg elektrochemiczny, ogniwo Volty, powtórka]
---

## Jedna opowieść o elektronach – mapa całego rozdziału

W tym rozdziale przeszliśmy drogę od budowy smartfonów, miedzianych przewodów i krzemowych procesorów, przez rdzewienie metali i reakcje w probówkach z kwasem, aż po ogniwa galwaniczne wytwarzające prąd elektryczny. Wszystkie te zjawiska z codziennego życia, przemysłu i laboratorium napędza jedna wspólna zasada: **skłonność atomów do oddawania albo przyjmowania elektronów**.

Ta powtórka porządkuje najważniejsze pojęcia, najczęstsze pułapki ze sprawdzianów i zadania przekrojowe w jeden logiczny łańcuch przyczynowo-skutkowy:

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie lekcji z działu'
prompt: 'Jeśli w trakcie powtórki któryś wątek wymaga spokojnego przypomnienia, możesz jednym kliknięciem wrócić do pełnej lekcji.'
tabs:
  - label: 'Metale, niemetale, metaloidy i trendy'
    text: 'W dół grupy rośnie promień atomowy i maleje elektroujemność; w prawo w okresie promień maleje, a elektroujemność rośnie.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/metale-niemetale-metaloidy-i-trendy
    linkLabel: 'Wróć do lekcji o trendach okresowych'
  - label: 'Wiązanie metaliczne i przewodnictwo'
    text: 'Sieć dodatnich kationów w „morzu” swobodnych, zdelokalizowanych elektronów wyjaśnia przewodnictwo, połysk i kowalność metali.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-metaliczne-i-przewodnictwo
    linkLabel: 'Wróć do lekcji o wiązaniu metalicznym'
  - label: 'Jony proste, stopnie utlenienia i redoks'
    text: 'Pierwiastek wolny ma stopień utlenienia $0$, a jon prosty równy ładunkowi. Reduktor oddaje elektrony (utlenia się), a utleniacz je przyjmuje (redukuje się).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: 'Wróć do lekcji o redoks'
  - label: 'Szereg elektrochemiczny i ogniwo Volty'
    text: 'Metale przed wodorem wypierają $\text{H}_2$ z rozcieńczonego $\text{HCl}$. W ogniwie Volty anoda (`-`, $\text{Zn}$) utlenia się, a katoda (`+`, $\text{Cu}$) przekazuje elektrony jonom $\text{H}^+$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-ogniwo-volty
    linkLabel: 'Wróć do laboratorium o ogniwie Volty'
```

```text
  Polozenie w ukladzie okresowym (metale / metaloidy / niemetale)
         |
         v
  Promien atomowy i elektroujemnosc  -->  latwosc oddawania elektronow (e-)
         |
         +--> W krysztale samego metalu:
         |      wiazanie metaliczne (kationy + "morze" swobodnych e-)
         |      --> przewodnictwo, kowalnosc, polysk!
         |
         +--> W reakcjach z niemetalami i kwasami:
                tworzenie jonow prostych (oktet / dublet)
                --> stopnie utlenienia, utlenianie i redukcja (redoks)
                --> szereg elektrochemiczny metali (Mg > Zn > (H) > Cu)
                --> rozdzielenie utleniania i redukcji w przestrzeni
                --> OGNIWO VOLTY (chemia daje prad elektryczny!)
```

Jeśli rozumiesz ten schemat, nie musisz uczyć się definicji na pamięć – każdą z nich potrafisz natychmiast odtworzyć z logiki ruchu elektronów!

## Fiszki kluczowych pojęć

Przejrzyj po kolei wszystkie 10 kart. Zanim odwrócisz kartę, spróbuj głośno lub w myślach sformułować odpowiedź własnymi słowami.

```flashcards
title: 'Fiszki powtórkowe: cały rozdział 4'
cards:
  - { front: 'Metaloidy (półmetale) – gdzie leżą i czym się wyróżniają?', back: 'Leżą wzdłuż granicy schodkowej ($\text{B, Si, Ge, As, Sb, Te}$). Łączą cechy metali (często połysk) i niemetali (kruchość); wykazują **półprzewodnictwo** (np. krzem $\text{Si}$ w mikroprocesorach i fotowoltaice).' }
  - { front: 'Trendy w dół grupy vs w prawo w okresie', back: '**W dół grupy:** przybywa powłok $\to$ rośnie promień, maleje elektroujemność, rośnie aktywność metali ($\text{Li} < \text{Na} < \text{K}$), maleje aktywność niemetali ($\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$). **W prawo w okresie:** rośnie ładunek jądra przy tej samej liczbie powłok $\to$ maleje promień, rośnie elektroujemność i charakter niemetaliczny.' }
  - { front: 'Wiązanie metaliczne', back: 'Bezkierunkowe oddziaływanie elektrostatyczne między dodatnimi **kationami metalu** w sieci krystalicznej a **„morzem” swobodnych, zdelokalizowanych elektronów** (wspólnych dla całego kryształu). Tłumaczy przewodnictwo elektryczne, cieplne, kowalność i połysk.' }
  - { front: 'Jony proste grup 1, 2, 16 i 17', back: 'Grupa 1: $\text{Li}^+, \text{Na}^+, \text{K}^+$ (oddają $1\text{e}^-$); grupa 2: $\text{Mg}^{2+}, \text{Ca}^{2+}$ (oddają $2\text{e}^-$); grupa 16: $\text{O}^{2-}, \text{S}^{2-}$ (przyjmują $2\text{e}^-$); grupa 17: $\text{F}^-, \text{Cl}^-, \text{Br}^-, \text{I}^-$ (przyjmują $1\text{e}^-$) – aby osiągnąć konfigurację gazu szlachetnego.' }
  - { front: 'Stopień utlenienia – dwie złote reguły', back: '1) Pierwiastek w formie elementarnej ($\text{Na, Mg, Zn, H}_2, \text{Cl}_2, \text{O}_2$) zawsze ma stopień utlenienia **$0$**. 2) Jon prosty ma stopień utlenienia równy ładunkowi, zapisany znakiem i liczbą rzymską ($\text{Mg}^{+\text{II}}, \text{Cl}^{-\text{I}}, \text{O}^{-\text{II}}$).' }
  - { front: 'Utlenianie vs redukcja', back: '**Utlenianie** = oddawanie elektronów, stopień utlenienia **rośnie**. **Redukcja** = przyjmowanie elektronów, stopień utlenienia **maleje**.' }
  - { front: 'Reduktor vs utleniacz', back: '**Reduktor** oddaje elektrony i sam ulega utlenieniu (np. metale $\text{Mg}, \text{Zn}$). **Utleniacz** przyjmuje elektrony i sam ulega redukcji (np. $\text{Cl}_2, \text{O}_2$, jony $\text{H}^+$ i $\text{Cu}^{2+}$).' }
  - { front: 'Szereg elektrochemiczny metali', back: '$\text{K}$, $\text{Na}$, $\text{Mg}$, $\text{Al}$, $\text{Zn}$, $\text{Fe}$, $\text{Pb}$, $(\text{H})$, $\text{Cu}$, $\text{Ag}$, $\text{Au}$. Metale **przed wodorem** wypierają $\text{H}_2$ z kwasów nieutleniających (np. $\text{HCl}$), a metale **za wodorem** – nie reagują z $\text{HCl}$.' }
  - { front: 'Równania elektrodowe ogniwa Volty ($\text{Zn}$/$\text{Cu}$ w kwasie)', back: 'Anoda (`-`, utlenianie): $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$. Katoda (`+`, redukcja): $2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$. Sumarycznie: $\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$.' }
  - { front: 'Kierunek przepływu elektronów i jonów w ogniwie', back: 'W przewodzie zewnętrznym płyną **elektrony** od anody (`-`, $\text{Zn}$) do katody (`+`, $\text{Cu}$). W elektrolicie płyną **jony**: kationy ku katodzie (`+`), aniony ku anodzie (`-`).' }
```

Zanim przejdziesz do pułapek, sprawdź się na dwóch modelach z laboratoriów: najpierw odpowiedz na pytanie z kroku, dopiero potem przejdź dalej.

```scene
model: chemia/szereg-metali-i-kwas
title: 'Przypomnij i sprawdź: metale w kwasie solnym'
caption: 'Model doświadczenia z laboratorium (film przyspieszony, drobiny w umownej skali). Najpierw odpowiedz, potem przejdź do następnego kroku.'
height: 460
params: { widok: probowki, szereg: false, opisy: false }
controls:
  - id: metal
    label: Metal pod lupą
    type: choice
    options: [{ value: Mg, label: magnez }, { value: Zn, label: cynk }, { value: Cu, label: miedź }]
    value: Mg
steps:
  - title: 'Pytanie 1: co się stanie?'
    text: 'Do trzech probówek z rozcieńczonym $\text{HCl}$ trafią magnez, cynk i miedź. W której probówce reakcja będzie najszybsza, a w której nie będzie jej wcale? Odpowiedz, zanim przejdziesz dalej.'
    state: { widok: probowki, kwas: false, opisy: false, szereg: false }
  - title: Sprawdź
    text: 'Magnez zniknął najszybciej, cynk reaguje spokojnie, miedź nie reaguje. Możesz kliknąć **Dolej od nowa** i obejrzeć przebieg jeszcze raz.'
    state: { widok: probowki, kwas: true, opisy: true, szereg: false }
  - title: 'Pytanie 2: droga elektronów'
    text: 'Lupa pokazuje powierzchnię magnezu w kwasie. Kto odda elektrony, kto je przyjmie i ile ich będzie? Która drobina jest reduktorem, a która utleniaczem?'
    state: { widok: lupa, metal: Mg, kwas: false, opisy: false, szereg: false }
  - title: Sprawdź
    text: 'Atom magnezu oddaje **2 elektrony** (utlenia się – jest reduktorem), a dwa kationy $\text{H}^+$ je przyjmują (redukują się – są utleniaczem). Kliknij **Dolej od nowa**, żeby zobaczyć to w ruchu.'
    state: { widok: lupa, metal: Mg, kwas: true, opisy: true, szereg: false }
  - title: 'Pytanie 3: a miedź?'
    text: 'Co zobaczysz pod lupą, gdy do kwasu trafi miedź? Zapisz, co powinno stać po prawej stronie strzałki w równaniu $\text{Cu} + \text{H}^+ \to$ …'
    state: { widok: lupa, metal: Cu, kwas: false, opisy: false, szereg: false }
  - title: Sprawdź
    text: 'Nic – kationy $\text{H}^+$ podpływają i odpływają, bo miedź nie oddaje im elektronów. Kliknij **Dolej od nowa** i zobacz.'
    state: { widok: lupa, metal: Cu, kwas: true, opisy: true, szereg: false }
parts:
  - id: probowka-mg
    name: 'Probówka 1: magnez'
    text: 'Magnez leży w szeregu daleko przed wodorem. W rozcieńczonym $\text{HCl}$ reaguje burzliwie: roztwór „gotuje się” od pęcherzyków $\text{H}_2$, metal szybko znika, a probówka mocno się nagrzewa.'
  - id: probowka-zn
    name: 'Probówka 2: cynk'
    text: 'Cynk też leży przed wodorem, ale bliżej niego. Pęcherzyki $\text{H}_2$ wydzielają się spokojnym, równym strumieniem, metal ubywa powoli, probówka jest tylko ciepła.'
  - id: probowka-cu
    name: 'Probówka 3: miedź'
    text: 'Miedź leży za wodorem. Kationy $\text{H}^+$ nie potrafią odebrać jej elektronów – nie ma gazu, blaszka zostaje nienaruszona, temperatura się nie zmienia.'
  - id: lupa
    name: Lupa – model drobinowy
    text: 'Powiększenie powierzchni metalu w kwasie: atomy, jony i elektrony (niebieskie kulki ze znakiem minus). Przygaszone jony $\text{Cl}^-$ są obserwatorami.'
```

```scene
model: chemia/ogniwo-volty-i-daniella
title: 'Przypomnij i sprawdź: ogniwo Volty i ogniwo Daniella'
caption: 'Model z laboratorium (liczba drobin i tempo umowne). Podpisy elektrod i równania są ukryte, dopóki nie przejdziesz do kroku „Sprawdź”.'
height: 480
params: { ogniwo: volta, napiecie: 0.85, podpisy: false, jony: false }
controls:
  - id: ogniwo
    label: Ogniwo
    type: choice
    options: [{ value: volta, label: Volty }, { value: daniell, label: Daniella }]
    value: volta
  - { id: podpisy, label: Podpisy i równania, type: toggle, value: false }
steps:
  - title: 'Pytanie 1: anoda, katoda, elektrony'
    text: 'Cynk i miedź stoją w rozcieńczonym kwasie. Która blaszka jest anodą i jaki ma znak? W którą stronę popłyną elektrony w drucie po zamknięciu obwodu?'
    state: { ogniwo: volta, etap: start, podpisy: false, jony: false }
  - title: Sprawdź
    text: 'Anodą (−) jest cynk – tam zachodzi utlenianie. Katodą (+) jest miedź – tam zachodzi redukcja. Elektrony płyną drutem od cynku do miedzi. Kliknij **Zamknij obwód**.'
    state: { ogniwo: volta, etap: start, podpisy: true, jony: false }
  - title: 'Pytanie 2: co płynie w roztworze?'
    text: 'Obwód musi być zamknięty także w zlewce. Co przenosi ładunek w elektrolicie i w którą stronę wędrują drobiny dodatnie, a w którą ujemne?'
    state: { ogniwo: volta, etap: praca, podpisy: true, jony: false }
  - title: Sprawdź
    text: 'W roztworze płyną **jony**, nie elektrony: kationy ku katodzie (+), aniony ku anodzie (−).'
    state: { ogniwo: volta, etap: praca, podpisy: true, jony: true }
    focus: elektrolit
  - title: 'Pytanie 3: dlaczego napięcie spada?'
    text: 'Tak wygląda ogniwo Volty po dłuższej pracy. Co widzisz na miedzi i jak to wpływa na napięcie? Co zmienił w konstrukcji Daniell?'
    state: { ogniwo: volta, etap: koniec, podpisy: false, jony: false }
  - title: Sprawdź
    text: 'Pęcherzyki $\text{H}_2$ oblepiają katodę (polaryzacja) i blokują dostęp jonów. W ogniwie Daniella miedź stoi w roztworze $\text{CuSO}_4$, więc na katodzie osadza się miedź – bez pęcherzyków. Kliknij **Zamknij obwód**.'
    state: { ogniwo: daniell, etap: start, podpisy: true, jony: true }
parts:
  - id: anoda
    name: 'Anoda (−): blaszka cynkowa'
    text: 'Bardziej aktywny metal. Zachodzi tu **utlenianie**: $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$. Kationy cynku przechodzą do roztworu (blaszka robi się cieńsza), a elektrony odpływają drutem – stąd znak minus.'
  - id: katoda
    name: 'Katoda (+): blaszka miedziana'
    text: 'Mniej aktywny metal. Zachodzi tu **redukcja** – elektrony, które dopłynęły drutem, są przyjmowane przez kationy z roztworu: w ogniwie Volty przez $\text{H}^+$ (powstaje $\text{H}_2$), w ogniwie Daniella przez $\text{Cu}^{2+}$ (osadza się miedź). Sama blaszka miedziana się nie roztwarza.'
  - id: elektrolit
    name: Elektrolit
    text: 'Roztwór z jonami. Nie ma w nim swobodnych elektronów – ładunek przenoszą jony: kationy wędrują ku katodzie, aniony ku anodzie. W ogniwie Volty to rozcieńczony kwas, w ogniwie Daniella dwa osobne roztwory: $\text{ZnSO}_4$ i niebieski $\text{CuSO}_4$.'
  - id: klucz
    name: Klucz elektrolityczny
    text: 'Rurka z żelem solnym łącząca dwie zlewki ogniwa Daniella. Przepuszcza jony (zamyka obwód wewnętrzny), ale nie pozwala roztworom się zmieszać. Elektrony przez niego nie płyną.'
  - id: woltomierz
    name: Woltomierz
    text: 'Dołączony do obu blaszek mierzy napięcie ogniwa: świeże ogniwo Volty daje zwykle ok. 0,8–1,0 V, ogniwo Daniella ok. 1,1 V.'
  - id: przewod
    name: Przewód z wyłącznikiem i odbiornikiem
    text: 'Obwód zewnętrzny. Po zamknięciu wyłącznika płyną nim **elektrony** – zawsze od anody (Zn) do katody (Cu) – i po drodze wykonują pracę w odbiorniku.'
  - id: rownania
    name: Równania elektrodowe
    text: 'Po lewej utlenianie na anodzie, po prawej redukcja na katodzie. Licznik pośrodku pokazuje, ile elektronów przeszło drutem – każda para elektronów to jeden atom cynku mniej na anodzie.'
```

## Najczęstsze pułapki na sprawdzianie – jak ich uniknąć?

| Pułapka (częsty błąd) | Jak brzmi poprawna wersja? |
| :--- | :--- |
| Zapisywanie stopnia utlenienia i ładunku tak samo (np. $\text{Mg}^{+2}$ zamiast $\text{Mg}^{2+}$) | **Ładunek jonu:** cyfra arabska przed znakiem ($\text{Mg}^{2+}$, $\text{O}^{2-}$). **Stopień utlenienia:** znak przed liczbą rzymską ($+\text{II}$, $-\text{II}$, a dla formy elementarnej $0$). |
| Przypisywanie stopnia utlenienia $-\text{I}$ cząsteczce $\text{Cl}_2$ albo $+\text{I}$ cząsteczce $\text{H}_2$ | W każdej substancji prostej (formie elementarnej: $\text{Cl}_2, \text{H}_2, \text{O}_2, \text{S}_8, \text{Zn}$) stopień utlenienia wynosi dokładnie **$0$**! |
| Mylenie utleniacza z procesem utleniania | Role działają na krzyż: **utleniacz** sam się **redukuje** (zabiera $\text{e}^-$), a **reduktor** sam się **utlenia** (oddaje $\text{e}^-$). |
| Pisanie, że w roztworze elektrolitu płyną elektrony | Swobodne elektrony płyną **wyłącznie w metalowych przewodach i elektrodach**. W roztworze elektrolitu prąd przenoszą wyłącznie **jony**! |
| Uznanie, że w ogniwie Volty z kwasem to miedź reaguje z kwasem, bo na niej widać bąbelki | Miedź leży za wodorem i nie roztwarza się w kwasie. Na miedzi redukują się jony $\text{H}^+$ dzięki elektronom dopływającym drutem z anody cynkowej! |
| Stwierdzenie, że kryształy jonowe i metale są równie kruche (lub równie dobrze przewodzą w stanie stałym) | **Metale** są kowalne i przewodzą prąd już w stanie stałym (swobodne elektrony). **Kryształy jonowe** są kruche i w stanie stałym są izolatorami (przewodzą dopiero po stopieniu lub w roztworze). |

## Interaktywny trening przed sprawdzianem

```order
title: Trening 1 – Szereg elektrochemiczny
task: 'Ułóż podane pierwiastki zgodnie z szeregiem elektrochemicznym – od NAJSILNIEJSZEGO REDUKTORA (najaktywniejszego metalu) do metalu najbardziej szlachetnego.'
items:
  - 'Sód ($\text{Na}$)'
  - 'Magnez ($\text{Mg}$)'
  - 'Cynk ($\text{Zn}$)'
  - 'Żelazo ($\text{Fe}$)'
  - 'Wodór ($\text{H}$)'
  - 'Miedź ($\text{Cu}$)'
  - 'Srebro ($\text{Ag}$)'
```

```match
title: Trening 2 – Połącz proces lub cechę z odpowiednim opisem
task: Dopasuj lewą kolumnę do pasującego opisu po prawej stronie.
pairs:
  - { left: '$\text{Mg} + 2\text{H}^+ \to \text{Mg}^{2+} + \text{H}_2\uparrow$', right: 'Zapis jonowy skrócony reakcji aktywnego metalu z rozcieńczonym kwasem solnym' }
  - { left: '$\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$', right: 'Proces utleniania zachodzący na anodzie (`-`) w ogniwie Volty i Daniella' }
  - { left: '$\text{Cu}^{2+} + 2\text{e}^- \to \text{Cu}$', right: 'Proces redukcji na katodzie (`+`) w ogniwie Daniella (bez pęcherzyków $\text{H}_2$)' }
  - { left: '$\text{Na}^+, \text{Mg}^{2+}, \text{O}^{2-}, \text{F}^-$', right: 'Cztery jony proste o konfiguracji elektronowej neonu ($K^2 L^8$)' }
  - { left: 'Poślizg warstw kationów w morzu elektronów', right: 'Mikroskopowa przyczyna kowalności i ciągliwości metali' }
```

### Zadania przekrojowe z rozwiązaniami

```reveal
title: 'Zadanie powtórkowe 1: Trendy i jony proste w okresie 3'
prompt: 'Dane są cztery pierwiastki okresu 3: $\text{Na}$, $\text{Mg}$, $\text{Si}$, $\text{Cl}$. (a) Sklasyfikuj każdy z nich jako metal, niemetal lub metaloid. (b) Wskaż pierwiastek o największym oraz o najmniejszym promieniu atomowym i uzasadnij wybór. (c) Zapisz wzory jonów prostych tworzonych przez $\text{Na}$, $\text{Mg}$ i $\text{Cl}$ oraz wskaż gazy szlachetne o takich samych konfiguracjach elektronowych.'
hint: 'Wszystkie cztery pierwiastki mają 3 powłoki elektronowe, a różnią się liczbą protonów w jądrze ($Z = 11, 12, 14, 17$).'
answer: '**(a)** Metale: $\text{Na}$, $\text{Mg}$; metaloid: $\text{Si}$; niemetal: $\text{Cl}$. **(b)** Największy promień ma **$\text{Na}$**, a najmniejszy **$\text{Cl}$** – ponieważ wszystkie mają po 3 powłoki, rosnący ładunek jądra od $+11$ do $+17$ coraz silniej ściąga powłokę walencyjną w kierunku jądra. **(c)** $\text{Na}^+$ i $\text{Mg}^{2+}$ mają konfigurację neonu ($\text{Ne}$, $10\text{e}^-$), natomiast $\text{Cl}^-$ ma konfigurację argonu ($\text{Ar}$, $18\text{e}^-$).'
```

```reveal
title: 'Zadanie powtórkowe 2: Analiza redoks i wybór metalu do doświadczenia'
prompt: 'Do dwóch probówek z rozcieńczonym kwasem solnym ($\text{HCl(aq)}$) wrzucono: do pierwszej opiłki cynku ($\text{Zn}$), a do drugiej opiłki miedzi ($\text{Cu}$). Opisz obserwacje w obu probówkach, zapisz równanie zachodzącej reakcji w formie jonowej skróconej, określ stopnie utlenienia wszystkich atomów i jonów w tym równaniu oraz wskaż utleniacz i reduktor.'
hint: 'Pamiętaj o położeniu $\text{Zn}$ i $\text{Cu}$ względem wodoru $(\text{H})$ w szeregu elektrochemicznym oraz o pominięciu jonów obserwatorów $\text{Cl}^-$.'
answer: '**Obserwacje:** W probówce z cynkiem wydzielają się równomiernie pęcherzyki bezbarwnego gazu ($\text{H}_2$), cynk powoli się roztwarza, a probówka lekko się nagrzewa. W probówce z miedzią brak objawów reakcji ($\text{Cu}$ leży za wodorem). **Zapis jonowy skrócony:** $\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$. **Stopnie utlenienia:** $\text{Zn}^0 \to \text{Zn}^{+\text{II}}$ (utlenianie) oraz $\text{H}^{+\text{I}} \to \text{H}_2^0$ (redukcja). **Reduktor:** $\text{Zn}$; **utleniacz:** $\text{H}^+$.'
```

```reveal
title: 'Zadanie powtórkowe 3: Diagnostyka ogniwa Volty'
prompt: 'Zbudowano ogniwo z blaszek cynkowej ($\text{Zn}$) i miedzianej ($\text{Cu}$) w rozcieńczonym roztworze $\text{H}_2\text{SO}_4$. (a) Która elektroda jest anodą, a która katodą i jakie mają znaki? (b) W którą stronę płyną elektrony w drucie, a w którą stronę wędrują jony $\text{SO}_4^{2-}$ w roztworze? (c) Dlaczego po kilku minutach napięcie spada i jak rozwiązuje ten problem ogniwo Daniella?'
hint: 'Anoda w ogniwie = bardziej aktywny metal (`-`), tu zachodzi utlenianie. Aniony mają ładunek ujemny i równoważą powstające kationy $\text{Zn}^{2+}$.'
answer: '**(a)** Anodą (`-`) jest cynk ($\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$), a katodą (`+`) jest miedź ($2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$). **(b)** Elektrony płyną przewodem zewnętrznym od anody ($\text{Zn}$, `-`) do katody ($\text{Cu}$, `+`). Aniony $\text{SO}_4^{2-}$ wędrują w elektrolicie w stronę **anody (`-`)**, równoważąc ładunek powstających tam kationów $\text{Zn}^{2+}$. **(c)** Napięcie spada na skutek **polaryzacji** katody miedzianej izolującymi pęcherzykami $\text{H}_2$. W ogniwie Daniella katoda $\text{Cu}$ jest zanurzona w roztworze $\text{CuSO}_4$, więc zamiast gazu $\text{H}_2$ osadza się na niej czysta miedź ($\text{Cu}^{2+} + 2\text{e}^- \to \text{Cu}$).'
```

## Mini-quiz powtórkowy

```quiz
title: 'Mini-quiz: szybka weryfikacja wiedzy z rozdziału 4'
questions:
  - question: 'Który szereg poprawnie pokazuje spadek aktywności chemicznej fluorowców (grupa 17)?'
    options:
      - text: '$\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$'
        correct: true
      - text: '$\text{I}_2 > \text{Br}_2 > \text{Cl}_2 > \text{F}_2$'
        feedback: 'To odwrotny kierunek – w dół grupy 17 rośnie promień atomowy i niemetale coraz słabiej przyciągają elektrony.'
      - text: '$\text{Cl}_2 > \text{F}_2 > \text{Br}_2 > \text{I}_2$'
        feedback: 'Fluor ($\text{F}_2$) jest najmniejszym i najbardziej elektroujemnym fluorowcem, więc wykazuje najwyższą aktywność.'
  - question: 'Co bezpośrednio odpowiada za kowalność i przewodnictwo elektryczne miedzi w stanie stałym?'
    options:
      - text: 'Wiązanie metaliczne – ruchliwe „morze” zdelokalizowanych elektronów otaczające sieć dodatnich kationów.'
        correct: true
      - text: 'Silne kierunkowe wiązania kowalencyjne między parami atomów miedzi.'
        feedback: 'Kierunkowe wiązania kowalencyjne w kryształach atomowych (jak diament) powodują twardość i kruchość, a nie kowalność.'
      - text: 'Naprzemiennie ułożone kationy $\text{Cu}^{2+}$ i aniony $\text{Cu}^{2-}$.'
        feedback: 'Metale nie tworzą w swoich kryształach ujemnych anionów.'
  - question: 'Jaki jest stopień utlenienia pierwiastków w zapisie: $\text{Mg}$, $\text{H}_2$, $\text{S}^{2-}$, $\text{Ca}^{2+}$ (w tej właśnie kolejności)?'
    options:
      - text: '$0$, $0$, $-\text{II}$, $+\text{II}$'
        correct: true
      - text: '$+\text{II}$, $+\text{I}$, $-\text{II}$, $+\text{II}$'
        feedback: 'Zarówno metaliczny magnez ($\text{Mg}$), jak i gazowy wodór ($\text{H}_2$) są pierwiastkami w formie elementarnej – ich stopień utlenienia wynosi $0$.'
      - text: '$0$, $+\text{I}$, $-\text{II}$, $+\text{II}$'
        feedback: 'W cząsteczce $\text{H}_2$ dwa identyczne atomy wodoru nie zabierają sobie elektronów – stopień utlenienia wynosi $0$.'
  - question: 'W reakcji $\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu}$:'
    options:
      - text: '$\text{Zn}$ jest reduktorem (ulega utlenieniu), a $\text{Cu}^{2+}$ jest utleniaczem (ulega redukcji).'
        correct: true
      - text: '$\text{Zn}$ jest utleniaczem (ulega utlenieniu), a $\text{Cu}^{2+}$ jest reduktorem.'
        feedback: 'Reduktor sam się utlenia, a utleniacz sam się redukuje!'
      - text: '$\text{Cu}^{2+}$ jest reduktorem, ponieważ oddaje 2 elektrony.'
        feedback: 'Stopień utlenienia miedzi maleje z $+\text{II}$ do $0$, czyli jon $\text{Cu}^{2+}$ przyjmuje 2 elektrony.'
  - question: 'Które z poniższych metali wyprą wodór z rozcieńczonego kwasu solnego $\text{HCl(aq)}$?'
    options:
      - text: 'Magnez ($\text{Mg}$) i cynk ($\text{Zn}$), ale nie miedź ($\text{Cu}$) i srebro ($\text{Ag}$).'
        correct: true
      - text: 'Wszystkie metale, ponieważ każdy metal reaguje z każdym kwasem.'
        feedback: 'Metale leżące w szeregu elektrochemicznym za wodorem ($\text{Cu, Ag, Au}$) nie wypierają wodoru z kwasów nieutleniających.'
      - text: 'Tylko miedź i srebro.'
        feedback: 'Odwrotnie – to właśnie miedź i srebro leżą za wodorem.'
  - question: 'W pracującym ogniwie Volty ($\text{Zn}$/$\text{Cu}$ w rozcieńczonym kwasie):'
    options:
      - text: 'elektrony płyną drutem od anody ($\text{Zn}$, `-`) do katody ($\text{Cu}$, `+`), a kationy w roztworze wędrują ku katodzie (`+`).'
        correct: true
      - text: 'elektrony płyną drutem od katody ($\text{Cu}$, `+`) do anody ($\text{Zn}$, `-`).'
        feedback: 'Źródłem elektronów jest utleniający się cynk (anoda `-`), więc elektrony płyną od $\text{Zn}$ do $\text{Cu}$.'
      - text: 'kationy w roztworze wędrują w stronę anody (`-`), a aniony w stronę katody (`+`).'
        feedback: 'W ogniwie galwanicznym kationy ($\text{H}^+$) wędrują ku katodzie (`+`), gdzie ulegają redukcji, a aniony ku anodzie (`-`), równoważąc nowe kationy $\text{Zn}^{2+}$.'
```

## Podsumowanie – checklista przed sprawdzianem

Sprawdź, czy przed rozwiązaniem sprawdzianu potrafisz swobodnie wykonać poniższe zadania:

- [ ] rozpoznać **metal, niemetal i metaloid** z układu okresowego oraz wyjaśnić trendy promienia, elektroujemności i aktywności w grupach i okresach;
- [ ] opisać **wiązanie metaliczne** i wytłumaczyć nim przewodnictwo, kowalność, ciągliwość i połysk metali w kontraście do kryształów jonowych;
- [ ] zapisać wzory **jonów prostych** grup 1, 2, 16 i 17 i powiązać je z konfiguracją najbliższego gazu szlachetnego;
- [ ] określić **stopień utlenienia** formy elementarnej ($0$) oraz jonu prostego, a także wskazać **utlenianie, redukcję, utleniacz i reduktor**;
- [ ] przewidzieć reakcje $\text{Mg}$, $\text{Zn}$ i $\text{Cu}$ z rozcieńczonym $\text{HCl}$ na podstawie **szeregu elektrochemicznego** i zapisać równania w formie **jonowej skróconej**;
- [ ] narysować schemat **ogniwa Volty**, wskazać kierunek przepływu elektronów i jonów oraz zapisać **równania elektrodowe i sumaryczne**.
