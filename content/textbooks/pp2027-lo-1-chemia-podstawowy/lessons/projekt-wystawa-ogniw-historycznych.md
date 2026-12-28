---
title: "Projekt: interaktywny model ogniwa Volty i historia ogniw"
requirements: ["III.7", "S1.4"]
minutes: 45
status: szkic
goals:
  - 'zaprojektujesz i zespołowo wykonasz interaktywny model wystawowy ogniwa (stosu) Volty, demonstrujący budowę, przepływ elektronów i jonów oraz wytwarzanie napięcia,'
  - 'porównasz budowę, elektrody, elektrolity, procesy elektrodowe oraz zalety i ograniczenia kluczowych historycznych i współczesnych ogniw galwanicznych,'
  - 'wyjaśnisz różnicę między ogniwem pierwotnym (jednorazowym) a wtórnym (akumulatorem ładowalnym),'
  - 'zaprezentujesz stanowisko wystawowe z zachowaniem precyzji naukowej, zasad BHP oraz świadomości ekologicznej dotyczącej recyklingu baterii.'
keywords: [stos Volty, ogniwo Daniella, ogniwo Leclanchégo, bateria cynkowo-węglowa, akumulator ołowiowo-kwasowy, ogniwo litowo-jonowe, klucz elektrolityczny, depolaryzator, ogniwo pierwotne, ogniwo wtórne]
---

## Od mokrego kartonu do smartfona w kieszeni

Gdy w marcu 1800 roku Alessandro Volta wysłał do londyńskiego Towarzystwa Królewskiego list z opisem swojego „stosu” z naprzemiennych krążków cynku, miedzi i mokrego kartonu, świat nauki zatrzymał się z wrażenia. Po raz pierwszy ludzkość zyskała **stałe, ciągłe źródło prądu elektrycznego**! Już kilka tygodni później za pomocą stosu Volty rozłożono wodę na wodór i tlen, a wkrótce potem odkryto nieznane dotąd metale – sód, potas, wapń i magnez.

W tym projekcie edukacyjnym wcielisz się ze swoim zespołem w twórców wystawy w centrum nauki. Waszym zadaniem będzie zbudowanie **interaktywnego modelu stosu Volty** oraz przygotowanie porównania ogniw, które na przestrzeni ponad 200 lat zmieniły cywilizację – od stosu Volty, ogniwa Daniella i baterii Leclanchégo po akumulatory samochodowe i litowo-jonowe. Taka synteza porządkuje cały dział elektrochemii i uczy świadomego wyboru oraz recyklingu źródeł energii.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Projekt opiera się na działaniu pojedynczego ogniwa galwanicznego, szeregu elektrochemicznym i reakcjach redoks. Otwórz kartę, jeśli chcesz odświeżyć te pojęcia.'
tabs:
  - label: 'Budowa i działanie ogniwa Volty'
    text: 'W ogniwie Volty bardziej aktywny cynk jest anodą (`-`, utlenianie $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$), mniej aktywna miedź katodą (`+`, redukcja $2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$), a prąd tworzą elektrony w przewodzie i jony w elektrolicie.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/laboratorium-ogniwo-volty
    linkLabel: 'Wróć do laboratorium o ogniwie Volty'
  - label: 'Szereg elektrochemiczny metali'
    text: 'Szereg elektrochemiczny porządkuje metale według ich zdolności do oddawania elektronów. Im większa odległość dwóch metali w szeregu, tym wyższe napięcie daje ich ogniwo.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/laboratorium-aktywnosc-metali-i-szereg
    linkLabel: 'Wróć do lekcji o szeregu elektrochemicznym'
  - label: 'Utlenianie, redukcja i stopnie utlenienia'
    text: 'Utlenianie to oddawanie elektronów (wzrost stopnia utlenienia), a redukcja to przyjmowanie elektronów (spadek stopnia utlenienia).'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: 'Wróć do lekcji o stopniach utlenienia'
```

## Kluczowe zasady działania ogniw przed podróżą przez historię

Zanim przejrzysz oś czasu i model wystawowy, uporządkuj pięć podstawowych pojęć, które wyjaśniają ewolucję baterii od roku 1800 do dziś:

- **Ogniwo galwaniczne** to urządzenie zamieniające energię samorzutnej reakcji utleniania-redukcji na energię prądu elektrycznego (nie jest to zwykły magazyn prądu „z gniazdka” – źródłem prądu jest przemiana chemiczna).
- **Połączenie szeregowe** polega na łączeniu ogniw jedno za drugim (biegun `+` jednego z biegunem `-` kolejnego), dzięki czemu ich napięcia się sumują.
- **Polaryzacja elektrody** to zjawisko oblepiania katody izolującymi pęcherzykami wodoru ($\text{H}_2$), które utrudniają przepływ jonów i powodują szybki spadek napięcia.
- **Klucz elektrolityczny** to rurka z żelem solnym łącząca dwa osobne naczynia ogniwa – przepuszcza jony (zamyka obwód wewnętrzny), ale nie pozwala roztworom się zmieszać. **Depolaryzator** to substancja chemicznie wiążąca wodór, aby w baterii nie tworzyły się izolujące bąbelki gazu.
- **Ogniwo pierwotne** jest jednorazowe (po zużyciu substratów nie można go bezpiecznie naładować), natomiast **ogniwo wtórne (akumulator)** wykorzystuje odwracalne reakcje elektrodowe i pozwala na wielokrotne ładowanie.

## Dwa stulecia elektrochemii na osi czasu

Prześledź kluczowe kamienie milowe historii źródeł prądu – każdy kolejny wynalazek rozwiązywał dokładnie tę wadę, z którą nie radził sobie poprzednik.

```timeline
title: Historia ogniw galwanicznych i akumulatorów
events:
  - year: 1780
    label: Luigi Galvani i iskra z dwóch metali
    text: 'Włoski lekarz i fizyk obserwuje drganie mięśni żabiego udka dotkniętego jednocześnie dwoma różnymi metalami (miedzią i żelazem). Sądzi, że odkrył „elektryczność zwierzęcą”, ale jego doświadczenia stają się impulsem do prac Volty.'
  - year: 1800
    label: Stos Volty – pierwsze ciągłe źródło prądu
    text: 'Alessandro Volta udowadnia, że źródłem prądu nie są tkanki zwierzęce, lecz kontakt dwóch różnych metali ($\text{Zn}$ i $\text{Cu}$) przedzielonych elektrolitem. Układając wiele par krążków w stos, uzyskuje wysokie napięcie.'
  - year: 1836
    label: Ogniwo Daniella – koniec polaryzacji wodorem
    text: 'John Frederic Daniell rozdziela dwa półogniwa ($\text{Zn}$ w $\text{ZnSO}_4$ i $\text{Cu}$ w $\text{CuSO}_4$). Zamiast bąbelków $\text{H}_2$ na katodzie osadza się czysta miedź. Stabilne napięcie ok. $1{,}1\ \text{V}$ napędza pierwsze linie telegraficzne!'
  - year: 1859
    label: Gaston Planté – akumulator ołowiowo-kwasowy
    text: 'Powstaje pierwsze praktyczne ogniwo wtórne (ładowalne): elektrody ołowiowe w roztworze $\text{H}_2\text{SO}_4$. Po ponad 160 latach udoskonalona wersja tego wynalazku nadal uruchamia silniki w milionach samochodów.'
  - year: 1866
    label: Ogniwo Leclanchégo – przodek baterii „paluszka”
    text: 'Georges Leclanché buduje ogniwo cynkowo-węglowe z tlenkiem manganu(IV) ($\text{MnO}_2$) jako depolaryzatorem. Po zastąpieniu cieczy gęstą pastą powstaje pierwsza przenośna, „sucha” bateria.'
  - year: 1991
    label: Komercjalizacja ogniwa litowo-jonowego
    text: 'Na rynek trafia pierwsze masowe ogniwo $\text{Li-ion}$ (efekt badań Johna Goodenougha, Stanleya Whittinghama i Akiry Yoshino – Nagroda Nobla 2019). Lekkie akumulatory o wysokim napięciu ok. $3{,}7\ \text{V}$ otwierają erę smartfonów, laptopów i aut elektrycznych.'
```

## Pięć kluczowych konstrukcji, które warto pokazać na wystawie

Poniższy model pozwala porównać dwie pierwsze konstrukcje z osi czasu. **Stos Volty** łączy szeregowo wiele par krążków $\text{Zn}$ i $\text{Cu}$ z filcem nasączonym elektrolitem. **Ogniwo Daniella** rozdziela roztwory $\text{ZnSO}_4$ i $\text{CuSO}_4$ kluczem elektrolitycznym, eliminując polaryzację wodorem.

```scene
model: chemia/ogniwo-volty-i-daniella
title: 'Model na wystawę: co ma być widać i co mierzymy'
caption: 'Jedna „kanapka” stosu (Zn – filc z elektrolitem – Cu) działa jak ogniwo ze zlewki. W modelu jedna para daje 0,65 V – tyle, ile w próbach z zadania projektowego. Liczba drobin i tempo są umowne.'
height: 480
params: { ogniwo: volta, napiecie: 0.65, pary: 1 }
controls:
  - id: ogniwo
    label: Ogniwo
    type: choice
    options: [{ value: volta, label: Volty }, { value: daniell, label: Daniella }]
    value: volta
  - { id: pary, label: Pary Zn–Cu w stosie, type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: jony, label: Ruch jonów, type: toggle, value: true }
steps:
  - title: 'Model: jedna para = jedno ogniwo'
    text: 'Każda warstwa stosu to to samo, co widzisz w scenie: cynk, miedź i elektrolit między nimi. Zacznijcie planszę od jednej pary – zwiedzający ma najpierw zrozumieć pojedyncze ogniwo.'
    state: { ogniwo: volta, pary: 1, etap: start, jony: false }
  - title: 'Części, które trzeba podpisać'
    text: 'Na planszy muszą się znaleźć: **anoda (−) Zn**, **katoda (+) Cu**, **elektrolit** i **przewód z odbiornikiem**. Przełącz scenę w tryb „Odkrywaj” i sprawdź, czy o każdej części umiesz powiedzieć jedno zdanie.'
    state: { ogniwo: volta, pary: 1, etap: start, jony: false }
  - title: 'Co mierzymy: napięcie'
    text: 'Woltomierz dołączamy do spodu i wierzchu stosu. Jedna para: 0,65 V. Przesuń suwak **Pary Zn–Cu w stosie** na 2, 3 i 4 – napięcia ogniw połączonych szeregowo się sumują. Niech osoba zwiedzająca samodzielnie odkryje tę regułę.'
    state: { ogniwo: volta, pary: 3, etap: start, jony: false }
  - title: 'Ruchome strzałki: elektrony'
    text: 'Kliknij **Zamknij obwód**. Strzałka „elektrony” na Waszej tablicy może iść tylko jedną drogą: przewodem **od cynku do miedzi**.'
    state: { ogniwo: volta, pary: 1, etap: start, jony: false }
  - title: 'Ruchome strzałki: jony'
    text: 'W elektrolicie strzałki są dwie: **kationy** ku katodzie (+), **aniony** ku anodzie (−). To najczęstsza pomyłka zwiedzających – w roztworze nie płyną elektrony.'
    state: { ogniwo: volta, pary: 1, etap: praca, jony: true }
    focus: elektrolit
  - title: 'Wada stosu: polaryzacja'
    text: 'Po chwili pracy pęcherzyki $\text{H}_2$ oblepiają miedź i napięcie spada. Pokażcie to na żywo: zmierzcie napięcie stosu od razu i po minucie pracy z diodą.'
    state: { ogniwo: volta, pary: 1, etap: koniec, jony: false }
  - title: 'Następca: ogniwo Daniella'
    text: 'Dwie zlewki, dwa roztwory soli i klucz elektrolityczny. Kliknij **Zamknij obwód** i poszukaj różnic: co dzieje się na katodzie zamiast pęcherzyków? Jak zachowuje się napięcie?'
    state: { ogniwo: daniell, etap: start, jony: true }
parts:
  - id: anoda
    name: 'Anoda (−): blaszka cynkowa'
    text: 'Bardziej aktywny metal. Zachodzi tu **utlenianie**: $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$. Kationy cynku przechodzą do roztworu (blaszka robi się cieńsza), a elektrony odpływają drutem – stąd znak minus.'
  - id: katoda
    name: 'Katoda (+): blaszka miedziana'
    text: 'Mniej aktywny metal. Zachodzi tu **redukcja** – elektrony, które dopłynęły drutem, są przyjmowane przez kationy z roztworu: w ogniwie Volty przez $\text{H}^+$ (powstaje $\text{H}_2$), w ogniwie Daniella przez $\text{Cu}^{2+}$ (osadza się miedź). Sama blaszka miedziana się nie roztwarza.'
  - id: elektrolit
    name: Elektrolit
    text: 'Roztwór z jonami. Nie ma w nim swobodnych elektronów – ładunek przenoszą jony: kationy wędrują ku katodzie, aniony ku anodzie. W ogniwie Volty to rozcieńczony kwas, w ogniwie Daniella dwa osobne roztwory: $\text{ZnSO}_4$ i niebieski $\text{CuSO}_4$.'
  - id: klucz
    name: Klucz elektrolityczny
    text: 'Rurka z żelem solnym łącząca dwie zlewki ogniwa Daniella. Przepuszcza jony (zamyka obwód wewnętrzny), ale nie pozwala roztworom się zmieszać. Elektrony przez niego nie płyną.'
  - id: woltomierz
    name: Woltomierz
    text: 'Dołączony do obu blaszek mierzy napięcie ogniwa: świeże ogniwo Volty daje zwykle ok. 0,8–1,0 V, ogniwo Daniella ok. 1,1 V.'
  - id: przewod
    name: Przewód z wyłącznikiem i odbiornikiem
    text: 'Obwód zewnętrzny. Po zamknięciu wyłącznika płyną nim **elektrony** – zawsze od anody (Zn) do katody (Cu) – i po drodze wykonują pracę w odbiorniku.'
  - id: rownania
    name: Równania elektrodowe
    text: 'Po lewej utlenianie na anodzie, po prawej redukcja na katodzie. Licznik pośrodku pokazuje, ile elektronów przeszło drutem – każda para elektronów to jeden atom cynku mniej na anodzie.'
```

### 1. Stos Volty (1800) – potęga połączenia szeregowego
Pojedyncza para krążków $\text{Zn}$ i $\text{Cu}$ przedzielona filcem nasączonym solanką ($\text{NaCl(aq)}$) lub rozcieńczonym kwasem daje napięcie zaledwie ok. 0,8–1,0 V. Geniusz Volty polegał na ułożeniu kilkudziesięciu takich „kanapek” jedna na drugiej w pionowy stos! Ponieważ kolejne ogniwa są połączone **szeregowo**, ich napięcia sumują się (stos 20 par daje kilkanaście woltów). Ograniczeniami były wysychanie elektrolitu, wyciskanie cieczy pod ciężarem górnych krążków oraz szybka **polaryzacja** pęcherzykami $\text{H}_2$.

### 2. Ogniwo Daniella (1836) – genialne usunięcie bąbelków wodoru
John Daniell umieścił każdą elektrodę w roztworze jej własnej soli: blaszkę cynkową w roztworze $\text{ZnSO}_4\text{(aq)}$, a miedzianą w niebieskim roztworze $\text{CuSO}_4\text{(aq)}$. Oba naczynia połączył **przegrodą porowatą** lub **kluczem elektrolitycznym** (rurką z żelem solnym pozwalającą na wędrówkę jonów bez mieszania się roztworów). Zapis schematyczny tego ogniwa ma postać: $\text{Zn}|\text{ZnSO}_4||\text{CuSO}_4|\text{Cu}$.
- **Anoda (`-`, utlenianie):** $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$ (blaszka cynkowa stopniowo ubywa).
- **Katoda (`+`, redukcja):** $\text{Cu}^{2+} + 2\text{e}^- \to \text{Cu}$ (na blaszce miedzianej osadza się świeża miedź, a niebieski kolor roztworu blednie!).
- **Równanie sumaryczne:** $\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu}$.

Nie wydziela się ani jeden bąbelek wodoru – ogniwo utrzymuje stabilne napięcie **$1{,}1\ \text{V}$** przez wiele godzin!

### 3. Ogniwo Leclanchégo / cynkowo-węglowe (1866) – przodek „paluszka”
Aby uwolnić baterie od rozlewających się naczyń z kwasem, zamknięto elektrolit w postaci wilgotnej pasty ($\text{NH}_4\text{Cl}$ i $\text{ZnCl}_2$) wewnątrz cynkowego kubeczka (anoda `-`). W środku umieszczono pręt grafitowy (katoda `+`) otoczony czarną mieszaniną tlenku manganu(IV) $\text{MnO}_2$ i sadzy. Tlenek $\text{MnO}_2$ pełni rolę **depolaryzatora** – chemicznie wiąże wodór, zapobiegając powstawaniu izolujących pęcherzyków gazu! Napięcie wynosi **$1{,}5\ \text{V}$** (współczesna bateria alkaliczna to ulepszona wersja tej samej idei z pastą wodorotlenku potasu $\text{KOH}$ zamiast $\text{NH}_4\text{Cl}$).

### 4. Akumulator ołowiowo-kwasowy (1859) i ogniwo litowo-jonowe (1991) – era ogniw odwracalnych
Stos Volty, ogniwo Daniella i klasyczny „paluszek” to **ogniwa pierwotne** – po zużyciu substratów nie da się ich bezpiecznie naładować. Prawdziwy przełom przyniosły **ogniwa wtórne (akumulatory)**, w których reakcje elektrodowe są **odwracalne**: podczas rozładowania ogniwo oddaje prąd (działa samorzutna reakcja redoks), a po podłączeniu ładowarki zewnętrzne napięcie zawraca elektrony i odtwarza pierwotny skład elektrod!
- **Akumulator ołowiowo-kwasowy:** anodą jest gąbczasty ołów ($\text{Pb}$), katodą tlenek ołowiu(IV) ($\text{PbO}_2$), a elektrolitem roztwór $\text{H}_2\text{SO}_4$ (ok. 30–37%). Jedno ogniwo daje ok. **$2{,}0\ \text{V}$**, więc typowy akumulator samochodowy $12\ \text{V}$ zawiera 6 ogniw połączonych szeregowo. Jest ciężki i zawiera toksyczny ołów, ale potrafi w sekundę dostarczyć ogromny prąd potrzebny do rozruchu silnika.
- **Ogniwo litowo-jonowe ($\text{Li-ion}$):** lit jest najlżejszym metalem i jednym z najsilniejszych reduktorów, dzięki czemu pojedyncze ogniwo osiąga aż **3,6–3,7 V** przy rekordowo niskiej masie! Podczas pracy jony $\text{Li}^+$ przemieszczają się w tę i z powrotem między grafitową anodą a katodą z tlenków metali (np. $\text{LiCoO}_2$ lub $\text{LiFePO}_4$). Ponieważ lit reaguje wybuchowo z wodą, w ogniwach $\text{Li-ion}$ stosuje się **bezwodny elektrolit organiczny** z rozpuszczoną solą litu.

### Wielka tabela porównawcza na tablicę wystawową

| Ogniwo (rok) | Typ | Elektrody: anoda (`-`) i katoda (`+`) | Elektrolit | Istota procesów elektrodowych | Napięcie 1 ogniwa | Główne zalety i ograniczenia |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| **Stos Volty** (1800) | pierwotne | `-` cynk ($\text{Zn}$), `+` miedź ($\text{Cu}$) | roztwór soli lub rozc. kwas w filcu | $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$; w kwasie $2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$ | ok. 0,8–1,0 V | przełom historyczny, łatwa budowa; szybka polaryzacja $\text{H}_2$ i wysychanie |
| **Ogniwo Daniella** (1836) | pierwotne | `-` cynk ($\text{Zn}$), `+` miedź ($\text{Cu}$) | osobno $\text{ZnSO}_4\text{(aq)}$ i $\text{CuSO}_4\text{(aq)}$ + klucz elektrolityczny | $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$; $\text{Cu}^{2+} + 2\text{e}^- \to \text{Cu}$ | ok. $1{,}1\ \text{V}$ | brak polaryzacji wodorem, stałe napięcie; konstrukcja z ciekłymi roztworami (nieprzenośna) |
| **Ogniwo Leclanchégo** (1866) | pierwotne | `-` kubek $\text{Zn}$, `+` pręt grafitowy $\text{C}$ z $\text{MnO}_2$ | pasta $\text{NH}_4\text{Cl}$ i $\text{ZnCl}_2$ | utlenianie $\text{Zn}$ do $\text{Zn}^{2+}$; redukcja z udziałem depolaryzatora $\text{MnO}_2$ | ok. $1{,}5\ \text{V}$ | tanie, szczelne („suche”), przenośne; jednorazowe, słabsze przy dużym poborze prądu |
| **Akumulator ołowiowy** (1859) | wtórne (ładowalne) | `-` ołów ($\text{Pb}$), `+` tlenek ołowiu(IV) ($\text{PbO}_2$) | roztwór $\text{H}_2\text{SO}_4\text{(aq)}$ | odwracalne przejście $\text{Pb}$ i $\text{PbO}_2$ w $\text{PbSO}_4$ podczas rozładowania | ok. $2{,}0\ \text{V}$ (6 ogniw = $12\ \text{V}$) | wielokrotne ładowanie, ogromny prąd rozruchowy; bardzo ciężki, toksyczny ołów i żrący kwas |
| **Ogniwo litowo-jonowe** (1991) | wtórne (ładowalne) | `-` grafit z jonami litu, `+` tlenek litowo-metalowy (np. $\text{LiCoO}_2$) | bezwodny rozpuszczalnik organiczny z solą litu | odwracalna wędrówka jonów $\text{Li}^+$ między strukturą grafitu a katodą | ok. 3,6–3,7 V | bardzo lekkie, wysokie napięcie i gęstość energii; wrażliwe na przegrzanie, wymaga recyklingu |

```callout
kind: uwaga
title: Odpowiedzialność za środowisko – recykling ogniw
text: 'Każda bateria i akumulator zawiera cenne, a często toksyczne metale (ołów, kadm, rtęć w starych ogniwach, kobalt, lit, nikiel, cynk). Nigdy nie wyrzucaj zużytych ogniw do odpadów zmieszanych – oddawaj je do specjalnych pojemników na elektrośmieci. Odzysk metali ze zużytych akumulatorów ogranicza degradację środowiska i pozwala ponownie wykorzystywać ograniczone zasoby Ziemi.'
```

## Instrukcja realizacji projektu wystawowego

Zaplanuj pracę w zespole **3–4-osobowym** tak, aby Wasze stanowisko było poprawne chemicznie i **interaktywne**. Osoby odwiedzające wystawę (z Waszej klasy lub młodszych roczników) powinny móc samodzielnie zmierzyć napięcie, obejrzeć bezpieczny model i wskazać kierunek ruchu ładunków.

```steps
title: Jak przygotować wystawę krok po kroku?
steps:
  - icon: 1
    title: Podziel role w zespole badawczo-kuratorskim
    text: 'Wyznaczcie cztery odpowiedzialności: **Konstruktor modelu** (buduje działający stos Volty i testuje styki), **Chemik-analityk** (weryfikuje równania elektrodowe, stopnie utlenienia i tabelę porównawczą), **Projektant graficzny** (tworzy przejrzystą planszę A2/A1, schemat przepływu $\text{e}^-$ i jonów oraz kody QR do źródeł), **Kurator-prezenter** (przygotowuje 3-minutowy pokaz z pytaniem zagadką dla publiczności).'
  - icon: 2
    title: Zbuduj bezpieczny, działający model stosu Volty
    text: 'Przygotuj 6–10 par krążków: np. oczyszczone miedziane monety (lub krążki $\text{Cu}$) oraz podkładki ocynkowane ($\text{Zn}$). Wytnij z grubego papieru filtracyjnego lub filcu krążki tej samej średnicy i nasącz je roztworem soli kuchennej z dodatkiem octu (bezpieczny elektrolit!). Układaj powtarzalną sekwencję: **$\text{Zn}$ – filc – $\text{Cu}$ – $\text{Zn}$ – filc – $\text{Cu}$...** (uwaga: filc NIE może kapać po bokach i robić zwarcia!).'
  - icon: 3
    title: Dodaj element interaktywny dla zwiedzających
    text: 'Podłącz spód i wierzch stosu do cyfrowego woltomierza oraz opcjonalnie do czerwonej diody LED (dla 5–6 dobrze ułożonych par uzyskasz ponad $2{,}5\ \text{V}$ – dioda zaświeci!). Obok modelu umieść tablicę magnetyczną lub rzepy z ruchomymi strzałkami („elektrony”, „kationy”, „aniony”), które osoba zwiedzająca samodzielnie przypina do schematu ogniwa.'
  - icon: 4
    title: Przygotuj porównanie 4–5 ogniw na planszy wystawowej
    text: 'Zestaw na planszy stos Volty, ogniwo Daniella, ogniwo Leclanchégo oraz wybrany akumulator (ołowiowy lub litowo-jonowy). Dla każdego zaznacz: elektrody, elektrolit, kluczowy proces redoks, napięcie oraz powód, dla którego powstało (jaką wadę poprzednika usunęło).'
  - icon: 5
    title: Przeprowadź próbę generalną prezentacji
    text: 'Przetestujcie model bezpośrednio przed wystawą (filc wysycha po kilku godzinach – warto mieć pod ręką pipetę ze świeżym roztworem soli i octu!). Przygotujcie krótką odpowiedź na pytanie: *dlaczego ogniwo Daniella działa stabilniej od stosu Volty i dlaczego ogniwo litowo-jonowe nie może zawierać wody?*'
done: Plan projektu wystawowego gotowy!
```

### Kryteria oceny stoiska i prezentacji

| Obszar oceny | Na co zwraca uwagę oceniający (i publiczność)? | Wskazówka na najwyższy poziom |
| :--- | :--- | :--- |
| **Poprawność chemiczna** | Zgodność elektrod (`-`/`+`), równań połówkowych i sumarycznych, poprawny kierunek przepływu $\text{e}^-$ i jonów. | Wskaż wyraźnie różnicę między ruchem elektronów w przewodach a ruchem jonów w elektrolicie. |
| **Interaktywność modelu** | Model stosu Volty działa (woltomierz pokazuje rosnące napięcie po dołożeniu kolejnych warstw!) i angażuje widza. | Pozwól osobie zwiedzającej zmierzyć napięcie dla 1, 2 i 5 par krążków, aby samodzielnie odkryć sumowanie napięć! |
| **Porównanie ogniw** | Jasne zestawienie stosu Volty z ogniwem Daniella, Leclanchégo oraz akumulatorami (pierwotne vs wtórne). | Podkreśl ciąg przyczynowo-skutkowy: wada poprzedniego ogniwa $\to$ innowacja kolejnego. |
| **Komunikacja i BHP** | Zrozumiały język, równy udział członków zespołu, bezpieczne materiały i akcent ekologiczny (recykling baterii). | Wyjaśnij w 30 sekund, dlaczego zużytej baterii nie wolno wrzucać do zwykłego kosza. |

## Zadania przed wystawą

```match
title: Połącz ogniwo z jego przełomową innowacją
task: Dopasuj konstrukcję ogniwa do problemu, który udało się w niej rozwiązać.
pairs:
  - { left: 'Stos Volty (1800)', right: 'Połączenie szeregowe wielu par metali dało pierwsze ciągłe źródło prądu' }
  - { left: 'Ogniwo Daniella (1836)', right: 'Zastąpienie redukcji $\text{H}^+$ redukcją $\text{Cu}^{2+}$ wyeliminowało polaryzację wodorem' }
  - { left: 'Ogniwo Leclanchégo (1866)', right: 'Zastosowanie pasty i depolaryzatora $\text{MnO}_2$ stworzyło przenośną „suchą” baterię' }
  - { left: 'Akumulator ołowiowo-kwasowy (1859)', right: 'Odwracalne reakcje elektrodowe umożliwiły wielokrotne ładowanie' }
  - { left: 'Ogniwo litowo-jonowe (1991)', right: 'Lekki lit i bezwodny elektrolit zapewniły wysokie napięcie $3{,}7\ \text{V}$ przy małej masie' }
```

```reveal
title: 'Zadanie projektowe 1: Zaprojektuj stos na 3 V'
prompt: 'Podczas prób zespołu pojedyncza „kanapka” stosu Volty (podkładka cynkowa + filc z solanką i octem + moneta miedziana) daje na woltomierzu średnio $0{,}65\ \text{V}$. Ile pełnych warstw ($\text{Zn}$–filc–$\text{Cu}$) musi liczyć stos, aby osiągnąć napięcie przekraczające $3{,}0\ \text{V}$? Co się stanie, jeśli przypadkiem położysz jedną parę odwrotnie ($\text{Cu}$–filc–$\text{Zn}$)?'
hint: 'Podziel $3{,}0\ \text{V}$ przez $0{,}65\ \text{V}$ i zaokrąglij w górę do całkowitej liczby warstw. Zastanów się, czy odwrotnie włożona para dodaje, czy odejmuje napięcie.'
answer: 'Ponieważ $\frac{3{,}0\ \text{V}}{0{,}65\ \text{V}} \approx 4{,}62$, stos musi mieć **co najmniej 5 pełnych warstw** ($5 \cdot 0{,}65\ \text{V} = 3{,}25\ \text{V}$). Jeśli jedna warstwa zostanie położona **odwrotnie**, jej napięcie będzie skierowane przeciwnie i **odejmie się** od reszty stosu – zamiast $5 \cdot 0{,}65\ \text{V} = 3{,}25\ \text{V}$ zostanie tylko $(4 - 1) \cdot 0{,}65\ \text{V} = 1{,}95\ \text{V}$!'
```

```reveal
title: 'Zadanie projektowe 2: Co dzieje się z masą elektrod w ogniwie Daniella?'
prompt: 'Zwiedzający na wystawie pyta: „W ogniwie Volty masa blaszki miedzianej się nie zmienia, bo wydziela się na niej wodór. A co dzieje się z masą obu elektrod ($\text{Zn}$ i $\text{Cu}$) oraz barwą roztworu $\text{CuSO}_4$ podczas długiej pracy ogniwa Daniella?”. Przygotuj krótką, precyzyjną odpowiedź z zapisem równań.'
hint: 'Zapisz reakcję utleniania cynku i reakcję redukcji jonów $\text{Cu}^{2+}$ (pamiętaj z rozdziału o związkach jonowych, że to kationy $\text{Cu}^{2+}$ nadają roztworowi niebieską barwę!).'
answer: 'Na anodzie zachodzi $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$, więc **masa elektrody cynkowej maleje** (roztwarza się). Na katodzie zachodzi $\text{Cu}^{2+} + 2\text{e}^- \to \text{Cu}$, więc na blaszce miedzianej osadza się świeża warstwa czystej miedzi – **masa elektrody miedzianej rośnie**! Jednocześnie ubywa niebieskich jonów $\text{Cu}^{2+}$ z roztworu $\text{CuSO}_4$, dlatego **niebieskie zabarwienie roztworu stopniowo blednie**.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: historia i porównanie ogniw galwanicznych'
questions:
  - question: 'Które równanie poprawnie przedstawia sumaryczną reakcję zachodzącą w ogniwie Daniella?'
    options:
      - text: '$\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu}$'
        correct: true
      - text: '$\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$'
        feedback: 'To reakcja w klasycznym ogniwie Volty z kwasem – w ogniwie Daniella nie wydziela się gazowy wodór!'
      - text: '$\text{Cu} + \text{Zn}^{2+} \to \text{Cu}^{2+} + \text{Zn}$'
        feedback: 'Cynk jest aktywniejszy od miedzi w szeregu elektrochemicznym, więc to $\text{Zn}$ utlenia się do $\text{Zn}^{2+}$, a $\text{Cu}^{2+}$ redukuje się do $\text{Cu}$.'
  - question: 'Jaką funkcję pełni tlenek manganu(IV) ($\text{MnO}_2$) w ogniwie Leclanchégo (cynkowo-węglowym)?'
    options:
      - text: 'Działa jako depolaryzator – wiąże powstający wodór i zapobiega spadkowi napięcia.'
        correct: true
      - text: 'Jest anodą, która roztwarza się jako źródło elektronów.'
        feedback: 'Anodą (`-`) w ogniwie Leclanchégo jest cynkowy kubek.'
      - text: 'Umożliwia wielokrotne ładowanie baterii jak w akumulatorze.'
        feedback: 'Ogniwo Leclanchégo jest ogniwem pierwotnym (jednorazowym).'
  - question: 'Czym różni się ogniwo wtórne (akumulator) od ogniwa pierwotnego?'
    options:
      - text: 'Reakcje elektrodowe w akumulatorze są odwracalne – podłączenie zewnętrznego źródła prądu odtwarza wyjściowe substraty.'
        correct: true
      - text: 'Akumulator nie wykorzystuje reakcji redoks, tylko wiązania kowalencyjne.'
        feedback: 'Zarówno ogniwa pierwotne, jak i akumulatory działają dzięki reakcjom utleniania-redukcji.'
      - text: 'Akumulator zawsze działa bez elektrolitu.'
        feedback: 'Każde ogniwo galwaniczne i każdy akumulator wymaga elektrolitu do transportu jonów.'
  - question: 'Dlaczego w ogniwie litowo-jonowym ($\text{Li-ion}$) nie wolno zastosować wodnego roztworu jako elektrolitu?'
    options:
      - text: 'Ponieważ lit jest skrajnie aktywnym metalem grupy 1 i gwałtownie reaguje z wodą z wydzieleniem palnego wodoru.'
        correct: true
      - text: 'Ponieważ woda w ogóle nie rozpuszcza soli litu.'
        feedback: 'Większość soli litu dobrze rozpuszcza się w wodzie – przeszkodą jest wysoka reaktywność litu z wodą oraz wysokie napięcie ogniwa ($3{,}7\ \text{V}$), które rozkładałoby wodę.'
      - text: 'Ponieważ woda przewodzi elektrony zamiast jonów.'
        feedback: 'Wodne roztwory soli przewodzą jony, nie elektrony.'
  - question: 'Dlaczego w ogniwie Daniella stosuje się przegrodę porowatą lub klucz elektrolityczny między roztworami $\text{ZnSO}_4$ i $\text{CuSO}_4$?'
    options:
      - text: 'Umożliwia migrację jonów (zamyka obwód wewnętrzny i zachowuje obojętność roztworów), jednocześnie zapobiegając bezpośredniemu zmieszaniu roztworów.'
        correct: true
      - text: 'Przewodzi swobodne elektrony między zlewkami.'
        feedback: 'Elektrony płyną wyłącznie drutem zewnętrznym; przez klucz elektrolityczny przemieszczają się jony.'
      - text: 'Służy do odprowadzania pęcherzyków wodoru na zewnątrz ogniwa.'
        feedback: 'W ogniwie Daniella wodór w ogóle się nie wydziela.'
```

## Podsumowanie

- **Stos Volty (1800)** połączył wiele pojedynczych ogniw $\text{Zn}$/$\text{Cu}$ szeregowo, dając pierwsze ciągłe źródło prądu, ale cierpiał na polaryzację wodorem.
- **Ogniwo Daniella (1836)** rozdzieliło półogniwa ($\text{Zn}$ w $\text{ZnSO}_4$ i $\text{Cu}$ w $\text{CuSO}_4$) i wyeliminowało bąbelki $\text{H}_2$ ($\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu}$, stabilne napięcie ok. $1{,}1\ \text{V}$).
- **Ogniwo Leclanchégo (1866)** wprowadziło pastę elektrolitu oraz depolaryzator ($\text{MnO}_2$), dając początek przenośnym „suchym” bateriom ($1{,}5\ \text{V}$).
- **Akumulatory (ogniwa wtórne)** – jak akumulator ołowiowo-kwasowy ($2\ \text{V}$ na ogniwo) i lekkie ogniwo litowo-jonowe (3,6–3,7 V) – wykorzystują odwracalne procesy redoks, pozwalające na wielokrotne ładowanie.
- Dobry projekt wystawowy łączy **działający, bezpieczny model**, poprawny zapis równań elektrodowych, interaktywne zaangażowanie widza i świadome podejście do recyklingu ogniw.
