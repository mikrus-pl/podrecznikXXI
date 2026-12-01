---
title: "Plastydy i światło: dlaczego bulwa ziemniaka zielenieje, pomidor czerwienieje, a siewka w ciemności blednie?"
kind: laboratorium
requirements: ["II.1"]
minutes: 45
status: szkic
goals:
  - 'sklasyfikujesz główne rodzaje plastydów (proplastydy, chloroplasty, chromoplasty, leukoplasty/amyloplasty, etioplasty) i rozpoznasz je pod mikroskopem,'
  - 'wyjaśnisz, dlaczego różne plastydy potrafią przekształcać się jedne w drugie w odpowiedzi na światło i potrzeby rośliny,'
  - 'zaplanujesz i zinterpretujesz trzy klasyczne obserwacje: zielenienie ziemniaka, czerwienienie pomidora oraz etiolację siewek w ciemności,'
  - 'wyjaśnisz biologiczny sens etiolacji, dojrzewania owoców oraz ostrzeżenia zdrowotnego przed zazielenionymi bulwami ziemniaka.'
keywords: [plastydy, chloroplasty, chromoplasty, leukoplasty, amyloplasty, etioplasty, etiolacja, likopen, płyn Lugola, solanina]
---

## Trzy zagadki z parapetu i spiżarni

Zostaw na tydzień zwykłego ziemniaka na słonecznym parapecie, a pod jego jasną skórką pojawi się intensywna, trawiastozielona warstwa. Obok połóż zielony, twardy pomidor zerwany z krzaka – w ciągu kilku dni zmieni barwę na krwistoczerwoną i stanie się słodki. A jeśli wysiejesz nasiona rzeżuchy na wilgotnej wacie i schowasz je w ciemnej szafce, po pięciu dniach zamiast krępej, zielonej łączki zobaczysz las wysokich, wiotkich, upiornie bladych nitek.

Co łączy te trzy codzienne zjawiska? W każdym z nich komórki roślinne **przebudowują w locie swoje własne fabryki i magazyny – plastydy** – dopasowując je do jednego z najważniejszych sygnałów w życiu rośliny: **światła**.

## Głębokie dlaczego: jedna rodzina organelli o prastarym pochodzeniu

Dlaczego komórka ziemniaka potrafi zamienić biały „magazyn skrobi” w zieloną „elektrownię słoneczną”, a komórka pomidora potrafi przerobić tę elektrownię w czerwony „bilbord reklamowy”?

Odpowiedź kryje się w pochodzeniu plastydów. Wszystkie plastydy w roślinie są organellami **półautonomicznymi**: otaczają je dwie błony, a w środku kryją własny kolisty DNA oraz rybosomy 70S – to pamiątka po pradawnej fotosyntetyzującej **sinicy**, która ponad miliard lat temu zamieszkała wewnątrz przodka roślin (teoria endosymbiozy).

W młodych, dzielących się komórkach (tkankach twórczych) wszystkie plastydy zaczynają jako identyczne, drobne, bezbarwne **proplastydy**. To biologiczne „komórki macierzyste” wśród organelli – zawierają komplet instrukcji, aby stać się dowolnym typem plastydu, a gdy zmienią się warunki (np. dostęp do światła albo etap rozwoju owocu), roślina przełącza odpowiednie geny, rozbiera stare struktury wewnętrzne i przebudowuje plastyd w nową formę!

```text
                       [ PROPLASTYD ]
                   (w mlodych komorkach)
                    /        |         \
          ciemno  /          | swiatlo   \  organy podziemne
                 v           v            v
          [ ETIOPLAST ] ---> [ CHLOROPLAST ] <---> [ LEUKOPLAST / AMYLOPLAST ]
          (bladozolty,       (zielony,             (bezbarwny,
           siewka w           fotosynteza,          magazyn skrobi,
           ciemnosci)         chlorofil)            np. bulwa ziemniaka)
                                ^   |
         marchewka na swietle   |   |  dojrzewanie owocu / platka
                                |   v
                           [ CHROMOPLAST ]
                           (zolty, pomaranczowy, czerwony,
                            karotenoidy: likopen, karoten)
```

## Klasyfikacja plastydów i jak rozpoznać je pod mikroskopem

Najpierw przypomnij sobie w obrazie najlepiej znany plastyd – chloroplast – i to, co robi z nim światło.

```scene
model: biologia/fotosynteza-i-oddychanie
title: Chloroplast – plastyd, który pracuje tylko w świetle
caption: 'Przypomnienie ze szkoły podstawowej: komórka miękiszu liścia i chloroplast w powiększeniu, bez skali. Pokazuje tylko chloroplasty – chromoplastów, amyloplastów i etioplastów nie rysuje. Tempo fotosyntezy jest umowne.'
height: 470
start: steps
params: { widok: komorka, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: false }
controls:
  - id: widok
    label: Widok
    type: choice
    value: komorka
    options: [{ value: komorka, label: komórka liścia }, { value: chloroplast, label: chloroplast }]
  - { id: swiatlo, label: Światło, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
  - { id: odtwarzaj, label: Odtwarzaj ruch, type: toggle, value: false }
steps:
  - title: Zielone ziarna przy ścianie
    text: 'W komórce liścia **chloroplasty** leżą w cienkiej warstwie cytoplazmy przy ścianie komórkowej. Środek zajmuje wakuola. To plastydy, które zobaczysz w zwykłym mikroskopie świetlnym.'
    focus: chloroplast
    state: { widok: komorka, swiatlo: 100, odtwarzaj: false }
  - title: Elektrownia słoneczna
    text: 'W pełnym świetle chloroplast wytwarza glukozę i tlen z dwutlenku węgla i wody. Zielony chlorofil pochłania do tego energię światła.'
    state: { widok: chloroplast, swiatlo: 100, odtwarzaj: false }
  - title: Gasimy światło
    text: 'Bez światła fotosynteza staje. Utrzymywanie całej maszynerii chloroplastu w ciemności byłoby dla komórki wydatkiem bez zysku.'
    state: { widok: chloroplast, swiatlo: 0, odtwarzaj: false }
  - title: Dlatego plastydy się przebudowują
    text: 'W bulwie pod ziemią plastydy są bezbarwnymi magazynami skrobi, a w siewce rosnącej w ciemności – bladymi etioplastami. Dopiero światło uruchamia ich przebudowę w chloroplasty. O tym jest ta lekcja.'
    state: { widok: komorka, swiatlo: 0, odtwarzaj: false }
parts:
  - id: chloroplast
    name: Chloroplast
    text: 'Plastyd z chlorofilem. Zachodzi w nim fotosynteza – ale tylko wtedy, gdy dociera światło.'
  - id: sciana
    name: Ściana komórkowa
    text: 'Sztywna osłona komórki roślinnej z celulozy.'
  - id: wakuola
    name: Wakuola
    text: 'Zbiornik soku komórkowego. Barwniki rozpuszczone w wakuoli (antocyjany) barwią ją równomiernie – inaczej niż ziarniste plastydy.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Zawiera większość genów potrzebnych do budowy plastydów; reszta jest w DNA samych plastydów.'
  - id: mitochondrium
    name: Mitochondrium
    text: 'Tu zachodzi oddychanie komórkowe – także w ciemności.'
  - id: substraty
    name: Substraty fotosyntezy
    text: 'Dwutlenek węgla i woda.'
  - id: produkty
    name: Produkty fotosyntezy
    text: 'Glukoza i tlen.'
  - id: swiatlo
    name: Światło
    text: 'Źródło energii dla fotosyntezy i sygnał, który przełącza rozwój plastydów.'
```

```callout
kind: definicja
title: Plastydy
text: '**Plastydy** to otoczone podwójną błoną, półautonomiczne organelle charakterystyczne dla komórek roślin (i glonów), posiadające własny kolisty DNA i rybosomy 70S. Powstają z niezróżnicowanych **proplastydów** i dzielą się na **chloroplasty**, **chromoplasty**, **leukoplasty** (m.in. amyloplasty) oraz **etioplasty**.'
```

| Typ plastydu | Barwnik główny | Wygląd pod mikroskopem świetlnym | Gdzie obserwować? | Główna funkcja |
|---|---|---|---|---|
| **Chloroplast** | **chlorofil** (zielony) + barwniki pomocnicze | soczewkowate, owalne zielone ziarna ($4\text{–}8\,\mu\text{m}$), często przy ścianie komórkowej | liść moczarki kanadyjskiej, liść mchu, skórka zielonego pomidora | **fotosynteza** – wytwarzanie cukrów ze światła, $\text{CO}_2$ i $\text{H}_2\text{O}$ |
| **Chromoplast** | **karotenoidy** (likopen, beta-karoten, ksantofile) | żółte, pomarańczowe lub czerwone ziarna, igiełki albo wrzeciona | miąższ i skórka czerwonego pomidora, korzeń marchewki, płatki nagietka | **barwienie kwiatów i owoców** – wabienie zapylaczy i roznosicieli nasion (brak fotosyntezy!) |
| **Leukoplast (np. amyloplast)** | **brak barwników** (bezbarwne) | przezroczyste ziarna; skrobia w **amyloplastach** barwi się w **płynie Lugola** na **granatowoczarno**! | miąższ bulwy ziemniaka, nasiona fasoli, bielmo ziarniaków | **magazynowanie** (amyloplasty – skrobia; elajoplasty – tłuszcze; proteinoplasty – białka) |
| **Etioplast** | bladożółty **protochlorofilid** (prekursor chlorofilu) | drobne, bardzo blade, lekko żółtawe ciałka (brak zieleni) | liścienie i pędy siewek wyhodowanych w całkowitej ciemności | forma przejściowa w ciemności – gotowa do błyskawicznej przemiany w chloroplast po włączeniu światła |

```callout
kind: wskazowka
title: Nie myl chromoplastów z wakuolą!
text: 'Pod mikroskopem łatwo odróżnisz barwniki **plastydowe** od **wakuolarnych**. Karotenoidy w **chromoplastach** nie rozpuszczają się w wodzie, dlatego widać je jako wyraźne, oddzielne **czerwone lub pomarańczowe punkciki i igiełki** rozrzucone w cytoplazmie (np. w pomidorze i marchewce). Natomiast fioletowe lub czerwone **antocyjany** (np. w czerwonej cebuli czy płatkach róży) są rozpuszczone w soku **wakuoli**, więc równomiernie barwią całe wnętrze komórki jak zabarwiona woda!'
```

## Trzy doświadczenia laboratoryjne: światło jako przełącznik plastydów

Poniższe trzy obserwacje możesz wykonać w pracowni biologicznej lub w domu (część hodowlaną przygotowuje się $5\text{–}10$ dni przed zajęciami mikroskopowymi).

### Doświadczenie 1: Zieleniejąca bulwa ziemniaka (amyloplasty → chloroplasty)

**Problem badawczy:** Czy dostęp światła wywołuje przekształcenie bezbarwnych amyloplastów w zielone chloroplasty w bulwie ziemniaka?

**Układ doświadczalny:** Przekrój jedną świeżą, nieuszkodzoną bulwę ziemniaka na dwie równe połówki (dzięki temu obie próby mają identyczne geny i wiek).
- **Próba badawcza:** połówka ułożona skórką do góry na jasnym parapecie (dostęp światła dziennego).
- **Próba kontrolna:** druga połówka umieszczona w szczelnym, ciemnym kartonie dokładnie w tym samym pomieszczeniu (ta sama temperatura i wilgotność, brak światła).

Po $7\text{–}10$ dniach wykonaj żyletką bardzo cienkie skrawki z warstwy tuż pod skórką obu połówek i obejrzyj je pod mikroskopem świetlnym ($400\times$) w kropli wody, a osobno w kropli **płynu Lugola** (roztwór jodu w jodku potasu wykrywający skrobię).

**Obserwacje i wniosek:**
- W **próbie kontrolnej (ciemność)** komórki zawierają liczne bezbarwne **amyloplasty** wypełnione dużymi ziarnami skrobi (w płynie Lugola natychmiast ciemnieją na granatowoczarno). Brak jakichkolwiek zielonych struktur.
- W **próbie badawczej (światło)** skrobia w warstwie podskórnej uległa częściowemu rozkładowi, a w plastydach rozwinęły się błony tylakoidów z chlorofilem – **amyloplasty przekształciły się w chloroplasty**! Bulwa ziemniaka jest bowiem przekształconą **łodygą podziemną**, więc po odsłonięciu na słońce próbuje wrócić do roli zielonego pędu fotosyntetyzującego.

```callout
kind: uwaga
title: Dlaczego zieleniejącego ziemniaka NIE wolno jeść?
text: 'Sam chlorofil w zielonej skórce jest bezpieczny (jesz go codziennie w sałacie i szpinaku). Jednak światło uruchamia w odsłoniętej bulwie ziemniaka jednocześnie drugi, obronny szlak chemiczny: masową syntezę trującego glikoalkaloidu – **solaniny**. W naturze gorzka solanina chroni wystającą z ziemi bulwę przed zjedzeniem przez zwierzęta. Uwaga: **solanina nie rozkłada się podczas gotowania** w $100^\circ\text{C}$, a jej podwyższone stężenie przenika też głębiej w miąższ. Mocno zazielenionych ziemniaków nie należy spożywać!'
```

### Doświadczenie 2: Czerwieniejący owoc pomidora (chloroplasty → chromoplasty)

**Problem badawczy:** Jakie zmiany zachodzą w plastydach owocni pomidora podczas jego dojrzewania?

**Przebieg obserwacji:** Przygotuj dwa preparaty z cienkiego wycinka skórki i zewnętrznego miąższu: (1) z niedojrzałego, **zielonego pomidora** oraz (2) z dojrzałego, **czerwonego pomidora** tej samej odmiany (np. dojrzewającego przez kilka dni na ciepłym, jasnym parapecie). Obejrzyj preparaty bez barwienia pod mikroskopem ($100\times$ i $400\times$).

**Obserwacje i głębokie dlaczego:**
- W **zielonym pomidorze** widać gęsto ułożone, owalne, zielone **chloroplasty**. Dlaczego młody owoc jest zielony? Po pierwsze, sam prowadzi fotosyntezę i produkuje cukry potrzebne rozwijającym się nasionom. Po drugie, zieleń doskonale **maskuje go wśród liści**, aby zwierzęta nie zjadły owocu, zanim nasiona w środku dojrzeją!
- W **czerwonym pomidorze** zielone chloroplasty zniknęły – na ich miejscu widać intensywnie czerwone, wydłużone, igiełkowate i ziarniste **chromoplasty** pełne **likopenu**. Kiedy nasiona są już zdolne do kiełkowania, roślina (sterowana głównie gazowym hormonem dojrzewania – **etylenem** – oraz temperaturą i światłem) rozkłada chlorofil oraz grana tylakoidów, a uruchamia syntezę karotenoidów. Owoc zmienia barwę na jaskrawoczerwoną i mięknie, dając ptakom i ssakom wyraźny sygnał: *zjedz mnie i roznieś moje gotowe nasiona w nowe miejsce!*

### Doświadczenie 3: Etiolacja (wypłonienie) siewek w ciemności (etioplasty → chloroplasty)

```steps
title: 'Badanie etiolacji na siewkach rzeżuchy lub fasoli'
steps:
  - icon: 🌱
    title: '1. Dwie identyczne hodowle'
    text: 'Wyłóż dwa jednakowe spodki wilgotną watą i wysiej po $30$ nasion rzeżuchy (lub po $6$ namoczonych nasion fasoli). Pilnuj tej samej wilgotności i temperatury pokojowej dla obu spodków.'
  - icon: ☀️
    title: '2. Próba kontrolna vs próba badawcza'
    text: '**Spodek A (próba kontrolna)** postaw na jasnym parapecie. **Spodek B (próba badawcza)** przykryj szczelnym, nieprzezroczystym kartonem (całkowity brak światła). Obserwuj po $5\text{–}7$ dniach.'
  - icon: 📏
    title: '3. Porównaj wygląd i długość łodyżek'
    text: 'Zmierz średnią wysokość siewek i kolor liścieni. Siewki z parapetu są **niskie, krępe i ciemnozielone** (mają rozwinięte chloroplasty). Siewki z ciemności są **$2\text{–}3$ razy wyższe, cienkie, wiotkie i bladożółte** – zaszła **etiolacja**, a w ich komórkach zamiast chloroplastów powstały **etioplasty**.'
  - icon: 💡
    title: '4. Test odwracalności: zdejmij karton!'
    text: 'Postaw etiolowane siewki ze spodka B na słonecznym parapecie i sprawdź je po $12\text{–}24$ godzinach. Bladożółte liścienie wyraźnie **zazielenią się**, a szalone wydłużanie łodygi ustanie – światło przekształciło protochlorofilid w chlorofil i zamieniło **etioplasty w pełnowartościowe chloroplasty**!'
done: 'Rozumiesz już strategię przetrwania kiełkującej rośliny!'
```

**Głębokie dlaczego etiolacji:** Dlaczego siewka w ciemności nie produkuje chlorofilu, za to z całych sił wydłuża łodygę? Pomyśl o nasieniu zagrzebanym głęboko w glebie lub przykrytym grubą warstwą opadłych liści. W ciemności chlorofil byłby bezużyteczny, a jego budowa zmarnowałaby cenną energię z nasiona (co więcej, ostatni etap syntezy chlorofilu u roślin okrytonasiennych **wymaga fotonów światła**!). Dlatego w ciemności siewka przełącza się w **tryb ratunkowy (etiolacja)**: pakuje całą energię zapasową ze skrobi w błyskawiczne wydłużanie pędu w górę, a liście utrzymuje złożone, żeby łatwo przebić ziemię. Dopiero pierwsze promienie słońca są sygnałem: *udało się, przebiliśmy się na powierzchnię – uruchamiamy chloroplasty i otwieramy liście!*

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Dlaczego w doświadczeniu z etiolacją oba spodki muszą stać w tym samym pokoju?'
prompt: 'Uczennica postawiła próbę kontrolną rzeżuchy na słonecznym parapecie nad włączonym kaloryferem ($25^\circ\text{C}$), a próbę badawczą schowała do ciemnej, nieogrzewanej piwnicy ($10^\circ\text{C}$). Wskaż błąd metodyczny w tym doświadczeniu i wyjaśnij, dlaczego nie można na jego podstawie wyciągnąć pewnego wniosku o wpływie światła.'
hint: 'Zastanów się, ile zmiennych niezależnych różniło obie próby (powinna się różnić tylko JEDNA zmienna!).'
answer: 'Błędem metodycznym jest jednoczesna zmiana **dwóch czynników**: dostępu światła oraz **temperatury** ($25^\circ\text{C}$ vs $10^\circ\text{C}$). Temperatura silnie wpływa na tempo pracy enzymów i szybkość kiełkowania oraz wzrostu siewek. Gdyby rośliny w piwnicy wyrosły inaczej, nie dałoby się rozstrzygnąć, czy zadecydował brak światła, czy chłód. Aby wniosek był wiarygodny, obie próby muszą mieć **identyczną temperaturę i wilgotność**, a różnić się wyłącznie dostępem światła.'
```

```reveal
title: 'Zadanie 2: Korzeń marchewki, który wystawał nad ziemię'
prompt: 'Na grządce w ogrodzie górna część korzenia marchewki (tuż przy natce) wystawała nad ziemię i była wystawiona na słońce. Po wykopaniu okazało się, że dół marchewki jest intensywnie pomarańczowy, ale wystająca górna „główka” zrobiła się zielona. Jakie przekształcenie plastydów zaszło w górnej części korzenia?'
hint: 'Jakie plastydy nadają marchewce pomarańczową barwę, a jakie pojawiają się pod wpływem światła?'
answer: 'Pomarańczowa część korzenia marchewki pod ziemią zawiera liczne **chromoplasty** (bogate w pomarańczowy beta-karoten). W górnej części wystawionej na działanie światła słonecznego doszło do przekształcenia **chromoplastów (oraz proplastydów) w chloroplasty** zawierające zielony chlorofil – ten sam mechanizm plastyczności plastydów, który zachodzi w ziemniaku, potwierdza, że plastydy mogą zmieniać swoją funkcję w zależności od oświetlenia.'
```

```match
title: Dopasuj obserwację do właściwego przekształcenia plastydów
pairs:
  - { left: 'bulwa ziemniaka leżąca przez tydzień na słonecznym parapecie', right: 'amyloplasty (leukoplasty) -> chloroplasty' }
  - { left: 'niedojrzały zielony pomidor dojrzewający na słońcu', right: 'chloroplasty -> chromoplasty' }
  - { left: 'bladożółta siewka rzeżuchy wyjęta z ciemnej szafki na okno', right: 'etioplasty -> chloroplasty' }
  - { left: 'ziarno skrobi z miąższu ziemniaka zabarwione płynem Lugola na granatowo', right: 'wykrycie obecności skrobi w amyloplastach' }
```

```flashcards
title: Fiszki – plastydy pod mikroskopem i w doświadczeniach
cards:
  - { front: 'Czym są proplastydy?', back: 'Drobne, bezbarwne plastydy w młodych komórkach twórczych, z których mogą rozwinąć się wszystkie pozostałe typy plastydów.' }
  - { front: 'Jak wykryć bezbarwne amyloplasty w ziemniaku pod mikroskopem?', back: 'Dodać kroplę płynu Lugola (jod w jodku potasu) – obecna w amyloplastach skrobia natychmiast zabarwi się na granatowoczarno.' }
  - { front: 'Dlaczego nie wolno jeść zazielenionych ziemniaków nawet po ugotowaniu?', back: 'Światło obok chlorofilu pobudza syntezę toksycznej solaniny, która nie rozkłada się w temperaturze wrzenia wody (100°C).' }
  - { front: 'Co zawierają etioplasty i co się z nimi dzieje po włączeniu światła?', back: 'Zawierają bladożółty prekursor chlorofilu (protochlorofilid); po dostępie światła w ciągu kilku–kilkunastu godzin przekształcają się w zielone chloroplasty.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – plastydy i wpływ światła
questions:
  - question: 'Dlaczego wszystkie rodzaje plastydów w roślinie (chloroplasty, chromoplasty, amyloplasty, etioplasty) potrafią przekształcać się jedne w drugie?'
    options:
      - text: 'Ponieważ wywodzą się ze wspólnych niezróżnicowanych proplastydów, mają ten sam podstawowy plan budowy (podwójną błonę i własny DNA) i mogą przebudowywać swoją strukturę wewnętrzną pod wpływem światła i sygnałów rozwojowych.'
        correct: true
      - text: 'Ponieważ roślina pobiera gotowe chloroplasty lub chromoplasty bezpośrednio z gleby wraz z wodą.'
        feedback: 'Plastydy nigdy nie są pobierane z gleby – dzielą się wewnątrz komórek roślinnych i przekształcają z proplastydów.'
      - text: 'Ponieważ nie mają własnych błon i swobodnie mieszają się ze sobą w cytozolu.'
        feedback: 'Każdy plastyd jest otoczony podwójną błoną biologiczną (pamiątka po endosymbiozie).'
    explanation: 'Wspólne pochodzenie od proplastydów sprawia, że jeden typ plastydu może rozłożyć swoje dotychczasowe barwniki i błony oraz zbudować nowe, gdy zmieniają się warunki środowiska.'
  - question: 'Co odróżnia pod mikroskopem świetlnym czerwony barwnik w komórkach dojrzałego pomidora od fioletowego barwnika w komórkach skórki czerwonej cebuli?'
    options:
      - text: 'W pomidorze likopen znajduje się w oddzielnych, ziarnistych lub igiełkowatych chromoplastach, natomiast w czerwonej cebuli antocyjany są rozpuszczone równomiernie w soku wakuoli.'
        correct: true
      - text: 'W pomidorze barwnik jest rozpuszczony w ścianie komórkowej, a w cebuli znajduje się w mitochondriach.'
        feedback: 'Ani ściana komórkowa, ani mitochondria nie gromadzą likopenu czy antocyjanów.'
      - text: 'W obu roślinach barwnik znajduje się w chloroplastach i służy do fotosyntezy.'
        feedback: 'Dojrzały czerwony pomidor ma chromoplasty (nieprowadzące fotosyntezy), a skórka cebuli nie ma chloroplastów – jej kolor pochodzi z wakuoli.'
    explanation: 'Karotenoidy (w chromoplastach) są hydrofobowe i tworzą wyraźne skupiska w plastydach, podczas gdy antocyjany są rozpuszczalne w wodzie i wypełniają całą wakuolę.'
  - question: 'Jaki jest biologiczny sens zjawiska etiolacji u siewki kiełkującej głęboko pod ziemią (w całkowitej ciemności)?'
    options:
      - text: 'Siewka oszczędza energię na syntezie bezużytecznego w ciemności chlorofilu i kieruje zapasy z nasiona w gwałtowne wydłużanie łodygi ku górze, aby jak najszybciej dotrzeć do światła.'
        correct: true
      - text: 'Siewka celowo niszczy swoje etioplasty, aby zmienić się w organizm cudzożywny podobny do grzyba.'
        feedback: 'Siewka nie niszczy etioplastów – przeciwnie, utrzymuje w nich gotowy prekursor (protochlorofilid), aby natychmiast po przebiciu się na światło uruchomić fotosyntezę.'
      - text: 'W ciemności siewki zawsze rosną znacznie wolniej i są krótsze niż na świetle.'
        feedback: 'Etiolowane siewki są właśnie znacznie dłuższe (mocno wyciągnięte w górę) niż siewki rosnące na świetle.'
    explanation: 'Etiolacja to ewolucyjna strategia „wyścigu po słońce”: maksymalne wydłużenie pędu przy minimalnych kosztach na budowę liści i chlorofilu, dopóki roślina nie wyjdzie ponad glebę.'
  - question: 'Uczeń dodał kroplę płynu Lugola do cienkiego skrawka białego miąższu ziemniaka. Pod mikroskopem zobaczył liczne owalne ziarna, które natychmiast zabarwiły się na granatowoczarno. Jakie struktury i jaką substancję wykrył?'
    options:
      - text: 'Amyloplasty (leukoplasty) zawierające zapasową skrobię.'
        correct: true
      - text: 'Chromoplasty zawierające likopen.'
        feedback: 'Chromoplasty są czerwone lub pomarańczowe jeszcze przed barwieniem i nie reagują granatowo z jodem z płynu Lugola.'
      - text: 'Chloroplasty zawierające chlorofil.'
        feedback: 'W białym, podziemnym miąższu ziemniaka nie ma chloroplastów, a płyn Lugola jest klasycznym odczynnikiem na skrobię.'
    explanation: 'Jod zawarty w płynie Lugola wnika w spiralne łańcuchy skrobi (amylozy) i tworzy intensywnie granatowoczarny kompleks, ujawniając pod mikroskopem bezbarwne amyloplasty.'
```

## Podsumowanie

- Wszystkie **plastydy** są półautonomicznymi organellami (podwójna błona, własny DNA, rybosomy 70S) wywodzącymi się od wspólnych **proplastydów** i zdolnymi do wzajemnych przekształceń.
- Cztery główne formy to: **chloroplasty** (zielony chlorofil – fotosynteza), **chromoplasty** (żółte/pomarańczowe/czerwone karotenoidy – wabienie zapylaczy i roznosicieli nasion), **leukoplasty / amyloplasty** (bezbarwne – magazyn skrobi wykrywanej płynem Lugola) oraz **etioplasty** (bladożółty protochlorofilid w ciemności).
- Na świetle w bulwie ziemniaka **amyloplasty przekształcają się w chloroplasty** (jednocześnie powstaje toksyczna, odporna na gotowanie **solanina** – nie wolno jeść zazielenionych ziemniaków!).
- Podczas dojrzewania owocu pomidora **chloroplasty przekształcają się w chromoplasty** bogate w czerwony **likopen**, sygnalizując zwierzętom gotowość nasion do rozsiania.
- Brak światła wywołuje **etiolację** siewek (długie, blade łodyżki z **etioplastami**), co zwiększa szansę na przebicie się ku słońcu – po wystawieniu na światło etioplasty w ciągu kilku godzin zamieniają się w zielone **chloroplasty**.
