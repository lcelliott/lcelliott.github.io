/* GOATIX · Missing gift carousel and event callouts. The rehearsed set is
   deliberately separate from a provider catalogue and any creator account. */
const gxGallery=(()=>{
 'use strict'
 const ids=new Set(['giftGallery','followEquals','likeEquals'])
 const sampleIds=['5655','7934','6369']
 function sample(){
  return {sample:true,rows:sampleIds.map(id=>({id,name:({'5655':'Rose','7934':'Heart Me','6369':'Lion'})[id],done:false})),seen:new Set(),first:0,unlock:'',at:0}
 }
 function fields(c,sel,num,str){
  if(c.type==='giftGallery'){
   sel('albumLayout','Display',['Collection','Text only'])
   sel('cycle','Cycle through',['Missing gifts','All gifts'])
   num('seconds','Seconds per gift',4,2,45)
   sel('counter','Collection count',['Show','Hide'])
   num('hold','Pause after a new gift (seconds)',4,0,30)
   sel('typeStyle','Lettering',['Original','UPPERCASE'])
  }else if(ids.has(c.type)){
   str('after','Right wording',c.type==='likeEquals'?'Next round':'Shoutout',35)
   sel('line','Layout',['One line','Stacked','Ticket'])
   sel('showTarget','Show a number',['Off','Before the action','After the message'],c.type==='likeEquals'?'Before the action':'Off')
   num('threshold','Value · display only',c.type==='likeEquals'?1000:1,1,99999999)
   sel('emphasis','Emphasis',['Balanced','Left wording','Right wording'])
  }
 }
 function seed(c,d){
  if(c.type==='giftGallery')d.album=sample()
 }
 function update(a,e){
  if(a?.sample)a.suppress=true
  if(!a?.sample||!a.rows.length||e?.event!=='Gift'||!(e.end===true||e.final===true)||e.end===false||e.final===false||
    (e.count!=null&&(!Number.isSafeInteger(e.count)||e.count<1))||(e.amount!=null&&(!Number.isSafeInteger(e.amount)||e.amount<1)))return 'No completed gift yet.'
  const gift=String(e.giftId||e.gift||'')
  const idx=a.rows.findIndex(g=>g.id===gift||g.name===gift)
  if(idx<0)return 'That gift is outside this sample set.'
  const row=a.rows[idx]
  const marker=e.combo?'combo:'+String(e.combo):e.id?'event:'+String(e.id):''
  if(row.done||marker&&a.seen.has(marker))return row.name+' already counted.'
  if(marker)a.seen.add(marker)
  a.suppress=false;row.done=true;a.first=idx;a.unlock=row.id;a.at=Date.now()
  return row.name+' unlocked · '+a.rows.filter(r=>r.done).length+' / '+a.rows.length+' samples'
 }
 function play(c,d,e,op){
  if(!ids.has(c.type))return false
  if(c.type!=='giftGallery'){
   if(e&&e.event!==(c.type==='followEquals'?'Follow':'Like')){d.note='Different event. No change.';return true}
   d.n++;d.note='Sample reaction only. Your wording does not create a rule.';return true
  }
  const a=d.album||(d.album=sample())
  if(op==='albumReset'){d.album=sample();d.n=0;d.note='Sample collection cleared here. No account data changed.';return true}
  if(op==='albumNext'){
   const rows=a.rows
   const now=document.querySelectorAll('#widgetCanvas [data-album-key]')
   const at=[...now].find(x=>Number(getComputedStyle(x).opacity)>.49)
   const idx=at?rows.findIndex(r=>r.id===at.dataset.albumKey):a.first
   a.first=(Math.max(idx,0)+1)%rows.length;a.unlock='';a.suppress=true;a.at=0
   d.note='Moved through the sample set.';return true
  }
  const pick=op?.startsWith('sample')?op.slice(6):a.rows.find(r=>!r.done)?.id
  if(!pick&&!e){a.suppress=true;d.note='All samples collected. Reset the sample set to start again.';return true}
  const old=a.rows.filter(r=>r.done).length
  d.note=update(a,e||{event:'Gift',giftId:pick,end:true,id:'test-'+d.n})
  if(old<a.rows.filter(r=>r.done).length)d.n++
  return true
 }
 function testBar(c){
  if(c.type!=='giftGallery')return ''
  return '<div class="atlasTry albumTry"><div class="row">'+sample().rows.map(g=>`<button type="button" data-gx-sample="${g.id}" onclick="atlas60.operate('sample${g.id}')">${esc(g.name)}</button>`).join('')+
   `<button type="button" onclick="atlas60.operate('albumNext')">Next card</button><button type="button" onclick="atlas60.operate('albumReset')">Reset samples</button></div><small>Sample gifts only. Reset clears this preview.</small></div>`
 }
 function note(c){
  return c.type==='giftGallery'?'Samples use verified icons or initials. The copied source stays clear. Your regional gift list does not track a creator’s progress.':ids.has(c.type)?'The number stays fixed. Add triggers separately in Actions & Events.':''
 }
 const css=`
 .albumInk,.gxThank,.albumMark{transform-box:fill-box;transform-origin:center}
 .albumLocked{opacity:.74}
 @media(prefers-reduced-motion:no-preference){
  .albumArrival{animation:albumArrive .28s cubic-bezier(.23,.86,.32,1) backwards}
  @keyframes albumArrive{from{opacity:.35;transform:translate(5px,0)}to{opacity:1;transform:none}}
 }
 .albumCue .albumInk{animation:albumFill .68s cubic-bezier(.17,.87,.24,1) both}
 .albumCue .albumMark{animation:albumMark .85s cubic-bezier(.1,.77,.25,1) both}
 .albumTurn{animation:var(--cycleAlbum) var(--roundAlbum) var(--delayAlbum) infinite;opacity:0}
 .albumTurn.albumFirst{opacity:1}
 .albumIntro{animation:albumClose var(--holdAlbum) linear both}
 .albumOpen{animation:albumOpen var(--holdAlbum) linear both,var(--cycleAlbum) var(--roundAlbum) var(--delayAlbum) infinite}
 .albumOpen:not(.albumTurn){animation:albumOpen var(--holdAlbum) linear both}
 @keyframes albumClose{0%,87%{opacity:1}100%{opacity:0}}
 @keyframes albumOpen{0%,87%{opacity:0}100%{opacity:1}}
 .albumHover{animation:albumBreath 4s ease-in-out infinite}
 .albumTone{animation:albumPulse 1.1s ease-out both}
 .albumTone .gxThank{animation:albumNod .55s cubic-bezier(.18,.9,.26,1.35) both}
 .gxEqualGlide{animation:equalGlide 5s ease-in-out infinite}
 @keyframes equalGlide{0%,30%,100%{opacity:.7}50%,75%{opacity:1}}
 @keyframes albumNod{0%{transform:scale(.84)}62%{transform:scale(1.045)}100%{transform:none}}
 @keyframes albumPulse{0%{opacity:.64}32%,100%{opacity:1}}
 @keyframes albumFill{0%{transform:scale(.86) rotate(-7deg);filter:grayscale(1)}60%{transform:scale(1.06) rotate(4deg);filter:none}100%{transform:none;filter:none}}
 @keyframes albumMark{0%{opacity:.88;transform:scale(.63)}100%{opacity:0;transform:scale(1.25)}}
 @keyframes albumBreath{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
 @keyframes album2{0%,45%{opacity:1;transform:none}49.8%,96%{opacity:0;transform:translateY(-5px)}96.1%{opacity:0;transform:translateY(5px)}100%{opacity:1;transform:none}}
 @keyframes album3{0%,30.4%{opacity:1;transform:none}33.2%,97%{opacity:0;transform:translateY(-5px)}97.1%{opacity:0;transform:translateY(5px)}100%{opacity:1;transform:none}}
 @media (prefers-reduced-motion:reduce){
  .albumIntro,.albumOpen,.albumInk,.albumMark,.albumTurn,.albumHover,.albumTone,.gxThank,.gxEqualGlide{animation:none!important}
  .albumMark,.albumOpen{opacity:0!important}
  .albumIntro{opacity:1}
 }
 `

 function draw(c,d,t,u){
  const {sid,T,bed,circle,panel,path,line,group,a,b,ink,scoreInk,paper,paint,mini,cv,mv,gv,ov}=u
  const f=atlas60.pref(c),fx=mx.props(c),still=mini||c.motion==='None'||fx.intensity==='Off'
  const run=!still&&fx.idle==='On',event=!still&&d.n>0
  const soft=c.pack===1||c.pack===6&&c.world===2||ov===2,r=soft?32:cv===3||mv===1||c.pack===6&&c.world===4?0:10
  const hline=(x,y,z,tone)=>panel(x,y,z,4,tone,2)
  if(t.kind==='legend'){
   const left=(f.showTarget==='Before the action'?Number(f.threshold).toLocaleString('en-GB')+' ':'')+c.label
   const right=f.after+(f.showTarget==='After the message'?' '+Number(f.threshold).toLocaleString('en-GB'):'')
   const stack=f.line==='Stacked',ticket=f.line==='Ticket',face=gxFonts[c.font]||gxFonts.Sans
   const bias=({'Balanced':0,'Left wording':44,'Right wording':-30})[f.emphasis]
   const pos=stack?320:ticket?264+bias:(left.length>8?276:238)+bias
   const spaceL=stack?525:pos-(ticket?122:82),spaceR=stack?542:548-pos
   function lines(str,space){
    const words=String(str).trim().split(/\s+/),a=['']
    const z=stack?33:31
    gxMeasure.font='750 '+z+'px '+face
    for(let word of words){
     let k=a.length-1,whole=(a[k]+' '+word).trim()
     if(gxMeasure.measureText(whole).width<=space*1.12){a[k]=whole;continue}
     if(a[k])a.push('')
     for(const ch of Array.from(word)){
      const i=a.length-1
      if(gxMeasure.measureText(a[i]+ch).width>space*1.12&&a[i])a.push(ch)
      else a[i]+=ch
     }
    }
    return a
   }
   const l=lines(left,spaceL),rr=lines(right,spaceR)
   const band=Math.max(l.length,rr.length),steps=stack?Math.max(0,band-1)*68:0
   const h=stack?192+steps:Math.max(ticket?142:106,40+band*35)
   const typeset=(value,x,y,w,col,size,align='start')=>value.map((s,i)=>T(x,y+((i-(value.length-1)/2)*35)+(value.length===1?14:10),s,value.length>1?31:size,w,align,col)).join('')
   const mark=t.id==='likeEquals'?path('M0 20 C-38 0 -20 -24 -8 -16L0 -9L8 -16C20 -24 38 0 0 20Z',a):line('M-22 1H-7M-14.5 -7V9M-5 16Q4 -1 18 16M1 -7A6 6 0 1 1 13 -7A6 6 0 1 1 1 -7',scoreInk,5)
   const badge=group(pos,h/2,1,`<g class="gxThank">${panel(-31,-24,62,48,a,r?Math.min(r,22):0,.18)+hline(-17,-7,34,scoreInk)+hline(-17,4,34,scoreInk)}</g>`)
   let body=bed(0,0,640,h,true)
   if(stack){
    body+=typeset(l,320,h/4-5,spaceL,scoreInk,48,'middle')+typeset(rr,320,h*.75+6,spaceR,ink,47,'middle')+
     `<g class="${run?'gxEqualGlide':''}">${hline(97,h/2-1,155,paint)+hline(388,h/2-1,155,paint)}</g>`
   }else{
    if(ticket)body+=group(55,h/2,1.06,mark)+line('M33 24H84M33 '+(h-24)+'H84',a,4)
    body+=typeset(l,ticket?88:42,h/2,spaceL,scoreInk,40)
     +typeset(rr,pos+45,h/2,spaceR,ink,39)
    if(ticket)body+=`<g class="${run?'gxEqualGlide':''}">${line('M'+pos+' 15v19M'+pos+' '+(h-34)+'v19',a,4)}</g>`
   }
   return {h,html:body+`<g data-callout="${t.id}" class="${event?'albumTone':''}">${badge}</g>`}
  }
  if(c.privateCheck93&&(!d.album?.verified||!d.album?.rows?.length))return {h:92,html:''}
  const state=d.album||sample(),all=state.rows,done=all.filter(r=>r.done).length,count=all.length,
        order=all.slice(state.first).concat(all.slice(0,state.first)),text=f.albumLayout==='Text only',
        digits=f.counter==='Show',h=text?92:234,
        hold=state.at?Math.max(0,Math.max(f.hold,.74)-(Date.now()-state.at)/1000):0
  const remain=order.filter(r=>f.cycle==='All gifts'||!r.done)
  if(!remain.length)remain.push(...order)
  const special=order.find(r=>r.id===state.unlock)
  const intro=special&&hold>0&&f.cycle!=='All gifts'&&remain.length!==count
  const upper=s=>f.typeStyle==='UPPERCASE'?s.toUpperCase():s
  const countInk=digits?T(592,text?60:55,done+' / '+count,text?34:32,110,'end',scoreInk):''
  const label=done===count?'All collected':c.label
  let base=bed(0,0,640,h,true)+countInk+(!text?`<defs><filter id="${sid}grey105" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/></filter></defs>`:'')
  if(!text){
   base+=T(207,55,upper(label),30,digits?258:380,'start',ink)
   if(count>18)base+=panel(207,178,375,10,ink,5,.17)+(done?panel(207,178,375*done/count,10,paint,5):'')
   else all.forEach((row,j)=>{
    const width=383/count
    base+=panel(207+j*width,178,width-8,10,ink,5,.17)+(row.done?panel(207+j*width,178,width-8,10,paint,5):'')
   })
  }
  const layer=(row,key,solo=false)=>{
   const src=giftIcons.get(row.id)?.data60
   const unlocked=row.done,cue=!state.suppress&&unlocked&&row.id===state.unlock&&event&&Date.now()-state.at<1650&&key<=0
   const tag=unlocked?'Collected':row.target?row.progress+' / '+row.target:'Missing',name=upper(row.name)
   const area=digits?426:552
   let display=''
   if(text){
    const title=cue?'Received':unlocked&&done!==count?'Collected':label
    display=T(44,58,upper(title),30,175,'start',scoreInk)+line('M239 26V66',a,4)+T(263,60,name,39,area-213,'start',ink)
   }else{
    const alt=T(111,136,name.slice(0,1),58,80,'middle',ink)
    const actual=src&&/^data:image\/webp;base64,/.test(src)?`<image href="${src}" x="41" y="44" width="138" height="138" preserveAspectRatio="xMidYMid meet"/>`:alt
    const mat=panel(29,31,159,170,a,r,.14)+panel(33,35,151,162,paper,r,.55)
    const shimmer=cue?`<g class="albumMark"><circle cx="110" cy="116" r="68" stroke="${a}" stroke-width="7" fill="none"/></g>`:''
    display=mat+shimmer+`<g class="${run?'albumHover':''}"><g filter="${unlocked?'none':'url(#'+sid+'grey105)'}" class="albumInk ${unlocked?'':'albumLocked'}">${actual}</g></g>`+
      T(207,115,name,53,375,'start',ink)+
      T(236,158,upper(tag),27,321,'start',scoreInk)+
      (unlocked?line('M209 147l6 6 12 -14',scoreInk,5):path('M211 145v-4a6 6 0 1 1 12 0v4M209 145h16v13h-16Z','none',`stroke="${ink}" stroke-width="3"`))
   }
   if(state.verified)return `<g data-album-key="${row.id}" data-collected="${+unlocked}" class="${cue?'albumCue':run?'albumArrival':''}">${display}</g>`
   const delay=hold+Math.max(0,key)*f.seconds
   const move=run&&!state.verified&&!solo&&remain.length>1
   return `<g data-album-key="${row.id}" data-collected="${+unlocked}" class="${cue?'albumCue ':''}${move?'albumTurn ':''}${key<=0?'albumFirst ':''}${solo?'albumIntro ':''}${intro&&!solo&&key===0?'albumOpen':''}" style="--cycleAlbum:album${remain.length};--roundAlbum:${f.seconds*remain.length}s;--delayAlbum:${delay}s;--holdAlbum:${hold}s">${display}</g>`
  }
  if(state.verified)base+=layer(order[0],0)
  else if(run&&intro){
   base+=layer(special,-1,true)
  }
  if(!state.verified&&!run)base+=layer(intro?special:remain[0],0)
  else if(!state.verified)base+=remain.map((row,j)=>layer(row,j)).join('')
  return {h,html:`<g data-gallery-view="${text?'text':'cards'}" data-album-progress="${done}/${count}">${base}</g>`}
 }
 const sheet=document.createElement("style");sheet.textContent=css;document.head.appendChild(sheet)
 return {draw,sample,update,play,seed,fields,testBar,note,css,ids}
})()
