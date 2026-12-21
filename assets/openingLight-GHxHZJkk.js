const S=`#version 300 es
precision highp float;
uniform vec2 resolution;
uniform float clockTime;
out vec4 color;

// 光だけを描く。背景もタイトルもテクスチャに含めず、画像の座標は一切変えない。
const vec3 brass = vec3(1., .54, .19);
const vec3 light = vec3(1., .82, .51);
float fade(float lo, float hi, float x) { return 1.-smoothstep(lo,hi,x); }
float seed(vec2 p) {
  vec3 h = fract(vec3(p.xyx)*vec3(.1021,.1073,.0971));
  h += dot(h, h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}
float noiseAt(vec2 uv) {
  vec2 i=floor(uv), f=fract(uv);
  f=f*f*(3.-2.*f);
  return mix(mix(seed(i),seed(i+vec2(1.,0.)),f.x),
             mix(seed(i+vec2(0.,1.)),seed(i+vec2(1.)),f.x),f.y);
}

// 煙突の熱気。立ち上がるほど風に乗り、橋の手前で薄れる。
float plume(vec2 p, vec2 origin, float t) {
  vec2 d=p-origin;
  float h=-d.y;
  if(h<0. || h>130. || d.x < -55. || d.x>175.) return 0.;
  float r=12.+h*.38;
  float wind=.72*h + sin(h*.08-t)*h*.09;
  float falloff=fade(.13,1.45,abs(d.x-wind)/r)*smoothstep(0.,10.,h)*fade(36.,123.,h);
  vec2 v=vec2(d.x-wind,h-t*14.);
  float k=noiseAt(v*.059)+.44*noiseAt(v*.152+vec2(t*.61,0.));
  return falloff*smoothstep(.45,1.25,k);
}

void main() {
  vec2 uv=gl_FragCoord.xy/resolution;
  uv.y=1.-uv.y;
  // 原画の左から25%、上から40%を起点にした、幅・高さとも半分の局所レイヤー。
  vec2 p=(vec2(.25,.4)+.5*uv)*vec2(1672.,941.);
  float t=clockTime;
  vec3 glow=vec3(0.);

  // 橋の下に二筋の蒸気。遠くの観客と計器の反射は互いに同期させない。
  if(p.y<567.) {
    float smoke=plume(p,vec2(716.,523.),t)+plume(p,vec2(1138.,565.),t*.8);
    glow+=smoke * vec3(.16,.117,.093);
  }
  vec2 dial=p-vec2(863.,608.);
  float r=length(dial);
  if(r>58. && r<115. && dial.y<0.) {
    float a=.91*sin(.41*t);
    float spoke=dot(vec2(sin(a),-cos(a)),dial/r);
    glow+=brass*.21*smoothstep(.965,1.,spoke)*fade(7.,19.,abs(r-82.));
  }
  if(p.y>627.) {
    vec2 park=(p-vec2(844.,748.))/vec2(293.,59.);
    float ring=smoothstep(.94,1.12,length(park))*fade(1.34,1.78,length(park));
    vec2 grid=p/vec2(7.,5.);
    float lamp=seed(floor(grid));
    float glint=smoothstep(.97,1.,sin((1.4+lamp)*t+lamp*471.))*smoothstep(.81,.93,lamp);
    glow+=light*.62*glint*ring*fade(.02,.48,length(fract(grid)-.5));
  }
  vec2 edge=min(uv,1.-uv);
  color=vec4(glow*smoothstep(0.,.045,min(edge.x,edge.y)),1.);
}
`,L=`#version 300 es
void main() {
  vec2 v=vec2((gl_VertexID << 1) & 2,gl_VertexID & 2);
  gl_Position=vec4(v*2.-1.,0.,1.);
}`;function b(t,h){const c=matchMedia("(prefers-reduced-motion: reduce)"),e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return null;const v=t.parentElement,o=e.createProgram();if(!o)return null;const g=(n,s)=>{const a=e.createShader(n);return a?(e.shaderSource(a,s),e.compileShader(a),e.attachShader(o,a),e.deleteShader(a),!0):!1},f=()=>{e.deleteProgram(o),delete v.dataset.lit};if(!g(e.VERTEX_SHADER,L)||!g(e.FRAGMENT_SHADER,S)||(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)))return f(),null;e.useProgram(o);const p=n=>e.getUniformLocation(o,n),k=p("clockTime"),A=p("resolution");t.width=832,t.height=468,e.viewport(0,0,t.width,t.height),e.uniform2f(A,t.width,t.height);let d=0,x=0,l=0,m=0,u=!1;const r=()=>{cancelAnimationFrame(d),d=0,l=0},w=()=>{e.uniform1f(k,x),e.drawArrays(e.TRIANGLES,0,3)},y=n=>{if(u||h||document.hidden||c.matches){r();return}d=requestAnimationFrame(y);const s=l?(n-l)/1e3:0;if(!(l&&s<.04)){if(m=s>.12?m+1:0,m>=8){r();return}x+=Math.min(.075,s),l=n,w()}},i=()=>{r(),m=0,!(u||h||document.hidden||c.matches)&&(w(),d=requestAnimationFrame(y))},E=()=>{u=!0,r(),delete v.dataset.lit};return i(),e.getError()!==e.NO_ERROR||e.isContextLost()?(r(),f(),null):(v.dataset.lit="true",t.addEventListener("webglcontextlost",E),document.addEventListener("visibilitychange",i),c.addEventListener("change",i),{pause(n){h=n,i()},dispose(){r(),t.removeEventListener("webglcontextlost",E),document.removeEventListener("visibilitychange",i),c.removeEventListener("change",i),f()}})}export{b as lightOpening};
