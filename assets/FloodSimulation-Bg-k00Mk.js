import{n as H,r as _n}from"./rolldown-runtime-BsfBoppg.js";import{n as bt}from"./vendor-maplibre-DXGTeEsb.js";import{O as Je,c as _t}from"./vendor-react-core-DcVJmzeT.js";import{gr as Mn,yr as Ae}from"./src-BoC_GTqB.js";import{At as On,Nt as Rn,X as wt,Z as No,br as An,ci as Io,er as kn,jn as Tn,ur as zn}from"./vendor-ui-icons-CJZBwoPa.js";import{_t as Wo,b as En,gt as Po,y as at}from"./vendor-ui-BORQay1b.js";import{An as Cn,C as le,It as Pt,Ot as it,_ as jt,a as Dn,b as Fn,g as We,i as Nn,kn as In,kt as Wn,nr as pe,q as Pn,tr as ke,y as jn}from"./three.module-DralSTXQ.js";import{n as Hn,o as Gn,t as $n}from"./src-BzBDcTSs.js";import{G as Ht,T as Un,t as jo}from"./src-5mdUY5Tc.js";import{a as Bn,o as qn}from"./registry-BS3a4CTr.js";import{M as Vn}from"./three-tiles-runtime-D_6qTFjB.js";import{i as Yn,r as Xn,t as Kn}from"./AddonStateContext-BDstRYsg.js";import{a as Gt,i as $t,o as Zn}from"./caged-addons-DWglFmhY.js";var lt,Jn,Ho,Pe,st,Q,Ut,Bt,qt,St,Go;function Mt(){return(Mt=H((()=>{Bn(),we(),lt="floodSimulation",Jn="carma::floodSimulationState",Ho=t=>{const e=qn(t).find(({kind:n})=>n===lt);return(e?.kind===lt?e.config?.storageKey:void 0)||"carma::floodSimulationState"},Pe=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),st=t=>typeof t=="string"&&t.length>0,Q=t=>typeof t=="number"&&Number.isFinite(t),Ut=t=>{if(!(!Pe(t)||!st(t.tiles)))return{tiles:t.tiles,tileSize:Q(t.tileSize)?t.tileSize:void 0,minzoom:Q(t.minzoom)?t.minzoom:void 0,maxzoom:Q(t.maxzoom)?t.maxzoom:void 0,encoding:t.encoding==="terrarium"||t.encoding==="mapbox"?t.encoding:void 0}},Bt=t=>Array.isArray(t)&&t.length===2&&Q(t[0])&&Q(t[1])&&t[0]<=t[1]?[t[0],t[1]]:null,qt=t=>{const e={...ye};if(!Pe(t))return e;for(const n of Object.keys(de)){const o=t[n];if(Q(o)){const[a,d]=de[n];e[n]=Math.min(d,Math.max(a,o))}}return e},St=t=>{try{const e=window.localStorage.getItem(t);if(!e)return;const n=JSON.parse(e);if(!Pe(n))return;const o=Ut(n.terrain);if(!o)return;const a=Bt(n.range);return{...fe,isOn:n.isOn===!0,title:st(n.title)?n.title:fe.title,terrain:o,level:Q(n.level)?n.level:null,range:a,fixedRange:n.fixedRange===!0&&a!==null,opacity:Q(n.opacity)?Math.max(0,Math.min(1,n.opacity)):fe.opacity,look:qt(n.look)}}catch(e){console.warn("[ADDON STATE] the stored flood is unusable",e);return}},Go=(t,e)=>{try{const{isLoading:n,panelOpen:o,...a}=e;window.localStorage.setItem(t,JSON.stringify(a))}catch(n){console.warn("[ADDON STATE] the flood could not be stored",n)}}})))()}var je,ee,$o,Uo,Vt,ct,Te,ze,Bo,Yt,qo,Vo,Xt,Kt,se,Zt,Jt,Qt,ut,Yo;function Ce(){return(Ce=H((()=>{Mn(),je=bt(),ee={tiles:Ae.url,tileSize:Ae.tileSize,minzoom:Ae.minzoom,maxzoom:Ae.maxzoom,encoding:Ae.encoding},$o=t=>({tiles:t?.tiles??ee.tiles,tileSize:t?.tileSize??ee.tileSize,minzoom:t?.minzoom??ee.minzoom,maxzoom:t?.maxzoom??ee.maxzoom,encoding:t?.encoding??ee.encoding}),Uo=-1e3,Vt=24,ct=.25,Te=(t,e,n)=>Math.min(n,Math.max(e,t)),ze=t=>Te(t,0,1),Bo=(t,e)=>{const n=t.getBounds(),o=je.MercatorCoordinate.fromLngLat(n.getSouthWest()),a=je.MercatorCoordinate.fromLngLat(n.getNorthEast()),d=Math.min(o.x,a.x),h=Math.max(o.x,a.x),g=Math.min(o.y,a.y),p=Math.max(o.y,a.y),b=(h-d)*ct,_=(p-g)*ct,y=ze(d-b),s=ze(h+b),i=ze(g-_),u=ze(p+_);let m=Te(Math.round(t.getZoom()),e.minzoom,e.maxzoom);for(;;){const x=2**m,c=Math.floor(y*x),M=Math.min(x-1,Math.floor(s*x)),A=Math.floor(i*x),S=Math.min(x-1,Math.floor(u*x)),O=M-c+1,T=S-A+1;if(O*T<=Vt)return{zoom:m,x0:c,y0:A,cols:O,rows:T};if(m<=e.minzoom)return Yt(t,m,c,A,O,T);m-=1}},Yt=(t,e,n,o,a,d)=>{const h=2**e,g=je.MercatorCoordinate.fromLngLat(t.getCenter()),p=Math.min(a,6),b=Math.min(d,4),_=Math.floor(g.x*h),y=Math.floor(g.y*h);return{zoom:e,x0:Te(_-Math.floor(p/2),n,n+a-p),y0:Te(y-Math.floor(b/2),o,o+d-b),cols:p,rows:b}},qo=(t,e)=>t.zoom===e.zoom&&e.x0>=t.x0&&e.y0>=t.y0&&e.x0+e.cols<=t.x0+t.cols&&e.y0+e.rows<=t.y0+t.rows,Vo=(t,e)=>t.zoom===e.zoom&&t.x0===e.x0&&t.y0===e.y0&&t.cols===e.cols&&t.rows===e.rows,Xt=(t,e,n,o)=>t.replaceAll("{z}",String(e)).replaceAll("{x}",String(n)).replaceAll("{y}",String(o)),Kt=48,se=new Map,Zt=()=>{if(se.size<=Kt)return;const t=se.keys().next().value;t!==void 0&&se.delete(t)},Jt=t=>{const e=se.get(t);if(e)return e;const n=fetch(t).then(o=>{if(o.status===404)return null;if(!o.ok)throw new Error(`DEM tile ${o.status}: ${t}`);return o.blob().then(a=>createImageBitmap(a,{premultiplyAlpha:"none",colorSpaceConversion:"none"}))}).catch(o=>{throw se.delete(t),o});return se.set(t,n),Zt(),n},Qt=(t,e,n,o)=>o==="mapbox"?-1e4+(t*65536+e*256+n)*.1:t*256+e+n/256-32768,ut=2,Yo=async(t,e,n)=>{const{tileSize:o,encoding:a}=t,{zoom:d,x0:h,y0:g,cols:p,rows:b}=e,_=await Promise.all(Array.from({length:p*b},(x,c)=>{const M=c%p,A=Math.floor(c/p);return Jt(Xt(t.tiles,d,h+M,g+A)).catch(S=>(n?.(S),null))})),y=document.createElement("canvas");y.width=p*o,y.height=b*o;const s=y.getContext("2d",{willReadFrequently:!0});if(!s)throw new Error("[FLOOD] 2d canvas context is unavailable");s.fillStyle="#000",s.fillRect(0,0,y.width,y.height);let i=!1;_.forEach((x,c)=>{if(!x)return;i=!0;const M=c%p,A=Math.floor(c/p);s.drawImage(x,M*o,A*o,o,o)});let u=Number.POSITIVE_INFINITY,m=Number.NEGATIVE_INFINITY;if(i){const{data:x,width:c,height:M}=s.getImageData(0,0,y.width,y.height);for(let A=0;A<M;A+=ut){let S=A*c*4;for(let O=0;O<c;O+=ut,S+=8){const T=Qt(x[S],x[S+1],x[S+2],a);T<-1e3||(T<u&&(u=T),T>m&&(m=T))}}i=Number.isFinite(u)}return{...e,tileSize:o,canvas:y,minHeight:i?u:0,maxHeight:i?m:0,hasData:i}}})))()}var F,ye,de,dt,fe,j,He,Ge,ie,$e,ft,mt,Qe,Xo;function we(){return(we=H((()=>{F=Je(),Kn(),Mt(),Ce(),ye={waveHeight:.4,waveLength:6,waveSpeed:1,flowDirection:0,flowSpeed:0,shoreWidth:.08,depthScale:2},de={waveHeight:[0,1],waveLength:[1,30],waveSpeed:[0,3],flowDirection:[0,360],flowSpeed:[0,3],shoreWidth:[0,2],depthScale:[1,20]},dt=t=>{const e={...ye};if(!t)return e;for(const n of Object.keys(de)){const o=t[n];if(typeof o=="number"&&Number.isFinite(o)){const[a,d]=de[n];e[n]=Math.min(d,Math.max(a,o))}}return e},fe={isOn:!1,title:"Hochwasser",terrain:ee,level:null,range:null,fixedRange:!1,opacity:1,look:ye,isLoading:!1,panelOpen:!1},j=.1,He=t=>Math.round(t/j)/(1/j),Ge=(t,e)=>e?Math.min(e[1],Math.max(e[0],t)):t,ie=t=>`${t.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1})} m`,$e=(t,e)=>t.title===e.title&&t.terrain.tiles===(e.terrain?.tiles??ee.tiles),ft=(t,e)=>Object.keys(de).every(n=>t[n]===e[n]),mt=()=>{const[t,e]=Xn("floodSimulation"),n=Yn(),o=F.useMemo(()=>Ho(n),[n]),a=F.useMemo(()=>St(o),[o]);return{state:t??a??fe,setState:F.useCallback(d=>e(h=>{const g=d(h??St(o)??fe);return Go(o,g),g}),[e,o])}},Qe=()=>{const{state:t,setState:e}=mt(),n=F.useCallback(s=>e(i=>i.isOn===s?i:{...i,isOn:s}),[e]),o=F.useCallback(()=>e(s=>({...s,isOn:!s.isOn})),[e]),a=F.useCallback(s=>e(i=>{const u=He(Ge(s,i.range));return i.level===u?i:{...i,level:u}}),[e]),d=F.useCallback(s=>e(i=>{if(i.level===null)return i;const u=He(Ge(i.level+s,i.range));return i.level===u?i:{...i,level:u}}),[e]),h=F.useCallback((s,i)=>e(u=>{const m=u.fixedRange&&u.range?u.range:[Math.floor(s/j)*j,Math.ceil(i/j)*j],x=He(Ge(u.level??s+2,m));return u.range&&u.range[0]===m[0]&&u.range[1]===m[1]&&u.level===x?u:{...u,range:m,level:x}}),[e]),g=F.useCallback(s=>e(i=>{const u=Math.max(0,Math.min(1,s));return i.opacity===u?i:{...i,opacity:u}}),[e]),p=F.useCallback(s=>e(i=>{const u=dt({...i.look,...s});return ft(i.look,u)?i:{...i,look:u}}),[e]),b=F.useCallback(()=>e(s=>ft(s.look,ye)?s:{...s,look:ye}),[e]),_=F.useCallback(s=>e(i=>i.isLoading===s?i:{...i,isLoading:s}),[e]),y=F.useCallback(s=>e(i=>i.panelOpen===s?i:{...i,panelOpen:s}),[e]);return{...t,label:t.level===null?"…":ie(t.level),setOn:n,toggle:o,setLevel:a,stepLevel:d,setRangeFromGround:h,setOpacity:g,setLook:p,resetLook:b,setLoading:_,setPanelOpen:y}},Xo=()=>{const{state:t,setState:e}=mt(),n=F.useCallback((o,a)=>$e(o,a)?o.isOn?o:{...o,isOn:!0}:{...fe,title:a.title,terrain:a.terrain??ee,level:a.level??null,range:a.range??null,fixedRange:a.range!==void 0,opacity:a.opacity??1,look:dt(a.look),isOn:!0},[]);return{startFlood:F.useCallback(o=>e(a=>n(a,o)),[e,n]),toggleFlood:F.useCallback(o=>e(a=>$e(a,o)&&a.isOn?{...a,isOn:!1}:n(a,o)),[e,n]),isFloodRunning:F.useCallback(o=>t.isOn&&$e(t,o),[t])}}})))()}var eo,to,oo,Ue,Be,qe,no,ro,ao,io,Ko;function Zo(){return(Zo=H((()=>{eo=88,to=24,oo=28,Ue=32767,Be=t=>{const e=new Int32Array(t.length);let n=0;for(let o=0;o<t.length;o+=1){const a=t[o];n+=a>>1^-(a&1),e[o]=n}return e},qe=(t,e,n)=>{const o=new Uint16Array(n);for(let a=0;a<n;a+=1)o[a]=t.getUint16(e+a*2,!0);return o},no=(t,e,n,o)=>{const a=new Uint32Array(n);let d=0;for(let h=0;h<n;h+=1){const g=o?t.getUint32(e+h*4,!0):t.getUint16(e+h*2,!0);a[h]=d-g,g===0&&(d+=1)}return a},ro=t=>{const e=new DataView(t);if(t.byteLength<92)throw new Error(`[FLOOD] quantized-mesh tile too short: ${t.byteLength} bytes`);const n=e.getFloat32(to,!0),o=e.getFloat32(oo,!0)-n;let a=eo;const d=e.getUint32(a,!0);a+=4;const h=Be(qe(e,a,d));a+=d*2;const g=Be(qe(e,a,d));a+=d*2;const p=Be(qe(e,a,d));a+=d*2;const b=new Float32Array(d),_=new Float32Array(d),y=new Float32Array(d);for(let m=0;m<d;m+=1)b[m]=h[m]/Ue,_[m]=g[m]/Ue,y[m]=n+p[m]/Ue*o;const s=d>65536,i=s?4:2;a%i!==0&&(a+=i-a%i);const u=e.getUint32(a,!0);return a+=4,{u:b,v:_,height:y,indices:no(e,a,u*3,s)}},ao=t=>t.length>2&&t[0]===31&&t[1]===139,io=async t=>{const e=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()},Ko=async t=>{const e=new Uint8Array(t,0,Math.min(2,t.byteLength));return ro(ao(e)?await io(t):t)}})))()}var lo,ce,so,ht,co,uo,Ve,Jo,fo,ve,mo,Qo,en,ho,go,ue,po,tn,on;function nn(){return(nn=H((()=>{lo=bt(),Zo(),ce=.5,so=160,ht=.25,co=1,uo=t=>t.endsWith("/")?t:`${t}/`,Ve=new Map,Jo=t=>{const e=uo(t.url),n=Ve.get(e);if(n)return n;const o=fetch(`${e}layer.json`).then(a=>{if(!a.ok)throw new Error(`[FLOOD] layer.json ${a.status}: ${e}`);return a.json()}).then(a=>{if(a.scheme&&a.scheme!=="tms")throw new Error(`[FLOOD] unsupported tiling scheme ${a.scheme}: ${e}`);const d=a.available??[];return{baseUrl:e,template:a.tiles[0]??"{z}/{x}/{y}.terrain?v={version}",version:a.version??"1.0.0",available:d,maxLevel:Math.max(0,a.maxzoom??d.length-1)}}).catch(a=>{throw Ve.delete(e),a});return Ve.set(e,o),o},fo=(t,{level:e,x:n,y:o})=>(t.available[e]??[]).some(a=>n>=a.startX&&n<=a.endX&&o>=a.startY&&o<=a.endY),ve=(t,e,n)=>Math.min(n,Math.max(e,t)),mo=t=>{const e=t.getBounds(),n=e.getWest(),o=e.getEast(),a=e.getSouth(),d=e.getNorth(),h=(o-n)*ht,g=(d-a)*ht;return{west:ve(n-h,-180,180),east:ve(o+h,-180,180),south:ve(a-g,-90,90),north:ve(d+g,-90,90)}},Qo=(t,e)=>{const{west:n,east:o,south:a,north:d}=mo(t);let h=ve(Math.round(t.getZoom())-co,0,e.maxLevel);for(;;){const g=180/2**h,p=Math.floor((n+180)/g),b=Math.floor((o+180)/g),_=Math.floor((a+90)/g),y=Math.floor((d+90)/g);if((b-p+1)*(y-_+1)<=so||h===0){const s=[];for(let i=_;i<=y;i+=1)for(let u=p;u<=b;u+=1){const m={level:h,x:u,y:i};fo(e,m)&&s.push(m)}return s}h-=1}},en=({level:t,x:e,y:n})=>`${t}/${e}/${n}`,ho=(t,{level:e,x:n,y:o})=>t.baseUrl+t.template.replaceAll("{z}",String(e)).replaceAll("{x}",String(n)).replaceAll("{y}",String(o)).replaceAll("{version}",t.version),go=400,ue=new Map,po=()=>{for(;ue.size>go;){const t=ue.keys().next().value;if(t===void 0)return;ue.delete(t)}},tn=(t,e)=>{const n=ho(t,e),o=ue.get(n);if(o)return o;const a=fetch(n,{headers:{Accept:"application/vnd.quantized-mesh,application/octet-stream;q=0.9"}}).then(d=>{if(d.status===404)return null;if(!d.ok)throw new Error(`[FLOOD] surface tile ${d.status}: ${n}`);return d.arrayBuffer().then(Ko)}).catch(d=>{throw ue.delete(n),d});return ue.set(n,a),po(),a},on=(t,e,n)=>{let o=0;for(const{tile:_}of t){const{height:y,indices:s}=_;for(let i=0;i<s.length;i+=3)(y[s[i]]>=ce||y[s[i+1]]>=ce||y[s[i+2]]>=ce)&&(o+=1)}const a=new Float32Array(o*9),d=new Float32Array(o*3),h=new Float32Array(o*3);let g=Number.POSITIVE_INFINITY,p=Number.NEGATIVE_INFINITY,b=0;for(const{key:_,tile:y}of t){const s=180/2**_.level,i=_.x*s-180,u=_.y*s-90,{u:m,v:x,height:c,indices:M}=y,A=new Float32Array(m.length),S=new Float32Array(m.length);for(let O=0;O<m.length;O+=1){const T=lo.MercatorCoordinate.fromLngLat([i+m[O]*s,u+x[O]*s],0);A[O]=(T.x-e.x)/n,S[O]=(T.y-e.y)/n}for(let O=0;O<M.length;O+=3){const T=M[O],Y=M[O+1],W=M[O+2],X=c[T],G=c[Y],$=c[W],C=X>=ce,q=G>=ce,z=$>=ce,te=Number(C)+Number(q)+Number(z);if(te===0)continue;const me=((C?X:0)+(q?G:0)+(z?$:0))/te;for(const[Se,De,Le]of[[T,X,C],[Y,G,q],[W,$,z]]){const oe=Le?De:me;a[b*3]=A[Se],a[b*3+1]=0,a[b*3+2]=S[Se],d[b]=oe,h[b]=Le?1:0,oe<g&&(g=oe),oe>p&&(p=oe),b+=1}}}return{positions:a,surface:d,wet:h,minLevel:Number.isFinite(g)?g:0,maxLevel:Number.isFinite(p)?p:0}}})))()}var rn,Lt;function an(){return(an=H((()=>{rn={color:"#0b2a4a",luminosity:.35,roughness:.15,opacity:.8,mirror:.3,sky:"sky",clouds:.5,sunAzimuth:312,sunElevation:53,rippleGain:8,viscosity:0,unrest:60,unrestStrength:.02,ringEvery:1.75,rain:0},Lt={sky:{label:"Himmel",zenith:[.32,.5,.78],horizon:[.8,.86,.93],clouds:[.97,.97,.98],sun:[1,.97,.9]},overcast:{label:"Bedeckt",zenith:[.58,.61,.66],horizon:[.8,.82,.84],clouds:[.88,.89,.9],sun:[.5,.5,.48]},dawn:{label:"Morgen",zenith:[.36,.45,.66],horizon:[.95,.8,.72],clouds:[.98,.86,.82],sun:[1,.85,.7]},sunset:{label:"Abend",zenith:[.22,.25,.45],horizon:[1,.6,.36],clouds:[.95,.62,.5],sun:[1,.65,.35]}}})))()}var gt,Qn,vo,xo,yo,pt,vt,xt,wo,So,Lo,ln;function Ot(){return(Ot=H((()=>{gt=bt(),Dn(),jo(),nn(),Zn(),an(),Ce(),Qn="carma-flood-simulation",vo="#6666d9",xo="#3a3aa6",yo=30,pt=new pe(-.45,.8,-.4).normalize(),vt=pt.clone().add(new pe(0,1,0)).normalize(),xt=60,wo=`
  varying vec2 vLocal;
  #ifdef MODEL_SURFACE
    attribute float aSurface;
    attribute float aWet;
    uniform float uHeightScale;
    varying float vSurface;
    varying float vWet;
  #endif
  void main() {
    vec3 p = position;
    #ifdef MODEL_SURFACE
      // each vertex stands at the model's water level; 0 on a flat map
      p.y = aSurface * uHeightScale;
      vSurface = aSurface;
      vWet = aWet;
    #endif
    // scene-local metres from the layer's origin; the group above the mesh
    // only places them in whatever scene draws them
    vLocal = p.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,So=`
  precision highp float;

  uniform sampler2D uTerrain;
  uniform vec2 uTexSize;
  uniform vec2 uPixelOrigin;
  uniform float uPixelsPerMeter;
  uniform float uEncoding;
  uniform float uLevel;
  uniform float uOpacity;
  uniform float uMetersPerScreenPixel;
  uniform vec3 uShallow;
  uniform vec3 uDeep;

  // the look
  uniform float uWaveHeight;
  uniform float uWaveLength;
  uniform float uShoreWidth;
  uniform float uDepthScale;
  uniform vec2 uFlowDir;   // unit, scene xz
  uniform float uFlowSpeed;
  // the clocks, advanced in JS so a changed speed never jumps the pattern
  uniform float uWaveTime; // seconds of wave travel
  uniform float uFlowTime; // seconds of current
  uniform vec2 uDrift;     // metres the pattern has drifted with the current
  #ifdef RIPPLES
    uniform sampler2D uRipple;
    uniform vec2 uRippleOrigin; // scene-local metres of the field's corner
    uniform float uRippleSize;  // metres per side
    uniform vec3 uEye;          // camera: local x, altitude, local z
    uniform float uRippleGain;  // slope multiplier for the simulated ripples
    uniform float uSkyMirror;   // sky share mirrored even when looking down
    uniform vec3 uWaterColor;
    uniform float uLuminosity;
    uniform float uRoughness;   // 0 to 0.6
    uniform float uWaterOpacity;
    uniform vec3 uSkyZenith;
    uniform vec3 uSkyHorizon;
    uniform vec3 uCloudColor;
    uniform float uCloudCover;
    uniform float uCloudTime;   // seconds, the clouds drift
    uniform vec3 uSunDir;       // unit: local x east, up, local z south
    uniform vec3 uSunColor;
  #endif

  varying vec2 vLocal;
  #ifdef MODEL_SURFACE
    varying float vSurface;
    varying float vWet;
  #endif

  const float TAU = 6.28318530718;
  const float GRAVITY = 9.81;
  const vec3 LIGHT = vec3(${pt.toArray().map(t=>t.toFixed(5)).join(", ")});
  const vec3 HALF = vec3(${vt.toArray().map(t=>t.toFixed(5)).join(", ")});
  const float GLINT_FLAT = ${Math.pow(vt.y,xt).toFixed(6)};

  // one deep-water wave train: adds its slope to \`grad\`
  void wave(vec2 p, vec2 dir, float waveLen, float steepness, float t, inout vec2 grad) {
    float k = TAU / waveLen;
    float omega = sqrt(GRAVITY * k);
    // a slow bend along the crest, so the fronts curve instead of ruling the
    // surface into a hatch of straight lines
    float bend = 0.9 * sin(0.13 * k * dot(vec2(-dir.y, dir.x), p));
    float phase = k * dot(dir, p) - omega * t + bend;
    // amplitude is steepness * wavelength, so the slope is steepness * TAU
    grad += dir * (steepness * TAU * cos(phase));
  }

  // the channel bytes back out of the normalised sample
  float decode(vec3 c) {
    vec3 b = floor(c * 255.0 + 0.5);
    if (uEncoding > 0.5) {
      return -10000.0 + (b.r * 65536.0 + b.g * 256.0 + b.b) * 0.1;
    }
    return b.r * 256.0 + b.g + b.b / 256.0 - 32768.0;
  }

  float texel(vec2 ij) {
    return decode(texture2D(uTerrain, (ij + 0.5) / uTexSize).rgb);
  }

  #ifdef RIPPLES
    // value noise for the clouds the water mirrors
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }
    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 5; i++) {
        v += a * vnoise(p);
        p = p * 2.03 + vec2(1.7, 9.2);
        a *= 0.5;
      }
      return v;
    }
  #endif

  void main() {
    #ifdef MODEL_SURFACE
      // where the model is dry, past the middle of a shoreline triangle
      if (vWet < 0.5) {
        discard;
      }
      float level = vSurface;
    #else
      float level = uLevel;
    #endif

    vec2 p = uPixelOrigin + vLocal * uPixelsPerMeter;
    if (p.x < 0.5 || p.y < 0.5 || p.x > uTexSize.x - 0.5 || p.y > uTexSize.y - 0.5) {
      discard;
    }

    // bilinear by hand: the texture is NEAREST because filtering encoded
    // bytes would mix a red step of 256 m into the answer
    vec2 pf = p - 0.5;
    vec2 i = floor(pf);
    vec2 f = pf - i;
    float h00 = texel(i);
    float h10 = texel(i + vec2(1.0, 0.0));
    float h01 = texel(i + vec2(0.0, 1.0));
    float h11 = texel(i + vec2(1.0, 1.0));
    if (min(min(h00, h10), min(h01, h11)) < ${Uo.toFixed(1)}) {
      discard;
    }
    float ground = mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);

    float depth = level - ground;
    if (depth <= 0.0) {
      discard;
    }

    float deepness = 1.0 - exp(-depth / uDepthScale);
    vec3 color = mix(uShallow, uDeep, deepness);
    #ifdef RIPPLES
      color = uWaterColor * (0.25 + 2.0 * uLuminosity) * mix(1.3, 0.8, deepness);
    #endif

    // the pattern rides on the current: sample it upstream of here
    vec2 q = vLocal - uDrift;

    // wave trains lean a little into the current, so a flow reads as fronts
    // across it without all three trains collapsing into one set of stripes.
    // The mix stays well under half, so it cannot cancel a train to zero.
    float lean = clamp(uFlowSpeed / 4.0, 0.0, 0.25);
    vec2 d0 = normalize(mix(vec2(0.80, 0.60), uFlowDir, lean));
    vec2 d1 = normalize(mix(vec2(-0.55, 0.83), uFlowDir, lean));
    vec2 d2 = normalize(mix(vec2(0.20, -0.98), uFlowDir, lean));

    // a wave shorter than two screen pixels would alias into noise, so each
    // family fades out before its length gets there
    float fineWeight = 1.0 - smoothstep(uWaveLength / 6.0, uWaveLength / 2.0, uMetersPerScreenPixel);
    float swellLength = uWaveLength * 7.0;
    float swellWeight = 1.0 - smoothstep(swellLength / 6.0, swellLength / 2.0, uMetersPerScreenPixel);

    // amplitude as a share of wavelength: 2 % at full height, a gentle chop
    float steep = uWaveHeight * 0.02;
    vec2 grad = vec2(0.0);
    if (fineWeight > 0.0) {
      vec2 g = vec2(0.0);
      wave(q, d0, uWaveLength, steep, uWaveTime, g);
      wave(q, d1, uWaveLength * 0.62, steep, uWaveTime + 1.7, g);
      wave(q, d2, uWaveLength * 0.41, steep, uWaveTime + 3.1, g);
      grad += g * fineWeight;
    }
    if (swellWeight > 0.0) {
      vec2 g = vec2(0.0);
      wave(q, vec2(0.71, 0.71), swellLength, steep * 0.3, uWaveTime * 0.6, g);
      wave(q, vec2(-0.35, 0.94), swellLength * 0.7, steep * 0.3, uWaveTime * 0.6 + 2.3, g);
      grad += g * swellWeight;
    }
    #ifdef RIPPLES
      // the simulated ripples: slope from the height field, faded out where
      // a texel gets smaller than a few screen pixels and at the field's edge
      vec2 ruv = (vLocal - uRippleOrigin) / uRippleSize;
      if (ruv.x > 0.0 && ruv.y > 0.0 && ruv.x < 1.0 && ruv.y < 1.0) {
        float texelM = uRippleSize / ${$t.toFixed(1)};
        vec2 du = vec2(1.0 / ${$t.toFixed(1)}, 0.0);
        float hx = texture2D(uRipple, ruv + du.xy).r - texture2D(uRipple, ruv - du.xy).r;
        float hz = texture2D(uRipple, ruv + du.yx).r - texture2D(uRipple, ruv - du.yx).r;
        vec2 rippleGrad = vec2(hx, hz) / (2.0 * texelM);
        float pixelM = length(fwidth(vLocal));
        float detail = 1.0 - smoothstep(texelM * 3.0, texelM * 12.0, pixelM);
        vec2 rim = min(ruv, 1.0 - ruv);
        float inside = smoothstep(0.0, 0.15, min(rim.x, rim.y));
        grad += rippleGrad * uRippleGain * detail * inside;
      }
    #endif
    vec3 normal = normalize(vec3(-grad.x, 1.0, -grad.y));

    // slope shading: the side facing the sun a little brighter, the other a
    // little darker, nothing on a flat surface
    float shade = dot(normal, LIGHT) - LIGHT.y;
    color *= 1.0 + shade * 0.5;

    // glints: the slope that mirrors the sun into the eye; zero when flat
    float glint = max(pow(max(dot(normal, HALF), 0.0), ${xt.toFixed(1)}) - GLINT_FLAT, 0.0);
    color += glint * 0.5;

    // how much of the sky the surface mirrors (Fresnel); 0 without ripples
    float mirror = 0.0;
    float sunGlow = 0.0;
    #ifdef RIPPLES
      vec3 toEye = normalize(uEye - vec3(vLocal.x, level, vLocal.y));
      float facing = max(dot(normal, toEye), 0.0);
      mirror = uSkyMirror + (1.0 - uSkyMirror) * pow(1.0 - facing, 5.0);
      vec3 bounce = reflect(-toEye, normal);
      float up = max(bounce.y, 0.0);
      vec3 sky = mix(uSkyHorizon, uSkyZenith, pow(up, 0.6));
      // clouds on a sheet overhead: the mirrored direction cut with it, so
      // they flatten towards the horizon and the ripples bend them
      vec2 sheet = bounce.xz / (up + 0.12) * 1.2 +
        vec2(uCloudTime * 0.02, uCloudTime * 0.008);
      float cloud = smoothstep(
        1.0 - uCloudCover - 0.1,
        1.0 - uCloudCover + 0.35,
        fbm(sheet)
      ) * smoothstep(0.0, 0.15, up);
      sky = mix(sky, uCloudColor, cloud);
      float rough = clamp(uRoughness / 0.6, 0.0, 1.0);
      sunGlow = pow(max(dot(bounce, uSunDir), 0.0), mix(900.0, 30.0, rough)) *
        mix(1.5, 0.4, rough) * (1.0 - cloud * 0.8);
      color = mix(color, sky, mirror) + uSunColor * sunGlow;
    #endif

    // faint streaks along the current, so its direction can be read
    if (uFlowSpeed > 0.0) {
      vec2 across = vec2(-uFlowDir.y, uFlowDir.x);
      float kAcross = TAU / (uWaveLength * 1.6);
      float kAlong = kAcross * 0.12;
      float along = dot(uFlowDir, q);
      float streaks =
        sin(dot(across, q) * kAcross + 2.0 * sin(along * kAlong * 2.3)) *
        sin(along * kAlong + 0.8 * sin(dot(across, q) * kAcross * 0.37));
      color += streaks * clamp(uFlowSpeed / 1.5, 0.0, 1.0) * 0.03 * fineWeight;
    }

    // a light band on the shoreline, broken up so it does not read as a
    // contour line
    float foam = 0.0;
    if (uShoreWidth > 0.0) {
      float band = 1.0 - smoothstep(0.0, uShoreWidth, depth);
      float ft = uWaveTime + uFlowTime;
      float noise = 0.5 + 0.5 *
        sin(dot(vLocal, vec2(2.1, 1.7)) + ft * 1.3) *
        sin(dot(vLocal, vec2(-1.3, 2.9)) - ft * 0.9);
      foam = band * (0.45 + 0.55 * noise);
    }
    color = mix(color, vec3(0.96, 0.98, 1.0), foam * 0.5);

    // dense enough to read as water even where it is shallow, light enough
    // that kerbs and road markings still show through;
    // the very edge is feathered so the shoreline is not a jagged texel stair
    float edge = smoothstep(0.0, 0.15, depth);
    #ifdef MODEL_SURFACE
      edge *= smoothstep(0.5, 0.6, vWet);
    #endif
    float alpha = mix(0.62, 0.78, deepness) + glint * 0.3 + foam * 0.15;
    alpha = min(alpha, 0.85);
    #ifdef RIPPLES
      alpha = clamp(mix(uWaterOpacity, 0.97, mirror) + sunGlow, 0.0, 1.0);
    #endif
    alpha *= edge * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`,Lo=new it().makeRotationAxis(new pe(1,0,0),Math.PI/2),ln=t=>{const{map:e,terrain:n,beforeId:o,animate:a=!0,ripples:d=!1,rippleWithPointer:h=!1,waterLook:g=rn,surface:p,onPatch:b,onSurface:_,onLoadingChange:y,onError:s}=t,i=p!==void 0,u=t.id??"carma-flood-simulation",m=gt.MercatorCoordinate.fromLngLat(e.getCenter(),0),x=m.meterInMercatorCoordinateUnits();let c=t.level,M=t.look,A=M.waveSpeed>0||M.flowSpeed>0,S=!1,O=null,T=!1,Y=null,W="",X=0,G=null,$=0,C=null,q=null,z=null,te=0,me=0,Se=performance.now(),De=0,Le=0;const oe=new ke(0,0),et=new ke(0,-1),Fe=new jn,tt=new In,L={uTerrain:{value:null},uTexSize:{value:new ke(1,1)},uPixelOrigin:{value:new ke(0,0)},uPixelsPerMeter:{value:1},uEncoding:{value:n.encoding==="mapbox"?1:0},uLevel:{value:c},uOpacity:{value:t.opacity},uMetersPerScreenPixel:{value:1},uShallow:{value:new le(vo).convertLinearToSRGB()},uDeep:{value:new le(xo).convertLinearToSRGB()},uWaveHeight:{value:0},uWaveLength:{value:1},uShoreWidth:{value:0},uDepthScale:{value:1},uFlowDir:{value:et},uFlowSpeed:{value:0},uWaveTime:{value:0},uFlowTime:{value:0},uDrift:{value:oe},uHeightScale:{value:0},uRipple:{value:null},uRippleOrigin:{value:new ke},uRippleSize:{value:1},uEye:{value:new pe},uRippleGain:{value:1},uSkyMirror:{value:0},uWaterColor:{value:new le},uLuminosity:{value:0},uRoughness:{value:0},uWaterOpacity:{value:0},uSkyZenith:{value:new le},uSkyHorizon:{value:new le},uCloudColor:{value:new le},uCloudCover:{value:0},uCloudTime:{value:0},uSunDir:{value:new pe(0,1,0)},uSunColor:{value:new le}},R=d&&Gt?Gt():null;R&&(L.uRippleOrigin.value=R.origin,L.uRippleSize.value=R.sizeMeters);const N={x:0,z:0,at:-1/0,lastDrop:-1/0};let be=null,Ne=0,Ie=0,ot=0;const _e=r=>{const l=gt.MercatorCoordinate.fromLngLat(r,0);return{x:(l.x-m.x)/x,z:(l.y-m.y)/x}},mn=(r,l)=>{if(!i)return c;const f=ne.getAttribute("position"),w=ne.getAttribute("aSurface"),k=ne.getAttribute("aWet");if(!f||!w||!k)return null;const E=f.array,D=w.array,B=k.array;let Z=900,J=null;for(let I=0;I<D.length;I++){if(B[I]<.5)continue;const he=E[I*3]-r,ge=E[I*3+2]-l,Re=he*he+ge*ge;Re<Z&&(Z=Re,J=D[I])}return J},hn=r=>{const l=e.queryTerrainElevation(r)??0,f=_e(e.transform.getCameraLngLat()),w=e.transform.getCameraAltitude(),k=_e(r);let E=k;for(let D=0;D<2;D++){const B=mn(E.x,E.z);if(B===null||B<=l||w<=B)return null;const Z=(w-B)/(w-l);E={x:f.x+(k.x-f.x)*Z,z:f.z+(k.z-f.z)*Z}}return E},Rt=r=>{if(!R||!U.visible||r.originalEvent.buttons!==0)return;const l=performance.now();if(l-N.lastDrop<16)return;const f=hn(r.lngLat);if(!f)return;const w=N.at>l-200,k=Math.max(.016,(l-N.lastDrop)/1e3),E=w?Math.hypot(f.x-N.x,f.z-N.z):0,D=E/k,B=Math.min(.45,.22+D*.03),Z=Math.min(.012,.004+D*.0015),J=B*.4,I=w?Math.max(1,Math.ceil(E/J)):1,he=w?Math.min(1,E/I/J):1;for(let ge=1;ge<=I;ge++){const Re=w?ge/I:1;R.drop(N.x+(f.x-N.x)*Re,N.z+(f.z-N.z)*Re,B,Z*he)}N.x=f.x,N.z=f.z,N.at=l,N.lastDrop=l,e.triggerRepaint()},gn=()=>{if(performance.now()-N.at<3e3)return N;const r=e.getCanvas();return _e(e.unproject([r.clientWidth/2,r.clientHeight*.7]))},pn=r=>{if(!R)return;const l=R.sizeMeters,f=()=>({x:R.origin.x+l*(.05+.9*Math.random()),z:R.origin.y+l*(.05+.9*Math.random())}),{unrest:w,unrestStrength:k,ringEvery:E,rain:D}=kt;for(Ne=Math.min(w*.25+1,Ne+r*w);Ne>=1;){Ne-=1;const{x:J,z:I}=f(),he=Math.random()<.5?-1:1;R.drop(J,I,.25+Math.random()*.35,he*k*(.4+.6*Math.random()))}for(Ie=Math.min(D*.25+1,Ie+r*D);Ie>=1;){Ie-=1;const{x:J,z:I}=f();R.drop(J,I,.14+Math.random()*.08,-(.006+Math.random()*.008))}if(E<=0||(ot-=r,ot>0))return;ot=E*(.6+.8*Math.random());const{x:B,z:Z}=f();R.drop(B,Z,.35,.03)},At=r=>{kt=r;const l=Lt[r.sky]??Lt.sky;L.uWaterColor.value.set(r.color),L.uLuminosity.value=r.luminosity,L.uRoughness.value=r.roughness,L.uWaterOpacity.value=r.opacity,L.uSkyMirror.value=r.mirror,L.uRippleGain.value=r.rippleGain,L.uSkyZenith.value.setRGB(...l.zenith),L.uSkyHorizon.value.setRGB(...l.horizon),L.uCloudColor.value.setRGB(...l.clouds),L.uSunColor.value.setRGB(...l.sun),L.uCloudCover.value=r.clouds,R?.setViscosity(r.viscosity);const f=r.sunAzimuth*Math.PI/180,w=r.sunElevation*Math.PI/180;L.uSunDir.value.set(Math.sin(f)*Math.cos(w),Math.sin(w),-Math.cos(f)*Math.cos(w)).normalize()};let kt=g;At(g);const Tt=r=>{M=r,L.uWaveHeight.value=r.waveHeight,L.uWaveLength.value=Math.max(.5,r.waveLength),L.uShoreWidth.value=Math.max(0,r.shoreWidth),L.uDepthScale.value=Math.max(.1,r.depthScale);const l=r.flowDirection*Math.PI/180;et.set(Math.sin(l),-Math.cos(l)),L.uFlowSpeed.value=Math.max(0,r.flowSpeed),A=r.waveSpeed>0||r.flowSpeed>0};Tt(M);const zt=new Cn({defines:{...i?{MODEL_SURFACE:""}:{},...R?{RIPPLES:""}:{}},uniforms:L,vertexShader:wo,fragmentShader:So,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),Me=new jt,Et=new Float32Array(12);Me.setAttribute("position",new We(Et,3)),Me.setIndex([0,1,2,0,2,3]);const ne=new jt,U=new Wn(i?ne:Me,zt);U.frustumCulled=!1,U.visible=!1;const re=new Pn;re.name=u,re.add(U),tt.add(re);const Oe=()=>{const r=e.getTerrain(),l=!r&&Vn(e),f=r?r.exaggeration??1:l?1:0,w=l?Un(e):0,k=(i?0:c*f)-w;L.uHeightScale.value===f&&U.position.y===k||(L.uHeightScale.value=f,U.position.y=k,U.updateMatrixWorld())},Ct=()=>{U.visible=!!O?.hasData&&(!i||T)},vn=r=>{z?.dispose(),z=new Fn(r.canvas),z.minFilter=Pt,z.magFilter=Pt,z.generateMipmaps=!1,z.flipY=!1,z.colorSpace="",z.needsUpdate=!0,L.uTerrain.value=z;const l=2**r.zoom,f=l*r.tileSize;L.uTexSize.value.set(r.cols*r.tileSize,r.rows*r.tileSize),L.uPixelsPerMeter.value=x*f,L.uPixelOrigin.value.set(m.x*f-r.x0*r.tileSize,m.y*f-r.y0*r.tileSize);const w=(r.x0/l-m.x)/x,k=((r.x0+r.cols)/l-m.x)/x,E=(r.y0/l-m.y)/x,D=((r.y0+r.rows)/l-m.y)/x;Et.set([w,0,E,k,0,E,k,0,D,w,0,D]),Me.attributes.position.needsUpdate=!0,O=r,Ct(),e.triggerRepaint()},xn=r=>{const l=on(r.flatMap(({key:f,tile:w})=>w?[{key:f,tile:w}]:[]),m,x);ne.setAttribute("position",new We(l.positions,3)),ne.setAttribute("aSurface",new We(l.surface,1)),ne.setAttribute("aWet",new We(l.wet,1)),T=l.surface.length>0,Ct(),_?.({minLevel:l.minLevel,maxLevel:l.maxLevel,hasWater:T}),e.triggerRepaint()},yn=async()=>{if(!(S||!p))try{if(Y??=await Jo(p),S)return;const r=Qo(e,Y),l=r.map(en).join(",");if(l===W)return;W=l;const f=++X,w=Y,k=await Promise.all(r.map(E=>tn(w,E).then(D=>({key:E,tile:D})).catch(D=>(s?.(D),{key:E,tile:null}))));if(S||f!==X)return;xn(k)}catch(r){W="",S||s?.(r)}},nt=()=>{wn(),yn()},wn=()=>{if(S)return;const r=Bo(e,n);if(O&&qo(O,r)||G&&Vo(G,r))return;G=r;const l=++$;y?.(!0),Yo(n,r,s).then(f=>{S||l!==$||(vn(f),b?.({minHeight:f.minHeight,maxHeight:f.maxHeight,hasData:f.hasData}))}).catch(f=>{S||s?.(f)}).finally(()=>{l===$&&(G=null,S||y?.(!1))})},Dt=r=>{Oe();const l=performance.now(),f=Math.min(.1,Math.max(0,(l-Se)/1e3));if(Se=l,De+=f*M.waveSpeed,Le+=f*M.flowSpeed,oe.addScaledVector(et,f*M.flowSpeed),L.uWaveTime.value=De,L.uCloudTime.value=performance.now()/1e3,L.uFlowTime.value=Le,R&&r){const w=gn();R.follow(w.x,w.z,.25),pn(f),R.advance(r,f),L.uRipple.value=R.texture();const k=_e(e.transform.getCameraLngLat());L.uEye.value.set(k.x,e.transform.getCameraAltitude(),k.z)}L.uMetersPerScreenPixel.value=1/(512*2**e.getZoom())/x},Ft=m.toLngLat(),Sn={id:u,originLngLat:[Ft.lng,Ft.lat],root:re,providesTerrain:!1,receivesMapStyleTexture:!1,renderAsOverlay:!0,update:()=>{U.visible&&Dt(K?.getRenderer()??null)},dispose:()=>{}};let K;const rt=()=>{if(S)return;const r=Ht(e);r===K&&(!r||r.hasRuntime(u))||(K?.hasRuntime(u)&&K.removeRuntime(u),K=r,r?r.addRuntime(Sn):(re.position.set(0,0,0),re.scale.setScalar(1),re.updateMatrixWorld(!0),tt.add(re)),e.triggerRepaint())},Ln={id:u,type:"custom",renderingMode:"3d",onAdd(r,l){(!C||q!==l)&&(C?.dispose(),C=new Nn({canvas:e.getCanvas(),context:l,antialias:!0}),C.autoClear=!1,q=l)},render(r,l){if(rt(),K||!C||!O||!U.visible)return;Dt(C);const f=new it().fromArray(l.defaultProjectionData.mainMatrix),w=new it().makeTranslation(m.x,m.y,m.z).scale(new pe(x,-x,x)).multiply(Lo);Fe.projectionMatrix=f.multiply(w),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert();const k=r.getParameter(r.DEPTH_RANGE);C.resetState(),C.render(tt,Fe),r.depthRange(k[0],k[1])},onRemove(){C?.dispose(),C=null,q=null}},bn=()=>{if(S||!e.getStyle()||!e.getLayer(u))return;const r=e.getLayersOrder(),l=r.indexOf(u),f=Ht(e)?.id,w=o&&e.getLayer(o)?o:f&&e.getLayer(f)?f:void 0;w?l!==r.indexOf(w)-1&&e.moveLayer(u,w):l!==r.length-1&&e.moveLayer(u)},Nt=()=>{if(!(S||!e.getStyle())){if(e.getLayer(u)){bn();return}try{e.addLayer(Ln,o&&e.getLayer(o)?o:void 0)}catch(r){console.warn("[FLOOD] could not attach the water layer yet",r)}}},It=()=>{Nt(),rt()},Wt=r=>{S||(U.visible&&(A||R!==null)&&r-me>=1e3/yo&&(me=r,e.triggerRepaint()),te=requestAnimationFrame(Wt))};return Oe(),Nt(),rt(),e.on("styledata",It),e.on("moveend",nt),e.on("terrain",Oe),R&&h&&e.on("mousemove",Rt),nt(),a&&(te=requestAnimationFrame(Wt)),{setLevel:r=>{S||c===r||(c=r,L.uLevel.value=r,Oe(),e.triggerRepaint())},setOpacity:r=>{S||(L.uOpacity.value=Math.max(0,Math.min(1,r)),e.triggerRepaint())},setLook:r=>{S||(Tt(r),e.triggerRepaint())},setWaterLook:r=>{S||(At(r),e.triggerRepaint())},setPole:r=>{if(S||!R)return;if(!r){be=null,R.clearObstacle();return}const l=_e({lng:r[0],lat:r[1]}),f=!be||Math.hypot(l.x-be.x,l.z-be.z)>.5;be=l,R.setObstacle(l.x,l.z,.2),f&&(R.follow(l.x,l.z,.25),R.drop(l.x,l.z,.7,.12),e.triggerRepaint())},destroy:()=>{S||(S=!0,$+=1,cancelAnimationFrame(te),e.off("styledata",It),e.off("moveend",nt),e.off("terrain",Oe),e.off("mousemove",Rt),R?.dispose(),K?.hasRuntime(u)&&K.removeRuntime(u),K=void 0,e.getStyle()&&e.getLayer(u)&&e.removeLayer(u),z?.dispose(),z=null,Me.dispose(),ne.dispose(),zt.dispose(),C?.dispose(),C=null,e.triggerRepaint())}}}})))()}var V,Ee,bo,_o,Mo,Oo,Ro,sn;function cn(){return(cn=H((()=>{V=Je(),No(),Io(),Wo(),$n(),we(),Ot(),Ce(),Ee=_t(),bo="topleft",_o=83,Mo=-1e9,Oo="#1677ff",Ro="#000000",sn=({config:t={},libreMap:e})=>{const{title:n,terrain:o,level:a,range:d,opacity:h,look:g,startEnabled:p=!1,showControl:b=!1,controlPosition:_=bo,controlOrder:y=_o,beforeId:s,animate:i=!0}=t,{isOn:u,toggle:m,terrain:x,level:c,opacity:M,look:A,setOn:S,setRangeFromGround:O,setLoading:T}=Qe(),{startFlood:Y}=Xo(),W=V.useRef(null),X=V.useRef(c);X.current=c;const G=V.useRef(M);G.current=M;const $=V.useRef(A);return $.current=A,V.useEffect(()=>{if(p)return Y({title:n??"Hochwasser",terrain:o,level:a,range:d,opacity:h,look:g}),()=>S(!1)},[p,n,o,a,d,h,g,Y,S]),V.useEffect(()=>{if(!e||!u)return;let C=!1;const q=ln({map:e,terrain:$o(x),level:X.current??Mo,opacity:G.current,look:$.current,beforeId:s,animate:i,onPatch:({minHeight:z,maxHeight:te,hasData:me})=>{C||!me||O(z,te)},onLoadingChange:z=>{C||T(z)},onError:z=>{console.error("[FLOOD] terrain tile request failed",z)}});return W.current=q,()=>{C=!0,q.destroy(),W.current=null,T(!1)}},[e,u,x,s,i,O,T]),V.useEffect(()=>{c!==null&&W.current?.setLevel(c)},[c]),V.useEffect(()=>{W.current?.setOpacity(M)},[M]),V.useEffect(()=>{W.current?.setLook(A)},[A]),!e||!b?null:Ee.jsx(Gn,{position:_,order:y,children:Ee.jsx(Po,{title:u?"Hochwasser ausblenden":"Hochwasser anzeigen",placement:"right",children:Ee.jsx(Hn,{onClick:m,dataTestId:"flood-simulation-control",children:Ee.jsx(wt,{icon:Tn,style:{color:u?Oo:Ro}})})})})}})))()}var Ao,v,Ye,Xe,xe,ko,To,ae,zo,er;function un(){return(un=H((()=>{Ao=Je(),No(),Io(),En(),Wo(),we(),v=_t(),Ye=({label:t,icon:e,disabled:n,onClick:o})=>v.jsx(Po,{title:t,placement:"top",children:v.jsx("button",{type:"button","aria-label":t,disabled:n,onClick:o,className:"flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-gray-600 hover:bg-black/5 disabled:cursor-default disabled:text-gray-300 disabled:hover:bg-transparent",children:v.jsx(wt,{icon:e})})}),Xe=({title:t,children:e})=>v.jsxs("section",{className:"min-w-0",children:[v.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-gray-500",children:t}),v.jsx("div",{className:"flex flex-col gap-1.5",children:e})]}),xe=(t,e)=>t.toLocaleString("de-DE",{minimumFractionDigits:e,maximumFractionDigits:e}),ko=["N","NO","O","SO","S","SW","W","NW"],To=t=>{const e=Math.round((t%360+360)/45)%8;return`${Math.round(t)}° ${ko[e]}`},ae=({label:t,knob:e,step:n,value:o,format:a,onChange:d})=>{const[h,g]=de[e];return v.jsxs("label",{className:"m-0 grid grid-cols-[92px_minmax(0,1fr)_64px] items-center gap-3 text-sm text-gray-700",children:[v.jsx("span",{children:t}),v.jsx(at,{min:h,max:g,step:n,value:o,onChange:d,tooltip:{open:!1},style:{margin:0}}),v.jsx("span",{className:"text-right tabular-nums",children:a(o)})]})},zo=()=>{const{level:t,range:e,opacity:n,look:o,isLoading:a,setLevel:d,stepLevel:h,setOpacity:g,setLook:p,resetLook:b}=Qe(),[_,y]=Ao.useState(!1),s=t!==null&&e!==null,[i,u]=e??[0,1],m=s?"Vereinfachte Darstellung: ebener Wasserstand über dem Geländemodell DGM1 (Geobasis NRW, Höhen über Normalhöhennull), ohne Abfluss- oder Strömungsberechnung.":a?"Gelände wird geladen …":"Kein Gelände im Kartenausschnitt.",x=e?`Gelände im Ausschnitt: ${ie(e[0])} bis ${ie(e[1])} ü. NHN`:"Gelände noch nicht gelesen";return v.jsxs("div",{className:"relative w-[100vw] sm:w-[86vw] sm:max-w-[680px] md:max-w-[760px] shrink-0 bg-white rounded-[10px] px-4 py-2 shadow-lg","data-test-id":"flood-simulation",children:[v.jsxs("div",{className:"flex items-center gap-1.5 text-sm text-gray-700",children:[v.jsxs("div",{className:"grid shrink-0 grid-cols-[28px_84px_28px] items-center",children:[v.jsx(Ye,{label:`${ie(j)} tiefer`,icon:kn,disabled:!s,onClick:()=>h(-j)}),v.jsx("span",{className:"justify-self-center tabular-nums",children:t===null?"…":ie(t)}),v.jsx(Ye,{label:`${ie(j)} höher`,icon:zn,disabled:!s,onClick:()=>h(j)})]}),v.jsx(at,{className:"grow",min:i,max:u,step:j,value:t??i,disabled:!s,onChange:d,tooltip:{formatter:c=>ie(c??0)},style:{margin:0}}),v.jsx(Ye,{label:_?"Darstellung schließen":"Darstellung anpassen",icon:_?Rn:On,onClick:()=>y(c=>!c)})]}),v.jsx("p",{className:"mb-0 mt-1 text-[11px] leading-snug text-gray-500",children:m}),_&&v.jsxs("div",{className:"mt-2 border-0 border-t border-solid border-gray-200 pt-2",children:[v.jsxs("div",{className:"mb-2 flex items-center justify-between gap-4",children:[v.jsx("span",{className:"whitespace-nowrap text-sm text-gray-500 tabular-nums",children:x}),v.jsxs("button",{type:"button",className:"flex cursor-pointer items-center gap-2 whitespace-nowrap border-0 bg-transparent text-sm text-gray-600 hover:text-gray-900",onClick:()=>{b(),g(1)},children:[v.jsx(wt,{icon:An}),"Zurücksetzen"]})]}),v.jsxs("div",{className:"grid grid-cols-1 gap-x-8 gap-y-3 lg:grid-cols-2",children:[v.jsxs(Xe,{title:"Wellen",children:[v.jsx(ae,{label:"Höhe",knob:"waveHeight",step:.05,value:o.waveHeight,format:c=>`${Math.round(c*100)} %`,onChange:c=>p({waveHeight:c})}),v.jsx(ae,{label:"Länge",knob:"waveLength",step:.5,value:o.waveLength,format:c=>`${xe(c,1)} m`,onChange:c=>p({waveLength:c})}),v.jsx(ae,{label:"Tempo",knob:"waveSpeed",step:.1,value:o.waveSpeed,format:c=>`${xe(c,1)}×`,onChange:c=>p({waveSpeed:c})})]}),v.jsxs(Xe,{title:"Strömung",children:[v.jsx(ae,{label:"Richtung",knob:"flowDirection",step:5,value:o.flowDirection,format:To,onChange:c=>p({flowDirection:c})}),v.jsx(ae,{label:"Tempo",knob:"flowSpeed",step:.1,value:o.flowSpeed,format:c=>`${xe(c,1)} m/s`,onChange:c=>p({flowSpeed:c})})]}),v.jsxs(Xe,{title:"Darstellung",children:[v.jsxs("label",{className:"m-0 grid grid-cols-[92px_minmax(0,1fr)_64px] items-center gap-3 text-sm text-gray-700",children:[v.jsx("span",{children:"Deckkraft"}),v.jsx(at,{min:0,max:1,step:.01,value:n,onChange:g,tooltip:{open:!1},style:{margin:0}}),v.jsxs("span",{className:"text-right tabular-nums",children:[Math.round(n*100)," %"]})]}),v.jsx(ae,{label:"Tiefenfärbung",knob:"depthScale",step:.5,value:o.depthScale,format:c=>`${xe(c,1)} m`,onChange:c=>p({depthScale:c})}),v.jsx(ae,{label:"Ufersaum",knob:"shoreWidth",step:.1,value:o.shoreWidth,format:c=>`${xe(c,1)} m`,onChange:c=>p({shoreWidth:c})})]})]})]})]})},er=()=>v.jsx(zo,{})})))()}var P,Eo,Ke,yt,Ze,Co,Do,Fo,tr;function dn(){return(dn=H((()=>{P=Je(),we(),Eo=_t(),Ke="__floodSimulation__",yt="flood-simulation-tools",Ze={open:"#1677ff",closed:"#000000"},Co={marginLeft:"6px",paddingLeft:"8px",borderLeft:"1px solid rgb(0 0 0 / 0.12)"},Do={id:Ke,title:"Hochwasser",type:"object",icon:"flood",iconColor:Ze.closed,visible:!0,pinned:"last",skipSelection:!0,rowClickInteractionId:yt},Fo=t=>[{id:yt,icon:Eo.jsx("span",{className:"tabular-nums",style:Co,children:t}),tooltip:"Wasserstand einstellen"}],tr=({hasRow:t,hasEngine:e,panelOpen:n,onAdd:o,onRemove:a,onUpdate:d})=>{const{isOn:h,setOn:g,title:p,label:b,setPanelOpen:_}=Qe();P.useEffect(()=>{_(n)},[n,_]);const y=P.useMemo(()=>({...Do,title:p,iconColor:n?Ze.open:Ze.closed,interactionButtons:Fo(b)}),[p,b,n]),s=P.useRef(y);s.current=y;const i=P.useRef(o);i.current=o;const u=P.useRef(a);u.current=a;const m=P.useRef(d);m.current=d,P.useEffect(()=>{e&&t&&m.current?.(y)},[e,t,y]);const x=P.useRef({isOn:h,hasRow:t}),c=P.useRef(null),M=P.useRef(!1);P.useEffect(()=>{const A=x.current;if(x.current={isOn:h,hasRow:t},!e){t&&(M.current||(M.current=!0,console.warn('[ADDON STATE] a flood row reached a route that mounts no "floodSimulation" addon; dropping the row. A route that offers the flood has to declare the addon.')),c.current=null,u.current(Ke));return}if(h&&!t&&A.hasRow){c.current=null,g(!1);return}if(h===t){c.current=null;return}if(h&&c.current!=="add"){c.current="add",i.current(s.current);return}!h&&c.current!=="remove"&&(c.current="remove",u.current(Ke))},[e,t,h,g])}})))()}function fn(){return(fn=H((()=>{jo()})))()}var br=_n({FloodSimulation:()=>sn});function or(){return(or=H((()=>{cn(),un(),we(),Mt(),dn(),Ce(),Ot(),fn()})))()}export{dn as a,un as c,yt as i,we as l,or as n,tr as o,Ke as r,er as s,br as t,Xo as u};
