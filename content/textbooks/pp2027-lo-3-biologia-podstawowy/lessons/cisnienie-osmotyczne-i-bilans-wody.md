---
title: "Ciśnienie osmotyczne płynów ustrojowych i bilans wody: jak ciało broni się przed odwodnieniem?"
requirements: ["VIII.3", "VIII.4"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest ciśnienie osmotyczne płynów ustrojowych oraz dlaczego komórki zwierzęce wymagają środowiska izotonicznego,
  - zestawisz źródła pozyskiwania wody (w tym wodę metaboliczną) oraz drogi jej utraty w dobowym bilansie wodnym człowieka,
  - opiszesz fizjologiczne skutki odwodnienia podczas upału i intensywnego wysiłku fizycznego,
  - sformułujesz oparte na biologii zasady skutecznego i bezpiecznego nawadniania, uwzględniając rolę elektrolitów i ryzyko hiponatremii.
keywords: [osmoza, ciśnienie osmotyczne, osmolarność, roztwór izotoniczny, bilans wody, woda metaboliczna, odwodnienie, elektrolity, hiponatremia]
---

## Dlaczego kroplówka nigdy nie zawiera czystej wody?

Wyobraź sobie pacjenta trafiającego na szpitalny oddział ratunkowy z powodu silnego odwodnienia. Pierwsza myśl wydaje się oczywista: skoro organizmowi brakuje wody, podajmy mu do żyły litr czystej, sterylnej wody destylowanej!

Taki błąd skończyłby się jednak tragedią. W ciągu kilkudziesięciu sekund od podania czystej wody do żyły krwinki czerwone pacjenta zaczęłyby gwałtownie pęcznieć i pękać. Z tego powodu w medycynie do nawadniania dożylnego stosuje się nie czystą wodę, lecz **sól fizjologiczną** – wodny roztwór chlorku sodu o stężeniu dokładnie **$0{,}9\%\text{ NaCl}$** (czyli $9\text{ g}$ soli w $1\text{ litrze}$ roztworu).

Dlaczego ta niepozorna domieszka soli decyduje o życiu i śmierci komórek? Odpowiedź kryje się w jednym z najważniejszych zjawisk fizykochemicznych biologii: **osmozie** i **ciśnieniu osmotycznym**.

## Głębokie dlaczego: ciśnienie osmotyczne na chłopski rozum

Każda komórka Twojego ciała jest otoczona **błoną komórkową**, która działa jak wybiórcza bramka (błona półprzepuszczalna): malutkie cząsteczki wody przenikają przez nią stosunkowo swobodnie, natomiast większość rozpuszczonych jonów (np. $\text{Na}^+$, $\text{Cl}^-$, $\text{K}^+$) oraz większych cząsteczek (białek, cukrów) nie może przez nią przejść bez specjalnych transporterów.

Teraz wyobraź sobie, że po dwóch stronach takiej błony znajdują się roztwory o różnym stężeniu soli. Cząsteczki wody są w nieustannym ruchu termicznym. Po tej stronie błony, gdzie rozpuszczono mniej jonów, znajduje się statystycznie więcej wolnych cząsteczek wody uderzających w błonę w każdej sekundzie – dlatego w bilansie netto więcej wody przenika **w stronę roztworu bardziej stężonego**, stopniowo go rozcieńczając. Ten spontaniczny ruch wody przez błonę półprzepuszczalną to **osmoza**.

Im więcej cząstek substancji rozpuszczono w litrze płynu, tym silniej taki płyn „przyciąga” wodę przez błonę – mówimy, że ma wyższe **ciśnienie osmotyczne** (w medycynie najczęściej wyrażane jako **osmolarność** w miliosmolach na litr, $\text{mOsm/l}$).

```callout
kind: definicja
title: Ciśnienie osmotyczne i izotonia płynów ustrojowych
text: '**Ciśnienie osmotyczne** roztworu zależy od liczby cząstek (jonów i cząsteczek) rozpuszczonych w jednostce objętości wody: im większe stężenie cząstek, tym wyższe ciśnienie osmotyczne i tym silniej roztwór przyciąga wodę. U zdrowego człowieka osmolarność osocza krwi, płynu tkankowego i wnętrza komórek utrzymuje się w wąskim, bezpiecznym przedziale **$280\text{–}300\text{ mOsm/l}$**, co odpowiada roztworowi **$0{,}9\%\text{ NaCl}$**.'
```

### Co dzieje się z krwinką czerwoną w trzech różnych roztworach?

Komórki roślinne posiadają sztywną celulozową ścianę komórkową, która chroni je przed rozsadzeniem. Komórki zwierzęce – w tym Twoje krwinki czerwone (erytrocyty) i neurony w mózgu – **nie mają ściany komórkowej**! Są otoczone wyłącznie cienką, delikatną błoną białkowo-lipidową. Zobacz, co dzieje się z erytrocytem, gdy otoczenie przestaje być izotoniczne:

```scene
model: biologia/blona-plynna-mozaika-i-plazmoliza
title: Krwinka czerwona w trzech roztworach
caption: 'Model bez skali. Żółte kropki to cząstki rozpuszczone (jony), błękitne strzałki – woda przechodząca przez błonę w obie strony; grubsza strzałka oznacza większy strumień. Po pęknięciu krwinki scena przy zmianie roztworu pokazuje nową krwinkę.'
height: 470
start: steps
params: { widok: osmoza, komorka: erytrocyt, roztwor: izo }
controls:
  - id: roztwor
    label: Roztwór na zewnątrz
    type: choice
    value: izo
    options: [{ value: hipo, label: hipotoniczny }, { value: izo, label: izotoniczny }, { value: hiper, label: hipertoniczny }]
steps:
  - title: Sól fizjologiczna
    text: 'Krwinka pływa w $0{,}9\%$ $\text{NaCl}$. Po obu stronach błony jest tyle samo cząstek rozpuszczonych w tej samej objętości wody – ciśnienie osmotyczne jest równe. Woda przechodzi w obie strony w tym samym tempie.'
    state: { roztwor: izo }
  - title: Dwa równe strumienie
    text: 'Równowaga nie oznacza bezruchu. Cząsteczki wody stale przechodzą przez błonę, tylko tyle samo w każdą stronę. Dlatego objętość krwinki się nie zmienia.'
    focus: woda
    state: { roztwor: izo }
  - title: Czysta woda w żyle
    text: 'Teraz wokół krwinki jest czysta woda. Na zewnątrz nie ma jonów, więc w błonę uderza stamtąd więcej wolnych cząsteczek wody niż od środka. Przeważa strumień **do krwinki**: pęcznieje, a jej błona pęka. To **hemoliza**.'
    state: { roztwor: hipo }
  - title: Dlaczego nic jej nie zatrzymało?
    text: 'Komórkę roślinną w wodzie podtrzymuje ściana komórkowa. Krwinka ma tylko cienką błonę, więc napływ wody nie ma się na czym zatrzymać.'
    focus: krwinka
    state: { roztwor: hipo }
  - title: Woda morska
    text: 'W wodzie morskiej (ok. $3{,}5\%$ soli) cząstek rozpuszczonych na zewnątrz jest prawie cztery razy więcej niż w krwince. Przeważa strumień wody **z krwinki** – komórka się kurczy i marszczy.'
    state: { roztwor: hiper }
  - title: Twoja kolej
    text: 'Wróć do roztworu izotonicznego, a potem wybieraj pozostałe. Zanim klikniesz, przewidź, która strzałka zgrubieje.'
    state: { roztwor: izo }
parts:
  - id: krwinka
    name: Krwinka czerwona (erytrocyt)
    text: 'Komórka bez ściany komórkowej. Jej objętość zależy od tego, ile wody przejdzie przez błonę.'
  - id: roztwor
    name: Roztwór wokół krwinki
    text: 'Im więcej kropek, tym więcej cząstek rozpuszczonych i tym wyższe ciśnienie osmotyczne roztworu.'
  - id: woda
    name: Przepływ wody
    text: 'Woda przechodzi przez błonę w obie strony. Przepływ netto idzie do roztworu o wyższym ciśnieniu osmotycznym.'
```

```text
  ROZTWOR HIPOTONICZNY      ROZTWOR IZOTONICZNY       ROZTWOR HIPERTONICZNY
  (np. czysta woda)         (np. 0,9% NaCl)           (np. woda morska 3,5% NaCl)
  mniej czastek na zewnatrz rowne stezenie            wiecej czastek na zewnatrz

        H2O  H2O                H2O <---> H2O                H2O  H2O
        \    /                  .-----------.                /    \
         v  v                  /  erytrocyt  \              ^      ^
       (      )                \  prawidlowy /             }  ><  {
       (  !!  )                 '-----------'              }  ><  {
        ^^^^^^                                              '----'
   PEKA (HEMOLIZA)!           ZACHOWUJE KSZTALT        KURCZY SIE I MARSZCZY
```

| Środowisko wokół komórki | Porównanie ciśnienia osmotycznego z wnętrzem komórki | Kierunek przepływu netto wody | Skutek dla krwinki czerwonej (i innych komórek zwierzęcych) |
|---|---|---|---|
| **Roztwór hipotoniczny** (np. czysta woda) | Niższe na zewnątrz niż w komórce | Woda napływa gwałtownie **do wnętrza** komórki | Komórka pęcznieje i pęka (**hemoliza** erytrocytów; w mózgu groźny obrzęk neuronów) |
| **Roztwór izotoniczny** (np. $0{,}9\%\text{ NaCl}$, zdrowe osocze) | Równe po obu stronach błony (ok. $280\text{–}300\text{ mOsm/l}$) | Tyle samo wody wpływa, co wypływa (równowaga dynamiczna) | Komórka zachowuje prawidłowy kształt, objętość i pełną sprawność |
| **Roztwór hipertoniczny** (np. woda morska ok. $3{,}5\%\text{ NaCl}$, silnie zagęszczone osocze) | Wyższe na zewnątrz niż w komórce | Woda ucieka **z wnętrza** komórki na zewnątrz | Komórka odwadnia się, kurczy i marszczy (**krenacja**), a procesy metaboliczne ulegają zaburzeniu |

To właśnie dlatego **woda w organizmie (stanowiąca ok. $60\%$ masy ciała dorosłego człowieka)** tworzy system naczyń połączonych: osocze krwi, płyn tkankowy (obmywający komórki) i cytozol wewnątrz komórek muszą mieć to samo ciśnienie osmotyczne. Jeśli krew choć trochę się zagęści albo rozcieńczy, woda natychmiast zaczyna przemieszczać się między krwią a wnętrzem komórek. Najbardziej wrażliwe na takie zmiany są **neurony w mózgu**, zamknięte w sztywnej czaszce – zarówno ich obrzęk, jak i skurczenie wywołują bóle głowy, splątanie, drgawki, a w skrajnych przypadkach zagrażają życiu.

## Dobowy bilans wody: skąd się bierze i którędy ucieka?

Aby ciśnienie osmotyczne pozostało stałe, ilość wody trafiającej do organizmu w ciągu doby (**przychód**) musi równoważyć ilość wody traconej (**straty**). Przyjrzyj się typowemu dobowemu bilansowi zdrowej osoby dorosłej w spoczynku i w umiarkowanej temperaturze otoczenia (ok. $20^\circ\text{C}$):

| Przychód wody (łącznie ok. $2\,500\text{ ml}$) | Udział | Straty wody (łącznie ok. $2\,500\text{ ml}$) | Udział |
|---|---|---|---|
| **Napoje** (woda, herbata, zupy płynne, mleko) | ok. $1\,300\text{ ml}$ ($52\%$) | **Mocz** (wydalany przez nerki) | ok. $1\,500\text{ ml}$ ($60\%$) |
| **Pokarmy stałe** (warzywa, owoce, pieczywo, mięso) | ok. $900\text{ ml}$ ($36\%$) | **Parowanie przez skórę** (niewidoczne parowanie i pot) | ok. $500\text{ ml}$ ($20\%$) |
| **Woda metaboliczna** (powstająca w komórkach) | ok. $300\text{ ml}$ ($12\%$) | **Parowanie z płuc** (para wodna w wydychanym powietrzu) | ok. $350\text{ ml}$ ($14\%$) |
| | | **Kał** (przewód pokarmowy) | ok. $150\text{ ml}$ ($6\%$) |
| **Razem przychód** | **$2\,500\text{ ml}$ ($2{,}5\text{ l}$)** | **Razem straty** | **$2\,500\text{ ml}$ ($2{,}5\text{ l}$)** |

### Zaskakujące źródło w tabeli: czym jest woda metaboliczna?

Zwróć uwagę na pozycję **$300\text{ ml}$ wody metabolicznej** (to pełna, duża szklanka wody codziennie!). Nie pochodzi ona ani ze szklanki, ani z talerza – **Twoje własne mitochondria produkują ją każdego dnia na drodze oddychania tlenowego**. Przypomnij sobie równanie spalania glukozy w komórce:

$$
\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \longrightarrow 6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \text{energia (ATP i ciepło)}
$$

Atomy wodoru odrywane od cząsteczek glukozy i kwasów tłuszczowych łączą się na końcu łańcucha oddechowego z tlenem wdychanym przez płuca, tworząc zupełnie nowe cząsteczki $\text{H}_2\text{O}$. Dla człowieka woda metaboliczna to cenne wsparcie (ok. $12\%$ bilansu), ale u niektórych drobnych gryzoni pustynnych – np. u szczuroskoczka (skoczka pustynnego) – woda metaboliczna z utleniania składników suchych nasion pokrywa niemal całe zapotrzebowanie na wodę, dzięki czemu zwierzęta te mogą w ogóle nie pić wody w stanie ciekłym!

## Co dzieje się w upale i podczas intensywnego wysiłku?

W tabeli powyżej straty przez skórę wynosiły spokojne $500\text{ ml}$ na dobę. Wszystko zmienia się dramatycznie, gdy temperatura powietrza przekracza $30^\circ\text{C}$, świeci ostre słońce albo podejmujesz intensywny wysiłek fizyczny (bieg, mecz piłki nożnej, jazda na rowerze pod górę). Wówczas gruczoły potowe pracują na pełnych obrotach i organizm może tracić nawet **$1\text{–}2\text{ litry}$ potu w ciągu jednej godziny**!

```steps
title: Kaskada odwodnienia w upale i podczas wysiłku
steps:
  - icon: 💦
    title: '1. Szybki ubytek wody z osocza'
    text: 'Pot powstaje z płynu tkankowego i osocza krwi. Jeśli nie uzupełniasz płynów, objętość krwi krążącej spada, a osocze staje się bardziej zagęszczone (rośnie jego **ciśnienie osmotyczne**).'
  - icon: 💓
    title: '2. Serce przyspiesza, wydolność spada'
    text: 'Gęstsza krew o mniejszej objętości stawia większy opór i gorzej wypełnia serce. Serce musi bić znacznie szybciej, żeby jednocześnie dostarczyć tlen do mięśni i odprowadzić ciepło do skóry. Już utrata **$2\%$ masy ciała** (np. $1{,}2\text{ l}$ wody u osoby ważącej $60\text{ kg}$) wyraźnie obniża siłę, wytrzymałość i koncentrację.'
  - icon: 🌡️
    title: '3. Konflikt: krążenie kontra chłodzenie'
    text: 'Gdy odwodnienie sięga $4\text{–}5\%$ masy ciała, organizm staje przed dramatycznym wyborem: podtrzymać ciśnienie krwi dla mózgu czy dalej oddawać wodę na pot? Ratując krążenie, ogranicza pocenie się i dopływ krwi do skóry.'
  - icon: 🚨
    title: '4. Zagrożenie udarem cieplnym'
    text: 'Bez sprawnego chłodzenia temperatura rdzenia gwałtownie szybuje w górę (powyżej $40^\circ\text{C}$). Pojawiają się zawroty głowy, nudności, zaburzenia świadomości i **udar cieplny** – stan bezpośredniego zagrożenia życia, wymagający natychmiastowej pomocy medycznej i schłodzenia ciała.'
done: Dlatego mądre nawadnianie to podstawa bezpieczeństwa w upale i sporcie!
```

## Jak mądrze zapobiegać odwodnieniu? Pięć zasad fizjologii

Skuteczna ochrona przed odwodnieniem to nie tylko hasło „pij dużo wody”. Biologia podpowiada, **kiedy**, **co** i **jak** pić:

1. **Nie czekaj na silne pragnienie.** Ośrodek pragnienia w podwzgórzu uruchamia się z opóźnieniem – dopiero wtedy, gdy ciśnienie osmotyczne krwi wzrośnie już o ok. $1\text{–}2\%$ (częściowe odwodnienie już trwa). W upale i podczas wysiłku pij regularnie, małymi łykami co $15\text{–}20$ minut, jeszcze zanim pojawi się suchość w ustach.
2. **Dobierz napój do czasu trwania wysiłku.** Podczas zwykłego dnia lub lekkiego, krótkiego ruchu (do ok. 45–60 minut) najlepiej sprawdza się **zwykła woda**. Gdy jednak wysiłek jest intensywny, trwa ponad godzinę lub odbywa się w silnym upale, razem z potem tracisz również jony sodu ($\text{Na}^+$) i chlorków ($\text{Cl}^-$). Wtedy warto sięgnąć po **napój izotoniczny** (zawierający wodę, niewielką ilość sodu oraz trochę węglowodanów, które przyspieszają wchłanianie wody w jelicie cienkim) albo popijać wodę i uzupełniać sód w posiłku.
3. **Obserwuj prosty, darmowy wskaźnik – kolor moczu.** Jasnosłomkowy kolor oznacza dobre nawodnienie. Ciemnożółty lub bursztynowy mocz o niewielkiej objętości to wyraźny sygnał od nerek, że organizm alarmowo oszczędza wodę i pilnie potrzebuje płynów.
4. **Chroń się przed słońcem i przegrzaniem.** W pełnym słońcu noś przewiewną, jasną odzież (odbija promieniowanie i pozwala na parowanie potu) oraz nakrycie głowy; unikaj najcięższych treningów między 11:00 a 15:00 i planuj przerwy w cieniu.
5. **Uważaj na drugą skrajność – hiponatremię!**

```callout
kind: wskazowka
title: Dlaczego w napojach nawadniających łączy się wodę, odrobinę soli i trochę glukozy?
text: 'W błonie komórek jelita cienkiego działają białka transportujące jednocześnie jon sodu ($\text{Na}^+$) i cząsteczkę glukozy do wnętrza komórki, a dalej do krwi. Gdy sód i glukoza przechodzą razem z jelita do naczyń krwionośnych, woda natychmiast podąża za nimi przez **osmozę** znacznie szybciej niż przy piciu samej wody! To właśnie ten molekularny mechanizm stoi za skutecznością aptecznych elektrolitów (ORS) i domowego izotoniku (woda + odrobina soku lub miodu + mała szczypta soli).'
```

```callout
kind: uwaga
title: Pułapka hiponatremii – czy można wypić „za dużo czystej wody”?
text: 'Podczas długich biegów (np. maratonów) lub wielogodzinnych wędrówek w upale zdarza się groźny błąd: ktoś traci z potem dużo sodu, ale wypija w krótkim czasie kilka litrów **wyłącznie czystej, niesolonej wody**. Stężenie jonów $\text{Na}^+$ w osoczu gwałtownie spada (**hiponatremia**), a krew staje się **hipotoniczna** wobec wnętrza komórek. Woda zaczyna napływać przez osmozę do neuronów mózgu, wywołując ich obrzęk, silny ból głowy, splątanie, a nawet utratę przytomności. Podczas długiego, obfitego pocenia się zawsze uzupełniaj wodę razem z elektrolitami!'
```

## Przykład obliczeniowy i zadania do sprawdzenia

```derivation
title: 'Przykład – Jak ocenić stopień odwodnienia po treningu?'
intro: 'Koszykarz ważący przed treningiem $m_0 = 70{,}0\text{ kg}$ zważył się ponownie po $90$ minutach gry w dusznej hali. Waga pokazała $m_1 = 68{,}25\text{ kg}$. Obliczmy, jaki procent masy ciała utracił zawodnik i co to oznacza dla jego organizmu.'
steps:
  - label: 'Krok 1 – Ubytek masy ciała'
    text: 'Odejmujemy masę po treningu od masy początkowej:'
    eq: '\Delta m = 70{,}0\text{ kg} - 68{,}25\text{ kg} = 1{,}75\text{ kg}'
    note: 'Gęstość wody wynosi ok. $1\text{ kg/l}$, więc ubytek masy odpowiada objętości ok. $1{,}75\text{ l}$ utraconej wody.'
    op: 'Obliczamy procentową utratę masy ciała $\frac{\Delta m}{m_0} \cdot 100\%$'
    why: 'Podczas $90$-minutowego treningu niemal cały nagły spadek masy wynika z utraty wody z potem. Progi odwodnienia (np. próg $2\%$) odnosi się do masy początkowej $m_0 = 70{,}0\text{ kg}$, bo ta sama objętość potu stanowi większy ułamek zasobów wodnych u osoby lżejszej.'
  - label: 'Krok 2 – Procentowa utrata masy ciała'
    eq: 'p = \frac{1{,}75\text{ kg}}{70{,}0\text{ kg}} \cdot 100\%'
    op: 'Skracamy kilogramy, dzielimy $1{,}75$ przez $70{,}0$ i mnożymy przez $100\%$'
    why: 'Jednostki masy ($\text{kg}$) skracają się do bezwymiarowego ułamka $0{,}025$, a mnożenie przez $100\%$ zamienia go na wynik procentowy.'
  - eq: 'p = 2{,}5\%'
    op: 'Wyznaczamy zalecaną objętość płynów do uzupełnienia ($125\text{–}150\%$ strat)'
    why: 'Po zakończeniu wysiłku nerki nadal wytwarzają mocz, dlatego wypicie dokładnie $1{,}75\text{ l}$ nie przywróci pełnego nawodnienia – fizjologia wysiłku zaleca uzupełnienie $125\text{–}150\%$ utraconej objętości.'
  - label: 'Krok 3 – Zalecana objętość nawodnienia po treningu'
    text: 'Obliczamy dolną granicę uzupełnienia ($125\%$ z $1{,}75\text{ l}$):'
    eq: 'V_{\text{min}} = 1{,}25 \cdot 1{,}75\text{ l} \approx 2{,}2\text{ l}'
    op: 'Obliczamy górną granicę zalecanego nawodnienia ($150\%$ strat)'
    why: 'Przy utrzymującym się poceniu po treningu w dusznej hali zapotrzebowanie na płyny zbliża się do górnej granicy $150\%$.'
  - eq: 'V_{\text{max}} = 1{,}50 \cdot 1{,}75\text{ l} \approx 2{,}6\text{ l}'
result: 'Utrata **$2{,}5\%$ masy ciała** (ok. $1{,}75\text{ l}$ wody) przekracza próg $2\%$: u zawodnika wyraźnie wzrosło już tętno, spadła precyzja rzutów i wydolność. Przez kolejne kilka godzin powinien stopniowo wypić ok. **$2{,}2\text{–}2{,}6\text{ l}$** wody z elektrolitami.'
```

```reveal
title: 'Zadanie 1: Dlaczego rozbitek na oceanie nie może pić wody morskiej?'
prompt: 'Woda morska zawiera około $3{,}5\%$ soli ($\text{NaCl}$), podczas gdy płyny ustrojowe człowieka odpowiadają stężeniu około $0{,}9\%\text{ NaCl}$. Wyjaśnij, korzystając z pojęcia ciśnienia osmotycznego, dlaczego picie wody morskiej nie gasi pragnienia, lecz dramatycznie przyspiesza odwodnienie.'
hint: 'Porównaj stężenie wody morskiej ze stężeniem osocza i zastanów się, skąd organizm weźmie wodę do rozcieńczenia nadmiaru soli oraz co stanie się z komórkami.'
steps:
  - label: 'Krok 1 – Porównanie stężeń i kierunek osmozy'
    text: 'Porównujemy stężenie soli w wodzie morskiej ze stężeniem izotonicznego osocza krwi:'
    eq: '\frac{3{,}5\%}{0{,}9\%} \approx 3{,}9'
    note: 'Woda morska jest silnie **hipertoniczna** – niemal cztery razy bardziej stężona niż osocze krwi. Po jej wypiciu do krwi trafia duża ilość jonów $\text{Na}^+$ i $\text{Cl}^-$, rośnie ciśnienie osmotyczne osocza, a woda ucieka przez osmozę **z wnętrza komórek do krwi**, odwadniając tkanki.'
    op: 'Obliczamy objętość moczu potrzebną do wydalenia soli z $1\text{ l}$ wody morskiej'
    why: 'W $1\text{ l}$ wody morskiej ($3{,}5\%$) znajduje się ok. $35\text{ g}$ soli, natomiast ludzkie nerki nie potrafią wytworzyć moczu bardziej słonego niż ok. $2\%$, czyli $20\text{ g/l}$.'
  - label: 'Krok 2 – Ilość wody zużyta przez nerki na usunięcie $35\text{ g}$ soli'
    eq: 'V_{\text{moczu}} = \frac{35\text{ g}}{20\text{ g/l}} = 1{,}75\text{ l}'
    op: 'Obliczamy bilans netto wody dla $1\text{ l}$ wypitej wody morskiej'
    why: 'Aby ocenić, ile wody organizm zyskał lub stracił, od objętości wypitej wody morskiej ($1{,}00\text{ l}$) odejmujemy objętość wody wydalonej w moczu ($1{,}75\text{ l}$).'
  - label: 'Krok 3 – Ujemny bilans wodny netto'
    eq: '\Delta V = 1{,}00\text{ l} - 1{,}75\text{ l} = -0{,}75\text{ l}'
result: 'Picie wody morskiej powoduje osmotyczną ucieczkę wody z komórek do zagęszczonego osocza, a na każdy wypity litr wody morskiej organizm traci netto ok. **$0{,}75\text{ l}$ własnej wody**, przez co odwodnienie gwałtownie przyspiesza.'
```

```reveal
title: 'Zadanie 2: Bilans wodny w dniu spoczynku a w dniu upalnego marszu'
prompt: 'Dorosła osoba w spoczynku straciła w ciągu doby $1\,500\text{ ml}$ wody z moczem, $500\text{ ml}$ przez skórę, $350\text{ ml}$ z płuc i $150\text{ ml}$ z kałem. Następnego dnia wybrała się na czterogodzinną wędrówkę w pełnym słońcu, tracąc dodatkowo $3\,000\text{ ml}$ potu. Zakładając, że z pokarmu stałego i wody metabolicznej uzyskała łącznie $1\,200\text{ ml}$ wody, a nerki ograniczyły wydalanie moczu do $900\text{ ml}$ (straty przez płuca i kał bez zmian), oblicz, ile litrów płynów powinna wypić w tym upalnym dniu, aby utrzymać zerowy bilans wody.'
hint: 'Zsumuj wszystkie straty wody w dniu wędrówki (nowy mocz + podstawowe parowanie skóry + dodatkowy pot + płuca + kał), a następnie odejmij $1\,200\text{ ml}$ z pokarmu i metabolizmu.'
steps:
  - label: 'Krok 1 – Całkowite straty wody w dniu wędrówki'
    text: 'Sumujemy ograniczoną objętość moczu, podstawowe parowanie skóry, dodatkowy pot z marszu oraz straty z płuc i kału:'
    eq: 'V_{\text{straty}} = 900\text{ ml} + 500\text{ ml} + 3\,000\text{ ml} + 350\text{ ml} + 150\text{ ml}'
    op: 'Dodajemy wszystkie składniki strat'
    why: 'Dodatkowy pot ($3\,000\text{ ml}$) sumuje się z bazowym parowaniem skóry ($500\text{ ml}$), a objętość moczu została zmniejszona przez nerki do $900\text{ ml}$.'
  - eq: 'V_{\text{straty}} = 4\,900\text{ ml}'
    op: 'Odejmujemy wodę z pokarmów stałych i wodę metaboliczną ($1\,200\text{ ml}$)'
    why: 'Zerowy bilans wymaga równości przychodu i strat: $V_{\text{napoje}} + V_{\text{pokarm+metab}} = V_{\text{straty}}$, więc potrzebną ilość napojów obliczamy jako różnicę.'
  - label: 'Krok 2 – Wymagana objętość napojów'
    eq: 'V_{\text{napoje}} = 4\,900\text{ ml} - 1\,200\text{ ml}'
    op: 'Wykonujemy odejmowanie'
    why: 'Obie objętości są wyrażone w mililitrach, więc można je bezpośrednio odjąć.'
  - eq: 'V_{\text{napoje}} = 3\,700\text{ ml}'
    op: 'Przeliczamy mililitry na litry ($1\text{ l} = 1\,000\text{ ml}$)'
    why: 'Pytanie w zadaniu dotyczy objętości w litrach – dzielimy wynik w mililitrach przez $1\,000$.'
  - label: 'Krok 3 – Zamiana jednostek na litry'
    eq: 'V_{\text{napoje}} = 3{,}7\text{ l}'
result: 'Aby utrzymać zerowy bilans wody w tym upalnym dniu, należy wypić **$3{,}7\text{ l}$ płynów** (z odpowiednim udziałem elektrolitów uzupełniających sód utracony z potem).'
```

```match
title: Połącz pojęcie lub sytuację z jego biologicznym skutkiem
pairs:
  - { left: 'krwinka czerwona w czystej wodzie (roztwór hipotoniczny)', right: 'woda napływa do komórki, erytrocyt pęcznieje i ulega hemolizie' }
  - { left: 'krwinka czerwona w 0,9% NaCl (roztwór izotoniczny)', right: 'równowaga przepływu wody – komórka zachowuje prawidłowy kształt' }
  - { left: 'krwinka czerwona w 3,5% NaCl (roztwór hipertoniczny)', right: 'woda ucieka z wnętrza komórki, erytrocyt kurczy się i marszczy' }
  - { left: 'woda metaboliczna', right: 'ok. 300 ml wody dziennie powstającej w mitochondriach podczas oddychania tlenowego' }
  - { left: 'hiponatremia podczas maratonu', right: 'nadmierne rozcieńczenie sodu we krwi wskutek wypicia dużych ilości samej wody bez elektrolitów' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Dlaczego kroplówki nawadniające podawane dożylnie zawierają 0,9% roztwór NaCl (sól fizjologiczną), a nie czystą wodę destylowaną?
    options:
      - text: Ponieważ 0,9% NaCl jest izotoniczny względem krwi, natomiast czysta woda jest hipotoniczna i spowodowałaby pęcznienie oraz pękanie (hemolizę) krwinek czerwonych.
        correct: true
      - text: Ponieważ czysta woda jest hipertoniczna i natychmiast skurczyłaby krwinki czerwone.
        feedback: Czysta woda nie zawiera rozpuszczonych jonów, więc ma niższe ciśnienie osmotyczne niż wnętrze komórki (jest hipotoniczna, nie hipertoniczna).
      - text: Ponieważ sól w kroplówce służy wyłącznie do dezynfekcji igły.
        feedback: Sól fizjologiczna jest sterylna sama w sobie, ale stężenie 0,9% NaCl dobrano specjalnie po to, by wyrównać ciśnienie osmotyczne osocza (ok. 280–300 mOsm/l).
    explanation: Błona erytrocytów przepuszcza wodę przez osmozę. W środowisku izotonicznym (0,9% NaCl) objętość komórek pozostaje stała; czysta woda wlałaby się do ich wnętrza i je rozsadziła.
  - question: Skąd w dobowym bilansie wodnym człowieka pochodzi tzw. woda metaboliczna (ok. 300 ml dziennie)?
    options:
      - text: Powstaje wewnątrz komórek jako jeden z produktów oddychania tlenowego (utleniania glukozy i tłuszczów w mitochondriach).
        correct: true
      - text: Jest wchłaniana bezpośrednio przez skórę z wilgoci zawartej w powietrzu.
        feedback: Skóra człowieka stanowi barierę dla wody i raczej traci ją przez parowanie, niż pobiera z powietrza.
      - text: Jest uwalniana przez nerki z rozkładu mocznika w pęcherzu moczowym.
        feedback: Nerki filtrują i zagęszczają wodę z krwi, ale woda metaboliczna powstaje w procesach oddychania komórkowego we wszystkich żywych tkankach.
    explanation: Podczas oddychania tlenowego (np. rozkładu glukozy w obecności tlenu) powstają dwutlenek węgla, energia oraz cząsteczki wody.
  - question: Która strategia najlepiej chroni przed odwodnieniem i zaburzeniami elektrolitowymi podczas dwugodzinnego biegu w upale 32°C?
    options:
      - text: Regularne picie małymi porcjami przed pojawieniem się silnego pragnienia oraz uzupełnianie wody wraz z elektrolitami (np. napój izotoniczny).
        correct: true
      - text: Wypicie dopiero po zakończeniu biegu 3 litrów czystej wody bez dodatku soli w ciągu 15 minut.
        feedback: Czekanie do końca biegu grozi przegrzaniem i udarem cieplnym, a szybkie wypicie ogromnej ilości samej wody bez sodu stwarza ryzyko hiponatremii.
      - text: Całkowite powstrzymanie się od picia, aby organizm nie wydzielał potu.
        feedback: Brak picia nie jest bezpieczny – gdy krew nadmiernie się zagęści i pocenie osłabnie, organizm szybko ulegnie udarowi cieplnemu.
    explanation: Pragnienie pojawia się z opóźnieniem, a długotrwałe pocenie usuwa jednocześnie wodę i sód. Regularne popijanie płynów izotonicznych chroni objętość krwi i równowagę osmotyczną.
  - question: Jaką praktyczną informację o stanie nawodnienia organizmu daje obserwacja barwy moczu?
    options:
      - text: Jasnosłomkowy kolor wskazuje na prawidłowe nawodnienie, a ciemnożółty lub bursztynowy sygnalizuje zagęszczenie moczu i potrzebę uzupełnienia płynów.
        correct: true
      - text: Im ciemniejszy mocz, tym lepiej nawodniony jest organizm.
        feedback: Ciemny kolor oznacza wysokie stężenie barwników i metabolitów w małej objętości wody – to znak, że nerki oszczędzają wodę przy jej niedoborze.
      - text: Kolor moczu zależy wyłącznie od temperatury powietrza i nie ma żadnego związku z bilansem wody.
        feedback: Barwa moczu bezpośrednio odzwierciedla stopień jego zagęszczenia przez nerki w odpowiedzi na bilans wodny organizmu.
    explanation: Przy dobrym nawodnieniu nerki wydalają więcej wody i mocz jest jasny; przy odwodnieniu maksymalnie go zagęszczają, przez co staje się ciemnożółty.
```

## Podsumowanie

- **Ciśnienie osmotyczne** płynów ustrojowych (ok. **$280\text{–}300\text{ mOsm/l}$**, odpowiednik **$0{,}9\%\text{ NaCl}$**) decyduje o objętości i życiu komórek: w roztworze **hipotonicznym** komórki zwierzęce pękają (hemoliza), a w **hipertonicznym** kurczą się i odwadniają.
- W umiarkowanych warunkach dobowy **bilans wody** wynosi ok. **$2{,}5\text{ l}$**: przychód to napoje ($1\,300\text{ ml}$), woda z pokarmów ($900\text{ ml}$) i **woda metaboliczna** z oddychania tlenowego ($300\text{ ml}$), a straty to mocz ($1\,500\text{ ml}$), parowanie przez skórę ($500\text{ ml}$), płuca ($350\text{ ml}$) i kał ($150\text{ ml}$).
- W upale i podczas intensywnego wysiłku utrata potu może sięgnąć **$1\text{–}2\text{ l/h}$**; już odwodnienie rzędu $2\%$ masy ciała obniża wydolność, a większe ubytki prowadzą do zagęszczenia krwi, przeciążenia serca i ryzyka **udaru cieplnego**.
- Skuteczne zapobieganie odwodnieniu polega na regularnym piciu **zanim pojawi się silne pragnienie**, uzupełnianiu **elektrolitów** przy długim wysiłku (ochrona przed **hiponatremią**), unikaniu przegrzania słonecznego oraz kontrolowaniu barwy moczu (cel: jasnosłomkowa).
