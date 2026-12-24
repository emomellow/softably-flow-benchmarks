export const pause=ms=>new Promise(r=>setTimeout(r,ms));
export async function until(fn,label,timeout=30000){const end=Date.now()+timeout;let last;while(Date.now()<end){try{const x=await fn();if(x)return x}catch(e){last=e}await pause(200)}throw new Error('Timed out: '+label+(last?' '+last.message:''))}
export async function targets(){return (await fetch('http://127.0.0.1:9229/json/list')).json()}
export class CDP{
 constructor(url){this.ws=new WebSocket(url);this.id=0;this.pending=new Map();this.ready=new Promise((r,j)=>{this.ws.onopen=r;this.ws.onerror=j});this.ws.onmessage=e=>{const v=JSON.parse(e.data);const p=this.pending.get(v.id);if(p){this.pending.delete(v.id);v.error?p.reject(Error(JSON.stringify(v.error))):p.resolve(v.result)}}}
 async call(method,params={}){await this.ready;return new Promise((resolve,reject)=>{const id=++this.id;this.pending.set(id,{resolve,reject});this.ws.send(JSON.stringify({id,method,params}));setTimeout(()=>{if(this.pending.has(id)){this.pending.delete(id);reject(Error('CDP timeout '+method))}},15000).unref()})}
 async eval(expression){const r=await this.call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result?.value}
 close(){this.ws.close()}
}
export async function shell(){const t=await until(async()=>(await targets()).find(t=>t.type==='page'&&t.url.startsWith('data:text/html;base64,')),'shell target');return new CDP(t.webSocketDebuggerUrl)}
