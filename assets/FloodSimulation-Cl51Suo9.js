import{n as P,r as jn}from"./rolldown-runtime-BsfBoppg.js";import{n as Et}from"./vendor-maplibre-DXGTeEsb.js";import{G as Vt,T as Hn,t as Yo}from"./src-PdzFZdmE.js";import{O as et,T as zt}from"./vendor-react-core-DNs74FRv.js";import{I as Gn,N as st,P as Pe,T as $n,j as Un,k as lt,n as Xo,x as Yt}from"./src-BAKn-KHn.js";import{An as Bn,C as ce,It as Xt,Ot as ct,_ as Kt,a as qn,b as Vn,g as je,i as Yn,kn as Xn,kt as Kn,nr as xe,q as Zn,tr as Te,y as Jn}from"./three.module-DralSTXQ.js";import{c as Qn,s as er}from"./registry-D5BR8DDh.js";import{Dr as tr,Lt as or,Pt as nr,Rn as rr,X as Rt,Z as Ko,_i as Zo,_r as ar,sr as ir}from"./vendor-ui-icons-BnDnbRNf.js";import{_t as Jo,b as sr,gt as Qo,y as ut}from"./vendor-ui-BPXzABPL.js";import{Or as lr,jr as ke}from"./src-VogC8nYa.js";import{n as cr,o as ur,t as dr}from"./src-DXmWypl_.js";import{M as fr}from"./three-tiles-runtime-BcmKQBwN.js";import{o as mr,r as hr,t as gr}from"./AddonStateContext-ub6n0cdc.js";import{i as Zt,o as Jt,s as pr}from"./caged-addons-CzpgVmBt.js";import{n as vr,r as xr,t as wr}from"./wait-until-DWdT8LC9.js";var Ee,dt,At;function en(){return(en=P((()=>{Un(),Ee=st().describe("metres above sea level (DHHN2016), not a depth"),dt=Pe({enabled:lt().describe("the water is on the map"),title:Gn(),level:Ee.nullable().describe("null until the ground has been read"),ground:Pe({min:Ee,max:Ee}).nullable().describe("lowest and highest ground in view, which the level stays between; a depth is the level minus the ground at that place"),opacity:st(),loading:lt().describe("ground is still being read")}),At={getState:{name:"floodSimulation.getState",title:"The flood on the map",description:"Whether the flood is on, its water level and the heights of the ground in view.",input:Pe({}),output:dt,ai:!0,readOnly:!0},set:{name:"floodSimulation.set",title:"Switch the flood and set its level",description:"Floods the terrain up to a level, one height for the whole map, without flow or buildings holding it back: a picture of what lies lower, not a forecast. Switched on without a level it starts two metres above the lowest ground in view. Answers once the ground is read. What is left out stays as it is.",input:Pe({enabled:lt().optional(),level:Ee.optional().describe("metres above sea level (DHHN2016), in steps of 0.1; held between the lowest and the highest ground in view"),opacity:st().min(0).max(1).optional()}),output:dt,ai:!0}}})))()}var ft,yr,tn,He,mt,te,Qt,eo,to,Tt,on;function Dt(){return(Dt=P((()=>{er(),Le(),ft="floodSimulation",yr="carma::floodSimulationState",tn=t=>{const e=Qn(t).find(({kind:n})=>n===ft);return(e?.kind===ft?e.config?.storageKey:void 0)||"carma::floodSimulationState"},He=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),mt=t=>typeof t=="string"&&t.length>0,te=t=>typeof t=="number"&&Number.isFinite(t),Qt=t=>{if(!(!He(t)||!mt(t.tiles)))return{tiles:t.tiles,tileSize:te(t.tileSize)?t.tileSize:void 0,minzoom:te(t.minzoom)?t.minzoom:void 0,maxzoom:te(t.maxzoom)?t.maxzoom:void 0,encoding:t.encoding==="terrarium"||t.encoding==="mapbox"?t.encoding:void 0}},eo=t=>Array.isArray(t)&&t.length===2&&te(t[0])&&te(t[1])&&t[0]<=t[1]?[t[0],t[1]]:null,to=t=>{const e={...Se};if(!He(t))return e;for(const n of Object.keys(me)){const o=t[n];if(te(o)){const[r,c]=me[n];e[n]=Math.min(c,Math.max(r,o))}}return e},Tt=t=>{try{const e=window.localStorage.getItem(t);if(!e)return;const n=JSON.parse(e);if(!He(n))return;const o=Qt(n.terrain);if(!o)return;const r=eo(n.range);return{...he,isOn:n.isOn===!0,title:mt(n.title)?n.title:he.title,terrain:o,level:te(n.level)?n.level:null,range:r,fixedRange:n.fixedRange===!0&&r!==null,opacity:te(n.opacity)?Math.max(0,Math.min(1,n.opacity)):he.opacity,look:to(n.look)}}catch(e){console.warn("[ADDON STATE] the stored flood is unusable",e);return}},on=(t,e)=>{try{const{isLoading:n,panelOpen:o,...r}=e;window.localStorage.setItem(t,JSON.stringify(r))}catch(n){console.warn("[ADDON STATE] the flood could not be stored",n)}}})))()}var Ge,oe,nn,rn,oo,ht,ze,De,an,no,sn,ln,ro,ao,ue,io,so,lo,gt,cn;function Fe(){return(Fe=P((()=>{lr(),Ge=Et(),oe={tiles:ke.url,tileSize:ke.tileSize,minzoom:ke.minzoom,maxzoom:ke.maxzoom,encoding:ke.encoding},nn=t=>({tiles:t?.tiles??oe.tiles,tileSize:t?.tileSize??oe.tileSize,minzoom:t?.minzoom??oe.minzoom,maxzoom:t?.maxzoom??oe.maxzoom,encoding:t?.encoding??oe.encoding}),rn=-1e3,oo=24,ht=.25,ze=(t,e,n)=>Math.min(n,Math.max(e,t)),De=t=>ze(t,0,1),an=(t,e)=>{const n=t.getBounds(),o=Ge.MercatorCoordinate.fromLngLat(n.getSouthWest()),r=Ge.MercatorCoordinate.fromLngLat(n.getNorthEast()),c=Math.min(o.x,r.x),h=Math.max(o.x,r.x),g=Math.min(o.y,r.y),p=Math.max(o.y,r.y),b=(h-c)*ht,_=(p-g)*ht,w=De(c-b),l=De(h+b),i=De(g-_),u=De(p+_);let f=ze(Math.round(t.getZoom()),e.minzoom,e.maxzoom);for(;;){const x=2**f,d=Math.floor(w*x),M=Math.min(x-1,Math.floor(l*x)),A=Math.floor(i*x),S=Math.min(x-1,Math.floor(u*x)),O=M-d+1,k=S-A+1;if(O*k<=oo)return{zoom:f,x0:d,y0:A,cols:O,rows:k};if(f<=e.minzoom)return no(t,f,d,A,O,k);f-=1}},no=(t,e,n,o,r,c)=>{const h=2**e,g=Ge.MercatorCoordinate.fromLngLat(t.getCenter()),p=Math.min(r,6),b=Math.min(c,4),_=Math.floor(g.x*h),w=Math.floor(g.y*h);return{zoom:e,x0:ze(_-Math.floor(p/2),n,n+r-p),y0:ze(w-Math.floor(b/2),o,o+c-b),cols:p,rows:b}},sn=(t,e)=>t.zoom===e.zoom&&e.x0>=t.x0&&e.y0>=t.y0&&e.x0+e.cols<=t.x0+t.cols&&e.y0+e.rows<=t.y0+t.rows,ln=(t,e)=>t.zoom===e.zoom&&t.x0===e.x0&&t.y0===e.y0&&t.cols===e.cols&&t.rows===e.rows,ro=(t,e,n,o)=>t.replaceAll("{z}",String(e)).replaceAll("{x}",String(n)).replaceAll("{y}",String(o)),ao=48,ue=new Map,io=()=>{if(ue.size<=ao)return;const t=ue.keys().next().value;t!==void 0&&ue.delete(t)},so=t=>{const e=ue.get(t);if(e)return e;const n=fetch(t).then(o=>{if(o.status===404)return null;if(!o.ok)throw new Error(`DEM tile ${o.status}: ${t}`);return o.blob().then(r=>createImageBitmap(r,{premultiplyAlpha:"none",colorSpaceConversion:"none"}))}).catch(o=>{throw ue.delete(t),o});return ue.set(t,n),io(),n},lo=(t,e,n,o)=>o==="mapbox"?-1e4+(t*65536+e*256+n)*.1:t*256+e+n/256-32768,gt=2,cn=async(t,e,n)=>{const{tileSize:o,encoding:r}=t,{zoom:c,x0:h,y0:g,cols:p,rows:b}=e,_=await Promise.all(Array.from({length:p*b},(x,d)=>{const M=d%p,A=Math.floor(d/p);return so(ro(t.tiles,c,h+M,g+A)).catch(S=>(n?.(S),null))})),w=document.createElement("canvas");w.width=p*o,w.height=b*o;const l=w.getContext("2d",{willReadFrequently:!0});if(!l)throw new Error("[FLOOD] 2d canvas context is unavailable");l.fillStyle="#000",l.fillRect(0,0,w.width,w.height);let i=!1;_.forEach((x,d)=>{if(!x)return;i=!0;const M=d%p,A=Math.floor(d/p);l.drawImage(x,M*o,A*o,o,o)});let u=Number.POSITIVE_INFINITY,f=Number.NEGATIVE_INFINITY;if(i){const{data:x,width:d,height:M}=l.getImageData(0,0,w.width,w.height);for(let A=0;A<M;A+=gt){let S=A*d*4;for(let O=0;O<d;O+=gt,S+=8){const k=lo(x[S],x[S+1],x[S+2],r);k<-1e3||(k<u&&(u=k),k>f&&(f=k))}}i=Number.isFinite(u)}return{...e,tileSize:o,canvas:w,minHeight:i?u:0,maxHeight:i?f:0,hasData:i}}})))()}var F,Se,me,pt,he,G,$e,Ue,se,Be,vt,xt,tt,un;function Le(){return(Le=P((()=>{F=et(),gr(),Dt(),Fe(),Se={waveHeight:.4,waveLength:6,waveSpeed:1,flowDirection:0,flowSpeed:0,shoreWidth:.08,depthScale:2},me={waveHeight:[0,1],waveLength:[1,30],waveSpeed:[0,3],flowDirection:[0,360],flowSpeed:[0,3],shoreWidth:[0,2],depthScale:[1,20]},pt=t=>{const e={...Se};if(!t)return e;for(const n of Object.keys(me)){const o=t[n];if(typeof o=="number"&&Number.isFinite(o)){const[r,c]=me[n];e[n]=Math.min(c,Math.max(r,o))}}return e},he={isOn:!1,title:"Hochwasser",terrain:oe,level:null,range:null,fixedRange:!1,opacity:1,look:Se,isLoading:!1,panelOpen:!1},G=.1,$e=t=>Math.round(t/G)/(1/G),Ue=(t,e)=>e?Math.min(e[1],Math.max(e[0],t)):t,se=t=>`${t.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1})} m`,Be=(t,e)=>t.title===e.title&&t.terrain.tiles===(e.terrain?.tiles??oe.tiles),vt=(t,e)=>Object.keys(me).every(n=>t[n]===e[n]),xt=()=>{const[t,e]=hr("floodSimulation"),n=mr(),o=F.useMemo(()=>tn(n),[n]),r=F.useMemo(()=>Tt(o),[o]);return{state:t??r??he,setState:F.useCallback(c=>e(h=>{const g=c(h??Tt(o)??he);return on(o,g),g}),[e,o])}},tt=()=>{const{state:t,setState:e}=xt(),n=F.useCallback(l=>e(i=>i.isOn===l?i:{...i,isOn:l}),[e]),o=F.useCallback(()=>e(l=>({...l,isOn:!l.isOn})),[e]),r=F.useCallback(l=>e(i=>{const u=$e(Ue(l,i.range));return i.level===u?i:{...i,level:u}}),[e]),c=F.useCallback(l=>e(i=>{if(i.level===null)return i;const u=$e(Ue(i.level+l,i.range));return i.level===u?i:{...i,level:u}}),[e]),h=F.useCallback((l,i)=>e(u=>{const f=u.fixedRange&&u.range?u.range:[Math.floor(l/G)*G,Math.ceil(i/G)*G],x=$e(Ue(u.level??l+2,f));return u.range&&u.range[0]===f[0]&&u.range[1]===f[1]&&u.level===x?u:{...u,range:f,level:x}}),[e]),g=F.useCallback(l=>e(i=>{const u=Math.max(0,Math.min(1,l));return i.opacity===u?i:{...i,opacity:u}}),[e]),p=F.useCallback(l=>e(i=>{const u=pt({...i.look,...l});return vt(i.look,u)?i:{...i,look:u}}),[e]),b=F.useCallback(()=>e(l=>vt(l.look,Se)?l:{...l,look:Se}),[e]),_=F.useCallback(l=>e(i=>i.isLoading===l?i:{...i,isLoading:l}),[e]),w=F.useCallback(l=>e(i=>i.panelOpen===l?i:{...i,panelOpen:l}),[e]);return{...t,label:t.level===null?"…":se(t.level),setOn:n,toggle:o,setLevel:r,stepLevel:c,setRangeFromGround:h,setOpacity:g,setLook:p,resetLook:b,setLoading:_,setPanelOpen:w}},un=()=>{const{state:t,setState:e}=xt(),n=F.useCallback((o,r)=>Be(o,r)?o.isOn?o:{...o,isOn:!0}:{...he,title:r.title,terrain:r.terrain??oe,level:r.level??null,range:r.range??null,fixedRange:r.range!==void 0,opacity:r.opacity??1,look:pt(r.look),isOn:!0},[]);return{startFlood:F.useCallback(o=>e(r=>n(r,o)),[e,n]),toggleFlood:F.useCallback(o=>e(r=>Be(r,o)&&r.isOn?{...r,isOn:!1}:n(r,o)),[e,n]),isFloodRunning:F.useCallback(o=>t.isOn&&Be(t,o),[t])}}})))()}var co,uo,fo,wt,yt,dn;function fn(){return(fn=P((()=>{Xo(),wr(),en(),co=12e3,uo=500,fo=100,wt=t=>Math.round(t*10)/10,yt=({isOn:t,title:e,level:n,range:o,opacity:r,isLoading:c})=>({enabled:t,title:e,level:n,ground:o&&{min:wt(o[0]),max:wt(o[1])},opacity:r,loading:c}),dn=({flood:t,hasMap:e})=>[Yt({...At.getState,isAvailable:e,run:()=>yt(t())}),Yt({...At.set,isAvailable:e,run:async({enabled:n,level:o,opacity:r})=>(n!==void 0&&t().setOn(n),(n??t().isOn)&&await xr(()=>{const{isOn:c,isLoading:h,range:g}=t();return c&&!h&&g!==null},{patienceMs:co,steadyMs:uo}),o!==void 0&&t().setLevel(o),r!==void 0&&t().setOpacity(r),await vr(fo),yt(t()))})]})))()}var mo,ho,go,qe,Ve,Ye,po,vo,xo,wo,mn;function hn(){return(hn=P((()=>{mo=88,ho=24,go=28,qe=32767,Ve=t=>{const e=new Int32Array(t.length);let n=0;for(let o=0;o<t.length;o+=1){const r=t[o];n+=r>>1^-(r&1),e[o]=n}return e},Ye=(t,e,n)=>{const o=new Uint16Array(n);for(let r=0;r<n;r+=1)o[r]=t.getUint16(e+r*2,!0);return o},po=(t,e,n,o)=>{const r=new Uint32Array(n);let c=0;for(let h=0;h<n;h+=1){const g=o?t.getUint32(e+h*4,!0):t.getUint16(e+h*2,!0);r[h]=c-g,g===0&&(c+=1)}return r},vo=t=>{const e=new DataView(t);if(t.byteLength<92)throw new Error(`[FLOOD] quantized-mesh tile too short: ${t.byteLength} bytes`);const n=e.getFloat32(ho,!0),o=e.getFloat32(go,!0)-n;let r=mo;const c=e.getUint32(r,!0);r+=4;const h=Ve(Ye(e,r,c));r+=c*2;const g=Ve(Ye(e,r,c));r+=c*2;const p=Ve(Ye(e,r,c));r+=c*2;const b=new Float32Array(c),_=new Float32Array(c),w=new Float32Array(c);for(let f=0;f<c;f+=1)b[f]=h[f]/qe,_[f]=g[f]/qe,w[f]=n+p[f]/qe*o;const l=c>65536,i=l?4:2;r%i!==0&&(r+=i-r%i);const u=e.getUint32(r,!0);return r+=4,{u:b,v:_,height:w,indices:po(e,r,u*3,l)}},xo=t=>t.length>2&&t[0]===31&&t[1]===139,wo=async t=>{const e=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()},mn=async t=>{const e=new Uint8Array(t,0,Math.min(2,t.byteLength));return vo(xo(e)?await wo(t):t)}})))()}var yo,de,So,St,Lo,bo,Xe,gn,_o,we,Mo,pn,vn,Oo,Ro,fe,Ao,xn,wn;function yn(){return(yn=P((()=>{yo=Et(),hn(),de=.5,So=160,St=.25,Lo=1,bo=t=>t.endsWith("/")?t:`${t}/`,Xe=new Map,gn=t=>{const e=bo(t.url),n=Xe.get(e);if(n)return n;const o=fetch(`${e}layer.json`).then(r=>{if(!r.ok)throw new Error(`[FLOOD] layer.json ${r.status}: ${e}`);return r.json()}).then(r=>{if(r.scheme&&r.scheme!=="tms")throw new Error(`[FLOOD] unsupported tiling scheme ${r.scheme}: ${e}`);const c=r.available??[];return{baseUrl:e,template:r.tiles[0]??"{z}/{x}/{y}.terrain?v={version}",version:r.version??"1.0.0",available:c,maxLevel:Math.max(0,r.maxzoom??c.length-1)}}).catch(r=>{throw Xe.delete(e),r});return Xe.set(e,o),o},_o=(t,{level:e,x:n,y:o})=>(t.available[e]??[]).some(r=>n>=r.startX&&n<=r.endX&&o>=r.startY&&o<=r.endY),we=(t,e,n)=>Math.min(n,Math.max(e,t)),Mo=t=>{const e=t.getBounds(),n=e.getWest(),o=e.getEast(),r=e.getSouth(),c=e.getNorth(),h=(o-n)*St,g=(c-r)*St;return{west:we(n-h,-180,180),east:we(o+h,-180,180),south:we(r-g,-90,90),north:we(c+g,-90,90)}},pn=(t,e)=>{const{west:n,east:o,south:r,north:c}=Mo(t);let h=we(Math.round(t.getZoom())-Lo,0,e.maxLevel);for(;;){const g=180/2**h,p=Math.floor((n+180)/g),b=Math.floor((o+180)/g),_=Math.floor((r+90)/g),w=Math.floor((c+90)/g);if((b-p+1)*(w-_+1)<=So||h===0){const l=[];for(let i=_;i<=w;i+=1)for(let u=p;u<=b;u+=1){const f={level:h,x:u,y:i};_o(e,f)&&l.push(f)}return l}h-=1}},vn=({level:t,x:e,y:n})=>`${t}/${e}/${n}`,Oo=(t,{level:e,x:n,y:o})=>t.baseUrl+t.template.replaceAll("{z}",String(e)).replaceAll("{x}",String(n)).replaceAll("{y}",String(o)).replaceAll("{version}",t.version),Ro=400,fe=new Map,Ao=()=>{for(;fe.size>Ro;){const t=fe.keys().next().value;if(t===void 0)return;fe.delete(t)}},xn=(t,e)=>{const n=Oo(t,e),o=fe.get(n);if(o)return o;const r=fetch(n,{headers:{Accept:"application/vnd.quantized-mesh,application/octet-stream;q=0.9"}}).then(c=>{if(c.status===404)return null;if(!c.ok)throw new Error(`[FLOOD] surface tile ${c.status}: ${n}`);return c.arrayBuffer().then(mn)}).catch(c=>{throw fe.delete(n),c});return fe.set(n,r),Ao(),r},wn=(t,e,n)=>{let o=0;for(const{tile:_}of t){const{height:w,indices:l}=_;for(let i=0;i<l.length;i+=3)(w[l[i]]>=de||w[l[i+1]]>=de||w[l[i+2]]>=de)&&(o+=1)}const r=new Float32Array(o*9),c=new Float32Array(o*3),h=new Float32Array(o*3);let g=Number.POSITIVE_INFINITY,p=Number.NEGATIVE_INFINITY,b=0;for(const{key:_,tile:w}of t){const l=180/2**_.level,i=_.x*l-180,u=_.y*l-90,{u:f,v:x,height:d,indices:M}=w,A=new Float32Array(f.length),S=new Float32Array(f.length);for(let O=0;O<f.length;O+=1){const k=yo.MercatorCoordinate.fromLngLat([i+f[O]*l,u+x[O]*l],0);A[O]=(k.x-e.x)/n,S[O]=(k.y-e.y)/n}for(let O=0;O<M.length;O+=3){const k=M[O],q=M[O+1],K=M[O+2],V=d[k],I=d[q],$=d[K],z=V>=de,Y=I>=de,D=$>=de,Z=Number(z)+Number(Y)+Number(D);if(Z===0)continue;const X=((z?V:0)+(Y?I:0)+(D?$:0))/Z;for(const[le,ge,be]of[[k,V,z],[q,I,Y],[K,$,D]]){const ne=be?ge:X;r[b*3]=A[le],r[b*3+1]=0,r[b*3+2]=S[le],c[b]=ne,h[b]=be?1:0,ne<g&&(g=ne),ne>p&&(p=ne),b+=1}}}return{positions:r,surface:c,wet:h,minLevel:Number.isFinite(g)?g:0,maxLevel:Number.isFinite(p)?p:0}}})))()}var Sn,kt;function Ln(){return(Ln=P((()=>{Sn={color:"#0b2a4a",luminosity:.35,roughness:.15,opacity:.8,mirror:.3,sky:"sky",clouds:.5,sunAzimuth:312,sunElevation:53,rippleGain:8,viscosity:0,unrest:60,unrestStrength:.02,ringEvery:1.75,rain:0},kt={sky:{label:"Himmel",zenith:[.32,.5,.78],horizon:[.8,.86,.93],clouds:[.97,.97,.98],sun:[1,.97,.9]},overcast:{label:"Bedeckt",zenith:[.58,.61,.66],horizon:[.8,.82,.84],clouds:[.88,.89,.9],sun:[.5,.5,.48]},dawn:{label:"Morgen",zenith:[.36,.45,.66],horizon:[.95,.8,.72],clouds:[.98,.86,.82],sun:[1,.85,.7]},sunset:{label:"Abend",zenith:[.22,.25,.45],horizon:[1,.6,.36],clouds:[.95,.62,.5],sun:[1,.65,.35]}}})))()}var Lt,Sr,To,ko,Eo,bt,_t,Mt,zo,Do,Co,bn;function Ct(){return(Ct=P((()=>{Lt=Et(),qn(),Yo(),yn(),pr(),Ln(),Fe(),Sr="carma-flood-simulation",To="#6666d9",ko="#3a3aa6",Eo=30,bt=new xe(-.45,.8,-.4).normalize(),_t=bt.clone().add(new xe(0,1,0)).normalize(),Mt=60,zo=`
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
`,Do=`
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
  const vec3 LIGHT = vec3(${bt.toArray().map(t=>t.toFixed(5)).join(", ")});
  const vec3 HALF = vec3(${_t.toArray().map(t=>t.toFixed(5)).join(", ")});
  const float GLINT_FLAT = ${Math.pow(_t.y,Mt).toFixed(6)};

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
    if (min(min(h00, h10), min(h01, h11)) < ${rn.toFixed(1)}) {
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
        float texelM = uRippleSize / ${Zt.toFixed(1)};
        vec2 du = vec2(1.0 / ${Zt.toFixed(1)}, 0.0);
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
    float glint = max(pow(max(dot(normal, HALF), 0.0), ${Mt.toFixed(1)}) - GLINT_FLAT, 0.0);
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
`,Co=new ct().makeRotationAxis(new xe(1,0,0),Math.PI/2),bn=t=>{const{map:e,terrain:n,beforeId:o,animate:r=!0,ripples:c=!1,rippleWithPointer:h=!1,waterLook:g=Sn,surface:p,onPatch:b,onSurface:_,onLoadingChange:w,onError:l}=t,i=p!==void 0,u=t.id??"carma-flood-simulation",f=Lt.MercatorCoordinate.fromLngLat(e.getCenter(),0),x=f.meterInMercatorCoordinateUnits();let d=t.level,M=t.look,A=M.waveSpeed>0||M.flowSpeed>0,S=!1,O=null,k=!1,q=null,K="",V=0,I=null,$=0,z=null,Y=null,D=null,Z=0,X=0,le=performance.now(),ge=0,be=0;const ne=new Te(0,0),ot=new Te(0,-1),Ne=new Jn,nt=new Xn,L={uTerrain:{value:null},uTexSize:{value:new Te(1,1)},uPixelOrigin:{value:new Te(0,0)},uPixelsPerMeter:{value:1},uEncoding:{value:n.encoding==="mapbox"?1:0},uLevel:{value:d},uOpacity:{value:t.opacity},uMetersPerScreenPixel:{value:1},uShallow:{value:new ce(To).convertLinearToSRGB()},uDeep:{value:new ce(ko).convertLinearToSRGB()},uWaveHeight:{value:0},uWaveLength:{value:1},uShoreWidth:{value:0},uDepthScale:{value:1},uFlowDir:{value:ot},uFlowSpeed:{value:0},uWaveTime:{value:0},uFlowTime:{value:0},uDrift:{value:ne},uHeightScale:{value:0},uRipple:{value:null},uRippleOrigin:{value:new Te},uRippleSize:{value:1},uEye:{value:new xe},uRippleGain:{value:1},uSkyMirror:{value:0},uWaterColor:{value:new ce},uLuminosity:{value:0},uRoughness:{value:0},uWaterOpacity:{value:0},uSkyZenith:{value:new ce},uSkyHorizon:{value:new ce},uCloudColor:{value:new ce},uCloudCover:{value:0},uCloudTime:{value:0},uSunDir:{value:new xe(0,1,0)},uSunColor:{value:new ce}},R=c&&Jt?Jt():null;R&&(L.uRippleOrigin.value=R.origin,L.uRippleSize.value=R.sizeMeters);const N={x:0,z:0,at:-1/0,lastDrop:-1/0};let _e=null,Ie=0,We=0,rt=0;const Me=a=>{const s=Lt.MercatorCoordinate.fromLngLat(a,0);return{x:(s.x-f.x)/x,z:(s.y-f.y)/x}},Tn=(a,s)=>{if(!i)return d;const m=re.getAttribute("position"),y=re.getAttribute("aSurface"),T=re.getAttribute("aWet");if(!m||!y||!T)return null;const E=m.array,C=y.array,B=T.array;let Q=900,ee=null;for(let W=0;W<C.length;W++){if(B[W]<.5)continue;const pe=E[W*3]-a,ve=E[W*3+2]-s,Ae=pe*pe+ve*ve;Ae<Q&&(Q=Ae,ee=C[W])}return ee},kn=a=>{const s=e.queryTerrainElevation(a)??0,m=Me(e.transform.getCameraLngLat()),y=e.transform.getCameraAltitude(),T=Me(a);let E=T;for(let C=0;C<2;C++){const B=Tn(E.x,E.z);if(B===null||B<=s||y<=B)return null;const Q=(y-B)/(y-s);E={x:m.x+(T.x-m.x)*Q,z:m.z+(T.z-m.z)*Q}}return E},Ft=a=>{if(!R||!U.visible||a.originalEvent.buttons!==0)return;const s=performance.now();if(s-N.lastDrop<16)return;const m=kn(a.lngLat);if(!m)return;const y=N.at>s-200,T=Math.max(.016,(s-N.lastDrop)/1e3),E=y?Math.hypot(m.x-N.x,m.z-N.z):0,C=E/T,B=Math.min(.45,.22+C*.03),Q=Math.min(.012,.004+C*.0015),ee=B*.4,W=y?Math.max(1,Math.ceil(E/ee)):1,pe=y?Math.min(1,E/W/ee):1;for(let ve=1;ve<=W;ve++){const Ae=y?ve/W:1;R.drop(N.x+(m.x-N.x)*Ae,N.z+(m.z-N.z)*Ae,B,Q*pe)}N.x=m.x,N.z=m.z,N.at=s,N.lastDrop=s,e.triggerRepaint()},En=()=>{if(performance.now()-N.at<3e3)return N;const a=e.getCanvas();return Me(e.unproject([a.clientWidth/2,a.clientHeight*.7]))},zn=a=>{if(!R)return;const s=R.sizeMeters,m=()=>({x:R.origin.x+s*(.05+.9*Math.random()),z:R.origin.y+s*(.05+.9*Math.random())}),{unrest:y,unrestStrength:T,ringEvery:E,rain:C}=It;for(Ie=Math.min(y*.25+1,Ie+a*y);Ie>=1;){Ie-=1;const{x:ee,z:W}=m(),pe=Math.random()<.5?-1:1;R.drop(ee,W,.25+Math.random()*.35,pe*T*(.4+.6*Math.random()))}for(We=Math.min(C*.25+1,We+a*C);We>=1;){We-=1;const{x:ee,z:W}=m();R.drop(ee,W,.14+Math.random()*.08,-(.006+Math.random()*.008))}if(E<=0||(rt-=a,rt>0))return;rt=E*(.6+.8*Math.random());const{x:B,z:Q}=m();R.drop(B,Q,.35,.03)},Nt=a=>{It=a;const s=kt[a.sky]??kt.sky;L.uWaterColor.value.set(a.color),L.uLuminosity.value=a.luminosity,L.uRoughness.value=a.roughness,L.uWaterOpacity.value=a.opacity,L.uSkyMirror.value=a.mirror,L.uRippleGain.value=a.rippleGain,L.uSkyZenith.value.setRGB(...s.zenith),L.uSkyHorizon.value.setRGB(...s.horizon),L.uCloudColor.value.setRGB(...s.clouds),L.uSunColor.value.setRGB(...s.sun),L.uCloudCover.value=a.clouds,R?.setViscosity(a.viscosity);const m=a.sunAzimuth*Math.PI/180,y=a.sunElevation*Math.PI/180;L.uSunDir.value.set(Math.sin(m)*Math.cos(y),Math.sin(y),-Math.cos(m)*Math.cos(y)).normalize()};let It=g;Nt(g);const Wt=a=>{M=a,L.uWaveHeight.value=a.waveHeight,L.uWaveLength.value=Math.max(.5,a.waveLength),L.uShoreWidth.value=Math.max(0,a.shoreWidth),L.uDepthScale.value=Math.max(.1,a.depthScale);const s=a.flowDirection*Math.PI/180;ot.set(Math.sin(s),-Math.cos(s)),L.uFlowSpeed.value=Math.max(0,a.flowSpeed),A=a.waveSpeed>0||a.flowSpeed>0};Wt(M);const Pt=new Bn({defines:{...i?{MODEL_SURFACE:""}:{},...R?{RIPPLES:""}:{}},uniforms:L,vertexShader:zo,fragmentShader:Do,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),Oe=new Kt,jt=new Float32Array(12);Oe.setAttribute("position",new je(jt,3)),Oe.setIndex([0,1,2,0,2,3]);const re=new Kt,U=new Kn(i?re:Oe,Pt);U.frustumCulled=!1,U.visible=!1;const ae=new Zn;ae.name=u,ae.add(U),nt.add(ae);const Re=()=>{const a=e.getTerrain(),s=!a&&fr(e),m=a?a.exaggeration??1:s?1:0,y=s?Hn(e):0,T=(i?0:d*m)-y;L.uHeightScale.value===m&&U.position.y===T||(L.uHeightScale.value=m,U.position.y=T,U.updateMatrixWorld())},Ht=()=>{U.visible=!!O?.hasData&&(!i||k)},Dn=a=>{D?.dispose(),D=new Vn(a.canvas),D.minFilter=Xt,D.magFilter=Xt,D.generateMipmaps=!1,D.flipY=!1,D.colorSpace="",D.needsUpdate=!0,L.uTerrain.value=D;const s=2**a.zoom,m=s*a.tileSize;L.uTexSize.value.set(a.cols*a.tileSize,a.rows*a.tileSize),L.uPixelsPerMeter.value=x*m,L.uPixelOrigin.value.set(f.x*m-a.x0*a.tileSize,f.y*m-a.y0*a.tileSize);const y=(a.x0/s-f.x)/x,T=((a.x0+a.cols)/s-f.x)/x,E=(a.y0/s-f.y)/x,C=((a.y0+a.rows)/s-f.y)/x;jt.set([y,0,E,T,0,E,T,0,C,y,0,C]),Oe.attributes.position.needsUpdate=!0,O=a,Ht(),e.triggerRepaint()},Cn=a=>{const s=wn(a.flatMap(({key:m,tile:y})=>y?[{key:m,tile:y}]:[]),f,x);re.setAttribute("position",new je(s.positions,3)),re.setAttribute("aSurface",new je(s.surface,1)),re.setAttribute("aWet",new je(s.wet,1)),k=s.surface.length>0,Ht(),_?.({minLevel:s.minLevel,maxLevel:s.maxLevel,hasWater:k}),e.triggerRepaint()},Fn=async()=>{if(!(S||!p))try{if(q??=await gn(p),S)return;const a=pn(e,q),s=a.map(vn).join(",");if(s===K)return;K=s;const m=++V,y=q,T=await Promise.all(a.map(E=>xn(y,E).then(C=>({key:E,tile:C})).catch(C=>(l?.(C),{key:E,tile:null}))));if(S||m!==V)return;Cn(T)}catch(a){K="",S||l?.(a)}},at=()=>{Nn(),Fn()},Nn=()=>{if(S)return;const a=an(e,n);if(O&&sn(O,a)||I&&ln(I,a))return;I=a;const s=++$;w?.(!0),cn(n,a,l).then(m=>{S||s!==$||(Dn(m),b?.({minHeight:m.minHeight,maxHeight:m.maxHeight,hasData:m.hasData}))}).catch(m=>{S||l?.(m)}).finally(()=>{s===$&&(I=null,S||w?.(!1))})},Gt=a=>{Re();const s=performance.now(),m=Math.min(.1,Math.max(0,(s-le)/1e3));if(le=s,ge+=m*M.waveSpeed,be+=m*M.flowSpeed,ne.addScaledVector(ot,m*M.flowSpeed),L.uWaveTime.value=ge,L.uCloudTime.value=performance.now()/1e3,L.uFlowTime.value=be,R&&a){const y=En();R.follow(y.x,y.z,.25),zn(m),R.advance(a,m),L.uRipple.value=R.texture();const T=Me(e.transform.getCameraLngLat());L.uEye.value.set(T.x,e.transform.getCameraAltitude(),T.z)}L.uMetersPerScreenPixel.value=1/(512*2**e.getZoom())/x},$t=f.toLngLat(),In={id:u,originLngLat:[$t.lng,$t.lat],root:ae,providesTerrain:!1,receivesMapStyleTexture:!1,renderAsOverlay:!0,update:()=>{U.visible&&Gt(J?.getRenderer()??null)},dispose:()=>{}};let J;const it=()=>{if(S)return;const a=Vt(e);a===J&&(!a||a.hasRuntime(u))||(J?.hasRuntime(u)&&J.removeRuntime(u),J=a,a?a.addRuntime(In):(ae.position.set(0,0,0),ae.scale.setScalar(1),ae.updateMatrixWorld(!0),nt.add(ae)),e.triggerRepaint())},Wn={id:u,type:"custom",renderingMode:"3d",onAdd(a,s){(!z||Y!==s)&&(z?.dispose(),z=new Yn({canvas:e.getCanvas(),context:s,antialias:!0}),z.autoClear=!1,Y=s)},render(a,s){if(it(),J||!z||!O||!U.visible)return;Gt(z);const m=new ct().fromArray(s.defaultProjectionData.mainMatrix),y=new ct().makeTranslation(f.x,f.y,f.z).scale(new xe(x,-x,x)).multiply(Co);Ne.projectionMatrix=m.multiply(y),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert();const T=a.getParameter(a.DEPTH_RANGE);z.resetState(),z.render(nt,Ne),a.depthRange(T[0],T[1])},onRemove(){z?.dispose(),z=null,Y=null}},Pn=()=>{if(S||!e.getStyle()||!e.getLayer(u))return;const a=e.getLayersOrder(),s=a.indexOf(u),m=Vt(e)?.id,y=o&&e.getLayer(o)?o:m&&e.getLayer(m)?m:void 0;y?s!==a.indexOf(y)-1&&e.moveLayer(u,y):s!==a.length-1&&e.moveLayer(u)},Ut=()=>{if(!(S||!e.getStyle())){if(e.getLayer(u)){Pn();return}try{e.addLayer(Wn,o&&e.getLayer(o)?o:void 0)}catch(a){console.warn("[FLOOD] could not attach the water layer yet",a)}}},Bt=()=>{Ut(),it()},qt=a=>{S||(U.visible&&(A||R!==null)&&a-X>=1e3/Eo&&(X=a,e.triggerRepaint()),Z=requestAnimationFrame(qt))};return Re(),Ut(),it(),e.on("styledata",Bt),e.on("moveend",at),e.on("terrain",Re),R&&h&&e.on("mousemove",Ft),at(),r&&(Z=requestAnimationFrame(qt)),{setLevel:a=>{S||d===a||(d=a,L.uLevel.value=a,Re(),e.triggerRepaint())},setOpacity:a=>{S||(L.uOpacity.value=Math.max(0,Math.min(1,a)),e.triggerRepaint())},setLook:a=>{S||(Wt(a),e.triggerRepaint())},setWaterLook:a=>{S||(Nt(a),e.triggerRepaint())},setPole:a=>{if(S||!R)return;if(!a){_e=null,R.clearObstacle();return}const s=Me({lng:a[0],lat:a[1]}),m=!_e||Math.hypot(s.x-_e.x,s.z-_e.z)>.5;_e=s,R.setObstacle(s.x,s.z,.2),m&&(R.follow(s.x,s.z,.25),R.drop(s.x,s.z,.7,.12),e.triggerRepaint())},destroy:()=>{S||(S=!0,$+=1,cancelAnimationFrame(Z),e.off("styledata",Bt),e.off("moveend",at),e.off("terrain",Re),e.off("mousemove",Ft),R?.dispose(),J?.hasRuntime(u)&&J.removeRuntime(u),J=void 0,e.getStyle()&&e.getLayer(u)&&e.removeLayer(u),D?.dispose(),D=null,Oe.dispose(),re.dispose(),Pt.dispose(),z?.dispose(),z=null,e.triggerRepaint())}}}})))()}var j,Ce,Fo,No,Io,Wo,Po,_n;function Mn(){return(Mn=P((()=>{j=et(),Ko(),Zo(),Jo(),dr(),Xo(),Le(),fn(),Ct(),Fe(),Ce=zt(),Fo="topleft",No=83,Io=-1e9,Wo="#1677ff",Po="#000000",_n=({config:t={},libreMap:e})=>{const{title:n,terrain:o,level:r,range:c,opacity:h,look:g,startEnabled:p=!1,showControl:b=!1,controlPosition:_=Fo,controlOrder:w=No,beforeId:l,animate:i=!0}=t,u=tt(),{isOn:f,toggle:x,terrain:d,level:M,opacity:A,look:S,setOn:O,setRangeFromGround:k,setLoading:q}=u,{startFlood:K}=un(),V=j.useRef({flood:u,libreMap:e});V.current={flood:u,libreMap:e},j.useEffect(()=>$n(dn({flood:()=>V.current.flood,hasMap:()=>V.current.libreMap!==null})),[]);const I=j.useRef(null),$=j.useRef(M);$.current=M;const z=j.useRef(A);z.current=A;const Y=j.useRef(S);return Y.current=S,j.useEffect(()=>{if(p)return K({title:n??"Hochwasser",terrain:o,level:r,range:c,opacity:h,look:g}),()=>O(!1)},[p,n,o,r,c,h,g,K,O]),j.useEffect(()=>{if(!e||!f)return;let D=!1;const Z=bn({map:e,terrain:nn(d),level:$.current??Io,opacity:z.current,look:Y.current,beforeId:l,animate:i,onPatch:({minHeight:X,maxHeight:le,hasData:ge})=>{D||!ge||k(X,le)},onLoadingChange:X=>{D||q(X)},onError:X=>{console.error("[FLOOD] terrain tile request failed",X)}});return I.current=Z,()=>{D=!0,Z.destroy(),I.current=null,q(!1)}},[e,f,d,l,i,k,q]),j.useEffect(()=>{M!==null&&I.current?.setLevel(M)},[M]),j.useEffect(()=>{I.current?.setOpacity(A)},[A]),j.useEffect(()=>{I.current?.setLook(S)},[S]),!e||!b?null:Ce.jsx(ur,{position:_,order:w,children:Ce.jsx(Qo,{title:f?"Hochwasser ausblenden":"Hochwasser anzeigen",placement:"right",children:Ce.jsx(cr,{onClick:x,dataTestId:"flood-simulation-control",children:Ce.jsx(Rt,{icon:rr,style:{color:f?Wo:Po}})})})})}})))()}var jo,v,Ke,Ze,ye,Ho,Go,ie,$o,Lr;function On(){return(On=P((()=>{jo=et(),Ko(),Zo(),sr(),Jo(),Le(),v=zt(),Ke=({label:t,icon:e,disabled:n,onClick:o})=>v.jsx(Qo,{title:t,placement:"top",children:v.jsx("button",{type:"button","aria-label":t,disabled:n,onClick:o,className:"flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-gray-600 hover:bg-black/5 disabled:cursor-default disabled:text-gray-300 disabled:hover:bg-transparent",children:v.jsx(Rt,{icon:e})})}),Ze=({title:t,children:e})=>v.jsxs("section",{className:"min-w-0",children:[v.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-gray-500",children:t}),v.jsx("div",{className:"flex flex-col gap-1.5",children:e})]}),ye=(t,e)=>t.toLocaleString("de-DE",{minimumFractionDigits:e,maximumFractionDigits:e}),Ho=["N","NO","O","SO","S","SW","W","NW"],Go=t=>{const e=Math.round((t%360+360)/45)%8;return`${Math.round(t)}° ${Ho[e]}`},ie=({label:t,knob:e,step:n,value:o,format:r,onChange:c})=>{const[h,g]=me[e];return v.jsxs("label",{className:"m-0 grid grid-cols-[92px_minmax(0,1fr)_64px] items-center gap-3 text-sm text-gray-700",children:[v.jsx("span",{children:t}),v.jsx(ut,{min:h,max:g,step:n,value:o,onChange:c,tooltip:{open:!1},style:{margin:0}}),v.jsx("span",{className:"text-right tabular-nums",children:r(o)})]})},$o=()=>{const{level:t,range:e,opacity:n,look:o,isLoading:r,setLevel:c,stepLevel:h,setOpacity:g,setLook:p,resetLook:b}=tt(),[_,w]=jo.useState(!1),l=t!==null&&e!==null,[i,u]=e??[0,1],f=l?"Vereinfachte Darstellung: ebener Wasserstand über dem Geländemodell DGM1 (Geobasis NRW, Höhen über Normalhöhennull), ohne Abfluss- oder Strömungsberechnung.":r?"Gelände wird geladen …":"Kein Gelände im Kartenausschnitt.",x=e?`Gelände im Ausschnitt: ${se(e[0])} bis ${se(e[1])} ü. NHN`:"Gelände noch nicht gelesen";return v.jsxs("div",{className:"relative w-[100vw] sm:w-[86vw] sm:max-w-[680px] md:max-w-[760px] shrink-0 bg-white rounded-[10px] px-4 py-2 shadow-lg","data-test-id":"flood-simulation",children:[v.jsxs("div",{className:"flex items-center gap-1.5 text-sm text-gray-700",children:[v.jsxs("div",{className:"grid shrink-0 grid-cols-[28px_84px_28px] items-center",children:[v.jsx(Ke,{label:`${se(G)} tiefer`,icon:ir,disabled:!l,onClick:()=>h(-G)}),v.jsx("span",{className:"justify-self-center tabular-nums",children:t===null?"…":se(t)}),v.jsx(Ke,{label:`${se(G)} höher`,icon:ar,disabled:!l,onClick:()=>h(G)})]}),v.jsx(ut,{className:"grow",min:i,max:u,step:G,value:t??i,disabled:!l,onChange:c,tooltip:{formatter:d=>se(d??0)},style:{margin:0}}),v.jsx(Ke,{label:_?"Darstellung schließen":"Darstellung anpassen",icon:_?or:nr,onClick:()=>w(d=>!d)})]}),v.jsx("p",{className:"mb-0 mt-1 text-[11px] leading-snug text-gray-500",children:f}),_&&v.jsxs("div",{className:"mt-2 border-0 border-t border-solid border-gray-200 pt-2",children:[v.jsxs("div",{className:"mb-2 flex items-center justify-between gap-4",children:[v.jsx("span",{className:"whitespace-nowrap text-sm text-gray-500 tabular-nums",children:x}),v.jsxs("button",{type:"button",className:"flex cursor-pointer items-center gap-2 whitespace-nowrap border-0 bg-transparent text-sm text-gray-600 hover:text-gray-900",onClick:()=>{b(),g(1)},children:[v.jsx(Rt,{icon:tr}),"Zurücksetzen"]})]}),v.jsxs("div",{className:"grid grid-cols-1 gap-x-8 gap-y-3 lg:grid-cols-2",children:[v.jsxs(Ze,{title:"Wellen",children:[v.jsx(ie,{label:"Höhe",knob:"waveHeight",step:.05,value:o.waveHeight,format:d=>`${Math.round(d*100)} %`,onChange:d=>p({waveHeight:d})}),v.jsx(ie,{label:"Länge",knob:"waveLength",step:.5,value:o.waveLength,format:d=>`${ye(d,1)} m`,onChange:d=>p({waveLength:d})}),v.jsx(ie,{label:"Tempo",knob:"waveSpeed",step:.1,value:o.waveSpeed,format:d=>`${ye(d,1)}×`,onChange:d=>p({waveSpeed:d})})]}),v.jsxs(Ze,{title:"Strömung",children:[v.jsx(ie,{label:"Richtung",knob:"flowDirection",step:5,value:o.flowDirection,format:Go,onChange:d=>p({flowDirection:d})}),v.jsx(ie,{label:"Tempo",knob:"flowSpeed",step:.1,value:o.flowSpeed,format:d=>`${ye(d,1)} m/s`,onChange:d=>p({flowSpeed:d})})]}),v.jsxs(Ze,{title:"Darstellung",children:[v.jsxs("label",{className:"m-0 grid grid-cols-[92px_minmax(0,1fr)_64px] items-center gap-3 text-sm text-gray-700",children:[v.jsx("span",{children:"Deckkraft"}),v.jsx(ut,{min:0,max:1,step:.01,value:n,onChange:g,tooltip:{open:!1},style:{margin:0}}),v.jsxs("span",{className:"text-right tabular-nums",children:[Math.round(n*100)," %"]})]}),v.jsx(ie,{label:"Tiefenfärbung",knob:"depthScale",step:.5,value:o.depthScale,format:d=>`${ye(d,1)} m`,onChange:d=>p({depthScale:d})}),v.jsx(ie,{label:"Ufersaum",knob:"shoreWidth",step:.1,value:o.shoreWidth,format:d=>`${ye(d,1)} m`,onChange:d=>p({shoreWidth:d})})]})]})]})]})},Lr=()=>v.jsx($o,{})})))()}var H,Uo,Je,Ot,Qe,Bo,qo,Vo,br;function Rn(){return(Rn=P((()=>{H=et(),Le(),Uo=zt(),Je="__floodSimulation__",Ot="flood-simulation-tools",Qe={open:"#1677ff",closed:"#000000"},Bo={marginLeft:"6px",paddingLeft:"8px",borderLeft:"1px solid rgb(0 0 0 / 0.12)"},qo={id:Je,title:"Hochwasser",type:"object",icon:"flood",iconColor:Qe.closed,visible:!0,pinned:"last",skipSelection:!0,rowClickInteractionId:Ot},Vo=t=>[{id:Ot,icon:Uo.jsx("span",{className:"tabular-nums",style:Bo,children:t}),tooltip:"Wasserstand einstellen"}],br=({hasRow:t,hasEngine:e,panelOpen:n,onAdd:o,onRemove:r,onUpdate:c})=>{const{isOn:h,setOn:g,title:p,label:b,setPanelOpen:_}=tt();H.useEffect(()=>{_(n)},[n,_]);const w=H.useMemo(()=>({...qo,title:p,iconColor:n?Qe.open:Qe.closed,interactionButtons:Vo(b)}),[p,b,n]),l=H.useRef(w);l.current=w;const i=H.useRef(o);i.current=o;const u=H.useRef(r);u.current=r;const f=H.useRef(c);f.current=c,H.useEffect(()=>{e&&t&&f.current?.(w)},[e,t,w]);const x=H.useRef({isOn:h,hasRow:t}),d=H.useRef(null),M=H.useRef(!1);H.useEffect(()=>{const A=x.current;if(x.current={isOn:h,hasRow:t},!e){t&&(M.current||(M.current=!0,console.warn('[ADDON STATE] a flood row reached a route that mounts no "floodSimulation" addon; dropping the row. A route that offers the flood has to declare the addon.')),d.current=null,u.current(Je));return}if(h&&!t&&A.hasRow){d.current=null,g(!1);return}if(h===t){d.current=null;return}if(h&&d.current!=="add"){d.current="add",i.current(l.current);return}!h&&d.current!=="remove"&&(d.current="remove",u.current(Je))},[e,t,h,g])}})))()}function An(){return(An=P((()=>{Yo()})))()}var Yr=jn({FloodSimulation:()=>_n});function _r(){return(_r=P((()=>{Mn(),On(),Le(),Dt(),Rn(),Fe(),Ct(),An()})))()}export{Rn as a,On as c,At as d,en as f,Ot as i,Le as l,_r as n,br as o,Je as r,Lr as s,Yr as t,un as u};
