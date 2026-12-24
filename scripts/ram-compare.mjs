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
const pf=process.env.ProgramFiles;
const apps={
  Flow:resolve('target/release/softably_flow.exe'),
  Chrome:join(pf,'Google/Chrome/Application/chrome.exe'),
  Edge:join(process.env['ProgramFiles(x86)'],'Microsoft/Edge/Application/msedge.exe'),
  Brave:join(pf,'BraveSoftware/Brave-Browser/Application/brave.exe'),
  Firefox:join(pf,'Mozilla Firefox/firefox.exe')
};
const duel=process.argv.includes('--duel');
if(duel){delete apps.Firefox;delete apps.Chrome;delete apps.Edge}
const rounds=Number(process.argv[2]||5),tabs=Number(process.argv[3]||5);
if(!Number.isInteger(rounds)||rounds<1||rounds>10||!Number.isInteger(tabs)||tabs<1||tabs>20)throw Error('rounds 1..10, tabs 1..20');
const folder=resolve('target/ram-'+randomUUID());
await mkdir(folder);
const digest=async file=>createHash('sha256').update(await readFile(file)).digest('hex');
const report={duel,pilot:process.argv.includes('--pilot'),start:new Date().toISOString(),node:process.version,machine:await sample('-Metadata'),tabs,rounds,versions:{},hashes:{},trials:[]};
if(!report.pilot)for(const file of ['scripts/ram-sample.ps1','scripts/stop-ram-firefox.ps1','scripts/ram-compare.mjs','src/engine.rs','src/platform.rs','src/settings.rs','src/tabs.rs','ui/shell.html','Cargo.lock','target/release/softably_flow.dll','target/release/libcef.dll'])report.hashes[file]=await digest(file);
for(const [name,exe] of Object.entries(apps)){
 if(report.pilot&&name==='Flow')continue;
 const path=name==='Flow'?resolve('target/release/libcef.dll'):exe;
 report.versions[name]=await ps('-Command',"(Get-Item -LiteralPath '"+path.replaceAll("'","''")+"').VersionInfo.ProductVersion");
}
console.log(folder,report.versions,report.machine);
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
 let child;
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
  const args=name==='Flow'?urls:name==='Firefox'?['-wait-for-browser','-no-remote','-profile',profile,'-width','1280','-height','860',...urls]:
   ['--user-data-dir='+profile,'--no-first-run','--no-default-browser-check','--window-size=1280,860',...urls];
  if(name==='Firefox')await writeFile(join(profile,'user.js'),'user_pref("browser.shell.checkDefaultBrowser", false);\nuser_pref("browser.aboutwelcome.enabled", false);\nuser_pref("browser.startup.firstrunSkipsHomepage", true);');
  child=spawn(apps[name],args,{windowsHide:false,stdio:'ignore',env:{...process.env,SOFTABLY_FLOW_PROFILE:profile}});
  await once(child,'spawn');row.pid=child.pid;
  async function waitFor(fn,label){
    for(let j=0;j<160;j++){if(fn())return;if(child.exitCode!==null)throw Error(name+' exited '+child.exitCode);await delay(150)}
    throw Error(name+' '+label+' live='+live.size)
  }
  await waitFor(()=>live.size===tabs,'load');
  await delay(6000);
  async function check(phase){
    for(const res of live.values())res.write('data: '+phase+'\n\n');
    await waitFor(()=>Object.keys(acks[phase]||{}).length===tabs,phase);
  }
  await check('before');
  const lines=await ps('-File','scripts/ram-sample.ps1','-RootId',String(child.pid));
  for(const line of lines.split(/\r?\n/)){
    const snap=JSON.parse(line);
    if(snap.unmatched.length){(row.incomplete??=[]).push(snap);continue}
    row.samples.push(snap);
    if(snap.freeKiB<1024*1024)throw Error('Low RAM');
    if(live.size!==tabs)throw Error('Page disconnected');

  }
  if(row.samples.length!==3)throw Error('Incomplete sampling');
  await check('after');
  if(duel && name==='Flow' && ['before','after'].some(k=>Object.values(acks[k]).filter(v=>v.visibility==='visible').length!==1))throw Error('Unexpected foreground tab count');
  for(const metric of ['resident','commit'])row[metric]=median(row.samples.map(s=>s.processes.reduce((sum,p)=>sum+p[metric],0)));
  console.log(round,name,Math.round(row.resident/1048576),Math.round(row.commit/1048576),row.samples.map(s=>s.unmatched));
 }catch(e){row.error=e.message;throw e}
 finally{
  if(name==='Firefox' && child?.pid)await ps('-File','scripts/stop-ram-firefox.ps1',profile);
  if(child?.pid && child.exitCode===null){child.kill();await Promise.race([once(child,'exit'),delay(1500)])}
  for(const server of servers){server.closeAllConnections();server.close()}
  await save();await delay(2000);
 }
}
const names=process.argv.includes('--pilot')?['Firefox','Edge','Brave','Chrome']:Object.keys(apps);
for(let r=0;r<rounds;r++)for(let i=0;i<names.length;i++)await trial(names[(i+r)%names.length],r+1);
report.end=new Date().toISOString();await save();
