---
title: "Wielcy chemicy i dwa oblicza odkryć: korzyści, zagrożenia i odpowiedzialność nauki"
requirements: ["XXII.2", "XXII.4"]
minutes: 45
status: szkic
goals:
  - 'ocenisz korzyści, nieprzewidziane skutki i dylematy etyczne czterech przełomowych historii chemii (Habera i Boscha, Skłodowskiej-Curie, Midgleya oraz Franklin),'
  - 'wyjaśnisz chemiczne podstawy syntezy amoniaku oraz mechanizm niszczenia warstwy ozonowej przez freony,'
  - 'zastosujesz pojęcia technologii podwójnego zastosowania, zasady ostrożności oraz rzetelności badawczej w ocenie osiągnięć nauki,'
  - 'zaplanujesz i przygotujesz prezentację lub esej etyczny o wybranym chemiku i odpowiedzialności naukowca.'
keywords: [etyka nauki, synteza Habera-Boscha, Maria Skłodowska-Curie, Thomas Midgley, freony CFC, Protokół Montrealski, Rosalind Franklin, zasada ostrożności]
---

## Czy cząsteczka może być „dobra” albo „zła”?

Wyobraź sobie jedno z najważniejszych równań chemicznych w dziejach ludzkości: połączenie azotu z powietrza i wodoru w amoniak. Dzięki temu równaniu dziś na świecie nie brakuje nawozów i żyje o **cztery miliardy ludzi więcej**, niż byłoby to możliwe bez niego. A teraz wyobraź sobie, że ten sam chemik, który opracował tę reakcję, kilka lat później osobiście stoi w okopach i otwiera zawory tysięcy butli z trującym chlorem.

Cząsteczki nie mają sumienia – atom azotu, chloru czy ołowiu zawsze zachowuje się ściśle według praw fizyki i chemii. O tym, czy wielkie odkrycie staje się ratunkiem dla ludzkości, czy źródłem tragedii, decydują **wybory ludzi, etyka nauki i zdolność przewidywania skutków ubocznych**. W tym projekcie przyjrzysz się czterem fascynującym biografiom chemików, a następnie przygotujesz własną prezentację lub esej etyczny o odpowiedzialności nauki.

## Kalendarium wielkich przełomów i dylematów etycznych

```timeline
title: 'Sto lat odkryć, które odmieniły świat – na dobre i na złe'
events:
  - year: 1898
    label: 'Polon i rad – Maria Skłodowska-Curie i Piotr Curie'
    text: 'Odkrycie dwóch nowych pierwiastków promieniotwórczych daje początek radioterapii nowotworów. Odkrywcy świadomie rezygnują z patentu na metodę otrzymywania radu dla dobra wspólnego.'
  - year: 1909
    label: 'Laboratoryjna synteza amoniaku – Fritz Haber'
    text: 'Haber przełamuje potrójne wiązanie w cząsteczce $\text{N}_2$. Cztery lata później Carl Bosch przenosi reakcję do przemysłu – ludzkość zyskuje „chleb z powietrza”.'
  - year: 1915
    label: 'Atak chlorem pod Ypres i „Małe Curie” na froncie'
    text: 'Podczas I wojny światowej Haber nadzoruje pierwszy wielki atak bronią chemiczną ($\text{Cl}_2$). W tym samym czasie Maria Skłodowska-Curie wysyła na front mobilne ambulanse rentgenowskie ratujące rannych.'
  - year: 1921
    label: 'Czteroetylek ołowiu i freony – Thomas Midgley Jr.'
    text: 'W 1921 r. Midgley wprowadza przeciwstukowy dodatek ołowiu do benzyny, a w 1928 r. nietoksyczne freony (CFC) do lodówek – dwa inżynierskie hity, które po dekadach wywołują globalne kryzysy.'
  - year: 1952
    label: 'Fotografia 51 DNA – Rosalind Franklin i Raymond Gosling'
    text: 'Kluczowe zdjęcie dyfrakcyjne ujawnia strukturę podwójnej helisy DNA. Wykorzystanie wyników Franklin bez jej pełnej wiedzy staje się słynną lekcją etyki współautorstwa w nauce.'
  - year: 1987
    label: 'Protokół Montrealski – świat reaguje na naukę'
    text: 'Państwa świata zobowiązują się stopniowo ograniczyć i wycofać produkcję freonów niszczących stratosferyczny ozon. Warstwa ozonowa zaczyna się powoli odbudowywać – dowód, że odpowiedzialna nauka i polityka działają!'
```

## Cztery historie, cztery lekcje etyki nauki

### 1. Fritz Haber i Carl Bosch – „chleb z powietrza” i chmura chloru

```scene
model: chemia/bilans-i-masa-reakcji
title: 'Przypomnij sobie w obrazie: równanie, o które toczy się ta historia'
caption: 'Ustaw współczynniki przyciskami + i −. Waga porównuje masę atomów po obu stronach; modele drobin są umowne. Warunków reakcji (temperatura, ciśnienie, katalizator) scena nie pokazuje.'
height: 460
params: { widok: bilans, reakcja: amoniak }
steps:
  - title: Azot i wodór
    text: 'Cząsteczka azotu $\text{N}_2$ z powietrza, cząsteczka wodoru $\text{H}_2$ i produkt – amoniak $\text{NH}_3$. Z samymi jedynkami atomy się nie zgadzają.'
    state: { k1: 1, k2: 1, k3: 1, k4: 1 }
    focus: licznik
  - title: Twoja kolej
    text: 'Dobierz współczynniki tak, żeby waga stanęła poziomo. Ile cząsteczek wodoru potrzeba na jedną cząsteczkę azotu?'
    state: { k1: 1, k2: 1, k3: 1, k4: 1 }
    focus: wspolczynnik
  - title: Sprawdź
    text: 'Jedna cząsteczka azotu i trzy cząsteczki wodoru dają dwie cząsteczki amoniaku: 2 atomy N i 6 atomów H po każdej stronie.'
    state: { k1: 1, k2: 3, k3: 2, k4: 1 }
    focus: rownanie
  - title: Cztery cząsteczki stają się dwiema
    text: 'Po lewej są 4 cząsteczki gazu, po prawej 2. Zapamiętaj tę obserwację – za chwilę wyjaśni, po co w reaktorze ogromne ciśnienie.'
    state: { k1: 1, k2: 3, k3: 2, k4: 1 }
parts:
  - id: rownanie
    name: Równanie reakcji
    text: 'Synteza amoniaku z azotu i wodoru.'
  - id: wspolczynnik
    name: Współczynniki
    text: 'Liczby cząsteczek każdej substancji.'
  - id: substraty
    name: Substraty
    text: 'Azot $\text{N}_2$ i wodór $\text{H}_2$.'
  - id: produkty
    name: Produkt
    text: 'Amoniak $\text{NH}_3$ – surowiec do nawozów azotowych.'
  - id: waga
    name: Waga
    text: 'Staje poziomo, gdy po obu stronach jest tyle samo atomów każdego pierwiastka.'
  - id: licznik
    name: Licznik atomów
    text: 'Atomy azotu i wodoru po lewej i po prawej stronie.'
```

**Głębokie „dlaczego?” chemiczne:** Powietrze składa się aż w $78\%$ z azotu ($\text{N}_2$), a azot jest absolutnie niezbędny do budowy białek i DNA każdej rośliny. Dlaczego więc jeszcze na przełomie XIX i XX wieku światu groziła katastrofalna klęska głodu z braku nawozów? Ponieważ dwa atomy w cząsteczce $\text{N}_2$ spaja niezwykle silne **wiązanie potrójne ($\text{N}\equiv\text{N}$)**! Rośliny nie potrafią go same rozerwać.

Niemiecki chemik **Fritz Haber** (w laboratorium, 1909 r.) oraz inżynier chemik **Carl Bosch** (w skali wielkoprzemysłowej, 1913 r.) dokonali przełomu: w wysokiej temperaturze (ok. $400$–$500^\circ\text{C}$), pod ogromnym ciśnieniem (ok. $15$–$25\text{ MPa}$, czyli $150$–$250\text{ atm}$) i z użyciem katalizatora żelazowego połączyli azot z powietrza z wodorem w amoniak:

$$
\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3
$$

Katalizator żelazowy obniża ogromną barierę energii aktywacji potrzebną do rozerwania wiązania $\text{N}\equiv\text{N}$, wysokie ciśnienie sprzyja powstawaniu mniejszej liczby cząsteczek gazu ($4\text{ cząsteczki} \to 2\text{ cząsteczki}$), a podwyższona temperatura zapewnia odpowiednią szybkość reakcji.

- **Jasne oblicze:** Z amoniaku powstają nawozy azotowe, dzięki którym współczesne rolnictwo wyżywia niemal **połowę populacji Ziemi** (ok. $4$ miliardy ludzi!). Obaj naukowcy otrzymali za to Nagrody Nobla (Haber w 1918 r., Bosch w 1931 r.).
- **Ciemne oblicze:** Z tego samego amoniaku łatwo produkuje się kwas azotowy(V) i materiały wybuchowe (co pozwoliło Niemcom prowadzić I wojnę światową znacznie dłużej). Co więcej, Fritz Haber osobiście opracował i 22 kwietnia 1915 r. nadzorował pod belgijskim Ypres pierwszy masowy atak gazowy chlorem ($\text{Cl}_2$), argumentując, że broń chemiczna „szybciej zakończy wojnę”. Jego żona – pierwsza kobieta z doktoratem z chemii na Uniwersytecie Wrocławskim, **Clara Immerwahr** – stanowczo sprzeciwiała się pracy nad bronią chemiczną i 10 dni po ataku odebrała sobie życie. Po I wojnie światowej w instytucie Habera opracowano cyjanowodorowy środek owadobójczy (Cyklon A), którego późniejsza przemysłowa modyfikacja (Cyklon B – dostarczany w czasie II wojny światowej przez firmę Degesch do obozów zagłady już bez substancji ostrzegawczo-zapachowej) została użyta przez nazistów do masowej zagłady ludzi. Sam Haber (z powodu żydowskiego pochodzenia) w 1933 r. został zmuszony przez reżim nazistowski do rezygnacji i ucieczki z Niemiec.
- **Współczesny bilans ekologiczny:** Nawet pokojowe nawozy mają swoją cenę: ich nadmiar spływający z pól wywołuje zakwity sinic i martwe strefy w morzach (np. w Bałtyku), a przemysłowa produkcja wodoru z metanu odpowiada za ok. $1$–$2\%$ globalnych emisji $\text{CO}_2$.

### 2. Maria Skłodowska-Curie – nauka jako dobro wspólne

Polska fizyczka i chemiczka **Maria Skłodowska-Curie** (jedyna osoba w historii uhonorowana Nagrodami Nobla w dwóch różnych naukach przyrodniczych: z fizyki w 1903 r. i z chemii w 1911 r.) odkryła wraz z Piotrem Curie **polon ($\text{Po}$)** i **rad ($\text{Ra}$)** oraz ukuła termin **promieniotwórczość**. Przez cztery lata w prymitywnej szopie przerobili ręcznie kilka ton rudy uranowej, aby wyizolować zaledwie ułamek grama czystej soli radu.

- **Etyczny wzór bezinteresowności:** Państwo Curie mogli opatentować swoją metodę oczyszczania radu – jeden gram kosztował wówczas fortunę! Podjęli jednak świadomą decyzję: **nie złożyli patentu**, publikując każdy szczegół procesu za darmo, ponieważ uznali, że odkrycia ratujące zdrowie (wkrótce narodziła się radioterapia nowotworów) należą do całej ludzkości.
- **Służba życiu podczas wojny:** W przeciwieństwie do Habera, Maria Skłodowska-Curie podczas I wojny światowej zorganizowała flotę ok. 20 mobilnych ambulansów rentgenowskich (zwanych **„Małymi Curie”**) i ok. 200 pracowni RTG przy szpitalach polowych. Sama zdobyła prawo jazdy, szkoliła personel i prześwietlała rannych, pomagając chirurgom dokładnie lokalizować odłamki bez niepotrzebnych amputacji.
- **Druga strona medalu i lekcja bezpieczeństwa:** Na początku XX wieku nie znano jeszcze biologicznych skutków promieniowania jonizującego – rad zachwycał blaskiem i dodawano go nawet do kremów, toników oraz farb na tarcze zegarków (co doprowadziło do tragedii tzw. „radowych dziewczyn” malujących wskazówki i oblizujących pędzelki). Sama uczona zmarła w 1934 r. z powodu ciężkiego uszkodzenia szpiku (anemii aplastycznej) wywołanego wieloletnim kontaktem z promieniowaniem. **Lekcja:** brak natychmiastowego bólu nie oznacza, że nowa technologia jest bezpieczna!

### 3. Thomas Midgley Jr. – genialny inżynier, dwa kryzysy i zasada ostrożności

Amerykański chemik i inżynier **Thomas Midgley Jr.** nie był „szalonym złoczyńcą” – wręcz przeciwnie, rozwiązał dwa bardzo poważne problemy techniczne lat 20. XX wieku!
1. **Czteroetylek ołowiu ($\text{Pb(C}_2\text{H}_5)_4$, 1921 r.):** Pierwsze silniki samochodowe dręczyło groźne spalanie stukowe. Midgley odkrył, że niewielki dodatek związku ołowiu radykalnie podnosi **liczbę oktanową** benzyny (co znasz z rozdziału o paliwach!). Choć przeciwstukowo działał również zwykły etanol, nie dało się go objąć wyłącznym patentem ani uzyskać tak dużego wzrostu liczby oktanowej przy minimalnej domieszce – wybrano więc patentowalny związek ołowiu. Skutek? Przez kilkadziesiąt lat z rur wydechowych trafiły do atmosfery i gleby miliony ton neurotoksycznego ołowiu, uszkadzającego układ nerwowy dzieci na całym świecie. Dopiero wieloletnia, samotna walka geochemika **Claira Pattersona** udowodniła skalę skażenia i doprowadziła do wycofania benzyny ołowiowej!
2. **Freony (CFC, np. dichlorodifluorometan $\text{CCl}_2\text{F}_2$, 1928 r.):** W latach 20. domowe lodówki działały na trujący amoniak lub dwutlenek siarki – jeden wyciek mógł zabić całą rodzinę. Midgley opracował freony: gazy niepalne, bezwonne i całkowicie nietoksyczne dla człowieka. Na prezentacji nawet głęboko wdychał freon i gasił nim świecę!

**Głębokie „dlaczego?” – pułapka chemicznej trwałości:** To, co wydawało się największą zaletą freonów – ich wyjątkowo silne wiązania $\text{C}-\text{F}$ i $\text{C}-\text{Cl}$ sprawiające, że z niczym nie reagują – okazało się globalną pułapką! Ponieważ cząsteczki freonów nie ulegały rozkładowi przy powierzchni Ziemi, przez lata wznosiły się aż do **stratosfery** ($15$–$35\text{ km}$ nad Ziemią). Tam wysokoenergetyczne promieniowanie ultrafioletowe (UV) rozbijało wiązanie $\text{C}-\text{Cl}$, uwalniając skrajnie reaktywny atom (rodnik) chloru ($\text{Cl}\cdot$). Ponieważ w stratosferze UV rozbija także część cząsteczek tlenu i ozonu, dostarczając wolnych atomów tlenu ($\text{O}$), atom chloru uruchamiał niszczycielski cykl katalityczny:

$$
\text{Cl}\cdot + \text{O}_3 \to \text{ClO}\cdot + \text{O}_2
$$

$$
\text{ClO}\cdot + \text{O} \to \text{Cl}\cdot + \text{O}_2
$$

Zauważ, że atom chloru **wraca na końcu niezmieniony**! Jeden jedyny atom chloru z cząsteczki freonu potrafi zniszczyć **dziesiątki tysięcy cząsteczek ozonu**, otwierając (szczególnie w specyficznych warunkach zimowo-wiosennych nad Antarktydą) **dziurę ozonową**! Po odkryciu tego mechanizmu przez Mario Molinę, F. Sherwooda Rowlanda i Paula Crutzena (Nobel 1995) świat podpisał w 1987 r. **Protokół Montrealski**, w którym państwa zobowiązały się stopniowo ograniczyć i wycofać produkcję CFC. Dziura ozonowa stopniowo się zabliźnia, co jest jednym z największych triumfów nauki i dyplomacji środowiskowej.

```callout
kind: ciekawostka
title: 'Clair Patterson – naukowiec, który zmierzył wiek Ziemi i usunął ołów z benzyny'
text: 'W latach 50. XX wieku młody geochemik Clair Patterson próbował wyznaczyć dokładny wiek Ziemi na podstawie rozpadu uranu w ołów w meteorytach. Nie potrafił jednak oczyścić próbek – ołów był dosłownie wszędzie! Po zbudowaniu ultraczystego laboratorium obliczył wiek Ziemi ($4{,}55\text{ mld lat}$), a przy okazji odkrył szokującą prawdę: w powietrzu, oceanach i ludzkich kościach znajduje się kilkaset razy więcej ołowiu niż przed wprowadzeniem benzyny z czteroetylkiem ołowiu Midgleya. Mimo potężnej presji koncernów paliwowych Patterson przez 20 lat walczył o prawdę – i doprowadził do wycofania benzyny ołowiowej na świecie!'
```

### 4. Rosalind Franklin – „Fotografia 51” i etyka wewnątrz zespołu naukowego

Etyka nauki nie dotyczy tylko wojen i ekologii – zaczyna się codziennie w samym laboratorium, przy podziale zasług za wyniki badań. Brytyjska chemiczka fizyczna **Rosalind Franklin** była mistrzynią **dyfrakcji promieniowania rentgenowskiego** – metody pozwalającej odczytywać dokładny kształt cząsteczek z tego, jak uginają promienie X.

W 1952 r. w King’s College w Londynie Franklin wraz ze swoim doktorantem Raymondem Goslingiem wykonała słynną **Fotografię 51** uwodnionej formy DNA. Charakterystyczny wzór w kształcie litery **X** jednoznacznie dowodził, że cząsteczka DNA ma kształt **podwójnej helisy**, a jej grupy fosforanowe leżą na zewnątrz. Niestety współpracownik z tego samego zespołu badawczego, Maurice Wilkins, pokazał to zdjęcie Jamesowi Watsonowi bez wiedzy i zgody Franklin, a ponadto Watson i Francis Crick otrzymali (za pośrednictwem członka komisji doradczej) raport z jej nieopublikowanymi obliczeniami krystalograficznymi. W 1953 r. opublikowali słynny model podwójnej helisy, a w 1962 r. wraz z Wilkinsem otrzymali Nagrodę Nobla (Franklin zmarła przedwcześnie w 1958 r. w wieku 37 lat, a Nagrody Nobla nie przyznaje się pośmiertnie – jednak przez dekady po odkryciu w podręcznikach pomniejszano jej decydujący wkład!).

Historia Rosalind Franklin przypomina, jak fundamentalne w nauce są **uczciwe współautorstwo, zgoda na wykorzystanie cudzych danych, rzetelne cytowanie źródeł i równe traktowanie naukowców niezależnie od płci**.

```callout
kind: definicja
title: 'Dwa kluczowe pojęcia etyki badań naukowych'
text: '**Technologia podwójnego zastosowania (ang. *dual-use*)** to odkrycie lub metoda naukowa, które można wykorzystać zarówno do celów pokojowych i ratujących życie, jak i do celów militarnych lub szkodliwych (klasyczny przykład: synteza amoniaku $\to$ nawozy i materiały wybuchowe; promieniotwórczość $\to$ radioterapia i broń jądrowa). **Zasada ostrożności** mówi, że zanim nowa substancja lub technologia trafi do masowego użycia w środowisku, należy rzetelnie zbadać jej długofalowe skutki – brak dowodu na szkodliwość w krótkim teście nie jest jeszcze dowodem bezpieczeństwa!'
```

## Zestawienie czterech studiów przypadków

| Postać / zespół | Kluczowe odkrycie | Wielkie korzyści | Zagrożenia lub dylemat etyczny | Lekcja dla współczesnej nauki |
| :--- | :--- | :--- | :--- | :--- |
| **Fritz Haber i Carl Bosch** | Synteza amoniaku ($\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$) | Nawozy azotowe żywiące ok. połowy ludzkości. | Broń chemiczna ($\text{Cl}_2$ pod Ypres), materiały wybuchowe, współcześnie eutrofizacja i emisje $\text{CO}_2$. | Problem *dual-use* i osobista odpowiedzialność moralna badacza. |
| **Maria Skłodowska-Curie** | Polon, rad, promieniotwórczość | Radioterapia nowotworów, ambulanse RTG „Małe Curie”, otwarty dostęp bez patentu. | Nieznana początkowo toksyczność promieniowania jonizującego (przewlekłe uszkodzenia szpiku, nowotwory). | Nauka jako dobro wspólne oraz konieczność badania bezpieczeństwa (BHP). |
| **Thomas Midgley Jr.** | Czteroetylek ołowiu i freony (CFC) | Koniec spalania stukowego w silnikach; bezpieczne, niepalne lodówki. | Globalne zatrucie ołowiem i katalityczne niszczenie warstwy ozonowej w stratosferze. | **Zasada ostrożności** i globalna współpraca (sukces Protokołu Montrealskiego). |
| **Rosalind Franklin** | Dyfrakcja rentgenowska DNA („Fotografia 51”) | Kluczowy dowód eksperymentalny na strukturę podwójnej helisy DNA. | Wykorzystanie nieopublikowanych danych bez pełnej zgody i wieloletnie pomijanie autorstwa. | Uczciwość w zespołach naukowych, poszanowanie autorstwa i równość szans. |

## Przewodnik projektu: przygotuj prezentację lub esej etyczny

```steps
title: Jak przygotować własną prezentację lub esej etyczny w 5 krokach?
steps:
  - icon: 1
    title: 'Wybierz bohatera i zagadnienie etyczne'
    text: 'Możesz pogłębić jedną z czterech historii z tej lekcji albo wybrać inną postać z dziejów chemii i biochemii – np. **Alfreda Nobla** (dynamit i fundacja Nagrody Nobla), **Claira Pattersona** (walka z ołowiem w benzynie), **Katalin Karikó** (modyfikacja mRNA i wytrwałość w nauce) lub **Jennifer Doudnę i Emmanuelle Charpentier** (edycja genów CRISPR i jej granice etyczne).'
  - icon: 2
    title: 'Wytłumacz chemię zrozumiałym językiem'
    text: 'Każda dobra prezentacja lub esej z chemii musi najpierw jasno wyjaśnić **mechanizm naukowy**: jaka cząsteczka, reakcja lub metoda była sercem odkrycia (np. wiązanie potrójne w $\text{N}_2$, rodnik $\text{Cl}\cdot$ i ozon $\text{O}_3$, obraz dyfrakcyjny DNA).'
  - icon: 3
    title: 'Zrób uczciwy bilans „dwóch stron medalu”'
    text: 'Wypisz osobno **realne korzyści dla ludzkości** oraz **zagrożenia, skutki nieprzewidziane lub nadużycia**. Unikaj czarno-białych ocen – pokaż kontekst historyczny (co naukowcy wiedzieli wtedy, a czego jeszcze nie mogli wiedzieć).'
  - icon: 4
    title: 'Sformułuj własną ocenę etyczną z uzasadnieniem'
    text: 'Odpowiedz na konkretne pytanie problemowe, np.: *„Czy badacz odpowiada moralnie za to, jak rządy lub korporacje wykorzystają jego odkrycie?”* albo *„Kiedy technologia powinna poczekać na dłuższe testy bezpieczeństwa?”*. Odwołaj się do zasady ostrożności, pojęcia *dual-use* lub rzetelności badawczej.'
  - icon: 5
    title: 'Zadbaj o źródła i pytanie otwierające dyskusję w klasie'
    text: 'Dodaj minimum 3 sprawdzone źródła (np. oficjalne biografie ze strony *NobelPrize.org*, artykuły naukowe, encyklopedie akademickie) i zakończ wystąpienie (5–7 minut) lub esej jednym mocnym **pytaniem etycznym do klasy**.'
done: 'Masz kompletny plan projektu – czas stworzyć prezentację, która pobudzi klasę do myślenia!'
```

### Kryteria oceny prezentacji lub eseju etycznego

| Kryterium | Na co zwrócić uwagę? | Wskazówka na najwyższy poziom |
| :--- | :--- | :--- |
| **Poprawność chemiczna** | Rzetelne opisanie odkrycia, wzoru, reakcji lub metody badawczej. | Pokaż jasno związek między budową cząsteczki a jej skutkami (np. trwałość $\text{C}-\text{F}$/$\text{C}-\text{Cl}$ w CFC). |
| **Bilans korzyści i zagrożeń** | Uczciwe przedstawienie obu stron medalu oraz kontekstu epoki. | Odróżnij zamierzone nadużycie (np. broń chemiczna) od skutku nieprzewidzianego (np. dziura ozonowa). |
| **Refleksja etyczna** | Jasne, uargumentowane stanowisko z odwołaniem do zasad etyki nauki. | Zastosuj pojęcia *dual-use*, zasady ostrożności, otwartej nauki lub rzetelności współautorstwa. |
| **Źródła i forma przekazu** | Przejrzysta struktura, podana bibliografia (min. 3 źródła) i angażujące pytanie końcowe. | Zakończ dylematem z naszego XXI wieku (np. nowe polimery, PFAS, AI w projektowaniu cząsteczek). |

## Ćwiczenia do refleksji

```match
title: 'Połącz postać historyczną z właściwym zagadnieniem etycznym i chemicznym'
task: 'Dopasuj lewą kolumnę do pasującego opisu po prawej.'
pairs:
  - { left: 'Fritz Haber i Carl Bosch', right: 'Synteza $\text{NH}_3$ żywiąca połowę świata kontra użycie chloru jako broni chemicznej' }
  - { left: 'Maria Skłodowska-Curie', right: 'Rezygnacja z patentu na rad i mobilne pracownie RTG dla dobra wspólnego' }
  - { left: 'Thomas Midgley Jr.', right: 'Czteroetylek ołowiu i freony – rozwiązanie inżynierskie, które wywołało globalne kryzysy' }
  - { left: 'Rosalind Franklin', right: 'Fotografia 51 DNA i spór o uczciwe uznanie autorstwa danych badawczych' }
  - { left: 'Protokół Montrealski (1987)', right: 'Stopniowe wycofanie produkcji CFC prowadzące do odbudowy warstwy ozonowej' }
```

```reveal
title: 'Zadanie 1: Technologia podwójnego zastosowania w praktyce'
prompt: 'Wyjaśnij na przykładzie syntezy amoniaku metodą Habera-Boscha ($\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$), czym jest technologia podwójnego zastosowania (*dual-use*) oraz jaką kluczową trudność chemiczną w cząsteczce azotu udało się pokonać w tym procesie.'
hint: 'Pomyśl o rodzaju wiązania między atomami w $\text{N}_2$ oraz o tym, co produkuje się z amoniaku dla rolnictwa, a co dla przemysłu zbrojeniowego.'
answer: 'Cząsteczka azotu $\text{N}_2$ zawiera bardzo trwałe **wiązanie potrójne** ($\text{N}\equiv\text{N}$), którego rośliny nie potrafią rozrywać – Haber i Bosch pokonali tę barierę za pomocą wysokiej temperatury, ciśnienia i katalizatora żelazowego. Jest to klasyczny przykład technologii **podwójnego zastosowania (*dual-use*)**: ten sam produkt ($\text{NH}_3$) pozwala wytwarzać nawozy azotowe ratujące miliardy ludzi przed głodem, ale również kwas azotowy(V) niezbędny do produkcji materiałów wybuchowych w czasie wojny.'
```

```reveal
title: 'Zadanie 2: Dlaczego zaleta freonów okazała się ich największą wadą?'
prompt: 'W 1928 roku freony (np. $\text{CCl}_2\text{F}_2$) okrzyknięto genialnymi gazami chłodniczymi, ponieważ były niezwykle trwałe chemicznie i nie reagowały ani w lodówce, ani w organizmie człowieka. Wyjaśnij w 3–4 zdaniach, dlaczego właśnie ta trwałość stała się przyczyną katastrofy ekologicznej w stratosferze oraz jak zasada ostrożności pomaga unikać podobnych błędów.'
hint: 'Prześledź drogę niezniszczonej cząsteczki freonu od powierzchni Ziemi aż do stratosfery, gdzie działa silne promieniowanie UV.'
answer: 'Ponieważ freony są skrajnie trwałe w dolnych warstwach atmosfery (troposferze), nie ulegają rozkładowi w pobliżu Ziemi i powoli docierają aż do **stratosfery**. Tam silne promieniowanie ultrafioletowe (UV) rozrywa wiązanie $\text{C}-\text{Cl}$, uwalniając atomy chloru ($\text{Cl}\cdot$), które w cyklu katalitycznym niszczą dziesiątki tysięcy cząsteczek ochronnego ozonu ($\text{O}_3$). **Zasada ostrożności** uczy nas, że przed masowym wprowadzeniem nowej, bardzo trwałej substancji do środowiska trzeba badać nie tylko jej natychmiastową toksyczność dla człowieka, ale także jej los w globalnych obiegach przyrody.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: wielcy chemicy i etyka odkryć'
questions:
  - question: 'Dlaczego synteza amoniaku ($\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$) stanowi jeden z najsłynniejszych dylematów etycznych XX wieku?'
    options:
      - text: 'Umożliwiła produkcję nawozów żywiących dziś niemal połowę ludzkości, ale jednocześnie posłużyła do wytwarzania materiałów wybuchowych, a Fritz Haber osobiście rozwinął użycie broni chemicznej podczas I wojny światowej.'
        correct: true
      - text: 'Ponieważ amoniak jest całkowicie bezużyteczny w rolnictwie i służył wyłącznie jako gaz bojowy pod Ypres.'
        feedback: 'Wręcz przeciwnie – nawozy azotowe z amoniaku są filarem światowej produkcji żywności, a gazem użytym pod Ypres był chlor ($\text{Cl}_2$).'
      - text: 'Ponieważ w reakcji tej powstają substancje radioaktywne zagrażające warstwie ozonowej.'
        feedback: 'Synteza amoniaku to zwykła reakcja chemiczna azotu i wodoru bez udziału pierwiastków promieniotwórczych.'
    explanation: 'Historia Habera i Boscha pokazuje w najczystszej postaci podwójne oblicze rozwoju technicznego i osobistej odpowiedzialności naukowca.'
  - question: 'Jaki wyjątkowy wybór etyczny podjęli Maria Skłodowska-Curie i Piotr Curie po opracowaniu metody wydzielania czystego radu?'
    options:
      - text: 'Świadomie zrezygnowali z opatentowania technologii i udostępnili wyniki bezpłatnie, uznając naukę i medycynę za dobro wspólne ludzkości.'
        correct: true
      - text: 'Utajnili całkowicie metodę otrzymywania radu, aby nikt inny nie mógł go badać w medycynie.'
        feedback: 'Państwo Curie postąpili dokładnie odwrotnie – opublikowali szczegóły procesu, aby szpitale i laboratoria na całym świecie mogły rozwijać leczenie nowotworów.'
      - text: 'Opatentowali rad wyłącznie na potrzeby przemysłu paliwowego.'
        feedback: 'Nie złożyli żadnego patentu na swoją metodę wyodrębniania radu.'
    explanation: 'Postawa Marii Skłodowskiej-Curie do dziś pozostaje symbolem otwartej nauki i służby społecznej.'
  - question: 'Co bezpośrednio niszczy stratosferyczną warstwę ozonową po przedostaniu się freonów (CFC) na wysokość kilkudziesięciu kilometrów?'
    options:
      - text: 'Atomy (rodniki) chloru uwalniane z freonów pod wpływem promieniowania UV, które katalitycznie rozkładają dziesiątki tysięcy cząsteczek $\text{O}_3$.'
        correct: true
      - text: 'Atomy ołowiu uwalniane z cząsteczek freonów w niskiej temperaturze.'
        feedback: 'Freony (CFC) zawierają węgiel, fluor i chlor – ołów pochodził z innego wynalazku Midgleya, czyli czteroetylku ołowiu w benzynie.'
      - text: 'Bezpośrednie spalanie freonów w tlenie w dolnej atmosferze.'
        feedback: 'Freony są niepalne i bardzo trwałe przy powierzchni Ziemi – właśnie dlatego zdołały dolecieć aż do stratosfery.'
    explanation: 'Kataliza rodnikowa sprawia, że pojedynczy atom chloru odtwarza się po każdym rozkładzie cząsteczki $\text{O}_3$, a globalny zakaz CFC (Protokół Montrealski) zatrzymał ten proces.'
  - question: 'Jakiej kluczowej zasady etyki badań naukowych dotyczy historia Rosalind Franklin i „Fotografii 51”?'
    options:
      - text: 'Uczciwego uznawania współautorstwa, poszanowania własności danych badawczych oraz równego traktowania badaczy i badaczek w zespołach naukowych.'
        correct: true
      - text: 'Zakazu używania promieniowania rentgenowskiego w badaniach biologicznych.'
        feedback: 'Dyfrakcja promieniowania X jest jedną z najważniejszych, całkowicie legalnych i bezpiecznych metod badania struktury białek i kwasów nukleinowych.'
      - text: 'Konieczności tajnego przekazywania nieopublikowanych zdjęć konkurencyjnym laboratoriom bez wiedzy autora.'
        feedback: 'Właśnie brak zgody autorki i pominięcie jej wkładu stanowiły poważne naruszenie etyki naukowej!'
    explanation: 'Nauka opiera się na zaufaniu – kradzież lub nieuczciwe wykorzystanie cudzych danych bez zgody i należytego uznania podważa same fundamenty pracy badawczej.'
```

## Podsumowanie

- **Fritz Haber i Carl Bosch** przełamali wiązanie potrójne w $\text{N}_2$ ($\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$), ratując przed głodem miliardy ludzi, lecz wojenna działalność Habera przy broni chemicznej stała się przestrogą przed brakiem moralnych granic nauki.
- **Maria Skłodowska-Curie** pokazała siłę nauki jako **dobra wspólnego** (brak patentu na rad, ambulanse RTG „Małe Curie”), a jednocześnie wczesna historia promieniotwórczości przypomniała o konieczności rygorystycznych badań bezpieczeństwa.
- **Thomas Midgley Jr.** dowiódł, że nawet rozwiązania ratujące ludzi tu i teraz (benzyna bez stuków, nietoksyczne chłodziwa CFC) mogą po dekadach wywołać globalne kryzysy – odpowiedzią nauki są **zasada ostrożności** i umowy międzynarodowe takie jak **Protokół Montrealski**.
- **Rosalind Franklin** przypomina, że etyka w nauce to także **uczciwość wobec współpracowników**, poszanowanie autorstwa i równe szanse w laboratoriach.
- Rzetelny esej lub prezentacja etyczna zawsze łączy **zrozumienie chemii odkrycia**, **dwustronny bilans korzyści i zagrożeń** oraz **dobrze uargumentowane stanowisko** oparte na wiarygodnych źródłach.
