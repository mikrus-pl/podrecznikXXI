# Baza wiedzy — indeks

Stan na **2026-11-27**. Dane zebrało trzech agentów badawczych: SP, LO i kontekst. Konwencje są opisane w [README.md](README.md).

## W skrócie

| obszar | źródła | rozmiar oryginałów | dane strukturalne |
|---|---|---|---|
| szkoła podstawowa (`sp`) | 45 (19 aktów Dz.U., uzasadnienia/OSR z RCL, metadane ELI) | ~59 MB | pp2024, pp2025, pp2026 — 89 plików przedmiotów; pp2027 dziedziczy z pp2026 |
| liceum (`lo`) | 50 (11 aktów, 3 ramowe plany, 34 projekty IBE) | ~65 MB | pp2024 — 44, pp2025 — 3, pp2026 — 2, pp2027 — 50 (projekty IBE) |
| kontekst (`context`) | 92 (ramowe plany, reforma, egzaminy CKE, dopuszczanie podręczników, materiały) | ~94 MB | `_meta`: wersje, macierz wdrażania, 13 ramowych planów |

W portalu jest to **188 zestawów wymagań** i **15 058 wymagań szczegółowych**. Import: `npm run content:import`.
Oryginały PDF/DOCX są w Git LFS. Manifesty z sha256 są w `sources/<obszar>.json`.

## Notatki (zacznij tu)

| plik | o czym |
|---|---|
| [notes/timeline.md](notes/timeline.md) | **oś czasu 2017 → 2027**: harmonogram wdrażania, akty, przepisy przejściowe |
| [notes/reforma-kompas-jutra.md](notes/reforma-kompas-jutra.md) | Reforma26 „Kompas Jutra”: założenia, profil absolwenta, nowe przedmioty, weto ustawy (XII 2025) i wdrożenie rozporządzeniami |
| [notes/sp-podstawy.md](notes/sp-podstawy.md) | podstawy SP 2024–2027: akty, zmiany, tabela pokrycia, niepewności, konwencje kodów |
| [notes/lo-podstawy.md](notes/lo-podstawy.md) | podstawy LO 2024–2027: HiT → edukacja obywatelska, projekty IBE 2027, tabela pokrycia |
| [notes/ramowe-plany.md](notes/ramowe-plany.md) | ramowe plany nauczania (Dz.U. 2024 poz. 781 → 2026 poz. 1028): godziny, nowe przedmioty, rozszerzenia |
| [notes/egzaminy.md](notes/egzaminy.md) | egzamin ósmoklasisty i matura 2025–2032, wymagania egzaminacyjne, zapowiedzi zmian |
| [notes/materialy.md](notes/materialy.md) | ORE, ZPE (e-podręczniki), dopuszczanie podręczników, dostępność cyfrowa |

## Najważniejsze ustalenia

- **pp2024** (od 1.09.2024): „uszczuplona” podstawa we wszystkich klasach. SP: Dz.U. 2017 poz. 356 w brzmieniu Dz.U. 2024 poz. 996. LO: Dz.U. 2024 poz. 1019 (nowy zał. nr 1).
- **pp2025** (od 1.09.2025): edukacja zdrowotna zamiast WDŻ. W LO edukacja obywatelska zamiast HiT. Nowe wychowanie fizyczne. Akty: Dz.U. 2025 poz. 378, 382, 1035, 1052.
- **pp2026** (od 1.09.2026):
  - Reforma26 „Kompas Jutra” w SP (Dz.U. 2026 poz. 378, zm. poz. 958) wchodzi rocznikami: 2026/27 kl. I i IV, potem kolejne klasy, aż do 2030/31.
  - Nowe przedmioty SP: zajęcia praktyczno-techniczne, edukacja obywatelska (kl. VI–VII), kształcenie obronne (kl. VIII od 2027/28), edukacja zdrowotna – zdrowie seksualne (nieobowiązkowa).
  - Edukacja zdrowotna jest obowiązkowa.
  - Języki obce SP używają poziomów CEFR (A1/A1+/A2/B1).
- **pp2027:**
  - SP: brak nowego aktu, obowiązuje dalej pp2026.
  - LO: na razie **wyłącznie projekty IBE z 22.10.2026**. Rozporządzenia ani nowego ramowego planu jeszcze nie ma. Według projektów: rok bazowy w kl. I, rozszerzenia od kl. II, przedmioty do wyboru, brak osobnego WOS.
- **Egzaminy:** nowy egzamin ósmoklasisty i nowa matura (LO) od 2031 r. to zapowiedź MEN/IBE. Informatory CKE mają się ukazać we wrześniu 2029 r.

## Znane luki

- pp2025 SP to rekonstrukcja: pp2024 plus przepisy zmieniające. ISAP blokuje boty i nie dało się pobrać tekstu ujednoliconego. Warto raz porównać ręcznie.
- Wzory matematyczne z PDF-ów:
  - w SP zapisano je płasko (np. `cm2`);
  - w LO pp2024 i części pp2027 przepisano je ręcznie do LaTeX; tam, gdzie się nie udało, jest `confidence: medium`.
- Przypisanie do klas jest orientacyjne w trzech miejscach:
  - pp2027 LO — brak ramowego planu;
  - etyka i języki mniejszości;
  - łacina w SP.
- Nie objęto: technikum, szkół branżowych, szkół dla dorosłych. Nie ustrukturyzowano przejściowych załączników LO (historia i WOS sprzed 2022, podstawy przedsiębiorczości).

## Skrypty odtwarzające

- `scripts/knowledge/sp/`:
  - pobieranie: `build_sources.py`;
  - parser: `pplib.py`, `build_sp.py`;
  - kontrola: `verify_sp.py`, `audit_sp.py`.
- `scripts/knowledge/lo/`:
  - pobieranie: `fetch_sources.py`;
  - budowa danych: `run_lo.py`, `build_pp2027_ibe.py`;
  - kontrola: `validate_lo.py`.
- `scripts/knowledge/context/`:
  - pobieranie: `fetch.py`;
  - budowa danych: `build_meta.py`, `ramowe_plany_data.py`.
