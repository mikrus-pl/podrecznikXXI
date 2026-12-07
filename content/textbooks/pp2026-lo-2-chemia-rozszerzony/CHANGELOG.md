# Chemia, klasa II LO, zakres rozszerzony (PP 2026) – `pp2026-lo-2-chemia-rozszerzony`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.2.0] – 2026-12-07

### Dodano
- Przegląd merytoryczny i sceny – 29 osadzeń (wcześniej 11), w tym dziesięć nowych scen:
  - `chemia/kinetyka-profil-energetyczny` – Eₐ, ΔH i katalizator na wykresie energetycznym.
  - `chemia/rownowaga-le-chatelier` – N₂O₄ ⇌ 2 NO₂: dochodzenie do równowagi, iloraz Q a stała K, reguła przekory.
  - `chemia/ostwald-rozcienczanie` – przy rozcieńczaniu słabego kwasu α rośnie, a [H₃O⁺] maleje.
  - `chemia/ph-mieszanie-kwasu-z-zasada` – nadmiar jonów, pH i barwa wskaźnika po zmieszaniu.
  - `chemia/bronsted-hydroliza-soli` – przeniesienie protonu w sprzężonych parach, odczyn roztworów soli.
  - `chemia/iloczyn-rozpuszczalnosci-ks` – Qₛ a Kₛ na skali logarytmicznej, efekt wspólnego jonu.
  - `chemia/amfoterycznosc-hydroksokompleksy` – osad w nadmiarze zasady i próba dwóch probówek.
  - `chemia/stopnie-utlenienia-drabina` – kto może być utleniaczem, a kto reduktorem; dysproporcjonowanie; MnO₄⁻ w trzech środowiskach.
  - `chemia/redoks-potencjaly` – kierunek reakcji z E°, bilans elektronów, schemat ogniwa i SEM.
  - `chemia/korozja-powloki` – stal bez powłoki, z powłoką cynkową i cynową.
- „Przypomnij sobie w obrazie” w powtórce.

### Zmieniono
- Usunięto ramki „Szkic roboczy” i dopiski o szkicu; lekcje mają status `recenzja`; nagłówki i tytuły widżetów bez wzorów.
- Opcjonalne parametry w scenach wspólnych: `egzo-i-endo` (doświadczenia z saletrą i magnezem), `sole-skladanka` (wodorosole i hydroksosole); dawne lekcje działają jak wcześniej.

### Poprawiono
- Fe³⁺ z NaOH (brunatny osad, nie bezbarwny kompleks), spadek temperatury przy rozpuszczaniu saletry, metoda Bayera, powłoka cynkowa zamiast „ochrony anodowej”, napięcie ogniwa Volty w scenie.

## [0.1.0] – 2026-12-06

### Dodano (wyłącznie jako szkice – przed przeglądem wizualizacji Opus 5.5)
- Pierwszy pełny szkic podręcznika klasy II LO w zakresie rozszerzonym (obecna podstawa programowa 2026/27): 4 rozdziały i 16 lekcji o statusie `szkic`, pokrywających 100% wymagań działów IV, VI, VII, VIII i IX:
  - Rozdział 1 – Kinetyka, energetyka reakcji i równowaga chemiczna (3 szkice lekcji).
  - Rozdział 2 – Reakcje w roztworach wodnych: dysocjacja, Brønsted, pH i Ks (4 szkice lekcji).
  - Rozdział 3 – Systematyka związków nieorganicznych: tlenki, wodorki, wodorotlenki, kwasy i sole (4 szkice lekcji).
  - Rozdział 4 – Reakcje redoks, elektrochemia, ogniwa i powtórka klasy II (5 szkiców lekcji).
- Tymczasowo osadzono wyłącznie istniejące, zweryfikowane sceny z biblioteki chemii; pełna lista brakujących i wymagających rozbudowy wizualizacji rozszerzonych dla Opus 5.5 znajduje się w `docs/ANIMACJE-LO-CHEMIA-ROZSZERZONY.md`.
