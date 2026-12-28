'use strict'
/* GOATIX · library and instrument panels. UI preferences never replace a creator's saved layer. */
const studio60=(()=>{
 const glyph={
   stats:'M4 20V5M4 20h17M8 16v-6M13 16V4M18 16v-4',star:'m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9Z',
   find:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
   plus:'M5 12h14M12 5v14', arrow:'M4 12h16m-7-7 7 7-7 7', launch:'M6 18 18 6M6 6h12v12',
   check:'M3 12l6 6L21 6', close:'M6 6l12 12M18 6 6 18',
   edit:'M5 14 16 3l5 5-11 11-7 2zM14 5l5 5', link:'M8 7l2-2a6 6 0 0 1 9 9l-2 2M7 8l-2 2a6 6 0 0 0 9 9l2-2M9 15l6-6',
   copy:'M8 8h13v13H8zM16 5V3H3v13h2', book:'M5 3h14v18l-7-4-7 4z',
   cards:'M9 4h12v16H9zM6 6H4v12h2M12 8h6m-6 4h4', gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C0 7 8-3 12 8 24 7 16-3 12 8',
   grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', layers:'M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
   play:'M7 4v16l13-8Z',up:'m5 16 7-8 7 8',down:'m5 8 7 8 7-8',hand:'M4 12h16M12 4v16m-4-4 4 4 4-4M8 8l4-4 4 4M8 16l-4-4 4-4M16 8l4 4-4 4',
   eye:'M2 12Q12-3 22 12 12 27 2 12M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0', hide:'M4 4l16 16M7 7l-5 5q6 8 12 6M10 5q6-2 12 7l-3 4M9 10q-1 6 5 5',
   undo:'M3 11h12a5 5 0 0 1 0 10h-5M9 5l-6 6 6 6',redo:'M21 11H9a5 5 0 0 0 0 10h5M15 5l6 6-6 6',
   sfx:'M4 10v4m4-9v14m4-16v18m4-15v12m4-8v4',message:'M3 4h18v13h-9l-6 4v-4H3zM7 9h10M7 12h6',
   mic:'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M8 22h8',
   notes:'M8 18V5l13-2v13M8 9l13-2M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
   menus:'M4 6h16M4 12h16M4 18h16',timeline:'M4 5h16v6H4zM4 14h5v5H4zM12 14h8v5h-8zM14 4v8',air:'M6 6q-6 6 0 12M18 6q6 6 0 12M9 9q-3 3 0 6M15 9q3 3 0 6M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0'
 }
 const icon=name=>`<svg class="glyph60" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${glyph[name]||glyph.grid}"/></svg>`
 const families=['','Cute','Minimal','Gamer','Other','Other','3D','Games'],ks=['','cute','minimal','gamer','other','','world','arena']
 const titles=()=>[[],confection,minimalNames,gamerNames,otherNames,otherNames,gxWorld.names,gxArena.names]
 const chosenName=({i,v})=>titles()[i][i===5?5:v]||families[i]
 const base=v=>[0,cutePick,miniPick,gamePick,otherPick,5,worldPick,arenaPick][v]??1
 const variants=[1,2,3,4,6,7],familiesAs=(family)=>family===7?[0,1,2,3,4,5]:family===6?[0,1,2,3,4]:family===4?[1,2,3,4,0,5]:family===2?[1,2,3,5,0,4]:[1,2,3,4,0]
 const types=()=>[...new Set(widgetTypes.map(t=>bucket(t)))]
 const bucket=t=>({count:'Counters',watch:'Counters',stats:'Counters',likesBoard:'Rankings',pointsBoard:'Rankings',ranks:'Rankings',poll:'Games',wheel:'Games',guess:'Games',disc:'Games',draw:'Games',battle:'Rankings',challenge:'Gift records',timer:'Tools',fanBadge:'Recognition',level:'Recognition',entrance:'Recognition'})[t.id]||t.group
 const filterOrder=['All','Goals','Alerts','Gift records','Rankings','Activity','Games','Counters','Tools','Recognition','Effects','Starred','Saved']
 const filterNames={'All':'All types','Gift records':'Gifts','Activity':'Feeds & latest','Games':'Audience games','Tools':'Stream tools','Saved':'My presets'}
 const human=g=>filterNames[g]||g
 const featured=['follow','topStreak','ranks','jar','timer','welcome','raid','pet','giftLoop','statLoop','chat','battle']
 const starKey='gx-studio-favourites-1'
 let layerToken=null, stageId=0, openLook=null
 let stars=new Set(), trial=null, memo={}, listing, observer, currentPanel
 try{const v=JSON.parse(localStorage.getItem(starKey));if(Array.isArray(v))stars=new Set(v.filter(x=>typeof x==='string'))}catch{}
 function star(el,id){
  let set=!stars.has(id);if(set)stars.add(id);else stars.delete(id)
  try{localStorage.setItem(starKey,JSON.stringify([...stars]))}catch{toast('Favourites available only in this session.')}
  if(widgetGroup==='Starred')gallery()
  else{el.setAttribute('aria-pressed',String(set));el.setAttribute('title',set?'Unstar':'Star');el.classList.remove('clicked60');requestAnimationFrame(()=>el.classList.add('clicked60'));tabs()}
 }
 function familySelect(){
  const {i,v}=selectedPack29(),family=familyKey(i)
  return `<div class="family60" role="group" aria-label="Style family">${variants.map(j=>`<button data-family="${j}" aria-pressed="${family===j}" onclick="studio60.pick(${j})"><i></i>${families[j]}</button>`).join('')}</div><label class="variation60">Style<select id="variation60" aria-label="Preview style" onchange="studio60.pick(${family},+this.value)">${familiesAs(family).map(j=>`<option value="${j}" ${(i===5?5:v)===j?'selected':''}>${titles()[family][j]}</option>`).join('')}</select></label>`
 }
 function chooseCurrent(){
  const i=previewPack||house||2
  return work30==='browse'&&trial?trial:null
 }
 function pick(f,v,convert=false){
  const prev=selectedPack29(),card=document.activeElement?.id,active=document.activeElement?.dataset?.family
  if(v==null)v=memo[f]??(f===familyKey(prev.i)?(prev.i===5?5:prev.v):base(f))
  if(!familiesAs(f).includes(v))v=1
  const i=v===5&&f===4?5:f;memo[f]=v
  trial={i,key:ks[i],v:i===7?gxArena.id(v):i===2?minID140(v):cuteID(v)}
  // Browsing a different look must never swap a saved scene out from under the editor.
  if(convert||!mixer.locked71()){
   if(i===4)otherPick=trial.v
   if(i===7)arenaPick=trial.v
   previewPack=i
   if($('streamShop'))$('streamShop').innerHTML=shop()
  }
  if(convert){
   if(i!==5){
    const which=ks[i];mixer[which](trial.v)
   }
   trial=null
   if(work30==='edit')studioScene()
   else step30('edit')
   toast('Updated '+families[i]+' scene · Linked presets kept')
   return
  }
  if(work30==='browse')gallery()
  if(card==='variation60')$('variation60')?.focus({preventScroll:true})
  if(active)document.querySelector('.family60 [data-family="'+f+'"]')?.focus({preventScroll:true})
 }
 function syncScene(){
  if(work30==='edit'){
   const c=selectedPack29();trial=null;memo[familyKey(c.i)]=c.i===5?5:c.v
  }
 }
 function tabs(){
  const box=$('categories60')
  if(!box)return
  const old=box.scrollLeft
  box.innerHTML=filterOrder.map(g=>`<button aria-pressed="${widgetGroup===g}" data-group="${g}" onclick="studio60.filter(this.dataset.group)">${g==='Starred'?icon('star'):g==='Saved'?icon('book'):''}${g==='All'?'All':human(g)}<small>${g==='Starred'?stars.size:g==='Saved'?widgetPresets.length:widgetTypes.filter(t=>g==='All'||bucket(t)===g).length+(['All','Alerts'].includes(g)?alertTiles29.length:0)}</small></button>`).join('')
  box.scrollLeft=old
  const sel=box.querySelector('[aria-pressed=true]')
  if(sel&&box.offsetHeight<98&&sel.offsetWidth&&(sel.offsetLeft-box.scrollLeft<0||sel.offsetLeft+sel.offsetWidth-box.scrollLeft>box.clientWidth))box.scrollLeft=Math.max(0,sel.offsetLeft-15)
 }
 function filter(g){
  const focus=document.activeElement?.dataset?.group
  widgetGroup=g
  if($('widgetFilter'))$('widgetFilter').value=g
  gallery()
  if(focus)document.querySelector('#categories60 button[aria-pressed=true]')?.focus({preventScroll:true})
  if($('libTop60').getBoundingClientRect().top<0)$('libTop60').scrollIntoView({block:'start'})
 }
 function tools(){
  return `<div id="libTop60"><div class="finder60"><label>${icon('find')}<input type="search" id="widgetSearch" aria-label="Search overlays and alerts" placeholder="Search overlays or alerts" value="${esc(widgetTerm)}" oninput="studio60.query(this.value)"></label>
   <select id="widgetFilter" aria-label="Category" onchange="studio60.filter(this.value)">${filterOrder.map(g=>`<option value="${g}" ${g===widgetGroup?'selected':''}>${human(g)}</option>`).join('')}</select>
   <button id="presetLink" onclick="filterWidgets('Saved')">${icon('book')}<span>My presets</span></button><button class="bookButton" onclick="giftBook.open()" aria-label="Gift library">${icon('gift')}<span>Gift library</span></button>
   </div><div id="styleRail60"></div></div>
   <div id="catalogue60" class="libLayout60"><nav id="categories60" aria-label="Filter overlay collection"></nav><div class="libProducts60"><div class="counts"><small id="resultCount" role="status"></small><small>Demo values</small></div>`
 }
 function thumb(c,t,id){
  const d=widgetModel(c)
  if(!d.board?.length&&t.kind==='rank')d.board=t.id==='collection'?[['Rose',12],['Heart Me',3],['Lion',1]]:[['Nova',785],['Echo',450],['Sol',102]]
  if(t.id==='playing'&&!d.song)d.song={title:'After the race',artist:'Juno',user:'Lyra'}
  if(t.id==='songQueue'&&!d.tracks?.length)d.tracks=[['Quiet orbit','Nova'],['Sun halo','Pip'],['After the race','Sol']]
  if(t.id==='train'&&!d.value)d.value=3
  if(t.id==='campaign'&&!d.value)d.value=34
  if(t.id==='guess'&&!d.attempts)d.hint='Higher than 42'
  if(t.id==='draw'&&!d.names?.size)d.names=new Set(['Kai','Nova','Sol','Echo','Beam'])
  return widgetArt(c,d,id,true)
 }
 // Hydrate the artwork inside a fixed-size well. Keep buttons in the DOM for
 // searching/keyboard access, and bound animated SVG work to nearby rows.
 function tiles(el,paint){
  el._gxLazy?.disconnect()
  const all=el.querySelectorAll('[data-thumb]'),pending=new Set(),recent=new Set()
  let batch,stopped=false
  const appear=n=>{
   if(!n.dataset.ready){n.innerHTML=gxWorld.tile(paint(+n.dataset.thumb));n.dataset.ready='1'}
   n.classList.remove('rest60')
  }
  if(!window.IntersectionObserver){for(const n of all)appear(n);return}
  const work=()=>{
   batch=0
   if(stopped||!el.isConnected)return
   const start=performance.now()
   for(const n of pending){
    pending.delete(n)
    if(n.isConnected)appear(n)
    if(performance.now()-start>4.2)break
   }
   if(pending.size)batch=requestAnimationFrame(work)
   while(recent.size>10){
    const n=recent.values().next().value
    recent.delete(n);n.replaceChildren();delete n.dataset.ready
   }
  }
  const io=new IntersectionObserver(entries=>{
   if(stopped||!el.isConnected)return
   for(const r of entries){
    const n=r.target
    if(r.isIntersecting){recent.delete(n);pending.add(n)}
    else{
     pending.delete(n)
     if(n.dataset.ready){n.classList.add('rest60');recent.add(n)}
    }
   }
   if(!batch&&(pending.size||recent.size>10))batch=requestAnimationFrame(work)
  },{root:el.closest('dialog')||null,rootMargin:'145px 0px'})
  for(const n of all)io.observe(n)
  const handle={
   disconnect(){stopped=true;io.disconnect();cancelAnimationFrame(batch);pending.clear();recent.clear()},
   refresh(){
    for(const n of all)if(n.dataset.ready){
     if(recent.has(n)){n.replaceChildren();delete n.dataset.ready;continue}
     n.innerHTML=gxWorld.tile(paint(+n.dataset.thumb))
    }
   }
  }
  el._gxLazy=handle
  return handle
 }
 function stop(){
  resetSlot()
  layerToken=null;openLook=null
 
  listing?.disconnect();observer?.disconnect();listing=observer=undefined
  clearTimeout(currentPanel)
 }
 // One layout selector per catalogue item. The editor defines the available
 // values and order. Do not derive them from the list of packs or saved presets.
 const layoutCache=new Map(),layoutStorage='goatix-browse-layouts-v1'
 let layoutPicks
 function cardLayout(t){
  if(!layoutCache.has(t.id)){
   // Reading field metadata keeps config construction and art off the search path.
   const c=broadcast71.defaults({type:t.id})
   const key=broadcast71.keyFor(c)||(gxGallery.ids.has(t.id)?(t.id==='giftGallery'?'albumLayout':'line'):null)
   const field=key&&atlas60.fields(c).find(x=>x.key===key)
   const values=[...new Set(field?.values||[])]
   const first=c.studio60?.[key]??field?.init
   layoutCache.set(t.id,values.length>1&&values.includes(first)?{key,values,first}:null)
  }
  if(!layoutPicks){
   layoutPicks=new Map()
   try{
    const saved=JSON.parse(sessionStorage.getItem(layoutStorage))
    if(saved&&typeof saved==='object')layoutPicks=new Map(Object.entries(saved).filter(([id,value])=>typeof value==='string'&&widgetTypes.some(w=>w.id===id)))
   }catch{} // Private windows can keep the choices in memory.
  }
  const spec=layoutCache.get(t.id)
  if(!spec)return null
  const picked=layoutPicks.get(t.id)
  const name=spec.values.includes(picked)?picked:spec.first
  return {...spec,name,index:spec.values.indexOf(name)}
 }
 function cardConfig(t){
  const c=browseWidget29(t),spec=cardLayout(t)
  if(spec&&spec.name!==spec.first)c.studio60={...c.studio60,[spec.key]:spec.name}
  return c
 }
 const cardArt=(t,index)=>thumb(cardConfig(t),t,'tile'+index)
 function countMarkup(spec){
  const label=spec.name==='Pack original'?'Original':spec.name
  return `<span class="name143">${esc(label)}</span><span class="count143"><b>${spec.index+1}</b> / ${spec.values.length}</span>`
 }
 function cardStepper(t,spec){
  const arrow=d=>{
   const direction=d===1?'Next':'Previous'
   return `<button type="button" data-shift143="${d}" aria-label="${direction} layout for ${esc(t.name)}" aria-describedby="position143-${t.i}"
      title="${direction} layout" onclick="studio60.shiftCard(this,${d})"><svg class="glyph60" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d===1?'m7.5 4.5 5.5 5.5-5.5 5.5':'m12.5 4.5-5.5 5.5 5.5 5.5'}"/></svg></button>`
  }
  return `<div class="layouts143" role="group" aria-label="${esc(t.name)} layouts" onkeydown="studio60.cardKey(event)">
   ${arrow(-1)}<span class="position143" id="position143-${t.i}" title="${esc(spec.name)}" aria-live="polite" aria-atomic="true">${countMarkup(spec)}</span>${arrow(1)}
  </div>`
 }
 function cardKey(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  shiftCard(e.target,e.key==='ArrowRight'?1:-1)
 }
 function shiftCard(button,dir){
  const el=button.closest('article.unit60'),t=widgetTypes.find(x=>x.id===el?.dataset.type)
  const spec=t&&cardLayout(t),n=el?.querySelector('[data-thumb]'),caption=el?.querySelector('.position143')
  if(!spec||!n||!caption||!(dir===1||dir===-1))return
  const count=spec.values.length,next=spec.values[(spec.index+dir+count)%count]
  if(next===spec.first)layoutPicks.delete(t.id)
  else layoutPicks.set(t.id,next)
  try{
   if(layoutPicks.size)sessionStorage.setItem(layoutStorage,JSON.stringify(Object.fromEntries(layoutPicks)))
   else sessionStorage.removeItem(layoutStorage)
  }catch{}
  // Keep focus, search results, scroll and all other visible SVGs in place.
  n.innerHTML=gxWorld.tile(cardArt(t,+n.dataset.thumb))
  n.dataset.ready='1';n.classList.remove('rest60')
  caption.innerHTML=countMarkup(cardLayout(t));caption.title=next
  if(!document.documentElement.classList.contains('calmStudio')&&matchMedia('(prefers-reduced-motion:no-preference)').matches){
   n.firstElementChild?.animate?.([{transform:'translateX('+(dir*5)+'px)',opacity:.68},{transform:'none',opacity:1}],{duration:155,easing:'ease-out'})
  }
 }
 function gallery(){
  if(!$('widgetResults'))return
  giftIcons.preload()
  const pick=selectedPack29(),saved=widgetGroup==='Saved',all=widgetGroup==='All',faves=widgetGroup==='Starred'
  const token=pick.i+':'+pick.v
  if($('styleRail60')&&$('styleRail60').dataset.key!==token){
   $('styleRail60').dataset.key=token;$('styleRail60').innerHTML=familySelect()
  }
  tabs()
  $('widgetResults').dataset.pack=token
  const matches=[]
  const list=saved?widgetPresets.map((p,j)=>({t:typeFor(p),j,p})):widgetTypes.map(t=>({t,j:-1}))
  for(const {t,j,p} of list){
   if(!t||!(saved||all||(faves?stars.has(t.id):bucket(t)===widgetGroup)))continue
   const terms=[aliases54(t),t.name,t.event,t.group,bucket(t),t.id==="giftLoop"?"rotation":t.kind,t.label,t.help,p?.name,p?.label,t.kind==='rank'?'leaderboard top gifters':'',t.kind==='timer'?'subathon timer countdown':''].join(' ')
   matches.push({t,j,p,key:t.id,terms:terms.toLowerCase(),rank:featured.includes(t.id)?featured.indexOf(t.id):100+filterOrder.indexOf(bucket(t)),name:p?.name||t.name})
  }
  const alerts=all||widgetGroup==='Alerts'||faves?alertTiles29.filter(([i])=>!faves||stars.has('a'+i)): []
  if(!saved)matches.sort((a,b)=>a.rank-b.rank)
  const init=matches.length
  for(const [i,name] of alerts)matches.push({key:'a'+i,rule:i,name:name+' alert',terms:(name+' alert trigger rule '+examples[i].title+(i===8?' viewer join welcome badge membership fan club fanclub level tiers 10 20 30 40 50':i===7?' viewer entrance viewer join welcome badge gifter level tiers 10 20 30 40 50':'' )).toLowerCase()})
  $('presetLink').innerHTML=icon('book')+'<span>My presets · '+widgetPresets.length+'</span>'
  $('presetLink').setAttribute('aria-label','My presets, '+widgetPresets.length+' saved')
  const cells=matches.map((it,index)=>{
   const {key,j,t,name,p,rule}=it,isRule=rule!=null,id=isRule?'rule':t.id
   let action=isRule?'editSample29('+rule+')':'openWidget('+t.i+','+j+')',title=esc(name)
   let sub=isRule?'Alert rule':saved?esc(t.name):human(bucket(t))
   let link=isRule?`<button class="toRule60" aria-label="Create ${title} rule" title="Create rule" onclick="${action}">${icon('launch')}</button>`:
    !saved||p.pack?`<button class="add30" aria-label="Customise ${title}" title="Edit before adding" onclick="${action}">${icon('edit')}</button>`:''
   let caption=t?.kind==='prize'?`<small class="media60">${esc(giftIcons.medium(winner(browseWidget29(t))).replace('Placeholder','Sample art').replace('Static TikTok icon','TikTok icon'))}</small>`:''
   const layouts=!saved&&!isRule&&cardLayout(t)
   if(layouts){
    const open=`openWidget(${t.i},-1,null,true)`
    return `<article class="widgetTile unit60 hasLayouts143" data-type="${id}" data-id="${key}">
     <button type="button" class="pickWidget" aria-label="Edit ${title}" aria-describedby="position143-${t.i}" onclick="${open}">
      <span class="thumb" aria-hidden="true" data-thumb="${index}"></span>
     </button>
     ${cardStepper(t,layouts)}
     <button type="button" class="add30" aria-label="Customise ${title}" title="Edit before adding" onclick="${open}">
      <span class="tileText"><b>${title}</b>${caption||`<small>${sub}</small>`}</span><span class="pencil143">${icon('edit')}</span>
     </button>
     <button type="button" title="${stars.has(key)?'Unstar':'Star'}" class="fav60" aria-label="Favourite ${title}" aria-pressed="${stars.has(key)}" onclick="studio60.star(this,'${key}')">${icon('star')}</button>
    </article>`
   }
   return `<article class="widgetTile unit60" data-type="${id}" data-id="${key}">
     <button class="pickWidget" aria-label="${isRule?'Create a rule for':'Edit'} ${title}" onclick="${action}">
     <span class="thumb" aria-hidden="true" data-thumb="${index}"></span>${caption}
     <span class="tileText"><b>${title}</b><small>${(rule===7||rule===8)?'Join · 5 tiers':sub}</small></span></button>${link}${(rule===7||rule===8)?entry145.cardSteps(rule):''}
     ${saved?`<div class="row"><button onclick="copyWidget(${j})">Duplicate</button><button onclick="removeWidget(${j})">Remove</button></div>`:`<button title="${stars.has(key)?'Unstar':'Star'}" class="fav60" aria-label="Favourite ${title}" aria-pressed="${stars.has(key)}" onclick="studio60.star(this,'${key}')">${icon('star')}</button>`}
   </article>`
  })
  const ruleNodes=cells.slice(init).join('')
  $('alertGrid29').innerHTML=ruleNodes?'<div class="rulesTitle60"><b>Triggered alerts</b><small>Choose a look to build its rule</small></div>'+ruleNodes:''
  $('widgetResults').innerHTML=cells.slice(0,init).join('')
  const area=$('catalogue60')
  area.classList.toggle('ruleFirst60',widgetGroup==='Alerts')
  listing=tiles(area,index=>{
   const {p,rule,t}=matches[index]
   if(rule!=null)return rx.starterArt(rule,starter29())
   if(!p)return cardArt(t,index)
   const c=p.pack?packBrand.apply(gxDesign(p),true):gxDesign(p)
   return thumb(c,t,'tile'+index)
  })
  // Index once per library/pack. Incremental searches keep the exact same
  // thumbnail nodes and do not allocate fresh preset configs or artwork.
  bindSearch(area,matches,saved,faves)
  if(work30==='style')styleBoard()
  if(work30==='edit')layerRail()
 }
 function makeArt(i,v){
  let t=widgetTypes[0],c=dress(initialWidget(t,true),i,true)
  c[ks[i]]=v
  const alert=widgetTypes.find(t=>t.id==='welcome'),a=dress(initialWidget(alert,true),i,true)
  a[ks[i]]=v
  return `<span>${thumb(a,alert,'ap'+i+'x'+v)}</span><span>${thumb(c,t,'pc'+i+'x'+v)}</span>`
 }
 function makeCard(i,v){
  return `<button class="samplePack60" onclick="studio60.showStyle(${i},${v})" aria-label="Preview ${esc(titles()[i][v])}" aria-pressed="false" data-family="${i}" data-look="${v}"><span aria-hidden="true" class="thumb pair60" data-thumb="${i*10+v}"></span><b>${esc(titles()[i][v])}</b>${icon('check')}</button>`
 }
 function styleBoard(){
  const panel=$('styleBoard60')
  if(!panel||work30!=='style')return
  const current=trial||selectedPack29(),i=familyKey(current.i)
  if(!panel.childElementCount){
   panel.innerHTML=`<div id="pickStyle60">${variants.map(n=>`<div><h3>${n===6?"3D Collection":families[n]}</h3><div class="looks60" data-series="${n}">${(n===7?[0,1,2,3,4,5]:n===6?[0,1,2,3,4]:n===2?[1,2,3,5]:[1,2,3,4]).map(v=>makeCard(n,v)).join('')}</div></div>`).join('')}<details><summary>Original looks</summary><div class="row"><button onclick="studio60.showStyle(2,4)">Porcelain</button>${[1,2,3,4,5].map(n=>`<button onclick="studio60.showStyle(${Math.min(n,4)},${n===5?5:0})">${esc(titles()[n][n===5?5:0])}</button>`).join('')}</div></details></div>
   <aside id="sample60"></aside>`
   observer=tiles($('pickStyle60'),i=>makeArt(Math.floor(i/10),i%10))
  }
  showStyle(i,current.i===5?5:current.v)
 }
 function showStyle(i,v){
  const slot=$('sample60')
  if(!slot)return
  const style=v===5&&i===4?5:i,name=titles()[i][v],tag='s'+i+'v'+v
  slot.dataset.family=i;slot.dataset.look=v
  for(const n of document.querySelectorAll('#pickStyle60 .samplePack60'))n.setAttribute('aria-pressed',String(+n.dataset.family===i&&+n.dataset.look===v))
  slot.innerHTML=`<div class="spread"><h3>${esc(name)}</h3><small>${i===6?"3D Collection":families[i]}</small></div>
   <div class="portraitDemo" role="img" aria-label="Demo scene with ${esc(name)} overlays">${[[29,27,1,10],[0,66,18,31],[3,48,3,60],[17,62,19,44]].map(([n,width,x,y])=>{
     const t=widgetTypes[n],c=dress(initialWidget(t,true),style,true)
     if(style!==5)c[ks[style]]=v
     return `<div style="position:absolute;left:${x}%;top:${y}%;width:${width}%">${thumb(c,t,tag+'p'+n)}</div>`
    }).join('')}</div>
   <div class="packApply60"><button class="primary" onclick="studio60.tryStyle(${i},${v})">Browse this style ${icon('arrow')}</button><button onclick="studio60.pick(${i},${v},true)">Apply to ${families[i]} scene</button></div><small>Sample layers · Changing the scene keeps linked presets.</small>`
 }
 function tryStyle(i,v){pick(i,v);step30('browse')}
 function studioScene(){if(work30!=="edit")localClear();syncScene();if(work30==="edit")layerRail();const header=$('steps30');if(header){if(work30==='style')styleBoard();else if($('styleBoard60')){observer?.disconnect();observer=null;$('styleBoard60').innerHTML=''};if(work30==='browse')gallery()}}

 // Reuse the preset editor for deep layer changes. A scene may refer to a
 // saved preset in more than one place, so destructively editing it is opt-in.
 function layerRail(){
  const rail=$('sceneList60')
  if(!rail||work30!=='edit'||!$('mixPanel'))return
  const x=mixer.inspect60(),pos=rail.querySelector('.levels60')?.scrollTop||0
  rail.innerHTML=`<div class="railTitle60"><strong>Layers <small>${x.slots.length}/12</small></strong><div>
    <button aria-label="Undo layout" title="Undo" onclick="mixer.undo()" ${x.canUndo?'':'disabled'}>${icon('undo')}Undo</button><button aria-label="Redo layout" title="Redo" onclick="mixer.redo60()" ${x.canRedo?'':'disabled'}>${icon('redo')}</button></div></div>
    <div class="levels60">${x.slots.map((l,j)=>`<div class="level60" data-layer-id="${j}" data-chosen="${x.index===j}" data-off="${!!l.off}">
       <button class="layerSelect60" aria-pressed="${j===x.index}" onclick="mixer.pick(${j})"><span>${String(j+1).padStart(2,'0')}</span><b>${esc(l.title)}</b>${l.ref?icon('link'):''}</button>
       <button aria-label="${l.off?'Show':'Hide'} ${esc(l.title)}" title="${l.off?'Show':'Hide'}" onclick="mixer.pick(${j});mixer.act('off')">${icon(l.off?'hide':'eye')}</button>
    </div>`).reverse().join('')||'<p>Add a layer to start laying out your stream.</p>'}</div>
   <div class="reorder60">${x.slots.length?`<button title="Move up" aria-label="Move up one layer" onclick="mixer.shift60(1)" ${x.index+1===x.slots.length?'disabled':''}>${icon('up')}</button><button title="Move down" aria-label="Move down one layer" onclick="mixer.shift60(-1)" ${x.index===0?'disabled':''}>${icon('down')}</button>
    <button title="Duplicate" aria-label="Duplicate selected layer" onclick="mixer.act('copy')">${icon('copy')}</button>
    <button title="Remove" aria-label="Remove selected layer" onclick="mixer.act('remove')">${icon('close')}Remove</button>`:''}</div>
   <div id="identity60"></div>`
  const holder=rail.querySelector('.levels60')
  holder.scrollTop=pos
  const sel=holder.querySelector('[data-chosen=true]')
  if(sel&&(sel.offsetTop<pos||sel.offsetTop+sel.offsetHeight>pos+holder.clientHeight))holder.scrollTop=sel.offsetTop
  // Keep the one set of identity options, including open state, during edits.
  const branding=$('packBrand')
  if(branding)$('identity60').append(branding)
  else $('identity60').innerHTML=packBrand.draw()
  const stage=$('streamShop')
  stage.dataset.clean=String(x.clean)
  stage.dataset.wide=String(x.wide)
  localStatus()
  const detail=$('mixPanel').querySelector('.qeInfo60')
  if(detail)detail.textContent=x.slots[x.index]?.title||'Layer'
 }
 function inspectLayer(){
  resetSlot()
  const x=mixer.inspect60()
  if(!x.layer)return toast('Choose a layer with an available design.')
  layerToken={index:x.index,slot:x.id,initial:x.layer,ref:x.slots[x.index].ref}
  const c=widgetConfig={...structuredClone(x.layer),id:'',size:Math.max(25,Math.min(atlas60.frame(x.layer.type)?100:90,Math.round(x.width))),vertical:!x.wide}
  widgetReturn=scrollY;widgetDirty=false;widgetData=widgetModel(c);widgetSource=null
  if(c.type==='train')trainClock54(c,widgetData)
  $('quickGallery').hidden=true
  openLook=null
  drawEditor()
  $('widgetHub').scrollIntoView({block:'start'})
 }
 function editorShell(){
  const hub=$('widgetHub')
  if(!hub)return
  hub.dataset.editor='true'
  listing?.disconnect()
  const custom=$('customWidget'),stage=$('widgetCanvas'),box=custom.querySelector('.widgetFields')
  const mod=!!layerToken
  const links=document.createElement('div')
  links.className='commitBar60'
  links.innerHTML=`<button class="primary" onclick="studio60.toScene()" title="${mod?'Relink just this layer to its own saved preset':'Save this design and place it in the current scene'}">${icon(mod?'check':'plus')}${mod?'Apply to layer':'Add to Studio'}</button>
   <button onclick="saveWidget()">${icon('book')}${widgetConfig.id?'Update':'Save'}</button>
   <button onclick="exportWidget(true)">${icon('link')}Copy overlay link</button>`
  links.append(links.children[0])
  hub.querySelector('.editHeading').append(links)
  const act=hub.querySelector('.editHeading>button')
  act.innerHTML='‹ '+(mod||work30==='edit'?'Scene':'Browse')
  const stageNote=hub.querySelector('.editHeading > small')
  stageNote.innerHTML='<span>'+(mod?'Edit layer':'Edit overlay')+'</span> → '+esc(mixer.destination71())
  stageNote.className='step71'
  stageNote.title='Edit one overlay. Copy its link or add it to this layout.'
  const basic=custom.querySelector('#wLabel')?.parentElement
  const basicWrap=document.createElement('div')
  basicWrap.className='fields60'
  basicWrap.oninput=readWidget
  const acc=custom.querySelector('.opts60')
  const n=custom.querySelector('h2')
  // Capture just the content fields. The colour and preference sections
  // retain their own original event bindings.
  for(const f of [...box.children]){
   if(f.matches('small,#gxOptions,details')||f.querySelector('#wName')||f.id==='wName'||f.className==='row')break
   if(f.querySelector('#wLabel,#wValue,#wA,#wMessage,#wPerson')||f.matches('label[for=wLabel],label[for=wValue],label[for=wA],label[for=wMessage],label[for=wPerson],#wLabel,#wPerson,#wMessage'))basicWrap.append(f)
  }
  if(basicWrap.children.length)(acc||custom.querySelector('.explain60')||n).after(basicWrap)
  const packs=custom.querySelector('.packPicks')
  if(packs){
   const head=packs.previousElementSibling,select=packs.nextElementSibling
   const tray=document.createElement('details');tray.className='packTray60';tray.id='pickTray60'
   const c=widgetConfig,i=c.pack
   const v=i===5?5:i===7?gxArena.id(c.arena):i===2?minID140(c[ks[i]]):cuteID(c[ks[i]])
   tray.innerHTML=`<summary>Style <b>${esc(i?families[i]+' / '+titles()[i][v]:'Archive')}</b></summary>`
   if(head?.tagName==='H3')head.remove()
   packs.before(tray);tray.append(packs)
   if(select?.matches('.petal25'))tray.append(select)
  }
  const state=mod?'Applying saves an independent preset for this layer. Existing presets are preserved.':'Add to scene links a saved copy. Use Copy link to open a local transparent preview.'
  const help=document.createElement('small')
  help.className='guide60';help.textContent=state;custom.append(help)
  const st=hub.querySelector('.stagePanel')
  st.insertAdjacentHTML('afterbegin',finish140.controls(widgetConfig))
  st.classList.toggle('vertical60',!!widgetConfig.vertical)
  // Preserve expanded controls across a format/style redraw.
  for(const d of hub.querySelectorAll('details')){
   const id=d.id||d.querySelector('summary')?.textContent
   if(id&&openLook?.has(id))d.open=true
  }
  stage.setAttribute('aria-label',typeFor(widgetConfig).name+' preview')
  broadcast71.alignCurrent()
  const i=hub.querySelector('[data-return60]')
  if(i)i.focus({preventScroll:true})
 }
 function beforeEditor(){
  const box=$('widgetHub')
  openLook=new Set([...box.querySelectorAll('details[open]')].map(d=>d.id||d.querySelector('summary')?.textContent).filter(Boolean))
 }
 function release(){observer?.disconnect();listing?.disconnect();resetSlot();layerToken=null;openLook=null;if($('widgetHub'))delete $('widgetHub').dataset.editor}
 function toScene(){
  if(!validateWidget())return
  const info=mixer.inspect60()
  if(!layerToken&&info.slots.length>=12)return toast('Scene full · remove a layer or save this as a preset.')
  const c={...widgetConfig}
  if(!c.name.trim())return toast('Give this design a name first.')
  if(layerToken&&(layerToken.slot!==info.id||layerToken.index!==info.index))return toast('Scene changed. Save this as a preset first.')
  const copy=!c.id||widgetDirty
  if(copy){
   if(c.id)c.name=c.name.slice(0,41)+' copy'
   c.id=uid()
   if(!persistWidgets([c,...widgetPresets]))return
   if(!widgetConfig.id)tagSaved(c)
  }
  const edit=!!layerToken
  widgetDirty=false
  clearInterval(widgetClock)
  atlas60.reset();releaseStage();release();widgetConfig=null
  work30='edit';$('studioBody').innerHTML=overlayPage()
  galleryIdentity()
  mixer.attach60(c,edit)
  step30('edit')
  toast((edit?'Layer updated':'Placed in scene')+' · '+c.name)
 }
 function pinScene(){
  const f=selectedPack29()
  if(f.i===1)cutePick=f.v
  if(f.i===2)miniPick=f.v
  if(f.i===3)gamePick=f.v
  if(f.i===4)otherPick=f.v
  if(f.i===7)arenaPick=f.v
  chooseHouse(f.i)
 }

 // Ephemeral editor mirrors. A snapshot is written only by the explicit Copy
 // action. The optional session channel has one scope, and is dropped on exit.
 let linked=null,scheduled=0,scope60=''
 function localHint(id,kind){
  if(!window.BroadcastChannel||!/^[0-9a-f-]{36}$/.test(id)||!kind)return ''
  return `<label class="linkConsent60"><input type="checkbox" id="syncLocal60"><span>Follow this ${kind} while I edit<small>Updates in this profile only. Reopening later restores the last copied version. Changes with uploaded media require another copy.</small></span></label>`
 }
 function localClear(){
  clearTimeout(scheduled)
  if(linked){linked.bus.close();linked=null}
  $('stopLink60')?.remove()
 }
 function localStatus(){
  if(!linked)return
  const spot=linked.kind==='overlay'?document.querySelector('.editHeading'):$('mixPanel')
  if(!spot||!spot.isConnected)return localClear()
  if(!$('stopLink60'))spot.insertAdjacentHTML('beforeend',`<button id="stopLink60" title="Stop local mirroring" onclick="studio60.localClear()">${icon('air')} Following ${linked.kind} · Stop</button>`)
 }
 function localOpen(slot,id){
  const box=$('syncLocal60')
  if(!box)return
  box.checked=linked?.id===id
  box.onchange=()=>{
   localClear()
   if(!box.checked)return
   const kind=slot.startsWith('widget:')?'overlay':slot.endsWith(':all')?'scene':'layer'
   const bus=new BroadcastChannel('gx-local35:'+id)
   const pair=linked={id,slot,kind,bus,data:null}
   bus.onmessage=e=>{if(e.data==='ready60'&&pair.data&&linked===pair)bus.postMessage({tag:'frame60',doc:pair.data})}
   localStatus()
  }
 }
 function localSend(slot,data){
  data=sources71.safeOutput(data)
  if(!linked||linked.slot!==slot||typeof data!=='string')return
  if(data.includes('blob:')||data.length>8*1024*1024)return localClear()
  if(linked.data===data)return
  linked.data=data
  linked.bus.postMessage({tag:'frame60',doc:data})
 }
 function localPulse(){
  if(!linked)return
  localStatus()
  const hold=linked
  clearTimeout(scheduled)
  scheduled=setTimeout(()=>{
   if(!linked||hold!==linked)return
   if(linked.kind==='overlay'){
    if(!$('widgetCanvas')||!widgetConfig)return localClear()
    if([...$('customWidget').querySelectorAll('input')].some(n=>!n.validity.valid))return
    exportWidget(true,linked.slot)
   }else{
    if(work30!=='edit'||!$('mixFrame'))return localClear()
    mixer.exportScene(linked.kind==='layer',true,linked.slot)
   }
  },130)
 }
 function resetSlot(){scope60='';localClear()}
 function sessionID(c){
  if(!scope60)scope60='widget:'+(c.id||c.type+':'+crypto.randomUUID())
  return scope60
 }
 function tagSaved(c){
  if(scope60&&c.id){
   try{const id=localStorage.getItem('gx-source35:'+scope60),name='gx-source35:widget:'+c.id;if(id&&!localStorage.getItem(name))localStorage.setItem(name,id)}catch{}
  }
 }
 function fileTimer(s,finish,restart=s){
  const life=Number(s)
  if(!Number.isFinite(life)||life<0||life>999999)return ''
  return sceneClock([[-1,life,['Show zero','Hide','Count again'].indexOf(finish),restart]])
 }
 function sceneClock(list){
  if(!list.length)return ''
  // Numeric constants only, no event text or user-provided HTML.
  const rows=list.map(row=>row.map(x=>Number.isFinite(+x)?Math.max(-1,Math.min(999999,+x)):0))
  return `<script>(()=>{
   ${updateCountdown.toString()}
   ${broadcast71.clock.toString()}
   for(const [pos,total,mode,period] of ${JSON.stringify(rows)}){
    const el=pos===-1?document.body:document.querySelector('[data-mix="'+pos+'"]')
    if(!el)continue
    const field=el.querySelector(mode>4?'[data-round71]':mode>2?'[data-time60]':'[data-timer]')
    if(mode<3&&!field)continue
    let end=Date.now()+total*1000,last
    const update=()=>{
     const left=Math.max(0,Math.ceil((end-Date.now())/1000))
     if(left===last)return
     last=left
     if(mode<3)updateCountdown(el,left,period||total)
     else if(field)field.textContent=mode>4?clock(left,mode===6):left?left+'s':mode===3?'Held':''
     if(!left){
      if(mode===2&&period>0){end=Date.now()+period*1000}
      else{clearInterval(timer);if(mode===1||mode===4)el.style.display='none'}
     }
    }
    const timer=setInterval(update,150);update()
   }
  })()<`+'/script>'
 }

const draftIdentity=Symbol('on-screen identity preview')

function focusScene(to){
 const dest={layers:'#sceneList60 .railTitle60',adjust:'#mixPanel .railAction60',copy:'#mixPanel .linkSet60',stage:'#mixArea .mixToolbar'}[to]
 const el=document.querySelector(dest)
 if(!el)return
 const a=el.querySelector('button:enabled')||el
 if(a===el)a.tabIndex=-1
 a.focus({preventScroll:true})
 el.scrollIntoView({block:'start',behavior:'instant'})
}
function handheld(){
 return `<div class="sceneShort60"><button type="button" onclick="studio60.focusScene('layers')">${icon('layers')}Layers</button><button type="button" onclick="studio60.focusScene('adjust')">${icon('edit')}Adjust</button><button type="button" onclick="studio60.focusScene('copy')">${icon('link')}Links</button></div>`
}

 function matchesID(c,e){
  const id=String(e.giftId||e.gift_id||'')
  if(id)return id===String(c.giftId)
  if(String(e.gift)===String(c.giftId))return true
  const name=c.giftName||giftBook.byID(String(c.giftId))?.name
  return !!name&&String(e.gift||'').trim().toLowerCase()===String(name).trim().toLowerCase()
 }
 function cueClock(i,c,d){
  return [i,Math.max(0,d.stamp-Date.now())/1000,c.type==='summit'?3:4]
 }

 function query(value){
  widgetTerm=value
  const area=$('catalogue60')
  if(area?._gxFilter)area._gxFilter(value)
  else gallery()
 }
 function bindSearch(area,items,saved,faves){
  const grid=$('widgetResults'),rules=$('alertGrid29'),title=rules.querySelector('.rulesTitle60')
  const cells=root=>Array.from(root.querySelectorAll('article.unit60'),node=>{
   const item=items[Number(node.querySelector('[data-thumb]').dataset.thumb)]
   return {node,search:item.terms,name:item.name.trim().toLowerCase().replace(/\s+/g,' ')}
  })
  const choices=cells(grid),starters=cells(rules)
  const empty=document.createElement('div')
  empty.className='empty'
  empty.innerHTML=`${faves&&!choices.length&&!starters.length?'Star a tile to keep it here.':saved&&!choices.length?'Save a design in its editor to find it here.':'No matching overlays. Try another search or category.'}<br><button onclick="filterWidgets('All')">Show all</button>`
  let last=null
  function narrow(value){
   const needle=value.trim().toLowerCase().replace(/\s+/g,' ')
   if(last===needle)return
   last=needle
   const words=needle?needle.split(' '):[]
   if(empty.isConnected)empty.remove()
   function sync(root,rows){
    const exact=[],phrase=[],loose=[]
    for(const row of rows){
     if(!words.every(k=>row.search.includes(k))){if(row.node.parentElement)row.node.remove();continue}
     if(needle===row.name)exact.push(row.node)
     else if(words.length>1&&row.name.includes(needle))phrase.push(row.node)
     else loose.push(row.node)
    }
    // A full preset name wins over a partial match in a sample label.
    const matches=exact.concat(phrase,loose)
    let next=null
    for(let j=matches.length-1;j>=0;j--){
     const node=matches[j]
     if(node.parentElement!==root||node.nextElementSibling!==next)root.insertBefore(node,next)
     next=node
    }
    return matches.length
   }
   const n=sync(grid,choices),m=sync(rules,starters)
   if(title){
    if(!m)title.remove()
    else if(!title.isConnected)rules.prepend(title)
   }
   if(n+m===0)grid.append(empty)
   $('resultCount').textContent=n+(saved?(n===1?' preset':' presets'):n===1?' overlay':' overlays')+(m?' · '+m+(m===1?' alert rule':' alert rules'):'')
  }
  area._gxFilter=narrow
  narrow(widgetTerm)
 }

// end studio60
return {icon,star,filter,tools,cardConfig,shiftCard,cardKey,pick,chooseCurrent,gallery,styleBoard,showStyle,tryStyle,studioScene,stop,tiles,thumb,bucket,human,filterOrder,layerRail,inspectLayer,editorShell,beforeEditor,release,toScene,pinScene,localHint,localOpen,localClear,localStatus,localPulse,localSend,resetSlot,sessionID,tagSaved,fileTimer,sceneClock,chosenName,draftIdentity,focusScene,handheld,matchesID,cueClock,query}
})()
