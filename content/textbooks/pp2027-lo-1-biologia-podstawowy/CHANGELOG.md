# Biologia – pp2027-lo-1-biologia-podstawowy

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

## [0.7.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 2 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę lub prawo, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia; dane i szukane na początku zadania, jednostki w każdym wierszu. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (17 → 9). Rachunki i wyniki bez zmian (przeliczone automatycznie).

## [0.7.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 2 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.6.1] – 2026-11-29

### Poprawiono

- **Oporność, nie odporność** bakterii na antybiotyk – 4 miejsca w `lekoopornosc-bakterii` (krok sceny, zadanie na kolejność etapów, dwie odpowiedzi w teście).
- `t-vi-1`: ostrzeżenie o niepokojących objawach miesiączki rozbite z jednego 57-wyrazowego zdania na dwa krótsze.
- Językowe: „zmienność … bierze się z losowych mutacji” i bez wiszącego dwukropka przed tabelą (`gatunek-i-dobor-naturalny`); synapsa to miejsce, w którym sygnał przechodzi z komórki na komórkę, a nie „miejsce styku” niestykających się neuronów (`synapsa-uklad-nagrody-hormony`).
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 3 lekcje.

## [0.6.0] – 2026-11-28

### Dodano

- **Sceny interaktywne w 12 nowych lekcjach** – scenę ma każda z 15 lekcji. Teksty lekcji zostały bez zmian – doszły bloki `scene` i pojedyncze zdania-pomosty. Modele są uproszczone, a założenia nazwane w podpisach scen.
  - *Ewolucja i ekologia:* `tempo-zmian-klimatu`, `wzrost-populacji` (staw z rzęsą, krzywa J i S), `siec-pokarmowa` (kaskada troficzna, łańcuch a sieć, piramida energii), `porosty-i-miasto` (skala porostowa, szkolne podwórko).
  - *Regulacja i transport:* `luk-odruchowy` (wyścig dwóch impulsów ze stoperem), `transport-we-krwi` (dwa obiegi, limfa, wysiłek).
  - *Odporność:* `bariery-ochronne`, `odpowiedz-immunologiczna` (pierwsze zakażenie, szczepionka, surowica), `odpornosc-populacyjna` (próg 1 − 1/R₀), `alergia-i-autoagresja`.
  - *Rozmnażanie:* `cykl-menstruacyjny` (cztery zsynchronizowane pasma, długość cyklu), `ciaza-i-lozysko` (oś 40 tygodni, bariera łożyskowa), `skutecznosc-metod`.

### Poprawiono

- „Struktura troficzna”: w przewodniku o wydrach ikona przy jeżowcach nie przedstawia już jeża.

## [0.5.0] – 2026-11-28

### Dodano

- **Domknięcie całego roku bazowego (klasa I LO, 15/15 lekcji, 100%)** – dopisano wszystkie 12 brakujących lekcji (status `szkic`), każdą z intuicyjnym wyjaśnieniem mechanizmów biologicznych, tabelami porównawczymi, zadaniami problemowymi i sprawdzianem wiedzy:
  1. *Kryzys klimatyczny a tempo wymierania gatunków* (I.5) – dlaczego tempo zmian wyprzedza ewolucję i przemieszczanie się siedlisk,
  2. *Łuk odruchowy i odruchy w codziennych czynnościach* (IV.3) – 5 elementów łuku odruchowego, rola rdzenia kręgowego i porównanie odruchów bezwarunkowych oraz warunkowych,
  3. *Transport gazów i substancji we krwi oraz limfie* (IV.5) – współdziałanie ruchów oddechowych, podwójnej pompy serca, krwi i układu limfatycznego,
  4. *Model wzrostu wykładniczego populacji* (II.1) – krzywa J bez oporu środowiska, zagadka stawu z rzęsą wodną i zderzenie z pojemnością środowiska,
  5. *Struktura troficzna i stabilność ekosystemu* (II.2) – poziomy troficzne, sieci pokarmowe, reguła 10%, gatunki kluczowe i kaskady troficzne,
  6. *Wpływ człowieka na ekosystemy, gatunki wskaźnikowe i zrównoważony rozwój* (II.3, II.4, II.5) – ekosystemy naturalne, półnaturalne i antropogeniczne, skala porostowa i lokalne działania adaptacyjne,
  7. *Naturalne bariery ochronne i pamięć immunologiczna* (V.3, V.5) – nieswoiste bariery ochronne, odporność czynna a bierna, odpowiedź pierwotna i wtórna,
  8. *Jak działają szczepionki i odporność populacyjna* (V.6, V.7) – mechanizm szczepień, odporność zbiorowiskowa oraz fakty naukowe o składzie i NOP kontra dezinformacja,
  9. *Alergie i choroby autoimmunologiczne* (V.8, V.9) – nadwrażliwość i wykaz alergenów, łuszczyca, choroba Hashimoto, cukrzyca typu 1A, RZS oraz potrzeby i codzienne wsparcie,
  10. *Cykl menstruacyjny i jego regulacja hormonalna* (VI.1) – współdziałanie FSH, LH, estrogenów i progesteronu oraz wpływ zmian na zdrowie i samopoczucie,
  11. *Zapłodnienie, ciąża, badania prenatalne i połóg* (VI.2) – etapy rozwoju płodu, łożysko, badania prenatalne, fazy porodu, połóg i znaczenie wsparcia bliskich,
  12. *Metody regulacji urodzeń i profilaktyka chorób przenoszonych drogą płciową* (VI.3, VI.4) – mechanizmy, skuteczność w użyciu idealnym i typowym, działania niepożądane, profilaktyka STI, badania i szczepienia (HPV, WZW B).

## [0.4.0] – 2026-11-28

### Dodano

- *Lekooporność bakterii* – scena 3D `biologia/bakteria-a-wirus` przed tabelą porównawczą:
  - budowa: bakteria (ściana, błona, rybosomy, DNA) obok wirusa (kapsyd z kwasem nukleinowym), przełącznik prawdziwych proporcji;
  - namnażanie: bakteria dzieli się sama, wirus potrzebuje komórki gospodarza i jej rybosomów;
  - antybiotyk: cząsteczki leku przyczepiają się do ściany i rybosomów bakterii (bakteria ginie), a od kapsydu wirusa się odbijają.

## [0.3.0] – 2026-11-28

### Dodano

- **Sceny interaktywne we wszystkich trzech lekcjach** (teksty lekcji bez zmian; dopisane tylko zdania-pomosty przed scenami):
  - *Skąd się biorą gatunki?* – scena `biologia/dobor-naturalny` (SVG): populacja 80 ślimaków i drozd, przez 30 pokoleń.
    Barwę muszli wyznacza 5 genów dziedziczonych według praw Mendla. Podłoże jasne, ciemne lub szare pokazuje
    dobór kierunkowy i stabilizujący, dwa podłoża – dobór rozrywający, a rzeka – przerwanie przepływu genów
    (początek specjacji). Wykres rozkładu barw pokazuje zjedzone osobniki, stan z pokolenia 0 i średnią.
  - *Lekooporność bakterii* – scena `biologia/lekoopornosc` (SVG): kropla z gardła i wykres liczby bakterii dzień
    po dniu. Wrażliwe giną szybko, nieliczne oporne wolno. Kuracja przerwana po 3 dniach kończy się nawrotem
    złożonym z bakterii opornych, pełna kuracja – wyleczeniem. Oporność w modelu jest częściowa, co opisano w podpisie.
  - *Synapsa, układ nagrody…* – scena 3D `biologia/synapsa` (dwa razy): przekazanie sygnału krok po kroku
    (impuls, pęcherzyki, neuroprzekaźnik, receptory, wychwyt zwrotny, plastyczność synaptyczna), a potem synapsa
    dopaminowa (zablokowany wychwyt, mniej receptorów, tolerancja).
  - Ta sama lekcja – scena `biologia/sprzezenie-zwrotne` (SVG): oś podwzgórze – przysadka – tarczyca lub kora
    nadnerczy. Pokazuje bodziec (zimno lub stres), wyłączenie hamowania zwrotnego i osłabiony gruczoł.

### Do sprawdzenia przez nauczyciela

- Modele są umowne (liczby, tempo, siła doboru). W lekooporności próg „6 dni” wynika z przyjętych parametrów,
  a nie z zaleceń dla konkretnego antybiotyku.

## [0.2.0] – 2026-11-28

### Dodano

- Uporządkowano spis treści roku bazowego (klasa I LO, działy I, II, IV, V i VI z projektu podstawy 2027) z przyjaznymi tytułami rozdziałów i tematów.
- **Trzy pełne lekcje** (status `szkic`):
  1. *Skąd się biorą gatunki? Izolacja i dobór naturalny* (I.1, I.2),
  2. *Lekooporność bakterii: ewolucja na naszych oczach* (I.4, V.1),
  3. *Synapsa, układ nagrody i sprzężenie zwrotne hormonów* (IV.1, IV.2, IV.4).

## [0.1.0] – 2026-11-28

- Szkielet spisu treści wygenerowany z projektu podstawy programowej (pp2027).
