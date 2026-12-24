// Offline. Run from the root using Node.js 22 or later. No dependencies.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const json=p=>JSON.parse(read(p,'utf8'));
const hash=p=>createHash('sha256').update(read(p)).digest('hex');
const median=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
const sum=(a,k)=>a.reduce((n,p)=>{assert(Number.isSafeInteger(p[k])&&p[k]>=0);return n+p[k]},0);
const generate=process.argv.includes('--generate');
if(!generate)for(const line of read('SHA256SUMS','utf8').trim().split(/\r?\n/)){
 const [expected,path]=line.split('  ');assert.equal(hash(path),expected,path);
}
const tests=['windows-five-current','flow-brave','flow-sleep','windows-five'];
const names={Flow:'Softably Flow',Chrome:'Google Chrome',Brave:'Brave',Firefox:'Mozilla Firefox',Edge:'Microsoft Edge',eco:'Eco',ultra_eco:'Ultra Eco'};
const fixture=json('data/flow-brave/raw.json').fixtureSHA256;
for(const id of tests){
 const current=id==='windows-five-current';
 const d=json('data/'+id+'/raw.json'),sleep=id==='flow-sleep',duel=id==='flow-brave';
 const keys=sleep?['performance','eco','ultra_eco']:duel?['Flow','Brave']:['Flow','Chrome','Edge','Brave','Firefox'];
 assert(d.end&&!d.pilot);assert.equal(d.tabs,5);assert.equal(d.rounds,duel?5:3);
 assert.equal(d.fixtureSHA256,fixture);
 assert.equal(d.trials.length,d.rounds*keys.length);
 for(const [path,digest] of Object.entries(d.hashes)){
  if(!path.startsWith('scripts/'))continue;
  const file=id==='windows-five'&&path==='scripts/ram-compare.mjs'?'data/windows-five/ram-compare.mjs':path;
  assert.equal(hash(file),digest,file);
  if(file.endsWith('ram-compare.mjs')||file.endsWith('ram-sleep.mjs')){
   const page=read(file,'utf8').split('const page=' + String.fromCharCode(96))[1].split(String.fromCharCode(96)+';')[0];
   assert.equal(createHash('sha256').update(page).digest('hex'),fixture);
  }
 }
 const results=keys.map(name=>{
  const rows=d.trials.filter(t=>t.name===name);
  assert.deepEqual(rows.map(t=>t.round),Array.from({length:d.rounds},(_,i)=>i+1));
  const count=({eco:4,ultra_eco:2})[name]||5, visible=[];
  for(const t of rows){
   assert(!t.error);assert.equal(t.samples.length,3);
   if(sleep){assert.equal(t.sleeping,5-count);assert.deepEqual(t.before,t.after);if(t.sleeping)assert.equal(t.wakeVerified,true)}
   for(const stage of ['before','after']){
    const a=t.acks[stage],pages=Object.values(a);
    assert.deepEqual(Object.keys(a).map(Number),sleep?t[stage]:[1,2,3,4,5]);
    assert.equal(pages.length,count);
    for(const p of pages){assert.equal(p.cards,'160');assert.equal(p.canvases,'16')}
    const n=pages.filter(p=>p.visibility==='visible').length;
    if(sleep||(duel||current)&&name==='Flow')assert.equal(n,1);
    visible.push(n);
   }
   for(const k of ['resident','commit']){
    const values=t.samples.map(s=>{
     assert.equal(s.unmatched.length,0);
     const ids=new Set(s.processes.map(p=>p.pid));
     assert(ids.has(t.pid));assert.equal(ids.size,s.processes.length);
     return sum(s.processes,k);
    });
    assert.equal(median(values),t[k]);
   }
  }
  return {name,count,values:rows.map(t=>t.resident),resident:median(rows.map(t=>t.resident)),commit:median(rows.map(t=>t.commit)),visible:[Math.min(...visible),Math.max(...visible)].join('–')};
 });
 const excluded=d.trials.reduce((n,t)=>n+(t.incomplete||[]).length,0);
 for(const tr of [false,true]){
  const l=(en,turk)=>tr?turk:en;
  const n=x=>(x/1048576).toFixed(1).replace('.',l('.',','));
  const pct=(a,b)=>l('','%')+(100*(1-a/b)).toFixed(1).replace('.',l('.',','))+l('%','');
  const label=r=>names[r.name]||l('Performance','Performans');
  let heading=current?l('Five browsers · Five open tabs','Beş tarayıcı · Beş açık sekme'):duel?l('Flow and Brave · Five live pages','Flow ve Brave · Beş canlı sayfa'):sleep?l('Automatic tab discard','Otomatik sekme boşaltma'):l('Five browsers · Earlier build','Beş tarayıcı · Önceki derleme');
  const out=['[English](./'+id+'.md) · [Türkçe](./'+id+'.tr.md) · ['+l('All reports','Tüm raporlar')+'](../README'+l('','.tr')+'.md)','# '+heading];
  const [a,b,c]=results;
  if(current){
   out.push(l('We opened the same five local test pages in each browser on one PC. All five pages responded before and after sampling. Flow kept one page visible and four in the background. No pages were discarded by Flow.', 'Aynı bilgisayarda her tarayıcıda aynı beş yerel test sayfasını açtık. Beş sayfa da ölçümlerden önce ve sonra yanıt verdi. Flow bir sayfayı görünür, dördünü arka planda tuttu. Flow hiçbir sekmeyi boşaltmadı.'));
   out.push(l('The values below show the middle result of three runs for each browser, rounded to whole MB (1,000,000 bytes). The next table gives the same measurements in MiB (1,048,576 bytes).', 'Aşağıda her tarayıcının üç denemesindeki ortanca sonuç en yakın tam MB değerine yuvarlandı. 1 MB, 1.000.000 bayttır. İkinci tabloda aynı ölçümler MiB olarak gösteriliyor. 1 MiB, 1.048.576 bayttır.'));
  }else if(duel){
   const lead=pct(a.resident,b.resident);
   const wins=a.values.filter((x,i)=>x<b.values[i]).length;
   out.push(l('Flow used **'+lead+' less private resident memory** than Brave by the ratio of medians. Flow used less in '+wins+' of 5 rounds. The closest round differed by just 1.6 MiB.',
     'Flow, medyanlar üzerinden Brave’e göre **'+lead+' daha az özel fiziksel bellek** kullandı. Flow’un değeri 5 turun '+wins+'’inde de daha düşüktü. En yakın turda fark yalnızca 1,6 MiB oldu.'));
   out.push(l('Both browsers kept the five local pages loaded. Flow reported one visible page at every check. Brave reported zero or one. First-run screens and window focus may have affected the result.',
   'İki tarayıcı da beş yerel sayfayı yüklü tuttu. Flow her kontrolde bir sayfayı görünür bildirdi. Brave sıfır veya bir sayfa bildirdi. İlk açılış ekranları ve pencere odağı ölçümü etkilemiş olabilir.'));
  }else if(sleep){
   const eco=pct(b.resident,a.resident),ultra=pct(c.resident,a.resident);
   out.push(l('Against Performance in this run, Eco reduced median private resident memory by **'+eco+'** and Ultra Eco by **'+ultra+'**.',
    'Aynı deneyde Performans profiline göre özel fiziksel bellek medyanı Eco’da **'+eco+'**, Ultra Eco’da **'+ultra+'** azaldı.'));
   out.push(l('Five pages opened sequentially. The live-tab target triggered eviction before the idle timer. After each of the six trials with eviction, the first discarded page loaded again when selected. A reload can lose edits or navigation history. The automation-enabled Release build and different live counts preclude a direct comparison with Brave.',
   'Beş sayfa sırayla açıldı. Süre dolmadan canlı sekme hedefi aşıldığı için sekmeler boşaltıldı. Boşaltma yapılan altı denemenin tamamında ilk boşaltılan sekme seçilince yeniden yüklendi. Düzenlemeler veya gezinme geçmişi kaybolabilir. Otomasyonlu Release derlemesi ve farklı canlı sekme sayıları nedeniyle sonuçlar Brave ile doğrudan kıyaslanamaz.'));
  }else{
   out.push(l('**Brave had the lowest median in this earlier test.** Flow reported all five pages as visible, including background pages. This run predates the visibility fix. The newer two-browser test cannot replace the Flow row in this table.',
   '**Bu eski ölçümde en düşük medyan Brave’e aitti.** Flow arka plandakiler dahil beş sayfayı da görünür bildiriyordu. Bu test görünürlük düzeltmesinden öncedir. Yeni iki tarayıcı testinin Flow değeri bu tabloya taşınamaz.'));
  }
  const ordered=sleep?results:[...results].sort((x,y)=>x.resident-y.resident);
  const table=(cols,rows)=>[cols,cols.map(()=> '---'),...rows].map(row=>'| '+row.join(' | ')+' |').join('\n');
  if(current){
   out.push(table([l('Browser','Tarayıcı'),l('Private resident memory','Özel fiziksel bellek')],ordered.map(r=>[label(r),Math.round(r.resident/1e6)+' MB'])));
   out.push(l('A short test on one computer cannot predict memory use on all websites. The visibility counts, browser versions and startup screens varied. Small differences can change order between runs. This is a separate experiment from the earlier five-browser test and the two-browser test.', 'Tek bilgisayardaki kısa bir deney bütün sitelerdeki RAM kullanımını göstermez. Görünür sayfa sayısı, tarayıcı sürümleri ve açılış ekranları farklıydı. Küçük farklar turlar arasında sıralamayı değiştirebilir. Bu deney önceki beş tarayıcı ve iki tarayıcı testlerinden ayrıdır.'));
  }
  out.push('## '+l('Private working set by round · MiB','Turlara göre özel çalışma kümesi · MiB'));
  out.push(table([sleep?l('Profile','Profil'):l('Browser','Tarayıcı'),l('Live','Canlı'),...a.values.map((_,i)=>l('Round ','Tur ')+(i+1)),l('Median','Medyan'),l('Private Bytes median','Private Bytes medyanı')],ordered.map(r=>[label(r),r.count,...r.values.map(n),'**'+n(r.resident)+'**',n(r.commit)])));
  out.push('## '+l('Measurement record','Ölçüm kaydı'));
  out.push(table([l('Participant','Katılımcı'),l('Version','Sürüm'),l('Visible pages','Görünür sayfa')],ordered.map(r=>[label(r),sleep||r.name==='Flow'?'Chromium '+(d.version||d.versions.Flow).split('chromium-').pop():d.versions[r.name],r.visible])));
  out.push(d.start+' → '+d.end+' · '+d.machine.os+' '+d.machine.build+' · '+d.machine.cpu+' · '+(d.machine.physicalKiB/1048576).toFixed(1)+' GiB');
  out.push(l('The order rotated each round. Each fresh profile opened five loopback pages with 160 text cards and 16 canvas charts per page. After a six-second wait, live pages answered before and after sampling. Visibility is the range of document.visibilityState counts. The number of incomplete counter samples recorded separately and retried was '+excluded+'.',
    'Sıra her turda değişti. Her temiz profilde beş yerel sayfa açıldı. Her sayfada 160 metin kartı ve 16 canvas grafiği vardı. Altı saniye beklendikten sonra canlı sayfalar ölçümden önce ve sonra yanıt verdi. Görünürlük sütunu document.visibilityState yanıtlarındaki görünür sayfa sayısı aralığıdır. Ayrı kaydedilip tekrarlanan eksik sayaç örneği sayısı '+excluded+'.'));
  out.push(l('Flow DLL SHA-256','Flow DLL SHA-256')+'  \n'+String.fromCharCode(96)+Object.entries(d.hashes).find(([k])=>k.endsWith('softably_flow.dll'))[1]+String.fromCharCode(96));
  out.push('['+l('Raw JSON','Ham JSON')+'](../data/'+id+'/raw.json) · ['+l('Measurement script','Ölçüm betiği')+'](../'+(sleep?'scripts/ram-sleep.mjs':duel?'scripts/ram-compare.mjs':'data/windows-five/ram-compare.mjs')+') · ['+l('Verification and limitations','Doğrulama ve sınırlar')+'](../README'+l('','.tr')+'.md)');
  const file='reports/'+id+l('','.tr')+'.md',text=out.join('\n\n')+'\n';
  if(generate)write(file,text);else assert.equal(read(file,'utf8'),text,file);
 }
 console.log('OK',id,d.trials.length,'trials');
}
for(const name of ['baseline','optimized']){
 const d=json('data/legacy/bench-'+name+'.json');
 for(const t of d.stages){
  assert.equal(t.raw.length,t.processes);
  for(const k of ['private_bytes','working_set_bytes'])assert.equal(sum(t.raw,k),t['application_'+k]+t['chromium_'+k]);
 }
 console.log('OK',name,d.stages.length,'snapshots');
}
