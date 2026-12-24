import{X as z,b0 as g,ag as y,p as i,M as D,$ as w,x as k,c as R,a6 as A}from"./three.module-CWCJLrrQ.js";function O(a,e){e.forEach(([t,o],s)=>{s?a.lineTo(t/100,o/100):a.moveTo(t/100,o/100)}),a.closePath()}function r(a,...e){const t=new y;O(t,a);for(const o of e){const s=new g;O(s,o),t.holes.push(s)}return t}function M(a,e){const t=new y,o=new g;return t.absarc(0,0,a/100,0,Math.PI*2,!1),o.absarc(0,0,e/100,0,Math.PI*2,!0),t.holes.push(o),t}function E(a){switch(a){case"shield":return[r([[-22,19],[0,24],[22,19],[19,-9],[0,-26],[-19,-9]],[[-5,15],[5,15],[5,8],[15,8],[15,-1],[5,-1],[5,-14],[-5,-14],[-5,-1],[-15,-1],[-15,8],[-5,8]])];case"gear":{const e=new y;for(let o=0;o<32;o++){const s=o*Math.PI/16,n=o%4<2?.253:.194;o===0?e.moveTo(n,0):e.lineTo(n*Math.cos(s),n*Math.sin(s))}e.closePath();const t=new g;return t.absarc(0,0,.106,0,2*Math.PI,!0),e.holes.push(t),[e]}case"mountain":return[r([[-41,-17],[-9,24],[4,8],[15,18],[42,-17],[26,-17],[15,-3],[4,-13],[-9,4],[-27,-17]])];case"crown":{const e=Array.from({length:32},(n,c)=>{const p=c*Math.PI/16,l=c%2?15:c%4?24:29;return[Math.cos(p)*l,Math.sin(p)*l]}),t=r(e),o=new g,s=new y;return o.absarc(0,0,.118,0,Math.PI*2,!0),t.holes.push(o),s.absarc(0,0,.078,0,Math.PI*2,!1),[t,s]}case"scales":return[r([[0,26],[7,16],[29,12],[29,6],[5,6],[5,-12],[16,-19],[16,-22],[-16,-22],[-16,-19],[-5,-12],[-5,6],[-29,6],[-29,12],[-7,16]]),...[-1,1].map(e=>r([[e*20,5],[e*31,-6],[e*25,-12],[e*15,-12],[e*9,-6]]))];case"orbit":return[M(23,14),r([[-35,-16],[-25,-5],[33,19],[25,8]])];case"bull":return[r([[-35,21],[-18,11],[0,19],[18,11],[35,21],[28,3],[15,-3],[8,-23],[-8,-23],[-15,-3],[-28,3]],[[-10,6],[10,6],[0,-8]])];case"bolt":return[r([[-3,25],[19,25],[4,6],[19,6],[-15,-28],[-6,-5],[-22,-5]])];case"eye":case"verdict":{const e=r([[-32,0],[-13,14],[13,14],[32,0],[13,-14],[-13,-14]],[[-13,0],[0,10],[13,0],[0,-10]]);return a==="eye"?[e,r([[-8,18],[0,27],[8,18]]),r([[-8,-18],[0,-27],[8,-18]])]:[e,r([[-24,19],[0,27],[24,19]]),r([[-24,-19],[0,-27],[24,-19]])]}case"pulse":return[r([[-34,4],[-18,4],[-8,21],[3,-4],[12,13],[19,4],[34,4],[34,-5],[15,-5],[13,-2],[2,-24],[-9,2],[-13,-5],[-34,-5]])];case"anvil":return[r([[-32,16],[32,16],[23,4],[8,-2],[3,-21],[-3,-21],[-8,-2],[-23,4]]),M(26,21)];case"shogi":return[r([[0,26],[19,15],[24,-24],[-24,-24],[-19,15]],[[0,13],[9,4],[11,-13],[-11,-13],[-9,4]])];case"pipes":return[r([[-30,8],[-16,-2],[-16,17],[-7,22],[-7,-9],[-4,-11],[-4,24],[5,27],[5,-11],[8,-9],[8,22],[17,16],[17,-2],[31,8],[26,-9],[0,-25],[-25,-9]])];case"mask":return[r([[-27,15],[-9,8],[0,23],[9,8],[27,15],[19,-11],[0,-26],[-19,-11]],[[-19,4],[-4,-2],[-6,-8],[-15,-5]],[[19,4],[4,-2],[6,-8],[15,-5]])];case"hourglass":return[r([[-23,23],[23,23],[9,0],[23,-23],[-23,-23],[-9,0]],[[-11,15],[11,15],[0,2]],[[-11,-15],[11,-15],[0,-2]])];case"diamond":return[r([[0,24],[19,0],[0,-24],[-19,0]])]}}const B=new Map;function K(a){const e=B.get(a);if(e)return e;if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=t.height=64;const o=t.getContext("2d");if(!o)return null;o.translate(32,32),o.scale(72,-72),o.fillStyle="#efe6d2";for(const n of E(a)){o.beginPath();for(const c of[n,...n.holes])c.getPoints(8).forEach(({x:p,y:l},v)=>{v?o.lineTo(p,l):o.moveTo(p,l)}),o.closePath();o.fill("evenodd")}const s=new z(t);return B.set(a,s),s}const U={plain:0,stripes:1,twin:2,peak:3,yoke:4,piping:5,grid:6,sash:7,lapels:8,chain:9},F={braves:{mark:"shield",cut:"stripes",shirt:"#2e2538",cap:"#362e3e",pants:"matching",trim:"#d7be9d"},twindrives:{mark:"gear",cut:"twin",shirt:"#304638",pants:"matching",trim:"#c59145"},longrunners:{mark:"mountain",cut:"peak",panel:"#703422",cap:"#ddc499",thread:"#842f1e"},crowns:{mark:"crown",cut:"yoke",shirt:"#e5d1ab",cap:"#ead4ae",panel:"#322321",trim:"#ce9445",thread:"#78431a"},correction:{mark:"scales",cut:"piping",shirt:"#e1d1b6",panel:"#976c4a",trim:"#be6636",thread:"#753920"},voidnebula:{mark:"orbit",cut:"piping",shirt:"#34303e",pants:"matching",panel:"#292433",trim:"#b08b54"},galaxybehemoth:{mark:"bull",cut:"yoke",shirt:"#ccba94",panel:"#24374b",trim:"#bb853d",cap:"#1e2c3e",thread:"#dda241"},apocalypsehounds:{mark:"bolt",cut:"piping",shirt:"#3e302e",pants:"matching",panel:"#632717",trim:"#e65527"},metatron:{mark:"eye",cut:"lapels",shirt:"#ded1b4",panel:"#39293c",trim:"#b38739",thread:"#573819"},alarms:{mark:"pulse",cut:"twin",shirt:"#773636",pants:"matching",panel:"#3a2224",trim:"#e7bf86"},atlas:{mark:"anvil",cut:"yoke",shirt:"#433934",pants:"matching",panel:"#814825",trim:"#e3a34b"},laplace:{mark:"shogi",cut:"grid",shirt:"#38333e",pants:"matching",panel:"#1e1926",trim:"#d5ad74"},callnine:{mark:"pipes",cut:"lapels",shirt:"#ede1c7",panel:"#926830",trim:"#be8b47",cap:"#e6d2a5",thread:"#815626"},mirage:{mark:"mask",cut:"sash",shirt:"#46312b",pants:"matching",panel:"#a02720",trim:"#e5ba70"},refrain:{mark:"hourglass",cut:"chain",shirt:"#332d2b",pants:"matching",panel:"#604125",trim:"#daa65d"},convergence:{mark:"diamond",cut:"plain",shirt:"#efe6d2",cap:"#efe6d2",trim:"#d8ccb0"},correction_final:{mark:"verdict",cut:"yoke",shirt:"#efdbb5",panel:"#a73b21",trim:"#b8782b",thread:"#88290f"}},S={mark:"diamond",cut:"plain"},V=new Set([4,6]),d=()=>new i("#cfc4ad").multiplyScalar(.92),b=()=>new i("#312b28"),f=new Map([["home",{top:b(),bottom:b(),socks:b(),trim:null,unifyPants:!0,shadeHead:!1,band:new i("#e8560c"),rim:new i("#e8560c").multiplyScalar(.5),rimPower:3.2}],["visitor",{top:d(),bottom:d(),socks:d(),trim:null,unifyPants:!1,shadeHead:!0,band:new i("#c9a24a"),rim:new i("#efe6d2").multiplyScalar(.5),rimPower:2.6}]]),u=.09,L=.6,$=a=>.299*a.r+.587*a.g+.114*a.b,j=.32;function I(a){const e=new i(a),t=$(e);return t<1e-4?e.setScalar(u):t<u?(e.multiplyScalar(u/t),e.lerp(new i(u,u,u),j)):t>L?e.multiplyScalar(L/t):e}function q(a){const e=`visitor:${a.id}`;if(!f.has(e)){const t=F[a.id]??S,o=t.shirt?new i(t.shirt):I(a.color),s=t.pants==="matching"?o.clone().multiplyScalar(.8):d(),n=t.panel?new i(t.panel):o.clone();f.set(e,{kit:t,top:o,bottom:s,socks:n,trim:new i(t.trim??a.accent),unifyPants:!1,shadeHead:!0,band:new i(t.thread??t.trim??a.accent),rim:new i(a.accent).multiplyScalar(.5),rimPower:2.6})}return e}const C=new Map;function N(a){const e=f.get(a)??f.get("visitor");if(!e.shadeHead)return null;let t=C.get(a);if(!t){const{mark:o,cap:s}=e.kit??S,n=s?new i(s):e.top.clone().multiplyScalar(.74),c=e.band;t={mark:o,cap:new w({color:n,roughness:.88,side:k}),band:new w({color:c,roughness:.56,metalness:.18,side:k})},C.set(a,t)}return t}const x=new WeakMap;function _(a,e,t,o){if(!(a instanceof w))return a;const s=f.get(e)??f.get("visitor"),n=s.unifyPants&&t,c=n?`${e}|pants`:e,p=x.get(a)?.get(c);if(p)return p;const l=a.clone(),{mark:v,cut:J}=s.kit??S;o.boundingBox||o.computeBoundingBox();const h=o.boundingBox,T=h.getCenter(new R),H=new A(T.x,h.min.y,T.z,1/(h.max.y-h.min.y||1));l.onBeforeCompile=m=>{m.uniforms.teamCut={value:H},m.uniforms.teamJersey={value:U[J]},m.uniforms.teamBadge={value:s.shadeHead?K(v):null},m.uniforms.teamThread={value:s.band},m.uniforms.teamPanel={value:s.socks},m.uniforms.teamTop={value:s.top},m.uniforms.teamBottom={value:s.bottom},m.uniforms.teamSocks={value:s.socks},m.uniforms.teamTrim={value:s.trim??new i(0,0,0)},m.uniforms.teamTrimMix={value:s.trim?1:0},m.uniforms.teamUnifyPants={value:n?1:0},m.uniforms.teamShadeHead={value:s.shadeHead?1:0},m.uniforms.teamRim={value:s.rim},m.uniforms.teamRimPower={value:s.rimPower},m.vertexShader=`uniform vec4 teamCut; varying vec3 vTeamPos; attribute float teamBody; attribute vec3 teamPart; varying float vTeamBody; varying vec3 vTeamPart;
`+m.vertexShader,m.vertexShader=m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTeamPos = (position - teamCut.xyz) * teamCut.w; vTeamBody = teamBody; vTeamPart = teamPart;`),m.fragmentShader=`uniform float teamJersey; uniform sampler2D teamBadge; uniform vec3 teamThread; uniform vec3 teamPanel; varying vec3 vTeamPos; uniform vec3 teamTop; uniform vec3 teamBottom; uniform vec3 teamSocks; uniform vec3 teamTrim; uniform float teamTrimMix; uniform float teamUnifyPants; uniform float teamShadeHead; uniform vec3 teamRim; uniform float teamRimPower; varying float vTeamBody; varying vec3 vTeamPart;
`+m.fragmentShader,m.fragmentShader=m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 teamSrc = diffuseColor.rgb;
      float teamLum = dot(teamSrc, vec3(0.299, 0.587, 0.114));
      float teamOnBody = smoothstep(0.35, 0.65, vTeamBody);
      float teamLegs = smoothstep(0.35, 0.65, vTeamPart.x);
      float teamFoot = smoothstep(0.35, 0.65, vTeamPart.y);
      float teamShin = smoothstep(0.35, 0.65, vTeamPart.z);
      // 暗い布：上着／ズボン／靴下で色を分ける。
      vec3 teamCloth = mix(teamTop, mix(teamBottom, teamSocks, teamShin), teamLegs);
      float teamDark = (1.0 - smoothstep(0.018, 0.085, teamLum)) * teamOnBody;
      // 生成りのズボン（明るくて赤みの弱い所）を、ズボンの色へそろえる。靴は塗らない。
      float teamRedness = teamSrc.r / max(teamSrc.g, 0.0001);
      float teamLight = smoothstep(0.06, 0.14, teamLum) * (1.0 - smoothstep(1.30, 1.40, teamRedness)) * teamLegs * (1.0 - teamFoot) * teamUnifyPants * teamOnBody;
      // 脚の橙の線（靴下の帯・ズボンの側線）を差し色へ。脚に肌は無いので、彩度で選べる。
      float teamMax = max(teamSrc.r, max(teamSrc.g, teamSrc.b));
      float teamSat = (teamMax - min(teamSrc.r, min(teamSrc.g, teamSrc.b))) / max(teamMax, 0.0001);
      float teamLine = smoothstep(0.6, 0.8, teamSat) * step(teamSrc.g, teamSrc.r) * smoothstep(0.03, 0.08, teamLum) * teamLegs * (1.0 - teamFoot) * teamTrimMix * teamOnBody;
      vec3 teamOut = mix(teamSrc, teamCloth * (0.78 + teamLum * 6.0), teamDark);
      teamOut = mix(teamOut, teamBottom * (0.5 + teamLum * 0.95), teamLight);
      teamOut = mix(teamOut, teamTrim * (0.55 + teamLum * 1.6), teamLine);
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
      diffuseColor.rgb = teamOut;`),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
      float teamEdge = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), teamRimPower);
      // 髪と顔には弱く乗せる（強いと、髪の縁が球団の色に染まって見える）。
      outgoingLight += teamRim * teamEdge * mix(0.22, 1.0, smoothstep(0.35, 0.65, vTeamBody));
      #include <opaque_fragment>`)},l.customProgramCacheKey=()=>"field-team-kit";const P=x.get(a)??new Map;return P.set(c,l),x.set(a,P),l}function X(a,e,t){const o=t!==void 0&&V.has(t);a.traverse(s=>{s instanceof D&&(s.material=Array.isArray(s.material)?s.material.map(n=>_(n,e,o,s.geometry)):_(s.material,e,o,s.geometry))})}const W=Object.freeze(Object.defineProperty({__proto__:null,applyTeamMaterial:X,capMaterialsFor:N,kitColor:I,visitorLook:q},Symbol.toStringTag,{value:"Module"}));export{X as a,E as b,N as c,W as t,q as v};
