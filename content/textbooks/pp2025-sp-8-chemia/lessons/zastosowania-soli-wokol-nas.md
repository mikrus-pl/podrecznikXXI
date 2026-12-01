---
title: "Dziewięć soli, które zbudowały nasz świat"
requirements: ["VII.6"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz wzory i nazwy dziewięciu najważniejszych soli codziennego życia i przemysłu,'
  - 'wyjaśnisz, dlaczego właściwości fizyczne i chemiczne konkretnej soli decydują o jej zastosowaniu,'
  - 'wskażesz korzyści i zagrożenia dla środowiska związane z masowym stosowaniem niektórych soli (np. soli drogowej i fosforanów).'
keywords: [chlorek sodu, chlorek wapnia, azotan(V) potasu, siarczan(VI) wapnia, siarczan(VI) magnezu, węglan sodu, węglan wapnia, fosforan(V) sodu, fosforan(V) wapnia, sole]
---

## Sól to nie tylko solniczka na stole!

Gdy słyszysz słowo „sól”, przed oczami od razu staje biały proszek w kuchennej solniczce. Tymczasem dla chemika sól kuchenna ($\text{NaCl}$) to zaledwie jeden przedstawiciel ogromnej rodziny związków jonowych.

Rozejrzyj się dookoła: szyba w oknie powstała dzięki **węglanowi sodu**, ściany w pokoju wygładzono **siarczanem(VI) wapnia**, Twoje własne kości i zęby są twarde dzięki **fosforanowi(V) wapnia**, a zimowy chodnik odladza się **chlorkiem wapnia**. Poznaj dziewięć wyjątkowych soli – zobacz, gdzie je spotykamy i *dlaczego* każda z nich sprawdza się w swojej roli.

```scene
model: chemia/sole-skladanka
title: 'Dziewięć soli – dziewięć zadań'
caption: 'Na kartach wzór i jeden przykład użycia. Pod spodem wybrana sól: jej jony i to, co dzieje się z nią w wodzie (drobiny w zlewce są umowne – naprawdę jest ich ogromnie dużo). W trybie „Odkrywaj” kliknij kartę.'
height: 480
params: { widok: zastosowania, sol: nacl }
controls:
  - { id: srodowisko, label: Pokaż szkody dla środowiska, type: toggle, value: false }
steps:
  - title: Mapa dziewięciu soli
    text: 'Każda karta to jedna sól z tej lekcji. Pod kartami widać wybraną sól – tu chlorek sodu: jego jony i zachowanie w wodzie.'
    state: { sol: nacl, srodowisko: false }
  - title: Sól kuchenna rozpuszcza się
    text: '$\text{NaCl}$ dobrze rozpuszcza się w wodzie – jony $\text{Na}^+$ i $\text{Cl}^-$ rozchodzą się po całej zlewce. Roztwór o stężeniu $0{,}9\%$ to sól fizjologiczna.'
    state: { sol: nacl, srodowisko: false }
    focus: nacl
  - title: Sól, która pije wodę z powietrza
    text: '$\text{CaCl}_2$ jest **higroskopijny** – chłonie parę wodną. Dlatego jego granulki są w pochłaniaczach wilgoci, a na drogach działa nawet w silnym mrozie.'
    state: { sol: cacl2, srodowisko: false }
    focus: cacl2
  - title: Osad zamiast roztworu
    text: '$\text{CaCO}_3$ praktycznie nie rozpuszcza się w wodzie – w zlewce zostaje osad. Dlatego trwa w skałach wapiennych, marmurze i muszlach.'
    state: { sol: caco3, srodowisko: false }
    focus: caco3
  - title: Ten sam anion, inny kation
    text: '$\text{Na}_2\text{CO}_3$ ma ten sam anion węglanowy, ale rozpuszcza się dobrze. Pracuje w roztworze – w proszkach do prania i przy wytopie szkła.'
    state: { sol: na2co3, srodowisko: false }
    focus: na2co3
  - title: Gips
    text: '$\text{CaSO}_4$ rozpuszcza się słabo. Wyprażony i zmieszany z wodą szybko twardnieje – stąd gładzie, płyty gipsowo-kartonowe i opatrunki.'
    state: { sol: caso4, srodowisko: false }
    focus: caso4
  - title: Gdy soli jest za dużo
    text: 'Znak **!** stoi przy soli drogowej $\text{NaCl}$, saletrze $\text{KNO}_3$ i fosforanie(V) sodu $\text{Na}_3\text{PO}_4$. W nadmiarze zasalają glebę albo trafiają do rzek i jezior, gdzie wywołują zakwit glonów (eutrofizację).'
    state: { sol: kno3, srodowisko: true }
  - title: Twoja kolej
    text: 'Przejdź do „Odkrywaj” i kliknij oba fosforany(V): sodu i wapnia. Porównaj, co dzieje się z nimi w wodzie – ta obserwacja przyda się w zagadce 2.'
    state: { sol: na3po4, srodowisko: false }
parts:
  - id: nacl
    name: Chlorek sodu NaCl
    text: 'Sól kuchenna i kamienna (Wieliczka, Bochnia, Kłodawa). Przyprawa i konserwant, roztwór $0{,}9\%$ to sól fizjologiczna, surowiec do produkcji $\text{NaOH}$ i chloru; zimą topi lód na drogach.'
  - id: cacl2
    name: Chlorek wapnia CaCl₂
    text: 'Silnie higroskopijny – pochłania wilgoć (osuszacze w łazienkach i piwnicach). Topi lód także w silnym mrozie, poniżej $-10^\circ\text{C}$, a rozpuszczając się, wydziela ciepło.'
  - id: kno3
    name: Azotan(V) potasu KNO₃
    text: 'Saletra potasowa: nawóz z azotem i potasem, peklowanie mięsa, pirotechnika – przy silnym ogrzewaniu wydziela tlen.'
  - id: caso4
    name: Siarczan(VI) wapnia CaSO₄
    text: 'Gips: po wyprażeniu i zmieszaniu z wodą szybko twardnieje. Gładzie, płyty gipsowo-kartonowe, opatrunki, odlewy dentystyczne i rzeźby.'
  - id: mgso4
    name: Siarczan(VI) magnezu MgSO₄
    text: 'Sól gorzka (Epsom): leki, sole do kąpieli, nawóz do iglaków – magnez jest centralnym atomem chlorofilu.'
  - id: na2co3
    name: Węglan sodu Na₂CO₃
    text: 'Soda kalcynowana: obniża temperaturę topnienia piasku przy wytopie szkła, zmiękcza wodę w proszkach do prania, przydaje się w papiernictwie.'
  - id: caco3
    name: Węglan wapnia CaCO₃
    text: 'Wapień, marmur, kreda, muszle i skorupki jaj. Praktycznie nierozpuszczalny w wodzie; reaguje z kwasami, więc odkwasza glebę. Surowiec do cementu.'
  - id: na3po4
    name: Fosforan(V) sodu Na₃PO₄
    text: 'Dobrze rozpuszczalny: przemysłowe odtłuszczanie i zmiękczanie wody kotłowej (wiąże jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$). W nadmiarze w wodach powoduje eutrofizację.'
  - id: ca3po42
    name: Fosforan(V) wapnia Ca₃(PO₄)₂
    text: 'Twardy i nierozpuszczalny w wodzie – budulec kości i szkliwa zębów. W przyrodzie jako fosforyty, z których przemysł robi rozpuszczalne nawozy.'
```

## Grupa 1: Kuchnia, zima i walka z wilgocią – chlorki

### 1. Chlorek sodu – NaCl (sól kamienna, sól kuchenna)
To najbardziej znana sól świata, wydobywana m.in. w polskich kopalniach w Wieliczce, Bochni i Kłodawie.
- **Przyprawa i konserwant żywności:** nadaje potrawom słony smak, a w dużym stężeniu „wyciąga” wodę z komórek bakterii, dzięki czemu kiszonki, ryby i wędliny nie psują się tak szybko.
- **Sól fizjologiczna w medycynie:** wodny roztwór $\text{NaCl}$ o stężeniu $0{,}9\%$ ma takie samo stężenie jak płyny w naszym organizmie – dlatego używa się go do kroplówek, inhalacji oraz bezpiecznego przemywania oczu i ran.
- **Surowiec chemiczny:** z solanki (roztworu $\text{NaCl}$) przemysł produkuje m.in. wodorotlenek sodu ($\text{NaOH}$), chlor i sodę.
- **Zimowe utrzymanie dróg:** rozpuszczony w wodzie obniża jej temperaturę zamarzania do około $-10^\circ\text{C}$, co topi gołoledź.

### 2. Chlorek wapnia – CaCl₂
Wygląda podobnie do soli kuchennej, ale ma dwie supermoce, których $\text{NaCl}$ nie posiada!
- **Posypywanie dróg w silne mrozy:** gdy temperatura spada poniżej $-10^\circ\text{C}$, zwykła sól kuchenna przestaje działać. Tymczasem $\text{CaCl}_2$ obniża temperaturę zamarzania wody znacznie mocniej (działa nawet przy $-20^\circ\text{C}$ czy $-30^\circ\text{C}$), a podczas rozpuszczania wydziela ciepło, błyskawicznie roztapiając grubą warstwę lodu.
- **Pochłaniacze wilgoci i osuszacze:** chlorek wapnia jest silnie **higroskopijny** – chłonie parę wodną prosto z powietrza, aż sam zamieni się w roztwór. Dlatego białe granulki $\text{CaCl}_2$ znajdziesz w domowych pochłaniaczach wilgoci w łazienkach i piwnicach oraz w laboratoryjnych osuszaczach gazów.
- **Przemysł spożywczy:** w małych, bezpiecznych ilościach pomaga ścinać mleko podczas produkcji serów i utrzymuje jędrność warzyw w przetworach.

```callout
kind: ciekawostka
title: 'Co to znaczy, że sól jest higroskopijna?'
text: 'Substancja **higroskopijna** mocno przyciąga cząsteczki pary wodnej z otoczenia. Jeśli zostawisz kryształki $\text{CaCl}_2$ na otwartym spodeczku w wilgotnym pokoju, po kilku godzinach zamiast proszku zobaczysz kałużę roztworu – sól sama „ściągnie” wodę z powietrza!'
```

## Grupa 2: Skały, szkło i budownictwo – węglany i siarczan wapnia

### 3. Węglan wapnia – CaCO₃
To jeden z najważniejszych minerałów skorupy ziemskiej – biała, praktycznie **nierozpuszczalna w wodzie** sól.
- **Skały i przyroda:** buduje skały wapienne (np. Jurę Krakowsko-Częstochowską), szlachetny marmur, kredę piszącą, perły, koralowce, muszle ślimaków i skorupki jaj ptasich.
- **Budownictwo:** służy do produkcji cementu, zapraw budowlanych, a jako marmur – do wykonywania schodów, blatów i rzeźb.
- **Odkwaszanie gleb w rolnictwie:** węglan wapnia reaguje z kwasami zawartymi w zbyt kwaśnej glebie, podnosząc jej $\text{pH}$ do poziomu sprzyjającego wzrostowi zbóż i warzyw.
- **Higiena:** drobno zmielony $\text{CaCO}_3$ bywa łagodnym składnikiem ściernym w pastach do zębów.

### 4. Węglan sodu – Na₂CO₃ (soda kalcynowana, soda piorąca)
W przeciwieństwie do węglanu wapnia dobrze rozpuszcza się w wodzie, dając roztwór o odczynie zasadowym.
- **Produkcja szkła:** to fundament hutnictwa szkła! Piasek kwarcowy ($\text{SiO}_2$) topi się dopiero powyżej $1700^\circ\text{C}$, ale dodanie $\text{Na}_2\text{CO}_3$ drastycznie obniża temperaturę topnienia i pozwala wytapiać szyby, butelki oraz słoiki.
- **Proszki do prania i środki czystości:** zmiękcza twardą wodę i wspomaga rozbijanie tłustych plam.
- **Przemysł papierniczy i tekstylny:** wykorzystywany podczas produkcji celulozy i barwienia tkanin.

### 5. Siarczan(VI) wapnia – CaSO₄ (gips)
W przyrodzie występuje w postaci gipsu i półprzezroczystego alabastru. Jego sekret tkwi w wodzie krystalicznej: po wyprażeniu w piecu zamienia się w biały proszek (gips palony), który po dolaniu wody szybko twardnieje, odtwarzając zbitą, gładką strukturę.
- **Budownictwo:** gładzie szpachlowe, tynki oraz płyty gipsowo-kartonowe do stawiania ścian działowych.
- **Medycyna i stomatologia:** opatrunki gipsowe unieruchamiające złamane kości (dziś coraz częściej obok lekkich opatrunków z tworzyw) oraz precyzyjne odlewy szczęki u dentysty.
- **Sztuka:** rzeźbiarstwo, sztukateria i odlewy modeli.

## Grupa 3: Ogród, medycyna i Twoje kości – MgSO₄, KNO₃ i fosforany

### 6. Siarczan(VI) magnezu – MgSO₄ (sól gorzka, sól Epsom)
Swoją tradycyjną nazwę zawdzięcza bardzo gorzkiemu smakowi oraz angielskiemu miastu Epsom, gdzie ją odkryto.
- **Medycyna i kosmetyka:** stosowany w lekach przeczyszczających, kroplówkach uzupełniających magnez, okładach zmniejszających obrzęki oraz w solach do kąpieli rozluźniających zmęczone mięśnie.
- **Ogrodnictwo (nawozy do iglaków):** dostarcza roślinom **magnezu**, który jest centralnym atomem cząsteczki zielonego barwnika – chlorofilu! Dzięki nawożeniu $\text{MgSO}_4$ igły świerków i tui pozostają soczyście zielone zamiast brązowieć.

### 7. Azotan(V) potasu – KNO₃ (saletra potasowa)
Dobrze rozpuszczalna w wodzie sól o trzech bardzo różnych zastosowaniach.
- **Nawozy mineralne:** dostarcza roślinom jednocześnie dwa pierwiastki niezbędne do szybkiego wzrostu – azot i potas.
- **Konserwacja żywności:** używana do peklowania mięsa – chroni przed groźnymi bakteriami (m.in. jadem kiełbasianym) i utrwala różową barwę wędlin.
- **Pirotechnika:** podczas silnego ogrzewania wydziela tlen, który gwałtownie podtrzymuje spalanie, dlatego wchodzi w skład sztucznych ogni (fajerwerków) oraz dawnego czarnego prochu.

### 8. Fosforan(V) sodu – Na₃PO₄
Dobrze rozpuszczalna sól o odczynie zasadowym i silnych właściwościach myjących.
- **Środki czyszczące i odtłuszczające:** świetnie usuwa zaschnięty tłuszcz i osady, dlatego stosuje się go w preparatach przemysłowych (np. do mycia powierzchni przed malowaniem).
- **Zmiękczanie wody:** wiąże rozpuszczone w wodzie jony wapnia i magnezu, zapobiegając osadzaniu się kamienia kotłowego w rurach i przemysłowych kotłach.
- **Dodatki technologiczne:** w ściśle kontrolowanych, małych dawkach pełni rolę regulatora kwasowości i stabilizatora w przetwórstwie spożywczym (np. w serkach topionych).

### 9. Fosforan(V) wapnia – Ca₃(PO₄)₂
W przeciwieństwie do fosforanu(V) sodu jest **nierozpuszczalny w wodzie** i niezwykle twardy – na całe szczęście!
- **Budulec naszych kości i zębów:** właśnie ten związek (w postaci minerału hydroksyapatytu) tworzy twardy szkielet mineralny kości oraz szkliwa zębów. Gdyby rozpuszczał się w wodzie, nie moglibyśmy istnieć!
- **Surowiec do nawozów fosforowych:** w przyrodzie występuje jako skały zwane **fosforytami**. Ponieważ sam $\text{Ca}_3(\text{PO}_4)_2$ nie rozpuszcza się w wodzie, rośliny nie mogłyby go pobrać bezpośrednio – przemysł przerabia więc fosforyty kwasem siarkowym(VI) lub fosforowym(V) na rozpuszczalne nawozy (np. superfosfat).

```callout
kind: uwaga
title: Kiedy pomocne sole szkodzą środowisku?
text: 'Nawet bardzo pożyteczne sole mogą szkodzić przyrodzie, gdy trafiają do niej w nadmiarze. **Sól drogowa ($\text{NaCl}$)** spływająca z jezdni powoduje suszę fizjologiczną u drzew przydrożnych i przyspiesza korozję aut. Z kolei nadmiar **fosforanów** (np. z detergentów zawierających $\text{Na}_3\text{PO}_4$) oraz **azotanów(V)** (np. z wypłukiwanych nawozów z $\text{KNO}_3$) w rzekach i jeziorach prowadzi do **eutrofizacji** – gwałtownego zakwitu glonów i sinic, które zabierają tlen rybom. Dlatego w domowych proszkach do prania od lat zastępuje się fosforany bezpieczniejszymi związkami!'
```

## Ściągawka – wszystkie 9 soli w jednej tabeli

| Wzór | Nazwa systematyczna (i zwyczajowa) | Kluczowa cecha | Główne zastosowania |
|---|---|---|---|
| $\text{NaCl}$ | chlorek sodu (sól kuchenna, kamienna) | słony smak, dobrze rozpuszczalny | przyprawa, konserwant, sól fizjologiczna $0{,}9\%$, surowiec chemiczny |
| $\text{CaCl}_2$ | chlorek wapnia | silnie higroskopijny, topi lód w silnym mrozie | odladzanie dróg poniżej $-10^\circ\text{C}$, pochłaniacze wilgoci, serowarstwo |
| $\text{KNO}_3$ | azotan(V) potasu (saletra potasowa) | bogaty w N i K, wydziela tlen przy ogrzewaniu | nawozy mineralne, peklowanie mięsa, pirotechnika |
| $\text{CaSO}_4$ | siarczan(VI) wapnia (gips) | po wyprażeniu i zmieszaniu z wodą szybko twardnieje | gips budowlany, płyty g-k, opatrunki gipsowe, rzeźbiarstwo |
| $\text{MgSO}_4$ | siarczan(VI) magnezu (sól gorzka, Epsom) | gorzki smak, źródło magnezu | medycyna, kosmetyczne sole do kąpieli, nawozy do iglaków |
| $\text{Na}_2\text{CO}_3$ | węglan sodu (soda kalcynowana) | rozpuszczalny, obniża temp. topnienia piasku | produkcja szkła, proszki do prania, przemysł papierniczy |
| $\text{CaCO}_3$ | węglan wapnia (wapień, marmur, kreda) | nierozpuszczalny w wodzie, reaguje z kwasami | budownictwo, cement, kreda, muszle, odkwaszanie gleb |
| $\text{Na}_3\text{PO}_4$ | fosforan(V) sodu | silnie odtłuszcza i wiąże jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ | przemysłowe środki czyszczące, zmiękczanie wody, dodatki technologiczne |
| $\text{Ca}_3(\text{PO}_4)_2$ | fosforan(V) wapnia (fosforyty) | bardzo twardy, nierozpuszczalny w wodzie | główny budulec kości i zębów, surowiec do nawozów fosforowych |

## Połącz i utrwal wszystkie 9 soli

```match
title: Połącz wzór soli z jej charakterystycznym zastosowaniem
pairs:
  - { left: '$\text{NaCl}$', right: 'sól fizjologiczna $0{,}9\%$ do kroplówek i konserwant żywności' }
  - { left: '$\text{CaCl}_2$', right: 'granulki w domowym pochłaniaczu wilgoci i odladzanie w silny mróz' }
  - { left: '$\text{KNO}_3$', right: 'nawóz azotowo-potasowy, peklowanie mięsa i składnik fajerwerków' }
  - { left: '$\text{CaSO}_4$', right: 'opatrunki usztywniające złamane kości i gładzie budowlane' }
  - { left: '$\text{MgSO}_4$', right: 'sól gorzka do kąpieli i nawóz zapobiegający brązowieniu iglaków' }
  - { left: '$\text{Na}_2\text{CO}_3$', right: 'niezbędny składnik przy wytopie szkła oraz w proszkach do prania' }
  - { left: '$\text{CaCO}_3$', right: 'skały wapienne, marmur, muszle i odkwaszanie zakwaszonych gleb' }
  - { left: '$\text{Na}_3\text{PO}_4$', right: 'silne odtłuszczanie przemysłowe i zmiękczanie wody w kotłowniach' }
  - { left: '$\text{Ca}_3(\text{PO}_4)_2$', right: 'mineralny budulec kości i szkliwa zębów oraz surowiec z fosforytów' }
```

```flashcards
title: Fiszki – 9 soli wokół nas (odwracaj i sprawdzaj z pamięci!)
cards:
  - { front: '$\text{NaCl}$ – nazwa i 3 zastosowania', back: 'Chlorek sodu (sól kamienna): przyprawa i konserwant, $0{,}9\%$ sól fizjologiczna w medycynie, surowiec chemiczny (produkcja $\text{NaOH}$ i chloru).' }
  - { front: '$\text{CaCl}_2$ – nazwa i 2 zastosowania', back: 'Chlorek wapnia: odladzanie dróg przy silnych mrozach (poniżej $-10^\circ\text{C}$) oraz pochłaniacze wilgoci (silnie higroskopijny).' }
  - { front: '$\text{KNO}_3$ – nazwa i 3 zastosowania', back: 'Azotan(V) potasu (saletra potasowa): nawozy mineralne (źródło N i K), peklowanie mięsa, mieszaniny pirotechniczne.' }
  - { front: '$\text{CaSO}_4$ – nazwa i 3 zastosowania', back: 'Siarczan(VI) wapnia (gips): gładzie i płyty gipsowo-kartonowe, opatrunki gipsowe w medycynie, rzeźbiarstwo i odlewy.' }
  - { front: '$\text{MgSO}_4$ – nazwa i 3 zastosowania', back: 'Siarczan(VI) magnezu (sól gorzka, Epsom): medycyna (środek przeczyszczający, okłady), kosmetyczne sole do kąpieli, nawozy magnezowe do iglaków.' }
  - { front: '$\text{Na}_2\text{CO}_3$ – nazwa i 3 zastosowania', back: 'Węglan sodu (soda kalcynowana): produkcja szkła, proszki do prania i środki czyszczące, przemysł papierniczy.' }
  - { front: '$\text{CaCO}_3$ – nazwa i 3 zastosowania', back: 'Węglan wapnia: skały wapienne, marmur i muszle, produkcja cementu i kredy, odkwaszanie gleb w rolnictwie.' }
  - { front: '$\text{Na}_3\text{PO}_4$ – nazwa i 2 zastosowania', back: 'Fosforan(V) sodu: przemysłowe środki odtłuszczające i zmiękczanie wody kotłowej (wiąże jony wapnia i magnezu), dodatki technologiczne.' }
  - { front: '$\text{Ca}_3(\text{PO}_4)_2$ – nazwa i 2 zastosowania', back: 'Fosforan(V) wapnia: główny budulec mineralny kości i zębów oraz skały fosforytowe służące do produkcji nawozów fosforowych.' }
```

## Zadania detektywistyczne

```reveal
title: Zagadka 1 – mróz -22 °C na lotnisku
prompt: 'Na pasie startowym pojawił się lód, a termometr pokazuje $-22^\circ\text{C}$. Pracownik ma do wyboru worki z $\text{NaCl}$ oraz worki z $\text{CaCl}_2$. Którą sól powinien wybrać i dlaczego? Podaj dwa argumenty.'
hint: 'Przypomnij sobie, do jakiej temperatury działa zwykła sól kuchenna oraz co dzieje się z ciepłem podczas rozpuszczania chlorku wapnia.'
answer: 'Należy wybrać **chlorek wapnia ($\text{CaCl}_2$)**. Po pierwsze, zwykły $\text{NaCl}$ przestaje topić lód w okolicach $-10^\circ\text{C}$, podczas gdy $\text{CaCl}_2$ działa nawet przy mrozach sięgających $-20^\circ\text{C}$ do $-30^\circ\text{C}$. Po drugie, rozpuszczaniu $\text{CaCl}_2$ w wodzie towarzyszy wydzielanie ciepła, co znacznie przyspiesza topnienie warstwy lodu.'
```

```reveal
title: 'Zagadka 2 – dwa fosforany, dwa zupełnie różne światy'
prompt: 'Porównaj **fosforan(V) sodu** ($\text{Na}_3\text{PO}_4$) i **fosforan(V) wapnia** ($\text{Ca}_3(\text{PO}_4)_2$). Która z tych soli rozpuszcza się w wodzie, a która nie? Wyjaśnij, jak ta jedna różnica przekłada się na ich role w przyrodzie i technice.'
answer: '**Fosforan(V) sodu ($\text{Na}_3\text{PO}_4$)** dobrze rozpuszcza się w wodzie, dzięki czemu może pracować w roztworach czyszczących i zmiękczać wodę (wiążąc jony wapnia i magnezu). Natomiast **fosforan(V) wapnia ($\text{Ca}_3(\text{PO}_4)_2$)** jest w wodzie nierozpuszczalny i twardy – dzięki temu świetnie sprawdza się jako trwały budulec mineralny naszych kości i zębów, choć w rolnictwie trzeba go najpierw przerobić na rozpuszczalne nawozy.'
```

## Sprawdź się

```quiz
title: Sprawdź się – dziewięć soli wokół nas
questions:
  - question: Która sól jest głównym budulcem mineralnym ludzkich kości i szkliwa zębów?
    options:
      - text: 'fosforan(V) wapnia, $\text{Ca}_3(\text{PO}_4)_2$'
        correct: true
      - text: 'węglan wapnia, $\text{CaCO}_3$'
        feedback: 'Węglan wapnia buduje muszle ślimaków i skorupki jaj ptasich, ale kości i zęby kręgowców zawdzięczają twardość fosforanowi(V) wapnia!'
      - text: 'siarczan(VI) wapnia, $\text{CaSO}_4$'
        feedback: 'Z siarczanu(VI) wapnia (gipsu) robimy zewnętrzny opatrunek na złamaną kość, ale sama kość jest zbudowana z fosforanu(V) wapnia.'
      - text: 'chlorek wapnia, $\text{CaCl}_2$'
        feedback: Chlorek wapnia jest silnie rozpuszczalny i higroskopijny – kości z niego szybko by się rozpuściły!
  - question: Która z wymienionych soli służy jako ważny surowiec do wytopu szkła oraz składnik proszków do prania?
    options:
      - text: 'węglan sodu, $\text{Na}_2\text{CO}_3$'
        correct: true
      - text: 'chlorek sodu, $\text{NaCl}$'
        feedback: 'Chlorek sodu to sól kuchenna – do wytopu szkła używa się sody kalcynowanej, czyli węglanu sodu.'
      - text: 'siarczan(VI) magnezu, $\text{MgSO}_4$'
        feedback: 'Siarczan(VI) magnezu to sól gorzka, znana z kosmetyki, medycyny i nawozów do iglaków.'
      - text: 'azotan(V) potasu, $\text{KNO}_3$'
        feedback: 'Azotan(V) potasu (saletra potasowa) to nawóz, konserwant mięsa i składnik pirotechniki.'
  - question: Dlaczego ogrodnicy podsypują brązowiejące iglaki roztworem siarczanu(VI) magnezu (MgSO₄)?
    options:
      - text: 'Ponieważ dostarcza im magnezu, który jest niezbędnym składnikiem chlorofilu.'
        correct: true
      - text: Ponieważ całkowicie wysusza glebę wokół korzeni.
        feedback: 'Pochłanianiem wilgoci słynie chlorek wapnia, a rola siarczanu(VI) magnezu w ogrodzie polega na dostarczaniu magnezu i siarki.'
      - text: Ponieważ zamienia glebę w twardy gips chroniący przed mrozem.
        feedback: 'Gips to siarczan(VI) wapnia, a nie magnezu!'
  - question: 'Która właściwość sprawia, że chlorek wapnia (CaCl₂) idealnie nadaje się do domowych pochłaniaczy wilgoci?'
    options:
      - text: silna higroskopijność (zdolność pochłaniania pary wodnej z powietrza)
        correct: true
      - text: wydzielanie tlenu podczas ogrzewania
        feedback: 'Wydzielaniem tlenu przy ogrzewaniu charakteryzuje się saletra potasowa (KNO₃), a nie chlorek wapnia.'
      - text: całkowita nierozpuszczalność w wodzie
        feedback: Chlorek wapnia jest bardzo dobrze rozpuszczalny w wodzie – właśnie dlatego chłonie wilgoć z powietrza.
  - question: Dlaczego w domowych proszkach do prania ogranicza się dziś stosowanie fosforanu(V) sodu (Na₃PO₄)?
    options:
      - text: Ponieważ fosforany ze ścieków powodują zakwity glonów i eutrofizację jezior oraz rzek.
        correct: true
      - text: Ponieważ fosforan(V) sodu nie rozpuszcza się w wodzie i niszczy pralki.
        feedback: Fosforan(V) sodu świetnie się rozpuszcza i znakomicie zmiękcza wodę – problemem jest jego nadmiar w środowisku wodnym!
      - text: Ponieważ jest silnie wybuchowy w kontakcie z tkaninami.
        feedback: Fosforan(V) sodu nie jest wybuchowy – głównym powodem ograniczeń jest ochrona wód przed zakwitami glonów.
```

## Podsumowanie

- Zastosowanie każdej soli wynika wprost z jej właściwości – rozpuszczalności, twardości, higroskopijności lub obecności ważnych pierwiastków ($\text{N}$, $\text{P}$, $\text{K}$, $\text{Mg}$, $\text{Ca}$).
- **Chlorki:** $\text{NaCl}$ to przyprawa, konserwant i $0{,}9\%$ sól fizjologiczna; $\text{CaCl}_2$ działa w silnym mrozie i pochłania wilgoć.
- **Węglany i gips:** $\text{CaCO}_3$ buduje skały wapienne, marmur i muszle oraz odkwasza gleby; $\text{Na}_2\text{CO}_3$ umożliwia wytop szkła i pranie; $\text{CaSO}_4$ tworzy twardniejący gips budowlany i opatrunkowy.
- **Sól gorzka i saletra:** $\text{MgSO}_4$ pomaga w medycynie, kosmetyce i chroni iglaki przed brązowieniem; $\text{KNO}_3$ jest nawozem, środkiem do peklowania mięsa i składnikiem pirotechniki.
- **Fosforany:** rozpuszczalny $\text{Na}_3\text{PO}_4$ zmiękcza wodę i odtłuszcza (ale szkodzi wodom, powodując eutrofizację), a twardy i nierozpuszczalny $\text{Ca}_3(\text{PO}_4)_2$ buduje nasze kości i zęby.
