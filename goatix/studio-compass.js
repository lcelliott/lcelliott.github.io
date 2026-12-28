/* GOATIX Studio • navigation, lessons and free practice activities. No network. */
'use strict'
const compass140=(()=>{
 const groups=[
  ['Studio','Stream tools',1,[0,1,2,3,4]],
  ['Chat','Audience',10,[14,13,11,17,18]],
  ['GIX','Your tools',7,[5,19,6,7,15]],
  ['Learn','Practice',15,[12,16]],
  ['Account','Workspace',9,[8,9,10]]
 ]
 const prompts=[
 ['Try a setup','Rehearse the whole stream without going live.',12],
 ['Voice rules','Choose whose messages can play.',4],
 ['Get to Know Me','Share the preferences you choose.',-1],
 ['First stream','Walk through a practice session.',1],
 ['Style packs','See your branding on an overlay.',2]]
 const symbolFor=[1,10,7,15,9]
 const profile=()=>['Gaming','Talk','Backup'][lab54.profile()]
 // A one-click route stays a route. Category buttons only change the panel,
 // so finding a tool cannot navigate away from a draft by accident.
 const rail=[
  ['Home',0,0],['Live',1],['Overlays',2],['Actions',3],['Speech',4],['Sounds',13],
  ['Chat',null,1],['GIX',null,2],['Learn',null,3],['Account',null,4]
 ]
 const direct={
  0:['My workspace',[0,8,12,11,14]],
  1:['Live tools',[1,3,4,13,12]],
  2:['Overlay Studio',[2,8,3]],
  3:['Events',[3,13,4,14,2]],
  4:['Speech',[4,13,3,14]],
  13:['Sound',[13,4,11,3]]
 }
 function nav(i,chosen){
  const root=$('nav'),active=Math.max(0,groups.findIndex(g=>g[3].includes(i)))
  const n=Number.isInteger(chosen)?chosen:active
  const context=chosen===undefined&&direct[i]
  const [,groupName,,groupIds]=groups[n],[hint,label,j]=prompts[n]
  const [title,ids]=context||[groupName,groupIds]
  const button=([name,idx,g])=>{
   const dest=idx!==null,here=dest?i===idx:active===g&&!direct[i]
   const btn=dest?'data-direct="'+idx+'"'+(g===0?' data-spine="0"':''):'data-spine="'+g+'" aria-expanded="'+(!context&&n===g)+'" aria-controls="panel140"'
   const extra=dest&&!ids.includes(idx)?' data-route="'+routes53[idx].slug+'"':''
   const desc=dest?routes53[idx].label:name+' tools'
   const glyph=dest?shell60.routeIcon(routes53[idx]):symbol(groups[g][2])
   return `<button type="button" ${btn}${extra} ${here?'data-active=""':''} onclick="${dest?'compass140.goDirect('+idx+')':'compass140.choose('+g+')'}" title="${esc(desc)}" aria-label="${esc(desc)}">${glyph}<span>${studioName24(name)}</span></button>`
  }
  const quick=(text,idx)=>`<div class="links153"><small>${text}</small>${idx.map(k=>link53(k)).join('')}</div>`
  const useful=n===2?quick('Workspace',[8,16]):n===3||n===4?'':quick('Clip tools',[19,6])
  const overlay=context&&i===2?`<div class="links153"><small>Library</small>
    <button type="button" onclick="shell60.openDesk('browse')">${studio60.icon('grid')} Browse overlays</button>
    <button type="button" onclick="shell60.openDesk('style')">${studio60.icon('cards')} Style packs</button>
    <button type="button" onclick="shell60.openDesk('edit')">${studio60.icon('layers')} Scene editor</button>
   </div>`:''
  root.innerHTML=`<div class="spine140" role="group" aria-label="Studio sections">${rail.map(button).join('')}</div>
  <div id="panel140" role="group" aria-label="${title}"><b>${title}</b>${ids.map(k=>link53(k)).join('')}
  ${n===3?'<button onclick="shell60.profileEditor()">'+symbol(9)+'Profiles &amp; cues</button><button onclick="shell60.tool(1,\'lxKind\')">'+symbol(1)+'Event simulator</button>':''}
  ${overlay}${useful}
  <div class="foot140"><button onclick="${j<0?'gix140.profile()':j===2?'compass140.styles()':'select53('+j+')'}"><strong>${hint} ↗︎</strong><span>${label}</span></button></div>
  </div>`
 }
 function goDirect(idx){
  if(routes53[idx]===target53())nav(idx)
  select53(idx)
 }
 function choose(n){
  nav(routes53.indexOf(target53()),n)
  const btn=$('nav').querySelector('[data-spine="'+n+'"]')
  btn?.focus({preventScroll:true})
 }
 document.addEventListener('keydown',e=>{
   if(!e.target.closest?.('#nav')||e.ctrlKey||e.altKey||e.metaKey)return
   const btn=e.target.closest('.spine140 button'),all=[...$('nav').querySelectorAll('.spine140 button')]
   if(btn&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
    e.preventDefault()
    const pos=e.key==='Home'?0:e.key==='End'?all.length-1:(all.indexOf(btn)+(e.key==='ArrowUp'?-1:1)+all.length)%all.length
    all[pos]?.focus()
   }
   if(btn&&e.key==='ArrowRight'){
    e.preventDefault()
    if(btn.dataset.spine!==undefined)choose(Number(btn.dataset.spine))
    $('panel140').querySelector('button')?.focus()
   }
   if(!btn&&e.key==='ArrowLeft'){e.preventDefault();$('nav').querySelector('.spine140 [aria-expanded=true],.spine140 [data-active]')?.focus()}
   if(e.key==='Escape'){e.preventDefault();nav(routes53.indexOf(target53()));$('nav').querySelector('.spine140 [data-active]')?.focus()}
 })


 const lessons=[
  ['Build your first scene',2,'Overlays',[
   'Search the library for a follower goal. Open it and use the style arrows to compare finishes.',
   'Set the target and size. Use Test in the editor to see a sample update.',
   'Choose Add to Studio. Drag the layer into position, then save the scene with a name.',
   'Copy the scene link for all layers or copy one overlay for an independent source. Live recognition starts empty.']],
  ['Test a follow alert',3,'Rules',[
   'Create a screen. Open it in another tab of this profile. A transparent, empty page is expected.',
   'Add a rule for that screen. Name it, choose Follow, then choose an alert action.',
   'Customise the message and save. Test beside the rule sends one rehearsal to its screen. OBS in another profile needs separate transport.']],
  ['Hear your chat',4,'Voice',[
   'Choose a local voice on this device. If the list is empty, the browser has no local voices to offer.',
   'Pick an audience. Custom voices change the sound, never who qualifies.',
   'Enter an alias and the viewer role in the testing station. Try one allowed message and one blocked one.']],
  ['Set up a command',14,'Chat',[
   'Choose Try a command for a starter reply, then edit it before saving.',
   'Enter the same command in Test a reply. The result appears in Recent activity.',
   'Set blocked phrases and a cooldown under Moderation. Test again. Nothing posts to chat.']],
  ['Run a practice stream',1,'Live',[
   'Start a practice session. Send a sample follow and a chat message in the simulator.',
   'Turn on local coaching and review its prompts. Pause automation to keep counting without automatic actions.',
   'End the session and check the totals in practice reports. No stream was started.']],
  ['Host a free draw',17,'Audience',[
   'In Giveaways, enter a fictional alias. Repeat with a second. A case change does not earn another entry.',
   'Pick once to close the round. Preview the result using the draw overlay.',
   'Start a fresh draw when ready. Payments, gifts and loyalty balances never affect entry or selection.']],
  ['Make a sticker',15,'Design',[
   'Choose an emote or sticker canvas. Start with an original GIX pose or select your own picture.',
   'Use the background picker and adjust tolerance to cut the surrounding colour. Add an outline.',
   'Save a reusable design in this browser or export a transparent PNG.']],
  ['Trim a clip',6,'Editing',[
   'Choose a short clip you own. Playback and analysis stay on this device.',
   'Review the audio energy suggestions, then adjust the cut points. Quiet audio does not always mean dead air.',
   'Use the actual review and export options shown for your file and browser. Automatic AI editing needs a connected service.']],
  ['Review two streams',7,'Coaching',[
   'Log the metrics you know or use sample reports.',
   'Compare comments and shares per 100 views. Missing numbers stay unknown.',
   'Pick one change to try next time. The advice is based on local rules.']],
  ['Set up Stream Deck',1,'Windows desktop · 0.1.3',[
   'In Desktop 0.1.3, open Stream Deck at the foot of the window. Select Check status. The browser has no receiver.',
   'In Elgato Stream Deck, add System → Hotkey. Assign the modifiers shown in GOATIX plus F1. Enter them one at a time if needed.',
   'Choose Test keys and press your key. The test checks the shortcut without running it. Once all selected keys show OK, choose Enable for session.',
   'Press it again to see automation and practice status. Shortcuts work system-wide, including on a keyboard. Use Turn off to release them.']]
 ]
 let lesson=0
 const completed=()=>new Set((Array.isArray(read54('lessons',[]))?read54('lessons',[]):[]).filter(i=>lessons[i]))
 function academy(){
  return `<section class="work140 academy140"><div class="head140"><div><h1>Academy</h1><p>Pick a walkthrough, then try it in your studio.</p></div><output id="done140"></output></div><div class="learn140"><div id="chapters140" role="group" aria-label="Walkthroughs"></div><section id="lesson140" aria-live="polite"></section></div></section>`
 }
 function keyMap(){
  const labels=['Check status','Pause automation and clear cues','Resume automation','Stop speech','Clear cues','Pause practice','Play pad 1','Play pad 2','Play pad 3','Stop current pad']
  return `<details id="map142"><summary>Key map &amp; sound pads</summary>
   <p>Choose only the controls you need. Each F-key uses the same modifiers.</p>
   <dl>${labels.map((x,n)=>'<div><dt><kbd>F'+(n+1)+'</kbd></dt><dd>'+x+'</dd></div>').join('')}</dl>
   <p>Start practice in Live Dashboard. Open Simulator, queue &amp; event history, then Soundboard. Attach your own short effect for this session. Keep automation on to test pads.</p>
   <small>Local shortcuts only. No outbound device cues, plugin or OBS controls.</small></details>`
 }
 function learn(i=lesson,select=false){
  if(!lessons[i]||!$('lesson140'))return
  lesson=i
  const [title,idx,kicker,steps]=lessons[i],done=completed()
  $('done140').textContent=done.size+' of '+lessons.length+' complete'
  $('chapters140').innerHTML=lessons.map(([t,k],j)=>`<button onclick="compass140.learn(${j},true)" aria-pressed="${j===i}"><span>${done.has(j)?'✓':('0'+(j+1)).slice(-2)}</span>${t}</button>`).join('')
  $('lesson140').innerHTML=`<div class="lessonHead140">${shell60.routeIcon(routes53[idx])} ${kicker}</div><h2>${title}</h2><ol>${steps.map(s=>'<li>'+esc(s)+'</li>').join('')}</ol>${i===lessons.length-1?keyMap():''}<div class="row"><button class="primary" onclick="select53(${idx})">Open ${studioName24(routes53[idx].label)} ↗︎</button><button onclick="compass140.complete()">${done.has(i)?'Mark unfinished':'Mark complete'}</button>${i<lessons.length-1?' <button onclick="compass140.learn('+(i+1)+',true)">Next →</button>':''}</div>`
  if(select){const b=$('chapters140').children[i];b.focus({preventScroll:true});if(innerWidth<=820)b.scrollIntoView({inline:'center',block:'nearest'})}
 }
 function shortcuts(){
  const i=lessons.length-1
  lesson=i;select53(16)
  requestAnimationFrame(()=>{
   if(!$('lesson140'))return
   learn(i,true)
   $('lesson140').scrollIntoView({block:'nearest'})
  })
 }
 function complete(){
   const s=completed();if(s.has(lesson))s.delete(lesson);else s.add(lesson)
   keep54('lessons',Array.from(s));learn();$('lesson140').querySelectorAll('button')[1]?.focus()
 }
 const nameOk=s=>/^[a-z0-9_][\w -]{0,23}$/i.test(s)&&safe54(s,24)
 const inputAlias=`<label>Sample alias<input id="alias140" autocomplete="off" maxlength="24" required placeholder="Nova"></label>`
 function drawPage(){
   return `<section class="work140"><div class="head140"><div><h1>Giveaways</h1><p>A free name draw for practice. One entry per alias. No fees, gifts, points or real prizes.</p></div><button onclick="select53(16)">Academy ↗︎</button></div>
   <div class="play140"><section class="surface140"><h2>Open the list</h2><p>Enter aliases here or send <b>!join</b> in the Live Dashboard simulator. This round is shared with Stream Lab until you close this tab.</p>
   <form id="enter140" onsubmit="event.preventDefault();compass140.enter()">${inputAlias}<button class="primary">Enter free</button></form>
   <output role="status" id="drawNote140"></output><div id="entries140"></div></section>
   <section class="surface140"><h2>On screen</h2><div id="drawArt140" class="art140"></div><div class="row"><button class="primary" id="choose140" onclick="compass140.pick()">Pick a name</button><button onclick="compass140.clearDraw()">New draw</button><button onclick="show54('draw')">Style overlay ↗︎</button></div></section></div></section>`
 }
 function updateDraw(msg=''){
   if(!$('drawArt140'))return
   const g=lab54.round(),names=[...g.names.values()]
   $('entries140').innerHTML=`<h3>${names.length} entered</h3>`+names.map((n,j)=>'<div class="balance140"><b>'+esc(n)+'</b>'+(g.winner?'':'<button aria-label="Remove '+esc(n)+'" onclick="compass140.drop('+j+')">Remove</button>')+'</div>').join('')
   $('drawNote140').textContent=g.winner?'Selected · '+g.winner+' · Round closed':msg
   $('choose140').disabled=!!g.winner||!names.length
   $('enter140').querySelectorAll('button,input').forEach(b=>b.disabled=!!g.winner)
   const t=widgetTypes.find(t=>t.id==='draw')
   if(!t)return
   const c=browseWidget29(t),d=widgetModel(c)
   $('drawArt140').innerHTML=widgetArt(c,d,'drawPractice',false,true)
 }
 function enter(){
   const n=$('alias140').value.trim().replace(/^@/,'')
   if(!nameOk(n))return updateDraw('Enter a short alias using letters or numbers.')
   updateDraw(lab54.run(n,'!join'));$('alias140').value='';$('alias140').focus()
 }
 function drop(idx){
  const g=lab54.round()
  if(!g.winner){g.names.delete([...g.names.keys()][idx]);updateDraw('Entry removed')}
 }
 function pick(){updateDraw(lab54.pick())}
 function clearDraw(){
  const g=lab54.round()
  if(!g.names.size||confirm('Clear only this draw and open free entries again?')){g.names.clear();g.winner='';updateDraw('Entries open.')}
 }

 // Separate ledger for practice aliases. Live data, gifts and rule awards never enter it.
 const ledgers=new Map(),slot=()=>lab54.profile()
 const bucket=()=>'loyalty-'+slot()
 function book(){
   if(!ledgers.has(slot())){
    const data=read54(bucket(),{})
    const valid=Array.isArray(data.rows)?data.rows.filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&nameOk(x[0])&&Number.isInteger(x[1])&&x[1]>=0&&x[1]<=999999).slice(0,500):[]
    ledgers.set(slot(),{rows:new Map(valid),enabled:data.enabled===true,rate:Math.min(100,Math.max(1,Math.round(+data.rate)||1)),last:new Map()})
   }
   return ledgers.get(slot())
 }
 function keep(){const b=book();return keep54(bucket(),{rows:Array.from(b.rows),enabled:b.enabled,rate:b.rate})}
 function board(){return Array.from(book().rows).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))}
 function loyalty(e){
   if(e.event!=='Chat'||!e.user||!nameOk(e.user)||!e.text||e.text[0]==='!')return ''
   const n=e.user.toLowerCase(),b=book(),time=Date.now()
   if(!b.enabled||time-(b.last.get(n)||0)<60000||(!b.rows.has(n)&&b.rows.size>=500))return ''
   b.last.set(n,time);b.rows.set(n,Math.min(999999,(b.rows.get(n)||0)+b.rate));keep()
   return ' · '+b.rows.get(n)+' loyalty points'
 }
 function pointsPage(){
  const b=book()
  return `<section class="work140"><div class="head140"><div><h1>Loyalty Points</h1><p>Thank regulars with a local score. No cash value, redemption or giveaway advantage.</p></div><button onclick="shell60.profiles()">${profile()} ↗︎</button></div>
  <div class="play140"><div class="surface140"><h2>Adjust a balance</h2><form id="adjust140" onsubmit="event.preventDefault();compass140.adjust()">${inputAlias}<label>Points to add or subtract<input type="number" min="-10000" max="10000" step="1" id="amt140" required value="5"></label><button class="primary">Adjust points</button></form>
  <output id="scoreNote140" role="status"></output>
  <h3>Practice chat</h3><p>Optionally award points once per alias per minute for approved messages in the Live Dashboard simulator. Commands and gifts never score here.</p>
  <form onsubmit="event.preventDefault();compass140.configure()"><label class="tick140"><input type="checkbox" id="earn140" ${b.enabled?'checked':''}> Award for chat</label><label>Points<input type="number" id="points140" min="1" max="100" required value="${b.rate}"></label><button>Save</button></form></div>
  <div class="surface140"><h2>${profile()} leaderboard</h2><p>Practice aliases stay on this device. Session rule points are separate and take priority in the Chat points preview.</p><div id="board140"></div>
  <div class="row"><button onclick="show54('pointsBoard')">Style overlay ↗︎</button><button onclick="compass140.resetPoints()">Clear balances</button></div></div></div></section>`
 }
 function score(msg=''){
   const rows=board()
   if(!$('board140'))return
   $('board140').innerHTML=rows.map(([name,n],i)=>`<div class="balance140"><small>${i+1}</small><span>${esc(name)}</span><b>${n.toLocaleString('en-GB')}</b><button aria-label="Remove ${esc(name)}" onclick="compass140.deleteBalance(${i})">Remove</button></div>`).join('')||'<p class="empty140">Add an alias to start your board.</p>'
   $('scoreNote140').textContent=msg
 }
 function adjust(){
   const n=$('alias140').value.trim().replace(/^@/,'').toLowerCase(),d=Number($('amt140').value),b=book()
   if(!nameOk(n)||!Number.isInteger(d)||!d||Math.abs(d)>10000)return score('Use an alias and a non-zero whole number.')
   const next=(b.rows.get(n)||0)+d
   if(!b.rows.has(n)&&b.rows.size>=500)return score('The board holds 500 aliases.')
   if(next<0||next>999999)return score('Balance must be between 0 and 999,999.')
   b.rows.set(n,next);score(keep()?n+' now has '+next+' points.':'Adjusted in this tab only.')
 }
 function configure(){const b=book();b.enabled=$('earn140').checked;b.rate=Math.min(100,Math.max(1,Math.floor(+$('points140').value)||1));score(keep()?'Practice rule saved.':'Rule is temporary.')}
 function resetPoints(){if(confirm('Clear balances for '+profile()+' only?')){book().rows.clear();book().last.clear();keep();score('Balances cleared.')}}
 function deleteBalance(i){const key=board()[i]?.[0];if(key&&confirm('Remove '+key+' from this leaderboard?')){book().rows.delete(key);book().last.delete(key);keep();score('Balance removed.')}}
 function botExample(){
  if($('editor58')?.querySelector('form')&&!$('editor58').hidden&&!confirm('Replace your unsaved reply draft with the example?'))return
  station58.edit(false);$('name58').value='Clip commands';$('key58').value='!clip';$('reply58').value='Hey {user}, tell me the timestamp and I’ll save it for the highlights.'
  $('sim58').value='!clip';$('status58').textContent='Check this reply, save it, then try !clip as Nova.'
  $('name58').focus()
 }
 function refresh(){
  const s=target53().slug
  if(s==='academy')learn()
  if(s==='giveaways'){updateDraw();if(!typesReady)typeLoad.then(()=>updateDraw())}
  if(s==='points')score()
  if(s==='lab'){
   const room=app.querySelector('.room54'),form=$('who54')?.closest('.panel54')
   if(room&&form){
    const stage=room.querySelector('.round60')
    stage?.insertAdjacentElement('afterend',form)
    form.classList.add('turn140')
    const wrap=room.querySelector('.split54')
    if(wrap)wrap.classList.add('single140')
    room.querySelector('.folds140')?.addEventListener('toggle',e=>{if(e.target.open)$('cmd54')?.scrollIntoView({block:'nearest'})})
    room.insertAdjacentHTML('beforeend','<div class="row labLinks140"><button onclick="select53(17)">Free draw ↗︎</button><button onclick="select53(18)">Loyalty points ↗︎</button><button onclick="select53(16)">Tutorials ↗︎</button></div>')
   }
  }
  if(s==='bot'){
   const editor=$('editor58'),list=$('libraryPanel60')
   list?.insertAdjacentElement('beforebegin',editor)
   if(list)list.parentElement.classList.add('botPanels140')
   const lead=app.querySelector('.hero54')
   if(lead)lead.insertAdjacentHTML('afterend','<p class="steps140"><span>01 <b>Write a reply</b></span><span>02 <b>Set who qualifies</b></span><span>03 <b>Test as Nova</b></span></p>')
  }
  if(s==='home'){
    const b=app.querySelector('.overviewFold')
    if(b)b.insertAdjacentHTML('beforebegin',`<div class="quick140"><button onclick="gix140.profile()">${symbol(7)} Get to Know Me</button><button onclick="select53(12)">Stream Lab</button><button onclick="select53(17)">Giveaways</button><button onclick="select53(18)">Loyalty Points</button></div>`)
  }
  if(typeof voice140!=='undefined')voice140.mount(s)
  if(typeof gix140!=='undefined')gix140.mount(s)
  if(typeof artist140!=='undefined'&&s==='design')artist140.mount()
 }
 function styles(){
  select53(2)
  typeLoad.then(()=>{if(target53()===routes53[2]&&$('widgetHub'))step30('style')})
 }
 return {styles,choose,nav,goDirect,refresh,academy,learn,shortcuts,complete,drawPage,enter,drop,pick,clearDraw,pointsPage,adjust,configure,resetPoints,deleteBalance,loyalty,board,botExample}
})()
