---
title: "Badanie naukowe, hipoteza i opinia"
requirements: ["I.1"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz wynik badania naukowego od hipotezy oraz od subiektywnej opinii lub przekonania,'
  - 'wyjaśnisz, na czym polega falsyfikowalność i powtarzalność w dociekaniu naukowym,'
  - 'wskażesz etapy badania naukowego i rolę grupy kontrolnej,'
  - 'rozpoznasz dowód anegdotyczny i typowe chwyty pseudonaukowe w mediach.'
keywords: [badanie naukowe, hipoteza, falsyfikowalność, opinia, grupa kontrolna, dowód anegdotyczny, pseudonauka, powtarzalność]
---

## „Mnie pomogło, więc to działa!” – czy naprawdę?

Wyobraź sobie trzy zdania, na które łatwo trafić jednego dnia w internecie i na lekcji:

1. „Picie wody z różową solą o świcie podnosi poziom energii o 200 procent – mnie pomogło już po trzech dniach!”
2. „Jeśli owiniemy kubek z gorącą wodą folią aluminiową błyszczącą stroną do środka, woda ostygnie wolniej niż w takim samym kubku bez folii.”
3. „W pięciu powtórzeniach pomiaru w temperaturze otoczenia $21\ ^\circ\text{C}$ woda w kubku z izolacją z pianki straciła średnio $(14{,}2 \pm 0{,}6)\ ^\circ\text{C}$ w ciągu $15\ \text{min}$, a w kubku bez izolacji $(23{,}8 \pm 0{,}6)\ ^\circ\text{C}$.”

Na pierwszy rzut oka wszystkie trzy brzmią jak twierdzenia o świecie. W rzeczywistości należą do trzech zupełnie różnych kategorii: **opinii opartej na pojedynczym wrażeniu**, **hipotezy naukowej** oraz **wyniku badania naukowego**. W świecie zalanym sensacyjnymi nagłówkami, reklamami „cudownych oszczędzaczy prądu” i wykresami wyjętymi z kontekstu umiejętność ich rozróżniania jest jedną z najbardziej praktycznych kompetencji, jakich uczy fizyka.

## Opinia, hipoteza i wynik badania – gdzie leży granica?

W potocznej rozmowie słowo „teoria” albo „hipoteza” bywa używane zamiennie z „domysłem” albo „zdaniem”. W nauce każde z tych pojęć ma ściśle określoną rolę.

- **Opinia lub przekonanie** to subiektywna ocena („zima jest piękniejsza niż lato”, „ta aplikacja jest świetna”) albo twierdzenie przyjęte na wiarę bez testowalnego dowodu („ktoś w rodzinie tak mówi, więc na pewno tak jest”). Opinie o gustach w ogóle nie podlegają pomiarom. Z kolei niezweryfikowane przekonania o zjawiskach fizycznych często brzmią pewnie, ale nikt nie pokazał, jak i gdzie zostały sprawdzone.
- **Hipoteza naukowa** to robocze przypuszczenie dotyczące zjawiska, które **da się sprawdzić doświadczalnie**. Najważniejsza cecha dobrej hipotezy to **falsyfikowalność** – czyli możliwość wskazania z góry takiego wyniku eksperymentu, który tę hipotezę **obali**. Jeśli ktoś twierdzi: „w tym pokoju lata niewidzialny, nieoddziałujący z żadnym przyrządem smok”, nie jest to hipoteza naukowa, bo żaden pomiar nie potrafi jej ani potwierdzić, ani obalić.
- **Wynik badania naukowego** to nie domysł, lecz konkretne ustalenie uzyskane za pomocą jawnej, **powtarzalnej** metody pomiarowej, opisane razem z warunkami doświadczenia i **niepewnością pomiarową**. Inny zespół w innym mieście albo innym kraju może odtworzyć to samo doświadczenie i sprawdzić, czy otrzymuje zgodny wynik.

| Cecha | Opinia lub przekonanie | Hipoteza naukowa | Wynik badania naukowego |
| --- | --- | --- | --- |
| Na czym się opiera? | Na gustach, emocjach, tradycji lub pojedynczym wrażeniu | Na wstępnej obserwacji i dotychczasowej wiedzy | Na zaplanowanym pomiarze i analizie danych |
| Czy można to sprawdzić doświadczeniem? | Nie (gusta) lub jeszcze tego nie zrobiono | Tak – stawia się ją właśnie po to, by ją przetestować | Tak – została już przetestowana w określonych warunkach |
| Czy jest falsyfikowalna? | Zwykle nie | Zawsze – wiadomo, jaki wynik by ją obalił | Podlega weryfikacji i powtórzeniu przez innych badaczy |
| Przykład z fizyki i energii | „Grzejniki elektryczne dają przyjemniejsze ciepło niż kaloryfery.” | „Czarny kubek w pełnym słońcu nagrzeje wodę szybciej niż biały.” | „Po $20\ \text{min}$ nasłonecznienia przyrost temperatury wyniósł $(6{,}4 \pm 0{,}3)\ ^\circ\text{C}$ w kubku czarnym i $(2{,}9 \pm 0{,}3)\ ^\circ\text{C}$ w białym.” |

```callout
kind: definicja
title: Falsyfikowalność hipotezy
text: 'Hipoteza jest **falsyfikowalna**, jeśli można zaprojektować doświadczenie lub obserwację, których wynik mógłby okazać się z nią sprzeczny. Im dokładniej hipoteza przewiduje konkretny skutek (na przykład: „przy podwojeniu prędkości droga hamowania wzrośnie czterokrotnie”), tym łatwiej ją rzetelnie przetestować.'
```

## Jak wygląda dociekanie naukowe w praktyce?

Nauka nie jest książką z gotowymi, niezmiennymi odpowiedziami wyrytymi w kamieniu. To **metoda sprawdzania pomysłów o rzeczywistości**, która sama poprawia własne błędy. Kiedy fizycy badają nowe zjawisko – albo gdy szkolny zespół sprawdza, jak ograniczyć straty ciepła w budynku – proces przebiega w podobnym rytmie.

Zobacz ten rytm na prostym doświadczeniu: przewidź, sprawdź, popraw.

```scene
model: fizyka/stygniecie
title: 'Przewidź – sprawdź – popraw: stygnięcie herbaty'
caption: Kubek A to próba kontrolna (250 ml, bez pokrywki). W kubku B zmieniaj jedną rzecz i porównuj termometry oraz wykres. Liczby pochodzą z modelu stygnięcia (prawo Newtona), nie z prawdziwego pomiaru; po 30 minutach doświadczenie zaczyna się od nowa.
height: 480
controls:
  - { id: pokrywka, label: Pokrywka na kubku B, type: toggle, value: false }
  - { id: objetosc, label: Herbata w kubku B, type: slider, min: 100, max: 400, step: 50, value: 250, unit: ml }
steps:
  - title: Opinia czy hipoteza?
    text: '„Herbata z kubka z pokrywką jest smaczniejsza” – to **opinia**, smaku nie zmierzy termometr. „Pokrywka spowalnia stygnięcie, bo zatrzymuje parę” – to **hipoteza**: przewiduje wynik, który da się zmierzyć.'
    state: { pokrywka: false, objetosc: 250, pokoj: 20 }
  - title: Próba kontrolna
    text: 'Dwa jednakowe kubki, po 250 ml herbaty o temperaturze 90 °C, pokój 20 °C. Kubek A zostaje bez zmian – to **próba kontrolna**. Z nim porównamy kubek B.'
    focus: kubek-a
    state: { pokrywka: false, objetosc: 250, pokoj: 20 }
  - title: Przewidź
    text: '**Przewidywanie** z hipotezy: po 15 minutach przykryta herbata w kubku B będzie cieplejsza niż w A. Hipotezę **obaliłby** wynik, w którym B jest tak samo ciepły jak A albo chłodniejszy.'
    focus: pokrywka
    state: { pokrywka: true, objetosc: 250 }
  - title: Sprawdź
    text: 'Po 15 minutach: kubek A ok. $64{,}6\ ^\circ\text{C}$, kubek B ok. $74{,}7\ ^\circ\text{C}$. Przewidywanie się sprawdziło – hipoteza **przetrwała test**. Nie jest „udowodniona na zawsze”: kolejne próby mogą ją jeszcze podważyć.'
    state: { pokrywka: true, objetosc: 250 }
  - title: Nowa hipoteza
    text: '„Im więcej herbaty, tym szybciej stygnie, bo ma więcej ciepła do oddania.” Przewidywanie: 400 ml w kubku B po 15 minutach będzie **chłodniejsze** niż 250 ml w kubku A. Pokrywkę zdejmujemy – zmieniamy tylko ilość.'
    focus: kubek-b
    state: { pokrywka: false, objetosc: 400 }
  - title: Hipoteza obalona
    text: 'Wynik: kubek B (400 ml) ok. $67{,}6\ ^\circ\text{C}$, kubek A ok. $64{,}6\ ^\circ\text{C}$. Większa porcja stygnie **wolniej** – przewidywanie się nie sprawdziło. To nie porażka: dowiedzieliśmy się, jak jest naprawdę.'
    state: { pokrywka: false, objetosc: 400 }
  - title: Popraw i sprawdź jeszcze raz
    text: 'Poprawiona hipoteza: „mniejsza porcja stygnie szybciej”. Nowe przewidywanie dla 100 ml: chłodniej niż w A. Wynik: ok. $58\ ^\circ\text{C}$ wobec $64{,}6\ ^\circ\text{C}$ – zgodnie z przewidywaniem. W prawdziwym badaniu każdą próbę trzeba jeszcze **powtórzyć** kilka razy.'
    focus: kubek-b
    state: { pokrywka: false, objetosc: 100 }
parts:
  - id: kubek-a
    name: Kubek A – próba kontrolna
    text: '250 ml herbaty, bez pokrywki. Jego warunków nie zmieniamy – dopiero różnica między A i B mówi, czy badany czynnik zadziałał.'
  - id: kubek-b
    name: Kubek B – układ badany
    text: W tym kubku zmieniamy jedną rzecz naraz – pokrywkę albo ilość herbaty.
  - id: termometr
    name: Termometry
    text: Sondy termometrów elektronicznych w obu kubkach. Mierzą to samo w tym samym czasie.
  - id: pokrywka
    name: Pokrywka
    text: Ogranicza parowanie i ucieczkę ciepłego powietrza znad herbaty.
  - id: para
    name: Para nad kubkiem
    text: Parowanie zabiera energię – dlatego otwarta herbata stygnie szybciej.
  - id: wykres
    name: Wykres temperatury
    text: 'Temperatura w czasie dla obu kubków (punkty co 2 minuty): niebieski – kubek A, różowy – kubek B. Wynik porównujemy z przewidywaniem.'
```

```steps
title: Pętla dociekania naukowego
steps:
  - icon: 👀
    title: Obserwacja i pytanie badawcze
    text: 'Zaczyna się od konkretnego zjawiska, które budzi ciekawość: dlaczego termos z podwójną ścianką trzyma ciepło przez wiele godzin, a zwykły kubek stygnie w kilkanaście minut? Z obserwacji rodzi się precyzyjne pytanie badawcze.'
  - icon: 💡
    title: Sformułowanie hipotezy
    text: 'Stawiamy sprawdzalne przypuszczenie: na przykład „większość ciepła ucieka z otwartego kubka przez parowanie u góry, więc samo przykrycie spowalnia stygnięcie bardziej niż owinięcie ścianek ręcznikiem”.'
  - icon: 🧪
    title: Zaplanowanie i przeprowadzenie doświadczenia
    text: 'Ustalamy warunki pomiaru, dobieramy termometry, przygotowujemy **próbę kontrolną** (kubek zupełnie nieosłonięty) i wykonujemy serię powtarzalnych pomiarów.'
  - icon: 📊
    title: Analiza danych i ocena niepewności
    text: 'Zestawiamy pomiary w tabeli i na wykresie, sprawdzamy powtarzalność wyników i szacujemy niepewność pomiarową, aby ocenić, czy różnice są rzeczywiste, czy mieszczą się w granicach przypadkowego rozrzutu.'
  - icon: 🔁
    title: Wniosek i otwartość na korektę
    text: 'Porównujemy wynik z hipotezą. Jeśli dane ją podważają, nie naginamy wyników – odrzucamy lub poprawiamy hipotezę i projektujemy kolejne badanie.'
done: Rozumiem etapy dociekania naukowego
```

```callout
kind: zapamietaj
title: Obalenie hipotezy to sukces, a nie porażka
text: 'W szkolnych pracach często pojawia się pokusa, by „udowodnić” swoją hipotezę za wszelką cenę. W prawdziwej nauce wynik sprzeczny z początkowym przypuszczeniem jest równie cenny jak jego potwierdzenie – uczy nas, jak świat naprawdę działa, i chroni przed powielaniem fałszywych przekonań.'
```

## Dowód anegdotyczny, grupa kontrolna i pułapki pseudonauki

Skoro metoda naukowa jest tak przejrzysta, dlaczego tak łatwo ulec manipulacjom i pseudonauce? Głównie dlatego, że ludzki mózg uwielbia proste historie. Jeśli znajoma osoba opowiada: „kupiłam wtyczkę oszczędzającą prąd i w następnym miesiącu rachunek spadł o 80 złotych”, historia brzmi wiarygodnie. W nauce nazywamy to jednak **dowodem anegdotycznym** – opowieścią o pojedynczym przypadku bez żadnej kontroli innych czynników.

Może w tamtym miesiącu było cieplej i rzadziej włączano ogrzewanie? Może domownicy wyjechali na długi weekend? Może po prostu zaczęli uważniej gasić światło, bo myśleli o oszczędzaniu?

Aby oddzielić prawdziwy efekt od zbiegu okoliczności, naukowcy stosują **grupę kontrolną** (w fizyce często **układ porównawczy**). Jeśli badamy nowy materiał termoizolacyjny, musimy mieć identyczny układ **bez** tego materiału, postawiony w tym samym pomieszczeniu i mierzony w tym samym czasie. Dopiero różnica między układem badanym a kontrolnym mówi, czy nasz czynnik rzeczywiście zadziałał.

W badaniach z udziałem ludzi (np. nad lekami, suplementami czy wpływem kofeiny na czas reakcji) dochodzi jeszcze **efekt placebo**: samo przekonanie, że dostaje się skuteczny środek, potrafi poprawić samopoczucie. Dlatego rzetelne badania medyczne używają **podwójnie ślepej próby** – ani uczestnicy, ani osoby podające preparat nie wiedzą przed końcem eksperymentu, kto otrzymał substancję badaną, a kto obojętną tabletkę kontrolną.

```callout
kind: wskazowka
title: Pięć pytań detektywa naukowego
text: |
  Zanim uwierzysz w sensacyjny post o „rewolucyjnej energii za darmo” albo „cudownym odkryciu”, zadaj pięć pytań:

  1. **Czy podano źródło i metodę?** Czy wiadomo, kto i w jaki sposób wykonał pomiary?
  2. **Czy była grupa kontrolna?** Z czym porównano badany efekt?
  3. **Czy wynik jest powtarzalny?** Czy niezależne zespoły potwierdziły te same dane?
  4. **Czy teza jest falsyfikowalna?** Czy autorzy dopuszczają możliwość, że się mylą, czy na każdą krytykę odpowiadają spiskiem?
  5. **Czy wniosek nie łamie podstawowych praw przyrody?** Na przykład urządzeniom „wytwarzającym energię z niczego” trzeba przyjrzeć się z potrójną ostrożnością.
```

```callout
kind: ciekawostka
title: Jak rozpoznać pseudonaukowe „oszczędzacze prądu”?
text: 'W sieci regularnie pojawiają się reklamy małych pudełek wkładanych do zwykłego gniazdka, które rzekomo zmniejszają domowe rachunki za energię elektryczną o 30–50%. Kiedy elektrycy i fizycy rozbierają takie urządzenia i podłączają je do licznika, w środku znajdują najczęściej zwykłą diodę LED i mały kondensator. Nie tylko nie obniżają one rachunku, ale same zużywają odrobinę prądu na świecenie diody.'
```

## Ćwiczenia z krytycznego myślenia

```match
title: Rozpoznaj kategorię wypowiedzi
pairs:
  - { left: '„W moim domu najlepiej ogrzewa kominek, bo ogień tworzy najprzyjemniejszy klimat.”', right: 'Subiektywna opinia' }
  - { left: '„Zwiększenie ciśnienia w oponach roweru zmniejszy opory toczenia i pozwoli przejechać dalej z tej samej górki.”', right: 'Hipoteza naukowa' }
  - { left: '„Dla pięciu zjazdów bez pedałowania średnia droga przy ciśnieniu $4\ \text{bar}$ wyniosła $(84 \pm 3)\ \text{m}$, a przy $2\ \text{bar}$ – $(61 \pm 3)\ \text{m}$.”', right: 'Wynik badania naukowego' }
  - { left: '„Sąsiad przykleił miedzianą naklejkę na telefon i od tamtej pory bateria trzyma mu dwa razy dłużej.”', right: 'Dowód anegdotyczny' }
  - { left: '„Nasz generator czerpie nieograniczoną energię kosmiczną, ale naukowcy nie mogą go zmierzyć, bo ich przyrządy mają złe wibracje.”', right: 'Twierdzenie pseudonaukowe (niefalsyfikowalne)' }
```

```order
task: Ułóż etapy szkolnego badania naukowego nad skutecznością izolacji termosu w logicznej kolejności (od góry do dołu).
items:
  - 'Obserwacja: napój w metalowym kubku stygnie znacznie szybciej niż w kubku termicznym.'
  - 'Hipoteza: warstwa powietrza uwięziona między podwójnymi ściankami zmniejsza szybkość oddawania ciepła.'
  - 'Projekt doświadczenia: wlanie takiej samej ilości wrzątku do kubka jednościennego (próba kontrolna) i dwuściennego w tym samym pokoju.'
  - 'Pomiary i opracowanie: odczyt temperatury co minutę przez $15\ \text{min}$ oraz wyznaczenie niepewności pomiarowych.'
  - 'Wniosek: porównanie krzywych stygnięcia obu kubków i ocena, czy hipoteza została potwierdzona.'
```

```reveal
title: 'Zadanie problemowe: Sprawdź reklamę z internetu'
prompt: 'Producent „magnetycznego pierścienia na rurę z wodą” twierdzi, że nakładka zmniejsza zużycie energii w pralce o 35%, i jako dowód zamieszcza 12 pozytywnych komentarzy klientów. Wyjaśnij, dlaczego te komentarze nie są dowodem naukowym, oraz zaproponuj proste, rzetelne doświadczenie, które sprawdziłoby tę obietnicę.'
hint: 'Zastanów się, jak wyeliminować przypadkowe różnice między praniami (program, temperatura, ilość ubrań) i czym zmierzyć zużycie energii elektrycznej.'
answer: 'Komentarze klientów to **dowody anegdotyczne** – nie wiadomo, czy klienci nie zmienili w tym czasie programu prania, liczby prań w miesiącu ani taryfy prądu, a ponadto firma może usuwać opinie negatywne. Rzetelne badanie wymaga **watomierza (licznika energii)** wpiętego do gniazdka pralki oraz **próby kontrolnej**: wykonujemy serię (np. 10) identycznych prań na tym samym programie, z dokładnie taką samą masą suchej odzieży i w tej samej temperaturze wody zasilającej – pięć razy bez nakładki i pięć razy z nakładką (najlepiej naprzemiennie). Porównujemy średnie zużycie energii w kWh wraz z niepewnością. Jeśli przedziały wyników się pokrywają, obietnica producenta jest fałszywa.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Które z poniższych zdań jest poprawnie sformułowaną hipotezą naukową?'
    options:
      - text: 'Woda z dodatkiem $30\ \text{g}$ soli kuchennej na litr wrze w wyższej temperaturze niż czysta woda przy tym samym ciśnieniu.'
        correct: true
      - text: 'Czysta woda źródlana ma lepszy smak niż woda z kranu.'
        feedback: 'To subiektywna opinia dotycząca gustu – nie da się jej obiektywnie zmierzyć.'
      - text: 'Sól kamienna zawiera niewykrywalną przez żadne przyrządy pozytywną aurę.'
        feedback: 'Zdanie nie jest falsyfikowalne – z góry wyklucza możliwość sprawdzenia przyrządami.'
      - text: 'Woda to najbardziej fascynująca substancja we Wszechświecie.'
        feedback: 'To ocena emocjonalna, a nie sprawdzalne przewidywanie.'
  - question: 'Co oznacza stwierdzenie, że hipoteza musi być falsyfikowalna?'
    options:
      - text: 'Musi istnieć możliwy do wykonania test lub obserwacja, których wynik mógłby tę hipotezę obalić.'
        correct: true
      - text: 'Hipoteza musi z góry okazać się fałszywa.'
        feedback: 'Falsyfikowalność nie oznacza fałszywości, lecz sprawdzalność – gotowość do konfrontacji z doświadczeniem.'
      - text: 'Hipoteza musi być poparta głosowaniem większości osób.'
        feedback: 'O prawdziwości praw fizyki decyduje doświadczenie, a nie głosowanie.'
      - text: 'Hipotezę wolno stawiać dopiero po zakończeniu eksperymentu.'
        feedback: 'Hipotezę stawia się przed badaniem, a po doświadczeniu weryfikuje lub modyfikuje.'
  - question: 'Dlaczego w doświadczeniu badającym wpływ folii izolacyjnej na stygnięcie wody potrzebny jest drugi, identyczny kubek bez folii?'
    options:
      - text: 'Stanowi próbę kontrolną – pozwala sprawdzić, jak szybko woda stygnie w tych samych warunkach bez badanego czynnika.'
        correct: true
      - text: 'Żeby zużyto dwa razy więcej wody i wynik był większy.'
        feedback: 'Celem nie jest zwiększenie objętości, lecz stworzenie punktu odniesienia.'
      - text: 'Ponieważ w fizyce zawsze trzeba używać parzystej liczby naczyń.'
        feedback: 'Liczba naczyń zależy od planu doświadczenia, a najważniejsze jest posiadanie układu porównawczego.'
      - text: 'Aby zamaskować ewentualne błędy termometru.'
        feedback: 'Próba kontrolna służy do wyodrębnienia wpływu badanego czynnika w tych samych warunkach otoczenia.'
  - question: 'Kolega mówi: „Kiedy nie piję mleka przed sprawdzianem z fizyki, zawsze dostaję dobrą ocenę, więc mleko szkodzi pamięci”. Jaki błąd rozumowania popełnia?'
    options:
      - text: 'Opiera się na dowodzie anegdotycznym i myli przypadkową zbieżność z zależnością przyczynowo-skutkową.'
        correct: true
      - text: 'Stosuje metodę podwójnie ślepej próby.'
        feedback: 'W tej sytuacji nie ma żadnej grupy kontrolnej ani ślepej próby.'
      - text: 'Przedstawia powtarzalny wynik badania naukowego.'
        feedback: 'Pojedyncze osobiste skojarzenie bez kontroli innych czynników (np. czasu nauki) nie jest badaniem naukowym.'
      - text: 'Zbyt precyzyjnie szacuje niepewność pomiarową.'
        feedback: 'W wypowiedzi w ogóle nie ma pomiarów ani niepewności.'
  - question: 'Zespół badawczy powtarza słynny eksperyment innego laboratorium i po wyeliminowaniu błędów pomiarowych uzyskuje wynik niezgodny z dotychczasową hipotezą. Jakie działanie jest zgodne z metodą naukową?'
    options:
      - text: 'Opublikować rzetelny opis metody i danych, zweryfikować doświadczenie i zmodyfikować lub odrzucić hipotezę.'
        correct: true
      - text: 'Usunąć niewygodne pomiary, aby nie podważać autorytetu poprzednich autorów.'
        feedback: 'Ukrywanie danych to fałszerstwo naukowe – nauka rozwija się właśnie dzięki korekcie błędów.'
      - text: 'Uznać, że fizyka w tym mieście działa inaczej niż w poprzednim laboratorium.'
        feedback: 'Prawa fizyki są uniwersalne; rozbieżność oznacza błąd w metodzie albo niepełność dotychczasowej hipotezy.'
      - text: 'Zakończyć badania bez dzielenia się wynikami z nikim innym.'
        feedback: 'Jawność i możliwość niezależnego powtórzenia to fundament pracy naukowej.'
```

## Podsumowanie

- **Opinia** wyraża subiektywną ocenę lub niezweryfikowane przekonanie; **hipoteza** to falsyfikowalne, sprawdzalne przypuszczenie; **wynik badania naukowego** to powtarzalny fakt doświadczalny opisany wraz z metodą i niepewnością.
- Dobra hipoteza musi być **falsyfikowalna** – z góry wiadomo, jaki wynik eksperymentu by ją podważył.
- Rzetelne badanie wymaga **grupy kontrolnej** (układu porównawczego), aby oddzielić rzeczywisty wpływ badanego czynnika od zbiegu okoliczności.
- **Dowód anegdotyczny** („mnie pomogło!”) nie zastępuje systematycznych pomiarów.
- Nauka nie jest zbiorem nieomylnych dogmatów, lecz procesem nieustannego testowania i korygowania naszej wiedzy o przyrodzie.
