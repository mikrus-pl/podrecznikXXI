---
title: "Światło, ekrany i sen"
requirements: ["4.p1.1", "p1.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest rytm dobowy (zegar biologiczny) oraz jaką rolę odgrywa hormon snu – melatonina,'
  - 'wyjaśnisz, jak niebieskie światło ekranów oraz wieczorne pobudzenie cyfrowe zakłócają zasypianie i jakość snu,'
  - 'opiszesz, co ważnego dzieje się w mózgu podczas głębokiego snu,'
  - 'zaplanujesz tygodniową obserwację własnego czasu ekranowego i realistyczny plan higieny snu.'
keywords: [rytm dobowy, zegar biologiczny, melatonina, szyszynka, niebieskie światło, higiena snu, czas ekranowy, konsolidacja pamięci, regeneracja]
---

## Dlaczego o 23:00 z telefonem w ręku sen znika, a rano nie da się wstać?

Znasz pewnie ten scenariusz: cały wieczór oczy same się kleją, ale po wejściu do łóżka i włączeniu „jeszcze tylko dwóch filmików” na smartfonie senność nagle mija. Mija pół godziny, potem godzina – a rano dźwięk budzika wydaje się torturą i na pierwszej lekcji trudno zebrać myśli.

To nie jest brak silnej woli – to **biologia układu nerwowego i światła**. Ludzki mózg przez setki tysięcy lat uczył się odróżniać dzień od nocy wyłącznie na podstawie barwy i jasności nieba. Tymczasem dzisiejsze ekrany potrafią ten prastary system kompletnie oszukać!

## Wewnętrzny zegar biologiczny i hormon snu – melatonina

Niemal każda komórka naszego ciała pracuje w rytmie zmieniającym się w ciągu doby. Rano rośnie czujność i ciśnienie krwi, w południe łatwiej się skupić, a wieczorem spada temperatura ciała i pojawia się senność. Ten powtarzający się co około **24 godziny** naturalny cykl nazywamy **rytmem dobowym**.

Wszystkim kieruje maleńkie skupisko neuronów głęboko w mózgowiu – nasz wewnętrzny **zegar biologiczny**. Skąd ten zegar zamknięty w ciemnej czaszce wie, czy za oknem jest jasne południe, czy głęboka noc?

Podpowiadają mu oczy! W siatkówce obok czopków i pręcików znajdują się specjalne komórki światłoczułe, które nie tworzą obrazu, lecz mierzą **jasność i barwę światła** (szczególnie wrażliwe na światło niebieskie) i wysyłają informację wprost do zegara biologicznego.

```scene
model: biologia/rytm-dobowy
title: Doba, światło i melatonina
caption: 'U góry – co dzieje się w głowie o wybranej godzinie, na dole – cała doba od południa do południa. Przesuwaj kółko na osi albo naciśnij „Odtwórz dobę”. Krzywa melatoniny jest schematyczna (bez jednostek), zmrok o 19:00 i budzik o 7:00 są umowne.'
height: 470
start: steps
params: { godzina: 13, ekranDo: 19, swiatloRano: true }
controls:
  - { id: swiatloRano, label: Rano odsłonięte okno, type: toggle, value: true }
steps:
  - title: Doba ma 24 godziny
    text: 'Oś na dole to jedna doba – od południa do południa następnego dnia. Kółko na osi pokazuje godzinę. Przesuń je albo naciśnij **„Odtwórz dobę”**.'
    state: { godzina: 13, swiatloRano: true }
  - title: Oko mierzy światło
    text: 'W dzień jasne światło trafia do oka. W siatkówce są komórki, które nie tworzą obrazu, tylko mierzą **jasność i barwę światła** – zwłaszcza niebieską.'
    focus: oko
    state: { godzina: 13 }
  - title: Zegar biologiczny
    text: 'Informacja biegnie z oka (niebieska linia) do **zegara biologicznego** – skupiska neuronów głęboko w mózgowiu. W dzień zegar nie wysyła sygnału „noc”.'
    focus: zegar
    state: { godzina: 13 }
  - title: Wieczór – szyszynka rusza
    text: 'Po zmroku, przy przygaszonym, ciepłym świetle, zegar daje sygnał **szyszynce**. Szyszynka wydziela do krwi **melatoninę** (fioletowe kropki) – sygnał „pora zwolnić”.'
    focus: szyszynka
    state: { godzina: 21.5 }
  - title: Noc – dużo melatoniny
    text: 'Melatoniny przybywa stopniowo, a w nocy jest jej najwięcej. Melatonina nie usypia jak wyłącznik – przekazuje ciału komunikat „jest noc”.'
    focus: melatonina
    state: { godzina: 2 }
  - title: Rano – światło hamuje
    text: 'Budzik o 7:00, odsłonięte okno. Jasne **światło dzienne hamuje** wydzielanie melatoniny i pomaga się obudzić.'
    state: { godzina: 7.5, swiatloRano: true }
  - title: A przy zasłoniętym oknie?
    text: 'Wyłącz **„Rano odsłonięte okno”**. W półmroku zegar nie dostaje sygnału „dzień”, więc melatonina spada wolniej. Porównaj krzywą w obu ustawieniach.'
    state: { godzina: 8, swiatloRano: false }
parts:
  - id: oko
    name: Oko
    text: 'Poza czopkami i pręcikami ma w siatkówce komórki światłoczułe, które mierzą jasność i barwę światła i wysyłają informację do zegara biologicznego.'
  - id: zegar
    name: Zegar biologiczny
    text: 'Maleńkie skupisko neuronów głęboko w mózgowiu. Odmierza rytm dobowy, a światło z oczu codziennie go nastawia.'
  - id: szyszynka
    name: Szyszynka
    text: 'Mały gruczoł w mózgowiu. Po sygnale zegara wydziela do krwi melatoninę.'
  - id: melatonina
    name: Melatonina
    text: 'Hormon nazywany „hormonem snu” lub „hormonem ciemności”. Wieczorem jej przybywa, w nocy jest jej dużo, rano światło dzienne hamuje jej wydzielanie.'
  - id: zrodlo-swiatla
    name: Światło, które trafia do oczu
    text: 'W dzień – słońce, wieczorem – ciepła lampka albo ekran. Barwa i jasność światła to sygnał dla zegara biologicznego.'
  - id: pasek-swiatla
    name: Światło w ciągu doby
    text: 'Pasek pokazuje, jakie światło trafia do oczu o każdej porze: słońce, lampka, ekran albo ciemność.'
  - id: sen
    name: Sen
    text: 'Od zaśnięcia do budzika. Nastolatek potrzebuje około 8–10 godzin snu każdej nocy.'
```

```callout
kind: definicja
title: 'Melatonina i szyszynka – chemiczny sygnał zmroku'
text: 'Gdy za oknem zapada ciemność, zegar biologiczny daje sygnał małemu gruczołowi w mózgowiu zwanemu **szyszynką**. Szyszynka zaczyna wydzielać do krwi **melatoninę** – hormon nazywany „hormonem snu” lub „hormonem ciemności”. Melatonina nie usypia natychmiast jak przycisk wyłącznika, lecz wysyła całemu ciału czytelny komunikat: „jest noc, pora zwolnić, obniżyć temperaturę i przejść w tryb snu”. Rano jasne światło dzienne hamuje produkcję melatoniny i pomaga się obudzić.'
```

## Jak ekrany oszukują mózg? Dwie pułapki przed snem

Przez niemal całą historię ludzkości po zachodzie słońca jedynym światłem był płomień ogniska lub świecy – słaby, ciepły, pomarańczowo-czerwony. Jedyne jasne źródło bogate w **krótkie fale światła niebieskiego** stanowiło słoneczne niebo w środku dnia.

Współczesne ekrany **smartfonów, tabletów, laptopów i telewizorów** (a także chłodne, białe żarówki LED) świecą z niewielkiej odległości prosto w oczy światłem bogatym właśnie w **pasmo niebieskie**. Skutek?

1. **Pułapka światła niebieskiego:** komórki siatkówki odbierają chłodny blask ekranu jak sygnał „wciąż jest środek słonecznego dnia!”. Zegar biologiczny wstrzymuje wtedy polecenie dla szyszynki, **wydzielanie melatoniny zostaje zablokowane lub opóźnione**, a naturalna senność znika nawet na 1–2 godziny!
2. **Pułapka pobudzenia emocjonalnego:** nawet po włączeniu w telefonie „filtru światła niebieskiego” (cieplejszej barwy ekranu) ekran wciąż dostarcza mózgowi silnych bodźców – powiadomień, szybkich krótkich filmów, wiadomości na czacie czy emocjonujących gier. Układ nerwowy przełącza się w tryb **czujności i pobudzenia**, zamiast wyciszać się do snu.

```scene
model: biologia/rytm-dobowy
title: Ekran wieczorem – co się przesuwa?
caption: 'Wybierz, o której odkładasz ekran. Niebieski fragment paska to światło ekranu blisko twarzy. Model jest schematyczny – u różnych osób przesunięcie bywa inne, w lekcji: nawet 1–2 godziny.'
height: 470
start: steps
params: { godzina: 22, ekranDo: 21, swiatloRano: true }
controls:
  - id: ekranDo
    label: Ostatni ekran o
    type: choice
    options: [{ value: 21, label: '21:00' }, { value: 22.5, label: '22:30' }, { value: 23.5, label: '23:30' }]
steps:
  - title: Ekran odłożony o 21:00
    text: 'Od 21:00 tylko przygaszona, ciepła lampka. Zegar dostaje sygnał „zbliża się noc”, melatonina rośnie i ok. **22:00** przychodzi sen. Do budzika – **9 godzin**.'
    state: { ekranDo: 21, godzina: 21.75 }
  - title: Ekran do 23:30
    text: 'Teraz telefon świeci z bliska prosto w oczy aż do **23:30** (niebieski pasek). Światło bogate w barwę niebieską to dla zegara sygnał „wciąż jest południe!”.'
    focus: zrodlo-swiatla
    state: { ekranDo: 23.5, godzina: 22.5 }
  - title: Melatonina zablokowana
    text: 'Zegar wstrzymuje polecenie dla szyszynki (różowy krzyżyk) i **wydzielanie melatoniny jest zablokowane**. Krzywa zaczyna rosnąć dopiero po odłożeniu ekranu.'
    focus: melatonina
    state: { ekranDo: 23.5, godzina: 23 }
  - title: Druga pułapka – pobudzenie
    text: 'Na ekranie są jeszcze powiadomienia, krótkie filmiki i gry. Silne bodźce przełączają układ nerwowy w tryb **czujności i pobudzenia**, zamiast go wyciszać.'
    state: { ekranDo: 23.5, godzina: 23.25 }
  - title: Sen później i krócej
    text: 'Zasypiasz ok. **0:00** – o 2 godziny później. Budzik dzwoni o tej samej porze, więc snu zostaje **7 godzin**, a nastolatek potrzebuje ok. 8–10.'
    focus: sen
    state: { ekranDo: 23.5, godzina: 0.5 }
  - title: Twoja kolej
    text: 'Zmieniaj **„Ostatni ekran o”** i patrz na pasek snu. O ile przesuwa się zaśnięcie, gdy ekran gaśnie o 22:30?'
    state: { ekranDo: 22.5, godzina: 22.5 }
  - title: Co robi mózg we śnie?
    text: 'Przesuń godzinę na noc. Gdy śpisz, mózg **utrwala pamięć**, **usuwa zbędne odpady** i **regeneruje** ciało – dlatego sen jest częścią nauki.'
    state: { ekranDo: 21, godzina: 3 }
parts:
  - id: zrodlo-swiatla
    name: Światło, które trafia do oczu
    text: 'Ekran świeci z niewielkiej odległości światłem bogatym w barwę niebieską – dla zegara to sygnał dnia.'
  - id: pasek-swiatla
    name: Światło w ciągu doby
    text: 'Niebieski fragment – ekran, pomarańczowy – ciepła lampka, ciemny – noc.'
  - id: melatonina
    name: Melatonina
    text: 'Przy jasnym ekranie wieczorem jej wydzielanie jest zablokowane lub mocno opóźnione.'
  - id: szyszynka
    name: Szyszynka
    text: 'Wydziela melatoninę, gdy zegar biologiczny da jej sygnał. Przy ekranie po 21:00 sygnału brak.'
  - id: sen
    name: Sen
    text: 'Pasek od zaśnięcia do budzika o 7:00. Później zaśniesz – krócej śpisz.'
```

| pora dnia i rodzaj światła | sygnał dla zegara biologicznego | wydzielanie melatoniny | wpływ na organizm |
|---|---|---|---|
| **poranek – naturalne światło dzienne** | „rozpoczął się dzień!” | zahamowane (niski poziom) | łatwiejsza pobudka, lepsza koncentracja i nastrój, wyregulowanie rytmu dobowego |
| **wieczór – przygaszone, ciepłe światło** | „zbliża się noc” | stopniowo rośnie | naturalna senność, szybsze zasypianie, głęboki sen |
| **późny wieczór – jasny ekran blisko twarzy** | fałszywy alarm: „wciąż jest południe!” | zablokowane lub mocno opóźnione | trudności z zaśnięciem, płytszy sen, zmęczenie następnego ranka |

## Co robi mózg, kiedy śpisz? Sen to nie „wyłączony komputer”

Czasem można usłyszeć opinię, że sen to strata czasu. W rzeczywistości nocą mózg pracuje niesamowicie intensywnie – tylko nad zadaniami, których nie potrafi wykonać w ciągu dnia!

- **Porządkowanie i utrwalanie pamięci:** w czasie snu mózg wielokrotnie odtwarza ślady tego, co zdarzyło się w ciągu dnia, i przenosi ważne informacje (np. ze szkoły lub z treningu) do trwałej pamięci. Dlatego **nocny sen jest częścią nauki** – zarywanie nocy przed sprawdzianem często pogarsza, a nie poprawia wynik!
- **Nocne „sprzątanie” tkanki nerwowej:** pracujące przez cały dzień miliardy neuronów wytwarzają zbędne produkty przemiany materii (metabolity). Podczas głębokiego snu przestrzenie między komórkami w mózgowiu lekko się rozszerzają, a płyn mózgowo-rdzeniowy intensywnie wypłukuje te odpady.
- **Regeneracja ciała, wzrost i odporność:** w nocy wydziela się najwięcej hormonu wzrostu, naprawiają się mikrouszkodzenia mięśni po ruchu i wzmacnia się układ odpornościowy.

```callout
kind: ciekawostka
title: 'Ile snu potrzebuje nastolatek?'
text: 'Dorosły człowiek potrzebuje zwykle 7–9 godzin snu, ale rozwijający się intensywnie mózg uczennicy i ucznia klasy VII potrzebuje około **8–10 godzin snu każdej nocy**! Regularny niedobór snu wydłuża czas reakcji, osłabia pamięć, obniża odporność na infekcje i sprawia, że drobne szkolne stresy wydają się dużo trudniejsze.'
```

## Doświadczenie edukacyjne: 7-dniowy dzienniczek czasu ekranowego

Najłatwiej zmienić nawyk wtedy, gdy najpierw dokładnie przyjrzy się własnym danym – zupełnie jak w prawdziwym badaniu naukowym. Oto gotowy plan tygodniowej obserwacji własnego czasu ekranowego i snu:

```steps
title: Tygodniowe wyzwanie badawcze – ekrany i mój sen
steps:
  - icon: 1️⃣
    title: 'Dni 1–3: obserwacja bez oceniania'
    text: 'Przez pierwsze trzy dni nie zmieniaj nawyków, tylko rzetelnie notuj dane (pomogą wbudowane statystyki „Cyfrowa równowaga” lub „Czas przed ekranem” w telefonie): łączny czas przed ekranami, godzinę odłożenia ostatniego ekranu przed snem, czas zasypiania oraz poranne samopoczucie w skali 1–5.'
  - icon: 2️⃣
    title: 'Analiza: rozpoznaj momenty nadmiernego używania'
    text: 'Po trzecim dniu spójrz na tabelę. Kiedy ekran „zjada” najwięcej czasu bez konkretnego celu? Najczęstsze pułapki to bezmyślne przewijanie z nudy zaraz po powrocie ze szkoły oraz korzystanie z telefonu już w łóżku.'
  - icon: 3️⃣
    title: 'Dni 4–7: wdrożenie własnego, realistycznego planu'
    text: 'Wybierz 2–3 konkretne, wykonalne zasady na kolejne cztery dni – np. odkładanie telefonu 45 minut przed snem na biurko poza łóżkiem, wyłączenie zbędnych powiadomień podczas nauki, zastąpienie wieczornego ekranu książką, muzyką lub rozmową.'
  - icon: 4️⃣
    title: 'Podsumowanie i prezentacja wniosków'
    text: 'Porównaj średnie wyniki z dni 1–3 i z dni 4–7. Czy zasypianie stało się łatwiejsze, a poranek spokojniejszy? Przygotuj krótką prezentację, wykres słupkowy lub notatkę z wnioskami na zajęcia.'
done: 'Nie chodzi o idealny wynik – chodzi o świadome sterowanie technologią zamiast pozwalania, by ekrany sterowały snem!'
```

### Wzór 7-dniowego dzienniczka (do zeszytu)

| dzień | czas przed ekranem (h i min) | godzina odłożenia ekranu | godzina zaśnięcia | samopoczucie rano (1–5) | krótka notatka (co pomogło / co przeszkadzało?) |
|---|---|---|---|---|---|
| Poniedziałek | … | … | … | … | … |
| Wtorek | … | … | … | … | … |
| Środa | … | … | … | … | … |
| Czwartek (start planu!) | … | … | … | … | … |
| Piątek | … | … | … | … | … |
| Sobota | … | … | … | … | … |
| Niedziela | … | … | … | … | … |

```callout
kind: wskazowka
title: 'Pięć realistycznych zasad higieny snu'
text: |
  1. **Strefa bez ekranów 45–60 minut przed snem:** odłóż smartfon i wyłącz komputer na godzinę przed zaśnięciem. Wybierz spokojny rytuał – czytanie papierowej książki, słuchanie spokojnej muzyki, spakowanie plecaka lub lekkie rozciąganie.
  2. **Ładowarka poza łóżkiem:** odkładaj telefon na noc na biurko albo do innego pokoju; zamiast budzika w telefonie użyj zwykłego małego budzika.
  3. **Rano światło dzienne, wieczorem ciepły półmrok:** rano odsłoń okno lub przejdź kawałek pieszo w świetle dziennym (ustawia zegar biologiczny!), a wieczorem korzystaj z przygaszonej lampki o ciepłej barwie.
  4. **Stała pora snu:** staraj się kłaść i wstawać o zbliżonej porze – także w weekendy (odsypianie do południa rozregulowuje zegar na poniedziałkowy poranek).
  5. **Wietrzenie i uwaga na kofeinę:** przewietrz pokój przed snem (łatwiej zasnąć w lekko chłodnym pokoju ok. 18–20 °C) i unikaj po południu napojów z kofeiną (energetyków, coli, mocnej herbaty).
```

## Poćwicz i sprawdź w praktyce

```match
title: Połącz pojęcie lub nawyk z jego biologicznym skutkiem
pairs:
  - { left: 'melatonina wydzielana przez szyszynkę', right: 'wysyła organizmowi sygnał zmroku i przygotowuje go do snu' }
  - { left: 'niebieskie światło smartfona o 22:30', right: 'oszukuje zegar biologiczny i hamuje wydzielanie melatoniny' }
  - { left: '15 minut naturalnego światła słonecznego rano', right: 'hamuje melatoninę i precyzyjnie nastawia rytm dobowy na dzień' }
  - { left: 'głęboki sen przez 8–10 godzin', right: 'utrwala pamięć z całego dnia i usuwa zbędne metabolity z mózgu' }
  - { left: 'zostawienie telefonu na noc poza łóżkiem', right: 'eliminuje pokusę przewijania i wieczorne pobudzenie powiadomieniami' }
```

```reveal
title: 'Zadanie 1 – czy sam „filtr światła niebieskiego” w telefonie rozwiązuje problem?'
prompt: 'Kacper włączył w smartfonie tryb nocny (filtr ograniczający światło niebieskie) i twierdzi, że dzięki temu może bez żadnej szkody dla snu oglądać krótkie filmiki i grać w gry w łóżku aż do 23:30. Podaj dwa biologiczne argumenty, które pokazują, dlaczego sam filtr nie wystarcza.'
hint: 'Pomyśl zarówno o intensywności światła, jak i o tym, co treści na ekranie robią z pobudzeniem układu nerwowego.'
answer: '1) Tryb nocny **zmniejsza**, ale nie usuwa całkowicie emisji światła – jasny ekran tuż przed oczami nadal może ograniczać wydzielanie melatoniny. 2) Dynamiczne filmiki, wiadomości i gry silnie **pobudzają układ nerwowy i emocje**, podnosząc czujność i utrudniając wyciszenie mózgu przed snem. Dodatkowo wciągające treści często skracają sam czas przeznaczony na sen.'
```

```reveal
title: 'Zadanie 2 – noc przed ważnym sprawdzianem'
prompt: 'Zosia uczy się do sprawdzianu z biologii i waha się między dwiema opcjami: uczyć się do 2:00 w nocy i spać tylko 4 godziny albo skończyć powtórkę o 21:00 i przespać pełne 9 godzin. Którą strategię podpowiada wiedza o działaniu mózgu i dlaczego?'
hint: 'Przypomnij sobie, co dzieje się ze świeżymi wiadomościami w mózgu podczas głębokiego snu.'
answer: 'Zdecydowanie lepiej **zakończyć naukę wcześniej i dobrze się wyspać (ok. 9 godzin)**. Podczas snu mózg utrwala i porządkuje zdobytą w ciągu dnia wiedzę w pamięci długotrwałej oraz usuwa produkty przemiany materii. Po 4 godzinach snu pamięć działa znacznie gorzej, koncentracja spada, a czas reakcji się wydłuża – łatwo wtedy o proste pomyłki nawet przy znanym materiale.'
```

## Sprawdź się

```quiz
title: 'Światło, ekrany i sen – pięć pytań'
questions:
  - question: 'Który hormon jest wydzielany po zmroku przez szyszynkę i sygnalizuje organizmowi porę snu?'
    options:
      - text: 'melatonina'
        correct: true
      - text: 'insulina'
        feedback: 'Insulina reguluje poziom glukozy we krwi, a nie rytm dobowy snu.'
      - text: 'adrenalina'
        feedback: 'Adrenalina mobilizuje organizm do walki lub ucieczki – działa odwrotnie niż sygnał wyciszenia przed snem.'
    explanation: 'Melatonina produkowana przez szyszynkę w ciemności informuje organizm, że zapadła noc i czas przygotować się do snu.'
  - question: 'Dlaczego wieczorne patrzenie z bliska w ekran smartfona utrudnia zasypianie?'
    options:
      - text: 'Niebieskie światło ekranu oszukuje zegar biologiczny, hamując wydzielanie melatoniny, a treści cyfrowe dodatkowo pobudzają układ nerwowy.'
        correct: true
      - text: 'Ekran wysyła fale dźwiękowe, które uszkadzają błędnik.'
        feedback: 'Problem dotyczy światła niebieskiego odbieranego przez siatkówkę oraz pobudzenia uwagi i emocji.'
      - text: 'Ekran podnosi poziom melatoniny tak wysoko, że mózg przestaje reagować.'
        feedback: 'Jest dokładnie odwrotnie – jasne niebieskie światło hamuje produkcję melatoniny.'
    explanation: 'Światło niebieskie hamuje melatoninę (mózg „myśli”, że wciąż jest dzień), a szybkie treści i powiadomienia pobudzają układ nerwowy.'
  - question: 'Co ważnego dla nauki i zdrowia zachodzi w mózgu podczas głębokiego snu?'
    options:
      - text: 'Mózg utrwala wspomnienia z całego dnia oraz intensywnie usuwa zbędne metabolity z tkanki nerwowej.'
        correct: true
      - text: 'Mózg całkowicie zatrzymuje wszystkie impulsy nerwowe aż do rana.'
        feedback: 'Mózg w czasie snu jest bardzo aktywny – m.in. porządkuje pamięć i czuwa nad oddychaniem.'
      - text: 'Znikają wszystkie wyuczone odruchy warunkowe.'
        feedback: 'Wręcz przeciwnie – sen pomaga utrwalić nowe umiejętności i wspomnienia!'
    explanation: 'Podczas snu zachodzi konsolidacja pamięci (utrwalanie nauki), oczyszczanie mózgu ze zbędnych produktów przemiany materii i regeneracja.'
  - question: 'Jaki jest pierwszy krok tygodniowego doświadczenia z dzienniczkiem ekranowym, zanim wprowadzisz zmiany?'
    options:
      - text: 'Rzetelna obserwacja i zapisanie rzeczywistego czasu przed ekranem, pory odkładania urządzeń oraz jakości snu.'
        correct: true
      - text: 'Natychmiastowe wyrzucenie wszystkich urządzeń elektronicznych w domu.'
        feedback: 'Najpierw warto zebrać rzetelne dane i zidentyfikować momenty nadmiernego używania, by ułożyć mądry, realistyczny plan.'
      - text: 'Zgadywanie z pamięci po tygodniu, ile mniej więcej godzin trwało korzystanie z telefonu.'
        feedback: 'Pamięć bywa bardzo zawodna – w badaniu naukowym liczą się bieżące, dokładne notatki.'
    explanation: 'Dokładna obserwacja przez pierwsze dni pozwala rozpoznać realne nawyki i zaplanować zmiany, które naprawdę zadziałają.'
  - question: 'Zaznacz WSZYSTKIE zasady, które realnie wspierają higienę snu i zdrowy rytm dobowy.'
    multiple: true
    options:
      - { text: 'Odkładanie ekranów na 45–60 minut przed snem.', correct: true }
      - { text: 'Korzystanie rano z naturalnego światła dziennego (np. spacer, odsłonięte okno).', correct: true }
      - { text: 'Ładowanie telefonu poza łóżkiem i utrzymywanie stałej pory snu.', correct: true }
      - { text: 'Wypicie napoju energetycznego o 20:00, żeby dłużej pooglądać serial.', feedback: 'Kofeina w napojach energetycznych silnie blokuje senność i zaburza głęboki sen na wiele godzin.' }
```

## Podsumowanie

- **Rytm dobowy** to wewnętrzny, ok. 24-godzinny zegar biologiczny nastawiany codziennie przez światło docierające do oczu.
- Po zmroku **szyszynka** wydziela **melatoninę** – hormon informujący organizm, że nadeszła noc i pora przygotować się do snu.
- **Niebieskie światło ekranów** oszukuje mózg, hamuje wydzielanie melatoniny, a angażujące treści cyfrowe dodatkowo pobudzają układ nerwowy i psują sen.
- Podczas snu mózg **utrwala pamięć**, **usuwa zbędne metabolity** i regeneruje cały organizm (nastolatek potrzebuje ok. 8–10 godzin snu).
- **Tygodniowy dzienniczek ekranowy** i proste zasady higieny snu (45–60 min bez ekranów przed snem, stała pora, ciepłe światło wieczorem, dzienne światło rano) pomagają odzyskać energię i koncentrację.
