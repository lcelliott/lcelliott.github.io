/* GOATIX local browser outputs
   A normal source must never fall back to a rehearsal, even on an older saved link.
   Only the separately opened practice page can receive throwaway examples.
   No external relay, stream connection, profile or viewer event storage. */
const sources71=(()=>{
'use strict'
const blank='<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';style-src \'unsafe-inline\'"><style>html,body{margin:0;overflow:hidden;background:transparent}</style><body></body></html>'
const waiting=new Set(('currentFollowers place league count watch stats statLoop giftCount commentCount shareCount likeCount battle actionStrip hearts wall burst giftTrio giftLoop firework giftCinema giftGallery jar train raid').split(' '))
const needs=id=>waiting.has(id)||broadcast71.profileLayer({type:id})
const graphics=doc=>Array.from(String(doc).replace(/data-graphic="(?:count|follow)" data-basis147="account"/g,'data-graphic="currentFollowers"').matchAll(/\bdata-graphic=["'](\w+)["']/g),a=>a[1])
function armed(doc){
 if(typeof doc!=='string')return {doc:blank,ids:[]}
 const ids=graphics(doc).filter(needs)
 if(!ids.length)return {doc,ids}
 if(!doc.includes('<main>')||!doc.includes('data-mix='))return {doc:blank,ids}
 // Only remove whole source layers. Leave transforms and indexes of timers intact.
 const result=doc.replace(/<main>([\s\S]*?)<\/main>/,(_,inside)=>{
  const keep=inside.split(/(?=<div data-mix=")/).filter(part=>!graphics(part).some(needs)).join('')
  return '<main>'+keep+'</main>'
 })
 return {doc:!graphics(result).length||graphics(result).some(needs)?blank:result,ids}
}
const practice=()=>new URLSearchParams(location.search).get('practice')==='1'
const safeOutput=data=>armed(data).doc
const sampleLabel=id=>id==='randomRank'?'Test follow':id==='currentFollowers'?'Show sample total':id==='giftGallery'?'Unlock next sample':id==='topGift'?'Test Lion':id==='topStreak'?'Test Rose ×12':id==='ranks'?'Test gift ranking':id==='giftCinema'?'Test gift animation':'Show rehearsal'
function intro(ids){
 if(ids.includes('currentFollowers'))return 'Account layers are transparent on this link. Profile readings stay private in the paired Studio monitor. Use the test screen for a sample.'
 return ids.length?'Event layers start transparent. This profile has no connected TikTok feed. The copied link never shows a practice event. Other scene layers keep their positions.':'Copies a transparent snapshot in this browser profile.'
}
function trialPanel(url,ids){
 if(!ids.length)return ''
 return `<div class="testPanel71"><b>Rehearsal only</b><small>Open a separate test screen in this profile, then send a sample. Closing this dialog clears the test output.</small>
 <div class="row"><a id="testView71" target="_blank" rel="noopener" href="${esc(url)}&amp;practice=1">Open test screen ↗</a>
 <button type="button" id="sendTest71">${ids.length!==1?'Test scene':sampleLabel(ids[0])}</button>
 <button id="repeatTest71" type="button" disabled>Repeat same event</button>
 <button id="resetTest71" type="button">Reset</button>
 <button id="exitTest71" type="button">Disconnect</button></div>
 <small id="statusTest71" role="status">Waiting for the test screen.</small></div>`
}
function listener(id,frame){
 document.title='GOATIX · Rehearsal only'
 frame.srcdoc=blank
 const key=marker()
 if(!window.BroadcastChannel||!key||!/^[0-9a-f-]{36}$/.test(key))return
 const instance=crypto.randomUUID()
 const overlay=frame.cloneNode(false)
 overlay.setAttribute('title','Full-screen test effect');overlay.style.pointerEvents='none';overlay.srcdoc=blank
 document.body.append(overlay)
 const pipe=new BroadcastChannel('gx-rehearse71:'+id),seen=new Set()
 let session='',due=0,expiry=0,cueTimer=0
 function clear(){clearTimeout(cueTimer);clearTimeout(expiry);frame.srcdoc=blank;overlay.srcdoc=blank}
 pipe.onmessage=({data:m})=>{
  if(!m||m.session!==key||m.target&&m.target!==instance)return
  if(m.op==='knock'){pipe.postMessage({ready:instance,room:key});return}
  if(m.op==='keep'){if(session===m.session)due=Date.now()+12000;return}
  if(m.op==='reset'){if(!session||session===m.session){session='';clear();seen.clear()}return}
  if((m.op==='restore'||m.op==='effect')&&seen.has(m.id))return
  if(m.op==='sample'&&seen.has(m.id)){pipe.postMessage({duplicate:m.id});return}
  if(!['sample','effect','restore'].includes(m.op)||typeof m.id!=='string'||typeof m.doc!=='string'||m.doc.length>24000000||!m.doc.startsWith('<!doctype html>'))return
  session=m.session;due=Date.now()+12000
  seen.add(m.id);if(seen.size>180)seen.delete(seen.values().next().value)
  if(m.op==='effect'){
   overlay.srcdoc=m.doc;clearTimeout(cueTimer)
   cueTimer=setTimeout(()=>overlay.srcdoc=blank,Math.min(15,Math.max(1,Number(m.seconds)||5))*1000)
   pipe.postMessage({shown:m.id,room:key});return
  }
  clearTimeout(expiry);frame.srcdoc=m.doc
  if(m.seconds>0)expiry=setTimeout(clear,Math.min(15,m.seconds)*1000)
  if(m.op!=='restore')pipe.postMessage({ack:m.id,room:key})
 }
 const watch=setInterval(()=>{if(session&&Date.now()>due){clear();session=''}},1000)
 window.addEventListener('pagehide',()=>{clearInterval(watch);pipe.close();clear()},{once:true})
 pipe.postMessage({ready:instance,room:key})
}
let active=null,localRecords
function withRecords(rows,fn){const prior=localRecords;try{localRecords=rows;return fn()}finally{localRecords=prior}}
const records=()=>localRecords
function sampleEvent(c,id){
 const f=atlas60.pref(c),streak=c.type==='topStreak'||f.rankingBy==='Best streak'
 const evt=describe(c)
 return {id,event:'Gift',user:streak?'Mika':'Luna',amount:streak?12:evt.count,coins:streak?1:evt.coins,giftId:streak?'5655':evt.id,gift:streak?'Rose':evt.gift,end:true,final:true,combo:id}
}
function testFrame(c,e){
 const item={sender:e.user,seq:1,id:e.giftId,combo:e.combo,count:e.amount,coins:e.coins,gift:metadata(e.giftId)?.name||e.giftName||e.gift,end:true}
 return withRecords([item],()=>{
  const d=widgetModel(c)
  d.person=e.user;d.what=e.event;d.n=1
  if(c.type==='giftCinema'){const a=cue(c,d,e,atlas60.pref(c));if(!a.ok)throw Error(a.note)}
  if(c.type==='ranks'){
   const f=atlas60.pref(c),score=f.rankingBy==='Gift coins'?e.amount*e.coins:e.amount
   d.board=[[e.user,score]];d.order=[];d.value=score;d.leadingGift71=item.gift
  }
  const asset=activeMedia(c),player=asset?'<script>('+playPrize.toString()+')(document)<\/script>':''
  let doc=render60(c,d,'',player,asset)
  if(asset?.data60)doc=doc.replaceAll(asset.url,asset.data60)
  if(asset&&doc.includes('blob:'))return {doc,asset}
  return {doc}
 })
}
function embedded(src){
 if(!src.asset)return Promise.resolve(prepare60(src.doc))
 return new Promise((ok,no)=>{
  const r=new FileReader()
  r.onload=()=>ok(prepare60(src.doc.replaceAll(src.asset.url,r.result)))
  r.onerror=()=>no(Error('File unavailable'))
  r.readAsDataURL(src.asset.blob)
 })
}
function rankRun(slot,key,original){
 const doc=mixer.rankTrial148(slot,key,original)
 if(!doc)throw Error('No current rank layer')
 const expiry=()=>{
  for(const el of document.querySelectorAll('[data-test-rank]')){
   const s=+el.getAttribute('data-test-rank')
   if(Number.isInteger(s)&&s>=2&&s<=12)setTimeout(()=>{el.replaceChildren();el.hidden=true},s*1000)
   else el.remove()
  }
 }
 return doc.replace('</html>',()=>'<script>('+expiry.toString()+')()<'+ '/script></html>')
}
function start(id,ids,original,slot){
 if(active)active()
 if(!ids.length||!$('sendTest71'))return
 const resetBtn=$('resetTest71'),note=$('statusTest71'),send=$('sendTest71'),repeat=$('repeatTest71'),close=$('exitTest71'),dialog=$('pop35')
 if(!window.BroadcastChannel){note.textContent='Test screens need BroadcastChannel.';send.disabled=true;return}
 const pipe=new BroadcastChannel('gx-rehearse71:'+id),post=(op,obj)=>pipe.postMessage({op,session:demo.token(),...obj})
 const t=slot.startsWith('widget:')&&ids.length===1&&widgetConfig?.type===ids[0]?structuredClone(widgetConfig):null
 const liveSample=t&&['topGift','topStreak','ranks','giftCinema'].includes(t.type)
 if(liveSample)note.parentElement.insertAdjacentHTML('beforeend',roomPanel())
 const demo=roomDemo(post,id,t)
 if(liveSample)$('changeRoom71').onclick=()=>{reset();ready=false;demo.fresh();note.textContent='New room · open the test screen to begin.'}
 const f=t?atlas60.pref(t):{},rank=t?.type==='randomRank'?widgetModel(t):null,seconds=rank?f.hold148:t?.type==='giftCinema'?f.duration71:0,queue=[]
 let last='',version=0,timer,ack,busy=false,ready=false,pulse,lastAt=0,closed=false
 let album=t?.type==='giftGallery'?widgetModel(t):null
 function reset(){
  version++;lastAt=0;last='';busy=false;queue.length=0;repeat.disabled=true;clearTimeout(ack);clearTimeout(timer)
  if(album)album=widgetModel(t)
  if(rank)gxLadder.init(f,rank)
  post('reset');demo.reset(closed);note.textContent='Rehearsal cleared.'
 }
 function cleanup(){
  if(closed)return
  closed=true;reset();clearInterval(pulse);pipe.close();send.disabled=repeat.disabled=close.disabled=resetBtn.disabled=true
  note.textContent='Test disconnected. Recopy for a new rehearsal.'
  dialog.removeEventListener('close',cleanup);window.removeEventListener('pagehide',cleanup)
  active=null
 }
 async function next(){
  if(busy||closed||!queue.length)return
  const key=queue.shift(),epoch=version;busy=true
  try{
   if(album){
    if(album.album.rows.every(row=>row.done)){
     busy=false;note.textContent='All sample gifts collected. Reset to play again.';return
    }
    gxGallery.play(t,album,null,'')
   }
   if(rank&&!gxLadder.trial(t,rank,-1,key)){busy=false;note.textContent=rank.note;return}
   if(rank&&widgetConfig?.type==='randomRank'&&JSON.stringify(atlas60.pref(widgetConfig))===JSON.stringify(f)){
    gxLadder.trial(widgetConfig,widgetData,-1,key)
    paintWidget();if($('widgetNotice'))$('widgetNotice').textContent=widgetData.note
   }
   const doc=rank?prepare60(render60(t,rank)):!t&&ids.includes('randomRank')?rankRun(slot,key,original):album?prepare60(render60(t,album)):liveSample?await embedded(testFrame(t,sampleEvent(t,key))):original
   if(epoch!==version||closed)return
   if(doc.length>24000000)throw Error('Use a smaller test file.')
   last=key;repeat.disabled=false;post('sample',{id:key,doc,seconds});if(!seconds&&liveSample)demo.remember({id:key,doc})
   if(album)demo.remember({id:key,doc:prepare60(render60(t,{...album,n:0,album:{...album.album,at:0,unlock:''}}))})
   clearTimeout(ack)
   ack=setTimeout(()=>{ready=false;note.textContent='No response. Open the test screen first.'},2000)
   timer=setTimeout(()=>{busy=false;next()},seconds*1000)
  }catch(e){if(!closed&&epoch===version){busy=false;note.textContent=ids.includes('randomRank')?'Recopy the current layer or scene to test its ranks.':'Could not show sample. Check the chosen gift, minimum and local file.'}}
 }
 pipe.onmessage=({data:m})=>{
  if(m?.ready&&m.room===demo.token()){ready=true;note.textContent='Connected to the test screen.';demo.redraw(m.ready)}
  if(m?.duplicate===last)note.textContent='Duplicate ignored · same event ID.'
  if(m?.ack&&m.ack!==last&&m.room===demo.token())note.textContent='Room updated · rehearsal only.'
  if(m?.ack===last){clearTimeout(ack);note.textContent=(rank?'Sample follow · '+rank.badge+' · ':'Rehearsal received · ')+(seconds?seconds+'s':'reset to clear')}
 }
 send.onclick=()=>{
  if(!ready){post('knock');note.textContent='Open the test screen first.';return}
  if(seconds&&Date.now()-lastAt<(rank?1:f.cooldown71)*1000){note.textContent='Cooldown active.';return}
  if(seconds&&busy&&f.backlog71==='Skip new'){note.textContent='Animation in progress. Skipped.';return}
  if(queue.length>=12){note.textContent='Rehearsal queue full.';return}
  lastAt=Date.now();queue.push(crypto.randomUUID());if(busy)note.textContent='Queued · '+queue.length;next()
 }
 repeat.onclick=()=>{if(last){post('sample',{id:last,doc:blank,seconds});note.textContent='Checking the repeated ID…'}}
 close.onclick=cleanup;$('resetTest71').onclick=reset
 dialog.addEventListener('close',cleanup);window.addEventListener('pagehide',cleanup)
 pulse=setInterval(()=>post('keep'),3000);post('knock');active=cleanup
}
// One feed per room. Never combine provider-global gifts with their native
// equivalents. Records are in memory, scoped to this explicit session.
function ledger(room,path='global'){
 const seen=new Set(),group=new Map(),gifts=new Map(),streaks=new Map()
 let total=0,closed=false,gift=null,streak=null
 const inspect=()=>({total,top:gift,streak,gifters:[...gifts.values()].sort((a,b)=>b.coins-a.coins),streakers:[...streaks.values()].sort((a,b)=>b.count-a.count)})
 const reason=why=>({accepted:false,why})
 function receive(frame){
  const e=frame||{}
  if(closed||!room||room!==e.room||e.path!==path)return reason('scope')
  if(typeof e.id!=='string'||!e.id||e.id.length>128||typeof e.actor!=='string'||!e.actor||e.actor.length>96||
    typeof e.giftId!=='string'||!/^[1-9]\d{0,17}$/.test(e.giftId)||!Number.isSafeInteger(e.count)||e.count<1||e.count>9999||
    typeof e.end!=='boolean'||!Number.isSafeInteger(e.coins)||e.coins<0||e.coins>999999||typeof e.name!=='string'||!e.name.trim()||e.name.length>80)return reason('invalid')
  const combo=typeof e.combo==='string'&&e.combo.length<=128?e.combo:''
  if(!combo&&(!e.end||e.streakable===true&&e.count>1))return reason('missing group')
  if(seen.has(e.id))return reason('duplicate')
  const id=JSON.stringify([e.actor,e.giftId,combo||e.id])
  const prev=group.get(id)
  if(prev?.end)return reason('closed')
  if(prev&&(prev.coins!==e.coins||e.count<prev.count||!e.end&&e.count===prev.count))return reason('late')
  if(seen.size>=30000)return reason('capacity')
  seen.add(e.id)
  const row={id,actor:e.actor,user:e.name.slice(0,40),giftId:e.giftId,coins:e.coins,count:e.count,end:e.end}
  group.set(id,row)
  if(!e.end)return reason('progress')
  // Only the final cumulative count is credited. No sum of the progress frames.
  const value=e.coins*e.count
  total+=e.count
  const past=gifts.get(e.actor)
  gifts.set(e.actor,{user:row.user,actor:row.actor,coins:(past?.coins||0)+value,count:(past?.count||0)+e.count,giftId:e.giftId})
  if(e.coins>0&&(!gift||value>gift.coins*gift.count))gift=row
  if(e.streakable===true&&e.count>=2&&e.giftId!=='7934'){
   if(!streak||e.count>streak.count)streak=row
   if((streaks.get(e.actor)?.count||0)<e.count)streaks.set(e.actor,row)
  }
  return {accepted:true,event:{id:e.id,event:'Gift',gift:e.giftId,giftId:e.giftId,amount:e.count,coins:e.coins,combo,comboEligible:e.streakable===true,user:row.user,end:true,viewer:'Guest'}}
 }
 function disconnect(){closed=true;seen.clear();group.clear();gifts.clear();streaks.clear();total=0;gift=null;streak=null}
 return {inspect,receive,disconnect}
}
function roomPanel(){
 return `<details class="room71"><summary>Rehearse a Rose streak</summary>
 <p>Run one completed combo from Mika. The test room counts only the final three Roses and ignores duplicates.</p>
 <label for="roomEffect71">Full-screen effect</label>
 <select id="roomEffect71"><option value="">${widgetConfig?.type==='giftCinema'?'This animation':'Supernova · 3 seconds'}</option>${rules.filter(r=>r.on&&r.event==='Gift'&&r.acts.includes(6)&&r.effect71).map(r=>`<option value="${esc(r.id)}">${esc(r.title)} · ${esc(settings(r.effect71).composition)}</option>`).join('')}<option value="none">Leader only</option></select>
 <small>Uses the selected visual and its gift filters only. No other rule steps, sound or stream actions run.</small>
 <div class="row"><button id="comboTest71" type="button">Run Rose ×3</button><button id="changeRoom71" type="button">New test room</button></div>
 <output id="roomResult71" role="status">No gifts in this room.</output></details>`
}
const marker=()=>new URLSearchParams(location.search).get('room')
function roomDemo(controller,id,selected){
 const link=$('testView71'),url=new URL(link.href),out=$('roomResult71'),run=$('comboTest71')
 let room,session,fx=0,current,interval,version=0,lastAt=0
 function fresh(){
  room?.disconnect()
  session=crypto.randomUUID();current=null;fx=0;version++;lastAt=0;clearInterval(interval)
  if(run)run.disabled=false
  room=ledger(session,'rehearsal');url.searchParams.set('room',session);link.href=url.href
  if(out)out.textContent='No gifts in this room.'
 }
 fresh()
 function reset(stop=false){
  version++;room?.disconnect();clearInterval(interval)
  if(run)run.disabled=stop
  if($('changeRoom71'))$('changeRoom71').disabled=stop
  current=null;fx=0;lastAt=0
  if(!stop)room=ledger(session,'rehearsal')
  if(out)out.textContent=stop?'Test room closed.':'No gifts in this room.'
 }
 function redraw(target){
  if(current)controller('restore',{...current,target})
 }
 const emit=async(e,r,snap,epoch)=>{
  const original=selected.type==='giftCinema'
  const conf=original?dress(initialWidget(widgetTypes.find(t=>t.id==='topStreak'),true),selected.pack||3,true):structuredClone(selected)
  if(original){for(const key of ['gamer','minimal','cute','other'])conf[key]=selected[key];conf.studio60={...conf.studio60,composition:'Record bar',viewerFace:atlas60.pref(selected).viewerFace}}
  conf.size=Math.min(64,conf.size||56);conf.position=original?'Top':conf.position
  const best=conf.type==='ranks'&&atlas60.pref(conf).rankingBy!=='Best streak'?snap.total:e.amount
  const doc=await embedded(testFrame(conf,{...e,amount:best}))
  if(epoch!==version)return
  current={id:e.id,doc};controller('sample',current)
  let reason=''
  if(r){
   const setting=settings(r.effect71)
   if(!match(r.gift,e.giftId)||r.minCoin>e.coins*e.amount||r.amount>e.amount||r.role!=='Everyone')reason=' · did not match rule'
   else if(lastAt&&Date.now()-lastAt<Math.max(r.cool*1000,setting.duration71*1000))reason=' · cooldown'
   else{
    const conf=selected.type==='giftCinema'&&!r.id?selected:graphic(r,e).c
    const image=await embedded(testFrame(conf,e))
    if(epoch!==version)return
    fx++;lastAt=Date.now();controller('effect',{id:e.id+'-effect',doc:image,seconds:setting.duration71})
   }
  }
  out.textContent='Mika · '+snap.total+' gifts · best ×'+snap.streak.count+' · '+fx+' effect'+(fx===1?'':'s')+reason+' · duplicates ignored'
 }
 if(run)run.onclick=()=>{
  const combo=crypto.randomUUID(),key=$('roomEffect71').value
  const r=key==='none'?null:key?rules.find(x=>x.id===key):{
   event:'Gift',role:'Everyone',gift:selected.type==='giftCinema'?selected.giftId:'5655',
   amount:1,minCoin:selected.type==='giftCinema'?atlas60.pref(selected).minimum71:3,
   cool:selected.type==='giftCinema'?atlas60.pref(selected).cooldown71:0,
   effect71:selected.type==='giftCinema'?atlas60.pref(selected):{composition:'Supernova',duration71:3},
   look:{style:rx.styleKey(selected.pack||3),revision:3,world:selected.world,cute:selected.cute,minimal:selected.minimal,gamer:selected.gamer,other:selected.other}
  }
  const epoch=version
  run.disabled=true
  const steps=[[1,false],[2,false],[3,false],[3,true],[3,true],[3,true]]
  let i=0
  const tick=()=>{
   const [count,end]=steps[i]
   const e={room:session,path:i===5?'native':'rehearsal',id:combo+':'+i,actor:'mika',name:'Mika',combo,giftId:'5655',streakable:true,coins:1,count,end}
   const result=room.receive(e)
   if(!end)out.textContent='Mika · Rose ×'+count+' · waiting for completion'
   if(result.accepted)emit(result.event,r,room.inspect(),epoch).catch(()=>{out.textContent='Test output unavailable. Check the selected media.'})
   if(++i>=steps.length){clearInterval(interval);run.disabled=false}
  }
  tick();interval=setInterval(tick,270)
 }
 return {fresh,reset,redraw,token:()=>session,remember(frame){current=frame}}
}

// No TikTok video is bundled. Animation is all GOATIX vector art unless the
// user explicitly selects an authorised silent local clip for that exact ID.
const plans=['Supernova','Ribbon rush','Orbital bloom']
const voices=['Initials or picture','Hidden']
const formats=['9:16','16:9']
const fileFits=['Contain','Cover']
const layers=['GOATIX effect','My silent file']
const queues=['Queue','Skip new']
const idOf=e=>String(e?.giftId||e?.gift_id||e?.gift||'')
function metadata(input){
 const name=String(input||'').trim()
 if(!name)return null
 for(const [key,[id,coins]] of Object.entries(atlas60.gifts))if(id===name||key.toLowerCase()===name.toLowerCase())return {id,coins,name:key}
 return giftBook.byID(name)||giftBook.named(name)||null
}
function describe(c,e=null){
 const f=atlas60.pref(c),pick=e?idOf(e):c.giftId
 const obj=metadata(pick)||(pick?{name:e?.giftName||c.giftName||String(pick),id:String(pick),coins:e?.coins||c.unitCoins||0}:metadata('6369'))
 const coins=Math.max(0,Number(e?.coins??obj.coins)||0)
 return {gift:obj.name,id:obj.id,coins,count:e?e.amount:Math.max(1,Math.ceil((f.minimum71||0)/Math.max(1,coins)))}
}
function qualifies(f,e){
 return e?.event==='Gift'&&e.final!==false&&e.complete!==false&&e.end!==false&&e.type!=='gift_streak'&&Number.isSafeInteger(e.amount)&&e.amount>0&&e.amount<=9999999&&(!f.minimum71||Number.isFinite(e.coins)&&e.coins>0&&e.amount*e.coins>=f.minimum71)
}
function match(a,b){
 if(!a)return true
 const row=metadata(a),evt=metadata(b)
 return row&&evt?row.id===evt.id:String(a).toLowerCase()===String(b).toLowerCase()
}
function cue(c,d,e,f){
 const row=describe(c,e)
 if(!e)e={event:'Gift',amount:row.count,gift:row.gift,giftId:row.id,coins:row.coins,user:'Luna',id:crypto.randomUUID()}
 if(!qualifies(f,e)||!match(c.giftId,idOf(e)))return {ok:false,note:'No match. Check the gift and coin minimum.'}
 const now=Date.now(),pending=d.pending71||=[],k=String(e.combo||e.groupId||e.id||'')
 const key=JSON.stringify([e.user,row.id,k])
 const seen=d.seen71||(d.seen71=new Set())
 if(k&&seen.has(key))return {ok:false,note:'Duplicate gift ignored.'}
 if(k){seen.add(key);if(seen.size>180)seen.delete(seen.values().next().value)}
 if(now<(d.allow71||0))return {ok:false,note:'Cooldown active.'}
 const item={person:String(e.user||'Guest').slice(0,40),row}
 if(d.stamp&&d.stamp>now){
  if(f.backlog71==='Skip new')return {ok:false,note:'Playing · new gift skipped.'}
  if(pending.length>=12)return {ok:false,note:'Queue full.'}
  pending.push(item);d.pending71=pending;d.allow71=now+1000*f.cooldown71
  return {ok:false,note:'Queued · '+pending.length+' waiting.'}
 }
 d.allow71=now+1000*f.cooldown71;playNext(d,f,item)
 return {ok:true,note:d.note}
}
function playNext(d,f,item){
 d.hidden=false;d.person=item.person;d.record71=item.row;d.stamp=Date.now()+f.duration71*1000
 d.note='Rehearsal · '+d.person+' · '+item.row.gift+' ×'+item.row.count+' · '+f.duration71+'s'
}
function advance(c,d){
 const item=d.pending71?.shift()
 if(!item)return false
 playNext(d,atlas60.pref(c),item);d.n++;return true
}
function local(c){
 if(c.type!=='giftCinema'||c.studio60?.visual71!=='My silent file'||!c.giftId)return null
 const file=prizeFiles.get(String(c.giftId));return file?.silent71?file:null
}
function attachBox(c){
 const id=c.giftId||'',file=id&&prizeFiles.get(String(id))?.silent71
 return `<div class="cinFile71"><small>GOATIX effects use original animation and static gift icons, never native TikTok video. No sound plays with the picture.</small>
 <details><summary>My silent file${file?' · ready':''}</summary>${id?`<p>Gift #${esc(id)} · ${file?'Saved on this device.':'No file yet.'} Select My silent file under Animation to use it.</p>
 <label>Attach a silent file<input id="video71" type="file" accept="video/mp4,video/webm,image/webp,image/gif,image/png,image/jpeg" onchange="sources71.attach(this)"></label>
 <small>Original or licensed work only · up to 8 MiB. Reuses the local Top Gift mapping for this ID. An unavailable file uses the selected GOATIX effect.</small>`:'<p>Choose a gift ID first to attach a file.</p>'}</details></div>`
}
async function attach(el){
 const c=widgetConfig,key=c?.giftId,file=el.files?.[0]
 if(!key||!file)return
 if(!confirm('I have the rights to use this visual and it contains no audio track. Attach to gift #'+key+' on this device?')){el.value='';return}
 if(file.type.startsWith('video/')){
  if(file.size>8*1024*1024){el.value='';return toast('Choose a file up to 8 MiB.')}
  const buf=new Uint8Array(await file.arrayBuffer())
  // Reject MP4 audio handlers, WebM audio codecs and known multi-track files.
  if(hasAudio(buf,file.type)){el.value='';return toast('Choose a silent file with the audio track removed.')}
 }
 if(c!==widgetConfig||key!==c.giftId)return
 await putPrize(el,key)
 if(c!==widgetConfig||prizeFiles.get(key)?.blob!==file)return
 c.studio60={...c.studio60,visual71:'My silent file'};widgetDirty=true;drawEditor();gxSync()
}
function hasAudio(bytes,type){
 const s=new TextDecoder('latin1').decode(bytes)
 return type==='video/mp4'?s.includes('soun'):/A_(?:OPUS|VORBIS|AAC|MPEG|FLAC|AC3|ALAC|DTS|EAC3|PCM|WAVPACK|TRUEHD|REAL)/i.test(s)
}
const limit=(v,min,max,base)=>Number.isInteger(+v)?Math.min(max,Math.max(min,+v)):base
function settings(src={}){
 const pick=(values,x)=>values.includes(x)?x:values[0]
 return {
  composition:pick(plans,src?.composition),ratio:pick(formats,src?.ratio),fit71:pick(fileFits,src?.fit71),
  duration71:limit(src?.duration71,1,15,5),visual71:pick(layers,src?.visual71),
  viewerFace:src?.viewerFace==='Off'?'Off':'On',backlog71:pick(queues,src?.backlog71),
  saved:typeof src?.saved==='string'?src.saved.slice(0,96):''
 }
}
function ruleFields(r){
 const old=r.id&&!r.effect71&&r.acts.includes(6)
 const s=settings(r.effect71||{visual71:old?'My silent file':'GOATIX effect'})
 const presets=widgetPresets.filter(p=>p.type==='giftCinema')
 return `<div id="rMedia"><h3>Full-screen gift animation</h3><small>Gift events only. Set a specific ID or a minimum total under When. The rule cooldown applies before the queue.</small>
 <label>Artwork<select id="animPreset71"><option value="">Use the selected pack</option>${presets.map(p=>`<option value="${esc(p.id)}" ${s.saved===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>
 <div class="opts71">${selectBox('animLook71','Effect',plans,s.composition)}${selectBox('ratio71','Canvas',formats,s.ratio)}${numberBox('length71','Duration · seconds',s.duration71,1,15)}${selectBox('policy71','While playing',queues,s.backlog71)}
 ${selectBox('kind71','Visual',layers,s.visual71)}${selectBox('fit71','File fit',fileFits,s.fit71)}${selectBox('who71','Sender picture',voices,s.viewerFace==='Off'?voices[1]:voices[0])}</div>
 <small>${old?'Existing file action. Check the preview before saving. ':''}Original GOATIX artwork. Attach your own silent media in Overlay Studio for the exact gift ID. Missing files use the selected effect. Visuals stay muted. Add Play sound as a separate step if needed.</small></div>`
}
function readEffect(){
 if(!$('effect6')?.checked)return undefined
 return settings({composition:v('animLook71'),ratio:v('ratio71'),fit71:v('fit71'),duration71:+v('length71'),backlog71:v('policy71'),viewerFace:v('who71')===voices[1]?'Off':'On',visual71:v('kind71'),saved:v('animPreset71')})
}
function graphic(r,e){
 const s=settings(r.effect71),look=rx.normalize(r.look)
 const t=widgetTypes.find(v=>v.id==='giftCinema')
 const source=widgetPresets.find(w=>s.saved&&w.id===s.saved&&w.type==='giftCinema')
 const style=rx.packIndex(look)
 const c=source?{...source}:dress({...initialWidget(t,true),world:look.world,cute:look.cute,gamer:look.gamer,minimal:look.minimal,other:look.other},style,true)
 c.studio60={...c.studio60,...s,minimum71:0,cooldown71:0}
 c.vertical=s.ratio==='9:16';c.size=100;c.position='Centre';c.floating=true
 const meta=metadata(idOf(e))
 c.giftId=meta?.id||idOf(e);c.giftName=meta?.name||e.giftName||e.gift||'Gift'
 const d=widgetModel(c)
 d.person=e.user||'Guest';d.record71=describe(c,e);d.n=1
 return {c,d,s,file:local(c)}
}
function paint(root,r,e,preview=false){
 const {c,d,s,file}=graphic(r,e)
 const markup=widgetArt(c,d,'full71')
 const wide=!c.vertical
 root.innerHTML=`<div data-gift-show71="${esc(c.giftId)}" style="display:block;overflow:hidden;position:relative;width:${preview?(wide?'100%':'min(100%,23svh)'):'100%'};margin-inline:auto;aspect-ratio:${wide?'16 / 9':'9 / 16'}">${markup}</div>`
 if(!preview){
  root.style.width=wide?'min(100vw,177.77778vh)':'min(100vw,56.25vh)'
  root.style.height=wide?'min(100vh,56.25vw)':'min(100vh,177.77778vw)'
 }
 const box=root.firstElementChild,svg=box.querySelector('svg')
 if(svg)Object.assign(svg.style,{display:'block',width:'100%',height:'100%'})
 if(file)playPrize(box)
 if(preview){
  $('rxMode').textContent='Full-screen gift · '+s.duration71+'s'
  $('rxHint').textContent='Rehearsal · '+(file?'Local visual · muted':(s.visual71===layers[1]?'File unavailable · ':'')+'GOATIX effect · '+s.composition)
 }
 return s.duration71
}
return {ledger,practice,blank,armed,safeOutput,intro,trialPanel,listener,records,withRecords,start,describe,metadata,match,qualifies,cue,advance,local,attachBox,attach,ruleFields,readEffect,settings,paint,graphic,hasAudio}
})()
