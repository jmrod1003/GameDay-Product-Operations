let mode='rate', rows=[]
const platform=$('#platform'), entry=$('#entry')
function stats(data){
 const misses=data.filter(r=>r[3]==='No'),n=misses.length
 return {all:data.length,n,timeout:misses.filter(r=>r[4]==='Timeout').length,playback:misses.filter(r=>r[4]==='Playback error').length,silent:misses.filter(r=>r[5]==='0').length}
}
const percent=(n,total)=>total?(100*n/total).toFixed(2)+'%':'—'
function compare(choices,i,scope,label){
 let data=choices.map(x=>[x,stats(scope.filter(r=>r[i]===x))])
 return '<div><h3>'+label+'</h3>'+data.map(([name,x])=>{
 const v=mode==='rate'?x.n/x.all:x.n
 return '<div class="bar"><div><span>'+name+'</span><b>'+(mode==='rate'?percent(x.n,x.all):x.n)+'</b></div><div class="track"><i style="width:'+100*v/(mode==='rate'?0.35:25)+'%"></i></div><small>'+x.n+' missed of '+x.all+' attempts</small></div>'
 }).join('')+'</div>'
}
function draw(){
 if(!rows.length)return
 const pl=rows.filter(x=>!platform.value||x[1]===platform.value),en=rows.filter(x=>!entry.value||x[2]===entry.value)
 const selected=stats(pl.filter(x=>!entry.value||x[2]===entry.value)),{all,n,timeout,playback,silent}=selected
 const title=mode==='rate'?'Miss rate':'Miss count'
 const kpis=[['Attempts',all],['On time',percent(all-n,all)],['Missed starts',n],['Miss rate',percent(n,all)]]
 const split=[['Timeouts',timeout],['Playback errors',playback],['No support contact',silent]]
 $('#results').innerHTML='<div class="kpis">'+kpis.map(([k,v])=>'<div><span>'+k+'</span><strong>'+v+'</strong></div>').join('')+'</div>'+
 '<div class="charthead"><h3>'+title+' comparison</h3><span>Scale 0 – '+(mode==='rate'?'35%':'25 misses')+'</span></div><div class="compares">'+
 compare(['Connected TV','Web','Mobile'],1,en,entry.value?'Platforms · '+entry.value:'Platforms · All entry points')+
 compare(['Home','Search','Schedule'],2,pl,platform.value?'Entry points · '+platform.value:'Entry points · All platforms')+'</div>'+
 '<h3>Inside the '+n+' missed starts</h3><table><thead><tr><th>Recorded outcome</th><th>Count</th><th>Of misses</th><th>Of attempts</th></tr></thead><tbody>'+split.map(([k,v])=>'<tr><th scope="row">'+k+'</th><td>'+v+'</td><td>'+percent(v,n)+'</td><td>'+percent(v,all)+'</td></tr>').join('')+'</tbody></table><p class="small">The two errors add up to all misses. A missing support contact can occur with either error.</p>'
}
function switchMode(m){mode=m;$$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===m)));draw()}
$$('[data-view]').forEach(b=>b.onclick=()=>switchMode(b.dataset.view))
platform.onchange=entry.onchange=draw
$('#reset').onclick=()=>{platform.value=entry.value='';switchMode('rate')}
fetch('attempts.csv').then(r=>{if(!r.ok)throw Error();return r.text()}).then(t=>{
 const data=t.trim().split(/\r?\n/).slice(1).map(row=>row.split(','))
 if(data.length!==480||stats(data).n!==56)throw Error()
 rows=data;draw()
}).catch(()=>{$('#results').innerHTML='<p>The dataset couldn’t load. <a href="study.html">Reload the study</a> or download the CSV below to open it in Excel.</p>'})
