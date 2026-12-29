import{az as C,aA as H,aB as x,aC as A,aD as _,aE as S,aF as X,S as U}from"./index-G54teZYm.js";const G=`#version 300 es
precision highp float;
precision highp int;

// 画角を変えても、照明器具と光源は同じ原画座標を通る。
uniform vec3 lens;
uniform vec2 resolution;
uniform vec4 box;
uniform int pass;
uniform vec2 plane;
out vec2 uv;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec2 p = box.xy + corner * box.zw;
  if (pass == 10) {
    // 近景は左の枝元を軸に、風を受けわずかに奥へ回り込む。紙と同じカメラで投影。
    uv = corner;
    float pitch = plane.y * .035;
    float yaw = plane.y * -.16;
    vec2 anchor = box.xy + vec2(0., box.w * .22);
    vec2 edge = p - anchor;
    float dz = edge.x * sin(yaw);
    edge.x *= cos(yaw);
    edge = mat2(cos(pitch), sin(pitch), -sin(pitch), cos(pitch)) * edge;
    vec3 w = vec3(anchor + edge - resolution * .5, dz) * plane.x / 1200.;
    w.z += plane.x;
    vec3 v = w - vec3(-lens.xy / lens.z, 1200. * (1. - 1. / lens.z));
    gl_Position = vec4(1200. * v.xy / (resolution * vec2(.5, -.5)), v.z - 125., v.z);
    return;
  }
  uv = p / resolution;
  vec2 screen = (p - resolution * .5) * lens.z + lens.xy;
  gl_Position = vec4(screen / (resolution * vec2(.5, -.5)), 0., 1.);
}
`,j=`#version 300 es
precision highp float;
precision highp int;

uniform sampler2D art;
uniform sampler2D matte;
uniform sampler2D grain;
uniform sampler2D front;
uniform vec2 resolution;
uniform float waterY;
uniform vec3 tint;
uniform int pass;
uniform vec4 pin;
uniform vec4 knobs;
uniform float gain;
uniform float phase;
in vec2 uv;
out vec4 color;

const float TAU = 6.2831853;
float fade(float a, float b, float x) { return 1. - smoothstep(a, b, x); }
float noiseAt(vec2 p) { return texture(grain, p / 128.).r; }
float cloud(vec2 p) {
  return .53 * noiseAt(p) + .29 * noiseAt(p * 2.13) + .18 * noiseAt(p * 4.37);
}

// 半周期ずらした二つの気流。煙の速さを逆転させず、濃さが零のときだけ巻き戻す。
float vapor(vec2 p, float t) {
  float h = -p.y;
  if (h < 0. || h > 1.) return 0.;
  float x = p.x - knobs.x * h - .085 * h * sin(9. * h - TAU * phase);
  float r = (.093 + .53 * h) * knobs.y;
  if (abs(x) > 1.6 * r) return 0.;
  vec2 pos = vec2(x, h - 1.2 * t) * vec2(6.1, 5.2);
  float flow = cloud(pos + cloud(pos.yx * .7 + 56.));
  float edge = abs(x + (flow - .5) * r) / r;
  float roll = smoothstep(.28, .79, flow) * fade(.26, 1.18, edge);
  return roll * smoothstep(.0, .08, h) * fade(.24, .98, h);
}

// ガラスの向こうの電球。光芒はゆっくり弧を描き、芯は動かさない。
vec3 lamp(vec2 p, float a) {
  float d = length(p);
  if (d > 1.) return vec3(0.);
  float t = phase * TAU;
  float shimmer = 1. - knobs.z * (.50 + .27 * sin(3. * t + a) + .14 * cos(7. * t + pin.x) + .09 * sin(11. * t + pin.y));
  float glow = knobs.w * (.42 * exp(-8. * d) + .37 * exp(-47. * d));
  float streak = fade(.0, .51, abs(p.x)) * (.24 * exp(-450. * abs(p.y)) + .055 * exp(-60. * abs(p.y)));
  float beam = 0.;
  if (knobs.y > 0. && d > .002) {
    float turn = a + radians(knobs.x) * sin(t + pin.x);
    vec2 dir = vec2(cos(turn), sin(turn));
    float f = dot(p, dir);
    if (f > .0) {
      float slant = dot(p, vec2(-dir.y, dir.x)) / (.092 + f);
      float w = abs(slant) / knobs.y;
      float ribs = .64 + .36 * noiseAt(vec2(27. * slant + sin(t), pin.x));
      float haze = noiseAt(p * 10. + vec2(cos(t), sin(t)));
      beam = fade(.08, 1., w) * fade(.06, 1., f) * ribs * (.21 + .09 * haze);
    }
  }
  return shimmer * (tint * (glow + beam) + mix(tint, vec3(1.), .50) * streak * knobs.w);
}

// 計器なら半円、欄干なら直線。追いかけて点く電球と、金縁を走る短い反射。
vec3 chase(vec2 p, float a) {
  vec2 q = vec2(dot(p, vec2(cos(a), sin(a))), dot(p, vec2(-sin(a), cos(a))));
  float t = fract(phase * knobs.x);
  float u = q.x, v = q.y;
  float body = 0., rim = 0., flash = 0.;
  if (pass == 1) {
    if (q.y > .035 || length(q) < .24) return vec3(0.);
    u = atan(-q.x, -q.y) / -3.14159265 + .5;
    v = length(q) - 1.;
    float head = (1. + 2. * knobs.y + .14) * t - knobs.y * .62 - .07;
    float tail = fade(.0, knobs.y, abs(u - head + .38 * knobs.y));
    float index = (floor(u * 13.) + .5) / 13.;
    float segment = fade(.13, .44, abs(u - index) * 13.);
    body = tail * segment * fade(.06, .16, abs(v + .18)) * .65;
    flash = fade(.0, .026, abs(u - head)) * fade(.02, .36, abs(v));
    rim = fade(.0, .022 * knobs.z, abs(v)) * tail;
  } else if (pass == 4) {
    // 脈を記録する光は、描いた跡を引きながら右へ抜ける。
    float beat = fract(u * 2.);
    v -= knobs.z * (.045 * exp(-pow(abs(beat - .40) * 32., 2.))
      - .124 * exp(-pow(abs(beat - .46) * 28., 2.)) + .068 * exp(-pow(abs(beat - .52) * 30., 2.)));
  }
  if (u < 0. || u > 1.) return vec3(0.);
  float lead = (1. + knobs.y + .12) * t - .06;
  float tail = smoothstep(-.018, .018, lead - u) * fade(0., knobs.y, lead - u);
  float tip = abs(u - lead);
  if (pass == 1 || pass == 2) {
    vec2 lampDist = vec2((fract(u * 32.) - .5) * (pass == 1 ? .098 : .03125), v);
    float bulb = fade(.003, .012 * knobs.z + .004, length(lampDist));
    body += bulb * (.19 + 1.65 * tail) + tail * .44 * exp(-abs(v) * 17.);
    rim += fade(.0, .006 * knobs.z, abs(v)) * tail;
  } else {
    float size = max(.002, .012 * knobs.z);
    flash = exp(-length(vec2(tip, v)) / size) * 1.9;
    flash += .55 * exp(-abs(v) * 310.) * fade(0., size * 10., tip);
    flash += .65 * exp(-tip * 420.) * fade(0., size * 5., abs(v));
    flash *= smoothstep(.0, .065, t) * fade(.94, 1., t);
    rim += fade(0., .006 * knobs.z, abs(v)) * tail;
    body += tail * .39 * exp(-abs(v) * 45.);
  }
  return (body * tint + (rim + flash) * mix(tint, vec3(1.), .68)) * smoothstep(0., .018, min(u, 1. - u));
}

// 観客席に沿って、ひとつずつ違う時刻に遠くのカメラが光る。
vec3 crowd(vec2 pos) {
  float d = length((pos - pin.xy) / pin.zw);
  float ring = smoothstep(.95, 1.13, d) * fade(1.38, 1.82, d);
  vec2 grid = pos / vec2(5.3, 3.8);
  float seed = noiseAt(floor(grid) + .5);
  float glint = sin(TAU * (phase * (3. + floor(seed * 5.)) + seed * 17.));
  float spot = fade(.024, .48, length(fract(grid) - .5));
  return mix(tint, vec3(1.), .53) * spot * ring * smoothstep(.73, .94, seed) * smoothstep(.88, 1., glint);
}

// 原画に刷られた火の筋を抜き出し、中心から順に発光させる。後半は重力で火の粉が落ちる。
vec4 burst(vec2 p) {
  float t = fract(phase * knobs.x + pin.w / 360.);
  float d = length(p);
  float life = smoothstep(.0, .082, t) * fade(.65, .99, t);
  float trail = smoothstep(.19, .94, t);
  vec2 q = p - vec2(.032, .18) * trail * trail;
  q.y *= 1.22;
  float l = length(q);
  float a = atan(q.y, q.x + .00001);
  float radius = 1. - exp(-4.4 * t);
  float core = exp(-d * 7.) * exp(-4.2 * t);
  float head = fade(.0, .12 + .20 * knobs.y, abs(l - radius));
  vec3 artColor = texture(art, uv).rgb;
  float ember = smoothstep(.33, .91, artColor.r) * fade(.79, 1.06, length(p * vec2(1., 1.20)));
  float light = smoothstep(-.14, .02, radius - l) * fade(.0, knobs.y, radius - l);
  float sector = (a / TAU + .5) * 127.;
  float seed = noiseAt(vec2(floor(sector), 8.) + .5);
  float sparks = fade(.0, .34 * knobs.z, abs(fract(sector) - .5))
    * exp(-abs(l - radius * (.54 + .48 * seed)) * 92.) * trail;
  float k = gain * (1. - texture(matte, uv).a);
  float shimmer = .65 + .35 * sin(12. * t + seed * 53.);
  vec3 flare = tint * (1.31 * core + head * .056 * knobs.z);
  flare += mix(tint, vec3(1.), .48) * (ember * (.31 * light + .44 * head) + sparks * shimmer * 1.9);
  // 芯の白から地の赤まで階調を保つ。明るい筋だけを強く消すと、中が黒く反転する。
  float inside = fade(.73, 1.03, length(p * vec2(1., 1.20)));
  float dim = min(k * .28, .46) * inside * (.34 + .66 * ember) * (1. - life * min(1., light + head));
  return vec4(flare * k * life, dim);
}

// 橋の下だけで波を進める。水面のうち、原画に光のある場所から反射を拾う。
vec3 reflection(vec2 pos) {
  vec2 q = pos * vec2(.056, .59);
  float t = TAU * phase;
  float ripple = cloud(q + vec2(sin(t), 2. * cos(t))) + .2 * sin(q.y + t * 3.);
  vec3 stream = texture(art, uv + vec2((ripple - .5) * .019, .0)).rgb;
  float echo = fract(phase * knobs.x + pin.w / 360. - .084);
  float flash = smoothstep(.0, .12, echo) * fade(.12, .67, echo);
  float depth = smoothstep(0., 50., pos.y - waterY);
  return tint * smoothstep(.22, .88, stream.r) * smoothstep(.3, .85, ripple)
    * (.24 + flash * .66) * depth;
}

void main() {
  if (pass == 0) {
    color = vec4(texture(art, uv).rgb, 1.);
    return;
  }
  if (pass == 10) {
    color = texture(front, uv, .59) * fade(.94, 1., uv.x);
    if (color.a < .045) discard;
    return;
  }
  vec2 pos = uv * resolution;
  vec2 p = (pos - pin.xy) / pin.z;
  float a = radians(pin.w);
  vec3 light;
  if (pass == 5) {
    float t = fract(phase * knobs.z);
    vec2 q = vec2(dot(p, vec2(cos(a), sin(a))), dot(p, vec2(-sin(a), cos(a))));
    float steam = mix(vapor(q, fract(t + .5)), vapor(q, t), .5 - .5 * cos(t * TAU));
    light = mix(tint, vec3(1.), .43) * steam;
  } else if (pass == 6) {
    light = lamp(p, a);
  } else if (pass == 7) {
    light = crowd(pos);
  } else if (pass == 8) {
    color = burst(p);
    return;
  } else if (pass == 9) {
    light = reflection(pos);
  } else {
    light = chase(p, a);
  }
  float cover = texture(matte, uv).a;
  color = vec4(light * gain * (1. - cover), 1.);
}
`,B=`#version 300 es
precision highp float;
precision highp int;

uniform vec3 lens;
uniform vec2 resolution;
uniform vec4 air;
uniform vec4 knobs; // 横風、回転、奥行き、秒数
uniform int kind;
uniform float phase;
out vec2 uv;
out vec2 behind;
out vec3 normal;
out float opacity;
out float distanceToLens;

const float TAU = 6.2831853;
const float F = 1200.;
float hash(float n) {
  uint i = uint(n) * 1664525u + 1013904223u;
  i = (i ^ (i >> 16u)) * 2246822519u;
  return float(i >> 8u) / 16777216.;
}
mat2 rotate(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

// 円柱を三十二分割し、両面と刻みの入った側面を一緒に回す。一片は四つの三角形。
vec3 medal(float radius) {
  int n = gl_VertexID % 12;
  bool band = n >= 6;
  float bottom = (n == 8 || n == 10 || n == 11 || (n >= 3 && n < 6)) ? 1. : 0.;
  float stepOnRim = (n == 2 || n == 5 || n == 7 || n == 8 || n == 10) ? 1. : 0.;
  float u = (float(gl_VertexID / 12) + stepOnRim) / 32.;
  vec2 xy = vec2(cos(u * TAU), sin(u * TAU));
  if (n == 0 || n == 3) xy = vec2(0.);
  float face = bottom * 2. - 1.;
  normal = band ? vec3(xy, 0.) : vec3(0., 0., face);
  uv = band ? vec2(2. + u, bottom) : .5 + .5 * xy * vec2(-face, 1.);
  return vec3(xy, face * .095) * radius;
}

// 紙は幅方向に十二分割。風を受けると端から遅れてしなり、裏側へ光が回り込む。
void main() {
  vec2 mid = resolution * .5;
  float i = float(gl_InstanceID);
  float seed = hash(i + 2.);
  float skew = hash(i + 83.);
  bool ticket = kind == 0 || kind == 5;
  bool paper = ticket || kind == 1;
  bool coin = kind == 4;
  bool hero = ticket && i < 25. && mod(i, 24.) == 0.;
  float r = hero ? ((i == 0.) ? .54 : .79) : hash(i + 17.);
  if (kind == 5 && hero) r = i == 0. ? .77 : .11;
  float start = hero ? ((i == 0.) ? .01 : .38) : seed;
  float life = fract(phase + start);
  float distanceRatio = hero ? .944 : .08 + .77 * hash(i + 8.);
  float near = distanceRatio * distanceRatio;
  float t = TAU * life;
  float swing = sin(2. * t + 12. * skew);
  float gust = sin(3. * t + 7. * seed);
  float startZ = mix(1100., 1920. - 1590. * near, knobs.z);
  if (hero) startZ = mix(970., i == 0. ? 190. : 10., knobs.z);
  float z = startZ + (108. * swing + 58. * gust) * knobs.z;
  z = max(z, 265.);

  // 出入りの時に画外へ抜けるので、風や回転の速さを変えても継ぎ目は出ない。
  float wave = knobs.x * (.34 * (life - .5) + .076 * swing + .046 * gust);
  float down = life + (.019 + .012 * skew) * gust;
  if (kind == 2) down = 1. - down;
  vec2 aim = air.xy + air.zw * vec2(r + wave, down * 1.26 - .13);
  opacity = smoothstep(.015, .13, life) * (1. - smoothstep(.86, .985, life));
  if (coin) {
    // 二つの金貨の山から放物線を描いて飛び出す。落下中にも角運動量は保つ。
    float side = mod(i, 2.) < 1. ? -1. : 1.;
    float x = .5 + side * (.11 + .29 * r + knobs.x * (life - .45) * .57);
    float y = 1.12 - 4. * life * (1. - life) * (.47 + .62 * skew);
    aim = air.xy + air.zw * vec2(x, y);
    z = startZ * (1. + knobs.z * (.21 - .47 * life));
  } else if (!paper) opacity *= (.46 + .54 * pow(.5 + .5 * swing, 2.));

  // 在る場所を画面から逆投影し、紙の四隅はその空間で風を受けてから透視投影する。
  vec3 pivot = vec3((aim - mid) * startZ / F, z);
  int k = gl_VertexID % 6;
  float columns = paper ? 12. : 1.;
  float side = (k == 1 || k == 2 || k == 4) ? 1. : 0.;
  uv = vec2((float(gl_VertexID / 6) + side) / columns, (k == 2 || k == 4 || k == 5) ? 1. : 0.);
  float span = ticket ? (hero ? 46. : 15. + 21. * skew)
    : kind == 1 ? 13. + 8. * skew : (kind == 2 ? 3.4 : 6.) * (1. + seed);
  float u = uv.x - .5;
  float curl = 5. * u + 3. * t + seed * 9.;
  float arch = .07 * cos(curl) + .24 * u * u * swing;
  vec3 edge = span * vec3(u, (uv.y - .5) * (ticket ? .427 : kind == 1 ? .583 : 1.), paper ? arch : 0.);
  normal = vec3(.35 * sin(curl) - .48 * u * swing, 0., 1.);
  if (coin) {
    edge = medal(11. + 15. * seed);
    float spin = t * knobs.w * knobs.y * mix(.78, 1.13, r) + 12. * skew;
    edge.yz = rotate(spin) * edge.yz;
    normal.yz = rotate(spin) * normal.yz;
    edge.xz = rotate(skew - .5) * edge.xz;
    normal.xz = rotate(skew - .5) * normal.xz;
    edge.xy = rotate(seed * TAU) * edge.xy;
    normal.xy = rotate(seed * TAU) * normal.xy;
  } else if (paper) {
    float flip = t * knobs.w * knobs.y * mix(.18, .52, seed) + 8. * skew;
    float tilt = swing * .77 + skew - .50;
    float roll = (r - .5) * 2.3 + .78 * gust + .38 * t * (seed - .5);
    if (hero) {
      float arc = (life - (i == 0. ? .31 : .68)) * TAU;
      flip = arc * knobs.w * knobs.y * .26 + (kind == 0 && i == 0. ? 3.27 : .15);
      tilt = .18 + .61 * sin(arc * 2.);
      roll = (i == 0. ? -.66 : -.53) + .97 * sin(arc * 2.7);
      if (kind == 5) roll = roll * .48 + .1;
    }
    edge.yz = rotate(flip) * edge.yz;
    normal.yz = rotate(flip) * normal.yz;
    edge.xz = rotate(tilt) * edge.xz;
    normal.xz = rotate(tilt) * normal.xz;
    edge.xy = rotate(roll) * edge.xy;
    normal.xy = rotate(roll) * normal.xy;
  }
  vec3 w = pivot + edge;
  // レンズを原画面へ近づける。画面を横切る紙には、距離に応じた視差が生じる。
  vec3 eye = vec3(-lens.xy / lens.z, F * (1. - 1. / lens.z));
  vec3 v = w - eye;
  vec2 xy = F * v.xy / mid;
  gl_Position = vec4(xy.x, -xy.y, v.z - 125., v.z);
  behind = ((F * v.xy / v.z - lens.xy) / lens.z + mid) / resolution;
  distanceToLens = v.z;
}
`,V=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D stock;
uniform sampler2D reversePrint;
uniform sampler2D matte;
uniform vec3 tint;
uniform float gain;
uniform float blur;
uniform int kind;
in vec2 uv;
in vec2 behind;
in vec3 normal;
in float opacity;
in float distanceToLens;
out vec4 color;

// 手術の思い出の桜の硬貨から斜めに写った印面を拾い、厚みと反射は入射角で決める。
vec3 copper(float focus) {
  vec3 n = normalize(normal);
  if (n.z < 0.) n = -n;
  float shine = dot(n, normalize(vec3(.27, .48, .84)));
  float glint = pow(max(shine, 0.), 9.);
  vec3 gold = vec3(1., .68, .29);
  vec3 base;
  if (uv.x > 1.5) {
    // 刻みの幅が一画素より小さければ平均色に戻してちらつきを防ぐ。
    float groove = .5 + .5 * cos(uv.x * 603.186) * (1. - smoothstep(.2, .6, fwidth(uv.x) * 96.));
    float rim = smoothstep(.28, .5, abs(uv.y - .5));
    base = gold * (.35 + .33 * groove + .31 * rim);
    glint *= .4;
  } else {
    vec2 d = 2. * uv - 1.;
    vec2 stamp = (vec2(116., 109.) + d.x * vec2(91., -73.) + d.y * vec2(42., 55.)) / 240.;
    vec4 relief = texture(stock, stamp, log2(1. + blur * focus * .32));
    float rim = smoothstep(.84, .976, length(d));
    float sweep = abs(dot(d, vec2(.75, .66)) - n.x + n.y * .7);
    base = mix(gold * .57, relief.rgb * vec3(1.05, .92, .73), relief.a);
    base += gold * .29 * rim;
    glint *= .16 + .36 * rim + .48 * exp(-sweep * 10.);
  }
  return base * (.60 + .47 * max(0., shine)) + glint * vec3(.8, .59, .39);
}

void main() {
  float mask = texture(matte, behind).a;
  float focus = clamp((1000. - distanceToLens) / 710., 0., 1.);
  float alpha = opacity * (1. - mask * (kind == 5 ? 1. : smoothstep(470., 820., distanceToLens)));
  vec3 ink;
  if (kind == 4) {
    ink = copper(focus);
  } else if (kind < 2 || kind == 5) {
    // 縁の外に透明な余白を含めた縮小テクスチャで、手前ほど印刷と輪郭が一緒にぼける。
    vec3 n = normalize(normal);
    bool back = n.z < 0.;
    float bias = log2(1. + focus * blur * .48);
    vec4 texel = texture(stock, uv, bias);
    vec3 base = texel.rgb / max(.001, texel.a);
    if (kind == 0 || kind == 5) {
      vec2 border = 8. / vec2(textureSize(stock, 0));
      vec2 rev = (vec2(uv.x, 1. - uv.y) - border) / (1. - 2. * border);
      vec3 printColor = texture(reversePrint, rev, bias).rgb;
      if (back) base = printColor;
    }
    float light = dot(n * (back ? -1. : 1.), normalize(vec3(-.45, -.68, .62)));
    float sheen = pow(max(0., light), 9.);
    ink = base * (.74 + .34 * light) + tint * (.09 + .31 * sheen);
    alpha *= texel.a * mix(.73, 1., focus);
  } else {
    float r = length(uv - .5);
    alpha *= 1. - smoothstep(max(.0, .29 - .09 * focus * blur), .5, r);
    ink = mix(tint, vec3(1.), kind == 3 ? .79 : .34);
  }
  if (alpha < .015) discard;
  color = vec4(ink, alpha * gain);
}
`,W="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzODQiIGhlaWdodD0iMTY0IiB2aWV3Qm94PSIwIDAgMzg0IDE2NCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9InBhcGVyIiB4Mj0iLjgiIHkyPSIuNiI+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNhYzY3MmQiLz48c3RvcCBvZmZzZXQ9Ii4xOCIgc3RvcC1jb2xvcj0iI2VmYjY2MSIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii41NiIgc3RvcC1jb2xvcj0iI2ZmZTliYSIvPjxzdG9wIG9mZnNldD0iLjk1IiBzdG9wLWNvbG9yPSIjY2Q4YzQ3Ii8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPHBhdHRlcm4gaWQ9ImxhY2UiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxMiIgaGVpZ2h0PSIxMiI+CiAgICAgIDxwYXRoIGQ9Ik0wIDAgMTIgMTJNMTIgMCAwIDEyIiBzdHJva2U9IiM2OTFmMTEiIG9wYWNpdHk9Ii4yOSIgZmlsbD0ibm9uZSIvPgogICAgPC9wYXR0ZXJuPgogICAgPHBhdGggaWQ9ImJhc2UiIGQ9Ik0yIDJIMzAyYTcgNyAwIDAgMCAxNCAwaDY2djY2YTE0IDE0IDAgMCAwIDAgMjh2NjZoLTY2YTcgNyAwIDAgMC0xNCAwSDJWOTZhMTQgMTQgMCAwIDAgMC0yOFoiIC8+CiAgPC9kZWZzPgogIDx1c2UgaHJlZj0iI2Jhc2UiIGZpbGw9InVybCgjcGFwZXIpIiBzdHJva2U9IiM2MDJmMTMiIHN0cm9rZS13aWR0aD0iMiIvPgogIDx1c2UgaHJlZj0iI2Jhc2UiIGZpbGw9InVybCgjbGFjZSkiLz4KICA8ZyBmaWxsPSJub25lIiBzdHJva2U9IiM1NzFlMGMiPgogICAgPHBhdGggZD0iTTE0IDU4VjEzSDI5NlYxNTFIMTRWMTA2QTI1IDI1IDAgMCAwIDE0IDU4Wk0zMjAgMTNIMzcwVjU4QTI1IDI1IDAgMCAwIDM3MCAxMDZWMTUxSDMyMFoiIHN0cm9rZS13aWR0aD0iMyIvPgogICAgPHBhdGggZD0iTTMwOSAxNFYxNTAiIHN0cm9rZS1kYXNoYXJyYXk9IjUgNCIgc3Ryb2tlLXdpZHRoPSIzIi8+CiAgICA8cGF0aCBkPSJNMzAgMTE2SDI3N00zMyA0NkgyNzdNMzQgNDJIMjc3TTMwIDEyMEgyNzciLz4KICAgIDxjaXJjbGUgY3g9IjM0NSIgY3k9IjQ2IiByPSIxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgICA8cGF0aCBkPSJNMzMyIDQySDM0MVYzM0gzNDlWNDJIMzU4VjUwSDM0OVY1OUgzNDFWNTBIMzMyWiIgZmlsbD0iI2FhMjcwYyIvPgogIDwvZz4KICA8ZyBmaWxsPSIjNGIxYzBiIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iWXUgTWluY2hvLHNlcmlmIiBmb250LXdlaWdodD0iOTAwIj4KICAgIDx0ZXh0IHg9IjE1NiIgeT0iMzYiIGZvbnQtc2l6ZT0iMTgiIGxldHRlci1zcGFjaW5nPSI2Ij7lnLDkuIvlpKfnkIPloLQ8L3RleHQ+CiAgICA8dGV4dCB4PSIxNTYiIHk9IjEwMiIgZm9udC1zaXplPSI1MiIgbGV0dGVyLXNwYWNpbmc9IjYiPuizreWNmumHjueQgzwvdGV4dD4KICAgIDx0ZXh0IHg9IjE1MSIgeT0iMTQxIiBmb250LXNpemU9IjE2IiBsZXR0ZXItc3BhY2luZz0iNCI+TsK6IDAgMCA5IDMgMTwvdGV4dD4KICAgIDx0ZXh0IHRyYW5zZm9ybT0idHJhbnNsYXRlKDMzNyAxMDUpIHJvdGF0ZSg5MCkiIGZvbnQtc2l6ZT0iMjQiPuWjuSDlnJM8L3RleHQ+CiAgPC9nPgogIDxjaXJjbGUgY3g9IjI2MyIgY3k9IjEwNyIgcj0iMjYiIHN0cm9rZT0iI2FiMjQwZiIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBhdGggZD0iTTI0MCAxMDlxMTMgNiAyMi0xOHQyMyAxMk0yNDMgMTE4cTM1LTI1IDQwLTEiIHN0cm9rZT0iI2FiMjQwZiIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzIi8+Cjwvc3ZnPgo=",F="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='60'%20height='35'%20viewBox='0%200%2060%2035'%3e%3cdefs%3e%3clinearGradient%20id='wash'%20x2='1'%20y2='.37'%3e%3cstop%20stop-color='%23bb3d17'/%3e%3cstop%20offset='.45'%20stop-color='%23ee8950'/%3e%3cstop%20offset='1'%20stop-color='%23ffd6ad'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20d='M1%2031Q16%201%2047%203l-3%206%2013-3Q52%2032%201%2031Z'%20fill='url(%23wash)'%20stroke='%23a84221'%20stroke-width='1.3'/%3e%3cpath%20d='M6%2029Q28%2025%2043%2010%2028%2028%206%2029'%20fill='%23fef0d4'/%3e%3c/svg%3e",Q=""+new URL("ticketBack-BdN_m8OV.webp",import.meta.url).href;function T(n){const e=new Image;return e.decoding="async",e.src=n,e.decode().then(()=>e)}async function O(n){if(n==="coin")return{front:await T("./assets/surgery_fx/memory/items/coin.webp")};if(n==="ticket"||n==="miss"){const[e,o]=await Promise.all([T(W),T(Q)]);return{front:e,back:o,stamp:n==="miss"}}return n==="petal"?{front:await T(F)}:null}async function q(n,e,o){const[a,s,i]=await Promise.all([o??T(n.src),n.foreground&&T(n.foreground.src),O(e)]);return{plate:n,image:a,foreground:s,paper:i}}function D(n,e){const o=document.createElement("canvas");return o.width=n,o.height=e,o.getContext("2d")}function J(n,e){if(!n)return D(1,1).canvas;const o=D(e,x);return o.scale(e/n.width,x/n.height),o.fill(new Path2D(n.path)),o.canvas}function K(){const n=new Uint8Array(16384);let e=39931;for(let o=0;o<n.length;o++)e=Math.imul(e,1664525)+1013904223>>>0,n[o]=e>>>24;return n}function Y(n,e,o){const a=n.createProgram();if(!a)throw new Error("映写用のプログラムを作れません");try{for(const[f,h]of[[n.VERTEX_SHADER,e],[n.FRAGMENT_SHADER,o]]){const p=n.createShader(f);if(!p)throw new Error("シェーダーを作れません");n.attachShader(a,p),n.deleteShader(p),n.shaderSource(p,h),n.compileShader(p)}if(n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS)){const f=n.getAttachedShaders(a)?.map(h=>n.getShaderInfoLog(h));throw new Error([n.getProgramInfoLog(a),...f??[]].join(" "))}const s=new Map;return{use:()=>n.useProgram(a),loc:f=>(s.has(f)||s.set(f,n.getUniformLocation(a,f)),s.get(f)),dispose:()=>n.deleteProgram(a)}}catch(s){throw n.deleteProgram(a),s}}function ee(n){const e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"low-power"});if(!e)throw new Error("WebGL 2 を利用できません。原画を表示します。");const o=[],a=()=>{for(const s of o.splice(0))s()};try{const s=Y(e,G,j);o.push(s.dispose);const i=Y(e,B,V);o.push(i.dispose);const f=[];for(let t=0;t<6;t++){const c=e.createTexture();if(!c)throw new Error("画像を展開できません");o.push(()=>e.deleteTexture(c)),f.push(c),e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);const r=t===2?e.REPEAT:e.CLAMP_TO_EDGE;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,r),t===2?e.texImage2D(e.TEXTURE_2D,0,e.R8,128,128,0,e.RED,e.UNSIGNED_BYTE,K()):e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null)}const h=(t,c)=>{e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,f[t]),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t>=3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,c),t>=3&&(e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR))};s.use(),e.uniform1i(s.loc("art"),0),e.uniform1i(s.loc("matte"),1),e.uniform1i(s.loc("grain"),2),e.uniform1i(s.loc("front"),4),i.use(),e.uniform1i(i.loc("matte"),1),e.uniform1i(i.loc("stock"),3),e.uniform1i(i.loc("reversePrint"),5);const p=(t,c,r,m)=>{e.uniform4f(s.loc("box"),t,c,r,m),e.drawArrays(e.TRIANGLE_STRIP,0,4)},M=(t,c,r,m,L,v,I=0)=>{if(!(c<.001)){e.uniform1i(s.loc("pass"),t),e.uniform1f(s.loc("gain"),c),e.uniform4f(s.loc("knobs"),m,L,v,I);for(const[g,u,b,w]of r)if(e.uniform4f(s.loc("pin"),g,u,b,w),t===5&&w===0){const y=b*(Math.abs(m)+L+.3);p(g-y,u-b,y*2,b)}else if(t>1&&t<5&&w===0)p(g,u-.35*b,b,.7*b);else{const y=b*(t===5?3:t===1?1.38:1.09);p(g-y,u-y,y*2,y*2)}}};let l,d=n.width;return{dispose(){a(),e.getExtension("WEBGL_lose_context")?.loseContext()},setArt(t){l=t.plate,d=X(l),n.width!==d&&(n.width=d),h(0,t.image),h(1,J(l.mask,d)),t.foreground&&h(4,t.foreground),this.setPaper(t.paper);for(const c of[s,i])c.use(),e.uniform2f(c.loc("resolution"),d,x),e.uniform3f(c.loc("tint"),...l.tint??[1,.54,.21]);if(e.uniform4f(i.loc("air"),...l.air??[0,0,d,x]),e.isContextLost()||e.getError()!==e.NO_ERROR)throw new Error("原画を読み込めません")},setPaper(t){if(!t)return;const c=t.front,r=D(c.naturalWidth+16,c.naturalHeight+16);r.drawImage(c,8,8),t.stamp&&(r.translate(187,89),r.rotate(-.12),r.fillStyle="#f8d08f",r.fillRect(-122,-53,244,106),r.strokeStyle=r.fillStyle="#a2260b",r.lineWidth=8,r.strokeRect(-119,-50,238,100),r.textAlign="center",r.font='900 88px "Yu Mincho", serif',r.fillText("外れ",0,32)),h(3,r.canvas),t.back&&h(5,t.back)},draw(t,c,r=!1){const m=C(c/t.seconds),L=r?{x:0,y:0,zoom:1}:H(t,m,d);if(e.viewport(0,0,n.width,n.height),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),s.use(),e.uniform3f(s.loc("lens"),L.x,L.y,L.zoom),e.uniform1f(s.loc("phase"),m),e.uniform1i(s.loc("pass"),0),p(0,0,d,x),r)return;e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_COLOR);const{signal:v,light:I,steam:g,paper:u}=t;M(5,g.opacity*A(g,m),g.pins,g.wind,g.spread,g.rise);const b=I.strength*A(I,m);if(M(6,b,I.pins,I.angle,I.cone,I.flicker,I.bloom),b>=.001&&l.stands){const[N,P,$,E]=l.stands;e.uniform1i(s.loc("pass"),7),e.uniform4f(s.loc("pin"),N,P,$,E),p(N-2*$,P-2*E,4*$,4*E)}if(_(v.kind)||S(u.kind))return;const w={dial:1,rail:2,spark:3,pulse:4,burst:8}[v.kind],y=v.strength*A(v,m);w===8&&e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),M(w,y,v.pins,v.repeats,v.tail,v.spread),w===8&&y>=.001&&l.waterY&&(e.blendFunc(e.ONE,e.ONE_MINUS_SRC_COLOR),e.uniform1i(s.loc("pass"),9),e.uniform1f(s.loc("waterY"),l.waterY),p(0,l.waterY,d,x-l.waterY));const Z=u.opacity*A(u,m),R=Z>=.001&&u.count>0;if(!R&&!l.foreground||(e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),l.foreground&&(e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.uniform1i(s.loc("pass"),10),e.uniform2f(s.loc("plane"),l.foreground.depth,A(t.camera,m)),p(...l.foreground.box)),!R))return;e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),i.use(),e.uniform3f(i.loc("lens"),L.x,L.y,L.zoom),e.uniform1f(i.loc("phase"),m),e.uniform4f(i.loc("knobs"),u.wind,u.spin,u.depth,t.seconds),e.uniform1f(i.loc("gain"),Z),e.uniform1f(i.loc("blur"),u.blur);const z={ticket:0,petal:1,dust:2,snow:3,coin:4,miss:5}[u.kind];e.uniform1i(i.loc("kind"),z),e.drawArraysInstanced(e.TRIANGLES,0,z===4?384:z===2||z===3?6:72,u.count)}}}catch(s){throw a(),s}}const ne=1,te="stadium",se=8,oe={enabled:!0,kind:"ticket",count:42,wind:.68,spin:1.4,depth:.52,opacity:.92,blur:3,keys:[[85,77],[276,100],[462,86],[754,99],[976,70]]},ae={enabled:!0,kind:"dial",pins:[[878,189,116,0]],repeats:3,tail:.37,strength:1.6,spread:1.4,keys:[[160,100],[366,57],[520,98],[680,64],[856,99]]},ie={enabled:!0,pins:[[314,76,112,-48],[603,157,126,0],[698,55,95,4],[1225,145,158,0]],wind:.48,spread:.84,rise:3,opacity:.57,keys:[[125,99],[400,72],[680,100],[864,78]]},re={enabled:!0,pins:[[478,42,354,29],[1166,43,342,145],[60,168,124,82]],angle:12,cone:.24,flicker:.32,strength:1.38,bloom:1.12,keys:[[68,61],[265,100],[491,53],[710,98],[930,38]]},ce={enabled:!0,zoom:3.2,panX:-6,panY:1,focusX:801,focusY:302,keys:[[120,0],[342,44],[564,100],[790,46]]},le={version:ne,shot:te,seconds:se,paper:oe,signal:ae,steam:ie,light:re,camera:ce},pe=1,de="title",fe=14,ue={enabled:!0,kind:"petal",count:33,wind:.68,spin:.69,depth:.93,opacity:.93,blur:3.6,keys:[[0,83],[268,100],[532,79],[846,96]]},me={enabled:!0,kind:"dial",pins:[[660,465,69,0]],repeats:3,tail:.35,strength:1.21,spread:1.3,keys:[[15,37],[235,94],[423,46],[594,93],[725,52],[893,98]]},he={enabled:!0,pins:[[397,424,114,0],[549,399,105,0],[874,433,99,0]],wind:.58,spread:.71,rise:5,opacity:.58,keys:[[52,77],[281,100],[460,69],[688,91],[820,83]]},ge={enabled:!0,pins:[[467,392,272,32],[825,390,292,149],[132,425,128,10],[1234,390,98,90]],angle:9,cone:.18,flicker:.31,strength:1.36,bloom:1.22,keys:[[33,53],[172,97],[347,57],[565,90],[790,49],[960,88]]},be={enabled:!0,zoom:1.6,panX:3,panY:-1,focusX:793,focusY:447,keys:[[0,0],[498,100]]},ke={version:pe,shot:de,seconds:fe,paper:ue,signal:me,steam:he,light:ge,camera:be},ve=1,ye="cheer",Le=10,Ie={enabled:!0,kind:"ticket",count:27,wind:.76,spin:.78,depth:.24,opacity:.8,blur:1.6,keys:[[0,98],[482,73],[674,99],[847,71]]},we={enabled:!0,kind:"spark",pins:[[1160,486,155,90]],repeats:2,tail:.24,strength:.88,spread:1.45,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},xe={enabled:!0,pins:[[237,290,218,-42]],wind:.49,spread:1.16,rise:2,opacity:.29,keys:[[80,98],[360,14],[756,95]]},Me={enabled:!0,pins:[[88,65,388,31],[1082,102,275,92],[1115,196,115,104],[1173,496,214,157]],angle:7,cone:.26,flicker:.45,strength:1.27,bloom:.92,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},Te={enabled:!0,zoom:3.9,panX:-4,panY:0,focusX:536,focusY:0,keys:[[0,0],[546,100],[852,27]]},Ae={version:ve,shot:ye,seconds:Le,paper:Ie,signal:we,steam:xe,light:Me,camera:Te},ze=1,$e="tunnel",Ee=10,De={enabled:!0,kind:"dust",count:84,wind:.55,spin:0,depth:.8,opacity:.66,blur:5,keys:[[0,55],[280,100],[490,42],[730,87]]},Ze={enabled:!0,kind:"spark",pins:[[915,148,262,90]],repeats:2,tail:.26,strength:1.2,spread:1.6,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Re={enabled:!0,pins:[[832,83,278,112]],wind:-.29,spread:1.25,rise:2,opacity:.14,keys:[[80,98],[360,14],[756,95]]},Ne={enabled:!0,pins:[[79,109,730,28],[281,156,639,30],[878,91,320,89]],angle:3,cone:.24,flicker:.77,strength:1.02,bloom:.47,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},Pe={enabled:!0,zoom:5.5,panX:-9,panY:2,focusX:899,focusY:257,keys:[[0,0],[435,100],[750,40]]},Ye={version:ze,shot:$e,seconds:Ee,paper:De,signal:Ze,steam:Re,light:Ne,camera:Pe},Ce=1,He="shadow",_e=9,Se={enabled:!0,kind:"dust",count:41,wind:-.16,spin:0,depth:.72,opacity:.38,blur:5,keys:[[0,55],[280,100],[490,42],[730,87]]},Xe={enabled:!0,kind:"spark",pins:[[773,645,151,-12]],repeats:2,tail:.28,strength:1.48,spread:1.85,keys:[[0,17],[225,96],[484,0],[718,87],[928,0]]},Ue={enabled:!0,pins:[[633,394,288,20],[828,332,252,8]],wind:-.25,spread:.96,rise:2,opacity:.22,keys:[[80,98],[360,14],[756,95]]},Ge={enabled:!0,pins:[[303,62,192,88],[668,202,438,113],[783,233,307,96]],angle:5,cone:.45,flicker:.81,strength:1.32,bloom:.9,keys:[[0,38],[190,98],[330,61],[390,72],[544,35],[812,87]]},je={enabled:!0,zoom:3.8,panX:3,panY:1,focusX:709,focusY:293,keys:[[0,0],[435,100],[750,40]]},Be={version:Ce,shot:He,seconds:_e,paper:Se,signal:Xe,steam:Ue,light:Ge,camera:je},Ve=1,We="remains",Fe=12,Qe={enabled:!0,kind:"dust",count:73,wind:.48,spin:0,depth:.95,opacity:.75,blur:4.1,keys:[[0,55],[280,100],[490,42],[730,87]]},Oe={enabled:!0,kind:"spark",pins:[[700,399,116,-7]],repeats:2,tail:.34,strength:1.3,spread:1.58,keys:[[0,20],[250,99],[483,0],[753,85]]},qe={enabled:!0,pins:[[273,172,273,125]],wind:-.29,spread:1.13,rise:2,opacity:.21,keys:[[80,98],[360,14],[756,95]]},Je={enabled:!0,pins:[[215,72,723,37],[376,24,211,83],[863,443,66,20]],angle:4,cone:.29,flicker:.42,strength:1.43,bloom:.93,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},Ke={enabled:!0,zoom:5.8,panX:-4,panY:-2,focusX:745,focusY:356,keys:[[0,0],[435,100],[750,40]]},en={version:Ve,shot:We,seconds:Fe,paper:Qe,signal:Oe,steam:qe,light:Je,camera:Ke},nn=1,tn="coat",sn=10,on={enabled:!0,kind:"dust",count:88,wind:.58,spin:0,depth:.93,opacity:.77,blur:4.3,keys:[[0,55],[280,100],[490,42],[730,87]]},an={enabled:!0,kind:"spark",pins:[[813,75,41,90],[571,133,39,93]],repeats:2,tail:.41,strength:1.89,spread:2,keys:[[0,8],[203,97],[412,0],[663,85],[792,90],[915,0]]},rn={enabled:!0,pins:[[178,158,218,111]],wind:-.38,spread:1.03,rise:2,opacity:.18,keys:[[80,98],[360,14],[756,95]]},cn={enabled:!0,pins:[[1199,84,474,159],[1205,568,241,-177],[323,60,209,87],[210,171,362,19]],angle:3,cone:.21,flicker:.41,strength:1.43,bloom:1.28,keys:[[0,59],[141,99],[483,53],[702,99],[911,59]]},ln={enabled:!0,zoom:3.1,panX:3,panY:0,focusX:643,focusY:70,keys:[[0,0],[435,100],[750,40]]},pn={version:nn,shot:tn,seconds:sn,paper:on,signal:an,steam:rn,light:cn,camera:ln},dn=1,fn="summer",un=9,mn={enabled:!0,kind:"dust",count:54,wind:.39,spin:0,depth:.86,opacity:.48,blur:3.2,keys:[[0,55],[280,100],[490,42],[730,87]]},hn={enabled:!0,kind:"burst",pins:[[463,132,212,0]],repeats:2,tail:.37,strength:1.66,spread:1.43,keys:[[0,97],[348,88],[516,100],[780,84]]},gn={enabled:!0,pins:[[85,297,198,0],[27,311,148,0]],wind:-.34,spread:1.06,rise:2,opacity:.46,keys:[[80,98],[360,14],[756,95]]},bn={enabled:!0,pins:[[1130,127,192,100],[787,257,145,96],[568,327,112,96],[128,233,218,-34]],angle:3,cone:.31,flicker:.52,strength:1.31,bloom:1.17,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},kn={enabled:!0,zoom:1.5,panX:0,panY:0,focusX:451,focusY:191,keys:[[6,0],[540,100]]},vn={version:dn,shot:fn,seconds:un,paper:mn,signal:hn,steam:gn,light:bn,camera:kn},yn=1,Ln="winter",In=11,wn={enabled:!0,kind:"snow",count:96,wind:-.78,spin:0,depth:1,opacity:1,blur:3.9,keys:[[0,87],[348,100],[641,84],[888,99]]},xn={enabled:!0,kind:"spark",pins:[[642,480,157,85]],repeats:2,tail:.53,strength:.97,spread:1.9,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Mn={enabled:!0,pins:[[400,412,159,0],[440,433,120,8]],wind:-.11,spread:.58,rise:4,opacity:.76,keys:[[52,82],[247,56],[489,96],[802,69]]},Tn={enabled:!0,pins:[[480,85,281,105],[109,22,177,90],[778,52,259,124],[1192,99,178,135]],angle:2,cone:.35,flicker:.38,strength:1.04,bloom:1.03,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},An={enabled:!0,zoom:1.9,panX:1,panY:3,focusX:405,focusY:465,keys:[[0,0],[611,100]]},zn={version:yn,shot:Ln,seconds:In,paper:wn,signal:xn,steam:Mn,light:Tn,camera:An},$n=1,En="debt",Dn=11,Zn={enabled:!0,kind:"dust",count:68,wind:-.67,spin:0,depth:.75,opacity:.69,blur:3.7,keys:[[0,55],[280,100],[490,42],[730,87]]},Rn={enabled:!0,kind:"spark",pins:[[602,465,133,72]],repeats:2,tail:.37,strength:1.33,spread:2,keys:[[0,0],[134,85],[456,14],[782,97]]},Nn={enabled:!0,pins:[[1245,34,441,-131]],wind:.27,spread:1.32,rise:2,opacity:.18,keys:[[80,98],[360,14],[756,95]]},Pn={enabled:!0,pins:[[1161,43,737,143],[72,58,192,86],[1011,250,124,155]],angle:4,cone:.22,flicker:.49,strength:1.39,bloom:.97,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},Yn={enabled:!0,zoom:2.1,panX:2,panY:-2,focusX:451,focusY:399,keys:[[0,0],[435,100],[750,40]]},Cn={version:$n,shot:En,seconds:Dn,paper:Zn,signal:Rn,steam:Nn,light:Pn,camera:Yn},Hn=1,_n="pennants",Sn=13,Xn={enabled:!0,kind:"dust",count:68,wind:.23,spin:0,depth:.85,opacity:.63,blur:3.3,keys:[[0,46],[325,83],[650,54],[839,94]]},Un={enabled:!1,kind:"spark",pins:[[149,131,70,90]],repeats:1,tail:.32,strength:.68,spread:.76,keys:[[0,0]]},Gn={enabled:!1,pins:[[196,576,96,0]],wind:-.4,spread:.5,rise:2,opacity:.14,keys:[[0,0]]},jn={enabled:!0,pins:[[149,131,212,93],[1077,296,226,90],[1229,266,80,88],[804,547,163,87]],angle:8,cone:.52,flicker:.36,strength:1.22,bloom:1.08,keys:[[22,82],[213,54],[360,100],[387,87],[580,48],[743,96],[926,57]]},Bn={enabled:!0,zoom:1.8,panX:3,panY:1,focusX:936,focusY:284,keys:[[0,0],[470,100],[800,24]]},Vn={version:Hn,shot:_n,seconds:Sn,paper:Xn,signal:Un,steam:Gn,light:jn,camera:Bn},Wn=1,Fn="clinic",Qn=12,On={enabled:!0,kind:"dust",count:58,wind:.32,spin:0,depth:.79,opacity:.49,blur:3.9,keys:[[0,55],[280,100],[490,42],[730,87]]},qn={enabled:!0,kind:"spark",pins:[[766,411,139,90]],repeats:2,tail:.42,strength:.81,spread:1.79,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Jn={enabled:!0,pins:[[1174,416,110,0],[1213,359,93,0],[1262,311,116,0]],wind:-.4,spread:.53,rise:3,opacity:.25,keys:[[80,98],[360,14],[756,95]]},Kn={enabled:!0,pins:[[1174,413,125,90],[1213,361,143,89],[1261,317,132,76],[312,167,342,108],[761,137,101,90]],angle:3,cone:.27,flicker:.72,strength:1.34,bloom:1.05,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},et={enabled:!0,zoom:1.1,panX:-2,panY:0,focusX:721,focusY:288,keys:[[0,0],[435,100],[750,40]]},nt={version:Wn,shot:Fn,seconds:Qn,paper:On,signal:qn,steam:Jn,light:Kn,camera:et},tt=1,st="medical",ot=14,at={enabled:!0,kind:"dust",count:74,wind:.47,spin:0,depth:.92,opacity:.68,blur:4,keys:[[0,55],[280,100],[490,42],[730,87]]},it={enabled:!0,kind:"dial",pins:[[557,128,32,0]],repeats:3,tail:.31,strength:1.14,spread:1.4,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},rt={enabled:!0,pins:[[354,397,144,0]],wind:-.36,spread:.67,rise:3,opacity:.32,keys:[[80,98],[360,14],[756,95]]},ct={enabled:!0,pins:[[228,252,297,74],[559,158,615,74],[679,162,418,72],[746,49,197,90],[898,46,189,76]],angle:4,cone:.29,flicker:.47,strength:1.34,bloom:.9,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},lt={enabled:!0,zoom:1.5,panX:-2,panY:0,focusX:515,focusY:285,keys:[[0,0],[435,100],[750,40]]},pt={version:tt,shot:st,seconds:ot,paper:at,signal:it,steam:rt,light:ct,camera:lt},dt=1,ft="jackpot",ut=5.5,mt={enabled:!0,kind:"coin",count:18,wind:.72,spin:1.05,depth:.91,opacity:.99,blur:1.5,keys:[[0,77],[184,98],[390,94],[792,100]]},ht={enabled:!0,kind:"spark",pins:[[227,435,55,-28],[539,218,55,-41]],repeats:3,tail:.41,strength:1.86,spread:1.97,keys:[[0,61],[210,100],[450,27],[850,98]]},gt={enabled:!0,pins:[[59,668,172,-9],[204,699,156,8]],wind:-.16,spread:1.36,rise:2,opacity:.57,keys:[[0,0],[210,100],[396,31],[758,91]]},bt={enabled:!0,pins:[[98,72,317,41],[685,46,284,126],[143,689,356,-60]],angle:14,cone:.24,flicker:.36,strength:1.42,bloom:1.35,keys:[[0,80],[239,95],[523,43],[770,84],[952,61]]},kt={enabled:!0,zoom:3.6,panX:3,panY:1,focusX:405,focusY:212,keys:[[0,0],[208,79],[581,99],[872,18]]},vt={version:dt,shot:ft,seconds:ut,paper:mt,signal:ht,steam:gt,light:bt,camera:kt},yt=1,Lt="closegame",It=7,wt={enabled:!0,kind:"dust",count:56,wind:-.64,spin:0,depth:.89,opacity:.64,blur:3.1,keys:[[0,55],[280,100],[490,42],[730,87]]},xt={enabled:!0,kind:"spark",pins:[[111,514,129,-18]],repeats:2,tail:.26,strength:1.38,spread:1.57,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Mt={enabled:!0,pins:[[561,602,183,0]],wind:.27,spread:.77,rise:3,opacity:.35,keys:[[80,98],[360,14],[756,95]]},Tt={enabled:!0,pins:[[88,22,198,98],[641,100,258,112],[532,168,142,76],[128,622,204,-81]],angle:3,cone:.25,flicker:.6,strength:1.28,bloom:1.2,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},At={enabled:!0,zoom:3.6,panX:1,panY:2,focusX:194,focusY:509,keys:[[0,0],[435,100],[750,40]]},zt={version:yt,shot:Lt,seconds:It,paper:wt,signal:xt,steam:Mt,light:Tt,camera:At},$t=1,Et="ashes",Dt=8,Zt={enabled:!0,kind:"miss",count:27,wind:.38,spin:.37,depth:.42,opacity:.92,blur:1.3,keys:[[0,80],[280,100],[490,78],[730,96]]},Rt={enabled:!0,kind:"spark",pins:[[545,314,59,-15]],repeats:3,tail:.36,strength:1.23,spread:1.98,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Nt={enabled:!0,pins:[[589,283,218,0],[595,297,146,0]],wind:.24,spread:.72,rise:3,opacity:.67,keys:[[0,76],[180,100],[490,54],[717,88]]},Pt={enabled:!0,pins:[[582,290,193,-65],[595,302,141,-110],[72,242,227,-57]],angle:9,cone:.39,flicker:.79,strength:1.37,bloom:1.54,keys:[[0,59],[223,100],[391,41],[563,95],[667,78],[865,88]]},Yt={enabled:!0,zoom:1.2,panX:0,panY:0,focusX:555,focusY:287,keys:[[0,0],[435,100],[750,40]]},Ct={version:$t,shot:Et,seconds:Dt,paper:Zt,signal:Rt,steam:Nt,light:Pt,camera:Yt},Ht=""+new URL("sakura-NDA3D8cf.webp",import.meta.url).href,k=n=>({width:960,height:540,path:n}),_t=[{label:"賭博球場",src:"./assets/story/locker/stadium.webp",score:le,stands:[844,407,327,67],mask:{width:1672,height:941,path:"M0 0H462L267 68L204 139V374L76 438L0 564Z M0 585L92 626L164 540L185 489L173 556L217 632L298 584L372 582L437 654L583 748L628 623L674 608L708 737L840 715L900 604L940 610L910 734L1053 739L1250 624L1358 706L1400 591L1498 724L1672 591V941H0Z"}},{label:"開場の桜",src:"./assets/title/bowl.webp",score:ke,foreground:{src:Ht,box:[-89,-22,428,165],depth:393},stands:[646,572,224,45],mask:k("M729 239L757 257L778 224L801 229L780 261L808 289L889 308L853 338L960 376V540H702L706 396L739 355L757 299Z M265 216H708V234H265Z")},{label:"応援席の裏",src:"./assets/story/locker/cheer.webp",score:Ae,air:[-52,0,872,718],mask:k("M369 0H399L427 68L473 0L536 60L476 28L442 76Q492 102 485 162L455 211L423 209L464 300L438 386L472 421L519 405L584 450L568 540H46L61 426L90 400L52 385L85 340L25 331L80 280L34 264L116 193L208 161L194 135L297 54L353 36L395 69Z")},{label:"関係者通路",src:"./assets/story/locker/tunnel.webp",score:Ye,air:[30,92,814,502],mask:{width:1672,height:941,path:"M156 0H216V374L156 326Z M455 0H552V427H455Z M750 0H808V562H764Z M0 702L201 651L478 769L543 941H0Z M1150 941L1278 705L1446 625L1672 716V941Z"}},{label:"硝子の向こう",src:"./assets/story/locker/shadow.webp",score:Be,air:[330,9,684,527],mask:k("M449 341L468 285L492 276L517 225L502 214L510 185L484 149L530 180L512 137L535 160L538 181L575 241L606 242L594 341Z M413 0H427V342H413Z M644 0H661V342H644Z")},{label:"残された白衣",src:"./assets/story/locker/remains.webp",score:en,air:[102,0,780,541],mask:k("M611 92L651 79L706 103L733 250L707 369L677 389L658 266L626 219Z M51 0H65V420H51Z M105 0H125V394H105Z")},{label:"名医のふり",src:"./assets/story/locker/coat.webp",score:pn,mask:k("M0 282L126 287L154 254L259 207L343 104L395 39L419 89L397 152L438 194L464 183L493 135L528 52Q600 66 543 191L530 209L646 249L613 414L584 420L598 540H0Z")},{label:"夏の花火",src:"./assets/story/interlude/fireworks.webp",score:vn,tint:[1,.54,.16],waterY:530,air:[60,196,1064,295],mask:k("M407 394L867 366L960 388V451L645 458L647 419L408 418Z")},{label:"雪のベンチ",src:"./assets/story/interlude/snow_bench.webp",score:zn,tint:[1,.68,.36],mask:k("M0 271L137 302L215 347L305 434L437 401L367 328L449 324L779 418L777 452L731 540H0Z M228 337L293 305L369 332L441 401L303 434Z")},{label:"伏せた茶碗",src:"./assets/story/interlude/teacup.webp",score:Cn,tint:[1,.43,.16],air:[646,0,608,502],mask:k("M349 0H505L534 34L483 131L627 187L698 364L499 382L452 340L379 309L253 365L107 388L79 335L218 168L363 118L287 42Z M586 374L960 321V540L570 439Z")},{label:"医務室の燭台",src:"./assets/story/rooms/infirmary.webp",score:nt,air:[127,89,833,502],mask:k("M0 252L337 307L337 344L409 358L404 484H0Z M689 82L787 32V434L689 393Z")},{label:"九人の診察",src:"./assets/asset_pack_v3/backgrounds/bg_medical_room.webp",score:pt,air:[135,114,880,478],mask:k("M0 339L127 304L311 354L399 407V540H0Z")},{label:"契約の印刷所",src:"./assets/story/interlude/pennants.webp",score:Vn,tint:[1,.58,.22],air:[127,64,1112,562],mask:k("M0 215L92 242L118 286L263 341L405 358L406 410L350 421L338 540H0Z M628 406L687 341L886 352L960 384V540H622Z M88 0H134L154 94L112 106L70 95Z")},{label:"勝利の配当",src:"./assets/bet/hosts/mimi_win.webp",square:!0,score:vt,mask:{width:560,height:560,path:"M162 14L183 5L239 67L268 80L259 4L295 59L321 64L359 6L394 48L358 34L344 72L368 109L341 156L390 171L340 282L421 449L382 465L293 369L255 234L201 179L250 156Z"}},{label:"惜敗の一枚",src:"./assets/bet/hosts/mimi_ticket.webp",square:!0,score:zt,air:[6,77,690,641],mask:{width:360,height:360,path:"M115 36L175 0L268 31L250 114L210 154L131 131L109 181L74 236L21 204L44 116L109 90Z"}},{label:"全敗の灰",src:"./assets/bet/hosts/mimi_bust.webp",square:!0,score:Ct,air:[92,-48,650,787],tint:[1,.39,.09],mask:{width:560,height:560,path:"M44 229L94 108L177 73L239 55L328 71Q429 98 402 254L334 331L348 344L151 377L99 330L92 280Z M422 315L436 284L481 321L493 424L433 446Z"}}];async function Ut(n){const e=_t.find(o=>new URL(o.src,document.baseURI).href===n.src);return e&&q(e,e.score.paper.kind,n)}const St=1e3/30;function Gt(){const n=document.createElement("canvas");n.className="motion-surface",n.width=U,n.height=x;const e=ee(n);let o=!1,a,s=0,i=0,f=0;function h(){cancelAnimationFrame(f),i=0}function p(){h(),a=void 0,n.remove()}function M(d){a&&((!i||d-i>=St-1)&&(i&&(s=(s+Math.min(100,d-i)/1e3)%a.seconds),i=d,e.draw(a,s)),f=requestAnimationFrame(M))}function l(){h(),a&&!o&&!document.hidden&&(f=requestAnimationFrame(M))}return document.addEventListener("visibilitychange",l),n.addEventListener("webglcontextlost",p),{show(d,t){e.setArt(t),a=t.plate.score,s=0,n.dataset.shot=a.shot,e.draw(a,0),d.appendChild(n),l()},pause(d){o=d,l()},clear:p,dispose(){p(),document.removeEventListener("visibilitychange",l),n.removeEventListener("webglcontextlost",p),e.dispose()}}}export{Gt as createPlayback,Ut as prepareArt};
