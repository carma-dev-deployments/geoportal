import{n as S,o as j}from"./rolldown-runtime-BsfBoppg.js";import{O as C,c as I}from"./vendor-react-core-DcVJmzeT.js";function M(u){x=u}async function q(u,a){return x(u,a)}function z({children:u}){const a=r.useRef(null),n=r.useRef(null),o=r.useRef(new Map),L=r.useRef(0),v=r.useRef(!1),p=r.useCallback(()=>{const t=document.createElement("iframe");t.style.display="none",t.setAttribute("sandbox","allow-scripts"),t.srcdoc=`<!doctype html><html><head><meta charset="utf-8" /></head><body>
<script>
(function(){
  function respond(target, msg){
    try { target.postMessage(msg, '*'); } catch(e) {}
  }
  async function runEval(code, payload){
    const evaluated = eval(code);
    if (typeof evaluated === 'function') {
      return await evaluated(payload);
    }
    return evaluated;
  }
  window.addEventListener('message', async function(event){
    try {
      var data = event && event.data;
      if (!data || data.type !== 'EVAL' || !data.id) { return; }
      try {
        var result = await runEval(data.code, data.payload);
        respond(window.parent, { type: 'RESULT', id: data.id, value: result });
      } catch (err) {
        respond(window.parent, { type: 'ERROR', id: data.id, error: { message: (err && err.message) || String(err), name: err && err.name, stack: err && err.stack } });
      }
    } catch (e) {
      // ignore
    }
  });
})();
<\/script>
</body></html>`,document.body.appendChild(t),a.current=t;const i=s=>{const l=a.current?.contentWindow;if(!l||s.source!==l)return;const e=s.data;if(!e||e.type!=="RESULT"&&e.type!=="ERROR")return;const c=o.current.get(e.id);if(c)if(o.current.delete(e.id),window.clearTimeout(c.timeoutId),e.type==="RESULT")c.resolve(e.value);else{const f=e.error;let m,d,w="Sandbox error";if(f&&typeof f=="object"){const y=f;w=y.message??w,m=y.name,d=y.stack}const b=new Error(w);m&&(b.name=m),d&&(b.stack=d),c.reject(b)}};return window.addEventListener("message",i),()=>{window.removeEventListener("message",i);for(const[,s]of o.current.entries())window.clearTimeout(s.timeoutId),s.reject(new Error("Sandboxed eval aborted (sandbox reset)"));o.current.clear();try{a.current?.remove()}catch{}a.current=null}},[]);r.useEffect(()=>(n.current=p(),()=>{n.current&&(n.current(),n.current=null)}),[p]);const g=r.useCallback((t,i,s=5e3)=>{const l=a.current?.contentWindow;if(!l)throw new Error("SandboxedEval iframe is not initialized. Ensure provider is mounted.");const e=`req_${Date.now()}_${L.current++}`;return new Promise((c,f)=>{const m=window.setTimeout(()=>{const d=o.current.get(e);d&&(o.current.delete(e),d.reject(new Error("Sandboxed eval timed out")),v.current||(v.current=!0,n.current&&(n.current(),n.current=null),n.current=p(),v.current=!1))},s);o.current.set(e,{resolve:c,reject:f,timeoutId:m}),l.postMessage({type:"EVAL",id:e,code:t,payload:i},"*")})},[p]),E=r.useCallback((t,i)=>g(t,i),[g]);return r.useEffect(()=>{M(E)},[E]),h.jsx(_.Provider,{value:{sandboxedEval:E},children:u})}var r,h,_,R,x;function k(){return(k=S((()=>{r=j(C()),h=I(),_=r.createContext(void 0),R=()=>{throw new Error("SandboxedEval is not initialized. Wrap your app with <SandboxedEvalProvider> before calling sandboxedEvalExternal().")},x=R})))()}function T(){return(T=S((()=>{k()})))()}export{q as i,z as n,k as r,T as t};
