/* Four role-scoped local workspaces. The public demo has no model connection.
   Text history is opt-in. Attachment contents and pending text never go in browser storage. */
'use strict'
const dialogue140=(()=>{
 const bridge=gixBridge140,{uid,roles}=bridge,key='goatix-role-chats-v1'
 const up=()=>$('dialogue140'),box=()=>$('gBox'),image=r=>'gix-'+guides140.art[r]+'.webp'+(r==='designer'?'?v=150':''),word=()=>studioName24('GIX')
 const allowedActions=[1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,'manage','profile','design','overlay','deck']
 const memory=new Map(),drafts=new Map(),uploads=new Map(),takes=new Map(),active=new Map(),pending=new Map()
 const current=()=>active.get(role),mine=m=>m&&m.creatorId===gix140.id()&&m.role===role
 const selected=()=>[...memory.values()].filter(m=>mine(m)&&m.conversationId===current())
 const row=id=>{const m=memory.get(id);return mine(m)&&m.conversationId===current()?m:null}
 const guid=x=>typeof x==='string'&&/^[a-z0-9-]{6,64}$/i.test(x)
 const shortDate=x=>new Date(x).toLocaleString(undefined,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
 let role='assistant',origin='',reply='',editing='',read=null,mic=null,lastError=null,saveHistory=false,validating=null
 let loaded=false
 function hydrate(){
   if(loaded)return
   loaded=true
   try{
    const item=JSON.parse(localStorage.getItem(key))
    if(!item||item.creatorId!==gix140.id()||item.enabled!==true||!Array.isArray(item.records))return
    saveHistory=true
    for(const m of item.records){
     if(!m||m.remote||typeof m!=='object'||m.version!==1||m.creatorId!==item.creatorId||!roles.includes(m.role)||![m.messageId,m.conversationId,m.taskId].every(guid)||!Number.isFinite(Date.parse(m.at)))continue
     if(typeof m.q!=='string'||typeof m.text!=='string'||m.q.length>800||m.text.length>32000)continue
     if(m.status==='running'){m.status='interrupted';m.text='The page closed before a confirmed result.'}
     memory.set(m.messageId,m);active.set(m.role,m.conversationId)
    }
   }catch{}
 }
 function persist(){
   if(!saveHistory)return true
   try{
    localStorage.setItem(key,JSON.stringify({enabled:true,version:1,creatorId:gix140.id(),records:Array.from(memory.values()).filter(m=>!m.remote)}))
    return true
   }catch{status('Local storage is full. Recent changes are only in this tab.');return false}
 }
 function retain(on){
   hydrate()
   if(!on){
    if(saveHistory&&memory.size&&!confirm('Remove role chats from browser storage? You can still use this tab until you close it.'))return true
    try{localStorage.removeItem(key);saveHistory=false}catch{toast('Could not clear local history.');return saveHistory}
   }else if(gix140.ensure()){saveHistory=true;if(!persist())saveHistory=false}
   refresh(false);return saveHistory
 }
 function clearAll(force=false){
   if(!force&&!confirm('Permanently remove the four role chats and drafts from this browser? Your profile stays separate.'))return
   try{localStorage.removeItem(key)}catch{toast('Could not delete saved chats.');return}
   loaded=true;saveHistory=false
   for(const c of pending.values())c.abort()
   for(const id of uploads.keys())forgetFile(id)
   memory.clear();active.clear();takes.clear();pending.clear();drafts.clear();endMedia()
   editing=reply='';validating=lastError=null;active.set(role,uid());if(box())box().value=''
   refresh()
   if($('history140'))$('history140').checked=false
 }
 function exportLocal(){
   hydrate()
   const data={...creator.snapshot(),profile:gix140.fields(),options:gix140.options(),retainedChats:saveHistory?[...memory.values()].filter(m=>!m.remote):[]}
   download('goatix-creator.json',JSON.stringify(data,null,2),'application/json')
 }
 function notify(text){if(gix140.options().notify)toast(text)}
 function status(x){if(up())$('chatStatus140').textContent=x}
 function remember(){
   if(!box()||!up()||editing||!current())return
   if(box().value)drafts.set(current(),box().value);else drafts.delete(current())
 }
 function prepare(r,k=''){hydrate();role=roles.includes(r)?r:'assistant';origin=k||'';editing=reply='';lastError=validating=null}
 function open(r){if(roles.includes(r))gFull(r)}
 function back(){remember();if(gOrigin)gReturn();else select53(0)}
 function restore(){
   if(!up())return
   if(!current())active.set(role,uid())
   box().value=drafts.get(current())||''
   editing=reply='';lastError=validating=null;refresh();fit()
 }
 function leaveThread(){remember();endMedia();side(false);status('');if($('threadSearch140'))$('threadSearch140').value=''}
 function switchRole(r){if(!roles.includes(r)||role===r)return;leaveThread();role=r;restore()}
 function create(){leaveThread();active.set(role,uid());restore();box().focus()}
 function choose(id){if(![...memory.values()].some(m=>mine(m)&&m.conversationId===id))return;leaveThread();active.set(role,id);restore()}
 function drop(){
   if(!selected().length||!confirm('Delete this conversation and its attachments on this device?'))return
   for(const m of selected()){forgetFile(m.messageId);memory.delete(m.messageId);pending.get(m.taskId)?.abort()}
   forgetFile(current());drafts.delete(current());box().value=''
   persist();create()
 }
 function side(on){
   up()?.classList.toggle('openThreads140',on)
   $('chats140')?.setAttribute('aria-expanded',String(on))
   if(on)$('threadSearch140').focus()
   else if($('threads140')?.contains(document.activeElement))$('chats140')?.focus()
 }
 function threads(){
   if(!up())return
   const q=$('threadSearch140').value.toLowerCase(),matches=new Map()
   for(const m of Array.from(memory.values()).reverse()){
    if(!mine(m)||matches.has(m.conversationId)||!(m.q+'\n'+m.text).toLowerCase().includes(q))continue
    matches.set(m.conversationId,m)
   }
   $('threadList140').innerHTML=Array.from(matches,([id,m])=>`<button onclick="dialogue140.choose('${id}')" aria-pressed="${id===current()}">${esc(m.q.slice(0,72))}<small>${esc(shortDate(m.at))}</small></button>`).join('')||'<p>'+(q?'No matching chats.':'Chats with this role will appear here.')+'</p>'
   $('retention140').textContent=saveHistory?'History saved on this device.':'Chats stay in this tab. Turn on history under Memory.'
   $('removeThread140').hidden=!selected().length
 }
 function search(){threads()}
 function hero(){
   const [title,caption]=guides140.header(role)
   return `<div id="introChat140">
     <div class="roleFigure140"><img src="${image(role)}" alt="GIX ${guides140.names[role]}"></div>
     <h1>${esc(title)}</h1><p>${esc(caption)}</p>
     <div id="suggestions140">${guides140.starters(role,origin).map((x,i)=>`<button onclick="dialogue140.startPrompt(${i})">${esc(x)}</button>`).join('')}</div>
     <button class="startMe140" onclick="gix140.profile()">Get to Know Me ↗︎</button>
   </div>`
 }
 function startPrompt(i){const x=guides140.starters(role,origin)[i];if(x)send(x)}
 function page(){
  hydrate()
  const icon=d=>'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+d+'"/></svg>'
  return `<div id="gRoot"><div id="dialogue140">
   <div class="chatTop140"><button id="back140" onclick="dialogue140.back()" aria-label="Back to Studio">←</button>
   <strong>${word()}</strong><button id="chats140" aria-expanded="false" aria-controls="threads140" onclick="dialogue140.side(this.getAttribute('aria-expanded')!=='true')">Chats</button><button onclick="gix140.manage()">Memory</button><button aria-label="New chat" onclick="dialogue140.create()">＋ New</button></div>
   <div class="chatBody140">
    <div role="navigation" aria-label="Chat history" id="threads140">
     <button class="new140" onclick="dialogue140.create()">＋ New conversation</button>
     <input id="threadSearch140" type="search" placeholder="Search this role" aria-label="Search this role" oninput="dialogue140.search()">
     <div id="threadList140"></div>
     <button class="remove140" id="removeThread140" onclick="dialogue140.drop()">Delete this chat</button>
     <small id="retention140"></small>
    </div>
    <div class="conversation140">
     <div id="roles140" role="group" aria-label="Choose a GIX role">${roles.map(k=>`<button data-role="${k}" onclick="dialogue140.switchRole('${k}')">${guides140.names[k]}</button>`).join('')}</div>
     <div id="context140"></div>
     <div id="scroll140" tabindex="0" role="region" aria-label="Conversation"><div id="flow140"></div></div>
     <div class="input140"><div id="pending140"></div>
      <form id="ask140" onsubmit="event.preventDefault();dialogue140.send()">
       <input type="file" hidden id="file140" accept=".jpg,.jpeg,.png,.webp,.pdf,.txt,.md,.webm,.mp4" onchange="dialogue140.attach(this.files[0]);this.value=''">
       <button type="button" aria-label="Attach a local file" onclick="$('file140').click()">${icon('M12 5v14M5 12h14')}</button>
       <textarea id="gBox" rows="1" aria-label="Message" maxlength="800" oninput="dialogue140.fit()" onfocus="$('dialogue140').dataset.mood='focus'" onblur="$('dialogue140').dataset.mood=''"></textarea>
       <button type="button" aria-label="Dictate on device" onclick="dialogue140.dictate()">${icon('M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3')}</button>
       <button type="submit" class="send140" aria-label="Send">${icon('M12 19V5M5 12l7-7 7 7')}</button>
      </form>
      <div class="chatFine140"><small id="mode140">Local guides · AI offline</small><span id="chatStatus140" role="status"></span></div>
     </div>
    </div>
   </div>
  </div></div>`
 }
 function fit(){if(!box())return;box().style.height='auto';box().style.height=Math.min(116,Math.max(32,box().scrollHeight))+'px';remember()}
 function clearContext(){if(editing&&box())box().value=drafts.get(current())||'';reply=editing='';queued();fit()}
 function queued(){
   if(!up())return
   const m=row(reply||editing),f=uploads.get(current())
   $('pending140').innerHTML=(m?`<div>${editing?'Editing':'Replying to'} · ${esc(m.q.slice(0,56))}<button onclick="dialogue140.clearContext()">Cancel</button></div>`:'')+
    (validating?'<div>Checking file… <button onclick="dialogue140.cancelFile()">Cancel</button></div>':lastError?'<div>File unavailable. <button onclick="dialogue140.retryFile()">Retry</button><button onclick="dialogue140.cancelFile()">Remove</button></div>':f?`<div>${f.kind==='image'?'<img src="'+esc(f.uri)+'" alt="">':''}${esc(f.meta)}<button onclick="dialogue140.detach()">Remove</button></div>`:'')
 }
 function forgetFile(id){const f=uploads.get(id);if(f?.uri)URL.revokeObjectURL(f.uri);uploads.delete(id)}
 function detach(){forgetFile(current());cancelFile()}
 function cancelFile(){lastError=validating=null;status('');queued()}
 function retryFile(){if(lastError)attach(lastError)}
 async function attach(file){
   if(!file||!up())return
   if(uploads.size>=8&&!uploads.has(current()))return status('Remove a file before adding another.')
   const ticket=validating=uid(),cid=current();lastError=null;status('Checking on device…');queued()
   try{
    const f=await bridge.validate(file)
    if(validating!==ticket||cid!==current()||!up())return
    forgetFile(cid)
    if(f.kind!=='document')f.uri=URL.createObjectURL(f.asset)
    uploads.set(cid,f);status('File stays in this tab.')
   }catch(err){
    if(validating!==ticket||cid!==current())return
    lastError=file;status(err.message?.slice(0,90)||'Choose another file.')
   }finally{if(validating===ticket){validating=null;queued()}}
 }
 // Service-only delivery trail. Every timestamp below comes from a validated
 // event except the explicitly labelled time of the local request.
 const auditLabels={'message.accepted':'Request accepted','message.received':'Delivery confirmed','message.processing':'Processing started',
    'task.queued':'Task queued','task.started':'Task started','task.completed':'Task finished','task.failed':'Task failed','task.cancelled':'Task cancelled',
    'message.completed':'Reply complete','message.cancelled':'Reply cancelled','message.failed':'Reply failed','message.read':'You marked this reply read'}
 const activeTurn=m=>m.status==='running'||m.confirming
 function receiptTrail(m){
   if(!m.remote)return ''
   const entries=Object.entries(m.receipts||{}).filter(([k])=>Object.hasOwn(auditLabels,k))
   if(!entries.length)return ''
   const label=m.receipts['message.read']?'Read confirmed':m.receipts['message.received']?'Received':m.receipts['message.accepted']?'Accepted':'Delivery'
   return '<details class="trail140"><summary>'+label+' · Activity</summary><ol>'+entries.map(([type,time])=>{
     const clock=new Date(time).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit',second:'2-digit'})
     return '<li>'+auditLabels[type]+' <time title="'+esc(time)+'" datetime="'+esc(time)+'">'+esc(clock)+'</time></li>'
   }).join('')+'</ol></details>'
 }
 function canMark(m){
   return m?.remote&&m.status==='done'&&!m.jobActive&&m.answerId&&m.revisionId&&!m.receipts?.['message.read']&&getHost(m)?.supported('message.ack')
 }
 async function markRead(id,b,event){
   const m=row(id)
   if(!canMark(m)||!up()||!event?.isTrusted||event.currentTarget!==b||document.visibilityState!=='visible'||!b?.isConnected||
      b.closest('[data-message]')?.dataset.message!==id)return
   const r=b.getBoundingClientRect(),frame=$('scroll140').getBoundingClientRect()
   if(!r.width||!r.height||r.bottom<=Math.max(frame.top,0)||r.top>=Math.min(frame.bottom,innerHeight)||r.right<=0||r.left>=innerWidth)return
   if(selected().some(activeTurn))return status('Wait for the current request.')
   const client=getHost(m),control=new AbortController()
   if(!client)return
   let clock
   m.confirming=true;pending.set(m.taskId,control)
   b.disabled=true;b.textContent='Confirming…'
   try{
    const r=client.request('message.ack',m,{messageId:m.answerId,receipt:'read'})
    const e=await Promise.race([client.observe(r,()=>{},control.signal),new Promise((_,reject)=>{clock=setTimeout(()=>{control.abort();reject(Error('Receipt timeout'))},12000)})])
    if(!control.signal.aborted&&memory.get(id)===m&&m.creatorId===gix140.id()&&e.type==='message.read'&&e.requestId===r.requestId&&e.messageId===m.answerId){
      (m.receipts??={})[e.type]=e.at
    }
   }catch{}finally{
    clearTimeout(clock);pending.delete(m.taskId);delete m.confirming
    if(up()&&row(id)===m){
     const confirmed=!!m.receipts?.['message.read']
     const focus=!!b.isConnected&&(!document.activeElement||document.activeElement===b||document.activeElement===document.body)
     refresh(false);status(confirmed?'Reply marked read.':'Read receipt unconfirmed.')
     if(focus)$('flow140').querySelector('[data-message="'+id+'"] '+(confirmed?'.trail140 summary':'.markRead140'))?.focus({preventScroll:true})
    }
   }
 }
 function activity(m){
   const dots=m.generating?'<span class="dots140" aria-hidden="true"><i></i><i></i><i></i></span>':''
   const counts=m.progress
   const bar=counts?'<progress aria-label="'+esc(counts.stage)+'" max="'+counts.total+'" value="'+counts.completed+'"></progress>':''
   return dots+esc(m.activity||'Waiting for a receipt…')+bar
 }
 function turn(m){
  const id=m.messageId,ref=m.reply&&row(m.reply),f=uploads.get(id),stamp=esc(shortDate(m.at))
  const tool=(code,label,pressed='')=>`<button type="button" onclick="dialogue140.${code}('${id}',this)" ${pressed}>${label}</button>`
  const file=f?`<div class="file140">${f.kind==='image'?'<img src="'+esc(f.uri)+'" alt="Attached image">':f.kind==='video'?'<video src="'+esc(f.uri)+'" muted playsinline controls preload="metadata"></video>':''}<small>${esc(f.meta)}</small>${f.kind!=='document'?tool('useFile',f.kind==='image'?'Use in Design':'Open in Edit'):''}${tool('removeFile','Remove attachment')}</div>`:m.hasFile?'<small>Attachment unavailable after reload.</small>':''
  const preview=m.preview&&['edit','design','report','overlay'].includes(m.preview.kind)
  const backToEdit=m.action==='overlay'&&gOrigin?.nodes?.some(n=>n.querySelector?.('#widgetCanvas'))
  const act=allowedActions.includes(m.action)?tool('perform',studioName24(backToEdit?'Return to your edit':String(m.title||'Open tool'))):''
  const err=['interrupted','error'].includes(m.status)&&(!m.remote||m.retryable&&m.status==='error')
  return `<article class="turnChat140" data-message="${id}">
   <div class="question140">${ref?'<blockquote>'+esc(ref.text.slice(0,108))+'</blockquote>':''}${file}<div>${esc(m.q)}</div>
   <small>${m.remote?'Requested · ':''}${stamp} ${m.edited?'· edited':''}</small></div>
   <div class="endTools140">${tool('edit','Edit')+tool('copyQ','Copy')}</div>
   <div class="answer140">
    <img src="${image(m.role)}" alt="" width="49" height="49">
    <div><div class="answerHead140">${word()} ${esc(guides140.names[m.role])} <small>${m.remote?(m.sample?'Sample · ':'Service · ')+esc(m.status)+(m.durable===false?' · session only':''):'Local'}</small></div>
    <p data-copy140>${esc(m.text)}</p>
    ${m.status==='running'?'<div class="run140" role="status">'+activity(m)+'</div>'+(m.jobActive&&clients.get(m.taskId)?.supported('task.cancel')?tool('cancel','Cancel'):(!m.jobActive&&m.requestId&&clients.get(m.taskId)?.supported('message.cancel')?tool('cancel','Stop'):'')):''}
    ${m.remote?'<div class="trailHost140">'+receiptTrail(m)+'</div>':''}
    ${canMark(m)?`<button class="markRead140" type="button" onclick="dialogue140.markRead('${id}',this,event)" ${m.confirming?'disabled':''}>${m.confirming?'Confirming…':'Mark reply read'}</button>`:''}
    ${preview?'<div class="deliver140"></div>':''}
    ${act?'<div class="act140">'+act+'</div>':''}
    ${err?tool('retry','Retry'):''}
    <div class="respond140">${tool('respond','Reply')+tool('copy','Copy')+tool('again','Regenerate')+tool('speak','Listen')+tool('up',thumb(true),'aria-label="Helpful" aria-pressed="'+(m.rating===1)+'"')+tool('down',thumb(false),'aria-label="Not helpful" aria-pressed="'+(m.rating===-1)+'"')}</div>
    ${m.rating||m.correction?`<div class="rating140"><small>${m.rating===1?'Helpful':m.rating===-1?'Needs work':'Feedback'} · ${saveHistory?'saved on device':'this tab'}</small>${tool('correct',m.correction?'Edit correction':'Add correction')}${m.correction?tool('saveNote','Review for memory'):''}<div>${esc(m.correction||'')}</div></div>`:''}
    </div>
   </div>
   </article>`
 }
 function thumb(up){
  return '<svg viewBox="0 0 24 24" aria-hidden="true" '+(up?'':'style="transform:rotate(180deg)"')+'><path d="M8 20H3V9h5m0 11V9l5-7c3 0 2 4 1 7h5q3 0 2 3l-2 7q0 1-2 1z"/></svg>'
 }
 function preview(m){
  const id=m.messageId,wrap=$('flow140')?.querySelector('[data-message="'+id+'"] .deliver140')
  if(!wrap)return
  const p=m.preview
  if(m.remote){wrap.textContent='For review only · '+p.label;return}
  if(p.kind==='design'&&[0,1,2,3].includes(p.type)){
   wrap.innerHTML='<small>Sample canvas</small>'
   artist140.preview(wrap,p.type).catch(()=>{if(wrap.isConnected)wrap.textContent='Design preview unavailable.'})
  }else if(p.kind==='overlay'&&['likes','follow','welcome','lastFollow'].includes(p.id)){
    if(!typesReady){typeLoad.then(()=>{if(wrap.isConnected)preview(m)});return}
    const t=widgetTypes.find(a=>a.id===p.id)
    if(!t)return
    const look=takes.get(id)||0
    const c=finish140.sample(t,look)
    wrap.innerHTML=`<small aria-live="polite">${esc(finish140.title(c))} · demo data</small><div>${studio60.thumb(c,t,'ch'+id.replaceAll('-',''))}</div><button onclick="dialogue140.variant('${id}')">Next style →</button>`
  }else if(p.kind==='report'&&Array.isArray(p.rows)){
    const a=p.rows.filter(x=>['comments','shares','diamonds','views'].includes(x?.[0])&&Number.isFinite(x[1]))
    wrap.innerHTML='<small>'+(p.sample?'Sample report':a.length?'Report at time of reply':'No report yet')+'</small><div class="readings140">'+a.map(([k,n])=>'<span><b>'+esc(n)+'</b>'+k+'</span>').join('')+'</div>'
  }else if(p.kind==='edit'){
    wrap.innerHTML='<small>Local cut plan · when asked</small><div class="readings140"><span><b>'+esc(p.count)+'</b>cuts</span><span><b>'+esc(p.length)+'s</b>duration</span></div>'
  }
 }
 function variant(id){const m=row(id);if(!m)return;takes.set(id,((takes.get(id)||0)+1)%finish140.count);const active=document.activeElement?.closest?.('.deliver140');preview(m);if(active?.isConnected)active.querySelector('button')?.focus({preventScroll:true})}
 function refresh(bottom=true){
   if(!up())return
   const rows=selected(),well=$('flow140'),scroll=$('scroll140'),y=scroll.scrollTop
   document.querySelectorAll('#roles140>button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.role===role))
   $('context140').innerHTML=guides140.context(origin)?'From '+studioName24(guides140.context(origin))+' <button onclick="dialogue140.contextOff()" aria-label="Clear page context">×</button>':''
   box().placeholder='Ask the '+guides140.names[role].toLowerCase()+'…'
   $('back140').title=gOrigin?'Back to '+guides140.context(origin):'Go to Home'
   up().classList.toggle('engaged140',!!rows.length)
   well.innerHTML=rows.length?rows.map(turn).join(''):hero()
   if(rows.length){
    for(const m of rows.filter(x=>x.preview).slice(-3))preview(m)
    well.querySelectorAll('.deliver140:empty').forEach(el=>{el.innerHTML='<button onclick="dialogue140.showPreview(this)">Show preview</button>'})
   }
   $('mode140').textContent=modeClient()?.supported('message.send')?'Authenticated chat':'Local guides · AI offline'
   threads();queued()
   if(bottom)scroll.scrollTop=scroll.scrollHeight
   else scroll.scrollTop=y
 }
 function showPreview(b){const m=row(b.closest('[data-message]').dataset.message);if(m)preview(m)}
 function refreshProfile(){if(up())refresh(false)}
 function contextOff(){origin='';refresh(false)}
 function make(q){
  return {version:1,creatorId:gix140.id(),role,conversationId:current(),messageId:uid(),taskId:uid(),at:bridge.at(),q,reply:reply||null,text:'',context:origin,status:'local'}
 }
 function perform(id){
  const m=row(id)
  if(!m||!allowedActions.includes(m.action))return
  if(m.action==='deck')return compass140.shortcuts()
  if(m.action==='manage')return gix140.manage()
  if(m.action==='profile')return gix140.profile()
  if(m.action==='overlay'){
   const type=widgetTypes.find(t=>t.id===m.preview?.id)
   if(type){
    const goSample=()=>shell60.gotoOverlay(type.i,-1,takes.get(id)||0)
    if(gOrigin?.page===pages[1]&&gOrigin?.section===2){
     if(!gOrigin.nodes.some(n=>n.querySelector?.('#widgetCanvas')))window.addEventListener('gxpage',()=>{
      requestAnimationFrame(()=>{if(target53().slug==='overlays'&&!$('widgetCanvas'))goSample()})
     },{once:true})
     return gReturn()
    }
    return goSample()
   }
  }
  if(m.action==='design'){
   const kind=m.preview?.type
   if(!artist140.allowFormat(kind))return
   return into(15,()=>artist140.pick(kind))
  }
  select53(m.action)
 }
 function into(k,fn){
   // Looking up the route avoids shadowing Studio's page variable with our page renderer.
   const destination=routes53[k]
   const apply=()=>{if(target53()===destination)fn()}
   if(gOrigin?.page===destination.page){
     window.addEventListener('gxpage',()=>requestAnimationFrame(apply),{once:true})
     gReturn();return
   }
   select53(k);apply()
 }
 function useFile(id){
   const f=uploads.get(id)
   if(!f)return
   if(f.kind==='image'){
    if(!confirm('Use this image in the local Design canvas? It replaces the current artwork, leaving library items intact.'))return
    into(15,()=>artist140.load(new File([f.asset],f.asset.type==='image/webp'?'Image.webp':'Image.png',{type:f.asset.type})))
   }else if(f.kind==='video'&&confirm('Add the local file to your edit? The project stores its file name and edit decisions.')){
    into(6,()=>cutLab.add([f.asset]))
   }
 }
 function removeFile(id){
  if(!row(id))return
  forgetFile(id);row(id).hasFile=false;persist();refresh(false)
 }
 function local(m){
   const prior=m.reply?memory.get(m.reply)?.q||'':''
   if(m.hasFile&&m.q==='Attached file')return {text:'Ready in this tab. Nothing was uploaded or analysed. You can remove the attachment at any time.'}
   try{
    const guide=guides140.answer(m.role,m.q,m.context,prior,m.take)
    if(m.hasFile)guide.text='Your file stays in this tab. This answer uses your text only.\n\n'+guide.text
    return guide
   }catch{return {status:'error',text:'Couldn’t load this local guide. Try again or open Academy.',action:16,title:'Open Academy'}}
 }
 function send(q){
  if(!up()||validating)return
  if(selected().some(activeTurn))return status('Wait for the current request to finish.')
  const text=String(q??box().value).trim()||(uploads.has(current())?'Attached file':'')
  if(!text)return
  if(text.length>800||privateText(text)||/[<>\u0000-\u0008]/.test(text))return status('Use plain text. Leave out links, handles and secrets.')
  const before=row(editing),ref=row(reply),client=modeClient()
  const op=before?.remote?'message.edit':ref?.remote?'message.reply':'message.send'
  if(client&&!client.supported(op))return status('This action is unavailable on the connected service.')
  if(client&&uploads.has(current()))return status('Service uploads unavailable. Remove the attachment to continue.')
  if(client&&(before&&!before.remote||ref&&!ref.remote))return status('Local chats cannot be forwarded to a service.')
  if(!client&&(ref?.remote||before?.remote))return status('Reconnect to continue this conversation.')
  const m=before&&!before.remote?{...before,q:text,edited:true,at:bridge.at(),taskId:uid(),status:'local',rating:0,correction:'',preview:null,action:null}:make(text)
  if(uploads.has(current())){
   forgetFile(m.messageId);uploads.set(m.messageId,uploads.get(current()));uploads.delete(current());m.hasFile=true
  }
  const connected=!!client&&!m.hasFile
  if(connected){m.remote=true;m.text='';m.status='running'}else Object.assign(m,local(m))
  memory.set(m.messageId,m)
  reply=editing='';drafts.delete(current());box().value='';lastError=null
  status(connected?'Waiting for a receipt…':m.status==='error'?'Guide unavailable':'Answered on device')
  persist();refresh()
  const last=$('flow140').querySelector('[data-message="'+m.messageId+'"]')
  last?.classList.add('newTurn140')
  if(last&&before)last.scrollIntoView({block:'nearest'})
  if(matchMedia('(pointer:coarse)').matches)box().blur()
  if(connected)remote(client,m,op,before||ref)
 }
 function edit(id){const m=row(id);if(!m||m.status==='running')return;if(m.remote&&(!m.revisionId||!getHost(m)?.supported('message.edit')))return status('Reconnect to edit a provider message.');if(!editing)remember();editing=id;reply='';box().value=m.q;queued();box().focus()}
 function respond(id){if(!row(id))return;reply=id;editing='';queued();box().focus()}
 function again(id){
  const m=row(id)
  if(!m)return
  if(m.status==='running')return status('This task is active.')
  if(m.remote){
   const client=getHost(m)
   if(!client)return status('An authenticated backend is required to retry.')
   if(selected().some(activeTurn))return status('Wait for the current task.')
   const failed=['interrupted','error'].includes(m.status)
   if(m.status==='error'&&m.retryable&&!m.jobId&&!m.jobActive&&client.supported('message.send'))return remote(client,{...make(m.q),remote:true,attemptOf:m.taskId},'message.send')
   if(failed&&(!m.retryable||!m.jobId)||!failed&&!m.revisionId)return status('Check task status before continuing.')
   const op=failed?'task.retry':'message.regenerate'
   if(!client.supported(op))return status('Unavailable in this session.')
   const next={...make(m.q),remote:true,reply:m.messageId,attemptOf:m.taskId}
   return remote(client,next,op,m)
  }
  const next={...make(m.q),reply:m.reply,context:m.context,take:(m.take||0)+1}
  Object.assign(next,local(next));memory.set(next.messageId,next);persist();refresh();status('Rechecked with local guides.')
 }
 async function copy(id,b,q=false){
  const m=row(id);if(!m)return
  try{await navigator.clipboard.writeText(q?m.q:m.text);b.textContent='Copied'}catch{status('Select the text to copy it in this browser.')}
 }
 function rate(id,value){const m=row(id);if(!m)return;m.rating=m.rating===value?0:value;persist();refresh(false);status('Feedback is local. No model is trained.')}
 function correct(id){
  const m=row(id);if(!m)return
  const el=$('flow140').querySelector('[data-message="'+id+'"] .rating140')
  el.innerHTML=`<form><label>Correction<input required maxlength="160" placeholder="What would help instead?" value="${esc(m.correction||'')}"></label><button>Save</button><button type="button">Cancel</button></form>`
  el.querySelector('form').onsubmit=e=>{
   e.preventDefault();const x=el.querySelector('input').value.trim()
   if(!x||privateText(x)||/[<>]/.test(x))return status('Leave out private details.')
   m.correction=x;persist();refresh(false);status('Correction saved. Review it to add to shared memory.')
  }
  el.querySelector('[type=button]').onclick=()=>refresh(false);el.querySelector('input').focus()
 }
 function saveNote(id){const m=row(id);if(m?.correction)gix140.propose(m.correction)}

 // Deliberately unbound. Host mapping of local conversation to an authenticated
 // resource belongs in a separately reviewed first-party build.
 const getHost=(_ids)=>null
 const clients=new Map()
 const modeClient=()=>getHost({creatorId:gix140.id(),role,conversationId:current()})
 const stateLabels={'message.accepted':'Accepted','message.received':'Received','message.read':'Read','message.processing':'Processing','message.delta':'Receiving text','preview.ready':'Review only','task.queued':'Queued','task.started':'Started','task.progress':'In progress'}
 function applyEvent(m,e){
   if(!m.remote||m.requestId!==e.requestId||memory.get(m.messageId)!==m)return
   m.lastStatus=e.type;m.statusAt=e.at
   if(Object.hasOwn(auditLabels,e.type)&&e.type!=='message.read'){
    (m.receipts??={})[e.type]=e.at
    if(e.type==='message.accepted'){m.durable=e.durable;m.acceptedId=e.messageId;m.answerId=e.assistantMessageId||e.messageId}
   }
   if(e.type==='message.delta')m.text+=e.text
   if(e.type==='message.processing'||e.type==='message.delta')m.generating=true
   else if(e.type!=='message.received')m.generating=false
   if(e.type.startsWith('task.'))m.progress=e.total?{stage:e.stage,total:e.total,completed:e.completed,unit:e.unit}:null
   if(e.type==='preview.ready')m.preview=e.preview
   if(e.type.startsWith('task.')){m.jobId=e.jobId;m.stage=e.stage}
   if(e.type==='task.queued'||e.type==='task.started')m.jobActive=true
   if(['task.failed','task.completed','task.cancelled'].includes(e.type))m.jobActive=false
   if(e.type==='message.completed'){
    m.answerId=e.messageId;m.revisionId=e.revisionId;m.text=e.text;m.sample=e.sample;m.provider=e.provider
    if(e.proposals?.length)m.preview=e.proposals[0]
    if(!m.jobActive)m.status='done'
   }
   if(e.type==='task.completed'&&!m.jobActive){m.status='done';notify('Your Studio task is ready.')}
   if(['message.failed','task.failed','capability.unavailable'].includes(e.type)){
    m.status='error';m.retryable=!!e.retryable
    m.text=e.type==='capability.unavailable'?'That tool is unavailable in this session.':'The service could not finish this request.'
   }
   if(e.type==='task.cancelled'||e.type==='message.cancelled'){m.status='cancelled';m.text='Cancelled by the service.'}
   m.activity=(e.stage||stateLabels[e.type]||'')+(e.total?' · '+e.completed+' / '+e.total+' '+e.unit:'')
   if(!up()||!mine(m)||m.conversationId!==current())return
   const el=$('flow140').querySelector('[data-message="'+m.messageId+'"]')
   if(!el)return
   if(m.status!=='running'||['preview.ready','task.queued','task.started'].includes(e.type)){
    refresh();up().dataset.mood=m.status
    status(m.status==='done'?'Completed':m.status==='running'?m.activity:m.text)
    return
   }
   const running=el.querySelector('.run140'),well=$('scroll140')
   const bottom=well.scrollHeight-well.scrollTop-well.clientHeight<60
   el.querySelector('[data-copy140]').textContent=m.text
   if(running){
    if(e.type!=='message.delta'||running.dataset.activity!==m.activity){
     running.innerHTML=activity(m);running.dataset.activity=m.activity
    }
   }
   if(Object.hasOwn(auditLabels,e.type)){
    const box=el.querySelector('.trailHost140')
    if(box){const open=box.firstElementChild?.open;box.innerHTML=receiptTrail(m);if(open&&box.firstElementChild)box.firstElementChild.open=true}
   }
   if(bottom)well.scrollTop=well.scrollHeight
   up().dataset.mood=e.type==='message.delta'?'responding':e.type
   status(stateLabels[e.type]||'')
 }
 async function remote(client,m,op='message.send',target=null){
   if(!client||!m.remote||m.creatorId!==gix140.id()||m.hasFile)return
   const control=new AbortController()
   pending.set(m.taskId,control);clients.set(m.taskId,client);m.status='running';memory.set(m.messageId,m)
   try{
    const payload=op==='task.retry'?{jobId:target.jobId,previousRequestId:target.requestId}:op==='message.regenerate'||op==='message.edit'?
     {messageId:target.acceptedId,revisionId:target.revisionId,...op==='message.edit'?{text:m.q}:{}}:{text:m.q}
    const req=client.request(op,m,payload,{replyTo:target?.acceptedId,expectedRevision:target?.revisionId})
    m.requestId=req.requestId;refresh()
    await client.observe(req,e=>applyEvent(m,e),control.signal)
    if(m.jobActive&&m.status==='running')throw Error('Result still pending')
   }catch{
    if(!control.signal.aborted&&m.status==='running'){
     m.status='interrupted';m.text='No confirmed result. Check connection and task status before retrying.'
     refresh();status('Interrupted')
    }
   }finally{pending.delete(m.taskId);clients.delete(m.taskId);persist()}
 }
 async function cancel(id){
   const m=row(id),service=clients.get(m?.taskId)
   if(m?.remote&&m.status==='running'&&!m.jobActive&&m.requestId&&service?.supported('message.cancel')){
     try{
      await service.submit(service.request('message.cancel',m,{requestId:m.requestId}))
      if(m.status==='running')status('Stop requested. Waiting for confirmation.')
     }catch{if(m.status==='running')status('Stop unavailable. Waiting for a reply.')}
     return
   }
   if(!m?.remote||!m.jobActive||!m.jobId||!service?.supported('task.cancel'))return status('Cancellation unavailable.')
   try{await service.submit(service.request('task.cancel',m,{jobId:m.jobId}))
    if(m.jobActive)status('Cancellation requested. Waiting for confirmation.')
   }catch{status('Cancellation not confirmed.')}
 }
 function endMedia(){
  try{if(read){read=null;window.speechSynthesis?.cancel()};if(mic){mic.abort();mic=null}}catch{}
 }
 function speak(id,b){
  if(read){endMedia();status('Playback stopped.');b.textContent='Listen';return}
  const m=row(id),voice=localVoices().find(x=>x.voiceURI===voiceSettings.voice)||localVoices()[0]
  if(!voice||!window.SpeechSynthesisUtterance)return status('Install a local device voice to listen.')
  if(!state.tts||voiceBusy||playingFx||station58.busy()||desk.padBusy())return status('Enable TTS and wait for any active playback.')
  const u=new SpeechSynthesisUtterance(m.text.slice(0,1200));read=u
  u.voice=voice;u.volume=voiceSettings.volume/100;u.rate=voiceSettings.speed
  u.onstart=()=>{b.textContent='Stop';status('Playing device voice')}
  u.onend=u.onerror=e=>{read=null;b.textContent='Listen';status(e.type==='error'?'Playback unavailable.':'')}
  try{studio52.voices.device.play(u)}catch{read=null;status('Voice unavailable.')}
 }
 async function dictate(){
  if(mic){mic.stop();return}
  const Rec=window.SpeechRecognition||window.webkitSpeechRecognition
  const fallback='Offline dictation unavailable. Use your keyboard.'
  // Only standalone browsers with an installed, on-device recognizer.
  // Chromium headless and embedded shells can advertise the interface with no speech service.
  if(!window.isSecureContext||window.chrome?.webview||!navigator.mediaDevices?.getUserMedia||
    /HeadlessChrome|; wv\)/i.test(navigator.userAgent)||!Rec||!('processLocally' in Rec.prototype)||typeof Rec.available!=='function')return status(fallback)
  const lang=navigator.language||'en-GB',scope=current()
  try{
   if(await Rec.available({langs:[lang],processLocally:true})!=='available'||scope!==current()||!up())return status(fallback)
   if(!confirm('Use the microphone for this one on-device dictation? Words go to your draft for review.'))return
   const r=mic=new Rec();r.lang=lang;r.processLocally=true;r.continuous=false;r.interimResults=false
   if(!r.processLocally){mic=null;return status(fallback)}
   r.onstart=()=>status('Listening on device… Tap again to stop.')
   r.onresult=e=>{if(box()&&scope===current()){box().value=(box().value+' '+e.results[0][0].transcript).trim().slice(0,800);fit();status('Review before sending.')}}
   r.onend=()=>{mic=null;if(up()&&$('chatStatus140').textContent.startsWith('Listening'))status('Dictation ended.')}
   r.onerror=()=>{mic=null;status(fallback)}
   r.start()
  }catch{mic=null;status(fallback)}
 }
 function tools(s){
  if(s==='coach'){
    const el=$('post34')?.querySelector('header>div')
    if(el&&!el.querySelector('.roleOpen140'))el.insertAdjacentHTML('beforeend','<button class="roleOpen140" onclick="dialogue140.open(\'coach\')">Chat with Coach ↗︎</button>')
  }
  if(s==='edit'){
    const lead=app.querySelector('.ceHead')
    if(lead&&!lead.querySelector('.roleOpen140')){
      const img=lead.querySelector('.gFace')
      if(img)img.outerHTML='<img width="70" height="70" alt="" src="gix-edit.webp">'
      lead.querySelector('div')?.insertAdjacentHTML('beforeend','<button class="roleOpen140" onclick="dialogue140.open(\'editor\')">Chat with Editor ↗︎</button>')
    }
  }
 }
 function start(){
  hydrate()
  if(!active.has(role))active.set(role,uid())
  const root=$('gRoot'),resize=()=>{
   const v=window.visualViewport
   root.classList.toggle('keyboard140',innerHeight-(v?.height||innerHeight)>110)
   root.style.setProperty('--vh',(v?.height||innerHeight)+'px')
   root.style.setProperty('--dy',(v?.offsetTop||0)+'px')
  }
  resize();window.visualViewport?.addEventListener('resize',resize);window.visualViewport?.addEventListener('scroll',resize)
  box().onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}}
  up().onkeydown=e=>{if(e.key==='Escape'){if(up().classList.contains('openThreads140'))side(false);else clearContext()}}
  restore()
  return ()=>{remember();endMedia();window.visualViewport?.removeEventListener('resize',resize);window.visualViewport?.removeEventListener('scroll',resize)}
 }
 return {page,start,tools,prepare,open,back,restore,switchRole,search,side,create,choose,drop,remember,send,startPrompt,edit,again,markRead,retry:again,respond,copy,copyQ:(id,b)=>copy(id,b,true),down:id=>rate(id,-1),up:id=>rate(id,1),correct,saveNote,speak,dictate,fit,clearContext,contextOff,cancel,attach,detach,retryFile,cancelFile,useFile,removeFile,perform,variant,showPreview,refreshProfile,notify,clearAll,retain,retains:()=>saveHistory,exportLocal}
})()

/* The standing, editing, coaching and artist passes are offline renders of the
   same articulated rig. No webcam, remote analysis or per-frame WebGL here. */
;(()=>{
 const root=document.documentElement
 if(root.hasAttribute('data-source71')||!('IntersectionObserver'in window))return
 const calm=matchMedia('(prefers-reduced-motion:reduce)')
 const active=new Map(),sheets=new Map()
 let rAF=0,next=0,watch=0,serial=0,sleep=0
 const quiet=()=>calm.matches||root.classList.contains('calmStudio')
 const suspended=()=>quiet()||document.hidden||!!document.querySelector('#boot[open]:not(.leaving)')
 const io=new IntersectionObserver(batch=>{
   for(const {target,isIntersecting} of batch){
     const p=active.get(target)
     if(!p)continue
     p.visible=isIntersecting
     if(isIntersecting)prime(p)
     else p.canvas?.getAnimations?.().forEach(a=>a.pause())
   }
   schedule()
 })
 const intro='.etRole>img:first-child,.gcRole>img:first-child,.landing60 .pilot14,.top .gFace,#companion[open] .gFace,#coach32 h2>img:first-child,#post34 header>img:first-child,.ceHead>img:first-child,#me140[open] .askMe140>img,.roleFigure140>img,.turnChat140:last-child .answer140>img'
 function load(role){
   const key=role==='standard'?'gix-pilot':'gix-salute-v3'
   if(sheets.has(key))return sheets.get(key)
   const promise=new Promise(ok=>{
     const img=new Image()
     img.decoding='async'
     img.onload=()=>ok((key==='gix-pilot'?img.naturalWidth===2736&&img.naturalHeight===1368:img.naturalWidth===2160&&img.naturalHeight===3240)?img:null)
     img.onerror=()=>ok(null)
     img.src=key+'.webp?v=150'
   })
   sheets.set(key,promise)
   return promise
 }
 function draw(p,i){
   if(i===p.f)return
   const id=i+p.offset,w=p.size
   p.ctx.clearRect(0,0,w,w)
   p.ctx.drawImage(p.sheet,id%6*w,Math.floor(id/6)*w,w,w,0,0,w,w)
   p.f=i
 }
 function wake(p){
   if(!p.canvas||suspended())return
   p.canvas.getAnimations?.().forEach(a=>a.playState==='paused'&&a.play())
 }
 async function prime(p){
   if(suspended()||!p.visible||!p.node.isConnected)return
   if(p.canvas)return wake(p)
   if(p.busy)return
   p.busy=true
   p.sheet=await load(p.role)
   p.busy=false
   if(!p.sheet||suspended()||!p.node.isConnected||!p.visible||p!==active.get(p.node))return
   const el=p.node,c=document.createElement('canvas')
   c.className='pose150'
   c.setAttribute('aria-hidden','true')
   c.width=c.height=p.size
   const ctx=c.getContext('2d')
   if(!ctx)return
   p.ctx=ctx
   draw(p,0)
   p.canvas=c
   // Swap only after the rendered frame is painted. Images retain their
   // intrinsic dimensions and alt text, including when no atlas can load.
   if(el.tagName==='IMG'){
     const frame=document.createElement('span')
     frame.className='figure150'
     el.replaceWith(frame)
     frame.append(el,c)
     p.frame=frame
   }else{el.append(c);el.classList.add('cast150')}
   p.start=performance.now()
   if(c.animate)p.breathe=c.animate([
     {transform:'translateY(0) rotate(0deg)'},
     {transform:'translateY(-1.45%) rotate(-.6deg)',offset:.37},
     {transform:'translateY(-.3%) rotate(.35deg)',offset:.8},
     {transform:'translateY(0) rotate(0deg)'}
   ],{duration:4100+(p.seed%6)*235,iterations:Infinity,easing:'ease-in-out'})
   schedule()
 }
 function remove(p){
   io.unobserve(p.node)
   active.delete(p.node)
   p.breathe?.cancel()
   if(p.frame&&p.node.parentElement===p.frame)p.frame.replaceWith(p.node)
   p.canvas?.remove()
   p.node.classList.remove('cast150')
 }
 function collect(){
   watch=0
   for(const p of active.values()){
     if(!p.node.isConnected||quiet()||p.node.closest('.turnChat140:not(:last-child)')||p.node.closest('dialog:not([open])'))remove(p)
     else if(suspended())p.breathe?.pause()
     else prime(p)
   }
   if(quiet())return
   for(const el of document.querySelectorAll(intro)){
     if(active.has(el)||el.closest('dialog:not([open])'))continue
     const role=el.tagName==='IMG'?/^gix-(standard|coach|edit|artist)\.webp$/.exec(el.getAttribute('src').split('?')[0])?.[1]:'standard'
     if(!role)continue
     const p={node:el,role,size:role==='standard'?456:360,offset:({edit:0,coach:18,artist:36})[role]||0,seed:serial++,f:-1,position:0,last:0,start:0,lookUntil:0}
     active.set(el,p)
     io.observe(el)
   }
   schedule()
 }
 function queue(){if(!watch)watch=requestAnimationFrame(collect)}
 function schedule(){
   clearTimeout(sleep)
   if(!rAF&&!suspended()&&[...active.values()].some(a=>a.visible&&a.canvas))rAF=requestAnimationFrame(tick)
 }
 function tick(now){
   rAF=0
   if(document.hidden||quiet())return
   let visible=0,rest=1000
   if(now<next){schedule();return}
   next=now+32
   for(const p of active.values()){
     if(!p.visible||!p.canvas||!p.node.isConnected)continue
     visible++
     const t=(now-p.start)/1000
     const reply=p.node.closest('#dialogue140')
     const listening=reply&&['focus','message.processing','responding'].includes(reply.dataset.mood)
     const interval=5.8+p.seed%5*.34,phase=(t+(p.node.matches('.gFace')?2.1:0))%interval
     const turn=phase<1.85?Math.sin(phase/1.85*Math.PI)**2:0
     const look=p.lookUntil>now ? 1 : listening ? .6+.3*turn : turn
     const dt=Math.min(62,now-(p.last||now))
     p.last=now
     p.position+=(look-p.position)*(1-Math.exp(-dt/(look>p.position?145:213)))
     if(phase<1.85||Math.abs(look-p.position)>.015||p.lookUntil>now)rest=0
     else rest=Math.min(rest,1000*(interval-phase))
     draw(p,Math.round(p.position*17))
   }
   if(visible&&!suspended()){
     if(rest<42)rAF=requestAnimationFrame(tick)
     else sleep=setTimeout(schedule,rest)
   }
 }
 function greet(e){
   if(suspended())return
   for(const p of active.values()){
     if(!p.visible)continue
     const el=p.frame||p.node
     const host=el.closest('.helpButton,.roleFigure140,.homeBtns60,.askMe140,#coach32 h2,.ceHead,#post34 header')||el
     let targeted=host.contains(e.target)
     if(!targeted&&p.node.matches('.pilot14')&&e.target.closest('.deck60')){
       const r=el.getBoundingClientRect()
       targeted=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
     }
     if(targeted){p.lookUntil=performance.now()+(e.type==='pointerdown'?890:640);schedule()}
   }
 }
 // Listen to route and chat replacements, not per-frame SVG/overlay attributes.
 function begin(){
   document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const p of active.values())p.breathe?.pause()}else queue()})
   calm.addEventListener('change',queue)
   window.addEventListener('gxpage',queue)
   window.addEventListener('pageshow',queue)
   for(const e of ['pointerover','pointerdown','focusin'])document.addEventListener(e,greet,{passive:true})
   const changes=new MutationObserver(entries=>{
     for(const e of entries){
       if(e.type==='attributes'||e.target===document.body||e.target.id==='app'||e.target.closest?.('#dialogue140,#me140,#coach32,.ceLead,#post34')){queue();break}
     }
   })
   changes.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','data-mood']})
   changes.observe(root,{attributeFilter:['class']})
   queue()
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',begin,{once:true})
 else begin()
})()
