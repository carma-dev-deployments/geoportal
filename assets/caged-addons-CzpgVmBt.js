import{n as ee,o as tg,r as Ag}from"./rolldown-runtime-BsfBoppg.js";import{n as aa}from"./vendor-maplibre-DXGTeEsb.js";import{Nt as og,t as Zs}from"./src-PdzFZdmE.js";import{O as na,T as el}from"./vendor-react-core-DNs74FRv.js";import{D as rg,E as ag,I as pt,N as ze,O as Do,P as Et,T as ng,j as ig,k as Ro,n as ia,v as ka,w as sg,x as PA,y as tl}from"./src-BAKn-KHn.js";import{t as lg,w as ug}from"./src-DrH3fYRn.js";import{$t as gg,A as cg,An as Ft,At as fg,C as zt,D as Al,Dn as hg,E as dg,En as mg,It as Bt,J as Ct,M as sa,On as Ur,Ot as Gr,Q as Ig,Qn as pg,Qt as Eg,R as Cg,Rt as Bg,S as Gt,T as wg,Tn as Qg,U as Jt,V as Mo,Vt as la,Wt as ol,Xn as pe,Yt as vg,Z as yg,Zn as bg,Zt as Sg,_ as Fg,_t as ua,a as Pt,an as _a,bn as nA,bt as Dg,cn as xo,dn as Rg,en as Mg,er as xg,fn as kg,g as fA,gn as hA,gt as ot,hn as La,in as ko,j as Kt,kn as rl,kt as uo,ln as _o,mn as _g,nn as NA,nr as xA,on as Ta,or as fo,pn as Ua,q as Lg,rn as Lo,rr as kA,sn as To,tn as Ve,tr as Le,un as Uo,w as Tg,wn as Ug,xn as Ga,yt as Gg}from"./three.module-DralSTXQ.js";import{Or as Pg,jr as Ng}from"./src-VogC8nYa.js";import{o as Og,t as Hg}from"./src-DXmWypl_.js";import{r as Wg,t as qg}from"./src-CK6GBaus.js";import{b as zg,w as Yg,x as Jg}from"./three-tiles-runtime-BcmKQBwN.js";var dA,Pa,Na,al;function nl(){return(nl=ee((()=>{Hg(),dA=el(),Pa="topright",Na=100,al=({config:t})=>{const e=t?.position??Pa,A=t?.order??Na;return dA.jsx(Og,{position:e,order:A,children:dA.jsxs("div",{style:{background:"rgba(0, 0, 0, 0.8)",borderRadius:"6px",boxShadow:"0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",color:"#ffffff",outline:"1px solid rgba(255, 255, 255, 0.1)",outlineOffset:"-1px",padding:"6px 10px",pointerEvents:"auto"},children:[dA.jsx("div",{style:{fontSize:"10px",fontWeight:600,letterSpacing:"0.09em",lineHeight:1},children:"cage"}),dA.jsx("div",{style:{fontFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",fontSize:"11px",lineHeight:1,marginTop:"4px"},children:"opened"})]})})}})))()}function Kg(t,e){const A=[];for(let o=0;o<t;o++)A.push(new Float64Array(e));return A}function Vg(t,e,A){const o=t[e];t[e]=t[A],t[A]=o}function Xg(t,e){const A=t.length;let o=0,r=0;for(;o<A&&r<=A;){let a=0,i=-1/0;for(let l=o;l<A;l++){const c=Math.abs(t[l][r]);c>i&&(a=l,i=c)}if(t[a][r]===0)r++;else{Vg(t,o,a);for(let l=o+1;l<A;l++){const c=t[l][r]/t[o][r];t[l][r]=0;for(let E=r+1;E<=A;E++)t[l][E]-=t[o][E]*c}o++,r++}}for(let a=A-1;a>=0;a--){let i=0;t[a][a]&&(i=t[a][A]/t[a][a]),e[a]=i;for(let l=a-1;l>=0;l--)t[l][A]-=t[l][a]*i,t[l][a]=0}return e}var il;function sl(){return(sl=ee((()=>{il=class{xs;ys;ks;constructor(t,e){this.xs=t,this.ys=e,this.ks=this.getNaturalKs(new Float64Array(t.length))}getNaturalKs(t){const{xs:e,ys:A}=this,o=e.length-1,r=Kg(o+1,o+2);for(let a=1;a<o;a++)r[a][a-1]=1/(e[a]-e[a-1]),r[a][a]=2*(1/(e[a]-e[a-1])+1/(e[a+1]-e[a])),r[a][a+1]=1/(e[a+1]-e[a]),r[a][o+1]=3*((A[a]-A[a-1])/((e[a]-e[a-1])*(e[a]-e[a-1]))+(A[a+1]-A[a])/((e[a+1]-e[a])*(e[a+1]-e[a])));return r[0][0]=2/(e[1]-e[0]),r[0][1]=1/(e[1]-e[0]),r[0][o+1]=3*(A[1]-A[0])/((e[1]-e[0])*(e[1]-e[0])),r[o][o-1]=1/(e[o]-e[o-1]),r[o][o]=2/(e[o]-e[o-1]),r[o][o+1]=3*(A[o]-A[o-1])/((e[o]-e[o-1])*(e[o]-e[o-1])),Xg(r,t)}getIndexBefore(t){let e=0,A=this.xs.length,o=0;for(;e<A;)o=Math.floor((e+A)/2),this.xs[o]<t&&o!==e?e=o:this.xs[o]>=t&&o!==A?A=o:A=e;return e+1}at(t){const e=this.getIndexBefore(t),A=(t-this.xs[e-1])/(this.xs[e]-this.xs[e-1]),o=this.ks[e-1]*(this.xs[e]-this.xs[e-1])-(this.ys[e]-this.ys[e-1]),r=-this.ks[e]*(this.xs[e]-this.xs[e-1])+(this.ys[e]-this.ys[e-1]);return(1-A)*this.ys[e-1]+A*this.ys[e]+A*(1-A)*(o*(1-A)+r*A)}}})))()}var Oa,Go,Ha,Wa,Po,Pr,ll;function ga(){return(ga=ee((()=>{sl(),Oa=[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],Go=[.85,.9,.96,1.01,1.04,1.05,1.04,1.01,.96,.9,.85],Ha=new il(Oa,Go),Wa=Go[0],Po=(t,e,A)=>{const o=(t-e*A)/A;let r;return o<0?r=0:o<=1?r=o:o<=2?r=1-(o-1):r=0,r*Ha.at(r)/Wa},Pr=(t,e)=>{const A=Math.round((t-e/2)/e),o=A+1;return{layerIndex0:A,layerIndex1:o,opacity0:Po(t,A-1,e),opacity1:Po(t,o-1,e)}},ll=(t,e)=>(t-1)*e})))()}var No,Oo,qa,za,ul;function cl(){return(cl=ee((()=>{No=6378137,Oo=(t,e)=>[t*Math.PI*No/180,No*Math.log(Math.tan(Math.PI/4+Math.max(Math.min(e,89.999999),-89.999999)*Math.PI/360))],qa=(t,e,A)=>{const o=t.srs==="EPSG:3857"||t.srs==="EPSG:900913",[r,a]=o?Oo(A.west,A.south):[A.west,A.south],[i,l]=o?Oo(A.east,A.north):[A.east,A.north],c=t.version==="1.3.0"?"crs":"srs",E=new URLSearchParams({request:"GetMap",service:"WMS",version:t.version,[c]:t.srs,bbox:`${r},${a},${i},${l}`,width:String(Math.round(A.width)),height:String(Math.round(A.height)),layers:e,styles:t.styles,format:t.format,transparent:String(t.transparent)}),Q=t.url.includes("?")?"&":"?";return t.url+Q+E.toString()},za=async t=>{const e=await fetch(t,{mode:"cors"});if(!e.ok)throw new Error(`GetMap HTTP ${e.status}`);return e.blob()},ul=class gl{conf;fetchFrame;onFrame;onReload;onError;frames;generation=0;loaded=0;destroyed=!1;queue=[];inFlight=0;static MAX_CONCURRENT=6;constructor({conf:e,fetchFrame:A=za,onFrame:o,onReload:r,onError:a}){this.conf=e,this.fetchFrame=A,this.onFrame=o,this.onReload=r,this.onError=a,this.frames=new Array(e.layers.length).fill(void 0)}get total(){return this.conf.layers.length}get loadedCount(){return this.loaded}get(e){return this.frames[e]}reload(e,A=[]){if(this.destroyed)return;const o=++this.generation;this.releaseFrames(),this.frames=new Array(this.conf.layers.length).fill(void 0),this.loaded=0,this.onReload?.(this.total);const r=this.conf.layers.length,a=[];for(const i of A)i>=0&&i<r&&!a.includes(i)&&a.push(i);for(let i=0;i<r;i++)a.includes(i)||a.push(i);this.queue=a.map(i=>({url:qa(this.conf,this.conf.layers[i],e),index:i,generation:o})),this.pump()}pump(){for(;this.inFlight<gl.MAX_CONCURRENT&&this.queue.length>0;){const e=this.queue.shift();if(!e)return;this.inFlight++,this.loadFrame(e.url,e.index,e.generation).finally(()=>{this.inFlight--,this.destroyed||this.pump()})}}async loadFrame(e,A,o){try{const r=await this.fetchFrame(e);if(o!==this.generation||this.destroyed)return;const a=await createImageBitmap(r);if(o!==this.generation||this.destroyed){a.close();return}this.frames[A]=a,this.loaded++,this.onFrame?.(A,this.loaded,this.total)}catch(r){if(o!==this.generation||this.destroyed)return;this.onError?.(A,r)}}releaseFrames(){for(const e of this.frames)e?.close()}destroy(){this.destroyed=!0,this.generation++,this.queue=[],this.releaseFrames(),this.frames=[],this.loaded=0}}})))()}var fl;function hl(){return(hl=ee((()=>{ga(),cl(),fl=({map:t,wmsUrl:e,layers:A,styles:o,intermediateValuesCount:r=20,format:a="image/png",version:i="1.1.1",transparent:l=!0,srs:c="EPSG:3857",opacity:E=1,viewportBuffer:Q=1.5,beforeId:d,id:s=`cage-wms-blend-${Math.random().toString(36).slice(2,10)}`,fetchFrame:p,onFrameLoaded:C,onFramesReset:g,onError:n})=>{const m=`${s}-source`,I=`${s}-layer`,h={url:e,layers:A,styles:o,format:a,version:i,transparent:l,srs:c},B=document.createElement("canvas"),w=B.getContext("2d");if(!w)throw new Error("createBlendLayer: no 2d context");let S=0,v=!1,D,k=E,G=!0;const u=()=>G?k:0,y=()=>{t.getLayer(I)&&t.setPaintProperty(I,"raster-opacity",u())};let b,F;const x=new ul({conf:h,fetchFrame:p,onFrame:(R,J,te)=>{F&&K()?z():V(),C?.(J,te)},onReload:R=>g?.(R),onError:n}),T=()=>{const R=t.getBounds(),J=t.getCanvas();return{west:R.getWest(),south:R.getSouth(),east:R.getEast(),north:R.getNorth(),width:J.clientWidth,height:J.clientHeight}},N=Math.max(1,Q),P=R=>{const J=(R.east-R.west)*(N-1)/2,te=(R.north-R.south)*(N-1)/2;return{west:R.west-J,east:R.east+J,south:Math.max(R.south-te,-85),north:Math.min(R.north+te,85),width:Math.round(R.width*N),height:Math.round(R.height*N)}},H=(R,J)=>{if(!R||J.west<R.west||J.east>R.east||J.south<R.south||J.north>R.north)return!1;const te=(R.east-R.west)/R.width,Ae=(J.east-J.west)/J.width;return Math.abs(te-Ae)<=te*.001},W=()=>{const R=t.getSource(m);R&&(R.play(),D!==void 0&&cancelAnimationFrame(D),D=requestAnimationFrame(()=>{D=requestAnimationFrame(()=>{D=void 0,t.getSource(m)?.pause()})}))},q=()=>{const{layerIndex0:R,layerIndex1:J,opacity0:te,opacity1:Ae}=Pr(S,r),ue=[];return R>=0&&te>0&&ue.push(R),J<A.length&&Ae>0&&ue.push(J),ue},K=()=>q().every(R=>!!x.get(R)),V=()=>{if(v||F)return;const{layerIndex0:R,layerIndex1:J,opacity0:te,opacity1:Ae}=Pr(S,r),ue=R>=0&&te>0,de=J<A.length&&Ae>0,fe=ue?x.get(R):void 0,he=de?x.get(J):void 0;ue&&!fe||de&&!he||(w.clearRect(0,0,B.width,B.height),fe&&(w.globalAlpha=Math.min(te,1),w.drawImage(fe,0,0,B.width,B.height)),he&&(w.globalAlpha=Math.min(Ae,1),w.drawImage(he,0,0,B.width,B.height)),w.globalAlpha=1,W())},z=()=>{v||!F||(b=F,F=void 0,B.width=Math.round(b.width),B.height=Math.round(b.height),t.getSource(m)?.setCoordinates($(b)),V())},$=R=>[[R.west,R.north],[R.east,R.north],[R.east,R.south],[R.west,R.south]],f=()=>{if(v)return;const R=T();R.width===0||R.height===0||H(b,R)&&!F||F&&H(F,R)||(F=P(R),x.reload(F,q()))},Z=()=>{if(v||!t.getStyle())return;const R=T();R.width===0||R.height===0||(t.getSource(m)||(b||(b=P(R),B.width=Math.max(1,Math.round(b.width)),B.height=Math.max(1,Math.round(b.height)),x.reload(b,q())),t.addSource(m,{type:"canvas",canvas:B,coordinates:$(b),animate:!1})),t.getLayer(I)||t.addLayer({id:I,type:"raster",source:m,paint:{"raster-opacity":u(),"raster-opacity-transition":{duration:0,delay:0},"raster-fade-duration":0}},d),H(b,R)?V():f())};return t.on("moveend",f),t.on("resize",f),t.on("styledata",Z),Z(),{setPosition:R=>{S=R,F&&K()?z():V()},getMaxPosition:()=>ll(A.length,r),setOpacity:R=>{v||(k=Math.max(0,Math.min(R,1)),y())},setVisible:R=>{v||G===R||(G=R,y())},getLoadedCount:()=>x.loadedCount,destroy:()=>{v||(v=!0,D!==void 0&&cancelAnimationFrame(D),t.off("moveend",f),t.off("resize",f),t.off("styledata",Z),t.getLayer(I)&&t.removeLayer(I),t.getSource(m)&&t.removeSource(m),x.destroy())}}}})))()}function dl(){return(dl=ee((()=>{hl(),ga()})))()}var qe,Ho,Ne,Ya,Ja,ml;function Il(){return(Il=ee((()=>{qe={imageWidth:256,imageLength:257,bitsPerSample:258,compression:259,stripOffsets:273,samplesPerPixel:277,rowsPerStrip:278,stripByteCounts:279,planarConfiguration:284,predictor:317,tileWidth:322,tileLength:323,tileOffsets:324,sampleFormat:339,modelPixelScale:33550,modelTiepoint:33922,gdalNoData:42113},Ho={1:1,2:1,3:2,4:4,5:8,6:1,7:1,8:2,9:4,10:8,11:4,12:8},Ne=t=>{throw new Error(`[flow-field tiff] ${t}`)},Ya=(t,e,A)=>{const o=Ho[e.type]??Ne(`unknown field type ${e.type}`),r=new Array(e.count);for(let a=0;a<e.count;a++){const i=e.offset+a*o;switch(e.type){case 1:case 2:case 7:r[a]=t.getUint8(i);break;case 3:r[a]=t.getUint16(i,A);break;case 4:r[a]=t.getUint32(i,A);break;case 6:r[a]=t.getInt8(i);break;case 8:r[a]=t.getInt16(i,A);break;case 9:r[a]=t.getInt32(i,A);break;case 11:r[a]=t.getFloat32(i,A);break;case 12:r[a]=t.getFloat64(i,A);break;case 5:r[a]=t.getUint32(i,A)/t.getUint32(i+4,A);break;case 10:r[a]=t.getInt32(i,A)/t.getInt32(i+4,A);break;default:Ne(`unhandled field type ${e.type}`)}}return r},Ja=(()=>{const t=new Uint16Array([1]);return new Uint8Array(t.buffer)[0]===1})(),ml=t=>{const e=new DataView(t);t.byteLength<8&&Ne("response too short to be a TIFF");const A=e.getUint16(0,!1);A!==18761&&A!==19789&&Ne("not a TIFF: bad byte-order mark");const o=A===18761,r=e.getUint16(2,o);r===43&&Ne("BigTIFF is not supported"),r!==42&&Ne(`not a TIFF: magic ${r}`);const a=e.getUint32(4,o),i=e.getUint16(a,o),l=new Map;for(let q=0;q<i;q++){const K=a+2+q*12,V=e.getUint16(K,o),z=e.getUint16(K+2,o),$=e.getUint32(K+4,o),f=(Ho[z]??1)*$<=4;l.set(V,{type:z,count:$,offset:f?K+8:e.getUint32(K+8,o),inline:f})}const c=q=>{const K=l.get(q);return K?Ya(e,K,o):void 0},E=(q,K)=>{const V=c(q);return V&&V.length>0?V[0]:K!==void 0?K:Ne(`required tag ${q} missing`)};(l.has(qe.tileWidth)||l.has(qe.tileOffsets))&&Ne("tiled TIFF is not supported, expected strips");const Q=E(qe.compression,1);Q!==1&&Ne(`compression ${Q} is not supported, expected 1 (none)`);const d=E(qe.predictor,1);d!==1&&Ne(`predictor ${d} is not supported`);const s=E(qe.samplesPerPixel,1);s!==1&&Ne(`${s} samples per pixel, expected 1`);const p=E(qe.planarConfiguration,1);p!==1&&Ne(`planar configuration ${p} is not supported`);const C=E(qe.bitsPerSample),g=E(qe.sampleFormat,1);(C!==32||g!==3)&&Ne(`expected 32-bit IEEE float samples, got ${C}-bit sample format ${g}`);const n=E(qe.imageWidth),m=E(qe.imageLength),I=E(qe.rowsPerStrip,m),h=c(qe.stripOffsets)??Ne("no strip offsets"),B=c(qe.stripByteCounts)??Ne("no strip byte counts");h.length!==B.length&&Ne("strip offset and byte-count arrays differ in length");const w=new Float32Array(n*m),S=o===Ja;for(let q=0;q<h.length;q++){const K=h[q],V=B[q],z=q*I*n,$=Math.min(V/4,w.length-z);if(!($<=0))if(S&&K%4===0)w.set(new Float32Array(t,K,$),z);else for(let f=0;f<$;f++)w[z+f]=e.getFloat32(K+f*4,o)}const v=c(qe.modelTiepoint),D=c(qe.modelPixelScale);(!v||v.length<6||!D||D.length<2)&&Ne("no georeferencing: ModelTiepoint or ModelPixelScale missing");const[k,G,,u,y]=v,[b,F]=D,x=u-k*b,T=y+G*F,N=x+n*b,P=T-m*F;let H=null;const W=l.get(qe.gdalNoData);if(W){let q="";for(let V=0;V<W.count;V++){const z=e.getUint8(W.offset+V);if(z===0)break;q+=String.fromCharCode(z)}const K=Number.parseFloat(q);Number.isFinite(K)&&(H=K)}return{data:w,width:n,height:m,bbox:[x,P,N,T],noData:H}}})))()}var pl,Ka,Nr,OA,Va,Or,El,Dt,Cl,Hr,ca;function jt(){return(jt=ee((()=>{Il(),pl=({service:t,scenario:e,component:A,west:o,south:r,east:a,north:i,layerPostfix:l=""})=>{const c=`docs/${e}${A}84${l}.tif`;return`${t}/gdalProcessor?${new URLSearchParams({REQUEST:"translate",SRS:"EPSG:4326",BBOX:`${o},${i},${a},${r}`,LAYERS:c,FORMAT:"image/tiff"}).toString()}`},Ka=async(t,e)=>{const A=await fetch(t,{signal:e});if(!A.ok)throw new Error(`gdalProcessor HTTP ${A.status}`);return A.arrayBuffer()},Nr=async(t,e,A=Ka)=>{const o=await A(t,e),{data:r,width:a,height:i,bbox:l,noData:c}=ml(o);return{data:r,width:a,height:i,bbox:l,noData:c}},OA=111320,Va=Math.PI/180,Or={u:-1,v:-1},El=(t,e,A=Or)=>{const{data:o,width:r,height:a,bbox:i}=t,{data:l}=e,[c,E,Q,d]=i,s=(c+Q)/2,p=(E+d)/2,C=Math.cos(p*Va)*OA,g=(Q-c)*C,n=(d-E)*OA,m=g/r,I=n/a,h=(m+I)/2,B=o.length,w=new Float32Array(B),S=new Float32Array(B),v=new Uint8Array(B),D=t.noData,k=e.noData,G=A.u,u=-A.v;for(let y=0;y<B;y++){const b=o[y],F=l[y],x=Number.isFinite(b)&&Number.isFinite(F)&&b!==D&&F!==k;v[y]=x?1:0,w[y]=x?b*G:0,S[y]=x?F*u:0}return{width:r,height:a,cellSize:h,cellSizeX:m,cellSizeY:I,widthM:g,heightM:n,origin:[s,p],mPerDegLon:C,mPerDegLat:OA,crs:"EPSG:4326",bbox:i,vxData:w,vyData:S,hasData:v}},Dt=(t,e,A)=>({x:(e-t.origin[0])*t.mPerDegLon,z:(t.origin[1]-A)*t.mPerDegLat}),Cl=(t,e,A)=>[t.origin[0]+e/t.mPerDegLon,t.origin[1]-A/t.mPerDegLat],Hr=(t,e,A)=>{const{width:o,height:r,widthM:a,heightM:i,vxData:l,vyData:c,hasData:E}=t,Q=(e+a/2)/(a/o),d=(A+i/2)/(i/r),s=Math.floor(Q),p=Math.floor(d);if(s<0||s>=o||p<0||p>=r)return null;const C=p*o+s;if(!E[C])return null;if(s<o-1&&p<r-1){const g=C+1,n=C+o,m=n+1;if(E[g]&&E[n]&&E[m]){const I=Q-s,h=d-p,B=w=>w[C]*(1-I)*(1-h)+w[g]*I*(1-h)+w[n]*(1-I)*h+w[m]*I*h;return{vx:B(l),vz:B(c)}}}return{vx:l[C],vz:c[C]}},ca=t=>{let e=0;for(let A=0;A<t.hasData.length;A++)e+=t.hasData[A];return e/t.hasData.length}})))()}var Xa,Wo,HA,ja,yt,$a,Za,en,fa;function ha(){return(ha=ee((()=>{jt(),Xa=(t,e)=>{const A=(t.west+t.east)/2,o=(t.south+t.north)/2,r=(t.east-t.west)/2*e,a=(t.north-t.south)/2*e;return{west:A-r,south:o-a,east:A+r,north:o+a}},Wo=(t,e)=>t.west<=e.west&&t.east>=e.east&&t.south<=e.south&&t.north>=e.north,HA=t=>{const e=t.getBounds();return{west:e.getWest(),south:e.getSouth(),east:e.getEast(),north:e.getNorth()}},ja=4,yt=new Map,$a=(t,e=Or)=>JSON.stringify([t.u,t.v,e.u,e.v]),Za=t=>{const e=yt.get(t);return e&&(yt.delete(t),yt.set(t,e)),e},en=(t,e)=>{for(yt.delete(t),yt.set(t,e);yt.size>ja;)yt.delete(yt.keys().next().value)},fa=t=>{const{map:e,service:A,scenario:o,layerPostfix:r="",uvCorrection:a,minZoom:i,viewportBuffer:l,debounceMs:c,onRaster:E,onActiveChange:Q,onLoadingChange:d,onError:s,fetchBuffer:p,preload:C}=t;let g=!1,n=e.getZoom()>=i,m=null,I=0,h=null,B=null,w=null,S=!1,v=!1;const D=C?$a(C,a):null,k=x=>{x!==n&&(n=x,Q?.(x))},G=async x=>{I+=1;const T=I;h?.abort();const N=new AbortController;h=N,d?.(!0),x||(S=!0);try{const P=x?void 0:Za(D);if(P){if(await Promise.resolve(),g||T!==I)return;w=P,m=P.box,E(P.raster)}else{const H=V=>x?pl({service:A,scenario:o,component:V,layerPostfix:r,...x}):C[V],[W,q]=await Promise.all([Nr(H("u"),N.signal,p),Nr(H("v"),N.signal,p)]);if(g||T!==I)return;const K=El(W,q,a);if(x)m=x;else{const[V,z,$,f]=W.bbox;w={raster:K,box:{west:V,south:z,east:$,north:f}},en(D,w),m=w.box}E(K)}}catch(P){if(g||T!==I||P.name==="AbortError")return;x||(v=!0),s?.(P)}finally{x||(S=!1),T===I&&(h=null,d?.(!1))}!x&&!g&&T===I&&y()},u=()=>m!==null&&(!A||Wo(m,HA(e))),y=()=>{if(g)return;const x=e.getZoom()>=i;if(k(x),!!x&&!u()){if(C&&!w&&!v){S||G(null);return}if(w&&(!A||Wo(w.box,HA(e)))){m=w.box,E(w.raster);return}A&&G(Xa(HA(e),l))}},b=()=>{B!==null&&window.clearTimeout(B),B=window.setTimeout(()=>{B=null,y()},c)},F=()=>k(e.getZoom()>=i);return e.on("moveend",b),e.on("zoomend",b),e.on("zoom",F),y(),Q?.(n),{isActive:()=>n,isCovered:u,refresh:()=>{m=null,y()},destroy:()=>{g=!0,B!==null&&window.clearTimeout(B),h?.abort(),e.off("moveend",b),e.off("zoomend",b),e.off("zoom",F)}}}})))()}var Bl,wt;function GA(){return(GA=ee((()=>{Bl=(t,e)=>{if(t.length!==4||e.length!==4)return null;const A=[];for(let r=0;r<4;r++){const[a,i]=t[r],[l,c]=e[r];A.push([a,i,1,0,0,0,-l*a,-l*i,l]),A.push([0,0,0,a,i,1,-c*a,-c*i,c])}for(let r=0;r<8;r++){let a=r;for(let l=r+1;l<8;l++)Math.abs(A[l][r])>Math.abs(A[a][r])&&(a=l);if(Math.abs(A[a][r])<1e-12)return null;if(a!==r){const l=A[r];A[r]=A[a],A[a]=l}const i=A[r][r];for(let l=0;l<8;l++){if(l===r)continue;const c=A[l][r]/i;if(c!==0)for(let E=r;E<9;E++)A[l][E]-=c*A[r][E]}}const o=new Float64Array(9);for(let r=0;r<8;r++)o[r]=A[r][8]/A[r][r];return o[8]=1,o},wt=(t,e,A,o,r)=>{const a=t[6]*e+t[7]*A+t[8];return o[r]=(t[0]*e+t[1]*A+t[2])/a,o[r+1]=(t[3]*e+t[4]*A+t[5])/a,a}})))()}var Xt,_A,Zt,tn,Eo,da,mA,ho,qo,LA,ma,TA,Ia,pa;function cA(){return(cA=ee((()=>{jt(),GA(),Xt=4e4,_A={pathFactor:8,speed:36,width:1,color:"#326C88",profile:[{zoom:16,fade:.8,maxAge:50},{zoom:17,fade:.83,maxAge:80},{zoom:18,fade:.86,maxAge:110},{zoom:19,fade:.89,maxAge:140},{zoom:20,fade:.92,maxAge:170},{zoom:21,fade:.95,maxAge:200}]},Zt=(t,e,A)=>t+(e-t)*A,tn=(t,e,A)=>t>0&&e>0?t*Math.pow(e/t,A):Zt(t,e,A),Eo=(t,e,A=_A)=>{const o=i=>({fade:i.fade,maxAge:i.maxAge,pathFactor:i.pathFactor??A.pathFactor,speed:i.speed??A.speed,width:i.width??A.width});if(t.length===0)return{fade:.9,maxAge:100,...A};const r=[...t].sort((i,l)=>i.zoom-l.zoom);if(e<=r[0].zoom)return o(r[0]);const a=r[r.length-1];if(e>=a.zoom)return o(a);for(let i=1;i<r.length;i++){const l=r[i];if(e>l.zoom)continue;const c=o(r[i-1]),E=o(r[i]),Q=(e-r[i-1].zoom)/(l.zoom-r[i-1].zoom);return{fade:Zt(c.fade,E.fade,Q),maxAge:Zt(c.maxAge,E.maxAge,Q),pathFactor:tn(c.pathFactor,E.pathFactor,Q),speed:Zt(c.speed,E.speed,Q),width:Zt(c.width,E.width,Q)}}return o(a)},da=(t,e,A)=>{const{width:o,height:r,widthM:a,heightM:i,cellSizeX:l,cellSizeY:c,hasData:E}=t,Q=Math.max(0,Math.min(o,Math.floor(e.x0))),d=Math.max(0,Math.min(o,Math.ceil(e.x1))),s=Math.max(0,Math.min(r,Math.floor(e.z0))),p=Math.max(0,Math.min(r,Math.ceil(e.z1))),C=[];for(let g=s;g<p;g++){const n=g*o,m=(g+.5)*c-i/2;for(let I=Q;I<d;I++)E[n+I]&&(A&&!A((I+.5)*l-a/2,m)||C.push(n+I))}return Int32Array.from(C)},mA=1/0,ho=t=>{const e=Math.max(0,Math.min(Math.round(t),Xt));return{count:e,x:new Float32Array(e),z:new Float32Array(e),screen:new Float32Array(e*2),age:new Float32Array(e),segments:new Float32Array(e*4),segmentCount:0}},qo=(t,e,A,o)=>{const{validCells:r,raster:a,toScreen:i,maxAge:l}=e;if(r.length===0)return!1;const c=r[Math.random()*r.length|0],{width:E,widthM:Q,heightM:d,cellSizeX:s,cellSizeY:p}=a,C=c%E,g=c/E|0,n=(C+Math.random())*s-Q/2,m=(g+Math.random())*p-d/2;return t.x[A]=n,t.z[A]=m,wt(i,n,m,t.screen,A*2),t.age[A]=o?Math.random()*l:0,!0},LA=(t,e,A)=>{for(let o=Math.max(0,A);o<t.count;o++)qo(t,e,o,!0)||(t.age[o]=mA)},ma=(t,e)=>{const A=ho(e),o=Math.min(t.count,A.count);return A.x.set(t.x.subarray(0,o)),A.z.set(t.z.subarray(0,o)),A.screen.set(t.screen.subarray(0,o*2)),A.age.set(t.age.subarray(0,o)),A.age.fill(mA,o),A},TA=(t,e)=>{const{x:A,z:o,screen:r}=t;for(let a=0;a<t.count;a++)wt(e,A[a],o[a],r,a*2)},Ia=(t,e,A)=>{const o=e.origin[0]-A.origin[0],r=e.origin[1]-A.origin[1],{x:a,z:i}=t;for(let l=0;l<t.count;l++){const c=o+a[l]/e.mPerDegLon,E=r-i[l]/e.mPerDegLat;a[l]=c*A.mPerDegLon,i[l]=-E*A.mPerDegLat}},pa=(t,e,A)=>{const{raster:o,toScreen:r,metresPerFrameMps:a,maxAge:i}=e,{x:l,z:c,screen:E,age:Q,segments:d}=t,s=e.screenWidth,p=e.screenHeight,C=a*A;let g=0,n=0,m=0,I=0;for(let h=0;h<t.count;h++){if(Q[h]>=i&&!qo(t,e,h,!1))continue;const B=Hr(o,l[h],c[h]);if(B===null){Q[h]=mA;continue}const w=l[h]+B.vx*C,S=c[h]+B.vz*C;if(Hr(o,w,S)===null){Q[h]=mA;continue}const v=h*2,D=E[v],k=E[v+1];wt(r,w,S,E,v);const G=E[v],u=E[v+1];l[h]=w,c[h]=S,Q[h]+=A;const y=Math.hypot(B.vx,B.vz);if(m+=y,y>I&&(I=y),n+=1,D<0&&G<0||k<0&&u<0||D>s&&G>s||k>p&&u>p)continue;const b=g*4;d[b]=D,d[b+1]=k,d[b+2]=G,d[b+3]=u,g+=1}return t.segmentCount=g,{count:n,meanSpeed:n>0?m/n:0,maxSpeed:I}}})))()}var An,wl;function Ql(){return(Ql=ee((()=>{An=262144,wl=t=>{let e=null,A=0,o=0,r=1,a=0,i=0;const l=(c,E)=>{const Q=E*a+c;let d=e[Q];return d!==d&&(d=t(A+c*r,o+E*r),Number.isFinite(d)||(d=0),e[Q]=d),d};return{at:(c,E)=>{if(!e)return 0;const Q=Math.max(0,Math.min(a-1,(c-A)/r)),d=Math.max(0,Math.min(i-1,(E-o)/r)),s=Math.min(a-2,Math.floor(Q)),p=Math.min(i-2,Math.floor(d)),C=Q-s,g=d-p,n=l(s,p)*(1-C)+l(s+1,p)*C,m=l(s,p+1)*(1-C)+l(s+1,p+1)*C;return n*(1-g)+m*g},cover:(c,E)=>{const Q=c.maxX-c.minX,d=c.maxY-c.minY;if(!(Q>0)||!(d>0)||!(E>0))return;const s=Math.max(E,Math.sqrt(Q*d/An));e&&c.minX>=A&&c.minY>=o&&c.maxX<=A+(a-1)*r&&c.maxY<=o+(i-1)*r&&r<=s*1.5&&r>=s/4||(r=s,A=c.minX,o=c.minY,a=Math.max(2,Math.ceil(Q/r)+1),i=Math.max(2,Math.ceil(d/r)+1),e=new Float32Array(a*i).fill(NaN))},invalidate:()=>{e?.fill(NaN)}}}})))()}var WA,on,rn,an,zo,Ea;function Ca(){return(Ca=ee((()=>{WA=aa(),Ql(),on=500,rn=2,an=8,zo=.25,Ea=(t,e)=>{let A=null,o=1,r=!1,a=0,i=!1,l=0;const c=wl((s,p)=>{const C=t.terrain;if(!C||!A)return 0;const g=new WA.MercatorCoordinate(A.x+s*o,A.y+p*o,0).toLngLat();return C.getElevationForLngLatZoom(g,a)}),E=s=>{const p=A,C=WA.MercatorCoordinate.fromLngLat(s,0);return[(C.x-p.x)/o,(C.y-p.y)/o]},Q=()=>{c.invalidate(),e()},d=s=>{!r||!s.tile||s.sourceId===t.getTerrain()?.source&&(i=!0)};return t.on("terrain",Q),t.on("sourcedata",d),{anchorAt:s=>{A||(A=WA.MercatorCoordinate.fromLngLat(s,0),o=A.meterInMercatorCoordinateUnits())},hasAnchor:()=>A!==null,metresOf:E,heightAt:(s,p)=>r?c.at(s,p):0,cover:(s,p)=>{const C=t.terrain;if(r=!!C,!C||!A)return;a=Math.min(Math.floor(t.getZoom()),C.tileManager.maxzoom);const g=t.getBounds(),n=[E(g.getNorthWest()),E(g.getNorthEast()),E(g.getSouthEast()),E(g.getSouthWest())],m=Math.min(...n.map(v=>v[0])),I=Math.max(...n.map(v=>v[0])),h=Math.min(...n.map(v=>v[1])),B=Math.max(...n.map(v=>v[1])),w=(I-m)*zo,S=(B-h)*zo;c.cover({minX:Math.max(m-w,s.minX),maxX:Math.min(I+w,s.maxX),minY:Math.max(h-S,s.minY),maxY:Math.min(B+S,s.maxY)},Math.max(rn,an*p))},refresh:s=>{i&&s-l>=on&&(i=!1,l=s,c.invalidate())},composeMatrix:(s,p)=>{const C=A,g=o,n=p;for(let m=0;m<4;m++)s[m]=n[m]*g,s[4+m]=n[4+m]*g,s[8+m]=n[8+m]*g,s[12+m]=n[m]*C.x+n[4+m]*C.y+n[12+m]},destroy:()=>{t.off("terrain",Q),t.off("sourcedata",d)}}}})))()}var nn,jg,Ba,wa,Qa,lA,sn,va;function ya(){return(ya=ee((()=>{nn=.03,jg=240,Ba=1e6,wa=t=>Math.min(240,Math.log(nn)/Math.log(t)),Qa=t=>typeof WebGL2RenderingContext<"u"&&t.getCanvas().getContext("webgl2")instanceof WebGL2RenderingContext,lA=t=>{const e=document.createElement("canvas");e.width=1,e.height=1;const A=e.getContext("2d",{willReadFrequently:!0});if(!A)return[1,1,1,1];A.fillStyle=t,A.fillRect(0,0,1,1);const[o,r,a,i]=A.getImageData(0,0,1,1).data;return[o/255,r/255,a/255,i/255]},sn=(t,e)=>{const A=t.getLayer(e);return A?A.type==="fill-extrusion"?!0:A.type!=="custom"?!1:A.implementation?.renderingMode!=="2d":!1},va=(t,e)=>{if(t.style)try{if(!t.getLayer(e.id)){t.addLayer(e);return}const A=t.getLayersOrder();A.slice(A.indexOf(e.id)+1).some(o=>sn(t,o))&&t.moveLayer(e.id)}catch(A){console.warn("[FLOW FIELD] placing the particle layer failed",A)}}})))()}var $g,Zg,xt,Yo,ln,un,ba;function Sa(){return(Sa=ee((()=>{$g=8,Zg=4,xt=32,Yo="[FLOW FIELD]",ln=`#version 300 es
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
}`,un=`#version 300 es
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
}`,ba=()=>{let t=null,e=null,A=null,o=null,r=!1;const a={};let i=0,l=0,c=0,E=[],Q=0;const d=()=>{l=0,c=0,E=[],Q=0},s=()=>{const n=E[Q];Q+=1,l=(l+n.count)%i,c-=n.count,Q>256&&Q*2>E.length&&(E=E.slice(Q),Q=0)},p=(n,m,I)=>{const h=n.createShader(m);return h?(n.shaderSource(h,I),n.compileShader(h),n.getShaderParameter(h,n.COMPILE_STATUS)?h:(console.warn(Yo,n.getShaderInfoLog(h)),n.deleteShader(h),null)):null},C=n=>{if(r)return!1;if(t!==n&&(t=n,e=null,A=null,o=null,i=0,d()),e&&A&&o)return!0;const m=p(n,n.VERTEX_SHADER,ln),I=p(n,n.FRAGMENT_SHADER,un),h=n.createProgram();if(!m||!I||!h)return r=!0,!1;if(n.attachShader(h,m),n.attachShader(h,I),n.linkProgram(h),n.deleteShader(m),n.deleteShader(I),!n.getProgramParameter(h,n.LINK_STATUS))return console.warn(Yo,n.getProgramInfoLog(h)),n.deleteProgram(h),r=!0,!1;e=h;for(const B of["u_matrix","u_viewport","u_halfWidth","u_now","u_logFade","u_lift","u_color","u_ramp","u_rampCount"])a[B]=n.getUniformLocation(h,B);if(A=n.createVertexArray(),o=n.createBuffer(),!A||!o)return r=!0,!1;n.bindVertexArray(A);for(let B=0;B<4;B++)n.enableVertexAttribArray(B),n.vertexAttribDivisor(B,1);return n.bindVertexArray(null),!0},g=(n,m)=>{const I=m*xt;n.vertexAttribPointer(0,3,n.FLOAT,!1,xt,I),n.vertexAttribPointer(1,3,n.FLOAT,!1,xt,I+12),n.vertexAttribPointer(2,1,n.FLOAT,!1,xt,I+24),n.vertexAttribPointer(3,1,n.FLOAT,!1,xt,I+28)};return{reserve:(n,m)=>{if(!C(n)||!o)return;const I=Math.max(1,Math.ceil(m));i>=I&&i<=I*4||(n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,I*xt,n.DYNAMIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),i=I,d())},push:(n,m,I,h)=>{if(!C(n)||!o||i===0)return;const B=Math.min(I,i);if(B<=0)return;for(;c+B>i&&Q<E.length;)s();const w=(l+c)%i,S=Math.min(B,i-w);n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferSubData(n.ARRAY_BUFFER,w*xt,m,0,S*8),S<B&&n.bufferSubData(n.ARRAY_BUFFER,0,m,S*8,(B-S)*8),n.bindBuffer(n.ARRAY_BUFFER,null),c+=B,E.push({count:B,birth:h})},expire:(n,m)=>{for(;Q<E.length&&n-E[Q].birth>m;)s()},draw:(n,m)=>{if(!C(n)||!e||!A||!o||c===0)return;n.useProgram(e),n.bindVertexArray(A),n.bindBuffer(n.ARRAY_BUFFER,o),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.disable(n.CULL_FACE),n.disable(n.STENCIL_TEST),n.colorMask(!0,!0,!0,!0),m.depthTest?(n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL)):n.disable(n.DEPTH_TEST),n.depthMask(!1),n.uniformMatrix4fv(a.u_matrix,!1,m.matrix),n.uniform2f(a.u_viewport,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform1f(a.u_halfWidth,m.halfWidthPx),n.uniform1f(a.u_now,m.now),n.uniform1f(a.u_logFade,m.logFade),n.uniform4f(a.u_color,...m.color);const I=(m.ramp??[]).slice(0,4);n.uniform1i(a.u_rampCount,I.length),I.length>1&&n.uniform4fv(a.u_ramp,I.flat());const h=Math.min(c,i-l),B=Math.max(1,Math.floor(m.levels)||1),w=()=>{for(let v=0;v<B;v++)n.uniform1f(a.u_lift,m.lift+v*m.levelSpacing),g(n,l),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,h),h<c&&(g(n,0),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,c-h))};w();const S=Math.max(0,Math.min(1,m.showThrough));if(m.depthTest&&S>0){n.depthFunc(n.GREATER);const[v,D,k,G]=m.color;n.uniform4f(a.u_color,v,D,k,G*S),w(),n.depthFunc(n.LEQUAL)}n.depthMask(!0),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null)},clear:d,release:()=>{t&&(e&&t.deleteProgram(e),A&&t.deleteVertexArray(A),o&&t.deleteBuffer(o)),t=null,e=null,A=null,o=null,i=0,d()}}}})))()}var gn,cn,fn,uA,Fa;function Co(){return(Co=ee((()=>{GA(),jt(),gn=40075016686e-3,cn=512,fn=Math.PI/180,uA=(t,e)=>gn*Math.cos(t*fn)/(cn*Math.pow(2,e)),Fa=(t,e,A,o)=>{const r=Dt(t,e.lng,e.lat),a=[[r.x-A,r.z-A],[r.x+A,r.z-A],[r.x+A,r.z+A],[r.x-A,r.z+A]],i=a.map(([l,c])=>o(Cl(t,l,c)));return Bl(a,i)}})))()}var hn,dn,mn,In,pn,Jo,Ko,vl;function yl(){return(yl=ee((()=>{ha(),GA(),cA(),jt(),Ca(),ya(),Sa(),Co(),hn=16,dn=1.3,mn=250,In="flow-field-particles",pn=10,Jo=t=>t!==void 0&&Number.isFinite(t)?Math.max(1,Math.min(pn,Math.floor(t))):1,Ko=t=>t!==void 0&&Number.isFinite(t)?Math.max(0,t):1,vl=t=>{const{map:e,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:i=hn,animateWhileMoving:l=!0,viewportBuffer:c=dn,debounceMs:E=mn,id:Q=In,occlusion:d=!0,onActiveChange:s,onLoadingChange:p,onRasterLoaded:C,onError:g,fetchBuffer:n,preload:m,attach:I}=t;if(!Qa(e))return null;const h=`${Q}-scene`;let B={..._A,...t.params},w=lA(B.color),S=1,v=!0,D=!1,k=Math.max(0,t.altitudeM??0),G=Jo(t.levels),u=Ko(t.levelSpacingM),y=null,b=null,F=null,x=null,T=.9,N=30,P=1,H=!1,W=!1,q=0,K=0,V=null,z=0;const $=ba();let f=new Float32Array(0);const Z=new Float32Array(16),R=Ea(e,()=>{e.isMoving()||ut()}),J=U=>{R.anchorAt({lng:U.origin[0],lat:U.origin[1]});const ie=U.origin[0]-U.widthM/2/U.mPerDegLon,re=U.origin[0]+U.widthM/2/U.mPerDegLon,ce=U.origin[1]+U.heightM/2/U.mPerDegLat,se=new Float64Array(U.height+1);for(let Ee=0;Ee<=U.height;Ee++){const Oe=ce-Ee*U.cellSizeY/U.mPerDegLat;se[Ee]=R.metresOf({lng:ie,lat:Oe})[1]}const Re=new Float64Array([1,0,U.widthM/2,0,1,U.heightM/2,0,0,1]),be=R.metresOf({lng:ie,lat:ce})[0];return{toCorner:Re,east0:be,eastPerMetre:(R.metresOf({lng:re,lat:ce})[0]-be)/U.widthM,south:se,cellSizeY:U.cellSizeY,rows:U.height}},te=(U,ie)=>{const re=Math.max(0,Math.min(U.rows,ie/U.cellSizeY)),ce=Math.min(U.rows-1,Math.floor(re));return U.south[ce]+(U.south[ce+1]-U.south[ce])*(re-ce)},Ae=(U,ie,re)=>R.cover({minX:ie.east0,maxX:ie.east0+U.widthM*ie.eastPerMetre,minY:ie.south[0],maxY:ie.south[ie.rows]},re),ue=(U,ie)=>{const{segments:re,segmentCount:ce}=ie,se=ce*8;f.length<se&&(f=new Float32Array(se));for(let Re=0;Re<ce;Re++){const be=Re*4,Ee=Re*8,Oe=U.east0+re[be]*U.eastPerMetre,je=te(U,re[be+1]),$e=U.east0+re[be+2]*U.eastPerMetre,Ge=te(U,re[be+3]);f[Ee]=Oe,f[Ee+1]=je,f[Ee+2]=R.heightAt(Oe,je),f[Ee+3]=$e,f[Ee+4]=Ge,f[Ee+5]=R.heightAt($e,Ge),f[Ee+6]=K,f[Ee+7]=0}return ce},de=(U,ie,re=0)=>{if(D||!H||!F||!x||!b||!(U instanceof WebGL2RenderingContext))return;const ce=performance.now();if(R.refresh(ce),$.reserve(U,z),!W){const se=q===0?1:Math.min(ce-q,100)/16.666666666666668;q=ce,K+=se,V=pa(F,x,se);const Re=ue(b,F);$.push(U,f,Re,K)}$.expire(K,N),R.composeMatrix(Z,ie),$.draw(U,{matrix:Z,halfWidthPx:P*(window.devicePixelRatio||1)/2,now:K,logFade:Math.log(T),color:[w[0],w[1],w[2],w[3]*S],depthTest:d,showThrough:re,lift:k,levels:G,levelSpacing:u}),W||e.triggerRepaint()},fe={id:h,type:"custom",renderingMode:"3d",render:(U,ie)=>de(U,ie.defaultProjectionData.mainMatrix),onRemove:()=>$.release()},he=()=>{D||I||va(e,fe)},ge=I?I((U,ie)=>de(U,e.transform.getProjectionDataForCustomLayer(!0).mainMatrix,ie)):null,ke=()=>{H=!1,W=!1,$.clear(),D||e.triggerRepaint()},rt=()=>{!H||W||(W=!0,$.clear(),e.triggerRepaint())},Xe=()=>{!H||!W||(W=!1,q=0,e.triggerRepaint())},at=U=>{if(D||!v||!y||!At.isActive()||!At.isCovered())return!1;const ie=e.getContainer(),re=ie.clientWidth,ce=ie.clientHeight;if(re===0||ce===0)return!1;const se=y,Re=e.getCenter(),be=e.getZoom(),Ee=uA(Re.lat,be),Oe=re*Ee*ce*Ee,je=Eo(B.profile,be,B),$e=Math.min(Xt,Math.round(Math.sqrt(Oe)*je.pathFactor)),Ge=J(se);if(!Ge)return!1;const st=Fa(se,Re,re*Ee/4,Y=>{const ae=e.project(Y);return[ae.x,ae.y]});if(!st)return!1;const Te=new Float32Array(2),ft=Dt(se,Re.lng,Re.lat),ht=Math.sign(wt(st,ft.x,ft.z,Te,0)),Rt=(Y,ae)=>wt(st,Y,ae,Te,0)*ht>0&&Te[0]>=0&&Te[0]<=re&&Te[1]>=0&&Te[1]<=ce,vt=e.getBounds(),Mt=Dt(se,vt.getWest(),vt.getNorth()),Nt=Dt(se,vt.getEast(),vt.getSouth()),M=da(se,{x0:(Mt.x+se.widthM/2)/se.cellSizeX,x1:(Nt.x+se.widthM/2)/se.cellSizeX,z0:(Mt.z+se.heightM/2)/se.cellSizeY,z1:(Nt.z+se.heightM/2)/se.cellSizeY},Rt);if(b=Ge,x={raster:se,validCells:M,toScreen:Ge.toCorner,metresPerFrameMps:je.speed/60*Ee,maxAge:je.maxAge,screenWidth:se.widthM,screenHeight:se.heightM},T=Math.max(.01,Math.min(.999,je.fade)),N=wa(T),P=je.width,U||!F)F=ho($e),LA(F,x,0);else{if(F.count!==$e){const Y=Math.min(F.count,$e);F=ma(F,$e),LA(F,x,Y)}TA(F,Ge.toCorner)}return z=Math.min(Ba,F.count*Math.ceil(N)*2),Ae(se,Ge,Ee),!0},Ue=()=>{ke(),at(!0)&&(K=0,q=0,H=!0,he(),e.triggerRepaint())},ut=()=>{H?(at(!1)&&Xe(),e.triggerRepaint()):Ue()},At=fa({map:e,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:i,viewportBuffer:c,debounceMs:E,onRaster:U=>{if(D)return;const ie=y;if(y=U,C?.({width:U.width,height:U.height,coverage:ca(U)}),F&&ie){Ia(F,ie,U);const re=J(U);re&&x&&(b=re,x={...x,raster:U,validCells:new Int32Array(0),toScreen:re.toCorner,screenWidth:U.widthM,screenHeight:U.heightM},TA(F,re.toCorner))}e.isMoving()||ut()},onActiveChange:U=>{s?.(U),U||ke()},onLoadingChange:p,onError:g,fetchBuffer:n,preload:m}),et=()=>{l||rt()},ct=()=>ut(),X=()=>ut(),me=()=>{H&&he()};return e.on("movestart",et),e.on("moveend",ct),e.on("resize",X),e.on("styledata",me),Ue(),{setVisible:U=>{v=U,U?Ue():ke()},setOpacity:U=>{S=Math.max(0,Math.min(1,U)),e.triggerRepaint()},setParams:U=>{B={...B,...U},w=lA(B.color),H&&Ue()},setAltitudeM:U=>{Number.isFinite(U)&&(k=Math.max(0,U),e.triggerRepaint())},setLevels:(U,ie)=>{G=Jo(U),u=Ko(ie),e.triggerRepaint()},isActive:()=>At.isActive(),getStats:()=>V,destroy:()=>{ke(),D=!0,ge?.(),At.destroy(),e.off("movestart",et),e.off("moveend",ct),e.off("resize",X),e.off("styledata",me),R.destroy(),e.style&&e.getLayer(h)&&e.removeLayer(h),$.release(),e.triggerRepaint()}}}})))()}var ec,bl,Sl,Fl;function Dl(){return(Dl=ee((()=>{ec=48,bl=(t=48)=>{const e=t,A=(4*e*2+e*e*2)*3,o=(4*e*2+4)*2;return{triangles:new Float32Array(A*3),triangleVertices:A,lines:new Float32Array(o*3),lineVertices:o,east:new Float64Array((e+1)*(e+1)),south:new Float64Array((e+1)*(e+1)),foot:new Float64Array((e+1)*(e+1))}},Sl=(t,e,A,o,r,a,i=48)=>{const l=i,{triangles:c,lines:E,east:Q,south:d,foot:s}=t,p=(l+1)*(l+1);for(let h=0;h<=l;h++)for(let B=0;B<=l;B++){const w=h*(l+1)+B,[S,v]=r(B/l*e,h/l*A);Q[w]=S,d[w]=v,s[w]=a(S,v)}let C=0;const g=(h,B)=>{c[C]=Q[h],c[C+1]=d[h],c[C+2]=s[h]+(B?o:0),C+=3};let n=0;const m=(h,B)=>{E[n]=Q[h],E[n+1]=d[h],E[n+2]=s[h]+(B?o:0),n+=3},I=[];for(let h=0;h<l;h++)I.push(h);for(let h=0;h<l;h++)I.push(h*(l+1)+l);for(let h=l;h>0;h--)I.push(l*(l+1)+h);for(let h=l;h>0;h--)I.push(h*(l+1));for(let h=0;h<I.length;h++){const B=I[h],w=I[(h+1)%I.length];g(B,!1),g(w,!1),g(w,!0),g(B,!1),g(w,!0),g(B,!0),m(B,!1),m(w,!1),m(B,!0),m(w,!0)}for(const h of[0,l,p-1,l*(l+1)])m(h,!1),m(h,!0);for(let h=0;h<l;h++)for(let B=0;B<l;B++){const w=h*(l+1)+B;g(w,!0),g(w+1,!0),g(w+l+2,!0),g(w,!0),g(w+l+2,!0),g(w+l+1,!0)}},Fl=(t,e,A,o)=>{const{triangles:r,triangleVertices:a}=t,i=e,l=[0,0,0],c=[0,0,0];for(let E=0;E<a;E+=3){let Q=!1;for(let C=0;C<3;C++){const g=(E+C)*3,n=r[g],m=r[g+1],I=r[g+2],h=i[3]*n+i[7]*m+i[11]*I+i[15];if(h<=0){Q=!0;break}l[C]=(i[0]*n+i[4]*m+i[8]*I+i[12])/h,c[C]=(i[1]*n+i[5]*m+i[9]*I+i[13])/h}if(Q)continue;const d=(l[1]-l[0])*(o-c[0])-(c[1]-c[0])*(A-l[0]),s=(l[2]-l[1])*(o-c[1])-(c[2]-c[1])*(A-l[1]),p=(l[0]-l[2])*(o-c[2])-(c[0]-c[2])*(A-l[2]);if(d>=0&&s>=0&&p>=0||d<=0&&s<=0&&p<=0)return!0}return!1}})))()}var Vo,En,Cn,Bn,Rl;function Ml(){return(Ml=ee((()=>{Vo="[FLOW FIELD]",En=[[0,0],[1,0],[0,1],[1,1]],Cn=`#version 300 es
uniform mat4 u_matrix;
uniform vec2 u_viewport;
uniform vec2 u_offsetPx;
in vec3 a_position;
void main() {
  gl_Position = u_matrix * vec4(a_position, 1.0);
  gl_Position.xy += u_offsetPx * 2.0 / u_viewport * gl_Position.w;
}
`,Bn=`#version 300 es
precision mediump float;
uniform vec4 u_color;
out vec4 fragColor;
void main() {
  fragColor = vec4(u_color.rgb * u_color.a, u_color.a);
}
`,Rl=()=>{let t=null,e=null,A=null,o=null,r=0,a=null,i=null,l=null,c=null,E=!1;const Q=(s,p,C)=>{const g=s.createShader(p);return g?(s.shaderSource(g,C),s.compileShader(g),s.getShaderParameter(g,s.COMPILE_STATUS)?g:(console.warn(Vo,s.getShaderInfoLog(g)),s.deleteShader(g),null)):null},d=s=>{if(E)return!1;if(t!==s&&(t=s,e=null,A=null,o=null,r=0),e&&A&&o)return!0;const p=Q(s,s.VERTEX_SHADER,Cn),C=Q(s,s.FRAGMENT_SHADER,Bn),g=s.createProgram();if(!p||!C||!g)return E=!0,!1;if(s.attachShader(g,p),s.attachShader(g,C),s.linkProgram(g),s.deleteShader(p),s.deleteShader(C),!s.getProgramParameter(g,s.LINK_STATUS))return console.warn(Vo,s.getProgramInfoLog(g)),s.deleteProgram(g),E=!0,!1;if(e=g,a=s.getUniformLocation(g,"u_matrix"),i=s.getUniformLocation(g,"u_color"),l=s.getUniformLocation(g,"u_viewport"),c=s.getUniformLocation(g,"u_offsetPx"),A=s.createVertexArray(),o=s.createBuffer(),!A||!o)return E=!0,!1;s.bindVertexArray(A),s.bindBuffer(s.ARRAY_BUFFER,o);const n=s.getAttribLocation(g,"a_position");return s.enableVertexAttribArray(n),s.vertexAttribPointer(n,3,s.FLOAT,!1,0,0),s.bindVertexArray(null),s.bindBuffer(s.ARRAY_BUFFER,null),!0};return{draw:(s,p)=>{if(!d(s)||!e||!A||!o)return;const{triangles:C,triangleVertices:g,lines:n,lineVertices:m}=p.geometry;s.useProgram(e),s.bindVertexArray(A),s.bindBuffer(s.ARRAY_BUFFER,o);const I=C.byteLength+n.byteLength;r<I&&(s.bufferData(s.ARRAY_BUFFER,I,s.DYNAMIC_DRAW),r=I),s.bufferSubData(s.ARRAY_BUFFER,0,C),s.bufferSubData(s.ARRAY_BUFFER,C.byteLength,n),s.enable(s.BLEND),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.disable(s.CULL_FACE),s.disable(s.STENCIL_TEST),s.colorMask(!0,!0,!0,!0),p.depthTest?(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL)):s.disable(s.DEPTH_TEST),s.depthMask(!1),s.uniformMatrix4fv(a,!1,p.matrix),s.uniform2f(l,s.drawingBufferWidth,s.drawingBufferHeight);const[h,B,w]=p.rgb;s.uniform2f(c,0,0),s.uniform4f(i,h,B,w,p.faceAlpha),s.drawArrays(s.TRIANGLES,0,g);const[S,v,D]=p.edgeRgb??p.rgb;s.uniform4f(i,S,v,D,p.edgeAlpha);for(const[k,G]of En)s.uniform2f(c,k,G),s.drawArrays(s.LINES,g,m);s.depthMask(!0),s.bindBuffer(s.ARRAY_BUFFER,null),s.bindVertexArray(null)},release:()=>{t&&(e&&t.deleteProgram(e),A&&t.deleteVertexArray(A),o&&t.deleteBuffer(o)),t=null,e=null,A=null,o=null,r=0}}}})))()}var wn,qA,Xo,zA,YA,IA,jo,xl,mo,kl,_l,pA,Qn,Ll;function Da(){return(Da=ee((()=>{wn="CFV1",qA=8,Xo=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),zA=(t,e)=>{if(typeof t!="number"||!Number.isInteger(t)||t<=0)throw new Error(`flow volume: "${e}" is not a positive integer`);return t},YA=(t,e)=>{if(typeof t!="number"||!Number.isFinite(t)||t<=0)throw new Error(`flow volume: "${e}" is not a positive number`);return t},IA=(t,e)=>{if(!Array.isArray(t)||t.length!==2||!t.every(A=>typeof A=="number"&&Number.isFinite(A)))throw new Error(`flow volume: corner "${e}" is not a lon/lat pair`);return[t[0],t[1]]},jo=t=>{if(t.byteLength<qA)throw new Error("flow volume: the file is too short");const e=new DataView(t),A=String.fromCharCode(e.getUint8(0),e.getUint8(1),e.getUint8(2),e.getUint8(3));if(A!==wn)throw new Error(`flow volume: the file starts with "${A}"`);const o=e.getUint32(4,!0),r=qA+o;if(r>t.byteLength||r%2!==0)throw new Error("flow volume: the header length is wrong");const a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,qA,o)));if(!Xo(a)||a.format!=="carma-flow-volume")throw new Error("flow volume: the header names another format");if(a.version!==1)throw new Error(`flow volume: version ${String(a.version)}`);const i=zA(a.nx,"nx"),l=zA(a.ny,"ny"),c=zA(a.nz,"nz"),E=YA(a.cellSizeM,"cellSizeM"),Q=YA(a.levelHeightM,"levelHeightM"),d=YA(a.stepMps,"stepMps");if(typeof a.fill!="number")throw new Error('flow volume: "fill" is missing');if(!Xo(a.corners))throw new Error('flow volume: "corners" is missing');const s=i*l*c;if(r+s*3*2!==t.byteLength)throw new Error(`flow volume: ${String(t.byteLength-r)} bytes of data for ${String(s)} cells`);return{nx:i,ny:l,nz:c,cellSizeM:E,levelHeightM:Q,widthM:i*E,heightM:l*E,topM:c*Q,stepMps:d,fill:a.fill,u:new Int16Array(t,r,s),v:new Int16Array(t,r+s*2,s),rise:new Int16Array(t,r+s*4,s),corners:{sw:IA(a.corners.sw,"sw"),se:IA(a.corners.se,"se"),nw:IA(a.corners.nw,"nw"),ne:IA(a.corners.ne,"ne")}}},xl=async(t,e,A)=>{if(e)return jo(await e(t,A));const o=await fetch(t,{signal:A});if(!o.ok)throw new Error(`flow volume: ${String(o.status)} for ${t}`);return jo(await o.arrayBuffer())},mo=(t,e,A,o)=>{if(!(e>=0&&e<t.widthM)||!(A>=0&&A<t.heightM)||!(o>=0&&o<t.topM))return!1;const r=Math.floor(e/t.cellSizeM),a=Math.floor(A/t.cellSizeM),i=Math.floor(o/t.levelHeightM);return t.u[(i*t.ny+a)*t.nx+r]!==t.fill},kl=(t,e,A,o,r)=>{if(!mo(t,e,A,o))return!1;const{nx:a,ny:i,nz:l,u:c,v:E,rise:Q,fill:d}=t,s=e/t.cellSizeM-.5,p=A/t.cellSizeM-.5,C=o/t.levelHeightM-.5,g=Math.floor(s),n=Math.floor(p),m=Math.floor(C),I=s-g,h=p-n,B=C-m;let w=0,S=0,v=0;for(let D=0;D<2;D++){const k=m+D;if(k<0)continue;const G=m<0?2*B-1:D===0?1-B:B,u=Math.min(k,l-1)*i;for(let y=0;y<2;y++){const b=y===0?1-h:h,F=(u+Math.max(0,Math.min(i-1,n+y)))*a;for(let x=0;x<2;x++){const T=F+Math.max(0,Math.min(a-1,g+x)),N=c[T];if(N===d)continue;const P=(x===0?1-I:I)*b*G;w+=N*P,S+=E[T]*P,v+=Q[T]*P}}}return r[0]=w*t.stepMps,r[1]=S*t.stepMps,r[2]=v*t.stepMps,!0},_l=t=>{let e=0;for(let A=0;A<t.u.length;A++)t.u[A]!==t.fill&&(e+=1);return t.u.length>0?e/t.u.length:0},pA=1024,Qn=.98,Ll=t=>{const{u:e,v:A,rise:o,fill:r,stepMps:a}=t;let i=0;for(let s=0;s<e.length;s++){if(e[s]===r)continue;const p=Math.hypot(e[s],A[s],o[s]);p>i&&(i=p)}if(i===0)return{maxMps:0,typicalMps:0};const l=new Uint32Array(pA);let c=0;for(let s=0;s<e.length;s++){if(e[s]===r)continue;const p=Math.hypot(e[s],A[s],o[s]);l[Math.min(1023,Math.floor(p/i*pA))]+=1,c+=1}const E=c*Qn;let Q=0,d=0;for(;d<pA&&(Q+=l[d],!(Q>=E));d++);return{maxMps:i*a,typicalMps:(d+1)/pA*i*a}}})))()}var tc,Io,vn,eA,Wr,$o,qr,Tl,kt,Ul;function Gl(){return(Gl=ee((()=>{Da(),cA(),tc=7,Io=.1,vn=4,eA=1/0,Wr=t=>{const e=Math.max(0,Math.min(Math.round(t),Xt));return{count:e,x:new Float32Array(e),y:new Float32Array(e),h:new Float32Array(e),age:new Float32Array(e).fill(eA),strokes:new Float32Array(e*7),strokeCount:0}},$o=(t,e,A,o)=>{const{volume:r,birthColumns:a}=e;if(a.length===0)return!1;const i=a[Math.random()*a.length|0],l=(i%r.nx+Math.random())*r.cellSizeM,c=((i/r.nx|0)+Math.random())*r.cellSizeM;for(let E=0;E<vn;E++){const Q=e.floorM+Math.random()*(e.ceilingM-e.floorM);if(mo(r,l,c,Q))return t.x[A]=l,t.y[A]=c,t.h[A]=Q,t.age[A]=o?Math.random()*e.maxAge:0,!0}return!1},qr=(t,e,A)=>{for(let o=Math.max(0,A);o<t.count;o++)$o(t,e,o,!0)||(t.age[o]=eA)},Tl=(t,e)=>{const A=Wr(e),o=Math.min(t.count,A.count);return A.x.set(t.x.subarray(0,o)),A.y.set(t.y.subarray(0,o)),A.h.set(t.h.subarray(0,o)),A.age.set(t.age.subarray(0,o)),A},kt=new Float32Array(3),Ul=(t,e,A)=>{const{volume:o,maxAge:r}=e,{x:a,y:i,h:l,age:c,strokes:E}=t,Q=e.metresPerFrameMps*A;let d=0,s=0,p=0;for(let C=0;C<t.count;C++){if(c[C]>=r&&!$o(t,e,C,!1)){c[C]=eA;continue}if(!kl(o,a[C],i[C],l[C],kt)){c[C]=eA;continue}const g=a[C]+kt[0]*Q,n=i[C]+kt[1]*Q,m=Math.max(Io,l[C]+kt[2]*Q);if(m<e.floorM||m>=e.ceilingM||!mo(o,g,n,m)){c[C]=eA;continue}const I=d*7;E[I]=a[C],E[I+1]=i[C],E[I+2]=l[C],E[I+3]=g,E[I+4]=n,E[I+5]=m;const h=Math.hypot(kt[0],kt[1],kt[2]);E[I+6]=h,d+=1,a[C]=g,i[C]=n,l[C]=m,c[C]+=A,s+=h,h>p&&(p=h)}return t.strokeCount=d,{count:d,meanSpeed:d>0?s/d:0,maxSpeed:p}}})))()}var yn,bn,Sn,Zo,Fn,Dn,Rn,Mn,xn,kn,_n,Pl;function Nl(){return(Nl=ee((()=>{Dl(),Ml(),Da(),cA(),Ca(),ya(),Sa(),Co(),Gl(),yn=16,bn="flow-field-particles",Sn=60,Zo=[.22,.25,.3],Fn={face:.03,edge:.25},Dn={face:.12,edge:.8},Rn=[.086,.467,1],Mn=.95,xn=10,kn=1,_n=[0,.25,.5,.75,1],Pl=(t,e)=>{const{map:A,minZoom:o=yn,animateWhileMoving:r=!0,id:a=bn,occlusion:i=!0,onActiveChange:l,onLoadingChange:c,onRasterLoaded:E,onError:Q,onVolumeState:d,fetchBuffer:s,attach:p}=t;if(!Qa(A))return null;const C=`${a}-volume`;let g={..._A,...t.params},n=lA(g.color);const m=M=>M&&M.length>1?M.slice(0,4).map(lA):void 0,I=M=>M.colorBy==="speed"?m(M.speedColors):m(M.heightColors);let h=e.colorBy==="speed",B=I(e),w=e.maxSpeedMps,S=e.minHeightM,v=e.maxHeightM,D=1,k=!0,G=!1,u=!1,y=null,b={maxMps:0,typicalMps:0},F=null,x=!1,T=!1,N=!1,P=null,H=null,W=.9,q=30,K=1,V=!1,z=!1,$=0,f=0,Z=null,R=0;const J=ba(),te=Rl(),Ae=bl();let ue=new Float32Array(0);const de=new Float32Array(16),fe=new Float32Array(16),he=new AbortController,ge=Ea(A,()=>{A.isMoving()||be()}),ke=M=>{const Y=(Be,Qe)=>Be!==void 0&&Number.isFinite(Be)?Be:Qe,ae=Math.min(kn,M.topM-Io),le=Math.max(Io,Math.min(Y(S,0),M.topM-ae));return[le,Math.min(M.topM,Math.max(Y(v,M.topM),le+ae))]},rt=M=>{const{sw:Y,se:ae,nw:le,ne:Be}=M.corners;ge.anchorAt({lng:(Y[0]+ae[0]+le[0]+Be[0])/4,lat:(Y[1]+ae[1]+le[1]+Be[1])/4});const Qe=Ce=>ge.metresOf({lng:Ce[0],lat:Ce[1]}),ve=Qe(Y),Me=Qe(ae),we=Qe(le),De=Qe(Be),_=(Me[0]-ve[0]+(De[0]-we[0]))/2/M.widthM,L=(Me[1]-ve[1]+(De[1]-we[1]))/2/M.widthM,O=(we[0]-ve[0]+(De[0]-Me[0]))/2/M.heightM,j=(we[1]-ve[1]+(De[1]-Me[1]))/2/M.heightM,ne=[ve[0],Me[0],we[0],De[0]],Ie=[ve[1],Me[1],we[1],De[1]];return{e0:(ne[0]+ne[1]+ne[2]+ne[3])/4-(_*M.widthM+O*M.heightM)/2,ex:_,ey:O,s0:(Ie[0]+Ie[1]+Ie[2]+Ie[3])/4-(L*M.widthM+j*M.heightM)/2,sx:L,sy:j,box:{minX:Math.min(...ne),maxX:Math.max(...ne),minY:Math.min(...Ie),maxY:Math.max(...Ie)}}},Xe=(M,Y)=>{const[ae,le]=ge.metresOf(Y),Be=ae-M.e0,Qe=le-M.s0,ve=M.ex*M.sy-M.ey*M.sx;return[(Be*M.sy-M.ey*Qe)/ve,(M.ex*Qe-M.sx*Be)/ve]},at=M=>ge.composeMatrix(M,A.transform.getProjectionDataForCustomLayer(!0).mainMatrix),Ue=(M,Y,ae,le)=>{const Be=A.getBounds(),Qe=[Xe(Y,Be.getNorthWest()),Xe(Y,Be.getNorthEast()),Xe(Y,Be.getSouthEast()),Xe(Y,Be.getSouthWest())],ve=M.cellSizeM,Me=(oe,Se)=>Math.max(0,Math.min(Se,oe)),we=Me(Math.floor(Math.min(...Qe.map(oe=>oe[0]))/ve),M.nx),De=Me(Math.ceil(Math.max(...Qe.map(oe=>oe[0]))/ve),M.nx),_=Me(Math.floor(Math.min(...Qe.map(oe=>oe[1]))/ve),M.ny),L=Me(Math.ceil(Math.max(...Qe.map(oe=>oe[1]))/ve),M.ny);at(fe);const O=fe,j=A.getCenter(),[ne,Ie]=ge.metresOf(j),Ce=ge.heightAt(ne,Ie),_e=(oe,Se,He)=>{const Ze=O[3]*oe+O[7]*Se+O[11]*He+O[15];if(Ze<=0)return!1;const dt=O[0]*oe+O[4]*Se+O[8]*He+O[12],lt=O[1]*oe+O[5]*Se+O[9]*He+O[13];return Math.abs(dt)<=Ze&&Math.abs(lt)<=Ze},xe=[];for(let oe=_;oe<L;oe++){const Se=(oe+.5)*ve;for(let He=we;He<De;He++){const Ze=(He+.5)*ve,dt=Y.e0+Y.ex*Ze+Y.ey*Se,lt=Y.s0+Y.sx*Ze+Y.sy*Se;_n.some(Fe=>_e(dt,lt,Ce+ae+Fe*(le-ae)))&&xe.push(oe*M.nx+He)}}return Int32Array.from(xe)},ut=(M,Y)=>Sl(Ae,M.widthM,M.heightM,M.topM,(ae,le)=>[Y.e0+Y.ex*ae+Y.ey*le,Y.s0+Y.sx*ae+Y.sy*le],ge.heightAt),gt=()=>{const M=w;return M!==void 0&&Number.isFinite(M)&&M>0?M:b.typicalMps>0?b.typicalMps:1},At=(M,Y,ae)=>{const{strokes:le,strokeCount:Be}=ae,Qe=Be*8,ve=1/gt();ue.length<Qe&&(ue=new Float32Array(Qe));for(let Me=0;Me<Be;Me++){const we=Me*7,De=Me*8,_=Y.e0+Y.ex*le[we]+Y.ey*le[we+1],L=Y.s0+Y.sx*le[we]+Y.sy*le[we+1],O=Y.e0+Y.ex*le[we+3]+Y.ey*le[we+4],j=Y.s0+Y.sx*le[we+3]+Y.sy*le[we+4];ue[De]=_,ue[De+1]=L,ue[De+2]=ge.heightAt(_,L)+le[we+2],ue[De+3]=O,ue[De+4]=j,ue[De+5]=ge.heightAt(O,j)+le[we+5],ue[De+6]=f,ue[De+7]=h?le[we+6]*ve:(le[we+2]+le[we+5])/2/M.topM}return Be},et=(M,Y,ae=0)=>{if(u||!k||!F||!y||!(M instanceof WebGL2RenderingContext))return;const le=performance.now();ge.refresh(le),ge.composeMatrix(de,Y),ut(y,F);const Be=V?Fn:Dn;if(te.draw(M,{matrix:de,geometry:Ae,rgb:Zo,edgeRgb:G?Rn:Zo,faceAlpha:Be.face*D,edgeAlpha:(G?Mn:Be.edge)*D,depthTest:i}),!(!V||!P||!H)){if(J.reserve(M,R),!z){const Qe=$===0?1:Math.min(le-$,100)/16.666666666666668;$=le,f+=Qe,Z=Ul(P,H,Qe);const ve=At(y,F,P);J.push(M,ue,ve,f)}J.expire(f,q),J.draw(M,{matrix:de,halfWidthPx:K*(window.devicePixelRatio||1)/2,now:f,logFade:Math.log(W),color:[n[0],n[1],n[2],n[3]*D],ramp:B,depthTest:i,showThrough:ae,lift:0,levels:1,levelSpacing:0}),z||A.triggerRepaint()}},ct={id:C,type:"custom",renderingMode:"3d",render:(M,Y)=>et(M,Y.defaultProjectionData.mainMatrix),onRemove:()=>{J.release(),te.release()}},X=()=>{u||p||va(A,ct)},me=p?p((M,Y)=>et(M,A.transform.getProjectionDataForCustomLayer(!0).mainMatrix,Y)):null,U=()=>{V=!1,z=!1,J.clear(),u||A.triggerRepaint()},ie=()=>{!V||z||(z=!0,J.clear(),A.triggerRepaint())},re=()=>{!V||!z||(z=!1,$=0,A.triggerRepaint())},ce=M=>{if(u||!k||!N||!y||!F)return!1;const Y=A.getContainer(),ae=Y.clientWidth,le=Y.clientHeight;if(ae===0||le===0)return!1;const Be=y,Qe=A.getZoom(),ve=uA(A.getCenter().lat,Qe),Me=ae*ve*le*ve,we=Eo(g.profile,Qe,g),[De,_]=ke(Be),L=Math.round(Math.sqrt(Me)*we.pathFactor*((_-De)/xn)),O=Math.min(Xt,L);if(d?.({topM:Be.topM,particles:O,wantedParticles:L,maxParticles:Xt,maxSpeedMps:b.maxMps,typicalSpeedMps:b.typicalMps}),ge.cover(F.box,ve),H={volume:Be,birthColumns:Ue(Be,F,De,_),floorM:De,ceilingM:_,metresPerFrameMps:we.speed/60*ve,maxAge:we.maxAge},W=Math.max(.01,Math.min(.999,we.fade)),q=wa(W),K=we.width,M||!P)P=Wr(O),qr(P,H,0);else if(P.count!==O){const j=Math.min(P.count,O);P=Tl(P,O),qr(P,H,j)}return R=Math.min(Ba,P.count*Math.ceil(q)*2),!0},se=()=>{U(),ce(!0)&&(f=0,$=0,V=!0,X(),A.triggerRepaint())},Re=()=>{x||y||T||(x=!0,c?.(!0),xl(e.url,s,he.signal).then(M=>{u||(y=M,b=Ll(M),F=rt(M),x=!1,c?.(!1),E?.({width:M.nx,height:M.ny,coverage:_l(M)}),A.isMoving()||be())}).catch(M=>{u||(T=!0,x=!1,c?.(!1),Q?.(M))}))},be=()=>{if(u)return;const M=A.getZoom()>=o;if(M!==N&&(N=M,l?.(M),M||U()),!!k){if(!y||!F){Re();return}if(!N){ge.cover(F.box,uA(A.getCenter().lat,A.getZoom())),X(),A.triggerRepaint();return}V?(ce(!1)&&re(),A.triggerRepaint()):se()}},Ee=()=>!u&&k&&!!y&&!!F&&!V,Oe=M=>{const Y=A.getCanvas(),ae=Y.clientWidth,le=Y.clientHeight;return ae===0||le===0?!1:(at(fe),Fl(Ae,fe,M.x/ae*2-1,1-M.y/le*2))},je=M=>{if(!y||!F)return!1;const[Y,ae]=Xe(F,A.unproject([M.x,M.y]));return Y>=0&&Y<=y.widthM&&ae>=0&&ae<=y.heightM},$e=M=>!u&&k&&y&&F&&(Oe(M)||je(M))?{topM:y.topM,maxSpeedMps:b.maxMps,typicalSpeedMps:b.typicalMps}:null,Ge=()=>{if(u||!k||!y)return;const{sw:M,se:Y,nw:ae,ne:le}=y.corners,Be=[M[0],Y[0],ae[0],le[0]],Qe=[M[1],Y[1],ae[1],le[1]];A.fitBounds([[Math.min(...Be),Math.min(...Qe)],[Math.max(...Be),Math.max(...Qe)]],{padding:Sn,bearing:A.getBearing(),essential:!0})};let st=!1;const Te=M=>{M!==st&&(st=M,A.getCanvas().style.cursor=M?"pointer":"")},ft=M=>Te(Ee()&&!A.isMoving()&&Oe(M.point)),ht=()=>Te(!1),Rt=()=>{Te(!1),r||ie()},vt=()=>be(),Mt=()=>be(),Nt=()=>{k&&F&&X()};return A.on("movestart",Rt),A.on("moveend",vt),A.on("resize",Mt),A.on("styledata",Nt),A.on("mousemove",ft),A.on("mouseout",ht),N=A.getZoom()>=o,l?.(N),be(),{setVisible:M=>{k=M,M?be():(U(),Te(!1))},setOpacity:M=>{D=Math.max(0,Math.min(1,M)),A.triggerRepaint()},setParams:M=>{g={...g,...M},n=lA(g.color),V&&se()},setVolume:M=>{h=M.colorBy==="speed",B=I(M),w=M.maxSpeedMps;const Y=M.minHeightM!==S||M.maxHeightM!==v;S=M.minHeightM,v=M.maxHeightM,Y&&V?se():A.triggerRepaint()},pickVolumeAt:$e,zoomToVolume:Ge,setVolumeSelected:M=>{M!==G&&(G=M,A.triggerRepaint())},isActive:()=>N,getStats:()=>Z,destroy:()=>{U(),u=!0,he.abort(),me?.(),ge.destroy(),A.off("movestart",Rt),A.off("moveend",vt),A.off("resize",Mt),A.off("styledata",Nt),A.off("mousemove",ft),A.off("mouseout",ht),Te(!1),A.style&&A.getLayer(C)&&A.removeLayer(C),J.release(),te.release(),A.triggerRepaint()}}}})))()}var Ln,EA,Tn,Un,Gn,Pn,Ol;function Hl(){return(Hl=ee((()=>{Ln="flow-field-occlusion",EA="[FLOW FIELD]",Tn=`#version 300 es
void main() {
  vec2 v = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(v * 2.0 - 1.0, 0.0, 1.0);
}`,Un=`#version 300 es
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
}`,Gn=t=>typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext,Pn=(t,e)=>{for(const A of t.getLayersOrder()){if(e.has(A))continue;const o=t.getLayer(A);if(o&&(o.type==="fill-extrusion"||o.type==="custom"&&o.implementation?.renderingMode!=="2d"))return A}return null},Ol=t=>{const{map:e,id:A=Ln,onMask:o}=t,r=`${A}-before`,a=`${A}-after`,i=new Set([r,a]);let l=!1,c=!1,E=1,Q=!1,d=null,s=0,p=0,C=null,g=null,n=null,m=null,I=0,h=0,B=null,w=null,S=null,v=null,D=null,k=null;const G=document.createElement("canvas"),u=G.getContext("2d"),y=f=>{Q||(Q=!0,c=!1,console.warn(`${EA} occlusion by 3D objects is off: ${f}`),o(null))},b=(f,Z,R)=>{const J=f.createTexture(),te=f.createFramebuffer();if(!J||!te)return null;f.bindTexture(f.TEXTURE_2D,J),f.texImage2D(f.TEXTURE_2D,0,f.DEPTH24_STENCIL8,Z,R,0,f.DEPTH_STENCIL,f.UNSIGNED_INT_24_8,null),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.NEAREST),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.NEAREST),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.bindFramebuffer(f.FRAMEBUFFER,te),f.framebufferTexture2D(f.FRAMEBUFFER,f.DEPTH_STENCIL_ATTACHMENT,f.TEXTURE_2D,J,0);const Ae=f.checkFramebufferStatus(f.FRAMEBUFFER)===f.FRAMEBUFFER_COMPLETE;return f.bindFramebuffer(f.FRAMEBUFFER,null),Ae?{fbo:te,tex:J}:null},F=f=>{!d||!f||(d.deleteFramebuffer(f.fbo),d.deleteTexture(f.tex))},x=()=>{d&&(F(C),F(g),C=null,g=null,n&&d.deleteFramebuffer(n),m&&d.deleteTexture(m),n=null,m=null,I=0,h=0)},T=f=>{const Z=(Ae,ue)=>{const de=f.createShader(Ae);return de?(f.shaderSource(de,ue),f.compileShader(de),f.getShaderParameter(de,f.COMPILE_STATUS)?de:(console.warn(EA,f.getShaderInfoLog(de)),f.deleteShader(de),null)):null},R=Z(f.VERTEX_SHADER,Tn),J=Z(f.FRAGMENT_SHADER,Un),te=f.createProgram();return!R||!J||!te?null:(f.attachShader(te,R),f.attachShader(te,J),f.linkProgram(te),f.deleteShader(R),f.deleteShader(J),f.getProgramParameter(te,f.LINK_STATUS)?te:(console.warn(EA,f.getProgramInfoLog(te)),f.deleteProgram(te),null))},N=f=>{if(Q)return!1;if(!Gn(f))return y("the map runs on WebGL1"),!1;if(d!==f&&(d=f,x(),B=null,w=null,s=0,p=0),!B){if(B=T(d),!B)return y("the compare shader did not compile"),!1;S=d.getUniformLocation(B,"u_before"),v=d.getUniformLocation(B,"u_after"),D=d.getUniformLocation(B,"u_size"),w=d.createVertexArray()}const Z=d.drawingBufferWidth,R=d.drawingBufferHeight;return(Z!==s||R!==p||!C||!g)&&(x(),s=Z,p=R,C=b(d,Z,R),g=b(d,Z,R),!C||!g)?(y("a depth snapshot framebuffer is incomplete"),!1):!0},P=(f,Z)=>{const R=Math.max(1,Math.round(s*Z)),J=Math.max(1,Math.round(p*Z));if(n&&m&&R===I&&J===h)return!0;if(n&&f.deleteFramebuffer(n),m&&f.deleteTexture(m),m=f.createTexture(),n=f.createFramebuffer(),!m||!n)return y("the mask framebuffer could not be created"),!1;f.bindTexture(f.TEXTURE_2D,m),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,R,J,0,f.RGBA,f.UNSIGNED_BYTE,null),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.NEAREST),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.NEAREST),f.bindFramebuffer(f.FRAMEBUFFER,n),f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,m,0);const te=f.checkFramebufferStatus(f.FRAMEBUFFER)===f.FRAMEBUFFER_COMPLETE;return f.bindFramebuffer(f.FRAMEBUFFER,null),te?(I=R,h=J,k=new Uint8Array(R*J*4),G.width=R,G.height=J,!0):(y("the mask framebuffer is incomplete"),!1)},H=(f,Z)=>{const R=f.getParameter(f.FRAMEBUFFER_BINDING);f.getError(),f.bindFramebuffer(f.READ_FRAMEBUFFER,R),f.bindFramebuffer(f.DRAW_FRAMEBUFFER,Z.fbo),f.blitFramebuffer(0,0,s,p,0,0,s,p,f.DEPTH_BUFFER_BIT,f.NEAREST);const J=f.getError();return f.bindFramebuffer(f.FRAMEBUFFER,R),J!==f.NO_ERROR?(y(`the depth buffer could not be copied (GL error ${J})`),!1):!0},W=(f,Z)=>{if(!P(f,Z)||!C||!g||!n||!B||!k||!u)return;const R=I,J=h,te=f.getParameter(f.FRAMEBUFFER_BINDING),Ae=f.getParameter(f.VIEWPORT),ue=f.getParameter(f.VERTEX_ARRAY_BINDING);f.bindFramebuffer(f.FRAMEBUFFER,n),f.viewport(0,0,R,J),f.disable(f.DEPTH_TEST),f.disable(f.BLEND),f.disable(f.STENCIL_TEST),f.disable(f.CULL_FACE),f.colorMask(!0,!0,!0,!0),f.useProgram(B),f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,C.tex),f.uniform1i(S,0),f.activeTexture(f.TEXTURE1),f.bindTexture(f.TEXTURE_2D,g.tex),f.uniform1i(v,1),f.uniform2f(D,R,J),f.bindVertexArray(w),f.drawArrays(f.TRIANGLES,0,3),f.readPixels(0,0,R,J,f.RGBA,f.UNSIGNED_BYTE,k);const de=f.getError();if(f.bindVertexArray(ue),f.activeTexture(f.TEXTURE0),f.bindFramebuffer(f.FRAMEBUFFER,te),f.viewport(Ae[0],Ae[1],Ae[2],Ae[3]),de!==f.NO_ERROR){y(`the mask could not be read back (GL error ${de})`);return}let fe=0;for(let ge=3;ge<k.length;ge+=4)k[ge]>127&&(fe+=1);const he=new ImageData(new Uint8ClampedArray(k.buffer,k.byteOffset,k.length),R,J);u.putImageData(he,0,0),o({canvas:G,width:R,height:J,occludedShare:fe/(R*J)})},q={id:r,type:"custom",renderingMode:"3d",render:f=>{!c||l||!N(f)||!d||!C||H(d,C)}},K={id:a,type:"custom",renderingMode:"3d",render:(f,Z)=>{!c||l||(c=!1,!(!N(f)||!d||!g)&&H(d,g)&&W(d,E))},onRemove:()=>{x(),d&&B&&d.deleteProgram(B),d&&w&&d.deleteVertexArray(w),B=null,w=null,d=null,s=0,p=0}};let V=!1;const z=()=>{if(!(l||V||!e.style)){V=!0;try{if(!e.getLayer(a))e.addLayer(K);else{const Z=e.getLayersOrder();Z[Z.length-1]!==a&&e.moveLayer(a)}const f=Pn(e,i)??a;if(!e.getLayer(r))e.addLayer(q,f);else{const Z=e.getLayersOrder();Z[Z.indexOf(r)+1]!==f&&e.moveLayer(r,f)}}catch(f){console.warn(`${EA} placing the occlusion layers failed`,f)}finally{V=!1}}},$=()=>z();return e.on("styledata",$),e.isStyleLoaded()&&z(),{request:(f=1)=>{l||Q||(c=!0,E=Math.max(.1,Math.min(1,f)),z(),e.triggerRepaint())},destroy:()=>{l=!0,c=!1,e.off("styledata",$),e.style&&(e.getLayer(a)&&e.removeLayer(a),e.getLayer(r)&&e.removeLayer(r))}}}})))()}var Nn,On,Hn,Wn,qn,zn,Yn,er,Jn,Kn,Wl;function ql(){return(ql=ee((()=>{yl(),Nl(),ha(),GA(),cA(),jt(),Co(),Hl(),Nn=16,On=1.3,Hn=250,Wn="flow-field-particles",qn=100,zn=100,Yn=.5,er=[1,0,0,1,0,0],Jn=(t,e)=>{const[A,o,r,a,i,l]=e,[c,E,Q,d,s,p]=t;return[c*A+Q*o,E*A+d*o,c*r+Q*a,E*r+d*a,c*i+Q*l+s,E*i+d*l+p]},Kn=(t,e,A,o,r)=>{const a=new Float32Array(6),i=new Float32Array(6);[[A,o],[A+r,o],[A,o+r]].forEach(([S,v],D)=>{wt(t,S,v,a,D*2),wt(e,S,v,i,D*2)});const l=a[2]-a[0],c=a[3]-a[1],E=a[4]-a[0],Q=a[5]-a[1],d=l*Q-c*E;if(!Number.isFinite(d)||Math.abs(d)<1e-6)return null;const s=i[2]-i[0],p=i[3]-i[1],C=i[4]-i[0],g=i[5]-i[1],n=(s*Q-C*c)/d,m=(C*l-s*E)/d,I=(p*Q-g*c)/d,h=(g*l-p*E)/d,B=i[0]-(n*a[0]+m*a[1]),w=i[1]-(I*a[0]+h*a[1]);return[n,I,m,h,B,w].every(Number.isFinite)?[n,I,m,h,B,w]:null},Wl=t=>{if(t.volume?.url){const X=Pl(t,t.volume);if(X)return X}if(t.renderer==="webgl"){const X=vl(t);if(X)return X}const{map:e,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:i=Nn,animateWhileMoving:l=!0,viewportBuffer:c=On,debounceMs:E=Hn,id:Q=Wn,occlusion:d=!0,onActiveChange:s,onLoadingChange:p,onRasterLoaded:C,onError:g,fetchBuffer:n,preload:m}=t;let I={..._A,...t.params},h=!0,B=!1,w=null,S=null,v=null,D=1,k=1,G=!1,u=!1,y=null,b=0,F=null,x=null,T=null,N=er,P=0;const H=document.createElement("canvas");H.className=Q,H.style.position="absolute",H.style.left="0",H.style.top="0",H.style.pointerEvents="none";const W=H.getContext("2d");e.getCanvasContainer().appendChild(H);const q=document.createElement("canvas"),K=q.getContext("2d"),V=d?Ol({map:e,id:`${Q}-occlusion`,onMask:X=>{T=X,N=er}}):null;let z=0,$=0,f=1;const Z=()=>{const X=e.getContainer();z=X.clientWidth,$=X.clientHeight,f=window.devicePixelRatio||1;const me=Math.max(1,Math.round(z*f)),U=Math.max(1,Math.round($*f));H.width=me,H.height=U,H.style.width=`${z}px`,H.style.height=`${$}px`,W?.setTransform(f,0,0,f,0,0),q.width=me,q.height=U},R=()=>{W?.clearRect(0,0,z,$)},J=X=>{!W||!K||(K.setTransform(1,0,0,1,0,0),K.clearRect(0,0,q.width,q.height),K.drawImage(H,0,0),W.clearRect(0,0,z,$),W.transform(...X),W.drawImage(q,0,0,z,$),W.setTransform(f,0,0,f,0,0))},te=()=>{const X=e.getCenter();return{lng:X.lng,lat:X.lat,zoom:e.getZoom(),bearing:e.getBearing(),pitch:e.getPitch()}},Ae=(X,me)=>X.lng===me.lng&&X.lat===me.lat&&X.zoom===me.zoom&&X.bearing===me.bearing&&X.pitch===me.pitch,ue=X=>{const me=e.project(X);return[me.x,me.y]},de=(X,me,U)=>Fa(X,me,U,ue),fe=()=>{if(!w||!S||!v)return;const X=te(),me=uA(X.lat,X.zoom),U=e.getCenter(),ie=de(w,U,z*me/4);if(!ie)return;const re=Dt(w,U.lng,U.lat),ce=Kn(v.toScreen,ie,re.x,re.z,z*me/4);ce?(J(ce),N=Jn(ce,N)):R(),v={...v,toScreen:ie},TA(S,ie),x=X;const se=performance.now();V&&se-P>=zn&&(P=se,V.request(Yn))},he=()=>{G=!1,u=!1,y!==null&&(cancelAnimationFrame(y),y=null),R()},ge=()=>{!G||u||(u=!0,y!==null&&(cancelAnimationFrame(y),y=null),R())},ke=()=>{!G||!u||(u=!1,b=0,y=requestAnimationFrame(rt))},rt=X=>{if(y=null,!G||B||!W||!S||!v)return;x&&!Ae(x,te())&&fe();const me=b===0?1:Math.min(X-b,qn)/(1e3/60);b=X,W.globalCompositeOperation="destination-in",W.fillStyle=`rgba(0, 0, 0, ${Math.pow(D,me)})`,W.fillRect(0,0,z,$),W.globalCompositeOperation="source-over",F=pa(S,v,me);const{segments:U,segmentCount:ie}=S;W.beginPath();for(let re=0;re<ie;re++){const ce=re*4;W.moveTo(U[ce],U[ce+1]),W.lineTo(U[ce+2],U[ce+3])}W.strokeStyle=I.color,W.lineWidth=k,W.stroke(),T&&(W.globalCompositeOperation="destination-out",W.transform(...N),W.drawImage(T.canvas,0,0,z,$),W.setTransform(f,0,0,f,0,0),W.globalCompositeOperation="source-over"),y=requestAnimationFrame(rt)},Xe=X=>{if(B||!h||!w||!W||!gt.isActive()||!gt.isCovered())return!1;const me=e.getContainer();if((me.clientWidth!==z||me.clientHeight!==$)&&Z(),z===0||$===0)return!1;const U=te(),ie=e.getCenter(),re=uA(U.lat,U.zoom),ce=z*re*$*re,se=Eo(I.profile,U.zoom,I),Re=Math.min(Xt,Math.round(Math.sqrt(ce)*se.pathFactor)),be=de(w,ie,z*re/4);if(!be)return!1;const Ee=new Float32Array(2),Oe=Dt(w,ie.lng,ie.lat),je=Math.sign(wt(be,Oe.x,Oe.z,Ee,0)),$e=(ht,Rt)=>wt(be,ht,Rt,Ee,0)*je>0&&Ee[0]>=0&&Ee[0]<=z&&Ee[1]>=0&&Ee[1]<=$,Ge=e.getBounds(),st=Dt(w,Ge.getWest(),Ge.getNorth()),Te=Dt(w,Ge.getEast(),Ge.getSouth()),ft=da(w,{x0:(st.x+w.widthM/2)/w.cellSizeX,x1:(Te.x+w.widthM/2)/w.cellSizeX,z0:(st.z+w.heightM/2)/w.cellSizeY,z1:(Te.z+w.heightM/2)/w.cellSizeY},$e);if(v={raster:w,validCells:ft,toScreen:be,metresPerFrameMps:se.speed/60*re,maxAge:se.maxAge,screenWidth:z,screenHeight:$},D=se.fade,k=se.width,X||!S)S=ho(Re),LA(S,v,0);else{if(S.count!==Re){const ht=Math.min(S.count,Re);S=ma(S,Re),LA(S,v,ht)}TA(S,be)}return x=U,V?.request(1),!0},at=()=>{he(),Xe(!0)&&(b=0,G=!0,y=requestAnimationFrame(rt))},Ue=()=>{G?Xe(!1)&&ke():at()},gt=fa({map:e,service:A,scenario:o,layerPostfix:r,uvCorrection:a,minZoom:i,viewportBuffer:c,debounceMs:E,onRaster:X=>{if(B)return;const me=w;w=X,C?.({width:X.width,height:X.height,coverage:ca(X)}),S&&me&&Ia(S,me,X),e.isMoving()||Ue()},onActiveChange:X=>{s?.(X),X||he()},onLoadingChange:p,onError:g,fetchBuffer:n,preload:m}),At=()=>{l||ge()},et=()=>Ue(),ct=()=>{Z(),Ue()};return e.on("movestart",At),e.on("moveend",et),e.on("resize",ct),Z(),at(),{setVisible:X=>{h=X,H.style.display=X?"":"none",X?at():he()},setOpacity:X=>{H.style.opacity=String(Math.max(0,Math.min(1,X)))},setParams:X=>{I={...I,...X},G&&at()},isActive:()=>gt.isActive(),getStats:()=>F,destroy:()=>{B=!0,he(),V?.destroy(),gt.destroy(),e.off("movestart",At),e.off("moveend",et),e.off("resize",ct),H.remove()}}}})))()}function zl(){return(zl=ee((()=>{ql(),cA(),jt()})))()}var zr;function Yl(){return(Yl=ee((()=>{Pt(),zr=(t,{anisotropy:e=1,seed:A=1234567}={})=>{let o=A;const r=()=>(o=o*16807%2147483647,(o-1)/2147483646),a=(v,D,k,G)=>{const u=[];for(;u.length<v;){const y=Math.round((r()*2-1)*k),b=Math.round((r()*2-1)*k),F=Math.hypot(y,b);F<D||F>k||e<1&&Math.abs(y)>e*Math.abs(b)||u.push({kx:y,ky:b,amp:1/Math.pow(F,G),phase:r()*Math.PI*2})}return u},i=a(200,3,28,.95),l=a(40,3,26,.9),c=t*t,E=new Float32Array(c),Q=new Float32Array(c),d=new Float32Array(c),s=new Float32Array(c),p=Math.PI*2;for(let v=0;v<t;v++){const D=v/t;for(let k=0;k<t;k++){const G=k/t,u=v*t+k;let y=0,b=0,F=0;for(const T of i){const N=p*(T.kx*G+T.ky*D)+T.phase;y+=T.amp*Math.sin(N);const P=T.amp*Math.cos(N)*p;b+=P*T.kx,F+=P*T.ky}let x=0;for(const T of l)x+=T.amp*Math.sin(p*(T.kx*G+T.ky*D)+T.phase);E[u]=y,Q[u]=b,d[u]=F,s[u]=x}}const C=v=>{let D=1/0,k=-1/0;for(const G of v)G<D&&(D=G),G>k&&(k=G);return[D,k]},[g,n]=C(E),[m,I]=C(s);let h=0;for(let v=0;v<c;v++)h=Math.max(h,Math.abs(Q[v]),Math.abs(d[v]));const B=sa.toHalfFloat,w=new Uint16Array(c*4);for(let v=0;v<c;v++)w[v*4]=B(.5+.5*Q[v]/h),w[v*4+1]=B(.5+.5*d[v]/h),w[v*4+2]=B((s[v]-m)/(I-m)),w[v*4+3]=B((E[v]-g)/(n-g));const S=new Kt(w,t,t,Ve,Ct);return S.wrapS=Ga,S.wrapT=Ga,S.minFilter=ua,S.magFilter=ot,S.generateMipmaps=!0,S.colorSpace="",S.needsUpdate=!0,S}})))()}var Ac,Vn,Xn,jn,$n,Zn,Jl,ei;function Kl(){return(Kl=ee((()=>{Pt(),Ac=2,Vn=.4,Xn=3,jn=.5,$n=`
  // the world into the water mesh's own metres
  uniform mat4 uFrameInverse;
  varying vec3 vLocal;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vLocal = (uFrameInverse * world).xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Zn=`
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
    float obstacle = g.g * step(${Vn.toFixed(2)}, above) * step(above, ${Xn.toFixed(2)});
    gl_FragColor = vec4(obstacle, 0.0, 0.0, 1.0);
  }
`,Jl=()=>{const t=new Ft({uniforms:{uFrameInverse:{value:new Gr},uGround:{value:null},uOrigin:{value:new Le},uSize:{value:new Le(1,1)},uHeightScale:{value:1}},vertexShader:$n,fragmentShader:Zn,side:2}),e=new la;e.matrixAutoUpdate=!1;const A=new vg().setFromEuler(new Cg(-Math.PI/2,0,0)),o=new Gr;let r=null,a=new Uint8Array(0),i=null,l=null,c=0,E=0;const Q=p=>{if(l===p)return;l=p;const{cols:C,rows:g,ground:n,depth:m}=p,I=new Float32Array(C*g*4);c=1/0,E=-1/0;for(let h=0;h<C*g;h++)I[h*4]=n[h],I[h*4+1]=m[h]>0?1:0,n[h]<c&&(c=n[h]),n[h]>E&&(E=n[h]);i?.dispose(),i=new Kt(I,C,g,Ve,Jt),i.minFilter=Bt,i.magFilter=Bt,i.flipY=!1,i.generateMipmaps=!1,i.needsUpdate=!0,t.uniforms.uGround.value=i};return{render:(p,C,g,n,m)=>{if(!C.length||m<=0)return null;Q(n);const{cols:I,rows:h,cell:B,x0:w,z0:S}=n,v=I*2,D=h*2,k=I*B,G=h*B;(!r||r.width!==v||r.height!==D)&&(r?.dispose(),r=new fo(v,D,{type:pe,format:Ve,minFilter:Bt,magFilter:Bt,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),a=new Uint8Array(v*D*4));const u=E*m+200;e.left=-k/2,e.right=k/2,e.top=G/2,e.bottom=-G/2,e.near=0,e.far=u-c*m+50,e.updateProjectionMatrix(),g.updateMatrixWorld(),o.compose(new xA(w+k/2,u,S+G/2),A,new xA(1,1,1)),e.matrix.multiplyMatrices(g.matrixWorld,o),e.matrixWorldNeedsUpdate=!0,e.updateMatrixWorld(!0),t.uniforms.uFrameInverse.value.copy(g.matrixWorld).invert(),t.uniforms.uOrigin.value.set(w,S),t.uniforms.uSize.value.set(k,G),t.uniforms.uHeightScale.value=m;const y=[];for(const H of C)H.traverseVisible(W=>{if(!W.isMesh)return;const q=W;y.push([q,q.material]),q.material=t});const b=p.getContext(),F=b.getParameter(b.VIEWPORT),x=p.getRenderTarget(),T=p.autoClear,N=p.getClearColor(new zt),P=p.getClearAlpha();p.autoClear=!1,p.setRenderTarget(r),p.setClearColor(0,0),p.clear(!0,!0,!1);try{for(const H of C)p.render(H,e);p.readRenderTargetPixels(r,0,0,v,D,a)}finally{for(const[H,W]of y)H.material=W;p.setRenderTarget(x),p.state.viewport(new kA(F[0],F[1],F[2],F[3])),p.setClearColor(N,P),p.autoClear=T}return y.length?ei(a,v,D,n):null},dispose:()=>{r?.dispose(),i?.dispose(),t.dispose()}}},ei=(t,e,A,o)=>{const r=new Uint8Array(e*A);for(let n=0;n<A;n++){const m=A-1-n;for(let I=0;I<e;I++)r[m*e+I]=t[(n*e+I)*4]>127?1:0}const a=new Uint8Array(e*A);let i=0;for(let n=0;n<A;n++)for(let m=0;m<e;m++){const I=n*e+m;if(!r[I])continue;let h=0;for(let B=-1;B<=1;B++){const w=n+B;if(!(w<0||w>=A))for(let S=-1;S<=1;S++){const v=m+S;(S||B)&&v>=0&&v<e&&(h+=r[w*e+v])}}h>=2&&(a[I]=1,i++)}const l=Math.max(1,Math.round(4/o.cell)),c=new Float32Array(e*A);for(let n=0;n<A;n++){let m=0;for(let I=-l;I<=l;I++)I>=0&&I<e&&(m+=a[n*e+I]);for(let I=0;I<e;I++){c[n*e+I]=m;const h=I-l,B=I+l+1;h>=0&&(m-=a[n*e+h]),B<e&&(m+=a[n*e+B])}}const E=(2*l+1)*(2*l+1),Q=new Uint8Array(e*A*4);for(let n=0;n<e;n++){let m=0;for(let I=-l;I<=l;I++)I>=0&&I<A&&(m+=c[I*e+n]);for(let I=0;I<A;I++){const h=I*e+n,B=a[h]?1:Math.min(1,2*m/E);Q[h*4]=Math.round(B*255),Q[h*4+1]=a[h]*255;const w=I-l,S=I+l+1;w>=0&&(m-=c[w*e+n]),S<A&&(m+=c[S*e+n])}}const d=new Kt(Q,e,A,Ve,pe);d.minFilter=ot,d.magFilter=ot,d.wrapS=Gt,d.wrapT=Gt,d.flipY=!1,d.generateMipmaps=!1,d.needsUpdate=!0;const{cols:s,rows:p}=o,C=o.depth.slice(),g=jn*2*2;for(let n=0;n<p;n++)for(let m=0;m<s;m++){let I=0;for(let h=0;h<2;h++)for(let B=0;B<2;B++)I+=a[(n*2+h)*e+m*2+B];I>=g&&(C[n*s+m]=0)}return{texture:d,depth:C,count:i}}})))()}var Ye,ti,Vl;function Xl(){return(Xl=ee((()=>{Ye={WIDTH:256,HEIGHT:257,BITS_PER_SAMPLE:258,COMPRESSION:259,STRIP_OFFSETS:273,SAMPLES_PER_PIXEL:277,ROWS_PER_STRIP:278,STRIP_BYTE_COUNTS:279,TILE_WIDTH:322,TILE_LENGTH:323,TILE_OFFSETS:324,TILE_BYTE_COUNTS:325,SAMPLE_FORMAT:339,MODEL_PIXEL_SCALE:33550,MODEL_TIEPOINT:33922,GDAL_NODATA:42113},ti={1:1,2:1,3:2,4:4,5:8,11:4,12:8,16:8},Vl=t=>{const e=new DataView(t),A=e.getUint16(0,!1);if(A!==18761&&A!==19789)throw new Error("not a TIFF");const o=A===18761;if(e.getUint16(2,o)!==42)throw new Error("BigTIFF or unknown TIFF version");const r=e.getUint32(4,o),a=e.getUint16(r,o),i=new Map;for(let w=0;w<a;w++){const S=r+2+w*12,v=e.getUint16(S,o),D=e.getUint16(S+2,o),k=e.getUint32(S+4,o),G=(ti[D]??1)*k<=4?S+8:e.getUint32(S+8,o);i.set(v,{type:D,count:k,offset:G})}const l=w=>{const S=i.get(w);if(!S)return[];const v=[];for(let D=0;D<S.count;D++)switch(S.type){case 3:v.push(e.getUint16(S.offset+D*2,o));break;case 4:v.push(e.getUint32(S.offset+D*4,o));break;case 11:v.push(e.getFloat32(S.offset+D*4,o));break;case 12:v.push(e.getFloat64(S.offset+D*8,o));break;default:v.push(e.getUint8(S.offset+D))}return v},c=(w,S)=>l(w)[0]??S,E=w=>{const S=i.get(w);if(!S)return null;let v="";for(let D=0;D<S.count;D++){const k=e.getUint8(S.offset+D);if(k===0)break;v+=String.fromCharCode(k)}return v},Q=c(Ye.WIDTH,0),d=c(Ye.HEIGHT,0);if(c(Ye.COMPRESSION,1)!==1)throw new Error("compressed TIFF");if(c(Ye.BITS_PER_SAMPLE,32)!==32||c(Ye.SAMPLE_FORMAT,1)!==3)throw new Error("TIFF is not Float32");if(c(Ye.SAMPLES_PER_PIXEL,1)!==1)throw new Error("TIFF has bands");const s=new Float32Array(Q*d),p=(w,S,v)=>{for(let D=0;D<v;D++)s[S+D]=e.getFloat32(w+D*4,o)};if(i.has(Ye.TILE_OFFSETS)){const w=c(Ye.TILE_WIDTH,Q),S=c(Ye.TILE_LENGTH,d),v=l(Ye.TILE_OFFSETS),D=Math.ceil(Q/w);v.forEach((k,G)=>{const u=G%D*w,y=Math.floor(G/D)*S;for(let b=0;b<S&&y+b<d;b++){const F=Math.min(w,Q-u);p(k+b*w*4,(y+b)*Q+u,F)}})}else{const w=l(Ye.STRIP_OFFSETS),S=c(Ye.ROWS_PER_STRIP,d);w.forEach((v,D)=>{const k=D*S,G=Math.min(S,d-k);p(v,k*Q,G*Q)})}const[C=1,g=1]=l(Ye.MODEL_PIXEL_SCALE),n=l(Ye.MODEL_TIEPOINT),m=(n[3]??0)-(n[0]??0)*C,I=(n[4]??0)+(n[1]??0)*g,h=E(Ye.GDAL_NODATA),B=h!==null&&h.trim()!==""?Number(h.trim()):null;return{data:s,width:Q,height:d,originX:m,originY:I,pixelX:C,pixelY:g,noData:B!==null&&Number.isFinite(B)?B:null}}})))()}var tr,tA,AA,Ot,Ar,or,JA,KA,Ai,oi,VA,XA,Ht,rr,jA,ri,ai,ni,jl,ii;function $l(){return($l=ee((()=>{Pg(),Xl(),tr=.02,tA=6378137,AA=Math.PI*tA,Ot=180/Math.PI,Ar=t=>(t+AA)/(2*AA),or=t=>(AA-t)/(2*AA),JA=t=>t/tA*Ot,KA=t=>Math.atan(Math.sinh(t/tA))*Ot,Ai=t=>t/Ot*tA,oi=t=>tA*Math.log(Math.tan(Math.PI/4+t/Ot/2)),VA=(t,e,A,o,r,a,i)=>`${t}/gdalProcessor?${new URLSearchParams({REQUEST:"translate",SRS:A,BBOX:`${o},${i},${a},${r}`,LAYERS:e,FORMAT:"image/tiff"}).toString()}`,XA=async(t,e)=>{const A=await fetch(t,{signal:e});if(!A.ok)throw new Error(`gdalProcessor HTTP ${A.status}`);return Vl(await A.arrayBuffer())},Ht=(t,e)=>Number.isFinite(e)&&e!==t.noData,rr=(t,e,A)=>{const o=(e-t.originX)/t.pixelX-.5,r=(t.originY-A)/t.pixelY-.5,a=Math.floor(o),i=Math.floor(r),{width:l,height:c,data:E}=t,Q=Math.round(o),d=Math.round(r);if(Q<0||d<0||Q>=l||d>=c)return NaN;if(a>=0&&i>=0&&a<l-1&&i<c-1){const p=E[i*l+a],C=E[i*l+a+1],g=E[(i+1)*l+a],n=E[(i+1)*l+a+1];if(Ht(t,p)&&Ht(t,C)&&Ht(t,g)&&Ht(t,n)){const m=o-a,I=r-i;return(p*(1-m)+C*m)*(1-I)+(g*(1-m)+n*m)*I}}const s=E[d*l+Q];return Ht(t,s)?s:NaN},jA=Ng,ri=async(t,e,A,o)=>{const r=jA.url.replace("{z}",String(t)).replace("{x}",String(e)).replace("{y}",String(A)),a=await fetch(r,{signal:o});if(!a.ok)return null;const i=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),l=new OffscreenCanvas(i.width,i.height),c=l.getContext("2d",{willReadFrequently:!0});return c?(c.drawImage(i,0,0),i.close(),c.getImageData(0,0,l.width,l.height)):null},ai=async(t,e,A,o,r)=>{const a=jA.maxzoom,i=2**a,l=Math.floor(t*i),c=Math.floor(e*i),E=Math.floor(A*i),Q=Math.floor(o*i),d=E-l+1,s=Q-c+1,p=jA.tileSize,C=d*p,g=new Float32Array(C*s*p).fill(NaN),n=[];for(let m=c;m<=Q;m++)for(let I=l;I<=E;I++)n.push(ri(a,I,m,r).then(h=>{if(!h)return;const B=(I-l)*p,w=(m-c)*p,S=h.data;for(let v=0;v<h.height;v++)for(let D=0;D<h.width;D++){const k=(v*h.width+D)*4,G=S[k]*256+S[k+1]+S[k+2]/256-32768;g[(w+v)*C+B+D]=G>-1e3?G:NaN}}));return await Promise.all(n),{zoom:a,x0:l,y0:c,size:p,cols:d,heights:g}},ni=(t,e,A)=>{const o=2**t.zoom*t.size,r=t.cols*t.size,a=t.heights.length/r,i=e*o-t.x0*t.size-.5,l=A*o-t.y0*t.size-.5,c=Math.max(0,Math.min(r-2,Math.floor(i))),E=Math.max(0,Math.min(a-2,Math.floor(l))),Q=Math.max(0,Math.min(1,i-c)),d=Math.max(0,Math.min(1,l-E)),s=t.heights,p=s[E*r+c],C=s[E*r+c+1],g=s[(E+1)*r+c],n=s[(E+1)*r+c+1];return(p*(1-Q)+C*Q)*(1-d)+(g*(1-Q)+n*Q)*d},jl=async t=>{const{service:e,scenario:A,lng:o,lat:r,sizeM:a,signal:i}=t,l=t.uvCorrection??{u:-1,v:-1},c=a/2/Math.cos(r/Ot),E=Ai(o),Q=oi(r),d=E-c,s=E+c,p=Q-c,C=Q+c,g=4/Math.cos(r/Ot),n=JA(d-g),m=JA(s+g),I=KA(p-g),h=KA(C+g),[B,w,S]=await Promise.all([XA(VA(e,`docs/${A}depth3857.tif`,"EPSG:3857",d,p,s,C),i),XA(VA(e,`docs/${A}u84.tif`,"EPSG:4326",n,I,m,h),i),XA(VA(e,`docs/${A}v84.tif`,"EPSG:4326",n,I,m,h),i)]),v=B.width,D=B.height,k=v*D,G=B.pixelX,u=Ar(B.originX),y=or(B.originY),b=G/(2*AA),F=await ai(u,y,u+v*b,y+D*b,i),x=new Float32Array(k),T=new Float32Array(k),N=new Float32Array(k),P=new Float32Array(k),H=new Float32Array(k);let W=0,q=0,K=0,V=0;for(let f=0;f<D;f++){const Z=B.originY-(f+.5)*G,R=KA(Z),J=or(Z);for(let te=0;te<v;te++){const Ae=f*v+te,ue=B.originX+(te+.5)*G,de=B.data[Ae],fe=Ht(B,de)&&de>=tr;x[Ae]=fe?de:0;const he=ni(F,Ar(ue),J);if(T[Ae]=he,Number.isFinite(he)&&(K+=he,V++),fe){q++;const ge=JA(ue),ke=rr(w,ge,R),rt=rr(S,ge,R);if(Number.isFinite(ke)&&Number.isFinite(rt)){N[Ae]=ke*l.u,P[Ae]=-rt*l.v;const Xe=Math.hypot(N[Ae],P[Ae]);Xe>W&&(W=Xe)}}}}const z=V?K/V:0;for(let f=0;f<k;f++)Number.isFinite(T[f])||(T[f]=z),H[f]=T[f]+x[f];ii(H,x,T,v,D);const $=1/t.mercPerMeter;return{cols:v,rows:D,x0:(u-t.originMercX)*$,z0:(y-t.originMercY)*$,cell:b*$,depth:x,ground:T,vx:N,vz:P,level:H,maxSpeed:W,wetShare:q/k}},ii=(t,e,A,o,r)=>{const a=new Float32Array(t.length);for(let i=0;i<2;i++){a.set(t);for(let l=0;l<r;l++)for(let c=0;c<o;c++){const E=l*o+c;if(e[E]<=0)continue;let Q=0,d=0;for(let s=-1;s<=1;s++){const p=l+s;if(!(p<0||p>=r))for(let C=-1;C<=1;C++){const g=c+C;if(g<0||g>=o)continue;const n=p*o+g;e[n]<=0||(Q+=t[n],d++)}}a[E]=Math.max(Q/d,A[E]+tr)}t.set(a)}}})))()}var oc,rc,si,li,ui,$A,gi,ci,ZA,Zl;function eu(){return(eu=ee((()=>{Pt(),oc=4,rc=15,si=.4,li=1,ui=1.1,$A=.8,gi=.8,ci=9.81,ZA=sa.toHalfFloat,Zl=t=>{const{cols:e,rows:A,cell:o,depth:r,vx:a,vz:i}=t,l=e*A,c=new Float32Array(l),E=new Float32Array(l),Q=new Float32Array(l),d=(I,h)=>{const B=Math.round(I),w=Math.round(h);return B<0||w<0||B>=e||w>=A?!1:r[w*e+B]>0},s=(I,h)=>{const B=Math.round(I),w=Math.round(h);return B>=0&&w>=0&&B<e&&w<A},p=Math.ceil(4/o),C=Math.ceil(2.5*$A/o),g=2*$A*$A,n=(I,h,B,w,S,v)=>{const k=Math.ceil(15/o/.5);for(let G=0;G<=k;G++){const u=G*.5,y=I+B*u,b=h+w*u;if(!s(y,b)||!d(y,b))return;const F=Math.round(b)*e+Math.round(y),x=Math.hypot(a[F],i[F]);if(x>0&&(a[F]*S+i[F]*v)/x<gi)return;const T=1-u*o/15,N=Math.round(y),P=Math.round(b);for(let H=-C;H<=C;H++){const W=P+H;if(!(W<0||W>=A))for(let q=-C;q<=C;q++){const K=N+q;if(K<0||K>=e)continue;const V=(K-y)*o,z=(W-b)*o,$=T*Math.exp(-(V*V+z*z)/g),f=W*e+K;$>E[f]&&(E[f]=$)}}}};for(let I=0;I<A;I++)for(let h=0;h<e;h++){const B=I*e+h,w=r[B];if(w<=0)continue;const S=Math.hypot(a[B],i[B]);if(S<si)continue;const v=a[B]/S,D=i[B]/S;for(let F=1;F<=p;F++){const x=h+v*F,T=I+D*F;if(!s(x,T))break;if(!d(x,T)){c[B]=Math.max(0,1-(F-.5)*o/4);break}}if(S<li)continue;const k=S/Math.sqrt(ci*Math.max(w,.03));if(k<ui||d(h-v,I-D)||!s(h-v,I-D))continue;const G=d(h-v-D,I-D+v),u=d(h-v+D,I-D-v);if(!G&&!u)continue;Q[B]=1;const y=1/k,b=Math.sqrt(1-y*y);n(h,I,b*v-y*D,b*D+y*v,v,D),n(h,I,b*v+y*D,b*D-y*v,v,D)}const m=new Uint16Array(l*4);for(let I=0;I<A;I++)for(let h=0;h<e;h++){const B=I*e+h;if(r[B]<=0)continue;let w=0,S=0,v=0;for(let D=-1;D<=1;D++){const k=I+D;if(!(k<0||k>=A))for(let G=-1;G<=1;G++){const u=h+G;if(u<0||u>=e)continue;const y=k*e+u;r[y]<=0||(w+=c[y],S=Math.max(S,Q[y]),v++)}}m[B*4]=ZA(w/v),m[B*4+1]=ZA(E[B]),m[B*4+2]=ZA(S),m[B*4+3]=0}return m}})))()}var po,_t,tt,ac,Wt,CA,Ra,ar,fi,eo,hi,di,mi,BA,oA,Ii,pi,Ei,Ci,Bi,Ma;function Bo(){return(Bo=ee((()=>{Pt(),po=1024,_t=po,tt=1/16,ac=_t*tt,Wt=32,CA=1.2,Ra=CA,ar=Math.min(.49,(CA/Wt/tt)**2),fi=4,eo=.9914,hi=.8*(1.9914-4*ar)/8,di=.9947,mi=5e-4,BA=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,oA=32,Ii=512,pi=`
  precision highp float;
  uniform sampler2D uState;
  // per drop: centre u, v, radius (uv), strength (metres, may be negative)
  uniform vec4 uDrops[${oA}];
  uniform int uDropCount;
  varying vec2 vUv;
  void main() {
    vec4 state = texture2D(uState, vUv);
    for (int i = 0; i < ${oA}; i++) {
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
`,Ei=`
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
`,Ci=`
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
`,Bi=`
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
`,Ma=(t={})=>{const e=()=>new fo(_t,_t,{type:Ct,format:Ve,minFilter:ot,magFilter:ot,wrapS:Gt,wrapT:Gt,depthBuffer:!1,stencilBuffer:!1});let A=e(),o=e(),r=t.motion?e():null,a=t.motion?e():null,i=!1;const l=new la(-1,1,1,-1,0,1),c=new uo(new ol(2,2));c.frustumCulled=!1;const E=new rl;E.add(c);const Q=new Le(1/_t,1/_t),d=new Ft({vertexShader:BA,fragmentShader:pi,uniforms:{uState:{value:null},uDrops:{value:Array.from({length:oA},()=>new kA)},uDropCount:{value:0}},depthTest:!1,depthWrite:!1}),s=new Ft({vertexShader:BA,fragmentShader:Ei,uniforms:{uState:{value:null},uTexel:{value:Q},uCourant2:{value:ar},uKept:{value:eo},uViscous:{value:0},uObstacle:{value:new Le},uObstacleRadius:{value:0},uHasCurrent:{value:0},uCurrent:{value:null},uCurrentOrigin:{value:new Le},uCurrentSize:{value:new Le(1,1)},uFieldOrigin:{value:new Le},uFieldMeters:{value:64},uStepSeconds:{value:1/Wt},uWake:{value:.004}},depthTest:!1,depthWrite:!1}),p=new Ft({vertexShader:BA,fragmentShader:Ci,uniforms:{uState:{value:null},uOffset:{value:new Le}},depthTest:!1,depthWrite:!1}),C=new Ft({vertexShader:BA,fragmentShader:Bi,uniforms:{uState:{value:null},uMotion:{value:null},uTexel:{value:Q},uKept:{value:eo},uShiftKept:{value:di},uDrive:{value:CA*CA/Wt/tt},uStepSeconds:{value:1/Wt},uObstacle:s.uniforms.uObstacle,uObstacleRadius:s.uniforms.uObstacleRadius,uHasCurrent:s.uniforms.uHasCurrent,uCurrent:s.uniforms.uCurrent,uCurrentOrigin:s.uniforms.uCurrentOrigin,uCurrentSize:s.uniforms.uCurrentSize,uFieldOrigin:s.uniforms.uFieldOrigin,uFieldMeters:s.uniforms.uFieldMeters},depthTest:!1,depthWrite:!1}),g=new fg({color:0}),n=new Le(-32,-32),m=new Le(0,0),I=[];let h=null,B=0,w=1/0,S=!1;const v=(u,y)=>({u:(u-n.x)/64,v:(y-n.y)/64}),D=(u,y,b)=>{if(c.material=y,u.setRenderTarget(o),u.render(E,l),b){const F=A;A=o,o=F}},k=(u,y)=>{if(!r||!a)return;c.material=y,u.setRenderTarget(a),u.render(E,l);const b=r;r=a,a=b},G=(u,y,b=.3)=>{const F=b*64,x=(1-b)*64,T=n.x+m.x*tt,N=n.y+m.y*tt,P=u-T,H=y-N;if(S&&P>=F&&P<=x&&H>=F&&H<=x)return;const W=Math.round((u-64/2)/tt)*tt,q=Math.round((y-64/2)/tt)*tt;if(!S){n.set(W,q),S=!0;return}m.set(Math.round((W-n.x)/tt),Math.round((q-n.y)/tt))};return{texture:()=>A.texture,motionTexture:()=>r?.texture??null,origin:n,sizeMeters:64,drop:(u,y,b,F)=>{S||G(u,y),!(I.length>=Ii)&&(I.push({x:u,z:y,r:b,s:F}),w=0)},follow:G,setViscosity:u=>{s.uniforms.uViscous.value=Math.min(1,Math.max(0,u))*hi},setObstacle:(u,y,b)=>{h={x:u,z:y,r:b}},clearObstacle:()=>{h=null},setCurrent:u=>{const y=s.uniforms;if(!u){y.uHasCurrent.value=0,y.uCurrent.value=null;return}y.uHasCurrent.value=1,y.uCurrent.value=u.texture,y.uCurrentOrigin.value.copy(u.origin),y.uCurrentSize.value.copy(u.sizeMeters)},setObstacleWake:u=>{s.uniforms.uWake.value=Math.max(0,u)},advance:(u,y)=>{const b=u.getContext(),F=b.getParameter(b.FRAMEBUFFER_BINDING),x=b.getParameter(b.VIEWPORT),T=u.getRenderTarget();if(u.resetState(),!i){c.material=g,u.setRenderTarget(A),u.render(E,l),u.setRenderTarget(o),u.render(E,l);for(const P of[r,a])P&&(u.setRenderTarget(P),u.render(E,l));i=!0}(m.x!==0||m.y!==0)&&(p.uniforms.uState.value=A.texture,p.uniforms.uOffset.value.set(m.x/_t,m.y/_t),D(u,p,!0),r&&(p.uniforms.uState.value=r.texture,k(u,p)),n.x+=m.x*tt,n.y+=m.y*tt,m.set(0,0));const N=d.uniforms.uDrops.value;for(let P=0;P<I.length;P+=oA){const H=I.slice(P,P+oA);H.forEach((W,q)=>{const{u:K,v:V}=v(W.x,W.z);N[q].set(K,V,W.r/64,W.s)}),d.uniforms.uDropCount.value=H.length,d.uniforms.uState.value=A.texture,D(u,d,!0)}if(I.length=0,h){const{u:P,v:H}=v(h.x,h.z);s.uniforms.uObstacle.value.set(P,H),s.uniforms.uObstacleRadius.value=h.r/64}else s.uniforms.uObstacleRadius.value=0;for(B=Math.min(fi,B+y*Wt),s.uniforms.uFieldOrigin.value.copy(n);B>=1;)s.uniforms.uState.value=A.texture,D(u,s,!0),r&&(C.uniforms.uState.value=A.texture,C.uniforms.uMotion.value=r.texture,k(u,C)),B-=1;w+=y,u.setRenderTarget(T),u.resetState(),b.bindFramebuffer(b.FRAMEBUFFER,F),b.viewport(x[0],x[1],x[2],x[3])},isActive:()=>w<Math.log(mi/.1)/Math.log(eo)/Wt,dispose:()=>{A.dispose(),o.dispose(),r?.dispose(),a?.dispose(),C.dispose(),c.geometry.dispose(),d.dispose(),s.dispose(),p.dispose(),g.dispose()}}}})))()}var to,nc,nr,ir,wA,sr,Yr,wi,QA,tu,Au,ou,ru,au,nu;function iu(){return(iu=ee((()=>{Bo(),to=`
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
`,nc=256,nr=`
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
`,ir=`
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
`,wA=`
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
`,sr=`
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
    float scale = uRippleGain * uRingPull * sqrt(9.81 / h) / ${Ra.toFixed(3)};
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
`,Yr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,wi=.25,QA=`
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
`,tu=`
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

  ${to}
  ${QA}
  ${wA}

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
`,Au=`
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
  ${QA}
  void main() {
    vec3 p = position;
    // waves under about three metres would alias on the one-metre grid
    float lift = surfaceWave(p.xz, 2.5).x;
    p.y = (p.y + lift) * uHeightScale + uLift;
    vPos = p;
    vDepth = aDepth;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,ou=`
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
  ${wA}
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

  ${QA}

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
`,ru=`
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

  ${to}
  ${nr}
  ${ir}
  ${wA}
  ${sr}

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
`,au=`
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
  ${QA}
  ${to}
  ${nr}
  ${ir}
  ${wA}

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
    bool wakes = uParticleRipples > 0.0 && wakeHash < ${wi} && !isBubble && !isOil;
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
`,nu=`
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
  ${sr}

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
`})))()}var Vt,UA,gA,Je,su,lu,wo;function Qo(){return(Qo=ee((()=>{Vt={flowSpeed:{group:"flow",label:"flow speed ×",value:1.8,min:.5,max:6,step:.1,water:"uFlowSpeed",sim:"uFlowSpeed"},cycle:{group:"flow",label:"flow-map cycle s",value:.9,min:.3,max:3,step:.05,water:"uCycle"},smear:{group:"flow",label:"streak length m",value:1.1,min:0,max:3,step:.05,water:"uSmear"},roughness:{group:"flow",label:"roughness",value:1.5,min:.2,max:4,step:.05,water:"uRoughness"},turbulence:{group:"flow",label:"churn m",value:.9,min:0,max:3,step:.05,water:"uTurbulence"},waveHeight:{group:"waves",label:"height",value:1.35,min:0,max:3,step:.05,water:"uWaveHeight"},waveLength:{group:"waves",label:"length m",value:4.5,min:1.5,max:15,step:.1,water:"uWaveLength"},waveTempo:{group:"waves",label:"tempo ×",value:1,min:0,max:4,step:.05,water:"uWaveTempo"},directional:{group:"waves",label:"follow flow",value:.5,min:0,max:1,step:.05,water:"uDirectional"},flowCell:{group:"waves",label:"flow cell m",value:3,min:1,max:8,step:.25,water:"uFlowCell"},coarseSpeed:{group:"waves",label:"coarse speed ×",value:.25,min:0,max:1,step:.05,water:"uCoarseSpeed"},fineSpeed:{group:"waves",label:"fine speed ×",value:1,min:.2,max:3,step:.05,water:"uFineSpeed"},tilingBySpeed:{group:"waves",label:"denser with speed",value:.12,min:0,max:.5,step:.01,water:"uTilingBySpeed"},rippleBySpeed:{group:"waves",label:"stronger with speed",value:1,min:0,max:3,step:.05,water:"uRippleBySpeed"},standingHeight:{group:"surface",label:"standing waves m",value:.3,min:0,max:1.5,step:.01,water:"uStandingHeight"},standingLength:{group:"surface",label:"standing length ×",value:1,min:.3,max:3,step:.05,water:"uStandingLength"},surgeHeight:{group:"surface",label:"surges m",value:.08,min:0,max:.6,step:.01,water:"uSurgeHeight"},surgeLength:{group:"surface",label:"surge length m",value:2,min:2,max:25,step:.5,water:"uSurgeLength"},gaugeWake:{group:"waves",label:"gauge bow wave",value:2.5,min:0,max:3,step:.1},gaugeRipples:{group:"waves",label:"gauge ripples",value:2,min:0,max:4,step:.1,water:"uGaugeRipples"},bow:{group:"obstacles",label:"bow wave ×",value:1,min:0,max:3,step:.05,water:"uBow"},bowFoam:{group:"obstacles",label:"bow foam",value:.8,min:0,max:2,step:.05,sim:"uBowFoam"},wake:{group:"obstacles",label:"wake waves ×",value:1,min:0,max:3,step:.05,water:"uWake"},wakeFoam:{group:"obstacles",label:"wake foam",value:1,min:0,max:2,step:.05,sim:"uWakeFoam"},opacityShallow:{group:"body",label:"opacity shallow",value:.62,min:0,max:1,step:.01,water:"uOpacityShallow"},murk:{group:"body",label:"murk per m",value:4,min:.5,max:15,step:.1,water:"uMurk"},whitewater:{group:"foam",label:"whitewater",value:.7,min:0,max:1.5,step:.05,water:"uWhitewater"},foamRate:{group:"foam",label:"foam emitters ×",value:.5,min:0,max:4,step:.1,sim:"uFoamRate"},foamAmount:{group:"foam",label:"foam visibility ×",value:.3,min:0,max:3,step:.05,water:"uFoamAmount"},glint:{group:"light",label:"glints ×",value:.4,min:0,max:3,step:.05,water:"uGlint"},sediment:{group:"foam",label:"sediment streaks",value:.35,min:0,max:1,step:.05,water:"uSediment"},particleAmount:{group:"particles",label:"amount",value:.5,min:0,max:1,step:.05},particleSize:{group:"particles",label:"size m",value:.12,min:.03,max:.5,step:.01,water:"uParticleSize"},particleSpeed:{group:"particles",label:"speed ×",value:1,min:0,max:3,step:.05,water:"uParticleSpeed"},particleStreak:{group:"particles",label:"streak s",value:.08,min:0,max:.4,step:.01,water:"uParticleStreak"},particleFoamBias:{group:"particles",label:"in foam lines",value:.8,min:0,max:1,step:.05,water:"uParticleFoamBias"},particleRipples:{group:"particles",label:"ripples",value:.7,min:0,max:2,step:.05,water:"uParticleRipples"},particleRippleLength:{group:"particles",label:"ripple length m",value:1.2,min:.3,max:4,step:.1,water:"uParticleRippleLength"},particleDebris:{group:"particles",label:"debris share",value:.33,min:0,max:1,step:.05,water:"uParticleDebris"},particleLeaves:{group:"particles",label:"leaves share",value:.08,min:0,max:1,step:.01,water:"uParticleLeaves"},particleBubbles:{group:"particles",label:"air bubbles share",value:.15,min:0,max:1,step:.01,water:"uParticleBubbles"},particleOil:{group:"particles",label:"oil sheen share",value:.03,min:0,max:1,step:.01,water:"uParticleOil"},ringPull:{group:"particles",label:"pull by gauge rings",value:4,min:0,max:10,step:.1,water:"uRingPull"},particleBrightness:{group:"particles",label:"opacity",value:.8,min:0,max:1.5,step:.05,water:"uParticleBrightness"},sunStrength:{group:"light",label:"sun strength",value:1,min:0,max:2,step:.05,water:"uSunStrength"},cloudCover:{group:"light",label:"cloud cover",value:.5,min:0,max:1,step:.05,water:"uCloud"},sunAzimuth:{group:"light",label:"sun azimuth °",value:6,min:-180,max:360,step:1},sunElevation:{group:"light",label:"sun elevation °",value:30,min:2,max:90,step:1}},UA={shallow:{label:"shallow",value:"#786b4f",water:"uShallow"},deep:{label:"deep",value:"#333629",water:"uDeep"},skyHorizon:{label:"sky horizon",value:"#d1d9e0",water:"uSkyHorizon"},skyZenith:{label:"sky zenith",value:"#738cb3",water:"uSkyZenith"},sunColor:{label:"sun",value:"#d9d4c7",water:"uSunColor"}},gA={crossWaves:{group:"surface",value:!1,water:"uCrossWaves"},carObstacles:{group:"obstacles",value:!0,water:"uCarObstacles"},obstacleWaves:{group:"obstacles",value:!1,water:"uObstacleWaves",sim:"uObstacleWaves"},bubblesInFoam:{group:"particles",value:!1,water:"uBubblesInFoam"}},Je=(t,e,A)=>"#"+[t,e,A].map(o=>Math.round(o*255).toString(16).padStart(2,"0")).join(""),su={Himmel:{skyZenith:Je(.32,.5,.78),skyHorizon:Je(.8,.86,.93),sunColor:Je(1,.97,.9),cloudCover:0},Bewölkt:{skyZenith:Je(.45,.55,.7),skyHorizon:Je(.82,.85,.88),sunColor:Je(.85,.83,.78),cloudCover:.5},Bedeckt:{skyZenith:Je(.58,.61,.66),skyHorizon:Je(.8,.82,.84),sunColor:Je(.5,.5,.48),cloudCover:.9},Morgen:{skyZenith:Je(.36,.45,.66),skyHorizon:Je(.95,.8,.72),sunColor:Je(1,.85,.7),cloudCover:.1},Abend:{skyZenith:Je(.22,.25,.45),skyHorizon:Je(1,.6,.36),sunColor:Je(1,.65,.35),cloudCover:.15}},lu={water:0,foam:1,sediment:2,speed:3,"surface waves":4,"obstacles (red bow, green wake)":5,"cars (red outline, green soft edge)":6},wo=()=>{const t={debugView:0,sunFollowsView:!0};for(const[e,A]of Object.entries(Vt))t[e]=A.value;for(const[e,A]of Object.entries(UA))t[e]=A.value;for(const[e,A]of Object.entries(gA))t[e]=A.value;return t}})))()}var lr,Qi,vi,yi,bi,Si,Fi,Di,Ri,Mi,xi,ki,_i,Li,Ti,ur,Ui,Gi,Pi,Ni,Oi,Hi,vA,Ao,uu;function gu(){return(gu=ee((()=>{Pt(),lr=aa(),Yl(),Kl(),$l(),eu(),Bo(),iu(),Qo(),Qi=.095,vi=.05,yi=2,bi=t=>{const{depth:e,vx:A,vz:o}=t;let r=0;for(let i=0;i<e.length;i++){const l=e[i];l>.02&&(r+=l*Math.hypot(A[i],o[i]))}const a=r/e.length;return Math.min(yi,Math.max(vi,a/Qi))},Si=.2,Fi=.35,Di=.7,Ri=.12,Mi=.5,xi=8,ki=12,_i=(t,e)=>{const A=parseInt(e.replace("#","").slice(0,6),16);Number.isNaN(A)||t.setRGB((A>>16&255)/255,(A>>8&255)/255,(A&255)/255)},Li=t=>t>=18.5?640:800,Ti=2,ur=2048,Ui=1500,Gi=.04,Pi=3*Math.PI/180,Ni=8*Math.PI/180,Oi=55*Math.PI/180,Hi=0,vA=sa.toHalfFloat,Ao=Math.PI/180,uu=t=>{const{map:e,service:A,scenario:o,uvCorrection:r,onLoadingChange:a,onError:i}=t,{acquireSharedThreeScene:l,getMapPlaneHeight:c,hasStandaloneTerrain:E}=t.engine,Q=t.minZoom??16,d=`envirometrics-runoff-water-${String(++Hi)}`,s=e.getCenter(),p=lr.MercatorCoordinate.fromLngLat(s,0),C=p.meterInMercatorCoordinateUnits();let g=!1,n=null,m=null,I=0,h=null,B=performance.now(),w=0,S=0,v=!1;const D=zr(256),k=zr(256,{anisotropy:.35,seed:7654321}),G=new Kt(new Uint8Array(4),1,1,Ve);G.needsUpdate=!0;const u={uField:{value:null},uSim:{value:null},uNoise:{value:D},uNoiseDir:{value:k},uOrigin:{value:new Le},uSize:{value:new Le(1,1)},uTime:{value:0},uEye:{value:new xA},uSun:{value:new xA(0,1,0)},uHeightScale:{value:1},uLift:{value:Gi},uOpacity:{value:1},uDebug:{value:0},uShallow:{value:new zt(.47,.42,.31)},uDeep:{value:new zt(.2,.21,.16)},uSkyHorizon:{value:new zt(.83,.87,.9)},uSkyZenith:{value:new zt(.42,.56,.74)},uFlowSpeed:{value:1},uCycle:{value:1},uSmear:{value:0},uRoughness:{value:1},uTurbulence:{value:0},uWhitewater:{value:0},uFoamAmount:{value:1},uGlint:{value:1},uSediment:{value:0},uSunStrength:{value:1},uSunColor:{value:new zt(1,.96,.88)},uWaveHeight:{value:1},uWaveLength:{value:4.5},uWaveTempo:{value:1},uStandingHeight:{value:0},uStandingLength:{value:1},uSurgeHeight:{value:0},uSurgeLength:{value:7},uCloud:{value:0},uOpacityShallow:{value:.62},uMurk:{value:4},uDirectional:{value:1},uFlowCell:{value:3},uCoarseSpeed:{value:.25},uFineSpeed:{value:1},uTilingBySpeed:{value:.12},uRippleBySpeed:{value:1},uCrossWaves:{value:0},uObstacleWaves:{value:0},uBubblesInFoam:{value:0},uCarObstacles:{value:1},uCars:{value:G},uObstacle:{value:null},uBow:{value:1},uWake:{value:1},uRipple:{value:null},uRippleMotion:{value:null},uRippleOrigin:{value:new Le},uRippleSize:{value:64},uRippleTexel:{value:64/po},uRippleGain:{value:0},uGaugeRipples:{value:2},uRingPull:{value:4},uParticleSize:{value:.12},uParticleSpeed:{value:1},uParticleStreak:{value:.08},uParticleBrightness:{value:.8},uParticleFoamBias:{value:.8},uParticleRipples:{value:.7},uParticleRippleLength:{value:1.2},uParticleDebris:{value:.33},uParticleLeaves:{value:.08},uParticleBubbles:{value:.15},uParticleOil:{value:.03}},y=new Ft({uniforms:u,vertexShader:Au,fragmentShader:ou,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),b=new Fg,F=new uo(b,y);F.frustumCulled=!1,F.visible=!1;const x=new Lg;x.name=d,x.add(F);const T={uState:{value:null},uField:u.uField,uSim:u.uSim,uFieldTexel:{value:new Le(1,1)},uCell:{value:1},uParticleFoamBias:u.uParticleFoamBias,uOrigin:u.uOrigin,uSize:u.uSize,uPole:{value:new xA},uBubblesInFoam:u.uBubblesInFoam,uCarObstacles:u.uCarObstacles,uCars:u.uCars,uRipple:u.uRipple,uRippleMotion:u.uRippleMotion,uRippleOrigin:u.uRippleOrigin,uRippleSize:u.uRippleSize,uRippleTexel:u.uRippleTexel,uRippleGain:u.uRippleGain,uRingPull:u.uRingPull,uUvPerMeter:{value:new Le(1,1)},uDt:{value:0},uTime:{value:0},uFlowSpeed:u.uFlowSpeed,uParticleSpeed:u.uParticleSpeed,uParticleDebris:u.uParticleDebris,uParticleLeaves:u.uParticleLeaves,uParticleBubbles:u.uParticleBubbles,uParticleOil:u.uParticleOil},N=new Ft({uniforms:T,vertexShader:Yr,fragmentShader:ru,depthTest:!1,depthWrite:!1}),P=()=>new fo(256,256,{type:Jt,format:Ve,minFilter:Bt,magFilter:Bt,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),H=[P(),P()];let W=0,q=!0;const K={uState:{value:null},uField:u.uField,uLevel:{value:null},uLevelRes:{value:new Le(1,1)},uOrigin:u.uOrigin,uSize:u.uSize,uTime:u.uTime,uFlowSpeed:u.uFlowSpeed,uCycle:u.uCycle,uHeightScale:u.uHeightScale,uLift:u.uLift,uEye:u.uEye,uStandingHeight:u.uStandingHeight,uStandingLength:u.uStandingLength,uSurgeHeight:u.uSurgeHeight,uSurgeLength:u.uSurgeLength,uPole:T.uPole,uCarObstacles:u.uCarObstacles,uCars:u.uCars,uRipple:u.uRipple,uRippleMotion:u.uRippleMotion,uRippleOrigin:u.uRippleOrigin,uRippleSize:u.uRippleSize,uRippleTexel:u.uRippleTexel,uRippleGain:u.uRippleGain,uRingPull:u.uRingPull,uSim:u.uSim,uFoamAmount:u.uFoamAmount,uCrossWaves:u.uCrossWaves,uObstacleWaves:u.uObstacleWaves,uObstacle:u.uObstacle,uBow:u.uBow,uWake:u.uWake,uParticleSize:u.uParticleSize,uParticleSpeed:u.uParticleSpeed,uParticleStreak:u.uParticleStreak,uParticleBrightness:u.uParticleBrightness,uViewport:{value:new Le(1,1)},uParticleRipples:u.uParticleRipples,uParticleRippleLength:u.uParticleRippleLength,uParticleDebris:u.uParticleDebris,uParticleLeaves:u.uParticleLeaves,uParticleBubbles:u.uParticleBubbles,uParticleOil:u.uParticleOil,uSkyHorizon:u.uSkyHorizon,uDeep:u.uDeep,uSunColor:u.uSunColor,uCloud:u.uCloud},V=new Ft({uniforms:K,vertexShader:au,fragmentShader:nu,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),z=new Ig;z.setAttribute("position",new fA(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),z.setIndex([0,1,2,2,1,3]);const $=new Float32Array(256*256*2);for(let _=0;_<256;_++)for(let L=0;L<256;L++){const O=(_*256+L)*2;$[O]=(L+.5)/256,$[O+1]=(_+.5)/256}z.setAttribute("aRef",new yg($,2)),z.instanceCount=0;const f=new uo(z,V);f.frustumCulled=!1,f.visible=!1,f.renderOrder=1,x.add(f);let Z=0,R=1;const J=()=>{const _=Math.min(1,Z*R);z.instanceCount=Math.round(_*256*256)},te=_=>{Z=Math.min(1,Math.max(0,_)),J()},Ae={uPrev:{value:null},uField:{value:null},uFieldTexel:{value:new Le(1,1)},uUvPerMeter:{value:new Le(1,1)},uCell:{value:1},uSimRes:{value:new Le(1,1)},uDt:{value:0},uTime:{value:0},uFlowSpeed:{value:1},uFoamRate:{value:1},uObstacle:u.uObstacle,uObstacleWaves:u.uObstacleWaves,uCars:u.uCars,uCarObstacles:u.uCarObstacles,uBowFoam:{value:.8},uWakeFoam:{value:1},uWhitewater:u.uWhitewater,uOrigin:u.uOrigin,uSize:u.uSize,uCycle:u.uCycle,uStandingHeight:u.uStandingHeight,uStandingLength:u.uStandingLength,uSurgeHeight:u.uSurgeHeight,uSurgeLength:u.uSurgeLength,uCrossWaves:u.uCrossWaves,uBow:u.uBow,uWake:u.uWake},ue=new Ft({uniforms:Ae,vertexShader:Yr,fragmentShader:tu,depthTest:!1,depthWrite:!1}),de=(_,L)=>L?_[L]:void 0,fe=Ma({motion:!0});let he=null,ge=0;const ke=new Le(1,1),rt=(_,L)=>{const O=lr.MercatorCoordinate.fromLngLat({lng:_,lat:L},0);return{x:(O.x-p.x)/C,z:(O.y-p.y)/C}},Xe=_=>{if(g)return;if(!_){he&&(ge=ki),he=null,fe.clearObstacle(),T.uPole.value.set(0,0,0);return}const L=rt(_[0],_[1]),O=!he||Math.hypot(L.x-he.x,L.z-he.z)>Mi;he=L,fe.setObstacle(L.x,L.z,Si),T.uPole.value.set(L.x,L.z,Fi),O&&(fe.follow(L.x,L.z,.25),fe.drop(L.x,L.z,Di,Ri),e.triggerRepaint())},at=(_,L)=>{if(!he&&ge<=0){u.uRippleGain.value=0;return}he||(ge-=L),he&&fe.follow(he.x,he.z,.25);const O=u.uField.value;O?(ke.copy(u.uSize.value),fe.setCurrent({texture:O,origin:u.uOrigin.value,sizeMeters:ke})):fe.setCurrent(null),fe.advance(_,L),u.uRipple.value=fe.texture(),u.uRippleMotion.value=fe.motionTexture(),u.uRippleOrigin.value.copy(fe.origin),u.uRippleGain.value=xi*u.uGaugeRipples.value},Ue={followsView:!0,azimuthDeg:6,elevationDeg:30},ut=(_,L)=>{if(_==="debugView")u.uDebug.value=Number(L);else if(_==="sunFollowsView")Ue.followsView=!!L;else if(_==="sunAzimuth")Ue.azimuthDeg=Number(L);else if(_==="sunElevation")Ue.elevationDeg=Number(L);else if(_==="particleAmount")te(Number(L));else if(_==="gaugeWake")fe.setObstacleWake(.004*Number(L));else if(_ in gA){const O=gA[_],j=de(u,O.water);j&&(j.value=L?1:0),_==="carObstacles"&&(v=!0)}else if(_ in UA){const O=UA[_],j=de(u,O.water);j?.value instanceof zt&&_i(j.value,String(L))}else if(_ in Vt){const O=Vt[_],j=de(u,O.water),ne=de(Ae,O.sim);j&&(j.value=Number(L)),ne&&(ne.value=Number(L))}e.triggerRepaint()},gt={...wo(),...t.params};for(const _ of Object.keys(gt))ut(_,gt[_]);const At=new rl,et=new uo(new ol(2,2),ue);et.frustumCulled=!1,At.add(et);const ct=new la(-1,1,1,-1,0,1);let X=null,me=0,U=!1;const ie=(_,L)=>{X?.forEach(j=>j.dispose());const O=()=>new fo(_,L,{type:Ct,format:Ve,minFilter:ot,magFilter:ot,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});X=[O(),O()],me=0,U=!0,Ae.uSimRes.value.set(_,L)};let re=null,ce=null;const se=_=>{const{cols:L,rows:O,depth:j,level:ne}=_,Ie=new Float32Array(L*O);for(let _e=0;_e<O;_e++)for(let xe=0;xe<L;xe++){const oe=_e*L+xe;if(j[oe]>0){Ie[oe]=ne[oe];continue}let Se=0,He=0;for(let Ze=-1;Ze<=1;Ze++){const dt=_e+Ze;if(!(dt<0||dt>=O))for(let lt=-1;lt<=1;lt++){const Fe=xe+lt;if(Fe<0||Fe>=L)continue;const We=dt*L+Fe;j[We]<=0||(Se+=ne[We],He++)}}Ie[oe]=He?Se/He:ne[oe]}const Ce=new Kt(Ie,L,O,nA,Jt);return Ce.minFilter=Bt,Ce.magFilter=Bt,Ce.wrapS=Gt,Ce.wrapT=Gt,Ce.flipY=!1,Ce.generateMipmaps=!1,Ce.needsUpdate=!0,Ce},Re=(_,L,O)=>{const j=new Kt(_,L,O,Ve,Ct);return j.minFilter=ot,j.magFilter=ot,j.wrapS=Gt,j.wrapT=Gt,j.flipY=!1,j.generateMipmaps=!1,j.needsUpdate=!0,j},be=Jl();let Ee=null,Oe=null,je="",$e=!0,Ge=0;const st=_=>{if(u.uCarObstacles.value<.5||!n)return;const L=(Me.layer.getRuntimes?.()??[]).filter(Ie=>!Ie.renderAsOverlay&&Ie.providesTerrain===!0),O=L.map(Ie=>`${Ie.id}:${String(Ie.mapStyleProjectionVersion?.()??0)}`).join("|");if(Oe===n&&O===je&&!$e)return;const j=performance.now();if(Oe===n&&j-Ge<Ui)return;Ge=j,$e=!1,je=O;const ne=be.render(_,L.map(Ie=>Ie.root),F,n,u.uHeightScale.value);ne&&(Ee?.texture.dispose(),Ee=ne,Oe=n,u.uCars.value=ne.texture,v=!0,console.debug("[RUNOFF WATER] cars",{cells:ne.count,meshes:L.length}))};let Te=null,ft=null;const ht=()=>{if(u.uObstacleWaves.value<.5||!n||ft===n&&!v)return;ft=n,v=!1;const _=Ee&&Oe===n&&u.uCarObstacles.value>.5?{...n,depth:Ee.depth}:n;Te?.dispose(),Te=Re(Zl(_),n.cols,n.rows),u.uObstacle.value=Te},Rt=_=>{n=_;const{cols:L,rows:O,cell:j}=_,ne=L*O,Ie=new Uint16Array(ne*4);for(let oe=0;oe<ne;oe++){const Se=_.depth[oe]>0;Ie[oe*4]=vA(Se?_.vx[oe]:0),Ie[oe*4+1]=vA(Se?_.vz[oe]:0),Ie[oe*4+2]=vA(_.depth[oe]),Ie[oe*4+3]=vA(Se?1:0)}re?.dispose(),re=Re(Ie,L,O);const Ce=L*j,_e=O*j;u.uField.value=re,u.uOrigin.value.set(_.x0,_.z0),u.uSize.value.set(Ce,_e),Ae.uField.value=re,Ae.uFieldTexel.value.set(1/L,1/O),Ae.uUvPerMeter.value.set(1/Ce,1/_e),Ae.uCell.value=j,ce?.dispose(),ce=se(_),K.uLevel.value=ce,K.uLevelRes.value.set(L,O),T.uUvPerMeter.value.set(1/Ce,1/_e),T.uFieldTexel.value.set(1/L,1/O),T.uCell.value=j,q=!0;const xe=Math.min(Ti,ur/L,ur/O);ie(Math.round(L*xe),Math.round(O*xe)),vt(_),R=bi(_),J(),F.visible=!0,f.visible=!0,e.triggerRepaint()},vt=_=>{const{cols:L,rows:O,cell:j,x0:ne,z0:Ie,depth:Ce,level:_e}=_,xe=L*O,oe=new Int32Array(xe).fill(-1),Se=new Uint8Array(xe);for(let Fe=0;Fe<O;Fe++)for(let We=0;We<L;We++)if(!(Ce[Fe*L+We]<=0))for(let Pe=-1;Pe<=1;Pe++){const nt=Fe+Pe;if(!(nt<0||nt>=O))for(let mt=-1;mt<=1;mt++){const It=We+mt;It<0||It>=L||(Se[nt*L+It]=1)}}let He=0;for(let Fe=0;Fe<xe;Fe++)Se[Fe]&&(oe[Fe]=He++);const Ze=new Float32Array(He*3),dt=new Float32Array(He);for(let Fe=0;Fe<O;Fe++)for(let We=0;We<L;We++){const Pe=Fe*L+We,nt=oe[Pe];if(nt<0)continue;let mt=_e[Pe];if(Ce[Pe]<=0){let It=0,$t=0;for(let yo=-1;yo<=1;yo++){const bo=Fe+yo;if(!(bo<0||bo>=O))for(let So=-1;So<=1;So++){const Fo=We+So;if(Fo<0||Fo>=L)continue;const xa=bo*L+Fo;Ce[xa]<=0||(It+=_e[xa],$t++)}}mt=$t?It/$t:_e[Pe]}Ze[nt*3]=ne+(We+.5)*j,Ze[nt*3+1]=mt,Ze[nt*3+2]=Ie+(Fe+.5)*j,dt[nt]=Ce[Pe]}const lt=[];for(let Fe=0;Fe<O-1;Fe++)for(let We=0;We<L-1;We++){const Pe=Fe*L+We,nt=oe[Pe],mt=oe[Pe+1],It=oe[Pe+L],$t=oe[Pe+L+1];nt<0||mt<0||It<0||$t<0||Ce[Pe]<=0&&Ce[Pe+1]<=0&&Ce[Pe+L]<=0&&Ce[Pe+L+1]<=0||lt.push(nt,It,mt,mt,It,$t)}b.dispose(),b.setAttribute("position",new fA(Ze,3)),b.setAttribute("aDepth",new fA(dt,1)),b.setIndex(He>65535?new fA(new Uint32Array(lt),1):new fA(new Uint16Array(lt),1)),b.computeBoundingSphere()},Mt=()=>{if(g)return;const _=e.getZoom();if(_<Q)return;const L=e.getCenter(),O=Li(_);if(m){const[ne,Ie]=m,Ce=111320,_e=Ce*Math.cos(Ie*Math.PI/180),xe=(L.lng-ne)*_e,oe=(L.lat-Ie)*Ce;if(Math.max(Math.abs(xe),Math.abs(oe))<I*.25&&O===I)return}m=[L.lng,L.lat],I=O,h?.abort();const j=new AbortController;h=j,a?.(!0),jl({service:A,scenario:o,lng:L.lng,lat:L.lat,sizeM:O,originMercX:p.x,originMercY:p.y,mercPerMeter:C,...r?{uvCorrection:r}:{},signal:j.signal}).then(ne=>{g||h!==j||(Rt(ne),console.debug("[RUNOFF WATER] field",{cols:ne.cols,rows:ne.rows,cell:ne.cell,maxSpeed:ne.maxSpeed,wetShare:ne.wetShare}))}).catch(ne=>{j.signal.aborted||g||(m=null,i?.(ne))}).finally(()=>{h===j&&a?.(!1)})},Nt=()=>{const _=e.getTerrain(),L=!_&&E(e),O=_?_.exaggeration??1:L?1:0,j=L?c(e):0;u.uHeightScale.value=O,F.position.y!==-j&&(F.position.y=-j,F.updateMatrixWorld())},M=new Gr,Y=new kA,ae=new kA,le=_=>{if(!Ue.followsView){const oe=Ue.azimuthDeg*Ao,Se=Ue.elevationDeg*Ao;u.uSun.value.set(Math.sin(oe)*Math.cos(Se),Math.sin(Se),-Math.cos(oe)*Math.cos(Se))}const L=_.renderCamera;if(F.updateMatrixWorld(),M.copy(L.projectionMatrix).multiply(L.matrixWorldInverse).multiply(F.matrixWorld).invert(),Y.set(0,0,1,0).applyMatrix4(M),Math.abs(Y.w)<1e-12)return;const O=u.uEye.value;O.set(Y.x/Y.w,Y.y/Y.w,Y.z/Y.w),ae.set(0,0,0,1).applyMatrix4(M);const j=ae.x/ae.w-O.x,ne=ae.y/ae.w-O.y,Ie=ae.z/ae.w-O.z;if(!Ue.followsView)return;const Ce=Math.atan2(Ie,j)+Ue.azimuthDeg*Ao,_e=Math.atan2(-ne,Math.hypot(j,Ie)),xe=Math.min(Oi,Math.max(Ni,_e-Pi));u.uSun.value.set(Math.cos(Ce)*Math.cos(xe),Math.sin(xe),Math.sin(Ce)*Math.cos(xe)).normalize()},Be=new kA,Qe=(_,L)=>{if(!X)return;const O=_.getContext(),j=O.getParameter(O.VIEWPORT),ne=_.getRenderTarget(),Ie=_.autoClear;if(_.autoClear=!1,U){for(const Se of X)_.setRenderTarget(Se),_.setClearColor(0,0),_.clear(!0,!1,!1);U=!1}const Ce=X[me],_e=X[1-me];if(Ae.uPrev.value=Ce.texture,Ae.uDt.value=L,Ae.uTime.value=w,_.setRenderTarget(_e),_.render(At,ct),me=1-me,q){for(const Se of H)_.setRenderTarget(Se),_.setClearColor(0,0),_.clear(!0,!1,!1);q=!1}const xe=H[W],oe=H[1-W];T.uState.value=xe.texture,T.uDt.value=L,T.uTime.value=w,et.material=N,_.setRenderTarget(oe),_.render(At,ct),et.material=ue,W=1-W,K.uState.value=oe.texture,_.setRenderTarget(ne),_.state.viewport(Be.set(j[0],j[1],j[2],j[3])),_.autoClear=Ie,u.uSim.value=_e.texture},ve={id:d,originLngLat:[s.lng,s.lat],root:x,providesTerrain:!1,receivesMapStyleTexture:!1,renderAsOverlay:!0,update:()=>{},renderOverlay:(_,L)=>{if(!F.visible||!n||e.getZoom()<Q)return;const O=performance.now(),j=Math.min(.05,Math.max(0,(O-B)/1e3));B=O,w+=j,u.uTime.value=w,Nt(),le(L);const ne=_.getContext();K.uViewport.value.set(ne.drawingBufferWidth,ne.drawingBufferHeight),st(_),ht(),j>0&&(at(_,j),Qe(_,j)),_.render(x,L.renderCamera)},dispose:()=>{}},Me=l(e);Me.layer.addRuntime(ve);const we=()=>{$e=!0,Mt()};e.on("moveend",we),Mt();const De=()=>{g||(F.visible&&e.getZoom()>=Q&&e.triggerRepaint(),S=requestAnimationFrame(De))};return S=requestAnimationFrame(De),{setParam:ut,setPole:Xe,destroy:()=>{g=!0,cancelAnimationFrame(S),h?.abort(),e.off("moveend",we),Me.layer.removeRuntime(d),Me.release(),b.dispose(),y.dispose(),ue.dispose(),et.geometry.dispose(),N.dispose(),V.dispose(),z.dispose(),H.forEach(_=>_.dispose()),fe.dispose(),ce?.dispose(),X?.forEach(_=>_.dispose()),re?.dispose(),Te?.dispose(),Ee?.texture.dispose(),be.dispose(),G.dispose(),D.dispose(),k.dispose(),e.triggerRepaint()}}}})))()}var Jr,go,cu,fu,St;function hu(){return(hu=ee((()=>{Jr={crossWaves:{de:{label:"Kreuzwellen",info:"An: Wo das Wasser schneller fließt, als eine Welle darin laufen kann (Froude-Zahl über 1), kreuzen sich die stehenden Wellen schräg und die Oberfläche zerfällt in Rauten. Aus: Wellenkämme quer zur Strömung bei jedem Tempo. Auf schnellen Straßen kann es wie ein Waschbrett aussehen."},en:{label:"cross waves",info:"On: where the water runs faster than a wave can travel in it (Froude number above 1), the standing waves cross at an angle and the surface breaks into diamonds. Off: crests straight across the current at any speed. Can look like a washboard on fast streets."}},carObstacles:{de:{label:"Autos umfließen",info:"An: Was im Mesh 0,4 bis 3 m über dem Gelände aus dem Wasser ragt (geparkte Autos, Transporter, Tonnen), ist ein Hindernis: Partikel treiben darum herum statt hindurch. Mit Hinderniswellen an bekommen diese Stellen auch Bugwelle und Heckwellen. Es zählt nur, was das Mesh gerade geladen hat und zeigt."},en:{label:"flow around cars",info:"On: whatever stands 0.4 to 3 m above the ground out of the water in the mesh (parked cars, vans, bins) is an obstacle: particles drift around it instead of through it. With obstacle waves on, these spots get bow and wake waves too. Only what the mesh has loaded and shows right now counts."}},obstacleWaves:{de:{label:"Hinderniswellen",info:"An: Wasser staut sich vor Wänden, auf die es zuläuft, und hinter den Ecken von Hindernissen stehen V-förmige Wellen mit Schaum. Hindernis ist, was im Wassertiefen-Raster trocken ist (Häuser, Mauern, Bordsteine, Inseln); Pfosten und Laternen gehören nicht dazu. Die Bugwelle darf über den Wasserstand der Simulation steigen."},en:{label:"obstacle waves",info:"On: water piles up against walls it runs into, and V-shaped waves with foam stand behind the corners of obstacles. An obstacle is whatever is dry in the depth raster (houses, walls, kerbs, islands); posts and lamp posts are not. The bow wave may rise above the simulation's water level."}},bubblesInFoam:{de:{label:"Luftblasen im Schaum",info:"An: Luftblasen entstehen nur dort, wo Schaum ist, und sammeln sich in den Schaumstreifen. Aus: gleichmäßig über alles schnelle Wasser."},en:{label:"air bubbles in foam",info:"On: air bubbles only appear where there is foam and gather in the foam lines. Off: spread evenly over all fast water."}},bow:{de:{label:"Bugwelle ×",info:"Wie hoch das Wasser vor einer Wand aufläuft, als Faktor auf die Höhe, die sein Tempo hergibt (v²/2g, höchstens 1,2 m)."},en:{label:"bow wave ×",info:"How high the water runs up against a wall, as a factor on the height its speed allows (v²/2g, at most 1.2 m)."}},bowFoam:{de:{label:"Bugschaum",info:"Wie viel Schaum das vor einer Wand aufgestaute schnelle Wasser bildet."},en:{label:"bow foam",info:"How much foam the fast water piled up against a wall makes."}},wake:{de:{label:"Heckwellen ×",info:"Höhe der V-Wellen hinter den Ecken von Hindernissen, als Faktor auf die Höhe der stehenden Wellen."},en:{label:"wake waves ×",info:"Height of the V waves behind the corners of obstacles, as a factor on the standing waves' height."}},wakeFoam:{de:{label:"Heckschaum",info:"Wie viel Schaum an den Ecken von Hindernissen abreißt und als Spur mitgezogen wird."},en:{label:"wake foam",info:"How much foam tears off at the corners of obstacles and is drawn out into a trail."}},flowSpeed:{de:{label:"Fließtempo ×",info:"Faktor auf die Geschwindigkeiten der Simulation für alles, was die Strömung mitnimmt: Kräuselwellen, Schaum, Sediment, rollende Wellen. Ändert nichts daran, wohin das Wasser fließt."},en:{label:"flow speed ×",info:"Factor on the simulation's velocities for everything the current carries: ripples, foam, sediment, surges. Changes nothing about where the water goes."}},cycle:{de:{label:"Musterwechsel alle s",info:"So lange wird eine Kopie der Kräuselwellen mitgezogen, bevor die zweite übernimmt. Kurz: weniger Verzerrung, aber sichtbares Pulsieren. Gilt für das mitgezogene Grundmuster (grobe Kräuselwellen, langsames Wasser)."},en:{label:"flow-map cycle s",info:"How long one copy of the ripples is carried before the other takes over. Short: less stretching, but visible pulsing. Applies to the old flow map (coarse ripples, slow water)."}},smear:{de:{label:"Streifenlänge m",info:"Auf schnellem Wasser (ab etwa 0,4 m/s) wird das mitgezogene Kräuselmuster über diese Länge in Fließrichtung verschmiert, das gibt Strömungsstreifen."},en:{label:"streak length m",info:"On fast water (from about 0.4 m/s) the flow map's ripple pattern is smeared this far along the current, which draws it out into streaks."}},roughness:{de:{label:"Rauigkeit",info:"Stärke der kleinen und feinen Kräuselwellen. Mehr: unruhigere Oberfläche, mehr Glitzerpunkte."},en:{label:"roughness",info:"Strength of the small and fine ripples. More: a busier surface, more sparkles."}},turbulence:{de:{label:"Brodeln m",info:"Auf schnellem Wasser wackelt der Punkt, an dem die Kräuselwellen gelesen werden, um bis zu so viele Meter. Die Oberfläche brodelt dann, statt wie ein Teppich zu gleiten."},en:{label:"churn m",info:"On fast water the point the ripples are read at wobbles by up to this many metres, so the surface boils instead of sliding along like a carpet."}},waveHeight:{de:{label:"Höhe",info:"Steilheit der groben Kräuselwellen (langes Muster). Nur Schattierung, hebt die Oberfläche nicht an."},en:{label:"height",info:"Steepness of the coarse ripples (the long pattern). Shading only, does not lift the surface."}},waveLength:{de:{label:"Länge m",info:"Kachelgröße der groben Kräuselwellen in Metern."},en:{label:"length m",info:"Tile size of the coarse ripples, metres."}},waveTempo:{de:{label:"Tempo ×",info:"Wie schnell sich das Brodeln verändert."},en:{label:"tempo ×",info:"How fast the churn changes."}},directional:{de:{label:"mit der Strömung",info:"Anteil der kleinen und feinen Kräuselwellen, die zur Strömung gedreht und entlang der Strömung geschoben werden (0: nur das mitgezogene Grundmuster). Wirkt erst, wo das Wasser schneller als etwa 0,3 m/s fließt, voll ab 1,2 m/s."},en:{label:"follow flow",info:"Share of the small and fine ripples that are turned to the current and scrolled along it (0: the old flow map only). Starts where the water runs faster than about 0.3 m/s, full from 1.2 m/s."}},flowCell:{de:{label:"Strömungszelle m",info:"In Zellen dieser Größe wird die Strömungsrichtung für die gedrehten Kräuselwellen gelesen. Klein: folgt Kurven genauer, die Überblendung der Zellen fällt eher auf."},en:{label:"flow cell m",info:"The current's direction for the turned ripples is read in cells of this size. Small: follows bends more closely, the blending between cells shows more."}},coarseSpeed:{de:{label:"Tempo grob ×",info:"Tempo der groben Kräuselwellen als Anteil des Fließtempos. Langsame große Formen und schnelle feine Kräuselwellen zusammen lesen sich als reißendes Wasser. Höchstens ein Drittel der Kachel pro Zyklus."},en:{label:"coarse speed ×",info:"Speed of the coarse ripples as a share of the flow speed. Slow big shapes with fast fine ripples read as rapids. At most a third of the tile per cycle."}},fineSpeed:{de:{label:"Tempo fein ×",info:"Tempo der gedrehten feinen Kräuselwellen als Faktor auf das Fließtempo. Die kleinen Kräuselwellen laufen mit 0,7 davon."},en:{label:"fine speed ×",info:"Speed of the turned fine ripples as a factor on the flow speed. The small ripples run at 0.7 of it."}},tilingBySpeed:{de:{label:"dichter mit Tempo",info:"Wie viel dichter die gedrehten Kräuselwellen je m/s werden. Schnelles Wasser bekommt kleinere, dichtere Kräuselwellen."},en:{label:"denser with speed",info:"How much denser the turned ripples get per m/s. Fast water gets smaller, denser ripples."}},rippleBySpeed:{de:{label:"stärker mit Tempo",info:"Wie stark die kleinen und feinen Kräuselwellen mit dem Fließtempo zunehmen (voll ab etwa 3 m/s). 0: überall gleich stark wie auf ruhigem Wasser; 1: bisher; mehr: schnelles Wasser wird deutlich unruhiger. Glitzern und Lichtpunkte bleiben davon unberührt."},en:{label:"stronger with speed",info:"How much the small and fine ripples grow with the flow speed (fully from about 3 m/s). 0: as strong everywhere as on calm water; 1: as before; more: fast water gets clearly choppier. Glints and sparkles are not affected."}},standingHeight:{de:{label:"stehende Wellen m",info:"Höhe der stehenden Wellen auf schnellem Wasser (ab 1,5 m/s, voll ab 4,5 m/s). Die Kämme reichen höchstens bis zum Wasserstand der Simulation, nie darüber; Kamm bis Tal höchstens 80 % der Wassertiefe."},en:{label:"standing waves m",info:"Height of the standing waves on fast water (from 1.5 m/s, full at 4.5 m/s). The crests reach at most the simulation's water level, never above it; crest to trough at most 80 % of the depth."}},standingLength:{de:{label:"Länge stehend ×",info:"Faktor auf die Wellenlänge der stehenden Wellen (2πv²/g, begrenzt auf 2,5 bis 16 m)."},en:{label:"standing length ×",info:"Factor on the standing waves' wavelength (2πv²/g, held to 2.5 to 16 m)."}},surgeHeight:{de:{label:"rollende Wellen m",info:"Höhe der Wellen, die mit der Strömung rollen. Teilen sich die Grenze bis zum Wasserstand mit den stehenden Wellen."},en:{label:"surges m",info:"Height of the waves rolling along with the current. They share the limit up to the water level with the standing waves."}},surgeLength:{de:{label:"Länge rollend m",info:"Wellenlänge der rollenden Wellen."},en:{label:"surge length m",info:"Wavelength of the surges."}},gaugeWake:{de:{label:"Pegel-Bugwelle",info:"Wie hoch fließendes Wasser sich vor dem Pegel der Sachdatenabfrage staut. Daraus entsteht die Welle, die als V hinter dem Pegel stehen bleibt. 2,5: etwa 15 cm bei 4 m/s. 0: keine."},en:{label:"gauge bow wave",info:"How high running water piles up before the query's staff gauge. That bulge sends out the wave that stands as a V behind the gauge. 2.5: about 15 cm at 4 m/s. 0: none."}},gaugeRipples:{de:{label:"Pegel-Kräusel",info:"Wie deutlich die Ringe beim Setzen des Pegels und die Welle um ihn auf dem Wasser zu sehen sind. 0: aus."},en:{label:"gauge ripples",info:"How clearly the rings from putting the gauge in, and the waves around it, show on the water. 0: off."}},opacityShallow:{de:{label:"Deckkraft flach",info:"Wie deckend das Wasser dort ist, wo es flach ist. 0: flaches Wasser durchsichtig, man sieht die Straße darunter; 1: ganz deckend. Mit der Tiefe nimmt die Deckkraft bis 0,95 zu."},en:{label:"opacity shallow",info:"How opaque the water is where it is shallow. 0: shallow water is see-through, the street shows below; 1: fully opaque. With depth it rises towards 0.95."}},murk:{de:{label:"Trübung je m",info:"Wie schnell das Wasser mit der Tiefe trüb und deckend wird. Hoch: schon flaches Wasser ist schlammig und undurchsichtig; niedrig: auch tieferes Wasser bleibt durchscheinend. Ändert auch die Farbe von flach nach tief."},en:{label:"murk per m",info:"How fast the water turns murky and opaque with depth. High: even shallow water is muddy and opaque; low: deeper water stays translucent too. Also moves the colour from shallow to deep."}},whitewater:{de:{label:"Wildwasser",info:"Wie viel Schaum brechendes Wasser macht: auf schnellem Wasser (ab etwa 1,2 m/s, mehr je schneller) brechen hier und da Kämme. Der Schaum treibt dann mit der Strömung ab."},en:{label:"whitewater",info:"How much foam breaking water makes: on fast water (from about 1.2 m/s, more the faster) crests break here and there. The foam then drifts off with the current."}},foamRate:{de:{label:"Schaumquellen ×",info:"Wie oft Schaumquellen anspringen (schnelles Wasser, Wände). Der Schaum treibt dann mit der Strömung ab."},en:{label:"foam emitters ×",info:"How often foam sources switch on (fast water, walls). The foam then drifts off with the current."}},foamAmount:{de:{label:"Schaum sichtbar ×",info:"Wie dicht der simulierte Schaum gezeichnet wird: viele kleine Luftblasen, wo er dick ist dicht gepackt auf weißem Grund."},en:{label:"foam visibility ×",info:"How dense the simulated foam is drawn: many small air bubbles, packed on a white base where it is thick."}},sediment:{de:{label:"Sedimentstreifen",info:"Hellere, bräunliche Schlieren von mitgeführtem Schlamm, die die Strömungslinien zeigen."},en:{label:"sediment streaks",info:"Lighter, brownish streaks of carried mud that trace the current's lines."}},glint:{de:{label:"Glitzern ×",info:"Stärke der Sonnenreflexe auf den Kräuselwellen. Auf rauem Wasser glitzern nur die Kämme der feinen Kräuselwellen."},en:{label:"glints ×",info:"Strength of the sun glints on the ripples. On rough water only the fine ripples' crests sparkle."}},sunStrength:{de:{label:"Sonnenstärke",info:"Helligkeit von Sonne und Reflexen."},en:{label:"sun strength",info:"Brightness of the sun and its glints."}},cloudCover:{de:{label:"Bewölkung",info:"0 klarer Himmel, 1 bedeckt: gleichmäßig graue Spiegelung, kaum Glitzern."},en:{label:"cloud cover",info:"0 clear sky, 1 overcast: an even grey reflection, hardly any glints."}},sunAzimuth:{de:{label:"Sonnenrichtung °",info:"Folgt die Sonne der Ansicht: so viele Grad neben der Blickrichtung. Sonst: Himmelsrichtung (0 Nord, 90 Ost)."},en:{label:"sun azimuth °",info:"If the sun follows the view: this many degrees beside the view direction. Otherwise a compass bearing (0 north, 90 east)."}},sunElevation:{de:{label:"Sonnenhöhe °",info:"Höhe der Sonne über dem Horizont. Nur, wenn die Sonne nicht der Ansicht folgt."},en:{label:"sun elevation °",info:"Height of the sun above the horizon. Only when the sun does not follow the view."}},sunFollowsView:{de:{label:"Sonne folgt Ansicht",info:"An: Die Sonne steht immer jenseits der Ansicht, so dass Reflexe in jeder Blickrichtung zu sehen sind. Aus: feste Sonne nach Richtung und Höhe."},en:{label:"sun follows view",info:"On: the sun always stands beyond the view, so glints show whichever way you look. Off: a fixed sun by azimuth and elevation."}},shallow:{de:{label:"flach",info:"Farbe des flachen Wassers."},en:{label:"shallow",info:"Colour of shallow water."}},deep:{de:{label:"tief",info:"Farbe des tiefen Wassers; dazwischen wird nach Tiefe gemischt."},en:{label:"deep",info:"Colour of deep water; in between it is mixed by depth."}},skyHorizon:{de:{label:"Himmel Horizont",info:"Gespiegelte Himmelsfarbe am Horizont."},en:{label:"sky horizon",info:"Reflected sky colour at the horizon."}},skyZenith:{de:{label:"Himmel Zenit",info:"Gespiegelte Himmelsfarbe oben."},en:{label:"sky zenith",info:"Reflected sky colour overhead."}},sunColor:{de:{label:"Sonne",info:"Farbe der Sonnenreflexe."},en:{label:"sun",info:"Colour of the sun glints."}},particleAmount:{de:{label:"Menge",info:"Anteil der 65.536 Partikel, die gezeichnet werden. Sie verteilen sich über das ganze nasse Feld, auf fließendem Wasser dichter als auf stehendem."},en:{label:"amount",info:"Share of the 65,536 particles that are drawn. They spread over the whole wet field, denser on moving water than on still water."}},particleSize:{de:{label:"Größe m",info:"Breite eines Partikels auf dem Wasser. Weiter weg wird keines schmaler als 1,5 Pixel; wo es dafür größer gezeichnet werden muss, wird es entsprechend blasser."},en:{label:"size m",info:"Width of one particle on the water. Far off none gets narrower than 1.5 pixels; where it has to be drawn larger for that, it gets fainter in proportion."}},particleSpeed:{de:{label:"Tempo ×",info:"Faktor auf das Tempo, mit dem die Partikel treiben, zusätzlich zu „Fließtempo ×“. 1: so schnell wie Schaum und Kräuselwellen."},en:{label:"speed ×",info:'Factor on how fast the particles drift, on top of "flow speed ×". 1: as fast as foam and ripples.'}},particleStreak:{de:{label:"Schweif s",info:"Wie lang ein Partikel in Fließrichtung gezogen wird: die Strecke, die es in dieser Zeit zurücklegt. 0: runde Punkte; mehr: Striche auf schnellem Wasser."},en:{label:"streak s",info:"How far a particle is drawn out along the current: the distance it travels in this time. 0: round dots; more: dashes on fast water."}},particleFoamBias:{de:{label:"in Schaumlinien",info:"Wo neue Partikel entstehen. 0: gleichmäßig auf fließendem Wasser; 1: nur dort, wo Schaum ist. Sie treiben dann mit dem Schaum weiter und sammeln sich in seinen Linien."},en:{label:"in foam lines",info:"Where new particles start. 0: evenly over moving water; 1: only where there is foam. They then drift on with the foam and gather in its lines."}},particleRipples:{de:{label:"Kräusel",info:"Stärke der kleinen Wellen, die jedes vierte Partikel auf fließendem Wasser zieht: ein V dahinter und ein Ring drumherum. 0: aus."},en:{label:"ripples",info:"Strength of the small waves every fourth particle draws on moving water: a V behind it and a ring around it. 0: off."}},particleRippleLength:{de:{label:"Kräusellänge m",info:"Wie weit das V hinter einem Partikel reicht, bei schnellem Wasser bis zum 1,4-Fachen. Die Abstände der Wellen darin wachsen mit."},en:{label:"ripple length m",info:"How far the V behind a particle reaches, up to 1.4 times this on fast water. The spacing of its crests grows with it."}},particleDebris:{de:{label:"Treibgut-Anteil",info:"Anteil der Partikel, die dunkles Treibgut sind (Blatt- und Zweigstücke). Was nach Treibgut, Laub, Luftblasen und Ölfilm übrig bleibt, ist heller Schaum."},en:{label:"debris share",info:"Share of the particles that are dark debris (bits of leaf and twig). Whatever debris, leaves, air bubbles and oil sheen leave over is light foam."}},particleLeaves:{de:{label:"Laub-Anteil",info:"Anteil der Partikel, die Herbstblätter sind: spitz-ovale Blätter in gedämpftem Gelb, Orange, Rotbraun und Grün, die sich auf der Strömung drehen. Treiben auch auf schnellem Wasser."},en:{label:"leaves share",info:"Share of the particles that are autumn leaves: pointed ovals in muted yellow, orange, red-brown and green that spin on the current. They drift on fast water too."}},particleBubbles:{de:{label:"Luftblasen-Anteil",info:"Anteil der Partikel, die Luftblasen sind: kleine helle Ringe mit Lichtpunkt, die den Himmel spiegeln. Entstehen nur auf schnellem Wasser (ab etwa 1 m/s), leben kurz und platzen am Ende."},en:{label:"air bubbles share",info:"Share of the particles that are air bubbles: small clear rings with a bright dot, reflecting the sky. Only on fast water (from about 1 m/s); short lived, they burst at the end."}},particleOil:{de:{label:"Ölfilm-Anteil",info:"Anteil der Partikel, die Ölschlieren sind: große, weiche Flecken (etwa 1,5 m) mit schillernden Regenbogenfarben. Nur auf langsamem Wasser, das tiefer als 3 cm ist; bleiben lange."},en:{label:"oil sheen share",info:"Share of the particles that are oil sheen: large soft patches (about 1.5 m) with iridescent rainbow bands. Only on slow water deeper than 3 cm; they linger."}},ringPull:{de:{label:"Mitnahme Pegelwellen",info:"Wie stark die Ringwellen des Pegels mitnehmen, was auf dem Wasser schwimmt: unter einem Wellenberg ein Stück nach außen, im Tal zurück, insgesamt ein wenig vom Pegel weg. Ölfilme werden dabei gedehnt und gestaucht, ihre Farbbänder schwappen. Nur auf langsamem Wasser. 0: aus."},en:{label:"pull by gauge rings",info:"How much the gauge's ring waves move what floats on the water: outward under a crest, back in the trough, a little away from the gauge overall. Oil sheen is stretched and squeezed, its colour bands slosh. Only on slow water. 0: off."}},particleBrightness:{de:{label:"Deckkraft",info:"Wie deutlich die Partikel sich vom Wasser abheben. 0: aus."},en:{label:"opacity",info:"How clearly the particles stand out from the water. 0: off."}},debugView:{de:{label:"Debug-Ansicht",info:"Zeigt einen inneren Wert in Graustufen statt des Wassers: Schaum, Sediment, Tempo (schwarz 0, weiß 4 m/s) oder Höhe der Oberflächenwellen."},en:{label:"debug view",info:"Shows one internal value in grey instead of the water: foam, sediment, speed (black 0, white 4 m/s) or the surface waves' height."}}},go={flow:{de:"Strömung",en:"Flow"},waves:{de:"Kräuselwellen",en:"Ripples"},surface:{de:"Oberflächenwellen",en:"Surface waves"},obstacles:{de:"Hindernisse",en:"Obstacles"},body:{de:"Wasserkörper",en:"Water body"},foam:{de:"Schaum",en:"Foam"},particles:{de:"Partikel",en:"Particles"},light:{de:"Licht & Wetter",en:"Light & weather"},colours:{de:"Farben",en:"Colours"},view:{de:"Ansicht",en:"View"}},cu={0:{de:"Wasser",en:"water"},1:{de:"Schaum",en:"foam"},2:{de:"Sediment",en:"sediment"},3:{de:"Tempo",en:"speed"},4:{de:"Oberflächenwellen",en:"surface waves"},5:{de:"Hindernisse (rot Bug, grün Heck)",en:"obstacles (red bow, green wake)"},6:{de:"Autos (rot Umriss, grün weicher Rand)",en:"cars (red outline, green soft edge)"}},fu={Himmel:{de:"Himmel",en:"Clear"},Bewölkt:{de:"Bewölkt",en:"Cloudy"},Bedeckt:{de:"Bedeckt",en:"Overcast"},Morgen:{de:"Morgen",en:"Morning"},Abend:{de:"Abend",en:"Evening"}},St={title:{de:"Abflusswasser",en:"Runoff water"},resetAll:{de:"alles zurücksetzen",en:"reset all"},copy:{de:"Werte kopieren",en:"copy values"},backTo:{de:"zurück auf",en:"back to"},on:{de:"an",en:"on"},off:{de:"aus",en:"off"}}})))()}var oo,ye,gr,Wi,Lt,qi,zi,yA,Tt,Yi,Ji,Ki,Vi,du;function mu(){return(mu=ee((()=>{oo=na(),Qo(),hu(),ye=el(),gr="[RUNOFF WATER TUNING]",Wi=["flow","waves","surface","obstacles","body","foam","particles","light"],Lt=wo(),qi={position:"fixed",top:8,right:8,zIndex:2e3,width:380,maxHeight:"calc(100vh - 16px)",overflowY:"auto",background:"rgba(24, 26, 30, 0.92)",color:"#e6e6e6",font:"12px/1.3 system-ui, sans-serif",borderRadius:6,boxShadow:"0 2px 12px rgba(0, 0, 0, 0.35)"},zi={display:"grid",gridTemplateColumns:"130px 1fr 48px 22px",alignItems:"center",gap:6,padding:"2px 10px"},yA={padding:"8px 10px 2px",fontWeight:600,color:"#9fb4c8"},Tt={background:"#2f3640",color:"#e6e6e6",border:"1px solid #46505c",borderRadius:4,padding:"3px 8px",cursor:"pointer",font:"inherit"},Yi={cursor:"help",textDecoration:"underline dotted #6b7785",textUnderlineOffset:3},Ji={...Tt,padding:0,width:22,height:20,lineHeight:"18px"},Ki=t=>{try{return window.localStorage.getItem(t)==="de"?"de":"en"}catch{return"en"}},Vi=(t,e)=>{try{window.localStorage.setItem(t,e)}catch{}},du=({control:t,languageStorageKey:e})=>{const[A,o]=oo.useState(()=>({...Lt,...t.getParams()})),[r,a]=oo.useState(!0),[i,l]=oo.useState(()=>Ki(e)),c=(g,n)=>{o(m=>({...m,[g]:n})),t.setParam(g,n)},E=()=>{for(const g of Object.keys(Lt))t.setParam(g,Lt[g]);o({...Lt})},Q=()=>{const g=JSON.stringify(A,null,2);console.info(gr,g),navigator.clipboard?.writeText(g).catch(n=>{console.warn(gr,"clipboard refused",n)})},d=g=>{const n=A[g]===Lt[g];return ye.jsx("button",{type:"button",title:`${St.backTo[i]} ${String(Lt[g])}`,style:{...Ji,opacity:n?.3:1},disabled:n,onClick:()=>c(g,Lt[g]),children:"↺"})},s=(g,n,m)=>ye.jsxs("div",{style:zi,children:[ye.jsx("span",{style:Yi,title:Jr[m][i].info,children:Jr[m][i].label}),g,ye.jsx("span",{style:{textAlign:"right",fontVariantNumeric:"tabular-nums"},children:n}),d(m)]},m),p=g=>{const n=Vt[g],m=n,I=g==="sunElevation"&&A.sunFollowsView||m.group==="obstacles"&&!A.obstacleWaves;return s(ye.jsx("input",{type:"range",min:n.min,max:n.max,step:n.step,value:A[g],disabled:I,style:{width:"100%",opacity:I?.35:1},onChange:h=>c(g,Number(h.target.value))}),A[g],g)},C=g=>s(ye.jsx("input",{type:"checkbox",checked:A[g],onChange:n=>c(g,n.target.checked)}),A[g]?St.on[i]:St.off[i],g);return ye.jsxs("div",{style:qi,children:[ye.jsxs("div",{style:{...yA,display:"flex",alignItems:"center",gap:8,cursor:"pointer",color:"#e6e6e6"},onClick:()=>a(!r),children:[ye.jsx("span",{style:{flex:1},children:St.title[i]}),["de","en"].map(g=>ye.jsx("button",{type:"button",style:{...Tt,padding:"0 6px",background:g===i?"#4a6a8a":Tt.background},onClick:n=>{n.stopPropagation(),l(g),Vi(e,g)},children:g.toUpperCase()},g)),ye.jsx("span",{children:r?"▾":"▸"})]}),r&&ye.jsxs(ye.Fragment,{children:[Wi.map(g=>ye.jsxs("div",{children:[ye.jsx("div",{style:yA,children:go[g][i]}),g==="light"&&ye.jsx("div",{style:{display:"flex",gap:4,padding:"2px 10px 4px",flexWrap:"wrap"},children:Object.entries(su).map(([n,m])=>ye.jsx("button",{type:"button",style:Tt,onClick:()=>{for(const[I,h]of Object.entries(m))c(I,h)},children:fu[n]?.[i]??n},n))}),g==="light"&&s(ye.jsx("input",{type:"checkbox",checked:A.sunFollowsView,onChange:n=>c("sunFollowsView",n.target.checked)}),A.sunFollowsView?St.on[i]:St.off[i],"sunFollowsView"),Object.keys(gA).filter(n=>gA[n].group===g).map(C),Object.keys(Vt).filter(n=>Vt[n].group===g).map(p)]},g)),ye.jsx("div",{style:yA,children:go.colours[i]}),Object.keys(UA).map(g=>s(ye.jsx("input",{type:"color",value:A[g],style:{width:"100%",height:20,padding:0,border:"none",background:"none"},onChange:n=>c(g,n.target.value)}),A[g],g)),ye.jsx("div",{style:yA,children:go.view[i]}),s(ye.jsx("select",{value:A.debugView,style:{...Tt,padding:"1px 4px"},onChange:g=>c("debugView",Number(g.target.value)),children:Object.entries(lu).map(([g,n])=>ye.jsx("option",{value:n,children:cu[n]?.[i]??g},g))}),"","debugView"),ye.jsxs("div",{style:{display:"flex",gap:8,padding:"10px",justifyContent:"flex-end"},children:[ye.jsx("button",{type:"button",style:Tt,onClick:E,children:St.resetAll[i]}),ye.jsx("button",{type:"button",style:Tt,onClick:Q,children:St.copy[i]})]})]})]})}})))()}function Iu(){return(Iu=ee((()=>{gu(),mu(),Qo(),Bo()})))()}var Xi,cr,ji,fr,pu;function Eu(){return(Eu=ee((()=>{Xi=32768,cr=11,ji=t=>{const e=new Map,A=new Uint8Array(t);if(A.length<cr||String.fromCharCode(...A.subarray(0,5))!=="DRACO"||A[5]<2||!((A[9]|A[10]<<8)&Xi))return e;let o=cr;const r=()=>{let l=0,c=0,E;do{if(o>=A.length)throw new Error("draco metadata truncated");E=A[o++],l+=(E&127)*2**c,c+=7}while(E&128);return l},a=()=>{const l=A[o++],c=String.fromCharCode(...A.subarray(o,o+l));return o+=l,c},i=()=>{const l={},c=r();for(let Q=0;Q<c;Q++){const d=a(),s=r();l[d]=A.slice(o,o+s),o+=s}const E=r();for(let Q=0;Q<E;Q++){const d=a();l[d]=i()}return l};try{const l=r();for(let c=0;c<l;c++){const E=r();e.set(E,i())}}catch{}return e},fr=(t,e)=>{const A=t?.[e];if(!(!(A instanceof Uint8Array)||A.length!==8))return new DataView(A.buffer,A.byteOffset,8).getFloat64(0,!0)},pu=t=>{for(const e of ji(t).values()){const A=fr(e,"i3s-scale_x"),o=fr(e,"i3s-scale_y");if(A!==void 0||o!==void 0)return{x:A??1,y:o??1}}return{x:1,y:1}}})))()}var $i,Zi,es,ts,hr,As,Cu,bA,ro,SA,dr,os,rs,Kr,Vr,Bu;function wu(){return(wu=ee((()=>{$i=6378137,Zi=1/298.257222101,es=6378137,ts=.0066943799901413165,hr=.9996,As=5e5,Cu=t=>t>=25828&&t<=25838?{zone:t-25800,south:!1}:t>=32601&&t<=32660?{zone:t-32600,south:!1}:t>=32701&&t<=32760?{zone:t-32700,south:!0}:null,bA=Zi/1.9966471893188176,ro=bA*bA,SA=ro*bA,dr=$i/1.0016792203946288*1.0000007049454078,os=[.0008377321681862306,59061109218734e-21,17/480*SA],rs=[2*bA-2/3*ro-2*SA,7/3*ro-1.6*SA,56/15*SA],Kr=(t,e,A,o=[0,0])=>{const r=(t.zone*6-183)*Math.PI/180,a=(A-(t.south?1e7:0))/(hr*dr),i=(e-As)/(hr*dr);let l=a,c=i;for(let d=1;d<=3;d++){const s=os[d-1];l-=s*Math.sin(2*d*a)*Math.cosh(2*d*i),c-=s*Math.cos(2*d*a)*Math.sinh(2*d*i)}const E=Math.asin(Math.sin(l)/Math.cosh(c));let Q=E;for(let d=1;d<=3;d++)Q+=rs[d-1]*Math.sin(2*d*E);return o[0]=r+Math.atan2(Math.sinh(c),Math.cos(l)),o[1]=Q,o},Vr=(t,e,A,o=[0,0,0])=>{const r=Math.sin(e),a=Math.cos(e),i=es/Math.sqrt(1-ts*r*r);return o[0]=(i+A)*a*Math.cos(t),o[1]=(i+A)*a*Math.sin(t),o[2]=(i*.9933056200098587+A)*r,o},Bu=6371e3})))()}var mr,as,Ir,ns,is,ss,ls,pr,Xr,ao,us,gs,cs,Er,Qu;function vu(){return(vu=ee((()=>{mr=34962,as=34963,Ir=5126,ns=5123,is=5125,ss=9729,ls=9987,pr=33071,Xr="image/ktx2",ao="KHR_texture_basisu",us=1179937895,gs=1313821514,cs=5130562,Er=t=>(4-t%4)%4,Qu=t=>{const e=[],A=[];let o=0;const r=(S,v)=>{const D=new Uint8Array(S.buffer,S.byteOffset,S.byteLength);A.push({buffer:0,byteOffset:o,byteLength:D.byteLength,...v!==void 0?{target:v}:{}}),e.push(D);const k=Er(D.byteLength);return k&&e.push(new Uint8Array(k)),o+=D.byteLength+k,A.length-1},a=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0],{positions:l}=t;for(let S=0;S<l.length;S+=3)for(let v=0;v<3;v++){const D=l[S+v];D<a[v]&&(a[v]=D),D>i[v]&&(i[v]=D)}const c=l.length/3,E=r(l,mr),Q=r(t.uvs,mr),d=r(t.indices,as),s=r(t.image),p=t.imageMimeType===Xr,C={asset:{version:"2.0",generator:"cage-i3s-reader"},extensionsUsed:["KHR_materials_unlit",...p?[ao]:[]],...p?{extensionsRequired:[ao]}:{},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,translation:t.translation}],meshes:[{primitives:[{attributes:{POSITION:0,TEXCOORD_0:1},indices:2,material:0}]}],materials:[{pbrMetallicRoughness:{baseColorTexture:{index:0},metallicFactor:0,roughnessFactor:1},doubleSided:!0,extensions:{KHR_materials_unlit:{}}}],textures:[p?{sampler:0,extensions:{[ao]:{source:0}}}:{source:0,sampler:0}],samplers:[{magFilter:ss,minFilter:ls,wrapS:pr,wrapT:pr}],images:[{bufferView:s,mimeType:t.imageMimeType}],accessors:[{bufferView:E,componentType:Ir,count:c,type:"VEC3",min:a,max:i},{bufferView:Q,componentType:Ir,count:t.uvs.length/2,type:"VEC2"},{bufferView:d,componentType:t.indices instanceof Uint16Array?ns:is,count:t.indices.length,type:"SCALAR"}],bufferViews:A,buffers:[{byteLength:o}]},g=new TextEncoder().encode(JSON.stringify(C)),n=Er(g.length),m=g.length+n,I=20+m+8+o,h=new Uint8Array(I),B=new DataView(h.buffer);B.setUint32(0,us,!0),B.setUint32(4,2,!0),B.setUint32(8,I,!0),B.setUint32(12,m,!0),B.setUint32(16,gs,!0),h.set(g,20),h.fill(32,20+g.length,20+m);let w=20+m;B.setUint32(w,o,!0),B.setUint32(w+4,cs,!0),w+=8;for(const S of e)h.set(S,w),w+=S.byteLength;return h.buffer}})))()}var Cr,fs,hs,ds,Br,ms,wr,Qr,Is,yu;function bu(){return(bu=ee((()=>{Eu(),wu(),vu(),Cr=1e7,fs=1.01,hs=4096,ds="carma-i3s",Br={jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png"},ms=(t,e)=>{const A=a=>a.format.toLowerCase(),o=e?t?.find(a=>A(a)==="ktx2"):void 0;if(o)return{name:o.name,mimeType:Xr};const r=t?.find(a=>Object.hasOwn(Br,A(a)));return r?{name:r.name,mimeType:Br[A(r)]}:void 0},wr=t=>t.replace(/\/+$/,""),Qr=t=>new Response(JSON.stringify(t),{status:200,headers:{"Content-Type":"application/json"}}),Is=([t,e,A,o])=>[[1-2*(e*e+A*A),2*(t*e+A*o),2*(t*A-e*o)],[2*(t*e-A*o),1-2*(t*t+A*A),2*(e*A+t*o)],[2*(t*A+e*o),2*(e*A-t*o),1-2*(t*t+e*e)]],yu=t=>{const e=wr(t.url),A=`${e}/${ds}/`,o=/^chunk\/(\d+)\.json$/,r=/^mesh\/(\d+)\.glb$/,a=t.heightOffset??0,i=Math.max(1,t.chunkDepth??4),l=t.switchErrorPixels??16,c=t.fetch??((u,y)=>fetch(u,y));let E=!1,Q=null;const d=new Map,s=new Map,p=async(u,y)=>{const b=await c(u,y?{signal:y}:void 0);if(!b.ok)throw new Error(`I3S request failed (${b.status}): ${u}`);return b},C=()=>(Q??=p(e).then(u=>u.json()).then(u=>{const y=u.spatialReference?.latestWkid??u.spatialReference?.wkid,b=y!==void 0?Cu(y):null;if(!b)throw new Error(`I3S layer ${e}: spatial reference ${y} is not a UTM zone`);return{layer:u,zone:b,nodesPerPage:u.nodePages?.nodesPerPage??64,rootIndex:u.nodePages?.rootIndex??0}}),Q.catch(()=>{Q=null}),Q),g=async u=>{const{nodesPerPage:y}=await C(),b=Math.floor(u/y);let F=d.get(b);if(F)d.delete(b),d.set(b,F);else if(F=p(`${e}/nodepages/${b}`).then(N=>N.json()).then(N=>N.nodes),F.catch(()=>d.delete(b)),d.set(b,F),d.size>hs){const N=d.keys().next().value;N!==void 0&&d.delete(N)}const x=await F,T=x[u-b*y]?.index===u?x[u-b*y]:x.find(N=>N.index===u);if(!T)throw new Error(`I3S node ${u} missing from its page`);return T},n=(u,y,b,F)=>{const[x,T]=Kr(u,y,b);return Vr(x,T,F+a)},m=(u,y)=>{const[b,F,x]=y.center,T=n(u,b,F,x),N=Is(y.quaternion),P=[];let H=0,W=0,q=-1;N.forEach((z,$)=>{const f=y.halfSize[$],Z=z[0]*f,R=z[1]*f,J=z[2]*f,te=n(u,b+Z,F+R,x+J),Ae=n(u,b-Z,F-R,x-J);P.push([(te[0]-Ae[0])/2,(te[1]-Ae[1])/2,(te[2]-Ae[2])/2]),H+=Math.hypot(Z,R);const ue=Math.abs(z[2]);ue>q&&(q=ue,W=$)});const K=H*H/(2*Bu),V=[...T];return P.forEach((z,$)=>{const f=Math.hypot(...z)||1,Z=($===W?(f+K)/f:1)*fs;V.push(z[0]*Z,z[1]*Z,z[2]*Z)}),V},I=u=>{const y=u.lodThreshold??0;if(!(y>0))return Cr;const b=Math.hypot(...u.obb.halfSize),F=2*Math.sqrt(y/Math.PI);return l*2*b/F},h=u=>`${A}chunk/${u}.json`,B=u=>`${A}mesh/${u}.glb`,w=async(u,y,b,F)=>{const x=(y.children?.length??0)>0,T=x?Math.min(I(y),b):0;s.set(y.index,T);const N=m(u,y.obb),P={boundingVolume:{box:N},geometricError:T,refine:"REPLACE"};return y.mesh&&(P.content={uri:B(y.index)}),x&&(P.children=F>1?await S(u,y,T,F-1):[{boundingVolume:{box:N},geometricError:T,refine:"REPLACE",content:{uri:h(y.index)}}]),P},S=async(u,y,b,F)=>Promise.all((y.children??[]).map(async x=>w(u,await g(x),b,F))),v=async()=>{const{zone:u,rootIndex:y}=await C(),b=await w(u,await g(y),Cr,2);return{asset:{version:"1.0"},geometricError:b.geometricError,root:b}},D=async u=>{const{zone:y}=await C(),b=await g(u),F=s.get(u)??I(b);return{asset:{version:"1.0"},geometricError:F,root:{boundingVolume:{box:m(y,b.obb)},geometricError:F,refine:"REPLACE",children:await S(y,b,F,i)}}},k=async(u,y)=>{const{layer:b,zone:F}=await C(),x=await g(u),T=x.mesh;if(!T)throw new Error(`I3S node ${u} has no mesh`);const N=b.geometryDefinitions?.[T.geometry.definition??0]?.geometryBuffers?.findIndex(ge=>ge.compressedAttributes?.encoding==="draco")??-1;if(N<0)throw new Error(`I3S layer ${e}: no Draco geometry buffer`);const P=b.materialDefinitions?.[T.material?.definition??0]?.pbrMetallicRoughness?.baseColorTexture?.textureSetDefinitionId??0,H=ms(b.textureSetDefinitions?.[P]?.formats,t.ktx2Textures===!0);if(!H||!T.material)throw new Error(`I3S node ${u}: no ${t.ktx2Textures?"KTX2, ":""}JPEG or PNG texture`);const[W,q]=await Promise.all([p(`${e}/nodes/${T.geometry.resource}/geometries/${N}`,y),p(`${e}/nodes/${T.material.resource}/textures/${H.name}`,y)]),[K,V]=await Promise.all([W.arrayBuffer(),q.arrayBuffer()]),z=pu(K),$=await t.decodeDraco(K),f=$.position,Z=f.length/3;if(!$.uv)throw new Error(`I3S node ${u}: no texture coordinates`);const[R,J,te]=x.obb.center,Ae=n(F,R,J,te),ue=new Float32Array(f.length),de=[0,0],fe=[0,0,0];for(let ge=0;ge<Z;ge++){const ke=ge*3;Kr(F,R+f[ke]*z.x,J+f[ke+1]*z.y,de),Vr(de[0],de[1],te+f[ke+2]+a,fe),ue[ke]=fe[0]-Ae[0],ue[ke+1]=fe[2]-Ae[2],ue[ke+2]=-(fe[1]-Ae[1])}let he=$.index;if(!he){he=Z<=65535?new Uint16Array(Z):new Uint32Array(Z);for(let ge=0;ge<Z;ge++)he[ge]=ge}return Qu({positions:ue,uvs:$.uv,indices:he,translation:[Ae[0],Ae[2],-Ae[1]],image:new Uint8Array(V),imageMimeType:H.mimeType})},G=async(u,y,b)=>{try{return await y()}catch(F){if(b?.aborted||E)throw F;return t.onError?.(F,u),new Response(null,{status:502,statusText:F instanceof Error?F.message:String(F)})}};return{name:"CARMA_I3S_MESH",priority:-1e3,fetchData(u,y){if(E)return null;const b=wr(String(u)),F=y?.signal??void 0;if(b===e)return G(b,async()=>Qr(await v()),F);if(!b.startsWith(A))return null;const x=b.slice(A.length),T=o.exec(x);if(T)return G(b,async()=>Qr(await D(Number(T[1]))),F);const N=r.exec(x);return N?G(b,async()=>new Response(await k(Number(N[1]),F),{status:200,headers:{"Content-Type":"model/gltf-binary"}}),F):null},dispose(){E=!0,d.clear(),s.clear()}}}})))()}var Su;function Fu(){return(Fu=ee((()=>{Su=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const A=this.workersResolve[t];if(A&&A(e),this.queue.length){const{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=o,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(A=>{const o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=A,this.workers[o].postMessage(t,e)):this.queue.push({resolve:A,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}})))()}function ps(t){return new TextDecoder().decode(t)}function ic(t){const e=new Uint8Array(t.buffer,t.byteOffset,Ke.length);if(e[0]!==Ke[0]||e[1]!==Ke[1]||e[2]!==Ke[2]||e[3]!==Ke[3]||e[4]!==Ke[4]||e[5]!==Ke[5]||e[6]!==Ke[6]||e[7]!==Ke[7]||e[8]!==Ke[8]||e[9]!==Ke[9]||e[10]!==Ke[10]||e[11]!==Ke[11])throw new Error("Missing KTX 2.0 identifier.");const A={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},o=17*Uint32Array.BYTES_PER_ELEMENT,r=new iA(t,Ke.length,o,!0);A.vkFormat=r._nextUint32(),A.typeSize=r._nextUint32(),A.pixelWidth=r._nextUint32(),A.pixelHeight=r._nextUint32(),A.pixelDepth=r._nextUint32(),A.layerCount=r._nextUint32(),A.faceCount=r._nextUint32(),A.levelCount=r._nextUint32(),A.supercompressionScheme=r._nextUint32();const a=r._nextUint32(),i=r._nextUint32(),l=r._nextUint32(),c=r._nextUint32(),E=r._nextUint64(),Q=r._nextUint64(),d=3*Math.max(A.levelCount,1)*8,s=new iA(t,Ke.length+o,d,!0);for(let N=0,P=Math.max(A.levelCount,1);N<P;N++)A.levels.push({levelData:new Uint8Array(t.buffer,t.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});const p=new iA(t,a,i,!0);p._skip(4);const C=p._nextUint16(),g=p._nextUint16(),n=p._nextUint16(),m=p._nextUint16(),I={vendorId:C,descriptorType:g,versionNumber:n,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},h=(m/4-6)/4;for(let N=0;N<h;N++){const P={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&P.channelType?(P.sampleLower=p._nextInt32(),P.sampleUpper=p._nextInt32()):(P.sampleLower=p._nextUint32(),P.sampleUpper=p._nextUint32()),I.samples[N]=P}A.dataFormatDescriptor.length=0,A.dataFormatDescriptor.push(I);const B=new iA(t,l,c,!0);for(;B._offset<c;){const N=B._nextUint32(),P=B._scan(N),H=ps(P);if(A.keyValue[H]=B._nextUint8Array(N-P.byteLength-1),H.match(/^ktx/i)){const W=ps(A.keyValue[H]);A.keyValue[H]=W.substring(0,W.lastIndexOf("\0"))}B._skip(N%4?4-N%4:0)}if(Q<=0)return A;const w=new iA(t,E,Q,!0),S=w._nextUint16(),v=w._nextUint16(),D=w._nextUint32(),k=w._nextUint32(),G=w._nextUint32(),u=w._nextUint32(),y=[];for(let N=0,P=Math.max(A.levelCount,1);N<P;N++)y.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});const b=E+w._offset,F=b+D,x=F+k,T=x+G;return A.globalData={endpointCount:S,selectorCount:v,imageDescs:y,endpointsData:new Uint8Array(t.buffer,t.byteOffset+b,D),selectorsData:new Uint8Array(t.buffer,t.byteOffset+F,k),tablesData:new Uint8Array(t.buffer,t.byteOffset+x,G),extendedData:new Uint8Array(t.buffer,t.byteOffset+T,u)},A}var jr,$r,Zr,ea,ta,Aa,iA,sc,Ke;function Du(){return(Du=ee((()=>{jr=1000054e3,$r=1000054001,Zr=1000054004,ea=1000054005,ta=1000066e3,Aa=1000066004,iA=class{constructor(t,e,A,o){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,A),this._littleEndian=o,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){const A=this._offset;let o=0;for(;this._dataView.getUint8(this._offset)!==e&&o<t;)o++,this._offset++;return o<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+A,o)}},sc=new Uint8Array([0]),Ke=[171,75,84,88,32,50,48,187,13,10,26,10]})))()}var vr,bt,yr,no,Ru,br;function Mu(){return(Mu=ee((()=>{no={env:{emscripten_notify_memory_growth:function(t){yr=new Uint8Array(bt.exports.memory.buffer)}}},Ru=class{init(){return vr||(vr=typeof fetch<"u"?fetch("data:application/wasm;base64,"+br).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,no)).then(this._init):WebAssembly.instantiate(Buffer.from(br,"base64"),no).then(this._init),vr)}_init(t){bt=t.instance,no.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!bt)throw new Error("ZSTDDecoder: Await .init() before decoding.");const A=t.byteLength,o=bt.exports.malloc(A);yr.set(t,o),e=e||Number(bt.exports.ZSTD_findDecompressedSize(o,A));const r=bt.exports.malloc(e),a=bt.exports.ZSTD_decompress(r,e,o,A),i=yr.slice(r,r+a);return bt.exports.free(o),bt.exports.free(r),i}},br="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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"})))()}var xu,ku,lc;function _u(){return(_u=ee((()=>{Pt(),xu="display-p3",ku="display-p3-linear",lc={...Tg.spaces[Ur],outputColorSpaceConfig:{drawingBufferColorSpace:Ur,toneMappingMode:"extended"}}})))()}async function uc(t){const{vkFormat:e}=t;if(co[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+e);Ut[e]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+e);let A;t.supercompressionScheme===2&&(Sr||(Sr=new Promise(async i=>{const l=new Ru;await l.init(),i(l)})),A=await Sr);const o=[];for(let i=0;i<t.levels.length;i++){const l=Math.max(1,t.pixelWidth>>i),c=Math.max(1,t.pixelHeight>>i),E=t.pixelDepth?Math.max(1,t.pixelDepth>>i):0,Q=t.levels[i];let d;if(t.supercompressionScheme===0)d=Q.levelData;else if(t.supercompressionScheme===2)d=A.decode(Q.levelData,Q.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let s;Ut[e]===1015?s=new Float32Array(d.buffer,d.byteOffset,d.byteLength/Float32Array.BYTES_PER_ELEMENT):Ut[e]===1016||Ut[e]===1012?s=new Uint16Array(d.buffer,d.byteOffset,d.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ut[e]===35902||Ut[e]===35899?s=new Uint32Array(d.buffer,d.byteOffset,d.byteLength/Uint32Array.BYTES_PER_ELEMENT):s=d,o.push({data:s,width:l,height:c,depth:E})}const r=t.levelCount===0||o.length>1;let a;if(Tu.has(co[e]))a=t.pixelDepth===0?new Kt(o[0].data,t.pixelWidth,t.pixelHeight):new cg(o[0].data,t.pixelWidth,t.pixelHeight,t.pixelDepth),a.minFilter=r?Bg:Bt,a.magFilter=Bt,a.generateMipmaps=t.levelCount===0,a.normalized=Uu.has(e);else{if(t.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new Al(o,t.pixelWidth,t.pixelHeight),a.minFilter=r?ua:ot,a.magFilter=ot}return a.mipmaps=o,a.type=Ut[e],a.format=co[e],a.colorSpace=Lu(t),a.needsUpdate=!0,Promise.resolve(a)}function Lu(t){const e=t.dataFormatDescriptor[0];return e.colorPrimaries===1?e.transferFunction===2?Ur:Gg:e.colorPrimaries===10?e.transferFunction===2?xu:ku:(e.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),"")}var Es,Cs,io,so,Sr,Yt,Tu,Uu,co,Ut;function Gu(){return(Gu=ee((()=>{Pt(),Fu(),Du(),Mu(),_u(),Es=new URL("https://carma-dev-deployments.github.io/geoportal/assets/basis_transcoder-VXdx5NbI.wasm",""+import.meta.url).toString(),Cs=new URL("https://carma-dev-deployments.github.io/geoportal/assets/basis_transcoder-o4Hde_L7.js",""+import.meta.url).toString(),io=new WeakMap,so=0,Yt=class sA extends Dg{constructor(e){super(e),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Su,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-s3tc"),bptcSupported:e.hasFeature("texture-compression-bc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){const e=new Mo(this.manager);e.setWithCredentials(this.withCredentials);const A=new Mo(this.manager);A.setWithCredentials(this.withCredentials),A.setResponseType("arraybuffer");let o,r;this.transcoderPath===""?(o=e.loadAsync(Cs),r=A.loadAsync(Es)):(e.setPath(this.transcoderPath),o=e.loadAsync("basis_transcoder.js"),A.setPath(this.transcoderPath),r=A.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([o,r]).then(([a,i])=>{const l=sA.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(sA.EngineFormat),"let _EngineType = "+JSON.stringify(sA.EngineType),"let _TranscoderFormat = "+JSON.stringify(sA.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(sA.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=i,this.workerPool.setWorkerCreator(()=>{const E=new Worker(this.workerSourceURL),Q=this.transcoderBinary.slice(0);return E.postMessage({type:"init",config:this.workerConfig,transcoderBinary:Q},[Q]),E})}),so>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),so++}return this.transcoderPending}load(e,A,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const a=new Mo(this.manager);a.setPath(this.path),a.setCrossOrigin(this.crossOrigin),a.setWithCredentials(this.withCredentials),a.setRequestHeader(this.requestHeader),a.setResponseType("arraybuffer"),a.load(e,i=>{this.parse(i,A,r)},o,r)}parse(e,A,o){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(io.has(e))return io.get(e).promise.then(A).catch(o);this._createTexture(e).then(r=>A?A(r):null).catch(o)}_createTextureFrom(e,A){const{type:o,error:r,data:{faces:a,width:i,height:l,format:c,type:E,dfdFlags:Q}}=e;if(o==="error")return Promise.reject(r);let d;if(A.faceCount===6)d=new dg(a,c,E);else{const s=a[0].mipmaps;d=A.layerCount>1?new wg(s,i,l,A.layerCount,c,E):new Al(s,i,l,c,E)}return d.minFilter=a[0].mipmaps.length===1?ot:ua,d.magFilter=ot,d.generateMipmaps=!1,d.needsUpdate=!0,d.colorSpace=Lu(A),d.premultiplyAlpha=!!(Q&1),d}async _createTexture(e,A={}){const o=ic(new Uint8Array(e)),r=o.vkFormat===1000066e3&&o.dataFormatDescriptor[0].colorModel===167;if(!(o.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return uc(o);const a=A,i=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:a},[e])).then(l=>this._createTextureFrom(l.data,o));return io.set(e,{promise:i}),i}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),so--}},Yt.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},Yt.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},Yt.EngineFormat={RGBAFormat:Ve,RGBA_ASTC_4x4_Format:NA,RGB_BPTC_UNSIGNED_Format:Rg,RGBA_BPTC_Format:ko,RGBA_ETC2_EAC_Format:_a,RGBA_PVRTC_4BPPV1_Format:To,RGBA_S3TC_DXT5_Format:_o,RGB_ETC1_Format:kg,RGB_ETC2_Format:Ua,RGB_PVRTC_4BPPV1_Format:_g,RGBA_S3TC_DXT1_Format:xo},Yt.EngineType={UnsignedByteType:pe,HalfFloatType:Ct,FloatType:Jt},Yt.BasisWorker=function(){let t,e,A;const o=_EngineFormat,r=_EngineType,a=_TranscoderFormat,i=_BasisFormat;self.addEventListener("message",function(C){const g=C.data;switch(g.type){case"init":t=g.config,l(g.transcoderBinary);break;case"transcode":e.then(()=>{try{const{faces:n,buffers:m,width:I,height:h,hasAlpha:B,format:w,type:S,dfdFlags:v}=c(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:n,width:I,height:h,hasAlpha:B,format:w,type:S,dfdFlags:v}},m)}catch(n){console.error(n),self.postMessage({type:"error",id:g.id,error:n.message})}})}});function l(C){e=new Promise(g=>{A={wasmBinary:C,onRuntimeInitialized:g},BASIS(A)}).then(()=>{A.initializeBasis(),A.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(C){const g=new A.KTX2File(new Uint8Array(C));function n(){g.close(),g.delete()}if(!g.isValid())throw n(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=i.UASTC;else if(g.isETC1S())m=i.ETC1S;else if(g.isHDR())m=i.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const I=g.getWidth(),h=g.getHeight(),B=g.getLayers()||1,w=g.getLevels(),S=g.getFaces(),v=g.getHasAlpha(),D=g.getDFDFlags(),{transcoderFormat:k,engineFormat:G,engineType:u}=d(m,I,h,v);if(!I||!h||!w)throw n(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw n(),new Error("THREE.KTX2Loader: .startTranscoding failed");const y=[],b=[];for(let F=0;F<S;F++){const x=[];for(let T=0;T<w;T++){const N=[];let P,H;for(let q=0;q<B;q++){const K=g.getImageLevelInfo(T,q,F);F===0&&T===0&&q===0&&(K.origWidth%4!==0||K.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(P=K.origWidth,H=K.origHeight):(P=K.width,H=K.height);let V=new Uint8Array(g.getImageTranscodedSizeInBytes(T,q,0,k));const z=g.transcodeImage(V,T,q,F,k,0,-1,-1);if(u===r.HalfFloatType&&(V=new Uint16Array(V.buffer,V.byteOffset,V.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!z)throw n(),new Error("THREE.KTX2Loader: .transcodeImage failed.");N.push(V)}const W=p(N);x.push({data:W,width:P,height:H}),b.push(W.buffer)}y.push({mipmaps:x,width:I,height:h,format:G,type:u})}return n(),{faces:y,buffers:b,width:I,height:h,hasAlpha:v,dfdFlags:D,format:G,type:u}}const E=[{if:"astcSupported",basisFormat:[i.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],engineType:[r.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],engineType:[r.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],engineType:[r.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],engineType:[r.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.ETC1],engineFormat:[o.RGB_ETC1_Format],engineType:[r.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],engineType:[r.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[i.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[o.RGB_BPTC_UNSIGNED_Format],engineType:[r.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[o.RGBAFormat,o.RGBAFormat],engineType:[r.UnsignedByteType,r.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[i.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[o.RGBAFormat],engineType:[r.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],Q={[i.ETC1S]:E.filter(C=>C.basisFormat.includes(i.ETC1S)).sort((C,g)=>C.priorityETC1S-g.priorityETC1S),[i.UASTC]:E.filter(C=>C.basisFormat.includes(i.UASTC)).sort((C,g)=>C.priorityUASTC-g.priorityUASTC),[i.UASTC_HDR]:E.filter(C=>C.basisFormat.includes(i.UASTC_HDR)).sort((C,g)=>C.priorityHDR-g.priorityHDR)};function d(C,g,n,m){const I=Q[C];for(let h=0;h<I.length;h++){const B=I[h];if(!(B.if&&!t[B.if])&&B.basisFormat.includes(C)&&!(m&&B.transcoderFormat.length<2)&&!(B.needsPowerOfTwo&&!(s(g)&&s(n))))return{transcoderFormat:B.transcoderFormat[m?1:0],engineFormat:B.engineFormat[m?1:0],engineType:B.engineType[0]}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function s(C){return C<=2?!0:(C&C-1)===0&&C!==0}function p(C){if(C.length===1)return C[0];let g=0;for(let I=0;I<C.length;I++){const h=C[I];g+=h.byteLength}const n=new Uint8Array(g);let m=0;for(let I=0;I<C.length;I++){const h=C[I];n.set(h,m),m+=h.byteLength}return n}},Tu=new Set([Ve,Uo,hA,nA]),Uu=new Set([91]),co={109:Ve,103:hA,100:nA,97:Ve,83:hA,76:nA,91:Ve,43:Ve,37:Ve,22:hA,16:hA,15:nA,9:nA,123:Uo,122:Uo,152:_a,148:Ua,153:Sg,154:Ug,155:Mg,156:hg,[ta]:NA,158:NA,157:NA,[Aa]:Lo,166:Lo,165:Lo,134:xo,133:xo,132:La,131:La,138:_o,137:_o,140:mg,139:gg,142:Qg,141:Eg,146:ko,145:ko,[ea]:To,[$r]:To,[Zr]:Ta,[jr]:Ta},Ut={109:Jt,103:Jt,100:Jt,97:Ct,83:Ct,76:Ct,91:xg,43:pe,37:pe,22:pe,16:pe,15:pe,9:pe,123:pg,122:bg,152:pe,148:pe,153:pe,154:pe,155:pe,156:pe,[ta]:Ct,158:pe,157:pe,[Aa]:Ct,166:pe,165:pe,134:pe,133:pe,132:pe,131:pe,138:pe,137:pe,140:pe,139:pe,142:pe,141:pe,146:pe,145:pe,[ea]:pe,[$r]:pe,[Zr]:pe,[jr]:pe}})))()}var oa,rA,Bs,Pu;function Nu(){return(Nu=ee((()=>{Pt(),Gu(),oa="https://cdn.jsdelivr.net/npm/three@0.186.0/examples/jsm/libs/basis/",rA=null,Bs=t=>({extensions:{has:e=>t.getExtension(e)!==null,get:e=>t.getExtension(e)}}),Pu=(t,e=oa)=>{if(!t)return null;if(!rA){const r=new Yt;r.setTranscoderPath(e),r.detectSupport(Bs(t)),rA={loader:r,users:0}}const A=rA;A.users+=1;let o=!1;return{loader:A.loader,release:()=>{o||(o=!0,A.users-=1,!(A.users>0||rA!==A)&&(rA=null,A.loader.dispose()))}}}})))()}var Qt,ra,Ou;function vo(){return(vo=ee((()=>{Qt=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),ra=t=>{const e=t?.getState(),A=Qt(e)?e.ui:void 0;return Qt(A)&&typeof A.mode=="string"?A.mode:null},Ou=(t,e)=>{t?.dispatch({type:"ui/setUIMode",payload:e})}})))()}var ws,Qs,Fr,vs,Hu;function Wu(){return(Wu=ee((()=>{ia(),vo(),ws="addons.set",Qs="workflows.run",Fr=async(t,e,A)=>{const o=await tl(t);if(!Array.isArray(o))throw new Error(`${t} did not answer with a list`);return o.filter(Qt).find(r=>r[e]===A)},vs=async(t,e)=>{if(Qt(e)){if(t===ws)return e.kind;if(t===Qs)return(await Fr("workflows.list","name",e.name))?.kind}},Hu=async(t,e)=>{const A=await vs(t,e);if(typeof A=="string")return(await Fr("addons.list","kind",A))?.blockAgents===!0?`an AI may not switch the addon "${A}"`:void 0}})))()}var qt,ys,bs,Ss,Fs,Ds,qu;function zu(){return(zu=ee((()=>{vo(),qt="[ASSISTANT BRIDGE]",ys=1e4,bs=(t,e)=>new Promise(A=>{const o=setTimeout(A,t);e.addEventListener("abort",()=>{clearTimeout(o),A()})}),Ss=()=>typeof crypto.randomUUID=="function"?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,12)}`,Fs=t=>Qt(t)&&(t.kind==="list"||t.kind==="call"&&typeof t.name=="string"),Ds=t=>Qt(t)&&typeof t.id=="string"&&Fs(t.request),qu=({baseUrl:t,answer:e,errorOf:A,debug:o=!1,onStatus:r})=>{const a=t.replace(/\/+$/,""),i=Ss(),l=new AbortController,{signal:c}=l,E=async s=>{await fetch(`${a}/bridge/reply`,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(s),signal:c})},Q=async({id:s,request:p})=>{const C=p.kind==="call"?p.name:p.kind;console.info(`${qt} ${C}`,p.kind==="call"?p.input:"");try{const g=await e(p)??null;o&&console.info(`${qt} ${C} answered`,g),await E({id:s,ok:!0,result:g})}catch(g){if(c.aborted)return;const n=A(g);console.warn(`${qt} ${C} failed:`,n.message),await E({id:s,ok:!1,error:n})}},d=async()=>{let s=0;for(r?.("connecting");!c.aborted;)try{const p=new URLSearchParams({page:i,url:window.location.href,title:document.title}),C=await fetch(`${a}/bridge/poll?${p}`,{cache:"no-store",signal:c});if(!C.ok)throw new Error(`poll answered ${String(C.status)}`);const g=await C.json();s>0&&console.info(`${qt} connected to ${a} again`),s=0,r?.("connected");const n=Array.isArray(g.requests)?g.requests:[];for(const m of n)Ds(m)&&await Q(m)}catch(p){if(c.aborted)break;s+=1,s===1&&console.warn(`${qt} no connection to ${a}, retrying:`,p instanceof Error?p.message:p),r?.("offline"),await bs(Math.min(ys,1e3*s),c)}};return console.info(`${qt} connecting to ${a} as page ${i}`),d(),()=>{l.abort()}}})))()}var Dr,Rr,Rs,Ms,Mr,xs,ks,FA,MA;function Yu(){return(Yu=ee((()=>{ig(),Dr=ze().min(-90).max(90).describe("latitude, WGS84 degrees"),Rr=ze().min(-180).max(180).describe("longitude, WGS84 degrees"),Rs=ze().min(0).max(24).describe("map zoom; 18 shows a few houses, 16 a street, 14 a district, 12 a whole city"),Ms=Et({}),Mr=rg().describe("nothing; the call has been carried out"),xs=["default","featureInfo","measurement","print"],ks=500,FA=t=>({...t,ai:!0}),MA={getState:FA({name:"page.getState",title:"What the page shows",description:"The page at a glance: camera, whether the 3D view is on, UI mode, layers on the map (bottom first), selected base map, base maps on offer, number of marks. A good first call.",input:Ms,output:Et({url:pt(),title:pt(),view:Et({lat:ze(),lng:ze(),zoom:ze(),pitch:ze().describe("tilt in degrees, 0 = straight down"),bearing:ze().describe("rotation in degrees, 0 = north up")}).nullable().describe("null before the map is up"),view3D:Ro().describe("the 3D view is on; mapping3D.setEnabled switches it"),mode:pt().nullable().describe("null on a page without modes"),layers:Do(Et({id:pt(),title:pt(),visible:Ro()})),background:pt().nullable().describe("group of the selected base map; null when the page does not tell"),backgrounds:Do(Et({id:pt().describe("what mapping2D.setBackgroundLayer takes"),title:pt(),group:pt()})),marks:ze()}),readOnly:!0}),setMode:FA({name:"page.setMode",title:"Switch the UI mode",description:"Switches the page between its normal map (default), feature info (Sachdatenabfrage: a click reads layer attributes), measurement (Messmodus) and print. Only the geoportal has these modes.",input:Et({mode:ag(xs)}),output:Mr}),moveCamera:FA({name:"page.moveCamera",title:"Tilt, turn and move the camera",description:"Flies the camera to a tilt and a rotation, optionally to a point and a zoom in the same flight, waits until it stands still and tells where it ended. What is left out stays as it is. The map only tilts and turns in the 3D view (mapping3D.setEnabled) or while a 3D layer is on it; otherwise it comes back with pitch 0 and bearing 0.",input:Et({lat:Dr.optional(),lng:Rr.optional(),zoom:Rs.optional(),pitch:ze().min(0).max(85).optional().describe("tilt in degrees, 0 = straight down; buildings show as 3D models from about 45"),bearing:ze().min(-180).max(360).optional().describe("rotation in degrees, 0 = north up, 90 = looking east")}).refine(t=>t.lat===void 0==(t.lng===void 0),"give lat and lng together"),output:Et({lat:ze(),lng:ze(),zoom:ze(),pitch:ze(),bearing:ze()})}),setMarks:FA({name:"marks.set",title:"Mark points",description:"Puts pins with labels on the map, in place of the ones before; an empty list takes them away. For a quick 'where is X'. A result worth keeping belongs in a data layer (dataLayers.add).",input:Et({marks:Do(Et({lat:Dr,lng:Rr,label:pt().optional().describe("text above the pin")})).max(ks),fit:Ro().default(!0).describe("move the map so that every pin is in view")}),output:Mr})}})))()}var _s,Ls,xr,kr,_r,Ts,Us,Gs,Ju;function Ku(){return(Ku=ee((()=>{ia(),Zs(),Yu(),vo(),_s=18,Ls=80,xr=1,kr=t=>{const e=t();if(!e)throw new Error("the map is not ready");return e},_r=t=>{const{lat:e,lng:A}=t.getCenter();return{lat:e,lng:A,zoom:t.getZoom()+xr,pitch:Math.round(t.getPitch()),bearing:Math.round(t.getBearing())}},Ts=({carma:t,store:e})=>{const A=e?.getState(),o=Qt(A)?A.mapping:void 0,r=Qt(o)?o.layers:void 0;return Array.isArray(r)?r.flatMap(a=>{if(!Qt(a)||typeof a.id!="string")return[];const{id:i,title:l,visible:c}=a;return[{id:i,title:typeof l=="string"?l:i,visible:c!==!1}]}):t.mapping2D.getLayerIDs().map(a=>({id:a,title:a,visible:t.mapping2D.getLayerVisibility(a)!==!1}))},Us=({carma:t,store:e,getMap:A,marks:o})=>{const r=A(),a=t.config.getMappingConfig();return{url:window.location.href,title:document.title,view:r?_r(r):null,view3D:t.mapping3D.isEnabled(),mode:ra(e),layers:Ts({carma:t,store:e}),background:a?.backgroundLayer?.selectedLayerId??null,backgrounds:t.mapping2D.getBackgroundLayers(),marks:o.count()}},Gs=(t,e)=>{const[A]=e;if(!A)return;if(e.length===1){t.mapping2D.flyTo(A.lat,A.lng,_s);return}const o=e.map(({lng:a})=>a),r=e.map(({lat:a})=>a);t.mapping2D.fitBounds(Math.min(...o),Math.min(...r),Math.max(...o),Math.max(...r),Ls)},Ju=t=>{const{carma:e,store:A,getMap:o,marks:r}=t,a=()=>o()!==null;return[PA({...MA.getState,run:()=>Us(t)}),PA({...MA.setMode,isAvailable:()=>ra(A)!==null,run:({mode:i})=>(Ou(A,i),null)}),PA({...MA.moveCamera,isAvailable:a,run:async({lat:i,lng:l,zoom:c,pitch:E,bearing:Q})=>{const d=kr(o),s=og(d)?.restricted??!1;return d.flyTo({...i!==void 0&&l!==void 0&&{center:[l,i]},...c!==void 0&&{zoom:c-xr},...E!==void 0&&{pitch:E},...Q!==void 0&&!s&&{bearing:Q}}),await e.mapping2D.whenStill(),_r(d)}}),PA({...MA.setMarks,isAvailable:a,run:async({marks:i,fit:l})=>(r.set(kr(o),i),l&&(Gs(e,i),await e.mapping2D.whenStill()),null)})]}})))()}var Ps,lo,Ns,Vu;function Xu(){return(Xu=ee((()=>{Ps=tg(aa(),1),lo="#d6001c",Ns=t=>{const e=document.createElement("div");if(e.style.cssText="display:flex;flex-direction:column;align-items:center;pointer-events:none;z-index:1;",t){const o=document.createElement("div");o.textContent=t,o.style.cssText=["background:rgba(255,255,255,0.95)",`border:1px solid ${lo}`,"border-radius:4px","padding:1px 5px","margin-bottom:3px","font:12px/1.3 system-ui,sans-serif","color:#222","white-space:nowrap","max-width:260px","overflow:hidden","text-overflow:ellipsis","box-shadow:0 1px 3px rgba(0,0,0,0.3)"].join(";"),e.appendChild(o)}const A=document.createElement("div");return A.style.cssText=`width:14px;height:14px;border-radius:50%;background:${lo};border:2px solid #fff;box-shadow:0 0 0 1px ${lo},0 1px 4px rgba(0,0,0,0.4);`,e.appendChild(A),e},Vu=()=>{let t=[];const e=()=>{t.forEach(A=>A.remove()),t=[]};return{set(A,o){e(),t=o.map(r=>new Ps.default.Marker({element:Ns(r.label),anchor:"bottom",offset:[0,9]}).setLngLat([r.lng,r.lat]).addTo(A))},count:()=>t.length,clear:e}}})))()}var aA,Lr,Os,Hs,Ws,qs,Tr,zs,Ys,ju;function $u(){return($u=ee((()=>{aA=na(),ia(),lg(),Wu(),zu(),Ku(),Xu(),Lr="assistant",Os="http://localhost:3171",Hs=new Set(["localhost","127.0.0.1","[::1]"]),Ws=t=>{try{return new URL(t).origin}catch{return null}},qs=(t,e)=>{let A;try{A=new URL(t)}catch{return!1}return A.protocol!=="http:"&&A.protocol!=="https:"?!1:Hs.has(A.hostname)?!0:e!==void 0&&Ws(e)===A.origin},Tr=()=>{const t=new URLSearchParams(window.location.search);return t.has("assistant")?t.get(Lr):ug()[Lr]},zs=t=>{const e=Tr();return e==null?null:/^https?:\/\//.test(e)?qs(e,t)?e:(console.warn("[ASSISTANT BRIDGE] not connecting: the server in ?assistant= is neither on this machine nor the configured one",e),null):t??Os},Ys=t=>({code:t instanceof ka?t.code:"failed",message:t instanceof Error?t.message:String(t)}),ju=({config:t,carma:e,libreMap:A,store:o})=>{const[r]=aA.useState(()=>zs(t?.bridgeUrl)),[a]=aA.useState(()=>Tr()==="debug"),i=aA.useRef(A);i.current=A;const l=aA.useRef(Vu());return aA.useEffect(()=>{if(!r)return;const c=l.current,E=ng(Ju({carma:e,store:o,getMap:()=>i.current,marks:c})),d=qu({baseUrl:r,answer:async s=>{if(s.kind==="list")return sg().filter(C=>C.ai);const p=await Hu(s.name,s.input);if(p)throw new ka("not-for-ai",p);return tl(s.name,s.input,{caller:"ai"})},errorOf:Ys,debug:a});return()=>{d(),E(),c.clear()}},[r,e,o,a]),null}})))()}function Zu(){return(Zu=ee((()=>{$u()})))()}var gc=Ag({AssistantBridge:()=>ju,CageIndicatorBadge:()=>al,KTX2_TRANSCODER_PATH:()=>oa,RIPPLE_FIELD_METERS:()=>64,RIPPLE_RESOLUTION:()=>po,RIPPLE_WAVE_SPEED:()=>Ra,RunoffWaterTuningPanel:()=>du,acquireKtx2TextureLoader:()=>Pu,createBlendLayer:()=>fl,createFlowLayer:()=>Wl,createI3sTilesPlugin:()=>yu,createRippleSim:()=>Ma,createRunoffWater:()=>uu,defaultRunoffWaterParams:()=>wo});function eg(){return(eg=ee((()=>{nl(),dl(),zl(),Iu(),bu(),Nu(),Zu()})))()}var Js,cc,fc,hc,it,Ks,DA,RA,Vs,dc,mc,Xs,Ic,js,pc,Ec,Cc,Bc,wc,$s,Qc;function vc(){return(vc=ee((()=>{eg(),Js=na(),qg(),zg(),Zs(),cc={pathFactor:8,speed:36,width:1,color:"#326C88",profile:[{zoom:16,fade:.8,maxAge:50},{zoom:17,fade:.83,maxAge:80},{zoom:18,fade:.86,maxAge:110},{zoom:19,fade:.89,maxAge:140},{zoom:20,fade:.92,maxAge:170},{zoom:21,fade:.95,maxAge:200}]},fc={uvCorrection:{u:-1,v:-1},minZoom:16,animateWhileMoving:!0,opacity:1,viewportBuffer:1.3,debounceMs:250,occlusion:!0,altitudeM:0,levels:1,levelSpacingM:1,renderer:"canvas"},hc=1024,it=Object.values(Object.assign({"../../../../../cage/cage-submodule/src/mapping-addons/index.ts":gc}))[0]??{},Ks="featureFlagNoCage",DA=()=>!!Wg()[Ks],RA=it.CageIndicatorBadge,Vs=t=>DA()||!RA?null:Js.createElement(RA,t),dc=RA?Vs:void 0,mc=it.AssistantBridge,Xs=it.createBlendLayer,Ic=()=>DA()?void 0:Xs,js=it.createFlowLayer,pc=()=>DA()?void 0:js,it.createI3sTilesPlugin&&Yg("i3s",it.createI3sTilesPlugin),Jg(it.acquireKtx2TextureLoader),Ec=it.createRippleSim,Cc=it.RIPPLE_RESOLUTION??1024,Bc=it.createRunoffWater,wc=it.RunoffWaterTuningPanel,$s=!!RA,Qc=()=>{const t=DA();return $s&&!t}})))()}export{mc as a,DA as c,Qc as d,Cc as i,Ic as l,fc as n,Ec as o,cc as r,vc as s,dc as t,pc as u};
