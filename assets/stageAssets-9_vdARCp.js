import{P as Jt,c as i,g as yt,H as T,d as bt,R as Bt,I as Ot,i as ot,E as Yt,J as te,K as lt,X as ee,w as Ut,Y as oe,G as ae,s as Mt,Q as ne,Z as re,_ as se,$ as ce,a0 as ie,a1 as le,n as ve}from"./three.module-DHnoHeUZ.js";import{G as fe,M as ue}from"./meshopt_decoder.module-A9d13Jja.js";import{R as de,T as me,U as pe,V as ge,X as he}from"./index-D6MjgEas.js";const G={px:0,py:12,pz:16,tx:0,ty:0,tz:-6,fov:24},xe=1280/674,jt=1280*1143/2048,Gt=(jt-674)/2,Rt=674/jt;function we(){const e=new Jt(G.fov,xe,.1,200);return e.position.set(G.px,G.py,G.pz),e.lookAt(G.tx,G.ty,G.tz),e.updateMatrixWorld(!0),e}const Wt=[{foot:[77,226],top:194},{foot:[133,206],top:165},{foot:[240,178],top:137},{foot:[320,157],top:120},{foot:[413,131],top:106},{foot:[550,121],top:97},{foot:[640,121],top:97}],ye=[[88,262],[12,458],[64,552],[168,694],[205,760]],Ct=new bt,Tt=new Bt,be=new Ot(new i(0,1,0),0);function Dt([e,o],r){return Ct.set(e/1280*2-1,-((o-Gt)/674*2-1)),Tt.setFromCamera(Ct,r),Tt.ray.intersectPlane(be,new i)}function Me(e,o,r){const n=new i;let f=0,l=12;for(let c=0;c<24;c++){const v=(f+l)/2;n.set(e.x,v,e.z).project(r),(1-n.y)/2*674+Gt>o?f=v:l=v}return(f+l)/2}function vt(e){return new i(e.x,0,e.z+5).normalize()}const C={ground:0,wall:1,ledge:1.5,stand:2,facade:3,roof:4,sky:5},P={ledge:.45,rows:8,tread:.4,step:.255},Ae=.62,$t=4,Se=$t*1.5,Lt=.34,ft=-4.7;function ze(e){const o=[],r=[],n=[],f=[],l=[],c=[],v=[];let A=0;const b=new i(0,2,-5),z=new i,x=new i,D=new i,h=[],L=(t,s,m,p,M=s,w=[0,0,0],g=b)=>{z.crossVectors(x.subVectors(t[1],t[0]),D.subVectors(t[2],t[0]));const R=z.dot(x.subVectors(g,t[0]))>0;for(const a of R?[0,1,2]:[0,2,1])o.push(t[a].x,t[a].y,t[a].z),r.push(s[a].x,s[a].y,s[a].z),n.push(M[a].x,M[a].y,M[a].z),f.push(m),l.push(p[a]),c.push(w[a])},O=(t,s,m,p,M,w=0,g=1,R=!1,a,F=0,S=0,u=b)=>{const j=[t,s,m,p],y=R?j.map(N=>new i(-N.x,N.y,2*ft-N.z)):j;L([y[0],y[1],y[2]],[t,s,m],M,[w,w,g],a&&[a[0],a[1],a[2]],[F,S,S],u),L([y[0],y[2],y[3]],[t,m,p],M,[w,g,g],a&&[a[0],a[2],a[3]],[F,S,F],u)},$=t=>new i(-t.x,t.y,t.z),Y=Wt.map(t=>Dt(t.foot,e)),K=Wt.map((t,s)=>Me(Y[s],t.top,e)),U=[...Y,...Y.slice(0,-1).reverse().map($)],q=[...K,...K.slice(0,-1).reverse()],I=ye.map(t=>Dt(t,e)),_=[...I.slice().reverse(),...U,...I.map($)],W=I.length,d=t=>t<W||t>=W+U.length,Q=t=>d(t)?Ae:q[t-W],Nt=new i(0,0,-5),At=16,J=[new i(_[0].x-3,0,At),..._,new i(_[_.length-1].x+3,0,At)];for(let t=0;t<J.length;t++){const s=[Nt,J[(t+1)%J.length],J[t]];L(s,s,C.ground,[0,0,0])}const Xt=t=>{const s=_[t],m=Q(t),p=vt(s),M=s.clone().addScaledVector(p,P.ledge+P.rows*P.tread).setY(m+P.rows*P.step),w=M.clone().setY(M.y+$t),g=w.clone().addScaledVector(p,-1.1).setY(w.y+.12),R=g.clone().setY(g.y+.34);return[s.clone().setY(0),s.clone().setY(m),s.clone().addScaledVector(p,P.ledge).setY(m+.04),M,w,g,R,w.clone().addScaledVector(p,9).setY(R.y+2.6)]},E=_.map((t,s)=>Xt(s)),V=[0];for(let t=1;t<E.length;t++)V.push(V[t-1]+E[t][3].distanceTo(E[t-1][3]));const Zt=V[W+Y.length-1],St=t=>(V[t]-Zt)/Se+.5,Ht=(t,s)=>{const m=vt(_[t]),p=vt(_[t+1]),M=E[t][2],w=E[t+1][2],g=(a,F,S,u)=>a.clone().addScaledVector(F,S).setY(a.y+u),R=a=>s?new i(-a.x,a.y,2*ft-a.z):a;for(let a=0;a<P.rows;a++){const F=a*P.tread,S=F+P.tread,u=a*P.step,j=u+P.step,y=[g(M,m,F,u),g(w,p,F,u),g(w,p,F,j),g(M,m,F,j)],N=[g(w,p,S,j),g(M,m,S,j)],Ft=R(y[0].clone().addScaledVector(m,-2).add(new i(0,3,0)));O(y[0],y[1],y[2],y[3],C.stand,a+.02,a+.5,s,void 0,V[t],V[t+1],Ft),O(y[3],y[2],N[0],N[1],C.stand,a+.5,a+.98,s,void 0,V[t],V[t+1],Ft);const nt=y[3].distanceTo(y[2]),rt=Math.max(1,Math.floor(nt/Lt));for(let st=0;st<rt;st++){const ct=(st+.5)/rt;if(nt>3&&Math.abs(ct-.5)*nt<Lt*.55)continue;A++;const Pt=Math.abs(Math.sin(A*12.9898+a*78.233)*43758.5453)%1,Qt=Math.abs(Math.sin(A*39.346+1.7)*24634.634)%1;if(Pt<.05)continue;const Z=m.clone().lerp(p,ct).normalize(),it=R(y[3].clone().lerp(y[2],Math.min(1,Math.max(0,ct+(Qt-.5)*.3/rt))).addScaledVector(Z,P.tread*(.35+Pt*.3)));v.push({x:it.x,y:it.y,z:it.z,faceX:s?Z.x:-Z.x,faceZ:s?Z.z:-Z.z,row:a/(P.rows-1)})}}},qt=[C.wall,C.ledge,null,C.facade,C.roof,C.roof,C.roof],zt=(t,s)=>{const m=E[t],p=E[t+1],M=d(t)||d(t+1)?W+2+t%4:-1,w=E[M],g=E[M+1];qt.forEach((S,u)=>{S===null?Ht(t,s):O(m[u],p[u],p[u+1],m[u+1],S,u/7,(u+1)/7,s,w&&g&&[w[u],g[u],g[u+1],w[u+1]],St(t),St(t+1))});const R=m[5],a=p[5],F=Math.max(1,Math.round(R.distanceTo(a)/.62));for(let S=0;S<F;S++){const u=R.clone().lerp(a,(S+.5)/F).add(new i(0,-.06,0));h.push(s?new i(-u.x,u.y,2*ft-u.z):u)}};for(let t=0;t<_.length-1;t++)zt(t,!1);for(let t=W;t<W+U.length-1;t++)zt(t,!0);const _t=60,at=20;for(let t=0;t<at;t++){const s=(m,p)=>new i(Math.sin(m/at*Math.PI*2)*_t,p,-5+Math.cos(m/at*Math.PI*2)*_t);O(s(t,-2),s(t+1,-2),s(t+1,46),s(t,46),C.sky)}const k=new yt;return k.setAttribute("position",new T(o,3)),k.setAttribute("artPos",new T(r,3)),k.setAttribute("nearPos",new T(n,3)),k.setAttribute("kind",new T(f,1)),k.setAttribute("rise",new T(l,1)),k.setAttribute("along",new T(c,1)),k.computeBoundingSphere(),{geometry:k,eaves:h,seats:v}}const _e=12,Fe=8,ut=24,Pe="vec3( 0.0, 0.0, -3.5 )",Re=2.6,We=.6;function Ce(e){const o=new te;o.setAttribute("position",new T([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),o.setIndex([0,1,2,0,2,3]);const r=new Float32Array(e.length*3),n=new Float32Array(e.length*4),f=new Float32Array(e.length*2),l=[];return e.forEach((c,v)=>{const A=x=>Math.abs(Math.sin((v+1)*x)*43758.5453)%1,b=new Set;for(let x=0;x<v;x++)Math.hypot(e[x].x-c.x,e[x].z-c.z)<Re&&b.add(l[x]);let z=Math.floor(A(12.9898)*ut);for(let x=0;x<ut&&b.has(z);x++)z=(z+7)%ut;l.push(z),r.set([c.x,c.y,c.z],v*3),n.set([z,A(78.233),A(39.425),c.row],v*4),f.set([c.faceX,c.faceZ],v*2)}),o.setAttribute("seat",new lt(r,3)),o.setAttribute("who",new lt(n,4)),o.setAttribute("face",new lt(f,2)),o.instanceCount=e.length,o}function Te(e){const o={map:{value:null},time:{value:0},beat:{value:0},cheer:{value:new bt},sag:{value:0},grade:e.grade,bloom:e.bloom,burst:e.burst};return new ot({uniforms:o,toneMapped:!1,side:Yt,vertexShader:`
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
  float size = ${We.toFixed(2)} * ( 0.95 + a * 0.13 ) * clamp( off / 23.0, 0.70, 1.0 ); // 横の近い席は控えめに（すぐ前の野手の頭と同じ大きさに見えないように）
  vec3 p = seat + right * ( position.x + lean * position.y ) * size;
  p.y += position.y * size + hop - sag * 0.07 - 0.05 + up * 0.03;
  // 内野が、画面のどちら側にあるか（-1＝左 〜 1＝右）。正面に近ければ正面の姿、横なら横の姿を、その側へ向ける。
  float turn = dot( normalize( ( ${Pe} - seat ) * vec3( 1.0, 0.0, 1.0 ) ), right );
  float sideways = step( 0.36, abs( turn ) );
  float flip = mix( step( 0.5, b ), step( turn, 0.0 ), sideways );
  flip = mix( position.x + 0.5, 0.5 - position.x, flip );
  vec2 cell = vec2( mod( id, 6.0 ) + step( 0.5, up ) * 6.0, floor( id / 6.0 ) + sideways * 4.0 );
  vUv = vec2( ( cell.x + mix( 0.012, 0.988, flip ) ) / ${_e.toFixed(1)}, 1.0 - ( cell.y + mix( 0.985, 0.015, position.y ) ) / ${Fe.toFixed(1)} );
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
}`})}const De=`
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
}`,Le=`
uniform sampler2D map;
uniform sampler2D bloomMap;
uniform sampler2D worldMap;
uniform sampler2D hallMap;
varying float vAlong;
uniform float worldMix;
uniform vec4 grade;
uniform float bloom;
uniform float burst;
varying vec4 vRef;
varying vec4 vNear;
varying float vAway;
varying vec3 vWorld;
varying float vKind;
varying float vRise;
// 遠いほど、煙と灯りの混じった空気に沈む。
vec3 air( vec3 c ) {
  float far = 1.0 - exp( -max( distance( vWorld, cameraPosition ) - 9.0, 0.0 ) * 0.020 );
  return mix( c, vec3( 0.36, 0.20, 0.10 ) * ( 0.62 + bloom * 0.4 ) + vec3( 0.22, 0.03, 0.0 ) * burst, min( far, 0.42 ) );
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
  uv.y = 0.5 + ( uv.y - 0.5 ) * ${Rt.toFixed(5)};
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
    nv.y = 0.5 + ( nv.y - 0.5 ) * ${Rt.toFixed(5)};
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
  vec3 g = clamp( glow * bloom * 0.62 * ( 1.0 - out_ ), 0.0, 1.0 );
  c = 1.0 - ( 1.0 - c ) * ( 1.0 - g );
  // 爆裂の回：奥から赤く灯る
  float far_ = clamp( ( -vWorld.z - 4.0 ) / 16.0, 0.0, 1.0 );
  c = 1.0 - ( 1.0 - c ) * ( 1.0 - vec3( 0.62, 0.16, 0.03 ) * burst * ( 0.25 + far_ * 0.75 ) );
  gl_FragColor = vec4( air( c ), 1.0 );
}`;function Ee(e){const o={map:{value:null},bloomMap:{value:null},hallMap:{value:null},worldMap:{value:null},worldMix:{value:0},refMatrix:{value:new Ut().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)},grade:{value:new ee(1.16,1.06,1,.06)},bloom:{value:.6},lights:{value:1},burst:{value:0}};return new ot({uniforms:o,vertexShader:De,fragmentShader:Le,side:oe,toneMapped:!1})}const Ie=[{top:[-11,5.6,-17],foot:[-5.2,.1,-6.5],wide:[1.2,3.6],a:.8},{top:[-4.4,6,-20],foot:[-1.2,.1,-7],wide:[1.4,4],a:1},{top:[3.6,6,-20],foot:[3.4,.1,-7.5],wide:[1.3,3.4],a:.75},{top:[11,5.6,-17],foot:[7.4,.1,-5.5],wide:[1.1,3.8],a:.9}];function Ve(){const e=[],o=[],r=[];Ie.forEach(({top:f,foot:l,wide:c,a:v},A)=>{for(const[z,x,D]of[[f,c[0],1],[l,c[1],0]])for(const h of[-1,1])e.push(z[0]+h*x/2,z[1],z[2]),o.push(h,D,v,A);const b=A*4;r.push(b,b+2,b+1,b+1,b+2,b+3)});const n=new yt;return n.setAttribute("position",new T(e,3)),n.setAttribute("at",new T(o,4)),n.setIndex(r),n}function ke(e,o){return new ot({uniforms:{bloom:e.bloom,lights:e.lights,burst:e.burst,time:o},transparent:!0,depthWrite:!1,side:Yt,blending:ae,toneMapped:!1,vertexShader:`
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
}`})}const dt=-5,Be=[{part:"tower",angle:0,back:6,drop:1.6,scale:.05},...[-34,34,-78,78,146,-146].map(e=>({part:"floodlight",angle:e,back:2.2,drop:1.6,scale:.036})),...[-22,22,-50,50,-63,63].map(e=>({part:"lantern",angle:e,back:-.5,drop:0,scale:.013}))];function Oe(e,o){const r=[],n=[],f=[],l=new Ut,c=new ne,v=new i(0,1,0),A=new i,b=new i,z=new i,x=h=>Math.atan2(h.x,dt-h.z);for(const h of Be){const L=Mt.degToRad(h.angle),O=d=>Math.abs(Math.atan2(Math.sin(x(d)-L),Math.cos(x(d)-L))),$=o.reduce((d,Q)=>O(Q)<O(d)?Q:d),Y=Math.hypot($.x,$.z-dt)+h.back;A.set(Math.sin(L)*Y,$.y-h.drop,dt-Math.cos(L)*Y),c.setFromAxisAngle(v,-L);const K=h.part==="lantern"&&h.angle>0;l.compose(A,c,z.set(K?-h.scale:h.scale,h.scale,h.scale));const U=e[h.part],q=U.getAttribute("position"),I=U.getAttribute("color"),_=U.getIndex(),W=r.length/3;for(let d=0;d<q.count;d++)b.fromBufferAttribute(q,d).applyMatrix4(l),r.push(b.x,b.y,b.z),n.push(I.getX(d)*255,I.getY(d)*255,I.getZ(d)*255,I.getW(d)*255);for(let d=0;d<_.count;d+=3)f.push(W+_.getX(d),W+_.getX(d+(K?2:1)),W+_.getX(d+(K?1:2)))}const D=new yt;return D.setAttribute("position",new T(r,3)),D.setAttribute("paint",new re(n,4,!0)),D.setIndex(f),D.computeBoundingSphere(),D}function Ye(e){return new ot({uniforms:{grade:e.grade,bloom:e.bloom,lights:e.lights,burst:e.burst},toneMapped:!1,vertexShader:`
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
}`})}const B=we(),Et=new bt,It=new Bt,Ue=new Ot(new i(0,1,0),0),Vt=new i;function je(e,o){const r=(typeof window>"u"?void 0:window.__off)??{};return Et.set((.5+(e[0]-.5)*(r.sx??1)+(r.dx??0))*2-1,-((.5+(e[1]-.5)*(r.sy??1)+(r.dy??0))*2-1)),It.setFromCamera(Et,B),It.ray.intersectPlane(Ue,Vt)?o.copy(Vt):null}const Ge=.165,ht=new i,xt=new i,mt=new i;B.getWorldDirection(ht);xt.set(0,1,0).applyQuaternion(B.quaternion);const wt=1/Math.tan(Mt.degToRad(B.fov/2));function qe(e,o,r,n){const f=je([e,Math.max(r,Ge)],n);if(!f)return n;const l=1-2*o;mt.subVectors(f,B.position);const c=(l*ht.dot(mt)-wt*xt.dot(mt))/(wt*xt.y-l*ht.y);return n.y=Math.max(0,Math.min(14,c)),n}const X=new i,kt=new i;function Qe(e,o,r){X.copy(e).applyMatrix4(o.matrixWorldInverse),kt.copy(e).applyMatrix4(B.matrixWorldInverse),r.shown=X.z<-.2;const n=1/Math.tan(Mt.degToRad(o.fov/2));return r.size=r.shown?n/-X.z/(wt/-kt.z):0,X.copy(e).project(o),r.x=(1+X.x)/2,r.y=(1-X.y)/2,r}async function $e(){try{const e=await new fe().setMeshoptDecoder(ue).loadAsync(de),o=r=>{const n=e.scene.getObjectByName(r);n.updateWorldMatrix(!0,!1);const f=n.geometry.getAttribute("position"),l=new ve(new Float32Array(f.count*3),3),c=new i;for(let v=0;v<f.count;v++)c.fromBufferAttribute(f,v).applyMatrix4(n.matrixWorld),l.setXYZ(v,c.x,c.y,c.z);return n.geometry.setAttribute("position",l)};return{tower:o("tower"),lantern:o("lantern"),floodlight:o("floodlight")}}catch(e){return console.warn("[球場] 外周の設備",e),null}}async function H(e){const o=await fetch(e);if(!o.ok||!(o.headers.get("content-type")??"").startsWith("image"))throw new Error(`球場の絵を読み込めませんでした: ${e}`);const r=await createImageBitmap(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),n=new ce(r);return n.flipY=!1,n.colorSpace=ie,n.generateMipmaps=!0,n.minFilter=le,n.anisotropy=4,n.needsUpdate=!0,n}let tt=null,et,pt=null;function Kt(){return tt?Promise.resolve():(et=void 0,pt??=Promise.all([H(me.explosions),H(pe.explosions),H(ge),H(he),$e()]).then(([e,o,r,n,f])=>{const l=Ee(B);l.uniforms.map.value=e,l.uniforms.bloomMap.value=o,r.wrapS=se,l.uniforms.hallMap.value=r;const c=ze(B),v={geometry:Ce(c.seats),material:Te(l.uniforms)};v.material.uniforms.map.value=n;const A={geometry:Ve(),material:ke(l.uniforms,v.material.uniforms.time)};tt={shape:c,material:l,crowd:v,shafts:A,skyline:f&&{geometry:Oe(f,c.eaves),material:Ye(l.uniforms)}}}).catch(e=>{throw et=e,pt=null,e}),pt)}function Ke(){if(tt)return tt;throw et||Kt()}const gt=new Map;function Ne(e){let o=gt.get(e);return o||(o=H(e).catch(()=>(gt.delete(e),null)),gt.set(e,o)),o}const Je=Object.freeze(Object.defineProperty({__proto__:null,loadStage:Kt,loadWorldStands:Ne,readStage:Ke},Symbol.toStringTag,{value:"Module"}));export{qe as a,B as b,je as g,Ne as l,Ke as r,Je as s,Qe as t};
