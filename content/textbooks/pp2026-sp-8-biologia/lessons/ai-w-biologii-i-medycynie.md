---
title: "Sztuczna inteligencja w biologii i medycynie"
requirements: ["12.p1.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz w prosty sposób, jak działają modele sztucznej inteligencji w nauce,'
  - 'podasz konkretne zastosowania AI w analizie obrazów medycznych, przewidywaniu kształtu białek i projektowaniu leków,'
  - 'wskażesz główne ograniczenia i zagrożenia AI: błędy poza próbą treningową, uprzedzenia w danych, prywatność i kwestię odpowiedzialności,'
  - 'uzasadnisz, dlaczego sztuczna inteligencja wspiera lekarza i biologa, ale nie może ich zastąpić.'
keywords: [sztuczna inteligencja, uczenie maszynowe, obrazowanie medyczne, RTG, tomografia komputerowa, rezonans magnetyczny, AlphaFold, struktura białek, projektowanie leków, stronniczość danych, ochrona danych pacjentów]
---

## Druga para oczu, która nigdy się nie męczy

Wyobraź sobie dyżur radiologa w dużym szpitalu. W ciągu jednego dnia trzeba dokładnie obejrzeć kilkaset zdjęć rentgenowskich płuc oraz tysiące warstwowych przekrojów z tomografu komputerowego. Pod koniec dwunastej godziny ludzkie oczy pieką, a koncentracja spada. Tymczasem wczesna zmiana nowotworowa na zdjęciu może wyglądać jak ledwie widoczna plamka o średnicy dwóch milimetrów.

W takiej chwili lekarzowi coraz częściej pomaga program komputerowy oparty na **sztucznej inteligencji (AI)** – nie po to, by wyręczyć człowieka w decyzji, lecz by w kilka sekund przejrzeć obraz, zaznaczyć podejrzany obszar i podpowiedzieć: „Spójrz najpierw tutaj!”.

Jak komputer „uczy się” widzieć choroby i dlaczego ta sama technologia rozwiązuje dziś jedną z największych zagadek biologii?

## Bez magii – jak uczy się sztuczna inteligencja?

Zwykły program komputerowy działa jak przepis kulinarny napisany linijka po linijce przez programistę: „jeśli A, to zrób B”. W medycynie to jednak nie wystarcza – nie da się opisać prostym wzorem, jak dokładnie wygląda każde znamię na skórze albo każdy guzek na zdjęciu płuc, bo u każdego człowieka wygląda to nieco inaczej.

```callout
kind: definicja
title: Sztuczna inteligencja (AI) i uczenie maszynowe
text: '**Sztuczna inteligencja** w nauce to zbiór metod (zwłaszcza tzw. **uczenia maszynowego** i sieci neuronowych), w których program komputerowy nie dostaje sztywnych reguł, lecz analizuje tysiące lub miliony przykładów i sam wychwytuje powtarzające się wzorce matematyczne.'
```

Ważne rozróżnienie: model AI **nie myśli, nie rozumie choroby i nic nie czuje**. To bardzo sprawne narzędzie statystyczne – ocenia, jak bardzo nowy obraz lub ciąg danych przypomina przykłady widziane w trakcie treningu.

```steps
title: Jak powstaje program AI wspierający ocenę zdjęć RTG?
steps:
  - icon: 🗂️
    title: Zbieranie i opisywanie danych
    text: 'Zespoły doświadczonych lekarzy gromadzą dziesiątki tysięcy zanonimizowanych zdjęć (np. RTG klatki piersiowej) i dokładnie oznaczają, które płuca są zdrowe, a na których widać zmiany.'
  - icon: ⚙️
    title: Trening modelu
    text: 'Algorytm wielokrotnie przegląda te zdjęcia i stopniowo dostraja miliony wewnętrznych liczb (wag), aż nauczy się odróżniać subtelne różnice w kształcie, gęstości i fakturze tkanek.'
  - icon: 🧪
    title: Test na zupełnie nowych zdjęciach
    text: 'Model sprawdza się na danych, których nigdy wcześniej nie widział – najlepiej z innych szpitali i z innych aparatów RTG – aby upewnić się, że naprawdę rozpoznaje chorobę, a nie uczy się „na pamięć”.'
  - icon: 🩺
    title: Wsparcie pracy lekarza
    text: 'W szpitalu system AI oznacza na ekranie podejrzany fragment i ustawia najpilniejsze badania na początku kolejki. Ostateczną diagnozę stawia i podpisuje **lekarz**.'
done: AI wspiera człowieka krok po kroku!
```

## Najważniejsze zastosowania AI w medycynie i biologii

### 1. Analiza obrazów medycznych – szybsze wykrywanie chorób

Obrazowanie medyczne to obszar, w którym AI osiągnęła już ogromną skuteczność. Algorytmy wspomagają dziś ocenę:
- **zdjęć rentgenowskich (RTG)** – m.in. wykrywanie drobnych złamań kości, zapalenia płuc czy wczesnych guzków,
- **tomografii komputerowej (TK) i rezonansu magnetycznego (MRI)** – błyskawiczne wykrywanie świeżego udaru mózgu lub zatoru płucnego, gdy każda minuta decyduje o życiu pacjenta,
- **zdjęć znamion skórnych** – pomoc dermatologom we wczesnym wychwytywaniu czerniaka,
- **zdjęć dna oka (siatkówki)** – wykrywanie wczesnych uszkodzeń naczyń krwionośnych u osób z cukrzycą (retinopatii cukrzycowej), zanim dojdzie do utraty wzroku,
- **preparatów mikroskopowych tkanek** – liczenie nieprawidłowych komórek w badaniach onkologicznych.

### 2. Przewidywanie trójwymiarowego kształtu białek – przełom AlphaFold

Białka to mikroskopijne „maszyny” naszych komórek: enzymy, hormony, przeciwciała i elementy budulcowe. Każde białko powstaje jako długi łańcuch aminokwasów, który w ułamku sekundy zwija się w bardzo złożony **trójwymiarowy kształt (strukturę 3D)**. To właśnie ten kształt decyduje o tym, jak białko działa – podobnie jak kształt klucza decyduje, do którego zamka pasuje.

Przez ponad pięćdziesiąt lat ustalenie kształtu jednego białka w laboratorium zajmowało naukowcom miesiące, a czasem całe lata ciężkich badań. Wszystko zmienił system sztucznej inteligencji **AlphaFold** (opracowany przez zespół Google DeepMind), który na podstawie samej sekwencji aminokwasów potrafi w kilka minut przewidzieć trójwymiarową strukturę białka z dokładnością zbliżoną do eksperymentów laboratoryjnych!

```callout
kind: ciekawostka
title: Nagroda Nobla za rozwiązanie 50-letniej zagadki biologii
text: 'W 2024 roku twórcy systemu AlphaFold (Demis Hassabis i John Jumper) wraz z pionierem projektowania nowych białek (Davidem Bakerem) otrzymali **Nagrodę Nobla z chemii**. Baza przewidywań AlphaFold zawiera już struktury ponad **200 milionów białek** niemal wszystkich znanych gatunków organizmów – i jest dostępna bezpłatnie dla naukowców na całym świecie!'
```

### 3. Projektowanie leków i badanie przyrody

Znając dokładny kształt 3D białka bakterii lub wirusa, naukowcy mogą za pomocą AI przeszukiwać w komputerze **miliardy potencjalnych cząsteczek leków**, szukając tych, które najlepiej „zablokują” dany patogen. Dzięki temu wstępny etap odkrywania leków – w tym nowych antybiotyków przeciwko bakteriom opornym na dotychczasowe leczenie – skraca się z lat do miesięcy.

W ekologii i ochronie przyrody modele AI rozpoznają ponadto głosy ptaków i nietoperzy z wielomiesięcznych nagrań w lesie, liczą zagrożone gatunki zwierząt na zdjęciach z fotopułapek i wykrywają nielegalną wycinkę lasów na zdjęciach satelitarnych.

## Druga strona medalu – ograniczenia i zagrożenia AI

Entuzjazm wobec sztucznej inteligencji musi iść w parze z trzeźwym, krytycznym spojrzeniem. W medycynie błąd programu nie oznacza źle dobranego filmu w serwisie streamingowym – może kosztować czyjeś zdrowie lub życie.

Zobacz na prostym przykładzie, jak model może nauczyć się czegoś zupełnie innego, niż chcieli jego twórcy.

```scene
model: biologia/bioinformatyka
title: Czego naprawdę nauczył się model?
caption: 'Schemat zdjęć RTG: dwa płuca, zmiana to jasna plamka. Trafność policzono z 10 zdjęć testowych widocznych w scenie.'
height: 460
start: steps
params: { widok: ai, dane: A, trening: false, test: brak }
steps:
  - title: Zdjęcia opisane przez lekarzy
    text: 'Lekarze ze szpitala A opisali zdjęcia: „zmiana” albo „zdrowe”. Przyjrzyj się – na każdym zdjęciu ze zmianą jest w rogu litera **P**. To oznaczenie aparatu przenośnego, którego używa się u najciężej chorych.'
    state: { dane: A, trening: false, test: brak }
    focus: dane-treningowe
  - title: Trening – model szuka wzoru
    text: 'Model sam szuka tego, co odróżnia „zmianę” od „zdrowych”. Najprostsza wskazówka? Litera **P** – zawsze stoi przy zmianie. Model nie rozumie choroby, wychwytuje tylko to, co się powtarza.'
    state: { dane: A, trening: true, test: brak }
    focus: uwaga-modelu
  - title: Test w tym samym szpitalu
    text: 'Nowe zdjęcia ze szpitala A – też z literą P przy zmianach. Model trafia **10 z 10**. Wygląda genialnie…'
    state: { dane: A, trening: true, test: A }
    focus: trafnosc
  - title: Test w innym szpitalu
    text: 'W szpitalu B nikt nie oznacza zdjęć literą P. Model nie widzi żadnej zmiany i trafia tylko **6 z 10, czyli 60%**. Nauczył się „skrótu”, a nie wyglądu płuc – to **błąd na danych spoza próby treningowej**.'
    state: { dane: A, trening: true, test: B }
    focus: test
  - title: Lepsze dane
    text: 'Nowy trening: zdjęcia z **wielu szpitali i aparatów**, bez nieistotnych oznaczeń. Teraz model patrzy na **plamkę w płucu** – w szpitalu B trafia 9 z 10.'
    state: { dane: rozne, trening: true, test: B }
    focus: uwaga-modelu
  - title: Ostatnie słowo – lekarz
    text: 'Jedną słabą, ledwo widoczną zmianę model przeoczył (✕). Dlatego AI tylko podpowiada, a diagnozę stawia i podpisuje **lekarz**.'
    state: { dane: rozne, trening: true, test: B }
    focus: trafnosc
  - title: Twoja kolej
    text: 'Ustaw teraz dane treningowe i szpital testowy. Który model jest bezpieczniejszy w nowym szpitalu – i dlaczego?'
    state: { dane: A, trening: true, test: brak }
parts:
  - id: dane-treningowe
    name: Dane treningowe
    text: 'Zdjęcia opisane przez lekarzy („zmiana” albo „zdrowe”). Z nich model uczy się wzorów – także tych przypadkowych.'
  - id: uwaga-modelu
    name: Na co patrzy model
    text: 'Model wybiera cechę, która najlepiej odróżnia opisane zdjęcia. Jeśli w danych jest „skrót” (np. litera w rogu), może nauczyć się właśnie jego.'
  - id: test
    name: Test na nowych zdjęciach
    text: 'Ramka oznacza: model widzi zmianę. Znak ✓ – zgodnie z opisem lekarza, ✕ – pomyłka.'
  - id: trafnosc
    name: Trafność
    text: 'Ile zdjęć testowych model ocenił tak samo jak lekarz. Liczy się dopiero test na danych, których model wcześniej nie widział.'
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

- **Błędy na danych spoza próby treningowej:** jeśli algorytm trenowano wyłącznie na zdjęciach z jednego nowoczesnego aparatu albo z jednego kraju, w innym szpitalu jego skuteczność może gwałtownie spaść. Zdarzało się na przykład, że model AI zamiast szukać zmian w płucach, „nauczył się” rozpoznawać drobny znak wodny z przenośnego aparatu RTG używanego głównie na oddziałach intensywnej terapii!
- **Uprzedzenia (stronniczość) w danych treningowych:** sztuczna inteligencja jest tylko tak sprawiedliwa, jak dane, na których się uczyła. Jeśli program wykrywający raka skóry trenowano niemal wyłącznie na zdjęciach osób o jasnej karnacji, będzie częściej mylił się u pacjentów o ciemniejszej skórze. Jeśli w bazie brakowało danych dzieci lub osób starszych, diagnozy dla tych grup będą mniej pewne.
- **Ochrona prywatności wrażliwych danych pacjentów:** zdjęcia RTG, historia chorób i wyniki genetyczne to jedne z najbardziej poufnych danych człowieka. Uczenie modeli AI wymaga starannej **anonimizacji** (usunięcia danych pozwalających zidentyfikować osobę) oraz silnych zabezpieczeń przed cyberatakami i wyciekiem.
- **Problem „czarnej skrzynki” i odpowiedzialności za decyzję:** złożone sieci neuronowe nie zawsze potrafią jasno wyjaśnić, *dlaczego* postawiły daną podpowiedź. Co więcej, program komputerowy nie ponosi odpowiedzialności prawnej ani moralnej – za decyzję zawsze odpowiada człowiek (lekarz) oraz twórcy dopuszczonego narzędzia medycznego.
- **Brak empatii i szerszego spojrzenia na pacjenta:** lekarz nie leczy „samego zdjęcia”. Rozmawia z człowiekiem, słucha jego obaw, poznaje tryb życia, inne choroby i sytuację rodzinną. Tego żaden algorytm nie zastąpi.

| Korzyści z AI w biologii i medycynie | Zagrożenia i ograniczenia AI |
| --- | --- |
| Szybsza analiza tysięcy zdjęć RTG, TK, MRI i preparatów bez zmęczenia | Spadek trafności na danych z innych aparatów lub spoza zbioru treningowego |
| Błyskawiczne przewidywanie struktury 3D białek (AlphaFold) | Uprzedzenia w danych mogą pogarszać jakość diagnozy dla wybranych grup pacjentów |
| Przyspieszenie projektowania leków i nowych antybiotyków | Ryzyko naruszenia prywatności wrażliwych danych medycznych |
| Wsparcie wczesnej diagnostyki (np. czerniak, zmiany w siatkówce) | Trudność w sprawdzeniu „toku rozumowania” algorytmu („czarna skrzynka”) |
| Ustawianie najpilniejszych badań na początku kolejki do specjalisty | Brak ludzkiej empatii, rozmowy i odpowiedzialności – AI nie zastąpi lekarza |

```callout
kind: zapamietaj
title: Złota zasada AI w medycynie
text: 'Sztuczna inteligencja jest jak nowoczesny mikroskop lub stetoskop – **potężnym narzędziem wspierającym** lekarza i biologa. Pomaga widzieć więcej i działać szybciej, ale ostateczną ocenę, empatyczną opiekę nad pacjentem i odpowiedzialność za leczenie zawsze sprawuje człowiek.'
```

## Poćwicz i pomyśl

```match
title: Korzyść czy ograniczenie? Dopasuj opis do właściwego pojęcia
pairs:
  - { left: 'system AlphaFold określa kształt 3D nowego białka w kilka minut', right: 'przyspieszenie badań biologicznych' }
  - { left: 'program trenowany na zdjęciach jasnej skóry gorzej wykrywa zmiany u osób o ciemnej karnacji', right: 'uprzedzenie (stronniczość) w danych' }
  - { left: 'model AI uczy się rozpoznawać napis ze szpitala onkologicznego zamiast samego guza', right: 'błąd poza próbą treningową i „skróty” w danych' }
  - { left: 'usunięcie imienia, nazwiska i numeru PESEL ze zdjęć przed treningiem AI', right: 'ochrona prywatności pacjentów' }
  - { left: 'system wskazuje na zdjęciu dna oka wczesne zmiany cukrzycowe u pacjenta bez objawów', right: 'wsparcie wczesnej diagnostyki obrazowej' }
```

```reveal
title: Detektyw danych – zagadka „genialnego” licznika wilków
prompt: 'Przyrodnicy wytrenowali model AI, który na zdjęciach z fotopułapek ma rozpoznawać **wilki**. Do treningu użyli zdjęć z jednego parku narodowego, zrobionych głównie zimą – wilki przechodziły tam najczęściej po śniegu. Na testowych zdjęciach z tego samego parku model trafiał prawie zawsze. Latem okazało się jednak, że przeocza wilki na zielonej trawie, a zimą bierze za wilka każdego psa sfotografowanego na śniegu. Wyjaśnij, czego naprawdę nauczył się model, i zaproponuj dwa sposoby, żeby temu zapobiec.'
hint: 'Porównaj tę historię z literą P na zdjęciach RTG ze sceny. Co na zdjęciach treningowych prawie zawsze towarzyszyło wilkom, choć wcale nie jest częścią wilka?'
answer: 'Model wykorzystał „skrót” w danych: zamiast patrzeć na sylwetkę, uszy czy umaszczenie zwierzęcia, nauczył się kojarzyć z wilkiem **śnieg w tle**. To ta sama pułapka co z literą P na zdjęciach RTG – model wychwycił to, co się powtarzało, a nie to, co naprawdę ważne. Aby temu zapobiec, trzeba: 1) trenować model na **różnorodnych zdjęciach** – z różnych pór roku, miejsc i aparatów, także z psami i lisami na śniegu oraz z wilkami na trawie; 2) **testować go na zupełnie nowych danych** (np. z innego parku i z innej pory roku), zanim zacznie naprawdę liczyć wilki, i sprawdzać, na który fragment zdjęcia patrzy. Wątpliwe zdjęcia i tak powinien obejrzeć człowiek.'
```

```reveal
title: Aplikacja w telefonie a wizyta u dermatologa
prompt: 'Znajoma osoba pobiera darmową, niecertyfikowaną aplikację na telefon, robi zdjęcie niepokojącego, ciemnego znamienia na ręce, a aplikacja wyświetla: „92% szans, że to niegroźny pieprzyk”. Znajoma stwierdza: „Super, nie muszę iść do lekarza!”. Jakie dwa argumenty podasz, żeby przekonać ją do wizyty u dermatologa?'
hint: 'Pomyśl o ograniczeniach zdjęć ze smartfona, o tym, czym jest 8% niepewności, oraz o różnicy między aplikacją rozrywkową a certyfikowanym narzędziem medycznym.'
answer: '1. Niecertyfikowana aplikacja w telefonie nie przeszła rygorystycznych badań klinicznych, a zdjęcie zrobione w słabym świetle lub pod innym kątem może łatwo zmylić algorytm (błąd spoza próby treningowej). 2. Nawet gdyby szacunek był rzetelny, 8% ryzyka w przypadku groźnego nowotworu (czerniaka) to bardzo dużo – tylko dermatolog z dermatoskopem potrafi rzetelnie ocenić znamię i wziąć odpowiedzialność za diagnozę.'
```

## Sprawdź się

```quiz
title: Sprawdź, co wiesz o sztucznej inteligencji w biologii i medycynie
questions:
  - question: 'Jaką fundamentalną zagadkę biologii pomógł rozwiązać system sztucznej inteligencji AlphaFold?'
    options:
      - { text: 'Przewidywanie trójwymiarowego kształtu białek na podstawie ich sekwencji aminokwasów.', correct: true }
      - { text: 'Zastąpienie wszystkich chirurgów podczas przeszczepów serca.', feedback: 'AlphaFold nie operuje pacjentów – przewiduje trójwymiarową strukturę cząsteczek białek.' }
      - { text: 'Produkcję sztucznej krwi w laboratoriach.', feedback: 'AlphaFold jest programem analizującym budowę białek, a nie technologią wytwarzania krwi.' }
    explanation: 'Kształt 3D białka decyduje o jego funkcji w komórce. Szybkie przewidywanie tej struktury ogromnie przyspiesza badania chorób i projektowanie leków.'
  - question: 'W jaki sposób AI najczęściej pomaga dziś radiologom oceniającym zdjęcia RTG, TK lub MRI?'
    options:
      - { text: 'Wstępnie analizuje obrazy, zaznacza podejrzane obszary i pomaga ustawić najpilniejsze przypadki na początku kolejki do lekarza.', correct: true }
      - { text: 'Samodzielnie wypisuje recepty i rozmawia z pacjentem bez udziału lekarza.', feedback: 'Ostateczną diagnozę, plan leczenia i rozmowę z pacjentem prowadzi człowiek – lekarz.' }
      - { text: 'Zastępuje całkowicie konieczność wykonywania badań obrazowych.', feedback: 'AI potrzebuje obrazów z aparatów RTG, TK czy MRI, żeby je przeanalizować.' }
    explanation: 'AI działa jako „druga para oczu”, zmniejszając ryzyko przeoczenia drobnych zmian przy zmęczeniu i skracając czas oczekiwania na pilny opis.'
  - question: 'Na czym polega problem **uprzedzeń (stronniczości) w danych treningowych** w medycznych systemach AI?'
    options:
      - { text: 'Jeśli w danych treningowych brakuje przykładów jakiejś grupy ludzi (np. dzieci lub osób o ciemniejszej karnacji), program działa u nich znacznie gorzej.', correct: true }
      - { text: 'Program celowo nie lubi pacjentów, którzy spóźniają się na wizytę.', feedback: 'Model AI nie ma emocji ani sympatii – jego uprzedzenia wynikają wyłącznie z nierównego, niepełnego doboru danych treningowych.' }
      - { text: 'Komputer zużywa za dużo prądu podczas liczenia.', feedback: 'Zużycie energii to kwestia środowiskowa i techniczna, a nie uprzedzenie w danych.' }
    explanation: 'Jakość modelu AI zależy bezpośrednio od jakości i różnorodności danych, na których go uczono.'
  - question: 'Które z poniższych stwierdzeń trafnie opisują **ograniczenia lub zagrożenia** AI w medycynie? Zaznacz wszystkie poprawne odpowiedzi.'
    multiple: true
    options:
      - { text: 'Ryzyko wycieku wrażliwych danych pacjentów przy niewłaściwym zabezpieczeniu baz.', correct: true }
      - { text: 'Możliwość błędów, gdy nowe zdjęcia pochodzą z innego typu aparatu niż dane treningowe.', correct: true }
      - { text: 'Brak empatii i niezdolność do ponoszenia odpowiedzialności za decyzję medyczną.', correct: true }
      - { text: 'Całkowita nieprzydatność AI do analizy zdjęć i danych biologicznych.', feedback: 'AI jest bardzo przydatnym narzędziem wspierającym – problemem nie jest brak przydatności, lecz konieczność kontroli jej ograniczeń.' }
    explanation: 'Świadome korzystanie z AI oznacza wykorzystanie jej szybkości przy jednoczesnym pilnowaniu prywatności, jakości danych i nadzoru człowieka.'
  - question: 'Dlaczego w przypadku pomyłki systemu AI wspierającego diagnozę to człowiek – a nie algorytm – musi nadzorować decyzję o leczeniu?'
    options:
      - { text: 'Ponieważ AI nie rozumie pełnego kontekstu życiowego pacjenta, może popełniać nieoczekiwane błędy i nie ponosi odpowiedzialności prawnej ani etycznej.', correct: true }
      - { text: 'Ponieważ algorytmy AI nie potrafią odczytywać obrazów cyfrowych.', feedback: 'Obrazy cyfrowe to właśnie to, w czym sieci neuronowe radzą sobie bardzo dobrze.' }
      - { text: 'Ponieważ prawo zabrania lekarzom korzystania z komputerów w szpitalach.', feedback: 'Lekarze na co dzień korzystają z certyfikowanych systemów komputerowych i narzędzi AI pod własnym nadzorem.' }
    explanation: 'Medycyna to nie tylko statystyka – wymaga odpowiedzialności, krytycznego sprawdzenia podpowiedzi komputera i rozmowy z człowiekiem.'
```

## Podsumowanie

- **Sztuczna inteligencja (AI)** w biologii i medycynie uczy się wychwytywać wzorce z ogromnych zbiorów danych, wspierając naukowców i lekarzy.
- W **obrazowaniu medycznym** AI pomaga szybciej i dokładniej wykrywać zmiany na zdjęciach RTG, tomografii, rezonansie, skórze i dnie oka.
- Systemy takie jak **AlphaFold** zrewolucjonizowały biologię, przewidując trójwymiarowy kształt milionów białek i przyspieszając projektowanie nowych leków.
- Najważniejsze zagrożenia i ograniczenia AI to **błędy poza próbą treningową**, **uprzedzenia w danych**, ochrona **prywatności pacjentów**, problem „czarnej skrzynki” oraz brak empatii.
- **AI wspiera lekarza i biologa, ale go nie zastępuje** – ostateczną decyzję i odpowiedzialność za zdrowie człowieka zawsze ponosi specjalista.
