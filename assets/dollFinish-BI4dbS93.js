import{aK as g,Z as v,ab as r,aj as x,a0 as y,_ as S,c as f,p as b}from"./three.module-BnwnE2VB.js";const w=`
    if (max(dollShape.x,dollShape.y) > .5) {
      float waist = mix(583.,571.,captain);
      float cuff = mix(278.,284.,captain);
      float legs = smoothstep(cuff-2.,cuff+3.,dp.y) * (1.-smoothstep(waist-1.,waist+4.,dp.y))
        * (1.-smoothstep(154.,171.,flank)) * teamOnBody;
      float seam = smoothstep(.048,.204,teamLum);
      float band = 1. - smoothstep(14.,18.,abs(dp.y - (443.+dp.x*.124-dp.z*.055)));
      float strap = captain * smoothstep(-1.,4.,dp.x) * band;
      float fold = sqrt(max(.0,teamLum)) * mix(8.1,11.9,captain);
      vec3 cream = vec3(.78,.665,.513) * clamp(fold,.18,1.15);
      vec3 piping = mix(diffuseColor.rgb,vec3(.048,.026,.017),captain);
      vec3 trouser = mix(cream,piping,seam);
      diffuseColor.rgb = mix(diffuseColor.rgb,trouser,legs*(1.-strap));
      roughnessFactor = mix(roughnessFactor,.53,legs*strap);
    }`;function k(e){e.vertexShader=`uniform vec4 dollFrame; uniform vec4 dollShape;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <morphtarget_vertex>",`
    #include <morphtarget_vertex>
    vec3 skull = vTeamPos * dollFrame.w + dollFrame.xyz;
    float side = abs(skull.x);
    float temple = smoothstep(65.,94.,skull.z) * (1.-smoothstep(72.,104.,side));
    vec3 shape = vec3(0.);
    if (dollShape.y > .5) {
      float repose = smoothstep(984.,998.,skull.y) * (1.-smoothstep(1015.,1039.,skull.y));
      float setJaw = 0., shouting = 0., answer = 0.;
      #if defined(USE_MORPHTARGETS) && MORPHTARGETS_COUNT >= 4
        answer = smoothstep(.3,.94,morphTargetInfluences[0]);
        setJaw = morphTargetInfluences[2];
        shouting = morphTargetInfluences[3];
      #endif
      float cool = smoothstep(21.,73.,side);
      float slope = 4.4 - 9.6*cool + (1.-cool)*(1.8*shouting-.9*setJaw);
      float chin = smoothstep(836.,859.,skull.y) * (1.-smoothstep(879.,919.,skull.y));
      float smile = (1.-smoothstep(0.,19.,abs(side-24.))) * (1.-smoothstep(0.,13.,abs(skull.y-911.)));
      float centre = (1.-smoothstep(5.,23.,side)) * (1.-smoothstep(0.,13.,abs(skull.y-909.)));
      float lower = (1.-smoothstep(0.,26.,abs(side-47.))) * (1.-smoothstep(0.,10.,abs(skull.y-971.)));
      shape.xy = temple * vec2(chin*skull.x*.034, slope*repose - 3.2*chin
        + smile*(3.41*shouting + .89*setJaw) - 1.07*lower*(1.-setJaw)
        + answer*((skull.x<0. ? 5.48 : 3.65)*smile - 1.93*centre));
    } else if (dollShape.w > .5) {
      float jaw = smoothstep(845.,881.,skull.y) * (1.-smoothstep(906.,964.,skull.y));
      float muzzle = smoothstep(20.,98.,skull.z) * (1.-smoothstep(86.,110.,side));
      float corner = (1.-smoothstep(17.,54.,side));
      shape.x = muzzle * jaw * skull.x * .12;
      shape.y = -muzzle * jaw * (5. + 4.6*corner);
      shape.z = muzzle * jaw * (4.7 + 3.1*corner);
    }
    transformed += shape / (dollFrame.w*teamCut.w);`)}function z(e,a,t){if(F(e,t),e.uniforms.dollEyes={value:new r(...t?.eyes??[0,-1e3,0,-1e3])},e.uniforms.dollFrame={value:new r(...t?.frame??[0,0,0,1200])},t?.nativePortrait){e.uniforms.lidDepth={value:new r(...t.lidDepth??[0,0,0,0])};const o=`
      uniform vec4 dollEyes, dollFrame, lidDepth;
      float lidSurface(vec3 pos, float u) {
        float depth = (pos.x < 0. ? lidDepth.x : lidDepth.y) - u * (lidDepth.z + u * lidDepth.w);
        return smoothstep(12.,30.,pos.z) * (1. - smoothstep(6.,11.,pos.z-depth));
      }
    `;e.vertexShader=o+`uniform vec3 lidFrame;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      #if defined(USE_MORPHTARGETS) && MORPHTARGETS_COUNT > 0
        float wink = morphTargetInfluences[MORPHTARGETS_COUNT-1];
        if (wink > .001 && lidFrame.x > 0.) {
          vec3 p = (position - teamCut.xyz) * teamCut.w * dollFrame.w + dollFrame.xyz;
          vec2 d = p.xy - (p.x < 0. ? dollEyes.xy : dollEyes.zw);
          float u = d.x * sign(p.x);
          float v = d.y - u * lidFrame.z;
          float k = lidSurface(p,u) * (1. - smoothstep(.82,1.19,abs(u)/lidFrame.x))
            * (1. - smoothstep(.94,1.57,abs(v)/lidFrame.y));
          vec3 dome = normalize(vec3(.006*p.x,.014*v,.95));
          objectNormal = mix(objectNormal,dome,smoothstep(.18,.9,wink)*k);
        }
      #endif`),e.fragmentShader=o+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      vec3 dp = vTeamPos * dollFrame.w + dollFrame.xyz;
      vec2 eye = dp.xy - (dp.x < 0. ? dollEyes.xy : dollEyes.zw);
      vec3 dollShade = vec3(1.);
      float laughing = 0.;
      float lens = 0.;
      ${c(!0)}`);return}k(e),e.uniforms.dollShape={value:new r(a===6?1:0,a===4?1:0,a===3?1:0,t?.key==="inukai"?1:0)},e.fragmentShader=`uniform vec4 dollEyes; uniform vec4 dollFrame; uniform vec4 dollShape;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    vec3 dp = vTeamPos * dollFrame.w + dollFrame.xyz;
    float flank = abs(dp.x);
    vec3 dollShade = vec3(1.);
    #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
      dollShade = vColor.rgb;
    #endif
    float head = 1. - teamOnBody;
    float brass = smoothstep(.24,.46,teamSat) * smoothstep(.06,.21,teamLum)
      * (1.-smoothstep(.55, .86, teamLum)) * teamOnBody;
    float arms = smoothstep(147.,192.,flank) * smoothstep(464.,506.,dp.y) * (1.-smoothstep(653.,696.,dp.y));
    float neckline = (1.-smoothstep(47.,62.,flank)) * smoothstep(714.,774.,dp.y) * smoothstep(12.,41.,dp.z);
    float skin = max(head, max(neckline,arms)) * smoothstep(.088,.28,teamLum)
      * smoothstep(.045,.12,teamSrc.r-teamSrc.b);
    float buckle = (1.-smoothstep(43.,54.,abs(dp.y - 600.))) * (1.-smoothstep(98.,124.,flank));
    float belt = buckle * (1.-teamFoot);
    float leather = max(belt, max(teamFoot, smoothstep(217.,265.,flank) * (1.-smoothstep(550.,632.,dp.y))));
    float felt = teamOnBody * (1.-max(skin,leather));
    float hair = head * (1.-smoothstep(.022,.099,teamLum));
    float eyeCover = dollShape.z * smoothstep(6.,14.,dp.x) * (1.-smoothstep(76.,88.,dp.x))
      * (1.-smoothstep(16.,27.,abs(dp.y-950.))) * smoothstep(53.,78.,dp.z) * (1.-smoothstep(.14,.31,teamSrc.r-teamSrc.b));
    roughnessFactor = mix(.75,.91,felt);
    roughnessFactor = mix(roughnessFactor,.55,hair);
    roughnessFactor = mix(roughnessFactor,.51,leather);
    roughnessFactor = mix(roughnessFactor,.39,max(eyeCover,brass*belt));
    float captain = dollShape.y;
    // 前腕・頬・首の塗装を同じ色温度で。橙の縫い取り、下まつげ、金茶の瞳の明るさは保つ。
    vec3 terra = mix(teamSrc,vec3(teamLum),.1) * vec3(.78,.778,.884);
    diffuseColor.rgb = mix(diffuseColor.rgb,terra,skin*captain);
    vec2 eye = dp.xy - (dp.x < 0. ? dollEyes.xy : dollEyes.zw);
    // 角膜の反射を瞳の上に留める。眼帯と横髪が横切った時は、その面を光らせない。
    float lens = (1.-smoothstep(10.,16.,length(eye*vec2(1.,1.18)))) * smoothstep(49.,73.,dp.z) * (1.-eyeCover);
    roughnessFactor = mix(roughnessFactor,.29,lens);
    float face = smoothstep(50.,100.,dp.z) * head * (1. - smoothstep(90.,130.,flank));
    diffuseColor.rgb *= 1. - .265*hair;
    float velour = 1.-smoothstep(.05,.18,teamLum);
    diffuseColor.rgb *= mix(vec3(1.), vec3(.86,.94,1.03),velour*felt);
    roughnessFactor = mix(roughnessFactor,.473,skin*face);
    // 皮膚の奥に通る暖色。眉や瞳の黒は皮膚の色で持ち上げない。
    float flush = smoothstep(846.,928.,dp.y)*(1.-smoothstep(954.,979.,dp.y))
      * smoothstep(10.,46.,flank) * (1.-smoothstep(74.,106.,flank));
    diffuseColor.rgb *= mix(vec3(1.),vec3(1.035,.917,.926),skin*face*flush);
    float chin = head * smoothstep(810.,878.,dp.y) * (1.-smoothstep(880.,930.,dp.y));
    diffuseColor.rgb *= 1. - .09*skin*chin;
    // 犬飼の無精髭を頬の陰から起こし、白い前髪は焦がさない。
    float stubble = dollShape.w * head * smoothstep(23.,62.,dp.z) *
      (1.-smoothstep(920.,960.,dp.y- .23*flank));
    diffuseColor.rgb *= 1. - stubble * (.27 + .38*(1.-smoothstep(.072,.31,teamLum)));
    diffuseColor.rgb *= mix(vec3(1.),vec3(.86,.81,.775),skin*dollShape.w);
    // 織りの斜線は寄った時だけ見える。画素より細くなった時は消し、守備の引きでちらつかせない。
    float laughing = ${t?.voice&&m?"smoothstep(.38,.66,vSpeech.y)":"0."};
    ${c(!1)}
    float yarn = dot(dp,vec3(1.25,1.38,.75));
    float lightCloth = felt * smoothstep(.22,.82,teamLum);
    float trim = teamOnBody * smoothstep(.26,.63,teamSrc.r) * smoothstep(.093,.43,teamSrc.r-teamSrc.g) * (1.-skin);
    diffuseColor.rgb *= mix(vec3(1.),vec3(.69,.652,.63),captain*max(lightCloth,.83*trim));
    ${w}
    float closeUp = 1. - smoothstep(1.55,3.7,fwidth(yarn));
    // 生成りの肩と袖で布目と折りの陰影が白く飛ばないよう、真鍮と別の艶にする。
    diffuseColor.rgb *= mix(vec3(1.),vec3(.77,.799,.824),smoothstep(.37,.83,teamLum)*felt);
    roughnessFactor = mix(roughnessFactor,.78,felt*.63);
    diffuseColor.rgb *= 1.+felt*closeUp*( .055*sin(yarn)+.029*cos(yarn*1.07+dp.x));
  `),e.fragmentShader=e.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
    metalnessFactor = max(metalnessFactor,.47 * max(eyeCover,brass*belt));`),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
    // 目を細めても瞳の奥の黒は残る。球を待つ間に視線を落とし、横の光は黒目の上だけに返す。
    float tensed = ${t?.voice&&m?"mix(vSpeech.z, vSpeech.x, captain)":"0."};
    vec2 iris = eye + vec2(0.,1.87*smoothstep(.38,.96,tensed));
    vec2 delta = iris - vec2(3.85,3.1) - vec2(2.2,1.3) * normal.xy;
    // 寄りでは眼球の丸みに沿う点光、打席の中景ではその平均。遠景の一画素を白く点滅させない。
    float pixel = fwidth(dp.y);
    float pupil = (1.-smoothstep(5.,13.,pixel)) * (1.-smoothstep(8.,12.,abs(eye.y))) * lens * (1.-smoothstep(.17,.37,teamLum));
    pupil *= 1.-smoothstep(.12,.56,squint);
    float glazeEdge = length(iris*vec2(1.,1.086));
    float center = 1.-smoothstep(4.9,8.45,glazeEdge);
    float eyeRing = smoothstep(6.,8.,glazeEdge)*(1.-smoothstep(9.,11.,glazeEdge));
    float bloom = min(3.,pixel*.428);
    vec3 ink = vec3(.017,.009,.007);
    float contract = min(1., center + eyeRing*.357);
    outgoingLight = mix(outgoingLight, ink*.59, pupil * contract * (.62+.32*captain));
    float pinpoint = 1. - smoothstep(.96,2.57+bloom,length(delta));
    float mirror = exp(-dot(delta,delta)*.067);
    float honey = (1.-smoothstep(.71,3.71,abs(iris.y+6.))) * (1.-smoothstep(7.1,9.8,glazeEdge));
    // 瞳の下側は球場の金色。上側に細い照明の弧、向きの反対に小さな点光。
    float lamp = length((iris+vec2(4.,3.5))*vec2(1.,1.26));
    float catchLight = (1.-smoothstep(.65,1.65+.68*bloom,lamp)) * (1.-smoothstep(1.9,4.1,pixel));
    float stripe = 1.-smoothstep(.45,1.+.96*bloom,abs(eye.y+eye.x*eye.x*.063-4.35));
    float turn = 1.-smoothstep(.01,.86,abs(normal.x));
    vec3 tincture = vec3(.092,.044,.021) + vec3(.082,.022,.001)*captain;
    outgoingLight += pupil * (vec3(1.,.94,.89) * (pinpoint*.61+mirror*.072+.174*catchLight)
      + vec3(.076,.044,.031)*stripe*turn + tincture*honey);
    // ニスを引いた髪の面と、光を透かす頬・耳・手の縁。白布の肩は布目だけを残す。
    float roll = 1. - clamp(dot(normal,normalize(vViewPosition)),.0,1.);
    float glancing = roll*roll * (.24+.76*smoothstep(-.31,.81,normal.y));
    outgoingLight += glancing * (vec3(.143,.048,.025) * skin
      + vec3(.027,.021,.016) * (hair + leather*.81));
    float hairRoll = (1.-smoothstep(.023,.22,abs(normal.y-.39+.14*normal.x*normal.x)));
    float glaze = pow(max(0.,dot(normal,normalize(vec3(.31,.23,.91)))),23.);
    outgoingLight += vec3(.019,.016,.015)*hair*smoothstep(.26,.91,normal.y)
      + vec3(.014,.014,.018)*hairRoll*hair + vec3(.018,.015,.014)*glaze*skin*face;
    float weave = 1.-smoothstep(.03,.91,abs(normal.x*.32-normal.y));
    outgoingLight += vec3(.009,.008,.007)*weave*weave*felt*velour;
    #include <opaque_fragment>`),m&&t?.voice&&C(e,t)}function F(e,a){const[t,o,i,n]=a?.lids??[0,0,0,0];e.uniforms.lidFrame={value:new f(t,o,i)},e.uniforms.lidPaint={value:new b(n)},e.vertexShader=`varying float vLid;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <morphtarget_vertex>",`
    #include <morphtarget_vertex>
    vLid = 0.;
    #if defined(USE_MORPHTARGETS) && MORPHTARGETS_COUNT > 0
      vLid = morphTargetInfluences[MORPHTARGETS_COUNT-1];
    #endif`),e.fragmentShader=`uniform vec3 lidFrame; uniform vec3 lidPaint; varying float vLid;
`+e.fragmentShader}const c=e=>`
    float squint = lidFrame.x > 0. ? clamp(vLid,0.,1.) : 0.;
    float fringe = max(.86,1.12*fwidth(eye.y));
    if (squint>.001 && abs(eye.x)<45. && abs(eye.y)<32. && dp.z>${e?"12.":"30."}) {
      float travel = eye.x*sign(dp.x);
      float w = travel / max(1.,lidFrame.x);
      float bend = w*w;
      float dh = eye.y - travel * lidFrame.z;
      float fall = 1.-smoothstep(.84,1.21,abs(w));
      float curve = mix(-3.5 + 5.3*bend, 4.2 - 9.3*bend, laughing);
      float above = (1.13 - .25*bend) * lidFrame.y;
      float below = -(1.26 - .23*bend) * lidFrame.y;
      float curtain = mix(above,curve,squint);
      float bottom = mix(below,curve,squint);
      float reveal = smoothstep(curtain-fringe,curtain+fringe,dh)
        + 1.-smoothstep(bottom-fringe,bottom+fringe,dh);
      float lidShape = fall * ${e?"lidSurface(dp,travel)":"smoothstep(40.,69.,dp.z)"}
        * (1.-smoothstep(above-1.,above+5.7,dh)) * smoothstep(below-6.,below+4.1,dh);
      float closed = min(1.,reveal)*lidShape*smoothstep(.04,.47,squint);
      vec3 colour = lidPaint * vec3(1.,.939,.895)*(.977-.11*bend-.081*max(dh,0.)/lidFrame.y);
      float lashes = 1.-smoothstep((1.31+.85*laughing)*fall,2.2*fall+fringe+1.1*laughing,abs(dh-curtain));
      colour *= mix(vec3(1.),vec3(.93,.78,.821),laughing);
      float lidRim = smoothstep(.51,1.12,abs(dh)/lidFrame.y);
      colour *= mix(1.,.81, lidRim * laughing);
      colour = mix(colour,vec3(.04,.018,.012),lashes*.97) * dollShade;
      diffuseColor.rgb = mix(diffuseColor.rgb,colour,closed);
      lens *= 1.-closed;
      roughnessFactor = mix(roughnessFactor,.64,closed);
    }`;let m,p;function L(){return p??=new g().loadAsync("./assets/models/players/replies.webp").then(e=>{e.colorSpace=v,e.flipY=!1,e.anisotropy=4,m=e},()=>{p=void 0})}function C(e,a){const t=a.key===4||a.key===2||a.key===3?0:1,o=1/(a.mouth[3]*.76+6);e.uniforms.dollVoice={value:new r(t,a.key===8?1:0,68*o,a.key===6?1:0)},e.uniforms.dollLip={value:new r(...a.mouth)},e.uniforms.dollSheet={value:m},e.vertexShader=`varying vec3 vSpeech;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <morphtarget_vertex>",`
    #include <morphtarget_vertex>
    vSpeech = vec3(0.);
    #if defined(USE_MORPHTARGETS) && MORPHTARGETS_COUNT >= 4
      vSpeech = vec3(morphTargetInfluences[2], morphTargetInfluences[3], morphTargetInfluences[0]);
    #endif`),e.fragmentShader=`uniform vec4 dollLip; uniform vec4 dollVoice; uniform sampler2D dollSheet; varying vec3 vSpeech;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <metalnessmap_fragment>",`
    #include <metalnessmap_fragment>
    float press = clamp(vSpeech.x+vSpeech.y,0.,1.);
    float reading = dollVoice.y * smoothstep(.54,.99,vSpeech.z);
    float eyes = max(press,reading);
    if (eyes > .015 && dp.z > 36. && head > 0.) {
      vec2 lip = dp.xy - dollLip.xy;
      float call = 1. - step(vSpeech.y,vSpeech.x);
      // 上一列は高安と鈴木の歯を食いしばる口、叫ぶ口。唇の高さは開口量に合わせて広げる。
      float catcher = dollVoice.y;
      float actor = 1.-catcher-captain;
      float rise = smoothstep(.022,.48,press);
      float extent = mix(.61,1.,smoothstep(.08,1.,press));
      if (abs(lip.x)<52. && abs(lip.y)<25. && dp.z>68.) {
        float local = lip.x / dollLip.w;
        float corner = clamp(local*local,0.,1.);
        float guide = mix(.74,2.21,catcher)*corner*(1.-call*.46);
        // 山本は笑うと左右で口角の高さが違う。口を結ぶときは元の歯を覆う。
        guide += actor*corner*(mix(.87,.89,call)+dollVoice.w*(lip.x>0.?7.4:2.5));
        float across = mix(mix(2.77,2.23,catcher),dollVoice.z,actor);
        float vertical = mix(4.94,4.28,call) - dollVoice.w*(1.-call)*.92;
        vec2 sampleAt = vec2(lip.x*across, (guide-lip.y)*vertical/extent);
        vec2 clipAt = clamp(sampleAt,vec2(-80.,-62.),vec2(80.,62.));
        vec2 uvOral = vec2(82.+164.*call+dollVoice.x*328.,64.) + clipAt;
        vec3 pigment = texture2D(dollSheet,uvOral/vec2(656.,256.)).rgb;
        float band = mix(32.+dollVoice.w*15.,59.,call);
        float inside = (1.-smoothstep(63.,76.,abs(sampleAt.x)))
          * (1.-smoothstep(band-8.,band+2.,abs(sampleAt.y)));
        float onSkin = smoothstep(.095,.41,pigment.r-pigment.b) * smoothstep(.07,.39,pigment.r);
        float cover = rise * inside * smoothstep(73.,93.,dp.z);
        pigment *= mix(vec3(1.,.993,.978),vec3(.96,.9,.83),onSkin*dollVoice.x) * mix(vec3(1.),dollShade,.49);
        diffuseColor.rgb = mix(diffuseColor.rgb,pigment,cover*(1.-(.53-dollVoice.w*.39)*onSkin));
        roughnessFactor = mix(roughnessFactor,mix(.41,.56,onSkin),cover);
      }
      // 鈴木の糸目は、球を引きつけた一瞬に開く。噛みしめと目線の強さを分け、唇には微笑を残す。
      if (catcher>.5 && abs(lip.x)<104. && lip.y>15. && lip.y<115.) {
        float openEyes = smoothstep(.08,.89,eyes);
        float lift = lip.y-54.;
        float tail = smoothstep(12.,72.,abs(lip.x));
        float fold = mix(5.5,26.,tail);
        float clearance = mix(27.,31.,tail);
        // 上の瞼と一緒に眉頭を下げる。元の眉を残したまま新しい眉を重ねない。
        float gap = mix(clearance,fold,openEyes);
        float arc = max(0.,lift-gap) + min(gap,max(0.,lift))*fold/gap;
        float lower = min(.0,lift) / mix(.35,1.,openEyes);
        vec2 gaze = vec2(lip.x*1.48, 9.-1.52*arc-2.14*lower);
        float textureX = 164.+328.*call;
        vec2 tile = vec2(textureX,192.) + clamp(gaze,vec2(-160.,-60.),vec2(160.,60.));
        vec3 pigment = texture2D(dollSheet,tile/vec2(656.,256.)).rgb;
        float temple = abs(lip.x) + max(.0,-gaze.y-14.) * .99;
        float area = (1.-smoothstep(81.,99.,abs(lip.x))) * smoothstep(-79.,-61.,gaze.y)
          * (1.-smoothstep(30.,58.,gaze.y));
        float brow = smoothstep(9.,21.,abs(lip.x))*(1.-smoothstep(71.,88.,abs(lip.x))) *
          smoothstep(66.,73.,lip.y)*(1.-smoothstep(98.,105.,lip.y));
        float flesh = smoothstep(.038,.19,pigment.r-pigment.b) * smoothstep(.06,.26,pigment.r);
        float visible = smoothstep(34.,73.,dp.z) * (1.-smoothstep(129.,148.,dp.z));
        float cover = max(area,brow) * visible * smoothstep(.09,.25,eyes);
        vec3 clay = vec3(.97,.607,.385);
        pigment = mix(pigment,clay,.62*flesh);
        pigment = mix(pigment,clay,smoothstep(86.,111.,temple)*smoothstep(23.,49.,-gaze.y));
        pigment = mix(pigment,clay,smoothstep(52.,71.,-gaze.y));
        float pupil = 1.-smoothstep(8.,16.,length(vec2(abs(lip.x)-54.,lift*1.5)));
        // 顔を上げた時だけ、球場の灯が瞳に返る。
        float light = length(vec2(lip.x-54.*sign(lip.x)-3.3,lift-1.3));
        pigment *= dollShade;
        pigment += openEyes * pupil * vec3(.49,.33,.17) * (1.-smoothstep(.42,2.45,light));
        diffuseColor.rgb = mix(diffuseColor.rgb,pigment,cover);
      }
    }
    `)}function T(e){e.vertexShader=`varying vec2 vGlass;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vGlass = uv * 2. - 1.;`),e.fragmentShader=`varying vec2 vGlass;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 reflection = reflect(-normalize(vViewPosition), normal);
    float level = .13 - .34 * (reflection.y + .76) + .11 * reflection.x;
    float taper = smoothstep(0.,.34,1.-abs(vGlass.x));
    float spread = max(.18, fwidth(vGlass.y)*.51);
    float beam = exp(-pow(abs((vGlass.y-level)/spread),2.)) * taper;
    float glassEdge = 1. - smoothstep(.7,.99,max(abs(vGlass.x),abs(vGlass.y)));
    float roll = exp(-pow(abs((vGlass.x + reflection.x * 1.56 - .12) * 5.),2.));
    vec3 glass = mix(vec3(.142,.047,.012),vec3(.87,.398,.104),smoothstep(-.83,.36,vGlass.y));
    glass += vec3(1.14,.85,.53) * (beam+.18*roll);
    outgoingLight = mix(outgoingLight*.63, glass+outgoingLight*.16, glassEdge);
    #include <opaque_fragment>`)}function E(e,a){e.traverse(t=>{if(!(t instanceof x))return;const o=t.material;if(!(o instanceof y))return;if(o.userData.dollLens&&t.geometry.hasAttribute("uv")){o.onBeforeCompile=T,o.customProgramCacheKey=()=>"kuze-lenses";return}if(!o.userData.doll)return;const i=new S().setFromBufferAttribute(t.geometry.getAttribute("position")),n=i.getCenter(new f),h=new r(n.x,i.min.y,n.z,1/(i.max.y-i.min.y||1)),s=t.geometry.hasAttribute("gripNormal")&&t.morphTargetDictionary;o.onBeforeCompile=l=>{if(s&&s.grip!==void 0){const u=s.gripLeft??s.grip;l.vertexShader=`attribute vec4 gripNormal;
`+l.vertexShader,l.vertexShader=l.vertexShader.replace("#include <morphnormal_vertex>",`
          #include <morphnormal_vertex>
          #ifdef USE_MORPHTARGETS
            float fist = gripNormal.w >= 0. ? morphTargetInfluences[${s.grip}] : morphTargetInfluences[${u}];
            objectNormal = mix(objectNormal, gripNormal.xyz, abs(gripNormal.w) * fist);
          #endif`)}l.uniforms.teamCut={value:h},l.vertexShader=`uniform vec4 teamCut; varying vec3 vTeamPos; attribute float teamBody; attribute vec3 teamPart; varying vec2 clothMask;
`+l.vertexShader,l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vTeamPos = (position - teamCut.xyz) * teamCut.w;
        clothMask = vec2(teamBody,teamPart.y);`),l.fragmentShader=`varying vec3 vTeamPos; varying vec2 clothMask;
`+l.fragmentShader,l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 teamSrc = diffuseColor.rgb;
        float teamLum = dot(teamSrc,vec3(.299,.587,.114));
        float teamOnBody = smoothstep(.35,.65,clothMask.x);
        float teamFoot = smoothstep(.35,.65,clothMask.y);
        float hi = max(teamSrc.r,max(teamSrc.g,teamSrc.b));
        float teamSat = (hi - min(teamSrc.r,min(teamSrc.g,teamSrc.b))) / max(hi,.0001);`),z(l,a,o.userData.doll)};const d=o.userData.doll.nativePortrait?"portrait-":"";o.customProgramCacheKey=()=>d+(s?"starter-fingers-"+s.grip+"-"+s.gripLeft:"field-starter")})}export{z as a,E as f,L as l};
