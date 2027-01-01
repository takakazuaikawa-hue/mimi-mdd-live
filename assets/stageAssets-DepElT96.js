import{u as Ve,M as He,h as le,i as Ke,j as je,k as Ge,l as Ye,y as Fe,p as Re,c as y,aa as Ne,m as We,J as Y,P as Xe,H as Ze,d as oe,ab as Te,F as Qe,ac as Je,ad as we,a2 as et,x as tt,t as at,Q as ot,_ as rt,ae as st,af as De,v as Be,ag as nt,ah as lt,o as ct}from"./three.module-BnwnE2VB.js";import{G as it,M as ft}from"./meshopt_decoder.module-DjbLEimx.js";import{aT as ee,aU as Z,v as pt,aN as L,R as q,aO as vt,P as dt,aV as re,aW as mt,aX as ut,aY as ht,aZ as gt,a_ as bt,a$ as xt,b0 as wt}from"./index-BtKQZxyv.js";const Q={rise:.22,draw:.6,hold:1.7,move:.4},yt=Q.rise+Q.draw+Q.hold;function ta(e){if(e<0)return null;const t=Math.min(1,Math.max(0,(e-yt)/Q.move));return{light:Math.min(1,e/Q.rise),draw:Math.min(1,Math.max(0,(e-Q.rise)/Q.draw)),side:t*t*(3-2*t)}}const ye=5,Mt=2,zt=9;function aa(e,t,o){return{team:e,cell:e?0:!o&&t!==void 0&&t>=1&&t<=9?t-1:zt}}const pe=[.5,1.62],Me={stage:[0,.62,.98,1],side:[1.26,-.16,.74,.86]},At=`
uniform float aspect, sway;
uniform vec3 place;
varying vec2 vP;
void main() {
  vP = position.xy;
  float x = (vP.x - 0.5) * place.z * 1.3333;
  // 煙の中の板を、少しだけ左右へ振る（奥行き）。
  float w = 1.0 + x * sin(sway) * 0.55;
  gl_Position = vec4((x * cos(sway) + place.x * w) / aspect, (place.y - vP.y * place.z) * mix(w, 1.0, 0.5), 0.0, w);
}`,kt=`
uniform sampler2D ours, theirs;
uniform float side, cell, time, draw, line, sway, beat;
uniform vec3 color, edge;
varying vec2 vP;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 pick(vec2 p, float blur) {
  p = clamp(p, vec2(0.004), vec2(0.996));
  vec2 at = vec2(mod(cell, ${ye}.0), floor(cell / ${ye}.0 + 0.01));
  vec3 c = vec3(0.0);
  if (side > 0.5) c = texture2D(theirs, vec2(p.x, 1.0 - p.y), blur).rgb;
  else c = texture2D(ours, vec2((at.x + p.x) / ${ye}.0, 1.0 - (at.y + p.y) / ${Mt}.0), blur).rgb;
  return c;
}
void main() {
  vec2 p = vP, src = vec2(${pe[0]}, ${pe[1]});
  float inside = step(0.0, p.x) * step(p.x, 1.0) * step(0.0, p.y) * step(p.y, 1.0);
  // 煙：ゆっくり流れる濃淡。光の幕だけが、これに乗って見える。
  vec2 q = p * vec2(3.2, 4.4) + vec2(time * 0.22, time * 0.34);
  float smoke = noise(q) * 0.62 + noise(q * 2.7 + 7.0) * 0.38;
  // 光の幕：像の外では、投影機から同じ向きに見た、像の端の値を引く。
  float reach = p.y > 0.94 ? (src.y - 0.94) / max(0.02, src.y - p.y) : p.y < 0.01 ? (src.y - 0.01) / (src.y - p.y) : 1.0;
  vec2 r = src + (p - src) * reach;
  float ray = pick(r, 0.0).b * smoothstep(-0.01, 0.05, r.x) * smoothstep(1.01, 0.95, r.x);
  float down = clamp((p.y - 0.6) / (src.y - 0.6), 0.0, 1.0);
  ray *= (0.16 + 1.15 * smoke * smoke) * (1.0 + down * 1.3) * smoothstep(-0.3, 0.05, p.y) * smoothstep(0.0, 0.04, src.y - p.y);
  // 結ばれる順：投影機に近い下から上へ、煙のむらで縁を崩しながら。先頭は焼けて白い。
  float order = clamp((1.0 - p.y) * 0.8 + (smoke - 0.5) * 0.35 + 0.1, 0.0, 1.0), front = draw * 1.25 - order;
  float shown = smoothstep(0.0, 0.06, front), hot = shown * (1.0 - smoothstep(0.04, 0.3, front)) * step(draw, 0.999);
  // 線と明暗は、奥行きのぶんだけ少しずれる。
  vec3 a = pick(p, 0.0);
  float tone = pick(p + vec2(sway * 0.035, 0.0), 0.0).g, glow = pick(p, 2.6).r;
  float scan = 0.5 + 0.5 * cos((p.y - time * 0.012) * 6.28318 * 74.0);
  float bar = smoothstep(0.09, 0.0, abs(fract(p.y + time * 0.42) - 0.5));
  float body = inside * shown, wire = smoothstep(0.08, 0.55, a.r);
  float power = line * (0.94 + 0.16 * beat);
  vec3 white = mix(color, vec3(1.0, 0.98, 0.92), 0.62);
  vec3 lit = edge * glow * 1.6 * body
    + mix(edge, color, tone) * tone * (0.28 + 0.72 * scan) * (0.62 + bar * 0.4) * body
    + mix(color, white, wire) * wire * (1.12 + hot) * body
    + mix(edge, color, 0.5) * ray * 1.7 * (0.5 + 0.5 * step(0.0, draw - 0.001)) * (0.75 + hot * 0.6) * mix(0.55, 1.0, shown);
  // 像の後ろは、煙が盤を沈める（明るい盤の上でも、像が溶けない）。
  vec2 c = (p - vec2(0.5, 0.46)) / vec2(0.68, 0.64);
  float dim = 0.8 * smoothstep(1.0, 0.3, length(c)) * clamp(draw * 2.0, 0.0, 1.0);
  gl_FragColor = vec4(lit * power, clamp(dim + body * (tone * 0.35 + wire * 0.9), 0.0, 0.94) * line);
}`,_e=()=>{const e=new Ne(new Uint8Array([0,0,0,255]),1,1);return e.needsUpdate=!0,e};class St{mesh;constructor(){const t=new Ve(1.6,pe[1]+.3);t.translate(.5,(pe[1]-.3)/2,0),this.mesh=new He(t,new le({uniforms:{ours:{value:_e()},theirs:{value:_e()},side:{value:0},cell:{value:0},time:{value:0},draw:{value:0},line:{value:0},sway:{value:0},place:{value:new y},beat:{value:0},aspect:{value:1280/674},color:{value:new Re},edge:{value:new Re}},vertexShader:At,fragmentShader:kt,transparent:!0,depthWrite:!1,depthTest:!1,side:Fe,toneMapped:!1,blending:Ye,blendEquation:Ge,blendSrc:je,blendDst:Ke})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}place(t){const o=r=>Me.stage[r]+(Me.side[r]-Me.stage[r])*t;return this.mesh.material.uniforms.place.value.set(o(0),o(1),o(2)),o(3)}set(t,o){this.mesh.material.uniforms[t].value=o}}let Pt=null;const Et=()=>Pt??=new St;function oa(){const e=new Xe(Z.fov,pt,.1,360);return e.position.set(Z.px,Z.py,Z.pz),e.lookAt(Z.tx,Z.ty,Z.tz),e.updateMatrixWorld(!0),e}const d={ground:0,wall:1,ledge:2,stand:3,facade:4,awning:5,canopy:6,balcony:7,post:8,lamp:9,drape:10,bag:11,rail:12,gallery:13,clerestory:14,girder:15},Ft=[[0,-85],[19,-83],[37,-77],[51,-69],[59,-59],[60,-49],[56,-39],[47,-29],[32,-14],[16,2],[8,10.3],[0,13.5]],Wt=2.15,N=48,_=9,V=.408,H=.81,ve=N/2,Ct=new Ze(Ft.map(([e,t])=>new y(e,0,t)),!1),ae=Array.from({length:ve+1},(e,t)=>Ct.getPointAt(t/ve));ae.push(...ae.slice(1,-1).reverse().map(e=>new y(-e.x,0,e.z)));function ra(e){const t=Math.abs(e);for(let o=1;o<ve;o++){const r=ae[o-1],i=ae[o];if(i.x>=t)return r.z+(i.z-r.z)*(t-r.x)/(i.x-r.x)}return-59}const ie=new y(0,4,-27),ne=e=>ae[(e+N)%N],te=ae.map((e,t)=>{const o=ne(t+1).clone().sub(ne(t-1)).normalize();return new y(o.z,0,-o.x)}),ze=(e,t,o)=>ne(e).clone().addScaledVector(te[e%N],t).setY(o);function Ot(){const e=[],t=[],o=[],r=[],i=[],c=[],s=[],p=new y,S=new y,M=new y(0,9,0),m=(a,v,g,l)=>{e.push(a.x,a.y,a.z),t.push(v),r.push(g),o.push(l)},z=(a,v,g,l,F,A=0,D=1,I=0,$=1,W=ie)=>{const b=t.length;m(a,F,A,I),m(v,F,D,I),m(g,F,D,$),m(l,F,A,$),p.subVectors(v,a).cross(S.subVectors(g,a)).dot(S.subVectors(W,a))>0?i.push(b,b+1,b+2,b,b+2,b+3):i.push(b,b+2,b+1,b,b+3,b+2)},C=new y(0,0,-25);for(let a=0;a<N;a++){const v=(n,f)=>ze(a,n,f),g=(n,f)=>ze(a+1,n,f),l=(n,f,k,h,w,u=0,E=1,R=ie)=>z(v(f,k),g(f,k),g(h,w),v(h,w),n,a,a+1,u,E,R),F=t.length;for(const n of[C,ne(a+1),ne(a)])m(n,d.ground,0,0);i.push(F,F+1,F+2);const A=Wt;l(d.wall,0,0,0,A),l(d.rail,-.065,A-.092,-.065,A+.02),l(d.ledge,-.065,A+.02,.58,A+.02,0,1,M);const D=(n,f,k)=>{for(let h=0;h<_;h++){const w=n+h*H,u=f+h*V,E=v(w,u+V),R=g(w,u+V),O=E.distanceTo(R);l(d.stand,w,u,w,u+V,h,h+.49),l(d.stand,w,u+V,w+H,u+V,h+.5,h+.995,M);const B=Math.max(1,Math.floor((O-.76)/.62));for(let X=0;X<B;X++){const U=Math.abs(Math.sin(a*773.57+X*43.25+h*413.15+(k?75.47:1.37))*7423.89)%1;if(U<.059)continue;const $e=(.38+(O-.76)*(X+.5+(h%2-.5)*.46+.17*(U-.5))/B)/O,be=te[a].clone().lerp(te[(a+1)%N],$e).normalize(),xe=E.clone().lerp(R,$e).addScaledVector(be,.32+U*.16);s.push({x:xe.x,y:xe.y,z:xe.z,faceX:-be.x,faceZ:-be.z,row:h/(_-1)})}}};D(.58,A+.02,!1);const I=.58+H*_,$=A+.02+V*_;l(d.gallery,I,$,I+39,$,0,39,M);const W=17.6;l(d.facade,.58+H*_,A+V*_+.02,.58+H*_,8.86),l(d.awning,.58+H*_,8.86,2.1,8.54),l(d.balcony,2.1,8.54,2.1,9.57),l(d.rail,2,9.5,2,9.62),l(d.ledge,2,9.62,2.6,9.62,0,1,M),D(2.6,9.62,!0),l(d.facade,2.6+H*_,9.62+V*_,2.6+H*_,W),l(d.awning,2.6+H*_,W,-2.2,W+.92),l(d.balcony,-2.2,W+.92,-2.2,W+1.68);const b=W+1.68,T=b+5.36;l(d.clerestory,-2.2,b,-2.2,T);const x=new y(0,36,-27),K=(n,f)=>ze(n,-2.2,T).lerp(x,f).setY(T+(36-T)*Math.sqrt(f*(2-f))),he=te[a],ce=new y(-he.z,0,he.x),j=(n,f,k)=>n.clone().addScaledVector(ce,f*.149).setY(n.y-k),G=(n,f,k)=>v(-2.2+k,f).addScaledVector(ce,n*.15);for(const n of[-1,1]){const f=ie.clone().addScaledVector(ce,n*92);z(G(n,b,0),G(n,b,-.53),G(n,T,-.53),G(n,T,0),d.girder,0,1,0,6,f)}z(G(-1,b,-.53),G(1,b,-.53),G(1,T,-.53),G(-1,T,-.53),d.girder,0,1,0,6);const ge=[0,.021,.071,.158,.286,.463,.68,.831,1];for(let n=1;n<ge.length;n++){const f=ge[n-1],k=ge[n],h=K(a,f),w=K(a,k);if(k===1){const u=t.length;m(h,d.canopy,a,f),m(K(a+1,f),d.canopy,a+1,f),m(x,d.canopy,a+.5,k),i.push(u,u+1,u+2);continue}z(h,K(a+1,f),K(a+1,k),w,d.canopy,a,a+1,f,k),z(j(h,-1,.63),j(h,1,.63),j(w,1,.63),j(w,-1,.63),d.girder,0,1,f*60,k*60);for(const u of[-1,1]){const E=ie.clone().addScaledVector(ce,u*92);z(j(h,u,0),j(h,u,.63),j(w,u,.63),j(w,u,0),d.girder,0,1,f*60,k*60,E)}}const Oe=(n,f,k,h,w)=>{const u=(E,R)=>{const O=E*Math.PI/4,B=te[a];return v(n+Math.cos(O)*h,R).addScaledVector(p.set(-B.z,0,B.x),Math.sin(O)*h)};for(let E=0;E<8;E++)z(u(E,f),u(E+1,f),u(E+1,k),u(E,k),w,E,E+1)};Oe(.43,A,W+.73,.205,d.post);for(const n of[3.35,8.86,14.67,17.75])Oe(.119,n-.39,n+.39,.189,d.lamp),c.push(v(-.075,n));const Ue=v(-2.2,W+.9),Le=g(-2.2,W+.9);for(let n=0;n<6;n++)c.push(Ue.clone().lerp(Le,(n+.5)/6));if(!((a<ve?a:N-a-1)%2)&&a!==22&&a!==25){const n=v(2,9.62),f=g(2,9.62),k=2.8/n.distanceTo(f),h=(R,O)=>{const B=.5+(R-.5)*k;return n.clone().lerp(f,B).setY(5.99+3.63*O).addScaledVector(he.clone().lerp(te[(a+1)%N],B),-.22*(1-O))},w=12,u=6,E=t.length;for(let R=0;R<=u;R++)for(let O=0;O<=w;O++){const B=O/w,X=R/u;if(m(h(B,X),d.drape,B,X),O===w||R===u)continue;const U=E+R*(w+1)+O;i.push(U,U+1,U+w+2,U,U+w+2,U+w+1)}}}for(let a=0;a<56;a++){const v=(A,D,I)=>{const $=Math.PI*A/28;return new y(Math.sin($)*D,I,L.center+Math.cos($)*D)},g=v(a,L.flat,L.height),l=v(a+1,L.flat,L.height);z(v(a,L.radius,.001),v(a+1,L.radius,.001),l,g,d.ground,0,0,0,0,M);const F=t.length;for(const A of[v(0,0,L.height),g,l])m(A,d.ground,0,0);i.push(F,F+1,F+2)}for(const[a,v]of[[ee,-ee],[-ee,-ee],[0,-2*ee]]){const g=(l,F,A)=>new y(a+Math.cos(l*Math.PI/2)*F,A,v+Math.sin(l*Math.PI/2)*F);for(let l=0;l<4;l++)z(g(l,.32,0),g(l+1,.32,0),g(l+1,.29,.07),g(l,.29,.07),d.bag,0,1,0,.08,M);z(g(0,.29,.07),g(1,.29,.07),g(2,.29,.07),g(3,.29,.07),d.bag,0,1,.08,1,M)}const P=new We;return P.setAttribute("position",new Y(e,3)),P.setAttribute("kind",new Y(t,1)),P.setAttribute("rise",new Y(o,1)),P.setAttribute("along",new Y(r,1)),P.setIndex(i),P.computeBoundingSphere(),{geometry:P,eaves:c,seats:s}}const qe=`
uniform vec3 stands;
uniform float time;
float standWave(vec3 seat, float delay) {
  float call = seat.x < 0. ? stands.y : stands.x;
  float since = stands.z - length(seat.xz)*.005 - seat.y*.006 - delay;
  float hold = .23 + abs(call)*.89;
  return call * smoothstep(.0, .18, since) * (1. - smoothstep(hold, hold + .64 + abs(call)*.74, since));
}
`,$t=`
${qe}
varying vec2 vStand;
attribute float kind;
attribute float rise;
attribute float along;
varying float vAlong;
varying float vRise;
varying vec3 vWorld;
varying float vKind;
void main() {
  vec4 w = modelMatrix * vec4( position, 1.0 );
  vStand = vec2(0.);
  if (kind > .5 && kind < 12.5) {
    vStand.x = standWave(w.xyz, .06);
    if (abs(kind - 10.) < .5) {
      // 竿側は縫い止めたまま、裾を球場の内側へ。布のたわみと稜線の明暗を同じ波で出す。
      float freeEdge = 1.-rise;
      float pulse = max(.0, vStand.x);
      vec2 inward = normalize(vec2(0., -27.) - w.xz);
      float sway = time*2.1 + w.z*.21 + freeEdge*3.3;
      float pleat = along*24.4 + .8*sin(sway) + freeEdge*(.8+pulse);
      float curl = along*10.8 + sway;
      float depth = .142 + (.042 + .066*pulse)*sin(pleat) + (.068 + .062*pulse)*sin(curl);
      w.xz += inward * freeEdge * (depth + pulse*.17);
      w.y += freeEdge * (.018 + .042*pulse) * (sin(pleat) + sin(curl));
      vStand.y = freeEdge * (.089*cos(pleat)+.063*cos(curl));
    }
  }
  vWorld = w.xyz;
  vKind = kind;
  vRise = rise;
  vAlong = along;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,ue=`
vec4 printColor(vec4 ink) {
  vec3 c = max(vec3(0.), ink.rgb);
  vec3 linear = mix(pow((c + .055) / 1.055, vec3(2.4)), c / 12.92, lessThanEqual(c, vec3(.04045)));
  return linearToOutputTexel(vec4(linear, ink.a));
}
`,Rt=`
${ue}
uniform sampler2D map;
uniform sampler2D homeClub;
uniform sampler2D awayClub;
varying vec2 vStand;
uniform sampler2D worldMap;
uniform sampler2D hallMap;
uniform sampler2D arcadeMap;
varying float vAlong;
uniform float worldMix;
uniform vec4 grade;
uniform float bloom;
uniform float burst;
uniform vec2 eruption;
uniform vec3 showTint;
uniform vec3 showHeat;
uniform vec4 showWave;
uniform vec3 showRays;
uniform vec2 bases[4];
uniform vec3 onBase;
uniform float laneT;
varying vec3 vWorld;
varying float vKind;
varying float vRise;
// 遠いほど、煙と灯りの混じった空気に沈む。
vec3 air( vec3 c ) {
  float far = 1.0 - exp( -max( distance( vWorld, cameraPosition ) - 28.0, 0.0 ) * 0.0034 );
  return mix( c, vec3( .225,.158,.164 ) * ( 0.62 + bloom * 0.4 ) + vec3( 0.22, 0.03, 0.0 ) * burst, min( far, 0.42 ) );
}
// 走者のいる塁：塁が灯り、次の塁へ光の粒が走る。
vec3 lane( vec2 g, vec2 a, vec2 b, float on ) {
  if ( on < 0.01 ) return vec3( 0.0 );
  vec2 ab = (b - a) / 3.9, ag = (g - a) / 3.9;
  float len = length( ab ), k = clamp( dot( ag, ab ) / ( len * len ), 0.0, 1.0 ), d = length( ag - ab * k );
  float dash = smoothstep( 0.35, 0.95, sin( ( k * len - laneT ) * 5.2 ) * 0.5 + 0.5 );
  float line = exp( -d * d * 42.0 ) * ( 0.22 + dash * 0.9 ) + exp( -d * d * 5.0 ) * 0.16;
  float bag = length( ag ), ring = abs( bag - 0.62 );
  return vec3( 1.0, 0.66, 0.22 ) * on * ( line + exp( -bag * bag * 1.6 ) * 0.75 + exp( -ring * ring * 60.0 ) * 0.6 );
}
// 床に映る電飾の見せ場。弱い GPU のために、使っていない光は計算しない。
vec3 show( vec2 g ) {
  vec3 s = lane( g, bases[1], bases[2], onBase.x ) + lane( g, bases[2], bases[3], onBase.y ) + lane( g, bases[3], bases[0], onBase.z );
  vec2 c = (g - vec2( 0.0, -18. )) / 3.9;
  float r = length( c );
  if ( showHeat.x > 0.01 ) {
    float w = ( r - showHeat.y ) / 0.85;
    s += showTint * showHeat.x * ( exp( -w * w ) * showHeat.z + 0.10 + 0.24 * smoothstep( 3.0, 9.5, r ) );
  }
  if ( showWave.w > 0.01 ) {
    float w = distance( g, showWave.xy ) / 3.9 - showWave.z;
    s += vec3( 1.0, 0.62, 0.20 ) * showWave.w * ( exp( -w * w * 1.3 ) + 0.38 * exp( w * 0.32 ) * step( w, 0.0 ) );
  }
  if ( showRays.y + showRays.z > 0.01 ) {
    float a = atan( c.x, -c.y ) * 1.909859 + showRays.x, f = abs( fract( a ) - 0.5 ) * 2.0;
    float f2 = abs( fract( a * 1.5 - showRays.x * 2.6 ) - 0.5 ) * 2.0;
    // 太い筋と、逆に回る細い筋。中ほどで一番強く、客席の手前で消える。
    float ray = ( smoothstep( 0.25, 0.85, f ) + 0.55 * smoothstep( 0.62, 0.98, f2 ) ) * smoothstep( 0.4, 4.0, r ) * ( 1.0 - 0.8 * smoothstep( 8.0, 15.0, r ) );
    s += ( vec3( 1.0, 0.56, 0.14 ) * showRays.y + vec3( 0.95, 0.20, 0.04 ) * showRays.z ) * ray;
  }
  return s;
}
float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float noise( vec2 p ) {
  vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( hash( i ), hash( i + vec2( 1, 0 ) ), f.x ), mix( hash( i + vec2( 0, 1 ) ), hash( i + vec2( 1, 1 ) ), f.x ), f.y );
}

// 打席と走路は地面の実寸で描く。打者が足を置く場所にも、引きで見える板にも同じ線が通る。
float edgeOf(float d) {
  float a = max(.001, .55 * fwidth(d));
  return 1. - smoothstep(-a,a,d);
}
float bar(float d, float r) {
  return edgeOf(abs(d) - r);
}
float rectangle(vec2 p, vec2 s) {
  vec2 q = abs(p)-s;
  return max(q.x,q.y);
}
vec3 surface(vec2 p) {
  vec2 q = vec2(abs(p.x),p.y);
  float c = ${ee.toFixed(5)}, rub = ${vt.toFixed(4)}, plate = ${dt.toFixed(4)};
  float m = length(p - vec2(0.,${L.center.toFixed(5)}));
  vec2 bis = vec2(q.x,abs(p.y+c));
  float bag = length(vec2(q.x-c,p.y+c));
  float second = length(p + vec2(0., 2.*c));
  float radial = length(p + vec2(0.,plate*.5));
  float line = dot(q,vec2(.70710678));
  float foul = (q.x - p.y) * .70710678;
  float dist = (bis.x + bis.y - c)*.70710678;
  float inner = max(dist + 1.66, max(3.07 - bag,max(3.07-second,3.86-radial)));
  float laneEdge = max(line - 1.91, length(p + vec2(0., 18.))-30.);
  laneEdge = min(laneEdge,min(bag-3.07,radial-4.20));
  float moundEdge = m - ${L.radius.toFixed(4)};
  float clay = edgeOf(min(max(laneEdge,-inner),moundEdge));
  float road = min(abs(dist),min(min(m,bag),min(radial,second)));
  float stepUp = 1. - smoothstep(.012, .075, max(length(dFdx(p)),length(dFdy(p))));
  float large = noise(p*.39);
  float grain = noise(p*4.6);
  float dust = noise(p*24.);
  float rough = (large*.37 + .38*grain + .25*dust)-.51;
  // 桜の象嵌。球場の盤絵から、金線を避けて柄の集まった箇所だけを使う。
  vec2 mat = abs(fract((p + vec2(.14,c))/29.)-.5)*2.;
  vec3 bronze = texture2D(map,vec2(.008,.506)+.482*mat).rgb;
  float strip = fract((q.x+.24)/2.9);
  vec3 lacquer = mix(bronze*vec3(.74,.83,.91),vec3(.092,.115,.161),.49) + vec3(.068,.061,.062) * (.22+.56*large+ .061*mod(floor((q.x+.24)/2.9),2.));
  lacquer *= .965+.07*strip+.054*grain;
  vec3 dirt = mix(vec3(.386,.224,.146),vec3(.522,.346,.218),.43+.44*exp(-road*road*.65)+rough);
  dirt *= .86 + .32*large + .24*rough + .093*(dust-.5);
  if (stepUp > 0.) {
    vec2 a = abs(fract(p*.32 + vec2(.261,.273))-.5)*2.;
    vec3 earth = texture2D(map, vec2(.508,.508)+.484*a).rgb;
    dirt = mix(dirt,earth*vec3(.83,.90,.99),.86*stepUp);
    float small = noise(p*171.);
    float brushed = noise(vec2(dot(p,vec2(1.,.29))*3.,dot(p,vec2(-.29,1.))*81.));
    dirt *= 1. + stepUp*((small-.51)*.41+(brushed-.5)*.078);
    dirt += stepUp*vec3(.12,.094,.064)*smoothstep(.79,.96,small);
    vec2 marks = vec2(q.x-.87,abs(q.y+.23)-.46);
    dirt *= 1. - stepUp*exp(-dot(marks,marks)*6.)*(.084+max(0.,.62-grain)*.22);
  }
  vec3 c0 = mix(lacquer,dirt,clay);
  // 内野の縁取りを真鍮へ。投球の手前に光の道を通さない。
  float rim = min(abs(laneEdge),min(abs(moundEdge),abs(inner)));
  c0 *= .91+.09*smoothstep(0.,.60,rim);
  vec3 gold = vec3(.80,.529,.267)*(.67+.37*large+.16*grain);
  float trim = min(abs(inner),abs(laneEdge));
  c0 = mix(c0,vec3(.157,.097,.065),bar(trim,.107));
  c0 = mix(c0,gold,bar(trim,.051));
  c0 += vec3(.23,.16,.085)*bar(trim-.041,.014);
  float house = radial-${q.plate};
  float farther = length(p+vec2(0.,${q.center}.))-${q.arc};
  // 二本の線と外野の弧を結ぶ白熱電球。焦げ茶の床にガラスの照りを落とす。
  float sides = min(max(line-${q.line},farther),bag-${q.bag});
  float track = abs(min(sides,house));
  float travel = (line-${q.line} > farther ? foul : (atan(q.x,-q.y-${q.center}.)*${q.arc}));
  if (sides > house) travel = atan(q.x,p.y+plate*.5)*${q.plate};
  float bulb = length(vec2(track,(fract(travel/${q.pitch})-.5)*${q.pitch}));
  float pulse = min(1.,2.45*showHeat.x);
  vec3 fire = mix(vec3(1.,.49,.116),showTint,pulse);
  c0 = mix(c0,vec3(.12,.067,.048),bar(track,.23));
  c0 = mix(c0,gold,bar(track-.198,.036));
  c0 += fire*(.24+.52*bloom)*exp(-track*track*4.6);
  c0 += fire*bloom*.4*exp(-bulb*bulb*24.);
  c0 = mix(c0,fire*1.12+vec3(.49,.52,.36),edgeOf(bulb-.102));
  // 白墨を踏み込んだときの擦れ。打席の外側が規定寸法。ホームは投手に正面を向ける。
  float grit = (grain-.5)*.012+(dust-.5)*.019;
  vec2 box = q-vec2(${(re.inner+re.width/2).toFixed(5)}, ${re.center.toFixed(5)});
  float boxes = abs(rectangle(box,vec2(${(re.width/2).toFixed(5)},${(re.length/2).toFixed(5)})-.024)+grit*.52);
  float chalk = max(abs(line)-.035+grit,1.596-foul);
  float pad = max(max(q.x-.5*plate,p.y+q.x),-plate-p.y);
  float rubber = rectangle(vec2(q.x,p.y+rub+.0762),vec2(.3048,.0762));
  float paint = min(boxes-.024, chalk);
  c0 = mix(c0,vec3(.819,.736,.593)*(.78+.24*dust+.14*rough),edgeOf(paint)*.88);
  float leather = min(pad,rubber);
  c0 *= 1.-.52*edgeOf(leather-.013);
  c0 = mix(c0,vec3(.983,.878,.694)*(.923+.12*grain+.057*dust),edgeOf(leather));
  c0 *= 1. - .11*bar(leather+.013,.006);
  c0 *= 1. - .16*smoothstep(1.43,2.73,m)*(1.-smoothstep(2.73,3.25,m));
  float r = length((p + vec2(0., 19.))/vec2(37.,42.));
  float cone = exp(-dot(p,p)*.014) + .66*exp(-m*m*.027);
  float lit = .62+.28*(1.-smoothstep(.3,1.32,r))+.104*cone;
  c0 *= lit;
  c0 += vec3(.21,.076,.016)*pow(max(0.,1.-abs(dot(normalize(vec3(.59,.81,.3)),normalize(cameraPosition-vWorld))-.72)),17.)*(.18+.79*rough)*stepUp;
  if (worldMix > 0. && line < -.1 && laneEdge > .2) {
    // 外野を扇状に展開。元絵の床だけを使い、描かれた塀・客席・塁線は実物の手前に落とさない。
    float lane = clamp(atan(p.x, -p.y) * 1.27324, -1., 1.);
    float bend = lane * lane;
    float arc = clamp(laneEdge / (37. + 5. * bend), 0., 1.);
    float row = mix(.274 + .111*bend, .185 + .095*bend, arc);
    vec3 pattern = texture2D(worldMap, vec2(.5+.293*lane, 1.-row)).rgb;
    float edge = smoothstep(.2,3.,laneEdge) * smoothstep(.1,1.7,-line);
    c0 = mix(c0,pattern*(.94+.21*rough),.9*worldMix*edge);
  }
  return c0;
}

// 桟敷。腰壁の革 → ひさし → 屋根を支える鋳鉄 → ステンドグラス。
vec3 seats(float k, float t, float h) {
  vec3 brass = vec3(.66,.406,.175);
  vec3 iron = vec3(.114,.084,.075);
  vec3 ember = vec3(1.,.525,.155);
  float night = .62 + .48 * bloom;
  float post = abs(fract(t+.5)-.5);
  float pool = exp(-post*post*35.);
  vec3 seat = mix(iron,brass, .46+.45*sin(h*4.7))*night+pool*ember*.19;
  if (k < 1.5) {
    // 革の詰め物と、手すりから漏れる灯。投球の後ろを横切るので光は上端に寄せる。
    float panel = abs(fract(t*7.+.5)-.5);
    vec2 rep = vec2(abs(fract(t*3.5)-.5)*2.,h);
    vec3 pad = texture2D(map,vec2(.507,.007)+.484*rep).rgb;
    vec3 c = mix(pad*vec3(.78,.77,.86),vec3(.084,.071,.103),.27);
    float fluted = .42 + .49*smoothstep(.0,.053,panel) + .1*sin(panel*3.14);
    float warmth = exp(-post*post*32.-(h-1.)*(h-1.)*3.38);
    c *= (.44+.6*h+.69*pow(h,6.)+.32*pool)*night*fluted;
    float band = .7*bar(h-.934,.009)+.45*bar(h-.906,.0035)+.31*bar(h-.075,.007);
    c += brass*band*(.42+.48*pool+.11*panel);
    c += ember*night*(.36*warmth+.103*pow(h,10.)+.128*pool*pow(h,1.7));
    // 後ろの二つの欄間。旗、得点板と同じ球団章を、革張りの壁にはめ込む。
    if (t>23. && t<25.) {
      vec2 p = vec2((abs(t-24.)-.278)*3.19, h-.514)*1.26;
      float r = length(p);
      float trim = max(abs(p.x)*.43+abs(p.y)*.9, max(abs(p.x)*.9+abs(p.y)*.43,r*.985));
      if (r < .418) {
        vec2 uv = p/.616+.5;
        vec4 logo = vWorld.x < .0 ? texture2D(awayClub,uv) : texture2D(homeClub,uv);
        vec3 textile = texture2D(map,vec2(.21,.25)+p*.27).rgb;
        vec3 badge = mix(.091+textile*.79,logo.rgb*.97,logo.a*edgeOf(max(abs(p.x),abs(p.y))-.305));
        float ring = bar(trim-.353,.012)+.64*bar(trim-.381,.004);
        float gold = .87+.43*p.y+1.33*pow(abs(sin(atan(p.y,p.x)*2.+.59)),10.);
        c = mix(c,badge,edgeOf(trim-.36)) + brass*ring*gold*.89;
      }
    }
    seat = c;
  }
  else if (k < 2.5) seat = mix(iron,brass*.84, .29 + .44*h + .27*bar(h-.64,.086));
  else if (k < 3.5) {
    float row = floor(h), f = fract(h);
    vec3 wood = vec3(.141,.088,.054);
    vec3 cloth = vec3(.157,.043,.032);
    vec3 c = mix(wood*(.5+f),cloth,smoothstep(.45,.58,f));
    c += brass*bar(f-.459,.025)*(.33+.2*bloom);
    seat = c*(1.14-row*.066)*(.76+pool*.43);
  }
  else if (k < 4.5) {
    vec3 panel = texture2D(hallMap,vec2(t,clamp(h,.002,.998))).rgb;
    float lum = max(panel.r,max(panel.g,panel.b));
    panel = mix(panel,showTint*lum,showHeat.x*.65*smoothstep(.35,.8,lum));
    seat = panel*(.68+bloom*.52*smoothstep(.3,.91,lum))*(.64+.36*smoothstep(.0,.4,h));
  }
  else if (k < 5.5) {
    float rib = abs(fract(t*7.+.5)-.5);
    vec3 c = mix(iron,brass*.28,bar(rib,.093));
    c *= .68+.33*sin(h*48.);
    c += pool*ember*.11;
    float lamp = length(vec2((fract(t*6.)-.5)*1.6,(h-.962)*6.));
    seat = c+ember*night*(bar(lamp,.087)+.34*exp(-lamp*lamp*10.));
  }
  else if (k < 6.5) {
    // 大窓の奥の磨りガラス。薄明かりを落とし、放射状の鉄骨を逆光で読む。
    vec2 st = vec2(t*5., sqrt(max(0.,h))*27.);
    vec2 u = abs(fract(st)-.5);
    float pane = .72+.28*hash(floor(st));
    float arch = pow(clamp(.5-.5*cos(12.5664*t),0.,1.),.7);
    float dim = smoothstep(.052,.32,h) * (1.-.62*smoothstep(.63,.92,h));
    vec3 dusk = mix(vec3(.17,.104,.091),vec3(.61,.362,.215),dim);
    vec3 c = dusk * pane * (.86+.14*arch);
    c += vec3(.322,.253,.164) * (.37+.63*noise(st*.52))*smoothstep(.034,.39,h);
    c += vec3(.341,.188,.074)*exp(-abs(h-.031)*43.)*night;
    c = mix(c,iron,1.-edgeOf(max(u.x-.478,u.y-.452)));
    float rail = abs(fract(st.y*.25-.175)-.5);
    c *= 1.-.42*bar(rail-.025,.013);
    c += brass*bar(rail-.054,.004)*.66;
    seat = c*(1.-.38*pool);
  }
  else if (k < 7.5) {
    // 臙脂の緞帳、弓なりの金糸、その上の手すり。
    float u = fract(t*2.)-.5;
    float hem = .22+1.47*u*u;
    vec3 c = mix(iron,vec3(.368,.064,.04)*(.67+.24*sin(u*41.+h*4.)),edgeOf(hem-h));
    c += brass*(bar(h-hem,.034)+bar(h-.908,.017)+.56*bar(h-hem-.084,.013));
    float d = length(vec2((abs(u)-.5)*4.,h-.71));
    seat = night*(c+ember*(1.2*bar(d,.072)+.4*exp(-d*d*13.)));
  }
  else if (k < 8.5) {
    float band = abs(fract(h*3.+.5)-.5);
    seat = mix(iron,brass*.68,.63*bar(fract(t)-.28,.064)+bar(band-.051,.022))*(.69+.35*cos(t*.713));
  }
  else if (k < 9.5) {
    float edge = abs(h-.5);
    float flame = 1.15-1.6*edge*edge-.54*bar(fract(t)-.04,.047);
    seat = mix(brass*.73,vec3(1.65,1.04,.48)*night*flame,edgeOf(edge-.356));
  }
  else if (k < 10.5) {
    // 旗の刺繍枠のみを生地から採る。紋は試合の得点板、名乗りと同じもの。
    vec3 cloth = texture2D(map,vec2(.005,.005)+vec2(t,h)*.49).rgb;
    vec2 crest = (vec2(t,h)-vec2(.5,.609))*vec2(1.38,1.79)+.5;
    vec4 pic = vWorld.x < .0 ? texture2D(awayClub,clamp(crest,.0,1.)) : texture2D(homeClub,clamp(crest,.0,1.));
    pic.a *= edgeOf(max(abs(crest.x-.5),abs(crest.y-.5))-.49);
    float seam = .32*bar(h-.966,.009) + .44*bar(abs(t-.5)-.477,.008);
    seat = (mix(cloth,pic.rgb,pic.a)*(.91+vStand.y+.056*cos(44.*t+h)) + brass*seam)*(.79+.38*night);
  }
  else if (k < 11.5) seat = vec3(.995,.852,.61)*mix(.61,.98,smoothstep(.06,.09,h));
  else if (k > 14.5) {
    // 屋根の梁の縁、桁を留めた鋲頭。
    float edge = abs(t-.5);
    float bolt = length(vec2(edge-.252,2.41*(fract(h*2.)-.5)));
    seat = iron*(.71+.22*cos(t*39.)) + brass*(.44*bar(edge-.409,.019) + .28*bar(edge-.113,.031)
      +.51*bar(bolt,.056)+.55*bar(fract(h)-.056,.018));
    seat *= night;
  }
  else if (k > 13.5) {
    vec3 sky = texture2D(arcadeMap,vec2(t,clamp(h,.002,.998))).rgb;
    float lit = smoothstep(.24,.94,sky.r);
    vec3 c = sky*(.88+lit*night*.58);
    float glow = pow(1.-abs(.817-h),5.);
    c += vec3(.17,.082,.034)*glow*night;
    seat = c*(.67+.33*smoothstep(.0,.08,h))*(1.-.137*pool);
  }
  else if (k > 12.5) {
    // 後ろの桟敷。上からは段床の銅鋲と廊下の縁だけ灯りが残る。
    float edge = abs(fract(h*.32+.5)-.5);
    float lines = bar(edge-.12,.016)+bar(edge-.08,.011);
    float gleam = (.34+.66*pool)*exp(-h*.48);
    vec3 rug = texture2D(map, vec2(.505,.006)+abs(fract(vec2(t*1.8,h*.17))-.5)*.959).rgb;
    seat = vec3(.048,.031,.033)+gleam*(rug*.82+brass*.45*lines+brass*(bar(post-.096,.013)+bar(post-.05,.004))*.38);
  }
  // 声の上がる区画だけに温かい反射を通す。反対側でも球団章は残す。
  if (k < 10.5 || abs(k-12.) < .5) {
    float trim = abs(k-9.) < .5 || abs(k-10.) < .5 || k>11.5 ? .63 : .17;
    seat *= 1. + vStand.x * vec3(.74,.56,.33)*trim;
    seat += max(0.,vStand.x)*trim*.19*ember;
  }
  return seat;
}
void main() {
  bool inPlay = vKind < .5;
  vec3 color;
  if (!inPlay && abs(vKind-11.)>.5) {
    // 内側の席から試合を見る。屋根を越えたカメラでは手前の桟敷と鉄骨を映さない。
    if ((vKind>5.5 && vKind<6.5) || vKind>13.5) {
      if (cameraPosition.y>17. || eruption.y>.5) discard;
    } else if (dot(vWorld.xz-vec2(0.,-27.),cameraPosition.xz-vWorld.xz)>0.) {
      if (cameraPosition.y<14. || (vKind<12.5 && (vWorld.y>6.44 || (vKind>3.5&&vKind<11.5)))) discard;
    }
  }
  if (abs(vKind-10.) < .5 && vRise < -.003 + .667*abs(vAlong-.5)) discard;
  if (inPlay) color = surface(vWorld.xz);
  else color = seats(vKind,vAlong,vRise);
  color *= grade.x;
  float l = dot(color,vec3(.2126,.7152,.0722));
  color = (mix(vec3(l),color,grade.y)-.5)*grade.z+.5;
  color = mix(color, vec3(l*1.2,l*1.03,l*.8),grade.w);
  color = clamp(color,.0,1.);
  if (inPlay) color = 1. - (1.-color)*(1.-clamp(show(vWorld.xz)*.8,.0,.92));
  float far_ = clamp((-vWorld.z-17.)/60.,.0,1.);
  color = 1.-(1.-color)*(1.-vec3(.62,.16,.03)*burst*(.55+far_*.45));
  if (eruption.x > .001) {
    float back = smoothstep(42.,89., -vWorld.z - .21*vWorld.x);
    float rim = inPlay ? .064 : .32 + .61 * smoothstep(1.,19.,vWorld.y);
    if (abs(vKind-12.) < .5 || abs(vKind-2.) < .5) rim += .33;
    color += (1.-color) * vec3(.48,.137,.025) * (back * rim * eruption.x);
  }
  gl_FragColor = printColor(vec4(air(color),1.));
}`;function Tt(){const e={map:{value:null},homeClub:{value:null},awayClub:{value:null},stands:{value:new y},time:{value:0},hallMap:{value:null},arcadeMap:{value:null},worldMap:{value:null},worldMix:{value:0},grade:{value:new Te(1.16,1.06,1,.06)},bloom:{value:.6},lights:{value:1},burst:{value:0},beacon:{value:0},eruption:{value:new oe},showTint:{value:new y(1,.6,.24)},showHeat:{value:new y},showWave:{value:new Te},showRays:{value:new y},bases:{value:[new oe,new oe,new oe,new oe]},onBase:{value:new y},laneT:{value:0}};return new le({uniforms:e,vertexShader:$t,fragmentShader:Rt,side:Qe,toneMapped:!1})}const Dt=12,_t=8,Ae=24,Bt="vec3( 0.0, 0.0, -10.0 )",fe=1.66,qt=.845;function It(e){const t=new Je;t.setAttribute("position",new Y([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),t.setIndex([0,1,2,0,2,3]);const o=new Float32Array(e.length*3),r=new Float32Array(e.length*4),i=new Float32Array(e.length*2),c=new Map;return e.forEach((s,p)=>{const S=C=>Math.abs(Math.sin((p+1)*C)*43758.5453)%1,M=new Set,m=Math.floor(s.x/fe)*200+Math.floor(s.z/fe)+(s.y>8?3e4:0);for(let C=-1;C<=1;C++)for(let P=-1;P<=1;P++){const a=c.get(m+C*200+P);if(a)for(const v of a)(v.x-s.x)**2+(v.z-s.z)**2<fe*fe&&M.add(v.id)}let z=Math.floor(S(12.9898)*Ae);for(let C=0;C<Ae&&M.has(z);C++)z=(z+7)%Ae;c.has(m)||c.set(m,[]),c.get(m).push({x:s.x,z:s.z,id:z}),o.set([s.x,s.y,s.z],p*3),r.set([z,S(78.233),S(39.425),s.row],p*4),i.set([s.faceX,s.faceZ],p*2)}),t.setAttribute("seat",new we(o,3)),t.setAttribute("who",new we(r,4)),t.setAttribute("face",new we(i,2)),t.instanceCount=e.length,t}function Ut(e){const t={map:{value:null},stands:e.stands,time:e.time,beat:{value:0},grade:e.grade,bloom:e.bloom,burst:e.burst};return new le({uniforms:t,toneMapped:!1,side:Fe,vertexShader:`
attribute vec3 seat;
attribute vec4 who;
attribute vec2 face;
${qe}
uniform float beat;
varying vec2 vUv;
varying vec3 vTone;
varying vec3 vCloth;
varying float vUp;
varying float vFar;
varying float vBack;
void main() {
  vec3 to = cameraPosition - seat;
  // 真後ろから見る席は描かない（低いカメラは、本塁の裏の客席の外に居る）。斜め後ろまでは、横の姿で見せる。
  float off = length( to.xz );
  // 引きの画（高いカメラ）では、すぐ手前の席も描かない。画面の隅に、選手より大きい頭だけが浮く。
  vBack = step(dot(face,to.xz)/max(.01,off),-.048);
  if (off < 2.6 || (vBack > .5 && (cameraPosition.y < 14. || seat.y > 6.4))) {
    gl_Position = vec4(2.,2.,2.,1.);
    return;
  }
  float id = who.x, a = who.y, b = who.z, row = who.w;
  // 同じ声でも、近い側の前列からひとりずつ腰を浮かせる。静まり返る側は身を屈める。
  float wave = standWave(seat, b*.17);
  float sag = max(-wave, 0.);
  float idle = smoothstep(.946, .997, sin(time * (.35+b*.3) + a*40.))*.76;
  // 金を張った席、見守る席。総立ちの場面にも、手を組んだままの人が残る。
  float threshold = .021 + .96*fract(a*5.39 + b*3.21);
  float up = max(smoothstep(threshold, threshold+.24, wave), idle * (1.-smoothstep(.0,.27,sag)));
  float hop = up * abs(sin(time*(6.2+a*1.6)+b*6.3)) * .16 + beat * .018 * step(.45,b) * (1.-sag);
  float lean = sin(time*(.7+a*.6)+b*6.3)*.018*(1.+up*2.);
  vec3 right = normalize( vec3( to.z, 0.0, -to.x ) );
  float size = ${qt.toFixed(3)} * ( 0.95 + a * 0.13 ) ;
  vec3 p = seat + right * ( position.x + lean * position.y ) * size;
  p.y += position.y * size + hop - sag * .106 - .05 + up * .14;
  // 内野が、画面のどちら側にあるか（-1＝左 〜 1＝右）。正面に近ければ正面の姿、横なら横の姿を、その側へ向ける。
  float turn = dot( normalize( ( ${Bt} - seat ) * vec3( 1.0, 0.0, 1.0 ) ), right );
  float sideways = max(vBack,step( 0.36, abs( turn ) ));
  float flip = mix( step( 0.5, b ), step( turn, 0.0 ), sideways );
  flip = mix( position.x + 0.5, 0.5 - position.x, flip );
  vec2 cell = vec2( mod( id, 6.0 ) + step( 0.5, up ) * 6.0, floor( id / 6.0 ) + sideways * 4.0 );
  vUv = vec2( ( cell.x + mix( 0.012, 0.988, flip ) ) / ${Dt.toFixed(1)}, 1.0 - ( cell.y + mix( 0.985, 0.015, position.y ) ) / ${_t.toFixed(1)} );
  // 一人ずつ服の濃さを違え、奥の段ほど陰に入れる。沸いた人は灯りを受ける。
  vTone = mix( vec3( 1.06, 0.98, 0.90 ), vec3( 0.86, 0.88, 0.98 ), b ) * ( 0.98 + a * 0.30 ) * ( 1.0 - row * 0.38 ) * (1. + up*.164 + wave*.132);
  // 灯りの下と、灯りの間：客席に明るい溜まりと陰を作る（一様に照らすと、模様に見える）。
  float ang = atan( seat.x, -seat.z - 27. );
  vTone *= 0.66 + 0.46 * pow( 0.5 + 0.5 * cos( ang * 11.0 ), 1.5 );
  vCloth = a < 0.22 ? vec3( 1.7, 0.72, 0.55 ) : a < 0.36 ? vec3( 0.75, 0.95, 1.35 ) : a < 0.56 ? vec3( 1.6, 1.25, 0.70 ) : a < 0.70 ? vec3( 0.95, 1.2, 0.8 ) : vec3( 1.1 );
  vUp = position.y;
  vFar = 1.0 - exp( -max( length( to ) - 30.0, 0.0 ) * 0.004 );
  gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 );
}`,fragmentShader:`
${ue}
uniform sampler2D map;
uniform vec4 grade;
uniform float bloom;
uniform float burst;
varying vec2 vUv;
varying vec3 vTone;
varying vec3 vCloth;
varying float vUp;
varying float vFar;
varying float vBack;
void main() {
  vec4 t = texture2D( map, vUv );
  if ( t.a < 0.5 ) discard;
  // 服の暗い所だけに色を差す（肌と金の縁は変えない）。
  t.rgb = mix( t.rgb * mix( vCloth, vec3( 1.0 ), 0.25 ) + ( vCloth - 1.0 ) * 0.05, t.rgb, smoothstep( 0.30, 0.55, max( t.r, max( t.g, t.b ) ) ) );
  // 膝の側は、前の席の陰。
  vec3 c = t.rgb * vTone * mix( 0.42, 1.0, smoothstep( 0.05, 0.42, vUp ) ) * ( 0.72 + bloom * 0.34 );
  c += vec3( 0.42, 0.10, 0.01 ) * burst * ( 0.2 + dot( c, vec3( 0.5 ) ) );
  c = mix( c * grade.x, vec3( .24, .18, .19 ) * ( 0.62 + bloom * 0.4 ) + vec3( 0.22, 0.03, 0.0 ) * burst, min( vFar, 0.42 ) );
  // 近い桟敷は逆光。客席の肩と帽子の輪郭にだけ明かりを残す。
  c = mix(c, c*vec3(.54,.44,.41)*(.53+.71*vUp), vBack);
  c *= 0.78; // 主役は選手。客席は一段暗い所に居る。
  // 立った客の肌も、灯りに近い一番前の列も紙の上の色を残す。
  float light = max(c.r, max(c.g,c.b));
  float shoulder = max(0.,light-.71);
  c *= 1. - shoulder*shoulder*3.7/((1.+3.7*shoulder)*max(.001,light));
  // 影は藍へ寄せる：灯りの橙の中で、客席が一枚の茶色に見えないように。明るさは球場の中より一段落とす。
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  c = mix( c, vec3( l * 0.90, l * 0.94, l * 1.12 ) + vec3( 0.006, 0.005, 0.012 ), ( 1.0 - smoothstep( 0.04, 0.26, l ) ) * 0.40 );
  c = ( mix( vec3( l ), c, grade.y ) - 0.5 ) * grade.z + 0.5;
  gl_FragColor = printColor(vec4( clamp( mix( c, vec3( l * 1.2, l * 1.03, l * 0.8 ), grade.w ), 0.0, 1.0 ), 1.0 ));
}`})}const Lt=[{top:[-11,5.6,-17],foot:[-5.2,.1,-6.5],wide:[1.2,3.6],a:.8},{top:[-4.4,6,-20],foot:[-1.2,.1,-7],wide:[1.4,4],a:1},{top:[3.6,6,-20],foot:[3.4,.1,-7.5],wide:[1.3,3.4],a:.75},{top:[11,5.6,-17],foot:[7.4,.1,-5.5],wide:[1.1,3.8],a:.9}];function Vt(e){const t=[],o=[],r=[];Lt.forEach(({top:c,foot:s,wide:p,a:S},M)=>{for(const[z,C,P]of[[c,p[0],1],[s,p[1],0]])for(const a of[-1,1])t.push(z[0]+a*C/2,z[1],z[2]),o.push(a,P,S,M);const m=M*4;r.push(m,m+2,m+1,m+1,m+2,m+3)});for(let c=0;c<t.length;c++)t[c]*=c%3===1?3.1:3.9;e.forEach((c,s)=>{const p=t.length/3;for(const S of[1,0])for(const M of[-1,1])t.push(c.x,c.y,c.z),o.push(M,S,1,s+4);r.push(p,p+2,p+1,p+1,p+2,p+3)});const i=new We;return i.setAttribute("position",new Y(t,3)),i.setAttribute("at",new Y(o,4)),i.setIndex(r),i}function Ht(e,t){return new le({uniforms:{bloom:e.bloom,lights:e.lights,burst:e.burst,beacon:e.beacon,eruption:e.eruption,time:t},transparent:!0,depthWrite:!1,side:Fe,blending:et,toneMapped:!1,vertexShader:`
attribute vec4 at;
varying vec4 vAt;
uniform float beacon, time;
uniform vec2 eruption;
void main() {
  vAt = at;
  vec3 p = position;
  if (at.w > 3.5) {
    bool behind = dot(p.xz-vec2(0.,-27.), cameraPosition.xz-p.xz) > 0.;
    if (beacon < .5 || behind || p.z > -21.) { gl_Position = vec4(2.,2.,2.,1.); return; }
    vec2 axis = normalize(p.xz - vec2(0.,-27.));
    float a = sin(time*(beacon>1.5 ? 1.8 : .71) + at.w*2.52);
    vec3 hit = vec3(axis.x*15.+a*14.*axis.y,.09,-18.+axis.y*20.-a*14.*axis.x);
    vec3 side = normalize(cross(hit-p,cameraPosition-p));
    float span = mix(beacon>1.5 ? 4.2 : 7.2,1.4,at.y);
    p = mix(hit,p,at.y) + side*span*at.x;
    vAt.z = mix(.64,.85,eruption.y);
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`,fragmentShader:`
${ue}
uniform float bloom, lights, burst, time, beacon;
varying vec4 vAt;
void main() {
  // 縁は柔らかく、上は窓へ、下は床へ溶ける。中に細い筋が、ゆっくり揺れる。
  float edge = 1.0 - abs(vAt.x);
  edge = edge * edge * (3.0 - 2.0 * edge);
  float along = smoothstep(0.0, 0.3, vAt.y) * (1.0 - smoothstep(0.72, 1.0, vAt.y));
  float ray = 0.72 + 0.18 * sin(vAt.x * 9.0 + vAt.w * 2.1 + time * 0.23) + 0.1 * sin(vAt.x * 21.0 - time * 0.31);
  vec3 tint = mix(vec3(1.0, 0.66, 0.3), vec3(1.0, 0.26, 0.12), burst * 0.7);
  if (vAt.w>3.5) {
    along = smoothstep(.0,.23,vAt.y) * smoothstep(.0,.055,1.-vAt.y) * (.49 + .61 * vAt.y);
    tint = beacon > 1.5 ? vec3(1.,.145,.03) : vec3(.994,.84,.582);
  }
  gl_FragColor = printColor(vec4(tint * edge * along * ray * vAt.z * lights * (0.17 + bloom * 0.16), 1.0));
}`})}const ke=-27,Kt=[{part:"tower",angle:0,back:6,drop:1.6,scale:.05},...[-34,34,-78,78,146,-146].map(e=>({part:"floodlight",angle:e,back:2.2,drop:1.6,scale:.036})),...[-22,22,-50,50,-63,63].map(e=>({part:"lantern",angle:e,back:-.5,drop:0,scale:.013}))];function jt(e,t){const o=[],r=[],i=[],c=[],s=new tt,p=new ot,S=new y(0,1,0),M=new y,m=new y,z=new y,C=a=>Math.atan2(a.x,ke-a.z);for(const a of Kt){const v=at.degToRad(a.angle),g=x=>Math.abs(Math.atan2(Math.sin(C(x)-v),Math.cos(C(x)-v))),l=t.filter(x=>x.y>18).reduce((x,K)=>g(K)<g(x)?K:x),F=Math.hypot(l.x,l.z-ke)+a.back+(a.part==="lantern"?.1:14);M.set(Math.sin(v)*F,l.y-a.drop,ke-Math.cos(v)*F),p.setFromAxisAngle(S,-v);const A=a.part==="lantern"&&a.angle>0;s.compose(M,p,z.set(A?-a.scale:a.scale,a.scale,a.scale).multiplyScalar(a.part==="lantern"?1.9:3.1));const D=e[a.part],I=D.getAttribute("position"),$=D.getAttribute("color"),W=D.getIndex(),b=a.part==="floodlight"?new rt:null,T=r.length/3;for(let x=0;x<I.count;x++)m.fromBufferAttribute(I,x).applyMatrix4(s),b&&$.getW(x)>.5&&b.expandByPoint(m),r.push(m.x,m.y,m.z),i.push($.getX(x)*255,$.getY(x)*255,$.getZ(x)*255,$.getW(x)*255);b&&!b.isEmpty()&&o.push(b.getCenter(new y));for(let x=0;x<W.count;x+=3)c.push(T+W.getX(x),T+W.getX(x+(A?2:1)),T+W.getX(x+(A?1:2)))}const P=new We;return P.setAttribute("position",new Y(r,3)),P.setAttribute("paint",new st(i,4,!0)),P.setIndex(c),P.computeBoundingSphere(),{geometry:P,heads:o}}function Gt(e){return new le({uniforms:{grade:e.grade,bloom:e.bloom,lights:e.lights,burst:e.burst,eruption:e.eruption,beacon:e.beacon},toneMapped:!1,vertexShader:`
attribute vec4 paint;
varying vec4 vPaint;
varying vec3 vWorld;
void main() { vPaint = paint; vWorld = position; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`
${ue}
uniform vec4 grade;
uniform float bloom;
uniform float lights;
uniform float burst;
uniform vec2 eruption;
uniform float beacon;
varying vec4 vPaint;
varying vec3 vWorld;
void main() {
  if ((cameraPosition.y>18. && eruption.y<.5) || dot(vWorld.xz-vec2(0.,-27.),cameraPosition.xz-vWorld.xz)>0.) discard;
  vec3 n = normalize( cross( dFdx( vWorld ), dFdy( vWorld ) ) );
  // 球場の中から下で照り返す橙の灯りと、夜空のうすい明かり。
  vec3 toField = normalize( vec3( 0.0, 1.0, -27. ) - vWorld );
  float warm = max( dot( n, toField ), 0.0 ), sky = 0.5 + 0.5 * n.y;
  vec3 c = vPaint.rgb * ( vec3( 1.0, 0.80, 0.58 ) * warm * ( 0.62 + bloom * 0.3 ) + vec3( 0.22, 0.21, 0.24 ) * sky );
  c += vec3( 0.55, 0.14, 0.02 ) * burst * warm * 0.6;
  c = mix( c, vPaint.rgb * ( 0.82 + bloom * 0.34 ), vPaint.a * lights );
  if (vWorld.y > 22. && abs(vWorld.x) > 21.) {
    c = mix(c, beacon > 1.5 ? vec3(1.,.24,.055) : vec3(1.,.918,.692), .84 * vPaint.a);
  }
  c += vec3(.39,.126,.034) * eruption.x * max(0.,-n.z) * smoothstep(32.,75.,-vWorld.z);
  // 遠い所ほど、街の煙に沈む。
  c = mix( c, vec3( 0.24, 0.14, 0.09 ), 0.16 * ( 1.0 - vPaint.a ) );
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  c = mix( vec3( l ), c, grade.y );
  gl_FragColor = printColor(vec4( clamp( c, 0.0, 1.0 ), 1.0 ));
}`})}async function Yt(){try{const e=await new it().setMeshoptDecoder(ft).loadAsync(ht),t=o=>{const r=e.scene.getObjectByName(o);r.updateWorldMatrix(!0,!1);const i=r.geometry.getAttribute("position"),c=new ct(new Float32Array(i.count*3),3),s=new y;for(let p=0;p<i.count;p++)s.fromBufferAttribute(i,p).applyMatrix4(r.matrixWorld),c.setXYZ(p,s.x,s.y,s.z);return r.geometry.setAttribute("position",c)};return{tower:t("tower"),lantern:t("lantern"),floodlight:t("floodlight")}}catch(e){return console.warn("[球場] 外周の設備",e),null}}async function J(e){const t=await fetch(e);if(!t.ok||!(t.headers.get("content-type")??"").startsWith("image"))throw new Error(`球場の絵を読み込めませんでした: ${e}`);const o=await createImageBitmap(await t.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=new Be(o);return r.flipY=!1,r.colorSpace=nt,r.generateMipmaps=!0,r.minFilter=lt,r.anisotropy=4,r.needsUpdate=!0,r}const Se=new Map;function Ce(e){const t=mt[e];if(!t)return Promise.resolve(null);const o=Se.get(e);if(o)return o;const i=(async()=>{if(!t.endsWith(".svg"))return J(t);const c=new Image;c.src=t,await c.decode();const s=new Be(c);return s.anisotropy=4,s.needsUpdate=!0,s})().catch(()=>(Se.delete(e),null));return Se.set(e,i),i}let de=null,me,Pe=null;function Ie(){return de?Promise.resolve():(me=void 0,Pe??=Promise.all([J(gt),Ce("explosions"),J(bt),J(xt).catch(()=>null),J(wt),Yt()]).then(([e,t,o,r,i,c])=>{const s=Tt();s.uniforms.map.value=e,s.uniforms.homeClub.value=t,o.wrapS=De,s.uniforms.hallMap.value=o,r&&(r.wrapS=De),s.uniforms.arcadeMap.value=r??o;const p=Ot(),S={geometry:It(p.seats),material:Ut(s.uniforms)};S.material.uniforms.map.value=i;const M=c&&jt(c,p.eaves),m={geometry:Vt(M?.heads??[]),material:Ht(s.uniforms,S.material.uniforms.time)};de={shape:p,material:s,crowd:S,shafts:m,skyline:M&&{geometry:M.geometry,material:Gt(s.uniforms)}}}).catch(e=>{throw me=e,Pe=null,e}),Pe)}function Nt(){if(de)return de;throw me||Ie()}const se=new Map;function Xt(e){const t=(o,r)=>{const i=se.get(o);if(i?.id===r)return i.job;const c=J(`${ut}/${r}.webp`).then(s=>{if(se.get(o)?.id!==r){s.image.close();return}const p=Et().mesh.material.uniforms[o],S=p.value;p.value=s,S.dispose(),S.image instanceof ImageBitmap&&S.image.close()}).catch(s=>{console.warn("[球場] 空中の像",s),se.get(o)?.id===r&&se.delete(o)});return se.set(o,{id:r,job:c}),c};return Promise.all([e&&Ce(e),t("ours","home"),e?t("theirs",e):void 0]).then(()=>{})}const Ee=new Map;function Zt(e){let t=Ee.get(e);return t||(t=J(e).catch(()=>(Ee.delete(e),null)),Ee.set(e,t)),t}const sa=Object.freeze(Object.defineProperty({__proto__:null,clubCrest:Ce,loadLaser:Xt,loadStage:Ie,loadWorldStands:Zt,readStage:Nt},Symbol.toStringTag,{value:"Module"}));export{Wt as F,zt as M,ue as P,yt as S,Zt as a,Q as b,Ce as c,aa as d,Xt as e,Ie as f,sa as g,Et as l,oa as m,ra as o,Nt as r,ta as s};
