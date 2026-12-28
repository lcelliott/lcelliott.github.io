/* Display-only pairing for Creator Studio. An ordinary top-level tab cannot open a
   provider channel. Only the exact, signed-in parent can offer a private MessagePort.
   Never use an event bus, same-origin local source, query secret or browser credential. */
const ownerData93=(()=>{
 'use strict'
 const hq='https://goatix-founders.dualcorgi4.chatgpt.site'
 const embedded=parent!==window&&new URLSearchParams(location.search).get('founder')==='1'
 // Let embedded wizards handle submit events locally. Block native form navigation.
 if(embedded){
  const rule=document.createElement('meta')
  rule.httpEquiv='Content-Security-Policy';rule.content="form-action 'none'"
  document.head.appendChild(rule)
 }
 const channelTag='goatix-private-studio-1',store='goatix-starred-gifts-1'
 const get=id=>document.getElementById(id)
 let port=null,country=null,stale=false,show='local',source='offline',data=null
 let selected='topStreak',previous=0,closing,checkEpoch=-1,currentFrame='',targetRows=[],currentStyle=null
 const imageStore=new Map(),seenPhotos=new WeakSet()
 let likes=new Set(),stored=true
 const validId=s=>typeof s==='string'&&/^[1-9][0-9]{0,18}$/.test(s)
 const number=x=>Number.isSafeInteger(x)&&x>=0&&x<=1000000000000
 const plain=(x,n=64)=>typeof x==='string'&&x.trim().length>0&&Array.from(x).length<=n&&!/[<>\\\x00-\x1f]/.test(x)&&!/(https?:\/\/|data:|javascript:)/i.test(x)
 const gift=x=>validId(x?.id)&&plain(x?.name)&&number(x.coins)&&x.coins<=999999&&[null,true,false].includes(x.combo)
 const guest=x=>x&&plain(x.alias,32)&&number(x.slot)&&x.slot<=4000
 const group=x=>Array.isArray(x)&&x.length<=8&&x.every(a=>guest(a)&&number(a.points))
 const leader=x=>x===null||guest(x)&&gift(x.gift)&&number(x.count)&&x.count>=1&&x.count<=9999&&number(x.points)
 const okay=x=>x&&['likes','chat','shares','follows','confirmed','gifts','seq','giftCoins','giftsUnpriced','streak'].every(k=>number(x[k]))&&(x.viewers===null||number(x.viewers))&&
 ['supporters','likers','streakers','comments'].every(k=>group(x[k]))&&leader(x.top)&&leader(x.combo)&&
 (x.last===null||guest(x.last)&&number(x.last.seq)&&number(x.last.amount)&&['Gift','Like','Chat','Join','Share','Follow','Subscriber'].includes(x.last.kind)&&(!x.last.gift||gift(x.last.gift)))
 const approved=raw=>{
  if(!raw||raw.length>480)return ''
  try{
   const u=new URL(raw)
   return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&!u.search&&!u.hash&&/^p\d{1,3}(?:-[a-z0-9-]+)?\.(?:tiktokcdn(?:-us)?\.com|tiktokcdn-eu\.com)$/.test(u.hostname)&&
   /^\/(?:img\/|t[op]s-|obj\/)/.test(u.pathname)&&/webcast|gift/i.test(u.pathname)&&/\.(png|webp|jpe?g)$/i.test(u.pathname)?u.href:''
  }catch{return ''}
 }
 const library=()=>!!country&&show==='region'
 const entries=base=>library()?country.rows:base
 const byID=id=>country&&library()&&!isStale()?country.map.get(String(id)):undefined
 function bookStart(){
  show=port&&country?'region':'local'
  try{const raw=JSON.parse(localStorage.getItem(store)||'[]')
   if(!Array.isArray(raw)||raw.length>2000||raw.some(x=>!validId(x)))throw Error()
   likes=new Set(raw);stored=true
  }catch{stored=false}
 }
 function toggle(id){
  if(!validId(id))return
  if(likes.has(id))likes.delete(id)
  else if(likes.size<2000)likes.add(id)
  else {get('bookNote').textContent='Choose up to 2,000 favourite IDs.';return}
  if(stored)try{localStorage.setItem(store,JSON.stringify([...likes]))}catch{stored=false}
  const top=get('giftLibrary').scrollTop
  giftBook.find();get('giftLibrary').scrollTop=top
  const same=get('gxFav'+id)||get('bookQ')
  same?.focus({preventScroll:true})
  get('bookNote').textContent=(likes.has(id)?'Added to favourites.':'Removed from favourites.')+(stored?'':' Browser storage unavailable. This change lasts until reload.')
 }
 function setup(){
  const host='Open Founders HQ → Studio link for a private regional sync.'
  return '<details class="info93"><summary>Regional gifts &amp; private stream check</summary><p>Owner access only. Use Founders HQ in a full browser. The editor and copied links stay separate from private events.</p><div class="entry93"><a href="'+hq+'/euler" target="_blank" rel="noopener noreferrer" aria-label="'+host+'">Open Founders HQ ↗</a><button type="button" onclick="ownerData93.copy()">Copy setup URL</button></div></details>'
 }
 async function copy(){
  try{await navigator.clipboard.writeText(hq+'/euler');toast('Private setup address copied. Open in your browser.')}
  catch{prompt('Copy this address for your browser',hq+'/euler')}
 }
 function bookBar(){
  return '<div class="book93"><label>List<select id="source93" onchange="ownerData93.market(this.value)">'+(country?'<option value="region" '+(library()?'selected':'')+'>Euler · '+country.region+'</option>':'')+'<option value="local" '+(!library()?'selected':'')+'>Local catalogue</option></select></label>'+
  '<label>Gift type<select id="combo93" onchange="giftBook.find()"><option value="all">All gifts</option><option value="yes">Combo supported</option><option value="no">Single</option><option value="unknown">Not specified</option></select></label>'+
  '<label class="star93"><input id="onlyStar93" type="checkbox" onchange="giftBook.find()">Favourites</label></div><p id="scope93"></p>'+(port?'':setup())
 }
 function details(){
  const notice=get('scope93')
  if(!notice)return
  const isOld=country&&(stale||Date.now()-country.asOf>900000)
  notice.textContent=library()?'Euler · '+country.region+' · '+country.rows.length+' distinct gifts · '+new Date(country.asOf).toLocaleString('en-GB')+(isOld?' · Stale. Refresh in Founders HQ.':' · Regional snapshot. No gift videos.'):'Local observations and imports. Prices may change. Media stays on this device.'
  const archive=get('localGiftArchive93')
  if(archive)archive.hidden=library()
  if(get('localIcons93'))get('localIcons93').hidden=library()
 }
 function market(s){
  show=country&&s==='region'?'region':'local'
  const regions=get('bookRegion')
  regions.replaceChildren(...['All',...new Set(giftBook.items().map(x=>x.region))].map(key=>new Option(key,key)))
  details();giftBook.find()
 }
 function matches(row){
  return (!get('onlyStar93')?.checked||likes.has(row.id))&&
   ({all:true,yes:row.combo===true,no:row.combo===false,unknown:row.combo==null}[get('combo93')?.value||'all'])
 }
 function card(x,index,button){
  const fav=likes.has(x.id)
  const src=prizeFiles.has(x.id)?'':giftIcons.get(x.id)?.url||approved(x.icon)
  const art='<span class="bookIcon93" aria-hidden="true">'+esc(Array.from(x.name)[0])+(src?'<img class="catalogueIcon93" width="44" height="44" alt="" loading="lazy" referrerpolicy="no-referrer" '+(src.startsWith('https:')?'crossorigin="anonymous" ':'')+'src="'+esc(src)+'" onerror="this.remove()">':'')+'</span>'
  const info=library()?(x.combo==null?'Combo unknown':x.combo?'Combo':'Single'):'Animation '+x.animation
  return '<article class="giftRow93">'+art+'<div><b>'+esc(x.name)+'</b><small>#'+esc(x.id)+' · '+x.coins.toLocaleString('en-GB')+(x.coins===1?' coin · ':' coins · ')+esc(x.region)+' · '+esc(info)+(prizeFiles.has(x.id)?' · Local file':'')+'</small>'+
  (library()?'':'<small>'+esc(x.source)+' · '+esc(x.date)+'</small>')+'</div>'+
  '<button id="gxFav'+x.id+'" type="button" class="fav93" aria-label="Favourite '+esc(x.name)+' '+x.id+'" aria-pressed="'+fav+'" onclick="ownerData93.toggle(this.dataset.gift)" data-gift="'+x.id+'">'+(fav?'★':'☆')+'</button>'+
  '<button type="button" onclick="giftBook.use('+index+')">'+button+'</button></article>'
 }
 const isStale=()=>library()&&(stale||Date.now()-country.asOf>900000)
 function receiveLibrary(payload){
  const x=payload.country
  if(x&&!(/^[A-Z]{2}$/.test(x.region)&&Number.isSafeInteger(x.asOf)&&x.asOf>0&&x.asOf<=Date.now()+300000&&Array.isArray(x.gifts)&&x.gifts.length>0&&x.gifts.length<=10000))return
  const rows=new Map()
  if(x)for(const row of x.gifts){
   if(!gift(row)||rows.has(row.id))return
   rows.set(row.id,{id:row.id,name:row.name,coins:row.coins,region:x.region,combo:row.combo,source:'Euler',animation:'unknown',date:new Date(x.asOf).toISOString().slice(0,10),icon:approved(row.icon)})
  }
  country=x?{asOf:x.asOf,region:x.region,rows:Array.from(rows.values()),map:rows}:null
  stale=payload.stale===true
  const bill=get('giftLibrary')
  if(bill?.open){
   // Do not replace a private file import or a draft while a library is on screen.
   get('bookNote').textContent='The region data changed. Close and reopen the library to use the new list.'
   get('bookRows')?.replaceChildren()
   giftBook.invalidate()
   details()
  }
  if(get('openList93'))get('openList93').textContent=country?country.rows.length+' '+country.region+' gifts'+(stale?' · stale':''):'Gift library'
 }

 // A full, sanitized, session-authorized creator snapshot is a different input
 // from a regional catalogue and from a LIVE gift. Only consume it on the
 // private port. This monitor never sends a snapshot to an overlay or storage.
 const album93=(()=>{
  const absent='Viewer permission required. A regional gift list or a room check cannot tell us which gifts this creator is missing.'
  const outdated='Creator gallery out of date. Waiting for a fresh, complete snapshot.'
  const ttl=15*60*1000,observed=new Map()
  let book=null,reason=absent,timer=0,next=0,once='',hold=0
  const cancel=()=>{clearTimeout(timer);timer=0}
  function forget(note=absent){
   cancel();book=null;reason=note;once='';next=hold=0;observed.clear()
  }
  function current(){
   const now=Date.now()
   if(book&&(book.from>now||now>=book.until||now-book.asOf>=ttl))forget(outdated)
   return book
  }
  function receive(m){
   // Internal message contract only. No raw vendor bodies, cookie or remote
   // icon URL is accepted. Epoch times are UTC milliseconds, end exclusive.
   if(m.state!=='verified'||m.scope!=='creator-gallery'||m.authorized!==true||
      typeof m.creator!=='string'||m.creator.toLowerCase()!=='lcelliott'){
    return forget(m.state==='stale'?outdated:m.state==='quota'?'Refresh unavailable. Gallery quota reached.':absent)
   }
   const now=Date.now(),{from,until,asOf,rows}=m
   if(![from,until,asOf].every(Number.isSafeInteger)||asOf>now+5000)return forget(outdated)
   if(current()&&asOf<=book.asOf)return
   if(!(from<=asOf&&asOf<until&&from<=now&&now<until)||now-asOf>=ttl||
      m.full!==true||!Array.isArray(rows)||rows.length>2000)return forget(outdated)
   const list=new Map()
   for(const r of rows){
    if(!validId(r?.id)||!plain(r.name,64)||typeof r.received!=='boolean')return forget(outdated)
    const quantified=r.progress!=null||r.target!=null
    if(quantified&&(!number(r.progress)||!number(r.target)||!r.target||r.received!==(r.progress>=r.target)))return forget(outdated)
    const row={id:r.id,name:r.name.trim(),done:r.received,progress:quantified?r.progress:null,target:quantified?r.target:null}
    const first=list.get(r.id)
    if(first&&JSON.stringify(first)!==JSON.stringify(row))return forget(outdated)
    list.set(r.id,row)
   }
   const key='lcelliott/'+from+'/'+until,prior=book?.key===key?book:null
   if(prior){
    // A 'full' refresh in the same period must include all of the earlier IDs.
    for(const id of prior.list.keys())if(!list.has(id))return forget(outdated)
   }else{observed.clear();once='';hold=next=0}
   let first=prior?.first||'',found=''
   for(const row of list.values()){
    const was=prior?.list.get(row.id)
    if(row.done&&was?.done===false&&observed.has(row.id)&&observed.get(row.id)<=asOf&&!found)found=row.id
    if(row.done)observed.delete(row.id)
   }
   if(found){first=once=found;hold=now;next=0}
   else if(!list.get(first)?.done){once='';hold=0}
   book={key,from,until,asOf,list,first,rows:Array.from(list.values())}
   reason=list.size?'':'There are no gifts in this creator gallery for this period.'
  }
  function observe(event){
   // An event can suggest that a receipt needs reconciling. It cannot
   // light an icon, change a score or move a creator into the next period.
   const id=event?.gift?.id
   if(event?.kind==='Gift'&&current()?.list.get(id)?.done===false&&!observed.has(id))observed.set(id,Date.now())
  }
  const time=t=>new Date(t).toISOString().slice(0,16).replace('T',' ')+' UTC'
  function render(out,advance=false){
   cancel()
   const ui=get('stepGallery93')
   ui.hidden=true
   if(!get('panel93')?.open||!current()?.rows.length)return empty(out,reason)
   const t=widgetTypes.find(t=>t.id==='giftGallery')
   if(!t||!typesReady)return empty(out,'Waiting for the Studio renderer.')
   const c=currentStyle?.type===t.id?structuredClone(currentStyle):browseWidget29(t)
   c.privateCheck93=true;c.vertical=true;c.size=88;c.position='Centre';c.person=''
   const fx=mx.props(c),f=atlas60.pref(c),now=Date.now()
   const run=!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&fx.intensity!=='Off'&&c.motion!=='None'&&fx.idle==='On'
   const {rows,asOf,until,list}=book,missing=rows.filter(x=>!x.done)
   if(advance)hold=0
   const earned=hold>0&&list.get(book.first)?.done&&now<hold+Math.max(f.hold*1000,740)
   const cycle=f.cycle==='All gifts'||!missing.length?rows:missing
   const at=cycle.findIndex(r=>r.id===book.first)
   if(!earned){
    const i=at<0?0:(at+Number(advance||run&&next>0&&now>=next))%cycle.length
    if(next<=now||at!==i||advance)next=now+f.seconds*1000
    book.first=cycle[i].id
   }
   const moment=earned&&once===book.first,idx=rows.findIndex(r=>r.id===book.first)
   const photo=!!giftIcons.get(book.first)?.data60
   const key='album/'+[book.key,book.asOf,book.first,photo,!!earned].join('/')
   if(key!==currentFrame){
    const d=widgetModel(c)
    d.person='';d.n=moment?1:0
    d.album={verified:true,rows,first:idx,unlock:moment?book.first:'',at:hold}
    out.innerHTML=widgetArt(c,d,'monitor93',false,true)
    out.hidden=false;currentFrame=key;targetRows=[];once=''
   }
   const rec=list.get(book.first)
   get('explain93').textContent=missing.length+' missing of '+rows.length+' · '+rec.name+
       (rec.target==null?'':' '+rec.progress+' / '+rec.target)+' · Updated '+time(asOf)+' · Ends '+time(until)+
       (observed.size?' · Awaiting gallery confirmation.':'')
   ui.hidden=cycle.length<2&&!earned
   const limit=Math.min(until,asOf+ttl)
   const due=earned?hold+Math.max(f.hold*1000,740):run&&cycle.length>1?next:limit
   timer=setTimeout(()=>{if(selected==='giftGallery'&&port)refresh()},Math.max(80,Math.min(limit,due)-now+20))
  }
  return {receive,observe,render,forget,cancel,end(){observed.clear()}}
 })()

 // An authenticated parent can provide bounded display data. A locally
 // remembered username never opens a connection or grants any permissions.
 const scope147=(()=>{
   const profile=()=>Math.max(0,Math.min(2,lab54.profile()|0))
   const pref=()=> 'goatix-local-handle-147-'+profile()
   const name=x=>typeof x==='string'&&x.length<49&&/^@?(?!\.)(?!.*\.\.)[\w.]{2,24}$/i.test(x.trim())&&!x.trim().endsWith('.')?x.trim().replace(/^@/,'').toLowerCase():''
   const stored=()=>{try{return name(localStorage.getItem(pref()))}catch{return ''}}
   const clock=x=>new Date(x).toISOString().slice(11,19)+' UTC'
   const labels={connecting:'Checking creator',connected:'Connected · read only',reconnecting:'Reconnecting',waiting:'Waiting for LIVE',offline:'Offline',ended:'Stream ended',error:'Connection error',expired:'Approval expired',unavailable:'Cannot verify this room',quota:'Quota reached',denied:'Permission required',mismatch:'Creator changed',budget:'Session limit reached',disconnected:'Disconnected'}
   let phase='disconnected',snap=null,fresh='unavailable',active=false,cycle=0,latest=0,rev=0,stamp=0,sequence=0,expiry,pulse
   const reading=()=>phase==='connected'&&active&&fresh==='fresh'&&snap&&Date.now()>=snap.checked-8000&&Date.now()-snap.checked<150000?snap:null
   function status(){
    const live=reading()
    const status=phase==='disconnected'&&port?'Paired · idle':labels[phase]
    const note=live?'Euler profile · checked '+clock(live.checked):fresh==='stale'?'Previous reading expired':active?'Waiting for a verified profile':'Requires an approved account session'
    for(const node of document.querySelectorAll('[data-account147]')){
     node.dataset.phase=phase
     const set=(q,x)=>{const el=node.querySelector(q);if(el&&el.textContent!==x)el.textContent=x}
     set('.status147',status);set('.value147',live?live.value.toLocaleString('en-GB'):'—');set('.checked147',note)
     const b=node.querySelector('.stop147');if(b)b.hidden=!active
    }
   }
   const profileBox=()=>'<div class="profile147"><span>Account followers</span><b class="value147">—</b><small class="checked147">No verified reading</small></div>'
   const actions=()=>port?'<button type="button" onclick="ownerData93.connection147(\'watch-settings\')">Owner setup ↑</button><button type="button" class="stop147" onclick="ownerData93.connection147(\'watch-stop\')" hidden>Disconnect</button>':'<button type="button" onclick="ownerData93.copy()">Copy setup address</button>'
   function dashboard(settings=false){
    const n=stored(),handle=n?'@'+n:''
    const tracked=port?'Paired monitor':handle||'Save a creator handle'
    return `<details class="connect147" data-account147 data-phase="disconnected" ${settings?'open':''}>
      <summary><span class="pulse147" aria-hidden="true"></span><span class="title147">TikTok LIVE<small class="who147">${tracked}</small></span><span class="status147">Disconnected</span></summary>
      <div class="desk147">
       <div>${port?'':`<form onsubmit="event.preventDefault();ownerData93.handle147(this)" class="save147">
        <label>TikTok username<input type="text" name="creatorHandle" value="${handle}" placeholder="@username" aria-label="TikTok username" maxlength="25" autocomplete="off" spellcheck="false" autocapitalize="none"></label>
        <button type="submit">Save handle</button><button type="button" class="clear147" ${n?'':'hidden'} onclick="ownerData93.handle147(this.form,true)">Clear</button>
       </form><small class="notice147" role="status">Saved only for this practice profile in this browser. Saving does not sign you in to TikTok.</small>`}
       <p>${port?'Approved owners can start a read-only check in the parent window. Your practice session stays separate.':'Public Studio runs locally. Live events and auto-connect need a paired, approved owner session.'}</p>
       <div class="row">${port?'':`<a href="${hq}/euler" target="_blank" rel="noreferrer noopener">Private owner setup ↗</a>`}${actions()}</div></div>
       <div>${profileBox()}<small>Session follows are separate. Totals can go down. Unfollows appear on a later profile check.</small></div>
      </div>
     </details>`
   }
   function choose(form,clear=false){
    const input=form.elements.creatorHandle,handle=clear?'':name(input.value)
    const root=form.closest('[data-account147]'),note=root.querySelector('.notice147')
    if(!clear&&!handle){input.setAttribute('aria-invalid','true');input.focus();note.textContent='Use 2–24 letters, numbers, underscores or full stops. Add one optional @.';return}
    input.removeAttribute('aria-invalid')
    try{if(handle)localStorage.setItem(pref(),handle);else localStorage.removeItem(pref())}catch{note.textContent='Browser storage unavailable. Nothing changed.';return}
    form.querySelector('.clear147').hidden=!handle
    input.value=handle?'@'+handle:''
    root.querySelector('.who147').textContent=handle?'@'+handle:'Save a creator handle'
    note.textContent=handle?'Saved locally. An approved owner must pair before connecting.':'Local handle cleared. No change to a signed-in account.'
   }
   function reset(clearEpoch=false){
    clearTimeout(expiry);clearTimeout(pulse)
    phase='disconnected';snap=null;fresh='unavailable';active=false;cycle=rev=stamp=sequence=0
    if(clearEpoch)latest=0
    status()
   }
   function clearWatch(){reset();clear()}
   function accept(m){
    if(!m||!Object.hasOwn(labels,m.phase)||typeof m.active!=='boolean')return clearWatch()
    if(m.phase!=='connected'){
     reset();clear();active=m.active;phase=m.phase;status()
     if(active&&['waiting','reconnecting','connecting'].includes(phase)){
      const wait=Number.isSafeInteger(m.next)&&m.next>Date.now()?Math.min(620000,m.next-Date.now()):0
      pulse=setTimeout(clearWatch,wait+46000)
     }
     return
    }
    if(!active||!m.active||!Number.isSafeInteger(m.cycle)||m.cycle<=0||m.cycle<Date.now()-1800000||m.cycle>Date.now()+8000||m.cycle<latest||!cycle&&m.cycle===latest)return
    if(!cycle){cycle=latest=m.cycle;rev=stamp=sequence=0}
    if(m.cycle!==cycle)return
    clearTimeout(closing);clearTimeout(expiry);clearTimeout(pulse)
    pulse=setTimeout(clearWatch,18000)
    const a=m.account
    phase=m.phase
    if(a&&m.freshness==='fresh'){
     if(!number(a.value)||!Number.isSafeInteger(a.revision)||a.revision<=0||!Number.isSafeInteger(a.checked)||a.checked<cycle-1000||a.checked>Date.now()+8000)return clearWatch()
     if(a.revision<rev||a.checked<stamp){if(!reading())clearWatch();else expiry=setTimeout(()=>{snap=null;fresh='stale';status();refresh(true)},Math.max(0,stamp+150000-Date.now()));return}
     if(a.revision===rev&&(a.checked!==stamp||snap&&snap.value!==a.value))return clearWatch()
     rev=a.revision;stamp=a.checked
     snap=Date.now()-stamp<150000?{value:a.value,checked:stamp,revision:rev}:null
     fresh=snap?'fresh':'stale'
     if(snap)expiry=setTimeout(()=>{snap=null;fresh='stale';status();refresh(true)},Math.max(0,stamp+150000-Date.now()))
    }else{snap=null;fresh=['pending','stale'].includes(m.freshness)?m.freshness:'unavailable'}
    if(m.counts&&(!okay(m.counts)||m.counts.reachedLimit||m.counts.seq<sequence))return clearWatch()
    data=m.counts||null;sequence=data?.seq||sequence
    source=data?.confirmed?'room':'waiting'
    if(source==='room')album93.observe(data.last)
    status();refresh()
   }
   function picture(out,cfg){
    const s=reading()
    if(!s)return empty(out,fresh==='stale'?'Reading expired. Display cleared.':'No verified profile count. Practice events cannot change this total.')
    const signature='account/'+s.value+'/'+cfg.type
    get('explain93').textContent='Account total · '+s.value.toLocaleString('en-GB')+' · Euler profile checked '+clock(s.checked)
    if(currentFrame===signature&&!out.hidden)return
    const old=out.dataset.cycle===String(cycle)?Number(out.dataset.now):NaN
    const c=structuredClone(cfg)
    c.privateCheck93=true;c.vertical=true;c.position='Centre';c.size=88;c.value=s.value;c.person=''
    const d=widgetModel(c)
    Object.assign(d,{value:s.value,previous:Number.isSafeInteger(old)?old:s.value,n:Number.isSafeInteger(old)&&old!==s.value?1:0,hidden:false,person:'',sample:false})
    out.innerHTML=widgetArt(c,d,'profile147',false,true);targetRows=[]
    const vb=out.querySelector('svg[data-graphic]')?.viewBox?.baseVal
    if(vb?.height&&vb.width)out.firstElementChild.style.maxWidth=(238*vb.width/vb.height)+'px'
    out.dataset.cycle=String(cycle);out.dataset.now=String(s.value);out.hidden=false;currentFrame=signature
   }
   return {dashboard,choose,status,accept,reset,picture,active:()=>active,actions,profileBox}
 })()
 const specs={
  currentFollowers:['Current Followers','account'],follow:['Follow goal · account','account'],
  giftGallery:['Creator gift gallery','gallery'],
  topStreak:['Top Streak','combo'],topGift:['Top Gift','top'],ranks:['Top gifters · coins','supporters'],streaks:['Top streakers','streakers','ranks'],
  likesBoard:['Top likes','likers'],talkers:['Top comments','comments','ranks'],giftAlert:['Gift alert','last'],
  watch:['Watching now','viewers'],count:['New follows','follows'],likeCount:['Likes received','likes'],giftCount:['Completed gifts','gifts'],
  commentCount:['Comments','chat'],shareCount:['Shares','shares'],stats:['Room stats','viewers'],
  league:['League tracker',''],place:['Official rank',''],battle:['Battle score','']
 }
 function empty(el,note){currentFrame='';targetRows=[];delete el.dataset.cycle;delete el.dataset.now;el.replaceChildren();get('explain93').textContent=note;el.hidden=true}
 function updateFaces(){
  get('picture93')?.querySelectorAll('[data-face71]').forEach(el=>{
   if(seenPhotos.has(el))return
   const row=targetRows[Number(el.dataset.face71)],blob=row&&imageStore.get(row.slot)
   if(blob){seenPhotos.add(el);void broadcast71.placePhoto(el,blob)}
  })
 }
 function photo(item){
  if(!item||!number(item.slot)||item.slot<1||item.slot>4000||imageStore.size>=8||typeof item.bytes!=='string'||item.bytes.length>250000||!['image/webp','image/png','image/jpeg'].includes(item.type))return
  try{
   const blob=new Blob([Uint8Array.from(atob(item.bytes),ch=>ch.charCodeAt(0))],{type:item.type})
   imageStore.set(item.slot,blob);updateFaces()
  }catch{}
 }
 function showPicture(force=false){
  const out=get('picture93');if(!out)return
  if(selected==='giftGallery')return album93.render(out)
  album93.cancel();get('stepGallery93').hidden=true
  const [title,field,alias]=specs[selected],type=alias||selected
  if(field==='account'||currentStyle&&selected===currentStyle.type&&atlas60.account(currentStyle)){
   if(!typesReady)return empty(out,'Loading Studio…')
   const cfg=currentStyle&&currentStyle.type===type?currentStyle:browseWidget29(widgetTypes.find(t=>t.id===type))
   return scope147.picture(out,{...cfg,studio60:{...cfg.studio60,basis147:'Account total'}})
  }
  if(!field)return empty(out,selected==='battle'?'No verified battle score in this check. No sample is shown.':'The official host division, rank, score, fragments and promotion target are unavailable. Regional ranks require Business or Enterprise. No paid lookup is run.')
  if(!['room','sample'].includes(source)||!data?.confirmed)return empty(out,'No room data. Use Try sample events or start a private check in Founders HQ.')
  const item=data[field],t=widgetTypes.find(w=>w.id===type)
  if(!t||!typesReady)return empty(out,'Loading the Studio renderer…')
  const prize=type==='topGift'||type==='topStreak',alert=type==='giftAlert',leaders=t.kind==='rank'
  if(!item&&item!==0||!item&&field!=='viewers'||leaders&&!item.length||alert&&(item.kind!=='Gift'||!item.gift))
   return empty(out,'Waiting for qualifying activity. Live-only layers stay clear until a matching event arrives.')
  if(prize&&item.gift.coins<1)return empty(out,'No verified coin value for this gift.')
  if((type==='ranks'&&selected==='ranks'||type==='topGift')&&data.giftsUnpriced)
   return empty(out,'Some received gifts are missing prices. A coin ranking would be incomplete.')
  const available=!!(prize||alert)&&!!giftIcons.get(item.gift.id)
  const signature=JSON.stringify([selected,item,type==='stats'&&[data.likes,data.follows],available,source])
  if(!force&&signature===currentFrame)return
  const c=currentStyle&&type===currentStyle.type?structuredClone(currentStyle):browseWidget29(t)
  c.privateCheck93=true;c.type=type;c.vertical=true;c.position='Centre';c.size=88;c.person='';c.label=title.replace(' · coins','');c.pFlip=false
  c.studio60={...c.studio60,viewerFace:c.studio60?.viewerFace||'On',selected:'Any gift'}
  if(leaders)c.studio60.rankingBy=selected==='streaks'?'Best streak':selected==='ranks'?'Gift coins':'Gift units'
  if(prize||alert){
   c.giftId=item.gift.id;c.giftName=item.gift.name;c.unitCoins=item.gift.coins
  }
  const input=prize?[{seq:1,sender:item.alias,id:item.gift.id,gift:Array.from(item.gift.name).slice(0,40).join(''),combo:'observed',count:item.count,coins:item.gift.coins,end:true}]:[]
  const current=leaders?item[0].points:prize?item.count:alert?item.amount:item
  c.value=current
  targetRows=leaders?item:prize||alert?[item]:[]
  sources71.withRecords(input,()=>{
   const d=widgetModel(c)
   Object.assign(d,{n:1,value:current,person:prize||alert?item.alias:'',what:alert?'Gift':t.event,stats:[data.viewers,data.likes,data.follows],
    board:leaders?item.map(row=>[row.alias,row.points]):[],order:[],feed:[],leadingGift71:null,hidden:false,history:[],sample:false})
   out.innerHTML=widgetArt(c,d,'monitor93',false,true)
   const graphic=out.querySelector('svg[data-graphic]'),box=graphic?.viewBox?.baseVal
   if(box?.height&&box.width)out.firstElementChild.style.maxWidth=(238*box.width/box.height)+'px'
   out.hidden=false
   // Never run local mapped media or a preset audio action from a provider check.
   for(const video of out.querySelectorAll('video')){video.pause();video.removeAttribute('src');video.remove()}
   updateFaces()
  })
  currentFrame=signature
  let note=source==='sample'?'Sample check only':'Verified events in this check only'
  if(prize||alert)note+=' · '+item.gift.name+' ×'+(item.count??item.amount)+' · '+item.alias+' · '+(available?'verified still icon':'illustrated fallback')
  if(leaders)note+=' · In-room ranking'
  get('explain93').textContent=note
 }
 function refresh(force=false){
  scope147.status()
  const panel=get('panel93')
  if(!panel)return
  const active=source==='sample'||source==='room'
  get('connection93').textContent=source==='sample'?'Rehearsal only':source==='room'?'Events received':source==='waiting'?'Waiting for activity':'Disconnected'
  panel.dataset.link=source
  const stats=active&&data?data:null
  const line=get('readings93')
  const summary=[['Viewers',stats?.viewers],['Follows',stats?.follows],['Likes',stats?.likes],['Chat',stats?.chat],['Gifts',stats?.gifts],['Best combo',stats?.streak?'×'+stats.streak:null]]
  const bits=summary.map(([label,value])=>'<span>'+label+'<b>'+(value==null?'—':value.toLocaleString('en-GB'))+'</b></span>').join('')
  if(line.innerHTML!==bits)line.innerHTML=bits
  if(!active||!data){
   get('match93').textContent='Only a condition check. Nothing is posted or played.'
   previous=0
  }else if(data.last&&data.seq!==previous){
   previous=data.seq
   const x=data.last
   const trial={event:x.kind==='Subscriber'?'Subscribe':x.kind,user:x.alias,amount:x.amount,coins:x.gift?.coins||0,giftId:x.gift?.id||'',gift:x.gift?.name||'',final:true,end:true,viewer:'Unverified',text:''}
   const n=x.kind==='Chat'||(x.kind==='Gift'&&!x.gift)?null:rules.filter(r=>!matchReason(r,trial)).length
   get('match93').textContent=x.kind+' · '+(n===null?'No private content evaluated':n+' matching rule'+(n===1?'':'s'))+' · no actions run'
  }
  if(panel.open||!active)try{showPicture(force)}catch{empty(get('picture93'),'The shape is unavailable for these data. No sample substituted.')}
 }
 function openLibrary(){
  if(!get('widgetSearch')&&!get('widgetCanvas'))go(pages[1],false,2)
  giftBook.open()
 }
 function focus(){
  if(!port||!get('panel93')||!widgetConfig)return
  const c=widgetConfig
  const kind=c.type==='ranks'&&c.studio60?.rankingBy==='Best streak'?'streaks':c.type
  if(c.type==='follow'&&!atlas60.account(c))return
  if(!Object.hasOwn(specs,kind))return
  currentFrame="";currentStyle=structuredClone(c);selected=kind
  get('type93').value=selected;get('panel93').open=true
  refresh(true);get('panel93').scrollIntoView({block:'start'});get('type93').focus({preventScroll:true})
 }
 function button(c){
  return port&&(c.type!=='follow'||atlas60.account(c))&&Object.hasOwn(specs,c.type)?'<button type="button" id="inspect93" onclick="ownerData93.focus()" >'+(atlas60.account(c)?'Check account total':c.type==='giftGallery'?'Check creator gallery':'Check room data')+'</button>':''
 }
 function clear(state='offline'){
  clearTimeout(closing);imageStore.clear();source=state;previous=0;data=null;currentFrame='';targetRows=[]
  refresh(true)
 }
 function close(){
  scope147.reset(true)
  album93.forget()
  clear();country=null;port?.close();port=null
  get('panel93')?.remove()
  if(get('giftLibrary')?.open)get('giftLibrary').close()
 }
 function boot(){
  if(get('panel93'))return
  const box=document.createElement('details')
  box.id='panel93';box.open=true
  box.innerHTML='<summary><b>Room monitor</b><span id="connection93"></span></summary><div class="monitor93">'+
  '<div><div class="mini147" data-account147><div><strong>TikTok LIVE</strong> <span class="status147"></span></div>'+scope147.profileBox()+'<div class="row">'+scope147.actions()+'</div></div><div id="readings93"></div><p id="match93"></p><div class="entry93"><button id="openList93" type="button">Gift library</button><button type="button" id="browse93">Overlay Studio</button></div><small>Only this monitor uses the private check. The tools below are local rehearsals. No OBS delivery.</small></div>'+
  '<div><label>Room overlay<select id="type93">'+Object.entries(specs).map(([id,[name]])=>'<option value="'+id+'">'+name+'</option>').join('')+'</select></label>'+
  '<div id="picture93" hidden></div><button hidden type="button" id="stepGallery93">Next gift</button><p id="explain93"></p></div></div>'
  get('app').before(box)
  get('stepGallery93').onclick=()=>{if(selected==='giftGallery'&&port)album93.render(get('picture93'),true)}
  get('type93').onchange=e=>{selected=e.target.value;currentStyle=null;currentFrame="";refresh(true)}
  get('openList93').onclick=openLibrary
  get('browse93').onclick=()=>{box.open=false;if(get('app').dataset.route!=='overlays')go(pages[1],false,2);else get('app').scrollIntoView({block:'start'})}
  box.ontoggle=()=>{if(box.open)refresh(true);else{album93.cancel();empty(get('picture93'),'')}}
  if(get('app').dataset.route==='home')go(pages[1],false,2)
  giftIcons.preload();refresh()
 }
 function consume(evt){
  if(!port||evt.target!==port)return
  const packet=evt.data
  if(packet?.kind==='watch-end'){const had=scope147.active();scope147.reset();if(had)clear();return}
  if(packet?.kind==='watch-v1')return scope147.accept(packet.watch)
  if(scope147.active()&&(packet?.kind==='status'||packet?.kind==='photo'))return
  if(packet?.kind==='creator-gallery'){album93.receive(packet);if(selected==='giftGallery')refresh();return}
  if(packet?.kind==='library')return receiveLibrary(packet)
  if(packet?.kind==='end'){scope147.reset();album93.end();return clear()}
  if(packet?.kind==='photo')return photo(packet.portrait)
  if(packet?.kind!=='status'||!['waiting','offline','sample','room'].includes(packet.source))return
  if(!['sample','room'].includes(packet.source))return clear(packet.source)
  if(!okay(packet.counts)||packet.source==='room'&&!packet.counts.confirmed)return clear()
  if(packet.version!==checkEpoch){checkEpoch=packet.version;currentFrame=''}
  source=packet.source;data=packet.counts
  if(source==='room')album93.observe(data.last)
  clearTimeout(closing)
  if(source==='room')closing=setTimeout(()=>clear(),22500)
  refresh()
 }
 if(embedded){
  window.addEventListener('message',evt=>{
   if(evt.origin!==hq||evt.source!==window.parent||evt.data?.kind!==channelTag||evt.ports.length!==1||port)return
   const assigned=evt.ports[0]
   port=assigned
   assigned.onmessage=consume
   assigned.onmessageerror=close
   const start=()=>{
    if(port!==assigned)return
    if(typeof typesReady==='undefined'||!typesReady||!get('app')?.dataset.route){
     setTimeout(start,160);return
    }
    boot();assigned.postMessage(channelTag)
   }
   start()
  })
  document.addEventListener('visibilitychange',()=>{if(port&&selected==='giftGallery')refresh()})
  window.addEventListener('pagehide',close)
 }
 function ready(){if(port&&get('panel93')?.open)refresh()}
 function connection147(op){
  if(!port||!['watch-settings','watch-stop'].includes(op))return
  port.postMessage(op)
  if(op==='watch-stop'){scope147.reset();clear()}
 }
 return {ready,connection147,dashboard147:scope147.dashboard,handle147:scope147.choose,setup,copy,card,entries,bookStart,bookBar,byID,details,toggle,market,button,matches,isStale,focus}
})()
