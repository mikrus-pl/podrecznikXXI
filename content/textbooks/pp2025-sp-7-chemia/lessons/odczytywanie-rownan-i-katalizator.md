---
title: "Jak czytać równanie reakcji i kim jest katalizator?"
requirements: ["III.2", "III.4", "II.7"]
minutes: 45
status: szkic
goals:
  - 'odczytasz równanie reakcji z udziałem pierwiastków i związków o budowie cząsteczkowej, używając poprawnych nazw drobin (atom lub cząsteczka),'
  - 'określisz wzajemny stosunek liczbowy drobin substratów i produktów na podstawie współczynników stechiometrycznych,'
  - 'wskażesz w zapisie równania substraty, produkty oraz katalizator,'
  - 'wyjaśnisz, jaką rolę pełni katalizator i dlaczego zapisujemy go nad strzałką.'
keywords: [odczytywanie równania reakcji, atom, cząsteczka, stosunek liczbowy drobin, katalizator, nadtlenek wodoru]
---

## Zapis jak przepis kucharski – tylko znacznie dokładniejszy

Kiedy w książce kucharskiej widzisz zapis: „$2$ jajka + $1$ szklanka mleka $\to$ $6$ naleśników”, od razu umiesz go przeczytać na głos i wiesz, w jakiej proporcji połączyć składniki. Równanie reakcji chemicznej działa dokładnie tak samo – jest precyzyjnym „przepisem” ze świata mikroskopijnych drobin!

Spójrz na równanie powstawania wody:

$$
\text{2 H}_2 + \text{O}_2 \longrightarrow \text{2 H}_2\text{O}
$$

Dla osoby niewtajemniczonej to tylko ciąg liter i cyfr. Dla chemika – pełne, treściwe zdanie: **„dwie cząsteczki wodoru reagują z jedną cząsteczką tlenu, w wyniku czego powstają dwie cząsteczki wody”**. Ale uwaga: czasem w takim zdaniu trzeba powiedzieć słowo **„cząsteczka”**, a kiedy indziej słowo **„atom”**! Skąd wiedzieć, którego słowa użyć?

## Kiedy mówimy „atom”, a kiedy „cząsteczka”?

To jedna z najważniejszych umiejętności w chemii klasy siódmej. Wystarczy jedno szybkie spojrzenie na wzór substancji, żeby bezbłędnie nazwać budujące ją drobiny.

```callout
kind: definicja
title: Atom a cząsteczka w równaniu reakcji
text: 'Słowa **atom** używamy dla pierwiastków zapisywanych pojedynczym symbolem bez indeksu dolnego (np. $\text{C}$ – atom węgla, $\text{S}$ – atom siarki, $\text{Cu}$ – atom miedzi, $\text{Fe}$ – atom żelaza). Słowa **cząsteczka** używamy dla **pierwiastków dwuatomowych** (np. $\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{Cl}_2$) oraz **związków chemicznych o budowie cząsteczkowej** (np. $\text{H}_2\text{O}$, $\text{CO}_2$, $\text{NH}_3$, $\text{HCl}$, $\text{CH}_4$, $\text{SO}_2$, $\text{H}_2\text{O}_2$).'
```

```scene
model: chemia/bilans-i-masa-reakcji
title: Atom czy cząsteczka? Czytamy równanie z modelu
caption: 'Każda osobna drobina w modelu to jedna sztuka ze współczynnika. Najpierw nazwij drobiny po swojemu, potem włącz odczytanie.'
height: 460
params: { widok: model, licznik: false }
controls:
  - id: reakcja
    label: Równanie
    type: choice
    value: woda
    options:
      - { value: woda, label: powstawanie wody }
      - { value: wegiel, label: spalanie węgla }
      - { value: chlorowodor, label: synteza chlorowodoru }
      - { value: metan, label: spalanie metanu }
  - { id: czytaj, label: Pokaż odczytanie, type: toggle, value: false }
steps:
  - title: Równanie jako model
    text: 'Policz osobne drobiny: ile jest drobin wodoru, ile tlenu, a ile wody? Te liczby to współczynniki.'
    state: { reakcja: woda, etap: 0, czytaj: false }
  - title: Czytamy pełnym zdaniem
    text: 'Dwie **cząsteczki** wodoru reagują z jedną **cząsteczką** tlenu i powstają dwie **cząsteczki** wody. Stosunek liczbowy drobin: $2 : 1 : 2$.'
    state: { reakcja: woda, etap: 0, czytaj: true }
  - title: Samotna czarna kulka
    text: 'W spalaniu węgla czarna kulka stoi sama, bez wiązań. Jak nazwiesz taką drobinę – atom czy cząsteczka?'
    state: { reakcja: wegiel, etap: 0, czytaj: false }
  - title: Atom węgla
    text: 'Pojedynczy symbol bez indeksu to **atom**: jeden atom węgla reaguje z jedną cząsteczką tlenu. Słowo „cząsteczka” zostawiamy dla drobin złożonych z połączonych atomów.'
    state: { reakcja: wegiel, etap: 0, czytaj: true }
  - title: Wodór i chlor
    text: 'Przeczytaj samodzielnie: ile drobin i jakich jest po lewej, a ile po prawej? Kliknij „rozłącz wiązania” i „złóż produkty”, żeby zobaczyć, skąd bierze się dwójka.'
    state: { reakcja: chlorowodor, etap: 0, czytaj: false }
  - title: Sprawdź
    text: 'Jedna cząsteczka wodoru i jedna cząsteczka chloru dają dwie cząsteczki chlorowodoru – stosunek $1 : 1 : 2$.'
    state: { reakcja: chlorowodor, etap: 2, czytaj: true }
  - title: Cztery substancje
    text: 'Gdy substancji jest więcej, stosunek ma więcej liczb. Dla spalania metanu to $1 : 2 : 1 : 2$ – w kolejności zapisu w równaniu.'
    state: { reakcja: metan, etap: 0, czytaj: true }
parts:
  - id: substraty
    name: Substraty
    text: 'Drobiny po lewej stronie strzałki. Osobna kulka to **atom**, kulki połączone wiązaniami to **cząsteczka**.'
  - id: strzalka
    name: Strzałka
    text: 'Czytamy ją „powstaje” lub „powstają”. Nad strzałką może stać warunek reakcji albo katalizator.'
  - id: produkty
    name: Produkty
    text: 'Drobiny po prawej stronie strzałki – zbudowane z tych samych atomów co substraty.'
  - id: odczyt
    name: Stosunek liczbowy drobin
    text: 'Kolejne współczynniki z równania. Mówią, w jakiej proporcji drobiny reagują i powstają – w każdej skali, od kilku sztuk po miliardy.'
```

Porównaj dwa proste równania spalania. Zwróć uwagę na to jedno słowo, które robi całą różnicę:

- $\text{C} + \text{O}_2 \to \text{CO}_2$
  Czytamy: **jeden atom węgla** reaguje z **jedną cząsteczką tlenu**, dając **jedną cząsteczkę tlenku węgla(IV)**.
- $\text{S} + \text{O}_2 \to \text{SO}_2$
  Czytamy: **jeden atom siarki** reaguje z **jedną cząsteczką tlenu**, dając **jedną cząsteczkę tlenku siarki(IV)**.
- $\text{N}_2 + \text{3 H}_2 \to \text{2 NH}_3$
  Czytamy: **jedna cząsteczka azotu** reaguje z **trzema cząsteczkami wodoru**, dając **dwie cząsteczki amoniaku**.

```callout
kind: uwaga
title: Najczęstsza pułapka podczas czytania równań!
text: 'Nie myl zapisu $\text{2 H}$ (dwa pojedyncze atomy wodoru) z zapisem $\text{H}_2$ (jedna dwuatomowa cząsteczka wodoru) ani z $\text{2 H}_2$ (dwie dwuatomowe cząsteczki wodoru, czyli razem $4$ atomy). Podobnie w równaniu $\text{C} + \text{O}_2 \to \text{CO}_2$ **nie mówimy** „cząsteczka węgla”, tylko **atom węgla**!'
```

## Stosunek liczbowy drobin – co mówią współczynniki?

Współczynniki stechiometryczne przed wzorami nie służą wyłącznie do bilansowania. Mówią wprost, **w jakim stosunku liczbowym** spotykają się drobiny substratów i ile drobin produktów powstaje. Pamiętaj: jeśli przed wzorem nie ma żadnej liczby, stoi tam niewidzialna jedynka ($1$).

| Równanie reakcji | Odczytanie słowne (drobiny) | Stosunek liczbowy drobin (substraty : produkty) |
| :--- | :--- | :--- |
| $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$ | $2$ cząsteczki wodoru + $1$ cząsteczka tlenu $\to$ $2$ cząsteczki wody | $2 : 1 : 2$ |
| $\text{N}_2 + \text{3 H}_2 \to \text{2 NH}_3$ | $1$ cząsteczka azotu + $3$ cząsteczki wodoru $\to$ $2$ cząsteczki amoniaku | $1 : 3 : 2$ |
| $\text{C} + \text{O}_2 \to \text{CO}_2$ | $1$ atom węgla + $1$ cząsteczka tlenu $\to$ $1$ cząsteczka tlenku węgla(IV) | $1 : 1 : 1$ |
| $\text{H}_2 + \text{Cl}_2 \to \text{2 HCl}$ | $1$ cząsteczka wodoru + $1$ cząsteczka chloru $\to$ $2$ cząsteczki chlorowodoru | $1 : 1 : 2$ |
| $\text{CH}_4 + \text{2 O}_2 \to \text{CO}_2 + \text{2 H}_2\text{O}$ | $1$ cząsteczka metanu + $2$ cząsteczki tlenu $\to$ $1$ cząsteczka $\text{CO}_2$ + $2$ cząsteczki $\text{H}_2\text{O}$ | $1 : 2 : 1 : 2$ |

Co ten stosunek oznacza w praktyce? Jeśli w reakcji $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$ weźmiesz $200$ cząsteczek wodoru, to do pełnej reakcji potrzeba dokładnie $100$ cząsteczek tlenu, a powstanie $200$ cząsteczek wody – proporcja $2 : 1 : 2$ działa w każdej skali, od kilku drobin aż po miliardy miliardów cząsteczek w probówce!

```match
title: 'Dopasuj równanie do opisu drobin'
task: 'Połącz każde równanie reakcji z jego poprawnym odczytaniem.'
pairs:
  - { left: '$\text{2 CO} + \text{O}_2 \to \text{2 CO}_2$', right: 'Dwie cząsteczki tlenku węgla(II) i jedna cząsteczka tlenu dają dwie cząsteczki tlenku węgla(IV).' }
  - { left: '$\text{S} + \text{O}_2 \to \text{SO}_2$', right: 'Jeden atom siarki i jedna cząsteczka tlenu dają jedną cząsteczkę tlenku siarki(IV).' }
  - { left: '$\text{H}_2 + \text{Cl}_2 \to \text{2 HCl}$', right: 'Jedna cząsteczka wodoru i jedna cząsteczka chloru dają dwie cząsteczki chlorowodoru.' }
  - { left: '$\text{2 SO}_2 + \text{O}_2 \to \text{2 SO}_3$', right: 'Dwie cząsteczki tlenku siarki(IV) i jedna cząsteczka tlenu dają dwie cząsteczki tlenku siarki(VI).' }
```

## Kim jest tajemniczy gość nad strzałką? Katalizator!

Zajrzyj do domowej apteczki. Stoi tam ciemna buteleczka z wodą utlenioną, czyli $3\text{-procentowym}$ wodnym roztworem **nadtlenku wodoru** ($\text{H}_2\text{O}_2$). Woda utleniona powolutku, niemal niezauważalnie rozkłada się sama na zwykłą wodę i tlen. Gdyby patrzeć na zamkniętą butelkę w szafce, nie widać w niej ani jednego bąbelka.

```scene
model: chemia/bilans-i-masa-reakcji
title: Rozkład nadtlenku wodoru – bez katalizatora i z katalizatorem
caption: 'Model doświadczenia wykonywanego w pracowni w okularach ochronnych – nie powtarzaj go samodzielnie w domu. Czas i liczba drobin są umowne. Naciśnij „start” w scenie.'
height: 460
params: { widok: katalizator }
controls:
  - { id: katalizator, label: 'Szczypta MnO₂', type: toggle, value: false }
steps:
  - title: Sam roztwór
    text: 'W probówce jest tylko roztwór $\text{H}_2\text{O}_2$. Naciśnij **start** i obserwuj pęcherzyki oraz pasek wydzielonego tlenu. Rozkład zachodzi, ale bardzo powoli.'
    state: { katalizator: false }
  - title: Szczypta czarnego proszku
    text: 'Na dnie leży tlenek manganu(IV), $\text{MnO}_2$. Naciśnij **start** i porównaj tempo z poprzednią próbą.'
    state: { katalizator: true }
  - title: Co się stało z drobinami?
    text: 'Każde dwie cząsteczki $\text{H}_2\text{O}_2$ dają dwie cząsteczki wody i jedną cząsteczkę tlenu. Wśród produktów nie ma ani jednego atomu manganu.'
    focus: drobiny
    state: { katalizator: true }
  - title: Katalizator zostaje
    text: 'Po reakcji czarnego proszku jest tyle samo co na początku. Nie jest ani substratem, ani produktem – dlatego jego wzór zapisujemy **nad strzałką**.'
    focus: katalizator
    state: { katalizator: true }
  - title: Twoja kolej
    text: 'Włączaj i wyłączaj katalizator. Co się zmienia: produkty reakcji czy tylko jej tempo?'
    state: { katalizator: false }
parts:
  - id: rownanie
    name: Równanie reakcji
    text: 'Dwie cząsteczki nadtlenku wodoru rozkładają się na dwie cząsteczki wody i jedną cząsteczkę tlenu.'
  - id: probowka
    name: Probówka z roztworem
    text: 'Wodny roztwór nadtlenku wodoru. Sam z siebie rozkłada się bardzo powoli.'
  - id: katalizator
    name: Katalizator
    text: 'Tlenek manganu(IV) – czarny proszek. Przyspiesza rozkład, a po reakcji zostaje w niezmienionej ilości. W równaniu stoi nad strzałką.'
  - id: tlen
    name: Wydzielony tlen
    text: 'Pęcherzyki gazu i pasek pokazujący, ile tlenu już powstało. Z katalizatorem pasek zapełnia się błyskawicznie.'
  - id: drobiny
    name: Drobiny w roztworze
    text: 'Model czterech cząsteczek $\text{H}_2\text{O}_2$. Po rozkładzie każda para zamienia się w dwie cząsteczki wody i cząsteczkę tlenu.'
```

A teraz wsyp do probówki z roztworem $\text{H}_2\text{O}_2$ szczyptę czarnego proszku – **tlenku manganu(IV)** o wzorze $\text{MnO}_2$. W ułamku sekundy ciecz zaczyna gwałtownie wrzeć od pęcherzyków gazu, probówka robi się ciepła, a wsunięte nad powierzchnię tlejące łuczywko rozbłyska jasnym płomieniem (to znak, że wydziela się tlen!).

Najbardziej zadziwiające dzieje się jednak **po zakończeniu reakcji**. Jeśli przesączysz zawartość probówki przez bibułę filtracyjną i wysuszysz czarny proszek $\text{MnO}_2$, przekonasz się, że **ważony proszek ma dokładnie taką samą masę jak przed doświadczeniem** i możesz go użyć z nową porcją wody utlenionej jeszcze dziesięć razy z rzędu!

Taką substancję chemicy nazywają **katalizatorem**, a równanie reakcji zapisują w ten sposób:

$$
\text{2 H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} \text{2 H}_2\text{O} + \text{O}_2
$$

```callout
kind: definicja
title: Katalizator
text: '**Katalizator** to substancja, która **przyspiesza reakcję chemiczną**, ale **sama nie zużywa się w jej trakcie** (po zakończeniu reakcji pozostaje niezmieniona chemicznie i w tej samej ilości). Katalizator nie jest ani substratem, ani produktem, dlatego jego wzór zapisujemy **nad strzałką**.'
```

Wyobraź sobie katalizator jako przewodnika górskiego, który pokazuje wędrowcom wygodny tunel przez przełęcz zamiast wspinaczki na sam szczyt. Wędrowcy (substraty) znacznie szybciej docierają na drugą stronę góry (stają się produktami), a przewodnik po przeprowadzeniu jednej grupy wraca na początek szlaku i może przeprowadzać kolejne!

```steps
title: 'Jak w 4 krokach przeczytać równanie z katalizatorem?'
steps:
  - icon: 1
    title: 'Wskaż substraty (lewa strona)'
    text: 'W równaniu $\text{2 H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} \text{2 H}_2\text{O} + \text{O}_2$ jest jeden substrat: **nadtlenek wodoru** ($\text{H}_2\text{O}_2$).'
  - icon: 2
    title: 'Wskaż produkty (prawa strona)'
    text: 'Powstają dwa produkty: **woda** ($\text{H}_2\text{O}$) oraz **tlen** ($\text{O}_2$).'
  - icon: 3
    title: 'Wskaż katalizator (nad strzałką)'
    text: 'Nad strzałką stoi wzór $\text{MnO}_2$ – **tlenek manganu(IV)**. To katalizator: przyspiesza rozkład, ale nie wliczamy go ani do substratów, ani do produktów, ani do stosunku drobin!'
  - icon: 4
    title: 'Przeczytaj całość pełnym zdaniem'
    text: '„Dwie cząsteczki nadtlenku wodoru w obecności katalizatora – tlenku manganu(IV) – rozkładają się na dwie cząsteczki wody i jedną cząsteczkę tlenu”. Stosunek liczbowy drobin ($\text{H}_2\text{O}_2 : \text{H}_2\text{O} : \text{O}_2$) wynosi **$2 : 2 : 1$**.'
done: Potrafię czytać równania z katalizatorem!
```

```callout
kind: ciekawostka
title: Katalizatory w przemyśle i… w Twoim organizmie!
text: 'Katalizatory są wszędzie wokół nas. W przemyśle chemicznym żelazo przyspiesza produkcję amoniaku do nawozów ($\text{N}_2 + \text{3 H}_2 \xrightarrow{\text{Fe}} \text{2 NH}_3$). W rurach wydechowych samochodów reaktory katalityczne z platyną i rodem zamieniają trujące spaliny w bezpieczniejsze gazy. A dlaczego woda utleniona pieni się na rozciętym palcu albo na plasterku surowego ziemniaka? Ponieważ komórki zwierząt i roślin zawierają biologiczny katalizator – **enzym katalazę**, który błyskawicznie rozkłada $\text{H}_2\text{O}_2$!'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1 – Odczytaj pełnym zdaniem'
prompt: 'Dla równania $\text{N}_2 + \text{3 H}_2 \xrightarrow{\text{Fe}} \text{2 NH}_3$: (a) wskaż substraty, produkt i katalizator; (b) odczytaj równanie, nazywając dokładnie drobiny; (c) podaj stosunek liczbowy drobin substratów i produktu.'
hint: 'Sprawdź, które substancje stoją przed strzałką, która za strzałką, a jaki symbol umieszczono nad strzałką. Wszystkie trzy reagujące substancje zbudowane są z cząsteczek!'
answer: '(a) **Substraty:** azot ($\text{N}_2$) i wodór ($\text{H}_2$). **Produkt:** amoniak ($\text{NH}_3$). **Katalizator:** żelazo ($\text{Fe}$). (b) **Odczytanie:** Jedna cząsteczka azotu reaguje z trzema cząsteczkami wodoru w obecności katalizatora (żelaza), w wyniku czego powstają dwie cząsteczki amoniaku. (c) **Stosunek liczbowy drobin** ($\text{N}_2 : \text{H}_2 : \text{NH}_3$) wynosi **$1 : 3 : 2$**.'
```

```reveal
title: 'Zadanie 2 – Spalanie metanu w kuchence gazowej'
prompt: 'Dane jest równanie: $\text{CH}_4 + \text{2 O}_2 \to \text{CO}_2 + \text{2 H}_2\text{O}$. Ile cząsteczek tlenu potrzeba do całkowitego spalenia $15$ cząsteczek metanu i ile powstanie wówczas cząsteczek wody?'
hint: 'Odczytaj ze współczynników stosunek liczby cząsteczek metanu do tlenu i do wody: na każdą $1$ cząsteczkę $\text{CH}_4$ przypadają po $2$ cząsteczki $\text{O}_2$ oraz $2$ cząsteczki $\text{H}_2\text{O}$.'
answer: 'Stosunek liczbowy cząsteczek $\text{CH}_4 : \text{O}_2 : \text{CO}_2 : \text{H}_2\text{O}$ wynosi $1 : 2 : 1 : 2$. Zatem na $15$ cząsteczek metanu potrzeba $15 \cdot 2 = 30$ cząsteczek tlenu, a powstanie $15$ cząsteczek tlenku węgla(IV) oraz $15 \cdot 2 = 30$ cząsteczek wody.'
```

```reveal
title: 'Zadanie 3 – Wykryj błąd w odczytaniu!'
prompt: 'Uczeń przeczytał równanie $\text{2 C} + \text{O}_2 \to \text{2 CO}$ następująco: „Dwie cząsteczki węgla reagują z dwoma atomami tlenu, tworząc dwie cząsteczki tlenku węgla(II)”. Wskaż aż dwa błędy w tym zdaniu i zapisz poprawną wersję.'
hint: 'Przyjrzyj się uważnie zapisom $\text{2 C}$ oraz $\text{O}_2$ – które z nich oznacza pojedyncze atomy, a które cząsteczkę dwuatomową?'
answer: '**Błąd 1:** zapis $\text{2 C}$ oznacza **dwa atomy węgla**, a nie dwie cząsteczki węgla. **Błąd 2:** zapis $\text{O}_2$ oznacza **jedną cząsteczkę tlenu**, a nie dwa osobne atomy tlenu. **Poprawne odczytanie:** „Dwa atomy węgla reagują z jedną cząsteczką tlenu, tworząc dwie cząsteczki tlenku węgla(II)” (stosunek liczbowy drobin $2 : 1 : 2$).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – odczytywanie równań i rola katalizatora'
questions:
  - question: 'Które zdanie najdokładniej odczytuje równanie $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$?'
    options:
      - text: 'Dwa atomy wodoru reagują z jednym atomem tlenu, dając dwie cząsteczki wody.'
        feedback: 'Zapis $\text{H}_2$ i $\text{O}_2$ oznacza cząsteczki dwuatomowe, nie pojedyncze atomy.'
      - text: 'Dwie cząsteczki wodoru reagują z jedną cząsteczką tlenu, dając dwie cząsteczki wody.'
        correct: true
      - text: 'Cztery cząsteczki wodoru reagują z dwiema cząsteczkami tlenu, dając dwie cząsteczki wody.'
        feedback: 'Współczynnik przed $\text{H}_2$ to $2$, a przed $\text{O}_2$ stoi domyślne $1$.'
      - text: 'Dwie cząsteczki wodoru reagują z dwiema cząsteczkami tlenu, dając dwie cząsteczki wody.'
        feedback: 'Przed $\text{O}_2$ nie ma współczynnika $2$ – jest tam jedna cząsteczka tlenu (zbudowana z dwóch atomów).'
    explanation: 'Współczynniki $2$, $1$ i $2$ określają liczbę cząsteczek każdej z substancji: dwie cząsteczki $\text{H}_2$, jedna cząsteczka $\text{O}_2$ i dwie cząsteczki $\text{H}_2\text{O}$.'
  - question: 'W równaniu $\text{2 H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} \text{2 H}_2\text{O} + \text{O}_2$ tlenek manganu(IV) ($\text{MnO}_2$) pełni rolę:'
    options:
      - text: 'drugiego substratu, który zamienia się w wodę'
        feedback: 'Gdyby $\text{MnO}_2$ był substratem, musiałby stać przed strzałką ze znakiem plusa, a atomy manganu pojawiłyby się w produktach.'
      - text: 'produktu ubocznego, który wydziela się jako gaz'
        feedback: '$\text{MnO}_2$ jest czarnym ciałem stałym i nie powstaje w tej reakcji.'
      - text: 'katalizatora, który przyspiesza reakcję i sam się nie zużywa'
        correct: true
      - text: 'substancji zatrzymującej reakcję chemiczną'
        feedback: 'Dodatek $\text{MnO}_2$ gwałtownie przyspiesza rozkład nadtlenku wodoru.'
    explanation: 'Substancję wpisaną nad strzałką nazywamy katalizatorem – przyspiesza przebieg reakcji, nie ulegając przy tym trwałemu zużyciu.'
  - question: 'Jaki jest stosunek liczbowy drobin w równaniu $\text{N}_2 + \text{3 H}_2 \to \text{2 NH}_3$ (w kolejności: azot : wodór : amoniak)?'
    options:
      - text: '$2 : 2 : 3$'
        feedback: 'To indeksy dolne, nie współczynniki! Stosunek liczbowy drobin odczytujemy ze współczynników przed wzorami.'
      - text: '$1 : 3 : 2$'
        correct: true
      - text: '$2 : 6 : 2$'
        feedback: 'Policzono liczbę atomów zamiast liczby całych cząsteczek.'
      - text: '$1 : 2 : 3$'
        feedback: 'Sprawdź kolejność substancji: przed $\text{H}_2$ stoi $3$, a przed $\text{NH}_3$ stoi $2$.'
    explanation: 'Współczynniki stechiometryczne przed wzorami wynoszą kolejno $1$ (domyślne przy $\text{N}_2$), $3$ (przy $\text{H}_2$) oraz $2$ (przy $\text{NH}_3$), więc stosunek to $1 : 3 : 2$.'
  - question: 'W którym z poniższych zapisów podczas poprawnego czytania użyjesz słowa „atom”?'
    options:
      - text: '$\text{2 H}_2$'
        feedback: 'Indeks dolny $2$ oznacza dwie dwuatomowe cząsteczki wodoru.'
      - text: '$\text{3 CO}_2$'
        feedback: '$\text{CO}_2$ to związek o budowie cząsteczkowej – mówimy „trzy cząsteczki tlenku węgla(IV)”.'
      - text: '$\text{2 S}$'
        correct: true
      - text: '$\text{Cl}_2$'
        feedback: 'Chlor tworzy dwuatomowe cząsteczki $\text{Cl}_2$.'
    explanation: 'Zapis $\text{2 S}$ oznacza dwa pojedyncze atomy siarki. Pozostałe wzory przedstawiają cząsteczki pierwiastków lub związków.'
  - question: 'Zaznacz wszystkie prawdziwe zdania o katalizatorze.'
    multiple: true
    options:
      - text: 'Katalizator przyspiesza przebieg reakcji chemicznej.'
        correct: true
      - text: 'Masa katalizatora po zakończeniu reakcji jest taka sama jak przed jej rozpoczęciem.'
        correct: true
      - text: 'Katalizator zaliczamy do substratów reakcji i dopisujemy przed strzałką.'
        feedback: 'Katalizator nie zużywa się w reakcji, więc nie jest substratem – zapisujemy go nad strzałką.'
      - text: 'W organizmach żywych rolę katalizatorów pełnią enzymy.'
        correct: true
    explanation: 'Katalizator przyspiesza reakcję i sam pozostaje po niej niezużyty (dlatego stoi nad strzałką). Biologicznymi katalizatorami w komórkach są enzymy, np. katalaza.'
```

## Podsumowanie

- Odczytując równanie reakcji z udziałem pierwiastków i związków cząsteczkowych, dla pojedynczych symboli pierwiastków (np. $\text{C}$, $\text{S}$) mówimy **atom**, a dla pierwiastków dwuatomowych ($\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{Cl}_2$) i związków cząsteczkowych ($\text{H}_2\text{O}$, $\text{CO}_2$, $\text{NH}_3$, $\text{CH}_4$, $\text{HCl}$) mówimy **cząsteczka**.
- **Współczynniki stechiometryczne** wyznaczają **stosunek liczbowy drobin** substratów i produktów (np. w $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$ wynosi on $2 : 1 : 2$).
- **Substraty** stoją po lewej stronie strzałki, a **produkty** po prawej.
- **Katalizator** (np. $\text{MnO}_2$ w rozkładzie $\text{H}_2\text{O}_2$) to substancja przyspieszająca reakcję chemiczną, która sama się nie zużywa – nie jest ani substratem, ani produktem, więc zapisujemy ją **nad strzałką**.
