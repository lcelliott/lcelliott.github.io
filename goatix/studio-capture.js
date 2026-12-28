/* GIX Capture station. The deployed web app has no device grant, global
   shortcut, service endpoint or native capture bridge. File cuts use the
   exact same local media validation and draft model as GIX Edit. */
const Capture153=(()=>{
 'use strict'
 const A=ReviewAssets149
 const $=id=>document.getElementById(id)
 const presets={balanced:['1080p · 30 fps',9],light:['720p · 30 fps',4],low:['540p · 30 fps',2.4]}
 const depths=[15,30,60,90,120]
 const keys={none:'Off',KeyC:'Shift + C',KeyV:'Shift + V',KeyX:'Shift + X'}
 const initial={game:'window',camera:false,mic:false,audio:true,team:false,quality:'balanced',depth:120,span:30,key:'none',custom:45}
 const yes=(x)=>x?' checked':''
 const checked=v=>typeof v==='boolean'
 const normalize=p=>({
  game:['window','game','obs'].includes(p?.game)?p.game:initial.game,
  camera:checked(p?.camera)&&p.camera,mic:checked(p?.mic)&&p.mic,
  audio:checked(p?.audio)?p.audio:initial.audio,team:checked(p?.team)&&p.team,
  quality:typeof p?.quality==='string'&&Object.hasOwn(presets,p.quality)?p.quality:initial.quality,
  depth:depths.includes(p?.depth)?p.depth:initial.depth,
  span:depths.includes(p?.span)&&p.span<=(depths.includes(p?.depth)?p.depth:120)?p.span:Math.min(30,depths.includes(p?.depth)?p.depth:120),
  key:typeof p?.key==='string'&&Object.hasOwn(keys,p.key)?p.key:'none',
  custom:Number.isInteger(p?.custom)&&p.custom>0?Math.min(p.custom,depths.includes(p?.depth)?p.depth:120):Math.min(45,depths.includes(p?.depth)?p.depth:120)
 })
 const buttons=(id,choices,current)=>Object.entries(choices).map(([k,t])=>`<option value="${k}"${String(current)===k?' selected':''}>${Array.isArray(t)?t[0]:t}</option>`).join('')
 const field=(text,id,items,current)=>`<label>${text}<select id="${id}">${buttons(id,items,current)}</select></label>`
 const option=(id,title,hint,use)=>`<label class="gcOpt"><input id="${id}" type="checkbox"${yes(use)}><span><b>${title}</b><small>${hint}</small></span></label>`
 const icon=(body,w=20)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
 const play=icon('<path d="M5 15a8 8 0 1 0-.3-5M2 5v5h5"/><path d="M11 9v6l4-3z"/>')
 const clip=icon('<path d="M9 4H5a1 1 0 0 0-1 1v4m11-5h4a1 1 0 0 1 1 1v4M4 15v4a1 1 0 0 0 1 1h4m6 0h4a1 1 0 0 0 1-1v-4"/><path d="M10 8v8l6-4z"/>',28)
 const add=icon('<path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3M6 9l6-6 6 6m-6-6v12"/>')
 const settings=icon('<path d="M3 6h3m4 0h11M3 12h11m4 0h3M3 18h6m4 0h8"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="11" cy="18" r="2"/>')
 const spanOptions=max=>Object.fromEntries(depths.filter(v=>v<=max).map(v=>[v,v+' seconds']))
 const clock=ms=>String(Math.floor(ms/60000)).padStart(2,'0')+':'+((ms%60000)/1000).toFixed(3).padStart(6,'0')
 let record=null,end=0,root=null,slot='',plan={...initial},busy=false,seq=0,dirty=false,persisted=false,fromProfile=-1
 function profile(){return Math.max(0,[0,1,2].indexOf(lab54.profile()))}
 function loadPlan(){
   const current=profile()
   if(fromProfile===current)return
   if(record)release()
   fromProfile=current;slot='goatix-capture-plan-v1-'+current
   plan={...initial};persisted=dirty=false
   try{
    const saved=JSON.parse(localStorage.getItem(slot))
    if(saved&&saved.version===1){plan=normalize(saved.plan);persisted=true}
   }catch{}
 }
 function page(){
  loadPlan()
  const profileName=['Gaming','Talk','Backup'][fromProfile]
  return `<section id="gc153" aria-label="GIX Capture">
    <header class="gcHeading"><div class="gcRole">
     <img alt="" src="gix-edit.webp" width="68" height="68"><div><small>Local clipping</small><h1><img class="mark14" src="gix24.svg" alt="GIX"> Capture</h1></div>
    </div><button type="button" id="gcToEdit">GIX Edit ↗︎</button></header>
    <div class="gcGrid">
     <article class="gcCut">
      <div class="gcLine"><h2 id="gcCuts" tabindex="-1">Clip last</h2><span id="gcMode">File mode</span><button type="button" class="gcJump" id="gcStartSetup">Setup ↓</button></div>
      <p id="gcCapability">Live replay is off. This build can cut a recording from your device. It can’t record a game or access your camera or microphone.</p>
      <div id="gcDeck" role="group" aria-label="Clip from current playhead">
       ${[30,60,120].map(n=>`<button type="button" disabled data-last="${n}" aria-label="Clip last ${n} seconds" aria-describedby="gcHint">${play}<span>${n}<small>s</small></span></button>`).join('')}
      </div>
      <div class="gcCustom"><label for="gcCustom">Custom</label><input type="number" step="1" inputmode="numeric" id="gcCustom" min="1" max="${plan.depth}" value="${plan.custom}" required><span>sec</span><button disabled type="button" id="gcUse">Clip range</button></div>
      <p id="gcHint">Choose a local video to enable these buttons.</p>
      <div class="gcPlayer" id="gcPlayer">
       <div id="gcBlank">${clip}<b>Use a recording</b><small>MP4 or WebM · Up to 3 min and 144 MB</small></div>
       <video controls playsinline muted preload="metadata" disablepictureinpicture disableremoteplayback id="gcMovie" hidden></video>
      </div>
      <div id="gcSeek" hidden>
        <div class="gcLine"><label for="gcEnd">End of clip</label><output id="gcTime" for="gcEnd"></output></div>
        <input aria-label="End of clip" type="range" id="gcEnd" value="0" min="0" max="1" step="1">
        <div class="gcLine"><button id="gcTail" type="button">Jump to end</button><button id="gcClear" type="button">Remove file</button></div>
      </div>
      <div id="gcImport">
       <input type="file" id="gcFile" accept="video/mp4,video/webm" hidden>
       <div class="gcFields">
        <label>Audio in file<select id="gcHas"><option value="">Select audio</option><option value="yes">Includes audio</option><option value="no">Silent video</option></select></label>
        <button type="button" id="gcPick" class="gcPrimary">${add} Choose video</button>
       </div>
       <label class="gcOwn"><input type="checkbox" id="gcOwn">I have permission to use this recording.</label>
      </div>
      <div id="gcNote" role="status" aria-live="polite"></div>
      <small class="gcPrivacy">The selected range opens in GIX Edit. Nothing is uploaded. A saved draft includes the original file and its existing audio and overlays.</small>
     </article>
     <section class="gcPlan">
      <div class="gcLine"><h2 tabindex="-1" id="gcSetupTitle">${settings} Capture setup</h2><span>${profileName}</span></div>
      <p>Save a plan for the desktop recorder. Device selection requires native support and your permission.</p>
      <form id="gcSetup">
       <fieldset>
        <legend>Picture &amp; audio</legend>
        ${field('Clean video source','gcGame',{window:'One window',game:'One game',obs:'Clean OBS scene'},plan.game)}
        <div class="gcOptions">
         ${option('gcCamera','Webcam','Shared access only',plan.camera)}
         ${option('gcMic','Microphone','One selected mic',plan.mic)}
         ${option('gcAudio','Game audio','Selected game only',plan.audio)}
         ${option('gcTeam','Team voice','One approved app',plan.team)}
        </div>
        <small>No full desktop audio. Keep alerts, speech and stream graphics out of the chosen source.</small>
       </fieldset>
       <fieldset>
        <legend>Buffer &amp; resource budget</legend>
        <div class="gcFields">${field('Video preset','gcQuality',presets,plan.quality)}${field('Keep last','gcDepth',spanOptions(120),plan.depth)}</div>
        <div class="gcMeter"><span id="gcLoad"></span></div>
        <small id="gcCost"></small>
       </fieldset>
       <fieldset>
        <legend>Clip hotkey</legend>
        <div class="gcFields">${field('Shortcut','gcKey',keys,plan.key)}${field('Clip length','gcSpan',spanOptions(plan.depth),plan.span)}</div>
        <small id="gcScope">Only on this page with an open recording. No system key is registered.</small>
       </fieldset>
       <div class="gcLine"><button class="gcPrimary" type="submit">Save plan</button><button type="button" id="gcReset">Reset plan</button></div>
       <p id="gcSaved" role="status"></p><button type="button" id="gcBack" class="gcJump">Back to clip controls ↑</button>
      </form>
     </section>
    </div>
   </section>`
 }

 function update(){
  if(!root)return
  const active=!!record&&!busy&&end>=34
  root.querySelectorAll('button[data-last]').forEach(b=>{
   const seconds=Number(b.dataset.last)
   b.disabled=!active||seconds>plan.depth
   b.title=seconds>plan.depth?'Increase Keep last in the setup panel':active?'Open '+clock(Math.min(end,seconds*1000))+' of footage in GIX Edit':'Choose a video first'
  })
  $('gcUse').disabled=!active||!$('gcCustom').checkValidity()
  $('gcHint').textContent=!record?(busy?'Checking your file on this device…':'Choose a video below to activate clipping.'):end<34?'Move the playhead forward to set the clip end.':
   'Cuts end at '+clock(end)+'. '+(end<plan.depth*1000?'Longer choices use all available footage. ':'')+(plan.depth<120?'Increase Keep last for more options.':'')
  $('gcTime').textContent=clock(end)
  $('gcEnd').value=String(end)
  $('gcEnd').setAttribute('aria-valuetext',clock(end))
  $('gcMode').textContent=record?'File ready':'File mode'
 }
 function note(message='',warn=false){
  if(!root)return
  const el=$('gcNote')
  el.textContent=message
  el.classList.toggle('gcWarn',warn)
 }
 function feedback(text){
  $('gcSaved').textContent=text||(dirty?'Changes in this tab only.':persisted?'Plan saved here. No devices connected.':'Preferences stay here until you save.')
 }
 function meter(){
  const rate=presets[plan.quality][1],bytes=(rate+.16)*125000*plan.depth
  $('gcLoad').style.width=Math.min(100,100*bytes/(192*1048576))+'%'
  $('gcCost').textContent='Estimate · '+Math.ceil(bytes/1048576)+' MiB of 192 MiB at '+rate+' Mbps. One encoder. No resources reserved.'
  $('gcScope').textContent=(plan.key==='none'?'Off. ':keys[plan.key]+' clips the last '+plan.span+'s. ')+'Only on this page with an open recording. No system key is registered.'
 }
 function read(){
  const item=$('gcCustom')
  const values=normalize({game:$('gcGame').value,camera:$('gcCamera').checked,mic:$('gcMic').checked,audio:$('gcAudio').checked,team:$('gcTeam').checked,quality:$('gcQuality').value,
   depth:Number($('gcDepth').value),span:Number($('gcSpan').value),key:$('gcKey').value,custom:item.checkValidity()?Number(item.value):plan.custom})
  if(values.depth!==plan.depth){
    item.max=String(values.depth);item.value=String(values.custom)
    $('gcSpan').innerHTML=buttons('gcSpan',spanOptions(values.depth),values.span)
  }
  dirty=true;plan=values;meter();feedback();update()
 }
 function release(){
  const v=$('gcMovie')
  if(v){v.ontimeupdate=v.onplay=v.onended=v.onseeked=v.onerror=v.onloadedmetadata=null;v.pause();v.removeAttribute('src');v.load()}
  if(record)A.release(record)
  record=null;end=0
 }
 function move(n){
  if(!record)return
  const v=$('gcMovie')
  end=Math.max(0,Math.min(record.info.durationMs,Math.round(n)))
  v.pause()
  // The out-point is exclusive. Decode the last available picture,
  // never seek to EOS on iOS where it can rewind to zero.
  const stamp=Math.min(end,Math.max(0,record.info.durationMs-20))
  v.dataset.clipPosition=String(stamp)
  v.currentTime=stamp/1000
  update()
 }
 function show(){
  const v=$('gcMovie')
  $('gcSeek').hidden=v.hidden=!record
  $('gcBlank').hidden=$('gcImport').hidden=!!record
  $('gcPick').disabled=busy
  if(record){
   const ref=record
   $('gcEnd').max=String(record.info.durationMs)
   v.onloadedmetadata=()=>{if(record===ref&&v===root?.querySelector('video'))move(end)}
   v.onplay=()=>{delete v.dataset.clipPosition}
   v.onended=()=>{if(record===ref&&root){end=record.info.durationMs;update()}}
   v.onseeked=()=>{
    if(record!==ref||!root||v!==$('gcMovie')||v.ended||!v.paused)return
    if(v.dataset.clipPosition){
     const expected=Number(v.dataset.clipPosition)
     delete v.dataset.clipPosition
     if(Math.abs(expected-v.currentTime*1000)<60||v.currentTime===0)return
    }
    end=Math.min(record.info.durationMs,Math.max(0,Math.round(v.currentTime*1000)))
    update()
   }
   v.ontimeupdate=()=>{
    if(record!==ref||!root||v!==$('gcMovie')||!v.readyState||v.seeking||v.paused)return
    end=Math.min(record.info.durationMs,Math.max(0,Math.round(v.currentTime*1000)))
    update()
   }
   v.onerror=()=>{
    if(record!==ref||v!==$('gcMovie'))return
    release();show();note('Playback failed. Try H.264 MP4 or a WebM your browser can play.',true)
   }
   v.preload='auto';v.src=record.url
  }
  update()
 }
 async function opened(file){
  const token=seq,has=$('gcHas').value
  if(!file||busy)return
  if(!$('gcOwn').checked||!['yes','no'].includes(has)){note('Confirm permission and audio information first.',true);return}
  busy=true;note();show()
  try{
   const next=await A.open(file,'source',{hasAudio:has==='yes'})
   if(seq!==token||!root){A.release(next);return}
   record=next;end=record.info.durationMs
   note('Ready. Pick a duration above or scrub to an earlier moment.')
  }catch(e){
   if(seq===token)note(e instanceof DOMException?'This file could not be read. Choose another local recording.':e.message,true)
  }finally{
   if(seq===token){
    busy=false;show()
    if(record)$('gcDeck').scrollIntoView({block:'nearest',behavior:'instant'})
   }
  }
 }
 function cut(seconds){
  if(!root||busy||!record||profile()!==fromProfile||!Number.isInteger(seconds)||seconds<1||seconds>plan.depth)return
  const v=$('gcMovie')
  if(!v.paused)end=Math.max(0,Math.min(record.info.durationMs,Math.round(v.currentTime*1000)))
  v.pause()
  if(end<34){update();return}
  // Ownership of the validated file moves only after the editor accepts
  // the cut. Unsaved changes elsewhere stay in place if the hand-off fails.
  const entry=record
  busy=true
  try{
   Timeline149.takeCut(entry,Math.max(0,end-seconds*1000),end)
   record=null;end=0
  }catch(e){note(e.message,true);$('gcNote')?.scrollIntoView({block:'nearest'})}
  finally{busy=false}
 }
 function mount(){
  const next=$('gc153')
  if(next===root)return
  if(root){
   const old=root.querySelector('video')
   old.ontimeupdate=old.onplay=old.onended=old.onseeked=old.onerror=old.onloadedmetadata=null
   old.pause();old.removeAttribute('src');old.load()
  }
  root=next;seq++;busy=false
  if(!root)return
  for(const [btn,id] of [['gcStartSetup','gcSetupTitle'],['gcBack','gcCuts']])$(btn).onclick=()=>{const el=$(id);el.focus({preventScroll:true});el.scrollIntoView({block:'start',behavior:'instant'})}
  $('gcToEdit').onclick=()=>select53(6)
  $('gcDeck').onclick=e=>{const b=e.target.closest('button[data-last]');if(b&&!b.disabled)cut(Number(b.dataset.last))}
  $('gcCustom').oninput=read
  $('gcUse').onclick=()=>{if($('gcCustom').reportValidity())cut(Number($('gcCustom').value))}
  $('gcPick').onclick=()=>{
   if(!$('gcHas').value){note('Choose whether the file contains audio.',true);$('gcHas').focus();return}
   if(!$('gcOwn').checked){note('Confirm you can use this recording first.',true);$('gcOwn').focus();return}
   $('gcFile').click()
  }
  $('gcFile').onchange=e=>{const input=e.target,file=input.files[0];input.value='';opened(file)}
  $('gcClear').onclick=()=>{release();$('gcOwn').checked=false;$('gcHas').value='';note('Recording released. Your original file is unchanged.');show()}
  $('gcEnd').oninput=e=>move(Number(e.target.value))
  $('gcTail').onclick=()=>{if(record)move(record.info.durationMs)}
  $('gcSetup').onchange=read
  $('gcSetup').onsubmit=e=>{
   e.preventDefault()
   if(!$('gcCustom').reportValidity())return
   if(profile()!==fromProfile){feedback('Reopen Capture in the active profile to save.');return}
   read()
   try{localStorage.setItem(slot,JSON.stringify({version:1,plan}));persisted=true;dirty=false;feedback()}
   catch{feedback('Storage unavailable. Your plan is still open in this tab.')}
  }
  $('gcReset').onclick=()=>{
   plan={...initial};dirty=true
   const el=root
   for(const k of ['game','camera','mic','audio','team','quality','depth','span','key','custom']){
    const field=el.querySelector('#gc'+k[0].toUpperCase()+k.slice(1))
    if(k==='span')field.innerHTML=buttons('gcSpan',spanOptions(120),30)
    if(k==='custom')field.max=120
    if(field.type==='checkbox')field.checked=plan[k]
    else field.value=plan[k]
   }
   update();meter();feedback('Defaults restored here. Save plan to keep them.')
  }
  meter();feedback();show()
 }
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.repeat||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||!e.shiftKey||!root?.isConnected||document.hidden||
     document.querySelector('dialog[open]')||!record||plan.key==='none'||e.code!==plan.key||e.target.closest?.('textarea,select,input,[contenteditable],video'))return
  e.preventDefault();cut(plan.span)
 })
 window.addEventListener('gxpage',mount)
 window.addEventListener('pagehide',()=>{if(root)$('gcMovie')?.pause()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&root)$('gcMovie')?.pause()})
 return Object.freeze({page})
})()

