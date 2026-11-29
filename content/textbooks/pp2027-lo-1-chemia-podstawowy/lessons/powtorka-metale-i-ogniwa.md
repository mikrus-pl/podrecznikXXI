---
title: "Powtórka: metale, stopnie utlenienia, redoks i ogniwa galwaniczne"
requirements: ["III.1", "III.2", "III.3", "III.4", "III.5", "III.6", "III.7"]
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

Cały rozdział 4 układa się w jeden przejrzysty łańcuch przyczynowo-skutkowy. Każdy temat, który pojawił się w ostatnich lekcjach, wynika bezpośrednio z poprzedniego:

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

## Fiszki kluczowych pojęć (III.1–III.7)

Przejrzyj po kolei wszystkie 10 kart. Zanim odwrócisz kartę, spróbuj głośno lub w myślach sformułować odpowiedź własnymi słowami.

```flashcards
title: 'Fiszki powtórkowe: cały rozdział 4'
cards:
  - { front: 'Metaloidy (półmetale) – gdzie leżą i czym się wyróżniają?', back: 'Leżą wzdłuż granicy schodkowej ($\text{B, Si, Ge, As, Sb, Te}$). Łączą cechy metali (często połysk) i niemetali (kruchość); wykazują **półprzewodnictwo** (np. krzem $\text{Si}$ w mikroprocesorach i fotowoltaice).' }
  - { front: 'Trendy w dół grupy vs w prawo w okresie', back: '**W dół grupy:** przybywa powłok $\to$ rośnie promień, maleje elektroujemność, rośnie aktywność metali ($\text{Li} < \text{Na} < \text{K}$), maleje aktywność niemetali ($\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$). **W prawo w okresie:** rośnie ładunek jądra przy tej samej liczbie powłok $\to$ maleje promień, rośnie elektroujemność i charakter niemetaliczny.' }
  - { front: 'Wiązanie metaliczne', back: 'Bezkierunkowe oddziaływanie elektrostatyczne między dodatnimi **kationami metalu** w sieci krystalicznej a **„morzem” swobodnych, zdelokalizowanych elektronów**. Tłumaczy przewodnictwo elektryczne, cieplne, kowalność i połysk.' }
  - { front: 'Jony proste grup 1, 2, 16 i 17', back: 'Grupa 1: $\text{Li}^+, \text{Na}^+, \text{K}^+$ (oddają $1\text{e}^-$); grupa 2: $\text{Mg}^{2+}, \text{Ca}^{2+}$ (oddają $2\text{e}^-$); grupa 16: $\text{O}^{2-}, \text{S}^{2-}$ (przyjmują $2\text{e}^-$); grupa 17: $\text{F}^-, \text{Cl}^-, \text{Br}^-, \text{I}^-$ (przyjmują $1\text{e}^-$) – aby osiągnąć konfigurację gazu szlachetnego.' }
  - { front: 'Stopień utlenienia – dwie złote reguły', back: '1) Pierwiastek w formie elementarnej ($\text{Na, Mg, Zn, H}_2, \text{Cl}_2, \text{O}_2$) zawsze ma stopień utlenienia **$0$**. 2) Jon prosty ma stopień utlenienia równy ładunkowi, zapisany znakiem i liczbą rzymską ($\text{Mg}^{+\text{II}}, \text{Cl}^{-\text{I}}, \text{O}^{-\text{II}}$).' }
  - { front: 'Utlenianie vs redukcja', back: '**Utlenianie** = oddawanie elektronów, stopień utlenienia **rośnie**. **Redukcja** = przyjmowanie elektronów, stopień utlenienia **maleje**.' }
  - { front: 'Reduktor vs utleniacz', back: '**Reduktor** oddaje elektrony i sam ulega utlenieniu (np. metale $\text{Mg}, \text{Zn}$). **Utleniacz** przyjmuje elektrony i sam ulega redukcji (np. $\text{Cl}_2, \text{O}_2$, jony $\text{H}^+$ i $\text{Cu}^{2+}$).' }
  - { front: 'Szereg elektrochemiczny metali', back: '$\text{K, Na, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au}$. Metale **przed wodorem** wypierają $\text{H}_2$ z kwasów nieutleniających (np. $\text{HCl}$), a metale **za wodorem** – nie reagują z $\text{HCl}$.' }
  - { front: 'Równania elektrodowe ogniwa Volty ($\text{Zn}$/$\text{Cu}$ w kwasie)', back: 'Anoda (`-`, utlenianie): $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$. Katoda (`+`, redukcja): $2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$. Sumarycznie: $\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$.' }
  - { front: 'Kierunek przepływu elektronów i jonów w ogniwie', back: 'W przewodzie zewnętrznym płyną **elektrony** od anody (`-`, $\text{Zn}$) do katody (`+`, $\text{Cu}$). W elektrolicie płyną **jony**: kationy ku katodzie (`+`), aniony ku anodzie (`-`).' }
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

Sprawdź, czy przed rozwiązaniem sprawdzianu potrafisz swobodnie:
- [ ] rozpoznać **metal, niemetal i metaloid** na podstawie położenia w układzie okresowym oraz wyjaśnić trendy promienia, elektroujemności i aktywności w grupach i okresach (`III.2`);
- [ ] opisać **wiązanie metaliczne** i wytłumaczyć nim przewodnictwo, kowalność, ciągliwość i połysk metali w kontraście do kryształów jonowych (`III.3`);
- [ ] zapisać wzory **jonów prostych** grup 1, 2, 16 i 17 i powiązać je z konfiguracją gazu szlachetnego (`III.4`);
- [ ] określić **stopień utlenienia** formy elementarnej ($0$) oraz jonu prostego, a także wskazać **utlenianie, redukcję, utleniacz i reduktor** (`III.1`, `III.5`);
- [ ] przewidzieć zachowanie $\text{Mg}$, $\text{Zn}$ i $\text{Cu}$ wobec rozcieńczonego $\text{HCl}$ na podstawie **szeregu elektrochemicznego** i zapisać równania w formie **jonowej skróconej** (`III.6`);
- [ ] narysować schemat **ogniwa Volty**, wskazać kierunek przepływu elektronów i jonów oraz zapisać **równania elektrodowe i sumaryczne** (`III.7`).
