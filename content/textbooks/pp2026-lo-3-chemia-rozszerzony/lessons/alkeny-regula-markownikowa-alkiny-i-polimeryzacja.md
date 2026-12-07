---
title: "Alkeny i alkiny: addycja elektrofilowa, reguła Markownikowa, uwodnienie i polimeryzacja"
requirements: ["XIII.3", "XIII.4", "XIII.5", "XIII.6", "XIII.7"]
minutes: 55
status: recenzja
goals:
  - wyjaśnisz budowę wiązania podwójnego ($\sigma + \pi$) w alkenach oraz potrójnego ($\sigma + 2\pi$) w alkinach i jej wpływ na wysoką reaktywność w reakcjach addycji,
  - zastosujesz mechanizm addycji elektrofilowej ($A_E$) i trwałość karbokationów ($3^\circ > 2^\circ > 1^\circ$) do przewidywania głównego i ubocznego produktu zgodnie z regułą Markownikowa,
  - zapiszesz równania addycji $\text{H}_2$, $\text{Cl}_2$, $\text{Br}_2$, $\text{HX}$ i $\text{H}_2\text{O}$ do alkenów i alkinów (w tym uwodnienie etynu do etanalu przez tautomeryzację enolu), utleniania alkenów $\text{KMnO}_4$, otrzymywania etynu z karbidu i jego trimeryzacji do benzenu,
  - zaplanujesz ciąg przemian przekształcający alkan w alken (przez fluorowcopochodną) oraz zapiszesz równania polimeryzacji addycyjnej, ustalając wzór monomeru na podstawie polimeru i odwrotnie.
keywords: [alkeny, alkiny, addycja elektrofilowa, reguła Markownikowa, karbokation, tautomeria keto-enolowa, reakcja Baeyera, karbid, trimeryzacja etynu, polimeryzacja addycyjna, PE, PP, PVC, PS, PTFE, kauczuki]
---

## Jedno słabe wiązanie π, które napędza całą petrochemię

W poprzedniej lekcji alkany potrzebowały kwantu promieniowania UV, żeby w ogóle zareagować z bromem. Tymczasem **eten** (etylen) albo **propen** w ciemności, w temperaturze pokojowej i w ułamku sekundy odbarwiają brunatną wodę bromową. Co więcej, z małych gazowych cząsteczek etenu, propenu czy chlorku winylu przemysł buduje miliardy ton rur, izolacji, powłok teflonowych i opon. Cała ta różnica kryje się w jednym typie wiązania: **wiązaniu $\pi$**, którego chmura elektronowa wystaje ponad i pod płaszczyznę cząsteczki i stanowi otwarte zaproszenie dla czynników elektrofilowych.

```recap
title: Zanim zaczniesz – odśwież podstawy węglowodorów nienasyconych i polimerów
prompt: Jeśli potrzebujesz powtórzyć wzory ogólne alkenów i alkinów, próbę z wodą bromową albo podstawowe tworzywa sztuczne, skorzystaj z zakładek.
tabs:
  - label: Alkeny i alkiny – wzory
    text: 'Alkeny mają jedno wiązanie podwójne $\text{C}=\text{C}$ ($\text{C}_n\text{H}_{2n}$), a alkiny jedno potrójne $\text{C}\equiv\text{C}$ ($\text{C}_n\text{H}_{2n-2}$).'
    link: /lekcja/pp2025-sp-8-chemia/alkeny-i-alkiny
    linkLabel: Wróć do podstaw alkenów i alkinów
  - label: Eten, etyn i woda bromowa
    text: 'Zarówno eten, jak i etyn odbarwiają wodę bromową – wiązanie wielokrotne pęka, a atomy bromu przyłączają się do atomów węgla.'
    link: /lekcja/pp2025-sp-8-chemia/eten-i-etyn
    linkLabel: Przypomnij sobie doświadczenia z etenem i etynem
  - label: Polimery addycyjne
    text: 'Polietylen, polipropylen, PVC, polistyren i PTFE powstają przez wielokrotne łączenie się nienasyconych monomerów bez produktów ubocznych.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/polimery-addycyjne-od-monomeru-do-plastiku
    linkLabel: Odśwież budowę polimerów addycyjnych
  - label: Tworzywa a środowisko
    text: 'Spalanie tworzyw sztucznych w niskiej temperaturze (np. w piecach domowych) uwalnia silnie toksyczne gazy – m.in. $\text{HCl}$, $\text{HF}$, $\text{CO}$ i dioksyny.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/tworzywa-sztuczne-i-srodowisko
    linkLabel: Przypomnij sobie wpływ tworzyw sztucznych na środowisko
```

## Budowa wiązań σ i π w alkenach i alkinach

Różnica w geometrii i reaktywności węglowodorów wynika wprost z typu **hybrydyzacji orbitali walencyjnych** atomów węgla tworzących wiązanie wielokrotne:

| Rodzina | Wzór ogólny | Hybrydyzacja C przy wiązaniu wielokrotnym | Struktura wiązania | Geometria i kąt | Swobodny obrót? |
|---|---|---|---|---|---|
| **Alkeny** | $\text{C}_n\text{H}_{2n}$ ($n \ge 2$) | $sp^2$ | $1\,\sigma + 1\,\pi$ | płaska trygonalna, ok. $120^\circ$ | **NIE** (stąd izomeria *cis–trans*!) |
| **Alkiny** | $\text{C}_n\text{H}_{2n-2}$ ($n \ge 2$) | $sp$ | $1\,\sigma + 2\,\pi$ | liniowa (digonalna), $180^\circ$ | brak izomerii *cis–trans* przy $\text{C}\equiv\text{C}$ |

Wiązanie $\pi$ powstaje w wyniku **bocznego** nakładania się niezhybrydyzowanych orbitali $p$. Jest słabsze niż wiązanie $\sigma$ (nakładanie czołowe), a jego elektrony znajdują się dalej od osi łączącej jądra atomowe – dlatego łatwo poddają się atakowi drobin ubogich w elektrony (**elektrofili**).

```scene
model: chemia/hybrydyzacja-i-vsepr-3d
title: Wiązania sigma i pi w metanie, etenie i etynie
caption: 'Model kulkowo-pręcikowy (kąty z modelu). Przełącznik „σ i π” pokazuje wiązanie σ jako pręcik na osi, a każde wiązanie π jako parę fioletowych płatów nad osią i pod nią. Przeciągnij po scenie, żeby obrócić model.'
height: 480
markers: false
params: { tryb: czasteczka, czasteczka: ch4, wolnePary: false, katy: true, dipole: false, pi: false }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    options: [{ value: ch4, label: metan }, { value: c2h4, label: eten }, { value: c2h2, label: etyn }]
  - { id: pi, label: Pokaż σ i π, type: toggle, value: false }
steps:
  - title: Metan – same wiązania σ
    text: 'Atom węgla $sp^3$: cztery wiązania $\sigma$ skierowane do naroży czworościanu, kąty $109{,}5^\circ$. W cząsteczce nie ma elektronów $\pi$, które mógłby zaatakować elektrofil.'
    state: { czasteczka: ch4, pi: true }
  - title: Eten – płaska cząsteczka
    text: 'Atomy węgla $sp^2$: wszystkie sześć atomów leży w jednej płaszczyźnie, kąty ok. $120^\circ$.'
    state: { czasteczka: c2h4, pi: false }
  - title: Wiązanie π nad płaszczyzną i pod nią
    text: 'Niezhybrydyzowane orbitale $p$ obu atomów węgla nakładają się bokiem i tworzą wiązanie $\pi$ – fioletowe płaty nad osią $\text{C}-\text{C}$ i pod nią. Jego elektrony są dalej od jąder niż elektrony wiązania $\sigma$, więc łatwo sięga po nie elektrofil.'
    state: { czasteczka: c2h4, pi: true }
    focus: pi
  - title: Etyn – dwa wiązania π
    text: 'Atomy węgla $sp$: cząsteczka jest liniowa ($180^\circ$). Dwa wiązania $\pi$ leżą w prostopadłych płaszczyznach i otaczają oś wiązania z każdej strony.'
    state: { czasteczka: c2h2, pi: true }
    focus: pi
  - title: Twoja kolej
    text: 'Obróć model etenu tak, żeby patrzeć wzdłuż wiązania $\text{C}=\text{C}$. Co stałoby się z nakładaniem orbitali $p$, gdyby jedną połowę cząsteczki obrócić o $90^\circ$?'
    state: { czasteczka: c2h4, pi: true }
parts:
  - id: pi
    name: Wiązanie π
    text: 'Boczne nakładanie niezhybrydyzowanych orbitali $p$ nad osią wiązania i pod nią. Słabsze od $\sigma$ i to ono pęka podczas addycji.'
  - id: sigma
    name: Wiązanie σ
    text: 'Czołowe nakładanie orbitali na osi łączącej jądra. Zostaje po addycji.'
  - id: atom-centralny
    name: Atom węgla
    text: 'Hybrydyzacja $sp^3$ (alkan), $sp^2$ (alken) albo $sp$ (alkin) – zależnie od liczby wiązań $\pi$.'
```

## Mechanizm addycji elektrofilowej (AE) i reguła Markownikowa

Najważniejszą reakcją alkenów jest **addycja elektrofilowa ($A_E$)** – rozerwanie wiązania $\pi$ i przyłączenie dwóch atomów lub grup do obu atomów węgla wiązania podwójnego (hybrydyzacja zmienia się z $sp^2$ na $sp^3$).

Gdy do **niesymetrycznego alkenu** (np. propenu $\text{CH}_2=\text{CH}-\text{CH}_3$) przyłączamy **niesymetryczną cząsteczkę** (np. $\text{HBr}$, $\text{HCl}$ lub $\text{H}_2\text{O}$ wobec $\text{H}^+$), teoretycznie mogą powstać dwa izomery. O tym, który powstanie jako **produkt główny**, rozstrzyga mechanizm przechodzący przez **karbokation** (jon z dodatnio naładowanym atomem węgla).

```scene
model: chemia/markownikow-karbokationy
title: Dwie drogi przyłączenia bromowodoru do propenu
caption: 'U góry przebieg reakcji wybraną drogą, na dole energia obu dróg (skala umowna, jakościowa). Suwak przesuwa reakcję od substratów do produktu. Żółte strzałki – przesunięcie gęstości elektronowej od grup alkilowych do atomu C⁺.'
height: 520
markers: false
params: { droga: c1, postep: 0, odczynnik: HBr }
controls:
  - id: droga
    label: Proton H⁺ przyłącza się do
    type: choice
    options: [{ value: c1, label: 'C1 (więcej atomów H)' }, { value: c2, label: 'C2 (mniej atomów H)' }]
  - { id: postep, label: Przebieg reakcji, type: slider, min: 0, max: 1, step: 0.05, value: 0 }
  - id: odczynnik
    label: Odczynnik
    type: choice
    options: [{ value: HBr, label: HBr }, { value: HCl, label: HCl }, { value: H2O, label: 'H₂O (wobec H⁺)' }]
steps:
  - title: Elektrofil i elektrony π
    text: 'Cząsteczka $\text{H}^{\delta+}-\text{Br}^{\delta-}$ zbliża się do wiązania podwójnego propenu. Proton $\text{H}^+$ może przyłączyć się do C1 albo do C2. Przerywana strzałka pokazuje drogę 1: do C1.'
    state: { droga: c1, postep: 0, odczynnik: HBr }
    focus: elektrofil
  - title: Droga 1 – karbokation II-rzędowy
    text: 'Proton przyłączył się do C1, więc ładunek dodatni ma teraz C2 – atom związany z dwiema grupami $\text{CH}_3$. Żółte strzałki: grupy alkilowe przesuwają gęstość elektronową w stronę $\text{C}^+$ i rozpraszają ładunek. Taki karbokation jest trwalszy.'
    state: { droga: c1, postep: 0.5, odczynnik: HBr }
    focus: karbokation
  - title: Droga 2 – karbokation I-rzędowy
    text: 'Gdyby proton przyłączył się do C2, ładunek trafiłby na C1, a ten ma tylko jedną grupę alkilową. Karbokation jest mniej trwały: na wykresie leży wyżej i prowadzi do niego wyższa bariera $E_a$.'
    state: { droga: c2, postep: 0.5, odczynnik: HBr }
    focus: wykres-energii
  - title: Niższa bariera wygrywa
    text: 'Porównaj obie krzywe przy pierwszym szczycie. Przez niższą barierę w tym samym czasie przechodzi nieporównanie więcej cząsteczek, dlatego reakcja biegnie prawie wyłącznie drogą 1.'
    state: { droga: c1, postep: 0.3, odczynnik: HBr }
    focus: wykres-energii
  - title: Produkt główny
    text: 'Anion $\text{Br}^-$ łączy się z $\text{C}^+$ i powstaje 2-bromopropan. Atom wodoru trafił do tego atomu węgla, który miał więcej atomów H – to reguła Markownikowa.'
    state: { droga: c1, postep: 1, odczynnik: HBr }
    focus: produkt
  - title: Twoja kolej
    text: 'Wybierz wodę wobec $\text{H}^+$ i przeprowadź suwakiem obie drogi. Który alkohol będzie produktem głównym uwodnienia propenu?'
    state: { droga: c2, postep: 0, odczynnik: H2O }
parts:
  - id: alken
    name: Propen
    text: '$\text{CH}_2=\text{CH}-\text{CH}_3$: przy C1 są dwa atomy H, przy C2 jeden. Cząsteczka jest niesymetryczna, więc możliwe są dwa produkty addycji.'
  - id: elektrofil
    name: Elektrofil H⁺
    text: 'Proton z cząsteczki $\text{HX}$ (albo z kwasu przy uwodnieniu) przyłącza się do jednego z atomów węgla wiązania podwójnego.'
  - id: karbokation
    name: Karbokation
    text: 'Jon z dodatnio naładowanym atomem węgla. Im więcej grup alkilowych przy $\text{C}^+$, tym trwalszy: $3^\circ > 2^\circ > 1^\circ$.'
  - id: wykres-energii
    name: Wykres energii
    text: 'Pierwszy szczyt to bariera powstania karbokationu ($E_a$), dołek – karbokation, drugi niski szczyt – przyłączenie nukleofila.'
  - id: produkt
    name: Produkt
    text: 'Z karbokationu II-rzędowego powstaje produkt główny, z I-rzędowego – śladowe ilości produktu ubocznego.'
```

```steps
title: Mechanizm addycji elektrofilowej HBr do propenu (dlaczego działa reguła Markownikowa?)
steps:
  - icon: '1'
    title: 'Atak elektrofila H⁺ na chmurę elektronów π'
    text: 'Spolaryzowana cząsteczka $\text{H}^{\delta+}-\text{Br}^{\delta-}$ zbliża się do bogatego w elektrony wiązania $\pi$ propenu ($\text{CH}_2=\text{CH}-\text{CH}_3$). Wiązanie $\pi$ chwyta proton $\text{H}^+$, uwalniając anion bromkowy $\text{Br}^-$.'
  - icon: '2'
    title: 'Dwie ścieżki – wyścig karbokationów!'
    text: 'Jeśli $\text{H}^+$ przyłączy się do węgla C-1 (bogatszego w H), powstaje **karbokation II-rzędowy** $\text{CH}_3-\overset{+}{\text{C}}\text{H}-\text{CH}_3$. Jeśli $\text{H}^+$ przyłączy się do C-2, powstaje znacznie mniej trwały **karbokation I-rzędowy** $\text{CH}_2^+-\text{CH}_2-\text{CH}_3$.'
  - icon: '3'
    title: 'Trwałość karbokationów: 3° > 2° > 1° > CH₃⁺'
    text: 'Grupy alkilowe stabilizują dodatni ładunek karbokationu (efekt indukcyjny $+I$ i hiperkoniugacja). Droga przez trwalszy karbokation II-rzędowy ma niższą energię aktywacji i zachodzi nieporównanie szybciej!'
  - icon: '4'
    title: 'Przyłączenie nukleofila Br⁻'
    text: 'Anion $\text{Br}^-$ łączy się z dodatnim węglem karbokationu: z karbokationu II-rzędowego powstaje **2-bromopropan (produkt główny)**, a z karbokationu I-rzędowego tylko śladowe ilości **1-bromopropanu (produkt uboczny)**.'
done: Rozumiem mechanizm AE i regułę Markownikowa!
```

```callout
kind: definicja
title: Reguła Markownikowa (praktyczna i mechanistyczna)
text: |
  Podczas addycji elektrofilowej cząsteczki typu $\text{H}-\text{X}$ (np. $\text{HCl}$, $\text{HBr}$, $\text{H}_2\text{O}$) do niesymetrycznego alkenu **atom wodoru (elektrofil $\text{H}^+$) przyłącza się głównie do tego atomu węgla przy wiązaniu podwójnym, który jest związany z większą liczbą atomów wodoru** (ponieważ prowadzi to do powstania trwalszego karbokationu wyższej rzędowości: $3^\circ > 2^\circ > 1^\circ$).
```

### Przegląd najważniejszych reakcji alkenów (na przykładzie propenu)

1. **Uwodornienie (addycja $\text{H}_2$ wobec katalizatora $\text{Pt}, \text{Pd}$ lub $\text{Ni}$):**

$$
\text{CH}_2=\text{CH}-\text{CH}_3 + \text{H}_2 \xrightarrow{\text{Ni/Pt/Pd}} \text{CH}_3-\text{CH}_2-\text{CH}_3
$$

2. **Bromowanie i chlorowanie (addycja $\text{Br}_2$ lub $\text{Cl}_2$ – bez światła i bez katalizatora!):**

$$
\text{CH}_2=\text{CH}-\text{CH}_3 + \text{Br}_2 \longrightarrow \text{CH}_2\text{Br}-\text{CHBr}-\text{CH}_3 \quad (\text{1,2-dibromopropan})
$$

   To podstawowa reakcja charakterystyczna wykrywająca wiązanie wielokrotne: brunatnopomarańczowa woda bromowa (lub roztwór $\text{Br}_2$ w $\text{CCl}_4$) **natychmiast się odbarwia**.

3. **Addycja halogenowodorów ($\text{HCl}, \text{HBr}$) – zgodnie z regułą Markownikowa:**

$$
\text{CH}_2=\text{CH}-\text{CH}_3 + \text{HBr} \longrightarrow \underbrace{\text{CH}_3-\text{CHBr}-\text{CH}_3}_{\text{produkt główny (2-bromopropan)}} \quad (+ \ \underbrace{\text{CH}_2\text{Br}-\text{CH}_2-\text{CH}_3}_{\text{produkt uboczny}})
$$

4. **Uwodnienie (addycja $\text{H}_2\text{O}$ wobec kwasowego katalizatora $\text{H}_2\text{SO}_4$ lub $\text{H}_3\text{PO}_4$) – zgodnie z regułą Markownikowa:**

$$
\text{CH}_2=\text{CH}-\text{CH}_3 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3 \quad (\text{propan-2-ol, produkt główny})
$$

5. **Utlenianie zimnym wodnym roztworem $\text{KMnO}_4$ (próba Baeyera):**
   Alkeny natychmiast odbarwiają fioletowy roztwór $\text{KMnO}_4$! W środowisku obojętnym lub słabo zasadowym na zimno wiązanie $\pi$ ulega utlenieniu do **diolu** (alkoholu dwuhydroksylowego), a fioletowy roztwór odbarwia się z jednoczesnym wytrąceniem **brunatnego osadu $\text{MnO}_2$**:

$$
3\,\text{CH}_2=\text{CH}_2 + 2\,\text{MnO}_4^- + 4\,\text{H}_2\text{O} \longrightarrow 3\,\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH} + 2\,\text{MnO}_2\downarrow + 2\,\text{OH}^-
$$

   (W formie cząsteczkowej: $3\,\text{C}_2\text{H}_4 + 2\,\text{KMnO}_4 + 4\,\text{H}_2\text{O} \to 3\,\text{C}_2\text{H}_4(\text{OH})_2 + 2\,\text{MnO}_2\downarrow + 2\,\text{KOH}$. Natomiast w środowisku kwasowym $\text{KMnO}_4/\text{H}_2\text{SO}_4$ roztwór odbarwia się do bezbarwnych jonów $\text{Mn}^{2+}$, a przy ostrzejszym utlenianiu wiązanie $\text{C}=\text{C}$ może pęknąć całkowicie.)

6. **Spalanie alkenów (np. całkowite):**

$$
\text{C}_n\text{H}_{2n} + \frac{3n}{2}\,\text{O}_2 \longrightarrow n\,\text{CO}_2 + n\,\text{H}_2\text{O}
$$

## Jak zamienić alkan w alken? Ciągi przemian z udziałem fluorowcopochodnych

Alkan nie zamienia się łatwo w alken przez zwykłe „odebranie wodoru” w probówce (odwodornienie katalityczne wymaga specjalnych instalacji przemysłowych w $500$–$600\ ^\circ\text{C}$). W laboratorium (i w zadaniach maturalnych z wymagania **XIII.4**) robimy to elegancko w **dwóch krokach**: najpierw selektywne bromowanie rodnikowe ($S_R$), a potem **eliminacja $\text{HBr}$** za pomocą **alkoholowego roztworu $\text{KOH}$** (lub $\text{NaOH}$ w etanolu, na gorąco)!

```callout
kind: uwaga
title: 'Kluczowe rozróżnienie warunków: KOH/H₂O kontra KOH/etanol!'
text: |
  - **Wodny roztwór zasady** ($\text{KOH}/\text{H}_2\text{O}$ lub $\text{NaOH}/\text{H}_2\text{O}$) z halogenoalkanem prowadzi do **substytucji nukleofilowej ($S_N$)** – powstaje **alkohol**!
  - **Alkoholowy roztwór zasady** ($\text{KOH}/\text{C}_2\text{H}_5\text{OH}, T$) prowadzi do **eliminacji $\text{HX}$** – powstaje **alken**!
```

```derivation
title: 'Przykład 1 – Ciąg przemian: propan → 1,2-dibromopropan (przez propen)'
intro: 'Zaprojektuj trzypoziomową syntezę 1,2-dibromopropanu, mając do dyspozycji wyłącznie propan oraz dowolne odczynniki nieorganiczne i rozpuszczalniki.'
steps:
  - label: Etap 1 – Selektywne monobromowanie propanu (SR)
    text: 'Używamy $\text{Br}_2$ wobec światła UV, aby z niemal 100% selektywnością otrzymać 2-bromopropan.'
    eq: '\text{CH}_3-\text{CH}_2-\text{CH}_3 + \text{Br}_2 \xrightarrow{h\nu} \text{CH}_3-\text{CHBr}-\text{CH}_3 + \text{HBr}'
    op: 'Przeprowadzamy eliminację HBr za pomocą alkoholowego roztworu KOH'
    why: 'Roztwór $\text{KOH}$ w etanolu na gorąco wymusza reakcję eliminacji zamiast substytucji do alkoholu.'
  - label: Etap 2 – Eliminacja HBr do propenu
    eq: '\text{CH}_3-\text{CHBr}-\text{CH}_3 + \text{KOH} \xrightarrow{\text{C}_2\text{H}_5\text{OH},\ T} \text{CH}_2=\text{CH}-\text{CH}_3 + \text{KBr} + \text{H}_2\text{O}'
    op: 'Przyłączamy cząsteczkę bromu do wiązania podwójnego (addycja elektrofilowa AE)'
  - label: Etap 3 – Bromowanie propenu
    eq: '\text{CH}_2=\text{CH}-\text{CH}_3 + \text{Br}_2 \longrightarrow \text{CH}_2\text{Br}-\text{CHBr}-\text{CH}_3'
final: '\text{C}_3\text{H}_8 \xrightarrow{\text{Br}_2,\ h\nu} \text{2-bromopropan} \xrightarrow{\text{KOH/EtOH},\ T} \text{propen} \xrightarrow{\text{Br}_2} \text{1,2-dibromopropan}'
```

## Alkiny: otrzymywanie etynu, dwustopniowa addycja, tautomeria i trimeryzacja

Najważniejszym alkinem jest **etyn** (acetylen, $\text{HC}\equiv\text{CH}$). W laboratorium (i dawniej w lampach karbidowych) otrzymuje się go w gwałtownej reakcji **karbidu** (węgliku wapnia, $\text{CaC}_2$) z wodą:

$$
\text{CaC}_2 + 2\,\text{H}_2\text{O} \longrightarrow \text{HC}\equiv\text{CH}\uparrow + \text{Ca}(\text{OH})_2
$$

Ponieważ w alkinach występują aż **dwa wiązania $\pi$**, addycja zachodzi **dwustopniowo** – z $1\ \text{molem}$ odczynnika do pochodnej alkenowej, a z $2\ \text{molami}$ do pochodnej alkanowej:

1. **Uwodornienie:**

$$
\text{HC}\equiv\text{CH} \xrightarrow{+\text{H}_2,\ \text{katalizator}} \text{CH}_2=\text{CH}_2 \xrightarrow{+\text{H}_2,\ \text{katalizator}} \text{CH}_3-\text{CH}_3
$$

2. **Addycja bromu lub chloru** (etyn odbarwia dwa razy większą liczbę moli wody bromowej niż eten!):

$$
\text{HC}\equiv\text{CH} + \text{Br}_2 \longrightarrow \text{CHBr}=\text{CHBr} \xrightarrow{+\text{Br}_2} \text{CHBr}_2-\text{CHBr}_2 \quad (\text{1,1,2,2-tetrabromoetan})
$$

3. **Addycja $\text{HCl}$ lub $\text{HBr}$** (w drugim etapie obowiązuje reguła Markownikowa – oba atomy halogenu trafiają do tego samego atomu węgla!):

$$
\text{HC}\equiv\text{CH} + \text{HCl} \longrightarrow \underbrace{\text{CH}_2=\text{CHCl}}_{\text{chloroeten (chlorek winylu)}} \xrightarrow{+\text{HCl}} \underbrace{\text{CH}_3-\text{CHCl}_2}_{\text{1,1-dichloroetan}}
$$

4. **Uwodnienie etynu (reakcja Kuczerowa) – tautomeria keto-enolowa!**
   Addycja wody do etynu zachodzi wobec soli rtęci(II) w środowisku kwaśnym ($\text{HgSO}_4/\text{H}_2\text{SO}_4$). Powstający w pierwszym kroku **alkohol winylowy (etenol)** – związek z grupą $-\text{OH}$ bezpośrednio przy węglu wiązania podwójnego (**enol**) – jest skrajnie nietrwały i natychmiast ulega przegrupowaniu (przeskok protonu i przesunięcie wiązania podwójnego) w trwały aldehyd – **etanal**:

$$
\text{HC}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{Hg}^{2+}/\text{H}^+} \bigl[\text{CH}_2=\text{CH}-\text{OH}\bigr] \longrightarrow \text{CH}_3-\text{CHO}
$$

   (Analogicznie uwodnienie wyższego alkinu końcowego, np. propynu $\text{CH}\equiv\text{C}-\text{CH}_3$, biegnie zgodnie z regułą Markownikowa do nietrwałego prop-1-en-2-olu, który tautomeryzuje do ketonu – **propanonu** $\text{CH}_3-\text{CO}-\text{CH}_3$!)

5. **Trimeryzacja etynu (synteza benzenu):**
   Przepuszczenie etynu przez rozgrzaną rurę z węglem aktywnym (katalizator, ok. $500\ ^\circ\text{C}$) powoduje połączenie trzech cząsteczek etynu w pierścień aromatyczny **benzenu**:

$$
3\,\text{HC}\equiv\text{CH} \xrightarrow{T,\ \text{kat.}} \text{C}_6\text{H}_6
$$

6. **Spalanie etynu:** w tlenie (palnik acetylenowo-tlenowy) osiąga ponad $3000\ ^\circ\text{C}$ ($2\,\text{C}_2\text{H}_2 + 5\,\text{O}_2 \to 4\,\text{CO}_2 + 2\,\text{H}_2\text{O}$), natomiast w powietrzu pali się silnie kopcącym płomieniem z powodu bardzo wysokiego udziału masowego węgla ($\frac{24}{26} \approx 92{,}3\%$).

```callout
kind: zapamietaj
title: Złota zasada uwodnienia etynu i alkinów na maturze
text: 'Po uwodnieniu etynu **NIE powstaje etanol ani etenol jako produkt końcowy**, lecz **etanal ($\text{CH}_3\text{CHO}$)** w wyniku tautomerii keto-enolowej! Z kolei uwodnienie propynu daje **propanon (aceton)**.'
```

## Polimeryzacja addycyjna i bezpieczeństwo tworzyw sztucznych

**Polimeryzacja addycyjna (łańcuchowa)** polega na łączeniu się tysięcy nienasyconych cząsteczek (**monomerów**) w gigantyczną makrocząsteczkę (**polimer**) kosztem rozerwania wiązań $\pi$ – bez wydzielania jakichkolwiek produktów ubocznych. Powtarzający się fragment łańcucha polimeru nazywamy **merem**, a liczbę merów $n$ – **stopniem polimeryzacji**.

Ogólny schemat dla pochodnych etenu (winylu) $\text{CH}_2=\text{CH}-\text{R}$:

$$
n\,\text{CH}_2=\text{CH}(\text{R}) \xrightarrow{p,\ T,\ \text{kat./inicjator}} -\bigl[\text{CH}_2-\text{CH}(\text{R})\bigr]_n-
$$

| Monomer (nazwa i wzór) | Polimer (skrót i nazwa) | Wzór meru | Typowe zastosowania | Zagrożenia podczas spalania |
|---|---|---|---|---|
| **Eten** $\text{CH}_2=\text{CH}_2$ | **PE** – polietylen | $-\text{CH}_2-\text{CH}_2-$ | folie, opakowania, rury, butelki | $\text{CO}$ przy niecałkowitym spalaniu, gęsty dym |
| **Propen** $\text{CH}_2=\text{CH}-\text{CH}_3$ | **PP** – polipropylen | $-\text{CH}_2-\text{CH}(\text{CH}_3)-$ | nakrętki, strzykawki, zderzaki, włókna | $\text{CO}$, lotne węglowodory drażniące drogi oddechowe |
| **Chloroeten** $\text{CH}_2=\text{CHCl}$ | **PVC (PCW)** – poli(chlorek winylu) | $-\text{CH}_2-\text{CHCl}-$ | ramy okienne, rury kanalizacyjne, izolacje kabli | silnie toksyczny, żrący **$\text{HCl}$** oraz rakotwórcze **dioksyny i furany**! |
| **Styren** (fenyloeten) $\text{CH}_2=\text{CH}-\text{C}_6\text{H}_5$ | **PS** – polistyren | $-\text{CH}_2-\text{CH}(\text{C}_6\text{H}_5)-$ | styropian (izolacja), opakowania jednorazowe | gęsty czarny dym (sadza), toksyczne opary styrenu i $\text{CO}$ |
| **Tetrafluoroeten** $\text{CF}_2=\text{CF}_2$ | **PTFE** – poli(tetrafluoroeten), teflon | $-\text{CF}_2-\text{CF}_2-$ | powłoki patelni, uszczelki odporne chemicznie | skrajnie toksyczny, żrący **$\text{HF}$** i trujące gazy fluorowe (np. fosgen fluorowy) |
| **Buta-1,3-dien** $\text{CH}_2=\text{CH}-\text{CH}=\text{CH}_2$ | **BR** – kauczuk butadienowy | $-\text{CH}_2-\text{CH}=\text{CH}-\text{CH}_2-$ | opony, uszczelki (po wulkanizacji z siarką) | $\text{CO}$, sadza, a z wulkanizowanej gumy także $\text{SO}_2$ |
| **Izopren** (2-metylobuta-1,3-dien) $\text{CH}_2=\text{C}(\text{CH}_3)-\text{CH}=\text{CH}_2$ | **IR / NR** – kauczuk izoprenowy (naturalny) | $-\text{CH}_2-\text{C}(\text{CH}_3)=\text{CH}-\text{CH}_2-$ | opony, rękawiczki lateksowe, gumki | jak wyżej: $\text{CO}$, sadza, toksyczne związki aromatyczne |

Zwróć uwagę na **polimeryzację 1,4-sprzężonych dienów** (buta-1,3-dienu i izoprenu): oba krańcowe wiązania podwójne otwierają się, a **nowe wiązanie podwójne powstaje dokładnie w środku meru** (między atomami C-2 i C-3)! Dzięki obecności tego wiązania $\text{C}=\text{C}$ w łańcuchu kauczuk można **wulkanizować** (sieciować mostkami siarkowymi w gumę) oraz wykazuje on odbarwianie wody bromowej.

```derivation
title: Przykład 2 – Wyznaczanie monomeru z fragmentu łańcucha polimeru i stopnia polimeryzacji
intro: 'Poniższy fragment należy do makrocząsteczki pewnego polimeru addycyjnego: $\dots-\text{CH}_2-\text{C}(\text{CH}_3)(\text{COOCH}_3)-\text{CH}_2-\text{C}(\text{CH}_3)(\text{COOCH}_3)-\dots$. Ustal wzór monomeru oraz oblicz średni stopień polimeryzacji $n$, jeśli średnia masa molowa polimeru wynosi $1{,}5 \cdot 10^5\ \text{g/mol}$.'
task: '\text{Monomer i } n \text{ dla } M_{\text{polimeru}} = 1{,}5 \cdot 10^5\ \text{g/mol}'
idea: 'Wyodrębnij najkrótszy powtarzający się odcinek (mer), zamknij oba wolne końce wiązania łańcucha głównego w wiązanie podwójne $\text{C}=\text{C}$ i podziel masę polimeru przez masę molową jednego meru.'
steps:
  - label: Krok 1 – Wyodrębnienie meru i odtworzenie monomeru
    text: 'Powtarzającym się fragmentem dwuwęglowym w łańcuchu głównym jest $-\text{CH}_2-\text{C}(\text{CH}_3)(\text{COOCH}_3)-$. Zamykamy pojedyncze wiązanie między tymi atomami węgla w wiązanie podwójne.'
    eq: '\text{Monomer: } \text{CH}_2=\text{C}(\text{CH}_3)-\text{COOCH}_3 \quad (\text{metakrylan metylu, monomer PMMA / pleksi})'
    op: 'Obliczamy wzór sumaryczny i masę molową monomeru (meru)'
  - eq: '\text{C}_5\text{H}_8\text{O}_2 \implies M_{\text{meru}} = 5 \cdot 12 + 8 \cdot 1 + 2 \cdot 16 = 100\ \text{g/mol}'
    op: 'Dzielimy średnią masę molową polimeru przez masę jednego meru'
    why: 'W polimeryzacji addycyjnej żaden atom nie odpada, więc masa molowa jednego meru jest dokładnie równa masie molowej monomeru.'
  - eq: 'n = \frac{M_{\text{polimeru}}}{M_{\text{meru}}} = \frac{1{,}5 \cdot 10^5\ \text{g/mol}}{100\ \text{g/mol}} = 1500'
final: '\text{Monomer: } \text{CH}_2=\text{C}(\text{CH}_3)-\text{COOCH}_3, \quad n = 1500'
```

## Zadania maturalne i ćwiczenia utrwalające

```match
title: Połącz reakcję z jej głównym produktem organicznym
pairs:
  - { left: '$\text{CH}_2=\text{CH}-\text{CH}_3 + \text{H}_2\text{O} \xrightarrow{\text{H}^+}$', right: 'propan-2-ol ($\text{CH}_3-\text{CH(OH)}-\text{CH}_3$)' }
  - { left: '$\text{HC}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{Hg}^{2+}/\text{H}^+}$', right: 'etanal ($\text{CH}_3-\text{CHO}$)' }
  - { left: '$\text{CH}_2=\text{CH}_2 + \text{KMnO}_4\ (\text{zimny, obojętny})$', right: 'etano-1,2-diol ($\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$)' }
  - { left: '$3\,\text{HC}\equiv\text{CH} \xrightarrow{T,\ \text{kat.}}$', right: 'benzen ($\text{C}_6\text{H}_6$)' }
  - { left: '$\text{CH}_2=\text{CHCl} \xrightarrow{\text{polimeryzacja}}$', right: 'poli(chlorek winylu) – PVC' }
```

```reveal
title: Ćwiczenie 1 – Reguła Markownikowa w rozgałęzionym alkenie
prompt: 'Zapisz równanie reakcji addycji $\text{HCl}$ do 2-metylobut-1-enu, podając wzory półstrukturalne i nazwy systematyczne **produktu głównego** oraz **produktu ubocznego**. Uzasadnij przewagę produktu głównego, porównując rzędowość obu przejściowych karbokationów.'
hint: 'W 2-metylobut-1-enie węgiel C-1 ma $2$ atomy wodoru, a węgiel C-2 nie ma ani jednego atomu wodoru ($0$ atomów H).'
steps:
  - eq: '\text{CH}_2=\text{C}(\text{CH}_3)-\text{CH}_2-\text{CH}_3 + \text{HCl} \longrightarrow \text{CH}_3-\text{CCl}(\text{CH}_3)-\text{CH}_2-\text{CH}_3 \ (\text{główny})'
    op: 'Porównujemy oba możliwe karbokationy po przyłączeniu protonu $\text{H}^+$'
    why: 'Przyłączenie $\text{H}^+$ do C-1 tworzy karbokation **III-rzędowy** $(\text{CH}_3)_2\text{C}^+-\text{CH}_2-\text{CH}_3$, natomiast przyłączenie $\text{H}^+$ do C-2 tworzy nietrwały karbokation **I-rzędowy** $\text{CH}_2^+-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{CH}_3$.'
  - eq: '\text{Produkt uboczny: } \text{CH}_2\text{Cl}-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{CH}_3 \quad (\text{1-chloro-2-metylobutan})'
final: '\text{Główny: 2-chloro-2-metylobutan (karbokation } 3^\circ\text{); uboczny: 1-chloro-2-metylobutan (karbokation } 1^\circ\text{)}'
```

```reveal
title: Ćwiczenie 2 – Obliczenie objętości etynu z karbidu i stechiometria bromowania
prompt: 'Na $16{,}0\ \text{g}$ technicznego karbidu zawierającego $80\%$ masowych czystego $\text{CaC}_2$ ($M_{\text{CaC}_2} = 64\ \text{g/mol}$) podziałano nadmiarem wody. Cały wydzielony gaz przepuszczono przez nadmiar roztworu bromu w $\text{CCl}_4$. Oblicz maksymalną masę bromu ($\text{Br}_2$, $M_{\text{Br}_2} = 160\ \text{g/mol}$), która uległa odbarwieniu w tej reakcji.'
hint: 'Pamiętaj, że zanieczyszczenia w karbidzie nie tworzą etynu, a $1\ \text{mol}$ etynu przyłącza aż $2\ \text{mole}$ $\text{Br}_2$!'
idea: 'Oblicz masę i liczbę moli czystego $\text{CaC}_2$, wyznacz liczbę moli powstałego etynu ($1:1$), a następnie podwój ją, aby otrzymać liczbę moli zużytego $\text{Br}_2$.'
steps:
  - eq: 'm(\text{CaC}_2) = 16{,}0\ \text{g} \cdot 0{,}80 = 12{,}8\ \text{g}'
    op: 'Przeliczamy masę czystego karbidu na mole'
  - eq: 'n(\text{CaC}_2) = \frac{12{,}8\ \text{g}}{64\ \text{g/mol}} = 0{,}20\ \text{mol}'
    op: 'Z równania $\text{CaC}_2 + 2\,\text{H}_2\text{O} \to \text{C}_2\text{H}_2 + \text{Ca(OH)}_2$ odczytujemy liczbę moli etynu'
  - eq: 'n(\text{C}_2\text{H}_2) = n(\text{CaC}_2) = 0{,}20\ \text{mol}'
    op: 'Z równania całkowitego bromowania $\text{C}_2\text{H}_2 + 2\,\text{Br}_2 \to \text{C}_2\text{H}_2\text{Br}_4$ obliczamy zużyty brom'
    why: 'Wiązanie potrójne posiada dwa wiązania $\pi$, więc w nadmiarze bromu przyłącza $2\ \text{mole}\ \text{Br}_2$ na $1\ \text{mol}$ etynu.'
  - eq: 'n(\text{Br}_2) = 2 \cdot 0{,}20\ \text{mol} = 0{,}40\ \text{mol}'
    op: 'Obliczamy masę odbarwionego bromu'
  - eq: 'm(\text{Br}_2) = 0{,}40\ \text{mol} \cdot 160\ \text{g/mol} = 64{,}0\ \text{g}'
final: 'm(\text{Br}_2) = 64{,}0\ \text{g}'
```

```reveal
title: Ćwiczenie 3 – Od polimeru do monomeru i z powrotem
prompt: 'a) Podaj wzór półstrukturalny i nazwę systematyczną monomeru, z którego otrzymano polimer o strukturze $-\bigl[\text{CH}_2-\text{C}(\text{Cl})=\text{CH}-\text{CH}_2\bigr]_n-$ (neopren – kauczuk chloroprenowy). b) Zapisz równanie polimeryzacji propenu i wyjaśnij, dlaczego w jego merze występują naprzemiennie grupy $-\text{CH}_2-$ oraz $-\text{CH}(\text{CH}_3)-$, a nie ciągły łańcuch bez rozgałęzień.'
hint: 'W dienach sprzężonych przy odtwarzaniu monomeru rozrywamy środkowe wiązanie podwójne w merze i tworzymy dwa wiązania podwójne na jego końcach (pozycje 1 i 3).'
parts:
  - label: 'a) Odtworzenie monomeru neoprenu'
    task: '-\bigl[\text{CH}_2-\text{C}(\text{Cl})=\text{CH}-\text{CH}_2\bigr]_n- \implies \text{monomer}'
    idea: 'Przenieś wiązanie $\pi$ ze środka (C2–C3) na wiązania skrajne (C1–C2 i C3–C4), zamykając wolne wartościowości końców meru.'
    steps:
      - eq: '\text{CH}_2=\text{C}(\text{Cl})-\text{CH}=\text{CH}_2'
    final: '\text{2-chlorobuta-1,3-dien (chloropren)}'
  - label: 'b) Polimeryzacja propenu (PP)'
    task: 'n\,\text{CH}_2=\text{CH}-\text{CH}_3 \longrightarrow \text{?}'
    idea: 'W polimeryzacji udział biorą wyłącznie atomy węgla wiązania podwójnego $\text{C}=\text{C}$; grupa metylowa $-\text{CH}_3$ pozostaje bocznym podstawnikiem przy co drugim węglu łańcucha głównego.'
    steps:
      - eq: 'n\,\text{CH}_2=\text{CH}(\text{CH}_3) \xrightarrow{p,\ T,\ \text{kat.}} -\bigl[\text{CH}_2-\text{CH}(\text{CH}_3)\bigr]_n-'
    final: '\text{Polipropylen (PP): } -\bigl[\text{CH}_2-\text{CH}(\text{CH}_3)\bigr]_n-'
```

## Sprawdź się

```quiz
title: Sprawdź się – alkeny, alkiny i polimeryzacja
questions:
  - question: 'Ile wiązań $\sigma$ i ile wiązań $\pi$ znajduje się w cząsteczce but-1-en-3-ynu ($\text{CH}_2=\text{CH}-\text{C}\equiv\text{CH}$)?'
    options:
      - text: '$7$ wiązań $\sigma$ i $3$ wiązania $\pi$'
        correct: true
      - text: '$4$ wiązania $\sigma$ i $3$ wiązania $\pi$'
        feedback: 'Policzono tylko wiązania $\text{C}-\text{C}$ i zapomniano o czterech wiązaniach $\sigma$ typu $\text{C}-\text{H}$!'
      - text: '$7$ wiązań $\sigma$ i $2$ wiązania $\pi$'
        feedback: 'Wiązanie podwójne daje $1$ wiązanie $\pi$, a potrójne aż $2$ wiązania $\pi$ – łącznie $3$ wiązania $\pi$.'
      - text: '$10$ wiązań $\sigma$ i $3$ wiązania $\pi$'
        feedback: 'Łącznie wszystkich wiązań (kresek) jest $10$, z czego $3$ to wiązania $\pi$, a pozostałe $7$ to wiązania $\sigma$.'
    explanation: 'W cząsteczce są $3$ wiązania $\sigma$ ($\text{C}-\text{C}$) oraz $4$ wiązania $\sigma$ ($\text{C}-\text{H}$), czyli razem $7$ wiązań $\sigma$; oprócz tego $1$ wiązanie $\pi$ z $\text{C}=\text{C}$ i $2$ wiązania $\pi$ z $\text{C}\equiv\text{C}$ (razem $3$ wiązania $\pi$).'
  - question: 'Który związek powstanie jako główny produkt reakcji but-1-enu z wodą w obecności kwasu siarkowego(VI)?'
    options:
      - text: 'butan-2-ol'
        correct: true
      - text: 'butan-1-ol'
        feedback: 'Zgodnie z regułą Markownikowa proton $\text{H}^+$ przyłącza się do C-1 (2 atomy H), a grupa $-\text{OH}$ do C-2 (trwalszy karbokation II-rzędowy).'
      - text: 'butanal'
        feedback: 'Aldehydy powstają przy uwodnieniu etynu, nie alkenów.'
      - text: 'butanon'
        feedback: 'Keton powstałby przy uwodnieniu but-1-ynu, a nie but-1-enu.'
    explanation: 'Addycja $\text{H}_2\text{O}$ do $\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$ biegnie przez trwalszy karbokation II-rzędowy przy C-2, dając butan-2-ol.'
  - question: 'Jaką parę reagentów i warunków należy wybrać, aby w dwóch krokach otrzymać **eten** z **etanu**?'
    options:
      - text: 'Krok 1: $\text{Br}_2, h\nu$; Krok 2: $\text{KOH}$ w etanolu, ogrzewanie'
        correct: true
      - text: 'Krok 1: $\text{Br}_2, h\nu$; Krok 2: wodny roztwór $\text{KOH}$'
        feedback: 'Wodny roztwór $\text{KOH}$ prowadzi głównie do substytucji nukleofilowej i powstania etanolu, a nie etenu.'
      - text: 'Krok 1: woda bromowa w ciemności; Krok 2: ogrzewanie z $\text{H}_2$'
        feedback: 'Etan nie reaguje z wodą bromową w ciemności, a ogrzewanie z $\text{H}_2$ jest reakcją odwrotną (uwodornieniem).'
      - text: 'Krok 1: $\text{KMnO}_4/\text{H}_2\text{SO}_4$; Krok 2: $\text{CaC}_2$'
        feedback: 'Alkany nie reagują z zakwaszonym $\text{KMnO}_4$, a karbid służy do otrzymywania etynu, nie etenu.'
    explanation: 'Bromowanie rodnikowe daje bromoetan ($\text{C}_2\text{H}_5\text{Br}$), z którego alkoholowy roztwór $\text{KOH}$ eliminuje $\text{HBr}$, tworząc eten.'
  - question: 'Co obserwujemy i jaki produkt organiczny powstaje po wprowadzeniu etenu do zimnego, obojętnego wodnego roztworu $\text{KMnO}_4$?'
    options:
      - text: 'Fioletowy roztwór odbarwia się, wytrąca się brunatny osad $\text{MnO}_2$, a produktem organicznym jest etano-1,2-diol.'
        correct: true
      - text: 'Nie obserwujemy zmian, ponieważ alkeny reagują wyłącznie z wodą bromową.'
        feedback: 'Alkeny bardzo łatwo ulegają utlenianiu roztworem $\text{KMnO}_4$ (reakcja Baeyera).'
      - text: 'Roztwór zmienia barwę z fioletowej na intensywnie zieloną, a produktem jest etan.'
        feedback: 'Zielone jony $\text{MnO}_4^{2-}$ powstają w środowisku silnie zasadowym, a etan jest produktem redukcji, nie utleniania.'
      - text: 'Roztwór staje się bezbarwny bez żadnego osadu, a produktem jest etanol.'
        feedback: 'Bezbarwne jony $\text{Mn}^{2+}$ bez osadu powstają w środowisku kwasowym, a w reakcji Baeyera do obu atomów C przyłączają się grupy $-\text{OH}$ (diol).'
    explanation: 'W obojętnym środowisku $\text{MnO}_4^-$ redukuje się do brunatnego osadu $\text{MnO}_2$, zaś eten utlenia się do glikolu etylenowego (etano-1,2-diolu).'
  - question: 'Który produkt organiczny powstaje w wyniku addycji wody do etynu w obecności jonów $\text{Hg}^{2+}$ w środowisku kwasowym?'
    options:
      - text: 'etanal ($\text{CH}_3\text{CHO}$)'
        correct: true
      - text: 'etanol ($\text{CH}_3\text{CH}_2\text{OH}$)'
        feedback: 'Etanol powstaje przez uwodnienie etenu, a nie etynu.'
      - text: 'trwały etenol ($\text{CH}_2=\text{CH}-\text{OH}$)'
        feedback: 'Etenol jest nietrwałym enolem i natychmiast ulega tautomerii keto-enolowej do etanalu.'
      - text: 'kwas octowy ($\text{CH}_3\text{COOH}$)'
        feedback: 'Do powstania kwasu octowego potrzebny byłby dodatkowy etap utleniania etanalu.'
    explanation: 'Uwodnienie etynu daje przejściowy alkohol winylowy (etenol), który natychmiast przegrupowuje się do trwałego etanalu.'
  - question: 'Spalanie odpadów z jakiego popularnego tworzywa sztucznego w domowym piecu prowadzi do bezpośredniej emisji żrącego chlorowodoru ($\text{HCl}$) oraz rakotwórczych dioksyn?'
    options:
      - text: 'poli(chlorku winylu) – PVC'
        correct: true
      - text: 'polietylenu – PE'
        feedback: 'Polietylen składa się wyłącznie z węgla i wodoru – nie zawiera chloru.'
      - text: 'polipropylenu – PP'
        feedback: 'Polipropylen jest węglowodorem (tylko C i H), nie uwalnia $\text{HCl}$.'
      - text: 'polistyrenu – PS'
        feedback: 'Polistyren składa się wyłącznie z węgla i wodoru (choć jego spalanie w piecu również jest szkodliwe z powodu sadzy i CO, nie tworzy $\text{HCl}$).'
    explanation: 'Mer PVC ma wzór $-\text{CH}_2-\text{CHCl}-$; wysoka zawartość chloru sprawia, że podczas niekontrolowanego spalania powstają toksyczne $\text{HCl}$ i chlorowane dioksyny.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Alkeny** ($\text{C}=\text{C}$: $sp^2$, $\sigma+\pi$) i **alkiny** ($\text{C}\equiv\text{C}$: $sp$, $\sigma+2\pi$) zawdzięczają wysoką reaktywność słabszym, odsłoniętym wiązaniom $\pi$, które łatwo ulegają **addycji elektrofilowej ($A_E$)**.
  - **Reguła Markownikowa** wynika z trwałości karbokationów ($3^\circ > 2^\circ > 1^\circ$): elektrofil $\text{H}^+$ przyłącza się do węgla bogatszego w atomy H, a nukleofil ($\text{Cl}^-$, $\text{Br}^-$, $\text{OH}^-$) do węgla uboższego w H.
  - Alkeny i alkiny odbarwiają **wodę bromową** i **roztwór $\text{KMnO}_4$** (reakcja Baeyera w obojętnym roztworze daje diol + brunatny $\text{MnO}_2$); przejście alkan $\to$ alken realizujemy przez **bromowanie ($h\nu$)** i **eliminację $\text{HBr}$ z alkoholowym $\text{KOH}$**.
  - **Etyn** otrzymuje się z karbidu ($\text{CaC}_2 + 2\text{H}_2\text{O}$), ulega dwustopniowej addycji, **trimeryzacji do benzenu** oraz uwodnieniu do **etanalu** (przez tautomeryzację nietrwałego enolu).
  - **Polimeryzacja addycyjna** łączy nienasycone monomery w łańcuchy (PE, PP, PVC, PS, PTFE, kauczuki dienowe) bez produktów ubocznych; niekontrolowane spalanie tworzyw zawierających halogeny (PVC, PTFE) uwalnia silnie toksyczne $\text{HCl}$, $\text{HF}$ i dioksyny.
```
