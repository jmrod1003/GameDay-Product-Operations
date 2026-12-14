const symptoms={start:['Slow to start','time'],error:['Playback error','play'],buffer:['Buffering or freezing','wifi']}
const devices={tv:['Connected TV','tv'],web:['Web browser','web'],mobile:['Mobile','mobile']}
const tips={
start:[
 ['Reopen the game','Leave the loading screen. Check the scheduled kickoff time, then open the same event through Search instead of the original link.'],
 {tv:['Restart the TV app','Exit the app completely, then reopen it from the TV home screen. If the app still hangs, restart the TV or streaming device.'],web:['Reload the event page','Open the game in a fresh tab in an up-to-date browser. Close other copies of the player and press play once.'],mobile:['Restart the app','Close the app completely and open it again. Check the app store for an update before you retry.']},
 ['Check another stream','Try a different available video on the same device. If it also stalls, check your network connection. If only the game fails, report the event and the path you used.']],
error:[
 ['Check the event','Note any error code. Confirm the game is live and included in your streaming plan. Reopen the event from Home.'],
 {tv:['Check the TV setup','Try a video in the app on the TV itself. If you use an external streaming box, check its HDMI connection and restart the box.'],web:['Try another browser','Open the event directly in a current supported browser. If that works, check the original browser for updates or blocked playback permissions.'],mobile:['Try direct playback','Stop casting or screen sharing. Try playing on the phone or tablet itself, then check for an app update.']},
 ['Compare another device','Stop the first stream before trying the same game on a second device. If the message returns, include the exact code when you contact your provider.']],
buffer:[
 ['Reduce network load','Pause large downloads and other streams. Keep the game playing for a minute to see whether the pauses stop.'],
 {tv:['Check the TV connection','Use the TV’s network test if available. If you already have a wired connection available, compare it with Wi-Fi.'],web:['Free up the browser','Close unused video tabs and background downloads. Move closer to the router if you use Wi-Fi.'],mobile:['Check the signal','Use a stable Wi-Fi connection. If you try mobile data instead, remember that watching live video can use a large part of your data plan.']},
 ['Adjust playback quality','If the player supports it, try Auto or a lower quality setting. Note whether the pauses occur in other videos too.']]}
let params=new URLSearchParams(location.search)
let issue=Object.hasOwn(symptoms,params.get('issue'))?params.get('issue'):'start'
let device=Object.hasOwn(devices,params.get('device'))?params.get('device'):'tv'
function controls(id,list,selected){
 const group=$('#'+id)
 if(!group.children.length){
  for(const [k,[name,symbol]] of Object.entries(list)){
   const el=document.createElement('button');el.innerHTML=icon(symbol)+name;el.value=k
   el.onclick=()=>{if(el.getAttribute('aria-pressed')==='true')return
    if(id==='symptoms')issue=k;else device=k
    history.replaceState(null,'','help.html?issue='+issue+'&device='+device);render()}
   group.append(el)
  }
 }
 for(const el of group.children)el.setAttribute('aria-pressed',String(el.value===selected))
}
function update(){
 const tried=$$('#steps input:checked').map(x=>x.nextElementSibling.querySelector('strong').textContent)
 $('progress').value=tried.length;$('#count').textContent=tried.length+' of 3 steps tried'
 $('#message').textContent='Issue: '+symptoms[issue][0]+'\nDevice: '+devices[device][0]+'\nSteps tried: '+(tried.join(', ')||'None yet')+'\nPlease help me check this stream.'
 $('#notice').textContent='';$('#done').hidden=true
 toggleTicket(false)
}
function render(){
 controls('symptoms',symptoms,issue);controls('devices',devices,device)
 let steps=tips[issue];$('#guide').innerHTML='<div class="eyebrow"><i></i>'+devices[device][0]+'</div><h2 id="guide-name">'+symptoms[issue][0]+'</h2>'
 $('#steps').innerHTML=[steps[0],steps[1][device],steps[2]].map(([name,tip])=>'<label><input type="checkbox"><span><strong>'+name+'</strong>'+tip+'</span></label>').join('')
 update()
}
const deviceChecks={
 tv:'Record the TV model and app version. Use the same TV and network for both attempts.',
 web:'Record the browser and version. Use the same browser and network for both attempts.',
 mobile:'Record the app and operating system versions. Keep the phone or tablet on the same network for both attempts.'
}
const cases={
 start:{
  test:'Time the first picture from Home, then repeat from Search for the same live game.',
  question:'In this example, Home timed out. Did Search start within 10 seconds?',
  outcomes:[
   ['Yes, Search worked','App navigation','Open the game from Search for now.','Compare the event IDs and playback links behind Home and Search. If Home points to an old event, update the link and refresh the listing.','Retest Home, Search, and Schedule on the same device. Check that the correct game starts within 10 seconds on each path.'],
   ['No, both timed out','Playback engineering','Try another available device while support checks the stream.','Check for an active incident. Test another live event, then compare startup logs for both games. If the same game times out across devices, ask live operations to check its feed.','Repeat both paths after the change. Confirm the picture appears within 10 seconds and ask the viewer to retry.']
  ]
 },
 error:{
  test:'Check that the game is available on the viewer’s plan and in their region. Record the error code from Schedule, then open the same game from Home.',
  question:'Does Home play the same game?',
  outcomes:[
   ['Yes, Home works','Schedule operations','Use Home to watch the game while the listing is checked.','Match the Schedule listing to the live event ID. Correct a mismatched link if confirmed, then refresh the listing.','Open both listings and confirm the same live game plays without the error.'],
   ['No, same error','Playback engineering','Share the error code with the provider. Try a different supported device if one is available.','Check whether the error repeats on a second device. Compare the error code and time with player logs. If only one app version fails, reproduce it on that version.','Retest the affected version and a second device. Confirm that the error clears and that playback continues.']
  ]
 },
 buffer:{
  test:'Play the affected game, then a second live stream at the same quality for two minutes each.',
  question:'Does the second stream also pause?',
  outcomes:[
   ['No, only this game','Live video operations','Try a lower quality setting for this game while support checks the feed.','Compare delivery of both streams at the reported time. Look for missing video segments and check whether other viewers saw pauses at the same point.','Replay the affected segment where available. Watch the live stream at the original quality for two minutes and confirm the pauses have stopped.'],
   ['Yes, both pause','Device and network support','Pause other downloads and try a stable connection. Switch back to Auto quality if available.','Compare the same device on another connection. If the issue follows the device across networks, send the app version and test results to the player team.','Retest both streams at their original quality for two minutes each. Keep the case open if either still freezes.']
  ]
 }
}
function toggleTicket(open){
 const ticket=$('#ticket'),button=$('#preview')
 ticket.hidden=!open
 button.setAttribute('aria-expanded',String(open))
 button.textContent=open?'Close demo ticket':'Preview demo ticket'
 $('#disposition').replaceChildren()
 $('#test-results').replaceChildren()
 if(!open)return
 const example=cases[issue]
 $('#ticket-name').textContent=symptoms[issue][0]+' · '+devices[device][0]
 $('#ticket-steps').textContent=$('#message').textContent.split('\n')[2]
 $('#investigation').textContent=deviceChecks[device]+' '+example.test
 $('#test-question').textContent=example.question
 for(const [label,team,reply,work,verify] of example.outcomes){
  const choice=document.createElement('button')
  choice.textContent=label
  choice.setAttribute('aria-pressed','false')
  choice.onclick=()=>{
   for(const el of $$('#test-results button'))el.setAttribute('aria-pressed',String(el===choice))
   $('#disposition').innerHTML='<h4>Route to '+team+'</h4><p><strong>Tell the fan</strong><br>'+reply+'</p><p><strong>Investigate</strong><br>'+work+'</p><p><strong>Verify the fix</strong><br>'+verify+'</p>'
   $('#disposition').scrollIntoView({block:'nearest'})
  }
  $('#test-results').append(choice)
 }
 ticket.focus({preventScroll:true})
 $('#demo').scrollIntoView({block:'start'})
}
$('#preview').onclick=()=>toggleTicket($('#ticket').hidden)
$('#steps').onchange=update
$('#solved').onclick=()=>{toggleTicket(false);$('#done').hidden=false;$('#done').scrollIntoView({block:'nearest'})}
$('a[href="#report"]').onclick=()=>{$('#done').hidden=true}
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#message').textContent);$('#notice').textContent='Summary copied.'}catch{const r=document.createRange();r.selectNodeContents($('#message'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);$('#notice').textContent='Text selected. Use Copy on your device.'}}
render()
