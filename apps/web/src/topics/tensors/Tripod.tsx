import { useRef, useState } from "react";
import { Aside, Formula, MathTex } from "../lesson";
import { slopePair, tripodBound } from "./models";
import { ParticleDiagram } from "./ParticleDiagram";
import { Bars, Gauge, number, Select } from "./tools";

const ends = ["A", "B", "C"];
const pairs = ["AB", "BC", "CA"];
const triangle = [[98, 42], [33, 42 + 65 * Math.sqrt(3)], [163, 42 + 65 * Math.sqrt(3)]] as const;
const tree = [[306, 42], [306 - 32.5 * Math.sqrt(3), 139.5], [306 + 32.5 * Math.sqrt(3), 139.5]] as const;

function Distances() {
  const [pair, setPair] = useState(1);
  const edge = pairs[pair]!;
  const end = (pair + 1) % 3;
  return <>
    <span className="tensor-kicker">Cel etapu 1 · porównać płaski trójkąt z trójnogiem</span>
    <p>Sprawdzamy tu, co łączy płaski trójkąt z trójnogiem, a co je różni. W obu układach odległości między parami miejsc są takie same, ale cena jednego wspólnego bitu może być zupełnie inna.</p>
    <p>Mamy trzy miejsca <strong>A</strong>, <strong>B</strong> i <strong>C</strong> (jak tabele A, B i wynik C). Na trójnogu wszystkie drogi spotykają się w jednym wspólnym środku <strong>O</strong>, a każde ramię od O do końców ma długość <strong>1</strong>. Zmień parę punktów. W połowie drogi na trójnogu błysk mija O. Obie trasy mają długość 2, więc przy tej samej prędkości oba błyski docierają do celu jednocześnie.</p>
    <Select label="Wybrana para miejsc" names={pairs} index={pair} change={setPair} />
    <ParticleDiagram className="tensor-svg" width={404} height={202}
      label={`Droga ${edge} ma długość 2. Na płaszczyźnie biegnie prosto, na trójnogu przechodzi przez O.`}
      strands={[
        { points: [triangle[pair]!, triangle[end]!], color: "mint" },
        { points: [tree[pair]!, [306, 107], tree[end]!], color: "rose" },
      ]}>
      <text x="98" y="16">Płaszczyzna</text><text x="306" y="16">Trójnóg</text>
      <path d="M202 5V198" stroke="var(--topic-line)" />
      {triangle.map(([x, y], i) => {
        const [x2, y2] = triangle[(i + 1) % 3]!;
        return i !== pair && <line key={i} x1={x} y1={y} x2={x2} y2={y2} strokeWidth={2} stroke="var(--topic-line)" />;
      })}
      {tree.map(([x, y], i) => i !== pair && i !== end &&
        <line key={i} x1={306} y1={107} x2={x} y2={y} stroke="var(--topic-line)" strokeWidth={2} />)}
      <circle cx={306} cy={107} r={4} /><text x={322} y={102}>O</text>
      {[triangle, tree].map((points, k) => points.map(([x, y], i) => <g key={k * 3 + i}>
        <circle cx={x} cy={y} r={5} /><text x={x + (i === 1 ? -17 : 17)} y={y + 5}>{ends[i]}</text>
      </g>))}
      <text x="98" y="193" fill="var(--cyan)">{edge} = 2</text>
      <text x="306" y="193" fill="var(--pink)">{edge} = 1 + 1 = 2</text>
    </ParticleDiagram>
    <p className="tensor-eq">Trzy osobne bity (po jednym na parę) · 2 + 2 + 2 = <strong>6</strong></p>
    <p>Teraz pytamy o <strong>jeden wspólny bit</strong> znany naraz w A, B i C – jego cenę oznaczmy literą <strong>D</strong>. Na płaszczyźnie z twierdzenia o cieniach z Rozdziału 3 wychodzi połowa obwodu, czyli <strong>D = 3</strong>. Na trójnogu drogi nakładają się w środku O, więc twierdzenie dla płaszczyzny nie działa i trzeba zbadać <strong>D</strong> od nowa.</p>
    <p className="tensor-note">Znamy trzy odległości między parami. Wciąż brakuje nam reguły dla całej trójki. Następny etap pokazuje, jakie ograniczenie musi spełniać jej cena.</p>
  </>;
}

function Correction() {
  const [arms, setArms] = useState([1, 1, 1]);
  const { total, correction, bound } = tripodBound(arms[0]!, arms[1]!, arms[2]!);
  const equal = arms.every(a => a === 1);
  return <>
    <span className="tensor-kicker">Cel etapu 2 · wyznaczyć dolną granicę ceny D</span>
    <p>Sprawdzamy, poniżej jakiej wartości cena wspólnego bitu <strong>D</strong> nigdy nie może spaść. To ograniczenie pokazuje naturalny zasięg wycen na trójnogu – i od razu zdradza, skąd bierze się słynna liczba <strong>8/3</strong>.</p>
    <p>Oznaczmy dodatnie długości trzech ramion trójnogu (od środka O do A, B i C) literami <strong>a</strong>, <strong>b</strong> i <strong>c</strong>. Wtedy odległości między parami wynoszą AB = a + b, BC = b + c oraz CA = c + a. Prawdziwą cenę wspólnego bitu nadal oznaczamy przez <strong>D</strong>, a jej dolne ograniczenie z propozycji 8.1 w pracy – przez <strong>D<sub>*</sub></strong> (czytaj: „D z gwiazdką”):</p>
    <Formula
      tex="D \ge D_* = a + b + c - \frac{1}{\frac{1}{a} + \frac{1}{b} + \frac{1}{c}}"
      parts={[
        {
          tex: "D",
          label: "cena bitu",
          meaning: "Prawdziwa cena jednego wspólnego bitu dzielonego przez miejsca A, B i C.",
        },
        {
          tex: "a + b + c",
          label: "suma ramion",
          meaning: "Suma długości wszystkich trzech ramion od środka O. Dla ramion 1, 1, 1 wynosi 3 – dokładnie tyle, co połowa obwodu płaskiego trójkąta.",
        },
        {
          tex: "\\frac{1}{\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}}",
          label: "poprawka",
          meaning: "Tzw. poprawka trójnogu: odwracamy każdą długość ramienia, dodajemy trzy ułamki i znów odwracamy sumę. Dla ramion 1, 1, 1 wynosi 1 / (1 + 1 + 1) = 1/3.",
        },
        {
          tex: "D_*",
          label: "dolna granica",
          meaning: "Najniższa dopuszczalna wartość ceny D przy danych długościach ramion. Dla a = b = c = 1 dostajemy 3 − 1/3 = 8/3 ≈ 2,67.",
        },
      ]}
    />
    <Aside title="Do jakich układów i jakich liczb stosuje się ten wzór?">
      <p>Wystarczy, by w przestrzeni wycen z pracy odległości między parami spełniały AB = a + b, BC = b + c oraz CA = c + a. Na tym etapie nie trzeba jeszcze mieć trzech nieskończonych ramion – wzór obejmuje więc nawet nasz płaski trójkąt (dla niego po prostu D = 3 &gt; 8/3).</p>
      <p>Autorzy zakładają najpierw, że współczynniki w obliczeniach pochodzą z ciała algebraicznie domkniętego (takiego jak liczby zespolone, w którym każdy wielomian dodatniego stopnia ma pierwiastek). Przejście na inne ciała, w tym zwykłe liczby rzeczywiste i wymierne, załatwia osobny krok na końcu dowodu.</p>
    </Aside>
    <div className="tensor-card">
      {arms.map((v, i) => <Gauge key={i} label={`Długość ramienia O${ends[i]} (${["a", "b", "c"][i]})`} min={.5} max={4} step={.5} value={v}
        change={n => setArms(arms.map((a, j) => j === i ? n : a))} />)}
      <div className="tensor-actions">
        <button type="button" onClick={() => setArms([1, 1, 1])}>Trzy jedynki (1, 1, 1)</button>
        <button type="button" onClick={() => setArms([2, 2, 2])}>Trzy dwójki (2, 2, 2)</button>
      </div>
      <Bars max={total} rows={[
        { label: "Suma ramion", n: total, text: number(total) },
        { label: "Dolna granica D∗", n: bound, text: number(bound, 4) },
      ]} />
      <div aria-live="polite">
        <p>Poprawka do odjęcia: 1 ÷ ({arms.map(v => `1/${number(v)}`).join(" + ")}) {equal ? "= 1/3" : `≈ ${number(correction, 4)}`}.</p>
        <p className="tensor-eq">{equal ? <>D∗ = 3 − 1/3 = 9/3 − 1/3 = <strong>8/3</strong></> : <>D∗ ≈ {number(total)} − {number(correction, 4)} ≈ <strong>{number(bound, 4)}</strong></>}</p>
      </div>
    </div>
    <p className="tensor-note">Dla jednostkowych ramion (1, 1, 1) wiadomo już, że <strong>D ≥ 8/3</strong>. Pamiętajmy jednak: to na razie tylko nierówność (płaska cena 3 też ją spełnia). Zobaczmy najpierw, dlaczego granica wynosi akurat 8/3, a potem – dlaczego na odpowiednim trójnogu cena D naprawdę dociska się aż do 8/3.</p>
  </>;
}

function Regroup() {
  const [axis, setAxis] = useState(0);
  const [chosen, setChosen] = useState(0);
  const site = ends[chosen]!;
  const byOutput = axis === 0;
  const [left, right] = ends.filter(name => name !== site);
  return <div className="tensor-card">
    <p>Zapis <strong>A → B</strong> oznacza jeden z sześciu pomiarów tempa wzrostu ceny: <strong>zamrażamy długość listy w A</strong>, wynik zapisujemy w <strong>B</strong>, a powiększamy długość listy w trzecim miejscu (tu w C).</p>
    <Select label="Jak połączyć sześć pomiarów w trzy pary?" names={["Kolumnami (według wyniku)", "Wierszami (według stałego wejścia)"]} index={axis} change={setAxis} />
    <Select label={byOutput ? "Wybierz kolumnę (miejsce wyniku)" : "Wybierz wiersz (stałe wejście)"} names={ends} index={chosen} change={setChosen} />
    <table className="tensor-pairs">
      <thead><tr><th scope="col">Stałe wejście</th>{ends.map(output => <th key={output} scope="col">Wynik w {output}</th>)}</tr></thead>
      <tbody>{ends.map(input => <tr key={input}>
        <th scope="row">{input}</th>
        {ends.map(output => <td key={output} data-marked={input !== output && (byOutput ? output : input) === site}>
          {input === output ? "·" : `${input} → ${output}`}
        </td>)}
      </tr>)}</tbody>
    </table>
    <p aria-live="polite" className="tensor-note">{byOutput
      ? <>W kolumnie wyniku <strong>{site}</strong> dwa pomiary ({left} → {site} oraz {right} → {site}) razem odtwarzają wzrost obu wejść naraz, więc ich suma wynosi <strong>D</strong>. Z trzech kolumn dostajemy łącznie <strong>3D</strong>.</>
      : <>W wierszu stałego wejścia <strong>{site}</strong> spotykają się dwa pomiary z różnych kolumn ({site} → {left} i {site} → {right}). Ponieważ w obu trzymamy w miejscu to samo wejście {site}, umiemy ograniczyć ich sumę od dołu przez <strong>8/3</strong>. Każde z 6 pól tabeli liczymy dokładnie raz!</>}</p>
  </div>;
}

function Slopes() {
  const [split, setSplit] = useState(50);
  const x = split / 100, y = 1 - x;
  const sum = slopePair(x, y);
  return <>
    <span className="tensor-kicker">Cel etapu 3 · uzasadnić nierówność D ≥ 8/3</span>
    <p>Zanim uwierzymy we wzór na <strong>8/3</strong>, sprawdzamy jego serce dla równych ramion (1, 1, 1). Rozbijamy cenę <strong>3D</strong> na sześć mniejszych składników i przeorganizowujemy je w trzy pary tak, by w każdej parze wyszło minimum <strong>8/3</strong>.</p>
    <p>W §9 pracy autorzy używają pomocniczego zadania: <strong>mnożenia wielomianów</strong> (czyli mieszania dwóch list liczb w jedną listę wynikową). Wynik można umieścić w dowolnym z trzech miejsc A, B albo C. Gdy wszystkie ramiona mają długość 1 i powiększamy obie listy wejściowe w tym samym tempie, cena w skali logarytmicznej rośnie dokładnie z nachyleniem <strong>D</strong>. Powiększając każdą z dwóch list osobno, dostajemy dwie części, które sumują się do <strong>D</strong>.</p>
    <p>Trzy możliwe miejsca wyniku × po dwie części dają <strong>6 składników</strong>. Kluczowy trik polega na tym, żeby dodać te same 6 pól najpierw kolumnami (co daje <strong>3D</strong>), a potem wierszami:</p>
    <Regroup />
    <p>W każdym wierszu tabela łączy dwa dolne oszacowania postaci <strong>2 / (1 + u)</strong> oraz <strong>2 / (1 + v)</strong>. Wyjaśnijmy każdą liczbę w tych ułamkach:</p>
    <p>Liczba <strong>2</strong> w liczniku to odległość między miejscem, którego listę wydłużamy, a miejscem wyniku. Nieujemne liczby <strong>u</strong> oraz <strong>v</strong> (w pracy oznaczane jako <MathTex tex="\beta_{ik}" /> i <MathTex tex="\beta_{ij}" />) mierzą, o ile dwa pomocnicze wykresy tempa wzrostu „wystają” ponad prostą o nachyleniu 1. Z podziału dużego mnożenia na trzy mniejsze bloki wynika, że te dwie nadwyżki razem nie mogą przekroczyć jedynki: <strong>u + v ≤ 1</strong>.</p>
    <Aside title="Dla dociekliwych: skąd dokładnie biorą się ułamki z dwójką i warunek u + v ≤ 1?">
      <p>Każdy symbol w §9 pracy ma konkretne znaczenie:</p>
      <p><strong>P<sub>k</sub>(x, y)</strong> oznacza część ceny mnożenia wielomianów (z wynikiem w miejscu k), która zależy od względnych długości <strong>x</strong> i <strong>y</strong> obu wejść. Gdy mnożymy obie długości przez tę samą liczbę <strong>t</strong>, lemat 9.1 daje <MathTex tex="P_k(tx, ty) = P_k(x, y) + D \ln t" /> – stąd przy t = 1 tempo wzrostu względem t wynosi dokładnie D.</p>
      <p>Ustalmy pierwszą listę (w miejscu i) na długości 1, a drugą (w miejscu j) wydłużajmy do <strong>t</strong>. Ponieważ odległość między j i k wynosi 2, autorzy przechodzą do wykresu pomocniczego <MathTex tex="F(t) = \exp\!\left(P_k(1, t)/2\right)" />. Po podzieleniu F(t) przez jej graniczne nachylenie powstaje wykres <strong>G(t)</strong>, którego nachylenie maleje do 1 (jest więc zawsze ≥ 1, czyli różnica G(t) − t nie maleje).</p>
      <p>Graniczna nadwyżka <strong>u</strong> (czyli granica G(t) − t dla dużych t, w pracy oznaczona <MathTex tex="\beta_{ik}" />) daje <MathTex tex="G(1) \le 1 + u" />. Po powrocie do ceny <MathTex tex="2 \ln G(t)" /> jej tempo wzrostu w punkcie t = 1 wynosi <MathTex tex="2 G'(1)/G(1) \ge \frac{2}{1 + u}" />. Zamiana ról wejść daje drugi składnik dla tego samego wyniku.</p>
      <p>Skąd warunek na sumę? Jeśli zostawimy wejście <strong>i</strong> nieruchome, a zamienimy rolami <strong>j</strong> i <strong>k</strong>, dostaniemy drugą funkcję G o takim samym granicznym nachyleniu. Niech <strong>S(t)</strong> oznacza sumę obu tych funkcji. Podział dużego mnożenia wielomianów na trzy bloki wymusza <MathTex tex="S(3t + 1) \ge 3 S(t)" />. Po n powtórzeniach argument rośnie do <MathTex tex="3^n(t + \tfrac{1}{2}) - \tfrac{1}{2}" />, a ponieważ S(t)/t dąży do 2, po podzieleniu przez 3<sup>n</sup> wychodzi <MathTex tex="S(t) \le 2t + 1" />. Łączna nadwyżka ponad prostą 2t wynosi więc najwyżej 1, czyli <MathTex tex="u + v \le 1" /> (w pracy <MathTex tex="\beta_{ik} + \beta_{ij} \le 1" />).</p>
    </Aside>
    <p>Szukamy najmniejszej możliwej sumy <MathTex tex="\frac{2}{1+u} + \frac{2}{1+v}" />. Im większy mianownik, tym mniejszy ułamek, więc najniższy wynik pojawi się wtedy, gdy wykorzystamy cały budżet <strong>u + v = 1</strong>. Sprawdź na suwaku, kiedy suma osiąga dno:</p>
    <div className="tensor-card">
      <Gauge label="Podziel budżet u + v = 1 między u i v" value={split} min={0} max={100} change={setSplit} display={`u = ${number(x)} · v = ${number(y)}`} />
      <Bars max={2} rows={[
        { label: "2 / (1 + u)", n: 2 / (1 + x), text: number(2 / (1 + x), 3) },
        { label: "2 / (1 + v)", n: 2 / (1 + y), text: number(2 / (1 + y), 3) },
      ]} />
      <div className="tensor-actions">
        <button type="button" onClick={() => setSplit(0)}>Wszystko w v (u = 0, v = 1)</button>
        <button type="button" onClick={() => setSplit(50)}>Po równo (u = ½, v = ½)</button>
      </div>
      <p className="tensor-eq" aria-live="polite">{split === 50 ? <>4/3 + 4/3 = <strong>8/3</strong></> : <>Suma ≈ <strong>{number(sum, 4)}</strong> &gt; 8/3</>}</p>
    </div>
    <p>Przy równym podziale (u = v = ½) każdy mianownik wynosi 1 + ½ = 3/2, więc każdy ułamek to 2 ÷ (3/2) = 4/3. Razem dają dokładnie <strong>8/3</strong>.</p>
    <Aside title="Dowód algebraiczny: dlaczego żaden inny podział nie zejdzie poniżej 8/3?">
      <p>Oznaczmy oba mianowniki przez <strong>p = 1 + u</strong> oraz <strong>q = 1 + v</strong>. Ponieważ u + v = 1, ich suma wynosi zawsze <strong>p + q = 3</strong>. Po sprowadzeniu do wspólnego mianownika mamy <MathTex tex="\frac{2}{p} + \frac{2}{q} = \frac{2(p + q)}{pq} = \frac{6}{pq}" />. Ten ułamek jest najmniejszy wtedy, gdy iloczyn pq jest największy.</p>
      <p>Z tożsamości <MathTex tex="4pq = (p + q)^2 - (p - q)^2 = 9 - (p - q)^2 \le 9" /> wynika, że największą wartość <MathTex tex="pq = \frac{9}{4}" /> dostajemy przy równym podziale p = q = 3/2. Wtedy <MathTex tex="\frac{6}{9/4} = \frac{8}{3}" />.</p>
    </Aside>
    <p className="tensor-note">Sumujemy trzy kolumny (dostajemy <strong>3D</strong>) i porównujemy z sumą trzech wierszy (każdy ≥ 8/3). Wychodzi 3D ≥ 3 · 8/3, czyli <strong>D ≥ 8/3</strong>. To jednak dopiero połowa roboty – w kolejnych dwóch etapach sprawdzimy, dlaczego cena może się z tą granicą zrównać.</p>
  </>;
}

function LongArm() {
  const [power, setPower] = useState(1);
  const b = 2 ** power;
  const tail = 1 / (4 * b + 2);
  return <>
    <span className="tensor-kicker">Cel etapu 4 · docisnąć cenę z góry na bardzo długim ramieniu</span>
    <p>Do wykluczenia szybkich algorytmów potrzebujemy nie tylko dolnej granicy D ≥ 8/3, ale dokładnej równości <strong>D = 8/3</strong>. Trudno udowodnić ją od razu dla ramion (1, 1, 1), więc najpierw rozciągamy trzecie ramię bardzo daleko i pokazujemy, że tam różnica między prawdziwą ceną D a granicą D<sub>*</sub> znika.</p>
    <p>W §7–8 autorzy pracują na specjalnym, <strong>jednorodnym</strong> trójnogu granicznym. Jednorodność oznacza prostą własność skali: gdy wszystkie trzy ramiona wydłużymy tyle samo razy (np. dwukrotnie), cena wspólnego bitu rośnie dokładnie tyle samo razy.</p>
    <p>Ustawmy dwa ramiona na długości <strong>1</strong>, a trzecie wydłużmy do zmiennej długości <strong>b</strong>. Po podstawieniu ramion (1, 1, b) do wzoru na dolną granicę D<sub>*</sub> z etapu 2 dostajemy:</p>
    <Formula
      tex="D_*(1, 1, b) = b + 2 - \frac{b}{2b + 1} = b + \frac{3}{2} + \frac{1}{4b + 2}"
      parts={[
        {
          tex: "b",
          label: "długie ramię",
          meaning: "Długość trzeciego, rozciąganego ramienia trójnogu (dwa pozostałe mają długość 1).",
        },
        {
          tex: "\\frac{3}{2}",
          label: "stały dodatek",
          meaning: "Po odjęciu długiego ramienia b dolna granica stabilizuje się tuż powyżej 3/2 = 1,5.",
        },
        {
          tex: "\\frac{1}{4b + 2}",
          label: "znikający ogon",
          meaning: "Drobna dodatnia reszta, która kurczy się do zera, gdy ramię b staje się coraz dłuższe.",
        },
      ]}
    />
    <Aside title="Krok po kroku: skąd bierze się reszta 1 / (4b + 2)?">
      <p>Dla ramion (1, 1, b) suma odwrotności wynosi <MathTex tex="1 + 1 + \frac{1}{b} = \frac{2b + 1}{b}" />. Po jej odwróceniu odejmujemy <MathTex tex="\frac{b}{2b + 1}" /> (to minimalnie mniej niż ½).</p>
      <p>Rozpisujemy 2 jako <MathTex tex="\frac{3}{2} + \frac{1}{2}" /> i obliczamy <MathTex tex="\frac{1}{2} - \frac{b}{2b + 1} = \frac{(2b + 1) - 2b}{4b + 2} = \frac{1}{4b + 2}" />.</p>
    </Aside>
    <div className="tensor-card">
      <Gauge label="Długość trzeciego ramienia b" min={0} max={10} value={power} display={`b = ${b}`} change={setPower} />
      <Bars max={1 / 6} rows={[{ label: "Ogon 1 / (4b + 2)", n: tail, text: number(tail, 6) }]} />
      <p aria-live="polite">Po odjęciu b z dolnej granicy D<sub>*</sub>(1, 1, b) zostaje <strong>{number(1.5 + tail, 6)}</strong> – coraz bliżej 1,5.</p>
    </div>
    <p>Teraz przychodzi <strong>osobne oszacowanie z góry</strong> (§8 pracy). Wybierzmy dowolnie mały dodatni margines błędu – oznaczmy go grecką literą <strong>ε</strong> (epsilon, np. ε = 0,001). Autorzy dowodzą, że dla dostatecznie długiego ramienia b prawdziwa cena D nie przekracza <strong>b + 3/2 + 4ε</strong>.</p>
    <p>Oznaczmy nadwyżkę prawdziwej ceny nad dolną granicą grecką literą <strong>Δ</strong> (delta): <MathTex tex="\Delta = D - D_* \ge 0" />. Ponieważ D<sub>*</sub> przekracza b + 3/2, a D nie przekracza b + 3/2 + 4ε, nadwyżka Δ nie może przekroczyć 4ε.</p>
    <Aside title="Dla dociekliwych: jak prostokątne macierze dają górną granicę b + 3/2 + 4ε?">
      <p>Rozpiszmy wszystkie oznaczenia z §8, zanim złożymy je w rachunek:</p>
      <p>Niech <strong>N</strong> oznacza bardzo dużą liczbę pól w tabeli wynikowej. Autorzy mnożą prostokątną macierz wymiaru <strong>s × q</strong> przez <strong>q × s</strong>, gdzie <MathTex tex="s = \sqrt{N}" /> oraz <MathTex tex="q = \sqrt[4]{N}" /> (np. dla N = 16 to tabele 4 × 2 i 2 × 4, dające wynik 4 × 4 o 16 polach).</p>
      <p>Lemat 8.2 rozbija wzór na każde pole wyniku na dwie części: „krótką sumę” (wymagającą najwyżej <MathTex tex="N^{\varepsilon}" /> prostych iloczynów przy zadanym małym <strong>ε &gt; 0</strong>) oraz „poprawkę”. Wszystkie poprawki dla całej tabeli da się złożyć z co najwyżej <MathTex tex="N^{1 - \delta}" /> wspólnych składników, gdzie <strong>δ &gt; 0</strong> jest pewną stałą oszczędnością wykładnika.</p>
      <p>Teraz ustawiamy cztery punkty jako dwie bliskie pary: <strong>h</strong> oznacza małą odległość wewnątrz pary, a <strong>L</strong> dużą odległość między parami. Dostarczenie poprawek po dwóch krótkich odcinkach długości h kosztuje w skali ln N najwyżej <MathTex tex="(1 - \delta)L + 2h" />, co przy małym stosunku h/L &lt; δ/2 jest mniejsze niż L. Oszacowanie dla czterech punktów z końca §7 daje wtedy dla dwóch trójek średnią cenę powiększoną o h/4 równą najwyżej <MathTex tex="L + (\tfrac{1}{2} + \varepsilon)h" />.</p>
      <p>Ponieważ jedna z tych dwóch cen wynosi co najmniej L + h/4, druga może wynieść najwyżej <MathTex tex="L + \tfrac{1}{4}h + 2\varepsilon h" />. Ramiona tego trójnogu mają długości <MathTex tex="\tfrac{h}{2},\; \tfrac{h}{2},\; L - \tfrac{h}{2}" />. Dzieląc wszystko przez h/2 (z jednorodności!), dostajemy ramiona <strong>1, 1, b</strong>, gdzie <MathTex tex="b = \frac{2L}{h} - 1" />, a prawa strona zamienia się dokładnie w <MathTex tex="b + \frac{3}{2} + 4\varepsilon" />.</p>
    </Aside>
    <p className="tensor-note">Skoro margines <strong>ε</strong> można wybrać dowolnie mały, nadwyżka <strong>Δ = D − D<sub>*</sub> dąży do zera</strong>, gdy ramię b rośnie do nieskończoności. Suwak powyżej pokazuje tylko znany ogon dolnej granicy D<sub>*</sub> – nie wylicza bezpośrednio D.</p>
  </>;
}

function Rigidity() {
  const [applied, setApplied] = useState(false);
  return <>
    <span className="tensor-kicker">Cel etapu 5 · przenieść zero z nieskończoności na ramiona (1, 1, 1)</span>
    <p>Z etapu 4 wiadomo już, że nadwyżka <strong>Δ = D − D<sub>*</sub></strong> znika, gdy trzecie ramię b rośnie bez końca. Ale mnożenie kwadratowych macierzy potrzebuje równych ramion <strong>(1, 1, 1)</strong>! Ten etap wyjaśnia, dlaczego w przestrzeni wycen nie da się „schować” zera wyłącznie w nieskończoności.</p>
    <p>Dla zwykłych funkcji granica równa 0 przy b → ∞ niczego jeszcze nie gwarantuje w punkcie b = 1. Porównaj dwa wykresy błędu poniżej – oba spadają do zera, ale przy b = 1 jeden wynosi 1, a drugi 0:</p>
    <svg viewBox="0 0 398 173" role="img" aria-label="Funkcje zero i jeden przez b dążą do zera, ale dla b równego 1 mają różne wartości.">
      <path d="M42 14V135H371" stroke="var(--topic-line)" fill="none" />
      <path d="M42 135H371" stroke="var(--amber)" strokeWidth="3" />
      <polyline points={Array.from({ length: 101 }, (_, i) => `${42 + 3.29 * i},${135 - 110 / (1 + .15 * i)}`).join(" ")} fill="none" stroke="var(--pink)" strokeWidth="3" />
      {[1, 4, 8, 12, 16].map(b => <text key={b} x={42 + 329 * (b - 1) / 15} y={158}>{b}</text>)}
      <text x={389} y={158}>b</text><text x={21} y={30}>1</text><text x={21} y={139}>0</text>
      <text x={132} y={48} fill="var(--pink)">1/b</text>
      <text x={244} y={105} fill="var(--amber)">stałe zero</text>
    </svg>
    <p>Właśnie dlatego potrzebne jest mocne twierdzenie o <strong>sztywności</strong> (propozycja 8.1): w przestrzeni wycen nadwyżka Δ nie może zachowywać się jak 1/b – jeśli znika na końcu jednego ramienia, musi być stale równa zero.</p>
    <div className="tensor-card">
      <span className="tensor-kicker">Kluczowy wynik pracy · propozycja 8.1 (sztywność)</span>
      <p>Na <strong>jednorodnym trójnogu w przestrzeni widmowej</strong> wystarczy, by nadwyżka Δ = D − D<sub>*</sub> dążyła do zera wzdłuż jednego ramienia (przy dwóch pozostałych dodatnich i ustalonych). Wtedy <strong>Δ = 0 dla każdej trójki dodatnich ramion</strong> – w tym dla (1, 1, 1).</p>
      <div className="tensor-actions">
        <button type="button" aria-pressed={applied} onClick={() => setApplied(!applied)}>
          {applied ? "Cofnij zastosowanie sztywności" : "Zastosuj do ramion (1, 1, 1)"}
        </button>
      </div>
      <p aria-live="polite" className="tensor-eq">{applied ? <>D = D∗ + 0 = 3 − 1/3 = <strong>8/3</strong></> : <>D ≥ 8/3 · Czy na pewno zachodzi równość?</>}</p>
    </div>
    <Aside title="Dla dociekliwych: dlaczego w tym twierdzeniu zero rozlewa się z brzegu na cały obszar?">
      <p>Aby „zobaczyć” nieskończenie długie ramię z bliska, autorzy zmieniają współrzędne. Jeśli trzy ramiona mają długości <strong>a₁, a₂, a₃</strong>, wprowadzamy <strong>współrzędne odwrotne</strong> <MathTex tex="v_i = 1 / a_i" /> (dla i = 1, 2, 3). Wtedy nieskończenie długiemu ramieniu (<MathTex tex="a_i \to \infty" />) odpowiada zwykły punkt na brzegu <MathTex tex="v_i = 0" />, gdzie nadwyżka <MathTex tex="\Delta(v) \ge 0" /> wynosi 0.</p>
      <p>W §10–11 autorzy badają ważone całki (czyli ciągłe sumy wartości Δ) wzdłuż kierunków współrzędnych. W punkcie, gdzie Δ = 0, oszacowanie (11.2) wymusza, by całki w dostępnych kierunkach miały tę samą wspólną wartość – oznaczmy ją literą <strong>J</strong>. Ponieważ Δ ≥ 0, musi zachodzić <strong>J ≥ 0</strong>.</p>
      <p>Teraz wkracza jednorodność: pomnożenie wszystkich współrzędnych v przez czynnik <strong>t &gt; 0</strong> dzieli nadwyżkę Δ przez t. Z tej reguły skalowania w §11.2 wynika nierówność, w której <strong>−J</strong> jest co najmniej równe sumie nieujemnych całek, a więc <MathTex tex="-J \ge 0" />. Z zestawienia <MathTex tex="J \ge 0" /> i <MathTex tex="-J \ge 0" /> wynika, że <strong>J = 0</strong> oraz każda z tych całek wynosi 0.</p>
      <p>Ciągła funkcja nieujemna, której całka z dodatnią wagą wynosi 0, musi być równa zero na całym rozważanym odcinku (gdyby gdziekolwiek była dodatnia, dałaby dodatni kawałek pola pod wykresem). Osobny argument przenosi zero z brzegu do wnętrza, a potem zwiększanie kolejnych współrzędnych i skalowanie (ponowne użycie jednorodności) daje Δ = 0 w każdym punkcie dodatnim, w szczególności w (1, 1, 1). Szczegóły: §11, s. 39–43.</p>
    </Aside>
  </>;
}

function Rank() {
  const [bits, setBits] = useState(4);
  const [flat, setFlat] = useState(false);
  const exponent = flat ? 2 : 9 / 4;
  const count = 2 ** (bits * exponent);
  return <>
    <span className="tensor-kicker">Cel etapu 6 · zamienić cenę D = 8/3 w ograniczenie r ≥ n⁹ᐟ⁴</span>
    <p>Mamy już komplet cen: wiemy, ile kosztuje trójkąt mnożenia macierzy, oraz że na naszym trójnogu cena wspólnego bitu wynosi <strong>D = 8/3</strong>. W tym etapie dzielimy te dwie liczby i dostajemy dolne ograniczenie na liczbę pomocniczych mnożeń <strong>r</strong>.</p>
    <p>Dla macierzy kwadratowych <strong>n × n</strong> każdy z trzech indeksów (gwiazdy i, pasma j i filtra k) przyjmuje <strong>n</strong> wartości, więc jego zapis wymaga <strong>log₂ n</strong> bitów. Skoro każda z trzech par ma odległość 2, cały trójkąt mnożenia kosztuje <MathTex tex="(2 + 2 + 2)\log_2 n = 6 \log_2 n" />.</p>
    <p>Z drugiej strony algorytm używający <strong>r</strong> pomocniczych mnożeń startuje od wspólnego numeru od 1 do r, czyli od <strong>log₂ r</strong> wspólnych bitów o cenie <strong>D</strong> każdy. Ponieważ lokalne operacje w A, B i C nie potrafią zwiększyć ceny, zasób na wejściu musi wystarczyć na cały trójkąt:</p>
    <Formula
      tex="D \cdot \log_2 r \ge 6 \log_2 n \;\Longrightarrow\; r \ge n^{6/D}"
      parts={[
        {
          tex: "D \\cdot \\log_2 r",
          label: "koszt wejścia",
          meaning: "Cena wspólnego numeru od 1 do r (tyle kosztuje r pomocniczych mnożeń w rozkładzie biliniowym).",
        },
        {
          tex: "6 \\log_2 n",
          label: "koszt trójkąta",
          meaning: "Łączny koszt trzech niezależnych przewodów (po 2 za każdy z 3 · log₂ n bitów) w mnożeniu macierzy n × n.",
        },
        {
          tex: "6/D",
          label: "wykładnik dolny",
          meaning: "Uwaga na mianownik: im mniejsze D, tym większy iloraz 6/D! Płaszczyzna (D = 3) daje tylko 6/3 = 2, natomiast trójnóg (D = 8/3) podnosi wykładnik do 6 ÷ (8/3) = 9/4 = 2,25.",
        },
      ]}
    />
    <Select label="Wybierz geometrię wyceny" names={["Trójnóg (D = 8/3)", "Płaszczyzna (D = 3)"]} index={Number(flat)} change={i => setFlat(i === 1)} />
    <div className="tensor-card">
      <Gauge label="Liczba bitów na jeden indeks (log₂ n)" min={1} max={8} value={bits} change={setBits} display={`${bits} · n = ${2 ** bits}`} />
      <p className="tensor-eq">{flat ? "3" : "(8/3)"} · log₂ r ≥ 6 · {bits} = {6 * bits}</p>
      <p>Dzielimy obie strony przez cenę jednego wspólnego bitu D. {flat ? "Dla płaszczyzny: 6 ÷ 3 = 2." : "Dla trójnogu: dzielenie przez 8/3 to mnożenie przez 3/8, czyli 6 · 3/8 = 18/8 = 9/4."}</p>
      <p className="tensor-eq">log₂ r ≥ {flat ? "2" : "(9/4)"} · {bits} = {number(bits * exponent)}</p>
      <p>Ponieważ funkcja <MathTex tex="2^x" /> jest rosnąca, podnosimy 2 do potęgi z każdej strony nierówności. Liczba mnożeń r musi być całkowita, więc zaokrąglamy w górę:</p>
      <p className="tensor-eq" aria-live="polite">r ≥ 2<sup>{number(bits * exponent)}</sup> &nbsp;⇒&nbsp; <strong>r ≥ {number(Math.ceil(count))}</strong></p>
    </div>
    <p>{flat
      ? "Na płaszczyźnie wychodzi jedynie oczywiste r ≥ n² (tyle jest samych pól w tabeli wynikowej). Przełącz na trójnóg i zobacz, jak niższa cena wspólnego bitu D = 8/3 wymusza znacznie więcej mnożeń!"
      : <>W ogólności <MathTex tex="2^{(9/4)\log_2 n} = \left(2^{\log_2 n}\right)^{9/4} = n^{9/4}" />. To dolna granica liczby pomocniczych mnożeń r w rozkładzie biliniowym – nie podaje ona dokładnego czasu pracy programu w sekundach, ale wyklucza szybsze tempo wzrostu.</>}</p>
    <Aside title="Dlaczego liczymy tu w bitach (log₂), skoro w pracy są logarytmy naturalne (ln)?">
      <p>Logarytm naturalny różni się od logarytmu przy podstawie 2 wyłącznie stałym dodatnim mnożnikiem: <MathTex tex="\ln x = (\ln 2) \cdot \log_2 x" />. Ten sam czynnik skraca się po obu stronach nierówności, więc wynik 9/4 w ogóle nie zależy od podstawy logarytmu.</p>
    </Aside>
  </>;
}

function Argument() {
  const [branch, setBranch] = useState(0);
  return <>
    <span className="tensor-kicker">Cel etapu 7 · zobaczyć dwie gałęzie rozumowania</span>
    <p>Co się stanie, jeśli w rozważanej rodzinie wycen nie znajdziemy potrzebnego trójnogu? Właśnie po to w dowodzie są dwie gałęzie.</p>
    <p>Autorzy na chwilę zakładają przeciwnie – że istnieje sposób mnożenia macierzy o wykładniku <strong>ω &lt; 9/4</strong> – i sprawdzają dwie wykluczające się sytuacje dla rodziny wycen:</p>
    <Select label="Sprawdź obie gałęzie dowodu" index={branch} names={["1. Położenie się zmienia", "2. Położenie jest stałe"]} change={setBranch} />
    <div className="tensor-card" aria-live="polite">
      <span className="tensor-kicker">{branch === 0 ? "Przypadek 1 · §7–11 (powstaje trójnóg)" : "Przypadek 2 · §12–27 (zbyt tanie sieci)"}</span>
      {branch === 0 ? <>
        <p>Gdy zmiana parametru w badanej rodzinie przesuwa wyróżniony punkt w przestrzeni wycen, można powiększyć malutki fragment tej przestrzeni i przejść do granicznego, jednorodnego trójnogu (warunki twierdzenia 7.1).</p>
        <p>Wtedy uruchamia się dokładnie mechanizm z etapów 1–6: dostajemy D = 8/3 oraz dolne ograniczenie <strong>r ≥ n<sup>9/4</sup></strong> dla każdego n. Lemat 2.4 przenosi ograniczenie rangi r na wykładnik obliczeń ω.</p>
        <strong>Przy założeniu ω &lt; 9/4 taki ruch prowadzi do sprzeczności. Pozostaje więc przypadek 2.</strong>
      </> : <>
        <p>Brak przesunięcia punktu pozwala spójnie wyceniać całe rodziny tensorów naraz. Jeśli jednak równocześnie przyjmiemy ω &lt; 9/4, twierdzenie 2.1 pozwala zbudować zaskakująco małe sieci obliczeniowe.</p>
        <p>Zastosowanie tych sieci do wielu list pozwoliłoby zbyt tanio sprawdzać, czy na każdej liście wszystkie elementy są różne. Tymczasem twierdzenie 2.2 podaje dla tego samego zadania niezależną dolną granicę, większą od uzyskanego kosztu.</p>
        <strong>Oba oszacowania wzajemnie się wykluczają. Założenie ω &lt; 9/4 upada!</strong>
      </>}
    </div>
    <p>Porównanie kosztów sieci przeprowadza się najpierw nad ciałami skończonymi, a lemat 2.5 przenosi wynik na dowolne ciało. W połączeniu z wcześniejszym górnym ograniczeniem <strong>ω ≤ 9/4</strong> daje to w modelu z pracy dokładną równość <strong>ω = 9/4</strong>.</p>
    <p className="tensor-note">Z długości ramion wynika, że każdą parę końców dzieli 1 + 1 = 2. Żeby uzyskać cenę 8/3 za jeden bit wspólny dla trzech końców, potrzebowaliśmy dodatkowych twierdzeń o wycenach. Na płaszczyźnie przy tych samych trzech odległościach cena wynosi 3.</p>
    <p className="tensor-caption">Powyższa siedmioetapowa ścieżka to mapa rozumowania z preprintu OpenAI (listopad 2026) – pokazuje rolę każdego głównego kroku. Pełne, techniczne dowody wszystkich lematów znajdują się w pracy pod linkami źródłowymi na dole kroku.</p>
  </>;
}

const stages = [
  { short: "Drogi", title: "Ile kosztują trzy osobne bity, a ile jeden wspólny?", content: Distances },
  { short: "Wzór", title: "Skąd bierze się poprawka i liczba 8/3?", content: Correction },
  { short: "Minimum", title: "Dlaczego cena nie spada poniżej 8/3?", content: Slopes },
  { short: "Długie ramię", title: "Jak docisnąć cenę do granicy na długim ramieniu?", content: LongArm },
  { short: "Równość", title: "Dlaczego wolno wrócić z długiego ramienia do (1, 1, 1)?", content: Rigidity },
  { short: "Iloraz", title: "Jak cena 8/3 daje wykładnik 9/4?", content: Rank },
  { short: "Cały argument", title: "Skąd w pełnym dowodzie bierze się ten trójnóg?", content: Argument },
];

export function Tripod() {
  const [index, setIndex] = useState(0);
  const nav = useRef<HTMLDivElement>(null);
  const step = stages[index]!;
  function go(next: number) {
    setIndex(next);
    if (nav.current && nav.current.getBoundingClientRect().top < 64) nav.current.scrollIntoView({ block: "start" });
  }
  return <div className="tensor-path">
    <div ref={nav} style={{ scrollMarginTop: "calc(var(--topbar-h) + 16px)" }} className="tensor-stage" role="group" aria-label="Etapy wyprowadzenia">
      {stages.map((s, i) => <button key={s.short} type="button" aria-pressed={i === index} onClick={() => go(i)}>{i + 1}. {s.short}</button>)}
    </div>
    <h3 aria-live="polite">{index + 1} / {stages.length} · {step.title}</h3>
    <step.content />
    <div className="tensor-actions">
      <button type="button" disabled={!index} onClick={() => go(index - 1)}>← Wstecz</button>
      <button type="button" onClick={() => go((index + 1) % stages.length)}>{index === stages.length - 1 ? "Od początku" : "Następny etap →"}</button>
    </div>
  </div>;
}
