# Scena otwarcia strony głównej

Na małej planecie dziecko i robot stoją przy otwartej książce. Z książki wychodzi snop światła i układa się
w kolejne rysunki z lekcji (atom, DNA, ułamek…). Przemiana rysunku w rysunek to wir tych samych cząstek.
Podpis „Rys. n” pod sceną prowadzi do lekcji, z której rysunek pochodzi.

Scena jest napisana w **czystym WebGL 1, bez three.js** – strona startowa ma zostać lekka
(`npm run check:bundle` pilnuje, żeby nie dociągała three.js). Silnik z kształtami to osobna paczka
(ok. 13 kB po kompresji), ładowana dynamicznie tylko na stronie głównej.

## Pliki

| plik | co w nim jest |
|---|---|
| `catalog.ts` | podpisy rysunków (tytuł, przedmiot, klasa, adres lekcji) – lekkie, ładowane od razu |
| `forms.ts` | kształty rysunków jako chmury punktów + ich ustawienie i ruch (`HERO_SHAPES`) |
| `stage.ts` | stała część sceny: dziecko i robot (na szkielecie, z pozami), książka, drobiny w świetle, grunt, pył |
| `cloud.ts` | budowanie chmur: bryły (kula, kapsuła, zaokrąglony prostopadłościan), rurki, linie |
| `shaders.ts` | shader cząstek (przemiana, impulsy, światło, głębia ostrości) i shader planety |
| `engine.ts` | pętla, kamera, przemiany, jakość dopasowana do sprzętu, obracanie rysunku |
| `math.ts` | wektory, macierze, powtarzalny generator liczb losowych |
| `HomeHero.tsx`, `.css` | komponent strony: tytuł, pole sceny, podpis, przełączniki |
| `HeroFilm.tsx`, `.css` | ta sama scena jako film do nagrania (strona `/film`, tylko tryb deweloperski) |
| `ParticleFigure.tsx`, `.css` | rysunek z cząstek do lekcji (ten sam silnik, tryb `figure`) |

## Jak dodać rysunek

1. W `forms.ts` napisz funkcję `(n, r) => Cloud`: ma dodać do `CloudBuilder` ok. `n` punktów w układzie
   o promieniu ok. 1,3 wokół środka. Każdy punkt ma ton (−1 ciepły · 0 biały · +1 limonka), rozmiar,
   opcjonalnie normalną (wtedy bryła jest cieniowana i „pełna”) oraz przepływ – impulsy wędrujące po krzywej
   (opis kodowania jest na górze `cloud.ts`).
2. Dopisz kształt do `HERO_SHAPES` razem z funkcją `rot(t)`, która go ustawia i obraca.
3. Dopisz podpis w `catalog.ts` (ten sam `id`) z adresem istniejącej lekcji.
4. Sprawdź fakty: rysunek ma być poprawny naukowo (np. helisa DNA jest prawoskrętna, pola E i B fali są
   w zgodnej fazie). To pierwsza rzecz, którą widzi uczeń i nauczyciel.

## Postaci: szkielet, pozy i gest po kliknięciu

Dziecko i robot są zbudowane z brył przypiętych do **kości** (`KID_BONES`, `ROBOT_BONES` w `stage.ts`): kość to odcinek
od stawu do stawu, a poza (`Aims`) mówi, dokąd mają wskazywać wybrane kości. Funkcja `rig()` wylicza z tego
przekształcenie każdej kości, a `scatter()` stosuje je do cząstek danej części ciała.

- **Proporcje dziecka** są zapisane przy stawach (`K`): wzrost to ok. 4,7 wysokości głowy, ręka od barku do czubka
  palca – ok. 43% wzrostu. Zmieniając postać, pilnuj tych liczb; zbyt długa ręka od razu rzuca się w oczy.
- **Dwie pozy, te same cząstki.** `kid(n, r, "stoi")` i `kid(n, r, "gest")` zużywają te same liczby losowe
  (ukryte punkty odrzucamy zawsze w pozie podstawowej), więc cząstka nr k jest w obu pozach tym samym miejscem
  na ciele. Przejście między pozami to zwykła przemiana cząstek w shaderze – bez wiru (`chaos: 0`).
- **Gest** (`kidGesture`, `robotGesture` w `engine.ts`) to kilka liczb w funkcji czasu: uniesienie, rozciągnięcie
  w pionie (objętość zostaje), udział pozy „gest”, obrót wokół własnej osi i rozbłysk. Dziecko robi przysiad,
  podskakuje z rękami w górze i ląduje z ugięciem; robot robi piruet z ręką w górze. Całość trwa ok. sekundy.
- **Kliknięcie** rozpoznaje silnik: rzutuje prostokąty postaci na ekran (`hit`) i odróżnia kliknięcie od
  przeciągnięcia rysunku. Nad postacią kursor zmienia się w rączkę. Przy „ogranicz ruch” gestów nie ma.
- W konsoli (tryb deweloperski): `__hero.poke("kid")` albo `__hero.poke("robot")`.

## Rysunek z cząstek w lekcji

Ten sam silnik rysuje ilustracje w lekcjach – sam kształt, bez planety i postaci (`mode: "figure"`).

- `ParticleFigure.tsx` – komponent: lista kształtów (`figures`) i bieżący (`current`); zmiana to przemiana cząstek.
- Scena lekcji – `scenes/<przedmiot>/<nazwa>-z-czastek.scene.tsx` – czyta krok przewodnika
  (`useSceneValue("ksztalt", …)`) i przekazuje nazwę kształtu. W YAML-u lekcji: `steps` z `state: { ksztalt: … }`.
- **Gdzie trzymać kształty.** Nowe kształty do lekcji pisz **w pliku sceny** i przekaż je komponentowi
  w `shapes` (wzór: `scenes/fizyka/galaktyki-z-czastek.scene.tsx`). Ładują się wtedy tylko z tą lekcją, a paczka
  strony głównej nie rośnie. Do `forms.ts` trafiają wyłącznie kształty sceny otwarcia i ich warianty
  (np. `magnes-stol`), bo korzystają z tych samych generatorów.
- **Bryły potrzebują większych cząstek.** Cząstka o `size: 1` ma na ekranie ok. 2 px. Linie, rurki i chmury
  wyglądają dobrze przy 0,4–0,9, ale duża gładka powierzchnia (krwinka, chromosom, płat jądra) przy takich
  rozmiarach jest rzadką siatką kropek – daj jej 1,3–1,9 i normalne (`n`), żeby była cieniowana.
- **Wklęsłości i przekroje.** Samo światło słabo pokazuje wgłębienie; pomaga przyciemnienie go (mniejszy `size`)
  i osobny krok z przekrojem – wzór: krwinka czerwona w `scenes/biologia/krwinki-z-czastek.scene.tsx`.
- **Rodzina kształtów** (`family` w `HERO_SHAPES`): warianty tego samego rysunku budowane z tym samym ziarnem –
  cząstka nr k jest w każdym wariancie tą samą cząstką, więc przejście jest płynne, bez wiru (helisa DNA rozkręca
  się w drabinę, w neuronie zapalają się dendryty albo akson, w fali – jedno z pól).
- **Kiedy tak, kiedy nie.** Rysunek z cząstek jest do oglądania: pokazuje budowę, kształt, przemianę.
  Tam, gdzie uczeń ma coś ustawiać, mierzyć albo liczyć, zostają zwykłe sceny z kontrolkami.
- W lekcji kształt nie może wprowadzać w błąd przez ruch: np. fala ma tam stałe ustawienie
  (pole elektryczne w pionie), a w scenie otwarcia obraca się dla efektu.

- **Poza lekcjami.** Ten sam komponent rysuje falę w próbce lekcji na stronie głównej (`components/HomeDemo.tsx`,
  kształty `widmo-1…7` – ta sama fala o siedmiu długościach). Dwa ustawienia przydają się w takich pokazach:
  `morphSeconds` (krótsza przemiana, gdy kształt zmienia się pod palcem) i `frame` (kadr dla płaskich, szerokich
  kształtów, żeby wypełniały pole).

Gotowe: `chemia/atom-z-czastek`, `biologia/dna-z-czastek`, `biologia/neuron-z-czastek`, `fizyka/fala-z-czastek`,
`fizyka/magnes-z-czastek`, `fizyka/galaktyki-z-czastek`, `biologia/krwinki-z-czastek`, `biologia/chromosomy-z-czastek`.

## Film ze sceny otwarcia

Tę samą scenę da się nagrać jako krótki film na media społecznościowe: sama scena na środku kadru, jeden obrót
całej planety, cztery rysunki (po jednym z każdego przedmiotu), na końcu podskok dziecka i piruet robota, a na dole
adres portalu.

```bash
npm run dev                         # film nagrywa się ze strony /film serwera deweloperskiego
npm run film                        # filmy/podrecznik-xxi-poziom.mp4 (1920×1080) i …-pion.mp4 (1080×1920)
npm run film -- pion                # tylko jeden format
npm run film -- --klatki=3,7.5,14   # zamiast filmu kadry PNG z podanych sekund – szybki podgląd po zmianie
npm run film -- --tylko-social      # bez nagrywania: same wersje do serwisów z gotowych plików
npm run film -- --petla             # wersja zapętlona: …-poziom-petla.mp4 i …-pion-petla.mp4 (opis niżej)
```

Jest też dłuższy **film o projekcie** (`npm run film -- --promo`): ta scena na otwarcie i zakończenie, a między
nimi mapa gotowych podręczników i dwie lekcje z prawdziwymi panelami w ruchu. Ma własny folder i opis:
`../film/README.md`.

Każdy format powstaje w dwóch plikach: `podrecznik-xxi-<format>.mp4` to pełna jakość (60 kl./s, ok. 30 Mb/s, bez
dźwięku – do montażu i archiwum), a `…-social.mp4` to wersja do wrzucenia na Facebooka, X i LinkedIna (30 kl./s,
ok. 8 Mb/s, czyli kilkanaście MB, z cichą ścieżką dźwięku). Pełna jakość bywa dla serwisów za ciężka: LinkedIn
przyjmuje strumień do 25–30 Mb/s, a Facebook zaleca 30 kl./s.

- `HeroFilm.tsx` – strona `/film` (tylko tryb deweloperski, do builda nie trafia) i **przebieg filmu** w stałej
  `FILM`: długość, rysunki, chwile przemian, obrót, gesty (wersja zapętlona: stała `LOOP`, strona `/film?petla`).
  Otwarta w przeglądarce odtwarza film na żywo; kadr dopasowuje się do okna (poziomy albo pionowy). W pionie adres
  stoi wyżej, bo dół kadru zasłaniają w aplikacjach przyciski i podpis.
- `scripts/film.mjs` – nagranie. Chrome bez okna otwiera `/film?nagranie`, a skrypt przesuwa film **klatka po klatce**
  (`window.__film.frame()`), robi zrzut i podaje go do ffmpeg. Czas filmu nie zależy od szybkości sprzętu.
  Wymaga Chrome i ffmpeg; folder `filmy/` nie jest wersjonowany.
- W silniku służą do tego trzy metody: `setOrbit(yaw, pitch, zoom)` – obrót całej sceny wokół osi planety
  (kamera okrąża scenę, pył i niebo stoją, światło kierunkowe idzie za kamerą), `step(dt)` – jedna klatka
  o zadanym kroku czasu (`step(dt, false)` liczy stan bez rysowania), `restart()` – scena od początku.
  Opcja `quality: 1` narzuca pełną liczbę cząstek bez względu na rozmiar okna – potrzebuje jej film o projekcie,
  którego kadr jest mały w pikselach CSS (silnik wziąłby go za telefon).
- **Adres na dole** ma wyglądać jak część sceny, a nie naklejka: krój i barwy znaku marki (nazwa biała, końcówka
  w limonce, przedrostek przygaszony), litery lekko jaśniejsze u góry, miękka poświata jak cząstki. Przy wejściu
  napis łapie ostrość, a gdy rysunek się domyka i scena rozbłyska, jaśnieje też poświata napisu (`flashLevel`
  silnika). Styl jest w `HeroFilm.css`, tekst adresu – w stałej `ADDRESS`.
- **Postać za postacią.** Cząstki tylko dodają światło, więc nic niczego nie zasłania. Gdy scena jest obrócona
  bokiem i jedna postać staje za drugą, silnik przygasza tę tylną – inaczej oczy robota świeciłyby na głowie dziecka.
- **Rysunki do filmu muszą być zwarte.** Przy obrocie planety rysunek ustawia się też bokiem do widza; długa fala
  wychodzi wtedy poza pionowy kadr. Stąd w filmie atom, DNA, magnes i ostrosłup.

### Wersja zapętlona

`npm run film -- --petla` nagrywa osobny film do odtwarzania w kółko: `podrecznik-xxi-<format>-petla.mp4`
i `…-petla-social.mp4`. Zaczyna się od gotowej sceny (postaci, książka, pierwszy rysunek), trwa 16 s i kończy się
tak, że ostatnia klatka przechodzi w pierwszą bez skoku. Podgląd na żywo: `/film?petla`.

Nie ma tu przenikania obrazu ani montażu – scena jest po prostu **okresowa**: po 16 s wszystko wraca dokładnie
do tego samego stanu. Składa się na to kilka rzeczy:

- **Przebieg** (stała `LOOP` w `HeroFilm.tsx`): planeta robi cały obrót – zwalnia, gdy stoi przodem, ale nie
  staje; są cztery przemiany, z których ostatnia wraca do pierwszego rysunku; gesty postaci są zaraz po starcie.
  Zdarzenia są przypisane do numerów klatek, więc każdy obieg jest taki sam co do klatki.
- **Zegary rysunków.** Obrót rysunku (`rot(t)`) liczy się od środka czasu, w którym rysunek jest na ekranie, a zegar
  cofa się o okres wtedy, gdy rysunku nie widać. Rysunek wraca więc w każdym obiegu ustawiony tak samo.
- **Silnik z opcją `loopSeconds`** dopisuje do shaderów `#define LOOP`. Drżenie i migotanie cząstek, impulsy
  na krzywych, kręgi na gruncie i smugi w snopie zaokrąglają wtedy tempo tak, żeby w okresie zmieściła się
  całkowita liczba drgań (makra `FREQ` i `RATE` w `shaders.ts`). Pył nie może odpłynąć na dobre, więc każda drobina
  dryfuje przez jeden okres, gaśnie, wraca i jaśnieje znowu – każda w innej chwili. Bez tej opcji shadery liczą
  dokładnie to, co wcześniej.
- **Rozbieg.** Przed pierwszą klatką scena przechodzi bez rysowania wejście i jeden pełny obieg, żeby rozbłysk
  i gesty były w tym samym stanie, w jakim będą na końcu każdego następnego obiegu.
- **Kontrola szwu.** Po nagraniu skrypt robi jeszcze jedną klatkę – pierwszą następnego obiegu – i porównuje ją
  z pierwszą klatką filmu. Mają być niemal identyczne (ok. 80 dB i więcej; sąsiednie klatki mają ok. 40 dB).
  Przy gorszym wyniku skrypt ostrzega i kończy się kodem 6. Jeśli dodasz do sceny coś, co zależy od czasu,
  tu wyjdzie, czy pętla nadal się domyka.

## Zasady

- **Spokój i jeden akcent.** Cząstki są białe (chłodne), człowiek świeci ciepło, limonka oznacza energię i AI.
  Żadnych innych barw.
- **Oszczędność.** Cała animacja liczy się w shaderze wierzchołków; pętla staje, gdy sceny nie widać
  (przewinięcie, zakładka w tle) i jest ograniczona do 60 klatek/s. Słabszy sprzęt rysuje mniej cząstek
  i w niższej rozdzielczości. `prefers-reduced-motion` = jedna nieruchoma klatka. Bez WebGL – rysunek SVG.
- **Kadr ustawia CSS.** Płótno leży pod całym otwarciem, a element `.hero-stage` wyznacza pole sceny – silnik
  czyta jego położenie i tam ustawia rysunek, postaci i książkę (także po zmianie rozmiaru okna).
- **Pomiar.** W trybie deweloperskim `__hero.bench()` (scena otwarcia) i `__figure.bench()` (rysunek w lekcji)
  w konsoli zwracają średni czas klatki w milisekundach i przesuwają animację o podaną liczbę klatek.

## Tło portalu

`components/CosmicBackground.tsx` rysuje niebo raz, na zwykłym płótnie 2D (pas Drogi Mlecznej, gwiazdy
o różnej jasności i barwie). Po narysowaniu nic się nie rusza. W kolumnie treści gwiazdy są przygaszone,
a w lekcjach całe tło jest ciemniejsze (`quiet`).
