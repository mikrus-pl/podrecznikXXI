---
title: "Rdzewienie żelaza i jak je powstrzymać"
requirements: ["IV.2.c"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz doświadczenie, które pokaże, jakie warunki są potrzebne do rdzewienia żelaza,'
  - 'wyjaśnisz, czym jest korozja i dlaczego rdza nie chroni żelaza,'
  - 'opiszesz, co przyspiesza rdzewienie,'
  - 'dobierzesz sposób ochrony przed rdzą do przedmiotu z żelaza i uzasadnisz wybór.'
keywords: [korozja, rdza, rdzewienie, żelazo, stal, tlenek żelaza(III), cynkowanie, powłoki ochronne, stal nierdzewna]
---

## Rower zostawiony na deszczu

Rower, który całą jesień stał na dworze, pokrywa się rudymi plamami. Łańcuch skrzypi, śrubki trudno odkręcić. Tak samo wygląda stara brama, gwóźdź wyciągnięty z płotu albo wrak statku na dnie morza.

Te rude plamy to **rdza**. Powstaje, gdy żelazo reaguje z substancjami z otoczenia. Tylko z którymi – z wodą, z powietrzem, a może z obiema naraz? Sprawdź to doświadczalnie.

## Doświadczenie: pięć gwoździ

**Problem badawczy:** Jakie warunki są potrzebne, żeby żelazo rdzewiało?

**Hipoteza:** Żelazo rdzewieje tylko wtedy, gdy ma jednocześnie dostęp do wody i do tlenu z powietrza.

**Potrzebne materiały:** pięć probówek w statywie, cztery żelazne gwoździe oczyszczone papierem ściernym i jeden gwóźdź ocynkowany, bezwodny chlorek wapnia (pochłania wilgoć), wata, dwa korki, woda z kranu, woda przegotowana i ostudzona, olej, sól kuchenna.

**Przebieg:** przygotuj pięć probówek i odstaw je na tydzień.

1. **Suche powietrze:** na dno chlorek wapnia, na niego wata, na watę gwóźdź; probówkę zamknij korkiem.
2. **Woda bez tlenu:** gwóźdź zalej przegotowaną wodą (gotowanie usuwa z wody rozpuszczony tlen), na wierzch nalej warstwę oleju, zamknij korkiem.
3. **Woda i powietrze:** gwóźdź do połowy w wodzie z kranu, probówka otwarta.
4. **Woda z solą i powietrze:** tak jak w probówce 3, ale w wodzie rozpuść łyżeczkę soli.
5. **Gwóźdź ocynkowany:** tak jak w probówce 3, ale z gwoździem pokrytym cynkiem.

Probówki 1 i 2 to próby, w których brakuje jednego warunku. Probówka 3 jest próbą kontrolną – ma i wodę, i powietrze.

```callout
kind: uwaga
title: Bezpieczeństwo
text: 'Chlorek wapnia drażni oczy i skórę – nabieraj go łyżeczką, w okularach ochronnych. Gwoździe czyść papierem ściernym ostrożnie, z dala od twarzy. Po doświadczeniu umyj ręce.'
```

```scene
model: chemia/rdzewienie-zelaza
title: Tydzień z pięcioma gwoździami
caption: 'Suwak przewija dni doświadczenia. Kliknij probówkę, żeby przeczytać, co w niej jest. Ilość rdzy jest pokazana umownie.'
height: 470
params: { widok: gwozdzie }
controls:
  - { id: dni, label: Dzień, type: slider, min: 0, max: 7, step: 1, value: 0 }
steps:
  - title: Start
    text: 'Pięć gwoździ w pięciu probówkach. Wszystkie są czyste i błyszczące.'
    state: { dni: 0 }
  - title: Drugi dzień
    text: 'W probówce z wodą z solą (4) widać już rdzawe plamy. W zwykłej wodzie (3) pojawiają się pierwsze.'
    state: { dni: 2 }
    focus: sol
  - title: Koniec tygodnia
    text: 'Najwięcej rdzy jest w probówce 4. W probówce 3 rdza jest wyraźna – najwięcej tuż przy powierzchni wody, gdzie gwóźdź ma blisko i do wody, i do powietrza.'
    state: { dni: 7 }
    focus: woda
  - title: Bez wody, bez tlenu
    text: 'Gwóźdź w suchym powietrzu (1) i gwóźdź w wodzie bez tlenu (2) nie zardzewiały. Jednego składnika brakowało – i to wystarczyło.'
    state: { dni: 7 }
    focus: bez-tlenu
  - title: Gwóźdź z cynkiem
    text: 'Gwóźdź ocynkowany (5) też jest czysty, choć miał i wodę, i powietrze. Chroni go warstwa cynku.'
    state: { dni: 7 }
    focus: ocynk
parts:
  - id: suche
    name: 1. Suche powietrze
    text: 'Chlorek wapnia pochłania parę wodną, korek nie wpuszcza wilgoci. Jest tlen, nie ma wody.'
  - id: bez-tlenu
    name: 2. Woda bez tlenu
    text: 'Przegotowana woda prawie nie ma rozpuszczonego tlenu, a olej nie wpuszcza nowego. Jest woda, nie ma tlenu.'
  - id: woda
    name: 3. Woda i powietrze
    text: 'Próba kontrolna. Gwóźdź ma dostęp i do wody, i do tlenu z powietrza.'
  - id: sol
    name: 4. Woda z solą
    text: 'Woda, powietrze i rozpuszczona sól kuchenna.'
  - id: ocynk
    name: 5. Gwóźdź ocynkowany
    text: 'Woda i powietrze, ale żelazo jest pokryte cienką warstwą cynku.'
  - id: rdza
    name: Rdza
    text: 'Rudobrązowy, kruchy nalot na żelazie. Na rysunku – plamy na gwoździach.'
```

**Obserwacje:**

| Probówka | Woda | Tlen | Po tygodniu |
|---|---|---|---|
| 1. suche powietrze | nie | tak | brak rdzy |
| 2. woda bez tlenu | tak | prawie nie | brak rdzy |
| 3. woda i powietrze | tak | tak | rdza, najwięcej przy powierzchni wody |
| 4. woda z solą i powietrze | tak | tak | najwięcej rdzy, woda brązowieje |
| 5. gwóźdź ocynkowany | tak | tak | brak rdzy |

**Wniosek:** Żelazo rdzewieje tylko wtedy, gdy ma **jednocześnie** dostęp do wody i do tlenu. Sól przyspiesza rdzewienie. Warstwa cynku chroni żelazo. Hipoteza się potwierdziła.

```callout
kind: wskazowka
title: Co, jeśli wynik wyjdzie inaczej?
text: 'Odrobina rdzy w probówce 2 zwykle znaczy, że woda po przegotowaniu zdążyła wchłonąć trochę tlenu z powietrza albo warstwa oleju była za cienka. Rdza w probówce 1 – że chlorek wapnia był już wilgotny albo korek był nieszczelny. Rdza na gwoździu ocynkowanym pojawia się tam, gdzie warstwa cynku była uszkodzona, np. na łebku od uderzeń młotkiem.'
```

## Czym jest korozja?

Rdzewienie to przykład **korozji**. Żelazo reaguje z tlenem w obecności wody i powstaje rdza – mieszanina uwodnionych tlenków żelaza. W uproszczeniu:

**Schemat słowny:** żelazo + tlen + woda → rdza (uwodniony tlenek żelaza(III))

Jeśli pominiemy wodę związaną w rdzy, reakcję można zapisać tak:

$$
4\,\text{Fe} + 3\,\text{O}_2 \to 2\,\text{Fe}_2\text{O}_3
$$

```callout
kind: definicja
title: Korozja
text: '**Korozja** to stopniowe niszczenie metalu w wyniku jego reakcji z substancjami z otoczenia – głównie z tlenem i wodą. Korozję żelaza i stali nazywamy **rdzewieniem**, a jej produkt – **rdzą**.'
```

Dlaczego rdza jest groźna? Jest krucha i porowata – pełna szczelin. Woda i powietrze przechodzą przez nią do świeżego żelaza pod spodem. Rdza łuszczy się i odpada, a pod nią rdzewieje kolejna warstwa. Tak przerdzewieć może nawet gruba blacha.

Z glinem jest inaczej. Glin też reaguje z tlenem, ale tlenek glinu tworzy cienką, szczelną warstwę. Ta warstwa odcina metal od powietrza i dalsza korozja się zatrzymuje. Dlatego aluminiowe garnki i ramy rowerów nie niszczą się od korozji tak jak żelazo.

## Co przyspiesza rdzewienie?

Rdzewienie przyspiesza **sól**. W czasie rdzewienia atomy żelaza oddają elektrony. W słonej wodzie jest dużo jonów i ładunki łatwiej się w niej przemieszczają, więc reakcja biegnie szybciej. Dlatego samochody szybciej rdzewieją zimą, gdy drogi posypuje się solą, a statki i nadmorskie mosty – od morskiej wody.

Rdzewienie przyspieszają też **wilgoć** i **ciepło** oraz zanieczyszczenia powietrza, które z wodą tworzą kwasy – na przykład tlenki siarki.

## Jak chronić żelazo przed rdzą?

Prawie każdy sposób ochrony **odcina żelazo od wody i tlenu**. Cynk działa jeszcze inaczej: **koroduje zamiast żelaza**, więc chroni je nawet po zarysowaniu.

```steps
title: Sposoby ochrony przed rdzą
steps:
  - title: Farba, lakier, emalia
    text: 'Warstwa farby albo lakieru odcina żelazo od wody i powietrza: bramy, balustrady, karoserie. Garnki i wanny pokrywa się szkliwem – emalią.'
  - title: Smar i olej
    text: 'Ruchome części – łańcuch rowerowy, zawiasy, części maszyn – smaruje się olejem albo smarem. Farba by się na nich wytarła, a smar odnawia się po prostu co jakiś czas.'
  - title: Powłoka z tworzywa
    text: 'Siatki ogrodzeniowe, druty i koszyki w zmywarce pokrywa się tworzywem sztucznym.'
  - title: Cynkowanie
    text: 'Blachy na dachy, rynny, słupki i gwoździe pokrywa się cynkiem. Cynk chroni żelazo nawet wtedy, gdy powłoka się zarysuje: to cynk reaguje z tlenem zamiast żelaza.'
  - title: Inne metale
    text: 'Krany i klamki bywają pokryte chromem. Puszki na żywność robi się z blachy pokrytej cyną. Takie powłoki odcinają żelazo od wody i powietrza, ale tylko dopóki są całe.'
  - title: Stal nierdzewna
    text: 'Stal z dodatkiem chromu i niklu nie rdzewieje – na jej powierzchni tworzy się szczelna warstewka tlenków chromu. Robi się z niej sztućce, zlewy i narzędzia chirurgiczne.'
  - title: Suche warunki
    text: 'Narzędzia przechowuj w suchym miejscu. W pudełkach z elektroniką i butami są woreczki z żelem krzemionkowym, który pochłania wilgoć. Zimą samochód trzeba często myć, żeby usunąć z niego sól.'
done: Znam sposoby
```

## Ćwiczenia

```match
title: Dopasuj sposób ochrony do przedmiotu
pairs:
  - { left: 'łańcuch rowerowy', right: 'olej albo smar' }
  - { left: 'rynna na dachu', right: 'cynkowanie' }
  - { left: 'balustrada na balkonie', right: 'farba' }
  - { left: 'nóż kuchenny', right: 'stal nierdzewna' }
```

```reveal
title: Zadanie 1 – zaprojektuj próbę z solą
prompt: 'Ola chce sprawdzić, czy sól przyspiesza rdzewienie. Ma dwa jednakowe gwoździe, dwie probówki, wodę z kranu i sól. Opisz, jak powinna przygotować obie probówki, co ma być w nich takie samo, a co różne, i jakiego wyniku się spodziewa.'
hint: 'W uczciwym porównaniu zmienia się tylko jedna rzecz naraz.'
answer: 'W obu probówkach musi być tyle samo wody z kranu, gwoździe muszą być takie same i zanurzone do tej samej wysokości, a probówki muszą stać obok siebie, otwarte, przez ten sam czas. Jedyna różnica: w jednej probówce rozpuszczona jest łyżeczka soli. Ola spodziewa się, że gwóźdź w wodzie z solą zardzewieje szybciej i mocniej niż w zwykłej wodzie.'
```

```reveal
title: Zadanie 2 – rozejrzyj się w domu
prompt: 'Znajdź w domu albo w szkole pięć przedmiotów z żelaza lub stali. Dla każdego zapisz w tabeli: nazwę przedmiotu, sposób ochrony przed rdzą i dlaczego wybrano właśnie ten sposób. Porównaj tabelę z tabelą koleżanki albo kolegi z ławki.'
hint: 'Zwróć uwagę, czy przedmiot się porusza, czy jest na zewnątrz, czy ma kontakt z wodą i jedzeniem.'
answer: |
  Przykładowe wpisy:

  - **łyżka** – stal nierdzewna, bo ma kontakt z wodą i jedzeniem i nie może być pomalowana,
  - **zawias drzwi** – smar, bo to ruchoma część i farba by się wytarła,
  - **grzejnik** – farba, bo stoi w suchym miejscu i farba wystarczy,
  - **rynna** – cynkowanie, bo moknie na deszczu, a cynk chroni nawet po zarysowaniu,
  - **garnek** – emalia, bo szkliwo znosi wysoką temperaturę i łatwo je umyć.
```

## Sprawdź się

```quiz
title: Korozja żelaza
questions:
  - question: 'W której probówce gwóźdź zardzewieje?'
    options:
      - text: 'gwóźdź do połowy w wodzie z kranu, probówka otwarta'
        correct: true
      - text: 'gwóźdź w suchym powietrzu, nad chlorkiem wapnia'
        feedback: 'Chlorek wapnia pochłania wilgoć – bez wody żelazo nie rdzewieje.'
      - text: 'gwóźdź w przegotowanej wodzie pod warstwą oleju'
        feedback: 'W tej probówce prawie nie ma tlenu. Bez tlenu żelazo nie rdzewieje.'
  - question: 'Dlaczego rdza nie chroni żelaza przed dalszym rdzewieniem?'
    options:
      - text: 'Jest krucha i porowata – przepuszcza wodę i powietrze do żelaza pod spodem.'
        correct: true
      - text: 'Jest rozpuszczalna w wodzie.'
        feedback: 'Rdza nie rozpuszcza się w wodzie. Problem w tym, że jest porowata i odpada.'
      - text: 'Przyciąga tlen jak magnes.'
        feedback: 'Rdza nie przyciąga tlenu. Po prostu przepuszcza go przez szczeliny.'
  - question: 'Co przyspiesza rdzewienie? Zaznacz wszystkie poprawne odpowiedzi.'
    multiple: true
    options:
      - text: 'sól, np. z posypanych dróg albo z wody morskiej'
        correct: true
      - text: 'wilgotne powietrze'
        correct: true
      - text: 'warstwa farby'
        feedback: 'Farba odcina żelazo od wody i tlenu – chroni je.'
      - text: 'suche, chłodne pomieszczenie'
        feedback: 'W suchym miejscu żelazo rdzewieje bardzo powoli.'
  - question: 'Dlaczego ocynkowana rynna nie rdzewieje nawet po zarysowaniu?'
    options:
      - text: 'Cynk reaguje z tlenem zamiast żelaza i w ten sposób je chroni.'
        correct: true
      - text: 'Cynk zamienia żelazo w stal nierdzewną.'
        feedback: 'Cynk tylko pokrywa żelazo – nie zmienia go w stop.'
      - text: 'Cynk odpycha wodę.'
        feedback: 'Cynk nie odpycha wody. Chroni żelazo, bo sam koroduje zamiast niego.'
  - question: 'Jak najlepiej chronić przed rdzą łańcuch rowerowy?'
    options:
      - text: 'regularnie smarować go olejem'
        correct: true
      - text: 'pomalować go farbą'
        feedback: 'Ogniwa łańcucha ciągle ocierają się o siebie – farba szybko by się starła.'
      - text: 'myć go słoną wodą'
        feedback: 'Sól przyspiesza rdzewienie.'
      - text: 'zostawiać rower na deszczu'
        feedback: 'Woda i tlen to dokładnie te warunki, w których żelazo rdzewieje.'
```

## Podsumowanie

- **Korozja** to niszczenie metalu w reakcji z substancjami z otoczenia. Korozja żelaza to **rdzewienie**, a jej produkt – **rdza** (uwodnione tlenki żelaza).
- Żelazo rdzewieje tylko wtedy, gdy ma **jednocześnie** dostęp do wody i tlenu. Sól, wilgoć i ciepło przyspieszają rdzewienie.
- Rdza jest krucha i porowata, więc nie chroni żelaza pod spodem. Tlenek glinu tworzy szczelną warstwę – dlatego glin nie koroduje w głąb.
- Żelazo chronimy, odcinając je od wody i tlenu (farba, lakier, emalia, smar, tworzywo) albo pokrywając innym metalem (cynk, chrom, cyna). Stal nierdzewna sama jest odporna na rdzę.
