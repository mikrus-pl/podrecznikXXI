/**
 * Powierzchnie planet i księżyców jako funkcje shaderów (`height` i `look`, zob. `skora.ts`). Duże formy leżą na swoich prawdziwych
 * miejscach: wulkany i kanion Marsa, basen Caloris, Wielka Czerwona Plama, morza Księżyca. Drobnica między nimi jest z szumu.
 * Długości i szerokości w stopniach; barwy zbliżone do naturalnych.
 */
export const LIGHT = 'const float SUN = 1.35;\n';

/** Tarcza gazowego olbrzyma ciemnieje ku brzegowi. */
const GAS = /* glsl */ `
  uniform sampler2D uBands;
  vec3 band(float y) { return texture2D(uBands, vec2(y * 0.5 + 0.5, 0.5)).rgb; }
  float gas(float mu0, float mu) { return pow(max(mu0, 0.0), 0.95) * pow(max(mu, 0.05), 0.28); }`;

/** Jeden duży krater: misa, wał i górka w środku; `a` to promień w częściach promienia planety. */
const BOWL = /* glsl */ `
  float bowl(vec3 n, vec3 c, float a, float peak) {
    float d = distance(n, c) / a;
    return a * (-0.5 * smoothstep(1.02, 0.55, d) + 0.16 * exp(-pow((d - 1.05) / 0.14, 2.0)) + peak * exp(-d * d * 26.0));
  }`;

/** Krater z promieniami: jasny materiał wyrzucony przy uderzeniu. */
const RAYS = /* glsl */ `
  float rays(vec3 n, vec3 c, float reach) {
    vec3 q = n - c * dot(n, c);
    float d = acos(clamp(dot(n, c), -1.0, 1.0)), l = length(q);
    if (l < 1e-4 || d > reach * 3.0) return 1.0 - step(reach * 3.0, d);
    q /= l;
    float streak = smoothstep(-0.05, 0.75, noise3(q * 4.6 + c * 9.0 + 0.7 * d) + 0.4 * noise3(q * 11.0) + 0.35 * noise3(n * 26.0));
    return exp(-d / reach) * (0.2 + 0.9 * streak) * smoothstep(0.0, 0.05, d) + 0.7 * exp(-pow(d / 0.032, 2.0));
  }`;

const MERCURY = /* glsl */ `
  ${BOWL} ${RAYS}
  const vec3 CALORIS = vec3(-0.8486, 0.5075, -0.1496);
  /** Urwisko: skorupa kurczącej się planety nasunęła się jedną krawędzią na drugą. */
  float cliff(vec3 n) {
    vec2 g = geo(n);
    float line = g.x - 118.0 - 7.0 * sin(g.y * 0.09) - 1.6 * noise3(vec3(g.y * 0.3, 2.0, 1.0));
    return smoothstep(-0.45, 0.45, line) * smoothstep(7.0, 0.5, line) * smoothstep(-33.0, -26.0, g.y) * smoothstep(9.0, 2.0, g.y);
  }
  float height(vec3 n, float px) {
    float d = distance(n, CALORIS) / 0.32, inner = smoothstep(1.0, 0.86, d);
    float rough = 0.008 * fbm(n * 16.0, 3, px * 16.0);
    // Dno wielkiego basenu zalała lawa, więc jest gładsze; dookoła stoją kręgi gór.
    float ring = 0.016 * exp(-pow((d - 1.02) / 0.07, 2.0)) * (1.0 + 0.8 * noise3(n * 22.0)) + 0.007 * exp(-pow((d - 1.3) / 0.09, 2.0));
    return rough * mix(1.0, 0.42, inner) + ring - 0.012 * inner + 0.02 * cliff(n)
      + 0.55 * bowl(n, dir(-150.0, 81.0), 0.075, 0.1) + 0.55 * bowl(n, dir(110.0, 84.5), 0.06, 0.1) + 0.5 * bowl(n, dir(165.0, 76.0), 0.055, 0.1) + 0.5 * bowl(n, dir(-60.0, 86.0), 0.05, 0.0);
  }
  vec3 slope(vec3 n, float px) {
    float smooth_ = mix(1.0, 0.42, smoothstep(1.0, 0.86, distance(n, CALORIS) / 0.32));
    return smooth_ * (0.244 * craterSlope(n * 4.2, px * 4.2) + 0.3 * craterSlope(n * 10.0 + 3.0, px * 10.0) + 0.4 * craterSlope(n * 25.0 + 9.0, px * 25.0));
  }
  float icy(vec3 n) {
    return max(max(smoothstep(0.05, 0.038, distance(n, dir(-150.0, 81.0))), smoothstep(0.04, 0.03, distance(n, dir(110.0, 84.5)))), max(smoothstep(0.036, 0.026, distance(n, dir(165.0, 76.0))), smoothstep(0.034, 0.024, distance(n, dir(-60.0, 86.0)))));
  }
  vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
    float f = fbm(n * 2.4, 4, px * 2.4), g = fbm(n * 11.0, 3, px * 11.0), d = distance(n, CALORIS) / 0.32;
    vec3 c = mix(vec3(0.15, 0.13, 0.115), vec3(0.32, 0.285, 0.25), sat(0.5 + 0.9 * f + 0.3 * g));
    // Pęknięcia rozchodzące się od środka basenu.
    float vein = smoothstep(0.93, 1.0, 1.0 - abs(noise3(normalize(n - CALORIS * dot(n, CALORIS) + 1e-4) * 6.0))) * smoothstep(0.75, 0.2, d);
    c = mix(c, vec3(0.235, 0.18, 0.125) * (1.0 + 0.8 * g + 0.5 * f) * (1.0 - 0.45 * vein), 0.8 * smoothstep(1.02, 0.78, d));
    c *= 1.0 + 1.3 * rays(n, dir(150.0, -18.0), 0.15) + 0.9 * rays(n, dir(118.0, 38.0), 0.1) + 1.3 * rays(n, dir(12.0, -34.0), 0.22) + rays(n, dir(-31.0, -11.0), 0.12) + rays(n, dir(-160.0, 38.0), 0.09);
    // Lód leży w wiecznym cieniu, więc bez podświetlenia nie byłoby go widać.
    vec3 lit = c * mu0 * SUN;
    return mix(lit, vec3(0.16, 0.42, 0.62) * (0.75 + 0.35 * g), 0.9 * icy(n) * uNear);
  }`;

/** Klin wycięty w pokazach: dwie płaszczyzny przez oś. */
const CUT = 'uniform vec3 uCutA, uCutB; uniform float uCut;\n', CUTTING = 'if (uCut > 0.001 && dot(vAt, uCutA) > 0.0 && dot(vAt, uCutB) > 0.0) discard;';

const VENUS = /* glsl */ `
  /** 1: chmury zdjęte z całej planety. */
  uniform float uBare;
  /** Górna warstwa chmur: smugi układają się w poziomą literę Y i płyną szybciej niż grunt. */
  vec3 clouds(vec3 n, float px) {
    float lon = atan(n.z, n.x) + uTime * 0.012, w = n.y + 0.22 * abs(n.y) * cos(lon + 0.5) * 1.6;
    vec3 q = vec3(cos(lon), 0.0, sin(lon)) * length(n.xz);
    float s = fbm(vec3(q.x * 1.6, w * 7.0, q.z * 1.6), 4, px * 7.0) + 0.5 * fbm(vec3(q.x * 4.0, w * 18.0, q.z * 4.0), 4, px * 18.0);
    return mix(vec3(0.6, 0.41, 0.2), vec3(0.95, 0.84, 0.6), sat(0.6 + 1.05 * s));
  }
  /** Miejsce zdjętych chmur: owal o postrzępionym brzegu; ujemne w środku. */
  float hole(vec3 n) {
    vec2 g = geo(n) - vec2(-8.0, -4.0);
    g.x = mod(g.x + 540.0, 360.0) - 180.0;
    return length(g / vec2(33.0, 24.0)) - 1.0 + 0.09 * noise3(n * 6.0) + 0.05 * noise3(n * 14.0);
  }
  float cone(vec3 n, vec3 c, float a) { float d = distance(n, c) / a; return a * (0.42 * pow(max(0.0, 1.0 - d), 1.5) - 0.12 * smoothstep(0.13, 0.06, d)); }
  float crown(vec3 n, vec3 c, float a) { float d = distance(n, c) / a; return a * (0.05 * exp(-pow((d - 0.9) / 0.1, 2.0)) + 0.035 * exp(-pow((d - 0.68) / 0.06, 2.0)) - 0.05 * smoothstep(0.6, 0.2, d)); }
  float terrain(vec3 n, float px) {
    float ridge = 1.0 - abs(noise3(n * 9.0)), folds = pow(ridge, 6.0) * smoothstep(0.05, 0.5, noise3(n * 2.2 + 7.0));
    return cone(n, dir(-17.0, 3.0), 0.2) + cone(n, dir(4.0, -11.0), 0.15) + cone(n, dir(12.0, 7.0), 0.1) + crown(n, dir(-24.0, -14.0), 0.13) + crown(n, dir(-2.0, 11.0), 0.1) + 0.02 * folds + 0.012 * fbm(n * 24.0, 3, px * 24.0);
  }
  float height(vec3 n, float px) { return 0.0; }
  /** Grunt według radaru: zastygła lawa, stożki wulkanów i języki lawy. */
  vec3 ground(vec3 n, float px) {
    vec3 t = normalize(cross(n, vec3(0.0, 1.0, 0.0))), b = cross(n, t);
    float e = max(px, 0.002), h = terrain(n, px);
    vec3 N = normalize(n - (t * (terrain(normalize(n + t * e), px) - h) + b * (terrain(normalize(n + b * e), px) - h)) / e);
    vec3 s = normalize(uSun * 0.5 + n * 0.55 + t * 0.35);
    float light = max(0.0, dot(N, s)), flow = 0.0;
    vec3 v[3] = vec3[3](dir(-17.0, 3.0), dir(4.0, -11.0), dir(12.0, 7.0));
    for (int i = 0; i < 3; i++) {
      vec3 q = n - v[i];
      float d = length(q), a = 0.2 - 0.045 * float(i);
      flow = max(flow, smoothstep(-0.05, 0.6, noise3(normalize(q + 1e-4) * 3.2 + float(i) * 7.0 + 5.0 * d + 0.5 * noise3(n * 18.0))) * smoothstep(a * 1.7, a * 0.25, d) * smoothstep(0.0, a * 0.2, d));
    }
    vec3 c = mix(vec3(0.12, 0.034, 0.012), vec3(0.4, 0.135, 0.035), sat(0.45 + 1.25 * fbm(n * 6.0, 5, px * 6.0)));
    c = mix(c, vec3(0.78, 0.33, 0.09), 0.62 * flow);
    return c * (0.1 + 1.45 * light);
  }
  vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
    vec3 day = clouds(n, px) * pow(max(mu0, 0.0), 0.85) * pow(max(mu, 0.05), 0.2) * SUN;
    if (uNear < 0.01) return day;
    float open = hole(n) + 1.2 * (1.0 - uNear) - 9.0 * uBare;
    // Krawędź otworu: grubsze chmury rzucają cień do środka.
    day *= 1.0 - 0.35 * smoothstep(0.1, 0.0, open);
    if (open > 0.0) return day;
    // Grunt leży niżej niż chmury, więc promień z oka trafia w mniejszą kulę.
    vec3 ray = normalize(vAt - uEye);
    float along = dot(vAt, ray), inside = along * along - dot(vAt, vAt) + 0.925;
    if (inside <= 0.0) return day * 0.4;
    vec3 q = vAt + ray * (-along - sqrt(inside));
    vec3 g = normalize(q);
    float wall = hole(g) + 1.2 * (1.0 - uNear) - 9.0 * uBare;
    vec3 c = ground(g, px);
    // Pod krawędzią chmur widać ich spód.
    c = mix(c, vec3(0.42, 0.24, 0.09) * (0.35 + 0.65 * max(mu0, 0.15)), smoothstep(-0.03, 0.03, wall));
    c = mix(c, vec3(0.42, 0.22, 0.08), 0.1);
    return c * (0.35 + 0.65 * smoothstep(-0.1, 0.5, dot(g, uSun)));
  }`;

const EARTH = /* glsl */ `
  ${CUT}
  uniform sampler2D uMap;
  vec4 map(vec3 n) { return textureLod(uMap, vec2(0.5 + atan(-n.z, n.x) / 6.2831853, 0.5 + asin(clamp(n.y, -1.0, 1.0)) / 3.14159265), 0.0); }
  /** Zatoki i półwyspy drobniejsze niż mapa. */
  vec4 land(vec3 n, float px) { return map(normalize(n + 0.011 * vec3(noise3(n * 34.0), noise3(n * 34.0 + 9.0), noise3(n * 34.0 + 21.0)) * (1.0 - smoothstep(0.25, 0.7, px * 34.0)))); }
  float height(vec3 n, float px) {
    vec4 g = map(n);
    return smoothstep(0.45, 0.75, g.r) * (0.013 * g.b * (0.5 + fbm(n * 30.0, 3, px * 30.0)) + 0.0016 * fbm(n * 22.0, 2, px * 22.0));
  }
  /** Niże: chmury zakręcają się wokół nich w spirale, na północy i południu w przeciwne strony. */
  vec3 swirl(vec3 n, vec3 c, float size, float turn) {
    vec3 q = n - c;
    float a = turn * exp(-dot(q, q) / (size * size));
    return abs(a) < 0.01 ? n : n * cos(a) + cross(c, n) * sin(a) + c * dot(c, n) * (1.0 - cos(a));
  }
  float clouds(vec3 n, int layers, float px) {
    vec3 m = swirl(swirl(swirl(swirl(swirl(n, dir(-24.0, 54.0), 0.2, 3.4), dir(-52.0, 38.0), 0.17, 2.9), dir(8.0, -46.0), 0.2, -3.2), dir(-20.0, -40.0), 0.16, -2.8), dir(58.0, 60.0), 0.15, 2.8);
    vec3 q = m * vec3(2.4, 3.2, 2.4) + vec3(uTime * 0.006, 0.0, -uTime * 0.004);
    vec3 w = vec3(fbm(q + 3.0, 2, px * 3.4), fbm(q + 17.0, 2, px * 3.4), fbm(q + 31.0, 2, px * 3.4));
    float f = fbm(q * 1.5 + 1.9 * w, layers, px * 5.0) + 0.32 * fbm(q * 7.5 + 4.0 * w, layers - 2, px * 26.0);
    // Wilgotny równik i pas niżów, a między nimi suche zwrotniki.
    float lat = asin(clamp(n.y, -1.0, 1.0)), wet = 0.15 * exp(-pow((lat - 0.06) / 0.12, 2.0)) - 0.15 * exp(-pow((abs(lat) - 0.38) / 0.16, 2.0)) + 0.1 * exp(-pow((abs(lat) - 0.95) / 0.24, 2.0));
    return smoothstep(0.03, 0.55, f + wet);
  }
  vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
    vec4 g = land(n, px);
    float dry = map(n).g, on = smoothstep(0.42, 0.58, g.r), lat = abs(n.y), f = fbm(n * 7.0, 4, px * 7.0), fine = fbm(n * 26.0, 3, px * 26.0);
    vec3 sea = mix(vec3(0.004, 0.018, 0.075), vec3(0.012, 0.075, 0.14), smoothstep(0.04, 0.42, g.r));
    vec3 green = mix(vec3(0.02, 0.07, 0.014), vec3(0.075, 0.1, 0.03), smoothstep(0.3, 0.85, lat + 0.3 * f));
    vec3 soil = mix(green, mix(vec3(0.46, 0.27, 0.11), vec3(0.56, 0.38, 0.19), 0.5 + f), sat(dry * 1.15 + 0.6 * f * dry));
    soil = mix(soil * (1.0 + 0.5 * fine), vec3(0.2, 0.15, 0.11), 0.65 * g.b);
    soil = mix(soil, vec3(0.7, 0.74, 0.78), smoothstep(0.55, 0.9, g.b + 0.5 * fine + 0.25 * lat - 0.2) * step(0.3, g.b));
    float ice = smoothstep(0.93, 0.965, n.y + 0.04 * f) + smoothstep(0.91, 0.935, -n.y + 0.02 * f);
    // Tundra i Grenlandia pod śniegiem.
    ice = max(ice, on * smoothstep(0.86, 0.95, n.y + 0.09 * f + 0.09 * smoothstep(0.3, 0.05, distance(n, dir(-41.0, 73.0)))));
    vec3 c = mix(mix(sea, soil, on), vec3(0.82, 0.87, 0.92), sat(ice));
    float cl = clouds(n, 6, px), shade = clouds(normalize(n + uSun * 0.014), 4, px);
    vec3 v = normalize(uEye - vAt), h = normalize(v + uSun);
    float sun = dot(n, uSun), day = max(mu0, sun + 0.05), glint = (1.0 - on) * (1.0 - cl) * step(0.0, sun);
    vec3 col = c * mu0 * (1.0 - 0.55 * shade * (1.0 - cl)) + glint * vec3(1.0, 0.85, 0.64) * (0.55 * pow(max(0.0, dot(n, h)), 320.0) + 0.07 * pow(max(0.0, dot(n, h)), 22.0));
    // Zmierzch barwi chmury i ląd na ciepło.
    vec3 dusk = mix(vec3(1.0), vec3(0.95, 0.6, 0.42), smoothstep(0.2, -0.02, sun) * smoothstep(-0.3, -0.08, sun));
    col = mix(col * dusk, vec3(0.9, 0.93, 0.97) * dusk * day * (0.72 + 0.28 * cl), cl * 0.95);
    // Powietrze: niebieska mgiełka gęstnieje ku brzegowi tarczy.
    float air = pow(1.0 - mu, 3.2);
    col = mix(col, vec3(0.16, 0.38, 0.95) * smoothstep(-0.12, 0.5, sun), 0.035 + 0.6 * air);
    // Światła miast po nocnej stronie.
    float towns = g.a * on * smoothstep(0.0, -0.16, sun) * uNear;
    if (towns > 0.01) {
      float grain = 0.5 + 0.5 * noise3(n * 130.0) * (1.0 - smoothstep(0.3, 0.8, px * 130.0)) + 0.4 * noise3(n * 300.0) * (1.0 - smoothstep(0.3, 0.8, px * 300.0));
      float dots = pow(sat(grain + 0.42 * g.a - 0.28), 5.0);
      col += vec3(1.0, 0.6, 0.24) * towns * (dots * 3.4 + 0.12 * g.a) * (1.0 - 0.8 * cl);
    }
    return col * SUN;
  }`;

const MARS = /* glsl */ `
  ${BOWL}
  /** Wulkan tarczowy: łagodny stożek z urwiskiem u podstawy i zapadniętym szczytem. */
  float shield(vec3 n, vec3 c, float a, float scarp) {
    float d = distance(n, c) / a;
    return a * (0.34 * pow(max(0.0, 1.0 - d), 1.25) + scarp * smoothstep(1.03, 0.95, d) - 0.055 * smoothstep(0.17, 0.12, d));
  }
  /** Odległość w stopniach od łamanej, którą biegnie kanion; ujemna w środku. */
  float seg(vec2 p, vec2 a, vec2 b, float wa, float wb) { vec2 d = b - a; float t = sat(dot(p - a, d) / dot(d, d)); return length(p - a - d * t) - mix(wa, wb, t); }
  float canyon(vec3 n) {
    vec2 p = geo(n);
    if (p.x < -108.0 || p.x > -24.0 || abs(p.y + 8.0) > 16.0) return 9.0;
    p += vec2(1.3, 0.9) * vec2(noise3(n * 26.0), noise3(n * 26.0 + 9.0)) + 0.5 * vec2(noise3(n * 70.0), noise3(n * 70.0 + 5.0));
    float d = min(seg(p, vec2(-97.0, -7.5), vec2(-86.0, -7.0), 0.5, 1.3), seg(p, vec2(-86.0, -7.0), vec2(-75.0, -10.0), 1.3, 2.6));
    d = min(d, seg(p, vec2(-75.0, -10.0), vec2(-68.0, -11.5), 3.4, 2.2));
    d = min(d, min(seg(p, vec2(-68.0, -11.5), vec2(-54.0, -14.0), 1.5, 1.7), seg(p, vec2(-54.0, -14.0), vec2(-42.0, -13.0), 1.9, 3.3)));
    d = min(d, seg(p, vec2(-42.0, -13.0), vec2(-33.0, -7.0), 2.4, 0.8));
    // Boczne zapadliska: Candor, Ophir i Hebes.
    return min(d, min(seg(p, vec2(-77.0, -5.0), vec2(-70.0, -6.5), 1.1, 2.0), min(seg(p, vec2(-75.0, -3.8), vec2(-71.0, -4.0), 1.0, 1.0), seg(p, vec2(-78.0, -0.8), vec2(-75.0, -1.2), 0.9, 0.9))));
  }
  /** 1: Mars sprzed miliardów lat, z wodą. Rzeki są szersze, niż były, żeby było je widać z daleka. */
  uniform float uWet;
  /** Dawna woda: jezioro w kanionie i koryta, którymi spływała na północ. 1 w środku nurtu. */
  float water(vec3 n, float cut) {
    vec2 p = geo(n);
    if (p.x < -112.0 || p.x > -6.0 || p.y < -26.0 || p.y > 52.0) return 0.0;
    p += vec2(2.6, 2.2) * vec2(noise3(n * 9.0), noise3(n * 9.0 + 4.0)) + vec2(1.3, 1.1) * vec2(noise3(n * 24.0), noise3(n * 24.0 + 9.0));
    float d = min(seg(p, vec2(-80.0, 1.0), vec2(-76.0, 14.0), 0.5, 0.9), seg(p, vec2(-76.0, 14.0), vec2(-66.0, 24.0), 0.9, 1.3));
    d = min(d, seg(p, vec2(-66.0, 24.0), vec2(-46.0, 28.0), 1.3, 2.4));
    d = min(d, min(seg(p, vec2(-38.0, -11.0), vec2(-36.0, 6.0), 1.0, 1.2), seg(p, vec2(-36.0, 6.0), vec2(-42.0, 27.0), 1.2, 2.4)));
    d = min(d, min(seg(p, vec2(-22.0, -7.0), vec2(-29.0, 9.0), 0.7, 1.0), seg(p, vec2(-29.0, 9.0), vec2(-40.0, 25.0), 1.0, 1.8)));
    d = min(d, min(seg(p, vec2(-88.0, 18.0), vec2(-72.0, 19.0), 0.3, 0.6), min(seg(p, vec2(-58.0, 4.0), vec2(-61.0, 24.0), 0.3, 0.7), seg(p, vec2(-52.0, 1.0), vec2(-38.0, 9.0), 0.3, 0.6))));
    // Rozlewisko na nizinie, do której spływały rzeki.
    d = min(d, (length((p - vec2(-42.0, 33.0)) / vec2(15.0, 8.5)) - 1.0) * 8.0);
    return max(smoothstep(0.5, -0.4, d), 0.95 * smoothstep(0.2, -0.7, cut));
  }
  float height(vec3 n, float px) {
    float cut = canyon(n), h = 0.018 * fbm(n * 5.0, 3, px * 5.0) + 0.006 * fbm(n * 26.0, 3, px * 26.0);
    h += shield(n, dir(-133.8, 18.6), 0.1, 0.07) + shield(n, dir(-120.1, -8.4), 0.075, 0.0) + shield(n, dir(-112.9, 1.5), 0.062, 0.0) + shield(n, dir(-104.5, 11.9), 0.076, 0.0) + 0.4 * shield(n, dir(-109.6, 40.5), 0.16, 0.0);
    // Ściany kanionu schodzą stopniami.
    h -= 0.02 * smoothstep(0.35, -0.5, cut) + 0.012 * smoothstep(-0.5, -1.6, cut) * (0.8 + 0.4 * noise3(n * 60.0));
    return h + 0.55 * bowl(n, dir(-43.0, -50.0), 0.12, 0.0);
  }
  vec3 slope(vec3 n, float px) {
    // Wyżyna z wulkanami jest młoda, więc prawie nie ma na niej kraterów.
    float old = 1.0 - 0.74 * smoothstep(0.75, 0.35, distance(n, dir(-108.0, 5.0)));
    return old * (0.29 * craterSlope(n * 6.5, px * 6.5) + 0.35 * craterSlope(n * 16.0 + 4.0, px * 16.0));
  }
  /** Ciemne równiny bazaltu w miejscach, w których widać je przez teleskop. */
  float dark(vec3 n, float px) {
    vec2 p = geo(n) + 7.0 * vec2(fbm(n * 5.0, 4, px * 5.0), fbm(n * 5.0 + 8.0, 4, px * 5.0)) * vec2(1.6, 1.2);
    vec4 e[11] = vec4[11](vec4(-26.0, 46.0, 21.0, 12.0), vec4(-38.0, -25.0, 24.0, 9.0), vec4(-152.0, -30.0, 30.0, 7.5), vec4(148.0, -26.0, 30.0, 8.0), vec4(-87.0, -27.0, 7.0, 4.5), vec4(69.0, 9.0, 9.0, 14.0), vec4(104.0, -18.0, 22.0, 8.0), vec4(8.0, -8.0, 22.0, 4.5), vec4(100.0, 48.0, 28.0, 9.0), vec4(-70.0, -36.0, 17.0, 8.0), vec4(-120.0, 62.0, 40.0, 6.0));
    float s = 0.0;
    for (int i = 0; i < 11; i++) { vec2 q = p - e[i].xy; q.x = mod(q.x + 540.0, 360.0) - 180.0; s = max(s, 1.0 - length(q / e[i].zw)); }
    return smoothstep(-0.12, 0.42, s + 0.22 * fbm(n * 12.0, 3, px * 12.0));
  }
  vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
    float f = fbm(n * 3.2 + 1.0, 4, px * 3.2), g = fbm(n * 14.0, 4, px * 14.0), cut = canyon(n);
    vec3 c = mix(vec3(0.34, 0.105, 0.036), vec3(0.54, 0.215, 0.085), sat(0.5 + 0.95 * f + 0.45 * g));
    c = mix(c, vec3(0.105, 0.05, 0.036) * (1.0 + 0.6 * g), 0.86 * dark(n, px));
    // Pył na szczytach wulkanów jest jaśniejszy, a świeża lawa na zboczach ciemniejsza.
    float o = distance(n, dir(-133.8, 18.6)) / 0.1;
    c = mix(c, vec3(0.6, 0.27, 0.12), 0.5 * smoothstep(1.0, 0.2, o)) * (1.0 - 0.2 * exp(-pow((o - 1.05) / 0.08, 2.0)));
    c *= 1.0 - 0.45 * smoothstep(0.2, -0.9, cut) * (1.0 + 0.5 * noise3(n * 44.0));
    float spiral = 0.5 + 0.5 * sin(atan(n.z, n.x) * 3.0 + length(n.xz) * 95.0 + 2.0 * noise3(n * 18.0));
    float cap = smoothstep(0.965, 0.978, n.y + 0.018 * g), south = smoothstep(0.985, 0.993, -n.y + 0.01 * g);
    c = mix(c, mix(vec3(0.93, 0.92, 0.9), vec3(0.6, 0.42, 0.32), 0.55 * smoothstep(0.55, 0.95, spiral) * smoothstep(0.996, 0.98, n.y)), max(cap, south));
    float sun = dot(n, uSun);
    vec3 col = c * mu0;
    if (uWet > 0.0) {
      // Gdy wody ubywa, najpierw znikają brzegi, a na końcu środek nurtu.
      float wave = smoothstep(1.0 - uWet, 1.35 - uWet, water(n, cut));
      vec3 h = normalize(normalize(uEye - vAt) + uSun);
      vec3 sea = vec3(0.03, 0.19, 0.34) * max(0.0, sun) + vec3(1.0, 0.9, 0.75) * 0.7 * pow(max(0.0, dot(n, h)), 160.0) * step(0.0, sun);
      col = mix(col, sea, wave);
      float cloud = smoothstep(0.12, 0.62, fbm(n * vec3(3.0, 4.6, 3.0) + 1.4 * fbm(n * 4.0 + 2.0, 2, px * 4.0) + vec3(uTime * 0.01, 0.0, 0.0), 5, px * 4.6));
      col = mix(col, vec3(0.82, 0.83, 0.86) * max(0.0, sun + 0.04), 0.72 * cloud * uWet);
    }
    return mix(col, vec3(0.62, 0.38, 0.26) * smoothstep(-0.1, 0.5, sun), 0.02 + 0.34 * pow(1.0 - mu, 3.8)) * SUN;
  }`;

const JUPITER = /* glsl */ `
  ${CUT}
  ${GAS}
  float height(vec3 n, float px) { return 0.0; }
  vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
    float lat = asin(clamp(n.y, -1.0, 1.0)), lon = atan(-n.z, n.x);
    // Wielka Czerwona Plama: 22° na południe od równika, z zawirowaniem po zachodniej stronie.
    vec2 s = vec2(lon - 0.4, lat + 0.385);
    s.x = mod(s.x + 3.14159, 6.28318) - 3.14159;
    float d = length(s / vec2(0.112, 0.076));
    float turn = atan(s.y * 1.7, s.x) + 2.6 * d - uTime * 0.25;
    // Sąsiednie pasy płyną w przeciwne strony.
    float drift = uTime * 0.006 * sin(lat * 15.0);
    vec3 r = vec3(cos(lon + drift), 0.0, -sin(lon + drift)) * cos(lat);
    vec3 q = vec3(r.x * 2.2, lat * 9.0, r.z * 2.2);
    float swirl = fbm(q + 0.5 * fbm(q * 2.0 + uTime * 0.01, 2, px * 18.0), 3, px * 9.0);
    float curls = fbm(vec3(r.x * 11.0, lat * 34.0, r.z * 11.0) + 2.2 * vec3(swirl, 0.0, -swirl), 4, px * 34.0);
    float wake = exp(-pow(s.y / 0.085, 2.0)) * smoothstep(0.08, 0.28, -s.x) * smoothstep(1.5, 0.45, -s.x);
    float edge = 0.018 * swirl + 0.013 * curls + 0.014 * noise3(vec3(r.x * 9.0, lat * 22.0, r.z * 9.0)) + 0.014 * sin(lon * 13.0 + 3.0 * swirl) * exp(-pow((lat - 0.12) / 0.07, 2.0));
    edge += wake * 0.055 * (noise3(vec3(r.x * 14.0, lat * 26.0, r.z * 14.0)) + 0.6 * curls);
    // Pasy opływają plamę.
    edge += 0.055 * sign(s.y) * exp(-d * d * 0.5);
    vec3 c = band(sin(lat + edge));
    c *= 1.0 + 0.16 * fbm(vec3(r.x * 5.0, lat * 46.0, r.z * 5.0) + edge * 30.0, 3, px * 46.0) + 0.1 * swirl + 0.22 * curls * (0.4 + wake);
    // Sinawe pióropusze na północ od równika i barwne smugi w jasnych strefach.
    float plume = exp(-pow((lat - 0.075) / 0.05, 2.0)) * smoothstep(0.15, 0.75, sin(lon * 11.0 + 5.0 * swirl + 9.0 * lat) + 0.6 * curls);
    c = mix(c, vec3(0.3, 0.36, 0.44), 0.55 * plume);
    c *= mix(vec3(1.0), vec3(1.02, 0.93, 0.82), sat(0.5 + 1.6 * swirl));
    // Bieguny są szaroniebieskie i pełne małych burz.
    float polar = smoothstep(0.85, 1.2, abs(lat));
    c = mix(c, vec3(0.24, 0.26, 0.31) * (1.0 + 0.9 * fbm(n * 13.0 + 0.8 * fbm(n * 7.0, 2, px * 7.0), 4, px * 13.0)), 0.75 * polar);
    float spot = smoothstep(1.06, 0.82, d);
    c = mix(c, vec3(0.9, 0.82, 0.72), 0.7 * smoothstep(1.55, 1.1, d) * (1.0 - spot));
    float eddy = fbm(vec3(cos(turn) * d * 2.6, sin(turn) * d * 2.6, 3.0 + d * 3.0), 4, px * 24.0);
    c = mix(c, mix(vec3(0.5, 0.13, 0.06), vec3(0.72, 0.29, 0.15), sat(0.5 + 1.3 * eddy)) * (1.0 - 0.16 * smoothstep(0.4, 0.0, d) - 0.2 * exp(-pow((d - 0.86) / 0.09, 2.0))), spot);
    // Łańcuszek jasnych owali na południu.
    float o = length(vec2(mod(lon * 6.0, 6.28318) - 3.14159, (lat + 0.7) * 38.0));
    c = mix(c, vec3(0.92, 0.88, 0.82), 0.75 * smoothstep(1.35, 0.9, o));
    return c * (gas(mu0, mu) * SUN + 0.012);
  }`;

const URANUS = /* glsl */ `
  ${GAS}
  float height(vec3 n, float px) { return 0.0; }
  vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
    // Nad biegunem zwróconym do Słońca zbiera się jasna mgła.
    vec3 c = mix(vec3(0.17, 0.45, 0.53), vec3(0.42, 0.66, 0.69), smoothstep(0.3, 0.82, n.y));
    c *= 1.0 + 0.1 * fbm(vec3(n.x, n.y * 9.0, n.z), 3, px * 9.0) + 0.05 * sin(n.y * 21.0) + 0.03 * sin(n.y * 47.0 + 1.0);
    vec3 q = vec3(n.x * 6.0, n.y * 30.0, n.z * 6.0) + vec3(uTime * 0.02, 0.0, 0.0);
    c += 0.3 * smoothstep(0.32, 0.6, fbm(q, 3, px * 30.0)) * smoothstep(0.25, 0.4, n.y) * smoothstep(0.6, 0.5, n.y);
    c = mix(c, vec3(0.3, 0.6, 0.72), 0.45 * pow(1.0 - mu, 2.5));
    return c * gas(mu0, mu) * SUN;
  }`;

const NEPTUNE = /* glsl */ `
  ${GAS}
  float height(vec3 n, float px) { return 0.0; }
  vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
    float lat = asin(clamp(n.y, -1.0, 1.0)), lon = atan(-n.z, n.x);
    // Najszybsze wiatry wieją przy równiku, przeciwnie do obrotu planety.
    float blow = uTime * 0.03 * (0.35 + cos(lat * 2.0));
    vec3 r = vec3(cos(lon + blow), 0.0, -sin(lon + blow)) * cos(lat);
    // Ciemna plama z jasnym obłokiem na brzegu; pasy ją opływają.
    vec2 s = vec2(mod(lon - 0.3 + 3.14159, 6.28318) - 3.14159, (lat + 0.36) * 1.9);
    float d = length(s) / 0.27, push = 0.08 * sign(s.y) * exp(-d * d * 0.6);
    float f = fbm(vec3(r.x * 2.0, (lat + push) * 13.0, r.z * 2.0), 4, px * 13.0);
    vec3 c = mix(vec3(0.085, 0.22, 0.56), vec3(0.17, 0.4, 0.74), 0.5 + 0.5 * sin((lat + push) * 7.0 + 0.6 + 1.2 * f)) * (1.0 + 0.24 * f);
    c *= 1.0 - 0.55 * smoothstep(1.08, 0.72, d) * (1.0 - 0.25 * noise3(vec3(s * 9.0, uTime * 0.05)));
    float wisp = smoothstep(0.16, 0.42, fbm(vec3(r.x * 3.0, lat * 26.0, r.z * 3.0) + 5.0, 4, px * 26.0));
    c += vec3(0.8, 0.85, 0.9) * wisp * (exp(-pow((lat + 0.62) / 0.06, 2.0)) + 0.6 * exp(-pow((lat - 0.45) / 0.09, 2.0)));
    float rim = exp(-pow((d - 1.12) / 0.09, 2.0)) * smoothstep(-0.1, -0.24, s.y) * smoothstep(-0.05, 0.35, noise3(vec3(s * 14.0, 3.0)) + 0.35);
    c += vec3(0.75, 0.82, 0.9) * rim;
    c = mix(c, vec3(0.16, 0.42, 0.85), 0.4 * pow(1.0 - mu, 2.5));
    return c * gas(mu0, mu) * SUN;
  }`;

export type Surface = { body: string; bump: boolean; flat?: number; first?: string; slope?: boolean };
export const PLANETS: Record<'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'uranus' | 'neptune', Surface> = {
  mercury: { body: MERCURY, bump: true, slope: true }, venus: { body: VENUS, bump: false }, earth: { body: EARTH, bump: true, first: CUTTING }, mars: { body: MARS, bump: true, slope: true },
  jupiter: { body: JUPITER, bump: false, flat: 0.935, first: CUTTING }, uranus: { body: URANUS, bump: false, flat: 0.98 }, neptune: { body: NEPTUNE, bump: false, flat: 0.983 },
};

// --- księżyce; +X patrzy na swoją planetę ---

export type MoonName = 'moon' | 'io' | 'europa' | 'ganymede' | 'callisto' | 'miranda' | 'titania' | 'triton' | 'rock';
export const MOONS: Record<MoonName, Surface> = {
  moon: { bump: true, body: /* glsl */ `
    ${BOWL} ${RAYS}
    /** Morza Księżyca: zastygła lawa w miejscach, w których widać ją z Ziemi. */
    float maria(vec3 n, float px) {
      vec2 p = geo(n) + 13.0 * vec2(fbm(n * 4.0, 4, px * 4.0), fbm(n * 4.0 + 4.0, 4, px * 4.0));
      vec4 e[11] = vec4[11](vec4(-16.0, 33.0, 19.0, 15.0), vec4(18.0, 28.0, 11.5, 9.5), vec4(31.0, 9.0, 15.0, 10.0), vec4(59.0, 17.0, 8.5, 6.5), vec4(51.0, -8.0, 9.0, 13.0), vec4(35.0, -15.0, 6.5, 6.5), vec4(-55.0, 19.0, 17.0, 27.0), vec4(-39.0, -24.0, 7.5, 7.0), vec4(-17.0, -20.0, 14.0, 10.0), vec4(0.0, 56.0, 44.0, 4.0), vec4(-32.0, 2.0, 16.0, 13.0));
      float s = 0.0;
      for (int i = 0; i < 11; i++) s = max(s, 1.0 - length((p - e[i].xy) / e[i].zw));
      return smoothstep(-0.12, 0.42, s + 0.25 * fbm(n * 14.0, 3, px * 14.0));
    }
    float height(vec3 n, float px) {
      float flat_ = maria(n, px);
      return mix(1.0, 0.25, flat_) * (0.06 * craters(n * 5.0, px * 5.0) + 0.03 * craters(n * 13.0 + 3.0, px * 13.0)) + 0.012 * craters(n * 30.0, px * 30.0) - 0.006 * flat_ + 0.6 * bowl(n, dir(-11.0, -43.0), 0.05, 0.2) + 0.5 * bowl(n, dir(-20.0, 9.6), 0.055, 0.2);
    }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      vec3 c = mix(vec3(0.34, 0.33, 0.31), vec3(0.115, 0.115, 0.12), 0.9 * maria(n, px)) * (1.0 + 0.3 * fbm(n * 9.0, 4, px * 9.0));
      c *= 1.0 + 1.0 * rays(n, dir(-11.0, -43.0), 0.34) + 0.9 * rays(n, dir(-20.0, 9.6), 0.12) + 0.9 * rays(n, dir(-38.0, 8.0), 0.09);
      return c * mu0 * SUN * 1.25;
    }` },
  io: { bump: true, body: /* glsl */ `
    float spots(vec3 n, float size, float seed) { vec3 c = cells(n * size + seed); return smoothstep(0.32 * (0.4 + c.z), 0.0, c.x); }
    float height(vec3 n, float px) { return 0.02 * fbm(n * 9.0, 3, px * 9.0) - 0.02 * spots(n, 4.6, 3.0); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      float f = fbm(n * 3.4, 4, px * 3.4), g = fbm(n * 8.0 + 3.0, 4, px * 8.0);
      vec3 c = mix(vec3(0.72, 0.56, 0.13), vec3(0.88, 0.8, 0.46), sat(0.5 + 1.2 * f));
      c = mix(c, vec3(0.85, 0.82, 0.72), smoothstep(0.1, 0.35, g));
      c = mix(c, vec3(0.45, 0.17, 0.05), smoothstep(0.62, 0.95, abs(n.y)) * 0.8);
      // Czerwony pierścień wokół wulkanu Pele i ciemne kaldery.
      float d = distance(n, normalize(vec3(-0.35, -0.32, 0.88)));
      c = mix(c, vec3(0.62, 0.14, 0.04), 0.75 * exp(-pow((d - 0.3) / 0.06, 2.0)));
      c = mix(c, vec3(0.05, 0.03, 0.02), 0.9 * max(spots(n, 4.6, 3.0), smoothstep(0.07, 0.04, d)));
      return c * mu0 * SUN;
    }` },
  europa: { bump: true, body: /* glsl */ `
    /** Pęknięcia lodu: cienkie łuki kół wielkich. */
    float cracks(vec3 n, float px) {
      float s = 0.0;
      for (int i = 0; i < 9; i++) {
        float k = float(i);
        vec3 a = normalize(vec3(sin(k * 2.4), cos(k * 4.1) * 0.8, sin(k * 1.3 + 1.0)));
        float w = 0.008 + 0.012 * fract(k * 0.37), d = abs(dot(n, a) - 0.3 * sin(k * 1.9) + 0.035 * noise3(n * 4.0 + k));
        s = max(s, smoothstep(w + px, w * 0.25, d) * (0.4 + 0.6 * smoothstep(-0.4, 0.4, noise3(n * 2.0 + k * 3.0))));
      }
      return s;
    }
    float height(vec3 n, float px) { return -0.006 * cracks(n, px) + 0.004 * fbm(n * 20.0, 3, px * 20.0); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      float f = fbm(n * 3.0, 4, px * 3.0);
      vec3 c = mix(vec3(0.72, 0.68, 0.6), vec3(0.9, 0.9, 0.88), sat(0.5 + f));
      c = mix(c, vec3(0.46, 0.25, 0.13), 0.42 * smoothstep(0.05, 0.4, fbm(n * 2.2 + 5.0, 4, px * 2.2)));
      return mix(c, vec3(0.42, 0.2, 0.1), 0.85 * cracks(n, px)) * mu0 * SUN;
    }` },
  ganymede: { bump: true, body: /* glsl */ `
    float height(vec3 n, float px) { return 0.045 * craters(n * 7.0, px * 7.0) + 0.02 * craters(n * 17.0, px * 17.0); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      vec3 k = cells(n * 2.1 + 0.4 * vec3(fbm(n * 4.0, 3, px * 4.0)));
      float old = smoothstep(0.4, 0.6, k.z), groove = 0.5 + 0.5 * sin(dot(n, vec3(31.0, 17.0, 23.0)) + 6.0 * k.z);
      vec3 c = mix(vec3(0.42, 0.38, 0.33) * (0.9 + 0.2 * groove), vec3(0.17, 0.14, 0.115), old) * (1.0 + 0.35 * fbm(n * 9.0, 4, px * 9.0));
      vec3 p = cells(n * 5.0 + 7.0);
      c = mix(c, vec3(0.72, 0.7, 0.67), 0.8 * smoothstep(0.16, 0.02, p.x) * step(0.72, p.z) + 0.5 * smoothstep(0.75, 0.95, abs(n.y)));
      return c * mu0 * SUN * 1.15;
    }` },
  callisto: { bump: true, body: /* glsl */ `
    ${BOWL}
    float height(vec3 n, float px) { return 0.05 * craters(n * 6.0, px * 6.0) + 0.035 * craters(n * 13.0, px * 13.0) + 0.02 * craters(n * 28.0, px * 28.0); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      vec3 c = vec3(0.15, 0.125, 0.105) * (1.0 + 0.4 * fbm(n * 6.0, 4, px * 6.0));
      // Walhalla: ślad po wielkim uderzeniu, otoczony kręgami.
      float d = distance(n, normalize(vec3(0.3, 0.3, 0.9)));
      c = mix(c, vec3(0.5, 0.46, 0.42), 0.75 * smoothstep(0.17, 0.06, d) + 0.22 * smoothstep(0.55, 0.15, d) * (0.5 + 0.5 * sin(d * 105.0)));
      vec3 k = cells(n * 8.0 + 3.0), m = cells(n * 17.0);
      c = mix(c, vec3(0.62, 0.59, 0.56), 0.85 * max(smoothstep(0.17, 0.03, k.x) * step(0.45, k.z), 0.7 * smoothstep(0.2, 0.04, m.x) * step(0.5, m.z)));
      return c * mu0 * SUN * 1.2;
    }` },
  miranda: { bump: true, body: /* glsl */ `
    /** Trzy „korony” z bruzdami i urwisko Verona Rupes. */
    float crown(vec3 n, vec3 c, float a) { float d = max(abs(dot(n - c, vec3(0.8, 0.1, 0.6))), distance(n, c) * 0.8) / a; return smoothstep(1.0, 0.92, d) * (0.6 + 0.4 * sin(d * 34.0)); }
    float ruts(vec3 n) { return max(crown(n, normalize(vec3(-0.5, 0.1, 0.85)), 0.36), max(crown(n, normalize(vec3(0.72, -0.35, 0.6)), 0.4), crown(n, normalize(vec3(0.0, 0.85, 0.5)), 0.3))); }
    float height(vec3 n, float px) { return 0.05 * craters(n * 5.0, px * 5.0) + 0.02 * craters(n * 14.0, px * 14.0) + 0.035 * ruts(n) - 0.11 * smoothstep(-0.012, 0.012, n.x * 0.8 - n.y * 0.5 - 0.12 - 0.04 * noise3(n * 5.0)) * smoothstep(0.35, 0.0, n.x * 0.8 - n.y * 0.5 - 0.12); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) { return mix(vec3(0.34, 0.34, 0.35), vec3(0.52, 0.52, 0.53), 0.7 * ruts(n)) * (1.0 + 0.3 * fbm(n * 8.0, 4, px * 8.0)) * mu0 * SUN * 1.15; }` },
  titania: { bump: true, body: /* glsl */ `
    float height(vec3 n, float px) { return 0.05 * craters(n * 6.0, px * 6.0) + 0.02 * craters(n * 15.0, px * 15.0) - 0.03 * smoothstep(0.05, 0.0, abs(n.x * 0.5 + n.y * 0.86 - 0.2 + 0.05 * noise3(n * 4.0))); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) { return vec3(0.33, 0.3, 0.275) * (1.0 + 0.4 * fbm(n * 6.0, 4, px * 6.0)) * mu0 * SUN * 1.15; }` },
  triton: { bump: true, body: /* glsl */ `
    float height(vec3 n, float px) { vec3 c = cells(n * 13.0); return (n.y > -0.1 ? 0.012 : 0.0) * smoothstep(-0.1, 0.1, n.y) * smoothstep(0.02, 0.2, c.y - c.x) + 0.006 * fbm(n * 20.0, 3, px * 20.0); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      float cap = smoothstep(0.1, -0.12, n.y + 0.14 * fbm(n * 4.0, 4, px * 4.0));
      vec3 c = mix(vec3(0.5, 0.47, 0.45), vec3(0.86, 0.74, 0.68), cap) * (1.0 + 0.25 * fbm(n * 7.0, 4, px * 7.0));
      // Ciemne smugi pyłu po gejzerach, wszystkie z wiatrem w jedną stronę.
      vec3 q = cells(vec3(n.x * 4.0 + n.z * 1.4, n.y * 11.0, n.z * 11.0 - n.x * 3.0));
      c = mix(c, vec3(0.16, 0.12, 0.11), 0.75 * cap * smoothstep(0.34, 0.1, q.x) * step(0.45, q.z));
      return c * mu0 * SUN;
    }` },
  rock: { bump: true, body: /* glsl */ `
    float height(vec3 n, float px) { return 0.09 * craters(n * 4.0, px * 4.0) + 0.045 * craters(n * 10.0, px * 10.0) + 0.02 * fbm(n * 16.0, 3, px * 16.0); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) { return vec3(0.17, 0.125, 0.1) * (1.0 + 0.5 * fbm(n * 5.0, 4, px * 5.0)) * mu0 * SUN * 1.3; }` },
};
