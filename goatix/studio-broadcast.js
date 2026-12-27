/* GOATIX on-stream layouts. Only original vector artwork and creator supplied
   assets. No network, account lookup, or changes to the stable widget index. */
const broadcast71=(()=>{
'use strict'
const original='Pack original'
const design=new Map()
// 'first' is for newly created designs only. Existing presets without a
// composition key keep the pack artwork and its original viewBox.
function register(ids,list,first=false,key='composition'){
 const values=list.split('|')
 if(key==='composition'&&ids!=='giftCinema')values.push(original)
 for(const id of ids.split(' '))design.set(id,{values,first:first?values[0]:key==='composition'?original:values[0],key})
}
register('league','Wing crest|Sprint line|Laurel cup|Vertical pennant|Astrolabe|Climb ladder|Duel ribbon|Crystal vault|Race ticket|Medallion',true)
register('place','Pace board|Rank pin|Split ahead|Vertical climb|Ticker',true)
register('follow likes shares gifts subsGoal commentsGoal viewerGoal pointsGoal customGoal coinsGoal downGoal challenge train milestone campaign','Bar|Finish line|Flag posts|Liquid tube|Dial|Number|Steps|Tower',false,'shape')
register('heartGoal','Heart locket|Pulse rail')
register('timer','Stopwatch|Flip clock|Lap timer|Orbital|Split|Timeline',false,'clock')
register('playing','Levels|Turntable|Now & next|Compact|Marquee|Sleeve',false,'layout')
register('ranks likesBoard pointsBoard shareBoard activeBoard boardCycle','Podium|Pursuit|Ribbon',false)
register('collection','Cabinet|Medal list',true)
register('battle roomScore','Versus|Duel towers|Breakdown',true)
register('poll prediction','Vote lanes|Split vote|Duel towers',true)
register('chat ticker chatDock giftFeed','Bubbles|Side rail|Latest only',true)
register('count watch likeCount giftCount commentCount shareCount','Counter seal|Score tape|Digits')
register('stats','Pulse trio|Stat tower',true)
register('statLoop lastCycle actionStrip','Flip index|Lower third',true)
register('lastRail','Event list|Ribbon tags')
register('last lastFollow lastGift lastSub lastLike lastShare','Calling card|Name tag|Pennant')
register('welcome entrance subAlert shareAlert','Arrival crest|Welcome ribbon|Name burst')
register('spot','Quote card|Voice line',true)
register('level fanBadge giftEntry subEntry subRank pointCard randomRank','Honours|Ribbon medal|Broadcast pin',true)
register('vipBox','Hall of fame|Fan circle',true)
register('giftAlert topGift topStreak','Plinth|Record bar|Collector seal')
register('giftTrio','Trophy shelf|Gift ladder',true)
register('giftLoop','Display case|Gift ticket',true)
register('jar','Piggy bank|Vault tube')
register('burst','Launch bays|Comet fan')
register('hearts wall','Spiral|Confetti arc')
register('firework','Double bloom|Star ring')
register('news social profile playerCard','Signal flag|Lower third|Badge stack')
register('songQueue queue pitch','Set list|Up next',true)
register('tapRun raid','Reactor|Power strip',true)
register('summit','Peak flag|Stop dial',true)
register('compass cipher missing scramble relayWord odd','Puzzle book|Quick play',true)
register('survival','Bracket|Next cut',true)
register('roll','Dice tray|Pip strip')
register('draw guess','Game show|Mini score',true)
register('disc','Arcade|Practice field')
register('wheel','Pointer strip|Selector drum')
register('keys','Keycaps|Lightboard',true)
register('cameraSkin','Corners|Monitor')
register('ice','Glacier|Prism')
register('giftCinema','Supernova|Ribbon rush|Orbital bloom',true)
register('spotShow','Medal reveal|Side sweep')
register('snow','Starlight|Petals')
register('pet','Jet pack|Charging dock')
const tiers=['D5','D4','D3','D2','D1','C5','C4','C3','C2','C1','B5','B4','B3','B2','B1','A5','A4','A3','A2','A1','S']
const standings=c=>c.type==='league'||c.type==='place'
const keyFor=c=>design.get(c.type)?.key
const chosen=c=>c.studio60?.[keyFor(c)]||original
const supports=c=>design.has(c.type)
// Viewer art is keyed to a row in the current frame. No handle, photo URL
// or secret is stored in a layout or exported into a static source.
function profileLayer(c){
 return ['ranks','likesBoard','shareBoard','activeBoard','pointsBoard','boardCycle','topGift','topStreak','vipBox','spotShow','lastCycle','lastRail','chatDock','giftFeed','chat','ticker','spot','last','lastFollow','lastGift','lastSub','lastShare','lastLike','welcome','entrance','subAlert','shareAlert','giftAlert','level','fanBadge','giftEntry','subEntry','subRank','randomRank','pointCard','giftCinema'].includes(c.type)
}
function showFace(c){
 return c.studio60?.viewerFace?c.studio60.viewerFace==='On':c.showAvatar===true
}
function face(f,slot,alias,x,y,size,primary,secondary='#ffffff',place=0){
 if(f.viewerFace!=='On'||!alias||['—','…','-'].includes(alias))return ''
 const shape=f.faceShape==='Tile'?'rect':f.faceShape==='Shield'?'shield':'round'
 const base=shape==='rect'?'M-23 -47H23Q47 -47 47 -23V23Q47 47 23 47H-23Q-47 47 -47 23V-23Q-47 -47 -23 -47Z':
  shape==='shield'?'M0 -48L45 -31L40 16L17 41L0 49L-17 41L-40 16L-45 -31Z':'M0 -48A48 48 0 1 1 0 48A48 48 0 1 1 0 -48'
 const key=Array.from(String(alias).replace(/^@/,'').trim()).find(v=>/[\p{L}\p{N}]/u.test(v))
 const letter=esc(Array.from(key?.toUpperCase()||'•')[0])
 const accent=/^#[a-f0-9]{6}$/i.test(primary)?primary:'#77ecfb'
 const edge=/^#[a-f0-9]{6}$/i.test(secondary)?secondary:'#ffffff'
 const z=(f.faceSize==='Compact'?.80:f.faceSize==='Large'?1.10:1)*size/100
 const fill=['#192436','#272340','#102b33','#33172c'][(key?.codePointAt(0)||0)%4]
 const order=place?`<g transform="translate(36 30)"><circle r="22" fill="${['','#ffd58d','#e2ecff','#eda57c'][place]||'#c4d4ea'}" stroke="#081122" stroke-width="4"/><text y="11" text-anchor="middle" style="font:900 32px Arial,sans-serif;stroke:none!important;fill:#101420!important">${place}</text></g>`:''
 return `<g data-face71="${Number(slot)||0}" data-shape71="${shape}" transform="translate(${x} ${y}) scale(${z})">
  <path d="${base}" stroke="#070c16" stroke-width="10" fill="${fill}"/>
  <path d="${base}" stroke="${edge}" stroke-width="5.5" opacity=".9" fill="none"/>
  <path d="${base}" pathLength="100" fill="none" stroke="${accent}" stroke-width="6" stroke-dasharray="28 7 16 11 30 8" stroke-linecap="round"/>
  <g data-initial71=""><path d="${base}" fill="${accent}" opacity=".12" transform="scale(.84)"/>
  <text text-anchor="middle" y="17" style="font:850 48px Outfit,Arial,sans-serif;stroke:none!important;fill:#fff!important">${letter}</text></g>
  <g data-photo71=""></g>${order}</g>`
}
// Called only by a trusted live host *after* rendering. Accept local still
// bytes, never a URL, never mutate config or fall through to remote requests.
const photos=new WeakMap()
async function placePhoto(el,file){
 const layer=el?.querySelector('[data-photo71]'),initial=el?.querySelector('[data-initial71]')
 if(!layer||!initial)return false
 const pending={};photos.set(el,pending)
 layer.replaceChildren();initial.removeAttribute('display')
 if(!(file instanceof Blob)||!file.size||file.size>360000||!['image/png','image/jpeg','image/webp'].includes(file.type))return false
 try{
  const bytes=new Uint8Array(await file.arrayBuffer())
  if(photos.get(el)!==pending)return false
  const type=bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71?'image/png':bytes[0]===255&&bytes[1]===216&&bytes[2]===255?'image/jpeg':
   String.fromCharCode(...bytes.subarray(0,4))==='RIFF'&&String.fromCharCode(...bytes.subarray(8,12))==='WEBP'?'image/webp':''
  if(type!==file.type)return false
  const bin=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})
  const im=new Image();im.referrerPolicy='no-referrer';im.src=bin
  await im.decode()
  if(!im.naturalWidth||Math.max(im.naturalWidth,im.naturalHeight)>1024||photos.get(el)!==pending||!el.isConnected)return false
  const svg=document.createElementNS('http://www.w3.org/2000/svg','image')
  const shape=el.dataset.shape71
  const cut=shape==='rect'?'inset(0% round 23%)':shape==='shield'?'polygon(50% 0%,96% 18%,91% 66%,66% 92%,50% 100%,34% 92%,9% 66%,4% 18%)':'circle(50%)'
  for(const [k,v] of Object.entries({x:-42,y:-42,width:84,height:84,preserveAspectRatio:'xMidYMid slice'}))svg.setAttribute(k,v)
  svg.style.clipPath=cut;svg.style.transformBox='fill-box'
  return await new Promise(resolve=>{
   let settled=false
   const finish=ok=>{
    if(settled)return
    settled=true;clearTimeout(timer)
    const attached=photos.get(el)===pending&&el.isConnected
    if(ok&&attached)initial.setAttribute('display','none')
    else svg.remove()
    resolve(ok&&attached)
   }
   const timer=setTimeout(()=>finish(false),2000)
   svg.onload=()=>finish(true);svg.onerror=()=>finish(false)
   layer.appendChild(svg);svg.setAttribute('href',bin)
  })
 }catch{return false}
}

function defaults(c){
 if(c.type==='ranks')c.studio60={...c.studio60,rankingBy:'Gift coins'}
 if(profileLayer(c)&&!c.studio60?.viewerFace)c.studio60={...c.studio60,viewerFace:'On'}
 const s=design.get(c.type)
 if(s&&s.first!==original&&s.key==='composition')c.studio60={...c.studio60,composition:s.first}
 return c
}
function fields(c,list,sel,num,str){
 const spec=design.get(c.type),id=c.type
 if(!spec)return
 if(profileLayer(c)){
  sel('viewerFace','Profile picture',['On','Off'],c.showAvatar?'On':'Off')
  sel('faceShape','Frame',['Round','Tile','Shield'])
  sel('faceSize','Picture size',['Standard','Compact','Large'])
 }
 if(id==='giftCinema'){
  sel('ratio','Output',['9:16','16:9'],c.vertical===false?'16:9':'9:16')
  num('minimum71','Minimum coins · total',0,0,99999999)
  num('duration71','Seconds on screen',5,1,15)
  num('cooldown71','Cooldown · seconds',2,0,300)
  sel('backlog71','While playing',['Queue','Skip new'])
  sel('visual71','Animation',['GOATIX effect','My silent file'])
  sel('fit71','File fit',['Contain','Cover'])
 }
 if(id==='ranks')sel('rankingBy','Rank viewers by',['Gift units','Gift coins','Best streak'])
 if(spec.key==='composition')sel('composition','Layout',spec.values,id==='giftCinema'?spec.first:original)
 else{const q=list.find(v=>v.key===spec.key);if(q)q.values=spec.values}
 if(spec.key==='shape'&&id!=='downGoal')sel('scoreStyle','Numbers',['Count','Remaining','Percent'])
 if(spec.key==='shape')num('flagCount','Flag posts',4,2,6)
 if(standings(c)){
  const league=id==='league'
  if(league){
   sel('tier','Sample division',tiers.slice().reverse(),'B3')
   num('slots','Fragments to promote',5,1,10)
   num('collected','Sample fragments',2,0,9)
   sel('readout','Points display',['Gap to +1','Collected','To promote','Percent'])
   sel('jewel','Fragment design',['Cut gems','Stars','Bars','Hearts'])
  }else{
   num('goalRank','Target place',10,1,999999)
   num('startRank','Sample prior place',36,1,999999)
   sel('readout','Points display',['Gap to next','Gap to target','To first','Percent'])
  }
  num('minutes','Test clock (min)',192,1,10080)
  sel('clockStyle','Countdown',['Hours & minutes','Minutes & seconds','Hidden'])
  sel('shield','Insignia',['Crest','Crown','Laurel','Simple','None'])
  sel('align','Read from',['Left','Right'])
  sel('surface','Plate',['Style','Open lettering'])
  sel('heading','Heading',['Show','Hide'])
  sel('showMeter',league?'Fragments':'Progress',['Show','Hide'])
  sel('showDelta',league?'Next fragment':'Points gap',['Show','Hide'])
  sel('showRank',league?'Division code':'Rank number',['Show','Hide'])
  sel('showTrack',league?'Promotion arrow':'Movement',['Show','Hide'])
  for(const [k,name] of [['badge','Rank'],['time','Clock'],['pips',league?'Fragments':'Progress'],['gap','Points']]){
   if(k!=='pips')num(k+'Size',name+' size (%)',100,75,120)
   sel(k+'Motion',name+' motion',['Style','Still','Breathe','Rise','Shimmer','Gleam'])
  }
 }
 if(['ranks','shareBoard','activeBoard','likesBoard','pointsBoard','boardCycle','collection'].includes(id)){
  sel('numbers','Values',['Total','Gap to top','Share of board'])
  sel('trimTitle','Title',['Show','Hide'])
 }
 if(['chat','ticker','chatDock','giftFeed'].includes(id)){
  sel('flow','Newest',['Top','Bottom'])
  sel('author','Sender',['Name and initial','Name only','Anonymous'])
 }
 if(['poll','prediction','roomScore','battle'].includes(id))sel('measure','Display',['Score','Percent','Difference'])
 if(['stats','count','watch','likeCount','commentCount','shareCount','giftCount'].includes(id))sel('digits','Numbers',['Short','Exact'])
 if(['playing','songQueue'].includes(id))sel('credit','Requested by',['Show','Hide'])
 if(['news','social','profile','playerCard'].includes(id))sel('anchor','Graphic side',['Left','Right'])
 if(['last','lastFollow','lastGift','lastSub','lastLike','lastShare','entrance','subAlert','shareAlert','welcome','spot'].includes(id))sel('aliasMark','Badge',['Event icon','Initial','Star'])
 if(['giftLoop','giftTrio','jar','tapRun'].includes(id))sel('scoreMode','Readout',['Count','Remaining','Percent'])
 if(id==='snow')sel('drift','Direction',['Across','Down','Reverse'])
}
const enhanced=(c)=>standings(c)&&chosen(c)!==original
const clamp=(x,min,max)=>Math.min(max,Math.max(min,x))
function init(c,d,f){
 if(!enhanced(c))return
 if(c.type==='league'){
  const g=Math.max(1,d.target)
  const start=tiers.indexOf(f.tier),carry=Math.floor(d.value/g)
  const frags=clamp(f.collected,0,f.slots-1)+carry
  d.level71=Math.min(tiers.length-1,start+Math.floor(frags/f.slots))
  d.units71=d.level71===tiers.length-1?f.slots:frags%f.slots
  d.value=d.level71===tiers.length-1?g:d.value%g
 }else{d.value=clamp(d.value,1,999999);if(d.value===1)d.target=0}
 d.round71=Date.now()+f.minutes*60000
}
const seconds=d=>Math.max(0,Math.ceil(((d.round71||0)-Date.now())/1000))
function clock(left,fine=false){
 const minutes=fine?Math.floor(left/60):Math.ceil(left/60)
 if(!left)return '00:00'
 const two=n=>String(n).padStart(2,'0')
 return fine?two(minutes)+':'+two(left%60):two(Math.floor(minutes/60))+'h '+two(minutes%60)+'m'
}
function move(c,d,f,amount,op,ok,stop){
 if(!enhanced(c))return false
 if(op==='time'){d.round71=Date.now()+f.minutes*60000;return ok('Local clock restarted')}
 if(!seconds(d))return stop('Time’s up · restart the local clock')
 const goal=Math.max(1,d.target),next=tiers.length-1
 if(c.type==='league'){
  if(op==='back'){
   if(!d.units71&&!d.level71)return stop('First division')
   if(d.level71===next){d.level71--;d.units71=f.slots-1;d.value=0}
   else if(d.units71)d.units71--
   else{d.level71--;d.units71=f.slots-1}
   return ok('Rehearsed a lost fragment')
  }
  if(d.level71===next)return stop('Highest demo division reached')
  if(op==='fragment')amount=goal-d.value
  if(op==='promote')amount=goal*(f.slots-d.units71)-d.value
  const sum=d.value+amount,won=Math.floor(sum/goal),newTotal=d.units71+won
  const climb=Math.floor(newTotal/f.slots)
  d.level71=Math.min(next,d.level71+climb)
  d.wave+=climb;d.units71=d.level71===next?f.slots:newTotal%f.slots
  d.success=!!won;d.value=d.level71===next?goal:sum%goal
  return ok((climb?'Promoted to ':'')+tiers[d.level71]+(d.level71===next?' · Top division':' · '+d.units71+'/'+f.slots+' fragments · '+(goal-d.value)+' points to +1'))
 }
 if(op==='drop'){d.value=Math.min(999999,d.value+1);d.target=Math.max(1,c.target);return ok('Rehearsed a drop to #'+d.value)}
 if(d.value<=1)return stop('First place · reset for another climb')
 if(op==='overtake')amount=d.target
 const step=Math.max(1,c.target),left=d.target-amount
 if(left>0)d.target=left
 else{
  d.value=Math.max(1,d.value-1-Math.floor(-left/step))
  d.target=d.value===1?0:step-(-left%step)
  d.success=true
 }
 return ok('Current place · #'+d.value+(d.value===1?' · Top spot':' · '+d.target+' points to climb'))
}
function timerRow(index,c,d){
 if(!enhanced(c))return null
 const f=atlas60.pref(c)
 if(f.clockStyle==='Hidden')return null
 return [index,d?.round71?seconds(d):60*f.minutes,f.clockStyle==='Minutes & seconds'?6:5]
}
function syncClock(root,d){
 const el=root?.querySelector('[data-round71]')
 if(!el||!d.round71)return
 const next=clock(seconds(d),el.dataset.round71==='6')
 if(next!==el.textContent)el.textContent=next
}
function tryButtons(c){
 if(!enhanced(c))return []
 return [...(c.type==='league'?[['fragment','+1 fragment'],['promote','Promote'],['back','−1 fragment']]:[['overtake','Overtake'],['drop','Drop a place']]),['time','Restart clock']]
}

// Layout thumbnails are stills from the same renderer as the output. Never
// duplicate the animated media player or fire an action in the picker.
function optionPanel(c,f,fs,field){
 const spec=design.get(c.type),take=k=>fs.find(x=>x.key===k)
 if(!spec||!take(spec.key))return ''
 const key=spec.key,values=spec.values,current=f[key],i=values.indexOf(current),t=typeFor(c)
 const originalArt=current===original,rank=standings(c)
 const core=fs.filter(a=>a.key!==key&&!['viewerFace','faceShape','faceSize'].includes(a.key))
 const carousel=values.map((name,n)=>{
  const cfg={...c,studio60:{...c.studio60,[key]:name}}
  const html=studio60.thumb(cfg,t,'swatch71x'+n)
  return `<button type="button" class="sample71" aria-pressed="${i===n}" aria-label="Layout · ${esc(name)}" data-look71="${n}" onclick="broadcast71.choose(${n})"><span class="art71" aria-hidden="true">${html}</span><span>${esc(name)}</span></button>`
 }).join('')
 const group=(title,keys,compact=false)=>`<details class="controls71" id="opt71_${keys[0]}"><summary>${title}</summary><div class="text71">${(compact?core.filter(a=>keys.includes(a.key)):keys.map(take).filter(Boolean)).map(field).join('')}</div></details>`
 const note=originalArt?'Original pack layout. Pick a new composition for its extra controls.':rank?c.type==='league'?'Sample data only. Rehearse a promotion by filling the fragments. The clock starts when a preview or source opens.':'Sample data only. Each position uses the same points gap, so distance to first is an estimate.':''
 let controls=''
 const extraVisible=x=>x.key==='anchor'&&current==='Badge stack'||x.key==='aliasMark'&&current==='Quote card'||x.key==='credit'&&c.type==='playing'&&!['Turntable','Now & next'].includes(current)?false:x.key==='flagCount'?current==='Flag posts':x.key==='scoreStyle'?['Finish line','Liquid tube','Flag posts'].includes(current):true
 if(rank&&!originalArt){
  const keys=c.type==='league'?['tier','minutes','slots','collected','readout','step']:['goalRank','startRank','readout','step','minutes']
  controls=keys.map(take).map(field).join('')+
   group('On screen',['clockStyle','heading','showMeter','showDelta','showRank','showTrack','shield','align','surface','jewel'])+
   group('Text & motion',['badgeSize','badgeMotion','timeSize','timeMotion','gapSize','gapMotion','pipsMotion'])
 }else {
  const extensions=['digits','measure','trimTitle','numbers','scoreMode','author','flow','anchor','credit','aliasMark','drift']
  controls=core.filter(extraVisible).filter(x=>rank?x.key==='step':!originalArt||!extensions.includes(x.key)).map(field).join('')
 }
 return `<div class="opts60" data-reel71="${key}">
  <div class="picker71"><div class="head71">${field(take(key))}<div><button type="button" class="arrange71" aria-haspopup="dialog" aria-label="Compare all ${values.length} layouts" onclick="broadcast71.sheet(this)">All ${values.length}</button><button type="button" title="Previous layout" aria-label="Previous layout" onclick="broadcast71.turn(-1)">‹</button><button type="button" title="Next layout" aria-label="Next layout" onclick="broadcast71.turn(1)">›</button></div></div>
  <div class="reel71" role="group" aria-label="Preview layouts" onkeydown="broadcast71.key(event)">${carousel}</div></div>
  ${take('viewerFace')?group('Viewer pictures',['viewerFace','faceShape','faceSize']).replace('</details>','<small>Initials in rehearsal. A profile photo requires an authorised viewer event. No photos are saved.</small></details>'):''}
  ${note?'<small class="note71">'+note+'</small>':''}${controls}
 </div>`
}
const narrow=matchMedia('(max-width:1020px)')
narrow.addEventListener('change',()=>alignCurrent())
function alignCurrent(){
 const root=$('customWidget')?.querySelector('.opts60'),stage=document.querySelector('#widgetHub .stagePanel')
 if(!root||!stage)return
 const reel=document.querySelector('#widgetHub .picker71')
 if(!reel)return
 if(narrow.matches&&reel.parentElement!==stage)stage.querySelector('.testLine').after(reel)
 else if(!narrow.matches&&reel.parentElement!==root)root.prepend(reel)
 const bar=reel.querySelector('.reel71'),item=bar?.querySelector('[aria-pressed=true]')
 if(bar&&item)bar.scrollLeft=Math.max(0,item.offsetLeft-(bar.clientWidth-item.offsetWidth)/2)
}
function choose(i){
 const sel=document.querySelector('.head71 select'),button=document.querySelector('[data-look71="'+i+'"]')
 if(!sel||!button||i<0||i>=sel.options.length)return
 if(sel.selectedIndex!==i){
  sel.selectedIndex=i
  sel.dispatchEvent(new Event('change',{bubbles:true}))
 }
 document.querySelector('[data-look71="'+i+'"]')?.focus({preventScroll:true})
 alignCurrent()
}
function turn(step){
 const sel=document.querySelector('.head71 select')
 if(sel)choose((sel.selectedIndex+step+sel.options.length)%sel.options.length)
}
function key(e){
 if(!e.target.closest('.sample71'))return
 const nav={ArrowLeft:-1,ArrowRight:1}
 if(nav[e.key]){e.preventDefault();turn(nav[e.key])}
}
function refresh(el,c){
 const box=el.closest('.opts60')||document.querySelector('#customWidget .opts60')
 if(!box)return
 const open=Array.from(box.querySelectorAll('details[open]'),n=>n.id)

 document.querySelector('#widgetHub .stagePanel .picker71')?.remove()
 box.outerHTML=atlas60.options(c)
 for(const id of open){const d=document.getElementById(id);if(d)d.open=true}
 document.querySelector('[data-setting="'+el.dataset.setting+'"]')?.focus({preventScroll:true})
 alignCurrent()
 if(c.type==='league'){
  const title=document.querySelector('#customWidget label[for=wTarget]')
  if(title)title.textContent=enhanced(c)?'Points per fragment':'Points to promote'
 }
 const test=document.querySelector('.atlasTry')
 if(test&&standings(c))test.outerHTML=atlas60.testBar(c)
}
function visual(c,name){
 return name===keyFor(c)||['viewerFace','faceShape','faceSize','numbers','trimTitle','scoreStyle','flagCount','digits','aliasMark','measure','author','flow','anchor','credit','scoreMode','drift','showRank','showDelta','showMeter','showTrack','heading','shield','align','surface','jewel','readout','clockStyle','goalRank','startRank'].includes(name)||/^(?:badge|time|gap|pips)(?:Size|Motion)$/.test(name)
}

function sheet(start){
 const root=start.closest('#widgetHub')
 if(!root||root.querySelector('.sheets71'))return
 const c=widgetConfig,t=typeFor(c),spec=design.get(c.type)
 if(!spec)return
 const menu=document.createElement('dialog')
 menu.className='sheets71';menu.setAttribute('aria-labelledby','title71')
 menu.dataset.back='Game'
 const on=chosen(c)
 const compare=spec.values.map((name,i)=>{
  const cfg={...c,studio60:{...c.studio60,[spec.key]:name}}
  const preview=studio60.thumb(cfg,t,'boardLook71n'+i)
  return `<button type="button" data-select71="${i}" aria-pressed="${on===name}"><span class="shot71" aria-hidden="true">${preview}</span><span><b>${esc(name)}</b><i>${on===name?'Selected':'Try layout'}</i></span></button>`
 }).join('')
 menu.innerHTML=`<header><div><h2 id="title71">${esc(t.name)} layouts</h2><button type="button" id="exit71" autofocus>Close</button></div>
 <div><small>Same style · ${spec.values.length} layouts</small><div class="mat71" role="group" aria-label="Preview backdrop">
 ${['Game','Dark','Light'].map(x=>`<button type="button" data-bg71="${x}" aria-pressed="${x==='Game'}">${x}</button>`).join('')}</div></div></header>
 <div class="posters71">${compare}</div>`
 root.appendChild(menu)
 menu.onclose=()=>{
  menu.remove()
  if(start.isConnected)start.focus({preventScroll:true})
 }
 menu.addEventListener('click',e=>{
  const action=e.target.closest('button')
  if(!action){if(e.target===menu)menu.close();return}
  if(action.id==='exit71')menu.close()
  else if(action.dataset.bg71){
   menu.dataset.back=action.dataset.bg71
   menu.querySelectorAll('[data-bg71]').forEach(el=>el.setAttribute('aria-pressed',el===action))
  }else if(action.hasAttribute('data-select71')){
   const result=Number(action.dataset.select71)
   menu.onclose=null
   menu.close()
   menu.remove()
   choose(result)
  }
 })
 menu.showModal()
}

/* Shared drawing primitives. Every path is on the same 640-unit artboard as
   the existing packs. Stroke and highlights stay inside the source bounds. */
const css=`
@keyframes bcLustre{0%,100%{opacity:1}48%{opacity:.82}}
@keyframes bcFlare{0%,100%,63%{filter:brightness(1)}75%{filter:brightness(1.22)}88%{filter:brightness(1)}}
@keyframes bcFloat{0%,100%{transform:translateY(.75px)}52%{transform:translateY(-3.5px)}}
@keyframes bcScale{0%,100%{transform:scale(.99)}50%{transform:scale(1.019)}}
@keyframes bcGlint{0%{stroke-dashoffset:12}100%{stroke-dashoffset:-118}}
@keyframes bcTilt{0%,100%{transform:rotate(-2deg)}54%{transform:rotate(2.8deg)}}
@keyframes bcMeter{0%{transform:scaleX(.2);opacity:.42}100%{transform:scaleX(1);opacity:1}}
@keyframes bcChase{0%{transform:translateX(-8px);opacity:.1}52%{opacity:1}100%{transform:translateX(0);opacity:1}}
@keyframes bcSpark{0%,100%{transform:scale(.62) rotate(11deg);opacity:.4}45%{transform:scale(1) rotate(0deg);opacity:1}}
@keyframes bcPress{0%{transform:scale(.88)}62%{transform:scale(1.035)}100%{transform:scale(1)}}
@keyframes bcDrift{0%{transform:translate(var(--a71));opacity:0}14%,85%{opacity:.94}100%{transform:translate(var(--b71));opacity:0}}
@keyframes bcRotor{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.gxAt60 .fixed71,.gxAt60 .fixed71 *{animation:none!important}
@media(prefers-reduced-motion:no-preference){
.gxAt60.running60 .drift60{animation-name:bcDrift;animation-timing-function:linear}
.gxAt60.running60 .lustre60{animation-name:bcLustre}
.gxAt60.running60 .soft60{animation-name:bcFloat}
.gxAt60.running60 .flare60{animation-name:bcFlare}
.gxAt60.running60 .live60{animation-name:bcScale}
.gxAt60.running60 .glint60{animation-name:bcGlint;animation-timing-function:linear}
.gxAt60.running60 .lean60{animation-name:bcTilt}
.gxAt60.running60 .wink60{animation-name:bcSpark}
.gxAt60.running60 .rotor60{animation-name:bcRotor;animation-timing-function:linear}
.gxAt60.fired60 .gain60{transform-origin:left center;animation:bcMeter calc(.48s * var(--pace60,1)) ease-out both}
.gxAt60.fired60 .chase60{animation:bcChase calc(.39s * var(--pace60,1)) ease-out var(--lag60,0s) both}
.gxAt60.fired60 .press60{animation:bcPress calc(.50s * var(--pace60,1)) ease-out both}
}
`
function render(c,d,t,u,helpers){
 const {sid,tightNumber,T,unboxed,group,map,path,circle,oval,panel,line,mirror,shine,a,b,ink,paper,scoreInk,detail,bed,badgeFace,on,paint,gold,foil,cv,mv,gv,ov,C,M,G,N,R,mini,grad,luminance,contrast,emblemAt,hair,asset,portrait,flower,crown,coin,avatar}=u
 const {k,id,f,p,run,fire,pace,pix,angle,scale,colour,back,dark,white,ringInk,num,head,v,target,r,pct,person,P,tag,mid,clear,stroke,arc,shinePath,lens,tab,strip,cap,capValue,pip,rail,dot,gem,stamp,symbols,icon,crest,round,tile,write,indicator,dial}=helpers
 const key=keyFor(c),mode=f[key],codes=design.get(id)?.values
 if(!mode||mode===original||!codes?.includes(mode))return false
 if(key==='shape'&&!['Flag posts','Finish line','Liquid tube'].includes(mode))return false
 if(key==='clock'&&!['Flip clock','Lap timer'].includes(mode))return false
 if(key==='layout'&&!['Turntable','Now & next'].includes(mode))return false
 const index=codes.indexOf(mode),league=id==='league'
 const primary=contrast(a,paper)>=2.2?a:scoreInk,secondary=contrast(b,paper)>=2.1?b:ringInk
 const safeType=contrast(scoreInk,paper)>=3.5?scoreInk:ringInk
 const punch=luminance(a)>.21?'#0b1120':'#fcfdff'
 const hairline=(d,z=1.5)=>path(d,'none',stroke(ringInk,z,.32))
 const chip=(x,y,w,h,paint)=>panel(x,y,w,h,paint,pix?1:angle?4:Math.min(h*.45,14))
 const glint=(route,fill=white,width=2.4,pause=4.6)=>P('glint',path(route,'none',stroke(fill,width,.88)+' pathLength="100" stroke-dasharray="10 120"'),pause)
 const lit=(x,y,z=1,col=white,wait=0)=>group(x,y,z,P('wink',dot(0,0,1,col),3.7,wait))
 const pins=(x,y,n,col=a)=>map(n,i=>P('dim',group(x+12*i,y,1,pix?panel(-3,-3,6,6,col,0):angle?path('M-3 5L0 -5H5L2 5Z',col):circle(0,0,3.2,col)),2.8,-.5*i))
 let idn=0
 const g=(values,axis='v')=>grad('bcast'+(++idn),values,axis)
 const coat=g([white,a,a,b,a].join(' '),'h')
 const steel=g((G&&gv===1?'#fff8c8 #fad77d #9e6028 #fff4b6 #fdba3b':C?'#ffffff #ffd9eb '+a+' #ffffff '+b:M&&mv!==2?'#f7f9fd #b0b6c4 #70778a #e6ebf4 #8a90a8':'#fcfdff #b1d0f0 #627894 #e4efff #a7c8e7'))
 const metal=g(white+' '+a+' '+b+' '+a+' '+white,'r')
 const glaze=g(paper+' '+paper+' '+a,'r')
 const style=cv||gv||ov||(M?mv:0)||1
 const metallic=gv===1?gold:cv===2?'#fff0ac':steel
 const padInk=(x,y,s,z,w,align='middle',col=ringInk,ext='')=>T(x,y,s,z,w,align,col,'style="--outline:transparent;stroke-width:0!important;font-variant-numeric:tabular-nums" '+ext)
 const knock=(x,y,s,z,w,align='middle',col=white,ext='')=>T(x,y,s,z,w,align,col,'style="--outline:#080b18;stroke-width:.113em!important;paint-order:stroke;stroke-linejoin:round;font-variant-numeric:tabular-nums" '+ext)
 const baseLabel=(s=head)=>clear(27,47,s,40,550,'start')
 const flick=(route)=>line(route,a,4,.96)+glint(route,white,2)
 const rim=(x,y,z,ratio=1,cc=a)=>circle(x,y,z,paper,stroke(ringInk,2,.65))+circle(x,y,z-5,'none',stroke(ringInk,3,.18))+arc(x,y,z-5,ratio,cc,6)
 const medallion=(x,y,size,what)=>group(x,y,size/100,rim(0,0,48,1)+group(0,0,.96,what)+lit(33,-32,.65))
 const glyph=(val,fill=a)=>path(symbols[val]||symbols.rise,'none',stroke(fill,5))
 const sig=(event,fill=a)=>glyph(({Subscribe:'star',Viewers:'eye',Join:'follow',Level:'rise',Gift:'gift',Like:'heart',Follow:'follow',Share:'share',Chat:'chat',Points:'star'})[event]||'rise',fill)
 const playEvent=event=>event==='Any'?d.what||'Follow':event
 const inset=(x,y,w,h)=>bed(x,y,w,h,true)
 const lineTile=(i,selected)=>group(0,0,1,tab(-20,-20,40,40,selected?a:paper)+mid(0,10,i+1,29,34,selected?punch:ringInk))
 // The four studios have different silhouettes, not a single recoloured shield.
 function profile(s=style){
  if(C)return ['','M-59 -38Q-59 -59 -35 -59H36Q59 -59 59 -38V5Q59 39 0 64Q-59 39 -59 5Z','M0 -48C20 -72 64 -56 57 -26C81 -5 60 27 43 28C36 55 12 53 0 63C-12 53 -36 55 -43 28C-60 27 -81 -5 -57 -26C-64 -56 -20 -72 0 -48Z','M-60 -39H-48V-51H-23V-60H23V-51H48V-39H60V23H48V37H34V49H15V60H-15V49H-34V37H-48V23H-60Z','M0 -66L20 -46L55 -44L61 -12L48 25L0 65L-48 25L-61 -12L-55 -44L-20 -46Z'][s]
  if(M)return ['','M-56 -45H-41V-54H41V-45H56V36H32V50H9V61H-9V50H-32V36H-56Z','M-55 -32L-28 -56H53V27L18 58H-55Z','M0 -57A57 57 0 1 1 0 57A57 57 0 1 1 0 -57','M-51 -51H57L45 31L-14 59L-57 34Z'][s]
  if(G)return ['','M0 -64L23 -50L62 -45L53 24L0 67L-53 24L-62 -45L-23 -50Z','M-65 -13L-33 -54H57L49 17L8 59H-25L-53 25Z','M-64 -33L-17 -57H52L63 -35L45 23L0 62L-39 34Z','M-54 -28L0 -61L54 -28V32L0 64L-54 32Z'][s]
  return ['','M-58 -34H-46V-47H-28V-58H28V-47H46V-34H58V28H45V43H23V57H-23V43H-45V28H-58Z','M-57 20Q-80 -33 -27 -53Q33 -71 59 -21Q78 28 18 52Q-31 73 -57 20Z','M-60 -23L-29 -55H32L60 -27V22L20 58H-22L-60 22Z','M-57 -32L11 -60H61L42 21L-10 60L-51 29Z'][s]
 }
 function frond(x,y,z=1,accent=metallic){
  const branch=line('M-8 53Q-69 30 -58 -28',accent,2.5)
  const leaf=path('M0 0Q-16 -3 -19 -25Q-1 -19 0 0Z',accent)+path('M0 0Q9 -9 8 -19Q-6 -12 0 0Z',accent)
  return group(x,y,z,mirror(branch+[[-18,48,-48],[-32,37,-36],[-44,23,-23],[-53,6,-10],[-57,-11,3],[-58,-26,15]].map(([i,j,a],n)=>group(i,j,.87-n*.033,leaf,a)).join('')))
 }
 function wings(s=1){
  const lineA=pix?'M31 -23H92V-7H83V4H69V15H57V26H33Z':C?'M26 -16C70 -10 82 -45 96 -23Q104 -3 81 0Q83 17 62 18Q58 30 30 27Z':M?'M20 -19L91 -25L51 25L16 19Z':'M23 -29H64L103 -41L77 -5L81 -4L63 16H65L47 33H23Z'
  const detail=pix?'M43 -11H76M41 0H63M41 11H52':C?'M48 -1Q69 -4 78 -15M44 13L65 6':'M41 -15L79 -21L58 -2L48 2M42 16L64 4'
  return group(0,0,s,mirror(path(lineA,paper,stroke(dark,5,.8))+path(lineA,metallic,stroke(white,1.4,.92))+line(detail,a,4.5)+path(detail,'none',stroke(dark,1.1,.5))+glint(lineA,white,2.7,5)))
 }
 function seal(x,y,z,core,opt='Crest',side=false,spark=true){
  const outline=profile(),frameless=opt==='None'
  const outer=opt==='Simple'?circle(0,0,55,paper,stroke(a,3)):frameless?'':path(outline,paper,stroke(dark,6,.88))+path(outline,metallic,stroke(a,2))+group(0,0,.89,path(outline,paper,stroke(ringInk,3,.68)))+group(0,0,.81,path(outline,glaze,'opacity=".48"')+path(outline,'none',stroke(a,2,.67)))+group(0,0,.98,glint(outline,white,2.9,6.1))
  const inset=opt==='Crown'?group(0,-57,.49,crown):opt==='Laurel'?frond(0,0,1.16):opt==='Crest'&&!M?group(0,47,.36,gem(0,0,.88)):''
  return group(x,y,z,(!frameless&&side&&opt!=='Simple'?wings():'' )+outer+inset+core+(spark&&!frameless?lit(-40,-42,.62,white,-1.1):''))
 }
 const jewel=(x,y,z,full,art='Cut gems')=>{
  const cut=art==='Hearts'?symbols.heart:art==='Stars'?symbols.star:pix?'M-22 -9H-12V-19H12V-9H22V8H12V18H-12V8H-22Z':'M0 -23L22 0L0 23L-22 0Z'
  const body=art==='Bars'?tab(-19,-14,38,28,full?a:ringInk,full?1:.21):path(cut,full?metal:paper,stroke(full?primary:ringInk,3,full?1:.45))+(full?path('M-12 0L0 -12L12 0L0 11Z',a)+line('M-11 0L0 -11L9 -2',white,2.3,.95)+path('M-12 0H12L0 12Z',dark,'opacity=".24"'):'')
  return group(x,y,z,body)
 }
 const strokes=(x,y,w,amt,begin=0)=>map(amt,i=>group(x+(amt===1?w/2:w*i/(amt-1)),y,1,line('M0 -4V4',i>begin?ringInk:a,1.9,.6)))
 const isAwarded=!!(fire&&d.success)

 if(standings(c)){
  const top=league?d.level71===tiers.length-1:v<=1,div=league?tiers[d.level71]||f.tier:'#'+v
  const left=clamp(league?target-v:d.target,0,9999999),slots=league?f.slots:10
  const owned=league?d.units71:Math.round((1-left/Math.max(1,c.target))*10)
  const fraction=top?1:clamp(league?v/target:1-left/Math.max(1,c.target),0,1)

  const toTop=left+(league?(slots-1-d.units71)*target:Math.max(0,v-2)*c.target)
  const delta=f.startRank-v,rankUp=league?'→ '+(tiers[d.level71+1]||'S'):delta===0?'—':(delta>0?'↑ ':'↓ ')+num(Math.abs(delta))
  const aim=league?(top?'Top division':'Next '+tiers[d.level71+1]):v<=f.goalRank?'Top '+num(f.goalRank):'Aim #'+num(f.goalRank)
  const progress=league?num(v)+' / '+num(target):'#'+v,deltaLine=top?'No gap':league?
   f.readout==='To promote'?num(toTop)+' to '+tiers[d.level71+1]:f.readout==='Collected'?progress:f.readout==='Percent'?Math.round(fraction*100)+'% to +1':num(left)+' for +1':
   f.readout==='To first'?num(toTop)+' to #1':f.readout==='Gap to target'?(v<=f.goalRank?'In top '+num(f.goalRank):num(left+Math.max(0,v-f.goalRank-1)*c.target)+' to #'+f.goalRank):f.readout==='Percent'?Math.round(fraction*100)+'% closer':num(left)+' to #'+(v-1)
  const data=top?(league?'Top division':'First place'):deltaLine
  const label=league&&head==='Division B'?'League':head,open=f.surface==='Open lettering'
  const options={Breathe:'live',Rise:'soft',Shimmer:'lustre',Gleam:'flare'}
  const animated=(part,body,usual='')=>{
   const effect=f[part+'Motion'],name=effect==='Still'?'':options[effect]||usual
   const inside=name?P(name,body,4.5,part==='gap'?-.77:-1.3):body
   return `<g data-detail71="${part}" class="${effect==='Still'?'fixed71':''}">${inside}</g>`
  }
  const slab=(x,y,w,h)=>open?'':bed(x,y,w,h)
  const text=(x,y,s,z,w,align='middle',col=ringInk,loose=false,ext='')=>(open||loose?knock:padInk)(x,y,(G||mv===1||ov===4)?String(s).toUpperCase():s,z,w,align,open||loose?white:col,ext)
  const rank=(x,y,z,side=false)=>{
   const core=f.showRank==='Show'?(f.shield==='None'?knock:padInk)(0,13,div,(league?47:v>99?36:40)*f.badgeSize/100,86,'middle',f.shield==='None'?white:ringInk):group(0,0,.61,badgeFace)
   return f.showRank==='Hide'&&f.shield==='None'?'':animated('badge',P(isAwarded?'press':'in',seal(x,y,z,core,f.shield,side,f.badgeMotion!=='Still')),'soft')
  }
  const gap=(x,y,z,w,align='middle',loose=false)=>f.showDelta!=='Hide'?animated('gap',P('chase',text(x,y,data,z*f.gapSize/100,w,align,safeType,loose))+(f.gapMotion==='Gleam'?glint('M'+(x-(align==='middle'?w/2:align==='end'?w:0))+' '+(y+6)+'h'+w,a,2):'')):''
  const time=(x,y,z,w,align='middle',loose=false)=>{
   if(f.clockStyle==='Hidden')return ''
   const fine=f.clockStyle==='Minutes & seconds',s=seconds(d)
   return animated('time',text(x,y,clock(d.round71?s:f.minutes*60,fine),z*f.timeSize/100,w,align,ringInk,loose,'data-round71="'+(fine?6:5)+'"'))
  }
  const title=(x,y,z,w,align='middle',loose=false)=>f.heading==='Hide'?'':text(x,y,label,z,w,align,ringInk,loose)
  const arrow=(x,y,z,w,align='middle',loose=false)=>f.showTrack==='Hide'?'':text(x,y,top?'TOP':rankUp,z,w,align,contrast(a,paper)>3?a:ringInk,loose)
  const bar=(x,y,w,h=10)=>f.showMeter==='Hide'?'':animated('pips',P('gain',rail(x,y,w,h,fraction,league?0:12,primary)))
  const pips=(x,y,w,z=1,loose=false)=>{
   if(f.showMeter==='Hide')return ''
   if(!league)return bar(x,y-7,w,14)
   const step=w/slots,s=Math.min(z,step/52)
   return animated('pips',map(slots,i=>{
    const px=x+(i+.5)*step
    const art=jewel(px,y,s,i<owned,f.jewel)+(i===owned?lit(px,y,s*.7,primary):'')
    return isAwarded&&i===owned-1?P('press',art):art
   }))
  }
  const direction=(s)=>{
   if(f.align!=='Right')return s
   // Reverse the geometry and preserve readable left-to-right text.
   const upright=s.replace(/<text ([^>]+)>/g,(all,attrs)=>{
    const x=Number(attrs.match(/(?:^|\s)x="(-?[\d.]+)"/)?.[1]||0)
    return '<text transform="translate('+(2*x)+' 0) scale(-1 1)" '+attrs.replace(/text-anchor="(start|end)"/,(_,v)=>'text-anchor="'+(v==='end'?'start':'end')+'"')+'>'
   })
   return '<g transform="translate(640 0) scale(-1 1)">'+upright+'</g>'
  }
  const result=(height,s)=>write(height,direction(s))
  if(!league){
   const track=(x,y,w)=>f.showMeter==='Hide'?'':animated('pips',hairline(`M${x} ${y}h${w}`,10)+line(`M${x} ${y}h${w*fraction}`,a,10)+strokes(x,y,w,9,8*fraction)+group(x+w*fraction,y,.45,gem(0,0)))
   if(mode==='Pace board'){
    const tracers=map(3,i=>path(`M${200+i*16} 22h10l-9 12h-10z`,i===1?b:a))
    result(195,slab(62,26,569,147)+rank(119,96,1.07,true)+tracers+title(226,72,32,194,'start')+time(581,70,29,141,'end')+gap(226,127,45,229,'start')+arrow(580,126,38,96,'end')+track(222,144,350))
   }else if(mode==='Rank pin'){
    result(436,rank(320,134,1.74,true)+arrow(566,101,42,111,'middle',true)+title(320,279,42,480,'middle',true)+slab(64,305,512,106)+gap(108,362,39,228,'start')+time(522,358,31,159,'end')+track(117,383,402))
   }else if(mode==='Split ahead'){
    result(158,slab(15,12,231,128)+slab(264,12,362,128)+rank(92,77,.82)+arrow(196,88,36,68)+title(299,62,26,125,'start')+time(586,62,27,141,'end')+gap(300,109,43,267,'start')+track(304,121,262))
   }else if(mode==='Vertical climb'){
    const points=[Math.max(1,v-1),v,v+1]
    result(525,title(317,44,42,390,'middle',true)+slab(99,65,442,364)+hairline('M186 110V364',3)+map(3,i=>{
     const y=143+101*i,is=i===1
     return is?rank(186,y,1.08)+gap(282,y+16,41,205,'start'):line('M160 '+y+'h56',a,3)+text(233,y+13,i?'#'+points[i]:top?'First':'#'+points[i],37,104,'start')+(i?arrow(478,y+13,32,94,'end'):text(480,y+12,aim,27,130,'end',safeType))
    })+track(173,386,290)+time(320,485,39,300,'middle',true))
   }else result(110,rank(86,52,.72)+title(146,44,32,178,'start',true)+arrow(427,45,29,92,'end',true)+time(598,45,30,151,'end',true)+gap(145,91,38,241,'start',true)+track(405,78,194))
  }else if(mode==='Wing crest'){
   const spines=map(3,i=>path(`M${177+23*i} 155h28l-11 ${23-4*i}h-28z`,i===1?a:b))
   result(197,spines+slab(101,27,530,142)+rank(126,97,1.11,true)+title(248,75,32,116,'start')+arrow(404,75,29,85)+time(581,74,26,127,'end')+pips(244,112,174,.65)+gap(586,126,36,156,'end')+bar(252,142,320,9))
  }else if(mode==='Sprint line'){
   result(113,rank(61,55,.72)+title(129,44,31,133,'start',true)+arrow(329,44,28,109,'middle',true)+time(595,45,29,169,'end',true)+pips(118,79,209,.71)+gap(599,94,38,238,'end',true)+bar(125,54,467,5))
  }else if(mode==='Laurel cup'){
   result(344,group(320,120,1.66,frond(0,0,1.09,metallic))+rank(320,114,1.26)+flick('M58 123H157M488 123H582')+title(102,102,29,166,'middle',true)+time(533,104,29,164,'middle',true)+slab(57,218,526,106)+pips(97,266,167,.56)+gap(353,281,37,162)+arrow(500,279,30,86)+bar(111,299,418,8))
  }else if(mode==='Vertical pennant'){
   const banner=pix?'M141 26H499V431H453V462H390V490H350V514H289V490H250V462H187V431H141Z':'M134 32H506L476 430L320 519L164 430Z'
   const weave=path(banner,paper,stroke(dark,7))+path(banner,'none',stroke(metallic,4))+glint(banner)+path('M133 29H505L320 294Z',white,'opacity=".06"')
   result(541,(open?'':weave+flick('M104 26H536'))+title(320,91,40,240)+rank(320,198,1.27,true)+pips(201,314,238,.8)+gap(320,381,48,257)+bar(206,401,228)+time(320,441,30,179)+arrow(320,480,26,95,'middle',true))
  }else if(mode==='Astrolabe'){
   const cy=201,B=169
   const stars=map(48,i=>group(320,cy,1,line(`M0 -${B+10}v${i%6?5:12}`,i%6?ringInk:a,i%6?1.5:4,i%6?.51:.95),i*7.5))
   const constellation=animated('pips',arc(320,cy,B,1,ringInk,4)+arc(320,cy,B,fraction,coat,10)+stars+group(320,cy,1,lit(0,-B,.83),360*fraction))
   result(494,(open?'':circle(320,cy,158,paper,stroke(a,2,.65)))+(f.showMeter==='Hide'?'':constellation)+time(320,105,27,159)+rank(320,194,1.04)+pips(224,291,192,.68)+title(320,340,26,137)+arrow(560,212,38,118,'middle',true)+gap(320,458,53,418,'middle',true))
  }else if(mode==='Climb ladder'){
   const level=d.level71||0
   const ladder=map(3,i=>{
    const n=level+1-i
    if(!tiers[n])return ''
    const y=93+137*i
    return i===1?slab(90,y-62,468,124)+rank(180,y,1.1)+pips(278,y-24,215,.67)+gap(385,y+39,41,213):group(180,y,.68,seal(0,0,1,padInk(0,11,tiers[n],42,84),f.shield,false,false))+text(278,y+11,i?'Previous':'Next division',35,270,'start',ringInk,true)
   })
   result(480,(f.showRank==='Hide'?'':flick('M180 69v330'))+title(53,39,33,275,'start',true)+time(582,39,32,178,'end',true)+(f.showRank==='Hide'?slab(90,168,468,124)+pips(202,211,236,.67)+gap(320,272,43,341):ladder)+bar(101,441,307,12)+arrow(487,457,33,101,'middle',true))
  }else if(mode==='Duel ribbon'){
   const bands=group(320,100,1,mirror(path('M83 -62H304L273 -5L308 52H81Z',paper,stroke(primary,3))+line('M97 -50H286',a,3)+glint('M97 -50H286')+line('M98 40H283',b,3)))
   result(217,(open?'':bands)+rank(320,100,1.43)+title(138,86,34,172)+time(134,128,30,158)+gap(496,90,34,164)+pips(408,121,174,.57)+bar(118,192,322)+arrow(504,205,30,108,'middle',true))
  }else if(mode==='Crystal vault'){
   const pieces=map(5,i=>{const x=320+(i-2)*75;return group(x,136+Math.abs(i-2)*31,1-i*.07,path('M-17 -24L0 -69L18 -24L9 23H-9Z',metal,stroke(white,1.6,.88))+path('M0 -69V22L18 -24Z',a,'opacity=".78"')+lit(0,-62,.68,white,-i*.59),19*(i-2))})
   result(412,pieces+rank(320,151,1.4)+slab(69,228,502,160)+title(113,276,32,181,'start')+time(527,276,31,158,'end')+pips(108,315,200,.68)+gap(531,329,41,191,'end')+bar(116,353,408,11)+arrow(539,138,33,106,'middle',true))
  }else if(mode==='Race ticket'){
   result(180,slab(11,14,201,149)+slab(220,14,413,149)+rank(113,84,.94)+title(258,61,29,167,'start')+time(588,61,28,137,'end')+gap(259,114,43,227,'start')+arrow(578,111,34,89,'end')+pips(248,139,186,.48)+bar(453,133,118,9))
  }else{
   result(366,rank(320,124,1.65,true)+title(320,263,41,398,'middle',true)+gap(320,320,44,243,'middle',true)+pips(35,301,146,.56)+time(526,313,28,161,'middle',true)+arrow(520,129,40,143,'middle',true)+bar(157,346,326,10))
  }
  return true
 }

 // Goals use a live endpoint on a scale or a rising, clipped liquid surface.
 const metric=(count,limit,mode=f.scoreMode)=>mode==='Remaining'?num(limit-count)+' left':mode==='Percent'?Math.round(clamp(count/Math.max(1,limit),0,1)*100)+'%':num(count)+' / '+num(limit)
 const finish=(x,y,size,done=false)=>group(x,y,size,line('M-12 -25V25',ringInk,4)+path('M-10 -24Q1 -31 14 -21L30 -24V-1Q20 6 8 0L-11 0Z',done?metallic:coat)+line('M-11 -23L14 -21L28 -23',white,1))
 const checked=(x,y,width)=>map(12,j=>panel(x+width*j/12,y+(j%2?0:6),width/12,6,j%3?a:b,0,.54))
 const victory=(x,y)=>isAwarded?P('fire',map(12,i=>group(x,y,1,line('M0 -37V-47',i%2?a:b,3),i*30))):''
 const pointer=(x,y)=>group(x,y,.8,P('soft',path('M-10 -20H10L0 -5Z',primary,stroke(paper,2)),2.75))
 if(k==='goal'||k==='challenge'){
  const down=id==='downGoal',meter=down?1-r:r,points=down?num(target-v)+' left':metric(v,target,f.scoreStyle),caption=down?f.metric+' · '+head:head
  const stampAt=(x,y,z)=>{
   const inside=id==='coinsGoal'?coin:id==='train'?path('M-18 5L7 -31L3 -6H20L-6 32L-2 5Z',coat):['milestone','customGoal'].includes(id)?finish(-7,0,.8):sig(down?f.metric:t.event,primary)
   return ['gifts','challenge'].includes(id)?asset(x,y,z,inside):medallion(x,y,z,inside)
  }
  if(mode==='Finish line'){
   const x=132,m=409
   const track=line('M132 99H540',ringInk,20,.18)+P('gain',line('M132 99h'+(m*meter),coat,20,.91))+strokes(138,99,399,21,meter*21)+glint('M132 91h'+(m*meter),white,2.4)
   write(158,strip(13,130)+P('press',stampAt(76,78,74))+tag(132,66,caption,36,231)+P('in',tag(553,67,points,42,176,'end',safeType))+track+pointer(x+m*meter,98)+finish(566,97,.76,meter>=1)+victory(547,93)+checked(157,116,146))
  }else if(mode==='Flag posts'){
   const past=f.flagCount||4
   const label=i=>num(Math.ceil((i+1)*Math.max(1,target)/past))
   const dx=482/past
   write(202,stampAt(65,41,64)+clear(116,55,caption,42,254,'start')+clear(602,56,points,47,211,'end')+strip(80,113)+P('gain',rail(75,120,482,12,meter,0,coat))+map(past,i=>{
    const x=75+(i+1)*dx,litUp=meter>=(i+1)/past
    return jewel(x,126,.73,litUp,pix?'Bars':C?'Hearts':'Cut gems')+mid(x,172,label(i),29,dx-12,litUp?safeType:ringInk)
   })+pointer(75+482*meter,121))
  }else{
   const y=364-297*meter
   const clip=sid+'jar71',shell=pix?'M117 49H203V64H215V367H97V64H117Z':angle?'M106 44H222L210 338L191 373H105Z':'M101 48Q160 31 219 48V326Q219 379 160 379Q101 379 101 326Z'
   const tube=path(shell,paper,stroke(ringInk,4,.7))+`<clipPath id="${clip}"><path d="${shell}"/></clipPath><g clip-path="url(#${clip})">`+panel(70,y,190,397-y,g(a+' '+b),0,.98)+P('soft',path(`M76 ${y}q35 -13 83 0t83 0v20H76Z`,a))+map(5,i=>P('soft',circle(132+17*(i%4),365-(365-y)*(.2+i*.15),3+i%3,white,'opacity=".55"'),2.9,-i*.5))+panel(118,43,8,318,white,4,.44)+map(13,i=>line('M207 '+(66+i*23)+'h-'+(i%3?16:33),ringInk,i%3?2:4,.67))+'</g>'+glint(shell)+path('M88 45L101 29H218L233 45V61H88Z',steel,stroke(dark,1.5))
   write(415,tube+stampAt(342,96,107)+clear(265,203,caption,41,318,'start')+clear(265,274,points,58,331,'start')+clear(268,337,f.scoreStyle==='Percent'?num(v)+' / '+num(target):Math.round(meter*100)+'%',38,177,'start')+pins(491,321,5))
  }
  return true
 }
 if(id==='tapRun'||id==='raid'||id==='heartGoal'){
  const raid=id==='raid',heart=id==='heartGoal',q=raid?1-r:r
  const phrase=raid?(d.closed?'Shield down':num(target-v)+' HP'):heart?f.meter==='Remaining'?num(target-v)+' left':f.meter==='Percent'?pct+'%':num(v)+' / '+num(target):metric(v,target)
  const title=heart?(f.footer==='Last contributor'?d.n||d.hasGift?person:'Awaiting gift':f.footer==='Hidden'?'':head):raid?head+' · '+d.wave:head
  const heartPath='M0 42C-65 -11 -26 -56 0 -31C31 -53 62 -13 0 42Z'
  const charge=(h)=>P('dim',path(heartPath,h,stroke(ringInk,2,.5))+path('M-23 -17Q-25 -26 -13 -28','none',stroke(white,4)))
  const mark=raid?path(profile(),coat,stroke(ink,2))+group(0,0,.74,path(profile(),paper))+map(3,i=>group(0,0,1,path('M-14 -7L0 -39L14 -7Z',a),i*120)):heart?tile('Heart Me',0,0,90):charge(coat)
  const clock=(x,y,z=34)=>!raid&&!heart?T(x,y,d.success?'Done':(atlas60.timeLeft(d)||f.seconds)+'s',z,118,'middle',safeType,'data-time60=""'):''
  if(mode==='Reactor'||mode==='Heart locket'){
   const border=map(22,i=>group(0,0,1,path('M-8 -99L9 -99L7 -83L-7 -83Z',i<q*22?a:ringInk,'opacity="'+(i<q*22?1:.17)+'"'),360*i/22))
   const circleArt=heart?group(0,0,2.96,path(heartPath,paper,stroke(ringInk,2,.85))+path(heartPath,'none',stroke(a,4)+' pathLength="100" stroke-dasharray="'+(100*q)+' 100"')+glint(heartPath,white,.9)):group(0,0,1.05,circle(0,0,100,paper,stroke(a,2))+border+P('lean',arc(0,0,72,.47,coat,2,180),6))
   write(279,bed(117,65,493,145)+group(156,133,1,circleArt+P('press',P('soft',mark)))+tag(296,121,title,33,heart||raid?257:168)+clock(522,117,29)+P('chase',tag(295,180,phrase,52,264,'start',safeType))+pins(327,225,4)+lit(83,50,.7,white)+victory(157,136))
  }else{
   const slots=18
   write(162,strip(10,141)+P('hit',group(86,82,.75,mark))+tag(149,66,title,34,154)+clock(370,64,31)+tag(576,65,phrase,38,136,'end',safeType)+map(slots,i=>group(145+i*23,102,1,path(angle?'M0 15L10 -16H31L20 15Z':'M0 13V-12L8 -18L19 -11V14Z',i<q*slots?coat:ringInk,'opacity="'+(i<q*slots?1:.16)+'"')))+glint('M155 87H551',white,2.5))
  }
  return true
 }

 // Ranking systems scale up to six entries and retain deterministic tie order.
 if(k==='rank'||id==='boardCycle'){
  const collection=id==='collection',carousel=id==='boardCycle',limit=f.limit||3,showTitle=f.trimTitle!=='Hide'
  const lead=showTitle?69:0
  const podium=mode==='Podium'||mode==='Cabinet',wallet=mode==='Ribbon'
  const draw=(rows,index=0)=>{
   const header=showTitle?clear(34,46,carousel?atlas60.boardLabels[index]:head,42,carousel?379:528,'start')+(carousel?pip(480,37,5,index):d.leadingGift71?tile(d.leadingGift71,593,34,58):pins(570,31,3)):''
   const upto=rows.slice(0,limit),leader=rows[0]?.[1]||0,total=rows.reduce((s,q)=>s+Number(q[1]),0)
   const value=(score,j)=>f.numbers==='Gap to top'?(j?score===leader?'Tie':'−'+num(leader-score):num(score)):f.numbers==='Share of board'?Math.round(score/Math.max(1,total)*100)+'%':(collection||f.rankingBy==='Best streak'?'×':'')+num(score)
   const medal=(x,y,j,z=1)=>{
    if(f.viewerFace==='On'&&!collection)return face(f,j,upto[j]?.[0],x,y,65*z,primary,secondary,j+1)
    const tint=[gold,steel,g('#fff1cc #e89350 #a6582c #fac16f')][j]||coat
    return group(x,y,z,(j<3?path('M-17 -24L-28 -43L-3 -43L4 -23L9 -43L31 -43L15 -21Z',j===0?a:b):'')+path(profile(),tint,stroke(dark,3,.87)+' transform="scale(.49)"')+circle(0,0,20,paper,stroke(ringInk,1,.3))+mid(0,10,j+1,30,33,ringInk)+(j? '':lit(-20,-21,.53,white)))
   }
   if(!upto.length)return header+strip(lead+9,92)+mid(320,lead+70,collection?'Waiting for gifts':'No scores yet',44,485)
   const movement=(name,j,x,y)=>{
    const prev=d.order?.indexOf(name)
    if(!(prev>=0)||prev===j)return ''
    const rise=prev>j
    return P('step',group(x,y,.6,path(rise?'M-14 10L0 -9L14 10Z':'M-14 -8L0 12L14 -8Z',safeType)))
   }
   if(podium){
    const n=Math.min(3,upto.length),w=Math.min(283,592/n)
    const stage=upto.slice(0,3).map(([name,score],i)=>{
     const order=n===3?[1,0,2][i]:i,x=320+(order-(n-1)/2)*w
     const h=lead+62+(i===1?28:i===2?43:0),mark=collection?P('soft',tile(name,x,h-3,90)):medal(x,h,i,i?.99:1.27)
     const platform=bed(x-w*.472,h+25,w*.944,lead+286-(h+25),true)
     const capY=h+79,credit=d.first?.get(name)
     return platform+P('press',mark)+mid(x,capY,name,i?31:35,w*.68)+P('in',mid(x,capY+49,value(score,i),i?43:49,w*.67,safeType))+(collection&&credit?mid(x,lead+263,credit,22,w*.65):rail(x-w*.31,lead+260,w*.62,7,score/Math.max(1,leader),0,primary))
    }).join('')
    const lower=upto.slice(3).map(([name,score],i)=>{
     const y=lead+301+i*73
     return strip(y,66)+(f.viewerFace==='On'?face(f,i+3,name,70,y+31,44,a,b,i+4):mid(70,y+46,i+4,33,56,safeType))+tag(119,y+45,name,37,279)+tag(560,y+45,value(score,i+3),34,148,'end',safeType)
    }).join('')
    return header+stage+lower
   }
   if(wallet){
    const n=upto.length
    return header+upto.map(([name,score],j)=>{
     const y=lead+Math.floor(j/3)*150,x=320+(((j%3)-(Math.min(n-3*Math.floor(j/3),3)-1)/2)*204)
     return bed(x-97,y+15,194,122,true)+P('in',medal(x-58,y+49,j,.58))+mid(x+12,y+63,name,30,106)+mid(x,y+111,value(score,j),43,134,safeType)
    }).join('')
   }
   return header+upto.map(([name,score],j)=>{
    const y=lead+12+j*92,diff=score/Math.max(1,leader),first=collection&&d.first?.get(name)
    return bed(72,y,553,79,true)+P('chase',collection?tile(name,66,y+37,75):medal(63,y+44,j,1.04),.4,j*.028)+tag(119,y+(first?36:53),name,j?35:39,188)+(first?tag(120,y+61,'First · '+first,22,185):'')+rail(327,y+35,101,11,diff,0,primary)+movement(name,j,315,y+38)+tag(573,y+54,value(score,j),39,128,'end',safeType)
   }).join('')
  }
  const count=Math.max(1,Math.min(limit,carousel?Math.max(...d.boards.map(x=>x.length)):d.board.length))
  const height=lead+(podium?296+73*Math.max(0,count-3):wallet?150*Math.ceil(count/3):count*92+16)
  write(height,carousel?round(d.boards,d.focus,draw):draw(d.board))
  return true
 }

 if(id==='timer'){
  const raw=Math.max(0,Math.floor(v)),stamp=String(Math.floor(raw/60)).padStart(2,'0')+':'+String(raw%60).padStart(2,'0')
  const fraction=clamp(raw/Math.max(1,c.value+(d.extra||0)),0,1)
  const read=(x,y,z,w)=>padInk(x,y,stamp,z,w,'middle',ringInk,'data-timer="1"')
  const rule=(z)=>stroke(primary,z)+' pathLength="100" data-ring="1" stroke-dasharray="'+(100*fraction)+' 100"'
  if(mode==='Flip clock'){
   const side=x=>group(x,75,1,panel(-92,0,184,137,paper,pix?0:9)+panel(-92,0,184,70,ringInk,8,.06)+line('M-92 66H92',ringInk,2,.23)+hingeLocal(-89)+hingeLocal(89))
   const hingeLocal=(x)=>group(x,66,1,panel(-6,-13,12,26,steel,3)+line('M-5 0H5',dark,2))
   write(262,clear(320,43,head,39,463)+strip(58,176,63,514)+side(213)+side(427)+read(320,179,97,364)+path('M115 247H525','none',rule(8))+pins(22,140,3)+pins(594,140,3))
  }else{
   const track='M145 132H548A49 49 0 0 0 548 34H145'
   write(185,bed(62,11,563,146,true)+path(track,'none',stroke(ringInk,8,.13))+path(track,'none',rule(7))+medallion(105,85,137,finish(0,0,1.26,true))+tag(194,98,head,36,141)+read(454,107,65,205)+map(6,i=>group(215+i*15,128,1,line('M-2 -4L-5 4',paper,3)))+glint('M145 33H530',white,3))
  }
  return true
 }
 if(id==='playing'){
  const song=d.song,user=song?.user||'',caption=song?.title||'Off air',artist=song?.artist||'Queue a request'
  const request=f.credit!=='Hide'&&user
  const record=group(0,0,1,circle(0,0,79,dark,stroke(a,3))+map(7,i=>circle(0,0,36+6*i,'none',stroke(white,1,.22)))+P(song?'rotor':'lustre',path('M-67 -29Q-52 -59 -17 -69L-3 -33Q-20 -26 -28 -12Z',white,'opacity=".25"')+path('M60 43L23 68L11 32L27 18Z',a,'opacity=".42"'),9)+circle(0,0,31,coat)+circle(0,0,6,dark))
  if(mode==='Turntable'){
   write(209,bed(73,24,559,155)+group(109,98,1,record)+line('M210 17H183L165 87L142 118',steel,6)+circle(208,18,9,a)+P('chase',tag(235,request?102:126,caption,43,324,'start',safeType))+tag(235,request?52:67,artist,29,324)+(request?tag(235,147,'From '+user,27,309):pins(241,150,6)))
  }else{
   const next=songs54.ready()[0]?.title||''
   write(199,clear(37,39,head,32,250,'start')+(request?clear(593,38,'From '+user,27,269,'end'):'')+strip(52,83)+group(81,93,.4,record)+tag(133,105,caption,38,255)+tag(577,104,artist,31,156,'end')+clear(34,178,next?'Next · '+next:'Nothing queued',31,484,'start')+pins(553,165,4))
  }
  return true
 }

 if(k==='arena'||k==='forecast'||k==='duel'){
  const vote=id==='poll'||id==='prediction',multi=id==='roomScore'&&f.teams==='Open field',pairs=id==='roomScore'&&f.teams==='2 v 2'
  const raw=k==='duel'?[v,d.target]:atlas60.tally(d,f),teams=k==='duel'?[c.a,c.b]:d.contestants
  const total=raw.reduce((s,n)=>s+n,0),diff=raw[0]-raw[1],frac=total?raw[0]/total:.5
  const pct=i=>!total?0:!multi&&i===1?100-Math.round(frac*100):Math.round(raw[i]/total*100)
  const heading=k==='forecast'?f.query:head,win=d.closed&&d.result?d.result==='a'?0:1:-1
  const caption=k==='arena'?(d.closed?(d.tie?'Draw':'Final'):'R'+d.wave)+' · '+d.wins.join('–'):vote?d.closed?win<0?'Locked':'Answer '+(win?'B':'A'):num(total)+' vote'+(total===1?'':'s'):diff?'Lead '+num(Math.abs(diff)):'Even'
  const headingArt=clear(29,45,heading,39,353,'start')+clear(590,44,caption,32,177,'end')
  const behind=i=>raw[i]-Math.max(...raw.filter((_,n)=>n!==i))
  const text=i=>f.measure==='Percent'?pct(i)+'%':f.measure==='Difference'?(behind(i)>0?'+':behind(i)<0?'−':'')+num(Math.abs(behind(i))):num(raw[i])
  const team=i=>pairs?teams[i]+' + '+teams[i+2]:teams[i]
  const pennant=(i,z=1)=>group(0,0,z,path('M-23 -22H24V11L0 29L-23 11Z',i?b:a,stroke(ink,1.5,.47))+padInk(0,9,String.fromCharCode(65+i),30,39,'middle',luminance(i?b:a)>.25?dark:white))
  const divide=(x,y,w,h)=>group(x,y,1,panel(0,-h/2,w,h,b,2)+panel(0,-h/2,w*frac,h,a,2)+line('M0 0H'+w,paper,1,.42)+glint('M0 0h'+w,white,1.6)+group(w*frac,0,.66,P('press',gem(0,0,1.12))))
  const towers=(rows,y)=>{
   const high=Math.max(1,...raw),step=rows.length===2?292:148
   return rows.map((s,i)=>{
    const x=320+(i-(rows.length-1)/2)*step,h=124*raw[i]/high
    return group(x,y,1,bed(-step*.47,132-h,step*.94,134+h,true)+P('in',mid(0,196-h,text(i),rows.length===2?53:34,step*.64,safeType))+rail(-step*.31,211-h,step*.62,8,raw[i]/high,0,i%2?secondary:primary)+clear(0,311,team(i),rows.length===2?36:31,step*.74))
   }).join('')
  }
  if(mode==='Duel towers')write(395,headingArt+towers(raw,66))
  else if(multi){
   const order=[0,1,2,3].sort((a,b)=>raw[b]-raw[a])
   if(mode==='Breakdown')write(452,headingArt+order.map((i,j)=>{
    const y=64+j*96
    return strip(y,85)+group(74,y+41,.86,pennant(i))+tag(119,y+45,teams[i],40,238)+rail(119,y+58,314,10,raw[i]/Math.max(1,raw[order[0]]),0,primary)+tag(579,y+54,text(i),44,141,'end',safeType)
   }).join(''))
   else write(341,headingArt+order.map((i,j)=>{
    const x=15+(j%2)*309,y=63+134*Math.floor(j/2)
    return bed(x,y,297,123)+group(x+60,y+59,.79,pennant(i))+tag(x+100,y+49,teams[i],32,154)+tag(x+101,y+96,text(i),43,146,'start',safeType)
   }).join(''))
  }else if(mode==='Versus'||mode==='Split vote'){
   const plates=map(2,i=>{
    const x=i?331:12,y=69
    return bed(x,y,297,127,true)+tag(x+(i?239:49),y+47,team(i),31,184,i?'end':'start')+P('in',tag(x+(i?239:49),y+106,text(i),48,162,i?'end':'start',safeType))+(i===win?group(x+(i?48:238),y+82,.52,crown):'')
   })
   const fight=group(321,132,1.02,path(profile(),paper,stroke(dark,7)+' transform="scale(.75)"')+path(profile(),'none',stroke(a,4)+' transform="scale(.75)"')+(vote?sig('Chat',primary):padInk(0,10,'VS',32,57)))
   write(246,headingArt+plates+P('press',fight)+divide(53,221,534,16))
  }else{
   const breakdown=mode==='Breakdown'&&pairs
   const lanes=map(2,i=>{
    const x=133,y=65+i*(breakdown?128:96)
    return bed(43,y,576,breakdown?116:86,true)+group(75,y+45,.96,pennant(i))+
     tag(x,y+43,team(i),34,320)+tag(564,y+51,text(i),42,129,'end',safeType)+P('gain',rail(x,y+57,268,11,!total?0:i?1-frac:frac,0,i?secondary:primary))+
     (breakdown?tag(x,y+96,num(d.totals[i])+' + '+num(d.totals[i+2]),25,272):'')+(i===win?group(575,y+13,.54,crown):'')
   })
   write(breakdown?329:270,headingArt+lanes)
  }
  return true
 }

 if(k==='feed'||id==='chatDock'){
  const data=d.feed.slice(0,f.limit),chat=id==='chat',gift=id==='giftFeed',time=id==='chatDock'&&f.timestamps!=='Hide'
  const rowH=mode==='Latest only'?152:mode==='Bubbles'?122:84
  if(mode==='Latest only')data.length=Math.min(data.length,1)
  else if(f.flow==='Bottom')data.reverse()
  const avatar=(x,y,alias,event,line,i)=>{
   if(f.viewerFace==='On'&&f.author!=='Anonymous')return face(f,i,alias,x,y,62,a,b)+(gift?tile(line.split(' ×')[0],x+22,y+17,32):'')
   if(gift)return tile(line.split(' ×')[0],x,y,71)
   if(f.author!=='Name and initial'||f.viewerFace==='Off')return group(x,y,1,sig(event,primary))
   return group(x,y,1,seal(0,0,.52,padInk(0,14,alias.slice(0,2).toUpperCase(),39,76),'Crest',false,false))
  }
  const header=mode==='Latest only'?'':baseLabel()+pins(570,32,3)
  const baseY=header?66:12
  const rows=data.map(([user,msg,event,at],i)=>{
   const alias=f.author==='Anonymous'?'Viewer':user,ev=event||(chat?'Chat':gift?'Gift':msg||'Chat')
   const fresh=d.n&&(i===(mode==='Latest only'||f.flow!=='Bottom'?0:data.length-1))
   const y=baseY+rowH*i,x=mode==='Bubbles'&&i%2?39:5
   const burst=mode==='Side rail'
   const iconMark=avatar(x+67,y+(burst?37:52),alias,ev,String(msg),i)
   let row
   if(burst)row=bed(61,y,554,75,true)+line('M25 '+(y+12)+'v48',a,4)+group(0,0,1,iconMark)+tag(119,y+48,alias,33,135,'start',safeType)+tag(268,y+48,msg,32,time?202:289)+(time?tag(572,y+45,at||'—',24,78,'end'):'')
   else{
    const box=mode==='Bubbles'?bed(x+19,y,569,104,true):bed(14,y,608,140,true)
    const preview=mode==='Latest only'
    const meta=time?at||'—':(chat||gift?'':ev===msg?'':ev)
    const speech=chat&&mode==='Bubbles'?path(`M${x+50} ${y+98}l-9 17l41 -15Z`,paper,stroke(primary,1.6)):''
    row=speech+box+iconMark+tag(x+119,y+(preview?52:41),alias,preview?38:30,218,'start',safeType)+(meta?tag(x+537,y+39,meta,26,130,'end'):pins(x+493,y+30,4))+tag(x+119,y+(preview?106:83),msg,preview?45:36,preview?437:401)
   }
   return fresh?P('step',row):row
  }).join('')
  write(baseY+(rows?rowH*data.length:99),header+(rows||strip(baseY+5,84)+mid(320,baseY+61,gift?'Waiting for gifts':chat?'Waiting for chat':'Waiting for events',40,499)))
  return true
 }

 // Clear honours for a single record. The media rectangle is part of the
 // final design, so embedded stills, local files and initials stay aligned.
 if(k==='prize'||id==='giftAlert'){
  const w=k==='prize'?winner(c):null,combo=id==='topStreak',alert=id==='giftAlert'
  const who=alert?person:w&&c.showSender!==false?w.sender:''
  const withFace=f.viewerFace==='On'&&!!(w||alert)
  const what=alert?c.giftName||'Gift':w?w.gift:'Waiting for gifts'
  const units=alert?Math.max(1,v):w?.count||0
  const title=what+(units>1&&!combo?' ×'+num(units):'')
  const amount=w?combo?'×'+num(units):c.pHide?'':(w.coins*units).toLocaleString('en-GB')+' coins':''
  const fallback=w?.id==='5655'||what==='Rose'?group(0,0,.29,flower):group(0,0,1.14,icon('Gift',0,0,1))
  const record=(x,y,z)=>asset(x,y,z,fallback)+(c.pFlip&&w&&!activeMedia(c)?`<g class="sampleFlip">${group(x,y,z/118,avatar(w.seq%3))}</g>`:'')
  const glow=(x,y,z)=>group(x,y,z,P('lustre',circle(0,0,61,glaze,stroke(a,1.7,.45)+' opacity=".44"'),4.6)+P('rotor',map(6,i=>group(0,0,1,arc(0,0,67,i%2?.049:.13,metallic,i%2?4:2,0),60*i)),35)+lit(-44,-50,.91)+lit(52,43,.76,b,-1.5))
  const name=(x,y,size,limit,align='middle')=>who?clear(x,y,who,size,limit,align):''
  const initials=(x,y)=>withFace&&who?face(f,0,who,x,y,55,a,b):''
  if(mode==='Record bar'){
   write(216,bed(76,26,549,160,true)+seal(110,106,1.48,'','Crest',false)+record(110,103,131)+P('in',tag(227,69,head,32,amount?162:337))+(amount?tag(570,70,amount,33,156,'end',safeType):'')+
    tag(226,who?124:146,title,who?46:55,withFace&&who?264:336,'start',safeType)+(who?tag(227,164,who,31,withFace?263:336):'')+initials(539,129)+flick('M234 184H422'))
  }else if(mode==='Collector seal'){
   write(who?466:401,clear(320,47,head,47,524)+glow(320,195,1.87)+group(320,195,1.5,wings(1.46))+seal(320,195,2.04,'','Crest',false,false)+record(320,193,197)+
    (amount?group(451,276,1,P('press',tab(-87,-28,174,55,a)+padInk(0,12,amount,36,145,'middle',punch))):'')+
    bed(92,330,456,70,true)+mid(320,376,title,39,349,safeType)+name(withFace?363:320,448,46,withFace?354:501)+initials(144,432))
  }else{
   const slab=path('M-138 0H138L103 44H-103Z',steel,stroke(dark,3))+line('M-120 13H120',a,6)+oval(0,0,138,17,metallic,stroke(paper,3))+oval(0,0,124,13,paper)+glint('M-116 9Q0 20 116 9',white,4)
   write(who?493:419,clear(320,51,head,46,542)+P('lustre',group(320,210,2.54,frond(0,0,.92)),4.7)+group(320,313,1,slab)+glow(320,197,1.74)+record(320,194,223)+
    (amount?P('press',bed(208,299,224,62,true)+mid(320,341,amount,34,164,safeType)):'')+
    clear(320,405,title,46,491)+name(withFace?366:320,469,48,withFace?368:515)+initials(143,453))
  }
  return true
 }
 if(k==='trio'||k==='gallery'){
  const count=f.scoreMode
  const read=n=>n>=target&&count==='Remaining'?'Complete':metric(n,target,count)
  const badge=(x,y,z,gift,n,i=0)=>group(x,y,z,rim(0,0,54,clamp(n/target,0,1),primary)+P('soft',tile(gift,0,0,82),3.7,-i*.6)+(n>=target?group(39,38,.59,finish(-9,0,.72,true)):''))
  if(mode==='Gift ladder')write(363,baseLabel()+d.items.map(([s,n],j)=>{
   const y=67+98*j
   return bed(66,y,553,87,true)+badge(72,y+41,.78,s,n,j)+tag(142,y+44,s,38,210)+tag(562,y+47,read(n),36,190,'end',safeType)+rail(144,y+60,408,9,n/target,Math.min(20,target))
  }).join(''))
  else if(mode==='Trophy shelf')write(281,baseLabel()+d.items.map(([s,n],j)=>{
   const x=116+j*204
   return bed(x-97,133,194,134,true)+badge(x,118,.99,s,n,j)+mid(x,206,s,30,139)+mid(x,244,read(n),30,140,safeType)
  }).join(''))
  else write(mode==='Gift ticket'?171:346,round(d.items,d.focus,([s,n],i)=>mode==='Gift ticket'?
   bed(66,10,559,146,true)+badge(99,82,1.28,s,n)+tag(207,57,head,27,268)+pip(507,46,3,i)+tag(206,107,s,45,195)+tag(578,102,read(n),32,160,'end',safeType)+rail(210,124,351,9,n/target,0):
   baseLabel()+pip(524,33,3,i)+group(321,162,2.02,wings())+badge(321,160,1.75,s,n)+bed(62,250,516,84,true)+tag(111,307,s,42,222)+tag(529,305,read(n),39,176,'end',safeType)))
  return true
 }
 if(k==='jar'){
  const pig=mode==='Piggy bank',z=Math.min(1,r),route=pig?'M226 133Q175 109 133 136Q84 159 92 227Q102 278 157 283H282Q329 247 304 191L329 144Q303 132 287 155Z':'M152 56H276V314H152Z'
  const glass=g(white+' '+b+' '+paper+' '+a,'h')
  const clip=sid+'bank'
  const floor=pig?289:309,top=floor-(pig?157:225)*z
  const fill=`<clipPath id="${clip}">${path(route,paper)}</clipPath><g clip-path="url(#${clip})">`+panel(74,top,254,280,g(b+' '+a),0,.48)+map(Math.min(35,Math.ceil(z*35)),i=>{
   const wide=pig?6:4
   return group((pig?97:164)+i%wide*(pig?39:31),floor-11-Math.floor(i/wide)*(pig?25:26),pig?.87:.68,coin,7*i)
  })+panel(pig?148:168,51,11,265,white,5,.33)+glint(route,white,3.6,5.5)+'</g>'
  const bank=pig?path('M110 181Q56 124 46 182Q42 213 73 202Q90 184 59 172', 'none',stroke(a,7))+map(2,i=>panel(123+i*121,259,39,44,steel,7))+path(route,glass,stroke(ringInk,5))+fill+
   path('M256 140Q262 94 297 106L282 151Z',a,stroke(dark,3))+line('M163 134L218 141',dark,8)+circle(282,188,7,dark)+oval(323,224,23,29,a,stroke(dark,3))+line('M316 218v8M331 218v8',punch,4):
   path(route,glass,stroke(dark,4))+fill+map(2,i=>panel(132,i?304:47,164,23,steel,4)+line('M147 '+(i?322:51)+'h132',primary,3.4))+map(9,i=>line('M269 '+(92+i*24)+'h-'+(i%4?14:27),ringInk,3))
  write(351,bank+P('soft',group(pig?186:214,pig?78:28,pig?1.35:.96,P('press',coin),-14))+lit(242,pig?85:79,.75)+clear(367,134,head,42,240,'start')+clear(366,203,metric(v,target),53,240,'start')+P('gain',rail(369,230,222,13,r,0,a)))
  return true
 }
 if(k==='firework'){
  const label=c.giftName||'Rose'
  const spark=(x,y,size,count,rot,idx)=>group(x,y,size,P('fire',map(count,i=>{
   const hue=[a,white,b,metallic][i%4],len=1+Math.cos(i*11)*.16
   return group(0,0,len,line('M0 -54V-85',hue,3)+P('wink',dot(0,-99,.4+i%3*.13,hue),3.25,-i*.2-idx),360*i/count)
  })),rot)
  const bloom=mode==='Double bloom'?spark(157,155,1.06,14,-7,0)+spark(492,142,1.04,15,11,1):spark(319,183,1.35,21,0,0)+group(319,182,1,P('rotor',map(10,i=>group(0,0,1,dot(0,-166,.79,i%2?a:b),36*i)),45))
  write(454,bloom+group(320,184,1.3,rim(0,0,67,1))+P('lean',tile(label,320,181,148,true))+clear(320,363,head+' '+person,42,552)+bed(107,378,426,71,true)+mid(320,426,label+' ×'+num(v),40,319,safeType))
  return true
 }
 if(k==='hearts'||k==='wall'||k==='burst'){
  const heart=k==='hearts',gun=k==='burst',fan=f.volley==='Fan',cascade=f.volley==='Cascade',wide=mode==='Confetti arc',n=mini?9:15
  const love=path(symbols.heart,coat,stroke(dark,3))+line('M-14 -6Q-9 -14 -4 -9',white,3)
  const emote=j=>path(profile(),j%2?a:b,stroke(paper,4)+' transform="scale(.62)"')+mirror(j%2?line('M6 -6Q16 -18 24 -6',dark,4):oval(14,-9,4,7,dark))+(j%3?line('M-14 12Q1 25 17 12',dark,5):oval(0,14,9,9,dark))
  const stars=j=>path(symbols.star,metallic,stroke(a,3))+dot(-7,-7,.48,white)
  const fragments=map(n,j=>{
   const idx=j/(n-1),angle=idx*5*Math.PI+.64
   const x=gun?fan?62+idx*510:[106,315,526][j%3]+Math.sin(j*4)*30:wide?53+idx*528:320+Math.cos(angle)*(80+idx*168)
   const y=gun?48+((j*67+d.n*11)%122)+(fan?Math.abs(.5-idx)*55:0):wide?91+100*Math.pow(idx-.5,2)*5+24*Math.sin(j*4):146+Math.sin(angle)*(38+idx*64)
   const shape=gun?activeMedia(c)&&j%4===0?tile(c.giftName,0,0,74,true):stars(j):heart?love:emote(j)
   const z=.46+(j%4)*.126
   return group(x,y,z,P('wave',P('lean',P('step',shape,.53,.023*j),3.6,-j*.55),2.85+j%3*.58,-j*.81)+lit(31,-32,.43,j%2?a:b,-j*.31),8*(j%5-2))
  })
  const cannon=(x,y,rot)=>group(x,y,.93,path('M-32 -36H32L21 22H-21Z',steel,stroke(dark,4))+panel(-35,-46,70,16,coat,5)+oval(0,-42,28,5,dark)+line('M-20 -20H20',a,7)+panel(-39,12,78,22,paper,9)+group(0,13,.56,stars(0)),rot)
  const base=mode==='Launch bays'?map(3,i=>cannon(105+i*215,257,fan?(i-1)*18:cascade?15:0)):group(320,261,1,mirror(path('M0 0H87L236 -72L135 6L0 27Z',coat,stroke(dark,3)))+P('press',group(0,-14,1.5,stars(0))))
  write(f.caption==='Show label'?370:307,fragments+(gun?base:'')+(f.caption==='Show label'?clear(320,354,head+(k==='wall'?'':' · '+num(v)),41,498):''))
  return true
 }
 // Viewer recognition keeps the alias readable; labels and response cues
 // stay independent of any room-linked data.
 if(k==='alert'||k==='latest'){
  const e=playEvent(t.event),initial=String(person).replace(/^@/,'').slice(0,2).toUpperCase(),latest=id==='last'
  const label=latest?e:head
  const symbol=face(f,0,person,0,0,72,a,b)||(f.aliasMark==='Initial'?mid(0,15,initial,43,74):f.aliasMark==='Star'?glyph('star',primary):sig(e,primary))
  const title=x=>tag(x,53,label,31,358)
  const burst=(x,y,z)=>group(x,y,z,map(10,i=>group(0,0,1,i%2?lit(0,-80,.74,i%3?a:b,-.23*i):P('step',line('M0 -65V-81',i%3?a:b,6)),36*i)))
  const banner=(x,y)=>group(x,y,1,path('M-48 -62H48V19L0 64L-48 19Z',steel,stroke(dark,4))+path('M-42 -57H42V15L0 54L-42 15Z',paper)+group(0,-10,1,P('press',symbol))+glint('M-45 -58V15L0 58L45 15V-57'))
  if(id==='spot'){
   const text=d.message||c.a||'Message',long=Array.from(text).length>15
   const quote=group(0,0,1,mirror(group(13,0,1,path('M-9 16V-1Q-9 -23 7 -23L9 -15Q0 -15 0 -3H9V16Z',primary))))
   if(mode==='Quote card'){
    const words=Array.from(String(text)),pos=words.indexOf(' ',Math.max(5,Math.floor(words.length/2)-4))
    const cut=pos!==-1&&pos<words.length-4?pos:Math.ceil(words.length/2)
    const lines=long?[words.slice(0,cut).join(''),words.slice(cut).join('').trim()]:[text],height=long?202:148
    write(height+60,path(`M114 ${height+5}l-17 43 86 -45Z`,paper,stroke(a,3))+bed(18,13,603,height)+(face(f,0,person,76,59,61,a,b)||group(76,64,.72,quote))+tag(126,67,person,36,248,'start',safeType)+tag(553,65,label,29,152,'end')+P('in',lines.map((s,j)=>tag(75,130+j*51,s,47,486)).join('')))
   }else write(169,seal(76,84,.88,symbol)+clear(153,62,person,40,402,'start')+group(582,49,.75,quote)+bed(130,79,485,79,true)+tag(174,133,text,41,393))
   return true
  }
  if(mode==='Arrival crest'){
   write(275,burst(320,94,1.06)+group(320,96,1.04,wings(1.71))+P('press',seal(320,93,1.13,symbol))+bed(68,159,504,101,true)+mid(320,196,label,30,385)+P('in',mid(320,246,person,42,370,safeType)))
  }else if(mode==='Name burst'){
   write(235,clear(320,48,label,42,489)+group(320,132,1,mirror(group(213,-19,.96,burst(0,0,1.12))))+bed(40,89,551,104,true)+group(101,137,.8,symbol)+P('step',mid(321,159,person,64,352,safeType))+group(540,136,.8,symbol)+pins(294,216,5))
  }else if(mode==='Welcome ribbon'){
   write(181,bed(67,28,558,121)+banner(108,81)+tag(188,74,label,35,353)+P('chase',tag(189,130,person,54,340,'start',safeType))+group(544,104,.66,gem(0,0,1)))
  }else if(mode==='Name tag'){
   write(112,strip(10,90)+group(72,54,.78,symbol)+tag(117,65,label,33,174)+line('M317 37V76',primary,2,.64)+P('chase',tag(346,71,person,43,219,'start',safeType)))
  }else if(mode==='Pennant'){
   write(178,clear(156,53,label,34,384,'start')+bed(46,71,574,86,true)+banner(99,79)+P('chase',tag(173,132,person,50,365,'start',safeType))+pins(539,39,4))
  }else write(156,bed(57,11,568,133)+seal(89,76,.99,symbol)+title(175)+P('chase',tag(175,114,person,54,366,'start',safeType))+indicator(566,53))
  return true
 }
 if(k==='level'||k==='badge'){
  const points=id==='pointCard',random=id==='randomRank',newArrival=id==='giftEntry'||id==='subEntry'
  const score=points?Math.floor(v/f.every)+1:v,caption=points?num(v)+' pts':random?d.badge:newArrival?head:'Level '+num(score)
  const fraction=points?v%f.every/f.every:random||newArrival?1:Math.min(1,v/Math.max(1,Math.ceil(v/10)*10))
  const label=points?'Level '+num(score):newArrival?'':head
  const mark=face(f,0,person,0,0,71,a,b)|| (random?group(0,0,.76,crown):newArrival?sig(id==='giftEntry'?'Gift':'Subscribe',primary):mid(0,15,num(score),43,74,safeType))
  if(mode==='Honours'){
   const flag=group(99,77,1,mirror(path('M0 13H46L56 112L29 94L11 118Z',a,stroke(dark,2))+line('M26 26L33 96',b,7)))
   write(212,bed(54,34,570,137)+flag+P('press',seal(99,89,1.2,mark))+tag(209,86,newArrival?caption:label,33,349)+P('in',tag(209,144,person,53,334,'start',safeType))+(!newArrival?clear(556,204,caption,31,329,'end'):''))
  }else if(mode==='Ribbon medal'){
   write(294,group(320,96,1.47,wings(1.45))+seal(320,95,1.18,mark,'Laurel')+bed(66,169,511,111,true)+P('in',mid(320,216,person,47,370,safeType))+mid(320,260,caption,36,364))
  }else{
   write(155,clear(33,45,label||caption,37,355,'start')+(newArrival?'':clear(596,45,caption,34,195,'end'))+strip(64,79)+group(76,104,.75,mark)+tag(122,118,person,43,232)+P('gain',rail(373,98,176,12,fraction,points?8:0)))
  }
  return true
 }
 if(k==='vip'){
  const names=d.fans
  if(!names.length)write(133,baseLabel()+clear(320,108,'No arrivals yet',39,475))
  else if(mode==='Hall of fame'){
   write(91+94*names.length,baseLabel()+names.map((s,i)=>{
    const y=68+i*94
    return bed(52,y,563,83,true)+P('in',seal(72,y+40,.64,face(f,i,s,0,0,74,a,b)||group(0,0,.86,i?glyph('star',primary):crown)))+tag(152,y+56,s,43,339)+tag(559,y+54,'#'+(i+1),32,70,'end',safeType)
   }).join(''))
  }else write(64+149*Math.ceil(names.length/3),baseLabel()+names.map((s,i)=>{
   const x=116+i%3*204,y=115+Math.floor(i/3)*149
   return group(x,y,1,rim(0,0,42,1)+(face(f,i,s,0,0,68,a,b)||mid(0,15,String(s).slice(0,2).toUpperCase(),38,63,safeType))+lit(31,-30,.52))+clear(x,y+85,s,31,169)
  }).join(''))
  return true
 }
 const digits=x=>f.digits==='Exact'?String(Math.floor(+x||0)).replace(/\B(?=(\d{3})+(?!\d))/g,','):num(x)
 if(k==='counter'){
  const label=id==='giftCount'&&f.selected!=='Any gift'?f.selected:head
  const iconAt=(x,y,s)=>label!==head?tile(label,x,y,s):group(x,y,s/100,sig(id==='watch'?'Viewers':t.event,primary))
  if(mode==='Counter seal'){
   write(184,bed(59,22,562,139)+seal(99,92,1.24,iconAt(0,0,115),'Crest')+tag(216,70,label,32,281)+P('press',tag(215,138,digits(v),58,340,'start',safeType))+indicator(553,64))
  }else if(mode==='Score tape'){
   const list=Array.from(String(digits(v))),w=Math.min(56,262/list.length)
   write(128,strip(10,107)+iconAt(72,62,78)+tag(117,74,label,33,171)+list.map((s,i)=>{
    const x=574-w*(list.length-i)
    return group(x,63,1,tab(0,-35,w-3,70,primary)+line('M0 0H'+(w-4),paper,1.6,.38)+P('in',padInk(w/2-1,16,s,47,w*.8,'middle',luminance(primary)>.19?dark:white),.48,.026*i))
   }).join(''))
  }else write(177,clear(38,47,label,37,472,'start')+P('in',clear(34,135,digits(v),84,450,'start'))+group(537,88,1,rim(0,0,49,1)+iconAt(0,0,105))+flick('M39 65H355'))
  return true
 }
 if(id==='stats'){
  const labels=['Viewers','Likes','Follows'],events=['Viewers','Like','Follow']
  if(mode==='Pulse trio')write(226,baseLabel()+map(3,j=>{
   const x=117+j*203
   return bed(x-96,78,192,137,true)+group(x,81,.55,rim(0,0,44,1)+sig(events[j],primary))+P('in',mid(x,155,digits(d.stats[j]),46,131,safeType))+mid(x,191,labels[j],28,133)
  }))
  else write(336,baseLabel()+map(3,j=>{
   const y=66+88*j
   return bed(64,y,556,78,true)+group(76,y+39,.82,rim(0,0,42,1)+sig(events[j],primary))+tag(135,y+52,labels[j],35,199)+P('in',tag(563,y+54,digits(d.stats[j]),43,208,'end',safeType))
  }))
  return true
 }
 if(id==='lastRail'){
  const list=mode==='Event list',n=d.last.length
  write(list?76+87*n:208,baseLabel()+d.last.map(([event,value],i)=>{
   const y=66+i*87,x=320+(i-(n-1)/2)*(584/n)
   if(list)return bed(49,y,559,77,true)+P('in',face(f,i,value,68,y+40,58,a,b)||seal(68,y+40,.54,sig(event,primary)))+tag(132,y+51,event,31,175)+tag(548,y+52,value,39,204,'end',safeType)
   return group(x,109,.79,(face(f,i,value,0,0,78,a,b)||seal(0,0,.89,sig(event,primary)))+pins(-12,64,3))+clear(x,197,value,29,101)
  }).join(''))
  return true
 }
 if(k==='statsRoll'||k==='eventCycle'||k==='actions'){
  const rows=k==='statsRoll'?atlas60.metrics.map((name,j)=>[name,num(d.numbers[j])]):k==='eventCycle'?d.last:d.prompts.length?d.prompts.map(x=>[head,x]):[[head,'No prompts']]
  const event=i=>k==='eventCycle'?atlas60.events[i]:k==='actions'?'Chat':['Viewers','Like','Chat','Share','Follow','Gift'][i]
  const index=mode==='Flip index'
  write(index?184:172,round(rows,d.focus,([name,score],i)=>{
   const badge=(k==='eventCycle'?face(f,i,score,0,0,70,a,b):'')||group(0,0,1,sig(event(i),primary))
   const idx=String(i+1).padStart(2,'0')+' / '+String(rows.length).padStart(2,'0')
   if(index)return bed(43,22,574,142,true)+seal(84,87,1.05,badge)+tag(179,73,name,32,219)+tag(562,70,idx,29,131,'end')+tag(178,136,score,52,374,'start',safeType)+rail(176,149,361,5,(i+1)/rows.length,rows.length)
   return clear(51,43,name,37,310,'start')+pip(577-(rows.length-1)*23,32,rows.length,i)+bed(16,60,610,98)+group(81,110,.96,badge)+tag(141,126,score,54,414,'start',safeType)
  }))
  return true
 }
 if(['profile','playerCard','news','social'].includes(id)){
  const fixed=id==='profile'||id==='playerCard',graphic=id==='playerCard'?group(0,0,.59,path('M-42 -31H41Q60 -23 61 21Q59 49 37 29L26 16H-22L-41 31Q-65 50 -60 6Q-57 -19 -42 -31Z',primary,stroke(ringInk,3))+line('M-33 -4H-11M-22 -15V7',paper,6)+circle(31,-9,6,paper)+circle(18,3,6,paper)):id==='profile'?mid(0,13,String(f.handle).replace(/^@/,'').slice(0,2).toUpperCase(),42,75,safeType):id==='news'?group(0,0,1,path('M-24 -9H-8L23 -25V20L-7 7H-25Z',primary)+line('M-15 6L-8 24',primary,7)+line('M31 -15L37 -19M32 -3H41M31 10L38 15',primary,4)):sig('Follow',primary)
  const right=f.anchor==='Right',align=right?'end':'start'
  const list=fixed?[f.line]:[c.a,c.b,...atlas60.listOf(f.additional||'',4)].filter(Boolean)
  const heading=fixed?f.handle:head
  const h=mode==='Signal flag'?179:mode==='Lower third'?146:276
  const lines=round(list.length?list:['—'],d.n,(s,j)=>{
   const cue=list.length>1?pip(right?65:568-23*(list.length-1),50,list.length,j):''
   if(mode==='Signal flag'){
    const x=right?438:202
    return bed(right?14:78,13,548,143,true)+cue+tag(x,65,heading,31,list.length>1?219:310,align)+tag(x,132,s,49,335,align,safeType)+P('press',seal(right?536:104,81,1.16,graphic))+flick(right?'M97 153H363':'M278 153H544')
   }
   if(mode==='Lower third')return clear(right?476:164,49,heading,34,309,align)+bed(26,63,590,73,true)+tag(right?487:153,113,s,42,339,align,safeType)+seal(right?545:95,77,.91,graphic)
   return P('soft',group(320,82,1,seal(0,0,1.08,graphic,'Crest',true)))+clear(320,183,heading,39,483)+bed(18,201,602,67,true)+mid(320,245,s,37,471,safeType)
  })
  write(h,lines)
  return true
 }
 if(k==='requests'||k==='queue'||k==='pitch'){
  const music=k==='requests',join=k==='queue'
  const list=music?d.tracks:join?d.queue.map((s,i)=>[s,i?'Waiting':'Next']):d.ideas.map(([s,x],i)=>[s,x===1?'1 vote':num(x)+' votes'])
  const label=join&&d.current?'Up · '+d.current:k==='pitch'&&d.closed?'Voting closed':head
  const cue=join?list.length+' / '+Math.min(50,c.target):music?list.length+' queued':'!pick 1–4'
  const intro=clear(38,45,label,39,337,'start')+clear(594,45,cue,33,201,'end')
  const nameAt=r=>music&&f.credit==='Show'&&r[2]?'From '+r[2]:''
  const sleeve=(n,x,y)=>group(x,y,1,music?circle(0,0,31,paper,stroke(a,2))+circle(0,0,20,'none',stroke(primary,2,.7))+circle(0,0,10,coat)+P('lean',arc(0,0,24,.35,metallic,5),3):seal(0,0,.55,mid(0,19,n+1,55,70)))
  if(!list.length)write(166,intro+capValue(66,join?'!join to play':music?'No titles queued':'!pitch an idea',484,40))
  else if(mode==='Set list'){
   const show=list.slice(0,music?5:4),row=music?104:89
   write(70+row*show.length,intro+show.map((q,i)=>{
    const y=62+i*row,credit=nameAt(q)
    return bed(50,y,563,row-9,true)+sleeve(i,67,y+row/2-4)+tag(131,y+(credit?43:row*.6),q[0],music?36:39,246,'start',safeType)+tag(563,y+(credit?43:row*.6),q[1],30,160,'end')+(credit?tag(131,y+78,credit,26,355):'')
   }).join(''))
  }else{
   const main=k==='pitch'?[...list].sort((a,b)=>Number.parseInt(b[1])-Number.parseInt(a[1]))[0]:list[0]
   const next=list.filter(q=>q!==main)[0]
   write(285,intro+bed(26,65,587,152)+sleeve(list.indexOf(main),88,140)+P('in',tag(152,131,main[0],53,388,'start',safeType))+tag(151,181,main[1],35,185)+(nameAt(main)?tag(554,180,nameAt(main),28,181,'end'):'')+(next?clear(53,266,(k==='pitch'?'Also · ':'Next · ')+next[0],35,488,'start'):''))
  }
  return true
 }
 // Free audience activities, driven by local practice data. No stakes or prizes.
 if(k==='summit'){
  const name=d.n?person:'!claim',title=d.closed?'Time up':head
  const remaining=atlas60.timeLeft(d)||f.seconds
  const timing=(x,y,z,w)=>T(x,y,d.closed?'Held':remaining+'s',z,w,'middle',ringInk,'data-time60=""')
  if(mode==='Peak flag'){
   const peak=path('M-94 64L-38 -21L-24 4L0 -33L60 29L72 11L97 64Z',steel,stroke(dark,3))+path('M-28 9L0 -33L60 29L10 -4L0 9L-8 -1Z',white)+P('lean',line('M0 -35V-97',metallic,4)+path('M0 -98H62L48 -81L62 -63H0Z',coat)+group(22,-79,.39,glyph('star',punch)))
   write(213,bed(67,46,556,144)+group(110,114,.92,peak)+tag(231,99,title,30,200)+P('chase',tag(231,158,name,47,186,'start',safeType))+group(501,112,.89,rim(0,0,57,remaining/f.seconds)+timing(0,16,45,88)))
  }else write(295,clear(320,46,title,41,479)+bed(46,128,548,141)+P('soft',seal(320,123,.99,group(0,0,.86,crown),'Crest',true))+tag(94,235,name,50,236,'start',safeType)+timing(470,232,58,147))
  return true
 }
 if(k==='word'||k==='chain'||k==='odd'){
  const quick=mode==='Quick play',done=d.closed||d.success
  if(k==='odd'){
   const q=d.question
   const answer=j=>{
    const hot=d.chosen===j
    return group(0,0,1,mid(0,-8,j+1,31,54,hot?safeType:ringInk)+mid(0,31,q[0][j],30,106,hot?safeType:ringInk)+(hot?flick('M-31 42H31'):pins(-13,42,3)))
   }
   const intro=baseLabel(done?q[2]:head)
   if(quick)write(184,intro+map(4,j=>group(93+j*151,113,1,panel(-69,-50,138,109,paper,pix?1:9)+line('M-48 -46H48',primary,3)+answer(j))))
   else write(270,intro+map(4,j=>{
    const y=67+99*Math.floor(j/2),x=15+308*(j%2)
    return bed(x,y,298,85,true)+group(x+61,y+42,1,circle(0,0,23,d.chosen===j?a:paper,stroke(primary,2))+mid(0,11,j+1,31,34,d.chosen===j?punch:ringInk))+tag(x+99,y+54,q[0][j],35,153)
   }))
  }else if(k==='chain'){
   const last=d.chain.at(-1),hint=d.chain.slice(-3,-1).join(' · ')||head,tail=last.at(-1)
   const link=group(0,0,.87,mirror(panel(0,-19,38,38,paper,17)+path('M0 -16H17Q38 -16 38 0Q38 16 17 16H0','none',stroke(primary,6)))+line('M-16 0H16',metallic,7),-32)
   if(quick)write(135,strip(12,108)+group(75,67,.8,link)+tag(133,81,last,50,235)+tag(409,78,'Next',28,71)+group(534,64,.66,rim(0,0,51,1)+mid(0,20,tail,57,58,safeType)))
   else write(249,baseLabel(hint)+bed(22,72,410,145,true)+P('chase',tag(65,165,last,58,306,'start',safeType))+group(423,142,.91,link)+seal(530,137,1.21,mid(0,21,tail,59,77,safeType))+clear(532,240,'Next',26,139))
  }else if(id==='compass'){
   const hint=d.closed?d.word:d.puzzle[d.hints],title=d.closed?'Solved by '+person:head
   const needle=group(0,0,1,rim(0,0,73,d.hints/3)+map(12,i=>group(0,0,1,line('M0 -63V-55',ringInk,i%3?2:4),i*30))+group(0,0,1,P('lean',path('M0 -51L15 5L0 0L-15 5Z',primary)+path('M0 51L15 5L0 0L-15 5Z',secondary)+circle(0,0,6,metallic)),d.hints*71))
   if(quick)write(139,bed(44,9,576,115)+group(82,64,.72,needle)+tag(164,55,title,30,270)+tag(163,104,hint,44,395,'start',safeType)+pip(507,41,3,d.hints-1))
   else write(303,group(320,96,1.18,wings(1.52)+needle)+clear(320,213,title,37,505)+clear(320,274,hint,54,482))
  }else{
   const phrase=d.closed?d.word:id==='scramble'?d.scrambled:id==='missing'?Array.from(d.word).map(x=>d.letters.includes(x)?x:'·').join(''):(d.attempt||'·'.repeat(d.word.length))
   const hint=d.success?person+' solved it':d.closed?'Out of guesses':id==='missing'?(target-v)+' chances':id==='cipher'?d.correct+' in place':'Mix the letters'
   const n=phrase.length,w=Math.min(quick?57:99,(quick?307:559)/n)
   const tile=(x,y,j)=>{
    const hot=d.success||id==='missing'&&phrase[j]!=='·'||id==='cipher'&&d.attempt&&d.word[j]===phrase[j]
    const on=hot?punch:ringInk
    return group(x,y,w/92,P('press',panel(-40,-43,80,93,steel,7)+panel(-40,-46,80,90,hot?a:paper,pix?1:7)+mid(0,18,phrase[j],55,61,on)+line('M-20 31H20',on,2,.41),.45,j*.04),id==='scramble'&&!done?(j%2?4:-4):0)
   }
   if(quick)write(148,strip(12,123)+tag(54,62,head,33,175)+tag(54,110,hint,31,175)+map(n,j=>tile(419+(j-(n-1)/2)*w,73,j)))
   else write(224,clear(37,49,head,38,278,'start')+clear(600,50,hint,34,252,'end')+group(320,141,1,map(n,j=>tile((j-(n-1)/2)*w,0,j)))+flick('M118 212H522'))
  }
  return true
 }
 if(k==='survivor'){
  const names=d.roster,progress=d.open?'!in':d.success?'Winner':d.departed?d.departed+' out':names.length+' left'
  const intro=clear(36,46,head,40,301,'start')+clear(594,45,progress,34,238,'end')
  if(!names.length)write(160,intro+capValue(67,'Waiting for players',420,37))
  else if(mode==='Bracket'){
   const n=Math.ceil(names.length/2)
   write(80+n*84,intro+names.map((s,j)=>{
    const x=names.length===1?180:21+304*(j%2),y=65+84*Math.floor(j/2)
    return bed(x,y,290,75,true)+mid(x+144,y+50,s,37,203,safeType)
   }).join('')+(names.length>1?P('gain',line('M318 90v'+Math.max(25,84*n-55),metallic,3,.76)):''))
  }else write(206,intro+strip(63,128)+seal(88,122,.72,group(0,0,.95,d.success?crown:mid(0,18,names.length,51,65,safeType)))+tag(175,117,names.length===1?names[0]:names.slice(0,3).join(' · '),43,367)+rail(173,147,354,11,names.length/12,12))
  return true
 }
 if(k==='roll'){
  const points=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][clamp(v|0,1,6)]
  const die=panel(-53,-42,106,104,steel,pix?5:18)+panel(-53,-52,106,104,paper,pix?5:18)+points.map(n=>circle((n%3-1)*28,(Math.floor(n/3)-1)*28,9,primary,stroke(ringInk,1))).join('')
  if(mode==='Dice tray')write(218,bed(33,38,565,159)+group(134,112,1.43,P('roll',die),-8)+tag(255,96,head,36,260)+tag(255,161,person,54,181,'start',safeType)+tag(544,162,v,63,68,'end'))
  else write(116,strip(9,99)+tag(60,72,person,44,131)+map(6,i=>group(246+i*61,58,.45,i===v-1?die:circle(0,0,41,ringInk,'opacity=".14"')+mid(0,16,i+1,45,54))))
  return true
 }
 if(id==='draw'||id==='guess'){
  const guess=id==='guess',players=guess?d.tries:d.names?.size||0
  const cue=guess?d.hint==='Waiting for guesses'?'!guess 1–100':d.hint:d.winner||'!join to enter',footer=guess?players+' '+(players===1?'try':'tries'):players+' '+(players===1?'player':'players')
  const icon=guess?mid(0,23,'?',68,62):d.winner?crown:sig('Follow',primary)
  if(mode==='Mini score')write(136,strip(12,115)+group(82,69,.73,icon)+tag(149,52,head,30,231)+tag(566,53,footer,29,139,'end')+P('in',tag(149,104,cue,49,381,'start',safeType)))
  else write(276,clear(46,47,head,41,306,'start')+clear(586,47,footer,33,202,'end')+bed(25,75,590,169,true)+group(114,154,1.1,P('lean',seal(0,0,.94,icon)))+tag(208,171,cue,50,340,'start',safeType)+map(12,i=>P('dim',circle(120+36*i,217,5,i%2?a:b),2.5,-i*.19)))
  return true
 }
 if(id==='disc'){
  const wide=mode==='Arcade',step=wide?105:83,off=wide?139:117
  const pegs=map(4,j=>map(j+1,i=>{
   const x=320+step*(i-j/2),y=off+j*56
   return circle(x,y,10,metallic,stroke(ringInk,2,.75))+circle(x-3,y-3,3,white)
  }))
  const slots=map(5,j=>{
   const x=320+(j-2)*step,active=d.drops&&d.land===j
   return group(x,off+252,1,panel(-step*.43,-31,step*.86,59,active?a:paper,pix?0:12)+mid(0,11,[5,10,15,10,5][j],35,step*.74,active?punch:ringInk))
  })
  const pts=[[320,off-34],...(d.path||[]).map((slot,j)=>[320+step*(slot-(j+1)/2),off+29+j*56])]
  const [x,y]=pts.at(-1)
  const token=`<g transform="translate(${x} ${y})">`+(fire&&d.drops&&!matchMedia('(prefers-reduced-motion: reduce)').matches?`<animateTransform attributeName="transform" type="translate" values="${pts.map(p=>p.join(' ')).join(';')}" dur="${.84*pace}s" fill="freeze"/>`:'')+circle(0,0,19,coat,stroke(ringInk,3))+group(0,0,.54,glyph('star',punch))+'</g>'
  const inner=wide?bed(12,64,612,380,true)+group(320,off,1,mirror(line('M-43 -36L-254 178',primary,4,.42))):path(`M320 63L579 357H61Z`,paper,stroke(primary,3))
  write(off+327,clear(37,46,head,41,271,'start')+clear(598,44,d.drops?d.player+' +'+d.score:'!drop',35,253,'end')+inner+pegs+slots+token)
  return true
 }
 if(id==='wheel'){
  const list=String(c.wedges||'').split(',').map(s=>s.trim()),at=d.n%8,hot=list[at]||'—'
  const step=String(at+1).padStart(2,'0')+' / 08'
  if(mode==='Pointer strip'){
   write(167,clear(45,45,head,36,349,'start')+clear(595,43,step,33,147,'end')+strip(64,91)+P('chase',mid(320,126,hot,48,289,safeType))+group(320,109,1,mirror(group(233,0,1,path('M-29 0L12 -20V20Z',primary)+line('M26 -20V20',ringInk,3))))+pointer(319,78))
  }else write(318,baseLabel()+bed(49,65,542,231,true)+mid(320,116,list[(7+at)%8]||'—',28,337)+tab(70,137,492,84,a)+P('press',padInk(320,198,hot,55,366,'middle',punch))+mid(320,264,list[(at+1)%8]||'—',28,326)+group(320,181,1,mirror(circle(248,0,22,paper,stroke(ringInk,3))+circle(248,0,10,metallic))))
  return true
 }
 if(id==='keys'){
  const caps=mode==='Keycaps'
  const labels=atlas60.padLabels(f)
  const pad=(x,y,i)=>{
   const down=i===d.key,ink=down?punch:ringInk
   const plate=caps?(panel(-57,-51,114,115,steel,pix?0:12)+panel(-52,down?-43:-52,104,98,down?a:paper,pix?0:10)+line('M-36 44H36',down?white:primary,4)):group(0,0,.87,seal(0,0,.98,'','Simple')+(down?circle(0,0,50,a):''))
   const glyph=f.keys==='Arrows'?group(0,0,1,line('M-21 0L0 -21L21 0M0 -17V23',ink,7),[0,-90,180,90][i]):mid(0,18,labels[i],58,72,ink)
   const body=plate+group(0,down?5:0,1,glyph)
   return group(x,y,1,down?P('press',body):body)
  }
  if(caps)write(286,map(4,i=>pad(i?320+138*(i-2):320,i?204:70,i))+group(320,83,1,mirror(flick('M90 -3H183L212 26'))))
  else write(158,strip(10,131)+map(4,i=>pad(111+137*i,73,i)))
  return true
 }
 if(['cameraSkin','ice','snow','spotShow'].includes(id)){
  const h={'9:16':1138,'4:3':480,'1:1':640,'16:9':360}[f.ratio]||640
  const frame=(fn)=>map(4,i=>group(i%2?626:14,i>1?h-14:14,1,`<g transform="scale(${i%2?-1:1} ${i>1?-1:1})">${fn(i)}</g>`))
  if(id==='cameraSkin'){
   const clean=mode==='Corners'
   const trim=clean?(pix?'M0 83V28H12V12H26V0H111':'M0 80V22L22 0H128'):'M0 99V7L7 0H178'
   const corner=frame(i=>path(trim,'none',stroke(paper,17))+path(trim,'none',stroke(i%2?a:b,7))+glint(trim,white,3,4.9)+
    (clean?line('M14 68V40L43 13H93',metallic,3):group(30,6,1,pins(0,0,6)))+
    (pix?panel(1,1,13,13,metallic):C?lit(12,11,.96):path('M-6 -5H19L-6 19Z',coat)))
   const caption=f.caption==='None'?'':group(320,f.caption==='Top'?32:h-32,1,bed(-154,-28,308,56,true)+mid(0,12,f.captionText,34,211))
   const full=`M15 16H625V${h-16}H15Z`
   const field=clean?'':path(full,'none',stroke(paper,9,.9))+path(full,'none',stroke(metal,2))+frame(()=>line('M-1 124V147',a,6))
   write(h,field+corner+caption)
  }else if(id==='ice'){
   const shards=mode==='Prism',frost=g(white+' '+b+' '+a+' '+white)
   const icy=frame(i=>{
    const bed=shards?'M-7 -8H236L99 12L181 29L67 23L83 89L18 60L4 176L-7 218Z':'M-7 151V-8H228Q182 26 126 8Q110 16 102 50Q93 14 65 29Q21 20 26 80Q16 80 16 161Z'
    return path(bed,frost,stroke(white,1,.77)+' opacity=".88"')+map(5,j=>group(8+j*35,0,.64+Math.sin(j*2.6)*.29,path('M0 0L24 6L10 71Z',metallic)+path('M11 6L24 6L10 71Z',a,'opacity=".5"')+lit(5,25,.54,white,-j*.6)))+glint(bed)+glint('M-5 148V-6H179')
   })
   const border=`M8 7H632V${h-8}H8Z`
   write(h,path(border,'none',stroke(frost,11,.76))+icy)
  }else if(id==='snow'){
   const petals=mode==='Petals',count=mini?10:({Sparse:13,Steady:24,Flurry:43})[f.density],side=f.drift==='Across',reverse=f.drift==='Reverse'
   const particles=map(count,i=>{
    const x=31+i*379%574,y=29+i*83%(h-60),size=.38+.31*(1+Math.sin(i*3.72)),hue=[white,a,b,white][i%4]
    const glyph=petals?path('M-1 13Q-25 -14 -4 -10Q0 -19 12 -11Q21 -4 -1 13Z',hue)+line('M0 9V-5',paper,1.5,.48):i%3?dot(0,0,.89,hue):circle(0,0,4,hue)
    const spin=P(petals?'lean':'wink',group(0,0,size,glyph,i*47),3+(i%5)*.28,-.6*i)
    const start=side?-x:reverse?h-y:-y,stop=side?640-x:reverse?-y:h-y
    const a0=side?start+'px,0':('0,'+start+'px'),b0=side?stop+'px,0':('0,'+stop+'px')
    return group(x,y,1,`<g style="--a71:${a0};--b71:${b0}">${P('drift',spin,8+(i%9),-i*3.2-1)}</g>`)
   })
   write(h,`<clipPath id="${sid}air">${panel(1,1,638,h-2,paper)}</clipPath><g clip-path="url(#${sid}air)">${particles}</g>`)
  }else{
   const medal=mode==='Medal reveal',y=h/2,hue=f.mode
   const glyph=(x,y,z)=>hue==='Gift'?tile('Rose',x,y,z):group(x,y,z*.014,sig(hue,primary))
   if(medal){
    const size=h>500?1.68:1.01,cy=y-(h>500?118:92)
    write(h,group(320,cy,size,wings(1.52)+seal(0,0,1.02,'','Laurel'))+P('press',face(f,0,person,320,cy,74*size,a,b)||glyph(320,cy,73*size))+bed(52,y-16,536,124)+mid(320,y+25,head+' · '+hue,30,391)+P('step',mid(320,y+87,person,56,386,safeType))+clear(320,y+155,f.line,38,450))
   }else write(h,clear(38,y-78,head,43,441,'start')+bed(67,y-50,549,139)+seal(104,y+14,1.17,'')+(face(f,0,person,104,y+14,86,a,b)||glyph(104,y+14,83))+tag(213,y+1,hue,30,348)+P('chase',tag(213,y+63,person,53,335,'start',safeType))+clear(559,y+140,f.line,35,450,'end'))
  }
  return true
 }
 if(id==='pet'){
  const jet=mode==='Jet pack'
  const pod=g(white+' '+a+' '+paper+' '+b+' '+white)
  const glass=g('#3b4965 #131a29 #070814','r')
  const ear=f.finish==='Spark'?path('M32 -50L87 -111L103 -28Z',pod,stroke(dark,5)):f.finish==='Luna'?path('M57 -51Q125 -184 89 -17Z',pod,stroke(dark,5)):panel(85,-33,34,75,metallic,17)+line('M106 -17V19',a,7)
  const helmet=mirror(ear)+panel(-99,-64,198,134,pod,52)+panel(-83,-43,166,94,glass,38)+line('M-62 -24Q-40 -38 -13 -34',white,5,.56)+P('eye',mirror(d.success?line('M21 3Q34 -13 49 3',a,8):oval(37,1,11,18,a)+oval(34,-5,4,6,white,.9)),7.3)+line('M-11 24Q0 33 13 24',white,4)
  const unit=oval(0,93,65,52,pod)+group(0,98,.93,gem(0,0,1.1))+mirror(group(68,85,1,panel(-13,-26,29,61,metallic,14),-28))+P('sway',helmet,5.5)
  const thrusters=mirror(group(62,133,1,P('live',path('M-17 0L1 68L17 0Z',coat)+path('M-10 2L0 42L11 2Z',white))+panel(-19,-14,38,19,steel,4)))
  const dock=panel(-121,121,242,48,steel,16)+panel(-109,131,218,25,paper,6)+rail(-99,136,198,15,r,10)
  const node=group(320,145,1.12,(jet?thrusters:'')+unit+(jet?'':dock))
  write(458,oval(320,365,138,12,dark,.42)+P(jet?'wave':'soft',node,4.52)+clear(321,423,head,46,435)+(jet?rail(171,437,298,10,r,10):''))
  return true
 }
 // Gift Cinema is intentionally transparent around the sender and edge effects.
 if(id==='giftCinema'){
  const portrait=f.ratio==='9:16',h=portrait?1138:360,cy=portrait?475:132
  const short=portrait?1:.57,fx=f.composition,sender=d.person||'Nova'
  const rec=d.record71||sources71.describe(c),name=rec.gift,qty=rec.count
  const local=!!activeMedia(c)&&f.visual71==='My silent file'
  const bits=map(24,i=>{
   const seed=(i*73)%101,near=i%3===0,col=[a,metallic,b,white][i%4]
   const z=near?.60:.34
   const item=C?jewel(0,0,z,true,i%2?'Hearts':'Stars'):pix?panel(-7,-7,14,14,col,0):
    M?circle(0,0,near?6:4,col):path('M-5 -11H6L3 9L-5 12Z',col)
   const x=(i%2?638:-2)+(i%2?-1:1)*(22+seed*1.14)
   const y=24+(h-48)*((i*37)%97)/97
   return group(x,y,1,P(i%3?'wink':'lean',item,2.9+seed/55,-i*.31),i*21)
  })
  const corners=map(4,i=>{
   const route=pix?'M0 90V43H9V27H19V13H35V0H90':C?'M0 104V45Q0 0 50 0H116':'M0 86V34L34 0H122'
   return group(i%2?625:15,i>1?h-15:15,1,`<g transform="scale(${i%2?-1:1} ${i>1?-1:1})">${line(route,paper,11)+line(route,coat,5)+glint(route,white,3.6,2.9)}</g>`)
  })
  let art=bits+corners
  if(!local){
   const jewelCore=P('soft',group(0,0,1,tile(name,0,0,portrait?160:152)),3.8)
   const gemLine=seal(0,0,1.64,'','Simple',false,false)
   let motifs=''
   if(fx==='Supernova'){
    motifs=P('rotor',map(24,i=>{
     const y=i%3===0?224:170
     return group(0,0,1,P('live',path(`M0 -${y}L6 -128L0 -112L-6 -128Z`,i%3===1?a:i%3===2?b:metallic)+circle(0,-y-9,3,white),3.9,-.24*i),i*15)
    }),26)+circle(0,0,120,'none',stroke(foil||a,3,.9))
   }else if(fx==='Ribbon rush'){
    motifs=map(6,i=>{
     const route='M-280 24Q-206 -148 -107 -29T120 -35T280 -54'
     return group(0,0,1,line(route,paper,14,.92)+line(route,i%2?a:b,7)+glint(route,white,5,2.3+i*.22),i*12-24)
    })+wings(1.6)
   }else{
    motifs=P('lean',map(3,i=>group(0,0,1,oval(0,0,213,89,'none',1).replace('/>',' '+stroke(i%2?a:b,5)+'/>')+
     P('wink',jewel(212,0,.86,true)+lit(-211,0,1.9),2.7,-i),i*60)),5.7)
    motifs+=P('rotor',map(8,i=>group(0,0,1,lit(0,-191,i%2?.95:1.28),i*45)),17)
   }
   const halo=group(320,cy,short,motifs+gemLine+jewelCore)
   art+=P('press',halo)
  }
  const show=f.viewerFace==='On',w=portrait?486:417,z=portrait?1:.85
  const y=local?(portrait?999:304):(portrait?765:288)
  const label=bed(-w/2,-62,w,124,true)+glint(`M${-w/2+36} -60h${w-76}`)+
    face(f,0,sender,-w/2+69,0,89,a,b)+
    mid(show?44:0,-2,sender,show?43:48,w-(show?150:60),safeType)+
    mid(show?44:0,38,name+'  ×'+num(qty),30,w-(show?150:60),ringInk)
  write(h,art+group(320,y,z,P('press',label)))
  return true
 }

 return false
}
return {css,render,placePhoto,showFace,profileLayer,face,keyFor,chosen,supports,fields,defaults,enhanced,standings,init,move,clock,seconds,timerRow,syncClock,tryButtons,optionPanel,sheet,alignCurrent,choose,key,turn,refresh,visual}
})()
