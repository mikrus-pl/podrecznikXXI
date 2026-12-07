---
title: "Hybrydyzacja orbitali (sp, sp², sp³), metoda VSEPR, wiązania σ i π oraz polarność"
requirements: ["III.3", "III.4", "III.5"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz ideę hybrydyzacji orbitali atomowych $sp$, $sp^2$ i $sp^3$ oraz opiszesz ich wzajemne ułożenie przestrzenne i kąty między nimi,
  - zastosujesz algorytm VSEPR do wyznaczania liczby przestrzennej, hybrydyzacji atomu centralnego, kształtu drobiny i kątów wiązań w cząsteczkach nieorganicznych i organicznych oraz jonach złożonych,
  - rozróżnisz i policzysz wiązania typu $\sigma$ i $\pi$ w związkach nieorganicznych i organicznych,
  - odróżnisz polarność pojedynczego wiązania od polarności całej cząsteczki (dipola) na podstawie jej symetrii przestrzennej.
keywords: [hybrydyzacja, orbitale zhybrydyzowane, metoda VSEPR, liczba przestrzenna, wiązanie sigma, wiązanie pi, kształt cząsteczki, moment dipolowy, polarność cząsteczki]
---

## Dlaczego metan jest idealnym czworościanem, a nie piramidą o kątach 90°?

Atom węgla w stanie wzbudzonym ma jeden kulisty orbital $2s$ i trzy wzajemnie prostopadłe orbitale $2p_x, 2p_y, 2p_z$ (kąty $90^\circ$). Gdyby wiązania w metanie $\text{CH}_4$ powstawały bezpośrednio z tych orbitali, trzy wiązania $\text{C}-\text{H}$ tworzyłyby kąty $90^\circ$, a czwarte miałoby inną długość i energię. Tymczasem pomiary dowodzą, że **wszystkie cztery wiązania w $\text{CH}_4$ są identyczne, a kąty między nimi wynoszą dokładnie $109{,}5^\circ$**. Aby połączyć teorię orbitali z geometrią cząsteczek, chemia wprowadza **model hybrydyzacji orbitali** oraz **metodę VSEPR**.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Odśwież pojęcie polaryzacji wiązań, budowę wiązań wielokrotnych w węglowodorach i podstawowe modele cząsteczek.'
tabs:
  - label: 'Polaryzacja wiązań i dipol wody'
    text: 'O tym, czy cała cząsteczka jest dipolem, decyduje nie tylko polarność jej wiązań, ale także jej kształt przestrzenny.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: 'Wróć do lekcji o elektroujemności i dipolu'
  - label: 'Wiązania podwójne i potrójne w węglowodorach'
    text: 'Eten ma wiązanie podwójne $\text{C}=\text{C}$ (płaska geometria $120^\circ$), a etyn wiązanie potrójne $\text{C}\equiv\text{C}$ (liniowa geometria $180^\circ$).'
    link: /lekcja/pp2025-sp-8-chemia/alkeny-i-alkiny
    linkLabel: 'Wróć do lekcji o alkenach i alkinach'
  - label: 'Modele cząsteczek'
    text: 'Wzory na kartce są płaskie, ale rzeczywiste cząsteczki mają ściśle określoną geometrię w trzech wymiarach.'
    link: /lekcja/pp2025-sp-7-chemia/modele-czasteczek-i-krysztaly-molekularne
    linkLabel: 'Przypomnij modele cząsteczek'
```

---

## Model hybrydyzacji orbitali (sp, sp², sp³)

Najpierw zobacz orbitale atomu węgla przed hybrydyzacją i po niej – w trzech wymiarach.

```scene
model: chemia/hybrydyzacja-i-vsepr-3d
title: 'Orbitale atomu węgla przed hybrydyzacją i po niej'
caption: 'Model przestrzenny – obracaj go. Turkusowe płaty to orbitale zhybrydyzowane (duży płat skierowany do wiązania i mały z tyłu), fioletowe – niezhybrydyzowane orbitale p. Rozmiary są umowne.'
height: 480
params: { tryb: orbitale, orbital: s, n: 2 }
controls:
  - id: orbital
    label: Orbitale
    type: choice
    value: s
    options: [{ value: s, label: '2s' }, { value: p, label: '2p' }, { value: sp3, label: 'sp³' }, { value: sp2, label: 'sp²' }, { value: sp, label: 'sp' }]
steps:
  - title: 'Orbital 2s: bez kierunku'
    text: 'Orbital $2s$ węgla jest kulisty – nie wskazuje żadnego kierunku, w którym mogłoby powstać wiązanie.'
    state: { orbital: s, n: 2 }
  - title: 'Trzy orbitale 2p pod kątem 90°'
    text: 'Orbitale $2p_x$, $2p_y$ i $2p_z$ leżą wzdłuż trzech prostopadłych osi. Wiązania utworzone wprost z nich tworzyłyby kąty $90^\circ$ – a w metanie są $109{,}5^\circ$.'
    state: { orbital: p, n: 2 }
  - title: 'sp³: cztery jednakowe orbitale'
    text: 'Po zmieszaniu orbitalu $2s$ z trzema $2p$ powstają cztery jednakowe orbitale $sp^3$, skierowane do wierzchołków czworościanu. Kąt między nimi to $109{,}5^\circ$ – tak jak między wiązaniami $\text{C}-\text{H}$ w metanie.'
    state: { orbital: sp3 }
  - title: 'sp²: trzy w płaszczyźnie, jeden p prostopadle'
    text: 'Gdy mieszają się $2s$ i dwa orbitale $2p$, powstają trzy orbitale $sp^2$ w jednej płaszczyźnie, co $120^\circ$. Trzeci orbital $p$ (fioletowy) zostaje prostopadle do tej płaszczyzny – z niego powstanie wiązanie $\pi$.'
    state: { orbital: sp2 }
  - title: 'sp: dwa na prostej, dwa p wolne'
    text: 'Z orbitalu $2s$ i jednego $2p$ powstają dwa orbitale $sp$ na jednej prostej ($180^\circ$). Dwa niezhybrydyzowane orbitale $p$ są prostopadłe do tej prostej i do siebie – starczy ich na dwa wiązania $\pi$.'
    state: { orbital: sp }
  - title: 'Twoja kolej'
    text: 'Przełączaj $sp^3$, $sp^2$ i $sp$ i obracaj model. Policz niebieskie orbitale zhybrydyzowane i fioletowe orbitale $p$ – i porównaj z tabelą pod sceną.'
    state: { orbital: sp3 }
parts:
  - id: hybrydy
    name: Orbitale zhybrydyzowane
    text: 'Jednakowe orbitale powstałe ze zmieszania orbitalu $s$ i orbitali $p$. Tworzą wiązania $\sigma$ albo mieszczą wolne pary elektronowe.'
  - id: niezhybrydyzowane-p
    name: Niezhybrydyzowane orbitale p
    text: 'Orbitale $p$, które nie wzięły udziału w hybrydyzacji. Nakładając się bokiem, tworzą wiązania $\pi$.'
  - id: orbital-p
    name: Orbitale 2p
    text: 'Trzy dwupłatowe orbitale wzdłuż osi $x$, $y$ i $z$.'
  - id: orbital-s
    name: Orbital 2s
    text: 'Kulisty orbital o $l = 0$.'
  - id: jadro
    name: Jądro atomu
    text: 'Wszystkie orbitale atomu mają środek w jądrze.'
```

```callout
kind: definicja
title: 'Hybrydyzacja orbitali atomowych'
text: |
  **Hybrydyzacja** to matematyczny model „mieszania” (ujednolicania) orbitali walencyjnych o zbliżonych energiach (np. $s$ i $p$) w obrębie tego samego atomu, prowadzący do powstania równocennych pod względem energii i kształtu **orbitali zhybrydyzowanych**, skierowanych w przestrzeni pod ściśle określonymi kątami. **Liczba powstałych orbitali zhybrydyzowanych jest zawsze równa liczbie zmieszanych orbitali atomowych.**
```

Każdy orbital zhybrydyzowany ma asymetryczny kształt dwóch nierównych płatów (duży płat wyciągnięty w kierunku tworzenia wiązania zapewnia znacznie silniejsze nakładanie orbitali niż czyste orbitale $s$ lub $p$). W chemii licealnej kluczowe są **trzy typy hybrydyzacji**:

| Typ hybrydyzacji | Zmieszane orbitale atomowe | Liczba orbitali zhybrydyzowanych | Liczba pozostałych **niezhybrydyzowanych orbitali $p$** | Ułożenie przestrzenne hybryd (geometria par) | Kąt między hybrydami |
|---|---|---|---|---|---|
| **$sp$** | $1 \times s + 1 \times p$ | $2$ | **$2$** (do tworzenia wiązań $\pi$) | **liniowe (digonalne)** | $180^\circ$ |
| **$sp^2$** | $1 \times s + 2 \times p$ | $3$ | **$1$** (do tworzenia wiązania $\pi$) | **trójkąt równoboczny (trygonalne płaskie)** | $120^\circ$ |
| **$sp^3$** | $1 \times s + 3 \times p$ | $4$ | **$0$** (brak orbitali $p$ do wiązań $\pi$) | **czworościan foremny (tetraedryczne)** | $109{,}5^\circ$ |

---

## Wiązania typu σ i π

W zależności od sposobu nakładania się orbitali atomowych (lub zhybrydyzowanych) wyróżniamy dwa typy wiązań kowalencyjnych:

- **Wiązanie $\sigma$ (sigma)** powstaje przez **nakładanie czołowe (osiowe)** orbitali wzdłuż prostej łączącej jądra obu atomów (np. $s-s$, $s-p$, $p-p$ czołowo, hybryda–$s$, hybryda–hybryda). Maksimum gęstości elektronowej leży bezpośrednio na osi wiązania. Wiązanie $\sigma$ jest **silniejsze** od $\pi$ i ma symetrię osiową, dzięki czemu wokół pojedynczego wiązania $\sigma$ możliwy jest swobodny obrót fragmentów cząsteczki. **Orbitale zhybrydyzowane tworzą wyłącznie wiązania $\sigma$ (oraz przechowują wolne pary elektronowe)!**
- **Wiązanie $\pi$ (pi)** powstaje przez **nakładanie boczne** równoległych, **niezhybrydyzowanych orbitali $p$** (np. $p_y-p_y$ lub $p_z-p_z$). Chmura elektronowa tworzy dwa obszary gęstości – nad i pod osią wiązania $\sigma$. Nakładanie boczne jest słabsze niż czołowe (dlatego wiązanie $\pi$ jest bardziej reaktywne i łatwiej pęka np. w reakcjach addycji do alkenów i alkinów), a ponadto **blokuje swobodny obrót** wokół wiązania wielokrotnego (co wywołuje izomerię *cis-trans*).

$$
\begin{aligned}
\text{pojedyncze } \text{A}-\text{B} &: \ 1\sigma \\
\text{podwójne } \text{A}=\text{B} &: \ 1\sigma + 1\pi \\
\text{potrójne } \text{A}\equiv\text{B} &: \ 1\sigma + 2\pi
\end{aligned}
$$

---

## Algorytm VSEPR – przewidywanie hybrydyzacji, kształtu i polarności

Zanim przejdziesz do algorytmu, obejrzyj cząsteczki z lekcji w trzech wymiarach – z wolnymi parami, kątami i przesunięciami ładunku.

```scene
model: chemia/hybrydyzacja-i-vsepr-3d
title: 'Kształty cząsteczek: wolne pary, kąty, dipole, wiązania sigma i pi'
caption: 'Model z prawdziwymi kątami (w etenie zaokrąglonymi do 120°) – obracaj go. Jasnoniebieskie płaty to wolne pary atomu centralnego, żółte strzałki – przesunięcie gęstości elektronowej w wiązaniach (od δ⁺ do δ⁻), limonkowa – ich suma. SO₂ narysowano jak wzór Lewisa w modelu oktetowym (O=S→O); naprawdę oba wiązania S–O są jednakowe.'
height: 500
params: { tryb: czasteczka, czasteczka: ch4 }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    value: ch4
    options: [{ value: becl2, label: 'BeCl₂' }, { value: co2, label: 'CO₂' }, { value: bf3, label: 'BF₃' }, { value: so2, label: 'SO₂' }, { value: ch4, label: 'CH₄' }, { value: nh3, label: 'NH₃' }, { value: h2o, label: 'H₂O' }, { value: c2h4, label: 'C₂H₄' }, { value: c2h2, label: 'C₂H₂' }]
  - { id: wolnePary, label: Wolne pary, type: toggle, value: true }
  - { id: katy, label: Kąt, type: toggle, value: true }
  - { id: dipole, label: Przesunięcia ładunku, type: toggle, value: false }
  - { id: pi, label: Wiązania σ i π, type: toggle, value: false }
steps:
  - title: 'CH₄: cztery pary wiążące'
    text: 'Węgiel tworzy cztery wiązania $\sigma$ i nie ma wolnej pary: $LP = 4$. Cztery pary elektronowe odpychają się jak najdalej – do wierzchołków czworościanu. Kąt $\text{H}-\text{C}-\text{H}$ wynosi $109{,}5^\circ$.'
    state: { czasteczka: ch4, wolnePary: true, katy: true, dipole: false, pi: false }
  - title: 'NH₃: wolna para ściska kąty'
    text: 'Azot ma trzy wiązania $\sigma$ i jedną wolną parę (jasnoniebieski płat) – nadal $LP = 4$. Wolna para odpycha pary wiążące mocniej niż one siebie nawzajem, więc kąt maleje do $107^\circ$. Atomy tworzą piramidę trygonalną.'
    state: { czasteczka: nh3, wolnePary: true, katy: true, dipole: false, pi: false }
  - title: 'H₂O: dwie wolne pary'
    text: 'Tlen ma dwa wiązania $\sigma$ i dwie wolne pary: znów $LP = 4$ i hybrydyzacja $sp^3$. Dwie wolne pary ściskają kąt $\text{H}-\text{O}-\text{H}$ do $104{,}5^\circ$. Ta sama geometria par, trzeci kształt cząsteczki – kątowy.'
    state: { czasteczka: h2o, wolnePary: true, katy: true, dipole: false, pi: false }
  - title: 'BF₃: trzy pary w jednej płaszczyźnie'
    text: 'Bor ma tylko trzy wiązania $\sigma$ i nie ma wolnej pary: $LP = 3$, hybrydyzacja $sp^2$. Trzy atomy fluoru leżą w jednej płaszczyźnie z borem, co $120^\circ$.'
    state: { czasteczka: bf3, wolnePary: true, katy: true, dipole: false, pi: false }
  - title: 'CO₂: dipole wiązań się znoszą'
    text: 'Oba wiązania $\text{C}=\text{O}$ są spolaryzowane – żółte strzałki biegną od węgla ($\delta^+$) do tlenu ($\delta^-$). Leżą jednak na jednej prostej, w przeciwnych kierunkach, więc ich suma wynosi zero: cząsteczka $\text{CO}_2$ jest niepolarna.'
    state: { czasteczka: co2, wolnePary: true, katy: false, dipole: true, pi: false }
  - title: 'SO₂: zgięta cząsteczka jest dipolem'
    text: 'Siarka ma wolną parę, więc $LP = 3$, a cząsteczka jest zgięta (ok. $119^\circ$). Strzałki nie leżą na jednej prostej – ich suma (limonkowa) nie znika. $\text{SO}_2$ jest polarny, choć wiązania są podobne jak w $\text{CO}_2$.'
    state: { czasteczka: so2, wolnePary: true, katy: false, dipole: true, pi: false }
  - title: 'Eten: wiązanie σ na osi, π nad i pod nią'
    text: 'Włącz widok $\sigma$ i $\pi$. Każde połączenie dwóch atomów to jeden pręcik $\sigma$ na osi wiązania. Wiązanie $\pi$ (fioletowe płaty) leży nad i pod osią $\text{C}-\text{C}$, prostopadle do płaszczyzny, w której leżą wszystkie atomy etenu.'
    state: { czasteczka: c2h4, wolnePary: true, katy: true, dipole: false, pi: true }
  - title: 'Twoja kolej'
    text: 'Wybierz etyn ($\text{C}_2\text{H}_2$) i $\text{CO}_2$ z włączonym widokiem $\sigma$ i $\pi$, obracaj model. W jakich płaszczyznach leżą dwa wiązania $\pi$? Policz wiązania $\sigma$ i $\pi$ w etenie i etynie, a wynik sprawdź w ćwiczeniu 2.'
    state: { czasteczka: c2h2, wolnePary: true, katy: true, dipole: false, pi: true }
parts:
  - id: atom-centralny
    name: Atom centralny
    text: 'Atom, wokół którego liczymy pary elektronowe: $LP = $ liczba wiązań $\sigma$ + liczba wolnych par.'
  - id: wolne-pary
    name: Wolne pary elektronowe
    text: 'Pary niewiążące atomu centralnego. Nie widać ich w nazwie kształtu, ale odpychają najmocniej i zmniejszają kąty między wiązaniami.'
  - id: kat
    name: Kąt między wiązaniami
    text: 'Liczony z położeń atomów w modelu.'
  - id: dipole
    name: Przesunięcia gęstości w wiązaniach
    text: 'Strzałka biegnie od atomu mniej elektroujemnego ($\delta^+$) do bardziej elektroujemnego ($\delta^-$), jej długość rośnie z $\Delta E$.'
  - id: wypadkowa
    name: Suma przesunięć
    text: 'Suma wektorowa strzałek wiązań. Gdy wynosi zero, cząsteczka jest niepolarna, choć jej wiązania są spolaryzowane.'
  - id: pi
    name: Wiązanie π
    text: 'Boczne nałożenie niezhybrydyzowanych orbitali $p$ – gęstość elektronowa nad i pod osią wiązania.'
  - id: sigma
    name: Wiązanie σ
    text: 'Czołowe nałożenie orbitali – gęstość na osi łączącej jądra. Każde połączenie dwóch atomów ma dokładnie jedno wiązanie $\sigma$.'
```

**Metoda VSEPR** (*Valence Shell Electron Pair Repulsion* – teoria odpychania par elektronowych powłoki walencyjnej) głosi, że wszystkie obszary gęstości elektronowej wokół atomu centralnego (wiązania $\sigma$ oraz wolne pary elektronowe) odpychają się wzajemnie i ustawiają w przestrzeni możliwie jak najdalej od siebie.

Kluczowym parametrem łączącym VSEPR z hybrydyzacją jest **liczba przestrzenna ($LP$)** atomu centralnego:

$$
LP = (\text{liczba wiązań }\sigma\text{ atomu centralnego}) + (\text{liczba wolnych par elektronowych na atomie centralnym})
$$

*(Równoważnie: $LP$ to liczba atomów bezpośrednio połączonych z atomem centralnym plus liczba wolnych par na atomie centralnym. Wiązań $\pi$ NIGDY nie dodajemy do $LP$, bo leżą w przestrzeni tego samego wiązania wielokrotnego!)*

```steps
title: 'Pięć kroków: od wzoru sumarycznego do hybrydyzacji, kształtu i polarności'
steps:
  - title: 'Krok 1 – Narysuj wzór elektronowy Lewisa drobiny'
    text: 'Ustal liczbę atomów połączonych z atomem centralnym (to dokładnie liczba wiązań $\sigma$!) oraz liczbę wolnych par elektronowych na atomie centralnym.'
  - title: 'Krok 2 – Oblicz liczbę przestrzenną LP i odczytaj hybrydyzację'
    text: 'Oblicz $LP = \sigma + \text{wolne pary}$. Następnie przypisz hybrydyzację: **$LP = 2 \to sp$**, **$LP = 3 \to sp^2$**, **$LP = 4 \to sp^3$**.'
  - title: 'Krok 3 – Wyznacz geometrię wszystkich par elektronowych'
    text: 'Dla $LP = 2$: liniowa ($180^\circ$); dla $LP = 3$: trójkątna płaska ($120^\circ$); dla $LP = 4$: tetraedryczna ($109{,}5^\circ$).'
  - title: 'Krok 4 – Odczytaj kształt drobiny (tylko jądra atomów!) i skoryguj kąt'
    text: 'Wolne pary są „niewidoczne” w nazwie kształtu, ale **odpychają mocniej niż pary wiążące** ($\text{WP–WP} > \text{WP–PW} > \text{PW–PW}$), więc ściskają kąt między wiązaniami: w $sp^3$ od $109{,}5^\circ$ ($\text{CH}_4$) przez ok. $107^\circ$ ($\text{NH}_3$, $1$ WP) do ok. $104{,}5^\circ$ ($\text{H}_2\text{O}$, $2$ WP).'
  - title: 'Krok 5 – Oceń polarność całej cząsteczki (sumowanie wektorów dipoli)'
    text: 'Jeśli cząsteczka jest **idealnie symetryczna** (brak wolnych par na atomie centralnym i wszystkie podstawniki identyczne, np. $\text{CO}_2$, $\text{BF}_3$, $\text{SO}_3$, $\text{CH}_4$, $\text{CCl}_4$), wektory momentów dipolowych wiązań znoszą się wzajemnie ($\vec{\mu}_{\text{wyp}} = 0$) i cała cząsteczka jest **niepolarna**. Gdy symetria jest złamana przez wolną parę ($\text{H}_2\text{O}$, $\text{NH}_3$, $\text{SO}_2$) lub różne podstawniki ($\text{HCN}$, $\text{CHCl}_3$), cząsteczka jest **polarna (dipolem)**!'
done: 'Algorytm VSEPR + hybrydyzacja opanowany!'
```

### Pełna maturalna tabela VSEPR (hybrydyzacja, kształty, kąty i polarność)

| $LP$ | Hybrydyzacja | Wzór typu $\text{AB}_x\text{E}_y$ | Wiązania $\sigma$ + wolne pary | Kształt drobiny | Kąt między wiązaniami | Przykłady maturalne | Polarność obojętnych cząsteczek |
|---|---|---|---|---|---|---|---|
| **$2$** | **$sp$** | $\text{AB}_2$ | $2 + 0$ | **liniowa (digonalna)** | $180^\circ$ | $\text{CO}_2$, $\text{BeCl}_2$, $\text{HCN}$, $\text{C}_2\text{H}_2$ (przy każdym $\text{C}$) | $\text{CO}_2$, $\text{BeCl}_2$, $\text{C}_2\text{H}_2$ – **niepolarne**; $\text{HCN}$ – **polarna** |
| **$3$** | **$sp^2$** | $\text{AB}_3$ | $3 + 0$ | **trójkątna płaska (trygonalna)** | $120^\circ$ | $\text{BF}_3$, $\text{SO}_3$, $\text{CO}_3^{2-}$, $\text{NO}_3^-$, $\text{C}_2\text{H}_4$ (przy każdym $\text{C}$) | $\text{BF}_3$, $\text{SO}_3$, $\text{C}_2\text{H}_4$ – **niepolarne** |
| **$3$** | **$sp^2$** | $\text{AB}_2\text{E}$ | $2 + 1$ | **kątowa (V-kształtna)** | $< 120^\circ$ (ok. $119^\circ$) | $\text{SO}_2$, $\text{O}_3$ | $\text{SO}_2$, $\text{O}_3$ – **polarne** |
| **$4$** | **$sp^3$** | $\text{AB}_4$ | $4 + 0$ | **tetraedryczna** | $109{,}5^\circ$ | $\text{CH}_4$, $\text{CCl}_4$, $\text{NH}_4^+$, $\text{SO}_4^{2-}$ | $\text{CH}_4$, $\text{CCl}_4$ – **niepolarne**; $\text{CHCl}_3$ – **polarna** |
| **$4$** | **$sp^3$** | $\text{AB}_3\text{E}$ | $3 + 1$ | **piramidalna (piramida trygonalna)** | ok. $107^\circ$ ($\text{NH}_3$) | $\text{NH}_3$, $\text{H}_3\text{O}^+$, $\text{PCl}_3$ | $\text{NH}_3$, $\text{PCl}_3$ – **polarne** |
| **$4$** | **$sp^3$** | $\text{AB}_2\text{E}_2$ | $2 + 2$ | **kątowa (V-kształtna)** | ok. $104{,}5^\circ$ ($\text{H}_2\text{O}$) | $\text{H}_2\text{O}$, $\text{H}_2\text{S}$ | $\text{H}_2\text{O}$, $\text{H}_2\text{S}$ – **polarne** |

```callout
kind: uwaga
title: 'Pułapka maturalna: geometria par elektronowych ≠ kształt cząsteczki!'
text: |
  Cząsteczki $\text{CH}_4$, $\text{NH}_3$ i $\text{H}_2\text{O}$ mają **tę samą liczbę przestrzenną ($LP = 4$)**, **tę samą hybrydyzację ($sp^3$)** i **tę samą tetraedryczną geometrię par elektronowych**, ale **trzy różne kształty drobiny**: odpowiednio tetraedryczny, piramidalny i kątowy (V-kształtny)! Z kolei **kształt kątowy (V-kształtny)** może wynikać zarówno z hybrydyzacji **$sp^2$** ($\text{SO}_2$, $1$ wolna para, kąt $\approx 119^\circ$), jak i z **$sp^3$** ($\text{H}_2\text{O}$, $2$ wolne pary, kąt $\approx 104{,}5^\circ$).
```

---

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1 – Jedna hybrydyzacja sp³, trzy kształty i malejące kąty: CH₄, NH₃, H₂O'
intro: 'Wyznacz liczbę przestrzenną, typ hybrydyzacji, kształt przestrzenny i kąt między wiązaniami dla cząsteczek $\text{CH}_4$, $\text{NH}_3$ oraz $\text{H}_2\text{O}$, a następnie wyjaśnij różnicę w kątach.'
steps:
  - label: 'Metan CH₄'
    eq: 'LP(\text{C}) = 4\sigma + 0\ \text{WP} = 4 \implies sp^3,\ \text{tetraedr},\ \alpha = 109{,}5^\circ,\ \text{niepolarna}'
    op: 'Cztery równoważne pary wiążące bez wolnych par'
  - label: 'Amoniak NH₃'
    eq: 'LP(\text{N}) = 3\sigma + 1\ \text{WP} = 4 \implies sp^3,\ \text{piramida trygonalna},\ \alpha \approx 107^\circ,\ \text{polarna}'
    op: 'Jedna wolna para zastępuje wiązanie i silniej odpycha trzy pary wiążące'
  - label: 'Woda H₂O'
    eq: 'LP(\text{O}) = 2\sigma + 2\ \text{WP} = 4 \implies sp^3,\ \text{kątowa (V-kształtna)},\ \alpha \approx 104{,}5^\circ,\ \text{polarna}'
    op: 'Dwie wolne pary jeszcze mocniej ściskają kąt między wiązaniami $\text{O}-\text{H}$'
    why: 'Kolejność siły odpychania par elektronowych: $\text{WP–WP} > \text{WP–PW} > \text{PW–PW}$. Im więcej wolnych par na atomie centralnym przy tym samym $LP = 4$, tym mniejszy kąt między wiązaniami.'
final: '109{,}5^\circ\ (\text{CH}_4) > 107^\circ\ (\text{NH}_3) > 104{,}5^\circ\ (\text{H}_2\text{O})'
```

```derivation
title: 'Przykład 2 – Dlaczego CO₂ i BF₃ są niepolarne, a SO₂ i NH₃ polarne?'
intro: 'Porównaj hybrydyzację, kształt i polarność w parach $\text{CO}_2$ vs $\text{SO}_2$ oraz $\text{BF}_3$ vs $\text{NH}_3$.'
parts:
  - label: 'a) Para CO₂ i SO₂'
    task: '\text{CO}_2\ \text{vs}\ \text{SO}_2'
    idea: 'Wyznacz $LP$ atomu centralnego z wzorów Lewisa: węgiel w $\text{CO}_2$ nie ma wolnej pary, siarka w $\text{SO}_2$ ma jedną wolną parę.'
    steps:
      - eq: '\text{CO}_2\ (\text{O}=\text{C}=\text{O}):\ LP(\text{C}) = 2\sigma + 0\ \text{WP} = 2 \implies sp,\ \text{liniowa}\ (180^\circ)'
        op: 'Dwa przeciwne, równe wektory dipoli $\text{C}=\text{O}$ znoszą się do zera'
      - eq: '\text{SO}_2\ (\text{O}=\ddot{\text{S}}\to\text{O}):\ LP(\text{S}) = 2\sigma + 1\ \text{WP} = 3 \implies sp^2,\ \text{kątowa}\ (\approx 119^\circ)'
        op: 'Kątowy kształt sprawia, że wypadkowy moment dipolowy $\vec{\mu} \ne 0$'
    final: '\text{CO}_2\text{ – liniowa, niepolarna};\quad \text{SO}_2\text{ – kątowa, polarna}'
  - label: 'b) Para BF₃ i NH₃'
    task: '\text{BF}_3\ \text{vs}\ \text{NH}_3'
    idea: 'Bor ($3\ \text{e}^-$ walencyjne) tworzy $3$ wiązania bez wolnej pary (niepełny oktet!), a azot ($5\ \text{e}^-$) zachowuje $1$ wolną parę.'
    steps:
      - eq: '\text{BF}_3:\ LP(\text{B}) = 3\sigma + 0\ \text{WP} = 3 \implies sp^2,\ \text{trójkątna płaska}\ (120^\circ)'
        op: 'Trzy równe wektory pod kątami $120^\circ$ w jednej płaszczyźnie sumują się do zera'
      - eq: '\text{NH}_3:\ LP(\text{N}) = 3\sigma + 1\ \text{WP} = 4 \implies sp^3,\ \text{piramida trygonalna}\ (\approx 107^\circ)'
        op: 'Brak symetrii płaskiej – wektory sumują się wzdłuż osi piramidy ($\vec{\mu} \ne 0$)'
    final: '\text{BF}_3\text{ – trygonalna płaska, niepolarna};\quad \text{NH}_3\text{ – piramidalna, polarna}'
```

```derivation
title: 'Przykład 3 – Hybrydyzacja atomów węgla oraz zliczanie wiązań σ i π w związkach organicznych i HCN'
intro: 'Określ typ hybrydyzacji każdego atomu węgla i policz całkowitą liczbę wiązań $\sigma$ oraz $\pi$ w cząsteczkach: $\text{HCN}$ (cyjanowodór) oraz $\text{CH}_2=\text{CH}-\text{C}\equiv\text{CH}$ (but-1-en-3-yn).'
parts:
  - label: 'a) Cyjanowodór HCN'
    task: '\text{H}-\text{C}\equiv\text{N}:'
    idea: 'Rozbij każde wiązanie wielokrotne na $1\sigma$ plus odpowiednią liczbę $\pi$, a dla hybrydyzacji węgla policz $LP$.'
    steps:
      - eq: 'LP(\text{C}) = 2\sigma + 0\ \text{WP} = 2 \implies sp,\ \text{kształt liniowy}\ (180^\circ)'
        op: 'Węgiel tworzy $1\sigma$ z $\text{H}$ i $1\sigma$ z $\text{N}$ (plus $2\pi$)'
      - eq: '\text{wiązania }\sigma = 1\ (\text{H}-\text{C}) + 1\ (\text{w C}\equiv\text{N}) = 2;\qquad \text{wiązania }\pi = 2\ (\text{w C}\equiv\text{N})'
        op: 'Sumujemy wiązania $\sigma$ i $\pi$'
        why: 'Mimo kształtu liniowego cząsteczka $\text{HCN}$ jest **polarna**, ponieważ atomy końcowe ($\text{H}$ i $\text{N}$) są różne i dipole nie znoszą się.'
    final: '\text{HCN}:\ \text{C ma } sp,\ 2\sigma + 2\pi,\ \text{liniowa, polarna}'
  - label: 'b) But-1-en-3-yn: C¹H₂=C²H–C³≡C⁴H'
    task: '\text{CH}_2=\text{CH}-\text{C}\equiv\text{CH}'
    idea: 'W związkach węgla obowiązuje błyskawiczna reguła: same wiązania pojedyncze $\to sp^3$, jedno podwójne $\to sp^2$, jedno potrójne (lub dwa podwójne) $\to sp$.'
    steps:
      - eq: '\text{C}^1,\ \text{C}^2:\ 3\sigma \implies sp^2; \qquad \text{C}^3,\ \text{C}^4:\ 2\sigma \implies sp'
        op: 'Określamy hybrydyzację każdego z czterech atomów węgla'
      - eq: '\text{wiązania }\sigma = 4\ (\text{C}-\text{H}) + 3\ (\text{szkielet C}-\text{C}) = 7\sigma'
        op: 'Każde połączenie między dwoma sąsiednimi atomami daje dokładnie jedno wiązanie $\sigma$'
      - eq: '\text{wiązania }\pi = 1\ (\text{z C}=\text{C}) + 2\ (\text{z C}\equiv\text{C}) = 3\pi'
        op: 'Dodatkowe wiązania w wiązaniu podwójnym i potrójnym to wiązania $\pi$'
    final: '\text{C}^1,\text{C}^2\ (sp^2),\ \text{C}^3,\text{C}^4\ (sp);\quad 7\sigma + 3\pi'
```

---

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – VSEPR dla SO₃, CO₃²⁻, NO₃⁻ i NH₄⁺'
prompt: 'Wyznacz liczbę przestrzenną $LP$, typ hybrydyzacji atomu centralnego oraz kształt przestrzenny dla czterech drobin: a) $\text{SO}_3$, b) $\text{CO}_3^{2-}$, c) $\text{NO}_3^-$, d) $\text{NH}_4^+$.'
hint: 'Skorzystaj ze wzorów Lewisa z poprzedniej lekcji i sprawdź, czy na atomie centralnym zostają jakiekolwiek wolne pary elektronowe.'
parts:
  - label: 'a) SO₃'
    task: 'LP(\text{S}) = 3\sigma + 0\ \text{WP} = 3'
    final: 'sp^2,\ \text{trójkątna płaska (trygonalna)},\ 120^\circ,\ \text{niepolarna}'
  - label: 'b) CO₃²⁻'
    task: 'LP(\text{C}) = 3\sigma + 0\ \text{WP} = 3'
    final: 'sp^2,\ \text{trójkątna płaska (trygonalna)},\ 120^\circ'
  - label: 'c) NO₃⁻'
    task: 'LP(\text{N}) = 3\sigma + 0\ \text{WP} = 3'
    final: 'sp^2,\ \text{trójkątna płaska (trygonalna)},\ 120^\circ'
  - label: 'd) NH₄⁺'
    task: 'LP(\text{N}) = 4\sigma + 0\ \text{WP} = 4'
    final: 'sp^3,\ \text{tetraedryczna},\ 109{,}5^\circ'
```

```reveal
title: 'Ćwiczenie 2 – Wiązania σ i π oraz hybrydyzacja w etenie, etynie i kwasie octowym'
prompt: 'Określ hybrydyzację wszystkich atomów węgla oraz całkowitą liczbę wiązań $\sigma$ i $\pi$ w cząsteczkach: a) etenu $\text{C}_2\text{H}_4$, b) etynu $\text{C}_2\text{H}_2$, c) kwasu octowego $\text{CH}_3\text{COOH}$.'
hint: 'Pamiętaj, aby w kwasie octowym rozpisać grupę karboksylową jako $-\text{C}(=\text{O})-\text{O}-\text{H}$ i nie pominąć wiązania $\text{O}-\text{H}$!'
parts:
  - label: 'a) Eten C₂H₄ (H₂C=CH₂)'
    task: '\text{H}_2\text{C}=\text{CH}_2'
    steps:
      - eq: '\text{oba C: } LP = 3 \implies sp^2;\quad \sigma = 4\ (\text{C}-\text{H}) + 1\ (\text{C}-\text{C}) = 5;\quad \pi = 1'
        op: 'Wszystkie $6$ atomów leży w jednej płaszczyźnie (kąty ok. $120^\circ$)'
    final: '\text{oba C: } sp^2;\quad 5\sigma + 1\pi'
  - label: 'b) Etyn C₂H₂ (H–C≡C–H)'
    task: '\text{H}-\text{C}\equiv\text{C}-\text{H}'
    steps:
      - eq: '\text{oba C: } LP = 2 \implies sp;\quad \sigma = 2\ (\text{C}-\text{H}) + 1\ (\text{C}-\text{C}) = 3;\quad \pi = 2'
        op: 'Cała cząsteczka jest liniowa (kąty $180^\circ$)'
    final: '\text{oba C: } sp;\quad 3\sigma + 2\pi'
  - label: 'c) Kwas octowy CH₃–C(=O)–O–H'
    task: '\text{CH}_3-\text{C}(=\text{O})-\text{O}-\text{H}'
    steps:
      - eq: '\text{C w } -\text{CH}_3:\ 4\sigma \implies sp^3; \qquad \text{C w } -\text{COOH}:\ 3\sigma \implies sp^2'
        op: 'Wyznaczamy hybrydyzację obu atomów węgla'
      - eq: '\sigma = 3\ (\text{C}-\text{H}) + 1\ (\text{C}-\text{C}) + 2\ (\text{C}-\text{O}) + 1\ (\text{O}-\text{H}) = 7\sigma;\qquad \pi = 1\ (\text{w C}=\text{O})'
        op: 'Zliczamy wszystkie wiązania w całej cząsteczce'
    final: '\text{C(metyl): } sp^3,\ \text{C(karboksyl): } sp^2;\quad 7\sigma + 1\pi'
```

```reveal
title: 'Ćwiczenie 3 – Dlaczego CCl₄ jest niepolarny, a CHCl₃ polarny?'
prompt: 'Tetrachlorometan ($\text{CCl}_4$) i trichlorometan ($\text{CHCl}_3$, chloroform) mają tę samą hybrydyzację atomu węgla i ten sam tetraedryczny kształt. Wyjaśnij, dlaczego $\text{CCl}_4$ jest rozpuszczalnikiem niepolarnym, a $\text{CHCl}_3$ wykazuje niezerowy moment dipolowy.'
hint: 'Porównaj symetrię czterech wektorów momentów dipolowych wiązań w obu cząsteczkach.'
answer: |
  - W obu cząsteczkach atom węgla ma hybrydyzację **$sp^3$** ($LP = 4 + 0$) i geometrię tetraedryczną.
  - W **$\text{CCl}_4$** wszystkie cztery podstawniki są identyczne ($\text{Cl}$). Cztery jednakowe wektory momentów dipolowych spolaryzowanych wiązań $\text{C}^{\delta+}-\text{Cl}^{\delta-}$ są skierowane symetrycznie ku wierzchołkom czworościanu foremnego i **całkowicie się znoszą** ($\vec{\mu}_{\text{wyp}} = 0$) – cząsteczka jest **niepolarna**.
  - W **$\text{CHCl}_3$** jeden atom chloru zastąpiono atomem wodoru. Wiązanie $\text{C}-\text{H}$ jest niemal niespolaryzowane ($\Delta E \approx 0{,}3$), podczas gdy trzy wiązania $\text{C}-\text{Cl}$ wyraźnie przesuwają gęstość elektronową w stronę atomów chloru ($\Delta E \approx 0{,}7$). Brak pełnej symetrii sprawia, że wektory **nie znoszą się** ($\vec{\mu}_{\text{wyp}} \ne 0$) – chloroform jest cząsteczką **polarną**.
```

---

## Utrwal dopasowania i kąty wiązań

```match
title: 'Dopasuj drobinę do jej hybrydyzacji i kształtu przestrzennego'
pairs:
  - left: '$\text{CO}_2$'
    right: '$sp$, kształt liniowy (digonalny), $180^\circ$'
  - left: '$\text{BF}_3$, $\text{CO}_3^{2-}$, $\text{NO}_3^-$'
    right: '$sp^2$, kształt trójkątny płaski (trygonalny), $120^\circ$'
  - left: '$\text{SO}_2$, $\text{O}_3$'
    right: '$sp^2$, kształt kątowy (V-kształtny), $< 120^\circ$'
  - left: '$\text{CH}_4$, $\text{NH}_4^+$'
    right: '$sp^3$, kształt tetraedryczny, $109{,}5^\circ$'
  - left: '$\text{NH}_3$, $\text{H}_3\text{O}^+$'
    right: '$sp^3$, piramida trygonalna, ok. $107^\circ$'
  - left: '$\text{H}_2\text{O}$'
    right: '$sp^3$, kształt kątowy (V-kształtny), ok. $104{,}5^\circ$'
```

```order
title: 'Malejące kąty między wiązaniami'
task: 'Ułóż cząsteczki od **największego** do **najmniejszego** kąta między wiązaniami.'
items:
  - '$\text{CO}_2$ ($sp$, liniowa: $180^\circ$)'
  - '$\text{BF}_3$ ($sp^2$, trygonalna płaska: $120^\circ$)'
  - '$\text{CH}_4$ ($sp^3$, tetraedr: $109{,}5^\circ$)'
  - '$\text{NH}_3$ ($sp^3$, $1$ wolna para: ok. $107^\circ$)'
  - '$\text{H}_2\text{O}$ ($sp^3$, $2$ wolne pary: ok. $104{,}5^\circ$)'
```

---

## Sprawdź się

```quiz
title: 'Sprawdź się – hybrydyzacja, VSEPR, wiązania σ i π oraz polarność'
questions:
  - question: 'Który zestaw zawiera **wyłącznie** drobiny płaskie o hybrydyzacji $sp^2$ atomu centralnego?'
    options:
      - text: '$\text{BF}_3$, $\text{SO}_3$, $\text{CO}_3^{2-}$, $\text{NO}_3^-$'
        correct: true
      - text: '$\text{BF}_3$, $\text{NH}_3$, $\text{SO}_3$, $\text{CO}_3^{2-}$'
        feedback: 'Amoniak $\text{NH}_3$ ma wolną parę na azocie ($LP = 4 \to sp^3$), więc jest przestrzenną piramidą trygonalną, a nie cząsteczką płaską!'
      - text: '$\text{CO}_2$, $\text{SO}_2$, $\text{BF}_3$, $\text{C}_2\text{H}_4$'
        feedback: 'W $\text{CO}_2$ atom węgla ma hybrydyzację $sp$ ($LP = 2$), a nie $sp^2$.'
      - text: '$\text{CH}_4$, $\text{NH}_4^+$, $\text{SO}_4^{2-}$, $\text{H}_2\text{O}$'
        feedback: 'Wszystkie te drobiny mają $LP = 4$ i hybrydyzację $sp^3$.'
    explanation: 'W $\text{BF}_3$, $\text{SO}_3$, $\text{CO}_3^{2-}$ oraz $\text{NO}_3^-$ atom centralny ma $3$ wiązania $\sigma$ i $0$ wolnych par ($LP = 3$), więc ma hybrydyzację $sp^2$ i płaski kształt trójkąta równobocznego.'
  - question: 'Ile wiązań $\sigma$ i ile wiązań $\pi$ znajduje się w jednej cząsteczce propenu $\text{CH}_2=\text{CH}-\text{CH}_3$?'
    options:
      - text: '$7\sigma$ i $1\pi$'
        feedback: 'Policz uważnie wszystkie wiązania $\text{C}-\text{H}$ ($6$) oraz szkieletowe $\text{C}-\text{C}$ ($2$).'
      - text: '$8\sigma$ i $1\pi$'
        correct: true
      - text: '$8\sigma$ i $2\pi$'
        feedback: 'W propenie jest tylko jedno wiązanie podwójne $\text{C}=\text{C}$, a więc dokładnie jedno wiązanie $\pi$.'
      - text: '$9\sigma$ i $1\pi$'
        feedback: 'Wiązań $\text{C}-\text{H}$ jest $6$, a połączeń między trzema węglami tylko $2$, co daje $6 + 2 = 8\sigma$.'
    explanation: 'W $\text{C}_3\text{H}_6$ jest $6$ pojedynczych wiązań $\text{C}-\text{H}$ ($6\sigma$), jedno pojedyncze $\text{C}-\text{C}$ ($1\sigma$) i jedno podwójne $\text{C}=\text{C}$ ($1\sigma + 1\pi$). Razem: $8\sigma$ i $1\pi$.'
  - question: 'Która z poniższych cząsteczek zawiera **polarne wiązania**, ale jako całość jest **niepolarna** ($\vec{\mu} = 0$)?'
    options:
      - text: '$\text{SO}_2$'
        feedback: '$\text{SO}_2$ jest V-kształtne (wolna para na siarce), więc dipole wiązań się nie znoszą – to cząsteczka polarna.'
      - text: '$\text{NH}_3$'
        feedback: '$\text{NH}_3$ ma kształt piramidy trygonalnej, przez co jest cząsteczką polarną.'
      - text: '$\text{SO}_3$'
        correct: true
      - text: '$\text{HCN}$'
        feedback: 'Mimo kształtu liniowego końce cząsteczki $\text{HCN}$ są różne ($\text{H}$ i $\text{N}$), więc cząsteczka jest silnym dipolem.'
    explanation: 'W $\text{SO}_3$ wiązania siarka–tlen są silnie spolaryzowane, ale trzy identyczne atomy tlenu leżą symetrycznie w wierzchołkach trójkąta równobocznego ($120^\circ$, brak wolnej pary na siarce), więc wypadkowy moment dipolowy wynosi zero.'
  - question: 'Ile niezhybrydyzowanych orbitali $p$ pozostaje na atomie węgla w hybrydyzacji $sp$, $sp^2$ i $sp^3$ (odpowiednio)?'
    options:
      - text: '$2$, $1$, $0$'
        correct: true
      - text: '$1$, $2$, $3$'
        feedback: 'To liczby orbitali $p$, które **uległy** hybrydyzacji, a pytanie dotyczy orbitali **niezhybrydyzowanych**.'
      - text: '$0$, $1$, $2$'
        feedback: 'Odwrotnie! W $sp^3$ wszystkie trzy orbitale $p$ zostały zużyte do hybrydyzacji, więc nie zostaje żaden niezhybrydyzowany orbital $p$.'
      - text: '$2$, $2$, $0$'
        feedback: 'W $sp^2$ z trzech orbitali $p$ dwa ulegają hybrydyzacji, więc zostaje tylko $1$ niezhybrydyzowany orbital $p$.'
    explanation: 'W podpowłoce $2p$ są $3$ orbitale. W $sp$ hybrydyzuje $1$ orbital $p$ (zostają $2$), w $sp^2$ hybrydyzują $2$ (zostaje $1$), a w $sp^3$ wszystkie $3$ (zostaje $0$).'
  - question: 'Które stwierdzenie poprawnie porównuje cząsteczki $\text{SO}_2$ oraz $\text{H}_2\text{O}$?'
    options:
      - text: 'Obie są liniowe i mają hybrydyzację $sp$.'
        feedback: 'Żadna z nich nie jest liniowa, bo w obu na atomie centralnym występują wolne pary elektronowe.'
      - text: 'Obie mają kształt kątowy (V-kształtny), ale różne hybrydyzacje atomu centralnego ($\text{SO}_2$: $sp^2$, $\text{H}_2\text{O}$: $sp^3$).'
        correct: true
      - text: 'Obie mają hybrydyzację $sp^3$ i kąt między wiązaniami ok. $104{,}5^\circ$.'
        feedback: 'W $\text{SO}_2$ siarka ma $2\sigma + 1\ \text{WP} \implies LP = 3 \implies sp^2$ (kąt ok. $119^\circ$), a nie $sp^3$.'
      - text: '$\text{SO}_2$ jest niepolarne, a $\text{H}_2\text{O}$ polarne.'
        feedback: 'Obie cząsteczki są kątowe i zawierają spolaryzowane wiązania, więc obie są **polarne**.'
    explanation: '$\text{SO}_2$ ($2\sigma + 1\ \text{WP} \to sp^2$, kąt ok. $119^\circ$) oraz $\text{H}_2\text{O}$ ($2\sigma + 2\ \text{WP} \to sp^3$, kąt ok. $104{,}5^\circ$) mają kątowy kształt i są polarne, lecz różnią się hybrydyzacją i kątem.'
```

---

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Hybrydyzacja** łączy orbitale $s$ i $p$ atomu centralnego w równocenne orbitale zhybrydyzowane: **$sp$** ($2$ hybrydy, $180^\circ$, $2$ niezhybrydyzowane $p$), **$sp^2$** ($3$ hybrydy, $120^\circ$, $1$ niezhybrydyzowany $p$) i **$sp^3$** ($4$ hybrydy, $109{,}5^\circ$, $0$ niezhybrydyzowanych $p$).
  - **Wiązanie $\sigma$** powstaje przez nakładanie czołowe (każde pojedyncze wiązanie $= 1\sigma$), a **wiązanie $\pi$** przez nakładanie boczne niezhybrydyzowanych orbitali $p$ (podwójne $= 1\sigma + 1\pi$, potrójne $= 1\sigma + 2\pi$).
  - **Liczba przestrzenna** $LP$ = liczba wiązań $\sigma$ + liczba wolnych par na atomie centralnym wyznacza hybrydyzację ($2 \to sp$, $3 \to sp^2$, $4 \to sp^3$), a wolne pary zmniejszają kąt między wiązaniami ($\text{CH}_4\ 109{,}5^\circ > \text{NH}_3\ 107^\circ > \text{H}_2\text{O}\ 104{,}5^\circ$).
  - **Polarność całej cząsteczki** to wypadkowa wektorów momentów dipolowych wiązań: symetryczne cząsteczki bez wolnych par ($\text{CO}_2$, $\text{BF}_3$, $\text{SO}_3$, $\text{CCl}_4$) są **niepolarne**, a zniekształcone lub niesymetryczne ($\text{H}_2\text{O}$, $\text{NH}_3$, $\text{SO}_2$, $\text{HCN}$, $\text{CHCl}_3$) są **polarne**.
```
