/* GOATIX · workspace chrome. App-only views, never included in a source. */
'use strict'
const shell60=(()=>{
 const i=studio60.icon,goTo=(slug)=>routes53.findIndex(t=>t.slug===slug)
 const glyphs={live:'air',overlays:'layers',sounds:'sfx',tts:'mic',bot:'message',songs:'notes'}
 const routeIcon=t=>t.slug==='capture'?'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 9V5a1 1 0 0 1 1-1h4m6 0h4a1 1 0 0 1 1 1v4M4 15v4a1 1 0 0 0 1 1h4m6 0h4a1 1 0 0 0 1-1v-4"/><circle cx="12" cy="12" r="4"/></svg>':glyphs[t.slug]?i(glyphs[t.slug]):symbol(t.icon)
 const link=(k,label='',meta='',className='')=>`<button type="button" class="jump60 ${className}" onclick="select53(${k})">${routeIcon(routes53[k])}<span>${studioName24(label||routes53[k].label)}${meta?'<small>'+esc(meta)+'</small>':''}</span>${i('launch')}</button>`
 const profiles=['Gaming','Talk','Backup'],name=()=>profiles[lab54.profile()]||profiles[0]
 const metric=(v,one,many=one+'s')=>v+' '+(v===1?one:many)
 const hue=['#38f2f5','#ff709f','#c4a7ff']
 const profileButton=()=>`<button class="bank60" type="button" aria-label="Rehearsal profiles. Current profile ${name()}" onclick="shell60.profiles()">${i('cards')}<span>${name()}</span>${i('down')}</button>`
 const light=(s='Preview only')=>'<small class="sample60">'+esc(s)+'</small>'
 const tools=()=>[
  {idx:2,hint:'Add your first on-screen layer',done:!!widgetPresets.length,next:'Edit your saved overlays',value:metric(widgetPresets.length,'preset')},
  {idx:3,hint:'Choose a screen and a trigger',done:rules.length>0,next:metric(rules.filter(x=>x.on).length,'rule')+' enabled',value:metric(screens31.length,'screen')},
  {idx:1,hint:'Start a practice session',done:!!read54('reports',[]).length,next:'Run another rehearsal',value:desk.snapshot54().mode||'Idle'}
 ]
 function lines(){
  const curves=Array.from({length:17},(_,j)=>`<path d="M0 ${251+j*4}C316 ${288+j*2} 334 ${213-j*7} 566 ${225-j*6} S816 ${391-j*12} 1110 ${54-j*6}" opacity="${j===6?.9:.14+j*.015}" stroke-width="${j===6?2:1.12}"/>`).join('')
  return `<svg class="flow60" viewBox="0 0 1100 280" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="routeRibbon60" x1="0" x2="1" y1="0" y2="0"><stop stop-color="#56eaff" stop-opacity="0"/><stop offset=".48" stop-color="#67f4ff"/><stop offset=".72" stop-color="#7875db"/><stop offset="1" stop-color="#ff519a"/></linearGradient></defs><g fill="none" stroke="url(#routeRibbon60)">${curves}</g><path class="glint60" d="M0 275C316 300 334 171 566 189 S816 319 1110 18" stroke="white" stroke-width="1.5" opacity=".82" fill="none" stroke-dasharray="46 1170"/></svg>`
 }
 function home(){
  const b=creator.identity, nick=b?.name||(state.name!=='Creator'?state.name:'')
  const steps=tools(),completed=steps.filter(e=>e.done).length
  const next=steps.find(t=>!t.done)?.idx||1,lab=station58.bank()
  const head=completed===3?'Stream setup':'Set up your stream'
  const right=widgetPresets.map((c,j)=>[c,j]).reverse().slice(0,3)
  const chooser=right.length?right.map(([c,j])=>`<button class="preset60" onclick="shell60.gotoOverlay(${typeFor(c).i},${j})"><i style="background:${safeColour(c.color)}"></i><span>${esc(c.name||typeFor(c).name)}<small>${esc(typeFor(c).name)}</small></span>${i('edit')}</button>`).join(''):''
  return `<section class="hub14 landing60">
   <div class="deck60">
    ${lines()}
    <div class="homeWords60">
      <div class="intro60"><img src="goatix24.svg" alt="GOATIX"><span>Creator Studio</span></div>
      <h1>${nick?'Welcome back, <em>'+esc(Array.from(nick).slice(0,20).join(''))+'</em>':'Your studio<em>.</em>'}</h1>
      <p>${widgetPresets.length?'Continue with your overlays or start a practice session.':'Build your first overlay, add alerts and try a practice stream.'}</p>
      <div class="homeBtns60"><button type="button" class="primary" onclick="shell60.openDesk('${widgetPresets.length?'edit':'browse'}')">${i('layers')} ${widgetPresets.length?'Open scene':'Browse overlays'}</button>
      <button type="button" onclick="gFull()">Ask <img class="gxWord24" alt="GIX" src="gix24.svg">${i('arrow')}</button></div>
    </div>
    <span class="pilot14" aria-hidden="true"></span>
   </div>
   <div class="flag60">${light('Local preview')}<span>Sample data only. TikTok, OBS and AI are offline.</span></div>
   <div class="homeGrid60">
    <div class="first60">
     <div class="bar60"><h2>${head}</h2><span class="count60">${completed} / 3</span></div>
     <div class="setup60">${steps.map(({idx,done,hint,next:later,value},j)=>`<button onclick="select53(${idx})" class="go60 ${!done&&idx===next?'next60':''}"><span class="num60">${done?i('check'):'0'+(j+1)}</span><span>${esc(routes53[idx].label)}<small>${esc(done?later:hint)}</small></span><small>${esc(value)}</small>${i('arrow')}</button>`).join('')}</div>
    </div>
    <div class="resume60">
      <div class="bar60"><h2>${right.length?'Your presets':'Style packs'}</h2><button onclick="shell60.openDesk('style')">Browse packs ${i('launch')}</button></div>
      ${chooser?'<div class="presets60">'+chooser+'</div>':`<button type="button" class="packsShot60" onclick="shell60.openDesk('style')">
        <span class="looksHome60" id="looks60" aria-hidden="true"></span><span class="packInfo60">Find your look <small>27 styles · 6 collections</small></span></button>`}
    </div>
   </div>
   <div class="lower60">
    <div><h2>Stream tools</h2>${link(4,'','Voice and access')+link(13,'',metric(lab.sounds,'effect')+' · '+name())+link(14,'',metric(lab.bot,'reply','replies')+' · '+name())+link(11,'','Review requests')}</div>
    <div><h2><img class="gxWord24" alt="GIX" src="gix24.svg"></h2>${link(5,'','Get help with setup')+link(19,'','Clip the last 30, 60 or 120s')+link(6,'','Trim and arrange tracks')+link(7,'','Review a past stream')+link(15,'','Make a banner or emote')}</div>
    <div><h2>Workspace</h2>${link(8,'',b?'Change colours and logo':'Set your colours and logo')+link(16,'','Learn the tools')+link(9,'','Review an import')+link(10,'','Profile, data and display')}</div>
   </div>
   <details class="overviewFold"><summary>Quick controls, saved clips &amp; reports</summary>${overview()}</details>
  </section>`
 }
 function fillLooks(){
   const node=$('looks60')
   if(!node)return
   const rows=[['follow',4,3],['lastFollow',1,2],['likes',3,1]]
   node.innerHTML=rows.map(([id,pack,look],j)=>{
    const t=widgetTypes.find(t=>t.id===id),c=dress(initialWidget(t,true),pack,true)
    c[['','cute','minimal','gamer','other'][pack]]=look
    return `<span>${studio60.thumb(c,t,'house'+j)}</span>`
   }).join('')
 }
 function showProfiles(){
  popup35('Rehearsal profiles',`<p>Switch your chat commands, sound library, trigger defaults and Stream Lab cues together. Your scenes, alert rules, voice settings and identity stay put.</p>
   <div class="profiles60">${profiles.map((item,j)=>`<button aria-pressed="${j===lab54.profile()}" onclick="shell60.chooseProfile(${j})"><span style="--hint:${hue[j]}">${i('cards')}${item}</span>${j===lab54.profile()?i('check'):i('arrow')}</button>`).join('')}</div>
   <button onclick="shell60.profileEditor()">Edit in Stream Lab ${i('launch')}</button>`)
 }
 function chooseProfile(i){
   close53()
   if(lab54.profile()===i)return
   lab54.switchTo(i)
   toast(name()+' · Active rehearsal profile')
 }
 function profileEditor(){close53();select53(12);disclose('cmd54')}
 function disclose(id){
  const e=$(id);if(!e)return
  for(let p=e;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true
  const t=e.matches('input, button, select,textarea')?e:e.querySelector('button,input,select,textarea')||e
  if(t.tabIndex<0)t.tabIndex=-1
  t.focus({preventScroll:true});e.scrollIntoView({block:'center'})
 }
 function routes(){
  return [
   ['Get to Know Me','close53();gix140.profile()','personalise GIX profile preferences memory'],['Scene editor','shell60.openDesk(`edit`)','overlay studio layers resize'],
   ['Style packs','shell60.openDesk(`style`)','stream packs cute minimal gamer other 3d'],
   ['Saved presets','shell60.openDesk(`presets`)','overlays'],
   ['Browser screens','shell60.tool(3,`screens31`)','test alert copy link'],
   ['Rehearsal profiles','shell60.profileEditor()','stream lab gaming talk backup'],
   ['Event simulator','shell60.tool(1,`lxKind`)','test gifts sample'],
   ['Practice reports','shell60.tool(1,`reports58`)','local results'],
   ['Plans (preview)','close53();plansDialog35()','account upgrade pricing']
  ]
 }
 async function tool(route,id){
   close53();await typeLoad;select53(route)
   if(app.dataset.route===routes53[route].slug)disclose(id)
 }
 async function openDesk(which){
  close53()
  await typeLoad
  if(target53().slug==='overlays'&&$('widgetCanvas')){
    backGallery();if($('widgetCanvas'))return false
  }
  if(target53().slug!=='overlays'){work30=which==='presets'?'browse':which;quickStudio(2)}
  if(!$('widgetHub'))return false
  step30(which==='presets'?'browse':which)
  if(which==='presets')studio60.filter('Saved')
  return true
 }
 async function gotoOverlay(idx,preset=-1,sample140=null){
  if(!widgetTypes[idx])return
  if(await openDesk('browse'))openWidget(idx,preset,sample140)
 }
 function spark(counts){
  pulse();const root=$('spark60')
  if(!root)return
  const readings=counts.slice(0,16).reverse().map(e=>e.amount)
  const signature=readings.join(',')
  if(root.dataset.sample===signature)return
  root.dataset.sample=signature
  const high=Math.max(1,...readings)
  const points=readings.map((v,j)=>[10+j*302/Math.max(1,readings.length-1),80-v*68/high])
  const line=points.map(([x,y],j)=>(j?'L':'M')+x+' '+y).join(' ')
  const last=points.at(-1),d=readings.length>1?readings.at(-1)-readings.at(-2):null
  root.innerHTML=`<div><small>Viewer trend</small><b>${d===null?'':(d>0?'+':'')+d}</b></div>${readings.length?`<svg role="img" aria-label="Viewer samples, oldest first. ${readings.join(', ')}" viewBox="0 0 324 92" preserveAspectRatio="none"><linearGradient x2="0" y2="1" id="trace60"><stop stop-color="#34e9fa" stop-opacity=".38"/><stop offset="1" stop-color="#34e9fa" stop-opacity="0"/></linearGradient><path stroke="#556178" stroke-opacity=".4" fill="none" stroke-dasharray="3 5" d="M0 11H324M0 46H324M0 81H324"/><path fill="url(#trace60)" d="${line}L${last[0]} 87H10Z"/><path stroke="#6cebf9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="${line}"/><circle cx="${last[0]}" cy="${last[1]}" r="4" fill="#fff"/></svg><small>Last ${metric(readings.length,'reading')}</small>`:'<p>Send a viewer sample to start the trend.</p>'}`
 }
 function syncPaused(){
  const node=$('auto60')
  if(node){node.dataset.paused=station58.paused()?'yes':'no';node.textContent=station58.paused()?'Automation paused':'Local practice'}
 }
 function focusDeck(){
  const rail=document.querySelector('aside .asidebottom')
  if(!rail)return
  rail.innerHTML=`<button id="auto60" onclick="shell60.tool(1,'master58')" title="Open automation controls"></button>`
  syncPaused()
 }
 function refresh(){
  if(!document.querySelector('.layout'))return
  focusDeck()
  if($('looks60'))fillLooks()
  const key=target53().slug
  const el={'home':'.flag60','live':'.route53','settings':'.myAccount60 .row'}[key]
  if(el)app.querySelector(el)?.insertAdjacentHTML('beforeend',profileButton())
  afterRender(key)
 }

 function screens(){
   return `<div class="bar60"><h2>Browser screens</h2><button onclick="addScreen31()">${i('plus')} New screen</button></div>
   <p>Open a screen in a second tab of this profile. Test an assigned rule to play its alert. Empty screens are transparent.</p>
   ${screens31.map((o,j)=>{
    const count=rules.filter(r=>route31(r).id===o.id).length
    return `<div class="screen31" data-slot="${j}"><div class="bar60"><b>${i('cards')} ${esc(o.name)}</b><small>${metric(count,'rule')}</small></div>
     <div class="row">
      <a href="${link31(o)}" target="_blank" rel="noopener" aria-label="Open ${esc(o.name)} in a new tab">Open ${i('launch')}</a>
      <button onclick="copy31(${j})">${i('copy')} Copy link</button>
      <button onclick="shell60.check(${j},this)">Check</button>
     </div>
     <small class="status31" role="status"></small>
     <details><summary>Manage ${esc(o.name)}</summary><div class="row"><button onclick="shell60.newFrom(${j})">Add rule</button><button onclick="addScreen31(false,${j})">Rename</button>${j?'<button class="danger60" onclick="remove31('+j+')">Remove</button>':''}${bridge52.enabled?'<button onclick="bridge52.pair('+j+')">Pair local output</button>':''}</div></details>
    </div>`
   }).join('')}
   <small id="copyStatus31" role="status"></small>
   <small class="support60">1080 × 1920 · Same browser only. OBS and LIVE Studio need a separate connection.</small>`
 }
 function check(j,button){
  const status=button.closest('.screen31').querySelector('.status31')
  if(!window.BroadcastChannel)return status.textContent='Local channels unavailable here.'
  const token=crypto.randomUUID(),channel=new BroadcastChannel('gx-screen31-'+screens31[j].id)
  let timer
  const done=(s)=>{clearTimeout(timer);button.disabled=false;channel.close();status.textContent=s}
  button.disabled=true;status.textContent='Checking this screen…'
  channel.onmessage=e=>{if(e.data?.pong60===token)done('Ready · Local screen responded')}
  timer=setTimeout(()=>done('No reply. Open the link in this browser first.'),1800)
  channel.postMessage({ping60:token})
 }
 function newFrom(j){composeRule(-1,2);$('dest31').value=screens31[j].id;summarize()}
 function blueprint(){
  const example=studio60.icon
  return `<section class="guide60">
    <div class="triggerMap60"><span>${example('air')} Event</span>${i('arrow')}<span>${i('layers')} Action</span>${i('arrow')}<span>${i('cards')} Screen</span></div>
    <h3>Start with a trigger</h3>
    <p>Choose what to listen for. Then set the response and where to show it.</p>
    <div class="seeds60">${[2,1,3,0,5,6].map((n,j)=>`<button onclick="composeRule(-1,${n})">${i(['star','gift','play','message','launch','book'][j])}<span>${esc(['New follow','Gift received','Chat countdown','Chat command','New share','New subscriber'][j])}<small>${esc(['Welcome alert','Thank the sender','Trigger with !start','Respond to !hello','Thank the sharer','Welcome alert'][j])}</small></span>${i('arrow')}</button>`).join('')}</div>
   </section>`
 }
 function ruleTools(){
  if(!rules.length)return ''
  return `<div class="ruleTools60"><input type="search" aria-label="Find a rule" placeholder="Find a rule or event" id="ruleQuery60" oninput="shell60.filterRules()"><select id="ruleRoute60" aria-label="Filter rules by screen" onchange="shell60.filterRules()">
  <option value="">All screens</option>${screens31.map((o,j)=>'<option value="'+j+'">'+esc(o.name)+'</option>').join('')}</select></div><div id="ruleCount60" role="status"></div>`
 }
 function filterRules(){
  const q=$('ruleQuery60')?.value.toLowerCase().trim(),j=$('ruleRoute60')?.value
  if(j==null)return
  let n=0
  for(const el of document.querySelectorAll('#ruleShelf .savedRule')){
    const r=rules[+el.dataset.rule],screen=route31(r)
    el.hidden=!!(j!==''&&screens31[+j]?.id!==screen.id||q&&!([r.title,r.event,screen.name,r.word,r.folder,r.gift,r.role,r.acts.map(a=>effects[a]).join(' ')]).join(' ').toLowerCase().includes(q))
    if(!el.hidden)n++
  }
  $('ruleCount60').textContent=n===rules.length?'':n?metric(n,'matching rule'):'No matching rules.'
 }
 function wizard(n){
   const bits=['Screen','Name','Trigger','Actions','Customise','Review'],bar=$('path60')
   if(!bar)return
   bar.innerHTML=bits.map((s,j)=>`<button type="button" ${j+1<n?'onclick="step31('+(j+1)+')"':'disabled'} class="${j+1<n?'done60':''}" ${j+1===n?'aria-current="step"':''} aria-label="Step ${j+1}, ${s}"><span>${s}</span></button>`).join('')
   const note=$('hint60')
   note.textContent=['Choose a destination. Only matching alerts appear on this screen.','Give this rule a name you can find during a stream.','Choose an event and any qualifying conditions.','Select one or more actions, then arrange their order.','Rehearse your response with the same viewer and event conditions.','Check the destination and sequence before saving.'][n-1]
   const progress=$('progress31');progress.tabIndex=-1;progress.focus({preventScroll:true})
   if(n===6)review()
 }
 function review(){
   const panel=$('checklist60')
   if(!panel||wiz31!==6)return
   const r=draftRule()
   const conditions=[r.event,r.role,entry145.describe(r),r.event==='Chat'?'Contains '+r.word:'',r.event==='Gift'?[r.gift||'All gifts','At least '+r.amount,r.minCoin?r.minCoin+'+ coins':''].filter(Boolean).join(' · '):''].filter(Boolean)
   panel.innerHTML=`<dl>
    <dt>When</dt><dd>${esc(conditions.join(' · '))}</dd>
    <dt>Then</dt><dd class="order60">${r.acts.map((a,j)=>'<span><i>'+(j+1)+'</i>'+esc(effects[a])+'</span>').join('')}</dd>
    <dt>Delivery</dt><dd>${esc(r.delivery||'Sequential')} · ${Math.max(1,r.cool||0)}s between matches${r.personal?' · '+r.personal+'s per viewer':''}</dd>
   </dl>`
 }
 function eventChips(){
   return `<div class="sampleCues60">${['Follow','Like','Gift','Viewers'].map((s,j)=>`<button data-run onclick="shell60.cue('${s}')">${i(['star','air','gift','eye'][j])} ${['Follow','10 likes','Rose','Viewers'][j]}</button>`).join('')}</div>`
 }
 function cue(kind){
  if(desk.snapshot54().mode!=='Running')return
  const inputs=['lxKind','lxWho','lxRole','lxAmount','lxGift','lxCoin','lxGifter','lxFan','lxChat']
  const saved=inputs.map(x=>[$(x),$(x).value])
  try{
   $('lxKind').value=kind;desk.preview()
   $('lxWho').value='Nova';$('lxRole').value='Guest'
   $('lxAmount').value=kind==='Viewers'?String([22,30,28,39,46,42][desk.snapshot54().rows.filter(x=>x.event==='Viewers').length%6]):kind==='Like'?'10':'1'
   $('lxGift').value='Rose';$('lxCoin').value='1';$('lxFan').value='0';$('lxGifter').value='0';$('lxChat').value='Hello'
   desk.send()
  }finally{
   for(const [el,value] of saved){const node=$(el.id);if(node)node.value=value}
   desk.preview()
  }
 }
 function pulse(){
  const root=$('activity60')
  if(!root)return
  const room=desk.snapshot54(),data=room.rows.filter(x=>!['Stream start','Stream end'].includes(x.event))
  const recent=data.slice(0,4)
  root.innerHTML=recent.length?recent.map(e=>`<div><span>${esc(String(e.user||'Room').slice(0,25))}</span><small>${esc(e.event)}${e.event==='Gift'?' · '+esc(String(e.gift)):''}</small><b>${['Like','Gift','Viewers','Points'].includes(e.event)?'×'+Number(e.amount):''}</b></div>`).join(''):'<p>New practice events appear here.</p>'
 }


 // Practice rounds use exactly the overlay reducers. Round values live in this tab.
 const games=[
  ['disc','!drop','Drop a disc for practice points.'],['poll','!vote a','Vote A or B. Each alias gets one vote.'],
  ['battle','!team b','Join one of two sides. Switch teams with !team a or !team b.'],
  ['guess','!guess 50','Find the number between 1 and 100.'],['draw','!join','Enter with a sample alias. No prizes or fees.'],
  ['queue','!join','Take a place with !join or leave with !leave.'],['prediction','!vote b','Forecast an outcome, lock voting, then reveal the result.'],
  ['pitch','!pick 1','Propose an idea with !pitch or vote with !pick 1–4.'],
  ['roll','!roll','Roll a six-sided die. No prizes.'],['summit','!claim','Hold first place until time runs out.'],
  ['survival','!in','Join before elimination starts. The final alias stays on screen.'],
  ['compass','planet','Answer a clue or ask for another one.'],['cipher','sound','Find the hidden five-letter word.'],
  ['missing','e','Try one letter at a time.'],['scramble','brush','Put the letters back in order.'],
  ['relayWord','tide','Begin a new word with the previous final letter.'],['odd','2','Choose the odd item by number.'],
  ['raid','!tap','Make a free group attack. Each tap removes shield points.']
 ]
 const rounds=new Map()
 const quickGame=(id)=>games.find(x=>x[0]===id)
 function gameCore(id){
   if(!rounds.has(id)){
    const t=widgetTypes.find(t=>t.id===id),c=browseWidget29(t)
    c.studio60={...c.studio60,sample:'Empty'}
    if(id==='prediction')c.value=c.target=0
    rounds.set(id,{c,d:widgetModel(c)})
   }
   return rounds.get(id)
 }
 function gameFrame(){
  return `<div class="round60 panel54"><div class="labDisplay60"><div id="game54"></div></div><div>
   <label>Practice overlay<select id="pickRound60" onchange="shell60.switchGame(this.value)">${games.map(([key])=>'<option value="'+key+'">'+esc(widgetTypes.find(t=>t.id===key).name)+'</option>').join('')}</select></label>
   <p id="instructions60"></p>
   <div class="row" id="roundActions60"></div>
   <button class="launchRound60" onclick="shell60.editGame()">Open in Overlay Studio ${i('launch')}</button>
   </div></div>`
 }
 let roundTimer=0,activeGame='disc'
 function showGame(id){
   clearInterval(roundTimer)
   const stage=$('game54')
   if(!stage||!quickGame(id))return false
   const other=atlas60.extra.has(id)
   if(activeGame!==id||!$('msg54').value||!stage.firstElementChild)$('msg54').value=quickGame(id)[1]
   activeGame=id
   $('pickRound60').value=id
   $('instructions60').textContent=quickGame(id)[2]
   const tools={queue:[['next','Call next']],pitch:[['close','Close voting']],prediction:[['close','Lock'],['a','Result A'],['b','Result B']],survival:[['drop','Eliminate one']],compass:[['hint','Clue']],draw:[['winner','Pick a name']]}[id]||[]
   if(['cipher','missing','scramble','compass','odd'].includes(id))tools.push(['advance','Next puzzle'])
   if(other)tools.push(['restart','Reset this round'])
   $('roundActions60').innerHTML=tools.map(([a,t])=>'<button type="button" onclick="shell60.roundAction(\''+a+'\')">'+t+'</button>').join('')
   $('roundMode60').hidden=!other
   $('coreChips60').hidden=other
   $('originalGame60').hidden=other||id==='draw'
   $('gameCommand60').textContent=quickGame(id)[1];$('gameCommand60').hidden=!other
   $('resetBase60').hidden=other
   if(!other)return false
   const {c,d}=gameCore(id)
   const paint=()=>stage.innerHTML=widgetArt(c,d,'roundExample',false,true)
   atlas60.reconcile(c,d);paint()
   if(d.stamp)roundTimer=setInterval(()=>{
    if(!stage.isConnected||!d.stamp){clearInterval(roundTimer);return}
    if(atlas60.reconcile(c,d)){clearInterval(roundTimer);paint();$('labOut54').textContent=d.note}
    else{const n=stage.querySelector('[data-time60]');if(n)n.textContent=atlas60.timeLeft(d)+'s'}
   },300)
   return true
 }
 function switchGame(id){
   if(!quickGame(id))return
   lab54.choose60(id)
   $('msg54').value=quickGame(id)[1]
   $('labOut54').textContent=''
 }
 function tryGame(){
   if(!atlas60.extra.has(activeGame))return false
   const {c,d}=gameCore(activeGame),user=v('who54').trim().replace(/^@/,''),text=v('msg54').trim()
   if(!/^[\w -]{1,22}$/.test(user)||!safe54(text,110)||privateText(text)||privateText(user)){$('labOut54').textContent='Use an alias and a short, plain message.';return true}
   if(activeGame==='raid'&&text.toLowerCase()!=='!tap'){$('labOut54').textContent='Use !tap to join this round.';return true}
   atlas60.play(c,d,{user,text,event:c.type==='raid'?'Like':'Chat',amount:c.type==='raid'?atlas60.pref(c).step:1})
   lab54.notify60(d.note||'Sample received')
   return true
 }
 function roundAction(key){
   if(key==='winner')return lab54.pickUI()
   const {c,d}=gameCore(activeGame)
   if(key==='restart'||key==='advance'){
    if(key==='restart'&&d.n&&!confirm('Reset only this practice round?'))return
    if(key==='advance')c.studio60={...c.studio60,puzzle:atlas60.pref(c).puzzle%(activeGame==='odd'?4:6)+1}
    rounds.set(activeGame,{c,d:widgetModel(c)})
    lab54.notify60(key==='restart'?'Round cleared':'New puzzle')
   }else{atlas60.play(c,d,null,0,key);lab54.notify60(d.note)}
 }
 async function editGame(){
   const id=activeGame,source=rounds.get(id)
   const it=widgetTypes.find(t=>t.id===id)
   await gotoOverlay(it.i)
   if(!source||!$('widgetCanvas')||widgetConfig.type!==id)return
   widgetConfig={...widgetConfig,studio60:{...source.c.studio60},value:source.c.value,target:source.c.target}
   widgetData=structuredClone(source.d)
   drawEditor();$('widgetNotice').textContent='Practice round copied. Save keeps the design. Copy link includes this score.'
 }
 function requestStamp(song){
   const t=widgetTypes.find(t=>t.id==='playing'),c=browseWidget29(t),d=widgetModel(c)
   d.song=song
   return '<div class="songMark60" aria-hidden="true">'+widgetArt(c,d,'trackShelf',false,true)+'</div>'
 }
 function previewRequest(){
  const fields=['title54','artist54','alias54'],values=['River lights','Blue Hour Club','Sky']
  if(fields.some(k=>v(k).trim())&&!confirm('Replace the current draft with a fictional title?'))return
  fields.forEach((k,j)=>$(k).value=values[j])
  $('note54').textContent='Fictional title ready for review. No audio is loaded.'
  $('title54').focus()
 }
 const recipes=[
   ['My setup','Chat','!gear','{user}, I use a desktop mic and a ring light.'],
   ['Show the schedule','Chat','!next','{user}, the next session is on Saturday.'],
   ['Welcome a follower','Follow','','Thanks for following, {user}!'],
   ['A quiet reminder','Timer','','Take a breath and check in with chat.']
 ]
 function drafts(sound){
   const options=sound?['Follow','Gift','Like','Chat']:recipes.map(r=>r[0])
   return `<div class="starter60">
    <h3>${sound?'Assign a sound':'Start from a draft'}</h3><p>${sound?'Choose an event, then attach a short effect you own. Only the saved local file plays.':'Each reply stays in this rehearsal. Edit the text before saving.'}</p>
    <div class="seeds60">${options.map((s,j)=>`<button onclick="shell60.draft(${sound},${j})">${i((sound?['star','gift','air','message']:['message','cards','star','air'])[j])}<span>${s}<small>${sound?(j===3?'!cue':'Local audio'):recipes[j][2]||recipes[j][1]}</small></span>${i('arrow')}</button>`).join('')}</div>
   </div>`
 }
 function draft(audio,n){
   if(!$('editor58').hidden&&!confirm('Replace the unsaved draft?'))return
   station58.edit(audio)
   const [title,event,match,reply]=audio?[['Follow','Gift','Like','Chat'][n]+' cue',['Follow','Gift','Like','Chat'][n],n===3?'!cue':'','']:recipes[n]
   $('name58').value=title;$('type58').value=event;station58.fields();$('key58').value=match
   if(!audio)$('reply58').value=reply
   if(event==='Timer')$('cool58').value=180
   $('editor58').scrollIntoView({block:'center'});$('name58').focus({preventScroll:true})
 }
 function libraryScan(input){
   const query=input.value.trim().toLowerCase()
   let n=0
   for(const row of document.querySelectorAll('#entries58 article')){
    row.hidden=!!(query&&!row.textContent.toLowerCase().includes(query))
    if(!row.hidden)n++
   }
   $('scan60').textContent=n?'':'No matches in this profile.'
 }
 function quickVoices(){
   const total=localVoices().length
   return `<div class="voicer60" id="voicer60"><span>${i('mic')}<b id="localN60">${metric(total,'device voice')}</b></span>
    <button type="button" onclick="voice140.to(0,'systemVoice')">Voice &amp; rules</button>
    <button type="button" onclick="voice140.to(1,'handle31')">Viewer voices</button>
    <button type="button" onclick="voice140.to(2,'speakerName')">Testing station</button></div>`
 }


 // Explicitly paired title cards. No active pairing or media survives this tab.
 const titles=new Map()
 const trackName=kind=>kind==='playing'?'Now playing':'Request queue'
 function links(){
   return `<div class="links60" id="links60">${['playing','songQueue'].map(kind=>`<div><button type="button" onclick="shell60.linkTrack('${kind}')">${i('link')} ${trackName(kind)} link</button>${titles.has(kind)?`<button type="button" title="Disconnect ${trackName(kind)}" onclick="shell60.detach('${kind}')">Disconnect</button>`:''}</div>`).join('')}
   <small>Continuous text overlay · Uses this browser profile while this tab stays open. No audio or viewer names.</small></div>`
 }
 function linksRefresh(){if($('links60'))$('links60').outerHTML=links()}
 function titleFrame(info){
  const on=info.config.type==='playing',active=songs54.current(),up=songs54.ready().slice(0,5)
  if(on&&!active||!on&&!up.length)return ''
  const t=typeFor(info.config),data=widgetModel(info.config)
  if(on)data.song={title:active.title,artist:active.artist}
  else data.tracks=up.map(x=>[x.title,x.artist])
  const html=render60(info.config,data)
  return prepare60(html)
 }
 function pushTitle(info){
  const frame=titleFrame(info)
  if(frame!==info.source){info.source=frame;info.send()}
 }
 function updateTitles(){for(const row of titles.values())pushTitle(row)}
 function detach(kind){
   const h=titles.get(kind)
   if(!h)return
   clearInterval(h.beat)
   h.channel.postMessage({tag:'blank60'})
   h.channel.close()
   titles.delete(kind);linksRefresh()
   if($('note54'))$('note54').textContent=trackName(kind)+' disconnected'
 }
 function linkTrack(kind,edited=false){
  if(!['songQueue','playing'].includes(kind)||!window.BroadcastChannel)return toast('Same-profile links are unavailable here. Use HTML export.')
  if(edited&&(!validateWidget()||widgetConfig.type!==kind))return
  if(edited&&titles.has(kind))detach(kind)
  if(!titles.has(kind)){
    const id=crypto.randomUUID(),channel=new BroadcastChannel('gx-local35:'+id)
    const config=edited?structuredClone(widgetConfig):browseWidget29(widgetTypes.find(t=>t.id===kind))
    const info={id,channel,config,source:null}
    info.send=()=>channel.postMessage(info.source?{tag:'frame60',watch:true,doc:info.source}:{tag:'blank60'})
    channel.onmessage=e=>{if(e.data==='ready60')info.send()}
    info.beat=setInterval(()=>channel.postMessage({tag:'heartbeat60'}),2000)
    titles.set(kind,info);pushTitle(info);linksRefresh()
  }
  const url=location.origin+location.pathname+'?overlay='+titles.get(kind).id
  popup35(trackName(kind)+' · Local link',`<p>Open this in the same browser profile. It follows ${kind==='playing'?'the on-air title':'approved requests'} until you disconnect or close the Studio tab. Empty output is transparent. No audio or chat is sent.</p>
  <input id="url35" readonly aria-label="Local source URL" value="${esc(url)}">
  <div class="row"><button onclick="copy35()">Copy link</button><a href="${esc(url)}" rel="noopener" target="_blank">Open preview ↗</a>
  <button onclick="shell60.detach('${kind}');close53()">Disconnect</button></div><small id="note35" role="status"></small>`)
  copy35()
 }
 function sourceWatch(bus,frame,receive){
  let expiry=0,watched=false
  const blank=()=>{watched=false;clearTimeout(expiry);receive('<!doctype html><style>html,body{margin:0;background:transparent}</style>')}
  const renew=()=>{clearTimeout(expiry);expiry=setTimeout(()=>{blank();bus.postMessage('ready60')},8000)}
  return m=>{
    if(!m)return false
    if(m.tag==='blank60'){blank();return true}
    if(m.tag==='heartbeat60'){
      if(watched)renew()
      else if(!frame.srcdoc?.includes('body{margin:0;background:transparent}'))bus.postMessage('ready60')
      return true
    }
    if(m.tag==='frame60'&&m.watch){watched=true;renew()}
    return false
  }
 }
 window.addEventListener('pagehide',()=>{for(const key of titles.keys())detach(key)})



 // This path uses the same artwork and palette transforms as browser sources.
 // The draft travels on a symbol. It never enters a saved config, storage or link.
 let brandRaf=0
 function brandDesk(){
   let opts=''
   for(let family=1;family<=4;family++){
     opts+='<optgroup label="'+['','Cute','Minimal','Gamer','Other'][family]+'">'
     for(let v=1;v<=4;v++)opts+='<option value="'+family+'-'+v+'" '+(family===3&&v===3?'selected':'')+'>'+esc(studio60.chosenName({i:family,v}))+'</option>'
     opts+='</optgroup>'
   }
   opts+='<optgroup label="3D">'+Array.from({length:5},(_,v)=>'<option value="6-'+v+'">'+esc(studio60.chosenName({i:6,v}))+'</option>').join('')+'</optgroup>'
   return `<section class="card brandTest60"><div class="bar60"><h2>Identity preview</h2><span>Draft</span></div>
   <label>Preview style<select id="brandLook60" onchange="refreshIdentity()">${opts}</select></label>
   <div id="brandShow60" class="ink60" aria-label="Sample goal and alert"></div>
   <button class="quiet60" type="button" onclick="shell60.reverseBrand()">${i('undo')} Swap primary &amp; secondary</button>
   <p>See it here first. Save to update linked overlays and local suggestions. Other designs keep their colours.</p>
   <div class="row"><button onclick="quickStudio(2)">Overlay Studio ${i('arrow')}</button><button onclick="shell60.openDesk('style')">Style packs</button></div>
   <details><summary>Stream starting preview</summary><div id="identityArt"></div></details>
   <details><summary>Profile data</summary><p>This is a local preview. Keep personal or sensitive information out of browser storage.</p><div class="row"><button onclick="exportCreator()">Export profile &amp; chat</button><button onclick="deleteIdentity()">Delete identity</button></div></details></section>`
 }
 function reverseBrand(){
   const p=$('brandprimary'),s=$('brandsecondary')
   if(!p||!s)return
   ;[p.value,s.value]=[s.value,p.value]
   refreshIdentity()
 }
 function brandTest(b){
   if(!$('brandShow60'))return
   colours.forEach(key=>{const h=$('chip60'+key);if(h&&h!==document.activeElement){h.value=b[key].toUpperCase();h.setCustomValidity('');h.setAttribute('aria-invalid','false')}})
   cancelAnimationFrame(brandRaf)
   brandRaf=requestAnimationFrame(()=>{
     const dest=$('brandShow60')
     if(!dest)return
     const [f,v]=$('brandLook60').value.split('-').map(Number)
     const render=(id,serial)=>{
       const t=widgetTypes.find(t=>t.id===id),c=dress(initialWidget(t,true),f,true)
       c[f===6?'world':['','cute','minimal','gamer','other'][f]]=v
       Object.assign(c,{color:safeColour(b.primary),branded:true,brandAuto:true,logoOn:true,placement:'Left',textOptIn:true,nameOn:false,sloganOn:false,communityOn:false,[studio60.draftIdentity]:b})
       return '<div>'+widgetArt(c,widgetModel(c),'identity'+serial,false,true)+'</div>'
     }
     dest.innerHTML=render('welcome',1)+render('follow',2)
   })
 }
 function brandFields(b){
   return `<div class="swatch60">${colours.map(k=>{
     let name=k.charAt(0).toUpperCase()+k.slice(1),col=safeColour(b[k]).toUpperCase()
     return `<div><label for="brand${k}">${name}</label><input id="brand${k}" type="color" value="${col}"><span id="brand${k}Hex" hidden></span><input id="chip60${k}" autocomplete="off" spellcheck="false" maxlength="7" value="${col}" aria-label="${name} hex colour" oninput="shell60.hex(this,'${k}')" onblur="shell60.hex(this,'${k}',true)" required></div>`
   }).join('')}</div>`
 }
 function hex(el,k,blur=false){
   const ok=/^#?[\da-f]{6}$/i.test(el.value),source=$('brand'+k)
   if(ok){
     source.value='#'+el.value.replace(/^#/,'')
     if(blur)el.value=source.value.toUpperCase()
   }
   el.setCustomValidity(ok?'':'Enter a six-digit colour code.')
   el.setAttribute('aria-invalid',String(!ok))
 }
 function settingsHead(){
   const key=creator.identity?.name||state.name||'Creator'
   return `<h1 class="pageTitle60">Settings</h1><section class="card myAccount60">${lines()}<div class="bar60"><div class="who60">
   ${safeLogo(creator.identity?.logo)?'<img alt="" src="'+safeLogo(creator.identity.logo)+'">':'<span aria-hidden="true">'+esc(Array.from(key)[0].toUpperCase())+'</span>'}
   <div><h2>${esc(key)}</h2><small>${esc(plan35)} · Demo plan</small></div></div><button onclick="plansDialog35()">Preview plans</button></div>
   <div class="row"><button onclick="go(pages[11])">Identity &amp; avatar</button><button onclick="quickStudio(1)">Sound &amp; voice</button><button onclick="gFull()">Ask <img class="gxWord24" alt="GIX" src="gix24.svg"></button></div></section>${ownerData93.dashboard147?.(true)||''}`
 }
 function storagePanel(){
   const n=widgetPresets.length
   return `<div class="card localData60"><h2>On this device</h2>
   <dl><div><dt>Saved overlay presets</dt><dd>${n}</dd></div><div><dt>Post-stream reports</dt><dd>${state.sessions.length}</dd></div><div><dt>Preview profile</dt><dd>${esc(['Gaming','Talk','Backup'][lab54.profile()]||'Local')}</dd></div></dl>
   <details><summary>Plans &amp; connections</summary><p>The plan badge previews the interface. TikTok, OBS control, licensed voices, AI, billing and account sync are offline.</p><button onclick="shell60.profileEditor()">Manage rehearsal profiles</button></details>
   <details><summary>Local links &amp; privacy</summary><p>Local links store HTML and embedded media on this browser origin. Other pages on this site share storage.</p><button onclick="erase35()">Clear local link snapshots</button></details>
   </div>`
 }
 function drawWave(c,result,index){
  const n=Math.min(134,result.levels.length),length=c.end-c.start
  const bars=Array.from({length:n},(_,k)=>{
   const step=result.levels.length/n,x=k*600/n,seconds=c.start+length*(k+.5)/n
   const rms=Math.max(...result.levels.slice(Math.floor(step*k),Math.max(1,Math.floor(step*(k+1)))))
   const y=2+55*Math.sqrt(rms/result.high),kept=result.ranges.some(([a,b])=>seconds>=a&&seconds<=b)
   return '<rect x="'+x+'" width="'+Math.max(1,600/n-1.5)+'" y="'+(59-y)+'" height="'+2*y+'" rx="1.5" fill="'+(kept?'#78eaf6':'#637185')+'"/>'
  }).join('')
  return `<div class="peaks60"><div class="bar60"><b>Audio energy</b><small>${result.ranges.length} ${result.ranges.length===1?'region':'regions'} to keep</small></div>
    <svg viewBox="0 0 600 118" role="img" aria-label="Relative audio level across the cut. Grey marks suggested trims. Pink marks the peak.">${bars}<path d="M${600*(result.peak-c.start)/length} 0v118" stroke="#ff5b9a" stroke-width="5"/></svg>
    <div class="bar60"><small>${c.start.toFixed(1)}s</small><small>Peak · ${result.peak}s</small><small>${c.end.toFixed(1)}s</small></div>
    <label>Inspect a moment<input aria-label="Inspect audio at a time" type="range" value="${Math.min(length-.01,Math.max(0,result.peak-c.start))}" step=".01" min="0" max="${Math.max(.01,length-.01)}" onchange="cutLab.select(${index},+this.value)"></label>
    <small>Grey marks suggested trims. Pink marks the loudest moment.</small></div>`
 }
 function cutEmpty(){
  return `<button class="drop60" type="button" onclick="$('ceFiles').click()">
    <svg class="editIcon60" aria-hidden="true" viewBox="0 0 188 100" fill="none">
    <path d="M18 20H170M18 78H170" stroke="#739cb3" stroke-dasharray="2 5" opacity=".55"/>
    <g stroke="#78ecff" stroke-linecap="round" stroke-width="3">${[4,9,14,8,19,25,6,12,17,5,9,16,25,20,12,19,8,5,16,10,8,3,6,15,11,8].map((d,j)=>`<path d="M${19+j*6} ${49-d}v${2*d}" opacity="${j>20?.26:1}"/>`).join('')}</g><path d="M91 11H101L96 18V87" stroke="#ff70ad" stroke-linecap="round" stroke-width="2"/><path d="M12 27V15H25M176 72V84H164" stroke="#eaf4f9" stroke-width="2"/></svg>
    <b>Choose a clip</b><span>or drop a video here</span></button>`
 }


 // Local guides only. Replies reference controls that are available in this build.
 const helpRoutes=['songs','lab','sounds','bot','brand','editing','coach','migration','settings']
 const localKey=k=>({editing:'edit',migration:'import'})[k]||k
 const keyIndex=k=>helpRoutes.includes(k)?goTo(localKey(k)):-1
 const guides={
   songs:['Show a title on screen','Add a sample title, then approve it. Copy the Now playing link and open it in this browser profile. Mark the request on air. Skip clears the source. No audio is played.','Manage the queue','Review requests before they appear in Next up. Move approved titles with the arrows. Change viewer eligibility or the cooldown under Request settings.'],
   lab:['Rehearse a free game','Choose a practice overlay. Run the suggested command, change the sample viewer and try a second turn. Open in Overlay Studio to customise the design.','Change my rehearsal profile','Gaming, Talk and Backup keep separate command and sound banks. Choose a profile in Stream Lab. Rules, saved scenes and identity are shared.'],
   sounds:['Add a sound alert','Choose an event in Sound Alerts and attach a short effect you own. Set eligibility and volume, then save and test it. Keep music and voice impersonations out of the soundboard.','Mute the soundboard','Use Mute library for new effects and Stop & clear to finish the current queue. Sounds stay in this browser.'],
   bot:['Create a chat command','Choose a reply template or start a new reply, enter a command and its response, then save. Try it as Nova. Nothing is posted to a stream.','Check moderation','Add a blocked phrase under Moderation. Test it with the local chat and check Recent activity. The test stays here.']
 }
 function assist(q,k,result){
   const faq=Object.hasOwn(guides,k)&&guides[k]
   if(faq&&[faq[0],faq[2]].includes(q))return result(faq[faq.indexOf(q)+1],k)
   for(const [key,match,action] of [['songs',/song request|now playing|music queue|\btitle link/i,1],['sounds',/soundboard|sound alert|upload a sound/i,1],['bot',/chat command|chatbot|auto reply/i,1],['lab',/play a game|stream lab|join queue|guess the number|word relay|free game|play with chat/i,1],['lab',/rehearsal profile|switch profile/i,3]])if(match.test(q))return result(guides[key][action],key)
   if(/preset|copy (?:an? )?link|scene editor|browser.source|source url|\bobs\b/i.test(q))return result('In Overlay Studio choose a design or open Scene editor. Copy link opens a transparent test source in this browser profile. Turn on follow while editing for temporary updates. For OBS use the HTML export as a Local file. Live transport is unavailable.','overlays')
   if(/layer|undo|redo|move forward/i.test(q))return result('Open Scene editor. Select the layer and drag it on the portrait canvas or use the position fields. Change its order with the arrows. Undo and redo stay in this session.','overlays')
   if(/build an overlay|browse overlays|style packs|overlay types|stream pack/i.test(q))return result('Choose a style in Style packs, then browse the library by category or search. Open a type to test it, add it to the scene and position it. Save a preset to reuse that design.','overlays')
   if(/clip last|clip button|clipping|capture|replay buffer|record (game|screen)/i.test(q))return result('In GIX Capture, choose a local recording, move to the end of the moment and select Clip last. You can set up a capture plan here. Native recording is unavailable in this build.','capture')
   if(/edit a highlight|trim|remove silence|timeline|split a clip/i.test(q))return result('Open GIX Edit to trim, split and arrange captions, titles, images and sound. Clip notes still includes audio analysis. Save a draft to keep your edits in this browser profile.','editing')
   if(/compare stream stats|post.stream|review my stream|stream coach/i.test(q))return result('Log two streams in Coach GIX. Compare comments and shares per 100 views, then choose one change to try. Try sample reports for a fictional comparison.','coach')
   if(/use my brand|change my colou?r|my identity/i.test(q))return result('Set your palette and logo in Brand Identity. Check your alert and goal together, then save. In Overlay Studio choose Apply my identity for only the layers you want linked.','brand')
   if(/backup|restore settings/i.test(q))return result('Use Settings to export workspace JSON. Download the profile and chat separately from Brand Identity. Rules, linked media and local source snapshots are separate.','settings')
 }
 function trend(){
   const rows=reports34(),a=rows.at(-1),b=rows.at(-2)
   if(!a)return `<div class="starterCoach60"><div>${i('stats')}<b>Log your last stream</b><p>Fill in what you know. Add a second report to compare results, or try two fictional sessions above.</p></div>
    <button type="button" class="primary" onclick="shell60.disclose('date34')">Log a stream ${i('arrow')}</button></div>`
   const visual=['comments','shares'].map((key,j)=>{
     const per=r=>r&&r.views>0&&Number.isFinite(r[key])?r[key]/r.views*100:null,now=per(a),then=per(b)
     if(now===null)return ''
     const high=Math.max(.01,now,then||0),bar=(val,label)=>`<div class="compareRow60"><span>${label}</span><span><i style="width:${val*100/high}%;background:${label==='Latest'?hue[j]:'#667992'}"></i></span><b>${num34(val)}</b></div>`
     return `<button onclick="ask34('${key}')" type="button" aria-label="Ask about ${key} per 100 views"><strong>${fields34[key]} per 100 views ${i('message')}</strong>${bar(now,'Latest')}${then===null?'<small>No previous rate</small>':bar(then,'Prior')}</button>`
   }).join('')
   return visual?'<section class="rates60" aria-label="Rates by stream">'+visual+'</section>':''
 }
 function reportRow60(key,label,x,delta){
   return `<div>${i(({views:'eye',comments:'message',shares:'launch',diamonds:'gift',minutes:'timeline',viewers:'eye',watch:'play',follows:'star'})[key])}<small>${label}</small><strong>${Number.isFinite(x)?x.toLocaleString('en-GB'):'—'}</strong>${delta===null?'':'<small class="delta60">'+(delta>0?'+':'')+delta+' vs prior</small>'}</div>`
 }
 function saveProfile(){
   const name=v('name').trim()||'Creator'
   if(name.length>48||privateText(name))return toast('Use a short display name without links or sensitive details.')
   state.name=name;save();render();toast('Display name saved on this device.')
 }
 function vaultHeader(n){
   return `<div class="bar60"><h1 class="pageTitle60">Migration Centre</h1><button class="inactive60" onclick="shell60.disclose('vaultList60')">${metric(n,'inactive draft')} ${i('down')}</button></div>
    <div class="stages60"><span><b>1</b>Map a format</span>${i('arrow')}<span><b>2</b>Load a file</span>${i('arrow')}<span><b>3</b>Review &amp; save</span></div>`
 }

 // more setup
 function afterRender(key){}
 return {keyIndex,guides,assist,trend,reportRow60,saveProfile,vaultHeader,brandDesk,brandTest,brandFields,hex,reverseBrand,settingsHead,storagePanel,drawWave,cutEmpty,switchGame,editGame,roundAction,draft,linkTrack,detach,sourceWatch,quickVoices,updateTitles,requestStamp,links,previewRequest,showGame,gameFrame,tryGame,drafts,libraryScan,check,newFrom,screens,blueprint,ruleTools,filterRules,wizard,review,eventChips,cue,pulse,home,routeIcon,routes,gotoOverlay,openDesk,profiles:showProfiles,chooseProfile,profileEditor,disclose,refresh,tool,spark,syncPaused}
})()
