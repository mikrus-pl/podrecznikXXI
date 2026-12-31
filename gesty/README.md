# gesty

Sterowanie gestami dłoni z kamery. Program sam dopasowuje się do rąk osoby, która go uruchamia,
a potem prowadzi ją przez gesty. Rozpoznawanie, kalibracja i adaptery są osobnymi częściami,
więc da się je wpiąć w inny projekt. Obiekty 3D (sfera, DNA, atom, czarna dziura…) to pole treningowe.

Styl i gesty wzorowane na pracach The Poet Engineer.

To wersja dla Podręcznika XXI, skopiowana 30 grudnia 2026 z prototypu `gesty-3d` i odtąd rozwijana osobno.
Katalog ma własne zależności i nie należy do obszarów roboczych npm. Portal bierze z niego modele „Świata 3D” (`src/topics/`)
i sterowanie dłońmi; MediaPipe i three.js pochodzą wtedy z zależności portalu, w tych samych wersjach.

## Uruchomienie

    npm install
    npm run dev      # http://localhost:5191

Z głównego folderu repozytorium: `npm run dev --prefix gesty`.

Przy pierwszym uruchomieniu:

1. **Skan**: osiem ćwiczeń, jedno na ekranie naraz. Najpierw czytasz polecenie, bez limitu czasu. Spacja włącza odliczanie,
   potem idzie nagranie i jego podgląd: przyjmujesz je albo nagrywasz jeszcze raz.
2. **Dopasowanie**, około sekundy.
3. **Samouczek**: sześć zadań zaliczanych po skutku gestu. Następne pojawia się dopiero po naciśnięciu spacji.

Każdy etap można pominąć. Bez skanu działają ustawienia domyślne. Do wszystkiego wraca się przyciskiem „Dopasowanie”;
tam też można nazwać profil, usunąć go, zapisać do pliku i wczytać na innym komputerze.

Każdy skan zapisuje się sam. Przy następnym uruchomieniu ekran startowy pyta, czyje gesty wczytać.
W `npm run dev` lista leży w `profile.json` (poza gitem), więc jest wspólna dla wszystkich przeglądarek;
w zbudowanej wersji zostaje w pamięci przeglądarki.

## Podgląd jednego tematu, bez kamery

`http://localhost:5191/?temat=komorka` (także `atom`, `dna`, `uklad-sloneczny`, `wulkan`, `mikroprocesor`, `serce`, `oko`; `&poziom=3` od razu
na poziomie 3). Strzałki w dół i w górę zmieniają poziom, w lewo i w prawo obracają, `+` i `-` przybliżają; działa też myszka i dotyk.
Spacja zatrzymuje ruch. Przycisk „Steruj dłońmi” włącza kamerę; myszka i klawiatura działają dalej.
Domyślne progi gestów na tej stronie to wynik skanu właściciela (`src/topics/tuning.ts`); pole treningowe ma ustawienia fabryczne. Zrzuty poziomów i pomiar czasu klatki: `npm run zrzuty -- komorka`.

## Gesty w przestrzeni 3D

| Gest | Działanie |
|---|---|
| szczypnięcie na obiekcie | przeciąganie w płaszczyźnie |
| + drugie szczypnięcie na nim lub tuż obok | obiekt przypięty w dwóch punktach: rozmiar i kąt |
| + druga dłoń „stop” | pchnięcie ku ekranowi oddala obiekt, cofnięcie przybliża |
| + druga ręka dziubek | „gwoździk”: przesuwanie dziubka wokół szczypnięcia obraca obiekt |
| + druga ręka jak na butelce, od góry lub od dołu | obrót na osi pionowej |
| + druga ręka jak na butelce, z boku | obrót na osi poziomej |
| dziubek na obiekcie | obrót obiektu |
| dwa dziubki | obrót całej sceny: liczy się położenie rąk względem siebie, nie nadgarstek |
| pięść otwarta w „stop” i pchnięta ku kamerze | oddalenie całego układu; cofnięcie przybliża, rozłożenie palców puszcza |
| wskazanie obiektu, 0,9 s | poziom głębiej |
| dwa szczypnięcia gwałtownie i szeroko na boki | poziom głębiej |
| dwa „stop” i złożenie dłoni | poziom wyżej |
| dwa szczypnięcia od brzegów ekranu gwałtownie do środka | poziom wyżej |
| zmniejszenie oglądanego obiektu do bardzo małego, dwoma szczypnięciami albo pięścią i „stop” | poziom wyżej, obiekt wraca do swojego rozmiaru |

Chwyt zaczyna się tylko w chwili zaciśnięcia palców i tylko na kształcie obiektu. Ta sama ręka może przejść
ze szczypnięcia w dziubek i z powrotem, nie puszczając. Pięść niczego nie łapie.

Klawisze: spacja pauza, strzałki w dół i w górę poziomy, C wszystkie obiekty, N nowy obiekt, K kamera w oknie,
H lista gestów, R od nowa, D pomiary, G nagrywarka. Własny model: upuść plik `.glb` na stronę (bez kompresji Draco).

## Jak działa kalibracja

Wszystko, co zależy od osoby, leży w jednym obiekcie `Tuning` (`src/core/tuning.ts`): progi łapania, podział
szczypnięcie / dziubek, kształty otwartej dłoni i pięści, granice gwałtownych ruchów.

`HandScan` zbiera nagrania ćwiczeń, a `calibrate` szuka ustawień, przy których rozpoznawanie najczęściej ma rację:

- trzyma się wartości domyślnych i odchodzi od nich tylko wtedy, gdy to coś daje;
- sprawdza się na połowie skanu, której nie użył do dopasowania; bez zysku zostawia ustawienia domyślne;
- luźna dłoń jest w skanie po to, żeby dopasowanie nie zaczęło łapać przypadkiem.

`npm run kalibracja` próbuje tego na nagraniach z `samples/` i na sztucznie zmienionych dłoniach.
Wyniki „poza skanem” (klatki, których kalibracja nie widziała) z 30 grudnia 2026:

| Osoba | Przed | Po |
|---|---|---|
| właściciel nagrań | 99% | 99% |
| sztywniejsze palce (symulacja) | 97% | 99% |
| grubsze palce (symulacja) | 57% | 75% |
| jedno i drugie (symulacja) | 46% | 82% |

Prawdziwych rąk innych osób jeszcze nie sprawdzano.

## Użycie w innym projekcie

    npm run build:paczka
    npm pack                              # gesty-0.2.0.tgz
    npm install ./gesty-0.2.0.tgz         # w docelowym projekcie

W projekcie z Vite dopisz do `vite.config`: `optimizeDeps: { exclude: ['gesty'] }`. Bez tego tryb deweloperski
nie wstanie, bo Vite próbuje przetworzyć pliki MediaPipe.

| Wejście | Zawartość |
|---|---|
| `gesty` | kamera, śledzenie, pozy, profil |
| `gesty/calibration` | skan i dopasowanie |
| `gesty/plane` | gesty dla płaskiej mapy, tablicy, diagramu |
| `gesty/space` | gesty dla sceny 3D (wymaga `three`) |
| `gesty/ui`, `gesty/style.css` | karta prowadząca, rysunki dłoni, malowanie szkieletu |
| `gesty/vite-assets` | pliki MediaPipe z `node_modules` zamiast z CDN (tylko Vite) |

Płaska mapa, na przykład „mapa wiedzy”:

```ts
import { DEFAULT_TUNING, HandTracker, loadProfile, openCamera } from 'gesty';
import { PlaneGestures } from 'gesty/plane';
import { localAssets } from 'gesty/vite-assets';

await openCamera(video);
const tracker = await HandTracker.create({ assets: localAssets, tuning: loadProfile()?.tuning ?? DEFAULT_TUNING });
const gestures = new PlaneGestures({
  hit: (x, y) => idElementuPod(x, y),
  drag: (id, dx, dy) => przesun(id, dx, dy),
  pan: (dx, dy) => przesunMape(dx, dy),
  zoom: (factor, x, y) => skalujWokol(factor, x, y),
  open: (id) => otworz(id),
  back: () => wstecz(),
});
// W każdej klatce; prostokąt to miejsce obrazu z kamery w pikselach ekranu.
gestures.update(tracker.update(video, prostokat, now), now);
```

Na mapie szczypnięcie przeciąga element albo mapę, krótkie szczypnięcie wybiera, dwa szczypnięcia przybliżają,
przytrzymane wskazanie otwiera, a złożenie dłoni cofa. Pełny przykład ze skanem i sceną 3D: `src/playground/main.ts`.

## Kod

- `src/core/`: kamera, śledzenie, rozpoznawanie póz, `Tuning` i profil; bez three.js i bez ekranu
- `src/calibration/`: ćwiczenia, prowadzenie skanu, dopasowanie
- `src/adapters/`: co gest robi: `space.ts` w 3D, `plane.ts` na płaszczyźnie
- `src/ui/`: karta prowadząca i rysunki dłoni
- `src/topics/`: modele i widok „Świata 3D”
- `src/playground/`: pole treningowe, samouczek, nagrywarka; nie wchodzi do paczki
- `tests/`: testy na sztucznej dłoni, bez kamery i przeglądarki
- `tools/`: sprawdziany na prawdziwych nagraniach

| Polecenie | Co robi |
|---|---|
| `npm test` | testy |
| `npm run sprawdz` | puszcza nagrania z `samples/` przez rozpoznawanie |
| `npm run kalibracja` | próba kalibracji na nagraniach |
| `npm run build` | sprawdza typy i buduje pole treningowe |
| `npm start` | zbudowane pole treningowe, bez zapisywania nagrań |

Czarna dziura jest liczona z torów światła; `trace()` w `src/playground/objects/blackhole.ts` zgadza się z teorią:
pochłonięcie poniżej 2,598 r, ugięcie ≈ 2r/b.

## Prywatność

Obraz z kamery nie opuszcza komputera i nigdzie nie jest zapisywany. Profil to same liczby z ustawieniami, nazwa i data.
W trybie `npm run dev` skan i nagrywarka (G) zapisują położenia 21 punktów dłoni do `samples/`; ten folder jest poza gitem i poza paczką.

`@mediapipe/tasks-vision` jest celowo przypięte do 0.10.35: wydania od 1.0 wysyłają metryki użycia do Google
i nie mają oficjalnego wyłącznika. Model dłoni (8 MB) pobiera się z serwera Google przy uruchomieniu.
