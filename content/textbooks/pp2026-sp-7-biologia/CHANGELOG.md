# Biologia, klasa VII (PP 2026) – `pp2026-sp-7-biologia`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.6.0] – 2026-12-16

### Dodano
- Wykres pomiarów glukozy z porą posiłku i treningu w sprawdzianie z homeostazy.
- Cztery pola widzenia mikroskopu w sprawdzianie z tkanek. Nazwy tkanek pojawiają się po odsłonięciu rozwiązania.

## [0.5.0] – 2026-11-29

### Dodano
- „Krew – tkanka, która płynie”: nowy rysunek z cząstek „Krwinki w trzech wymiarach” (scena `biologia/krwinki-z-czastek`) – krwinka czerwona jako dwuwklęsły krążek, ta sama krwinka w przekroju, krwinka biała z płatowatym jądrem i wszystkie trzy elementy krwi w prawdziwej skali rozmiarów.

## [0.4.0] – 2026-11-29

### Dodano
- „Tkanka nerwowa – przewody sygnałów”: nowy rysunek z cząstek (scena `biologia/neuron-z-czastek`) – cały neuron, dendryty i akson z osłonką; światełka pokazują kierunek impulsu.

## [0.3.1] – 2026-11-29

### Poprawiono

- **Błędy merytoryczne:** sacharoza nie jest już węglowodanem prostym, tylko dwucukrem (`skladniki-pokarmu` – tekst, tabela i opis w scenie); masa mikrobioty jelitowej dorosłego człowieka to ok. 200 g, a nie 1–1,5 kg (`trawienie-i-wchlanianie`); definicja cytoplazmy bez sprzeczności z jądrem jako organellum (`komorka-czlowieka`); uszkodzenie DNA przez UV staje się mutacją dopiero wtedy, gdy komórka go nie naprawi (`homeostaza-i-skora`, `profilaktyka`).
- **Scena trawienia** (`trawienie-i-wchlanianie`): sok trzustkowy zaczyna też rozkładać tłuszcze; witaminy A, D, E i K wchłaniają się razem z tłuszczami do limfy, a nie „prosto do krwi” (krok sceny i ramka).
- **Kody wymagań i żargon podstawy usunięte z tekstu dla ucznia** – 18 miejsc w 4 lekcjach: tytuły zadań i testów w `sprawdzian-komorka` i `sprawdzian-tkanki`, kroki przewodnika w `powtorka-pokarm-tlen-ruch`, pytanie o „witaminy z podstawy programowej” w `skladniki-pokarmu`. Kody zostały we frontmatterze.
- **Zwroty do ucznia neutralne płciowo** – „sam” → „samodzielnie” (`powtorka-pokarm-tlen-ruch`, `powtorka-tkanki`, `stres-i-przyroda`).
- Drobne: „Dwie witaminy, których łatwo mieć za mało” (`skladniki-pokarmu`).
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 4 lekcje.

## [0.3.0] – 2026-11-29

### Dodano

- **Sceny interaktywne w lekcjach rozdziałów 2–6** (wszystkie SVG, bez three.js; każda z przewodnikiem krok po kroku i trybem „Odkrywaj”):
  - **Tkanki, narządy, układy:** `biologia/mikroskop-tkanek` – wirtualny mikroskop z 12 preparatami (obiektywy 4×/10×/40×, ostrość, trzy barwniki, tryb „rozpoznaj preparat”) w sześciu lekcjach o tkankach; `biologia/mapa-narzadow` (przód, tył, warstwy, praca układów przy wysiłku); `biologia/gamety` w lekcji o komórkach macierzystych i rozrodczych.
  - **Pokarm, tlen i ruch:** `biologia/talerz-skladnikow`, `biologia/podroz-kesa` (droga pokarmu, „nożyczki” enzymów, kosmek), `biologia/mechanika-oddechu` (przepona, żebra, ciśnienie w płucach, wymiana gazowa w pęcherzyku), `biologia/serce-pompa` (fazy cyklu, zastawki, obieg mały i duży), `biologia/oddychanie-komorkowe`, `biologia/kosc-laboratorium` (szkielet, kręgosłup, kość długa, kości po occie i wyprażeniu, wzrost kości), `biologia/ramie-miesnie` (staw, biceps i triceps, mięśnie jako źródło ciepła), `biologia/tetno-po-wysilku` (pomiar tętna i oddechów, wykres wyników); `transport-we-krwi` z nowymi przewodnikami.
  - **Sterowanie i zmysły:** `biologia/mozgowie` (budowa układu nerwowego, kierunek impulsów, części mózgowia, ośrodki odruchów), `biologia/rytm-dobowy` (melatonina i światło ekranu przed snem), `biologia/oko-przekroj` (bieg promieni, akomodacja, czopki i pręciki, wady wzroku i okulary), `biologia/ucho-przekroj` (droga dźwięku, ślimak, komórki rzęsate i hałas, kanał półkolisty), `biologia/zmysly-razem` (równowaga z zamkniętymi oczami, smak przy zatkanym nosie).
  - **Homeostaza:** `biologia/skora-termostat` (przekrój skóry i termoregulacja, UV i krem z filtrem, bilans wodny, zasada ABCDE), `biologia/dotyk-dwa-punkty` (cyrkiel na skórze, pola receptorów), `biologia/nefron`, `biologia/insulina-glukagon` (posiłek, głód, trening, insulinooporność), `biologia/gruczoly-dokrewne` (hormon i receptor – klucz i zamek); `sprzezenie-zwrotne` z nowym przewodnikiem.
  - **Rozmnażanie, dojrzewanie i zdrowie:** `biologia/dojrzewanie-os`, `biologia/uklad-rozrodczy`, `biologia/gamety` (gamety w prawdziwej skali, 23 + 23 = 46, bariera łożyskowa, cykl miesiączkowy), `biologia/wymiary-zdrowia`, `biologia/drogi-zakazenia`, `biologia/gaz-i-hamulec` (autonomiczny układ nerwowy, substancje), `biologia/sygnaly-ostrzegawcze`; sceny odporności z liceum (m.in. `odpornosc-populacyjna`) z przewodnikami dla klasy VII.
  - **Powtórki i projekt:** istniejące sceny z przewodnikami „przypomnij → sprawdź”, które nie zdradzają odpowiedzi do zadań z tej samej lekcji – `mikroskop-tkanek` w trybie „rozpoznaj”, `transport-we-krwi`, `luk-odruchowy`, `skora-termostat` i `insulina-glukagon` (dwie pętle homeostazy), `wymiary-zdrowia` w projekcie prozdrowotnym.
- Sceny ma teraz 56 z 62 jednostek; bez sceny zostają tylko sprawdziany.

### Zmieniono

- *Nerki i wydalanie*: poprawiony błąd rachunkowy – przy 180 l moczu na dobę organizm wyschnąłby „w ciągu kilku godzin”, a nie „w kilka minut”.

## [0.2.0] – 2026-11-28

### Dodano

- **Domknięcie całego podręcznika biologii dla klasy VII (62/62 lekcji, 100%)** – dopisano wszystkie 54 brakujące jednostki (status `szkic`), nie modyfikując ośmiu istniejących lekcji rozdziału 1:
  - **Komórka – cegiełka życia (+1 jednostka → 9/9):** *Sprawdzian: komórka*.
  - **Tkanki, narządy, układy (11 jednostek):** nabłonek, tkanki mięśniowe, kość/chrząstka/tłuszcz, krew, tkanka nerwowa, laboratorium rozpoznawania tkanek pod mikroskopem, mapa 13 narządów człowieka, komórki macierzyste i rozrodcze, organizm jako całość, powtórka i sprawdzian.
  - **Pokarm, tlen i ruch (12 jednostek):** składniki pokarmu i etykiety napojów, droga pokarmu, trawienie, wchłanianie i mikrobiota jelitowa, układ oddechowy, serce i naczynia, droga tlenu i oddychanie komórkowe, laboratorium wysiłku, tętna i oddechu, szkielet, mięśnie i stawy, weryfikacja mitów o jedzeniu i ruchu, powtórka i sprawdzian.
  - **Sterowanie i zmysły (9 jednostek):** układ nerwowy, mózg/móżdżek/pień/rdzeń, odruchy, oko, ucho, laboratorium współpracy zmysłów (wzrok + równowaga, smak + węch), światło, ekrany i sen (z 7-dniowym planem obserwacji czasu ekranowego), powtórka i sprawdzian.
  - **Homeostaza – sztuka równowagi (8 jednostek):** homeostaza i skóra, laboratorium czułości dotyku, nerki i wydalanie, hormony, insulina i glukagon (oraz profilaktyka cukrzycy typu 2), termoregulacja i gospodarka wodna, powtórka i sprawdzian.
  - **Rozmnażanie, dojrzewanie i zdrowie (13 jednostek):** narządy rozrodcze i hormony płciowe, dojrzewanie i higiena, cykl miesiączkowy, zapłodnienie i ciąża, definicja zdrowia WHO i wyzwania młodzieży, 5 dróg zakażenia i profilaktyka STI, epidemie i szczepienia, profilaktyka (UV i wczesna diagnostyka), zaburzenia odżywiania i mądre wsparcie, substancje psychoaktywne, stres, odpoczynek i kontakt z przyrodą, projekt prozdrowotny oraz sprawdzian.

## [0.1.1] – 2026-11-27

### Zmieniono
- Skrócono i uproszczono opis podręcznika w spisie treści, aby był przyjazny dla ucznia i rodzica (szczegółowy podział godzin i wymagań pozostaje poniżej w tym pliku).
- Poprawki redakcyjne w rozdziale „Komórka”: usunięto żargon podstawy programowej z tekstu dla ucznia, poprawiono tytuł sekcji o Hooke’u („Korek pod mikroskopem”), zastąpiono wersaliki pogrubieniem, zamieniono mylące pytanie wielokrotnego wyboru z jedną odpowiedzią w powtórce na jednokrotny wybór i rozpisano listę kontrolną przed sprawdzianem punkt po punkcie.

## [0.1.0] – 2026-11-27

### Dodano
- **Plan całego roku szkolnego klasy VII**: 6 rozdziałów, **62 jednostki po 45 minut** (w tym 6 sprawdzianów, 5 powtórek, 5 laboratoriów i 1 projekt). Biologia ma w klasie VII 2 godziny tygodniowo (Dz.U. 2026 poz. 1028), czyli ok. 60–64 godziny w roku.

  | rozdział | działy podstawy | jednostki | tygodnie (2 h) |
  |---|---|---|---|
  | Komórka – cegiełka życia | 1, 2, 9 (9.1, 9.2, 9.p1.1) | 9 | ok. 4,5 |
  | Tkanki, narządy, układy | 2 | 11 | ok. 5,5 |
  | Pokarm, tlen i ruch | 3 | 12 | 6 |
  | Sterowanie i zmysły | 4 | 9 | ok. 4,5 |
  | Homeostaza – sztuka równowagi | 5 | 8 | 4 |
  | Rozmnażanie, dojrzewanie i zdrowie | 6, 7 | 13 | ok. 6,5 |

- **Podział wymagań klas VII–VIII** (podstawa 2026 nie dzieli biologii na klasy). Uzasadnienie także w `description`:
  - *w klasie VII (2 h)*: biologia człowieka – działy **2–7** w całości (z wybranymi wymaganiami do wyboru: 2.p1.1–2, 3.p1.1–5, 4.p1.1–2, 5.p1.1–3, 6.p1.1–4, 7.p1.1–7), metoda naukowa **1.1, 1.2** (na początku roku i przekrojowo w każdym laboratorium – zgodnie z warunkami realizacji), **1.p1.1** (epidemie), **1.p1.2** (Leeuwenhoek, Hooke – reszta naukowców w kl. VIII), **1.p1.3** (informacje o odżywianiu w mediach), **9.1** i **9.p1.1** (porównanie komórek – naturalnie zamyka rozdział o komórce), **9.2** w części „czynności życiowe” (samożywność, cudzożywność i fotosynteza – w kl. VIII), doświadczenia **p1.1.b** (projekt o zdrowiu) i **p1.5** (tygodniowa obserwacja czasu ekranowego – przy lekcji o śnie);
  - *w klasie VIII (1 h)*: dziedziczność i ewolucja (dział 8), różnorodność biologiczna (9.2 – fotosynteza, 9.3–9.5, 9.p1.2–5), ochrona przyrody (dział 10), ekologia (dział 11), biologia jutra (dział 12), moduł klimatyczny **1.3**, pozostała część **1.p1.2** (Linneusz, Pasteur, Mendel, Darwin, Wallace) oraz doświadczenia **p1.1.a/c, p1.2, p1.3, p1.4**.
  - Logika: klasa VII prowadzi od komórki przez tkanki i narządy do pracy całego organizmu człowieka i zdrowia. Ten materiał jest obszerny i wymaga wielu obserwacji mikroskopowych i badań (tętno, zmysły, receptory dotyku), więc dostaje więcej godzin. Klasa VIII buduje na pojęciach komórki i DNA z klasy VII.
- **Siedem lekcji i powtórka rozdziału „Komórka – cegiełka życia”** (status: szkic). Każda lekcja zaczyna od tego, co uczeń zna lub widzi, ma scenę i przewodnik krok po kroku, „Sprawdź się” i „Podsumowanie”:
  - *Jak pracuje biolog? Pytanie, hipoteza, eksperyment* – scena `biologia/eksperyment-drozdze`,
  - *Mikroskop – okno do niewidzialnego świata* – scena `biologia/mikroskop`, oś czasu odkryć,
  - *Pierwszy preparat: komórki z Twojego policzka* (laboratorium) – sceny `biologia/preparat` i `biologia/pole-widzenia`,
  - *Zajrzyj do wnętrza komórki* – scena `biologia/komorka-zwierzeca`,
  - *Wszystko, co żyje, składa się z komórek* – scena `biologia/podzial-komorki`, oś czasu teorii komórkowej,
  - *Komórki roślin, grzybów i bakterii* – scena `biologia/cztery-komorki`,
  - *Jedna komórka czy miliardy? Od komórki do organizmu* – sceny `biologia/pantofelek` (bez zmian w scenie) i `biologia/poziomy-organizacji`,
  - *Powtórka: komórka pod lupą* – mapa rozdziału, odkrywanie komórek, fiszki, ćwiczenia, quiz i zadania.
- **Osiem nowych scen** w `apps/web/src/scenes/biologia/` (+ pliki pomocnicze `cell-parts.tsx` z organellami i `body-shape.ts` z sylwetką człowieka liczoną algorytmem marching cubes):
  - `eksperyment-drozdze` – dwie kolby w kąpieli wodnej, baloniki, pęcherzyki CO₂; suwaki czasu i temperatury, „cukier także w kolbie B”,
  - `mikroskop` – 12 klikalnych części, droga światła, obracany rewolwer (4×/10×/40×), stolik przesuwany śrubami, etykieta powiększenia,
  - `preparat` – animacja przygotowania preparatu w 6 etapach (narzędzia same podjeżdżają i wracają),
  - `pole-widzenia` (SVG) – widok w okularze: realistyczne pole widzenia (4,5 / 1,8 / 0,45 mm), ostrość, barwienie, pęcherzyk powietrza jako „pułapka”,
  - `komorka-zwierzeca` – błona z białkami, cytozol w ruchu, jądro z porami i jąderkiem, mitochondria z grzebieniami, rybosomy, siateczka, aparat Golgiego; animacje uwalniania energii i transportu pęcherzyków,
  - `podzial-komorki` – mitoza i podział cytoplazmy (4 chromosomy w kolorach, wrzeciono, dwa nowe jądra, przewężenie), suwak przebiegu i odtwarzanie w pętli,
  - `cztery-komorki` – komórka zwierzęca, roślinna, drożdży i bakterii obok siebie; elementy wspólne dla wszystkich komórek (klik w „jądro” podświetla jądra wszędzie), krążące chloroplasty, pączkujące drożdże, obracająca się rzęska,
  - `poziomy-organizacji` – animowany zoom: organizm → układ krwionośny → serce → tkanka mięśniowa serca → komórka mięśnia sercowego (bijące serce, płynąca krew).

### Wątpliwości merytoryczne (do recenzji)
- **Podział VII/VIII** to propozycja zespołu. Klasa VIII ma tylko 1 h tygodniowo, a zostaje w niej ok. 19 wymagań obowiązkowych (działy 8–12) – do sprawdzenia, czy nie przenieść np. 9.2 w całości albo części ekologii do klasy VII.
- **Mitochondria, rybosomy, siateczka śródplazmatyczna i aparat Golgiego** nie są wymienione w 2.1 (tylko błona, jądro, cytozol). Pokazujemy je, bo 3.2 wymaga „miejsca uwolnienia energii w procesie oddychania komórkowego”, a 9.1 – porównania komórek. Do decyzji, czy siateczkę i aparat Golgiego zostawić w lekcji podstawowej.
- **Terminologia**: używamy „cytozol” (jak w podstawie) i wyjaśniamy różnicę z „cytoplazmą”. W lekcji o podziale komórki unikamy określenia „komórka macierzysta” (mówimy „komórka, która się dzieli” i „komórki potomne”), bo w rozdziale 2 „komórki macierzyste” oznaczają komórki macierzyste w sensie 2.p1.1.
- **Ściana komórkowa grzybów** – piszemy „zawiera chitynę” (u drożdży chityny jest niewiele, główny składnik ściany to inne wielocukry). Bakterie – „mureina”; do decyzji, czy w kl. VII w ogóle podawać tę nazwę.
- **Wodniczki tętniące pantofelka** – opisane jako usuwające nadmiar wody „i część zbędnych substancji”. Główną rolą jest osmoregulacja; amoniak w dużej części dyfunduje przez błonę.
- **Doświadczenie z drożdżami** – tempo w modelu jest umowne (pełne nadmuchanie po ok. 20 min w 30–40 °C, brak gazu powyżej ok. 55 °C). Tabela wyników w lekcji jest oznaczona jako przykładowa.
- **Pole widzenia** liczone dla okularu 10× o numerze pola 18 mm (4,5 / 1,8 / 0,45 mm). Przy innych okularach liczby będą inne.
- **Pobieranie nabłonka z policzka** – w lekcji są zasady higieny (każdy pobiera materiał od siebie, jednorazowy patyczek). Do potwierdzenia ze szkolnym regulaminem pracowni; alternatywą są preparaty trwałe.
- **Daty historyczne** do sprawdzenia przy recenzji: pierwsze mikroskopy złożone ok. 1590 (przypisanie Janssenom niepewne – tak zaznaczono w tekście), Hooke 1665, Leeuwenhoek 1674/1676, Brown 1831, Schleiden 1838, Schwann 1839, Virchow 1855, mikroskop elektronowy 1931.
- **Liczby przybliżone**: ok. 30 bilionów komórek w ciele człowieka, komórki 10–30 µm, mikroskop Leeuwenhoeka do ok. 270×.
- **Model serca** w scenie `poziomy-organizacji` jest uproszczony (bez zastawek i ścian wewnętrznych); kolory naczyń umowne – w lekcji zaznaczono, że krew w żyłach nie jest niebieska.

### Do zrobienia
- Lekcje rozdziałów 2–6 (status: plan) i sprawdzian `sprawdzian-komorka`.
- Recenzja nauczycielska lekcji rozdziału 1 (status: szkic).
- Sceny do kolejnych rozdziałów: tkanki człowieka (z podglądem mikroskopowym), układ pokarmowy, oddechowy, serce z zastawkami, oko, ucho, skóra.
