import { useRef, useState } from "react";
import { Aside, MathTex } from "../lesson";
import { slopePair, tripodBound } from "./models";
import { Bars, Gauge, number, Select, Try } from "./tools";

const ends = ["A", "B", "C"];
const pairs = ["AB", "BC", "CA"];
const triangle = [[98, 42], [33, 42 + 65 * Math.sqrt(3)], [163, 42 + 65 * Math.sqrt(3)]] as const;
const tree = [[306, 42], [306 - 32.5 * Math.sqrt(3), 139.5], [306 + 32.5 * Math.sqrt(3), 139.5]] as const;

function Distances() {
  const [pair, setPair] = useState(1);
  const edge = pairs[pair]!;
  return <>
    <p>Każda para końców ma własny bit. Zmień parę. Na trójnogu droga prowadzi przez środek O, a każde ramię ma długość 1.</p>
    <Select label="Połączenie" names={pairs} index={pair} change={setPair}/>
    <svg role="img" aria-label={`Droga ${edge} w obu układach ma długość 2`} viewBox="0 0 404 202">
      <text x="98" y="16">Płaszczyzna</text><text x="306" y="16">Trójnóg</text>
      <path d="M202 5V198" stroke="var(--topic-line)"/>
      {triangle.map(([x, y], i) => {
        const [x2, y2] = triangle[(i + 1) % 3]!;
        return <line key={i} x1={x} y1={y} x2={x2} y2={y2} strokeWidth={pair === i ? 5 : 2}
          stroke={pair === i ? "var(--cyan)" : "var(--topic-line)"}/>;
      })}
      {tree.map(([x,y], i) => <line key={i} x1={306} y1={107} x2={x} y2={y}
        stroke={edge.includes(ends[i]!) ? "var(--pink)" : "var(--topic-line)"} strokeWidth={edge.includes(ends[i]!) ? 5 : 2}/>)}
      <circle cx={306} cy={107} r={4}/><text x={322} y={102}>O</text>
      {[triangle, tree].map((points, k) => points.map(([x,y], i) => <g key={k * 3 + i}>
        <circle cx={x} cy={y} r={5}/><text x={x + (i === 1 ? -17 : 17)} y={y + 5}>{ends[i]}</text>
      </g>))}
      <text x="98" y="193" fill="var(--cyan)">{edge} = 2</text>
      <text x="306" y="193" fill="var(--pink)">{edge} = 1 + 1 = 2</text>
    </svg>
    <p className="tensor-eq">Trzy osobne bity · 2 + 2 + 2 = <strong>6</strong></p>
    <p>Teraz pytamy o jeden bit wspólny dla A, B i C. Oznaczmy jego cenę przez <b>D</b>. Na płaszczyźnie połowa obwodu daje 3. Na trójnogu drogi się pokrywają. Twierdzenia o cieniach na płaszczyźnie nie można tu zastosować.</p>
    <Try question="Czy trzy pomiary po 2 wystarczą, by ustalić D?" answers={[
      { label: "Tak, D = 3", why: "Tak wyszło na płaszczyźnie. Pomiary par nie mówią, jak wycenić zgodność całej trójki." },
      { label: "Potrzebna jest kolejna reguła", correct: true, why: "Ustalimy najpierw, jak nisko może zejść cena. Potem sprawdzimy, czy tę granicę da się osiągnąć." },
    ]}/>
  </>;
}

function Correction() {
  const [arms, setArms] = useState([1, 1, 1]);
  const { total, correction, bound } = tripodBound(arms[0]!, arms[1]!, arms[2]!);
  const equal = arms.every(a => a === 1);
  return <>
    <p>Oznacz długości ramion przez a, b, c. Z trzech odległości możemy już uzyskać dolne ograniczenie ceny D. Oznaczmy je przez D∗. W propozycji 8.1 autorzy podają dla dodatnich ramion wzór</p>
    <MathTex block tex="D\ge D_* = a+b+c-\frac{1}{1/a+1/b+1/c}."/>
    <Aside title="Do jakich układów stosuje się wzór?">
      <p>Wystarczą odległości AB = a + b, BC = b + c oraz CA = c + a w przestrzeni wycen z pracy. Na tym etapie nie trzeba jeszcze mieć trzech nieskończonych ramion. Wzór obejmuje też nasz płaski trójkąt.</p>
      <p>Autorzy zakładają tu, że współczynniki należą do ciała algebraicznie domkniętego, na przykład do liczb zespolonych. Oznacza to, że każdy wielomian jednej zmiennej dodatniego stopnia ma w tym zbiorze pierwiastek. Powrót do innych ciał jest osobnym krokiem dowodu.</p>
    </Aside>
    <p>Najpierw sumujesz długości. Następnie odwracasz każdą długość, dodajesz te trzy ułamki i odwracasz sumę. Ostatni wynik odejmujesz od pierwszego.</p>
    <div className="tensor-card">
      {arms.map((v, i) => <Gauge key={i} label={`Ramię O${ends[i]}`} min={.5} max={4} step={.5} value={v}
        change={n => setArms(arms.map((a,j) => j === i ? n : a))}/>)}
      <div className="tensor-actions"><button onClick={() => setArms([1,1,1])}>Trzy jedynki</button><button onClick={() => setArms([2,2,2])}>Trzy dwójki</button></div>
      <Bars max={total} rows={[
        { label: "Suma", n: total, text: number(total) },
        { label: "Po odjęciu", n: bound, text: number(bound, 4) },
      ]}/>
      <div aria-live="polite">
        <p>Odejmujesz 1 ÷ ({arms.map(v => `1/${number(v)}`).join(" + ")}) {equal ? "= 1/3" : `≈ ${number(correction, 4)}`}.</p>
        <p className="tensor-eq">{equal ? <>D∗ = 3 − 1/3 = 9/3 − 1/3 = <strong>8/3</strong></> : <>D∗ ≈ {number(total)} − {number(correction,4)} ≈ <strong>{number(bound,4)}</strong></>}</p>
      </div>
    </div>
    <p className="tensor-note">Dla jednostkowych ramion wiemy na razie, że <strong>D ≥ 8/3</strong>. Liczba 3 też spełnia tę nierówność. Dlaczego granica ma właśnie taką wartość? Sprawdźmy to niezależnie dla równych ramion.</p>
  </>;
}

function Regroup() {
  const [axis, setAxis] = useState(0);
  const [chosen, setChosen] = useState(0);
  const site = ends[chosen]!;
  const byOutput = axis === 0;
  const [left, right] = ends.filter(name => name !== site);
  return <div className="tensor-card">
    <p>Odczytaj A → B jako „ustalam wejście A, wynik zapisuję w B”. Zmieniam wtedy długość listy w pozostałym miejscu C.</p>
    <Select label="Jak połączyć oszacowania w pary?" names={["Według wyniku", "Według stałego wejścia"]} index={axis} change={setAxis}/>
    <Select label={byOutput ? "Wynik" : "Stałe wejście"} names={ends} index={chosen} change={setChosen}/>
    <table className="tensor-pairs">
      <thead><tr><th scope="col">Stałe wejście</th>{ends.map(output => <th key={output} scope="col">Wynik {output}</th>)}</tr></thead>
      <tbody>{ends.map(input => <tr key={input}>
        <th scope="row">{input}</th>
        {ends.map(output => <td key={output} data-marked={input !== output && (byOutput ? output : input) === site}>
          {input === output ? "—" : input + " → " + output}
        </td>)}
      </tr>)}</tbody>
    </table>
    <p aria-live="polite" className="tensor-note">{byOutput ?
      <>W kolumnie {site} oszacowania {left} → {site} i {right} → {site} dają razem dolne ograniczenie D. Mamy trzy kolumny, więc łącznie szacujemy od dołu <strong>3D</strong>.</> :
      <>W wierszu {site} oszacowania {site} → {left} i {site} → {right} pochodzą z różnych kolumn. W obu ustalamy {site}. To pozwoli ograniczyć sumę dwóch ułamków. Każde pole nadal liczymy tylko raz.</>}</p>
  </div>;
}

function Slopes() {
  const [split, setSplit] = useState(50);
  const x = split / 100, y = 1 - x;
  const sum = slopePair(x, y);
  return <>
    <p>W §9 autorzy badają mnożenie wielomianów. Taki iloczyn miesza dwie listy współczynników. Można powiększać jedną listę, drugą albo obie. W każdym z trzech miejsc można umieścić wynik, więc mamy trzy pomiary.</p>
    <p>Wszystkie ramiona mają teraz długość 1. Gdy obie listy zwiększamy w tej samej proporcji, tempo wzrostu ceny w skali logarytmicznej wynosi D. Zwiększając listy osobno, dostajemy dwie składowe tego tempa.</p>
    <p>Dla każdego z trzech wyników obie składowe sumują się do D. Każdą szacujemy od dołu osobno. Zobacz, jak z sześciu oszacowań powstają trzy nowe pary.</p>
    <Regroup/>
    <p>W każdej nowej parze dolne oszacowania mają postać <strong>2/(1 + u)</strong> i <strong>2/(1 + v)</strong>. Dwójka to odległość między miejscem zmienianego wejścia a wynikiem. Liczby u i v mierzą, o ile dwa wykresy z pracy wystają ponad prostą o nachyleniu 1. Każda jest nieujemna, a razem dają najwyżej 1.</p>
    <Aside title="Skąd wzięły się u, v i ułamki z dwójką?">
      <p>Dla wyniku w k oznaczmy przez Pₖ(x,y) część ceny zależną od względnych długości wejść x i y. Lemat 9.1 daje Pₖ(tx,ty) = Pₖ(x,y) + D ln t. Przy t = 1 nachylenie prawej strony względem t wynosi D.</p>
      <p>Niech pierwsze wejście oznaczone literą i ma długość 1. Dwa pozostałe miejsca j i k dzieli odległość 2. Dlatego autorzy badają funkcję F(t) = exp(Pₖ(1,t)/2). Po podzieleniu przez graniczne nachylenie tej funkcji dostajemy wykres G, którego nachylenie maleje do 1. Jest więc co najmniej 1. To oznacza, że G(t) − t nie maleje.</p>
      <p>Niech u będzie granicą różnicy G(t) − t. Wtedy G(1) ≤ 1 + u. Po odwróceniu przekształcenia cena wynosi 2 ln G(t) plus stała. Jej pochodna to 2G′(t)/G(t). W punkcie 1 licznik wynosi co najmniej 2, a mianownik najwyżej 1 + u. Stąd dolna granica 2/(1 + u). Zamiana wejść daje drugi składnik dla tego samego wyniku.</p>
      <p>Skąd ograniczenie sumy? Zostaw wejście i na miejscu, zamień role j i k. To inny pomiar. Obie funkcje F mają to samo graniczne nachylenie. Po normalizacji ich suma S spełnia S(3t + 1) ≥ 3S(t). W pracy wynika to z podziału większego mnożenia na trzy bloki. Po n powtórzeniach argument wynosi 3ⁿ(t + ½) − ½. Ponieważ S(t)/t dąży do 2, po podzieleniu przez 3ⁿ dostajemy S(t) ≤ 2t + 1. Stąd graniczne nadwyżki u i v sumują się do co najwyżej 1.</p>
      <p>Tak grupujemy sześć składników według ustalonego wejścia. Nazwy u, v odpowiadają tu βᵢₖ, βᵢⱼ z §9.3. Uzasadnienie istnienia profili, ich wklęsłości po przekształceniu oraz przejścia przez punkty bez pochodnej znajduje się w lemacie 9.1 i propozycji 9.2.</p>
    </Aside>
    <p>Szukamy najmniejszej sumy dwóch ułamków. Wzrost mianownika zmniejsza ułamek, więc wystarczy rozważyć pełną sumę u + v = 1. Suwak bada tę nierówność liczbową. Nie każdy podział musi odpowiadać wycenie.</p>
    <div className="tensor-card">
      <Gauge label="Podziel jedynkę" value={split} min={0} max={100} change={setSplit} display={`u = ${number(x)} · v = ${number(y)}`}/>
      <Bars max={2} rows={[{label:"2 / (1 + u)", n:2/(1+x), text:number(2/(1+x),3)}, {label:"2 / (1 + v)", n:2/(1+y), text:number(2/(1+y),3)}]}/>
      <div className="tensor-actions"><button onClick={() => setSplit(0)}>Wszystko po jednej stronie</button><button onClick={() => setSplit(50)}>Po równo</button></div>
      <p className="tensor-eq" aria-live="polite">{split === 50 ? <>4/3 + 4/3 = <strong>8/3</strong></> : <>Suma ≈ <strong>{number(sum,4)}</strong> &gt; 8/3</>}</p>
    </div>
    <p>Przy równym podziale każdy mianownik to 1 + 1/2 = 3/2. Dzieląc 2 przez 3/2, dostajemy 2 · 2/3 = 4/3. Dwa takie składniki dają 8/3.</p>
    <Aside title="Czy między pozycjami suwaka da się zejść niżej?">
      <p>Oznacz mianowniki przez p = 1 + u i q = 1 + v. Mamy p + q = 3. Po sprowadzeniu do wspólnego mianownika otrzymujesz 2/p + 2/q = 6/(pq). To wyrażenie jest najmniejsze, gdy iloczyn pq jest największy.</p>
      <p>Kwadrat różnicy jest nieujemny, więc 4pq = (p + q)² − (p − q)² ≤ 9. Równość zachodzi dla p = q = 3/2. Wtedy 6 ÷ (9/4) = 8/3.</p>
    </Aside>
    <p className="tensor-note">Dodajemy trzy nierówności z kolumn tabeli. Po lewej mamy trzy razy D. Te same sześć składników po prawej sumujemy wierszami. Każdy wiersz daje co najmniej 8/3. Stąd 3D ≥ 3 · 8/3, czyli <strong>D ≥ 8/3</strong>. Wciąż musimy uzasadnić równość.</p>
  </>;
}

function LongArm() {
  const [power, setPower] = useState(1);
  const b = 2 ** power;
  const tail = 1 / (4 * b + 2);
  return <>
    <p>W §7–8 autorzy rozpatrują szczególną rodzinę wycen. Po zmianie skali otrzymują trzy ustalone półproste. Gdy wszystkie odległości od środka mnożą przez tę samą dodatnią liczbę, ceny też mnożą się przez tę liczbę. To <strong>jednorodność</strong>.</p>
    <p>Na dwóch ramionach ustaw punkty w odległości 1 od środka. Na trzecim przesuwaj punkt na odległość b. Po wstawieniu do wzoru z etapu 2 otrzymujesz</p>
    <MathTex block tex="D_*(1,1,b)= b+2-\frac{b}{2b+1}"/>
    <MathTex block tex="= b+\frac32+\frac{1}{4b+2}."/>
    <Aside title="Skąd ostatni ułamek?">
      <p>Suma odwrotności to 1 + 1 + 1/b = (2b + 1)/b. Po odwróceniu odejmujemy więc b/(2b + 1). To nieco mniej niż połowa.</p>
      <p>Rozpisz 2 jako 3/2 + 1/2. Pozostaje obliczyć 1/2 − b/(2b + 1). Przy wspólnym mianowniku 4b + 2 licznik wynosi (2b + 1) − 2b = 1.</p>
    </Aside>
    <div className="tensor-card">
      <Gauge label="Długość trzeciego ramienia" min={0} max={10} value={power} display={String(b)} change={setPower}/>
      <Bars max={1/6} rows={[{label:"1 / (4b + 2)", n:tail,text:number(tail,6)}]}/>
      <p aria-live="polite">Po odjęciu b zostaje <strong>{number(1.5 + tail,6)}</strong>. Dolna granica po tym odjęciu zbliża się do 1,5.</p>
    </div>
    <p>To dopiero połowa argumentu. <strong>Osobne oszacowanie z góry</strong> z §8 mówi, że dla dowolnie małego ε &gt; 0 i wszystkich dostatecznie dużych b cena D nie przekracza b + 3/2 + 4ε.</p>
    <Aside title="Jak prostokątne macierze pomagają znaleźć górną granicę?">
      <p>Pomnóż macierz s × q przez q × s, gdzie s = √N, a q jest pierwiastkiem czwartego stopnia z N. Na przykład dla N = 16 otrzymujesz rozmiary 4 × 2 i 2 × 4. Wynik ma N pól. To przykład kształtu, oszacowania dotyczą rosnących rozmiarów.</p>
      <p>Lemat 8.2 rozdziela każdy wzór na pole wyniku na krótką sumę i poprawkę. Krótka suma wymaga najwyżej N do potęgi ε prostych iloczynów. Wszystkie poprawki razem można złożyć z najwyżej N do potęgi 1 − δ wspólnych składników dla pewnego δ &gt; 0.</p>
      <p>Punkty tworzą dwie pary. W każdej parze odległość wynosi h. Każda odległość między punktami z różnych par wynosi L. Na dwóch krótkich odcinkach długości h dostarczenie poprawek kosztuje w skali ln N najwyżej (1 − δ)L + 2h. Przy h/L &lt; δ/2 to mniej niż L. Drugą część ogranicza oszacowanie dla czterech punktów z końca §7.</p>
      <p>Dokładniej, średnia dwóch cen trójek plus h/4 jest w granicy najwyżej L + (1/2 + ε)h. Jedna cena jest co najmniej L + h/4. Podwój nierówność i odejmij tę dolną granicę. Druga cena jest najwyżej L + h/4 + 2εh.</p>
      <p>Ramiona miały długości h/2, h/2, L − h/2. Dzieląc przez h/2, otrzymujesz 1, 1, b, gdzie b = 2L/h − 1. Prawa strona po podzieleniu wynosi b + 3/2 + 4ε. Autorzy wykonują to przejście na jednym granicznym trójnogu. Szczegóły konstrukcji są w §8, s. 31–33.</p>
    </Aside>
    <p className="tensor-note">Różnica Δ = D − D∗ jest nieujemna. Dla dostatecznie długiego ramienia jest też najwyżej 4ε. Skoro ε możemy wybrać dowolnie małe, <strong>Δ dąży do zera</strong>. Suwak pokazuje tylko znany składnik dolnej granicy. Nie znamy z niego D.</p>
  </>;
}

function Rigidity() {
  const [applied, setApplied] = useState(false);
  return <>
    <p>Skoro różnica cen znika dla bardzo długiego ramienia, czy znika też przy b = 1? Sprawdź dwa przykładowe wykresy błędu. Oba dążą do zera.</p>
    <svg viewBox="0 0 398 173" role="img" aria-label="Funkcje zero i jeden przez b dążą do zera, ale dla b równego 1 mają różne wartości.">
      <path d="M42 14V135H371" stroke="var(--topic-line)" fill="none"/>
      <path d="M42 135H371" stroke="var(--lime)" strokeWidth="3"/>
      <polyline points={Array.from({length:101},(_,i)=>`${42+3.29*i},${135-110/(1+.15*i)}`).join(" ")} fill="none" stroke="var(--pink)" strokeWidth="3"/>
      {[1,4,8,12,16].map(b=><text key={b} x={42+329*(b-1)/15} y={158}>{b}</text>)}
      <text x={389} y={158}>b</text><text x={21} y={30}>1</text><text x={21} y={139}>0</text>
      <text x={132} y={48} fill="var(--pink)">1/b</text>
      <text x={244} y={105} fill="var(--lime)">stałe zero</text>
    </svg>
    <p>Jedna funkcja przy b = 1 ma wartość 1, a druga 0. Sama granica niczego tu nie rozstrzyga. To porównanie funkcji, nie propozycje wycen.</p>
    <div className="tensor-card">
      <span className="tensor-kicker">Kluczowy wynik pracy · propozycja 8.1</span>
      <p>Na <strong>tym samym jednorodnym trójnogu w przestrzeni widmowej</strong> wystarczy, że różnica Δ znika w granicy wzdłuż jednego ramienia przy dwóch pozostałych ustalonych i dodatnich. Wtedy Δ wynosi zero dla każdej trójki dodatnich długości.</p>
      <div className="tensor-actions"><button aria-pressed={applied} onClick={() => setApplied(!applied)}>{applied ? "Cofnij użycie twierdzenia" : "Zastosuj do ramion 1, 1, 1"}</button></div>
      <p aria-live="polite" className="tensor-eq">{applied ? <>D = D∗ + 0 = 3 − 1/3 = <strong>8/3</strong></> : <>D ≥ 8/3 · Czy jest równość?</>}</p>
    </div>
    <Aside title="Dlaczego w tym twierdzeniu zero nie może pozostać w jednym miejscu?">
      <p>Autorzy używają współrzędnych odwrotnych vᵢ = 1/aᵢ. Nieskończenie długiemu ramieniu odpowiada teraz brzeg vᵢ = 0. Różnicę Δ można tam przedłużyć przez granicę. Jest nieujemna.</p>
      <p>W §10–11 porównują ważone całki tej różnicy wzdłuż kierunków współrzędnych. Całka to granica sum małych pól. W punkcie z Δ = 0 oszacowanie (11.2) wymusza równość tych całek w dostępnych kierunkach. Oznaczmy ich wspólną wartość przez J. Mamy J ≥ 0.</p>
      <p>Przeskalowanie v przez czynnik t dzieli Δ przez t. Korzystając z tej reguły i z oszacowań zmian cen, autorzy uzyskują w §11.2 nierówność, w której −J jest co najmniej sumą nieujemnych całek. Jednocześnie −J ≤ 0. Wszystkie składniki muszą więc zniknąć.</p>
      <p>Ciągła nieujemna funkcja o zerowej całce z dodatnią wagą musi być zerowa wzdłuż całej badanej drogi. Gdyby gdzieś była dodatnia, dawałaby dodatni wkład na małym odcinku. Na brzegu osobny argument dla kierunku w głąb przenosi zero do wnętrza.</p>
      <p>We wnętrzu zwiększamy kolejno każdą współrzędną, zachowując zero. Dowolną dodatnią trójkę można wspólnie powiększyć, aż znajdzie się w tym obszarze. Cofnięcie skali zachowuje zero. To wyjaśnia rolę jednorodności. Dowody oszacowań całkowych i przejścia z brzegu są w §11, s. 39–43.</p>
    </Aside>
  </>;
}

function Rank() {
  const [bits, setBits] = useState(4);
  const [flat, setFlat] = useState(false);
  const exponent = flat ? 2 : 9 / 4;
  const count = 2 ** (bits * exponent);
  return <>
    <p>Każdy z indeksów osoby, produktu i kina ma n możliwości. To log₂ n bitów na połączenie, czyli łącznie koszt 6 log₂ n. Żeby uzyskać ten układ z jednego numeru o r wartościach, trzeba mieć na wejściu co najmniej tyle samo.</p>
    <Select label="Wycena" names={["Trójnóg z równością", "Płaszczyzna"]} index={Number(flat)} change={i => setFlat(i === 1)}/>
    <div className="tensor-card">
      <Gauge label="Liczba bitów na parę" min={1} max={8} value={bits} change={setBits} display={`${bits} · n = ${2 ** bits}`}/>
      <p className="tensor-eq">{flat ? "3" : "(8/3)"} · log₂ r ≥ 6 · {bits} = {6 * bits}</p>
      <p>Dzielimy obie strony przez dodatnią cenę wspólnego bitu. {flat ? "6 ÷ 3 = 2." : "Dzielenie przez 8/3 to mnożenie przez 3/8. Mamy więc 6 · 3/8 = 18/8 = 9/4."}</p>
      <p className="tensor-eq">log₂ r ≥ {flat ? "2" : "(9/4)"} · {bits} = {number(bits * exponent)}</p>
      <p>Funkcja 2 do potęgi x rośnie. Podnosimy 2 do potęgi z każdej strony nierówności. Liczba składników r jest całkowita, więc dolną granicę zaokrąglamy w górę.</p>
      <p className="tensor-eq" aria-live="polite">r ≥ 2<sup>{number(bits * exponent)}</sup> &nbsp;⇒&nbsp; <strong>r ≥ {number(Math.ceil(count))}</strong></p>
    </div>
    <p>{flat ? "Na płaszczyźnie ten rachunek daje r ≥ n². Zmień wycenę i zobacz, jak tańszy wspólny bit wymusza większą liczbę iloczynów." : <>Ogólnie 2 do potęgi (9/4) · log₂ n to (2<sup>log₂ n</sup>)<sup>9/4</sup> = n<sup>9/4</sup>.</>} To dolna granica liczby iloczynów w rozkładzie biliniowym. Nie mówi, że wystarczy dokładnie tyle, ani ile sekund zajmie program.</p>
    <Aside title="Dlaczego można liczyć w bitach, skoro w pracy są logarytmy naturalne?">
      <p>Każdy logarytm naturalny jest równy logarytmowi o podstawie 2 pomnożonemu przez ln 2. Ten sam dodatni czynnik skraca się po obu stronach porównania.</p>
    </Aside>
  </>;
}

function Argument() {
  const [branch, setBranch] = useState(0);
  return <>
    <p>Ważne pytanie brzmi, czy autorzy po prostu zaczynają od trójnogu, którego potrzebują. Właściwy dowód biegnie przez sprzeczność. Na chwilę zakładają, że wykładnik ω jest mniejszy od 9/4.</p>
    <Select label="Sprawdź obie możliwości" index={branch} names={["Położenie się zmienia", "Położenie jest stałe"]} change={setBranch}/>
    <div className="tensor-card" aria-live="polite">
      <span className="tensor-kicker">{branch === 0 ? "Przypadek 1 · §7–11" : "Przypadek 2 · §12–27"}</span>
      {branch === 0 ? <>
        <p>Gdy w rozważanej rodzinie zmiana parametru przesuwa wyróżnione miejsce w przestrzeni wycen, można powiększyć mały fragment tej przestrzeni i przejść do granicznego trójnogu. Konstrukcja wymaga warunków z twierdzenia 7.1.</p>
        <p>Dla tej konstrukcji działa argument z długim ramieniem. Dostajemy D = 8/3 i dolną granicę r ≥ n<sup>9/4</sup> dla każdego n. Lemat 2.4 przenosi takie ograniczenie rangi na wykładnik obliczeń.</p>
        <strong>Przy założeniu ω &lt; 9/4 taki ruch jest wykluczony. Sprawdź drugą możliwość.</strong>
      </> : <>
        <p>Brak tego ruchu pozwala autorom zgodnie wyceniać całe rodziny tensorów. Przy założeniu ω &lt; 9/4 prowadzi to do konstrukcji mniejszych sieci obliczeniowych, opisanej w twierdzeniu 2.1.</p>
        <p>Zastosowanie konstrukcji do wielu list pozwoliłoby zbyt tanio sprawdzać, czy na każdej liście wszystkie elementy są różne. Dla tego samego zadania twierdzenie 2.2 daje niezależną dolną granicę większą od uzyskanego kosztu.</p>
        <strong>Oba ograniczenia są nie do pogodzenia. Zawodzi założenie ω &lt; 9/4.</strong>
      </>}
    </div>
    <p>Autorzy przeprowadzają porównanie kosztów sieci nad ciałami skończonymi, a lemat 2.5 pozwala przenieść wynik na dowolne ciało. Wcześniejsze ograniczenie z góry daje ω ≤ 9/4. Razem z dolnym daje równość.</p>
    <Try question="Które zdanie wynika z samych długości ramion?" answers={[
      { label: "Każda para jest w odległości 2", correct: true, why: "Wystarczy dodać dwie jedynki. Uzasadnienie ceny dla trzech miejsc wymaga własności wyceny." },
      { label: "Każdy taki układ ma D = 8/3", why: "Na płaszczyźnie te same trzy odległości dały 3. Do równości na trójnogu potrzebowaliśmy dodatkowych warunków." },
    ]}/>
    <p className="tensor-caption">To mapa rozumowania w preprincie. Zależności pomiędzy lematami pokazują, po co jest każdy z nich. Pełne dowody lematów są w pracy pod linkiem poniżej.</p>
  </>;
}

const stages = [
  { short: "Drogi", title: "Co kosztuje 6?", content: Distances },
  { short: "Wzór", title: "Skąd odejmowanie jednej trzeciej?", content: Correction },
  { short: "Minimum", title: "Dlaczego cena nie spada poniżej 8/3?", content: Slopes },
  { short: "Długie ramię", title: "Jak zbliżyć się do granicy?", content: LongArm },
  { short: "Równość", title: "Dlaczego wolno wrócić do trzech jedynek?", content: Rigidity },
  { short: "Iloraz", title: "Jak 8/3 prowadzi do 9/4?", content: Rank },
  { short: "Cały argument", title: "Czy zawsze istnieje taki trójnóg?", content: Argument },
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
    <div ref={nav} style={{scrollMarginTop:"calc(var(--topbar-h) + 16px)"}} className="tensor-stage" role="group" aria-label="Etapy wyprowadzenia">
      {stages.map((s,i) => <button key={s.short} type="button" aria-pressed={i === index} onClick={() => go(i)}>{i + 1}. {s.short}</button>)}
    </div>
    <h3 aria-live="polite">{index + 1} / {stages.length} · {step.title}</h3>
    <step.content/>
    <div className="tensor-actions">
      <button disabled={!index} onClick={() => go(index - 1)}>← Wstecz</button>
      <button onClick={() => go((index + 1) % stages.length)}>{index === stages.length - 1 ? "Od początku" : "Następny etap →"}</button>
    </div>
  </div>;
}
