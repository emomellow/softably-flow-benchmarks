// Repeatable real-website memory workload. Run only against the isolated test build.
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {shell,pause,until} from './cdp.mjs';
const exec=promisify(execFile), ui=await shell(), stages=[];
const maxTabs=Number(process.argv.find(a=>a.startsWith('--max-tabs='))?.split('=')[1]||20);
const diverse=process.argv.includes('--diverse');
const labelArg=process.argv.find(a=>a.startsWith('--label='))?.split('=')[1]||'';
if(!Number.isInteger(maxTabs)||maxTabs<1||maxTabs>50)throw Error('Use --max-tabs=1..50');
const urls=diverse?[
 'https://www.wikipedia.org/',
 'https://github.com/',
 'https://developer.mozilla.org/en-US/',
 'https://www.rust-lang.org/',
 'https://news.ycombinator.com/',
 'https://www.microsoft.com/',
 'https://www.google.com/',
 'https://www.bbc.com/',
 'https://www.python.org/',
 'https://nodejs.org/',
 'https://www.mozilla.org/',
 'https://www.apple.com/',
 'https://www.cloudflare.com/',
 'https://www.npmjs.com/',
 'https://www.w3.org/',
 'https://stackoverflow.com/',
 'https://www.theverge.com/',
 'https://www.amazon.com/',
 'https://www.cnn.com/',
 'https://www.reuters.com/',
]:['https://www.wikipedia.org/','https://www.google.com/','https://www.microsoft.com/'];
const state=()=>ui.eval('JSON.parse(JSON.stringify(S))');
async function cmd(a,v={}){await ui.eval(`cmd(${JSON.stringify(a)},${JSON.stringify(v)})`);await pause(180)}
async function measure(label){
 await pause(2500);
 const {stdout}=await exec('powershell',['-NoProfile','-ExecutionPolicy','Bypass','-File',resolve('scripts/memory.ps1')],{windowsHide:true,maxBuffer:1024*1024});
 const m=JSON.parse(stdout.trim());
 const s=await state();
 const app=m.processes.filter(p=>p.kind==='application'),children=m.processes.filter(p=>p.kind!=='application');
 const sum=(xs,k)=>xs.reduce((a,p)=>a+p[k],0);
 const row={label,tabs:s.tabs.length,loaded_tabs:s.tabs.filter(t=>!t.suspended&&t.url).length,suspended_tabs:s.tabs.filter(t=>t.suspended).length,failed_tabs:s.tabs.filter(t=>t.error).length,application_private_bytes:sum(app,'private_bytes'),chromium_private_bytes:sum(children,'private_bytes'),application_working_set_bytes:sum(app,'working_set_bytes'),chromium_working_set_bytes:sum(children,'working_set_bytes'),processes:m.processes.length,available_bytes:m.available_bytes,total_bytes:m.total_bytes,raw:m.processes};
 stages.push(row);
 console.log('MEMORY',label,JSON.stringify({...row,raw:undefined}));
 return row;
}
async function waitSettled(count){
 try{
  await until(async()=>{const s=await state();return s.tabs.every(t=>!t.loading)},'settled '+count+' tabs',45000);
 }catch{
  console.log('WARN','timeout waiting for all tabs to settle at '+count+'; measuring current state');
 }
}
async function closeTo(n){let s=await state();for(const t of s.tabs.slice(n)){await cmd('close',{id:t.id})}await until(async()=>(await state()).tabs.length===Math.max(1,n),'close tabs');}
try{
 await until(async()=>(await state()).tabs.length>0,'initial UI state');
 await cmd('new');const keep=(await state()).active;for(const t of (await state()).tabs){if(t.id!==keep)await cmd('close',{id:t.id})}
 await measure('new-tab baseline');
 for(const count of [...new Set([1,5,10,20,maxTabs].filter(n=>n<=maxTabs))].sort((a,b)=>a-b)){
  while((await state()).tabs.filter(t=>t.url).length<count){const s=await state();if(s.tabs.find(t=>t.id===s.active)?.url)await cmd('new');const index=(await state()).tabs.filter(t=>t.url).length;await cmd('navigate',{value:urls[index%urls.length]});if(index%4===3)await pause(700)}
  await waitSettled(count);
  const row=await measure(count+' loaded tabs');
  if(row.available_bytes<2*1024**3||row.available_bytes/row.total_bytes<0.15){console.log('Stopped increasing workload: available system RAM threshold reached.');break}
 }
 await closeTo(1);await measure('closed back to one tab');
 await cmd('close',{id:(await state()).tabs[0].id});await measure('all pages closed / new tab');
 await pause(5000);await measure('idle after closing pages');
}catch(e){console.error(e);stages.push({label:'ERROR',error:e.stack});process.exitCode=1}
finally{
 await mkdir('target/verification',{recursive:true});
 const payload=JSON.stringify({date:new Date().toISOString(),label:labelArg||'default',diverse,workload:urls,maxTabs,stages},null,2);
 await writeFile('target/verification/memory.json',payload);
 if(labelArg)await writeFile(`target/verification/bench-${labelArg}.json`,payload);
 const mb=n=>((n||0)/1048576).toFixed(1);
 const rows=stages.filter(s=>!s.error).map(s=>`| ${s.label} | ${s.tabs} | ${s.loaded_tabs} | ${mb(s.application_private_bytes)} | ${mb(s.chromium_private_bytes)} | ${mb(s.application_working_set_bytes+s.chromium_working_set_bytes)} | ${s.processes} |`).join('\n');
 await writeFile('target/verification/MEMORY.md',`# Real Chromium memory workload (${labelArg||'default'})\n\nPrivate bytes are process-private committed memory; working sets can double-count shared pages. Debug build run with ${diverse?'20 diverse real sites':'3 repeating sites'}. Other applications and network content affect results.\n\n| Stage | Tabs | Live | App private MiB | Chromium private MiB | Total working set MiB | Processes |\n|---|---:|---:|---:|---:|---:|---:|\n${rows}\n`);
 ui.close();
}
