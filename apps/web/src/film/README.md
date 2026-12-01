# Film o projekcie

Krótki film (ok. 44 s), który pokazuje projekt od początku do końca:

1. **otwarcie** – scena z cząstek ze strony głównej i zdanie autora o tym, po co to wszystko, złożone jak tytuł
   (kilka wierszy o różnej wadze, które wchodzą słowo po słowie), a nie jak napis lektora,
2. **co już jest** – mapa gotowych podręczników: przedmioty, klasy i liczba lekcji,
3. **dwie lekcje** – najpierw wymaganie z podstawy programowej, potem panel lekcji w ruchu: prostsza scena
   (ułamek jako pizza, klasa IV) i bardziej złożona (wnętrze komórki, klasa VII),
4. **zakończenie** – znak, adres portalu i „Wystarczy otworzyć”.

```bash
npm run dev                                  # film nagrywa się ze strony /film/promo serwera deweloperskiego
npm run film -- --promo                      # filmy/podrecznik-xxi-promo-poziom.mp4 (1920×1080) i …-promo-pion.mp4 (1080×1920)
npm run film -- --promo pion                 # tylko jeden format
npm run film -- --promo --klatki=3,10,20,41  # zamiast filmu kadry PNG z podanych sekund – szybki podgląd po zmianie
npm run film -- --promo --tylko-social       # bez nagrywania: same wersje do serwisów z gotowych plików
```

Każdy format powstaje w dwóch plikach, tak jak film ze sceny otwarcia (`../hero/README.md`): pełna jakość
(60 kl./s, bez dźwięku) i `…-social.mp4` do wrzucenia na Facebooka, X i LinkedIna (30 kl./s, ok. 8 Mb/s, z cichą
ścieżką dźwięku). Folder `filmy/` nie jest wersjonowany.

## Nic nie jest udawane

- **Mapa** bierze liczby z `/api/map` – te same co strona `/mapa`. Pokazuje tę wersję podstawy, do której w danej
  szkole powstały lekcje, i mówi to wprost („podstawa programowa 2026”, „projekt podstawy programowej 2027”).
  Pod mapą stoi data nagrania i dopisek, że lekcje czekają na recenzję nauczycieli. Pod koniec mapa wskazuje
  obwódką pola obu lekcji, do których film zaraz zajrzy (wylicza je z identyfikatorów podręczników w `LESSONS`).
- **Wymagania** to dosłowny tekst podstawy z API lekcji. Długie wymaganie film cytuje od wskazanego słowa,
  a opuszczony początek zaznacza „[…]”. Jaśniejszy fragment to tylko wyróżnienie – tekstu nie zmienia.
- **Panele lekcji** to prawdziwy widżet `scene` z opisem wziętym z lekcji (`sceneSpec`). Film dopasowuje go tylko
  do kadru (`adapt` w `LESSONS`): wysokość pola, tryb startu, a w wąskim kadrze pionowym rezygnuje z tego, co się
  nie mieści.
- **Wskaźnik** (kursor w poziomie, ślad palca w pionie) klika te same przyciski i przesuwa te same suwaki, których
  używa uczeń; model obraca się, bo sterowanie kamerą dostaje zwykłe zdarzenia wskaźnika.

## Pliki

- `PromoFilm.tsx` – strona `/film/promo` (tylko tryb deweloperski, do builda nie trafia). Na górze pliku jest
  wszystko, co się zmienia najczęściej: części filmu i ich czasy (`PROMO`), zdanie otwarcia (`STATEMENT`), lekcje
  (`LESSONS`) i choreografia wskaźnika (`pizza`, `cell`).
- `promo.css` – wygląd części. Nic nie animuje się samo: każda część dostaje co klatkę `--o` (widoczność)
  i `--t` (sekundy od jej początku), a element z `data-in` wchodzi, gdy `--t` minie jego `--at`.
- `clock.ts` – zegar filmu (niżej).
- `pointer.ts` – wskaźnik: `glide`, `click`, `slide` (suwak), `drag` (obrót modelu). Ruchy zapisuje się jako
  generator, w którym jedno `yield` to jedna klatka.

## Jak to działa

**Klatka po klatce.** Tak jak film ze sceny otwarcia: Chrome bez okna otwiera stronę z `?nagranie`, skrypt
`scripts/film.mjs` woła `window.__film.frame()`, robi zrzut i podaje go do ffmpeg. Czas filmu nie zależy
od szybkości sprzętu.

**Zegar filmu.** Sceny lekcji mają własne zegary: `requestAnimationFrame`, `performance.now()`, `setTimeout`,
przejścia i animacje CSS. `installFilmClock()` podmienia je na czas filmu – od tej chwili czas stoi i rusza się
tylko przez `tick(dt)`, który budzi zaległe timery, wywołuje jedną klatkę animacji i przesuwa animacje CSS.
Sceny nie wiedzą, że są nagrywane; to ten sam kod co w lekcji. Timery krótsze niż 8 ms („zrób to zaraz”) zostają
przy prawdziwym zegarze, a React trzyma własne odwołania do zegarów i działa po staremu.

**Kadr.** Panele lekcji mają rozmiary w pikselach CSS, więc kadr filmu jest mały, a gęsty: poziomy 1280×720
w zagęszczeniu 1,5 i pionowy 540×960 w zagęszczeniu 2 (stała `PROMO_VIEW` w skrypcie). Na filmie wychodzi z tego
1920×1080 i 1080×1920, a panel wygląda jak na laptopie i na telefonie. Dwie rzeczy trzeba było do tego dopasować:
silnik sceny otwarcia dostaje `quality: 1` (mały kadr wziąłby za telefon i narysował połowę cząstek), a płótna
scen 3D dostają pełne zagęszczenie ekranu zamiast swojego limitu 1,5.

**Przygotowanie.** Zanim strona zgłosi gotowość, czeka na czcionki i sceny, a potem przepuszcza przez nie stałą
liczbę klatek bez widza (kompilacja programów cieniowania, ustawienie kamer). Stała liczba klatek znaczy, że film
zaczyna się zawsze z tego samego stanu scen.

**Znacznik klatki.** W prawym dolnym rogu jest punkt 2×2 piksele, który co klatkę zmienia barwę o jeden stopień
(niewidoczne dla oka). Dzięki niemu dwa kolejne zrzuty zawsze się różnią, a skrypt poznaje po identycznym zrzucie,
że ekran nie zdążył się odświeżyć, i robi zrzut jeszcze raz.

## Jak coś zmienić

- **Czasy.** `PROMO.parts` – części po kolei. Choreografia lekcji musi się zmieścić w swojej części; jeśli nie,
  w konsoli pojawia się ostrzeżenie „choreografia lekcji … nie zmieściła się”. Chwile, w których mapa wskazuje
  pola lekcji, są w `PICK_AT` (i w `--dim` w `promo.css`).
- **Inna lekcja.** Wpis w `LESSONS` (podręcznik, lekcja, model sceny, sedno wymagania do wyróżnienia) i generator
  w `CHOREOGRAPHY`. Elementy panelu wskazuje się selektorami CSS widżetu (`.scene-slider input`,
  `.scene-step-nav .btn-primary`, `.scene-canvas canvas`).
- **Teksty.** `STATEMENT` (zdanie otwarcia: wiersze, ich rodzaj i chwila wejścia; barwy i kroje w `promo.css`,
  klasy `promo-say-*`), nagłówek mapy w `MapPart`, karta wymagania w `NeedPart`, zakończenie na dole
  `PromoFilmPage`. W poziomie napisy stoją po lewej, a scena po prawej – tak samo na początku i na końcu.
- Po zmianie: `npm run film -- --promo --klatki=…` w obu formatach i przegląd kadrów.

## Ograniczenia

- **Podgląd na żywo** (`/film/promo` bez `?nagranie`) działa tylko w widocznej karcie o rozmiarze kadru – w tle
  przeglądarka nie rysuje klatek, a panel lekcji nie skaluje się z oknem.
- Zegar filmu nie prowadzi animacji SMIL (`<animate>` w SVG) – sceny, które ich używają, trzeba by obsłużyć osobno.
- W pionie kadr jest ułożony tak, żeby to, co ważne, mieściło się w środkowych 4:5 (tak serwisy przycinają
  pionowy film w strumieniu).
