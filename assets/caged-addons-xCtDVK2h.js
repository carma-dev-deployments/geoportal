import{n as oe,r as ql}from"./rolldown-runtime-BsfBoppg.js";import{n as ts}from"./vendor-maplibre-DXGTeEsb.js";import{t as zl}from"./src-DrhrQhzj.js";import{O as As,c as os}from"./vendor-react-core-DcVJmzeT.js";import{gr as Yl,yr as Jl}from"./src-DoadHP5l.js";import{$t as Kl,A as Vl,An as vt,At as Xl,C as Nt,D as rs,Dn as jl,E as $l,En as Zl,It as Ct,J as mt,M as Tr,On as dr,Ot as Ir,Q as eg,Qn as tg,Qt as Ag,R as og,Rt as rg,S as _t,T as ag,Tn as ng,U as Ot,V as Co,Vt as Ur,Wt as as,Xn as Ce,Yt as ig,Z as sg,Zn as lg,Zt as gg,_ as ug,_t as Gr,a as Lt,an as ia,bn as eA,bt as cg,cn as po,dn as fg,en as hg,er as dg,fn as Ig,g as iA,gn as sA,gt as At,hn as sa,in as Eo,j as Wt,kn as ns,kt as eo,ln as Bo,mn as mg,nn as MA,nr as vA,on as la,or as oo,pn as ga,q as Cg,rn as wo,rr as yA,sn as Qo,tn as Ke,tr as Le,un as vo,w as pg,wn as Eg,xn as ua,yt as Bg}from"./three.module-DralSTXQ.js";import{o as wg,t as Qg}from"./src-MjYhv4tJ.js";import{r as vg,t as yg}from"./src-0vEZG6Pp.js";import{b as bg,w as Sg,x as Fg}from"./three-tiles-runtime-ROgdVrFX.js";var lA,ca,fa,is;function ss(){return(ss=oe((()=>{Qg(),lA=os(),ca="topright",fa=100,is=({config:t})=>{const e=t?.position??ca,A=t?.order??fa;return lA.jsx(wg,{position:e,order:A,children:lA.jsxs("div",{style:{background:"rgba(0, 0, 0, 0.8)",borderRadius:"6px",boxShadow:"0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",color:"#ffffff",outline:"1px solid rgba(255, 255, 255, 0.1)",outlineOffset:"-1px",padding:"6px 10px",pointerEvents:"auto"},children:[lA.jsx("div",{style:{fontSize:"10px",fontWeight:600,letterSpacing:"0.09em",lineHeight:1},children:"cage"}),lA.jsx("div",{style:{fontFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",fontSize:"11px",lineHeight:1,marginTop:"4px"},children:"opened"})]})})}})))()}function Dg(t,e){const A=[];for(let o=0;o<t;o++)A.push(new Float64Array(e));return A}function Rg(t,e,A){const o=t[e];t[e]=t[A],t[A]=o}function Mg(t,e){const A=t.length;let o=0,r=0;for(;o<A&&r<=A;){let a=0,i=-1/0;for(let l=o;l<A;l++){const c=Math.abs(t[l][r]);c>i&&(a=l,i=c)}if(t[a][r]===0)r++;else{Rg(t,o,a);for(let l=o+1;l<A;l++){const c=t[l][r]/t[o][r];t[l][r]=0;for(let p=r+1;p<=A;p++)t[l][p]-=t[o][p]*c}o++,r++}}for(let a=A-1;a>=0;a--){let i=0;t[a][a]&&(i=t[a][A]/t[a][a]),e[a]=i;for(let l=a-1;l>=0;l--)t[l][A]-=t[l][a]*i,t[l][a]=0}return e}var ls;function gs(){return(gs=oe((()=>{ls=class{xs;ys;ks;constructor(t,e){this.xs=t,this.ys=e,this.ks=this.getNaturalKs(new Float64Array(t.length))}getNaturalKs(t){const{xs:e,ys:A}=this,o=e.length-1,r=Dg(o+1,o+2);for(let a=1;a<o;a++)r[a][a-1]=1/(e[a]-e[a-1]),r[a][a]=2*(1/(e[a]-e[a-1])+1/(e[a+1]-e[a])),r[a][a+1]=1/(e[a+1]-e[a]),r[a][o+1]=3*((A[a]-A[a-1])/((e[a]-e[a-1])*(e[a]-e[a-1]))+(A[a+1]-A[a])/((e[a+1]-e[a])*(e[a+1]-e[a])));return r[0][0]=2/(e[1]-e[0]),r[0][1]=1/(e[1]-e[0]),r[0][o+1]=3*(A[1]-A[0])/((e[1]-e[0])*(e[1]-e[0])),r[o][o-1]=1/(e[o]-e[o-1]),r[o][o]=2/(e[o]-e[o-1]),r[o][o+1]=3*(A[o]-A[o-1])/((e[o]-e[o-1])*(e[o]-e[o-1])),Mg(r,t)}getIndexBefore(t){let e=0,A=this.xs.length,o=0;for(;e<A;)o=Math.floor((e+A)/2),this.xs[o]<t&&o!==e?e=o:this.xs[o]>=t&&o!==A?A=o:A=e;return e+1}at(t){const e=this.getIndexBefore(t),A=(t-this.xs[e-1])/(this.xs[e]-this.xs[e-1]),o=this.ks[e-1]*(this.xs[e]-this.xs[e-1])-(this.ys[e]-this.ys[e-1]),r=-this.ks[e]*(this.xs[e]-this.xs[e-1])+(this.ys[e]-this.ys[e-1]);return(1-A)*this.ys[e-1]+A*this.ys[e]+A*(1-A)*(o*(1-A)+r*A)}}})))()}var ha,yo,da,Ia,bo,mr,us;function Pr(){return(Pr=oe((()=>{gs(),ha=[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],yo=[.85,.9,.96,1.01,1.04,1.05,1.04,1.01,.96,.9,.85],da=new ls(ha,yo),Ia=yo[0],bo=(t,e,A)=>{const o=(t-e*A)/A;let r;return o<0?r=0:o<=1?r=o:o<=2?r=1-(o-1):r=0,r*da.at(r)/Ia},mr=(t,e)=>{const A=Math.round((t-e/2)/e),o=A+1;return{layerIndex0:A,layerIndex1:o,opacity0:bo(t,A-1,e),opacity1:bo(t,o-1,e)}},us=(t,e)=>(t-1)*e})))()}var So,Fo,ma,Ca,cs;function hs(){return(hs=oe((()=>{So=6378137,Fo=(t,e)=>[t*Math.PI*So/180,So*Math.log(Math.tan(Math.PI/4+Math.max(Math.min(e,89.999999),-89.999999)*Math.PI/360))],ma=(t,e,A)=>{const o=t.srs==="EPSG:3857"||t.srs==="EPSG:900913",[r,a]=o?Fo(A.west,A.south):[A.west,A.south],[i,l]=o?Fo(A.east,A.north):[A.east,A.north],c=t.version==="1.3.0"?"crs":"srs",p=new URLSearchParams({request:"GetMap",service:"WMS",version:t.version,[c]:t.srs,bbox:`${r},${a},${i},${l}`,width:String(Math.round(A.width)),height:String(Math.round(A.height)),layers:e,styles:t.styles,format:t.format,transparent:String(t.transparent)}),y=t.url.includes("?")?"&":"?";return t.url+y+p.toString()},Ca=async t=>{const e=await fetch(t,{mode:"cors"});if(!e.ok)throw new Error(`GetMap HTTP ${e.status}`);return e.blob()},cs=class fs{conf;fetchFrame;onFrame;onReload;onError;frames;generation=0;loaded=0;destroyed=!1;queue=[];inFlight=0;static MAX_CONCURRENT=6;constructor({conf:e,fetchFrame:A=Ca,onFrame:o,onReload:r,onError:a}){this.conf=e,this.fetchFrame=A,this.onFrame=o,this.onReload=r,this.onError=a,this.frames=new Array(e.layers.length).fill(void 0)}get total(){return this.conf.layers.length}get loadedCount(){return this.loaded}get(e){return this.frames[e]}reload(e,A=[]){if(this.destroyed)return;const o=++this.generation;this.releaseFrames(),this.frames=new Array(this.conf.layers.length).fill(void 0),this.loaded=0,this.onReload?.(this.total);const r=this.conf.layers.length,a=[];for(const i of A)i>=0&&i<r&&!a.includes(i)&&a.push(i);for(let i=0;i<r;i++)a.includes(i)||a.push(i);this.queue=a.map(i=>({url:ma(this.conf,this.conf.layers[i],e),index:i,generation:o})),this.pump()}pump(){for(;this.inFlight<fs.MAX_CONCURRENT&&this.queue.length>0;){const e=this.queue.shift();if(!e)return;this.inFlight++,this.loadFrame(e.url,e.index,e.generation).finally(()=>{this.inFlight--,this.destroyed||this.pump()})}}async loadFrame(e,A,o){try{const r=await this.fetchFrame(e);if(o!==this.generation||this.destroyed)return;const a=await createImageBitmap(r);if(o!==this.generation||this.destroyed){a.close();return}this.frames[A]=a,this.loaded++,this.onFrame?.(A,this.loaded,this.total)}catch(r){if(o!==this.generation||this.destroyed)return;this.onError?.(A,r)}}releaseFrames(){for(const e of this.frames)e?.close()}destroy(){this.destroyed=!0,this.generation++,this.queue=[],this.releaseFrames(),this.frames=[],this.loaded=0}}})))()}var ds;function Is(){return(Is=oe((()=>{Pr(),hs(),ds=({map:t,wmsUrl:e,layers:A,styles:o,intermediateValuesCount:r=20,format:a="image/png",version:i="1.1.1",transparent:l=!0,srs:c="EPSG:3857",opacity:p=1,viewportBuffer:y=1.5,beforeId:m,id:s=`cage-wms-blend-${Math.random().toString(36).slice(2,10)}`,fetchFrame:B,onFrameLoaded:E,onFramesReset:u,onError:n})=>{const d=`${s}-source`,I=`${s}-layer`,h={url:e,layers:A,styles:o,format:a,version:i,transparent:l,srs:c},C=document.createElement("canvas"),w=C.getContext("2d");if(!w)throw new Error("createBlendLayer: no 2d context");let S=0,Q=!1,D,k=p,G=!0;const g=()=>G?k:0,v=()=>{t.getLayer(I)&&t.setPaintProperty(I,"raster-opacity",g())};let b,F;const x=new cs({conf:h,fetchFrame:B,onFrame:(R,J,ee)=>{F&&K()?z():V(),E?.(J,ee)},onReload:R=>u?.(R),onError:n}),T=()=>{const R=t.getBounds(),J=t.getCanvas();return{west:R.getWest(),south:R.getSouth(),east:R.getEast(),north:R.getNorth(),width:J.clientWidth,height:J.clientHeight}},N=Math.max(1,y),P=R=>{const J=(R.east-R.west)*(N-1)/2,ee=(R.north-R.south)*(N-1)/2;return{west:R.west-J,east:R.east+J,south:Math.max(R.south-ee,-85),north:Math.min(R.north+ee,85),width:Math.round(R.width*N),height:Math.round(R.height*N)}},O=(R,J)=>{if(!R||J.west<R.west||J.east>R.east||J.south<R.south||J.north>R.north)return!1;const ee=(R.east-R.west)/R.width,te=(J.east-J.west)/J.width;return Math.abs(ee-te)<=ee*.001},W=()=>{const R=t.getSource(d);R&&(R.play(),D!==void 0&&cancelAnimationFrame(D),D=requestAnimationFrame(()=>{D=requestAnimationFrame(()=>{D=void 0,t.getSource(d)?.pause()})}))},q=()=>{const{layerIndex0:R,layerIndex1:J,opacity0:ee,opacity1:te}=mr(S,r),ge=[];return R>=0&&ee>0&&ge.push(R),J<A.length&&te>0&&ge.push(J),ge},K=()=>q().every(R=>!!x.get(R)),V=()=>{if(Q||F)return;const{layerIndex0:R,layerIndex1:J,opacity0:ee,opacity1:te}=mr(S,r),ge=R>=0&&ee>0,de=J<A.length&&te>0,fe=ge?x.get(R):void 0,he=de?x.get(J):void 0;ge&&!fe||de&&!he||(w.clearRect(0,0,C.width,C.height),fe&&(w.globalAlpha=Math.min(ee,1),w.drawImage(fe,0,0,C.width,C.height)),he&&(w.globalAlpha=Math.min(te,1),w.drawImage(he,0,0,C.width,C.height)),w.globalAlpha=1,W())},z=()=>{Q||!F||(b=F,F=void 0,C.width=Math.round(b.width),C.height=Math.round(b.height),t.getSource(d)?.setCoordinates($(b)),V())},$=R=>[[R.west,R.north],[R.east,R.north],[R.east,R.south],[R.west,R.south]],f=()=>{if(Q)return;const R=T();R.width===0||R.height===0||O(b,R)&&!F||F&&O(F,R)||(F=P(R),x.reload(F,q()))},Z=()=>{if(Q||!t.getStyle())return;const R=T();R.width===0||R.height===0||(t.getSource(d)||(b||(b=P(R),C.width=Math.max(1,Math.round(b.width)),C.height=Math.max(1,Math.round(b.height)),x.reload(b,q())),t.addSource(d,{type:"canvas",canvas:C,coordinates:$(b),animate:!1})),t.getLayer(I)||t.addLayer({id:I,type:"raster",source:d,paint:{"raster-opacity":g(),"raster-opacity-transition":{duration:0,delay:0},"raster-fade-duration":0}},m),O(b,R)?V():f())};return t.on("moveend",f),t.on("resize",f),t.on("styledata",Z),Z(),{setPosition:R=>{S=R,F&&K()?z():V()},getMaxPosition:()=>us(A.length,r),setOpacity:R=>{Q||(k=Math.max(0,Math.min(R,1)),v())},setVisible:R=>{Q||G===R||(G=R,v())},getLoadedCount:()=>x.loadedCount,destroy:()=>{Q||(Q=!0,D!==void 0&&cancelAnimationFrame(D),t.off("moveend",f),t.off("resize",f),t.off("styledata",Z),t.getLayer(I)&&t.removeLayer(I),t.getSource(d)&&t.removeSource(d),x.destroy())}}}})))()}function ms(){return(ms=oe((()=>{Is(),Pr()})))()}var qe,Do,Ne,pa,Ea,Cs;function ps(){return(ps=oe((()=>{qe={imageWidth:256,imageLength:257,bitsPerSample:258,compression:259,stripOffsets:273,samplesPerPixel:277,rowsPerStrip:278,stripByteCounts:279,planarConfiguration:284,predictor:317,tileWidth:322,tileLength:323,tileOffsets:324,sampleFormat:339,modelPixelScale:33550,modelTiepoint:33922,gdalNoData:42113},Do={1:1,2:1,3:2,4:4,5:8,6:1,7:1,8:2,9:4,10:8,11:4,12:8},Ne=t=>{throw new Error(`[flow-field tiff] ${t}`)},pa=(t,e,A)=>{const o=Do[e.type]??Ne(`unknown field type ${e.type}`),r=new Array(e.count);for(let a=0;a<e.count;a++){const i=e.offset+a*o;switch(e.type){case 1:case 2:case 7:r[a]=t.getUint8(i);break;case 3:r[a]=t.getUint16(i,A);break;case 4:r[a]=t.getUint32(i,A);break;case 6:r[a]=t.getInt8(i);break;case 8:r[a]=t.getInt16(i,A);break;case 9:r[a]=t.getInt32(i,A);break;case 11:r[a]=t.getFloat32(i,A);break;case 12:r[a]=t.getFloat64(i,A);break;case 5:r[a]=t.getUint32(i,A)/t.getUint32(i+4,A);break;case 10:r[a]=t.getInt32(i,A)/t.getInt32(i+4,A);break;default:Ne(`unhandled field type ${e.type}`)}}return r},Ea=(()=>{const t=new Uint16Array([1]);return new Uint8Array(t.buffer)[0]===1})(),Cs=t=>{const e=new DataView(t);t.byteLength<8&&Ne("response too short to be a TIFF");const A=e.getUint16(0,!1);A!==18761&&A!==19789&&Ne("not a TIFF: bad byte-order mark");const o=A===18761,r=e.getUint16(2,o);r===43&&Ne("BigTIFF is not supported"),r!==42&&Ne(`not a TIFF: magic ${r}`);const a=e.getUint32(4,o),i=e.getUint16(a,o),l=new Map;for(let q=0;q<i;q++){const K=a+2+q*12,V=e.getUint16(K,o),z=e.getUint16(K+2,o),$=e.getUint32(K+4,o),f=(Do[z]??1)*$<=4;l.set(V,{type:z,count:$,offset:f?K+8:e.getUint32(K+8,o),inline:f})}const c=q=>{const K=l.get(q);return K?pa(e,K,o):void 0},p=(q,K)=>{const V=c(q);return V&&V.length>0?V[0]:K!==void 0?K:Ne(`required tag ${q} missing`)};(l.has(qe.tileWidth)||l.has(qe.tileOffsets))&&Ne("tiled TIFF is not supported, expected strips");const y=p(qe.compression,1);y!==1&&Ne(`compression ${y} is not supported, expected 1 (none)`);const m=p(qe.predictor,1);m!==1&&Ne(`predictor ${m} is not supported`);const s=p(qe.samplesPerPixel,1);s!==1&&Ne(`${s} samples per pixel, expected 1`);const B=p(qe.planarConfiguration,1);B!==1&&Ne(`planar configuration ${B} is not supported`);const E=p(qe.bitsPerSample),u=p(qe.sampleFormat,1);(E!==32||u!==3)&&Ne(`expected 32-bit IEEE float samples, got ${E}-bit sample format ${u}`);const n=p(qe.imageWidth),d=p(qe.imageLength),I=p(qe.rowsPerStrip,d),h=c(qe.stripOffsets)??Ne("no strip offsets"),C=c(qe.stripByteCounts)??Ne("no strip byte counts");h.length!==C.length&&Ne("strip offset and byte-count arrays differ in length");const w=new Float32Array(n*d),S=o===Ea;for(let q=0;q<h.length;q++){const K=h[q],V=C[q],z=q*I*n,$=Math.min(V/4,w.length-z);if(!($<=0))if(S&&K%4===0)w.set(new Float32Array(t,K,$),z);else for(let f=0;f<$;f++)w[z+f]=e.getFloat32(K+f*4,o)}const Q=c(qe.modelTiepoint),D=c(qe.modelPixelScale);(!Q||Q.length<6||!D||D.length<2)&&Ne("no georeferencing: ModelTiepoint or ModelPixelScale missing");const[k,G,,g,v]=Q,[b,F]=D,x=g-k*b,T=v+G*F,N=x+n*b,P=T-d*F;let O=null;const W=l.get(qe.gdalNoData);if(W){let q="";for(let V=0;V<W.count;V++){const z=e.getUint8(W.offset+V);if(z===0)break;q+=String.fromCharCode(z)}const K=Number.parseFloat(q);Number.isFinite(K)&&(O=K)}return{data:w,width:n,height:d,bbox:[x,P,N,T],noData:O}}})))()}var Es,Ba,Cr,xA,wa,pr,Bs,yt,ws,Er,Nr;function Yt(){return(Yt=oe((()=>{ps(),Es=({service:t,scenario:e,component:A,west:o,south:r,east:a,north:i,layerPostfix:l=""})=>{const c=`docs/${e}${A}84${l}.tif`;return`${t}/gdalProcessor?${new URLSearchParams({REQUEST:"translate",SRS:"EPSG:4326",BBOX:`${o},${i},${a},${r}`,LAYERS:c,FORMAT:"image/tiff"}).toString()}`},Ba=async(t,e)=>{const A=await fetch(t,{signal:e});if(!A.ok)throw new Error(`gdalProcessor HTTP ${A.status}`);return A.arrayBuffer()},Cr=async(t,e,A=Ba)=>{const o=await A(t,e),{data:r,width:a,height:i,bbox:l,noData:c}=Cs(o);return{data:r,width:a,height:i,bbox:l,noData:c}},xA=111320,wa=Math.PI/180,pr={u:-1,v:-1},Bs=(t,e,A=pr)=>{const{data:o,width:r,height:a,bbox:i}=t,{data:l}=e,[c,p,y,m]=i,s=(c+y)/2,B=(p+m)/2,E=Math.cos(B*wa)*xA,u=(y-c)*E,n=(m-p)*xA,d=u/r,I=n/a,h=(d+I)/2,C=o.length,w=new Float32Array(C),S=new Float32Array(C),Q=new Uint8Array(C),D=t.noData,k=e.noData,G=A.u,g=-A.v;for(let v=0;v<C;v++){const b=o[v],F=l[v],x=Number.isFinite(b)&&Number.isFinite(F)&&b!==D&&F!==k;Q[v]=x?1:0,w[v]=x?b*G:0,S[v]=x?F*g:0}return{width:r,height:a,cellSize:h,cellSizeX:d,cellSizeY:I,widthM:u,heightM:n,origin:[s,B],mPerDegLon:E,mPerDegLat:xA,crs:"EPSG:4326",bbox:i,vxData:w,vyData:S,hasData:Q}},yt=(t,e,A)=>({x:(e-t.origin[0])*t.mPerDegLon,z:(t.origin[1]-A)*t.mPerDegLat}),ws=(t,e,A)=>[t.origin[0]+e/t.mPerDegLon,t.origin[1]-A/t.mPerDegLat],Er=(t,e,A)=>{const{width:o,height:r,widthM:a,heightM:i,vxData:l,vyData:c,hasData:p}=t,y=(e+a/2)/(a/o),m=(A+i/2)/(i/r),s=Math.floor(y),B=Math.floor(m);if(s<0||s>=o||B<0||B>=r)return null;const E=B*o+s;if(!p[E])return null;if(s<o-1&&B<r-1){const u=E+1,n=E+o,d=n+1;if(p[u]&&p[n]&&p[d]){const I=y-s,h=m-B,C=w=>w[E]*(1-I)*(1-h)+w[u]*I*(1-h)+w[n]*(1-I)*h+w[d]*I*h;return{vx:C(l),vz:C(c)}}}return{vx:l[E],vz:c[E]}},Nr=t=>{let e=0;for(let A=0;A<t.hasData.length;A++)e+=t.hasData[A];return e/t.hasData.length}})))()}var Qa,Ro,kA,va,Bt,ya,ba,Sa,Hr;function Or(){return(Or=oe((()=>{Yt(),Qa=(t,e)=>{const A=(t.west+t.east)/2,o=(t.south+t.north)/2,r=(t.east-t.west)/2*e,a=(t.north-t.south)/2*e;return{west:A-r,south:o-a,east:A+r,north:o+a}},Ro=(t,e)=>t.west<=e.west&&t.east>=e.east&&t.south<=e.south&&t.north>=e.north,kA=t=>{const e=t.getBounds();return{west:e.getWest(),south:e.getSouth(),east:e.getEast(),north:e.getNorth()}},va=4,Bt=new Map,ya=(t,e=pr)=>JSON.stringify([t.u,t.v,e.u,e.v]),ba=t=>{const e=Bt.get(t);return e&&(Bt.delete(t),Bt.set(t,e)),e},Sa=(t,e)=>{for(Bt.delete(t),Bt.set(t,e);Bt.size>va;)Bt.delete(Bt.keys().next().value)},Hr=t=>{const{map:e,service:A,scenario:o,layerPostfix:r="",uvCorrection:a,minZoom:i,viewportBuffer:l,debounceMs:c,onRaster:p,onActiveChange:y,onLoadingChange:m,onError:s,fetchBuffer:B,preload:E}=t;let u=!1,n=e.getZoom()>=i,d=null,I=0,h=null,C=null,w=null,S=!1,Q=!1;const D=E?ya(E,a):null,k=x=>{x!==n&&(n=x,y?.(x))},G=async x=>{I+=1;const T=I;h?.abort();const N=new AbortController;h=N,m?.(!0),x||(S=!0);try{const P=x?void 0:ba(D);if(P){if(await Promise.resolve(),u||T!==I)return;w=P,d=P.box,p(P.raster)}else{const O=V=>x?Es({service:A,scenario:o,component:V,layerPostfix:r,...x}):E[V],[W,q]=await Promise.all([Cr(O("u"),N.signal,B),Cr(O("v"),N.signal,B)]);if(u||T!==I)return;const K=Bs(W,q,a);if(x)d=x;else{const[V,z,$,f]=W.bbox;w={raster:K,box:{west:V,south:z,east:$,north:f}},Sa(D,w),d=w.box}p(K)}}catch(P){if(u||T!==I||P.name==="AbortError")return;x||(Q=!0),s?.(P)}finally{x||(S=!1),T===I&&(h=null,m?.(!1))}!x&&!u&&T===I&&v()},g=()=>d!==null&&(!A||Ro(d,kA(e))),v=()=>{if(u)return;const x=e.getZoom()>=i;if(k(x),!!x&&!g()){if(E&&!w&&!Q){S||G(null);return}if(w&&(!A||Ro(w.box,kA(e)))){d=w.box,p(w.raster);return}A&&G(Qa(kA(e),l))}},b=()=>{C!==null&&window.clearTimeout(C),C=window.setTimeout(()=>{C=null,v()},c)},F=()=>k(e.getZoom()>=i);return e.on("moveend",b),e.on("zoomend",b),e.on("zoom",F),v(),y?.(n),{isActive:()=>n,isCovered:g,refresh:()=>{d=null,v()},destroy:()=>{u=!0,C!==null&&window.clearTimeout(C),h?.abort(),e.off("moveend",b),e.off("zoomend",b),e.off("zoom",F)}}}})))()}var Qs,pt;function RA(){return(RA=oe((()=>{Qs=(t,e)=>{if(t.length!==4||e.length!==4)return null;const A=[];for(let r=0;r<4;r++){const[a,i]=t[r],[l,c]=e[r];A.push([a,i,1,0,0,0,-l*a,-l*i,l]),A.push([0,0,0,a,i,1,-c*a,-c*i,c])}for(let r=0;r<8;r++){let a=r;for(let l=r+1;l<8;l++)Math.abs(A[l][r])>Math.abs(A[a][r])&&(a=l);if(Math.abs(A[a][r])<1e-12)return null;if(a!==r){const l=A[r];A[r]=A[a],A[a]=l}const i=A[r][r];for(let l=0;l<8;l++){if(l===r)continue;const c=A[l][r]/i;if(c!==0)for(let p=r;p<9;p++)A[l][p]-=c*A[r][p]}}const o=new Float64Array(9);for(let r=0;r<8;r++)o[r]=A[r][8]/A[r][r];return o[8]=1,o},pt=(t,e,A,o,r)=>{const a=t[6]*e+t[7]*A+t[8];return o[r]=(t[0]*e+t[1]*A+t[2])/a,o[r+1]=(t[3]*e+t[4]*A+t[5])/a,a}})))()}var zt,bA,Kt,Fa,so,Wr,gA,ro,Mo,SA,qr,FA,zr,Yr;function nA(){return(nA=oe((()=>{Yt(),RA(),zt=4e4,bA={pathFactor:8,speed:36,width:1,color:"#326C88",profile:[{zoom:16,fade:.8,maxAge:50},{zoom:17,fade:.83,maxAge:80},{zoom:18,fade:.86,maxAge:110},{zoom:19,fade:.89,maxAge:140},{zoom:20,fade:.92,maxAge:170},{zoom:21,fade:.95,maxAge:200}]},Kt=(t,e,A)=>t+(e-t)*A,Fa=(t,e,A)=>t>0&&e>0?t*Math.pow(e/t,A):Kt(t,e,A),so=(t,e,A=bA)=>{const o=i=>({fade:i.fade,maxAge:i.maxAge,pathFactor:i.pathFactor??A.pathFactor,speed:i.speed??A.speed,width:i.width??A.width});if(t.length===0)return{fade:.9,maxAge:100,...A};const r=[...t].sort((i,l)=>i.zoom-l.zoom);if(e<=r[0].zoom)return o(r[0]);const a=r[r.length-1];if(e>=a.zoom)return o(a);for(let i=1;i<r.length;i++){const l=r[i];if(e>l.zoom)continue;const c=o(r[i-1]),p=o(r[i]),y=(e-r[i-1].zoom)/(l.zoom-r[i-1].zoom);return{fade:Kt(c.fade,p.fade,y),maxAge:Kt(c.maxAge,p.maxAge,y),pathFactor:Fa(c.pathFactor,p.pathFactor,y),speed:Kt(c.speed,p.speed,y),width:Kt(c.width,p.width,y)}}return o(a)},Wr=(t,e,A)=>{const{width:o,height:r,widthM:a,heightM:i,cellSizeX:l,cellSizeY:c,hasData:p}=t,y=Math.max(0,Math.min(o,Math.floor(e.x0))),m=Math.max(0,Math.min(o,Math.ceil(e.x1))),s=Math.max(0,Math.min(r,Math.floor(e.z0))),B=Math.max(0,Math.min(r,Math.ceil(e.z1))),E=[];for(let u=s;u<B;u++){const n=u*o,d=(u+.5)*c-i/2;for(let I=y;I<m;I++)p[n+I]&&(A&&!A((I+.5)*l-a/2,d)||E.push(n+I))}return Int32Array.from(E)},gA=1/0,ro=t=>{const e=Math.max(0,Math.min(Math.round(t),zt));return{count:e,x:new Float32Array(e),z:new Float32Array(e),screen:new Float32Array(e*2),age:new Float32Array(e),segments:new Float32Array(e*4),segmentCount:0}},Mo=(t,e,A,o)=>{const{validCells:r,raster:a,toScreen:i,maxAge:l}=e;if(r.length===0)return!1;const c=r[Math.random()*r.length|0],{width:p,widthM:y,heightM:m,cellSizeX:s,cellSizeY:B}=a,E=c%p,u=c/p|0,n=(E+Math.random())*s-y/2,d=(u+Math.random())*B-m/2;return t.x[A]=n,t.z[A]=d,pt(i,n,d,t.screen,A*2),t.age[A]=o?Math.random()*l:0,!0},SA=(t,e,A)=>{for(let o=Math.max(0,A);o<t.count;o++)Mo(t,e,o,!0)||(t.age[o]=gA)},qr=(t,e)=>{const A=ro(e),o=Math.min(t.count,A.count);return A.x.set(t.x.subarray(0,o)),A.z.set(t.z.subarray(0,o)),A.screen.set(t.screen.subarray(0,o*2)),A.age.set(t.age.subarray(0,o)),A.age.fill(gA,o),A},FA=(t,e)=>{const{x:A,z:o,screen:r}=t;for(let a=0;a<t.count;a++)pt(e,A[a],o[a],r,a*2)},zr=(t,e,A)=>{const o=e.origin[0]-A.origin[0],r=e.origin[1]-A.origin[1],{x:a,z:i}=t;for(let l=0;l<t.count;l++){const c=o+a[l]/e.mPerDegLon,p=r-i[l]/e.mPerDegLat;a[l]=c*A.mPerDegLon,i[l]=-p*A.mPerDegLat}},Yr=(t,e,A)=>{const{raster:o,toScreen:r,metresPerFrameMps:a,maxAge:i}=e,{x:l,z:c,screen:p,age:y,segments:m}=t,s=e.screenWidth,B=e.screenHeight,E=a*A;let u=0,n=0,d=0,I=0;for(let h=0;h<t.count;h++){if(y[h]>=i&&!Mo(t,e,h,!1))continue;const C=Er(o,l[h],c[h]);if(C===null){y[h]=gA;continue}const w=l[h]+C.vx*E,S=c[h]+C.vz*E;if(Er(o,w,S)===null){y[h]=gA;continue}const Q=h*2,D=p[Q],k=p[Q+1];pt(r,w,S,p,Q);const G=p[Q],g=p[Q+1];l[h]=w,c[h]=S,y[h]+=A;const v=Math.hypot(C.vx,C.vz);if(d+=v,v>I&&(I=v),n+=1,D<0&&G<0||k<0&&g<0||D>s&&G>s||k>B&&g>B)continue;const b=u*4;m[b]=D,m[b+1]=k,m[b+2]=G,m[b+3]=g,u+=1}return t.segmentCount=u,{count:n,meanSpeed:n>0?d/n:0,maxSpeed:I}}})))()}var Da,vs;function ys(){return(ys=oe((()=>{Da=262144,vs=t=>{let e=null,A=0,o=0,r=1,a=0,i=0;const l=(c,p)=>{const y=p*a+c;let m=e[y];return m!==m&&(m=t(A+c*r,o+p*r),Number.isFinite(m)||(m=0),e[y]=m),m};return{at:(c,p)=>{if(!e)return 0;const y=Math.max(0,Math.min(a-1,(c-A)/r)),m=Math.max(0,Math.min(i-1,(p-o)/r)),s=Math.min(a-2,Math.floor(y)),B=Math.min(i-2,Math.floor(m)),E=y-s,u=m-B,n=l(s,B)*(1-E)+l(s+1,B)*E,d=l(s,B+1)*(1-E)+l(s+1,B+1)*E;return n*(1-u)+d*u},cover:(c,p)=>{const y=c.maxX-c.minX,m=c.maxY-c.minY;if(!(y>0)||!(m>0)||!(p>0))return;const s=Math.max(p,Math.sqrt(y*m/Da));e&&c.minX>=A&&c.minY>=o&&c.maxX<=A+(a-1)*r&&c.maxY<=o+(i-1)*r&&r<=s*1.5&&r>=s/4||(r=s,A=c.minX,o=c.minY,a=Math.max(2,Math.ceil(y/r)+1),i=Math.max(2,Math.ceil(m/r)+1),e=new Float32Array(a*i).fill(NaN))},invalidate:()=>{e?.fill(NaN)}}}})))()}var _A,Ra,Ma,xa,xo,Jr;function Kr(){return(Kr=oe((()=>{_A=ts(),ys(),Ra=500,Ma=2,xa=8,xo=.25,Jr=(t,e)=>{let A=null,o=1,r=!1,a=0,i=!1,l=0;const c=vs((s,B)=>{const E=t.terrain;if(!E||!A)return 0;const u=new _A.MercatorCoordinate(A.x+s*o,A.y+B*o,0).toLngLat();return E.getElevationForLngLatZoom(u,a)}),p=s=>{const B=A,E=_A.MercatorCoordinate.fromLngLat(s,0);return[(E.x-B.x)/o,(E.y-B.y)/o]},y=()=>{c.invalidate(),e()},m=s=>{!r||!s.tile||s.sourceId===t.getTerrain()?.source&&(i=!0)};return t.on("terrain",y),t.on("sourcedata",m),{anchorAt:s=>{A||(A=_A.MercatorCoordinate.fromLngLat(s,0),o=A.meterInMercatorCoordinateUnits())},hasAnchor:()=>A!==null,metresOf:p,heightAt:(s,B)=>r?c.at(s,B):0,cover:(s,B)=>{const E=t.terrain;if(r=!!E,!E||!A)return;a=Math.min(Math.floor(t.getZoom()),E.tileManager.maxzoom);const u=t.getBounds(),n=[p(u.getNorthWest()),p(u.getNorthEast()),p(u.getSouthEast()),p(u.getSouthWest())],d=Math.min(...n.map(Q=>Q[0])),I=Math.max(...n.map(Q=>Q[0])),h=Math.min(...n.map(Q=>Q[1])),C=Math.max(...n.map(Q=>Q[1])),w=(I-d)*xo,S=(C-h)*xo;c.cover({minX:Math.max(d-w,s.minX),maxX:Math.min(I+w,s.maxX),minY:Math.max(h-S,s.minY),maxY:Math.min(C+S,s.maxY)},Math.max(Ma,xa*B))},refresh:s=>{i&&s-l>=Ra&&(i=!1,l=s,c.invalidate())},composeMatrix:(s,B)=>{const E=A,u=o,n=B;for(let d=0;d<4;d++)s[d]=n[d]*u,s[4+d]=n[4+d]*u,s[8+d]=n[8+d]*u,s[12+d]=n[d]*E.x+n[4+d]*E.y+n[12+d]},destroy:()=>{t.off("terrain",y),t.off("sourcedata",m)}}}})))()}var ka,xg,Vr,Xr,jr,oA,_a,$r;function Zr(){return(Zr=oe((()=>{ka=.03,xg=240,Vr=1e6,Xr=t=>Math.min(240,Math.log(ka)/Math.log(t)),jr=t=>typeof WebGL2RenderingContext<"u"&&t.getCanvas().getContext("webgl2")instanceof WebGL2RenderingContext,oA=t=>{const e=document.createElement("canvas");e.width=1,e.height=1;const A=e.getContext("2d",{willReadFrequently:!0});if(!A)return[1,1,1,1];A.fillStyle=t,A.fillRect(0,0,1,1);const[o,r,a,i]=A.getImageData(0,0,1,1).data;return[o/255,r/255,a/255,i/255]},_a=(t,e)=>{const A=t.getLayer(e);return A?A.type==="fill-extrusion"?!0:A.type!=="custom"?!1:A.implementation?.renderingMode!=="2d":!1},$r=(t,e)=>{if(t.style)try{if(!t.getLayer(e.id)){t.addLayer(e);return}const A=t.getLayersOrder();A.slice(A.indexOf(e.id)+1).some(o=>_a(t,o))&&t.moveLayer(e.id)}catch(A){console.warn("[FLOW FIELD] placing the particle layer failed",A)}}})))()}var kg,_g,Ft,ko,La,Ta,ea;function ta(){return(ta=oe((()=>{kg=8,_g=4,Ft=32,ko="[FLOW FIELD]",La=`#version 300 es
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
}`,Ta=`#version 300 es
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
}`,ea=()=>{let t=null,e=null,A=null,o=null,r=!1;const a={};let i=0,l=0,c=0,p=[],y=0;const m=()=>{l=0,c=0,p=[],y=0},s=()=>{const n=p[y];y+=1,l=(l+n.count)%i,c-=n.count,y>256&&y*2>p.length&&(p=p.slice(y),y=0)},B=(n,d,I)=>{const h=n.createShader(d);return h?(n.shaderSource(h,I),n.compileShader(h),n.getShaderParameter(h,n.COMPILE_STATUS)?h:(console.warn(ko,n.getShaderInfoLog(h)),n.deleteShader(h),null)):null},E=n=>{if(r)return!1;if(t!==n&&(t=n,e=null,A=null,o=null,i=0,m()),e&&A&&o)return!0;const d=B(n,n.VERTEX_SHADER,La),I=B(n,n.FRAGMENT_SHADER,Ta),h=n.createProgram();if(!d||!I||!h)return r=!0,!1;if(n.attachShader(h,d),n.attachShader(h,I),n.linkProgram(h),n.deleteShader(d),n.deleteShader(I),!n.getProgramParameter(h,n.LINK_STATUS))return console.warn(ko,n.getProgramInfoLog(h)),n.deleteProgram(h),r=!0,!1;e=h;for(const C of["u_matrix","u_viewport","u_halfWidth","u_now","u_logFade","u_lift","u_color","u_ramp","u_rampCount"])a[C]=n.getUniformLocation(h,C);if(A=n.createVertexArray(),o=n.createBuffer(),!A||!o)return r=!0,!1;n.bindVertexArray(A);for(let C=0;C<4;C++)n.enableVertexAttribArray(C),n.vertexAttribDivisor(C,1);return n.bindVertexArray(null),!0},u=(n,d)=>{const I=d*Ft;n.vertexAttribPointer(0,3,n.FLOAT,!1,Ft,I),n.vertexAttribPointer(1,3,n.FLOAT,!1,Ft,I+12),n.vertexAttribPointer(2,1,n.FLOAT,!1,Ft,I+24),n.vertexAttribPointer(3,1,n.FLOAT,!1,Ft,I+28)};return{reserve:(n,d)=>{if(!E(n)||!o)return;const I=Math.max(1,Math.ceil(d));i>=I&&i<=I*4||(n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,I*Ft,n.DYNAMIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),i=I,m())},push:(n,d,I,h)=>{if(!E(n)||!o||i===0)return;const C=Math.min(I,i);if(C<=0)return;for(;c+C>i&&y<p.length;)s();const w=(l+c)%i,S=Math.min(C,i-w);n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferSubData(n.ARRAY_BUFFER,w*Ft,d,0,S*8),S<C&&n.bufferSubData(n.ARRAY_BUFFER,0,d,S*8,(C-S)*8),n.bindBuffer(n.ARRAY_BUFFER,null),c+=C,p.push({count:C,birth:h})},expire:(n,d)=>{for(;y<p.length&&n-p[y].birth>d;)s()},draw:(n,d)=>{if(!E(n)||!e||!A||!o||c===0)return;n.useProgram(e),n.bindVertexArray(A),n.bindBuffer(n.ARRAY_BUFFER,o),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.disable(n.CULL_FACE),n.disable(n.STENCIL_TEST),n.colorMask(!0,!0,!0,!0),d.depthTest?(n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL)):n.disable(n.DEPTH_TEST),n.depthMask(!1),n.uniformMatrix4fv(a.u_matrix,!1,d.matrix),n.uniform2f(a.u_viewport,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform1f(a.u_halfWidth,d.halfWidthPx),n.uniform1f(a.u_now,d.now),n.uniform1f(a.u_logFade,d.logFade),n.uniform4f(a.u_color,...d.color);const I=(d.ramp??[]).slice(0,4);n.uniform1i(a.u_rampCount,I.length),I.length>1&&n.uniform4fv(a.u_ramp,I.flat());const h=Math.min(c,i-l),C=Math.max(1,Math.floor(d.levels)||1),w=()=>{for(let Q=0;Q<C;Q++)n.uniform1f(a.u_lift,d.lift+Q*d.levelSpacing),u(n,l),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,h),h<c&&(u(n,0),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,c-h))};w();const S=Math.max(0,Math.min(1,d.showThrough));if(d.depthTest&&S>0){n.depthFunc(n.GREATER);const[Q,D,k,G]=d.color;n.uniform4f(a.u_color,Q,D,k,G*S),w(),n.depthFunc(n.LEQUAL)}n.depthMask(!0),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null)},clear:m,release:()=>{t&&(e&&t.deleteProgram(e),A&&t.deleteVertexArray(A),o&&t.deleteBuffer(o)),t=null,e=null,A=null,o=null,i=0,m()}}}})))()}var Ua,Ga,Pa,rA,Aa;function lo(){return(lo=oe((()=>{RA(),Yt(),Ua=40075016686e-3,Ga=512,Pa=Math.PI/180,rA=(t,e)=>Ua*Math.cos(t*Pa)/(Ga*Math.pow(2,e)),Aa=(t,e,A,o)=>{const r=yt(t,e.lng,e.lat),a=[[r.x-A,r.z-A],[r.x+A,r.z-A],[r.x+A,r.z+A],[r.x-A,r.z+A]],i=a.map(([l,c])=>o(ws(t,l,c)));return Qs(a,i)}})))()}var Na,Ha,Oa,Wa,qa,_o,Lo,bs;function Ss(){return(Ss=oe((()=>{Or(),RA(),nA(),Yt(),Kr(),Zr(),ta(),lo(),Na=16,Ha=1.3,Oa=250,Wa="flow-field-particles",qa=10,_o=t=>t!==void 0&&Number.isFinite(t)?Math.max(1,Math.min(qa,Math.floor(t))):1,Lo=t=>t!==void 0&&Number.isFinite(t)?Math.max(0,t):1,bs=t=>{const{map:e,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:i=Na,animateWhileMoving:l=!0,viewportBuffer:c=Ha,debounceMs:p=Oa,id:y=Wa,occlusion:m=!0,onActiveChange:s,onLoadingChange:B,onRasterLoaded:E,onError:u,fetchBuffer:n,preload:d,attach:I}=t;if(!jr(e))return null;const h=`${y}-scene`;let C={...bA,...t.params},w=oA(C.color),S=1,Q=!0,D=!1,k=Math.max(0,t.altitudeM??0),G=_o(t.levels),g=Lo(t.levelSpacingM),v=null,b=null,F=null,x=null,T=.9,N=30,P=1,O=!1,W=!1,q=0,K=0,V=null,z=0;const $=ea();let f=new Float32Array(0);const Z=new Float32Array(16),R=Jr(e,()=>{e.isMoving()||lt()}),J=U=>{R.anchorAt({lng:U.origin[0],lat:U.origin[1]});const ie=U.origin[0]-U.widthM/2/U.mPerDegLon,re=U.origin[0]+U.widthM/2/U.mPerDegLon,ce=U.origin[1]+U.heightM/2/U.mPerDegLat,se=new Float64Array(U.height+1);for(let pe=0;pe<=U.height;pe++){const He=ce-pe*U.cellSizeY/U.mPerDegLat;se[pe]=R.metresOf({lng:ie,lat:He})[1]}const Re=new Float64Array([1,0,U.widthM/2,0,1,U.heightM/2,0,0,1]),be=R.metresOf({lng:ie,lat:ce})[0];return{toCorner:Re,east0:be,eastPerMetre:(R.metresOf({lng:re,lat:ce})[0]-be)/U.widthM,south:se,cellSizeY:U.cellSizeY,rows:U.height}},ee=(U,ie)=>{const re=Math.max(0,Math.min(U.rows,ie/U.cellSizeY)),ce=Math.min(U.rows-1,Math.floor(re));return U.south[ce]+(U.south[ce+1]-U.south[ce])*(re-ce)},te=(U,ie,re)=>R.cover({minX:ie.east0,maxX:ie.east0+U.widthM*ie.eastPerMetre,minY:ie.south[0],maxY:ie.south[ie.rows]},re),ge=(U,ie)=>{const{segments:re,segmentCount:ce}=ie,se=ce*8;f.length<se&&(f=new Float32Array(se));for(let Re=0;Re<ce;Re++){const be=Re*4,pe=Re*8,He=U.east0+re[be]*U.eastPerMetre,Xe=ee(U,re[be+1]),je=U.east0+re[be+2]*U.eastPerMetre,Ge=ee(U,re[be+3]);f[pe]=He,f[pe+1]=Xe,f[pe+2]=R.heightAt(He,Xe),f[pe+3]=je,f[pe+4]=Ge,f[pe+5]=R.heightAt(je,Ge),f[pe+6]=K,f[pe+7]=0}return ce},de=(U,ie,re=0)=>{if(D||!O||!F||!x||!b||!(U instanceof WebGL2RenderingContext))return;const ce=performance.now();if(R.refresh(ce),$.reserve(U,z),!W){const se=q===0?1:Math.min(ce-q,100)/16.666666666666668;q=ce,K+=se,V=Yr(F,x,se);const Re=ge(b,F);$.push(U,f,Re,K)}$.expire(K,N),R.composeMatrix(Z,ie),$.draw(U,{matrix:Z,halfWidthPx:P*(window.devicePixelRatio||1)/2,now:K,logFade:Math.log(T),color:[w[0],w[1],w[2],w[3]*S],depthTest:m,showThrough:re,lift:k,levels:G,levelSpacing:g}),W||e.triggerRepaint()},fe={id:h,type:"custom",renderingMode:"3d",render:(U,ie)=>de(U,ie.defaultProjectionData.mainMatrix),onRemove:()=>$.release()},he=()=>{D||I||$r(e,fe)},ue=I?I((U,ie)=>de(U,e.transform.getProjectionDataForCustomLayer(!0).mainMatrix,ie)):null,ke=()=>{O=!1,W=!1,$.clear(),D||e.triggerRepaint()},ot=()=>{!O||W||(W=!0,$.clear(),e.triggerRepaint())},Ve=()=>{!O||!W||(W=!1,q=0,e.triggerRepaint())},rt=U=>{if(D||!Q||!v||!tt.isActive()||!tt.isCovered())return!1;const ie=e.getContainer(),re=ie.clientWidth,ce=ie.clientHeight;if(re===0||ce===0)return!1;const se=v,Re=e.getCenter(),be=e.getZoom(),pe=rA(Re.lat,be),He=re*pe*ce*pe,Xe=so(C.profile,be,C),je=Math.min(zt,Math.round(Math.sqrt(He)*Xe.pathFactor)),Ge=J(se);if(!Ge)return!1;const it=Aa(se,Re,re*pe/4,Y=>{const ae=e.project(Y);return[ae.x,ae.y]});if(!it)return!1;const Te=new Float32Array(2),ct=yt(se,Re.lng,Re.lat),ft=Math.sign(pt(it,ct.x,ct.z,Te,0)),bt=(Y,ae)=>pt(it,Y,ae,Te,0)*ft>0&&Te[0]>=0&&Te[0]<=re&&Te[1]>=0&&Te[1]<=ce,Et=e.getBounds(),St=yt(se,Et.getWest(),Et.getNorth()),Tt=yt(se,Et.getEast(),Et.getSouth()),M=Wr(se,{x0:(St.x+se.widthM/2)/se.cellSizeX,x1:(Tt.x+se.widthM/2)/se.cellSizeX,z0:(St.z+se.heightM/2)/se.cellSizeY,z1:(Tt.z+se.heightM/2)/se.cellSizeY},bt);if(b=Ge,x={raster:se,validCells:M,toScreen:Ge.toCorner,metresPerFrameMps:Xe.speed/60*pe,maxAge:Xe.maxAge,screenWidth:se.widthM,screenHeight:se.heightM},T=Math.max(.01,Math.min(.999,Xe.fade)),N=Xr(T),P=Xe.width,U||!F)F=ro(je),SA(F,x,0);else{if(F.count!==je){const Y=Math.min(F.count,je);F=qr(F,je),SA(F,x,Y)}FA(F,Ge.toCorner)}return z=Math.min(Vr,F.count*Math.ceil(N)*2),te(se,Ge,pe),!0},Ue=()=>{ke(),rt(!0)&&(K=0,q=0,O=!0,he(),e.triggerRepaint())},lt=()=>{O?(rt(!1)&&Ve(),e.triggerRepaint()):Ue()},tt=Hr({map:e,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:i,viewportBuffer:c,debounceMs:p,onRaster:U=>{if(D)return;const ie=v;if(v=U,E?.({width:U.width,height:U.height,coverage:Nr(U)}),F&&ie){zr(F,ie,U);const re=J(U);re&&x&&(b=re,x={...x,raster:U,validCells:new Int32Array(0),toScreen:re.toCorner,screenWidth:U.widthM,screenHeight:U.heightM},FA(F,re.toCorner))}e.isMoving()||lt()},onActiveChange:U=>{s?.(U),U||ke()},onLoadingChange:B,onError:u,fetchBuffer:n,preload:d}),Ze=()=>{l||ot()},ut=()=>lt(),X=()=>lt(),Ie=()=>{O&&he()};return e.on("movestart",Ze),e.on("moveend",ut),e.on("resize",X),e.on("styledata",Ie),Ue(),{setVisible:U=>{Q=U,U?Ue():ke()},setOpacity:U=>{S=Math.max(0,Math.min(1,U)),e.triggerRepaint()},setParams:U=>{C={...C,...U},w=oA(C.color),O&&Ue()},setAltitudeM:U=>{Number.isFinite(U)&&(k=Math.max(0,U),e.triggerRepaint())},setLevels:(U,ie)=>{G=_o(U),g=Lo(ie),e.triggerRepaint()},isActive:()=>tt.isActive(),getStats:()=>V,destroy:()=>{ke(),D=!0,ue?.(),tt.destroy(),e.off("movestart",Ze),e.off("moveend",ut),e.off("resize",X),e.off("styledata",Ie),R.destroy(),e.style&&e.getLayer(h)&&e.removeLayer(h),$.release(),e.triggerRepaint()}}}})))()}var Lg,Fs,Ds,Rs;function Ms(){return(Ms=oe((()=>{Lg=48,Fs=(t=48)=>{const e=t,A=(4*e*2+e*e*2)*3,o=(4*e*2+4)*2;return{triangles:new Float32Array(A*3),triangleVertices:A,lines:new Float32Array(o*3),lineVertices:o,east:new Float64Array((e+1)*(e+1)),south:new Float64Array((e+1)*(e+1)),foot:new Float64Array((e+1)*(e+1))}},Ds=(t,e,A,o,r,a,i=48)=>{const l=i,{triangles:c,lines:p,east:y,south:m,foot:s}=t,B=(l+1)*(l+1);for(let h=0;h<=l;h++)for(let C=0;C<=l;C++){const w=h*(l+1)+C,[S,Q]=r(C/l*e,h/l*A);y[w]=S,m[w]=Q,s[w]=a(S,Q)}let E=0;const u=(h,C)=>{c[E]=y[h],c[E+1]=m[h],c[E+2]=s[h]+(C?o:0),E+=3};let n=0;const d=(h,C)=>{p[n]=y[h],p[n+1]=m[h],p[n+2]=s[h]+(C?o:0),n+=3},I=[];for(let h=0;h<l;h++)I.push(h);for(let h=0;h<l;h++)I.push(h*(l+1)+l);for(let h=l;h>0;h--)I.push(l*(l+1)+h);for(let h=l;h>0;h--)I.push(h*(l+1));for(let h=0;h<I.length;h++){const C=I[h],w=I[(h+1)%I.length];u(C,!1),u(w,!1),u(w,!0),u(C,!1),u(w,!0),u(C,!0),d(C,!1),d(w,!1),d(C,!0),d(w,!0)}for(const h of[0,l,B-1,l*(l+1)])d(h,!1),d(h,!0);for(let h=0;h<l;h++)for(let C=0;C<l;C++){const w=h*(l+1)+C;u(w,!0),u(w+1,!0),u(w+l+2,!0),u(w,!0),u(w+l+2,!0),u(w+l+1,!0)}},Rs=(t,e,A,o)=>{const{triangles:r,triangleVertices:a}=t,i=e,l=[0,0,0],c=[0,0,0];for(let p=0;p<a;p+=3){let y=!1;for(let E=0;E<3;E++){const u=(p+E)*3,n=r[u],d=r[u+1],I=r[u+2],h=i[3]*n+i[7]*d+i[11]*I+i[15];if(h<=0){y=!0;break}l[E]=(i[0]*n+i[4]*d+i[8]*I+i[12])/h,c[E]=(i[1]*n+i[5]*d+i[9]*I+i[13])/h}if(y)continue;const m=(l[1]-l[0])*(o-c[0])-(c[1]-c[0])*(A-l[0]),s=(l[2]-l[1])*(o-c[1])-(c[2]-c[1])*(A-l[1]),B=(l[0]-l[2])*(o-c[2])-(c[0]-c[2])*(A-l[2]);if(m>=0&&s>=0&&B>=0||m<=0&&s<=0&&B<=0)return!0}return!1}})))()}var To,za,Ya,Ja,xs;function ks(){return(ks=oe((()=>{To="[FLOW FIELD]",za=[[0,0],[1,0],[0,1],[1,1]],Ya=`#version 300 es
uniform mat4 u_matrix;
uniform vec2 u_viewport;
uniform vec2 u_offsetPx;
in vec3 a_position;
void main() {
  gl_Position = u_matrix * vec4(a_position, 1.0);
  gl_Position.xy += u_offsetPx * 2.0 / u_viewport * gl_Position.w;
}
`,Ja=`#version 300 es
precision mediump float;
uniform vec4 u_color;
out vec4 fragColor;
void main() {
  fragColor = vec4(u_color.rgb * u_color.a, u_color.a);
}
`,xs=()=>{let t=null,e=null,A=null,o=null,r=0,a=null,i=null,l=null,c=null,p=!1;const y=(s,B,E)=>{const u=s.createShader(B);return u?(s.shaderSource(u,E),s.compileShader(u),s.getShaderParameter(u,s.COMPILE_STATUS)?u:(console.warn(To,s.getShaderInfoLog(u)),s.deleteShader(u),null)):null},m=s=>{if(p)return!1;if(t!==s&&(t=s,e=null,A=null,o=null,r=0),e&&A&&o)return!0;const B=y(s,s.VERTEX_SHADER,Ya),E=y(s,s.FRAGMENT_SHADER,Ja),u=s.createProgram();if(!B||!E||!u)return p=!0,!1;if(s.attachShader(u,B),s.attachShader(u,E),s.linkProgram(u),s.deleteShader(B),s.deleteShader(E),!s.getProgramParameter(u,s.LINK_STATUS))return console.warn(To,s.getProgramInfoLog(u)),s.deleteProgram(u),p=!0,!1;if(e=u,a=s.getUniformLocation(u,"u_matrix"),i=s.getUniformLocation(u,"u_color"),l=s.getUniformLocation(u,"u_viewport"),c=s.getUniformLocation(u,"u_offsetPx"),A=s.createVertexArray(),o=s.createBuffer(),!A||!o)return p=!0,!1;s.bindVertexArray(A),s.bindBuffer(s.ARRAY_BUFFER,o);const n=s.getAttribLocation(u,"a_position");return s.enableVertexAttribArray(n),s.vertexAttribPointer(n,3,s.FLOAT,!1,0,0),s.bindVertexArray(null),s.bindBuffer(s.ARRAY_BUFFER,null),!0};return{draw:(s,B)=>{if(!m(s)||!e||!A||!o)return;const{triangles:E,triangleVertices:u,lines:n,lineVertices:d}=B.geometry;s.useProgram(e),s.bindVertexArray(A),s.bindBuffer(s.ARRAY_BUFFER,o);const I=E.byteLength+n.byteLength;r<I&&(s.bufferData(s.ARRAY_BUFFER,I,s.DYNAMIC_DRAW),r=I),s.bufferSubData(s.ARRAY_BUFFER,0,E),s.bufferSubData(s.ARRAY_BUFFER,E.byteLength,n),s.enable(s.BLEND),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.disable(s.CULL_FACE),s.disable(s.STENCIL_TEST),s.colorMask(!0,!0,!0,!0),B.depthTest?(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL)):s.disable(s.DEPTH_TEST),s.depthMask(!1),s.uniformMatrix4fv(a,!1,B.matrix),s.uniform2f(l,s.drawingBufferWidth,s.drawingBufferHeight);const[h,C,w]=B.rgb;s.uniform2f(c,0,0),s.uniform4f(i,h,C,w,B.faceAlpha),s.drawArrays(s.TRIANGLES,0,u);const[S,Q,D]=B.edgeRgb??B.rgb;s.uniform4f(i,S,Q,D,B.edgeAlpha);for(const[k,G]of za)s.uniform2f(c,k,G),s.drawArrays(s.LINES,u,d);s.depthMask(!0),s.bindBuffer(s.ARRAY_BUFFER,null),s.bindVertexArray(null)},release:()=>{t&&(e&&t.deleteProgram(e),A&&t.deleteVertexArray(A),o&&t.deleteBuffer(o)),t=null,e=null,A=null,o=null,r=0}}}})))()}var Ka,LA,Uo,TA,UA,uA,Go,_s,ao,Ls,Ts,cA,Va,Us;function oa(){return(oa=oe((()=>{Ka="CFV1",LA=8,Uo=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),TA=(t,e)=>{if(typeof t!="number"||!Number.isInteger(t)||t<=0)throw new Error(`flow volume: "${e}" is not a positive integer`);return t},UA=(t,e)=>{if(typeof t!="number"||!Number.isFinite(t)||t<=0)throw new Error(`flow volume: "${e}" is not a positive number`);return t},uA=(t,e)=>{if(!Array.isArray(t)||t.length!==2||!t.every(A=>typeof A=="number"&&Number.isFinite(A)))throw new Error(`flow volume: corner "${e}" is not a lon/lat pair`);return[t[0],t[1]]},Go=t=>{if(t.byteLength<LA)throw new Error("flow volume: the file is too short");const e=new DataView(t),A=String.fromCharCode(e.getUint8(0),e.getUint8(1),e.getUint8(2),e.getUint8(3));if(A!==Ka)throw new Error(`flow volume: the file starts with "${A}"`);const o=e.getUint32(4,!0),r=LA+o;if(r>t.byteLength||r%2!==0)throw new Error("flow volume: the header length is wrong");const a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,LA,o)));if(!Uo(a)||a.format!=="carma-flow-volume")throw new Error("flow volume: the header names another format");if(a.version!==1)throw new Error(`flow volume: version ${String(a.version)}`);const i=TA(a.nx,"nx"),l=TA(a.ny,"ny"),c=TA(a.nz,"nz"),p=UA(a.cellSizeM,"cellSizeM"),y=UA(a.levelHeightM,"levelHeightM"),m=UA(a.stepMps,"stepMps");if(typeof a.fill!="number")throw new Error('flow volume: "fill" is missing');if(!Uo(a.corners))throw new Error('flow volume: "corners" is missing');const s=i*l*c;if(r+s*3*2!==t.byteLength)throw new Error(`flow volume: ${String(t.byteLength-r)} bytes of data for ${String(s)} cells`);return{nx:i,ny:l,nz:c,cellSizeM:p,levelHeightM:y,widthM:i*p,heightM:l*p,topM:c*y,stepMps:m,fill:a.fill,u:new Int16Array(t,r,s),v:new Int16Array(t,r+s*2,s),rise:new Int16Array(t,r+s*4,s),corners:{sw:uA(a.corners.sw,"sw"),se:uA(a.corners.se,"se"),nw:uA(a.corners.nw,"nw"),ne:uA(a.corners.ne,"ne")}}},_s=async(t,e,A)=>{if(e)return Go(await e(t,A));const o=await fetch(t,{signal:A});if(!o.ok)throw new Error(`flow volume: ${String(o.status)} for ${t}`);return Go(await o.arrayBuffer())},ao=(t,e,A,o)=>{if(!(e>=0&&e<t.widthM)||!(A>=0&&A<t.heightM)||!(o>=0&&o<t.topM))return!1;const r=Math.floor(e/t.cellSizeM),a=Math.floor(A/t.cellSizeM),i=Math.floor(o/t.levelHeightM);return t.u[(i*t.ny+a)*t.nx+r]!==t.fill},Ls=(t,e,A,o,r)=>{if(!ao(t,e,A,o))return!1;const{nx:a,ny:i,nz:l,u:c,v:p,rise:y,fill:m}=t,s=e/t.cellSizeM-.5,B=A/t.cellSizeM-.5,E=o/t.levelHeightM-.5,u=Math.floor(s),n=Math.floor(B),d=Math.floor(E),I=s-u,h=B-n,C=E-d;let w=0,S=0,Q=0;for(let D=0;D<2;D++){const k=d+D;if(k<0)continue;const G=d<0?2*C-1:D===0?1-C:C,g=Math.min(k,l-1)*i;for(let v=0;v<2;v++){const b=v===0?1-h:h,F=(g+Math.max(0,Math.min(i-1,n+v)))*a;for(let x=0;x<2;x++){const T=F+Math.max(0,Math.min(a-1,u+x)),N=c[T];if(N===m)continue;const P=(x===0?1-I:I)*b*G;w+=N*P,S+=p[T]*P,Q+=y[T]*P}}}return r[0]=w*t.stepMps,r[1]=S*t.stepMps,r[2]=Q*t.stepMps,!0},Ts=t=>{let e=0;for(let A=0;A<t.u.length;A++)t.u[A]!==t.fill&&(e+=1);return t.u.length>0?e/t.u.length:0},cA=1024,Va=.98,Us=t=>{const{u:e,v:A,rise:o,fill:r,stepMps:a}=t;let i=0;for(let s=0;s<e.length;s++){if(e[s]===r)continue;const B=Math.hypot(e[s],A[s],o[s]);B>i&&(i=B)}if(i===0)return{maxMps:0,typicalMps:0};const l=new Uint32Array(cA);let c=0;for(let s=0;s<e.length;s++){if(e[s]===r)continue;const B=Math.hypot(e[s],A[s],o[s]);l[Math.min(1023,Math.floor(B/i*cA))]+=1,c+=1}const p=c*Va;let y=0,m=0;for(;m<cA&&(y+=l[m],!(y>=p));m++);return{maxMps:i*a,typicalMps:(m+1)/cA*i*a}}})))()}var Tg,no,Xa,Vt,Br,Po,wr,Gs,Dt,Ps;function Ns(){return(Ns=oe((()=>{oa(),nA(),Tg=7,no=.1,Xa=4,Vt=1/0,Br=t=>{const e=Math.max(0,Math.min(Math.round(t),zt));return{count:e,x:new Float32Array(e),y:new Float32Array(e),h:new Float32Array(e),age:new Float32Array(e).fill(Vt),strokes:new Float32Array(e*7),strokeCount:0}},Po=(t,e,A,o)=>{const{volume:r,birthColumns:a}=e;if(a.length===0)return!1;const i=a[Math.random()*a.length|0],l=(i%r.nx+Math.random())*r.cellSizeM,c=((i/r.nx|0)+Math.random())*r.cellSizeM;for(let p=0;p<Xa;p++){const y=e.floorM+Math.random()*(e.ceilingM-e.floorM);if(ao(r,l,c,y))return t.x[A]=l,t.y[A]=c,t.h[A]=y,t.age[A]=o?Math.random()*e.maxAge:0,!0}return!1},wr=(t,e,A)=>{for(let o=Math.max(0,A);o<t.count;o++)Po(t,e,o,!0)||(t.age[o]=Vt)},Gs=(t,e)=>{const A=Br(e),o=Math.min(t.count,A.count);return A.x.set(t.x.subarray(0,o)),A.y.set(t.y.subarray(0,o)),A.h.set(t.h.subarray(0,o)),A.age.set(t.age.subarray(0,o)),A},Dt=new Float32Array(3),Ps=(t,e,A)=>{const{volume:o,maxAge:r}=e,{x:a,y:i,h:l,age:c,strokes:p}=t,y=e.metresPerFrameMps*A;let m=0,s=0,B=0;for(let E=0;E<t.count;E++){if(c[E]>=r&&!Po(t,e,E,!1)){c[E]=Vt;continue}if(!Ls(o,a[E],i[E],l[E],Dt)){c[E]=Vt;continue}const u=a[E]+Dt[0]*y,n=i[E]+Dt[1]*y,d=Math.max(no,l[E]+Dt[2]*y);if(d<e.floorM||d>=e.ceilingM||!ao(o,u,n,d)){c[E]=Vt;continue}const I=m*7;p[I]=a[E],p[I+1]=i[E],p[I+2]=l[E],p[I+3]=u,p[I+4]=n,p[I+5]=d;const h=Math.hypot(Dt[0],Dt[1],Dt[2]);p[I+6]=h,m+=1,a[E]=u,i[E]=n,l[E]=d,c[E]+=A,s+=h,h>B&&(B=h)}return t.strokeCount=m,{count:m,meanSpeed:m>0?s/m:0,maxSpeed:B}}})))()}var ja,$a,Za,No,en,tn,An,on,rn,an,nn,Hs;function Os(){return(Os=oe((()=>{Ms(),ks(),oa(),nA(),Kr(),Zr(),ta(),lo(),Ns(),ja=16,$a="flow-field-particles",Za=60,No=[.22,.25,.3],en={face:.03,edge:.25},tn={face:.12,edge:.8},An=[.086,.467,1],on=.95,rn=10,an=1,nn=[0,.25,.5,.75,1],Hs=(t,e)=>{const{map:A,minZoom:o=ja,animateWhileMoving:r=!0,id:a=$a,occlusion:i=!0,onActiveChange:l,onLoadingChange:c,onRasterLoaded:p,onError:y,onVolumeState:m,fetchBuffer:s,attach:B}=t;if(!jr(A))return null;const E=`${a}-volume`;let u={...bA,...t.params},n=oA(u.color);const d=M=>M&&M.length>1?M.slice(0,4).map(oA):void 0,I=M=>M.colorBy==="speed"?d(M.speedColors):d(M.heightColors);let h=e.colorBy==="speed",C=I(e),w=e.maxSpeedMps,S=e.minHeightM,Q=e.maxHeightM,D=1,k=!0,G=!1,g=!1,v=null,b={maxMps:0,typicalMps:0},F=null,x=!1,T=!1,N=!1,P=null,O=null,W=.9,q=30,K=1,V=!1,z=!1,$=0,f=0,Z=null,R=0;const J=ea(),ee=xs(),te=Fs();let ge=new Float32Array(0);const de=new Float32Array(16),fe=new Float32Array(16),he=new AbortController,ue=Jr(A,()=>{A.isMoving()||be()}),ke=M=>{const Y=(Be,Qe)=>Be!==void 0&&Number.isFinite(Be)?Be:Qe,ae=Math.min(an,M.topM-no),le=Math.max(no,Math.min(Y(S,0),M.topM-ae));return[le,Math.min(M.topM,Math.max(Y(Q,M.topM),le+ae))]},ot=M=>{const{sw:Y,se:ae,nw:le,ne:Be}=M.corners;ue.anchorAt({lng:(Y[0]+ae[0]+le[0]+Be[0])/4,lat:(Y[1]+ae[1]+le[1]+Be[1])/4});const Qe=Ee=>ue.metresOf({lng:Ee[0],lat:Ee[1]}),ve=Qe(Y),Me=Qe(ae),we=Qe(le),De=Qe(Be),_=(Me[0]-ve[0]+(De[0]-we[0]))/2/M.widthM,L=(Me[1]-ve[1]+(De[1]-we[1]))/2/M.widthM,H=(we[0]-ve[0]+(De[0]-Me[0]))/2/M.heightM,j=(we[1]-ve[1]+(De[1]-Me[1]))/2/M.heightM,ne=[ve[0],Me[0],we[0],De[0]],me=[ve[1],Me[1],we[1],De[1]];return{e0:(ne[0]+ne[1]+ne[2]+ne[3])/4-(_*M.widthM+H*M.heightM)/2,ex:_,ey:H,s0:(me[0]+me[1]+me[2]+me[3])/4-(L*M.widthM+j*M.heightM)/2,sx:L,sy:j,box:{minX:Math.min(...ne),maxX:Math.max(...ne),minY:Math.min(...me),maxY:Math.max(...me)}}},Ve=(M,Y)=>{const[ae,le]=ue.metresOf(Y),Be=ae-M.e0,Qe=le-M.s0,ve=M.ex*M.sy-M.ey*M.sx;return[(Be*M.sy-M.ey*Qe)/ve,(M.ex*Qe-M.sx*Be)/ve]},rt=M=>ue.composeMatrix(M,A.transform.getProjectionDataForCustomLayer(!0).mainMatrix),Ue=(M,Y,ae,le)=>{const Be=A.getBounds(),Qe=[Ve(Y,Be.getNorthWest()),Ve(Y,Be.getNorthEast()),Ve(Y,Be.getSouthEast()),Ve(Y,Be.getSouthWest())],ve=M.cellSizeM,Me=(Ae,Se)=>Math.max(0,Math.min(Se,Ae)),we=Me(Math.floor(Math.min(...Qe.map(Ae=>Ae[0]))/ve),M.nx),De=Me(Math.ceil(Math.max(...Qe.map(Ae=>Ae[0]))/ve),M.nx),_=Me(Math.floor(Math.min(...Qe.map(Ae=>Ae[1]))/ve),M.ny),L=Me(Math.ceil(Math.max(...Qe.map(Ae=>Ae[1]))/ve),M.ny);rt(fe);const H=fe,j=A.getCenter(),[ne,me]=ue.metresOf(j),Ee=ue.heightAt(ne,me),_e=(Ae,Se,Oe)=>{const $e=H[3]*Ae+H[7]*Se+H[11]*Oe+H[15];if($e<=0)return!1;const ht=H[0]*Ae+H[4]*Se+H[8]*Oe+H[12],st=H[1]*Ae+H[5]*Se+H[9]*Oe+H[13];return Math.abs(ht)<=$e&&Math.abs(st)<=$e},xe=[];for(let Ae=_;Ae<L;Ae++){const Se=(Ae+.5)*ve;for(let Oe=we;Oe<De;Oe++){const $e=(Oe+.5)*ve,ht=Y.e0+Y.ex*$e+Y.ey*Se,st=Y.s0+Y.sx*$e+Y.sy*Se;nn.some(Fe=>_e(ht,st,Ee+ae+Fe*(le-ae)))&&xe.push(Ae*M.nx+Oe)}}return Int32Array.from(xe)},lt=(M,Y)=>Ds(te,M.widthM,M.heightM,M.topM,(ae,le)=>[Y.e0+Y.ex*ae+Y.ey*le,Y.s0+Y.sx*ae+Y.sy*le],ue.heightAt),gt=()=>{const M=w;return M!==void 0&&Number.isFinite(M)&&M>0?M:b.typicalMps>0?b.typicalMps:1},tt=(M,Y,ae)=>{const{strokes:le,strokeCount:Be}=ae,Qe=Be*8,ve=1/gt();ge.length<Qe&&(ge=new Float32Array(Qe));for(let Me=0;Me<Be;Me++){const we=Me*7,De=Me*8,_=Y.e0+Y.ex*le[we]+Y.ey*le[we+1],L=Y.s0+Y.sx*le[we]+Y.sy*le[we+1],H=Y.e0+Y.ex*le[we+3]+Y.ey*le[we+4],j=Y.s0+Y.sx*le[we+3]+Y.sy*le[we+4];ge[De]=_,ge[De+1]=L,ge[De+2]=ue.heightAt(_,L)+le[we+2],ge[De+3]=H,ge[De+4]=j,ge[De+5]=ue.heightAt(H,j)+le[we+5],ge[De+6]=f,ge[De+7]=h?le[we+6]*ve:(le[we+2]+le[we+5])/2/M.topM}return Be},Ze=(M,Y,ae=0)=>{if(g||!k||!F||!v||!(M instanceof WebGL2RenderingContext))return;const le=performance.now();ue.refresh(le),ue.composeMatrix(de,Y),lt(v,F);const Be=V?en:tn;if(ee.draw(M,{matrix:de,geometry:te,rgb:No,edgeRgb:G?An:No,faceAlpha:Be.face*D,edgeAlpha:(G?on:Be.edge)*D,depthTest:i}),!(!V||!P||!O)){if(J.reserve(M,R),!z){const Qe=$===0?1:Math.min(le-$,100)/16.666666666666668;$=le,f+=Qe,Z=Ps(P,O,Qe);const ve=tt(v,F,P);J.push(M,ge,ve,f)}J.expire(f,q),J.draw(M,{matrix:de,halfWidthPx:K*(window.devicePixelRatio||1)/2,now:f,logFade:Math.log(W),color:[n[0],n[1],n[2],n[3]*D],ramp:C,depthTest:i,showThrough:ae,lift:0,levels:1,levelSpacing:0}),z||A.triggerRepaint()}},ut={id:E,type:"custom",renderingMode:"3d",render:(M,Y)=>Ze(M,Y.defaultProjectionData.mainMatrix),onRemove:()=>{J.release(),ee.release()}},X=()=>{g||B||$r(A,ut)},Ie=B?B((M,Y)=>Ze(M,A.transform.getProjectionDataForCustomLayer(!0).mainMatrix,Y)):null,U=()=>{V=!1,z=!1,J.clear(),g||A.triggerRepaint()},ie=()=>{!V||z||(z=!0,J.clear(),A.triggerRepaint())},re=()=>{!V||!z||(z=!1,$=0,A.triggerRepaint())},ce=M=>{if(g||!k||!N||!v||!F)return!1;const Y=A.getContainer(),ae=Y.clientWidth,le=Y.clientHeight;if(ae===0||le===0)return!1;const Be=v,Qe=A.getZoom(),ve=rA(A.getCenter().lat,Qe),Me=ae*ve*le*ve,we=so(u.profile,Qe,u),[De,_]=ke(Be),L=Math.round(Math.sqrt(Me)*we.pathFactor*((_-De)/rn)),H=Math.min(zt,L);if(m?.({topM:Be.topM,particles:H,wantedParticles:L,maxParticles:zt,maxSpeedMps:b.maxMps,typicalSpeedMps:b.typicalMps}),ue.cover(F.box,ve),O={volume:Be,birthColumns:Ue(Be,F,De,_),floorM:De,ceilingM:_,metresPerFrameMps:we.speed/60*ve,maxAge:we.maxAge},W=Math.max(.01,Math.min(.999,we.fade)),q=Xr(W),K=we.width,M||!P)P=Br(H),wr(P,O,0);else if(P.count!==H){const j=Math.min(P.count,H);P=Gs(P,H),wr(P,O,j)}return R=Math.min(Vr,P.count*Math.ceil(q)*2),!0},se=()=>{U(),ce(!0)&&(f=0,$=0,V=!0,X(),A.triggerRepaint())},Re=()=>{x||v||T||(x=!0,c?.(!0),_s(e.url,s,he.signal).then(M=>{g||(v=M,b=Us(M),F=ot(M),x=!1,c?.(!1),p?.({width:M.nx,height:M.ny,coverage:Ts(M)}),A.isMoving()||be())}).catch(M=>{g||(T=!0,x=!1,c?.(!1),y?.(M))}))},be=()=>{if(g)return;const M=A.getZoom()>=o;if(M!==N&&(N=M,l?.(M),M||U()),!!k){if(!v||!F){Re();return}if(!N){ue.cover(F.box,rA(A.getCenter().lat,A.getZoom())),X(),A.triggerRepaint();return}V?(ce(!1)&&re(),A.triggerRepaint()):se()}},pe=()=>!g&&k&&!!v&&!!F&&!V,He=M=>{const Y=A.getCanvas(),ae=Y.clientWidth,le=Y.clientHeight;return ae===0||le===0?!1:(rt(fe),Rs(te,fe,M.x/ae*2-1,1-M.y/le*2))},Xe=M=>{if(!v||!F)return!1;const[Y,ae]=Ve(F,A.unproject([M.x,M.y]));return Y>=0&&Y<=v.widthM&&ae>=0&&ae<=v.heightM},je=M=>!g&&k&&v&&F&&(He(M)||Xe(M))?{topM:v.topM,maxSpeedMps:b.maxMps,typicalSpeedMps:b.typicalMps}:null,Ge=()=>{if(g||!k||!v)return;const{sw:M,se:Y,nw:ae,ne:le}=v.corners,Be=[M[0],Y[0],ae[0],le[0]],Qe=[M[1],Y[1],ae[1],le[1]];A.fitBounds([[Math.min(...Be),Math.min(...Qe)],[Math.max(...Be),Math.max(...Qe)]],{padding:Za,bearing:A.getBearing(),essential:!0})};let it=!1;const Te=M=>{M!==it&&(it=M,A.getCanvas().style.cursor=M?"pointer":"")},ct=M=>Te(pe()&&!A.isMoving()&&He(M.point)),ft=()=>Te(!1),bt=()=>{Te(!1),r||ie()},Et=()=>be(),St=()=>be(),Tt=()=>{k&&F&&X()};return A.on("movestart",bt),A.on("moveend",Et),A.on("resize",St),A.on("styledata",Tt),A.on("mousemove",ct),A.on("mouseout",ft),N=A.getZoom()>=o,l?.(N),be(),{setVisible:M=>{k=M,M?be():(U(),Te(!1))},setOpacity:M=>{D=Math.max(0,Math.min(1,M)),A.triggerRepaint()},setParams:M=>{u={...u,...M},n=oA(u.color),V&&se()},setVolume:M=>{h=M.colorBy==="speed",C=I(M),w=M.maxSpeedMps;const Y=M.minHeightM!==S||M.maxHeightM!==Q;S=M.minHeightM,Q=M.maxHeightM,Y&&V?se():A.triggerRepaint()},pickVolumeAt:je,zoomToVolume:Ge,setVolumeSelected:M=>{M!==G&&(G=M,A.triggerRepaint())},isActive:()=>N,getStats:()=>Z,destroy:()=>{U(),g=!0,he.abort(),Ie?.(),ue.destroy(),A.off("movestart",bt),A.off("moveend",Et),A.off("resize",St),A.off("styledata",Tt),A.off("mousemove",ct),A.off("mouseout",ft),Te(!1),A.style&&A.getLayer(E)&&A.removeLayer(E),J.release(),ee.release(),A.triggerRepaint()}}}})))()}var sn,fA,ln,gn,un,cn,Ws;function qs(){return(qs=oe((()=>{sn="flow-field-occlusion",fA="[FLOW FIELD]",ln=`#version 300 es
void main() {
  vec2 v = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(v * 2.0 - 1.0, 0.0, 1.0);
}`,gn=`#version 300 es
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
}`,un=t=>typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext,cn=(t,e)=>{for(const A of t.getLayersOrder()){if(e.has(A))continue;const o=t.getLayer(A);if(o&&(o.type==="fill-extrusion"||o.type==="custom"&&o.implementation?.renderingMode!=="2d"))return A}return null},Ws=t=>{const{map:e,id:A=sn,onMask:o}=t,r=`${A}-before`,a=`${A}-after`,i=new Set([r,a]);let l=!1,c=!1,p=1,y=!1,m=null,s=0,B=0,E=null,u=null,n=null,d=null,I=0,h=0,C=null,w=null,S=null,Q=null,D=null,k=null;const G=document.createElement("canvas"),g=G.getContext("2d"),v=f=>{y||(y=!0,c=!1,console.warn(`${fA} occlusion by 3D objects is off: ${f}`),o(null))},b=(f,Z,R)=>{const J=f.createTexture(),ee=f.createFramebuffer();if(!J||!ee)return null;f.bindTexture(f.TEXTURE_2D,J),f.texImage2D(f.TEXTURE_2D,0,f.DEPTH24_STENCIL8,Z,R,0,f.DEPTH_STENCIL,f.UNSIGNED_INT_24_8,null),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.NEAREST),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.NEAREST),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.bindFramebuffer(f.FRAMEBUFFER,ee),f.framebufferTexture2D(f.FRAMEBUFFER,f.DEPTH_STENCIL_ATTACHMENT,f.TEXTURE_2D,J,0);const te=f.checkFramebufferStatus(f.FRAMEBUFFER)===f.FRAMEBUFFER_COMPLETE;return f.bindFramebuffer(f.FRAMEBUFFER,null),te?{fbo:ee,tex:J}:null},F=f=>{!m||!f||(m.deleteFramebuffer(f.fbo),m.deleteTexture(f.tex))},x=()=>{m&&(F(E),F(u),E=null,u=null,n&&m.deleteFramebuffer(n),d&&m.deleteTexture(d),n=null,d=null,I=0,h=0)},T=f=>{const Z=(te,ge)=>{const de=f.createShader(te);return de?(f.shaderSource(de,ge),f.compileShader(de),f.getShaderParameter(de,f.COMPILE_STATUS)?de:(console.warn(fA,f.getShaderInfoLog(de)),f.deleteShader(de),null)):null},R=Z(f.VERTEX_SHADER,ln),J=Z(f.FRAGMENT_SHADER,gn),ee=f.createProgram();return!R||!J||!ee?null:(f.attachShader(ee,R),f.attachShader(ee,J),f.linkProgram(ee),f.deleteShader(R),f.deleteShader(J),f.getProgramParameter(ee,f.LINK_STATUS)?ee:(console.warn(fA,f.getProgramInfoLog(ee)),f.deleteProgram(ee),null))},N=f=>{if(y)return!1;if(!un(f))return v("the map runs on WebGL1"),!1;if(m!==f&&(m=f,x(),C=null,w=null,s=0,B=0),!C){if(C=T(m),!C)return v("the compare shader did not compile"),!1;S=m.getUniformLocation(C,"u_before"),Q=m.getUniformLocation(C,"u_after"),D=m.getUniformLocation(C,"u_size"),w=m.createVertexArray()}const Z=m.drawingBufferWidth,R=m.drawingBufferHeight;return(Z!==s||R!==B||!E||!u)&&(x(),s=Z,B=R,E=b(m,Z,R),u=b(m,Z,R),!E||!u)?(v("a depth snapshot framebuffer is incomplete"),!1):!0},P=(f,Z)=>{const R=Math.max(1,Math.round(s*Z)),J=Math.max(1,Math.round(B*Z));if(n&&d&&R===I&&J===h)return!0;if(n&&f.deleteFramebuffer(n),d&&f.deleteTexture(d),d=f.createTexture(),n=f.createFramebuffer(),!d||!n)return v("the mask framebuffer could not be created"),!1;f.bindTexture(f.TEXTURE_2D,d),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,R,J,0,f.RGBA,f.UNSIGNED_BYTE,null),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.NEAREST),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.NEAREST),f.bindFramebuffer(f.FRAMEBUFFER,n),f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,d,0);const ee=f.checkFramebufferStatus(f.FRAMEBUFFER)===f.FRAMEBUFFER_COMPLETE;return f.bindFramebuffer(f.FRAMEBUFFER,null),ee?(I=R,h=J,k=new Uint8Array(R*J*4),G.width=R,G.height=J,!0):(v("the mask framebuffer is incomplete"),!1)},O=(f,Z)=>{const R=f.getParameter(f.FRAMEBUFFER_BINDING);f.getError(),f.bindFramebuffer(f.READ_FRAMEBUFFER,R),f.bindFramebuffer(f.DRAW_FRAMEBUFFER,Z.fbo),f.blitFramebuffer(0,0,s,B,0,0,s,B,f.DEPTH_BUFFER_BIT,f.NEAREST);const J=f.getError();return f.bindFramebuffer(f.FRAMEBUFFER,R),J!==f.NO_ERROR?(v(`the depth buffer could not be copied (GL error ${J})`),!1):!0},W=(f,Z)=>{if(!P(f,Z)||!E||!u||!n||!C||!k||!g)return;const R=I,J=h,ee=f.getParameter(f.FRAMEBUFFER_BINDING),te=f.getParameter(f.VIEWPORT),ge=f.getParameter(f.VERTEX_ARRAY_BINDING);f.bindFramebuffer(f.FRAMEBUFFER,n),f.viewport(0,0,R,J),f.disable(f.DEPTH_TEST),f.disable(f.BLEND),f.disable(f.STENCIL_TEST),f.disable(f.CULL_FACE),f.colorMask(!0,!0,!0,!0),f.useProgram(C),f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,E.tex),f.uniform1i(S,0),f.activeTexture(f.TEXTURE1),f.bindTexture(f.TEXTURE_2D,u.tex),f.uniform1i(Q,1),f.uniform2f(D,R,J),f.bindVertexArray(w),f.drawArrays(f.TRIANGLES,0,3),f.readPixels(0,0,R,J,f.RGBA,f.UNSIGNED_BYTE,k);const de=f.getError();if(f.bindVertexArray(ge),f.activeTexture(f.TEXTURE0),f.bindFramebuffer(f.FRAMEBUFFER,ee),f.viewport(te[0],te[1],te[2],te[3]),de!==f.NO_ERROR){v(`the mask could not be read back (GL error ${de})`);return}let fe=0;for(let ue=3;ue<k.length;ue+=4)k[ue]>127&&(fe+=1);const he=new ImageData(new Uint8ClampedArray(k.buffer,k.byteOffset,k.length),R,J);g.putImageData(he,0,0),o({canvas:G,width:R,height:J,occludedShare:fe/(R*J)})},q={id:r,type:"custom",renderingMode:"3d",render:f=>{!c||l||!N(f)||!m||!E||O(m,E)}},K={id:a,type:"custom",renderingMode:"3d",render:(f,Z)=>{!c||l||(c=!1,!(!N(f)||!m||!u)&&O(m,u)&&W(m,p))},onRemove:()=>{x(),m&&C&&m.deleteProgram(C),m&&w&&m.deleteVertexArray(w),C=null,w=null,m=null,s=0,B=0}};let V=!1;const z=()=>{if(!(l||V||!e.style)){V=!0;try{if(!e.getLayer(a))e.addLayer(K);else{const Z=e.getLayersOrder();Z[Z.length-1]!==a&&e.moveLayer(a)}const f=cn(e,i)??a;if(!e.getLayer(r))e.addLayer(q,f);else{const Z=e.getLayersOrder();Z[Z.indexOf(r)+1]!==f&&e.moveLayer(r,f)}}catch(f){console.warn(`${fA} placing the occlusion layers failed`,f)}finally{V=!1}}},$=()=>z();return e.on("styledata",$),e.isStyleLoaded()&&z(),{request:(f=1)=>{l||y||(c=!0,p=Math.max(.1,Math.min(1,f)),z(),e.triggerRepaint())},destroy:()=>{l=!0,c=!1,e.off("styledata",$),e.style&&(e.getLayer(a)&&e.removeLayer(a),e.getLayer(r)&&e.removeLayer(r))}}}})))()}var fn,hn,dn,In,mn,Cn,pn,Ho,En,Bn,zs;function Ys(){return(Ys=oe((()=>{Ss(),Os(),Or(),RA(),nA(),Yt(),lo(),qs(),fn=16,hn=1.3,dn=250,In="flow-field-particles",mn=100,Cn=100,pn=.5,Ho=[1,0,0,1,0,0],En=(t,e)=>{const[A,o,r,a,i,l]=e,[c,p,y,m,s,B]=t;return[c*A+y*o,p*A+m*o,c*r+y*a,p*r+m*a,c*i+y*l+s,p*i+m*l+B]},Bn=(t,e,A,o,r)=>{const a=new Float32Array(6),i=new Float32Array(6);[[A,o],[A+r,o],[A,o+r]].forEach(([S,Q],D)=>{pt(t,S,Q,a,D*2),pt(e,S,Q,i,D*2)});const l=a[2]-a[0],c=a[3]-a[1],p=a[4]-a[0],y=a[5]-a[1],m=l*y-c*p;if(!Number.isFinite(m)||Math.abs(m)<1e-6)return null;const s=i[2]-i[0],B=i[3]-i[1],E=i[4]-i[0],u=i[5]-i[1],n=(s*y-E*c)/m,d=(E*l-s*p)/m,I=(B*y-u*c)/m,h=(u*l-B*p)/m,C=i[0]-(n*a[0]+d*a[1]),w=i[1]-(I*a[0]+h*a[1]);return[n,I,d,h,C,w].every(Number.isFinite)?[n,I,d,h,C,w]:null},zs=t=>{if(t.volume?.url){const X=Hs(t,t.volume);if(X)return X}if(t.renderer==="webgl"){const X=bs(t);if(X)return X}const{map:e,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:i=fn,animateWhileMoving:l=!0,viewportBuffer:c=hn,debounceMs:p=dn,id:y=In,occlusion:m=!0,onActiveChange:s,onLoadingChange:B,onRasterLoaded:E,onError:u,fetchBuffer:n,preload:d}=t;let I={...bA,...t.params},h=!0,C=!1,w=null,S=null,Q=null,D=1,k=1,G=!1,g=!1,v=null,b=0,F=null,x=null,T=null,N=Ho,P=0;const O=document.createElement("canvas");O.className=y,O.style.position="absolute",O.style.left="0",O.style.top="0",O.style.pointerEvents="none";const W=O.getContext("2d");e.getCanvasContainer().appendChild(O);const q=document.createElement("canvas"),K=q.getContext("2d"),V=m?Ws({map:e,id:`${y}-occlusion`,onMask:X=>{T=X,N=Ho}}):null;let z=0,$=0,f=1;const Z=()=>{const X=e.getContainer();z=X.clientWidth,$=X.clientHeight,f=window.devicePixelRatio||1;const Ie=Math.max(1,Math.round(z*f)),U=Math.max(1,Math.round($*f));O.width=Ie,O.height=U,O.style.width=`${z}px`,O.style.height=`${$}px`,W?.setTransform(f,0,0,f,0,0),q.width=Ie,q.height=U},R=()=>{W?.clearRect(0,0,z,$)},J=X=>{!W||!K||(K.setTransform(1,0,0,1,0,0),K.clearRect(0,0,q.width,q.height),K.drawImage(O,0,0),W.clearRect(0,0,z,$),W.transform(...X),W.drawImage(q,0,0,z,$),W.setTransform(f,0,0,f,0,0))},ee=()=>{const X=e.getCenter();return{lng:X.lng,lat:X.lat,zoom:e.getZoom(),bearing:e.getBearing(),pitch:e.getPitch()}},te=(X,Ie)=>X.lng===Ie.lng&&X.lat===Ie.lat&&X.zoom===Ie.zoom&&X.bearing===Ie.bearing&&X.pitch===Ie.pitch,ge=X=>{const Ie=e.project(X);return[Ie.x,Ie.y]},de=(X,Ie,U)=>Aa(X,Ie,U,ge),fe=()=>{if(!w||!S||!Q)return;const X=ee(),Ie=rA(X.lat,X.zoom),U=e.getCenter(),ie=de(w,U,z*Ie/4);if(!ie)return;const re=yt(w,U.lng,U.lat),ce=Bn(Q.toScreen,ie,re.x,re.z,z*Ie/4);ce?(J(ce),N=En(ce,N)):R(),Q={...Q,toScreen:ie},FA(S,ie),x=X;const se=performance.now();V&&se-P>=Cn&&(P=se,V.request(pn))},he=()=>{G=!1,g=!1,v!==null&&(cancelAnimationFrame(v),v=null),R()},ue=()=>{!G||g||(g=!0,v!==null&&(cancelAnimationFrame(v),v=null),R())},ke=()=>{!G||!g||(g=!1,b=0,v=requestAnimationFrame(ot))},ot=X=>{if(v=null,!G||C||!W||!S||!Q)return;x&&!te(x,ee())&&fe();const Ie=b===0?1:Math.min(X-b,mn)/(1e3/60);b=X,W.globalCompositeOperation="destination-in",W.fillStyle=`rgba(0, 0, 0, ${Math.pow(D,Ie)})`,W.fillRect(0,0,z,$),W.globalCompositeOperation="source-over",F=Yr(S,Q,Ie);const{segments:U,segmentCount:ie}=S;W.beginPath();for(let re=0;re<ie;re++){const ce=re*4;W.moveTo(U[ce],U[ce+1]),W.lineTo(U[ce+2],U[ce+3])}W.strokeStyle=I.color,W.lineWidth=k,W.stroke(),T&&(W.globalCompositeOperation="destination-out",W.transform(...N),W.drawImage(T.canvas,0,0,z,$),W.setTransform(f,0,0,f,0,0),W.globalCompositeOperation="source-over"),v=requestAnimationFrame(ot)},Ve=X=>{if(C||!h||!w||!W||!gt.isActive()||!gt.isCovered())return!1;const Ie=e.getContainer();if((Ie.clientWidth!==z||Ie.clientHeight!==$)&&Z(),z===0||$===0)return!1;const U=ee(),ie=e.getCenter(),re=rA(U.lat,U.zoom),ce=z*re*$*re,se=so(I.profile,U.zoom,I),Re=Math.min(zt,Math.round(Math.sqrt(ce)*se.pathFactor)),be=de(w,ie,z*re/4);if(!be)return!1;const pe=new Float32Array(2),He=yt(w,ie.lng,ie.lat),Xe=Math.sign(pt(be,He.x,He.z,pe,0)),je=(ft,bt)=>pt(be,ft,bt,pe,0)*Xe>0&&pe[0]>=0&&pe[0]<=z&&pe[1]>=0&&pe[1]<=$,Ge=e.getBounds(),it=yt(w,Ge.getWest(),Ge.getNorth()),Te=yt(w,Ge.getEast(),Ge.getSouth()),ct=Wr(w,{x0:(it.x+w.widthM/2)/w.cellSizeX,x1:(Te.x+w.widthM/2)/w.cellSizeX,z0:(it.z+w.heightM/2)/w.cellSizeY,z1:(Te.z+w.heightM/2)/w.cellSizeY},je);if(Q={raster:w,validCells:ct,toScreen:be,metresPerFrameMps:se.speed/60*re,maxAge:se.maxAge,screenWidth:z,screenHeight:$},D=se.fade,k=se.width,X||!S)S=ro(Re),SA(S,Q,0);else{if(S.count!==Re){const ft=Math.min(S.count,Re);S=qr(S,Re),SA(S,Q,ft)}FA(S,be)}return x=U,V?.request(1),!0},rt=()=>{he(),Ve(!0)&&(b=0,G=!0,v=requestAnimationFrame(ot))},Ue=()=>{G?Ve(!1)&&ke():rt()},gt=Hr({map:e,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:i,viewportBuffer:c,debounceMs:p,onRaster:X=>{if(C)return;const Ie=w;w=X,E?.({width:X.width,height:X.height,coverage:Nr(X)}),S&&Ie&&zr(S,Ie,X),e.isMoving()||Ue()},onActiveChange:X=>{s?.(X),X||he()},onLoadingChange:B,onError:u,fetchBuffer:n,preload:d}),tt=()=>{l||ue()},Ze=()=>Ue(),ut=()=>{Z(),Ue()};return e.on("movestart",tt),e.on("moveend",Ze),e.on("resize",ut),Z(),rt(),{setVisible:X=>{h=X,O.style.display=X?"":"none",X?rt():he()},setOpacity:X=>{O.style.opacity=String(Math.max(0,Math.min(1,X)))},setParams:X=>{I={...I,...X},G&&rt()},isActive:()=>gt.isActive(),getStats:()=>F,destroy:()=>{C=!0,he(),V?.destroy(),gt.destroy(),e.off("movestart",tt),e.off("moveend",Ze),e.off("resize",ut),O.remove()}}}})))()}function Js(){return(Js=oe((()=>{Ys(),nA(),Yt()})))()}var Qr;function Ks(){return(Ks=oe((()=>{Lt(),Qr=(t,{anisotropy:e=1,seed:A=1234567}={})=>{let o=A;const r=()=>(o=o*16807%2147483647,(o-1)/2147483646),a=(Q,D,k,G)=>{const g=[];for(;g.length<Q;){const v=Math.round((r()*2-1)*k),b=Math.round((r()*2-1)*k),F=Math.hypot(v,b);F<D||F>k||e<1&&Math.abs(v)>e*Math.abs(b)||g.push({kx:v,ky:b,amp:1/Math.pow(F,G),phase:r()*Math.PI*2})}return g},i=a(200,3,28,.95),l=a(40,3,26,.9),c=t*t,p=new Float32Array(c),y=new Float32Array(c),m=new Float32Array(c),s=new Float32Array(c),B=Math.PI*2;for(let Q=0;Q<t;Q++){const D=Q/t;for(let k=0;k<t;k++){const G=k/t,g=Q*t+k;let v=0,b=0,F=0;for(const T of i){const N=B*(T.kx*G+T.ky*D)+T.phase;v+=T.amp*Math.sin(N);const P=T.amp*Math.cos(N)*B;b+=P*T.kx,F+=P*T.ky}let x=0;for(const T of l)x+=T.amp*Math.sin(B*(T.kx*G+T.ky*D)+T.phase);p[g]=v,y[g]=b,m[g]=F,s[g]=x}}const E=Q=>{let D=1/0,k=-1/0;for(const G of Q)G<D&&(D=G),G>k&&(k=G);return[D,k]},[u,n]=E(p),[d,I]=E(s);let h=0;for(let Q=0;Q<c;Q++)h=Math.max(h,Math.abs(y[Q]),Math.abs(m[Q]));const C=Tr.toHalfFloat,w=new Uint16Array(c*4);for(let Q=0;Q<c;Q++)w[Q*4]=C(.5+.5*y[Q]/h),w[Q*4+1]=C(.5+.5*m[Q]/h),w[Q*4+2]=C((s[Q]-d)/(I-d)),w[Q*4+3]=C((p[Q]-u)/(n-u));const S=new Wt(w,t,t,Ke,mt);return S.wrapS=ua,S.wrapT=ua,S.minFilter=Gr,S.magFilter=At,S.generateMipmaps=!0,S.colorSpace="",S.needsUpdate=!0,S}})))()}var Ug,wn,Qn,vn,yn,bn,Vs,Sn;function Xs(){return(Xs=oe((()=>{Lt(),Ug=2,wn=.4,Qn=3,vn=.5,yn=`
  // the world into the water mesh's own metres
  uniform mat4 uFrameInverse;
  varying vec3 vLocal;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vLocal = (uFrameInverse * world).xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,bn=`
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
    float obstacle = g.g * step(${wn.toFixed(2)}, above) * step(above, ${Qn.toFixed(2)});
    gl_FragColor = vec4(obstacle, 0.0, 0.0, 1.0);
  }
`,Vs=()=>{const t=new vt({uniforms:{uFrameInverse:{value:new Ir},uGround:{value:null},uOrigin:{value:new Le},uSize:{value:new Le(1,1)},uHeightScale:{value:1}},vertexShader:yn,fragmentShader:bn,side:2}),e=new Ur;e.matrixAutoUpdate=!1;const A=new ig().setFromEuler(new og(-Math.PI/2,0,0)),o=new Ir;let r=null,a=new Uint8Array(0),i=null,l=null,c=0,p=0;const y=B=>{if(l===B)return;l=B;const{cols:E,rows:u,ground:n,depth:d}=B,I=new Float32Array(E*u*4);c=1/0,p=-1/0;for(let h=0;h<E*u;h++)I[h*4]=n[h],I[h*4+1]=d[h]>0?1:0,n[h]<c&&(c=n[h]),n[h]>p&&(p=n[h]);i?.dispose(),i=new Wt(I,E,u,Ke,Ot),i.minFilter=Ct,i.magFilter=Ct,i.flipY=!1,i.generateMipmaps=!1,i.needsUpdate=!0,t.uniforms.uGround.value=i};return{render:(B,E,u,n,d)=>{if(!E.length||d<=0)return null;y(n);const{cols:I,rows:h,cell:C,x0:w,z0:S}=n,Q=I*2,D=h*2,k=I*C,G=h*C;(!r||r.width!==Q||r.height!==D)&&(r?.dispose(),r=new oo(Q,D,{type:Ce,format:Ke,minFilter:Ct,magFilter:Ct,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),a=new Uint8Array(Q*D*4));const g=p*d+200;e.left=-k/2,e.right=k/2,e.top=G/2,e.bottom=-G/2,e.near=0,e.far=g-c*d+50,e.updateProjectionMatrix(),u.updateMatrixWorld(),o.compose(new vA(w+k/2,g,S+G/2),A,new vA(1,1,1)),e.matrix.multiplyMatrices(u.matrixWorld,o),e.matrixWorldNeedsUpdate=!0,e.updateMatrixWorld(!0),t.uniforms.uFrameInverse.value.copy(u.matrixWorld).invert(),t.uniforms.uOrigin.value.set(w,S),t.uniforms.uSize.value.set(k,G),t.uniforms.uHeightScale.value=d;const v=[];for(const O of E)O.traverseVisible(W=>{if(!W.isMesh)return;const q=W;v.push([q,q.material]),q.material=t});const b=B.getContext(),F=b.getParameter(b.VIEWPORT),x=B.getRenderTarget(),T=B.autoClear,N=B.getClearColor(new Nt),P=B.getClearAlpha();B.autoClear=!1,B.setRenderTarget(r),B.setClearColor(0,0),B.clear(!0,!0,!1);try{for(const O of E)B.render(O,e);B.readRenderTargetPixels(r,0,0,Q,D,a)}finally{for(const[O,W]of v)O.material=W;B.setRenderTarget(x),B.state.viewport(new yA(F[0],F[1],F[2],F[3])),B.setClearColor(N,P),B.autoClear=T}return v.length?Sn(a,Q,D,n):null},dispose:()=>{r?.dispose(),i?.dispose(),t.dispose()}}},Sn=(t,e,A,o)=>{const r=new Uint8Array(e*A);for(let n=0;n<A;n++){const d=A-1-n;for(let I=0;I<e;I++)r[d*e+I]=t[(n*e+I)*4]>127?1:0}const a=new Uint8Array(e*A);let i=0;for(let n=0;n<A;n++)for(let d=0;d<e;d++){const I=n*e+d;if(!r[I])continue;let h=0;for(let C=-1;C<=1;C++){const w=n+C;if(!(w<0||w>=A))for(let S=-1;S<=1;S++){const Q=d+S;(S||C)&&Q>=0&&Q<e&&(h+=r[w*e+Q])}}h>=2&&(a[I]=1,i++)}const l=Math.max(1,Math.round(4/o.cell)),c=new Float32Array(e*A);for(let n=0;n<A;n++){let d=0;for(let I=-l;I<=l;I++)I>=0&&I<e&&(d+=a[n*e+I]);for(let I=0;I<e;I++){c[n*e+I]=d;const h=I-l,C=I+l+1;h>=0&&(d-=a[n*e+h]),C<e&&(d+=a[n*e+C])}}const p=(2*l+1)*(2*l+1),y=new Uint8Array(e*A*4);for(let n=0;n<e;n++){let d=0;for(let I=-l;I<=l;I++)I>=0&&I<A&&(d+=c[I*e+n]);for(let I=0;I<A;I++){const h=I*e+n,C=a[h]?1:Math.min(1,2*d/p);y[h*4]=Math.round(C*255),y[h*4+1]=a[h]*255;const w=I-l,S=I+l+1;w>=0&&(d-=c[w*e+n]),S<A&&(d+=c[S*e+n])}}const m=new Wt(y,e,A,Ke,Ce);m.minFilter=At,m.magFilter=At,m.wrapS=_t,m.wrapT=_t,m.flipY=!1,m.generateMipmaps=!1,m.needsUpdate=!0;const{cols:s,rows:B}=o,E=o.depth.slice(),u=vn*2*2;for(let n=0;n<B;n++)for(let d=0;d<s;d++){let I=0;for(let h=0;h<2;h++)for(let C=0;C<2;C++)I+=a[(n*2+h)*e+d*2+C];I>=u&&(E[n*s+d]=0)}return{texture:m,depth:E,count:i}}})))()}var ze,Fn,js;function $s(){return($s=oe((()=>{ze={WIDTH:256,HEIGHT:257,BITS_PER_SAMPLE:258,COMPRESSION:259,STRIP_OFFSETS:273,SAMPLES_PER_PIXEL:277,ROWS_PER_STRIP:278,STRIP_BYTE_COUNTS:279,TILE_WIDTH:322,TILE_LENGTH:323,TILE_OFFSETS:324,TILE_BYTE_COUNTS:325,SAMPLE_FORMAT:339,MODEL_PIXEL_SCALE:33550,MODEL_TIEPOINT:33922,GDAL_NODATA:42113},Fn={1:1,2:1,3:2,4:4,5:8,11:4,12:8,16:8},js=t=>{const e=new DataView(t),A=e.getUint16(0,!1);if(A!==18761&&A!==19789)throw new Error("not a TIFF");const o=A===18761;if(e.getUint16(2,o)!==42)throw new Error("BigTIFF or unknown TIFF version");const r=e.getUint32(4,o),a=e.getUint16(r,o),i=new Map;for(let w=0;w<a;w++){const S=r+2+w*12,Q=e.getUint16(S,o),D=e.getUint16(S+2,o),k=e.getUint32(S+4,o),G=(Fn[D]??1)*k<=4?S+8:e.getUint32(S+8,o);i.set(Q,{type:D,count:k,offset:G})}const l=w=>{const S=i.get(w);if(!S)return[];const Q=[];for(let D=0;D<S.count;D++)switch(S.type){case 3:Q.push(e.getUint16(S.offset+D*2,o));break;case 4:Q.push(e.getUint32(S.offset+D*4,o));break;case 11:Q.push(e.getFloat32(S.offset+D*4,o));break;case 12:Q.push(e.getFloat64(S.offset+D*8,o));break;default:Q.push(e.getUint8(S.offset+D))}return Q},c=(w,S)=>l(w)[0]??S,p=w=>{const S=i.get(w);if(!S)return null;let Q="";for(let D=0;D<S.count;D++){const k=e.getUint8(S.offset+D);if(k===0)break;Q+=String.fromCharCode(k)}return Q},y=c(ze.WIDTH,0),m=c(ze.HEIGHT,0);if(c(ze.COMPRESSION,1)!==1)throw new Error("compressed TIFF");if(c(ze.BITS_PER_SAMPLE,32)!==32||c(ze.SAMPLE_FORMAT,1)!==3)throw new Error("TIFF is not Float32");if(c(ze.SAMPLES_PER_PIXEL,1)!==1)throw new Error("TIFF has bands");const s=new Float32Array(y*m),B=(w,S,Q)=>{for(let D=0;D<Q;D++)s[S+D]=e.getFloat32(w+D*4,o)};if(i.has(ze.TILE_OFFSETS)){const w=c(ze.TILE_WIDTH,y),S=c(ze.TILE_LENGTH,m),Q=l(ze.TILE_OFFSETS),D=Math.ceil(y/w);Q.forEach((k,G)=>{const g=G%D*w,v=Math.floor(G/D)*S;for(let b=0;b<S&&v+b<m;b++){const F=Math.min(w,y-g);B(k+b*w*4,(v+b)*y+g,F)}})}else{const w=l(ze.STRIP_OFFSETS),S=c(ze.ROWS_PER_STRIP,m);w.forEach((Q,D)=>{const k=D*S,G=Math.min(S,m-k);B(Q,k*y,G*y)})}const[E=1,u=1]=l(ze.MODEL_PIXEL_SCALE),n=l(ze.MODEL_TIEPOINT),d=(n[3]??0)-(n[0]??0)*E,I=(n[4]??0)+(n[1]??0)*u,h=p(ze.GDAL_NODATA),C=h!==null&&h.trim()!==""?Number(h.trim()):null;return{data:s,width:y,height:m,originX:d,originY:I,pixelX:E,pixelY:u,noData:C!==null&&Number.isFinite(C)?C:null}}})))()}var Oo,Xt,jt,Ut,Wo,qo,GA,PA,Dn,Rn,NA,HA,Gt,zo,OA,Mn,xn,kn,Zs,_n;function el(){return(el=oe((()=>{Yl(),$s(),Oo=.02,Xt=6378137,jt=Math.PI*Xt,Ut=180/Math.PI,Wo=t=>(t+jt)/(2*jt),qo=t=>(jt-t)/(2*jt),GA=t=>t/Xt*Ut,PA=t=>Math.atan(Math.sinh(t/Xt))*Ut,Dn=t=>t/Ut*Xt,Rn=t=>Xt*Math.log(Math.tan(Math.PI/4+t/Ut/2)),NA=(t,e,A,o,r,a,i)=>`${t}/gdalProcessor?${new URLSearchParams({REQUEST:"translate",SRS:A,BBOX:`${o},${i},${a},${r}`,LAYERS:e,FORMAT:"image/tiff"}).toString()}`,HA=async(t,e)=>{const A=await fetch(t,{signal:e});if(!A.ok)throw new Error(`gdalProcessor HTTP ${A.status}`);return js(await A.arrayBuffer())},Gt=(t,e)=>Number.isFinite(e)&&e!==t.noData,zo=(t,e,A)=>{const o=(e-t.originX)/t.pixelX-.5,r=(t.originY-A)/t.pixelY-.5,a=Math.floor(o),i=Math.floor(r),{width:l,height:c,data:p}=t,y=Math.round(o),m=Math.round(r);if(y<0||m<0||y>=l||m>=c)return NaN;if(a>=0&&i>=0&&a<l-1&&i<c-1){const B=p[i*l+a],E=p[i*l+a+1],u=p[(i+1)*l+a],n=p[(i+1)*l+a+1];if(Gt(t,B)&&Gt(t,E)&&Gt(t,u)&&Gt(t,n)){const d=o-a,I=r-i;return(B*(1-d)+E*d)*(1-I)+(u*(1-d)+n*d)*I}}const s=p[m*l+y];return Gt(t,s)?s:NaN},OA=Jl,Mn=async(t,e,A,o)=>{const r=OA.url.replace("{z}",String(t)).replace("{x}",String(e)).replace("{y}",String(A)),a=await fetch(r,{signal:o});if(!a.ok)return null;const i=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),l=new OffscreenCanvas(i.width,i.height),c=l.getContext("2d",{willReadFrequently:!0});return c?(c.drawImage(i,0,0),i.close(),c.getImageData(0,0,l.width,l.height)):null},xn=async(t,e,A,o,r)=>{const a=OA.maxzoom,i=2**a,l=Math.floor(t*i),c=Math.floor(e*i),p=Math.floor(A*i),y=Math.floor(o*i),m=p-l+1,s=y-c+1,B=OA.tileSize,E=m*B,u=new Float32Array(E*s*B).fill(NaN),n=[];for(let d=c;d<=y;d++)for(let I=l;I<=p;I++)n.push(Mn(a,I,d,r).then(h=>{if(!h)return;const C=(I-l)*B,w=(d-c)*B,S=h.data;for(let Q=0;Q<h.height;Q++)for(let D=0;D<h.width;D++){const k=(Q*h.width+D)*4,G=S[k]*256+S[k+1]+S[k+2]/256-32768;u[(w+Q)*E+C+D]=G>-1e3?G:NaN}}));return await Promise.all(n),{zoom:a,x0:l,y0:c,size:B,cols:m,heights:u}},kn=(t,e,A)=>{const o=2**t.zoom*t.size,r=t.cols*t.size,a=t.heights.length/r,i=e*o-t.x0*t.size-.5,l=A*o-t.y0*t.size-.5,c=Math.max(0,Math.min(r-2,Math.floor(i))),p=Math.max(0,Math.min(a-2,Math.floor(l))),y=Math.max(0,Math.min(1,i-c)),m=Math.max(0,Math.min(1,l-p)),s=t.heights,B=s[p*r+c],E=s[p*r+c+1],u=s[(p+1)*r+c],n=s[(p+1)*r+c+1];return(B*(1-y)+E*y)*(1-m)+(u*(1-y)+n*y)*m},Zs=async t=>{const{service:e,scenario:A,lng:o,lat:r,sizeM:a,signal:i}=t,l=t.uvCorrection??{u:-1,v:-1},c=a/2/Math.cos(r/Ut),p=Dn(o),y=Rn(r),m=p-c,s=p+c,B=y-c,E=y+c,u=4/Math.cos(r/Ut),n=GA(m-u),d=GA(s+u),I=PA(B-u),h=PA(E+u),[C,w,S]=await Promise.all([HA(NA(e,`docs/${A}depth3857.tif`,"EPSG:3857",m,B,s,E),i),HA(NA(e,`docs/${A}u84.tif`,"EPSG:4326",n,I,d,h),i),HA(NA(e,`docs/${A}v84.tif`,"EPSG:4326",n,I,d,h),i)]),Q=C.width,D=C.height,k=Q*D,G=C.pixelX,g=Wo(C.originX),v=qo(C.originY),b=G/(2*jt),F=await xn(g,v,g+Q*b,v+D*b,i),x=new Float32Array(k),T=new Float32Array(k),N=new Float32Array(k),P=new Float32Array(k),O=new Float32Array(k);let W=0,q=0,K=0,V=0;for(let f=0;f<D;f++){const Z=C.originY-(f+.5)*G,R=PA(Z),J=qo(Z);for(let ee=0;ee<Q;ee++){const te=f*Q+ee,ge=C.originX+(ee+.5)*G,de=C.data[te],fe=Gt(C,de)&&de>=Oo;x[te]=fe?de:0;const he=kn(F,Wo(ge),J);if(T[te]=he,Number.isFinite(he)&&(K+=he,V++),fe){q++;const ue=GA(ge),ke=zo(w,ue,R),ot=zo(S,ue,R);if(Number.isFinite(ke)&&Number.isFinite(ot)){N[te]=ke*l.u,P[te]=-ot*l.v;const Ve=Math.hypot(N[te],P[te]);Ve>W&&(W=Ve)}}}}const z=V?K/V:0;for(let f=0;f<k;f++)Number.isFinite(T[f])||(T[f]=z),O[f]=T[f]+x[f];_n(O,x,T,Q,D);const $=1/t.mercPerMeter;return{cols:Q,rows:D,x0:(g-t.originMercX)*$,z0:(v-t.originMercY)*$,cell:b*$,depth:x,ground:T,vx:N,vz:P,level:O,maxSpeed:W,wetShare:q/k}},_n=(t,e,A,o,r)=>{const a=new Float32Array(t.length);for(let i=0;i<2;i++){a.set(t);for(let l=0;l<r;l++)for(let c=0;c<o;c++){const p=l*o+c;if(e[p]<=0)continue;let y=0,m=0;for(let s=-1;s<=1;s++){const B=l+s;if(!(B<0||B>=r))for(let E=-1;E<=1;E++){const u=c+E;if(u<0||u>=o)continue;const n=B*o+u;e[n]<=0||(y+=t[n],m++)}}a[p]=Math.max(y/m,A[p]+Oo)}t.set(a)}}})))()}var Gg,Pg,Ln,Tn,Un,WA,Gn,Pn,qA,tl;function Al(){return(Al=oe((()=>{Lt(),Gg=4,Pg=15,Ln=.4,Tn=1,Un=1.1,WA=.8,Gn=.8,Pn=9.81,qA=Tr.toHalfFloat,tl=t=>{const{cols:e,rows:A,cell:o,depth:r,vx:a,vz:i}=t,l=e*A,c=new Float32Array(l),p=new Float32Array(l),y=new Float32Array(l),m=(I,h)=>{const C=Math.round(I),w=Math.round(h);return C<0||w<0||C>=e||w>=A?!1:r[w*e+C]>0},s=(I,h)=>{const C=Math.round(I),w=Math.round(h);return C>=0&&w>=0&&C<e&&w<A},B=Math.ceil(4/o),E=Math.ceil(2.5*WA/o),u=2*WA*WA,n=(I,h,C,w,S,Q)=>{const k=Math.ceil(15/o/.5);for(let G=0;G<=k;G++){const g=G*.5,v=I+C*g,b=h+w*g;if(!s(v,b)||!m(v,b))return;const F=Math.round(b)*e+Math.round(v),x=Math.hypot(a[F],i[F]);if(x>0&&(a[F]*S+i[F]*Q)/x<Gn)return;const T=1-g*o/15,N=Math.round(v),P=Math.round(b);for(let O=-E;O<=E;O++){const W=P+O;if(!(W<0||W>=A))for(let q=-E;q<=E;q++){const K=N+q;if(K<0||K>=e)continue;const V=(K-v)*o,z=(W-b)*o,$=T*Math.exp(-(V*V+z*z)/u),f=W*e+K;$>p[f]&&(p[f]=$)}}}};for(let I=0;I<A;I++)for(let h=0;h<e;h++){const C=I*e+h,w=r[C];if(w<=0)continue;const S=Math.hypot(a[C],i[C]);if(S<Ln)continue;const Q=a[C]/S,D=i[C]/S;for(let F=1;F<=B;F++){const x=h+Q*F,T=I+D*F;if(!s(x,T))break;if(!m(x,T)){c[C]=Math.max(0,1-(F-.5)*o/4);break}}if(S<Tn)continue;const k=S/Math.sqrt(Pn*Math.max(w,.03));if(k<Un||m(h-Q,I-D)||!s(h-Q,I-D))continue;const G=m(h-Q-D,I-D+Q),g=m(h-Q+D,I-D-Q);if(!G&&!g)continue;y[C]=1;const v=1/k,b=Math.sqrt(1-v*v);n(h,I,b*Q-v*D,b*D+v*Q,Q,D),n(h,I,b*Q+v*D,b*D-v*Q,Q,D)}const d=new Uint16Array(l*4);for(let I=0;I<A;I++)for(let h=0;h<e;h++){const C=I*e+h;if(r[C]<=0)continue;let w=0,S=0,Q=0;for(let D=-1;D<=1;D++){const k=I+D;if(!(k<0||k>=A))for(let G=-1;G<=1;G++){const g=h+G;if(g<0||g>=e)continue;const v=k*e+g;r[v]<=0||(w+=c[v],S=Math.max(S,y[v]),Q++)}}d[C*4]=qA(w/Q),d[C*4+1]=qA(p[C]),d[C*4+2]=qA(S),d[C*4+3]=0}return d}})))()}var io,Rt,et,Ng,Pt,hA,ra,Yo,Nn,zA,Hn,On,Wn,dA,$t,qn,zn,Yn,Jn,Kn,aa;function go(){return(go=oe((()=>{Lt(),io=1024,Rt=io,et=1/16,Ng=Rt*et,Pt=32,hA=1.2,ra=hA,Yo=Math.min(.49,(hA/Pt/et)**2),Nn=4,zA=.9914,Hn=.8*(1.9914-4*Yo)/8,On=.9947,Wn=5e-4,dA=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,$t=32,qn=512,zn=`
  precision highp float;
  uniform sampler2D uState;
  // per drop: centre u, v, radius (uv), strength (metres, may be negative)
  uniform vec4 uDrops[${$t}];
  uniform int uDropCount;
  varying vec2 vUv;
  void main() {
    vec4 state = texture2D(uState, vUv);
    for (int i = 0; i < ${$t}; i++) {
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
`,Yn=`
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
`,Jn=`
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
`,Kn=`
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
`,aa=(t={})=>{const e=()=>new oo(Rt,Rt,{type:mt,format:Ke,minFilter:At,magFilter:At,wrapS:_t,wrapT:_t,depthBuffer:!1,stencilBuffer:!1});let A=e(),o=e(),r=t.motion?e():null,a=t.motion?e():null,i=!1;const l=new Ur(-1,1,1,-1,0,1),c=new eo(new as(2,2));c.frustumCulled=!1;const p=new ns;p.add(c);const y=new Le(1/Rt,1/Rt),m=new vt({vertexShader:dA,fragmentShader:zn,uniforms:{uState:{value:null},uDrops:{value:Array.from({length:$t},()=>new yA)},uDropCount:{value:0}},depthTest:!1,depthWrite:!1}),s=new vt({vertexShader:dA,fragmentShader:Yn,uniforms:{uState:{value:null},uTexel:{value:y},uCourant2:{value:Yo},uKept:{value:zA},uViscous:{value:0},uObstacle:{value:new Le},uObstacleRadius:{value:0},uHasCurrent:{value:0},uCurrent:{value:null},uCurrentOrigin:{value:new Le},uCurrentSize:{value:new Le(1,1)},uFieldOrigin:{value:new Le},uFieldMeters:{value:64},uStepSeconds:{value:1/Pt},uWake:{value:.004}},depthTest:!1,depthWrite:!1}),B=new vt({vertexShader:dA,fragmentShader:Jn,uniforms:{uState:{value:null},uOffset:{value:new Le}},depthTest:!1,depthWrite:!1}),E=new vt({vertexShader:dA,fragmentShader:Kn,uniforms:{uState:{value:null},uMotion:{value:null},uTexel:{value:y},uKept:{value:zA},uShiftKept:{value:On},uDrive:{value:hA*hA/Pt/et},uStepSeconds:{value:1/Pt},uObstacle:s.uniforms.uObstacle,uObstacleRadius:s.uniforms.uObstacleRadius,uHasCurrent:s.uniforms.uHasCurrent,uCurrent:s.uniforms.uCurrent,uCurrentOrigin:s.uniforms.uCurrentOrigin,uCurrentSize:s.uniforms.uCurrentSize,uFieldOrigin:s.uniforms.uFieldOrigin,uFieldMeters:s.uniforms.uFieldMeters},depthTest:!1,depthWrite:!1}),u=new Xl({color:0}),n=new Le(-32,-32),d=new Le(0,0),I=[];let h=null,C=0,w=1/0,S=!1;const Q=(g,v)=>({u:(g-n.x)/64,v:(v-n.y)/64}),D=(g,v,b)=>{if(c.material=v,g.setRenderTarget(o),g.render(p,l),b){const F=A;A=o,o=F}},k=(g,v)=>{if(!r||!a)return;c.material=v,g.setRenderTarget(a),g.render(p,l);const b=r;r=a,a=b},G=(g,v,b=.3)=>{const F=b*64,x=(1-b)*64,T=n.x+d.x*et,N=n.y+d.y*et,P=g-T,O=v-N;if(S&&P>=F&&P<=x&&O>=F&&O<=x)return;const W=Math.round((g-64/2)/et)*et,q=Math.round((v-64/2)/et)*et;if(!S){n.set(W,q),S=!0;return}d.set(Math.round((W-n.x)/et),Math.round((q-n.y)/et))};return{texture:()=>A.texture,motionTexture:()=>r?.texture??null,origin:n,sizeMeters:64,drop:(g,v,b,F)=>{S||G(g,v),!(I.length>=qn)&&(I.push({x:g,z:v,r:b,s:F}),w=0)},follow:G,setViscosity:g=>{s.uniforms.uViscous.value=Math.min(1,Math.max(0,g))*Hn},setObstacle:(g,v,b)=>{h={x:g,z:v,r:b}},clearObstacle:()=>{h=null},setCurrent:g=>{const v=s.uniforms;if(!g){v.uHasCurrent.value=0,v.uCurrent.value=null;return}v.uHasCurrent.value=1,v.uCurrent.value=g.texture,v.uCurrentOrigin.value.copy(g.origin),v.uCurrentSize.value.copy(g.sizeMeters)},setObstacleWake:g=>{s.uniforms.uWake.value=Math.max(0,g)},advance:(g,v)=>{const b=g.getContext(),F=b.getParameter(b.FRAMEBUFFER_BINDING),x=b.getParameter(b.VIEWPORT),T=g.getRenderTarget();if(g.resetState(),!i){c.material=u,g.setRenderTarget(A),g.render(p,l),g.setRenderTarget(o),g.render(p,l);for(const P of[r,a])P&&(g.setRenderTarget(P),g.render(p,l));i=!0}(d.x!==0||d.y!==0)&&(B.uniforms.uState.value=A.texture,B.uniforms.uOffset.value.set(d.x/Rt,d.y/Rt),D(g,B,!0),r&&(B.uniforms.uState.value=r.texture,k(g,B)),n.x+=d.x*et,n.y+=d.y*et,d.set(0,0));const N=m.uniforms.uDrops.value;for(let P=0;P<I.length;P+=$t){const O=I.slice(P,P+$t);O.forEach((W,q)=>{const{u:K,v:V}=Q(W.x,W.z);N[q].set(K,V,W.r/64,W.s)}),m.uniforms.uDropCount.value=O.length,m.uniforms.uState.value=A.texture,D(g,m,!0)}if(I.length=0,h){const{u:P,v:O}=Q(h.x,h.z);s.uniforms.uObstacle.value.set(P,O),s.uniforms.uObstacleRadius.value=h.r/64}else s.uniforms.uObstacleRadius.value=0;for(C=Math.min(Nn,C+v*Pt),s.uniforms.uFieldOrigin.value.copy(n);C>=1;)s.uniforms.uState.value=A.texture,D(g,s,!0),r&&(E.uniforms.uState.value=A.texture,E.uniforms.uMotion.value=r.texture,k(g,E)),C-=1;w+=v,g.setRenderTarget(T),g.resetState(),b.bindFramebuffer(b.FRAMEBUFFER,F),b.viewport(x[0],x[1],x[2],x[3])},isActive:()=>w<Math.log(Wn/.1)/Math.log(zA)/Pt,dispose:()=>{A.dispose(),o.dispose(),r?.dispose(),a?.dispose(),E.dispose(),c.geometry.dispose(),m.dispose(),s.dispose(),B.dispose(),u.dispose()}}}})))()}var YA,Hg,Jo,Ko,IA,Vo,vr,Vn,mA,ol,rl,al,nl,il,sl;function ll(){return(ll=oe((()=>{go(),YA=`
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
`,Hg=256,Jo=`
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
`,Ko=`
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
`,IA=`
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
`,Vo=`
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
    float scale = uRippleGain * uRingPull * sqrt(9.81 / h) / ${ra.toFixed(3)};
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
`,vr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Vn=.25,mA=`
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
`,ol=`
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

  ${YA}
  ${mA}
  ${IA}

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
`,rl=`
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
  ${mA}
  void main() {
    vec3 p = position;
    // waves under about three metres would alias on the one-metre grid
    float lift = surfaceWave(p.xz, 2.5).x;
    p.y = (p.y + lift) * uHeightScale + uLift;
    vPos = p;
    vDepth = aDepth;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,al=`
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
  ${IA}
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

  ${mA}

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
`,nl=`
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

  ${YA}
  ${Jo}
  ${Ko}
  ${IA}
  ${Vo}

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
`,il=`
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
  ${mA}
  ${YA}
  ${Jo}
  ${Ko}
  ${IA}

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
    bool wakes = uParticleRipples > 0.0 && wakeHash < ${Vn} && !isBubble && !isOil;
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
`,sl=`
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
  ${Vo}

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
`})))()}var qt,DA,aA,Ye,gl,ul,uo;function co(){return(co=oe((()=>{qt={flowSpeed:{group:"flow",label:"flow speed ×",value:1.8,min:.5,max:6,step:.1,water:"uFlowSpeed",sim:"uFlowSpeed"},cycle:{group:"flow",label:"flow-map cycle s",value:.9,min:.3,max:3,step:.05,water:"uCycle"},smear:{group:"flow",label:"streak length m",value:1.1,min:0,max:3,step:.05,water:"uSmear"},roughness:{group:"flow",label:"roughness",value:1.5,min:.2,max:4,step:.05,water:"uRoughness"},turbulence:{group:"flow",label:"churn m",value:.9,min:0,max:3,step:.05,water:"uTurbulence"},waveHeight:{group:"waves",label:"height",value:1.35,min:0,max:3,step:.05,water:"uWaveHeight"},waveLength:{group:"waves",label:"length m",value:4.5,min:1.5,max:15,step:.1,water:"uWaveLength"},waveTempo:{group:"waves",label:"tempo ×",value:1,min:0,max:4,step:.05,water:"uWaveTempo"},directional:{group:"waves",label:"follow flow",value:.5,min:0,max:1,step:.05,water:"uDirectional"},flowCell:{group:"waves",label:"flow cell m",value:3,min:1,max:8,step:.25,water:"uFlowCell"},coarseSpeed:{group:"waves",label:"coarse speed ×",value:.25,min:0,max:1,step:.05,water:"uCoarseSpeed"},fineSpeed:{group:"waves",label:"fine speed ×",value:1,min:.2,max:3,step:.05,water:"uFineSpeed"},tilingBySpeed:{group:"waves",label:"denser with speed",value:.12,min:0,max:.5,step:.01,water:"uTilingBySpeed"},rippleBySpeed:{group:"waves",label:"stronger with speed",value:1,min:0,max:3,step:.05,water:"uRippleBySpeed"},standingHeight:{group:"surface",label:"standing waves m",value:.3,min:0,max:1.5,step:.01,water:"uStandingHeight"},standingLength:{group:"surface",label:"standing length ×",value:1,min:.3,max:3,step:.05,water:"uStandingLength"},surgeHeight:{group:"surface",label:"surges m",value:.08,min:0,max:.6,step:.01,water:"uSurgeHeight"},surgeLength:{group:"surface",label:"surge length m",value:2,min:2,max:25,step:.5,water:"uSurgeLength"},gaugeWake:{group:"waves",label:"gauge bow wave",value:2.5,min:0,max:3,step:.1},gaugeRipples:{group:"waves",label:"gauge ripples",value:2,min:0,max:4,step:.1,water:"uGaugeRipples"},bow:{group:"obstacles",label:"bow wave ×",value:1,min:0,max:3,step:.05,water:"uBow"},bowFoam:{group:"obstacles",label:"bow foam",value:.8,min:0,max:2,step:.05,sim:"uBowFoam"},wake:{group:"obstacles",label:"wake waves ×",value:1,min:0,max:3,step:.05,water:"uWake"},wakeFoam:{group:"obstacles",label:"wake foam",value:1,min:0,max:2,step:.05,sim:"uWakeFoam"},opacityShallow:{group:"body",label:"opacity shallow",value:.62,min:0,max:1,step:.01,water:"uOpacityShallow"},murk:{group:"body",label:"murk per m",value:4,min:.5,max:15,step:.1,water:"uMurk"},whitewater:{group:"foam",label:"whitewater",value:.7,min:0,max:1.5,step:.05,water:"uWhitewater"},foamRate:{group:"foam",label:"foam emitters ×",value:.5,min:0,max:4,step:.1,sim:"uFoamRate"},foamAmount:{group:"foam",label:"foam visibility ×",value:.3,min:0,max:3,step:.05,water:"uFoamAmount"},glint:{group:"light",label:"glints ×",value:.4,min:0,max:3,step:.05,water:"uGlint"},sediment:{group:"foam",label:"sediment streaks",value:.35,min:0,max:1,step:.05,water:"uSediment"},particleAmount:{group:"particles",label:"amount",value:.5,min:0,max:1,step:.05},particleSize:{group:"particles",label:"size m",value:.12,min:.03,max:.5,step:.01,water:"uParticleSize"},particleSpeed:{group:"particles",label:"speed ×",value:1,min:0,max:3,step:.05,water:"uParticleSpeed"},particleStreak:{group:"particles",label:"streak s",value:.08,min:0,max:.4,step:.01,water:"uParticleStreak"},particleFoamBias:{group:"particles",label:"in foam lines",value:.8,min:0,max:1,step:.05,water:"uParticleFoamBias"},particleRipples:{group:"particles",label:"ripples",value:.7,min:0,max:2,step:.05,water:"uParticleRipples"},particleRippleLength:{group:"particles",label:"ripple length m",value:1.2,min:.3,max:4,step:.1,water:"uParticleRippleLength"},particleDebris:{group:"particles",label:"debris share",value:.33,min:0,max:1,step:.05,water:"uParticleDebris"},particleLeaves:{group:"particles",label:"leaves share",value:.08,min:0,max:1,step:.01,water:"uParticleLeaves"},particleBubbles:{group:"particles",label:"air bubbles share",value:.15,min:0,max:1,step:.01,water:"uParticleBubbles"},particleOil:{group:"particles",label:"oil sheen share",value:.03,min:0,max:1,step:.01,water:"uParticleOil"},ringPull:{group:"particles",label:"pull by gauge rings",value:4,min:0,max:10,step:.1,water:"uRingPull"},particleBrightness:{group:"particles",label:"opacity",value:.8,min:0,max:1.5,step:.05,water:"uParticleBrightness"},sunStrength:{group:"light",label:"sun strength",value:1,min:0,max:2,step:.05,water:"uSunStrength"},cloudCover:{group:"light",label:"cloud cover",value:.5,min:0,max:1,step:.05,water:"uCloud"},sunAzimuth:{group:"light",label:"sun azimuth °",value:6,min:-180,max:360,step:1},sunElevation:{group:"light",label:"sun elevation °",value:30,min:2,max:90,step:1}},DA={shallow:{label:"shallow",value:"#786b4f",water:"uShallow"},deep:{label:"deep",value:"#333629",water:"uDeep"},skyHorizon:{label:"sky horizon",value:"#d1d9e0",water:"uSkyHorizon"},skyZenith:{label:"sky zenith",value:"#738cb3",water:"uSkyZenith"},sunColor:{label:"sun",value:"#d9d4c7",water:"uSunColor"}},aA={crossWaves:{group:"surface",value:!1,water:"uCrossWaves"},carObstacles:{group:"obstacles",value:!0,water:"uCarObstacles"},obstacleWaves:{group:"obstacles",value:!1,water:"uObstacleWaves",sim:"uObstacleWaves"},bubblesInFoam:{group:"particles",value:!1,water:"uBubblesInFoam"}},Ye=(t,e,A)=>"#"+[t,e,A].map(o=>Math.round(o*255).toString(16).padStart(2,"0")).join(""),gl={Himmel:{skyZenith:Ye(.32,.5,.78),skyHorizon:Ye(.8,.86,.93),sunColor:Ye(1,.97,.9),cloudCover:0},Bewölkt:{skyZenith:Ye(.45,.55,.7),skyHorizon:Ye(.82,.85,.88),sunColor:Ye(.85,.83,.78),cloudCover:.5},Bedeckt:{skyZenith:Ye(.58,.61,.66),skyHorizon:Ye(.8,.82,.84),sunColor:Ye(.5,.5,.48),cloudCover:.9},Morgen:{skyZenith:Ye(.36,.45,.66),skyHorizon:Ye(.95,.8,.72),sunColor:Ye(1,.85,.7),cloudCover:.1},Abend:{skyZenith:Ye(.22,.25,.45),skyHorizon:Ye(1,.6,.36),sunColor:Ye(1,.65,.35),cloudCover:.15}},ul={water:0,foam:1,sediment:2,speed:3,"surface waves":4,"obstacles (red bow, green wake)":5,"cars (red outline, green soft edge)":6},uo=()=>{const t={debugView:0,sunFollowsView:!0};for(const[e,A]of Object.entries(qt))t[e]=A.value;for(const[e,A]of Object.entries(DA))t[e]=A.value;for(const[e,A]of Object.entries(aA))t[e]=A.value;return t}})))()}var Xo,Xn,jn,$n,Zn,ei,ti,Ai,oi,ri,ai,ni,ii,si,li,jo,gi,ui,ci,fi,hi,di,CA,JA,cl;function fl(){return(fl=oe((()=>{Lt(),Xo=ts(),Ks(),Xs(),el(),Al(),go(),ll(),co(),Xn=.095,jn=.05,$n=2,Zn=t=>{const{depth:e,vx:A,vz:o}=t;let r=0;for(let i=0;i<e.length;i++){const l=e[i];l>.02&&(r+=l*Math.hypot(A[i],o[i]))}const a=r/e.length;return Math.min($n,Math.max(jn,a/Xn))},ei=.2,ti=.35,Ai=.7,oi=.12,ri=.5,ai=8,ni=12,ii=(t,e)=>{const A=parseInt(e.replace("#","").slice(0,6),16);Number.isNaN(A)||t.setRGB((A>>16&255)/255,(A>>8&255)/255,(A&255)/255)},si=t=>t>=18.5?640:800,li=2,jo=2048,gi=1500,ui=.04,ci=3*Math.PI/180,fi=8*Math.PI/180,hi=55*Math.PI/180,di=0,CA=Tr.toHalfFloat,JA=Math.PI/180,cl=t=>{const{map:e,service:A,scenario:o,uvCorrection:r,onLoadingChange:a,onError:i}=t,{acquireSharedThreeScene:l,getMapPlaneHeight:c,hasStandaloneTerrain:p}=t.engine,y=t.minZoom??16,m=`envirometrics-runoff-water-${String(++di)}`,s=e.getCenter(),B=Xo.MercatorCoordinate.fromLngLat(s,0),E=B.meterInMercatorCoordinateUnits();let u=!1,n=null,d=null,I=0,h=null,C=performance.now(),w=0,S=0,Q=!1;const D=Qr(256),k=Qr(256,{anisotropy:.35,seed:7654321}),G=new Wt(new Uint8Array(4),1,1,Ke);G.needsUpdate=!0;const g={uField:{value:null},uSim:{value:null},uNoise:{value:D},uNoiseDir:{value:k},uOrigin:{value:new Le},uSize:{value:new Le(1,1)},uTime:{value:0},uEye:{value:new vA},uSun:{value:new vA(0,1,0)},uHeightScale:{value:1},uLift:{value:ui},uOpacity:{value:1},uDebug:{value:0},uShallow:{value:new Nt(.47,.42,.31)},uDeep:{value:new Nt(.2,.21,.16)},uSkyHorizon:{value:new Nt(.83,.87,.9)},uSkyZenith:{value:new Nt(.42,.56,.74)},uFlowSpeed:{value:1},uCycle:{value:1},uSmear:{value:0},uRoughness:{value:1},uTurbulence:{value:0},uWhitewater:{value:0},uFoamAmount:{value:1},uGlint:{value:1},uSediment:{value:0},uSunStrength:{value:1},uSunColor:{value:new Nt(1,.96,.88)},uWaveHeight:{value:1},uWaveLength:{value:4.5},uWaveTempo:{value:1},uStandingHeight:{value:0},uStandingLength:{value:1},uSurgeHeight:{value:0},uSurgeLength:{value:7},uCloud:{value:0},uOpacityShallow:{value:.62},uMurk:{value:4},uDirectional:{value:1},uFlowCell:{value:3},uCoarseSpeed:{value:.25},uFineSpeed:{value:1},uTilingBySpeed:{value:.12},uRippleBySpeed:{value:1},uCrossWaves:{value:0},uObstacleWaves:{value:0},uBubblesInFoam:{value:0},uCarObstacles:{value:1},uCars:{value:G},uObstacle:{value:null},uBow:{value:1},uWake:{value:1},uRipple:{value:null},uRippleMotion:{value:null},uRippleOrigin:{value:new Le},uRippleSize:{value:64},uRippleTexel:{value:64/io},uRippleGain:{value:0},uGaugeRipples:{value:2},uRingPull:{value:4},uParticleSize:{value:.12},uParticleSpeed:{value:1},uParticleStreak:{value:.08},uParticleBrightness:{value:.8},uParticleFoamBias:{value:.8},uParticleRipples:{value:.7},uParticleRippleLength:{value:1.2},uParticleDebris:{value:.33},uParticleLeaves:{value:.08},uParticleBubbles:{value:.15},uParticleOil:{value:.03}},v=new vt({uniforms:g,vertexShader:rl,fragmentShader:al,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),b=new ug,F=new eo(b,v);F.frustumCulled=!1,F.visible=!1;const x=new Cg;x.name=m,x.add(F);const T={uState:{value:null},uField:g.uField,uSim:g.uSim,uFieldTexel:{value:new Le(1,1)},uCell:{value:1},uParticleFoamBias:g.uParticleFoamBias,uOrigin:g.uOrigin,uSize:g.uSize,uPole:{value:new vA},uBubblesInFoam:g.uBubblesInFoam,uCarObstacles:g.uCarObstacles,uCars:g.uCars,uRipple:g.uRipple,uRippleMotion:g.uRippleMotion,uRippleOrigin:g.uRippleOrigin,uRippleSize:g.uRippleSize,uRippleTexel:g.uRippleTexel,uRippleGain:g.uRippleGain,uRingPull:g.uRingPull,uUvPerMeter:{value:new Le(1,1)},uDt:{value:0},uTime:{value:0},uFlowSpeed:g.uFlowSpeed,uParticleSpeed:g.uParticleSpeed,uParticleDebris:g.uParticleDebris,uParticleLeaves:g.uParticleLeaves,uParticleBubbles:g.uParticleBubbles,uParticleOil:g.uParticleOil},N=new vt({uniforms:T,vertexShader:vr,fragmentShader:nl,depthTest:!1,depthWrite:!1}),P=()=>new oo(256,256,{type:Ot,format:Ke,minFilter:Ct,magFilter:Ct,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),O=[P(),P()];let W=0,q=!0;const K={uState:{value:null},uField:g.uField,uLevel:{value:null},uLevelRes:{value:new Le(1,1)},uOrigin:g.uOrigin,uSize:g.uSize,uTime:g.uTime,uFlowSpeed:g.uFlowSpeed,uCycle:g.uCycle,uHeightScale:g.uHeightScale,uLift:g.uLift,uEye:g.uEye,uStandingHeight:g.uStandingHeight,uStandingLength:g.uStandingLength,uSurgeHeight:g.uSurgeHeight,uSurgeLength:g.uSurgeLength,uPole:T.uPole,uCarObstacles:g.uCarObstacles,uCars:g.uCars,uRipple:g.uRipple,uRippleMotion:g.uRippleMotion,uRippleOrigin:g.uRippleOrigin,uRippleSize:g.uRippleSize,uRippleTexel:g.uRippleTexel,uRippleGain:g.uRippleGain,uRingPull:g.uRingPull,uSim:g.uSim,uFoamAmount:g.uFoamAmount,uCrossWaves:g.uCrossWaves,uObstacleWaves:g.uObstacleWaves,uObstacle:g.uObstacle,uBow:g.uBow,uWake:g.uWake,uParticleSize:g.uParticleSize,uParticleSpeed:g.uParticleSpeed,uParticleStreak:g.uParticleStreak,uParticleBrightness:g.uParticleBrightness,uViewport:{value:new Le(1,1)},uParticleRipples:g.uParticleRipples,uParticleRippleLength:g.uParticleRippleLength,uParticleDebris:g.uParticleDebris,uParticleLeaves:g.uParticleLeaves,uParticleBubbles:g.uParticleBubbles,uParticleOil:g.uParticleOil,uSkyHorizon:g.uSkyHorizon,uDeep:g.uDeep,uSunColor:g.uSunColor,uCloud:g.uCloud},V=new vt({uniforms:K,vertexShader:il,fragmentShader:sl,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),z=new eg;z.setAttribute("position",new iA(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),z.setIndex([0,1,2,2,1,3]);const $=new Float32Array(256*256*2);for(let _=0;_<256;_++)for(let L=0;L<256;L++){const H=(_*256+L)*2;$[H]=(L+.5)/256,$[H+1]=(_+.5)/256}z.setAttribute("aRef",new sg($,2)),z.instanceCount=0;const f=new eo(z,V);f.frustumCulled=!1,f.visible=!1,f.renderOrder=1,x.add(f);let Z=0,R=1;const J=()=>{const _=Math.min(1,Z*R);z.instanceCount=Math.round(_*256*256)},ee=_=>{Z=Math.min(1,Math.max(0,_)),J()},te={uPrev:{value:null},uField:{value:null},uFieldTexel:{value:new Le(1,1)},uUvPerMeter:{value:new Le(1,1)},uCell:{value:1},uSimRes:{value:new Le(1,1)},uDt:{value:0},uTime:{value:0},uFlowSpeed:{value:1},uFoamRate:{value:1},uObstacle:g.uObstacle,uObstacleWaves:g.uObstacleWaves,uCars:g.uCars,uCarObstacles:g.uCarObstacles,uBowFoam:{value:.8},uWakeFoam:{value:1},uWhitewater:g.uWhitewater,uOrigin:g.uOrigin,uSize:g.uSize,uCycle:g.uCycle,uStandingHeight:g.uStandingHeight,uStandingLength:g.uStandingLength,uSurgeHeight:g.uSurgeHeight,uSurgeLength:g.uSurgeLength,uCrossWaves:g.uCrossWaves,uBow:g.uBow,uWake:g.uWake},ge=new vt({uniforms:te,vertexShader:vr,fragmentShader:ol,depthTest:!1,depthWrite:!1}),de=(_,L)=>L?_[L]:void 0,fe=aa({motion:!0});let he=null,ue=0;const ke=new Le(1,1),ot=(_,L)=>{const H=Xo.MercatorCoordinate.fromLngLat({lng:_,lat:L},0);return{x:(H.x-B.x)/E,z:(H.y-B.y)/E}},Ve=_=>{if(u)return;if(!_){he&&(ue=ni),he=null,fe.clearObstacle(),T.uPole.value.set(0,0,0);return}const L=ot(_[0],_[1]),H=!he||Math.hypot(L.x-he.x,L.z-he.z)>ri;he=L,fe.setObstacle(L.x,L.z,ei),T.uPole.value.set(L.x,L.z,ti),H&&(fe.follow(L.x,L.z,.25),fe.drop(L.x,L.z,Ai,oi),e.triggerRepaint())},rt=(_,L)=>{if(!he&&ue<=0){g.uRippleGain.value=0;return}he||(ue-=L),he&&fe.follow(he.x,he.z,.25);const H=g.uField.value;H?(ke.copy(g.uSize.value),fe.setCurrent({texture:H,origin:g.uOrigin.value,sizeMeters:ke})):fe.setCurrent(null),fe.advance(_,L),g.uRipple.value=fe.texture(),g.uRippleMotion.value=fe.motionTexture(),g.uRippleOrigin.value.copy(fe.origin),g.uRippleGain.value=ai*g.uGaugeRipples.value},Ue={followsView:!0,azimuthDeg:6,elevationDeg:30},lt=(_,L)=>{if(_==="debugView")g.uDebug.value=Number(L);else if(_==="sunFollowsView")Ue.followsView=!!L;else if(_==="sunAzimuth")Ue.azimuthDeg=Number(L);else if(_==="sunElevation")Ue.elevationDeg=Number(L);else if(_==="particleAmount")ee(Number(L));else if(_==="gaugeWake")fe.setObstacleWake(.004*Number(L));else if(_ in aA){const H=aA[_],j=de(g,H.water);j&&(j.value=L?1:0),_==="carObstacles"&&(Q=!0)}else if(_ in DA){const H=DA[_],j=de(g,H.water);j?.value instanceof Nt&&ii(j.value,String(L))}else if(_ in qt){const H=qt[_],j=de(g,H.water),ne=de(te,H.sim);j&&(j.value=Number(L)),ne&&(ne.value=Number(L))}e.triggerRepaint()},gt={...uo(),...t.params};for(const _ of Object.keys(gt))lt(_,gt[_]);const tt=new ns,Ze=new eo(new as(2,2),ge);Ze.frustumCulled=!1,tt.add(Ze);const ut=new Ur(-1,1,1,-1,0,1);let X=null,Ie=0,U=!1;const ie=(_,L)=>{X?.forEach(j=>j.dispose());const H=()=>new oo(_,L,{type:mt,format:Ke,minFilter:At,magFilter:At,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});X=[H(),H()],Ie=0,U=!0,te.uSimRes.value.set(_,L)};let re=null,ce=null;const se=_=>{const{cols:L,rows:H,depth:j,level:ne}=_,me=new Float32Array(L*H);for(let _e=0;_e<H;_e++)for(let xe=0;xe<L;xe++){const Ae=_e*L+xe;if(j[Ae]>0){me[Ae]=ne[Ae];continue}let Se=0,Oe=0;for(let $e=-1;$e<=1;$e++){const ht=_e+$e;if(!(ht<0||ht>=H))for(let st=-1;st<=1;st++){const Fe=xe+st;if(Fe<0||Fe>=L)continue;const We=ht*L+Fe;j[We]<=0||(Se+=ne[We],Oe++)}}me[Ae]=Oe?Se/Oe:ne[Ae]}const Ee=new Wt(me,L,H,eA,Ot);return Ee.minFilter=Ct,Ee.magFilter=Ct,Ee.wrapS=_t,Ee.wrapT=_t,Ee.flipY=!1,Ee.generateMipmaps=!1,Ee.needsUpdate=!0,Ee},Re=(_,L,H)=>{const j=new Wt(_,L,H,Ke,mt);return j.minFilter=At,j.magFilter=At,j.wrapS=_t,j.wrapT=_t,j.flipY=!1,j.generateMipmaps=!1,j.needsUpdate=!0,j},be=Vs();let pe=null,He=null,Xe="",je=!0,Ge=0;const it=_=>{if(g.uCarObstacles.value<.5||!n)return;const L=(Me.layer.getRuntimes?.()??[]).filter(me=>!me.renderAsOverlay&&me.providesTerrain===!0),H=L.map(me=>`${me.id}:${String(me.mapStyleProjectionVersion?.()??0)}`).join("|");if(He===n&&H===Xe&&!je)return;const j=performance.now();if(He===n&&j-Ge<gi)return;Ge=j,je=!1,Xe=H;const ne=be.render(_,L.map(me=>me.root),F,n,g.uHeightScale.value);ne&&(pe?.texture.dispose(),pe=ne,He=n,g.uCars.value=ne.texture,Q=!0,console.debug("[RUNOFF WATER] cars",{cells:ne.count,meshes:L.length}))};let Te=null,ct=null;const ft=()=>{if(g.uObstacleWaves.value<.5||!n||ct===n&&!Q)return;ct=n,Q=!1;const _=pe&&He===n&&g.uCarObstacles.value>.5?{...n,depth:pe.depth}:n;Te?.dispose(),Te=Re(tl(_),n.cols,n.rows),g.uObstacle.value=Te},bt=_=>{n=_;const{cols:L,rows:H,cell:j}=_,ne=L*H,me=new Uint16Array(ne*4);for(let Ae=0;Ae<ne;Ae++){const Se=_.depth[Ae]>0;me[Ae*4]=CA(Se?_.vx[Ae]:0),me[Ae*4+1]=CA(Se?_.vz[Ae]:0),me[Ae*4+2]=CA(_.depth[Ae]),me[Ae*4+3]=CA(Se?1:0)}re?.dispose(),re=Re(me,L,H);const Ee=L*j,_e=H*j;g.uField.value=re,g.uOrigin.value.set(_.x0,_.z0),g.uSize.value.set(Ee,_e),te.uField.value=re,te.uFieldTexel.value.set(1/L,1/H),te.uUvPerMeter.value.set(1/Ee,1/_e),te.uCell.value=j,ce?.dispose(),ce=se(_),K.uLevel.value=ce,K.uLevelRes.value.set(L,H),T.uUvPerMeter.value.set(1/Ee,1/_e),T.uFieldTexel.value.set(1/L,1/H),T.uCell.value=j,q=!0;const xe=Math.min(li,jo/L,jo/H);ie(Math.round(L*xe),Math.round(H*xe)),Et(_),R=Zn(_),J(),F.visible=!0,f.visible=!0,e.triggerRepaint()},Et=_=>{const{cols:L,rows:H,cell:j,x0:ne,z0:me,depth:Ee,level:_e}=_,xe=L*H,Ae=new Int32Array(xe).fill(-1),Se=new Uint8Array(xe);for(let Fe=0;Fe<H;Fe++)for(let We=0;We<L;We++)if(!(Ee[Fe*L+We]<=0))for(let Pe=-1;Pe<=1;Pe++){const at=Fe+Pe;if(!(at<0||at>=H))for(let dt=-1;dt<=1;dt++){const It=We+dt;It<0||It>=L||(Se[at*L+It]=1)}}let Oe=0;for(let Fe=0;Fe<xe;Fe++)Se[Fe]&&(Ae[Fe]=Oe++);const $e=new Float32Array(Oe*3),ht=new Float32Array(Oe);for(let Fe=0;Fe<H;Fe++)for(let We=0;We<L;We++){const Pe=Fe*L+We,at=Ae[Pe];if(at<0)continue;let dt=_e[Pe];if(Ee[Pe]<=0){let It=0,Jt=0;for(let fo=-1;fo<=1;fo++){const ho=Fe+fo;if(!(ho<0||ho>=H))for(let Io=-1;Io<=1;Io++){const mo=We+Io;if(mo<0||mo>=L)continue;const na=ho*L+mo;Ee[na]<=0||(It+=_e[na],Jt++)}}dt=Jt?It/Jt:_e[Pe]}$e[at*3]=ne+(We+.5)*j,$e[at*3+1]=dt,$e[at*3+2]=me+(Fe+.5)*j,ht[at]=Ee[Pe]}const st=[];for(let Fe=0;Fe<H-1;Fe++)for(let We=0;We<L-1;We++){const Pe=Fe*L+We,at=Ae[Pe],dt=Ae[Pe+1],It=Ae[Pe+L],Jt=Ae[Pe+L+1];at<0||dt<0||It<0||Jt<0||Ee[Pe]<=0&&Ee[Pe+1]<=0&&Ee[Pe+L]<=0&&Ee[Pe+L+1]<=0||st.push(at,It,dt,dt,It,Jt)}b.dispose(),b.setAttribute("position",new iA($e,3)),b.setAttribute("aDepth",new iA(ht,1)),b.setIndex(Oe>65535?new iA(new Uint32Array(st),1):new iA(new Uint16Array(st),1)),b.computeBoundingSphere()},St=()=>{if(u)return;const _=e.getZoom();if(_<y)return;const L=e.getCenter(),H=si(_);if(d){const[ne,me]=d,Ee=111320,_e=Ee*Math.cos(me*Math.PI/180),xe=(L.lng-ne)*_e,Ae=(L.lat-me)*Ee;if(Math.max(Math.abs(xe),Math.abs(Ae))<I*.25&&H===I)return}d=[L.lng,L.lat],I=H,h?.abort();const j=new AbortController;h=j,a?.(!0),Zs({service:A,scenario:o,lng:L.lng,lat:L.lat,sizeM:H,originMercX:B.x,originMercY:B.y,mercPerMeter:E,...r?{uvCorrection:r}:{},signal:j.signal}).then(ne=>{u||h!==j||(bt(ne),console.debug("[RUNOFF WATER] field",{cols:ne.cols,rows:ne.rows,cell:ne.cell,maxSpeed:ne.maxSpeed,wetShare:ne.wetShare}))}).catch(ne=>{j.signal.aborted||u||(d=null,i?.(ne))}).finally(()=>{h===j&&a?.(!1)})},Tt=()=>{const _=e.getTerrain(),L=!_&&p(e),H=_?_.exaggeration??1:L?1:0,j=L?c(e):0;g.uHeightScale.value=H,F.position.y!==-j&&(F.position.y=-j,F.updateMatrixWorld())},M=new Ir,Y=new yA,ae=new yA,le=_=>{if(!Ue.followsView){const Ae=Ue.azimuthDeg*JA,Se=Ue.elevationDeg*JA;g.uSun.value.set(Math.sin(Ae)*Math.cos(Se),Math.sin(Se),-Math.cos(Ae)*Math.cos(Se))}const L=_.renderCamera;if(F.updateMatrixWorld(),M.copy(L.projectionMatrix).multiply(L.matrixWorldInverse).multiply(F.matrixWorld).invert(),Y.set(0,0,1,0).applyMatrix4(M),Math.abs(Y.w)<1e-12)return;const H=g.uEye.value;H.set(Y.x/Y.w,Y.y/Y.w,Y.z/Y.w),ae.set(0,0,0,1).applyMatrix4(M);const j=ae.x/ae.w-H.x,ne=ae.y/ae.w-H.y,me=ae.z/ae.w-H.z;if(!Ue.followsView)return;const Ee=Math.atan2(me,j)+Ue.azimuthDeg*JA,_e=Math.atan2(-ne,Math.hypot(j,me)),xe=Math.min(hi,Math.max(fi,_e-ci));g.uSun.value.set(Math.cos(Ee)*Math.cos(xe),Math.sin(xe),Math.sin(Ee)*Math.cos(xe)).normalize()},Be=new yA,Qe=(_,L)=>{if(!X)return;const H=_.getContext(),j=H.getParameter(H.VIEWPORT),ne=_.getRenderTarget(),me=_.autoClear;if(_.autoClear=!1,U){for(const Se of X)_.setRenderTarget(Se),_.setClearColor(0,0),_.clear(!0,!1,!1);U=!1}const Ee=X[Ie],_e=X[1-Ie];if(te.uPrev.value=Ee.texture,te.uDt.value=L,te.uTime.value=w,_.setRenderTarget(_e),_.render(tt,ut),Ie=1-Ie,q){for(const Se of O)_.setRenderTarget(Se),_.setClearColor(0,0),_.clear(!0,!1,!1);q=!1}const xe=O[W],Ae=O[1-W];T.uState.value=xe.texture,T.uDt.value=L,T.uTime.value=w,Ze.material=N,_.setRenderTarget(Ae),_.render(tt,ut),Ze.material=ge,W=1-W,K.uState.value=Ae.texture,_.setRenderTarget(ne),_.state.viewport(Be.set(j[0],j[1],j[2],j[3])),_.autoClear=me,g.uSim.value=_e.texture},ve={id:m,originLngLat:[s.lng,s.lat],root:x,providesTerrain:!1,receivesMapStyleTexture:!1,renderAsOverlay:!0,update:()=>{},renderOverlay:(_,L)=>{if(!F.visible||!n||e.getZoom()<y)return;const H=performance.now(),j=Math.min(.05,Math.max(0,(H-C)/1e3));C=H,w+=j,g.uTime.value=w,Tt(),le(L);const ne=_.getContext();K.uViewport.value.set(ne.drawingBufferWidth,ne.drawingBufferHeight),it(_),ft(),j>0&&(rt(_,j),Qe(_,j)),_.render(x,L.renderCamera)},dispose:()=>{}},Me=l(e);Me.layer.addRuntime(ve);const we=()=>{je=!0,St()};e.on("moveend",we),St();const De=()=>{u||(F.visible&&e.getZoom()>=y&&e.triggerRepaint(),S=requestAnimationFrame(De))};return S=requestAnimationFrame(De),{setParam:lt,setPole:Ve,destroy:()=>{u=!0,cancelAnimationFrame(S),h?.abort(),e.off("moveend",we),Me.layer.removeRuntime(m),Me.release(),b.dispose(),v.dispose(),ge.dispose(),Ze.geometry.dispose(),N.dispose(),V.dispose(),z.dispose(),O.forEach(_=>_.dispose()),fe.dispose(),ce?.dispose(),X?.forEach(_=>_.dispose()),re?.dispose(),Te?.dispose(),pe?.texture.dispose(),be.dispose(),G.dispose(),D.dispose(),k.dispose(),e.triggerRepaint()}}}})))()}var yr,to,hl,dl,Qt;function Il(){return(Il=oe((()=>{yr={crossWaves:{de:{label:"Kreuzwellen",info:"An: Wo das Wasser schneller fließt, als eine Welle darin laufen kann (Froude-Zahl über 1), kreuzen sich die stehenden Wellen schräg und die Oberfläche zerfällt in Rauten. Aus: Wellenkämme quer zur Strömung bei jedem Tempo. Auf schnellen Straßen kann es wie ein Waschbrett aussehen."},en:{label:"cross waves",info:"On: where the water runs faster than a wave can travel in it (Froude number above 1), the standing waves cross at an angle and the surface breaks into diamonds. Off: crests straight across the current at any speed. Can look like a washboard on fast streets."}},carObstacles:{de:{label:"Autos umfließen",info:"An: Was im Mesh 0,4 bis 3 m über dem Gelände aus dem Wasser ragt (geparkte Autos, Transporter, Tonnen), ist ein Hindernis: Partikel treiben darum herum statt hindurch. Mit Hinderniswellen an bekommen diese Stellen auch Bugwelle und Heckwellen. Es zählt nur, was das Mesh gerade geladen hat und zeigt."},en:{label:"flow around cars",info:"On: whatever stands 0.4 to 3 m above the ground out of the water in the mesh (parked cars, vans, bins) is an obstacle: particles drift around it instead of through it. With obstacle waves on, these spots get bow and wake waves too. Only what the mesh has loaded and shows right now counts."}},obstacleWaves:{de:{label:"Hinderniswellen",info:"An: Wasser staut sich vor Wänden, auf die es zuläuft, und hinter den Ecken von Hindernissen stehen V-förmige Wellen mit Schaum. Hindernis ist, was im Wassertiefen-Raster trocken ist (Häuser, Mauern, Bordsteine, Inseln); Pfosten und Laternen gehören nicht dazu. Die Bugwelle darf über den Wasserstand der Simulation steigen."},en:{label:"obstacle waves",info:"On: water piles up against walls it runs into, and V-shaped waves with foam stand behind the corners of obstacles. An obstacle is whatever is dry in the depth raster (houses, walls, kerbs, islands); posts and lamp posts are not. The bow wave may rise above the simulation's water level."}},bubblesInFoam:{de:{label:"Luftblasen im Schaum",info:"An: Luftblasen entstehen nur dort, wo Schaum ist, und sammeln sich in den Schaumstreifen. Aus: gleichmäßig über alles schnelle Wasser."},en:{label:"air bubbles in foam",info:"On: air bubbles only appear where there is foam and gather in the foam lines. Off: spread evenly over all fast water."}},bow:{de:{label:"Bugwelle ×",info:"Wie hoch das Wasser vor einer Wand aufläuft, als Faktor auf die Höhe, die sein Tempo hergibt (v²/2g, höchstens 1,2 m)."},en:{label:"bow wave ×",info:"How high the water runs up against a wall, as a factor on the height its speed allows (v²/2g, at most 1.2 m)."}},bowFoam:{de:{label:"Bugschaum",info:"Wie viel Schaum das vor einer Wand aufgestaute schnelle Wasser bildet."},en:{label:"bow foam",info:"How much foam the fast water piled up against a wall makes."}},wake:{de:{label:"Heckwellen ×",info:"Höhe der V-Wellen hinter den Ecken von Hindernissen, als Faktor auf die Höhe der stehenden Wellen."},en:{label:"wake waves ×",info:"Height of the V waves behind the corners of obstacles, as a factor on the standing waves' height."}},wakeFoam:{de:{label:"Heckschaum",info:"Wie viel Schaum an den Ecken von Hindernissen abreißt und als Spur mitgezogen wird."},en:{label:"wake foam",info:"How much foam tears off at the corners of obstacles and is drawn out into a trail."}},flowSpeed:{de:{label:"Fließtempo ×",info:"Faktor auf die Geschwindigkeiten der Simulation für alles, was die Strömung mitnimmt: Kräuselwellen, Schaum, Sediment, rollende Wellen. Ändert nichts daran, wohin das Wasser fließt."},en:{label:"flow speed ×",info:"Factor on the simulation's velocities for everything the current carries: ripples, foam, sediment, surges. Changes nothing about where the water goes."}},cycle:{de:{label:"Musterwechsel alle s",info:"So lange wird eine Kopie der Kräuselwellen mitgezogen, bevor die zweite übernimmt. Kurz: weniger Verzerrung, aber sichtbares Pulsieren. Gilt für das mitgezogene Grundmuster (grobe Kräuselwellen, langsames Wasser)."},en:{label:"flow-map cycle s",info:"How long one copy of the ripples is carried before the other takes over. Short: less stretching, but visible pulsing. Applies to the old flow map (coarse ripples, slow water)."}},smear:{de:{label:"Streifenlänge m",info:"Auf schnellem Wasser (ab etwa 0,4 m/s) wird das mitgezogene Kräuselmuster über diese Länge in Fließrichtung verschmiert, das gibt Strömungsstreifen."},en:{label:"streak length m",info:"On fast water (from about 0.4 m/s) the flow map's ripple pattern is smeared this far along the current, which draws it out into streaks."}},roughness:{de:{label:"Rauigkeit",info:"Stärke der kleinen und feinen Kräuselwellen. Mehr: unruhigere Oberfläche, mehr Glitzerpunkte."},en:{label:"roughness",info:"Strength of the small and fine ripples. More: a busier surface, more sparkles."}},turbulence:{de:{label:"Brodeln m",info:"Auf schnellem Wasser wackelt der Punkt, an dem die Kräuselwellen gelesen werden, um bis zu so viele Meter. Die Oberfläche brodelt dann, statt wie ein Teppich zu gleiten."},en:{label:"churn m",info:"On fast water the point the ripples are read at wobbles by up to this many metres, so the surface boils instead of sliding along like a carpet."}},waveHeight:{de:{label:"Höhe",info:"Steilheit der groben Kräuselwellen (langes Muster). Nur Schattierung, hebt die Oberfläche nicht an."},en:{label:"height",info:"Steepness of the coarse ripples (the long pattern). Shading only, does not lift the surface."}},waveLength:{de:{label:"Länge m",info:"Kachelgröße der groben Kräuselwellen in Metern."},en:{label:"length m",info:"Tile size of the coarse ripples, metres."}},waveTempo:{de:{label:"Tempo ×",info:"Wie schnell sich das Brodeln verändert."},en:{label:"tempo ×",info:"How fast the churn changes."}},directional:{de:{label:"mit der Strömung",info:"Anteil der kleinen und feinen Kräuselwellen, die zur Strömung gedreht und entlang der Strömung geschoben werden (0: nur das mitgezogene Grundmuster). Wirkt erst, wo das Wasser schneller als etwa 0,3 m/s fließt, voll ab 1,2 m/s."},en:{label:"follow flow",info:"Share of the small and fine ripples that are turned to the current and scrolled along it (0: the old flow map only). Starts where the water runs faster than about 0.3 m/s, full from 1.2 m/s."}},flowCell:{de:{label:"Strömungszelle m",info:"In Zellen dieser Größe wird die Strömungsrichtung für die gedrehten Kräuselwellen gelesen. Klein: folgt Kurven genauer, die Überblendung der Zellen fällt eher auf."},en:{label:"flow cell m",info:"The current's direction for the turned ripples is read in cells of this size. Small: follows bends more closely, the blending between cells shows more."}},coarseSpeed:{de:{label:"Tempo grob ×",info:"Tempo der groben Kräuselwellen als Anteil des Fließtempos. Langsame große Formen und schnelle feine Kräuselwellen zusammen lesen sich als reißendes Wasser. Höchstens ein Drittel der Kachel pro Zyklus."},en:{label:"coarse speed ×",info:"Speed of the coarse ripples as a share of the flow speed. Slow big shapes with fast fine ripples read as rapids. At most a third of the tile per cycle."}},fineSpeed:{de:{label:"Tempo fein ×",info:"Tempo der gedrehten feinen Kräuselwellen als Faktor auf das Fließtempo. Die kleinen Kräuselwellen laufen mit 0,7 davon."},en:{label:"fine speed ×",info:"Speed of the turned fine ripples as a factor on the flow speed. The small ripples run at 0.7 of it."}},tilingBySpeed:{de:{label:"dichter mit Tempo",info:"Wie viel dichter die gedrehten Kräuselwellen je m/s werden. Schnelles Wasser bekommt kleinere, dichtere Kräuselwellen."},en:{label:"denser with speed",info:"How much denser the turned ripples get per m/s. Fast water gets smaller, denser ripples."}},rippleBySpeed:{de:{label:"stärker mit Tempo",info:"Wie stark die kleinen und feinen Kräuselwellen mit dem Fließtempo zunehmen (voll ab etwa 3 m/s). 0: überall gleich stark wie auf ruhigem Wasser; 1: bisher; mehr: schnelles Wasser wird deutlich unruhiger. Glitzern und Lichtpunkte bleiben davon unberührt."},en:{label:"stronger with speed",info:"How much the small and fine ripples grow with the flow speed (fully from about 3 m/s). 0: as strong everywhere as on calm water; 1: as before; more: fast water gets clearly choppier. Glints and sparkles are not affected."}},standingHeight:{de:{label:"stehende Wellen m",info:"Höhe der stehenden Wellen auf schnellem Wasser (ab 1,5 m/s, voll ab 4,5 m/s). Die Kämme reichen höchstens bis zum Wasserstand der Simulation, nie darüber; Kamm bis Tal höchstens 80 % der Wassertiefe."},en:{label:"standing waves m",info:"Height of the standing waves on fast water (from 1.5 m/s, full at 4.5 m/s). The crests reach at most the simulation's water level, never above it; crest to trough at most 80 % of the depth."}},standingLength:{de:{label:"Länge stehend ×",info:"Faktor auf die Wellenlänge der stehenden Wellen (2πv²/g, begrenzt auf 2,5 bis 16 m)."},en:{label:"standing length ×",info:"Factor on the standing waves' wavelength (2πv²/g, held to 2.5 to 16 m)."}},surgeHeight:{de:{label:"rollende Wellen m",info:"Höhe der Wellen, die mit der Strömung rollen. Teilen sich die Grenze bis zum Wasserstand mit den stehenden Wellen."},en:{label:"surges m",info:"Height of the waves rolling along with the current. They share the limit up to the water level with the standing waves."}},surgeLength:{de:{label:"Länge rollend m",info:"Wellenlänge der rollenden Wellen."},en:{label:"surge length m",info:"Wavelength of the surges."}},gaugeWake:{de:{label:"Pegel-Bugwelle",info:"Wie hoch fließendes Wasser sich vor dem Pegel der Sachdatenabfrage staut. Daraus entsteht die Welle, die als V hinter dem Pegel stehen bleibt. 2,5: etwa 15 cm bei 4 m/s. 0: keine."},en:{label:"gauge bow wave",info:"How high running water piles up before the query's staff gauge. That bulge sends out the wave that stands as a V behind the gauge. 2.5: about 15 cm at 4 m/s. 0: none."}},gaugeRipples:{de:{label:"Pegel-Kräusel",info:"Wie deutlich die Ringe beim Setzen des Pegels und die Welle um ihn auf dem Wasser zu sehen sind. 0: aus."},en:{label:"gauge ripples",info:"How clearly the rings from putting the gauge in, and the waves around it, show on the water. 0: off."}},opacityShallow:{de:{label:"Deckkraft flach",info:"Wie deckend das Wasser dort ist, wo es flach ist. 0: flaches Wasser durchsichtig, man sieht die Straße darunter; 1: ganz deckend. Mit der Tiefe nimmt die Deckkraft bis 0,95 zu."},en:{label:"opacity shallow",info:"How opaque the water is where it is shallow. 0: shallow water is see-through, the street shows below; 1: fully opaque. With depth it rises towards 0.95."}},murk:{de:{label:"Trübung je m",info:"Wie schnell das Wasser mit der Tiefe trüb und deckend wird. Hoch: schon flaches Wasser ist schlammig und undurchsichtig; niedrig: auch tieferes Wasser bleibt durchscheinend. Ändert auch die Farbe von flach nach tief."},en:{label:"murk per m",info:"How fast the water turns murky and opaque with depth. High: even shallow water is muddy and opaque; low: deeper water stays translucent too. Also moves the colour from shallow to deep."}},whitewater:{de:{label:"Wildwasser",info:"Wie viel Schaum brechendes Wasser macht: auf schnellem Wasser (ab etwa 1,2 m/s, mehr je schneller) brechen hier und da Kämme. Der Schaum treibt dann mit der Strömung ab."},en:{label:"whitewater",info:"How much foam breaking water makes: on fast water (from about 1.2 m/s, more the faster) crests break here and there. The foam then drifts off with the current."}},foamRate:{de:{label:"Schaumquellen ×",info:"Wie oft Schaumquellen anspringen (schnelles Wasser, Wände). Der Schaum treibt dann mit der Strömung ab."},en:{label:"foam emitters ×",info:"How often foam sources switch on (fast water, walls). The foam then drifts off with the current."}},foamAmount:{de:{label:"Schaum sichtbar ×",info:"Wie dicht der simulierte Schaum gezeichnet wird: viele kleine Luftblasen, wo er dick ist dicht gepackt auf weißem Grund."},en:{label:"foam visibility ×",info:"How dense the simulated foam is drawn: many small air bubbles, packed on a white base where it is thick."}},sediment:{de:{label:"Sedimentstreifen",info:"Hellere, bräunliche Schlieren von mitgeführtem Schlamm, die die Strömungslinien zeigen."},en:{label:"sediment streaks",info:"Lighter, brownish streaks of carried mud that trace the current's lines."}},glint:{de:{label:"Glitzern ×",info:"Stärke der Sonnenreflexe auf den Kräuselwellen. Auf rauem Wasser glitzern nur die Kämme der feinen Kräuselwellen."},en:{label:"glints ×",info:"Strength of the sun glints on the ripples. On rough water only the fine ripples' crests sparkle."}},sunStrength:{de:{label:"Sonnenstärke",info:"Helligkeit von Sonne und Reflexen."},en:{label:"sun strength",info:"Brightness of the sun and its glints."}},cloudCover:{de:{label:"Bewölkung",info:"0 klarer Himmel, 1 bedeckt: gleichmäßig graue Spiegelung, kaum Glitzern."},en:{label:"cloud cover",info:"0 clear sky, 1 overcast: an even grey reflection, hardly any glints."}},sunAzimuth:{de:{label:"Sonnenrichtung °",info:"Folgt die Sonne der Ansicht: so viele Grad neben der Blickrichtung. Sonst: Himmelsrichtung (0 Nord, 90 Ost)."},en:{label:"sun azimuth °",info:"If the sun follows the view: this many degrees beside the view direction. Otherwise a compass bearing (0 north, 90 east)."}},sunElevation:{de:{label:"Sonnenhöhe °",info:"Höhe der Sonne über dem Horizont. Nur, wenn die Sonne nicht der Ansicht folgt."},en:{label:"sun elevation °",info:"Height of the sun above the horizon. Only when the sun does not follow the view."}},sunFollowsView:{de:{label:"Sonne folgt Ansicht",info:"An: Die Sonne steht immer jenseits der Ansicht, so dass Reflexe in jeder Blickrichtung zu sehen sind. Aus: feste Sonne nach Richtung und Höhe."},en:{label:"sun follows view",info:"On: the sun always stands beyond the view, so glints show whichever way you look. Off: a fixed sun by azimuth and elevation."}},shallow:{de:{label:"flach",info:"Farbe des flachen Wassers."},en:{label:"shallow",info:"Colour of shallow water."}},deep:{de:{label:"tief",info:"Farbe des tiefen Wassers; dazwischen wird nach Tiefe gemischt."},en:{label:"deep",info:"Colour of deep water; in between it is mixed by depth."}},skyHorizon:{de:{label:"Himmel Horizont",info:"Gespiegelte Himmelsfarbe am Horizont."},en:{label:"sky horizon",info:"Reflected sky colour at the horizon."}},skyZenith:{de:{label:"Himmel Zenit",info:"Gespiegelte Himmelsfarbe oben."},en:{label:"sky zenith",info:"Reflected sky colour overhead."}},sunColor:{de:{label:"Sonne",info:"Farbe der Sonnenreflexe."},en:{label:"sun",info:"Colour of the sun glints."}},particleAmount:{de:{label:"Menge",info:"Anteil der 65.536 Partikel, die gezeichnet werden. Sie verteilen sich über das ganze nasse Feld, auf fließendem Wasser dichter als auf stehendem."},en:{label:"amount",info:"Share of the 65,536 particles that are drawn. They spread over the whole wet field, denser on moving water than on still water."}},particleSize:{de:{label:"Größe m",info:"Breite eines Partikels auf dem Wasser. Weiter weg wird keines schmaler als 1,5 Pixel; wo es dafür größer gezeichnet werden muss, wird es entsprechend blasser."},en:{label:"size m",info:"Width of one particle on the water. Far off none gets narrower than 1.5 pixels; where it has to be drawn larger for that, it gets fainter in proportion."}},particleSpeed:{de:{label:"Tempo ×",info:"Faktor auf das Tempo, mit dem die Partikel treiben, zusätzlich zu „Fließtempo ×“. 1: so schnell wie Schaum und Kräuselwellen."},en:{label:"speed ×",info:'Factor on how fast the particles drift, on top of "flow speed ×". 1: as fast as foam and ripples.'}},particleStreak:{de:{label:"Schweif s",info:"Wie lang ein Partikel in Fließrichtung gezogen wird: die Strecke, die es in dieser Zeit zurücklegt. 0: runde Punkte; mehr: Striche auf schnellem Wasser."},en:{label:"streak s",info:"How far a particle is drawn out along the current: the distance it travels in this time. 0: round dots; more: dashes on fast water."}},particleFoamBias:{de:{label:"in Schaumlinien",info:"Wo neue Partikel entstehen. 0: gleichmäßig auf fließendem Wasser; 1: nur dort, wo Schaum ist. Sie treiben dann mit dem Schaum weiter und sammeln sich in seinen Linien."},en:{label:"in foam lines",info:"Where new particles start. 0: evenly over moving water; 1: only where there is foam. They then drift on with the foam and gather in its lines."}},particleRipples:{de:{label:"Kräusel",info:"Stärke der kleinen Wellen, die jedes vierte Partikel auf fließendem Wasser zieht: ein V dahinter und ein Ring drumherum. 0: aus."},en:{label:"ripples",info:"Strength of the small waves every fourth particle draws on moving water: a V behind it and a ring around it. 0: off."}},particleRippleLength:{de:{label:"Kräusellänge m",info:"Wie weit das V hinter einem Partikel reicht, bei schnellem Wasser bis zum 1,4-Fachen. Die Abstände der Wellen darin wachsen mit."},en:{label:"ripple length m",info:"How far the V behind a particle reaches, up to 1.4 times this on fast water. The spacing of its crests grows with it."}},particleDebris:{de:{label:"Treibgut-Anteil",info:"Anteil der Partikel, die dunkles Treibgut sind (Blatt- und Zweigstücke). Was nach Treibgut, Laub, Luftblasen und Ölfilm übrig bleibt, ist heller Schaum."},en:{label:"debris share",info:"Share of the particles that are dark debris (bits of leaf and twig). Whatever debris, leaves, air bubbles and oil sheen leave over is light foam."}},particleLeaves:{de:{label:"Laub-Anteil",info:"Anteil der Partikel, die Herbstblätter sind: spitz-ovale Blätter in gedämpftem Gelb, Orange, Rotbraun und Grün, die sich auf der Strömung drehen. Treiben auch auf schnellem Wasser."},en:{label:"leaves share",info:"Share of the particles that are autumn leaves: pointed ovals in muted yellow, orange, red-brown and green that spin on the current. They drift on fast water too."}},particleBubbles:{de:{label:"Luftblasen-Anteil",info:"Anteil der Partikel, die Luftblasen sind: kleine helle Ringe mit Lichtpunkt, die den Himmel spiegeln. Entstehen nur auf schnellem Wasser (ab etwa 1 m/s), leben kurz und platzen am Ende."},en:{label:"air bubbles share",info:"Share of the particles that are air bubbles: small clear rings with a bright dot, reflecting the sky. Only on fast water (from about 1 m/s); short lived, they burst at the end."}},particleOil:{de:{label:"Ölfilm-Anteil",info:"Anteil der Partikel, die Ölschlieren sind: große, weiche Flecken (etwa 1,5 m) mit schillernden Regenbogenfarben. Nur auf langsamem Wasser, das tiefer als 3 cm ist; bleiben lange."},en:{label:"oil sheen share",info:"Share of the particles that are oil sheen: large soft patches (about 1.5 m) with iridescent rainbow bands. Only on slow water deeper than 3 cm; they linger."}},ringPull:{de:{label:"Mitnahme Pegelwellen",info:"Wie stark die Ringwellen des Pegels mitnehmen, was auf dem Wasser schwimmt: unter einem Wellenberg ein Stück nach außen, im Tal zurück, insgesamt ein wenig vom Pegel weg. Ölfilme werden dabei gedehnt und gestaucht, ihre Farbbänder schwappen. Nur auf langsamem Wasser. 0: aus."},en:{label:"pull by gauge rings",info:"How much the gauge's ring waves move what floats on the water: outward under a crest, back in the trough, a little away from the gauge overall. Oil sheen is stretched and squeezed, its colour bands slosh. Only on slow water. 0: off."}},particleBrightness:{de:{label:"Deckkraft",info:"Wie deutlich die Partikel sich vom Wasser abheben. 0: aus."},en:{label:"opacity",info:"How clearly the particles stand out from the water. 0: off."}},debugView:{de:{label:"Debug-Ansicht",info:"Zeigt einen inneren Wert in Graustufen statt des Wassers: Schaum, Sediment, Tempo (schwarz 0, weiß 4 m/s) oder Höhe der Oberflächenwellen."},en:{label:"debug view",info:"Shows one internal value in grey instead of the water: foam, sediment, speed (black 0, white 4 m/s) or the surface waves' height."}}},to={flow:{de:"Strömung",en:"Flow"},waves:{de:"Kräuselwellen",en:"Ripples"},surface:{de:"Oberflächenwellen",en:"Surface waves"},obstacles:{de:"Hindernisse",en:"Obstacles"},body:{de:"Wasserkörper",en:"Water body"},foam:{de:"Schaum",en:"Foam"},particles:{de:"Partikel",en:"Particles"},light:{de:"Licht & Wetter",en:"Light & weather"},colours:{de:"Farben",en:"Colours"},view:{de:"Ansicht",en:"View"}},hl={0:{de:"Wasser",en:"water"},1:{de:"Schaum",en:"foam"},2:{de:"Sediment",en:"sediment"},3:{de:"Tempo",en:"speed"},4:{de:"Oberflächenwellen",en:"surface waves"},5:{de:"Hindernisse (rot Bug, grün Heck)",en:"obstacles (red bow, green wake)"},6:{de:"Autos (rot Umriss, grün weicher Rand)",en:"cars (red outline, green soft edge)"}},dl={Himmel:{de:"Himmel",en:"Clear"},Bewölkt:{de:"Bewölkt",en:"Cloudy"},Bedeckt:{de:"Bedeckt",en:"Overcast"},Morgen:{de:"Morgen",en:"Morning"},Abend:{de:"Abend",en:"Evening"}},Qt={title:{de:"Abflusswasser",en:"Runoff water"},resetAll:{de:"alles zurücksetzen",en:"reset all"},copy:{de:"Werte kopieren",en:"copy values"},backTo:{de:"zurück auf",en:"back to"},on:{de:"an",en:"on"},off:{de:"aus",en:"off"}}})))()}var KA,ye,$o,Ii,Mt,mi,Ci,pA,xt,pi,Ei,Bi,wi,ml;function Cl(){return(Cl=oe((()=>{KA=As(),co(),Il(),ye=os(),$o="[RUNOFF WATER TUNING]",Ii=["flow","waves","surface","obstacles","body","foam","particles","light"],Mt=uo(),mi={position:"fixed",top:8,right:8,zIndex:2e3,width:380,maxHeight:"calc(100vh - 16px)",overflowY:"auto",background:"rgba(24, 26, 30, 0.92)",color:"#e6e6e6",font:"12px/1.3 system-ui, sans-serif",borderRadius:6,boxShadow:"0 2px 12px rgba(0, 0, 0, 0.35)"},Ci={display:"grid",gridTemplateColumns:"130px 1fr 48px 22px",alignItems:"center",gap:6,padding:"2px 10px"},pA={padding:"8px 10px 2px",fontWeight:600,color:"#9fb4c8"},xt={background:"#2f3640",color:"#e6e6e6",border:"1px solid #46505c",borderRadius:4,padding:"3px 8px",cursor:"pointer",font:"inherit"},pi={cursor:"help",textDecoration:"underline dotted #6b7785",textUnderlineOffset:3},Ei={...xt,padding:0,width:22,height:20,lineHeight:"18px"},Bi=t=>{try{return window.localStorage.getItem(t)==="de"?"de":"en"}catch{return"en"}},wi=(t,e)=>{try{window.localStorage.setItem(t,e)}catch{}},ml=({control:t,languageStorageKey:e})=>{const[A,o]=KA.useState(()=>({...Mt,...t.getParams()})),[r,a]=KA.useState(!0),[i,l]=KA.useState(()=>Bi(e)),c=(u,n)=>{o(d=>({...d,[u]:n})),t.setParam(u,n)},p=()=>{for(const u of Object.keys(Mt))t.setParam(u,Mt[u]);o({...Mt})},y=()=>{const u=JSON.stringify(A,null,2);console.info($o,u),navigator.clipboard?.writeText(u).catch(n=>{console.warn($o,"clipboard refused",n)})},m=u=>{const n=A[u]===Mt[u];return ye.jsx("button",{type:"button",title:`${Qt.backTo[i]} ${String(Mt[u])}`,style:{...Ei,opacity:n?.3:1},disabled:n,onClick:()=>c(u,Mt[u]),children:"↺"})},s=(u,n,d)=>ye.jsxs("div",{style:Ci,children:[ye.jsx("span",{style:pi,title:yr[d][i].info,children:yr[d][i].label}),u,ye.jsx("span",{style:{textAlign:"right",fontVariantNumeric:"tabular-nums"},children:n}),m(d)]},d),B=u=>{const n=qt[u],d=n,I=u==="sunElevation"&&A.sunFollowsView||d.group==="obstacles"&&!A.obstacleWaves;return s(ye.jsx("input",{type:"range",min:n.min,max:n.max,step:n.step,value:A[u],disabled:I,style:{width:"100%",opacity:I?.35:1},onChange:h=>c(u,Number(h.target.value))}),A[u],u)},E=u=>s(ye.jsx("input",{type:"checkbox",checked:A[u],onChange:n=>c(u,n.target.checked)}),A[u]?Qt.on[i]:Qt.off[i],u);return ye.jsxs("div",{style:mi,children:[ye.jsxs("div",{style:{...pA,display:"flex",alignItems:"center",gap:8,cursor:"pointer",color:"#e6e6e6"},onClick:()=>a(!r),children:[ye.jsx("span",{style:{flex:1},children:Qt.title[i]}),["de","en"].map(u=>ye.jsx("button",{type:"button",style:{...xt,padding:"0 6px",background:u===i?"#4a6a8a":xt.background},onClick:n=>{n.stopPropagation(),l(u),wi(e,u)},children:u.toUpperCase()},u)),ye.jsx("span",{children:r?"▾":"▸"})]}),r&&ye.jsxs(ye.Fragment,{children:[Ii.map(u=>ye.jsxs("div",{children:[ye.jsx("div",{style:pA,children:to[u][i]}),u==="light"&&ye.jsx("div",{style:{display:"flex",gap:4,padding:"2px 10px 4px",flexWrap:"wrap"},children:Object.entries(gl).map(([n,d])=>ye.jsx("button",{type:"button",style:xt,onClick:()=>{for(const[I,h]of Object.entries(d))c(I,h)},children:dl[n]?.[i]??n},n))}),u==="light"&&s(ye.jsx("input",{type:"checkbox",checked:A.sunFollowsView,onChange:n=>c("sunFollowsView",n.target.checked)}),A.sunFollowsView?Qt.on[i]:Qt.off[i],"sunFollowsView"),Object.keys(aA).filter(n=>aA[n].group===u).map(E),Object.keys(qt).filter(n=>qt[n].group===u).map(B)]},u)),ye.jsx("div",{style:pA,children:to.colours[i]}),Object.keys(DA).map(u=>s(ye.jsx("input",{type:"color",value:A[u],style:{width:"100%",height:20,padding:0,border:"none",background:"none"},onChange:n=>c(u,n.target.value)}),A[u],u)),ye.jsx("div",{style:pA,children:to.view[i]}),s(ye.jsx("select",{value:A.debugView,style:{...xt,padding:"1px 4px"},onChange:u=>c("debugView",Number(u.target.value)),children:Object.entries(ul).map(([u,n])=>ye.jsx("option",{value:n,children:hl[n]?.[i]??u},u))}),"","debugView"),ye.jsxs("div",{style:{display:"flex",gap:8,padding:"10px",justifyContent:"flex-end"},children:[ye.jsx("button",{type:"button",style:xt,onClick:p,children:Qt.resetAll[i]}),ye.jsx("button",{type:"button",style:xt,onClick:y,children:Qt.copy[i]})]})]})]})}})))()}function pl(){return(pl=oe((()=>{fl(),Cl(),co(),go()})))()}var Qi,Zo,vi,er,El;function Bl(){return(Bl=oe((()=>{Qi=32768,Zo=11,vi=t=>{const e=new Map,A=new Uint8Array(t);if(A.length<Zo||String.fromCharCode(...A.subarray(0,5))!=="DRACO"||A[5]<2||!((A[9]|A[10]<<8)&Qi))return e;let o=Zo;const r=()=>{let l=0,c=0,p;do{if(o>=A.length)throw new Error("draco metadata truncated");p=A[o++],l+=(p&127)*2**c,c+=7}while(p&128);return l},a=()=>{const l=A[o++],c=String.fromCharCode(...A.subarray(o,o+l));return o+=l,c},i=()=>{const l={},c=r();for(let y=0;y<c;y++){const m=a(),s=r();l[m]=A.slice(o,o+s),o+=s}const p=r();for(let y=0;y<p;y++){const m=a();l[m]=i()}return l};try{const l=r();for(let c=0;c<l;c++){const p=r();e.set(p,i())}}catch{}return e},er=(t,e)=>{const A=t?.[e];if(!(!(A instanceof Uint8Array)||A.length!==8))return new DataView(A.buffer,A.byteOffset,8).getFloat64(0,!0)},El=t=>{for(const e of vi(t).values()){const A=er(e,"i3s-scale_x"),o=er(e,"i3s-scale_y");if(A!==void 0||o!==void 0)return{x:A??1,y:o??1}}return{x:1,y:1}}})))()}var yi,bi,Si,Fi,tr,Di,wl,EA,VA,BA,Ar,Ri,Mi,br,Sr,Ql;function vl(){return(vl=oe((()=>{yi=6378137,bi=1/298.257222101,Si=6378137,Fi=.0066943799901413165,tr=.9996,Di=5e5,wl=t=>t>=25828&&t<=25838?{zone:t-25800,south:!1}:t>=32601&&t<=32660?{zone:t-32600,south:!1}:t>=32701&&t<=32760?{zone:t-32700,south:!0}:null,EA=bi/1.9966471893188176,VA=EA*EA,BA=VA*EA,Ar=yi/1.0016792203946288*1.0000007049454078,Ri=[.0008377321681862306,59061109218734e-21,17/480*BA],Mi=[2*EA-2/3*VA-2*BA,7/3*VA-1.6*BA,56/15*BA],br=(t,e,A,o=[0,0])=>{const r=(t.zone*6-183)*Math.PI/180,a=(A-(t.south?1e7:0))/(tr*Ar),i=(e-Di)/(tr*Ar);let l=a,c=i;for(let m=1;m<=3;m++){const s=Ri[m-1];l-=s*Math.sin(2*m*a)*Math.cosh(2*m*i),c-=s*Math.cos(2*m*a)*Math.sinh(2*m*i)}const p=Math.asin(Math.sin(l)/Math.cosh(c));let y=p;for(let m=1;m<=3;m++)y+=Mi[m-1]*Math.sin(2*m*p);return o[0]=r+Math.atan2(Math.sinh(c),Math.cos(l)),o[1]=y,o},Sr=(t,e,A,o=[0,0,0])=>{const r=Math.sin(e),a=Math.cos(e),i=Si/Math.sqrt(1-Fi*r*r);return o[0]=(i+A)*a*Math.cos(t),o[1]=(i+A)*a*Math.sin(t),o[2]=(i*.9933056200098587+A)*r,o},Ql=6371e3})))()}var or,xi,rr,ki,_i,Li,Ti,ar,Fr,XA,Ui,Gi,Pi,nr,yl;function bl(){return(bl=oe((()=>{or=34962,xi=34963,rr=5126,ki=5123,_i=5125,Li=9729,Ti=9987,ar=33071,Fr="image/ktx2",XA="KHR_texture_basisu",Ui=1179937895,Gi=1313821514,Pi=5130562,nr=t=>(4-t%4)%4,yl=t=>{const e=[],A=[];let o=0;const r=(S,Q)=>{const D=new Uint8Array(S.buffer,S.byteOffset,S.byteLength);A.push({buffer:0,byteOffset:o,byteLength:D.byteLength,...Q!==void 0?{target:Q}:{}}),e.push(D);const k=nr(D.byteLength);return k&&e.push(new Uint8Array(k)),o+=D.byteLength+k,A.length-1},a=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0],{positions:l}=t;for(let S=0;S<l.length;S+=3)for(let Q=0;Q<3;Q++){const D=l[S+Q];D<a[Q]&&(a[Q]=D),D>i[Q]&&(i[Q]=D)}const c=l.length/3,p=r(l,or),y=r(t.uvs,or),m=r(t.indices,xi),s=r(t.image),B=t.imageMimeType===Fr,E={asset:{version:"2.0",generator:"cage-i3s-reader"},extensionsUsed:["KHR_materials_unlit",...B?[XA]:[]],...B?{extensionsRequired:[XA]}:{},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,translation:t.translation}],meshes:[{primitives:[{attributes:{POSITION:0,TEXCOORD_0:1},indices:2,material:0}]}],materials:[{pbrMetallicRoughness:{baseColorTexture:{index:0},metallicFactor:0,roughnessFactor:1},doubleSided:!0,extensions:{KHR_materials_unlit:{}}}],textures:[B?{sampler:0,extensions:{[XA]:{source:0}}}:{source:0,sampler:0}],samplers:[{magFilter:Li,minFilter:Ti,wrapS:ar,wrapT:ar}],images:[{bufferView:s,mimeType:t.imageMimeType}],accessors:[{bufferView:p,componentType:rr,count:c,type:"VEC3",min:a,max:i},{bufferView:y,componentType:rr,count:t.uvs.length/2,type:"VEC2"},{bufferView:m,componentType:t.indices instanceof Uint16Array?ki:_i,count:t.indices.length,type:"SCALAR"}],bufferViews:A,buffers:[{byteLength:o}]},u=new TextEncoder().encode(JSON.stringify(E)),n=nr(u.length),d=u.length+n,I=20+d+8+o,h=new Uint8Array(I),C=new DataView(h.buffer);C.setUint32(0,Ui,!0),C.setUint32(4,2,!0),C.setUint32(8,I,!0),C.setUint32(12,d,!0),C.setUint32(16,Gi,!0),h.set(u,20),h.fill(32,20+u.length,20+d);let w=20+d;C.setUint32(w,o,!0),C.setUint32(w+4,Pi,!0),w+=8;for(const S of e)h.set(S,w),w+=S.byteLength;return h.buffer}})))()}var ir,Ni,Hi,Oi,sr,Wi,lr,gr,qi,Sl;function Fl(){return(Fl=oe((()=>{Bl(),vl(),bl(),ir=1e7,Ni=1.01,Hi=4096,Oi="carma-i3s",sr={jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png"},Wi=(t,e)=>{const A=a=>a.format.toLowerCase(),o=e?t?.find(a=>A(a)==="ktx2"):void 0;if(o)return{name:o.name,mimeType:Fr};const r=t?.find(a=>Object.hasOwn(sr,A(a)));return r?{name:r.name,mimeType:sr[A(r)]}:void 0},lr=t=>t.replace(/\/+$/,""),gr=t=>new Response(JSON.stringify(t),{status:200,headers:{"Content-Type":"application/json"}}),qi=([t,e,A,o])=>[[1-2*(e*e+A*A),2*(t*e+A*o),2*(t*A-e*o)],[2*(t*e-A*o),1-2*(t*t+A*A),2*(e*A+t*o)],[2*(t*A+e*o),2*(e*A-t*o),1-2*(t*t+e*e)]],Sl=t=>{const e=lr(t.url),A=`${e}/${Oi}/`,o=/^chunk\/(\d+)\.json$/,r=/^mesh\/(\d+)\.glb$/,a=t.heightOffset??0,i=Math.max(1,t.chunkDepth??4),l=t.switchErrorPixels??16,c=t.fetch??((g,v)=>fetch(g,v));let p=!1,y=null;const m=new Map,s=new Map,B=async(g,v)=>{const b=await c(g,v?{signal:v}:void 0);if(!b.ok)throw new Error(`I3S request failed (${b.status}): ${g}`);return b},E=()=>(y??=B(e).then(g=>g.json()).then(g=>{const v=g.spatialReference?.latestWkid??g.spatialReference?.wkid,b=v!==void 0?wl(v):null;if(!b)throw new Error(`I3S layer ${e}: spatial reference ${v} is not a UTM zone`);return{layer:g,zone:b,nodesPerPage:g.nodePages?.nodesPerPage??64,rootIndex:g.nodePages?.rootIndex??0}}),y.catch(()=>{y=null}),y),u=async g=>{const{nodesPerPage:v}=await E(),b=Math.floor(g/v);let F=m.get(b);if(F)m.delete(b),m.set(b,F);else if(F=B(`${e}/nodepages/${b}`).then(N=>N.json()).then(N=>N.nodes),F.catch(()=>m.delete(b)),m.set(b,F),m.size>Hi){const N=m.keys().next().value;N!==void 0&&m.delete(N)}const x=await F,T=x[g-b*v]?.index===g?x[g-b*v]:x.find(N=>N.index===g);if(!T)throw new Error(`I3S node ${g} missing from its page`);return T},n=(g,v,b,F)=>{const[x,T]=br(g,v,b);return Sr(x,T,F+a)},d=(g,v)=>{const[b,F,x]=v.center,T=n(g,b,F,x),N=qi(v.quaternion),P=[];let O=0,W=0,q=-1;N.forEach((z,$)=>{const f=v.halfSize[$],Z=z[0]*f,R=z[1]*f,J=z[2]*f,ee=n(g,b+Z,F+R,x+J),te=n(g,b-Z,F-R,x-J);P.push([(ee[0]-te[0])/2,(ee[1]-te[1])/2,(ee[2]-te[2])/2]),O+=Math.hypot(Z,R);const ge=Math.abs(z[2]);ge>q&&(q=ge,W=$)});const K=O*O/(2*Ql),V=[...T];return P.forEach((z,$)=>{const f=Math.hypot(...z)||1,Z=($===W?(f+K)/f:1)*Ni;V.push(z[0]*Z,z[1]*Z,z[2]*Z)}),V},I=g=>{const v=g.lodThreshold??0;if(!(v>0))return ir;const b=Math.hypot(...g.obb.halfSize),F=2*Math.sqrt(v/Math.PI);return l*2*b/F},h=g=>`${A}chunk/${g}.json`,C=g=>`${A}mesh/${g}.glb`,w=async(g,v,b,F)=>{const x=(v.children?.length??0)>0,T=x?Math.min(I(v),b):0;s.set(v.index,T);const N=d(g,v.obb),P={boundingVolume:{box:N},geometricError:T,refine:"REPLACE"};return v.mesh&&(P.content={uri:C(v.index)}),x&&(P.children=F>1?await S(g,v,T,F-1):[{boundingVolume:{box:N},geometricError:T,refine:"REPLACE",content:{uri:h(v.index)}}]),P},S=async(g,v,b,F)=>Promise.all((v.children??[]).map(async x=>w(g,await u(x),b,F))),Q=async()=>{const{zone:g,rootIndex:v}=await E(),b=await w(g,await u(v),ir,2);return{asset:{version:"1.0"},geometricError:b.geometricError,root:b}},D=async g=>{const{zone:v}=await E(),b=await u(g),F=s.get(g)??I(b);return{asset:{version:"1.0"},geometricError:F,root:{boundingVolume:{box:d(v,b.obb)},geometricError:F,refine:"REPLACE",children:await S(v,b,F,i)}}},k=async(g,v)=>{const{layer:b,zone:F}=await E(),x=await u(g),T=x.mesh;if(!T)throw new Error(`I3S node ${g} has no mesh`);const N=b.geometryDefinitions?.[T.geometry.definition??0]?.geometryBuffers?.findIndex(ue=>ue.compressedAttributes?.encoding==="draco")??-1;if(N<0)throw new Error(`I3S layer ${e}: no Draco geometry buffer`);const P=b.materialDefinitions?.[T.material?.definition??0]?.pbrMetallicRoughness?.baseColorTexture?.textureSetDefinitionId??0,O=Wi(b.textureSetDefinitions?.[P]?.formats,t.ktx2Textures===!0);if(!O||!T.material)throw new Error(`I3S node ${g}: no ${t.ktx2Textures?"KTX2, ":""}JPEG or PNG texture`);const[W,q]=await Promise.all([B(`${e}/nodes/${T.geometry.resource}/geometries/${N}`,v),B(`${e}/nodes/${T.material.resource}/textures/${O.name}`,v)]),[K,V]=await Promise.all([W.arrayBuffer(),q.arrayBuffer()]),z=El(K),$=await t.decodeDraco(K),f=$.position,Z=f.length/3;if(!$.uv)throw new Error(`I3S node ${g}: no texture coordinates`);const[R,J,ee]=x.obb.center,te=n(F,R,J,ee),ge=new Float32Array(f.length),de=[0,0],fe=[0,0,0];for(let ue=0;ue<Z;ue++){const ke=ue*3;br(F,R+f[ke]*z.x,J+f[ke+1]*z.y,de),Sr(de[0],de[1],ee+f[ke+2]+a,fe),ge[ke]=fe[0]-te[0],ge[ke+1]=fe[2]-te[2],ge[ke+2]=-(fe[1]-te[1])}let he=$.index;if(!he){he=Z<=65535?new Uint16Array(Z):new Uint32Array(Z);for(let ue=0;ue<Z;ue++)he[ue]=ue}return yl({positions:ge,uvs:$.uv,indices:he,translation:[te[0],te[2],-te[1]],image:new Uint8Array(V),imageMimeType:O.mimeType})},G=async(g,v,b)=>{try{return await v()}catch(F){if(b?.aborted||p)throw F;return t.onError?.(F,g),new Response(null,{status:502,statusText:F instanceof Error?F.message:String(F)})}};return{name:"CARMA_I3S_MESH",priority:-1e3,fetchData(g,v){if(p)return null;const b=lr(String(g)),F=v?.signal??void 0;if(b===e)return G(b,async()=>gr(await Q()),F);if(!b.startsWith(A))return null;const x=b.slice(A.length),T=o.exec(x);if(T)return G(b,async()=>gr(await D(Number(T[1]))),F);const N=r.exec(x);return N?G(b,async()=>new Response(await k(Number(N[1]),F),{status:200,headers:{"Content-Type":"model/gltf-binary"}}),F):null},dispose(){p=!0,m.clear(),s.clear()}}}})))()}var Dl;function Rl(){return(Rl=oe((()=>{Dl=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const A=this.workersResolve[t];if(A&&A(e),this.queue.length){const{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=o,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(A=>{const o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=A,this.workers[o].postMessage(t,e)):this.queue.push({resolve:A,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}})))()}function zi(t){return new TextDecoder().decode(t)}function Og(t){const e=new Uint8Array(t.buffer,t.byteOffset,Je.length);if(e[0]!==Je[0]||e[1]!==Je[1]||e[2]!==Je[2]||e[3]!==Je[3]||e[4]!==Je[4]||e[5]!==Je[5]||e[6]!==Je[6]||e[7]!==Je[7]||e[8]!==Je[8]||e[9]!==Je[9]||e[10]!==Je[10]||e[11]!==Je[11])throw new Error("Missing KTX 2.0 identifier.");const A={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},o=17*Uint32Array.BYTES_PER_ELEMENT,r=new tA(t,Je.length,o,!0);A.vkFormat=r._nextUint32(),A.typeSize=r._nextUint32(),A.pixelWidth=r._nextUint32(),A.pixelHeight=r._nextUint32(),A.pixelDepth=r._nextUint32(),A.layerCount=r._nextUint32(),A.faceCount=r._nextUint32(),A.levelCount=r._nextUint32(),A.supercompressionScheme=r._nextUint32();const a=r._nextUint32(),i=r._nextUint32(),l=r._nextUint32(),c=r._nextUint32(),p=r._nextUint64(),y=r._nextUint64(),m=3*Math.max(A.levelCount,1)*8,s=new tA(t,Je.length+o,m,!0);for(let N=0,P=Math.max(A.levelCount,1);N<P;N++)A.levels.push({levelData:new Uint8Array(t.buffer,t.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});const B=new tA(t,a,i,!0);B._skip(4);const E=B._nextUint16(),u=B._nextUint16(),n=B._nextUint16(),d=B._nextUint16(),I={vendorId:E,descriptorType:u,versionNumber:n,colorModel:B._nextUint8(),colorPrimaries:B._nextUint8(),transferFunction:B._nextUint8(),flags:B._nextUint8(),texelBlockDimension:[B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8()],bytesPlane:[B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8()],samples:[]},h=(d/4-6)/4;for(let N=0;N<h;N++){const P={bitOffset:B._nextUint16(),bitLength:B._nextUint8(),channelType:B._nextUint8(),samplePosition:[B._nextUint8(),B._nextUint8(),B._nextUint8(),B._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&P.channelType?(P.sampleLower=B._nextInt32(),P.sampleUpper=B._nextInt32()):(P.sampleLower=B._nextUint32(),P.sampleUpper=B._nextUint32()),I.samples[N]=P}A.dataFormatDescriptor.length=0,A.dataFormatDescriptor.push(I);const C=new tA(t,l,c,!0);for(;C._offset<c;){const N=C._nextUint32(),P=C._scan(N),O=zi(P);if(A.keyValue[O]=C._nextUint8Array(N-P.byteLength-1),O.match(/^ktx/i)){const W=zi(A.keyValue[O]);A.keyValue[O]=W.substring(0,W.lastIndexOf("\0"))}C._skip(N%4?4-N%4:0)}if(y<=0)return A;const w=new tA(t,p,y,!0),S=w._nextUint16(),Q=w._nextUint16(),D=w._nextUint32(),k=w._nextUint32(),G=w._nextUint32(),g=w._nextUint32(),v=[];for(let N=0,P=Math.max(A.levelCount,1);N<P;N++)v.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});const b=p+w._offset,F=b+D,x=F+k,T=x+G;return A.globalData={endpointCount:S,selectorCount:Q,imageDescs:v,endpointsData:new Uint8Array(t.buffer,t.byteOffset+b,D),selectorsData:new Uint8Array(t.buffer,t.byteOffset+F,k),tablesData:new Uint8Array(t.buffer,t.byteOffset+x,G),extendedData:new Uint8Array(t.buffer,t.byteOffset+T,g)},A}var Dr,Rr,Mr,xr,kr,_r,tA,Wg,Je;function Ml(){return(Ml=oe((()=>{Dr=1000054e3,Rr=1000054001,Mr=1000054004,xr=1000054005,kr=1000066e3,_r=1000066004,tA=class{constructor(t,e,A,o){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,A),this._littleEndian=o,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){const A=this._offset;let o=0;for(;this._dataView.getUint8(this._offset)!==e&&o<t;)o++,this._offset++;return o<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+A,o)}},Wg=new Uint8Array([0]),Je=[171,75,84,88,32,50,48,187,13,10,26,10]})))()}var ur,wt,cr,jA,xl,fr;function kl(){return(kl=oe((()=>{jA={env:{emscripten_notify_memory_growth:function(t){cr=new Uint8Array(wt.exports.memory.buffer)}}},xl=class{init(){return ur||(ur=typeof fetch<"u"?fetch("data:application/wasm;base64,"+fr).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,jA)).then(this._init):WebAssembly.instantiate(Buffer.from(fr,"base64"),jA).then(this._init),ur)}_init(t){wt=t.instance,jA.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!wt)throw new Error("ZSTDDecoder: Await .init() before decoding.");const A=t.byteLength,o=wt.exports.malloc(A);cr.set(t,o),e=e||Number(wt.exports.ZSTD_findDecompressedSize(o,A));const r=wt.exports.malloc(e),a=wt.exports.ZSTD_decompress(r,e,o,A),i=cr.slice(r,r+a);return wt.exports.free(o),wt.exports.free(r),i}},fr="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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"})))()}var _l,Ll,qg;function Tl(){return(Tl=oe((()=>{Lt(),_l="display-p3",Ll="display-p3-linear",qg={...pg.spaces[dr],outputColorSpaceConfig:{drawingBufferColorSpace:dr,toneMappingMode:"extended"}}})))()}async function zg(t){const{vkFormat:e}=t;if(Ao[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+e);kt[e]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+e);let A;t.supercompressionScheme===2&&(hr||(hr=new Promise(async i=>{const l=new xl;await l.init(),i(l)})),A=await hr);const o=[];for(let i=0;i<t.levels.length;i++){const l=Math.max(1,t.pixelWidth>>i),c=Math.max(1,t.pixelHeight>>i),p=t.pixelDepth?Math.max(1,t.pixelDepth>>i):0,y=t.levels[i];let m;if(t.supercompressionScheme===0)m=y.levelData;else if(t.supercompressionScheme===2)m=A.decode(y.levelData,y.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let s;kt[e]===1015?s=new Float32Array(m.buffer,m.byteOffset,m.byteLength/Float32Array.BYTES_PER_ELEMENT):kt[e]===1016||kt[e]===1012?s=new Uint16Array(m.buffer,m.byteOffset,m.byteLength/Uint16Array.BYTES_PER_ELEMENT):kt[e]===35902||kt[e]===35899?s=new Uint32Array(m.buffer,m.byteOffset,m.byteLength/Uint32Array.BYTES_PER_ELEMENT):s=m,o.push({data:s,width:l,height:c,depth:p})}const r=t.levelCount===0||o.length>1;let a;if(Gl.has(Ao[e]))a=t.pixelDepth===0?new Wt(o[0].data,t.pixelWidth,t.pixelHeight):new Vl(o[0].data,t.pixelWidth,t.pixelHeight,t.pixelDepth),a.minFilter=r?rg:Ct,a.magFilter=Ct,a.generateMipmaps=t.levelCount===0,a.normalized=Pl.has(e);else{if(t.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new rs(o,t.pixelWidth,t.pixelHeight),a.minFilter=r?Gr:At,a.magFilter=At}return a.mipmaps=o,a.type=kt[e],a.format=Ao[e],a.colorSpace=Ul(t),a.needsUpdate=!0,Promise.resolve(a)}function Ul(t){const e=t.dataFormatDescriptor[0];return e.colorPrimaries===1?e.transferFunction===2?dr:Bg:e.colorPrimaries===10?e.transferFunction===2?_l:Ll:(e.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),"")}var Yi,Ji,$A,ZA,hr,Ht,Gl,Pl,Ao,kt;function Nl(){return(Nl=oe((()=>{Lt(),Rl(),Ml(),kl(),Tl(),Yi=new URL("https://carma-dev-deployments.github.io/geoportal/assets/basis_transcoder-VXdx5NbI.wasm",""+import.meta.url).toString(),Ji=new URL("https://carma-dev-deployments.github.io/geoportal/assets/basis_transcoder-o4Hde_L7.js",""+import.meta.url).toString(),$A=new WeakMap,ZA=0,Ht=class AA extends cg{constructor(e){super(e),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Dl,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-s3tc"),bptcSupported:e.hasFeature("texture-compression-bc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){const e=new Co(this.manager);e.setWithCredentials(this.withCredentials);const A=new Co(this.manager);A.setWithCredentials(this.withCredentials),A.setResponseType("arraybuffer");let o,r;this.transcoderPath===""?(o=e.loadAsync(Ji),r=A.loadAsync(Yi)):(e.setPath(this.transcoderPath),o=e.loadAsync("basis_transcoder.js"),A.setPath(this.transcoderPath),r=A.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([o,r]).then(([a,i])=>{const l=AA.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(AA.EngineFormat),"let _EngineType = "+JSON.stringify(AA.EngineType),"let _TranscoderFormat = "+JSON.stringify(AA.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(AA.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=i,this.workerPool.setWorkerCreator(()=>{const p=new Worker(this.workerSourceURL),y=this.transcoderBinary.slice(0);return p.postMessage({type:"init",config:this.workerConfig,transcoderBinary:y},[y]),p})}),ZA>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),ZA++}return this.transcoderPending}load(e,A,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const a=new Co(this.manager);a.setPath(this.path),a.setCrossOrigin(this.crossOrigin),a.setWithCredentials(this.withCredentials),a.setRequestHeader(this.requestHeader),a.setResponseType("arraybuffer"),a.load(e,i=>{this.parse(i,A,r)},o,r)}parse(e,A,o){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if($A.has(e))return $A.get(e).promise.then(A).catch(o);this._createTexture(e).then(r=>A?A(r):null).catch(o)}_createTextureFrom(e,A){const{type:o,error:r,data:{faces:a,width:i,height:l,format:c,type:p,dfdFlags:y}}=e;if(o==="error")return Promise.reject(r);let m;if(A.faceCount===6)m=new $l(a,c,p);else{const s=a[0].mipmaps;m=A.layerCount>1?new ag(s,i,l,A.layerCount,c,p):new rs(s,i,l,c,p)}return m.minFilter=a[0].mipmaps.length===1?At:Gr,m.magFilter=At,m.generateMipmaps=!1,m.needsUpdate=!0,m.colorSpace=Ul(A),m.premultiplyAlpha=!!(y&1),m}async _createTexture(e,A={}){const o=Og(new Uint8Array(e)),r=o.vkFormat===1000066e3&&o.dataFormatDescriptor[0].colorModel===167;if(!(o.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return zg(o);const a=A,i=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:a},[e])).then(l=>this._createTextureFrom(l.data,o));return $A.set(e,{promise:i}),i}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),ZA--}},Ht.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},Ht.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},Ht.EngineFormat={RGBAFormat:Ke,RGBA_ASTC_4x4_Format:MA,RGB_BPTC_UNSIGNED_Format:fg,RGBA_BPTC_Format:Eo,RGBA_ETC2_EAC_Format:ia,RGBA_PVRTC_4BPPV1_Format:Qo,RGBA_S3TC_DXT5_Format:Bo,RGB_ETC1_Format:Ig,RGB_ETC2_Format:ga,RGB_PVRTC_4BPPV1_Format:mg,RGBA_S3TC_DXT1_Format:po},Ht.EngineType={UnsignedByteType:Ce,HalfFloatType:mt,FloatType:Ot},Ht.BasisWorker=function(){let t,e,A;const o=_EngineFormat,r=_EngineType,a=_TranscoderFormat,i=_BasisFormat;self.addEventListener("message",function(E){const u=E.data;switch(u.type){case"init":t=u.config,l(u.transcoderBinary);break;case"transcode":e.then(()=>{try{const{faces:n,buffers:d,width:I,height:h,hasAlpha:C,format:w,type:S,dfdFlags:Q}=c(u.buffer);self.postMessage({type:"transcode",id:u.id,data:{faces:n,width:I,height:h,hasAlpha:C,format:w,type:S,dfdFlags:Q}},d)}catch(n){console.error(n),self.postMessage({type:"error",id:u.id,error:n.message})}})}});function l(E){e=new Promise(u=>{A={wasmBinary:E,onRuntimeInitialized:u},BASIS(A)}).then(()=>{A.initializeBasis(),A.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(E){const u=new A.KTX2File(new Uint8Array(E));function n(){u.close(),u.delete()}if(!u.isValid())throw n(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let d;if(u.isUASTC())d=i.UASTC;else if(u.isETC1S())d=i.ETC1S;else if(u.isHDR())d=i.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const I=u.getWidth(),h=u.getHeight(),C=u.getLayers()||1,w=u.getLevels(),S=u.getFaces(),Q=u.getHasAlpha(),D=u.getDFDFlags(),{transcoderFormat:k,engineFormat:G,engineType:g}=m(d,I,h,Q);if(!I||!h||!w)throw n(),new Error("THREE.KTX2Loader:	Invalid texture");if(!u.startTranscoding())throw n(),new Error("THREE.KTX2Loader: .startTranscoding failed");const v=[],b=[];for(let F=0;F<S;F++){const x=[];for(let T=0;T<w;T++){const N=[];let P,O;for(let q=0;q<C;q++){const K=u.getImageLevelInfo(T,q,F);F===0&&T===0&&q===0&&(K.origWidth%4!==0||K.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(P=K.origWidth,O=K.origHeight):(P=K.width,O=K.height);let V=new Uint8Array(u.getImageTranscodedSizeInBytes(T,q,0,k));const z=u.transcodeImage(V,T,q,F,k,0,-1,-1);if(g===r.HalfFloatType&&(V=new Uint16Array(V.buffer,V.byteOffset,V.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!z)throw n(),new Error("THREE.KTX2Loader: .transcodeImage failed.");N.push(V)}const W=B(N);x.push({data:W,width:P,height:O}),b.push(W.buffer)}v.push({mipmaps:x,width:I,height:h,format:G,type:g})}return n(),{faces:v,buffers:b,width:I,height:h,hasAlpha:Q,dfdFlags:D,format:G,type:g}}const p=[{if:"astcSupported",basisFormat:[i.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],engineType:[r.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],engineType:[r.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],engineType:[r.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],engineType:[r.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.ETC1],engineFormat:[o.RGB_ETC1_Format],engineType:[r.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],engineType:[r.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[i.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[o.RGB_BPTC_UNSIGNED_Format],engineType:[r.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[o.RGBAFormat,o.RGBAFormat],engineType:[r.UnsignedByteType,r.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[i.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[o.RGBAFormat],engineType:[r.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],y={[i.ETC1S]:p.filter(E=>E.basisFormat.includes(i.ETC1S)).sort((E,u)=>E.priorityETC1S-u.priorityETC1S),[i.UASTC]:p.filter(E=>E.basisFormat.includes(i.UASTC)).sort((E,u)=>E.priorityUASTC-u.priorityUASTC),[i.UASTC_HDR]:p.filter(E=>E.basisFormat.includes(i.UASTC_HDR)).sort((E,u)=>E.priorityHDR-u.priorityHDR)};function m(E,u,n,d){const I=y[E];for(let h=0;h<I.length;h++){const C=I[h];if(!(C.if&&!t[C.if])&&C.basisFormat.includes(E)&&!(d&&C.transcoderFormat.length<2)&&!(C.needsPowerOfTwo&&!(s(u)&&s(n))))return{transcoderFormat:C.transcoderFormat[d?1:0],engineFormat:C.engineFormat[d?1:0],engineType:C.engineType[0]}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function s(E){return E<=2?!0:(E&E-1)===0&&E!==0}function B(E){if(E.length===1)return E[0];let u=0;for(let I=0;I<E.length;I++){const h=E[I];u+=h.byteLength}const n=new Uint8Array(u);let d=0;for(let I=0;I<E.length;I++){const h=E[I];n.set(h,d),d+=h.byteLength}return n}},Gl=new Set([Ke,vo,sA,eA]),Pl=new Set([91]),Ao={109:Ke,103:sA,100:eA,97:Ke,83:sA,76:eA,91:Ke,43:Ke,37:Ke,22:sA,16:sA,15:eA,9:eA,123:vo,122:vo,152:ia,148:ga,153:gg,154:Eg,155:hg,156:jl,[kr]:MA,158:MA,157:MA,[_r]:wo,166:wo,165:wo,134:po,133:po,132:sa,131:sa,138:Bo,137:Bo,140:Zl,139:Kl,142:ng,141:Ag,146:Eo,145:Eo,[xr]:Qo,[Rr]:Qo,[Mr]:la,[Dr]:la},kt={109:Ot,103:Ot,100:Ot,97:mt,83:mt,76:mt,91:dg,43:Ce,37:Ce,22:Ce,16:Ce,15:Ce,9:Ce,123:tg,122:lg,152:Ce,148:Ce,153:Ce,154:Ce,155:Ce,156:Ce,[kr]:mt,158:Ce,157:Ce,[_r]:mt,166:Ce,165:Ce,134:Ce,133:Ce,132:Ce,131:Ce,138:Ce,137:Ce,140:Ce,139:Ce,142:Ce,141:Ce,146:Ce,145:Ce,[xr]:Ce,[Rr]:Ce,[Mr]:Ce,[Dr]:Ce}})))()}var Lr,Zt,Ki,Hl;function Ol(){return(Ol=oe((()=>{Lt(),Nl(),Lr="https://cdn.jsdelivr.net/npm/three@0.186.0/examples/jsm/libs/basis/",Zt=null,Ki=t=>({extensions:{has:e=>t.getExtension(e)!==null,get:e=>t.getExtension(e)}}),Hl=(t,e=Lr)=>{if(!t)return null;if(!Zt){const r=new Ht;r.setTranscoderPath(e),r.detectSupport(Ki(t)),Zt={loader:r,users:0}}const A=Zt;A.users+=1;let o=!1;return{loader:A.loader,release:()=>{o||(o=!0,A.users-=1,!(A.users>0||Zt!==A)&&(Zt=null,A.loader.dispose()))}}}})))()}var Yg=ql({CageIndicatorBadge:()=>is,KTX2_TRANSCODER_PATH:()=>Lr,RIPPLE_FIELD_METERS:()=>64,RIPPLE_RESOLUTION:()=>io,RIPPLE_WAVE_SPEED:()=>ra,RunoffWaterTuningPanel:()=>ml,acquireKtx2TextureLoader:()=>Hl,createBlendLayer:()=>ds,createFlowLayer:()=>zs,createI3sTilesPlugin:()=>Sl,createRippleSim:()=>aa,createRunoffWater:()=>cl,defaultRunoffWaterParams:()=>uo});function Wl(){return(Wl=oe((()=>{ss(),ms(),Js(),pl(),Fl(),Ol()})))()}var Vi,Jg,Kg,Vg,nt,Xi,wA,QA,ji,Xg,jg,$i,$g,Zi,Zg,eu,tu,Au,ou,es,ru;function au(){return(au=oe((()=>{Wl(),Vi=As(),yg(),bg(),zl(),Jg={pathFactor:8,speed:36,width:1,color:"#326C88",profile:[{zoom:16,fade:.8,maxAge:50},{zoom:17,fade:.83,maxAge:80},{zoom:18,fade:.86,maxAge:110},{zoom:19,fade:.89,maxAge:140},{zoom:20,fade:.92,maxAge:170},{zoom:21,fade:.95,maxAge:200}]},Kg={uvCorrection:{u:-1,v:-1},minZoom:16,animateWhileMoving:!0,opacity:1,viewportBuffer:1.3,debounceMs:250,occlusion:!0,altitudeM:0,levels:1,levelSpacingM:1,renderer:"canvas"},Vg=1024,nt=Object.values(Object.assign({"../../../../../cage/cage-submodule/src/mapping-addons/index.ts":Yg}))[0]??{},Xi="featureFlagNoCage",wA=()=>!!vg()[Xi],QA=nt.CageIndicatorBadge,ji=t=>wA()||!QA?null:Vi.createElement(QA,t),Xg=QA?ji:void 0,jg=nt.AssistantBridge,$i=nt.createBlendLayer,$g=()=>wA()?void 0:$i,Zi=nt.createFlowLayer,Zg=()=>wA()?void 0:Zi,nt.createI3sTilesPlugin&&Sg("i3s",nt.createI3sTilesPlugin),Fg(nt.acquireKtx2TextureLoader),eu=nt.createRippleSim,tu=nt.RIPPLE_RESOLUTION??1024,Au=nt.createRunoffWater,ou=nt.RunoffWaterTuningPanel,es=!!QA,ru=()=>{const t=wA();return es&&!t}})))()}export{jg as a,wA as c,ru as d,tu as i,$g as l,Kg as n,eu as o,Jg as r,au as s,Xg as t,Zg as u};
