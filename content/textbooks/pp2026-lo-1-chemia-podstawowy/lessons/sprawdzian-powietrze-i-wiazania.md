---
title: "Sprawdzian: powietrze i chemia środowiska"
requirements: ["II.1", "II.3", "III.1", "III.2", "III.4", "IV.2", "VI.1", "VII.3", "VII.4", "VII.9", "VII.11", "XXII.2", "XXII.3"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz kompleksowo opanowanie całego rozdziału o powietrzu, wiązaniach i chemii środowiska w części testowej oraz w zadaniach otwartych,'
  - 'samodzielnie ocenisz swoje rozwiązania za pomocą klucza punktowania i zdiagnozujesz zagadnienia wymagające powtórki.'
keywords: [sprawdzian, powietrze, konfiguracja elektronowa, wiązanie kowalencyjne, wzór elektronowy, elektroujemność, dipol, wodór, tlen, dwutlenek węgla, kwaśne opady, pyły PM]
---

## Zasady pracy ze sprawdzianem

Chemia atmosfery i wiązań kowalencyjnych tłumaczy zjawiska, które widzisz każdego dnia: od składu powietrza i działania dipola wody po rozpoznawanie gazów w pracowni, kwaśne opady oraz smog pyłowy. Ten sprawdzian jest zaplanowany na **45 minut** samodzielnej pracy i sprawdza wszystkie umiejętności z tego rozdziału.

Rzetelne rozwiązanie zestawu pokaże, które zagadnienia opanowano już pewnie, a które warto szybko uzupełnić przed kolejnym działem o związkach jonowych i stechiometrii. Podczas pracy możesz korzystać z układu okresowego pierwiastków oraz tabeli elektroujemności w skali Paulinga (najważniejsze wartości podano przy zadaniach).

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie przed sprawdzianem'
prompt: 'Jeśli chcesz rzucić okiem na najważniejsze reguły przed startem lub po sprawdzeniu wyniku, otwórz wybraną kartę.'
tabs:
  - label: 'Pełna powtórka rozdziału'
    text: 'Zestawienie 8 konfiguracji pierwiastków powietrza, 6 wzorów elektronowych, 9 obowiązkowych równań oraz najczęstszych pułapek sprawdzianowych.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/powtorka-powietrze-i-wiazania
    linkLabel: 'Wróć do powtórki rozdziału'
  - label: 'Wiązania kowalencyjne i wzory Lewisa'
    text: 'Wiązania pojedyncze, podwójne i potrójne powstają przez uwspólnianie par elektronowych, a pozostałe elektrony walencyjne tworzą wolne pary.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: 'Wróć do lekcji o wzorach elektronowych'
  - label: 'Polaryzacja wiązań i dipol wody'
    text: 'O polarności całej cząsteczki decyduje nie tylko $\Delta E$ wiązań, lecz także jej kształt: kątowe $\text{H}_2\text{O}$ jest dipolem, a liniowe $\text{CO}_2$ jest niepolarne.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: 'Wróć do lekcji o dipolu wody'
  - label: 'Kwaśne opady i pyły PM'
    text: 'Tlenki $\text{SO}_2$ i $\text{CO}_2$ z wodą tworzą kwasy dysocjujące stopniowo, a pyły $\text{PM}_{2{,}5}$ ($\le 2{,}5\ \mu\text{m}$) mogą przenikać do krwiobiegu.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/kwasne-opady-i-zakwaszanie-oceanow
    linkLabel: 'Wróć do lekcji o kwaśnych opadach'
```

```callout
kind: wskazowka
title: Jak pracować uczciwie i obliczyć wynik?
text: |
  1. Najpierw rozwiąż **Część A (test zamknięty – 10 zadań, 10 pkt)** i zanotuj swój wynik.
  2. Następnie weź kartkę papieru i zapisz pełne rozwiązania **Części B (8 zadań otwartych – 20 pkt)** – z rysunkami wzorów elektronowych i równaniami reakcji!
  3. Dopiero po ukończeniu zadania rozwiń klucz odpowiedzi i przyznaj sobie punkty zgodnie ze schematem. Łącznie do zdobycia jest **$30$ punktów**.
```

---

## Część A: Test zamknięty (10 pkt – po 1 pkt za każde pytanie)

```quiz
title: 'Część A – test przekrojowy'
questions:
  - question: '1. Który szereg wymienia składniki powietrza w kolejności: składnik główny, składnik śladowy (gaz szlachetny), zanieczyszczenie powietrza z transportu?'
    options:
      - text: '$\text{O}_2$, $\text{Ne}$, $\text{NO}_2$'
        correct: true
      - text: '$\text{Ar}$, $\text{N}_2$, $\text{CO}_2$'
        feedback: 'Azot ($\text{N}_2$, ok. $78\%$) jest głównym składnikiem powietrza, a nie śladowym gazem szlachetnym.'
      - text: '$\text{SO}_2$, $\text{He}$, $\text{O}_2$'
        feedback: 'Dwutlenek siarki ($\text{SO}_2$) jest zanieczyszczeniem, a tlen ($\text{O}_2$) głównym składnikiem powietrza.'
  - question: '2. Która para zapisów podaje bezbłędną konfigurację powłokową atomu węgla ($Z = 6$) oraz atomu siarki ($Z = 16$)?'
    options:
      - text: '$\text{C}: \text{K}^2\text{L}^4$ oraz $\text{S}: \text{K}^2\text{L}^8\text{M}^6$'
        correct: true
      - text: '$\text{C}: \text{K}^4\text{L}^2$ oraz $\text{S}: \text{K}^2\text{L}^8\text{M}^6$'
        feedback: 'Powłoka $\text{K}$ mieści maksymalnie $2$ elektrony.'
      - text: '$\text{C}: \text{K}^2\text{L}^4$ oraz $\text{S}: \text{K}^2\text{L}^6\text{M}^8$'
        feedback: 'Najpierw zapełniamy całkowicie powłokę $\text{L}$ (do $8$ elektronów), a pozostałe $6$ trafia na powłokę $\text{M}$.'
  - question: '3. Ile elektronów walencyjnych mają kolejno atomy: wapnia ($\text{Ca}$, grupa 2), glinu ($\text{Al}$, grupa 13) i chloru ($\text{Cl}$, grupa 17)?'
    options:
      - text: '$2$, $3$, $7$'
        correct: true
      - text: '$2$, $13$, $17$'
        feedback: 'Dla grup 13–17 liczbę elektronów walencyjnych obliczamy jako numer grupy minus $10$.'
      - text: '$2$, $3$, $1$'
        feedback: 'Chlor w grupie 17 ma $7$ elektronów walencyjnych (brakuje mu $1$ elektronu do oktetu, ale posiada ich $7$).'
  - question: '4. Dlaczego atomy argonu ($\text{Ar}$) w powietrzu występują pojedynczo, a atomy chloru ($\text{Cl}$) lub tlenu ($\text{O}$) łączą się w cząsteczki dwuatomowe?'
    options:
      - text: 'Atom argonu ma już trwały oktet elektronowy ($\text{K}^2\text{L}^8\text{M}^8$), a atomy tlenu i chloru muszą uwspólnić pary elektronowe, aby uzyskać oktet.'
        correct: true
      - text: 'Atom argonu nie posiada żadnych elektronów na powłoce walencyjnej.'
        feedback: 'Argon ma aż $8$ elektronów na powłoce walencyjnej $\text{M}$ – to ich kompletna ósemka zapewnia mu trwałość.'
      - text: 'Argon jest zbyt ciężki, by tworzyć wiązania kowalencyjne.'
        feedback: 'O tworzeniu wiązań decyduje konfiguracja walencyjna, a nie masa atomowa (cięższy od argonu brom czy jod bez trudu tworzą cząsteczki $\text{Br}_2$, $\text{I}_2$).'
  - question: '5. W której z poniższych cząsteczek występują łącznie dwa wiązania podwójne oraz cztery wolne pary elektronowe?'
    options:
      - text: '$\text{CO}_2$'
        correct: true
      - text: '$\text{O}_2$'
        feedback: 'W $\text{O}_2$ jest tylko JEDNO wiązanie podwójne (oraz cztery wolne pary).'
      - text: '$\text{N}_2$'
        feedback: 'W $\text{N}_2$ występuje jedno wiązanie potrójne oraz dwie wolne pary.'
      - text: '$\text{H}_2\text{O}$'
        feedback: 'W $\text{H}_2\text{O}$ występują dwa wiązania pojedyncze oraz dwie wolne pary.'
  - question: '6. Zespół otrzymał gaz w reakcji marmuru ($\text{CaCO}_3$) z kwasem solnym ($\text{HCl}$). Jak należy go zebrać i jaki wynik da próba z wodą wapienną?'
    options:
      - text: 'W probówce ustawionej dnem do dołu; gaz spowoduje białe mętnienie wody wapiennej.'
        correct: true
      - text: 'W probówce ustawionej dnem do góry; woda wapienna pozostanie klarowna.'
        feedback: 'Powstający gaz to $\text{CO}_2$ ($44\ \text{u} > 29\ \text{u}$), czyli gaz znacznie cięższy od powietrza, który powoduje mętnienie wody wapiennej.'
      - text: 'W probówce ustawionej dnem do dołu; po zbliżeniu żarzącego się łuczywka drewno się zapali.'
        feedback: 'Żarzące się łuczywko zapala się w tlenie ($\text{O}_2$), natomiast w $\text{CO}_2$ natychmiast gaśnie.'
  - question: '7. Dane są elektroujemności w skali Paulinga: $\text{H} = 2{,}2$, $\text{C} = 2{,}5$, $\text{N} = 3{,}0$, $\text{O} = 3{,}4$. W którym wiązaniu ładunek cząstkowy $\delta^-$ znajduje się przy atomie tlenu, a wartość $\Delta E$ wynosi $0{,}9$?'
    options:
      - text: '$\text{C}=\text{O}$'
        correct: true
      - text: '$\text{O}-\text{H}$'
        feedback: 'Dla $\text{O}-\text{H}$ różnica elektroujemności wynosi $3{,}4 - 2{,}2 = 1{,}2$, a nie $0{,}9$.'
      - text: '$\text{O}=\text{O}$'
        feedback: 'Dla $\text{O}=\text{O}$ różnica wynosi $\Delta E = 0$, więc nie ma ładunków cząstkowych.'
  - question: '8. Które zdanie najdokładniej wyjaśnia, dlaczego cząsteczka wody ($\text{H}_2\text{O}$) jest dipolem elektrycznym?'
    options:
      - text: 'Wiązania $\text{O}-\text{H}$ są silnie spolaryzowane ($\Delta E = 1{,}2$), a kątowy kształt cząsteczki (ok. $104{,}5^\circ$) sprawia, że przesunięcia ładunków nie znoszą się, lecz tworzą biegun $\delta^-$ przy tlenie i $\delta^+$ przy wodorach.'
        correct: true
      - text: 'Cząsteczka wody ma kształt liniowy ($180^\circ$), dzięki czemu tlen może przyciągać oba atomy wodoru w przeciwnych kierunkach.'
        feedback: 'Kształt liniowy prowadziłby do zniesienia się polaryzacji (jak w $\text{CO}_2$). Woda jest kątowa!'
      - text: 'Woda rozpada się całkowicie na jony $\text{H}^+$ i $\text{O}^{2-}$ w każdej cząsteczce.'
        feedback: 'W cząsteczce wody wiązania $\text{O}-\text{H}$ są kowalencyjne spolaryzowane z ładunkami cząstkowymi $\delta^+$ i $\delta^-$, a nie wiązaniami jonowymi.'
  - question: '9. Wskaż równanie przedstawiające reakcję $\text{SO}_2$ z wodą oraz pierwszy etap dysocjacji powstałego kwasu.'
    options:
      - text: '$\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3$ oraz $\text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HSO}_3^-$'
        correct: true
      - text: '$\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_4$ oraz $\text{H}_2\text{SO}_4 \xrightarrow{\text{H}_2\text{O}} 2\text{ H}^+ + \text{SO}_4^{2-}$'
        feedback: 'Z $\text{SO}_2$ i wody powstaje kwas siarkowy(IV) $\text{H}_2\text{SO}_3$ (a nie $\text{H}_2\text{SO}_4$), ponadto pierwszy etap dysocjacji odłącza jeden jon $\text{H}^+$.'
      - text: '$\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3$ oraz $\text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} 2\text{ H}^+ + \text{SO}_3^{2-}$'
        feedback: 'Drugie równanie pokazuje sumaryczną dysocjację obu etapów zamiast pierwszego etapu.'
  - question: '10. Które zdanie o pyłach zawieszonych jest PRAWDZIWE?'
    options:
      - text: 'Cząstki $\text{PM}_{2{,}5}$ mają średnicę $\le 2{,}5\ \mu\text{m}$ (ponad $20$ razy mniej niż grubość ludzkiego włosa) i mogą przenikać z pęcherzyków płucnych do krwiobiegu.'
        correct: true
      - text: '„Niska emisja” oznacza niewielkie zanieczyszczenie powietrza pochodzące z wysokich kominów elektrowni.'
        feedback: 'Niska emisja to emisja z NISKICH kominów (poniżej $40\ \text{m}$, głównie domowych pieców) i rur wydechowych – zimą jest główną przyczyną wysokiego smogu.'
      - text: 'Aerozol morski i popiół wulkaniczny zaliczamy do antropogenicznych źródeł pyłów.'
        feedback: 'Zarówno aerozol morski, jak i popiół wulkaniczny to naturalne źródła pyłów zawieszonych.'
```

---

## Część B: Zadania otwarte z kluczem odpowiedzi (20 pkt)

Rozwiąż każde zadanie na kartce, a następnie rozwiń klucz i sprawdź swoje punkty.

```reveal
title: 'Zadanie 1 (2 pkt) – Skład i pochodzenie gazów w powietrzu'
prompt: 'Spośród gazów: $\text{N}_2$, $\text{Ar}$, $\text{CH}_4$, $\text{SO}_2$, $\text{NO}_2$ wskaż: (a) główny składnik powietrza będący gazem szlachetnym, (b) gaz cieplarniany występujący w ilościach śladowych. Następnie dla gazów $\text{CH}_4$ oraz $\text{NO}_2$ podaj po jednym źródle naturalnym i po jednym źródle antropogenicznym.'
hint: 'Pamiętaj, że argon ma udział ok. $0{,}93\%$, a metan jest śladowym gazem cieplarnianym.'
answer: |
  - **(a)** Główny składnik będący gazem szlachetnym: **argon ($\text{Ar}$)** (ok. $0{,}93\%$). **(b)** Śladowy gaz cieplarniany: **metan ($\text{CH}_4$)**. *(1 pkt za oba poprawne wskazania)*
  - **Źródła $\text{CH}_4$:** naturalne – np. mokradła/torfowiska, fermentacja beztlenowa; antropogeniczne – np. hodowla bydła, wysypiska odpadów, wydobycie paliw. **Źródła $\text{NO}_2$:** naturalne – np. wyładowania atmosferyczne podczas burz, bakterie glebowe; antropogeniczne – np. silniki spalinowe (transport), elektrociepłownie. *(1 pkt za poprawne pary źródeł dla obu gazów)*
```

```reveal
title: 'Zadanie 2 (2 pkt) – Powłoki i elektrony walencyjne'
prompt: 'Korzystając z układu okresowego: (a) zapisz powłokowe konfiguracje elektronowe atomów azotu ($\text{N}$), siarki ($\text{S}$) oraz argonu ($\text{Ar}$); (b) podaj liczbę elektronów walencyjnych dla atomów magnezu ($\text{Mg}$, grupa 2) i bromu ($\text{Br}$, grupa 17) oraz wskaż, który z wymienionych pierwiastków ($\text{N, S, Ar, Mg, Br}$) ma taki sam układ elektronów na powłoce walencyjnej jak neon ($\text{Ne}$).'
hint: 'Dla $\text{N}$, $\text{S}$, $\text{Ar}$ sprawdź numer okresu i liczbę atomową $Z$; dla grup 13–17 odejmij $10$ od numeru grupy.'
idea: 'Liczba atomowa $Z$ to liczba elektronów w obojętnym atomie, a numer okresu – liczba zajętych powłok. Elektrony zajmują najpierw powłoki najbliżej jądra: $\text{K}$ mieści $2$, $\text{L}$ – $8$. W grupach 1–2 liczba elektronów walencyjnych to numer grupy, w grupach 13–17 – numer grupy minus $10$.'
parts:
  - label: 'a) azot ($Z = 7$, 2. okres)'
    steps:
      - text: 'Powłoka $\text{K}$ bierze $2$ elektrony z siedmiu:'
        eq: '7 - 2 = 5'
        op: 'Reszta trafia na powłokę $\text{L}$'
        why: 'Azot leży w 2. okresie – ma dwie powłoki. $\text{L}$ mieści do $8$ elektronów, więc pozostałe $5$ się na niej zmieści.'
    final: '\text{N}:\ \text{K}^2\text{L}^5'
  - label: 'a) siarka ($Z = 16$, 3. okres)'
    steps:
      - text: 'Powłoki $\text{K}$ i $\text{L}$ biorą $2 + 8$ elektronów z szesnastu:'
        eq: '16 - 2 - 8 = 6'
        op: 'Reszta trafia na powłokę $\text{M}$'
        why: '3. okres to trzy powłoki. $\text{K}$ i $\text{L}$ są pełne, bo elektrony zajmują najpierw powłoki najbliżej jądra – na ostatnią, $\text{M}$, zostaje $6$.'
    final: '\text{S}:\ \text{K}^2\text{L}^8\text{M}^6'
  - label: 'a) argon ($Z = 18$, 3. okres)'
    steps:
      - eq: '18 - 2 - 8 = 8'
        op: 'Reszta trafia na powłokę $\text{M}$'
        why: 'Argon ma o $2$ elektrony więcej niż siarka – dopełniają one powłokę $\text{M}$ do ośmiu. To pełny oktet, jak u każdego gazu szlachetnego (poza helem).'
    final: '\text{Ar}:\ \text{K}^2\text{L}^8\text{M}^8'
  - label: 'b) magnez, brom i układ jak u neonu'
    steps:
      - text: 'Magnez (grupa 2) ma $2$ elektrony walencyjne – tyle, ile wynosi numer grupy. Brom (grupa 17):'
        eq: '17 - 10 = 7'
        op: 'Porównujemy z neonem: $\text{Ne}:\ \text{K}^2\text{L}^8$'
        why: 'Neon ma na powłoce walencyjnej $8$ elektronów – trwały oktet. Spośród $\text{N}$ ($5$), $\text{S}$ ($6$), $\text{Ar}$ ($8$), $\text{Mg}$ ($2$) i $\text{Br}$ ($7$) osiem elektronów walencyjnych ma tylko argon.'
    final: '\text{Ar – oktet na powłoce walencyjnej, jak } \text{Ne}'
answer: '**Punktacja (2 pkt):** 1 pkt za wszystkie trzy bezbłędne konfiguracje w (a); 1 pkt za oba odczyty liczby elektronów walencyjnych i wskazanie $\text{Ar}$ w (b).'
```

```reveal
title: 'Zadanie 3 (3 pkt) – Wzory elektronowe i gazy szlachetne'
prompt: '(a) Narysuj na kartce wzory elektronowe (kropkowy i kreskowy) cząsteczek azotu ($\text{N}_2$) oraz wody ($\text{H}_2\text{O}$). (b) Dla każdej z tych dwóch cząsteczek podaj liczbę i krotność wiązań kowalencyjnych oraz łączną liczbę wolnych par elektronowych. (c) Wyjaśnij krótko, dlaczego neon nie tworzy cząsteczek $\text{Ne}_2$.'
hint: 'Azot ma $5$ elektronów walencyjnych (brakuje $3$ do oktetu), a tlen $6$ (brakuje $2$). Sprawdź, czy na rysunkach każdy atom ma oktet lub dublet.'
answer: |
  - **(a) Wzory elektronowe:**
    - $\text{N}_2$: kropkowy `: N ::: N :`, kreskowy `| N ≡ N |`.
    - $\text{H}_2\text{O}$: kropkowy `H : O : H` z dwiema parami kropek (`..` nad i `..` pod atomem $\text{O}$), kreskowy `H - O - H` z dwiema pojedynczymi kreskami wolnych par przy atomie $\text{O}$. *(1 pkt za poprawne wzory obu cząsteczek)*
  - **(b) Wiązania i wolne pary:**
    - $\text{N}_2$: **$1$ wiązanie kowalencyjne potrójne**, **$2$ wolne pary elektronowe** w cząsteczce (po $1$ na każdym atomie $\text{N}$).
    - $\text{H}_2\text{O}$: **$2$ wiązania kowalencyjne pojedyncze**, **$2$ wolne pary elektronowe** na atomie $\text{O}$. *(1 pkt za kompletne, poprawne podanie obu wielkości dla obu cząsteczek)*
  - **(c) Neon ($\text{Ne}$):** Atom neonu ma konfigurację $\text{K}^2\text{L}^8$, czyli już posiada trwały **oktet elektronowy** na powłoce walencyjnej – nie dąży do uwspólniania elektronów i dlatego jest niemal niereaktywny. *(1 pkt)*
```

```reveal
title: 'Zadanie 4 (3 pkt) – Polaryzacja wiązań kontra polarność cząsteczki'
prompt: 'Dane są elektroujemności w skali Paulinga: $\text{H} = 2{,}2$, $\text{C} = 2{,}5$, $\text{O} = 3{,}4$. (a) Oblicz różnicę elektroujemności $\Delta E$ dla wiązania $\text{O}-\text{H}$ w wodzie oraz wiązania $\text{C}=\text{O}$ w dwutlenku węgla i określ rodzaj obu wiązań. (b) Zapisz ładunki cząstkowe $\delta^+$ i $\delta^-$ przy odpowiednich atomach w obu wiązaniach. (c) Wyjaśnij, dlaczego cząsteczka $\text{H}_2\text{O}$ jest dipolem elektrycznym, a cząsteczka $\text{CO}_2$ jest niepolarna.'
hint: 'W punkcie (c) odwołaj się zarówno do obecności wolnych par na atomie centralnym, jak i do kształtu przestrzennego obu cząsteczek ($104{,}5^\circ$ vs $180^\circ$).'
idea: 'Elektroujemność to „siła”, z jaką atom przyciąga wspólną parę elektronów. Różnica $\Delta E$ mówi, jak mocno para jest przesunięta: do $0{,}4$ – wiązanie niespolaryzowane, od $0{,}4$ do $1{,}7$ – spolaryzowane, od $1{,}7$ – jonowe. Biegun $\delta^-$ powstaje przy atomie, który ciągnie mocniej.'
parts:
  - label: 'a), b) wiązanie $\text{O}-\text{H}$ w wodzie'
    steps:
      - eq: '\Delta E_{\text{O-H}} = 3{,}4 - 2{,}2 = 1{,}2'
        op: 'Ustalamy rodzaj wiązania i ładunki cząstkowe'
        why: '$0{,}4 < 1{,}2 < 1{,}7$ – wiązanie kowalencyjne spolaryzowane: para elektronów jest wspólna, ale przesunięta. Tlen ma większą elektroujemność, więc przyciąga ją do siebie i zyskuje $\delta^-$, a wodór – $\delta^+$.'
    final: '\text{O}^{\delta-}-\text{H}^{\delta+}\ \ (\text{kowalencyjne spolaryzowane})'
  - label: 'a), b) wiązanie $\text{C}=\text{O}$ w dwutlenku węgla'
    steps:
      - eq: '\Delta E_{\text{C=O}} = 3{,}4 - 2{,}5 = 0{,}9'
        op: 'Ustalamy rodzaj wiązania i ładunki cząstkowe'
        why: '$0{,}4 < 0{,}9 < 1{,}7$ – też wiązanie kowalencyjne spolaryzowane. Tlen ($3{,}4$) przyciąga wspólne pary mocniej niż węgiel ($2{,}5$), więc i tu biegun $\delta^-$ jest przy tlenie.'
    final: '\text{C}^{\delta+}=\text{O}^{\delta-}\ \ (\text{kowalencyjne spolaryzowane})'
  - label: 'c) kształt cząsteczki a jej polarność'
    steps:
      - text: 'W $\text{H}_2\text{O}$ dwie wolne pary na atomie tlenu wymuszają **kształt kątowy** (ok. $104{,}5^\circ$). Oba przesunięcia ładunku ku tlenowi są skierowane pod kątem i się sumują: przy tlenie powstaje biegun $\delta^-$, przy wodorach – $\delta^+$.'
        op: 'Porównujemy z $\text{CO}_2$'
        why: 'Sama polaryzacja wiązań nie wystarcza – o tym, czy cała cząsteczka ma bieguny, decyduje to, czy przesunięcia ładunku się znoszą. Jak w przeciąganiu liny: dwie drużyny ciągnące pod kątem przesuwają chorągiewkę, a ciągnące z tą samą siłą w przeciwne strony – nie.'
      - text: 'W $\text{CO}_2$ węgiel nie ma wolnych par, więc cząsteczka jest **liniowa** ($180^\circ$). Dwa jednakowe przesunięcia ładunku ku tlenom działają w przeciwnych kierunkach i się znoszą.'
    final: '\text{H}_2\text{O} \text{ – dipol},\quad \text{CO}_2 \text{ – cząsteczka niepolarna}'
answer: '**Punktacja (3 pkt):** po 1 pkt za każdy z podpunktów (a), (b) i (c).'
```

```reveal
title: 'Zadanie 5 (3 pkt) – Laboratorium: trzy nieopisane gazy'
prompt: 'Na stole stoją trzy probówki zawierające gazy: $\text{H}_2$, $\text{O}_2$ i $\text{CO}_2$. (a) Ustal, który gaz należy zbierać w probówce odwróconej dnem do góry, a które dnem do dołu, uzasadniając odpowiedź porównaniem z masą powietrza ($M_{\text{pow}} \approx 29\ \text{u}$). (b) Opisz wynik próby z łuczywkiem dla każdego z trzech gazów oraz wskaż próbę chemiczną odróżniającą $\text{CO}_2$ od innych niepalnych gazów. (c) Zapisz równanie reakcji laboratoryjnego otrzymywania wodoru lub tlenu (do wyboru).'
hint: 'Porównaj masy cząsteczkowe: $\text{H}_2 = 2\ \text{u}$, $\text{O}_2 = 32\ \text{u}$, $\text{CO}_2 = 44\ \text{u}$. Przy równaniu tlenu nie zapomnij o katalizatorze nad strzałką!'
parts:
  - label: 'a) jak zbierać gazy'
    steps:
      - eq: |
          \begin{aligned}
          M(\text{H}_2) &= 2\ \text{u} \ll 29\ \text{u} \\
          M(\text{O}_2) &= 32\ \text{u} > 29\ \text{u} \\
          M(\text{CO}_2) &= 44\ \text{u} > 29\ \text{u}
          \end{aligned}
        op: 'Lżejszy gaz zbieramy dnem do góry, cięższe – dnem do dołu'
        why: 'W tych samych warunkach gęstość gazu rośnie z masą cząsteczkową. Wodór (ok. $14{,}5$ razy lżejszy od powietrza) unosi się i zbiera pod dnem odwróconej probówki. Tlen i $\text{CO}_2$ opadają na dno i wypychają powietrze ku górze; tlen można też zbierać nad wodą.'
    final: '\text{H}_2 \text{ – dnem do góry};\quad \text{O}_2,\ \text{CO}_2 \text{ – dnem do dołu}'
  - label: 'b) próba z łuczywkiem i wodą wapienną'
    steps:
      - text: '**Wodór** jest palny: płonące łuczywko wywołuje charakterystyczne **„szczeknięcie”**. **Tlen** sam się nie pali, ale podtrzymuje spalanie: żarzące się łuczywko **zapala się jasnym płomieniem**. W **dwutlenku węgla** płonące łuczywko **natychmiast gaśnie**.'
        op: 'Odróżniamy $\text{CO}_2$ od innych niepalnych gazów'
        why: 'Łuczywko gaśnie w każdym gazie, który nie podtrzymuje spalania (np. w azocie), więc to za mało. Pewną próbą jest woda wapienna – roztwór $\text{Ca(OH)}_2$: z $\text{CO}_2$ powstaje w niej biały, nierozpuszczalny węglan wapnia.'
    final: '\text{CO}_2\text{: klarowna woda wapienna mętnieje}'
  - label: 'c) wariant 1: otrzymywanie wodoru'
    steps:
      - eq: '\text{Zn} + 2\ \text{HCl}'
        op: 'Cynk wypiera wodór z kwasu'
        why: 'Cynk oddaje dwa elektrony i staje się jonem $\text{Zn}^{2+}$, który wiąże dwa jony $\text{Cl}^-$ – stąd dwie cząsteczki $\text{HCl}$. Ich dwa atomy wodoru tworzą jedną cząsteczkę $\text{H}_2$, która uchodzi jako gaz.'
    final: '\text{Zn} + 2\ \text{HCl} \rightarrow \text{ZnCl}_2 + \text{H}_2\uparrow'
  - label: 'c) wariant 2: otrzymywanie tlenu'
    steps:
      - eq: '2\ \text{H}_2\text{O}_2'
        op: 'Nadtlenek wodoru rozkłada się na wodę i tlen'
        why: '$\text{MnO}_2$ nad strzałką to katalizator: przyspiesza rozkład, ale sam się nie zużywa, więc nie stoi po żadnej stronie równania. Dwie cząsteczki $\text{H}_2\text{O}_2$ mają $4$ atomy tlenu: dwa trafiają do dwóch cząsteczek wody, dwa – do jednej cząsteczki $\text{O}_2$.'
    final: '2\ \text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\ \text{H}_2\text{O} + \text{O}_2\uparrow'
answer: '**Punktacja (3 pkt):** po 1 pkt za każdy z podpunktów (a), (b) i (c).'
```

```reveal
title: 'Zadanie 6 (3 pkt) – Ciąg przemian siarki w atmosferze'
prompt: 'Spalanie zasiarczonego węgla jest jedną z przyczyn kwaśnych opadów. Zapisz kolejno trzy równania reakcji: (a) otrzymywanie dwutlenku siarki z pierwiastków, (b) reakcję $\text{SO}_2$ z wodą, (c) pierwszy etap dysocjacji powstającego kwasu. Nazwij powstający kwas i oba jony z równania (c).'
hint: 'W równaniu (b) użyj strzałki odwracalnej $\rightleftharpoons$; w równaniu (c) odłącz tylko jeden kation $\text{H}^+$.'
idea: 'Produkt każdego etapu jest substratem następnego: siarka → tlenek siarki(IV) → kwas siarkowy(IV) → jony. W każdym równaniu liczba atomów każdego pierwiastka (i suma ładunków) musi być po obu stronach taka sama.'
parts:
  - label: 'a) spalanie siarki'
    steps:
      - eq: '\text{S} + \text{O}_2'
        op: 'Siarka łączy się z tlenem z powietrza'
        why: 'Siarka zawarta w węglu spala się razem z nim. Jeden atom siarki wiąże dwa atomy tlenu, czyli dokładnie jedną cząsteczkę $\text{O}_2$ – wszystkie współczynniki są równe $1$.'
    final: '\text{S} + \text{O}_2 \rightarrow \text{SO}_2'
  - label: 'b) $\text{SO}_2$ i woda deszczowa'
    steps:
      - eq: '\text{SO}_2 + \text{H}_2\text{O}'
        op: 'Tlenek kwasowy przyłącza wodę'
        why: '$\text{SO}_2$ rozpuszcza się w kroplach deszczu i reaguje z wodą odwracalnie – część cząsteczek kwasu rozpada się z powrotem, stąd strzałka $\rightleftharpoons$. Cała cząsteczka wody dołącza do tlenku: $\text{S}$ – $1$, $\text{H}$ – $2$, $\text{O}$ – $2 + 1 = 3$.'
    final: '\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3'
  - label: 'c) pierwszy etap dysocjacji kwasu'
    steps:
      - eq: '\text{H}_2\text{SO}_3'
        op: 'Odłącza się jeden kation $\text{H}^+$'
        why: 'Kwas ma dwa atomy wodoru, które może oddać, ale robi to stopniowo: najpierw jeden. Reszta cząsteczki zatrzymuje elektron po odłączonym wodorze – zostaje anion o ładunku $-1$, który jeszcze ma jeden wodór.'
    final: '\text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HSO}_3^-'
result: 'Powstaje **kwas siarkowy(IV)** ($\text{H}_2\text{SO}_3$), a w pierwszym etapie dysocjacji – **kation wodorowy** ($\text{H}^+$) i **anion wodorosiarczanowy(IV)** ($\text{HSO}_3^-$).'
answer: '**Punktacja (3 pkt):** 1 pkt za równanie (a); 1 pkt za równanie (b) z nazwą kwasu; 1 pkt za równanie (c) z poprawnymi nazwami obu jonów.'
```

```reveal
title: 'Zadanie 7 (2 pkt) – Zakwaszanie oceanów a rafy koralowe'
prompt: '(a) Zapisz równanie reakcji dwutlenku węgla z wodą oraz równanie pierwszego etapu dysocjacji powstałego kwasu. (b) Wyjaśnij, w jaki sposób pochłanianie antropogenicznego $\text{CO}_2$ przez oceany zagraża rafom koralowym i mięczakom, mimo że woda morska nadal ma odczyn lekko zasadowy ($\text{pH} \approx 8{,}1$).'
hint: 'Powiąż rosnące stężenie jonów $\text{H}^+$ z jonami węglanowymi i budową szkieletów z $\text{CaCO}_3$.'
parts:
  - label: 'a) $\text{CO}_2$ i woda'
    steps:
      - eq: '\text{CO}_2 + \text{H}_2\text{O}'
        op: 'Tlenek kwasowy przyłącza wodę'
        why: 'Reakcja jest odwracalna: tylko niewielka część rozpuszczonego $\text{CO}_2$ tworzy kwas węglowy, a część cząsteczek kwasu rozpada się z powrotem.'
    final: '\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3'
  - label: 'a) pierwszy etap dysocjacji'
    steps:
      - eq: '\text{H}_2\text{CO}_3'
        op: 'Odłącza się jeden kation $\text{H}^+$'
        why: 'Kwas węglowy oddaje wodory stopniowo. W pierwszym etapie odłącza się jeden kation $\text{H}^+$ i zostaje anion wodorowęglanowy $\text{HCO}_3^-$ – z jednym wodorem i ładunkiem $-1$.'
    final: '\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HCO}_3^-'
  - label: 'b) dlaczego to szkodzi rafom i mięczakom'
    steps:
      - eq: '\text{pH}:\ 8{,}2 \to 8{,}1'
        op: 'Jonów $\text{H}^+$ jest o ok. $26$–$30\%$ więcej'
        why: 'Skala $\text{pH}$ jest logarytmiczna: spadek o $1$ oznacza $10$ razy więcej jonów $\text{H}^+$. Spadek o $0{,}1$ wygląda niewinnie, a to już ok. $26\%$ więcej jonów $\text{H}^+$.'
      - text: 'Nadmiarowe kationy wodorowe łączą się z jonami węglanowymi z wody morskiej:'
        eq: '\text{H}^+ + \text{CO}_3^{2-} \to \text{HCO}_3^-'
        op: 'Ubywa wolnych jonów $\text{CO}_3^{2-}$'
        why: 'Koralowce i mięczaki budują szkielety i muszle z węglanu wapnia, pobierając z wody jony $\text{Ca}^{2+}$ i $\text{CO}_3^{2-}$. Gdy jony węglanowe są „zabierane” przez $\text{H}^+$, budowa idzie trudniej – choć woda wciąż jest lekko zasadowa.'
    final: '\text{mniej jonów } \text{CO}_3^{2-} \Rightarrow \text{trudniej zbudować szkielet z } \text{CaCO}_3'
result: 'Pochłanianie $\text{CO}_2$ zwiększa stężenie jonów $\text{H}^+$, które wiążą jony $\text{CO}_3^{2-}$ i utrudniają budowę szkieletów z $\text{CaCO}_3$.'
answer: '**Punktacja (2 pkt):** 1 pkt za oba poprawne równania w (a); 1 pkt za poprawne wyjaśnienie mechanizmu w (b).'
```

```reveal
title: 'Zadanie 8 (2 pkt) – Pyły PM10 i PM2,5 w praktyce'
prompt: '(a) Wyjaśnij, czym różni się pył $\text{PM}_{2{,}5}$ od pyłu $\text{PM}_{10}$ pod względem wielkości cząstek oraz tego, jak głęboko wnika do organizmu człowieka. (b) Podaj jedno naturalne i jedno antropogeniczne źródło pyłów zawieszonych oraz zaproponuj dwa konkretne działania ograniczające emisję pyłów antropogenicznych w miejscowości.'
hint: 'Podaj dokładną jednostkę rozmiaru ($\mu\text{m}$) i zwróć uwagę na przenikanie do krwiobiegu.'
answer: |
  - **(a)** $\text{PM}_{10}$ to cząstki o średnicy aerodynamicznej $\le 10\ \mu\text{m}$ (docierają głównie do górnych dróg oddechowych i oskrzeli), natomiast $\text{PM}_{2{,}5}$ to drobniejsze cząstki o średnicy $\le 2{,}5\ \mu\text{m}$, które docierają aż do **pęcherzyków płucnych** i mogą przenikać do **krwiobiegu**. *(1 pkt)*
  - **(b)** Źródło naturalne: np. pyłki roślin, pył saharyjski, aerozol morski, popioły wulkaniczne; źródło antropogeniczne: np. niska emisja z domowych pieców na węgiel/drewno, ścieranie opon i klocków hamulcowych, przemysł. Dwa działania ograniczające: np. wymiana starych pieców („kopciuchów”) połączona z termomodernizacją budynków oraz rozwój transportu zbiorowego / czyszczenie ulic na mokro / filtry przemysłowe. *(1 pkt)*
```

---

## Podsumowanie i samoocena wyniku

Zsumuj punkty z Części A (maks. $10$ pkt) i Części B (maks. $20$ pkt) i sprawdź swój wynik w tabeli:

| Zdobyte punkty (na 30) | Wynik procentowy | Interpretacja i zalecenie |
| :---: | :---: | :--- |
| 27–30 pkt | 90–100% | **Świetnie!** W pełni opanowano cały rozdział – czas na Rozdział 3 (związki jonowe i stechiometria). |
| 22–26 pkt | 73–89% | **Bardzo dobrze!** Solidne podstawy – przejrzyj tylko pojedyncze potknięcia w zadaniach otwartych. |
| 16–21 pkt | 53–72% | **Dobry fundament, ale są luki.** Wróć do konkretnych lekcji z tematów, w których zabrakło punktów (np. wzory elektronowe, dipol lub równania dysocjacji). |
| poniżej 16 pkt | poniżej 53% | **Warto powtórzyć materiał!** Przerób jeszcze raz lekcję powtórkową, wypisz na kartce 8 konfiguracji, 6 wzorów elektronowych oraz 9 kluczowych równań i podejdź do zadań ponownie. |
