---
title: "Aldehydy i ketony: budowa, otrzymywanie, redukcja oraz próby Tollensa i Trommera"
requirements: ["XV.1", "XV.2", "XV.3"]
minutes: 50
status: recenzja
goals:
  - 'porównasz budowę cząsteczek aldehydów i ketonów, określisz hybrydyzację atomu węgla karbonylowego oraz podasz nazwy systematyczne i izomery funkcyjne dla wzoru $\text{C}_n\text{H}_{2n}\text{O}$,'
  - 'zapiszesz równania reakcji otrzymywania aldehydów i ketonów przez utlenianie alkoholi I- i II-rzędowych oraz uwodnienie alkinów, a także ich redukcji do alkoholi,'
  - 'zaprojektujesz doświadczenie odróżniające aldehyd od ketonu i zapiszesz pełne, zbilansowane równania jonowe oraz cząsteczkowe prób Tollensa i Trommera w środowisku zasadowym,'
  - 'wykonasz obliczenia stechiometryczne i redoks z udziałem związków karbonylowych.'
keywords: [aldehydy, ketony, grupa karbonylowa, próba Tollensa, lustro srebrowe, próba Trommera, tautomeria keto-enolowa, izomeria funkcyjna, redukcja związków karbonylowych]
---

## Lustro ze szklanej probówki i zagadka dwóch izomerów

W XIX wieku niemieccy chemicy zauważyli, że ogrzanie niepozornej bezbarwnej cieczy z amoniakalnym roztworem soli srebra zamienia wnętrze szklanej probówki w idealnie błyszczące **lustro srebrowe**. Ta sama reakcja z izomerem o identycznym wzorze sumarycznym $\text{C}_3\text{H}_6\text{O}$ – dobrze znanym acetonem ze zmywacza do paznokci – nie daje jednak absolutnie żadnego efektu.

Oba związki zawierają tę samą grupę funkcyjną: **grupę karbonylową** $\text{C}=\text{O}$. Skąd więc tak dramatyczna różnica w reaktywności? Wszystko zależy od jednego atomu wodoru – a dokładniej od tego, czy grupa karbonylowa leży na samym końcu łańcucha węglowego, czy w jego wnętrzu.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli potrzebujesz szybkiego odświeżenia grup funkcyjnych, izomerii lub stopni utlenienia, otwórz wybraną kartę.'
tabs:
  - label: 'Grupy funkcyjne'
    text: 'Grupa funkcyjna decyduje o reaktywności związku organicznego. W aldehydach jest to grupa aldehydowa $-\text{CHO}$, a w ketonach grupa ketonowa $-\text{CO}-$.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: 'Wróć do grup funkcyjnych (klasa II)'
  - label: 'Izomeria konstytucyjna'
    text: 'Związki o tym samym wzorze sumarycznym, lecz różnych grupach funkcyjnych to **izomery funkcyjne** – tak jak propanal i propanon ($\text{C}_3\text{H}_6\text{O}$).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
    linkLabel: 'Wróć do izomerii konstytucyjnej (klasa II)'
  - label: 'Stopień utlenienia'
    text: 'W reakcjach redoks atom węgla grupy aldehydowej podwyższa swój stopień utlenienia, redukując jony $\text{Ag}^+$ do metalicznego srebra lub $\text{Cu}^{2+}$ do $\text{Cu}^+$ w $\text{Cu}_2\text{O}$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/jony-proste-i-stopien-utlenienia
    linkLabel: 'Wróć do stopni utlenienia (klasa I)'
```

## Budowa grupy karbonylowej, nazewnictwo i izomeria

Wspólnym elementem budowy wszystkich aldehydów i ketonów jest **grupa karbonylowa** $>\text{C}=\text{O}$. Atom węgla tej grupy tworzy trzy wiązania typu $\sigma$ i jedno wiązanie typu $\pi$ z atomem tlenu, dlatego przyjmuje hybrydyzację **$\text{sp}^2$**. Trzy wiązania $\sigma$ leżą w jednej płaszczyźnie (struktura płaska trygonalna) pod kątami bliskimi **$120^\circ$**.

Ze względu na wyraźną różnicę elektroujemności między tlenem ($E_{\text{O}} = 3{,}44$) a węglem ($E_{\text{C}} = 2{,}55$, czyli $\Delta E = 0{,}89$) wiązanie $\text{C}=\text{O}$ – zwłaszcza ruchliwa para elektronowa wiązania $\pi$ – jest silnie spolaryzowane w stronę tlenu:

$$
\text{C}^{\delta+}=\text{O}^{\delta-}
$$

Ten rozkład ładunku ma dwie kluczowe konsekwencje dla właściwości i reakcji związków karbonylowych:
- **Reaktywność:** atom węgla z cząstkowym ładunkiem dodatnim ($\delta^+$) jest celem ataku czynników nukleofilowych (bogatych w elektrony), a podwójne wiązanie $\text{C}=\text{O}$ ulega reakcjom addycji (np. przyłączaniu wodoru).
- **Właściwości fizyczne:** między samymi cząsteczkami aldehydu lub ketonu **nie powstają wiązania wodorowe** (ponieważ żaden atom wodoru nie jest połączony bezpośrednio z tlenem), działają jedynie oddziaływania dipol–dipol. Dlatego ich temperatury wrzenia są znacznie niższe niż alkoholi o zbliżonej masie cząsteczkowej (np. propanal: $49\,^\circ\text{C}$, propanon: $56\,^\circ\text{C}$, ale propan-1-ol: $97\,^\circ\text{C}$), lecz wyższe niż niepolarnych alkanów (butan: $-0{,}5\,^\circ\text{C}$). Jednocześnie wolne pary elektronowe tlenu karbonylowego mogą pełnić rolę akceptora w wiązaniach wodorowych z wodą – stąd niższe aldehydy (metanal, etanal, propanal) oraz aceton bardzo dobrze rozpuszczają się w wodzie.

```callout
kind: definicja
title: 'Aldehydy i ketony – położenie grupy karbonylowej'
text: |
  - **Aldehydy** ($\text{R}-\text{CHO}$, gdzie $\text{R}$ to atom wodoru lub grupa węglowodorowa) mają grupę karbonylową na **końcu łańcucha** (przy atomie węgla $\text{C1}$). Atom węgla karbonylowego jest związany z co najmniej jednym atomem wodoru – w metanalu ($\text{HCHO}$) aż z dwoma.
  - **Ketony** ($\text{R}_1-\text{CO}-\text{R}_2$, gdzie $\text{R}_1, \text{R}_2$ to grupy węglowodorowe) mają grupę karbonylową **wewnątrz łańcucha** – atom węgla karbonylowego łączy się z dwoma innymi atomami węgla i nie ma przy sobie żadnego atomu wodoru.
```

### Nazewnictwo systematyczne, zwyczajowe i izomeria funkcyjna

W nazwach systematycznych IUPAC:
- nazwę **aldehydu** tworzysz, dodając do nazwy węglowodoru macierzystego (z najdłuższym łańcuchem zawierającym atom węgla grupy $-\text{CHO}$) końcówkę **`-al`**. Atom węgla grupy $-\text{CHO}$ ma **zawsze lokant $1$**, dlatego cyfry $1$ nie wpisuje się w nazwie (np. `3-metylobutanal`, nigdy `3-metylobutan-1-al`);
- nazwę **ketonu** tworzysz, dodając końcówkę **`-on`** wraz z najniższym możliwym lokantem grupy karbonylowej (np. `pentan-2-on`, `pentan-3-on`; dla propanonu i butanonu lokant $2$ jest jedynym możliwym, więc zwykle się go pomija).

Nasycone aldehydy monokarbonylowe i nasycone ketony monokarbonylowe mają wspólny wzór ogólny **$\text{C}_n\text{H}_{2n}\text{O}$**, więc poczynając od $n = 3$ tworzą pary **izomerów funkcyjnych**.

| Wzór sumaryczny | Aldehydy (nazwa IUPAC / zwyczajowa) | Ketony (nazwa IUPAC / zwyczajowa) | Stan skupienia ($20\,^\circ\text{C}$) |
| :--- | :--- | :--- | :--- |
| $\text{CH}_2\text{O}$ | $\text{HCHO}$ – metanal (formaldehyd, aldehyd mrówkowy) | brak (keton wymaga min. 3 atomów C) | bezbarwny gaz o ostrym zapachu |
| $\text{C}_2\text{H}_4\text{O}$ | $\text{CH}_3\text{CHO}$ – etanal (aldehyd octowy) | brak | lotna ciecz ($T_w = 20{,}2\,^\circ\text{C}$) |
| $\text{C}_3\text{H}_6\text{O}$ | $\text{CH}_3\text{CH}_2\text{CHO}$ – propanal (aldehyd propionowy) | $\text{CH}_3\text{COCH}_3$ – propanon (aceton) | lotne ciecze |
| $\text{C}_4\text{H}_8\text{O}$ | $\text{CH}_3\text{CH}_2\text{CH}_2\text{CHO}$ – butanal;<br>$(\text{CH}_3)_2\text{CHCHO}$ – 2-metylopropanal | $\text{CH}_3\text{COCH}_2\text{CH}_3$ – butanon (keton etylowo-metylowy) | bezbarwne ciecze |
| $\text{C}_7\text{H}_6\text{O}$ | $\text{C}_6\text{H}_5\text{CHO}$ – benzenokarboaldehyd (aldehyd benzoesowy, benzaldehyd) | brak dla tej liczby atomów C (najprostszy keton aromatyczno-alifatyczny to acetofenon $\text{C}_6\text{H}_5\text{COCH}_3$) | ciecz o zapachu gorzkich migdałów |

```callout
kind: uwaga
title: 'Pułapka maturalna: zapis –CHO a –COH'
text: 'Grupę aldehydową zapisuj zawsze jako **$-\text{CHO}$** (atom wodoru jest związany z węglem, a nie z tlenem!). Zapis $-\text{COH}$ jest błędny, ponieważ sugerowałby obecność grupy hydroksylowej $-\text{OH}$ jak w alkoholu.'
```

## Otrzymywanie i redukcja aldehydów oraz ketonów

### 1. Łagodne utlenianie alkoholi I- i II-rzędowych

Kierunek utleniania alkoholu zależy ściśle od jego rzędowości:
- **Alkohole I-rzędowe** pod wpływem łagodnych utleniaczy (np. rozgrzanego tlenku miedzi(II) $\text{CuO}$) utleniają się do **aldehydów**.
- **Alkohole II-rzędowe** utleniają się (zarówno wobec $\text{CuO}$, jak i mocniejszych utleniaczy, np. zakwaszonego $\text{K}_2\text{Cr}_2\text{O}_7$) do **ketonów**.
- **Alkohole III-rzędowe** nie ulegają łagodnemu utlenianiu, ponieważ przy atomie węgla połączonym z $-\text{OH}$ brakuje atomu wodoru.

**Obowiązkowe doświadczenie laboratoryjne: otrzymywanie etanalu z etanolu.** Rozgrzaną w płomieniu palnika miedzianą spiralę pokrytą czarnym nalotem $\text{CuO}$ zanurza się kilkakrotnie w probówce z niewielką ilością etanolu. Czarna powłoka $\text{CuO}$ znika, odsłaniając czerwonobrunatną, lśniącą miedź, a nad probówką pojawia się charakterystyczny zapach niedojrzałych zielonych jabłek:

$$
\text{CH}_3\text{CH}_2\text{OH} + \text{CuO} \xrightarrow{T} \text{CH}_3\text{CHO} + \text{Cu} + \text{H}_2\text{O}
$$

Analogicznie z propan-2-olu (alkoholu II-rzędowego) otrzymuje się propanon (aceton):

$$
\text{CH}_3-\text{CH(OH)}-\text{CH}_3 + \text{CuO} \xrightarrow{T} \text{CH}_3-\text{CO}-\text{CH}_3 + \text{Cu} + \text{H}_2\text{O}
$$

```callout
kind: wskazowka
title: 'Dlaczego przy utlenianiu alkoholu I-rzędowego trzeba uważać na silny utleniacz?'
text: 'Aldehyd utlenia się znacznie łatwiej niż alkohol. Jeśli zamiast łagodnego $\text{CuO}$ użyjesz gorącego, zakwaszonego roztworu $\text{KMnO}_4$ lub nadmiaru $\text{K}_2\text{Cr}_2\text{O}_7/\text{H}_2\text{SO}_4$ bez natychmiastowego oddestylowywania lotnego aldehydu, reakcja pobiegnie dalej – aż do **kwasu karboksylowego** ($\text{R}-\text{CH}_2\text{OH} \to \text{R}-\text{CHO} \to \text{R}-\text{COOH}$). W przypadku alkoholu II-rzędowego reakcja zatrzymuje się na ketonie.'
```

### 2. Katalityczne uwodnienie alkinów (reakcja Kuczerowa)

Przyłączanie wody do wiązania potrójnego w obecności katalizatora ($\text{HgSO}_4$ w środowisku wodnego $\text{H}_2\text{SO}_4$) prowadzi najpierw do nietrwałego alkoholu winylowego (**enolu**, czyli związku z grupą $-\text{OH}$ przy węglu wiązania $\text{C}=\text{C}$), który natychmiast przegrupowuje się do trwalszego związku karbonylowego (**tautomeria keto-enolowa**).

- **Etyn (acetylen)** jest jedynym alkinem dającym **aldehyd** (etanal):

$$
\text{HC}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{HgSO}_4,\ \text{H}_2\text{SO}_4,\ T} \big[\text{CH}_2=\text{CH}-\text{OH}\big] \longrightarrow \text{CH}_3-\text{CHO}
$$

- **Wszystkie pozostałe alkiny** ulegają uwodnieniu zgodnie z **regułą Markownikowa** (atom wodoru przyłącza się do węgla bogatszego w wodór, a grupa $-\text{OH}$ do węgla uboższego w wodór), dając po przegrupowaniu **ketony**, np. z propynu powstaje propanon:

$$
\text{CH}_3-\text{C}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{HgSO}_4,\ \text{H}_2\text{SO}_4,\ T} \big[\text{CH}_3-\text{C(OH)}=\text{CH}_2\big] \longrightarrow \text{CH}_3-\text{CO}-\text{CH}_3
$$

### 3. Redukcja (uwodornienie) aldehydów i ketonów

Przyłączenie cząsteczki wodoru do podwójnego wiązania $\text{C}=\text{O}$ w obecności katalizatora metalicznego ($\text{Ni}$, $\text{Pt}$ lub $\text{Pd}$, w podwyższonej temperaturze i ciśnieniu) jest reakcją odwrotną do utleniania alkoholi:
- **aldehyd** redukuje się do **alkoholu I-rzędowego**:

$$
\text{CH}_3\text{CH}_2\text{CHO} + \text{H}_2 \xrightarrow{\text{Ni},\ T,\ p} \text{CH}_3\text{CH}_2\text{CH}_2\text{OH}
$$

- **keton** redukuje się do **alkoholu II-rzędowego**:

$$
\text{CH}_3\text{COCH}_3 + \text{H}_2 \xrightarrow{\text{Ni},\ T,\ p} \text{CH}_3\text{CH(OH)CH}_3
$$

W laboratorium do selektywnej redukcji grupy karbonylowej stosuje się także wodorki kompleksowe, np. $\text{NaBH}_4$ lub $\text{LiAlH}_4$.

## Odróżnianie aldehydów od ketonów: próby Tollensa i Trommera

Najważniejszą różnicą chemiczną między aldehydami a ketonami jest **podatność na utlenianie łagodnymi utleniaczami**. Zobacz najpierw, jak wygląda to w probówkach i w skali drobin.

```scene
model: chemia/tollens-i-trommer-lab
title: Próby Tollensa i Trommera w dwóch probówkach
caption: 'Probówka 1 – aldehyd, probówka 2 – propanon (keton). Wybierz próbę i aldehyd, kliknij „Ogrzej” i porównaj probówki. Lupa z prawej pokazuje, co dzieje się z grupą –CHO; na rysunku jest kilka drobin, w probówce – miliardy.'
height: 500
markers: false
params: { proba: tollens, substancja: etanal, etap: 0 }
controls:
  - id: proba
    label: Próba
    type: choice
    options: [{ value: tollens, label: 'Tollensa' }, { value: trommer, label: 'Trommera' }]
  - id: substancja
    label: 'Aldehyd w probówce 1'
    type: choice
    options: [{ value: etanal, label: 'etanal' }, { value: metanal, label: 'metanal' }]
steps:
  - title: Dwie probówki, ten sam odczynnik
    text: 'W obu probówkach jest bezbarwny odczynnik Tollensa – jony $[\text{Ag(NH}_3)_2]^+$ i $\text{OH}^-$. Do probówki 1 dodano etanal, do probówki 2 propanon. Obie stoją w łaźni wodnej o temperaturze $50\text{–}60\,^\circ\text{C}$. Kliknij „Ogrzej”.'
    state: { proba: tollens, substancja: etanal, etap: 0 }
  - title: Lustro powstaje tylko przy aldehydzie
    text: 'Na ściankach probówki 1 osiada metaliczne srebro – **lustro srebrowe**. W probówce 2 roztwór zostaje bezbarwny i klarowny. Ten sam odczynnik, inny wynik: różnica tkwi w budowie grupy karbonylowej.'
    state: { proba: tollens, substancja: etanal, etap: 1 }
  - title: Co się dzieje z grupą –CHO
    text: 'Atom wodoru przy węglu karbonylowym zostaje zastąpiony przez $\text{O}^-$: grupa $-\text{CHO}$ staje się grupą $-\text{COO}^-$. Stopień utlenienia tego węgla rośnie z $+1$ do $+3$, więc etanal oddaje $2$ elektrony. Przyjmują je dwa jony $\text{Ag}^+$ – każdy po jednym – i stają się atomami srebra.'
    state: { proba: tollens, substancja: etanal, etap: 1 }
    focus: lupa-aldehyd
  - title: Dlaczego keton nie reaguje
    text: 'W propanonie węgiel karbonylowy ma stopień utlenienia $+2$ i jest związany z dwoma atomami węgla – nie ma przy nim atomu wodoru. Utlenienie wymagałoby rozerwania mocnego wiązania $\text{C}-\text{C}$, a na to łagodny utleniacz jest za słaby.'
    state: { proba: tollens, substancja: etanal, etap: 1 }
    focus: lupa-keton
  - title: Próba Trommera – miedź zamiast srebra
    text: 'Teraz w obu probówkach jest świeży, niebieski osad $\text{Cu(OH)}_2$ w nadmiarze zasady. Po ogrzaniu osad z etanalem przechodzi przez barwę żółtopomarańczową w **ceglastoczerwony** $\text{Cu}_2\text{O}$. Dwa jony $\text{Cu}^{2+}$ przyjmują po elektronie i stają się jonami $\text{Cu}^+$. Z propanonem osad zostaje niebieski.'
    state: { proba: trommer, substancja: etanal, etap: 1 }
  - title: Metanal oddaje cztery elektrony
    text: 'W metanalu przy węglu są **dwa** atomy wodoru, a węgiel ma stopień utlenienia $0$. W nadmiarze odczynnika oba atomy H zostają zastąpione – powstaje $\text{CO}_3^{2-}$, a węgiel osiąga $+4$. Jedna cząsteczka $\text{HCHO}$ oddaje więc $4$ elektrony i redukuje cztery jony $\text{Ag}^+$, a nie dwa.'
    state: { proba: tollens, substancja: metanal, etap: 1 }
  - title: Twoja kolej
    text: 'Ile cząsteczek $\text{Cu}_2\text{O}$ powstanie z jednej cząsteczki metanalu w próbie Trommera w nadmiarze odczynnika? Policz elektrony, a potem kliknij „Ogrzej” i sprawdź w lupie i w równaniu.'
    state: { proba: trommer, substancja: metanal, etap: 0 }
parts:
  - id: probowka-aldehyd
    name: Probówka 1 – aldehyd
    text: 'Etanal ($\text{CH}_3\text{CHO}$) albo metanal ($\text{HCHO}$). Wynik dodatni: lustro srebrowe (Tollens) albo ceglastoczerwony osad $\text{Cu}_2\text{O}$ (Trommer).'
  - id: probowka-keton
    name: Probówka 2 – propanon
    text: 'Keton ($\text{CH}_3\text{COCH}_3$) – wynik obu prób ujemny: odczynnik Tollensa zostaje bezbarwny, osad $\text{Cu(OH)}_2$ – niebieski.'
  - id: grzanie
    name: Ogrzewanie
    text: 'Próbę Tollensa prowadzi się w łaźni wodnej ($50\text{–}60\,^\circ\text{C}$), próbę Trommera – ogrzewając probówki w płomieniu palnika.'
  - id: lupa-aldehyd
    name: 'Lupa: grupa –CHO'
    text: 'Atom H przy węglu karbonylowym zastępuje $\text{O}^-$ (–CHO → –COO⁻). Elektrony oddane przez węgiel przyjmują jony metalu: $\text{Ag}^+ \to \text{Ag}$ albo $\text{Cu}^{2+} \to \text{Cu}^+$.'
  - id: lupa-keton
    name: 'Lupa: propanon'
    text: 'Przy węglu karbonylowym ketonu nie ma atomu wodoru – łagodny utleniacz nie ma czego utlenić.'
  - id: rownanie
    name: Obserwacje i równanie
    text: 'Pełne równanie jonowe próby dla aldehydu z probówki 1 i bilans elektronów. Środowisko jest zasadowe, dlatego produktem jest anion $\text{R}-\text{COO}^-$, a nie wolny kwas.'
```

- W aldehydzie ($\text{R}-\text{CHO}$) atom węgla grupy karbonylowej ma stopień utlenienia **$+1$** (w metanalu $\text{HCHO}$ wynosi **$0$**) i tworzy wiązanie $\text{C}-\text{H}$, które łatwo utlenić do $-\text{COOH}$ (węgiel na $+3$). Dlatego aldehydy są **silnymi reduktorami**.
- W ketonie ($\text{R}_1-\text{CO}-\text{R}_2$) atom węgla karbonylowego ma już stopień utlenienia **$+2$** i nie ma przy sobie żadnego atomu wodoru – jego utlenienie wymagałoby rozerwania mocnego wiązania $\text{C}-\text{C}$. Dlatego proste ketony **nie reagują** ani z odczynnikiem Tollensa, ani z odczynnikiem Trommera (wynik obu prób jest ujemny).

```steps
title: 'Procedura laboratoryjna: jak w probówkach odróżnić aldehyd od ketonu?'
steps:
  - title: 'Krok 1 – Przygotowanie prób i próby Tollensa'
    text: 'Do dwóch czystych, odtłuszczonych probówek wlewasz po $2\ \text{cm}^3$ roztworu $\text{AgNO}_3$, dodajesz kroplę $\text{NaOH}$ (strąca się brunatny osad $\text{Ag}_2\text{O}$), a następnie kroplami dodajesz wodę amoniakalną ($\text{NH}_3\cdot\text{H}_2\text{O}$) aż do całkowitego roztworzenia osadu. Powstaje bezbarwny **odczynnik Tollensa** zawierający jony kompleksowe $[\text{Ag(NH}_3)_2]^+$ i jony $\text{OH}^-$.'
  - title: 'Krok 2 – Wynik próby Tollensa w łaźni wodnej'
    text: 'Do probówki 1 dodajesz badany związek A (np. etanal lub metanal), a do probówki 2 związek B (np. propanon) i wstawiasz obie probówki na kilka minut do ciepłej łaźni wodnej ($50\text{--}60\,^\circ\text{C}$). W probówce z **aldehydem** na ściankach osadza się błyszcząca srebrzysta warstwa metalicznego srebra (**lustro srebrowe**). W probówce z **ketonem** roztwór pozostaje bezbarwny i klarowny.'
  - title: 'Krok 3 – Przygotowanie świeżego odczynnika Trommera'
    text: 'W dwóch nowych probówkach strącasz świeży wodorotlenek miedzi(II), mieszając roztwór $\text{CuSO}_4$ z nadmiarem roztworu $\text{NaOH}$: $\text{Cu}^{2+} + 2\text{OH}^- \rightarrow \text{Cu(OH)}_2\downarrow$. W obu probówkach powstaje niebieski, galaretowaty osad w środowisku silnie zasadowym.'
  - title: 'Krok 4 – Ogrzewanie w próbie Trommera'
    text: 'Dodajesz do probówki 1 związek A, a do probówki 2 związek B i ogrzewasz zawartość obu probówek w płomieniu palnika. W probówce z **aldehydem** niebieski osad zmienia barwę przez żółtopomarańczową aż do **ceglastoczerwonego osadu tlenku miedzi(I) $\text{Cu}_2\text{O}$**.'
  - title: 'Krok 5 – Uwaga na keton przy długim ogrzewaniu!'
    text: 'W probówce z **ketonem** ceglastoczerwony osad nie powstaje. Jeśli jednak ogrzewasz ją zbyt długo i intensywnie, sam niebieski $\text{Cu(OH)}_2$ ulegnie rozkładowi termicznemu do **czarnego osadu $\text{CuO}$**: $\text{Cu(OH)}_2 \xrightarrow{T} \text{CuO}\downarrow + \text{H}_2\text{O}$. Czarny osad nie oznacza więc pozytywnej próby Trommera!'
done: 'Rozumiem procedurę obu prób!'
```

### Pełne równania prób Tollensa i Trommera – wersja maturalna CKE

Ponieważ **obie próby przebiegają w środowisku zasadowym** (nadmiar jonów $\text{OH}^-$ i/lub $\text{NH}_3$), powstający z utlenienia aldehydu kwas karboksylowy zostaje natychmiast zobojętniony do **anionu karboksylanowego $\text{R}-\text{COO}^-$** (lub soli sodowej/amonowej). Zapis z wolnym kwasem $\text{R}-\text{COOH}$ bywa spotykany jako uproszczenie, lecz na maturze rozszerzonej CKE za w pełni poprawne uznaje się równania uwzględniające środowisko zasadowe!

#### 1. Próba Tollensa (reakcja lustra srebrowego)

- **Pełne równanie jonowe (zalecane na maturze rozszerzonej):**

$$
\text{R}-\text{CHO} + 2[\text{Ag(NH}_3)_2]^+ + 3\text{OH}^- \xrightarrow{T} \text{R}-\text{COO}^- + 2\text{Ag}\downarrow + 4\text{NH}_3 + 2\text{H}_2\text{O}
$$

- **Równanie cząsteczkowe dla etanalu z wodorotlenkiem diaminasrebra(I):**

$$
\text{CH}_3\text{CHO} + 2[\text{Ag(NH}_3)_2]\text{OH} \xrightarrow{T} \text{CH}_3\text{COONH}_4 + 2\text{Ag}\downarrow + 3\text{NH}_3 + \text{H}_2\text{O}
$$

- **Zapis skrócony (tlenkowy – tylko gdy polecenie wyraźnie dopuszcza zapis z $\text{Ag}_2\text{O}$):**

$$
\text{CH}_3\text{CHO} + \text{Ag}_2\text{O} \xrightarrow{\text{NH}_3,\ \text{H}_2\text{O},\ T} \text{CH}_3\text{COOH} + 2\text{Ag}\downarrow
$$

#### 2. Próba Trommera (ze świeżo strąconym Cu(OH)₂ na gorąco)

- **Pełne równanie jonowe w środowisku zasadowym (zalecane na maturze rozszerzonej):**

$$
\text{R}-\text{CHO} + 2\text{Cu(OH)}_2 + \text{OH}^- \xrightarrow{T} \text{R}-\text{COO}^- + \text{Cu}_2\text{O}\downarrow + 3\text{H}_2\text{O}
$$

- **Równanie cząsteczkowe dla etanalu z nadmiarem $\text{NaOH}$:**

$$
\text{CH}_3\text{CHO} + 2\text{Cu(OH)}_2 + \text{NaOH} \xrightarrow{T} \text{CH}_3\text{COONa} + \text{Cu}_2\text{O}\downarrow + 3\text{H}_2\text{O}
$$

- **Zapis uproszczony (bez nadmiaru $\text{NaOH}$):**

$$
\text{CH}_3\text{CHO} + 2\text{Cu(OH)}_2 \xrightarrow{T} \text{CH}_3\text{COOH} + \text{Cu}_2\text{O}\downarrow + 2\text{H}_2\text{O}
$$

```callout
kind: zapamietaj
title: 'Wyjątkowy przypadek metanalu (HCHO) w próbach Tollensa i Trommera!'
text: |
  Cząsteczka metanalu ($\text{H}-\text{CHO}$) ma przy atomie węgla karbonylowego **dwa atomy wodoru** (stopień utlenienia węgla wynosi $0$). Po pierwszym utlenieniu powstaje anion mrówczanowy $\text{HCOO}^-$, który wciąż zawiera wiązanie $\text{H}-\text{C}=\text{O}$ i w nadmiarze utleniacza utlenia się dalej – aż do **anionu węglanowego $\text{CO}_3^{2-}$** (stopień utlenienia $+4$)!
  Dlatego $1\ \text{mol}$ metanalu może zredukować aż **$4\ \text{mole}$ jonów $[\text{Ag(NH}_3)_2]^+$** (a nie $2\ \text{mole}$ jak pozostałe aldehydy):
  $\text{HCHO} + 4[\text{Ag(NH}_3)_2]^+ + 6\text{OH}^- \xrightarrow{T} \text{CO}_3^{2-} + 4\text{Ag}\downarrow + 8\text{NH}_3 + 4\text{H}_2\text{O}$.
```

## Wyprowadzenia i przykłady maturalne

```derivation
title: 'Przykład 1 – Bilans elektronowo-jonowy próby Tollensa dla propanalu'
task: '\text{CH}_3\text{CH}_2\text{CHO} + [\text{Ag(NH}_3)_2]^+ + \text{OH}^- \xrightarrow{T} \text{CH}_3\text{CH}_2\text{COO}^- + \text{Ag}\downarrow + \text{NH}_3 + \text{H}_2\text{O}'
idea: 'Rozdziel reakcję na proces utleniania węgla karbonylowego (z $+1$ na $+3$) i redukcji srebra (z $+1$ na $0$), zbilansuj ładunek jonami $\text{OH}^-$, a atomy wodoru i tlenu cząsteczkami $\text{H}_2\text{O}$.'
steps:
  - label: 'Półreakcja utleniania (aldehyd → anion karboksylanowy)'
    text: 'Atom węgla w $-\text{CHO}$ ma stopień utlenienia $+1$, a w $-\text{COO}^-$ ma $+3$ – oddaje $2\ \text{e}^-$. W środowisku zasadowym wyrównujemy ładunek jonami $\text{OH}^-$:'
    eq: '\text{CH}_3\text{CH}_2\text{CHO} + 3\text{OH}^- \longrightarrow \text{CH}_3\text{CH}_2\text{COO}^- + 2\text{H}_2\text{O} + 2\text{e}^-'
    op: 'Sprawdzamy bilans ładunku i atomów'
    why: 'Po lewej ładunek wynosi $-3$, po prawej $-1 + (-2) = -3$. Atomy $\text{H}$ przy grupie funkcyjnej: $1 + 3 = 4$ po lewej i $2 \cdot 2 = 4$ w wodzie po prawej.'
  - label: 'Półreakcja redukcji (kompleks srebra → srebro metaliczne)'
    text: 'Jon $\text{Ag}^+$ w kompleksie $[\text{Ag(NH}_3)_2]^+$ przyjmuje $1\ \text{e}^-$ i uwalnia dwie cząsteczki amoniaku:'
    eq: '[\text{Ag(NH}_3)_2]^+ + \text{e}^- \longrightarrow \text{Ag}\downarrow + 2\text{NH}_3'
    op: 'Mnożymy równanie redukcji przez $2$, aby wyrównać liczbę elektronów'
  - eq: '2[\text{Ag(NH}_3)_2]^+ + 2\text{e}^- \longrightarrow 2\text{Ag}\downarrow + 4\text{NH}_3'
    op: 'Sumujemy obie półreakcje i skracamy $2\ \text{e}^-$'
  - eq: '\text{CH}_3\text{CH}_2\text{CHO} + 2[\text{Ag(NH}_3)_2]^+ + 3\text{OH}^- \xrightarrow{T} \text{CH}_3\text{CH}_2\text{COO}^- + 2\text{Ag}\downarrow + 4\text{NH}_3 + 2\text{H}_2\text{O}'
final: '\text{CH}_3\text{CH}_2\text{CHO} + 2[\text{Ag(NH}_3)_2]^+ + 3\text{OH}^- \xrightarrow{T} \text{CH}_3\text{CH}_2\text{COO}^- + 2\text{Ag}\downarrow + 4\text{NH}_3 + 2\text{H}_2\text{O}'
result: 'Bilans ładunku: lewa strona $2\cdot(+1) + 3\cdot(-1) = -1$; prawa strona $-1$. Utleniaczem jest $[\text{Ag(NH}_3)_2]^+$, reduktorem propanal.'
```

```derivation
title: 'Przykład 2 – Bilans i stechiometria próby Trommera dla etanalu'
intro: 'Próbkę $8{,}8\ \text{g}$ czystego etanalu poddano całkowitej reakcji z nadmiarem świeżo strąconego $\text{Cu(OH)}_2$ w obecności $\text{NaOH}$ na gorąco. Oblicz masę wytrąconego ceglastoczerwonego osadu $\text{Cu}_2\text{O}$ (przyjmij $M_{\text{Cu}} = 63{,}5\ \text{g/mol}$).'
task: 'm(\text{Cu}_2\text{O}) =\ ? \quad \text{dla}\ m(\text{CH}_3\text{CHO}) = 8{,}8\ \text{g}'
idea: 'Zapisz zbilansowane równanie próby Trommera, ustal stosunek molowy etanalu do $\text{Cu}_2\text{O}$ ($1 : 1$), a następnie przelicz masę etanalu na mole i na masę osadu.'
steps:
  - label: 'Zbilansowane równanie jonowe próby Trommera'
    text: 'Dwa jony $\text{Cu}^{2+}$ w $\text{Cu(OH)}_2$ pobierają po $1\ \text{e}^-$ (łącznie $2\ \text{e}^-$), dając $1\ \text{mol}$ tlenku miedzi(I) $\text{Cu}_2\text{O}$:'
    eq: '\text{CH}_3\text{CHO} + 2\text{Cu(OH)}_2 + \text{OH}^- \xrightarrow{T} \text{CH}_3\text{COO}^- + \text{Cu}_2\text{O}\downarrow + 3\text{H}_2\text{O}'
    op: 'Obliczamy masy molowe etanalu i tlenku miedzi(I)'
  - eq: 'M(\text{CH}_3\text{CHO}) = 2 \cdot 12\ \text{g/mol} + 4 \cdot 1\ \text{g/mol} + 16\ \text{g/mol} = 44\ \text{g/mol}'
    op: 'Obliczamy masę molową $\text{Cu}_2\text{O}$'
  - eq: 'M(\text{Cu}_2\text{O}) = 2 \cdot 63{,}5\ \text{g/mol} + 16\ \text{g/mol} = 143\ \text{g/mol}'
    op: 'Obliczamy liczbę moli użytego etanalu'
  - eq: 'n(\text{CH}_3\text{CHO}) = \frac{8{,}8\ \text{g}}{44\ \text{g/mol}} = 0{,}20\ \text{mol}'
    op: 'Ze stechiometrii równania ($1\ \text{mol}\ \text{CH}_3\text{CHO} \rightarrow 1\ \text{mol}\ \text{Cu}_2\text{O}$) wyznaczamy $n(\text{Cu}_2\text{O})$'
    why: 'Uwaga: na $1\ \text{mol}$ aldehydu zużywają się $2\ \text{mole}$ $\text{Cu(OH)}_2$, ale ponieważ w $\text{Cu}_2\text{O}$ są dwa atomy miedzi, powstaje dokładnie $1\ \text{mol}$ osadu $\text{Cu}_2\text{O}$!'
  - eq: 'n(\text{Cu}_2\text{O}) = n(\text{CH}_3\text{CHO}) = 0{,}20\ \text{mol}'
    op: 'Przeliczamy mole osadu na masę'
  - eq: 'm(\text{Cu}_2\text{O}) = 0{,}20\ \text{mol} \cdot 143\ \text{g/mol} = 28{,}6\ \text{g}'
final: 'm(\text{Cu}_2\text{O}) = 28{,}6\ \text{g}'
result: 'Wytrąci się $28{,}6\ \text{g}$ ceglastoczerwonego osadu tlenku miedzi(I).'
```

```derivation
title: 'Przykład 3 – Identyfikacja izomeru C₄H₈O na podstawie prób i redukcji'
intro: 'Próbkę $7{,}2\ \text{g}$ nieznanego związku karbonylowego **X** o wzorze $\text{C}_4\text{H}_8\text{O}$ poddano próbie Tollensa – na ściankach probówki wytrąciło się $21{,}6\ \text{g}$ srebra ($M_{\text{Ag}} = 108\ \text{g/mol}$). W oddzielnym doświadczeniu związek **X** zredukowano wodorem wobec katalizatora niklowego, otrzymując rozgałęziony alkohol pierwszorzędowy **Y**. Ustal wzory półstrukturalne i nazwy **X** oraz **Y**.'
task: '\text{X} \xrightarrow{\text{Tollens}} 21{,}6\ \text{g Ag}, \qquad \text{X} + \text{H}_2 \xrightarrow{\text{Ni}} \text{Y (rozgałęziony alkohol I-rz.)}'
idea: 'Sprawdź stechiometrię próby Tollensa (potwierdź, że X jest aldehydem, a nie metanalem), wypisz wszystkie aldehydy o wzorze $\text{C}_4\text{H}_8\text{O}$ i wybierz ten o rozgałęzionym łańcuchu.'
steps:
  - label: 'Sprawdzenie stosunku molowego X do Ag'
    eq: 'M(\text{C}_4\text{H}_8\text{O}) = 4 \cdot 12 + 8 \cdot 1 + 16 = 72\ \text{g/mol}'
    op: 'Liczymy mole związku X i mole wydzielonego srebra'
  - eq: 'n(\text{X}) = \frac{7{,}2\ \text{g}}{72\ \text{g/mol}} = 0{,}10\ \text{mol}, \qquad n(\text{Ag}) = \frac{21{,}6\ \text{g}}{108\ \text{g/mol}} = 0{,}20\ \text{mol}'
    op: 'Porównujemy stosunek $n(\text{X}) : n(\text{Ag}) = 1 : 2$'
    why: 'Dodatni wynik próby Tollensa i stosunek molowy $1 : 2$ jednoznacznie wykluczają keton (butanon) i potwierdzają obecność jednej grupy $-\text{CHO}$.'
  - label: 'Analiza izomerów aldehydowych C₄H₈O'
    text: 'Wzór $\text{C}_4\text{H}_8\text{O}$ spełniają dwa aldehydy: nierozgałęziony **butanal** ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CHO}$) oraz rozgałęziony **2-metylopropanal** ($(\text{CH}_3)_2\text{CHCHO}$). Skoro redukcja daje rozgałęziony alkohol I-rzędowy, szukany aldehyd ma łańcuch rozgałęziony:'
    eq: '(\text{CH}_3)_2\text{CH}-\text{CHO} + \text{H}_2 \xrightarrow{\text{Ni},\ T,\ p} (\text{CH}_3)_2\text{CH}-\text{CH}_2\text{OH}'
final: '\text{X: }(\text{CH}_3)_2\text{CHCHO}\ \text{(2-metylopropanal)}, \quad \text{Y: }(\text{CH}_3)_2\text{CHCH}_2\text{OH}\ \text{(2-metylopropan-1-ol)}'
result: 'Związek X to **2-metylopropanal**, a produkt jego redukcji Y to **2-metylopropan-1-ol**.'
```

## Zastosowania aldehydów i ketonów

Związki karbonylowe należą do najważniejszych półproduktów przemysłu chemicznego oraz źródeł naturalnych aromatów:
- **Metanal (formaldehyd)** w postaci $35\text{--}40\%$ roztworu wodnego to **formalina** – środek dezynfekujący i konserwujący preparaty biologiczne (powoduje nieodwracalną denaturację i sieciowanie białek; jest toksyczny i rakotwórczy). Ogromne ilości metanalu zużywa się do produkcji żywic fenolowo-formaldehydowych (bakelit), mocznikowo-formaldehydowych oraz klejów do płyt meblowych.
- **Etanal** stanowi kluczowy półprodukt w syntezie kwasu octowego, octanu etylu i tworzyw sztucznych. Powstaje też w wątrobie jako pierwszy, toksyczny produkt utleniania etanolu (odpowiedzialny w dużej mierze za objawy zatrucia alkoholowego).
- **Propanon (aceton)** jest doskonałym rozpuszczalnikiem mieszającym się zarówno z wodą, jak i ze związkami niepolarnymi (rozpuszcza lakiery, tłuszcze, żywice i tworzywa sztuczne). W niewielkich ilościach powstaje w organizmie człowieka jako tzw. ciało ketonowe przy niedoborze glukozy lub nieleczonej cukrzycy.
- **Aldehydy aromatyczne** odpowiadają za znane zapachy spożywcze i perfumeryjne: **benzaldehyd** pachnie gorzkimi migdałami, **wanilina** (4-hydroksy-3-metoksybenzaldehyd) – wanilią, a **aldehyd cynamonowy** – korą cynamonowca.

## Ćwiczenia do samodzielnego rozwiązania

```reveal
title: 'Ćwiczenie 1 – Uwodnienie alkinu i redukcja produktu'
prompt: 'Zapisz równania dwóch kolejnych przemian: (a) uwodnienia but-1-ynu ($\text{CH}_3\text{CH}_2\text{C}\equiv\text{CH}$) w obecności $\text{HgSO}_4/\text{H}_2\text{SO}_4$, a następnie (b) katalitycznego uwodornienia powstałego produktu głównego wobec niklu. Podaj nazwy systematyczne wszystkich związków organicznych.'
hint: 'Pamiętaj o regule Markownikowa przy uwodnieniu niesymetrycznego alkinu i przegrupowaniu nietrwałego enolu.'
idea: 'Woda przyłącza się tak, że grupa $-\text{OH}$ trafia na wewnętrzny atom węgla C2, a enol przegrupowuje się do ketonu (butanonu). Redukcja ketonu daje alkohol II-rzędowy.'
parts:
  - label: 'a) Uwodnienie but-1-ynu (reakcja Kuczerowa)'
    steps:
      - eq: '\text{CH}_3\text{CH}_2\text{C}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{HgSO}_4,\ \text{H}_2\text{SO}_4,\ T} \big[\text{CH}_3\text{CH}_2\text{C(OH)}=\text{CH}_2\big]'
        op: 'Przegrupowanie keto-enolowe daje trwały keton'
      - eq: '\big[\text{CH}_3\text{CH}_2\text{C(OH)}=\text{CH}_2\big] \longrightarrow \text{CH}_3\text{CH}_2\text{COCH}_3'
    final: '\text{produkt główny: butanon}\ (\text{CH}_3\text{CH}_2\text{COCH}_3)'
  - label: 'b) Katalityczna redukcja butanonu'
    steps:
      - eq: '\text{CH}_3\text{CH}_2\text{COCH}_3 + \text{H}_2 \xrightarrow{\text{Ni},\ T,\ p} \text{CH}_3\text{CH}_2\text{CH(OH)CH}_3'
    final: '\text{produkt: butan-2-ol}\ (\text{CH}_3\text{CH}_2\text{CH(OH)CH}_3)'
```

```reveal
title: 'Ćwiczenie 2 – Zapis cząsteczkowy próby Trommera dla benzaldehydu'
prompt: 'Zapisz pełne równanie cząsteczkowe i jonowe skrócone reakcji aldehydu benzoesowego ($\text{C}_6\text{H}_5\text{CHO}$) ze świeżo strąconym wodorotlenkiem miedzi(II) w środowisku wodorotlenku sodu na gorąco. Podaj obserwacje.'
hint: 'W środowisku $\text{NaOH}$ powstaje benzoesan sodu ($\text{C}_6\text{H}_5\text{COONa}$), a nie wolny kwas benzoesowy.'
idea: 'Użyj schematu jonowego z bilansem $1\ \text{mol}\ \text{aldehydu} : 2\ \text{mole}\ \text{Cu(OH)}_2 : 1\ \text{mol}\ \text{OH}^-$ i dopisz kationy $\text{Na}^+$ w wersji cząsteczkowej.'
steps:
  - label: 'Zapis jonowy skrócony'
    eq: '\text{C}_6\text{H}_5\text{CHO} + 2\text{Cu(OH)}_2 + \text{OH}^- \xrightarrow{T} \text{C}_6\text{H}_5\text{COO}^- + \text{Cu}_2\text{O}\downarrow + 3\text{H}_2\text{O}'
    op: 'Dopisujemy kation $\text{Na}^+$, aby uzyskać zapis cząsteczkowy'
  - label: 'Zapis cząsteczkowy'
    eq: '\text{C}_6\text{H}_5\text{CHO} + 2\text{Cu(OH)}_2 + \text{NaOH} \xrightarrow{T} \text{C}_6\text{H}_5\text{COONa} + \text{Cu}_2\text{O}\downarrow + 3\text{H}_2\text{O}'
final: '\text{Obserwacja: niebieski osad zmienia barwę na ceglastoczerwoną (}\text{Cu}_2\text{O}\text{).}'
```

```reveal
title: 'Ćwiczenie 3 – Mieszanina propanalu i propanonu w próbie Tollensa'
prompt: 'Mieszaninę propanalu i propanonu o łącznej masie $11{,}6\ \text{g}$ potraktowano nadmiarem odczynnika Tollensa na ciepło. Wytrąciło się $32{,}4\ \text{g}$ srebra ($M_{\text{Ag}} = 108\ \text{g/mol}$). Oblicz procent masowy propanonu w wyjściowej mieszaninie.'
hint: 'Z odczynnikiem Tollensa reaguje wyłącznie propanal ($1\ \text{mol}$ propanalu daje $2\ \text{mole}$ $\text{Ag}$); propanon pozostaje nieprzereagowany.'
idea: 'Z masy srebra oblicz liczbę moli i masę propanalu, a różnicę względem $11{,}6\ \text{g}$ przypisz propanonowi.'
steps:
  - eq: 'n(\text{Ag}) = \frac{32{,}4\ \text{g}}{108\ \text{g/mol}} = 0{,}30\ \text{mol}'
    op: 'Ze stechiometrii ($1\ \text{mol propanalu} \rightarrow 2\ \text{mole Ag}$) wyznaczamy liczbę moli propanalu'
  - eq: 'n(\text{C}_2\text{H}_5\text{CHO}) = \frac{0{,}30\ \text{mol}}{2} = 0{,}15\ \text{mol}'
    op: 'Obliczamy masę propanalu ($M = 3 \cdot 12 + 6 \cdot 1 + 16 = 58\ \text{g/mol}$)'
  - eq: 'm(\text{C}_2\text{H}_5\text{CHO}) = 0{,}15\ \text{mol} \cdot 58\ \text{g/mol} = 8{,}7\ \text{g}'
    op: 'Obliczamy masę i procent masowy propanonu'
  - eq: 'm(\text{CH}_3\text{COCH}_3) = 11{,}6\ \text{g} - 8{,}7\ \text{g} = 2{,}9\ \text{g}'
    op: 'Dzielimy masę propanonu przez masę całej mieszaniny'
  - eq: '\%m(\text{propanonu}) = \frac{2{,}9\ \text{g}}{11{,}6\ \text{g}} \cdot 100\% = 25{,}0\%'
final: '\%m(\text{propanonu}) = 25{,}0\%'
```

```match
title: 'Dopasuj przemianę do produktu głównego'
pairs:
  - left: '$\text{CH}_3\text{CH}_2\text{OH} + \text{CuO} \xrightarrow{T}$'
    right: 'etanal ($\text{CH}_3\text{CHO}$)'
  - left: '$\text{CH}_3\text{C}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{HgSO}_4/\text{H}_2\text{SO}_4}$'
    right: 'propanon ($\text{CH}_3\text{COCH}_3$)'
  - left: '$\text{CH}_3\text{COCH}_3 + \text{H}_2 \xrightarrow{\text{Ni}}$'
    right: 'propan-2-ol ($\text{CH}_3\text{CH(OH)CH}_3$)'
  - left: '$\text{HC}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{HgSO}_4/\text{H}_2\text{SO}_4}$'
    right: 'etanal (przez przegrupowanie alkoholu winylowego)'
  - left: '$\text{CH}_3\text{CH}_2\text{CHO} + \text{H}_2 \xrightarrow{\text{Ni}}$'
    right: 'propan-1-ol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – aldehydy i ketony'
questions:
  - question: 'Jaką hybrydyzację ma atom węgla grupy karbonylowej w etanalu i dlaczego temperatura wrzenia etanalu ($20{,}2\,^\circ\text{C}$) jest znacznie niższa niż etanolu ($78{,}4\,^\circ\text{C}$)?'
    options:
      - text: 'Hybrydyzacja $\text{sp}^2$; cząsteczki etanalu nie tworzą między sobą wiązań wodorowych.'
        correct: true
      - text: 'Hybrydyzacja $\text{sp}^3$; cząsteczki etanalu są całkowicie niepolarne.'
        feedback: 'Atom węgla grupy $\text{C}=\text{O}$ tworzy wiązanie podwójne, więc ma hybrydyzację $\text{sp}^2$, a wiązanie $\text{C}=\text{O}$ jest silnie polarne.'
      - text: 'Hybrydyzacja $\text{sp}^2$; etanal ma znacznie mniejszą masę molową niż etanol.'
        feedback: 'Masy molowe są bardzo zbliżone ($44\ \text{g/mol}$ vs $46\ \text{g/mol}$). Decyduje brak wiązań wodorowych między cząsteczkami etanalu.'
      - text: 'Hybrydyzacja $\text{sp}$; w etanalu występują słabsze wiązania kowalencyjne.'
        feedback: 'Przy wrzeniu nie zrywają się wiązania kowalencyjne, lecz oddziaływania międzycząsteczkowe; węgiel grupy $\text{C}=\text{O}$ ma hybrydyzację $\text{sp}^2$.'
    explanation: 'Węgiel karbonylowy ma hybrydyzację $\text{sp}^2$ (kąty ok. $120^\circ$). Etanal nie ma wiązania $\text{O}-\text{H}$, więc między jego cząsteczkami nie powstają wiązania wodorowe.'
  - question: 'Która para związków stanowi parę izomerów funkcyjnych o wzorze sumarycznym $\text{C}_4\text{H}_8\text{O}$?'
    options:
      - text: 'butanal i 2-metylopropanal'
        feedback: 'Oba te związki są aldehydami – różnią się szkieletem węglowym (izomeria szkieletowa), a nie grupą funkcyjną.'
      - text: '2-metylopropanal i butanon'
        correct: true
      - text: 'butanon i butan-2-ol'
        feedback: 'Butan-2-ol ma wzór $\text{C}_4\text{H}_{10}\text{O}$ – nie jest izomerem butanonu ($\text{C}_4\text{H}_8\text{O}$).'
      - text: 'propanal i butanon'
        feedback: 'Propanal ma tylko $3$ atomy węgla ($\text{C}_3\text{H}_6\text{O}$), a butanon $4$ ($\text{C}_4\text{H}_8\text{O}$).'
    explanation: '2-metylopropanal (aldehyd) i butanon (keton) mają ten sam wzór sumaryczny $\text{C}_4\text{H}_8\text{O}$, ale różne grupy funkcyjne.'
  - question: 'Podczas ogrzewania świeżo strąconego $\text{Cu(OH)}_2$ z nadmiarem $\text{NaOH}$ i propanonem zaobserwowano poczernienie osadu. Jaka jest przyczyna tej obserwacji?'
    options:
      - text: 'Propanon zredukował $\text{Cu(OH)}_2$ do czarnego tlenku miedzi(I).'
        feedback: 'Tlenek miedzi(I) $\text{Cu}_2\text{O}$ jest ceglastoczerwony, a propanon jako keton nie daje próby Trommera.'
      - text: 'Propanon nie reaguje z $\text{Cu(OH)}_2$, a czarny osad $\text{CuO}$ powstał wskutek rozkładu termicznego $\text{Cu(OH)}_2$.'
        correct: true
      - text: 'Propanon utlenił się do kwasu octowego, który strącił czarny osad.'
        feedback: 'Kwas octowy roztworzyłby $\text{Cu(OH)}_2$ do niebieskiego roztworu soli, a propanon nie ulega utlenieniu w próbie Trommera.'
      - text: 'W probówce wydzieliła się metaliczna miedź o barwie czarnej.'
        feedback: 'Metaliczna miedź ma barwę czerwonobrunatną, a w tych warunkach nie zachodzi redukcja.'
    explanation: 'Ketony nie dają dodatniej próby Trommera. Ogrzewanie samego wodorotlenku miedzi(II) prowadzi do jego odwodnienia: $\text{Cu(OH)}_2 \xrightarrow{T} \text{CuO}\downarrow + \text{H}_2\text{O}$ (czarny osad).'
  - question: 'Ile moli jonów $[\text{Ag(NH}_3)_2]^+$ może maksymalnie ulec redukcji w reakcji z $0{,}25\ \text{mol}$ metanalu ($\text{HCHO}$) wobec nadmiaru odczynnika Tollensa?'
    options:
      - text: '$0{,}25\ \text{mol}$'
        feedback: 'Zwykły aldehyd oddaje $2\ \text{e}^-$, a metanal aż $4\ \text{e}^-$!'
      - text: '$0{,}50\ \text{mol}$'
        feedback: 'Tyle moli zredukowałby etanal lub propanal, natomiast metanal utlenia się w nadmiarze odczynnika aż do $\text{CO}_3^{2-}$.'
      - text: '$1{,}00\ \text{mol}$'
        correct: true
      - text: '$2{,}00\ \text{mole}$'
        feedback: 'Jeden mol metanalu oddaje $4\ \text{mole}$ elektronów (węgiel zmienia stopień utlenienia z $0$ na $+4$), więc $0{,}25\ \text{mol} \cdot 4 = 1{,}00\ \text{mol}$.'
    explanation: 'W metanalu węgiel ma stopień utlenienia $0$ i w nadmiarze odczynnika Tollensa utlenia się do $\text{CO}_3^{2-}$ ($+4$), oddając $4\ \text{e}^-$. Zatem $0{,}25\ \text{mol}\ \text{HCHO}$ redukuje $4 \cdot 0{,}25 = 1{,}00\ \text{mol}\ [\text{Ag(NH}_3)_2]^+$.'
  - question: 'Który z poniższych zestawów reagentów i warunków pozwala w **jednym etapie** otrzymać z propan-2-olu związek nie dający próby Tollensa?'
    options:
      - text: '$\text{CuO}$, ogrzewanie'
        correct: true
      - text: '$\text{H}_2/\text{Ni}$, ogrzewanie'
        feedback: 'Propan-2-ol jest już alkoholem nasyconym – nie ulega katalitycznemu uwodornieniu.'
      - text: '$[\text{Ag(NH}_3)_2]^+$, $\text{OH}^-$, ogrzewanie'
        feedback: 'Odczynnik Tollensa nie utlenia alkoholi do ketonów – służy do utleniania aldehydów.'
      - text: '$\text{H}_2\text{O}$, $\text{HgSO}_4/\text{H}_2\text{SO}_4$'
        feedback: 'Te warunki służą do uwodnienia alkinów, a nie do reakcji z alkoholem.'
    explanation: 'Utlenianie drugorzędowego alkoholu (propan-2-olu) za pomocą gorącego $\text{CuO}$ prowadzi bezpośrednio do propanonu (ketonu), który daje ujemny wynik próby Tollensa.'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Budowa:** aldehydy ($\text{R}-\text{CHO}$) i ketony ($\text{R}_1-\text{CO}-\text{R}_2$) zawierają polarną grupę karbonylową $\text{C}^{\delta+}=\text{O}^{\delta-}$ z węglem o hybrydyzacji $\text{sp}^2$; dla $n \ge 3$ są izomerami funkcyjnymi ($\text{C}_n\text{H}_{2n}\text{O}$).
  - **Otrzymywanie i redukcja:** łagodne utlenianie alkoholi I-rzędowych daje aldehydy, II-rzędowych – ketony; uwodnienie etynu daje etanal, a wyższych alkinów – ketony. Redukcja ($\text{H}_2/\text{Ni}$) odwraca te przemiany (aldehyd $\to$ alkohol I-rz., keton $\to$ alkohol II-rz.).
  - **Próba Tollensa:** w środowisku zasadowym aldehydy redukują $[\text{Ag(NH}_3)_2]^+$ do metalicznego srebra (lustro srebrowe), utleniając się do anionu karboksylanowego $\text{R}-\text{COO}^-$ (metanal w nadmiarze aż do $\text{CO}_3^{2-}$).
  - **Próba Trommera:** na gorąco w nadmiarze $\text{OH}^-$ aldehydy redukują niebieski osad $\text{Cu(OH)}_2$ do ceglastoczerwonego osadu $\text{Cu}_2\text{O}$; ketony nie reagują (długie ogrzewanie powoduje jedynie rozkład $\text{Cu(OH)}_2$ do czarnego $\text{CuO}$).
```
