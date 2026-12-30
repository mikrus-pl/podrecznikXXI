# Gesty: instrukcje dla agentów

Sterowanie scenami 3D gestami dłoni z kamery, wersja dla Podręcznika XXI. Najpierw przeczytaj [README.md](README.md).
Katalog ma własne `package.json` i `node_modules` (port 5191), ale portal korzysta z jego kodu: strona „Świat 3D” bierze modele
z `src/topics/` przez alias `swiat-3d` (`apps/web/vite.config.ts`), a typy ma w `apps/web/src/world3d/swiat-3d.d.ts`.
Zmiana w `TopicView`, `TOPICS`, `playground/stage.ts` albo `playground/world.ts` dotyczy więc także portalu.

**Modele tematów:** konwencje, narzędzia i zrzuty opisuje [src/topics/README.md](src/topics/README.md).

## Zasady właściciela

- Nic nie rusza samo: polecenie bez limitu czasu, znak użytkownika (spacja), odliczanie, nagranie, podgląd z powtórką.
  Druk ma rosnąć z ekranem i być czytelny z odległości.
- To rozpoznawanie dopasowuje się do człowieka. Nigdy nie mówimy, że czyjś naturalny gest jest zły.
- Na ekranie jedna rzecz naraz, po kolei.
- Obrót dwiema rękami wynika z położenia rąk względem siebie, nie z nadgarstka. Oś „butelki” to kierunek wnętrza dłoni.
- Poziomy zmieniają się po jednym.
- Bez ozdób, które wyglądają jak obiekty fizyczne: uczeń weźmie je za cząstki.

## Na co uważać

- `samples/` i `profile.json` to prywatne nagrania i ustawienia właściciela. Są poza gitem: nie dodawaj ich, nie zmieniaj
  i nie kasuj; w testach przeglądarkowych podmieniaj `/__samples` i `/__profile`.
- `@mediapipe/tasks-vision` zostaje na 0.10.35: wersje od 1.0 wysyłają metryki do Google bez wyłącznika.
- W shaderach pilnuj dziedziny `pow`, `sqrt` i `log`. Jeden piksel NaN poświata rozlewa na czarny ekran; takie błędy
  widać dopiero przy wygładzaniu krawędzi i formacie half float.

## Połączenie z portalem

- Sceny portalu są w `apps/web/src/scenes/` (React Three Fiber, zestaw w `scenes/kit/`); ta sama wersja three.js: 0.187.
- `npm run check:bundle` pilnuje, żeby strona startowa i sceny SVG nie ładowały three.js. MediaPipe (ok. 20 MB) też tylko na żądanie.
- Model dłoni pobiera się z serwera Google; na stronie dla uczniów powinien leżeć u nas.
- Niesprawdzone: telefony, słabsze komputery, ręce dzieci.
- Kamera w narzędziu dla dzieci wymaga decyzji o zgodach i informacji o prywatności.

## Sprawdzenie

`npm run typecheck && npm test && npm run build`, a po zmianach w rozpoznawaniu także `npm run sprawdz` i `npm run kalibracja`.
