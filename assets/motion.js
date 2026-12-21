const stage=document.querySelector('.stage'),[back,front]=[...stage.querySelectorAll('canvas')].map(c=>c.getContext('2d')),btn=document.querySelector('figure button'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let angle=0,tilt=0,play=!reduce,drag,last=0
const {sin,cos,PI}=Math
function draw(){
 for(let g of [front,back])g.clearRect(0,0,1080,1080)
 for(let k=0;k<2;k++){
 const axis=(k?.47:-.4)+tilt+.05*sin(angle),r=k?490:516
 function point(t){
 let u=r*cos(t),v=r*.51*sin(t)+140,z=sin(t)
 return [540+u*cos(axis)-v*sin(axis),540+u*sin(axis)+v*cos(axis),z]
 }
 for(let half=0;half<2;half++){
 let g=half?back:front
 g.beginPath()
 for(let j=0;j<=160;j++){let [x,y]=point(PI*(half+j/160));g.lineTo(x,y)}
 g.strokeStyle=k?'#af8bff':'#5af9ff';g.lineWidth=k?1.8:4;g.stroke()
 }
 for(let n=0;n<3;n++){
 let [x,y,z]=point(angle*(k?-.8:1)+n*2*PI/3+(k?.35:0)),g=z>0?front:back
 let size=(n===0?31:n===1?16:8)*(1+.2*z)
 let grad=g.createRadialGradient(x-size*.38,y-size*.45,1,x,y,size)
 let colors=k?['#fff','#ebbaff','#a35afd','#4d0db5','#f191ff']:['#ffffff','#b4ffff','#5af9ff','#0065cf','#66eaff']
 colors.forEach((v,i)=>grad.addColorStop([0,.2,.56,.88,1][i],v))
 g.fillStyle=grad;g.beginPath();g.arc(x,y,size,0,2*PI);g.fill()
 }
 }
}
function frame(t){if(play&&!drag&&stage.getBoundingClientRect().bottom>0&&t-last>25){angle+=Math.min(t-last,55)*.00052;last=t;draw()}requestAnimationFrame(frame)}
stage.onpointerdown=e=>{drag=e;stage.setPointerCapture(e.pointerId)}
stage.onpointermove=e=>{if(drag){angle+=(e.clientX-drag.clientX)*.015;tilt+=(e.clientY-drag.clientY)*.005;drag=e;draw()}}
stage.onlostpointercapture=()=>drag=null
function label(){document.body.classList.toggle('paused',!play);btn.textContent=play?'Pause Ⅱ':'Play ▷'}
btn.onclick=()=>{play=!play;label()}
label();draw();requestAnimationFrame(frame)
const deck=document.querySelector('.deck'),[prev,next]=document.querySelectorAll('.controls button')
const photos=Array.from(deck.children),count=photos.length,half=Math.floor(count/2)
const album=deck.closest('.album'),strip=album.querySelector('.strip')
const tones=['#ff7997','#ffb154','#ff8cbe','#8acaff','#c3f37e','#77efff','#b298ff','#6affde']
let index=0
const thumbs=photos.map((photo,i)=>{
 photo.draggable=false
 const button=document.createElement('button')
 button.setAttribute('aria-label','Show photo '+(i+1))
 const image=photo.cloneNode(); image.alt=''
 button.append(image);strip.append(button)
 button.onclick=()=>show(i-index)
 return button
})
function show(delta){
 index=(index+delta+count)%count
 album.style.setProperty('--glow',tones[index%tones.length])
 photos.forEach((el,i)=>{
 const pos=(i-index+count+half)%count-half
 el.dataset.pos=Math.max(-2,Math.min(2,pos))
 el.setAttribute('aria-hidden',String(i!==index))
 thumbs[i].setAttribute('aria-pressed',String(i===index))
 })
 document.querySelectorAll('.controls small').forEach(el=>el.textContent=String(index+1).padStart(2,'0')+' / '+String(count).padStart(2,'0'))

}
document.querySelectorAll('.controls').forEach(row=>{
 row.firstElementChild.onclick=()=>show(-1)
 row.lastElementChild.onclick=()=>show(1)
})
let origin
deck.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 swiped=false;origin=e.clientX
 deck.setPointerCapture(e.pointerId)
}
let swiped=false
deck.onpointercancel=()=>{origin=undefined;swiped=false}
deck.onpointerup=e=>{
 if(origin===undefined||!e.isPrimary)return
 const dx=e.clientX-origin
 origin=undefined
 swiped=Math.abs(dx)>25
 if(swiped)show(dx<0?1:-1)
}
deck.onclick=e=>{
 if(swiped&&e.detail){swiped=false;return}
 const r=deck.getBoundingClientRect()
 show(e.detail&&e.clientX<r.left+r.width*.23?-1:1)
}
deck.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show(1)}}
album.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(e.key==='ArrowRight'?1:-1)}
})
if(!reduce){
 deck.onpointermove=e=>{
 if(e.pointerType!=='mouse')return
 const r=deck.getBoundingClientRect()
 deck.style.setProperty('--x',((.5-(e.clientY-r.top)/r.height)*10)+'deg')
 deck.style.setProperty('--y',(((e.clientX-r.left)/r.width-.5)*14)+'deg')
 }
 deck.onpointerleave=()=>{deck.style.removeProperty('--x');deck.style.removeProperty('--y')}
 const pen=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('write',entry.isIntersecting)))
 document.querySelectorAll('.signature').forEach(el=>pen.observe(el))
}
show(0)
