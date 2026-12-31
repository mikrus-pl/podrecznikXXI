# Sceny interaktywne (widżet `scene`)

Scena to komponent React, który rysuje model – w **three.js** (przez React Three Fiber + drei) albo w **SVG**.
Lekcja osadza ją widżetem `scene` (opis YAML: `docs/CONTENT_GUIDE.md` §5). Żywe przykłady: portal → `/pracownia`.

```
apps/web/src/scenes/
  kit/                         ← wspólny zestaw (nie zmieniaj bez uzgodnienia – używają go wszystkie przedmioty)
  biologia/pantofelek.scene.tsx    ← wzorzec 3D: organizm z klikalną budową i animowanymi procesami
  matematyka/budowa-ulamka.scene.tsx ← wzorzec 2D (SVG)
  <przedmiot>/<nazwa>.scene.tsx    ← Twoje sceny; w lekcji: model: <przedmiot>/<nazwa>
```

- Plik **`*.scene.tsx`** z **domyślnym eksportem** komponentu = scena. Rejestracja jest automatyczna (`registry.ts`).
- Pliki pomocnicze (wspólne kształty dla kilku scen przedmiotu) nazywaj bez `.scene`, np. `biologia/cell-parts.tsx`.
- Identyfikatory: `kebab-case`, bez polskich znaków. Każdy przedmiot ma swój katalog – pracuj tylko w swoim.
- **Treść jest w YAML-u lekcji, nie w kodzie.** Scena zna tylko `id` elementów; nazwy, opisy i kroki pisze autor lekcji.

## Szablon sceny 3D

```tsx
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";
import { Part, PartMaterial, SceneCanvas, useSceneClock, useSceneValue } from "../kit";

function Model() {
  const clock = useSceneClock();             // czas animacji; staje przy prefers-reduced-motion
  const beating = useSceneValue("beating", false); // wartość z `params` / `state` kroku w YAML
  const heart = useRef<Mesh>(null);
  useFrame(() => {
    const s = beating ? 1 + 0.08 * Math.sin(clock.current * 6) : 1;
    heart.current?.scale.setScalar(s);
  });
  return (
    <>
      <Part id="blona" shell anchor={[0, 1.1, 0.4]}>        {/* „skorupa”: klik przechodzi do środka */}
        <mesh>
          <sphereGeometry args={[1.2, 64, 48]} />
          <PartMaterial color="#8fe9ff" glass opacity={0.25} />
        </mesh>
      </Part>
      <Part id="jadro" anchor={[0, 0, 0.5]}>                 {/* anchor = znacznik + punkt dla kamery */}
        <mesh ref={heart}>
          <sphereGeometry args={[0.4, 48, 32]} />
          <PartMaterial color="#ff4f8b" />
        </mesh>
      </Part>
    </>
  );
}

export default function MojaScena() {
  return (
    <SceneCanvas camera={[0, 1, 6]} focusDistance={3}>
      <Model />
    </SceneCanvas>
  );
}
```

## Zestaw (`../kit`)

| element | do czego |
|---|---|
| `<SceneCanvas camera target fov minDistance maxDistance autoRotate spin swing focusDistance lockRotation maxPolarAngle lights gestureHint>` | płótno: kamera (obracanie, przybliżanie), światła i odbicia w stylu portalu, wybieranie elementów, przeloty kamery w przewodniku. Ładuje się dopiero przy ekranie. |
| `<Part id anchor shell layer>` | element do klikania. `anchor` = miejsce numerowanego znacznika i cel kamery. `shell` = skorupa (błona, ściana) wybierana tylko, gdy pod kursorem nie ma nic innego; `layer` = priorytet (domyślnie 10, shell 0). |
| `<PartMaterial color glow baseGlow opacity glass …>` | materiał, który świeci po wybraniu, przygasa, gdy wybrano inny. `glass` = półprzezroczysta, opalizująca powłoka. Przyjmuje wszystkie propsy `meshPhysicalMaterial`. |
| `useScene()` | stan: `active`, `hovered`, `focus`, `step`, `state`, `motion`… |
| `useSceneValue(key, domyślna)` | wartość z `params`/`state` kroku/`controls` – tak scena reaguje na przewodnik i suwaki. |
| `useScene().setValue(key, v)` | scena sama zmienia wartość (np. klocki policzyły się same, uczeń kliknął koralik) – suwak o tym `id` przesunie się razem z modelem. |
| `useFitScale(width, distance, { height })`, `<Fit width distance>` | zmniejsza szeroki model, gdy płótno jest wąskie (panel obok, telefon). |
| `portraitDolly(aspect)`, `FRAME_ASPECT` | ile razy dalej staje kamera na wąskim płótnie – `SceneCanvas` robi to sam, `useFitScale` to uwzględnia. |
| `useSceneClock(speed)` | zegar animacji (ref, sekundy). Wywołaj przed własnym `useFrame`. |
| `damp(x, cel, dt, λ)`, `smooth(t)` | płynne przejścia. |
| `blobGeometry(deform)` / `useBlob` | bryły organiczne z deformowanej kuli (komórki, narządy, organelle). |
| `sampleSurface(geo, n, seed)` | punkty na powierzchni (rzęski, kosmki, receptory) – rysuj je `instancedMesh`. |
| `seeded(seed)` | powtarzalne „losowanie” układu. |
| `alignY(dir)` | kwaternion ustawiający walec/stożek wzdłuż wektora. |
| `<Arrow from to color width head>` | strzałka 3D: siła, prędkość, kierunek przepływu, promień światła. |
| `<SvgStage viewBox>`, `<SvgPart id anchor>` | to samo dla rysunków 2D (SVG). |

**Rysunek z cząstek** (styl sceny otwarcia strony głównej): do ilustracji, które się ogląda, a nie ustawia – budowa,
kształt, przemiana. Scena to kilka linijek z `<ParticleFigure>` (`apps/web/src/hero/`, bez three.js); wzorzec:
`chemia/atom-z-czastek.scene.tsx`, opis: `apps/web/src/hero/README.md`.

**Model ze „Świata 3D”** (`gesty/src/topics/`) w lekcji: gdy temat ma już gotowy model z pokazem krok po kroku. Scena pokazuje
plakat, a model wczytuje się po kliknięciu; wzorzec: `fizyka/slonce-znika.scene.tsx`. Kroki i podpisy są w modelu, więc w YAML-u
lekcji wystarczą `model`, `title`, `caption` i `height`.

Numerowane znaczniki elementów rysuje widżet (nakładka DOM nad płótnem) – wystarczy `anchor` w `<Part>`.
**Telefon:** kadr (`camera`, `target`, `distance` w krokach) ustawiaj na komputerze – płótno obok panelu kroków ma
proporcje ok. 1,1 : 1. Na węższym płótnie `SceneCanvas` sam odsuwa kamerę tak, żeby w poziomie mieściło się tyle samo
modelu, a wysokość płótna jest ograniczona do jego szerokości. Sprawdź scenę w podglądzie telefonu (375 px).
Krok przewodnika może ustawić własną odległość kamery od elementu: `distance` w YAML-u kroku.

Z `@react-three/drei` można używać m.in. `Html`, `Line`, `QuadraticBezierLine`, `RoundedBox`, `Float`, `Instances`.
**Nie używaj** `Text`/`Text3D` (pobierają fonty z internetu) ani presetów `Environment` (pobierają pliki HDR) –
podpisy rób przez `Html` albo zostaw je w panelu widżetu. Żadnych zewnętrznych modeli i tekstur z internetu
(licencje!) – wszystko budujemy z prymitywów i geometrii proceduralnej; tekstury rysuj w `CanvasTexture`.

## Zasady

- **Jedna scena = jedna idea.** Lepiej trzy proste sceny niż jedna, która pokazuje wszystko.
- **Proces = `state`.** Animacje procesu (bicie serca, przepływ prądu, spadanie ciała) włączaj wartością z kroku
  przewodnika (`useSceneValue`), żeby autor lekcji mógł opowiadać proces krok po kroku.
- **Styl:** ciemne tło (daje widżet), neonowe kolory portalu – `#c6ff3d` lime, `#38e8ff` cyan, `#8b6cff` violet,
  `#ff4f8b` pink, `#ffcc33` sun, `#2ee59d` mint – oraz kolor przedmiotu. Powłoki i naczynia `glass`, struktury
  wewnętrzne pełne i nasycone. Kształty miękkie, zaokrąglone, z dużą liczbą segmentów.
- **Wydajność:** do ~100 tys. trójkątów, rzeczy powtarzalne przez `instancedMesh`, zero `new` w `useFrame`
  (obiekty pomocnicze twórz w `useMemo`), dekoracje (`points`, cząstki) z `raycast={() => null}`.
- **Sceny SVG bez three.js.** Scena SVG pobiera tylko mały chunk zestawu, jeśli nie importuje (także pośrednio)
  niczego z `three` ani `@react-three` – z `../kit` bierz `SvgStage`, `SvgPart`, `useScene`, `useSceneValue`,
  `seeded`, `smooth`. Wspólny plik przedmiotu z pomocnikami i dla SVG, i dla 3D rozbij na dwa (czyste funkcje
  osobno), inaczej każda scena SVG ściąga three.js (~200 KB). Sprawdza to `npm run build && npm run check:bundle`.
  W matematyce: sceny SVG importują z `matematyka/wspolne-2d.ts` (kolory rzędów, liczby po polsku, `useTween`),
  sceny 3D z `matematyka/wspolne.tsx` (to samo plus kratka klocków i podpisy nad modelem).
  W fizyce: sceny SVG importują z `fizyka/svg-wspolne.ts` (paleta `F` zgodna z kolorami scen 3D, bez three.js),
  a nie z `fizyka/lab` ani `fizyka/em`, które ciągną R3F.
  W chemii: `chemia/svg-wspolne.tsx` (paleta `C` z kolorami pierwiastków i cząstek, `Wzor` – wzory z indeksami,
  `Atom` z ładunkiem jonu, `Wiazanie`, `Zlewka`, `mieszajKolor`), też bez three.js.
- **Hooki zawsze, bez warunku.** `useSceneValue` (i każdy inny hook) wywołuj na początku komponentu, zanim użyjesz
  wyniku w warunku: `const f3In = useSceneValue("f3", 0); const f3 = lewa === "zgodna" ? 0 : Number(f3In);`.
  Zapis `cond ? x : useSceneValue(…)` albo `cond && useSceneValue(…)` zmienia liczbę hooków między krokami
  przewodnika – React zgłasza wtedy błąd kolejności hooków i scena potrafi się wysypać.
- **Ruch:** licz czas z `useSceneClock()` – wtedy animacja staje u osób z włączonym ograniczeniem ruchu.
- **Własna pętla animacji:** upływ czasu licz jako `Math.max(0, now - t0)` – znacznik czasu pierwszej klatki bywa
  wcześniejszy od chwili, w której efekt zapisał `t0`, a ujemny czas kończy się np. ujemnym indeksem tablicy.
  Animacja po zmianie stanu ma się sama zatrzymać (scena w spoczynku nie zużywa procesora).
- **Przycisk, który uruchamia animację, musi ją też zatrzymać.** Jeśli przebieg trwa dłużej niż ok. 2 s, przycisk
  w trakcie zmienia się w „pauza” (albo „stop” – np. dla dźwięku), po pauzie w „dalej”, a po końcu wraca do swojej
  nazwy. Gotowe odtwarzacze: `usePlayer` w `fizyka/rozpad-jadra-wspolne.tsx`, `usePlayhead` w `fizyka/kolejka-energii-wspolne.tsx`,
  `useRun` + przycisk SVG `Btn` w `fizyka/dzialo-newtona-wspolne.tsx`, `usePlay` (start / pauza / dalej / od nowa)
  + `Guzik` w `biologia/kosc-laboratorium-wspolne.tsx` – wszystkie bez three.js. Nie pisz kolejnego; jeśli żaden
  nie pasuje, rozszerz najbliższy o opcję z zachowaniem dotychczasowego działania.
- **Przygaszanie robi zestaw.** `SvgPart` sam przygasza elementy poza fokusem i wyborem (klasa `is-dimmed`).
  Nie dokładaj wewnątrz `SvgPart` własnego `opacity` zależnego od `scene.active`/`scene.focus` – oba przyciemnienia
  się mnożą i liczby poza fokusem znikają.
- **Kontrolka nie może zdradzać odpowiedzi.** Gdy scena coś zakrywa (zagadka „oblicz trzecią liczbę”), osadź ją
  bez suwaka zakrytej wartości – wartości ustaw w `state` kroków (klucze spoza `controls` też działają).
- **Poprawność merytoryczna:** proporcje i kolory mogą być umowne, ale budowa i kolejność etapów – zgodne z wiedzą.
  Umowność warto nazwać w lekcji („model nie zachowuje proporcji”).
- **Wspólny język w obrębie przedmiotu.** Gdy kilka scen pokazuje to samo pojęcie, te same rzeczy muszą wyglądać
  tak samo. Fizyka: `fizyka/em.tsx` (ładunek dodatni różowy, ujemny niebieski, pole elektryczne żółte, magnetyczne
  fioletowe, energia limonkowa; `ArrowField`, `useFatSegments`, `useDrag`, `writeWavePacket`). Spokojnie:
  2–3 kolory znaczeniowe na scenę.
- **Sprawdzanie:** `npm run content:validate` (czy `id` z YAML są w scenie), `npm run typecheck`, a potem podgląd
  lekcji w portalu. Po zmianach w scenie czasem trzeba odświeżyć stronę (HMR potrafi zostawić stary stan płótna).
- **Scena płaska nie musi się obracać.** Gdy model jest w gruncie rzeczy płaski (taśma, skala, wykres), daj
  `lockRotation`, a przeciąganie wykorzystaj do czegoś użytecznego – w `fizyka/widmo` przeciągnięcie w bok przesuwa
  taśmę. Powiedz o tym w `gestureHint` (podpowiedź pod sceną).
- **Ma być widać, gdzie kliknąć.** Jeśli uczeń wybiera jeden z kilku wariantów (rodzaj fali, tryb), daj mu przyciski
  (`controls` typu `choice`) pod rysunkiem, a nie tylko ikony w scenie; scena może uzgadniać taki wybór z suwakiem
  (wzór: `pasmo` ↔ `miejsce` w `fizyka/widmo`). Numerowane znaczniki wyłącz (`markers: false` w YAML-u), gdy
  zasłaniałyby rysunek.
