# Plan prac — kolejna faza: zespoły przedmiotowe

Stan na 2026-11-29: portal, API, format treści i baza wiedzy są gotowe. Baza wiedzy zawiera 188 zestawów wymagań
(15 058 wymagań) dla SP i LO w wersjach pp2024–pp2027. Jest **15 podręczników** i **609 lekcji**, z czego **564**
mają scenę interaktywną (widżet `scene`); w `apps/web/src/scenes/` jest 295 scen (matematyka 125, fizyka 65,
biologia 72, chemia 33). Wszystkie podręczniki mają komplet lekcji z rozkładu tematów; bez sceny zostały celowo tylko
sprawdziany i próbny egzamin ósmoklasisty. Wszystkie lekcje mają status `szkic`. Na żywo ten sam stan pokazuje strona
`/mapa` w portalu. Najbliższy krok: runda jakości – testy wszystkich scen (przyciski, 320–1280 px, drobne napisy)
i poprawki tekstów z raportu `docs/REVIEW-KLAROWNOSC-TEKSTOW.md` (żargon podstawy programowej w tekście dla ucznia,
surowe `\n` w YAML-u, brakujące hasła słownika dla chemii i genetyki).

| podręcznik | wersja | lekcje (z tematów) | ze sceną | co dalej |
|---|---|---|---|---|
| `pp2026-sp-4-matematyka` | 0.5.0 | 106 / 106 | 98 | przegląd dydaktyczny z nauczycielem, test przeciągania w scenach na telefonie |
| `pp2026-sp-5-matematyka` | 0.3.0 | 56 / 56 | 56 | przegląd dydaktyczny z nauczycielem; poprawka surowych `\n` w widżetach `reveal`/`callout` (raport `docs/REVIEW-KLAROWNOSC-TEKSTOW.md`) |
| `pp2026-sp-6-matematyka` | 0.2.0 | 46 / 46 | 40 | recenzja nowych lekcji z nauczycielem; runda dopieszczania scen (drobne napisy na telefonie, własne dane z lekcji w starszych scenach klas IV–V) |
| `pp2026-sp-7-matematyka` | 0.2.0 | 48 / 48 | 41 | recenzja nowych lekcji z nauczycielem; runda dopieszczania scen; scena wykresu droga–czas |
| `pp2026-sp-8-matematyka` | 0.2.0 | 36 / 36 | 30 | recenzja nowych lekcji z nauczycielem; poprawki trybu graniastosłupa w `przekroje-graniastoslupa-i-ostroslupa` (oznaczenia, łuk kąta) |
| `pp2026-sp-7-fizyka` | 0.5.0 | 37 / 37 | 35 | recenzja 22 nowych lekcji z nauczycielem, test dotyku w scenach na telefonie, odsłuch dźwięku w `dzwonek-pod-kloszem` i `wysokosc-i-glosnosc` |
| `pp2026-sp-8-fizyka` | 0.3.0 | 40 / 40 | 40 | recenzja 37 nowych lekcji z nauczycielem; drobne napisy w `rachunek-za-prad` i `rozdzielnica-domowa` |
| `pp2026-sp-7-biologia` | 0.3.0 | 62 / 62 | 56 | recenzja 54 nowych lekcji z nauczycielem (rozmnażanie, zdrowie, substancje), test dotyku na telefonie |
| `pp2026-sp-8-biologia` | 0.2.0 | 33 / 33 | 32 | recenzja nowych lekcji z nauczycielem; runda dopieszczania scen (napisy ok. 11 px na telefonie) |
| `pp2026-sp-7-chemia` | 0.2.0 | 28 / 28 | 25 | recenzja nowych lekcji z nauczycielem; przeniesienie powtarzających się rysunków (jony, cząsteczki, probówki) do `chemia/svg-wspolne.tsx` |
| `pp2026-sp-8-chemia` | 0.2.0 | 42 / 42 | 39 | recenzja nowych lekcji z nauczycielem; barwa oranżu metylowego w roztworze obojętnym (lekcja: „pomarańczowa”) |
| `pp2027-lo-1-matematyka-podstawowy` | 0.6.0 | 14 / 14 | 14 | recenzja z nauczycielem; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-1-fizyka-podstawowy` | 0.5.0 | 18 / 18 | 18 | recenzja z nauczycielem; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-1-biologia-podstawowy` | 0.6.0 | 15 / 15 | 15 | recenzja z nauczycielem; po wydaniu rozporządzenia porównanie z projektem IBE |
| `pp2027-lo-1-chemia-podstawowy` | 0.2.0 | 28 / 28 | 25 | recenzja z nauczycielem (długie zdania wg raportu przeglądu); po wydaniu rozporządzenia porównanie z projektem IBE |

W przygotowaniu (na mapie jako szkic spisu tematów z podstawy): wszystkie pozostałe przedmioty i klasy, w tym
edukacje wczesnoszkolne kl. I–III oraz język polski i przyroda kl. IV z priorytetu 1. Podręczniki LO pp2027 powstają
na projektach IBE, więc mogą wymagać zmian po wydaniu rozporządzenia.

Liczby policzono z plików (z katalogu repozytorium):

```bash
for d in content/textbooks/*/; do
  echo "$(basename $d) $(node -p "require('./$d/textbook.json').version") \
    $(ls $d/lessons/*.md | wc -l) $(grep -l '^```scene' $d/lessons/*.md | wc -l)"
done
```

## Co obowiązuje kiedy (macierz wdrażania)

| rok szkolny | SP I | II | III | IV | V | VI | VII | VIII | LO 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026/2027 (teraz) | **26** | 25 | 25 | **26** | 25 | 25 | 25 | 25 | 26 | 26 | 26 | 26 |
| 2027/2028 | 26 | **26** | 25 | 26 | **26** | 25 | 25 | 25 | **27** | 26 | 26 | 26 |
| 2028/2029 | 26 | 26 | **26** | 26 | 26 | **26** | 25 | 25 | 27 | **27** | 26 | 26 |
| 2029/2030 | 26 | 26 | 26 | 26 | 26 | 26 | **26** | 25 | 27 | 27 | **27** | 26 |
| 2030/2031 | 26 | 26 | 26 | 26 | 26 | 26 | 26 | **26** | 27 | 27 | 27 | **27** |

Pogrubione komórki oznaczają rocznik, który w danym roku przechodzi na nową podstawę. Źródło: `content/catalog/implementation-matrix.json`.
Dla LO wersja **pp2027 to na razie wyłącznie projekty IBE** — rozporządzenia jeszcze nie ma. Patrz `knowledge/notes/lo-podstawy.md`.

## Priorytety

1. **SP kl. I i IV — pp2026.** Te klasy uczą się według nowej podstawy już teraz.
   - Klasa I: edukacja polonistyczna, matematyczna, przyrodnicza, społeczna, artystyczna (plastyka + muzyka), techniczna i informatyczna, wychowanie fizyczne, język obcy.
   - Klasa IV: język polski, matematyka (kontynuacja wzorca), język obcy (A2/B1), przyroda, historia, informatyka, muzyka, plastyka, zajęcia praktyczno-techniczne, edukacja zdrowotna, wychowanie fizyczne.
2. **SP kl. II i V — pp2026.** Klasy II i V przechodzą na nową podstawę od 2027/28. Podręczniki muszą być gotowe przed wrześniem 2027.
3. **SP kl. VII–VIII — pp2025.** Ten rocznik zostaje na starej podstawie do 2029/30, a uczniowie zdają w tym czasie egzamin ósmoklasisty. Warto zrobić matematykę, język polski i język obcy pod egzamin (`knowledge/notes/egzaminy.md`).
4. **LO kl. 1 — pp2027.** Najpierw trzeba poczekać na rozporządzenie. Na projektach IBE warto zrobić tylko szkielety i jedną lekcję wzorcową na przedmiot, bo wymagania mogą się zmienić. Matematyka, fizyka i biologia (zakres podstawowy, rok bazowy) mają już komplet lekcji w statusie `szkic` – po wydaniu rozporządzenia trzeba je porównać z ostatecznym tekstem.
5. **LO kl. 2–4 — pp2026 (= pp2024 + zmiany 2025/26).** Podstawa wygasa rocznikami do 2030/31. Zakres rozszerzony z myślą o maturze.

## Jak pracuje agent przedmiotowy

Jeden agent odpowiada za jeden podręcznik, czyli katalog `content/textbooks/<id>/`.

```bash
npm run content:new-textbook -- pp2026 sp 4 przyroda   # szkielet z podstawy
# … redakcja textbook.json (rozdziały, tematy, przypisanie wymagań) …
# … lekcje lessons/<id>.md według docs/CONTENT_GUIDE.md …
npm run content:validate && npm test
```

Kryteria ukończenia jednego podręcznika (wersja 0.x → 1.0):

- Każde wymaganie szczegółowe przewidziane dla tej klasy ma co najmniej jedną lekcję. Portal pokazuje to jako „Pokrycie podstawy”.
- W każdej lekcji jest co najmniej jeden widżet interaktywny oraz sekcje „Sprawdź się” i „Podsumowanie”.
- Lekcje mają status `recenzja` lub `gotowa`, a `CHANGELOG.md` jest aktualny.

## Wzór zlecenia dla agenta przedmiotowego

> Jesteś autorem podręcznika **{przedmiot}, klasa {klasa} ({SP/LO}), podstawa {wersja}** w repozytorium Podręcznik XXI.
> Najpierw przeczytaj `CLAUDE.md` i `docs/CONTENT_GUIDE.md`. Potem przejrzyj wymagania w `content/curricula/{wersja}/{szkoła}/{plik}.json`
> oraz pełny tekst rozporządzenia, którego ścieżka jest w polu `source.textPath`. Jako wzorca stylu użyj lekcji w `content/textbooks/pp2026-sp-4-matematyka/lessons/`.
> 1. Załóż podręcznik: `npm run content:new-textbook -- {wersja} {szkoła} {klasa} {przedmiot} [{poziom}]`.
> 2. Przeredaguj `textbook.json`: zrób rozdziały na ok. 4–8 tygodni nauki i tematy na 45 minut, z tytułami dla ucznia. Przypisz wymagania i dodaj lekcje powtórkowe.
> 3. Napisz pełne lekcje dla pierwszego rozdziału (status `szkic`). Nie kopiuj materiałów wydawnictw.
> 4. Uruchom `npm run content:validate`, uzupełnij `CHANGELOG.md` i podbij `version`.
> Pracuj tylko w `content/textbooks/{id}/`. Na koniec raport: spis rozdziałów, pokrycie wymagań, wątpliwości merytoryczne.

## Rozwój platformy (równolegle)

- Nowe widżety:
  - fizyka i chemia: symulacje, wykresy funkcji, układ okresowy;
  - geometria: konstrukcje;
  - geografia: mapa;
  - języki: nagrania i wymowa.
- Tryb nauczyciela: plan lekcji, przydział tematów, raport pokrycia podstawy dla klasy.
- Konta i synchronizacja postępu ucznia. Dopiero tu pojawi się baza danych (PostgreSQL).
- Audyt dostępności (WCAG 2.1 AA) i wymagania dopuszczenia e-podręcznika do użytku szkolnego (`knowledge/notes/materialy.md`).
- Weryfikacja pp2025 SP: agent zrekonstruował ją z aktów zmieniających, bo ISAP nie udostępnił tekstu ujednoliconego. Warto raz porównać ją ręcznie.
