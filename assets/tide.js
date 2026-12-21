(()=>{
 const canvas=document.getElementById('tide'),ctx=canvas.getContext('2d')
 if(!ctx)return
 const home=canvas.parentElement,{sin,cos}=Math
 let w,h,mobile,ink,t=0,prior=0,visible=true,id=0,px=0,py=0,dx=0,dy=0
 function resize(){
  w=canvas.clientWidth;h=canvas.clientHeight
  if(!w||!h)return
  mobile=w<=760
  const d=Math.min(devicePixelRatio||1,1.5)
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  ctx.setTransform(d,0,0,d,0,0)
  ink=ctx.createLinearGradient(0,0,w,0)
  ;['#39fced','#489bff','#906aff','#ff79dd','#78bfff'].forEach((c,i)=>ink.addColorStop(i/4,c))
  paint()
 }
 function glow(x,y,r,c){
  const gradient=ctx.createRadialGradient(x,y,0,x,y,r)
  gradient.addColorStop(0,c);gradient.addColorStop(1,'transparent')
  ctx.fillStyle=gradient;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 function paint(){
  if(!w||!h)return
  ctx.clearRect(0,0,w,h)
  ctx.globalCompositeOperation='lighter'
  ctx.globalAlpha=1
  glow(w*(.21+.13*sin(t*.34))+px*25,h*(mobile?.53:.87),w*.34,'#00789944')
  glow(w*(.76+.15*cos(t*.36)),h*(.33+.19*sin(t*.42))+py*23,Math.min(w*.46,h*.76),'#6114ad55')
  const step=mobile?17:24, drift=t*9,base=mobile?.083:.155
  function value(i){return h*base+Math.min(h*.045,34)*(sin(.26*i)+.52*cos(1.41*i)+.25*sin(2.51*i))}
  ctx.globalAlpha=mobile?.12:.21
  for(let i=Math.floor(drift/step);i<(w+drift)/step+1;i++){
   const x=i*step-drift,y=value(i),z=value(i+1)
   ctx.fillStyle=y>z?'#58e4e4':'#b680ff'
   ctx.fillRect(x,Math.min(y,z)-6,1,Math.abs(y-z)+12)
   ctx.fillRect(x-step*.18,Math.min(y,z),step*.36,Math.max(2,Math.abs(y-z)))
  }
  const rows=mobile?23:39,cols=Math.ceil(w/10)
  ctx.strokeStyle=ink
  for(let j=0;j<rows;j++){
   const depth=j/rows,p=1/(1.9-depth),phase=depth*3.9+t*.62
   ctx.beginPath()
   for(let i=0;i<=cols;i++){
    const u=i/cols,x=u*w,v=(u-.5)*8/p+px*.23
    const wave=sin(v*.75+phase)+.42*cos(v*1.43-phase*.67+py*.5)
    const y=h*((mobile?.83:.78)+.24*(p-.5))+Math.min(h*.125,w*.15)*wave*p
    ctx.lineTo(x,y)
   }
   ctx.globalAlpha=.1+.32*(1-depth)**2
   ctx.lineWidth=j%9===0?1.45:.78
   ctx.stroke()
  }
  for(let i=0;i<(mobile?38:86);i++){
   const z=.25+(i*47%83)/100
   const x=w*(i*.618%1)+16*sin(i+t*.43)+px*z*21
   const y=h*((i*.391+t*.015*z)%1)+py*z*17
   ctx.globalAlpha=(.26+.22*sin(i+t*1.6))*z
   ctx.fillStyle=ink;ctx.beginPath();ctx.arc(x,y,1.9*z,0,Math.PI*2);ctx.fill()
  }
 }
 function tick(now){
  id=0
  if(!visible||!play||document.hidden)return
  if(now-prior>=33){
   t+=Math.min(55,now-prior)/1000;prior=now
   px+=(dx-px)*.08;py+=(dy-py)*.08
   paint()
  }
  start()
 }
 function start(){if(play&&visible&&!id&&!document.hidden)id=requestAnimationFrame(tick)}
 home.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return
  const b=home.getBoundingClientRect()
  dx=(e.clientX-b.left)/b.width-.5;dy=(e.clientY-b.top)/h-.5
 })
 home.addEventListener('pointerleave',()=>{dx=dy=0})
 new ResizeObserver(resize).observe(home)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(home)
 new MutationObserver(start).observe(document.body,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',start)
 resize();start()
})()
