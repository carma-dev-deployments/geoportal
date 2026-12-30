import{n as Z,o as xg,r as kg}from"./rolldown-runtime-BsfBoppg.js";import{n as la}from"./vendor-maplibre-DXGTeEsb.js";import{Nt as _g,t as Bl}from"./src-C-FCa2sM.js";import{O as ua,T as wl}from"./vendor-react-core-DNs74FRv.js";import{D as Lg,E as Tg,I as it,N as Ne,O as Mo,P as st,T as Ug,j as Gg,k as Zt,n as ga,v as Ga,w as Pg,x as mA,y as Ql}from"./src-BAKn-KHn.js";import{t as Ng,w as Og}from"./src-b9LQlRgy.js";import{$t as Hg,A as Wg,An as Ft,At as qg,C as zt,D as vl,Dn as zg,E as Yg,En as Jg,It as Bt,J as Ct,M as ca,On as Or,Ot as Hr,Q as Kg,Qn as Vg,Qt as Xg,R as jg,Rt as $g,S as Gt,T as Zg,Tn as ec,U as Jt,V as xo,Vt as fa,Wt as yl,Xn as pe,Yt as tc,Z as Ac,Zn as oc,Zt as rc,_ as ac,_t as ha,a as Pt,an as Pa,bn as sA,bt as nc,cn as ko,dn as ic,en as sc,er as lc,fn as uc,g as IA,gn as pA,gt as ot,hn as Na,in as _o,j as Kt,kn as bl,kt as co,ln as Lo,mn as gc,nn as HA,nr as _A,on as Oa,or as Io,pn as Ha,q as cc,rn as To,rr as LA,sn as Uo,tn as Ve,tr as Le,un as Go,w as fc,wn as hc,xn as Wa,yt as dc}from"./three.module-DralSTXQ.js";import{Or as mc,jr as Ic}from"./src-aXdMJfhi.js";import{o as pc,t as Ec}from"./src-DXmWypl_.js";import{r as Cc,t as Bc}from"./src-V-EkQjuB.js";import{b as wc,w as Qc,x as vc}from"./three-tiles-runtime-Bsm9sIoR.js";var EA,qa,za,Sl;function Fl(){return(Fl=Z((()=>{Ec(),EA=wl(),qa="topright",za=100,Sl=({config:e})=>{const t=e?.position??qa,A=e?.order??za;return EA.jsx(pc,{position:t,order:A,children:EA.jsxs("div",{style:{background:"rgba(0, 0, 0, 0.8)",borderRadius:"6px",boxShadow:"0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",color:"#ffffff",outline:"1px solid rgba(255, 255, 255, 0.1)",outlineOffset:"-1px",padding:"6px 10px",pointerEvents:"auto"},children:[EA.jsx("div",{style:{fontSize:"10px",fontWeight:600,letterSpacing:"0.09em",lineHeight:1},children:"cage"}),EA.jsx("div",{style:{fontFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",fontSize:"11px",lineHeight:1,marginTop:"4px"},children:"opened"})]})})}})))()}function yc(e,t){const A=[];for(let o=0;o<e;o++)A.push(new Float64Array(t));return A}function bc(e,t,A){const o=e[t];e[t]=e[A],e[A]=o}function Sc(e,t){const A=e.length;let o=0,r=0;for(;o<A&&r<=A;){let a=0,n=-1/0;for(let l=o;l<A;l++){const g=Math.abs(e[l][r]);g>n&&(a=l,n=g)}if(e[a][r]===0)r++;else{bc(e,o,a);for(let l=o+1;l<A;l++){const g=e[l][r]/e[o][r];e[l][r]=0;for(let f=r+1;f<=A;f++)e[l][f]-=e[o][f]*g}o++,r++}}for(let a=A-1;a>=0;a--){let n=0;e[a][a]&&(n=e[a][A]/e[a][a]),t[a]=n;for(let l=a-1;l>=0;l--)e[l][A]-=e[l][a]*n,e[l][a]=0}return t}var Dl;function Rl(){return(Rl=Z((()=>{Dl=class{xs;ys;ks;constructor(e,t){this.xs=e,this.ys=t,this.ks=this.getNaturalKs(new Float64Array(e.length))}getNaturalKs(e){const{xs:t,ys:A}=this,o=t.length-1,r=yc(o+1,o+2);for(let a=1;a<o;a++)r[a][a-1]=1/(t[a]-t[a-1]),r[a][a]=2*(1/(t[a]-t[a-1])+1/(t[a+1]-t[a])),r[a][a+1]=1/(t[a+1]-t[a]),r[a][o+1]=3*((A[a]-A[a-1])/((t[a]-t[a-1])*(t[a]-t[a-1]))+(A[a+1]-A[a])/((t[a+1]-t[a])*(t[a+1]-t[a])));return r[0][0]=2/(t[1]-t[0]),r[0][1]=1/(t[1]-t[0]),r[0][o+1]=3*(A[1]-A[0])/((t[1]-t[0])*(t[1]-t[0])),r[o][o-1]=1/(t[o]-t[o-1]),r[o][o]=2/(t[o]-t[o-1]),r[o][o+1]=3*(A[o]-A[o-1])/((t[o]-t[o-1])*(t[o]-t[o-1])),Sc(r,e)}getIndexBefore(e){let t=0,A=this.xs.length,o=0;for(;t<A;)o=Math.floor((t+A)/2),this.xs[o]<e&&o!==t?t=o:this.xs[o]>=e&&o!==A?A=o:A=t;return t+1}at(e){const t=this.getIndexBefore(e),A=(e-this.xs[t-1])/(this.xs[t]-this.xs[t-1]),o=this.ks[t-1]*(this.xs[t]-this.xs[t-1])-(this.ys[t]-this.ys[t-1]),r=-this.ks[t]*(this.xs[t]-this.xs[t-1])+(this.ys[t]-this.ys[t-1]);return(1-A)*this.ys[t-1]+A*this.ys[t]+A*(1-A)*(o*(1-A)+r*A)}}})))()}var Ya,Po,Ja,Ka,No,Wr,Ml;function da(){return(da=Z((()=>{Rl(),Ya=[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],Po=[.85,.9,.96,1.01,1.04,1.05,1.04,1.01,.96,.9,.85],Ja=new Dl(Ya,Po),Ka=Po[0],No=(e,t,A)=>{const o=(e-t*A)/A;let r;return o<0?r=0:o<=1?r=o:o<=2?r=1-(o-1):r=0,r*Ja.at(r)/Ka},Wr=(e,t)=>{const A=Math.round((e-t/2)/t),o=A+1;return{layerIndex0:A,layerIndex1:o,opacity0:No(e,A-1,t),opacity1:No(e,o-1,t)}},Ml=(e,t)=>(e-1)*t})))()}var Oo,Ho,Va,Xa,xl;function _l(){return(_l=Z((()=>{Oo=6378137,Ho=(e,t)=>[e*Math.PI*Oo/180,Oo*Math.log(Math.tan(Math.PI/4+Math.max(Math.min(t,89.999999),-89.999999)*Math.PI/360))],Va=(e,t,A)=>{const o=e.srs==="EPSG:3857"||e.srs==="EPSG:900913",[r,a]=o?Ho(A.west,A.south):[A.west,A.south],[n,l]=o?Ho(A.east,A.north):[A.east,A.north],g=e.version==="1.3.0"?"crs":"srs",f=new URLSearchParams({request:"GetMap",service:"WMS",version:e.version,[g]:e.srs,bbox:`${r},${a},${n},${l}`,width:String(Math.round(A.width)),height:String(Math.round(A.height)),layers:t,styles:e.styles,format:e.format,transparent:String(e.transparent)}),Q=e.url.includes("?")?"&":"?";return e.url+Q+f.toString()},Xa=async e=>{const t=await fetch(e,{mode:"cors"});if(!t.ok)throw new Error(`GetMap HTTP ${t.status}`);return t.blob()},xl=class kl{conf;fetchFrame;onFrame;onReload;onError;frames;generation=0;loaded=0;destroyed=!1;queue=[];inFlight=0;static MAX_CONCURRENT=6;constructor({conf:t,fetchFrame:A=Xa,onFrame:o,onReload:r,onError:a}){this.conf=t,this.fetchFrame=A,this.onFrame=o,this.onReload=r,this.onError=a,this.frames=new Array(t.layers.length).fill(void 0)}get total(){return this.conf.layers.length}get loadedCount(){return this.loaded}get(t){return this.frames[t]}reload(t,A=[]){if(this.destroyed)return;const o=++this.generation;this.releaseFrames(),this.frames=new Array(this.conf.layers.length).fill(void 0),this.loaded=0,this.onReload?.(this.total);const r=this.conf.layers.length,a=[];for(const n of A)n>=0&&n<r&&!a.includes(n)&&a.push(n);for(let n=0;n<r;n++)a.includes(n)||a.push(n);this.queue=a.map(n=>({url:Va(this.conf,this.conf.layers[n],t),index:n,generation:o})),this.pump()}pump(){for(;this.inFlight<kl.MAX_CONCURRENT&&this.queue.length>0;){const t=this.queue.shift();if(!t)return;this.inFlight++,this.loadFrame(t.url,t.index,t.generation).finally(()=>{this.inFlight--,this.destroyed||this.pump()})}}async loadFrame(t,A,o){try{const r=await this.fetchFrame(t);if(o!==this.generation||this.destroyed)return;const a=await createImageBitmap(r);if(o!==this.generation||this.destroyed){a.close();return}this.frames[A]=a,this.loaded++,this.onFrame?.(A,this.loaded,this.total)}catch(r){if(o!==this.generation||this.destroyed)return;this.onError?.(A,r)}}releaseFrames(){for(const t of this.frames)t?.close()}destroy(){this.destroyed=!0,this.generation++,this.queue=[],this.releaseFrames(),this.frames=[],this.loaded=0}}})))()}var Ll;function Tl(){return(Tl=Z((()=>{da(),_l(),Ll=({map:e,wmsUrl:t,layers:A,styles:o,intermediateValuesCount:r=20,format:a="image/png",version:n="1.1.1",transparent:l=!0,srs:g="EPSG:3857",opacity:f=1,viewportBuffer:Q=1.5,beforeId:d,id:s=`cage-wms-blend-${Math.random().toString(36).slice(2,10)}`,fetchFrame:B,onFrameLoaded:C,onFramesReset:c,onError:i})=>{const p=`${s}-source`,I=`${s}-layer`,h={url:t,layers:A,styles:o,format:a,version:n,transparent:l,srs:g},E=document.createElement("canvas"),w=E.getContext("2d");if(!w)throw new Error("createBlendLayer: no 2d context");let S=0,v=!1,D,k=f,G=!0;const u=()=>G?k:0,y=()=>{e.getLayer(I)&&e.setPaintProperty(I,"raster-opacity",u())};let b,F;const x=new xl({conf:h,fetchFrame:B,onFrame:(R,J,te)=>{F&&K()?z():V(),C?.(J,te)},onReload:R=>c?.(R),onError:i}),T=()=>{const R=e.getBounds(),J=e.getCanvas();return{west:R.getWest(),south:R.getSouth(),east:R.getEast(),north:R.getNorth(),width:J.clientWidth,height:J.clientHeight}},N=Math.max(1,Q),P=R=>{const J=(R.east-R.west)*(N-1)/2,te=(R.north-R.south)*(N-1)/2;return{west:R.west-J,east:R.east+J,south:Math.max(R.south-te,-85),north:Math.min(R.north+te,85),width:Math.round(R.width*N),height:Math.round(R.height*N)}},H=(R,J)=>{if(!R||J.west<R.west||J.east>R.east||J.south<R.south||J.north>R.north)return!1;const te=(R.east-R.west)/R.width,Ae=(J.east-J.west)/J.width;return Math.abs(te-Ae)<=te*.001},W=()=>{const R=e.getSource(p);R&&(R.play(),D!==void 0&&cancelAnimationFrame(D),D=requestAnimationFrame(()=>{D=requestAnimationFrame(()=>{D=void 0,e.getSource(p)?.pause()})}))},q=()=>{const{layerIndex0:R,layerIndex1:J,opacity0:te,opacity1:Ae}=Wr(S,r),ue=[];return R>=0&&te>0&&ue.push(R),J<A.length&&Ae>0&&ue.push(J),ue},K=()=>q().every(R=>!!x.get(R)),V=()=>{if(v||F)return;const{layerIndex0:R,layerIndex1:J,opacity0:te,opacity1:Ae}=Wr(S,r),ue=R>=0&&te>0,de=J<A.length&&Ae>0,fe=ue?x.get(R):void 0,he=de?x.get(J):void 0;ue&&!fe||de&&!he||(w.clearRect(0,0,E.width,E.height),fe&&(w.globalAlpha=Math.min(te,1),w.drawImage(fe,0,0,E.width,E.height)),he&&(w.globalAlpha=Math.min(Ae,1),w.drawImage(he,0,0,E.width,E.height)),w.globalAlpha=1,W())},z=()=>{v||!F||(b=F,F=void 0,E.width=Math.round(b.width),E.height=Math.round(b.height),e.getSource(p)?.setCoordinates($(b)),V())},$=R=>[[R.west,R.north],[R.east,R.north],[R.east,R.south],[R.west,R.south]],m=()=>{if(v)return;const R=T();R.width===0||R.height===0||H(b,R)&&!F||F&&H(F,R)||(F=P(R),x.reload(F,q()))},ee=()=>{if(v||!e.getStyle())return;const R=T();R.width===0||R.height===0||(e.getSource(p)||(b||(b=P(R),E.width=Math.max(1,Math.round(b.width)),E.height=Math.max(1,Math.round(b.height)),x.reload(b,q())),e.addSource(p,{type:"canvas",canvas:E,coordinates:$(b),animate:!1})),e.getLayer(I)||e.addLayer({id:I,type:"raster",source:p,paint:{"raster-opacity":u(),"raster-opacity-transition":{duration:0,delay:0},"raster-fade-duration":0}},d),H(b,R)?V():m())};return e.on("moveend",m),e.on("resize",m),e.on("styledata",ee),ee(),{setPosition:R=>{S=R,F&&K()?z():V()},getMaxPosition:()=>Ml(A.length,r),setOpacity:R=>{v||(k=Math.max(0,Math.min(R,1)),y())},setVisible:R=>{v||G===R||(G=R,y())},getLoadedCount:()=>x.loadedCount,destroy:()=>{v||(v=!0,D!==void 0&&cancelAnimationFrame(D),e.off("moveend",m),e.off("resize",m),e.off("styledata",ee),e.getLayer(I)&&e.removeLayer(I),e.getSource(p)&&e.removeSource(p),x.destroy())}}}})))()}function Ul(){return(Ul=Z((()=>{Tl(),da()})))()}var ze,Wo,Oe,ja,$a,Gl;function Pl(){return(Pl=Z((()=>{ze={imageWidth:256,imageLength:257,bitsPerSample:258,compression:259,stripOffsets:273,samplesPerPixel:277,rowsPerStrip:278,stripByteCounts:279,planarConfiguration:284,predictor:317,tileWidth:322,tileLength:323,tileOffsets:324,sampleFormat:339,modelPixelScale:33550,modelTiepoint:33922,gdalNoData:42113},Wo={1:1,2:1,3:2,4:4,5:8,6:1,7:1,8:2,9:4,10:8,11:4,12:8},Oe=e=>{throw new Error(`[flow-field tiff] ${e}`)},ja=(e,t,A)=>{const o=Wo[t.type]??Oe(`unknown field type ${t.type}`),r=new Array(t.count);for(let a=0;a<t.count;a++){const n=t.offset+a*o;switch(t.type){case 1:case 2:case 7:r[a]=e.getUint8(n);break;case 3:r[a]=e.getUint16(n,A);break;case 4:r[a]=e.getUint32(n,A);break;case 6:r[a]=e.getInt8(n);break;case 8:r[a]=e.getInt16(n,A);break;case 9:r[a]=e.getInt32(n,A);break;case 11:r[a]=e.getFloat32(n,A);break;case 12:r[a]=e.getFloat64(n,A);break;case 5:r[a]=e.getUint32(n,A)/e.getUint32(n+4,A);break;case 10:r[a]=e.getInt32(n,A)/e.getInt32(n+4,A);break;default:Oe(`unhandled field type ${t.type}`)}}return r},$a=(()=>{const e=new Uint16Array([1]);return new Uint8Array(e.buffer)[0]===1})(),Gl=e=>{const t=new DataView(e);e.byteLength<8&&Oe("response too short to be a TIFF");const A=t.getUint16(0,!1);A!==18761&&A!==19789&&Oe("not a TIFF: bad byte-order mark");const o=A===18761,r=t.getUint16(2,o);r===43&&Oe("BigTIFF is not supported"),r!==42&&Oe(`not a TIFF: magic ${r}`);const a=t.getUint32(4,o),n=t.getUint16(a,o),l=new Map;for(let q=0;q<n;q++){const K=a+2+q*12,V=t.getUint16(K,o),z=t.getUint16(K+2,o),$=t.getUint32(K+4,o),m=(Wo[z]??1)*$<=4;l.set(V,{type:z,count:$,offset:m?K+8:t.getUint32(K+8,o),inline:m})}const g=q=>{const K=l.get(q);return K?ja(t,K,o):void 0},f=(q,K)=>{const V=g(q);return V&&V.length>0?V[0]:K!==void 0?K:Oe(`required tag ${q} missing`)};(l.has(ze.tileWidth)||l.has(ze.tileOffsets))&&Oe("tiled TIFF is not supported, expected strips");const Q=f(ze.compression,1);Q!==1&&Oe(`compression ${Q} is not supported, expected 1 (none)`);const d=f(ze.predictor,1);d!==1&&Oe(`predictor ${d} is not supported`);const s=f(ze.samplesPerPixel,1);s!==1&&Oe(`${s} samples per pixel, expected 1`);const B=f(ze.planarConfiguration,1);B!==1&&Oe(`planar configuration ${B} is not supported`);const C=f(ze.bitsPerSample),c=f(ze.sampleFormat,1);(C!==32||c!==3)&&Oe(`expected 32-bit IEEE float samples, got ${C}-bit sample format ${c}`);const i=f(ze.imageWidth),p=f(ze.imageLength),I=f(ze.rowsPerStrip,p),h=g(ze.stripOffsets)??Oe("no strip offsets"),E=g(ze.stripByteCounts)??Oe("no strip byte counts");h.length!==E.length&&Oe("strip offset and byte-count arrays differ in length");const w=new Float32Array(i*p),S=o===$a;for(let q=0;q<h.length;q++){const K=h[q],V=E[q],z=q*I*i,$=Math.min(V/4,w.length-z);if(!($<=0))if(S&&K%4===0)w.set(new Float32Array(e,K,$),z);else for(let m=0;m<$;m++)w[z+m]=t.getFloat32(K+m*4,o)}const v=g(ze.modelTiepoint),D=g(ze.modelPixelScale);(!v||v.length<6||!D||D.length<2)&&Oe("no georeferencing: ModelTiepoint or ModelPixelScale missing");const[k,G,,u,y]=v,[b,F]=D,x=u-k*b,T=y+G*F,N=x+i*b,P=T-p*F;let H=null;const W=l.get(ze.gdalNoData);if(W){let q="";for(let V=0;V<W.count;V++){const z=t.getUint8(W.offset+V);if(z===0)break;q+=String.fromCharCode(z)}const K=Number.parseFloat(q);Number.isFinite(K)&&(H=K)}return{data:w,width:i,height:p,bbox:[x,P,N,T],noData:H}}})))()}var Nl,Za,qr,WA,en,zr,Ol,Dt,Hl,Yr,ma;function jt(){return(jt=Z((()=>{Pl(),Nl=({service:e,scenario:t,component:A,west:o,south:r,east:a,north:n,layerPostfix:l=""})=>{const g=`docs/${t}${A}84${l}.tif`;return`${e}/gdalProcessor?${new URLSearchParams({REQUEST:"translate",SRS:"EPSG:4326",BBOX:`${o},${n},${a},${r}`,LAYERS:g,FORMAT:"image/tiff"}).toString()}`},Za=async(e,t)=>{const A=await fetch(e,{signal:t});if(!A.ok)throw new Error(`gdalProcessor HTTP ${A.status}`);return A.arrayBuffer()},qr=async(e,t,A=Za)=>{const o=await A(e,t),{data:r,width:a,height:n,bbox:l,noData:g}=Gl(o);return{data:r,width:a,height:n,bbox:l,noData:g}},WA=111320,en=Math.PI/180,zr={u:-1,v:-1},Ol=(e,t,A=zr)=>{const{data:o,width:r,height:a,bbox:n}=e,{data:l}=t,[g,f,Q,d]=n,s=(g+Q)/2,B=(f+d)/2,C=Math.cos(B*en)*WA,c=(Q-g)*C,i=(d-f)*WA,p=c/r,I=i/a,h=(p+I)/2,E=o.length,w=new Float32Array(E),S=new Float32Array(E),v=new Uint8Array(E),D=e.noData,k=t.noData,G=A.u,u=-A.v;for(let y=0;y<E;y++){const b=o[y],F=l[y],x=Number.isFinite(b)&&Number.isFinite(F)&&b!==D&&F!==k;v[y]=x?1:0,w[y]=x?b*G:0,S[y]=x?F*u:0}return{width:r,height:a,cellSize:h,cellSizeX:p,cellSizeY:I,widthM:c,heightM:i,origin:[s,B],mPerDegLon:C,mPerDegLat:WA,crs:"EPSG:4326",bbox:n,vxData:w,vyData:S,hasData:v}},Dt=(e,t,A)=>({x:(t-e.origin[0])*e.mPerDegLon,z:(e.origin[1]-A)*e.mPerDegLat}),Hl=(e,t,A)=>[e.origin[0]+t/e.mPerDegLon,e.origin[1]-A/e.mPerDegLat],Yr=(e,t,A)=>{const{width:o,height:r,widthM:a,heightM:n,vxData:l,vyData:g,hasData:f}=e,Q=(t+a/2)/(a/o),d=(A+n/2)/(n/r),s=Math.floor(Q),B=Math.floor(d);if(s<0||s>=o||B<0||B>=r)return null;const C=B*o+s;if(!f[C])return null;if(s<o-1&&B<r-1){const c=C+1,i=C+o,p=i+1;if(f[c]&&f[i]&&f[p]){const I=Q-s,h=d-B,E=w=>w[C]*(1-I)*(1-h)+w[c]*I*(1-h)+w[i]*(1-I)*h+w[p]*I*h;return{vx:E(l),vz:E(g)}}}return{vx:l[C],vz:g[C]}},ma=e=>{let t=0;for(let A=0;A<e.hasData.length;A++)t+=e.hasData[A];return t/e.hasData.length}})))()}var tn,qo,qA,An,yt,on,rn,an,Ia;function pa(){return(pa=Z((()=>{jt(),tn=(e,t)=>{const A=(e.west+e.east)/2,o=(e.south+e.north)/2,r=(e.east-e.west)/2*t,a=(e.north-e.south)/2*t;return{west:A-r,south:o-a,east:A+r,north:o+a}},qo=(e,t)=>e.west<=t.west&&e.east>=t.east&&e.south<=t.south&&e.north>=t.north,qA=e=>{const t=e.getBounds();return{west:t.getWest(),south:t.getSouth(),east:t.getEast(),north:t.getNorth()}},An=4,yt=new Map,on=(e,t=zr)=>JSON.stringify([e.u,e.v,t.u,t.v]),rn=e=>{const t=yt.get(e);return t&&(yt.delete(e),yt.set(e,t)),t},an=(e,t)=>{for(yt.delete(e),yt.set(e,t);yt.size>An;)yt.delete(yt.keys().next().value)},Ia=e=>{const{map:t,service:A,scenario:o,layerPostfix:r="",uvCorrection:a,minZoom:n,viewportBuffer:l,debounceMs:g,onRaster:f,onActiveChange:Q,onLoadingChange:d,onError:s,fetchBuffer:B,preload:C}=e;let c=!1,i=t.getZoom()>=n,p=null,I=0,h=null,E=null,w=null,S=!1,v=!1;const D=C?on(C,a):null,k=x=>{x!==i&&(i=x,Q?.(x))},G=async x=>{I+=1;const T=I;h?.abort();const N=new AbortController;h=N,d?.(!0),x||(S=!0);try{const P=x?void 0:rn(D);if(P){if(await Promise.resolve(),c||T!==I)return;w=P,p=P.box,f(P.raster)}else{const H=V=>x?Nl({service:A,scenario:o,component:V,layerPostfix:r,...x}):C[V],[W,q]=await Promise.all([qr(H("u"),N.signal,B),qr(H("v"),N.signal,B)]);if(c||T!==I)return;const K=Ol(W,q,a);if(x)p=x;else{const[V,z,$,m]=W.bbox;w={raster:K,box:{west:V,south:z,east:$,north:m}},an(D,w),p=w.box}f(K)}}catch(P){if(c||T!==I||P.name==="AbortError")return;x||(v=!0),s?.(P)}finally{x||(S=!1),T===I&&(h=null,d?.(!1))}!x&&!c&&T===I&&y()},u=()=>p!==null&&(!A||qo(p,qA(t))),y=()=>{if(c)return;const x=t.getZoom()>=n;if(k(x),!!x&&!u()){if(C&&!w&&!v){S||G(null);return}if(w&&(!A||qo(w.box,qA(t)))){p=w.box,f(w.raster);return}A&&G(tn(qA(t),l))}},b=()=>{E!==null&&window.clearTimeout(E),E=window.setTimeout(()=>{E=null,y()},g)},F=()=>k(t.getZoom()>=n);return t.on("moveend",b),t.on("zoomend",b),t.on("zoom",F),y(),Q?.(i),{isActive:()=>i,isCovered:u,refresh:()=>{p=null,y()},destroy:()=>{c=!0,E!==null&&window.clearTimeout(E),h?.abort(),t.off("moveend",b),t.off("zoomend",b),t.off("zoom",F)}}}})))()}var Wl,wt;function NA(){return(NA=Z((()=>{Wl=(e,t)=>{if(e.length!==4||t.length!==4)return null;const A=[];for(let r=0;r<4;r++){const[a,n]=e[r],[l,g]=t[r];A.push([a,n,1,0,0,0,-l*a,-l*n,l]),A.push([0,0,0,a,n,1,-g*a,-g*n,g])}for(let r=0;r<8;r++){let a=r;for(let l=r+1;l<8;l++)Math.abs(A[l][r])>Math.abs(A[a][r])&&(a=l);if(Math.abs(A[a][r])<1e-12)return null;if(a!==r){const l=A[r];A[r]=A[a],A[a]=l}const n=A[r][r];for(let l=0;l<8;l++){if(l===r)continue;const g=A[l][r]/n;if(g!==0)for(let f=r;f<9;f++)A[l][f]-=g*A[r][f]}}const o=new Float64Array(9);for(let r=0;r<8;r++)o[r]=A[r][8]/A[r][r];return o[8]=1,o},wt=(e,t,A,o,r)=>{const a=e[6]*t+e[7]*A+e[8];return o[r]=(e[0]*t+e[1]*A+e[2])/a,o[r+1]=(e[3]*t+e[4]*A+e[5])/a,a}})))()}var Xt,TA,eA,nn,wo,Ea,CA,po,zo,UA,Ca,GA,Ba,wa;function dA(){return(dA=Z((()=>{jt(),NA(),Xt=4e4,TA={pathFactor:8,speed:36,width:1,color:"#326C88",profile:[{zoom:16,fade:.8,maxAge:50},{zoom:17,fade:.83,maxAge:80},{zoom:18,fade:.86,maxAge:110},{zoom:19,fade:.89,maxAge:140},{zoom:20,fade:.92,maxAge:170},{zoom:21,fade:.95,maxAge:200}]},eA=(e,t,A)=>e+(t-e)*A,nn=(e,t,A)=>e>0&&t>0?e*Math.pow(t/e,A):eA(e,t,A),wo=(e,t,A=TA)=>{const o=n=>({fade:n.fade,maxAge:n.maxAge,pathFactor:n.pathFactor??A.pathFactor,speed:n.speed??A.speed,width:n.width??A.width});if(e.length===0)return{fade:.9,maxAge:100,...A};const r=[...e].sort((n,l)=>n.zoom-l.zoom);if(t<=r[0].zoom)return o(r[0]);const a=r[r.length-1];if(t>=a.zoom)return o(a);for(let n=1;n<r.length;n++){const l=r[n];if(t>l.zoom)continue;const g=o(r[n-1]),f=o(r[n]),Q=(t-r[n-1].zoom)/(l.zoom-r[n-1].zoom);return{fade:eA(g.fade,f.fade,Q),maxAge:eA(g.maxAge,f.maxAge,Q),pathFactor:nn(g.pathFactor,f.pathFactor,Q),speed:eA(g.speed,f.speed,Q),width:eA(g.width,f.width,Q)}}return o(a)},Ea=(e,t,A)=>{const{width:o,height:r,widthM:a,heightM:n,cellSizeX:l,cellSizeY:g,hasData:f}=e,Q=Math.max(0,Math.min(o,Math.floor(t.x0))),d=Math.max(0,Math.min(o,Math.ceil(t.x1))),s=Math.max(0,Math.min(r,Math.floor(t.z0))),B=Math.max(0,Math.min(r,Math.ceil(t.z1))),C=[];for(let c=s;c<B;c++){const i=c*o,p=(c+.5)*g-n/2;for(let I=Q;I<d;I++)f[i+I]&&(A&&!A((I+.5)*l-a/2,p)||C.push(i+I))}return Int32Array.from(C)},CA=1/0,po=e=>{const t=Math.max(0,Math.min(Math.round(e),Xt));return{count:t,x:new Float32Array(t),z:new Float32Array(t),screen:new Float32Array(t*2),age:new Float32Array(t),segments:new Float32Array(t*4),segmentCount:0}},zo=(e,t,A,o)=>{const{validCells:r,raster:a,toScreen:n,maxAge:l}=t;if(r.length===0)return!1;const g=r[Math.random()*r.length|0],{width:f,widthM:Q,heightM:d,cellSizeX:s,cellSizeY:B}=a,C=g%f,c=g/f|0,i=(C+Math.random())*s-Q/2,p=(c+Math.random())*B-d/2;return e.x[A]=i,e.z[A]=p,wt(n,i,p,e.screen,A*2),e.age[A]=o?Math.random()*l:0,!0},UA=(e,t,A)=>{for(let o=Math.max(0,A);o<e.count;o++)zo(e,t,o,!0)||(e.age[o]=CA)},Ca=(e,t)=>{const A=po(t),o=Math.min(e.count,A.count);return A.x.set(e.x.subarray(0,o)),A.z.set(e.z.subarray(0,o)),A.screen.set(e.screen.subarray(0,o*2)),A.age.set(e.age.subarray(0,o)),A.age.fill(CA,o),A},GA=(e,t)=>{const{x:A,z:o,screen:r}=e;for(let a=0;a<e.count;a++)wt(t,A[a],o[a],r,a*2)},Ba=(e,t,A)=>{const o=t.origin[0]-A.origin[0],r=t.origin[1]-A.origin[1],{x:a,z:n}=e;for(let l=0;l<e.count;l++){const g=o+a[l]/t.mPerDegLon,f=r-n[l]/t.mPerDegLat;a[l]=g*A.mPerDegLon,n[l]=-f*A.mPerDegLat}},wa=(e,t,A)=>{const{raster:o,toScreen:r,metresPerFrameMps:a,maxAge:n}=t,{x:l,z:g,screen:f,age:Q,segments:d}=e,s=t.screenWidth,B=t.screenHeight,C=a*A;let c=0,i=0,p=0,I=0;for(let h=0;h<e.count;h++){if(Q[h]>=n&&!zo(e,t,h,!1))continue;const E=Yr(o,l[h],g[h]);if(E===null){Q[h]=CA;continue}const w=l[h]+E.vx*C,S=g[h]+E.vz*C;if(Yr(o,w,S)===null){Q[h]=CA;continue}const v=h*2,D=f[v],k=f[v+1];wt(r,w,S,f,v);const G=f[v],u=f[v+1];l[h]=w,g[h]=S,Q[h]+=A;const y=Math.hypot(E.vx,E.vz);if(p+=y,y>I&&(I=y),i+=1,D<0&&G<0||k<0&&u<0||D>s&&G>s||k>B&&u>B)continue;const b=c*4;d[b]=D,d[b+1]=k,d[b+2]=G,d[b+3]=u,c+=1}return e.segmentCount=c,{count:i,meanSpeed:i>0?p/i:0,maxSpeed:I}}})))()}var sn,ql;function zl(){return(zl=Z((()=>{sn=262144,ql=e=>{let t=null,A=0,o=0,r=1,a=0,n=0;const l=(g,f)=>{const Q=f*a+g;let d=t[Q];return d!==d&&(d=e(A+g*r,o+f*r),Number.isFinite(d)||(d=0),t[Q]=d),d};return{at:(g,f)=>{if(!t)return 0;const Q=Math.max(0,Math.min(a-1,(g-A)/r)),d=Math.max(0,Math.min(n-1,(f-o)/r)),s=Math.min(a-2,Math.floor(Q)),B=Math.min(n-2,Math.floor(d)),C=Q-s,c=d-B,i=l(s,B)*(1-C)+l(s+1,B)*C,p=l(s,B+1)*(1-C)+l(s+1,B+1)*C;return i*(1-c)+p*c},cover:(g,f)=>{const Q=g.maxX-g.minX,d=g.maxY-g.minY;if(!(Q>0)||!(d>0)||!(f>0))return;const s=Math.max(f,Math.sqrt(Q*d/sn));t&&g.minX>=A&&g.minY>=o&&g.maxX<=A+(a-1)*r&&g.maxY<=o+(n-1)*r&&r<=s*1.5&&r>=s/4||(r=s,A=g.minX,o=g.minY,a=Math.max(2,Math.ceil(Q/r)+1),n=Math.max(2,Math.ceil(d/r)+1),t=new Float32Array(a*n).fill(NaN))},invalidate:()=>{t?.fill(NaN)}}}})))()}var zA,ln,un,gn,Yo,Qa;function va(){return(va=Z((()=>{zA=la(),zl(),ln=500,un=2,gn=8,Yo=.25,Qa=(e,t)=>{let A=null,o=1,r=!1,a=0,n=!1,l=0;const g=ql((s,B)=>{const C=e.terrain;if(!C||!A)return 0;const c=new zA.MercatorCoordinate(A.x+s*o,A.y+B*o,0).toLngLat();return C.getElevationForLngLatZoom(c,a)}),f=s=>{const B=A,C=zA.MercatorCoordinate.fromLngLat(s,0);return[(C.x-B.x)/o,(C.y-B.y)/o]},Q=()=>{g.invalidate(),t()},d=s=>{!r||!s.tile||s.sourceId===e.getTerrain()?.source&&(n=!0)};return e.on("terrain",Q),e.on("sourcedata",d),{anchorAt:s=>{A||(A=zA.MercatorCoordinate.fromLngLat(s,0),o=A.meterInMercatorCoordinateUnits())},hasAnchor:()=>A!==null,metresOf:f,heightAt:(s,B)=>r?g.at(s,B):0,cover:(s,B)=>{const C=e.terrain;if(r=!!C,!C||!A)return;a=Math.min(Math.floor(e.getZoom()),C.tileManager.maxzoom);const c=e.getBounds(),i=[f(c.getNorthWest()),f(c.getNorthEast()),f(c.getSouthEast()),f(c.getSouthWest())],p=Math.min(...i.map(v=>v[0])),I=Math.max(...i.map(v=>v[0])),h=Math.min(...i.map(v=>v[1])),E=Math.max(...i.map(v=>v[1])),w=(I-p)*Yo,S=(E-h)*Yo;g.cover({minX:Math.max(p-w,s.minX),maxX:Math.min(I+w,s.maxX),minY:Math.max(h-S,s.minY),maxY:Math.min(E+S,s.maxY)},Math.max(un,gn*B))},refresh:s=>{n&&s-l>=ln&&(n=!1,l=s,g.invalidate())},composeMatrix:(s,B)=>{const C=A,c=o,i=B;for(let p=0;p<4;p++)s[p]=i[p]*c,s[4+p]=i[4+p]*c,s[8+p]=i[8+p]*c,s[12+p]=i[p]*C.x+i[4+p]*C.y+i[12+p]},destroy:()=>{e.off("terrain",Q),e.off("sourcedata",d)}}}})))()}var cn,Fc,ya,ba,Sa,cA,fn,Fa;function Da(){return(Da=Z((()=>{cn=.03,Fc=240,ya=1e6,ba=e=>Math.min(240,Math.log(cn)/Math.log(e)),Sa=e=>typeof WebGL2RenderingContext<"u"&&e.getCanvas().getContext("webgl2")instanceof WebGL2RenderingContext,cA=e=>{const t=document.createElement("canvas");t.width=1,t.height=1;const A=t.getContext("2d",{willReadFrequently:!0});if(!A)return[1,1,1,1];A.fillStyle=e,A.fillRect(0,0,1,1);const[o,r,a,n]=A.getImageData(0,0,1,1).data;return[o/255,r/255,a/255,n/255]},fn=(e,t)=>{const A=e.getLayer(t);return A?A.type==="fill-extrusion"?!0:A.type!=="custom"?!1:A.implementation?.renderingMode!=="2d":!1},Fa=(e,t)=>{if(e.style)try{if(!e.getLayer(t.id)){e.addLayer(t);return}const A=e.getLayersOrder();A.slice(A.indexOf(t.id)+1).some(o=>fn(e,o))&&e.moveLayer(t.id)}catch(A){console.warn("[FLOW FIELD] placing the particle layer failed",A)}}})))()}var Dc,Rc,xt,Jo,hn,dn,Ra;function Ma(){return(Ma=Z((()=>{Dc=8,Rc=4,xt=32,Jo="[FLOW FIELD]",hn=`#version 300 es
precision highp float;
layout(location = 0) in vec3 a_from;
layout(location = 1) in vec3 a_to;
layout(location = 2) in float a_birth;
layout(location = 3) in float a_shade;
uniform mat4 u_matrix;
uniform vec2 u_viewport;
uniform float u_halfWidth;
uniform float u_now;
uniform float u_logFade;
uniform float u_lift;
uniform vec4 u_color;
uniform vec4 u_ramp[4];
uniform int u_rampCount;
out float v_across;
out float v_alpha;
out vec4 v_color;
void main() {
  // one colour for every stroke, or the stroke's place on the ramp; either
  // way the alpha of u_color is the layer's and applies to all of them
  v_color = u_color;
  if (u_rampCount > 1) {
    float p = clamp(a_shade, 0.0, 1.0) * float(u_rampCount - 1);
    int i = min(int(p), u_rampCount - 2);
    vec4 c = mix(u_ramp[i], u_ramp[i + 1], p - float(i));
    v_color = vec4(c.rgb, c.a * u_color.a);
  }
  // the segments hold the ground; how far above it they are drawn is the
  // frame's to say, so a change of that height moves every stroke at once
  vec3 lift = vec3(0.0, 0.0, u_lift);
  vec4 c0 = u_matrix * vec4(a_from + lift, 1.0);
  vec4 c1 = u_matrix * vec4(a_to + lift, 1.0);
  // a segment is one frame of motion; one that reaches behind the camera is
  // dropped whole rather than clipped
  if (c0.w <= 0.0 || c1.w <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    v_across = 0.0;
    v_alpha = 0.0;
    v_color = vec4(0.0);
    return;
  }
  vec2 halfViewport = u_viewport * 0.5;
  vec2 s0 = c0.xy / c0.w * halfViewport;
  vec2 s1 = c1.xy / c1.w * halfViewport;
  vec2 d = s1 - s0;
  float len = length(d);
  vec2 dir = len > 1e-4 ? d / len : vec2(1.0, 0.0);
  // shorter than a pixel: stretch to one so it cannot fall between the pixel
  // centres, and dim by the same share, which is the coverage a canvas
  // stroke of that length has
  float grow = max(1.0 - len, 0.0) * 0.5;
  float ink = min(len, 1.0);
  bool atEnd = (gl_VertexID & 1) == 1;
  float side = (gl_VertexID & 2) == 0 ? -1.0 : 1.0;
  float reach = u_halfWidth + 0.5;
  vec2 normal = vec2(-dir.y, dir.x);
  vec2 s = (atEnd ? s1 + dir * grow : s0 - dir * grow) + normal * side * reach;
  vec4 c = atEnd ? c1 : c0;
  gl_Position = vec4(s / halfViewport * c.w, c.z, c.w);
  v_across = side * reach;
  v_alpha = exp(u_logFade * max(u_now - a_birth, 0.0)) * ink;
}`,dn=`#version 300 es
precision highp float;
uniform float u_halfWidth;
in float v_across;
in float v_alpha;
in vec4 v_color;
out vec4 o_color;
void main() {
  float edge = clamp(u_halfWidth + 0.5 - abs(v_across), 0.0, 1.0);
  float a = v_color.a * v_alpha * edge;
  o_color = vec4(v_color.rgb * a, a);
}`,Ra=()=>{let e=null,t=null,A=null,o=null,r=!1;const a={};let n=0,l=0,g=0,f=[],Q=0;const d=()=>{l=0,g=0,f=[],Q=0},s=()=>{const i=f[Q];Q+=1,l=(l+i.count)%n,g-=i.count,Q>256&&Q*2>f.length&&(f=f.slice(Q),Q=0)},B=(i,p,I)=>{const h=i.createShader(p);return h?(i.shaderSource(h,I),i.compileShader(h),i.getShaderParameter(h,i.COMPILE_STATUS)?h:(console.warn(Jo,i.getShaderInfoLog(h)),i.deleteShader(h),null)):null},C=i=>{if(r)return!1;if(e!==i&&(e=i,t=null,A=null,o=null,n=0,d()),t&&A&&o)return!0;const p=B(i,i.VERTEX_SHADER,hn),I=B(i,i.FRAGMENT_SHADER,dn),h=i.createProgram();if(!p||!I||!h)return r=!0,!1;if(i.attachShader(h,p),i.attachShader(h,I),i.linkProgram(h),i.deleteShader(p),i.deleteShader(I),!i.getProgramParameter(h,i.LINK_STATUS))return console.warn(Jo,i.getProgramInfoLog(h)),i.deleteProgram(h),r=!0,!1;t=h;for(const E of["u_matrix","u_viewport","u_halfWidth","u_now","u_logFade","u_lift","u_color","u_ramp","u_rampCount"])a[E]=i.getUniformLocation(h,E);if(A=i.createVertexArray(),o=i.createBuffer(),!A||!o)return r=!0,!1;i.bindVertexArray(A);for(let E=0;E<4;E++)i.enableVertexAttribArray(E),i.vertexAttribDivisor(E,1);return i.bindVertexArray(null),!0},c=(i,p)=>{const I=p*xt;i.vertexAttribPointer(0,3,i.FLOAT,!1,xt,I),i.vertexAttribPointer(1,3,i.FLOAT,!1,xt,I+12),i.vertexAttribPointer(2,1,i.FLOAT,!1,xt,I+24),i.vertexAttribPointer(3,1,i.FLOAT,!1,xt,I+28)};return{reserve:(i,p)=>{if(!C(i)||!o)return;const I=Math.max(1,Math.ceil(p));n>=I&&n<=I*4||(i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,I*xt,i.DYNAMIC_DRAW),i.bindBuffer(i.ARRAY_BUFFER,null),n=I,d())},push:(i,p,I,h)=>{if(!C(i)||!o||n===0)return;const E=Math.min(I,n);if(E<=0)return;for(;g+E>n&&Q<f.length;)s();const w=(l+g)%n,S=Math.min(E,n-w);i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferSubData(i.ARRAY_BUFFER,w*xt,p,0,S*8),S<E&&i.bufferSubData(i.ARRAY_BUFFER,0,p,S*8,(E-S)*8),i.bindBuffer(i.ARRAY_BUFFER,null),g+=E,f.push({count:E,birth:h})},expire:(i,p)=>{for(;Q<f.length&&i-f[Q].birth>p;)s()},draw:(i,p)=>{if(!C(i)||!t||!A||!o||g===0)return;i.useProgram(t),i.bindVertexArray(A),i.bindBuffer(i.ARRAY_BUFFER,o),i.enable(i.BLEND),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.disable(i.CULL_FACE),i.disable(i.STENCIL_TEST),i.colorMask(!0,!0,!0,!0),p.depthTest?(i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL)):i.disable(i.DEPTH_TEST),i.depthMask(!1),i.uniformMatrix4fv(a.u_matrix,!1,p.matrix),i.uniform2f(a.u_viewport,i.drawingBufferWidth,i.drawingBufferHeight),i.uniform1f(a.u_halfWidth,p.halfWidthPx),i.uniform1f(a.u_now,p.now),i.uniform1f(a.u_logFade,p.logFade),i.uniform4f(a.u_color,...p.color);const I=(p.ramp??[]).slice(0,4);i.uniform1i(a.u_rampCount,I.length),I.length>1&&i.uniform4fv(a.u_ramp,I.flat());const h=Math.min(g,n-l),E=Math.max(1,Math.floor(p.levels)||1),w=()=>{for(let v=0;v<E;v++)i.uniform1f(a.u_lift,p.lift+v*p.levelSpacing),c(i,l),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,h),h<g&&(c(i,0),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,g-h))};w();const S=Math.max(0,Math.min(1,p.showThrough));if(p.depthTest&&S>0){i.depthFunc(i.GREATER);const[v,D,k,G]=p.color;i.uniform4f(a.u_color,v,D,k,G*S),w(),i.depthFunc(i.LEQUAL)}i.depthMask(!0),i.bindBuffer(i.ARRAY_BUFFER,null),i.bindVertexArray(null)},clear:d,release:()=>{e&&(t&&e.deleteProgram(t),A&&e.deleteVertexArray(A),o&&e.deleteBuffer(o)),e=null,t=null,A=null,o=null,n=0,d()}}}})))()}var mn,In,pn,fA,xa;function Qo(){return(Qo=Z((()=>{NA(),jt(),mn=40075016686e-3,In=512,pn=Math.PI/180,fA=(e,t)=>mn*Math.cos(e*pn)/(In*Math.pow(2,t)),xa=(e,t,A,o)=>{const r=Dt(e,t.lng,t.lat),a=[[r.x-A,r.z-A],[r.x+A,r.z-A],[r.x+A,r.z+A],[r.x-A,r.z+A]],n=a.map(([l,g])=>o(Hl(e,l,g)));return Wl(a,n)}})))()}var En,Cn,Bn,wn,Qn,Ko,Vo,Yl;function Jl(){return(Jl=Z((()=>{pa(),NA(),dA(),jt(),va(),Da(),Ma(),Qo(),En=16,Cn=1.3,Bn=250,wn="flow-field-particles",Qn=10,Ko=e=>e!==void 0&&Number.isFinite(e)?Math.max(1,Math.min(Qn,Math.floor(e))):1,Vo=e=>e!==void 0&&Number.isFinite(e)?Math.max(0,e):1,Yl=e=>{const{map:t,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:n=En,animateWhileMoving:l=!0,viewportBuffer:g=Cn,debounceMs:f=Bn,id:Q=wn,occlusion:d=!0,onActiveChange:s,onLoadingChange:B,onRasterLoaded:C,onError:c,fetchBuffer:i,preload:p,attach:I}=e;if(!Sa(t))return null;const h=`${Q}-scene`;let E={...TA,...e.params},w=cA(E.color),S=1,v=!0,D=!1,k=Math.max(0,e.altitudeM??0),G=Ko(e.levels),u=Vo(e.levelSpacingM),y=null,b=null,F=null,x=null,T=.9,N=30,P=1,H=!1,W=!1,q=0,K=0,V=null,z=0;const $=Ra();let m=new Float32Array(0);const ee=new Float32Array(16),R=Qa(t,()=>{t.isMoving()||ct()}),J=U=>{R.anchorAt({lng:U.origin[0],lat:U.origin[1]});const ie=U.origin[0]-U.widthM/2/U.mPerDegLon,re=U.origin[0]+U.widthM/2/U.mPerDegLon,ce=U.origin[1]+U.heightM/2/U.mPerDegLat,se=new Float64Array(U.height+1);for(let Ee=0;Ee<=U.height;Ee++){const He=ce-Ee*U.cellSizeY/U.mPerDegLat;se[Ee]=R.metresOf({lng:ie,lat:He})[1]}const Re=new Float64Array([1,0,U.widthM/2,0,1,U.heightM/2,0,0,1]),be=R.metresOf({lng:ie,lat:ce})[0];return{toCorner:Re,east0:be,eastPerMetre:(R.metresOf({lng:re,lat:ce})[0]-be)/U.widthM,south:se,cellSizeY:U.cellSizeY,rows:U.height}},te=(U,ie)=>{const re=Math.max(0,Math.min(U.rows,ie/U.cellSizeY)),ce=Math.min(U.rows-1,Math.floor(re));return U.south[ce]+(U.south[ce+1]-U.south[ce])*(re-ce)},Ae=(U,ie,re)=>R.cover({minX:ie.east0,maxX:ie.east0+U.widthM*ie.eastPerMetre,minY:ie.south[0],maxY:ie.south[ie.rows]},re),ue=(U,ie)=>{const{segments:re,segmentCount:ce}=ie,se=ce*8;m.length<se&&(m=new Float32Array(se));for(let Re=0;Re<ce;Re++){const be=Re*4,Ee=Re*8,He=U.east0+re[be]*U.eastPerMetre,je=te(U,re[be+1]),$e=U.east0+re[be+2]*U.eastPerMetre,Ge=te(U,re[be+3]);m[Ee]=He,m[Ee+1]=je,m[Ee+2]=R.heightAt(He,je),m[Ee+3]=$e,m[Ee+4]=Ge,m[Ee+5]=R.heightAt($e,Ge),m[Ee+6]=K,m[Ee+7]=0}return ce},de=(U,ie,re=0)=>{if(D||!H||!F||!x||!b||!(U instanceof WebGL2RenderingContext))return;const ce=performance.now();if(R.refresh(ce),$.reserve(U,z),!W){const se=q===0?1:Math.min(ce-q,100)/16.666666666666668;q=ce,K+=se,V=wa(F,x,se);const Re=ue(b,F);$.push(U,m,Re,K)}$.expire(K,N),R.composeMatrix(ee,ie),$.draw(U,{matrix:ee,halfWidthPx:P*(window.devicePixelRatio||1)/2,now:K,logFade:Math.log(T),color:[w[0],w[1],w[2],w[3]*S],depthTest:d,showThrough:re,lift:k,levels:G,levelSpacing:u}),W||t.triggerRepaint()},fe={id:h,type:"custom",renderingMode:"3d",render:(U,ie)=>de(U,ie.defaultProjectionData.mainMatrix),onRemove:()=>$.release()},he=()=>{D||I||Fa(t,fe)},ge=I?I((U,ie)=>de(U,t.transform.getProjectionDataForCustomLayer(!0).mainMatrix,ie)):null,ke=()=>{H=!1,W=!1,$.clear(),D||t.triggerRepaint()},rt=()=>{!H||W||(W=!0,$.clear(),t.triggerRepaint())},Xe=()=>{!H||!W||(W=!1,q=0,t.triggerRepaint())},at=U=>{if(D||!v||!y||!At.isActive()||!At.isCovered())return!1;const ie=t.getContainer(),re=ie.clientWidth,ce=ie.clientHeight;if(re===0||ce===0)return!1;const se=y,Re=t.getCenter(),be=t.getZoom(),Ee=fA(Re.lat,be),He=re*Ee*ce*Ee,je=wo(E.profile,be,E),$e=Math.min(Xt,Math.round(Math.sqrt(He)*je.pathFactor)),Ge=J(se);if(!Ge)return!1;const ut=xa(se,Re,re*Ee/4,Y=>{const ae=t.project(Y);return[ae.x,ae.y]});if(!ut)return!1;const Te=new Float32Array(2),dt=Dt(se,Re.lng,Re.lat),mt=Math.sign(wt(ut,dt.x,dt.z,Te,0)),Rt=(Y,ae)=>wt(ut,Y,ae,Te,0)*mt>0&&Te[0]>=0&&Te[0]<=re&&Te[1]>=0&&Te[1]<=ce,vt=t.getBounds(),Mt=Dt(se,vt.getWest(),vt.getNorth()),Nt=Dt(se,vt.getEast(),vt.getSouth()),M=Ea(se,{x0:(Mt.x+se.widthM/2)/se.cellSizeX,x1:(Nt.x+se.widthM/2)/se.cellSizeX,z0:(Mt.z+se.heightM/2)/se.cellSizeY,z1:(Nt.z+se.heightM/2)/se.cellSizeY},Rt);if(b=Ge,x={raster:se,validCells:M,toScreen:Ge.toCorner,metresPerFrameMps:je.speed/60*Ee,maxAge:je.maxAge,screenWidth:se.widthM,screenHeight:se.heightM},T=Math.max(.01,Math.min(.999,je.fade)),N=ba(T),P=je.width,U||!F)F=po($e),UA(F,x,0);else{if(F.count!==$e){const Y=Math.min(F.count,$e);F=Ca(F,$e),UA(F,x,Y)}GA(F,Ge.toCorner)}return z=Math.min(ya,F.count*Math.ceil(N)*2),Ae(se,Ge,Ee),!0},Ue=()=>{ke(),at(!0)&&(K=0,q=0,H=!0,he(),t.triggerRepaint())},ct=()=>{H?(at(!1)&&Xe(),t.triggerRepaint()):Ue()},At=Ia({map:t,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:n,viewportBuffer:g,debounceMs:f,onRaster:U=>{if(D)return;const ie=y;if(y=U,C?.({width:U.width,height:U.height,coverage:ma(U)}),F&&ie){Ba(F,ie,U);const re=J(U);re&&x&&(b=re,x={...x,raster:U,validCells:new Int32Array(0),toScreen:re.toCorner,screenWidth:U.widthM,screenHeight:U.heightM},GA(F,re.toCorner))}t.isMoving()||ct()},onActiveChange:U=>{s?.(U),U||ke()},onLoadingChange:B,onError:c,fetchBuffer:i,preload:p}),et=()=>{l||rt()},ht=()=>ct(),X=()=>ct(),me=()=>{H&&he()};return t.on("movestart",et),t.on("moveend",ht),t.on("resize",X),t.on("styledata",me),Ue(),{setVisible:U=>{v=U,U?Ue():ke()},setOpacity:U=>{S=Math.max(0,Math.min(1,U)),t.triggerRepaint()},setParams:U=>{E={...E,...U},w=cA(E.color),H&&Ue()},setAltitudeM:U=>{Number.isFinite(U)&&(k=Math.max(0,U),t.triggerRepaint())},setLevels:(U,ie)=>{G=Ko(U),u=Vo(ie),t.triggerRepaint()},isActive:()=>At.isActive(),getStats:()=>V,destroy:()=>{ke(),D=!0,ge?.(),At.destroy(),t.off("movestart",et),t.off("moveend",ht),t.off("resize",X),t.off("styledata",me),R.destroy(),t.style&&t.getLayer(h)&&t.removeLayer(h),$.release(),t.triggerRepaint()}}}})))()}var Mc,Kl,Vl,Xl;function jl(){return(jl=Z((()=>{Mc=48,Kl=(e=48)=>{const t=e,A=(4*t*2+t*t*2)*3,o=(4*t*2+4)*2;return{triangles:new Float32Array(A*3),triangleVertices:A,lines:new Float32Array(o*3),lineVertices:o,east:new Float64Array((t+1)*(t+1)),south:new Float64Array((t+1)*(t+1)),foot:new Float64Array((t+1)*(t+1))}},Vl=(e,t,A,o,r,a,n=48)=>{const l=n,{triangles:g,lines:f,east:Q,south:d,foot:s}=e,B=(l+1)*(l+1);for(let h=0;h<=l;h++)for(let E=0;E<=l;E++){const w=h*(l+1)+E,[S,v]=r(E/l*t,h/l*A);Q[w]=S,d[w]=v,s[w]=a(S,v)}let C=0;const c=(h,E)=>{g[C]=Q[h],g[C+1]=d[h],g[C+2]=s[h]+(E?o:0),C+=3};let i=0;const p=(h,E)=>{f[i]=Q[h],f[i+1]=d[h],f[i+2]=s[h]+(E?o:0),i+=3},I=[];for(let h=0;h<l;h++)I.push(h);for(let h=0;h<l;h++)I.push(h*(l+1)+l);for(let h=l;h>0;h--)I.push(l*(l+1)+h);for(let h=l;h>0;h--)I.push(h*(l+1));for(let h=0;h<I.length;h++){const E=I[h],w=I[(h+1)%I.length];c(E,!1),c(w,!1),c(w,!0),c(E,!1),c(w,!0),c(E,!0),p(E,!1),p(w,!1),p(E,!0),p(w,!0)}for(const h of[0,l,B-1,l*(l+1)])p(h,!1),p(h,!0);for(let h=0;h<l;h++)for(let E=0;E<l;E++){const w=h*(l+1)+E;c(w,!0),c(w+1,!0),c(w+l+2,!0),c(w,!0),c(w+l+2,!0),c(w+l+1,!0)}},Xl=(e,t,A,o)=>{const{triangles:r,triangleVertices:a}=e,n=t,l=[0,0,0],g=[0,0,0];for(let f=0;f<a;f+=3){let Q=!1;for(let C=0;C<3;C++){const c=(f+C)*3,i=r[c],p=r[c+1],I=r[c+2],h=n[3]*i+n[7]*p+n[11]*I+n[15];if(h<=0){Q=!0;break}l[C]=(n[0]*i+n[4]*p+n[8]*I+n[12])/h,g[C]=(n[1]*i+n[5]*p+n[9]*I+n[13])/h}if(Q)continue;const d=(l[1]-l[0])*(o-g[0])-(g[1]-g[0])*(A-l[0]),s=(l[2]-l[1])*(o-g[1])-(g[2]-g[1])*(A-l[1]),B=(l[0]-l[2])*(o-g[2])-(g[0]-g[2])*(A-l[2]);if(d>=0&&s>=0&&B>=0||d<=0&&s<=0&&B<=0)return!0}return!1}})))()}var Xo,vn,yn,bn,$l;function Zl(){return(Zl=Z((()=>{Xo="[FLOW FIELD]",vn=[[0,0],[1,0],[0,1],[1,1]],yn=`#version 300 es
uniform mat4 u_matrix;
uniform vec2 u_viewport;
uniform vec2 u_offsetPx;
in vec3 a_position;
void main() {
  gl_Position = u_matrix * vec4(a_position, 1.0);
  gl_Position.xy += u_offsetPx * 2.0 / u_viewport * gl_Position.w;
}
`,bn=`#version 300 es
precision mediump float;
uniform vec4 u_color;
out vec4 fragColor;
void main() {
  fragColor = vec4(u_color.rgb * u_color.a, u_color.a);
}
`,$l=()=>{let e=null,t=null,A=null,o=null,r=0,a=null,n=null,l=null,g=null,f=!1;const Q=(s,B,C)=>{const c=s.createShader(B);return c?(s.shaderSource(c,C),s.compileShader(c),s.getShaderParameter(c,s.COMPILE_STATUS)?c:(console.warn(Xo,s.getShaderInfoLog(c)),s.deleteShader(c),null)):null},d=s=>{if(f)return!1;if(e!==s&&(e=s,t=null,A=null,o=null,r=0),t&&A&&o)return!0;const B=Q(s,s.VERTEX_SHADER,yn),C=Q(s,s.FRAGMENT_SHADER,bn),c=s.createProgram();if(!B||!C||!c)return f=!0,!1;if(s.attachShader(c,B),s.attachShader(c,C),s.linkProgram(c),s.deleteShader(B),s.deleteShader(C),!s.getProgramParameter(c,s.LINK_STATUS))return console.warn(Xo,s.getProgramInfoLog(c)),s.deleteProgram(c),f=!0,!1;if(t=c,a=s.getUniformLocation(c,"u_matrix"),n=s.getUniformLocation(c,"u_color"),l=s.getUniformLocation(c,"u_viewport"),g=s.getUniformLocation(c,"u_offsetPx"),A=s.createVertexArray(),o=s.createBuffer(),!A||!o)return f=!0,!1;s.bindVertexArray(A),s.bindBuffer(s.ARRAY_BUFFER,o);const i=s.getAttribLocation(c,"a_position");return s.enableVertexAttribArray(i),s.vertexAttribPointer(i,3,s.FLOAT,!1,0,0),s.bindVertexArray(null),s.bindBuffer(s.ARRAY_BUFFER,null),!0};return{draw:(s,B)=>{if(!d(s)||!t||!A||!o)return;const{triangles:C,triangleVertices:c,lines:i,lineVertices:p}=B.geometry;s.useProgram(t),s.bindVertexArray(A),s.bindBuffer(s.ARRAY_BUFFER,o);const I=C.byteLength+i.byteLength;r<I&&(s.bufferData(s.ARRAY_BUFFER,I,s.DYNAMIC_DRAW),r=I),s.bufferSubData(s.ARRAY_BUFFER,0,C),s.bufferSubData(s.ARRAY_BUFFER,C.byteLength,i),s.enable(s.BLEND),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.disable(s.CULL_FACE),s.disable(s.STENCIL_TEST),s.colorMask(!0,!0,!0,!0),B.depthTest?(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL)):s.disable(s.DEPTH_TEST),s.depthMask(!1),s.uniformMatrix4fv(a,!1,B.matrix),s.uniform2f(l,s.drawingBufferWidth,s.drawingBufferHeight);const[h,E,w]=B.rgb;s.uniform2f(g,0,0),s.uniform4f(n,h,E,w,B.faceAlpha),s.drawArrays(s.TRIANGLES,0,c);const[S,v,D]=B.edgeRgb??B.rgb;s.uniform4f(n,S,v,D,B.edgeAlpha);for(const[k,G]of vn)s.uniform2f(g,k,G),s.drawArrays(s.LINES,c,p);s.depthMask(!0),s.bindBuffer(s.ARRAY_BUFFER,null),s.bindVertexArray(null)},release:()=>{e&&(t&&e.deleteProgram(t),A&&e.deleteVertexArray(A),o&&e.deleteBuffer(o)),e=null,t=null,A=null,o=null,r=0}}}})))()}var Sn,YA,jo,JA,KA,BA,$o,eu,Eo,tu,Au,wA,Fn,ou;function ka(){return(ka=Z((()=>{Sn="CFV1",YA=8,jo=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),JA=(e,t)=>{if(typeof e!="number"||!Number.isInteger(e)||e<=0)throw new Error(`flow volume: "${t}" is not a positive integer`);return e},KA=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e)||e<=0)throw new Error(`flow volume: "${t}" is not a positive number`);return e},BA=(e,t)=>{if(!Array.isArray(e)||e.length!==2||!e.every(A=>typeof A=="number"&&Number.isFinite(A)))throw new Error(`flow volume: corner "${t}" is not a lon/lat pair`);return[e[0],e[1]]},$o=e=>{if(e.byteLength<YA)throw new Error("flow volume: the file is too short");const t=new DataView(e),A=String.fromCharCode(t.getUint8(0),t.getUint8(1),t.getUint8(2),t.getUint8(3));if(A!==Sn)throw new Error(`flow volume: the file starts with "${A}"`);const o=t.getUint32(4,!0),r=YA+o;if(r>e.byteLength||r%2!==0)throw new Error("flow volume: the header length is wrong");const a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,YA,o)));if(!jo(a)||a.format!=="carma-flow-volume")throw new Error("flow volume: the header names another format");if(a.version!==1)throw new Error(`flow volume: version ${String(a.version)}`);const n=JA(a.nx,"nx"),l=JA(a.ny,"ny"),g=JA(a.nz,"nz"),f=KA(a.cellSizeM,"cellSizeM"),Q=KA(a.levelHeightM,"levelHeightM"),d=KA(a.stepMps,"stepMps");if(typeof a.fill!="number")throw new Error('flow volume: "fill" is missing');if(!jo(a.corners))throw new Error('flow volume: "corners" is missing');const s=n*l*g;if(r+s*3*2!==e.byteLength)throw new Error(`flow volume: ${String(e.byteLength-r)} bytes of data for ${String(s)} cells`);return{nx:n,ny:l,nz:g,cellSizeM:f,levelHeightM:Q,widthM:n*f,heightM:l*f,topM:g*Q,stepMps:d,fill:a.fill,u:new Int16Array(e,r,s),v:new Int16Array(e,r+s*2,s),rise:new Int16Array(e,r+s*4,s),corners:{sw:BA(a.corners.sw,"sw"),se:BA(a.corners.se,"se"),nw:BA(a.corners.nw,"nw"),ne:BA(a.corners.ne,"ne")}}},eu=async(e,t,A)=>{if(t)return $o(await t(e,A));const o=await fetch(e,{signal:A});if(!o.ok)throw new Error(`flow volume: ${String(o.status)} for ${e}`);return $o(await o.arrayBuffer())},Eo=(e,t,A,o)=>{if(!(t>=0&&t<e.widthM)||!(A>=0&&A<e.heightM)||!(o>=0&&o<e.topM))return!1;const r=Math.floor(t/e.cellSizeM),a=Math.floor(A/e.cellSizeM),n=Math.floor(o/e.levelHeightM);return e.u[(n*e.ny+a)*e.nx+r]!==e.fill},tu=(e,t,A,o,r)=>{if(!Eo(e,t,A,o))return!1;const{nx:a,ny:n,nz:l,u:g,v:f,rise:Q,fill:d}=e,s=t/e.cellSizeM-.5,B=A/e.cellSizeM-.5,C=o/e.levelHeightM-.5,c=Math.floor(s),i=Math.floor(B),p=Math.floor(C),I=s-c,h=B-i,E=C-p;let w=0,S=0,v=0;for(let D=0;D<2;D++){const k=p+D;if(k<0)continue;const G=p<0?2*E-1:D===0?1-E:E,u=Math.min(k,l-1)*n;for(let y=0;y<2;y++){const b=y===0?1-h:h,F=(u+Math.max(0,Math.min(n-1,i+y)))*a;for(let x=0;x<2;x++){const T=F+Math.max(0,Math.min(a-1,c+x)),N=g[T];if(N===d)continue;const P=(x===0?1-I:I)*b*G;w+=N*P,S+=f[T]*P,v+=Q[T]*P}}}return r[0]=w*e.stepMps,r[1]=S*e.stepMps,r[2]=v*e.stepMps,!0},Au=e=>{let t=0;for(let A=0;A<e.u.length;A++)e.u[A]!==e.fill&&(t+=1);return e.u.length>0?t/e.u.length:0},wA=1024,Fn=.98,ou=e=>{const{u:t,v:A,rise:o,fill:r,stepMps:a}=e;let n=0;for(let s=0;s<t.length;s++){if(t[s]===r)continue;const B=Math.hypot(t[s],A[s],o[s]);B>n&&(n=B)}if(n===0)return{maxMps:0,typicalMps:0};const l=new Uint32Array(wA);let g=0;for(let s=0;s<t.length;s++){if(t[s]===r)continue;const B=Math.hypot(t[s],A[s],o[s]);l[Math.min(1023,Math.floor(B/n*wA))]+=1,g+=1}const f=g*Fn;let Q=0,d=0;for(;d<wA&&(Q+=l[d],!(Q>=f));d++);return{maxMps:n*a,typicalMps:(d+1)/wA*n*a}}})))()}var xc,Co,Dn,tA,Jr,Zo,Kr,ru,kt,au;function nu(){return(nu=Z((()=>{ka(),dA(),xc=7,Co=.1,Dn=4,tA=1/0,Jr=e=>{const t=Math.max(0,Math.min(Math.round(e),Xt));return{count:t,x:new Float32Array(t),y:new Float32Array(t),h:new Float32Array(t),age:new Float32Array(t).fill(tA),strokes:new Float32Array(t*7),strokeCount:0}},Zo=(e,t,A,o)=>{const{volume:r,birthColumns:a}=t;if(a.length===0)return!1;const n=a[Math.random()*a.length|0],l=(n%r.nx+Math.random())*r.cellSizeM,g=((n/r.nx|0)+Math.random())*r.cellSizeM;for(let f=0;f<Dn;f++){const Q=t.floorM+Math.random()*(t.ceilingM-t.floorM);if(Eo(r,l,g,Q))return e.x[A]=l,e.y[A]=g,e.h[A]=Q,e.age[A]=o?Math.random()*t.maxAge:0,!0}return!1},Kr=(e,t,A)=>{for(let o=Math.max(0,A);o<e.count;o++)Zo(e,t,o,!0)||(e.age[o]=tA)},ru=(e,t)=>{const A=Jr(t),o=Math.min(e.count,A.count);return A.x.set(e.x.subarray(0,o)),A.y.set(e.y.subarray(0,o)),A.h.set(e.h.subarray(0,o)),A.age.set(e.age.subarray(0,o)),A},kt=new Float32Array(3),au=(e,t,A)=>{const{volume:o,maxAge:r}=t,{x:a,y:n,h:l,age:g,strokes:f}=e,Q=t.metresPerFrameMps*A;let d=0,s=0,B=0;for(let C=0;C<e.count;C++){if(g[C]>=r&&!Zo(e,t,C,!1)){g[C]=tA;continue}if(!tu(o,a[C],n[C],l[C],kt)){g[C]=tA;continue}const c=a[C]+kt[0]*Q,i=n[C]+kt[1]*Q,p=Math.max(Co,l[C]+kt[2]*Q);if(p<t.floorM||p>=t.ceilingM||!Eo(o,c,i,p)){g[C]=tA;continue}const I=d*7;f[I]=a[C],f[I+1]=n[C],f[I+2]=l[C],f[I+3]=c,f[I+4]=i,f[I+5]=p;const h=Math.hypot(kt[0],kt[1],kt[2]);f[I+6]=h,d+=1,a[C]=c,n[C]=i,l[C]=p,g[C]+=A,s+=h,h>B&&(B=h)}return e.strokeCount=d,{count:d,meanSpeed:d>0?s/d:0,maxSpeed:B}}})))()}var Rn,Mn,xn,er,kn,_n,Ln,Tn,Un,Gn,Pn,iu;function su(){return(su=Z((()=>{jl(),Zl(),ka(),dA(),va(),Da(),Ma(),Qo(),nu(),Rn=16,Mn="flow-field-particles",xn=60,er=[.22,.25,.3],kn={face:.03,edge:.25},_n={face:.12,edge:.8},Ln=[.086,.467,1],Tn=.95,Un=10,Gn=1,Pn=[0,.25,.5,.75,1],iu=(e,t)=>{const{map:A,minZoom:o=Rn,animateWhileMoving:r=!0,id:a=Mn,occlusion:n=!0,onActiveChange:l,onLoadingChange:g,onRasterLoaded:f,onError:Q,onVolumeState:d,fetchBuffer:s,attach:B}=e;if(!Sa(A))return null;const C=`${a}-volume`;let c={...TA,...e.params},i=cA(c.color);const p=M=>M&&M.length>1?M.slice(0,4).map(cA):void 0,I=M=>M.colorBy==="speed"?p(M.speedColors):p(M.heightColors);let h=t.colorBy==="speed",E=I(t),w=t.maxSpeedMps,S=t.minHeightM,v=t.maxHeightM,D=1,k=!0,G=!1,u=!1,y=null,b={maxMps:0,typicalMps:0},F=null,x=!1,T=!1,N=!1,P=null,H=null,W=.9,q=30,K=1,V=!1,z=!1,$=0,m=0,ee=null,R=0;const J=Ra(),te=$l(),Ae=Kl();let ue=new Float32Array(0);const de=new Float32Array(16),fe=new Float32Array(16),he=new AbortController,ge=Qa(A,()=>{A.isMoving()||be()}),ke=M=>{const Y=(Be,Qe)=>Be!==void 0&&Number.isFinite(Be)?Be:Qe,ae=Math.min(Gn,M.topM-Co),le=Math.max(Co,Math.min(Y(S,0),M.topM-ae));return[le,Math.min(M.topM,Math.max(Y(v,M.topM),le+ae))]},rt=M=>{const{sw:Y,se:ae,nw:le,ne:Be}=M.corners;ge.anchorAt({lng:(Y[0]+ae[0]+le[0]+Be[0])/4,lat:(Y[1]+ae[1]+le[1]+Be[1])/4});const Qe=Ce=>ge.metresOf({lng:Ce[0],lat:Ce[1]}),ve=Qe(Y),Me=Qe(ae),we=Qe(le),De=Qe(Be),_=(Me[0]-ve[0]+(De[0]-we[0]))/2/M.widthM,L=(Me[1]-ve[1]+(De[1]-we[1]))/2/M.widthM,O=(we[0]-ve[0]+(De[0]-Me[0]))/2/M.heightM,j=(we[1]-ve[1]+(De[1]-Me[1]))/2/M.heightM,ne=[ve[0],Me[0],we[0],De[0]],Ie=[ve[1],Me[1],we[1],De[1]];return{e0:(ne[0]+ne[1]+ne[2]+ne[3])/4-(_*M.widthM+O*M.heightM)/2,ex:_,ey:O,s0:(Ie[0]+Ie[1]+Ie[2]+Ie[3])/4-(L*M.widthM+j*M.heightM)/2,sx:L,sy:j,box:{minX:Math.min(...ne),maxX:Math.max(...ne),minY:Math.min(...Ie),maxY:Math.max(...Ie)}}},Xe=(M,Y)=>{const[ae,le]=ge.metresOf(Y),Be=ae-M.e0,Qe=le-M.s0,ve=M.ex*M.sy-M.ey*M.sx;return[(Be*M.sy-M.ey*Qe)/ve,(M.ex*Qe-M.sx*Be)/ve]},at=M=>ge.composeMatrix(M,A.transform.getProjectionDataForCustomLayer(!0).mainMatrix),Ue=(M,Y,ae,le)=>{const Be=A.getBounds(),Qe=[Xe(Y,Be.getNorthWest()),Xe(Y,Be.getNorthEast()),Xe(Y,Be.getSouthEast()),Xe(Y,Be.getSouthWest())],ve=M.cellSizeM,Me=(oe,Se)=>Math.max(0,Math.min(Se,oe)),we=Me(Math.floor(Math.min(...Qe.map(oe=>oe[0]))/ve),M.nx),De=Me(Math.ceil(Math.max(...Qe.map(oe=>oe[0]))/ve),M.nx),_=Me(Math.floor(Math.min(...Qe.map(oe=>oe[1]))/ve),M.ny),L=Me(Math.ceil(Math.max(...Qe.map(oe=>oe[1]))/ve),M.ny);at(fe);const O=fe,j=A.getCenter(),[ne,Ie]=ge.metresOf(j),Ce=ge.heightAt(ne,Ie),_e=(oe,Se,We)=>{const Ze=O[3]*oe+O[7]*Se+O[11]*We+O[15];if(Ze<=0)return!1;const It=O[0]*oe+O[4]*Se+O[8]*We+O[12],gt=O[1]*oe+O[5]*Se+O[9]*We+O[13];return Math.abs(It)<=Ze&&Math.abs(gt)<=Ze},xe=[];for(let oe=_;oe<L;oe++){const Se=(oe+.5)*ve;for(let We=we;We<De;We++){const Ze=(We+.5)*ve,It=Y.e0+Y.ex*Ze+Y.ey*Se,gt=Y.s0+Y.sx*Ze+Y.sy*Se;Pn.some(Fe=>_e(It,gt,Ce+ae+Fe*(le-ae)))&&xe.push(oe*M.nx+We)}}return Int32Array.from(xe)},ct=(M,Y)=>Vl(Ae,M.widthM,M.heightM,M.topM,(ae,le)=>[Y.e0+Y.ex*ae+Y.ey*le,Y.s0+Y.sx*ae+Y.sy*le],ge.heightAt),ft=()=>{const M=w;return M!==void 0&&Number.isFinite(M)&&M>0?M:b.typicalMps>0?b.typicalMps:1},At=(M,Y,ae)=>{const{strokes:le,strokeCount:Be}=ae,Qe=Be*8,ve=1/ft();ue.length<Qe&&(ue=new Float32Array(Qe));for(let Me=0;Me<Be;Me++){const we=Me*7,De=Me*8,_=Y.e0+Y.ex*le[we]+Y.ey*le[we+1],L=Y.s0+Y.sx*le[we]+Y.sy*le[we+1],O=Y.e0+Y.ex*le[we+3]+Y.ey*le[we+4],j=Y.s0+Y.sx*le[we+3]+Y.sy*le[we+4];ue[De]=_,ue[De+1]=L,ue[De+2]=ge.heightAt(_,L)+le[we+2],ue[De+3]=O,ue[De+4]=j,ue[De+5]=ge.heightAt(O,j)+le[we+5],ue[De+6]=m,ue[De+7]=h?le[we+6]*ve:(le[we+2]+le[we+5])/2/M.topM}return Be},et=(M,Y,ae=0)=>{if(u||!k||!F||!y||!(M instanceof WebGL2RenderingContext))return;const le=performance.now();ge.refresh(le),ge.composeMatrix(de,Y),ct(y,F);const Be=V?kn:_n;if(te.draw(M,{matrix:de,geometry:Ae,rgb:er,edgeRgb:G?Ln:er,faceAlpha:Be.face*D,edgeAlpha:(G?Tn:Be.edge)*D,depthTest:n}),!(!V||!P||!H)){if(J.reserve(M,R),!z){const Qe=$===0?1:Math.min(le-$,100)/16.666666666666668;$=le,m+=Qe,ee=au(P,H,Qe);const ve=At(y,F,P);J.push(M,ue,ve,m)}J.expire(m,q),J.draw(M,{matrix:de,halfWidthPx:K*(window.devicePixelRatio||1)/2,now:m,logFade:Math.log(W),color:[i[0],i[1],i[2],i[3]*D],ramp:E,depthTest:n,showThrough:ae,lift:0,levels:1,levelSpacing:0}),z||A.triggerRepaint()}},ht={id:C,type:"custom",renderingMode:"3d",render:(M,Y)=>et(M,Y.defaultProjectionData.mainMatrix),onRemove:()=>{J.release(),te.release()}},X=()=>{u||B||Fa(A,ht)},me=B?B((M,Y)=>et(M,A.transform.getProjectionDataForCustomLayer(!0).mainMatrix,Y)):null,U=()=>{V=!1,z=!1,J.clear(),u||A.triggerRepaint()},ie=()=>{!V||z||(z=!0,J.clear(),A.triggerRepaint())},re=()=>{!V||!z||(z=!1,$=0,A.triggerRepaint())},ce=M=>{if(u||!k||!N||!y||!F)return!1;const Y=A.getContainer(),ae=Y.clientWidth,le=Y.clientHeight;if(ae===0||le===0)return!1;const Be=y,Qe=A.getZoom(),ve=fA(A.getCenter().lat,Qe),Me=ae*ve*le*ve,we=wo(c.profile,Qe,c),[De,_]=ke(Be),L=Math.round(Math.sqrt(Me)*we.pathFactor*((_-De)/Un)),O=Math.min(Xt,L);if(d?.({topM:Be.topM,particles:O,wantedParticles:L,maxParticles:Xt,maxSpeedMps:b.maxMps,typicalSpeedMps:b.typicalMps}),ge.cover(F.box,ve),H={volume:Be,birthColumns:Ue(Be,F,De,_),floorM:De,ceilingM:_,metresPerFrameMps:we.speed/60*ve,maxAge:we.maxAge},W=Math.max(.01,Math.min(.999,we.fade)),q=ba(W),K=we.width,M||!P)P=Jr(O),Kr(P,H,0);else if(P.count!==O){const j=Math.min(P.count,O);P=ru(P,O),Kr(P,H,j)}return R=Math.min(ya,P.count*Math.ceil(q)*2),!0},se=()=>{U(),ce(!0)&&(m=0,$=0,V=!0,X(),A.triggerRepaint())},Re=()=>{x||y||T||(x=!0,g?.(!0),eu(t.url,s,he.signal).then(M=>{u||(y=M,b=ou(M),F=rt(M),x=!1,g?.(!1),f?.({width:M.nx,height:M.ny,coverage:Au(M)}),A.isMoving()||be())}).catch(M=>{u||(T=!0,x=!1,g?.(!1),Q?.(M))}))},be=()=>{if(u)return;const M=A.getZoom()>=o;if(M!==N&&(N=M,l?.(M),M||U()),!!k){if(!y||!F){Re();return}if(!N){ge.cover(F.box,fA(A.getCenter().lat,A.getZoom())),X(),A.triggerRepaint();return}V?(ce(!1)&&re(),A.triggerRepaint()):se()}},Ee=()=>!u&&k&&!!y&&!!F&&!V,He=M=>{const Y=A.getCanvas(),ae=Y.clientWidth,le=Y.clientHeight;return ae===0||le===0?!1:(at(fe),Xl(Ae,fe,M.x/ae*2-1,1-M.y/le*2))},je=M=>{if(!y||!F)return!1;const[Y,ae]=Xe(F,A.unproject([M.x,M.y]));return Y>=0&&Y<=y.widthM&&ae>=0&&ae<=y.heightM},$e=M=>!u&&k&&y&&F&&(He(M)||je(M))?{topM:y.topM,maxSpeedMps:b.maxMps,typicalSpeedMps:b.typicalMps}:null,Ge=()=>{if(u||!k||!y)return;const{sw:M,se:Y,nw:ae,ne:le}=y.corners,Be=[M[0],Y[0],ae[0],le[0]],Qe=[M[1],Y[1],ae[1],le[1]];A.fitBounds([[Math.min(...Be),Math.min(...Qe)],[Math.max(...Be),Math.max(...Qe)]],{padding:xn,bearing:A.getBearing(),essential:!0})};let ut=!1;const Te=M=>{M!==ut&&(ut=M,A.getCanvas().style.cursor=M?"pointer":"")},dt=M=>Te(Ee()&&!A.isMoving()&&He(M.point)),mt=()=>Te(!1),Rt=()=>{Te(!1),r||ie()},vt=()=>be(),Mt=()=>be(),Nt=()=>{k&&F&&X()};return A.on("movestart",Rt),A.on("moveend",vt),A.on("resize",Mt),A.on("styledata",Nt),A.on("mousemove",dt),A.on("mouseout",mt),N=A.getZoom()>=o,l?.(N),be(),{setVisible:M=>{k=M,M?be():(U(),Te(!1))},setOpacity:M=>{D=Math.max(0,Math.min(1,M)),A.triggerRepaint()},setParams:M=>{c={...c,...M},i=cA(c.color),V&&se()},setVolume:M=>{h=M.colorBy==="speed",E=I(M),w=M.maxSpeedMps;const Y=M.minHeightM!==S||M.maxHeightM!==v;S=M.minHeightM,v=M.maxHeightM,Y&&V?se():A.triggerRepaint()},pickVolumeAt:$e,zoomToVolume:Ge,setVolumeSelected:M=>{M!==G&&(G=M,A.triggerRepaint())},isActive:()=>N,getStats:()=>ee,destroy:()=>{U(),u=!0,he.abort(),me?.(),ge.destroy(),A.off("movestart",Rt),A.off("moveend",vt),A.off("resize",Mt),A.off("styledata",Nt),A.off("mousemove",dt),A.off("mouseout",mt),Te(!1),A.style&&A.getLayer(C)&&A.removeLayer(C),J.release(),te.release(),A.triggerRepaint()}}}})))()}var Nn,QA,On,Hn,Wn,qn,lu;function uu(){return(uu=Z((()=>{Nn="flow-field-occlusion",QA="[FLOW FIELD]",On=`#version 300 es
void main() {
  vec2 v = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(v * 2.0 - 1.0, 0.0, 1.0);
}`,Hn=`#version 300 es
precision highp float;
uniform sampler2D u_before;
uniform sampler2D u_after;
uniform vec2 u_size;
out vec4 o_color;
void main() {
  vec2 uv = gl_FragCoord.xy / u_size;
  uv.y = 1.0 - uv.y;
  float before = texture(u_before, uv).r;
  float after = texture(u_after, uv).r;
  o_color = vec4(0.0, 0.0, 0.0, after < before ? 1.0 : 0.0);
}`,Wn=e=>typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext,qn=(e,t)=>{for(const A of e.getLayersOrder()){if(t.has(A))continue;const o=e.getLayer(A);if(o&&(o.type==="fill-extrusion"||o.type==="custom"&&o.implementation?.renderingMode!=="2d"))return A}return null},lu=e=>{const{map:t,id:A=Nn,onMask:o}=e,r=`${A}-before`,a=`${A}-after`,n=new Set([r,a]);let l=!1,g=!1,f=1,Q=!1,d=null,s=0,B=0,C=null,c=null,i=null,p=null,I=0,h=0,E=null,w=null,S=null,v=null,D=null,k=null;const G=document.createElement("canvas"),u=G.getContext("2d"),y=m=>{Q||(Q=!0,g=!1,console.warn(`${QA} occlusion by 3D objects is off: ${m}`),o(null))},b=(m,ee,R)=>{const J=m.createTexture(),te=m.createFramebuffer();if(!J||!te)return null;m.bindTexture(m.TEXTURE_2D,J),m.texImage2D(m.TEXTURE_2D,0,m.DEPTH24_STENCIL8,ee,R,0,m.DEPTH_STENCIL,m.UNSIGNED_INT_24_8,null),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.NEAREST),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MAG_FILTER,m.NEAREST),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE),m.bindFramebuffer(m.FRAMEBUFFER,te),m.framebufferTexture2D(m.FRAMEBUFFER,m.DEPTH_STENCIL_ATTACHMENT,m.TEXTURE_2D,J,0);const Ae=m.checkFramebufferStatus(m.FRAMEBUFFER)===m.FRAMEBUFFER_COMPLETE;return m.bindFramebuffer(m.FRAMEBUFFER,null),Ae?{fbo:te,tex:J}:null},F=m=>{!d||!m||(d.deleteFramebuffer(m.fbo),d.deleteTexture(m.tex))},x=()=>{d&&(F(C),F(c),C=null,c=null,i&&d.deleteFramebuffer(i),p&&d.deleteTexture(p),i=null,p=null,I=0,h=0)},T=m=>{const ee=(Ae,ue)=>{const de=m.createShader(Ae);return de?(m.shaderSource(de,ue),m.compileShader(de),m.getShaderParameter(de,m.COMPILE_STATUS)?de:(console.warn(QA,m.getShaderInfoLog(de)),m.deleteShader(de),null)):null},R=ee(m.VERTEX_SHADER,On),J=ee(m.FRAGMENT_SHADER,Hn),te=m.createProgram();return!R||!J||!te?null:(m.attachShader(te,R),m.attachShader(te,J),m.linkProgram(te),m.deleteShader(R),m.deleteShader(J),m.getProgramParameter(te,m.LINK_STATUS)?te:(console.warn(QA,m.getProgramInfoLog(te)),m.deleteProgram(te),null))},N=m=>{if(Q)return!1;if(!Wn(m))return y("the map runs on WebGL1"),!1;if(d!==m&&(d=m,x(),E=null,w=null,s=0,B=0),!E){if(E=T(d),!E)return y("the compare shader did not compile"),!1;S=d.getUniformLocation(E,"u_before"),v=d.getUniformLocation(E,"u_after"),D=d.getUniformLocation(E,"u_size"),w=d.createVertexArray()}const ee=d.drawingBufferWidth,R=d.drawingBufferHeight;return(ee!==s||R!==B||!C||!c)&&(x(),s=ee,B=R,C=b(d,ee,R),c=b(d,ee,R),!C||!c)?(y("a depth snapshot framebuffer is incomplete"),!1):!0},P=(m,ee)=>{const R=Math.max(1,Math.round(s*ee)),J=Math.max(1,Math.round(B*ee));if(i&&p&&R===I&&J===h)return!0;if(i&&m.deleteFramebuffer(i),p&&m.deleteTexture(p),p=m.createTexture(),i=m.createFramebuffer(),!p||!i)return y("the mask framebuffer could not be created"),!1;m.bindTexture(m.TEXTURE_2D,p),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,R,J,0,m.RGBA,m.UNSIGNED_BYTE,null),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.NEAREST),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MAG_FILTER,m.NEAREST),m.bindFramebuffer(m.FRAMEBUFFER,i),m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,p,0);const te=m.checkFramebufferStatus(m.FRAMEBUFFER)===m.FRAMEBUFFER_COMPLETE;return m.bindFramebuffer(m.FRAMEBUFFER,null),te?(I=R,h=J,k=new Uint8Array(R*J*4),G.width=R,G.height=J,!0):(y("the mask framebuffer is incomplete"),!1)},H=(m,ee)=>{const R=m.getParameter(m.FRAMEBUFFER_BINDING);m.getError(),m.bindFramebuffer(m.READ_FRAMEBUFFER,R),m.bindFramebuffer(m.DRAW_FRAMEBUFFER,ee.fbo),m.blitFramebuffer(0,0,s,B,0,0,s,B,m.DEPTH_BUFFER_BIT,m.NEAREST);const J=m.getError();return m.bindFramebuffer(m.FRAMEBUFFER,R),J!==m.NO_ERROR?(y(`the depth buffer could not be copied (GL error ${J})`),!1):!0},W=(m,ee)=>{if(!P(m,ee)||!C||!c||!i||!E||!k||!u)return;const R=I,J=h,te=m.getParameter(m.FRAMEBUFFER_BINDING),Ae=m.getParameter(m.VIEWPORT),ue=m.getParameter(m.VERTEX_ARRAY_BINDING);m.bindFramebuffer(m.FRAMEBUFFER,i),m.viewport(0,0,R,J),m.disable(m.DEPTH_TEST),m.disable(m.BLEND),m.disable(m.STENCIL_TEST),m.disable(m.CULL_FACE),m.colorMask(!0,!0,!0,!0),m.useProgram(E),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,C.tex),m.uniform1i(S,0),m.activeTexture(m.TEXTURE1),m.bindTexture(m.TEXTURE_2D,c.tex),m.uniform1i(v,1),m.uniform2f(D,R,J),m.bindVertexArray(w),m.drawArrays(m.TRIANGLES,0,3),m.readPixels(0,0,R,J,m.RGBA,m.UNSIGNED_BYTE,k);const de=m.getError();if(m.bindVertexArray(ue),m.activeTexture(m.TEXTURE0),m.bindFramebuffer(m.FRAMEBUFFER,te),m.viewport(Ae[0],Ae[1],Ae[2],Ae[3]),de!==m.NO_ERROR){y(`the mask could not be read back (GL error ${de})`);return}let fe=0;for(let ge=3;ge<k.length;ge+=4)k[ge]>127&&(fe+=1);const he=new ImageData(new Uint8ClampedArray(k.buffer,k.byteOffset,k.length),R,J);u.putImageData(he,0,0),o({canvas:G,width:R,height:J,occludedShare:fe/(R*J)})},q={id:r,type:"custom",renderingMode:"3d",render:m=>{!g||l||!N(m)||!d||!C||H(d,C)}},K={id:a,type:"custom",renderingMode:"3d",render:(m,ee)=>{!g||l||(g=!1,!(!N(m)||!d||!c)&&H(d,c)&&W(d,f))},onRemove:()=>{x(),d&&E&&d.deleteProgram(E),d&&w&&d.deleteVertexArray(w),E=null,w=null,d=null,s=0,B=0}};let V=!1;const z=()=>{if(!(l||V||!t.style)){V=!0;try{if(!t.getLayer(a))t.addLayer(K);else{const ee=t.getLayersOrder();ee[ee.length-1]!==a&&t.moveLayer(a)}const m=qn(t,n)??a;if(!t.getLayer(r))t.addLayer(q,m);else{const ee=t.getLayersOrder();ee[ee.indexOf(r)+1]!==m&&t.moveLayer(r,m)}}catch(m){console.warn(`${QA} placing the occlusion layers failed`,m)}finally{V=!1}}},$=()=>z();return t.on("styledata",$),t.isStyleLoaded()&&z(),{request:(m=1)=>{l||Q||(g=!0,f=Math.max(.1,Math.min(1,m)),z(),t.triggerRepaint())},destroy:()=>{l=!0,g=!1,t.off("styledata",$),t.style&&(t.getLayer(a)&&t.removeLayer(a),t.getLayer(r)&&t.removeLayer(r))}}}})))()}var zn,Yn,Jn,Kn,Vn,Xn,jn,tr,$n,Zn,gu;function cu(){return(cu=Z((()=>{Jl(),su(),pa(),NA(),dA(),jt(),Qo(),uu(),zn=16,Yn=1.3,Jn=250,Kn="flow-field-particles",Vn=100,Xn=100,jn=.5,tr=[1,0,0,1,0,0],$n=(e,t)=>{const[A,o,r,a,n,l]=t,[g,f,Q,d,s,B]=e;return[g*A+Q*o,f*A+d*o,g*r+Q*a,f*r+d*a,g*n+Q*l+s,f*n+d*l+B]},Zn=(e,t,A,o,r)=>{const a=new Float32Array(6),n=new Float32Array(6);[[A,o],[A+r,o],[A,o+r]].forEach(([S,v],D)=>{wt(e,S,v,a,D*2),wt(t,S,v,n,D*2)});const l=a[2]-a[0],g=a[3]-a[1],f=a[4]-a[0],Q=a[5]-a[1],d=l*Q-g*f;if(!Number.isFinite(d)||Math.abs(d)<1e-6)return null;const s=n[2]-n[0],B=n[3]-n[1],C=n[4]-n[0],c=n[5]-n[1],i=(s*Q-C*g)/d,p=(C*l-s*f)/d,I=(B*Q-c*g)/d,h=(c*l-B*f)/d,E=n[0]-(i*a[0]+p*a[1]),w=n[1]-(I*a[0]+h*a[1]);return[i,I,p,h,E,w].every(Number.isFinite)?[i,I,p,h,E,w]:null},gu=e=>{if(e.volume?.url){const X=iu(e,e.volume);if(X)return X}if(e.renderer==="webgl"){const X=Yl(e);if(X)return X}const{map:t,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:n=zn,animateWhileMoving:l=!0,viewportBuffer:g=Yn,debounceMs:f=Jn,id:Q=Kn,occlusion:d=!0,onActiveChange:s,onLoadingChange:B,onRasterLoaded:C,onError:c,fetchBuffer:i,preload:p}=e;let I={...TA,...e.params},h=!0,E=!1,w=null,S=null,v=null,D=1,k=1,G=!1,u=!1,y=null,b=0,F=null,x=null,T=null,N=tr,P=0;const H=document.createElement("canvas");H.className=Q,H.style.position="absolute",H.style.left="0",H.style.top="0",H.style.pointerEvents="none";const W=H.getContext("2d");t.getCanvasContainer().appendChild(H);const q=document.createElement("canvas"),K=q.getContext("2d"),V=d?lu({map:t,id:`${Q}-occlusion`,onMask:X=>{T=X,N=tr}}):null;let z=0,$=0,m=1;const ee=()=>{const X=t.getContainer();z=X.clientWidth,$=X.clientHeight,m=window.devicePixelRatio||1;const me=Math.max(1,Math.round(z*m)),U=Math.max(1,Math.round($*m));H.width=me,H.height=U,H.style.width=`${z}px`,H.style.height=`${$}px`,W?.setTransform(m,0,0,m,0,0),q.width=me,q.height=U},R=()=>{W?.clearRect(0,0,z,$)},J=X=>{!W||!K||(K.setTransform(1,0,0,1,0,0),K.clearRect(0,0,q.width,q.height),K.drawImage(H,0,0),W.clearRect(0,0,z,$),W.transform(...X),W.drawImage(q,0,0,z,$),W.setTransform(m,0,0,m,0,0))},te=()=>{const X=t.getCenter();return{lng:X.lng,lat:X.lat,zoom:t.getZoom(),bearing:t.getBearing(),pitch:t.getPitch()}},Ae=(X,me)=>X.lng===me.lng&&X.lat===me.lat&&X.zoom===me.zoom&&X.bearing===me.bearing&&X.pitch===me.pitch,ue=X=>{const me=t.project(X);return[me.x,me.y]},de=(X,me,U)=>xa(X,me,U,ue),fe=()=>{if(!w||!S||!v)return;const X=te(),me=fA(X.lat,X.zoom),U=t.getCenter(),ie=de(w,U,z*me/4);if(!ie)return;const re=Dt(w,U.lng,U.lat),ce=Zn(v.toScreen,ie,re.x,re.z,z*me/4);ce?(J(ce),N=$n(ce,N)):R(),v={...v,toScreen:ie},GA(S,ie),x=X;const se=performance.now();V&&se-P>=Xn&&(P=se,V.request(jn))},he=()=>{G=!1,u=!1,y!==null&&(cancelAnimationFrame(y),y=null),R()},ge=()=>{!G||u||(u=!0,y!==null&&(cancelAnimationFrame(y),y=null),R())},ke=()=>{!G||!u||(u=!1,b=0,y=requestAnimationFrame(rt))},rt=X=>{if(y=null,!G||E||!W||!S||!v)return;x&&!Ae(x,te())&&fe();const me=b===0?1:Math.min(X-b,Vn)/(1e3/60);b=X,W.globalCompositeOperation="destination-in",W.fillStyle=`rgba(0, 0, 0, ${Math.pow(D,me)})`,W.fillRect(0,0,z,$),W.globalCompositeOperation="source-over",F=wa(S,v,me);const{segments:U,segmentCount:ie}=S;W.beginPath();for(let re=0;re<ie;re++){const ce=re*4;W.moveTo(U[ce],U[ce+1]),W.lineTo(U[ce+2],U[ce+3])}W.strokeStyle=I.color,W.lineWidth=k,W.stroke(),T&&(W.globalCompositeOperation="destination-out",W.transform(...N),W.drawImage(T.canvas,0,0,z,$),W.setTransform(m,0,0,m,0,0),W.globalCompositeOperation="source-over"),y=requestAnimationFrame(rt)},Xe=X=>{if(E||!h||!w||!W||!ft.isActive()||!ft.isCovered())return!1;const me=t.getContainer();if((me.clientWidth!==z||me.clientHeight!==$)&&ee(),z===0||$===0)return!1;const U=te(),ie=t.getCenter(),re=fA(U.lat,U.zoom),ce=z*re*$*re,se=wo(I.profile,U.zoom,I),Re=Math.min(Xt,Math.round(Math.sqrt(ce)*se.pathFactor)),be=de(w,ie,z*re/4);if(!be)return!1;const Ee=new Float32Array(2),He=Dt(w,ie.lng,ie.lat),je=Math.sign(wt(be,He.x,He.z,Ee,0)),$e=(mt,Rt)=>wt(be,mt,Rt,Ee,0)*je>0&&Ee[0]>=0&&Ee[0]<=z&&Ee[1]>=0&&Ee[1]<=$,Ge=t.getBounds(),ut=Dt(w,Ge.getWest(),Ge.getNorth()),Te=Dt(w,Ge.getEast(),Ge.getSouth()),dt=Ea(w,{x0:(ut.x+w.widthM/2)/w.cellSizeX,x1:(Te.x+w.widthM/2)/w.cellSizeX,z0:(ut.z+w.heightM/2)/w.cellSizeY,z1:(Te.z+w.heightM/2)/w.cellSizeY},$e);if(v={raster:w,validCells:dt,toScreen:be,metresPerFrameMps:se.speed/60*re,maxAge:se.maxAge,screenWidth:z,screenHeight:$},D=se.fade,k=se.width,X||!S)S=po(Re),UA(S,v,0);else{if(S.count!==Re){const mt=Math.min(S.count,Re);S=Ca(S,Re),UA(S,v,mt)}GA(S,be)}return x=U,V?.request(1),!0},at=()=>{he(),Xe(!0)&&(b=0,G=!0,y=requestAnimationFrame(rt))},Ue=()=>{G?Xe(!1)&&ke():at()},ft=Ia({map:t,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:n,viewportBuffer:g,debounceMs:f,onRaster:X=>{if(E)return;const me=w;w=X,C?.({width:X.width,height:X.height,coverage:ma(X)}),S&&me&&Ba(S,me,X),t.isMoving()||Ue()},onActiveChange:X=>{s?.(X),X||he()},onLoadingChange:B,onError:c,fetchBuffer:i,preload:p}),At=()=>{l||ge()},et=()=>Ue(),ht=()=>{ee(),Ue()};return t.on("movestart",At),t.on("moveend",et),t.on("resize",ht),ee(),at(),{setVisible:X=>{h=X,H.style.display=X?"":"none",X?at():he()},setOpacity:X=>{H.style.opacity=String(Math.max(0,Math.min(1,X)))},setParams:X=>{I={...I,...X},G&&at()},isActive:()=>ft.isActive(),getStats:()=>F,destroy:()=>{E=!0,he(),V?.destroy(),ft.destroy(),t.off("movestart",At),t.off("moveend",et),t.off("resize",ht),H.remove()}}}})))()}function fu(){return(fu=Z((()=>{cu(),dA(),jt()})))()}var Vr;function hu(){return(hu=Z((()=>{Pt(),Vr=(e,{anisotropy:t=1,seed:A=1234567}={})=>{let o=A;const r=()=>(o=o*16807%2147483647,(o-1)/2147483646),a=(v,D,k,G)=>{const u=[];for(;u.length<v;){const y=Math.round((r()*2-1)*k),b=Math.round((r()*2-1)*k),F=Math.hypot(y,b);F<D||F>k||t<1&&Math.abs(y)>t*Math.abs(b)||u.push({kx:y,ky:b,amp:1/Math.pow(F,G),phase:r()*Math.PI*2})}return u},n=a(200,3,28,.95),l=a(40,3,26,.9),g=e*e,f=new Float32Array(g),Q=new Float32Array(g),d=new Float32Array(g),s=new Float32Array(g),B=Math.PI*2;for(let v=0;v<e;v++){const D=v/e;for(let k=0;k<e;k++){const G=k/e,u=v*e+k;let y=0,b=0,F=0;for(const T of n){const N=B*(T.kx*G+T.ky*D)+T.phase;y+=T.amp*Math.sin(N);const P=T.amp*Math.cos(N)*B;b+=P*T.kx,F+=P*T.ky}let x=0;for(const T of l)x+=T.amp*Math.sin(B*(T.kx*G+T.ky*D)+T.phase);f[u]=y,Q[u]=b,d[u]=F,s[u]=x}}const C=v=>{let D=1/0,k=-1/0;for(const G of v)G<D&&(D=G),G>k&&(k=G);return[D,k]},[c,i]=C(f),[p,I]=C(s);let h=0;for(let v=0;v<g;v++)h=Math.max(h,Math.abs(Q[v]),Math.abs(d[v]));const E=ca.toHalfFloat,w=new Uint16Array(g*4);for(let v=0;v<g;v++)w[v*4]=E(.5+.5*Q[v]/h),w[v*4+1]=E(.5+.5*d[v]/h),w[v*4+2]=E((s[v]-p)/(I-p)),w[v*4+3]=E((f[v]-c)/(i-c));const S=new Kt(w,e,e,Ve,Ct);return S.wrapS=Wa,S.wrapT=Wa,S.minFilter=ha,S.magFilter=ot,S.generateMipmaps=!0,S.colorSpace="",S.needsUpdate=!0,S}})))()}var kc,ei,ti,Ai,oi,ri,du,ai;function mu(){return(mu=Z((()=>{Pt(),kc=2,ei=.4,ti=3,Ai=.5,oi=`
  // the world into the water mesh's own metres
  uniform mat4 uFrameInverse;
  varying vec3 vLocal;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vLocal = (uFrameInverse * world).xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ri=`
  precision highp float;
  // R the DGM1, G 1 where wet; nearest
  uniform sampler2D uGround;
  uniform vec2 uOrigin;
  uniform vec2 uSize;
  uniform float uHeightScale;
  varying vec3 vLocal;
  void main() {
    vec2 uv = (vLocal.xz - uOrigin) / uSize;
    vec2 g = texture2D(uGround, uv).rg;
    float above = vLocal.y / uHeightScale - g.r;
    float obstacle = g.g * step(${ei.toFixed(2)}, above) * step(above, ${ti.toFixed(2)});
    gl_FragColor = vec4(obstacle, 0.0, 0.0, 1.0);
  }
`,du=()=>{const e=new Ft({uniforms:{uFrameInverse:{value:new Hr},uGround:{value:null},uOrigin:{value:new Le},uSize:{value:new Le(1,1)},uHeightScale:{value:1}},vertexShader:oi,fragmentShader:ri,side:2}),t=new fa;t.matrixAutoUpdate=!1;const A=new tc().setFromEuler(new jg(-Math.PI/2,0,0)),o=new Hr;let r=null,a=new Uint8Array(0),n=null,l=null,g=0,f=0;const Q=B=>{if(l===B)return;l=B;const{cols:C,rows:c,ground:i,depth:p}=B,I=new Float32Array(C*c*4);g=1/0,f=-1/0;for(let h=0;h<C*c;h++)I[h*4]=i[h],I[h*4+1]=p[h]>0?1:0,i[h]<g&&(g=i[h]),i[h]>f&&(f=i[h]);n?.dispose(),n=new Kt(I,C,c,Ve,Jt),n.minFilter=Bt,n.magFilter=Bt,n.flipY=!1,n.generateMipmaps=!1,n.needsUpdate=!0,e.uniforms.uGround.value=n};return{render:(B,C,c,i,p)=>{if(!C.length||p<=0)return null;Q(i);const{cols:I,rows:h,cell:E,x0:w,z0:S}=i,v=I*2,D=h*2,k=I*E,G=h*E;(!r||r.width!==v||r.height!==D)&&(r?.dispose(),r=new Io(v,D,{type:pe,format:Ve,minFilter:Bt,magFilter:Bt,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),a=new Uint8Array(v*D*4));const u=f*p+200;t.left=-k/2,t.right=k/2,t.top=G/2,t.bottom=-G/2,t.near=0,t.far=u-g*p+50,t.updateProjectionMatrix(),c.updateMatrixWorld(),o.compose(new _A(w+k/2,u,S+G/2),A,new _A(1,1,1)),t.matrix.multiplyMatrices(c.matrixWorld,o),t.matrixWorldNeedsUpdate=!0,t.updateMatrixWorld(!0),e.uniforms.uFrameInverse.value.copy(c.matrixWorld).invert(),e.uniforms.uOrigin.value.set(w,S),e.uniforms.uSize.value.set(k,G),e.uniforms.uHeightScale.value=p;const y=[];for(const H of C)H.traverseVisible(W=>{if(!W.isMesh)return;const q=W;y.push([q,q.material]),q.material=e});const b=B.getContext(),F=b.getParameter(b.VIEWPORT),x=B.getRenderTarget(),T=B.autoClear,N=B.getClearColor(new zt),P=B.getClearAlpha();B.autoClear=!1,B.setRenderTarget(r),B.setClearColor(0,0),B.clear(!0,!0,!1);try{for(const H of C)B.render(H,t);B.readRenderTargetPixels(r,0,0,v,D,a)}finally{for(const[H,W]of y)H.material=W;B.setRenderTarget(x),B.state.viewport(new LA(F[0],F[1],F[2],F[3])),B.setClearColor(N,P),B.autoClear=T}return y.length?ai(a,v,D,i):null},dispose:()=>{r?.dispose(),n?.dispose(),e.dispose()}}},ai=(e,t,A,o)=>{const r=new Uint8Array(t*A);for(let i=0;i<A;i++){const p=A-1-i;for(let I=0;I<t;I++)r[p*t+I]=e[(i*t+I)*4]>127?1:0}const a=new Uint8Array(t*A);let n=0;for(let i=0;i<A;i++)for(let p=0;p<t;p++){const I=i*t+p;if(!r[I])continue;let h=0;for(let E=-1;E<=1;E++){const w=i+E;if(!(w<0||w>=A))for(let S=-1;S<=1;S++){const v=p+S;(S||E)&&v>=0&&v<t&&(h+=r[w*t+v])}}h>=2&&(a[I]=1,n++)}const l=Math.max(1,Math.round(4/o.cell)),g=new Float32Array(t*A);for(let i=0;i<A;i++){let p=0;for(let I=-l;I<=l;I++)I>=0&&I<t&&(p+=a[i*t+I]);for(let I=0;I<t;I++){g[i*t+I]=p;const h=I-l,E=I+l+1;h>=0&&(p-=a[i*t+h]),E<t&&(p+=a[i*t+E])}}const f=(2*l+1)*(2*l+1),Q=new Uint8Array(t*A*4);for(let i=0;i<t;i++){let p=0;for(let I=-l;I<=l;I++)I>=0&&I<A&&(p+=g[I*t+i]);for(let I=0;I<A;I++){const h=I*t+i,E=a[h]?1:Math.min(1,2*p/f);Q[h*4]=Math.round(E*255),Q[h*4+1]=a[h]*255;const w=I-l,S=I+l+1;w>=0&&(p-=g[w*t+i]),S<A&&(p+=g[S*t+i])}}const d=new Kt(Q,t,A,Ve,pe);d.minFilter=ot,d.magFilter=ot,d.wrapS=Gt,d.wrapT=Gt,d.flipY=!1,d.generateMipmaps=!1,d.needsUpdate=!0;const{cols:s,rows:B}=o,C=o.depth.slice(),c=Ai*2*2;for(let i=0;i<B;i++)for(let p=0;p<s;p++){let I=0;for(let h=0;h<2;h++)for(let E=0;E<2;E++)I+=a[(i*2+h)*t+p*2+E];I>=c&&(C[i*s+p]=0)}return{texture:d,depth:C,count:n}}})))()}var Ye,ni,Iu;function pu(){return(pu=Z((()=>{Ye={WIDTH:256,HEIGHT:257,BITS_PER_SAMPLE:258,COMPRESSION:259,STRIP_OFFSETS:273,SAMPLES_PER_PIXEL:277,ROWS_PER_STRIP:278,STRIP_BYTE_COUNTS:279,TILE_WIDTH:322,TILE_LENGTH:323,TILE_OFFSETS:324,TILE_BYTE_COUNTS:325,SAMPLE_FORMAT:339,MODEL_PIXEL_SCALE:33550,MODEL_TIEPOINT:33922,GDAL_NODATA:42113},ni={1:1,2:1,3:2,4:4,5:8,11:4,12:8,16:8},Iu=e=>{const t=new DataView(e),A=t.getUint16(0,!1);if(A!==18761&&A!==19789)throw new Error("not a TIFF");const o=A===18761;if(t.getUint16(2,o)!==42)throw new Error("BigTIFF or unknown TIFF version");const r=t.getUint32(4,o),a=t.getUint16(r,o),n=new Map;for(let w=0;w<a;w++){const S=r+2+w*12,v=t.getUint16(S,o),D=t.getUint16(S+2,o),k=t.getUint32(S+4,o),G=(ni[D]??1)*k<=4?S+8:t.getUint32(S+8,o);n.set(v,{type:D,count:k,offset:G})}const l=w=>{const S=n.get(w);if(!S)return[];const v=[];for(let D=0;D<S.count;D++)switch(S.type){case 3:v.push(t.getUint16(S.offset+D*2,o));break;case 4:v.push(t.getUint32(S.offset+D*4,o));break;case 11:v.push(t.getFloat32(S.offset+D*4,o));break;case 12:v.push(t.getFloat64(S.offset+D*8,o));break;default:v.push(t.getUint8(S.offset+D))}return v},g=(w,S)=>l(w)[0]??S,f=w=>{const S=n.get(w);if(!S)return null;let v="";for(let D=0;D<S.count;D++){const k=t.getUint8(S.offset+D);if(k===0)break;v+=String.fromCharCode(k)}return v},Q=g(Ye.WIDTH,0),d=g(Ye.HEIGHT,0);if(g(Ye.COMPRESSION,1)!==1)throw new Error("compressed TIFF");if(g(Ye.BITS_PER_SAMPLE,32)!==32||g(Ye.SAMPLE_FORMAT,1)!==3)throw new Error("TIFF is not Float32");if(g(Ye.SAMPLES_PER_PIXEL,1)!==1)throw new Error("TIFF has bands");const s=new Float32Array(Q*d),B=(w,S,v)=>{for(let D=0;D<v;D++)s[S+D]=t.getFloat32(w+D*4,o)};if(n.has(Ye.TILE_OFFSETS)){const w=g(Ye.TILE_WIDTH,Q),S=g(Ye.TILE_LENGTH,d),v=l(Ye.TILE_OFFSETS),D=Math.ceil(Q/w);v.forEach((k,G)=>{const u=G%D*w,y=Math.floor(G/D)*S;for(let b=0;b<S&&y+b<d;b++){const F=Math.min(w,Q-u);B(k+b*w*4,(y+b)*Q+u,F)}})}else{const w=l(Ye.STRIP_OFFSETS),S=g(Ye.ROWS_PER_STRIP,d);w.forEach((v,D)=>{const k=D*S,G=Math.min(S,d-k);B(v,k*Q,G*Q)})}const[C=1,c=1]=l(Ye.MODEL_PIXEL_SCALE),i=l(Ye.MODEL_TIEPOINT),p=(i[3]??0)-(i[0]??0)*C,I=(i[4]??0)+(i[1]??0)*c,h=f(Ye.GDAL_NODATA),E=h!==null&&h.trim()!==""?Number(h.trim()):null;return{data:s,width:Q,height:d,originX:p,originY:I,pixelX:C,pixelY:c,noData:E!==null&&Number.isFinite(E)?E:null}}})))()}var Ar,AA,oA,Ot,or,rr,VA,XA,ii,si,jA,$A,Ht,ar,ZA,li,ui,gi,Eu,ci;function Cu(){return(Cu=Z((()=>{mc(),pu(),Ar=.02,AA=6378137,oA=Math.PI*AA,Ot=180/Math.PI,or=e=>(e+oA)/(2*oA),rr=e=>(oA-e)/(2*oA),VA=e=>e/AA*Ot,XA=e=>Math.atan(Math.sinh(e/AA))*Ot,ii=e=>e/Ot*AA,si=e=>AA*Math.log(Math.tan(Math.PI/4+e/Ot/2)),jA=(e,t,A,o,r,a,n)=>`${e}/gdalProcessor?${new URLSearchParams({REQUEST:"translate",SRS:A,BBOX:`${o},${n},${a},${r}`,LAYERS:t,FORMAT:"image/tiff"}).toString()}`,$A=async(e,t)=>{const A=await fetch(e,{signal:t});if(!A.ok)throw new Error(`gdalProcessor HTTP ${A.status}`);return Iu(await A.arrayBuffer())},Ht=(e,t)=>Number.isFinite(t)&&t!==e.noData,ar=(e,t,A)=>{const o=(t-e.originX)/e.pixelX-.5,r=(e.originY-A)/e.pixelY-.5,a=Math.floor(o),n=Math.floor(r),{width:l,height:g,data:f}=e,Q=Math.round(o),d=Math.round(r);if(Q<0||d<0||Q>=l||d>=g)return NaN;if(a>=0&&n>=0&&a<l-1&&n<g-1){const B=f[n*l+a],C=f[n*l+a+1],c=f[(n+1)*l+a],i=f[(n+1)*l+a+1];if(Ht(e,B)&&Ht(e,C)&&Ht(e,c)&&Ht(e,i)){const p=o-a,I=r-n;return(B*(1-p)+C*p)*(1-I)+(c*(1-p)+i*p)*I}}const s=f[d*l+Q];return Ht(e,s)?s:NaN},ZA=Ic,li=async(e,t,A,o)=>{const r=ZA.url.replace("{z}",String(e)).replace("{x}",String(t)).replace("{y}",String(A)),a=await fetch(r,{signal:o});if(!a.ok)return null;const n=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),l=new OffscreenCanvas(n.width,n.height),g=l.getContext("2d",{willReadFrequently:!0});return g?(g.drawImage(n,0,0),n.close(),g.getImageData(0,0,l.width,l.height)):null},ui=async(e,t,A,o,r)=>{const a=ZA.maxzoom,n=2**a,l=Math.floor(e*n),g=Math.floor(t*n),f=Math.floor(A*n),Q=Math.floor(o*n),d=f-l+1,s=Q-g+1,B=ZA.tileSize,C=d*B,c=new Float32Array(C*s*B).fill(NaN),i=[];for(let p=g;p<=Q;p++)for(let I=l;I<=f;I++)i.push(li(a,I,p,r).then(h=>{if(!h)return;const E=(I-l)*B,w=(p-g)*B,S=h.data;for(let v=0;v<h.height;v++)for(let D=0;D<h.width;D++){const k=(v*h.width+D)*4,G=S[k]*256+S[k+1]+S[k+2]/256-32768;c[(w+v)*C+E+D]=G>-1e3?G:NaN}}));return await Promise.all(i),{zoom:a,x0:l,y0:g,size:B,cols:d,heights:c}},gi=(e,t,A)=>{const o=2**e.zoom*e.size,r=e.cols*e.size,a=e.heights.length/r,n=t*o-e.x0*e.size-.5,l=A*o-e.y0*e.size-.5,g=Math.max(0,Math.min(r-2,Math.floor(n))),f=Math.max(0,Math.min(a-2,Math.floor(l))),Q=Math.max(0,Math.min(1,n-g)),d=Math.max(0,Math.min(1,l-f)),s=e.heights,B=s[f*r+g],C=s[f*r+g+1],c=s[(f+1)*r+g],i=s[(f+1)*r+g+1];return(B*(1-Q)+C*Q)*(1-d)+(c*(1-Q)+i*Q)*d},Eu=async e=>{const{service:t,scenario:A,lng:o,lat:r,sizeM:a,signal:n}=e,l=e.uvCorrection??{u:-1,v:-1},g=a/2/Math.cos(r/Ot),f=ii(o),Q=si(r),d=f-g,s=f+g,B=Q-g,C=Q+g,c=4/Math.cos(r/Ot),i=VA(d-c),p=VA(s+c),I=XA(B-c),h=XA(C+c),[E,w,S]=await Promise.all([$A(jA(t,`docs/${A}depth3857.tif`,"EPSG:3857",d,B,s,C),n),$A(jA(t,`docs/${A}u84.tif`,"EPSG:4326",i,I,p,h),n),$A(jA(t,`docs/${A}v84.tif`,"EPSG:4326",i,I,p,h),n)]),v=E.width,D=E.height,k=v*D,G=E.pixelX,u=or(E.originX),y=rr(E.originY),b=G/(2*oA),F=await ui(u,y,u+v*b,y+D*b,n),x=new Float32Array(k),T=new Float32Array(k),N=new Float32Array(k),P=new Float32Array(k),H=new Float32Array(k);let W=0,q=0,K=0,V=0;for(let m=0;m<D;m++){const ee=E.originY-(m+.5)*G,R=XA(ee),J=rr(ee);for(let te=0;te<v;te++){const Ae=m*v+te,ue=E.originX+(te+.5)*G,de=E.data[Ae],fe=Ht(E,de)&&de>=Ar;x[Ae]=fe?de:0;const he=gi(F,or(ue),J);if(T[Ae]=he,Number.isFinite(he)&&(K+=he,V++),fe){q++;const ge=VA(ue),ke=ar(w,ge,R),rt=ar(S,ge,R);if(Number.isFinite(ke)&&Number.isFinite(rt)){N[Ae]=ke*l.u,P[Ae]=-rt*l.v;const Xe=Math.hypot(N[Ae],P[Ae]);Xe>W&&(W=Xe)}}}}const z=V?K/V:0;for(let m=0;m<k;m++)Number.isFinite(T[m])||(T[m]=z),H[m]=T[m]+x[m];ci(H,x,T,v,D);const $=1/e.mercPerMeter;return{cols:v,rows:D,x0:(u-e.originMercX)*$,z0:(y-e.originMercY)*$,cell:b*$,depth:x,ground:T,vx:N,vz:P,level:H,maxSpeed:W,wetShare:q/k}},ci=(e,t,A,o,r)=>{const a=new Float32Array(e.length);for(let n=0;n<2;n++){a.set(e);for(let l=0;l<r;l++)for(let g=0;g<o;g++){const f=l*o+g;if(t[f]<=0)continue;let Q=0,d=0;for(let s=-1;s<=1;s++){const B=l+s;if(!(B<0||B>=r))for(let C=-1;C<=1;C++){const c=g+C;if(c<0||c>=o)continue;const i=B*o+c;t[i]<=0||(Q+=e[i],d++)}}a[f]=Math.max(Q/d,A[f]+Ar)}e.set(a)}}})))()}var _c,Lc,fi,hi,di,eo,mi,Ii,to,Bu;function wu(){return(wu=Z((()=>{Pt(),_c=4,Lc=15,fi=.4,hi=1,di=1.1,eo=.8,mi=.8,Ii=9.81,to=ca.toHalfFloat,Bu=e=>{const{cols:t,rows:A,cell:o,depth:r,vx:a,vz:n}=e,l=t*A,g=new Float32Array(l),f=new Float32Array(l),Q=new Float32Array(l),d=(I,h)=>{const E=Math.round(I),w=Math.round(h);return E<0||w<0||E>=t||w>=A?!1:r[w*t+E]>0},s=(I,h)=>{const E=Math.round(I),w=Math.round(h);return E>=0&&w>=0&&E<t&&w<A},B=Math.ceil(4/o),C=Math.ceil(2.5*eo/o),c=2*eo*eo,i=(I,h,E,w,S,v)=>{const k=Math.ceil(15/o/.5);for(let G=0;G<=k;G++){const u=G*.5,y=I+E*u,b=h+w*u;if(!s(y,b)||!d(y,b))return;const F=Math.round(b)*t+Math.round(y),x=Math.hypot(a[F],n[F]);if(x>0&&(a[F]*S+n[F]*v)/x<mi)return;const T=1-u*o/15,N=Math.round(y),P=Math.round(b);for(let H=-C;H<=C;H++){const W=P+H;if(!(W<0||W>=A))for(let q=-C;q<=C;q++){const K=N+q;if(K<0||K>=t)continue;const V=(K-y)*o,z=(W-b)*o,$=T*Math.exp(-(V*V+z*z)/c),m=W*t+K;$>f[m]&&(f[m]=$)}}}};for(let I=0;I<A;I++)for(let h=0;h<t;h++){const E=I*t+h,w=r[E];if(w<=0)continue;const S=Math.hypot(a[E],n[E]);if(S<fi)continue;const v=a[E]/S,D=n[E]/S;for(let F=1;F<=B;F++){const x=h+v*F,T=I+D*F;if(!s(x,T))break;if(!d(x,T)){g[E]=Math.max(0,1-(F-.5)*o/4);break}}if(S<hi)continue;const k=S/Math.sqrt(Ii*Math.max(w,.03));if(k<di||d(h-v,I-D)||!s(h-v,I-D))continue;const G=d(h-v-D,I-D+v),u=d(h-v+D,I-D-v);if(!G&&!u)continue;Q[E]=1;const y=1/k,b=Math.sqrt(1-y*y);i(h,I,b*v-y*D,b*D+y*v,v,D),i(h,I,b*v+y*D,b*D-y*v,v,D)}const p=new Uint16Array(l*4);for(let I=0;I<A;I++)for(let h=0;h<t;h++){const E=I*t+h;if(r[E]<=0)continue;let w=0,S=0,v=0;for(let D=-1;D<=1;D++){const k=I+D;if(!(k<0||k>=A))for(let G=-1;G<=1;G++){const u=h+G;if(u<0||u>=t)continue;const y=k*t+u;r[y]<=0||(w+=g[y],S=Math.max(S,Q[y]),v++)}}p[E*4]=to(w/v),p[E*4+1]=to(f[E]),p[E*4+2]=to(S),p[E*4+3]=0}return p}})))()}var Bo,_t,tt,Tc,Wt,vA,_a,nr,pi,Ao,Ei,Ci,Bi,yA,rA,wi,Qi,vi,yi,bi,La;function vo(){return(vo=Z((()=>{Pt(),Bo=1024,_t=Bo,tt=1/16,Tc=_t*tt,Wt=32,vA=1.2,_a=vA,nr=Math.min(.49,(vA/Wt/tt)**2),pi=4,Ao=.9914,Ei=.8*(1.9914-4*nr)/8,Ci=.9947,Bi=5e-4,yA=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,rA=32,wi=512,Qi=`
  precision highp float;
  uniform sampler2D uState;
  // per drop: centre u, v, radius (uv), strength (metres, may be negative)
  uniform vec4 uDrops[${rA}];
  uniform int uDropCount;
  varying vec2 vUv;
  void main() {
    vec4 state = texture2D(uState, vUv);
    for (int i = 0; i < ${rA}; i++) {
      if (i >= uDropCount) break;
      vec4 drop = uDrops[i];
      vec2 offset = (vUv - drop.xy) / drop.z;
      float r2 = dot(offset, offset);
      if (r2 < 1.0) {
        float bump = (1.0 - r2) * (1.0 - r2) * drop.w;
        state.rg += vec2(bump);
      }
    }
    gl_FragColor = state;
  }
`,vi=`
  precision highp float;
  uniform sampler2D uState;
  uniform vec2 uTexel;
  uniform float uCourant2;
  uniform float uKept;
  uniform float uViscous;
  uniform vec2 uObstacle;        // uv
  uniform float uObstacleRadius; // uv, 0: none
  // running water: 0 still water (the old step exactly), 1 carried by uCurrent
  uniform float uHasCurrent;
  // red, green: velocity east, south in m/s; blue: depth m; alpha > 0.5 inside
  uniform sampler2D uCurrent;
  uniform vec2 uCurrentOrigin; // scene-local metres of the current's corner
  uniform vec2 uCurrentSize;   // metres
  uniform vec2 uFieldOrigin;   // scene-local metres of this field's corner
  uniform float uFieldMeters;
  uniform float uStepSeconds;
  // height of the bulge before a pole in running water, metres per (m/s)^2
  uniform float uWake;
  varying vec2 vUv;

  vec4 currentAt(vec2 uv) {
    vec2 at = (uFieldOrigin + uv * uFieldMeters - uCurrentOrigin) / uCurrentSize;
    vec4 f = texture2D(uCurrent, at);
    bool inside = at.x >= 0.0 && at.y >= 0.0 && at.x <= 1.0 && at.y <= 1.0 && f.a > 0.5;
    return inside ? f : vec4(0.0);
  }

  void main() {
    // where this texel's water was one step ago
    vec2 at = vUv;
    float wet = 1.0;
    if (uHasCurrent > 0.5) {
      vec4 f = currentAt(vUv);
      wet = smoothstep(0.005, 0.02, f.b);
      at = vUv - f.rg * uStepSeconds / uFieldMeters;
    }
    // r: h, g: h of the step before
    vec2 c = texture2D(uState, at).rg;
    vec2 e = texture2D(uState, at + vec2(uTexel.x, 0.0)).rg;
    vec2 w = texture2D(uState, at - vec2(uTexel.x, 0.0)).rg;
    vec2 n = texture2D(uState, at - vec2(0.0, uTexel.y)).rg;
    vec2 s = texture2D(uState, at + vec2(0.0, uTexel.y)).rg;
    // five-point Laplacian of both steps
    vec2 lap = e + w + n + s - 4.0 * c;
    float next = c.r
      + uKept * (c.r - c.g)
      + uCourant2 * lap.x
      + uViscous * (lap.x - lap.y);
    vec2 state = vec2(next, c.r);
    // sponge: the last 5 % towards each edge soak up what arrives
    float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    state *= mix(0.9, 1.0, smoothstep(0.0, 0.05, edge));
    // no waves where there is no water
    state *= wet;
    if (uObstacleRadius > 0.0) {
      vec2 rel = (vUv - uObstacle) * uFieldMeters;
      float r = length(rel);
      float poleR = uObstacleRadius * uFieldMeters;
      if (uHasCurrent > 0.5) {
        // running water piles up before the pole and drops behind it, by
        // about the velocity head v^2 / 2g, scaled down to ripple size
        vec2 v = currentAt(uObstacle).rg;
        float speed = length(v);
        vec2 dir = speed > 0.01 ? v / speed : vec2(0.0);
        float head = min(0.15, uWake * speed * speed);
        float side = r > 1e-4 ? -dot(rel / r, dir) : 0.0;
        float shape = side > 0.0 ? side : 0.5 * side;
        float hold = smoothstep(3.0 * poleR, 1.5 * poleR, r);
        state = mix(state, vec2(head * shape), hold);
      }
      // the pole: the water at it does not move
      if (r < poleR) state = vec2(0.0);
    }
    gl_FragColor = vec4(state, 0.0, 1.0);
  }
`,yi=`
  precision highp float;
  uniform sampler2D uState;
  uniform vec2 uOffset; // uv the field moved by
  varying vec2 vUv;
  void main() {
    vec2 from = vUv + uOffset;
    if (from.x < 0.0 || from.y < 0.0 || from.x > 1.0 || from.y > 1.0) {
      gl_FragColor = vec4(0.0);
    } else {
      gl_FragColor = texture2D(uState, from);
    }
  }
`,bi=`
  precision highp float;
  // the heights after this step (red)
  uniform sampler2D uState;
  // red, green: flow q; blue, alpha: shift X
  uniform sampler2D uMotion;
  uniform vec2 uTexel;
  uniform float uKept;
  uniform float uShiftKept;
  // c² Δt / Δx, metres² per second per metre of height difference per texel
  uniform float uDrive;
  uniform float uStepSeconds;
  uniform vec2 uObstacle;
  uniform float uObstacleRadius;
  uniform float uHasCurrent;
  uniform sampler2D uCurrent;
  uniform vec2 uCurrentOrigin;
  uniform vec2 uCurrentSize;
  uniform vec2 uFieldOrigin;
  uniform float uFieldMeters;
  varying vec2 vUv;

  vec4 currentAt(vec2 uv) {
    vec2 at = (uFieldOrigin + uv * uFieldMeters - uCurrentOrigin) / uCurrentSize;
    vec4 f = texture2D(uCurrent, at);
    bool inside = at.x >= 0.0 && at.y >= 0.0 && at.x <= 1.0 && at.y <= 1.0 && f.a > 0.5;
    return inside ? f : vec4(0.0);
  }

  void main() {
    vec2 at = vUv;
    float wet = 1.0;
    if (uHasCurrent > 0.5) {
      vec4 f = currentAt(vUv);
      wet = smoothstep(0.005, 0.02, f.b);
      at = vUv - f.rg * uStepSeconds / uFieldMeters;
    }
    vec4 m = texture2D(uMotion, at);
    float he = texture2D(uState, vUv + vec2(uTexel.x, 0.0)).r;
    float hw = texture2D(uState, vUv - vec2(uTexel.x, 0.0)).r;
    float hs = texture2D(uState, vUv + vec2(0.0, uTexel.y)).r;
    float hn = texture2D(uState, vUv - vec2(0.0, uTexel.y)).r;
    vec2 slope = 0.5 * vec2(he - hw, hs - hn);
    vec2 q = (m.rg - uDrive * slope) * uKept;
    vec2 x = (m.ba + q * uStepSeconds) * uShiftKept;
    vec4 motion = vec4(q, x);
    float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    motion *= mix(0.9, 1.0, smoothstep(0.0, 0.05, edge)) * wet;
    if (uObstacleRadius > 0.0 && length(vUv - uObstacle) < uObstacleRadius) {
      motion = vec4(0.0);
    }
    gl_FragColor = motion;
  }
`,La=(e={})=>{const t=()=>new Io(_t,_t,{type:Ct,format:Ve,minFilter:ot,magFilter:ot,wrapS:Gt,wrapT:Gt,depthBuffer:!1,stencilBuffer:!1});let A=t(),o=t(),r=e.motion?t():null,a=e.motion?t():null,n=!1;const l=new fa(-1,1,1,-1,0,1),g=new co(new yl(2,2));g.frustumCulled=!1;const f=new bl;f.add(g);const Q=new Le(1/_t,1/_t),d=new Ft({vertexShader:yA,fragmentShader:Qi,uniforms:{uState:{value:null},uDrops:{value:Array.from({length:rA},()=>new LA)},uDropCount:{value:0}},depthTest:!1,depthWrite:!1}),s=new Ft({vertexShader:yA,fragmentShader:vi,uniforms:{uState:{value:null},uTexel:{value:Q},uCourant2:{value:nr},uKept:{value:Ao},uViscous:{value:0},uObstacle:{value:new Le},uObstacleRadius:{value:0},uHasCurrent:{value:0},uCurrent:{value:null},uCurrentOrigin:{value:new Le},uCurrentSize:{value:new Le(1,1)},uFieldOrigin:{value:new Le},uFieldMeters:{value:64},uStepSeconds:{value:1/Wt},uWake:{value:.004}},depthTest:!1,depthWrite:!1}),B=new Ft({vertexShader:yA,fragmentShader:yi,uniforms:{uState:{value:null},uOffset:{value:new Le}},depthTest:!1,depthWrite:!1}),C=new Ft({vertexShader:yA,fragmentShader:bi,uniforms:{uState:{value:null},uMotion:{value:null},uTexel:{value:Q},uKept:{value:Ao},uShiftKept:{value:Ci},uDrive:{value:vA*vA/Wt/tt},uStepSeconds:{value:1/Wt},uObstacle:s.uniforms.uObstacle,uObstacleRadius:s.uniforms.uObstacleRadius,uHasCurrent:s.uniforms.uHasCurrent,uCurrent:s.uniforms.uCurrent,uCurrentOrigin:s.uniforms.uCurrentOrigin,uCurrentSize:s.uniforms.uCurrentSize,uFieldOrigin:s.uniforms.uFieldOrigin,uFieldMeters:s.uniforms.uFieldMeters},depthTest:!1,depthWrite:!1}),c=new qg({color:0}),i=new Le(-32,-32),p=new Le(0,0),I=[];let h=null,E=0,w=1/0,S=!1;const v=(u,y)=>({u:(u-i.x)/64,v:(y-i.y)/64}),D=(u,y,b)=>{if(g.material=y,u.setRenderTarget(o),u.render(f,l),b){const F=A;A=o,o=F}},k=(u,y)=>{if(!r||!a)return;g.material=y,u.setRenderTarget(a),u.render(f,l);const b=r;r=a,a=b},G=(u,y,b=.3)=>{const F=b*64,x=(1-b)*64,T=i.x+p.x*tt,N=i.y+p.y*tt,P=u-T,H=y-N;if(S&&P>=F&&P<=x&&H>=F&&H<=x)return;const W=Math.round((u-64/2)/tt)*tt,q=Math.round((y-64/2)/tt)*tt;if(!S){i.set(W,q),S=!0;return}p.set(Math.round((W-i.x)/tt),Math.round((q-i.y)/tt))};return{texture:()=>A.texture,motionTexture:()=>r?.texture??null,origin:i,sizeMeters:64,drop:(u,y,b,F)=>{S||G(u,y),!(I.length>=wi)&&(I.push({x:u,z:y,r:b,s:F}),w=0)},follow:G,setViscosity:u=>{s.uniforms.uViscous.value=Math.min(1,Math.max(0,u))*Ei},setObstacle:(u,y,b)=>{h={x:u,z:y,r:b}},clearObstacle:()=>{h=null},setCurrent:u=>{const y=s.uniforms;if(!u){y.uHasCurrent.value=0,y.uCurrent.value=null;return}y.uHasCurrent.value=1,y.uCurrent.value=u.texture,y.uCurrentOrigin.value.copy(u.origin),y.uCurrentSize.value.copy(u.sizeMeters)},setObstacleWake:u=>{s.uniforms.uWake.value=Math.max(0,u)},advance:(u,y)=>{const b=u.getContext(),F=b.getParameter(b.FRAMEBUFFER_BINDING),x=b.getParameter(b.VIEWPORT),T=u.getRenderTarget();if(u.resetState(),!n){g.material=c,u.setRenderTarget(A),u.render(f,l),u.setRenderTarget(o),u.render(f,l);for(const P of[r,a])P&&(u.setRenderTarget(P),u.render(f,l));n=!0}(p.x!==0||p.y!==0)&&(B.uniforms.uState.value=A.texture,B.uniforms.uOffset.value.set(p.x/_t,p.y/_t),D(u,B,!0),r&&(B.uniforms.uState.value=r.texture,k(u,B)),i.x+=p.x*tt,i.y+=p.y*tt,p.set(0,0));const N=d.uniforms.uDrops.value;for(let P=0;P<I.length;P+=rA){const H=I.slice(P,P+rA);H.forEach((W,q)=>{const{u:K,v:V}=v(W.x,W.z);N[q].set(K,V,W.r/64,W.s)}),d.uniforms.uDropCount.value=H.length,d.uniforms.uState.value=A.texture,D(u,d,!0)}if(I.length=0,h){const{u:P,v:H}=v(h.x,h.z);s.uniforms.uObstacle.value.set(P,H),s.uniforms.uObstacleRadius.value=h.r/64}else s.uniforms.uObstacleRadius.value=0;for(E=Math.min(pi,E+y*Wt),s.uniforms.uFieldOrigin.value.copy(i);E>=1;)s.uniforms.uState.value=A.texture,D(u,s,!0),r&&(C.uniforms.uState.value=A.texture,C.uniforms.uMotion.value=r.texture,k(u,C)),E-=1;w+=y,u.setRenderTarget(T),u.resetState(),b.bindFramebuffer(b.FRAMEBUFFER,F),b.viewport(x[0],x[1],x[2],x[3])},isActive:()=>w<Math.log(Bi/.1)/Math.log(Ao)/Wt,dispose:()=>{A.dispose(),o.dispose(),r?.dispose(),a?.dispose(),C.dispose(),g.geometry.dispose(),d.dispose(),s.dispose(),B.dispose(),c.dispose()}}}})))()}var oo,Uc,ir,sr,bA,lr,Xr,Si,SA,Qu,vu,yu,bu,Su,Fu;function Du(){return(Du=Z((()=>{vo(),oo=`
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
`,Uc=256,ir=`
  uniform float uParticleDebris;
  uniform float uParticleLeaves;
  uniform float uParticleBubbles;
  uniform float uParticleOil;

  float particleKind(vec2 ref) {
    vec2 slot = floor(ref * 256.0);
    float h = hash12(slot + vec2(0.5, 17.25));
    float t = uParticleDebris;
    if (h < t) return 1.0;
    t += uParticleLeaves;
    if (h < t) return 2.0;
    t += uParticleBubbles;
    if (h < t) return 3.0;
    t += uParticleOil;
    if (h < t) return 4.0;
    return 0.0;
  }
`,sr=`
  // the gauge: x, z (scene metres), radius; radius 0: none
  uniform vec3 uPole;

  vec2 aroundPole(vec2 uv, vec2 vel) {
    if (uPole.z <= 0.0) return vel;
    vec2 r = uOrigin + uv * uSize - uPole.xy;
    float d2 = dot(r, r);
    if (d2 > 100.0 * uPole.z * uPole.z) return vel;
    vec2 n = r / sqrt(d2 + 1e-8);
    float k = uPole.z * uPole.z / max(d2, uPole.z * uPole.z);
    return vel - k * (2.0 * dot(vel, n) * n - vel);
  }
`,bA=`
  // R a soft edge reaching about 2 m out, G the outline; the field's square
  uniform sampler2D uCars;
  // 1: on (and a mask is there), 0: off
  uniform float uCarObstacles;

  // the soft edge's rise across half a metre, pointing into the obstacle
  vec2 carSlope(vec2 uv) {
    vec2 e = 0.5 / uSize;
    float east = texture2D(uCars, uv + vec2(e.x, 0.0)).r;
    float west = texture2D(uCars, uv - vec2(e.x, 0.0)).r;
    float south = texture2D(uCars, uv + vec2(0.0, e.y)).r;
    float north = texture2D(uCars, uv - vec2(0.0, e.y)).r;
    return vec2(east - west, south - north);
  }

  vec2 aroundCars(vec2 uv, vec2 vel) {
    if (uCarObstacles < 0.5) return vel;
    float soft = texture2D(uCars, uv).r;
    if (soft <= 0.0) return vel;
    vec2 g = carSlope(uv);
    float rise = length(g);
    if (rise < 1e-3) return vel;
    vec2 n = g / rise;
    float into = dot(vel, n);
    if (into <= 0.0) return vel;
    float speed = length(vel);
    vec2 along = vel - into * n * smoothstep(0.0, 0.6, soft);
    float alongSpeed = length(along);
    return alongSpeed > 1e-4 ? along * (speed / alongSpeed) : along;
  }
`,lr=`
  // red: the ring field's height, metres
  uniform sampler2D uRipple;
  // red, green: the water's flow under the rings (m^2/s), blue, alpha: its
  // shift (m^3/m), east and south
  uniform sampler2D uRippleMotion;
  uniform vec2 uRippleOrigin;
  uniform float uRippleSize;
  uniform float uRippleTexel;
  uniform float uRippleGain;
  // the panel's pull, 0 off
  uniform float uRingPull;

  float ringHeight(vec2 p) {
    vec2 ruv = (p - uRippleOrigin) / uRippleSize;
    if (ruv.x < 0.0 || ruv.y < 0.0 || ruv.x > 1.0 || ruv.y > 1.0) return 0.0;
    return texture2D(uRipple, ruv).r * uRippleGain * uRingPull;
  }

  // flow and shift as drawn, metres per depth for waves of the field's speed
  vec4 ringMotion(vec2 p, float depth) {
    vec2 ruv = (p - uRippleOrigin) / uRippleSize;
    if (ruv.x < 0.0 || ruv.y < 0.0 || ruv.x > 1.0 || ruv.y > 1.0) return vec4(0.0);
    float h = max(depth, 0.05);
    float scale = uRippleGain * uRingPull * sqrt(9.81 / h) / ${_a.toFixed(3)};
    return texture2D(uRippleMotion, ruv) * scale;
  }

  // 1 on still water, 0 from 0.6 m/s
  float ringCalm(float current) {
    return 1.0 - smoothstep(0.15, 0.6, current);
  }

  vec2 capLength(vec2 v, float most) {
    float l = length(v);
    return l > most ? v * (most / l) : v;
  }

  // the water's motion under the rings, m/s
  vec2 ringFlow(vec2 p, float depth, float current) {
    if (uRingPull <= 0.0 || uRippleGain <= 0.0) return vec2(0.0);
    return ringCalm(current) * capLength(ringMotion(p, depth).rg, 0.6);
  }

  // how far the water is out of its rest place under the rings, metres
  vec2 ringShift(vec2 p, float depth, float current) {
    if (uRingPull <= 0.0 || uRippleGain <= 0.0) return vec2(0.0);
    return ringCalm(current) * capLength(ringMotion(p, depth).ba, 0.35);
  }
`,Xr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Si=.25,SA=`
  uniform float uStandingHeight;
  uniform float uStandingLength;
  uniform float uSurgeHeight;
  uniform float uSurgeLength;
  uniform float uCrossWaves;
  uniform sampler2D uObstacle;
  uniform float uObstacleWaves;
  uniform float uBow;
  uniform float uWake;

  float waveHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // bow and wake ridge heights from the obstacle texels
  float obstacleHeight(vec4 ob, float runUp, float ridgeHeight) {
    return runUp * ob.r * ob.r + ridgeHeight * ob.g;
  }

  vec4 surfaceWave(vec2 p, float minLength) {
    vec2 uv = (p - uOrigin) / uSize;
    vec4 f = texture2D(uField, uv);
    float speed = length(f.rg);
    if (f.a < 0.35 || speed < 0.05) return vec4(0.0);
    vec2 dir = f.rg / speed;
    vec2 side = vec2(-dir.y, dir.x);
    float depth = f.b;
    // fast shallow sheet flow is where roll waves form, so the waves stay;
    // only their height is held to a part of the depth
    float carry = smoothstep(0.02, 0.2, depth);
    float cap = depth * 0.4;

    // beta 90 degrees: crests straight across the current
    float froude = speed / sqrt(9.81 * max(depth, 0.03));
    float sinB = mix(1.0, min(1.0, 1.0 / max(froude, 0.001)), uCrossWaves);
    float cosB = sqrt(max(0.0, 1.0 - sinB * sinB));
    vec2 kP = sinB * dir + cosB * side;
    vec2 kM = sinB * dir - cosB * side;
    float acrossSpeed = speed * sinB;
    float lambda = clamp(6.2831853 * acrossSpeed * acrossSpeed / 9.81, mix(2.5, 1.0, uCrossWaves), 16.0) * uStandingLength;
    float kS = 6.2831853 / lambda;
    float resolved = minLength > 0.0 ? smoothstep(minLength, minLength * 1.6, lambda) : 1.0;
    float aS = uStandingHeight * smoothstep(1.5, 4.5, speed) * carry * resolved;
    float kR = 6.2831853 / uSurgeLength;
    float aR = uSurgeHeight * smoothstep(0.3, 2.0, speed) * carry;
    // the simulation's surface is the highest the water got; the waves may
    // reach it but not rise above it, and their troughs stay off the ground:
    // crest to trough at most MAX_WAVE_SHARE_OF_DEPTH of the depth
    float reach = aS + aR;
    float fit = min(1.0, cap / max(reach, 1e-4));
    aS *= fit;
    aR *= fit;
    reach *= fit;

    float t = uTime / uCycle;
    float ph0 = fract(t);
    float ph1 = fract(t + 0.5);
    float w0 = 1.0 - abs(1.0 - 2.0 * ph0);
    float travel = speed * uFlowSpeed * uCycle;

    vec2 cellPos = p / 24.0 - 0.5;
    vec2 base = floor(cellPos);
    vec2 fr = fract(cellPos);
    vec2 bw = fr * fr * (3.0 - 2.0 * fr);

    vec4 sum = vec4(0.0);
    for (int j = 0; j < 2; j++) {
      for (int i = 0; i < 2; i++) {
        vec2 cell = base + vec2(float(i), float(j));
        float w = (i == 0 ? 1.0 - bw.x : bw.x) * (j == 0 ? 1.0 - bw.y : bw.y);
        vec2 rel = p - (cell + 0.5) * 24.0;
        float along = dot(rel, dir);
        float seed = waveHash(cell) * 6.2831853;

        // short crests: along its own crest line each train comes and goes
        // in patches of a few metres (with beta 90 degrees both trains are
        // one, crests across the current)
        float onP = dot(rel, vec2(-kP.y, kP.x));
        float onM = dot(rel, vec2(-kM.y, kM.x));
        float patchP = smoothstep(0.15, 0.85, 0.5 + 0.5 * sin(onP * 0.55 + seed * 1.7 + sin(dot(rel, kP) * 0.11 + seed)));
        float patchM = smoothstep(0.15, 0.85, 0.5 + 0.5 * sin(onM * 0.55 + seed * 2.9 + sin(dot(rel, kM) * 0.11 + seed * 1.3)));
        // straight crests: one train, the old short-crest pattern
        patchM = mix(patchP, patchM, uCrossWaves);
        float breathe = 0.35 * sin(uTime * 1.6 + seed * 2.3 + dot(rel, side) * 0.2);
        float phP = kS * dot(rel, kP) + seed + breathe;
        float phM = kS * dot(rel, kM) + seed + breathe;
        float hS = 0.5 * aS * (sin(phP) * patchP + sin(phM) * patchM);
        vec2 gS = 0.5 * aS * kS * (cos(phP) * patchP * kP + cos(phM) * patchM * kM);

        float phR0 = kR * (along - travel * ph0) + seed * 1.3;
        float phR1 = kR * (along - travel * ph1) + seed * 1.3 + 2.1;
        float hR = (sin(phR0) * w0 + sin(phR1) * (1.0 - w0)) * aR;
        vec2 gR = (cos(phR0) * w0 + cos(phR1) * (1.0 - w0)) * kR * aR * dir;

        // where the trains cross they top out together and break
        float top = 0.5 * (sin(phP) * patchP + sin(phM) * patchM);
        float crest = smoothstep(0.55, 0.95, top) * smoothstep(0.02, 0.15, aS);
        sum += w * vec4(hS + hR, gS + gR, crest);
      }
    }
    // lowered by the crest height: the crests touch the simulation's level
    sum.x -= reach;

    if (uObstacleWaves > 0.5) {
      vec4 ob = texture2D(uObstacle, uv);
      float runUp = min(speed * speed / 19.62, 1.2) * uBow * carry;
      float ridgeHeight = min(uStandingHeight * uWake * smoothstep(1.0, 3.5, speed) * carry, depth * 0.7);
      sum.x += obstacleHeight(ob, runUp, ridgeHeight);
      if (minLength <= 0.0 && (ob.r > 0.0 || ob.g > 0.0)) {
        vec2 e = vec2(0.5, 0.0);
        float hE = obstacleHeight(texture2D(uObstacle, (p + e.xy - uOrigin) / uSize), runUp, ridgeHeight);
        float hW = obstacleHeight(texture2D(uObstacle, (p - e.xy - uOrigin) / uSize), runUp, ridgeHeight);
        float hSo = obstacleHeight(texture2D(uObstacle, (p + e.yx - uOrigin) / uSize), runUp, ridgeHeight);
        float hN = obstacleHeight(texture2D(uObstacle, (p - e.yx - uOrigin) / uSize), runUp, ridgeHeight);
        sum.yz += vec2(hE - hW, hSo - hN);
      }
      // the ridge's top breaks white on hard water
      sum.w = max(sum.w, smoothstep(0.6, 0.95, ob.g) * smoothstep(1.5, 4.0, speed) * uWake);
    }
    return sum;
  }
`,Qu=`
  precision highp float;

  uniform sampler2D uPrev;
  uniform sampler2D uField;
  uniform vec2 uFieldTexel;
  uniform vec2 uUvPerMeter;
  uniform float uCell;
  uniform vec2 uSimRes;
  uniform float uDt;
  uniform float uTime;
  // how much faster than the simulation's own velocities things are carried
  uniform float uFlowSpeed;
  // scales how often the foam emitters switch on
  uniform float uFoamRate;
  // bow (R), wake ridges (G), obstacle corners (B): \`runoff-obstacles.ts\`;
  // uObstacleWaves 0: none of it (uObstacle and uObstacleWaves are declared
  // by SURFACE_WAVES)
  uniform float uBowFoam;
  uniform float uWakeFoam;
  // how much foam breaking water makes: the standing waves' tops and very
  // fast water; 0 none
  uniform float uWhitewater;
  // for the surface's waves, as the water draws them
  uniform vec2 uOrigin;
  uniform vec2 uSize;
  uniform float uCycle;

  varying vec2 vUv;

  ${oo}
  ${SA}
  ${bA}

  void main() {
    vec4 f = texture2D(uField, vUv);
    if (f.a < 0.35) {
      gl_FragColor = vec4(0.0);
      return;
    }
    // the foam slides around parked cars as the particles do
    vec2 vel = aroundCars(vUv, f.rg);
    float speed = length(vel);

    vec2 mid = vUv - 0.5 * uDt * uFlowSpeed * vel * uUvPerMeter;
    vec2 velMid = aroundCars(mid, texture2D(uField, mid).rg);
    vec2 back = vUv - uDt * uFlowSpeed * velMid * uUvPerMeter;
    vec4 prev = texture2D(uPrev, back);

    vec4 fe = texture2D(uField, vUv + vec2(uFieldTexel.x, 0.0));
    vec4 fw = texture2D(uField, vUv - vec2(uFieldTexel.x, 0.0));
    vec4 fs = texture2D(uField, vUv + vec2(0.0, uFieldTexel.y));
    vec4 fn = texture2D(uField, vUv - vec2(0.0, uFieldTexel.y));
    float edge = 1.0 - min(min(fe.a, fw.a), min(fs.a, fn.a));
    // 1/s; negative where the flow converges
    float divergence = ((fe.r - fw.r) + (fs.g - fn.g)) / (2.0 * uCell);
    float converging = clamp(-divergence, 0.0, 2.0);
    // in front of a car the water runs into it: foam gathers there as where
    // the flow converges (the simulation itself has no cars)
    if (uCarObstacles > 0.5) {
      float soft = texture2D(uCars, vUv).r;
      vec2 g = carSlope(vUv);
      float rise = length(g);
      if (soft > 0.0 && rise > 1e-3) {
        converging = max(converging, soft * smoothstep(0.2, 1.2, dot(f.rg, g / rise)) * 1.5);
      }
    }

    // foam: fades within a few seconds, slower where it gathers
    float foamLife = mix(2.2, 6.0, smoothstep(0.0, 0.8, converging));
    // shallow puddles on a slope do not foam, and foam the current carries
    // onto them is gone within a second
    float foamable = smoothstep(0.08, 0.2, f.b);
    float foam = prev.r * exp(-uDt / foamLife - uDt * 4.0 * (1.0 - foamable));
    foam += prev.r * converging * uDt * 0.6;

    // emitters: in cells of about two metres, now and then one switches on
    // for a few seconds and feeds foam into the water continuously; the
    // current draws it out into a trail behind it. Each cell keeps its own
    // rhythm, so they do not all flip at once. More of them on fast water
    // and where fast water runs along a wall.
    vec2 cellPos = vUv * uSimRes / 4.0;
    vec2 cell = floor(cellPos);
    float rhythm = hash12(cell * 0.73 + 11.0);
    // each cell its own period, 1.2 to 4 s, so the trails differ in length
    float period = mix(1.2, 4.0, hash12(cell * 0.41 + 3.0));
    float epoch = floor(uTime / period + rhythm);
    float r = hash12(cell + vec2(epoch * 7.13, epoch * 3.71));
    vec2 centre = vec2(
      hash12(cell * 1.31 + epoch * 0.7),
      hash12(cell * 2.17 + epoch * 1.3)
    ) * 0.5 + 0.25;
    // emitters differ in size and strength, so the trails do not look combed
    float size = mix(0.1, 0.26, hash12(cell * 3.7 + epoch * 2.1));
    float strength = mix(0.55, 1.0, hash12(cell * 5.3 + epoch * 0.9));
    float blob = smoothstep(size, size * 0.2, length(fract(cellPos) - centre)) * strength;
    // emitters come in groups: a mask over patches of about 8 m that
    // changes every few seconds, so foam gathers in some stretches and
    // leaves others clear, rather than covering the water evenly
    vec2 patchCell = floor(cellPos / 4.0);
    float patchEpoch = floor(uTime / 5.0 + hash12(patchCell * 0.9 + 5.0));
    float cluster = smoothstep(0.35, 0.8, hash12(patchCell + vec2(patchEpoch * 2.3, patchEpoch * 4.1)));
    float turbulent = smoothstep(0.6, 3.0, speed);
    float emitRate = ((0.4 * turbulent) * cluster + 0.25 * edge * smoothstep(0.3, 1.5, speed)) * uFoamRate;
    float emit = step(1.0 - emitRate, r) * blob * (0.7 + 0.3 * turbulent) * foamable;
    foam = max(foam, emit);
    foam = max(foam, edge * smoothstep(0.6, 3.0, speed) * 0.5 * foamable);

    // obstacles: the water piling up against a wall churns white, and at
    // the back corners of an obstacle foam is torn off in bursts, which the
    // current draws out into a trail
    if (uObstacleWaves > 0.5) {
      vec4 ob = texture2D(uObstacle, vUv);
      float hard = smoothstep(0.8, 3.0, speed);
      foam = max(foam, smoothstep(0.55, 0.95, ob.r) * hard * uBowFoam * 0.9 * foamable);
      vec2 burstCell = floor(vUv * uSimRes / 2.0);
      float burst = step(0.35, hash12(burstCell * 0.37 + floor(uTime * 3.0 + hash12(burstCell)) * 1.91));
      foam = max(foam, ob.b * hard * uWakeFoam * (0.5 + 0.5 * burst) * foamable);
      foam = max(foam, smoothstep(0.7, 1.0, ob.g) * hard * uWakeFoam * 0.35 * burst * foamable);
    }

    // in front of a parked car the water runs into it and churns white: a
    // band along the car's upstream side, in clumps that come and go
    if (uCarObstacles > 0.5) {
      float soft = texture2D(uCars, vUv).r;
      vec2 g = carSlope(vUv);
      float rise = length(g);
      if (soft > 0.0 && rise > 1e-3) {
        float into = dot(f.rg, g / rise);
        float band = smoothstep(0.35, 0.8, soft) * (1.0 - smoothstep(0.3, 0.7, texture2D(uCars, vUv).g));
        vec2 clumpCell = floor(vUv * uSimRes / 2.0);
        float clump = step(0.35, hash12(clumpCell * 0.61 + floor(uTime * 2.5 + hash12(clumpCell)) * 1.37));
        foam = max(foam, band * smoothstep(0.15, 1.0, into) * mix(0.55, 1.0, clump) * foamable);
      }
    }

    // breaking water: on fast water crests break here and there, in speckles
    // that come and go a few times a second; the foam is carried off with the
    // current like any other. (The standing waves' tops no longer feed it:
    // their chevron shape showed through the foam.)
    if (uWhitewater > 0.0) {
      vec2 breakPos = vUv * uSimRes / 1.5;
      vec2 breakCell = floor(breakPos);
      float breakEpoch = floor(uTime * 4.0 + hash12(breakCell * 1.7));
      float flick = hash12(breakCell * 0.53 + breakEpoch * 2.37);
      // a round speckle somewhere in its cell, not the whole square cell
      vec2 speckle = vec2(hash12(breakCell * 1.13 + breakEpoch), hash12(breakCell * 2.71 + breakEpoch)) * 0.4 + 0.3;
      float roundSpot = smoothstep(0.4, 0.15, length(fract(breakPos) - speckle));
      float chop = smoothstep(1.2, 4.0, speed);
      float breaking = step(1.0 - 0.35 * chop, flick) * roundSpot * chop * 0.7;
      foam = max(foam, breaking * uWhitewater * foamable);
    }

    // sediment: long-lived, seeded sparsely and steadily
    float sediment = prev.g * exp(-uDt / 9.0);
    vec2 seedCell = floor(vUv * uSimRes / 3.0);
    float seedTick = floor(uTime * 2.0);
    float s = hash12(seedCell * 1.7 + vec2(seedTick * 5.3, seedTick * 9.1));
    float seedRate = 0.012 * smoothstep(0.05, 0.6, speed);
    sediment = max(sediment, step(1.0 - seedRate, s));

    // no foam under a car
    if (uCarObstacles > 0.5) foam *= 1.0 - smoothstep(0.3, 0.7, texture2D(uCars, vUv).g);

    gl_FragColor = vec4(clamp(foam, 0.0, 1.0), clamp(sediment, 0.0, 1.0), 0.0, 1.0);
  }
`,vu=`
  attribute float aDepth;
  uniform float uHeightScale;
  uniform float uLift;
  uniform sampler2D uField;
  uniform vec2 uOrigin;
  uniform vec2 uSize;
  uniform float uTime;
  uniform float uFlowSpeed;
  uniform float uCycle;
  varying vec3 vPos;
  varying float vDepth;
  ${SA}
  void main() {
    vec3 p = position;
    // waves under about three metres would alias on the one-metre grid
    float lift = surfaceWave(p.xz, 2.5).x;
    p.y = (p.y + lift) * uHeightScale + uLift;
    vPos = p;
    vDepth = aDepth;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,yu=`
  precision highp float;

  uniform sampler2D uField;
  uniform sampler2D uSim;
  uniform sampler2D uNoise;
  // long-crested ripples, x across the current, y along it
  uniform sampler2D uNoiseDir;
  uniform vec2 uOrigin;
  uniform vec2 uSize;
  uniform float uTime;
  uniform vec3 uEye;
  uniform vec3 uSun;
  uniform float uOpacity;
  uniform vec3 uShallow;
  uniform vec3 uDeep;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSkyZenith;
  // 0 the water; 1 foam, 2 sediment, 3 speed (0..4 m/s), 4 surface waves,
  // 5 obstacles, 6 cars, for tuning
  uniform float uDebug;
  ${bA}
  // the look's knobs (\`runoff-water-tuning.ts\`)
  uniform float uFlowSpeed;
  // the flow map's cycle, seconds: a pattern is carried this long, then the
  // other copy takes over
  uniform float uCycle;
  uniform float uSmear;
  uniform float uRoughness;
  uniform float uTurbulence;
  uniform float uFoamAmount;
  uniform float uGlint;
  uniform float uSediment;
  uniform float uSunStrength;
  uniform vec3 uSunColor;
  // the long ripples: steepness factor, length in metres, how fast they churn
  uniform float uWaveHeight;
  uniform float uWaveLength;
  uniform float uWaveTempo;
  // 0 clear sky, 1 overcast
  uniform float uCloud;
  // the water body: opacity where it is shallow, and how fast (per metre of
  // depth) it turns murky and opaque towards 0.95
  uniform float uOpacityShallow;
  uniform float uMurk;
  // flow-aligned ripples: share (0 the old flow map only), cell size m, how
  // much denser they get per m/s; speeds of the coarse and fine layers as
  // factors of the flow speed
  uniform float uDirectional;
  uniform float uFlowCell;
  uniform float uTilingBySpeed;
  // how much the small and fine ripples grow with the speed (1 as tuned)
  uniform float uRippleBySpeed;
  uniform float uCoarseSpeed;
  uniform float uFineSpeed;
  // the ripple field around the gauge (addons' ripple-sim): red height, m
  uniform sampler2D uRipple;
  uniform vec2 uRippleOrigin;
  uniform float uRippleSize;
  uniform float uRippleTexel;
  // slope multiplier; 0: the field is not running
  uniform float uRippleGain;

  varying vec3 vPos;
  varying float vDepth;

  ${SA}

  vec4 noiseAt(vec2 p) { return texture2D(uNoise, p); }

  // one copy of a layer: the noise at p, smeared along the flow over
  // \`smear\` metres, which draws fast water out into streaks
  vec4 smeared(vec2 p, vec2 dir, float smear, float tileM, vec2 seed) {
    vec2 s = dir * smear;
    return (noiseAt((p - s) / tileM + seed) +
            noiseAt(p / tileM + seed) * 2.0 +
            noiseAt((p + s) / tileM + seed)) * 0.25;
  }

  // ripple slope of one layer, carried by the flow: two copies half a cycle
  // apart, each restarting when its weight is zero
  vec3 flowLayer(vec2 p, vec2 vel, vec2 dir, float smear, float tileM, float t, vec2 seed) {
    float ph0 = fract(t);
    float ph1 = fract(t + 0.5);
    float w0 = 1.0 - abs(1.0 - 2.0 * ph0);
    vec4 a = smeared(p - vel * ph0 * uCycle, dir, smear, tileM, seed);
    vec4 b = smeared(p - vel * ph1 * uCycle, dir, smear, tileM, seed + vec2(0.37, 0.61));
    vec4 m = a * w0 + b * (1.0 - w0);
    // slope east, slope south, lace
    return vec3(m.r * 2.0 - 1.0, m.g * 2.0 - 1.0, m.b);
  }

  // ripples turned to the current and scrolled along it (Catlike Coding,
  // "Directional Flow"): nothing is distorted, so nothing smears or resets,
  // and they can race at any speed. The current is read once per cell of
  // uFlowCell metres; four overlapping cells are blended with triangle
  // weights so the cell edges do not show. Faster water: denser ripples.
  // Returns slope east, slope south, lace.
  vec3 directionalLayer(vec2 p, float tileM, float scroll, vec2 seed) {
    vec2 q = p / uFlowCell;
    vec2 tw = abs(2.0 * fract(q) - 1.0);
    vec3 sum = vec3(0.0);
    for (int n = 0; n < 4; n++) {
      vec2 o = vec2(float(n - (n / 2) * 2), float(n / 2));
      vec2 centre = (floor(q + o * 0.5) + (1.0 - o) * 0.5) * uFlowCell;
      vec2 vel = texture2D(uField, (centre - uOrigin) / uSize).rg;
      float s = length(vel);
      vec2 dir = s > 0.01 ? vel / s : vec2(0.0, 1.0);
      vec2 side = vec2(-dir.y, dir.x);
      float tile = tileM / (1.0 + uTilingBySpeed * s);
      vec2 local = vec2(dot(p, side), dot(p, dir) - uTime * s * scroll);
      vec4 m = texture2D(uNoiseDir, local / tile + seed + o * 0.37);
      vec2 slope = (m.r * 2.0 - 1.0) * side + (m.g * 2.0 - 1.0) * dir;
      float w = (o.x > 0.5 ? tw.x : 1.0 - tw.x) * (o.y > 0.5 ? tw.y : 1.0 - tw.y);
      sum += w * vec3(slope, m.b);
    }
    return sum;
  }

  // foam as what it is, many small air bubbles. One layer: cells of \`cell\`
  // metres, each holding one bubble with the chance \`density\`, jittered and
  // sized so dense foam packs them and their rims merge into white walls.
  // The 3x3 neighbour search lets a bubble reach over its cell's edge.
  // x how much of the water they cover (a bright rim, a faint inside), y
  // their shine (a light spot and the rim). Where a bubble is only a few
  // pixels (\`pixel\`, metres per pixel), the layer turns into the share of
  // the water it covers, flat, as the patch's edge is hard.
  vec2 bubbleLayer(vec2 p, float cell, float density, float pixel, vec2 seed) {
    float seen = smoothstep(1.5, 4.0, cell / pixel);
    vec2 mean = vec2(density * 0.5, 0.0);
    if (seen <= 0.0) return mean;
    vec2 g = p / cell + seed;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float aa = max(pixel / cell, 0.02);
    float size = mix(0.7, 1.1, density);
    vec2 best = vec2(0.0);
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 o = vec2(float(i), float(j));
        vec2 nid = id + o;
        if (waveHash(nid) > density) continue;
        vec2 c = o + 0.5 + (vec2(waveHash(nid + 3.1), waveHash(nid + 7.7)) - 0.5) * 0.7;
        float r = mix(0.22, 0.6, waveHash(nid + 1.9)) * size;
        float d = length(f - c);
        float body = 1.0 - smoothstep(r - aa, r + aa, d);
        float rimW = max(0.18 * r, aa);
        float rim = 1.0 - smoothstep(0.0, rimW, abs(d - (r - rimW)));
        float spot = 1.0 - smoothstep(0.0, max(0.25 * r, aa), length(f - c - vec2(0.35, -0.35) * r));
        best = max(best, vec2(max(rim * 0.95, body * 0.25), max(spot * body, rim * 0.4)));
      }
    }
    return mix(mean, best, seen);
  }

  // three sizes of bubble, the big ones rarer
  vec2 bubbleSizes(vec2 p, float density, float pixel, vec2 seed) {
    vec2 a = bubbleLayer(p, 0.06, density, pixel, seed);
    vec2 b = bubbleLayer(p, 0.12, density * 0.7, pixel, seed + vec2(0.31, 0.57));
    vec2 c = bubbleLayer(p, 0.24, density * 0.4, pixel, seed + vec2(0.71, 0.13));
    return vec2(1.0 - (1.0 - a.x) * (1.0 - b.x) * (1.0 - c.x), max(a.y, max(b.y, c.y)));
  }

  // the bubbles carried by the flow: two copies half a cycle apart, as the
  // ripples, each with new bubbles every cycle; mostly one copy shows, so
  // the bubbles do not turn ghostly, and the swap reads as some popping.
  // A copy whose weight is zero is not drawn at all.
  vec2 foamBubbles(vec2 p, vec2 flow, float t, float density, float pixel) {
    if (density <= 0.0) return vec2(0.0);
    float ph0 = fract(t);
    float ph1 = fract(t + 0.5);
    float w0 = smoothstep(0.25, 0.75, 1.0 - abs(1.0 - 2.0 * ph0));
    float e0 = floor(t);
    float e1 = floor(t + 0.5);
    vec2 a = vec2(0.0);
    vec2 b = vec2(0.0);
    if (w0 > 0.0) a = bubbleSizes(p - flow * ph0 * uCycle, density, pixel, vec2(e0 * 0.137, e0 * 0.311));
    if (w0 < 1.0) b = bubbleSizes(p - flow * ph1 * uCycle, density, pixel, vec2(e1 * 0.173, e1 * 0.293) + 0.5);
    return a * w0 + b * (1.0 - w0);
  }

  void main() {
    vec2 uv = (vPos.xz - uOrigin) / uSize;
    vec4 f = texture2D(uField, uv);
    // bent around parked cars, as the particles and the foam are
    vec2 vel = aroundCars(uv, f.rg);
    float speed = length(vel);
    // what the eye sees carried along: the simulation's velocity, sped up
    vec2 flow = vel * uFlowSpeed;
    float depth = max(vDepth, 0.0);
    float rough = smoothstep(0.1, 3.0, speed);

    // churn: on fast water the point the ripples are read at wobbles in
    // patches of a few metres that change within a second, so the surface
    // boils instead of sliding along like a carpet
    float churnTime = uTime * uWaveTempo * uFlowSpeed;
    vec2 churnAt = vPos.xz / 6.0 + vec2(churnTime * 0.31, -churnTime * 0.23);
    vec2 churn = noiseAt(churnAt).rg * 2.0 - 1.0;
    churn += (noiseAt(churnAt * 2.3 + vec2(0.5, 0.2) - churnTime * 0.17).rg * 2.0 - 1.0) * 0.5;
    vec2 p = vPos.xz + churn * uTurbulence * rough;

    // a slow, place-dependent phase so the copies do not pulse in step
    float phaseShift = noiseAt(vPos.xz * 0.011).a * 2.0;
    float t = uTime / uCycle + phaseShift;

    // fast water: the pattern is smeared along the flow into streaks
    vec2 dir = speed > 0.01 ? vel / speed : vec2(1.0, 0.0);
    float smear = uSmear * smoothstep(0.4, 3.5, speed);

    // speed split, as in Uncharted 4's rapids: the coarse layer drifts
    // slowly (and never further per cycle than a third of its tile, past
    // which a flow map stops reading as motion), the fine layers race
    vec2 coarseFlow = flow * uCoarseSpeed;
    float coarseMax = uWaveLength / (3.0 * uCycle);
    coarseFlow *= min(1.0, coarseMax / max(length(coarseFlow), 1e-4));
    vec3 big = flowLayer(p, coarseFlow, dir, smear * 1.6, uWaveLength, t, vec2(0.0));

    // the fine layers: turned to the current where it runs, the old flow
    // map in slow pools, where the direction wanders
    float turned = uDirectional * smoothstep(0.3, 1.2, speed);
    vec3 small = vec3(0.0);
    vec3 fine = vec3(0.0);
    if (turned < 0.999) {
      small = flowLayer(p, flow, dir, smear, 1.3, t * 1.3 + 0.21, vec2(0.5, 0.25)) * (1.0 - turned);
      // fine chop: breaks the glints into sparkles instead of smooth bands
      fine = flowLayer(p, flow, dir, smear * 0.5, 0.5, t * 1.7 + 0.43, vec2(0.13, 0.77)) * (1.0 - turned);
    }
    if (turned > 0.001) {
      float fineScroll = uFlowSpeed * uFineSpeed;
      small += directionalLayer(p, 1.3, fineScroll * 0.7, vec2(0.5, 0.25)) * turned;
      fine += directionalLayer(p, 0.55, fineScroll, vec2(0.13, 0.77)) * turned;
    }

    vec2 slope = big.xy * (0.06 + 0.5 * rough) * uWaveHeight +
                 (small.xy * (0.04 + 0.32 * rough * uRippleBySpeed) +
                  fine.xy * (0.05 + 0.2 * rough * uRippleBySpeed)) * uRoughness;
    vec4 wave = surfaceWave(vPos.xz, 0.0);
    slope += wave.yz;
    // the rings and the wake around the gauge, faded out at the field's edge
    if (uRippleGain > 0.0) {
      vec2 ruv = (vPos.xz - uRippleOrigin) / uRippleSize;
      float edge = min(min(ruv.x, 1.0 - ruv.x), min(ruv.y, 1.0 - ruv.y));
      if (edge > 0.0) {
        float du = uRippleTexel / uRippleSize;
        float hx = texture2D(uRipple, ruv + vec2(du, 0.0)).r - texture2D(uRipple, ruv - vec2(du, 0.0)).r;
        float hz = texture2D(uRipple, ruv + vec2(0.0, du)).r - texture2D(uRipple, ruv - vec2(0.0, du)).r;
        slope += vec2(hx, hz) / (2.0 * uRippleTexel) * uRippleGain * smoothstep(0.0, 0.08, edge);
      }
    }
    vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));

    vec3 toEye = uEye - vPos;
    float dist = length(toEye);
    vec3 v = toEye / dist;
    // far away the ripples are below a pixel. Flattening the normal fully
    // would turn the water into a mirror with one big blinding highlight;
    // it calms only half way, and the glint lobe below narrows
    float far = smoothstep(60.0, 450.0, dist);
    n = normalize(mix(n, vec3(0.0, 1.0, 0.0), 0.5 * smoothstep(150.0, 700.0, dist)));

    float ndv = max(dot(n, v), 0.0);
    float fresnel = 0.06 + 0.94 * pow(1.0 - ndv, 5.0);
    vec3 r = reflect(-v, n);
    vec3 sky = mix(uSkyHorizon, uSkyZenith, smoothstep(0.0, 0.55, r.y));
    // overcast: one even grey dome, a little darker overhead
    vec3 overcast = mix(vec3(0.74, 0.75, 0.76), vec3(0.6, 0.62, 0.64), smoothstep(0.0, 0.8, r.y));
    sky = mix(sky, overcast, uCloud);
    float sunDot = max(dot(r, uSun), 0.0);
    // far away the lobe narrows: the glitter path breaks into separate
    // sparkles instead of a sheet that bleaches the whole street
    // on rough fast water nearly every pixel would still catch the sun, so
    // with distance only the fine ripples' crests may sparkle
    // near as well, rough water may only sparkle on the fine crests: every
    // facet catching the full lobe bleached the street into one white sheet
    float sparkle = mix(mix(1.0, smoothstep(0.45, 0.8, fine.z), 0.7 * rough),
                        smoothstep(0.6, 0.85, fine.z), far);
    // clouds: the sharp sparkles go first, a soft bright patch where the sun
    // shines through stays longer
    float clear = 1.0 - uCloud;
    // the rougher the water, the more facets face the sun, each dimmer
    float glint = pow(sunDot, mix(140.0, 260.0, far)) * mix(2.2, 1.3, far) * mix(1.0, 0.45, rough) * sparkle * clear * clear +
                  pow(sunDot, mix(24.0, 6.0, uCloud)) * mix(0.18, 0.03, far) * (1.0 - 0.7 * uCloud);
    glint = min(glint * uGlint * uSunStrength, 1.0);

    vec4 sim = texture2D(uSim, uv);
    float murk = 1.0 - exp(-depth * uMurk);
    vec3 body = mix(uShallow, uDeep, murk);
    // streaks of sediment: a little lighter and browner where it runs
    body = mix(body, vec3(0.52, 0.45, 0.33), sim.g * uSediment);
    // lit from above, a touch of the slope in the body as well
    float sunLight = mix(1.0, 0.25, uCloud) * min(uSunStrength, 1.5);
    body *= mix(0.9, 0.85, sunLight) + 0.25 * sunLight * dot(n, normalize(vec3(uSun.x, 1.5, uSun.z)));

    // foam, from the simulation only (breaking water feeds it there): the
    // lace breaks it into clumps and threads. A patch has a hard edge, foam
    // or clear water; inside, the thicker the foam the more bubbles, not the
    // brighter. None under a parked car
    float lace = small.z * 0.6 + big.z * 0.4;
    float foamField = sim.r * (0.2 + 1.6 * lace) * uFoamAmount;
    float foamDensity = smoothstep(0.12, 0.17, foamField) * mix(0.4, 1.0, smoothstep(0.17, 0.6, foamField));
    foamDensity *= smoothstep(0.06, 0.12, depth);
    if (uCarObstacles > 0.5) foamDensity *= 1.0 - smoothstep(0.3, 0.7, texture2D(uCars, uv).g);
    float pixel = length(fwidth(vPos.xz));
    vec2 froth = foamBubbles(vPos.xz, flow, t, foamDensity, pixel);
    float foam = froth.x * 0.92;
    // foam is lit like everything else: dimmer under clouds, a little
    // shading from the ripples it lies on, warmer in the sun
    float foamLight = mix(0.62, 0.92, clamp(sunLight, 0.0, 1.0)) *
                      (0.85 + 0.15 * dot(n, normalize(vec3(uSun.x, 1.5, uSun.z))));
    vec3 foamColor = vec3(0.86, 0.86, 0.82) * foamLight * mix(vec3(1.0), 0.6 + 0.5 * uSunColor, 1.0 - uCloud);

    vec3 color = mix(body, sky, fresnel) + glint * uSunColor;
    color = mix(color, foamColor, foam);

    float alpha = mix(uOpacityShallow, max(uOpacityShallow, 0.95), murk);
    alpha = max(alpha, fresnel);
    alpha = max(alpha, foam * 0.95);
    alpha = min(1.0, alpha + 0.5 * glint);

    // the wet edge fades out, as does the edge of the loaded square
    alpha *= smoothstep(0.0, 0.06, depth);
    vec2 edgeDist = min(uv, 1.0 - uv);
    alpha *= smoothstep(0.0, 0.08, min(edgeDist.x, edgeDist.y));

    if (uDebug > 5.5) {
      vec4 car = texture2D(uCars, uv);
      gl_FragColor = vec4(car.g, car.r * (1.0 - car.g), 0.0, max(0.4, car.r) * smoothstep(0.0, 0.06, depth));
      return;
    }
    if (uDebug > 4.5) {
      vec4 ob = texture2D(uObstacle, uv);
      gl_FragColor = vec4(ob.r, ob.g, ob.b, smoothstep(0.0, 0.06, depth));
      return;
    }
    if (uDebug > 0.5) {
      float value = uDebug < 1.5 ? sim.r : uDebug < 2.5 ? sim.g : uDebug < 3.5 ? speed / 4.0
        : 0.5 + wave.x / max(2.0 * (uStandingHeight + uSurgeHeight), 0.01);
      gl_FragColor = vec4(vec3(value), smoothstep(0.0, 0.06, depth));
      return;
    }
    gl_FragColor = vec4(color, alpha * uOpacity);
  }
`,bu=`
  precision highp float;

  uniform sampler2D uState;
  uniform sampler2D uField;
  uniform sampler2D uSim;
  uniform vec2 uFieldTexel;
  uniform float uCell;
  uniform vec2 uUvPerMeter;
  uniform float uDt;
  uniform float uTime;
  uniform float uFlowSpeed;
  uniform float uParticleSpeed;
  // 0 spread evenly over moving water, 1 only where there is foam
  uniform float uParticleFoamBias;
  // the field's corner and size, metres in the scene
  uniform vec2 uOrigin;
  uniform vec2 uSize;
  // 1: air bubbles only where there is foam, 0: over all fast water
  uniform float uBubblesInFoam;

  varying vec2 vUv;

  ${oo}
  ${ir}
  ${sr}
  ${bA}
  ${lr}

  void main() {
    vec4 s = texture2D(uState, vUv);
    float kind = particleKind(vUv);
    vec2 pos = s.xy;
    float age = s.z;
    float life = s.w;
    float carry = uDt * uFlowSpeed * uParticleSpeed;

    if (life > 0.0) {
      vec4 here = texture2D(uField, pos);
      vec2 vel = aroundCars(pos, aroundPole(pos, here.rg));
      vec2 midPos = pos + 0.5 * carry * vel * uUvPerMeter;
      vec2 velMid = aroundCars(midPos, aroundPole(midPos, texture2D(uField, midPos).rg));
      pos += carry * velMid * uUvPerMeter;
      // the gauge's rings rock it out and back; they run in real time, so
      // no flow speed-up
      pos += uDt * ringFlow(uOrigin + pos * uSize, here.b, length(here.rg)) * uUvPerMeter;
      // nothing drifts through the post: out to its edge, to the side it is on
      if (uPole.z > 0.0) {
        vec2 r = uOrigin + pos * uSize - uPole.xy;
        float d = length(r);
        if (d < uPole.z) {
          vec2 n = d > 1e-4 ? r / d : vec2(1.0, 0.0);
          pos = (uPole.xy + n * uPole.z - uOrigin) / uSize;
        }
      }
      // nor through a car: a quarter metre a step out, the way the edge falls;
      // deep inside, where it is flat, the fleck is gone
      bool inCar = false;
      if (uCarObstacles > 0.5 && texture2D(uCars, pos).g > 0.5) {
        vec2 g = carSlope(pos);
        float rise = length(g);
        if (rise > 1e-3) pos -= g / rise * 0.25 / uSize;
        else inCar = true;
      }
      vec4 f = texture2D(uField, pos);
      float speed = length(f.rg);
      float fe = texture2D(uField, pos + vec2(uFieldTexel.x, 0.0)).r;
      float fw = texture2D(uField, pos - vec2(uFieldTexel.x, 0.0)).r;
      float fs = texture2D(uField, pos + vec2(0.0, uFieldTexel.y)).g;
      float fn = texture2D(uField, pos - vec2(0.0, uFieldTexel.y)).g;
      // 1/s; positive where the flow converges
      float converging = clamp(-((fe - fw) + (fs - fn)) / (2.0 * uCell), 0.0, 2.0);
      float slow = mix(0.25, 1.0, smoothstep(0.1, 1.2, speed));
      age += uDt / life * slow / (1.0 + converging);
      bool off = pos.x < 0.0 || pos.y < 0.0 || pos.x > 1.0 || pos.y > 1.0;
      if (age >= 1.0 || off || inCar || f.a < 0.5 || f.b < 0.01) life = 0.0;
    }

    if (life <= 0.0) {
      vec2 seed = vUv * 1931.7 + vec2(fract(uTime * 0.1373), fract(uTime * 0.2917)) * 113.0;
      vec2 p = vec2(hash12(seed), hash12(seed + 19.19));
      vec4 f = texture2D(uField, p);
      float speed = length(f.rg);
      // more where more water flows (depth times speed, m²/s)
      float even = mix(0.1, 1.0, smoothstep(0.02, 0.4, f.b * speed));
      float inFoam = smoothstep(0.08, 0.5, texture2D(uSim, p).r);
      float accept = mix(even, inFoam, uParticleFoamBias);
      // seconds, times a factor per kind
      float lifeScale = 1.0;
      if (kind > 3.5) {
        // oil sheen: only on slow water deeper than 3 cm, lingers
        accept = (1.0 - smoothstep(0.15, 0.5, speed)) * step(0.03, f.b);
        lifeScale = 2.5;
      } else if (kind > 2.5) {
        // air bubbles: only where the water runs fast, short lived
        accept = smoothstep(0.8, 2.5, speed) * mix(1.0, inFoam, uBubblesInFoam);
        lifeScale = 0.3;
      } else if (kind > 1.5) {
        // leaves: as debris, a little longer
        lifeScale = 1.5;
      }
      bool wet = f.a > 0.5 && f.b > 0.02
        && (uCarObstacles < 0.5 || texture2D(uCars, p).g < 0.5);
      pos = p;
      age = 0.0;
      life = wet && hash12(seed + 7.77) < accept ? mix(3.0, 8.0, hash12(seed + 3.33)) * lifeScale : 0.0;
    }

    gl_FragColor = vec4(pos, age, life);
  }
`,Su=`
  attribute vec2 aRef;
  uniform sampler2D uState;
  uniform sampler2D uField;
  uniform sampler2D uLevel;
  uniform vec2 uLevelRes;
  uniform vec2 uOrigin;
  uniform vec2 uSize;
  uniform float uTime;
  uniform float uFlowSpeed;
  uniform float uCycle;
  uniform float uHeightScale;
  uniform float uLift;
  uniform vec3 uEye;
  uniform float uParticleSize;
  uniform float uParticleSpeed;
  uniform float uParticleStreak;
  uniform float uParticleRipples;
  uniform float uParticleRippleLength;
  // the foam, to bury what floats in it
  uniform sampler2D uSim;
  uniform float uFoamAmount;
  // drawing buffer, pixels
  uniform vec2 uViewport;
  // how much thick foam lies over the fleck (0 none, 1 thick)
  varying float vBuried;
  // metres along the current (downstream positive) and across, from the fleck
  varying vec2 vLocal;
  varying vec2 vHalf;
  // length of the wake, metres (0: none), and how much it shows here
  varying float vWake;
  varying float vRippleAlpha;
  varying float vAlpha;
  varying float vShade;
  // 0 foam, 1 debris, 2 leaf, 3 air bubble, 4 oil sheen; a per particle
  // random number for its shape
  varying float vKind;
  varying float vSeed;
  // 0 born, 1 gone
  varying float vAge;
  // the shape's turn, radians: random, and spinning slowly
  varying float vTurn;
  // for an oil film's stretching: the fragment and the fleck's centre (scene
  // metres), the current's direction, and the water's depth and speed there
  varying vec2 vWorld;
  varying vec2 vCentre;
  varying vec2 vDir;
  varying vec2 vWater;
  ${SA}
  ${oo}
  ${ir}
  ${sr}
  ${bA}

  // the water level between cell centres; the texture is a float one,
  // which not every device filters, so by hand
  float levelAt(vec2 uv) {
    vec2 t = uv * uLevelRes - 0.5;
    vec2 b = floor(t);
    vec2 fr = t - b;
    vec2 texel = 1.0 / uLevelRes;
    vec2 c = (b + 0.5) * texel;
    float l00 = texture2D(uLevel, c).r;
    float l10 = texture2D(uLevel, c + vec2(texel.x, 0.0)).r;
    float l01 = texture2D(uLevel, c + vec2(0.0, texel.y)).r;
    float l11 = texture2D(uLevel, c + texel).r;
    return mix(mix(l00, l10, fr.x), mix(l01, l11, fr.x), fr.y);
  }

  void main() {
    vec4 s = texture2D(uState, aRef);
    if (s.w <= 0.0) {
      // an empty slot: outside the clip volume
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vAlpha = 0.0;
      return;
    }
    vec2 uv = s.xy;
    vec4 f = texture2D(uField, uv);
    // streak and wake point along the current bent around the gauge and cars
    vec2 vel = aroundCars(uv, aroundPole(uv, f.rg));
    float speed = length(vel);
    vec2 dir = speed > 0.01 ? vel / speed : vec2(1.0, 0.0);
    vec2 side = vec2(-dir.y, dir.x);
    vec2 centre = uOrigin + uv * uSize;
    float y = (levelAt(uv) + surfaceWave(centre, 2.5).x) * uHeightScale + uLift;

    // pixels per metre here: a fleck is at least MIN_PX wide on screen, and
    // as much fainter as it had to grow, so far off the water keeps its
    // flecks without turning white
    mat4 mvp = projectionMatrix * modelViewMatrix;
    vec4 c0 = mvp * vec4(centre.x, y, centre.y, 1.0);
    vec4 c1 = mvp * vec4(centre.x + side.x, y, centre.y + side.y, 1.0);
    vec2 px = (c1.xy / c1.w - c0.xy / c0.w) * 0.5 * uViewport;
    float pxPerM = max(length(px), 1e-3);
    // each slot keeps its kind (the same as in the step shader)
    float kind = particleKind(aRef);
    bool isDebris = kind > 0.5 && kind < 1.5;
    bool isLeaf = kind > 1.5 && kind < 2.5;
    bool isBubble = kind > 2.5 && kind < 3.5;
    bool isOil = kind > 3.5;
    float turnHash = fract(sin(dot(aRef, vec2(12.9898, 78.233))) * 43758.5453);
    float wakeHash = fract(sin(dot(aRef, vec2(39.3468, 11.1357))) * 24634.6345);
    // foam a little larger, debris smaller, leaves larger, air bubbles small
    // (their ring fills 0.6 of the quad, the rest is room to pop), oil sheen
    // a patch of about 1.5 m
    float kindSize = isOil ? 14.0 : isBubble ? 1.4 : isLeaf ? 1.4 : isDebris ? 0.8 : 1.3;
    // sizes from half to twice the knob, many small, few large; oil patches
    // closer to one size
    float sizeHash = fract(sin(dot(aRef, vec2(63.7264, 10.873))) * 37518.9431);
    float spread = isOil ? mix(0.7, 1.3, sizeHash) : mix(0.5, 2.0, sizeHash * sizeHash);
    float size = uParticleSize * kindSize * spread;
    float width = max(size, 1.5 / pxPerM);
    float grown = width / size;

    float halfWidth = 0.5 * width;
    // only foam and debris blur into streaks; a leaf keeps its outline, an
    // air bubble stays round, an oil sheen spreads flat
    bool streaks = !isLeaf && !isBubble && !isOil;
    float streak = streaks ? 0.5 * speed * uFlowSpeed * uParticleSpeed * uParticleStreak : 0.0;
    float halfLength = halfWidth + streak;

    // the wake: longer on faster water; none on still water
    float moving = smoothstep(0.15, 1.0, speed);
    // only a share (PARTICLE_WAKE_SHARE) of the particles draws a wake: on
    // every one the V's added up to a herringbone over the whole street.
    // Air bubbles and oil sheen draw none
    bool wakes = uParticleRipples > 0.0 && wakeHash < ${Si} && !isBubble && !isOil;
    float wake = wakes ? uParticleRippleLength * mix(0.6, 1.4, smoothstep(0.5, 3.0, speed)) * moving : 0.0;
    float ring = wake > 0.0 ? halfWidth * 3.5 : 0.0;
    float back = max(halfLength, ring) + wake;
    float front = max(halfLength, ring);
    float across = max(max(halfWidth, ring), wake * 0.42);
    vec2 local = vec2(mix(-back, front, 0.5 * (position.x + 1.0)), position.y * across);
    // room around an oil film for the rings to stretch it into
    if (isOil) local *= 1.6;
    vec2 xz = centre + dir * local.x + side * local.y;
    vWorld = xz;
    vCentre = centre;
    vDir = dir;
    vWater = vec2(f.b, speed);
    vec3 p = vec3(xz.x, y, xz.y);
    vLocal = local;
    vHalf = vec2(halfLength, halfWidth);
    vWake = wake;

    // fade in and out over a sixth of the life each, out on very shallow water
    float age = s.z;
    // (air bubbles pop at the end instead, see the fragment shader)
    float fade = smoothstep(0.0, 0.15, age) * (1.0 - smoothstep(isBubble ? 0.97 : 0.8, 1.0, age));
    vAlpha = fade * smoothstep(0.01, 0.05, f.b) / grown;
    // ripples finer than a pixel would only flicker
    float pxPerRipple = pxPerM * uParticleRippleLength * 0.12;
    vRippleAlpha = vAlpha * grown * uParticleRipples * moving * smoothstep(1.5, 4.0, pxPerRipple);
    vKind = kind;
    vAge = age;
    vBuried = smoothstep(0.2, 0.6, texture2D(uSim, uv).r * uFoamAmount);
    // debris and leaves spin on the current, foam and oil turn slowly, an air
    // bubble keeps its highlight where it is
    float spin = (fract(turnHash * 13.7 + sizeHash * 5.3) - 0.5) * (isDebris || isLeaf ? 1.6 : 0.5);
    vTurn = isBubble ? 0.0 : turnHash * 6.2831853 + spin * uTime;
    vSeed = fract(turnHash * 7.31 + wakeHash * 3.17);
    vShade = mix(0.78, 1.0, fract(aRef.x * 97.13 + aRef.y * 31.71));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,Fu=`
  precision highp float;
  uniform float uParticleBrightness;
  uniform vec3 uSunColor;
  uniform vec3 uSkyHorizon;
  uniform vec3 uDeep;
  uniform float uCloud;
  varying vec2 vLocal;
  varying vec2 vHalf;
  varying float vWake;
  varying float vRippleAlpha;
  varying float vAlpha;
  varying float vShade;
  varying float vKind;
  varying float vSeed;
  varying float vAge;
  varying float vTurn;
  varying vec2 vWorld;
  varying vec2 vCentre;
  varying vec2 vDir;
  varying vec2 vWater;
  varying float vBuried;
  ${lr}

  float h1(float n) {
    return fract(sin(n) * 43758.5453);
  }

  // foam: three or four soft bubbles clumped together, each fleck its own
  // arrangement, with a fine speckle of lighter and darker bubbles inside.
  // It dissolves over its life: from a third of it on the bubbles burst one
  // by one, the others shrink, and holes open up inside
  vec2 foamFleck(vec2 q) {
    float dissolve = smoothstep(0.3, 1.0, vAge);
    float mask = 0.0;
    // two to six bubbles, clumped tight or spread loosely
    float count = 2.0 + floor(h1(vSeed * 5.3) * 5.0);
    float spread = mix(0.55, 1.1, h1(vSeed * 8.9));
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      vec2 c = (vec2(h1(vSeed * 91.7 + fi * 3.1), h1(vSeed * 47.3 + fi * 5.7)) - 0.5) * spread;
      float r = mix(0.22, 0.5, h1(vSeed * 13.1 + fi * 7.9)) * (1.0 - 0.45 * dissolve);
      float on = fi < count ? 1.0 : 0.0;
      // each bubble bursts at its own moment
      float burst = mix(0.45, 1.0, h1(vSeed * 29.3 + fi * 2.3));
      on *= 1.0 - smoothstep(burst - 0.08, burst, vAge);
      mask = max(mask, smoothstep(r, r * 0.45, length(q - c)) * on);
    }
    vec2 cell = floor(q * 4.0 + vSeed * 17.0);
    float cellHash = h1(dot(cell, vec2(7.1, 13.7)));
    float speckle = 0.82 + 0.18 * cellHash;
    // holes where small bubbles have popped
    mask *= smoothstep(dissolve * 0.8 - 0.05, dissolve * 0.8 + 0.05, cellHash);
    return vec2(mask, speckle);
  }

  // debris: a narrow, ragged sliver, as a bit of leaf or twig
  vec2 debrisFleck(vec2 q) {
    q.y *= mix(1.3, 2.6, h1(vSeed * 6.1));
    float angle = atan(q.y, q.x);
    float ragged = 0.85 + 0.15 * sin(angle * 3.0 + vSeed * 20.0) + 0.08 * sin(angle * 7.0 + vSeed * 9.0);
    float mask = smoothstep(ragged, ragged * 0.7, length(q));
    return vec2(mask, mix(0.75, 1.15, h1(vSeed * 3.7)));
  }

  // a leaf: a pointed oval along x, a short stalk at one end; y of the
  // result 1 on the blade, darker along the midrib
  vec2 leafFleck(vec2 q) {
    float x = q.x * 1.15;
    // half width of the blade at x, pointed at both ends
    float halfW = 0.42 * mix(0.8, 1.2, h1(vSeed * 4.3)) * pow(max(0.0, 1.0 - x * x), 0.75);
    float blade = smoothstep(halfW, halfW * 0.75, abs(q.y)) * step(abs(x), 1.0);
    float stalk = smoothstep(0.05, 0.02, abs(q.y)) * step(-1.15, q.x) * step(q.x, -0.8);
    float midrib = smoothstep(0.06, 0.02, abs(q.y)) * step(abs(x), 0.9);
    return vec2(max(blade, stalk), 1.0 - 0.35 * max(midrib, stalk));
  }

  // muted autumn colours: yellow, orange, red-brown, a few still green
  vec3 leafColor() {
    float pick = h1(vSeed * 17.9);
    vec3 c = pick < 0.3 ? vec3(0.62, 0.5, 0.17)
      : pick < 0.6 ? vec3(0.6, 0.32, 0.11)
      : pick < 0.85 ? vec3(0.45, 0.16, 0.09)
      : vec3(0.32, 0.38, 0.15);
    return c * mix(0.8, 1.1, h1(vSeed * 2.9));
  }

  // an air bubble: a thin clear ring reflecting the sky with a bright dot on
  // it, nearly see-through inside; at the end of its life it swells and
  // bursts. x: ring and dot alpha, y: how much of it is the bright dot
  vec2 bubble(vec2 q) {
    float pop = smoothstep(0.88, 1.0, vAge);
    float radius = 0.6 * (1.0 + 0.6 * pop);
    float r = length(q);
    float ring = smoothstep(0.16, 0.0, abs(r - radius) / radius) * 0.75;
    float inside = smoothstep(radius, radius * 0.8, r) * 0.08;
    float spot = smoothstep(0.2 * radius, 0.08 * radius, length(q - vec2(0.3, -0.3) * radius));
    float a = max(max(ring, inside), spot) * (1.0 - pop);
    return vec2(a, spot);
  }

  // an oil sheen: a soft, ragged patch with thin-film colour bands that
  // wander across it. xyz the colour, w the alpha
  vec4 oilSheen(vec2 q) {
    // an oval smear, its outline wobbling
    q.y *= mix(1.2, 1.8, h1(vSeed * 3.3));
    float angle = atan(q.y, q.x);
    float ragged = 0.8 + 0.12 * sin(angle * 2.0 + vSeed * 31.0) + 0.08 * sin(angle * 5.0 + vSeed * 13.0);
    float r = length(q) / ragged;
    float mask = smoothstep(1.0, 0.15, r);
    // film thickness: wavy swirls across the patch rather than rings around
    // its centre, drifting slowly over its life
    float t = 0.5 * r
      + 0.45 * sin(q.x * 3.1 + vSeed * 9.0 + vAge * 2.0) * sin(q.y * 2.3 - vSeed * 5.0)
      + 0.2 * sin((q.x + q.y) * 6.0 + vSeed * 3.0)
      + vSeed;
    vec3 film = 0.55 + 0.45 * cos(6.2831853 * (t + vec3(0.0, 0.33, 0.67)));
    return vec4(film, mask * 0.2);
  }

  void main() {
    vec2 local = vLocal;
    if (vKind > 3.5) {
      // an oil film stretched and squeezed by the gauge's rings: its colour
      // is the film's from where the water was before the ring came
      vec2 shift = ringShift(vWorld, vWater.x, vWater.y) - ringShift(vCentre, vWater.x, vWater.y);
      local -= vec2(dot(shift, vDir), dot(shift, vec2(-vDir.y, vDir.x)));
    }
    vec2 q = local / vHalf;
    float cs = cos(vTurn);
    float sn = sin(vTurn);
    q = mat2(cs, -sn, sn, cs) * q;
    bool isDebris = vKind > 0.5 && vKind < 1.5;
    bool isLeaf = vKind > 1.5 && vKind < 2.5;
    bool isBubble = vKind > 2.5 && vKind < 3.5;
    bool isOil = vKind > 3.5;

    // in the sun a little warmer and brighter
    vec3 sunTint = mix(vec3(1.0), 0.6 + 0.5 * uSunColor, 1.0 - uCloud);
    vec3 fleckColor;
    float fleckMask;
    if (isOil) {
      vec4 oil = oilSheen(q);
      fleckColor = oil.rgb;
      fleckMask = oil.a;
    } else if (isBubble) {
      vec2 b = bubble(q);
      fleckColor = mix(uSkyHorizon, vec3(1.0), 0.35 + 0.65 * b.y);
      fleckMask = b.x;
    } else if (isLeaf) {
      vec2 leaf = leafFleck(q);
      fleckColor = leafColor() * leaf.y * sunTint;
      fleckMask = leaf.x * 1.1;
    } else if (isDebris) {
      vec2 d = debrisFleck(q);
      // dark brown to grey-brown
      fleckColor = mix(vec3(0.2, 0.15, 0.09), vec3(0.27, 0.25, 0.2), h1(vSeed * 11.3)) * d.y * sunTint;
      fleckMask = d.x * 1.15;
    } else {
      vec2 foam = foamFleck(q);
      fleckColor = vec3(0.93, 0.92, 0.87) * vShade * foam.y * sunTint;
      fleckMask = foam.x;
    }
    // in thick foam debris, leaves and oil lie under the bubbles, an air
    // bubble is part of the foam, and foam flecks take its light
    vec3 foamLit = vec3(0.86, 0.86, 0.82) * mix(0.62, 0.92, 1.0 - 0.75 * uCloud) * sunTint;
    float fleckA = vAlpha * fleckMask * uParticleBrightness;
    if (isBubble) {
      fleckA *= 1.0 - vBuried;
    } else if (isDebris || isLeaf || isOil) {
      fleckColor = mix(fleckColor, foamLit, 0.65 * vBuried);
      fleckA *= 1.0 - 0.45 * vBuried;
    } else {
      fleckColor = mix(fleckColor, foamLit * vShade, vBuried);
    }

    float ripple = 0.0;
    if (vWake > 0.0) {
      float lambda = vWake * 0.12;
      float behind = -vLocal.x - 0.5 * vHalf.x;
      float across = abs(vLocal.y);
      if (behind > 0.0) {
        // distance outside (+) or inside (-) the arm of the V
        float arm = across - behind * 0.354;
        float decay = pow(max(0.0, 1.0 - behind / vWake), 1.5) * smoothstep(0.0, 2.0 * lambda, behind);
        // crests run along the arm, mostly on its inner side
        float crests = sin(6.2831853 * arm / lambda) * exp(-abs(arm + lambda) / (1.6 * lambda));
        ripple += crests * decay;
      }
      float r = length(vec2(vLocal.x, vLocal.y));
      float ringR = r - 1.2 * vHalf.y;
      // one soft swell around the fleck; several rings read as raindrops
      ripple += sin(6.2831853 * ringR / (0.6 * lambda)) * exp(-max(ringR, 0.0) / (0.5 * lambda)) * step(0.0, ringR) * 0.25;
    }
    float rippleA = abs(ripple) * vRippleAlpha * 0.45 * (1.0 - vBuried);

    vec3 rippleColor = ripple > 0.0 ? uSkyHorizon : uDeep * 0.6;

    float a = fleckA + rippleA * (1.0 - fleckA);
    if (a < 0.003) discard;
    vec3 color = (fleckColor * fleckA + rippleColor * rippleA * (1.0 - fleckA)) / a;
    gl_FragColor = vec4(color, min(a, 1.0));
  }
`})))()}var Vt,PA,hA,Je,Ru,Mu,yo;function bo(){return(bo=Z((()=>{Vt={flowSpeed:{group:"flow",label:"flow speed ×",value:1.8,min:.5,max:6,step:.1,water:"uFlowSpeed",sim:"uFlowSpeed"},cycle:{group:"flow",label:"flow-map cycle s",value:.9,min:.3,max:3,step:.05,water:"uCycle"},smear:{group:"flow",label:"streak length m",value:1.1,min:0,max:3,step:.05,water:"uSmear"},roughness:{group:"flow",label:"roughness",value:1.5,min:.2,max:4,step:.05,water:"uRoughness"},turbulence:{group:"flow",label:"churn m",value:.9,min:0,max:3,step:.05,water:"uTurbulence"},waveHeight:{group:"waves",label:"height",value:1.35,min:0,max:3,step:.05,water:"uWaveHeight"},waveLength:{group:"waves",label:"length m",value:4.5,min:1.5,max:15,step:.1,water:"uWaveLength"},waveTempo:{group:"waves",label:"tempo ×",value:1,min:0,max:4,step:.05,water:"uWaveTempo"},directional:{group:"waves",label:"follow flow",value:.5,min:0,max:1,step:.05,water:"uDirectional"},flowCell:{group:"waves",label:"flow cell m",value:3,min:1,max:8,step:.25,water:"uFlowCell"},coarseSpeed:{group:"waves",label:"coarse speed ×",value:.25,min:0,max:1,step:.05,water:"uCoarseSpeed"},fineSpeed:{group:"waves",label:"fine speed ×",value:1,min:.2,max:3,step:.05,water:"uFineSpeed"},tilingBySpeed:{group:"waves",label:"denser with speed",value:.12,min:0,max:.5,step:.01,water:"uTilingBySpeed"},rippleBySpeed:{group:"waves",label:"stronger with speed",value:1,min:0,max:3,step:.05,water:"uRippleBySpeed"},standingHeight:{group:"surface",label:"standing waves m",value:.3,min:0,max:1.5,step:.01,water:"uStandingHeight"},standingLength:{group:"surface",label:"standing length ×",value:1,min:.3,max:3,step:.05,water:"uStandingLength"},surgeHeight:{group:"surface",label:"surges m",value:.08,min:0,max:.6,step:.01,water:"uSurgeHeight"},surgeLength:{group:"surface",label:"surge length m",value:2,min:2,max:25,step:.5,water:"uSurgeLength"},gaugeWake:{group:"waves",label:"gauge bow wave",value:2.5,min:0,max:3,step:.1},gaugeRipples:{group:"waves",label:"gauge ripples",value:2,min:0,max:4,step:.1,water:"uGaugeRipples"},bow:{group:"obstacles",label:"bow wave ×",value:1,min:0,max:3,step:.05,water:"uBow"},bowFoam:{group:"obstacles",label:"bow foam",value:.8,min:0,max:2,step:.05,sim:"uBowFoam"},wake:{group:"obstacles",label:"wake waves ×",value:1,min:0,max:3,step:.05,water:"uWake"},wakeFoam:{group:"obstacles",label:"wake foam",value:1,min:0,max:2,step:.05,sim:"uWakeFoam"},opacityShallow:{group:"body",label:"opacity shallow",value:.62,min:0,max:1,step:.01,water:"uOpacityShallow"},murk:{group:"body",label:"murk per m",value:4,min:.5,max:15,step:.1,water:"uMurk"},whitewater:{group:"foam",label:"whitewater",value:.7,min:0,max:1.5,step:.05,water:"uWhitewater"},foamRate:{group:"foam",label:"foam emitters ×",value:.5,min:0,max:4,step:.1,sim:"uFoamRate"},foamAmount:{group:"foam",label:"foam visibility ×",value:.3,min:0,max:3,step:.05,water:"uFoamAmount"},glint:{group:"light",label:"glints ×",value:.4,min:0,max:3,step:.05,water:"uGlint"},sediment:{group:"foam",label:"sediment streaks",value:.35,min:0,max:1,step:.05,water:"uSediment"},particleAmount:{group:"particles",label:"amount",value:.5,min:0,max:1,step:.05},particleSize:{group:"particles",label:"size m",value:.12,min:.03,max:.5,step:.01,water:"uParticleSize"},particleSpeed:{group:"particles",label:"speed ×",value:1,min:0,max:3,step:.05,water:"uParticleSpeed"},particleStreak:{group:"particles",label:"streak s",value:.08,min:0,max:.4,step:.01,water:"uParticleStreak"},particleFoamBias:{group:"particles",label:"in foam lines",value:.8,min:0,max:1,step:.05,water:"uParticleFoamBias"},particleRipples:{group:"particles",label:"ripples",value:.7,min:0,max:2,step:.05,water:"uParticleRipples"},particleRippleLength:{group:"particles",label:"ripple length m",value:1.2,min:.3,max:4,step:.1,water:"uParticleRippleLength"},particleDebris:{group:"particles",label:"debris share",value:.33,min:0,max:1,step:.05,water:"uParticleDebris"},particleLeaves:{group:"particles",label:"leaves share",value:.08,min:0,max:1,step:.01,water:"uParticleLeaves"},particleBubbles:{group:"particles",label:"air bubbles share",value:.15,min:0,max:1,step:.01,water:"uParticleBubbles"},particleOil:{group:"particles",label:"oil sheen share",value:.03,min:0,max:1,step:.01,water:"uParticleOil"},ringPull:{group:"particles",label:"pull by gauge rings",value:4,min:0,max:10,step:.1,water:"uRingPull"},particleBrightness:{group:"particles",label:"opacity",value:.8,min:0,max:1.5,step:.05,water:"uParticleBrightness"},sunStrength:{group:"light",label:"sun strength",value:1,min:0,max:2,step:.05,water:"uSunStrength"},cloudCover:{group:"light",label:"cloud cover",value:.5,min:0,max:1,step:.05,water:"uCloud"},sunAzimuth:{group:"light",label:"sun azimuth °",value:6,min:-180,max:360,step:1},sunElevation:{group:"light",label:"sun elevation °",value:30,min:2,max:90,step:1}},PA={shallow:{label:"shallow",value:"#786b4f",water:"uShallow"},deep:{label:"deep",value:"#333629",water:"uDeep"},skyHorizon:{label:"sky horizon",value:"#d1d9e0",water:"uSkyHorizon"},skyZenith:{label:"sky zenith",value:"#738cb3",water:"uSkyZenith"},sunColor:{label:"sun",value:"#d9d4c7",water:"uSunColor"}},hA={crossWaves:{group:"surface",value:!1,water:"uCrossWaves"},carObstacles:{group:"obstacles",value:!0,water:"uCarObstacles"},obstacleWaves:{group:"obstacles",value:!1,water:"uObstacleWaves",sim:"uObstacleWaves"},bubblesInFoam:{group:"particles",value:!1,water:"uBubblesInFoam"}},Je=(e,t,A)=>"#"+[e,t,A].map(o=>Math.round(o*255).toString(16).padStart(2,"0")).join(""),Ru={Himmel:{skyZenith:Je(.32,.5,.78),skyHorizon:Je(.8,.86,.93),sunColor:Je(1,.97,.9),cloudCover:0},Bewölkt:{skyZenith:Je(.45,.55,.7),skyHorizon:Je(.82,.85,.88),sunColor:Je(.85,.83,.78),cloudCover:.5},Bedeckt:{skyZenith:Je(.58,.61,.66),skyHorizon:Je(.8,.82,.84),sunColor:Je(.5,.5,.48),cloudCover:.9},Morgen:{skyZenith:Je(.36,.45,.66),skyHorizon:Je(.95,.8,.72),sunColor:Je(1,.85,.7),cloudCover:.1},Abend:{skyZenith:Je(.22,.25,.45),skyHorizon:Je(1,.6,.36),sunColor:Je(1,.65,.35),cloudCover:.15}},Mu={water:0,foam:1,sediment:2,speed:3,"surface waves":4,"obstacles (red bow, green wake)":5,"cars (red outline, green soft edge)":6},yo=()=>{const e={debugView:0,sunFollowsView:!0};for(const[t,A]of Object.entries(Vt))e[t]=A.value;for(const[t,A]of Object.entries(PA))e[t]=A.value;for(const[t,A]of Object.entries(hA))e[t]=A.value;return e}})))()}var ur,Fi,Di,Ri,Mi,xi,ki,_i,Li,Ti,Ui,Gi,Pi,Ni,Oi,gr,Hi,Wi,qi,zi,Yi,Ji,FA,ro,xu;function ku(){return(ku=Z((()=>{Pt(),ur=la(),hu(),mu(),Cu(),wu(),vo(),Du(),bo(),Fi=.095,Di=.05,Ri=2,Mi=e=>{const{depth:t,vx:A,vz:o}=e;let r=0;for(let n=0;n<t.length;n++){const l=t[n];l>.02&&(r+=l*Math.hypot(A[n],o[n]))}const a=r/t.length;return Math.min(Ri,Math.max(Di,a/Fi))},xi=.2,ki=.35,_i=.7,Li=.12,Ti=.5,Ui=8,Gi=12,Pi=(e,t)=>{const A=parseInt(t.replace("#","").slice(0,6),16);Number.isNaN(A)||e.setRGB((A>>16&255)/255,(A>>8&255)/255,(A&255)/255)},Ni=e=>e>=18.5?640:800,Oi=2,gr=2048,Hi=1500,Wi=.04,qi=3*Math.PI/180,zi=8*Math.PI/180,Yi=55*Math.PI/180,Ji=0,FA=ca.toHalfFloat,ro=Math.PI/180,xu=e=>{const{map:t,service:A,scenario:o,uvCorrection:r,onLoadingChange:a,onError:n}=e,{acquireSharedThreeScene:l,getMapPlaneHeight:g,hasStandaloneTerrain:f}=e.engine,Q=e.minZoom??16,d=`envirometrics-runoff-water-${String(++Ji)}`,s=t.getCenter(),B=ur.MercatorCoordinate.fromLngLat(s,0),C=B.meterInMercatorCoordinateUnits();let c=!1,i=null,p=null,I=0,h=null,E=performance.now(),w=0,S=0,v=!1;const D=Vr(256),k=Vr(256,{anisotropy:.35,seed:7654321}),G=new Kt(new Uint8Array(4),1,1,Ve);G.needsUpdate=!0;const u={uField:{value:null},uSim:{value:null},uNoise:{value:D},uNoiseDir:{value:k},uOrigin:{value:new Le},uSize:{value:new Le(1,1)},uTime:{value:0},uEye:{value:new _A},uSun:{value:new _A(0,1,0)},uHeightScale:{value:1},uLift:{value:Wi},uOpacity:{value:1},uDebug:{value:0},uShallow:{value:new zt(.47,.42,.31)},uDeep:{value:new zt(.2,.21,.16)},uSkyHorizon:{value:new zt(.83,.87,.9)},uSkyZenith:{value:new zt(.42,.56,.74)},uFlowSpeed:{value:1},uCycle:{value:1},uSmear:{value:0},uRoughness:{value:1},uTurbulence:{value:0},uWhitewater:{value:0},uFoamAmount:{value:1},uGlint:{value:1},uSediment:{value:0},uSunStrength:{value:1},uSunColor:{value:new zt(1,.96,.88)},uWaveHeight:{value:1},uWaveLength:{value:4.5},uWaveTempo:{value:1},uStandingHeight:{value:0},uStandingLength:{value:1},uSurgeHeight:{value:0},uSurgeLength:{value:7},uCloud:{value:0},uOpacityShallow:{value:.62},uMurk:{value:4},uDirectional:{value:1},uFlowCell:{value:3},uCoarseSpeed:{value:.25},uFineSpeed:{value:1},uTilingBySpeed:{value:.12},uRippleBySpeed:{value:1},uCrossWaves:{value:0},uObstacleWaves:{value:0},uBubblesInFoam:{value:0},uCarObstacles:{value:1},uCars:{value:G},uObstacle:{value:null},uBow:{value:1},uWake:{value:1},uRipple:{value:null},uRippleMotion:{value:null},uRippleOrigin:{value:new Le},uRippleSize:{value:64},uRippleTexel:{value:64/Bo},uRippleGain:{value:0},uGaugeRipples:{value:2},uRingPull:{value:4},uParticleSize:{value:.12},uParticleSpeed:{value:1},uParticleStreak:{value:.08},uParticleBrightness:{value:.8},uParticleFoamBias:{value:.8},uParticleRipples:{value:.7},uParticleRippleLength:{value:1.2},uParticleDebris:{value:.33},uParticleLeaves:{value:.08},uParticleBubbles:{value:.15},uParticleOil:{value:.03}},y=new Ft({uniforms:u,vertexShader:vu,fragmentShader:yu,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),b=new ac,F=new co(b,y);F.frustumCulled=!1,F.visible=!1;const x=new cc;x.name=d,x.add(F);const T={uState:{value:null},uField:u.uField,uSim:u.uSim,uFieldTexel:{value:new Le(1,1)},uCell:{value:1},uParticleFoamBias:u.uParticleFoamBias,uOrigin:u.uOrigin,uSize:u.uSize,uPole:{value:new _A},uBubblesInFoam:u.uBubblesInFoam,uCarObstacles:u.uCarObstacles,uCars:u.uCars,uRipple:u.uRipple,uRippleMotion:u.uRippleMotion,uRippleOrigin:u.uRippleOrigin,uRippleSize:u.uRippleSize,uRippleTexel:u.uRippleTexel,uRippleGain:u.uRippleGain,uRingPull:u.uRingPull,uUvPerMeter:{value:new Le(1,1)},uDt:{value:0},uTime:{value:0},uFlowSpeed:u.uFlowSpeed,uParticleSpeed:u.uParticleSpeed,uParticleDebris:u.uParticleDebris,uParticleLeaves:u.uParticleLeaves,uParticleBubbles:u.uParticleBubbles,uParticleOil:u.uParticleOil},N=new Ft({uniforms:T,vertexShader:Xr,fragmentShader:bu,depthTest:!1,depthWrite:!1}),P=()=>new Io(256,256,{type:Jt,format:Ve,minFilter:Bt,magFilter:Bt,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),H=[P(),P()];let W=0,q=!0;const K={uState:{value:null},uField:u.uField,uLevel:{value:null},uLevelRes:{value:new Le(1,1)},uOrigin:u.uOrigin,uSize:u.uSize,uTime:u.uTime,uFlowSpeed:u.uFlowSpeed,uCycle:u.uCycle,uHeightScale:u.uHeightScale,uLift:u.uLift,uEye:u.uEye,uStandingHeight:u.uStandingHeight,uStandingLength:u.uStandingLength,uSurgeHeight:u.uSurgeHeight,uSurgeLength:u.uSurgeLength,uPole:T.uPole,uCarObstacles:u.uCarObstacles,uCars:u.uCars,uRipple:u.uRipple,uRippleMotion:u.uRippleMotion,uRippleOrigin:u.uRippleOrigin,uRippleSize:u.uRippleSize,uRippleTexel:u.uRippleTexel,uRippleGain:u.uRippleGain,uRingPull:u.uRingPull,uSim:u.uSim,uFoamAmount:u.uFoamAmount,uCrossWaves:u.uCrossWaves,uObstacleWaves:u.uObstacleWaves,uObstacle:u.uObstacle,uBow:u.uBow,uWake:u.uWake,uParticleSize:u.uParticleSize,uParticleSpeed:u.uParticleSpeed,uParticleStreak:u.uParticleStreak,uParticleBrightness:u.uParticleBrightness,uViewport:{value:new Le(1,1)},uParticleRipples:u.uParticleRipples,uParticleRippleLength:u.uParticleRippleLength,uParticleDebris:u.uParticleDebris,uParticleLeaves:u.uParticleLeaves,uParticleBubbles:u.uParticleBubbles,uParticleOil:u.uParticleOil,uSkyHorizon:u.uSkyHorizon,uDeep:u.uDeep,uSunColor:u.uSunColor,uCloud:u.uCloud},V=new Ft({uniforms:K,vertexShader:Su,fragmentShader:Fu,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),z=new Kg;z.setAttribute("position",new IA(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),z.setIndex([0,1,2,2,1,3]);const $=new Float32Array(256*256*2);for(let _=0;_<256;_++)for(let L=0;L<256;L++){const O=(_*256+L)*2;$[O]=(L+.5)/256,$[O+1]=(_+.5)/256}z.setAttribute("aRef",new Ac($,2)),z.instanceCount=0;const m=new co(z,V);m.frustumCulled=!1,m.visible=!1,m.renderOrder=1,x.add(m);let ee=0,R=1;const J=()=>{const _=Math.min(1,ee*R);z.instanceCount=Math.round(_*256*256)},te=_=>{ee=Math.min(1,Math.max(0,_)),J()},Ae={uPrev:{value:null},uField:{value:null},uFieldTexel:{value:new Le(1,1)},uUvPerMeter:{value:new Le(1,1)},uCell:{value:1},uSimRes:{value:new Le(1,1)},uDt:{value:0},uTime:{value:0},uFlowSpeed:{value:1},uFoamRate:{value:1},uObstacle:u.uObstacle,uObstacleWaves:u.uObstacleWaves,uCars:u.uCars,uCarObstacles:u.uCarObstacles,uBowFoam:{value:.8},uWakeFoam:{value:1},uWhitewater:u.uWhitewater,uOrigin:u.uOrigin,uSize:u.uSize,uCycle:u.uCycle,uStandingHeight:u.uStandingHeight,uStandingLength:u.uStandingLength,uSurgeHeight:u.uSurgeHeight,uSurgeLength:u.uSurgeLength,uCrossWaves:u.uCrossWaves,uBow:u.uBow,uWake:u.uWake},ue=new Ft({uniforms:Ae,vertexShader:Xr,fragmentShader:Qu,depthTest:!1,depthWrite:!1}),de=(_,L)=>L?_[L]:void 0,fe=La({motion:!0});let he=null,ge=0;const ke=new Le(1,1),rt=(_,L)=>{const O=ur.MercatorCoordinate.fromLngLat({lng:_,lat:L},0);return{x:(O.x-B.x)/C,z:(O.y-B.y)/C}},Xe=_=>{if(c)return;if(!_){he&&(ge=Gi),he=null,fe.clearObstacle(),T.uPole.value.set(0,0,0);return}const L=rt(_[0],_[1]),O=!he||Math.hypot(L.x-he.x,L.z-he.z)>Ti;he=L,fe.setObstacle(L.x,L.z,xi),T.uPole.value.set(L.x,L.z,ki),O&&(fe.follow(L.x,L.z,.25),fe.drop(L.x,L.z,_i,Li),t.triggerRepaint())},at=(_,L)=>{if(!he&&ge<=0){u.uRippleGain.value=0;return}he||(ge-=L),he&&fe.follow(he.x,he.z,.25);const O=u.uField.value;O?(ke.copy(u.uSize.value),fe.setCurrent({texture:O,origin:u.uOrigin.value,sizeMeters:ke})):fe.setCurrent(null),fe.advance(_,L),u.uRipple.value=fe.texture(),u.uRippleMotion.value=fe.motionTexture(),u.uRippleOrigin.value.copy(fe.origin),u.uRippleGain.value=Ui*u.uGaugeRipples.value},Ue={followsView:!0,azimuthDeg:6,elevationDeg:30},ct=(_,L)=>{if(_==="debugView")u.uDebug.value=Number(L);else if(_==="sunFollowsView")Ue.followsView=!!L;else if(_==="sunAzimuth")Ue.azimuthDeg=Number(L);else if(_==="sunElevation")Ue.elevationDeg=Number(L);else if(_==="particleAmount")te(Number(L));else if(_==="gaugeWake")fe.setObstacleWake(.004*Number(L));else if(_ in hA){const O=hA[_],j=de(u,O.water);j&&(j.value=L?1:0),_==="carObstacles"&&(v=!0)}else if(_ in PA){const O=PA[_],j=de(u,O.water);j?.value instanceof zt&&Pi(j.value,String(L))}else if(_ in Vt){const O=Vt[_],j=de(u,O.water),ne=de(Ae,O.sim);j&&(j.value=Number(L)),ne&&(ne.value=Number(L))}t.triggerRepaint()},ft={...yo(),...e.params};for(const _ of Object.keys(ft))ct(_,ft[_]);const At=new bl,et=new co(new yl(2,2),ue);et.frustumCulled=!1,At.add(et);const ht=new fa(-1,1,1,-1,0,1);let X=null,me=0,U=!1;const ie=(_,L)=>{X?.forEach(j=>j.dispose());const O=()=>new Io(_,L,{type:Ct,format:Ve,minFilter:ot,magFilter:ot,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});X=[O(),O()],me=0,U=!0,Ae.uSimRes.value.set(_,L)};let re=null,ce=null;const se=_=>{const{cols:L,rows:O,depth:j,level:ne}=_,Ie=new Float32Array(L*O);for(let _e=0;_e<O;_e++)for(let xe=0;xe<L;xe++){const oe=_e*L+xe;if(j[oe]>0){Ie[oe]=ne[oe];continue}let Se=0,We=0;for(let Ze=-1;Ze<=1;Ze++){const It=_e+Ze;if(!(It<0||It>=O))for(let gt=-1;gt<=1;gt++){const Fe=xe+gt;if(Fe<0||Fe>=L)continue;const qe=It*L+Fe;j[qe]<=0||(Se+=ne[qe],We++)}}Ie[oe]=We?Se/We:ne[oe]}const Ce=new Kt(Ie,L,O,sA,Jt);return Ce.minFilter=Bt,Ce.magFilter=Bt,Ce.wrapS=Gt,Ce.wrapT=Gt,Ce.flipY=!1,Ce.generateMipmaps=!1,Ce.needsUpdate=!0,Ce},Re=(_,L,O)=>{const j=new Kt(_,L,O,Ve,Ct);return j.minFilter=ot,j.magFilter=ot,j.wrapS=Gt,j.wrapT=Gt,j.flipY=!1,j.generateMipmaps=!1,j.needsUpdate=!0,j},be=du();let Ee=null,He=null,je="",$e=!0,Ge=0;const ut=_=>{if(u.uCarObstacles.value<.5||!i)return;const L=(Me.layer.getRuntimes?.()??[]).filter(Ie=>!Ie.renderAsOverlay&&Ie.providesTerrain===!0),O=L.map(Ie=>`${Ie.id}:${String(Ie.mapStyleProjectionVersion?.()??0)}`).join("|");if(He===i&&O===je&&!$e)return;const j=performance.now();if(He===i&&j-Ge<Hi)return;Ge=j,$e=!1,je=O;const ne=be.render(_,L.map(Ie=>Ie.root),F,i,u.uHeightScale.value);ne&&(Ee?.texture.dispose(),Ee=ne,He=i,u.uCars.value=ne.texture,v=!0,console.debug("[RUNOFF WATER] cars",{cells:ne.count,meshes:L.length}))};let Te=null,dt=null;const mt=()=>{if(u.uObstacleWaves.value<.5||!i||dt===i&&!v)return;dt=i,v=!1;const _=Ee&&He===i&&u.uCarObstacles.value>.5?{...i,depth:Ee.depth}:i;Te?.dispose(),Te=Re(Bu(_),i.cols,i.rows),u.uObstacle.value=Te},Rt=_=>{i=_;const{cols:L,rows:O,cell:j}=_,ne=L*O,Ie=new Uint16Array(ne*4);for(let oe=0;oe<ne;oe++){const Se=_.depth[oe]>0;Ie[oe*4]=FA(Se?_.vx[oe]:0),Ie[oe*4+1]=FA(Se?_.vz[oe]:0),Ie[oe*4+2]=FA(_.depth[oe]),Ie[oe*4+3]=FA(Se?1:0)}re?.dispose(),re=Re(Ie,L,O);const Ce=L*j,_e=O*j;u.uField.value=re,u.uOrigin.value.set(_.x0,_.z0),u.uSize.value.set(Ce,_e),Ae.uField.value=re,Ae.uFieldTexel.value.set(1/L,1/O),Ae.uUvPerMeter.value.set(1/Ce,1/_e),Ae.uCell.value=j,ce?.dispose(),ce=se(_),K.uLevel.value=ce,K.uLevelRes.value.set(L,O),T.uUvPerMeter.value.set(1/Ce,1/_e),T.uFieldTexel.value.set(1/L,1/O),T.uCell.value=j,q=!0;const xe=Math.min(Oi,gr/L,gr/O);ie(Math.round(L*xe),Math.round(O*xe)),vt(_),R=Mi(_),J(),F.visible=!0,m.visible=!0,t.triggerRepaint()},vt=_=>{const{cols:L,rows:O,cell:j,x0:ne,z0:Ie,depth:Ce,level:_e}=_,xe=L*O,oe=new Int32Array(xe).fill(-1),Se=new Uint8Array(xe);for(let Fe=0;Fe<O;Fe++)for(let qe=0;qe<L;qe++)if(!(Ce[Fe*L+qe]<=0))for(let Pe=-1;Pe<=1;Pe++){const nt=Fe+Pe;if(!(nt<0||nt>=O))for(let pt=-1;pt<=1;pt++){const Et=qe+pt;Et<0||Et>=L||(Se[nt*L+Et]=1)}}let We=0;for(let Fe=0;Fe<xe;Fe++)Se[Fe]&&(oe[Fe]=We++);const Ze=new Float32Array(We*3),It=new Float32Array(We);for(let Fe=0;Fe<O;Fe++)for(let qe=0;qe<L;qe++){const Pe=Fe*L+qe,nt=oe[Pe];if(nt<0)continue;let pt=_e[Pe];if(Ce[Pe]<=0){let Et=0,$t=0;for(let So=-1;So<=1;So++){const Fo=Fe+So;if(!(Fo<0||Fo>=O))for(let Do=-1;Do<=1;Do++){const Ro=qe+Do;if(Ro<0||Ro>=L)continue;const Ua=Fo*L+Ro;Ce[Ua]<=0||(Et+=_e[Ua],$t++)}}pt=$t?Et/$t:_e[Pe]}Ze[nt*3]=ne+(qe+.5)*j,Ze[nt*3+1]=pt,Ze[nt*3+2]=Ie+(Fe+.5)*j,It[nt]=Ce[Pe]}const gt=[];for(let Fe=0;Fe<O-1;Fe++)for(let qe=0;qe<L-1;qe++){const Pe=Fe*L+qe,nt=oe[Pe],pt=oe[Pe+1],Et=oe[Pe+L],$t=oe[Pe+L+1];nt<0||pt<0||Et<0||$t<0||Ce[Pe]<=0&&Ce[Pe+1]<=0&&Ce[Pe+L]<=0&&Ce[Pe+L+1]<=0||gt.push(nt,Et,pt,pt,Et,$t)}b.dispose(),b.setAttribute("position",new IA(Ze,3)),b.setAttribute("aDepth",new IA(It,1)),b.setIndex(We>65535?new IA(new Uint32Array(gt),1):new IA(new Uint16Array(gt),1)),b.computeBoundingSphere()},Mt=()=>{if(c)return;const _=t.getZoom();if(_<Q)return;const L=t.getCenter(),O=Ni(_);if(p){const[ne,Ie]=p,Ce=111320,_e=Ce*Math.cos(Ie*Math.PI/180),xe=(L.lng-ne)*_e,oe=(L.lat-Ie)*Ce;if(Math.max(Math.abs(xe),Math.abs(oe))<I*.25&&O===I)return}p=[L.lng,L.lat],I=O,h?.abort();const j=new AbortController;h=j,a?.(!0),Eu({service:A,scenario:o,lng:L.lng,lat:L.lat,sizeM:O,originMercX:B.x,originMercY:B.y,mercPerMeter:C,...r?{uvCorrection:r}:{},signal:j.signal}).then(ne=>{c||h!==j||(Rt(ne),console.debug("[RUNOFF WATER] field",{cols:ne.cols,rows:ne.rows,cell:ne.cell,maxSpeed:ne.maxSpeed,wetShare:ne.wetShare}))}).catch(ne=>{j.signal.aborted||c||(p=null,n?.(ne))}).finally(()=>{h===j&&a?.(!1)})},Nt=()=>{const _=t.getTerrain(),L=!_&&f(t),O=_?_.exaggeration??1:L?1:0,j=L?g(t):0;u.uHeightScale.value=O,F.position.y!==-j&&(F.position.y=-j,F.updateMatrixWorld())},M=new Hr,Y=new LA,ae=new LA,le=_=>{if(!Ue.followsView){const oe=Ue.azimuthDeg*ro,Se=Ue.elevationDeg*ro;u.uSun.value.set(Math.sin(oe)*Math.cos(Se),Math.sin(Se),-Math.cos(oe)*Math.cos(Se))}const L=_.renderCamera;if(F.updateMatrixWorld(),M.copy(L.projectionMatrix).multiply(L.matrixWorldInverse).multiply(F.matrixWorld).invert(),Y.set(0,0,1,0).applyMatrix4(M),Math.abs(Y.w)<1e-12)return;const O=u.uEye.value;O.set(Y.x/Y.w,Y.y/Y.w,Y.z/Y.w),ae.set(0,0,0,1).applyMatrix4(M);const j=ae.x/ae.w-O.x,ne=ae.y/ae.w-O.y,Ie=ae.z/ae.w-O.z;if(!Ue.followsView)return;const Ce=Math.atan2(Ie,j)+Ue.azimuthDeg*ro,_e=Math.atan2(-ne,Math.hypot(j,Ie)),xe=Math.min(Yi,Math.max(zi,_e-qi));u.uSun.value.set(Math.cos(Ce)*Math.cos(xe),Math.sin(xe),Math.sin(Ce)*Math.cos(xe)).normalize()},Be=new LA,Qe=(_,L)=>{if(!X)return;const O=_.getContext(),j=O.getParameter(O.VIEWPORT),ne=_.getRenderTarget(),Ie=_.autoClear;if(_.autoClear=!1,U){for(const Se of X)_.setRenderTarget(Se),_.setClearColor(0,0),_.clear(!0,!1,!1);U=!1}const Ce=X[me],_e=X[1-me];if(Ae.uPrev.value=Ce.texture,Ae.uDt.value=L,Ae.uTime.value=w,_.setRenderTarget(_e),_.render(At,ht),me=1-me,q){for(const Se of H)_.setRenderTarget(Se),_.setClearColor(0,0),_.clear(!0,!1,!1);q=!1}const xe=H[W],oe=H[1-W];T.uState.value=xe.texture,T.uDt.value=L,T.uTime.value=w,et.material=N,_.setRenderTarget(oe),_.render(At,ht),et.material=ue,W=1-W,K.uState.value=oe.texture,_.setRenderTarget(ne),_.state.viewport(Be.set(j[0],j[1],j[2],j[3])),_.autoClear=Ie,u.uSim.value=_e.texture},ve={id:d,originLngLat:[s.lng,s.lat],root:x,providesTerrain:!1,receivesMapStyleTexture:!1,renderAsOverlay:!0,update:()=>{},renderOverlay:(_,L)=>{if(!F.visible||!i||t.getZoom()<Q)return;const O=performance.now(),j=Math.min(.05,Math.max(0,(O-E)/1e3));E=O,w+=j,u.uTime.value=w,Nt(),le(L);const ne=_.getContext();K.uViewport.value.set(ne.drawingBufferWidth,ne.drawingBufferHeight),ut(_),mt(),j>0&&(at(_,j),Qe(_,j)),_.render(x,L.renderCamera)},dispose:()=>{}},Me=l(t);Me.layer.addRuntime(ve);const we=()=>{$e=!0,Mt()};t.on("moveend",we),Mt();const De=()=>{c||(F.visible&&t.getZoom()>=Q&&t.triggerRepaint(),S=requestAnimationFrame(De))};return S=requestAnimationFrame(De),{setParam:ct,setPole:Xe,destroy:()=>{c=!0,cancelAnimationFrame(S),h?.abort(),t.off("moveend",we),Me.layer.removeRuntime(d),Me.release(),b.dispose(),y.dispose(),ue.dispose(),et.geometry.dispose(),N.dispose(),V.dispose(),z.dispose(),H.forEach(_=>_.dispose()),fe.dispose(),ce?.dispose(),X?.forEach(_=>_.dispose()),re?.dispose(),Te?.dispose(),Ee?.texture.dispose(),be.dispose(),G.dispose(),D.dispose(),k.dispose(),t.triggerRepaint()}}}})))()}var jr,fo,_u,Lu,St;function Tu(){return(Tu=Z((()=>{jr={crossWaves:{de:{label:"Kreuzwellen",info:"An: Wo das Wasser schneller fließt, als eine Welle darin laufen kann (Froude-Zahl über 1), kreuzen sich die stehenden Wellen schräg und die Oberfläche zerfällt in Rauten. Aus: Wellenkämme quer zur Strömung bei jedem Tempo. Auf schnellen Straßen kann es wie ein Waschbrett aussehen."},en:{label:"cross waves",info:"On: where the water runs faster than a wave can travel in it (Froude number above 1), the standing waves cross at an angle and the surface breaks into diamonds. Off: crests straight across the current at any speed. Can look like a washboard on fast streets."}},carObstacles:{de:{label:"Autos umfließen",info:"An: Was im Mesh 0,4 bis 3 m über dem Gelände aus dem Wasser ragt (geparkte Autos, Transporter, Tonnen), ist ein Hindernis: Partikel treiben darum herum statt hindurch. Mit Hinderniswellen an bekommen diese Stellen auch Bugwelle und Heckwellen. Es zählt nur, was das Mesh gerade geladen hat und zeigt."},en:{label:"flow around cars",info:"On: whatever stands 0.4 to 3 m above the ground out of the water in the mesh (parked cars, vans, bins) is an obstacle: particles drift around it instead of through it. With obstacle waves on, these spots get bow and wake waves too. Only what the mesh has loaded and shows right now counts."}},obstacleWaves:{de:{label:"Hinderniswellen",info:"An: Wasser staut sich vor Wänden, auf die es zuläuft, und hinter den Ecken von Hindernissen stehen V-förmige Wellen mit Schaum. Hindernis ist, was im Wassertiefen-Raster trocken ist (Häuser, Mauern, Bordsteine, Inseln); Pfosten und Laternen gehören nicht dazu. Die Bugwelle darf über den Wasserstand der Simulation steigen."},en:{label:"obstacle waves",info:"On: water piles up against walls it runs into, and V-shaped waves with foam stand behind the corners of obstacles. An obstacle is whatever is dry in the depth raster (houses, walls, kerbs, islands); posts and lamp posts are not. The bow wave may rise above the simulation's water level."}},bubblesInFoam:{de:{label:"Luftblasen im Schaum",info:"An: Luftblasen entstehen nur dort, wo Schaum ist, und sammeln sich in den Schaumstreifen. Aus: gleichmäßig über alles schnelle Wasser."},en:{label:"air bubbles in foam",info:"On: air bubbles only appear where there is foam and gather in the foam lines. Off: spread evenly over all fast water."}},bow:{de:{label:"Bugwelle ×",info:"Wie hoch das Wasser vor einer Wand aufläuft, als Faktor auf die Höhe, die sein Tempo hergibt (v²/2g, höchstens 1,2 m)."},en:{label:"bow wave ×",info:"How high the water runs up against a wall, as a factor on the height its speed allows (v²/2g, at most 1.2 m)."}},bowFoam:{de:{label:"Bugschaum",info:"Wie viel Schaum das vor einer Wand aufgestaute schnelle Wasser bildet."},en:{label:"bow foam",info:"How much foam the fast water piled up against a wall makes."}},wake:{de:{label:"Heckwellen ×",info:"Höhe der V-Wellen hinter den Ecken von Hindernissen, als Faktor auf die Höhe der stehenden Wellen."},en:{label:"wake waves ×",info:"Height of the V waves behind the corners of obstacles, as a factor on the standing waves' height."}},wakeFoam:{de:{label:"Heckschaum",info:"Wie viel Schaum an den Ecken von Hindernissen abreißt und als Spur mitgezogen wird."},en:{label:"wake foam",info:"How much foam tears off at the corners of obstacles and is drawn out into a trail."}},flowSpeed:{de:{label:"Fließtempo ×",info:"Faktor auf die Geschwindigkeiten der Simulation für alles, was die Strömung mitnimmt: Kräuselwellen, Schaum, Sediment, rollende Wellen. Ändert nichts daran, wohin das Wasser fließt."},en:{label:"flow speed ×",info:"Factor on the simulation's velocities for everything the current carries: ripples, foam, sediment, surges. Changes nothing about where the water goes."}},cycle:{de:{label:"Musterwechsel alle s",info:"So lange wird eine Kopie der Kräuselwellen mitgezogen, bevor die zweite übernimmt. Kurz: weniger Verzerrung, aber sichtbares Pulsieren. Gilt für das mitgezogene Grundmuster (grobe Kräuselwellen, langsames Wasser)."},en:{label:"flow-map cycle s",info:"How long one copy of the ripples is carried before the other takes over. Short: less stretching, but visible pulsing. Applies to the old flow map (coarse ripples, slow water)."}},smear:{de:{label:"Streifenlänge m",info:"Auf schnellem Wasser (ab etwa 0,4 m/s) wird das mitgezogene Kräuselmuster über diese Länge in Fließrichtung verschmiert, das gibt Strömungsstreifen."},en:{label:"streak length m",info:"On fast water (from about 0.4 m/s) the flow map's ripple pattern is smeared this far along the current, which draws it out into streaks."}},roughness:{de:{label:"Rauigkeit",info:"Stärke der kleinen und feinen Kräuselwellen. Mehr: unruhigere Oberfläche, mehr Glitzerpunkte."},en:{label:"roughness",info:"Strength of the small and fine ripples. More: a busier surface, more sparkles."}},turbulence:{de:{label:"Brodeln m",info:"Auf schnellem Wasser wackelt der Punkt, an dem die Kräuselwellen gelesen werden, um bis zu so viele Meter. Die Oberfläche brodelt dann, statt wie ein Teppich zu gleiten."},en:{label:"churn m",info:"On fast water the point the ripples are read at wobbles by up to this many metres, so the surface boils instead of sliding along like a carpet."}},waveHeight:{de:{label:"Höhe",info:"Steilheit der groben Kräuselwellen (langes Muster). Nur Schattierung, hebt die Oberfläche nicht an."},en:{label:"height",info:"Steepness of the coarse ripples (the long pattern). Shading only, does not lift the surface."}},waveLength:{de:{label:"Länge m",info:"Kachelgröße der groben Kräuselwellen in Metern."},en:{label:"length m",info:"Tile size of the coarse ripples, metres."}},waveTempo:{de:{label:"Tempo ×",info:"Wie schnell sich das Brodeln verändert."},en:{label:"tempo ×",info:"How fast the churn changes."}},directional:{de:{label:"mit der Strömung",info:"Anteil der kleinen und feinen Kräuselwellen, die zur Strömung gedreht und entlang der Strömung geschoben werden (0: nur das mitgezogene Grundmuster). Wirkt erst, wo das Wasser schneller als etwa 0,3 m/s fließt, voll ab 1,2 m/s."},en:{label:"follow flow",info:"Share of the small and fine ripples that are turned to the current and scrolled along it (0: the old flow map only). Starts where the water runs faster than about 0.3 m/s, full from 1.2 m/s."}},flowCell:{de:{label:"Strömungszelle m",info:"In Zellen dieser Größe wird die Strömungsrichtung für die gedrehten Kräuselwellen gelesen. Klein: folgt Kurven genauer, die Überblendung der Zellen fällt eher auf."},en:{label:"flow cell m",info:"The current's direction for the turned ripples is read in cells of this size. Small: follows bends more closely, the blending between cells shows more."}},coarseSpeed:{de:{label:"Tempo grob ×",info:"Tempo der groben Kräuselwellen als Anteil des Fließtempos. Langsame große Formen und schnelle feine Kräuselwellen zusammen lesen sich als reißendes Wasser. Höchstens ein Drittel der Kachel pro Zyklus."},en:{label:"coarse speed ×",info:"Speed of the coarse ripples as a share of the flow speed. Slow big shapes with fast fine ripples read as rapids. At most a third of the tile per cycle."}},fineSpeed:{de:{label:"Tempo fein ×",info:"Tempo der gedrehten feinen Kräuselwellen als Faktor auf das Fließtempo. Die kleinen Kräuselwellen laufen mit 0,7 davon."},en:{label:"fine speed ×",info:"Speed of the turned fine ripples as a factor on the flow speed. The small ripples run at 0.7 of it."}},tilingBySpeed:{de:{label:"dichter mit Tempo",info:"Wie viel dichter die gedrehten Kräuselwellen je m/s werden. Schnelles Wasser bekommt kleinere, dichtere Kräuselwellen."},en:{label:"denser with speed",info:"How much denser the turned ripples get per m/s. Fast water gets smaller, denser ripples."}},rippleBySpeed:{de:{label:"stärker mit Tempo",info:"Wie stark die kleinen und feinen Kräuselwellen mit dem Fließtempo zunehmen (voll ab etwa 3 m/s). 0: überall gleich stark wie auf ruhigem Wasser; 1: bisher; mehr: schnelles Wasser wird deutlich unruhiger. Glitzern und Lichtpunkte bleiben davon unberührt."},en:{label:"stronger with speed",info:"How much the small and fine ripples grow with the flow speed (fully from about 3 m/s). 0: as strong everywhere as on calm water; 1: as before; more: fast water gets clearly choppier. Glints and sparkles are not affected."}},standingHeight:{de:{label:"stehende Wellen m",info:"Höhe der stehenden Wellen auf schnellem Wasser (ab 1,5 m/s, voll ab 4,5 m/s). Die Kämme reichen höchstens bis zum Wasserstand der Simulation, nie darüber; Kamm bis Tal höchstens 80 % der Wassertiefe."},en:{label:"standing waves m",info:"Height of the standing waves on fast water (from 1.5 m/s, full at 4.5 m/s). The crests reach at most the simulation's water level, never above it; crest to trough at most 80 % of the depth."}},standingLength:{de:{label:"Länge stehend ×",info:"Faktor auf die Wellenlänge der stehenden Wellen (2πv²/g, begrenzt auf 2,5 bis 16 m)."},en:{label:"standing length ×",info:"Factor on the standing waves' wavelength (2πv²/g, held to 2.5 to 16 m)."}},surgeHeight:{de:{label:"rollende Wellen m",info:"Höhe der Wellen, die mit der Strömung rollen. Teilen sich die Grenze bis zum Wasserstand mit den stehenden Wellen."},en:{label:"surges m",info:"Height of the waves rolling along with the current. They share the limit up to the water level with the standing waves."}},surgeLength:{de:{label:"Länge rollend m",info:"Wellenlänge der rollenden Wellen."},en:{label:"surge length m",info:"Wavelength of the surges."}},gaugeWake:{de:{label:"Pegel-Bugwelle",info:"Wie hoch fließendes Wasser sich vor dem Pegel der Sachdatenabfrage staut. Daraus entsteht die Welle, die als V hinter dem Pegel stehen bleibt. 2,5: etwa 15 cm bei 4 m/s. 0: keine."},en:{label:"gauge bow wave",info:"How high running water piles up before the query's staff gauge. That bulge sends out the wave that stands as a V behind the gauge. 2.5: about 15 cm at 4 m/s. 0: none."}},gaugeRipples:{de:{label:"Pegel-Kräusel",info:"Wie deutlich die Ringe beim Setzen des Pegels und die Welle um ihn auf dem Wasser zu sehen sind. 0: aus."},en:{label:"gauge ripples",info:"How clearly the rings from putting the gauge in, and the waves around it, show on the water. 0: off."}},opacityShallow:{de:{label:"Deckkraft flach",info:"Wie deckend das Wasser dort ist, wo es flach ist. 0: flaches Wasser durchsichtig, man sieht die Straße darunter; 1: ganz deckend. Mit der Tiefe nimmt die Deckkraft bis 0,95 zu."},en:{label:"opacity shallow",info:"How opaque the water is where it is shallow. 0: shallow water is see-through, the street shows below; 1: fully opaque. With depth it rises towards 0.95."}},murk:{de:{label:"Trübung je m",info:"Wie schnell das Wasser mit der Tiefe trüb und deckend wird. Hoch: schon flaches Wasser ist schlammig und undurchsichtig; niedrig: auch tieferes Wasser bleibt durchscheinend. Ändert auch die Farbe von flach nach tief."},en:{label:"murk per m",info:"How fast the water turns murky and opaque with depth. High: even shallow water is muddy and opaque; low: deeper water stays translucent too. Also moves the colour from shallow to deep."}},whitewater:{de:{label:"Wildwasser",info:"Wie viel Schaum brechendes Wasser macht: auf schnellem Wasser (ab etwa 1,2 m/s, mehr je schneller) brechen hier und da Kämme. Der Schaum treibt dann mit der Strömung ab."},en:{label:"whitewater",info:"How much foam breaking water makes: on fast water (from about 1.2 m/s, more the faster) crests break here and there. The foam then drifts off with the current."}},foamRate:{de:{label:"Schaumquellen ×",info:"Wie oft Schaumquellen anspringen (schnelles Wasser, Wände). Der Schaum treibt dann mit der Strömung ab."},en:{label:"foam emitters ×",info:"How often foam sources switch on (fast water, walls). The foam then drifts off with the current."}},foamAmount:{de:{label:"Schaum sichtbar ×",info:"Wie dicht der simulierte Schaum gezeichnet wird: viele kleine Luftblasen, wo er dick ist dicht gepackt auf weißem Grund."},en:{label:"foam visibility ×",info:"How dense the simulated foam is drawn: many small air bubbles, packed on a white base where it is thick."}},sediment:{de:{label:"Sedimentstreifen",info:"Hellere, bräunliche Schlieren von mitgeführtem Schlamm, die die Strömungslinien zeigen."},en:{label:"sediment streaks",info:"Lighter, brownish streaks of carried mud that trace the current's lines."}},glint:{de:{label:"Glitzern ×",info:"Stärke der Sonnenreflexe auf den Kräuselwellen. Auf rauem Wasser glitzern nur die Kämme der feinen Kräuselwellen."},en:{label:"glints ×",info:"Strength of the sun glints on the ripples. On rough water only the fine ripples' crests sparkle."}},sunStrength:{de:{label:"Sonnenstärke",info:"Helligkeit von Sonne und Reflexen."},en:{label:"sun strength",info:"Brightness of the sun and its glints."}},cloudCover:{de:{label:"Bewölkung",info:"0 klarer Himmel, 1 bedeckt: gleichmäßig graue Spiegelung, kaum Glitzern."},en:{label:"cloud cover",info:"0 clear sky, 1 overcast: an even grey reflection, hardly any glints."}},sunAzimuth:{de:{label:"Sonnenrichtung °",info:"Folgt die Sonne der Ansicht: so viele Grad neben der Blickrichtung. Sonst: Himmelsrichtung (0 Nord, 90 Ost)."},en:{label:"sun azimuth °",info:"If the sun follows the view: this many degrees beside the view direction. Otherwise a compass bearing (0 north, 90 east)."}},sunElevation:{de:{label:"Sonnenhöhe °",info:"Höhe der Sonne über dem Horizont. Nur, wenn die Sonne nicht der Ansicht folgt."},en:{label:"sun elevation °",info:"Height of the sun above the horizon. Only when the sun does not follow the view."}},sunFollowsView:{de:{label:"Sonne folgt Ansicht",info:"An: Die Sonne steht immer jenseits der Ansicht, so dass Reflexe in jeder Blickrichtung zu sehen sind. Aus: feste Sonne nach Richtung und Höhe."},en:{label:"sun follows view",info:"On: the sun always stands beyond the view, so glints show whichever way you look. Off: a fixed sun by azimuth and elevation."}},shallow:{de:{label:"flach",info:"Farbe des flachen Wassers."},en:{label:"shallow",info:"Colour of shallow water."}},deep:{de:{label:"tief",info:"Farbe des tiefen Wassers; dazwischen wird nach Tiefe gemischt."},en:{label:"deep",info:"Colour of deep water; in between it is mixed by depth."}},skyHorizon:{de:{label:"Himmel Horizont",info:"Gespiegelte Himmelsfarbe am Horizont."},en:{label:"sky horizon",info:"Reflected sky colour at the horizon."}},skyZenith:{de:{label:"Himmel Zenit",info:"Gespiegelte Himmelsfarbe oben."},en:{label:"sky zenith",info:"Reflected sky colour overhead."}},sunColor:{de:{label:"Sonne",info:"Farbe der Sonnenreflexe."},en:{label:"sun",info:"Colour of the sun glints."}},particleAmount:{de:{label:"Menge",info:"Anteil der 65.536 Partikel, die gezeichnet werden. Sie verteilen sich über das ganze nasse Feld, auf fließendem Wasser dichter als auf stehendem."},en:{label:"amount",info:"Share of the 65,536 particles that are drawn. They spread over the whole wet field, denser on moving water than on still water."}},particleSize:{de:{label:"Größe m",info:"Breite eines Partikels auf dem Wasser. Weiter weg wird keines schmaler als 1,5 Pixel; wo es dafür größer gezeichnet werden muss, wird es entsprechend blasser."},en:{label:"size m",info:"Width of one particle on the water. Far off none gets narrower than 1.5 pixels; where it has to be drawn larger for that, it gets fainter in proportion."}},particleSpeed:{de:{label:"Tempo ×",info:"Faktor auf das Tempo, mit dem die Partikel treiben, zusätzlich zu „Fließtempo ×“. 1: so schnell wie Schaum und Kräuselwellen."},en:{label:"speed ×",info:'Factor on how fast the particles drift, on top of "flow speed ×". 1: as fast as foam and ripples.'}},particleStreak:{de:{label:"Schweif s",info:"Wie lang ein Partikel in Fließrichtung gezogen wird: die Strecke, die es in dieser Zeit zurücklegt. 0: runde Punkte; mehr: Striche auf schnellem Wasser."},en:{label:"streak s",info:"How far a particle is drawn out along the current: the distance it travels in this time. 0: round dots; more: dashes on fast water."}},particleFoamBias:{de:{label:"in Schaumlinien",info:"Wo neue Partikel entstehen. 0: gleichmäßig auf fließendem Wasser; 1: nur dort, wo Schaum ist. Sie treiben dann mit dem Schaum weiter und sammeln sich in seinen Linien."},en:{label:"in foam lines",info:"Where new particles start. 0: evenly over moving water; 1: only where there is foam. They then drift on with the foam and gather in its lines."}},particleRipples:{de:{label:"Kräusel",info:"Stärke der kleinen Wellen, die jedes vierte Partikel auf fließendem Wasser zieht: ein V dahinter und ein Ring drumherum. 0: aus."},en:{label:"ripples",info:"Strength of the small waves every fourth particle draws on moving water: a V behind it and a ring around it. 0: off."}},particleRippleLength:{de:{label:"Kräusellänge m",info:"Wie weit das V hinter einem Partikel reicht, bei schnellem Wasser bis zum 1,4-Fachen. Die Abstände der Wellen darin wachsen mit."},en:{label:"ripple length m",info:"How far the V behind a particle reaches, up to 1.4 times this on fast water. The spacing of its crests grows with it."}},particleDebris:{de:{label:"Treibgut-Anteil",info:"Anteil der Partikel, die dunkles Treibgut sind (Blatt- und Zweigstücke). Was nach Treibgut, Laub, Luftblasen und Ölfilm übrig bleibt, ist heller Schaum."},en:{label:"debris share",info:"Share of the particles that are dark debris (bits of leaf and twig). Whatever debris, leaves, air bubbles and oil sheen leave over is light foam."}},particleLeaves:{de:{label:"Laub-Anteil",info:"Anteil der Partikel, die Herbstblätter sind: spitz-ovale Blätter in gedämpftem Gelb, Orange, Rotbraun und Grün, die sich auf der Strömung drehen. Treiben auch auf schnellem Wasser."},en:{label:"leaves share",info:"Share of the particles that are autumn leaves: pointed ovals in muted yellow, orange, red-brown and green that spin on the current. They drift on fast water too."}},particleBubbles:{de:{label:"Luftblasen-Anteil",info:"Anteil der Partikel, die Luftblasen sind: kleine helle Ringe mit Lichtpunkt, die den Himmel spiegeln. Entstehen nur auf schnellem Wasser (ab etwa 1 m/s), leben kurz und platzen am Ende."},en:{label:"air bubbles share",info:"Share of the particles that are air bubbles: small clear rings with a bright dot, reflecting the sky. Only on fast water (from about 1 m/s); short lived, they burst at the end."}},particleOil:{de:{label:"Ölfilm-Anteil",info:"Anteil der Partikel, die Ölschlieren sind: große, weiche Flecken (etwa 1,5 m) mit schillernden Regenbogenfarben. Nur auf langsamem Wasser, das tiefer als 3 cm ist; bleiben lange."},en:{label:"oil sheen share",info:"Share of the particles that are oil sheen: large soft patches (about 1.5 m) with iridescent rainbow bands. Only on slow water deeper than 3 cm; they linger."}},ringPull:{de:{label:"Mitnahme Pegelwellen",info:"Wie stark die Ringwellen des Pegels mitnehmen, was auf dem Wasser schwimmt: unter einem Wellenberg ein Stück nach außen, im Tal zurück, insgesamt ein wenig vom Pegel weg. Ölfilme werden dabei gedehnt und gestaucht, ihre Farbbänder schwappen. Nur auf langsamem Wasser. 0: aus."},en:{label:"pull by gauge rings",info:"How much the gauge's ring waves move what floats on the water: outward under a crest, back in the trough, a little away from the gauge overall. Oil sheen is stretched and squeezed, its colour bands slosh. Only on slow water. 0: off."}},particleBrightness:{de:{label:"Deckkraft",info:"Wie deutlich die Partikel sich vom Wasser abheben. 0: aus."},en:{label:"opacity",info:"How clearly the particles stand out from the water. 0: off."}},debugView:{de:{label:"Debug-Ansicht",info:"Zeigt einen inneren Wert in Graustufen statt des Wassers: Schaum, Sediment, Tempo (schwarz 0, weiß 4 m/s) oder Höhe der Oberflächenwellen."},en:{label:"debug view",info:"Shows one internal value in grey instead of the water: foam, sediment, speed (black 0, white 4 m/s) or the surface waves' height."}}},fo={flow:{de:"Strömung",en:"Flow"},waves:{de:"Kräuselwellen",en:"Ripples"},surface:{de:"Oberflächenwellen",en:"Surface waves"},obstacles:{de:"Hindernisse",en:"Obstacles"},body:{de:"Wasserkörper",en:"Water body"},foam:{de:"Schaum",en:"Foam"},particles:{de:"Partikel",en:"Particles"},light:{de:"Licht & Wetter",en:"Light & weather"},colours:{de:"Farben",en:"Colours"},view:{de:"Ansicht",en:"View"}},_u={0:{de:"Wasser",en:"water"},1:{de:"Schaum",en:"foam"},2:{de:"Sediment",en:"sediment"},3:{de:"Tempo",en:"speed"},4:{de:"Oberflächenwellen",en:"surface waves"},5:{de:"Hindernisse (rot Bug, grün Heck)",en:"obstacles (red bow, green wake)"},6:{de:"Autos (rot Umriss, grün weicher Rand)",en:"cars (red outline, green soft edge)"}},Lu={Himmel:{de:"Himmel",en:"Clear"},Bewölkt:{de:"Bewölkt",en:"Cloudy"},Bedeckt:{de:"Bedeckt",en:"Overcast"},Morgen:{de:"Morgen",en:"Morning"},Abend:{de:"Abend",en:"Evening"}},St={title:{de:"Abflusswasser",en:"Runoff water"},resetAll:{de:"alles zurücksetzen",en:"reset all"},copy:{de:"Werte kopieren",en:"copy values"},backTo:{de:"zurück auf",en:"back to"},on:{de:"an",en:"on"},off:{de:"aus",en:"off"}}})))()}var ao,ye,cr,Ki,Lt,Vi,Xi,DA,Tt,ji,$i,Zi,es,Uu;function Gu(){return(Gu=Z((()=>{ao=ua(),bo(),Tu(),ye=wl(),cr="[RUNOFF WATER TUNING]",Ki=["flow","waves","surface","obstacles","body","foam","particles","light"],Lt=yo(),Vi={position:"fixed",top:8,right:8,zIndex:2e3,width:380,maxHeight:"calc(100vh - 16px)",overflowY:"auto",background:"rgba(24, 26, 30, 0.92)",color:"#e6e6e6",font:"12px/1.3 system-ui, sans-serif",borderRadius:6,boxShadow:"0 2px 12px rgba(0, 0, 0, 0.35)"},Xi={display:"grid",gridTemplateColumns:"130px 1fr 48px 22px",alignItems:"center",gap:6,padding:"2px 10px"},DA={padding:"8px 10px 2px",fontWeight:600,color:"#9fb4c8"},Tt={background:"#2f3640",color:"#e6e6e6",border:"1px solid #46505c",borderRadius:4,padding:"3px 8px",cursor:"pointer",font:"inherit"},ji={cursor:"help",textDecoration:"underline dotted #6b7785",textUnderlineOffset:3},$i={...Tt,padding:0,width:22,height:20,lineHeight:"18px"},Zi=e=>{try{return window.localStorage.getItem(e)==="de"?"de":"en"}catch{return"en"}},es=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}},Uu=({control:e,languageStorageKey:t})=>{const[A,o]=ao.useState(()=>({...Lt,...e.getParams()})),[r,a]=ao.useState(!0),[n,l]=ao.useState(()=>Zi(t)),g=(c,i)=>{o(p=>({...p,[c]:i})),e.setParam(c,i)},f=()=>{for(const c of Object.keys(Lt))e.setParam(c,Lt[c]);o({...Lt})},Q=()=>{const c=JSON.stringify(A,null,2);console.info(cr,c),navigator.clipboard?.writeText(c).catch(i=>{console.warn(cr,"clipboard refused",i)})},d=c=>{const i=A[c]===Lt[c];return ye.jsx("button",{type:"button",title:`${St.backTo[n]} ${String(Lt[c])}`,style:{...$i,opacity:i?.3:1},disabled:i,onClick:()=>g(c,Lt[c]),children:"↺"})},s=(c,i,p)=>ye.jsxs("div",{style:Xi,children:[ye.jsx("span",{style:ji,title:jr[p][n].info,children:jr[p][n].label}),c,ye.jsx("span",{style:{textAlign:"right",fontVariantNumeric:"tabular-nums"},children:i}),d(p)]},p),B=c=>{const i=Vt[c],p=i,I=c==="sunElevation"&&A.sunFollowsView||p.group==="obstacles"&&!A.obstacleWaves;return s(ye.jsx("input",{type:"range",min:i.min,max:i.max,step:i.step,value:A[c],disabled:I,style:{width:"100%",opacity:I?.35:1},onChange:h=>g(c,Number(h.target.value))}),A[c],c)},C=c=>s(ye.jsx("input",{type:"checkbox",checked:A[c],onChange:i=>g(c,i.target.checked)}),A[c]?St.on[n]:St.off[n],c);return ye.jsxs("div",{style:Vi,children:[ye.jsxs("div",{style:{...DA,display:"flex",alignItems:"center",gap:8,cursor:"pointer",color:"#e6e6e6"},onClick:()=>a(!r),children:[ye.jsx("span",{style:{flex:1},children:St.title[n]}),["de","en"].map(c=>ye.jsx("button",{type:"button",style:{...Tt,padding:"0 6px",background:c===n?"#4a6a8a":Tt.background},onClick:i=>{i.stopPropagation(),l(c),es(t,c)},children:c.toUpperCase()},c)),ye.jsx("span",{children:r?"▾":"▸"})]}),r&&ye.jsxs(ye.Fragment,{children:[Ki.map(c=>ye.jsxs("div",{children:[ye.jsx("div",{style:DA,children:fo[c][n]}),c==="light"&&ye.jsx("div",{style:{display:"flex",gap:4,padding:"2px 10px 4px",flexWrap:"wrap"},children:Object.entries(Ru).map(([i,p])=>ye.jsx("button",{type:"button",style:Tt,onClick:()=>{for(const[I,h]of Object.entries(p))g(I,h)},children:Lu[i]?.[n]??i},i))}),c==="light"&&s(ye.jsx("input",{type:"checkbox",checked:A.sunFollowsView,onChange:i=>g("sunFollowsView",i.target.checked)}),A.sunFollowsView?St.on[n]:St.off[n],"sunFollowsView"),Object.keys(hA).filter(i=>hA[i].group===c).map(C),Object.keys(Vt).filter(i=>Vt[i].group===c).map(B)]},c)),ye.jsx("div",{style:DA,children:fo.colours[n]}),Object.keys(PA).map(c=>s(ye.jsx("input",{type:"color",value:A[c],style:{width:"100%",height:20,padding:0,border:"none",background:"none"},onChange:i=>g(c,i.target.value)}),A[c],c)),ye.jsx("div",{style:DA,children:fo.view[n]}),s(ye.jsx("select",{value:A.debugView,style:{...Tt,padding:"1px 4px"},onChange:c=>g("debugView",Number(c.target.value)),children:Object.entries(Mu).map(([c,i])=>ye.jsx("option",{value:i,children:_u[i]?.[n]??c},c))}),"","debugView"),ye.jsxs("div",{style:{display:"flex",gap:8,padding:"10px",justifyContent:"flex-end"},children:[ye.jsx("button",{type:"button",style:Tt,onClick:f,children:St.resetAll[n]}),ye.jsx("button",{type:"button",style:Tt,onClick:Q,children:St.copy[n]})]})]})]})}})))()}function Pu(){return(Pu=Z((()=>{ku(),Gu(),bo(),vo()})))()}var ts,fr,As,hr,Nu;function Ou(){return(Ou=Z((()=>{ts=32768,fr=11,As=e=>{const t=new Map,A=new Uint8Array(e);if(A.length<fr||String.fromCharCode(...A.subarray(0,5))!=="DRACO"||A[5]<2||!((A[9]|A[10]<<8)&ts))return t;let o=fr;const r=()=>{let l=0,g=0,f;do{if(o>=A.length)throw new Error("draco metadata truncated");f=A[o++],l+=(f&127)*2**g,g+=7}while(f&128);return l},a=()=>{const l=A[o++],g=String.fromCharCode(...A.subarray(o,o+l));return o+=l,g},n=()=>{const l={},g=r();for(let Q=0;Q<g;Q++){const d=a(),s=r();l[d]=A.slice(o,o+s),o+=s}const f=r();for(let Q=0;Q<f;Q++){const d=a();l[d]=n()}return l};try{const l=r();for(let g=0;g<l;g++){const f=r();t.set(f,n())}}catch{}return t},hr=(e,t)=>{const A=e?.[t];if(!(!(A instanceof Uint8Array)||A.length!==8))return new DataView(A.buffer,A.byteOffset,8).getFloat64(0,!0)},Nu=e=>{for(const t of As(e).values()){const A=hr(t,"i3s-scale_x"),o=hr(t,"i3s-scale_y");if(A!==void 0||o!==void 0)return{x:A??1,y:o??1}}return{x:1,y:1}}})))()}var os,rs,as,ns,dr,is,Hu,RA,no,MA,mr,ss,ls,$r,Zr,Wu;function qu(){return(qu=Z((()=>{os=6378137,rs=1/298.257222101,as=6378137,ns=.0066943799901413165,dr=.9996,is=5e5,Hu=e=>e>=25828&&e<=25838?{zone:e-25800,south:!1}:e>=32601&&e<=32660?{zone:e-32600,south:!1}:e>=32701&&e<=32760?{zone:e-32700,south:!0}:null,RA=rs/1.9966471893188176,no=RA*RA,MA=no*RA,mr=os/1.0016792203946288*1.0000007049454078,ss=[.0008377321681862306,59061109218734e-21,17/480*MA],ls=[2*RA-2/3*no-2*MA,7/3*no-1.6*MA,56/15*MA],$r=(e,t,A,o=[0,0])=>{const r=(e.zone*6-183)*Math.PI/180,a=(A-(e.south?1e7:0))/(dr*mr),n=(t-is)/(dr*mr);let l=a,g=n;for(let d=1;d<=3;d++){const s=ss[d-1];l-=s*Math.sin(2*d*a)*Math.cosh(2*d*n),g-=s*Math.cos(2*d*a)*Math.sinh(2*d*n)}const f=Math.asin(Math.sin(l)/Math.cosh(g));let Q=f;for(let d=1;d<=3;d++)Q+=ls[d-1]*Math.sin(2*d*f);return o[0]=r+Math.atan2(Math.sinh(g),Math.cos(l)),o[1]=Q,o},Zr=(e,t,A,o=[0,0,0])=>{const r=Math.sin(t),a=Math.cos(t),n=as/Math.sqrt(1-ns*r*r);return o[0]=(n+A)*a*Math.cos(e),o[1]=(n+A)*a*Math.sin(e),o[2]=(n*.9933056200098587+A)*r,o},Wu=6371e3})))()}var Ir,us,pr,gs,cs,fs,hs,Er,ea,io,ds,ms,Is,Cr,zu;function Yu(){return(Yu=Z((()=>{Ir=34962,us=34963,pr=5126,gs=5123,cs=5125,fs=9729,hs=9987,Er=33071,ea="image/ktx2",io="KHR_texture_basisu",ds=1179937895,ms=1313821514,Is=5130562,Cr=e=>(4-e%4)%4,zu=e=>{const t=[],A=[];let o=0;const r=(S,v)=>{const D=new Uint8Array(S.buffer,S.byteOffset,S.byteLength);A.push({buffer:0,byteOffset:o,byteLength:D.byteLength,...v!==void 0?{target:v}:{}}),t.push(D);const k=Cr(D.byteLength);return k&&t.push(new Uint8Array(k)),o+=D.byteLength+k,A.length-1},a=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],{positions:l}=e;for(let S=0;S<l.length;S+=3)for(let v=0;v<3;v++){const D=l[S+v];D<a[v]&&(a[v]=D),D>n[v]&&(n[v]=D)}const g=l.length/3,f=r(l,Ir),Q=r(e.uvs,Ir),d=r(e.indices,us),s=r(e.image),B=e.imageMimeType===ea,C={asset:{version:"2.0",generator:"cage-i3s-reader"},extensionsUsed:["KHR_materials_unlit",...B?[io]:[]],...B?{extensionsRequired:[io]}:{},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,translation:e.translation}],meshes:[{primitives:[{attributes:{POSITION:0,TEXCOORD_0:1},indices:2,material:0}]}],materials:[{pbrMetallicRoughness:{baseColorTexture:{index:0},metallicFactor:0,roughnessFactor:1},doubleSided:!0,extensions:{KHR_materials_unlit:{}}}],textures:[B?{sampler:0,extensions:{[io]:{source:0}}}:{source:0,sampler:0}],samplers:[{magFilter:fs,minFilter:hs,wrapS:Er,wrapT:Er}],images:[{bufferView:s,mimeType:e.imageMimeType}],accessors:[{bufferView:f,componentType:pr,count:g,type:"VEC3",min:a,max:n},{bufferView:Q,componentType:pr,count:e.uvs.length/2,type:"VEC2"},{bufferView:d,componentType:e.indices instanceof Uint16Array?gs:cs,count:e.indices.length,type:"SCALAR"}],bufferViews:A,buffers:[{byteLength:o}]},c=new TextEncoder().encode(JSON.stringify(C)),i=Cr(c.length),p=c.length+i,I=20+p+8+o,h=new Uint8Array(I),E=new DataView(h.buffer);E.setUint32(0,ds,!0),E.setUint32(4,2,!0),E.setUint32(8,I,!0),E.setUint32(12,p,!0),E.setUint32(16,ms,!0),h.set(c,20),h.fill(32,20+c.length,20+p);let w=20+p;E.setUint32(w,o,!0),E.setUint32(w+4,Is,!0),w+=8;for(const S of t)h.set(S,w),w+=S.byteLength;return h.buffer}})))()}var Br,ps,Es,Cs,wr,Bs,Qr,vr,ws,Ju;function Ku(){return(Ku=Z((()=>{Ou(),qu(),Yu(),Br=1e7,ps=1.01,Es=4096,Cs="carma-i3s",wr={jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png"},Bs=(e,t)=>{const A=a=>a.format.toLowerCase(),o=t?e?.find(a=>A(a)==="ktx2"):void 0;if(o)return{name:o.name,mimeType:ea};const r=e?.find(a=>Object.hasOwn(wr,A(a)));return r?{name:r.name,mimeType:wr[A(r)]}:void 0},Qr=e=>e.replace(/\/+$/,""),vr=e=>new Response(JSON.stringify(e),{status:200,headers:{"Content-Type":"application/json"}}),ws=([e,t,A,o])=>[[1-2*(t*t+A*A),2*(e*t+A*o),2*(e*A-t*o)],[2*(e*t-A*o),1-2*(e*e+A*A),2*(t*A+e*o)],[2*(e*A+t*o),2*(t*A-e*o),1-2*(e*e+t*t)]],Ju=e=>{const t=Qr(e.url),A=`${t}/${Cs}/`,o=/^chunk\/(\d+)\.json$/,r=/^mesh\/(\d+)\.glb$/,a=e.heightOffset??0,n=Math.max(1,e.chunkDepth??4),l=e.switchErrorPixels??16,g=e.fetch??((u,y)=>fetch(u,y));let f=!1,Q=null;const d=new Map,s=new Map,B=async(u,y)=>{const b=await g(u,y?{signal:y}:void 0);if(!b.ok)throw new Error(`I3S request failed (${b.status}): ${u}`);return b},C=()=>(Q??=B(t).then(u=>u.json()).then(u=>{const y=u.spatialReference?.latestWkid??u.spatialReference?.wkid,b=y!==void 0?Hu(y):null;if(!b)throw new Error(`I3S layer ${t}: spatial reference ${y} is not a UTM zone`);return{layer:u,zone:b,nodesPerPage:u.nodePages?.nodesPerPage??64,rootIndex:u.nodePages?.rootIndex??0}}),Q.catch(()=>{Q=null}),Q),c=async u=>{const{nodesPerPage:y}=await C(),b=Math.floor(u/y);let F=d.get(b);if(F)d.delete(b),d.set(b,F);else if(F=B(`${t}/nodepages/${b}`).then(N=>N.json()).then(N=>N.nodes),F.catch(()=>d.delete(b)),d.set(b,F),d.size>Es){const N=d.keys().next().value;N!==void 0&&d.delete(N)}const x=await F,T=x[u-b*y]?.index===u?x[u-b*y]:x.find(N=>N.index===u);if(!T)throw new Error(`I3S node ${u} missing from its page`);return T},i=(u,y,b,F)=>{const[x,T]=$r(u,y,b);return Zr(x,T,F+a)},p=(u,y)=>{const[b,F,x]=y.center,T=i(u,b,F,x),N=ws(y.quaternion),P=[];let H=0,W=0,q=-1;N.forEach((z,$)=>{const m=y.halfSize[$],ee=z[0]*m,R=z[1]*m,J=z[2]*m,te=i(u,b+ee,F+R,x+J),Ae=i(u,b-ee,F-R,x-J);P.push([(te[0]-Ae[0])/2,(te[1]-Ae[1])/2,(te[2]-Ae[2])/2]),H+=Math.hypot(ee,R);const ue=Math.abs(z[2]);ue>q&&(q=ue,W=$)});const K=H*H/(2*Wu),V=[...T];return P.forEach((z,$)=>{const m=Math.hypot(...z)||1,ee=($===W?(m+K)/m:1)*ps;V.push(z[0]*ee,z[1]*ee,z[2]*ee)}),V},I=u=>{const y=u.lodThreshold??0;if(!(y>0))return Br;const b=Math.hypot(...u.obb.halfSize),F=2*Math.sqrt(y/Math.PI);return l*2*b/F},h=u=>`${A}chunk/${u}.json`,E=u=>`${A}mesh/${u}.glb`,w=async(u,y,b,F)=>{const x=(y.children?.length??0)>0,T=x?Math.min(I(y),b):0;s.set(y.index,T);const N=p(u,y.obb),P={boundingVolume:{box:N},geometricError:T,refine:"REPLACE"};return y.mesh&&(P.content={uri:E(y.index)}),x&&(P.children=F>1?await S(u,y,T,F-1):[{boundingVolume:{box:N},geometricError:T,refine:"REPLACE",content:{uri:h(y.index)}}]),P},S=async(u,y,b,F)=>Promise.all((y.children??[]).map(async x=>w(u,await c(x),b,F))),v=async()=>{const{zone:u,rootIndex:y}=await C(),b=await w(u,await c(y),Br,2);return{asset:{version:"1.0"},geometricError:b.geometricError,root:b}},D=async u=>{const{zone:y}=await C(),b=await c(u),F=s.get(u)??I(b);return{asset:{version:"1.0"},geometricError:F,root:{boundingVolume:{box:p(y,b.obb)},geometricError:F,refine:"REPLACE",children:await S(y,b,F,n)}}},k=async(u,y)=>{const{layer:b,zone:F}=await C(),x=await c(u),T=x.mesh;if(!T)throw new Error(`I3S node ${u} has no mesh`);const N=b.geometryDefinitions?.[T.geometry.definition??0]?.geometryBuffers?.findIndex(ge=>ge.compressedAttributes?.encoding==="draco")??-1;if(N<0)throw new Error(`I3S layer ${t}: no Draco geometry buffer`);const P=b.materialDefinitions?.[T.material?.definition??0]?.pbrMetallicRoughness?.baseColorTexture?.textureSetDefinitionId??0,H=Bs(b.textureSetDefinitions?.[P]?.formats,e.ktx2Textures===!0);if(!H||!T.material)throw new Error(`I3S node ${u}: no ${e.ktx2Textures?"KTX2, ":""}JPEG or PNG texture`);const[W,q]=await Promise.all([B(`${t}/nodes/${T.geometry.resource}/geometries/${N}`,y),B(`${t}/nodes/${T.material.resource}/textures/${H.name}`,y)]),[K,V]=await Promise.all([W.arrayBuffer(),q.arrayBuffer()]),z=Nu(K),$=await e.decodeDraco(K),m=$.position,ee=m.length/3;if(!$.uv)throw new Error(`I3S node ${u}: no texture coordinates`);const[R,J,te]=x.obb.center,Ae=i(F,R,J,te),ue=new Float32Array(m.length),de=[0,0],fe=[0,0,0];for(let ge=0;ge<ee;ge++){const ke=ge*3;$r(F,R+m[ke]*z.x,J+m[ke+1]*z.y,de),Zr(de[0],de[1],te+m[ke+2]+a,fe),ue[ke]=fe[0]-Ae[0],ue[ke+1]=fe[2]-Ae[2],ue[ke+2]=-(fe[1]-Ae[1])}let he=$.index;if(!he){he=ee<=65535?new Uint16Array(ee):new Uint32Array(ee);for(let ge=0;ge<ee;ge++)he[ge]=ge}return zu({positions:ue,uvs:$.uv,indices:he,translation:[Ae[0],Ae[2],-Ae[1]],image:new Uint8Array(V),imageMimeType:H.mimeType})},G=async(u,y,b)=>{try{return await y()}catch(F){if(b?.aborted||f)throw F;return e.onError?.(F,u),new Response(null,{status:502,statusText:F instanceof Error?F.message:String(F)})}};return{name:"CARMA_I3S_MESH",priority:-1e3,fetchData(u,y){if(f)return null;const b=Qr(String(u)),F=y?.signal??void 0;if(b===t)return G(b,async()=>vr(await v()),F);if(!b.startsWith(A))return null;const x=b.slice(A.length),T=o.exec(x);if(T)return G(b,async()=>vr(await D(Number(T[1]))),F);const N=r.exec(x);return N?G(b,async()=>new Response(await k(Number(N[1]),F),{status:200,headers:{"Content-Type":"model/gltf-binary"}}),F):null},dispose(){f=!0,d.clear(),s.clear()}}}})))()}var Vu;function Xu(){return(Xu=Z((()=>{Vu=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){const t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){const A=this.workersResolve[e];if(A&&A(t),this.queue.length){const{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(A=>{const o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=A,this.workers[o].postMessage(e,t)):this.queue.push({resolve:A,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}})))()}function Qs(e){return new TextDecoder().decode(e)}function Gc(e){const t=new Uint8Array(e.buffer,e.byteOffset,Ke.length);if(t[0]!==Ke[0]||t[1]!==Ke[1]||t[2]!==Ke[2]||t[3]!==Ke[3]||t[4]!==Ke[4]||t[5]!==Ke[5]||t[6]!==Ke[6]||t[7]!==Ke[7]||t[8]!==Ke[8]||t[9]!==Ke[9]||t[10]!==Ke[10]||t[11]!==Ke[11])throw new Error("Missing KTX 2.0 identifier.");const A={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},o=17*Uint32Array.BYTES_PER_ELEMENT,r=new lA(e,Ke.length,o,!0);A.vkFormat=r._nextUint32(),A.typeSize=r._nextUint32(),A.pixelWidth=r._nextUint32(),A.pixelHeight=r._nextUint32(),A.pixelDepth=r._nextUint32(),A.layerCount=r._nextUint32(),A.faceCount=r._nextUint32(),A.levelCount=r._nextUint32(),A.supercompressionScheme=r._nextUint32();const a=r._nextUint32(),n=r._nextUint32(),l=r._nextUint32(),g=r._nextUint32(),f=r._nextUint64(),Q=r._nextUint64(),d=3*Math.max(A.levelCount,1)*8,s=new lA(e,Ke.length+o,d,!0);for(let N=0,P=Math.max(A.levelCount,1);N<P;N++)A.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});const B=new lA(e,a,n,!0);B._skip(4);const C=B._nextUint16(),c=B._nextUint16(),i=B._nextUint16(),p=B._nextUint16(),I={vendorId:C,descriptorType:c,versionNumber:i,colorModel:B._nextUint8(),colorPrimaries:B._nextUint8(),transferFunction:B._nextUint8(),flags:B._nextUint8(),texelBlockDimension:[B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8()],bytesPlane:[B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8()],samples:[]},h=(p/4-6)/4;for(let N=0;N<h;N++){const P={bitOffset:B._nextUint16(),bitLength:B._nextUint8(),channelType:B._nextUint8(),samplePosition:[B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&P.channelType?(P.sampleLower=B._nextInt32(),P.sampleUpper=B._nextInt32()):(P.sampleLower=B._nextUint32(),P.sampleUpper=B._nextUint32()),I.samples[N]=P}A.dataFormatDescriptor.length=0,A.dataFormatDescriptor.push(I);const E=new lA(e,l,g,!0);for(;E._offset<g;){const N=E._nextUint32(),P=E._scan(N),H=Qs(P);if(A.keyValue[H]=E._nextUint8Array(N-P.byteLength-1),H.match(/^ktx/i)){const W=Qs(A.keyValue[H]);A.keyValue[H]=W.substring(0,W.lastIndexOf("\0"))}E._skip(N%4?4-N%4:0)}if(Q<=0)return A;const w=new lA(e,f,Q,!0),S=w._nextUint16(),v=w._nextUint16(),D=w._nextUint32(),k=w._nextUint32(),G=w._nextUint32(),u=w._nextUint32(),y=[];for(let N=0,P=Math.max(A.levelCount,1);N<P;N++)y.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});const b=f+w._offset,F=b+D,x=F+k,T=x+G;return A.globalData={endpointCount:S,selectorCount:v,imageDescs:y,endpointsData:new Uint8Array(e.buffer,e.byteOffset+b,D),selectorsData:new Uint8Array(e.buffer,e.byteOffset+F,k),tablesData:new Uint8Array(e.buffer,e.byteOffset+x,G),extendedData:new Uint8Array(e.buffer,e.byteOffset+T,u)},A}var ta,Aa,oa,ra,aa,na,lA,Pc,Ke;function ju(){return(ju=Z((()=>{ta=1000054e3,Aa=1000054001,oa=1000054004,ra=1000054005,aa=1000066e3,na=1000066004,lA=class{constructor(e,t,A,o){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,A),this._littleEndian=o,this._offset=0}_nextUint8(){const e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){const e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){const e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){const e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){const e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){const t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){const A=this._offset;let o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+A,o)}},Pc=new Uint8Array([0]),Ke=[171,75,84,88,32,50,48,187,13,10,26,10]})))()}var yr,bt,br,so,$u,Sr;function Zu(){return(Zu=Z((()=>{so={env:{emscripten_notify_memory_growth:function(e){br=new Uint8Array(bt.exports.memory.buffer)}}},$u=class{init(){return yr||(yr=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Sr).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,so)).then(this._init):WebAssembly.instantiate(Buffer.from(Sr,"base64"),so).then(this._init),yr)}_init(e){bt=e.instance,so.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!bt)throw new Error("ZSTDDecoder: Await .init() before decoding.");const A=e.byteLength,o=bt.exports.malloc(A);br.set(e,o),t=t||Number(bt.exports.ZSTD_findDecompressedSize(o,A));const r=bt.exports.malloc(t),a=bt.exports.ZSTD_decompress(r,t,o,A),n=br.slice(r,r+a);return bt.exports.free(o),bt.exports.free(r),n}},Sr="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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"})))()}var eg,tg,Nc;function Ag(){return(Ag=Z((()=>{Pt(),eg="display-p3",tg="display-p3-linear",Nc={...fc.spaces[Or],outputColorSpaceConfig:{drawingBufferColorSpace:Or,toneMappingMode:"extended"}}})))()}async function Oc(e){const{vkFormat:t}=e;if(ho[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);Ut[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let A;e.supercompressionScheme===2&&(Fr||(Fr=new Promise(async n=>{const l=new $u;await l.init(),n(l)})),A=await Fr);const o=[];for(let n=0;n<e.levels.length;n++){const l=Math.max(1,e.pixelWidth>>n),g=Math.max(1,e.pixelHeight>>n),f=e.pixelDepth?Math.max(1,e.pixelDepth>>n):0,Q=e.levels[n];let d;if(e.supercompressionScheme===0)d=Q.levelData;else if(e.supercompressionScheme===2)d=A.decode(Q.levelData,Q.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let s;Ut[t]===1015?s=new Float32Array(d.buffer,d.byteOffset,d.byteLength/Float32Array.BYTES_PER_ELEMENT):Ut[t]===1016||Ut[t]===1012?s=new Uint16Array(d.buffer,d.byteOffset,d.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ut[t]===35902||Ut[t]===35899?s=new Uint32Array(d.buffer,d.byteOffset,d.byteLength/Uint32Array.BYTES_PER_ELEMENT):s=d,o.push({data:s,width:l,height:g,depth:f})}const r=e.levelCount===0||o.length>1;let a;if(rg.has(ho[t]))a=e.pixelDepth===0?new Kt(o[0].data,e.pixelWidth,e.pixelHeight):new Wg(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),a.minFilter=r?$g:Bt,a.magFilter=Bt,a.generateMipmaps=e.levelCount===0,a.normalized=ag.has(t);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new vl(o,e.pixelWidth,e.pixelHeight),a.minFilter=r?ha:ot,a.magFilter=ot}return a.mipmaps=o,a.type=Ut[t],a.format=ho[t],a.colorSpace=og(e),a.needsUpdate=!0,Promise.resolve(a)}function og(e){const t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?Or:dc:t.colorPrimaries===10?t.transferFunction===2?eg:tg:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),"")}var vs,ys,lo,uo,Fr,Yt,rg,ag,ho,Ut;function ng(){return(ng=Z((()=>{Pt(),Xu(),ju(),Zu(),Ag(),vs=new URL("https://carma-dev-deployments.github.io/geoportal/assets/basis_transcoder-VXdx5NbI.wasm",""+import.meta.url).toString(),ys=new URL("https://carma-dev-deployments.github.io/geoportal/assets/basis_transcoder-o4Hde_L7.js",""+import.meta.url).toString(),lo=new WeakMap,uo=0,Yt=class uA extends nc{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Vu,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){const t=new xo(this.manager);t.setWithCredentials(this.withCredentials);const A=new xo(this.manager);A.setWithCredentials(this.withCredentials),A.setResponseType("arraybuffer");let o,r;this.transcoderPath===""?(o=t.loadAsync(ys),r=A.loadAsync(vs)):(t.setPath(this.transcoderPath),o=t.loadAsync("basis_transcoder.js"),A.setPath(this.transcoderPath),r=A.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([o,r]).then(([a,n])=>{const l=uA.BasisWorker.toString(),g=["/* constants */","let _EngineFormat = "+JSON.stringify(uA.EngineFormat),"let _EngineType = "+JSON.stringify(uA.EngineType),"let _TranscoderFormat = "+JSON.stringify(uA.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(uA.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([g])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{const f=new Worker(this.workerSourceURL),Q=this.transcoderBinary.slice(0);return f.postMessage({type:"init",config:this.workerConfig,transcoderBinary:Q},[Q]),f})}),uo>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),uo++}return this.transcoderPending}load(t,A,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const a=new xo(this.manager);a.setPath(this.path),a.setCrossOrigin(this.crossOrigin),a.setWithCredentials(this.withCredentials),a.setRequestHeader(this.requestHeader),a.setResponseType("arraybuffer"),a.load(t,n=>{this.parse(n,A,r)},o,r)}parse(t,A,o){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(lo.has(t))return lo.get(t).promise.then(A).catch(o);this._createTexture(t).then(r=>A?A(r):null).catch(o)}_createTextureFrom(t,A){const{type:o,error:r,data:{faces:a,width:n,height:l,format:g,type:f,dfdFlags:Q}}=t;if(o==="error")return Promise.reject(r);let d;if(A.faceCount===6)d=new Yg(a,g,f);else{const s=a[0].mipmaps;d=A.layerCount>1?new Zg(s,n,l,A.layerCount,g,f):new vl(s,n,l,g,f)}return d.minFilter=a[0].mipmaps.length===1?ot:ha,d.magFilter=ot,d.generateMipmaps=!1,d.needsUpdate=!0,d.colorSpace=og(A),d.premultiplyAlpha=!!(Q&1),d}async _createTexture(t,A={}){const o=Gc(new Uint8Array(t)),r=o.vkFormat===1000066e3&&o.dataFormatDescriptor[0].colorModel===167;if(!(o.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return Oc(o);const a=A,n=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(l=>this._createTextureFrom(l.data,o));return lo.set(t,{promise:n}),n}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),uo--}},Yt.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},Yt.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},Yt.EngineFormat={RGBAFormat:Ve,RGBA_ASTC_4x4_Format:HA,RGB_BPTC_UNSIGNED_Format:ic,RGBA_BPTC_Format:_o,RGBA_ETC2_EAC_Format:Pa,RGBA_PVRTC_4BPPV1_Format:Uo,RGBA_S3TC_DXT5_Format:Lo,RGB_ETC1_Format:uc,RGB_ETC2_Format:Ha,RGB_PVRTC_4BPPV1_Format:gc,RGBA_S3TC_DXT1_Format:ko},Yt.EngineType={UnsignedByteType:pe,HalfFloatType:Ct,FloatType:Jt},Yt.BasisWorker=function(){let e,t,A;const o=_EngineFormat,r=_EngineType,a=_TranscoderFormat,n=_BasisFormat;self.addEventListener("message",function(C){const c=C.data;switch(c.type){case"init":e=c.config,l(c.transcoderBinary);break;case"transcode":t.then(()=>{try{const{faces:i,buffers:p,width:I,height:h,hasAlpha:E,format:w,type:S,dfdFlags:v}=g(c.buffer);self.postMessage({type:"transcode",id:c.id,data:{faces:i,width:I,height:h,hasAlpha:E,format:w,type:S,dfdFlags:v}},p)}catch(i){console.error(i),self.postMessage({type:"error",id:c.id,error:i.message})}})}});function l(C){t=new Promise(c=>{A={wasmBinary:C,onRuntimeInitialized:c},BASIS(A)}).then(()=>{A.initializeBasis(),A.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function g(C){const c=new A.KTX2File(new Uint8Array(C));function i(){c.close(),c.delete()}if(!c.isValid())throw i(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let p;if(c.isUASTC())p=n.UASTC;else if(c.isETC1S())p=n.ETC1S;else if(c.isHDR())p=n.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const I=c.getWidth(),h=c.getHeight(),E=c.getLayers()||1,w=c.getLevels(),S=c.getFaces(),v=c.getHasAlpha(),D=c.getDFDFlags(),{transcoderFormat:k,engineFormat:G,engineType:u}=d(p,I,h,v);if(!I||!h||!w)throw i(),new Error("THREE.KTX2Loader:	Invalid texture");if(!c.startTranscoding())throw i(),new Error("THREE.KTX2Loader: .startTranscoding failed");const y=[],b=[];for(let F=0;F<S;F++){const x=[];for(let T=0;T<w;T++){const N=[];let P,H;for(let q=0;q<E;q++){const K=c.getImageLevelInfo(T,q,F);F===0&&T===0&&q===0&&(K.origWidth%4!==0||K.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(P=K.origWidth,H=K.origHeight):(P=K.width,H=K.height);let V=new Uint8Array(c.getImageTranscodedSizeInBytes(T,q,0,k));const z=c.transcodeImage(V,T,q,F,k,0,-1,-1);if(u===r.HalfFloatType&&(V=new Uint16Array(V.buffer,V.byteOffset,V.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!z)throw i(),new Error("THREE.KTX2Loader: .transcodeImage failed.");N.push(V)}const W=B(N);x.push({data:W,width:P,height:H}),b.push(W.buffer)}y.push({mipmaps:x,width:I,height:h,format:G,type:u})}return i(),{faces:y,buffers:b,width:I,height:h,hasAlpha:v,dfdFlags:D,format:G,type:u}}const f=[{if:"astcSupported",basisFormat:[n.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],engineType:[r.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[n.ETC1S,n.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],engineType:[r.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[n.ETC1S,n.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],engineType:[r.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[n.ETC1S,n.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],engineType:[r.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[n.ETC1S,n.UASTC],transcoderFormat:[a.ETC1],engineFormat:[o.RGB_ETC1_Format],engineType:[r.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[n.ETC1S,n.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],engineType:[r.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[n.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[o.RGB_BPTC_UNSIGNED_Format],engineType:[r.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[n.ETC1S,n.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[o.RGBAFormat,o.RGBAFormat],engineType:[r.UnsignedByteType,r.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[n.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[o.RGBAFormat],engineType:[r.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],Q={[n.ETC1S]:f.filter(C=>C.basisFormat.includes(n.ETC1S)).sort((C,c)=>C.priorityETC1S-c.priorityETC1S),[n.UASTC]:f.filter(C=>C.basisFormat.includes(n.UASTC)).sort((C,c)=>C.priorityUASTC-c.priorityUASTC),[n.UASTC_HDR]:f.filter(C=>C.basisFormat.includes(n.UASTC_HDR)).sort((C,c)=>C.priorityHDR-c.priorityHDR)};function d(C,c,i,p){const I=Q[C];for(let h=0;h<I.length;h++){const E=I[h];if(!(E.if&&!e[E.if])&&E.basisFormat.includes(C)&&!(p&&E.transcoderFormat.length<2)&&!(E.needsPowerOfTwo&&!(s(c)&&s(i))))return{transcoderFormat:E.transcoderFormat[p?1:0],engineFormat:E.engineFormat[p?1:0],engineType:E.engineType[0]}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function s(C){return C<=2?!0:(C&C-1)===0&&C!==0}function B(C){if(C.length===1)return C[0];let c=0;for(let I=0;I<C.length;I++){const h=C[I];c+=h.byteLength}const i=new Uint8Array(c);let p=0;for(let I=0;I<C.length;I++){const h=C[I];i.set(h,p),p+=h.byteLength}return i}},rg=new Set([Ve,Go,pA,sA]),ag=new Set([91]),ho={109:Ve,103:pA,100:sA,97:Ve,83:pA,76:sA,91:Ve,43:Ve,37:Ve,22:pA,16:pA,15:sA,9:sA,123:Go,122:Go,152:Pa,148:Ha,153:rc,154:hc,155:sc,156:zg,[aa]:HA,158:HA,157:HA,[na]:To,166:To,165:To,134:ko,133:ko,132:Na,131:Na,138:Lo,137:Lo,140:Jg,139:Hg,142:ec,141:Xg,146:_o,145:_o,[ra]:Uo,[Aa]:Uo,[oa]:Oa,[ta]:Oa},Ut={109:Jt,103:Jt,100:Jt,97:Ct,83:Ct,76:Ct,91:lc,43:pe,37:pe,22:pe,16:pe,15:pe,9:pe,123:Vg,122:oc,152:pe,148:pe,153:pe,154:pe,155:pe,156:pe,[aa]:Ct,158:pe,157:pe,[na]:Ct,166:pe,165:pe,134:pe,133:pe,132:pe,131:pe,138:pe,137:pe,140:pe,139:pe,142:pe,141:pe,146:pe,145:pe,[ra]:pe,[Aa]:pe,[oa]:pe,[ta]:pe}})))()}var ia,aA,bs,ig;function sg(){return(sg=Z((()=>{Pt(),ng(),ia="https://cdn.jsdelivr.net/npm/three@0.186.0/examples/jsm/libs/basis/",aA=null,bs=e=>({extensions:{has:t=>e.getExtension(t)!==null,get:t=>e.getExtension(t)}}),ig=(e,t=ia)=>{if(!e)return null;if(!aA){const r=new Yt;r.setTranscoderPath(t),r.detectSupport(bs(e)),aA={loader:r,users:0}}const A=aA;A.users+=1;let o=!1;return{loader:A.loader,release:()=>{o||(o=!0,A.users-=1,!(A.users>0||aA!==A)&&(aA=null,A.loader.dispose()))}}}})))()}var Qt;function OA(){return(OA=Z((()=>{Qt=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)})))()}var Ss,Fs,Dr,Ds,lg;function ug(){return(ug=Z((()=>{ga(),OA(),Ss="addons.set",Fs="workflows.run",Dr=async(e,t,A)=>{const o=await Ql(e);if(!Array.isArray(o))throw new Error(`${e} did not answer with a list`);return o.filter(Qt).find(r=>r[t]===A)},Ds=async(e,t)=>{if(Qt(t)){if(e===Ss)return t.kind;if(e===Fs)return(await Dr("workflows.list","name",t.name))?.kind}},lg=async(e,t)=>{const A=await Ds(e,t);if(typeof A=="string")return(await Dr("addons.list","kind",A))?.blockAgents===!0?`an AI may not switch the addon "${A}"`:void 0}})))()}var Hc;function gg(){return(gg=Z((()=>{Hc="carma-assistant-bridge"})))()}var nA,Rs,Ms,xs,ks,Rr,Mr,_s,xr,Ls,Ts,Us,Gs,cg;function fg(){return(fg=Z((()=>{gg(),OA(),nA="[ASSISTANT BRIDGE]",Rs=1e4,Ms=6e4,xs=15e3,ks=3e3,Rr="assistant-bridge:looked-at",Mr=(e,t)=>new Promise(A=>{const o=()=>{clearTimeout(r),window.removeEventListener("focus",o),e.removeEventListener("abort",o),A()},r=setTimeout(o,t);window.addEventListener("focus",o),e.addEventListener("abort",o),e.aborted&&o()}),_s=()=>{if(document.hasFocus())return Date.now();try{return Number(sessionStorage.getItem(Rr))||0}catch{return 0}},xr=e=>{try{sessionStorage.setItem(Rr,String(e))}catch{}},Ls=(e,t)=>new Promise(A=>{const o=document.createElement("iframe"),r=g=>{clearTimeout(l),window.removeEventListener("message",n),t.removeEventListener("abort",a),o.remove(),A(g)},a=()=>{r(!1)},n=({source:g,data:f})=>{g===o.contentWindow&&f==="carma-assistant-bridge"&&r(!0)},l=setTimeout(a,ks);window.addEventListener("message",n),t.addEventListener("abort",a),o.hidden=!0,o.src=`${e}/bridge/hello`,document.body.append(o)}),Ts=()=>typeof crypto.randomUUID=="function"?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,12)}`,Us=e=>Qt(e)&&(e.kind==="list"||e.kind==="call"&&typeof e.name=="string"),Gs=e=>Qt(e)&&typeof e.id=="string"&&Us(e.request),cg=({baseUrl:e,answer:t,errorOf:A,debug:o=!1,quiet:r=!1,onStatus:a})=>{const n=e.replace(/\/+$/,""),l=Ts(),g=new AbortController,{signal:f}=g,Q=async p=>{await fetch(`${n}/bridge/reply`,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(p),signal:f})},d=async({id:p,request:I})=>{const h=I.kind==="call"?I.name:I.kind;console.info(`${nA} ${h}`,I.kind==="call"?I.input:"");try{const E=await t(I)??null;o&&console.info(`${nA} ${h} answered`,E),await Q({id:p,ok:!0,result:E})}catch(E){if(f.aborted)return;const w=A(E);console.warn(`${nA} ${h} failed:`,w.message),await Q({id:p,ok:!1,error:w})}};let s=_s();xr(s);let B=!1;const C=()=>{if(s=Date.now(),xr(s),B){const p=new URLSearchParams({page:l,looked:String(s)});fetch(`${n}/bridge/looked?${p}`,{method:"POST",signal:f}).catch(()=>{})}};window.addEventListener("focus",C,{signal:f});const c=async()=>{const p=new URLSearchParams({page:l,url:window.location.href,title:document.title,looked:String(s)});B=!0;try{const I=await fetch(`${n}/bridge/poll?${p}`,{cache:"no-store",signal:f});if(!I.ok)throw new Error(`poll answered ${String(I.status)}`);return await I.json()}finally{B=!1}};return(async()=>{let p=0,I=!1;for(a?.("connecting");!f.aborted;)try{if(r&&!I&&!await Ls(n,f))throw new Error("no server");const h=await c();I||console.info(`${nA} connected to ${n}`),I=!0,p=0;const E=h.released===!0;a?.(E?"elsewhere":"connected");const w=Array.isArray(h.requests)?h.requests:[];for(const S of w)Gs(S)&&await d(S);E&&await Mr(f,xs)}catch(h){if(f.aborted)break;p+=1,p===1&&!r&&console.warn(`${nA} no connection to ${n}, retrying:`,h instanceof Error?h.message:h),I=!1,a?.("offline"),await Mr(f,Math.min(r?Ms:Rs,1e3*2**(p-1)))}})(),()=>{g.abort()}}})))()}var Ps,Ns,hg;function dg(){return(dg=Z((()=>{Ps=40,Ns=()=>{const e=`onmessage = () => setTimeout(() => postMessage(0), ${String(Ps)});`,t=URL.createObjectURL(new Blob([e])),A=new Worker(t);return URL.revokeObjectURL(t),A},hg=async(e,t)=>{if(document.visibilityState==="visible")return t();const A=Ns();A.onmessage=()=>{document.visibilityState!=="visible"&&e()?.redraw(),A.postMessage(0)},A.postMessage(0);try{return await t()}finally{A.terminate()}}})))()}var kr,_r,Os,Hs,Lr,Ws,qs,iA,gA;function mg(){return(mg=Z((()=>{Gg(),kr=Ne().min(-90).max(90).describe("latitude, WGS84 degrees"),_r=Ne().min(-180).max(180).describe("longitude, WGS84 degrees"),Os=Ne().min(0).max(24).describe("map zoom; 18 shows a few houses, 16 a street, 14 a district, 12 a whole city"),Hs=st({}),Lr=Lg().describe("nothing; the call has been carried out"),Ws=["default","featureInfo","measurement","print"],qs=500,iA=e=>({...e,ai:!0}),gA={getState:iA({name:"page.getState",title:"What the page shows",description:"The page at a glance: camera, whether the 3D view is on, UI mode, layers on the map (bottom first), selected base map, base maps on offer, number of marks. A good first call.",input:Hs,output:st({url:it(),title:it(),view:st({lat:Ne(),lng:Ne(),zoom:Ne(),pitch:Ne().describe("tilt in degrees, 0 = straight down"),bearing:Ne().describe("rotation in degrees, 0 = north up")}).nullable().describe("null before the map is up"),view3D:Zt().describe("the 3D view is on; mapping3D.setEnabled switches it"),mode:it().nullable().describe("null on a page without modes"),layers:Mo(st({id:it(),title:it(),visible:Zt()})),background:it().nullable().describe("group of the selected base map; null when the page does not tell"),backgrounds:Mo(st({id:it().describe("what mapping2D.setBackgroundLayer takes"),title:it(),group:it()})),marks:Ne()}),readOnly:!0}),setMode:iA({name:"page.setMode",title:"Switch the UI mode",description:"Switches the page between its normal map (default), feature info (Sachdatenabfrage: a click reads layer attributes), measurement (Messmodus) and print. Only the geoportal has these modes.",input:st({mode:Tg(Ws)}),output:Lr}),moveCamera:iA({name:"page.moveCamera",title:"Tilt, turn and move the camera",description:"Flies the camera to a tilt and a rotation, optionally to a point and a zoom in the same flight, waits until it stands still and tells where it ended. What is left out stays as it is. The map only tilts and turns in the 3D view (mapping3D.setEnabled) or while a 3D layer is on it; otherwise it comes back with pitch 0 and bearing 0.",input:st({lat:kr.optional(),lng:_r.optional(),zoom:Os.optional(),pitch:Ne().min(0).max(85).optional().describe("tilt in degrees, 0 = straight down; buildings show as 3D models from about 45"),bearing:Ne().min(-180).max(360).optional().describe("rotation in degrees, 0 = north up, 90 = looking east")}).refine(e=>e.lat===void 0==(e.lng===void 0),"give lat and lng together"),output:st({lat:Ne(),lng:Ne(),zoom:Ne(),pitch:Ne(),bearing:Ne()})}),getScreenshot:iA({name:"page.getScreenshot",title:"Picture of the page",description:"A picture of the page as the user sees it: the map with its controls, info box and dialogs, or the map alone. Waits until the map has loaded what is in view. Works in a covered window or a tab in the background too, but there the browser is slow and a full map can take half a minute. Shows what a change looks like without a browser of your own; page.getState answers cheaper what is on the map. 3D models can still be on their way: take it again when they are missing.",input:st({controls:Zt().default(!0).describe("false: the map alone, without what lies over it")}),output:st({image:it().describe("data url"),width:Ne().describe("of the window, in css pixels"),height:Ne(),complete:Zt().describe("false: the map was still loading when time ran out"),background:Zt().describe("the window is covered or its tab not in front"),url:it()}),readOnly:!0}),setMarks:iA({name:"marks.set",title:"Mark points",description:"Puts pins with labels on the map, in place of the ones before; an empty list takes them away. For a quick 'where is X'. A result worth keeping belongs in a data layer (dataLayers.add).",input:st({marks:Mo(st({lat:kr,lng:_r,label:it().optional().describe("text above the pin")})).max(qs),fit:Zt().default(!0).describe("move the map so that every pin is in view")}),output:Lr})}})))()}var zs,Ys,Js,Ks,Vs,Xs,Tr,js,$s,Zs,el,tl,Al,ol,rl,Ig;function pg(){return(pg=Z((()=>{zs=1500,Ys=.85,Js=1e4,Ks=3e4,Vs=1e3,Xs=200,Tr="http://www.w3.org/2000/svg",js="script, link, style, iframe, video, template, noscript",$s=e=>new Promise(t=>{const A=performance.now(),o=document.visibilityState==="visible"?Js:Ks;let r=null;const a=f=>{clearInterval(g),e.off("render",l),e.off("idle",n),t(f)},n=()=>{a(!0)},l=()=>{const f=performance.now();if(!e.loaded()||e.isMoving())r=null;else if(r??=f,f-r>=Vs){a(!0);return}f-A>=o&&a(!1)},g=setInterval(l,Xs);e.on("render",l),e.on("idle",n),e.triggerRepaint()}),Zs=e=>{e.redraw();const t=e.getCanvas(),A=document.createElement("canvas");return A.width=t.width,A.height=t.height,A.getContext("2d")?.drawImage(t,0,0),A},el=e=>new Promise((t,A)=>{const o=new FileReader;o.onload=()=>{t(o.result)},o.onerror=()=>{A(o.error??new Error("unreadable image"))},o.readAsDataURL(e)}),tl=async e=>{if(e===""||e.startsWith("data:"))return e||null;try{const t=await fetch(e,{cache:"force-cache"});return t.ok?await el(await t.blob()):null}catch{return null}},Al=()=>[...document.styleSheets,...document.adoptedStyleSheets].flatMap(e=>{try{return Array.from(e.cssRules,t=>t.cssText)}catch{return[]}}).join(`
`),ol=async(e,t)=>{const A=document.implementation.createHTMLDocument("");for(const{name:f,value:Q}of document.documentElement.attributes)A.documentElement.setAttribute(f,Q);const o=A.importNode(document.body,!0);A.body.replaceWith(o);const r=[...o.querySelectorAll("*")],a=[];[...document.body.querySelectorAll("*")].forEach((f,Q)=>{const d=r[Q];if(f instanceof HTMLCanvasElement&&d instanceof HTMLCanvasElement){const s=A.createElement("img");for(const{name:B,value:C}of f.attributes)s.setAttribute(B,C);s.style.width=`${String(f.clientWidth)}px`,s.style.height=`${String(f.clientHeight)}px`,f===e&&t?(s.src=t.toDataURL("image/jpeg",.92),s.style.opacity="1"):s.src=f.toDataURL(),d.replaceWith(s)}else if(f instanceof HTMLImageElement&&d instanceof HTMLImageElement)a.push(tl(f.currentSrc||f.src).then(s=>{d.removeAttribute("srcset"),s===null?(d.removeAttribute("src"),d.style.visibility="hidden"):d.setAttribute("src",s)}));else if(f instanceof HTMLInputElement&&d instanceof HTMLInputElement)d.setAttribute("value",f.value),d.toggleAttribute("checked",f.checked);else if(f instanceof HTMLTextAreaElement&&d)d.textContent=f.value;else if(f.scrollTop>0){const s=d?.firstElementChild;s instanceof HTMLElement&&(s.style.marginTop=`${String(-f.scrollTop)}px`)}}),await Promise.all(a);for(const f of o.querySelectorAll(js))f.remove();const n=A.createElement("style");n.textContent=`${Al()}
*,*::before,*::after{animation:none!important;transition:none!important}`,A.head.replaceChildren(n);const l=document.createElementNS(Tr,"svg");l.setAttribute("width",String(window.innerWidth)),l.setAttribute("height",String(window.innerHeight)),l.style.fontSize=getComputedStyle(document.documentElement).fontSize;const g=document.createElementNS(Tr,"foreignObject");return g.setAttribute("width","100%"),g.setAttribute("height","100%"),g.append(A.documentElement),l.append(g),new XMLSerializer().serializeToString(l)},rl=async e=>{const t=new Image;return t.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`,await t.decode(),t},Ig=async(e,{controls:t})=>{if(!e&&!t)throw new Error("the map is not ready");const A=document.visibilityState!=="visible",o=e?await $s(e):!1,r=e?Zs(e):void 0,a=e?.getCanvas(),{width:n,height:l}=t||!a?{width:window.innerWidth,height:window.innerHeight}:{width:a.clientWidth,height:a.clientHeight},g=t||!r?await rl(await ol(a,r)):r,f=Math.min(window.devicePixelRatio,zs/Math.max(n,l)),Q=document.createElement("canvas");Q.width=Math.round(n*f),Q.height=Math.round(l*f);const d=Q.getContext("2d");if(!d)throw new Error("no 2d context for the picture");return d.fillStyle="#fff",d.fillRect(0,0,Q.width,Q.height),d.drawImage(g,0,0,Q.width,Q.height),{image:Q.toDataURL("image/jpeg",Ys),width:n,height:l,complete:o,background:A}}})))()}var sa,Eg;function Cg(){return(Cg=Z((()=>{OA(),sa=e=>{const t=e?.getState(),A=Qt(t)?t.ui:void 0;return Qt(A)&&typeof A.mode=="string"?A.mode:null},Eg=(e,t)=>{e?.dispatch({type:"ui/setUIMode",payload:t})}})))()}var al,nl,Ur,Gr,Pr,il,sl,ll,Bg;function wg(){return(wg=Z((()=>{ga(),Bl(),OA(),mg(),pg(),Cg(),al=18,nl=80,Ur=1,Gr=e=>{const t=e();if(!t)throw new Error("the map is not ready");return t},Pr=e=>{const{lat:t,lng:A}=e.getCenter();return{lat:t,lng:A,zoom:e.getZoom()+Ur,pitch:Math.round(e.getPitch()),bearing:Math.round(e.getBearing())}},il=({carma:e,store:t})=>{const A=t?.getState(),o=Qt(A)?A.mapping:void 0,r=Qt(o)?o.layers:void 0;return Array.isArray(r)?r.flatMap(a=>{if(!Qt(a)||typeof a.id!="string")return[];const{id:n,title:l,visible:g}=a;return[{id:n,title:typeof l=="string"?l:n,visible:g!==!1}]}):e.mapping2D.getLayerIDs().map(a=>({id:a,title:a,visible:e.mapping2D.getLayerVisibility(a)!==!1}))},sl=({carma:e,store:t,getMap:A,marks:o})=>{const r=A(),a=e.config.getMappingConfig();return{url:window.location.href,title:document.title,view:r?Pr(r):null,view3D:e.mapping3D.isEnabled(),mode:sa(t),layers:il({carma:e,store:t}),background:a?.backgroundLayer?.selectedLayerId??null,backgrounds:e.mapping2D.getBackgroundLayers(),marks:o.count()}},ll=(e,t)=>{const[A]=t;if(!A)return;if(t.length===1){e.mapping2D.flyTo(A.lat,A.lng,al);return}const o=t.map(({lng:a})=>a),r=t.map(({lat:a})=>a);e.mapping2D.fitBounds(Math.min(...o),Math.min(...r),Math.max(...o),Math.max(...r),nl)},Bg=e=>{const{carma:t,store:A,getMap:o,marks:r}=e,a=()=>o()!==null;return[mA({...gA.getState,run:()=>sl(e)}),mA({...gA.setMode,isAvailable:()=>sa(A)!==null,run:({mode:n})=>(Eg(A,n),null)}),mA({...gA.moveCamera,isAvailable:a,run:async({lat:n,lng:l,zoom:g,pitch:f,bearing:Q})=>{const d=Gr(o),s=_g(d)?.restricted??!1;return d.flyTo({...n!==void 0&&l!==void 0&&{center:[l,n]},...g!==void 0&&{zoom:g-Ur},...f!==void 0&&{pitch:f},...Q!==void 0&&!s&&{bearing:Q}}),await t.mapping2D.whenStill(),Pr(d)}}),mA({...gA.getScreenshot,run:async({controls:n})=>({...await Ig(o(),{controls:n}),url:window.location.href})}),mA({...gA.setMarks,isAvailable:a,run:async({marks:n,fit:l})=>(r.set(Gr(o),n),l&&(ll(t,n),await t.mapping2D.whenStill()),null)})]}})))()}var ul,go,gl,Qg;function vg(){return(vg=Z((()=>{ul=xg(la(),1),go="#d6001c",gl=e=>{const t=document.createElement("div");if(t.style.cssText="display:flex;flex-direction:column;align-items:center;pointer-events:none;z-index:1;",e){const o=document.createElement("div");o.textContent=e,o.style.cssText=["background:rgba(255,255,255,0.95)",`border:1px solid ${go}`,"border-radius:4px","padding:1px 5px","margin-bottom:3px","font:12px/1.3 system-ui,sans-serif","color:#222","white-space:nowrap","max-width:260px","overflow:hidden","text-overflow:ellipsis","box-shadow:0 1px 3px rgba(0,0,0,0.3)"].join(";"),t.appendChild(o)}const A=document.createElement("div");return A.style.cssText=`width:14px;height:14px;border-radius:50%;background:${go};border:2px solid #fff;box-shadow:0 0 0 1px ${go},0 1px 4px rgba(0,0,0,0.4);`,t.appendChild(A),t},Qg=()=>{let e=[];const t=()=>{e.forEach(A=>A.remove()),e=[]};return{set(A,o){t(),e=o.map(r=>new ul.default.Marker({element:gl(r.label),anchor:"bottom",offset:[0,9]}).setLngLat([r.lng,r.lat]).addTo(A))},count:()=>e.length,clear:t}}})))()}var cl,fl,Nr,mo,yg,bg,Sg;function Ta(){return(Ta=Z((()=>{Ng(),cl="assistant",fl=3171,Nr=()=>{const e=new URLSearchParams(window.location.search);return e.has("assistant")?e.get(cl):Og().assistant??null},mo=()=>/^(localhost|127\.0\.0\.1|\[::1\]|.+\.localhost)$/.test(window.location.hostname),yg=()=>{const e=Nr();return e===null?mo()&&!navigator.webdriver:e!=="off"},bg=()=>Nr()==="debug",Sg=()=>{const{port:e}=window.location;return`http://${mo()&&e!==""?`p${e}.localhost`:"localhost"}:${String(fl)}`}})))()}var qt,hl,Fg;function Dg(){return(Dg=Z((()=>{qt=ua(),ga(),ug(),fg(),dg(),wg(),vg(),Ta(),hl=e=>({code:e instanceof Ga?e.code:"failed",message:e instanceof Error?e.message:String(e)}),Fg=({config:e,carma:t,libreMap:A,store:o})=>{const[r]=qt.useState(yg),[a]=qt.useState(bg),[n]=qt.useState(Sg),l=e?.bridgeUrl??n,g=qt.useRef(A);g.current=A;const f=qt.useRef(Qg());return qt.useEffect(()=>{if(!r)return;const Q=f.current,d=Ug(Bg({carma:t,store:o,getMap:()=>g.current,marks:Q})),B=cg({baseUrl:l,answer:async C=>{if(C.kind==="list")return Pg().filter(i=>i.ai);const c=await lg(C.name,C.input);if(c)throw new Ga("not-for-ai",c);return hg(()=>g.current,()=>Ql(C.name,C.input,{caller:"ai"}))},errorOf:hl,debug:a,quiet:mo()});return()=>{B(),d(),Q.clear()}},[r,l,t,o,a]),null}})))()}function Rg(){return(Rg=Z((()=>{Dg(),Ta()})))()}var Wc=kg({AssistantBridge:()=>Fg,CageIndicatorBadge:()=>Sl,KTX2_TRANSCODER_PATH:()=>ia,RIPPLE_FIELD_METERS:()=>64,RIPPLE_RESOLUTION:()=>Bo,RIPPLE_WAVE_SPEED:()=>_a,RunoffWaterTuningPanel:()=>Uu,acquireKtx2TextureLoader:()=>ig,createBlendLayer:()=>Ll,createFlowLayer:()=>gu,createI3sTilesPlugin:()=>Ju,createRippleSim:()=>La,createRunoffWater:()=>xu,defaultRunoffWaterParams:()=>yo});function Mg(){return(Mg=Z((()=>{Fl(),Ul(),fu(),Pu(),Ku(),sg(),Rg()})))()}var dl,qc,zc,Yc,lt,ml,xA,kA,Il,Jc,Kc,pl,Vc,El,Xc,jc,$c,Zc,ef,Cl,tf;function Af(){return(Af=Z((()=>{Mg(),dl=ua(),Bc(),wc(),Bl(),qc={pathFactor:8,speed:36,width:1,color:"#326C88",profile:[{zoom:16,fade:.8,maxAge:50},{zoom:17,fade:.83,maxAge:80},{zoom:18,fade:.86,maxAge:110},{zoom:19,fade:.89,maxAge:140},{zoom:20,fade:.92,maxAge:170},{zoom:21,fade:.95,maxAge:200}]},zc={uvCorrection:{u:-1,v:-1},minZoom:16,animateWhileMoving:!0,opacity:1,viewportBuffer:1.3,debounceMs:250,occlusion:!0,altitudeM:0,levels:1,levelSpacingM:1,renderer:"canvas"},Yc=1024,lt=Object.values(Object.assign({"../../../../../cage/cage-submodule/src/mapping-addons/index.ts":Wc}))[0]??{},ml="featureFlagNoCage",xA=()=>!!Cc()[ml],kA=lt.CageIndicatorBadge,Il=e=>xA()||!kA?null:dl.createElement(kA,e),Jc=kA?Il:void 0,Kc=lt.AssistantBridge,pl=lt.createBlendLayer,Vc=()=>xA()?void 0:pl,El=lt.createFlowLayer,Xc=()=>xA()?void 0:El,lt.createI3sTilesPlugin&&Qc("i3s",lt.createI3sTilesPlugin),vc(lt.acquireKtx2TextureLoader),jc=lt.createRippleSim,$c=lt.RIPPLE_RESOLUTION??1024,Zc=lt.createRunoffWater,ef=lt.RunoffWaterTuningPanel,Cl=!!kA,tf=()=>{const e=xA();return Cl&&!e}})))()}export{Kc as a,xA as c,tf as d,$c as i,Vc as l,zc as n,jc as o,qc as r,Af as s,Jc as t,Xc as u};
