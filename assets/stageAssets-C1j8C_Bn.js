import{I as Ze,J as C,M as Ke,j as Q,k as Ne,l as Qe,m as Je,n as et,F as le,p as se,w as dt,c,K as ne,D as ut,X as ht,P as gt,h as Re,d as j,R as tt,Y as ot,Z as Le,x as at,_ as wt,H as xt,t as Fe,Q as yt,$ as bt,a0 as Mt,a1 as At,a2 as St,a3 as zt,o as Pt}from"./three.module-Ch7pIlEB.js";import{G as _t,M as Rt}from"./meshopt_decoder.module-9LPv28rt.js";import{R as Ft,T as Wt,U as Tt,V as Ct,X as kt,Y as Dt}from"./index-DNj_IAgT.js";const Ie=16,W={gather:.26,draw:.6,hold:1.7,move:.4},zo=W.gather+W.draw+W.hold;function Po(e){if(e<0)return null;if(e<W.gather){const a=e/W.gather;return{beam:.35+.65*a,pull:1-(1-a)**3,draw:0,side:0}}if(e-=W.gather,e<W.draw)return{beam:1-e/W.draw,pull:1,draw:e/W.draw,side:0};const t=Math.min(1,Math.max(0,(e-W.draw-W.hold)/W.move));return{beam:0,pull:1,draw:1,side:t*t*(3-2*t)}}const Et=`
attribute vec3 from, to;
attribute vec4 lit;
varying vec3 vAt;
uniform float aspect;
void main() {
  // 端から端までを、画面の上で決まった太さの帯にする（カメラがどこに居ても、筋は痩せない）。
  vec4 a = projectionMatrix * viewMatrix * vec4(from, 1.0), b = projectionMatrix * viewMatrix * vec4(to, 1.0);
  vec2 d = (b.xy / b.w - a.xy / a.w) * vec2(aspect, 1.0);
  float l = length(d);
  d = l > 0.00001 ? d / l : vec2(1.0, 0.0);
  vec4 p = mix(a, b, position.x);
  vec2 n = vec2(-d.y, d.x) * position.y + d * (position.x * 2.0 - 1.0) * 0.06;
  p.xy += n / vec2(aspect, 1.0) * lit.x * p.w;
  vAt = vec3(position.y, mix(lit.y, lit.z, position.x), lit.w);
  gl_Position = p;
}`,Lt=`
uniform vec3 color, edge;
varying vec3 vAt;
void main() {
  vec3 ink = mix(color, edge, vAt.z);
  float e = 1.0 - abs(vAt.x);
  float core = smoothstep(0.62, 0.9, e);
  gl_FragColor = vec4((edge * e * e * 0.55 + mix(ink, vec3(1.0, 0.97, 0.88), 0.45) * core * 1.2) * vAt.y, 0.0);
}`;class _o{mesh;from;to;lit;n=0;constructor(){const t=new Ze,a=Ie;t.setAttribute("position",new C([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),t.setIndex([0,1,2,0,2,3]);const n=(v=3)=>new ne(new Float32Array(a*v),v).setUsage(ut);this.from=n(),this.to=n(),this.lit=n(4),t.setAttribute("from",this.from),t.setAttribute("to",this.to),t.setAttribute("lit",this.lit),t.instanceCount=0,this.mesh=new Ke(t,new Q({uniforms:{color:{value:new se("#ffcc65")},edge:{value:new se("#ff4e0c")},aspect:{value:1280/674}},vertexShader:Et,fragmentShader:Lt,transparent:!0,depthWrite:!1,depthTest:!1,side:le,toneMapped:!1,blending:et,blendEquation:Je,blendSrc:Qe,blendDst:Ne})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}begin(){this.n=0}add(t,a,n,v,l,r=0){this.n>=Ie||(this.from.setXYZ(this.n,t.x,t.y,t.z),this.to.setXYZ(this.n,a.x,a.y,a.z),this.lit.setXYZW(this.n,n,v,l,r),this.n++)}end(){this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0,this.n>0&&(this.from.needsUpdate=this.to.needsUpdate=this.lit.needsUpdate=!0)}}const he=5,It=2,Ot=9;function Ro(e,t,a){return{team:e,cell:e?0:!a&&t!==void 0&&t>=1&&t<=9?t-1:Ot}}const re=[.5,1.62],ge={stage:[0,.62,.98,1],side:[1.26,-.16,.74,.86]},Bt=`
uniform float aspect, sway;
uniform vec3 place;
varying vec2 vP;
void main() {
  vP = position.xy;
  float x = (vP.x - 0.5) * place.z * 1.3333;
  // 煙の中の板を、少しだけ左右へ振る（奥行き）。
  float w = 1.0 + x * sin(sway) * 0.55;
  gl_Position = vec4((x * cos(sway) + place.x * w) / aspect, (place.y - vP.y * place.z) * mix(w, 1.0, 0.5), 0.0, w);
}`,Ut=`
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
  vec2 at = vec2(mod(cell, ${he}.0), floor(cell / ${he}.0 + 0.01));
  vec3 c = vec3(0.0);
  if (side > 0.5) c = texture2D(theirs, vec2(p.x, 1.0 - p.y), blur).rgb;
  else c = texture2D(ours, vec2((at.x + p.x) / ${he}.0, 1.0 - (at.y + p.y) / ${It}.0), blur).rgb;
  return c;
}
void main() {
  vec2 p = vP, src = vec2(${re[0]}, ${re[1]});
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
}`,Oe=()=>{const e=new ht(new Uint8Array([0,0,0,255]),1,1);return e.needsUpdate=!0,e};class Vt{mesh;constructor(){const t=new dt(1.6,re[1]+.3);t.translate(.5,(re[1]-.3)/2,0),this.mesh=new Ke(t,new Q({uniforms:{ours:{value:Oe()},theirs:{value:Oe()},side:{value:0},cell:{value:0},time:{value:0},draw:{value:0},line:{value:0},sway:{value:0},place:{value:new c},beat:{value:0},aspect:{value:1280/674},color:{value:new se},edge:{value:new se}},vertexShader:Bt,fragmentShader:Ut,transparent:!0,depthWrite:!1,depthTest:!1,side:le,toneMapped:!1,blending:et,blendEquation:Je,blendSrc:Qe,blendDst:Ne})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}place(t){const a=n=>ge.stage[n]+(ge.side[n]-ge.stage[n])*t;return this.mesh.material.uniforms.place.value.set(a(0),a(1),a(2)),a(3)}set(t,a){this.mesh.material.uniforms[t].value=a}}let $t=null;const Yt=()=>$t??=new Vt,G={px:0,py:12,pz:16,tx:0,ty:0,tz:-6,fov:24},Ht=1280/674,nt=1280*1143/2048,st=(nt-674)/2,Be=674/nt;function Gt(){const e=new gt(G.fov,Ht,.1,200);return e.position.set(G.px,G.py,G.pz),e.lookAt(G.tx,G.ty,G.tz),e.updateMatrixWorld(!0),e}const Ue=[{foot:[77,226],top:194},{foot:[133,206],top:165},{foot:[240,178],top:137},{foot:[320,157],top:120},{foot:[413,131],top:106},{foot:[550,121],top:97},{foot:[640,121],top:97}],jt=[[88,262],[12,458],[64,552],[168,694],[205,760]],Ve=new j,$e=new tt,qt=new ot(new c(0,1,0),0);function Ye([e,t],a){return Ve.set(e/1280*2-1,-((t-st)/674*2-1)),$e.setFromCamera(Ve,a),$e.ray.intersectPlane(qt,new c)}function Xt(e,t,a){const n=new c;let v=0,l=12;for(let r=0;r<24;r++){const f=(v+l)/2;n.set(e.x,f,e.z).project(a),(1-n.y)/2*674+st>t?v=f:l=f}return(v+l)/2}function we(e){return new c(e.x,0,e.z+5).normalize()}const k={ground:0,wall:1,ledge:1.5,stand:2,facade:3,roof:4,sky:5},R={ledge:.45,rows:8,tread:.4,step:.255},Zt=.62,rt=4,Kt=rt*1.5,He=.34,xe=-4.7;function Nt(e){const t=[],a=[],n=[],v=[],l=[],r=[],f=[];let u=0;const M=new c(0,2,-5),z=new c,x=new c,D=new c,w=[],E=(o,i,d,h,A=i,y=[0,0,0],g=M)=>{z.crossVectors(x.subVectors(o[1],o[0]),D.subVectors(o[2],o[0]));const F=z.dot(x.subVectors(g,o[0]))>0;for(const s of F?[0,1,2]:[0,2,1])t.push(o[s].x,o[s].y,o[s].z),a.push(i[s].x,i[s].y,i[s].z),n.push(A[s].x,A[s].y,A[s].z),v.push(d),l.push(h[s]),r.push(y[s])},V=(o,i,d,h,A,y=0,g=1,F=!1,s,_=0,S=0,p=M)=>{const H=[o,i,d,h],b=F?H.map(Z=>new c(-Z.x,Z.y,2*xe-Z.z)):H;E([b[0],b[1],b[2]],[o,i,d],A,[y,y,g],s&&[s[0],s[1],s[2]],[_,S,S],p),E([b[0],b[2],b[3]],[o,d,h],A,[y,g,g],s&&[s[0],s[2],s[3]],[_,S,_],p)},q=o=>new c(-o.x,o.y,o.z),$=Ue.map(o=>Ye(o.foot,e)),X=Ue.map((o,i)=>Xt($[i],o.top,e)),Y=[...$,...$.slice(0,-1).reverse().map(q)],te=[...X,...X.slice(0,-1).reverse()],I=jt.map(o=>Ye(o,e)),P=[...I.slice().reverse(),...Y,...I.map(q)],T=I.length,m=o=>o<T||o>=T+Y.length,oe=o=>m(o)?Zt:te[o-T],ct=new c(0,0,-5),We=16,ae=[new c(P[0].x-3,0,We),...P,new c(P[P.length-1].x+3,0,We)];for(let o=0;o<ae.length;o++){const i=[ct,ae[(o+1)%ae.length],ae[o]];E(i,i,k.ground,[0,0,0])}const lt=o=>{const i=P[o],d=oe(o),h=we(i),A=i.clone().addScaledVector(h,R.ledge+R.rows*R.tread).setY(d+R.rows*R.step),y=A.clone().setY(A.y+rt),g=y.clone().addScaledVector(h,-1.1).setY(y.y+.12),F=g.clone().setY(g.y+.34);return[i.clone().setY(0),i.clone().setY(d),i.clone().addScaledVector(h,R.ledge).setY(d+.04),A,y,g,F,y.clone().addScaledVector(h,9).setY(F.y+2.6)]},L=P.map((o,i)=>lt(i)),O=[0];for(let o=1;o<L.length;o++)O.push(O[o-1]+L[o][3].distanceTo(L[o-1][3]));const vt=O[T+$.length-1],Te=o=>(O[o]-vt)/Kt+.5,ft=(o,i)=>{const d=we(P[o]),h=we(P[o+1]),A=L[o][2],y=L[o+1][2],g=(s,_,S,p)=>s.clone().addScaledVector(_,S).setY(s.y+p),F=s=>i?new c(-s.x,s.y,2*xe-s.z):s;for(let s=0;s<R.rows;s++){const _=s*R.tread,S=_+R.tread,p=s*R.step,H=p+R.step,b=[g(A,d,_,p),g(y,h,_,p),g(y,h,_,H),g(A,d,_,H)],Z=[g(y,h,S,H),g(A,d,S,H)],De=F(b[0].clone().addScaledVector(d,-2).add(new c(0,3,0)));V(b[0],b[1],b[2],b[3],k.stand,s+.02,s+.5,i,void 0,O[o],O[o+1],De),V(b[3],b[2],Z[0],Z[1],k.stand,s+.5,s+.98,i,void 0,O[o],O[o+1],De);const fe=b[3].distanceTo(b[2]),pe=Math.max(1,Math.floor(fe/He));for(let me=0;me<pe;me++){const de=(me+.5)/pe;if(fe>3&&Math.abs(de-.5)*fe<He*.55)continue;u++;const Ee=Math.abs(Math.sin(u*12.9898+s*78.233)*43758.5453)%1,mt=Math.abs(Math.sin(u*39.346+1.7)*24634.634)%1;if(Ee<.05)continue;const J=d.clone().lerp(h,de).normalize(),ue=F(b[3].clone().lerp(b[2],Math.min(1,Math.max(0,de+(mt-.5)*.3/pe))).addScaledVector(J,R.tread*(.35+Ee*.3)));f.push({x:ue.x,y:ue.y,z:ue.z,faceX:i?J.x:-J.x,faceZ:i?J.z:-J.z,row:s/(R.rows-1)})}}},pt=[k.wall,k.ledge,null,k.facade,k.roof,k.roof,k.roof],Ce=(o,i)=>{const d=L[o],h=L[o+1],A=m(o)||m(o+1)?T+2+o%4:-1,y=L[A],g=L[A+1];pt.forEach((S,p)=>{S===null?ft(o,i):V(d[p],h[p],h[p+1],d[p+1],S,p/7,(p+1)/7,i,y&&g&&[y[p],g[p],g[p+1],y[p+1]],Te(o),Te(o+1))});const F=d[5],s=h[5],_=Math.max(1,Math.round(F.distanceTo(s)/.62));for(let S=0;S<_;S++){const p=F.clone().lerp(s,(S+.5)/_).add(new c(0,-.06,0));w.push(i?new c(-p.x,p.y,2*xe-p.z):p)}};for(let o=0;o<P.length-1;o++)Ce(o,!1);for(let o=T;o<T+Y.length-1;o++)Ce(o,!0);const ke=60,ve=20;for(let o=0;o<ve;o++){const i=(d,h)=>new c(Math.sin(d/ve*Math.PI*2)*ke,h,-5+Math.cos(d/ve*Math.PI*2)*ke);V(i(o,-2),i(o+1,-2),i(o+1,46),i(o,46),k.sky)}const B=new Re;return B.setAttribute("position",new C(t,3)),B.setAttribute("artPos",new C(a,3)),B.setAttribute("nearPos",new C(n,3)),B.setAttribute("kind",new C(v,1)),B.setAttribute("rise",new C(l,1)),B.setAttribute("along",new C(r,1)),B.computeBoundingSphere(),{geometry:B,eaves:w,seats:f}}const Qt=12,Jt=8,ye=24,eo="vec3( 0.0, 0.0, -3.5 )",to=2.6,oo=.6;function ao(e){const t=new Ze;t.setAttribute("position",new C([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),t.setIndex([0,1,2,0,2,3]);const a=new Float32Array(e.length*3),n=new Float32Array(e.length*4),v=new Float32Array(e.length*2),l=[];return e.forEach((r,f)=>{const u=x=>Math.abs(Math.sin((f+1)*x)*43758.5453)%1,M=new Set;for(let x=0;x<f;x++)Math.hypot(e[x].x-r.x,e[x].z-r.z)<to&&M.add(l[x]);let z=Math.floor(u(12.9898)*ye);for(let x=0;x<ye&&M.has(z);x++)z=(z+7)%ye;l.push(z),a.set([r.x,r.y,r.z],f*3),n.set([z,u(78.233),u(39.425),r.row],f*4),v.set([r.faceX,r.faceZ],f*2)}),t.setAttribute("seat",new ne(a,3)),t.setAttribute("who",new ne(n,4)),t.setAttribute("face",new ne(v,2)),t.instanceCount=e.length,t}function no(e){const t={map:{value:null},time:{value:0},beat:{value:0},cheer:{value:new j},sag:{value:0},grade:e.grade,bloom:e.bloom,burst:e.burst};return new Q({uniforms:t,toneMapped:!1,side:le,vertexShader:`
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
  float size = ${oo.toFixed(2)} * ( 0.95 + a * 0.13 ) * clamp( off / 23.0, 0.70, 1.0 ); // 横の近い席は控えめに（すぐ前の野手の頭と同じ大きさに見えないように）
  vec3 p = seat + right * ( position.x + lean * position.y ) * size;
  p.y += position.y * size + hop - sag * 0.07 - 0.05 + up * 0.03;
  // 内野が、画面のどちら側にあるか（-1＝左 〜 1＝右）。正面に近ければ正面の姿、横なら横の姿を、その側へ向ける。
  float turn = dot( normalize( ( ${eo} - seat ) * vec3( 1.0, 0.0, 1.0 ) ), right );
  float sideways = step( 0.36, abs( turn ) );
  float flip = mix( step( 0.5, b ), step( turn, 0.0 ), sideways );
  flip = mix( position.x + 0.5, 0.5 - position.x, flip );
  vec2 cell = vec2( mod( id, 6.0 ) + step( 0.5, up ) * 6.0, floor( id / 6.0 ) + sideways * 4.0 );
  vUv = vec2( ( cell.x + mix( 0.012, 0.988, flip ) ) / ${Qt.toFixed(1)}, 1.0 - ( cell.y + mix( 0.985, 0.015, position.y ) ) / ${Jt.toFixed(1)} );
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
}`})}const so=`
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
}`,ro=`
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
  uv.y = 0.5 + ( uv.y - 0.5 ) * ${Be.toFixed(5)};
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
    nv.y = 0.5 + ( nv.y - 0.5 ) * ${Be.toFixed(5)};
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
}`;function io(e){const t={map:{value:null},bloomMap:{value:null},hallMap:{value:null},worldMap:{value:null},worldMix:{value:0},refMatrix:{value:new at().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)},grade:{value:new Le(1.16,1.06,1,.06)},bloom:{value:.6},lights:{value:1},burst:{value:0},showTint:{value:new c(1,.6,.24)},showHeat:{value:new c},showWave:{value:new Le},showRays:{value:new c},bases:{value:[new j,new j,new j,new j]},onBase:{value:new c},laneT:{value:0}};return new Q({uniforms:t,vertexShader:so,fragmentShader:ro,side:wt,toneMapped:!1})}const co=[{top:[-11,5.6,-17],foot:[-5.2,.1,-6.5],wide:[1.2,3.6],a:.8},{top:[-4.4,6,-20],foot:[-1.2,.1,-7],wide:[1.4,4],a:1},{top:[3.6,6,-20],foot:[3.4,.1,-7.5],wide:[1.3,3.4],a:.75},{top:[11,5.6,-17],foot:[7.4,.1,-5.5],wide:[1.1,3.8],a:.9}];function lo(){const e=[],t=[],a=[];co.forEach(({top:v,foot:l,wide:r,a:f},u)=>{for(const[z,x,D]of[[v,r[0],1],[l,r[1],0]])for(const w of[-1,1])e.push(z[0]+w*x/2,z[1],z[2]),t.push(w,D,f,u);const M=u*4;a.push(M,M+2,M+1,M+1,M+2,M+3)});const n=new Re;return n.setAttribute("position",new C(e,3)),n.setAttribute("at",new C(t,4)),n.setIndex(a),n}function vo(e,t){return new Q({uniforms:{bloom:e.bloom,lights:e.lights,burst:e.burst,time:t},transparent:!0,depthWrite:!1,side:le,blending:xt,toneMapped:!1,vertexShader:`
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
}`})}const be=-5,fo=[{part:"tower",angle:0,back:6,drop:1.6,scale:.05},...[-34,34,-78,78,146,-146].map(e=>({part:"floodlight",angle:e,back:2.2,drop:1.6,scale:.036})),...[-22,22,-50,50,-63,63].map(e=>({part:"lantern",angle:e,back:-.5,drop:0,scale:.013}))];function po(e,t){const a=[],n=[],v=[],l=new at,r=new yt,f=new c(0,1,0),u=new c,M=new c,z=new c,x=w=>Math.atan2(w.x,be-w.z);for(const w of fo){const E=Fe.degToRad(w.angle),V=m=>Math.abs(Math.atan2(Math.sin(x(m)-E),Math.cos(x(m)-E))),q=t.reduce((m,oe)=>V(oe)<V(m)?oe:m),$=Math.hypot(q.x,q.z-be)+w.back;u.set(Math.sin(E)*$,q.y-w.drop,be-Math.cos(E)*$),r.setFromAxisAngle(f,-E);const X=w.part==="lantern"&&w.angle>0;l.compose(u,r,z.set(X?-w.scale:w.scale,w.scale,w.scale));const Y=e[w.part],te=Y.getAttribute("position"),I=Y.getAttribute("color"),P=Y.getIndex(),T=a.length/3;for(let m=0;m<te.count;m++)M.fromBufferAttribute(te,m).applyMatrix4(l),a.push(M.x,M.y,M.z),n.push(I.getX(m)*255,I.getY(m)*255,I.getZ(m)*255,I.getW(m)*255);for(let m=0;m<P.count;m+=3)v.push(T+P.getX(m),T+P.getX(m+(X?2:1)),T+P.getX(m+(X?1:2)))}const D=new Re;return D.setAttribute("position",new C(a,3)),D.setAttribute("paint",new bt(n,4,!0)),D.setIndex(v),D.computeBoundingSphere(),D}function mo(e){return new Q({uniforms:{grade:e.grade,bloom:e.bloom,lights:e.lights,burst:e.burst},toneMapped:!1,vertexShader:`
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
}`})}const U=Gt(),Ge=new j,je=new tt,uo=new ot(new c(0,1,0),0),qe=new c;function ho(e,t){const a=(typeof window>"u"?void 0:window.__off)??{};return Ge.set((.5+(e[0]-.5)*(a.sx??1)+(a.dx??0))*2-1,-((.5+(e[1]-.5)*(a.sy??1)+(a.dy??0))*2-1)),je.setFromCamera(Ge,U),je.ray.intersectPlane(uo,qe)?t.copy(qe):null}const go=.165,ze=new c,Pe=new c,Me=new c;U.getWorldDirection(ze);Pe.set(0,1,0).applyQuaternion(U.quaternion);const _e=1/Math.tan(Fe.degToRad(U.fov/2));function Fo(e,t,a,n){const v=ho([e,Math.max(a,go)],n);if(!v)return n;const l=1-2*t;Me.subVectors(v,U.position);const r=(l*ze.dot(Me)-_e*Pe.dot(Me))/(_e*Pe.y-l*ze.y);return n.y=Math.max(0,Math.min(14,r)),n}const K=new c,Xe=new c;function Wo(e,t,a){K.copy(e).applyMatrix4(t.matrixWorldInverse),Xe.copy(e).applyMatrix4(U.matrixWorldInverse),a.shown=K.z<-.2;const n=1/Math.tan(Fe.degToRad(t.fov/2));return a.size=a.shown?n/-K.z/(_e/-Xe.z):0,K.copy(e).project(t),a.x=(1+K.x)/2,a.y=(1-K.y)/2,a}async function wo(){try{const e=await new _t().setMeshoptDecoder(Rt).loadAsync(Dt),t=a=>{const n=e.scene.getObjectByName(a);n.updateWorldMatrix(!0,!1);const v=n.geometry.getAttribute("position"),l=new Pt(new Float32Array(v.count*3),3),r=new c;for(let f=0;f<v.count;f++)r.fromBufferAttribute(v,f).applyMatrix4(n.matrixWorld),l.setXYZ(f,r.x,r.y,r.z);return n.geometry.setAttribute("position",l)};return{tower:t("tower"),lantern:t("lantern"),floodlight:t("floodlight")}}catch(e){return console.warn("[球場] 外周の設備",e),null}}async function N(e){const t=await fetch(e);if(!t.ok||!(t.headers.get("content-type")??"").startsWith("image"))throw new Error(`球場の絵を読み込めませんでした: ${e}`);const a=await createImageBitmap(await t.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),n=new Mt(a);return n.flipY=!1,n.colorSpace=At,n.generateMipmaps=!0,n.minFilter=St,n.anisotropy=4,n.needsUpdate=!0,n}let ie=null,ce,Ae=null;function it(){return ie?Promise.resolve():(ce=void 0,Ae??=Promise.all([N(Wt.explosions),N(Tt.explosions),N(Ct),N(kt),wo()]).then(([e,t,a,n,v])=>{const l=io(U);l.uniforms.map.value=e,l.uniforms.bloomMap.value=t,a.wrapS=zt,l.uniforms.hallMap.value=a;const r=Nt(U),f={geometry:ao(r.seats),material:no(l.uniforms)};f.material.uniforms.map.value=n;const u={geometry:lo(),material:vo(l.uniforms,f.material.uniforms.time)};ie={shape:r,material:l,crowd:f,shafts:u,skyline:v&&{geometry:po(v,r.eaves),material:mo(l.uniforms)}}}).catch(e=>{throw ce=e,Ae=null,e}),Ae)}function xo(){if(ie)return ie;throw ce||it()}const ee=new Map;function yo(e){const t=(a,n)=>{const v=ee.get(a);if(v?.id===n)return v.job;const l=N(`${Ft}/${n}.webp`).then(r=>{if(ee.get(a)?.id!==n){r.image.close();return}const f=Yt().mesh.material.uniforms[a],u=f.value;f.value=r,u.dispose(),u.image instanceof ImageBitmap&&u.image.close()}).catch(r=>{console.warn("[球場] 空中の像",r),ee.get(a)?.id===n&&ee.delete(a)});return ee.set(a,{id:n,job:l}),l};return Promise.all([t("ours","home"),e?t("theirs",e):void 0]).then(()=>{})}const Se=new Map;function bo(e){let t=Se.get(e);return t||(t=N(e).catch(()=>(Se.delete(e),null)),Se.set(e,t)),t}const To=Object.freeze(Object.defineProperty({__proto__:null,loadLaser:yo,loadStage:it,loadWorldStands:bo,readStage:xo},Symbol.toStringTag,{value:"Module"}));export{Ie as B,_o as L,G as R,zo as S,Yt as a,W as b,Fo as c,Ro as d,yo as e,U as f,ho as g,To as h,bo as l,xo as r,Po as s,Wo as t};
