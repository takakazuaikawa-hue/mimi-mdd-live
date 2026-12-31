import{Y as R,b4 as g,an as b,p as n,M as K,a0 as S,y as P,_ as U,c as F,ab as V}from"./three.module-BnwnE2VB.js";import{a as $}from"./dollFinish-BI4dbS93.js";function M(o,e){e.forEach(([t,a],m)=>{m?o.lineTo(t/100,a/100):o.moveTo(t/100,a/100)}),o.closePath()}function i(o,...e){const t=new b;M(t,o);for(const a of e){const m=new g;M(m,a),t.holes.push(m)}return t}function C(o,e){const t=new b,a=new g;return t.absarc(0,0,o/100,0,Math.PI*2,!1),a.absarc(0,0,e/100,0,Math.PI*2,!0),t.holes.push(a),t}function j(o){switch(o){case"shield":return[i([[-22,19],[0,24],[22,19],[19,-9],[0,-26],[-19,-9]],[[-5,15],[5,15],[5,8],[15,8],[15,-1],[5,-1],[5,-14],[-5,-14],[-5,-1],[-15,-1],[-15,8],[-5,8]])];case"gear":{const e=new b;for(let a=0;a<32;a++){const m=a*Math.PI/16,r=a%4<2?.253:.194;a===0?e.moveTo(r,0):e.lineTo(r*Math.cos(m),r*Math.sin(m))}e.closePath();const t=new g;return t.absarc(0,0,.106,0,2*Math.PI,!0),e.holes.push(t),[e]}case"mountain":return[i([[-41,-17],[-9,24],[4,8],[15,18],[42,-17],[26,-17],[15,-3],[4,-13],[-9,4],[-27,-17]])];case"crown":{const e=Array.from({length:32},(r,l)=>{const c=l*Math.PI/16,p=l%2?15:l%4?24:29;return[Math.cos(c)*p,Math.sin(c)*p]}),t=i(e),a=new g,m=new b;return a.absarc(0,0,.118,0,Math.PI*2,!0),t.holes.push(a),m.absarc(0,0,.078,0,Math.PI*2,!1),[t,m]}case"scales":return[i([[0,26],[7,16],[29,12],[29,6],[5,6],[5,-12],[16,-19],[16,-22],[-16,-22],[-16,-19],[-5,-12],[-5,6],[-29,6],[-29,12],[-7,16]]),...[-1,1].map(e=>i([[e*20,5],[e*31,-6],[e*25,-12],[e*15,-12],[e*9,-6]]))];case"orbit":return[C(23,14),i([[-35,-16],[-25,-5],[33,19],[25,8]])];case"bull":return[i([[-35,21],[-18,11],[0,19],[18,11],[35,21],[28,3],[15,-3],[8,-23],[-8,-23],[-15,-3],[-28,3]],[[-10,6],[10,6],[0,-8]])];case"bolt":return[i([[-3,25],[19,25],[4,6],[19,6],[-15,-28],[-6,-5],[-22,-5]])];case"eye":case"verdict":{const e=i([[-32,0],[-13,14],[13,14],[32,0],[13,-14],[-13,-14]],[[-13,0],[0,10],[13,0],[0,-10]]);return o==="eye"?[e,i([[-8,18],[0,27],[8,18]]),i([[-8,-18],[0,-27],[8,-18]])]:[e,i([[-24,19],[0,27],[24,19]]),i([[-24,-19],[0,-27],[24,-19]])]}case"pulse":return[i([[-34,4],[-18,4],[-8,21],[3,-4],[12,13],[19,4],[34,4],[34,-5],[15,-5],[13,-2],[2,-24],[-9,2],[-13,-5],[-34,-5]])];case"anvil":return[i([[-32,16],[32,16],[23,4],[8,-2],[3,-21],[-3,-21],[-8,-2],[-23,4]]),C(26,21)];case"shogi":return[i([[0,26],[19,15],[24,-24],[-24,-24],[-19,15]],[[0,13],[9,4],[11,-13],[-11,-13],[-9,4]])];case"pipes":return[i([[-30,8],[-16,-2],[-16,17],[-7,22],[-7,-9],[-4,-11],[-4,24],[5,27],[5,-11],[8,-9],[8,22],[17,16],[17,-2],[31,8],[26,-9],[0,-25],[-25,-9]])];case"mask":return[i([[-27,15],[-9,8],[0,23],[9,8],[27,15],[19,-11],[0,-26],[-19,-11]],[[-19,4],[-4,-2],[-6,-8],[-15,-5]],[[19,4],[4,-2],[6,-8],[15,-5]])];case"hourglass":return[i([[-23,23],[23,23],[9,0],[23,-23],[-23,-23],[-9,0]],[[-11,15],[11,15],[0,2]],[[-11,-15],[11,-15],[0,-2]])];case"diamond":return[i([[0,24],[19,0],[0,-24],[-19,0]])]}}const B=new Map;function q(o){const e=B.get(o);if(e)return e;if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=t.height=64;const a=t.getContext("2d");if(!a)return null;a.translate(32,32),a.scale(72,-72),a.fillStyle="#efe6d2";for(const r of j(o)){a.beginPath();for(const l of[r,...r.holes])l.getPoints(8).forEach(({x:c,y:p},u)=>{u?a.lineTo(c,p):a.moveTo(c,p)}),a.closePath();a.fill("evenodd")}const m=new R(t);return B.set(o,m),m}const L={plain:0,stripes:1,twin:2,peak:3,yoke:4,piping:5,grid:6,sash:7,lapels:8,chain:9},N={braves:{mark:"shield",cut:"stripes",shirt:"#2e2538",cap:"#362e3e",pants:"matching",trim:"#d7be9d"},twindrives:{mark:"gear",cut:"twin",shirt:"#304638",pants:"matching",trim:"#c59145"},longrunners:{mark:"mountain",cut:"peak",panel:"#703422",cap:"#ddc499",thread:"#842f1e"},crowns:{mark:"crown",cut:"yoke",shirt:"#e5d1ab",cap:"#ead4ae",panel:"#322321",trim:"#ce9445",thread:"#78431a"},correction:{mark:"scales",cut:"piping",shirt:"#e1d1b6",panel:"#976c4a",trim:"#be6636",thread:"#753920"},voidnebula:{mark:"orbit",cut:"piping",shirt:"#34303e",pants:"matching",panel:"#292433",trim:"#b08b54"},galaxybehemoth:{mark:"bull",cut:"yoke",shirt:"#ccba94",panel:"#24374b",trim:"#bb853d",cap:"#1e2c3e",thread:"#dda241"},apocalypsehounds:{mark:"bolt",cut:"piping",shirt:"#3e302e",pants:"matching",panel:"#632717",trim:"#e65527"},metatron:{mark:"eye",cut:"lapels",shirt:"#ded1b4",panel:"#39293c",trim:"#b38739",thread:"#573819"},alarms:{mark:"pulse",cut:"twin",shirt:"#773636",pants:"matching",panel:"#3a2224",trim:"#e7bf86"},atlas:{mark:"anvil",cut:"yoke",shirt:"#433934",pants:"matching",panel:"#814825",trim:"#e3a34b"},laplace:{mark:"shogi",cut:"grid",shirt:"#38333e",pants:"matching",panel:"#1e1926",trim:"#d5ad74"},callnine:{mark:"pipes",cut:"lapels",shirt:"#ede1c7",panel:"#926830",trim:"#be8b47",cap:"#e6d2a5",thread:"#815626"},mirage:{mark:"mask",cut:"sash",shirt:"#46312b",pants:"matching",panel:"#a02720",trim:"#e5ba70"},refrain:{mark:"hourglass",cut:"chain",shirt:"#332d2b",pants:"matching",panel:"#604125",trim:"#daa65d"},convergence:{mark:"diamond",cut:"plain",shirt:"#efe6d2",cap:"#efe6d2",trim:"#d8ccb0"},correction_final:{mark:"verdict",cut:"yoke",shirt:"#efdbb5",panel:"#a73b21",trim:"#b8782b",thread:"#88290f"}},w={mark:"diamond",cut:"plain"},v=()=>new n("#cfc4ad").multiplyScalar(.92),y=()=>new n("#312b28"),h=new Map([["home",{top:y(),bottom:y(),socks:y(),trim:null,shadeHead:!1,band:new n("#e8560c"),rim:new n("#e8560c").multiplyScalar(.5),rimPower:3.2}],["visitor",{top:v(),bottom:v(),socks:v(),trim:null,shadeHead:!0,band:new n("#c9a24a"),rim:new n("#efe6d2").multiplyScalar(.5),rimPower:2.6}]]),f=.09,_=.6,W=o=>.299*o.r+.587*o.g+.114*o.b,X=.32;function I(o){const e=new n(o),t=W(e);return t<1e-4?e.setScalar(f):t<f?(e.multiplyScalar(f/t),e.lerp(new n(f,f,f),X)):t>_?e.multiplyScalar(_/t):e}function Y(o){const e=`visitor:${o.id}`;if(!h.has(e)){const t=N[o.id]??w,a=t.shirt?new n(t.shirt):I(o.color),m=t.pants==="matching"?a.clone().multiplyScalar(.8):v(),r=t.panel?new n(t.panel):a.clone();h.set(e,{kit:t,top:a,bottom:m,socks:r,trim:new n(t.trim??o.accent),shadeHead:!0,band:new n(t.thread??t.trim??o.accent),rim:new n(o.accent).multiplyScalar(.5),rimPower:2.6})}return e}const H=new Map;function G(o){const e=h.get(o)??h.get("visitor");if(!e.shadeHead)return null;let t=H.get(o);if(!t){const{mark:a,cap:m}=e.kit??w,r=m?new n(m):e.top.clone().multiplyScalar(.74),l=e.band;t={mark:a,cap:new S({color:r,roughness:.88,side:P}),band:new S({color:l,roughness:.56,metalness:.18,side:P})},H.set(o,t)}return t}const x=new WeakMap;function D(o,e,t,a,m=!1){if(!(o instanceof S))return o;const r=h.get(e)??h.get("visitor"),l=!!a&&e==="home"&&o.vertexColors,c=e+(l?"|doll"+a:"")+(m?"|batting":""),p=x.get(o)?.get(c);if(p)return p;const u=o.clone();m&&(u.vertexColors=!0);const{mark:J,cut:k}=r.kit??w,z=t.getAttribute("position"),d=new U().setFromBufferAttribute(z),O=d.getCenter(new F),A=new V(O.x,d.min.y,O.z,1/(d.max.y-d.min.y||1));u.onBeforeCompile=s=>{s.uniforms.teamCut={value:A},(l||m)&&(s.uniforms.underHelmet={value:m?1:0},s.vertexShader=`uniform float underHelmet; attribute vec3 helmetPosition; attribute vec3 helmetColor;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        if (underHelmet > .5) {
          transformed = helmetPosition;
          #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
            vColor.rgb = helmetColor;
          #endif
        }`)),s.uniforms.teamBadge={value:r.shadeHead?q(J):null},s.uniforms.teamThread={value:r.band},s.uniforms.teamPanel={value:r.socks},s.uniforms.teamTop={value:r.top},s.uniforms.teamBottom={value:r.bottom},s.uniforms.teamSocks={value:r.socks},s.uniforms.teamTrim={value:r.trim??new n(0,0,0)},s.uniforms.teamTrimMix={value:r.trim?1:0},s.uniforms.teamRim={value:r.rim},s.uniforms.teamRimPower={value:r.rimPower},s.vertexShader=`uniform vec4 teamCut; varying vec3 vTeamPos; attribute float teamBody; attribute vec3 teamPart; varying float vTeamBody; varying vec3 vTeamPart;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTeamPos = (position - teamCut.xyz) * teamCut.w; vTeamBody = teamBody; vTeamPart = teamPart;`),s.fragmentShader=`const float teamJersey = ${L[k]}.0;
      const float teamShadeHead = ${r.shadeHead?1:0}.0;
      uniform sampler2D teamBadge; uniform vec3 teamThread; uniform vec3 teamPanel; varying vec3 vTeamPos; uniform vec3 teamTop; uniform vec3 teamBottom; uniform vec3 teamSocks; uniform vec3 teamTrim; uniform float teamTrimMix; uniform vec3 teamRim; uniform float teamRimPower; varying float vTeamBody; varying vec3 vTeamPart;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 teamSrc = diffuseColor.rgb;
      float teamLum = dot(teamSrc, vec3(0.299, 0.587, 0.114));
      float teamOnBody = smoothstep(0.35, 0.65, vTeamBody);
      float teamLegs = smoothstep(0.35, 0.65, vTeamPart.x);
      float teamFoot = smoothstep(0.35, 0.65, vTeamPart.y);
      float teamShin = smoothstep(0.35, 0.65, vTeamPart.z);
      // 暗い布：上着／ズボン／靴下で色を分ける。
      vec3 teamCloth = mix(teamTop, mix(teamBottom, teamSocks, teamShin), teamLegs);
      float teamDark = (1.0 - smoothstep(0.018, 0.085, teamLum)) * teamOnBody;
      // 脚の橙の線（靴下の帯・ズボンの側線）を差し色へ。脚に肌は無いので、彩度で選べる。
      float teamMax = max(teamSrc.r, max(teamSrc.g, teamSrc.b));
      float teamSat = (teamMax - min(teamSrc.r, min(teamSrc.g, teamSrc.b))) / max(teamMax, 0.0001);
      float teamLine = smoothstep(0.6, 0.8, teamSat) * step(teamSrc.g, teamSrc.r) * smoothstep(0.03, 0.08, teamLum) * teamLegs * (1.0 - teamFoot) * teamTrimMix * teamOnBody;
      vec3 teamOut = mix(teamSrc, teamCloth * (0.78 + teamLum * 6.0), teamDark);
      teamOut = mix(teamOut, teamTrim * (0.55 + teamLum * 1.6), teamLine);
      // 自軍の黒布の明暗は原画から。ベルトと袖の縫い目まで一色にしない。
      if (teamShadeHead < .5) {
        float density = smoothstep(.01, .05, teamLum) * .36;
        teamOut = mix(teamOut, teamSrc, teamDark * (.58 + density));
      }
      if (teamShadeHead > .5) {
        vec3 p = vTeamPos;
        float side = abs(p.x);
        float stitch = max(.001, fwidth(p.y));
        float chest = (1.0 - smoothstep(.079, .095, side)) * smoothstep(.531, .541, p.y) * (1.0 - smoothstep(.707, .715, p.y));
        float fold = .71 + 4.2 * min(teamLum, .077);
        float sleeve = smoothstep(.100, .115, side) * (1.0 - smoothstep(.685, .709, p.y));
        float sleeveSeam = p.y - (.525 + .46 * side);
        // 腰は腿の骨にも乗る。ズボンの色が上着やベルトまでせり上がるのを止める。
        float waist = 1.0 - smoothstep(.087,.103,side);
        float leather = (1.0 - smoothstep(.016, .021, abs(p.y - .511))) * waist;
        float tuck = smoothstep(.524, .539, p.y) * (1.0 - smoothstep(.55,.603,p.y)) * waist;
        teamOut = mix(teamOut, teamSrc, leather);
        teamOut = mix(teamOut, teamTop * fold, tuck * teamDark);
        // 借りた体の白い十字を外す。色の切り替えと胸の釦は残す。
        float clothPatch = smoothstep(.015, .023, p.x) * (1.0 - smoothstep(.031, .042, abs(p.y - .65))) * step(.0,p.z);
        teamOut = mix(teamOut, teamTop * fold, chest * clothPatch);
        // 共通の体から借りた自軍の白い肩布を、相手の上着に縫い替える。
        float shoulderCloth = smoothstep(.067,.079,side) * (1.0 - smoothstep(.13,.15,side))
          * smoothstep(.642,.657,p.y) * (1.0 - smoothstep(.709,.72,p.y)) * teamOnBody;
        teamOut = mix(teamOut, teamTop * fold, shoulderCloth);
        if (teamJersey == 1.0) {
          // 城下は佐藤の銀の縦縞。遠い選手は線の間隔が一画素を切る前に地色に溶かす。
          float dx = max(.001, fwidth(p.x));
          float stripe = abs(fract((p.x + .013) / .026) - .5) * .026;
          float line = 1.0 - smoothstep(.0009, .001 + dx, stripe);
          float body = chest + (1.0 - smoothstep(.48,.495,p.y)) * (1.0 - teamShin) * teamLegs;
          teamOut *= 1.0 - .36 * chest;
          teamOut = mix(teamOut, teamTrim * fold,
            line * (1.0 - smoothstep(.007,.016,dx)) * min(1.0,body) * .29);
        } else if (teamJersey == 2.0) {
          // 鉱山組は真鍮の二本線。監察局はワイン色の袖に象牙色の二本線。
          float twin = 1.0 - smoothstep(.002, .002 + stitch, abs(abs(sleeveSeam) - .007));
          teamOut = mix(teamOut, teamTrim * fold, twin * sleeve);
          teamOut *= 1.0 - .35 * chest;
        } else if (teamJersey == 3.0) {
          // 小林の原画。生成りの半袖の下から赤茶の下袖。首の布と腕の装具は小林だけに残す。
          float seam = max(stitch, fwidth(p.x));
          float arm = smoothstep(.085,.104,side) * (1.0 - smoothstep(.165,.201,side))
            * smoothstep(.475,.51,p.y) * (1.0 - smoothstep(.692,.716,p.y)) * teamOnBody;
          float shortSleeve = smoothstep(-.004,.002,sleeveSeam) * arm;
          float shirt = max(chest, max(shoulderCloth, shortSleeve));
          vec3 canvas = teamBottom * vec3(1.17, .99, .85);
          teamOut = mix(teamOut, teamPanel * fold, arm * teamDark);
          teamOut = mix(teamOut, canvas * fold, shirt);
          float cuff = (1.0 - smoothstep(.002, .003 + seam, abs(abs(sleeveSeam - .006) - .006))) * arm;
          float collar = 1.0 - smoothstep(.002, .004 + seam, abs(side - (p.y - .657) * .69));
          float placket = 1.0 - smoothstep(.0014, .002 + seam, abs(p.x));
          float piping = max(cuff, max(collar, .72 * placket) * chest * step(0.0, p.z));
          teamOut = mix(teamOut, teamThread * fold, piping);
        } else if (teamJersey >= 4.0) {
          // 極端に細い線は遠景で消す。縫い目を布に沿わせ、腕や脚を曲げても模様を泳がせない。
          float dx = max(.001, fwidth(p.x));
          float seam = max(dx, stitch);
          float arm = sleeve * smoothstep(.536, .567, p.y) * (1.0 - smoothstep(.146, .200, side));
          float cuff = (1.0 - smoothstep(.005, .005 + seam, abs(sleeveSeam))) * arm;
          float frontSeam = 1.0 - smoothstep(.0016, .002 + dx, abs(side - .005));
          float panel = arm;
          float piping = max(frontSeam * chest, cuff);
          if (teamJersey == 4.0) {
            float shoulder = p.y + .39 * side - .70;
            panel = max(arm, smoothstep(-.004,.006,shoulder) * chest);
            piping = max(piping, (1.0 - smoothstep(.002,.003 + seam,abs(shoulder))) * chest);
          } else if (teamJersey == 5.0) {
            float collar = side - (p.y - .652) * .74;
            piping = max(piping, (1.0 - smoothstep(.002,.003 + seam,abs(collar))) * chest);
          } else if (teamJersey == 6.0) {
            vec2 wires = abs(fract((p.xy + .016) / .043) - .5) * .043;
            float wire = (1.0 - smoothstep(.001,.001 + seam,min(wires.x,wires.y))) * (1.0 - smoothstep(.01,.023,seam));
            float trousers = (1.0 - smoothstep(.48,.495,p.y)) * (1.0 - teamShin) * teamLegs;
            piping = max(piping, wire * max(.43 * max(chest, arm), .27 * trousers));
          } else if (teamJersey == 7.0) {
            float sash = abs(p.y + .79 * p.x - .62) - .020;
            panel = max(arm * .4, (1.0 - smoothstep(-.003,.003,sash)) * chest);
            piping = max(cuff, (1.0 - smoothstep(.002,.003 + seam,abs(sash))) * chest);
          } else if (teamJersey == 8.0) {
            float lapel = abs(side - .32 * (p.y - .53)) - .007;
            panel = max(arm, (1.0 - smoothstep(-.003,.003,lapel)) * chest);
            piping = max(cuff, (1.0 - smoothstep(.001,.002 + seam,abs(lapel))) * chest);
          } else if (teamJersey == 9.0) {
            float curve = p.y - .59 - 16.0 * (p.x + .006) * (p.x + .006);
            float chain = 1.0 - smoothstep(.002,.003 + seam,abs(abs(curve) - .008));
            piping = max(cuff, chain * .83 * chest * step(.0,p.z));
          }
          teamOut = mix(teamOut, teamPanel * fold, min(1.0, panel));
          teamOut = mix(teamOut, teamTrim * fold, piping);
        }
        // 円や菱形に丸めず、帽章と同じ抜きを胸にも刺繍する。
        vec2 crest = (p.xy - vec2(.052, .637)) / .062 + .5;
        float embroidery = texture2D(teamBadge, crest).a;
        float badgeArea = 1.0 - smoothstep(.43, .5, max(abs(crest.x - .5), abs(crest.y - .5)));
        teamOut = mix(teamOut, teamThread * fold, step(.0, p.z) * badgeArea * embroidery);
      }
      // 相手の汎用選手：頭（顔と髪）を黒く陰らせる。目鼻の起伏はわずかに残す（真っ黒の板にしない）。
      teamOut = mix(teamOut, vec3(0.011, 0.009, 0.008) + teamSrc * 0.05, (1.0 - teamOnBody) * teamShadeHead);
      diffuseColor.rgb = teamOut;`),l&&a&&$(s,a,o.userData.doll),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      float teamEdge = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), teamRimPower);
      // 髪と顔には弱く乗せる（強いと、髪の縁が球団の色に染まって見える）。
      outgoingLight += teamRim * teamEdge * mix(.08, .32, smoothstep(.35, .65, vTeamBody));
      #include <opaque_fragment>`)};const E=l&&o.userData.doll?.voice?"field-reply":l?"field-doll-kit":m?"field-old-helmet":"field-team-kit";u.customProgramCacheKey=()=>E+(r.shadeHead?"-kit-"+L[k]:"-home");const T=x.get(o)??new Map;return T.set(c,u),x.set(o,T),u}function Q(o,e,t){o.traverse(a=>{a instanceof K&&(a.material=Array.isArray(a.material)?a.material.map(m=>D(m,e,a.geometry,t,a.userData.underHelmet===!0)):D(a.material,e,a.geometry,t,a.userData.underHelmet===!0))})}const te=Object.freeze(Object.defineProperty({__proto__:null,applyTeamMaterial:Q,capMaterialsFor:G,kitColor:I,visitorLook:Y},Symbol.toStringTag,{value:"Module"}));export{Q as a,j as b,G as c,te as t,Y as v};
