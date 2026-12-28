/* Device speech only. Identity is a voiceURI, never an account or service token. */
'use strict'
const voice140=(()=>{
 function providers(list,play){
   const device=Object.freeze({id:'device',available:()=>!!window.speechSynthesis&&!!list().length,list,play(u){
    if(!u.voice?.localService)throw Error('Choose an installed voice')
    return play(u)
   }})
   return Object.freeze({device,licensed:Object.freeze({id:'licensed',available:()=>false,list:()=>[],reason:'No licensed voice service is connected.',play(){throw Error('Voice service offline')}})})
 }
 const one=n=>(voiceSettings.overrides||[])[n]
 const meter=(x,min,max)=>Number.isFinite(x)&&x>=min&&x<=max
 const clean=o=>typeof o?.name==='string'&&name31(o.name)===o.name
 const level=id=>$(id).value!==''&&$(id).validity.valid?Number(v(id)):undefined
 function filter(s,text,chat){
  if(chat&&s.prefix){
   if(!text.toLowerCase().startsWith(s.prefix.toLowerCase()))return {why:'missing speech prefix'}
   text=text.slice(s.prefix.length).trim()
  }
  text=String(text).normalize('NFKC').replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g,'').trim()
  if(!text)return {why:'no text'}
  if(text.length>s.limit)return {why:'message too long'}
  if(/(?:https?|ftp|file|javascript|data):|\b[\w.-]+\.(?:com|org|net|gg|io|co|me|uk|app)\b|www\.|[<>]|(.)\1{7,}/i.test(text)||s.deny.split(',').map(t=>t.trim().toLowerCase()).some(w=>w&&text.toLowerCase().includes(w)))return {why:'message filtered'}
  return {text}
 }
 function tune(u,s,user,voice){
  const row=s.overrides?.find(o=>o.name===name31(user))
  if(!row||row.voice!==voice.voiceURI)return
  if(meter(row.gain140,0,100))u.volume=row.gain140/100
  if(meter(row.rate140,.5,2))u.rate=row.rate140
 }
 function mixer(){
  return `<div class="personal140"><label>Volume (%)<input type="number" placeholder="Inherit" id="gain140" min="0" max="100" step="1"></label><label>Speed (×)<input type="number" placeholder="Inherit" id="rate140" min="0.5" max="2" step="0.1"></label></div><small>Leave either field empty to use the voice mix. Personal levels apply only to this viewer’s chosen voice.</small>`
 }
 function list(){
  if(!$('assigned31'))return
  const entries=voiceSettings.overrides||[]
  const voices=localVoices()
  $('assigned31').innerHTML=entries.map((o,i)=>{
   const hit=voices.find(a=>a.voiceURI===o.voice)
   return `<article class="seat140"><b>@${esc(o.name)}</b><small>${esc(hit?.name||'Voice unavailable · default fallback')} · ${meter(o.gain140,0,100)?o.gain140+'%':'mix volume'} · ${meter(o.rate140,.5,2)?o.rate140+'×':'mix speed'}</small><div class="row"><button type="button" onclick="voice140.preview(${i})">Test</button><button type="button" onclick="editVoice31(${i})">Edit</button><button type="button" onclick="drop31(${i})">Remove</button></div></article>`
  }).join('')||'<small>No individual voices yet.</small>'
  summary()
 }
 function edit(i){
  const o=one(i)
  $('handle31').dataset.old=o?.name||''
  $('handle31').value=o?'@'+o.name:''
  $('gain140').value=o?.gain140??'';$('rate140').value=o?.rate140??''
  if(o)$('alt31').value=o.voice
  $('setMix140').textContent=o?'Update assignment':'Save assignment'
  $('handle31').focus()
 }
 function remove(i){
  const o=one(i)
  if(!o||!confirm('Remove the voice assignment for @'+o.name+'?'))return
  const before=voiceSettings.overrides
  voiceSettings.overrides=before.filter((x,n)=>n!==i)
  if(!storeActions()){voiceSettings.overrides=before;return toast('Could not remove this assignment.')}
  list()
  if($('handle31').dataset.old===o.name)edit(-1)
  toast('Viewer assignment removed')
 }
 function row(){
  const entry={name:name31(v('handle31')),voice:v('alt31')}
  if($('gain140').value!=='')entry.gain140=+v('gain140')
  if($('rate140').value!=='')entry.rate140=+v('rate140')
  return entry
 }
 function assign(){
  const entry=row(),prior=$('handle31').dataset.old,old=voiceSettings.overrides||[]
  if(!entry.name)return toast('Use a short @handle, without spaces.')
  if(!localVoices().some(x=>x.voiceURI===entry.voice))return toast('No matching device voice.')
  if(old.some(o=>name31(o.name)===entry.name&&o.name!==prior))return toast('Already assigned. Choose Edit on that viewer.')
  if(!prior&&old.length>=100)return toast('100 individual voices maximum')
  if(!prior)voiceSettings.overrides=old.concat(entry)
  else voiceSettings.overrides=old.map(o=>{
    if(o.name!==prior)return o
    const {gain140,rate140,...base}=o
    return {...base,...entry}
  })
  if(!storeActions()){voiceSettings.overrides=old;return toast('Assignment could not be saved.')}
  toast('Voice saved for @'+entry.name)
  list();edit(-1)
 }
 function preview(i){
  const personal=i!==-1
  if(i===-2&&!['gain140','rate140'].every(k=>$(k).reportValidity()))return
  const o=i===-2?row():one(i)
  const s={...voiceSettings,voice:i===-1?v('systemVoice'):voiceSettings.voice,overrides:personal?[{...o,name:'preview'}]:[],studio52:{},role:'Everyone',volume:+v('volume'),speed:+v('speed')}
  if(personal&&!o?.voice)return toast('Choose a local voice.')
  const out=$('audition31')
  voiceTest('Hello studio', 'Guest',false,m=>{if(out?.isConnected)out.textContent=m;toast(m)},0,'preview',0,s)
 }
 function summary(){
  const out=$('audience140')
  if(!out)return
  const s=voiceSettings,p=s.studio52||{},gate=voiceGates31[s.role]||s.role
  const checks=(p.gates||[]).map(g=>g==='Level'?'fan level '+p.Level+'+':g==='Gifter'?'gifter level '+p.Gifter+'+':g)
  out.textContent=gate+(['Level','Gifter'].includes(s.role)?' '+s.threshold+'+':'')+(checks.length?' · '+(p.mode==='All'?'all of ':'any of ')+checks.join(', '):'')+(s.fanLevel?' · fan level '+s.fanLevel+'+':'')+(s.prefix?' · prefix '+s.prefix:'')+' · '+s.limit+' chars · '+s.wait+'s gap'
 }
 function check(){
  const out=$('voiceResult'),user=name31(v('speakerName'))
  if(!user)return out.textContent='Use a sample handle.'
  const s=voiceSettings,why=gate31(s,[v('speaker'),v('second52')],level('testFan'),level('giftLevel'),true)||filter(s,v('voiceLine'),true).why
  const individual=s.overrides?.some(o=>o.name===user)
  const which=individual?'Viewer assignment':s.studio52?.groups?.some(g=>g.names.includes(user))?'Group voice':s.studio52?.shuffle?'Favourite pool':'Default voice'
  const voice=choice31(localVoices(),s,user)
  out.textContent=why?'Blocked · '+why:'Eligible · '+which+' · '+(voice?.name||'No local voice available')+(state.tts?'':' · TTS off')+'. Silent check only.'
 }
 function stop(){
  if(voiceBusy&&playingFx?.a===2)cancelEffects()
  else if(voiceBusy){voiceRun52++;clearTimeout(voiceTimeout);voiceBusy=false;window.speechSynthesis?.cancel();studio52.history('Stopped · manual');queueMicrotask(runQueue)}
  if($('voiceResult'))$('voiceResult').textContent='Idle · speech stopped'
 }
 function enable(){
  state.tts=!state.tts
  if(!state.tts)stop()
  save();$('switchTTS140').textContent='TTS '+(state.tts?'on':'off')
  $('voiceResult').textContent=state.tts?'Speech enabled.':'Speech disabled. You can still check rules.'
 }
 function to(i,id){
  const bay=$('bay140');if(!bay)return
  bay.dataset.pane=String(i)
  const n=$('voicer60').querySelectorAll('button')
  n.forEach((el,k)=>el.setAttribute('aria-pressed',i===k))
  if(id)shell60.disclose(id)
 }
 function mount(s){
  if(s!=='tts'||!$('bay140'))return
  const station=$('voiceResult').closest('section')
  station.id='station140'
  station.querySelector('h2').insertAdjacentHTML('afterend','<div id="audience140"></div>')
  const history=$('log52').closest('details'),assign=$('handle31').closest('form'),col=assign.parentElement
  const stage=document.createElement('div');stage.id='testDock140'
  stage.append(station,history)
  const voice=$('bay140').firstElementChild
  col.id='viewerPane140';voice.id='rulePane140'
  $('bay140').append(stage)
  const pair=document.createElement('div');pair.className='voicePair140'
  station.querySelector('p').insertAdjacentElement('afterend',pair)
  for(const id of ['speakerName','speaker','second52','giftLevel','testFan']){
    const el=$(id),label=el.closest('label')||el.labels?.[0]
    const box=document.createElement('div')
    if(label){box.append(label);if(!label.contains(el))box.append(el)}else box.append(el)
    pair.append(box)
  }
  $('giftLevel').placeholder='Unknown';$('testFan').placeholder='Unknown'
  $('handle31').closest('form').insertAdjacentHTML('beforeend','<small id="viewerHelp140">Test auditions the saved voice. Check rules in Testing station to see whether a message qualifies.</small>')
  summary();to(0)
 }
 return {list,edit,remove,assign,preview,mount,providers,tune,enable,filter,level,summary,check,stop,to,mixer}
})()
