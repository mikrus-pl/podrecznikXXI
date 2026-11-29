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
| `stage.ts` | stała część sceny: dziecko, robot, książka, drobiny w świetle, grunt, pył |
| `cloud.ts` | budowanie chmur: bryły (kula, kapsuła, zaokrąglony prostopadłościan), rurki, linie |
| `shaders.ts` | shader cząstek (przemiana, impulsy, światło, głębia ostrości) i shader planety |
| `engine.ts` | pętla, kamera, przemiany, jakość dopasowana do sprzętu, obracanie rysunku |
| `math.ts` | wektory, macierze, powtarzalny generator liczb losowych |
| `HomeHero.tsx`, `.css` | komponent strony: tytuł, pole sceny, podpis, przełączniki |

## Jak dodać rysunek

1. W `forms.ts` napisz funkcję `(n, r) => Cloud`: ma dodać do `CloudBuilder` ok. `n` punktów w układzie
   o promieniu ok. 1,3 wokół środka. Każdy punkt ma ton (−1 ciepły · 0 biały · +1 limonka), rozmiar,
   opcjonalnie normalną (wtedy bryła jest cieniowana i „pełna”) oraz przepływ – impulsy wędrujące po krzywej
   (opis kodowania jest na górze `cloud.ts`).
2. Dopisz kształt do `HERO_SHAPES` razem z funkcją `rot(t)`, która go ustawia i obraca.
3. Dopisz podpis w `catalog.ts` (ten sam `id`) z adresem istniejącej lekcji.
4. Sprawdź fakty: rysunek ma być poprawny naukowo (np. helisa DNA jest prawoskrętna, pola E i B fali są
   w zgodnej fazie). To pierwsza rzecz, którą widzi uczeń i nauczyciel.

## Zasady

- **Spokój i jeden akcent.** Cząstki są białe (chłodne), człowiek świeci ciepło, limonka oznacza energię i AI.
  Żadnych innych barw.
- **Oszczędność.** Cała animacja liczy się w shaderze wierzchołków; pętla staje, gdy sceny nie widać
  (przewinięcie, zakładka w tle) i jest ograniczona do 60 klatek/s. Słabszy sprzęt rysuje mniej cząstek
  i w niższej rozdzielczości. `prefers-reduced-motion` = jedna nieruchoma klatka. Bez WebGL – rysunek SVG.
- **Kadr ustawia CSS.** Płótno leży pod całym otwarciem, a element `.hero-stage` wyznacza pole sceny – silnik
  czyta jego położenie i tam ustawia rysunek, postaci i książkę (także po zmianie rozmiaru okna).
- **Pomiar.** W trybie deweloperskim `__hero.bench()` w konsoli zwraca średni czas klatki w milisekundach.

## Tło portalu

`components/CosmicBackground.tsx` rysuje niebo raz, na zwykłym płótnie 2D (pas Drogi Mlecznej, gwiazdy
o różnej jasności i barwie). Po narysowaniu nic się nie rusza. W kolumnie treści gwiazdy są przygaszone,
a w lekcjach całe tło jest ciemniejsze (`quiet`).
