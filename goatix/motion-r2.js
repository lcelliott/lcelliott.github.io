function inkMotion(root){
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const running=new Set(),seen=new WeakSet()
 reduce.addEventListener('change',()=>{if(reduce.matches)for(const a of running)a.cancel()})
 function start(svg){
  if(seen.has(svg)||!svg.isConnected||!svg.animate||reduce.matches||svg.closest('.adjusting,.thumb,.skinPicker'))return
  seen.add(svg)
  const {mx:mode,mk:kind,mp,ms,mv,mt,mo}=svg.dataset
  if(mode==='Off'||svg.dataset.look140==='2-5')return // Glass enters as one notification, never letter by letter.
  const k=+mp||2,big=mode==='Expressive',f=ms==='Fast'?.72:ms==='Slow'?1.34:1
  const all=s=>Array.from(svg.querySelectorAll(s))
  const play=(el,keys,time,delay=0,easing='cubic-bezier(.17,.8,.28,1)')=>{
   if(!el)return
   const a=el.animate(keys,{duration:time*f,delay:delay*f,easing,fill:'backwards'})
   running.add(a);a.oncancel=a.onfinish=()=>running.delete(a)
  }
  const pop=(el,i=0,amp=1)=>{
   const n=(big?1:.43)*amp
   const key=svg.dataset.look140
   const dy=(px)=>'translateY('+px*n+'px)',dx=px=>'translateX('+px*n+'px)',scale=z=>'scale('+(1+z*n)+')'
   const spring=(rise,overshoot,deg=0)=>[dy(rise)+' '+scale(-.12)+' rotate('+(deg*n)+'deg)',dy(-overshoot)+' '+scale(.025)]
   const species={
    '1-0':spring(12,2,-2.2),'1-1':[dy(5)+' '+scale(-.21),scale(.02)],
    '1-2':spring(20,4,1.5),'1-3':[dy(10),dy(-1)],'1-4':[scale(-.17)+' rotate(-2deg)',scale(.024)],
    '2-1':[dy(-4),'none'],'2-2':[dy(7),'none'],'2-3':[scale(-.044),'none'],'2-5':[dy(-19)+' '+scale(-.04),dy(1.5)],
    '3-1':[dy(-16)+' '+scale(.055),dy(1)],'3-2':[dx(-23)+' skewX(4deg)',dx(1)],
    '3-3':[dy(15)+' skewX(-6deg)','none'],'3-4':[scale(-.085),'none'],
    '4-1':[dy(-7),dy(1)],'4-2':spring(11,2,2),'4-3':[dy(10)+' '+scale(.035),'none'],'4-4':[dx(-18)+' skewX(-6deg)','none'],
    '6-0':[dy(-12),dy(1)],'6-1':[scale(-.16),scale(.018)],'6-2':spring(18,4,-3),'6-3':[dy(14),dy(-2)],'6-4':[dy(4),'none']
   }
   const timed=kind==='timer'||svg.dataset.mi==='likeCount',tilt=kind==='duel'||kind==='stats'
   const poses=timed?[dy(-7),'none']:tilt?[scale(-.04),scale(.008)]:species[key]||[dy(12),'none']
   const retro=k===5||['1-3','2-1','4-1','6-4'].includes(key)
   play(el,[{opacity:0,transform:poses[0]},{opacity:1,transform:poses[1],offset:.74},{opacity:1,transform:'none'}],timed?240:[0,530,395,340,415,350][k]||390,i,retro?'steps(7,end)':'cubic-bezier(.18,.68,.29,1)')
  }
  // Animate the model mount on event entry independently from its quiet breathing loop.
  const buddy=svg.querySelector('.companion140 > image')
  if(buddy&&+mv!==+mo)play(buddy,[{translate:'0 3px'},{translate:big?'0 -19px':'0 -6px',offset:.32},{translate:'0 1px',offset:.76},{translate:'0 0'}],610)
  if(kind==='cast'){
   if(!svg.querySelector('.rxPlay'))return
   const dur=parseFloat(svg.style.getPropertyValue('--time'))*1000
   const lines=all('.castText text')
   for(const a of svg.getAnimations({subtree:true}))if(a.animationName&&a.animationName!=='rxCycle')a.playbackRate=1/f
   if(big&&dur>1500)lines.forEach((el,i)=>play(el,[{opacity:1},{opacity:0,translate:['','0 -12px','0 -6px','25px 0','0 0','0 -9px'][k]}],185,(dur-220-i*22)/f,k===5?'steps(5)':'ease-in'))
   lines.forEach((el,i)=>pop(el,55+i*74))
   if(big){
    all('.castPanel ellipse').forEach((el,i)=>play(el,[{opacity:0},{opacity:1}],310,i*23))
    if(k===4)all('.castPanel path[stroke-linecap="round"]').forEach((el,i)=>play(el,[{opacity:0},{opacity:1}],205,80+7*i))
   }
   return
  }
  const c=svg.querySelector('[data-content]')
  if(!c)return
  const ts=Array.from(c.querySelectorAll('text')),first=ts[0],last=ts.at(-1)
  const active=svg.closest('.prizeStage')||svg
  for(const a of active.getAnimations({subtree:true}))if(a.animationName)a.playbackRate=1/f
  if(big&&svg.dataset.idle!=='Off'&&['jar','prize'].includes(kind)){
   const gem=svg.querySelector('[data-rim]')
   if(gem){
    const a=gem.animate([{opacity:0,offset:0},{opacity:.85,offset:.055},{opacity:0,offset:.125},{opacity:0}],{iterations:Infinity,duration:8700*f,delay:750})
    running.add(a);a.oncancel=()=>running.delete(a)
   }
  }
  if(kind==='rank'||kind==='feed'){
   all('[data-jump]').forEach((el,i)=>{
    const dy=+el.dataset.jump*75
    play(el,[{translate:dy?'0 '+dy+'px':(k===3?'-42px 0':'0 13px'),opacity:dy?.85:0},{translate:'0 0',opacity:1}],big?620:410,dy?i*41:i*74,k===5?'steps(10,end)':'cubic-bezier(.22,.76,.25,1)')
   })
   pop(first)
  }else if(kind==='prize'||svg.dataset.mi==='giftAlert'){
   pop(svg.querySelector('.heroSample')||active.querySelector('.prizeMedia'),50,1.65)
   ts.forEach((el,i)=>pop(el,i*134))
  }else if(kind==='jar'){
   play(last,[{opacity:.4},{opacity:1}],260,460)
   play(c,[{translate:'0 0'},{translate:'0 3px'},{translate:'0 0'}],320,520)
  }else if(kind==='wheel'){
   play(c,[{opacity:.4},{opacity:1}],500)
  }else if(['wall','hearts','burst'].includes(kind)){
   all('.gemFloat').forEach((el,i)=>pop(el,Math.abs(i-3)*76,2))
  }else if(kind==='timer'){
   pop(first);pop(last,120)
  }else{
   pop(first);if(last!==first)pop(last,100)
  }
  const value=+mv,target=+mt,prev=+mo
  if(['challenge','goal','jar','counter','level'].includes(kind)&&last){
   const t=last.textContent,m=t.match(/^(\d+)(.*)$/)
   if(m&&value===+m[1]&&prev!==value){
    const then=performance.now()
    const tick=now=>{
     if(!svg.isConnected||!last.firstChild)return
     const r=Math.max(0,Math.min(1,(now-then)/(760*f)))
     if(r>=1||reduce.matches){last.firstChild.nodeValue=t;return}
     last.firstChild.nodeValue=Math.round(value+(prev-value)*(1-r)**3)+m[2]
     requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
   }
  }
  if(['challenge','goal'].includes(kind)){
   const ratio=prev>0&&value>0?Math.min(1,prev/Math.min(target,value)):0
   all('.liquidIn').forEach(el=>play(el,[{transform:'scaleX('+ratio+')'},{transform:'scaleX(1)'}],760,0,'cubic-bezier(.33,1,.67,1)'))
   all('[data-beat]').forEach(el=>play(el,[{strokeDasharray:100*Math.min(prev/target,1)+' 100'},{strokeDasharray:100*Math.min(value/target,1)+' 100'}],760))
  }
  if(big&&['goal','challenge','jar'].includes(kind)&&value>=target&&prev<target)pop(last,720,1.6)
  if(kind==='stats'||kind==='duel'){
   ts.slice(1).forEach((t,i)=>{if(/^\d/.test(t.textContent))pop(t,i*59,.76)})
  }
  all('[data-glint]').forEach((el,i)=>{
   const final=target>0&&value>=target&&prev<target
   const distance=(big?1:.48)*(final?1.35:1)
   const start=final?630:kind==='jar'?520:210
   play(el,[{opacity:0,transform:'scale(.08)'},{opacity:.98,offset:.32},{opacity:0,transform:'translate('+el.dataset.x*distance+'px,'+el.dataset.y*distance+'px) rotate('+ (k===1?125:30)+'deg) scale(.65)'}],big?950:580,start+i*32,k===5?'steps(9,end)':'ease-out')
  })
 }
 function scan(n){if(n.nodeType!==1&&n!==document)return;if(n.matches?.('[data-mx]'))start(n);n.querySelectorAll('[data-mx]').forEach(start)}
 scan(root)
 if(root===document)new MutationObserver(records=>{for(const r of records){if(r.addedNodes.length)r.addedNodes.forEach(scan);if(r.removedNodes.length)for(const a of running)if(!a.effect?.target?.isConnected)a.cancel()}}).observe(document.body,{childList:true,subtree:true})
}
const mx=(()=>{
 const looks=['Off','Subtle','Expressive'],speeds=['Slow','Normal','Fast']
 const style=`
 .gxAmbient{display:none;pointer-events:none}
 [data-idle="Off"] :is(.sampleFlip,.gemSpark,.halo,.jewel,.paperFly,.particle),.prizeStage:has([data-idle="Off"]) .flipAuto>*{animation:none!important}
 [data-idle="Off"] .sampleFlip{opacity:0!important}
 @media(prefers-reduced-motion:no-preference){
 [data-idle="On"]:not([data-mx="Off"]) .gxAmbient{display:inline}
 .gxAmbient .sail{animation:gxSail var(--lap) linear var(--lag) infinite}
 .gxAmbient .spoke{animation:gxOrbit calc(var(--lap)*2.4) linear var(--lag) infinite;transform-origin:0 0}
 .gxAmbient .shine{animation:gxTwink calc(var(--lap)*.79) ease-in-out var(--lag) infinite;transform-box:fill-box;transform-origin:center}
 .gxAmbient .prism{animation:gxPrism var(--lap) ease-in-out var(--lag) infinite}
 .gxAmbient .floatUp{animation:gxBubble calc(var(--lap)*1.16) ease-in-out var(--lag) infinite}
 .gxAmbient .apex{animation:gxRush var(--lap) cubic-bezier(.46,.05,.24,.99) var(--lag) infinite}
 .gxAmbient .pixel{animation:gxSail var(--lap) steps(28) var(--lag) infinite}
 .gxAmbient .spark{animation:gxPetal var(--lap) ease-in-out var(--lag) infinite}
 .gxAmbient .lamp{animation:gxLamp calc(var(--lap)*.85) ease-in-out var(--lag) infinite}
 @keyframes gxSail{from{stroke-dashoffset:var(--run)}to{stroke-dashoffset:0}}
 @keyframes gxOrbit{to{transform:rotate(360deg)}}
 @keyframes gxTwink{0%,100%{opacity:.17;transform:scale(.55) rotate(-15deg)}48%{opacity:.96;transform:scale(1.12) rotate(22deg)}}
 @keyframes gxPrism{0%,100%{transform:translate(-65px,19px);opacity:.18}50%{transform:translate(51px,-13px);opacity:.84}}
 @keyframes gxBubble{0%{transform:translate(0,0) scale(.54);opacity:0}20%{opacity:.7}55%{transform:translate(16px,-97px);opacity:.92}100%{transform:translate(-4px,-192px) scale(.8);opacity:0}}
 @keyframes gxRush{0%{stroke-dashoffset:var(--run);opacity:.22}30%,70%{opacity:1}100%{stroke-dashoffset:0;opacity:.22}}
 @keyframes gxPetal{0%,100%{transform:translate(-10px,7px) rotate(-16deg)}50%{transform:translate(9px,-8px) rotate(17deg)}}
 @keyframes gxLamp{0%,100%{opacity:.34}50%{opacity:.92}}
 }

 [data-mx] [data-jump]{transform-box:fill-box} [data-mx] .liquidIn{transform-origin:left center;animation:none!important}
 [data-mx] .gemFloat,[data-mx] .heartBeat{animation-iteration-count:1!important}
 [data-mx] [data-glint],[data-mx] .heroSample,[data-mx] .gemFloat,[data-mx] text{transform-box:fill-box;transform-origin:center}
 [data-mx] [data-glint]{opacity:0;pointer-events:none}
 .adjusting [data-mx] *:not(.gxAmbient *){animation:none!important} [data-mx="Off"] *,[data-mx="Off"],.prizeStage:has([data-mx="Off"]),.prizeStage:has([data-mx="Off"]) *{animation:none!important}
 [data-mx="Off"] .sampleFlip{opacity:0!important}
 [data-mx="Off"] .rxPlay{animation:mxEnd var(--time) steps(1,end) forwards!important}
 [data-mx="Subtle"] .rxPlay{--enter:translateY(4%)}
 [data-mx="Subtle"] .castPanel,[data-mx="Subtle"] .castMark{animation:none!important}
 [data-mx="Subtle"] .spinChoice{animation-duration:1s!important}
 [data-mx="Subtle"] .gxPop,[data-mx="Subtle"] .gxRise,[data-mx="Subtle"] .gxLift{animation:none!important}
 @keyframes mxEnd{to{visibility:hidden;opacity:0}}
 @media(prefers-reduced-motion:reduce){
 [data-mx],[data-mx] *,.prizeStage,.prizeStage *{animation:none!important;transition:none!important}
 [data-mx] .rxPlay{animation:mxEnd var(--time) steps(1,end) forwards!important}
 [data-mx] .sampleFlip{opacity:0!important}}
 `
 const tag=document.createElement('style');tag.textContent=style;document.head.append(tag)
 inkMotion(document)
 function offline(s){
 if(!s.includes('data-mx='))return s
 const src='('+inkMotion.toString()+')(document)',hash="'sha256-h8IiUtYeQls+Fygm0XMvj+0RPfBbXEQtRqV8Jgmot8Q='"
 return s.replace(/script-src 'none'|default-src 'none';(?![^"]*script-src)/,m=>(m.startsWith('default')?m:'')+'script-src '+hash+';').replace('</style>',()=>style+'</style>').replace(/(<\/body>[^]*)?$/,m=>'<script>'+src+'</script>'+m)
 }
 function ambient(c,t,d,h,a){
 const k=c.pack,{intensity,idle}=props(c)
 if(!k||idle==='Off'||intensity==='Off')return ''
 const vivid=intensity==='Expressive',q=t.kind,id=t.id
 const lap=([0,5.8,5.3,4.6,4.9,6][k]+t.i%4*.27)*(vivid?1:1.23)*(c.pace==='Fast'?.72:c.pace==='Slow'?1.34:1)
 const white='#fff',ice=['','#ffdebf','#cbf6ff','#f4ffca','#ff93ef','#ffdc87'][k]
 const ticker=['','sail','sail','apex','sail','pixel'][k]
 const group=(x,y,inner,cls='')=>`<g transform="translate(${x} ${y})"><g class="${cls}">${inner}</g></g>`
 function ray(path,length,phase=0,tone=a,size=5){
  const span=length*(k===2?.14:k===3?.055:.093)
  const l=k===5?7:span,run=length,cap=k===5||k===3?'butt':'round'
  const dash=k===5?'7 5 7 5 7 '+(run-31):k===3?l+' 7 8 '+(run-l-15):l+' '+(run-l)
  const band=(z,col,op,arr=dash)=>`<path d="${path}" fill="none" stroke="${col}" stroke-width="${z}" opacity="${op}" stroke-linecap="${cap}" stroke-dasharray="${arr}"/>`
  return `<g class="${ticker}" style="--run:${run};--lag:${-lap*phase}s">`+
   (k===4?band(size+10,tone,.19)+band(size+4,tone,.6):band(size+3,'#080f25',.38))+
   band(size,tone,1)+band(Math.max(1.7,size*.57),white,.94,(k===5?dash:l*.48+' '+(run-l*.48)))+'</g>'
 }
 const gem=(x,y,z=1,phase=0)=>group(x,y,`<g transform="scale(${z})"><g class="shine" style="--lag:${-phase*lap}s"><path fill="${a}" d="M0 -20Q1 -2 16 0Q2 1 0 20Q-1 2 -16 0Q-2 -1 0 -20"/><path fill="white" d="M0 -14L3 -2L12 0L3 2L0 14L-3 2L-12 0L-3 -2Z"/></g></g>`)
 const panel=(x,y,w,z=4)=>ray('M'+x+' '+y+'h'+w,w,.17,a,z)
 const arc=(r,y,ratio=1)=>group(320,y,`<g transform="scale(1 ${ratio})">`+ray('M-'+r+' 0a'+r+' '+r+' 0 1 1 '+r*2+' 0a'+r+' '+r+' 0 1 1 -'+r*2+' 0',Math.PI*2*r,.35,a,6)+'</g>')
 let s=''
 if(q==='goal'||q==='challenge'){
  const start=id==='follow'&&k===2?35:98
  const end=Math.max(start+34,Math.min(603,start+(603-start)*d.value/Math.max(1,d.target)))
  const line=id==='likes'&&![3,5].includes(k)?'M98 78H210L225 66L239 90L255 61L270 78H603':'M'+start+' 78H609'
  s=ray(line,609-start+(line.includes('L')?53:0),.08,k===4?ice:a,6)
  if(vivid)s+=k===1?gem(end,77,.82,.44):k===3?panel(371,57,92,3):k===4?gem(end,78,.82,.45):k===5?panel(381,57,54,3):''
 }else if(q==='jar'){
  const r=[0,141,114,103,145,126][k]
  s=arc(r,75,25/r)+group(320,0,'<path d="M-82 142Q-36 199 78 167L94 181Q-5 221 -87 167Z" fill="white" opacity=".21"/><path d="M-72 142Q-26 185 76 163" fill="none" stroke="white" stroke-width="4" opacity=".53"/>','prism')
  s+=ray('M206 409Q320 454 434 409',240,.62,ice,5)
  if(vivid)s+=[-82,36,77].map((x,i)=>group(320+x,369-i*14,`<g class="floatUp" style="--lag:-${i*2.4}s"><circle r="${8+i*2}" stroke="${ice}" stroke-width="2" fill="${a}" fill-opacity=".19"/><circle cx="-3" cy="-4" r="3" fill="white"/></g>`)).join('')
 }else if(q==='prize'||id==='giftAlert'){
  const petal='<path fill="'+a+'" d="M0 0Q-24 -26 -8 -32Q0 -34 0 -24Q12 -40 17 -24Q20 -15 0 0"/><path d="M0 0V-18" stroke="#ffd8df" stroke-width="3"/>'
  s=gem(147,194,1.6,.5)+gem(475,379,1.2)
  if(vivid)s+=group(320,276,'<g transform="scale(1 .78)">'+group(0,0,group(199,0,k===1?'<g class="spark">'+petal+'</g>':gem(0,0,1.15,.32))+group(-199,0,gem(0,0,.8)),'spoke')+'</g>')
  if(k===4||k===5)s+=arc(187,277,.84)
 }else if(q==='wheel')s=arc(291,316)+arc(46,316)
 else if(q==='rank'||q==='feed'){
  s=ray('M27 61H'+(q==='rank'?271:153),q==='rank'?244:126,.28,a,4)
  if(vivid)s+=k===1?gem(75,80,.72):k===4?ray('M19 85V250Q19 280 44 280',208,.2,ice,6):k===3?panel(120,135,303):k===5?panel(295,207,195):gem(69,19,.77)
 }else if(q==='timer')s=group(71,56,ray('M-42 0a42 42 0 1 1 84 0a42 42 0 1 1 -84 0',264,.29,a,4))+panel(122,94,456)
 else if(q==='duel')s=panel(36,143,562,6)
 else if(q==='stats')s=[0,1,2].map(i=>ray('M'+(i*210+44)+' 149h131',131,i*.23,a,4)).join('')
 else if(['wall','hearts','burst'].includes(q))s=gem(110,121,1.4,.26)+gem(323,61,1.5,.68)+gem(535,138,1.4,.08)
 else if(id==='spot'||q==='banner')s=panel(105,60,480,4)
 else s=panel(106,72,Math.min(170,k===2?113:159),5)+(vivid?gem(86,19,.65,.28):'')
 return `<g aria-hidden="true" class="gxAmbient" opacity="${vivid?.96:.53}" style="--lap:${lap}s;--lag:${-(t.i%7)*.57}s">${s}</g>`
}

 function props(c){
 return {idle:c.idle==='Off'?'Off':'On',intensity:looks.includes(c.intensity)?c.intensity:c.motion==='None'?'Off':'Expressive',pace:speeds.includes(c.pace)?c.pace:'Normal'}
 }
 function data(c,t,d){
 const {intensity,pace}=props(c)
 return 'data-idle="'+props(c).idle+'" data-mx="'+intensity+'" data-mp="'+(+c.pack||2)+'" data-ms="'+pace+'" data-mi="'+t.id+'" data-mk="'+t.kind+'" data-mv="'+(+d.value||0)+'" data-mt="'+(+d.target||1)+'" data-mo="'+(+d.previous||0)+'"'
 }
 function glints(c,t,d,w,h,a){
 if(!c.pack||props(c).intensity==='Off'||!['goal','challenge','prize','jar','alert','level','counter','wheel'].includes(t.kind))return ''
 const goal=['goal','challenge'].includes(t.kind),full=goal&&d.value>=d.target
 const n=props(c).intensity==='Subtle'?2:full?12:6,k=c.pack
 const start=t.id==='follow'&&k===2?35:98,x=goal?Math.min(590,start+(611-start)*d.value/Math.max(1,d.target)):w/2,y=goal?77:t.kind==='jar'?115:t.kind==='prize'||t.id==='giftAlert'?277:h*.5
 const shape=['','M0 7C-24 -6 -3 -17 0 -5C9 -18 19 -4 0 7','M0 -10Q1 -1 9 0Q1 1 0 10Q-1 1 -9 0Q-1 -1 0 -10','M-13 6L1 -6H13L-1 6Z','M0 -13L2 -2L9 0L2 2L0 13L-2 2L-9 0L-2 -2Z','M-6 -6H6V6H-6Z'][k]
 return (['jar','prize'].includes(t.kind)?'<g data-rim="" opacity="0" transform="translate('+(t.kind==='jar'?206:481)+' '+(t.kind==='jar'?93:184)+')"><path d="M0 -30Q2 -3 25 0Q2 2 0 30Q-2 2 -25 0Q-2 -3 0 -30" fill="white"/></g>':'')+Array.from({length:n},(_,i)=>{
 const side=goal&&x>528?-1:i%2?1:-1,wide=w*.27,offset=goal?0:side*wide,dx=side*Math.min(80,19+9*i),dy=-Math.min(y-12,26+(i*19)%71)
 return '<g transform="translate('+Math.min(w-15,Math.max(15,x+offset))+' '+y+')"><path data-glint="" data-x="'+dx+'" data-y="'+dy+'" fill="'+(i%3?a:'#fff')+'" d="'+shape+'"/></g>'
 }).join('')
 }
 function panel(where,c){
 if(!c)return ''
 const field=(k,title,opts)=>'<div>'+selectBox(where==='a'?'rx_'+k:where+k,title,opts,props(c)[k]).replace('<select ',where==='a'?'<select ':'<select onchange="mx.set(\''+where+'\',\''+k+'\',this.value)" ')+'</div>'
 return '<div class="rxPair" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'+field('intensity','Motion',looks)+field('pace','Speed',speeds)+'</div>'+(where==='a'?'':field('idle','Idle detail',['On','Off']))+(where==='s'?'<button id="motionTest" type="button" onclick="mixer.replay()">▶ Test layer · Sample</button>':'')+(matchMedia('(prefers-reduced-motion:reduce)').matches?'<small>Reduced motion is on.</small>':'')
 }
 function set(where,k,value){
 if(where==='s')return mixer.change(k,value)
 widgetConfig[k]=value
 if(k==='intensity'&&value!=='Off'&&widgetConfig.motion==='None')widgetConfig.motion=$('wMotion').value='Rise'
 gxSync();paintWidget()
 }
 const key=n=>'goatix-visual-'+n
 function select(n){
 let id
 try{id=localStorage.getItem(key(n))}catch{}
 return '<label for="art'+n+'">Sample artwork · '+n+'</label><select id="art'+n+'" onchange="mx.store(\''+n+'\',this.value)"><option value="">Standard sample</option>'+rules.filter(r=>r.event.toLowerCase()===n&&r.acts.includes(0)).map(r=>'<option value="'+esc(r.id)+'" '+(r.id===id?'selected':'')+'>'+esc(r.title||r.event)+'</option>').join('')+'</select>'
 }
 function store(n,id){try{localStorage.setItem(key(n),id);toast('Sample artwork saved · '+n)}catch{toast('Unable to save sample selection')}}
 function source(n,card,bus){
 let timer,serial=0
 const scene=document.createElement('div')
 scene.style='position:absolute;inset:0;margin:auto;aspect-ratio:9/16;width:min(100vw,56.25vh);height:auto;max-height:100vh'
 const css=document.createElement('style');css.textContent=rx.css
 document.body.append(css,scene)
 function stop(){serial++;clearTimeout(timer);scene.replaceChildren();card.hidden=true}
 async function pulse(evt){
 stop();const id=serial
 await typeLoad
 if(serial!==id)return
 try{
 const list=JSON.parse(localStorage.getItem(configKey))?.rules||[]
 const r=list.find(r=>r.id===localStorage.getItem(key(n))&&r.event.toLowerCase()===n&&r.acts.includes(0))
 if(r){
 creator.data.identity=JSON.parse(localStorage.getItem(creator.key))?.identity||null
 const e=evt||rx.sample(r),look=rx.normalize(r.look)
 const asset=n==='gift'&&prizeFiles.get(e.gift)
 scene.innerHTML=rx.output({...r,look},e,true,asset&&asset.blob.type.startsWith('image/')?asset.url:'')
 timer=setTimeout(stop,look.duration*1000)
 return
 }
 }catch{}
 card.hidden=false;card.classList.remove('arrive');void card.offsetHeight;card.classList.add('arrive');timer=setTimeout(stop,5500)
 }
 if(bus)bus.onmessage=({data})=>{
 if(data==='clear')stop()
 else if(data===n)pulse()
 else if(data?.route===n){try{const e=desk.normalize(data.sample);if(e.event.toLowerCase()===n)pulse(e)}catch{}}
 }
 stop()
 }
 return {ambient,select,store,source,offline,props,panel,data,set,glints}
})()

