/**
 * Shadery sceny otwarcia (WebGL 1 – działa wszędzie, bez three.js).
 *
 * 1. Cząstki: cała animacja dzieje się w shaderze wierzchołków (przemiana kształtu A → B z wirem,
 *    wędrujące impulsy, światło sceny, głębia ostrości), procesor ustawia tylko kilkanaście liczb na klatkę.
 * 2. Planeta: jeden prostokąt na cały ekran, kula liczona analitycznie w shaderze fragmentów
 *    (idealnie gładki horyzont, krąg światła od książki, cienie postaci, cienka linia atmosfery).
 *
 * Mieszanie jest addytywne, a alfa każdej cząstki równa się jej jasności – piksele pozostają poprawnie
 * „przemnożone przez alfę”, więc przeglądarka składa płótno z tłem strony tak, jakby światło się dodawało
 * (zapis „kolor bez alfy” część przeglądarek po prostu pomija). Nieprzezroczysta jest tylko tarcza planety.
 *
 * Film w pętli: silnik dopisuje na początku obu shaderów `#define LOOP <sekundy>` (`loopDefine`). Wszystko, co zależy
 * od czasu, ma wtedy po jednym okresie wrócić dokładnie do tego samego stanu – ostatnia klatka filmu przechodzi
 * w pierwszą bez skoku. Na stronie LOOP nie ma i shadery liczą dokładnie to, co bez tych makr.
 */

/** Nagłówek dla filmu w pętli: okres (s), po którym scena wraca do tego samego stanu. */
export const loopDefine = (seconds: number) => `#define LOOP ${seconds.toFixed(4)}\n`;

/**
 * Tempo dopasowane do pętli: w jednym okresie ma się zmieścić całkowita liczba drgań (FREQ, częstość w rad/s)
 * albo obiegów (RATE, obiegi na sekundę). Bez LOOP makra niczego nie zmieniają.
 */
const LOOP_MACROS = /* glsl */ `
#ifdef LOOP
#define FREQ(w) (floor((w) * LOOP / 6.2831853 + 0.5) * 6.2831853 / LOOP)
#define RATE(r) (floor((r) * LOOP + 0.5) / LOOP)
#else
#define FREQ(w) (w)
#define RATE(r) (r)
#endif
`;

export const POINTS_VERT = /* glsl */ `
precision highp float;
${LOOP_MACROS}
attribute vec4 aA;      // kształt A: pozycja + parametr krzywej
attribute vec4 aB;      // kształt B
attribute vec4 aMA;     // A: przepływ, ton, rozmiar, normalna
attribute vec4 aMB;
attribute vec4 aSeed;   // cztery liczby losowe na cząstkę

uniform mat4 uViewProj;
uniform mat3 uRotA;
uniform mat3 uRotB;
uniform vec3 uOrigin;
uniform float uScale;
uniform float uMorph;
uniform float uSpread;     // rozrzut opóźnień cząstek w przemianie (0 = wszystkie razem)
uniform float uChaos;
uniform float uIntro;
uniform float uTime;
uniform float uPx;        // piksele na jednostkę świata w odległości 1
uniform float uFocus;
uniform float uAperture;
uniform float uGain;
uniform float uSize;
uniform float uMinPx;
uniform float uPulse;
uniform float uFlash;
uniform vec3 uCam;
uniform vec4 uPlanet;     // środek + promień
uniform vec4 uLight;      // pozycja światła + siła (0 = światło kierunkowe uKey)
uniform vec3 uKey;
uniform float uFalloff;
uniform float uAmbient;
uniform vec2 uSolid;      // 1 = bryła pełna (tylne ścianki niewidoczne), osobno dla kształtu A i B
uniform vec4 uWrapMin;    // pył: róg pudełka, w = 1 gdy zawijamy
uniform vec3 uWrapSize;
uniform vec3 uDrift;

varying vec3 vColor;
varying float vHard;

const vec3 STAR = vec3(0.76, 0.84, 1.0);
const vec3 WARM = vec3(1.0, 0.74, 0.5);
const vec3 LIME = vec3(0.78, 0.95, 0.34);
const vec3 HOT = vec3(0.94, 1.0, 0.74);

vec3 unpackNormal(float v) {
  float a = floor(v / 256.0);
  float b = v - a * 256.0;
  vec2 e = vec2(a, b) / 255.0 * 2.0 - 1.0;
  vec3 n = vec3(e.x, e.y, 1.0 - abs(e.x) - abs(e.y));
  float t = clamp(-n.z, 0.0, 1.0);
  n.x += n.x >= 0.0 ? -t : t;
  n.y += n.y >= 0.0 ? -t : t;
  return normalize(n);
}

void main() {
  // każda cząstka rusza z własnym opóźnieniem – przemiana płynie, zamiast przeskakiwać
  float delay = aSeed.x * uSpread;
  float m = clamp((uMorph - delay) / (1.0 - uSpread), 0.0, 1.0);
  float e = m * m * (3.0 - 2.0 * m);
  float pick = step(0.5, e);

  vec3 p = mix(uRotA * aA.xyz, uRotB * aB.xyz, e);

  // w drodze: wir wokół pionu i turbulencja
  float k = sin(3.14159265 * m);
  float ang = k * uChaos * (0.8 + aSeed.y * 1.4) * (aSeed.z > 0.35 ? 1.0 : -0.7);
  float cs = cos(ang);
  float sn = sin(ang);
  p.xz = vec2(p.x * cs - p.z * sn, p.x * sn + p.z * cs);
  vec3 q = p * 1.4 + aSeed.yzw * 6.2831 + uTime * FREQ(0.31);
  vec3 turb = vec3(
    sin(q.y * 1.7) + sin(q.z * 2.3 + 1.3),
    sin(q.z * 1.9 + 2.1) + sin(q.x * 2.1 + 0.7),
    sin(q.x * 1.5 + 4.2) + sin(q.y * 2.7 + 3.3));
  p += k * uChaos * 0.2 * turb;

  // spoczynek: ledwie widoczne drżenie, żeby obraz żył
  p += 0.005 * vec3(sin(uTime * FREQ(0.9) + aSeed.y * 40.0), cos(uTime * FREQ(0.8) + aSeed.z * 40.0), sin(uTime * FREQ(0.7) + aSeed.w * 40.0));

  vec3 world = p * uScale + uOrigin;

#ifdef LOOP
  // Pył w pętli nie może odpłynąć na dobre: drobina dryfuje przez jeden okres, gaśnie, wraca na początek swojej
  // drogi i jaśnieje znowu. Każda robi to w innej chwili, więc pyłu jest stale tyle samo.
  float life = fract(uTime / LOOP + aSeed.y);
#endif
  if (uWrapMin.w > 0.5) {
#ifdef LOOP
    world += uDrift * ((life - 0.5) * LOOP) * (0.35 + aSeed.x);
#else
    world += uDrift * uTime * (0.35 + aSeed.x);
#endif
    world = mod(world - uWrapMin.xyz, uWrapSize) + uWrapMin.xyz;
  }

  // wejście: postaci i książka składają się z rozsypanych gwiazd
  if (uIntro < 1.0) {
    float im = clamp((uIntro - aSeed.w * 0.5) / 0.5, 0.0, 1.0);
    float ie = 1.0 - pow(1.0 - im, 3.0);
    vec3 far = vec3((aSeed.y - 0.5) * 15.0, aSeed.z * 6.5 - 0.8, (aSeed.x - 0.65) * 11.0);
    world = mix(far, world, ie);
  }

  vec4 clip = uViewProj * vec4(world, 1.0);
  gl_Position = clip;
  float depth = max(clip.w, 0.001);

  // światło sceny
  float nPack = mix(aMA.w, aMB.w, pick);
  float lit = 1.0;
  vec3 toLight = uLight.xyz - world;
  if (nPack >= 0.0) {
    vec3 n = unpackNormal(nPack);
    // macierz kształtu bywa rozciągnięciem (gest postaci), więc wynik trzeba znów sprowadzić do długości 1
    n = normalize(pick > 0.5 ? uRotB * n : uRotA * n);
    vec3 L = uLight.w > 0.0 ? normalize(toLight) : uKey;
    float nl = dot(n, L) * 0.5 + 0.5;
    float facing = dot(n, normalize(uCam - world));
    lit = uAmbient + (1.0 - uAmbient) * nl * nl;
    // bryła pełna: widać tylko ścianki zwrócone do kamery (i słabiej te ustawione bokiem – inaczej brzeg
    // bryły świeci jak obręcz); bryła przezroczysta: lekko podkreślony obrys
    float shell = 1.0 + 0.45 * pow(max(1.0 - abs(facing), 0.0), 2.5);
    float full = 1.9 * pow(max(facing, 0.0), 0.7);
    lit *= mix(shell, full, mix(uSolid.x, uSolid.y, pick));
  }
  if (uLight.w > 0.0) lit *= uLight.w / (1.0 + dot(toLight, toLight) * uFalloff);

  // impulsy wędrujące po krzywych (elektron na orbicie, sygnał w aksonie, światło z książki)
  float u = mix(aA.w, aB.w, pick);
  float fl = mix(aMA.x, aMB.x, pick);
  float afl = abs(fl);
  float pulse = 0.0;
  if (afl >= 1.0) {
    float cnt = floor(afl);
    float rate = RATE(fract(afl));
    float ph = fl > 0.0 ? fract(uTime * rate - u * cnt) : fract(uTime * rate + u * cnt);
    pulse = pow(1.0 - ph, 7.0) * uPulse;
  }

  float tone = mix(aMA.y, aMB.y, e);
  vec3 col = tone < 0.0 ? mix(STAR, WARM, -tone) : mix(STAR, LIME, tone);
  col = mix(col, HOT, clamp(pulse, 0.0, 1.0) * 0.85);

  // rozmiar: perspektywa + rozmycie poza płaszczyzną ostrości
  float base = mix(aMA.z, aMB.z, e) * uSize * (1.0 + pulse * 0.85);
  float px = base * uPx / depth;
  float coc = abs(depth - uFocus) / depth * uAperture * uPx / uFocus;
  float size = px + coc;
  float alpha = uGain * lit * (1.0 + pulse * 0.7 + uFlash);
  alpha *= 0.84 + 0.16 * sin(uTime * FREQ(1.3 + aSeed.z * 2.0) + aSeed.w * 6.2831);
#ifdef LOOP
  // średnia jasność okna to 0,8 – stąd mnożnik 1,25: pyłu ma być w pętli tyle samo, co bez niej
  if (uWrapMin.w > 0.5) alpha *= 1.25 * smoothstep(0.0, 0.2, life) * (1.0 - smoothstep(0.8, 1.0, life));
#endif
  alpha *= pow(px / size, 1.45);
  float s = max(size, uMinPx);
  alpha *= (size * size) / (s * s);     // drobiny mniejsze od piksela przygasają, zamiast migotać
  gl_PointSize = min(s, 110.0);
  vHard = clamp((s - 5.0) / 24.0, 0.0, 0.82);

  // planeta zasłania to, co jest za nią
  vec3 oc = uCam - uPlanet.xyz;
  vec3 rd = world - uCam;
  float qa = dot(rd, rd);
  float qb = dot(oc, rd);
  float qc = dot(oc, oc) - uPlanet.w * uPlanet.w;
  float disc = qb * qb - qa * qc;
  if (disc > 0.0) {
    float t = (-qb - sqrt(disc)) / qa;
    if (t > 0.0 && t < 0.996) alpha = 0.0;
  }

  vColor = col * alpha;
}
`;

export const POINTS_FRAG = /* glsl */ `
precision mediump float;
varying vec3 vColor;
varying float vHard;

void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d = dot(c, c);
  float soft = max(1.0 - d, 0.0);
  soft *= soft;                                               // ostre drobiny: miękka plamka
  float ring = smoothstep(1.0, 0.8, d) * (0.5 + 0.5 * d);     // nieostre: krążek z jaśniejszym brzegiem
  vec3 col = vColor * mix(soft, ring * 0.62, vHard);
  gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
}
`;

export const PLANET_VERT = /* glsl */ `
attribute vec2 aP;
varying vec2 vNdc;
void main() {
  vNdc = aP;
  gl_Position = vec4(aP, 0.0, 1.0);
}
`;

/** `deriv` = dostępne pochodne ekranowe (kręgi na gruncie mają wtedy gładkie krawędzie). */
export const planetFrag = (deriv: boolean) => /* glsl */ `
${deriv ? "#extension GL_OES_standard_derivatives : enable\n#define DERIV 1" : ""}
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${LOOP_MACROS}
varying vec2 vNdc;
uniform vec3 uCam;
uniform vec3 uFwd;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec2 uTan;
uniform vec2 uShift;
uniform vec4 uPlanet;
uniform vec4 uLight;      // pozycja światła (środek rysunku) + siła
uniform vec4 uBeam;       // snop z książki: y początku, y końca, promień u dołu, rozwarcie
uniform float uBeamGain;
uniform float uPxAngle;   // kąt jednego piksela
uniform float uHalo;      // szerokość poświaty atmosfery w pikselach
uniform float uFade;
uniform float uTime;
uniform vec3 uShadow[3];  // x, z, promień – cienie postaci i książki

const vec3 BODY = vec3(0.011, 0.013, 0.024);
const vec3 POOL = vec3(0.6, 0.74, 0.38);
const vec3 RIM = vec3(0.62, 0.75, 1.0);
const vec3 RAY = vec3(0.8, 0.96, 0.52);

void main() {
  vec2 s = vNdc - uShift;
  vec3 rd = normalize(uFwd + uRight * (s.x * uTan.x) + uUp * (s.y * uTan.y));
  vec3 oc = uCam - uPlanet.xyz;
  float R = uPlanet.w;
  float b = dot(oc, rd);
  float tc = -b;
  vec3 col = vec3(0.0);
  float alpha = 0.0;

  if (tc > 0.0) {
    float c = dot(oc, oc) - R * R;
    float dc = sqrt(max(dot(oc, oc) - b * b, 0.0));
    // odległość od brzegu tarczy w pikselach (dodatnia wewnątrz) – gładki horyzont bez schodków
    float edge = (R - dc) / (tc * uPxAngle);
    float inside = smoothstep(-0.75, 0.75, edge);

    // punkt horyzontu najbliższy temu promieniowi: im bliżej światła, tym jaśniejsza atmosfera
    vec3 nl = normalize(uCam + rd * tc - uPlanet.xyz);
    vec3 toL = uLight.xyz - (uPlanet.xyz + nl * R);
    float near = 1.0 / (1.0 + dot(toL, toL) * 0.085);
    float amb = (0.05 + 1.5 * near) * (0.45 + 0.55 * min(uLight.w * 2.0, 1.0));

    float h = b * b - c;
    if (h > 0.0) {
      float t = -b - sqrt(h);
      vec3 pos = uCam + rd * t;
      vec3 n = (pos - uPlanet.xyz) / R;
      vec3 L = uLight.xyz - pos;
      float d2 = dot(L, L);
      float ndl = max(dot(n, L) * inversesqrt(d2), 0.0);
      float pool = ndl * uLight.w / (1.0 + d2 * 0.4);
      for (int i = 0; i < 3; i++) {
        vec2 dv = pos.xz - uShadow[i].xy;
        pool *= 1.0 - 0.7 * exp(-dot(dv, dv) / (uShadow[i].z * uShadow[i].z));
      }
      col = BODY + POOL * pool;
#ifdef DERIV
      // kręgi rozchodzące się od książki po gruncie – jak fale po wodzie
      float arc = R * acos(clamp(n.y, -1.0, 1.0));
      float v = arc * 1.15 - uTime * RATE(0.16);
      float fw = fwidth(v);
      float tri = abs(fract(v - 0.5) - 0.5);
      float ring = (1.0 - smoothstep(0.0, fw * 1.6, tri)) * smoothstep(0.4, 0.08, fw);
      col += POOL * ring * uLight.w * 0.34 * exp(-arc * 0.42) * smoothstep(0.25, 0.7, arc);
#endif
    }
    col *= inside;
    float line = exp(-abs(edge) / 1.15);
    float outer = exp(min(edge, 0.0) / uHalo) * (1.0 - inside);
    float inner = exp(-max(edge, 0.0) / (uHalo * 3.0)) * inside;
    col += RIM * amb * (0.5 * line + 0.26 * outer + 0.1 * inner);
    alpha = inside;
  }

  // snop światła z książki: stożek wokół osi pionowej, jaśniejszy u nasady
  vec2 d2v = rd.xz;
  float tb = -dot(uCam.xz, d2v) / max(dot(d2v, d2v), 1e-5);
  vec3 pb = uCam + rd * tb;
  float hb = (pb.y - uBeam.x) / (uBeam.y - uBeam.x);
  if (tb > 0.0 && hb > 0.0 && hb < 1.0) {
    float rb = uBeam.z + uBeam.w * pow(hb, 1.7);
    float x = length(pb.xz) / rb;
    float body = sqrt(max(1.0 - x * x, 0.0)) * smoothstep(1.0, 0.72, x);
    float ends = smoothstep(0.0, 0.025, hb) * (1.0 - smoothstep(0.5, 1.0, hb));
    float streak = 0.84 + 0.16 * sin(hb * 38.0 - uTime * FREQ(2.4));
    col += RAY * body * ends * streak * pow(uBeam.z / rb, 0.62) * uBeamGain;
  }

  float a = max(alpha, max(col.r, max(col.g, col.b)));
  gl_FragColor = vec4(col, min(a, 1.0)) * uFade;
}
`;
