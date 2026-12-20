const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/shadow-projection-debug-publisher-B45rU3rr.js","assets/index-BtT4-iIH.js","assets/vendor-react-core-ByPU7Wkd.js","assets/vendor-cismap-yp_kwbBL.js","assets/vendor-ui-D9O8onCF.js","assets/vendor-ui-icons-CSpYmU2t.js","assets/vendor-cismap-CL5-oUQF.css","assets/vendor-cesium-C9p7V7vj.js","assets/vendor-maplibre-7kBxlO2O.js","assets/vendor-leaflet-BdB5iRLV.js","assets/index-B47Z2_1t.css","assets/shadow-sun-vector-BhV55pFF.js","assets/ShadowProjectionDebugView-DYSIM2kS.js","assets/ViewStateVisualizer-CgmbJnl-.js","assets/ShadowSimulationDisplaySettingsPanel-BDy4u1Da.js","assets/ShadowSimulationCurveSettings-CpGo3P1Z.js"])))=>i.map(i=>d[i]);
import{a5 as Ur,cm as Hi,cn as tr,co as jo,cp as El,cq as Gr,c as jr,cr as ys,aS as ae,aN as ke,aT as qe,cs as ir,ct as Ht,cu as Pe,aV as kr,cv as _t,cw as xi,cx as Ss,cy as it,cz as Qn,bc as Ui,aa as Rl,cA as bl,cB as Gi,cC as $o,b7 as _e,bt as Zt,bk as Qt,cD as Ei,cE as Al,b9 as Ml,cF as Cl,bb as Ot,j as b,cG as fn,cH as Yo,b8 as Il,c4 as $r,O as ee,cI as dt,V as _,c5 as Dl,Q as Fe,cJ as qo,cK as Nl,cL as Pl,cM as Ko,cN as ki,cO as Xo,cP as H,a9 as ws,B as Zo,bJ as pa,cQ as Ts,cR as fa,cS as Ol,aU as ga,cT as Ll,cU as Fl,cV as Bl,cW as Qo,N as _s,cX as Hl,cY as Jo,cZ as Ul,aO as Ct,c_ as Gl,c$ as Ri,d0 as kl,d1 as zl,F as Ke,f as va,a2 as ec,d2 as Wl,ac as Vl,d3 as gn,d4 as jl,aY as $l,d5 as Si,d6 as tc,d7 as Jt,d8 as Yl,d9 as Jn,da as xs,db as rc,dc as ql,dd as Kl,a_ as rr,aL as Xl,de as Zl,df as ya,dg as Ql,bj as Jl,dh as Es,di as Mt,_ as Yr,z as bi,G as Rs,dj as Ge,dk as ic,dl as oi,dm as eu,dn as tu,dp as ru,dq as vn,dr as Sa,bq as iu,bo as nc,a as nu,b3 as Re,bf as yn,ds as Sn,dt as su,b2 as sc,du as au,dv as ou,dw as cu,dx as lu,b4 as wa,dy as Sr,dz as uu,dA as wn,bp as Tn,dB as du,dC as hu,dD as mu,m as pu,dE as fu,am as zr,dF as gu,bg as Ta,bl as vu,bm as yu,bn as Su,dG as ac,dH as wu,dI as Tu,dJ as _u,dK as xu,bs as _a,dL as Eu,dM as Ru}from"./index-BtT4-iIH.js";import{g as bu,r as W}from"./vendor-react-core-ByPU7Wkd.js";import{F as Tt,as as Au,bX as Mu,at as Cu,ab as Iu,a7 as oc,L as Du,K as Nu,bv as Pu,H as Ou}from"./vendor-ui-icons-CSpYmU2t.js";import{U as Lu,V as Fu,W as Bu,c as Hu}from"./vendor-ui-D9O8onCF.js";import"./vendor-cismap-yp_kwbBL.js";const xa=20;class Uu{constructor(e,r=256*1024**2){this.renderer=e,this.maximumBytes=r,this.quad.frustumCulled=!1,this.scene.add(this.quad)}target=null;key=null;broken=!1;captures=0;reuses=0;scene=new Ur;camera=new Hi;material=new tr({glslVersion:Gr,uniforms:{color:{value:null},depth:{value:null}},vertexShader:`out vec2 uvCopy;
      void main() { uvCopy = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      layout(location = 0) out highp vec4 outputColor;
      in vec2 uvCopy;
      uniform sampler2D color;
      uniform sampler2D depth;
      void main() {
        vec4 value = texture(color, uvCopy);
        if (value.a == 0.0) discard;
        #ifdef TONE_MAPPING
          value.rgb = toneMapping(value.rgb);
        #endif
        outputColor = linearToOutputTexel(value);
        // Offscreen capture uses [0,1]; restore the host framebuffer's actual
        // depth range, including MapLibre's reserved overlay range.
        gl_FragDepth = mix(gl_DepthRange.near, gl_DepthRange.far, texture(depth, uvCopy).r);
      }`,depthTest:!0,depthFunc:El,depthWrite:!0,transparent:!0,blending:jo});quad=new jr(new ys(2,2),this.material);get stats(){return{captures:this.captures,reuses:this.reuses,bytes:this.target?this.target.width*this.target.height*xa:0,broken:this.broken}}invalidate(){this.key=null}render(e,r,i,n){var v,g;const s=this.renderer;if(this.broken||!Number.isInteger(r)||!Number.isInteger(i)||r<1||i<1||r>s.capabilities.maxTextureSize||i>s.capabilities.maxTextureSize||r*i*xa>this.maximumBytes||!s.extensions.has("EXT_color_buffer_float"))return this.releaseTarget(),n(),!1;const a=s.getRenderTarget(),o=s.getActiveCubeFace(),c=s.getActiveMipmapLevel(),l=s.getViewport(new ae),u=s.getScissor(new ae),d=s.getScissorTest(),p=s.getClearColor(new ke),f=s.getClearAlpha(),h=s.autoClear,y=()=>{s.setRenderTarget(a,o,c),s.setViewport(l),s.setScissor(u),s.setScissorTest(d),s.setClearColor(p,f),s.autoClear=h};try{if(((v=this.target)==null?void 0:v.width)!==r||((g=this.target)==null?void 0:g.height)!==i){this.releaseTarget(),this.target=new qe(r,i,{type:_t,format:kr,minFilter:Pe,magFilter:Pe,depthTexture:new ir(r,i,Ht),samples:0});try{s.initRenderTarget(this.target)}catch{return this.broken=!0,this.releaseTarget(),y(),n(),!1}}const x=JSON.stringify([e,r,i,s.outputColorSpace,s.toneMapping,s.toneMappingExposure,a==null?void 0:a.texture.colorSpace]);return s.autoClear=!1,this.key!==x?(this.key=null,s.setRenderTarget(this.target),s.setViewport(new ae(0,0,r,i)),s.setScissorTest(!1),s.setClearColor(0,0),s.clear(!0,!0,!1),n(),this.key=x,this.captures+=1):this.reuses+=1,y(),s.autoClear=!1,this.material.uniforms.color.value=this.target.texture,this.material.uniforms.depth.value=this.target.depthTexture,s.render(this.scene,this.camera),!0}catch(x){throw this.invalidate(),x}finally{y()}}releaseTarget(){var e,r,i;(r=(e=this.target)==null?void 0:e.depthTexture)==null||r.dispose(),(i=this.target)==null||i.dispose(),this.target=null,this.key=null}dispose(){this.releaseTarget(),this.broken=!0,this.material.dispose(),this.quad.geometry.dispose()}}const Ea=(t,e,r,i,n)=>{const s=i+e,a=Math.floor(s),o=s-a;if(a===0)return{dateState:t,yearDayProgress:o};const c=n?{year:t.year,dayOfYear:(t.dayOfYear-1+a)%xi(t.year)+1}:Qn(t,a);return{dateState:(n?{...t,...c}:Ui({...t,...c},r))??t,yearDayProgress:o}},Ra=(t,e,r,i,n)=>{if(!n)return{dateState:{...t,minutes:(t.minutes+e)%1440},yearDayProgress:0};const s=Ss(t,r),a=Math.ceil(s.sunriseMinutes),o=Math.floor(s.sunsetMinutes),l=(i&&(t.minutes<a||t.minutes>o)?a:t.minutes)+e;return{dateState:{...t,minutes:l>o?a+(i?(l-a)%Math.max(1,o-a):0):l},yearDayProgress:0}},Gu=(t,e,r,i,n,s={})=>{const a=e??r;if(!(t!=null&&t.enabled)||!t.isAnimating)return{dateState:a,yearDayProgress:n};const o=s.elapsedMs!==void 0,c=(t.animationMode??it.DAY)===it.YEAR,l=t.animationDaylightOnly!==!1,u=t.animationCycleSeconds;if(o&&u!==void 0&&u>0){const p=Math.max(0,s.elapsedMs??0)/(u*1e3);if(c)return Ea(a,p*xi(a.year),i,n,!0);const f=Ss(a,i),h=l?Math.max(1,f.sunsetMinutes-f.sunriseMinutes):1440;return Ra(a,p*h,i,!0,l)}const d=(t.animationSpeed??4)*(o?Math.max(0,s.elapsedMs??0)*60/1e3:1);return c?Ea(a,d/(o?4:2),i,n,o):Ra(a,d,i,o,l)},ci=3,ku=.5,ct=64,ba=.01,Aa=(t,e,r)=>Math.min(r**2,Math.max(ct**2,Math.floor(t!==void 0&&Number.isFinite(t)&&t>0?t:e))),Ma=(t,e)=>{const{mapSize:r,maxMapSize:i,elevationSine:n,sunDiscGuardMeters:s,groundTexelFit:a}=e,o=t.right-t.left+2*s,c=t.top-t.bottom+2*s,l=Math.max(ba,Math.abs(n)),d=2*(a?ci+ku:ci);let p=r,f=r,h=!1,y=!1;const v=e.groundTexelTargetMeters;if(v!==void 0&&(!Number.isFinite(v)||v<=0))throw new RangeError("Shadow ground texel target must be positive and finite");if(v!==void 0){const $=oe=>Math.max(ct,2**Math.ceil(Math.log2(oe))),Y=$(o/v+d),F=$(c/(v*l)+d);p=Math.min(i,Y),f=Math.min(i,F),h=p<Y||f<F}else if(a){const $=o*l/c,Y=e.mapTexelBudget??r*r,F=d*($+1),oe=Y-d*d,P=2*oe/(F+Math.sqrt(F**2+4*$*oe)),V=$*P+d,X=P+d;h=V>i||X>i;const K=Math.max(o,c)/(r-d),de=Math.min(r,Math.max(ct,Math.ceil((o/K+d)/ct)*ct)),te=Math.min(r,Math.max(ct,Math.ceil((c/K+d)/ct)*ct));y=V<de||X<te;const Se=Math.min(Math.max(V,de,Y/i),i,Y/te),B=Z=>Math.floor(Z/ct+1e-9)*ct;p=Math.max(de,B(Se)),f=Math.max(te,B(Math.min(i,Y/p)))}const g=e.mapDimensions;g&&(y||(y=p!==g.width||f!==g.height),p=g.width,f=g.height);const x=o/Math.max(1,p-d),A=c/Math.max(1,f-d),I=Math.max(x,A,Number.EPSILON),E=a?x:I,O=a?A:I,M=Math.round((t.left+t.right)/2/E)*E,C=Math.round((t.bottom+t.top)/2/O)*O,D=E*p,L=O*f;return{left:M-D/2,right:M+D/2,bottom:C-L/2,top:C+L/2,mapWidth:p,mapHeight:f,metersPerTexelX:E,metersPerTexelY:O,guardMetersX:E*ci,guardMetersY:O*ci,groundTexelWidthMeters:E,groundTexelHeightMeters:Math.abs(n)>Number.EPSILON?O/Math.abs(n):1/0,groundTexelFitLimited:a&&(h||y||Math.abs(n)<ba)}},zu=(t,e,r)=>{if(r<=0)return{planarMeters:0,depthMeters:0};const i=Math.sqrt(Math.max(0,1-e**2)),n=i>Math.sin(r)?Math.asin(Math.sin(r)/i):Math.PI;return{planarMeters:2*t*Math.sin(Math.min(Math.PI,n+r)/2),depthMeters:2*t*Math.sin(r/2)}},Wr=Rl(.53/2),Wu=Math.PI*(3-Math.sqrt(5)),Vu=(t,e)=>{const r=Math.max(1,Math.floor(e)),i=(Math.floor(t)%r+r)%r,n=Wr*Math.sqrt((i+.5)/r),s=i*Wu;return{angularRadius:n,tangentA:Math.cos(s)*n,tangentB:Math.sin(s)*n}},ju=t=>{const e=Math.floor(t/2)+1,r=t%2===0?1:-1;return[r*(e*.7548776662466927%1-.5),r*(e*.5698402909980532%1-.5)]};var wr={},Tr={},Ca;function $u(){if(Ca)return Tr;Ca=1,Object.defineProperty(Tr,"__esModule",{value:!0}),Tr.default=void 0;var t={items_per_page:"/ Seite",jump_to:"Gehe zu",jump_to_confirm:"bestätigen",page:"Seite",prev_page:"Vorherige Seite",next_page:"Nächste Seite",prev_5:"5 Seiten zurück",next_5:"5 Seiten vor",prev_3:"3 Seiten zurück",next_3:"3 Seiten vor",page_size:"Page Size"};return Tr.default=t,Tr}var _r={},xr={},Er={},_n={exports:{}},Ia;function Yu(){return Ia||(Ia=1,(function(t){var e=bl();function r(n,s){var a=Object.keys(n);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(n);s&&(o=o.filter(function(c){return Object.getOwnPropertyDescriptor(n,c).enumerable})),a.push.apply(a,o)}return a}function i(n){for(var s=1;s<arguments.length;s++){var a=arguments[s]!=null?arguments[s]:{};s%2?r(Object(a),!0).forEach(function(o){e(n,o,a[o])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(a)):r(Object(a)).forEach(function(o){Object.defineProperty(n,o,Object.getOwnPropertyDescriptor(a,o))})}return n}t.exports=i,t.exports.__esModule=!0,t.exports.default=t.exports})(_n)),_n.exports}var Rr={},Da;function qu(){return Da||(Da=1,Object.defineProperty(Rr,"__esModule",{value:!0}),Rr.commonLocale=void 0,Rr.commonLocale={yearFormat:"YYYY",dayFormat:"D",cellMeridiemFormat:"A",monthBeforeYear:!0}),Rr}var Na;function Ku(){if(Na)return Er;Na=1;var t=Gi().default;Object.defineProperty(Er,"__esModule",{value:!0}),Er.default=void 0;var e=t(Yu()),r=qu(),i=(0,e.default)((0,e.default)({},r.commonLocale),{},{locale:"de_DE",today:"Heute",now:"Jetzt",backToToday:"Zurück zu Heute",ok:"OK",clear:"Zurücksetzen",month:"Monat",year:"Jahr",timeSelect:"Zeit wählen",dateSelect:"Datum wählen",monthSelect:"Wähle einen Monat",yearSelect:"Wähle ein Jahr",decadeSelect:"Wähle ein Jahrzehnt",dateFormat:"D.M.YYYY",dateTimeFormat:"D.M.YYYY HH:mm:ss",previousMonth:"Vorheriger Monat (PageUp)",nextMonth:"Nächster Monat (PageDown)",previousYear:"Vorheriges Jahr (Ctrl + left)",nextYear:"Nächstes Jahr (Ctrl + right)",previousDecade:"Vorheriges Jahrzehnt",nextDecade:"Nächstes Jahrzehnt",previousCentury:"Vorheriges Jahrhundert",nextCentury:"Nächstes Jahrhundert"});return Er.default=i,Er}var br={},Pa;function cc(){if(Pa)return br;Pa=1,Object.defineProperty(br,"__esModule",{value:!0}),br.default=void 0;const t={placeholder:"Zeit auswählen",rangePlaceholder:["Startzeit","Endzeit"]};return br.default=t,br}var Oa;function lc(){if(Oa)return xr;Oa=1;var t=Gi().default;Object.defineProperty(xr,"__esModule",{value:!0}),xr.default=void 0;var e=t(Ku()),r=t(cc());const i={lang:Object.assign({placeholder:"Datum auswählen",rangePlaceholder:["Startdatum","Enddatum"],shortWeekDays:["So","Mo","Di","Mi","Do","Fr","Sa"],shortMonths:["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"]},e.default),timePickerLocale:Object.assign({},r.default)};return xr.default=i,xr}var La;function Xu(){if(La)return _r;La=1;var t=Gi().default;Object.defineProperty(_r,"__esModule",{value:!0}),_r.default=void 0;var e=t(lc());return _r.default=e.default,_r}var Fa;function Zu(){if(Fa)return wr;Fa=1;var t=Gi().default;Object.defineProperty(wr,"__esModule",{value:!0}),wr.default=void 0;var e=t($u()),r=t(Xu()),i=t(lc()),n=t(cc());const s="${label} ist nicht gültig. ${type} erwartet",a={locale:"de",Pagination:e.default,DatePicker:i.default,TimePicker:n.default,Calendar:r.default,global:{placeholder:"Bitte auswählen"},Table:{filterTitle:"Filter-Menü",filterConfirm:"OK",filterReset:"Zurücksetzen",filterEmptyText:"Keine Filter",filterSearchPlaceholder:"Suche in Filtern",filterCheckall:"Alle auswählen",selectAll:"Selektiere Alle",selectInvert:"Selektion Invertieren",selectionAll:"Wählen Sie alle Daten aus",sortTitle:"Sortieren",emptyText:"Keine Daten",expand:"Zeile erweitern",collapse:"Zeile reduzieren",triggerDesc:"Klicken zur absteigenden Sortierung",triggerAsc:"Klicken zur aufsteigenden Sortierung",cancelSort:"Klicken zum Abbrechen der Sortierung"},Tour:{Next:"Weiter",Previous:"Zurück",Finish:"Fertig"},Modal:{okText:"OK",cancelText:"Abbrechen",justOkText:"OK"},Popconfirm:{okText:"OK",cancelText:"Abbrechen"},Transfer:{titles:["",""],searchPlaceholder:"Suchen",itemUnit:"Eintrag",itemsUnit:"Einträge",remove:"Entfernen",selectCurrent:"Alle auf aktueller Seite auswählen",removeCurrent:"Auswahl auf aktueller Seite aufheben",selectAll:"Alle auswählen",removeAll:"Auswahl aufheben",selectInvert:"Auswahl umkehren"},Upload:{uploading:"Hochladen...",removeFile:"Datei entfernen",uploadError:"Fehler beim Hochladen",previewFile:"Dateivorschau",downloadFile:"Download-Datei"},Empty:{description:"Keine Daten"},Text:{edit:"Bearbeiten",copy:"Kopieren",copied:"Kopiert",expand:"Erweitern"},Form:{defaultValidateMessages:{default:"Feld-Validierungsfehler: ${label}",required:"Bitte geben Sie ${label} an",enum:"${label} muss eines der folgenden sein [${enum}]",whitespace:"${label} darf kein Leerzeichen sein",date:{format:"${label} ist ein ungültiges Datumsformat",parse:"${label} kann nicht in ein Datum umgewandelt werden",invalid:"${label} ist ein ungültiges Datum"},types:{string:s,method:s,array:s,object:s,number:s,date:s,boolean:s,integer:s,float:s,regexp:s,email:s,url:s,hex:s},string:{len:"${label} muss genau ${len} Zeichen lang sein",min:"${label} muss mindestens ${min} Zeichen lang sein",max:"${label} darf höchstens ${max} Zeichen lang sein",range:"${label} muss zwischen ${min} und ${max} Zeichen lang sein"},number:{len:"${label} muss gleich ${len} sein",min:"${label} muss mindestens ${min} sein",max:"${label} darf maximal ${max} sein",range:"${label} muss zwischen ${min} und ${max} liegen"},array:{len:"Es müssen ${len} ${label} sein",min:"Es müssen mindestens ${min} ${label} sein",max:"Es dürfen maximal ${max} ${label} sein",range:"Die Anzahl an ${label} muss zwischen ${min} und ${max} liegen"},pattern:{mismatch:"${label} entspricht nicht dem ${pattern} Muster"}}},Image:{preview:"Vorschau"},QRCode:{expired:"QR-Code abgelaufen",refresh:"Aktualisieren"}};return wr.default=a,wr}var xn,Ba;function Qu(){return Ba||(Ba=1,xn=Zu()),xn}var Ju=Qu();const ed=bu(Ju),zi=(t,e,r)=>Ui(e,r)??t,td=(t,e,r,i)=>zi(t,{...t,year:e,dayOfYear:r},i),rd=(t,e,r=new Date)=>{const i=$o(r,t.timeZone);return zi(t,{...i,minutes:t.minutes},e)},id=(t,e,r=new Date)=>{const i=$o(r,t.timeZone);return Ui(i,e)??t},es=new WeakMap,uc=t=>{let e=es.get(t);return e||(e={owners:new Set,listeners:new Set},es.set(t,e)),e},nd=t=>{const e=W.useMemo(()=>Symbol("shadow-time-control"),[t]),r=W.useCallback(i=>{if(!t)return;const n=uc(t),s=n.owners.size>0;i?n.owners.add(e):n.owners.delete(e),s!==n.owners.size>0&&n.listeners.forEach(a=>a())},[t,e]);return W.useEffect(()=>()=>r(!1),[r]),r},sd=t=>{const e=W.useCallback(i=>{if(!t)return()=>{};const{listeners:n}=uc(t);return n.add(i),()=>{n.delete(i)}},[t]),r=W.useCallback(()=>{var i;return t!==null&&(((i=es.get(t))==null?void 0:i.owners.size)??0)>0},[t]);return W.useSyncExternalStore(e,r,()=>!1)},ad=(t,e)=>({latitude:(t==null?void 0:t.latitude)??e.latitude,longitude:(t==null?void 0:t.longitude)??e.longitude}),od=(t,e)=>t.latitude===e.latitude&&t.longitude===e.longitude,Ha=(t,e,r)=>{const i=t==null?void 0:t.getCenter();return ad(i?{latitude:i.lat,longitude:i.lng}:null,{latitude:e,longitude:r})},dc=(t,e,r)=>{const[i,n]=W.useState(()=>Ha(t,e,r));return W.useEffect(()=>{const s=()=>{const a=Ha(t,e,r);n(o=>od(o,a)?o:a)};if(s(),!!t)return t.on(_e.MOVE_END,s),()=>{t.off(_e.MOVE_END,s)}},[e,r,t]),i},Ar="flex h-9 min-w-0 items-center justify-center whitespace-nowrap rounded-md border border-neutral-300 bg-white px-1 text-center text-sm text-neutral-800 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40",hc="h-8 whitespace-nowrap border-r border-neutral-300 px-3 text-sm text-neutral-700 transition-colors last:border-r-0 hover:text-amber-700",Ag=[{label:"120 FPS",value:Zt.FPS_120},{label:"60 FPS",value:Zt.FPS_60},{label:"30 FPS",value:Zt.FPS_30},{label:"Ultra",value:Zt.ULTRA}],Mg=[{label:"0,25 px",value:.25},{label:"0,5 px",value:.5},{label:"1 px",value:1},{label:"2 px",value:2},{label:"4 px",value:4}],Cg=[{value:Qt.HDR_16,label:"HDR · 16 Bit (Experiment)"},{value:Qt.HDR_16_32,label:"HDR · 16/32 Bit (Standard)"},{value:Qt.HDR_32,label:"HDR · 32 Bit (ohne MSAA)"},{value:Qt.SDR_8,label:"SDR · 8 Bit (Experiment)"}],cd=t=>`${String(t).padStart(2,"0")}:00`,mc=(t,e,r)=>({"--shadow-range-progress":`${r>e?Math.max(0,Math.min(100,(t-e)/(r-e)*100)):0}%`});var wi={exports:{}},ld=wi.exports,Ua;function ud(){return Ua||(Ua=1,(function(t,e){(function(r,i){t.exports=i(Lu())})(ld,(function(r){function i(c){return c&&typeof c=="object"&&"default"in c?c:{default:c}}var n=i(r),s={s:"ein paar Sekunden",m:["eine Minute","einer Minute"],mm:"%d Minuten",h:["eine Stunde","einer Stunde"],hh:"%d Stunden",d:["ein Tag","einem Tag"],dd:["%d Tage","%d Tagen"],M:["ein Monat","einem Monat"],MM:["%d Monate","%d Monaten"],y:["ein Jahr","einem Jahr"],yy:["%d Jahre","%d Jahren"]};function a(c,l,u){var d=s[u];return Array.isArray(d)&&(d=d[l?0:1]),d.replace("%d",c)}var o={name:"de",weekdays:"Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split("_"),weekdaysShort:"So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),weekdaysMin:"So_Mo_Di_Mi_Do_Fr_Sa".split("_"),months:"Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split("_"),monthsShort:"Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sept._Okt._Nov._Dez.".split("_"),ordinal:function(c){return c+"."},weekStart:1,yearStart:4,formats:{LTS:"HH:mm:ss",LT:"HH:mm",L:"DD.MM.YYYY",LL:"D. MMMM YYYY",LLL:"D. MMMM YYYY HH:mm",LLLL:"dddd, D. MMMM YYYY HH:mm"},relativeTime:{future:"in %s",past:"vor %s",s:a,m:a,mm:a,h:a,hh:a,d:a,dd:a,M:a,MM:a,y:a,yy:a}};return n.default.locale(o,null,!0),o}))})(wi)),wi.exports}ud();const pc=[{minimumElevationDegrees:Al,color:"#d97706",label:"Tag"},{minimumElevationDegrees:-6,color:"#a8a29e",label:"Bürgerliche Dämmerung"},{minimumElevationDegrees:-12,color:"#64748b",label:"Nautische Dämmerung"},{minimumElevationDegrees:-18,color:"#334155",label:"Astronomische Dämmerung"}],Ga="#0f172a",ka=`${pc.map(({label:t})=>t).join(" · ")} · Nacht`,dd=({config:t,libreMap:e,state:r,setState:i,dateState:n,setDateState:s,onTimeInteractionChange:a,showYearSlider:o=!1,compact:c=!1})=>{var Z;const{latitude:l=Ei.latitude,longitude:u=Ei.longitude}=t??{},d=nd(e),p=N=>{d(N),a==null||a(N)},f=dc(e,l,u),[h,y]=W.useState(!1),v=n,g=v==null?void 0:v.year,x=v==null?void 0:v.timeZone,A=v==null?void 0:v.minutes,I=W.useMemo(()=>new Intl.DateTimeFormat("de-DE",{timeZone:x,timeZoneName:"short"}),[x]),{latitude:E,longitude:O}=f,M=W.useMemo(()=>o&&!c&&g&&x?pc.map(N=>({...N,windows:Ml({year:g,timeZone:x},{latitude:E,longitude:O},{minimumElevationDegrees:N.minimumElevationDegrees})})):[],[o,c,g,x,E,O]),C=W.useMemo(()=>{var Ce,ce;const N=[];let G="";const me=((Ce=M[0])==null?void 0:Ce.windows.length)??0;for(let Ie=0;Ie<me;Ie+=1){const ge=((ce=M.find(({windows:ze})=>{const ne=ze[Ie];return ne.polarDay||!ne.polarNight&&A!==void 0&&A>=ne.sunriseMinutes&&A<=ne.sunsetMinutes}))==null?void 0:ce.color)??Ga;if(ge===G)continue;const k=Ie===0?0:(Ie-.5)/(me-1)*100;G&&N.push(`${G} ${k}%`),N.push(`${ge} ${k}%`),G=ge}return N.length?`linear-gradient(to right, ${N.join(", ")}, ${G} 100%)`:void 0},[M,A]),D=W.useMemo(()=>{var N;return v?((N=M[0])==null?void 0:N.windows[v.dayOfYear-1])??Ss(v,f):null},[f,v,M]),L=W.useMemo(()=>v?Fu(new Date(Date.UTC(v.year,0,v.dayOfYear))).locale("de"):null,[v]);if(!r||!v||!D||!L)return null;const $=o&&!c?(Z=I.formatToParts(Cl(v)).find(({type:N})=>N==="timeZoneName"))==null?void 0:Z.value:void 0,Y=r.animationDaylightOnly===!1?0:Math.ceil(D.sunriseMinutes),F=r.animationDaylightOnly===!1?1439:Math.floor(D.sunsetMinutes),oe=Ot(Math.ceil(D.sunriseMinutes)),P=Ot(Math.floor(D.sunsetMinutes)),V=Ot(D.solarNoonMinutes),X=D.polarDay?1440:D.polarNight?0:Math.round(Math.max(0,D.sunsetMinutes-D.sunriseMinutes)),K=`${Math.floor(X/60)} h ${String(X%60).padStart(2,"0")} min`,de=[...M.flatMap(({windows:N,color:G})=>{const me=N[v.dayOfYear-1];if(me.polarNight)return[];const Ce=me.polarDay?0:me.sunriseMinutes/1440*100,ce=me.polarDay?100:me.sunsetMinutes/1440*100;return`linear-gradient(to right, transparent 0 ${Ce}%, ${G} ${Ce}% ${ce}%, transparent ${ce}% 100%)`}),Ga].join(", "),te=N=>{s(o?N:zi(v,N,f))},Se={onPointerDown:N=>{N.currentTarget.setPointerCapture(N.pointerId),p(!0)},onPointerUp:()=>p(!1),onPointerCancel:()=>p(!1),onLostPointerCapture:()=>p(!1),onKeyDown:N=>{["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(N.key)&&p(!0)},onKeyUp:()=>p(!1),onBlur:()=>p(!1)},B=N=>{const G=!!(r.isAnimating&&(r.animationMode??it.DAY)===N),me=N===it.YEAR,Ce=o?me?"Jahreslauf":"Tageslauf":"Animation";return b.jsx("button",{type:"button",className:`${me&&o?"shadow-simulation-header-year-play":"shadow-simulation-header-play"} flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 hover:bg-amber-100`,"aria-label":`${Ce} ${G?"pausieren":"starten"}`,"aria-pressed":G,onClick:()=>i({...r,enabled:o?!0:r.enabled,animationMode:N,isAnimating:!G}),children:b.jsx(Tt,{icon:G?Du:Nu})})};return b.jsx("div",{className:`shadow-simulation-header-controls text-sm text-neutral-700${o?" shadow-simulation-dual-time":""}${c?" shadow-simulation-dual-time--compact":""}`,"data-test-id":"shadow-simulation-header-controls",children:b.jsxs("div",{className:"shadow-simulation-header-layout",children:[b.jsxs("div",{className:"shadow-simulation-header-date grid grid-cols-[28px_minmax(0,118px)_28px] items-center",children:[b.jsx("button",{type:"button",className:"flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100","aria-label":"Vorheriger Tag",hidden:o,onClick:()=>te({...v,...Qn(v,-1)}),children:b.jsx(Tt,{icon:Au})}),b.jsxs("div",{className:"relative min-w-0 justify-self-center",children:[b.jsxs("button",{type:"button",className:"flex h-9 max-w-full items-center gap-1.5 whitespace-nowrap rounded-md px-1 tabular-nums hover:bg-neutral-100","aria-label":"Datum auswählen",title:fn(v),"aria-expanded":h,onClick:()=>y(!0),children:[b.jsx(Tt,{icon:Mu,className:"shrink-0 text-neutral-500"}),b.jsx("span",{className:"truncate",children:fn(v,o&&!c)})]}),o&&!c&&b.jsxs("span",{className:"shadow-simulation-day-length",title:"Zeit zwischen Sonnenaufgang und Sonnenuntergang",children:["Tageslänge ",K]}),b.jsx(Bu,{open:h,value:L,locale:ed.DatePicker,format:"D. MMMM YYYY",allowClear:!1,inputReadOnly:!0,getPopupContainer:N=>N.parentElement??N,onOpenChange:y,onChange:N=>{N&&(te({...v,year:N.year(),dayOfYear:Yo(N.year(),N.month(),N.date())}),y(!1))},className:"pointer-events-none absolute left-0 top-full h-0 w-0 overflow-hidden p-0 opacity-0","aria-label":"Datum auswählen"})]}),b.jsx("button",{type:"button",className:"flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100","aria-label":"Nächster Tag",hidden:o,onClick:()=>te({...v,...Qn(v,1)}),children:b.jsx(Tt,{icon:Cu})})]}),o&&B(it.YEAR),o&&!c&&b.jsxs("div",{className:"shadow-simulation-header-year-range shadow-simulation-slider",title:ka,style:{"--shadow-range-background":C},children:[b.jsx("input",{...Se,type:"range",min:1,max:xi(v.year),step:1,value:v.dayOfYear,onChange:N=>te({...v,dayOfYear:Number(N.currentTarget.value)}),className:"shadow-simulation-range cursor-pointer","aria-label":"Tag des Jahres","aria-valuetext":fn(v),"data-test-id":"shadow-simulation-ribbon-year"}),b.jsx("div",{className:"shadow-simulation-slider-ticks","aria-hidden":"true",children:Il(v.year).map(({dayOfYear:N,label:G},me)=>b.jsx("span",{style:{left:`${(N-1)/(xi(v.year)-1)*100}%`},title:G,children:me%3===0?G.slice(0,3):null},N))})]}),b.jsx("span",{className:"shadow-simulation-header-divider h-7 w-px bg-neutral-200","aria-hidden":"true",hidden:o}),b.jsxs("label",{className:"shadow-simulation-header-time m-0 flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-md px-1 hover:bg-neutral-100",children:[b.jsx(Tt,{icon:Iu,className:"shrink-0 text-neutral-500"}),b.jsx("input",{type:"time",value:Ot(o?Math.floor(v.minutes):v.minutes),min:Ot(o?0:Y),max:Ot(o?1439:F),step:60,onClick:N=>{try{N.currentTarget.showPicker()}catch{return}},onChange:N=>{const[G,me]=N.currentTarget.value.split(":").map(Number);!Number.isFinite(G)||!Number.isFinite(me)||te({...v,minutes:G*60+me})},className:"shadow-simulation-time-input w-[46px] cursor-pointer bg-transparent p-0 text-sm font-medium leading-none tabular-nums text-neutral-800 outline-none","aria-label":"Uhrzeit auswählen","data-test-id":"shadow-simulation-time-input"}),$&&b.jsx("span",{className:"shadow-simulation-time-zone",title:v.timeZone,children:$})]}),(!o||!c)&&b.jsxs("div",{className:"shadow-simulation-header-range shadow-simulation-slider",title:o?ka:void 0,style:o?{"--shadow-range-background":de}:void 0,children:[b.jsx("input",{...Se,type:"range",min:o?0:Y,max:o?1440:F,step:1,value:v.minutes,disabled:o&&D.polarNight,onChange:N=>{const G={...v,minutes:Number(N.currentTarget.value)},me=o?Ui(G,f):G;me&&te(me)},className:"shadow-simulation-range cursor-pointer",style:o?void 0:mc(v.minutes,Y,F),"aria-label":"Uhrzeit","aria-valuetext":o?`${Ot(Math.floor(v.minutes))}; Sonnenaufgang ${oe}, Sonnenhöchststand ${V}, Sonnenuntergang ${P}`:void 0,"data-test-id":"shadow-simulation-ribbon-time"}),o&&b.jsxs(b.Fragment,{children:[b.jsx("div",{className:"shadow-simulation-sun-markers","aria-hidden":"true",children:[{minutes:D.sunriseMinutes,label:"Sonnenaufgang",time:oe,direction:1},{minutes:D.solarNoonMinutes,label:"Sonnenhöchststand",time:V,direction:0},{minutes:D.sunsetMinutes,label:"Sonnenuntergang",time:P,direction:-1}].filter(({direction:N})=>N===0||!D.polarDay&&!D.polarNight).map(N=>b.jsxs("span",{style:{left:`${N.minutes/1440*100}%`},title:`${N.label} ${N.time}`,children:[N.direction===0?b.jsx(Tt,{icon:oc}):b.jsxs("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[b.jsx("path",{d:"M1 12h14M4 12a4 4 0 0 1 8 0M1 8l1.5 1M15 8l-1.5 1M3 4l1 1M13 4l-1 1M8 1v5"}),b.jsx("path",{d:N.direction===1?"m6 3 2-2 2 2":"m6 4 2 2 2-2"})]}),b.jsx("span",{className:"shadow-simulation-sun-time",children:N.time})]},N.label))}),b.jsx("div",{className:"shadow-simulation-slider-ticks","aria-hidden":"true",children:Array.from({length:25},(N,G)=>b.jsx("span",{style:{left:`${G/24*100}%`},children:G%6===0?String(G).padStart(2,"0"):null},G))})]})]}),B(o?it.DAY:r.animationMode??it.DAY)]})})},fc=({value:t,onChange:e})=>b.jsx("div",{role:"group","aria-label":"Animationsgeschwindigkeit",className:"flex shrink-0 overflow-hidden rounded-md border border-neutral-300",children:[1,4,12].map(r=>b.jsxs("button",{type:"button",className:`${hc} px-3 ${t===r?"bg-amber-50 font-medium text-amber-700":"bg-white"}`,"aria-pressed":t===r,onClick:()=>e(r),children:[r,"×"]},r))}),hd=1e3/30,md=250,gc=({dateState:t,setDateState:e,location:r,shadowState:i,onFrame:n,realtime:s=!1})=>{const a=W.useRef(null),o=W.useRef(null),c=W.useRef(t),l=W.useRef(t),u=W.useRef(e),d=W.useRef(n);l.current=t,u.current=e,d.current=n;const{animationMode:p,animationSpeed:f,animationCycleSeconds:h,animationDaylightOnly:y,enabled:v,isAnimating:g}=i,x=v&&(g??!1);return W.useEffect(()=>{const A=t!==c.current;if(c.current=t,!!A){if(t===o.current){x||(a.current=null);return}a.current=null}},[x,t]),W.useEffect(()=>{if(!x)return;const A={animationMode:p,animationSpeed:f,animationCycleSeconds:h,animationDaylightOnly:y,enabled:v,isAnimating:g};let I=0,E=performance.now(),O=E;const M=Y=>{o.current=Y,u.current(Y)},C=Y=>{const F=a.current??l.current,oe=Gu(A,F,F,r,I,s?{elapsedMs:Y-O}:void 0);O=Y,I=oe.yearDayProgress,a.current=oe.dateState,d.current(oe.dateState),Y-E>=md&&(E=Y,M(oe.dateState))};let D=0;const L=Y=>{C(Y),D=requestAnimationFrame(L)},$=s?void 0:window.setInterval(()=>C(performance.now()),hd);return s&&(D=requestAnimationFrame(L)),()=>{$!==void 0&&window.clearInterval($),s&&cancelAnimationFrame(D);const Y=a.current;Y&&Y!==o.current&&M(Y)}},[x,p,f,h,y,v,g,r,s]),a},za=new WeakMap,ts=(t,e,r,i,n="shadow-and-color")=>{const s=()=>r.render(t,i);if(e===void 0)return s(),!0;const a=t.getObjectById(e);if(!a)return!1;let o=za.get(a);if(!o){const l=new Set;a.traverse(u=>l.add(u)),za.set(a,l),o=l}if(n==="color-only"){const l=new Set;for(let d=a.parent;d;d=d.parent)l.add(d);const u=[];t.traverse(d=>{d.isMesh&&d.visible&&!o.has(d)&&!l.has(d)&&(u.push(d),d.visible=!1)});try{return s(),!0}finally{for(const d of u)d.visible=!0}}const c=r.renderBufferDirect;r.renderBufferDirect=function(...l){const[u,,,,d]=l;u===i&&d.isMesh&&!o.has(d)||c.apply(this,l)};try{return s(),!0}finally{r.renderBufferDirect=c}},Wa=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],pd=({min:t,max:e})=>[new _(t.x,t.y,t.z),new _(e.x,t.y,t.z),new _(t.x,e.y,t.z),new _(e.x,e.y,t.z),new _(t.x,t.y,e.z),new _(e.x,t.y,e.z),new _(t.x,e.y,e.z),new _(e.x,e.y,e.z)],fd=t=>[t.coordinateSystem===Dl?0:-1,1].flatMap(r=>[-1,1].flatMap(i=>[-1,1].map(n=>new _(n,i,r).unproject(t)))),En=(t,e,r)=>t.every(i=>i.distanceToPoint(e)>=-r),Va=(t,e,r)=>e.x>=t.min.x-r&&e.x<=t.max.x+r&&e.y>=t.min.y-r&&e.y<=t.max.y+r&&e.z>=t.min.z-r&&e.z<=t.max.z+r,rs=(t,e,r)=>{t.some(i=>i.distanceToSquared(e)<=r)||t.push(e)},ja=(t,e,r,i,n,s)=>{const a=e.clone().sub(t);for(const o of r){const c=o.distanceToPoint(t),l=o.distanceToPoint(e),u=c-l;if(Math.abs(u)<=Number.EPSILON)continue;const d=c/u;if(d<0||d>1)continue;const p=t.clone().addScaledVector(a,d);i(p)&&rs(n,p,s)}},vc=(t,e,r=1e-6)=>{if(e.isEmpty())return[];t.updateMatrixWorld(!0);const i=new $r().setFromProjectionMatrix(new ee().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);if(!i.intersectsBox(e))return[];const n=r*r,s=pd(e),a=fd(t),o=[];for(const l of s)En(i.planes,l,r)&&rs(o,l,n);for(const l of a)Va(e,l,r)&&rs(o,l,n);for(const[l,u]of Wa)ja(s[l],s[u],i.planes,d=>En(i.planes,d,r),o,n);const c=[new dt(new _(1,0,0),-e.min.x),new dt(new _(-1,0,0),e.max.x),new dt(new _(0,1,0),-e.min.y),new dt(new _(0,-1,0),e.max.y),new dt(new _(0,0,1),-e.min.z),new dt(new _(0,0,-1),e.max.z)];for(const[l,u]of Wa)ja(a[l],a[u],c,d=>Va(e,d,r)&&En(i.planes,d,r),o,n);return o},yc=(t,e)=>{const r=qr(t).map(o=>new ae(o.x,o.y,o.z,1).applyMatrix4(e));if(r.some(o=>o.w<=0))return new ae(0,0,1,1);const i=Math.max(0,(Math.min(...r.map(o=>o.x/o.w))+1)/2),n=Math.max(0,(Math.min(...r.map(o=>o.y/o.w))+1)/2),s=Math.min(1,(Math.max(...r.map(o=>o.x/o.w))+1)/2),a=Math.min(1,(Math.max(...r.map(o=>o.y/o.w))+1)/2);return new ae(i,n,Math.max(0,s-i),Math.max(0,a-n))},qr=t=>[t.min.x,t.max.x].flatMap(e=>[t.min.y,t.max.y].flatMap(r=>[t.min.z,t.max.z].map(i=>new _(e,r,i)))),Sc=(t,e,r)=>{const i=e.elements,n=qr(t).map(o=>new ae(o.x,o.y,o.z,1).applyMatrix4(e)),s=Math.min(...n.map(o=>o.w));if(s<=0)return 1/0;let a=0;for(const[o,c]of[[0,r.x],[1,r.y]])for(let l=0;l<3;l+=1){const u=Math.max(...n.map(d=>Math.abs(i[l*4+o]*d.w-(o===0?d.x:d.y)*i[l*4+3])));a+=(c*.5*u/(s*s))**2}return Math.sqrt(a)},gd=(t,e,r,i)=>{if(!(i>0&&Number.isFinite(i))||!(r.x>0&&r.y>0))throw new RangeError("Shadow page projection requires a positive pixel target and viewport");const n=new ee().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s=new Set;for(const{id:o,bounds:c}of t){if(s.has(o)||c.isEmpty()||![...c.min.toArray(),...c.max.toArray()].every(Number.isFinite))throw new RangeError("Receiver cells require unique IDs and finite, nonempty bounds");s.add(o)}const a=new $r().setFromProjectionMatrix(n);return t.filter(({bounds:o})=>a.intersectsBox(o)).map(o=>({...o,screenBounds:yc(o.bounds,n),groundTexelTargetMeters:Math.max(1e-9,i/Sc(o.bounds,n,r))}))},vd=(t,e,r,i,n)=>t.clone().union(t.clone().translate(e.clone().normalize().multiplyScalar(r))).expandByScalar(2*r*Math.sin(i/2)+n),yd=(t,e)=>t.flatMap(({bounds:r})=>vc(e,r).length>0?qr(r):[]),li={WEST:"west",EAST:"east",SOUTH:"south",NORTH:"north"},Mr=({bounds:t})=>(t.max.x-t.min.x)*(t.max.z-t.min.z),Sd=(t,e)=>t.min.z===e.min.z&&t.max.z===e.max.z&&(t.max.x===e.min.x||e.max.x===t.min.x)||t.min.x===e.min.x&&t.max.x===e.max.x&&(t.max.z===e.min.z||e.max.z===t.min.z),wd=t=>{const e=new Map(t.map(i=>[i.id,i]));let r=!0;for(;r;){r=!1;for(const i of e.values()){if(Math.min(i.bounds.max.x-i.bounds.min.x,i.bounds.max.z-i.bounds.min.z)>=i.fragmentMergeWidthMeters)continue;const s=Mr(i),a=[...e.values()].filter(o=>o!==i&&(Mr(o)>s||Mr(o)===s&&o.id<i.id)&&Sd(i.bounds,o.bounds)).sort((o,c)=>Mr(c)-Mr(o)||(o.id<c.id?-1:o.id>c.id?1:0))[0];if(a){e.set(a.id,{...a,bounds:a.bounds.clone().union(i.bounds)}),e.delete(i.id),r=!0;break}}}return[...e.values()].map(({id:i,bounds:n})=>({id:i,bounds:n}))},Rn=t=>({west:t.min.x,east:t.max.x,south:t.min.z,north:t.max.z}),wc=(t,e)=>t.west<e.east&&t.east>e.west&&t.south<e.north&&t.north>e.south,Td=(t,e,r)=>{if(!wc(t,e))return[t];const i=Math.max(t.west,e.west),n=Math.min(t.east,e.east),s=Math.max(t.south,e.south),a=Math.min(t.north,e.north);return[{...t,east:i,side:li.WEST},{...t,west:n,side:li.EAST},{west:i,east:n,south:t.south,north:s,side:li.SOUTH},{west:i,east:n,south:a,north:t.north,side:li.NORTH}].filter(o=>o.west<o.east&&o.south<o.north).map(({side:o,...c})=>({...c,splitPath:[...t.splitPath,r,o]}))},_d=t=>{const e=new Set;for(const{id:n,bounds:s}of t){if(e.has(n)||s.isEmpty()||![...s.min.toArray(),...s.max.toArray()].every(Number.isFinite))throw new RangeError("Receiver tiles require unique IDs and finite bounds");e.add(n)}const r=[...t].sort((n,s)=>n.id<s.id?-1:n.id>s.id?1:0);if(r.every(({receiverObjectId:n})=>n!==void 0))return r;const i=r.flatMap(({id:n,bounds:s},a)=>{const o=Rn(s);return o.west===o.east||o.south===o.north?[]:r.slice(0,a).reduce((l,u)=>l.flatMap(d=>Td(d,Rn(u.bounds),u.id)),[{...o,splitPath:[]}]).map(l=>{const u=r.reduce((d,p)=>wc(l,Rn(p.bounds))?[Math.min(d[0],p.bounds.min.y),Math.max(d[1],p.bounds.max.y)]:d,[s.min.y,s.max.y]);return{fragmentMergeWidthMeters:l.splitPath.length===0?0:Math.max(.1,.01*Math.min(o.east-o.west,o.north-o.south)),id:l.splitPath.length===0?n:JSON.stringify([n,...l.splitPath]),bounds:new Fe(new _(l.west,u[0],l.south),new _(l.east,u[1],l.north))}})});return wd(i)},xd=(t,e=16)=>{if(!Number.isInteger(e)||e<=0||t.length===0)return[];const i=t.reduce((c,l)=>c.union(l.bounds),new Fe).getCenter(new _),n=new Set(t.map(({id:c})=>c)),s=new Map;for(const c of t){const l=c.bounds.max.x-c.bounds.min.x;if(!(l>0&&Number.isFinite(l)))continue;const u=Math.round(c.bounds.min.x/l),d=Math.round(c.bounds.min.z/l);for(let p=-1;p<=1;p+=1)for(let f=-1;f<=1;f+=1){const h=`${l}:${u+p}:${d+f}`;n.has(h)||s.has(h)||s.set(h,{id:h,bounds:c.bounds.clone().translate(new _(p*l,0,f*l))})}}const a=Array.from({length:8},()=>[]);for(const c of s.values()){const l=c.bounds.getCenter(new _).sub(i),u=(Math.round(Math.atan2(l.z,l.x)/(Math.PI/4))+8)%8;a[u].push(c)}for(const c of a)c.sort((l,u)=>l.bounds.distanceToPoint(i)-u.bounds.distanceToPoint(i)||l.id.localeCompare(u.id));const o=[];for(let c=0;o.length<e;c+=1){const l=a.flatMap(u=>u[c]?[u[c]]:[]);if(l.length===0)break;o.push(...l.slice(0,e-o.length))}return o},Ed=(t,e)=>{const r=t.getCenter(new _);let i=null,n=1/0;for(const s of e){const a=s.receiverBounds.distanceToPoint(r);a<n&&Number.isInteger(s.terrainLevel)&&(n=a,i=s.terrainLevel)}return i};/**
 * postprocessing v6.39.5 build Wed Sep 09 2026
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2026 Raoul van Rüschen
 * @license Zlib
 */var Rd=(()=>{const t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),r=new Zo;return r.setAttribute("position",new pa(t,3)),r.setAttribute("uv",new pa(e,2)),r})(),bd=class is{static get fullscreenGeometry(){return Rd}constructor(e="Pass",r=new Ur,i=new ws){this.name=e,this.renderer=null,this.scene=r,this.camera=i,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){const r=this.fullscreenMaterial;r!==null&&(r.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let r=this.screen;r!==null?r.material=e:(r=new jr(is.fullscreenGeometry,e),r.frustumCulled=!1,this.scene===null&&(this.scene=new Ur),this.scene.add(r),this.screen=r)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,r=Ko){}render(e,r,i,n,s){throw new Error("Render method not implemented!")}setSize(e,r){}initialize(e,r,i){}dispose(){for(const e of Object.keys(this)){const r=this[e];(r instanceof qe||r instanceof ki||r instanceof Xo||r instanceof is)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},Tc={NONE:0,DEPTH:1},ie={ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Ad="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Md="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",Cd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Id="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Dd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Nd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Pd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Od="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ld="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Fd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Bd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Hd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ud="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Gd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",kd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",zd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Wd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Vd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",jd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",$d="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Yd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",qd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Kd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",Xd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Zd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Qd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Jd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",eh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",th="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",ih="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",nh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",sh=new Map([[ie.ADD,Ad],[ie.ALPHA,Md],[ie.AVERAGE,Cd],[ie.COLOR,Id],[ie.COLOR_BURN,Dd],[ie.COLOR_DODGE,Nd],[ie.DARKEN,Pd],[ie.DIFFERENCE,Od],[ie.DIVIDE,Ld],[ie.DST,null],[ie.EXCLUSION,Fd],[ie.HARD_LIGHT,Bd],[ie.HARD_MIX,Hd],[ie.HUE,Ud],[ie.INVERT,Gd],[ie.INVERT_RGB,kd],[ie.LIGHTEN,zd],[ie.LINEAR_BURN,Wd],[ie.LINEAR_DODGE,Vd],[ie.LINEAR_LIGHT,jd],[ie.LUMINOSITY,$d],[ie.MULTIPLY,Yd],[ie.NEGATION,qd],[ie.NORMAL,Kd],[ie.OVERLAY,Xd],[ie.PIN_LIGHT,Zd],[ie.REFLECT,Qd],[ie.SATURATION,Jd],[ie.SCREEN,eh],[ie.SOFT_LIGHT,th],[ie.SRC,rh],[ie.SUBTRACT,ih],[ie.VIVID_LIGHT,nh]]),ah=class extends qo{constructor(t,e=1){super(),this._blendFunction=t,this.opacity=new H(e)}getOpacity(){return this.opacity.value}setOpacity(t){this.opacity.value=t}get blendFunction(){return this._blendFunction}set blendFunction(t){this._blendFunction=t,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(t){this.blendFunction=t}getShaderCode(){return sh.get(this.blendFunction)}},oh=class extends qo{constructor(t,e,{attributes:r=Tc.NONE,blendFunction:i=ie.NORMAL,defines:n=new Map,uniforms:s=new Map,extensions:a=null,vertexShader:o=null}={}){super(),this.name=t,this.renderer=null,this.attributes=r,this.fragmentShader=e,this.vertexShader=o,this.defines=n,this.uniforms=s,this.extensions=a,this.blendMode=new ah(i),this.blendMode.addEventListener("change",c=>this.setChanged()),this._inputColorSpace=Nl,this._outputColorSpace=Pl}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(t){this._inputColorSpace=t,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t,this.setChanged()}set mainScene(t){}set mainCamera(t){}getName(){return this.name}setRenderer(t){this.renderer=t}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(t){this.attributes=t,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(t){this.fragmentShader=t,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(t){this.vertexShader=t,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(t,e=Ko){}update(t,e,r){}setSize(t,e){}initialize(t,e,r){}dispose(){for(const t of Object.keys(this)){const e=this[t];(e instanceof qe||e instanceof ki||e instanceof Xo||e instanceof bd)&&this[t].dispose()}}},ch="Invariant failed";function Ai(t,e){if(!t)throw new Error(ch)}const lh=new _;function _c(t,e,r=new _,i){const{x:n,y:s,z:a}=t,o=e.x,c=e.y,l=e.z,u=n*n*o,d=s*s*c,p=a*a*l,f=u+d+p,h=Math.sqrt(1/f);if(!Number.isFinite(h))return;const y=lh.copy(t).multiplyScalar(h);if(f<((i==null?void 0:i.centerTolerance)??.1))return r.copy(y);const v=y.multiply(e).multiplyScalar(2);let g=(1-h)*t.length()/(v.length()/2),x=0,A,I,E,O;do{g-=x,A=1/(1+g*o),I=1/(1+g*c),E=1/(1+g*l);const M=A*A,C=I*I,D=E*E,L=M*A,$=C*I,Y=D*E;O=u*M+d*C+p*D-1,x=O/((u*L*o+d*$*c+p*Y*l)*-2)}while(Math.abs(O)>1e-12);return r.set(n*A,s*I,a*E)}const qt=new _,bn=new _,An=new _,ns=class{constructor(e,r,i){this.radii=new _(e,r,i)}get minimumRadius(){return Math.min(this.radii.x,this.radii.y,this.radii.z)}get maximumRadius(){return Math.max(this.radii.x,this.radii.y,this.radii.z)}get flattening(){return 1-this.minimumRadius/this.maximumRadius}get eccentricity(){return Math.sqrt(this.eccentricitySquared)}get eccentricitySquared(){const e=this.maximumRadius**2,r=this.minimumRadius**2;return(e-r)/e}reciprocalRadii(e=new _){const{x:r,y:i,z:n}=this.radii;return e.set(1/r,1/i,1/n)}reciprocalRadiiSquared(e=new _){const{x:r,y:i,z:n}=this.radii;return e.set(1/r**2,1/i**2,1/n**2)}projectOnSurface(e,r=new _,i){return _c(e,this.reciprocalRadiiSquared(),r,i)}getSurfaceNormal(e,r=new _){return r.multiplyVectors(this.reciprocalRadiiSquared(qt),e).normalize()}getEastNorthUpVectors(e,r=new _,i=new _,n=new _){this.getSurfaceNormal(e,n),r.set(-e.y,e.x,0).normalize(),i.crossVectors(n,r).normalize()}getEastNorthUpFrame(e,r=new ee){const i=qt,n=bn,s=An;return this.getEastNorthUpVectors(e,i,n,s),r.makeBasis(i,n,s).setPosition(e)}getNorthUpEastFrame(e,r=new ee){const i=qt,n=bn,s=An;return this.getEastNorthUpVectors(e,i,n,s),r.makeBasis(n,s,i).setPosition(e)}getIntersection(e,r=new _){const i=this.reciprocalRadii(qt),n=bn.copy(i).multiply(e.origin),s=An.copy(i).multiply(e.direction),a=n.lengthSq(),o=s.lengthSq(),c=n.dot(s),l=c**2-o*(a-1);if(a===1)return r.copy(e.origin);if(a>1){if(c>=0||l<0)return;const u=Math.sqrt(l),d=(-c-u)/o,p=(-c+u)/o;return e.at(Math.min(d,p),r)}if(a<1){const u=c**2-o*(a-1),d=Math.sqrt(u),p=(-c+d)/o;return e.at(p,r)}if(c<0)return e.at(-c/o,r)}getOsculatingSphereCenter(e,r,i=new _){Ai(this.radii.x===this.radii.y);const n=this.radii.x**2,s=this.radii.z**2,a=qt.set(e.x/n,e.y/n,e.z/s).normalize();return i.copy(a.multiplyScalar(-r).add(e))}getNormalAtHorizon(e,r,i=new _){Ai(this.radii.x===this.radii.y);const n=this.radii.x**2,s=this.radii.z**2,a=e,o=r;let c=(a.x*o.x+a.y*o.y)/n+a.z*o.z/s;c/=(a.x**2+a.y**2)/n+a.z**2/s;const l=qt.copy(o).multiplyScalar(-c).add(e);return i.set(l.x/n,l.y/n,l.z/s).normalize()}};ns.WGS84=new ns(6378137,6378137,6356752314245179e-9);let ht=ns;const ui=new _,$a=new _,Pr=class ss{constructor(e=0,r=0,i=0){this.longitude=e,this.latitude=r,this.height=i}set(e,r,i){return this.longitude=e,this.latitude=r,i!=null&&(this.height=i),this}clone(){return new ss(this.longitude,this.latitude,this.height)}copy(e){return this.longitude=e.longitude,this.latitude=e.latitude,this.height=e.height,this}equals(e){return e.longitude===this.longitude&&e.latitude===this.latitude&&e.height===this.height}setLongitude(e){return this.longitude=e,this}setLatitude(e){return this.latitude=e,this}setHeight(e){return this.height=e,this}normalize(){return this.longitude<ss.MIN_LONGITUDE&&(this.longitude+=Math.PI*2),this}setFromECEF(e,r){const i=((r==null?void 0:r.ellipsoid)??ht.WGS84).reciprocalRadiiSquared(ui),n=_c(e,i,$a,r);if(n==null)throw new Error(`Could not project position to ellipsoid surface: ${e.toArray()}`);const s=ui.multiplyVectors(n,i).normalize();this.longitude=Math.atan2(s.y,s.x),this.latitude=Math.asin(s.z);const a=ui.subVectors(e,n);return this.height=Math.sign(a.dot(e))*a.length(),this}toECEF(e=new _,r){const i=(r==null?void 0:r.ellipsoid)??ht.WGS84,n=ui.multiplyVectors(i.radii,i.radii),s=Math.cos(this.latitude),a=$a.set(s*Math.cos(this.longitude),s*Math.sin(this.longitude),Math.sin(this.latitude)).normalize();return e.multiplyVectors(n,a),e.divideScalar(Math.sqrt(a.dot(e))).add(a.multiplyScalar(this.height))}fromArray(e,r=0){return this.longitude=e[r],this.latitude=e[r+1],this.height=e[r+2],this}toArray(e=[],r=0){return e[r]=this.longitude,e[r+1]=this.latitude,e[r+2]=this.height,e}*[Symbol.iterator](){yield this.longitude,yield this.latitude,yield this.height}};Pr.MIN_LONGITUDE=-Math.PI,Pr.MAX_LONGITUDE=Math.PI,Pr.MIN_LATITUDE=-Math.PI/2,Pr.MAX_LATITUDE=Math.PI/2;let xc=Pr;class uh extends Ts{load(e,r,i,n){const s=new Hl(this.manager);s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(this.withCredentials),s.load(e,a=>{Ai(a instanceof ArrayBuffer);try{r(a)}catch(o){n!=null?n(o):console.error(o),this.manager.itemError(e)}},i,n)}}const dh="This is not an object",hh="This is not a Float16Array object",Ya="This constructor is not a subclass of Float16Array",Ec="The constructor property value is not an object",mh="Species constructor didn't return TypedArray object",ph="Derived constructor created TypedArray object which was too small length",Fr="Attempting to access detached ArrayBuffer",as="Cannot convert undefined or null to object",os="Cannot mix BigInt and other types, use explicit conversions",qa="@@iterator property is not callable",Ka="Reduce of empty array with no initial value",fh="The comparison function must be either a function or undefined",Mn="Offset is out of bounds";function fe(t){return(e,...r)=>Ue(t,e,r)}function or(t,e){return fe(nr(t,e).get)}const{apply:Ue,construct:Or,defineProperty:gh,get:Cn,getOwnPropertyDescriptor:nr,getPrototypeOf:Kr,has:cs,ownKeys:Rc,set:Xa,setPrototypeOf:bc}=Reflect,vh=Proxy,{EPSILON:yh,MAX_SAFE_INTEGER:Za,isFinite:Ac,isNaN:sr}=Number,{iterator:mt,species:Sh,toStringTag:bs,for:wh}=Symbol,ar=Object,{create:Wi,defineProperty:Xr,freeze:Th,is:Qa}=ar,ls=ar.prototype,_h=ls.__lookupGetter__?fe(ls.__lookupGetter__):(t,e)=>{if(t==null)throw ye(as);let r=ar(t);do{const i=nr(r,e);if(i!==void 0)return xt(i,"get")?i.get:void 0}while((r=Kr(r))!==null)},xt=ar.hasOwn||fe(ls.hasOwnProperty),Mc=Array,Cc=Mc.isArray,Vi=Mc.prototype,xh=fe(Vi.join),Eh=fe(Vi.push),Rh=fe(Vi.toLocaleString),As=Vi[mt],bh=fe(As),{abs:Ah,trunc:Ic}=Math,ji=ArrayBuffer,Mh=ji.isView,Dc=ji.prototype,Ch=fe(Dc.slice),Ih=or(Dc,"byteLength"),us=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:null,Dh=us&&or(us.prototype,"byteLength"),Ms=Kr(Uint8Array),Nh=Ms.from,Me=Ms.prototype,Ph=Me[mt],Oh=fe(Me.keys),Lh=fe(Me.values),Fh=fe(Me.entries),Bh=fe(Me.set),Ja=fe(Me.reverse),Hh=fe(Me.fill),Uh=fe(Me.copyWithin),eo=fe(Me.sort),Cr=fe(Me.slice),Gh=fe(Me.subarray),be=or(Me,"buffer"),Lt=or(Me,"byteOffset"),ue=or(Me,"length"),Nc=or(Me,bs),kh=Uint8Array,Ve=Uint16Array,to=(...t)=>Ue(Nh,Ve,t),Cs=Uint32Array,zh=Float32Array,Ut=Kr([][mt]()),$i=fe(Ut.next),Wh=fe((function*(){})().next),Vh=Kr(Ut),jh=DataView.prototype,$h=fe(jh.getUint16),ye=TypeError,In=RangeError,Pc=WeakSet,Oc=Pc.prototype,Yh=fe(Oc.add),qh=fe(Oc.has),Yi=WeakMap,Is=Yi.prototype,Mi=fe(Is.get),Kh=fe(Is.has),Ds=fe(Is.set),Lc=new Yi,Xh=Wi(null,{next:{value:function(){const t=Mi(Lc,this);return $i(t)}},[mt]:{value:function(){return this}}});function Lr(t){if(t[mt]===As&&Ut.next===$i)return t;const e=Wi(Xh);return Ds(Lc,e,bh(t)),e}const Fc=new Yi,Bc=Wi(Vh,{next:{value:function(){const t=Mi(Fc,this);return Wh(t)},writable:!0,configurable:!0}});for(const t of Rc(Ut))t!=="next"&&Xr(Bc,t,nr(Ut,t));function ro(t){const e=Wi(Bc);return Ds(Fc,e,t),e}function Ci(t){return t!==null&&typeof t=="object"||typeof t=="function"}function io(t){return t!==null&&typeof t=="object"}function Ii(t){return Nc(t)!==void 0}function ds(t){const e=Nc(t);return e==="BigInt64Array"||e==="BigUint64Array"}function Zh(t){try{return Cc(t)?!1:(Ih(t),!0)}catch{return!1}}function Hc(t){if(us===null)return!1;try{return Dh(t),!0}catch{return!1}}function Qh(t){return Zh(t)||Hc(t)}function no(t){return Cc(t)?t[mt]===As&&Ut.next===$i:!1}function Jh(t){return Ii(t)?t[mt]===Ph&&Ut.next===$i:!1}function di(t){if(typeof t!="string")return!1;const e=+t;return t!==e+""||!Ac(e)?!1:e===Ic(e)}const Di=wh("__Float16Array__");function em(t){if(!io(t))return!1;const e=Kr(t);if(!io(e))return!1;const r=e.constructor;if(r===void 0)return!1;if(!Ci(r))throw ye(Ec);return cs(r,Di)}const hs=1/yh;function tm(t){return t+hs-hs}const Uc=6103515625e-14,rm=65504,Gc=.0009765625,so=Gc*Uc,im=Gc*hs;function nm(t){const e=+t;if(!Ac(e)||e===0)return e;const r=e>0?1:-1,i=Ah(e);if(i<Uc)return r*tm(i/so)*so;const n=(1+im)*i,s=n-(n-i);return s>rm||sr(s)?r*(1/0):r*s}const kc=new ji(4),zc=new zh(kc),Wc=new Cs(kc),tt=new Ve(512),rt=new kh(512);for(let t=0;t<256;++t){const e=t-127;e<-24?(tt[t]=0,tt[t|256]=32768,rt[t]=24,rt[t|256]=24):e<-14?(tt[t]=1024>>-e-14,tt[t|256]=1024>>-e-14|32768,rt[t]=-e-1,rt[t|256]=-e-1):e<=15?(tt[t]=e+15<<10,tt[t|256]=e+15<<10|32768,rt[t]=13,rt[t|256]=13):e<128?(tt[t]=31744,tt[t|256]=64512,rt[t]=24,rt[t|256]=24):(tt[t]=31744,tt[t|256]=64512,rt[t]=13,rt[t|256]=13)}function lt(t){zc[0]=nm(t);const e=Wc[0],r=e>>23&511;return tt[r]+((e&8388607)>>rt[r])}const Ns=new Cs(2048);for(let t=1;t<1024;++t){let e=t<<13,r=0;for(;(e&8388608)===0;)e<<=1,r-=8388608;e&=-8388609,r+=947912704,Ns[t]=e|r}for(let t=1024;t<2048;++t)Ns[t]=939524096+(t-1024<<13);const cr=new Cs(64);for(let t=1;t<31;++t)cr[t]=t<<23;cr[31]=1199570944;cr[32]=2147483648;for(let t=33;t<63;++t)cr[t]=2147483648+(t-32<<23);cr[63]=3347054592;const Vc=new Ve(64);for(let t=1;t<64;++t)t!==32&&(Vc[t]=1024);function he(t){const e=t>>10;return Wc[0]=Ns[Vc[e]+(t&1023)]+cr[e],zc[0]}function wt(t){const e=+t;return sr(e)||e===0?0:Ic(e)}function Dn(t){const e=wt(t);return e<0?0:e<Za?e:Za}function hi(t,e){if(!Ci(t))throw ye(dh);const r=t.constructor;if(r===void 0)return e;if(!Ci(r))throw ye(Ec);return r[Sh]??e}function Br(t){if(Hc(t))return!1;try{return Ch(t,0,0),!1}catch{}return!0}function ao(t,e){const r=sr(t),i=sr(e);if(r&&i)return 0;if(r)return 1;if(i||t<e)return-1;if(t>e)return 1;if(t===0&&e===0){const n=Qa(t,0),s=Qa(e,0);if(!n&&s)return-1;if(n&&!s)return 1}return 0}const Ps=2,Ni=new Yi;function er(t){return Kh(Ni,t)||!Mh(t)&&em(t)}function le(t){if(!er(t))throw ye(hh)}function mi(t,e){const r=er(t),i=Ii(t);if(!r&&!i)throw ye(mh);if(typeof e=="number"){let n;if(r){const s=Q(t);n=ue(s)}else n=ue(t);if(n<e)throw ye(ph)}if(ds(t))throw ye(os)}function Q(t){const e=Mi(Ni,t);if(e!==void 0){const n=be(e);if(Br(n))throw ye(Fr);return e}const r=t.buffer;if(Br(r))throw ye(Fr);const i=Or(pt,[r,t.byteOffset,t.length],t.constructor);return Mi(Ni,i)}function oo(t){const e=ue(t),r=[];for(let i=0;i<e;++i)r[i]=he(t[i]);return r}const jc=new Pc;for(const t of Rc(Me)){if(t===bs)continue;const e=nr(Me,t);xt(e,"get")&&typeof e.get=="function"&&Yh(jc,e.get)}const sm=Th({get(t,e,r){return di(e)&&xt(t,e)?he(Cn(t,e)):qh(jc,_h(t,e))?Cn(t,e):Cn(t,e,r)},set(t,e,r,i){return di(e)&&xt(t,e)?Xa(t,e,lt(r)):Xa(t,e,r,i)},getOwnPropertyDescriptor(t,e){if(di(e)&&xt(t,e)){const r=nr(t,e);return r.value=he(r.value),r}return nr(t,e)},defineProperty(t,e,r){return di(e)&&xt(t,e)&&xt(r,"value")&&(r.value=lt(r.value)),gh(t,e,r)}});let pt=class Ae{constructor(e,r,i){let n;if(er(e))n=Or(Ve,[Q(e)],new.target);else if(Ci(e)&&!Qh(e)){let a,o;if(Ii(e)){a=e,o=ue(e);const c=be(e);if(Br(c))throw ye(Fr);if(ds(e))throw ye(os);const l=new ji(o*Ps);n=Or(Ve,[l],new.target)}else{const c=e[mt];if(c!=null&&typeof c!="function")throw ye(qa);c!=null?no(e)?(a=e,o=e.length):(a=[...e],o=a.length):(a=e,o=Dn(a.length)),n=Or(Ve,[o],new.target)}for(let c=0;c<o;++c)n[c]=lt(a[c])}else n=Or(Ve,arguments,new.target);const s=new vh(n,sm);return Ds(Ni,s,n),s}static from(e,...r){const i=this;if(!cs(i,Di))throw ye(Ya);if(i===Ae){if(er(e)&&r.length===0){const u=Q(e),d=new Ve(be(u),Lt(u),ue(u));return new Ae(be(Cr(d)))}if(r.length===0)return new Ae(be(to(e,lt)));const c=r[0],l=r[1];return new Ae(be(to(e,function(u,...d){return lt(Ue(c,this,[u,...Lr(d)]))},l)))}let n,s;const a=e[mt];if(a!=null&&typeof a!="function")throw ye(qa);if(a!=null)no(e)?(n=e,s=e.length):Jh(e)?(n=e,s=ue(e)):(n=[...e],s=n.length);else{if(e==null)throw ye(as);n=ar(e),s=Dn(n.length)}const o=new i(s);if(r.length===0)for(let c=0;c<s;++c)o[c]=n[c];else{const c=r[0],l=r[1];for(let u=0;u<s;++u)o[u]=Ue(c,l,[n[u],u])}return o}static of(...e){const r=this;if(!cs(r,Di))throw ye(Ya);const i=e.length;if(r===Ae){const s=new Ae(i),a=Q(s);for(let o=0;o<i;++o)a[o]=lt(e[o]);return s}const n=new r(i);for(let s=0;s<i;++s)n[s]=e[s];return n}keys(){le(this);const e=Q(this);return Oh(e)}values(){le(this);const e=Q(this);return ro((function*(){for(const r of Lh(e))yield he(r)})())}entries(){le(this);const e=Q(this);return ro((function*(){for(const[r,i]of Fh(e))yield[r,he(i)]})())}at(e){le(this);const r=Q(this),i=ue(r),n=wt(e),s=n>=0?n:i+n;if(!(s<0||s>=i))return he(r[s])}with(e,r){le(this);const i=Q(this),n=ue(i),s=wt(e),a=s>=0?s:n+s,o=+r;if(a<0||a>=n)throw In(Mn);const c=new Ve(be(i),Lt(i),ue(i)),l=new Ae(be(Cr(c))),u=Q(l);return u[a]=lt(o),l}map(e,...r){le(this);const i=Q(this),n=ue(i),s=r[0],a=hi(i,Ae);if(a===Ae){const c=new Ae(n),l=Q(c);for(let u=0;u<n;++u){const d=he(i[u]);l[u]=lt(Ue(e,s,[d,u,this]))}return c}const o=new a(n);mi(o,n);for(let c=0;c<n;++c){const l=he(i[c]);o[c]=Ue(e,s,[l,c,this])}return o}filter(e,...r){le(this);const i=Q(this),n=ue(i),s=r[0],a=[];for(let l=0;l<n;++l){const u=he(i[l]);Ue(e,s,[u,l,this])&&Eh(a,u)}const o=hi(i,Ae),c=new o(a);return mi(c),c}reduce(e,...r){le(this);const i=Q(this),n=ue(i);if(n===0&&r.length===0)throw ye(Ka);let s,a;r.length===0?(s=he(i[0]),a=1):(s=r[0],a=0);for(let o=a;o<n;++o)s=e(s,he(i[o]),o,this);return s}reduceRight(e,...r){le(this);const i=Q(this),n=ue(i);if(n===0&&r.length===0)throw ye(Ka);let s,a;r.length===0?(s=he(i[n-1]),a=n-2):(s=r[0],a=n-1);for(let o=a;o>=0;--o)s=e(s,he(i[o]),o,this);return s}forEach(e,...r){le(this);const i=Q(this),n=ue(i),s=r[0];for(let a=0;a<n;++a)Ue(e,s,[he(i[a]),a,this])}find(e,...r){le(this);const i=Q(this),n=ue(i),s=r[0];for(let a=0;a<n;++a){const o=he(i[a]);if(Ue(e,s,[o,a,this]))return o}}findIndex(e,...r){le(this);const i=Q(this),n=ue(i),s=r[0];for(let a=0;a<n;++a){const o=he(i[a]);if(Ue(e,s,[o,a,this]))return a}return-1}findLast(e,...r){le(this);const i=Q(this),n=ue(i),s=r[0];for(let a=n-1;a>=0;--a){const o=he(i[a]);if(Ue(e,s,[o,a,this]))return o}}findLastIndex(e,...r){le(this);const i=Q(this),n=ue(i),s=r[0];for(let a=n-1;a>=0;--a){const o=he(i[a]);if(Ue(e,s,[o,a,this]))return a}return-1}every(e,...r){le(this);const i=Q(this),n=ue(i),s=r[0];for(let a=0;a<n;++a)if(!Ue(e,s,[he(i[a]),a,this]))return!1;return!0}some(e,...r){le(this);const i=Q(this),n=ue(i),s=r[0];for(let a=0;a<n;++a)if(Ue(e,s,[he(i[a]),a,this]))return!0;return!1}set(e,...r){le(this);const i=Q(this),n=wt(r[0]);if(n<0)throw In(Mn);if(e==null)throw ye(as);if(ds(e))throw ye(os);if(er(e))return Bh(Q(this),Q(e),n);if(Ii(e)){const c=be(e);if(Br(c))throw ye(Fr)}const s=ue(i),a=ar(e),o=Dn(a.length);if(n===1/0||o+n>s)throw In(Mn);for(let c=0;c<o;++c)i[c+n]=lt(a[c])}reverse(){le(this);const e=Q(this);return Ja(e),this}toReversed(){le(this);const e=Q(this),r=new Ve(be(e),Lt(e),ue(e)),i=new Ae(be(Cr(r))),n=Q(i);return Ja(n),i}fill(e,...r){le(this);const i=Q(this);return Hh(i,lt(e),...Lr(r)),this}copyWithin(e,r,...i){le(this);const n=Q(this);return Uh(n,e,r,...Lr(i)),this}sort(e){le(this);const r=Q(this),i=e!==void 0?e:ao;return eo(r,(n,s)=>i(he(n),he(s))),this}toSorted(e){le(this);const r=Q(this);if(e!==void 0&&typeof e!="function")throw new ye(fh);const i=e!==void 0?e:ao,n=new Ve(be(r),Lt(r),ue(r)),s=new Ae(be(Cr(n))),a=Q(s);return eo(a,(o,c)=>i(he(o),he(c))),s}slice(e,r){le(this);const i=Q(this),n=hi(i,Ae);if(n===Ae){const h=new Ve(be(i),Lt(i),ue(i));return new Ae(be(Cr(h,e,r)))}const s=ue(i),a=wt(e),o=r===void 0?s:wt(r);let c;a===-1/0?c=0:a<0?c=s+a>0?s+a:0:c=s<a?s:a;let l;o===-1/0?l=0:o<0?l=s+o>0?s+o:0:l=s<o?s:o;const u=l-c>0?l-c:0,d=new n(u);if(mi(d,u),u===0)return d;const p=be(i);if(Br(p))throw ye(Fr);let f=0;for(;c<l;)d[f]=he(i[c]),++c,++f;return d}subarray(e,r){le(this);const i=Q(this),n=hi(i,Ae),s=new Ve(be(i),Lt(i),ue(i)),a=Gh(s,e,r),o=new n(be(a),Lt(a),ue(a));return mi(o),o}indexOf(e,...r){le(this);const i=Q(this),n=ue(i);let s=wt(r[0]);if(s===1/0)return-1;s<0&&(s+=n,s<0&&(s=0));for(let a=s;a<n;++a)if(xt(i,a)&&he(i[a])===e)return a;return-1}lastIndexOf(e,...r){le(this);const i=Q(this),n=ue(i);let s=r.length>=1?wt(r[0]):n-1;if(s===-1/0)return-1;s>=0?s=s<n-1?s:n-1:s+=n;for(let a=s;a>=0;--a)if(xt(i,a)&&he(i[a])===e)return a;return-1}includes(e,...r){le(this);const i=Q(this),n=ue(i);let s=wt(r[0]);if(s===1/0)return!1;s<0&&(s+=n,s<0&&(s=0));const a=sr(e);for(let o=s;o<n;++o){const c=he(i[o]);if(a&&sr(c)||c===e)return!0}return!1}join(e){le(this);const r=Q(this),i=oo(r);return xh(i,e)}toLocaleString(...e){le(this);const r=Q(this),i=oo(r);return Rh(i,...Lr(e))}get[bs](){if(er(this))return"Float16Array"}};Xr(pt,"BYTES_PER_ELEMENT",{value:Ps});Xr(pt,Di,{});bc(pt,Ms);const Pi=pt.prototype;Xr(Pi,"BYTES_PER_ELEMENT",{value:Ps});Xr(Pi,mt,{value:Pi.values,writable:!0,configurable:!0});bc(Pi,Me);function am(t,e,...r){return he($h(t,e,...Lr(r)))}function co(t){return t instanceof Int8Array||t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Int16Array||t instanceof Uint16Array||t instanceof Int32Array||t instanceof Uint32Array||t instanceof pt||t instanceof Float32Array||t instanceof Float64Array}class om extends Ts{constructor(e,r){super(r),this.parser=e}load(e,r,i,n){const s=new uh(this.manager);s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(this.withCredentials),s.load(e,a=>{try{r(this.parser(a))}catch(o){n!=null?n(o):console.error(o),this.manager.itemError(e)}},i,n)}}function cm(t){const e=t instanceof Int8Array?Ol:t instanceof Uint8Array?ga:t instanceof Uint8ClampedArray?ga:t instanceof Int16Array?Ll:t instanceof Uint16Array?Fl:t instanceof Int32Array?Bl:t instanceof Uint32Array?Ht:t instanceof pt?Qo:t instanceof Float32Array?_t:t instanceof Float64Array?_t:null;return Ai(e!=null),e}class Nn extends Ts{constructor(e,r,i={},n){super(n),this.textureClass=e,this.parser=r,this.options={format:kr,minFilter:fa,magFilter:fa,...i}}load(e,r,i,n){const s=new this.textureClass,a=new om(this.parser,this.manager);return a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(e,o=>{s.image.data=o instanceof pt?new Uint16Array(o.buffer):o;const{width:c,height:l,depth:u,...d}=this.options;c!=null&&(s.image.width=c),l!=null&&(s.image.height=l),"depth"in s.image&&u!=null&&(s.image.depth=u),s.type=cm(o),Object.assign(s,d),s.needsUpdate=!0,r==null||r(s)},i,n),s}}const Oi=_s.clamp,ms=_s.degToRad;function lm(t,e,r,i=0,n=1){return _s.mapLinear(t,e,r,i,n)}function um(t){return Math.min(Math.max(t,0),1)}function Ee(t){return(e,r)=>{e instanceof ki?Object.defineProperty(e,r,{enumerable:!0,get(){var i;return((i=this.defines)==null?void 0:i[t])!=null},set(i){var n;i!==this[r]&&(i?(this.defines??(this.defines={}),this.defines[t]="1"):(n=this.defines)==null||delete n[t],this.needsUpdate=!0)}}):Object.defineProperty(e,r,{enumerable:!0,get(){return this.defines.has(t)},set(i){i!==this[r]&&(i?this.defines.set(t,"1"):this.defines.delete(t),this.setChanged())}})}}function lo(t){return typeof t=="number"?Math.floor(t):typeof t=="string"?parseInt(t,10):typeof t=="boolean"?+t:0}function dm(t,{min:e=Number.MIN_SAFE_INTEGER,max:r=Number.MAX_SAFE_INTEGER}={}){return(i,n)=>{i instanceof ki?Object.defineProperty(i,n,{enumerable:!0,get(){var a;const s=(a=this.defines)==null?void 0:a[t];return s!=null?lo(s):0},set(s){const a=this[n];s!==a&&(this.defines??(this.defines={}),this.defines[t]=Oi(s,e,r).toFixed(0),this.needsUpdate=!0)}}):Object.defineProperty(i,n,{enumerable:!0,get(){const s=this.defines.get(t);return s!=null?lo(s):0},set(s){const a=this[n];s!==a&&(this.defines.set(t,Oi(s,e,r).toFixed(0)),this.setChanged())}})}}const hm=/^[ \t]*#include +"([\w\d./]+)"/gm;function qi(t,e){return t.replace(hm,(r,i)=>{const n=i.split("/").reduce((s,a)=>typeof s!="string"&&s!=null?s[a]:void 0,e);if(typeof n!="string")throw new Error(`Could not find include for ${i}.`);return qi(n,e)})}let pi;function mm(){if(pi!=null)return pi;const t=new Uint32Array([268435456]);return pi=new Uint8Array(t.buffer,t.byteOffset,t.byteLength)[0]===0,pi}function pm(t,e,r,i=!0){if(i===mm())return new e(t);const n=Object.assign(new DataView(t),{getFloat16(a,o){return am(this,a,o)}}),s=new e(n.byteLength/e.BYTES_PER_ELEMENT);for(let a=0,o=0;a<s.length;++a,o+=e.BYTES_PER_ELEMENT)s[a]=n[r](o,i);return s}const Pn=(t,e)=>pm(t,pt,"getFloat16",e);const fm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*(?:i\s*\+\+|\+\+\s*i)\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gm(t,e,r,i){let n="";for(let s=parseInt(e,10);s<parseInt(r,10);++s)n+=i.replace(/\[\s*i\s*\]/g,`[${s}]`).replace(/UNROLLED_LOOP_INDEX/g,`${s}`);return n}function vm(t){return t.replace(fm,gm)}const ym=`// Reference: https://github.com/mrdoob/three.js/blob/r171/examples/jsm/csm/CSMShader.js

#ifndef SHADOW_CASCADE_COUNT
#error "SHADOW_CASCADE_COUNT macro must be defined."
#endif // SHADOW_CASCADE_COUNT

int getCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);
  vec2 interval;
  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    if (depth >= interval.x && depth < interval.y) {
      return UNROLLED_LOOP_INDEX;
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end
  return SHADOW_CASCADE_COUNT - 1;
}

int getFadedCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far,
  const float jitter
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);

  vec2 interval;
  float intervalCenter;
  float closestEdge;
  float margin;
  int nextIndex = -1;
  int prevIndex = -1;
  float alpha;

  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    intervalCenter = (interval.x + interval.y) * 0.5;
    closestEdge = depth < intervalCenter ? interval.x : interval.y;
    margin = closestEdge * closestEdge * 0.5;
    interval += margin * vec2(-0.5, 0.5);

    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    if (depth >= interval.x && depth < interval.y) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate(min(depth - interval.x, interval.y - depth) / margin);
    }
    #else // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    // Don't fade out the last cascade.
    if (depth >= interval.x) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate((depth - interval.x) / margin);
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end

  return jitter <= alpha
    ? nextIndex
    : prevIndex;
}
`,Sm=`// cSpell:words logdepthbuf

#ifdef DEPTH_PACKING
float readDepthValue(const sampler2D depthBuffer, const vec2 uv) {
  #if DEPTH_PACKING == 3201
  return unpackRGBAToDepth(texture(depthBuffer, uv));
  #else // DEPTH_PACKING == 3201
  return texture(depthBuffer, uv).r;
  #endif // DEPTH_PACKING == 3201
}
#endif // DEPTH_PACKING

float reverseLogDepth(const float depth, const float near, const float far) {
  #if defined(USE_LOGDEPTHBUF) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  float d = pow(2.0, depth * log2(far + 1.0)) - 1.0;
  float a = far / (far - near);
  float b = far * near / (near - far);
  return a + b / d;
  #else // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  return depth;
  #endif // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
}

float linearizeDepth(const float depth, const float near, const float far) {
  float ndc = depth * 2.0 - 1.0;
  return 2.0 * near * far / (far + near - ndc * (far - near));
}
`,wm=`// Reference: https://advances.realtimerendering.com/s2014/index.html#_NEXT_GENERATION_POST

float interleavedGradientNoise(const vec2 coord) {
  const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
  return fract(magic.z * fract(dot(coord, magic.xy)));
}
`,Tm=`#if !defined(saturate)
#define saturate(a) clamp(a, 0.0, 1.0)
#endif // !defined(saturate)

float remap(const float x, const float min1, const float max1, const float min2, const float max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1, const vec2 min2, const vec2 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1, const vec3 min2, const vec3 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1, const vec4 min2, const vec4 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

float remapClamped(
  const float x,
  const float min1,
  const float max1,
  const float min2,
  const float max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec2 remapClamped(
  const vec2 x,
  const vec2 min1,
  const vec2 max1,
  const vec2 min2,
  const vec2 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec3 remapClamped(
  const vec3 x,
  const vec3 min1,
  const vec3 max1,
  const vec3 min2,
  const vec3 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec4 remapClamped(
  const vec4 x,
  const vec4 min1,
  const vec4 max1,
  const vec4 min2,
  const vec4 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

// Implicitly remap to 0 and 1
float remap(const float x, const float min1, const float max1) {
  return (x - min1) / (max1 - min1);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1) {
  return (x - min1) / (max1 - min1);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1) {
  return (x - min1) / (max1 - min1);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1) {
  return (x - min1) / (max1 - min1);
}

float remapClamped(const float x, const float min1, const float max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec2 remapClamped(const vec2 x, const vec2 min1, const vec2 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec3 remapClamped(const vec3 x, const vec3 min1, const vec3 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec4 remapClamped(const vec4 x, const vec4 min1, const vec4 max1) {
  return saturate((x - min1) / (max1 - min1));
}
`,_m=`// Reference: https://jcgt.org/published/0003/02/01/paper.pdf

vec2 signNotZero(vec2 v) {
  return vec2(v.x >= 0.0 ? 1.0 : -1.0, v.y >= 0.0 ? 1.0 : -1.0);
}

vec2 packNormalToVec2(vec3 v) {
  vec2 p = v.xy * (1.0 / (abs(v.x) + abs(v.y) + abs(v.z)));
  return v.z <= 0.0
    ? (1.0 - abs(p.yx)) * signNotZero(p)
    : p;
}

vec3 unpackVec2ToNormal(vec2 e) {
  vec3 v = vec3(e.xy, 1.0 - abs(e.x) - abs(e.y));
  if (v.z < 0.0) {
    v.xy = (1.0 - abs(v.yx)) * signNotZero(v.xy);
  }
  return normalize(v);
}
`,xm=`float raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b - sqrt(discriminant)) * 0.5;
}

float raySphereFirstIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b - sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereFirstIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

float raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b + sqrt(discriminant)) * 0.5;
}

float raySphereSecondIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b + sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereSecondIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  if (discriminant < 0.0) {
    intersection1 = -1.0;
    intersection2 = -1.0;
    return;
  } else {
    float Q = sqrt(discriminant);
    intersection1 = (-b - Q) * 0.5;
    intersection2 = (-b + Q) * 0.5;
  }
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  vec4 Q = sqrt(max(vec4(0.0), discriminant));
  intersection1 = mix((-b - Q) * 0.5, vec4(-1.0), mask);
  intersection2 = mix((-b + Q) * 0.5, vec4(-1.0), mask);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}
`,Em=`vec3 screenToView(
  const vec2 uv,
  const float depth,
  const float viewZ,
  const mat4 projectionMatrix,
  const mat4 inverseProjectionMatrix
) {
  vec4 clip = vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
  float clipW = projectionMatrix[2][3] * viewZ + projectionMatrix[3][3];
  clip *= clipW;
  return (inverseProjectionMatrix * clip).xyz;
}
`,Rm=`// Reference: https://www.gamedev.net/tutorials/programming/graphics/contact-hardening-soft-shadows-made-fast-r4906/

vec2 vogelDisk(const int index, const int sampleCount, const float phi) {
  const float goldenAngle = 2.39996322972865332;
  float r = sqrt(float(index) + 0.5) / sqrt(float(sampleCount));
  float theta = float(index) * goldenAngle + phi;
  return r * vec2(cos(theta), sin(theta));
}
`,bm=ym,Am=Sm,Mm=wm,Cm=Tm,Im=_m,$c=xm,Dm=Em,Nm=Rm,Pm="eac103980f20c0956f2d3215833e73514be08462",On=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${Pm}/packages/atmosphere/assets`,Ki=64,Xi=16,Os=32,Ls=128,Fs=32,Bs=8,Om=Bs*Fs,Lm=Ls,Fm=Os,Zi=256,Qi=64,Li=1/1e3,Bm=new _;function Ji(t,e,r,i){const n=r.projectOnSurface(t,Bm);return n!=null?r.getOsculatingSphereCenter(n,e,i).negate():i.setScalar(0)}const Hs=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

Number ClampCosine(const Number mu) {
  return clamp(mu, Number(-1.0), Number(1.0));
}

Length ClampDistance(const Length d) {
  return max(d, 0.0 * m);
}

Length ClampRadius(const AtmosphereParameters atmosphere, const Length r) {
  return clamp(r, atmosphere.bottom_radius, atmosphere.top_radius);
}

Length SafeSqrt(const Area a) {
  return sqrt(max(a, 0.0 * m2));
}

Length DistanceToTopAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.top_radius * atmosphere.top_radius;
  return ClampDistance(-r * mu + SafeSqrt(discriminant));
}

Length DistanceToBottomAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius;
  return ClampDistance(-r * mu - SafeSqrt(discriminant));
}

bool RayIntersectsGround(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  return mu < 0.0 && r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius >= 0.0 * m2;
}

Number GetTextureCoordFromUnitRange(const Number x, const int texture_size) {
  return 0.5 / Number(texture_size) + x * (1.0 - 1.0 / Number(texture_size));
}

vec2 GetTransmittanceTextureUvFromRMu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the top atmosphere boundary for the ray (r,mu), and its minimum
  // and maximum values over all mu - obtained for (r,1) and (r,mu_horizon).
  Length d = DistanceToTopAtmosphereBoundary(atmosphere, r, mu);
  Length d_min = atmosphere.top_radius - r;
  Length d_max = rho + H;
  Number x_mu = (d - d_min) / (d_max - d_min);
  Number x_r = rho / H;
  return vec2(GetTextureCoordFromUnitRange(x_mu, TRANSMITTANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, TRANSMITTANCE_TEXTURE_HEIGHT));
}

DimensionlessSpectrum GetTransmittanceToTopAtmosphereBoundary(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  vec2 uv = GetTransmittanceTextureUvFromRMu(atmosphere, r, mu);
  // @shotamatsuda: Added for the precomputation stage in half-float precision.
  #ifdef TRANSMITTANCE_PRECISION_LOG
  // Manually interpolate the transmittance instead of the optical depth.
  const vec2 size = vec2(TRANSMITTANCE_TEXTURE_WIDTH, TRANSMITTANCE_TEXTURE_HEIGHT);
  const vec3 texel_size = vec3(1.0 / size, 0.0);
  vec2 coord = (uv * size) - 0.5;
  vec2 i = (floor(coord) + 0.5) * texel_size.xy;
  vec2 f = fract(coord);
  vec4 t1 = exp(-texture(transmittance_texture, i));
  vec4 t2 = exp(-texture(transmittance_texture, i + texel_size.xz));
  vec4 t3 = exp(-texture(transmittance_texture, i + texel_size.zy));
  vec4 t4 = exp(-texture(transmittance_texture, i + texel_size.xy));
  return DimensionlessSpectrum(mix(mix(t1, t2, f.x), mix(t3, t4, f.x), f.y));
  #else // TRANSMITTANCE_PRECISION_LOG
  return DimensionlessSpectrum(texture(transmittance_texture, uv));
  #endif // TRANSMITTANCE_PRECISION_LOG
}

DimensionlessSpectrum GetTransmittance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu, const Length d,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(d >= 0.0 * m);

  Length r_d = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_d = ClampCosine((r * mu + d) / r_d);

  if (ray_r_mu_intersects_ground) {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, -mu_d) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, -mu),
        DimensionlessSpectrum(1.0));
  } else {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, mu) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, mu_d),
        DimensionlessSpectrum(1.0));
  }
}

DimensionlessSpectrum GetTransmittanceToSun(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu_s) {
  Number sin_theta_h = atmosphere.bottom_radius / r;
  Number cos_theta_h = -sqrt(max(1.0 - sin_theta_h * sin_theta_h, 0.0));
  return GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu_s) *
      smoothstep(-sin_theta_h * atmosphere.sun_angular_radius / rad,
                 sin_theta_h * atmosphere.sun_angular_radius / rad,
                 mu_s - cos_theta_h);
}

InverseSolidAngle RayleighPhaseFunction(const Number nu) {
  InverseSolidAngle k = 3.0 / (16.0 * PI * sr);
  return k * (1.0 + nu * nu);
}

InverseSolidAngle MiePhaseFunction(const Number g, const Number nu) {
  InverseSolidAngle k = 3.0 / (8.0 * PI * sr) * (1.0 - g * g) / (2.0 + g * g);
  return k * (1.0 + nu * nu) / pow(1.0 + g * g - 2.0 * g * nu, 1.5);
}

vec4 GetScatteringTextureUvwzFromRMuMuSNu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  assert(nu >= -1.0 && nu <= 1.0);

  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  Number u_r = GetTextureCoordFromUnitRange(rho / H, SCATTERING_TEXTURE_R_SIZE);

  // Discriminant of the quadratic equation for the intersections of the ray
  // (r,mu) with the ground (see RayIntersectsGround).
  Length r_mu = r * mu;
  Area discriminant =
      r_mu * r_mu - r * r + atmosphere.bottom_radius * atmosphere.bottom_radius;
  Number u_mu;
  if (ray_r_mu_intersects_ground) {
    // Distance to the ground for the ray (r,mu), and its minimum and maximum
    // values over all mu - obtained for (r,-1) and (r,mu_horizon).
    Length d = -r_mu - SafeSqrt(discriminant);
    Length d_min = r - atmosphere.bottom_radius;
    Length d_max = rho;
    u_mu = 0.5 - 0.5 * GetTextureCoordFromUnitRange(d_max == d_min ? 0.0 :
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  } else {
    // Distance to the top atmosphere boundary for the ray (r,mu), and its
    // minimum and maximum values over all mu - obtained for (r,1) and
    // (r,mu_horizon).
    Length d = -r_mu + SafeSqrt(discriminant + H * H);
    Length d_min = atmosphere.top_radius - r;
    Length d_max = rho + H;
    u_mu = 0.5 + 0.5 * GetTextureCoordFromUnitRange(
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  }

  Length d = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, mu_s);
  Length d_min = atmosphere.top_radius - atmosphere.bottom_radius;
  Length d_max = H;
  Number a = (d - d_min) / (d_max - d_min);
  Length D = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, atmosphere.mu_s_min);
  Number A = (D - d_min) / (d_max - d_min);
  // An ad-hoc function equal to 0 for mu_s = mu_s_min (because then d = D and
  // thus a = A), equal to 1 for mu_s = 1 (because then d = d_min and thus
  // a = 0), and with a large slope around mu_s = 0, to get more texture
  // samples near the horizon.
  Number u_mu_s = GetTextureCoordFromUnitRange(
      max(1.0 - a / A, 0.0) / (1.0 + a), SCATTERING_TEXTURE_MU_S_SIZE);

  Number u_nu = (nu + 1.0) / 2.0;
  return vec4(u_nu, u_mu_s, u_mu, u_r);
}

vec2 GetIrradianceTextureUvFromRMuS(const AtmosphereParameters atmosphere,
    const Length r, const Number mu_s) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  Number x_r = (r - atmosphere.bottom_radius) /
      (atmosphere.top_radius - atmosphere.bottom_radius);
  Number x_mu_s = mu_s * 0.5 + 0.5;
  return vec2(GetTextureCoordFromUnitRange(x_mu_s, IRRADIANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, IRRADIANCE_TEXTURE_HEIGHT));
}

IrradianceSpectrum GetIrradiance(
    const AtmosphereParameters atmosphere,
    const IrradianceTexture irradiance_texture,
    const Length r, const Number mu_s) {
  vec2 uv = GetIrradianceTextureUvFromRMuS(atmosphere, r, mu_s);
  return IrradianceSpectrum(texture(irradiance_texture, uv));
}
`,Us=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/definitions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#define assert(x)

#define Length float
#define Wavelength float
#define Angle float
#define SolidAngle float
#define Power float
#define LuminousPower float

#define Number float
#define InverseLength float
#define Area float
#define Volume float
#define NumberDensity float
#define Irradiance float
#define Radiance float
#define SpectralPower float
#define SpectralIrradiance float
#define SpectralRadiance float
#define SpectralRadianceDensity float
#define ScatteringCoefficient float
#define InverseSolidAngle float
#define LuminousIntensity float
#define Luminance float
#define Illuminance float

// A generic function from Wavelength to some other type.
#define AbstractSpectrum vec3
// A function from Wavelength to Number.
#define DimensionlessSpectrum vec3
// A function from Wavelength to SpectralPower.
#define PowerSpectrum vec3
// A function from Wavelength to SpectralIrradiance.
#define IrradianceSpectrum vec3
// A function from Wavelength to SpectralRadiance.
#define RadianceSpectrum vec3
// A function from Wavelength to SpectralRadianceDensity.
#define RadianceDensitySpectrum vec3
// A function from Wavelength to ScatteringCoefficient.
#define ScatteringSpectrum vec3

// A position in 3D (3 length values).
#define Position vec3
// A unit direction vector in 3D (3 unit-less values).
#define Direction vec3
// A vector of 3 luminance values.
#define Luminance3 vec3
// A vector of 3 illuminance values.
#define Illuminance3 vec3

#define TransmittanceTexture sampler2D
#define AbstractScatteringTexture sampler3D
#define ReducedScatteringTexture sampler3D
#define ScatteringTexture sampler3D
#define ScatteringDensityTexture sampler3D
#define IrradianceTexture sampler2D

const Length m = 1.0;
const Wavelength nm = 1.0;
const Angle rad = 1.0;
const SolidAngle sr = 1.0;
const Power watt = 1.0;
const LuminousPower lm = 1.0;

#if !defined(PI)
const float PI = 3.14159265358979323846;
#endif // !defined(PI)

const Length km = 1000.0 * m;
const Area m2 = m * m;
const Volume m3 = m * m * m;
const Angle pi = PI * rad;
const Angle deg = pi / 180.0;
const Irradiance watt_per_square_meter = watt / m2;
const Radiance watt_per_square_meter_per_sr = watt / (m2 * sr);
const SpectralIrradiance watt_per_square_meter_per_nm = watt / (m2 * nm);
const SpectralRadiance watt_per_square_meter_per_sr_per_nm = watt / (m2 * sr * nm);
const SpectralRadianceDensity watt_per_cubic_meter_per_sr_per_nm = watt / (m3 * sr * nm);
const LuminousIntensity cd = lm / sr;
const LuminousIntensity kcd = 1000.0 * cd;
const Luminance cd_per_square_meter = cd / m2;
const Luminance kcd_per_square_meter = kcd / m2;

struct DensityProfileLayer {
  Length width;
  Number exp_term;
  InverseLength exp_scale;
  InverseLength linear_term;
  Number constant_term;
};

struct DensityProfile {
  DensityProfileLayer layers[2];
};

// See AtmosphereParameter.ts for further details.
struct AtmosphereParameters {
  IrradianceSpectrum solar_irradiance;
  Angle sun_angular_radius;
  Length bottom_radius;
  Length top_radius;
  DensityProfile rayleigh_density;
  ScatteringSpectrum rayleigh_scattering;
  DensityProfile mie_density;
  ScatteringSpectrum mie_scattering;
  ScatteringSpectrum mie_extinction;
  Number mie_phase_function_g;
  DensityProfile absorption_density;
  ScatteringSpectrum absorption_extinction;
  DimensionlessSpectrum ground_albedo;
  Number mu_s_min;
};
`,Gs=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#ifdef COMBINED_SCATTERING_TEXTURES
vec3 GetExtrapolatedSingleMieScattering(
    const AtmosphereParameters atmosphere, const vec4 scattering) {
  // Algebraically this can never be negative, but rounding errors can produce
  // that effect for sufficiently short view rays.
  // @shotamatsuda: Avoid division by infinitesimal values.
  // See https://github.com/takram-design-engineering/three-geospatial/issues/47
  if (scattering.r < 1e-5) {
    return vec3(0.0);
  }
  return scattering.rgb * scattering.a / scattering.r *
	    (atmosphere.rayleigh_scattering.r / atmosphere.mie_scattering.r) *
	    (atmosphere.mie_scattering / atmosphere.rayleigh_scattering);
}
#endif // COMBINED_SCATTERING_TEXTURES

IrradianceSpectrum GetCombinedScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground,
    out IrradianceSpectrum single_mie_scattering) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
#ifdef COMBINED_SCATTERING_TEXTURES
  vec4 combined_scattering =
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp;
  IrradianceSpectrum scattering = IrradianceSpectrum(combined_scattering);
  single_mie_scattering =
      GetExtrapolatedSingleMieScattering(atmosphere, combined_scattering);
#else // COMBINED_SCATTERING_TEXTURES
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  single_mie_scattering = IrradianceSpectrum(
      texture(single_mie_scattering_texture, uvw0) * (1.0 - lerp) +
      texture(single_mie_scattering_texture, uvw1) * lerp);
#endif // COMBINED_SCATTERING_TEXTURES
  return scattering;
}

// @shotamatsuda: Added for reading higher-order scattering texture.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
IrradianceSpectrum GetScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  return scattering;
}
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

RadianceSpectrum GetSkyRadiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, const Direction view_ray, const Length shadow_length,
    const Direction sun_direction,
    out DimensionlessSpectrum transmittance) {
  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  } else if (r > atmosphere.top_radius) {
    // If the view ray does not intersect the atmosphere, simply return 0.
    transmittance = DimensionlessSpectrum(1.0);
    return RadianceSpectrum(0.0 * watt_per_square_meter_per_sr_per_nm);
  }
  // Compute the r, mu, mu_s and nu parameters needed for the texture lookups.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);

  // @shotamatsuda: For rendering points below the bottom atmosphere.
  #ifdef GROUND
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);
  #else // GROUND
  bool ray_r_mu_intersects_ground = false;
  #endif // GROUND

  transmittance = ray_r_mu_intersects_ground ? DimensionlessSpectrum(0.0) :
      GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu);
  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering;
  if (shadow_length == 0.0 * m) {
    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r, mu, mu_s, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
  } else {
    // Case of light shafts (shadow_length is the total length noted l in our
    // paper): we omit the scattering between the camera and the point at
    // distance l, by implementing Eq. (18) of the paper (shadow_transmittance
    // is the T(x,x_s) term, scattering is the S|x_s=x+lv term).
    Length d = shadow_length;
    Length r_p =
        ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
    Number mu_p = (r * mu + d) / r_p;
    Number mu_s_p = (r * mu_s + d * nu) / r_p;

    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
    DimensionlessSpectrum shadow_transmittance =
        GetTransmittance(atmosphere, transmittance_texture,
            r, mu, shadow_length, ray_r_mu_intersects_ground);
    // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    IrradianceSpectrum higher_order_scattering = GetScattering(
        atmosphere, higher_order_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
    IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
    scattering = single_scattering * shadow_transmittance + higher_order_scattering;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    scattering = scattering * shadow_transmittance;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    single_mie_scattering = single_mie_scattering * shadow_transmittance;
  }
  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

// @shotamatsuda: Returns the point on the ray closest to the origin.
vec3 ClosestPointOnRay(const Position camera, const Position point) {
  Position ray = point - camera;
  Number t = clamp(-dot(camera, ray) / dot(ray, ray), 0.0, 1.0);
  return camera + t * ray;
}

vec2 RaySphereIntersections(
    const Position camera, const Direction direction, const Length radius) {
  float b = 2.0 * dot(direction, camera);
  float c = dot(camera, camera) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  float Q = sqrt(discriminant);
  return vec2(-b - Q, -b + Q) * 0.5;
}

// @shotamatsuda: Clip the view ray at the bottom atmosphere boundary.
bool ClipAtBottomAtmosphere(
    const AtmosphereParameters atmosphere,
    const Direction view_ray, inout Position camera, inout Position point) {
  const Length eps = 0.0;
  Length bottom_radius = atmosphere.bottom_radius + eps;
  Length r_camera = length(camera);
  Length r_point = length(point);
  bool camera_below = r_camera < bottom_radius;
  bool point_below = r_point < bottom_radius;

  vec2 t = RaySphereIntersections(camera, view_ray, bottom_radius);
  Position intersection = camera + view_ray * (camera_below ? t.y : t.x);
  camera = camera_below ? intersection : camera;
  point = point_below ? intersection : point;

  return camera_below && point_below;
}

RadianceSpectrum GetSkyRadianceToPoint(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  // @shotamatsuda: Avoid artifacts when the ray does not intersect the top
  // atmosphere boundary.
  if (length(ClosestPointOnRay(camera, point)) > atmosphere.top_radius) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  Direction view_ray = normalize(point - camera);
  if (ClipAtBottomAtmosphere(atmosphere, view_ray, camera, point)) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  }

  // Compute the r, mu, mu_s and nu parameters for the first texture lookup.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);
  Length d = length(point - camera);
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);

  // @shotamatsuda: Hack to avoid rendering artifacts near the horizon, due to
  // finite atmosphere texture resolution and finite floating point precision.
  // See: https://github.com/ebruneton/precomputed_atmospheric_scattering/pull/32
  if (!ray_r_mu_intersects_ground) {
    Number mu_horizon = -SafeSqrt(1.0 -
        (atmosphere.bottom_radius * atmosphere.bottom_radius) / (r * r));
    const Number eps = 0.004;
    mu = max(mu, mu_horizon + eps);
  }

  transmittance = GetTransmittance(atmosphere, transmittance_texture,
      r, mu, d, ray_r_mu_intersects_ground);

  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground,
      single_mie_scattering);

  // Compute the r, mu, mu_s and nu parameters for the second texture lookup.
  // If shadow_length is not 0 (case of light shafts), we want to ignore the
  // scattering along the last shadow_length meters of the view ray, which we
  // do by subtracting shadow_length from d (this way scattering_p is equal to
  // the S|x_s=x_0-lv term in Eq. (17) of our paper).
  d = max(d - shadow_length, 0.0 * m);
  Length r_p = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_p = (r * mu + d) / r_p;
  Number mu_s_p = (r * mu_s + d * nu) / r_p;

  IrradianceSpectrum single_mie_scattering_p;
  IrradianceSpectrum scattering_p = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
      single_mie_scattering_p);

  // Combine the lookup results to get the scattering between camera and point.
  DimensionlessSpectrum shadow_transmittance = transmittance;
  if (shadow_length > 0.0 * m) {
    // This is the T(x,x_s) term in Eq. (17) of our paper, for light shafts.
    shadow_transmittance = GetTransmittance(atmosphere, transmittance_texture,
        r, mu, d, ray_r_mu_intersects_ground);
  }
  // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  IrradianceSpectrum higher_order_scattering = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
  IrradianceSpectrum higher_order_scattering_p = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering_p =
      scattering_p - higher_order_scattering_p;
  scattering =
      single_scattering - shadow_transmittance * single_scattering_p +
      higher_order_scattering - transmittance * higher_order_scattering_p;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  scattering = scattering - shadow_transmittance * scattering_p;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

  single_mie_scattering =
      single_mie_scattering - shadow_transmittance * single_mie_scattering_p;
#ifdef COMBINED_SCATTERING_TEXTURES
  single_mie_scattering = GetExtrapolatedSingleMieScattering(
      atmosphere, vec4(scattering, single_mie_scattering.r));
#endif // COMBINED_SCATTERING_TEXTURES

  // Hack to avoid rendering artifacts when the sun is below the horizon.
  single_mie_scattering = single_mie_scattering *
      smoothstep(Number(0.0), Number(0.01), mu_s);

  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

IrradianceSpectrum GetSunAndSkyIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance (approximated if the surface is not horizontal).
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      (1.0 + dot(normal, point) / r) * 0.5;

  // Direct irradiance.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(
          atmosphere, transmittance_texture, r, mu_s) *
      max(dot(normal, sun_direction), 0.0);
}

// @shotamatsuda: Added for the clouds.
IrradianceSpectrum GetSunAndSkyScalarIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance. Integral over sphere yields 2π.
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      2.0 * PI;

  // Direct irradiance. Omit the cosine term.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(atmosphere, transmittance_texture, r, mu_s);
}

Luminance3 GetSolarLuminance() {
  return ATMOSPHERE.solar_irradiance /
      (PI * ATMOSPHERE.sun_angular_radius * ATMOSPHERE.sun_angular_radius) *
      SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminance(
    const Position camera, Direction view_ray, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadiance(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, view_ray, shadow_length, sun_direction,
      transmittance) * SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminanceToPoint(
    const Position camera, const Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadianceToPoint(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, point, shadow_length, sun_direction, transmittance) *
      SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Illuminance3 GetSunAndSkyIlluminance(
    const Position p, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p, normal,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

// @shotamatsuda: Added for the clouds.
Illuminance3 GetSunAndSkyScalarIlluminance(
    const Position p, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyScalarIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

#define GetSolarRadiance GetSolarLuminance
#define GetSkyRadiance GetSkyLuminance
#define GetSkyRadianceToPoint GetSkyLuminanceToPoint
#define GetSunAndSkyIrradiance GetSunAndSkyIlluminance
#define GetSunAndSkyScalarIrradiance GetSunAndSkyScalarIlluminance
`,Hm=new _(.2126,.7152,.0722),Um=["solarIrradiance","sunAngularRadius","bottomRadius","topRadius","rayleighDensity","rayleighScattering","mieDensity","mieScattering","mieExtinction","miePhaseFunctionG","absorptionDensity","absorptionExtinction","groundAlbedo","muSMin","skyRadianceToLuminance","sunRadianceToLuminance"];function Gm(t,e){if(e!=null)for(const r of Um){const i=e[r];i!=null&&(t[r]instanceof _?t[r].copy(i):t[r]=i)}}class Kt{constructor(e,r,i,n,s){this.width=e,this.expTerm=r,this.expScale=i,this.linearTerm=n,this.constantTerm=s}toUniform(){return new H({width:this.width,exp_term:this.expTerm,exp_scale:this.expScale,linear_term:this.linearTerm,constant_term:this.constantTerm})}}const ps=class{constructor(e){this.solarIrradiance=new _(1.474,1.8504,1.91198),this.sunAngularRadius=.004675,this.bottomRadius=636e4,this.topRadius=642e4,this.rayleighDensity=[new Kt(0,0,0,0,0),new Kt(0,1,-.125,0,0)],this.rayleighScattering=new _(.005802,.013558,.0331),this.mieDensity=[new Kt(0,0,0,0,0),new Kt(0,1,-.833333,0,0)],this.mieScattering=new _(.003996,.003996,.003996),this.mieExtinction=new _(.00444,.00444,.00444),this.miePhaseFunctionG=.8,this.absorptionDensity=[new Kt(25,0,0,1/15,-2/3),new Kt(0,0,0,-1/15,8/3)],this.absorptionExtinction=new _(65e-5,.001881,85e-6),this.groundAlbedo=new ke().setScalar(.1),this.muSMin=Math.cos(ms(120)),this.sunRadianceToLuminance=new _(98242.786222,69954.398112,66475.012354),this.skyRadianceToLuminance=new _(114974.916437,71305.954816,65310.548555),this.sunRadianceToRelativeLuminance=new _,this.skyRadianceToRelativeLuminance=new _,Gm(this,e);const r=Hm.dot(this.sunRadianceToLuminance);this.sunRadianceToRelativeLuminance.copy(this.sunRadianceToLuminance).divideScalar(r),this.skyRadianceToRelativeLuminance.copy(this.skyRadianceToLuminance).divideScalar(r)}toUniform(){return new H({solar_irradiance:this.solarIrradiance,sun_angular_radius:this.sunAngularRadius,bottom_radius:this.bottomRadius*Li,top_radius:this.topRadius*Li,rayleigh_density:{layers:this.rayleighDensity.map(e=>e.toUniform().value)},rayleigh_scattering:this.rayleighScattering,mie_density:{layers:this.mieDensity.map(e=>e.toUniform().value)},mie_scattering:this.mieScattering,mie_extinction:this.mieExtinction,mie_phase_function_g:this.miePhaseFunctionG,absorption_density:{layers:this.absorptionDensity.map(e=>e.toUniform().value)},absorption_extinction:this.absorptionExtinction,ground_albedo:this.groundAlbedo,mu_s_min:this.muSMin})}};ps.DEFAULT=new ps;let en=ps;const km=`precision highp sampler2DArray;

#include "core/depth"
#include "core/math"
#include "core/packing"
#include "core/transform"
#ifdef HAS_SHADOW
#include "core/raySphereIntersection"
#include "core/cascadedShadowMaps"
#include "core/interleavedGradientNoise"
#include "core/vogelDisk"
#endif // HAS_SHADOW

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform sampler2D normalBuffer;

uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform float bottomRadius;
uniform mat4 worldToECEFMatrix;
uniform float geometricErrorCorrectionAmount;
uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform float albedoScale;

#include "sky"

#ifdef HAS_LIGHTING_MASK
uniform sampler2D lightingMaskBuffer;
#endif // HAS_LIGHTING_MASK

// prettier-ignore
#define LIGHTING_MASK_CHANNEL_ LIGHTING_MASK_CHANNEL

#ifdef HAS_OVERLAY
uniform sampler2D overlayBuffer;
#endif // HAS_OVERLAY

#ifdef HAS_SHADOW
uniform sampler2DArray shadowBuffer;
uniform vec2 shadowIntervals[SHADOW_CASCADE_COUNT];
uniform mat4 shadowMatrices[SHADOW_CASCADE_COUNT];
uniform mat4 inverseShadowMatrices[SHADOW_CASCADE_COUNT];
uniform float shadowFar;
uniform float shadowTopHeight;
uniform float shadowRadius;
uniform sampler3D stbnTexture;
uniform int frame;
#endif // HAS_SHADOW

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

vec3 readNormal(const vec2 uv, out bool degenerate) {
  vec3 normal = texture(normalBuffer, uv).xyz;
  degenerate = normal == vec3(0.0);
  #ifdef OCT_ENCODED_NORMAL
  return unpackVec2ToNormal(normal.xy);
  #else // OCT_ENCODED_NORMAL
  return 2.0 * normal - 1.0;
  #endif // OCT_ENCODED_NORMAL
}

void correctGeometricError(inout vec3 positionECEF, inout vec3 normalECEF) {
  // TODO: The error is pronounced at the edge of the ellipsoid due to the
  // large difference between the sphere position and the unprojected position
  // at the current fragment. Calculating the sphere position from the fragment
  // UV may resolve this.

  // Correct way is slerp, but this will be small-angle interpolation anyways.
  vec3 sphereNormal = normalize(positionECEF / vEllipsoidRadiiSquared);
  vec3 spherePosition = ATMOSPHERE.bottom_radius * sphereNormal;
  normalECEF = mix(normalECEF, sphereNormal, geometricErrorCorrectionAmount);
  positionECEF = mix(positionECEF, spherePosition, geometricErrorCorrectionAmount);
}

#if defined(SUN_LIGHT) || defined(SKY_LIGHT)

vec3 getSunSkyIrradiance(
  const vec3 positionECEF,
  const vec3 normal,
  const vec3 inputColor,
  const float sunTransmittance
) {
  // Assume lambertian BRDF. If both SUN_LIGHT and SKY_LIGHT are not defined,
  // regard the inputColor as radiance at the texel.
  vec3 diffuse = inputColor * albedoScale * RECIPROCAL_PI;
  vec3 skyIrradiance;
  vec3 sunIrradiance = GetSunAndSkyIrradiance(positionECEF, normal, sunDirection, skyIrradiance);

  #ifdef HAS_SHADOW
  sunIrradiance *= sunTransmittance;
  #endif // HAS_SHADOW

  #if defined(SUN_LIGHT) && defined(SKY_LIGHT)
  return diffuse * (sunIrradiance + skyIrradiance);
  #elif defined(SUN_LIGHT)
  return diffuse * sunIrradiance;
  #elif defined(SKY_LIGHT)
  return diffuse * skyIrradiance;
  #endif // defined(SUN_LIGHT) && defined(SKY_LIGHT)
}

#endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

#if defined(TRANSMITTANCE) || defined(INSCATTER)

void applyTransmittanceInscatter(const vec3 positionECEF, float shadowLength, inout vec3 radiance) {
  vec3 transmittance;
  vec3 inscatter = GetSkyRadianceToPoint(
    vCameraPosition,
    positionECEF,
    shadowLength,
    sunDirection,
    transmittance
  );
  #ifdef TRANSMITTANCE
  radiance = radiance * transmittance;
  #endif // TRANSMITTANCE
  #ifdef INSCATTER
  radiance = radiance + inscatter;
  #endif // INSCATTER
}

#endif // defined(TRANSMITTANCE) || defined(INSCATTER)

#ifdef HAS_SHADOW

float getSTBN() {
  ivec3 size = textureSize(stbnTexture, 0);
  vec3 scale = 1.0 / vec3(size);
  return texture(stbnTexture, vec3(gl_FragCoord.xy, float(frame % size.z)) * scale).r;
}

vec2 getShadowUv(const vec3 worldPosition, const int cascadeIndex) {
  vec4 clip = shadowMatrices[cascadeIndex] * vec4(worldPosition, 1.0);
  clip /= clip.w;
  return clip.xy * 0.5 + 0.5;
}

float getDistanceToShadowTop(const vec3 positionECEF) {
  // Distance to the top of the shadows along the sun direction, which matches
  // the ray origin of BSM.
  return raySphereSecondIntersection(
    positionECEF / METER_TO_LENGTH_UNIT, // TODO: Make units consistent
    sunDirection,
    vec3(0.0),
    bottomRadius + shadowTopHeight
  );
}

float readShadowOpticalDepth(const vec2 uv, const float distanceToTop, const int cascadeIndex) {
  // r: frontDepth, g: meanExtinction, b: maxOpticalDepth, a: maxOpticalDepthTail
  vec4 shadow = texture(shadowBuffer, vec3(uv, float(cascadeIndex)));
  // Omit adding maxOpticalDepthTail to avoid pronounced aliasing. Ground
  // shadow will be attenuated by inscatter anyways.
  return min(shadow.b, shadow.g * max(0.0, distanceToTop - shadow.r));
}

float sampleShadowOpticalDepthPCF(
  const vec3 worldPosition,
  const float distanceToTop,
  const float radius,
  const int cascadeIndex
) {
  vec2 uv = getShadowUv(worldPosition, cascadeIndex);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return 0.0;
  }

  vec2 texelSize = vec2(1.0) / vec2(textureSize(shadowBuffer, 0).xy);
  float sum = 0.0;
  vec2 offset;
  #pragma unroll_loop_start
  for (int i = 0; i < 16; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
    offset = vogelDisk(
      UNROLLED_LOOP_INDEX,
      SHADOW_SAMPLE_COUNT,
      interleavedGradientNoise(gl_FragCoord.xy) * PI2
    );
    sum += readShadowOpticalDepth(uv + offset * radius * texelSize, distanceToTop, cascadeIndex);
    #endif // UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
  }
  #pragma unroll_loop_end
  return sum / float(SHADOW_SAMPLE_COUNT);
}

float sampleShadowOpticalDepth(
  const vec3 worldPosition,
  const vec3 positionECEF,
  const float radius,
  const float jitter
) {
  float distanceToTop = getDistanceToShadowTop(positionECEF);
  if (distanceToTop <= 0.0) {
    return 0.0;
  }
  int cascadeIndex = getFadedCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar,
    jitter
  );
  return cascadeIndex >= 0
    ? sampleShadowOpticalDepthPCF(worldPosition, distanceToTop, radius, cascadeIndex)
    : 0.0;
}

float getShadowRadius(const vec3 worldPosition) {
  vec4 clip = shadowMatrices[0] * vec4(worldPosition, 1.0);
  clip /= clip.w;

  // Offset by 1px in each direction in shadow's clip coordinates.
  vec2 shadowSize = vec2(textureSize(shadowBuffer, 0));
  vec3 offset = vec3(2.0 / shadowSize, 0.0);
  vec4 clipX = clip + offset.xzzz;
  vec4 clipY = clip + offset.zyzz;

  // Convert back to world space.
  vec4 worldX = inverseShadowMatrices[0] * clipX;
  vec4 worldY = inverseShadowMatrices[0] * clipY;

  // Project into the main camera's clip space.
  mat4 viewProjectionMatrix = projectionMatrix * viewMatrix;
  vec4 projected = viewProjectionMatrix * vec4(worldPosition, 1.0);
  vec4 projectedX = viewProjectionMatrix * worldX;
  vec4 projectedY = viewProjectionMatrix * worldY;
  projected /= projected.w;
  projectedX /= projectedX.w;
  projectedY /= projectedY.w;

  // Take the mean of pixel sizes.
  vec2 center = (projected.xy * 0.5 + 0.5) * resolution;
  vec2 offsetX = (projectedX.xy * 0.5 + 0.5) * resolution;
  vec2 offsetY = (projectedY.xy * 0.5 + 0.5) * resolution;
  float size = max(length(offsetX - center), length(offsetY - center));

  return remapClamped(size, 10.0, 50.0, 0.0, shadowRadius);
}

#endif // HAS_SHADOW

void mainImage(const vec4 inputColor, const vec2 uv, out vec4 outputColor) {
  #if defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)
  outputColor.rgb = vec3(texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_);
  outputColor.a = 1.0;
  return;
  #endif // defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)

  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, uv).r;
  #endif // HAS_SHADOW_LENGTH

  #ifdef HAS_OVERLAY
  vec4 overlay = texture(overlayBuffer, uv);
  if (overlay.a == 1.0) {
    outputColor = overlay;
    return;
  }
  #endif // HAS_OVERLAY

  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  float depth = readDepthValue(depthBuffer, uv);
  if (depth >= 1.0 - 1e-8) {
    #ifdef SKY
    outputColor.rgb = getSkyRadiance(
      vCameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
    outputColor.a = 1.0;
    #else // SKY
    outputColor = inputColor;
    #endif // SKY

    #ifdef HAS_OVERLAY
    outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
    #endif // HAS_OVERLAY
    return;
  }
  depth = reverseLogDepth(depth, cameraNear, cameraFar);

  // Reconstruct position and normal in world space.
  vec3 viewPosition = screenToView(
    uv,
    depth,
    getViewZ(depth),
    projectionMatrix,
    inverseProjectionMatrix
  );
  vec3 worldPosition = (inverseViewMatrix * vec4(viewPosition, 1.0)).xyz;
  vec3 positionECEF = (worldToECEFMatrix * vec4(worldPosition, 1.0)).xyz;
  positionECEF = positionECEF * METER_TO_LENGTH_UNIT + vGeometryAltitudeCorrection;

  vec3 viewNormal;
  bool degenerateNormal = false;
  #ifdef RECONSTRUCT_NORMAL
  vec3 dVPdx = dFdx(viewPosition);
  vec3 dVPdy = dFdy(viewPosition);
  viewNormal = normalize(cross(dVPdx, dVPdy));
  #elif defined(HAS_NORMALS)
  viewNormal = readNormal(uv, degenerateNormal);
  #endif // defined(HAS_NORMALS)

  #if defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 worldNormal = (inverseViewMatrix * vec4(viewNormal, 0.0)).xyz;
  vec3 normalECEF = (worldToECEFMatrix * vec4(worldNormal, 0.0)).xyz;
  #else // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 normalECEF = normalize(positionECEF);
  #endif // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)

  #ifdef CORRECT_GEOMETRIC_ERROR
  correctGeometricError(positionECEF, normalECEF);
  #endif // CORRECT_GEOMETRIC_ERROR

  #ifdef HAS_SHADOW
  float stbn = getSTBN();
  float radius = getShadowRadius(worldPosition);
  float opticalDepth = sampleShadowOpticalDepth(worldPosition, positionECEF, radius, stbn);
  float sunTransmittance = exp(-opticalDepth);
  #else // HAS_SHADOW
  float sunTransmittance = 1.0;
  #endif // HAS_SHADOW

  vec3 radiance;
  #if defined(SUN_LIGHT) || defined(SKY_LIGHT)
  // WORKAROUND: When both post-process lighting and sky options are enabled,
  // stars have degenerate normals. We use this to disable irradiance, which is
  // irrelevant for them.
  if (!degenerateNormal) {
    radiance = getSunSkyIrradiance(positionECEF, normalECEF, inputColor.rgb, sunTransmittance);
  } else {
    radiance = inputColor.rgb;
  }
  #ifdef HAS_LIGHTING_MASK
  float lightingMask = texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_;
  radiance = mix(inputColor.rgb, radiance, lightingMask);
  #endif // HAS_LIGHTING_MASK
  #else // defined(SUN_LIGHT) || defined(SKY_LIGHT)
  radiance = inputColor.rgb;
  #endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

  #if defined(TRANSMITTANCE) || defined(INSCATTER)
  applyTransmittanceInscatter(positionECEF, shadowLength, radiance);
  #endif // defined(TRANSMITTANCE) || defined(INSCATTER)

  outputColor = vec4(radiance, inputColor.a);

  #ifdef HAS_OVERLAY
  outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
  #endif // HAS_OVERLAY
}
`,zm=`uniform mat4 inverseViewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float geometricErrorCorrectionAmount;
uniform vec3 ellipsoidRadii;

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values.
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void mainSupport() {
  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  vGeometryAltitudeCorrection = altitudeCorrection * METER_TO_LENGTH_UNIT;
  // Gradually turn off the altitude correction on geometries as the geometric
  // error correction takes effect, because that on the ideal sphere will be
  // over corrected.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/23#issuecomment-2542914656
  #ifdef CORRECT_GEOMETRIC_ERROR
  vGeometryAltitudeCorrection *= 1.0 - geometricErrorCorrectionAmount;
  #endif // CORRECT_GEOMETRIC_ERROR

  vec3 radii = ellipsoidRadii * METER_TO_LENGTH_UNIT;
  vEllipsoidRadiiSquared = radii * radii;
}
`,Yc=`vec3 getLunarRadiance(const float moonAngularRadius) {
  // Not a physical number but the order of 10^-6 relative to the sun may fit.
  vec3 radiance =
    ATMOSPHERE.solar_irradiance *
    0.000002 /
    (PI * moonAngularRadius * moonAngularRadius) *
    SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return radiance;
}

float intersectSphere(const vec3 ray, const vec3 point, const float radius) {
  vec3 P = -point;
  float PoR = dot(P, ray);
  float D = dot(P, P) - radius * radius;
  return -PoR - sqrt(PoR * PoR - D);
}

float orenNayarDiffuse(const vec3 L, const vec3 V, const vec3 N) {
  float NoL = dot(N, L);
  float NoV = dot(N, V);
  float s = dot(L, V) - NoL * NoV;
  float t = mix(1.0, max(NoL, NoV), step(0.0, s));
  return max(0.0, NoL) * (0.62406015 + 0.41284404 * s / t);
}

vec3 getSkyRadiance(
  const vec3 cameraPosition,
  const vec3 rayDirection,
  const float shadowLength,
  const vec3 sunDirection,
  const vec3 moonDirection,
  const float moonAngularRadius,
  const float lunarRadianceScale,
  const float fragmentAngle
) {
  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    transmittance
  );

  // Rendering celestial objects without perspective doesn't make sense.
  #ifdef PERSPECTIVE_CAMERA

  #ifdef SUN
  float viewDotSun = dot(rayDirection, sunDirection);
  if (viewDotSun > cosSunAngularRadius) {
    float angle = acos(clamp(viewDotSun, -1.0, 1.0));
    float antialias = smoothstep(
      ATMOSPHERE.sun_angular_radius,
      ATMOSPHERE.sun_angular_radius - fragmentAngle,
      angle
    );
    radiance += transmittance * GetSolarRadiance() * antialias;
  }
  #endif // SUN

  #ifdef MOON
  float intersection = intersectSphere(rayDirection, moonDirection, moonAngularRadius);
  if (intersection > 0.0) {
    vec3 normal = normalize(moonDirection - rayDirection * intersection);
    float diffuse = orenNayarDiffuse(-sunDirection, rayDirection, normal);
    float viewDotMoon = dot(rayDirection, moonDirection);
    float angle = acos(clamp(viewDotMoon, -1.0, 1.0));
    float antialias = smoothstep(moonAngularRadius, moonAngularRadius - fragmentAngle, angle);
    radiance +=
      transmittance *
      getLunarRadiance(moonAngularRadius) *
      lunarRadianceScale *
      diffuse *
      antialias;
  }
  #endif // MOON

  #endif // PERSPECTIVE_CAMERA

  return radiance;
}
`;var Wm=Object.defineProperty,Be=(t,e,r,i)=>{for(var n=void 0,s=t.length-1,a;s>=0;s--)(a=t[s])&&(n=a(e,r,n)||n);return n&&Wm(e,r,n),n};const Vm=new _,jm=new _,$m=new xc,Ym={blendFunction:ie.NORMAL,octEncodedNormal:!1,reconstructNormal:!1,ellipsoid:ht.WGS84,correctAltitude:!0,correctGeometricError:!0,sunLight:!1,skyLight:!1,transmittance:!0,inscatter:!0,albedoScale:1,sky:!1,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0};class He extends oh{constructor(e=new Hi,r,i=en.DEFAULT){const{blendFunction:n,normalBuffer:s=null,octEncodedNormal:a,reconstructNormal:o,irradianceTexture:c=null,scatteringTexture:l=null,transmittanceTexture:u=null,singleMieScatteringTexture:d=null,higherOrderScatteringTexture:p=null,ellipsoid:f,correctAltitude:h,correctGeometricError:y,sunDirection:v,sunLight:g,skyLight:x,transmittance:A,inscatter:I,albedoScale:E,sky:O,sun:M,moon:C,moonDirection:D,moonAngularRadius:L,lunarRadianceScale:$,ground:Y}={...Ym,...r};super("AerialPerspectiveEffect",vm(qi(km,{core:{depth:Am,packing:Im,math:Cm,transform:Dm,raySphereIntersection:$c,cascadedShadowMaps:bm,interleavedGradientNoise:Mm,vogelDisk:Nm},bruneton:{common:Hs,definitions:Us,runtime:Gs},sky:Yc})),{blendFunction:n,vertexShader:zm,attributes:Tc.DEPTH,uniforms:new Map(Object.entries({normalBuffer:new H(s),projectionMatrix:new H(new ee),viewMatrix:new H(new ee),inverseProjectionMatrix:new H(new ee),inverseViewMatrix:new H(new ee),cameraPosition:new H(new _),bottomRadius:new H(i.bottomRadius),ellipsoidRadii:new H(new _),worldToECEFMatrix:new H(new ee),altitudeCorrection:new H(new _),geometricErrorCorrectionAmount:new H(0),sunDirection:new H((v==null?void 0:v.clone())??new _),cosSunAngularRadius:new H(i.sunAngularRadius),albedoScale:new H(E),moonDirection:new H((D==null?void 0:D.clone())??new _),moonAngularRadius:new H(L),lunarRadianceScale:new H($),overlayBuffer:new H(null),shadowBuffer:new H(null),shadowMapSize:new H(new Ct),shadowIntervals:new H([]),shadowMatrices:new H([]),inverseShadowMatrices:new H([]),shadowFar:new H(0),shadowTopHeight:new H(0),shadowRadius:new H(3),stbnTexture:new H(null),frame:new H(0),shadowLengthBuffer:new H(null),lightingMaskBuffer:new H(null),ATMOSPHERE:i.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new H(i.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new H(i.skyRadianceToRelativeLuminance),irradiance_texture:new H(c),scattering_texture:new H(l),transmittance_texture:new H(u),single_mie_scattering_texture:new H(null),higher_order_scattering_texture:new H(null)})),defines:new Map([["TRANSMITTANCE_TEXTURE_WIDTH",Zi.toFixed(0)],["TRANSMITTANCE_TEXTURE_HEIGHT",Qi.toFixed(0)],["SCATTERING_TEXTURE_R_SIZE",Os.toFixed(0)],["SCATTERING_TEXTURE_MU_SIZE",Ls.toFixed(0)],["SCATTERING_TEXTURE_MU_S_SIZE",Fs.toFixed(0)],["SCATTERING_TEXTURE_NU_SIZE",Bs.toFixed(0)],["IRRADIANCE_TEXTURE_WIDTH",Ki.toFixed(0)],["IRRADIANCE_TEXTURE_HEIGHT",Xi.toFixed(0)],["METER_TO_LENGTH_UNIT",Li.toFixed(7)]])}),this.camera=e,this.atmosphere=i,this.overlay=null,this.shadow=null,this.shadowLength=null,this.lightingMask=null,this.hasNormals=!1,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.shadowSampleCount=8,this.octEncodedNormal=a,this.reconstructNormal=o,this.singleMieScatteringTexture=d,this.higherOrderScatteringTexture=p,this.ellipsoid=f,this.correctAltitude=h,this.correctGeometricError=y,this.sunLight=g,this.skyLight=x,this.transmittance=A,this.inscatter=I,this.sky=O,this.sun=M,this.moon=C,this.ground=Y}get mainCamera(){return this.camera}set mainCamera(e){this.camera=e}copyCameraSettings(e){const{projectionMatrix:r,matrixWorldInverse:i,projectionMatrixInverse:n,matrixWorld:s}=e,a=this.uniforms;a.get("projectionMatrix").value.copy(r),a.get("viewMatrix").value.copy(i),a.get("inverseProjectionMatrix").value.copy(n),a.get("inverseViewMatrix").value.copy(s);const o=e.getWorldPosition(a.get("cameraPosition").value),c=a.get("worldToECEFMatrix").value,l=Vm.copy(o).applyMatrix4(c);try{const d=$m.setFromECEF(l).height,p=jm.set(0,this.ellipsoid.maximumRadius,-Math.max(0,d)).applyMatrix4(r);a.get("geometricErrorCorrectionAmount").value=um(lm(p.y,41.5,13.8,0,1))}catch{return}const u=a.get("altitudeCorrection");this.correctAltitude?Ji(l,this.atmosphere.bottomRadius,this.ellipsoid,u.value):u.value.setScalar(0)}updateOverlay(){let e=!1;const{uniforms:r,defines:i,overlay:n}=this,s=i.has("HAS_OVERLAY"),a=n!=null;return a!==s&&(a?i.set("HAS_OVERLAY","1"):(i.delete("HAS_OVERLAY"),r.get("overlayBuffer").value=null),e=!0),a&&(r.get("overlayBuffer").value=n.map),e}updateShadow(){let e=!1;const{uniforms:r,defines:i,shadow:n}=this,s=i.has("HAS_SHADOW"),a=n!=null;if(a!==s&&(a?i.set("HAS_SHADOW","1"):(i.delete("HAS_SHADOW"),r.get("shadowBuffer").value=null),e=!0),a){const o=i.get("SHADOW_CASCADE_COUNT"),c=`${n.cascadeCount}`;o!==c&&(i.set("SHADOW_CASCADE_COUNT",n.cascadeCount.toFixed(0)),e=!0),r.get("shadowBuffer").value=n.map,r.get("shadowMapSize").value=n.mapSize,r.get("shadowIntervals").value=n.intervals,r.get("shadowMatrices").value=n.matrices,r.get("inverseShadowMatrices").value=n.inverseMatrices,r.get("shadowFar").value=n.far,r.get("shadowTopHeight").value=n.topHeight}return e}updateShadowLength(){let e=!1;const{uniforms:r,defines:i,shadowLength:n}=this,s=i.has("HAS_SHADOW_LENGTH"),a=n!=null;return a!==s&&(a?i.set("HAS_SHADOW_LENGTH","1"):(i.delete("HAS_SHADOW_LENGTH"),r.get("shadowLengthBuffer").value=null),e=!0),a&&(r.get("shadowLengthBuffer").value=n.map),e}updateLightingMask(){let e=!1;const{uniforms:r,defines:i,lightingMask:n}=this,s=i.has("HAS_LIGHTING_MASK"),a=n!=null;if(a!==s&&(a?i.set("HAS_LIGHTING_MASK","1"):(i.delete("HAS_LIGHTING_MASK"),r.get("lightingMaskBuffer").value=null),e=!0),a){r.get("lightingMaskBuffer").value=n.map;const o=i.get("LIGHTING_MASK_CHANNEL"),c=n.channel;c!==o&&(/^[rgba]$/.test(c)?(i.set("LIGHTING_MASK_CHANNEL",c),e=!0):console.error(`Expression validation failed: ${c}`))}return e}update(e,r,i){this.copyCameraSettings(this.camera);let n=!1;n||(n=this.updateOverlay()),n||(n=this.updateShadow()),n||(n=this.updateShadowLength()),n||(n=this.updateLightingMask()),n&&this.setChanged(),++this.uniforms.get("frame").value}get normalBuffer(){return this.uniforms.get("normalBuffer").value}set normalBuffer(e){this.uniforms.get("normalBuffer").value=e,this.hasNormals=e!=null}get irradianceTexture(){return this.uniforms.get("irradiance_texture").value}set irradianceTexture(e){this.uniforms.get("irradiance_texture").value=e}get scatteringTexture(){return this.uniforms.get("scattering_texture").value}set scatteringTexture(e){this.uniforms.get("scattering_texture").value=e}get transmittanceTexture(){return this.uniforms.get("transmittance_texture").value}set transmittanceTexture(e){this.uniforms.get("transmittance_texture").value=e}get singleMieScatteringTexture(){return this.uniforms.get("single_mie_scattering_texture").value}set singleMieScatteringTexture(e){this.uniforms.get("single_mie_scattering_texture").value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.get("higher_order_scattering_texture").value}set higherOrderScatteringTexture(e){this.uniforms.get("higher_order_scattering_texture").value=e,this.hasHigherOrderScatteringTexture=e!=null}get ellipsoid(){return this._ellipsoid}set ellipsoid(e){this._ellipsoid=e,this.uniforms.get("ellipsoidRadii").value.copy(e.radii)}get worldToECEFMatrix(){return this.uniforms.get("worldToECEFMatrix").value}get sunDirection(){return this.uniforms.get("sunDirection").value}get sunAngularRadius(){return this.uniforms.get("ATMOSPHERE").value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.get("ATMOSPHERE").value.sun_angular_radius=e,this.uniforms.get("cosSunAngularRadius").value=Math.cos(e)}get albedoScale(){return this.uniforms.get("albedoScale").value}set albedoScale(e){this.uniforms.get("albedoScale").value=e}get moonDirection(){return this.uniforms.get("moonDirection").value}get moonAngularRadius(){return this.uniforms.get("moonAngularRadius").value}set moonAngularRadius(e){this.uniforms.get("moonAngularRadius").value=e}get lunarRadianceScale(){return this.uniforms.get("lunarRadianceScale").value}set lunarRadianceScale(e){this.uniforms.get("lunarRadianceScale").value=e}get stbnTexture(){return this.uniforms.get("stbnTexture").value}set stbnTexture(e){this.uniforms.get("stbnTexture").value=e}get shadowRadius(){return this.uniforms.get("shadowRadius").value}set shadowRadius(e){this.uniforms.get("shadowRadius").value=e}}Be([Ee("OCT_ENCODED_NORMAL")],He.prototype,"octEncodedNormal");Be([Ee("RECONSTRUCT_NORMAL")],He.prototype,"reconstructNormal");Be([Ee("HAS_NORMALS")],He.prototype,"hasNormals");Be([Ee("COMBINED_SCATTERING_TEXTURES")],He.prototype,"combinedScatteringTextures");Be([Ee("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],He.prototype,"hasHigherOrderScatteringTexture");Be([Ee("CORRECT_GEOMETRIC_ERROR")],He.prototype,"correctGeometricError");Be([Ee("SUN_LIGHT")],He.prototype,"sunLight");Be([Ee("SKY_LIGHT")],He.prototype,"skyLight");Be([Ee("TRANSMITTANCE")],He.prototype,"transmittance");Be([Ee("INSCATTER")],He.prototype,"inscatter");Be([Ee("SKY")],He.prototype,"sky");Be([Ee("SUN")],He.prototype,"sun");Be([Ee("MOON")],He.prototype,"moon");Be([Ee("GROUND")],He.prototype,"ground");Be([dm("SHADOW_SAMPLE_COUNT",{min:1,max:16})],He.prototype,"shadowSampleCount");var qm=Object.defineProperty,qc=(t,e,r,i)=>{for(var n=void 0,s=t.length-1,a;s>=0;s--)(a=t[s])&&(n=a(e,r,n)||n);return n&&qm(e,r,n),n};const Km=new _;function Xm(t,e){let r="",i="";for(let n=1;n<e;++n)r+=`layout(location = ${n}) out float renderTarget${n};
`,i+=`renderTarget${n} = 0.0;
`;return t.replace("#include <mrt_layout>",r).replace("#include <mrt_output>",i)}const ks={ellipsoid:ht.WGS84,correctAltitude:!0,renderTargetCount:1};class tn extends Gl{constructor(e,r=en.DEFAULT){const{irradianceTexture:i=null,scatteringTexture:n=null,transmittanceTexture:s=null,singleMieScatteringTexture:a=null,higherOrderScatteringTexture:o=null,ellipsoid:c,correctAltitude:l,sunDirection:u,sunAngularRadius:d,renderTargetCount:p,...f}={...ks,...e};super({toneMapped:!1,depthWrite:!1,depthTest:!1,...f,uniforms:{cameraPosition:new H(new _),worldToECEFMatrix:new H(new ee),altitudeCorrection:new H(new _),sunDirection:new H((u==null?void 0:u.clone())??new _),cosSunAngularRadius:new H(r.sunAngularRadius),ATMOSPHERE:r.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new H(r.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new H(r.skyRadianceToRelativeLuminance),irradiance_texture:new H(i),scattering_texture:new H(n),transmittance_texture:new H(s),single_mie_scattering_texture:new H(null),higher_order_scattering_texture:new H(null),...f.uniforms},defines:{PI:`${Math.PI}`,TRANSMITTANCE_TEXTURE_WIDTH:Zi.toFixed(0),TRANSMITTANCE_TEXTURE_HEIGHT:Qi.toFixed(0),SCATTERING_TEXTURE_R_SIZE:Os.toFixed(0),SCATTERING_TEXTURE_MU_SIZE:Ls.toFixed(0),SCATTERING_TEXTURE_MU_S_SIZE:Fs.toFixed(0),SCATTERING_TEXTURE_NU_SIZE:Bs.toFixed(0),IRRADIANCE_TEXTURE_WIDTH:Ki.toFixed(0),IRRADIANCE_TEXTURE_HEIGHT:Xi.toFixed(0),METER_TO_LENGTH_UNIT:Li.toFixed(7),...f.defines}}),this.atmosphere=r,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.singleMieScatteringTexture=a,this.higherOrderScatteringTexture=o,this.ellipsoid=c,this.correctAltitude=l,d!=null&&(this.sunAngularRadius=d),this.renderTargetCount=p}copyCameraSettings(e){const r=this.uniforms,i=e.getWorldPosition(r.cameraPosition.value),n=Km.copy(i).applyMatrix4(r.worldToECEFMatrix.value),s=r.altitudeCorrection.value;this.correctAltitude?Ji(n,this.atmosphere.bottomRadius,this.ellipsoid,s):s.setScalar(0)}onBeforeCompile(e,r){e.fragmentShader=Xm(e.fragmentShader,this.renderTargetCount)}onBeforeRender(e,r,i,n,s,a){this.copyCameraSettings(i)}get irradianceTexture(){return this.uniforms.irradiance_texture.value}set irradianceTexture(e){this.uniforms.irradiance_texture.value=e}get scatteringTexture(){return this.uniforms.scattering_texture.value}set scatteringTexture(e){this.uniforms.scattering_texture.value=e}get transmittanceTexture(){return this.uniforms.transmittance_texture.value}set transmittanceTexture(e){this.uniforms.transmittance_texture.value=e}get singleMieScatteringTexture(){return this.uniforms.single_mie_scattering_texture.value}set singleMieScatteringTexture(e){this.uniforms.single_mie_scattering_texture.value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.higher_order_scattering_texture.value}set higherOrderScatteringTexture(e){this.uniforms.higher_order_scattering_texture.value=e,this.hasHigherOrderScatteringTexture=e!=null}get worldToECEFMatrix(){return this.uniforms.worldToECEFMatrix.value}get sunDirection(){return this.uniforms.sunDirection.value}get sunAngularRadius(){return this.uniforms.ATMOSPHERE.value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.ATMOSPHERE.value.sun_angular_radius=e,this.uniforms.cosSunAngularRadius.value=Math.cos(e)}get renderTargetCount(){return this._renderTargetCount}set renderTargetCount(e){e!==this.renderTargetCount&&(this._renderTargetCount=e,this.needsUpdate=!0)}}qc([Ee("COMBINED_SCATTERING_TEXTURES")],tn.prototype,"combinedScatteringTextures");qc([Ee("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],tn.prototype,"hasHigherOrderScatteringTexture");var ut;(function(t){t.Sun="Sun",t.Moon="Moon",t.Mercury="Mercury",t.Venus="Venus",t.Earth="Earth",t.Mars="Mars",t.Jupiter="Jupiter",t.Saturn="Saturn",t.Uranus="Uranus",t.Neptune="Neptune",t.Pluto="Pluto",t.SSB="SSB",t.EMB="EMB",t.Star1="Star1",t.Star2="Star2",t.Star3="Star3",t.Star4="Star4",t.Star5="Star5",t.Star6="Star6",t.Star7="Star7",t.Star8="Star8"})(ut||(ut={}));ut.Star1,ut.Star2,ut.Star3,ut.Star4,ut.Star5,ut.Star6,ut.Star7,ut.Star8;var uo;(function(t){t[t.From2000=0]="From2000",t[t.Into2000=1]="Into2000"})(uo||(uo={}));var ho;(function(t){t[t.Pericenter=0]="Pericenter",t[t.Apocenter=1]="Apocenter"})(ho||(ho={}));var mo;(function(t){t.Penumbral="penumbral",t.Partial="partial",t.Annular="annular",t.Total="total"})(mo||(mo={}));var po;(function(t){t[t.Invalid=0]="Invalid",t[t.Ascending=1]="Ascending",t[t.Descending=-1]="Descending"})(po||(po={}));function Kc(t){return Math.sqrt(Math.max(t,0))}function Zm(t){return Math.max(t,0)}function Qm(t,e,r){const{bottomRadius:i}=t;return r<0&&e**2*(r**2-1)+i**2>=0}function Jm(t,e,r){const{topRadius:i}=t,n=e**2*(r**2-1)+i**2;return Zm(-e*r+Kc(n))}function Fi(t,e){return .5/e+t*(1-1/e)}const ep=new _,fo=new _,tp=new _,go=new WeakMap;function rp(t){t.image;let e=co(t.image.data)?t.image.data:co(t.userData.imageData)?t.userData.imageData:void 0;if(t.type===Qo&&e instanceof Uint16Array){const r=go.get(e.buffer);r==null?(e=new pt(e.buffer),go.set(e.buffer,e)):e=r}return e}function fi(t,e,r){const i=e*4;return r.set(t[i],t[i+1],t[i+2])}function Xc(t,e,r){const i=rp(t);if(i==null)return r.setScalar(0);t.image;const{width:n,height:s}=t.image,a=Oi(e.x,0,1)*(n-1),o=Oi(e.y,0,1)*(s-1),c=Math.floor(a),l=Math.floor(o),u=a-c,d=o-l,p=u,f=d,h=c%n,y=(h+1)%n,v=l%s,g=(v+1)%s,x=fi(i,v*n+h,ep),A=fi(i,v*n+y,fo),I=x.lerp(A,p),E=fi(i,g*n+h,fo),O=fi(i,g*n+y,tp),M=E.lerp(O,p);return r.copy(I.lerp(M,f))}function ip(t,e,r,i){const{topRadius:n,bottomRadius:s}=t,a=Math.sqrt(n**2-s**2),o=Kc(e**2-s**2),c=Jm(t,e,r),l=n-e,u=o+a,d=(c-l)/(u-l),p=o/a;return i.set(Fi(d,Zi),Fi(p,Qi))}const np=new _,Ln=new _,sp=new Ct;function vo(t,e,r,i=new ke,{ellipsoid:n=ht.WGS84,correctAltitude:s=!0}={},a=en.DEFAULT){const o=np.copy(e);if(s){const h=n.projectOnSurface(e,Ln);h!=null&&o.sub(n.getOsculatingSphereCenter(h,a.bottomRadius,Ln))}const c=Ln;let l=o.length(),u=o.dot(r);const{topRadius:d}=a,p=-u-Math.sqrt(u**2-l**2+d**2);if(p>0&&(l=d,u+=p),l>d)c.set(1,1,1);else{const h=u/l;if(Qm(a,l,h))c.setScalar(0);else{const y=ip(a,l,h,sp);Xc(t,y,c)}}const f=c.multiply(a.solarIrradiance).multiply(a.sunRadianceToRelativeLuminance);return i.setFromVector3(f)}function ap({topRadius:t,bottomRadius:e},r,i,n){const s=(r-e)/(t-e),a=i*.5+.5;return n.set(Fi(a,Ki),Fi(s,Xi))}const op=1/Math.sqrt(Math.PI),Fn=Math.sqrt(3)/(2*Math.sqrt(Math.PI)),cp=new _,Bn=new _,lp=new Ct,up=new Ul,dp={ellipsoid:ht.WGS84,correctAltitude:!0};class hp extends Jo{constructor(e,r=en.DEFAULT){super(),this.atmosphere=r,this.worldToECEFMatrix=new ee;const{irradianceTexture:i=null,ellipsoid:n,correctAltitude:s,sunDirection:a}={...dp,...e};this.irradianceTexture=i,this.ellipsoid=n,this.correctAltitude=s,this.sunDirection=(a==null?void 0:a.clone())??new _}update(){if(this.irradianceTexture==null)return;const e=this.worldToECEFMatrix,r=up.setFromMatrix4(e).transpose(),i=this.getWorldPosition(cp).applyMatrix4(e);if(this.correctAltitude){const u=this.ellipsoid.projectOnSurface(i,Bn);u!=null&&i.add(Ji(u,this.atmosphere.bottomRadius,this.ellipsoid,Bn))}const n=i.length(),s=i.dot(this.sunDirection)/n,a=ap(this.atmosphere,n,s,lp),o=Xc(this.irradianceTexture,a,Bn);o.multiply(this.atmosphere.skyRadianceToRelativeLuminance);const c=this.ellipsoid.getSurfaceNormal(i).applyMatrix3(r),l=this.sh.coefficients;l[0].copy(o).multiplyScalar(op),l[1].copy(o).multiplyScalar(Fn*c.y),l[2].copy(o).multiplyScalar(Fn*c.z),l[3].copy(o).multiplyScalar(Fn*c.x)}}const mp=`precision highp float;
precision highp sampler3D;

#define RECIPROCAL_PI 0.3183098861837907

#include "core/raySphereIntersection"

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform vec3 groundAlbedo;

#include "sky"

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

in vec2 vUv;
in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

void main() {
  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, vUv).r;
  #endif // HAS_SHADOW_LENGTH

  vec3 cameraPosition = vCameraPosition;
  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  #ifdef GROUND_ALBEDO

  float r = length(cameraPosition);
  float mu = dot(cameraPosition, rayDirection) / r;
  bool intersectsGround = RayIntersectsGround(ATMOSPHERE, r, mu);
  if (intersectsGround) {
    float distanceToGround = raySphereFirstIntersection(
      cameraPosition,
      rayDirection,
      ATMOSPHERE.bottom_radius
    );
    vec3 groundPosition = rayDirection * distanceToGround + cameraPosition;
    vec3 surfaceNormal = normalize(groundPosition);
    vec3 skyIrradiance;
    vec3 sunIrradiance = GetSunAndSkyIrradiance(
      cameraPosition,
      surfaceNormal,
      sunDirection,
      skyIrradiance
    );
    vec3 transmittance;
    vec3 inscatter = GetSkyRadianceToPoint(
      cameraPosition,
      ATMOSPHERE.bottom_radius * surfaceNormal,
      shadowLength,
      sunDirection,
      transmittance
    );
    vec3 radiance = groundAlbedo * RECIPROCAL_PI * (sunIrradiance + skyIrradiance);
    outputColor.rgb = radiance * transmittance + inscatter;
  } else {
    outputColor.rgb = getSkyRadiance(
      cameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
  }

  #else // GROUND_ALBEDO

  outputColor.rgb = getSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    moonDirection,
    moonAngularRadius,
    lunarRadianceScale,
    fragmentAngle
  );

  #endif // GROUND_ALBEDO

  outputColor.a = 1.0;

  #include <mrt_output>
}
`,pp=`precision highp float;
precision highp sampler3D;

uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;

layout(location = 0) in vec3 position;

out vec2 vUv;
out vec3 vCameraPosition;
out vec3 vRayDirection;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void main() {
  vUv = position.xy * 0.5 + 0.5;

  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`;var fp=Object.defineProperty,zs=(t,e,r,i)=>{for(var n=void 0,s=t.length-1,a;s>=0;s--)(a=t[s])&&(n=a(e,r,n)||n);return n&&fp(e,r,n),n};const gp={...ks,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0,groundAlbedo:new ke(0)};class rn extends tn{constructor(e){const{sun:r,moon:i,moonDirection:n,moonAngularRadius:s,lunarRadianceScale:a,ground:o,groundAlbedo:c,...l}={...gp,...e};super({name:"SkyMaterial",glslVersion:Gr,vertexShader:pp,fragmentShader:qi(mp,{core:{raySphereIntersection:$c},bruneton:{common:Hs,definitions:Us,runtime:Gs},sky:Yc}),...l,uniforms:{inverseProjectionMatrix:new H(new ee),inverseViewMatrix:new H(new ee),moonDirection:new H((n==null?void 0:n.clone())??new _),moonAngularRadius:new H(s),lunarRadianceScale:new H(a),groundAlbedo:new H(c.clone()),shadowLengthBuffer:new H(null),...l.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!1,depthTest:!0}),this.shadowLength=null,this.sun=r,this.moon=i,this.ground=o}onBeforeRender(e,r,i,n,s,a){super.onBeforeRender(e,r,i,n,s,a);const{uniforms:o,defines:c}=this;o.inverseProjectionMatrix.value.copy(i.projectionMatrixInverse),o.inverseViewMatrix.value.copy(i.matrixWorld);const l=c.PERSPECTIVE_CAMERA!=null,u=i.isPerspectiveCamera===!0;u!==l&&(u?c.PERSPECTIVE_CAMERA="1":delete c.PERSPECTIVE_CAMERA,this.needsUpdate=!0);const d=this.groundAlbedo,p=c.GROUND_ALBEDO!=null,f=d.r!==0||d.g!==0||d.b!==0;f!==p&&(f?this.defines.GROUND_ALBEDO="1":delete this.defines.GROUND_ALBEDO,this.needsUpdate=!0);const h=this.shadowLength,y=c.HAS_SHADOW_LENGTH!=null,v=h!=null;v!==y&&(v?c.HAS_SHADOW_LENGTH="1":(delete c.HAS_SHADOW_LENGTH,o.shadowLengthBuffer.value=null),this.needsUpdate=!0),v&&(o.shadowLengthBuffer.value=h.map)}get moonDirection(){return this.uniforms.moonDirection.value}get moonAngularRadius(){return this.uniforms.moonAngularRadius.value}set moonAngularRadius(e){this.uniforms.moonAngularRadius.value=e}get lunarRadianceScale(){return this.uniforms.lunarRadianceScale.value}set lunarRadianceScale(e){this.uniforms.lunarRadianceScale.value=e}get groundAlbedo(){return this.uniforms.groundAlbedo.value}}zs([Ee("SUN")],rn.prototype,"sun");zs([Ee("MOON")],rn.prototype,"moon");zs([Ee("GROUND")],rn.prototype,"ground");const vp=`precision highp float;
precision highp sampler3D;

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;

in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

in vec3 vColor;

void main() {
  #if !defined(PERSPECTIVE_CAMERA)
  outputColor = vec4(0.0);
  discard; // Rendering celestial objects without perspective doesn't make sense.
  #endif // !defined(PERSPECTIVE_CAMERA)

  #ifdef BACKGROUND
  vec3 rayDirection = normalize(vRayDirection);
  float r = length(vCameraPosition);
  float mu = dot(vCameraPosition, rayDirection) / r;

  if (RayIntersectsGround(ATMOSPHERE, r, mu)) {
    discard;
  }

  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    vCameraPosition,
    normalize(vRayDirection),
    0.0, // Shadow length
    sunDirection,
    transmittance
  );
  radiance += transmittance * vColor;
  outputColor = vec4(radiance, 1.0);
  #else // BACKGROUND
  outputColor = vec4(vColor, 1.0);
  #endif // BACKGROUND

  #include <mrt_output>
}
`,yp=`precision highp float;
precision highp sampler3D;

#define saturate(x) clamp(x, 0.0, 1.0)

uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 viewMatrix;
uniform mat4 matrixWorld;
uniform vec3 cameraPosition;
uniform float cameraFar;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float pointSize;
uniform vec2 magnitudeRange;
uniform float intensity;

layout(location = 0) in vec3 position;
layout(location = 1) in float magnitude;
layout(location = 2) in vec3 color;

out vec3 vCameraPosition;
out vec3 vRayDirection;
out vec3 vEllipsoidCenter;
out vec3 vColor;

void main() {
  // Magnitude is stored between 0 to 1 within the given range.
  float m = mix(magnitudeRange.x, magnitudeRange.y, magnitude);
  vec3 v = pow(vec3(10.0), -vec3(magnitudeRange, m) / 2.5);
  vColor = vec3(intensity * color);
  vColor *= saturate((v.z - v.y) / (v.x - v.y));

  #ifdef BACKGROUND
  vec3 worldDirection = normalize(matrixWorld * vec4(position, 1.0)).xyz;
  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(cameraPosition, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(worldDirection, 0.0)).xyz;
  gl_Position =
    projectionMatrix * viewMatrix * vec4(cameraPosition + worldDirection * cameraFar, 1.0);
  #else // BACKGROUND
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #endif // BACKGROUND

  gl_PointSize = pointSize;
}
`;var Sp=Object.defineProperty,Zc=(t,e,r,i)=>{for(var n=void 0,s=t.length-1,a;s>=0;s--)(a=t[s])&&(n=a(e,r,n)||n);return n&&Sp(e,r,n),n};const wp={...ks,pointSize:1,intensity:1,background:!0,ground:!0};class Qc extends tn{constructor(e){const{pointSize:r,intensity:i,background:n,ground:s,...a}={...wp,...e};super({name:"StarsMaterial",glslVersion:Gr,vertexShader:yp,fragmentShader:qi(vp,{bruneton:{common:Hs,definitions:Us,runtime:Gs}}),...a,uniforms:{projectionMatrix:new H(new ee),modelViewMatrix:new H(new ee),viewMatrix:new H(new ee),matrixWorld:new H(new ee),cameraFar:new H(0),pointSize:new H(0),magnitudeRange:new H(new Ct(-2,8)),intensity:new H(i),...a.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!0,depthTest:!0}),this.pointSize=r,this.background=n,this.ground=s}onBeforeRender(e,r,i,n,s,a){super.onBeforeRender(e,r,i,n,s,a);const o=this.uniforms;o.projectionMatrix.value.copy(i.projectionMatrix),o.modelViewMatrix.value.copy(i.modelViewMatrix),o.viewMatrix.value.copy(i.matrixWorldInverse),o.matrixWorld.value.copy(s.matrixWorld),o.cameraFar.value=i.far,o.pointSize.value=this.pointSize*e.getPixelRatio();const c=i.isPerspectiveCamera===!0;this.defines.PERSPECTIVE_CAMERA!=null!==c&&(c?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}get magnitudeRange(){return this.uniforms.magnitudeRange.value}get intensity(){return this.uniforms.intensity.value}set intensity(e){this.uniforms.intensity.value=e}}Zc([Ee("BACKGROUND")],Qc.prototype,"background");Zc([Ee("GROUND")],Qc.prototype,"ground");const yo=new ke("#fff2d8"),So=1e-8,Hn=3e4,wo=-1e3,To=1e7,Tp=5e6,_p=8e6,xp=new _,Vr=t=>Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z),_o=t=>!Number.isFinite(t.longitude)||Math.abs(t.longitude)>180?"longitude must be a finite value in degrees within [-180, 180]":!Number.isFinite(t.latitude)||Math.abs(t.latitude)>90?"latitude must be a finite value in degrees within [-90, 90]":!Number.isFinite(t.altitudeMeters)||t.altitudeMeters<wo||t.altitudeMeters>To?`altitudeMeters must be within [${wo}, ${To}]`:null,Ep=(t,e,r)=>{if(!Number.isFinite(t.getTime()))return"instant must be a valid Date";const i=_o(e);if(i)return`observer ${i}`;if(!r)return null;const n=_o(r.observer);return n?`sky reference observer ${n}`:Vr(r.scenePosition)?null:"sky reference scenePosition must contain finite metre coordinates"},Jc=t=>{if(!Vr(t.directionToSunECEF))return"sun direction contains a non-finite component";if(Math.abs(t.directionToSunECEF.length()-1)>1e-6)return"sun direction is not normalized";if(!t.ecefToSceneMatrix.elements.every(Number.isFinite))return"ECEF-to-scene matrix contains a non-finite component";const e=t.ecefToSceneMatrix.elements,r=[new _(e[0],e[4],e[8]),new _(e[1],e[5],e[9]),new _(e[2],e[6],e[10])];if(r.some(s=>Math.abs(s.length()-1)>1e-6)||Math.abs(r[0].dot(r[1]))>1e-6||Math.abs(r[0].dot(r[2]))>1e-6||Math.abs(r[1].dot(r[2]))>1e-6||Math.abs(e[3])>1e-12||Math.abs(e[7])>1e-12||Math.abs(e[11])>1e-12||Math.abs(e[12])>1e-12||Math.abs(e[13])>1e-12||Math.abs(e[14])>1e-12||Math.abs(e[15]-1)>1e-12)return"ECEF-to-scene matrix is not an affine orthonormal rotation";const i=t.ecefToSceneMatrix.determinant();if(!Number.isFinite(i)||Math.abs(i-1)>1e-6)return"ECEF-to-scene matrix is not a proper orthonormal rotation";if(!Vr(t.ellipsoidCenterECEF))return"ellipsoid center contains a non-finite component";const n=t.ellipsoidCenterECEF.length();return n<Tp||n>_p?"ellipsoid center is outside the plausible WGS84 distance range":null},Rp=t=>{var r;const e=Jc(t.skyFrame);return e||(Vr(t.directionToSun)?Math.abs(t.directionToSun.length()-1)>1e-6?"scene sun direction is not normalized":![t.color.r,t.color.g,t.color.b].every(Number.isFinite)||![t.radiance.r,t.radiance.g,t.radiance.b].every(Number.isFinite)||!Number.isFinite(t.relativeIntensity)||t.relativeIntensity<0||t.relativeIntensity>1||!Number.isFinite(t.azimuthDegrees)||!Number.isFinite(t.elevationDegrees)?"sunlight color, intensity, or angles contain invalid values":(r=t.skyIrradianceCoefficients)!=null&&r.some(i=>!Vr(i))?"sky irradiance contains a non-finite coefficient":null:"scene sun direction contains a non-finite component")},Un={useTransmittanceLut:!0,useIrradianceLut:!0},bp=({east:t,north:e,up:r})=>new ee().set(t.x,t.y,t.z,0,r.x,r.y,r.z,0,-e.x,-e.y,-e.z,0,0,0,0,1);function Ws({longitude:t,latitude:e,altitudeMeters:r}){const i=new xc(ms(t),ms(e),r).toECEF(),n=new _,s=new _,a=new _;return ht.WGS84.getEastNorthUpVectors(i,n,s,a),{observerECEF:i,east:n,north:s,up:a}}const el=(t,{east:e,north:r,up:i},n)=>n.set(t.dot(e),t.dot(i),-t.dot(r)).normalize(),tl=(t,e,r)=>{const i=r?Ws(r.observer):e,n=bp(i);r!=null&&r.sceneFromLocal&&n.premultiply(r.sceneFromLocal);const s=n.clone().invert(),a=((r==null?void 0:r.scenePosition)??new _).clone().applyMatrix4(s).sub(i.observerECEF);return{directionToSunECEF:t.clone(),ecefToSceneMatrix:n,ellipsoidCenterECEF:a}},Ap=(t,e,{observerECEF:r,east:i,north:n,up:s})=>t!=null&&t.irradianceTexture?(t.worldToECEFMatrix.makeBasis(i,s,xp.copy(n).negate()).setPosition(r),t.sunDirection.copy(e),t.position.set(0,0,0),t.updateMatrixWorld(!0),t.update(),t.sh.coefficients.map(a=>a.clone())):null,rl=t=>{const e=va(Math.asin(Ke(t.y,-1,1)));return{azimuthDegrees:(va(Math.atan2(t.x,-t.z))+360)%360,elevationDegrees:e}},Mp=(t,e)=>{const r=Ws(e.observer),i=el(t.skyFrame.directionToSunECEF,r,new _);return e.sceneFromLocal&&i.transformDirection(e.sceneFromLocal),{...t,directionToSun:i,...rl(i),skyFrame:tl(t.skyFrame.directionToSunECEF,r,e)}},Cp=(t,e,r,i=null,n)=>{const s=Ws(e),{observerECEF:a,up:o}=s,c=new _(...zl(t)),l=el(c,s,new _);n!=null&&n.sceneFromLocal&&l.transformDirection(n.sceneFromLocal);const u=tl(c,s,n),d=Ap(i,c,s),{azimuthDegrees:p,elevationDegrees:f}=rl(l);if(!r){const A=Math.sqrt(Ke(l.y,0,1));return{directionToSun:l,color:yo.clone(),relativeIntensity:A,radiance:yo.clone().multiplyScalar(A),atmosphericTransmittanceReady:!1,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:p,elevationDegrees:f,skyFrame:u}}const h=vo(r,a,c,new ke,{ellipsoid:ht.WGS84,correctAltitude:!0}),y=vo(r,a,o,new ke,{ellipsoid:ht.WGS84,correctAltitude:!0}),v=Math.max(h.r,h.g,h.b,0),g=Math.max(y.r,y.g,y.b,So),x=v>So?h.clone().multiplyScalar(1/v):new ke(0,0,0);return{directionToSun:l,color:x,relativeIntensity:Ke(v/g,0,1),radiance:h,atmosphericTransmittanceReady:!0,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:p,elevationDegrees:f,skyFrame:u}};class Ip{transmittanceTexture=null;irradianceTexture=null;scatteringTexture=null;skyLightProbe=new hp({ellipsoid:ht.WGS84,correctAltitude:!0});transmittanceLoading=!1;irradianceLoading=!1;scatteringLoading=!1;transmittanceRetryAt=0;irradianceRetryAt=0;scatteringRetryAt=0;disposed=!1;get ready(){return this.transmittanceTexture!==null&&this.irradianceTexture!==null}get skyReady(){return this.skyTextures!==null}get skyTextures(){return!this.transmittanceTexture||!this.irradianceTexture||!this.scatteringTexture?null:{transmittanceTexture:this.transmittanceTexture,irradianceTexture:this.irradianceTexture,scatteringTexture:this.scatteringTexture}}get isSkyLoading(){return this.transmittanceLoading||this.irradianceLoading||this.scatteringLoading}isLoadingFor(e=Un){return e.useTransmittanceLut&&this.transmittanceLoading||e.useIrradianceLut&&this.irradianceLoading}ensure(e,r=Un){if(this.disposed)return;const i=()=>{this.isLoadingFor(r)||e()};r.useTransmittanceLut&&this.ensureTransmittance(i),r.useIrradianceLut&&this.ensureIrradiance(i)}ensureSky(e){if(this.disposed||this.skyReady)return;let r=!1;const i=()=>{!r&&!this.isSkyLoading&&(r=!0,e())};this.ensureTransmittance(i),this.ensureIrradiance(i),this.ensureScattering(i)}ensureTransmittance(e){this.transmittanceTexture||this.transmittanceLoading||Date.now()<this.transmittanceRetryAt||(this.transmittanceLoading=!0,new Nn(Ri,Pn,{width:Zi,height:Qi}).load(`${On}/transmittance.bin`,r=>{if(this.transmittanceLoading=!1,this.disposed){r.dispose();return}this.transmittanceRetryAt=0,this.transmittanceTexture=r,e()},void 0,r=>{this.transmittanceLoading=!1,this.disposed||(this.transmittanceRetryAt=Date.now()+Hn,console.error("[SHADOW] Takram transmittance LUT failed",r),e())}))}ensureIrradiance(e){this.irradianceTexture||this.irradianceLoading||Date.now()<this.irradianceRetryAt||(this.irradianceLoading=!0,new Nn(Ri,Pn,{width:Ki,height:Xi}).load(`${On}/irradiance.bin`,r=>{if(this.irradianceLoading=!1,this.disposed){r.dispose();return}this.irradianceRetryAt=0,this.irradianceTexture=r,this.skyLightProbe.irradianceTexture=r,e()},void 0,r=>{this.irradianceLoading=!1,this.disposed||(this.irradianceRetryAt=Date.now()+Hn,console.error("[SHADOW] Takram irradiance LUT failed",r),e())}))}ensureScattering(e){this.scatteringTexture||this.scatteringLoading||Date.now()<this.scatteringRetryAt||(this.scatteringLoading=!0,new Nn(kl,Pn,{width:Om,height:Lm,depth:Fm}).load(`${On}/scattering.bin`,r=>{if(this.scatteringLoading=!1,this.disposed){r.dispose();return}this.scatteringRetryAt=0,this.scatteringTexture=r,e()},void 0,r=>{this.scatteringLoading=!1,this.disposed||(this.scatteringRetryAt=Date.now()+Hn,console.error("[SHADOW] Takram scattering LUT failed",r),e())}))}evaluate(e,r,i=Un,n){return Cp(e,r,i.useTransmittanceLut?this.transmittanceTexture:null,i.useIrradianceLut?this.skyLightProbe:null,n)}dispose(){var e,r,i;this.disposed||(this.disposed=!0,this.transmittanceLoading=!1,this.irradianceLoading=!1,this.scatteringLoading=!1,this.transmittanceRetryAt=0,this.irradianceRetryAt=0,this.scatteringRetryAt=0,(e=this.transmittanceTexture)==null||e.dispose(),(r=this.irradianceTexture)==null||r.dispose(),(i=this.scatteringTexture)==null||i.dispose(),this.transmittanceTexture=null,this.irradianceTexture=null,this.scatteringTexture=null,this.skyLightProbe.irradianceTexture=null,this.skyLightProbe.sh.zero())}}const Dp="shadow-simulation-atmospheric-sky",Zr=2,Np=-100,Ti="carmaOutputToSrgb",Gn="carmaDisplayExposure",Pp=new _,Op=new _;class Lp extends rn{observerScenePosition=new _;hasObserverScenePosition=!1;viewCamera=null;copyCameraSettings(e){if(super.copyCameraSettings(e),!this.hasObserverScenePosition)return;const r=this.uniforms;if(r.cameraPosition.value.copy(this.observerScenePosition),!this.correctAltitude)return;const i=Pp.copy(this.observerScenePosition).applyMatrix4(r.worldToECEFMatrix.value);Ji(i,this.atmosphere.bottomRadius,this.ellipsoid,r.altitudeCorrection.value)}onBeforeRender(e,r,i,n,s,a){super.onBeforeRender(e,r,this.viewCamera??i,n,s,a)}}const Fp=t=>{t.uniforms.toneMappingExposure=new H(1),t.uniforms[Ti]=new H(!1),t.uniforms[Gn]=new H(Zr),t.fragmentShader=t.fragmentShader.replace("precision highp sampler3D;",`precision highp sampler3D;

uniform bool ${Ti};
uniform float ${Gn};
#include <tonemapping_pars_fragment>

vec4 carmaLinearToSrgb(vec4 value) {
  return vec4(
    mix(
      pow(value.rgb, vec3(0.41666)) * 1.055 - vec3(0.055),
      value.rgb * 12.92,
      vec3(lessThanEqual(value.rgb, vec3(0.0031308)))
    ),
    value.a
  );
}`).replace("vec3 rayDirection = normalize(vRayDirection);",`vec3 rayDirection = normalize(vRayDirection);

  // The actual ground is rendered by streamed Three geometry. Do not let the
  // atmosphere shader add a second ellipsoid/zero-ground backdrop below it.
  // Rays that would hit that synthetic ground sample the tangent atmosphere
  // instead, so missing terrain reveals sky rather than a dark plane.
  if (RayIntersectsGround(
    ATMOSPHERE,
    length(cameraPosition),
    dot(cameraPosition, rayDirection) / length(cameraPosition)
  )) {
    vec3 localUp = normalize(cameraPosition);
    float radius = max(length(cameraPosition), ATMOSPHERE.bottom_radius);
    float tangentMu = -sqrt(max(
      0.0,
      1.0 - ATMOSPHERE.bottom_radius * ATMOSPHERE.bottom_radius / (radius * radius)
    )) + 1e-5;
    vec3 tangent = rayDirection - localUp * dot(rayDirection, localUp);
    if (dot(tangent, tangent) < 1e-8) {
      tangent = normalize(cross(localUp, vec3(1.0, 0.0, 0.0)));
      if (dot(tangent, tangent) < 1e-8) {
        tangent = normalize(cross(localUp, vec3(0.0, 0.0, 1.0)));
      }
    } else {
      tangent = normalize(tangent);
    }
    rayDirection = normalize(
      tangent * sqrt(max(0.0, 1.0 - tangentMu * tangentMu)) +
      localUp * tangentMu
    );
  }`).replace("outputColor.a = 1.0;",`outputColor.rgb *= ${Gn};
  outputColor.a = 1.0;
  if (${Ti}) {
    // SkyMaterial is raw GLSL: match terrain's AgX on the display target.
    // Offscreen samples stay linear HDR until the shared final composite.
    outputColor.rgb = AgXToneMapping(outputColor.rgb);
    outputColor = carmaLinearToSrgb(outputColor);
  }`)},Bp=t=>{const e=new Lp({groundAlbedo:t,moon:!1,side:ec,sun:!0});Fp(e),e.depthTest=!1,e.depthWrite=!1;const r=new Zo;r.setAttribute("position",new Wl([-1,-1,0,3,-1,0,-1,3,0],3));const i=new jr(r,e);return i.name=Dp,i.visible=!1,i.frustumCulled=!1,i.renderOrder=Np,i.castShadow=!1,i.receiveShadow=!1,i.onBeforeRender=n=>{e.uniforms.toneMappingExposure.value=n.toneMappingExposure,e.uniforms[Ti].value=n.getRenderTarget()===null},{mesh:i,update(n,s){return s?Jc(n)?!1:(i.visible=!0,e.irradianceTexture=s.irradianceTexture,e.scatteringTexture=s.scatteringTexture,e.transmittanceTexture=s.transmittanceTexture,e.sunDirection.copy(n.directionToSunECEF),e.worldToECEFMatrix.copy(n.ecefToSceneMatrix).invert().setPosition(Op.copy(n.ellipsoidCenterECEF).negate()),!0):(i.visible=!1,!1)},updateViewCamera(n){e.viewCamera=n},updateObserverScenePosition(n){e.observerScenePosition.copy(n),e.hasObserverScenePosition=!0},updateGroundAlbedo(n){e.groundAlbedo.copy(n)},dispose(){r.dispose(),e.dispose()}}},Hp=(t,e,r,i)=>{if(!t)return e;const n=i+t.guardMetersX,s=i+t.guardMetersY,a=p=>r.left-n>=p.left&&r.right+n<=p.right&&r.bottom-s>=p.bottom&&r.top+s<=p.top;if(a(t))return t;const o=t.right-t.left,c=t.top-t.bottom,l=Math.round((r.left+r.right)/2/t.metersPerTexelX)*t.metersPerTexelX,u=Math.round((r.bottom+r.top)/2/t.metersPerTexelY)*t.metersPerTexelY,d={...t,left:l-o/2,right:l+o/2,bottom:u-c/2,top:u+c/2};return a(d)?d:e},Up=t=>{const e=t.receiverTexelMeters!==void 0&&Number.isFinite(t.receiverTexelMeters)&&t.receiverTexelMeters>0?t.receiverTexelMeters:t.metersPerTexel,r=Ke(e*1.2/Math.max(.2,t.elevationSine),.05,8),i=Math.max(t.depthRangeMeters,1),n=-Ke(e*4/i,Number.EPSILON,.01),s=t.maxReceiverBiasMeters!==void 0&&Number.isFinite(t.maxReceiverBiasMeters)?Math.max(0,t.maxReceiverBiasMeters):1/0,a=t.receiverBiasMeters!==void 0&&Number.isFinite(t.receiverBiasMeters)?Math.max(0,t.receiverBiasMeters):void 0;return{bias:Math.max(a===void 0?n:-a/i,-s/i),normalBias:Math.min(a??r,s)}},Gp=(t,e)=>{const r=t.shadow,i=r.camera,n=r.updateMatrices,s=i.matrixAutoUpdate,a=i.matrixWorldAutoUpdate,o=new ee,c=new ee,l=new ee,u=new ee,d=new _,p=new _(0,1,0);return r.updateMatrices=function(f){i.matrixAutoUpdate=s,i.matrixWorldAutoUpdate=a,n.call(this,f);const h=t.parent;f!==t||!h||!e()||(h.updateWorldMatrix(!0,!1),u.copy(h.matrixWorld).invert(),t.target.getWorldPosition(d).applyMatrix4(u),c.lookAt(t.position,d,p).setPosition(t.position),o.copy(i.matrixWorld),i.matrixWorld.multiplyMatrices(h.matrixWorld,c),i.matrix.copy(i.matrixWorld),i.matrixWorldInverse.copy(i.matrixWorld).invert(),i.position.setFromMatrixPosition(i.matrixWorld),i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,r.matrix.multiply(o).multiply(i.matrixWorldInverse),l.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),r.getFrustum().setFromProjectionMatrix(l,i.coordinateSystem,i.reversedDepth))},()=>{r.updateMatrices=n,i.matrixAutoUpdate=s,i.matrixWorldAutoUpdate=a}},kp=2048,il=8192,xo=2,Eo=50,zp=1e4,Wp=.04,kn=25,Vp=.05,jp=300,$p=new _(0,1,0),Ro=(t,e,r=new ee)=>r.lookAt(t,e,$p).setPosition(t).invert(),Yp=(t,e)=>{if(t.length===0)return null;const r=t.map(h=>h.clone().applyMatrix4(e)),i=Math.min(...r.map(({x:h})=>h)),n=Math.max(...r.map(({x:h})=>h)),s=Math.min(...r.map(({y:h})=>h)),a=Math.max(...r.map(({y:h})=>h)),o=r.map(({z:h})=>-h),c=Math.max(0,Math.min(...o)),l=Math.max(c+.01,Math.max(...o)),u=(i+n)/2,d=(s+a)/2,p=Math.max((n-i)/2,xo/2),f=Math.max((a-s)/2,xo/2);return{left:u-p,right:u+p,bottom:d-f,top:d+f,near:c,far:l}},qp=(t,e=il)=>t>=16?e:Math.min(e,kp*Math.sqrt(t));class nl{constructor(e){this.host=e,this.lights=Array.from({length:1},()=>{const r=new Vl(16777215,0);return r.name="shadow-simulation-sun",r.visible=!1,r.castShadow=!1,r.shadow.camera.name="shadow-simulation-shadow-camera",r.shadow.autoUpdate=!1,r.shadow.radius=0,r.shadow.bias=0,r.shadow.normalBias=Vp,e.add(r,r.target),this.restoreShadowCameras.push(Gp(r,()=>this.mountedShadowCamera)),r})}lights;softSun=!1;lastSoftFit=null;maxShadowMapSize=il;mapAllocation=null;disposed=!1;mountedShadowCamera=!1;restoreShadowCameras=[];retainedRaster=null;setMaxShadowMapSize(e){if(!Number.isFinite(e)||e<=0)return;const r=Math.max(256,Math.floor(e));this.disposed||this.maxShadowMapSize===r||(this.maxShadowMapSize=r)}setSoftSun(e){this.disposed||this.softSun===e||(e||this.restoreSunDiscCenter(),this.softSun=e,e||(this.lastSoftFit=null))}applySunDiscSample(e,r,i=!0){if(this.disposed)return;const n=this.lastSoftFit;if(!n)return;const s=Math.max(1,Math.floor(r)),a=(Math.floor(e)%s+s)%s,{angularRadius:o,tangentA:c,tangentB:l}=Vu(a,s),u=n.tangentA.clone().multiplyScalar(c).addScaledVector(n.tangentB,l).normalize(),d=n.directionToSun.clone().multiplyScalar(Math.cos(o)).addScaledVector(u,Math.sin(o)).normalize(),p=this.lights[0],[f,h]=i&&s>1?ju(a):[0,0],y=p.shadow.camera,v=n.rasterBounds,g=f*(v.right-v.left)/p.shadow.mapSize.x,x=h*(v.top-v.bottom)/p.shadow.mapSize.y;y.left=v.left+g,y.right=v.right+g,y.bottom=v.bottom+x,y.top=v.top+x,y.updateProjectionMatrix(),p.position.copy(d).multiplyScalar(n.lightDistance).add(n.anchorPosition),p.updateMatrixWorld(!0),p.target.updateMatrixWorld(!0),p.shadow.updateMatrices(p),p.shadow.needsUpdate=!0}restoreSunDiscCenter(){if(this.disposed||!this.lastSoftFit)return;const e=this.lastSoftFit,r=this.lights[0],i=r.shadow.camera;i.left=e.rasterBounds.left,i.right=e.rasterBounds.right,i.bottom=e.rasterBounds.bottom,i.top=e.rasterBounds.top,i.updateProjectionMatrix(),r.position.copy(e.directionToSun).multiplyScalar(e.lightDistance).add(e.anchorPosition),r.updateMatrixWorld(!0),r.target.updateMatrixWorld(!0),r.shadow.updateMatrices(r),r.shadow.needsUpdate=!0}invalidate(){this.lights[0].shadow.needsUpdate=!0}update({receiverWorldPoints:e,receiverAnchorWorldPosition:r,minimumElevationMeters:i,maximumElevationMeters:n,directionToSun:s,color:a,intensity:o,shadowIntensity:c,quality:l,groundTexelFit:u=!0,stabilizeMapSize:d=!1,mapTexelBudget:p,casterMapTexelBudget:f,groundTexelTargetMeters:h,maxReceiverBiasMeters:y,receiverBiasMeters:v,receiverTexelMeters:g,rasterKey:x,mountedShadowCamera:A=!1}){var It,De;if(this.disposed)return null;if(this.mountedShadowCamera=A,e.length===0){for(const Ne of this.lights)Ne.visible=!1,Ne.castShadow=!1,Ne.intensity=0,Ne.shadow.needsUpdate=!1;return null}const I=s.clone().normalize(),E=Math.max(0,n-i),O=Math.max(Wp,I.y),M=Ke((E+jp)/O+Eo,Eo,zp),C=M+E+kn,D=qp(l,this.maxShadowMapSize),L=Aa(p,Math.floor(D)**2,this.maxShadowMapSize),$=Math.floor(Math.sqrt(L)),Y=new ke(a),F=r.clone(),oe=e.reduce((Ne,lr)=>Math.max(Ne,lr.distanceTo(r)),0),P=oe+C,V=this.lights[0];V.position.copy(I).multiplyScalar(P).add(F),V.target.position.copy(F),V.updateMatrixWorld(!0),V.target.updateMatrixWorld(!0),V.shadow.updateMatrices(V);const X=Yp(e,Ro(V.position,V.target.position));if(!X)return null;const K=zu(oe,I.y,this.softSun?Wr:0),de=this.softSun?Math.max(Math.tan(Wr)*P,K.planarMeters):0,te={maxMapSize:this.maxShadowMapSize,elevationSine:I.y,sunDiscGuardMeters:de,groundTexelFit:u,groundTexelTargetMeters:h},Se=Ma(X,{...te,mapSize:$,mapTexelBudget:L,mapDimensions:d&&((It=this.mapAllocation)==null?void 0:It.texelBudget)===L&&this.mapAllocation.maxMapSize===this.maxShadowMapSize&&this.mapAllocation.groundTexelFit===u?this.mapAllocation:void 0}),B=JSON.stringify([x,L,this.maxShadowMapSize,u,h,this.softSun]),Z=this.retainedRaster,N=x!==void 0&&(Z==null?void 0:Z.key)===B&&Z.anchor.distanceToSquared(F)<1e-18&&Z.direction.distanceToSquared(I)<1e-18,G=Hp(N?Z.fit:void 0,Se,X,de);this.retainedRaster=x===void 0?null:{key:B,anchor:F.clone(),direction:I.clone(),fit:G};const me=Aa(f,L,this.maxShadowMapSize),Ce=f===void 0?G:Ma(X,{...te,mapSize:Math.floor(Math.sqrt(me)),mapTexelBudget:me});this.mapAllocation={width:G.mapWidth,height:G.mapHeight,texelBudget:L,maxMapSize:this.maxShadowMapSize,groundTexelFit:u};const ce=Math.max(G.metersPerTexelX,G.metersPerTexelY),Ie=Math.max(G.guardMetersX,G.guardMetersY),ge={left:G.left,right:G.right,bottom:G.bottom,top:G.top,near:Math.max(.01,X.near-K.depthMeters-M-E-kn),far:Math.max(1,X.far+K.depthMeters+E+kn)};ge.far=Math.max(ge.near+1,ge.far);const k=new _;Math.abs(I.y)>.99?k.set(1,0,0):k.crossVectors(new _(0,1,0),I).normalize();const ze=new _().crossVectors(I,k),ne=this.lights[0];ne.visible=!0,ne.castShadow=!0,ne.intensity=o,ne.color.copy(Y),ne.shadow.intensity=Ke(c,0,1),ne.shadow.needsUpdate=!0,(ne.shadow.mapSize.x!==G.mapWidth||ne.shadow.mapSize.y!==G.mapHeight)&&((De=ne.shadow.map)==null||De.dispose(),ne.shadow.map=null,ne.shadow.mapSize.set(G.mapWidth,G.mapHeight)),ne.position.copy(I).multiplyScalar(P).add(F),ne.target.position.copy(F);const w=Up({metersPerTexel:ce,receiverTexelMeters:g,elevationSine:I.y,depthRangeMeters:ge.far-ge.near,maxReceiverBiasMeters:y,receiverBiasMeters:v});ne.shadow.bias=w.bias,ne.shadow.normalBias=w.normalBias;const ft=ne.shadow.camera;ft.left=ge.left,ft.right=ge.right,ft.bottom=ge.bottom,ft.top=ge.top,ft.near=ge.near,ft.far=ge.far,ft.updateProjectionMatrix(),ne.updateMatrixWorld(!0),ne.target.updateMatrixWorld(!0),ne.shadow.updateMatrices(ne),this.lastSoftFit=this.softSun?{directionToSun:I.clone(),tangentA:k,tangentB:ze,anchorPosition:F.clone(),lightDistance:P,rasterBounds:ge}:null;const je=V.shadow.camera;return{sampleCount:1,totalShadowTexels:G.mapWidth*G.mapHeight,mapTexelBudget:h===void 0?L:void 0,casterReachMeters:M,casterMetersPerTexel:[Ce.metersPerTexelX,Ce.metersPerTexelY],camera:{receiverPointCount:e.length,receiverLeftMeters:X.left,receiverRightMeters:X.right,receiverBottomMeters:X.bottom,receiverTopMeters:X.top,leftMeters:je.left,rightMeters:je.right,bottomMeters:je.bottom,topMeters:je.top,nearMeters:je.near,farMeters:je.far,shadowMapWidth:G.mapWidth,shadowMapHeight:G.mapHeight,viewMatrixElements:[...Ro(V.position,V.target.position).elements],projectionMatrixElements:[...je.projectionMatrix.elements],guardMeters:Ie,metersPerTexel:ce,metersPerTexelX:G.metersPerTexelX,metersPerTexelY:G.metersPerTexelY,groundTexelWidthMeters:G.groundTexelWidthMeters,groundTexelHeightMeters:G.groundTexelHeightMeters,groundTexelFitLimited:G.groundTexelFitLimited,groundTexelFit:u,groundTexelTargetMeters:h}}}dispose(){var e;if(!this.disposed){this.disposed=!0;for(const r of this.restoreShadowCameras)r();for(const r of this.lights)(e=r.shadow.map)==null||e.dispose(),this.host.remove(r.target,r)}}}const At=t=>{var e;(e=t.depthTexture)==null||e.dispose(),t.dispose()},Ft=(t,e)=>t*e*8;class Kp{entries=new Map;retainedBytes=0;capacityBytes=0;activeVariantIds=null;hits=0;misses=0;get bytes(){return this.retainedBytes}get count(){return this.entries.size}get availableBytes(){return Math.max(0,this.capacityBytes-this.retainedBytes)}has(e){return this.entries.has(e)}setActiveVariants(e){this.activeVariantIds=e}setBudget(e,r){this.capacityBytes=Math.max(0,e-r),this.evictInactive(0);for(const i of this.entries.keys()){if(this.retainedBytes<=this.capacityBytes)break;this.remove(i)}}get(e){const r=this.entries.get(e);return r?this.hits+=1:this.misses+=1,r==null?void 0:r.target}admit(e,r,i,n=r,s={}){var o;if(this.entries.has(e))return!1;const a=Ft(i.width,i.height);return a>this.capacityBytes||(s.evictInactive!==!1&&((o=this.activeVariantIds)!=null&&o.has(n))&&this.evictInactive(a),this.retainedBytes+a>this.capacityBytes)?!1:(this.entries.set(e,{pageId:r,variantId:n,target:i,bytes:a}),this.retainedBytes+=a,!0)}invalidate(e){for(const[r,i]of this.entries)i.pageId===e&&this.remove(r)}clear(){for(const e of this.entries.keys())this.remove(e)}evictInactive(e){if(this.activeVariantIds)for(const[r,i]of this.entries){if(this.retainedBytes+e<=this.capacityBytes)break;this.activeVariantIds.has(i.variantId)||this.remove(r)}}remove(e){const r=this.entries.get(e);r&&(this.entries.delete(e),this.retainedBytes-=r.bytes,At(r.target))}}const Xp=16,zn=4;class Zp{constructor(e,r,i,n=4096,s=e){if(this.scene=e,this.renderer=r,this.memoryBudgetBytes=i,this.host=s,!Number.isFinite(i)||!(i>=Ft(64,64)))throw new RangeError("Shadow page budget must fit at least one 64-square page");if(!Number.isFinite(n)||n<64)throw new RangeError("Maximum shadow page size must be finite and at least 64");if(r.shadowMap.type!==gn)throw new Error("Tiled shadow reference requires the shared PCF shadow path");this.maxMapSize=Math.max(64,2**Math.floor(Math.log2(Math.min(n,r.capabilities.maxTextureSize,Math.sqrt(i/8)))))}pages=new Map;activePageIds=new Set;activeSamples=1;prewarmPageIds=new Set;prewarmSamples=1;prewarmRevision=0;prewarmSink=null;prewarmCamera=new jl([]);cache=new Kp;scratchBytes=0;depthRenders=0;colorPasses=0;disposed=!1;streamedTarget=null;maxMapSize;setView(e,r,i,n,s,a){if(this.disposed)return;if(this.clearPrewarmView(),![s.directionToSun.x,s.directionToSun.y,s.directionToSun.z].every(Number.isFinite)||s.directionToSun.lengthSq()===0||s.directionToSun.y<=0)throw new RangeError("Tiled shadow reference requires a finite sun direction above the horizon");const o=gd(e,r,i,n);this.activePageIds=new Set(o.map(({id:l})=>l));for(const l of o)this.configurePage(l,s,a);const c=Math.max(32,this.activePageIds.size*2);for(const[l,u]of this.pages){if(this.pages.size<=c)break;this.activePageIds.has(l)||(this.cache.invalidate(l),u.controller.dispose(),this.pages.delete(l))}this.updateActiveVariants(),this.scratchBytes=Math.max(0,...Array.from(this.activePageIds,l=>{const u=this.pages.get(l);return Ft(u.width,u.height)})),this.streamedTarget&&Ft(this.streamedTarget.width,this.streamedTarget.height)>this.scratchBytes&&(At(this.streamedTarget),this.streamedTarget=null),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes)}updatePresentation(e){if(this.disposed)return;e.updateMatrixWorld(!0);const r=new ee().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i=new $r().setFromProjectionMatrix(r),n=new Set;for(const[s,a]of this.pages)i.intersectsBox(a.receiverBounds)&&(a.screenBounds.copy(yc(a.receiverBounds,r)),n.add(s));this.activePageIds=n,this.updateActiveVariants()}get reservedBytes(){return this.scratchBytes+(this.prewarmSink?zn:0)}setPrewarmView(e,r,i,n,s,a){if(this.clearPrewarmView(),this.disposed)return;if(!Number.isSafeInteger(a)||a<1||a>4096||!(n>0&&Number.isFinite(n))||![i.x,i.y].every(l=>l>0&&Number.isFinite(l))||!s.directionToSun.toArray().every(Number.isFinite)||s.directionToSun.y<=0)throw new RangeError("Invalid shadow prewarm view");const o=new ee().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),c=new Set;for(const{id:l,bounds:u}of e){if(c.has(l)||u.isEmpty()||![...u.min.toArray(),...u.max.toArray()].every(Number.isFinite))throw new RangeError("Prewarm cells require unique IDs and finite bounds");c.add(l)}this.prewarmSamples=a;for(const l of e){if(this.prewarmPageIds.size>=Xp)break;this.activePageIds.has(l.id)||!this.pages.has(l.id)&&this.pages.size>=Math.max(32,this.activePageIds.size*2)||(this.configurePage({...l,screenBounds:new ae,groundTexelTargetMeters:Math.max(1e-9,2*n/Sc(l.bounds,o,i))},s),this.prewarmPageIds.add(l.id))}}clearPrewarmView(){this.prewarmPageIds.clear(),this.prewarmRevision+=1}get prewarmPages(){const e=[...this.prewarmPageIds].map(i=>{const n=this.pages.get(i),s=this.countPrewarmSamples(i,n);return{id:i,receiverBounds:n.receiverBounds.clone(),casterBounds:n.casterBounds.clone(),width:n.width,height:n.height,samples:this.prewarmSamples,cachedSamples:s,sampleBudget:s,limited:n.limited,canPrewarm:!1}});let r=this.cache.availableBytes-(this.prewarmSink?0:zn);for(;r>0;){const i=e.filter(n=>n.sampleBudget<n.samples&&Ft(n.width,n.height)<=r).sort((n,s)=>n.sampleBudget-s.sampleBudget);if(i.length===0)break;for(const n of i){const s=Ft(n.width,n.height);s>r||(n.sampleBudget+=1,r-=s)}}return e.map(i=>({...i,canPrewarm:i.sampleBudget>i.cachedSamples}))}canPrewarm(e){return!this.disposed&&this.prewarmPages.some(r=>r.id===e&&r.canPrewarm)}countPrewarmSamples(e,r){const i=JSON.stringify([e,r.projectionKey,this.prewarmSamples]);let n=0;for(let s=0;s<this.prewarmSamples;s+=1)this.cache.has(JSON.stringify([i,s]))&&(n+=1);return n}prewarmNext(e,r,i={}){var y,v;const n=this.pages.get(r),s=!this.disposed&&this.prewarmPageIds.has(r)&&!!n,a=(g,x=!1)=>{var I;const A=s?this.countPrewarmSamples(r,n):0;return{pageId:r,rendered:g,cachedSamples:A,totalSamples:s?this.prewarmSamples:0,complete:s&&A===this.prewarmSamples,budgetLimited:x,aborted:((I=i.signal)==null?void 0:I.aborted)===!0}};if(!s||(y=i.signal)!=null&&y.aborted)return a(0);const o=this.prewarmRevision,c=n.contentRevision;if(this.renderer.shadowMap.type!==gn)throw new Error("Shadow prewarm requires the shared PCF shadow path");const l=JSON.stringify([r,n.projectionKey,this.prewarmSamples]);let u=0;for(;u<this.prewarmSamples&&this.cache.has(JSON.stringify([l,u]));)u+=1;if(u===this.prewarmSamples)return a(0);if(!this.canPrewarm(r)||Ft(n.width,n.height)+(this.prewarmSink?0:zn)>this.cache.availableBytes)return a(0,!0);this.prewarmSink||(this.prewarmSink=new qe(1,1,{depthBuffer:!1}),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes));const p=n.controller.lights[0];this.prewarmSamples===1?n.controller.restoreSunDiscCenter():n.controller.applySunDiscSample(u,this.prewarmSamples),p.shadow.map=null,p.shadow.needsUpdate=!0;const f=p.visible;p.visible=!0,this.prewarmCamera.layers.mask=e.layers.mask,this.prewarmCamera.matrixAutoUpdate=!1,this.prewarmCamera.matrixWorldAutoUpdate=!1,this.prewarmCamera.matrixWorld.copy(e.matrixWorld),this.prewarmCamera.matrixWorldInverse.copy(e.matrixWorldInverse),this.prewarmCamera.projectionMatrix.copy(e.projectionMatrix);let h=0;try{this.renderPrewarmDepth(p);const g=p.shadow.map;g&&(h=1,this.depthRenders+=1,((v=i.signal)!=null&&v.aborted||o!==this.prewarmRevision||c!==n.contentRevision||!this.prewarmPageIds.has(r)||!this.cache.admit(JSON.stringify([l,u]),r,g,l,{evictInactive:!1}))&&At(g))}catch(g){throw p.shadow.map&&At(p.shadow.map),g}finally{p.visible=f,p.shadow.map=null}return a(h)}renderPrewarmDepth(e){const{renderer:r,scene:i}=this,n=r.getContext(),s=r.getRenderTarget(),a=r.getActiveCubeFace(),o=r.getActiveMipmapLevel(),c=r.getViewport(new ae),l=r.getScissor(new ae),u=r.getScissorTest(),d=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),p=n.getParameter(n.READ_FRAMEBUFFER_BINDING),f=new ae().fromArray(n.getParameter(n.VIEWPORT)),h=new ae().fromArray(n.getParameter(n.SCISSOR_BOX)),y=n.isEnabled(n.SCISSOR_TEST),v=n.isEnabled(n.DEPTH_TEST),g=n.getParameter(n.DEPTH_RANGE),x=n.getParameter(n.DEPTH_WRITEMASK),A=n.getParameter(n.DEPTH_FUNC),I=n.getParameter(n.DEPTH_CLEAR_VALUE),E=n.getParameter(n.COLOR_CLEAR_VALUE),O=n.getParameter(n.COLOR_WRITEMASK),M=r.clippingPlanes,C=r.autoClear,D=i.background,L=r.xr.enabled,$=r.shadowMap.enabled,Y=r.shadowMap.autoUpdate,F=r.shadowMap.needsUpdate,oe=[];i.traverse(P=>{const V=P;V.isLight&&V.castShadow&&V!==e&&oe.push(V)});try{r.resetState(),r.autoClear=!1,r.xr.enabled=!1,r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!0;for(const P of oe)P.castShadow=!1;i.background=null,r.clippingPlanes=M,r.setRenderTarget(this.prewarmSink),n.depthRange(0,1),r.render(i,this.prewarmCamera)}finally{r.clippingPlanes=M,r.autoClear=C,r.xr.enabled=L,r.shadowMap.enabled=$,r.shadowMap.autoUpdate=Y,r.shadowMap.needsUpdate=F;for(const P of oe)P.castShadow=!0;i.background=D,r.resetState(),r.setRenderTarget(s,a,o),r.setViewport(c),r.setScissor(l),r.setScissorTest(u),r.state.bindFramebuffer(n.DRAW_FRAMEBUFFER,d),r.state.bindFramebuffer(n.READ_FRAMEBUFFER,p),r.state.viewport(f),r.state.scissor(h),r.state.setScissorTest(y),v?r.state.enable(n.DEPTH_TEST):r.state.disable(n.DEPTH_TEST),n.depthRange(g[0],g[1]),n.depthMask(x),n.depthFunc(A),n.clearDepth(I),n.clearColor(E[0],E[1],E[2],E[3]),n.colorMask(O[0],O[1],O[2],O[3])}}configurePage(e,r,i){let n=this.pages.get(e.id);if(!n){const u=new nl(this.host);u.setMaxShadowMapSize(this.maxMapSize),u.setSoftSun(!0),n={controller:u,projectionKey:"",lightingKey:"",presentationKey:"",corridor:new Fe,planes:[],width:0,height:0,limited:!1,screenBounds:e.screenBounds,receiverBounds:e.bounds.clone(),groundTexelTargetMeters:e.groundTexelTargetMeters,casterBounds:new Fe,contentRevision:0,casterRevision:null}}this.pages.delete(e.id),this.pages.set(e.id,n);const s=n.controller.update({...r,maxReceiverBiasMeters:i?i(e.bounds,e.groundTexelTargetMeters):r.maxReceiverBiasMeters,receiverWorldPoints:qr(e.bounds),receiverAnchorWorldPosition:e.bounds.getCenter(new _),minimumElevationMeters:e.bounds.min.y,maximumElevationMeters:e.bounds.max.y,quality:4,groundTexelFit:!0,groundTexelTargetMeters:e.groundTexelTargetMeters});if(!s)return;const a=n.controller.lights[0];a.visible=!1;const o=s.camera,c=e.receiverObjectId===void 0?"spatial-partition-v1":"native-object-v1",l=JSON.stringify([c,o.viewMatrixElements,o.projectionMatrixElements,o.shadowMapWidth,o.shadowMapHeight,a.shadow.bias,a.shadow.normalBias,e.bounds.min,e.bounds.max]);n.projectionKey=l,n.lightingKey=JSON.stringify([r.directionToSun,r.shadowIntensity,e.bounds.min,e.bounds.max]),n.presentationKey=JSON.stringify([c,r.directionToSun,r.shadowIntensity,e.bounds.min.x,e.bounds.min.z,e.bounds.max.x,e.bounds.max.z]),n.receiverBounds.copy(e.bounds),n.receiverObjectId=e.receiverObjectId,n.groundTexelTargetMeters=e.groundTexelTargetMeters,n.screenBounds=e.screenBounds,n.width=o.shadowMapWidth,n.height=o.shadowMapHeight,n.limited=(o.groundTexelWidthMeters??1/0)>e.groundTexelTargetMeters*1.001||(o.groundTexelHeightMeters??1/0)>e.groundTexelTargetMeters*1.001,n.casterBounds.copy(vd(e.bounds,r.directionToSun,s.casterReachMeters+e.bounds.getSize(new _).length(),Wr,o.guardMeters)),n.corridor.union(n.casterBounds),n.planes=[new dt(new _(1,0,0),-e.bounds.min.x),new dt(new _(-1,0,0),e.bounds.max.x),new dt(new _(0,0,1),-e.bounds.min.z),new dt(new _(0,0,-1),e.bounds.max.z)]}invalidateCasters(e){const r=e instanceof Fe?[e]:e,i=[];for(const[n,s]of this.pages)r.some(a=>s.corridor.intersectsBox(a))&&(s.contentRevision+=1,this.cache.invalidate(n),i.push(n));return i}setCasterRevision(e,r){const i=this.pages.get(e);return!i||r===null||i.casterRevision===r?!1:(i.casterRevision=r,i.contentRevision+=1,this.cache.invalidate(e),!0)}renderSample(e,r,i){this.renderSamples(e,this.activePageIds,r,i)}renderPageSample(e,r,i,n,s){return this.disposed||!this.activePageIds.has(r)?!1:this.renderSamples(e,[r],i,n,s)>0}renderPageColor(e,r){const i=this.pages.get(r);if(this.disposed||!i||!this.activePageIds.has(r))return!1;const{renderer:n,scene:s}=this,a=n.clippingPlanes,o=n.autoClear,c=s.background,l=n.shadowMap.autoUpdate,u=n.shadowMap.needsUpdate;n.autoClear=!1,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,n.clippingPlanes=[...a,...i.planes],s.background=null;try{const d=ts(s,i.receiverObjectId,n,e,"color-only");return d&&(this.colorPasses+=1),d}finally{n.clippingPlanes=a,n.autoClear=o,n.shadowMap.autoUpdate=l,n.shadowMap.needsUpdate=u,s.background=c}}get accumulationPages(){return[...this.activePageIds].map(e=>{const r=this.pages.get(e),i=r.controller.lights[0];return{id:e,receiverObjectId:r.receiverObjectId,contentKey:JSON.stringify([r.lightingKey,r.contentRevision]),casterRevision:r.casterRevision,presentationKey:r.presentationKey,revision:JSON.stringify([r.projectionKey,r.contentRevision,i.color.toArray(),i.intensity,i.shadow.intensity]),screenBounds:r.screenBounds.clone(),receiverBounds:r.receiverBounds.clone(),groundTexelTargetMeters:r.groundTexelTargetMeters}})}areCastersReady(e,r){const i=this.pages.get(e);return!!(i&&r(i.casterBounds))}getPageGeometry(e){const r=this.pages.get(e);return r?{casterBounds:r.casterBounds.clone(),receiverBounds:r.receiverBounds.clone(),width:r.width,height:r.height,projectionKey:r.projectionKey}:null}get supportsOpaqueAccumulation(){let e=!0;return this.scene.traverseVisible(r=>{const i=r;if(!(!i.isMesh||!i.receiveShadow))for(const n of Array.isArray(i.material)?i.material:[i.material])n.visible&&(n.transparent||!n.depthWrite||!n.depthTest)&&(e=!1)}),e}renderSamples(e,r,i,n,s){if(this.disposed)return 0;if(this.renderer.shadowMap.type!==gn)throw new Error("Shadow page cache must be recreated after changing the depth/filter format");if(!Number.isInteger(n)||n<1||!Number.isInteger(i)||i<0||i>=n)throw new RangeError("Shadow sample must lie within its finite-disc sequence");n!==this.activeSamples&&(this.activeSamples=n,this.updateActiveVariants());const{renderer:a,scene:o}=this,c=a.clippingPlanes,l=a.autoClear,u=o.background,d=a.getRenderTarget(),p=d==null?void 0:d.scissor.clone(),f=d==null?void 0:d.scissorTest;let h=0;a.autoClear=!1,o.background=null;try{for(const y of r){const v=this.pages.get(y),g=v.controller.lights[0];n===1?v.controller.restoreSunDiscCenter():v.controller.applySunDiscSample(i,n);const x=JSON.stringify([y,v.projectionKey,n]),A=JSON.stringify([x,i]),I=this.cache.get(A);if(!I&&this.streamedTarget&&(this.streamedTarget.width!==v.width||this.streamedTarget.height!==v.height)&&(At(this.streamedTarget),this.streamedTarget=null),g.shadow.map=I??this.streamedTarget,I||(this.streamedTarget=null),g.shadow.needsUpdate=!I,g.visible=!0,a.clippingPlanes=[...c,...v.planes],d){const{x:E,y:O,z:M,w:C}=s??v.screenBounds,D=Math.floor(E*d.width),L=Math.floor(O*d.height);d.scissor.set(D,L,Math.ceil((E+M)*d.width)-D,Math.ceil((O+C)*d.height)-L),d.scissorTest=!0,a.setRenderTarget(d)}try{if(ts(o,v.receiverObjectId,a,e)&&(this.colorPasses+=1,h+=1),!I&&g.shadow.map){this.depthRenders+=1;const O=g.shadow.map;this.cache.admit(A,y,O,x)||(this.streamedTarget=O)}}catch(E){throw!I&&g.shadow.map&&At(g.shadow.map),E}finally{g.visible=!1,g.shadow.map=null}}}finally{a.clippingPlanes=c,a.autoClear=l,o.background=u,d&&p&&(d.scissor.copy(p),d.scissorTest=f??!1,a.setRenderTarget(d))}return h}get stats(){const e=[...this.activePageIds].map(r=>this.pages.get(r));return{pages:e.length,cachedSamplePages:this.cache.count,cacheBytes:this.cache.bytes,scratchBytes:this.reservedBytes,hits:this.cache.hits,misses:this.cache.misses,depthRenders:this.depthRenders,colorPasses:this.colorPasses,limitedPages:e.filter(r=>r.limited).length,dimensions:e.map(r=>`${r.width}×${r.height}`)}}clearCache(){this.cache.clear();for(const e of this.pages.values())e.contentRevision+=1}updateActiveVariants(){this.cache.setActiveVariants(new Set([...this.activePageIds].flatMap(e=>[...new Set([1,this.activeSamples])].map(r=>JSON.stringify([e,this.pages.get(e).projectionKey,r])))))}get pageLevels(){return[...this.activePageIds].map(e=>{const r=this.pages.get(e);return{id:e,level:Math.max(0,Math.round(Math.log2(this.maxMapSize/Math.max(r.width,r.height)))),width:r.width,height:r.height}})}dispose(){var e;if(!this.disposed){this.disposed=!0,this.cache.clear(),this.streamedTarget&&At(this.streamedTarget),this.streamedTarget=null,(e=this.prewarmSink)==null||e.dispose(),this.prewarmSink=null,this.clearPrewarmView(),this.scratchBytes=0;for(const r of this.pages.values())r.controller.dispose();this.pages.clear(),this.activePageIds.clear()}}}const Qp=async({pages:t,signal:e,prepare:r,render:i,yieldToInput:n})=>{let s=0,a=0,o=0,c=!1;try{for(const l of t){if(e.aborted)break;if(l.cachedSamples>=l.samples){s+=1;continue}if(!l.canPrewarm){c=!0;continue}if(await n(e),e.aborted)break;const u=await r(l,e);try{if(e.aborted)break;if(!u.covered||!u.isCurrent()){a+=1;continue}const d=Math.min(l.samples,l.sampleBudget);d<l.samples&&(c=!0);for(let p=l.cachedSamples;p<d&&(await n(e),!(e.aborted||!u.isCurrent()));p+=1){const f=i(l.id,u.group,e);if(o+=f.rendered,f.complete){s+=1;break}if(f.budgetLimited){c=!0;break}if(f.aborted||!f.rendered)break}}finally{u.dispose()}}}catch(l){if(!e.aborted)throw l}return{offered:t.length,completed:s,skippedCoverage:a,renderedSamples:o,budgetLimited:c,aborted:e.aborted}},Jp=t=>{const e=globalThis.scheduler;return e!=null&&e.postTask?e.postTask(()=>{},{priority:"background",delay:0,signal:t}):Promise.reject(new Error("Background scheduler unavailable"))},ef=({getRequest:t})=>{let e=!1,r=null,i=null,n=!1;const s=()=>{n=!1,i==null||i.abort()},a=()=>{if(!e){if(i){n=!0;return}try{const o=globalThis.scheduler;if(typeof(o==null?void 0:o.postTask)!="function")return;const c=t();if(!c||c.key===r)return;r=c.key;const l=new AbortController;i=l;let u=!1;const d=()=>{if(i!==l||u)return;i=null;const p=n;n=!1,p&&a()};try{o.postTask(async()=>{if(e||l.signal.aborted)return;const p=t();if(!(!p||p.key!==c.key)){u=!0;try{await p.run(l.signal)}finally{u=!1,d()}}},{priority:"background",delay:150,signal:l.signal}).then(d,d)}catch{d()}}catch{}}};return{onSettled:a,cancel:s,dispose(){e=!0,s()}}},sl=(t,e,r)=>JSON.stringify([t.matrixWorldInverse.elements,t.projectionMatrix.elements,e,r]),tf=(t,e)=>{if(!Number.isFinite(e)||e<t.length*8)throw new RangeError("Capture budget must fit at least one scalar/depth pixel per page");const r=[...t].sort((n,s)=>n.id<s.id?-1:n.id>s.id?1:0).map(({id:n,plan:s,screenArea:a})=>({id:n,plan:s,width:s.width,height:s.height,weight:2**Math.floor(Math.log2(Math.max(1/65536,Math.min(1,a))))}));let i=r.reduce((n,s)=>n+s.width*s.height,0);for(;i*8>e;){let n;for(const a of r)a.width===1&&a.height===1||(!n||a.width*a.height/a.weight>n.width*n.height/n.weight)&&(n=a);if(!n)break;const s=n.width*n.height;n.width>=n.height&&n.width>1?n.width/=2:n.height/=2,i-=s-n.width*n.height}return new Map(r.map(({id:n,plan:s,width:a,height:o})=>[n,a===s.width&&o===s.height?s:{...s,width:a,height:o,limited:!0,key:sl(s.camera,a,o)}]))},rf=(t,e,r)=>{const{groundTexelTargetMeters:i,maximumDimension:n,maximumPixels:s}=r;if(t.isEmpty()||![...t.min.toArray(),...t.max.toArray(),...e.toArray()].every(Number.isFinite)||!(i>0&&Number.isFinite(i))||!(n>=1&&Number.isFinite(n))||!(s>=1&&Number.isFinite(s)))throw new RangeError("Receiver capture requires finite bounds and positive allocation limits");const a=t.getCenter(new _),o=t.getSize(new _).length()*.5,c=Math.max(.001,o*.001),l=new ws;l.quaternion.copy(e).normalize(),l.position.copy(a).add(new _(0,0,o+c+1).applyQuaternion(l.quaternion)),l.updateMatrixWorld(!0);const u=new Fe().setFromPoints(qr(t).map(g=>g.applyMatrix4(l.matrixWorldInverse)));l.left=u.min.x-c,l.right=u.max.x+c,l.bottom=u.min.y-c,l.top=u.max.y+c,l.near=Math.max(.001,-u.max.z-c),l.far=Math.max(l.near+.001,-u.min.z+c),l.updateProjectionMatrix();const d=g=>2**Math.ceil(Math.log2(Math.max(1,g/i))),p=d(l.right-l.left),f=d(l.top-l.bottom),h=2**Math.floor(Math.log2(n));let y=Math.min(p,h),v=Math.min(f,h);for(;y*v>s;)y>=v&&y>1?y/=2:v/=2;return{camera:l,width:y,height:v,limited:y<p||v<f,key:sl(l,y,v)}},nf=t=>new $l().setFromRotationMatrix(new ee().extractRotation(t.matrixWorld)),Bi={schema:"visibility-depth-world-basis-v1",maximumPayloadBytes:32*1024**2,maximumIdentityCharacters:65536},gi={read:"read",write:"write",writePacked:"write-packed"},Ye=t=>{if(!t||!Number.isInteger(t.samples)||t.samples<1||t.samples>4096)return null;const e=[t.source,t.dateTime,t.corridor,t.resolution,t.geometryFingerprint];return e.some(r=>typeof r!="string"||r.length===0)||e.reduce((r,i)=>r+i.length,0)>Bi.maximumIdentityCharacters?null:JSON.stringify([Bi.schema,...e,t.samples])},Wn=(t,e)=>Array.isArray(t)&&t.length===e&&t.every(Number.isFinite),al=t=>{if(!t||typeof t!="object")return!1;const e=t,r=e.width*e.height;return Number.isSafeInteger(e.width)&&e.width>0&&Number.isSafeInteger(e.height)&&e.height>0&&Number.isSafeInteger(r)&&r*8<=Bi.maximumPayloadBytes&&Wn(e.captureMatrix,16)&&Wn(e.worldBasis,16)&&Wn(e.crop,4)&&e.crop[0]>=0&&e.crop[1]>=0&&e.crop[2]>0&&e.crop[3]>0&&e.crop[0]+e.crop[2]<=1.000001&&e.crop[1]+e.crop[3]<=1.000001},bo=t=>{if(!al(t))return!1;const e=t,r=e.width*e.height;return e.visibility instanceof Float32Array&&e.visibility.length===r&&e.depth instanceof Float32Array&&e.depth.length===r},sf=t=>{if(!al(t))return!1;const e=t;return e.rgba instanceof Float32Array&&e.rgba.length===e.width*e.height*4},Ir=64,fs=256*1024**2,Vn=fs,af=128*1024**2,Ao=8,Mo=32*1024**2,of=4,Dr=t=>{var e;t.target?((e=t.target.depthTexture)==null||e.dispose(),t.target.dispose()):(t.visibility.dispose(),t.depth.dispose())},cf=(t,e)=>t.elements.every((r,i)=>Number.isFinite(r)&&Math.abs(r-e.elements[i])<=1e-10*Math.max(1,Math.abs(r)));class ol{constructor(e){this.renderer=e,this.copyQuad.frustumCulled=!1,this.copyScene.add(this.copyQuad)}captures=new Map;visiblePageIds=new Set;samples=0;replayCount=0;matchingPages=0;persistence;persistenceGeneration=0;disposed=!1;restoreAttempts=new Set;pendingRestores=new Map;restoreRequests=new Map;pendingWrites=new Map;persistenceOffers=new WeakMap;persistenceAttempted=new WeakSet;persistenceTimer=null;readbackBusy=!1;readbackBytes=0;packMaterial=new tr({uniforms:{visibility:{value:null},depth:{value:null}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D visibility; uniform sampler2D depth; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(visibility, uvCopy).r, texture2D(depth, uvCopy).r, 0.0, 1.0); }",depthTest:!1,depthWrite:!1,blending:Si,toneMapped:!1});materials=new Map;unsupportedMaterials=new WeakSet;captureSupported=!0;contentRevision=0;get revision(){return this.contentRevision}get supportsCapture(){return this.captureSupported}copyScene=new Ur;copyCamera=new Hi;copyMaterial=new tr({uniforms:{source:{value:null},crop:{value:new ae}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D source; uniform vec4 crop; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(source, crop.xy + uvCopy * crop.zw).r, 0.0, 0.0, 1.0); }",depthTest:!1,depthWrite:!1,blending:Si,toneMapped:!1});copyQuad=new jr(new ys(2,2),this.copyMaterial);downsampleMaterial=new tr({uniforms:{source:{value:null},depth:{value:null},texel:{value:new Ct}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D source; uniform sampler2D depth;
      uniform vec2 texel; varying vec2 uvCopy;
      void main() {
        vec2 d = texel * 0.25;
        float visibility = (texture2D(source, uvCopy + d).r
          + texture2D(source, uvCopy - d).r
          + texture2D(source, uvCopy + vec2(d.x, -d.y)).r
          + texture2D(source, uvCopy + vec2(-d.x, d.y)).r) * 0.25;
        gl_FragColor = vec4(visibility, 0.0, 0.0, 1.0);
        gl_FragDepth = texture2D(depth, uvCopy).r;
      }`,depthTest:!0,depthFunc:tc,depthWrite:!0,blending:Si,toneMapped:!1});uniforms={carmaCaptureVisibility:{value:!1},carmaRetainedEnabled:{value:!1},carmaRetainedColor:{value:null},carmaRetainedDepth:{value:null},carmaRetainedMatrix:{value:new ee},carmaRetainedCrop:{value:new ae(0,0,1,1)},carmaRetainedCount:{value:0},carmaRetainedBounds:{value:Array.from({length:Ir},()=>new ae)}};get memoryBytes(){return[...this.captures.values()].reduce((e,r)=>e+r.bytes,this.readbackBytes)}getCapturedSize(e){const r=this.captures.get(e);return r?{width:r.width,height:r.height,samples:r.samples}:null}get stats(){return{pages:this.captures.size,samples:this.samples,matchingPages:this.matchingPages,replays:this.replayCount,bytes:this.memoryBytes}}beginFrame(e=[]){this.matchingPages=0,this.visiblePageIds=new Set(e.map(r=>r.id)),this.schedulePersistence()}has(e,r){var n;const i=this.captures.get(e.id);if(!this.canReplay(e)||(i==null?void 0:i.casterRevision)!==e.casterRevision)return!1;if(i&&i.samples>1&&i.samples>=r&&e.captureSize&&e.presentationKey&&i.crop.x===0&&i.crop.y===0&&i.crop.z===1&&i.crop.w===1)return i.width>=e.captureSize.width&&i.height>=e.captureSize.height;if(i!=null&&i.restored){const s=this.restoreRequests.get(e.id),a=(n=this.persistence)==null?void 0:n.identity(e,r);if(e.ready===!1||!(s!=null&&s.expected)||!a||Ye(a)!==i.persistentKey||!cf(i.matrix,s.expected))return!1;const o=e.screenBounds,c=i.crop;if(c.x>o.x+1e-6||c.y>o.y+1e-6||c.x+c.z<o.x+o.z-1e-6||c.y+c.w<o.y+o.w-1e-6)return!1}return(i==null?void 0:i.revision)===(e.contentKey??e.revision)&&i.samples===r}hasAtLeast(e,r){const i=this.captures.get(e.id);return!!(i&&i.samples>=r&&this.has(e,i.samples))}downsample(e,r,i){var v;if(!Number.isInteger(r)||!Number.isInteger(i)||r<1||i<1)return!1;const n=this.captures.get(e.id);if(!n||!this.canReplay(e))return!1;const s=Math.max(r,Math.ceil(n.width/2)),a=Math.max(i,Math.ceil(n.height/2));if(s>n.width||a>n.height||s*a>=n.width*n.height)return!1;const o=new qe(s,a,{type:_t,format:Jt,minFilter:Pe,magFilter:Pe,depthTexture:new ir(s,a,Ht),samples:0}),c=this.renderer,l=c.getRenderTarget(),u=c.getActiveCubeFace(),d=c.getActiveMipmapLevel(),p=c.getViewport(new ae),f=c.getScissor(new ae),h=c.getScissorTest(),y=c.autoClear;try{c.initRenderTarget(o),this.downsampleMaterial.uniforms.source.value=n.visibility,this.downsampleMaterial.uniforms.depth.value=n.depth,this.downsampleMaterial.uniforms.texel.value.set(1/s,1/a),this.copyQuad.material=this.downsampleMaterial,c.autoClear=!1,c.setRenderTarget(o),c.setViewport(new ae(0,0,s,a)),c.setScissorTest(!1),c.render(this.copyScene,this.copyCamera)}catch(g){throw(v=o.depthTexture)==null||v.dispose(),o.dispose(),g}finally{this.copyQuad.material=this.copyMaterial,c.setRenderTarget(l,u,d),c.setViewport(p),c.setScissor(f),c.setScissorTest(h),c.autoClear=y}return this.captures.set(e.id,{...n,target:o,visibility:o.texture,depth:o.depthTexture,width:s,height:a,bytes:s*a*8}),this.pendingWrites.delete(e.id),Dr(n),this.contentRevision+=1,!0}isRestorePending(e,r){var s;const i=this.pendingRestores.get(e.id);if(!i||i.samples!==r)return!1;const n=(s=this.persistence)==null?void 0:s.identity(e,r);return!!(n&&Ye(n)===i.key)}setPersistence(e){this.persistence!==e&&(this.cancelPendingPersistence(),this.persistence=e)}cancelPendingPersistence(){var e;(e=this.persistence)==null||e.cache.cancelPending(),this.persistenceGeneration+=1,this.restoreAttempts.clear(),this.pendingRestores.clear(),this.restoreRequests.clear(),this.pendingWrites.clear(),this.persistenceOffers=new WeakMap,this.persistenceAttempted=new WeakSet,this.persistenceTimer!==null&&clearTimeout(this.persistenceTimer),this.persistenceTimer=null}beginSolarTransition(){this.cancelPendingPersistence()}canPresent(e){return this.canReplay(e)}prepareRestore(e,r,i){if(this.disposed)return;if(this.restoreRequests.set(e.id,{page:e,samples:r,expected:i==null?void 0:i.clone()}),this.restoreRequests.size>Ir*2){for(const l of this.restoreRequests.keys())if(l!==e.id&&!this.visiblePageIds.has(l)){this.restoreRequests.delete(l);break}}const n=this.persistence;if(!(n!=null&&n.cache.enabled)||n.cache.busy||e.ready===!1||this.hasAtLeast(e,r))return;const s=n.identity(e,r),a=s&&Ye(s);if(!s||!a||this.restoreAttempts.has(a))return;this.restoreAttempts.add(a),this.restoreAttempts.size>Ir*4&&this.restoreAttempts.delete(this.restoreAttempts.values().next().value);const o=this.persistenceGeneration,c=this.captures.get(e.id);this.pendingRestores.set(e.id,{key:a,samples:r}),n.cache.read(s).then(l=>{const u=this.restoreRequests.get(e.id),d=u&&n.identity(u.page,r);if(!l||this.disposed||this.persistenceGeneration!==o||this.persistence!==n||!u||u.page.ready===!1||!d||Ye(d)!==a||this.captures.get(e.id)!==c)return;const p=new ee().fromArray(l.worldBasis),f=n.worldBasis();if(!p.elements.every(Number.isFinite)||p.determinant()===0||!f.elements.every(Number.isFinite)||f.determinant()===0)return;const h=new ee().fromArray(l.captureMatrix).multiply(p.invert()).multiply(f),y=[...new Set([l.visibility.buffer,l.depth.buffer])].reduce((A,I)=>A+I.byteLength,0),v=l.width*l.height*Ao+y;if(!this.admit(e.id,v))return;const g=new Ri(l.visibility,l.width,l.height,Jt,_t),x=new Ri(l.depth,l.width,l.height,Jt,_t);for(const A of[g,x])A.minFilter=Pe,A.magFilter=Pe,A.generateMipmaps=!1,A.needsUpdate=!0;c&&Dr(c),this.captures.delete(e.id),this.captures.set(e.id,{target:null,visibility:g,depth:x,width:l.width,height:l.height,bytes:v,restored:!0,persistentKey:a,persistentIdentity:l.identity,revision:u.page.contentKey??u.page.revision,casterRevision:u.page.casterRevision,presentationKey:u.page.presentationKey??u.page.contentKey??u.page.revision,samples:l.identity.samples,matrix:h,crop:new ae().fromArray(l.crop)}),this.samples=l.identity.samples,this.contentRevision+=1}).catch(()=>{}).finally(()=>{var l,u;!this.disposed&&o===this.persistenceGeneration&&(((l=this.pendingRestores.get(e.id))==null?void 0:l.key)===a&&this.pendingRestores.delete(e.id),(u=n.requestRepaint)==null||u.call(n),this.schedulePersistence())})}admit(e,r,i=!1){var a;const n=i?Math.min(((a=this.captures.get(e))==null?void 0:a.bytes)??0,af):0,s=Vn+n;for(const[o,c]of this.captures){if(r+this.memoryBytes<=s)break;o===e||this.visiblePageIds.has(o)||(Dr(c),this.captures.delete(o),this.contentRevision+=1,this.pendingWrites.delete(o))}return r+this.memoryBytes<=s}publish(e,r,i,n,s){var D;if(!this.captureSupported)return!1;const a=n.screenBounds,o=Math.max(0,Math.floor(a.x*e.width)),c=Math.max(0,Math.floor(a.y*e.height)),l=Math.min(e.width,Math.ceil((a.x+a.z)*e.width)),u=Math.min(e.height,Math.ceil((a.y+a.w)*e.height)),d=l-o,p=u-c,f=d*p*Ao;if(d<=0||p<=0||f>Vn||!r.depthTexture||!this.admit(n.id,f,!0))return!1;const h=this.renderer,y=h.getRenderTarget(),v=h.getActiveCubeFace(),g=h.getActiveMipmapLevel(),x=h.getViewport(new ae),A=h.getScissor(new ae),I=h.getScissorTest(),E=h.autoClear,O=new qe(d,p,{type:_t,format:Jt,minFilter:Pe,magFilter:Pe,depthTexture:new ir(d,p,Ht),samples:0});try{h.initRenderTarget(O);const L=new Yl(new Ct(o,c),new Ct(l,u));this.copyMaterial.uniforms.source.value=e.texture,this.copyMaterial.uniforms.crop.value.set(o/e.width,c/e.height,d/e.width,p/e.height),h.autoClear=!1,h.setRenderTarget(O),h.setViewport(new ae(0,0,d,p)),h.setScissorTest(!1),h.render(this.copyScene,this.copyCamera),h.copyTextureToTexture(r.depthTexture,O.depthTexture,L)}catch(L){throw(D=O.depthTexture)==null||D.dispose(),O.dispose(),L}finally{h.setRenderTarget(y,v,g),h.setViewport(x),h.setScissor(A),h.setScissorTest(I),h.autoClear=E}const M=this.captures.get(n.id);M&&Dr(M),this.samples=s,this.captures.delete(n.id);const C={target:O,visibility:O.texture,depth:O.depthTexture,width:d,height:p,bytes:f,restored:!1,revision:n.contentKey??n.revision,casterRevision:n.casterRevision,samples:s,presentationKey:n.presentationKey??n.contentKey??n.revision,matrix:new ee().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),crop:new ae(o/e.width,c/e.height,d/e.width,p/e.height)};return this.captures.set(n.id,C),this.contentRevision+=1,this.queuePersistence(n,C),!0}queuePersistence(e,r){const i=this.persistence;if(!(i!=null&&i.cache.enabled)||e.ready===!1||this.disposed)return;const n=i.identity(e,r.samples),s=n&&Ye(n),a=i.worldBasis();!n||n.samples!==r.samples||!s||!a.elements.every(Number.isFinite)||a.determinant()===0||r.width*r.height*16>Mo||(this.pendingWrites.delete(e.id),this.persistenceOffers.set(r,{page:e,capture:r,identity:n,key:s,worldBasis:[...a.elements]}),this.schedulePersistence())}schedulePersistence(){var e;if(!(this.disposed||this.persistenceTimer!==null||this.readbackBusy||!((e=this.persistence)!=null&&e.cache.enabled)||this.persistence.cache.busy)){for(const[r,i]of this.pendingWrites)this.captures.get(r)!==i.capture&&this.pendingWrites.delete(r);for(const r of[!0,!1])for(const[i,n]of this.captures){if(this.pendingWrites.size>=of)break;const s=this.persistenceOffers.get(n);this.visiblePageIds.has(i)===r&&s&&!this.persistenceAttempted.has(n)&&!this.pendingWrites.has(i)&&this.pendingWrites.set(i,s)}this.pendingWrites.size!==0&&(this.persistenceTimer=setTimeout(()=>{this.persistenceTimer=null,this.persistNextCapture()},0))}}persistNextCapture(){var h,y,v;const e=this.persistence;if(this.disposed||this.readbackBusy||!(e!=null&&e.cache.enabled)||e.cache.busy||typeof this.renderer.readRenderTargetPixelsAsync!="function")return;const r=[...this.pendingWrites.entries()].find(([g,x])=>this.captures.get(g)===x.capture);if(!r){this.pendingWrites.clear();return}const[i,n]=r,s=((h=this.restoreRequests.get(i))==null?void 0:h.page)??n.page,a=e.identity(s,n.capture.samples);if(s.ready===!1||!a||Ye(a)!==n.key){this.pendingWrites.delete(i),this.persistenceAttempted.add(n.capture),this.schedulePersistence();return}const{capture:o}=n,c=o.width*o.height*16;if(c>Mo||this.memoryBytes+c*2>Vn){this.pendingWrites.delete(i),this.persistenceAttempted.add(o),this.schedulePersistence();return}const l=this.persistenceGeneration,u={target:null,pixels:null,reading:null},d=()=>{const g=this.renderer,x=g.getRenderTarget(),A=g.getActiveCubeFace(),I=g.getActiveMipmapLevel(),E=g.getViewport(new ae),O=g.getScissor(new ae),M=g.getScissorTest(),C=g.autoClear,D=this.copyQuad.material;try{u.target=new qe(o.width,o.height,{format:kr,type:_t,depthBuffer:!1,minFilter:Pe,magFilter:Pe}),g.initRenderTarget(u.target),u.pixels=new Float32Array(o.width*o.height*4),this.packMaterial.uniforms.visibility.value=o.visibility,this.packMaterial.uniforms.depth.value=o.depth,this.copyQuad.material=this.packMaterial,g.autoClear=!1,g.setRenderTarget(u.target),g.setViewport(new ae(0,0,o.width,o.height)),g.setScissorTest(!1),g.render(this.copyScene,this.copyCamera),u.reading=g.readRenderTargetPixelsAsync(u.target,0,0,o.width,o.height,u.pixels)}finally{this.copyQuad.material=D,g.setRenderTarget(x,A,I),g.setViewport(E),g.setScissor(O),g.setScissorTest(M),g.autoClear=C}};try{if(e.runIdleRender){if(!e.runIdleRender(d)&&!u.target)return}else d()}catch{(y=u.target)==null||y.dispose(),this.pendingWrites.delete(i),this.persistenceAttempted.add(o),this.schedulePersistence();return}if(!u.reading||!u.target||!u.pixels){(v=u.target)==null||v.dispose();return}const p=u.target,f=u.pixels;this.pendingWrites.delete(i),this.persistenceAttempted.add(o),this.readbackBusy=!0,this.readbackBytes=c*2,u.reading.then(async()=>{var A;const g=((A=this.restoreRequests.get(i))==null?void 0:A.page)??n.page,x=e.identity(g,o.samples);this.disposed||l!==this.persistenceGeneration||this.persistence!==e||g.ready===!1||!x||Ye(x)!==n.key||await e.cache.writePacked(n.identity,{width:o.width,height:o.height,rgba:f,captureMatrix:[...o.matrix.elements],crop:o.crop.toArray(),worldBasis:n.worldBasis})}).catch(()=>{}).finally(()=>{var g;p.dispose(),this.readbackBusy=!1,this.readbackBytes=0,this.disposed||((g=e.requestRepaint)==null||g.call(e),this.schedulePersistence())})}canReplay(e){var i;const r=this.captures.get(e.id);if(!r||r.presentationKey!==(e.presentationKey??e.contentKey??e.revision))return!1;if(r.restored){const n=(i=this.persistence)==null?void 0:i.identity(e,r.samples),s=r.persistentIdentity;if(e.captureSize&&s)return!!(n&&n.source===s.source&&n.dateTime===s.dateTime&&n.corridor===s.corridor&&n.geometryFingerprint===s.geometryFingerprint&&n.samples===s.samples);if(!n||Ye(n)!==r.persistentKey)return!1}return!0}activate(e){const r=this.captures.get(e.id);this.captures.delete(e.id),this.captures.set(e.id,r),this.uniforms.carmaRetainedMatrix.value.copy(r.matrix),this.uniforms.carmaRetainedCrop.value.copy(r.crop),this.uniforms.carmaRetainedColor.value=r.visibility,this.uniforms.carmaRetainedDepth.value=r.depth,this.matchingPages+=1,this.replayCount+=1,this.uniforms.carmaRetainedCount.value=1;const i=e.receiverBounds;this.uniforms.carmaRetainedBounds.value[0].set(i.min.x,i.min.z,i.max.x,i.max.z),this.uniforms.carmaRetainedEnabled.value=!0}renderNative(e,r,i){if(r.length===0)return i(),new Set;this.configureScene(e);const n=new Map(r.filter(u=>u.receiverObjectId!==void 0&&this.canPresent(u)).map(u=>[u.receiverObjectId,u])),s=[],a=new Map;e.traverseVisible(u=>{const d=u;if(!d.isMesh)return;let p;for(let f=d;f&&(p=n.get(f.id),!p);f=f.parent);s.push({mesh:d,page:p});for(const f of Array.isArray(d.material)?d.material:[d.material]){let h=a.get(f);h||a.set(f,h=new Set),h.add(p==null?void 0:p.id)}});const o=new Set;for(const u of a.values())if(!(u.size<2))for(const d of u)d!==void 0&&o.add(d);const c=new Set,l=[];for(const{mesh:u,page:d}of s){const p=u.onBeforeRender,f=d!==void 0&&!o.has(d.id);u.onBeforeRender=(...h)=>{p.call(u,...h),this.uniforms.carmaRetainedEnabled.value=!1,f&&this.activate(d)},f&&c.add(d.id),l.push(()=>{u.onBeforeRender=p})}this.uniforms.carmaRetainedEnabled.value=!1;try{return i(),c}finally{this.uniforms.carmaRetainedEnabled.value=!1;for(const u of l)u()}}render(e,r,i,n){if(!this.canPresent(r))return n();this.configureScene(e),this.activate(r);try{return n()}finally{this.uniforms.carmaRetainedEnabled.value=!1}}capture(e,r){this.captureSupported=!0,this.configureScene(e),this.uniforms.carmaCaptureVisibility.value=!0;try{return r()}finally{this.uniforms.carmaCaptureVisibility.value=!1}}configureScene(e){e.traverseVisible(r=>{const i=r;if(!(!i.isMesh||!i.receiveShadow)){if(i.isInstancedMesh||i.isSkinnedMesh){this.captureSupported=!1;return}for(const n of Array.isArray(i.material)?i.material:[i.material]){if(this.unsupportedMaterials.has(n)&&(this.captureSupported=!1),!(n.isMeshStandardMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)||n.transparent){this.captureSupported=!1;continue}this.materials.has(n)||this.configure(n)}}})}configure(e){const r=e.onBeforeCompile,i=e.customProgramCacheKey,n=this.uniforms,s=(l,u)=>{r.call(e,l,u);const d=/getShadow\( directionalShadowMap\[ i \][^;]+?\)/;if(!l.vertexShader.includes("#include <common>")||!l.vertexShader.includes("#include <project_vertex>")||!l.fragmentShader.includes("#include <common>")||!l.fragmentShader.includes("#include <lights_fragment_begin>")||!l.fragmentShader.includes("#include <dithering_fragment>")||!d.test(Jn.lights_fragment_begin)){this.unsupportedMaterials.add(e),this.captureSupported=!1;return}this.unsupportedMaterials.delete(e),Object.assign(l.uniforms,n),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 carmaRetainedMatrix;
varying vec4 vCarmaRetainedClip;
varying vec2 vCarmaRetainedWorld;
`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 retainedWorld = modelMatrix * vec4(transformed, 1.0);
vCarmaRetainedClip = carmaRetainedMatrix * retainedWorld;
vCarmaRetainedWorld = retainedWorld.xz;
`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform bool carmaRetainedEnabled;
uniform bool carmaCaptureVisibility;
uniform sampler2D carmaRetainedColor;
uniform sampler2D carmaRetainedDepth;
uniform vec4 carmaRetainedCrop;
uniform int carmaRetainedCount;
uniform vec4 carmaRetainedBounds[${Ir}];
varying vec4 vCarmaRetainedClip;
varying vec2 vCarmaRetainedWorld;
float carmaRetainedCoverage(float fallbackCoverage) {
  vec3 ndc = vCarmaRetainedClip.xyz / vCarmaRetainedClip.w;
  vec2 uv = ndc.xy * 0.5 + 0.5;
  uv = (uv - carmaRetainedCrop.xy) / carmaRetainedCrop.zw;
  if (!carmaRetainedEnabled || carmaCaptureVisibility || vCarmaRetainedClip.w <= 0.0) return fallbackCoverage;
  bool owned = false;
  for (int i = 0; i < ${Ir}; i++) {
    if (i >= carmaRetainedCount) break;
    vec4 b = carmaRetainedBounds[i];
    if (vCarmaRetainedWorld.x >= b.x && vCarmaRetainedWorld.y >= b.y &&
        vCarmaRetainedWorld.x < b.z && vCarmaRetainedWorld.y < b.w) owned = true;
  }
  if (owned && all(greaterThanEqual(uv, vec2(0.0))) && all(lessThanEqual(uv, vec2(1.0)))) {
    float depth = texture2D(carmaRetainedDepth, uv).r;
    // Depth is only a capture-coverage marker. Per-fragment depth matching
    // rejected valid triangle-edge samples and exposed hard-shadow patches.
    // Baked visibility intentionally survives observer motion; see
    // BAKED-VISIBILITY-20260909 in three/TILED_SHADOW_PAGES.md.
    if (depth < 1.0) {
      return texture2D(carmaRetainedColor, uv).r;
    }
  }
  return fallbackCoverage;
}
`);const p=Jn.lights_fragment_begin.replace(d,f=>`(carmaCapturedCoverage = ${f}, carmaRetainedCoverage(carmaCapturedCoverage))`);l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_begin>",`float carmaCapturedCoverage = 1.0;
${p}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if (carmaCaptureVisibility) gl_FragColor.rgb = vec3(carmaCapturedCoverage);`)},a=()=>`${i.call(e)}|retained-corridor-visibility-v4`;e.onBeforeCompile=s,e.customProgramCacheKey=a,e.needsUpdate=!0;const o=()=>{e.onBeforeCompile===s&&(e.onBeforeCompile=r),e.customProgramCacheKey===a&&(e.customProgramCacheKey=i),e.removeEventListener("dispose",c),e.needsUpdate=!0},c=()=>{o(),this.materials.delete(e)};e.addEventListener("dispose",c),this.materials.set(e,o)}dispose(){this.disposed=!0,this.setPersistence(void 0);for(const e of this.captures.values())Dr(e);this.captures.clear(),this.uniforms.carmaRetainedEnabled.value=!1,this.uniforms.carmaRetainedColor.value=null,this.uniforms.carmaRetainedDepth.value=null,this.copyQuad.geometry.dispose(),this.copyMaterial.dispose(),this.downsampleMaterial.dispose(),this.packMaterial.dispose();for(const e of this.materials.values())e();this.materials.clear()}}const Bt=64,_i=512*1024**2,et={inactive:"inactive",dimensions:"dimensions",budget:"budget",msaa:"msaa",format:"format",receivers:"receivers",pages:"pages",renderer:"renderer",disposed:"disposed"},Co=`
  out vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,lf=`
  layout(location = 0) out highp vec4 outColor;
  in vec2 vUv;
  uniform sampler2D tPrevious;
  uniform sampler2D tReference;
  uniform sampler2D tReferenceDepth;
  uniform sampler2D tSample;
  uniform sampler2D tSampleDepth;
  uniform mat4 uInverseViewProjection;
  uniform vec4 uBounds[${Bt}];
  uniform int uBoundsCount;
  uniform bool uRefresh;
  uniform bool uResetAll;
  uniform float uWeights[${Bt}];
  void main() {
    vec4 reference = texture(tReference, vUv);
    float depth = texture(tReferenceDepth, vUv).r;
    if (uResetAll || depth >= 1.0) {
      outColor = reference;
      return;
    }
    vec4 position = uInverseViewProjection * vec4(vUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    vec2 world = position.xz / position.w;
    bool owned = false;
    float weight = 0.0;
    for (int i = 0; i < ${Bt}; i++) {
      if (i >= uBoundsCount) break;
      vec4 bounds = uBounds[i];
      if (world.x >= bounds.x && world.y >= bounds.y &&
        world.x < bounds.z && world.y < bounds.w) {
        owned = true;
        weight = uWeights[i];
        break;
      }
    }
    vec4 previous = texture(tPrevious, vUv);
    if (!owned) {
      outColor = previous;
    } else if (uRefresh) {
      outColor = reference;
    } else {
      float sampleDepth = texture(tSampleDepth, vUv).r;
      // Screen rectangles overlap. Only the camera's nearest actual surface
      // belongs to this update, never a hidden receiver from another page.
      outColor = abs(sampleDepth - depth) <= 0.000001
        ? mix(previous, texture(tSample, vUv), weight)
        : previous;
    }
  }
`,uf=`
#include <common>
#include <dithering_pars_fragment>
  layout(location = 0) out highp vec4 outColor;
  in vec2 vUv;
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform bool uOutputDither;
  void main() {
    vec4 color = texture(tColor, vUv);
    if (color.a < 0.004) discard;
    #ifdef TONE_MAPPING
      color.rgb = toneMapping(color.rgb);
    #endif
    outColor = linearToOutputTexel(color);
    #ifdef DITHERING
      if (uOutputDither) outColor.rgb = dithering(outColor.rgb);
    #endif
    gl_FragDepth = texture(tDepth, vUv).r;
  }
`;class df{constructor(e,r){this.renderer=e,this.ownsPresentation=r===void 0,this.presentation=r??new ol(e),this.quad.frustumCulled=!1,this.fullscreenScene.add(this.quad)}fullscreenScene=new Ur;fullscreenCamera=new ws(-1,1,1,-1,0,1);blendMaterial=new tr({glslVersion:Gr,vertexShader:Co,fragmentShader:lf,uniforms:{tPrevious:{value:null},tReference:{value:null},tReferenceDepth:{value:null},tSample:{value:null},tSampleDepth:{value:null},uInverseViewProjection:{value:new ee},uBounds:{value:Array.from({length:Bt},()=>new ae)},uBoundsCount:{value:0},uRefresh:{value:!1},uResetAll:{value:!1},uWeights:{value:new Float32Array(Bt).fill(1)}},depthTest:!1,depthWrite:!1,blending:Si});compositeMaterial=new tr({glslVersion:Gr,vertexShader:Co,fragmentShader:uf,uniforms:{tColor:{value:null},tDepth:{value:null},uOutputDither:{value:!1}},dithering:!0,transparent:!0,blending:jo,depthTest:!0,depthFunc:tc,depthWrite:!0});quad=new jr(new ys(2,2),this.blendMaterial);referenceTarget=null;sampleTarget=null;readTarget=null;writeTarget=null;pages=new Map;stateKey="";targetKey="";cursor=0;totalSamples=1;broken=!1;disposed=!1;allocatedBytes=0;lastFallbackReason=null;presentation;publishedStateKeys=new Map;publicationRetryMs=250;ownsPresentation;get pageProgress(){return[...this.pages].map(([e,r])=>({id:e,samples:r.samples,totalSamples:this.totalSamples,ready:r.page.ready!==!1,published:this.publishedStateKeys.get(e)===JSON.stringify([this.stateKey,r.page.revision])}))}get memoryBytes(){return this.allocatedBytes+this.presentation.memoryBytes}get fallbackReason(){return this.lastFallbackReason}render(e,r,i){var C,D;if(this.disposed)return this.fallback(et.disposed);if(this.broken)return this.fallback(et.renderer);if(!i.active)return this.stateKey="",this.lastFallbackReason=et.inactive,null;const{width:n,height:s,samples:a}=i,o=xs((C=i.options)==null?void 0:C.format),c=((D=i.options)==null?void 0:D.msaaSamples)??rc.msaaSamples,l=n*s,u=i.visibilityOnly?Jt:kr,d=i.visibilityOnly?1:4,p=l*(2*(o.bytesPerPixel*d/4+4)+2*o.accumulationBytesPerPixel*d/4);if(!Number.isInteger(n)||n<1||!Number.isInteger(s)||s<1||!Number.isInteger(a)||a<1||n>this.renderer.capabilities.maxTextureSize||s>this.renderer.capabilities.maxTextureSize)return this.fallback(et.dimensions);if(i.maxRenderTargetPixels!==void 0&&(!(i.maxRenderTargetPixels>0)||l>i.maxRenderTargetPixels)||p+this.presentation.memoryBytes>_i)return this.fallback(et.budget);if(o.format!==kr)return this.fallback(et.format);if(c!==0)return this.fallback(et.msaa);if(!r.supportsOpaqueAccumulation)return this.fallback(et.receivers);const f=r.accumulationPages.map(L=>{var $;return{...L,ready:L.ready!==!1&&((($=i.isPageReady)==null?void 0:$.call(i,L.id))??!0)}});if(f.length===0||f.length>Bt)return this.fallback(et.pages);this.lastFallbackReason=null;const h=this.renderer,y=h.getRenderTarget(),v=h.getActiveCubeFace(),g=h.getActiveMipmapLevel(),x=h.getClearColor(new ke),A=h.getClearAlpha(),I=h.autoClear,E=h.getViewport(new ae),O=h.getScissor(new ae),M=h.getScissorTest();try{h.autoClear=!1;const L=JSON.stringify([n,s,o.type,o.accumulationType,u]);if(this.targetKey!==L){this.releaseTargets();const B={type:o.type,format:u,minFilter:Pe,magFilter:Pe,depthBuffer:!0,samples:0};this.referenceTarget=new qe(n,s,{...B,depthTexture:new ir(n,s,Ht)}),this.sampleTarget=new qe(n,s,{...B,depthTexture:new ir(n,s,Ht)});const Z={type:o.accumulationType,format:u,minFilter:Pe,magFilter:Pe,depthBuffer:!1};this.readTarget=new qe(n,s,Z),this.writeTarget=new qe(n,s,Z),this.targetKey=L,this.allocatedBytes=p}const $=JSON.stringify([i.viewKey,i.visibilityOnly?0:i.styleEpoch,a,L]),Y=this.stateKey!==$,F=new Set(f.map(({id:B})=>B)),oe=[...this.pages.values()].filter(({page:B})=>!F.has(B.id)).map(({page:B})=>B),V=[...Y?f:f.filter(B=>{var N;const Z=(N=this.pages.get(B.id))==null?void 0:N.page;return(Z==null?void 0:Z.revision)!==B.revision||(Z==null?void 0:Z.ready)===!1&&B.ready}),...oe].flatMap(B=>[B.screenBounds,...this.pages.has(B.id)?[this.pages.get(B.id).page.screenBounds]:[]]),X=Y?f:f.filter(B=>V.some(Z=>this.overlaps(B.screenBounds,Z)));this.blendMaterial.uniforms.uInverseViewProjection.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).invert(),Y&&(this.pages.clear(),this.cursor=0);for(const B of oe)this.pages.delete(B.id);for(const B of X)this.publishedStateKeys.delete(B.id);X.length>0&&(this.publicationRetryMs=250),this.cursor%=Math.max(1,f.length);for(const B of f){const Z=this.pages.get(B.id);Z?Z.page=B:this.pages.set(B.id,{page:B,samples:0})}if(this.totalSamples=a,X.length>0||oe.length>0){this.clearTarget(this.referenceTarget),r.renderSample(e,0,a),this.blend(X,!0,Y,X.map(()=>1));for(const B of X)this.pages.get(B.id).samples=1}else{const B=[...this.pages.values()],Z=performance.now(),N=i.maxPagesPerFrame??4,G=Number.isFinite(N)?Math.min(Bt,Math.max(1,Math.floor(N))):4,me=i.maxFrameCpuMilliseconds??4,Ce=Number.isFinite(me)?Math.max(0,me):4;let ce=0;do{const Ie=[],ge=this.cursor;for(let k=0;k<B.length;k+=1){const ze=(ge+k)%B.length,ne=B[ze];if(!(ne.samples>=a||ne.page.ready===!1)){if(Ie.length===0&&this.clearTarget(this.sampleTarget),!r.renderPageSample(e,ne.page.id,ne.samples,a))return this.fallback(et.pages);if(Ie.push(ne),ce+=1,this.cursor=(ze+1)%B.length,ce>=G||performance.now()-Z>=Ce)break}}if(Ie.length===0)break;this.blend(Ie.map(({page:k})=>k),!1,!1,Ie.map(k=>1/(k.samples+1)));for(const k of Ie)k.samples+=1}while(ce<G&&performance.now()-Z<Ce)}this.stateKey=$,h.setRenderTarget(y,v,g),h.setViewport(E),h.setScissor(O),h.setScissorTest(M),this.quad.material=this.compositeMaterial;const K=[...this.pages.values()].every(B=>B.samples>=a);this.compositeMaterial.uniforms.tColor.value=K?this.readTarget.texture:this.referenceTarget.texture,this.compositeMaterial.uniforms.tDepth.value=this.referenceTarget.depthTexture,this.compositeMaterial.uniforms.uOutputDither.value=y===null,i.visibilityOnly||h.render(this.fullscreenScene,this.fullscreenCamera);let de=!1;for(const{page:B,samples:Z}of this.pages.values()){if(B.ready===!1||Z<a)continue;const N=JSON.stringify([$,B.revision]);if(this.publishedStateKeys.get(B.id)!==N)try{this.presentation.publish(this.readTarget,this.referenceTarget,e,B,a)?this.publishedStateKeys.set(B.id,N):de=!0}catch(G){de=!0,console.error("[shadow-simulation] retaining previous corridor capture after copy failure",G)}}for(const B of this.publishedStateKeys.keys())F.has(B)||this.publishedStateKeys.delete(B);const te=[...this.pages.values()].reduce((B,{page:Z,samples:N})=>{const G=Z.ready!==!1&&this.publishedStateKeys.get(Z.id)===JSON.stringify([$,Z.revision]);return B+(G?a:Math.min(N,a-1))},0),Se=de?this.publicationRetryMs:void 0;return this.publicationRetryMs=de?Math.min(4e3,this.publicationRetryMs*2):250,{progress:te/(this.pages.size*a),settled:te===this.pages.size*a,...Se===void 0?{}:{retryAfterMs:Se},needsRepaint:[...this.pages.values()].some(B=>B.samples<a&&B.page.ready!==!1)}}catch(L){return this.broken=!0,console.error("[shadow-simulation] corridor accumulation failed; using direct rendering",L),this.fallback(et.renderer)}finally{h.autoClear=I,h.setClearColor(x,A),h.setRenderTarget(y,v,g),h.setViewport(E),h.setScissor(O),h.setScissorTest(M)}}overlaps(e,r){return e.x<=r.x+r.z&&e.x+e.z>=r.x&&e.y<=r.y+r.w&&e.y+e.w>=r.y}clearTarget(e){this.renderer.setRenderTarget(e),this.renderer.setClearColor(0,0),this.renderer.clear(!0,!0,!1)}blend(e,r,i,n){const s=this.blendMaterial.uniforms;s.tPrevious.value=this.readTarget.texture,s.tReference.value=this.referenceTarget.texture,s.tReferenceDepth.value=this.referenceTarget.depthTexture,s.tSample.value=this.sampleTarget.texture,s.tSampleDepth.value=this.sampleTarget.depthTexture,s.uBoundsCount.value=e.length,e.forEach(({receiverBounds:o},c)=>s.uBounds.value[c].set(o.min.x,o.min.z,o.max.x,o.max.z)),s.uRefresh.value=r,s.uResetAll.value=i,s.uWeights.value.set(n),this.quad.material=this.blendMaterial,this.renderer.setRenderTarget(this.writeTarget),this.renderer.render(this.fullscreenScene,this.fullscreenCamera);const a=this.readTarget;this.readTarget=this.writeTarget,this.writeTarget=a}releaseTargets(){var e;for(const r of[this.referenceTarget,this.sampleTarget,this.readTarget,this.writeTarget])(e=r==null?void 0:r.depthTexture)==null||e.dispose(),r==null||r.dispose();this.referenceTarget=null,this.sampleTarget=null,this.readTarget=null,this.writeTarget=null,this.stateKey="",this.targetKey="",this.allocatedBytes=0,this.pages.clear()}releaseScratch(e=!1){e?(this.stateKey="",this.pages.clear()):this.releaseTargets(),this.publishedStateKeys.clear(),this.cursor=0}fallback(e){return this.lastFallbackReason=e,this.releaseTargets(),null}dispose(){this.disposed||(this.disposed=!0,this.releaseTargets(),this.ownsPresentation&&this.presentation.dispose(),this.quad.geometry.dispose(),this.blendMaterial.dispose(),this.compositeMaterial.dispose())}}const Io=2e4;let hf=0;var Vo;class mf{enabled=ql((Vo=globalThis.location)==null?void 0:Vo.hostname);reportId=++hf;nextCorridorId=0;labels=new Map;pending=new Map;timer;context;observe(e,r){var s;if(!this.enabled)return;const i=performance.now();for(const{id:a}of e)this.labels.has(a)||this.labels.set(a,`C${this.reportId}.${++this.nextCorridorId}`);this.context={total:e.length,ready:e.filter(a=>a.ready).length,completed:e.filter(a=>a.published).length,samples:e.reduce((a,o)=>a+o.samples,0),activeId:r.activeId?this.labels.get(r.activeId):null,memoryBytes:r.memoryBytes,fallbackReason:r.fallbackReason,publicationRetries:(s=r.publicationRetries)==null?void 0:s.map(([a,o])=>({id:this.labels.get(a),attempts:o.attempts,retryInMs:Math.max(0,Math.round(o.retryAt-i))}))};const n=new Set(e.map(({id:a})=>a));for(const a of this.pending.keys())n.has(a)||this.pending.delete(a);for(const a of this.labels.keys())n.has(a)||this.labels.delete(a);for(const a of e){if(a.published){this.pending.delete(a.id);continue}const o=this.pending.get(a.id),c=!o||a.samples>o.progress.samples;this.pending.set(a.id,{progress:a,advancedAt:c?i:o.advancedAt,reported:c?!1:o.reported})}this.schedule()}pause(){clearTimeout(this.timer),this.timer=void 0,this.pending.clear()}schedule(){if(this.timer!==void 0)return;let e=1/0;for(const r of this.pending.values())r.reported||(e=Math.min(e,r.advancedAt+Io));Number.isFinite(e)&&(this.timer=setTimeout(()=>{var n;this.timer=void 0;const r=performance.now(),i=[];for(const s of this.pending.values())s.reported||r-s.advancedAt<Io||(s.reported=!0,i.push({...s.progress,id:this.labels.get(s.progress.id),file:(n=s.progress.id.match(/\/([^/"\\]+\.b3dm)/))==null?void 0:n[1],stalledMilliseconds:Math.round(r-s.advancedAt),waitingForReadiness:!s.progress.ready}));i.length>0&&console.warn("[shadow-simulation] corridors without progress for 20 seconds",JSON.stringify({corridors:i,scheduler:this.context})),this.schedule()},Math.max(0,e-performance.now())))}}class pf{constructor(e){this.renderer=e,this.presentation=new ol(e),this.scratch=new df(e,this.presentation)}presentation;scratch;captures=[];activeId=null;activeCapture=null;cursor=0;samples=1;disposed=!1;watchdog=new mf;publicationRetries=new Map;restoreOpportunities=new Map;allocationKey="";allocations=new Map;plans=new Map;get memoryBytes(){return this.scratch.memoryBytes}get fallbackReason(){return this.presentation.supportsCapture?this.scratch.fallbackReason:"receivers"}get capturePages(){return this.captures.map(({page:e})=>e)}get pageProgress(){const e=this.scratch.pageProgress;return this.captures.map(({page:r,plan:i,ready:n})=>{const s=n&&this.presentation.has(r,this.samples),a=e.find(({id:o})=>o===r.id);return{id:r.id,samples:s?this.samples:(a==null?void 0:a.samples)??0,totalSamples:this.samples,ready:n,published:s,limited:i.limited,width:i.width,height:i.height}})}updateCaptures(e,r,i,n=!0){var h;const s=nf(e),a=xs((h=i.options)==null?void 0:h.format),o=2*(a.bytesPerPixel/4+4)+2*a.accumulationBytesPerPixel/4+8,c=Math.max(1,Math.floor(Math.min(i.maxRenderTargetPixels??i.width*i.height,_i/2/o))),l=r.accumulationPages.map(y=>{const v=this.plans.get(y.id),g=(v==null?void 0:v.orientation)??s,x={groundTexelTargetMeters:y.groundTexelTargetMeters??1,maximumDimension:this.renderer.capabilities.maxTextureSize,maximumPixels:c},A=JSON.stringify([y.receiverBounds.min,y.receiverBounds.max,g.toArray(),x]),I=(v==null?void 0:v.inputs)===A?v.plan:rf(y.receiverBounds,g,x);return this.plans.set(y.id,{inputs:A,plan:I,orientation:g}),I.camera.layers.mask=e.layers.mask,{page:y,plan:I}}),u=l.find(({page:y})=>{var v;return this.activeId===y.id&&((v=this.activeCapture)==null?void 0:v.page.id)===y.id&&this.activeCapture.page.contentKey===JSON.stringify([y.contentKey??y.revision,this.activeCapture.plan.key])}),d=u?this.activeCapture.plan:null,p=JSON.stringify(l.map(({page:y,plan:v})=>[y.id,v.key,y.screenBounds.z*y.screenBounds.w]));if(p!==this.allocationKey){const y=new Map(tf(l.filter(({page:v})=>v.id!==(u==null?void 0:u.page.id)).map(({page:v,plan:g})=>({id:v.id,plan:g,screenArea:v.screenBounds.z*v.screenBounds.w})),fs-(d?d.width*d.height*8:0)));u&&d&&y.set(u.page.id,d),this.allocationKey=p,this.allocations=y}this.captures=l.map(({page:y,plan:v})=>{var I;const g=this.allocations.get(y.id)??v,x=JSON.stringify([y.contentKey??y.revision,g.key]),A=(!n||y.ready!==!1)&&(((I=i.isPageReady)==null?void 0:I.call(i,y.id))??!0);return{page:{...y,ready:A,captureKey:JSON.stringify([g.camera.quaternion.toArray(),g.width,g.height]),captureSize:{width:g.width,height:g.height},contentKey:x,revision:x,screenBounds:new ae(0,0,1,1)},plan:g,ready:A}});const f=new Set(this.captures.map(({page:y})=>y.id));for(const y of this.plans.keys())f.has(y)||this.plans.delete(y);for(const[y,v]of this.publicationRetries){const g=this.captures.find(({page:x})=>x.id===y);(!g||g.page.contentKey!==v.contentKey)&&this.publicationRetries.delete(y)}this.presentation.beginFrame(this.capturePages);for(const{page:y,plan:v}of this.captures)this.presentation.prepareRestore(y,i.samples,new ee().multiplyMatrices(v.camera.projectionMatrix,v.camera.matrixWorldInverse));i.active&&this.reportProgress()}reportProgress(){this.watchdog.enabled&&this.watchdog.observe(this.pageProgress,{activeId:this.activeId,memoryBytes:this.memoryBytes,fallbackReason:this.fallbackReason,publicationRetries:[...this.publicationRetries.entries()]})}yieldForRestore(e,r){if(!this.presentation.isRestorePending(e,r))return!1;const i=JSON.stringify([e.id,r]),n=e.contentKey??e.revision;if(this.restoreOpportunities.get(i)===n)return!1;if(this.restoreOpportunities.set(i,n),this.restoreOpportunities.size>1024){const s=this.restoreOpportunities.keys().next().value;s!==void 0&&this.restoreOpportunities.delete(s)}return!0}render(e,r,i){var p;if(this.disposed)return null;if(!i.active)return this.watchdog.pause(),null;if(this.samples=i.samples,this.updateCaptures(e,r,i),!this.presentation.supportsCapture)return this.scratch.releaseScratch(),this.activeId=null,null;const n=performance.now();let s,a=this.captures.find(({page:f})=>f.id===this.activeId);const o=a&&!a.ready&&this.captures.some(({page:f,ready:h})=>h&&f.id!==(a==null?void 0:a.page.id)&&!this.presentation.has(f,i.samples));if((!a||o||this.presentation.has(a.page,i.samples))&&(this.scratch.releaseScratch(!0),this.activeId=null,a=void 0),a){const f=this.publicationRetries.get(a.page.id);f&&f.retryAt>n&&(s=Math.ceil(f.retryAt-n))}if(!a&&this.captures.length>0)for(let f=0;f<this.captures.length;f+=1){const h=(this.cursor+f)%this.captures.length,y=this.captures[h];if(!y.ready||this.presentation.has(y.page,i.samples)||this.yieldForRestore(y.page,i.samples))continue;const v=this.publicationRetries.get(y.page.id);if(v&&v.retryAt>n){s=Math.min(s??1/0,Math.ceil(v.retryAt-n));continue}a=y,s=void 0,this.activeId=y.page.id,this.activeCapture=y,this.cursor=(h+1)%this.captures.length;break}let c=null;if(a!=null&&a.ready&&s===void 0){this.activeCapture=a;const{page:f,plan:h}=a,y=(v,g,x)=>r.renderPageSample(v,f.id,g,x,f.screenBounds);if(c=this.scratch.render(h.camera,{accumulationPages:[f],supportsOpaqueAccumulation:r.supportsOpaqueAccumulation,renderSample:y,renderPageSample:(v,g,x,A)=>y(v,x,A)},{...i,width:h.width,height:h.height,viewKey:h.key,visibilityOnly:!0,isPageReady:void 0,maxPagesPerFrame:i.maxPagesPerFrame??4}),c!=null&&c.settled)this.publicationRetries.delete(f.id),this.scratch.releaseScratch(!0),this.activeId=null;else if((c==null?void 0:c.retryAfterMs)!==void 0){const v=(((p=this.publicationRetries.get(f.id))==null?void 0:p.attempts)??0)+1;s=Math.max(250,c.retryAfterMs);const g=v>=3;g&&(s=Math.max(1e3,s)),this.publicationRetries.set(f.id,{contentKey:f.contentKey,attempts:g?0:v,retryAt:n+s}),g&&(this.scratch.releaseScratch(),this.activeId=null,this.captures.some(({page:x,ready:A})=>{var I;return A&&x.id!==f.id&&!this.presentation.has(x,i.samples)&&(((I=this.publicationRetries.get(x.id))==null?void 0:I.retryAt)??0)<=n})&&(s=void 0))}if(!c)return null}!this.activeId&&!this.captures.some(({page:f,ready:h})=>h&&!this.presentation.has(f,i.samples))&&this.scratch.releaseScratch();const l=this.pageProgress;this.reportProgress();const u=l.reduce((f,h)=>f+(h.published?i.samples:Math.min(h.samples,i.samples-1)),0),d=l.length*i.samples;return{progress:d>0?u/d:1,settled:d===u,needsRepaint:l.some(f=>f.ready&&!f.published)&&s===void 0,...s===void 0?{}:{retryAfterMs:s}}}renderHard(e,r,i){var O;if(this.disposed||!i.active)return{published:0,needsRepaint:!1};if(this.updateCaptures(e,r,{...i,samples:1},i.isPageReady===void 0),!r.supportsOpaqueAccumulation||!this.presentation.supportsCapture||!this.renderer.extensions.has("EXT_color_buffer_float"))return{published:0,needsRepaint:!1};const n=new Map(this.captures.map(({page:M})=>[M.id,this.presentation.getCapturedSize(M.id)])),s=this.captures.reduce((M,{page:C,plan:D})=>{const L=n.get(C.id);return M+Math.max(D.width*D.height,L?L.width*L.height:0)*8},0)>fs,a=({page:M,plan:C})=>{const D=n.get(M.id);return D?(D.width*D.height-C.width*C.height)*8:0},o=this.captures.filter(({page:M,plan:C,ready:D})=>{if(!D)return!1;const L=n.get(M.id);return this.presentation.hasAtLeast(M,1)&&(!s||!L||L.width*L.height<=C.width*C.height)?!1:!(L&&L.samples>1&&!s&&(L.width!==C.width||L.height!==C.height)&&this.presentation.canReplay(M))});s&&o.sort((M,C)=>a(C)-a(M));const c=o.find(({page:M})=>!this.yieldForRestore(M,1));if(!c)return{published:0,needsRepaint:o.length>0};const{page:l,plan:u}=c;if(s&&this.presentation.hasAtLeast(l,1)&&a(c)>0){const M=n.get(l.id),C=Math.max(u.width,Math.ceil(M.width/2))*Math.max(u.height,Math.ceil(M.height/2))*8;if(this.memoryBytes+C>_i)return{published:0,needsRepaint:!1,retryAfterMs:1e3};try{const D=this.presentation.downsample(l,u.width,u.height);return{published:D?1:0,needsRepaint:D,...D?{}:{retryAfterMs:1e3}}}catch{return{published:0,needsRepaint:!1,retryAfterMs:1e3}}}if(this.memoryBytes+u.width*u.height*16>_i)return{published:0,needsRepaint:!1,retryAfterMs:1e3};const d=this.renderer,p=d.getRenderTarget(),f=d.getActiveCubeFace(),h=d.getActiveMipmapLevel(),y=d.getViewport(new ae),v=d.getScissor(new ae),g=d.getScissorTest(),x=d.autoClear,A=d.getClearColor(new ke),I=d.getClearAlpha(),E=new qe(u.width,u.height,{type:_t,format:Jt,minFilter:Pe,magFilter:Pe,samples:0,depthTexture:new ir(u.width,u.height,Ht)});try{d.initRenderTarget(E),d.autoClear=!1,d.setRenderTarget(E),d.setViewport(new ae(0,0,u.width,u.height)),d.setScissorTest(!1),d.setClearColor(0,0),d.clear(!0,!0,!1);const C=r.renderPageSample(u.camera,l.id,0,1,l.screenBounds)&&this.presentation.publish(E,E,u.camera,l,1);return{published:C?1:0,needsRepaint:C&&o.length>1,...C?{}:{retryAfterMs:1e3}}}catch(M){return console.warn("[shadow-simulation] retaining completed corridor after hard-stage capture failure",M),{published:0,needsRepaint:!1,retryAfterMs:1e3}}finally{d.setRenderTarget(p,f,h),d.setViewport(y),d.setScissor(v),d.setScissorTest(g),d.setClearColor(A,I),d.autoClear=x,(O=E.depthTexture)==null||O.dispose(),E.dispose()}}pausePending(){this.watchdog.pause()}cancelPending(){this.watchdog.pause(),this.activeId!==null&&this.scratch.releaseScratch(),this.activeId=null,this.publicationRetries.clear(),this.restoreOpportunities.clear()}dispose(){this.disposed||(this.disposed=!0,this.watchdog.pause(),this.scratch.dispose(),this.presentation.dispose(),this.captures=[],this.plans.clear(),this.allocations=new Map,this.publicationRetries.clear(),this.restoreOpportunities.clear())}}const ff=750,gf=5e3,Do=new Set,vf=t=>{const e=Kl({assetUrl:t,production:!0});let r=null,i=!1,n=!1,s=0,a=null;const o=()=>{if(r&&(r.onmessage=null,r.onerror=null,r.onmessageerror=null,r.terminate(),r=null),a){const d=a;a=null,clearTimeout(d.timer),d.finish(null)}},c=()=>{n=!0,o()},l=(d,p=[])=>{if(!e||i||n||a||typeof Worker>"u")return Promise.resolve(null);try{return r||(r=new Worker(new URL("https://carma-dev-deployments.github.io/geoportal/assets/shadow-corridor-cache.worker-CZjAKBcr.js",import.meta.url),{type:"module"}),r.onerror=c,r.onmessageerror=c,r.onmessage=f=>{var y;if(!a||((y=f.data)==null?void 0:y.id)!==a.id)return;const h=a;a=null,clearTimeout(h.timer),h.finish(f.data)}),new Promise(f=>{const h=setTimeout(c,d.operation===gi.read?ff:gf);a={id:d.id,timer:h,finish:f};try{r.postMessage(d,p)}catch{c()}})}catch{return c(),Promise.resolve(null)}},u={cancelPending:o,get enabled(){return!!(e&&!i&&!n&&typeof Worker<"u")},get busy(){return a!==null},async read(d){const p=Ye(d);if(!p)return null;const f=await l({id:++s,producerAssetUrl:e??"",identity:d,operation:gi.read}),h=f==null?void 0:f.record;return!i&&(h==null?void 0:h.schema)===Bi.schema&&Ye(h.identity)===p&&bo(h)?h:null},async write(d,p,f){if(!Ye(d)||!bo(p))return!1;const h=[p.visibility,p.depth];if(h.some(v=>!(v.buffer instanceof ArrayBuffer)||v.byteOffset!==0||v.byteLength!==v.buffer.byteLength))return!1;const y=await l({id:++s,producerAssetUrl:e??"",identity:d,operation:gi.write,capture:p,costs:f},[...new Set(h.map(v=>v.buffer))]);return!i&&(y==null?void 0:y.written)===!0},async writePacked(d,p,f){if(!Ye(d)||!sf(p)||!(p.rgba.buffer instanceof ArrayBuffer)||p.rgba.byteOffset!==0||p.rgba.byteLength!==p.rgba.buffer.byteLength)return!1;const h=await l({id:++s,producerAssetUrl:e??"",identity:d,operation:gi.writePacked,capture:p,costs:f},[p.rgba.buffer]);return!i&&(h==null?void 0:h.written)===!0},dispose(){i=!0,o(),Do.delete(u)}};return Do.add(u),u};class yf{constructor(e,r,i){this.scene=e,this.renderer=r,this.host=i,this.frameCache=new Uu(r),this.pages=new Zp(e,r,i.maximumMapSize**2*8*2,i.maximumMapSize,i.frame),this.accumulation=new pf(r),i.worldBasis&&i.corridorRevision&&i.dateTimeKey&&this.accumulation.presentation.setPersistence({cache:this.persistentCache,identity:(n,s)=>{var u,d,p;const a=this.pages.getPageGeometry(n.id),o=(u=i.dateTimeKey)==null?void 0:u.call(i);if(!a||!o||!n.captureKey)return null;const c=s===1?(d=i.receiverStageError)==null?void 0:d.call(i,n.receiverBounds):void 0,l=(p=i.corridorRevision)==null?void 0:p.call(i,a.casterBounds,c,n.receiverBounds);return l?{source:"shared-scene-corridor-v2",dateTime:o,corridor:n.id,resolution:JSON.stringify([a.width,a.height,n.captureKey]),geometryFingerprint:l,samples:s}:null},worldBasis:i.worldBasis,runIdleRender:i.runIdleRender,requestRepaint:i.requestRepaint})}pages;viewKey="";idleStats=null;accumulation;persistentCache=vf(import.meta.url);accumulationSettled=!1;viewport=new Ct(1,1);lastFrame=null;frameCache;presentedPageIds=new Set;casterRevisionsDirty=!0;casterRevisionCursor=0;hardRetryTimer=null;update(e,r,i,n,s=r.renderCamera){this.viewport.copy(r.viewport);const a=JSON.stringify([e.map(({id:o,bounds:c,receiverObjectId:l})=>[o,c.min,c.max,l]),s.projectionMatrix.elements,s.matrixWorldInverse.elements,r.viewport,i,n]);a!==this.viewKey&&(this.pages.setView(e,s,r.viewport,n,i,this.host.receiverBiasLimit),this.viewKey=a,this.casterRevisionsDirty=!0,this.casterRevisionCursor=0)}updatePresentation(e,r=e.renderCamera){this.viewport.copy(e.viewport),this.pages.updatePresentation(r)}invalidateContent(e){(e==null?void 0:e.length)!==0&&(this.casterRevisionsDirty=!0,this.casterRevisionCursor=0,this.frameCache.invalidate(),e?e.length>0&&this.pages.invalidateCasters(e):this.pages.clearCache())}async prewarm({cells:e,frame:r,lighting:i,targetPixels:n,samples:s,prepare:a,signal:o,yieldToInput:c=Jp,planningCamera:l}){if(o.aborted)return null;this.idleStats=null,this.pages.setPrewarmView(e,l??r.renderCamera,r.viewport,n,i,s);try{return this.idleStats=await Qp({pages:this.pages.prewarmPages,signal:o,prepare:a,yieldToInput:c,render:(u,d,p)=>{if(d!=null&&d.parent)throw new Error("Idle caster lease must own an unmounted group");const f=this.host.light.visible;this.host.light.visible=!1,d&&this.scene.add(d);try{let h=null;const y=()=>{h=this.pages.prewarmNext(r.renderCamera,u,{signal:p})};return this.host.runIdleRender?this.host.runIdleRender(y):y(),h??{pageId:u,rendered:0,cachedSamples:0,totalSamples:s,complete:!1,budgetLimited:!1,aborted:!0}}finally{d&&this.scene.remove(d),this.host.light.visible=f}}}),this.idleStats}finally{this.pages.clearPrewarmView()}}renderProgressive(e,r){if(this.lastFrame=r,!r.active)return this.pausePending(),null;if(this.pages.accumulationPages.length===0)return this.accumulationSettled=!1,null;const i=this.renderWithHost(e,()=>{const a=this.captureHard(e);if(this.casterRevisionsDirty&&this.host.corridorRevision)return null;const o=this.accumulation.presentation.capture(this.scene,()=>this.accumulation.render(e,this.pages,{...r,visibilityOnly:!0,maxPagesPerFrame:Math.min(r.samples,64),maxFrameCpuMilliseconds:r.maxFrameCpuMilliseconds??2,isPageReady:c=>this.isPageReady(c,!1)}));return o&&this.renderContent(e,null,r.samples),o&&{...o,settled:o.settled&&!a.needsRepaint,needsRepaint:o.needsRepaint||a.needsRepaint}});if(!i)return this.accumulationSettled=!1,null;const n="retryAfterMs"in i?i.retryAfterMs:void 0;n!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{var a,o;this.hardRetryTimer=null,(o=(a=this.host).requestRepaint)==null||o.call(a)},Math.max(1,n)));const s=i.settled&&!this.accumulationSettled;return this.accumulationSettled=i.settled,{...i,settled:s}}render(e,r,i,n=!0){return this.pages.accumulationPages.length===0?!1:(this.renderWithHost(e,()=>{n&&this.captureHard(e),this.renderContent(e,r,i,!n)}),!0)}cancelPending(e=!1){this.accumulation.cancelPending(),e&&this.accumulation.presentation.beginSolarTransition(),this.pausePending()}pausePending(){this.accumulation.pausePending(),this.hardRetryTimer!==null&&(globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null),this.accumulationSettled=!1}isPageReady(e,r){var n,s;const i=this.pages.getPageGeometry(e);return i?!this.host.isCorridorReady||this.host.isCorridorReady(i.casterBounds,r?(s=(n=this.host).receiverStageError)==null?void 0:s.call(n,i.receiverBounds):void 0,i.receiverBounds):!1}captureHard(e){var i,n,s,a,o,c;if(this.casterRevisionsDirty&&this.host.corridorRevision){const l=this.pages.accumulationPages,u=performance.now();let d=0;for(;this.casterRevisionCursor<l.length;){if(d>=4||d>0&&performance.now()-u>=4)return(n=(i=this.host).requestRepaint)==null||n.call(i),{published:0,needsRepaint:!0};const p=l[this.casterRevisionCursor++];d+=1;const f=this.pages.getPageGeometry(p.id);if(!f)continue;const h=this.host.corridorRevision(f.casterBounds,(a=(s=this.host).receiverStageError)==null?void 0:a.call(s,f.receiverBounds),f.receiverBounds);this.pages.setCasterRevision(p.id,h)&&this.frameCache.invalidate()}this.casterRevisionsDirty=!1,this.casterRevisionCursor=0}const r=this.accumulation.presentation.capture(this.scene,()=>{var l;return this.accumulation.renderHard(e,this.pages,{...this.lastFrame,width:this.viewport.x,height:this.viewport.y,viewKey:this.viewKey,styleEpoch:((l=this.lastFrame)==null?void 0:l.styleEpoch)??0,samples:1,active:!0,isPageReady:u=>this.isPageReady(u,!0)})});return r.needsRepaint&&((c=(o=this.host).requestRepaint)==null||c.call(o)),r.retryAfterMs!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{var l,u;this.hardRetryTimer=null,(u=(l=this.host).requestRepaint)==null||u.call(l)},r.retryAfterMs)),r}renderContent(e,r,i,n=!1){var u,d,p,f,h;const s=this.accumulation.capturePages;this.accumulation.presentation.beginFrame(s);const a=s.map(y=>{const v=this.accumulation.presentation.canPresent(y);return{page:y,replay:v,ready:v||(!this.host.corridorRevision||!this.casterRevisionsDirty)&&this.isPageReady(y.id,!0)}});let o=!1;const c=()=>{this.presentedPageIds.clear();const y=this.host.light.visible,v=r===null&&a.some(({replay:g})=>g);this.host.light.visible=!0;try{let g=new Set;r===null?g=this.accumulation.presentation.renderNative(this.scene,a.filter(x=>x.replay).map(x=>x.page),()=>this.renderer.render(this.scene,e)):this.renderer.render(this.scene,e);for(const{page:x,replay:A,ready:I}of a){if(!I)continue;if(g.has(x.id)){this.presentedPageIds.add(x.id);continue}if(r===null&&!A){this.presentedPageIds.add(x.id);continue}if(n&&!A){this.presentedPageIds.add(x.id);continue}const E=n||v&&A;this.host.light.visible=E,this.accumulation.presentation.render(this.scene,x,i,()=>E?this.pages.renderPageColor(e,x.id):this.pages.renderPageSample(e,x.id,r??0,r===null?1:i))?this.presentedPageIds.add(x.id):o=!0}}finally{this.host.light.visible=y}};if((u=this.lastFrame)!=null&&u.active&&r===null&&this.accumulation.presentation.supportsCapture){const y=JSON.stringify([this.viewKey,e.projectionMatrix.elements,e.matrixWorldInverse.elements,e.layers.mask,this.lastFrame.styleEpoch,this.lastFrame.presentationRevision??"",((p=(d=this.host).visualEpoch)==null?void 0:p.call(d))??0,this.accumulation.presentation.revision,a.map(({page:v,replay:g,ready:x})=>[v.id,v.contentKey??v.revision,g,x])]);this.frameCache.render(y,this.lastFrame.width,this.lastFrame.height,c),o&&this.frameCache.invalidate()}else this.frameCache.invalidate(),c();const l=a.filter(({page:y,replay:v})=>this.presentedPageIds.has(y.id)&&(this.accumulation.presentation.hasAtLeast(y,1)||!v&&(r===null||i===1))).map(({page:y})=>y);l.length>0&&((h=(f=this.host).onPresentedPages)==null||h.call(f,l,s))}renderWithHost(e,r){const{renderer:i,host:n}=this,s=n.light.visible,a=n.sky.visible,o=n.overlay.visible,c=i.autoClear;n.light.visible=!1,i.autoClear=!1;try{a&&this.renderHostObject(n.sky,e),n.sky.visible=!1,n.overlay.visible=!1;const l=r();return l!==null&&o&&(n.overlay.visible=!0,this.renderHostObject(n.overlay,e)),l}finally{i.autoClear=c,n.light.visible=s,n.sky.visible=a,n.overlay.visible=o}}renderHostObject(e,r){const i=this.scene.children.filter(n=>n!==e&&n.visible);for(const n of i)n.visible=!1;try{this.renderer.render(this.scene,r)}finally{for(const n of i)n.visible=!0}}get pageLevels(){return this.pages.pageLevels}get stats(){return{...this.pages.stats,framePresentation:this.frameCache.stats,corridorAccumulation:{retained:this.accumulation.presentation.stats,pageSamples:this.accumulation.pageProgress,memoryBytes:this.accumulation.memoryBytes,fallbackReason:this.accumulation.fallbackReason},...this.idleStats?{idlePrewarm:this.idleStats}:{},...this.host.auditCorridors?{corridorAudit:this.host.auditCorridors(this.pages.accumulationPages.flatMap(e=>{const r=this.pages.getPageGeometry(e.id);return r?[{id:e.id,casterBounds:r.casterBounds,receiverBounds:r.receiverBounds}]:[]}))}:{}}}dispose(){this.hardRetryTimer!==null&&globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null,this.accumulation.dispose(),this.frameCache.dispose(),this.persistentCache.dispose(),this.pages.dispose()}}function Sf(){const t=new WeakSet;return e=>{let r=!1;for(const i of e)if(!(!i.providesTerrain||!i.hasRenderableContent)&&(r=!0,t.has(i)||i.hasRenderableContent()))return t.add(i),!1;return r}}const jn=(t,e,r)=>JSON.stringify([t.min.toArray(),t.max.toArray(),e,r==null?void 0:r.min.toArray(),r==null?void 0:r.max.toArray()]),wf=(t,e)=>{const r=new Map(t.map(s=>[s.id,s])),i=[],n=s=>i.push(new Fe(new _(...s.minimum),new _(...s.maximum)));for(const s of e){const a=r.get(s.id);a&&s.minimum.every((c,l)=>c===a.minimum[l])&&s.maximum.every((c,l)=>c===a.maximum[l])||(a&&n(a),n(s)),r.delete(s.id)}for(const s of r.values())n(s);return i},Tf=(t,e,r)=>{const i=new Set(r.map(({id:n})=>n));return t.filter(n=>{if(n.loadReason===rr.SHADOW)return!1;const s=e.filter(({bounds:a})=>n.minimum[0]<a.max.x&&n.maximum[0]>a.min.x&&n.minimum[2]<a.max.z&&n.maximum[2]>a.min.z);return s.length>0&&s.every(({id:a})=>i.has(a))}).map(({id:n})=>n)},_f=(t,e,r)=>{if(![t,e,r].every(Number.isFinite)||r<=0)throw new RangeError("Invalid shared-scene Mercator basis");return new ee().set(r,0,0,t,0,0,r,e,0,r,0,0,0,0,0,1)},No=(t,e,r)=>Xl(e.reduce((i,n)=>{if(n.loadReason===rr.SHADOW)return i;const[s,,a]=n.minimum,[o,,c]=n.maximum;return s<t.max.x&&o>t.min.x&&a<t.max.z&&c>t.min.z&&Number.isFinite(n.errorPixels)?Math.max(i,n.errorPixels):i},r),r),xf=({stageErrorPixels:t,targetErrorPixels:e,groundTexelTargetMeters:r,finalBiasMeters:i,maximumCoarseBiasMeters:n,metersPerPixel:s=0})=>{const a=Math.max(i,Math.min(n,Math.max(0,s)*.1)),o=Math.max(1,Math.min(n/i,t/Math.max(e,.25)));return Math.max(a,Math.min(n,i*o,Math.max(i,r*2)))},Ef=({id:t,casterBounds:e,sunElevationDegrees:r,regions:i,volumes:n})=>{const s=new Set(i.flatMap(u=>u.selectedTileIds)),a=new Map(n.map(u=>[u.id,u])),o=[],c=[];let l=0;for(const u of s){const d=a.get(u);if(!d){o.push(u);continue}d.loadReason===rr.SHADOW&&(l+=1),e.intersectsBox(new Fe(new _(...d.minimum),new _(...d.maximum)))||c.push(u)}return{id:t,ready:i.length>0&&i.every(u=>u.ready),selectedTiles:s.size,offscreenTiles:l,reviewCount:r>=10&&s.size>10,nearHorizon:r<10,exactPrismTested:i.length>0&&i.every(u=>u.receiverPrismTested),visitedNodes:i.reduce((u,d)=>u+d.visitedNodes,0),broadPhaseNodes:i.reduce((u,d)=>u+d.broadPhaseNodes,0),rejectedPrismNodes:i.reduce((u,d)=>u+d.rejectedPrismNodes,0),missingPublishedVolumes:o,outsideEnvelope:c,selectedTileIds:[...s].sort()}},Rf=1024,bf=2048,Af=4096,Mf=1e6,Cf=2e6,Po=(t,e=Ql())=>{const r=Math.max(256,Math.floor(t)),i=Zl(e);return i===ya.PHONE?{maxShadowMapSize:Math.min(r,Rf),maxAccumulationPixels:Mf}:i===ya.TABLET?{maxShadowMapSize:Math.min(r,bf),maxAccumulationPixels:Cf}:{maxShadowMapSize:Math.min(r,Af),maxAccumulationPixels:Number.POSITIVE_INFINITY}},If=(t,e)=>{if(t===Number.POSITIVE_INFINITY)return t;const r=xs(e.format),i=e.msaaSamples??rc.msaaSamples,n=2*(r.bytesPerPixel+4)*(1+Math.max(0,i))+3*r.accumulationBytesPerPixel;return Math.min(t,Math.floor(256*1024*1024/n))},Oo=(t,e=Es,r=2560*1440,i=1)=>Math.floor(Math.max(256**2,Math.min(t**2,Mt[e].depthSize**2*(Number.isFinite(r)&&r>0?r/(2560*1440):1)*i**2))),Lo=new WeakMap,Df=t=>{const e=Lo.get(t);if(e)return e;const r=t.getContext(),i=r.getInternalformatParameter(r.RENDERBUFFER,r.DEPTH_COMPONENT24,r.SAMPLES),n=a=>[0,...Array.from(r.getInternalformatParameter(r.RENDERBUFFER,a,r.SAMPLES)).filter(o=>i.includes(o))],s={maxTextureSize:t.capabilities.maxTextureSize,maxRenderbufferSize:r.getParameter(r.MAX_RENDERBUFFER_SIZE),hdrSamples:n(r.RGBA16F),sdrSamples:n(r.RGBA8)};return Lo.set(t,s),s},Nf=(t,e)=>{if(t.shadowBufferFormat===Qt.HDR_32)return 0;const r=t.shadowMsaaSamples===Jl?1/0:t.shadowMsaaSamples;return Math.max(0,...e.filter(i=>Number.isFinite(i)&&i<=r))},Et=new WeakMap,cl=t=>{let e=Et.get(t);return e||(e={snapshot:null,listeners:new Set,demandListeners:new Set},Et.set(t,e)),e},Ng=t=>{var e;return((e=Et.get(t))==null?void 0:e.snapshot)??null},Pg=(t,e)=>{const r=cl(t),i=r.listeners.size===0;if(r.listeners.add(e),i)for(const n of r.demandListeners)n(!0);return()=>{if(!(!r.listeners.delete(e)||r.listeners.size>0)){r.snapshot=null;for(const n of r.demandListeners)n(!1);r.demandListeners.size===0&&Et.delete(t)}}},Pf=(t,e)=>{const r=cl(t);return r.demandListeners.add(e),r.listeners.size>0&&e(!0),()=>{r.demandListeners.delete(e),r.listeners.size===0&&r.demandListeners.size===0&&Et.delete(t)}},gs=t=>{var e;return(((e=Et.get(t))==null?void 0:e.listeners.size)??0)>0},Og=(t,e)=>{const r=Et.get(t);if(r!=null&&r.listeners.size){r.snapshot=e;for(const i of r.listeners)i()}},$n=t=>{const e=Et.get(t);if(e){e.snapshot=null;for(const r of e.listeners)r();e.listeners.size===0&&e.demandListeners.size===0&&Et.delete(t)}};let vs;const Lg=t=>{vs=t},Of=(...t)=>{const[e]=t;let r,i=!1,n=!1,s=null;const a=()=>{if(!(n||!gs(e)))return!r&&vs&&(r=vs(...t)),!r&&!i&&(i=!0,Yr(()=>import("./shadow-projection-debug-publisher-B45rU3rr.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10])).then(o=>{n||!gs(e)||(r=o.createShadowProjectionDebugPublisher(...t),r.setSnapshot(s),r.publish())}).catch(o=>{n||console.error("Unable to load shadow diagnostics",o)}).finally(()=>{i=!1})),r};return{publish:()=>{var o;return(o=a())==null?void 0:o.publish()},setSnapshot(o){var c;s=o,(c=a())==null||c.setSnapshot(o)},markStale:()=>{var o;return(o=a())==null?void 0:o.markStale()},reset(){s=null,r==null||r.reset()},dispose(){n=!0,s=null,r==null||r.dispose()}}},Fo=.01,Lf=500,Yn=1500,qn=(t=Es)=>({lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:Mt[t].targetFps?1e3/Mt[t].targetFps:0,targetFrameMs:Mt[t].targetFps?1e3/Mt[t].targetFps:0,depthScale:1,trial:null,adaptationBlocked:!1}),Kn=(t,e,r,{enabled:i=!0,allowCadenceReduction:n=!0}={})=>{var y,v;if(t.targetFrameMs===0)return t;if(!i)return t.lastFrameMs===null&&t.updateIntervalMs===t.targetFrameMs&&t.depthScale===1&&!t.adaptationBlocked?t:{...t,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:t.targetFrameMs,depthScale:1,trial:null,adaptationBlocked:!1};if(!r||!Number.isFinite(e))return t.lastFrameMs===null?t:{...t,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,depthScale:1,trial:null,adaptationBlocked:!1};const s=t.lastFrameMs===null?0:e-t.lastFrameMs;if(s<=0)return{...t,lastFrameMs:e};const a=t.sampleDurationMs+s,o=t.sampleCount+1;if(a<Lf)return{...t,lastFrameMs:e,sampleDurationMs:a,sampleCount:o};const c=a/o,l=t.targetFrameMs;if(t.trial&&c>=t.trial.baselineFrameMs*.95||t.adaptationBlocked)return{...t,lastFrameMs:e,sampleDurationMs:0,sampleCount:0,trial:null,adaptationBlocked:!0,updateIntervalMs:((y=t.trial)==null?void 0:y.updateIntervalMs)??t.updateIntervalMs,depthScale:((v=t.trial)==null?void 0:v.depthScale)??t.depthScale};const p=c<l/1.2?t.recoveryDurationMs+a:0,f=n?c>l+Fo?Math.min(l*4,t.updateIntervalMs+l):p>=Yn?Math.max(l,t.updateIntervalMs-l):t.updateIntervalMs:l,h=c>l+Fo&&(!n||t.updateIntervalMs>=l*4)?Math.max(.5,t.depthScale-.25):p>=Yn?Math.min(1,t.depthScale+.25):t.depthScale;return{...t,lastFrameMs:e,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:p>=Yn?0:p,updateIntervalMs:f,depthScale:h,trial:f>t.updateIntervalMs||h<t.depthScale?{baselineFrameMs:c,updateIntervalMs:t.updateIntervalMs,depthScale:t.depthScale}:null,adaptationBlocked:!1}},Bo=4e3,ll=(t,e,r)=>{t.updateMatrixWorld(!0),r==null||r.updateMatrixWorld(!0);const i=r?new $r().setFromProjectionMatrix(new ee().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),r.coordinateSystem,r.reversedDepth):null;let n=e,s=e;const a=new Fe;return t.traverseVisible(o=>{var l,u;const c=o;if(!(c.userData[bi.OVERLAY]||!c.isMesh&&!c.isInstancedMesh||!((u=(l=c.geometry)==null?void 0:l.getAttribute("position"))!=null&&u.count))){for(let d=c;d;d=d.parent)if(d.userData.renderAsOverlay===!0)return;c.geometry.boundingBox||c.geometry.computeBoundingBox(),c.geometry.boundingBox&&(a.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld),!(i&&!i.intersectsBox(a))&&(n=Math.min(n,a.min.y),s=Math.max(s,a.max.y)))}}),[n,s]},Ff=(t,e,r,i)=>{var o;const n=e.filter(c=>c.providesTerrain&&!c.renderAsOverlay).flatMap(c=>{var u;const l=(u=c.getViewElevationRange)==null?void 0:u.call(c,r);return l?[l]:[]});if(n.length>0)return[Math.min(...n.map(c=>c[0])),Math.max(...n.map(c=>c[1]))];let[s,a]=ll(t,i,r);for(const c of e){if(c.renderAsOverlay)continue;const l=(o=c.getViewElevationRange)==null?void 0:o.call(c,r);l&&(s=Math.min(s,l[0]),a=Math.max(a,l[1]))}return[s,a]},Bf=[[-1,-1],[-1,1],[1,-1],[1,1]],Hf=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],Uf=(t,e,r,i)=>{t.updateMatrixWorld(!0);const n=Math.min(e,r),s=Math.max(e,r),a=[-1,1].flatMap(c=>Bf.map(([l,u])=>new _(l,u,c).unproject(t))),o=a.filter(c=>c.y>=n&&c.y<=s).map(c=>c.clone());for(const[c,l]of Hf){const u=a[c],d=a[l],p=d.y-u.y;if(!(Math.abs(p)<=Number.EPSILON))for(const f of[n,s]){const h=(f-u.y)/p;h<0||h>1||o.push(u.clone().lerp(d,h))}}for(const c of o){const l=c.clone().sub(i),u=Math.hypot(l.x,l.z);if(u<=Bo)continue;const d=Bo/u;l.x*=d,l.z*=d,c.copy(i).add(l)}return o},Gf=`
float carmaReceiverPlaneTap(sampler2DShadow map, vec2 uv, vec3 receiver, vec2 gradient) {
  // Clamp the reference plane AND the depth fetch to the same texel centre.
  // CLAMP_TO_EDGE alone only clamps the fetch, creating false self-shadows for
  // sloped receivers whose bilinear footprint crosses the texture boundary.
  vec2 halfTexel = vec2(0.5) / vec2(textureSize(map, 0));
  uv = clamp(uv, halfTexel, vec2(1.0) - halfTexel);
  return texture(map, vec3(uv, receiver.z + dot(gradient, uv - receiver.xy)));
}
float getShadow(sampler2DShadow map, vec2 size, float intensity, float bias, float radius, vec4 coord) {
  if (!carmaReceiverPlaneShadow) return carmaOriginalGetShadow(map, size, intensity, bias, radius, coord);
  vec3 receiver = coord.xyz / coord.w;
  vec3 dx = dFdx(receiver);
  vec3 dy = dFdy(receiver);
  float determinant = dx.x * dy.y - dx.y * dy.x;
  float scale = max(length(dx.xy) * length(dy.xy), 1e-20);
  vec2 gradient = abs(determinant) > scale * 1e-5
    ? vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / determinant
    : vec2(0.0);
  receiver.z += bias;
  if (any(lessThan(receiver.xy, vec2(0.0))) || any(greaterThan(receiver.xy, vec2(1.0))) || receiver.z > 1.0) return 1.0;
  vec2 pixel = receiver.xy * size - 0.5;
  vec2 fraction = fract(pixel);
  vec2 uv = (floor(pixel) + 0.5) / size;
  vec2 stepUV = 1.0 / size;
  float a = carmaReceiverPlaneTap(map, uv, receiver, gradient);
  float b = carmaReceiverPlaneTap(map, uv + vec2(stepUV.x, 0.0), receiver, gradient);
  float c = carmaReceiverPlaneTap(map, uv + vec2(0.0, stepUV.y), receiver, gradient);
  float d = carmaReceiverPlaneTap(map, uv + stepUV, receiver, gradient);
  return mix(1.0, mix(mix(a, b, fraction.x), mix(c, d, fraction.x), fraction.y), intensity);
}
`,Ho="float getShadow( sampler2DShadow shadowMap,",Xn="#elif defined( SHADOWMAP_TYPE_VSM )",kf=()=>{const t=Jn.shadowmap_pars_fragment;if(!t.includes(Ho)||!t.includes(Xn))throw new Error("Three PCF shader changed; validate receiver-plane shadow integration");return`uniform bool carmaReceiverPlaneShadow;
${t.replace(Ho,"float carmaOriginalGetShadow( sampler2DShadow shadowMap,").replace(Xn,`${Gf}
${Xn}`)}`},Uo=new WeakMap,Go=(t,e)=>{const r=Uo.get(t);if(r)return e!==void 0&&r.value!==e&&(r.value=e,t.needsUpdate=!0),r;const i={value:e??!1},n=t.onBeforeCompile,s=t.customProgramCacheKey(),a=kf();return t.onBeforeCompile=function(o,c){n.call(this,o,c),o.uniforms.carmaReceiverPlaneShadow=i,o.fragmentShader=o.fragmentShader.replace("#include <shadowmap_pars_fragment>",a)},t.customProgramCacheKey=()=>`${s}|carma-receiver-plane-pcf-v3|${i.value?"mesh":"stock"}`,t.needsUpdate=!0,Uo.set(t,i),i},ul=(t,e=!1)=>{for(let i=t;i;i=i.parent)if(i.userData.renderAsOverlay===!0){t.castShadow=!1,t.receiveShadow=!1;return}if(t.userData[bi.OVERLAY])return;t.castShadow=t.userData.disableShadowCasting!==!0;const r=Array.isArray(t.material)?t.material:[t.material];t.receiveShadow=r.some(i=>i.visible&&i.colorWrite);for(const i of r)t.userData.isShadowTerrainSurface?Go(i,!0):(i.shadowSide??(i.shadowSide=ec),Go(i,e))},Xt=(t,e=!1)=>{t.traverseVisible(r=>{const i=r;!i.isMesh&&!i.isInstancedMesh||ul(i,e)})},zf=t=>t.visible&&t.opacity>0,Wf=(t,e)=>{let r=t;for(;r&&r!==e;){if(!r.visible)return!1;r=r.parent}return(Array.isArray(t.material)?t.material:[t.material]).some(zf)},ko=t=>{t.traverse(e=>{const r=e;if(!r.isMesh&&!r.isInstancedMesh)return;const i=Array.isArray(r.material)?r.material:[r.material];for(const n of i)n.dispose()})},Vf=(t,e)=>{const r=e.uniformColor!==null&&Ke(e.uniformColorMix??1,0,1)>=1;t.traverse(i=>{const n=i;if(!n.userData.isBuilding)return;const s=Array.isArray(n.material)?n.material:[n.material];for(const a of s){e.fullOpacity&&(a.opacity=1,a.transparent=!1,a.depthWrite=!0);const o=a;r&&e.uniformColor&&o.color&&(o.color.set(e.uniformColor),o.vertexColors=!1),a.needsUpdate=!0}})},jf=(t,e,r)=>{var d;const i=(d=e._originMerc)==null?void 0:d.toLngLat();if(!i)return null;const n=new Rs;n.name=`shadow-simulation-copy-${e.id}`;const s=new Map;let a=r,o=!1;const c=()=>{for(const[p,f]of s)p.visible=f;s.clear()},l=()=>{if(o)return;c(),ko(n),n.clear(),e.scene.updateMatrixWorld(!0);const p=[];e.scene.traverse(f=>{var y,v;const h=f;!h.isMesh&&!h.isInstancedMesh||(v=(y=h.geometry)==null?void 0:y.getAttribute("position"))!=null&&v.count&&Wf(h,e.scene)&&p.push(h)});for(const f of p){const h=f.clone(!1);h.name=`${f.name||"mesh"}-shadow-simulation-copy`,h.visible=!0,h.matrixAutoUpdate=!1,h.matrix.copy(f.matrixWorld),h.matrixWorldNeedsUpdate=!0,h.material=Array.isArray(f.material)?f.material.map(y=>y.clone()):f.material.clone(),ul(h),s.set(f,f.visible),f.visible=!1,n.add(h)}n.visible=n.children.length>0,Vf(n,a)},u={id:`shadow-simulation-generic-${e.id}`,originLngLat:[i.lng,i.lat],root:n,update:()=>{},dispose:()=>{o||(o=!0,c(),ko(n),n.clear())}};return l(),n.visible?(t.addRuntime(u),{runtime:u,sync:l,updateBuildingAppearance(p){a=p,l()}}):(u.dispose(),null)},dl=2500,hl=.5,$f="shadow-simulation-sky-light",Yf=t=>{const e=new Fe().setFromObject(t.scene);e.isEmpty()?t.center.set(0,0,0):e.getCenter(t.center)},qf=(t,e,r,i)=>{const n=new nl(e),a=n.lights[0].target,o=new Rs;o.visible=!1,o.userData[bi.OVERLAY]=!0;const c=new Jo(void 0,0);c.name=$f;const l=Bp(i);l.mesh.userData[bi.OVERLAY]=!0;const u=new Map;t.traverse(p=>{const f=p;f.isAmbientLight&&u.set(f,f.intensity)});const d={scene:t,frame:e,controller:n,skyLight:c,atmosphericSky:l,ambientLightIntensities:u,lightTarget:a,sunVector:null,sunVectorRoot:o,center:new _,shadowCameraOffsetMeters:Math.max(dl,r*1.5),shadowAreaMeters:r,sunVectorLengthMeters:r*hl,sunVectorVisible:!1,shadowQuality:Es,shadowIntensity:1,directionToSun:new _(0,1,0),sunColor:new ke(16773848),sunIntensity:Zr,receiverWorldPoints:[],minimumElevationMeters:0,maximumElevationMeters:0,dirty:!0};return Xt(t),Yf(d),t.add(c),t.add(l.mesh),d},Kf=(t,e)=>{t.scene.traverse(i=>{const n=i;n.isAmbientLight&&!t.ambientLightIntensities.has(n)&&t.ambientLightIntensities.set(n,n.intensity)});const r=e.skyIrradianceCoefficients;if((r==null?void 0:r.length)===t.skyLight.sh.coefficients.length){r.forEach((i,n)=>{t.skyLight.sh.coefficients[n].copy(i)}),t.skyLight.intensity=Zr;for(const i of t.ambientLightIntensities.keys())i.intensity=0;return}t.skyLight.sh.zero(),t.skyLight.intensity=0;for(const[i,n]of t.ambientLightIntensities)i.intensity=n},zo=(t,e,r=16773848,i,n=!0)=>{var a;const s=e.clone().normalize();t.directionToSun.copy(s),t.sunColor.set(r);for(const o of t.controller.lights)o.color.copy(t.sunColor);(a=t.sunVector)==null||a.update(t.center,s,t.sunVectorLengthMeters),t.sunVectorRoot.visible=t.sunVectorVisible&&!!t.sunVector,t.sunIntensity=i??Zr;for(const o of t.controller.lights)o.intensity=t.sunIntensity;t.lightTarget.updateMatrixWorld(!0);for(const o of t.controller.lights)o.updateMatrixWorld(!0);n&&(t.controller.invalidate(),t.dirty=!0)},Xf=t=>{var e;for(const[r,i]of t.ambientLightIntensities)r.intensity=i;t.scene.remove(t.skyLight),t.scene.remove(t.atmosphericSky.mesh),t.sunVectorRoot.removeFromParent(),(e=t.sunVector)==null||e.dispose(),t.atmosphericSky.dispose(),t.controller.dispose()},Zf={[Ge.STANDARD]:0,[Ge.HIGH]:1,[Ge.MAX]:1,[Ge.ULTRA]:1,[Ge.EXTREME]:1},Qf=128,Jf={[Ge.STANDARD]:0,[Ge.HIGH]:0,[Ge.MAX]:1,[Ge.ULTRA]:2,[Ge.EXTREME]:3},eg=(t,e,r,i)=>{var u,d;const n=t==null?void 0:t.tileManager;if(!t||!n||!Number.isFinite(n.deltaZoom)||!Number.isFinite(n.tileSize)||!n.tileManager)return()=>{};const s={deltaZoom:n.deltaZoom,terrainTileSize:n.tileSize,sourceTileSize:n.tileManager.tileSize,meshSize:t.meshSize,calculateTileZoom:(u=n.tileManager._source)==null?void 0:u.calculateTileZoom},o=1-Zf[r],c=e*2**o;n.deltaZoom=o,n.tileSize=c,n.tileManager.tileSize=c,t.meshSize=Qf;const l=Jf[r];if(l>0&&n.tileManager._source){s.calculateTileZoom||i==null||i();const p=n.tileManager._source.calculateTileZoom;p&&(n.tileManager._source.calculateTileZoom=(...f)=>p(...f)+l)}return t._meshCache={},(d=n.freeRtt)==null||d.call(n),()=>{var p;n.deltaZoom=s.deltaZoom,n.tileSize=s.terrainTileSize,n.tileManager.tileSize=s.sourceTileSize,t.meshSize=s.meshSize,n.tileManager._source&&(n.tileManager._source.calculateTileZoom=s.calculateTileZoom),t._meshCache={},(p=n.freeRtt)==null||p.call(n)}},Nr="carma-shadow-map-style-base",Hr={OPAQUE:"opaque",LABELS:"labels"},tg=(t,e=ic,r=()=>!0,i=()=>Hr.OPAQUE,n=Ge.MAX)=>{const s=e.id,a=t;if(typeof a.getTerrain!="function"||typeof a.getSource!="function"||typeof a.setTerrain!="function")return Object.assign(()=>{},{refresh:()=>{}});const o=a.getTerrain(),c=new Map,l=new Map;let u=!1,d=!1,p=!1,f=null,h=!1,y,v=null,g=()=>{},x=null;const A=()=>{f&&(h?delete f.getMeshFrameDelta:f.getMeshFrameDelta=y,f=null,y=void 0,h=!1)},I=()=>{const P=a.terrain;!P||P===f||(A(),typeof P.getMeshFrameDelta=="function"&&(h=!Object.prototype.hasOwnProperty.call(P,"getMeshFrameDelta"),y=P.getMeshFrameDelta,P.getMeshFrameDelta=()=>0,f=P))},E=()=>{var V;const P=a.terrain;!P||P===v||(g(),v=P,g=eg(P,e.tileSize,n,()=>{var X;(X=t.setSourceTileLodParams)==null||X.call(t,9.314,3,e.id)}),(V=t.triggerRepaint)==null||V.call(t))},O=P=>`${P.type}:${String(P.source)}:${String(P["source-layer"])}`,M=()=>{var X;const V=t.getStyle().layers??[];for(const K of V){if(!ru(K))continue;const de=O(K);let te=l.get(K.id);const Se=t.getLayoutProperty(K.id,"visibility");!te||te.signature!==de?(te={signature:de,value:Se},l.set(K.id,te)):Se!=="none"&&(te.value=Se),Se!=="none"&&t.setLayoutProperty(K.id,"visibility","none")}if(r()){t.getLayer(Nr)||(t.addLayer({id:Nr,type:"background",paint:{"background-color":vn.baseColor,"background-opacity":vn.opacity}},(X=V[0])==null?void 0:X.id),p=!0);for(const K of V){if(K.id===Nr||K.type==="custom")continue;const de=vn.opaqueDrapeProperties.get(K.type);if(!de)continue;const te=O(K);let Se=c.get(K.id);const B=t.getPaintProperty(K.id,de);!Se||Se.signature!==te?(Se={signature:te,property:de,value:B},c.set(K.id,Se)):B!==1&&(Se.value=B),B!==1&&t.setPaintProperty(K.id,de,1)}}},C=P=>{var V;for(const[X,K]of P)try{const de=(V=t.getStyle().layers)==null?void 0:V.find(({id:te})=>te===X);de&&O(de)===K.signature&&t.getLayoutProperty(X,"visibility")==="none"&&t.setLayoutProperty(X,"visibility",K.value===void 0?null:K.value)}catch{}P.clear()},D=()=>{var P;for(const[V,X]of c)try{const K=(P=t.getStyle().layers)==null?void 0:P.find(({id:de})=>de===V);K&&O(K)===X.signature&&t.getPaintProperty(V,X.property)===1&&t.setPaintProperty(V,X.property,X.value===void 0?null:X.value)}catch{}if(c.clear(),p){p=!1;try{t.getLayer(Nr)&&t.removeLayer(Nr)}catch{}}},L=()=>{if(!(u||d)){d=!0;try{if(oi(t)){A(),g(),g=()=>{},v=null,D(),C(l),a.getTerrain()&&a.setTerrain(null),x=null;return}if(!a.getSource(s)&&t.isStyleLoaded()&&t.addSource(s,{type:"raster-dem",tiles:[tu(e)],tileSize:e.tileSize,minzoom:e.minzoom,maxzoom:e.maxzoom,encoding:e.encoding,bounds:[...e.bounds]}),i()===Hr.LABELS?(D(),C(l)):M(),a.getSource(s)){const P=a.getTerrain();((P==null?void 0:P.source)!==s||(P.exaggeration??1)!==1)&&a.setTerrain({source:s,exaggeration:1}),E(),I()}x=null}catch(P){const V=P instanceof Error?P.message:String(P);V!==x&&(x=V,console.error("[shadow-simulation] MapLibre terrain setup failed",P))}finally{d=!1}}},$=()=>{d||L()};t.on(_e.STYLE_DATA,L),t.on(_e.TERRAIN,$);let Y=oi(t);const F=eu(t,()=>{const P=oi(t);P!==Y&&(Y=P,L())});return L(),Object.assign(()=>{if(!u){u=!0,F(),t.off(_e.STYLE_DATA,L),t.off(_e.TERRAIN,$),A(),g(),v=null,D(),C(l);try{!oi(t)&&o&&a.getSource(o.source)!==void 0?a.setTerrain(o):a.getTerrain()&&a.setTerrain(null)}catch{}}},{refresh:()=>{!u&&!d&&L()}})},Wo=1e3,rg=(t,e,r,i)=>{let n=Number.NEGATIVE_INFINITY,s=null,a=null;const o=u=>{s=null,n=performance.now();const d=`#${u.color.getHexString()}`;if(r()||e(d),!t.isStyleLoaded())return;const p=[1.5,u.azimuthDegrees,90-u.elevationDegrees],f=Ke(u.relativeIntensity,0,1),h=t.getLight(),y=h.position;h.anchor==="map"&&Array.isArray(y)&&y.length===p.length&&y.every((v,g)=>v===p[g])&&h.color===d&&h.intensity===f||t.setLight({anchor:"map",position:p,color:d,intensity:f})},c=()=>{a!==null&&(globalThis.clearTimeout(a),a=null);const u=s;u&&o(u)};return{apply:u=>{if(s=u,!r()&&!i()){c();return}const d=performance.now()-n;if(d>=Wo){c();return}a===null&&(a=globalThis.setTimeout(()=>{a=null;const p=s;p&&o(p)},Wo-d))},flush(u){u&&(s=u),c()},dispose(){a!==null&&(globalThis.clearTimeout(a),a=null)}}},Zn=new ee,ig=(t,e)=>{const r=()=>{var o,c;return((c=(o=e())==null?void 0:o.localFrame)==null?void 0:c.currentToReference)??(t==null?void 0:t.currentToReference)??Zn},i=new Sa,n=new Hi;return{frameFromScene:r,getFrameCamera:o=>{const c=o.renderCamera,{localFrame:l}=o;if(!l||l.currentToReference.equals(Zn))return c;const u=c instanceof Sa?i.copy(c,!1):n.copy(c,!1);return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u.matrixWorld.multiplyMatrices(l.currentToReference,c.matrixWorld),u.matrixWorld.decompose(u.position,u.quaternion,u.scale),u.matrix.copy(u.matrixWorld),u.matrixWorldInverse.multiplyMatrices(c.matrixWorldInverse,l.referenceToCurrent),u},toFrameVolumes:(o,c)=>{if(o!=null&&o.mountsOnLocalFrame||c.length===0)return c;const l=r();if(l.equals(Zn))return c;const u=new Fe;return c.map(d=>(u.min.set(...d.minimum),u.max.set(...d.maximum),u.applyMatrix4(l),{...d,minimum:[u.min.x,u.min.y,u.min.z],maximum:[u.max.x,u.max.y,u.max.z]}))}}},ng=900,vi=.01,sg=.25,ag=1e3,og=10,cg="shadow-simulation-raster-dem",lg=200,yi=100,ug=1e3,dg=(t,e={})=>{var oa,ca,la,ua,da,ha,ma;const{shadowAreaMeters:r,terrain:i,mapLibreTerrain:n,terrainQuality:s=Ge.MAX}=e,a=iu();let o=i;const c=r??ng,l=t.getLight();let u=!0;const d=()=>{const m=Re(t).filter(S=>S.providesTerrain===!0);return m.length>0&&m.every(S=>S.mapStyleProjectionBlend===ou.OVERLAY)?Hr.LABELS:Hr.OPAQUE},p=tg(t,n??ic,()=>u,d,a?Ge.STANDARD:s),f=()=>{F.setMeshLabelStyle(d()===Hr.LABELS)};let h=null,y={fullOpacity:!0,uniformColor:null,uniformColorMix:0,textureSaturation:1,textureColorCorrection:!0},v=1,g=null;const x=()=>{var m,S;return g??((S=(m=Re(t).find(T=>T.providesTerrain===!0))==null?void 0:m.getErrorTarget)==null?void 0:S.call(m))??fu};let A=a?wn:void 0;const I=new WeakMap;let E=null,O={useTransmittanceLut:!0,useIrradianceLut:!0},M=!1,C=!1,D=!1,L=null,$=new ke(((oa=o==null?void 0:o.material)==null?void 0:oa.color)??nc);const Y=()=>{var m,S,T,R;if(u){L==null||L(),L=null,(S=(m=F.layer).setMapStyleProjectionVisible)==null||S.call(m,!0);return}(R=(T=F.layer).setMapStyleProjectionVisible)==null||R.call(T,!1),L??(L=du(t))},F=nu(t,{mapStylePresentation:!0}),oe=(m,S)=>{var T,R;return{observer:{longitude:m[0],latitude:m[1],altitudeMeters:0},scenePosition:((R=(T=F.layer).projectLngLatToScene)==null?void 0:R.call(T,[m[0],m[1]],yi))??new _(0,yi,0),sceneFromLocal:S}};let P=null;const V=((la=(ca=F.layer).getLocalFrame)==null?void 0:la.call(ca))??null;let X=(V==null?void 0:V.revision)??0,K=V?oe(V.lngLat,V.sceneFromLocalRotation):oe([t.getCenter().lng,t.getCenter().lat]);const{frameFromScene:de,getFrameCamera:te,toFrameVolumes:Se}=ig(V,()=>P),B=new Ip;let Z=()=>{},N=m=>Z(m),G=null,me=0;const Ce=m=>{if(!o)return null;const S=t.getCenter(),{errorTargetPixels:T,motionErrorTargetPixels:R,shadowLevelOffset:re,minimumLevel:z,maximumLevel:U,maxSelectionTiles:j,requestConcurrency:se,maxCacheBytes:pe,maxCachedMeshes:Te,maxCachedMeshBytes:ve,persistBaseTiles:we,baseRasterEdgePixels:q,baseCoverageMemoryShare:xe,meshSegments:jt,maximumMeshSegments:$t,noDataHeightMeters:pn,heightRangeMeters:ni,geometryProjection:si,heightOffsetMeters:ai,heightOffsetRangeMeters:bt,material:Je,...Pt}=cu(o,a);return lu(`${cg}-${++me}`,Pt,m??[S.lng,S.lat],{errorTargetPixels:T??Tn,motionErrorTargetPixels:R,shadowLevelOffset:re,minimumLevel:z,maximumLevel:U,maxSelectionTiles:j,requestConcurrency:se,maxCacheBytes:pe,maxCachedMeshes:Te,maxCachedMeshBytes:ve,persistBaseTiles:we,baseRasterEdgePixels:q,baseCoverageMemoryShare:xe,meshSegments:jt??Pt.tileSize,maximumMeshSegments:$t,noDataHeightMeters:pn,heightRangeMeters:ni,geometryProjection:si??"ecef",heightOffsetMeters:ai,heightOffsetRangeMeters:bt,material:Je,receivesMapStyleTexture:!0,onContentChanged:ot=>N(ot),onError:ot=>{const Yt=ot instanceof Error?ot.message:String(ot);Yt!==G&&(G=Yt,console.error("[shadow-simulation] Raster DEM terrain runtime failed",ot))}})},ce=()=>Re(t).some(m=>m.providesTerrain===!0),Ie=()=>Re(t).every(m=>{var S,T;return!m.providesTerrain||(((S=m.hasRenderableContent)==null?void 0:S.call(m))??((T=m.isMainViewReady)==null?void 0:T.call(m))??!0)});let ge=Re(t).filter(m=>m.providesTerrain),k=ce()?null:Ce(),ze=k===null;k&&F.layer.addRuntime(k);const ne=((da=(ua=F.layer).getLocalFrameGroup)==null?void 0:da.call(ua))??F.layer.getScene(),w=qf(F.layer.getScene(),ne,c,$),ft=new _;let je=0,It=0;const De=ef({getRequest:()=>{var T;if(M||!o||!k||!ze||Sr(t)||D||C||Xe!==0||!P)return null;const m=(T=k.getIdlePrefetchAvailability)==null?void 0:T.call(k);if(!(m!=null&&m.ready))return null;const S=k;return{key:JSON.stringify([me,je,It,P.renderCamera.projectionMatrix.elements,P.renderCamera.matrixWorldInverse.elements,P.viewport.x,P.viewport.y]),run:async R=>{var z;if(await S.prefetchIdleTerrain(R),R.aborted||!nt||!Wt||!Le()||!J||!P||!F.layer.runIdleRender||gt.size>0||vt().some(U=>U!==S&&U!==Vt)||Rt.some(({id:U})=>!/^\d+:[-\d]+:[-\d]+$/.test(U)))return;const re=((z=S.getIdleShadowRegions)==null?void 0:z.call(S))??[];re.length===0||!S.prepareIdleShadowRegion||(await J.prewarm({cells:xd(Rt),frame:P,planningCamera:te(P),lighting:{directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity},targetPixels:Mt[w.shadowQuality].shadowTexelErrorPixels,samples:yr(),signal:R,prepare:async(U,j)=>{const se=Ed(U.receiverBounds,re);return se===null?{covered:!1,group:null,isCurrent:()=>!1,dispose:()=>{}}:S.prepareIdleShadowRegion({receiverBounds:U.receiverBounds,casterBounds:U.casterBounds,terrainLevel:se},j)}}),R.aborted||Qe.publish())}}}});let Ne=null,lr="";const Qr=(m,S,T)=>{const R=`${m}:${S}`;R!==lr&&(lr=R,console.error(`[SHADOW] Atmospheric update rejected; retaining last valid frame (${m}: ${S})`,{phase:m,reason:S,...T}))},ml=()=>{lr=""},We=()=>{De.cancel(),je+=1,It+=1},ur=rg(t,m=>F.setLocationLabelColor(m),()=>C,()=>D),Gt=m=>{const S={longitude:K.observer.longitude,latitude:K.observer.latitude,altitudeMeters:yi},T=Ep(m.instant,S,K);if(T)return Qr("sunlight input",T,{observer:S,skyReference:K}),E;B.ensure(()=>{if(M||!h)return;We();const z=Gt(h);z&&ur.apply(z),t.triggerRepaint()},O),B.ensureSky(()=>{M||!h||(We(),Gt(h),t.triggerRepaint())});let R;try{R=B.evaluate(m.instant,S,O,K)}catch(z){return Qr("sunlight generation","generator threw",{observer:S,error:z}),E}const re=Rp(R);return re?(Qr("sunlight output",re,{observer:S,sample:R}),E):(ml(),E=R,w.atmosphericSky.update(R.skyFrame,B.skyTextures),Kf(w,R),zo(w,R.directionToSun.clone().transformDirection(de()),R.radiance,Zr),R)};Z=m=>{M||(De.cancel(),J==null||J.invalidateContent(m),w.controller.invalidate(),w.dirty=!0)};const gt=new Map,vt=()=>{const m=Re(t);return k&&!m.includes(k)?[k,...m]:m};let kt=null,yt=null,$e=null,St=null,Vs=[];const js=()=>vt().flatMap(m=>{var S;return Se(m,((S=m.getActiveTileVolumes)==null?void 0:S.call(m))??[])}),dr=()=>kt??js(),$s=(m,S=vi*4)=>{if(!ce())return;const T=dr(),R=x(),re=m?No(m,T,R):Math.max(R,...T.filter(({loadReason:U})=>U!==rr.SHADOW).map(({errorPixels:U})=>U).filter(U=>Number.isFinite(U)));let z=1/0;for(const U of T){if(U.loadReason===rr.SHADOW||m&&(U.minimum[0]>=m.max.x||U.maximum[0]<=m.min.x||U.minimum[2]>=m.max.z||U.maximum[2]<=m.min.z))continue;const j=U.geometricError,se=U.errorPixels;j!==void 0&&se!==void 0&&Number.isFinite(j)&&Number.isFinite(se)&&j>0&&se>0&&(z=Math.min(z,j/se))}return xf({stageErrorPixels:re,targetErrorPixels:R,groundTexelTargetMeters:S,finalBiasMeters:vi,maximumCoarseBiasMeters:sg,metersPerPixel:Number.isFinite(z)?z:0})},Ys=m=>{const S=kt,T=yt,R=$e,re=St;if(kt=S??js(),yt=T??new Map,$e=R??new Map,St=re??new Map,!S){const z=wf(Vs,kt);z.length>0&&(J==null||J.invalidateContent(z),pr.length=0),Vs=kt}try{return m()}finally{kt=S,yt=T,$e=R,St=re}};let Dt=null,hr=null,nn=Number.NEGATIVE_INFINITY,sn=!1;const qs=new WeakMap,pl=m=>{var R,re,z;if(!m)return"none";const S=t.getCenter(),T=t.getCanvas();return[Math.round(S.lng*1e7),Math.round(S.lat*1e7),Math.round((((R=t.getZoom)==null?void 0:R.call(t))??0)*1e4),Math.round((((re=t.getBearing)==null?void 0:re.call(t))??0)*1e3),Math.round((((z=t.getPitch)==null?void 0:z.call(t))??0)*1e3),`${T.clientWidth||T.width}x${T.clientHeight||T.height}`,(h==null?void 0:h.azimuthDegrees)??"no-sun",(h==null?void 0:h.elevationDegrees)??"no-sun",w.shadowQuality].join(";")},mr=m=>{var j,se,pe,Te,ve,we;if(C){const q=performance.now();if(q-nn<ug){sn=!0;return}nn=q}hr=m,sn=!1;const S=pl(m),T=P?te(P):null,R=m&&T?new $r().setFromProjectionMatrix(new ee().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.coordinateSystem,T.reversedDepth):null,re=new Fe,z=R?Se(k,((j=k==null?void 0:k.getActiveTileVolumes)==null?void 0:j.call(k))??[]).filter(q=>(re.min.fromArray(q.minimum),re.max.fromArray(q.maximum),R.intersectsBox(re))):void 0,U=[...Re(t),...k?[k]:[]];for(const q of new Set(U)){if((se=q.setShadowStagePresentationGate)==null||se.call(q,!1),!q.providesTerrain){q===k?(pe=q.setErrorTarget)==null||pe.call(q,(o==null?void 0:o.errorTargetPixels)??Tn):(Te=q.setErrorTargetOverride)==null||Te.call(q,g),(ve=q.setShadowView)==null||ve.call(q,m?{...m,terrainReceivers:z}:null);continue}qs.get(q)!==S&&(qs.set(q,S),(we=q.setShadowView)==null||we.call(q,m))}},an=m=>{var S;Dt=m;for(const T of new Set([...Re(t),...k?[k]:[]]))(S=T.setLiveShadowView)==null||S.call(T,m);D||mr(m)};let nt=!a;a&&(w.shadowQuality=Zt.FPS_120);let on={},Oe=yn(Sn(on,a),w.shadowQuality),st=null;const Jr=()=>({format:Oe.shadowBufferFormat,msaaSamples:Oe.shadowBufferLayout===wa.TILED?0:Nf(Oe,(Oe.shadowBufferFormat===Qt.SDR_8?st==null?void 0:st.sdrSamples:st==null?void 0:st.hdrSamples)??[0,2,4])});let zt=Jr(),Xe=0,cn=!1,ei=!1;const pr=[];let Ze=!0,ln=[],Ks="",at=qn(w.shadowQuality),ti=Number.POSITIVE_INFINITY,Wt=!0,Nt=Po(4096);w.controller.setMaxShadowMapSize(Nt.maxShadowMapSize);let J=null,un=null,Rt=[];const Le=()=>Oe.shadowBufferLayout===wa.TILED,fr=()=>{J==null||J.dispose(),J=null,un=null,Rt=[]},Qe=Of(t,()=>({bufferLayout:Oe.shadowBufferLayout,sunDiscSamples:Oe.shadowSunDiscSamples,tiledStats:Le()?(J==null?void 0:J.stats)??null:null}));w.controller.setSoftSun(nt);const gr=(m,S)=>Math.round(m/S)*S,fl=m=>{var T,R,re,z;const S=t.getCenter();return[gr(S.lng,1e-7),gr(S.lat,1e-7),gr(((T=t.getZoom)==null?void 0:T.call(t))??0,1e-4),gr(((R=t.getBearing)==null?void 0:R.call(t))??0,.001),gr(((re=t.getPitch)==null?void 0:re.call(t))??0,.001),`${m.viewport.x}x${m.viewport.y}`,(z=m.cssViewport)==null?void 0:z.toArray().join("x")].join(";")},vr=(m=!0,S=!0,T)=>{var se,pe,Te,ve;const R=t.getCenter(),re=(k==null?void 0:k.getElevation(R.lng,R.lat))??0,z=(pe=(se=F.layer).projectLngLatToScene)==null?void 0:pe.call(se,[R.lng,R.lat],re);if(!z){h&&Gt(h),S&&t.triggerRepaint();return}w.center.copy(z).applyMatrix4(de()),Ne??(Ne=ll(w.scene,z.y));const[U,j]=Ne;if(T){const we=Uf(te(T),U,j,w.center);if(we.length>0){const q=new Fe().setFromPoints(we).getSize(new _),xe=Math.max(...we.map(jt=>jt.distanceTo(w.center)));w.sunVectorLengthMeters=Math.min(q.x,q.z)*hl,w.shadowAreaMeters=Math.max(r??0,og,xe*2),ln=we}}else Ze=!0;if(w.shadowCameraOffsetMeters=Math.max(dl,w.shadowAreaMeters*1.5),w.receiverWorldPoints=ln,w.minimumElevationMeters=U,w.maximumElevationMeters=j,w.dirty=!0,h&&(m||!E))Gt(h);else{w.lightTarget.position.copy(w.center);for(const we of w.controller.lights)we.target.position.copy(w.center),we.target.updateMatrixWorld(!0);(Te=w.sunVector)==null||Te.root.position.copy(w.center),(ve=w.sunVector)==null||ve.root.updateMatrixWorld(!0)}S&&t.triggerRepaint()},Vt={id:"shadow-simulation-controller",originLngLat:[t.getCenter().lng,t.getCenter().lat],root:new Rs,updatePriority:lg,update(m){var ni,si,ai;P=m;const{localFrame:S}=m;S&&S.revision!==X&&(X=S.revision,K=oe(S.lngLat,S.sceneFromLocalRotation),E&&(E=Mp(E,K),w.atmosphericSky.update(E.skyFrame,B.skyTextures)));const T=(si=(ni=F.layer).getRenderer)==null?void 0:si.call(ni);T&&!st&&(st=Df(T),zt=Jr(),Nt=Po(Math.min(st.maxTextureSize,st.maxRenderbufferSize)),w.controller.setMaxShadowMapSize(Nt.maxShadowMapSize)),ti=If(Nt.maxAccumulationPixels,zt),Wt=m.viewport.x*m.viewport.y<=ti,at=Kn(at,performance.now(),D,{enabled:Oe.shadowAdaptiveQuality,allowCadenceReduction:!Le()});const R=Math.max(0,m.lodCamera.position.y-m.lookTarget.y),re=yi+R,z=K.scenePosition.y+R;![...m.lodCamera.matrixWorld.elements,...m.lodCamera.projectionMatrix.elements].every(Number.isFinite)||!Number.isFinite(re)||!Number.isFinite(z)?Qr("render camera","local Three.js camera matrix or altitude is invalid",{altitudeMeters:re,cameraHeightAboveTargetMeters:R,matrixWorld:m.lodCamera.matrixWorld.elements,projectionMatrix:m.lodCamera.projectionMatrix.elements}):(w.atmosphericSky.updateViewCamera(m.lodCamera),w.atmosphericSky.updateObserverScenePosition(ft.set(K.scenePosition.x,z,K.scenePosition.z)));const j=fl(m);if((Ze||j!==Ks)&&(performance.now(),Ks=j,Ne=D?Ne??[w.minimumElevationMeters,w.maximumElevationMeters]:Ff(w.scene,Re(t),m.renderCamera,w.center.y),vr(!1,!1,m),Ze=!1),!w.dirty)return;w.sunVectorVisible&&w.sunVector&&w.sunVector.root.cone.position.y!==w.sunVectorLengthMeters&&zo(w,w.directionToSun,w.sunColor,w.sunIntensity),je+=1;const se=dr(),pe=se.flatMap(({minimum:bt,maximum:Je})=>vc(te(m),new Fe(new _(...bt),new _(...Je))));if(w.receiverWorldPoints=pe.length>0?pe:ln,w.receiverWorldPoints.length===0||!h){an(null),Qe.setSnapshot(null),$n(t);return}if(Le()){Rt=_d(se.filter(({loadReason:Je})=>Je!==rr.SHADOW).map(({id:Je,minimum:Pt,maximum:ot,receiverObjectId:Yt})=>({id:Je,receiverObjectId:Yt,bounds:new Fe(new _(...Pt),new _(...ot))})));const bt=yd(Rt,te(m));bt.length>0&&(w.receiverWorldPoints=[...bt])}const Te=Oo(Nt.maxShadowMapSize,w.shadowQuality,m.viewport.x*m.viewport.y,D&&ce()?at.depthScale:1),ve=m.cssViewport??m.viewport,we=Oo(Nt.maxShadowMapSize,w.shadowQuality,ve.x*ve.y,D?at.depthScale:1),q=w.controller.update({maxReceiverBiasMeters:$s(),receiverTexelMeters:ce()?void 0:hu(t.getZoom(),mu(((ai=k==null?void 0:k.originLngLat)==null?void 0:ai[1])??t.getCenter().lat),{tileSize:512})*Mt[w.shadowQuality].shadowTexelErrorPixels,mountedShadowCamera:!ce(),rasterKey:ce()?void 0:String(t.getZoom()),receiverWorldPoints:w.receiverWorldPoints,receiverAnchorWorldPosition:ce()?w.center:new _,minimumElevationMeters:w.minimumElevationMeters,maximumElevationMeters:w.maximumElevationMeters,directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity,quality:w.shadowQuality,mapTexelBudget:Te,casterMapTexelBudget:we,groundTexelFit:ce()?Oe.shadowGroundTexelFit:!1,stabilizeMapSize:D});if(w.dirty=!1,!q){an(null),Qe.setSnapshot(null),$n(t);return}const xe=q.camera,jt=w.controller.lights[0].shadow.camera,$t=E==null?void 0:E.skyFrame.directionToSunECEF;an({camera:jt,directionToSunECEF:$t?[$t.x,$t.y,$t.z]:void 0,casterAngularRadiusRadians:nt?Wr:0,shadowMapSize:{width:(xe.rightMeters-xe.leftMeters)/q.casterMetersPerTexel[0],height:(xe.topMeters-xe.bottomMeters)/q.casterMetersPerTexel[1]}});const pn=gs(t);if(xe&&pn){m.lodCamera.updateMatrixWorld(!0),m.lodCamera.updateProjectionMatrix();const bt=vt().flatMap(Je=>{var Pt;return(((Pt=Je.getActiveTileVolumes)==null?void 0:Pt.call(Je))??[]).map(({id:ot,loadReason:Yt,minimum:_l,maximum:xl})=>({id:ot,loadReason:Yt,minimum:_l,maximum:xl}))});Qe.setSnapshot({bufferLayout:Oe.shadowBufferLayout,sunDiscSamples:Oe.shadowSunDiscSamples,tiledStats:null,cameraRangeMeters:jt.position.distanceTo(w.controller.lights[0].target.position),leftMeters:xe.leftMeters,rightMeters:xe.rightMeters,bottomMeters:xe.bottomMeters,topMeters:xe.topMeters,nearMeters:xe.nearMeters,farMeters:xe.farMeters,projectionMatrixElements:xe.projectionMatrixElements,shadowMapWidth:xe.shadowMapWidth,shadowMapHeight:xe.shadowMapHeight,minimumElevationMeters:w.minimumElevationMeters,maximumElevationMeters:w.maximumElevationMeters,sceneAnchorPositionElements:w.center.toArray(),mainCamera:{viewMatrixElements:[...m.lodCamera.matrixWorldInverse.elements],projectionMatrixElements:[...m.lodCamera.projectionMatrix.elements],nearMeters:m.lodCamera.near,farMeters:m.lodCamera.far,viewportWidth:m.viewport.x,viewportHeight:m.viewport.y},tileVolumes:bt,shadow:q,atmosphericSunlight:E?{azimuthDegrees:E.azimuthDegrees,elevationDegrees:E.elevationDegrees,relativeIntensity:E.relativeIntensity,color:`#${E.color.getHexString()}`,transmittanceReady:E.atmosphericTransmittanceReady,irradianceReady:E.atmosphericIrradianceReady}:null}),Qe.publish()}},dispose:()=>{}};F.layer.addRuntime(Vt);const yr=()=>Oe.shadowSunDiscSamples,Xs=()=>{var T,R;if(!Le()||!P||w.directionToSun.y<=0)return null;const m=(R=(T=F.layer).getRenderer)==null?void 0:R.call(T);if(!m)return null;let S=!1;if(!J||un!==m){const re=Rt;fr(),Rt=re,un=m,J=new yf(w.scene,m,{light:w.controller.lights[0],sky:w.atmosphericSky.mesh,overlay:w.sunVectorRoot,frame:w.frame,maximumMapSize:Nt.maxShadowMapSize,isCorridorReady:(z,U,j)=>{const se=jn(z,U,j),pe=yt==null?void 0:yt.get(se);if(pe!==void 0)return pe;const Te=vt().every(ve=>{var we;return((we=ve.isShadowRegionReady)==null?void 0:we.call(ve,z,U,j))??(ve.getRequestDemand?ve.getRequestDemand()===0:!ve.providesTerrain||!Sr(t))});return yt==null||yt.set(se,Te),Te},receiverStageError:z=>{const U=jn(z),j=St==null?void 0:St.get(U);if(j!==void 0)return j;const se=No(z,dr(),ce()?x():(o==null?void 0:o.errorTargetPixels)??Tn);return St==null||St.set(U,se),se},receiverBiasLimit:(z,U)=>$s(z,U)??vi,onPresentedPages:(z,U)=>{var se;const j=Tf(dr(),U.map(({id:pe,receiverBounds:Te})=>({id:pe,bounds:Te})),z.map(({id:pe,receiverBounds:Te})=>({id:pe,bounds:Te})));if(j.length!==0)for(const pe of vt())(se=pe.acknowledgeShadowStage)==null||se.call(pe,j)},corridorRevision:(z,U,j)=>{var we;const se=jn(z,U,j),pe=$e==null?void 0:$e.get(se);if(pe!==void 0)return pe;const Te=[];for(const q of vt()){if(q===Vt)continue;const xe=(we=q.getShadowRegionRevision)==null?void 0:we.call(q,z,U,j);if(!xe)return $e==null||$e.set(se,null),null;Te.push(JSON.stringify([q.id,xe]))}const ve=Te.length?JSON.stringify(Te.sort()):null;return $e==null||$e.set(se,ve),ve},dateTimeKey:()=>(h==null?void 0:h.instant.toISOString())??null,worldBasis:()=>{const z=F.layer.projectSceneToLngLat([0,0,0]);if(!z)throw new Error("Shared scene origin is not initialized");const U=pu.MercatorCoordinate.fromLngLat(z,0);return _f(U.x,U.y,U.meterInMercatorCoordinateUnits())},requestRepaint:()=>t.triggerRepaint(),visualEpoch:()=>It,auditCorridors:z=>{const U=dr(),j=vt();return z.map(({id:se,casterBounds:pe,receiverBounds:Te})=>Ef({id:se,casterBounds:pe,sunElevationDegrees:(h==null?void 0:h.elevationDegrees)??0,volumes:U,regions:j.flatMap(ve=>{var q;const we=(q=ve.getShadowRegionDiagnostics)==null?void 0:q.call(ve,pe,void 0,Te);return we?[we]:[]})}))},runIdleRender:z=>{var U,j;return((j=(U=F.layer).runIdleRender)==null?void 0:j.call(U,z))??!1}}),S=!0}return!D||S?J.update(Rt,P,{maxReceiverBiasMeters:ce()?vi:void 0,directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity},Mt[w.shadowQuality].shadowTexelErrorPixels,te(P)):J.updatePresentation(P,te(P)),J},gl=Sf(),ri=()=>Le()&&gl(vt()),Zs={onSettled:De.onSettled,onPresented:()=>{var S;const m=performance.now();for(const T of Re(t))(S=T.onShadowPresented)==null||S.call(T,m)},get options(){return zt},get maxRenderTargetPixels(){return ti},get rounds(){return yr()},epoch:()=>je,visualEpoch:()=>It,pending:()=>Wt&&nt&&!C&&(!ze||ri()||!Le()&&!Ie()||!Le()&&Sr(t)||D||!Le()&&Xe!==0),active:()=>Wt&&nt&&ze&&!ri()&&(Le()||Ie())&&(Le()||!Sr(t))&&!D&&!C&&(Le()||Xe===0)&&h!==null&&Dt!==null&&w.receiverWorldPoints.length>0,retainSettledFrame:()=>!C&&Wt&&nt&&h!==null&&Dt!==null&&w.receiverWorldPoints.length>0,prepareRound:m=>{Le()||w.controller.applySunDiscSample(m,yr())},finishRound:()=>w.controller.restoreSunDiscCenter(),get renderProgressive(){if(Le())return(m,S)=>!nt||C||!Wt?null:Ys(()=>{if(ri())return null;const T=Xs();if(!T)return null;const R=T.renderProgressive(m,{...S,samples:yr(),maxRenderTargetPixels:ti,options:zt});return Qe.publish(),R})},renderScene:(m,S)=>!nt||C||!Le()?!1:Ys(()=>{if(ri())return!1;const T=Xs();if(!T)return!1;const R=T.render(m,S,yr(),!D);return Qe.publish(),R})};(ma=(ha=F.layer).setAccumulationController)==null||ma.call(ha,Zs);const ii=()=>{Ne=null,Ze=!0,vr()};N=m=>{Z(m),ii()};const Qs=()=>{De.cancel(),J==null||J.pausePending(),at=Kn(at,performance.now(),!1),D=!0,Ze=!0},dn=()=>{De.cancel(),Ze=!0},Js=()=>{D=!1,at=Kn(at,performance.now(),!1),cn?(cn=!1,mn()):ii(),E&&ur.flush(E),hr!==Dt&&mr(Dt)},ea=()=>{dn(),t.triggerRepaint()};t.on(_e.MOVE_START,Qs),t.on(_e.MOVE,dn),t.on(_e.MOVE_END,Js),t.on(_e.RESIZE,ea);const hn=m=>{m.ready.then(S=>{!S||M||k!==m||(ze=!0,ii(),t.triggerRepaint())})},ta=()=>{var R,re,z,U;const m=Re(t).filter(j=>j.providesTerrain);if(m.length!==ge.length||m.some(j=>!ge.includes(j))){ge=m,fr(),(re=(R=F.layer).setAccumulationController)==null||re.call(R,null),(U=(z=F.layer).setAccumulationController)==null||U.call(z,Zs);for(const j of w.controller.lights)j.shadow.map&&(At(j.shadow.map),j.shadow.map=null);We()}const S=ce();if(!o)return;if(S){De.cancel(),ze=!0;const j=k;k=null,j&&F.layer.hasRuntime(j.id)&&F.layer.removeRuntime(j.id),Ne=null,Ze=!0;return}if(k)return;const T=Ce();T&&(De.cancel(),ze=!1,k=T,T.setMaterialColor(`#${$.getHexString()}`),T.setShadowView(hr),F.layer.addRuntime(T),hn(T),Ne=null,Ze=!0)};k&&hn(k),vr();const ra=()=>{if(M)return;const m=new Set(uu(t));for(const[S,T]of gt)m.has(S)||(F.layer.removeRuntime(T.runtime.id),gt.delete(S));for(const S of m){const T=gt.get(S);if(T){T.sync();continue}if(!S.scene)continue;const R=jf(F.layer,S,y);R&&gt.set(S,R)}Xt(F.layer.getScene(),ce()),ii(),t.triggerRepaint()},vl=su(t,ra);ra(),f();const ia=new WeakSet,mn=()=>{var m,S,T;if(!M){Xe&&(window.clearTimeout(Xe),Xe=0),ei?J==null||J.invalidateContent():pr.length>0&&(J==null||J.invalidateContent(pr)),ei=!1,pr.length=0,De.cancel(),ta(),p.refresh(),f();for(const R of Re(t))R.providesTerrain&&((m=R.setErrorTargetOverride)==null||m.call(R,g),(!I.has(R)||I.get(R)!==A)&&((S=R.setCacheBudget)==null||S.call(R,A),I.set(R,A))),(T=R.setShadowSimulationStyle)==null||T.call(R,y),ia.has(R)||(Xt(R.root,ce()),ia.add(R));mr(hr),gt.size>0&&Xt(F.layer.getScene(),ce()),w.controller.invalidate(),w.dirty=!0,Ze=!0,Ne=null,t.triggerRepaint()}},yl=sc(t,m=>{if(M)return;const S=m==null?void 0:m.bounds;if(m===void 0){const T=Re(t).filter(R=>R.providesTerrain);(T.length!==ge.length||T.some(R=>!ge.includes(R)))&&(ta(),p.refresh(),f())}for(const T of(m==null?void 0:m.roots)??[])Xt(T,ce());if((S==null?void 0:S.length)===0){t.triggerRepaint();return}if(S===void 0?ei=!0:S.length>0&&pr.push(...S.map(T=>T.clone())),De.cancel(),S===void 0&&vt().some(T=>T!==Vt&&!T.getActiveTileVolumes)&&(ei=!0),D){cn=!0,t.triggerRepaint();return}t.triggerRepaint(),!Xe&&(Xe=window.setTimeout(()=>{Xe=0,mn()},ag))}),Sl=au(t,()=>{Sr(t)&&De.cancel(),M||t.triggerRepaint()});mn();const na=m=>{const S=E??Gt(m);S&&ur.apply(S)},wl=m=>{(h==null?void 0:h.instant.getTime())!==m.instant.getTime()&&(J==null||J.cancelPending(!0),We(),h=m,vr(),na(m))},sa=()=>{M||h&&na(h)};t.on(_e.STYLE_LOAD,sa);const aa=()=>{Qe.markStale(),w.dirty=!0,t.triggerRepaint()},Tl=Pf(t,m=>{m?aa():Qe.reset()});return{updateSolarPosition:wl,updateMeshCacheBudget(m){var T;a&&(m=Math.min(m??wn,wn));const S=m!==void 0&&Number.isFinite(m)&&m>0?m:void 0;if(!(A===S&&Re(t).filter(R=>R.providesTerrain).every(R=>I.has(R)&&I.get(R)===S))){A=S;for(const R of Re(t))R.providesTerrain&&((T=R.setCacheBudget)==null||T.call(R,S),I.set(R,S));t.triggerRepaint()}},updateTerrain(m){if(o===m||(De.cancel(),o=m,!m||ce()))return;const S=k,T=Ce(S==null?void 0:S.originLngLat);T&&(T.setMaterialColor(`#${$.getHexString()}`),T.setShadowView(hr),S&&T.adoptPresentation(S),k=T,F.layer.addRuntime(T),S&&F.layer.removeRuntime(S.id),hn(T),Ne=null,Ze=!0,We(),N(),t.triggerRepaint())},updateTerrainColor(m){const S=new ke(m);$.equals(S)||(We(),k==null||k.setMaterialColor(m),w.atmosphericSky.updateGroundAlbedo(S),$=S)},updateMeshErrorTarget(m){var S;if(g!==m){g=m;for(const T of Re(t))(S=T.setErrorTargetOverride)==null||S.call(T,m);t.triggerRepaint()}},updateBuildingAppearance(m){var S;if(!(y.fullOpacity===m.fullOpacity&&y.uniformColor===m.uniformColor&&(y.uniformColorMix??1)===(m.uniformColorMix??1)&&(y.textureSaturation??1)===(m.textureSaturation??1)&&(y.textureColorCorrection??!1)===(m.textureColorCorrection??!1))){We(),J==null||J.invalidateContent(),y=m;for(const T of gt.values())T.updateBuildingAppearance(m);for(const T of Re(t))(S=T.setShadowSimulationStyle)==null||S.call(T,m);Xt(F.layer.getScene(),ce()),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint()}},updateShadowQuality(m){a&&(m=Zt.FPS_120),w.shadowQuality!==m&&(We(),w.shadowQuality=m,Oe=yn(Sn(on,a),m),zt=Jr(),at=qn(m),w.dirty=!0,vr(),w.controller.invalidate())},updateRenderQuality(m){m=Sn(m,a);const S=Oe,T=yn(m,w.shadowQuality);on={...m},Oe=T;const R=S.shadowAdaptiveQuality!==T.shadowAdaptiveQuality;(R||S.shadowBufferLayout!==T.shadowBufferLayout)&&(at=qn(w.shadowQuality)),!(!R&&S.shadowBufferLayout===T.shadowBufferLayout&&S.shadowBufferFormat===T.shadowBufferFormat&&S.shadowSunDiscSamples===T.shadowSunDiscSamples&&S.shadowMsaaSamples===T.shadowMsaaSamples&&S.shadowGroundTexelFit===T.shadowGroundTexelFit)&&(zt=Jr(),We(),S.shadowBufferLayout!==T.shadowBufferLayout&&(fr(),Ze=!0),(R||S.shadowGroundTexelFit!==T.shadowGroundTexelFit||S.shadowBufferLayout!==T.shadowBufferLayout)&&(w.dirty=!0,w.controller.invalidate()),Qe.publish(),t.triggerRepaint())},updateSoftSunShadows(m){m=m&&!a,nt!==m&&(We(),nt=m,fr(),w.controller.setSoftSun(m),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint())},updateTimeAnimating(m){C!==m&&(De.cancel(),C=m,m&&(J==null||J.pausePending()),m||(ur.flush(),nn=Number.NEGATIVE_INFINITY,sn&&!D&&mr(Dt),w.dirty=!0),t.triggerRepaint())},refreshProjectionDebug:aa,updateShadowIntensity(m){const S=Ke(m,0,1);if(v!==S){We(),v=S,w.shadowIntensity=v;for(const T of w.controller.lights)T.shadow.intensity=v;t.triggerRepaint()}},updateMapStyleContentVisibility(m){u!==m&&(u=m,Y(),t.triggerRepaint())},updateMapStyleElevationVisibility(m,S){F.setMapStyleElevationVisibility(m,S),t.triggerRepaint()},updateMapStyleLabelOverlayVisibility(m){F.setPointLabelOverlayVisible(m),t.triggerRepaint()},updateSunDebugVectorVisibility(m){w.sunVectorVisible!==m&&(We(),w.sunVectorVisible=m,w.sunVectorRoot.visible=m&&!!h,m?(w.frame.add(w.sunVectorRoot),Yr(async()=>{const{buildSunVector:S}=await import("./shadow-sun-vector-BhV55pFF.js");return{buildSunVector:S}},__vite__mapDeps([11,1,2,3,4,5,6,7,8,9,10])).then(({buildSunVector:S})=>{if(M||!w.sunVectorVisible||w.sunVector)return;const T=S();w.sunVector=T,w.sunVectorRoot.add(T.root),T.update(w.center,w.directionToSun,w.sunVectorLengthMeters),T.root.visible=!0,w.sunVectorRoot.visible=!!h,t.triggerRepaint()}).catch(S=>{M||console.error("Unable to load sun-vector diagnostics",S)})):(w.frame.remove(w.sunVectorRoot),w.sunVector&&(w.sunVectorRoot.remove(w.sunVector.root),w.sunVector.dispose(),w.sunVector=null)),t.triggerRepaint())},updateAtmosphericLutUsage(m){O.useTransmittanceLut===m.useTransmittanceLut&&O.useIrradianceLut===m.useIrradianceLut||(We(),O=m,E=null,h&&(Gt(h),Z()),t.triggerRepaint())},dispose(){var m,S,T,R,re,z;if(!M){M=!0,De.dispose(),Tl(),fr(),Qe.dispose(),Xe&&window.clearTimeout(Xe),ur.dispose(),$n(t),t.off(_e.STYLE_LOAD,sa),t.off(_e.MOVE_START,Qs),t.off(_e.MOVE,dn),t.off(_e.MOVE_END,Js),t.off(_e.RESIZE,ea),vl(),yl(),Sl(),Dt=null,mr(null);for(const U of Re(t))(m=U.setShadowSimulationStyle)==null||m.call(U,null),(S=U.setErrorTargetOverride)==null||S.call(U,null);for(const U of gt.values())F.layer.hasRuntime(U.runtime.id)&&F.layer.removeRuntime(U.runtime.id);gt.clear();try{L==null||L()}catch{}L=null,(R=(T=F.layer).setMapStyleProjectionVisible)==null||R.call(T,!0),p(),F.layer.hasRuntime(Vt.id)&&F.layer.removeRuntime(Vt.id),k&&F.layer.hasRuntime(k.id)&&F.layer.removeRuntime(k.id),B.dispose(),Xf(w),(z=(re=F.layer).setAccumulationController)==null||z.call(re,null),F.release();try{t.isStyleLoaded()&&t.setLight(l)}catch{}}}}},hg=({tiledShadows:t=!1,libreMap:e,shadowAreaMeters:r,terrain:i,mapLibreTerrain:n,terrainQuality:s,location:a,state:o,dateState:c,setDateState:l})=>{const u=W.useRef(null),d=sd(e),p=gc({dateState:c,setDateState:l,location:a,shadowState:o,onFrame:g=>{var x;o.enabled&&((x=u.current)==null||x.updateSolarPosition(zr(g,a)))}}),f=W.useMemo(()=>gu(i?{...i,geometryProjection:o.terrainGeometryProjection??i.geometryProjection??"ecef"}:void 0,Ta(o.shadowQuality),o.terrainErrorTarget),[i,o.shadowQuality,o.terrainErrorTarget,o.terrainGeometryProjection]),h=W.useRef(f);h.current=f;const[y,v]=W.useState(0);return W.useEffect(()=>{if(!e||!o.enabled)return;let g=null,x=null,A=null;const I=()=>{e.off(_e.STYLE_DATA,E),e.off(_e.STYLE_LOAD,E),e.off(_e.IDLE,E)},E=()=>{g||x!==null||A!==null||!e.isStyleLoaded()||(x=requestAnimationFrame(()=>{x=null,A=setTimeout(()=>{A=null,e.isStyleLoaded()&&(I(),g=dg(e,{shadowAreaMeters:r,terrain:h.current,mapLibreTerrain:n,terrainQuality:s}),u.current=g,v(O=>O+1))},0)}))};return e.on(_e.STYLE_DATA,E),e.on(_e.STYLE_LOAD,E),e.on(_e.IDLE,E),E(),()=>{I(),x!==null&&cancelAnimationFrame(x),A!==null&&clearTimeout(A),u.current=null,g==null||g.dispose(),g=null}},[e,r,o.enabled,n,s]),W.useEffect(()=>{var g;(g=u.current)==null||g.updateTerrain(f)},[f,y]),W.useEffect(()=>{var x;if(!o.enabled)return;const g=p.current??c;(x=u.current)==null||x.updateSolarPosition(zr(g,a))},[p,c,a,o.enabled,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateShadowQuality(Ta(o.shadowQuality)))},[o.enabled,o.shadowQuality,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateRenderQuality({shadowAdaptiveQuality:o.shadowAdaptiveQuality,shadowBufferLayout:t?o.shadowBufferLayout:void 0,shadowBufferFormat:o.shadowBufferFormat,shadowSunDiscSamples:o.shadowSunDiscSamples,shadowMsaaSamples:o.shadowMsaaSamples,shadowGroundTexelFit:o.shadowGroundTexelFit}))},[o.enabled,t,o.shadowAdaptiveQuality,o.shadowBufferLayout,o.shadowBufferFormat,o.shadowSunDiscSamples,o.shadowMsaaSamples,o.shadowGroundTexelFit,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateMeshErrorTarget(o.meshErrorTarget??null))},[o.enabled,o.meshErrorTarget,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateMeshCacheBudget(o.meshCacheBudgetBytes))},[o.enabled,o.meshCacheBudgetBytes,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateSoftSunShadows(o.softSunShadows??!0))},[o.enabled,o.softSunShadows,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateTimeAnimating((o.isAnimating??!1)||d))},[o.enabled,o.isAnimating,d,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateShadowIntensity(o.shadowIntensity??1))},[o.enabled,o.shadowIntensity,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateMapStyleContentVisibility(o.showMapStyleContent??!0))},[o.enabled,o.showMapStyleContent,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateMapStyleLabelOverlayVisibility((o.showMapStyleContent??!0)&&(o.showMapStyleLabels??!0)))},[o.enabled,o.showMapStyleContent,o.showMapStyleLabels,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateMapStyleElevationVisibility(o.showMapStyleElevationLines??!1,o.showMapStyleElevationLabels??!1))},[o.enabled,o.showMapStyleElevationLines,o.showMapStyleElevationLabels,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateSunDebugVectorVisibility((o.showProjectionDebugView??!1)&&(o.showSunDebugVector??!0)))},[o.enabled,o.showProjectionDebugView,o.showSunDebugVector,y]),W.useEffect(()=>{if(!e)return;const g=o.enabled&&(o.showProjectionDebugView??!1)&&(o.showTileBounds??!0);if(!g)return;const x=new Set,A=()=>{var O;const E=Re(e);for(const M of x)E.includes(M)||x.delete(M);for(const M of E)x.has(M)||((O=M.setTileBoundsVisible)==null||O.call(M,g),x.add(M))};A();const I=sc(e,A);return()=>{var E;I();for(const O of Re(e))(E=O.setTileBoundsVisible)==null||E.call(O,!1)}},[e,y,o.enabled,o.showProjectionDebugView,o.showTileBounds]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateAtmosphericLutUsage({useTransmittanceLut:o.useTransmittanceLut??!0,useIrradianceLut:o.useSkyIrradianceLut??!0}))},[o.enabled,o.useSkyIrradianceLut,o.useTransmittanceLut,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateTerrainColor(o.terrainColor??nc))},[o.enabled,o.terrainColor,y]),W.useEffect(()=>{var g;o.enabled&&((g=u.current)==null||g.updateBuildingAppearance({fullOpacity:o.buildingsFullOpacity??!0,uniformColor:o.buildingColor??vu,uniformColorMix:Ke(o.buildingColorMix??Su,0,1),textureColorCorrection:o.meshTextureColorCorrection??!0,textureSaturation:Ke(o.meshTextureSaturation??yu,0,1)}))},[o.buildingColor,o.buildingColorMix,o.buildingsFullOpacity,o.enabled,o.meshTextureSaturation,o.meshTextureColorCorrection,y]),null},mg=t=>({...t,animationMode:it.DAY,animationSpeed:4,isAnimating:!1,shadowIntensity:1,meshTextureColorCorrection:!0,showSunDebugVector:!0,showTileBounds:!0,showProjectionDebugView:!1,showDisplaySettings:!1,showMapStyleContent:!0,showMapStyleLabels:!0,showMapStyleElevationLines:!1,showMapStyleElevationLabels:!1,useTransmittanceLut:!0,useSkyIrradianceLut:!0,shadowBufferLayout:void 0,shadowBufferFormat:void 0,shadowSunDiscSamples:void 0,shadowMsaaSamples:void 0,shadowGroundTexelFit:void 0,shadowAdaptiveQuality:void 0}),pg=({location:t,state:e,setState:r,dateState:i,setDateState:n})=>{const s=e.animationMode??it.DAY,a=e.animationSpeed??4,o=(c,l)=>n(td(i,i.year,Yo(i.year,c,l),t));return b.jsxs(b.Fragment,{children:[b.jsxs("section",{className:"min-w-0",children:[b.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Datum"}),b.jsxs("div",{className:"grid grid-cols-2 gap-2","data-test-id":"shadow-date-shortcuts",children:[b.jsx("button",{type:"button",className:Ar,onClick:()=>n(rd(i,t)),children:"Heute"}),b.jsx("button",{type:"button",className:Ar,onClick:()=>o(2,21),children:"21. März"}),b.jsx("button",{type:"button",className:Ar,onClick:()=>o(5,21),children:"21. Juni"}),b.jsx("button",{type:"button",className:Ar,onClick:()=>o(11,21),children:"21. Dezember"})]})]}),b.jsxs("section",{children:[b.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Uhrzeit"}),b.jsx("div",{className:"grid grid-cols-4 gap-2",children:[9,12,15,18].map(c=>b.jsx("button",{type:"button",className:Ar,onClick:()=>n(zi(i,{...i,minutes:c*60},t)),children:cd(c)},c))})]}),b.jsxs("section",{children:[b.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Animation"}),b.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2",children:[b.jsx("div",{className:"flex shrink-0 overflow-hidden rounded-md border border-neutral-300",children:[[it.DAY,"Tagesverlauf"],[it.YEAR,"Jahresverlauf"]].map(([c,l])=>b.jsx("button",{type:"button",className:`${hc} ${s===c?"bg-amber-50 font-medium text-amber-700":"bg-white"}`,"aria-pressed":s===c,onClick:()=>{const u=c;r({...e,animationMode:u,isAnimating:s===u?!e.isAnimating:!0})},children:l},c))}),b.jsx(fc,{value:a,onChange:c=>r({...e,animationSpeed:c})})]})]})]})},fg=({location:t,state:e,setState:r,dateState:i,setDateState:n})=>{const s=e.shadowIntensity??1,a=W.useMemo(()=>zr(i,t),[i,t]);return b.jsxs("div",{className:"w-full","data-test-id":"shadow-simulation-secondary-panel",children:[b.jsxs("div",{className:"mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2",children:[b.jsxs("span",{className:"whitespace-nowrap text-sm tabular-nums text-neutral-500",children:["Höhe ",a.elevationDegrees.toFixed(0),"° · Azimut"," ",a.azimuthDegrees.toFixed(0),"°"]}),b.jsx("div",{className:"flex items-center gap-5 text-sm text-neutral-600",children:b.jsxs("button",{type:"button",className:"flex items-center gap-2 whitespace-nowrap hover:text-amber-700",onClick:()=>{r(mg(e)),n(id(i,t))},children:[b.jsx(Tt,{icon:Pu}),"Zurücksetzen"]})})]}),b.jsxs("div",{className:"grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-2",children:[b.jsx(pg,{location:t,state:e,setState:r,dateState:i,setDateState:n}),b.jsxs("section",{className:"min-w-0",children:[b.jsxs("h3",{className:"mb-1.5 flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-neutral-500",children:["Darstellung",b.jsx("button",{type:"button",className:"inline-flex items-center justify-center p-1 text-neutral-700 hover:text-amber-700","aria-label":"Darstellungseinstellungen",title:"Darstellungseinstellungen","aria-expanded":e.showDisplaySettings??!1,onClick:()=>r({...e,showDisplaySettings:!e.showDisplaySettings}),"data-test-id":"shadow-simulation-display-settings",children:b.jsx(Tt,{icon:Ou})})]}),b.jsxs("label",{className:"grid grid-cols-[110px_minmax(0,1fr)_42px] items-center gap-3 text-sm text-neutral-700",children:[b.jsx("span",{children:"Intensität"}),b.jsx("input",{type:"range",min:0,max:1,step:.01,value:s,onChange:o=>r({...e,shadowIntensity:Number(o.currentTarget.value)}),className:"shadow-simulation-range min-w-0 cursor-pointer",style:mc(s,0,1),"aria-label":"Schattenintensität","data-test-id":"shadow-simulation-intensity"}),b.jsxs("span",{className:"text-right tabular-nums",children:[Math.round(s*100),"%"]})]})]})]})]})},gg=W.lazy(()=>Yr(()=>import("./ShadowProjectionDebugView-DYSIM2kS.js"),__vite__mapDeps([12,1,2,3,4,5,6,7,8,9,10,13])).then(t=>({default:t.ShadowProjectionDebugView}))),vg=W.lazy(()=>Yr(()=>import("./ShadowSimulationDisplaySettingsPanel-BDy4u1Da.js"),__vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10])).then(t=>({default:t.ShadowSimulationDisplaySettingsPanel}))),yg=W.lazy(()=>Yr(()=>import("./ShadowSimulationCurveSettings-CpGo3P1Z.js"),__vite__mapDeps([15,1,2,3,4,5,6,7,8,9,10])).then(t=>({default:t.ShadowSimulationCurveSettings}))),Sg="#1677ff",wg=({config:t,debugEnabled:e=!0,libreMap:r,targeted:i,sharedState:n,setSharedState:s,sharedDateState:a,setSharedDateState:o})=>{var F,oe;const{year:c,initialDayOfYear:l,initialMinutes:u,latitude:d=Ei.latitude,longitude:p=Ei.longitude,timeZone:f=ac,shadowAreaMeters:h,terrain:y,terrainSources:v,mapLibreTerrain:g,controlPosition:x="topleft",controlOrder:A=70,experimentalTiledShadows:I=!1}=t??{},E=dc(r,d,p),O=W.useMemo(()=>wu({terrain:y,terrainSources:v}),[y,v]),M=W.useMemo(()=>a??Tu({year:c,initialDayOfYear:l,initialMinutes:u,timeZone:f},E),[a,l,u,E,f,c]),C=n??O,D=W.useMemo(()=>e?C:{...C,showProjectionDebugView:!1,showTileDiagnostics:!1},[e,C]),L=a??M,$=W.useMemo(()=>v??(y?[{label:y.id,terrain:y}]:void 0),[y,v]),Y=((F=$==null?void 0:$.find(({terrain:P})=>P.id===C.terrainSourceId))==null?void 0:F.terrain)??((oe=$==null?void 0:$[0])==null?void 0:oe.terrain);return W.useEffect(()=>{n||s(O)},[O,s,n]),W.useEffect(()=>{a||o(M)},[M,o,a]),i?b.jsx(fg,{location:E,state:C,setState:s,dateState:L,setDateState:o}):b.jsxs(b.Fragment,{children:[r&&b.jsx(_u,{position:x,order:A,children:b.jsx(Hu,{title:C.enabled?"Schattensimulation ausschalten":"Schattensimulation einschalten",placement:"right",children:b.jsx(xu,{onClick:()=>s({...C,enabled:!C.enabled}),dataTestId:"shadow-simulation-control-button","aria-label":C.enabled?"Schattensimulation ausschalten":"Schattensimulation einschalten","aria-pressed":C.enabled,children:b.jsx(Tt,{icon:oc,style:C.enabled?{color:Sg}:void 0})})})}),b.jsx(hg,{tiledShadows:I,libreMap:r,shadowAreaMeters:h,terrain:Y,mapLibreTerrain:g,terrainQuality:C.terrainQuality,location:E,state:D,dateState:L,setDateState:o}),C.controlStyle===_a.CURVE&&b.jsx(W.Suspense,{fallback:null,children:b.jsx(yg,{location:E,dateState:L,setDateState:o,onClose:()=>s({...C,controlStyle:_a.QUICK})})}),C.showDisplaySettings&&b.jsx(W.Suspense,{fallback:null,children:b.jsx(vg,{tiledShadows:I,debugEnabled:e,state:C,setState:s,terrainSources:$,map:r})}),e&&C.enabled&&C.showProjectionDebugView&&r&&b.jsx(W.Suspense,{fallback:null,children:b.jsx(gg,{map:r,solarPosition:zr(L,E),settings:{showSunDebugVector:C.showSunDebugVector??!0,showTileBounds:C.showTileBounds??!0},onSettingsChange:P=>s({...C,...P}),onClose:()=>s({...C,showProjectionDebugView:!1})})})]})},Fg=Object.freeze(Object.defineProperty({__proto__:null,DEFAULT_SHADOW_SIMULATION_TIME_ZONE:ac,SHADOW_TERRAIN_QUALITY:Ge,ShadowAnimationSpeedControl:fc,ShadowSimulationHeaderControlsView:dd,ShadowSimulationView:wg,clampShadowSimulationSelectionToDaylight:Eu,formatShadowSelection:Ru,getSolarPosition:zr,renderShadowReceiverObject:ts,useShadowAnimation:gc},Symbol.toStringTag,{value:"Module"}));export{Mg as M,Wr as S,ts as a,Pg as b,Ng as c,Cg as d,Ag as e,Ma as f,Vu as g,gs as h,Fg as i,Og as p,Lg as r,ju as s,gc as u};
