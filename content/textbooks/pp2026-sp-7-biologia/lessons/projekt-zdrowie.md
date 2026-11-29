---
title: "Projekt: zdrowie moje i innych"
requirements: ["p1.1", "p1.1.b"]
minutes: 45
status: szkic
goals:
  - 'wybierzesz i precyzyjnie sformułujesz cel indywidualnego lub zespołowego projektu prozdrowotnego dla klasy, szkoły albo rodziny,'
  - 'zbierzesz i zweryfikujesz rzetelne dane z wiarygodnych źródeł naukowych oraz przeprowadzisz zaplanowane działanie w praktyce,'
  - 'zaprezentujesz rezultaty projektu w czytelnej, angażującej formie opartej na faktach i własnych obserwacjach,'
  - 'przeprowadzisz uczciwą autorefleksję i ocenisz realizację projektu na podstawie jasnych kryteriów jakości.'
keywords: [projekt edukacyjny, zdrowie, profilaktyka, wiarygodne źródła, etykieta żywieniowa, higiena snu, aktywne przerwy, prezentacja wyników, autorefleksja]
---

## Wiedza, która naprawdę coś zmienia

W całym rozdziale poznajesz fascynujące fakty o działaniu ludzkiego organizmu, chorobach zakaźnych, profilaktyce, stresie, śnie i dobrych nawykach. Ale wiedza biologiczna ma największą moc wtedy, gdy wychodzi z zeszytu i **realnie poprawia codzienność** – Twoją, Twojej klasy albo Twojej rodziny.

W tym projekcie (realizowanym **indywidualnie** lub w **zespole 2–4 osób**) wcielasz się w rolę organizatora i badacza inicjatywy prozdrowotnej. Wybierasz konkretny problem, opierasz się na twardych faktach naukowych, przeprowadzasz działanie i pokazujesz jego efekty innym!

Zanim wybierzesz temat, przypomnij sobie, z jakich wymiarów składa się zdrowie – Twoje i innych.

```scene
model: biologia/wymiary-zdrowia
title: Na które wymiary zdrowia wpłynie Twój projekt?
caption: 'To obraz, nie pomiar: poziom w naczyniu pokazuje tylko, czy dobrostan jest wyższy, czy niższy niż zwykle (przerywana kreska). Efekt prawdziwego projektu sprawdzasz własnymi danymi – dzienniczkiem, anonimową ankietą albo pomiarem.'
height: 460
start: steps
params: { nawyk: brak }
controls:
  - id: nawyk
    label: Co się dzieje?
    type: choice
    value: brak
    options:
      - { value: brak, label: trzy wymiary }
      - { value: ruch, label: ruch na świeżym powietrzu }
      - { value: stres, label: przewlekły stres }
steps:
  - title: Trzy połączone naczynia
    text: 'Zdrowie ma trzy wymiary: **fizyczny**, **psychiczny** i **społeczny**, połączone jak naczynia rurką. **Przypomnij:** jeśli działanie poprawi tylko jeden wymiar, czy dwa pozostałe zostaną bez zmian?'
    state: { nawyk: brak }
  - title: Zmiana przepływa dalej
    text: '**Sprawdź:** nie. Ruch najpierw poprawia kondycję, potem nastrój, a wspólna aktywność ułatwia nawiązywanie znajomości. Na podobnym pomyśle opiera się ścieżka 3 – wspólne aktywne przerwy w klasie. **Przypomnij:** w którym naczyniu zaczyna się przewlekły stres i dokąd potem płynie?'
    state: { nawyk: ruch }
  - title: Stres dotyka trzech wymiarów
    text: '**Sprawdź:** zaczyna się w wymiarze psychicznym, a potem odbija się na ciele (bóle brzucha, bezsenność, słabsza odporność) i na relacjach. Projekt o stresie – np. gazetka albo podcast ze sprawdzonymi źródłami (ścieżka 4) – dotyczy więc wszystkich trzech wymiarów.'
    state: { nawyk: stres }
  - title: Zdrowie moje i innych
    text: 'Projekt robisz dla klasy, szkoły albo rodziny – działasz więc także w wymiarze **społecznym**. Dobry projekt wspiera i edukuje, nikogo nie zawstydza i nie ocenia.'
    focus: spoleczny
    state: { nawyk: brak }
  - title: Twoja kolej
    text: 'Pomyśl o swoim temacie: w którym naczyniu zacznie się zmiana i do których może przepłynąć? Zapisz to w karcie planowania (niżej w lekcji) i zastanów się, jak sprawdzisz efekt własnymi danymi – poziom w naczyniu to nie pomiar.'
    state: { nawyk: brak }
parts:
  - id: fizyczny
    name: Dobrostan fizyczny
    text: 'Prawidłowa praca narządów, dobra kondycja, energia do codziennych zajęć i regenerujący sen.'
  - id: psychiczny
    name: Dobrostan psychiczny
    text: 'Rozpoznawanie i wyrażanie emocji, radzenie sobie ze stresem, radość z nauki i odpoczynku.'
  - id: spoleczny
    name: Dobrostan społeczny
    text: 'Bezpieczne, życzliwe relacje z rodziną, przyjaciółmi i otoczeniem, współpraca i poczucie przynależności. Projekt dla klasy, szkoły albo rodziny to działanie właśnie w tym wymiarze.'
  - id: polaczenie
    name: Połączenie naczyń
    text: 'Wymiary nie są od siebie oddzielone: zmiana w jednym z czasem udziela się pozostałym – na gorsze albo na lepsze.'
  - id: nawyk
    name: Nawyk albo sytuacja
    text: 'Codzienne wybory – ruch, sen, sposób radzenia sobie ze stresem, relacje – to styl życia. Na nim opiera się każda z czterech ścieżek projektu.'
```

## Wybierz swój temat – cztery gotowe ścieżki

Możesz skorzystać z jednej z czterech sprawdzonych propozycji albo wymyślić **własny temat** z zakresu ochrony zdrowia (np. akcję ochrony przed promieniowaniem UV przed wakacjami lub mapę najbliższych „zielonych miejsc” na antystresowe spacery) po krótkim uzgodnieniu z nauczycielem.

| temat projektu | na czym polega działanie? | jakie dane zbierzesz? | forma prezentacji rezultatów |
|---|---|---|---|
| **1. „Mniej cukru w napojach – sprawdź etykietę”** | Analiza składu popularnych napojów (wody smakowe, napoje gazowane, izotoniki, soki, herbaty mrożone) i szkolna kampania wizualna pokazująca prawdziwą ilość cukru. | Tabele wartości odżywczych z 6–10 etykiet (przeliczenie gramów cukru na łyżeczki: 1 łyżeczka ≈ 5 g) + krótka anonimowa ankieta w klasie przed i po akcji. | Plakat lub wystawa z pustymi butelkami i podpisanymi woreczkami z odmierzoną ilością cukru + 5-minutowe omówienie. |
| **2. „Tydzień zdrowego snu bez wieczornego ekranu”** | 7-dniowe wyzwanie dla siebie, grupy znajomych lub rodziny: odkładanie telefonu 45–60 min przed snem i rezygnacja z napojów z kofeiną po południu. | Prosty dzienniczek snu przez 7 dni (godzina odłożenia ekranu, czas zasypiania, poranna energia w skali 1–5) porównany z typowym tygodniem wcześniej. | Wykres zmian samopoczucia na przestrzeni 7 dni + „Kodeks dobrego snu nastolatka” w formie ulotki lub slajdów. |
| **3. „Ruch dla kręgosłupa i serca – aktywne przerwy”** | Zaprojektowanie bezpiecznego, 3-minutowego zestawu prostych ćwiczeń rozciągających i oddechowych (uzgodnionego z nauczycielem WF) oraz poprowadzenie go w klasie przez 5 dni. | Anonimowe karty oceny klasy (poziom zmęczenia i skupienia na kolejnej lekcji przed cyklem przerw i po tygodniu) + pomiar tętna przed i po krótkim ruchu. | Pokaz 2 najchętniej wybieranych ćwiczeń na żywo, krótkie podsumowanie wyników ankiet i plakat z instrukcją do sali. |
| **4. „Fakty kontra mity” – gazetka lub krótki podcast** | Zebranie popularnych pytań i mitów z otoczenia na temat **stresu, alergii albo szczepień**, zweryfikowanie ich w rzetelnych źródłach medycznych i stworzenie przystępnego przewodnika. | Lista 6–8 zasłyszanych mitów (np. z anonimowej skrzynki pytań w klasie) zestawiona z potwierdzonymi faktami ze źródeł takich jak WHO, NIZP PZH, NFZ czy podręcznik. | Gazetka ścienna, estetyczna infografika albo 4-minutowy odcinek podcastu/nagrania audio ze sprawdzonymi źródłami. |

```callout
kind: uwaga
title: Etyka i bezpieczeństwo projektu zdrowotnego
text: 'Dobry projekt wspiera i edukuje, nigdy nie zawstydza! Pamiętaj o czterech zasadach: 1) **Nie komentuj niczyjej wagi, sylwetki ani zawartości śniadaniówki**; 2) **Nie stawiaj nikomu diagnoz medycznych** – od tego jest lekarz; 3) Ankiety w klasie zawsze są **dobrowolne i anonimowe**; 4) Ćwiczenia ruchowe konsultuj wcześniej z nauczycielem, żeby były bezpieczne dla każdego.'
```

## Schemat realizacji projektu w pięciu krokach

Niezależnie od wybranego tematu, każdy rzetelny projekt prozdrowotny przechodzi przez pięć uporządkowanych etapów.

```steps
title: Pięć kroków udanego projektu prozdrowotnego
steps:
  - icon: 🎯
    title: 1. Wybór konkretnego celu i planu pracy
    text: 'Zamiast ogólnego hasła „Zrobimy coś o zdrowiu”, zapisz jasny cel, odbiorców i termin – np. **„Do 15 maja zbadamy zawartość cukru w 8 popularnych napojach i pokażemy wyniki klasom VII, aby ułatwić świadome wybory przy sklepowej półce”**. W zespole od razu podzielcie zadania (kto szuka danych, kto robi grafikę, kto prowadzi prezentację).'
  - icon: 🔎
    title: 2. Zebranie rzetelnych danych i weryfikacja wiedzy
    text: 'Nie opieraj się na przypadkowych wpisach z mediów społecznościowych ani reklamach producentów! Korzystaj z podręcznika oraz wiarygodnych instytucji naukowych i medycznych (np. **WHO**, **Narodowy Instytut Zdrowia Publicznego PZH**, **Narodowe Centrum Edukacji Żywieniowej**, **NFZ**). Zbieraj też własne dane: etykiety, pomiary lub anonimowe ankiety.'
  - icon: 🛠️
    title: 3. Działanie w praktyce i dokumentacja
    text: 'Przeprowadź zaplanowaną kampanię, tydzień snu, serię aktywnych przerw albo stwórz gazetkę lub podcast. Na bieżąco **dokumentuj efekty**: rób notatki z datami, zbieraj wyniki w tabelach, zapisuj zdjęcia przygotowanych materiałów (bez pokazywania twarzy osób bez ich zgody!).'
  - icon: 🎤
    title: 4. Prezentacja rezultatów
    text: 'Przygotuj krótkie, konkretne wystąpienie (**5–7 minut**): jaki był cel → co dokładnie udało się zrobić → jakie liczby i obserwacje zebrano → jaki jest najważniejszy praktyczny wniosek dla odbiorców. Zadbaj o dużą, czytelną grafikę i zostaw minutę na pytania z sali.'
  - icon: 🪞
    title: 5. Autorefleksja i ocena realizacji
    text: 'Po prezentacji usiądź na spokojnie i odpowiedz uczciwie na trzy pytania: **1) Co zadziałało najlepiej? 2) Co sprawiło największą trudność i dlaczego? 3) Co warto zmienić przy kolejnym projekcie oraz jaki jeden zdrowy nawyk zostaje ze mną na dłużej?**'
done: Znam wszystkie etapy projektu!
```

```callout
kind: zapamietaj
title: Karta planowania projektu (do przepisania do zeszytu)
text: |
  - **Tytuł projektu i zespół:** …
  - **Konkretny cel i odbiorcy:** …
  - **Źródła wiedzy (min. 2 wiarygodne źródła):** …
  - **Plan działania i podział ról (kto – co – do kiedy):** …
  - **Jak zmierzymy efekt naszego projektu (tabela, ankieta, dzienniczek)?** …
  - **Forma prezentacji rezultatów:** …
  - **Autorefleksja po zakończeniu:** co wyszło świetnie / co poprawić następnym razem.
```

## Wzorcowe studium projektu i wykrywanie błędów

Zobacz, jak w praktyce wygląda bardzo dobrze zaplanowany i oceniony projekt szkolny.

```reveal
title: Wzorcowe studium – „Mniej cukru w napojach – sprawdź etykietę”
prompt: 'Zespół trzech osób z klasy VII chce przeprowadzić akcję uświadamiającą o ukrytym cukrze w napojach. Zanim rozwiniesz opis, pomyśl: jakie napoje warto porównać (w tym jeden „podchwytliwy”, który wygląda na bardzo zdrowy!), jak przeliczyć gramy cukru na obrazową jednostkę oraz jak sprawdzić, czy akcja naprawdę coś zmieniła?'
hint: 'Pomyśl o wodach smakowych i herbatach mrożonych z półki obok zwykłej wody, o przeliczeniu 1 łyżeczka = 5 g cukru oraz o prostej ankiecie przed akcją i po niej.'
answer: |
  - **Cel i odbiorcy:** Pokazanie uczniom klas VI–VIII prawdziwej zawartości cukru w 8 popularnych napojach (500 ml) i zachęcenie do czytania etykiet.
  - **Zebrane dane (etykiety + wiarygodne źródło):** Zespół sprawdził zalecenia WHO dotyczące ograniczania cukrów prostych i spisał dane z etykiet 8 butelek po 500 ml (m.in. wody mineralnej – 0 g, „wody smakowej” – ok. 22 g, herbaty mrożonej – ok. 35 g, napoju gazowanego typu cola – ok. 53 g, napoju energetycznego – ok. 55 g). Każdą wartość przeliczono na łyżeczki ($1\ \text{łyżeczka} \approx 5\ \text{g}$ cukru: np. $53 : 5 \approx 10{,}5$ łyżeczki!).
  - **Działanie i prezentacja:** Uczniowie przygotowali planszę z czystymi, pustymi butelkami i przyklejonymi obok przezroczystymi woreczkami z dokładnie odważoną ilością cukru (zaskoczeniem okazała się słodzona „woda smakowa” – ponad 4 łyżeczki cukru!). Na godzinie wychowawczej przeprowadzili 5-minutowy quiz „Zgadnij, ile łyżeczek?” i rozdali krótkie zakładki do książek z instrukcją czytania tabeli „w tym cukry”.
  - **Ocena efektu i autorefleksja:** W anonimowej ankiecie przed akcją tylko 4 z 24 osób sprawdzały skład napojów; tydzień po akcji już 15 osób zadeklarowało, że zaczęło czytać etykiety lub częściej wybiera czystą wodę. W autorefleksji zespół uczciwie zapisał, że świetny był pomysł z prawdziwymi woreczkami cukru, a następnym razem warto jeszcze wyraźniej podkreślić różnicę między naturalną wodą z plasterkiem cytryny a słodzoną „wodą smakową”.
```

```reveal
title: Zadanie treningowe – znajdź trzy słabe punkty w planie projektu
prompt: 'Inna grupa napisała taki plan: „Temat: Wszystko o stresie. Zrobimy długą prezentację z tekstami skopiowanymi z pierwszego znalezionego bloga w internecie. W trakcie wystąpienia spytamy kolegę z pierwszej ławki, z czego najbardziej się stresuje, a potem przeczytamy wszystkie slajdy z kartki. Na koniec nie planujemy podsumowania”. Wskaż trzy poważne błędy i zaproponuj, jak je naprawić.'
hint: 'Sprawdź: 1) czy cel jest konkretny i źródło wiarygodne; 2) czy plan szanuje etykę i prywatność; 3) czy prezentacja jest ciekawa i zawiera autorefleksję.'
answer: '1) **Zbyt ogólny cel i niewiarygodne źródło:** zamiast „Wszystko o stresie” z przypadkowego bloga lepiej wybrać konkretny zakres (np. „5 sposobów na stres przed sprawdzianem opartych na fizjologii układu nerwowego”) i oprzeć się na podręczniku oraz źródłach medycznych (WHO, poradniki psychologiczne). 2) **Naruszenie prywatności i etyki:** wywoływanie konkretnej osoby przed klasą do mówienia o prywatnych stresach jest niekomfortowe – lepiej zrobić **anonimową** ankietę na małych kartkach. 3) **Słaba prezentacja i brak autorefleksji:** zamiast czytać gęsty tekst z kartki, warto przygotować czytelny schemat, krótkie ćwiczenie oddechowe dla chętnych oraz zakończyć projekt uczciwą oceną tego, co zadziałało.'
```

## Kryteria jakości i kolejność działań

Przed oddaniem i prezentacją projektu sprawdź swoją pracę według poniższej tabeli – to te same kryteria, według których można ocenić projekt koleżeńsko i samodzielnie:

| kryterium | wymaga poprawy | poziom wzorowy |
|---|---|---|
| **1. Cel i plan** | Cel bardzo ogólny, brak podziału ról i harmonogramu. | Cel jest konkretny, realistyczny, dopasowany do odbiorców; każdy zna swoje zadania. |
| **2. Rzetelność wiedzy** | Informacje z niezweryfikowanych wpisów w sieci, brak podanych źródeł. | Fakty potwierdzone w podręczniku i min. 2 wiarygodnych źródłach naukowych/medycznych. |
| **3. Realne działanie i dane** | Samo przepisanie teorii bez żadnego działania, pomiaru lub obserwacji. | Wykonano konkretne działanie w klasie, szkole lub rodzinie i udokumentowano wyniki (tabela, ankieta, dzienniczek). |
| **4. Prezentacja i etyka** | Czytanie długich akapitów z kartki; brak poszanowania prywatności odbiorców. | Czytelna, estetyczna prezentacja w wyznaczonym czasie, bezpieczna i empatyczna wobec innych. |
| **5. Autorefleksja** | Brak oceny realizacji projektu po jego zakończeniu. | Uczciwa ocena mocnych stron, trudności oraz konkretny pomysł na ulepszenie i własny zdrowy nawyk. |

```order
task: Ułóż etapy realizacji projektu prozdrowotnego we właściwej kolejności.
items:
  - 'wybór konkretnego celu, odbiorców i podział zadań w zespole'
  - 'zebranie i zweryfikowanie rzetelnych danych ze sprawdzonych źródeł'
  - 'przeprowadzenie zaplanowanego działania i dokumentowanie obserwacji'
  - 'czytelna prezentacja rezultatów i głównych wniosków odbiorcom'
  - 'uczciwa autorefleksja i ocena realizacji projektu'
```

## Sprawdź się

```quiz
title: Quiz projektowy – zdrowie moje i innych
questions:
  - question: Który cel projektu prozdrowotnego jest sformułowany najbardziej konkretnie i nadaje się do rzetelnej realizacji?
    options:
      - text: 'Przeprowadzenie w klasie 7-dniowego wyzwania odkładania telefonu 45 minut przed snem oraz zebranie anonimowych wyników o jakości porannego skupienia.'
        correct: true
      - text: 'Dowiedzenie się wszystkiego o zdrowiu ludzi na całym świecie.'
        feedback: 'Taki cel jest zbyt szeroki – nie da się go rzetelnie zrealizować ani zmierzyć w szkolnym projekcie.'
      - text: 'Napisanie w zeszycie notatki o witaminach bez pokazywania jej nikomu.'
        feedback: 'Projekt prozdrowotny zakłada realne działanie, prezentację rezultatów i ocenę efektów.'
  - question: Które źródło informacji jest najbardziej wiarygodne przy przygotowywaniu gazetki „Fakty kontra mity o szczepieniach”?
    options:
      - text: 'Publikacje Narodowego Instytutu Zdrowia Publicznego (PZH), Światowej Organizacji Zdrowia (WHO) oraz podręcznik szkolny.'
        correct: true
      - text: 'Anonimowy wpis z forum internetowego o bardzo sensacyjnym tytule.'
        feedback: 'Sensacyjne, anonimowe wpisy bez źródeł naukowych często zawierają fałszywe informacje.'
      - text: 'Reklama suplementu diety zamieszczona w mediach społecznościowych.'
        feedback: 'Reklama ma sprzedać produkt, a nie przekazać bezstronną wiedzę naukową.'
  - question: 'Na etykiecie 500 ml słodzonego napoju podano informację: „Węglowodany: 40 g, w tym cukry: 40 g w całej butelce”. Ile pełnych łyżeczek cukru (1 łyżeczka ≈ 5 g) kryje się w tej butelce?'
    options:
      - text: '8 łyżeczek cukru'
        correct: true
      - text: '4 łyżeczki cukru'
        feedback: 'Podziel 40 g przez 5 g w jednej łyżeczce: 40 : 5 = 8 łyżeczek!'
      - text: '20 łyżeczek cukru'
        feedback: 'Sprawdź działanie: 40 g dzielimy przez 5 g na łyżeczkę, co daje 8 łyżeczek.'
    explanation: 'Przeliczenie gramów z tabeli na zwykłe łyżeczki to świetny sposób na obrazowe pokazanie danych podczas szkolnej kampanii.'
  - question: Dlaczego ankiety przeprowadzane wśród rówieśników w ramach projektu zdrowotnego (np. o śnie lub nawykach) powinny być anonimowe?
    options:
      - text: 'Zapewnia to komfort i prywatność uczestników oraz sprawia, że odpowiedzi są bardziej szczere i wiarygodne.'
        correct: true
      - text: 'Dzięki temu nie trzeba później zliczać wyników.'
        feedback: 'Wyniki anonimowych ankiet jak najbardziej zliczamy i przedstawiamy w formie tabeli lub wykresu!'
      - text: 'Tylko po to, żeby zaoszczędzić miejsce na kartce.'
        feedback: 'Kluczowe są etyka, szacunek dla prywatności i rzetelność zebranych danych.'
  - question: Na czym polega etap autorefleksji na zakończenie projektu?
    options:
      - text: 'Na uczciwej ocenie tego, co się udało, co było trudne, co warto poprawić następnym razem oraz czego projekt nauczył nas samych.'
        correct: true
      - text: 'Na udowadnianiu, że w projekcie nie pojawił się ani jeden drobny problem.'
        feedback: 'Dostrzeżenie trudności i wyciągnięcie z nich wniosków świadczy o wysokiej jakości pracy, a nie o porażce!'
      - text: 'Na wystawieniu ocen kolegom wyłącznie za wygląd okładki plakatu.'
        feedback: 'Ocena projektu bierze pod uwagę cel, rzetelność wiedzy, działanie, prezentację i refleksję.'
```

## Podsumowanie

- Projekt **„Zdrowie moje i innych”** łączy rzetelną wiedzę biologiczną z realnym, pozytywnym działaniem w klasie, szkole lub rodzinie.
- Każdy udany projekt przechodzi przez pięć etapów: **wybór konkretnego celu → zebranie rzetelnych danych → działanie i dokumentacja → prezentacja rezultatów → autorefleksja i ocena realizacji**.
- Podstawą merytorycznej jakości są **wiarygodne źródła naukowe i medyczne** (np. podręcznik, WHO, PZH, NFZ) oraz własne, uczciwie zebrane obserwacje lub pomiary.
- Projekty zdrowotne zawsze realizujemy **etycznie i bezpiecznie** – bez oceniania wyglądu innych, bez diagnozowania i z poszanowaniem prywatności (anonimowe ankiety).
- Najważniejszym rezultatem projektu jest nie tylko udana prezentacja, lecz także choćby jeden dobry nawyk zdrowotny, który zostaje z uczestnikami na co dzień.
