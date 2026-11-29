---
title: "Jak zaplanować, opisać i udokumentować doświadczenie"
requirements: ["2.3", "2.4", "p1.1"]
minutes: 45
status: szkic
goals:
  - 'wyróżnisz wszystkie obowiązkowe elementy opisu doświadczenia oraz eksperymentu (pytanie badawcze, hipotezę, zmienną niezależną i zależną),'
  - 'przeanalizujesz gotową instrukcję laboratoryjną i napiszesz własną czytelną instrukcję z doborem sprzętu,'
  - 'założysz i poprowadzisz własny dziennik laboratoryjny do dokumentowania doświadczeń.'
keywords: [opis doświadczenia, eksperyment, pytanie badawcze, hipoteza, zmienna niezależna, zmienna zależna, instrukcja laboratoryjna, dziennik laboratoryjny]
---

## Przepis, z którego nic nie wychodzi

Wyobraź sobie, że ktoś przysyła Ci przepis na ciasto: *„Wsyp trochę mąki, dodaj mleko i coś słodkiego, piecz aż będzie dobre”*. Czy z takiego opisu da się upiec identyczne ciasto? Oczywiście, że nie!

W chemii obowiązuje dokładnie ta sama zasada. Wynik doświadczenia jest wartościowy dopiero wtedy, gdy **inna osoba w innym laboratorium może go powtórzyć** i otrzymać taki sam rezultat. Dlatego chemicy na całym świecie opisują swoje badania według przejrzystego, uporządkowanego schematu.

## Anatomia opisu doświadczenia

Każde szkolne doświadczenie – nawet bardzo proste, takie jak badanie rozpuszczalności cukru w wodzie – opisujemy, wyodrębniając **pięć podstawowych elementów**.

| Element opisu | Co dokładnie zawiera? | Przykład: badanie rozpuszczalności kredy i soli w wodzie |
| --- | --- | --- |
| **1. Tytuł** | Zwięzła nazwa mówiąca, co jest przedmiotem doświadczenia. | *Badanie rozpuszczalności soli kuchennej i sproszkowanej kredy w wodzie.* |
| **2. Sprzęt i odczynniki** | Dokładna lista naczyń, przyrządów oraz substancji (najlepiej z ilościami). | *Sprzęt:* 2 probówki, statyw na probówki, szpatułka, cylinder miarowy, korek. *Odczynniki:* woda ($20\ \text{cm}^3$), sól kuchenna, sproszkowana kreda. |
| **3. Opis słowny lub schemat** | Jasna instrukcja „krok po kroku” albo prosty rysunek z podpisanym sprzętem i substancjami. | *Do dwóch probówek wlano po $10\ \text{cm}^3$ wody. Do pierwszej wsypano szpatułkę soli, do drugiej szpatułkę kredy. Obie probówki zatkano korkiem i wytrząsano przez 30 sekund.* |
| **4. Obserwacje lub pomiary** | **Wyłącznie** to, co widać, słychać, czuć albo pokazuje przyrząd – bez zgadywania przyczyn! | *W pierwszej probówce kryształki zniknęły, a ciecz pozostała klarowna i bezbarwna. W drugiej probówce ciecz zmętniała, a po chwili biały proszek opadł na dno.* |
| **5. Wnioski (z równaniami reakcji) i uogólnienia** | Wyjaśnienie obserwacji, odpowiedź na cel badania (w razie reakcji chemicznej także jej równanie) oraz szersza reguła. | *Sól kuchenna rozpuszcza się w wodzie, a kreda praktycznie nie. Uogólnienie: różne substancje stałe wykazują różną rozpuszczalność w tym samym rozpuszczalniku.* |

```scene
model: chemia/plan-doswiadczenia
title: Obserwacja czy wniosek?
caption: 'Zdania z doświadczenia z solą i kredą. Stuknij rubrykę, do której pasuje zdanie – przy pomyłce scena powie dlaczego.'
height: 460
params: { widok: sortuj, zestaw: sol-kreda }
controls:
  - { id: podpowiedz, label: Pytania-podpowiedzi, type: toggle, value: true }
steps:
  - title: Dwie osobne rubryki
    text: 'W opisie doświadczenia obserwacje i wnioski stoją w **osobnych rubrykach**. **Obserwacja** to tylko to, co widać, słychać, czuć albo pokazuje przyrząd.'
    state: { podpowiedz: true }
  - title: Wniosek wyjaśnia
    text: '**Wniosek** mówi, co z obserwacji wynika – np. czy substancja rozpuszcza się w wodzie. Tego nie widać wprost: to wyjaśnienie.'
    state: { podpowiedz: true }
  - title: Twoja kolej
    text: 'Przełóż wszystkie sześć zdań. Spróbuj bez podpowiedzi – w razie kłopotu włącz je przełącznikiem pod sceną.'
    state: { podpowiedz: false }
parts:
  - id: zdanie
    name: Zdanie do zapisania
    text: 'Przeczytaj zdanie i zadaj sobie pytanie: czy to **widać** (albo zmierzono), czy to **wyjaśnienie**?'
  - id: obserwacje
    name: Obserwacje
    text: 'Tylko to, co widać, słychać, czuć albo pokazuje przyrząd – bez zgadywania przyczyn.'
  - id: wnioski
    name: Wnioski
    text: 'Wyjaśnienie obserwacji i odpowiedź na cel badania; tu też trafia ogólna reguła (uogólnienie).'
```

```callout
kind: uwaga
title: Najczęstszy błąd – mylenie obserwacji z wnioskiem!
text: 'Zdanie **„W probówce pojawiły się pęcherzyki bezbarwnego gazu, a dno stało się ciepłe”** to wzorowa **obserwacja** – to naprawdę widać i czuć. Zdanie **„Zaszła reakcja chemiczna i wydzielił się dwutlenek węgla”** to już **wniosek**, bo samego wzoru gazu nie widać gołym okiem!'
```

## Doświadczenie a eksperyment – hipoteza i zmienne

Kiedy po prostu sprawdzasz, *co się stanie*, gdy wrzucisz kredę do wody, wykonujesz **doświadczenie**. Kiedy jednak zadajesz konkretne pytanie „co od czego zależy?”, stawiasz przewidywanie i świadomie zmieniasz **jeden wybrany czynnik**, prowadzisz **eksperyment naukowy**.

```scene
model: chemia/plan-doswiadczenia
title: Plan eksperymentu krok po kroku
caption: 'Trzy zlewki z solą i stopery. Stukaj numery etapów karty, a przyciskiem Start uruchom pomiar (czas przyspieszony 50 razy). Liczby z lekcji laboratoryjnej.'
height: 460
params: { widok: plan }
controls:
  - id: porownaj
    label: Porównuję
    type: choice
    options: [{ value: '1-2', label: próby 1 i 2 }, { value: '1-3', label: próby 1 i 3 }]
    value: '1-2'
steps:
  - title: Problem
    text: 'Eksperyment zaczyna się od **pytania badawczego** – takiego, na które odpowie pomiar. Tu: jak rozdrobnienie soli i mieszanie wpływają na czas jej rozpuszczania?'
    state: { etap: 1, porownaj: '1-2', wyniki: false }
  - title: Hipoteza
    text: '**Hipoteza** to przemyślane przypuszczenie – proponowana odpowiedź na pytanie. Eksperyment ją potwierdzi albo obali.'
    state: { etap: 2, porownaj: '1-2', wyniki: false }
  - title: Próba kontrolna i badawcza
    text: 'Porównujemy dwie zlewki. **Próba kontrolna** to punkt odniesienia. **Próba badawcza** różni się od niej **tylko jedną rzeczą** – tu rozdrobnieniem soli. To **zmienna niezależna**.'
    state: { etap: 3, porownaj: '1-2', wyniki: false }
  - title: Co zostaje bez zmian?
    text: 'Masa soli, objętość wody i jej temperatura są w obu próbach takie same – to **zmienne kontrolowane**.'
    focus: stale
    state: { etap: 3, porownaj: '1-2', wyniki: false }
  - title: Pomiar
    text: 'Naciśnij **Start**. Stoper mierzy czas rozpuszczania – to **zmienna zależna**, czyli skutek. Zapisujesz tylko to, co widać i co pokazuje stoper.'
    state: { etap: 4, porownaj: '1-2', wyniki: false }
  - title: Wniosek
    text: 'Drobna sól rozpuściła się szybciej: po 135 s zamiast po 240 s. Wniosek odpowiada na pytanie badawcze i mówi, czy hipoteza się potwierdziła.'
    state: { etap: 5, porownaj: '1-2', wyniki: true }
  - title: Dwie zmiany naraz
    text: 'A gdyby porównać próbę 1 z próbą 3? Zmieniło się rozdrobnienie **i** mieszanie. Czas jest krótszy, ale nie wiadomo, co pomogło – takie porównanie nic nie rozstrzyga.'
    state: { etap: 5, porownaj: '1-3', wyniki: true }
parts:
  - id: proba-1
    name: Próba 1
    text: 'Grube kryształy soli, bez mieszania. W parze z próbą 2 jest **próbą kontrolną**.'
  - id: proba-2
    name: Próba 2
    text: 'Drobna sól (utarta w moździerzu), bez mieszania. Od próby 1 różni się tylko rozdrobnieniem.'
  - id: proba-3
    name: Próba 3
    text: 'Drobna sól mieszana bagietką. Od próby 1 różni się aż dwiema rzeczami.'
  - id: stoper
    name: Stopery
    text: 'Mierzą czas całkowitego rozpuszczenia soli w sekundach – to **zmienna zależna** (skutek).'
  - id: stale
    name: Warunki stałe
    text: '5 g soli, 50 cm³ wody, 20 °C i takie same zlewki we wszystkich próbach – to **zmienne kontrolowane**.'
  - id: karta
    name: Karta eksperymentu
    text: 'Etapy w kolejności: problem → hipoteza → próby → obserwacje i pomiary → wniosek. Stuknij numer etapu, żeby go przeczytać.'
```

W eksperymencie dochodzą cztery kluczowe pojęcia, które musisz świetnie rozumieć:

```callout
kind: definicja
title: Pytanie badawcze, hipoteza i zmienne w eksperymencie
text: |
  - **Pytanie badawcze** – precyzyjne pytanie o zależność między czynnikami, na które można odpowiedzieć pomiarem (np. „Jak temperatura wody wpływa na czas rozpuszczania tabletki musującej?”).
  - **Hipoteza** – przemyślane przypuszczenie (proponowana odpowiedź), które sprawdzasz w eksperymencie (np. „Im wyższa temperatura wody, tym szybciej rozpuszcza się tabletka musująca”).
  - **Zmienna niezależna (przyczyna)** – czynnik, który badacz **świadomie zmienia** w kolejnych próbach.
  - **Zmienna zależna (skutek)** – wielkość, którą **mierzysz lub obserwujesz** jako wynik tej zmiany.
```

Jest jeszcze jeden sekret uczciwego eksperymentu: **zmienne kontrolowane (stałe)**. Jeśli sprawdzasz wpływ temperatury wody na czas rozpuszczania tabletki, to w zimnej wodzie i w ciepłej wodzie musisz użyć **dokładnie takiej samej objętości wody** (np. $100\ \text{cm}^3$), **identycznych tabletek** i **takiego samego sposobu mieszania** (albo w obu próbach nie mieszać wcale). Gdyby jednocześnie do ciepłej wody wrzucić pokruszoną tabletkę, a do zimnej całą, nie byłoby wiadomo, co przyspieszyło rozpuszczanie – temperatura czy rozdrobnienie!

Spójrz na trzy gotowe przykłady:

| Pytanie badawcze | Zmienna niezależna (przyczyna – zmieniasz) | Zmienna zależna (skutek – mierzysz) | Zmienne kontrolowane (zostają bez zmian) |
| --- | --- | --- | --- |
| Czy temperatura wody wpływa na czas rozpuszczania tabletki musującej? | Temperatura wody ($15^\circ\text{C}$, $35^\circ\text{C}$, $60^\circ\text{C}$) | Czas całkowitego rozpuszczenia tabletki (w sekundach) | Objętość wody, rodzaj i masa tabletki, rozmiar zlewki, brak mieszania |
| Czy rozdrobnienie cukru przyspiesza jego rozpuszczanie w wodzie? | Stopień rozdrobnienia cukru (kostka vs cukier kryształ vs cukier puder) | Czas do całkowitego zniknięcia cukru | Masa cukru ($5\ \text{g}$), objętość i temperatura wody, identyczne tempo mieszania |
| Czy rodzaj naczynia wpływa na szybkość odparowania wody? | Pole powierzchni naczynia (wąska probówka vs szeroki krystalizator) | Masa (lub objętość) wody, która wyparowała po 24 godzinach | Początkowa objętość wody, temperatura w pokoju, brak przeciągów |

```callout
kind: ciekawostka
title: Obalona hipoteza to NIE jest błąd!
text: 'Wielu początkujących badaczy boi się sytuacji, gdy wynik eksperymentu nie potwierdza hipotezy. Niesłusznie! Jeśli po starannym eksperymencie odrzucasz własną hipotezę, to właśnie dowiadujesz się czegoś prawdziwego o świecie. W nauce mówi się wtedy: **wyniki nie potwierdziły hipotezy (hipoteza została odrzucona)** – nigdy nie przerabia się wyników pod założoną wcześniej tezę!'
```

## Jak czytać i pisać dobrą instrukcję laboratoryjną?

Zanim w pracowni sięgniesz po probówki, zawsze najpierw **analizujesz instrukcję**. Z czasem zaczniesz też tworzyć własne instrukcje dla młodszych uczniów albo do zadań projektowych.

```steps
title: Jak napisać wzorową instrukcję laboratoryjną?
steps:
  - icon: 🎯
    title: '1. Jasny cel (i pytanie badawcze)'
    text: 'Napisz w jednym zdaniu, po co wykonujesz doświadczenie – na przykład: „Zbadanie wpływu mieszania na szybkość rozpuszczania soli kuchennej w wodzie”.'
  - icon: 🧪
    title: '2. Kompletna lista sprzętu, szkła i odczynników'
    text: 'Wypisz wszystkie potrzebne naczynia i substancje wraz z dokładnymi ilościami (np. 2 zlewki o pojemności $150\ \text{cm}^3$, cylinder miarowy, 2 bagietki, waga, stoper, $10\ \text{g}$ soli, $200\ \text{cm}^3$ wody).'
  - icon: ⚠️
    title: '3. Ostrzeżenia BHP'
    text: 'Wskaż niezbędne środki ochrony (np. okulary ochronne, ostrożność przy gorącym naczyniu) zanim opiszesz pierwszy krok.'
  - icon: 📝
    title: '4. Ponumerowana procedura krok po kroku'
    text: 'Każdy krok zapisz krótko w trybie rozkazującym („Odmierz…”, „Wsyp…”, „Zmierz czas…”). Jedno zdanie – jedna wyraźna czynność.'
  - icon: 📊
    title: '5. Wskazówka, co zaobserwować lub zmierzyć'
    text: 'Podpowiedz wykonawcy, jakie dane wpisać do tabeli (np. temperaturę początkową i czas rozpuszczania w sekundach dla każdej próby).'
done: Umiem napisać dobrą instrukcję
```

## Twój własny dziennik laboratoryjny

Prawdziwi chemicy nie zapisują wyników na luźnych karteczkach, które giną w plecaku. Prowadzą **dziennik laboratoryjny** – osobny zeszyt w kratkę (lub uporządkowany dokument cyfrowy), w którym na bieżąco dokumentują każde doświadczenie wykonane w roku szkolnym.

**Stały układ wpisu w dzienniku laboratoryjnym:**
1. **Numer doświadczenia i data** (np. *Doświadczenie nr 1 – 15.10.2026*).
2. **Tytuł oraz cel** (a w eksperymencie: pytanie badawcze, hipoteza, zmienna niezależna, zmienna zależna i kontrolowane).
3. **Sprzęt, szkło i odczynniki** + krótkie uwagi BHP.
4. **Schemat rysunkowy lub krótka procedura** (prosty, staranny szkic z podpisami mówi często więcej niż pół strony tekstu!).
5. **Obserwacje i tabela pomiarów** – wpisywane **od razu w trakcie lekcji**, nigdy po tygodniu z pamięci!
6. **Wnioski, uogólnienia i refleksja** – krótka odpowiedź na pytanie badawcze oraz uwaga, co mogło wpłynąć na dokładność pomiaru.

```callout
kind: wskazowka
title: Jak poprawiać pomyłkę w dzienniku laboratoryjnego badacza?
text: 'W prawdziwych laboratoriach nie wyrywa się kartek i nie zamazuje liczb korektorem. Jeśli zdarzy się pomyłka w zapisie, po prostu przekreśl błędną liczbę jedną poziomą linią (tak, by nadal była czytelna) i zapisz poprawną obok. Dzięki temu dziennik jest wiarygodnym dokumentem naukowym!'
```

## Ćwiczenia praktyczne

Ułóż elementy opisu eksperymentu w logicznej kolejności – od zaplanowania aż po podsumowanie.

```order
task: Ułóż kroki dokumentowania eksperymentu od początku do końca.
items:
  - 'Tytuł, pytanie badawcze i hipoteza'
  - 'Określenie zmiennej niezależnej, zależnej i kontrolowanych'
  - 'Lista sprzętu, odczynników i instrukcja (lub schemat)'
  - 'Zapisanie dokładnych obserwacji i wyników pomiarów w tabeli'
  - 'Sformułowanie wniosków (weryfikacja hipotezy) i uogólnień'
```

Dopasuj pojęcia z opisu eksperymentu do konkretnych fragmentów notatki z badania rozpuszczania cukru.

```match
title: Rozpoznaj elementy opisu eksperymentu
pairs:
  - { left: '„Czy temperatura wody wpływa na ilość cukru, którą da się w niej rozpuścić?”', right: 'Pytanie badawcze' }
  - { left: '„W gorącej wodzie rozpuści się więcej gramów cukru niż w zimnej.”', right: 'Hipoteza' }
  - { left: 'Temperatura wody ($20^\circ\text{C}$ oraz $60^\circ\text{C}$)', right: 'Zmienna niezależna (przyczyna)' }
  - { left: 'Masa cukru rozpuszczona w $50\ \text{cm}^3$ wody (w gramach)', right: 'Zmienna zależna (skutek)' }
  - { left: '„W temperaturze $20^\circ\text{C}$ po dodaniu 105 g cukru na dnie zostały nierozpuszczone kryształy.”', right: 'Obserwacja / pomiar' }
```

```reveal
title: Napisz własną instrukcję laboratoryjną
prompt: 'Zaplanuj krótki eksperyment odpowiadający na pytanie: **„Czy mieszanie bagietką przyspiesza rozpuszczanie soli kuchennej w wodzie?”**. Zapisz w zeszycie: (1) hipotezę, (2) zmienną niezależną, zmienną zależną i dwie zmienne kontrolowane, (3) listę sprzętu i odczynników, (4) 4-punktową instrukcję postępowania. Potem porównaj swoją propozycję ze wzorem.'
hint: 'Pamiętaj o przygotowaniu dwóch jednakowych porcji wody i dwóch identycznych porcji soli!'
answer: |
  **Hipoteza:** Mieszanie bagietką skraca czas rozpuszczania soli kuchennej w wodzie.

  **Zmienne:**
  - niezależna: mieszanie (zlewka A – mieszana bagietką, zlewka B – bez mieszania),
  - zależna: czas całkowitego rozpuszczenia soli (w sekundach),
  - kontrolowane: objętość wody ($100\ \text{cm}^3$), temperatura wody ($20^\circ\text{C}$), masa i rodzaj soli (po $5\ \text{g}$ drobnej soli).

  **Sprzęt i odczynniki:** 2 jednakowe zlewki ($150\ \text{cm}^3$), cylinder miarowy, waga laboratoryjna, 2 szkiełka zegarkowe, szpatułka, bagietka, termometr, stoper; woda ($200\ \text{cm}^3$), sól kuchenna ($10\ \text{g}$).

  **Instrukcja:**
  1. Odmierz cylindrem miarowym po $100\ \text{cm}^3$ wody o temperaturze $20^\circ\text{C}$ do zlewek A i B.
  2. Odważ na dwóch szkiełkach zegarkowych po $5\ \text{g}$ drobnej soli kuchennej.
  3. Jednocześnie wsyp sól do obu zlewek i włącz stoper. Zawartość zlewki A mieszaj spokojnie bagietką, a zlewki B nie mieszaj.
  4. Zapisz w tabeli czas całkowitego zniknięcia kryształów soli w obu zlewkach.
```

## Sprawdź się

```quiz
title: Planowanie i opisywanie doświadczeń
questions:
  - question: 'Które z poniższych zdań jest poprawnie zapisaną obserwacją, a NIE wnioskiem?'
    options:
      - text: 'Po dolaniu octu do sody oczyszczonej ciecz silnie się spieniła i było słychać syczenie.'
        correct: true
      - text: 'Zaszła reakcja chemiczna, w której powstał dwutlenek węgla i woda.'
        feedback: 'To jest już wniosek – gołym okiem widzimy pienienie się cieczy, a nie wzory powstających substancji.'
      - text: 'Soda oczyszczona zawsze reaguje z kwasami.'
        feedback: 'To uogólnienie (wniosek ogólny), nie zapis tego, co konkretnie widać w probówce.'
      - text: 'Ocet okazał się substancją kwasową.'
        feedback: 'Określenie charakteru chemicznego na podstawie reakcji to wniosek.'
    explanation: 'Obserwacja opisuje wyłącznie bezpośrednie wrażenia zmysłowe i odczyty z przyrządów pomiarowych.'
  - question: 'Uczniowie badają, czy rodzaj rozpuszczalnika (woda lub olej) wpływa na rozpuszczanie barwnika spożywczego. Co jest zmienną niezależną w tym eksperymencie?'
    options:
      - text: 'Rodzaj rozpuszczalnika (woda albo olej).'
        correct: true
      - text: 'Zabarwienie roztworu lub jego brak.'
        feedback: 'To skutek, który obserwujemy – czyli zmienna zależna.'
      - text: 'Objętość cieczy wlana do obu probówek.'
        feedback: 'Objętość musi być taka sama w obu probówkach, więc to zmienna kontrolowana.'
      - text: 'Rozmiar probówek w statywie.'
        feedback: 'Rozmiar naczyń jest stały – to zmienna kontrolowana.'
    explanation: 'Zmienna niezależna to przyczyna, którą badacz sam celowo zmienia pomiędzy próbami.'
  - question: 'Dlaczego w eksperymencie badającym wpływ temperatury wody na czas rozpuszczania cukru trzeba wlać do obu zlewek tyle samo wody i wsypać tyle samo cukru?'
    options:
      - text: 'Aby mieć pewność, że różnica czasu rozpuszczania wynika wyłącznie z temperatury, a nie z innych czynników.'
        correct: true
      - text: 'Ponieważ w laboratorium wolno używać wyłącznie równych liczb.'
        feedback: 'Nie chodzi o „ładne liczby”, lecz o uczciwe porównanie tylko jednego badanego czynnika.'
      - text: 'Ponieważ inaczej woda nie ogrzeje się nad palnikiem.'
        feedback: 'Woda ogrzeje się w każdej ilości, ale porównanie różnej masy cukru w różnej ilości wody byłoby nieuczciwe.'
      - text: 'Żeby nie trzeba było używać stopera.'
        feedback: 'Stoper nadal jest potrzebny do pomiaru zmiennej zależnej (czasu).'
    explanation: 'Utrzymywanie stałych zmiennych kontrolowanych to warunek każdego poprawnego eksperymentu naukowego.'
  - question: 'Co powinien zrobić badacz, jeśli dokładnie przeprowadzony eksperyment zaprzecza postawionej wcześniej hipotezie?'
    options:
      - text: 'Rzetelnie zapisać wyniki w dzienniku i sformułować wniosek, że hipoteza nie została potwierdzona.'
        correct: true
      - text: 'Poprawić liczby w tabeli tak, aby zgadzały się z hipotezą.'
        feedback: 'Fałszowanie danych to najcięższy grzech przeciwko rzetelności naukowej!'
      - text: 'Wyrwać stronę z dziennika laboratoryjnego i udać, że badania nie było.'
        feedback: 'Nawet wynik obalający hipotezę jest cenną wiedzą i zostaje w dzienniku.'
      - text: 'Pominąć sekcję wniosków w raporcie.'
        feedback: 'Wnioski są najważniejszym podsumowaniem doświadczenia – po prostu wskazują na odrzucenie hipotezy.'
    explanation: 'W nauce sprawdzamy, jak naprawdę działa przyroda, a nie udowadniamy swoją rację za wszelką cenę.'
  - question: 'Który zestaw najlepiej opisuje dobrze przygotowany wpis w dzienniku laboratoryjnym?'
    options:
      - text: 'Data, tytuł, cel/hipoteza, lista sprzętu i odczynników, schemat lub opis przebiegu, obserwacje/pomiary wpisane na bieżąco oraz wnioski.'
        correct: true
      - text: 'Sam tytuł doświadczenia i jedno zdanie „Wszystko się udało”.'
        feedback: 'Taka notatka nie pozwala nikomu powtórzyć badania ani sprawdzić, skąd wziął się wniosek.'
      - text: 'Wyłącznie zdjęcie z telefonu bez żadnych opisów i jednostek.'
        feedback: 'Zdjęcie może być miłym dodatkiem, ale nie zastąpi spisu sprzętu, pomiarów z jednostkami ani wniosków.'
      - text: 'Notatka odtworzona z pamięci dwa tygodnie po lekcji bez tabeli pomiarów.'
        feedback: 'Zapisy w dzienniku prowadzi się na bieżąco, żeby nie gubić dokładnych danych.'
    explanation: 'Rzetelny dziennik laboratoryjny pozwala odtworzyć badanie krok po kroku i bezpiecznie wyciągnąć wnioski.'
```

## Podsumowanie

- Pełny opis **doświadczenia** obejmuje: **tytuł**, **sprzęt i odczynniki**, **opis słowny lub schemat**, **obserwacje lub pomiary** oraz **wnioski (z równaniami reakcji) i uogólnienia**.
- W **eksperymencie** dodatkowo wyznaczamy **pytanie badawcze**, **hipotezę**, **zmienną niezależną** (przyczynę, którą zmieniamy), **zmienną zależną** (skutek, który mierzymy) oraz **zmienne kontrolowane** (utrzymywane bez zmian).
- **Obserwacja** mówi wyłącznie to, co widać, słychać, czuć lub wskazuje przyrząd; **wniosek** wyjaśnia znaczenie obserwacji i odpowiada na pytanie badawcze.
- Dobra **instrukcja laboratoryjna** podaje cel, dokładny zestaw sprzętu i odczynników, zasady BHP oraz krótkie ponumerowane kroki.
- **Dziennik laboratoryjny** prowadzimy systematycznie i na bieżąco – to osobista księga odkryć młodego chemika!
