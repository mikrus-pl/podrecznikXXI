"""Ręczne poprawki po parsowaniu (sprawdzone wzrokowo na stronach PDF).

Wzory, których nie da się zapisać czystym tekstem Unicode (ułamki, symbol Newtona, pierwiastki, układy równań),
zapisujemy w notacji LaTeX w ogranicznikach $…$ (do renderowania np. KaTeX). Proste potęgi/indeksy – Unicode (a², aₙ).
"""

ROZ = "Zakres rozszerzony. Uczeń spełnia wymagania określone dla zakresu podstawowego, a ponadto:"

FIXES = {
    # Dz.U. 2024 poz. 1019, s. 327–333 (matematyka) – pp2024 (dziedziczone w pp2025/pp2026)
    ("pp2024", "matematyka.podstawowy.json"): {
        "items": {
            ("I", "5)"): "stosuje monotoniczność potęgowania, w szczególności własności: jeśli x < y oraz a > 1, to aˣ < aʸ, "
                         "zaś gdy x < y i 0 < a < 1, to aˣ > aʸ;",
            ("III", "1)"): "przekształca równania i nierówności w sposób równoważny, w tym np. przekształca równoważnie "
                           "równanie $\\frac{5}{x+1} = \\frac{x+3}{2x-1}$;",
            ("V", "12)"): "na podstawie wykresu funkcji y = f(x) szkicuje wykresy funkcji y = f(x − a), y = f(x) + b;",
            ("V", "13)"): "posługuje się funkcją $f(x) = \\frac{a}{x}$, w tym jej wykresem, do opisu i interpretacji "
                          "zagadnień związanych z wielkościami odwrotnie proporcjonalnymi, również w zastosowaniach "
                          "praktycznych;",
            ("V", "14)"): "posługuje się funkcjami wykładniczą i logarytmiczną, w tym ich wykresami, do opisu "
                          "i interpretacji zagadnień związanych z zastosowaniami praktycznymi.",
            ("VII", "2)"): "korzysta z wzorów $\\sin^2 \\alpha + \\cos^2 \\alpha = 1$, $\\operatorname{tg} \\alpha = "
                           "\\frac{\\sin \\alpha}{\\cos \\alpha}$;",
            ("VII", "3)"): "stosuje twierdzenie cosinusów oraz wzór na pole trójkąta $P = \\frac{1}{2} \\cdot a \\cdot b "
                           "\\cdot \\sin \\gamma$;",
            ("VII", "4)"): "oblicza kąty trójkąta prostokątnego i długości jego boków przy odpowiednich danych (rozwiązuje "
                           "trójkąty prostokątne, w tym z wykorzystaniem funkcji trygonometrycznych).",
            ("IX", "3)"): "oblicza odległość dwóch punktów w układzie współrzędnych;",
            ("IX", "4)"): "posługuje się równaniem okręgu (x − a)² + (y − b)² = r²;",
            ("IX", "5)"): "wyznacza obrazy okręgów i wielokątów w symetriach osiowych względem osi układu współrzędnych, "
                          "symetrii środkowej (o środku w początku układu współrzędnych).",
        },
    },
    ("pp2024", "matematyka.rozszerzony.json"): {
        "intro": {
            "IV": "Zakres rozszerzony. Uczeń spełnia wymagania określone dla zakresu podstawowego, a ponadto rozwiązuje "
                  "układy równań liniowych i kwadratowych z dwiema niewiadomymi, które można sprowadzić do równania "
                  "kwadratowego lub liniowego, a które nie są trudniejsze niż $\\begin{cases} x^2 + y^2 + ax + by = c \\\\ "
                  "x^2 + y^2 + dx + ey = f \\end{cases}$.",
            "V": ROZ,
            "VI": ROZ,
        },
        "items": {
            ("II", "4)"): "stosuje podstawowe własności trójkąta Pascala oraz następujące własności współczynnika "
                          "dwumianowego (symbolu Newtona): $\\binom{n}{0} = 1$, $\\binom{n}{1} = n$, $\\binom{n}{n-1} = n$, "
                          "$\\binom{n}{k} = \\binom{n}{n-k}$, $\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$;",
            ("II", "5)"): "korzysta ze wzorów na: a³ + b³, a³ − b³, aⁿ − bⁿ, (a + b)ⁿ i (a − b)ⁿ;",
            ("II", "6)"): "dodaje i odejmuje wyrażenia wymierne, np.: $\\frac{1}{x+1} - \\frac{1}{x}$, $\\frac{1}{x} + "
                          "\\frac{1}{x^2} + \\frac{1}{x^3}$, $\\frac{x+1}{x+2} + \\frac{x-1}{x+1}$.",
            ("III", "7)"): "rozwiązuje równania wymierne postaci V(x)/W(x) = 0, gdzie wielomiany V(x) i W(x) są zapisane "
                           "w postaci iloczynowej.",
            ("V", "1)"): "na podstawie wykresu funkcji y = f(x) rysuje wykresy funkcji y = −f(x), y = f(−x);",
            ("V", "2)"): "posługuje się złożeniami funkcji;",
            ("V", "3)"): "dowodzi monotoniczności funkcji zadanej wzorem, jak w przykładzie: wykaż, że funkcja "
                         "$f(x) = \\frac{x-1}{x+2}$ jest monotoniczna w przedziale (−∞, −2).",
            ("VI", "1)"): "oblicza granice ciągów, korzystając z granic ciągów typu $\\frac{1}{n}$, $\\sqrt[n]{a}$ oraz "
                          "twierdzeń o granicach sumy, różnicy, iloczynu i ilorazu ciągów zbieżnych, a także twierdzenia "
                          "o trzech ciągach;",
            ("VI", "2)"): "rozpoznaje zbieżne szeregi geometryczne i oblicza ich sumę.",
        },
    },
    # IBE PIB, projekt matematyki LO (październik 2026), s. 4–5 i 9
    ("pp2027", "matematyka.podstawowy.json"): {
        "items": {
            ("II", "8)"): "rozwiązuje równania typu równania typu $\\frac{W_1(x)}{V_1(x)} = \\frac{W_2(x)}{V_2(x)}$, gdzie "
                          "W₁(x), W₂(x), V₁(x) oraz V₂(x) są wielomianami stopnia co najwyżej pierwszego.",
            ("III", "5)"): "posługuje się funkcją $f(x) = \\frac{a}{x}$, w tym jej wykresem, do opisu i interpretacji "
                           "zagadnień związanych z wielkościami odwrotnie proporcjonalnymi;",
            ("IV", "2)"): "stosuje definicje sinusa, cosinusa i tangensa dla kątów ostrych w trójkącie prostokątnym, stosuje "
                          "wzory $\\sin^2\\alpha + \\cos^2\\alpha = 1, \\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}"
                          "{\\cos\\alpha}$ dla kąta ostrego – rok bazowy;",
            ("IV", "3)"): "stosuje definicje sinusa, cosinusa i tangensa dla kątów o mierze od 0 do 180 stopni, stosuje wzory "
                          "$\\sin^2\\alpha + \\cos^2\\alpha = 1, \\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$; "
                          "wykorzystuje trygonometrię do prostych obliczeń geometrycznych;",
        },
    },
    ("pp2027", "matematyka.rozszerzony.json"): {
        "items": {
            ("III", "1)"): "bada monotoniczność ciągu, oblicza granice ciągów, korzystając z granic ciągów typu "
                           "$\\frac{1}{n}$, $\\sqrt[n]{a}$ oraz twierdzeń o granicach sumy, różnicy, iloczynu i ilorazu "
                           "ciągów zbieżnych;",
        },
    },
}


def _num(label):
    import re
    m = re.match(r"(\d+)", label or "")
    return int(m.group(1)) if m else 0


def apply(version, fname, rec):
    """Stosuje poprawki do rekordu JSON (dict). Zwraca listę opisów zmian."""
    fx = FIXES.get((version, fname))
    if not fx:
        return []
    done = []
    secs = {s["code"]: s for s in rec["sections"]}
    for code, intro in fx.get("intro", {}).items():
        if code in secs:
            secs[code]["intro"] = intro
            done.append("intro %s" % code)
    for (code, label), text in fx.get("items", {}).items():
        s = secs.get(code)
        if s is None:
            continue
        hit = [it for it in s["items"] if it["label"] == label]
        if hit:
            hit[0]["text"] = text
            hit[0]["items"] = []
        else:
            s["items"].append({"code": "%s.%d" % (code, _num(label)), "label": label, "text": text, "items": []})
        s["items"].sort(key=lambda it: _num(it["label"]))
        done.append("%s %s" % (code, label))
    # usuń elementy o etykietach spoza zakresu poprawionych list (śmieci po złym scaleniu)
    for code in {c for c, _ in fx.get("items", {})}:
        s = secs[code]
        seen = set()
        uniq = []
        for it in s["items"]:
            if it["label"] in seen or it["label"] is None:
                continue
            seen.add(it["label"])
            uniq.append(it)
        s["items"] = uniq
    import re as _re
    rec["extraction"]["notes"] = _re.sub(r"Parser scalił \d+ akapit\S* niepasujące do numeracji \(do weryfikacji\)\.\s*", "",
                                         rec["extraction"].get("notes", ""))
    rec["extraction"]["notes"] = (rec["extraction"].get("notes", "") + " Ręcznie poprawiono wg obrazu strony PDF: "
                                  + ", ".join(done) + ".").strip()
    return done
