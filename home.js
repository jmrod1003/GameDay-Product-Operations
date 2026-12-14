const query=$('#query'),matches=$('#matches')
const issues=[
 ['start','Slow to start','timeout timeouts loading wait load loading timeout timed out time spinning spinner start slow open stuck wont connect kickoff wait game'],
 ['error','Playback error','playback black screen dark blank error code video unavailable cannot play crash'],
 ['buffer','Buffering or freezing','buffer buffering freezing freeze freezes pause lag lagging stops stalls choppy connection wifi internet blurry quality stutter']
]
function search(){
 const q=query.value.toLowerCase().replace(/['’]/g,'').trim()
 const device=/\b(tv|television|roku|firestick|connected)\b/.test(q)?'tv':/\b(web|browser|pc|laptop|chrome|safari|computer)\b/.test(q)?'web':/\b(phone|mobile|ipad|android|tablet|iphone)\b/.test(q)?'mobile':''
 const words=q.split(/[^a-z0-9]+/).filter(x=>x.length>1&&!['my','it','the','is','on','to','in','with','and','can','how','do','an','of','for','stream','me'].includes(x))
 let ranked=issues.map(([id,name,tags])=>[id,name,words.filter(w=>tags.split(' ').some(t=>t.startsWith(w))).length]).sort((a,b)=>b[2]-a[2])
 if(ranked[0][2])ranked=ranked.filter(x=>x[2])
 const help=/support|contact|report|ticket/.test(q)
 const nohit=!device&&words.length&&!ranked[0][2]&&!help
 const suffix=device?'&device='+device:''
 matches.innerHTML='<strong>'+(nohit?'No exact match. Try these guides.':device?({tv:'Connected TV',mobile:'Mobile',web:'Web'})[device]+' guides':'Suggested guides')+'</strong>'+
 (help?'<a href="help.html?issue='+ranked[0][0]+suffix+'#report">Prepare a support report</a>':'')+
 ranked.map(([id,name])=>'<a href="help.html?issue='+id+suffix+'">'+name+'</a>').join('')+'<a href="#faq">Frequently asked questions</a>'
 matches.hidden=false
}
query.oninput=()=>{if(query.value.trim())search();else matches.hidden=true}
$('.finder form').onsubmit=e=>{e.preventDefault();search();matches.querySelector('a').focus()}
$('.finder').onkeydown=e=>{if(e.key==='Escape'){matches.hidden=true;query.focus()}if(e.key==='ArrowDown'&&e.target===query){e.preventDefault();search();matches.querySelector('a').focus()}}
document.addEventListener('click',e=>{if(!$('.finder').contains(e.target)||e.target.closest('#matches a'))matches.hidden=true})
document.addEventListener('focusin',e=>{if(!$('.finder').contains(e.target))matches.hidden=true})

