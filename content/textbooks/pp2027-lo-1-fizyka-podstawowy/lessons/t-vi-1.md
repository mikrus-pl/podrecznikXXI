---
title: "Ochrona klimatu oraz odnawialne i nieodnawialne źródła energii"
requirements: ["VI.1", "VI.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego spalanie paliw kopalnych zaburza bilans energetyczny Ziemi i nasila efekt cieplarniany,'
  - 'porównasz odnawialne i nieodnawialne źródła energii pod kątem emisji CO₂ w cyklu życia, sterowalności i wpływu na środowisko,'
  - 'wytłumaczysz, dlaczego system energetyczny oparty na wietrze i słońcu potrzebuje magazynów energii oraz źródeł sterowalnych,'
  - 'zweryfikujesz popularne mity klimatyczno-energetyczne na podstawie danych naukowych.'
keywords: [paliwa kopalne, odnawialne źródła energii, OZE, efekt cieplarniany, ślad węglowy, sterowalność, magazyny energii, transformacja energetyczna]
---

## Skąd bierze się problem, skoro węgiel zawsze krążył w przyrodzie?

W lekcji o efekcie cieplarnianym widzieliśmy, że naturalna ilość gazów cieplarnianych w atmosferze – głównie pary wodnej i dwutlenku węgla – utrzymuje na Ziemi przyjazną temperaturę około $+15^\circ\text{C}$. Wiemy też z biologii, że węgiel od milionów lat krąży między powietrzem, oceanami i żywymi organizmami: rośliny pochłaniają $\text{CO}_2$ w fotosyntezie, a oddychanie i rozkład materii oddają go z powrotem.

Skoro ten obieg działa od zawsze, dlaczego współczesne spalanie węgla, ropy i gazu ziemnego budzi tak poważny niepokój klimatologów i fizyków? Kluczem jest **skala czasu**. Paliwa kopalne to pozostałości prehistorycznych roślin i mikroorganizmów, które przyroda wycofywała z atmosfery i zamykała głęboko pod ziemią przez **setki milionów lat**. Wydobywając i spalając te złoża w ciągu zaledwie dwóch stuleci, wprowadzamy do atmosfery miliardy ton dodatkowego $\text{CO}_2$, którego naturalne oceany i lasy nie nadążają pochłaniać.

Jak dodatkowy dwutlenek węgla zmienia bilans energii planety, pokazuje model z lekcji o efekcie cieplarnianym:

```scene
model: fizyka/efekt-cieplarniany
title: Więcej CO₂ – bilans energii Ziemi
caption: Zmieniaj ilość gazów cieplarnianych i patrz na termometr oraz bilans energii. Model jest uproszczony – jedna warstwa atmosfery, fale nie w skali, a sekunda w modelu to wiele lat. Liczby są orientacyjne.
height: 480
controls:
  - id: gazy
    label: Gazy cieplarniane
    type: choice
    options: [{ value: brak, label: brak }, { value: naturalnie, label: naturalna ilość }, { value: wiecej, label: więcej CO₂ }]
    value: naturalnie
  - { id: podczerwien, label: Pokaż podczerwień, type: toggle, value: true }
steps:
  - title: Naturalna równowaga
    text: 'Przy naturalnej ilości pary wodnej i $\text{CO}_2$ Ziemia oddaje w kosmos tyle energii, ile dostaje od Słońca. **Bilans** wynosi zero, a średnia temperatura to ok. $+15\ ^\circ\text{C}$.'
    focus: bilans
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: naturalnie, podczerwien: true }
  - title: Gazy zatrzymują podczerwień
    text: 'Cząsteczki gazów cieplarnianych pochłaniają podczerwień wysyłaną przez powierzchnię i oddają ją w losową stronę – część wraca w dół. Azot i tlen jej nie zatrzymują.'
    focus: gazy
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: naturalnie, podczerwien: true }
  - title: Spalamy paliwa kopalne
    text: 'Węgiel zamknięty pod ziemią przez miliony lat wraca do powietrza jako $\text{CO}_2$ w ciągu dwóch stuleci. W modelu – mniej więcej dwa razy więcej $\text{CO}_2$. Mniej podczerwieni ucieka, więc bilans staje się chwilowo **dodatni**: planeta dostaje więcej energii, niż oddaje.'
    focus: bilans
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: wiecej, podczerwien: true }
  - title: Nowa, cieplejsza równowaga
    text: 'Powierzchnia się nagrzewa i wysyła coraz więcej podczerwieni, aż bilans znów wynosi zero – ale przy wyższej temperaturze (w modelu ok. $+18\ ^\circ\text{C}$). Dlatego tak ważne jest, **skąd bierzemy energię**.'
    focus: termometr
    camera: [1.7, 2.0, 9.6]
    target: [1.7, 1.4, 0]
    state: { gazy: wiecej, podczerwien: true }
parts:
  - id: slonce
    name: Słońce
    text: Źródło energii dla Ziemi – głównie światło widzialne.
  - id: swiatlo
    name: Światło widzialne
    text: Przechodzi przez atmosferę i ogrzewa powierzchnię. Część odbija się i wraca w kosmos.
  - id: powierzchnia
    name: Powierzchnia Ziemi
    text: Pochłania światło i wysyła podczerwień – tym więcej, im jest cieplejsza.
  - id: podczerwien
    name: Podczerwień
    text: Promieniowanie cieplne Ziemi. Oko go nie widzi – kolor w modelu jest umowny.
  - id: atmosfera
    name: Atmosfera
    text: W modelu gruba na pół sceny – naprawdę to cienka powłoka wokół Ziemi.
  - id: azot-tlen
    name: Azot i tlen
    text: Ok. 99% powietrza. Podczerwieni prawie nie pochłaniają.
  - id: gazy
    name: Gazy cieplarniane
    text: 'Para wodna, $\text{CO}_2$, metan. Pochłaniają podczerwień i część oddają z powrotem w dół.'
  - id: termometr
    name: Termometr
    text: Średnia temperatura powierzchni. Zmienia się stopniowo, aż ustali się nowa równowaga.
  - id: bilans
    name: Bilans energii
    text: 'Dopływ energii od Słońca minus odpływ w kosmos. Dodatni – planeta się ogrzewa; zero – temperatura stoi.'
```

Większe stężenie $\text{CO}_2$ utrudnia ucieczkę podczerwieni z Ziemi w kosmos. Równowaga radiacyjna planety staje się chwilowo dodatnia i średnia temperatura powierzchni rośnie – a ponieważ energetyka, ogrzewanie i transport odpowiadają za największą część światowych emisji, przyszłość klimatu zależy w ogromnej mierze od tego, **skąd bierzemy energię**.

## Źródła nieodnawialne i odnawialne – ważne rozróżnienie

Wszystkie źródła energii elektrycznej i ciepła dzielimy na dwie podstawowe grupy:

- **Źródła nieodnawialne** – korzystają z zasobów zgromadzonych w skorupie ziemskiej, których ilość jest skończona i nie odtwarza się w skali życia człowieka. Należą do nich **paliwa kopalne** (węgiel kamienny i brunatny, ropa naftowa, gaz ziemny) oraz **paliwa jądrowe** (przede wszystkim uran). Warto zauważyć kluczową różnicę wewnątrz tej grupy: spalanie paliw kopalnych uwalnia olbrzymie ilości $\text{CO}_2$ i zanieczyszczeń powietrza, natomiast energetyka jądrowa (o której więcej w kolejnej lekcji) jest nieodnawialna, ale **niskoemisyjna**.
- **Odnawialne źródła energii (OZE)** – korzystają z procesów, które w skali ludzkiej nie wyczerpują się, ponieważ nieustannie zasila je promieniowanie Słońca, ruch mas powietrza i wody albo ciepło wnętrza Ziemi. Zaliczamy tu **fotowoltaikę (słońce)**, **energetykę wiatrową**, **hydroenergię (wodę)**, **geotermię** oraz **biomasę**.

```callout
kind: definicja
title: Emisja w całym cyklu życia (LCA)
text: 'Aby uczciwie porównywać źródła energii, naukowcy nie liczą wyłącznie spalin lecących z komina podczas pracy elektrowni. Obliczają **emisję w całym cyklu życia** (w gramach ekwiwalentu $\text{CO}_2$ na $1\ \text{kWh}$ wyprodukowanej energii): od wydobycia surowców, produkcji paneli, betonu i stali, przez budowę i eksploatację, aż po rozbiórkę i recykling.'
```

Gdy spojrzymy na cały cykl życia, okazuje się, że żadne źródło nie ma dokładnie zera emisji (wyprodukowanie wiatraka czy panelu wymaga stali, krzemu i transportu). Mimo to różnica jest kolosalna: energetyka wiatrowa, słoneczna, wodna i jądrowa emitują **od kilkunastu do kilkudziesięciu razy mniej $\text{CO}_2$ na każdą kilowatogodzinę** niż elektrownie węglowe i gazowe!

## Nie tylko CO₂: problem sterowalności i stabilności sieci

Gdyby jedynym kryterium była niska emisja i niski koszt wytwarzania pojedynczej kilowatogodziny, wybór byłby błyskawiczny. W fizyce sieci elektroenergetycznej obowiązuje jednak bezlitosna zasada: **w każdej sekundzie ilość energii elektrycznej produkowanej w sieci musi być dokładnie równa ilości energii pobieranej przez odbiorców**. Jeśli równowaga zostanie poważnie zachwiana, spada lub rośnie częstotliwość prądu ($50\ \text{Hz}$) i grozi nam rozległa awaria zasilania (*blackout*).

Zobacz, co to oznacza w ciągu jednej doby:

```scene
model: fizyka/zrodla-energii
title: Doba w sieci – kiedy produkcja nie nadąża?
caption: Biała linia to zapotrzebowanie, pola pod nią – produkcja. Widok jest jakościowy – kształty krzywych są umowne, a oś mocy nie ma liczb. Prawdziwe są zależności, o których mówi lekcja.
height: 460
params: { widok: doba }
controls:
  - id: pora
    label: Pora roku
    type: choice
    options: [{ value: zima, label: zima }, { value: lato, label: lato }]
    value: zima
  - { id: wieje, label: Wieje wiatr, type: toggle, value: true }
  - { id: magazyn, label: Magazyn energii, type: toggle, value: false }
steps:
  - title: Zapotrzebowanie w ciągu doby
    text: 'Biała linia pokazuje, ile energii pobierają odbiorcy. Zimą najwięcej wieczorem, gdy włączamy światło i ogrzewanie. Pod linią: elektrownia jądrowa (stała moc), wiatr i słońce.'
    focus: zapotrzebowanie
    state: { widok: doba, pora: zima, wieje: true, magazyn: false }
  - title: Słońce zimą
    text: 'Zimą panele produkują tylko w środku dnia i niewiele. O 19:00 – zero, choć zapotrzebowanie jest wtedy największe.'
    focus: slonce
    state: { pora: zima, wieje: true, magazyn: false }
  - title: Wieczorna luka
    text: 'Gdy produkcja jest mniejsza niż pobór, powstaje **luka** (różowe kreski). Ktoś musi ją pokryć **w tej samej chwili** – źródło sterowalne (gaz, woda, geotermia) albo magazyn.'
    focus: luka
    state: { pora: zima, wieje: true, magazyn: false }
  - title: Mroźny wyż – cisza
    text: 'Podczas bezwietrznego wyżu wiatraki stoją. Luka obejmuje prawie całą dobę – bez źródeł sterowalnych sieć nie utrzymałaby dostaw.'
    focus: luka
    state: { pora: zima, wieje: false, magazyn: false }
  - title: Letnie południe
    text: 'Latem, gdy wieje i świeci słońce, w południe produkcja przewyższa pobór – to **nadwyżka**. Właśnie wtedy hurtowa cena prądu potrafi spaść do zera.'
    focus: nadwyzka
    state: { pora: lato, wieje: true, magazyn: false }
  - title: Magazyn przesuwa energię w czasie
    text: 'Nadwyżka ładuje magazyn (np. elektrownię szczytowo-pompową), a wieczorem magazyn oddaje energię do sieci – ok. 75–80% tego, co przyjął. Magazyn nie wytwarza energii, tylko ją przechowuje.'
    focus: magazyn
    state: { pora: lato, wieje: true, magazyn: true }
  - title: Zimą w ciszy magazyn nie wystarczy
    text: 'Zimą, w bezwietrzny dzień, nadwyżki nie ma – magazyn nie ma czego oddać. Dlatego system potrzebuje też **niskoemisyjnych źródeł sterowalnych** i połączeń z innymi regionami.'
    focus: magazyn
    state: { pora: zima, wieje: false, magazyn: true }
parts:
  - id: zapotrzebowanie
    name: Zapotrzebowanie
    text: Moc pobierana przez odbiorców w każdej chwili. Produkcja musi jej dokładnie odpowiadać, inaczej zmienia się częstotliwość 50 Hz.
  - id: baza
    name: Elektrownia jądrowa
    text: Źródło sterowalne – daje stałą moc niezależnie od pogody i pory dnia (nieodnawialne, ale niskoemisyjne).
  - id: wiatr
    name: Wiatr
    text: Odnawialne, zależne od pogody. Czasem wieje przez cały tydzień, czasem nie wieje wcale.
  - id: slonce
    name: Słońce (fotowoltaika)
    text: Odnawialne, zależne od pory dnia i roku. Nocą nie produkuje, zimą – niewiele.
  - id: luka
    name: Luka
    text: Produkcja mniejsza niż pobór. Trzeba ją pokryć źródłem sterowalnym, magazynem albo energią z innego regionu.
  - id: nadwyzka
    name: Nadwyżka
    text: Produkcja większa niż pobór. Można ją zmagazynować albo ograniczyć produkcję.
  - id: magazyn
    name: Magazyn energii
    text: 'Przyjmuje nadwyżkę i oddaje ją później, ze stratami: oddaje ok. 75–80% przyjętej energii (w modelu 78%).'
  - id: godzina
    name: Oś czasu
    text: Doba od północy do północy. Przerywana linia to 19:00.
```

Tu pojawia się kluczowe pojęcie: **sterowalność (dyspozycyjność)** źródła energii.

- **Fotowoltaika i energetyka wiatrowa** są źródłami **zależnymi od pogody**. W słoneczne letnie południe panele produkują potężne ilości bardzo taniej energii, ale zimą o godzinie 19:00 nie wytwarzają jej wcale. Wiatraki mogą pracować świetnie przez tydzień, po czym podczas mroźnego wyżu atmosferycznego następuje kilkudniowa bezwietrzna cisza.
- Dlatego nowoczesny, niskoemisyjny system energetyczny nie opiera się na jednym „cudownym” źródle, lecz na mądrym połączeniu (tzw. **miksie energetycznym**):
  1. dużej ilości tanich OZE (wiatr na lądzie i morzu, fotowoltaika),
  2. **magazynów energii** (elektrowni szczytowo-pompowych, magazynów bateryjnych, magazynów ciepła, a w przyszłości wodoru),
  3. rozbudowanych sieci przesyłowych łączących odległe regiony (gdy nie wieje na południu, często wieje na morzu),
  4. **niskoemisyjnych źródeł sterowalnych**, które pracują niezależnie od pogody (hydroenergia, geotermia, energetyka jądrowa).

## Rzetelne porównanie źródeł energii

Zacznij od obrazu – te same dane co w tabeli niżej, na wspólnej osi:

```scene
model: fizyka/zrodla-energii
title: Emisja CO₂ i miks energetyczny
caption: Liczby emisji pochodzą z tabeli w lekcji (g CO₂ na 1 kWh w całym cyklu życia). W widoku „miks” suwaki ustawiają proporcje, a scena przelicza je na procenty; fotowoltaikę liczy jako 44 g/kWh (środek przedziału 40–48), wiatr jako 12 g/kWh.
height: 460
controls:
  - id: widok
    label: Widok
    type: choice
    options: [{ value: emisje, label: emisje źródeł }, { value: miks, label: miks }]
    value: emisje
  - { id: pogoda, label: Zaznacz zależne od pogody, type: toggle, value: false }
  - { id: wegiel, label: "Miks: węgiel", type: slider, min: 0, max: 100, step: 5, value: 70 }
  - { id: gaz, label: "Miks: gaz", type: slider, min: 0, max: 100, step: 5, value: 10 }
  - { id: atom, label: "Miks: atom", type: slider, min: 0, max: 100, step: 5, value: 0 }
  - { id: wiatr, label: "Miks: wiatr", type: slider, min: 0, max: 100, step: 5, value: 15 }
  - { id: slonce, label: "Miks: słońce", type: slider, min: 0, max: 100, step: 5, value: 5 }
steps:
  - title: Jedna oś dla wszystkich
    text: 'Długość paska to emisja $\text{CO}_2$ na każdą kilowatogodzinę – od wydobycia surowców po rozbiórkę. Zielone paski to źródła odnawialne, fioletowe – nieodnawialne.'
    state: { widok: emisje, wybor: '', pogoda: false }
  - title: Paliwa kopalne
    text: 'Węgiel: ok. $820\ \text{g}$, gaz: ok. $490\ \text{g}$ na $1\ \text{kWh}$. To dwa najdłuższe paski – spalanie uwalnia węgiel zamknięty pod ziemią.'
    focus: slupki
    state: { widok: emisje, wybor: wegiel, pogoda: false }
  - title: Wiatr
    text: 'Wiatr: $11\text{–}12\ \text{g/kWh}$, czyli **68–75 razy mniej** niż węgiel. Kliknij inne wiersze, żeby porównać je z węglem.'
    state: { widok: emisje, wybor: wiatr }
  - title: Atom – nieodnawialny, ale niskoemisyjny
    text: 'Energetyka jądrowa (fioletowa, bo uran się nie odnawia) ma emisję ok. $12\ \text{g/kWh}$ – tak niską jak wiatr. Typ źródła i jego emisja to dwie różne cechy.'
    state: { widok: emisje, wybor: atom }
  - title: Haczyk – pogoda
    text: 'Dwa źródła o najniższych emisjach wśród OZE, słońce i wiatr, zależą od pogody – mają niską sterowalność. Sam pasek emisji nie mówi wszystkiego.'
    focus: pogoda
    state: { widok: emisje, wybor: '', pogoda: true }
  - title: Miks z przewagą węgla
    text: 'Widok „miks”: 70% węgla, 10% gazu, 15% wiatru, 5% słońca. Średnia emisja to ok. $627\ \text{g/kWh}$, więc mieszkanie z zadania ($1000\ \text{kWh}$) odpowiada za ok. $627\ \text{kg CO}_2$. Węgiel daje aż 92% tej emisji.'
    focus: licznik
    state: { widok: miks, wegiel: 70, gaz: 10, atom: 0, wiatr: 15, slonce: 5 }
  - title: Więcej słońca i wiatru
    text: '20% węgla, 10% gazu, 40% wiatru, 30% słońca: średnio ok. $231\ \text{g/kWh}$. Węgiel to już tylko 20% produkcji, ale wciąż 71% emisji. Za to aż 70% energii zależy od pogody.'
    focus: udzialy-emisji
    state: { widok: miks, wegiel: 20, gaz: 10, atom: 0, wiatr: 40, slonce: 30 }
  - title: Bez węgla, z atomem
    text: '10% gazu, 30% atomu, 40% wiatru, 20% słońca: ok. $66\ \text{g/kWh}$, czyli ok. $66\ \text{kg CO}_2$ dla mieszkania. Teraz to 10% gazu daje trzy czwarte emisji. Ustaw własny miks suwakami.'
    state: { widok: miks, wegiel: 0, gaz: 10, atom: 30, wiatr: 40, slonce: 20 }
parts:
  - id: typy
    name: Typ źródła
    text: 'Zielony – odnawialne (słońce, wiatr, woda, geotermia, biomasa). Fioletowy – nieodnawialne (węgiel, gaz, uran).'
  - id: slupki
    name: Emisja w cyklu życia
    text: 'Gramy $\text{CO}_2$ na $1\ \text{kWh}$ energii. Jaśniejsza końcówka paska to przedział z tabeli (np. fotowoltaika 40–48).'
  - id: os
    name: Oś emisji
    text: Od 0 do 900 g CO₂ na kilowatogodzinę – jedna skala dla wszystkich źródeł.
  - id: porownanie
    name: Porównanie z węglem
    text: Ile razy mniej CO₂ niż węgiel wytwarza wybrane źródło na każdą kilowatogodzinę.
  - id: pogoda
    name: Zależne od pogody
    text: Fotowoltaika i wiatr – sterowalność niska. Potrzebują magazynów i źródeł sterowalnych.
  - id: udzialy
    name: Udział w produkcji
    text: Jaką część energii daje każde źródło. Suwaki ustawiają proporcje, scena przelicza je na procenty.
  - id: udzialy-emisji
    name: Udział w emisji
    text: Jaką część CO₂ całego miksu daje każde źródło. Mały udział węgla w produkcji może oznaczać duży udział w emisji.
  - id: emisja-miksu
    name: Średnia emisja miksu
    text: 'Średnia ważona: suma (udział źródła × jego emisja). Kreski na osi: sam wiatr (12) i sam węgiel (820).'
  - id: licznik
    name: Licznik dla mieszkania
    text: 'Emisja dla 1000 kWh, jak w zadaniu 1: średnia emisja w g/kWh × 1000 kWh, zamieniona na kilogramy.'
  - id: zalezne
    name: Zależne od pogody
    text: Jaka część energii miksu pochodzi ze słońca i wiatru. Im większa, tym więcej magazynów i źródeł sterowalnych potrzeba.
```

W poniższej tabeli zestawiono orientacyjne, uśrednione dane naukowe (m.in. z raportów Międzyrządowego Zespołu ds. Zmian Klimatu – IPCC) dotyczące najważniejszych źródeł energii elektrycznej:

| Źródło energii | Typ | Emisja w cyklu życia (ok. $\text{g CO}_2\text{/kWh}$) | Sterowalność | Główne zalety i ograniczenia |
| --- | --- | --- | --- | --- |
| **Węgiel kamienny i brunatny** | Nieodnawialne (kopalne) | ok. $820$ | Wysoka | Stabilna praca; najwyższe emisje $\text{CO}_2$, smog i pyły PM2,5, duże szkody górnicze |
| **Gaz ziemny** | Nieodnawialne (kopalne) | ok. $490$ | Bardzo wysoka | Szybko reaguje na zmiany poboru; wciąż paliwo kopalne o wysokich emisjach $\text{CO}_2$ i metanu |
| **Biomasa** | Odnawialne | ok. $230$ (zależnie od źródła) | Wysoka | Sterowalna; przy nieodpowiedzialnej wycince lasów i spalaniu w słabych piecach szkodzi klimatowi i jakości powietrza |
| **Fotowoltaika (PV)** | Odnawialne | ok. $40\text{–}48$ | Niska (zależna od pory dnia i pogody) | Bardzo tani prąd, łatwy montaż na dachach; brak produkcji w nocy i niska zimą, wymaga sporej powierzchni przy dużych farmach |
| **Geotermia** | Odnawialne | ok. $38$ | Bardzo wysoka | Praca ciągła $24/7$ niezależnie od pogody; ograniczona do obszarów o sprzyjającej budowie geologicznej |
| **Hydroenergia** | Odnawialne | ok. $24$ | Wysoka | Bardzo stabilna, świetna do magazynowania energii; zapory silnie ingerują w ekosystemy rzek, zależna od warunków geograficznych |
| **Energetyka wiatrowa** | Odnawialne | ok. $11\text{–}12$ | Niska (zależna od wiatru) | Jedne z najniższych emisji i kosztów prądu (zwłaszcza na morzu); zmienna produkcja, wpływ na krajobraz i wymagany recykling łopat |
| **Energetyka jądrowa** | Nieodnawialne | ok. $12$ | Bardzo wysoka | Stabilna praca niezależna od pogody, bardzo mała zajętość terenu, ultraniskie emisje; wysokie koszty i długi czas budowy, gospodarka odpadami |

```callout
kind: ciekawostka
title: Elektrownia szczytowo-pompowa – gigantyczna „bateria wodna”
text: 'Jak zmagazynować energię elektryczną w skali całego kraju? Jednym z najstarszych i najskuteczniejszych rozwiązań jest **elektrownia szczytowo-pompowa** (w Polsce m.in. Żarnowiec czy Porąbka-Żar). Gdy w słoneczne południe prądu z OZE jest za dużo, ogromne pompy wtłaczają wodę z dolnego zbiornika do górnego, zamieniając energię elektryczną w **energię potencjalną grawitacji**. Wieczorem, gdy zapotrzebowanie rośnie, woda spływa z powrotem w dół przez turbiny i oddaje zmagazynowany prąd do sieci ze sprawnością około $75\text{–}80\%$.'
```

## Sprawdzamy popularne mity klimatyczno-energetyczne

W mediach i internecie krąży wiele uproszczeń na temat klimatu i energetyki. Zastosujmy podejście naukowe – sprawdźmy cztery najpopularniejsze tezy w świetle pomiarów i fizyki.

```steps
title: Cztery obiegowe tezy pod lupą nauki
steps:
  - icon: ☀️
    title: 'Mit 1: „Wyprodukowanie panelu PV lub wiatraka zużywa więcej energii, niż one kiedykolwiek wytworzą”'
    text: '**Dane mówią co innego:** tzw. czas zwrotu energetycznego nowoczesnego panelu fotowoltaicznego w klimacie Polski wynosi około **1–2 lat**, a turbiny wiatrowej często **poniżej jednego roku**. Tymczasem panele i turbiny pracują przez $20\text{–}30$ lat, produkując wielokrotnie więcej energii, niż pochłonęła ich produkcja.'
  - icon: 🌍
    title: 'Mit 2: „Klimat zmieniał się naturalnie w przeszłości, więc obecne ocieplenie też musi być naturalne”'
    text: '**Dane mówią co innego:** naturalne zmiany (np. cykle orbity Ziemi) trwały tysiące lat. Pomiary satelitarne dowodzą, że aktywność Słońca w ostatnich 50 latach nie rosła, a analiza izotopów węgla w atmosferycznym $\text{CO}_2$ jednoznacznie potwierdza, że gwałtowny przyrost dwutlenku węgla pochodzi ze spalania paliw kopalnych.'
  - icon: ⚡
    title: 'Mit 3: „Wystarczy postawić same panele i wiatraki, bez innych źródeł i magazynów”'
    text: '**Fizyka sieci mówi co innego:** OZE są fundamentem taniej i czystej energii, ale w bezwietrzny zimowy wieczór same nie pokryją zapotrzebowania kraju. Bez magazynów energii, połączeń transgranicznych oraz stabilnych źródeł niskoemisyjnych (np. atomu, wody lub geotermii) sieć nie utrzyma ciągłości dostaw.'
  - icon: 🏠
    title: 'Mit 4: „Oszczędzanie energii i termomodernizacja nie mają znaczenia w skali globalnej”'
    text: '**Bilans mówi co innego:** najczystsza i najtańsza kilowatogodzina to ta, której w ogóle nie trzeba wytworzyć. Ocieplanie budynków, pompy ciepła, sprawny transport publiczny i ograniczanie marnotrawstwa energii zmniejszają obciążenie całego systemu energetycznego i obniżają koszty transformacji.'
done: Mity zweryfikowane danymi!
```

```callout
kind: uwaga
title: Biomasa – odnawialna nie zawsze znaczy idealnie czysta
text: 'Spalanie drewna czy pelletu zalicza się do OZE, bo nowe drzewa potrafią pochłonąć węgiel z powietrza. Jeśli jednak spala się stare lasy szybciej, niż odrastają nowe, albo pali się mokre drewno w przestarzałych piecach domowych, w powietrzu pojawiają się groźne dla zdrowia **pyły zawieszone** (smog), a klimat wcale na tym nie zyskuje.'
```

## Poćwicz analizę danych i wnioskowanie

```match
title: Dopasuj źródło energii do jego najważniejszej cechy
pairs:
  - { left: 'Węgiel kamienny', right: 'Wysoka sterowalność, ale najwyższe emisje CO₂ i zanieczyszczenie powietrza' }
  - { left: 'Energetyka wiatrowa', right: 'Ultraniskie emisje w cyklu życia, lecz produkcja zależy od warunków pogodowych' }
  - { left: 'Geotermia', right: 'Odnawialne źródło sterowalne 24/7, ale ograniczone do wybranych miejsc na Ziemi' }
  - { left: 'Energetyka jądrowa', right: 'Nieodnawialne, ale niskoemisyjne i bardzo stabilne źródło wymagające mało terenu' }
  - { left: 'Elektrownia szczytowo-pompowa', right: 'Magazynuje nadwyżki energii elektrycznej jako energię potencjalną wody' }
```

```reveal
title: 'Zadanie 1: Ile dwutlenku węgla oszczędza wiatr w porównaniu z węglem?'
prompt: 'Małe mieszkanie zużywa przez pół roku $1000\ \text{kWh}$ energii elektrycznej. Korzystając z danych z tabeli (węgiel: ok. $820\ \text{g CO}_2\text{/kWh}$, wiatr: ok. $12\ \text{g CO}_2\text{/kWh}$), oblicz masę wyemitowanego $\text{CO}_2$ w obu przypadkach i podaj różnicę w kilogramach.'
hint: 'Pomnóż liczbę kilowatogodzin przez emisję na $1\ \text{kWh}$, a potem zamień gramy na kilogramy ($1\ \text{kg} = 1000\ \text{g}$).'
intro: 'Dane: zużycie energii $E = 1000\ \text{kWh}$; emisja w całym cyklu życia – węgiel ok. $820\ \text{g CO}_2$, wiatr ok. $12\ \text{g CO}_2$ na każdą kilowatogodzinę. Szukane: masa wyemitowanego $\text{CO}_2$ w obu przypadkach i różnica w kilogramach.'
idea: 'Wskaźnik emisji mówi, ile gramów $\text{CO}_2$ przypada na każdą wyprodukowaną kilowatogodzinę. Na $1000\ \text{kWh}$ przypada więc $1000$ razy więcej – mnożymy zużycie przez wskaźnik, a gramy zamieniamy na kilogramy.'
parts:
  - label: 'a) prąd z elektrowni węglowej'
    steps:
      - eq: 'm_{\text{węgiel}} = 1000\ \text{kWh} \cdot 820\ \frac{\text{g CO}_2}{\text{kWh}} = 820\,000\ \text{g CO}_2'
        op: 'Zamieniamy gramy na kilogramy – dzielimy przez $1000$'
        why: 'Kilowatogodziny skracają się z mianownikiem wskaźnika i zostają gramy. Kilogram to tysiąc gramów, więc kilogramów jest $1000$ razy mniej.'
    final: 'm_{\text{węgiel}} = 820\ \text{kg CO}_2'
  - label: 'b) prąd z elektrowni wiatrowej'
    steps:
      - eq: 'm_{\text{wiatr}} = 1000\ \text{kWh} \cdot 12\ \frac{\text{g CO}_2}{\text{kWh}} = 12\,000\ \text{g CO}_2'
        op: 'Zamieniamy na kilogramy'
        why: 'Wiatrak nie spala paliwa – te $12\ \text{g}$ na kilowatogodzinę to emisja przy wytwarzaniu stali i innych materiałów oraz przy transporcie, rozłożona na całe życie elektrowni.'
    final: 'm_{\text{wiatr}} = 12\ \text{kg CO}_2'
  - label: 'c) różnica emisji'
    task: '\Delta m = m_{\text{węgiel}} - m_{\text{wiatr}}'
    steps:
      - eq: '\Delta m = 820\ \text{kg CO}_2 - 12\ \text{kg CO}_2'
        op: 'Odejmujemy'
        why: 'Obie masy są już w kilogramach, więc można je odjąć. Różnica mówi, ilu kilogramów $\text{CO}_2$ unikamy, biorąc prąd z wiatru zamiast z węgla.'
    final: '\Delta m = 808\ \text{kg CO}_2'
  - label: 'Ile razy mniej?'
    steps:
      - eq: '\frac{m_{\text{węgiel}}}{m_{\text{wiatr}}} = \frac{820\ \text{kg}}{12\ \text{kg}}'
        op: 'Dzielimy; kilogramy się skracają'
        why: 'Różnica mówi „o ile”, a iloraz – „ile razy”. Wynik jest liczbą bez jednostki.'
    final: '\frac{m_{\text{węgiel}}}{m_{\text{wiatr}}} \approx 68{,}3'
result: 'Elektrownia węglowa odpowiada za **$820\ \text{kg CO}_2$**, a wiatrowa za **$12\ \text{kg CO}_2$**. Różnica wynosi aż **$808\ \text{kg CO}_2$** – prąd z wiatru powoduje w całym cyklu życia ponad $68$ razy mniejszą emisję dwutlenku węgla!'
```

```reveal
title: 'Zadanie 2: Zagadka zerowych i bardzo wysokich cen prądu na giełdzie'
prompt: 'W nowoczesnych systemach z dużym udziałem fotowoltaiki i wiatru zdarza się, że w słoneczne, wietrzne niedzielne południe latem hurtowa cena energii elektrycznej spada do zera, podczas gdy w mroźny, bezwietrzny zimowy wieczór gwałtownie rośnie. Wyjaśnij to zjawisko na podstawie fizyki sieci elektroenergetycznej.'
hint: 'Pomyśl o równowadze między chwilową produkcją energii a zapotrzebowaniem odbiorców w obu tych porach.'
answer: 'W słoneczne niedzielne południe fabryki i biura zużywają mało prądu, a panele fotowoltaiczne i turbiny wiatrowe pracują z pełną mocą – pojawia się ogromna nadwyżka energii, której nie ma gdzie zużyć ani zmagazynować w całości, więc cena spada nawet do zera (by zachęcić do ładowania magazynów lub ograniczenia produkcji). Z kolei w bezwietrzny zimowy wieczór zapotrzebowanie na światło i ogrzewanie jest maksymalne, podczas gdy fotowoltaika nie działa, a wiatraki stoją – sieć musi uruchomić drogie, sterowalne elektrownie rezerwowe.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Dlaczego spalanie paliw kopalnych podnosi średnią temperaturę na Ziemi, mimo że węgiel naturalnie krąży w biosferze?
    options:
      - text: Ponieważ w krótkim czasie uwalnia do atmosfery ogromne ilości węgla uwięzionego pod ziemią przez miliony lat, co zwiększa stężenie CO₂ i zaburza równowagę radiacyjną planety.
        correct: true
      - text: Ponieważ ciepło z samych pieców i silników samochodowych bezpośrednio ogrzewa całą atmosferę Ziemi.
        feedback: Samo ciepło ze spalania jest ułamkiem procenta efektu – kluczowe jest zatrzymywanie podczerwieni przez dodatkowy CO₂ w atmosferze.
      - text: Ponieważ spalanie węgla powoduje, że Słońce zaczyna świecić mocniej.
        feedback: Skład ziemskiej atmosfery nie ma żadnego wpływu na promieniowanie wysyłane przez Słońce.
  - question: Które ze źródeł energii jest jednocześnie NIEODNAWIALNE i NISKOEMISYJNE w całym cyklu życia?
    options:
      - text: energetyka jądrowa
        correct: true
      - text: gaz ziemny
        feedback: Gaz ziemny jest paliwem kopalnym – emituje mniej CO₂ niż węgiel, ale wciąż ok. 490 g/kWh, więc nie jest niskoemisyjny.
      - text: energetyka wiatrowa
        feedback: Energetyka wiatrowa jest niskoemisyjna, ale należy do źródeł odnawialnych (OZE), a nie nieodnawialnych.
  - question: Czym jest sterowalność (dyspozycyjność) źródła energii?
    options:
      - text: Zdolnością elektrowni do wytwarzania prądu dokładnie wtedy, gdy zapotrzebowanie w sieci tego wymaga, niezależnie od pogody.
        correct: true
      - text: Możliwością ręcznego obracania paneli słonecznych w stronę chmur.
        feedback: Obracanie panelu nie sprawi, że wytworzy on prąd po zachodzie słońca – sterowalność dotyczy niezawodnej regulacji mocy na żądanie.
      - text: Kosztem wybudowania jednej turbiny wiatrowej.
        feedback: Sterowalność to cecha techniczna pracy źródła w systemie energetycznym, a nie cena jego budowy.
  - question: Jaką rolę w nowoczesnej sieci z dużym udziałem słońca i wiatru pełnią elektrownie szczytowo-pompowe oraz magazyny bateryjne?
    options:
      - text: Gromadzą nadwyżki taniej energii w czasie jej nadprodukcji i oddają ją do sieci wtedy, gdy spada generacja z OZE lub rośnie pobór.
        correct: true
      - text: Wytwarzają dodatkową energię z niczego, łamiąc zasadę zachowania energii.
        feedback: Magazyny nie produkują nowej energii – zamieniają ją na inną formę (np. potencjalną lub chemiczną) z pewnymi stratami, by przechować ją w czasie.
      - text: Zastępują przewody wysokiego napięcia między miastami.
        feedback: Magazyny wspierają sieć i pomagają ją bilansować, ale nadal potrzebne są linie przesyłowe.
  - question: Które stwierdzenia są prawdziwe w świetle współczesnych danych naukowych?
    multiple: true
    options:
      - { text: 'Panel fotowoltaiczny produkuje w trakcie swojej pracy wielokrotnie więcej energii, niż zużyto na jego wytworzenie.', correct: true }
      - { text: 'Porównując źródła energii, warto analizować emisję CO₂ w całym cyklu życia, a nie tylko podczas samej pracy urządzenia.', correct: true }
      - { text: 'Stabilny, niskoemisyjny system energetyczny wymaga połączenia OZE z magazynami energii, sieciami i źródłami sterowalnymi.', correct: true }
      - { text: 'Wszystkie odnawialne źródła energii działają z taką samą, stałą mocą przez całą dobę.' }
    explanation: Wiatr i słońce są zmienne w czasie, w przeciwieństwie do sterowalnych OZE (geotermii, części hydroenergii). Pozostałe trzy zdania są w pełni zgodne z danymi fizycznymi i energetycznymi.
```

## Podsumowanie

- Spalanie **paliw kopalnych** uwalnia w skali dziesięcioleci węgiel uwięziony pod ziemią przez miliony lat, zwiększa stężenie $\text{CO}_2$ i przesuwa bilans radiacyjny Ziemi ku wyższym temperaturom.
- **Odnawialne źródła energii** (wiatr, słońce, woda, geotermia, biomasa) oraz nieodnawialna **energetyka jądrowa** emitują w całym cyklu życia wielokrotnie mniej $\text{CO}_2$ na każdą kilowatogodzinę niż węgiel czy gaz.
- Ponieważ produkcja prądu w sieci musi w każdej sekundzie równoważyć pobór, zmienne OZE (fotowoltaika i wiatr) wymagają współpracy z **magazynami energii**, silnymi sieciami przesyłowymi oraz **niskoemisyjnymi źródłami sterowalnymi**.
- Rzetelna ocena źródeł energii zawsze uwzględnia wiele kryteriów naraz: emisje w cyklu życia, sterowalność, koszt, zajmowaną powierzchnię i wpływ na środowisko oraz zdrowie ludzi.
- Popularne mity klimatyczno-energetyczne można łatwo zweryfikować dzięki fizyce i pomiarom – między innymi poprzez czas zwrotu energetycznego OZE oraz analizę bilansu energetycznego planety.
