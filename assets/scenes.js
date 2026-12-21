(()=>{
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const grid='<path stroke-width=".7" opacity=".35" d="'+repeat(17,i=>'M'+i*26+' 0v190')+repeat(8,i=>'M0 '+i*26+'h440')+'"/>'
const belt=content=>'<g class="belt">'+content+'<g transform="translate(440 0)">'+content+'</g></g>'
const candles=belt(repeat(22,i=>{
 const a=100+32*Math.sin(i*Math.PI/11)+17*Math.cos(i*Math.PI/5.5),b=13+18*Math.abs(Math.sin(i*3.7))
 return '<g transform="translate('+i*20+' '+a+')" color="'+(i%3===1?'#ff719e':'#4affca')+'"><path d="M6 -16v'+(b+28)+'"/><rect width="12" height="'+b+'" rx="2" fill="currentColor"/></g>'
}))
const campaign=repeat(2,i=>'<g transform="translate('+(i?346:82)+' '+(i?87:123)+')">'+repeat(3,k=>'<circle r="19" class="ping" style="--d:-'+k+'s"/>')+'<circle r="20"/><circle r="9"/><path fill="currentColor" d="M4 3l9 34 5-13 13 13 5-5-13-13 13-4Z"/></g>')
const products=[
'M-24 8V-5a24 24 0 0 1 48 0V8M-24 0h10v23h-6q-5 0-5-5ZM24 0H14v23h6q5 0 5-5Z',
'M-11-16v-14h22v14M-11 16v14h22V16M-17-16h34v32h-34ZM0-10V1l8 5',
'M-21-11h42l4 34h-50ZM-11-6v-10a11 11 0 0 1 22 0v10',
'M-29 8l5-22 13 6 5-6 12 13 22 9v9h-57ZM-29 11h57M-4-4l6-5M2 1l6-5']
const shop=belt(products.map((path,i)=>'<g transform="translate('+(55+110*i)+' '+(i%2?83:125)+') rotate(-9)"><rect x="-42" y="-42" width="84" height="84" rx="15" fill="#251c35"/><path stroke-width="3" d="'+path+'"/></g>').join(''))
const content=belt(repeat(4,i=>'<g transform="translate('+(110*i)+' 65)"><rect width="110" height="90"/>'+repeat(6,j=>'<path stroke-width="6" d="M'+(8+j*18)+' 8h8m-8 74h8"/>')+(i%2?'<path d="M29 31h15l6-7h13l6 7h12v35H29Z"/><circle cx="55" cy="48" r="12"/>':'<path fill="currentColor" d="M44 26l30 19-30 19Z"/>')+'</g>'))
const wealth=repeat(9,i=>'<g transform="translate('+(20+i*50)+' 165)"><g class="grow" style="--d:-'+i*.27+'s">'+repeat(i+2,j=>'<ellipse cy="-'+j*9+'" rx="18" ry="6" fill="#123255"/>')+'</g></g>')+'<path class="trace" pathLength="1" stroke-width="4" d="M0 128L55 99 99 108 166 80 221 91 278 66 325 74 403 24M380 24H403V47"/>'
const apps=repeat(2,i=>'<g transform="translate('+(i?300:8)+' '+(i?36:68)+')"><g class="window" style="--d:-'+i*2+'s"><rect width="125" height="92" rx="10" fill="#161d31"/><path d="M0 20h125M10 10h4m5 0h4m5 0h4M14 35h30v40H14ZM58 36h48M58 48h33M58 62h50M58 73h24"/></g></g>')
const data=repeat(12,i=>'<g transform="translate('+(9+36*i)+' 165)"><rect class="grow" y="-'+[42,62,48,80,29,61,89,66,96,76,115,92][i]+'" width="20" height="'+[42,62,48,80,29,61,89,66,96,76,115,92][i]+'" rx="4" fill="currentColor" opacity=".6" style="--d:-'+i*.4+'s"/></g>')+'<path class="trace" pathLength="1" stroke-width="3" d="M0 110L58 86 94 98 132 60 168 96 220 68 277 85 326 41 360 58 410 21 440 27"/>'
const scenes=[grid+candles,campaign,shop,content,wealth,apps,grid+data]
const watcher=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.classList.toggle('visible',isIntersecting)),{threshold:.12})
document.querySelectorAll('.cards article').forEach((card,i)=>{
 card.querySelector('.model').insertAdjacentHTML('beforebegin','<svg class="scene" viewBox="0 0 440 190" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2" aria-hidden="true">'+scenes[i]+'</svg>')
 watcher.observe(card)
})
})()
