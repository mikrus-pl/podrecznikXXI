---
title: 'Dualizm korpuskularno-falowy materii: fale de Broglie''a i dyfrakcja elektronów'
requirements: ["XI.2", "XI.7"]
minutes: 45
status: recenzja
goals:
  - wyjaśnisz hipotezę Louisa de Broglie'a i obliczysz długość fali materii dla cząstek swobodnych oraz przyspieszanych napięciem elektrycznym,
  - przeanalizujesz dowody doświadczalne falowej natury elektronów, neutronów i cząsteczek (dyfrakcja na kryształach i interferencja na podwójnej szczelinie),
  - uzasadnisz rachunkowo, dlaczego obiekty makroskopowe nie wykazują zauważalnej dyfrakcji w codziennym życiu,
  - porównasz właściwości falowe elektronów i fotonów o tej samej długości fali oraz wyjaśnisz zasadę wysokiej rozdzielczości mikroskopu elektronowego.
keywords: [dualizm korpuskularno-falowy, 'fale de Broglie''a', długość fali materii, dyfrakcja elektronów, doświadczenie Davissona i Germera, mikroskop elektronowy]
---

## Czy elektron potrafi ugiąć się i zinterferować tak samo jak światło?

W poprzednich dwóch lekcjach światło pokazało swoje podwójne oblicze. W doświadczeniu Younga i na siatce dyfrakcyjnej zachowuje się jak **fala**, a w zjawisku fotoelektrycznym oraz przy odrzucie atomu – jak strumień cząstek zwanych **fotonami**, z których każdy niesie energię $E = h f$ i pęd $p = \frac{h}{\lambda}$.

W 1924 roku młody francuski fizyk Louis de Broglie zadał w swojej pracy doktorskiej pytanie, które na pierwszy rzut oka brzmiało jak szaleństwo: **skoro przyroda uwielbia symetrię i fala świetlna potrafi zachowywać się jak cząstka o pędzie $p = \frac{h}{\lambda}$, to czy zwykła cząstka materii – elektron, proton, neutron, a nawet cały atom – potrafi zachowywać się jak fala o długości $\lambda = \frac{h}{p}$?** Zaledwie trzy lata później doświadczenia z dyfrakcją elektronów na kryształach przyniosły jednoznaczne potwierdzenie, a de Broglie otrzymał za tę ideę Nagrodę Nobla.

```recap
title: Zanim zaczniesz – przypomnij sobie fotony, dyfrakcję i przyspieszanie cząstek
prompt: Rozwiń wybraną kartę, jeśli chcesz szybko odświeżyć pojęcia potrzebne do wyprowadzenia fal materii.
tabs:
  - label: Dualizm światła i pęd fotonu
    text: 'Foton ma energię $E = h f = \frac{h c}{\lambda}$ oraz pęd $p = \frac{h}{\lambda}$. Światło rozchodzi się jak fala, ale przekazuje energię i pęd w dyskretnych porcjach.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/promieniowanie-termiczne-fotony-i-zjawisko-fotoelektryczne
    linkLabel: Otwórz lekcję o fotonach i dualizmie światła
  - label: Dyfrakcja i interferencja fal
    text: 'Fala ulega wyraźnemu ugięciu (dyfrakcji), gdy rozmiar szczeliny lub przeszkody $a$ jest porównywalny z długością fali $\lambda$. Dwie fale spójne tworzą na ekranie naprzemienne jasne i ciemne prążki interferencyjne.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/dyfrakcja-interferencja-i-cienkie-warstwy
    linkLabel: Otwórz lekcję o dyfrakcji i interferencji
  - label: Przyspieszanie napięciem U
    text: 'Cząstka o ładunku $q$ ruszająca ze spoczynku i przyspieszana w próżni napięciem $U$ zyskuje energię kinetyczną $E_k = |q| U$ (dla ładunku elementarnego $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$).'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o napięciu i elektronowolcie
```

## Hipoteza de Broglie'a i wzór na długość fali materii

Jeśli dla fotonu zachodzi relacja $p = \frac{h}{\lambda}$, to po prostym odwróceniu otrzymujemy $\lambda = \frac{h}{p}$. Louis de Broglie postawił śmiałą hipotezę, że **ten sam uniwersalny związek obowiązuje dla każdej cząstki materii posiadającej pęd $p$**!

```callout
kind: definicja
title: Długość fali de Broglie'a (fali materii)
text: |
  Każdej cząstce materii o wartości pędu $p$ odpowiada fala de Broglie'a o długości:

  $$
  \lambda = \frac{h}{p} \qquad [\text{m}]
  $$

  W zakresie **nierelatywistycznym** (gdy prędkość cząstki $v \ll c$, więc $p = m v$):

  $$
  \lambda = \frac{h}{m v}
  $$

  gdzie $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$ to stała Plancka, $m$ to masa cząstki, a $v$ to jej prędkość.

  Sprawdzenie jednostek SI:

  $$
  \left[\frac{h}{m v}\right] = \frac{\text{J}\cdot\text{s}}{\text{kg}\cdot\text{m/s}} = \frac{(\text{kg}\cdot\text{m}^2/\text{s}^2)\cdot\text{s}}{\text{kg}\cdot\text{m/s}} = \text{m}
  $$
```

Zwróć uwagę na niezwykle prostą intuicję fizyczną: **im większy pęd cząstki (większa masa $m$ lub większa prędkość $v$), tym KRÓTSZA jest jej fala de Broglie'a** ($\lambda \propto \frac{1}{p}$). A ponieważ stała Plancka $h \approx 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$ jest niewyobrażalnie mała, długość fali $\lambda$ staje się mierzalna dopiero dla obiektów o mikroskopijnej masie (elektronów, protonów, neutronów, atomów).

### Długość fali de Broglie'a cząstki przyspieszonej napięciem U

W laboratoriach i w mikroskopach elektronowych nie mierzymy bezpośrednio prędkości elektronu stoperem – kontrolujemy **napięcie przyspieszające $U$** w dziale elektronowym. Wyprowadźmy dokładny wzór łączący $\lambda$ z napięciem $U$ krok po kroku, bez żadnego przeskoku.

```recap
title: Przyspieszanie w polu elektrycznym i działania na pierwiastkach
prompt: Otwórz wybraną kartę, jeśli chcesz odświeżyć związek energii kinetycznej z pędem oraz przekształcanie wyrażeń pod pierwiastkiem.
tabs:
  - label: Praca pola i pęd cząstki
    text: 'Dla cząstki ruszającej ze spoczynku w polu o napięciu $U$ mamy $E_k = |q| U$. Jednocześnie $E_k = \frac{1}{2} m v^2 = \frac{(m v)^2}{2 m} = \frac{p^2}{2 m}$, skąd od razu wynika $p = \sqrt{2 m E_k}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o pracy w polu elektrycznym
  - label: Potęgi i pierwiastki we wzorach
    text: 'Z równości $p^2 = 2 m |q| U$ (dla dodatnich wielkości fizycznych) otrzymujemy $p = \sqrt{2 m |q| U}$. Gdy napięcie $U$ rośnie $k$ razy, to $\sqrt{U}$ rośnie $\sqrt{k}$ razy, a $\lambda \propto \frac{1}{\sqrt{U}}$ maleje $\sqrt{k}$ razy.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
```

Dla cząstki o masie $m$ i ładunku $q$, przyspieszonej w próżni ze spoczynku napięciem $U$ (w zakresie nierelatywistycznym $v \ll c$):

1. Z twierdzenia o pracy i energii kinetycznej:

   $$
   E_k = |q| U
   $$

2. Wyrażamy pęd $p$ przez energię kinetyczną $E_k = \frac{p^2}{2 m}$:

   $$
   \frac{p^2}{2 m} = |q| U \implies p^2 = 2 m |q| U \implies p = \sqrt{2 m |q| U}
   $$

3. Podstawiamy pęd $p$ do wzoru de Broglie'a $\lambda = \frac{h}{p}$:

   $$
   \lambda = \frac{h}{\sqrt{2 m E_k}} = \frac{h}{\sqrt{2 m |q| U}}
   $$

Sprawdźmy jeszcze wymiar prawej strony w jednostkach SI:

$$
\left[\frac{h}{\sqrt{2 m |q| U}}\right] = \frac{\text{J}\cdot\text{s}}{\sqrt{\text{kg}\cdot\text{C}\cdot(\text{J/C})}} = \frac{\text{J}\cdot\text{s}}{\sqrt{\text{kg}\cdot(\text{kg}\cdot\text{m}^2/\text{s}^2)}} = \frac{\text{kg}\cdot\text{m}^2/\text{s}}{\text{kg}\cdot\text{m/s}} = \text{m}
$$

```callout
kind: zapamietaj
title: Jak długość fali materii zależy od napięcia przyspieszającego U?
text: |
  W zakresie nierelatywistycznym długość fali de Broglie'a cząstki przyspieszonej napięciem $U$ spełnia proporcjonalność:

  $$
  \lambda \propto \frac{1}{\sqrt{U}}
  $$

  Oznacza to, że aby **zmniejszyć długość fali dwukrotnie** (czyli podwoić teoretyczną zdolność rozdzielczą mikroskopu elektronowego), trzeba zwiększyć napięcie przyspieszające **czterokrotnie**!
```

Porównajmy teraz w Przykładzie 1 długość fali de Broglie'a elektronu w dziale elektronowym oraz zwykłej piłki tenisowej – liczby natychmiast wyjaśnią, dlaczego nie widzimy dyfrakcji w codziennym świecie.

```derivation
prediction:
  question: 'Jak zmienić napięcie przyspieszające, żeby o połowę skrócić falę elektronu startującego ze spoczynku w zakresie nierelatywistycznym?'
  choices:
    - label: 'Zwiększyć czterokrotnie'
      correct: true
      feedback: 'Z $p^2/(2m)=eU$ wynika $p\propto\sqrt U$. Potrzebujesz dwa razy większego pędu, bo $\lambda=h/p$.'
    - label: 'Podwoić'
      correct: false
      feedback: 'Podwoisz energię kinetyczną. Pęd rośnie wolniej, ponieważ to jego kwadrat jest proporcjonalny do napięcia.'
title: 'Przykład 1 – fala de Broglie''a elektronu przyspieszonego napięciem 150 V kontra piłka tenisowa'
intro: 'Przyjmij $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, masę elektronu $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$ oraz ładunek elementarny $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. Oblicz długość fali de Broglie''a: a) elektronu przyspieszonego w próżni ze spoczynku napięciem $U = 150\ \text{V}$ (i sprawdź, czy $v \ll c$), b) piłki tenisowej o masie $m_{\text{p}} = 58\ \text{g}$ lecącej z prędkością $v_{\text{p}} = 20\ \text{m/s}$.'
idea: 'Dla elektronu stosujemy wyprowadzony wzór $\lambda_e = \frac{h}{\sqrt{2 m_e e U}}$, a następnie sprawdzamy prędkość $v_e = \frac{p_e}{m_e}$. Dla piłki tenisowej liczymy wprost $\lambda_{\text{p}} = \frac{h}{m_{\text{p}} v_{\text{p}}}$ po zamianie masy na kilogramy.'
parts:
  - label: 'a) Elektron przyspieszony napięciem 150 V'
    task: '\lambda_e = \,?'
    steps:
      - text: 'Obliczamy najpierw pęd elektronu $p_e = \sqrt{2 m_e e U}$:'
        eq: '\begin{gathered} p_e = \sqrt{2 \cdot 9{,}11 \cdot 10^{-31}\ \text{kg} \cdot 1{,}602 \cdot 10^{-19}\ \text{C} \cdot 150\ \text{V}} \\ = \sqrt{4378 \cdot 10^{-50}}\ \frac{\text{kg}\cdot\text{m}}{\text{s}} = \sqrt{43{,}78 \cdot 10^{-48}}\ \frac{\text{kg}\cdot\text{m}}{\text{s}} \end{gathered}'
        op: 'Wyciągamy pierwiastek z parzystej potęgi $10^{-48}$ (daje $10^{-24}$) i z liczby $43{,}78$'
        why: 'Rozbicie na parzysty wykładnik $10^{-48}$ chroni przed pomyłką rzędu wielkości pod pierwiastkiem.'
      - eq: 'p_e \approx 6{,}617 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s}'
        op: 'Kontrolujemy prędkość elektronu $v_e = \frac{p_e}{m_e}$ i obliczamy długość fali $\lambda_e = \frac{h}{p_e}$'
        why: 'Prędkość wynosi $v_e = \frac{6{,}617 \cdot 10^{-24}}{9{,}11 \cdot 10^{-31}} \approx 7{,}26 \cdot 10^6\ \text{m/s} \approx 2{,}4\%\,c$, więc wzór nierelatywistyczny jest w pełni poprawny!'
      - eq: '\lambda_e = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}}{6{,}617 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s}}'
        op: 'Wykonujemy dzielenie ($\approx 1{,}002 \cdot 10^{-10}\ \text{m}$), zaokrąglamy do trzech cyfr znaczących i zamieniamy na nanometry'
    final: '\lambda_e \approx 1{,}00 \cdot 10^{-10}\ \text{m} = 0{,}100\ \text{nm}'
  - label: 'b) Piłka tenisowa o masie 58 g i prędkości 20 m/s'
    task: '\lambda_{\text{p}} = \,?'
    steps:
      - text: 'Zamieniamy masę piłki na kilogramy ($m_{\text{p}} = 58\ \text{g} = 0{,}058\ \text{kg}$) i obliczamy jej pęd:'
        eq: 'p_{\text{p}} = m_{\text{p}} v_{\text{p}} = 0{,}058\ \text{kg} \cdot 20\ \text{m/s} = 1{,}16\ \text{kg}\cdot\text{m/s}'
        op: 'Podstawiamy pęd do wzoru de Broglie''a $\lambda_{\text{p}} = \frac{h}{p_{\text{p}}}$'
        why: 'Sprawdzimy rząd wielkości fali dla obiektu makroskopowego.'
      - eq: '\lambda_{\text{p}} = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}}{1{,}16\ \text{kg}\cdot\text{m/s}}'
        op: 'Wykonujemy dzielenie ($\approx 5{,}716 \cdot 10^{-34}\ \text{m}$) i zaokrąglamy do dwóch cyfr znaczących'
    final: '\lambda_{\text{p}} \approx 5{,}7 \cdot 10^{-34}\ \text{m}'
result: 'Popatrz na ten niezwykły kontrast! Długość fali elektronu przyspieszonego skromnym napięciem $150\ \text{V}$ wynosi $0{,}10\ \text{nm}$ – dokładnie tyle, ile wynosi odległość między atomami w kryształach! Natomiast długość fali piłki tenisowej ($5{,}7 \cdot 10^{-34}\ \text{m}$) jest blisko $20$ rzędów wielkości mniejsza od średnicy pojedynczego jądra atomowego ($10^{-15}\ \text{m}$) – żadna szczelina we Wszechświecie nie ugnie takiej fali!'
```

```scene
experiment: 'Porównaj długości fal przy czterokrotnie większym napięciu. Jak zmienia się pęd i dlaczego w równaniu pojawia się pierwiastek?'
model: fizyka/fala-elektronu
title: 'Ile fal mieści się na odcinku 600 pm?'
caption: 'Elektron przyspiesza od spoczynku w próżni. Porównujemy długości fal de Broglie''a na tym samym odcinku 600 pm (sinusoida przedstawia długość fali, a nie tor ruchu elektronu). Model nierelatywistyczny.'
height: 434
start: steps
controls:
  - { id: 'napiecie', label: 'Napięcie przyspieszające', type: 'slider', min: 25, max: 900, step: 25, unit: 'V', value: 100 }
steps:
  - title: 'Porównaj z wzorcem'
    text: 'Ustaw 100 V, a potem 25 V. Co dzieje się z długością fali, gdy napięcie maleje czterokrotnie?'
    state: { napiecie: 100 }
  - title: 'Pęd dwa razy większy'
    text: 'Przy 400 V elektron zyskuje cztery razy więcej energii niż przy 100 V. Pęd rośnie dwukrotnie, więc długość fali maleje o połowę.'
    state: { napiecie: 400 }
  - title: 'Sprawdź proporcję'
    text: 'Przewidź wynik przy 900 V. Porównaj liczbę pełnych okresów i odczyt długości fali.'
    state: { napiecie: 900 }
```

## Dowody doświadczalne falowej natury materii i mikroskop elektronowy

Dlaczego fizycy nie mogli po prostu skierować wiązki elektronów na zwykłą szkolną siatkę dyfrakcyjną z plastiku? Przypomnijmy warunek wyraźnej dyfrakcji!

```recap
title: Kiedy dyfrakcja jest zauważalna?
prompt: Otwórz wybraną kartę, jeśli chcesz przypomnieć sobie związek szerokości szczeliny z kątem ugięcia fali.
tabs:
  - label: Dyfrakcja na szczelinie
    text: 'Fala ugina się zauważalnie dopiero wtedy, gdy rozmiar szczeliny lub przeszkody $a$ jest porównywalny z długością fali $\lambda$. Gdy $a \gg \lambda$, fala biegnie niemal prostoliniowo i tworzy ostry cień.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/dyfrakcja-interferencja-i-cienkie-warstwy
    linkLabel: Otwórz lekcję o dyfrakcji i interferencji
  - label: Siatka dyfrakcyjna
    text: 'Dla siatki o stałej $d$ pierwsze maksimum leży pod kątem $\sin\theta_1 = \frac{\lambda}{d}$. Aby kąt $\theta_1$ był mierzalny, stała siatki $d$ musi być tego samego rzędu wielkości co długość fali $\lambda$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/siatka-dyfrakcyjna-i-polaryzacja-swiatla
    linkLabel: Otwórz lekcję o siatce dyfrakcyjnej
```

Dla elektronu o $\lambda \approx 0{,}10\ \text{nm}$ zwykła siatka optyczna ($d \approx 2000\ \text{nm}$) jest dwadzieścia tysięcy razy za gruba! Natura podarowała jednak fizykom gotową, idealnie regularną siatkę dyfrakcyjną o stałej $d \sim 0{,}2\ \text{nm}$: **sieć krystaliczną metalu**!

1. **Doświadczenie Davissona i Germera (1927):** badacze skierowali wiązkę powolnych elektronów (przyspieszonych napięciem rzędu kilkudziesięciu woltów) na powierzchnię monokryształu niklu. Zamiast równomiernego rozproszenia zaobserwowali ostre **maksima interferencyjne** pod ściśle określonymi kątami – dokładnie takimi, jakie wynikały ze wzoru na interferencję fal odbitych od płaszczyzn atomowych dla długości fali $\lambda = \frac{h}{p}$ przewidzianej przez de Broglie'a!
2. **Doświadczenie George'a Pageta Thomsona (1927):** wiązka szybkich elektronów przepuszczona przez cienką polikrystaliczną folię metalową utworzyła na kliszy koncentryczne **pierścienie dyfrakcyjne** – geometrycznie identyczne z pierścieniami promieniowania rentgenowskiego o tej samej długości fali! (Niezwykła ironia historii: jego ojciec, J. J. Thomson, dostał Nobla za odkrycie, że elektron jest cząstką, a syn – za dowód, że elektron zachowuje się jak fala!)
3. **Interferencja pojedynczych elektronów (A. Tonomura i in., 1989):** w słynnej współczesnej wersji doświadczenia Younga elektrony wystrzeliwano w stronę podwójnej szczeliny **pojedynczo** – tak rzadko, że w aparaturze w danej chwili znajdował się najwyżej jeden elektron. Każdy elektron zostawiał na ekranie **jeden punktowy błysk** (jak cząstka), ale po zarejestrowaniu kilkudziesięciu tysięcy trafień te pojedyncze kropki ułożyły się w wyraźne **jasne i ciemne prążki interferencyjne**!
4. **Falowa natura cięższych obiektów:** dziś w laboratoriach bez trudu obserwuje się dyfrakcję **neutronów** (neutronografia do badania kryształów i magnetyzmu), całych atomów helu, a nawet ogromnych cząsteczek organicznych, takich jak **fulereny $\text{C}_{60}$** (złożone z 60 atomów węgla!) czy jeszcze cięższe cząsteczki o masie tysięcy jednostek masy atomowej.

Jak odróżnić wpływ długości fali elektronu od wpływu odległości między szczelinami? W doświadczeniu zmieniaj po jednym parametrze.

```scene
experiment: 'Znajdź dwa ustawienia dające odstęp około 61 μm na ekranie. Co musi się stać z rozstawem szczelin, gdy napięcie maleje czterokrotnie?'
model: fizyka/interferencja-elektronow
title: 'Skąd biorą się prążki elektronów?'
caption: 'Ekran leży 1 m za dwiema wąskimi szczelinami. Każda kropka oznacza jedną symulowaną detekcję. Zwiększaj liczbę śladów, potem nałóż rozkład prawdopodobieństwa. Dla porównania prób ten sam rozkład odtwarza tę samą serię trafień. Przyjmujemy małe kąty i pomijamy obwiednię dyfrakcyjną.'
height: 434
start: steps
controls:
  - { id: 'liczba', playbackSeconds: 6, label: 'Liczba śladów', type: 'slider', min: 1, max: 3000, step: 1, value: 30 }
  - { id: 'model', type: 'choice', label: 'Prognoza', value: 0, options: [{value: 0, label: 'same ślady'}, {value: 1, label: 'z wykresem'}] }
  - { id: 'napiecie', label: 'Napięcie', type: 'slider', min: 100, max: 400, step: 25, unit: 'V', value: 100 }
  - { id: 'rozstaw', label: 'Rozstaw szczelin', type: 'slider', min: 1, max: 2, step: 0.25, unit: 'μm', value: 1 }
steps:
  - title: 'Pierwsze detekcje'
    text: 'Czy po 30 trafieniach da się rozpoznać prążki? Zwiększ liczbę śladów do 3000 i włącz wykres. Żółty odcinek łączy dwa sąsiednie maksima.'
    state: { liczba: 30, model: 0, napiecie: 100, rozstaw: 1 }
  - title: 'Krótsza fala'
    text: 'Napięcie wzrosło ze 100 do 400 V. Odstęp między prążkami maleje tak samo jak długość fali elektronu.'
    state: { liczba: 3000, model: 1, napiecie: 400, rozstaw: 1 }
  - title: 'Większy rozstaw szczelin'
    text: 'Przy 100 V rozstaw szczelin zwiększono do 2 μm. Porównaj obraz z poprzednią próbą. Czy sam rozstaw prążków wyznacza długość fali?'
    state: { liczba: 3000, model: 1, napiecie: 100, rozstaw: 2 }
```

### Mikroskop elektronowy – praktyczny triumf fal de Broglie'a

Dyfrakcja nie jest tylko naukową ciekawostką – wyznacza fundamentalną **granicę rozdzielczości każdego mikroskopu**. Jeśli obiekt jest znacznie mniejszy od długości fali użytej do jego obserwacji, fala po prostu go „opływa” i obraz rozmywa się w dyfrakcyjną plamkę.
- **Mikroskop optyczny** wykorzystuje światło widzialne ($\lambda \approx 400\text{–}700\ \text{nm}$), więc nie potrafi odróżnić szczegółów mniejszych niż ok. $200\ \text{nm}$ (nie zobaczymy w nim pojedynczych wirusów, rybosomów ani atomów).
- **Mikroskop elektronowy** wykorzystuje wiązkę elektronów przyspieszonych napięciem od kilku do kilkuset kilowoltów i skupianych przez „soczewki magnetyczne” (cewki z prądem; przy napięciach rzędu $100\text{–}300\ \text{kV}$ uwzględnia się już poprawki relatywistyczne z kolejnej lekcji). Już przy $U = 10\ \text{kV}$ długość fali elektronu wynosi zaledwie ok. $0{,}012\ \text{nm}$ – ponad **trzydzieści tysięcy razy mniej** niż długość fali światła widzialnego! Dzięki temu współczesne transmisyjne mikroskopy elektronowe (TEM) osiągają rozdzielczość poniżej $0{,}1\ \text{nm}$ i pozwalają obrazować pojedyncze kolumny atomów w kryształach!

Przeanalizujmy teraz dwa klasyczne przykłady maturalne porównujące różne cząstki oraz elektron i foton o tej samej długości fali.

```derivation
title: 'Przykład 2 – to samo λ dla protonu i elektronu: jakie napięcie przyspieszające?'
intro: 'Elektron ($m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$, $|q_e| = e$) został przyspieszony ze spoczynku napięciem $U_e = 1000\ \text{V}$. Jakim napięciem $U_p$ należy przyspieszyć ze spoczynku proton ($m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$, $q_p = +e$), aby jego długość fali de Broglie''a była dokładnie równa długości fali tego elektronu?'
idea: 'Nie musimy nawet obliczać samej długości fali $\lambda$ ani wstawiać stałej Plancka $h$! Wystarczy przyrównać $\lambda_p = \lambda_e$ w postaci $\frac{h}{\sqrt{2 m_p e U_p}} = \frac{h}{\sqrt{2 m_e e U_e}}$ i wyznaczyć $U_p$ z proporcji mas.'
task: 'U_e = 1000\ \text{V},\quad \lambda_p = \lambda_e \implies U_p = \,?'
steps:
  - text: 'Zapisujemy równość długości fal de Broglie''a dla protonu i elektronu (w zakresie nierelatywistycznym – dla $U_e = 1000\ \text{V}$ prędkość elektronu wynosi ok. $0{,}063\,c \ll c$, a protonu jest jeszcze mniejsza; obie cząstki mają $|q| = e$):'
    eq: '\frac{h}{\sqrt{2 m_p e U_p}} = \frac{h}{\sqrt{2 m_e e U_e}}'
    op: 'Dzielimy obie strony przez $h$, odwracamy ułamki i podnosimy obie strony do kwadratu'
    why: 'Dwie dodatnie wielkości mają równe odwrotności pierwiastków wtedy i tylko wtedy, gdy wyrażenia pod pierwiastkami są równe.'
  - eq: '2 m_p e U_p = 2 m_e e U_e'
    op: 'Dzielimy obie strony przez $2 e$ i wyznaczamy szukane napięcie $U_p$'
    why: 'Kontrola jednostki: $\text{V} \cdot \frac{\text{kg}}{\text{kg}} = \text{V}$.'
  - eq: 'U_p = U_e \cdot \frac{m_e}{m_p}'
    op: 'Podstawiamy $U_e = 1000\ \text{V}$, $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$ oraz $m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$'
    why: 'Iloraz potęg daje $\frac{10^{-31}}{10^{-27}} = 10^{-4}$, a $\frac{9{,}11}{1{,}67} \approx 5{,}455$.'
  - eq: '\begin{gathered} U_p = 1000\ \text{V} \cdot \frac{9{,}11 \cdot 10^{-31}\ \text{kg}}{1{,}67 \cdot 10^{-27}\ \text{kg}} \\ = 1000\ \text{V} \cdot 5{,}455 \cdot 10^{-4} \end{gathered}'
    op: 'Wykonujemy mnożenie ($\approx 0{,}5455\ \text{V}$) i zaokrąglamy wynik do trzech cyfr znaczących'
final: 'U_p \approx 0{,}546\ \text{V}'
result: 'Proton jest ok. $1833$ razy cięższy od elektronu. Aby mieć dokładnie ten sam pęd $p = \sqrt{2 m E_k}$ (a więc tę samą długość fali $\lambda = \frac{h}{p}$), proton potrzebuje aż $1833$ razy mniejszej energii kinetycznej – wystarczy mu napięcie niespełna $0{,}55\ \text{V}$!'
```

```derivation
title: 'Przykład 3 – elektron i foton rentgenowski o tej samej długości fali λ = 0,10 nm'
intro: 'Elektron ($m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$) oraz foton promieniowania rentgenowskiego mają dokładnie tę samą długość fali $\lambda = 0{,}10\ \text{nm} = 1{,}0 \cdot 10^{-10}\ \text{m}$. Przyjmij $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$. Oblicz i porównaj: a) pęd obu kwantów, b) energię kinetyczną elektronu $E_{k,e}$ oraz energię fotonu $E_{\text{fot}}$ (w dżulach i w elektronowoltach).'
idea: 'Ponieważ $\lambda = \frac{h}{p}$ dotyczy zarówno fotonu, jak i elektronu, równa długość fali oznacza DOKŁADNIE RÓWNY PĘD! Jednak sposób obliczania energii z pędu jest zupełnie inny: dla elektronu $E_{k,e} = \frac{p^2}{2 m_e}$, a dla fotonu $E_{\text{fot}} = p c$.'
parts:
  - label: 'a) Wspólna wartość pędu elektronu i fotonu'
    task: 'p_e = p_{\text{fot}} = \,?'
    steps:
      - text: 'Dla obu obiektów obowiązuje związek $p = \frac{h}{\lambda}$:'
        eq: '\begin{gathered} p = \frac{h}{\lambda} = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}}{1{,}0 \cdot 10^{-10}\ \text{m}} \\ = 6{,}63 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s} \end{gathered}'
        op: 'Zapisujemy wynik (z dwiema cyframi znaczącymi zgodnie z $\lambda = 0{,}10\ \text{nm}$, zachowując zapas cyfr do podpunktu b)'
    final: 'p_e = p_{\text{fot}} \approx 6{,}6 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s}'
  - label: 'b) Porównanie energii kinetycznej elektronu i energii fotonu'
    task: 'E_{k,e} = \,?,\qquad E_{\text{fot}} = \,?,\qquad \frac{E_{\text{fot}}}{E_{k,e}} = \,?'
    steps:
      - text: 'Obliczamy energię kinetyczną elektronu ze wzoru $E_{k,e} = \frac{p^2}{2 m_e}$:'
        eq: '\begin{gathered} E_{k,e} = \frac{(6{,}63 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s})^2}{2 \cdot 9{,}11 \cdot 10^{-31}\ \text{kg}} \\ = \frac{43{,}96 \cdot 10^{-48}}{18{,}22 \cdot 10^{-31}}\ \text{J} \approx 2{,}413 \cdot 10^{-17}\ \text{J} \end{gathered}'
        op: 'Przeliczamy energię kinetyczną elektronu na elektronowolty ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$)'
        why: 'Zauważ: wynik powinien być bliski $150\ \text{eV}$, co zgadza się z Przykładem 1!'
      - eq: '\begin{gathered} E_{k,e} = \frac{2{,}413 \cdot 10^{-17}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}} \\ \approx 150{,}6\ \text{eV} \end{gathered}'
        op: 'Teraz obliczamy energię fotonu o tym samym pędzie ze wzoru $E_{\text{fot}} = p c$'
        why: 'Kontrola jednostki: $(\text{kg}\cdot\text{m/s})\cdot(\text{m/s}) = \text{kg}\cdot\text{m}^2/\text{s}^2 = \text{J}$.'
      - eq: '\begin{gathered} E_{\text{fot}} = p c = 6{,}63 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s} \cdot 3{,}00 \cdot 10^8\ \text{m/s} \\ = 1{,}989 \cdot 10^{-15}\ \text{J} \approx 12\,420\ \text{eV} = 12{,}42\ \text{keV} \end{gathered}'
        op: 'Zapisujemy stosunek energii fotonu do energii kinetycznej elektronu $\frac{E_{\text{fot}}}{E_{k,e}}$'
        why: 'Dzielenie pokazuje, ile razy „delikatniejszy” energetycznie jest elektron przy tej samej rozdzielczości!'
      - eq: '\frac{E_{\text{fot}}}{E_{k,e}} = \frac{1{,}989 \cdot 10^{-15}\ \text{J}}{2{,}413 \cdot 10^{-17}\ \text{J}}'
        op: 'Wykonujemy dzielenie ($\approx 82{,}4$) i zaokrąglamy wyniki końcowe do dwóch cyfr znaczących'
    final: '\begin{gathered} E_{k,e} \approx 2{,}4 \cdot 10^{-17}\ \text{J} \approx 1{,}5 \cdot 10^2\ \text{eV}, \\ E_{\text{fot}} \approx 2{,}0 \cdot 10^{-15}\ \text{J} \approx 12\ \text{keV},\quad \frac{E_{\text{fot}}}{E_{k,e}} \approx 82 \end{gathered}'
result: 'Foton o długości fali $0{,}10\ \text{nm}$ ma aż ponad $82$ razy większą energię niż elektron o dokładnie tej samej długości fali (ponieważ $\frac{E_{\text{fot}}}{E_{k,e}} = \frac{p c}{p v_e / 2} = \frac{2 c}{v_e}$)! To kolejna zaleta mikroskopu elektronowego: przy tej samej długości fali elektrony mniej niszczą delikatne preparaty biologiczne niż wysokoenergetyczne promieniowanie rentgenowskie.'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie. Przyjmuj $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$, $e = 1{,}602 \cdot 10^{-19}\ \text{C}$.

```reveal
title: 'Zadanie 1 – długość fali de Broglie''a neutronu termicznego'
prompt: 'W badaniach struktury kryształów (neutronografii) wykorzystuje się tzw. neutrony termiczne o masie $m_n = 1{,}675 \cdot 10^{-27}\ \text{kg}$ i średniej energii kinetycznej $E_k = 0{,}025\ \text{eV}$ (odpowiadającej temperaturze pokojowej). Oblicz długość fali de Broglie''a takiego neutronu (w nanometrach) i uzasadnij, czy nadaje się on do badania kryształów o odstępach międzyatomowych rzędu $0{,}2\ \text{nm}$.'
hint: 'Zamień najpierw energię $E_k = 0{,}025\ \text{eV}$ na dżule, a następnie skorzystaj ze wzoru $\lambda = \frac{h}{\sqrt{2 m_n E_k}}$.'
idea: 'Neutron jest elektrycznie obojętny, więc nie przyspieszamy go napięciem, lecz jego długość fali zależy w ten sam sposób od energii kinetycznej: $\lambda = \frac{h}{\sqrt{2 m_n E_k}}$.'
steps:
  - text: 'Przeliczamy energię kinetyczną neutronu na dżule ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$):'
    eq: '\begin{gathered} E_k = 0{,}025 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} \\ = 4{,}005 \cdot 10^{-21}\ \text{J} \end{gathered}'
    op: 'Obliczamy pęd neutronu ze wzoru $p_n = \sqrt{2 m_n E_k}$'
    why: 'Zapisujemy iloczyn z parzystym wykładnikiem $10^{-48}$, aby łatwo wyciągnąć pierwiastek.'
  - eq: '\begin{gathered} p_n = \sqrt{2 \cdot 1{,}675 \cdot 10^{-27}\ \text{kg} \cdot 4{,}005 \cdot 10^{-21}\ \text{J}} \\ = \sqrt{13{,}42 \cdot 10^{-48}}\ \frac{\text{kg}\cdot\text{m}}{\text{s}} \approx 3{,}663 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s} \end{gathered}'
    op: 'Podstawiamy pęd do wzoru de Broglie''a $\lambda_n = \frac{h}{p_n}$'
    why: 'Kontrola nierelatywistyczności: $v_n = \frac{p_n}{m_n} \approx 2{,}2\ \text{km/s} \ll c$; kontrola jednostki: $\frac{\text{J}\cdot\text{s}}{\text{kg}\cdot\text{m/s}} = \text{m}$.'
  - eq: '\lambda_n = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}}{3{,}663 \cdot 10^{-24}\ \text{kg}\cdot\text{m/s}}'
    op: 'Wykonujemy dzielenie ($\approx 1{,}81 \cdot 10^{-10}\ \text{m} = 0{,}181\ \text{nm}$), zaokrąglamy do dwóch cyfr znaczących i porównujemy z odległością między atomami w krysztale ($0{,}2\ \text{nm}$)'
final: '\begin{gathered} \lambda_n \approx 0{,}18\ \text{nm} \\ (\text{porównywalne z } 0{,}2\ \text{nm} \implies \text{wyraźna dyfrakcja!}) \end{gathered}'
```

```reveal
title: 'Zadanie 2 – regulacja długości fali elektronów w mikroskopie elektronowym'
prompt: 'W układzie działa elektronowego (w zakresie nierelatywistycznym) chcemy skrócić długość fali de Broglie''a elektronów pięciokrotnie: z $\lambda_1 = 0{,}050\ \text{nm}$ do $\lambda_2 = 0{,}010\ \text{nm}$. Oblicz: a) ile razy należy zwiększyć napięcie przyspieszające $U$, b) ile wynosi początkowe napięcie przyspieszające $U_1$ odpowiadające $\lambda_1 = 0{,}050\ \text{nm}$.'
hint: 'Ze wzoru $\lambda = \frac{h}{\sqrt{2 m_e e U}}$ wyznacz najpierw $U$ na literach ($U = \frac{h^2}{2 m_e e \lambda^2}$). Z tego wzoru wynika, że $U$ jest odwrotnie proporcjonalne do KWADRATU długości fali!'
idea: 'Skrócenie długości fali $k$-krotnie wymaga $k$-krotnie większego pędu, a więc $k^2$-krotnie większej energii kinetycznej i napięcia przyspieszającego.'
parts:
  - label: 'a) Stosunek napięć U₂ / U₁'
    task: '\frac{U_2}{U_1} = \,?'
    steps:
      - text: 'Ze wzoru $\lambda = \frac{h}{\sqrt{2 m_e e U}}$ po podniesieniu do kwadratu otrzymujemy:'
        eq: 'U = \frac{h^2}{2 m_e e \lambda^2} \implies U \propto \frac{1}{\lambda^2}'
        op: 'Tworzymy iloraz $\frac{U_2}{U_1}$ dla $\lambda_1 = 0{,}050\ \text{nm}$ i $\lambda_2 = 0{,}010\ \text{nm}$'
        why: 'Wszystkie stałe ($h$, $m_e$, $e$) skracają się dokładnie w ilorazie.'
      - eq: '\begin{gathered} \frac{U_2}{U_1} = \left(\frac{\lambda_1}{\lambda_2}\right)^2 \\ = \left(\frac{0{,}050\ \text{nm}}{0{,}010\ \text{nm}}\right)^2 = 5^2 \end{gathered}'
        op: 'Podnosimy $5$ do kwadratu i interpretujemy wynik'
    final: '\frac{U_2}{U_1} = 25\ (\text{napięcie trzeba zwiększyć } 25\ \text{razy})'
  - label: 'b) Początkowe napięcie przyspieszające U₁'
    task: 'U_1 = \,?'
    steps:
      - text: 'Dla $\lambda_1 = 0{,}050\ \text{nm} = 5{,}0 \cdot 10^{-11}\ \text{m}$ obliczamy osobno licznik $h^2$ i mianownik $2 m_e e \lambda_1^2$ we wzorze $U_1 = \frac{h^2}{2 m_e e \lambda_1^2}$:'
        eq: '\begin{gathered} h^2 = (6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s})^2 \approx 4{,}396 \cdot 10^{-67}\ \text{J}^2\cdot\text{s}^2 \\ 2 m_e e = 2 \cdot 9{,}11 \cdot 10^{-31} \cdot 1{,}602 \cdot 10^{-19} \approx 2{,}919 \cdot 10^{-49}\ \text{kg}\cdot\text{C} \\ 2 m_e e \lambda_1^2 = 2{,}919 \cdot 10^{-49} \cdot 2{,}5 \cdot 10^{-21} \approx 7{,}297 \cdot 10^{-70}\ \text{kg}\cdot\text{C}\cdot\text{m}^2 \end{gathered}'
        op: 'Podstawiamy obliczone wartości do ilorazu $U_1 = \frac{h^2}{2 m_e e \lambda_1^2}$ i sprawdzamy jednostkę SI'
        why: 'Kontrola jednostki: $\frac{\text{J}^2\cdot\text{s}^2}{\text{kg}\cdot\text{C}\cdot\text{m}^2} = \frac{\text{J}}{\text{C}} = \text{V}$.'
      - eq: 'U_1 = \frac{4{,}396 \cdot 10^{-67}}{7{,}297 \cdot 10^{-70}}\ \text{V}'
        op: 'Wykonujemy dzielenie ($\approx 602\ \text{V}$) i zaokrąglamy do dwóch cyfr znaczących (zgodnie z $\lambda_1 = 0{,}050\ \text{nm}$)'
        why: 'Kontrola z Przykładem 1: dla $0{,}10\ \text{nm}$ wyszło $150\ \text{V}$, więc dla dwukrotnie krótszej fali $0{,}050\ \text{nm}$ musi wyjść $4 \cdot 150\ \text{V} = 600\ \text{V}$!'
    final: 'U_1 \approx 6{,}0 \cdot 10^2\ \text{V}'
```

```reveal
title: 'Zadanie 3 – porównanie długości fal protonu i cząstki α przyspieszonych tym samym napięciem'
prompt: 'Proton (masa $m_p$, ładunek $+e$) oraz cząstka $\alpha$ (masa $m_\alpha = 4 m_p$, ładunek $q_\alpha = +2e$) ruszyły w próżni ze spoczynku i zostały przyspieszone tym samym napięciem elektrycznym $U$ (w zakresie nierelatywistycznym). Oblicz dokładny stosunek długości fali de Broglie''a protonu do długości fali de Broglie''a cząstki $\alpha$: $\frac{\lambda_p}{\lambda_\alpha}$.'
hint: 'Zapisz wzór $\lambda = \frac{h}{\sqrt{2 m |q| U}}$ osobno dla protonu i dla cząstki $\alpha$, a następnie podziel je stronami – pamiętaj o tym, że różnią się ZARÓWNO masą, jak i ładunkiem!'
idea: 'Stała Plancka $h$, czynnik $2$ i napięcie $U$ skracają się całkowicie; stosunek długości fal zależy wyłącznie od pierwiastka z iloczynu mas i ładunków.'
parts:
  - task: '\frac{\lambda_p}{\lambda_\alpha} = \,?'
    steps:
      - text: 'Dzielimy stronami wzory na długości fal de Broglie''a obu cząstek:'
        eq: '\begin{gathered} \frac{\lambda_p}{\lambda_\alpha} = \frac{h / \sqrt{2 m_p e U}}{h / \sqrt{2 m_\alpha q_\alpha U}} \\ = \sqrt{\frac{m_\alpha q_\alpha}{m_p e}} \end{gathered}'
        op: 'Podstawiamy $m_\alpha = 4 m_p$ oraz $q_\alpha = 2e$'
        why: 'Oba stosunki są bezwymiarowe, więc $m_p$ i $e$ skracają się w liczniku i mianowniku.'
      - eq: '\frac{\lambda_p}{\lambda_\alpha} = \sqrt{\frac{4 m_p \cdot 2e}{m_p \cdot e}} = \sqrt{8}'
        op: 'Wyłączamy czynnik przed pierwiastek ($\sqrt{8} = 2\sqrt{2}$) i obliczamy przybliżenie dziesiętne ($2 \cdot 1{,}414 \approx 2{,}83$)'
    final: '\frac{\lambda_p}{\lambda_\alpha} = 2\sqrt{2} \approx 2{,}83'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – fale de Broglie''a i dualizm materii'
questions:
  - question: 'Jak zmieni się długość fali de Broglie''a nierelatywistycznego elektronu, jeśli jego energię kinetyczną zwiększymy $9$ razy?'
    options:
      - text: 'Zmaleje $9$ razy.'
        feedback: 'Energia kinetyczna stoi pod PIERWIASTKIEM we wzorze $\lambda = \frac{h}{\sqrt{2 m E_k}}$! Gdy $E_k$ rośnie $9$ razy, pęd rośnie $\sqrt{9} = 3$ razy.'
      - text: 'Wzrośnie $3$ razy.'
        feedback: 'Większa energia kinetyczna oznacza większy pęd, a większy pęd w mianowniku daje KRÓTSZĄ falę de Broglie''a!'
      - text: 'Zmaleje $3$ razy.'
        correct: true
      - text: 'Pozostanie bez zmian, ponieważ masa elektronu się nie zmieniła.'
        feedback: 'Długość fali de Broglie''a zależy od pędu $p = m v = \sqrt{2 m E_k}$, więc wzrost energii kinetycznej skraca falę.'
    explanation: 'Z zależności $\lambda = \frac{h}{\sqrt{2 m E_k}}$ wynika, że $9$-krotny wzrost $E_k$ zwiększa mianownik $\sqrt{9} = 3$ razy, więc długość fali maleje $3$-krotnie.'
  - question: 'Dlaczego w doświadczeniu Davissona i Germera do obserwacji dyfrakcji elektronów użyto kryształu niklu, a nie zwykłej szkolnej siatki dyfrakcyjnej o $500$ rysach na milimetr?'
    options:
      - text: 'Ponieważ odległości między atomami w krysztale ($\sim 0{,}2\ \text{nm}$) są porównywalne z długością fali de Broglie''a elektronów, podczas gdy rysy siatki szkolnej ($2000\ \text{nm}$) są tysiące razy za szerokie.'
        correct: true
      - text: 'Ponieważ elektrony nie przechodzą przez szkło ani plastik, lecz tylko przez metale magnetyczne.'
        feedback: 'Kluczowy jest stosunek rozmiaru szczelin do długości fali $\lambda$: nawet gdyby zrobić siatkę ze złotego drutu co $2000\ \text{nm}$, kąt ugięcia $\sin\theta \sim 10^{-4}$ byłby praktycznie niemierzalny!'
      - text: 'Ponieważ tylko kryształ niklu nadaje elektronom ładunek elektryczny.'
        feedback: 'Elektrony mają swój stały ładunek elementarny $-e$ niezależnie od kryształu.'
      - text: 'Ponieważ w szkolnej siatce dyfrakcyjnej elektrony poruszają się szybciej od światła.'
        feedback: 'Żadna cząstka o niezerowej masie nie może poruszać się szybciej od światła $c$.'
    explanation: 'Wyraźna dyfrakcja zachodzi, gdy okres struktury dyfrakcyjnej jest porównywalny z długością fali $\lambda$. Dla elektronów o energiach kilkudziesięciu–kilkuset eV mamy $\lambda \sim 0{,}1\ \text{nm}$, co dokładnie odpowiada sieci krystalicznej.'
  - question: 'W doświadczeniu z podwójną szczeliną wysyłamy elektrony pojedynczo (tak rzadko, że w aparaturze przebywa naraz tylko jeden elektron). Co zaobserwujemy na ekranie detektora po rejestracji kilkudziesięciu tysięcy elektronów?'
    options:
      - text: 'Dwa ostre paski dokładnie naprzeciwko obu szczelin, ponieważ pojedynczy elektron nie ma z kim interferować.'
        feedback: 'To właśnie największa niespodzianka mechaniki kwantowej: pojedynczy elektron interferuje SAM ZE SOBĄ (nakładają się amplitudy prawdopodobieństwa obu dróg), tworząc prążki!'
      - text: 'Jednorodnie szary ekran bez żadnych prążków, bo pojedyncze trafienia rozkładają się losowo.'
        feedback: 'Pojedyncze trafienia są losowe, ale ich rozkład prawdopodobieństwa jest wyznaczony przez interferencję fali de Broglie''a!'
      - text: 'Jeden szeroki pas w środku ekranu bez ciemnych prążków.'
        feedback: 'Dwie otwarte szczeliny dają nie tylko wzmocnienia, lecz także ciemne prążki (minima interferencyjne), w które elektrony prawie nigdy nie trafiają.'
      - text: 'Naprzemienne jasne i ciemne prążki interferencyjne złożone z wielu pojedynczych punktowych trafień.'
        correct: true
    explanation: 'Każdy elektron zostawia na ekranie punktowy ślad (natura korpuskularna detekcji), lecz prawdopodobieństwo trafienia w dany punkt wyznacza interferencja jego fali de Broglie''a przechodzącej przez obie szczeliny.'
  - question: 'Elektron, proton i neutron poruszają się w próżni z dokładnie tą samą prędkością $v = 1{,}0 \cdot 10^5\ \text{m/s}$. Która z tych cząstek ma NAJDŁUŻSZĄ falę de Broglie''a?'
    options:
      - text: 'Neutron, ponieważ jest najcięższy i nie ma ładunku elektrycznego.'
        feedback: 'Ładunek nie występuje we wzorze $\lambda = \frac{h}{m v}$, a największa masa w mianowniku daje NAJKRÓTSZĄ falę!'
      - text: 'Elektron, ponieważ ma najmniejszą masę, a więc najmniejszy pęd $p = m v$.'
        correct: true
      - text: 'Wszystkie trzy mają dokładnie tę samą długość fali, bo mają tę samą prędkość.'
        feedback: 'Długość fali de Broglie''a zależy od PĘDU $p = m v$, a nie od samej prędkości $v$.'
      - text: 'Proton, ponieważ ma dodatni ładunek elektryczny.'
        feedback: 'Przy ustalonej prędkości $v$ o długości fali $\lambda = \frac{h}{m v}$ decyduje wyłącznie masa cząstki.'
    explanation: 'Przy jednakowej prędkości $v$ mamy $\lambda = \frac{h}{m v} \propto \frac{1}{m}$. Najmniejszą masę ma elektron ($m_e \approx \frac{m_p}{1833}$), więc jego fala de Broglie''a jest najdłuższa.'
  - question: 'Dlaczego mikroskop elektronowy osiąga tysiące razy lepszą zdolność rozdzielczą niż klasyczny mikroskop optyczny?'
    options:
      - text: 'Ponieważ elektrony poruszają się szybciej od światła.'
        feedback: 'Elektrony poruszają się zawsze wolniej niż światło w próżni ($v < c$).'
      - text: 'Ponieważ soczewki szklane w mikroskopie optycznym pochłaniają zbyt dużo światła.'
        feedback: 'Ograniczeniem nie jest jasność obrazu, lecz dyfrakcja fali na drobnych szczegółach preparatu!'
      - text: 'Ponieważ rozpędzone elektrony mają wielokrotnie krótszą długość fali de Broglie''a niż światło widzialne, co radykalnie zmniejsza rozmycie dyfrakcyjne.'
        correct: true
      - text: 'Ponieważ elektrony w ogóle nie ulegają zjawisku dyfrakcji.'
        feedback: 'Elektrony ulegają dyfrakcji tak samo jak światło, ale ponieważ ich długość fali $\lambda$ może być rzędu $0{,}01\ \text{nm}$, granica dyfrakcyjna leży poniżej rozmiarów atomu!'
    explanation: 'Minimalny rozmiar rozróżnialnych szczegółów jest ograniczony przez dyfrakcję i jest rzędu długości fali $\lambda$. Dla rozpędzonych elektronów $\lambda$ jest tysiące razy krótsza niż dla światła widzialnego ($400\text{–}700\ \text{nm}$).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Fale de Broglie'a:** każdej cząstce materii o pędzie $p$ odpowiada długość fali $\lambda = \frac{h}{p}$ (nierelatywistycznie $\lambda = \frac{h}{m v}$). Im większy pęd cząstki, tym krótsza jej fala materii.
  - **Cząstka przyspieszona napięciem $U$:** w zakresie nierelatywistycznym $E_k = |q| U = \frac{p^2}{2 m}$, skąd $\lambda = \frac{h}{\sqrt{2 m |q| U}} \propto \frac{1}{\sqrt{U}}$.
  - **Dowody doświadczalne:** dyfrakcja elektronów na kryształach (Davisson–Germer, Thomson), interferencja pojedynczych elektronów na podwójnej szczelinie oraz dyfrakcja neutronów, atomów i cząsteczek $\text{C}_{60}$ potwierdzają powszechność dualizmu korpuskularno-falowego materii.
  - **Skala makroskopowa a mikroskop elektronowy:** dla obiektów codziennych $\lambda \sim 10^{-34}\ \text{m}$ jest niemierzalnie małe (brak obserwowalnej dyfrakcji), natomiast dla rozpędzonych elektronów $\lambda \sim 0{,}01\text{–}0{,}1\ \text{nm}$ pozwala budować mikroskopy elektronowe o rozdzielczości atomowej.
```
