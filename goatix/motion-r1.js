function inkMotion(root){
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const running=new Set(),seen=new WeakSet()
 reduce.addEventListener('change',()=>{if(reduce.matches)for(const a of running)a.cancel()})
 function start(svg){
  if(seen.has(svg)||!svg.isConnected||!svg.animate||reduce.matches||svg.closest('.adjusting,.thumb,.skinPicker'))return
  seen.add(svg)
  const {mx:mode,mk:kind,mp,ms,mv,mt,mo}=svg.dataset
  if(mode==='Off')return
  const k=+mp||2,big=mode==='Expressive',f=ms==='Fast'?.72:ms==='Slow'?1.34:1
  const all=s=>Array.from(svg.querySelectorAll(s))
  const play=(el,keys,time,delay=0,easing='cubic-bezier(.17,.8,.28,1)')=>{
   if(!el)return
   const a=el.animate(keys,{duration:time*f,delay:delay*f,easing,fill:'backwards'})
   running.add(a);a.oncancel=a.onfinish=()=>running.delete(a)
  }
  const pop=(el,i=0,amp=1)=>{
   const n=(big?1:.43)*amp
   const poses=[[],['translateY('+20*n+'px) scale('+(1-.26*n)+') rotate(-4deg)','translateY(-3px) scale(1.035)'],['translateY('+14*n+'px)','none'],['translateX('+(-63*n)+'px) skewX(-8deg)','translateX(3px)'],['scale('+(1+.12*n)+')','scale(.99)'],['scaleY(.1)','scaleY(1.02)']][k]
   play(el,[{opacity:0,transform:poses[0]},{opacity:1,transform:poses[1],offset:.74},{opacity:1,transform:'none'}],[0,580,440,335,485,400][k],i,k===5?'steps(8,end)':'cubic-bezier(.18,.68,.29,1)')
  }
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
  if(big&&['jar','prize'].includes(kind)){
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
 [data-mx] [data-jump]{transform-box:fill-box} [data-mx] .liquidIn{transform-origin:left center;animation:none!important}
 [data-mx] .gemFloat,[data-mx] .heartBeat{animation-iteration-count:1!important}
 [data-mx] [data-glint],[data-mx] .heroSample,[data-mx] .gemFloat,[data-mx] text{transform-box:fill-box;transform-origin:center}
 [data-mx] [data-glint]{opacity:0;pointer-events:none}
 .adjusting [data-mx] *{animation:none!important} [data-mx="Off"] *,[data-mx="Off"],.prizeStage:has([data-mx="Off"]),.prizeStage:has([data-mx="Off"]) *{animation:none!important}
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
 const src='('+inkMotion.toString()+')(document)',hash="'sha256-+VLKiTBW+UAoPXJTzQWeasNJLPRPfTvYYq+KPJuNvTY='"
 return s.replace(/script-src 'none'|default-src 'none';(?![^"]*script-src)/,m=>(m.startsWith('default')?m:'')+'script-src '+hash+';').replace('</style>',()=>style+'</style>').replace(/(<\/body>[^]*)?$/,m=>'<script>'+src+'</script>'+m)
 }
 function props(c){
 return {intensity:looks.includes(c.intensity)?c.intensity:c.motion==='None'?'Off':'Expressive',pace:speeds.includes(c.pace)?c.pace:'Normal'}
 }
 function data(c,t,d){
 const {intensity,pace}=props(c)
 return 'data-mx="'+intensity+'" data-mp="'+(+c.pack||2)+'" data-ms="'+pace+'" data-mi="'+t.id+'" data-mk="'+t.kind+'" data-mv="'+(+d.value||0)+'" data-mt="'+(+d.target||1)+'" data-mo="'+(+d.previous||0)+'"'
 }
 function glints(c,t,d,w,h,a){
 if(!c.pack||props(c).intensity==='Off'||!['goal','challenge','prize','jar','alert','level','counter','wheel'].includes(t.kind))return ''
 const goal=['goal','challenge'].includes(t.kind),full=goal&&d.value>=d.target
 const n=props(c).intensity==='Subtle'?2:full?12:6,k=c.pack
 const start=t.id==='follow'?(k===2?20:84):t.id==='shares'?84:99,x=goal?Math.min(590,start+(611-start)*d.value/Math.max(1,d.target)):w/2,y=goal?77:t.kind==='jar'?115:t.kind==='prize'||t.id==='giftAlert'?277:h*.5
 const shape=['','M0 7C-24 -6 -3 -17 0 -5C9 -18 19 -4 0 7','M0 -10Q1 -1 9 0Q1 1 0 10Q-1 1 -9 0Q-1 -1 0 -10','M-13 6L1 -6H13L-1 6Z','M0 -13L2 -2L9 0L2 2L0 13L-2 2L-9 0L-2 -2Z','M-6 -6H6V6H-6Z'][k]
 return (['jar','prize'].includes(t.kind)?'<g data-rim="" opacity="0" transform="translate('+(t.kind==='jar'?206:481)+' '+(t.kind==='jar'?93:184)+')"><path d="M0 -30Q2 -3 25 0Q2 2 0 30Q-2 2 -25 0Q-2 -3 0 -30" fill="white"/></g>':'')+Array.from({length:n},(_,i)=>{
 const side=goal&&x>528?-1:i%2?1:-1,wide=w*.27,offset=goal?0:side*wide,dx=side*Math.min(80,19+9*i),dy=-Math.min(y-12,26+(i*19)%71)
 return '<g transform="translate('+Math.min(w-15,Math.max(15,x+offset))+' '+y+')"><path data-glint="" data-x="'+dx+'" data-y="'+dy+'" fill="'+(i%3?a:'#fff')+'" d="'+shape+'"/></g>'
 }).join('')
 }
 function panel(where,c){
 if(!c)return ''
 const field=(k,title,opts)=>'<div>'+selectBox(where==='a'?'rx_'+k:where+k,title,opts,props(c)[k]).replace('<select ',where==='a'?'<select ':'<select onchange="mx.set(\''+where+'\',\''+k+'\',this.value)" ')+'</div>'
 return '<div class="rxPair" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'+field('intensity','Motion',looks)+field('pace','Speed',speeds)+'</div>'+(where==='s'?'<button id="motionTest" type="button" onclick="mixer.replay()">▶ Test layer · Sample</button>':'')+(matchMedia('(prefers-reduced-motion:reduce)').matches?'<small>Reduced motion is on.</small>':'')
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
 pulse()
 }
 return {select,store,source,offline,props,panel,data,set,glints}
})()

