import {createServer} from 'node:http';
import {spawn,execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {once} from 'node:events';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
const run=promisify(execFile);
const ps=async(...args)=>(await run(process.env.FLOW_PWSH||'pwsh',['-NoProfile',...args],{windowsHide:true})).stdout.trim();
const sample=async(...args)=>JSON.parse(await ps('-File','scripts/ram-sample.ps1',...args));
import {shell,until} from './cdp.mjs';
import assert from 'node:assert/strict';
const tabs=5,rounds=3;
const modes=['performance','eco','ultra_eco'];
const exe=resolve('target/automation/release/softably_flow.exe');
const folder=resolve('target/ram-'+randomUUID());
await mkdir(folder);
const digest=async file=>createHash('sha256').update(await readFile(file)).digest('hex');
const report={start:new Date().toISOString(),machine:await sample('-Metadata'),tabs,rounds,hashes:{},trials:[]};
for(const file of ['scripts/ram-sleep.mjs','scripts/cdp.mjs','scripts/ram-sample.ps1','target/automation/release/softably_flow.dll','target/automation/release/libcef.dll'])report.hashes[file]=await digest(file);
report.version=await ps('-Command',"(Get-Item target/automation/release/libcef.dll).VersionInfo.ProductVersion");
console.log(folder,report.version);
const save=()=>writeFile(join(folder,'raw.json'),JSON.stringify(report,null,2));
const page=`<!doctype html><meta charset=utf-8><title>Flow lab</title>
<style>body{font:16px system-ui;margin:24px;background:#fafafa}main{display:grid;grid-template-columns:repeat(3,290px);gap:12px}article{padding:12px;background:white;box-shadow:0 1px 5px #0002}canvas{width:240px;height:96px}</style>
<h1>Reading list</h1><main></main><script>
for(let i=0;i<160;i++){
 const el=document.createElement('article');
 el.innerHTML='<h3>Article '+i+'</h3><p>'+('Sample article with text, charts and links. '.repeat(6))+'</p><a href="#item'+i+'">Details</a>';
 if(i<16){
  const cv=document.createElement('canvas');cv.width=480;cv.height=192;
  const ctx=cv.getContext('2d');
  for(let x=0;x<480;x++){ctx.fillStyle='hsl('+(x+i)%360+' 60% 50%)';ctx.fillRect(x,0,1,96+80*Math.cos((x+i)/35))}
  el.append(cv)
 }
 document.querySelector('main').append(el)
}
onload=()=>{
 const live=new EventSource('/live');
 live.onmessage=e=>fetch('/ack?'+new URLSearchParams({phase:e.data,cards:document.querySelectorAll('article').length,canvases:document.querySelectorAll('canvas').length,width:innerWidth,height:innerHeight,visibility:document.visibilityState}));
};
</script>`;
report.fixtureSHA256=createHash('sha256').update(page).digest('hex');
const median=xs=>xs.sort((a,b)=>a-b)[Math.floor(xs.length/2)];
async function trial(name,round){
 const profile=join(folder,name+'-'+round);await mkdir(profile);
 const servers=[],urls=[],live=new Map(),acks={};
 const row={name,round,acks,samples:[]};report.trials.push(row);
 let child,ui;
 try{
  for(let i=1;i<=tabs;i++){
   const host='127.0.0.'+i;
   const server=createServer((req,res)=>{
    const u=new URL(req.url,'http://localhost');
    res.setHeader('Cache-Control','no-store');
    if(u.pathname==='/live'){
      res.writeHead(200,{'Content-Type':'text/event-stream'});res.write(': open\n\n');
      live.set(i,res);res.on('close',()=>{if(live.get(i)===res)live.delete(i)});return;
    }
    if(u.pathname==='/ack'){
      const d=Object.fromEntries(u.searchParams);
      if(d.cards==='160'&&d.canvases==='16'&&['before','after'].includes(d.phase))(acks[d.phase]??={})[i]=d;
      res.end();return
    }
    if(u.pathname==='/'){res.setHeader('Content-Type','text/html');res.end(page)}else{res.writeHead(404);res.end()}
   });
   servers.push(server);server.listen(0,host);await once(server,'listening');
   urls.push('http://'+host+':'+server.address().port+'/');
  }

  assert.equal(await fetch('http://127.0.0.1:9229/json/list').then(()=>true,()=>false),false,'Automation port busy');
  child=spawn(exe,[],{stdio:'ignore',env:{...process.env,SOFTABLY_FLOW_PROFILE:profile,SOFTABLY_FLOW_DEBUG_PORT:'9229',SOFTABLY_FLOW_DISABLE_MEMORY_BUDGET:'0'}});
  await once(child,'spawn');row.pid=child.pid;
  ui=await shell();
  const state=()=>ui.eval('S');
  const cmd=async(action,params={})=>{
    await ui.eval('cmd('+JSON.stringify(action)+','+JSON.stringify(params)+')');
    await until(()=>ui.eval('!commandBusy && !pending.length'),action);
  };
  await until(async()=> (await state()).tabs.length===1,'ready');
  await cmd('save',{settings:{...(await state()).settings,memory_profile:name}});
  assert.equal((await state()).settings.memory_profile,name);
  const ids=[];
  for(let i=0;i<tabs;i++){
    if(i)await cmd('new');
    ids.push((await state()).active);
    await cmd('navigate',{value:urls[i]});
    await until(async()=>live.has(i+1)&&(await state()).tabs.some(t=>t.id===ids[i]&&!t.loading&&t.title==='Flow lab'),'loaded '+i);
  }
  await delay(6000);
  async function check(phase){
    const s=await state();
    assert.equal(s.tabs.length,tabs);
    const awake=ids.map((id,i)=>!s.tabs.find(t=>t.id===id).suspended?i+1:0).filter(Boolean);
    assert.deepEqual([...live.keys()].sort(),awake);
    row[phase]=awake;
    for(const res of live.values())res.write('data: '+phase+'\n\n');
    await until(()=>Object.keys(acks[phase]||{}).length===awake.length,phase);
    assert.equal(Object.values(acks[phase]).filter(a=>a.visibility==='visible').length,1);
  }
  await check('before');
  const lines=await ps('-File','scripts/ram-sample.ps1','-RootId',String(child.pid));
  for(const line of lines.split(/\r?\n/)){
    const snap=JSON.parse(line);
    if(snap.unmatched.length){(row.incomplete??=[]).push(snap);continue}
    row.samples.push(snap);
    if(snap.freeKiB<1024*1024)throw Error('Low RAM');
    if(live.size!==row.before.length)throw Error('Page disconnected');

  }
  if(row.samples.length!==3)throw Error('Incomplete sampling');
  await check('after');

  assert.deepEqual(row.before,row.after);
  row.sleeping=tabs-live.size;
  if(row.sleeping){
    assert.ok(!live.has(1));
    await cmd('switch',{id:ids[0]});
    await until(async()=>live.has(1)&&(await state()).tabs.some(t=>t.id===ids[0]&&!t.suspended&&!t.loading),'wake');
    row.wakeVerified=true;
  }
  for(const metric of ['resident','commit'])row[metric]=median(row.samples.map(s=>s.processes.reduce((sum,p)=>sum+p[metric],0)));
  console.log(round,name,Math.round(row.resident/1048576),Math.round(row.commit/1048576),'sleeping',row.sleeping,'wake',row.wakeVerified);
 }catch(e){row.error=e.message;throw e}
 finally{

  ui?.close();
  if(child?.pid && child.exitCode===null){child.kill();await Promise.race([once(child,'exit'),delay(1500)])}
  for(const server of servers){server.closeAllConnections();server.close()}
  await save();await delay(2000);
 }
}

for(let r=0;r<rounds;r++)for(let i=0;i<modes.length;i++)await trial(modes[(i+r)%modes.length],r+1);
report.end=new Date().toISOString();await save();
