/* Shared Studio preferences, local and explicitly approved. Never a remote memory store. */
'use strict'
const gix140=(()=>{
 const key='goatix-role-profile-v1'
 const questions=[
  ['name','Display name','What should I call you?',[],32],
  ['handle','Creator handle','Which handle do you stream under?',[],25],
  ['community','Community','Got a name for your chat?',[],44],
  ['games','Favourite games','What’s in rotation lately?','Variety / Competitive / Cosy / Just chatting'],
  ['humour','Sense of humour','What gets a laugh in your chat?','Dry / Silly / Deadpan / Keep it clean'],
  ['goals','Goals','What’s the next win you’re chasing?','More regulars / Better clips / Stronger openings / Consistency'],
  ['schedule','Usual schedule','When do you usually go live? A general idea is plenty.','Weeknights / Weekends / Flexible / Mornings'],
  ['coach','Coaching','What would you like me to watch for in your reports?','Comments / Shares / Views / Diamonds'],
  ['editing','Edit style','How should a highlight feel?','Quick cuts / Keep the build-up / Slow and clear'],
  ['captions','Captions','How do you like your captions?','Bold phrases / Sentence case / Minimal / No captions'],
  ['sfx','Sound effects','How much extra sound fits your clips?','None / Subtle / Big moments only'],
  ['branding','Branding','What’s the look? You can still set your exact colours in Brand Identity.','Clean / Cute / Competitive / Retro'],
  ['hardware','Hardware','What do you use to stream? No device IDs or account details.','Phone / PC / Console / Capture card'],
  ['persona','How I talk','How should I sound when we’re working together?','Teammate / Friendly / Direct'],
  ['banter','Banter','How much banter do you want?','None / Light / Game on'],
  ['proactive','Suggestions','When should I suggest another step?','Only when asked / When helpful / After every task']
 ].map(([k,label,q,options,max=110])=>({k,label,q,options:typeof options==='string'?options.split(' / '):[],max}))
 const blank=()=>({id:gixBridge140.uid(),fields:{},brief:false,notify:false})
 let data=blank(),index=0,partial=null,previous=null,expiry=null,editField=false
 const safeText=x=>!/(?:https?:\/\/|www\.|@|(?:password|secret|token|api[ _-]?key|stream[ _-]?key)\s*[:=]|[a-z0-9_-]{36,})/i.test(x)
 const valid=(q,x)=>typeof x==='string'&&x.length<=q.max&&!/[<>\x00-\x1f]/.test(x)&&(q.k==='handle'?/^@?[a-z0-9_.]{1,24}$/i.test(x):safeText(x))
 try{
  const p=JSON.parse(localStorage.getItem(key))
  if(/^[a-z0-9-]{6,64}$/i.test(p?.id)){
   data.id=p.id;data.brief=p.brief===true;data.notify=p.notify===true;data.seen=typeof p.seen==='string'?p.seen:''
   questions.forEach(q=>{if(valid(q,p.fields?.[q.k]))data.fields[q.k]=p.fields[q.k]})
  }
 }catch{}
 const fields=()=>({...data.fields})
 const replace=next=>{
   try{localStorage.setItem(key,JSON.stringify(next));data=next;return true}
   catch{toast('Could not save. Check your browser storage.');return false}
 }
 const name=()=>data.fields.name||creator.identity?.name||(state.name!=='Creator'?state.name:'')
 const pick=(key,i)=>questions.find(q=>q.k===key)||questions[i]
 function dialog(){
  if(!$('me140')){
   document.body.insertAdjacentHTML('beforeend','<dialog id="me140" aria-labelledby="whoTitle140"></dialog>')
   $('me140').addEventListener('close',()=>{partial=null;dialogue140.refreshProfile()})
  }
  const d=$('me140')
  if(!d.open)d.showModal()
  return d
 }
 function top(title,right=''){
  return `<header><h2 id="whoTitle140">${title}</h2>${right}<button type="button" onclick="$('me140').close()" aria-label="Close creator profile">✕</button></header>`
 }
 function profile(i=-1){
  partial=fields();index=Math.max(0,i);editField=i!==-1;step()
 }
 function step(){
  const d=dialog(),q=questions[index]
  const earlier=questions.slice(0,index).filter(x=>partial[x.k]).slice(-1)[0]
  d.innerHTML=top(editField?'Edit '+q.label.toLowerCase():'Get to Know Me',editField?'':'<small>'+(index+1)+' / '+questions.length+'</small>')+`
  <div class="meBody140">
  ${editField?'':`<progress aria-label="Questions" value="${index+1}" max="${questions.length}"></progress>`}
  <small>Optional · shared by all four roles in this browser. Use sample preferences here.</small>
  ${earlier&&!editField?'<p class="last140">'+esc(partial[earlier.k])+'</p>':''}
  <div class="askMe140"><img width="78" height="78" src="gix-standard.webp" alt="GIX"><p id="question140">${esc(q.q)}</p></div>
  <form onsubmit="event.preventDefault();gix140.next()">
  <input id="answer140" maxlength="${q.max}" value="${esc(partial[q.k]||'')}" autocomplete="off" placeholder="${q.k==='handle'?'@alias':'Your answer'}" aria-labelledby="question140">
  <div class="row">${q.options.map((x,i)=>`<button type="button" onclick="gix140.suggest(${i})">${esc(x)}</button>`).join('')}</div>
  <small id="problem140" role="alert"></small>
  <div class="row footMe140">
   ${editField?'<button type="button" onclick="gix140.manage()">Cancel</button>':`<button type="button" onclick="gix140.back()" ${index?'':'disabled'}>Back</button><button type="button" onclick="gix140.next(true)">Skip</button>`}
   <button class="primary">${editField?'Save change':index===questions.length-1?'Save profile':'Next →'}</button>
  </div></form>
  ${editField?'':'<button class="text140" onclick="gix140.next(false,true)">Save and finish here</button>'}
  </div>`
  if(matchMedia('(pointer:fine)').matches)$('answer140').focus()
  d.scrollTop=0
 }
 function back(){if(index>0){index--;step()}}
 function suggest(i){$('answer140').value=questions[index].options[i]||'';$('answer140').focus()}
 function next(skip=false,finish=false){
   const q=questions[index],x=$('answer140').value.trim()
   if(!skip){
    if(x&&!valid(q,x))return $('problem140').textContent=q.k==='handle'?'Use @ plus a short handle.':'Keep it short. Leave out private details, links or keys.'
    if(x)partial[q.k]=q.k==='handle'?'@'+name31(x):x
    else if(editField)delete partial[q.k]
   }
   if(!editField&&!finish&&index<questions.length-1){index++;step();return}
   if(change(partial))manage('Saved locally. All four roles share this profile.')
 }
 function notice(snapshot){
   previous=snapshot;clearTimeout(expiry)
   expiry=setTimeout(()=>{previous=null;$('undo140')?.remove()},30000)
 }
 function change(f){
  const old=fields()
  if(!replace({...data,fields:{...f}}))return false
  notice({fields:old});return true
 }
 function manage(message=''){
  const d=dialog(),f=fields()
  d.innerHTML=top('Profile & memory')+`<div class="meBody140">
   <div class="memNote140" role="status">${esc(message||'These choices live in this browser. No model or cloud memory is connected.')}${previous?' <button id="undo140" onclick="gix140.undo()">Undo</button>':''}</div>
   <div class="row"><button class="primary" onclick="gix140.profile()">Get to Know Me</button><button onclick="dialogue140.exportLocal()">Download my data</button></div>
   <h3>Shared creator profile</h3><small>Assistant, Edit, Coach and Design use the same choices. Your saved Brand Identity stays separate.</small>
   <div class="facts140">${questions.map(({k,label},i)=>`<div><span>${label}<b>${esc(f[k]||'Not set')}</b></span><button aria-label="Edit ${label}" onclick="gix140.profile(${i})">${f[k]?'Edit':'Add'}</button>${f[k]?`<button aria-label="Delete ${label}" onclick="gix140.del(${i})">Delete</button>`:''}</div>`).join('')}</div>
   <button class="text140" onclick="gix140.clear()">Clear all profile answers</button>
   <h3>Approved notes</h3>
   <form id="memoForm140" onsubmit="event.preventDefault();gix140.remember()"><label>What should all four roles keep in mind?<input required maxlength="160" autocomplete="off" id="memo140" placeholder="Keep captions short"></label><button id="memoSave140">Save preference</button><small role="alert" id="memoError140"></small></form>
   <div class="facts140">${creator.prefs.map((p,i)=>`<div><span>${esc(p)}</span><button onclick="gix140.editMemo(${i})">Edit</button><button onclick="gix140.forget(${i})">Delete</button></div>`).join('')}</div>
   <h3>Local preferences</h3>
   ${[['brief','Daily briefing when you first open Home'],['notify','Private in-app completion notices'],['history','Retain role chats in this browser']].map(([k,s])=>`<label class="check140"><input type="checkbox" id="${k}140" ${(k==='history'?dialogue140.retains():data[k])?'checked':''} onchange="gix140.toggle('${k}',this)">${s}</label>`).join('')}
   <small>By default, new conversations last until reload. Turning on history saves chats and ratings on this device until you clear them. Uploaded files stay in this tab. Older Studio conversations keep their own save setting.</small>
   <div class="row"><button onclick="dialogue140.clearAll()">Clear role chats</button><button onclick="gix140.legacy()">Earlier chats &amp; edit feedback</button></div>
   <p>Anyone using this browser profile on the same site may be able to see saved information. Use sample details. No data is sent to a model.</p></div>`
  d.scrollTop=0
  if(message)d.querySelector('#undo140')?.focus({preventScroll:true})
 }
 function legacy(){
   $('me140')?.close();showHelper()
   $('companion').classList.remove('memoryOnly')
   $('memoryPanel').open=true
 }
 function del(i){
  const f=fields();delete f[questions[i].k]
  if(change(f))manage(questions[i].label+' removed. Existing chats are unchanged.')
 }
 function clear(){
  if(confirm('Remove all shared profile answers? Brand Identity, approved notes and chats stay separate.')&&change({}))manage('Shared answers cleared.')
 }
 function editMemo(i){
   const el=$('memo140');el.value=creator.prefs[i]||'';el.dataset.edit=i;$('memoSave140').textContent='Update preference';el.focus()
 }
 function remember(){
  const el=$('memo140'),x=el.value.trim(),p=creator.prefs.slice(),i=el.dataset.edit
  if(!x||privateText(x)||/[<>]/.test(x))return $('memoError140').textContent='Use a short, non-sensitive preference.'
  if(i!==undefined)p[+i]=x;else if(!p.includes(x))p.push(x)
  saveNotes(p,'Preference saved to all roles.')
 }
 function saveNotes(p,msg){
  const old=creator.prefs.slice()
  if(!creator.preferences(p))return
  notice({prefs:old});manage(msg)
 }
 function forget(i){saveNotes(creator.prefs.filter((_,j)=>j!==i),'Preference removed. Earlier chat messages are unchanged.')}
 function propose(x){
  manage('Review the wording before you save this preference.')
  $('memo140').value=String(x).slice(0,160);$('memo140').focus()
 }
 function undo(){
   if(!previous)return
   if(previous.fields?!replace({...data,fields:previous.fields}):!creator.preferences(previous.prefs))return
   previous=null;clearTimeout(expiry);manage('Change undone.')
 }
 function toggle(k,el){
  if(k==='history'){el.checked=dialogue140.retain(el.checked);return}
  if(!['brief','notify'].includes(k)||!replace({...data,[k]:el.checked}))el.checked=!!data[k]
 }
 function brief(){
   const tasks=[
   [2,widgetPresets.length?widgetPresets.length+' overlay presets to revisit':'Build your first overlay'],
   [3,rules.filter(r=>r.on).length+' enabled practice rules'],
   [7,state.sessions.length?state.sessions.length+' saved stream reports':'Log a stream for comparison']]
   return `<div class="brief140"><div><b>Daily briefing</b><small>On this device · ${esc(new Date().toLocaleDateString())}</small></div>${tasks.map(([j,t])=>`<button onclick="select53(${j})">${esc(t)} ↗︎</button>`).join('')}<button onclick="gix140.dismiss(this)" aria-label="Dismiss today’s briefing">✕</button></div>`
 }
 function dismiss(b){replace({...data,seen:new Date().toDateString()});b.parentElement.remove()}
 function mount(route){
  if(route==='home'){
   if(name()&&app.querySelector('.homeWords60 h1')){
    const h=app.querySelector('.homeWords60 h1')
    h.innerHTML='Hi, <em>'+esc(Array.from(name()).slice(0,22).join(''))+'</em>'
   }
   if(data.brief&&data.seen!==new Date().toDateString()&&!app.querySelector('.brief140'))app.querySelector('.flag60')?.insertAdjacentHTML('afterend',brief())
  }
  if(route==='settings'){
   app.querySelector('.userDesk60')?.insertAdjacentHTML('beforebegin',`<div class="brief140"><b>${studioName24('GIX')} preferences</b><button onclick="gix140.profile()">Get to Know Me</button><button onclick="gix140.manage()">Profile, memory &amp; chats</button></div>`)
  }
  dialogue140.tools(route)
 }
 return {ensure:()=>replace(data),profile,manage,toggle,del,clear,undo,next,back,suggest,propose,editMemo,remember,forget,mount,legacy,dismiss,name,fields,id:()=>data.id,options:()=>({brief:data.brief,notify:data.notify})}
})()
