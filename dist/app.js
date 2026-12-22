const still=matchMedia("(prefers-reduced-motion: reduce)").matches
const $=s=>document.querySelector(s), modal=$('dialog'),box=$('#content')
const images='vows jewels palace hands veil garden 6 7 8 9 reveal'.split(' ')
const desc=['Newlyweds sharing a quiet moment','Bridal portrait with gold jewellery','Couple beneath a painted palace arch','Newlyweds holding hands','Bride lifting an embroidered red veil','Couple laughing in a garden','Yellow petals falling at a haldi','Hands with henna during a ceremony','A floral mandap','A couple silhouetted under arches','A couple beneath floral decorations']
function photo(n){return '<img class="photo" src="'+images[n]+'.jpg" alt="'+desc[n]+'">'}

function openBox(html){box.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
let timer
modal.onclose=()=>clearInterval(timer)
$('#close').onclick=()=>modal.close()
const shoots=[
 ['Traditional wedding','Ceremony & vows',0,3],
 ['Bridal editorial','Veil & jewellery',1,4],
 ['Palace pre-wedding','Architectural portraits',2,9],
 ['Candid portraits','Garden session',5,0],
 ['Haldi celebration','Documentary photography',6,5],
 ['Mehendi details','Close-up photography',7,3],
 ['Wedding décor','Venue & styling',8,10]
]
const deck=$('#deck'), track=$('#gallery'), pauseDeck=$('#pauseDeck')
const total=shoots.length, wrap=i=>(i+total)%total
const number=i=>String(i+1).padStart(2,'0')
let selected=0,paused=still,visible=false,advanceTimer,drag=null,blockUntil=0
track.innerHTML=shoots.map(([title,kind,n],i)=>'<button type="button" class="print" aria-label="View '+title+'"><span class="mount">'+photo(n)+'</span><span class="label"><small>'+number(i)+' &nbsp; / &nbsp; '+kind+'</small><strong>'+title+'</strong></span></button>').join('')
const cards=Array.from(track.children)
function schedule(){
 clearTimeout(advanceTimer)
 if(visible&&!paused&&!document.hidden&&!modal.open&&!drag) advanceTimer=setTimeout(()=>shift(1),4200)
}
function arrange(){
 cards.forEach((card,i)=>{
  const d=wrap(i-selected+3)-3
  card.style.setProperty('--pos',d)
  card.style.setProperty('--away',Math.abs(d))
  card.style.zIndex=4-Math.abs(d)
  card.inert=Math.abs(d)>1
  card.tabIndex=d===0?0:-1
  card.classList.toggle('front',d===0)
  card.classList.toggle('out',Math.abs(d)===3)
 })
 $('#shootIndex').textContent=number(selected)+' / '+number(total-1)
 $('#slideName').textContent=shoots[selected][0]
 schedule()
}
function shift(dir){
 const focused=track.contains(document.activeElement)
 selected=wrap(selected+dir);arrange()
 if(focused)cards[selected].focus({preventScroll:true})
}
function setPause(value){
 paused=value
 pauseDeck.textContent=paused?'▶':'Ⅱ'
 pauseDeck.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
 schedule()
}
function story(i,j=0){
 clearTimeout(advanceTimer)
 const [title,kind,a,b]=shoots[i]
 openBox(photo(j?b:a)+'<h2>'+title+'</h2><small>'+kind+' · '+(j+1)+' / 2</small><div class="controls"><button id="more">Switch photo</button><button id="next">Next story →</button></div>')
 $('#more').onclick=()=>story(i,1-j)
 $('#next').onclick=()=>{shift(1);story(selected)}
}
cards.forEach((b,i)=>b.onclick=()=>{
 if(performance.now()<blockUntil)return
 selected=i;arrange();story(i)
})
modal.addEventListener('close',schedule)
$('#prevDeck').onclick=()=>shift(-1)
$('#nextDeck').onclick=()=>shift(1)
pauseDeck.onclick=()=>setPause(!paused)
deck.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}
})
track.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))setPause(true)})
track.ondragstart=()=>false
track.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 drag={x:e.clientX,id:e.pointerId};clearTimeout(advanceTimer)
}
track.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x
 if(Math.abs(dx)>7){
  track.setPointerCapture(e.pointerId);track.classList.add('dragging')
  track.style.setProperty('--dx',Math.max(-220,Math.min(220,dx))+'px')
 }
}
function finishDrag(e){
 if(!drag||e.pointerId!==drag.id)return
 const dx=e.clientX-drag.x
 drag=null;track.classList.remove('dragging');track.style.removeProperty('--dx')
 if(Math.abs(dx)>7)blockUntil=performance.now()+300
 if(e.type==='pointerup'&&Math.abs(dx)>40)shift(dx<0?1:-1)
 else schedule()
}
window.addEventListener('pointerup',finishDrag)
window.addEventListener('pointercancel',finishDrag)
document.addEventListener('visibilitychange',schedule)
setPause(still);arrange()
if('IntersectionObserver' in window){
 new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 if(visible&&!track.dataset.dealt){track.dataset.dealt="1";track.classList.add("shown");setTimeout(()=>track.classList.remove("shown"),1350)}
 schedule()
 },{threshold:.22}).observe(track)
}else{visible=true;schedule()}

$('#menu').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
document.querySelectorAll('.film').forEach(b=>b.onclick=()=>{
 let n=0
 openBox('<div class="show">'+photo(0)+'</div><div class="controls"><button id="pause">Pause</button><small>Wedding montage · <b>1 / 9</b></small><button id="advance">Next →</button></div>')
 const advance=()=>{n=(n+1)%9;$('.show').innerHTML=photo([0,8,1,4,6,7,3,2,5][n]);if(!still)$('.show').animate([{opacity:.3},{opacity:1}],650);$('b').textContent=n+1+' / 9'}
 timer=setInterval(advance,2900)
 $('#advance').onclick=advance
 $('#pause').onclick=e=>{if(timer){clearInterval(timer);timer=null}else timer=setInterval(advance,2900);e.target.textContent=timer?'Pause':'Play'}
})
let audio
$('#sound').onclick=async e=>{
 if(!audio){
 audio=new AudioContext()
 for(const f of [146.83,220,293.66,329.63,440]){
 const osc=audio.createOscillator(),amp=audio.createGain(),lfo=audio.createOscillator(),depth=audio.createGain()
 osc.frequency.value=f;amp.gain.value=.018;lfo.frequency.value=f/2400;depth.gain.value=.017;lfo.connect(depth).connect(amp.gain);osc.connect(amp).connect(audio.destination);osc.start();lfo.start()
 }
 await audio.resume()
 }else if(audio.state==='running')await audio.suspend();else await audio.resume()
 $('#sound').innerHTML='Sound '+(audio.state==='running'?'on':'off')+' <span>♩</span>'
}
const data={}
function step(i){
 const title=['Your names','The celebration','Review enquiry'][i]
 const fields=['<label>Couple’s names<input name="names" required maxlength="100" pattern=".*\\S.*"></label>','<label>Location<input name="place" required maxlength="130" pattern=".*\\S.*"></label><label>Wedding date<input name="date" required type="date"></label><label>Coverage<select name="service"><option>Wedding day</option><option>Pre-wedding</option><option>Celebrations</option></select></label>','<textarea aria-label="WhatsApp draft"></textarea><p>Your draft will open in Vedika Studio’s WhatsApp chat (+91 78930 09641). Tap Send in WhatsApp to submit your enquiry.</p>']
 openBox('<small>Enquire · '+(i+1)+' / 3</small><h2>'+title+'</h2><form>'+fields[i]+'<div class="controls">'+(i?'<button type="button" id="back">← Back</button>':'')+(i===2?'<a class="pill" target="_blank" rel="noopener" id="send">Open WhatsApp ↗</a>':'<button class="pill">Continue →</button>')+'</div></form><div class="studio-contact"><a href="tel:+917893009641">Call +91 78930 09641</a><a href="https://wa.me/917893009641" target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a></div>')
 const form=$('form')
 for(const input of form.elements)if(input.name&&data[input.name])input.value=data[input.name]
 const save=()=>Object.assign(data,Object.fromEntries(new FormData(form)))
 form.onsubmit=e=>{e.preventDefault();save();if(i<2)step(i+1)}
 if(i)$('#back').onclick=()=>{save();step(i-1)}
 if(i===2){
 const t=$('textarea')
 t.value='Hello Vedika! We are '+data.names+' and we are getting married in '+data.place+' on '+data.date+'. Are you available for '+data.service.toLowerCase()+' coverage?'
 t.oninput=()=>$('#send').href='https://wa.me/917893009641?text='+encodeURIComponent(t.value);t.oninput()
 }
}
document.querySelectorAll('.enquire').forEach(b=>b.onclick=()=>step(0))
let current=0
const panel=$('#rituals'),scene=$('#scene')
function ritual(direction){
 current=(current+direction+3)%3
 const prev=scene.lastElementChild
 scene.insertAdjacentHTML('beforeend',photo(6+current))
 if(prev && !still){
 const start=direction>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'
 scene.lastElementChild.animate([{clipPath:start},{clipPath:'inset(0 0 0 0)'}],{duration:820,easing:'cubic-bezier(.2,.7,.2,1)'}).finished.then(()=>prev.remove())
 }else prev?.remove()
 $('#count').textContent='0'+(current+1)+' / 03'
 $('.caption h2').innerHTML=['The <i>haldi</i>','Henna & <i>hands</i>','The <i>mandap</i>'][current]
 if(!still)$('.caption h2').animate([{transform:'translateY(20px)',opacity:0},{transform:'none',opacity:1}],600)
}
ritual(0)
document.querySelectorAll('.switches button').forEach((button,i)=>button.onclick=()=>ritual(i?1:-1))
let startX=0
panel.addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true})
panel.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>60)ritual(dx<0?1:-1)})
if(!still){
 const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('entered');observer.unobserve(target)}}),{threshold:.08})
 document.querySelectorAll('.pad h2, article, .album, #studio p').forEach(el=>{el.classList.add('reveal');observer.observe(el)})
 function moveScene(){const b=panel.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0)scene.style.transform='translateY('+((innerHeight-b.top)/(innerHeight+b.height)-.5)*20+'%)'}
 addEventListener('scroll',moveScene,{passive:true});moveScene()
}
