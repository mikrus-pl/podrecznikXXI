---
title: "Sztuczna inteligencja w medycynie i biomimetyka: jak inżynierowie podglądają naturę?"
requirements: ["IX.4"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego przewidywanie przestrzennego kształtu białek (np. przez system AlphaFold) jest przełomem w biologii i projektowaniu leków,
  - wymienisz najważniejsze zastosowania sztucznej inteligencji w medycynie (poszukiwanie leków, diagnostyka obrazowa, medycyna personalizowana) oraz jej realne ograniczenia,
  - zdefiniujesz biomimetykę i podasz konkretne przykłady rozwiązań inżynierskich inspirowanych budową organizmów,
  - wytłumaczysz fizyczny i biologiczny mechanizm efektu lotosu, przyczepności łapek gekona, łusek rekina, dzioba zimorodka oraz rzepów łopianu.
keywords: [sztuczna inteligencja, AlphaFold, zwijanie białek, projektowanie leków, medycyna personalizowana, biomimetyka, superhydrofobowość, siły van der Waalsa]
---

## Dwa kierunki inspiracji: komputer uczy się biologii, a inżynier uczy się od natury

Przez ostatnie stulecie biologia i inżynieria rozwijały się często w osobnych budynkach. W XXI wieku ta granica zniknęła i powstała dwukierunkowa autostrada wiedzy.

W pierwszym kierunku **informatyka i sztuczna inteligencja (AI)** pomagają biologom i lekarzom rozgryzać zagadki, które przerastały ludzki umysł – od przewidywania kształtu milionów białek po projektowanie nowych antybiotyków i wykrywanie wczesnych zmian nowotworowych. W drugim kierunku **natura sama jest najlepszym biurem projektowym na Ziemi**: przez **$3{,}8$ miliarda lat ewolucji** przetestowała miliony rozwiązań materiałowych i aerodynamicznych, a inżynierowie coraz częściej kopiują te pomysły w pociągach, samolotach, farbach i robotach.

## Część I: Sztuczna inteligencja w biotechnologii i medycynie

### 1. Pięćdziesięcioletnia zagadka zwijania białek i przełom AlphaFold

Żeby zrozumieć, dlaczego modele AI takie jak **AlphaFold** (uhonorowane w 2024 roku Nagrodą Nobla z chemii) wywołały trzęsienie ziemi w biologii, trzeba zapytać: *co decyduje o tym, jak działa białko?*

Z DNA potrafimy dziś bardzo szybko i tanio odczytać **sekwencję aminokwasów** w białku – jak długą listę kolorowych koralików na sznurku. Problem w tym, że w żywej komórce białko nie wisi jak prosty sznurek. Natychmiast po powstaniu zwija się w precyzyjną, trójwymiarową rzeźbę (strukturę 3D). **To właśnie ten przestrzenny kształt decyduje o funkcji białka**: o tym, czy będzie ono enzymem trawiącym skrobię, przeciwciałem łapiącym wirusa, czy kanałem w błonie komórkowej.

Niewielkie białko ze $100$ aminokwasów może teoretycznie wygiąć się na więcej sposobów, niż jest atomów w obserwowalnym Wszechświecie – a jednak w komórce zawsze w ułamku sekundy trafia w ten jeden właściwy kształt! Przez pół wieku biolodzy musieli żmudnie zamrażać i krystalizować pojedyncze białka w laboratoriach (np. metodą krystalografii rentgenowskiej lub kriomikroskopii elektronowej), co zajmowało miesiące albo całe doktoraty i kosztowało setki tysięcy złotych za **jedno** białko.

Systemy głębokiego uczenia (takie jak **AlphaFold**) przeanalizowały dziesiątki tysięcy wcześniej poznanych struktur białek oraz miliony sekwencji pokrewnych gatunków. Model dostrzega ukryte ślady ewolucji: jeśli w toku ewolucji mutacja jednego aminokwasu niemal zawsze wymusza zmianę drugiego w odległym miejscu łańcucha, oznacza to, że w zwiniętym białku te dwa miejsca muszą do siebie przylegać. Łącząc te sygnały z regułami geometrii chemicznej, AI nauczyła się przewidywać zwijanie łańcucha. Dziś po wpisaniu sekwencji aminokwasów model w ciągu **kilku minut** wyznacza trójwymiarowy kształt większości stabilnych domen białkowych z dokładnością zbliżoną do eksperymentu (choć nadal gorzej radzi sobie z białkami naturalnie nieuporządkowanymi, a wyniki wymagają weryfikacji w laboratorium). Udostępniona naukowcom baza obejmuje już ponad **$200$ milionów** struktur białek niemal wszystkich znanych organizmów.

### 2. Projektowanie leków *in silico* – wirtualne przymierzanie klucza do zamka

Większość leków działa jak maleńki **klucz**, który musi idealnie wpasować się w kieszeń („zamek”) konkretnego białka – na przykład enzymu chorobotwórczej bakterii albo zmutowanego białka napędzającego podziały komórki nowotworowej.

Kiedy naukowcy znają już kształt 3D celu białkowego, nie muszą na ślepo syntetyzować tysięcy substancji w probówkach. Algorytmy AI wykonują **przesiew *in silico*** (czyli „w krzemie” – w pamięci komputera): sprawdzają miliony wirtualnych cząsteczek, oceniają siłę ich wiązania z białkiem i przewidują, które z nich nie będą toksyczne dla człowieka. Dopiero kilkanaście najbardziej obiecujących związków trafia do prawdziwego laboratorium. W ten sposób zespoły badawcze odkryły już obiecujące kandydatki na nowe antybiotyki (m.in. przeciwko wyjątkowo lekoopornym bakteriom szpitalnym z gatunku *Acinetobacter baumannii*).

### 3. Diagnostyka obrazowa i medycyna personalizowana

- **Analiza obrazów medycznych:** głębokie sieci neuronowe wytrenowane na setkach tysięcy zdjęć **RTG, tomografii komputerowej (TK), rezonansu magnetycznego (MRI)** oraz preparatów **histopatologicznych** (wycinków tkanek pod mikroskopem) potrafią w ułamku sekundy zaznaczyć podejrzany, dwumilimetrowy guzek w płucach albo mikroskopijne uszkodzenia naczyń siatkówki oka w cukrzycy. Algorytm nie męczy się po dwunastu godzinach dyżuru i pełni rolę niezawodnej „drugiej pary oczu” radiologa.
- **Medycyna personalizowana (precyzyjna):** dwa nowotwory piersi lub płuc u różnych pacjentów mogą wyglądać podobnie pod zwykłym mikroskopem, ale mieć zupełnie inne mutacje w DNA. Ludzki genom liczy ponad $3$ miliardy par zasad – przeanalizowanie wszystkich różnic między zdrowym DNA pacjenta a DNA guza i dopasowanie do nich najlepszej terapii celowanej byłoby bez wsparcia algorytmów bioinformatycznych praktycznie niemożliwe.

```steps
title: Jak AI przyspiesza drogę od genu do nowego leku?
steps:
  - icon: 🧬
    title: 1. Odczyt sekwencji celu biologicznego
    text: Biolodzy identyfikują białko niezbędne do przetrwania bakterii lub wzrostu nowotworu i odczytują jego sekwencję aminokwasów z genomu.
  - icon: 🧩
    title: 2. Przewidzenie kształtu 3D (np. AlphaFold)
    text: Zamiast wieloletniej krystalizacji model AI w kilka minut buduje trójwymiarowy model białka i wskazuje jego aktywną „kieszeń” (zamek).
  - icon: 💻
    title: 3. Wirtualny przesiew milionów cząsteczek (in silico)
    text: Algorytmy przymierzają do białka miliony potencjalnych cząsteczek chemicznych, odrzucając słabo pasujące i prawdopodobnie toksyczne – zawężając listę do kilkudziesięciu najlepszych kandydatów.
  - icon: 🧪
    title: '4. Niezbędna weryfikacja: laboratorium i badania kliniczne'
    text: 'Komputer nie wystarcza! Wybrane cząsteczki muszą zostać zsyntetyzowane, sprawdzone na hodowlach komórkowych, a następnie przejść wieloletnie, rygorystyczne **badania kliniczne** z udziałem pacjentów, zanim trafią do aptek.'
done: Rola AI w medycynie – od modelu po aptekę!
```

```scene
model: biologia/bioinformatyka
title: Fałszywy skrót – czego naprawdę nauczył się model?
caption: 'Schemat zdjęć RTG: dwa płuca, zmiana to jasna plamka. Trafność liczona z 10 zdjęć testowych widocznych w scenie – to inny, mniejszy przykład niż w zadaniu niżej.'
height: 460
start: steps
params: { widok: ai, dane: A, trening: false, test: brak }
steps:
  - title: Dane treningowe
    text: 'Lekarze ze szpitala A opisali zdjęcia: „zmiana” albo „zdrowe”. Na każdym zdjęciu ze zmianą jest w rogu litera **P** – znak przenośnego aparatu, którego używa się u najciężej chorych.'
    focus: dane-treningowe
    state: { dane: A, trening: false, test: brak }
  - title: Model szuka najprostszego wzoru
    text: 'Sieć neuronowa nie wie, czym jest płuco. Szuka cechy, która najlepiej odróżnia opisane zdjęcia – a litera P zawsze stoi przy zmianie.'
    focus: uwaga-modelu
    state: { dane: A, trening: true, test: brak }
  - title: Test w tym samym szpitalu
    text: 'Nowe zdjęcia ze szpitala A – też z literą P. Model trafia 10 z 10 i wygląda na genialny.'
    focus: trafnosc
    state: { dane: A, trening: true, test: A }
  - title: Test w innym szpitalu
    text: 'W szpitalu B nikt nie oznacza zdjęć literą P. Trafność spada do 6 z 10: model nauczył się **fałszywego skrótu**, a nie wyglądu zmiany w płucu.'
    focus: test
    state: { dane: A, trening: true, test: B }
  - title: Dane z wielu ośrodków
    text: 'Trening na zdjęciach z wielu szpitali i aparatów, bez nieistotnych oznaczeń: model patrzy na plamkę w płucu i w szpitalu B trafia 9 z 10.'
    focus: uwaga-modelu
    state: { dane: rozne, trening: true, test: B }
  - title: Decyduje lekarz
    text: 'Jedną słabą zmianę model przeoczył. Dlatego AI jest „drugą parą oczu”, a diagnozę stawia lekarz, który zna całą historię pacjenta.'
    focus: trafnosc
    state: { dane: rozne, trening: true, test: B }
  - title: Twoja kolej
    text: 'Ustaw dane treningowe i szpital testowy. Dlaczego medyczny model AI trzeba sprawdzać w wielu niezależnych ośrodkach?'
    state: { dane: A, trening: true, test: brak }
parts:
  - id: dane-treningowe
    name: Dane treningowe
    text: 'Opisane przez lekarzy zdjęcia, na których model się uczy – razem ze wszystkimi przypadkowymi wzorami.'
  - id: uwaga-modelu
    name: Na co patrzy model
    text: 'Cecha, którą model uznał za najważniejszą. Jeśli w danych jest skrót (np. litera w rogu), model może nauczyć się właśnie jego.'
  - id: test
    name: Test na nowych zdjęciach
    text: 'Ramka = model widzi zmianę. ✓ – zgodnie z opisem lekarza, ✕ – pomyłka.'
  - id: trafnosc
    name: Trafność
    text: 'Ile zdjęć testowych model ocenił tak jak lekarz. Liczy się test na danych, których model wcześniej nie widział.'
controls:
  - id: dane
    label: Dane treningowe
    type: choice
    options: [{ value: A, label: szpital A (z literą P) }, { value: rozne, label: wiele szpitali }]
  - { id: trening, label: Model wytrenowany, type: toggle, value: false }
  - id: test
    label: Test
    type: choice
    options: [{ value: brak, label: bez testu }, { value: A, label: szpital A }, { value: B, label: szpital B }]
```

```callout
kind: uwaga
title: Czego AI w medycynie NIE potrafi i dlaczego lekarz jest niezastąpiony?
text: |
  Sztuczna inteligencja jest potężnym narzędziem wspomagającym, ale ma poważne ograniczenia:

  1. **Jakość danych treningowych:** jeśli algorytm uczono głównie na danych jednej populacji lub z jednego typu aparatu RTG, w innym szpitalu może popełniać groźne błędy.
  2. **Fałszywe skróty (problem „czarnej skrzynki”):** model czasem nie rozumie biologii – zdarzało się, że sieć rozpoznawała „ciężki przypadek” nie po zmianach w płucach, lecz po napisie z przenośnego aparatu RTG używanego na oddziałach intensywnej terapii!
  3. **Brak odpowiedzialności i empatii:** ostateczną diagnozę i plan leczenia zawsze stawia **lekarz**, który zna pełną historię pacjenta, bierze odpowiedzialność prawną i etyczną oraz rozmawia z chorym człowiekiem.
```

## Część II: Biomimetyka – gdy inżynierowie podglądają naturę

Sztuczna inteligencja pomaga nam zrozumieć biologię, ale biologia od dekad rewanżuje się technice. Zanim ludzie zbudowali pierwszy samolot czy wodoodporną kurtkę, żywe organizmy rozwiązały już niemal każdy problem inżynierski: jak przykleić się bez kleju, jak pływać z minimalnym oporem, jak pozostać czystym w błocie i jak cicho wchodzić do gęstego ośrodka.

```callout
kind: definicja
title: Biomimetyka (bionika)
text: '**Biomimetyka** (z gr. *bios* – życie, *mimesis* – naśladowanie), nazywana także bioniką, to dziedzina nauki i inżynierii, która bada budowę oraz mechanizmy działania żywych organizmów, aby na ich podstawie projektować innowacyjne materiały, urządzenia i technologie.'
```

Przyjrzyjmy się pięciu najsłynniejszym rozwiązaniom, w których **mikroskopowy szczegół z przyrody** rozwiązał bardzo konkretny problem techniczny.

```scene
model: biologia/biomimetyka-galeria
title: Natura i technika – ta sama zasada
caption: 'Rysunki schematyczne, bez zachowania skali. Przełącznik „Powiększenie” pokazuje zasadę działania – element, który ją niesie, ma ten sam kolor w naturze i w technice. Gekona w galerii nie ma – opisuje go punkt 5.'
height: 460
start: steps
params: { widok: galeria, para: lopian, lupa: false }
steps:
  - title: Łopian i rzep
    text: 'Owoc łopianu czepia się sierści i ubrań. George de Mestral obejrzał go pod mikroskopem w 1941 roku – i wymyślił **rzepy**.'
    state: { para: lopian, lupa: false }
  - title: Haczyki i pętelki
    text: 'W powiększeniu widać elastyczne **haczyki**, które zaczepiają się o **pętelki**. Taśma rzepu ma to samo: mikrohaczyki z jednej strony, pętelki z drugiej.'
    focus: zasada
    state: { para: lopian, lupa: true }
  - title: Liść lotosu
    text: 'Mikrowypustki pokryte woskiem więżą poduszkę powietrza: kropla dotyka liścia w niewielu punktach, zwija się w kulkę i stacza, zabierając brud. To **superhydrofobowość**.'
    focus: natura
    state: { para: lotos, lupa: true }
  - title: Dziób zimorodka
    text: 'Smukły klin rozsuwa ośrodek zamiast w niego uderzać. Przód pociągu Shinkansen o takim kształcie: koniec huku w tunelach, o 15% mniej prądu i o 10% większa prędkość.'
    focus: korzysc
    state: { para: zimorodek, lupa: true }
  - title: Skóra rekina
    text: 'Ząbki skórne z podłużnymi **mikrorowkami** porządkują przepływ przy powierzchni i zmniejszają opór tarcia. Folie *riblets* na kadłubach oszczędzają paliwo.'
    state: { para: rekin, lupa: true }
  - title: Twoja kolej
    text: 'Przełączaj pary i powiększenie. Inżynier kopiuje kształt i zasadę – nie materiał organizmu. Pokaż to na jednym przykładzie.'
    state: { para: lotos, lupa: false }
parts:
  - id: natura
    name: Natura
    text: 'Rozwiązanie, które organizmy wykształciły w toku ewolucji.'
  - id: technika
    name: Technika
    text: 'Wynalazek, który kopiuje zasadę działania i kształt, a nie materiał organizmu.'
  - id: zasada
    name: Zasada działania
    text: 'To, co inżynierowie podpatrzyli w przyrodzie. W powiększeniu wyróżnione tym samym kolorem po obu stronach.'
  - id: korzysc
    name: Korzyść
    text: 'Mniej energii, paliwa, wody i surowców.'
controls:
  - id: para
    label: Para
    type: choice
    options: [{ value: lopian, label: łopian → rzep }, { value: lotos, label: lotos → powłoka }, { value: zimorodek, label: zimorodek → Shinkansen }, { value: rekin, label: rekin → folia }]
  - { id: lupa, label: Powiększenie (zasada), type: toggle, value: false }
```

### 1. Owoce łopianu → rzepy (Velcro)

W 1941 roku szwajcarski inżynier George de Mestral wrócił ze spaceru w Alpach z psem oblepionym kolczastymi owocostanami (koszyczkami) **łopianu**. Zamiast tylko je wyrzucić, włożył jeden pod mikroskop. Zobaczył, że końcówki kolców na łuskach nie są proste jak igły – są wygięte w setki drobnych, elastycznych **haczyków**, które bezbłędnie wczepiały się w pętelki sierści i wełnianych spodni. Po latach prób odtworzył ten mechanizm w nylonie: jedna taśma ma rzędy mikrohaczyków, druga – gęste pętelki. Tak powstał **rzep (Velcro** – nazwa od francuskich słów *velours*, czyli aksamit, i *crochet*, czyli haczyk), używany dziś od butów sportowych po statki kosmiczne!

### 2. Liść lotosu → samoczyszczące farby, tynki i szyby

Kwiat lotosu wyrasta z mętnego, błotnistego stawu, a jego liście pozostają nieskazitelnie czyste. Wydawałoby się, że liść musi być idealnie gładki jak wypolerowane szkło. Tymczasem pod mikroskopem elektronowym widać coś zupełnie przeciwnego! Powierzchnię liścia pokrywa dwupoziomowa, hierarchiczna struktura: gęste **mikrowypustki** pokryte jeszcze mniejszymi **nanokryształkami hydrofobowego (odpychającego wodę) wosku**.

```text
   GLADKA POWIERZCHNIA                   LISC LOTOSU (SUPERHYDROFOBOWOSC)
   (woda rozlewa sie plasko)             (kropla zwija sie w idealna kulke)

                                                 .---.
        .----------------.                      /     \  <-- woda nie wnika
       /   woda + brud    \                    | kropla|     miedzy wypustki
   ============================                 \ * * /      i porywa kurz (*)
       brud zostaje na szkle                     '---'
                                             ^  ^  ^  ^  ^  <-- mikrowypustki
                                            / \/ \/ \/ \/ \     z woskiem +
                                           =================    uwiezione powietrze
```

Ponieważ między wypustkami zostaje uwięziona poduszka powietrza, kropla wody styka się z liściem zaledwie na kilku procentach swojej powierzchni (kąt zwilżania przekracza $150^\circ$ – to **superhydrofobowość**). Zamiast się rozlewać, zwija się w niemal idealną kulkę i stacza nawet przy minimalnym nachyleniu – a ponieważ drobiny kurzu mają minimalny styk z woskowymi czubkami i chętniej przylegają do wody, tocząca się kropla **zbiera brud ze sobą jak mikroskopijny odkurzacz**. Na tej zasadzie działają dziś samoczyszczące elewacje budynków, hydrofobowe szyby i tkaniny odporne na plamy.

### 3. Dziób zimorodka → cichy i oszczędny pociąg Shinkansen

Gdy japońskie szybkie pociągi **Shinkansen** przekroczyły $270\text{–}300\text{ km/h}$, inżynierowie natrafili na nieoczekiwany problem: pociąg o tępym przodzie wpadający w wąski tunel działał jak tłok w strzykawce. Pchał przed sobą falę sprężonego powietrza, która na wyjściu z tunelu dawała ogłuszający huk słyszalny z kilkuset metrów!

Główny inżynier projektu, Eiji Nakatsu – prywatnie zapalony obserwator ptaków – zadał świetne pytanie biologiczne: *jakie zwierzę w naturze codziennie przechodzi z ogromną prędkością z rzadkiego ośrodka (powietrza) do gęstego (wody) niemal bez fali uderzeniowej i rozbryzgu?* **Zimorodek!** Jego długi, smukły, klinowaty dziób delikatnie rozsuwa wodę na boki zamiast w nią uderzać. Po nadaniu przodowi pociągu serii 500 kształtu inspirowanego dziobem zimorodka zniknął huk w tunelach, a przy okazji pociąg zużywał o **$15\%$ mniej prądu** i osiągał o **$10\%$ wyższą prędkość**!

### 4. Łuski rekina → powłoki samolotów, statków i powierzchnie antybakteryjne

Gdyby pogłaskać rekina „pod włos”, jego skóra przypominałaby ostry papier ścierny. Pokrywają ją tysiące maleńkich **ząbków skórnych (łusek plakoidalnych)** z precyzyjnymi, podłużnymi **mikrorowkami**. Choć brzmi to paradoksalnie, przy szybkim ruchu w wodzie lub powietrzu tuż przy gładkiej ściance powstają drobne, poprzeczne wiry (turbulencje), które szorują powierzchnię i zwiększają opór. Podłużne mikrorowki unoszą te mikrowiry ponad wierzchołki żeberek i porządkują przepływ przy powierzchni, zmniejszając opór tarcia nawet o kilka procent!

Powłoki z podobnymi mikrorowkami (tzw. folie *riblets*) stosuje się dziś na kadłubach statków i samolotów pasażerskich (redukując zużycie paliwa o miliony litrów rocznie), a także w wyczynowych strojach pływackich. Co ciekawe, specjalny mikrowzór żeberkowy o wymiarach dobranych do wielkości komórki bakterii utrudnia drobnoustrojom znalezienie płaskiego oparcia i tworzenie biofilmu – stąd inspirowane skórą rekina folie szpitalne (np. na klamkach i cewnikach) ograniczające zakażenia bez użycia antybiotyków!

### 5. Łapki gekona → taśmy wielokrotnego klejenia bez kleju

Gekon wspina się bez trudu po pionowej szklanej szybie, a nawet wisi na suficie na jednej łapce – mimo że jego stopy są całkowicie suche i nie wydzielają żadnego lepkiego śluzu.

Sekret tkwi w **skali nanometrycznej**: na poduszkach palców gekona rosną miliony mikroskopijnych włosków (**szczecinek**), z których każdy rozgałęzia się na setki jeszcze cieńszych, płaskich końcówek (**nanołopatek**). Dzięki temu łapka przylega do mikroskopijnych nierówności szkła w **miliardach punktów naraz**. Na tak małej odległości (ułamki nanometra) między atomami łapki a atomami szkła zaczynają działać słabe oddziaływania międzycząsteczkowe zwane **siłami van der Waalsa** (oparte na chwilowym przyciąganiu chmur elektronowych sąsiadujących atomów). Pojedyncze oddziaływanie jest znikome, ale pomnożone przez miliardy końcówek wytwarza siłę przyczepności wielokrotnie przekraczającą ciężar samej jaszczurki! A kiedy gekon odgina palce pod odpowiednim kątem, wiązania puszczają po kolei jak zamek błyskawiczny – bez wysiłku i bez brudzenia powierzchni. Inżynierowie tworzą dziś w ten sposób taśmy wielokrotnego użytku (można je myć wodą!) oraz chwytaki dla robotów przemysłowych i kosmicznych.

### Zestawienie przykładów biomimetyki

| wzór z natury | mikroskopowy lub fizyczny mechanizm | rozwiązanie inżynierskie | główna korzyść praktyczna |
|---|---|---|---|
| **Owoce łopianu** | elastyczne mikrohaczyki zaczepiające się o pętelki | **rzepy (Velcro)** | szybkie, wielokrotne zapięcie bez kleju i guzików |
| **Liść lotosu** | mikrowypustki + nanokryształki wosku (superhydrofobowość) | **samoczyszczące farby, tynki, szyby** | deszcz spłukuje brud bez detergentów |
| **Dziób zimorodka** | smukły klin płynnie rozsuwający ośrodek bez fali uderzeniowej | **dziób pociągu Shinkansen** | eliminacja huku w tunelach, $-15\%$ zużycia energii |
| **Łuski rekina** | podłużne mikrorowki (*riblets*) tłumiące turbulencje przy ściance | **powłoki samolotów, statków, folie antybakteryjne** | niższy opór i zużycie paliwa; mniejsze osadzanie bakterii |
| **Łapki gekona** | miliardy nanołopatek wykorzystujących siły van der Waalsa | **suche taśmy wielokrotnego klejenia, chwytaki robotów** | silna przyczepność bez kleju, łatwe odrywanie pod kątem |

## Przeanalizuj dwa przypadki

```reveal
title: 'Zadanie 1: Zagadka spadku skuteczności szpitalnej AI'
prompt: 'Zespół informatyków wytrenował model AI do wykrywania zapalenia płuc na zdjęciach RTG w jednym dużym szpitalu klinicznym. Na testach wewnętrznych algorytm osiągnął imponujące $96\%$ poprawnych rozpoznań. Gdy jednak wdrożono go w innym szpitalu, skuteczność niespodziewanie spadła do $64\%$. Wyjaśnij, jakie mogą być przyczyny takiego błędu oraz dlaczego lekarz nie może ślepo ufać wynikowi algorytmu.'
hint: 'Pomyśl o problemie „czarnej skrzynki” i o tym, czym mogą różnić się zdjęcia RTG lub pacjenci między dwoma różnymi szpitalami.'
answer: 'Algorytm mógł nauczyć się **niezwiązanych z chorobą cech lokalnych** (tzw. skrótów danych), na przykład: charakterystycznego szumu starszego aparatu RTG używanego na oddziale ratunkowym, ułożenia pacjenta (leżące zdjęcia z przenośnego aparatu robi się zwykle ciężej chorym) albo oznaczeń literowych na rogu zdjęcia. W innym szpitalu, gdzie używa się innych aparatów i procedur, te fałszywe wskazówki zniknęły i skuteczność załamała się. Dlatego każdy medyczny model AI wymaga walidacji w wielu niezależnych ośrodkach, a ostateczną diagnozę stawia **lekarz**, łącząc obraz z objawami i badaniami pacjenta.'
```

```reveal
title: 'Zadanie 2: Który wynalazek natury wybrać?'
prompt: 'Inżynierowie projektują **roboty serwisowe**, które mają pełzać po zewnętrznym, gładkim, metalowym poszyciu satelity w próżni kosmicznej, aby usuwać drobne usterki. Zwykłe przyssawki próżniowe w kosmosie NIE działają (bo wokół i tak panuje próżnia – brak ciśnienia atmosferycznego, które dociskałoby przyssawkę!), a tradycyjne kleje chemiczne zamarzają i tracą lepkość. Który mechanizm z tej lekcji najlepiej sprawdzi się w stopach takiego robota i dlaczego?'
hint: 'Które zwierzę trzyma się idealnie gładkiego szkła bez podciśnienia i bez mokrego kleju?'
answer: 'Najlepiej sprawdzi się **mechanizm łapek gekona** (syntetyczne mikrowłoski wykorzystujące **siły van der Waalsa**). Siły van der Waalsa są oddziaływaniami międzycząsteczkowymi – działają równie skutecznie w **próżni kosmicznej** i w skrajnych temperaturach, nie potrzebują ciśnienia powietrza (w przeciwieństwie do przyssawek), nie wymagają lepkiego kleju i pozwalają robotowi wielokrotnie przyczepiać i odrywać stopy przez zmianę kąta ułożenia (NASA rzeczywiście testuje chwytaki „gekonowe” na Międzynarodowej Stacji Kosmicznej!).'
```

## Połącz inspirację z mechanizmem

```match
title: Połącz pojęcie lub wzór z natury z właściwym mechanizmem działania
pairs:
  - { left: 'System AlphaFold', right: 'Przewidywanie kształtu 3D białka na podstawie sekwencji aminokwasów' }
  - { left: 'Przesiew in silico w projektowaniu leków', right: 'Wirtualne testowanie dopasowania milionów cząsteczek do białka docelowego w komputerze' }
  - { left: 'Liść lotosu', right: 'Mikrowypustki z woskiem zwijające wodę w kulki, które zabierają brud (superhydrofobowość)' }
  - { left: 'Łapki gekona', right: 'Miliardy nanołopatek generujących sumarycznie silne oddziaływania van der Waalsa bez kleju' }
  - { left: 'Łuski rekina', right: 'Podłużne mikrorowki ograniczające turbulencje i opór tarcia w przepływie płynu' }
  - { left: 'Dziób zimorodka', right: 'Klinowaty profil redukujący falę ciśnienia i hałas pociągu przy wjeździe do tunelu' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego rozwiązanie zagadki zwijania białek (m.in. przez AlphaFold) ma tak ogromne znaczenie dla tworzenia nowych leków?'
    options:
      - text: 'Ponieważ funkcja białka i sposób wiązania się z nim leku zależą bezpośrednio od jego trójwymiarowego kształtu, a AI pozwala przewidzieć ten kształt w minuty zamiast lat żmudnych badań laboratoryjnych.'
        correct: true
      - text: 'Ponieważ AlphaFold pozwala natychmiast podać zaprojektowany lek pacjentom z pominięciem badań klinicznych.'
        feedback: Model AI przyspiesza wczesny etap badań, ale każdy lek nadal musi przejść pełne badania laboratoryjne i kliniczne sprawdzające bezpieczeństwo u ludzi.
      - text: 'Ponieważ dzięki AI białka przestały składać się z aminokwasów i można je budować z krzemu.'
        feedback: Białka zawsze zbudowane są z aminokwasów; *in silico* oznacza wyłącznie przeprowadzanie symulacji w komputerze.
    explanation: Poznanie kształtu 3D białka docelowego („zamka”) umożliwia znacznie szybsze i celniejsze zaprojektowanie cząsteczki leku („klucza”).
  - question: 'Jaką prawdziwą przyczynę fizyczną ma efekt samoczyszczenia liścia lotosu (i samoczyszczących farb elewacyjnych)?'
    options:
      - text: 'Powierzchnia ma gęste mikrowypustki pokryte hydrofobowym woskiem, przez co woda nie zwilża powierzchni, zwija się w kulki i staczając się, porywa ze sobą cząsteczki brudu.'
        correct: true
      - text: 'Liść lotosu jest najbardziej gładką, pozbawioną jakichkolwiek nierówności powierzchnią w przyrodzie.'
        feedback: Właśnie w tym tkwi zaskoczenie biomimetyki – pod mikroskopem liść lotosu jest szorstki, pełen mikro- i nanostruktur utrzymujących poduszkę powietrza.
      - text: 'Liść lotosu stale wydziela silny kwas rozpuszczający cząsteczki błota i kurzu.'
        feedback: Efekt lotosu jest zjawiskiem czysto fizycznym (geometryczno-powierzchniowym), a nie rozpuszczaniem chemicznym.
  - question: 'Które zdanie najrzetelniej opisuje rolę sztucznej inteligencji w diagnostyce obrazowej (np. ocenie RTG i MRI)?'
    options:
      - text: 'AI służy jako szybkie narzędzie wspierające lekarza w wykrywaniu drobnych zmian, lecz wymaga weryfikacji na różnorodnych danych i ostatecznej decyzji specjalisty.'
        correct: true
      - text: 'AI jest nieomylna i potrafi zastąpić lekarza oraz badania kliniczne w każdej sytuacji medycznej.'
        feedback: Algorytmy mogą popełniać błędy wynikające z uprzedzeń danych treningowych i nie przejmują odpowiedzialności klinicznej ani etycznej.
      - text: 'AI nadaje się wyłącznie do analizy tekstów, a nie potrafi przetwarzać obrazów radiologicznych ani danych genetycznych.'
        feedback: Analiza obrazów medycznych oraz sekwencji genomów to dziś jedne z najbardziej rozwiniętych i najskuteczniejszych zastosowań AI w medycynie.
  - question: 'Zaznacz wszystkie poprawne pary „inspiracja biologiczna – zastosowanie inżynierskie”.'
    multiple: true
    options:
      - { text: 'Owoce łopianu (mikrohaczyki) – rzepy Velcro.', correct: true }
      - { text: 'Dziób zimorodka – aerodynamiczny przód szybkich pociągów Shinkansen.', correct: true }
      - { text: 'Łuski rekina – powłoki zmniejszające opór tarcia statków i samolotów.', correct: true }
      - { text: 'Łapki gekona – lepkie kleje wodne na bazie cukru i białek.' }
    explanation: Łapki gekona działają całkowicie na sucho dzięki siłom van der Waalsa na miliardach nanołopatek, bez żadnego kleju. Pozostałe trzy pary to klasyczne sukcesy biomimetyki.
```

## Podsumowanie

- **Sztuczna inteligencja w biotechnologii** zrewolucjonizowała biologię molekularną: modele takie jak **AlphaFold** przewidują w minuty **kształt 3D białek** z sekwencji aminokwasów, co wcześniej zajmowało lata pracy laboratoryjnej.
- AI przyspiesza **projektowanie leków (*in silico*)**, wspiera lekarzy w **diagnostyce obrazowej** (RTG, TK, MRI, histopatologia) oraz umożliwia **medycynę personalizowaną** dopasowaną do genomu nowotworu pacjenta.
- Algorytmy AI mają jednak realne ograniczenia (zależność od jakości danych treningowych, ryzyko fałszywych korelacji) – **nie zastępują badań klinicznych ani odpowiedzialności lekarza**.
- **Biomimetyka (bionika)** czerpie z $3{,}8$ miliarda lat ewolucji: owoce łopianu dały **rzepy Velcro**, mikrowypustki liścia lotosu – **powłoki samoczyszczące**, dziób zimorodka – **cichy i energooszczędny pociąg Shinkansen**, łuski rekina – **powłoki redukujące turbulencje**, a nanołopatki gekona – **suche taśmy i chwytaki wykorzystujące siły van der Waalsa**.
