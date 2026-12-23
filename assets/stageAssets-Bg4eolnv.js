import{P as et,c,p as be,F as C,d as G,R as Oe,X as Ye,g as ae,D as Ue,I as tt,m as ve,Y as Re,z as He,Z as ot,K as at,v as Me,Q as nt,_ as rt,$ as st,a0 as ct,a1 as it,a2 as lt,r as vt}from"./three.module-B1ExTQFh.js";import{G as ft,M as mt}from"./meshopt_decoder.module-Cfx10aOO.js";import{T as ut,U as pt,V as dt,X as gt,Y as ht}from"./index-ChmP0P9F.js";const j={px:0,py:12,pz:16,tx:0,ty:0,tz:-6,fov:24},wt=1280/674,je=1280*1143/2048,Ge=(je-674)/2,We=674/je;function xt(){const t=new et(j.fov,wt,.1,200);return t.position.set(j.px,j.py,j.pz),t.lookAt(j.tx,j.ty,j.tz),t.updateMatrixWorld(!0),t}const Te=[{foot:[77,226],top:194},{foot:[133,206],top:165},{foot:[240,178],top:137},{foot:[320,157],top:120},{foot:[413,131],top:106},{foot:[550,121],top:97},{foot:[640,121],top:97}],yt=[[88,262],[12,458],[64,552],[168,694],[205,760]],Ce=new G,De=new Oe,bt=new Ye(new c(0,1,0),0);function Le([t,o],r){return Ce.set(t/1280*2-1,-((o-Ge)/674*2-1)),De.setFromCamera(Ce,r),De.ray.intersectPlane(bt,new c)}function Mt(t,o,r){const n=new c;let f=0,l=12;for(let i=0;i<24;i++){const v=(f+l)/2;n.set(t.x,v,t.z).project(r),(1-n.y)/2*674+Ge>o?f=v:l=v}return(f+l)/2}function fe(t){return new c(t.x,0,t.z+5).normalize()}const T={ground:0,wall:1,ledge:1.5,stand:2,facade:3,roof:4,sky:5},P={ledge:.45,rows:8,tread:.4,step:.255},At=.62,$e=4,zt=$e*1.5,Be=.34,me=-4.7;function St(t){const o=[],r=[],n=[],f=[],l=[],i=[],v=[];let A=0;const b=new c(0,2,-5),S=new c,w=new c,D=new c,h=[],L=(e,s,p,d,M=s,x=[0,0,0],g=b)=>{S.crossVectors(w.subVectors(e[1],e[0]),D.subVectors(e[2],e[0]));const R=S.dot(w.subVectors(g,e[0]))>0;for(const a of R?[0,1,2]:[0,2,1])o.push(e[a].x,e[a].y,e[a].z),r.push(s[a].x,s[a].y,s[a].z),n.push(M[a].x,M[a].y,M[a].z),f.push(p),l.push(d[a]),i.push(x[a])},O=(e,s,p,d,M,x=0,g=1,R=!1,a,F=0,z=0,m=b)=>{const H=[e,s,p,d],y=R?H.map(N=>new c(-N.x,N.y,2*me-N.z)):H;L([y[0],y[1],y[2]],[e,s,p],M,[x,x,g],a&&[a[0],a[1],a[2]],[F,z,z],m),L([y[0],y[2],y[3]],[e,p,d],M,[x,g,g],a&&[a[0],a[2],a[3]],[F,z,F],m)},$=e=>new c(-e.x,e.y,e.z),Y=Te.map(e=>Le(e.foot,t)),K=Te.map((e,s)=>Mt(Y[s],e.top,t)),U=[...Y,...Y.slice(0,-1).reverse().map($)],Q=[...K,...K.slice(0,-1).reverse()],k=yt.map(e=>Le(e,t)),_=[...k.slice().reverse(),...U,...k.map($)],W=k.length,u=e=>e<W||e>=W+U.length,J=e=>u(e)?At:Q[e-W],Ne=new c(0,0,-5),Ae=16,ee=[new c(_[0].x-3,0,Ae),..._,new c(_[_.length-1].x+3,0,Ae)];for(let e=0;e<ee.length;e++){const s=[Ne,ee[(e+1)%ee.length],ee[e]];L(s,s,T.ground,[0,0,0])}const Xe=e=>{const s=_[e],p=J(e),d=fe(s),M=s.clone().addScaledVector(d,P.ledge+P.rows*P.tread).setY(p+P.rows*P.step),x=M.clone().setY(M.y+$e),g=x.clone().addScaledVector(d,-1.1).setY(x.y+.12),R=g.clone().setY(g.y+.34);return[s.clone().setY(0),s.clone().setY(p),s.clone().addScaledVector(d,P.ledge).setY(p+.04),M,x,g,R,x.clone().addScaledVector(d,9).setY(R.y+2.6)]},B=_.map((e,s)=>Xe(s)),E=[0];for(let e=1;e<B.length;e++)E.push(E[e-1]+B[e][3].distanceTo(B[e-1][3]));const Ze=E[W+Y.length-1],ze=e=>(E[e]-Ze)/zt+.5,qe=(e,s)=>{const p=fe(_[e]),d=fe(_[e+1]),M=B[e][2],x=B[e+1][2],g=(a,F,z,m)=>a.clone().addScaledVector(F,z).setY(a.y+m),R=a=>s?new c(-a.x,a.y,2*me-a.z):a;for(let a=0;a<P.rows;a++){const F=a*P.tread,z=F+P.tread,m=a*P.step,H=m+P.step,y=[g(M,p,F,m),g(x,d,F,m),g(x,d,F,H),g(M,p,F,H)],N=[g(x,d,z,H),g(M,p,z,H)],Fe=R(y[0].clone().addScaledVector(p,-2).add(new c(0,3,0)));O(y[0],y[1],y[2],y[3],T.stand,a+.02,a+.5,s,void 0,E[e],E[e+1],Fe),O(y[3],y[2],N[0],N[1],T.stand,a+.5,a+.98,s,void 0,E[e],E[e+1],Fe);const re=y[3].distanceTo(y[2]),se=Math.max(1,Math.floor(re/Be));for(let ce=0;ce<se;ce++){const ie=(ce+.5)/se;if(re>3&&Math.abs(ie-.5)*re<Be*.55)continue;A++;const Pe=Math.abs(Math.sin(A*12.9898+a*78.233)*43758.5453)%1,Je=Math.abs(Math.sin(A*39.346+1.7)*24634.634)%1;if(Pe<.05)continue;const Z=p.clone().lerp(d,ie).normalize(),le=R(y[3].clone().lerp(y[2],Math.min(1,Math.max(0,ie+(Je-.5)*.3/se))).addScaledVector(Z,P.tread*(.35+Pe*.3)));v.push({x:le.x,y:le.y,z:le.z,faceX:s?Z.x:-Z.x,faceZ:s?Z.z:-Z.z,row:a/(P.rows-1)})}}},Qe=[T.wall,T.ledge,null,T.facade,T.roof,T.roof,T.roof],Se=(e,s)=>{const p=B[e],d=B[e+1],M=u(e)||u(e+1)?W+2+e%4:-1,x=B[M],g=B[M+1];Qe.forEach((z,m)=>{z===null?qe(e,s):O(p[m],d[m],d[m+1],p[m+1],z,m/7,(m+1)/7,s,x&&g&&[x[m],g[m],g[m+1],x[m+1]],ze(e),ze(e+1))});const R=p[5],a=d[5],F=Math.max(1,Math.round(R.distanceTo(a)/.62));for(let z=0;z<F;z++){const m=R.clone().lerp(a,(z+.5)/F).add(new c(0,-.06,0));h.push(s?new c(-m.x,m.y,2*me-m.z):m)}};for(let e=0;e<_.length-1;e++)Se(e,!1);for(let e=W;e<W+U.length-1;e++)Se(e,!0);const _e=60,ne=20;for(let e=0;e<ne;e++){const s=(p,d)=>new c(Math.sin(p/ne*Math.PI*2)*_e,d,-5+Math.cos(p/ne*Math.PI*2)*_e);O(s(e,-2),s(e+1,-2),s(e+1,46),s(e,46),T.sky)}const I=new be;return I.setAttribute("position",new C(o,3)),I.setAttribute("artPos",new C(r,3)),I.setAttribute("nearPos",new C(n,3)),I.setAttribute("kind",new C(f,1)),I.setAttribute("rise",new C(l,1)),I.setAttribute("along",new C(i,1)),I.computeBoundingSphere(),{geometry:I,eaves:h,seats:v}}const _t=12,Ft=8,ue=24,Pt="vec3( 0.0, 0.0, -3.5 )",Rt=2.6,Wt=.6;function Tt(t){const o=new tt;o.setAttribute("position",new C([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),o.setIndex([0,1,2,0,2,3]);const r=new Float32Array(t.length*3),n=new Float32Array(t.length*4),f=new Float32Array(t.length*2),l=[];return t.forEach((i,v)=>{const A=w=>Math.abs(Math.sin((v+1)*w)*43758.5453)%1,b=new Set;for(let w=0;w<v;w++)Math.hypot(t[w].x-i.x,t[w].z-i.z)<Rt&&b.add(l[w]);let S=Math.floor(A(12.9898)*ue);for(let w=0;w<ue&&b.has(S);w++)S=(S+7)%ue;l.push(S),r.set([i.x,i.y,i.z],v*3),n.set([S,A(78.233),A(39.425),i.row],v*4),f.set([i.faceX,i.faceZ],v*2)}),o.setAttribute("seat",new ve(r,3)),o.setAttribute("who",new ve(n,4)),o.setAttribute("face",new ve(f,2)),o.instanceCount=t.length,o}function Ct(t){const o={map:{value:null},time:{value:0},beat:{value:0},cheer:{value:new G},sag:{value:0},grade:t.grade,bloom:t.bloom,burst:t.burst};return new ae({uniforms:o,toneMapped:!1,side:Ue,vertexShader:`
attribute vec3 seat;
attribute vec4 who;
attribute vec2 face;
uniform float time;
uniform float beat;
uniform vec2 cheer;
uniform float sag;
varying vec2 vUv;
varying vec3 vTone;
varying vec3 vCloth;
varying float vUp;
varying float vFar;
void main() {
  vec3 to = cameraPosition - seat;
  // 真後ろから見る席は描かない（低いカメラは、本塁の裏の客席の外に居る）。斜め後ろまでは、横の姿で見せる。
  float off = length( to.xz );
  // 引きの画（高いカメラ）では、すぐ手前の席も描かない。画面の隅に、選手より大きい頭だけが浮く。
  if ( off < ( cameraPosition.y > 4.0 ? 11.5 : 2.6 ) || dot( face, to.xz ) < -0.5 * off ) { gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 ); return; }
  float id = who.x, a = who.y, b = who.z, row = who.w;
  // 沸く：真ん中から両脇へ波が走る。ふだんも、数人は立って叫んでいる。
  float wave = step( abs( seat.x ) * 0.035 + a * 0.22, cheer.y );
  float up = max( step( a * 0.96 + 0.02, cheer.x ) * wave, step( 0.93, sin( time * ( 0.35 + b * 0.3 ) + a * 40.0 ) ) );
  up *= 1.0 - step( 0.3, sag );
  float hop = up * abs( sin( time * ( 6.2 + a * 1.6 ) + b * 6.3 ) ) * 0.085 + beat * 0.022 * step( 0.45, b );
  float lean = sin( time * ( 0.7 + a * 0.6 ) + b * 6.3 ) * 0.018 * ( 1.0 + up * 2.0 );
  vec3 right = normalize( vec3( to.z, 0.0, -to.x ) );
  float size = ${Wt.toFixed(2)} * ( 0.95 + a * 0.13 ) * clamp( off / 23.0, 0.70, 1.0 ); // 横の近い席は控えめに（すぐ前の野手の頭と同じ大きさに見えないように）
  vec3 p = seat + right * ( position.x + lean * position.y ) * size;
  p.y += position.y * size + hop - sag * 0.07 - 0.05 + up * 0.03;
  // 内野が、画面のどちら側にあるか（-1＝左 〜 1＝右）。正面に近ければ正面の姿、横なら横の姿を、その側へ向ける。
  float turn = dot( normalize( ( ${Pt} - seat ) * vec3( 1.0, 0.0, 1.0 ) ), right );
  float sideways = step( 0.36, abs( turn ) );
  float flip = mix( step( 0.5, b ), step( turn, 0.0 ), sideways );
  flip = mix( position.x + 0.5, 0.5 - position.x, flip );
  vec2 cell = vec2( mod( id, 6.0 ) + step( 0.5, up ) * 6.0, floor( id / 6.0 ) + sideways * 4.0 );
  vUv = vec2( ( cell.x + mix( 0.012, 0.988, flip ) ) / ${_t.toFixed(1)}, 1.0 - ( cell.y + mix( 0.985, 0.015, position.y ) ) / ${Ft.toFixed(1)} );
  // 一人ずつ服の濃さを違え、奥の段ほど陰に入れる。沸いた人は灯りを受ける。
  vTone = mix( vec3( 1.06, 0.98, 0.90 ), vec3( 0.86, 0.88, 0.98 ), b ) * ( 0.98 + a * 0.30 ) * ( 1.0 - row * 0.38 ) * ( 1.0 + up * 0.22 );
  // 灯りの下と、灯りの間：客席に明るい溜まりと陰を作る（一様に照らすと、模様に見える）。
  float ang = atan( seat.x, -seat.z - 5.0 );
  vTone *= 0.66 + 0.46 * pow( 0.5 + 0.5 * cos( ang * 11.0 ), 1.5 );
  vCloth = a < 0.22 ? vec3( 1.7, 0.72, 0.55 ) : a < 0.36 ? vec3( 0.75, 0.95, 1.35 ) : a < 0.56 ? vec3( 1.6, 1.25, 0.70 ) : a < 0.70 ? vec3( 0.95, 1.2, 0.8 ) : vec3( 1.1 );
  vUp = position.y;
  vFar = 1.0 - exp( -max( length( to ) - 9.0, 0.0 ) * 0.020 );
  gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 );
}`,fragmentShader:`
uniform sampler2D map;
uniform vec4 grade;
uniform float bloom;
uniform float burst;
varying vec2 vUv;
varying vec3 vTone;
varying vec3 vCloth;
varying float vUp;
varying float vFar;
void main() {
  vec4 t = texture2D( map, vUv );
  if ( t.a < 0.5 ) discard;
  // 服の暗い所だけに色を差す（肌と金の縁は変えない）。
  t.rgb = mix( t.rgb * mix( vCloth, vec3( 1.0 ), 0.25 ) + ( vCloth - 1.0 ) * 0.05, t.rgb, smoothstep( 0.30, 0.55, max( t.r, max( t.g, t.b ) ) ) );
  // 膝の側は、前の席の陰。
  vec3 c = t.rgb * vTone * mix( 0.42, 1.0, smoothstep( 0.05, 0.42, vUp ) ) * ( 0.72 + bloom * 0.34 );
  c += vec3( 0.42, 0.10, 0.01 ) * burst * ( 0.2 + dot( c, vec3( 0.5 ) ) );
  c = mix( c * grade.x, vec3( 0.36, 0.20, 0.10 ) * ( 0.62 + bloom * 0.4 ) + vec3( 0.22, 0.03, 0.0 ) * burst, min( vFar, 0.42 ) );
  c *= 0.86; // 主役は選手。客席は一段暗い所に居る。
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  // 影は藍へ寄せる：灯りの橙の中で、客席が一枚の茶色に見えないように。明るさは球場の中より一段落とす。
  c = mix( c, vec3( l * 0.90, l * 0.94, l * 1.12 ) + vec3( 0.006, 0.005, 0.012 ), ( 1.0 - smoothstep( 0.04, 0.26, l ) ) * 0.40 );
  c = ( mix( vec3( l ), c, grade.y ) - 0.5 ) * grade.z + 0.5;
  gl_FragColor = vec4( clamp( mix( c, vec3( l * 1.2, l * 1.03, l * 0.8 ), grade.w ), 0.0, 1.0 ), 1.0 );
}`})}const Dt=`
attribute float kind;
attribute float rise;
attribute float along;
varying float vAlong;
attribute vec3 artPos;
attribute vec3 nearPos;
varying vec4 vNear;
varying float vAway;
uniform mat4 refMatrix;
varying float vRise;
varying vec4 vRef;
varying vec3 vWorld;
varying float vKind;
void main() {
  vec4 w = modelMatrix * vec4( position, 1.0 );
  vWorld = w.xyz;
  vKind = kind;
  vRise = rise;
  vAlong = along;
  vRef = refMatrix * vec4( artPos, 1.0 );
  vNear = refMatrix * vec4( nearPos, 1.0 );
  // 横の塀は、元の絵では画面の端に細く描いてあるだけなので、外野の正面の塀の絵を借りる。
  vAway = distance( artPos, nearPos ) > 0.01 ? 1.0 : 0.0;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Lt=`
uniform sampler2D map;
uniform sampler2D bloomMap;
uniform sampler2D worldMap;
uniform sampler2D hallMap;
varying float vAlong;
uniform float worldMix;
uniform vec4 grade;
uniform float bloom;
uniform float burst;
uniform vec3 showTint;
uniform vec3 showHeat;
uniform vec4 showWave;
uniform vec3 showRays;
uniform vec2 bases[4];
uniform vec3 onBase;
uniform float laneT;
varying vec4 vRef;
varying vec4 vNear;
varying float vAway;
varying vec3 vWorld;
varying float vKind;
varying float vRise;
// 遠いほど、煙と灯りの混じった空気に沈む。
vec3 air( vec3 c ) {
  float far = 1.0 - exp( -max( distance( vWorld, cameraPosition ) - 24.0, 0.0 ) * 0.020 );
  return mix( c, vec3( 0.36, 0.20, 0.10 ) * ( 0.62 + bloom * 0.4 ) + vec3( 0.22, 0.03, 0.0 ) * burst, min( far, 0.42 ) );
}
// 走者のいる塁：塁が灯り、次の塁へ光の粒が走る。
vec3 lane( vec2 g, vec2 a, vec2 b, float on ) {
  if ( on < 0.01 ) return vec3( 0.0 );
  vec2 ab = b - a, ag = g - a;
  float len = length( ab ), k = clamp( dot( ag, ab ) / ( len * len ), 0.0, 1.0 ), d = length( ag - ab * k );
  float dash = smoothstep( 0.35, 0.95, sin( ( k * len - laneT ) * 5.2 ) * 0.5 + 0.5 );
  float line = exp( -d * d * 42.0 ) * ( 0.22 + dash * 0.9 ) + exp( -d * d * 5.0 ) * 0.16;
  float bag = length( ag ), ring = abs( bag - 0.62 );
  return vec3( 1.0, 0.66, 0.22 ) * on * ( line + exp( -bag * bag * 1.6 ) * 0.75 + exp( -ring * ring * 60.0 ) * 0.6 );
}
// 床に映る電飾の見せ場。弱い GPU のために、使っていない光は計算しない。
vec3 show( vec2 g ) {
  vec3 s = lane( g, bases[1], bases[2], onBase.x ) + lane( g, bases[2], bases[3], onBase.y ) + lane( g, bases[3], bases[0], onBase.z );
  vec2 c = g - vec2( 0.0, -4.6 );
  float r = length( c );
  if ( showHeat.x > 0.01 ) {
    float w = ( r - showHeat.y ) / 0.85;
    s += showTint * showHeat.x * ( exp( -w * w ) * showHeat.z + 0.10 + 0.24 * smoothstep( 3.0, 9.5, r ) );
  }
  if ( showWave.w > 0.01 ) {
    float w = distance( g, showWave.xy ) - showWave.z;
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
void main() {
  if ( vKind > 4.5 ) {
    // 夜空：街の灯りで焼けた煙と、薄い雲。
    float a = atan( vWorld.x, -vWorld.z - 5.0 );
    float h = clamp( vWorld.y / 34.0, 0.0, 1.0 );
    float cloud = noise( vec2( a * 5.0, h * 9.0 ) ) * 0.6 + noise( vec2( a * 13.0 + 4.0, h * 22.0 ) ) * 0.4;
    vec3 sky = mix( vec3( 0.36, 0.17, 0.075 ), vec3( 0.075, 0.06, 0.075 ), smoothstep( 0.0, 0.75, h ) );
    sky += vec3( 0.16, 0.075, 0.03 ) * smoothstep( 0.42, 0.85, cloud ) * ( 1.0 - h );
    sky += vec3( 0.5, 0.16, 0.02 ) * burst * ( 1.0 - h ) * ( 0.4 + cloud * 0.6 );
    float g0 = dot( sky, vec3( 0.2126, 0.7152, 0.0722 ) );
    gl_FragColor = vec4( mix( vec3( g0 ), sky, grade.y ), 1.0 );
    return;
  }
  if ( vKind > 3.5 ) {
    // 軒と屋根：暗い瓦。縁だけ真鍮が灯りを拾う。
    float edge = smoothstep( 0.80, 0.857, vRise ) * ( 1.0 - smoothstep( 0.857, 0.875, vRise ) );
    vec3 roof = mix( vec3( 0.10, 0.065, 0.045 ), vec3( 0.045, 0.034, 0.034 ), smoothstep( 0.86, 1.0, vRise ) );
    roof += vec3( 0.62, 0.42, 0.18 ) * edge * ( 0.7 + bloom * 0.5 );
    roof += vec3( 0.35, 0.09, 0.01 ) * burst * 0.5;
    gl_FragColor = vec4( roof, 1.0 );
    return;
  }
  if ( vKind > 1.75 ) {
    vec3 c;
    if ( vKind < 2.5 ) {
      // 段々の席：蹴上げは暗い木、段鼻に真鍮の細い線、座面は臙脂の布。奥の段ほど暗い。
      float row = floor( vRise ), f = vRise - row;
      float grain = 0.82 + 0.3 * noise( vec2( vAlong * 3.0, row * 7.0 + f * 9.0 ) );
      vec3 wood = vec3( 0.13, 0.078, 0.05 ) * grain, cloth = vec3( 0.20, 0.055, 0.042 ) * grain;
      c = mix( wood * ( 0.45 + f * 1.1 ), cloth, smoothstep( 0.52, 0.56, f ) );
      c += vec3( 0.42, 0.28, 0.11 ) * smoothstep( 0.42, 0.46, f ) * ( 1.0 - smoothstep( 0.51, 0.54, f ) ) * ( 0.5 + bloom * 0.6 );
      c *= 1.15 - row * 0.09;
      if ( row < 0.5 && f < 0.5 ) {
        // 最前列の手すり：臙脂の幕を半円にたぐり、金の房で縁取る。
        float t = vAlong * 1.05, u = fract( t ) - 0.5, y = 1.0 - f * 2.0;
        float hem = 0.88 - 1.15 * u * u, fold = 0.72 + 0.28 * sin( u * 26.0 + y * 3.0 * sign( u ) );
        vec3 drape = vec3( 0.46, 0.085, 0.05 ) * fold * ( 1.05 - y * 0.35 );
        float gold = smoothstep( hem - 0.13, hem - 0.10, y ) * ( 0.75 + 0.25 * sin( t * 230.0 ) );
        drape = mix( drape, vec3( 0.80, 0.56, 0.24 ), max( gold, 1.0 - smoothstep( 0.05, 0.08, y ) ) );
        drape = mix( drape, vec3( 0.95, 0.70, 0.34 ), 1.0 - smoothstep( 0.045, 0.06, length( vec2( ( abs( u ) - 0.5 ) * 0.9, ( y - 0.16 ) * 0.3 ) ) ) );
        c = mix( vec3( 0.07, 0.045, 0.035 ), drape * ( 0.62 + bloom * 0.5 ), 1.0 - smoothstep( hem, hem + 0.03, y ) );
      }
    } else {
      vec2 huv = vec2( vAlong, clamp( vRise * 7.0 - 3.0, 0.0, 1.0 ) );
      c = texture2D( hallMap, huv ).rgb;
      // 窓と提灯は、曲と拍に合わせて強まる。暗い所は変えない。
      float lum = max( c.r, max( c.g, c.b ) );
      c = mix( c, showTint * lum, showHeat.x * 0.7 * smoothstep( 0.35, 0.8, lum ) );
      c *= 0.60 + bloom * 0.26 * smoothstep( 0.35, 0.8, lum );
      c *= 0.78 + 0.22 * smoothstep( 0.0, 0.2, huv.y );
    }
    c += vec3( 0.40, 0.09, 0.01 ) * burst * ( 0.25 + dot( c, vec3( 0.6 ) ) );
    c = air( c * grade.x );
    float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
    c = ( mix( vec3( l ), c, grade.y ) - 0.5 ) * grade.z + 0.5;
    gl_FragColor = vec4( clamp( mix( c, vec3( l * 1.2, l * 1.03, l * 0.8 ), grade.w ), 0.0, 1.0 ), 1.0 );
    return;
  }
  vec2 uv = vRef.xy / vRef.w * 0.5 + 0.5;
  uv.y = 0.5 + ( uv.y - 0.5 ) * ${We.toFixed(5)};
  // 絵の外：端の色を引き延ばさず、夜の暗がりへ沈める。
  vec2 over = max( max( -uv, uv - 1.0 ), 0.0 );
  float out_ = clamp( ( over.x + over.y ) * 9.0, 0.0, 1.0 );
  vec3 art = texture2D( map, clamp( uv, 0.002, 0.998 ) ).rgb;
  // 世界線の外野：内野の芝と白線は残し、外側だけを替える（前の CSS の mask と同じ楕円）。
  if ( worldMix > 0.0 ) {
    vec2 sc = vRef.xy / vRef.w * 0.5 + 0.5;
    float ring = length( ( vec2( sc.x, 1.0 - sc.y ) - vec2( 0.5, 0.79 ) ) / vec2( 0.63, 0.75 ) );
    art = mix( art, texture2D( worldMap, clamp( uv, 0.002, 0.998 ) ).rgb, smoothstep( 0.57, 0.68, ring ) * worldMix );
  }
  vec3 glow = texture2D( bloomMap, clamp( uv, 0.0, 1.0 ) ).rgb;
  vec3 night = mix( vec3( 0.085, 0.055, 0.04 ), vec3( 0.03, 0.022, 0.024 ), clamp( ( vWorld.y - 3.0 ) * 0.16, 0.0, 1.0 ) );
  vec3 c = mix( art, night, smoothstep( 0.0, 1.0, out_ ) );
  if ( vAway > 0.0 ) {
    vec2 nv = vNear.xy / vNear.w * 0.5 + 0.5;
    nv.y = 0.5 + ( nv.y - 0.5 ) * ${We.toFixed(5)};
    float past = smoothstep( 0.0, 1.0, clamp( ( nv.y - 0.965 ) * 14.0, 0.0, 1.0 ) );
    nv = clamp( nv, 0.002, 0.998 );
    vec3 lent = texture2D( map, nv ).rgb;
    if ( worldMix > 0.0 ) lent = mix( lent, texture2D( worldMap, nv ).rgb, worldMix );
    // 主役は内野。脇の客席は一段落とす。
    c = mix( c, mix( lent * 0.72, night, past ), vAway );
    glow = mix( glow, texture2D( bloomMap, nv ).rgb * 0.6, vAway );
    out_ = mix( out_, past, vAway );
  }
  // 段の色付け（CSS の brightness / saturate / contrast / sepia と同じ並び）
  c *= grade.x;
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  c = mix( vec3( l ), c, grade.y );
  c = ( c - 0.5 ) * grade.z + 0.5;
  c = mix( c, vec3( l * 1.2, l * 1.03, l * 0.8 ), grade.w );
  c = clamp( c, 0.0, 1.0 );
  // 局面の期待度：絵に描いてある電球と金の線も、その色で灯る（芝と土はそのまま）。
  c = mix( c, showTint * max( c.r, c.g ) * 1.12, min( showHeat.x * 2.4, 1.0 ) * smoothstep( 0.60, 0.86, c.r ) * smoothstep( 0.16, 0.40, c.r - c.b ) );
  // 灯りの溜まり：内野を照らし、外と手前は落とす。芝は緑を起こす（全部が同じ茶色に沈むと、選手も客席も床も見分けが付かない）。
  if ( vWorld.y < 0.06 ) {
    vec2 q = ( vWorld.xz - vec2( 0.0, -4.6 ) ) / vec2( 9.5, 7.6 );
    float pool = exp( -dot( q, q ) );
    float turf = smoothstep( -0.015, 0.045, c.g - c.r * 0.93 );
    c = mix( c, vec3( c.r * 0.66, c.g * 1.12, c.b * 0.92 ), turf * 0.85 );
    c *= 0.70 + 0.72 * pool;
    c += vec3( 0.050, 0.034, 0.012 ) * pool;
  }
  // 電飾のにじみ（スクリーン合成）
  // 局面の期待度：絵に描いてある灯りごと、その色へ染まる。
  glow = mix( glow, max( glow.r, glow.g ) * showTint * 1.25, min( showHeat.x * 2.4, 0.95 ) );
  vec3 g = clamp( glow * bloom * 0.62 * ( 1.0 - out_ ), 0.0, 1.0 );
  c = 1.0 - ( 1.0 - c ) * ( 1.0 - g );
  if ( vWorld.y < 0.06 ) c = 1.0 - ( 1.0 - c ) * ( 1.0 - clamp( show( vWorld.xz ) * 0.8, 0.0, 0.92 ) );
  // 爆裂の回：奥から赤く灯る
  float far_ = clamp( ( -vWorld.z - 4.0 ) / 16.0, 0.0, 1.0 );
  c = 1.0 - ( 1.0 - c ) * ( 1.0 - vec3( 0.62, 0.16, 0.03 ) * burst * ( 0.55 + far_ * 0.45 ) );
  gl_FragColor = vec4( air( c ), 1.0 );
}`;function Bt(t){const o={map:{value:null},bloomMap:{value:null},hallMap:{value:null},worldMap:{value:null},worldMix:{value:0},refMatrix:{value:new He().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)},grade:{value:new Re(1.16,1.06,1,.06)},bloom:{value:.6},lights:{value:1},burst:{value:0},showTint:{value:new c(1,.6,.24)},showHeat:{value:new c},showWave:{value:new Re},showRays:{value:new c},bases:{value:[new G,new G,new G,new G]},onBase:{value:new c},laneT:{value:0}};return new ae({uniforms:o,vertexShader:Dt,fragmentShader:Lt,side:ot,toneMapped:!1})}const kt=[{top:[-11,5.6,-17],foot:[-5.2,.1,-6.5],wide:[1.2,3.6],a:.8},{top:[-4.4,6,-20],foot:[-1.2,.1,-7],wide:[1.4,4],a:1},{top:[3.6,6,-20],foot:[3.4,.1,-7.5],wide:[1.3,3.4],a:.75},{top:[11,5.6,-17],foot:[7.4,.1,-5.5],wide:[1.1,3.8],a:.9}];function Et(){const t=[],o=[],r=[];kt.forEach(({top:f,foot:l,wide:i,a:v},A)=>{for(const[S,w,D]of[[f,i[0],1],[l,i[1],0]])for(const h of[-1,1])t.push(S[0]+h*w/2,S[1],S[2]),o.push(h,D,v,A);const b=A*4;r.push(b,b+2,b+1,b+1,b+2,b+3)});const n=new be;return n.setAttribute("position",new C(t,3)),n.setAttribute("at",new C(o,4)),n.setIndex(r),n}function It(t,o){return new ae({uniforms:{bloom:t.bloom,lights:t.lights,burst:t.burst,time:o},transparent:!0,depthWrite:!1,side:Ue,blending:at,toneMapped:!1,vertexShader:`
attribute vec4 at;
varying vec4 vAt;
void main() { vAt = at; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform float bloom, lights, burst, time;
varying vec4 vAt;
void main() {
  // 縁は柔らかく、上は窓へ、下は床へ溶ける。中に細い筋が、ゆっくり揺れる。
  float edge = 1.0 - abs(vAt.x);
  edge = edge * edge * (3.0 - 2.0 * edge);
  float along = smoothstep(0.0, 0.3, vAt.y) * (1.0 - smoothstep(0.72, 1.0, vAt.y));
  float ray = 0.72 + 0.18 * sin(vAt.x * 9.0 + vAt.w * 2.1 + time * 0.23) + 0.1 * sin(vAt.x * 21.0 - time * 0.31);
  vec3 tint = mix(vec3(1.0, 0.66, 0.3), vec3(1.0, 0.26, 0.12), burst * 0.7);
  gl_FragColor = vec4(tint * edge * along * ray * vAt.z * lights * (0.17 + bloom * 0.16), 1.0);
}`})}const pe=-5,Vt=[{part:"tower",angle:0,back:6,drop:1.6,scale:.05},...[-34,34,-78,78,146,-146].map(t=>({part:"floodlight",angle:t,back:2.2,drop:1.6,scale:.036})),...[-22,22,-50,50,-63,63].map(t=>({part:"lantern",angle:t,back:-.5,drop:0,scale:.013}))];function Ot(t,o){const r=[],n=[],f=[],l=new He,i=new nt,v=new c(0,1,0),A=new c,b=new c,S=new c,w=h=>Math.atan2(h.x,pe-h.z);for(const h of Vt){const L=Me.degToRad(h.angle),O=u=>Math.abs(Math.atan2(Math.sin(w(u)-L),Math.cos(w(u)-L))),$=o.reduce((u,J)=>O(J)<O(u)?J:u),Y=Math.hypot($.x,$.z-pe)+h.back;A.set(Math.sin(L)*Y,$.y-h.drop,pe-Math.cos(L)*Y),i.setFromAxisAngle(v,-L);const K=h.part==="lantern"&&h.angle>0;l.compose(A,i,S.set(K?-h.scale:h.scale,h.scale,h.scale));const U=t[h.part],Q=U.getAttribute("position"),k=U.getAttribute("color"),_=U.getIndex(),W=r.length/3;for(let u=0;u<Q.count;u++)b.fromBufferAttribute(Q,u).applyMatrix4(l),r.push(b.x,b.y,b.z),n.push(k.getX(u)*255,k.getY(u)*255,k.getZ(u)*255,k.getW(u)*255);for(let u=0;u<_.count;u+=3)f.push(W+_.getX(u),W+_.getX(u+(K?2:1)),W+_.getX(u+(K?1:2)))}const D=new be;return D.setAttribute("position",new C(r,3)),D.setAttribute("paint",new rt(n,4,!0)),D.setIndex(f),D.computeBoundingSphere(),D}function Yt(t){return new ae({uniforms:{grade:t.grade,bloom:t.bloom,lights:t.lights,burst:t.burst},toneMapped:!1,vertexShader:`
attribute vec4 paint;
varying vec4 vPaint;
varying vec3 vWorld;
void main() { vPaint = paint; vWorld = position; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`
uniform vec4 grade;
uniform float bloom;
uniform float lights;
uniform float burst;
varying vec4 vPaint;
varying vec3 vWorld;
void main() {
  vec3 n = normalize( cross( dFdx( vWorld ), dFdy( vWorld ) ) );
  // 球場の中から下で照り返す橙の灯りと、夜空のうすい明かり。
  vec3 toField = normalize( vec3( 0.0, 1.0, -5.0 ) - vWorld );
  float warm = max( dot( n, toField ), 0.0 ), sky = 0.5 + 0.5 * n.y;
  vec3 c = vPaint.rgb * ( vec3( 1.0, 0.80, 0.58 ) * warm * ( 0.62 + bloom * 0.3 ) + vec3( 0.22, 0.21, 0.24 ) * sky );
  c += vec3( 0.55, 0.14, 0.02 ) * burst * warm * 0.6;
  c = mix( c, vPaint.rgb * ( 0.82 + bloom * 0.34 ), vPaint.a * lights );
  // 遠い所ほど、街の煙に沈む。
  c = mix( c, vec3( 0.24, 0.14, 0.09 ), 0.16 * ( 1.0 - vPaint.a ) );
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  c = mix( vec3( l ), c, grade.y );
  gl_FragColor = vec4( clamp( c, 0.0, 1.0 ), 1.0 );
}`})}const V=xt(),ke=new G,Ee=new Oe,Ut=new Ye(new c(0,1,0),0),Ie=new c;function Ht(t,o){const r=(typeof window>"u"?void 0:window.__off)??{};return ke.set((.5+(t[0]-.5)*(r.sx??1)+(r.dx??0))*2-1,-((.5+(t[1]-.5)*(r.sy??1)+(r.dy??0))*2-1)),Ee.setFromCamera(ke,V),Ee.ray.intersectPlane(Ut,Ie)?o.copy(Ie):null}const jt=.165,we=new c,xe=new c,de=new c;V.getWorldDirection(we);xe.set(0,1,0).applyQuaternion(V.quaternion);const ye=1/Math.tan(Me.degToRad(V.fov/2));function qt(t,o,r,n){const f=Ht([t,Math.max(r,jt)],n);if(!f)return n;const l=1-2*o;de.subVectors(f,V.position);const i=(l*we.dot(de)-ye*xe.dot(de))/(ye*xe.y-l*we.y);return n.y=Math.max(0,Math.min(14,i)),n}const X=new c,Ve=new c;function Qt(t,o,r){X.copy(t).applyMatrix4(o.matrixWorldInverse),Ve.copy(t).applyMatrix4(V.matrixWorldInverse),r.shown=X.z<-.2;const n=1/Math.tan(Me.degToRad(o.fov/2));return r.size=r.shown?n/-X.z/(ye/-Ve.z):0,X.copy(t).project(o),r.x=(1+X.x)/2,r.y=(1-X.y)/2,r}async function Gt(){try{const t=await new ft().setMeshoptDecoder(mt).loadAsync(ut),o=r=>{const n=t.scene.getObjectByName(r);n.updateWorldMatrix(!0,!1);const f=n.geometry.getAttribute("position"),l=new vt(new Float32Array(f.count*3),3),i=new c;for(let v=0;v<f.count;v++)i.fromBufferAttribute(f,v).applyMatrix4(n.matrixWorld),l.setXYZ(v,i.x,i.y,i.z);return n.geometry.setAttribute("position",l)};return{tower:o("tower"),lantern:o("lantern"),floodlight:o("floodlight")}}catch(t){return console.warn("[球場] 外周の設備",t),null}}async function q(t){const o=await fetch(t);if(!o.ok||!(o.headers.get("content-type")??"").startsWith("image"))throw new Error(`球場の絵を読み込めませんでした: ${t}`);const r=await createImageBitmap(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),n=new ct(r);return n.flipY=!1,n.colorSpace=it,n.generateMipmaps=!0,n.minFilter=lt,n.anisotropy=4,n.needsUpdate=!0,n}let te=null,oe,ge=null;function Ke(){return te?Promise.resolve():(oe=void 0,ge??=Promise.all([q(pt.explosions),q(dt.explosions),q(gt),q(ht),Gt()]).then(([t,o,r,n,f])=>{const l=Bt(V);l.uniforms.map.value=t,l.uniforms.bloomMap.value=o,r.wrapS=st,l.uniforms.hallMap.value=r;const i=St(V),v={geometry:Tt(i.seats),material:Ct(l.uniforms)};v.material.uniforms.map.value=n;const A={geometry:Et(),material:It(l.uniforms,v.material.uniforms.time)};te={shape:i,material:l,crowd:v,shafts:A,skyline:f&&{geometry:Ot(f,i.eaves),material:Yt(l.uniforms)}}}).catch(t=>{throw oe=t,ge=null,t}),ge)}function $t(){if(te)return te;throw oe||Ke()}const he=new Map;function Kt(t){let o=he.get(t);return o||(o=q(t).catch(()=>(he.delete(t),null)),he.set(t,o)),o}const Jt=Object.freeze(Object.defineProperty({__proto__:null,loadStage:Ke,loadWorldStands:Kt,readStage:$t},Symbol.toStringTag,{value:"Module"}));export{j as R,qt as a,V as b,Ht as g,Kt as l,$t as r,Jt as s,Qt as t};
