import{bH as _,bI as P,bJ as $,bK as T,bL as C,bM as S,bN as U,am as j}from"./index-CDUZavdm.js";const G=`#version 300 es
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
`,V=`#version 300 es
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
`,W=`#version 300 es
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
`,F="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzODQiIGhlaWdodD0iMTY0IiB2aWV3Qm94PSIwIDAgMzg0IDE2NCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9InBhcGVyIiB4Mj0iLjgiIHkyPSIuNiI+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNhYzY3MmQiLz48c3RvcCBvZmZzZXQ9Ii4xOCIgc3RvcC1jb2xvcj0iI2VmYjY2MSIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii41NiIgc3RvcC1jb2xvcj0iI2ZmZTliYSIvPjxzdG9wIG9mZnNldD0iLjk1IiBzdG9wLWNvbG9yPSIjY2Q4YzQ3Ii8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPHBhdHRlcm4gaWQ9ImxhY2UiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxMiIgaGVpZ2h0PSIxMiI+CiAgICAgIDxwYXRoIGQ9Ik0wIDAgMTIgMTJNMTIgMCAwIDEyIiBzdHJva2U9IiM2OTFmMTEiIG9wYWNpdHk9Ii4yOSIgZmlsbD0ibm9uZSIvPgogICAgPC9wYXR0ZXJuPgogICAgPHBhdGggaWQ9ImJhc2UiIGQ9Ik0yIDJIMzAyYTcgNyAwIDAgMCAxNCAwaDY2djY2YTE0IDE0IDAgMCAwIDAgMjh2NjZoLTY2YTcgNyAwIDAgMC0xNCAwSDJWOTZhMTQgMTQgMCAwIDAgMC0yOFoiIC8+CiAgPC9kZWZzPgogIDx1c2UgaHJlZj0iI2Jhc2UiIGZpbGw9InVybCgjcGFwZXIpIiBzdHJva2U9IiM2MDJmMTMiIHN0cm9rZS13aWR0aD0iMiIvPgogIDx1c2UgaHJlZj0iI2Jhc2UiIGZpbGw9InVybCgjbGFjZSkiLz4KICA8ZyBmaWxsPSJub25lIiBzdHJva2U9IiM1NzFlMGMiPgogICAgPHBhdGggZD0iTTE0IDU4VjEzSDI5NlYxNTFIMTRWMTA2QTI1IDI1IDAgMCAwIDE0IDU4Wk0zMjAgMTNIMzcwVjU4QTI1IDI1IDAgMCAwIDM3MCAxMDZWMTUxSDMyMFoiIHN0cm9rZS13aWR0aD0iMyIvPgogICAgPHBhdGggZD0iTTMwOSAxNFYxNTAiIHN0cm9rZS1kYXNoYXJyYXk9IjUgNCIgc3Ryb2tlLXdpZHRoPSIzIi8+CiAgICA8cGF0aCBkPSJNMzAgMTE2SDI3N00zMyA0NkgyNzdNMzQgNDJIMjc3TTMwIDEyMEgyNzciLz4KICAgIDxjaXJjbGUgY3g9IjM0NSIgY3k9IjQ2IiByPSIxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgICA8cGF0aCBkPSJNMzMyIDQySDM0MVYzM0gzNDlWNDJIMzU4VjUwSDM0OVY1OUgzNDFWNTBIMzMyWiIgZmlsbD0iI2FhMjcwYyIvPgogIDwvZz4KICA8ZyBmaWxsPSIjNGIxYzBiIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iWXUgTWluY2hvLHNlcmlmIiBmb250LXdlaWdodD0iOTAwIj4KICAgIDx0ZXh0IHg9IjE1NiIgeT0iMzYiIGZvbnQtc2l6ZT0iMTgiIGxldHRlci1zcGFjaW5nPSI2Ij7lnLDkuIvlpKfnkIPloLQ8L3RleHQ+CiAgICA8dGV4dCB4PSIxNTYiIHk9IjEwMiIgZm9udC1zaXplPSI1MiIgbGV0dGVyLXNwYWNpbmc9IjYiPuizreWNmumHjueQgzwvdGV4dD4KICAgIDx0ZXh0IHg9IjE1MSIgeT0iMTQxIiBmb250LXNpemU9IjE2IiBsZXR0ZXItc3BhY2luZz0iNCI+TsK6IDAgMCA5IDMgMTwvdGV4dD4KICAgIDx0ZXh0IHRyYW5zZm9ybT0idHJhbnNsYXRlKDMzNyAxMDUpIHJvdGF0ZSg5MCkiIGZvbnQtc2l6ZT0iMjQiPuWjuSDlnJM8L3RleHQ+CiAgPC9nPgogIDxjaXJjbGUgY3g9IjI2MyIgY3k9IjEwNyIgcj0iMjYiIHN0cm9rZT0iI2FiMjQwZiIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBhdGggZD0iTTI0MCAxMDlxMTMgNiAyMi0xOHQyMyAxMk0yNDMgMTE4cTM1LTI1IDQwLTEiIHN0cm9rZT0iI2FiMjQwZiIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzIi8+Cjwvc3ZnPgo=",Q="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='60'%20height='35'%20viewBox='0%200%2060%2035'%3e%3cdefs%3e%3clinearGradient%20id='wash'%20x2='1'%20y2='.37'%3e%3cstop%20stop-color='%23bb3d17'/%3e%3cstop%20offset='.45'%20stop-color='%23ee8950'/%3e%3cstop%20offset='1'%20stop-color='%23ffd6ad'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20d='M1%2031Q16%201%2047%203l-3%206%2013-3Q52%2032%201%2031Z'%20fill='url(%23wash)'%20stroke='%23a84221'%20stroke-width='1.3'/%3e%3cpath%20d='M6%2029Q28%2025%2043%2010%2028%2028%206%2029'%20fill='%23fef0d4'/%3e%3c/svg%3e",O=""+new URL("ticketBack-BdN_m8OV.webp",import.meta.url).href;function z(n){const e=new Image;return e.decoding="async",e.src=n,e.decode().then(()=>e)}async function q(n){if(n==="coin")return{front:await z("./assets/surgery_fx/memory/items/coin.webp")};if(n==="ticket"||n==="miss"){const[e,i]=await Promise.all([z(F),z(O)]);return{front:e,back:i,stamp:n==="miss"}}return n==="petal"?{front:await z(Q)}:null}async function J(n,e,i){const[o,t,c]=await Promise.all([i??z(n.src),n.foreground&&z(n.foreground.src),q(e)]);return{plate:n,image:o,foreground:t,paper:c}}function H(n,e){const i=document.createElement("canvas");return i.width=n,i.height=e,i.getContext("2d")}function K(n,e){if(!n)return H(1,1).canvas;const i=H(e,$);return i.scale(e/n.width,$/n.height),i.fill(new Path2D(n.path)),i.canvas}function ee(){const n=new Uint8Array(16384);let e=39931;for(let i=0;i<n.length;i++)e=Math.imul(e,1664525)+1013904223>>>0,n[i]=e>>>24;return n}function X(n,e,i){const o=n.createProgram();if(!o)throw new Error("映写用のプログラムを作れません");try{for(const[f,d]of[[n.VERTEX_SHADER,e],[n.FRAGMENT_SHADER,i]]){const u=n.createShader(f);if(!u)throw new Error("シェーダーを作れません");n.attachShader(o,u),n.deleteShader(u),n.shaderSource(u,d),n.compileShader(u)}if(n.linkProgram(o),!n.getProgramParameter(o,n.LINK_STATUS)){const f=n.getAttachedShaders(o)?.map(d=>n.getShaderInfoLog(d));throw new Error([n.getProgramInfoLog(o),...f??[]].join(" "))}const t=new Map;return{use:()=>n.useProgram(o),loc:f=>(t.has(f)||t.set(f,n.getUniformLocation(o,f)),t.get(f)),dispose:()=>n.deleteProgram(o)}}catch(t){throw n.deleteProgram(o),t}}function ne(n){const e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"low-power"});if(!e)throw new Error("WebGL 2 を利用できません。原画を表示します。");const i=[],o=()=>{for(const t of i.splice(0))t()};try{const t=X(e,G,V);i.push(t.dispose);const c=X(e,B,W);i.push(c.dispose);const f=[];for(let s=0;s<6;s++){const r=e.createTexture();if(!r)throw new Error("画像を展開できません");i.push(()=>e.deleteTexture(r)),f.push(r),e.activeTexture(e.TEXTURE0+s),e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);const a=s===2?e.REPEAT:e.CLAMP_TO_EDGE;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,a),s===2?e.texImage2D(e.TEXTURE_2D,0,e.R8,128,128,0,e.RED,e.UNSIGNED_BYTE,ee()):e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null)}const d=(s,r)=>{e.activeTexture(e.TEXTURE0+s),e.bindTexture(e.TEXTURE_2D,f[s]),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s>=3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),s>=3&&(e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR))};t.use(),e.uniform1i(t.loc("art"),0),e.uniform1i(t.loc("matte"),1),e.uniform1i(t.loc("grain"),2),e.uniform1i(t.loc("front"),4),c.use(),e.uniform1i(c.loc("matte"),1),e.uniform1i(c.loc("stock"),3),e.uniform1i(c.loc("reversePrint"),5);const u=(s,r,a,m)=>{e.uniform4f(t.loc("box"),s,r,a,m),e.drawArrays(e.TRIANGLE_STRIP,0,4)},M=(s,r,a,m,w,y,I=0)=>{if(!(r<.001)){e.uniform1i(t.loc("pass"),s),e.uniform1f(t.loc("gain"),r),e.uniform4f(t.loc("knobs"),m,w,y,I);for(const[L,h,k,x]of a)if(e.uniform4f(t.loc("pin"),L,h,k,x),s===5&&x===0){const v=k*(Math.abs(m)+w+.3);u(L-v,h-k,v*2,k)}else if(s>1&&s<5&&x===0)u(L,h-.35*k,k,.7*k);else{const v=k*(s===5?3:s===1?1.38:1.09);u(L-v,h-v,v*2,v*2)}}};let l,g=n.width,b;return{dispose(){o(),e.getExtension("WEBGL_lose_context")?.loseContext()},setArt(s){l=s.plate,g=U(l),n.width!==g&&(n.width=g),b=s.mounted?{raw:s.image,mounted:s.mounted,original:!1}:void 0,d(0,s.mounted??s.image),d(1,K(l.mask,g)),s.foreground&&d(4,s.foreground),this.setPaper(s.paper);for(const r of[t,c])r.use(),e.uniform2f(r.loc("resolution"),g,$),e.uniform3f(r.loc("tint"),...l.tint??[1,.54,.21]);if(e.uniform4f(c.loc("air"),...l.air??[0,0,g,$]),e.isContextLost()||e.getError()!==e.NO_ERROR)throw new Error("原画を読み込めません")},setPaper(s){if(!s)return;const r=s.front,a=H(r.naturalWidth+16,r.naturalHeight+16);a.drawImage(r,8,8),s.stamp&&(a.translate(187,89),a.rotate(-.12),a.fillStyle="#f8d08f",a.fillRect(-122,-53,244,106),a.strokeStyle=a.fillStyle="#a2260b",a.lineWidth=8,a.strokeRect(-119,-50,238,100),a.textAlign="center",a.font='900 88px "Yu Mincho", serif',a.fillText("外れ",0,32)),d(3,a.canvas),s.back&&d(5,s.back)},draw(s,r,a=!1){b&&b.original!==a&&(d(0,a?b.raw:b.mounted),b.original=a);const m=_(r/s.seconds),w=a?{x:0,y:0,zoom:1}:P(s,m,g);if(e.viewport(0,0,n.width,n.height),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),t.use(),e.uniform3f(t.loc("lens"),w.x,w.y,w.zoom),e.uniform1f(t.loc("phase"),m),e.uniform1i(t.loc("pass"),0),u(0,0,g,$),a)return;e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_COLOR);const{signal:y,light:I,steam:L,paper:h}=s;M(5,L.opacity*T(L,m),L.pins,L.wind,L.spread,L.rise);const k=I.strength*T(I,m);if(M(6,k,I.pins,I.angle,I.cone,I.flicker,I.bloom),k>=.001&&l.stands){const[R,N,Z,E]=l.stands;e.uniform1i(t.loc("pass"),7),e.uniform4f(t.loc("pin"),R,N,Z,E),u(R-2*Z,N-2*E,4*Z,4*E)}if(C(y.kind)||S(h.kind))return;const x={dial:1,rail:2,spark:3,pulse:4,burst:8}[y.kind],v=y.strength*T(y,m);x===8&&e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),M(x,v,y.pins,y.repeats,y.tail,y.spread),x===8&&v>=.001&&l.waterY&&(e.blendFunc(e.ONE,e.ONE_MINUS_SRC_COLOR),e.uniform1i(t.loc("pass"),9),e.uniform1f(t.loc("waterY"),l.waterY),u(0,l.waterY,g,$-l.waterY));const D=h.opacity*T(h,m),Y=D>=.001&&h.count>0;if(!Y&&!l.foreground||(e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),l.foreground&&(e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.uniform1i(t.loc("pass"),10),e.uniform2f(t.loc("plane"),l.foreground.depth,T(s.camera,m)),u(...l.foreground.box)),!Y))return;e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),c.use(),e.uniform3f(c.loc("lens"),w.x,w.y,w.zoom),e.uniform1f(c.loc("phase"),m),e.uniform4f(c.loc("knobs"),h.wind,h.spin,h.depth,s.seconds),e.uniform1f(c.loc("gain"),D),e.uniform1f(c.loc("blur"),h.blur);const A={ticket:0,petal:1,dust:2,snow:3,coin:4,miss:5}[h.kind];e.uniform1i(c.loc("kind"),A),e.drawArraysInstanced(e.TRIANGLES,0,A===4?384:A===2||A===3?6:72,h.count)}}}catch(t){throw o(),t}}const se=1,te="stadium",oe=8,ae={enabled:!0,kind:"ticket",count:42,wind:.68,spin:1.4,depth:.52,opacity:.92,blur:3,keys:[[85,77],[276,100],[462,86],[754,99],[976,70]]},ie={enabled:!0,kind:"dial",pins:[[878,189,116,0]],repeats:3,tail:.37,strength:1.6,spread:1.4,keys:[[160,100],[366,57],[520,98],[680,64],[856,99]]},re={enabled:!0,pins:[[314,76,112,-48],[603,157,126,0],[698,55,95,4],[1225,145,158,0]],wind:.48,spread:.84,rise:3,opacity:.57,keys:[[125,99],[400,72],[680,100],[864,78]]},ce={enabled:!0,pins:[[478,42,354,29],[1166,43,342,145],[60,168,124,82]],angle:12,cone:.24,flicker:.32,strength:1.38,bloom:1.12,keys:[[68,61],[265,100],[491,53],[710,98],[930,38]]},le={enabled:!0,zoom:3.2,panX:-6,panY:1,focusX:801,focusY:302,keys:[[120,0],[342,44],[564,100],[790,46]]},pe={version:se,shot:te,seconds:oe,paper:ae,signal:ie,steam:re,light:ce,camera:le},de=1,ue="title",fe=14,me={enabled:!0,kind:"petal",count:33,wind:.68,spin:.69,depth:.93,opacity:.93,blur:3.6,keys:[[0,83],[268,100],[532,79],[846,96]]},he={enabled:!0,kind:"dial",pins:[[660,465,69,0]],repeats:3,tail:.35,strength:1.21,spread:1.3,keys:[[15,37],[235,94],[423,46],[594,93],[725,52],[893,98]]},ge={enabled:!0,pins:[[397,424,114,0],[549,399,105,0],[874,433,99,0]],wind:.58,spread:.71,rise:5,opacity:.58,keys:[[52,77],[281,100],[460,69],[688,91],[820,83]]},be={enabled:!0,pins:[[467,392,272,32],[825,390,292,149],[132,425,128,10],[1234,390,98,90]],angle:9,cone:.18,flicker:.31,strength:1.36,bloom:1.22,keys:[[33,53],[172,97],[347,57],[565,90],[790,49],[960,88]]},Le={enabled:!0,zoom:1.6,panX:3,panY:-1,focusX:793,focusY:447,keys:[[0,0],[498,100]]},ke={version:de,shot:ue,seconds:fe,paper:me,signal:he,steam:ge,light:be,camera:Le},ye=1,ve="cheer",we=10,Ie={enabled:!0,kind:"ticket",count:27,wind:.76,spin:.78,depth:.24,opacity:.8,blur:1.6,keys:[[0,98],[482,73],[674,99],[847,71]]},xe={enabled:!0,kind:"spark",pins:[[1160,486,155,90]],repeats:2,tail:.24,strength:.88,spread:1.45,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},$e={enabled:!0,pins:[[237,290,218,-42]],wind:.49,spread:1.16,rise:2,opacity:.29,keys:[[80,98],[360,14],[756,95]]},Me={enabled:!0,pins:[[88,65,388,31],[1082,102,275,92],[1115,196,115,104],[1173,496,214,157]],angle:7,cone:.26,flicker:.45,strength:1.27,bloom:.92,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},ze={enabled:!0,zoom:3.9,panX:-4,panY:0,focusX:536,focusY:0,keys:[[0,0],[546,100],[852,27]]},Te={version:ye,shot:ve,seconds:we,paper:Ie,signal:xe,steam:$e,light:Me,camera:ze},Ae=1,Ze="tunnel",Ee=10,He={enabled:!0,kind:"dust",count:84,wind:.55,spin:0,depth:.8,opacity:.66,blur:5,keys:[[0,55],[280,100],[490,42],[730,87]]},De={enabled:!0,kind:"spark",pins:[[915,148,262,90]],repeats:2,tail:.26,strength:1.2,spread:1.6,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Ye={enabled:!0,pins:[[832,83,278,112]],wind:-.29,spread:1.25,rise:2,opacity:.14,keys:[[80,98],[360,14],[756,95]]},Re={enabled:!0,pins:[[79,109,730,28],[281,156,639,30],[878,91,320,89]],angle:3,cone:.24,flicker:.77,strength:1.02,bloom:.47,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},Ne={enabled:!0,zoom:5.5,panX:-9,panY:2,focusX:899,focusY:257,keys:[[0,0],[435,100],[750,40]]},Xe={version:Ae,shot:Ze,seconds:Ee,paper:He,signal:De,steam:Ye,light:Re,camera:Ne},_e=1,Pe="shadow",Ce=9,Se={enabled:!0,kind:"dust",count:41,wind:-.16,spin:0,depth:.72,opacity:.38,blur:5,keys:[[0,55],[280,100],[490,42],[730,87]]},Ue={enabled:!0,kind:"spark",pins:[[773,645,151,-12]],repeats:2,tail:.28,strength:1.48,spread:1.85,keys:[[0,17],[225,96],[484,0],[718,87],[928,0]]},je={enabled:!0,pins:[[633,394,288,20],[828,332,252,8]],wind:-.25,spread:.96,rise:2,opacity:.22,keys:[[80,98],[360,14],[756,95]]},Ge={enabled:!0,pins:[[303,62,192,88],[668,202,438,113],[783,233,307,96]],angle:5,cone:.45,flicker:.81,strength:1.32,bloom:.9,keys:[[0,38],[190,98],[330,61],[390,72],[544,35],[812,87]]},Ve={enabled:!0,zoom:3.8,panX:3,panY:1,focusX:709,focusY:293,keys:[[0,0],[435,100],[750,40]]},Be={version:_e,shot:Pe,seconds:Ce,paper:Se,signal:Ue,steam:je,light:Ge,camera:Ve},We=1,Fe="remains",Qe=12,Oe={enabled:!0,kind:"dust",count:73,wind:.48,spin:0,depth:.95,opacity:.75,blur:4.1,keys:[[0,55],[280,100],[490,42],[730,87]]},qe={enabled:!0,kind:"spark",pins:[[700,399,116,-7]],repeats:2,tail:.34,strength:1.3,spread:1.58,keys:[[0,20],[250,99],[483,0],[753,85]]},Je={enabled:!0,pins:[[273,172,273,125]],wind:-.29,spread:1.13,rise:2,opacity:.21,keys:[[80,98],[360,14],[756,95]]},Ke={enabled:!0,pins:[[215,72,723,37],[376,24,211,83],[863,443,66,20]],angle:4,cone:.29,flicker:.42,strength:1.43,bloom:.93,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},en={enabled:!0,zoom:5.8,panX:-4,panY:-2,focusX:745,focusY:356,keys:[[0,0],[435,100],[750,40]]},nn={version:We,shot:Fe,seconds:Qe,paper:Oe,signal:qe,steam:Je,light:Ke,camera:en},sn=1,tn="coat",on=10,an={enabled:!0,kind:"dust",count:88,wind:.58,spin:0,depth:.93,opacity:.77,blur:4.3,keys:[[0,55],[280,100],[490,42],[730,87]]},rn={enabled:!0,kind:"spark",pins:[[813,75,41,90],[571,133,39,93]],repeats:2,tail:.41,strength:1.89,spread:2,keys:[[0,8],[203,97],[412,0],[663,85],[792,90],[915,0]]},cn={enabled:!0,pins:[[178,158,218,111]],wind:-.38,spread:1.03,rise:2,opacity:.18,keys:[[80,98],[360,14],[756,95]]},ln={enabled:!0,pins:[[1199,84,474,159],[1205,568,241,-177],[323,60,209,87],[210,171,362,19]],angle:3,cone:.21,flicker:.41,strength:1.43,bloom:1.28,keys:[[0,59],[141,99],[483,53],[702,99],[911,59]]},pn={enabled:!0,zoom:3.1,panX:3,panY:0,focusX:643,focusY:70,keys:[[0,0],[435,100],[750,40]]},dn={version:sn,shot:tn,seconds:on,paper:an,signal:rn,steam:cn,light:ln,camera:pn},un=1,fn="summer",mn=9,hn={enabled:!0,kind:"dust",count:54,wind:.39,spin:0,depth:.86,opacity:.48,blur:3.2,keys:[[0,55],[280,100],[490,42],[730,87]]},gn={enabled:!0,kind:"burst",pins:[[463,132,212,0]],repeats:2,tail:.37,strength:1.66,spread:1.43,keys:[[0,97],[348,88],[516,100],[780,84]]},bn={enabled:!0,pins:[[85,297,198,0],[27,311,148,0]],wind:-.34,spread:1.06,rise:2,opacity:.46,keys:[[80,98],[360,14],[756,95]]},Ln={enabled:!0,pins:[[1130,127,192,100],[787,257,145,96],[568,327,112,96],[128,233,218,-34]],angle:3,cone:.31,flicker:.52,strength:1.31,bloom:1.17,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},kn={enabled:!0,zoom:1.5,panX:0,panY:0,focusX:451,focusY:191,keys:[[6,0],[540,100]]},yn={version:un,shot:fn,seconds:mn,paper:hn,signal:gn,steam:bn,light:Ln,camera:kn},vn=1,wn="winter",In=11,xn={enabled:!0,kind:"snow",count:96,wind:-.78,spin:0,depth:1,opacity:1,blur:3.9,keys:[[0,87],[348,100],[641,84],[888,99]]},$n={enabled:!0,kind:"spark",pins:[[642,480,157,85]],repeats:2,tail:.53,strength:.97,spread:1.9,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Mn={enabled:!0,pins:[[400,412,159,0],[440,433,120,8]],wind:-.11,spread:.58,rise:4,opacity:.76,keys:[[52,82],[247,56],[489,96],[802,69]]},zn={enabled:!0,pins:[[480,85,281,105],[109,22,177,90],[778,52,259,124],[1192,99,178,135]],angle:2,cone:.35,flicker:.38,strength:1.04,bloom:1.03,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},Tn={enabled:!0,zoom:1.9,panX:1,panY:3,focusX:405,focusY:465,keys:[[0,0],[611,100]]},An={version:vn,shot:wn,seconds:In,paper:xn,signal:$n,steam:Mn,light:zn,camera:Tn},Zn=1,En="debt",Hn=11,Dn={enabled:!0,kind:"dust",count:68,wind:-.67,spin:0,depth:.75,opacity:.69,blur:3.7,keys:[[0,55],[280,100],[490,42],[730,87]]},Yn={enabled:!0,kind:"spark",pins:[[602,465,133,72]],repeats:2,tail:.37,strength:1.33,spread:2,keys:[[0,0],[134,85],[456,14],[782,97]]},Rn={enabled:!0,pins:[[1245,34,441,-131]],wind:.27,spread:1.32,rise:2,opacity:.18,keys:[[80,98],[360,14],[756,95]]},Nn={enabled:!0,pins:[[1161,43,737,143],[72,58,192,86],[1011,250,124,155]],angle:4,cone:.22,flicker:.49,strength:1.39,bloom:.97,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},Xn={enabled:!0,zoom:2.1,panX:2,panY:-2,focusX:451,focusY:399,keys:[[0,0],[435,100],[750,40]]},_n={version:Zn,shot:En,seconds:Hn,paper:Dn,signal:Yn,steam:Rn,light:Nn,camera:Xn},Pn=1,Cn="pennants",Sn=13,Un={enabled:!0,kind:"dust",count:68,wind:.23,spin:0,depth:.85,opacity:.63,blur:3.3,keys:[[0,46],[325,83],[650,54],[839,94]]},jn={enabled:!1,kind:"spark",pins:[[149,131,70,90]],repeats:1,tail:.32,strength:.68,spread:.76,keys:[[0,0]]},Gn={enabled:!1,pins:[[196,576,96,0]],wind:-.4,spread:.5,rise:2,opacity:.14,keys:[[0,0]]},Vn={enabled:!0,pins:[[149,131,212,93],[1077,296,226,90],[1229,266,80,88],[804,547,163,87]],angle:8,cone:.52,flicker:.36,strength:1.22,bloom:1.08,keys:[[22,82],[213,54],[360,100],[387,87],[580,48],[743,96],[926,57]]},Bn={enabled:!0,zoom:1.8,panX:3,panY:1,focusX:936,focusY:284,keys:[[0,0],[470,100],[800,24]]},Wn={version:Pn,shot:Cn,seconds:Sn,paper:Un,signal:jn,steam:Gn,light:Vn,camera:Bn},Fn=1,Qn="jacket",On=8,qn={enabled:!0,kind:"dust",count:76,wind:.33,spin:0,depth:.65,opacity:.73,blur:3.4,keys:[[0,62],[246,91],[480,49],[747,68],[847,54]]},Jn={enabled:!0,kind:"spark",pins:[[301,437,118,-22]],repeats:2,tail:.45,strength:.72,spread:1.2,keys:[[24,98],[203,11],[485,34],[724,21],[897,27]]},Kn={enabled:!1,pins:[[305,443,116,0]],wind:-.4,spread:.53,rise:3,opacity:.25,keys:[[0,100],[500,50]]},es={enabled:!0,pins:[[305,442,581,-24],[69,161,139,86],[1256,287,132,90]],angle:3,cone:.35,flicker:.35,strength:1.05,bloom:.89,keys:[[26,98],[124,51],[278,73],[497,46],[755,75],[901,58]]},ns={enabled:!0,zoom:1.3,panX:-2,panY:0,focusX:738,focusY:125,keys:[[0,0],[409,100],[745,38]]},ss={version:Fn,shot:Qn,seconds:On,paper:qn,signal:Jn,steam:Kn,light:es,camera:ns},ts=1,os="stretcher",as=14,is={enabled:!0,kind:"dust",count:31,wind:.18,spin:0,depth:.7,opacity:.44,blur:3.7,keys:[[0,65],[320,91],[510,50],[788,78]]},rs={enabled:!1,kind:"spark",pins:[[712,142,52,85]],repeats:2,tail:.42,strength:.68,spread:1.52,keys:[[0,50],[500,100]]},cs={enabled:!1,pins:[[531,126,88,0]],wind:-.4,spread:.53,rise:3,opacity:.25,keys:[[0,100],[500,50]]},ls={enabled:!0,pins:[[531,126,286,94],[712,142,52,85],[942,148,64,90]],angle:2,cone:.34,flicker:.26,strength:1.08,bloom:.88,keys:[[0,91],[302,53],[483,84],[750,57],[883,79]]},ps={enabled:!0,zoom:1.1,panX:1,panY:-1,focusX:597,focusY:374,keys:[[0,0],[488,100],[756,53]]},ds={version:ts,shot:os,seconds:as,paper:is,signal:rs,steam:cs,light:ls,camera:ps},us=1,fs="dugout",ms=11,hs={enabled:!0,kind:"dust",count:36,wind:-.13,spin:0,depth:.69,opacity:.68,blur:3.7,keys:[[0,75],[331,98],[705,57]]},gs={enabled:!1,kind:"spark",pins:[[1247,521,222,-123]],repeats:2,tail:.32,strength:.57,spread:.82,keys:[[20,84],[180,12],[540,61],[839,19]]},bs={enabled:!1,pins:[[640,432,118,0]],wind:.15,spread:.57,rise:3,opacity:.28,keys:[[0,93],[305,53],[565,81],[827,62]]},Ls={enabled:!0,pins:[[1247,521,222,-123],[410,106,85,91],[163,68,67,90],[658,201,87,91],[33,111,93,30]],angle:1,cone:.51,flicker:.3,strength:.72,bloom:.69,keys:[[23,77],[310,57],[449,89],[672,73],[852,93]]},ks={enabled:!1,zoom:0,panX:0,panY:0,focusX:640,focusY:360,keys:[[0,0],[552,100]]},ys={version:us,shot:fs,seconds:ms,paper:hs,signal:gs,steam:bs,light:Ls,camera:ks},vs=1,ws="red-cap",Is=9,xs={enabled:!0,kind:"dust",count:34,wind:-.18,spin:0,depth:.69,opacity:.54,blur:3.7,keys:[[0,75],[331,98],[705,57]]},$s={enabled:!1,kind:"spark",pins:[[123,125,269,47]],repeats:2,tail:.32,strength:.57,spread:.82,keys:[[20,84],[180,12],[540,61],[839,19]]},Ms={enabled:!0,pins:[[712,350,139,0]],wind:.2,spread:.47,rise:3,opacity:.29,keys:[[0,93],[305,53],[565,81],[827,62]]},zs={enabled:!0,pins:[[123,125,269,47],[644,268,118,84],[924,207,156,102],[798,306,107,105]],angle:3,cone:.44,flicker:.3,strength:.79,bloom:.69,keys:[[0,91],[173,56],[363,78],[493,48],[742,81],[839,69]]},Ts={enabled:!1,zoom:0,panX:0,panY:0,focusX:640,focusY:360,keys:[[0,0],[552,100]]},As={version:vs,shot:ws,seconds:Is,paper:xs,signal:$s,steam:Ms,light:zs,camera:Ts},Zs=1,Es="faces",Hs=8,Ds={enabled:!0,kind:"dust",count:74,wind:.19,spin:0,depth:.69,opacity:.81,blur:3.7,keys:[[0,75],[331,98],[705,57]]},Ys={enabled:!0,kind:"spark",pins:[[632,389,96,-90]],repeats:2,tail:.32,strength:.57,spread:.82,keys:[[20,84],[180,12],[540,61],[839,19]]},Rs={enabled:!1,pins:[[640,432,118,0]],wind:.15,spread:.57,rise:3,opacity:.28,keys:[[0,93],[305,53],[565,81],[827,62]]},Ns={enabled:!0,pins:[[631,388,592,-93],[62,309,243,-9],[1222,313,231,-173],[130,418,129,0],[1149,422,111,180]],angle:6,cone:.98,flicker:.32,strength:1.08,bloom:.84,keys:[[14,97],[157,59],[303,75],[505,82],[684,55],[819,81],[927,64]]},Xs={enabled:!1,zoom:0,panX:0,panY:0,focusX:640,focusY:360,keys:[[0,0],[552,100]]},_s={version:Zs,shot:Es,seconds:Hs,paper:Ds,signal:Ys,steam:Rs,light:Ns,camera:Xs},Ps=1,Cs="name-plate",Ss=12,Us={enabled:!0,kind:"dust",count:63,wind:.28,spin:0,depth:.69,opacity:.78,blur:3.7,keys:[[0,75],[331,98],[705,57]]},js={enabled:!1,kind:"spark",pins:[[352,474,154,-13]],repeats:2,tail:.32,strength:.57,spread:.82,keys:[[20,84],[180,12],[540,61],[839,19]]},Gs={enabled:!1,pins:[[640,432,118,0]],wind:.15,spread:.57,rise:3,opacity:.28,keys:[[0,93],[305,53],[565,81],[827,62]]},Vs={enabled:!0,pins:[[352,474,154,-13],[113,53,742,31],[381,21,98,95]],angle:1,cone:.34,flicker:.1,strength:.81,bloom:.74,keys:[[18,100],[120,53],[468,72],[734,47],[922,69]]},Bs={enabled:!1,zoom:0,panX:0,panY:0,focusX:640,focusY:360,keys:[[0,0],[552,100]]},Ws={version:Ps,shot:Cs,seconds:Ss,paper:Us,signal:js,steam:Gs,light:Vs,camera:Bs},Fs=1,Qs="tea",Os=10,qs={enabled:!0,kind:"dust",count:36,wind:.2,spin:0,depth:.69,opacity:.48,blur:3.7,keys:[[0,75],[331,98],[705,57]]},Js={enabled:!1,kind:"spark",pins:[[408,94,131,85]],repeats:2,tail:.32,strength:.57,spread:.82,keys:[[20,84],[180,12],[540,61],[839,19]]},Ks={enabled:!0,pins:[[987,528,151,1],[1116,528,137,5]],wind:-.17,spread:.43,rise:3,opacity:.34,keys:[[0,93],[305,53],[565,81],[827,62]]},et={enabled:!0,pins:[[408,94,131,85],[491,116,93,11],[67,309,110,56],[1108,518,94,-60],[985,516,90,-66]],angle:3,cone:.32,flicker:.29,strength:.7,bloom:.6,keys:[[0,91],[173,56],[363,78],[493,48],[742,81],[839,69]]},nt={enabled:!1,zoom:0,panX:0,panY:0,focusX:640,focusY:360,keys:[[0,0],[552,100]]},st={version:Fs,shot:Qs,seconds:Os,paper:qs,signal:Js,steam:Ks,light:et,camera:nt},tt=1,ot="caramel",at=9,it={enabled:!0,kind:"dust",count:16,wind:-.13,spin:0,depth:.69,opacity:.34,blur:3.7,keys:[[0,75],[331,98],[705,57]]},rt={enabled:!1,kind:"spark",pins:[[1008,71,351,122]],repeats:2,tail:.32,strength:.57,spread:.82,keys:[[20,84],[180,12],[540,61],[839,19]]},ct={enabled:!0,pins:[[120,614,288,-7],[179,622,205,3],[1132,610,338,-7],[1068,623,190,7]],wind:-.11,spread:.73,rise:3,opacity:.38,keys:[[0,93],[305,53],[565,81],[827,62]]},lt={enabled:!0,pins:[[1008,71,351,122],[921,24,215,109],[415,39,95,108],[680,345,119,96]],angle:3,cone:.44,flicker:.3,strength:.97,bloom:.82,keys:[[0,91],[173,56],[363,78],[493,48],[742,81],[839,69]]},pt={enabled:!0,zoom:1.3,panX:0,panY:0,focusX:496,focusY:214,keys:[[0,0],[552,100]]},dt={version:tt,shot:ot,seconds:at,paper:it,signal:rt,steam:ct,light:lt,camera:pt},ut=1,ft="carapace",mt=10,ht={enabled:!0,kind:"dust",count:24,wind:.12,spin:0,depth:.69,opacity:.47,blur:3.7,keys:[[0,75],[331,98],[705,57]]},gt={enabled:!1,kind:"spark",pins:[[432,62,352,60]],repeats:2,tail:.32,strength:.57,spread:.82,keys:[[20,84],[180,12],[540,61],[839,19]]},bt={enabled:!0,pins:[[219,695,187,-6],[412,650,241,-7],[960,644,283,9],[1148,700,168,-4]],wind:-.06,spread:.71,rise:3,opacity:.43,keys:[[0,93],[305,53],[565,81],[827,62]]},Lt={enabled:!0,pins:[[432,62,352,60],[953,68,370,122],[624,192,94,96],[958,657,105,-74]],angle:3,cone:.44,flicker:.3,strength:.91,bloom:.76,keys:[[0,91],[173,56],[363,78],[493,48],[742,81],[839,69]]},kt={enabled:!0,zoom:1.7,panX:0,panY:0,focusX:604,focusY:131,keys:[[0,0],[552,100]]},yt={version:ut,shot:ft,seconds:mt,paper:ht,signal:gt,steam:bt,light:Lt,camera:kt},vt=1,wt="clinic",It=12,xt={enabled:!0,kind:"dust",count:58,wind:.32,spin:0,depth:.79,opacity:.49,blur:3.9,keys:[[0,55],[280,100],[490,42],[730,87]]},$t={enabled:!0,kind:"spark",pins:[[766,411,139,90]],repeats:2,tail:.42,strength:.81,spread:1.79,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Mt={enabled:!0,pins:[[1174,416,110,0],[1213,359,93,0],[1262,311,116,0]],wind:-.4,spread:.53,rise:3,opacity:.25,keys:[[80,98],[360,14],[756,95]]},zt={enabled:!0,pins:[[1174,413,125,90],[1213,361,143,89],[1261,317,132,76],[312,167,342,108],[761,137,101,90]],angle:3,cone:.27,flicker:.72,strength:1.34,bloom:1.05,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},Tt={enabled:!0,zoom:1.1,panX:-2,panY:0,focusX:721,focusY:288,keys:[[0,0],[435,100],[750,40]]},At={version:vt,shot:wt,seconds:It,paper:xt,signal:$t,steam:Mt,light:zt,camera:Tt},Zt=1,Et="medical",Ht=14,Dt={enabled:!0,kind:"dust",count:74,wind:.47,spin:0,depth:.92,opacity:.68,blur:4,keys:[[0,55],[280,100],[490,42],[730,87]]},Yt={enabled:!0,kind:"dial",pins:[[557,128,32,0]],repeats:3,tail:.31,strength:1.14,spread:1.4,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Rt={enabled:!0,pins:[[354,397,144,0]],wind:-.36,spread:.67,rise:3,opacity:.32,keys:[[80,98],[360,14],[756,95]]},Nt={enabled:!0,pins:[[228,252,297,74],[559,158,615,74],[679,162,418,72],[746,49,197,90],[898,46,189,76]],angle:4,cone:.29,flicker:.47,strength:1.34,bloom:.9,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},Xt={enabled:!0,zoom:1.5,panX:-2,panY:0,focusX:515,focusY:285,keys:[[0,0],[435,100],[750,40]]},_t={version:Zt,shot:Et,seconds:Ht,paper:Dt,signal:Yt,steam:Rt,light:Nt,camera:Xt},Pt=1,Ct="jackpot",St=5.5,Ut={enabled:!0,kind:"coin",count:18,wind:.72,spin:1.05,depth:.91,opacity:.99,blur:1.5,keys:[[0,77],[184,98],[390,94],[792,100]]},jt={enabled:!0,kind:"spark",pins:[[227,435,55,-28],[539,218,55,-41]],repeats:3,tail:.41,strength:1.86,spread:1.97,keys:[[0,61],[210,100],[450,27],[850,98]]},Gt={enabled:!0,pins:[[59,668,172,-9],[204,699,156,8]],wind:-.16,spread:1.36,rise:2,opacity:.57,keys:[[0,0],[210,100],[396,31],[758,91]]},Vt={enabled:!0,pins:[[98,72,317,41],[685,46,284,126],[143,689,356,-60]],angle:14,cone:.24,flicker:.36,strength:1.42,bloom:1.35,keys:[[0,80],[239,95],[523,43],[770,84],[952,61]]},Bt={enabled:!0,zoom:3.6,panX:3,panY:1,focusX:405,focusY:212,keys:[[0,0],[208,79],[581,99],[872,18]]},Wt={version:Pt,shot:Ct,seconds:St,paper:Ut,signal:jt,steam:Gt,light:Vt,camera:Bt},Ft=1,Qt="closegame",Ot=7,qt={enabled:!0,kind:"dust",count:56,wind:-.64,spin:0,depth:.89,opacity:.64,blur:3.1,keys:[[0,55],[280,100],[490,42],[730,87]]},Jt={enabled:!0,kind:"spark",pins:[[111,514,129,-18]],repeats:2,tail:.26,strength:1.38,spread:1.57,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},Kt={enabled:!0,pins:[[561,602,183,0]],wind:.27,spread:.77,rise:3,opacity:.35,keys:[[80,98],[360,14],[756,95]]},e0={enabled:!0,pins:[[88,22,198,98],[641,100,258,112],[532,168,142,76],[128,622,204,-81]],angle:3,cone:.25,flicker:.6,strength:1.28,bloom:1.2,keys:[[10,90],[244,56],[445,96],[597,60],[712,100],[882,50]]},n0={enabled:!0,zoom:3.6,panX:1,panY:2,focusX:194,focusY:509,keys:[[0,0],[435,100],[750,40]]},s0={version:Ft,shot:Qt,seconds:Ot,paper:qt,signal:Jt,steam:Kt,light:e0,camera:n0},t0=1,o0="ashes",a0=8,i0={enabled:!0,kind:"miss",count:27,wind:.38,spin:.37,depth:.42,opacity:.92,blur:1.3,keys:[[0,80],[280,100],[490,78],[730,96]]},r0={enabled:!0,kind:"spark",pins:[[545,314,59,-15]],repeats:3,tail:.36,strength:1.23,spread:1.98,keys:[[40,42],[230,100],[410,30],[674,84],[925,35]]},c0={enabled:!0,pins:[[589,283,218,0],[595,297,146,0]],wind:.24,spread:.72,rise:3,opacity:.67,keys:[[0,76],[180,100],[490,54],[717,88]]},l0={enabled:!0,pins:[[582,290,193,-65],[595,302,141,-110],[72,242,227,-57]],angle:9,cone:.39,flicker:.79,strength:1.37,bloom:1.54,keys:[[0,59],[223,100],[391,41],[563,95],[667,78],[865,88]]},p0={enabled:!0,zoom:1.2,panX:0,panY:0,focusX:555,focusY:287,keys:[[0,0],[435,100],[750,40]]},d0={version:t0,shot:o0,seconds:a0,paper:i0,signal:r0,steam:c0,light:l0,camera:p0},u0=""+new URL("sakura-NDA3D8cf.webp",import.meta.url).href,p=n=>({width:960,height:540,path:n}),f0=[{label:"賭博球場",src:"./assets/story/locker/stadium.webp",score:pe,stands:[844,407,327,67],mask:{width:1672,height:941,path:"M0 0H462L267 68L204 139V374L76 438L0 564Z M0 585L92 626L164 540L185 489L173 556L217 632L298 584L372 582L437 654L583 748L628 623L674 608L708 737L840 715L900 604L940 610L910 734L1053 739L1250 624L1358 706L1400 591L1498 724L1672 591V941H0Z"}},{label:"開場の桜",src:"./assets/title/bowl.webp",score:ke,foreground:{src:u0,box:[-89,-22,428,165],depth:393},stands:[646,572,224,45],mask:p("M729 239L757 257L778 224L801 229L780 261L808 289L889 308L853 338L960 376V540H702L706 396L739 355L757 299Z M265 216H708V234H265Z")},{label:"応援席の裏",src:"./assets/story/locker/cheer.webp",score:Te,air:[-52,0,872,718],mask:p("M369 0H399L427 68L473 0L536 60L476 28L442 76Q492 102 485 162L455 211L423 209L464 300L438 386L472 421L519 405L584 450L568 540H46L61 426L90 400L52 385L85 340L25 331L80 280L34 264L116 193L208 161L194 135L297 54L353 36L395 69Z")},{label:"関係者通路",src:"./assets/story/locker/tunnel.webp",score:Xe,air:[30,92,814,502],mask:{width:1672,height:941,path:"M156 0H216V374L156 326Z M455 0H552V427H455Z M750 0H808V562H764Z M0 702L201 651L478 769L543 941H0Z M1150 941L1278 705L1446 625L1672 716V941Z"}},{label:"硝子の向こう",src:"./assets/story/locker/shadow.webp",score:Be,air:[330,9,684,527],mask:p("M449 341L468 285L492 276L517 225L502 214L510 185L484 149L530 180L512 137L535 160L538 181L575 241L606 242L594 341Z M413 0H427V342H413Z M644 0H661V342H644Z")},{label:"残された白衣",src:"./assets/story/locker/remains.webp",score:nn,air:[102,0,780,541],mask:p("M611 92L651 79L706 103L733 250L707 369L677 389L658 266L626 219Z M51 0H65V420H51Z M105 0H125V394H105Z")},{label:"名医のふり",src:"./assets/story/locker/coat.webp",score:dn,mask:p("M0 282L126 287L154 254L259 207L343 104L395 39L419 89L397 152L438 194L464 183L493 135L528 52Q600 66 543 191L530 209L646 249L613 414L584 420L598 540H0Z")},{label:"夏の花火",src:"./assets/story/interlude/fireworks.webp",score:yn,tint:[1,.54,.16],waterY:530,air:[60,196,1064,295],mask:p("M407 394L867 366L960 388V451L645 458L647 419L408 418Z")},{label:"雪のベンチ",src:"./assets/story/interlude/snow_bench.webp",score:An,tint:[1,.68,.36],mask:p("M0 271L137 302L215 347L305 434L437 401L367 328L449 324L779 418L777 452L731 540H0Z M228 337L293 305L369 332L441 401L303 434Z")},{label:"伏せた茶碗",src:"./assets/story/interlude/teacup.webp",score:_n,tint:[1,.43,.16],air:[646,0,608,502],mask:p("M349 0H505L534 34L483 131L627 187L698 364L499 382L452 340L379 309L253 365L107 388L79 335L218 168L363 118L287 42Z M586 374L960 321V540L570 439Z")},{label:"袖のスイッチ",src:"./assets/story/interlude/projected_jacket.webp",score:ss,tint:[1,.71,.37],air:[302,232,543,329],mask:p("M0 308L138 315Q156 285 179 311L233 307V353L221 418L293 440L315 540H0Z")},{label:"担架の夜",src:"./assets/story/interlude/stretcher_night.webp",score:ds,tint:[1,.64,.32],air:[310,128,444,282],mask:p("M0 303L337 262L360 237L409 225L464 237L497 273L539 269L573 279L724 247L960 270V540H0Z M0 288L465 231L581 224L582 230L464 236L0 296Z")},{label:"夜の包帯",src:"./assets/story/wish/igarashi_4/bench.webp",score:ys,air:[81,31,833,409],tint:[1,.72,.38],mask:{width:1672,height:941,path:"M233 848L249 499L200 426L195 267L121 282L125 250L196 231L222 197L270 199L296 111Q283 24 356 40L410 71L412 147L528 116L542 143L390 198L473 213L500 311L430 629L414 783Z M866 0H1329L1572 249L1516 560L1559 941H543L682 645L827 665L717 408L643 377L702 234L829 310L817 444L935 430L983 221L925 142L967 116Z"}},{label:"赤い帽子と焼き芋",src:"./assets/story/cosmo/cosmo_crowd.webp",score:As,air:[589,74,630,381],tint:[1,.74,.42],mask:p("M0 391L143 257L203 239L183 102L275 0H400Q500 46 488 141L439 155L414 220L423 260L368 268L365 303L431 347L477 512V540H0Z M458 389L478 335L505 265L575 248L585 331L618 393L602 494L655 540H465Z")},{label:"空に並ぶ九人",src:"./assets/story/cosmo/cosmo_faces.webp",score:_s,tint:[1,.71,.4],air:[97,224,1114,180],mask:p("M0 0H960V178L856 221L744 182L559 222L397 215L188 203L95 223L0 184Z M0 413H119L143 326H167L182 378L215 389L233 329H262L281 376L310 381L328 331H354L378 379L406 380L417 329H445L471 382L494 383L509 331H537L564 386L589 378L598 329H627L650 385L685 374L698 332H725L757 383L788 375L793 331H821L837 376L861 382L875 331H905L924 387H960V540H0Z")},{label:"二人分の湯呑み",src:"./assets/story/cosmo/bench_clock.webp",score:st,tint:[1,.79,.53],air:[309,29,320,352],mask:p("M0 0H205L241 89L343 186L309 299L330 540H0Z M434 0L497 32L542 0L641 52L588 210L553 260L453 207L374 182L485 59Z")},{label:"空いた椅子の名札",src:"./assets/story/cosmo/name_plate.webp",score:Ws,tint:[1,.8,.55],air:[9,20,660,384],mask:p("M0 15L133 73L188 222L442 214L500 230L515 258L463 266L449 245L184 264L189 338H0Z M440 0H960V540H615L502 394L381 351L394 303L467 300L533 337L565 251L493 192L454 79Z M267 333H333L341 367H277Z")},{label:"九番、湯煎中",src:"./assets/forms/miyazaki_pudding_scene_v3.webp",score:dt,tint:[1,.71,.38],air:[83,60,869,494],mask:p("M139 540L172 362L171 290L214 232L277 223L313 250L381 232L309 170L286 60L333 0H488L521 89L548 168L491 219L643 238L733 294L795 540Z")},{label:"装甲カラメル",src:"./assets/forms/miyazaki_armored_pudding_scene_v3.webp",score:yt,tint:[1,.67,.33],air:[244,34,867,524],mask:p("M389 509L400 327L357 301L396 121L416 96L427 19H480L514 89L595 130L578 275L538 320L572 509L515 533H423Z")},{label:"医務室の燭台",src:"./assets/story/rooms/infirmary.webp",score:At,air:[127,89,833,502],mask:p("M0 252L337 307L337 344L409 358L404 484H0Z M689 82L787 32V434L689 393Z")},{label:"九人の診察",src:"./assets/asset_pack_v3/backgrounds/bg_medical_room.webp",score:_t,air:[135,114,880,478],mask:p("M0 339L127 304L311 354L399 407V540H0Z")},{label:"契約の印刷所",src:"./assets/story/interlude/pennants.webp",score:Wn,tint:[1,.58,.22],air:[127,64,1112,562],mask:p("M0 215L92 242L118 286L263 341L405 358L406 410L350 421L338 540H0Z M628 406L687 341L886 352L960 384V540H622Z M88 0H134L154 94L112 106L70 95Z")},{label:"勝利の配当",src:"./assets/bet/hosts/mimi_win.webp",square:!0,score:Wt,mask:{width:560,height:560,path:"M162 14L183 5L239 67L268 80L259 4L295 59L321 64L359 6L394 48L358 34L344 72L368 109L341 156L390 171L340 282L421 449L382 465L293 369L255 234L201 179L250 156Z"}},{label:"惜敗の一枚",src:"./assets/bet/hosts/mimi_ticket.webp",square:!0,score:s0,air:[6,77,690,641],mask:{width:360,height:360,path:"M115 36L175 0L268 31L250 114L210 154L131 131L109 181L74 236L21 204L44 116L109 90Z"}},{label:"全敗の灰",src:"./assets/bet/hosts/mimi_bust.webp",square:!0,score:d0,air:[92,-48,650,787],tint:[1,.39,.09],mask:{width:560,height:560,path:"M44 229L94 108L177 73L239 55L328 71Q429 98 402 254L334 331L348 344L151 377L99 330L92 280Z M422 315L436 284L481 321L493 424L433 446Z"}}];async function g0(n){const e=n.dataset.originalSrc,i=e?new URL(e,document.baseURI).href:n.src,o=f0.find(t=>new URL(t.src,document.baseURI).href===i);return o&&J(o,o.score.paper.kind,n)}const m0=1e3/30;function b0(){const n=document.createElement("canvas");n.className="motion-surface",n.width=j,n.height=$;const e=ne(n);let i=!1,o,t=0,c=0,f=0,d=null;function u(s){if(e.draw(s,t),d){const{x:r,y:a,zoom:m}=P(s,_(t/s.seconds));d.style.transform=`translate(${r}px, ${a}px) scale(${m})`}}function M(){cancelAnimationFrame(f),c=0}function l(){M(),o=void 0,d?.style.removeProperty("transform"),d=null,n.remove()}function g(s){o&&((!c||s-c>=m0-1)&&(c&&(t=(t+Math.min(100,s-c)/1e3)%o.seconds),c=s,u(o)),f=requestAnimationFrame(g))}function b(){M(),o&&!i&&!document.hidden&&(f=requestAnimationFrame(g))}return document.addEventListener("visibilitychange",b),n.addEventListener("webglcontextlost",l),{show(s,r){e.setArt(r),o=r.plate.score,t=0,n.dataset.shot=o.shot,d=o.camera.enabled?s.closest("[data-projection-root]")?.querySelector("[data-projection-layer]")??null:null,u(o),s.appendChild(n),b()},pause(s){i=s,b()},clear:l,dispose(){l(),document.removeEventListener("visibilitychange",b),n.removeEventListener("webglcontextlost",l),e.dispose()}}}export{b0 as createPlayback,g0 as prepareArt};
