---
title: "Powtórka i sprawdzian: biologia jutra"
requirements: ["12.1", "12.2", "12.3", "12.p1.1", "12.p1.2", "12.p1.3"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz najważniejsze pojęcia z biotechnologii, bioinformatyki, inżynierii biomedycznej, transplantologii, komórek macierzystych, AI, recyklingu i biomimetyki,'
  - 'połączysz odkrycia współczesnej biologii z ochroną zdrowia człowieka, środowiska i klimatu,'
  - 'sprawdzisz swoją wiedzę i umiejętność argumentowania w zestawie 8 przekrojowych zadań sprawdzających.'
keywords: [powtórka, sprawdzian, biologia jutra, biotechnologia, bioinformatyka, inżynieria biomedyczna, transplantologia, krwiodawstwo, komórki macierzyste, sztuczna inteligencja, bioremediacja, biomimetyka]
---

## Mapa rozdziału – biologia jutra w pięciu krokach

Zanim przejdziesz do zadań sprawdzających, spójrz na cały rozdział z lotu ptaka. Zobacz, jak wszystkie pięć tematów łączy wspólna myśl: nowoczesna biologia współpracuje z medycyną, informatyką i techniką, aby chronić **ludzkie życie** i **naszą planetę**.

```steps
title: Cały rozdział 5 – w pigułce
steps:
  - icon: 🧬
    title: '1. Biotechnologia, bioinformatyka i inżynieria biomedyczna'
    text: 'Od obalenia samorództwa, pasteryzacji i szczepionek **Ludwika Pasteura** do bakterii produkujących insulinę, szczepionek mRNA, analizy genomów na komputerach i bionicznych protez. Wielkie szanse, ale też konieczność dbania o etykę, bezpieczeństwo biologiczne i prywatność danych DNA.'
  - icon: ❤️
    title: '2. Transplantologia i krwiodawstwo'
    text: 'Przeszczepy nerek, serca (pionierska operacja **prof. Zbigniewa Religi** w 1985 r.), wątroby, rogówki i szpiku ratują życie. Kluczowe są zgodność grupy krwi i tkankowa oraz **leki immunosupresyjne**. Krwi nie zastąpi żadna fabryka – a w Polsce mimo zgody domniemanej bezcenna jest **rozmowa z rodziną**.'
  - icon: 🧫
    title: '3. Komórki macierzyste w medycynie'
    text: 'Niewyspecjalizowane komórki zdolne do podziałów i różnicowania. Przeszczepy krwiotwórczych komórek szpiku działają już rutynowo, a badania kliniczne dają nadzieję w **chorobie Parkinsona**, **urazach rdzenia kręgowego**, **cukrzycy typu 1** i **chorobach serca**.'
  - icon: 🤖
    title: '4. Sztuczna inteligencja w biologii i medycynie'
    text: 'AI przyspiesza analizę obrazów medycznych (RTG, TK, MRI, skóra, siatkówka), przewiduje kształt 3D białek (**AlphaFold**) i pomaga projektować leki. Ma jednak ograniczenia (błędy poza próbą treningową, uprzedzenia w danych, prywatność) i **nie zastępuje lekarza ani jego empatii**.'
  - icon: 🌿
    title: '5. Mikroorganizmy w recyklingu i biomimetyka'
    text: 'Bakterie i enzymy (bioremediacja, rozkład PET, kompostowanie, biogazownie) pomagają zamykać obieg materii, a **biomimetyka** (rzepy, dziób zimorodka w Shinkansenie, liść lotosu, skóra rekina, kopce termitów) pozwala oszczędzać energię, wodę i chronić klimat.'
done: Mapa rozdziału utrwalona – pora na rozgrzewkę i sprawdzian!
```

Przypomnij sobie jeszcze jeden mechanizm z lekcji o transplantologii – zgodność grup krwi – i sprawdź się na kilku parach.

```scene
model: biologia/grupy-krwi
title: Przypomnij i sprawdź – zgodność grup krwi
caption: 'Schemat z lekcji o transplantologii: antygeny A (żółte), B (błękitne) i Rh (fioletowe) na krwince, przeciwciała w osoczu. Zasady zgodności dotyczą krwinek czerwonych.'
height: 460
start: steps
params: { widok: ab0, dawca: 'B+', biorca: 'B+', przetocz: false, wynik: false }
steps:
  - title: Przypomnij – znaczniki i przeciwciała
    text: 'Krwinka grupy **B Rh+** ma antygeny B i Rh. W osoczu osoby z grupą B krążą przeciwciała **anty-A**. Przeciwciała rozpoznają antygen, którego dana osoba sama nie ma.'
    state: { widok: ab0, dawca: 'B+', biorca: 'B+', przetocz: false, wynik: false }
  - title: Sprawdź – para 1
    text: 'Dawca **B Rh+**, biorca **AB Rh+**. Czy krwinki dawcy zostaną sklejone? Zastanów się, zanim przejdziesz dalej.'
    state: { widok: ab0, dawca: 'B+', biorca: 'AB+', przetocz: false, wynik: false }
  - title: Odpowiedź 1
    text: 'Zgodne. Osoba z grupą AB nie ma ani anty-A, ani anty-B – nic nie rozpozna antygenu B. Krwinki Rh+ trafiają do osoby Rh+.'
    state: { widok: ab0, dawca: 'B+', biorca: 'AB+', przetocz: true, wynik: true }
    focus: wynik
  - title: Sprawdź – para 2
    text: 'Dawca **0 Rh+**, biorca **0 Rh−**. Grupa w układzie AB0 jest ta sama – czy to wystarczy?'
    state: { widok: ab0, dawca: '0+', biorca: '0-', przetocz: false, wynik: false }
  - title: Odpowiedź 2
    text: 'Nie. Krwinki dawcy mają antygen Rh, a biorca jest Rh− – wytworzy przeciwciała anty-Rh. Osoba Rh− dostaje krwinki Rh−.'
    state: { widok: ab0, dawca: '0+', biorca: '0-', przetocz: true, wynik: true }
    focus: wynik
  - title: Sprawdź – dawca A Rh−
    text: 'Kto może dostać krwinki od dawcy **A Rh−**? Wypisz wszystkie grupy biorców, potem przejdź dalej.'
    state: { widok: ab0, dawca: 'A-', biorca: 'A-', przetocz: false, wynik: false }
  - title: Odpowiedź 3
    text: 'Cztery grupy: **A Rh−, A Rh+, AB Rh−, AB Rh+** – wszystkie, które mają antygen A. Zobacz wiersz tego dawcy w tabeli.'
    state: { widok: tabela, dawca: 'A-', biorca: 'AB+' }
    focus: wiersz-dawcy
parts:
  - id: krwinka-dawcy
    name: Krwinka czerwona dawcy
    text: 'Znaczniki grupy krwi na błonie: antygen A, B, oba albo żaden – i antygen Rh (u osób Rh+).'
  - id: osocze-biorcy
    name: Osocze biorcy
    text: 'Przeciwciała na antygen, którego biorca nie ma. Anty-Rh pojawiają się dopiero po kontakcie z krwinkami Rh+.'
  - id: wynik
    name: Wynik przetoczenia
    text: 'Po kliknięciu „Przetocz krwinki” widać, czy przeciwciała biorcy sklejają krwinki dawcy.'
  - id: zgodni-biorcy
    name: Biorcy
    text: 'Kliknij biorcę, żeby sprawdzić parę. Zasada: dawca nie może mieć antygenu, którego nie ma biorca.'
controls:
  - id: dawca
    label: Dawca
    type: choice
    options: [{ value: '0-', label: '0 Rh−' }, { value: '0+', label: '0 Rh+' }, { value: 'A-', label: 'A Rh−' }, { value: 'A+', label: 'A Rh+' }, { value: 'B-', label: 'B Rh−' }, { value: 'B+', label: 'B Rh+' }, { value: 'AB-', label: 'AB Rh−' }, { value: 'AB+', label: 'AB Rh+' }]
  - id: biorca
    label: Biorca
    type: choice
    options: [{ value: '0-', label: '0 Rh−' }, { value: '0+', label: '0 Rh+' }, { value: 'A-', label: 'A Rh−' }, { value: 'A+', label: 'A Rh+' }, { value: 'B-', label: 'B Rh−' }, { value: 'B+', label: 'B Rh+' }, { value: 'AB-', label: 'AB Rh−' }, { value: 'AB+', label: 'AB Rh+' }]
```

## Rozgrzewka przed sprawdzianem

Najpierw przejrzyj najważniejsze pojęcia na fiszkach i dopasuj przykłady z całego rozdziału.

```flashcards
title: 10 kluczowych pojęć rozdziału „Biologia jutra”
cards:
  - { front: 'biotechnologia', back: 'Wykorzystywanie żywych organizmów, ich komórek lub enzymów w medycynie, rolnictwie, przemyśle i ochronie środowiska.' }
  - { front: 'bioinformatyka', back: 'Komputerowa analiza wielkich zbiorów danych biologicznych – m.in. genomów, mutacji i ewolucji wirusów.' }
  - { front: 'inżynieria biomedyczna', back: 'Projektowanie protez bionicznych, rozruszników serca, implantów 3D i urządzeń medycznych wspierających organizm.' }
  - { front: 'zgodność tkankowa', back: 'Podobieństwo białkowych znaczników (antygenów) na komórkach dawcy i biorcy; im większe, tym mniejsze ryzyko odrzucenia przeszczepu.' }
  - { front: 'leki immunosupresyjne', back: 'Leki kontrolowanie wyciszające układ odpornościowy biorcy, aby nie zniszczył przeszczepionego narządu.' }
  - { front: 'zgoda domniemana', back: 'Zasada prawna w Polsce: brak sprzeciwu wyrażonego za życia pozwala po śmierci na pobranie narządów (w praktyce lekarze zawsze rozmawiają z rodziną).' }
  - { front: 'komórki macierzyste', back: 'Niewyspecjalizowane komórki zdolne do wielokrotnych podziałów i przekształcania się w wyspecjalizowane komórki różnych tkanek.' }
  - { front: 'AlphaFold', back: 'System sztucznej inteligencji przewidujący trójwymiarową strukturę (kształt 3D) białek z ich sekwencji aminokwasów.' }
  - { front: 'bioremediacja', back: 'Oczyszczanie skażonej gleby lub wody za pomocą bakterii i grzybów rozkładających zanieczyszczenia.' }
  - { front: 'biomimetyka', back: 'Tworzenie wynalazków i technologii inspirowanych budową oraz działaniem organizmów żywych.' }
```

```match
title: Szybkie łączenie – przyporządkuj pojęcie do jego roli
pairs:
  - { left: 'kolby o łabędziej szyi (Ludwik Pasteur)', right: 'obalenie samorództwa i początek mikrobiologii' }
  - { left: 'prof. Zbigniew Religa (1985)', right: 'pierwszy udany przeszczep serca w Polsce' }
  - { left: 'komórki iPSC ze skóry pacjenta', right: 'nadzieja na zgodne genetycznie terapie regeneracyjne' }
  - { left: 'stronniczość danych treningowych AI', right: 'niższa trafność diagnozy u niedoreprezentowanych grup ludzi' }
  - { left: 'enzym PET-aza z bakterii', right: 'biologiczny recykling butelek PET na czyste cegiełki' }
  - { left: 'dziób zimorodka', right: 'inspiracja dla cichego i oszczędnego przodu pociągu Shinkansen' }
```

```order
title: Od laboratorium do bezpiecznego leczenia
task: 'Ułóż etapy powstawania nowej terapii (np. z wykorzystaniem komórek macierzystych i AI) w prawidłowej kolejności.'
items:
  - 'postawienie pytania badawczego i analiza białek lub DNA w komputerze (bioinformatyka i AI)'
  - 'badania wstępne w laboratorium na hodowlach komórek i organoidach'
  - 'wieloetapowe badania kliniczne sprawdzające bezpieczeństwo i skuteczność u ludzi'
  - 'niezależna ocena wyników i dopuszczenie sprawdzonej terapii do szpitali'
  - 'zastosowanie leczenia u pacjentów pod stałą opieką i kontrolą lekarza'
```

## Sprawdzian z działu „Biologia jutra” (8 zadań)

Rozwiąż spokojnie cały test sprawdzający. Każde pytanie dotyczy innego fragmentu rozdziału – po zaznaczeniu odpowiedzi przeczytaj wyjaśnienie, żeby utrwalić tok rozumowania.

```quiz
title: Sprawdzian przekrojowy – 8 pytań z całego działu
questions:
  - question: 'Zadanie 1 (12.1 / 1.p1.2). Pewien zespół badaczy opracował program analizujący zmiany DNA w tysiącach próbek wirusa grypy, a inny zespół skonstruował bioniczną dłoń sterowaną impulsami mięśni. Do jakich dziedzin należą kolejno te dwa osiągnięcia?'
    options:
      - { text: 'Bioinformatyka oraz inżynieria biomedyczna.', correct: true }
      - { text: 'Biotechnologia oraz systematyka.', feedback: 'Analiza baz danych DNA na komputerach to bioinformatyka, a budowa protezy bionicznej to inżynieria biomedyczna.' }
      - { text: 'Inżynieria biomedyczna oraz bioinformatyka.', feedback: 'Uważaj na kolejność w pytaniu: najpierw był program do analizy DNA, dopiero potem proteza dłoni.' }
    explanation: 'Komputerowa analiza sekwencji DNA należy do bioinformatyki, natomiast projektowanie protez i implantów – do inżynierii biomedycznej.'
  - question: 'Zadanie 2 (12.1). Które z wymienionych działań najlepiej łączy **korzyść biotechnologiczną** z **ochroną klimatu**?'
    options:
      - { text: 'Zastosowanie bakteryjnych enzymów w proszkach do prania, które pozwalają skutecznie prać w 30 °C i znacznie ograniczyć zużycie energii elektrycznej.', correct: true }
      - { text: 'Udostępnianie prywatnych wyników badań DNA firmom reklamowym.', feedback: 'To zagrożenie dla prywatności danych genetycznych, a nie korzyść dla klimatu.' }
      - { text: 'Zwiększenie zużycia ropy naftowej do wytwarzania jednorazowych opakowań.', feedback: 'Zwiększanie zużycia ropy pogłębia zmianę klimatu i problem odpadów.' }
    explanation: 'Biotechnologia wspiera klimat m.in. przez enzymy obniżające zużycie energii w przemyśle i domach, bioplastiki oraz uprawy lepiej znoszące suszę.'
  - question: 'Zadanie 3 (12.2). Pacjent otrzymał przeszczep nerki od niespokrewnionego dawcy o wysokiej zgodności tkankowej. Mimo dobrego dopasowania lekarze zalecili mu przyjmowanie leków immunosupresyjnych. Dlaczego jest to konieczne?'
    options:
      - { text: 'Ponieważ białka zgodności tkankowej nie są identyczne jak u bliźniąt jednojajowych – bez leków układ odpornościowy biorcy zaatakowałby i odrzucił nową nerkę.', correct: true }
      - { text: 'Ponieważ nerka nie potrafi filtrować krwi bez dodatku leków pobudzających odporność.', feedback: 'Leki immunosupresyjne nie pobudzają odporności ani nie zastępują filtracji – one kontrolowanie wyciszają układ odpornościowy.' }
      - { text: 'Ponieważ leki te zmieniają grupę krwi biorcy na grupę krwi dawcy.', feedback: 'Grupa krwi nie ulega zmianie pod wpływem leków; zgodność grupy krwi zapewnia się przed operacją.' }
    explanation: 'Nawet niewielkie różnice w antygenach zgodności tkankowej mogą wywołać odrzucenie przeszczepu, dlatego biorca potrzebuje kontrolowanej immunosupresji.'
  - question: 'Zadanie 4 (12.2). Które zdania dotyczące honorowego krwiodawstwa i dawstwa narządów w Polsce są **prawdziwe**? Zaznacz wszystkie poprawne odpowiedzi.'
    multiple: true
    options:
      - { text: 'Krwi nie da się dziś w pełni zastąpić produktem z fabryki, a jedna donacja 450 ml może pomóc nawet trzem pacjentom.', correct: true }
      - { text: 'W Polsce obowiązuje prawna zasada zgody domniemanej, ale rozmowa z rodziną za życia ma kluczowe znaczenie dla uszanowania woli zmarłego.', correct: true }
      - { text: 'Komórki krwiotwórcze (tzw. szpik) oraz fragment wątroby lub jedną nerkę można pobrać od żywego dawcy.', correct: true }
      - { text: 'Zespół lekarzy pobierający narządy do przeszczepienia samodzielnie orzeka śmierć mózgu dawcy.', feedback: 'To nieprawda – śmierć mózgu stwierdza niezależna komisja lekarzy według ścisłych procedur, bez udziału zespołu transplantacyjnego.' }
    explanation: 'Krwiodawstwo i świadoma rozmowa o dawstwie narządów to jedne z najbardziej konkretnych sposobów ratowania ludzkiego życia.'
  - question: 'Zadanie 5 (12.3). Wskaż **poprawne** zestawienie schorzenia z rodzajem komórek, które medycyna regeneracyjna próbuje odtworzyć za pomocą komórek macierzystych.'
    options:
      - { text: 'Choroba Parkinsona – neurony w mózgu produkujące dopaminę; cukrzyca typu 1 – komórki trzustki produkujące insulinę.', correct: true }
      - { text: 'Choroba Parkinsona – komórki mięśnia sercowego; cukrzyca typu 1 – neurony rdzenia kręgowego.', feedback: 'W tym zestawie pomieszano narządy: w chorobie Parkinsona giną neurony z dopaminą w mózgu, a w cukrzycy typu 1 komórki beta trzustki.' }
      - { text: 'Zawał serca – komórki trzustki produkujące insulinę; uraz rdzenia kręgowego – krwinki czerwone.', feedback: 'Po zawale serca uszkodzony jest mięsień sercowy, a w urazie rdzenia kręgowego przerwane są połączenia nerwowe.' }
    explanation: 'Badania nad komórkami macierzystymi celują dokładnie w typ komórek utracony w danej chorobie – dlatego tak ważne jest sterowane różnicowanie.'
  - question: 'Zadanie 6 (12.p1.1). Szpital wdrożył certyfikowany system sztucznej inteligencji wspomagający ocenę zdjęć tomograficznych mózgu u pacjentów z podejrzeniem udaru. Który opis przedstawia **najbezpieczniejszy i najskuteczniejszy** sposób korzystania z tego narzędzia?'
    options:
      - { text: 'AI analizuje skany w kilka sekund i przesuwa najbardziej podejrzane przypadki na początek kolejki, a lekarz zawsze samodzielnie weryfikuje obraz i podejmuje decyzję o leczeniu.', correct: true }
      - { text: 'AI automatycznie wysyła wynik pacjentowi i zleca podanie leków bez oglądania skanu przez lekarza.', feedback: 'Algorytm może popełnić błąd na nietypowych danych i nie ponosi odpowiedzialności medycznej – nadzór lekarza jest konieczny.' }
      - { text: 'Szpital rezygnuje z ochrony danych pacjentów i publikuje wszystkie skany z nazwiskami w internecie, aby AI uczyła się szybciej.', feedback: 'Dane medyczne są ściśle chronione; przed treningiem AI muszą zostać starannie zanonimizowane i zabezpieczone.' }
    explanation: 'Najlepsze rezultaty daje współpraca: szybkość i brak zmęczenia po stronie AI połączone z wiedzą, odpowiedzialnością i empatią lekarza.'
  - question: 'Zadanie 7 (12.p1.2). W jaki sposób mikroorganizmy pomagają realizować ideę **gospodarki obiegu zamkniętego**?'
    options:
      - { text: 'Rozkładają skażenia (bioremediacja), przetwarzają bioodpady w kompost lub biogaz, a ich udoskonalone enzymy potrafią rozkładać plastik PET na czyste surowce do ponownej produkcji.', correct: true }
      - { text: 'Sprawiają, że nie trzeba już segregować śmieci ani ograniczać zużycia jednorazowego plastiku.', feedback: 'Mikroorganizmy wspierają recykling w kontrolowanych instalacjach, ale ograniczanie ilości odpadów i segregacja nadal są niezbędne.' }
      - { text: 'Zamieniają dwutlenek węgla bezpośrednio w metalowe puszki.', feedback: 'Mikroorganizmy nie wytwarzają metalu z dwutlenku węgla; metal odzyskuje się przez recykling surowców wtórnych.' }
    explanation: 'Mikroorganizmy pełnią w nowoczesnych technologiach rolę podobną do destruentów w ekosystemie – domykają obieg materii i pozwalają odzyskiwać energię.'
  - question: 'Zadanie 8 (12.p1.3). W którym punkcie **wszystkie trzy** przykłady są prawdziwymi rozwiązaniami **biomimetycznymi** przynoszącymi korzyści środowiskowe?'
    options:
      - { text: 'Samooczyszczające farby (liść lotosu), folie na skrzydła samolotów (skóra rekina), pasywna wentylacja budynku (kopiec termitów).', correct: true }
      - { text: 'Pasteryzacja mleka, produkcja insuliny przez bakterie, szczepionka przeciw wściekliźnie.', feedback: 'To wielkie osiągnięcia mikrobiologii i biotechnologii, ale nie biomimetyki (konstruowania technologii na wzór budowy organizmów).' }
      - { text: 'Przeszczep nerki, badanie zgodności tkankowej, honorowe krwiodawstwo.', feedback: 'To zagadnienia z zakresu transplantologii i medycyny, a nie biomimetyki.' }
    explanation: 'Efekt liścia lotosu oszczędza wodę i detergenty, skóra rekina obniża zużycie paliwa i emisję CO₂, a kopce termitów ograniczają zapotrzebowanie na klimatyzację.'
```

## Zadania otwarte – poćwicz argumentowanie

Na sprawdzianie i egzaminie liczy się nie tylko wybór odpowiedzi A, B lub C, lecz także umiejętność krótkiego, logicznego uzasadnienia. Spróbuj odpowiedzieć najpierw samodzielnie, a potem porównaj z wzorcowym rozwiązaniem.

```reveal
title: Zadanie otwarte A – technologia przyszłości pod lupą
prompt: 'Zaproponowano projekt stworzenia wspólnej bazy, w której sztuczna inteligencja będzie łączyć zdjęcia z tomografii komputerowej z pełnym zapisem DNA milionów pacjentów, aby szybciej przewidywać ryzyko zawału serca i projektować leki. Wymień **dwie korzyści** takiego projektu oraz **dwa ważne zabezpieczenia**, które muszą zostać spełnione przed jego uruchomieniem.'
hint: 'Połącz wiedzę z lekcji o bioinformatyce i AI: co zyskają pacjenci i naukowcy, a co trzeba chronić (prywatność, jakość danych, rola lekarza)?'
answer: |
  **Dwie korzyści:**
  1. Wcześniejsze wykrywanie osób zagrożonych zawałem i szybsze wdrożenie profilaktyki ratującej życie.
  2. Przyspieszenie odkrywania nowych, skuteczniejszych leków dopasowanych do konkretnych profili genetycznych pacjentów.

  **Dwa zabezpieczenia:**
  1. Pełna anonimizacja i silna ochrona prawna wrażliwych danych (tak, by nie wyciekły ani nie posłużyły firmom ubezpieczeniowym do dyskryminacji).
  2. Zapewnienie różnorodnej próby treningowej (różny wiek, płeć, pochodzenie) oraz niezależne testy kliniczne i zasada, że ostateczną decyzję medyczną podejmuje lekarz.
```

```reveal
title: Zadanie otwarte B – biologia dla klimatu
prompt: 'Wyjaśnij, podając po **jednym konkretnym przykładzie**, jak w ograniczaniu zmiany klimatu mogą pomóc: (a) nowoczesne przetwarzanie odpadów z udziałem mikroorganizmów oraz (b) biomimetyka.'
hint: 'Zastanów się, jak oba rozwiązania zmniejszają emisję gazów cieplarnianych (metanu lub dwutlenku węgla) albo zużycie energii elektrycznej i paliw.'
answer: |
  **(a) Mikroorganizmy w przetwarzaniu odpadów:** w biogazowniach bakterie rozkładają bioodpady w szczelnych zbiornikach, dzięki czemu powstający metan nie ulatnia się do atmosfery z wysypiska jako silny gaz cieplarniany, lecz jest wykorzystywany do produkcji energii elektrycznej i ciepła (zamiast spalania węgla). Inny poprawny przykład: enzymatyczny recykling PET zmniejsza zapotrzebowanie na ropę naftową do produkcji nowego plastiku.

  **(b) Biomimetyka:** przód pociągu Shinkansen wzorowany na dziobie zimorodka obniża zużycie prądu o około 15% (lub pasywna wentylacja budynku na wzór kopca termitów drastycznie ogranicza zużycie energii na klimatyzację, albo powłoki wzorowane na skórze rekina obniżają zużycie paliwa przez statki i samoloty), co bezpośrednio zmniejsza emisję dwutlenku węgla.
```

## Podsumowanie i samoocena

Jeśli w powyższym sprawdzianie udało się zdobyć co najmniej 6 na 8 punktów i bez trudu uzasadnić oba zadania otwarte – świetnie! A jeśli któreś zagadnienie sprawiło kłopot, szybko wiesz, do której lekcji wrócić:
- Trudności z **Pasteurem, biotechnologią, bioinformatyką i inżynierią biomedyczną** → wróć do lekcji 1.
- Pytania o **zgodność tkankową, immunosupresję, krwiodawstwo i zgodę domniemaną** → zajrzyj do lekcji 2.
- Wątpliwości w sprawie **choroby Parkinsona, rdzenia kręgowego, cukrzycy typu 1 i serca** → powtórz tabelę z lekcji 3.
- Zagadnienia **AlphaFold, obrazowania medycznego i zagrożeń AI** → przejrzyj lekcję 4.
- **Bioremediacja, PET-aza, biogazownie i pięć wynalazków biomimetycznych** → powtórz fiszki z lekcji 5.

Biologia klasy VIII pokazuje, że wiedza o DNA, ewolucji, ekosystemach i klimacie nie zostaje w zeszycie – staje się fundamentem zawodów, decyzji zdrowotnych i technologii, które będą kształtować Twój świat przez kolejne dziesięciolecia!
