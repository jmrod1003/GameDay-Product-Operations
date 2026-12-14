const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const paths={
 search:'<circle cx="10.5" cy="10.5" r="7.3"/><path d="m16 16 5.5 5.5"/>',
 charts:'<path d="M4 20V12m7 8V4m7 16V8" stroke-width="3"/>',
 time:'<path d="M4 8a9 9 0 1 1-.7 6M3 4v5h5M12 7v5l3.5 2"/>',
 play:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/>',
 wifi:'<path d="M2 8a16 16 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="20" r=".7" fill="currentColor"/>',
 menu:'<path d="M2 7h20M2 17h20"/>',close:'<path d="M4 4l16 16M4 20 20 4"/>',
 tv:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/>',
 web:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M2 8h20M6 5.5h.1M9 5.5h.1"/>',
 mobile:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
 download:'<path d="M12 3v12M7 10l5 5 5-5M3 16v5h18v-5"/>',code:'<path d="M7 6l-6 6 6 6M17 6l6 6-6 6M14 4l-4 16"/>'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>'
const brand='<a href="index.html" class="brand" aria-label="GameDay home"><img src="mark.svg" width="48" height="38" alt="">GameDay</a>'
const page=document.body.dataset.page
$('header').innerHTML='<div class="wrap nav">'+brand+'<nav id="navigation" aria-label="Main"><a href="index.html">Fan support</a><a href="help.html">Troubleshooting</a><a href="index.html#faq">FAQs</a></nav><a class="case" href="study.html">'+icon('charts')+'Case study</a><button class="menu" aria-controls="navigation" aria-label="Menu" aria-expanded="false">'+icon('menu')+'</button></div>'
$('footer').innerHTML='<div class="wrap foot">'+brand+'<p>Independent portfolio project by Jason Rodriguez.<br>Simulated streaming service. No NFL affiliation.<br><a class="credit" href="https://www.pexels.com/photo/selective-focus-close-up-photo-of-brown-wilson-pigskin-football-on-green-grass-2570139/">Adapted from a photo by Jean-Daniel Francoeur on Pexels</a></p><a href="study.html">Case study</a><a href="https://github.com/jmrod1003/GameDay-Product-Operations">GitHub</a></div>'
$$('[data-icon]').forEach(x=>x.innerHTML=icon(x.dataset.icon))
function navState(){
 $$('header a:not(.brand)').forEach(x=>x.removeAttribute('aria-current'))
 let n=page==='study'?$('.case'):$$('nav a')[page==='help'?1:location.hash==='#faq'?2:0]
 n.setAttribute('aria-current','page')
}
navState();window.addEventListener('hashchange',navState)
const menu=$('.menu')
function showMenu(show){menu.setAttribute('aria-expanded',String(show));menu.innerHTML=icon(show?'close':'menu');$('nav').classList.toggle('open',show)}
menu.onclick=e=>{e.stopPropagation();showMenu(menu.getAttribute('aria-expanded')==='false')}
document.addEventListener('click',e=>{if(!e.target.closest('.menu') && menu.getAttribute('aria-expanded')==='true')showMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){showMenu(false);menu.focus()}})


