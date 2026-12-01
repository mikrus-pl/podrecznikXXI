# Ikony przedmiotów

Każdy przedmiot ma mały animowany rysunek nawiązujący do tego, czego się na nim uczy: w fizyce kołysze się wahadło,
w matematyce z koła wysuwa się jedna szósta. Ikonę widać na półce przedmiotów (72 px, w ruchu), w menu bocznym
(44 px, nieruchoma) i na liście „w przygotowaniu” (30 px, nieruchoma).

Podgląd wszystkich: `/podreczniki/ikony`. Wybrane i zatrzymane w danej sekundzie: `/podreczniki/ikony?only=fizyka,chemia&t=2.5`.

## Plik

- `icons/<id-przedmiotu>.tsx` – domyślny eksport: komponent zwracający **zawartość** SVG (fragment albo `<g>`), bez znacznika `<svg>`.
  Rejestracja jest automatyczna po nazwie pliku (id przedmiotu z `content/catalog/subjects.json`).
- `icons/<id-przedmiotu>.css` – animacje tej ikony, importowane w pliku `.tsx`.
- Wzorce: `icons/matematyka.*`, `icons/fizyka.*`.

## Płótno i kreska

- Płótno `0 0 48 48`. Rysunek mieści się w polu 4…44 – także w skrajnych klatkach animacji. Większy wymiar rysunku
  ma 34–40 jednostek, środek ciężkości leży blisko (24, 24).
- Kreskę ustawia rama: kolor przedmiotu, grubość 2, zaokrąglone końce i łączenia, bez wypełnienia. Nie zmieniaj grubości
  (wyjątek: klasa `si-thin` – 1,5 – dla drobnego detalu).
- Jeden główny przedmiot z treści lekcji, 5–12 elementów. Musi być czytelny przy 30 px: szczeliny węższe niż 2 jednostki się zlewają.

## Kolor – tylko gotowe klasy

| klasa      | co daje                                                    |
| ---------- | ---------------------------------------------------------- |
| (brak)     | kreska w kolorze przedmiotu                                |
| `si-dim`   | drugi plan (kreska albo wypełnienie o sile 0,42)           |
| `si-soft`  | delikatna plama koloru, bez obrysu                         |
| `si-fill`  | pełne wypełnienie, bez obrysu – akcent, zwykle to, co się rusza |
| `si-on`    | detal narysowany na pełnym wypełnieniu                     |

Bez własnych kolorów, gradientów, filtrów, cieni, `<text>`, liter i cyfr. Każda ikona ma przynajmniej jeden akcent `si-fill`.
`<clipPath>` wolno, ale z identyfikatorem z `useId()` (ta sama ikona bywa na stronie kilka razy).

## Ruch

- Jedna myśl: pokaż to, co się w przedmiocie **dzieje** (wahadło się kołysze, bąbelki unoszą się w kolbie), a nie „machanie”.
- Tylko `transform`, `opacity`, `stroke-dashoffset` i `stroke-dasharray`. `transform-origin` w jednostkach płótna, np. `24px 7px`.
- Spokojnie: pętla 5–9 s z chwilą odpoczynku (ruch wahadłowy może być krótszy, z `alternate`), `ease-in-out`,
  małe amplitudy, bez migania i bez skoku na styku pętli.
- **Stan bazowy (bez animacji) to pełny, gotowy rysunek, a klatki 0% i 100% są mu równe.** Ikona bywa nieruchoma
  (menu, listy, ograniczony ruch w systemie) i wtedy widać właśnie stan bazowy.
- Nazwy klas i `@keyframes` zaczynaj od `si-<id>-`. Reguł `prefers-reduced-motion` ani `animation-play-state` nie dopisuj – są wspólne.
