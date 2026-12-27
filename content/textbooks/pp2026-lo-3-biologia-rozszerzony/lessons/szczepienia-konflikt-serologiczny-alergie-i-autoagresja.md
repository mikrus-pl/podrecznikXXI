---
title: "Szczepienia, konflikt serologiczny, alergie i choroby autoimmunizacyjne"
requirements: ["XI.2.2.e", "XI.2.2.f", "XI.2.2.g"]
minutes: 45
status: recenzja
goals:
  - wyjaśnisz zasadę działania szczepień ochronnych i znaczenie zgodności tkankowej (MHC/HLA) oraz grup krwi AB0 w transplantologii,
  - opiszesz mechanizm powstawania konfliktu serologicznego w układzie Rh oraz biologiczną zasadę profilaktycznego podawania immunoglobuliny anty-D,
  - porównasz mechanizm alergii (nadwrażliwości), chorób autoimmunizacyjnych i niedoborów odporności,
  - wskażesz konkretne sytuacje kliniczne wymagające kontrolowanej immunosupresji.
keywords: [szczepienia, zgodność tkankowa, HLA, MHC, transplantologia, konflikt serologiczny, czynnik Rh, immunoglobulina anty-D, alergia, histamina, choroby autoimmunizacyjne, immunosupresja, HIV, AIDS]
---

## Kiedy doskonały system obronny zaczyna zagrażać samemu organizmowi?

Wiosenny katar sienny po kontakcie z pyłkiem traw, obowiązkowy kalendarz szczepień, oznaczenie grupy krwi Rh w karcie ciąży oraz dobór dawcy nerki przed przeszczepem mają wspólne podłoże biologiczne. W każdej z tych sytuacji układ odpornościowy musi bezbłędnie odróżniać własne komórki i nieszkodliwe cząsteczki otoczenia od groźnych patogenów.

Gdy mechanizmy obronne reagują zbyt silnie, atakują własne tkanki albo niszczą przeszczepiony narząd, współczesna medycyna interweniuje za pomocą szczepionek, immunoglobuliny anty-D lub celowanej immunosupresji. Ta lekcja wyjaśnia przyczyny alergii, autoagresji i AIDS, a zarazem przygotowuje do tematów o chorobach tarczycy i trzustki, rozwoju płodu w łożysku oraz dziedziczeniu grup krwi.

```recap
title: 'Zanim zaczniesz – przypomnienie odporności swoistej, wirusów i grup krwi'
prompt: 'Mechanizm konfliktu serologicznego, odrzucania przeszczepów i alergii opiera się na rozpoznawaniu obcych antygenów przez przeciwciała i limfocyty.'
tabs:
  - label: Limfocyty i przeciwciała
    text: 'Limfocyty T cytotoksyczne niszczą obce komórki, a komórki plazmatyczne z limfocytów B wytwarzają swoiste przeciwciała i komórki pamięci.'
    link: /lekcja/pp2026-lo-3-biologia-rozszerzony/odpornosc-wrodzona-nabyta-limfocyty-i-przeciwciala
    linkLabel: Odporność wrodzona i nabyta – limfocyty, przeciwciała i odpowiedź pierwotna
  - label: Retrowirus HIV
    text: 'HIV jest retrowirusem RNA, który przepisuje swój materiał genetyczny na DNA i wbudowuje go do genomu zakażonych limfocytów.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/wirusy-budowa-cykle-infekcyjne-retrowirusy-i-profilaktyka
    linkLabel: Wirusy – budowa, cykle infekcyjne, retrowirusy i profilaktyka
  - label: Grupy krwi i transplantologia
    text: 'Na powierzchni erytrocytów znajdują się antygeny A, B oraz czynnik Rh (antygen D), które decydują o zgodności przetaczania krwi.'
    link: /lekcja/pp2025-sp-7-biologia/transplantologia-i-krwiodawstwo
    linkLabel: Transplantologia i krwiodawstwo
  - label: Szczepienia i epidemie
    text: 'Szczepionka uczy układ odpornościowy rozpoznawania patogenu bez ryzyka przechodzenia pełnej choroby.'
    link: /lekcja/pp2025-sp-7-biologia/epidemie-i-szczepienia
    linkLabel: Epidemie i szczepienia
```

## Szczepienia ochronne – trening odporności bez ryzyka choroby

**Szczepionka** wywołuje **odporność czynną sztuczną**, wprowadzając do organizmu osłabiony lub niegroźny fragment patogenu, który pobudza limfocyty do wytworzenia komórek pamięci. Współczesna medycyna wykorzystuje kilka typów szczepionek:

- **Żywe atenuowane:** zawierają osłabione drobnoustroje niezdolne do wywołania pełnej choroby (np. przeciw odrze, śwince i różyczce).
- **Inaktywowane (zabite) lub podjednostkowe:** zawierają zabite patogeny albo jedynie wyizolowane białka lub unieszkodliwione toksyny – toksoidy (np. przeciw tężcowi, błonicy, WZW B).
- **Szczepionki mRNA i wektorowe:** dostarczają komórkom krótką instrukcję genetyczną do przejściowego wytworzenia pojedynczego białka wirusa (np. białka kolca), na które układ odpornościowy natychmiast reaguje, nie mając kontaktu z żywym wirusem.

Szczepienia chronią nie tylko zaszczepioną osobę. **Odporność populacyjna** to pośrednia ochrona osób niezaszczepionych wynikająca z przerwania łańcucha zakażeń przy wysokim odsetku osób odpornych (dla odry ok. $95\%$); nie oznacza ona zniknięcia wirusa z przyrody, lecz zabezpiecza niemowlęta i pacjentów po chemioterapii.

```scene
model: biologia/czynna-bierna
title: Co zostaje, gdy przeciwciał ubywa?
experiment: Znajdź chwilę, gdy po obu stronach jest tyle samo przeciwciał. Co pozwala przewidzieć różnicę po kolejnym kontakcie?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Moment
    type: choice
    options:
      - value: 0
        label: Początek
      - value: 1
        label: Później
      - value: 2
        label: Po czasie
      - value: 3
        label: Znów antygen
    value: 0
steps:
  - title: Dwie drogi do ochrony
    text: Po lewej organizm otrzymał gotowe przeciwciała. Mogą działać od razu. Po prawej dopiero uczy się rozpoznawać antygen. Żółte znaki Y oznaczają przeciwciała.
    state:
      wartosc: 0
  - title: Ten sam obraz na górze
    text: W tym przykładzie po obu stronach widać tyle samo przeciwciał. Sprawdź, gdzie powstały także komórki pamięci oznaczone literą M. Jak wpłynie to na kolejny kontakt z antygenem?
    state:
      wartosc: 1
  - title: Gdy przeciwciał ubyło
    text: Gotowe przeciwciała z czasem znikają. Po odpowiedzi czynnej nawet przy małej liczbie przeciwciał mogą zostać komórki pamięci.
    state:
      wartosc: 2
  - title: Krótko po kolejnym kontakcie
    text: Po prawej komórki pamięci pomagają szybko odtworzyć odpowiedź na ten sam antygen. Po lewej własna odpowiedź dopiero się zaczyna. Liczby symboli są umowne.
    state:
      wartosc: 3
```

## Zgodność tkankowa (MHC/HLA) i jej znaczenie w transplantologii

Na błonie komórkowej wszystkich komórek jądrzastych człowieka znajdują się swoiste glikoproteiny zwane antygenami **głównego układu zgodności tkankowej – MHC** (u człowieka określane jako **HLA**, *Human Leukocyte Antigens*). Białka HLA tworzą niemal indywidualny zestaw znaczników rozpoznawanych przez limfocyty (identyczny jedynie u bliźniąt jednojajowych); nie są one tym samym co grupa krwi AB0, choć przed przeszczepem narządu sprawdza się oba układy.

Gdy chirurg przeszczepi pacjentowi narząd (np. nerkę lub wątrobę) od obcego dawcy, limfocyty T cytotoksyczne biorcy rozpoznają obce białka HLA na komórkach narządu i rozpoczynają jego niszczenie – dochodzi do **odrzucenia przeszczepu**. Ryzyko odrzucenia zależy od typu przeszczepu:

- **Przeszczep autologiczny:** tkanka pochodzi od tego samego pacjenta (np. własny płat skóry po oparzeniu) – pełna zgodność, brak odrzucenia.
- **Przeszczep izogeniczny:** dawcą jest bliźnię jednojajowe – identyczne HLA, brak odrzucenia.
- **Przeszczep allogeniczny:** dawcą jest inny człowiek – wymaga starannego doboru grupy krwi AB0 oraz maksymalnej zgodności antygenów HLA, a następnie podawania leków hamujących odporność.
- **Przeszczep ksenogeniczny:** tkanka pochodzi od zwierzęcia innego gatunku (np. biologiczna zastawka serca) – najsilniejsza bariera immunologiczna.

```scene
model: biologia/grupy-krwi
title: Dobór dawcy narządu – zgodność grup krwi AB0 i białek HLA
caption: 'Uproszczony model doboru biorcy nerki spośród pięciu oczekujących pacjentów. Prześledź kolejno etap zgodności AB0, dopasowania sześciu znaczników HLA oraz pilności medycznej.'
height: 480
start: steps
params: { widok: narzad, etap: 0 }
controls:
  - { id: etap, label: Etap doboru biorcy, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Lista oczekujących i profil dawcy
    text: 'Każdy narząd od dawcy ma określoną grupę krwi w układzie AB0 oraz zestaw białek zgodności tkankowej HLA (na schemacie 6 głównych znaczników z grup A, B i DR).'
    focus: dawca
    state: { etap: 0 }
  - title: Krok 1 – filtracja według grup krwi AB0
    text: 'Biorca nie może mieć w osoczu naturalnych przeciwciał przeciwko antygenom grupy krwi dawcy, ponieważ doszłoby do natychmiastowego, gwałtownego odrzucenia narządu.'
    focus: grupa-krwi
    state: { etap: 1 }
  - title: Krok 2 – porównanie zgodności tkankowej HLA
    text: 'Wśród pacjentów zgodnych w układzie AB0 sprawdza się liczbę identycznych antygenów HLA. Im więcej zgodnych znaczników, tym mniejsze ryzyko odrzucenia przeszczepu przez limfocyty T biorcy.'
    focus: hla
    state: { etap: 2 }
  - title: Krok 3 – ostateczny wybór biorcy
    text: 'Wygrywa pacjent o najwyższej zgodności tkankowej, a przy remisie decydują dodatkowe kryteria kliniczne, m.in. pilność stanu zdrowia i czas oczekiwania.'
    focus: wybrany
    state: { etap: 3 }
parts:
  - id: dawca
    name: Profil dawcy
    text: 'Grupa krwi AB0 oraz sześć kluczowych znaczników HLA pobranego narządu.'
  - id: grupa-krwi
    name: Zgodność grup krwi AB0
    text: 'Pierwszy, bezwzględny warunek kwalifikacji biorcy narządu unaczynionego.'
  - id: hla
    name: Zgodność tkankowa HLA
    text: 'Porównanie białek MHC na powierzchni komórek dawcy i biorcy zmniejszające ryzyko odrzucenia.'
  - id: pilnosc
    name: Kryterium pilności
    text: 'Uwzględnia zagrożenie życia pacjenta przy zbliżonej zgodności immunologicznej.'
  - id: wybrany
    name: Wybrany biorca
    text: 'Pacjent z listy o najlepszym dopasowaniu immunologicznym i wskazaniach klinicznych.'
```

## Konflikt serologiczny w układzie Rh i profilaktyka anty-D

Przypomnijmy krótko grupy krwi w układzie Rh. Na powierzchni erytrocytów osób o grupie **$\text{Rh}^+$** występuje białkowy **antygen D**, natomiast na krwinkach osób **$\text{Rh}^-$** tego antygenu brak. W przeciwieństwie do układu AB0, osoba $\text{Rh}^-$ nie ma od urodzenia gotowych przeciwciał anty-D w osoczu – wytwarza je dopiero po kontakcie z obcymi erytrocytami $\text{Rh}^+$.

**Konflikt serologiczny** to reakcja immunologiczna, w której przeciwciała anty-D wytworzone przez matkę $\text{Rh}^-$ przenikają przez łożysko i niszczą erytrocyty $\text{Rh}^+$ płodu (odziedziczone po ojcu). Zestawienie odwrotne – matka $\text{Rh}^+$ i dziecko $\text{Rh}^-$ – nigdy nie wywołuje konfliktu Rh, ponieważ krwinki dziecka nie zawierają obcego antygenu D.

```steps
title: Przebieg konfliktu serologicznego i sposób jego powstrzymania
steps:
  - icon: 🧬
    title: '1. Pierwsza ciąża z dzieckiem Rh+ (uczula matkę)'
    text: 'Podczas ciąży krwiobiegi matki i płodu są oddzielone barierą łożyskową, więc dziecko zwykle rozwija się bezpiecznie. Dopiero podczas porodu (lub poronienia czy urazu) część erytrocytów $\text{Rh}^+$ płodu przedostaje się do krwi matki $\text{Rh}^-$.'
  - icon: 🛡️
    title: '2. Wytworzenie pamięci immunologicznej u matki'
    text: 'Układ odpornościowy matki rozpoznaje antygen D jako obcy. Limfocyty B tworzą komórki pamięci oraz drobne przeciwciała klasy **IgG anty-D**.'
  - icon: ⚠️
    title: '3. Kolejna ciąża z dzieckiem Rh+ (bez profilaktyki)'
    text: 'Przeciwciała klasy IgG są na tyle małe, że przenikają przez łożysko do krwiobiegu płodu. Łączą się z jego erytrocytami $\text{Rh}^+$ i wywołują ich masowy rozpad (**hemolizę**), prowadząc do groźnej **choroby hemolitycznej noworodka** (ciężka niedokrwistość, żółtaczka, uszkodzenie układu nerwowego).'
  - icon: 💉
    title: '4. Profilaktyka: podanie immunoglobuliny anty-D'
    text: 'Matce $\text{Rh}^-$ podaje się gotowe przeciwciała **anty-Rh (immunoglobulinę anty-D)** w ciągu $72\text{ godzin}$ po porodzie dziecka $\text{Rh}^+$ (oraz profilaktycznie ok. $28.\text{–}30.$ tygodnia ciąży). Podane przeciwciała błyskawicznie niszczą krwinki płodu krążące we krwi matki, **zanim jej własne limfocyty zdążą je rozpoznać i utworzyć komórki pamięci**.'
done: Mechanizm i profilaktyka konfliktu Rh opanowane!
```

```callout
kind: definicja
title: 'Dlaczego immunoglobulina anty-D zapobiega uczuleniu matki?'
text: 'Podanie gotowych przeciwciał anty-D to celowe wykorzystanie **odporności biernej sztucznej**. Zewnętrzne przeciwciała usuwają antygen D z krwi matki tak szybko, że nie dochodzi do uruchomienia jej własnej odpowiedzi pierwotnej. Po kilku tygodniach podane przeciwciała znikają z osocza matki, a kolejna ciąża z płodem $\text{Rh}^+$ przebiega bezpiecznie.'
```

## Zaburzenia odporności: alergie, choroby autoimmunizacyjne i niedobory

Zaburzenia pracy układu odpornościowego dzielimy na dwie przeciwstawne kategorie: odpowiedź **nadmierną lub błędnie skierowaną** (alergie i choroby autoimmunizacyjne) oraz odpowiedź **osłabioną** (niedobory odporności).

**Alergia (nadwrażliwość)** to nadmierna reakcja układu odpornościowego na **alergen** – nieszkodliwą cząsteczkę środowiska (np. pyłek roślin, roztocza kurzu, białko orzeszków), która nie jest trucizną ani żywym patogenem. Podczas pierwszego kontaktu limfocyty B produkują swoiste przeciwciała klasy **IgE**, osiadające na **komórkach tucznych** w skórze i błonach śluzowych. Przy kolejnym kontakcie alergen łączy cząsteczki IgE, co zmusza komórki tuczne do gwałtownego wyrzutu **histaminy** i innych mediatorów zapalnych.

Histamina rozszerza naczynia krwionośne, zwiększa ich przepuszczalność i kurczy mięśnie gładkie oskrzeli, wywołując katar sienny, pokrzywkę lub atak astmy. Najgroźniejszą, uogólnioną postacią alergii jest **wstrząs anafilaktyczny** (nagły spadek ciśnienia tętniczego i obrzęk dróg oddechowych), który wymaga natychmiastowego podania **adrenaliny**.

**Choroby autoimmunizacyjne (autoagresja)** wynikają z utraty autotolerancji – własne limfocyty T i autoprzeciwciała zaczynają niszczyć zdrowe komórki organizmu. Nie jest to choroba zakaźna ani efekt niedoboru odporności, lecz błędne skierowanie sprawnych mechanizmów obronnych przeciwko sobie. Do częstych chorób tego typu należą:

- **Choroba Hashimoto:** atak na komórki tarczycy prowadzący do jej niedoczynności.
- **Cukrzyca typu 1:** niszczenie komórek $\beta$ wysp trzustkowych wytwarzających insulinę.
- **Reumatoidalne zapalenie stawów (RZS):** przewlekły stan zapalny błony maziowej niszczący chrząstkę i kości stawów.
- **Stwardnienie rozsiane (SM):** niszczenie osłonek mielinowych włókien nerwowych w ośrodkowym układzie nerwowym.

```scene
model: biologia/alergia-i-autoagresja
title: 'Ta sama broń, trzy różne cele: patogen, alergen i własna tkanka'
caption: 'Przełącz cel odpowiedzi immunologicznej i prześledź cztery etapy reakcji. Zwróć uwagę na rolę przeciwciał IgE i histaminy w alergii oraz autoprzeciwciał w chorobach autoimmunizacyjnych.'
height: 480
start: steps
params: { widok: komorki, cel: patogen, etap: 0, odtwarzaj: false }
controls:
  - id: cel
    label: Cel reakcji
    type: choice
    value: patogen
    options:
      - { value: patogen, label: patogen (norma) }
      - { value: alergen, label: pyłek (alergia) }
      - { value: wlasne, label: własne komórki }
  - { id: etap, label: Etap reakcji, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj etapy, type: toggle, value: false }
steps:
  - title: Prawidłowa obrona przed patogenem
    text: 'Gdy celem jest chorobotwórczy drobnoustrój, limfocyty i przeciwciała neutralizują intruza, a własna tkanka pozostaje nienaruszona.'
    focus: patogen
    state: { cel: patogen, etap: 3, odtwarzaj: false }
  - title: Alergia – uczulenie (pierwszy kontakt)
    text: 'Po zetknięciu z pyłkiem roślinnym limfocyty B wytwarzają przeciwciała IgE, które zakotwiczają się na błonie komórki tucznej. Na tym etapie nie ma jeszcze objawów.'
    focus: tuczna
    state: { cel: alergen, etap: 1, odtwarzaj: false }
  - title: Alergia – wyrzut histaminy (kolejny kontakt)
    text: 'Ponowne pojawienie się pyłku spina cząsteczki IgE na komórce tucznej i wywołuje gwałtowne uwolnienie histaminy – pojawiają się obrzęk, katar i zaczerwienienie.'
    focus: histamina
    state: { cel: alergen, etap: 3, odtwarzaj: false }
  - title: Autoagresja – atak na własną tkankę
    text: 'W chorobie autoimmunizacyjnej nie ma intruza z zewnątrz. Autoprzeciwciała i limfocyty mylnie rozpoznają własne białko jako obce i uszkadzają zdrowe komórki.'
    focus: tkanka
    state: { cel: wlasne, etap: 3, odtwarzaj: false }
parts:
  - id: limfocyt
    name: Limfocyt
    text: 'Komórka odpornościowa rozpoznająca antygen i uruchamiająca produkcję przeciwciał.'
  - id: przeciwciala
    name: Przeciwciała
    text: 'Swoiste immunoglobuliny – w alergii klasy IgE, a w autoagresji autoprzeciwciała.'
  - id: patogen
    name: Patogen
    text: 'Prawdziwy czynnik chorobotwórczy wymagający zniszczenia.'
  - id: alergen
    name: Alergen
    text: 'Nieszkodliwa cząsteczka środowiska (np. pyłek) błędnie traktowana jak zagrożenie.'
  - id: tuczna
    name: Komórka tuczna
    text: 'Komórka magazynująca pęcherzyki z histaminą i receptorami dla przeciwciał IgE.'
  - id: histamina
    name: Histamina
    text: 'Mediator rozszerzający naczynia i wywołujący gwałtowne objawy alergiczne.'
  - id: tkanka
    name: Komórki własnej tkanki
    text: 'Zdrowe komórki organizmu, które w autoagresji stają się celem ataku.'
```

**Niedobory odporności** oznaczają zbyt słabą odpowiedź na zakażenia. Dzielimy je na **wrodzone (pierwotne)** – wywołane mutacjami genetycznymi (np. ciężki złożony niedobór odporności SCID) – oraz **nabyte (wtórne)**, które rozwijają się w trakcie życia wskutek zakażeń, niedożywienia, chemioterapii lub napromieniowania.

Najważniejszym przykładem nabytego niedoboru odporności jest **AIDS** (zespół nabytego niedoboru odporności) wywoływany przez retrowirusa **HIV**. Wirus HIV zakaża i stopniowo niszczy **limfocyty T pomocnicze ($\text{T}_h$)**. Bez tych koordynatorów załamuje się zarówno odpowiedź komórkowa, jak i humoralna, dlatego pacjent ginie od zakażeń oportunistycznych i nowotworów niegroźnych dla zdrowego człowieka.

## Kiedy stosuje się immunosupresję?

**Immunosupresja** to zamierzone, kontrolowane przez lekarza osłabienie reaktywności układu odpornościowego za pomocą leków (immunosupresantów) – w odróżnieniu od niedoboru odporności nie jest to choroba, lecz celowa metoda leczenia. Choć zwiększa ona podatność pacjenta na infekcje, w trzech sytuacjach klinicznych ratuje zdrowie i życie:

1. **Po przeszczepach allogenicznych narządów i tkanek:** zapobiega zniszczeniu obcego narządu przez limfocyty T biorcy.
2. **W ciężkich chorobach autoimmunizacyjnych** (np. RZS, toczeń, zaostrzenia stwardnienia rozsianego): ogranicza niszczenie własnych tkanek i przewlekły stan zapalny.
3. **W ciężkich, opornych na standardowe leczenie chorobach alergicznych** (np. ciężkiej astmie oskrzelowej): wycisza zagrażającą życiu nadreaktywność zapalną dróg oddechowych.

```reveal
title: 'Zadanie analityczne: Dlaczego biorca nerki musi unikać surowego mięsa i kontaktu z osobami chorymi?'
prompt: 'Pacjent po przeszczepie nerki od niespokrewnionego dawcy przyjmuje na stałe leki immunosupresyjne. Wyjaśnij związek między tym leczeniem a koniecznością zachowania szczególnej higieny i profilaktyki zakażeń.'
hint: 'Zastanów się, czy leki immunosupresyjne wyłączają wyłącznie reakcję na białka HLA przeszczepu, czy obniżają ogólną aktywność limfocytów.'
answer: 'Leki immunosupresyjne hamują podziały i aktywność limfocytów T oraz reakcję zapalną, chroniąc przeszczepioną nerkę przed odrzuceniem. Jednocześnie obniżają one ogólną zdolność organizmu do zwalczania drobnoustrojów (bakterii, wirusów, grzybów), dlatego pacjent po przeszczepie jest znacznie bardziej podatny na ciężkie infekcje pokarmowe i oddechowe.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego przed przeszczepem nerki od niespokrewnionego dawcy bada się nie tylko grupę krwi AB0, ale także zestaw białek HLA?'
    options:
      - text: 'Ponieważ białka HLA transportują tlen w erytrocytach przeszczepionej nerki.'
        feedback: 'Tlen w erytrocytach transportuje hemoglobina; białka HLA są znacznikami zgodności tkankowej na komórkach jądrzastych.'
      - text: 'Ponieważ im większa zgodność antygenów HLA dawcy i biorcy, tym słabsza reakcja limfocytów T biorcy i mniejsze ryzyko odrzucenia przeszczepu.'
        correct: true
      - text: 'Ponieważ białka HLA są enzymami trawiącymi mocznik w nerce.'
        feedback: 'Białka HLA nie są enzymami trawiennymi – służą do prezentacji antygenów i rozpoznawania komórek własnych od obcych.'
    explanation: 'Układ odpornościowy biorcy rozpoznaje obce warianty białek MHC/HLA jako sygnał obcości. Maksymalne dopasowanie HLA ogranicza atak limfocytów $\text{T}_c$ na przeszczep.'
  - question: 'W jakiej parze rodziców i dziecka istnieje ryzyko wystąpienia konfliktu serologicznego w układzie Rh oraz jak zapobiega się jego skutkom?'
    options:
      - text: 'Matka $\text{Rh}^+$, dziecko $\text{Rh}^-$; zapobiega się przez podanie szczepionki z antygenem D.'
        feedback: 'Gdy matka ma czynnik $\text{Rh}^+$, krwinki dziecka $\text{Rh}^-$ nie mają obcego antygenu D, więc konflikt Rh nie powstaje.'
      - text: 'Matka $\text{Rh}^-$, dziecko $\text{Rh}^+$; matce podaje się gotowe przeciwciała anty-D, które niszczą krwinki płodu zanim pobudzą jej układ odpornościowy.'
        correct: true
      - text: 'Oboje rodzice $\text{Rh}^-$; zapobiega się przez przeszczep szpiku kostnego.'
        feedback: 'Dwoje rodziców $\text{Rh}^-$ (genotyp $dd$) może mieć wyłącznie dziecko $\text{Rh}^-$, więc nie ma ryzyka konfliktu Rh.'
    explanation: 'Konflikt Rh grozi dziecku $\text{Rh}^+$ rozwijającemu się w organizmie matki $\text{Rh}^-$. Podanie immunoglobuliny anty-D usuwa krwinki płodu z krwi matki i blokuje wytworzenie pamięci immunologicznej.'
  - question: 'Który opis prawidłowo przedstawia sekwencję zdarzeń podczas reakcji alergicznej przy powtórnym kontakcie z alergenem?'
    options:
      - text: 'Alergen łączy przeciwciała IgE osadzone na komórkach tucznych, co powoduje gwałtowne uwolnienie histaminy i objawy zapalne.'
        correct: true
      - text: 'Alergen niszczy bezpośrednio limfocyty $\text{T}_h$, powodując całkowity zanik przeciwciał w organizmie.'
        feedback: 'Niszczenie limfocytów $\text{T}_h$ to mechanizm zakażenia wirusem HIV, a nie reakcji alergicznej.'
      - text: 'Alergen wiąże się z hemoglobiną i blokuje jej powinowactwo do tlenu.'
        feedback: 'Blokowanie hemoglobiny wywołuje tlenek węgla, natomiast alergia jest nadreaktywnością układu odpornościowego.'
    explanation: 'Podczas pierwszego kontaktu dochodzi do uczulenia (powstają IgE wiążące się z komórkami tucznymi). Kolejny kontakt wyzwala degranulację komórek tucznych i wyrzut histaminy.'
  - question: 'Która z poniższych sytuacji NIE jest wskazaniem do zastosowania leczenia immunosupresyjnego?'
    options:
      - text: 'Stan po allogenicznym przeszczepie nerki lub serca.'
        feedback: 'Po przeszczepie allogenicznym immunosupresja jest konieczna, aby zapobiec odrzuceniu narządu.'
      - text: 'Ciężka postać choroby autoimmunizacyjnej, np. reumatoidalnego zapalenia stawów.'
        feedback: 'W ciężkich chorobach autoimmunizacyjnych immunosupresja wycisza niszczenie własnych tkanek.'
      - text: 'Rozwinięty zespół nabytego niedoboru odporności (AIDS).'
        correct: true
    explanation: 'W AIDS układ odpornościowy jest już skrajnie osłabiony przez utratę limfocytów $\text{T}_h$. Dodatkowa immunosupresja pogłębiłaby zagrożenie śmiertelnymi zakażeniami.'
```

## Podsumowanie

- **Szczepienia** budują bezpieczną odporność czynną sztuczną i – po przekroczeniu progu zaszczepienia – tworzą **odporność populacyjną** chroniącą osoby wrażliwe.
- **Zgodność tkankowa (MHC/HLA)** określa immunologiczną tożsamość komórek; w transplantologii minimalizowanie różnic AB0 i HLA ogranicza ryzyko odrzucenia przeszczepu allogenicznego.
- **Konflikt serologiczny Rh** dotyczy matki $\text{Rh}^-$ i płodu $\text{Rh}^+$; profilaktyczne podanie **immunoglobuliny anty-D** usuwa krwinki płodu z krwi matki, uniemożliwiając powstanie pamięci immunologicznej i niszczenie erytrocytów kolejnego płodu.
- **Alergia** to nadwrażliwość zależna od IgE i histaminy z komórek tucznych. **Choroby autoimmunizacyjne** (Hashimoto, cukrzyca typu 1, RZS) polegają na ataku na własne tkanki, a **niedobory odporności** (np. AIDS) na osłabieniu obrony.
- **Immunosupresję** stosuje się celowo po przeszczepach allogenicznych, w ciężkich chorobach autoimmunizacyjnych oraz w ciężkich alergiach.
