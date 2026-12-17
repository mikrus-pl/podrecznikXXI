---
title: "Sprawdzian: fale, dźwięk i światło"
requirements: ["VIII.1", "VIII.3", "VIII.4", "VIII.5", "VIII.6", "IX.1", "IX.2", "IX.3", "IX.5", "IX.6"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz swoją wiedzę i umiejętności z rozdziałów 3 i 4 – od drgań i fal dźwiękowych po optykę geometryczną,'
  - 'rozwiążesz przekrojowe zadania obliczeniowe (okres, częstotliwość, długość i prędkość fali, prawo odbicia, lustro),'
  - 'przekonasz się, które tematy masz opanowane, a do których lekcji warto jeszcze na chwilę wrócić.'
keywords: [sprawdzian, drgania, okres, częstotliwość, długość fali, dźwięk, światło, odbicie, lustro, camera obscura, załamanie]
---

## Jak pracować ze sprawdzianem?

Przed Tobą pełny sprawdzian podsumowujący rozdziały 3 i 4: **drgania, fale mechaniczne, dźwięk oraz światło**.

Aby rzetelnie sprawdzić swoje przygotowanie:
1. Najpierw wykonaj zadania dopasowania i porządkowania z części I.
2. Następnie rozwiąż **w zeszycie** pięć zadań otwartych z części II (z pełnymi obliczeniami, jednostkami i krótkim uzasadnieniem) – dopiero potem odsłoń rozwiązania i porównaj je ze swoimi.
3. Na koniec rozwiąż 10-pytaniowy test końcowy i sprawdź w podsumowaniu, co warto jeszcze powtórzyć.

```callout
kind: wskazowka
title: Pamiętaj o jednostkach i normalnej!
text: 'W zadaniach falowych zawsze sprawdzaj jednostki: okres $T$ podajemy w sekundach ($\text{s}$), częstotliwość $f$ w hercach ($\text{Hz}$), długość fali $\lambda$ w metrach ($\text{m}$), a prędkość $v$ w metrach na sekundę ($\text{m/s}$). W zadaniach optycznych zawsze sprawdzaj, czy podany kąt jest mierzony od **normalnej**, czy od **powierzchni lustra**!'
```

## Część I – Uporządkuj i dopasuj

```match
title: Połącz wielkość lub pojęcie z rozdziałów 3 i 4 z właściwym opisem
pairs:
  - { left: 'okres drgań T', right: 'czas trwania jednego pełnego drgania (jednostka: s)' }
  - { left: 'częstotliwość f', right: 'liczba pełnych drgań w ciągu jednej sekundy (jednostka: Hz)' }
  - { left: 'długość fali λ', right: 'odległość między dwoma sąsiednimi grzbietami fali (jednostka: m)' }
  - { left: 'wysokość dźwięku', right: 'cecha dźwięku zależąca od częstotliwości drgań źródła' }
  - { left: 'normalna', right: 'prosta prostopadła do powierzchni w punkcie padania promienia' }
  - { left: 'odbicie rozproszone', right: 'odbicie od powierzchni chropowatej – promienie rozbiegają się we wszystkie strony' }
  - { left: 'obraz pozorny', right: 'powstaje na przecięciu przedłużeń promieni – nie można go wyświetlić na ekranie' }
```

```order
task: Ułóż zjawiska w kolejności od NAJNIŻSZEJ do NAJWYŻSZEJ częstotliwości drgań.
items:
  - Wahadło ścienne wykonujące 1 pełne wahnięcie co 2 sekundy (0,5 Hz)
  - Niska struna gitary basowej (80 Hz)
  - Kamerton wzorcowy wydający dźwięk „a” (440 Hz)
  - Wysoki gwizd ptaka w lesie (3000 Hz)
  - Ultradźwięki wysyłane przez nietoperza (50 000 Hz)
```

## Część II – Zadania otwarte i obliczeniowe

Rozwiąż każde z pięciu zadań w zeszycie, zanim odsłonisz wzorcowe rozwiązanie.

```reveal
title: Zadanie 1 – drgania, okres i częstotliwość (skrzydła kolibra)
prompt: 'Skrzydła kolibra podczas zawisu przy kwiecie wykonują $250$ pełnych machnięć w czasie $5\ \text{s}$. a) Oblicz częstotliwość drgań skrzydeł $f$ (w hercach). b) Oblicz okres drgań $T$ (w sekundach). c) Czy buczenie skrzydeł kolibra jest dźwiękiem wyższym czy niższym niż dźwięk kamertonu o częstotliwości $440\ \text{Hz}$? Uzasadnij odpowiedź.'
hint: 'Częstotliwość to liczba drgań podzielona przez czas ($f = n : t$), a okres to odwrotność częstotliwości ($T = 1 : f$).'
intro: 'Dane: $n = 250$ pełnych machnięć w czasie $t = 5\ \text{s}$; kamerton drga z częstotliwością $440\ \text{Hz}$. Szukane: częstotliwość $f$, okres $T$ i porównanie wysokości obu dźwięków.'
parts:
  - label: 'a) Częstotliwość'
    task: 'f = \frac{n}{t}'
    idea: 'Częstotliwość mówi, ile pełnych machnięć skrzydła wykonują w ciągu jednej sekundy: liczbę machnięć dzielimy przez czas.'
    steps:
      - eq: 'f = \frac{250}{5\ \text{s}}'
        op: 'Dzielimy $250$ przez $5$'
        why: '$250$ machnięć rozłożonych równo na $5$ sekund to po $50$ w każdej sekundzie. „Na sekundę” to herc: $1\ \text{Hz} = \frac{1}{\text{s}}$.'
    final: 'f = 50\ \text{Hz}'
  - label: 'b) Okres'
    task: 'T = \frac{1}{f}'
    idea: 'Okres to czas jednego pełnego machnięcia. W sekundzie mieści się $50$ machnięć, więc jedno trwa pięćdziesiątą część sekundy – im większa częstotliwość, tym krótszy okres.'
    steps:
      - eq: 'T = \frac{1}{50\ \text{Hz}}'
        op: 'Dzielimy $1$ przez $50$'
        why: 'Ponieważ $1\ \text{Hz} = \frac{1}{\text{s}}$, odwrotność herca daje wynik w sekundach. Ułamek rozszerzamy przez $2$: $\frac{1}{50} = \frac{2}{100} = 0{,}02$.'
    final: 'T = 0{,}02\ \text{s}'
  - label: 'c) Wyżej czy niżej niż kamerton?'
    idea: 'Wysokość dźwięku zależy od częstotliwości drgań: im mniejsza częstotliwość, tym niższy dźwięk. Porównujemy więc obie częstotliwości.'
    final: '50\ \text{Hz} < 440\ \text{Hz}'
result: '**(a)** Częstotliwość drgań skrzydeł wynosi $f = 50\ \text{Hz}$. **(b)** Okres jednego drgania wynosi $T = 0{,}02\ \text{s}$. **(c)** Buczenie kolibra jest dźwiękiem **niższym** niż dźwięk kamertonu.'
```

```reveal
title: Zadanie 2 – długość i prędkość fali dźwiękowej
prompt: 'Głośnik wysyła dźwięk o częstotliwości $680\ \text{Hz}$. Prędkość dźwięku w powietrzu wynosi $340\ \text{m/s}$. a) Oblicz długość tej fali dźwiękowej $\lambda$. b) Czy podczas słuchania muzyki cząsteczki powietrza wędrują od głośnika aż do naszego ucha? Wyjaśnij. c) Jak zmieni się długość fali w tym samym powietrzu, jeśli częstotliwość dźwięku wzrośnie dwukrotnie (do $1360\ \text{Hz}$)?'
hint: 'Skorzystaj ze związku $v = \lambda \cdot f$, skąd $\lambda = v : f$. Pamiętaj, że prędkość dźwięku w tym samym powietrzu się nie zmienia!'
intro: 'Dane: $f = 680\ \text{Hz}$, $v = 340\ \text{m/s}$; w c) $f_2 = 1360\ \text{Hz}$. Szukane: długość fali $\lambda$, odpowiedź o cząsteczkach powietrza i nowa długość fali $\lambda_2$.'
parts:
  - label: 'a) Długość fali'
    task: 'v = \lambda \cdot f'
    idea: 'W ciągu sekundy dźwięk przebiega $340\ \text{m}$, a głośnik wysyła w tym czasie $680$ fal. Fale ułożone jedna za drugą wypełniają te $340\ \text{m}$, więc jedna fala to $340\ \text{m}$ podzielone na $680$ części. Najpierw przekształcamy wzór tak, żeby $\lambda$ stała sama.'
    steps:
      - eq: 'v = \lambda \cdot f'
        op: 'Dzielimy obie strony przez $f$'
        why: 'Po prawej $\lambda$ jest pomnożona przez $f$. Dzielenie przez $f$ odwraca to mnożenie i zostaje sama $\lambda$; obie strony dzielimy przez to samo, więc równość dalej jest prawdziwa.'
      - eq: '\lambda = \frac{v}{f}'
        op: 'Podstawiamy $v = 340\ \text{m/s}$ i $f = 680\ \text{Hz}$'
        why: 'Prędkość mamy w metrach na sekundę, a częstotliwość w hercach ($\frac{1}{\text{s}}$) – „na sekundę” się znosi, więc wynik otrzymamy w metrach.'
      - eq: '\lambda = \frac{340\ \text{m/s}}{680\ \text{Hz}}'
    final: '\lambda = 0{,}5\ \text{m}'
  - label: 'c) Długość fali przy $f_2 = 1360\ \text{Hz}$'
    task: '\lambda_2 = \frac{v}{f_2}'
    idea: 'Prędkość dźwięku w tym samym powietrzu się nie zmienia: nadal $v = 340\ \text{m/s}$. Zmienia się tylko liczba fal wysyłanych w każdej sekundzie.'
    steps:
      - eq: '\lambda_2 = \frac{340\ \text{m/s}}{1360\ \text{Hz}}'
        op: 'Dzielimy $340$ przez $1360$'
        why: 'Na tych samych $340\ \text{m}$ drogi z jednej sekundy mieści się teraz dwa razy więcej fal, więc każda jest dwa razy krótsza. $1360 = 4 \cdot 340$, więc wynik to ćwierć metra.'
    final: '\lambda_2 = 0{,}25\ \text{m}'
result: '**(a)** Długość fali wynosi $\lambda = 0{,}5\ \text{m}$. **(b)** **Nie!** Fala mechaniczna przenosi **energię** (zaburzenie – zagęszczenia i rozrzedzenia), a nie samą materię. Cząsteczki powietrza jedynie drgają tam i z powrotem wokół swoich położeń równowagi – nie wędrują do ucha. **(c)** Przy dwa razy większej częstotliwości długość fali **zmaleje dwa razy**, do $\lambda_2 = 0{,}25\ \text{m}$.'
```

```reveal
title: Zadanie 3 – cień, półcień i prawo odbicia
solutionFigure:
  model: fizyka/odbicie-od-lustra
  alt: 'Promień pada pod kątem 28° do lustra. Kąty padania i odbicia względem normalnej mają po 62°.'
prompt: 'a) Promień światła pada na płaskie lusterko pod kątem $28^\circ$ do **powierzchni lustra**. Oblicz kąt padania $\alpha$, kąt odbicia $\beta$ oraz kąt między promieniem padającym a promieniem odbitym. b) Za nieprzezroczystą kulą na ekranie widać ciemny obszar otoczony jaśniejszą, rozmytą obwódką. Co mówi ta obserwacja o źródle światła? Jak nazywają się oba obszary?'
hint: W podpunkcie a) pamiętaj, aby najpierw obliczyć kąt od normalnej!
intro: 'Dane: promień tworzy z powierzchnią lustra kąt $28^\circ$. Szukane: kąty $\alpha$ i $\beta$ oraz kąt między promieniami; w b) – nazwy obu obszarów i wniosek o źródle światła.'
idea: 'Kąty w prawie odbicia mierzymy zawsze od **normalnej** – linii prostopadłej do lustra – a nie od powierzchni lustra.'
parts:
  - label: 'a) Kąt padania i kąt odbicia'
    task: '\alpha = 90^\circ - \text{kąt do powierzchni lustra}'
    steps:
      - eq: '\alpha = 90^\circ - 28^\circ'
        op: 'Odejmujemy'
        why: 'Normalna tworzy z powierzchnią lustra kąt prosty. Promień dzieli ten kąt prosty na dwie części: $28^\circ$ do lustra i resztę do normalnej.'
      - eq: '\alpha = 62^\circ'
        op: 'Z prawa odbicia: $\beta = \alpha$'
        why: 'Kąt odbicia jest równy kątowi padania – promień odchodzi od normalnej pod takim samym kątem, pod jakim do niej przyszedł, tylko po drugiej stronie.'
    final: '\alpha = \beta = 62^\circ'
  - label: 'a) Kąt między promieniami'
    task: '\alpha + \beta'
    steps:
      - eq: '\alpha + \beta = 62^\circ + 62^\circ'
        op: 'Dodajemy'
        why: 'Promień padający i promień odbity leżą po przeciwnych stronach normalnej, więc kąt między nimi składa się z dwóch części: $\alpha$ i $\beta$.'
    final: '\alpha + \beta = 124^\circ'
result: '**(a)** Kąt padania wynosi $\alpha = 62^\circ$, kąt odbicia $\beta = 62^\circ$, a kąt między promieniami $124^\circ$. **(b)** Ciemny środek to **cień całkowity** (nie dociera tam żaden promień), a jaśniejsza obwódka to **półcień** (dociera tam światło tylko z części źródła). Obecność wyraźnego półcienia dowodzi, że źródło światła jest **rozciągłe** (duże) albo że kulę oświetla więcej niż jedno źródło.'
```

```reveal
title: Zadanie 4 – kartka, lustro i camera obscura
prompt: 'a) Wyjaśnij, dlaczego w białej kartce papieru nie widać odbicia własnej twarzy, mimo że w każdym punkcie kartki obowiązuje prawo odbicia światła. b) Kuba stoi w odległości $1{,}4\ \text{m}$ przed płaskim lustrem. W jakiej odległości od Kuby powstaje jego obraz? Wymień trzy cechy tego obrazu i napisz, czym różni się on od obrazu powstającego na matówce camery obscury.'
answer: 'a) Kartka papieru jest mikroskopowo chropowata – składa się z włókien nachylonych pod różnymi kątami. W każdym punkcie obowiązuje $\alpha = \beta$, ale lokalne normalne skierowane są w różne strony, więc odbite promienie rozbiegają się we wszystkie strony (**odbicie rozproszone**) i nie tworzą uporządkowanego obrazu. b) Obraz Kuby powstaje $1{,}4\ \text{m}$ za lustrem, czyli **$2{,}8\ \text{m}$ od Kuby**. Obraz w płaskim lustrze jest **pozorny, prosty i tej samej wielkości** (symetryczny przód–tył). W przeciwieństwie do niego obraz na matówce camery obscury jest **rzeczywisty** (można go wyświetlić na ekranie) i **odwrócony** (do góry nogami i stronami).'
```

```reveal
title: Zadanie 5 – załamanie światła
prompt: 'Wąska wiązka lasera pada ukośnie z powietrza na gładką powierzchnię szklanej płytki pod kątem padania $\alpha = 45^\circ$. a) Czy kąt załamania $\beta$ w szkle będzie mniejszy, równy czy większy niż $45^\circ$? Wyjaśnij dlaczego, odwołując się do prędkości światła. b) Co zaobserwujesz, jeśli laser zostanie skierowany na szybę dokładnie prostopadle ($\alpha = 0^\circ$)?'
answer: 'a) Kąt załamania $\beta$ w szkle będzie **mniejszy niż $45^\circ$** ($\beta < 45^\circ$). W szkle światło biegnie wolniej (ok. $200\,000\ \text{km/s}$) niż w powietrzu (ok. $300\,000\ \text{km/s}$), a przechodząc do ośrodka wolniejszego, ukośny promień skręca **ku normalnej**. b) Gdy promień pada prostopadle ($\alpha = 0^\circ$), światło również zwalnia w szkle, ale **nie zmienia kierunku** ($\beta = 0^\circ$) – biegnie dalej prosto w głąb płytki.'
```

## Sprawdź się – test końcowy

```quiz
title: Sprawdzian końcowy – fale, dźwięk i światło
questions:
  - question: Dlaczego astronauci w otwartej przestrzeni kosmicznej (w próżni) nie słyszą dźwięku wybuchu, mimo że widzą błysk światła?
    options:
      - text: Dźwięk jest falą mechaniczną i potrzebuje ośrodka (np. powietrza), aby się rozchodzić, natomiast światło potrafi biec także przez próżnię.
        correct: true
      - text: W próżni dźwięk porusza się tak szybko, że ucho nie zdąży go zarejestrować.
        feedback: W próżni dźwięk w ogóle się nie rozchodzi, bo nie ma żadnych cząsteczek, które mogłyby drgać!
      - text: Dźwięk w kosmosie pochłaniają skafandry astronautów, chociaż w samej próżni biegnie normalnie.
        feedback: Brak ośrodka (powietrza) całkowicie uniemożliwia rozchodzenie się fali dźwiękowej.
  - question: Okres drgań pewnej struny wynosi T = 0,25 s. Jaka jest częstotliwość tych drgań?
    options:
      - text: 4 Hz
        correct: true
      - text: 0,25 Hz
        feedback: 'Częstotliwość to odwrotność okresu: podstaw $T = 0{,}25\ \text{s}$ do wzoru $f = \frac{1}{T}$.'
      - text: 25 Hz
        feedback: 'Policz dokładnie 1 : 0,25 (ile ćwiartek mieści się w jednej sekundzie?).'
      - text: 2,5 Hz
        feedback: 1 podzielone przez 0,25 daje 4, a nie 2,5.
    explanation: |
      Częstotliwość jest odwrotnością okresu drgań:

      $$
      f = \frac{1}{T}
      $$

      Podstawiamy $T = 0{,}25\ \text{s}$:

      $$
      f = \frac{1}{0{,}25\ \text{s}} = 4\ \text{Hz}
      $$
  - question: Fala na powierzchni wody ma długość λ = 2 m i częstotliwość f = 1,5 Hz. Z jaką prędkością rozchodzi się ta fala?
    options:
      - text: 3 m/s
        correct: true
      - text: 0,75 m/s
        feedback: Prędkość fali obliczamy ze wzoru v = λ · f, czyli 2 m · 1,5 Hz = 3 m/s!
      - text: 3,5 m/s
        feedback: Długość fali i częstotliwość mnożymy przez siebie, a nie dodajemy.
      - text: 1,33 m/s
        feedback: Dzielenie długości fali przez częstotliwość daje złą jednostkę – użyj v = λ · f.
    explanation: |
      Korzystamy ze wzoru na prędkość fali:

      $$
      v = \lambda \cdot f
      $$

      Podstawiamy dane liczbowe:

      $$
      v = 2\ \text{m} \cdot 1{,}5\ \text{Hz} = 3\ \text{m/s}
      $$
  - question: Dwa kamertony drgają z jednakową amplitudą, ale pierwszy ma częstotliwość 256 Hz, a drugi 512 Hz. Jak różnią się ich dźwięki?
    options:
      - text: Drugi kamerton wydaje dźwięk wyższy niż pierwszy.
        correct: true
      - text: Drugi kamerton wydaje dźwięk znacznie głośniejszy, ale o tej samej wysokości.
        feedback: Głośność zależy od amplitudy drgań, a częstotliwość decyduje o wysokości dźwięku!
      - text: Pierwszy kamerton wydaje dźwięk wyższy, bo ma dłuższą falę.
        feedback: Wyższa częstotliwość oznacza zawsze wyższy dźwięk (i krótszą falę).
  - question: Dlaczego w bezchmurną noc widzimy na niebie Księżyc i potrafimy zauważyć jego fazy?
    options:
      - text: Księżyc jest ciałem oświetlonym – odbija światło Słońca w stronę naszych oczu.
        correct: true
      - text: Księżyc jest naturalnym źródłem światła, które co miesiąc gaśnie i zapala się na nowo.
        feedback: Księżyc sam nie świeci! Widać tylko tę część jego powierzchni, którą oświetla Słońce.
      - text: Z naszych oczu biegną promienie wzroku, które docierają do powierzchni Księżyca.
        feedback: Oko jest odbiornikiem i nie wysyła żadnych promieni.
  - question: Promień światła tworzy z powierzchnią płaskiego lustra kąt 20°. Ile wynosi kąt odbicia β?
    options:
      - text: 70°
        correct: true
      - text: 20°
        feedback: 'Pamiętaj o pułapce! $20^\circ$ to kąt do lustra, a kąt padania mierzymy od normalnej ($90^\circ - 20^\circ = 70^\circ$).'
      - text: 140°
        feedback: 140° to kąt między promieniem padającym a odbitym, a pytanie dotyczy wyłącznie kąta odbicia.
    explanation: |
      Kąt padania mierzymy od normalnej (prostopadłej do lustra):

      $$
      \alpha = 90^\circ - 20^\circ = 70^\circ
      $$

      Z prawa odbicia kąt odbicia jest równy kątowi padania:

      $$
      \beta = \alpha = 70^\circ
      $$
  - question: Które ze zjawisk jest przykładem zamiany odbicia rozproszonego w odbicie zwierciadlane?
    options:
      - text: Deszcz pokrywający chropowaty asfalt gładką warstewką wody, przez co droga w nocy oślepia reflektorami jak lustro.
        correct: true
      - text: Zmarszczenie gładkiej tafli jeziora przez silny wiatr.
        feedback: Wiatr zamienia gładką taflę w pofałdowaną – to zmiana odwrotna (ze zwierciadlanego w rozproszone)!
      - text: Pogniecenie gładkiej folii aluminiowej w kulkę.
        feedback: Pogniecenie niszczy gładkość i zamienia odbicie zwierciadlane w rozproszone.
  - question: Zaznacz WSZYSTKIE prawdziwe zdania o obrazie w płaskim lustrze.
    multiple: true
    options:
      - text: Obraz jest pozorny i prosty.
        correct: true
      - text: Odległość między przedmiotem a jego obrazem jest dwa razy większa niż odległość przedmiotu od lustra.
        correct: true
      - text: Aby zobaczyć całą swoją sylwetkę, wystarczy lustro o wysokości równej połowie wzrostu.
        correct: true
      - text: Obraz można wyświetlić na kartce papieru ustawionej za lustrem.
        feedback: Za lustrem nie ma promieni świetlnych – obrazu pozornego nie da się złapać na ekranie!
  - question: W camerze obscurze obraz na matówce jest…
    options:
      - text: rzeczywisty i odwrócony, a powiększenie otworka czyni go jaśniejszym, lecz bardziej rozmazanym.
        correct: true
      - text: pozorny i odwrócony, a powiększenie otworka czyni go zawsze ostrzejszym.
        feedback: Obraz na matówce jest rzeczywisty, a duży otworek niestety rozmazuje obraz!
      - text: rzeczywisty i prosty, dokładnie tak jak w płaskim lustrze.
        feedback: Promienie krzyżujące się w otworku zawsze odwracają obraz do góry nogami.
  - question: Które z poniższych zdarzeń opisuje poprawnie przejście ukośnego promienia światła z wody do powietrza?
    options:
      - text: Światło przyspiesza i skręca od normalnej (kąt załamania jest większy niż kąt padania).
        correct: true
      - text: Światło zwalnia i skręca ku normalnej (kąt załamania jest mniejszy niż kąt padania).
        feedback: W powietrzu światło biegnie szybciej niż w wodzie, więc skręca od normalnej!
      - text: Światło przyspiesza, ale w ogóle nie zmienia kierunku.
        feedback: Bez zmiany kierunku przechodzi tylko promień padający dokładnie prostopadle (α = 0°).
```

## Podsumowanie

Sprawdź swój wynik z testu i zadań otwartych – jeśli coś sprawiło kłopot, dokładnie wiesz, do której lekcji wrócić:

- **Potknięcia w obliczeniach $T$, $f$, $\lambda$ i $v$ lub dźwięku:** zajrzyj do rozdziału 3 (*Tam i z powrotem: drgania, okres i częstotliwość*, *Długość fali i jej prędkość* oraz *Wysoki czy niski? Wysokość dźwięku*).
- **Pomylenie kąta do lustra z kątem od normalnej:** przypomnij sobie lekcję *Odbicie światła: kąt padania i kąt odbicia* – zawsze rysuj normalną przed obliczeniami!
- **Mylenie odbicia gładkiego i chropowatego:** wróć do lekcji *Lustro czy kartka?* i zapamiętaj, że prawo odbicia $\alpha = \beta$ działa w obu przypadkach.
- **Pomylenie obrazu pozornego z rzeczywistym:** porównaj tabelkę z lekcji *Camera obscura* oraz *Powtórka: światło*.
- **Kierunek załamania światła:** zapamiętaj krótkie hasło z lekcji *Złamana łyżeczka*: **wolniej = ku normalnej**, **szybciej = od normalnej**.
- **Wszystko poszło świetnie i masz apetyt na więcej?** Otwórz rozdział 5 (*Fale elektromagnetyczne*) i odkryj, czym naprawdę jest światło!
