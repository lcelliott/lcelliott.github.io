// This exact function is embedded in exported sources. It must have no application
// dependencies, network access or storage. Movement is attached to existing ink.
function inkMotion(root){
 const calm=matchMedia('(prefers-reduced-motion:reduce)')
 const mounted=new WeakSet(),active=new Set(),timelines=new Set(),waiting=new WeakSet()
 const off=()=>calm.matches||document.documentElement.classList.contains('calmStudio')
 const outer=n=>n.closest('.prizeStage')||n
 const freeze=(n,pause)=>{
  const box=outer(n)
  if(pause===box.hasAttribute('data-suspended146'))return
  box.toggleAttribute('data-suspended146',pause)
  for(const a of timelines)if(box.contains(a.effect?.target)){
   if(pause&&a.playState==='running'){a.pause();waiting.add(a)}
   else if(!pause&&waiting.delete(a))a.play()
  }
 }
 const io=typeof IntersectionObserver==='function'?new IntersectionObserver(changes=>{
  for(const e of changes)if(active.has(e.target)){
   e.target.toggleAttribute('data-away146',!e.isIntersecting)
   freeze(e.target,!e.isIntersecting||document.hidden)
  }
 },{rootMargin:'40px'}):null
 document.addEventListener('visibilitychange',()=>{for(const el of active)freeze(el,document.hidden||el.hasAttribute('data-away146'))})
 const stop=()=>{if(off())for(const a of timelines)a.cancel()}
 calm.addEventListener?.('change',stop)
 new MutationObserver(stop).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
 function start(node){
  if(mounted.has(node)||!node.isConnected||node.closest('.thumb,.skinPicker,.shot71,.unit60,.adjusting,#rxMini,[data-thumb]'))return
  mounted.add(node)
  const {mx:mode,mk:kind,mi:id,ms,cue146:cue,look140:finish,hit146:hit}=node.dataset
  if(!mode||mode==='Off')return
  const cast=kind==='cast',playback=node.querySelector('.rxPlay')
  if(cast&&!playback||!cast&&!node.querySelector('[data-content]'))return
  active.add(node);io?.observe(node)
  const body=cast?playback:node.querySelector('[data-content]')
  const one=s=>body.querySelector(s),pick=s=>Array.from(body.querySelectorAll(s))
  const big=mode==='Expressive',speed=ms==='Fast'?.76:ms==='Slow'?1.32:1
  const glass=finish==='2-5',world=finish?.startsWith('6-')||finish?.startsWith('7-'),pixel=['1-3','2-1','4-1','5-0','6-4'].includes(finish)
  const priority={
   fill:'[data-fill146],.liquidIn,.app144,[data-beat],.gain60,.draw60',
   heart:'.heartBeat,[data-fill146],.live60,.app144',
   ladder:'[data-face71]>path:nth-child(3),.fixed71 .wink60,.soft60,[data-notch146]',
   watch:'[data-timer]+circle,.tick140,.sway60,[data-notch146]',
   cup:'.soft60,.tokenFall,.heroSample,.jewel',
   prize:'.heroSample,.jewel,[data-face71]>path:nth-child(3)',
   voice:'[data-face71]>path:nth-child(3),[data-jump],.app144',
   score:'.gain60,.dim60,[data-fill146]',
   crowd:'.gemFloat,.wink60,.eye60',
   show:'.wink60,.spark60,.dim60',
   club:'[data-club146],.visitorFace145',
   visit:'[data-crest145],.visitorFace145',
   follow:'.castMark,[data-face71]>path:nth-child(3),.app144',
   gift:'.castMark,.gxPicture,.app144',
   chat:'[data-face71]>path:nth-child(3),.castMark,.app144',
   like:'.castMark,.app144,[data-notch146]',
   share:'.castMark,.app144',
   sub:'.castMark,.app144,[data-face71]>path:nth-child(3)',
   count:'.castMark,.app144,.dim60'
  }
  const aim=one(priority[cue]||'[data-face71]>path:nth-child(3),[data-notch146],.app144,.heroSample,.dim60')
  // No traveling highlight. Use a painted icon, health track, portrait ring
  // or a local material detail. Never animate a borrowed viewBox coordinate.
  const stamp=one('[data-notch146],.castMark')
  if(node.dataset.idle==='On'&&!world){
   let lamp=stamp
   if(!lamp||cue==='voice'||cue==='ladder'||glass)lamp=one('[data-face71]>path:nth-child(3),.app144>g>path:last-child')||lamp
   if(!lamp)lamp=one('[data-fill146],.liquidIn,.wcPower,.heroSample,.soft60,.live60,.dim60,.gemFloat,.albumHover,.gxEqualGlide,[data-crest145],.meter140,.eye60,.companion140')
   if(!lamp){
    // Sparse or unframed layouts can have no crest. Choose an existing
    // accent instead of adding decoration above the name or event value.
    for(const el of body.querySelectorAll('circle,ellipse,rect')){
     if(el.closest('defs,mask,clipPath,pattern,[data-photo71],.fixed71,[aria-hidden="true"],[data-logo]')||el.getAttribute('visibility')==='hidden')continue
     if(el.hasAttribute('opacity')&&+el.getAttribute('opacity')<.46)continue
     if(el.getAttribute('fill')==='none'&&(!el.hasAttribute('stroke')||el.getAttribute('stroke')==='none'))continue
     if(el.tagName==='rect'&&(+el.getAttribute('height')>24||+el.getAttribute('width')>60))continue
     if(el.tagName==='circle'&&+el.getAttribute('r')>25||el.tagName==='ellipse'&&+el.getAttribute('rx')>25)continue
     lamp=el;break
    }
   }
   if(!lamp&&!cast&&!glass){
    // A text-only plate may have no separate symbol. A change of pen
    // intensity on its own thin stroke leaves the fill and text untouched.
    const edge=pick('path[stroke][stroke-width]').find(p=>!p.closest('defs,mask,pattern,clipPath,.cell60,.f140,.fixed71,.reel146,[data-logo],[data-photo71]')&&p.getAttribute('stroke')!=='none'&&+p.getAttribute('stroke-width')>0&&+p.getAttribute('stroke-width')<=4)
    if(edge){
     edge.setAttribute('data-edgelight146','')
     edge.style.setProperty('--pen146',edge.getAttribute('stroke-opacity')||'1')
    }
   }
   if(lamp){
    const anchored=lamp.hasAttribute('data-notch146')&&!lamp.querySelector('text,image')&&!lamp.hasAttribute('transform')
    const safe=anchored&&!lamp.closest('[data-fill146],.liquidIn,.cell60,.f140,.wcUnit,.fixed71,.reel146,.portrait144,[data-crest145]')
    const idles={'1-0':'flutter','1-1':'online','1-2':'buoy','1-3':'pixel','1-4':'facet','2-0':'tide','2-1':'pixel','2-2':'catch','2-3':'online','2-4':'tide','2-5':'soft','3-0':'catch','3-1':'facet','3-2':'pair','3-3':'tide','3-4':'pulse','4-0':'pulse','4-1':'pixel','4-2':'buoy','4-3':'tide','4-4':'catch','5-0':'pixel'}
    const rhythm=idles[finish]||'tide'
    if(safe&&big)lamp.dataset.life146=rhythm
    else if(lamp.matches('path,circle,rect,ellipse')||lamp.hasAttribute('data-notch146')||lamp.matches('.liquidIn,[data-fill146]')){
     if(!lamp.closest('.f140,.cell60,.wcUnit,.app144,.portrait144,.fixed71,.reel146,[data-crest145],.castMark,.sampleFlip,.albumOpen,.albumTurn')){
      lamp.dataset.life146=pixel?'pixel':cue==='watch'?'online':glass?'soft':cue==='heart'?'pair':'tide'
      if(lamp.hasAttribute('opacity'))lamp.style.setProperty('--rest146',lamp.getAttribute('opacity'))
     }
    }
   }
  }
  if(document.hidden)freeze(node,true)
  if(off()||document.hidden||!node.animate||cast&&body.querySelector('[data-crest145]'))return
  function play(el,frames,duration,delay=0,ease='cubic-bezier(.21,.76,.29,1)'){
   if(!el||el.closest('.fixed71,.reel146')||el.hasAttribute('data-no-move'))return
   const a=el.animate(frames,{duration:duration*speed,delay:delay*speed,easing:ease,fill:'backwards',iterations:1})
   a.id='cue146-'+cue;timelines.add(a)
   a.oncancel=a.onfinish=()=>timelines.delete(a)
  }
  const gesture=(el,pose,time,lag=0)=>{
   if(!el)return
   // Individual transform properties preserve the SVG layout transform.
   el.style.transformBox='fill-box';el.style.transformOrigin='center'
   play(el,pose,time,lag,pixel?'steps(6,end)':undefined)
  }
  if(cast){
   const mark=one('.castMark,.app144,[data-face71]')||aim
   if(!mark||!big||world)return
   const a=Math.min(1,Math.max(.7,parseFloat(node.style.getPropertyValue('--time'))/2||1))
   const blink=[{opacity:.56},{opacity:1}]
   const scenes={
    follow:[{scale:'.89'},{scale:'1.026',offset:.7},{scale:'1'}],
    gift:[{translate:'0 -4px',rotate:'-3deg'},{translate:'0 1px',rotate:'1deg',offset:.57},{translate:'0 0',rotate:'0deg'}],
    like:[{scale:'.92'},{scale:'1.032'},{scale:'1'},{scale:'1.018'},{scale:'1'}],
    share:[{translate:'-4px 3px'},{translate:'1px -1px',offset:.7},{translate:'0 0'}],
    chat:[{opacity:.65,translate:'0 3px'},{opacity:1,translate:'0 0'}],
    count:[{opacity:.45},{opacity:1},{opacity:.77},{opacity:1}],
    sub:[{scale:'.93',rotate:'-4deg'},{scale:'1.019',rotate:'2deg'},{scale:'1',rotate:'0deg'}]
   }
   gesture(mark,glass?scenes.follow:scenes[cue]||blink,(glass?330:cue==='like'?600:460)*a,glass?92:106)
   return
  }
  const disc=one('[data-drop146]')
  if(disc){
   const pts=disc.dataset.drop146.split(';').map(x=>x.split(',').map(Number))
   if(pts.length>1&&pts.length<=12&&pts.every(x=>x.length===2&&x.every(Number.isFinite))){
    const [x,y]=pts.at(-1)
    const frames=pts.map(([u,v])=>({translate:(u-x)+'px '+(v-y)+'px',easing:'cubic-bezier(.32,.32,.74,1)'}))
    play(disc,frames,850,0,'linear')
   }
  }
  const rate=+node.dataset.mv,before=+node.dataset.mo,cap=Math.max(1,+node.dataset.mt)
  if(body.querySelector('[data-open146]')){
   for(const bar of pick('[data-open146]')){
    const ratio=Math.min(1,Math.max(0,rate>0&&before>=0?Math.min(before,cap)/Math.min(rate,cap):0))
    const measured=(cue==='fill'||cue==='heart')&&hit==='1'&&ratio>0&&ratio<1
    const prev=measured?ratio:hit==='1'&&!bar.closest('.gain60,.draw60')?1:.1
    bar.style.transformBox='fill-box';bar.style.transformOrigin='left center'
    if(prev<1)play(bar,[{transform:'scaleX('+prev+')'},{transform:'scaleX(1)'}],hit==='1'?470:590)
   }
  }
  if(hit!=='1')return
  if(cue==='ladder'||cue==='voice'){
   const rows=pick('[data-jump]')
   const moved=rows.filter(x=>+x.dataset.jump!==0).slice(0,3)
   for(const [i,row]of (moved.length?moved:rows.slice(0,1)).entries()){
    const step=big?(cue==='voice'?3:Math.sign(+row.dataset.jump)*3):1
    play(row,[{translate:'0 '+step+'px',opacity:.74},{translate:'0 0',opacity:1}],320,i*31)
   }
  }
  if(!big||world||glass)return
  if(cue==='pet')gesture(one('.companion140>image'),[{translate:'0 0'},{translate:'0 -9px',offset:.36},{translate:'0 1px',offset:.78},{translate:'0 0'}],580)
  const accent=stamp||one('[data-face71]>path:nth-child(3),.heroSample,.jewel')
  if(!accent||accent.querySelector('text')||accent.closest('.fixed71,.cell60,.f140'))return
  if(cue==='prize'||cue==='gift'||cue==='cup')gesture(accent,[{scale:'.94'},{scale:'1.015',offset:.59},{scale:'1'}],510)
  else if(cue==='score'||cue==='fill'||cue==='heart')gesture(accent,[{scale:'1'},{scale:'1.032'},{scale:'1'}],400,130)
  else if(cue==='voice'||cue==='ladder'||cue==='count'||cue==='watch')play(accent,[{opacity:.42},{opacity:1}],360)
  else gesture(accent,[{translate:'0 2px'},{translate:'0 -1px'},{translate:'0 0'}],360)
 }
 function mount(n){
  if(n.nodeType!==1&&n!==document)return
  if(n.matches?.('[data-mx]'))start(n)
  n.querySelectorAll('[data-mx]').forEach(start)
 }
 mount(root)
 if(root===document)new MutationObserver(records=>{
  let prune=false
  for(const r of records){r.addedNodes.forEach(mount);if(r.removedNodes.length)prune=true}
  if(prune){
   for(const node of active)if(!node.isConnected){io?.unobserve(node);active.delete(node)}
   for(const a of timelines)if(!a.effect?.target?.isConnected)a.cancel()
  }
 }).observe(document.body,{childList:true,subtree:true})
}
const mx=(()=>{
 const looks=['Off','Subtle','Expressive'],speeds=['Slow','Normal','Fast']

 const style=`
 /* Embedded by both the Studio canvas and the standalone source. */
 [data-idle="Off"] :is(.sampleFlip,.gemSpark,.halo,.jewel,.paperFly,.particle,.gxDrift,.gxTide),.prizeStage:has([data-idle="Off"]) :is(.flipAuto>*,.gxDrift){animation:none!important}
 [data-idle="Off"] .sampleFlip,[data-mx="Off"] .sampleFlip{opacity:0!important}
 [data-mx] [data-jump]{transform-box:fill-box}
 [data-mx] .liquidIn{transform-origin:left center;animation:none!important}
 [data-mx] .gemFloat,[data-mx] .heartBeat{animation-iteration-count:1!important}
 [data-mx] .heroSample,[data-mx] .gemFloat{transform-box:fill-box;transform-origin:center}
 [data-mx="Subtle"] .rxPlay{--enter:translateY(2%)}
 [data-mx="Subtle"] .castPanel,[data-mx="Subtle"] .castMark{animation:none!important}
 [data-mx="Subtle"] .spinChoice{animation-duration:1s!important}
 [data-mx="Subtle"] :is(.gxPop,.gxRise,.gxLift){animation:none!important}
 @keyframes mxEnd{to{visibility:hidden;opacity:0}}
 @media(prefers-reduced-motion:no-preference){
  /* Even at 25% scale the content and plate land as one rigid object. */
  [data-mx=Expressive][data-look140]:not([data-look140="2-5"]) .gxRise{
    transform-origin:center;transform-box:fill-box;
    animation:dock146 calc(var(--arrive146,.34s)*var(--tempo146,1)) var(--damp146,cubic-bezier(.23,.77,.28,1)) backwards}
  [data-mx=Expressive] .gxLift{animation-duration:calc(.34s*var(--tempo146,1));animation-name:slide146}
  [data-mx=Expressive] .gxPop{animation-duration:calc(.31s*var(--tempo146,1));animation-name:land146}
  [data-cue146=voice],[data-cue146=ladder]{--start146:translateY(3px);--arrive146:.27s}
  [data-cue146=score],[data-cue146=fill]{--start146:translateY(4px);--arrive146:.31s}
  [data-cue146=show],[data-cue146=crowd]{--start146:scale(.984);--arrive146:.37s}
  [data-cue146=watch],[data-cue146=count]{--start146:translateY(2px);--arrive146:.29s}
  [data-cue146=prize],[data-cue146=pet]{--start146:translateY(6px) scale(.98);--arrive146:.45s}
  [data-look140="1-0"],[data-look140="1-4"]{--damp146:cubic-bezier(.24,.7,.24,1.13)}
  [data-look140="1-2"]{--damp146:cubic-bezier(.24,.62,.31,1.08);--arrive146:.49s}
  [data-look140="1-3"],[data-look140="2-1"],[data-look140="4-1"],[data-look140="5-0"]{--damp146:steps(7,end);--arrive146:.27s}
  [data-look140="3-1"]{--damp146:cubic-bezier(.16,.57,.35,1);--start146:translateY(4px) scale(.99)}
  [data-look140="3-2"],[data-look140="3-4"]{--damp146:cubic-bezier(.17,.78,.3,1);--arrive146:.25s}
  [data-look140="4-3"]{--start146:scale(.995);--arrive146:.48s}
  @keyframes dock146{from{opacity:.06;transform:var(--start146,translateY(5px))}to{opacity:1;transform:none}}
  @keyframes slide146{from{opacity:.1;transform:translateX(-12px)}to{opacity:1;transform:none}}
  @keyframes land146{from{opacity:.09;transform:scale(.945)}to{opacity:1;transform:none}}
  .gxAt60.fired60 .gain60:has([data-open146]),.gxAt60.fired60 .draw60:has([data-open146]){animation:none!important}
  [data-mx][data-ms=Fast]{--tempo146:.81}
  [data-mx][data-ms=Slow]{--tempo146:1.38}
  [data-idle=On]:not([data-mx=Off]) [data-life146]{
    transform-box:fill-box;transform-origin:center;pointer-events:none;
    animation:var(--ornament146,calm146) calc(var(--period146,4.45s)*var(--tempo146,1)) var(--curve146,ease-in-out) infinite}
  [data-life146=flutter]{--ornament146:leaf146;--period146:4.8s;transform-origin:55% 78%!important}
  [data-life146=buoy]{--ornament146:float146;--period146:5.3s}
  [data-life146=facet]{--ornament146:gem146;--period146:5.6s}
  [data-life146=pixel]{--ornament146:bit146;--curve146:steps(2,end);--period146:4.2s}
  [data-life146=catch]{--ornament146:lens146;--period146:6.7s}
  [data-life146=pair]{--ornament146:beat146;--period146:4.4s}
  [data-life146=online]{--ornament146:ping146;--period146:3.9s}
  [data-life146=pulse]{--ornament146:lamp146;--period146:4s}
  [data-life146=soft]{--ornament146:whisper146;--period146:5.6s}
  [data-mx=Subtle] [data-life146]{--ornament146:whisper146}
  [data-edgelight146]{animation:border146 calc(5.6s * var(--tempo146,1)) ease-in-out infinite}
  @keyframes border146{0%,100%{stroke-opacity:var(--pen146,1)}50%{stroke-opacity:calc(.76*var(--pen146,1))}}
  @keyframes leaf146{0%,100%{rotate:-1deg;translate:0 .35px}38%{rotate:3.7deg;translate:1px -1.15px}65%{rotate:1.6deg;translate:-.45px -.7px}}
  @keyframes float146{0%,100%{translate:0 .6px}49%{translate:0 -2.65px}}
  @keyframes gem146{0%,62%,100%{rotate:0deg;scale:1}76%{rotate:4deg;scale:1.047}90%{rotate:-1deg;scale:1}}
  @keyframes beat146{0%,57%,80%,100%{scale:1}65%{scale:1.039}71%{scale:1}75%{scale:1.018}}
  @keyframes bit146{0%,62%,84%,100%{opacity:var(--rest146,1)}74%{opacity:calc(.69*var(--rest146,1))}}
  @keyframes lens146{0%,52%,100%{rotate:0deg;opacity:.9}72%{rotate:2deg;opacity:1}}
  @keyframes ping146{0%,100%{opacity:var(--rest146,1)}23%{opacity:calc(.64*var(--rest146,1))}56%{opacity:var(--rest146,1)}}
  @keyframes lamp146{0%,100%{opacity:.76;scale:1}52%{opacity:1;scale:1.025}}
  @keyframes whisper146{0%,100%{opacity:var(--rest146,1)}50%{opacity:calc(.91*var(--rest146,1))}}
  @keyframes calm146{0%,100%{opacity:var(--rest146,1)}50%{opacity:calc(.81*var(--rest146,1))}}
 }
 /* Offscreen work stops without rewinding clocks or re-triggering a cue. */
 .rxOut:not(:has(.rxPlay)) *{animation:none!important}
 [data-suspended146],[data-suspended146] *{animation-play-state:paused!important}
 .adjusting [data-mx] *,.adjusting [data-mx],:is(.thumb,.skinPicker,.shot71,.unit60,[data-thumb]) :is([data-mx],[data-mx] *,[data-demo] *),[data-mx="Off"] *,[data-mx="Off"],.prizeStage:has([data-mx="Off"]),.prizeStage:has([data-mx="Off"]) *{animation:none!important}
 [data-mx=Off].rxOut>.rxPlay,html.calmStudio .rxOut>.rxPlay{animation:mxEnd var(--time) steps(1,end) forwards!important}
 html.calmStudio :is([data-mx],[data-mx] *,.prizeStage,.prizeStage *){animation:none!important;transition:none!important}
 html.calmStudio :is(.gxMotionImage,.sampleFlip){display:none!important}
 html.calmStudio .gxPoster{display:inline!important}
 @media(prefers-reduced-motion:reduce){
  [data-mx],[data-mx] *,.prizeStage,.prizeStage *{animation:none!important;transition:none!important}
  [data-mx].rxOut>.rxPlay{animation:mxEnd var(--time) steps(1,end) forwards!important}
  [data-mx] .sampleFlip{opacity:0!important}}
 `
 const tag=document.createElement('style');tag.textContent=style;document.head.append(tag)
 inkMotion(document)
 function offline(s){
 if(!s.includes('data-mx='))return s
 const src='('+inkMotion.toString()+')(document)',hash="'sha256-07+FF4JjMG+ZqTsJQGzl15TdK6Ohdg3kCmvTGmP2FG8='"
 return s.replace(/script-src 'none'|default-src 'none';(?![^"]*script-src)/,m=>(m.startsWith('default')?m:'')+'script-src '+hash+';').replace('</style>',()=>style+'</style>').replace(/(<\/body>[^]*)?$/,m=>'<script>'+src+'</script>'+m)
 }

 const families={
  fill:'goal challenge forecast',heart:'pulse hearts',ladder:'rank boards summit place player level league vip profile badge',watch:'timer',
  cup:'jar gallery trio album',prize:'prize',voice:'feed dock eventCycle eventBar requests roll statsRoll queue',score:'duel arena raid sprint survivor pitch',
  crowd:'wheel chain word odd wall keys actions',show:'ice firework snow burst giftCinema spotShow',count:'counter stats banner social trim legend',pet:'pet'
 }
 const byKind=Object.fromEntries(Object.entries(families).flatMap(([cue,kinds])=>kinds.split(' ').map(k=>[k,cue])))
 const byType={giftAlert:'gift',giftEntry:'gift',lastGift:'gift',giftFeed:'voice',subEntry:'sub',subAlert:'sub',lastSub:'sub',lastLike:'like',likeEquals:'like',lastShare:'share',shareAlert:'share',lastFollow:'follow',followEquals:'follow',entrance:'visit',welcome:'visit',spot:'chat',playing:'voice',guess:'crowd',disc:'crowd',draw:'crowd'}
 function props(c){
  const idle=c.idle==='Off'?'Off':'On',intensity=c.motion==='None'?'Off':looks.includes(c.intensity)?c.intensity:'Expressive'
  return {idle,intensity,pace:speeds.includes(c.pace)?c.pace:'Normal'}
 }
 function data(c,t,d){
  const {intensity,pace,idle}=props(c)
  const cue=t.cue||byType[t.id]||byKind[t.kind]||'count'
  return 'data-idle="'+idle+'" data-mx="'+intensity+'" data-mp="'+(+c.pack||2)+'" data-ms="'+pace+'" data-mi="'+t.id+'" data-mk="'+t.kind+'" data-mv="'+(+d.value||0)+'" data-mt="'+(+d.target||1)+'" data-mo="'+(+d.previous||0)+'" data-cue146="'+cue+'" data-hit146="'+(+d.n>0?'1':'0')+'"'
 }
 function drop(points,run){
  if(!run||points.length<2||points.length>12||!points.every(pair=>pair.length===2&&pair.every(Number.isFinite)))return ''
  return ' data-drop146="'+points.map(p=>p.join(',')).join(';')+'"'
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
 return {select,store,source,offline,props,panel,data,set,drop}
})()
