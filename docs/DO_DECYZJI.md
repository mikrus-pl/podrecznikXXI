# Do decyzji autora

Sprawy odłożone, które czekają na rozstrzygnięcie. Każda mówi, jak jest teraz i co jest do wyboru.
Po decyzji punkt znika z listy, a ustalenie trafia tam, gdzie go szukamy przy pracy (kod, `CONTENT_GUIDE`, `ROADMAP`).

Stan na 2 grudnia 2026.

## Treść: czego brakuje w podręcznikach obecnej podstawy

Pojedyncze lekcje są dopisane. Zostały całe działy – każdy to nowy rozdział z powtórką i sprawdzianem.
Szkice lekcji z kodami wymagań: [PRZENIESIENIE_LEKCJI_2026-12.md](PRZENIESIENIE_LEKCJI_2026-12.md), część „Co jeszcze trzeba dorobić”.

| Nr | Podręcznik | Czego brakuje | Ile pracy | Gotowość dziś |
|---|---|---|---|---|
| 1 | Biologia, SP kl. VI | przegląd zwierząt (od płazińców do ssaków) | ok. 10 lekcji + 2 powtórki i sprawdziany | 36% |
| 2 | Fizyka, SP kl. VII | dział IV „Zjawiska cieplne” | ok. 6 lekcji + powtórka i sprawdzian | 81% |
| 3 | Chemia, SP kl. VIII | dział X „Substancje chemiczne o znaczeniu biologicznym” | ok. 5 lekcji + powtórka i sprawdzian | 83% |
| 4 | Biologia, liceum, zakres podstawowy | mniej więcej połowa podstawy (chemizm życia, genetyka, człowiek, ekologia) | ok. 55 lekcji | 30–59% |
| 5 | Chemia, liceum, zakres podstawowy | kinetyka, pH, systematyka, duża część chemii organicznej | ok. 40 lekcji | 39–57% |
| 6 | Biologia, chemia i fizyka, liceum, zakres rozszerzony | podręczników nie ma wcale | kilkadziesiąt lekcji na przedmiot | – |

**Do wyboru:** które działy dopisujemy i w jakiej kolejności. Punkty 1–3 to małe zadania (jeden zespół na dział).
Punkty 4–6 to praca na skalę nowych podręczników.

**7. Matematyka rozszerzona w klasie 1 liceum.** Osobnego podręcznika nie ma, bo wszystkie wymagania rozszerzone są
rozłożone na klasy 2–4. To nie luka w wymaganiach, tylko pytanie o rozkład materiału: zostawić tak czy przesunąć
część tematów do klasy 1.

**8. Wymagania celowo bez własnej lekcji.** Dwa podręczniki mają wpis `withoutLesson`, który wyłącza wymagania
ze wskaźnika gotowości:

- matematyka SP kl. V – 15 wymagań z materiału klasy IV (podstawa łączy klasy IV–VI, a klasa IV uczy się już z nowej);
- fizyka liceum kl. 1 – 7 umiejętności przekrojowych z działu I (ćwiczone w lekcjach innych działów).

Do wyboru: zatwierdzić albo dopisać lekcje (dla matematyki byłaby to powtórka klasy IV na początku klasy V).

## Portal: rozstrzygnięcia przyjęte roboczo

Te cztery sprawy rozstrzygnąłem sam przy włączaniu podręczników obecnej podstawy. Działają, ale można je odwrócić.

**9. Gdzie uczeń wybiera podstawę programową.** Teraz: jeden przełącznik „Podstawa programowa: Obecna / Nowa”
nad półką klasy, widoczny tylko tam, gdzie są lekcje do obu podstaw. Druga możliwość: wybór pod każdym kafelkiem
przedmiotu. Za jednym przełącznikiem przemawia to, że klasa uczy się wszystkich przedmiotów według jednej podstawy,
a kafelek w liceum ma już przełącznik „Podstawa / Rozszerzenie”.

**10. Licznik lekcji w otwarciu strony głównej.** Teraz: 810 lekcji i 762 ze sceną – tylko podręczniki obowiązujące
w tym roku szkolnym. Wszystkich lekcji w repozytorium jest 1493, ale 613 z nich istnieje w dwóch podręcznikach
(do obecnej i do nowej podstawy), więc suma liczy je podwójnie. Mapa projektu (`/mapa`) nadal podaje 1493.
Do wyboru: która liczba idzie na zewnątrz i czy mapa ma liczyć tak samo jak otwarcie.

**11. Film reklamowy.** `PromoFilm.tsx` nadal bierze podstawę, w której jest najwięcej lekcji (SP – nowa, liceum – projekt
2027). Portal pokazuje uczniowi podstawę obowiązującą. Do wyboru: zostawić film bez zmian czy przełączyć go na
podręczniki obowiązujące i nagrać ponownie.

**12. Lekcja w podręczniku do nowej podstawy.** Teraz: w menu bocznym jest tylko dopisek „nowa podstawa”. Spis tematów
odsyła do odpowiednika, lekcja nie. Do wyboru: dodać w lekcji odsyłacz do tej samej lekcji w podręczniku obecnej podstawy.

## Wygląd

**13. Strona główna i mapa projektu.** Widoki nauki (półka, spis tematów, lekcja) mają nową ramę z motywem jasnym
i ciemnym. Strona główna i `/mapa` zostały w starym układzie, mapa ma jeszcze znaczki przedmiotów z liter.
Do wyboru: czy i kiedy przenieść je do nowej ramy.

## Porządki

**14. Gałąź i worktree z lekcjami.** `claude/lessons-review-transfer-290700` jest w całości scalona z `main`.
Worktree `.claude/worktrees/lessons-review-transfer-290700` i gałąź można usunąć – czekają na zgodę.
