# Brief dla agenta animacji (Opus / Fable): Chemia kl. I LO – rok bazowy (`pp2027-lo-1-chemia-podstawowy`)

> **Stan realizacji (2026-11-29): brief zrealizowany.** Sceny ma 25 z 28 lekcji (bez sceny celowo tylko sprawdziany). Lista scen – w `content/textbooks/pp2027-lo-1-chemia-podstawowy/CHANGELOG.md` (wersja 0.2.0).

Dokument zbiera rekomendowane sceny interaktywne (` ```scene `) dla nowo napisanego podręcznika **Chemia kl. I LO – rok bazowy** (4 rozdziały, 28 lekcji, 0 wbudowanych scen – gotowych do podpięcia bez konfliktów).

---

## 1. Szybkie ponowne użycie istniejących scen (ZERO nowego kodu)

| Istniejąca scena (`model`) | Lekcja docelowa | Kontekst |
|---|---|---|
| `fizyka/przewodnik-od-srodka` | `wiazanie-metaliczne-i-przewodnictwo` | Ruch swobodnych elektronów pomiędzy dodatnimi zrębami kationów metalu. |
| `fizyka/efekt-cieplarniany` | `kwasne-opady-i-zakwaszanie-oceanow` / `pyly-pm-i-monitoring-powietrza` | Powiązanie emisji $\text{CO}_2$ z bilansem klimatycznym (`S1.2`). |
| `biologia/tempo-zmian-klimatu` | `pyly-pm-i-monitoring-powietrza` | Historyczne dane emisji i tempa zmian temperatury (`S1.2`). |
| `fizyka/menzurka` | `stezenie-procentowe-i-wydajnosc` / `laboratorium-otrzymywanie-zwiazku-jonowego` | Odczyt szkła miarowego z dokładnością i meniskiem. |

---

## 2. Priorytet 1 – nowe flagowe sceny dla Chemii I LO

1. **`chemia/ewolucja-modeli-atomu`** → `ewolucja-modeli-atomu`
   - **Co pokazuje:** Interaktywna oś czasu z przełącznikiem pięciu paradygmatów: **Dalton** (jednolita kula) → **Thomson** (kula dodatnia z elektronami) → **Rutherford** (wiązka cząstek $\alpha$ przelatująca przez złotą folię i odbijająca się od malutkiego jądra!) → **Bohr / powłokowy** ($\text{K, L, M}$) → **model kwantowo-mechaniczny** (chmura gęstości prawdopodobieństwa).

2. **`chemia/wiazanie-kowalencyjne-i-dipol`** → `wiazanie-kowalencyjne-i-wzory-elektronowe` i `elektroujemnosc-polaryzacja-i-dipol`
   - **Co pokazuje:** Wybór cząsteczki ($\text{H}_2, \text{N}_2, \text{O}_2, \text{H}_2\text{O}, \text{CO}_2, \text{CH}_4$) pokazujący przejście od atomów z kropkami walencyjnymi do uwspólnionych par i wolnych par elektronowych; w drugim trybie suwak różnicy elektroujemności $\Delta E$ przesuwa chmurę elektronową ku atomowi bardziej elektroujemnemu ($\delta^- / \delta^+$) oraz porównuje kątowy dipol $\text{H}_2\text{O}$ z liniowym, niepolarnym $\text{CO}_2$ (z opcją zbliżenia naelektryzowanej pałeczki odchylającej strużkę wody!).

3. **`chemia/hydratacja-i-stracanie`** → `wiazanie-jonowe-i-dysocjacja-dipolowa` i `laboratorium-stracanie-osadow`
   - **Co pokazuje:** Dwie zakładki submikroskopowe:
     - **Dysocjacja dipolowa:** kryształ soli ($\text{NaCl}$ lub $\text{CuSO}_4$) wrzucony do wody – dipole $\text{H}_2\text{O}$ odwracają się biegunem $\delta^-$ do kationów i $\delta^+$ do anionów, wyrywają je z sieci i otaczają powłoką hydratacyjną.
     - **Strącanie osadu:** mieszanie dwóch zlewek (wybór pary: $\text{CuSO}_4 + \text{NaOH}$, $\text{FeCl}_3 + \text{NaOH}$, $\text{AgNO}_3 + \text{NaCl}$, $\text{Pb(NO}_3)_2 + \text{KI}$) pokazujące na poziomie drobin, jak „jony widzowie” dalej pływają, a wybrane kationy i aniony sklejają się w kolorowy, opadający na dno osad.

4. **`chemia/szereg-metali-i-kwas`** → `laboratorium-aktywnosc-metali-i-szereg`
   - **Co pokazuje:** Trzy probówki obok siebie ($\text{Mg}$, $\text{Zn}$, $\text{Cu}$) po dolaniu rozcieńczonego $\text{HCl}$ + lupa elektronowa: widać pędzące bąbelki $\text{H}_2$ przy $\text{Mg}$, umiarkowane przy $\text{Zn}$ i ciszę przy $\text{Cu}$, z animacją przechodzenia elektronów z atomu metalu na kationy $\text{H}^+$ i wskaźnikiem pozycji na szeregu elektrochemicznym.

5. **`chemia/ogniwo-volty-i-daniella`** → `laboratorium-ogniwo-volty` i `projekt-wystawa-ogniw-historycznych`
   - **Co pokazuje:** Interaktywny model ogniwa (przełącznik: **Ogniwo Volty $\text{Zn}|\text{H}^+|\text{Cu}$** / **Ogniwo Daniella $\text{Zn}|\text{Zn}^{2+}||\text{Cu}^{2+}|\text{Cu}$**) z woltomierzem, podglądem ruchu elektronów w drucie zewnętrznym (od anody $\text{Zn}$ do katody $\text{Cu}$), ruchu jonów w elektrolicie/kluczu elektrolitycznym, stopniowego roztwarzania płytki cynkowej oraz wydzielania bąbelków $\text{H}_2$ lub osadzania miedzi na katodzie, wraz z żywymi równaniami połówkowymi!

---

## 3. Priorytet 2 – sceny dopełniające

- **`chemia/gazy-powietrza-lab`** → `laboratorium-gazy-powietrza` (porównanie 3 probówek z $\text{H}_2$, $\text{O}_2$, $\text{CO}_2$: wybór położenia wylotu w górę/w dół względem gęstości powietrza i test żarzącego/płonącego łuczywka).
- **`chemia/kwasne-opady-i-ocean`** → `kwasne-opady-i-zakwaszanie-oceanow` (suwak emisji $\text{CO}_2/\text{SO}_2$ pokazujący spadek pH deszczówki i wody morskiej oraz wpływ na muszle i rafy koralowe).
- **`chemia/synteza-i-wydajnosc`** → `laboratorium-otrzymywanie-zwiazku-jonowego` (interaktywna linia technologiczna syntezy $\text{CuO}$: odważanie → strącanie niebieskiego $\text{Cu(OH)}_2$ → sączenie → prażenie do czarnego $\text{CuO}$ → waga z automatycznym wyliczaniem wydajności $W$).
- **`chemia/wiazanie-metaliczne-kowalnosc`** → `wiazanie-metaliczne-i-przewodnictwo` (uderzenie młotkiem w kryształ metalu – warstwy przesuwają się płynnie w „morzu elektronów” – w kontraście do pękającego kryształu jonowego!).
