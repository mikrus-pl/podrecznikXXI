---
title: "Reakcja chemiczna: substraty, produkty i schemat słowny"
requirements: ["III.1", "III.2"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz zjawisko fizyczne od reakcji chemicznej na podstawie tego, czy powstają nowe substancje,'
  - 'rozpoznasz typowe oznaki przebiegu reakcji chemicznej w laboratorium i w codziennym życiu,'
  - 'wskażesz substraty i produkty dowolnej przemiany chemicznej,'
  - 'zapiszesz poprawny schemat słowny reakcji chemicznej na podstawie opisu doświadczenia.'
keywords: [reakcja chemiczna, zjawisko fizyczne, substraty, produkty, schemat słowny, oznaki reakcji]
---

## Zapałka, lód i tabletka musująca – co je dzieli?

Wyobraź sobie trzy zwykłe sceny z domowej kuchni. Na talerzyku powoli topi się kostka lodu. Obok szklanka wypełnia się wodą z cukrem – kryształki znikają po zamieszaniu łyżeczką. A w drugiej szklance wrzucona tabletka musująca zaczyna syczeć i wypuszczać gęstą chmurę bąbelków.

Na pierwszy rzut oka we wszystkich trzech przypadkach „coś się zmienia”: lód zmienia kształt, cukier znika z oczu, a z tabletki unosi się gaz. Chemik zadaje jednak jedno kluczowe pytanie: **czy po zakończeniu przemiany nadal mamy te same substancje, co na początku?**

Jeśli zamrozisz wodę z talerzyka, z powrotem dostaniesz lód – przez cały czas były tam wyłącznie cząsteczki wody. Jeśli odparujesz wodę ze słodkiej herbaty, na dnie znów pojawią się białe kryształki cukru. Co innego dzieje się z tabletką musującą albo z palącą się zapałką: z drewna i tlenu powstają zupełnie inne substancje (popiół, para wodna i niewidoczny tlenek węgla(IV)), z których nie da się „posklejać” zapałki z powrotem.

## Zjawisko fizyczne a reakcja chemiczna

Właśnie ta różnica dzieli wszystkie przemiany wokół nas na dwa wielkie światy: **zjawiska fizyczne** i **reakcje chemiczne**.

```callout
kind: definicja
title: Zjawisko fizyczne i reakcja chemiczna
text: '**Zjawisko fizyczne** to przemiana, w której substancja zmienia wygląd, kształt, temperaturę albo stan skupienia, ale **nie powstaje żadna nowa substancja** (cząsteczki pozostają takie same). **Reakcja chemiczna** to przemiana, w której z jednych substancji powstają **nowe substancje** o innych właściwościach.'
```

```scene
model: chemia/bilans-i-masa-reakcji
title: Te same drobiny czy nowe drobiny?
caption: 'Model umowny: kulka to atom, kreska to wiązanie. Porównaj topnienie lodu ze spalaniem magnezu – klikaj przycisk w scenie.'
height: 460
params: { widok: model, napisy: slowa, licznik: false }
controls:
  - id: reakcja
    label: Przemiana
    type: choice
    value: topnienie
    options: [{ value: topnienie, label: topnienie lodu }, { value: magnez, label: spalanie magnezu }]
steps:
  - title: Lód – cząsteczki wody
    text: 'Po lewej leżą trzy cząsteczki wody ułożone równo – to **lód**. Każda cząsteczka to jedna czerwona kulka (atom tlenu) i dwie białe (atomy wodoru).'
    state: { reakcja: topnienie, etap: 0 }
  - title: Ogrzewamy lód
    text: 'Cząsteczki rozsunęły się i poprzekręcały, ale każda wygląda **dokładnie tak jak przed chwilą**. Nie powstała żadna nowa substancja – to **zjawisko fizyczne**.'
    state: { reakcja: topnienie, etap: 2 }
  - title: Magnez i tlen
    text: 'Teraz inna przemiana: wstążka magnezowa pali się w tlenie. Na starcie mamy dwa atomy magnezu i dwuatomową cząsteczkę tlenu.'
    state: { reakcja: magnez, etap: 0 }
  - title: Wiązania pękają
    text: 'Wiązanie w cząsteczce tlenu pęka. Policz kulki: nadal są dwa atomy magnezu i dwa atomy tlenu – żaden nie zniknął.'
    state: { reakcja: magnez, etap: 1 }
  - title: Nowe drobiny – nowa substancja
    text: 'Atomy połączyły się inaczej: każdy atom magnezu z atomem tlenu. Powstały **nowe drobiny**, czyli nowa substancja – biały tlenek magnezu. To **reakcja chemiczna**.'
    state: { reakcja: magnez, etap: 2 }
  - title: Twoja kolej
    text: 'Przełączaj przemianę i klikaj przycisk w scenie. Po czym w świecie drobin poznasz reakcję chemiczną?'
    state: { reakcja: topnienie, etap: 0 }
parts:
  - id: substraty
    name: Substraty
    text: 'Drobiny, które są **przed przemianą**. W schemacie zapisujemy je po lewej stronie strzałki.'
  - id: strzalka
    name: Strzałka
    text: 'Czytamy ją „powstaje” albo „powstają”. Nad strzałką zapisujemy warunki reakcji (np. ogrzewanie $T$) albo katalizator.'
  - id: produkty
    name: Produkty
    text: 'Drobiny, które są **po przemianie**. W schemacie zapisujemy je po prawej stronie strzałki.'
```

Jak najprościej je rozróżnić? Zajrzyj w myślach do świata drobin. Podczas łamania kredy na pół, piłowania żelaza na opiłki, topnienia masła czy rozpuszczania soli w wodzie drobiny jedynie zmieniają położenie lub odległości między sobą. Podczas reakcji chemicznej wiązania między atomami pękają i układają się na nowo – powstają zupełnie inne drobiny.

| Przemiana | Co obserwujemy? | Czy powstała nowa substancja? | Rodzaj przemiany |
| :--- | :--- | :--- | :--- |
| Topnienie lodu na słońcu | Ciało stałe zamienia się w ciecz | Nie – to nadal woda | Zjawisko fizyczne |
| Łamanie kredy na kawałki | Zmiana kształtu i wielkości | Nie – każdy okruch to nadal kreda | Zjawisko fizyczne |
| Rozpuszczanie cukru w wodzie | Kryształki znikają, roztwór jest słodki | Nie – w wodzie pływają cząsteczki cukru | Zjawisko fizyczne |
| Spalanie drewna w ognisku | Płomień, ciepło, dym i popiół | Tak – m.in. tlenek węgla(IV) i para wodna | Reakcja chemiczna |
| Rdzewienie żelaznego gwoździa | Szary metal pokrywa się kruchym rudym nalotem | Tak – powstaje rdza o innych właściwościach | Reakcja chemiczna |
| Wsypanie sody oczyszczonej do octu | Gwałtowne pienienie, syczenie gazu | Tak – wydziela się m.in. tlenek węgla(IV) | Reakcja chemiczna |

```callout
kind: uwaga
title: Nie każda zmiana wyglądu oznacza reakcję chemiczną!
text: 'Rozpuszczenie niebieskiego kryształka w wodzie zabarwia ciecz, ale nie jest reakcją chemiczną – to mieszanie drobin. Podobnie bąbelki w otwieranej butelce wody gazowanej nie powstają w nowej reakcji, tylko uwalniają się wcześniej rozpuszczone cząsteczki gazu. Zawsze pytaj: **czy pojawiła się zupełnie nowa substancja?**'
```

```match
title: Zjawisko fizyczne czy reakcja chemiczna?
task: 'Dopasuj każdą obserwację do właściwego wyjaśnienia.'
pairs:
  - { left: 'Ścinanie się białka jajka na patelni', right: 'Reakcja chemiczna – białko trwale zmienia budowę' }
  - { left: 'Skraplanie pary wodnej na chłodnej szybie', right: 'Zjawisko fizyczne – zmienia się tylko stan skupienia wody' }
  - { left: 'Kwaśnienie mleka w ciepłym pokoju', right: 'Reakcja chemiczna – bakterie zamieniają cukier mleczny w kwas' }
  - { left: 'Rozdrabnianie cukru w moździerzu na puder', right: 'Zjawisko fizyczne – zmienia się tylko wielkość kryształków' }
  - { left: 'Ciemnienie przekrojonego jabłka na powietrzu', right: 'Reakcja chemiczna – związki z jabłka reagują z tlenem' }
```

## Po czym poznać, że zaszła reakcja chemiczna?

Atomów i cząsteczek nie widać gołym okiem, więc skąd chemik w laboratorium wie, że w probówce właśnie tworzą się nowe substancje? Zdradzają to **oznaki reakcji chemicznej** – widoczne lub wyczuwalne sygnały, że drobiny przegrupowały się na nowo.

```steps
title: Pięć sygnałów reakcji chemicznej
steps:
  - icon: 🎨
    title: Zmiana barwy
    text: 'Nowa substancja pochłania światło inaczej niż początkowe składniki. Przykład: jasnoczerwony roztwór herbaty jaśnieje po dodaniu soku z cytryny, a srebrzysta miedziana blaszka po ogrzaniu w płomieniu pokrywa się czarnym tlenkiem miedzi(II).'
  - icon: 🫧
    title: Wydzielenie gazu
    text: 'W cieczy pojawiają się pęcherzyki, słychać syczenie albo unosi się piana. Przykład: wrzucenie kawałka kredy lub sody oczyszczonej do octu powoduje natychmiastowe wydzielanie bezbarwnego tlenku węgla(IV).'
  - icon: ❄️
    title: Strącenie osadu
    text: 'Po zmieszaniu dwóch klarownych, przezroczystych roztworów ciecz nagle mętnieje i na dno opada ciało stałe – **osad**. Przykład: przedmuchiwanie wydychanego powietrza przez przezroczystą wodę wapienną powoduje pojawienie się białego zmętnienia.'
  - icon: 🔥
    title: Efekt cieplny lub świetlny
    text: 'Probówka sama się rozgrzewa albo wyraźnie chłodzi, a czasem pojawia się płomień lub oślepiający błysk. Przykład: spalanie wstążki magnezowej daje jasne białe światło i dużo ciepła, a ogrzewacz kieszonkowy rozgrzewa dłonie bez ognia.'
  - icon: 👃
    title: Pojawienie się lub zmiana zapachu
    text: 'Powstające lotne substancje mogą mieć zupełnie inną woń niż składniki startowe. Przykład: zapach karmelu podczas prażenia cukru albo ostry zapach przypalonego tosta (w laboratorium zapach substancji sprawdzamy ostrożnie, kierując pary ruchem dłoni w stronę nosa!).'
done: Rozpoznaję oznaki reakcji!
```

## Substraty, produkty i schemat słowny

Kiedy już wiadomo, że zachodzi reakcja chemiczna, trzeba ją zapisać krótko, jasno i jednoznacznie – tak, aby każda osoba na świecie od razu wiedziała, co było na starcie, a co powstało na końcu. Zanim w następnej lekcji użyjemy wzorów chemicznych, nauczymy się zapisywać **schemat słowny reakcji chemicznej**.

Każda reakcja ma dwie strony oddzielone strzałką ($\to$):

- po **lewej stronie** strzałki wpisujemy **substraty** – substancje, które biorą udział w reakcji i stopniowo się zużywają;
- po **prawej stronie** strzałki wpisujemy **produkty** – nowe substancje, które w wyniku tej reakcji powstają;
- znak plusa ($+$) po lewej stronie czytamy „reaguje z”, strzałkę ($\to$) czytamy „powstaje” lub „powstają”, a plus po prawej stronie czytamy po prostu „i”.

```callout
kind: definicja
title: Substraty, produkty i schemat słowny
text: '**Substraty** to substancje wyjściowe, które ulegają przemianie (zapisujemy je przed strzałką). **Produkty** to nowe substancje powstałe w wyniku reakcji (zapisujemy je za strzałką). Zapis **substraty $\to$ produkty** za pomocą pełnych polskich nazw substancji nazywamy **schematem słownym reakcji chemicznej**.'
```

```scene
model: chemia/bilans-i-masa-reakcji
title: Schemat słowny na modelu drobin
caption: 'Model pokazuje najmniejszą porcję drobin. Liczby i wzory dopiszemy w następnej lekcji – tu wystarczą nazwy.'
height: 460
params: { widok: model, napisy: slowa, licznik: false }
controls:
  - id: reakcja
    label: Reakcja
    type: choice
    value: magnez
    options: [{ value: magnez, label: spalanie magnezu }, { value: rtec, label: 'ogrzewanie tlenku rtęci(II)' }]
steps:
  - title: Lewa strona – substraty
    text: 'Przed strzałką stoją **substraty**: magnez i tlen. Znak „+” między nimi czytamy „reaguje z”.'
    focus: substraty
    state: { reakcja: magnez, etap: 0 }
  - title: Strzałka
    text: 'Strzałkę czytamy „powstaje”. Pokazuje kierunek czasu: od tego, co było **przed**, do tego, co powstało **po**.'
    state: { reakcja: magnez, etap: 1 }
  - title: Prawa strona – produkt
    text: 'Za strzałką stoi **produkt**: tlenek magnezu. Cały schemat słowny czytamy: magnez reaguje z tlenem, powstaje tlenek magnezu.'
    focus: produkty
    state: { reakcja: magnez, etap: 2 }
  - title: Jeden substrat
    text: 'Inna reakcja: czerwony tlenek rtęci(II) ogrzewany w probówce. Substrat jest tylko jeden, więc po lewej stronie nie ma znaku „+”.'
    state: { reakcja: rtec, etap: 0 }
  - title: Warunek nad strzałką
    text: 'Litera $T$ nad strzałką oznacza ogrzewanie. To **warunek reakcji**, a nie substancja – dlatego nie dopisujemy go ze znakiem „+”.'
    focus: strzalka
    state: { reakcja: rtec, etap: 1 }
  - title: Dwa produkty
    text: 'Z jednego substratu powstają dwa produkty: rtęć i tlen. Plus po prawej stronie czytamy po prostu „i”.'
    state: { reakcja: rtec, etap: 2 }
parts:
  - id: substraty
    name: Substraty
    text: 'Drobiny, które są **przed przemianą**. W schemacie zapisujemy je po lewej stronie strzałki.'
  - id: strzalka
    name: Strzałka
    text: 'Czytamy ją „powstaje” albo „powstają”. Nad strzałką zapisujemy warunki reakcji (np. ogrzewanie $T$) albo katalizator.'
  - id: produkty
    name: Produkty
    text: 'Drobiny, które są **po przemianie**. W schemacie zapisujemy je po prawej stronie strzałki.'
```

Zobacz, jak z opowiadania o doświadczeniu powstaje precyzyjny schemat słowny:

1. **Spalanie magnezu w powietrzu:** srebrzysta wstążka magnezowa łączy się z tlenem z powietrza, tworząc biały proszek – tlenek magnezu.
   $$\text{magnez} + \text{tlen} \to \text{tlenek magnezu}$$
2. **Rozkład wody pod wpływem prądu elektrycznego (elektroliza):** przez wodę przepuszczamy prąd elektryczny, w wyniku czego woda rozpada się na dwa gazy – wodór i tlen.
   $$\text{woda} \xrightarrow{\text{prąd elektryczny}} \text{wodór} + \text{tlen}$$
3. **Ogrzewanie tlenku rtęci(II):** czerwony proszek ogrzewany w probówce rozkłada się na srebrzystą rtęć i gazowy tlen.
   $$\text{tlenek rtęci(II)} \xrightarrow{T} \text{rtęć} + \text{tlen}$$

Zwróć uwagę na napisy nad strzałką w dwóch ostatnich przykładach! **Prąd elektryczny**, **ogrzewanie** (symbol $T$) czy **światło** to **warunki przebiegu reakcji**, a nie substancje – dlatego nigdy nie wpisujemy ich ze znakiem plusa jako substratu, tylko umieszczamy nad strzałką.

```callout
kind: wskazowka
title: Jak nie pomylić substratów z produktami?
text: 'Użyj prostego skojarzenia alfabetycznego i znaczeniowego: **S** jak **S**tart i **S**ubstraty (zaczynamy od nich po lewej), **P** jak **P**rodukt z fabryki (gotowy wynik po prawej). Strzałka zawsze pokazuje kierunek czasu: od tego, co było **przed**, do tego, co powstało **po**.'
```

## Poćwicz zapisywanie schematów słownych

```reveal
title: Zadanie 1 – Spalanie siarki
prompt: 'Na łyżeczce do spalań zapalono żółtą siarkę i wsunięto ją do słoja wypełnionego tlenem. Siarka spaliła się niebieskim płomieniem, a w słoju powstał bezbarwny gaz o ostrym zapachu – tlenek siarki(IV). Wypisz substraty, produkty oraz zapisz schemat słowny tej reakcji.'
hint: 'Zastanów się, które dwie substancje były obecne na początku doświadczenia i zużywały się w trakcie spalania, a która substancja pojawiła się na końcu.'
answer: '**Substraty:** siarka, tlen. **Produkt:** tlenek siarki(IV). **Schemat słowny:** $\text{siarka} + \text{tlen} \to \text{tlenek siarki(IV)}$. Oznaki reakcji: wydzielenie światła (niebieski płomień) i ciepła oraz pojawienie się ostrego zapachu.'
```

```reveal
title: Zadanie 2 – Gdzie podział się tlen?
prompt: 'Uczennica zapisała opis rdzewienia żelaza w wilgotnym powietrzu w następujący sposób: $\text{żelazo} \to \text{rdza}$. Co ważnego pominęła w tym zapisie?'
hint: 'Czy żelazo może zardzewieć w próżni, całkowicie bez dostępu powietrza i wody?'
answer: 'Pominęła pozostałe substraty! Rdza nie powstaje z samego żelaza – potrzebne są również **tlen** i **woda** (wilgoć). Poprawniejszy schemat słowny brzmi: $\text{żelazo} + \text{tlen} + \text{woda} \to \text{rdza}$.'
```

```reveal
title: Zadanie 3 – Reakcja z jednym substratem
prompt: 'Biały cukier wsypany do probówki i mocno ogrzewany nad palnikiem najpierw topi się, a następnie czernieje, wydziela zapach karmelu i na chłodnych ściankach probówki osadzają się kropelki wody. Na dnie pozostaje czarny węgiel. Który etap jest zjawiskiem fizycznym, a który reakcją chemiczną? Zapisz schemat słowny reakcji.'
hint: 'Topnienie to zmiana stanu skupienia, natomiast rozkład cukru na węgiel i wodę daje zupełnie nowe substancje. Pamiętaj, gdzie zapisać ogrzewanie!'
answer: '**Topnienie cukru** to zjawisko fizyczne (zmienia się tylko stan skupienia). **Zwęglanie (rozkład termiczny)** to reakcja chemiczna. **Substrat:** cukier (sacharoza). **Produkty:** węgiel, woda. **Schemat słowny:** $\text{cukier} \xrightarrow{T} \text{węgiel} + \text{woda}$. Ogrzewanie ($T$) zapisujemy nad strzałką jako warunek reakcji.'
```

```flashcards
title: Słowniczek lekcji – kliknij kartę, aby sprawdzić
cards:
  - { front: 'Zjawisko fizyczne', back: 'Przemiana, w której zmienia się kształt, wygląd lub stan skupienia, ale **nie powstaje żadna nowa substancja** (np. topnienie lodu, rozpuszczanie soli).' }
  - { front: 'Reakcja chemiczna', back: 'Przemiana, w wyniku której z jednych substancji powstają **nowe substancje** o innych właściwościach (np. spalanie, rdzewienie).' }
  - { front: 'Substraty', back: 'Substancje wyjściowe biorące udział w reakcji chemicznej. W schemacie zapisujemy je po **lewej** stronie strzałki.' }
  - { front: 'Produkty', back: 'Nowe substancje powstające w wyniku reakcji chemicznej. W schemacie zapisujemy je po **prawej** stronie strzałki.' }
  - { front: 'Schemat słowny reakcji', back: 'Zapis przebiegu reakcji za pomocą pełnych nazw substancji w postaci: substraty $\to$ produkty.' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się – zjawisko fizyczne, reakcja i schemat słowny'
questions:
  - question: 'Która z poniższych przemian jest reakcją chemiczną, a NIE zjawiskiem fizycznym?'
    options:
      - text: 'Wrzenie wody w czajniku elektrycznym.'
        feedback: 'Para wodna to nadal woda – zmienił się tylko jej stan skupienia z ciekłego na gazowy.'
      - text: 'Rozpuszczenie łyżeczki miodu w ciepłej herbacie.'
        feedback: 'Cząsteczki składników miodu mieszają się z wodą, ale nie zamieniają się w nowe substancje.'
      - text: 'Spalenie kawałka papieru w płomieniu świecy.'
        correct: true
      - text: 'Zgniecenie aluminiowej puszki.'
        feedback: 'Puszka zmieniła kształt, ale nadal jest zbudowana z tego samego glinu.'
    explanation: 'Podczas spalania papieru powstają nowe substancje (m.in. tlenek węgla(IV), para wodna i popiół), których właściwości są zupełnie inne niż właściwości papieru.'
  - question: 'W reakcji zapisanej schematem $\text{węgiel} + \text{tlen} \to \text{tlenek węgla(IV)}$ substancjami będącymi substratami są:'
    options:
      - text: 'wyłącznie węgiel'
        feedback: 'Przed strzałką stoją dwie substancje – obie są substratami.'
      - text: 'węgiel i tlen'
        correct: true
      - text: 'tlenek węgla(IV)'
        feedback: 'Tlenek węgla(IV) stoi po prawej stronie strzałki – jest produktem tej reakcji.'
      - text: 'tlen i tlenek węgla(IV)'
        feedback: 'Substraty zapisujemy zawsze po lewej stronie strzałki.'
    explanation: 'Substraty to wszystkie substancje znajdujące się po lewej stronie strzałki, czyli węgiel i tlen. Tlenek węgla(IV) po prawej stronie jest produktem.'
  - question: 'Zaznacz wszystkie typowe oznaki przebiegu reakcji chemicznej.'
    multiple: true
    options:
      - text: 'Strącenie się osadu po zmieszaniu dwóch klarownych roztworów.'
        correct: true
      - text: 'Zmiana barwy substancji lub roztworu w wyniku powstania nowego związku.'
        correct: true
      - text: 'Przelanie wody ze szklanki do większego dzbanka.'
        feedback: 'Przelanie zmienia tylko kształt naczynia, nie jest żadną oznaką reakcji.'
      - text: 'Wydzielenie gazu oraz wyraźne nagrzanie się probówki.'
        correct: true
    explanation: 'Strącenie osadu, zmiana barwy, wydzielenie gazu oraz efekt cieplny lub świetlny to klasyczne oznaki świadczące o zachodzeniu reakcji chemicznej.'
  - question: 'W doświadczeniu przez wodę przepuszczono prąd elektryczny i otrzymano dwa gazy: wodór oraz tlen. Który zapis jest poprawnym schematem słownym tej reakcji?'
    options:
      - text: '$\text{woda} + \text{prąd elektryczny} \to \text{wodór} + \text{tlen}$'
        feedback: 'Prąd elektryczny nie jest substancją chemiczną, tylko warunkiem reakcji – zapisujemy go nad strzałką.'
      - text: '$\text{wodór} + \text{tlen} \to \text{woda}$'
        feedback: 'To reakcja odwrotna (powstawanie wody). W opisie wodę rozkładano, więc to woda jest substratem!'
      - text: '$\text{woda} \xrightarrow{\text{prąd elektryczny}} \text{wodór} + \text{tlen}$'
        correct: true
      - text: '$\text{woda} \to \text{wodór} + \text{tlen} + \text{prąd elektryczny}$'
        feedback: 'Prąd elektryczny nie jest produktem tej reakcji.'
    explanation: 'Substratem jest woda (po lewej), produktami są wodór i tlen (po prawej), a warunek przebiegu reakcji (prąd elektryczny) wpisujemy nad strzałką.'
  - question: 'Podczas otwierania butelki gazowanej wody mineralnej widać mnóstwo bąbelków. Dlaczego samo pojawienie się bąbelków w tej sytuacji NIE oznacza zajścia reakcji chemicznej?'
    options:
      - text: 'Ponieważ gaz jest bezbarwny, a w reakcji chemicznej musi być barwny.'
        feedback: 'Wiele gazów powstających w reakcjach (np. tlen, wodór, tlenek węgla(IV)) jest bezbarwnych.'
      - text: 'Ponieważ gaz był już wcześniej rozpuszczony w wodzie pod ciśnieniem – nie powstała żadna nowa substancja.'
        correct: true
      - text: 'Ponieważ woda nigdy nie bierze udziału w reakcjach chemicznych.'
        feedback: 'Woda bierze udział w bardzo wielu reakcjach chemicznych, np. w fotosyntezie czy elektrolizie.'
      - text: 'Ponieważ nie użyto probówki ani palnika.'
        feedback: 'Reakcje chemiczne zachodzą wszędzie wokół nas, także w kuchni i w organizmie, bez żadnego szkła laboratoryjnego.'
    explanation: 'Oznaki reakcji są cenną podpowiedzią, ale ostatecznym kryterium jest zawsze powstanie nowej substancji. W wodzie gazowanej tlenek węgla(IV) po prostu uchodzi z roztworu po spadku ciśnienia.'
```

## Podsumowanie

- **Zjawisko fizyczne** zmienia kształt, wygląd lub stan skupienia substancji, ale **nie tworzy nowej substancji** (np. topnienie lodu, łamanie kredy, rozpuszczanie cukru).
- **Reakcja chemiczna** prowadzi do powstania **nowych substancji** o innych właściwościach niż substancje początkowe (np. spalanie, rdzewienie, reakcja octu z sodą).
- O przebiegu reakcji chemicznej często informują jej **oznaki**: zmiana barwy, wydzielenie gazu, strącenie osadu, efekt cieplny lub świetlny oraz zmiana zapachu.
- W **schemacie słownym reakcji chemicznej** po lewej stronie strzałki zapisujemy nazwy **substratów**, a po prawej nazwy **produktów** ($\text{substraty} \to \text{produkty}$).
- Warunki potrzebne do zajścia reakcji (np. ogrzewanie $T$, światło, prąd elektryczny) nie są substancjami, więc zapisujemy je **nad strzałką**.
