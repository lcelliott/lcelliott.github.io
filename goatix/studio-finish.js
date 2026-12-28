/* Studio inlays – compact vector finishes and alpha Cycles badges.
   Coordinates are the compositor's 640-unit design space. Exported SVG is self-contained. */
'use strict'
const finish140=(()=>{
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const path=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`
 const line=(d,c,w=1.5,o=1,more='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}" ${more}/>`
 const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`
 const ring=(x,y,r,c,w=2,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`
 const at=(x,y,art,s=1,t=0)=>`<g transform="translate(${x} ${y}) rotate(${t}) scale(${s})">${art}</g>`
 const dance=(key,art,offset=0)=>`<g class="f140 ${key}140" style="--lag140:${offset}s">${art}</g>`
 const gem=(name,size)=>`<image data-inlay="${name}" x="${-size/2}" y="${-size/2}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet" href="${gxHardware[name]}"/>`
 const star=(x,y,r,c,i=0)=>at(x,y,dance('nova',path('M0 -22C2 -4 4 -2 17 0C4 2 2 4 0 22C-2 4 -4 2 -17 0C-4 -2 -2 -4 0 -22Z',c),i),r/22)
 const blossom=(p,dark=false)=>{
   const cut='M0 2C-24 -7 -20 -40 -6 -39C-2 -39 -1 -34 0 -32C3 -41 15 -42 16 -28Q20 -7 0 2Z'
   return dance('bloom',seq(5,i=>at(0,0,path(cut,dark?'#ab62aa':'#fff8fe')+at(0,-1,path(cut,p,.83)+line('M0 -3Q-6 -16 -2 -24',dark?'#ffc4ed':'#fff',2,.76),.83)+path('M0 -6Q10 -15 11 -25C13 -21 14 -13 0 -6',dark?'#fff6db':'#8f2e86',.4),1,i*72+11))+
    dot(0,0,12,'#fff5e3')+dot(0,0,8,'#ed9783')+seq(5,i=>at(0,0,dot(0,-5,2,'#ffe57d'),1,72*i))+dot(-1,0,3,'#fff9b3'))
 }
 function spray(p,q){
   const twig=line('M-29 55Q-8 -3 61 -20','#5d9071',3)+path('M-16 26Q-44 -3 -26 -32Q3 -5 -16 26M18 -1Q24 -32 54 -35Q50 -8 18 -1','#70ae85')+line('M-22 -17L-16 23M25 -8L47 -30','#d8f6c9',2)
   return twig+at(23,7,blossom(q),.52,-12)+at(-8,-6,blossom(p),.75,4)+dot(36,-19,4,'#ffdc81')
 }
 const ornaments=(v)=>v===2?dance('cloud',gem('cloud',106)):dance('jewel',gem('glaze',92))
 function arcShape(w,h,rad){
  const r=Math.min(rad,h*.49,w*.485)
  return `M${r} 0H${w-r}Q${w} 0 ${w} ${r}V${h-r}Q${w} ${h} ${w-r} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`
 }
 // Scallop sizes vary on both axes so a thin ranking row and a tall alert use the same puff rhythm.
 function pillow(w,h){
  const k=Math.min(31,h*.43),n=Math.max(1,Math.round((w-2*k)/78)),d=(w-2*k)/n
  return `M${k} 7`+seq(n,i=>`q${d/2} ${-10-3*(i%2)} ${d} 0`)+`Q${w} 1 ${w-4} ${k}Q${w+3} ${h/2} ${w-4} ${h-k}Q${w} ${h-1} ${w-k} ${h-7}`+seq(n,i=>`q${-d/2} ${11+2*(i%2)} ${-d} 0`)+`Q0 ${h-1} 4 ${h-k}Q-3 ${h/2} 4 ${k}Q0 1 ${k} 7Z`
 }
 const blend=(id,colors,dir='v')=>`<linearGradient id="${id}" x2="${dir==='v'?0:1}" y2="${dir==='h'?0:1}">${colors.map(([c,o=1],i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}" stop-opacity="${o}"/>`).join('')}</linearGradient>`
 function skin(which,w,h,id,edge,texture,quiet,p,s,a,ink){
  const r=which==='glass'?40:which==='alloy'?10:which==='night'?22:which==='garden'?34:26,mid=h/2
  const shape=edge.shape!=='Theme'?edges.path(edge,w,h):which==='cloud'?pillow(w,h):arcShape(w-2,h-2,r)
  let defs=`<clipPath id="${id}rim140"><path d="${shape}"/></clipPath>`,v='',above='',rim=''
  const g=(n,cols,dir)=>{defs+=blend(id+n,cols,dir);return 'url(#'+id+n+')'}
  const rimPath=(c,z=2,o=1)=>{rim=line(shape,c,z,o)}
  const white='#ffffff',shade='#11182b',m=w/2
  if(which==='garden'){
    const tone=g('air',[[white,.76],[s,.06],[p,.09]],'d')
    v=path(shape,s,.985)+path(shape,tone)+line(shape,p,15,.19)+line(shape,white,9,.9)+line(shape,p,6,.5)
    v+=line(`M10 ${h-14}Q100 ${h-91} 159 ${h+15}M${w-123} 4Q${w-80} 29 ${w-10} 0`,p,2,.32)
    v+=at(6,h-10,spray(p,a),.53,-25)+at(w-10,11,spray(p,a),quiet?.48:.66,139)
    v+=at(w-58,-2,blossom(a),.32,-25)+at(41,h,blossom(p),.25,12)
    rimPath(p,1.5,.66)
  }else if(which==='cloud'){
    const blush=g('blush',[[white,1],[s,.2],[s,0],[a,.48],[p,.3]],'v')
    const cord=g('cord',[[p,.65],[a],[p,.72]],'d')
    v=path(shape,s,.995)+path(shape,blush)+line(shape,white,24,.66)+line(shape,cord,14,.49)+line(shape,'#ffebed',6,.93)
    v+=seq(4,j=>dot((j<2?0:w)+(j%2?19:-5),j%2?0:h,j%2?20:37,white,.42))
    above=at(w-23,h*.27,dance('puff',dot(0,0,8,white,.8)+dot(-12,-9,4,p,.68)+dot(9,13,3,p,.5),-.6),quiet?.45:.8)
    rimPath(p,1.8,.87)
  }else if(which==='glaze'){
    const gold=g('gold',[[a],[white],['#ffbd50'],['#ffffc6'],[a]],'d')
    const syrup=g('syrup',[[p,.54],[s,.06],[s,.02],[p,.21]],'d')
    v=path(shape,s,.98)+path(shape,syrup)+line(shape,p,14,.5)+line(shape,gold,6,.83)
    const track=`M-22 ${h*.82}Q-1 ${-h*.44} 236 0M${w-177} ${h+7}Q${w+4} ${h+10} ${w+4} ${mid*.7}`
    v+=line(track,gold,2,.64)+path(`M0 0H${w}V6Q${m} ${h*.24} 0 9Z`,white,.065)
    v+=seq(11,i=>dot((i+1)*w/12,i%2?h-8-(i%3):7+i%5,(i%3===1)?2:1.25,'#ffeaaf',.53))
    above=star(w-21,h*.27,quiet?7:14,'#ffe6b5',-.4)+star(19,h-16,quiet?6:11,white,-1.8)
    if(!quiet)above+=star(w-39,h*.3+11,6,p,-2.2)
    rimPath('#5b2559',2.1)
  }else if(which==='alloy'){
    const satin=g('satin',[[white,.92],[s,.18],[s,.03],['#304858',.12],[white,.94],['#4b5c73',.22]])
    const silver=g('silver',[[ink,.34],[white],[ink,.49],[white]],'h')
    v=path(shape,s)+path(shape,satin)+line(shape,silver,4,.72)
    const latch=`M10 ${mid*.48}V${h-mid*.48}`
    v+=line(latch,white,7,.95)+line(latch,ink,4,.88)+dance('strobe',line(latch,p,3))
    // Debossed scale at the lower right. No moving texture under text.
    v+=seq(9,i=>line(`M${w-24-i*7} ${h-5}v-${i%4===0?6:3}`,ink,1.7,.47))
    v+=line(`M38 3H${w-19}`,white,2,.84)
    rimPath('#162538',1.7,.69)
  }else if(which==='glass'){
    const frost=g('frost',[[white,.16],[s,.08],[s,.14],[p,.12]],'d')
    const shine=g('shine',[[white,.97],[a,.78],[white,.15],[white,.37],[p,.56]],'d')
    const edgeLight=g('halo',[[white,.6],[white,.18],[white,.025],[p,.07],[white,.26]])
    v=path(shape,s,.91)+path(shape,frost)+line(shape,edgeLight,8,.52)
    const arc=`M${r-4} 3H${w-r+2}Q${w-3} 4 ${w-4} ${h*.39}`
    v+=line(arc,white,1.3,.4)+dance('vapor',dot(0,mid,mid*1.8,p,.11)+dot(w,h,h*.91,a,.07))
    if(!quiet)v+=line(`M${w-137} ${h-6}h71`,white,1.5,.29)
    rimPath(shine,2.2)
  }else if(which==='night'){
    const dusk=g('dusk',[[p,.2],[s,.025],[s,.03],[a,.125]],'h')
    const inked=g('inked',[[a],[p],[ink,.3],[p],[a]],'d')
    v=path(shape,s,.97)+path(shape,dusk)
    const horizon=`M0 ${h+7}Q${m*.75} ${h-12} ${w+9} ${h+2}`
    v+=line(horizon,inked,10,.26)+line(horizon,inked,4,.7)+line(`M15 2H${w*.36}`,p,3,.76)
    const moon=path('M-3 -10A10 10 0 1 0 9 5A10 10 0 0 1 -3 -10',a)
    above=at(w-18,14,dance('moon',moon),quiet?.52:.73,-8)+star(w-15,10,quiet?2:4,white,-.7)
    rimPath(inked,2.6,.94)
  }
  return '<defs>'+defs+'</defs><g clip-path="url(#'+id+'rim140)">'+v+texture+'</g>'+above+(edge.border!=='Off'?edges.rim(edge,shape):rim)
 }


 function pet(f,d,mode,a,b,head,r,clear,rail){
  const key=({Orbit:'standard',Luna:'coach',Spark:'edit',Muse:'artist'})[f.finish]||'standard'
  const jet=mode==='Jet pack',dock=!jet&&mode==='Charging dock'
  const color=({standard:'#35eafd',coach:'#15ffe1',edit:'#ff83c1',artist:'#ffe28e'})[key]
  const label=head==='Pip'||head==='Studio pet'?'GIX':head
  const el=(x,y,rx,ry,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`
  const shadows=el(320,369,132,17,'#030612',.38)+dance('reflect',el(320,365,105,11,color,.39))
  const orbit=dance('drone',seq(2,i=>at(i?263:377,320,path('M-19 -49Q-3 70 13 2L14 -42Z',color,.45)+path('M-5 -39V10L5 -36Z','#fff',.86),1,i?9:-9)))
  const dockBase=el(320,371,144,26,'#0a0f21')+el(320,362,144,26,'#ecf1ff')+el(320,361,130,21,'#222842')+el(320,360,110,18,color,.8)
  const nameTag=dock?path('M173 359H467L445 388H195Z','#111628')+rail(204,366,232,14,r,10):rail(156,464,328,15,r,10)
  const size=jet?333:dock?344:371
  const sparkles=star(482,189,15,color,-.6)+star(166,105,10,'#fff9e7',-1.8)+star(150,291,11,b,-2.1)
  const tick=d?.success?seq(7,i=>at(320,181,star(0,-178,10+i%3*3,i%2?color:'#ffe98c',-i*.45),1,-81+i*27)):''
  const loc=at(320,jet?172:dock?190:183,dance('companion',gem(key,size)))
  return shadows+(jet?orbit:dock?dockBase:'')+sparkles+tick+loc+clear(320,dock?450:441,label,49,465)+nameTag
 }
 const styleKeys=['','cute','minimal','gamer','other','','world']
 const look=c=>String(c.pack||0)+'-'+(Number(c[styleKeys[c.pack]])||0)
 const liveLooks=[[1,1],[1,2],[1,3],[1,4],[2,1],[2,2],[2,3],[2,5],[3,1],[3,2],[3,3],[3,4],[4,1],[4,2],[4,3],[4,4],[6,0],[6,1],[6,2],[6,3],[6,4]]
 // Demo picks span the same active looks as the editor without changing a scene.
 function sample(t,offset){
  const pick=Number.isSafeInteger(offset)&&liveLooks[offset]?offset:0
  const [i,v]=liveLooks[pick<16?((pick%4)*4+(pick>>2)):pick]
  const c=dress(initialWidget(t,true),i,true)
  c[styleKeys[i]]=v
  c.vertical=true;c.size=streamSize(t);c.position=atlas60.frame(t.id)?'Centre':'Camera seam'
  return c
 }
 function next(c,direction){
  const list=liveLooks,idx=list.findIndex(([i,v])=>i===c.pack&&v===c[styleKeys[i]])
  let dest=idx+direction
  if(idx<0){
   const k=familyKey(c.pack)
   const start=list.findIndex(([i])=>i===k)
   dest=direction>0?Math.max(start,0):Math.max(start,0)-1
  }
  const [i,v]=list[(dest+list.length)%list.length]
  return {i,key:styleKeys[i],v}
 }
 function title(c){
  const i=c.pack,s=i===5?5:c[styleKeys[i]]||0
  const book=[[],confection,minimalNames,gamerNames,otherNames,otherNames,gxWorld.names]
  return book[i]?.[s]||'Original'
 }
 function controls(c,scene=false){
  const tag=scene?'layer':'overlay'
  const btn=(n,label)=>`<button type="button" data-cycle140="${n}" aria-label="${label} ${tag} style" title="${label} · ${esc(title((({i,key,v})=>({pack:i,[key]:v}))(next(c,n))))}" onclick="finish140.change(${n},${scene})"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="${n<0?'M14.5 6l-6 6 6 6':'M9.5 6l6 6-6 6'}"/></svg></button>`
  return `<div class="stepLook140" data-scene="${+scene}" role="group" aria-label="Cycle just this ${tag}"><small>${scene?'Selected layer':'Overlay style'}</small>${btn(-1,'Previous')}<b aria-live="polite">${esc(title(c))}</b>${btn(1,'Next')}</div>`
 }
 function change(n,scene){
  if(n!==1&&n!==-1)return
  const q=`.stepLook140[data-scene="${+scene}"] [data-cycle140="${n}"]`
  const top=document.querySelector(q)?.getBoundingClientRect().top
  if(scene)mixer.cycle140(n)
  else{
   if(!widgetConfig)return
   const c=widgetConfig,{i,key,v}=next(c,n)
   const changed=dress(c,i)
   if(c.keepFont)changed.font=c.font
   if(c.manualHighlight)changed.color=c.color
   if(c.manualInk)changed.ink=c.ink
   changed[key]=v;widgetConfig=changed;widgetDirty=true
   drawEditor();gxSync()
  }
  const dest=document.querySelector(q)
  if(dest){
   dest.focus({preventScroll:true})
   const delta=dest.getBoundingClientRect().top-top
   if(Number.isFinite(delta)&&Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'})
  }
 }
 // Type specific light signatures sit on the trim. No beam travels across text.
 function ambient(c,t,d,h,a){
  const pi=mx.props(c)
  if(!c.pack||pi.idle==='Off'||pi.intensity==='Off'||c.motion==='None'||t.id==='pet')return ''
  const kind=t.kind,code=look(c)
  if(['prize','jar','wall','hearts','burst','wheel'].includes(kind)||t.id==='giftAlert')return mx.ambient(c,t,d,h,a)
  const ratio=Math.min(1,Math.max(0,(Number(d.value)||0)/Math.max(1,d.target||1)))
  const b=c.branded?c.ink:code==='1-4'?'#ffc657':code==='4-3'?'#8cfff6':code==='1-2'?'#fff0d6':a
  const rank=kind==='rank'||kind==='league'||kind==='chart'
  const goal=kind==='goal'||kind==='challenge'
  const pixel=code==='1-3'||code==='2-1'||code==='4-1'||c.pack===5
  const sharp=c.pack===3||code==='4-4'
  const blink=(x,y,j=0)=>at(x,y,dance(pixel?'bit':sharp?'lock':code==='1-2'?'puff':'strobe',
    pixel?path('M-3 3v-6h6v6Z',a):sharp?path('M-7 3L-3 -3H6L2 3Z',a):dot(0,0,3.6,b),-j*.36))
  // The cue sits at the measured end of a bar or in a clear gutter.
  // Its silhouette and rhythm belong to this finish, never to the value itself.
  function accent(){
   switch(code){
    case '1-0':return at(0,0,blossom(a),.22)
    case '1-1':return dance('bit',line('M-7 1H0M3 1V-5H9V1Z',b,2))
    case '1-2':return dance('puff',path('M-7 3C-12 3 -11 -3 -6 -3Q-2 -11 3 -4Q11 -6 9 2Q6 4 -7 3',b)+line('M-8 2Q-2 5 8 2',a,1.8))
    case '1-3':return dance('bit',path('M-9 -4h3v-3h4v3h4v-3h4v3h3v6h-3v3H3v3H-3V5h-3V2h-3Z',a)+path('M-6 -3h3v2h-3Z','#fff'))
    case '1-4':return star(0,0,10,b)
    case '2-1':return dance('caret',path('M-6 1H6V4H-6Z',b))
    case '2-2':return dance('lock',line('M-10 -4v8M10 -4v8M-6 0H6',b,2)+dot(0,0,3.4,a))
    case '2-3':return blink(-5,0)+blink(5,0,2)
    case '2-5':return ring(0,0,8,b,.9,.56)+dance('vapor',dot(0,0,4.5,a)+dot(-1,-1,1.8,'#fff'))
    case '3-1':return dance('jewel',path('M-9 0L0 -7L9 0L0 7Z',a)+line('M-5 0L0 -4L5 0','#fff5d2',1.45))
    case '3-2':return seq(3,i=>at(7*i-7,0,dance('charge',path('M-5 4L0 -4H5L0 4Z',a),-.2*i)))
    case '3-3':return dance('lock',path('M-12 -3L4 -2L12 -6L3 4Z',a)+line('M-8 -3H3L10 -5','#f8faff',1.4))
    case '3-4':return dance('bit',line('M-13 3H-6L-1 -2H9',b,2)+dot(10,-2,3,a))
    case '4-1':return dance('bit',path('M-2 -7h4v5h5v4H2v5h-4V2h-5v-4h5Z',a)+dot(0,0,2,'#fff'))
    case '4-2':return dance('wave',line('M-13 2Q-7 -5 0 0T13 -2',a,3))
    case '4-3':return dance('reflect',line('M-10 2v-6h5M10 -2v6H5',b,1.7))+dot(0,0,2.5,a)
    case '4-4':return dance('lock',path('M-16 4L6 -4H15L-4 4Z',a))
    default:return blink(0,0)
   }
  }
  const packLight=accent()
  let v=''
  if(kind==='roll'&&h>300){
   // Reflected light beside the die. The number and faces never tumble on idle.
   v=star(158,146,13,b,-1.4)+star(458,60,10,a,-.4)+star(483,190,8,b,-.9)
  }else if(t.id==='compass'&&h>245){
   const position=at(320,96,dance('bearing',path('M-6 -80L0 -86L6 -80L0 -77Z',a)+line('M-8 80Q0 82 8 80',b,3)))
   v=position+at(157,99,packLight)+at(483,99,packLight)
  }else if(kind==='keys'){
   // An idle rim reflection avoids illuminating or depressing a key.
   const y=h>210?72:h-10
   v=seq(2,j=>at(j?592:48,y,dance('vapor',line('M-16 0H16',a,3)+dot(0,0,3.8,b),-j*.84)))
  }else if(kind==='arena'||kind==='survivor'){
   v=seq(2,i=>at(i?592:48,h-11,packLight))
  }else if(t.id==='disc'&&h>285){
   v=at(37,104,packLight)+at(603,104,packLight)
  }else if(kind==='pitch'||kind==='queue'||kind==='requests'){
   v=seq(3,i=>blink(16,25+i*11,i))
  }else if((kind==='trio'||kind==='vip')&&h>218){
   v=at(38,h-14,packLight)+at(602,h-14,packLight)
  }else if(kind==='chain'||kind==='odd'){
   v=seq(3,j=>at(292+j*28,h-9,dance('bit',line('M-7 0H7',a,3),-.39*j)))
  }else if(t.id==='giftCinema'&&!d.hidden&&d.n){
   v=seq(6,j=>star(j%2?602:38,h*(.28+.19*Math.floor(j/2)),12,j%2?a:b,-.59*j))
  }else if(goal&&h<178){
   const x=61+(640-122)*ratio
   v=at(x,h-9,packLight)+line(`M${x-13} ${h-9}h26`,b,2,.67)
  }else if(rank||kind==='feed'){
   const n=rank?3:4
   v=seq(n,i=>blink(15,Math.min(h*.45,28)+i*Math.min(15,h*.13),i))
  }else if(kind==='stats'||kind==='duel'){
   v=seq(kind==='duel'?2:3,i=>at((i+.5)*640/(kind==='duel'?2:3),h-8,dance('lock',line('M-16 0H16',a,2.6,.86),-.75*i)))
  }else if(kind==='timer'){
   v=at(607,18,dance('tick',line('M0 6V-6M6 0H-6',a,2)))+ring(607,18,9,b,1.3)
  }else if(['likes','song','nowPlaying','chat','pulse','count'].includes(t.id)||kind==='level'){
   v=seq(4,j=>at(565+j*9,h-9,dance('meter',path('M-2 0V-9H2V0Z',a),-.2*j)))
  }else if(!['frame','film','game','opening','camera'].includes(kind)&&h<=230){
   v=at(c.pack===1?36:596,h-10,packLight)
  }
  return v?`<g aria-hidden="true" opacity="${pi.intensity==='Subtle'?.52:.9}" data-signature="${kind}">${v}</g>`:''
 }
 const css=`
 @media(prefers-reduced-motion:no-preference){
  @keyframes bearing140{0%,100%{transform:rotate(-13deg)}45%{transform:rotate(16deg)}84%{transform:rotate(-8deg)}}
  @keyframes caret140{0%,58%,100%{opacity:1}72%{opacity:.14}}
  @keyframes volt140{0%,67%,100%{opacity:.42}81%{opacity:1}}
  @keyframes wave140{0%,100%{transform:skewY(-8deg)}50%{transform:skewY(13deg) scale(.94)}}
  @keyframes flourish140{0%,100%{transform:rotate(-3deg)}38%{transform:rotate(5deg) scale(1.045)}75%{transform:rotate(1deg)}}
  @keyframes flash140{0%,100%{opacity:.5;transform:scale(.7) rotate(-9deg)}40%{opacity:1;transform:scale(1.08) rotate(13deg)}}
  @keyframes vapor140{0%,100%{transform:scale(.91);opacity:.66}58%{transform:scale(1.11);opacity:1}}
  @keyframes drift140{0%,100%{transform:translateY(2px) rotate(-1.5deg)}43%{transform:translateY(-4px) rotate(2deg)}73%{transform:translateY(-2px) rotate(.75deg)}}
  @keyframes gixPet140{0%,100%{transform:translateY(3px) rotate(.5deg)}39%{transform:translateY(-8px) rotate(-1.2deg)}67%{transform:translateY(-4px) rotate(-.5deg)}85%{transform:translateY(1px) rotate(.5deg)}}
  @keyframes facet140{0%,100%{transform:rotate(-5deg) translateY(2px)}35%{transform:rotate(5deg) translateY(-3px)}81%{transform:rotate(-1deg)}}
  @keyframes puff140{0%,100%{transform:translateY(3px) scale(.79);opacity:.67}47%{transform:translateY(-3px) scale(1.05);opacity:1}}
  @keyframes latch140{0%,67%,100%{transform:scaleX(1);opacity:.95}76%{transform:scaleX(.65);opacity:.35}}
  @keyframes status140{0%,100%{opacity:.4}40%{opacity:1}}
  @keyframes led140{0%,65%,100%{opacity:1}78%{opacity:.15}}
  @keyframes meter140{0%,100%{transform:scaleY(.37)}38%{transform:scaleY(1)}69%{transform:scaleY(.7)}}
  @keyframes clock140{to{transform:rotate(360deg)}}
  [data-idle=On]:not([data-mx=Off]) .f140{transform-box:fill-box;transform-origin:50% 50%;animation:var(--signature140,status140) var(--cycle140,3.9s) var(--ease140,ease-in-out) var(--lag140,0s) infinite}
  .bearing140{--signature140:bearing140;--cycle140:7s}
  .caret140{--signature140:caret140;--cycle140:2.6s;--ease140:steps(2,end)}
  .charge140{--signature140:volt140;--cycle140:3s}
  .wave140{--signature140:wave140;--cycle140:4.1s}
  .bloom140{--signature140:flourish140;--cycle140:6.4s}
  .nova140{--signature140:flash140;--cycle140:3.2s}
  .cloud140,.moon140{--signature140:drift140;--cycle140:5.2s}
  .jewel140{--signature140:facet140;--cycle140:5.4s}
  .puff140,.drone140{--signature140:puff140;--cycle140:3.1s}
  .vapor140,.reflect140{--signature140:vapor140;--cycle140:5.6s}
  .lock140{--signature140:latch140;--cycle140:3.8s}
  .bit140{--signature140:led140;--cycle140:3.1s;--ease140:steps(2,end)}
  .tick140{--signature140:clock140;--cycle140:8s;--ease140:steps(8,end)}
  .companion140{--signature140:gixPet140;--cycle140:5.7s}
  .meter140{--signature140:meter140;--cycle140:2.7s;transform-origin:center bottom!important}
  [data-mx=Subtle] .f140:not(.companion140){--signature140:status140}
  [data-mx=Subtle] .companion140{--signature140:drift140}
 }`
 const style=document.createElement('style')
 style.textContent=css;document.head.appendChild(style)
 return {skin,ornaments,blossom,pet,css,ambient,look,next,controls,change,title,sample,count:liveLooks.length}
})()
