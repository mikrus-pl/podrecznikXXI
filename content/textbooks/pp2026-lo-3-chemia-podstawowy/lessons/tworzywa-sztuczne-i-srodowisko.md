---
title: "Drugie życie polimerów: recykling, mikroplastik i wybory materiałowe z głową"
requirements: ["XIII.5", "XXII.2", "XXII.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na poziomie cząsteczkowym, dlaczego tworzywa sztuczne nie ulegają szybkiej biodegradacji i jak powstaje mikroplastik,'
  - 'odróżnisz termoplasty od duroplastów oraz wyjaśnisz różnicę między recyklingiem mechanicznym, chemicznym i odzyskiem energetycznym,'
  - 'rozszyfrujesz kody tworzyw sztucznych (1–7) na opakowaniach i ocenisz krytycznie pojęcie biopolimerów (np. PLA),'
  - 'zastosujesz hierarchię postępowania z odpadami przy podejmowaniu świadomych decyzji konsumenckich.'
keywords: [recykling, mikroplastik, termoplasty, duroplasty, kody tworzyw, downcycling, biopolimery, PLA]
---

## Paradoks lasu: dlaczego jabłko znika w miesiąc, a butelka w pół tysiąclecia?

Gdy na leśnej ścieżce zostanie ogryzek jabłka albo kawałek papieru, po kilku tygodniach lub miesiącach nie ma po nich śladu – bakterie i grzyby rozkładają je do dwutlenku węgla, wody i próchnicy. Tymczasem porzucona obok nakrętka z polipropylenu, butelka po płynie z polietylenu albo butelka po napoju z PET może przeleżeć w ziemi **setki lat**.

Na pierwszy rzut oka brzmi to dziwnie: przecież zarówno jabłko i papier (zbudowany z polimeru naturalnego – celulozy!), jak i plastik składają się głównie z atomów węgla i wodoru! Dlaczego mikroorganizmy zjadają celulozę, skrobię i białka bez żadnego problemu, a przed większością plastików są niemal bezradne?

## Głębokie „dlaczego?”: chemiczna zbroja plastiku i narodziny mikroplastiku

```scene
model: chemia/polimeryzacja-addycyjna
title: 'Przypomnij sobie w obrazie: z czego zrobiony jest łańcuch plastiku'
caption: 'Cztery cząsteczki monomeru to wycinek łańcucha, który naprawdę ma ich tysiące. Zapis płaski, jak we wzorze strukturalnym.'
height: 470
controls:
  - id: monomer
    label: Monomer
    type: choice
    value: eten
    options:
      - { value: eten, label: 'eten → PE' }
      - { value: propen, label: 'propen → PP' }
      - { value: styren, label: 'styren → PS' }
      - { value: chlorek-winylu, label: 'chlorek winylu → PCW' }
  - { id: polimer, label: Gotowy łańcuch, type: toggle, value: true }
steps:
  - title: Polietylen z bliska
    text: 'To fragment łańcucha polietylenu – butelki po płynie albo foliowej torby. Jakie wiązania w nim widzisz?'
    state: { monomer: eten, polimer: true, mer: false }
  - title: Tylko C–C i C–H
    text: 'W łańcuchu głównym są same pojedyncze wiązania $\text{C}-\text{C}$, a z boku tylko atomy wodoru. Nie ma ani jednego atomu tlenu czy azotu – nie ma więc wiązania, które woda i enzymy umiałyby rozciąć.'
    state: { monomer: eten, polimer: true, mer: false }
    focus: lancuch
  - title: Skąd się wziął ten łańcuch
    text: 'Naciśnij **Polimeryzuj**: wiązania podwójne etenu otwierają się i cząsteczki łączą się w łańcuch. Zostają po nich wyłącznie trwałe wiązania pojedyncze.'
    state: { monomer: eten, polimer: false, mer: false }
  - title: Polipropylen i polistyren
    text: 'Zmień monomer. Boczne grupy $-\text{CH}_3$ i pierścienie $\text{C}_6\text{H}_5$ też składają się tylko z węgla i wodoru – łańcuch nadal odpycha wodę.'
    state: { monomer: propen, polimer: true, mer: true }
    focus: podstawnik
  - title: Jeden mer, tysiące powtórzeń
    text: 'Nawias pokazuje mer. Ten sam fragment powtarza się tysiące razy, więc cały łańcuch jest jednakowo odporny – od początku do końca.'
    state: { monomer: propen, polimer: true, mer: true }
    focus: mer
parts:
  - id: lancuch
    name: Łańcuch główny
    text: 'Same pojedyncze wiązania $\text{C}-\text{C}$ – mocne i niepolarne.'
  - id: podstawnik
    name: Podstawniki
    text: 'W PE, PP i PS to atomy wodoru i grupy węglowodorowe. W PCW co drugi atom węgla ma atom chloru.'
  - id: mer
    name: Mer
    text: 'Powtarzający się fragment łańcucha.'
  - id: licznik
    name: Liczniki
    text: 'Po reakcji nie zostaje ani jedno wiązanie podwójne.'
```

Rozkład materii organicznej przez bakterie i grzyby (**biodegradacja**) to precyzyjna robota **enzymów** – wyspecjalizowanych białek działających jak molekularne nożyczki. Aby enzym mógł przeciąć łańcuch polimerowy, musi mieć się czego „chwycić”.

- **Polimery naturalne** (celuloza, skrobia, białka, tłuszcze) mają w swoich łańcuchach polarne wiązania zawierające atomy tlenu lub azotu (np. wiązania estrowe, peptydowe czy glikozydowe). Mikroorganizmy przez **miliardy lat ewolucji** udoskonaliły enzymy zdolne rozcinać te wiązania z udziałem wody (hydroliza).
- **Typowe polimery addycyjne** (PE, PP, PS, PCW) to niezwykle długie, **nasycone łańcuchy** złożone z bardzo mocnych wiązań $-\text{C}-\text{C}-$ i $-\text{C}-\text{H}$ – w PE, PP i PS całkowicie **niepolarne**, a w PCW dodatkowo z polarnymi wiązaniami $\text{C}-\text{Cl}$. Odpychają wodę (są hydrofobowe), w której pracują enzymy, i nie mają „punktów zaczepienia” – wiązań z tlenem lub azotem, które enzymy umieją rozcinać. Ludzkość produkuje je masowo zaledwie od połowy XX wieku (kilku dekad) – dla ewolucji to ułamek mrugnięcia okiem.

Co więc dzieje się z porzuconym plastikiem w przyrodzie? Nie znika! Pod wpływem promieniowania ultrafioletowego (UV) ze słońca, tlenu z powietrza, zmian temperatury i tarcia o piasek czy skały tworzywo staje się kruche i rozpada się fizycznie na coraz drobniejsze okruchy – aż powstaje **mikroplastik**.

```callout
kind: definicja
title: Mikroplastik
text: '**Mikroplastik** to stałe cząstki tworzyw sztucznych o wymiarach mniejszych niż **$5\text{ mm}$** (nierozpuszczalne w wodzie). Dzielimy go na **pierwotny** (celowo wyprodukowany w małym rozmiarze lub uwalniany bezpośrednio podczas użytkowania – np. włókna poliestrowe z prania odzieży, pył ze ścierających się opon samochodowych, granulat przemysłowy) oraz **wtórny** (powstały z kruszenia większych odpadów plastikowych pod wpływem słońca, fal i tarcia).'
```

Dlaczego mikroplastik jest kłopotliwy dla ekosystemów? Ponieważ niepolarne okruchy plastiku pływające w wodzie działają jak gąbka przyciągająca inne niepolarne zanieczyszczenia (np. pestycydy, węglowodory). Drobne organizmy wodne mylą je z planktonem, zjadają, a cząstki wraz z zaadsorbowanymi związkami wędrują w górę łańcucha pokarmowego – także na nasze talerze.

## Termoplasty kontra duroplasty: które tworzywa można przetopić?

Gdy myślisz o recyklingu plastiku, pewnie wyobrażasz sobie przetopienie starych butelek na nowe. Działa to jednak tylko dla połowy świata polimerów! Wszystko zależy od tego, jak są ze sobą połączone sąsiednie łańcuchy:

```text
   TERMOPLAST (np. PE, PP, PS, PCW, PMMA, PET)      DUROPLAST (np. bakelit, zywice epoksydowe)

   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~                    -----+------+------+------+-----
     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~                       |      |      |      |
   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~                    -----+------+------+------+-----
     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~                       |      |      |      |
                                                    -----+------+------+------+-----
   Luzne nitki: po podgrzaniu slizgaja sie          Usieciowana krata: stale wiazania
   po sobie --> MIEKNIE I TOPI SIE!                 kowalencyjne --> NIE TOPI SIE (zweglenie)!
```

- **Termoplasty** – ich długie łańcuchy leżą obok siebie jak nitki ugotowanego makaronu, trzymane jedynie słabymi siłami międzycząsteczkowymi. Po podgrzaniu nitki zaczynają się po sobie ślizgać: materiał mięknie, topi się i można go wielokrotnie formować na nowo. Należą tu wszystkie sześć polimerów addycyjnych z poprzedniej lekcji (PE, PP, PCW, PTFE*, PS, PMMA) oraz PET. *(Uwaga: PTFE jest termoplastem o tak wysokiej lepkości stopu, że formuje się go przez spiekanie proszku, a nie zwykłe wtryskiwanie).*
- **Duroplasty (tworzywa termoutwardzalne)** – podczas utwardzania między sąsiednimi łańcuchami powstają trwałe, poprzeczne **wiązania kowalencyjne** (sieciowanie). Taka sztywna trójwymiarowa sieć **nie potrafi się roztopić** – ogrzewana zbyt mocno po prostu się rozkłada i zwęgla (np. uchwyty patelni z bakelitu, żywice epoksydowe). Usieciowana jest też wulkanizowana guma w oponach, ale to nie duroplast, tylko **elastomer**: jej rzadka sieć pozwala się rozciągać i wracać do kształtu.

## Jak czytać kody na opakowaniach? Trójkąt z cyfrą w środku

Wytłoczony na dnie butelki lub kubka trójkąt z liczbą od `1` do `7` **nie oznacza**, że dany przedmiot na pewno zostanie przetworzony! To **kod identyfikacyjny żywicy**, który mówi sortowni (i Tobie), z jakiego polimeru wykonano opakowanie.

| Kod | Skrót | Nazwa polimeru | Gęstość wobec wody ($1{,}00\text{ g/cm}^3$) | Typowe opakowania i los w recyklingu |
| :---: | :---: | :--- | :--- | :--- |
| **01** | **PET** | poli(tereftalan etylenu) *(polimer kondensacyjny)* | ok. $1{,}38$ (tonie) | butelki po napojach, tacki – **najlepiej rozwinięty recykling** (nowe butelki, włókna polarowe) |
| **02** | **HDPE** | polietylen dużej gęstości | ok. $0{,}95$ (pływa) | butelki po mleku, szamponach, chemii, nakrętki – dobrze poddaje się recyklingowi |
| **03** | **PVC** (PCW) | poli(chlorek winylu) | ok. $1{,}38$ (tonie) | rury, ramy, blistry – trudny w recyklingu odpadów komunalnych (zawiera chlor i dodatki) |
| **04** | **LDPE** | polietylen małej gęstości | ok. $0{,}92$ (pływa) | folie, torby, opakowania miękkie – przetwarzany m.in. na worki na śmieci i folie budowlane |
| **05** | **PP** | polipropylen | ok. $0{,}90$ (pływa) | kubki po jogurtach, nakrętki, pudełka na żywność – coraz powszechniej przetwarzany |
| **06** | **PS** | polistyren | ok. $1{,}05$ (lity tonie; styropian pływa) | styropian, niektóre kubki i tacki – rzadziej przetwarzany (duża objętość, kruchość) |
| **07** | **OTHER** | inne tworzywa i laminaty wielowarstwowe | różna | m.in. PMMA, poliwęglany, kompozyty (np. folia + aluminium) – **najtrudniejsze w recyklingu** |

## Jak działa recykling i skąd się bierze „downcycling”?

Wrzucenie czystego opakowania do żółtego pojemnika to dopiero pierwszy krok. Aby z odpadu powstał użyteczny surowiec, w nowoczesnym zakładzie tworzywa przechodzą kilka precyzyjnych etapów.

```steps
title: Droga opakowania w recyklingu mechanicznym
steps:
  - icon: 🔦
    title: Sortowanie automatyczne (optyczne)
    text: 'Odpady jadą na szybkim taśmociągu pod czujnikami podczerwieni (NIR). Każdy polimer pochłania inne długości fal podczerwieni jak unikalny odcisk palca – strumień sprężonego powietrza zdmuchuje PET na jedną taśmę, HDPE na drugą, a PP na trzecią.'
  - icon: 💧
    title: Rozdrabnianie, mycie i flotacja
    text: 'Posortowany plastik tnie się na drobne płatki i myje. W wannie z wodą zachodzi **rozdział gęstościowy (flotacja)**: lżejsze od wody płatki nakrętek z HDPE i PP wypływają na wierzch, a cięższy PET opada na dno.'
  - icon: 🔥
    title: Topienie i granulacja (regranulat)
    text: 'Oczyszczone płatki jednego rodzaju termoplastu topi się w wytłaczarce, filtruje przez gęste sita i tnie na małe kulki – **regranulat**, gotowy do produkcji nowych wyrobów.'
  - icon: 📉
    title: Ograniczenie – zjawisko downcyclingu
    text: 'Każde kolejne podgrzanie i mechaniczne mieszanie skraca część łańcuchów polimerowych, a śladowe domieszki barwników lub innych plastików osłabiają strukturę. Dlatego z przezroczystej butelki często powstaje wyrób o niższych parametrach jakościowych (np. doniczka, ławka, polar) – to właśnie **downcycling**.'
done: Teraz wiesz, dlaczego czysta segregacja i unikanie mieszanek ma tak duże znaczenie!
```

### Trzy drogi zagospodarowania odpadów z tworzyw

1. **Recykling mechaniczny** (opisany wyżej) – najtańszy i najmniej energochłonny, ale wymaga **czystego, jednorodnego** termoplastu. Dlaczego nie da się po prostu stopić razem PE i PET? Ponieważ różne polimery są wobec siebie **niemieszalne jak olej i woda** – ich długie, odmiennie zbudowane łańcuchy nie potrafią się ze sobą swobodnie wymieszać na poziomie cząsteczkowym i tworzą osobne fazy! Zamiast gładkiego plastiku powstaje krucha, rozwarstwiająca się mieszanka bezwartościowa technicznie.
2. **Recykling chemiczny (surowcowy)** – pod wpływem wysokiej temperatury bez dostępu tlenu (**piroliza**) albo specjalnych odczynników długie łańcuchy rozbija się z powrotem na krótkie cząsteczki (monomery lub tzw. olej pirolityczny). Z nich rafineria może zbudować zupełnie „nowy” polimer o pierwotnej jakości! To szansa dla trudnych, zabrudzonych lub wielowarstwowych odpadów, jednak technologia jest wciąż droga i energochłonna.
3. **Odzysk energetyczny** – spalanie odpadów nienadających się do recyklingu w nowoczesnych spalarniach (w temperaturze powyżej $850^\circ\text{C}$ z wielostopniowym oczyszczaniem spalin) w celu produkcji prądu i ciepła. Lepsze niż składowanie, ale bezpowrotnie niszczy cenny surowiec i uwalnia $\text{CO}_2$.

```callout
kind: uwaga
title: Nigdy nie pal plastiku w domowym piecu ani w ognisku!
text: 'Domowy piec ma zbyt niską temperaturę spalania i nie posiada przemysłowych filtrów spalin. Podczas spalania tworzyw w takich warunkach powstają skrajnie toksyczne i rakotwórcze **dioksyny i furany**, czarny pył (sadza), tlenek węgla ($\text{CO}$), a z PCW także żrący gazowy chlorowodór ($\text{HCl}$), który niszczy drogi oddechowe i komin.'
```

## Biopolimery i pułapka „zielonych” etykiet

Na kubkach w kawiarniach coraz częściej widnieją napisy „bioplastik” albo „100% z roślin”. Chemik zawsze zadaje tu dwa osobne pytania:
1. **Z czego zrobiono ten polimer?** (z ropy czy z roślin – *bio-based*?)
2. **Czy mikroorganizmy potrafią go rozłożyć?** (*biodegradowalny* czy nie?)

To **nie jest to samo**! Na przykład tzw. **bio-PE** produkuje się z etanolu z trzciny cukrowej (zamienianego w eten i polimeryzowanego), ale jego gotowe łańcuchy $[-\text{CH}_2-\text{CH}_2-]_n$ są w $100\%$ identyczne z polietylenem z ropy naftowej – w naturze **nie rozkładają się szybciej ani o dzień**!

Z kolei popularny **PLA (polilaktyd)** powstaje z kwasu mlekowego z fermentacji roślin i ma w łańcuchu wiązania estrowe, dzięki czemu jest **biodegradowalny**. Uwaga jednak na haczyk: szybki rozkład PLA zachodzi dopiero w **kompostowni przemysłowej** (temperatura ok. $55\text{–}60^\circ\text{C}$, wysoka wilgotność, odpowiednie bakterie – dopiero powyżej ok. $55^\circ\text{C}$ łańcuchy PLA miękną i wpuszczają wodę oraz enzymy w głąb struktury). Wyrzucony do zimnego morza, lasu czy przydomowego kompostownika przetrwa całe lata, a wrzucony przez pomyłkę do żółtego worka z butelkami PET potrafi popsuć całą partię recyklingu!

```callout
kind: ciekawostka
title: Plastik czy bawełna? Zaskakujące rachunki za torbę na zakupy
text: 'Świadome wybory materiałowe wymagają liczenia pełnego cyklu życia produktu (tzw. analizy LCA – od wydobycia surowca po utylizację). Wyprodukowanie jednej grubej torby bawełnianej wymaga ogromnych ilości wody, nawozów i energii. Badania środowiskowe pokazują, że aby torba bawełniana miała mniejszy łączny ślad środowiskowy niż zwykła, lekka reklamówka z LDPE, trzeba użyć jej co najmniej **kilkadziesiąt do ponad stu razy**! Najbardziej ekologiczna torba to po prostu **ta, którą już masz w domu i używasz jej przez lata**.'
```

## Świadome decyzje: hierarchia postępowania z odpadami

Skoro nawet najlepszy recykling wymaga energii i ma ograniczenia, co działa najskuteczniej? Unijna i naukowa **hierarchia postępowania z odpadami** ustawia priorytety od najlepszego (na górze) do ostateczności (na dole):

1. **Zapobieganie (unikaj zbędnych jednorazówek)** – bidon zamiast codziennych małych butelek, własna torba, produkty bez zbędnych warstw folii.
2. **Ponowne użycie** – opakowania zwrotne (np. szklane butelki wielorazowe, pojemniki z PP używane przez lata).
3. **Recykling** – czysta segregacja, zgniatanie butelek, wybieranie opakowań z jednego materiału (monomateriałowych, np. czysty PET/HDPE/PP zamiast laminatów `07`).
4. **Inne procesy odzysku** – np. odzysk energetyczny w certyfikowanej spalarni.
5. **Unieszkodliwianie (składowanie)** – wysypisko to ostateczność.

### Szybka ściągawka świadomej segregacji w praktyce

Dlaczego małe nawyki naprawdę pomagają sortowniom?
- **Zostawiaj przytwierdzone nakrętki na zgniecionych butelkach:** nowoczesne sortownie rozdrabniają całość na płatki i bez wysiłku rozdzielają ciężki PET od lekkiego HDPE/PP w wannie z wodą (flotacja!), natomiast luźne, małe nakrętki dawniej gubiły się w środowisku i na sitach sortowni.
- **Unikaj czarnych tacek i opakowań wielowarstwowych (`07`):** sadza używana jako czarny barwnik pochłania promieniowanie podczerwone czujników optycznych (NIR) – sortownia staje się wobec nich „ślepa”! Z kolei zgrzane razem warstwy plastiku i aluminium (np. torebki po chipsach) nie dają się łatwo rozdzielić mechanicznie.
- **Opróżniaj, ale nie marnuj gorącej wody na szorowanie:** wystarczy dokładnie opróżnić kubek lub butelkę z resztek napoju czy jogurtu – zakłady recyklingu i tak myją rozdrobnione płatki w zamkniętym obiegu wody.

## Przećwicz wiedzę o tworzywach i środowisku

```order
task: Ułóż sposoby postępowania z odpadami tworzyw sztucznych od najbardziej korzystnego dla środowiska do ostateczności.
items:
  - Zapobieganie powstawaniu odpadu (rezygnacja ze zbędnych opakowań jednorazowych)
  - Wielokrotne ponowne użycie tego samego trwałego przedmiotu lub opakowania
  - Recykling (mechaniczny lub chemiczny) czysto posegregowanego tworzywa
  - Odzysk energetyczny w nowoczesnej spalarni z oczyszczaniem spalin
  - Składowanie odpadu na wysypisku
```

```reveal
title: 'Zadanie 1: Laboratorium sortowni – jak rozdzielić płatki HDPE i PCW?'
prompt: 'W zakładzie recyklingu zmieszały się drobne, bezbarwne płatki dwóch tworzyw: polietylenu wysokiej gęstości **HDPE** ($d = 0{,}95\text{ g/cm}^3$) oraz poli(chlorku winylu) **PCW** ($d = 1{,}38\text{ g/cm}^3$). Dlaczego nie wolno ich razem stopić, i jaką prostą metodą fizyczną można je rozdzielić, mając do dyspozycji samą wodę ($d = 1{,}00\text{ g/cm}^3$)?'
hint: 'Porównaj gęstość każdego tworzywa z gęstością wody oraz przypomnij sobie, jak zachowują się różne polimery po stopieniu razem.'
answer: |
  **Dlaczego nie wolno ich razem stopić?** Po pierwsze, HDPE i PCW są wobec siebie niemieszalne (powstałby kruchy materiał o niskiej jakości). Po drugie, PCW w wysokiej temperaturze przetwórstwa łatwo ulega rozkładowi z wydzieleniem żrącego $\text{HCl}$, co zniszczyłoby partię materiału i maszyny.

  **Jak je rozdzielić?** Metodą **flotacji w wodzie**: po wsypaniu mieszaniny do wanny z wodą ($d = 1{,}00\text{ g/cm}^3$) płatki **HDPE** ($0{,}95 < 1{,}00$) **wypłyną na powierzchnię** (można je zebrać z góry), natomiast cięższe płatki **PCW** ($1{,}38 > 1{,}00$) **opadną na dno**.
```

```reveal
title: 'Zadanie 2: Ocena etykiety „Eko-kubek 100% z roślin (PLA)”'
prompt: 'W szkolnym sklepiku pojawiły się jednorazowe kubki z tworzywa **PLA** z napisem „100% naturalne, z kukurydzy – biodegradowalne”. Uczniowie po wypiciu soku wrzucają je do żółtego pojemnika z plastikiem (razem z butelkami PET) albo rzucają na szkolny kompostownik. Oceń oba te zachowania z chemicznego punktu widzenia i zaproponuj lepsze rozwiązanie.'
hint: 'Pamiętaj, w jakich warunkach rozkłada się PLA oraz jaki ma wpływ na recykling innych polimerów.'
answer: |
  - **Wrzucanie PLA do żółtego pojemnika (z PET):** błąd, ponieważ PLA ma zupełnie inne właściwości termiczne niż PET i zanieczyszcza strumień recyklingu mechanicznego (obniża jakość regranulatu).
  - **Wyrzucanie na zwykły kompostownik:** PLA wymaga warunków **kompostowni przemysłowej** (ok. $55\text{–}60^\circ\text{C}$), więc w chłodnym kompostowniku przydomowym rozkłada się bardzo powoli.
  - **Lepsze rozwiązanie:** zgodnie z hierarchią odpadów najlepiej zastąpić jednorazowe kubki naczyniami wielokrotnego użytku (np. własny kubek/bidon albo myte naczynia), zamiast zamieniać jeden odpad jednorazowy na inny!
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego większość popularnych tworzyw addycyjnych (np. PE, PP, PS) nie ulega szybkiej biodegradacji w glebie ani w wodzie?'
    options:
      - text: 'Ponieważ tworzą długie, niepolarne, hydrofobowe łańcuchy z mocnych wiązań C–C i C–H, na które enzymy większości mikroorganizmów nie są ewolucyjnie przystosowane.'
        correct: true
      - text: 'Ponieważ tworzywa te nie zawierają w swoim składzie atomów węgla.'
        feedback: 'Tworzywa sztuczne to związki organiczne – ich główny szkielet składa się niemal wyłącznie z atomów węgla!'
      - text: 'Ponieważ natychmiast rozpuszczają się w deszczu i znikają w wodach gruntowych.'
        feedback: 'Polimery addycyjne są nierozpuszczalne w wodzie – właśnie dlatego tak długo zalegają w środowisku.'
  - question: 'Czym różni się duroplast (np. żywica epoksydowa, bakelit) od termoplastu (np. PP, HDPE)?'
    options:
      - text: 'Łańcuchy duroplastu są połączone poprzecznymi wiązaniami kowalencyjnymi (usieciowane), więc nie można go roztopić i ponownie uformować jak termoplastu.'
        correct: true
      - text: 'Duroplasty zawsze rozpuszczają się w ciepłej wodzie, a termoplasty nie.'
        feedback: 'Ani usieciowane duroplasty, ani typowe termoplasty (PE, PP) nie rozpuszczają się w wodzie.'
      - text: 'Duroplasty pochodzą wyłącznie z roślin, a termoplasty z ropy naftowej.'
        feedback: 'Podział na termoplasty i duroplasty dotyczy budowy przestrzennej sieci łańcuchów i zachowania podczas ogrzewania, a nie pochodzenia surowca.'
  - question: 'Na czym polega zjawisko downcyclingu w recyklingu mechanicznym tworzyw?'
    options:
      - text: 'Na stopniowym obniżaniu jakości materiału (m.in. skracaniu łańcuchów i domieszkach barwników), przez co z recyklatu powstają wyroby o niższych parametrach użytkowych.'
        correct: true
      - text: 'Na rozkładaniu polimerów do czystych monomerów o jakości wyższej niż surowiec z ropy.'
        feedback: 'Rozkład polimerów z powrotem do monomerów to recykling chemiczny, który właśnie pozwala uniknąć downcyclingu.'
      - text: 'Na zakopywaniu odpadów plastikowych głęboko pod ziemią.'
        feedback: 'Zakopywanie to składowanie, a nie recykling.'
  - question: 'Które z poniższych stwierdzeń dotyczących kodowania tworzyw i mikroplastiku są prawdziwe?'
    multiple: true
    options:
      - { text: 'Mikroplastik to cząstki tworzyw sztucznych mniejsze niż $5\text{ mm}$; jego ważnym źródłem jest m.in. pranie syntetycznych ubrań i ścieranie opon.', correct: true }
      - { text: 'Kod 02 oznacza HDPE, a kod 05 oznacza PP – oba te tworzywa są lżejsze od wody i dobrze nadają się do recyklingu.', correct: true }
      - { text: 'Tworzywo opisane jako „bio-PE” z trzciny cukrowej ma identyczną budowę jak PE z ropy i nie jest biodegradowalne.', correct: true }
      - { text: 'Kod 07 (OTHER) oznacza tworzywa najłatwiejsze do recyklingu mechanicznego.' }
    explanation: 'Kod 07 grupuje różne inne polimery oraz laminaty wielowarstwowe – są one najtrudniejsze do sortowania i recyklingu mechanicznego.'
```

## Podsumowanie

- **Trwałość plastiku** wynika z jego budowy chemicznej: długie, niepolarne, hydrofobowe łańcuchy $-\text{C}-\text{C}-$ nie mają polarnych „uchwytów” dla enzymów mikroorganizmów. Pod wpływem UV i tarcia plastik kruszy się zamiast ulegać biodegradacji, tworząc **mikroplastik** ($< 5\text{ mm}$).
- **Termoplasty** (np. PE, PP, PS, PCW, PMMA, PET) mają niepołączone ze sobą łańcuchy, więc można je wielokrotnie topić; **duroplasty** są usieciowane wiązaniami kowalencyjnymi i nie topią się.
- **Recykling mechaniczny** (sortowanie optyczne, flotacja, topienie) jest wydajny dla czystych, jednorodnych termoplastów, ale wiąże się ze zjawiskiem **downcyclingu**; **recykling chemiczny** rozkłada łańcuchy z powrotem do surowców/monomerów, lecz wymaga dużo energii.
- Pochodzenie roślinne (**bio-based**, np. bio-PE) nie oznacza automatycznie biodegradowalności, a kompostowalne **PLA** wymaga warunków kompostowni przemysłowej.
- Najlepsza strategia to **hierarchia postępowania z odpadami**: najpierw unikaj zbędnych jednorazówek i używaj wielokrotnie, a dopiero potem czysto segreguj (korzystając ze znajomości kodów `01`–`07`).
