/* Local rule artwork · Files stay out of the saved rule JSON, copied link
   and network transport. New revisions are committed before old bytes are retired. */
const gxPictures=(()=>{
 'use strict'
 const MAX=5*1024*1024,types=['image/jpeg','image/png','image/webp','image/gif']
 const trouble='Picture storage unavailable. Check free space and site permissions.'
 const missing='Picture missing on this device. Attach it again or remove the picture.'
 const unsafe='Choose a valid JPEG, PNG, still WebP or GIF up to 5 MB.'
 const large='Use a smaller image. Photos support 3072 px per side and 7 MP. GIFs support 1280 px per side, 96 frames and 40 MP combined.'
 function fail(message=unsafe){throw Error(message)}
 const match=(b,i,s)=>i>=0&&i+s.length<=b.length&&[...s].every((x,j)=>b[i+j]===x.charCodeAt(0))
 const dim=(w,h,animated=false)=>{
  if(!w||!h)fail()
  if(Math.max(w,h)>(animated?1280:3072)||w*h>(animated?1600000:7000000))fail(large)
 }
 function parseGif(bytes,v){
  // Retain the palette, image descriptors and timing. Keep no comments,
  // plain text, application data or trailing content from an upload.
  const w=v.getUint16(6,true),h=v.getUint16(8,true)
  dim(w,h,true)
  const table=flag=>flag&128?3*(2<<(flag&7)):0
  let pos=13+table(bytes[10]),count=0,blocks=0,iterations=null,gce,first=[]
  const data=[bytes.subarray(0,pos)]
  const next=()=>{
   while(pos<bytes.length){
    const length=bytes[pos++]
    if(++blocks>160000)fail(large)
    if(!length)return
    pos+=length
   }
   fail()
  }
  while(pos<bytes.length){
   const start=pos,kind=bytes[pos++]
   if(kind===59){
    if(!count||pos!==bytes.length)fail()
    const end=new Uint8Array([59])
    // Write a constant loop marker instead of forwarding application bytes.
    if(iterations!=null)data.splice(1,0,new Uint8Array([33,255,11,78,69,84,83,67,65,80,69,50,46,48,3,1,iterations&255,iterations>>8,0]))
    return {w,h,count,first:new Blob([...first,end],{type:types[3]}),gif:new Blob([...data,end],{type:types[3]})}
   }
   if(kind===33){
    const code=bytes[pos++]
    if(code===249){
     if(bytes[pos]!==4||bytes[pos+5]!==0)fail()
     gce=bytes.slice(start,pos+6);pos+=6
     const ms=gce[4]+256*gce[5]
     if(ms<4)gce[4]=4
    }else{
     if(code===255&&bytes[pos]===11&&match(bytes,pos+1,'NETSCAPE2.0')&&bytes[pos+12]===3&&bytes[pos+13]===1)iterations=v.getUint16(pos+14,true)
     next()
    }
    continue
   }
   if(kind!==44||pos+9>=bytes.length)fail()
   const x=v.getUint16(pos,true),y=v.getUint16(pos+2,true),a=v.getUint16(pos+4,true),b=v.getUint16(pos+6,true)
   if(!a||!b||x+a>w||y+b>h)fail()
   pos+=9+table(bytes[pos+8])
   if(!bytes[pos]||bytes[pos]>8)fail()
   pos++;next()
   if(++count>96||count*w*h>40000000)fail(large)
   if(gce)data.push(gce)
   gce=null;data.push(bytes.subarray(start,pos))
   if(count===1)first=data.slice()
  }
  fail()
 }
 function header(b,type){
  const n=b.length
  if(n<28||n>MAX)fail()
  const v=new DataView(b.buffer,b.byteOffset,b.byteLength)
  if(type===types[3]&&(match(b,0,'GIF89a')||match(b,0,'GIF87a')))return parseGif(b,v)
  if(type===types[1]&&match(b,0,'\x89PNG\r\n\x1a\n')&&match(b,12,'IHDR')&&v.getUint32(8)===13){
   const w=v.getUint32(16),h=v.getUint32(20);dim(w,h)
   let i=8
   for(;i<=n-12;){
    const size=v.getUint32(i)
    if(match(b,i+4,'acTL'))fail('For animation use a GIF. Animated PNG and WebP are unsupported.')
    if(match(b,i+4,'IEND')&&i+12===n&&size===0)return {w,h}
    i+=12+size
   }
  }
  if(type===types[2]&&match(b,0,'RIFF')&&match(b,8,'WEBP')&&v.getUint32(4,true)+8===n){
   let w=0,h=0,sw=0,sh=0
   for(let i=12;i+8<=n;){
    const size=v.getUint32(i+4,true),j=i+8
    if(j+size>n)fail()
    if(match(b,i,'ANIM')||match(b,i,'ANMF')||match(b,i,'VP8X')&&(b[j]&2))fail('For animation use a GIF. Animated WebP is unsupported.')
    if(match(b,i,'VP8X')){
     sw=1+v.getUint16(j+4,true)+b[j+6]*65536;sh=1+v.getUint16(j+7,true)+b[j+9]*65536;dim(sw,sh)
    }
    if(match(b,i,'VP8L')&&b[j]===47){
     const bits=v.getUint32(j+1,true)
     w=1+(bits&16383);h=1+((bits>>>14)&16383);dim(w,h)
    }
    if(match(b,i,'VP8 ')&&match(b,j+3,'\x9d\x01\x2a')){
     w=v.getUint16(j+6,true)&16383;h=v.getUint16(j+8,true)&16383;dim(w,h)
    }
    i=j+size+(size%2)
   }
   if(w&&h&&(!sw||sw===w&&sh===h))return {w,h}
  }
  if(type===types[0]&&b[0]===255&&b[1]===216&&b[n-2]===255&&b[n-1]===217){
   for(let i=2;i+8<n;){
    if(b[i++]!==255)break
    while(b[i]===255)i++
    const m=b[i++],len=v.getUint16(i)
    if(len<2||i+len>n||m===218)break
    if([192,193,194].includes(m)){
     const h=v.getUint16(i+3),w=v.getUint16(i+5);dim(w,h);return {w,h}
    }
    i+=len
   }
  }
  fail()
 }
 async function decode(file){
  if(!types.includes(file.type)||!file.size||file.size>MAX)fail()
  const bytes=new Uint8Array(await file.arrayBuffer()),info=header(bytes,file.type)
  const img=new Image(),uri=URL.createObjectURL(info.first||file)
  const canvas=document.createElement('canvas')
  let timeout
  try{
   img.src=uri
   await Promise.race([img.decode(),new Promise((_,no)=>{timeout=setTimeout(()=>no(Error(unsafe)),8000)})])
   const x=img.naturalWidth,y=img.naturalHeight
   dim(x,y,!!info.gif)
   if(x*y!==info.w*info.h)fail()
   const ratio=Math.min(1,1440/Math.max(x,y))
   canvas.width=Math.max(1,Math.round(x*ratio));canvas.height=Math.max(1,Math.round(y*ratio))
   const ctx=canvas.getContext('2d')
   ctx.imageSmoothingQuality='high'
   ctx.drawImage(img,0,0,canvas.width,canvas.height)
   const poster=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.94))
   if(!poster||!types.includes(poster.type)||poster.size>MAX)fail(large)
   return {poster,gif:info.count>1?info.gif:null,w:canvas.width,h:canvas.height,frames:info.count||1}
  }finally{clearTimeout(timeout);img.removeAttribute('src');URL.revokeObjectURL(uri);canvas.width=canvas.height=1}
 }

 const key=r=>[r.id,r.photoVersion]
 const cache=new Map(),status=new Map()
 const store=(op,r,file)=>new Promise((resolve,reject)=>{
  let db,done=false,tx,value
  function stop(){
   if(done)return
   done=true;clearTimeout(timeout)
   try{tx?.abort()}catch{}
   db?.close();reject(Error(trouble))
  }
  const timeout=setTimeout(stop,7000)
  try{
   const open=indexedDB.open('goatix-alert-pictures-v1',1)
   open.onupgradeneeded=()=>open.result.createObjectStore('pictures')
   open.onblocked=open.onerror=stop
   open.onsuccess=()=>{
    db=open.result;db.onversionchange=()=>db.close()
    if(done){db.close();return}
    try{
     tx=db.transaction('pictures',op==='add'||op==='delete'?'readwrite':'readonly')
     const table=tx.objectStore('pictures')
     const q=op==='add'?table.add(file,key(r)):op==='getAllKeys'?table.getAllKeys():table[op](key(r))
     q.onsuccess=()=>value=q.result
     tx.onabort=tx.onerror=stop
     tx.oncomplete=()=>{if(!done){clearTimeout(timeout);done=true;db.close();resolve(value)}}
    }catch{stop()}
   }
  }catch{stop()}
 })
 const id=r=>JSON.stringify(key(r))
 // Byte records also work in WebKit stores that reject Blob values.
 const packet=async blob=>blob&&({bytes:await blob.arrayBuffer(),type:blob.type})
 function unpack(part){
  if(part==null)return null
  if(!(part.bytes instanceof ArrayBuffer)||part.bytes.byteLength>MAX||!part.bytes.byteLength||!types.includes(part.type))fail(missing)
  return new Blob([part.bytes],{type:part.type})
 }
 const encode=async blob=>{
  if(!(blob instanceof Blob)||blob.size>MAX||!blob.size||!types.includes(blob.type))fail(missing)
  const url=await new Promise((ok,bad)=>{
   const rd=new FileReader()
   rd.onload=()=>ok(rd.result);rd.onerror=()=>bad(Error(missing));rd.readAsDataURL(blob)
  })
  if(!/^data:image\/(png|webp|jpeg|gif);base64,/.test(url))fail(missing)
  return url
 }
 async function visual(raw){
  if(!raw||raw.poster?.type==='image/gif'||raw.gif&&raw.gif.type!=='image/gif')fail(missing)
  const {w,h,frames}=raw
  if(![w,h,frames].every(n=>Number.isInteger(n)&&n>0)||w>1440||h>1440||frames>96)fail(missing)
  return {raw,w,h,frames,still:await encode(raw.poster),image:raw.gif?await encode(raw.gif):''}
 }
 function refresh(r,msg){
  const node=$('picStatus'+rules.findIndex(o=>o.id===r.id&&r.photoVersion===o.photoVersion))
  if(node){node.textContent=msg;node.classList.toggle('warn',msg!==saved)}
  status.set(id(r),msg)
 }
 const saved='Picture saved on this device'
 const label=r=>status.get(id(r))||'Checking local picture…'
 async function restore(){
  const known=rules.filter(r=>r.photoVersion)
  if(!known.length)return
  try{
   const keys=new Set((await store('getAllKeys')).map(k=>JSON.stringify(k)))
   for(const r of known)refresh(r,keys.has(id(r))?saved:missing)
  }catch{for(const r of known)refresh(r,trouble)}
 }
 function keep(r,o){
  if(!r?.photoVersion||!o)return
  if(cache.size>=2)cache.delete(cache.keys().next().value)
  cache.set(id(r),o);refresh(r,saved)
 }
 async function read(r){
  if(!r?.photoVersion)return null
  if(cache.has(id(r)))return cache.get(id(r))
  try{
   const record=await store('get',r)
   if(!record)fail(missing)
   const result=await visual({...record,poster:unpack(record.poster),gif:unpack(record.gif)})
   keep(r,result);return result
  }catch(e){refresh(r,e.message===trouble?trouble:missing);return null}
 }
 async function drop(r){
  if(!r?.photoVersion)return
  cache.delete(id(r));status.delete(id(r))
  try{await store('delete',r)}
  catch{toast('The old picture could not be removed from local storage. Check site permissions.')}
 }
 async function save(r,o){
  r.photoVersion=crypto.randomUUID()
  await store('add',r,{...o.raw,poster:await packet(o.raw.poster),gif:await packet(o.raw.gif)})
  keep(r,o)
 }
 async function copy(r,next){
  const image=await read(r)
  if(!image)fail(label(r))
  await save(next,image)
 }
 let draft=null,sequence=0
 function clear(){draft=null;sequence++}
 function busy(){return !!draft?.loading}
 function changed(d,info){
  if(draft!==d)return
  d.info=info
  const node=$('localPicInfo'),ctl=$('localPicBtns')
  if(node)node.textContent=info
  if(ctl)ctl.innerHTML=buttons()
  const el=$('picDrop')
  if(el)el.disabled=busy()
  if($('rxTitle')&&$('rxCanvas'))rx.preview()
 }
 async function begin(r){
  const d=draft={seq:++sequence,old:r?.photoVersion?r:null,value:null,undo:null,loading:!!r?.photoVersion,dirty:false,info:r?.photoVersion?'Reading the saved picture…':'Optional. Use a photo or GIF you have permission to display.'}
  if(!d.old)return
  const o=await read(r)
  if(draft!==d)return
  d.loading=false;d.value=o;d.incomplete=!o
  changed(d,o?saved:label(r))
 }
 async function attach(input){
  const d=draft,file=input.files[0]
  input.value=''
  if(!d||d.loading||!file)return
  d.loading=true
  changed(d,'Checking the file…')
  let message
  try{
   const o=await visual(await decode(file))
   if(draft!==d)return
   d.undo={value:d.value,dirty:d.dirty,incomplete:d.incomplete}
   d.value=o;d.dirty=true;d.incomplete=false
   message=(o.image?'Animated GIF · '+o.frames+' frames':'Photo')+' · '+o.w+' × '+o.h+' · Save the rule to keep it.'
  }catch(e){message=[unsafe,large].includes(e.message)||e.message?.startsWith('For animation')?e.message:unsafe}
  if(draft!==d)return
  d.loading=false;changed(d,message)
 }
 function remove(undo=false){
  const d=draft
  if(!d||d.loading)return
  if(undo){
   if(!d.undo)return
   Object.assign(d,d.undo);d.undo=null
   changed(d,d.incomplete?missing:d.value?'Picture restored.':'Attachment cancelled.');return
  }
  d.undo={value:d.value,dirty:d.dirty,incomplete:d.incomplete}
  d.value=null;d.dirty=true;d.incomplete=false;changed(d,'Picture removed from the draft. Save to confirm.')
 }
 function ready(r){
  if(!r.acts.includes(0))return ''
  return draft?.loading?'Wait for the picture to finish loading.':draft?.incomplete?draft.info||missing:''
 }
 async function stage(r,old){
  if(!r.acts.includes(0)||!draft)return
  const reason=ready(r)
  if(reason)fail(reason)
  if(!draft.dirty){
   if(old?.photoVersion)r.photoVersion=old.photoVersion
   return
  }
  if(!draft.value)return
  const d=draft,o=d.value
  await save(r,o)
  if(draft!==d||o!==draft.value){await drop(r);fail('The draft changed. Try again.')}
 }
 async function discard(r,old){if(r?.photoVersion!==old?.photoVersion)await drop(r)}
 const current=r=>(r?.draft31||!r?.id)?draft?.value:r.photoVersion?cache.get(id(r)):null
 const ticket=()=>draft?.seq

 const spots=['Above','Below','Left','Right'],masks=['Original','Rounded','Circle'],wraps=['Automatic','Short lines','One line'],arrivals=['Together','Picture first','Text first']
 function preferences(c,pick,num,o){
  pick('photoPlace',spots,spots[0]);pick('photoShape',masks,masks[0]);pick('captionWrap',wraps,wraps[0]);pick('photoBeat',arrivals,arrivals[0])
  c.photoSize=Math.round(num(o.photoSize,86,360,186))
 }
 function buttons(){
  const pic=draft?.value
  if(!draft||busy())return ''
  return (pic?`<img alt="Attached illustration" width="62" height="62" src="${pic.still}" style="object-fit:contain;background:#171d2a;border-radius:.8rem"/>`:'')+
   (pic||draft.incomplete?'<button type="button" onclick="gxPictures.remove()">Remove picture</button>':'')+
   (draft.undo?'<button type="button" onclick="gxPictures.remove(true)">Undo</button>':'')
 }
 function ui(c,sel,range){
  return `<details id="photoLayer" ${draft?.value||draft?.old?'open':''}>
   <summary>Photo or animated GIF</summary>
   <label for="picDrop">Your own JPEG, PNG, WebP or GIF · up to 5 MB</label>
   <input id="picDrop" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onchange="gxPictures.attach(this)" ${busy()?'disabled':''}>
   <small role="status" id="localPicInfo">${esc(draft?.info||'Only use artwork you are allowed to display.')}</small>
   <div id="localPicBtns" class="row">${buttons()}</div>
   <div class="rxPair">${sel('photoPlace','Picture position',spots)}${sel('photoShape','Image frame',masks)}${range('photoSize','Image size',86,360)}${sel('photoBeat','Arrival',arrivals)}</div>
   <small>Local to this profile. Preview uses a still. Test shows motion. An exported sample embeds the picture. The companion does not receive uploads.</small>
  </details>`
 }
 function tokensUI(){
  return `<small>Insert into the message</small><div class="row" id="tags110">${['viewer','gift','count'].map(t=>`<button type="button" data-trigger145="${t}" onclick="gxPictures.insert('${t}')">{${t}}</button>`).join('')}<button type="button" id="levelToken145" hidden onclick="gxPictures.insert('level')">{level}</button></div><small id="tagHelp145">Gift and count use the triggering event. Example names appear only in rehearsal.</small>`
 }
 function insert(tag){
  const el=$('response')
  if(!el||!['viewer','gift','count','level'].includes(tag)||tag==='level'&&$('levelToken145')?.hidden)return
  const start=el.selectionStart??el.value.length,end=el.selectionEnd??start
  if(el.value.length-(end-start)+tag.length+2>el.maxLength)return toast('Shorten the message first.')
  el.setRangeText('{'+tag+'}',start,end,'end');el.focus()
  el.dispatchEvent(new Event('input',{bubbles:true}))
 }
 const css=`
 #picDrop{width:100%;max-width:100%;padding:.54rem;min-width:0}
 #picDrop::file-selector-button{border:1px solid #77dee3;border-radius:8px;color:#b9f4f7;background:#132532;padding:.52rem;margin-right:.5rem}
 #photoLayer,#localPicInfo,#localPicBtns{min-width:0;max-width:100%;overflow-wrap:anywhere}
 #photoLayer[open] summary{margin-bottom:12px}
 #photoLayer .rxPair,#localPicBtns,#tags110{margin:10px 0}
 #tags110{display:flex;flex-wrap:wrap;gap:7px}
 #tags110 button{font-family:ui-monospace,monospace;font-size:.82rem;min-height:40px}
 .gxMediaIn,.gxMediaType{transform-origin:50% 50%;transform-box:fill-box}
 .rxOut[data-mx=Off] .rxPlay{animation:rxStill var(--time) both}
 @media(prefers-reduced-motion:no-preference){
  @keyframes gxMediaSet{from{opacity:0;transform:translateY(-7%) scale(.91)}76%{opacity:1;transform:scale(1.03)}to{transform:none}}
  .rxPlay .gxMediaIn{animation:gxMediaSet .34s cubic-bezier(.22,.78,.36,1) both}
  .rxPlay [data-order="Picture first"] .gxMediaType,.rxPlay [data-order="Text first"] .gxMediaIn{animation:gxMediaSet .32s .13s cubic-bezier(.22,.78,.36,1) both}
 }
 .rxOut[data-mx=Off] :is(.gxMediaIn,.gxMediaType){animation:none!important}
 `
 let count=0
 function join(r,c,art,play){
  const obj=current(r)
  if(!obj)return art
  const size=c.photoSize,side=c.photoPlace==='Left'||c.photoPlace==='Right',lead=c.photoPlace==='Left'||c.photoPlace==='Above'
  const d=side?Math.min(size,310):size,pad=7
  const h=Number(art.h),W=side?640+d+pad:640,H=side?Math.max(h,d):h+d+pad
  const x=side?lead?0:640+pad:(640-d)/2,y=side?(H-d)/2:lead?0:h+pad
  const x2=side&&lead?d+pad:0,y2=side?(H-h)/2:lead?d+pad:0
  const uid='gxi'+ ++count,cut=c.photoShape!=='Original',radius=c.photoShape==='Rounded'?Math.round(d*.17):d/2
  const top=art.svg.indexOf('>'),native=art.svg.slice(0,top).match(/viewBox="0 0 ([0-9.]+) /)
  if(!native||!Number(native[1]))return art
  const inner=art.svg.slice(top+1,-6),group=art.svg.slice(0,top).match(/\bclass="([a-zA-Z0-9 _-]+)"/)?.[1]||'castAlert'
  const motion=play&&obj.image&&c.intensity!=='Off'
  const draw=(url,cl)=>`<image class="${cl}" x="0" y="0" width="${d}" height="${d}" href="${url}" preserveAspectRatio="xMidYMid ${cut?'slice':'meet'}"/>`
  const pic=motion?draw(obj.image,'gxMotionImage')+draw(obj.still,'gxPoster'):draw(obj.still,'gxMediaStill')
  const rect=`<rect x="2" y="2" width="${d-4}" height="${d-4}" rx="${radius}"/>`
  const mark=cut?`<defs><clipPath id="${uid}">${rect}</clipPath></defs><g clip-path="url(#${uid})">${pic}</g><g fill="none" stroke="${safeColour(c.primary)}" stroke-width="4">${rect}</g>`:pic
  return {h:H*640/W,svg:`<svg xmlns="http://www.w3.org/2000/svg" class="${group}" data-order="${c.photoBeat}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Custom alert"><g transform="translate(${x2} ${y2}) scale(${640/Number(native[1])})"><g class="gxMediaType">${inner}</g></g><g transform="translate(${x} ${y})"><g class="gxMediaIn">${mark}</g></g></svg>`}
 }
 function wrap(c,width){return c.captionWrap==='One line'?Infinity:c.captionWrap==='Short lines'?width*.67:width}
 return {decode,preferences,ui,tokensUI,insert,attach,remove,begin,clear,ready,busy,read,current,restore,ticket,label,missing,copy,drop,stage,discard,css,join,wrap,wraps}
})()


/* Two opt-in Join templates. Each uses its own typed practice evidence.
   Neither can open a live channel in this build. */
const entry145=(()=>{
 'use strict'
 const tiers=[10,20,30,40,50],all=()=>({min:10,enabled:[...tiers]})
 const range=n=>n===50?'50':n+'–'+(n+9)
 // No inferred memberships. This adapter accepts practice fixtures scoped to
 // the synthetic room only. Live metadata requires a separate authenticated
 // server adapter confirming current creator, user and native join provenance.
 const club=r=>r?.event==='Join'&&Object.prototype.hasOwnProperty.call(r,'club146')
 const gifter=r=>r?.event==='Join'&&Object.prototype.hasOwnProperty.call(r,'entrance145')
 const active=r=>club(r)||gifter(r)
 const badgeTitle=r=>club(r)?'Fan Club':'Gifter'
 const tier=n=>Number.isInteger(n)&&n>=10&&n<=50?Math.floor(n/10)*10:0
 const setup=r=>{
  const x=club(r)?r.club146:r?.entrance145
  return {min:tiers.includes(x?.min)?x.min:0,enabled:tiers.filter(n=>Array.isArray(x?.enabled)&&x.enabled.includes(n))}
 }
 const permitted=(c,n)=>c.min&&tier(n)>=c.min&&c.enabled.includes(tier(n))
 const allowed=r=>tiers.filter(n=>permitted(setup(r),n))
 const describe=r=>active(r)?badgeTitle(r)+' level '+(allowed(r).map(range).join(', ')||'· no active tiers'):''
 const rehearsals=new WeakSet(),portraits=new WeakMap(),clubs=new WeakMap()
 function fixture(e,avatar){
  if(e?.event==='Join'){
   rehearsals.add(e)
   if(avatar instanceof Blob&&avatar.size<=360000&&/^image\/(png|jpeg|webp)$/.test(avatar.type))portraits.set(e,avatar)
  }
  return e
 }
 function member(e,x){
  clubs.delete(e)
  if(!rehearsals.has(e)||e.event!=='Join'||!x||x.schema!=='goatix.practice.club.v1'||x.creator!=='practice-room'||x.status!=='active'||x.viewer!==e.user||!tier(x.level))return e
  clubs.set(e,Object.freeze({schema:x.schema,creator:x.creator,status:x.status,viewer:x.viewer,level:x.level}))
  return e
 }
 function clubFixture(e,n,avatar){
  return member(fixture(e,avatar),{schema:'goatix.practice.club.v1',creator:'practice-room',status:'active',viewer:e.user,level:n})
 }
 const portrait=e=>portraits.get(e)
 function place(root,e){
  const face=root?.querySelector('[data-visitor145] [data-face71]'),blob=portrait(e)
  if(face&&blob)return broadcast71.placePhoto(face,blob)
  return false
 }
 const level=(r,e)=>club(r)?(clubs.get(e)?.viewer===e.user?clubs.get(e)?.level:undefined):e?.gifterLevel
 const known=(e,r)=>e?.event==='Join'&&rehearsals.has(e)&&!!tier(level(r,e))&&typeof e.user==='string'&&!!e.user.trim()&&e.user.length<=80
 function gate(r,e){
  if(!active(r))return ''
  if(club(r)&&gifter(r))return 'choose one entrance type per rule'
  if(!known(e,r))return club(r)?'requires an active member of this Fan Club with an explicit level from 10 to 50':'requires a gifter level from 10 to 50'
  const c=setup(r),n=level(r,e),label=club(r)?'Fan Club':'gifter'
  return !c.min||n<c.min?'below minimum '+label+' level':permitted(c,n)?'':label+' tier off'
 }
 // Each enabled family may independently match once per join. The closest
 // qualifying minimum wins, with stable rule order for equal minima.
 function winner(e,isClub=false){
  if(e?.event!=='Join')return null
  let best=null
  for(const r of rules)if(active(r)&&club(r)===isClub&&r.on&&r.acts.includes(0)&&(r.role==='Everyone'||r.role===e.viewer)&&!gate(r,e)){
   if(!best||setup(r).min>setup(best).min)best=r
  }
  return best
 }
 const winners=e=>new Set([winner(e),winner(e,true)].filter(Boolean))
 function eligibleError(r){
  return active(r)&&!allowed(r).length?'Enable at least one tier at or above your minimum.':active(r)&&!r.acts.includes(0)?'Keep Show alert on for the '+badgeTitle(r)+' entrance.':''
 }
 function sample(r,e){
  if(!active(r))return e
  const select=r.id&&$('sample145-'+rules.indexOf(r))
  const n=select?Number(select.value):r.id&&!r.draft31?allowed(r).at(-1)||0:chosen
  return club(r)?clubFixture({...e},n):fixture({...e,gifterLevel:n})
 }
 function receive(r,e){
  if(!active(r))return !e.club146
  if(!sources71.practice()||typeof e.user!=='string'||e.user.length>80||!e.user.trim()||
     (r.role!=='Everyone'&&r.role!==e.viewer)||club(r)!==!!e.club146)return false
  fixture(e,e.avatar145)
  if(club(r))member(e,e.club146)
  return !gate(r,e)
 }
 function payload(r,e){
  if(!active(r)||gate(r,e))return {}
  return club(r)?{club146:clubs.get(e),avatar145:portrait(e)}:{gifterLevel:e.gifterLevel,avatar145:portrait(e)}
 }

 // Original medallion silhouettes, flanks and top pieces. All contours share
 // one tabular number aperture so changing a level cannot move the title.
 const styles={
  '1-1':['petal-window','M-46-28Q-46-39-35-39H35Q46-39 46-28V26Q46 36 35 36H5L-9 47L-8 36H-35Q-46 36-46 25Z','bubble','bow'],
  '1-2':['cloud','M-41 26C-63 14-58-10-45-15Q-47-38-21-37Q-5-54 15-40Q40-45 44-21C66-8 58 21 43 26Q28 47 8 37Q-9 51-24 37Q-38 38-41 26Z','fluff','heart'],
  '1-3':['candy','M-46-26H-38V-34H-28V-42H-8V-34H8V-42H28V-34H38V-26H46V19H38V27H29V35H14V43H-14V35H-29V27H-38V19H-46Z','bit','bits'],
  '1-4':['star','M0-48L23-33L45-30L44-5L51 14L32 32L0 44L-32 32L-51 14L-44-5L-45-30L-23-33Z','flares','gem'],
  '2-1':['terminal','M-44-34H-38V-40H38V-34H44V34H38V40H-38V34H-44Z','scan','prompt'],
  '2-2':['alloy','M-46-22L-27-40H38L46-32V18L25 40H-39L-46 33Z','blade','pins'],
  '2-3':['carbon','M0-45A45 45 0 1 1 0 45A45 45 0 1 1 0-45Z','ticks','led'],
  '2-5':['glass','M0-43C39-43 44-37 44 0S39 43 0 43S-44 37-44 0S-39-43 0-43Z','air','stars'],
  '3-1':['arena','M0-43L47-30L41 16L26 32L0 48L-26 32L-41 16L-47-30Z','laurel','crown'],
  '3-2':['voltage','M-48-18L-28-37H49L42 20L24 38H-48Z','bolt','bolt'],
  '3-3':['titan','M-49-21L-30-40L30-40L49-21L42 18L26 34L0 43L-26 34L-42 18Z','rail','wedge'],
  '3-4':['signal','M-48-30L-37-39H22L29-32H46V30L35 40H-26L-32 34H-48Z','circuit','signal'],
  '4-1':['disk','M-45-34H-39V-40H39V-34H45V34H39V40H-39V34H-45Z','stars','spark'],
  '4-2':['sun','M-45 0Q-48-37-9-42Q41-43 46-10Q54 30 13 41Q-35 47-45 0Z','orbit','sun'],
  '4-3':['dusk','M0-47L41-29L46 10L32 34L0 46L-32 34L-46 10L-41-29Z','neon','moon'],
  '4-4':['ember','M-37-37H52L41 26L27 38H-52L-42-30Z','shard','flame'],
  '6-0':['exo','M-46-26L-30-42H30L46-26V24L26 41H-26L-46 24Z','clamp','antenna'],
  '6-1':['nova','M0-48L29-35L48-11L40 23L15 42L0 48L-15 42L-40 23L-48-11L-29-35Z','crystal','gem'],
  '6-2':['poppet','M-44 0C-56-44-17-42 0-41Q52-45 45 1C48 41 30 43 0 43Q-51 48-44 0Z','ears','paw'],
  '6-3':['crown','M-41-41H41Q49-19 40 14Q33 32 0 47Q-33 32-40 14Q-49-19-41-41Z','handles','crown'],
  '6-4':['pocket','M-47-34H-41V-40H41V-34H47V25H41V33H33V40H-41V34H-47Z','game','bits'],
  '7-0':['ranger','M-45-35L-31-42H46V17L28 36L-6 43L-45 27Z','clamp','signal'],
  '7-1':['prism','M-51-22L-21-42L40-36L50 19L6 43L-34 36Z','shard','gem'],
  '7-2':['arena','M-44-43H44V20Q41 34 0 44Q-41 34-44 20Z','laurel','wedge'],
  '7-3':['pop','M-45-28L-15-26L-8-43L39-36L51-10L45 32L21 31L15 44L-38 37L-48 16Z','bolt','bolt'],
  '7-4':['gravity','M0-44Q49-44 48 1Q48 37 0 44Q-48 37-48 1Q-49-44 0-44Z','orbit','moon'],
  '7-5':['tach','M-35-37H39Q51-37 47-15L38 26L16 41H-43Q-55 41-51 23Z','ticks','flame']
 }
 const archive={'1-0':'1-2','2-0':'2-3','2-4':'2-2','3-0':'3-3','4-0':'4-3','5-0':'6-4'}
 const path=(d,paint,pen='none',n=0,alpha=1)=>`<path d="${d}" fill="${paint}" stroke="${pen}" stroke-width="${n}" stroke-linejoin="round" opacity="${alpha}"/>`
 const line=(d,pen,n=2,o=1)=>path(d,'none',pen,n,o)
 const at=(x,y,body,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`
 const disc=(x,y,z,col,stroke='none',weight=0)=>`<circle cx="${x}" cy="${y}" r="${z}" fill="${col}" stroke="${stroke}" stroke-width="${weight}"/>`
 const loop=(cls,art)=>`<g class="${cls}">${art}</g>`
 const gleam=(x,y,r,c)=>at(x,y,path('M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10Z',c),r/10)
 const grad=(id,stops)=>`<linearGradient id="${id}" x2=".35" y2="1">${stops.map((v,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`
 const pair=part=>'<g transform="scale(-1 1)">'+part+'</g>'+part
 const mixing=(x,y,t)=>finish140.notice.mix(x,y,t)
 const contrast=(x,y)=>finish140.notice.readable(x,y)
 const sky='M0-15C-8-28-21-24-22-13C-23-3-9 7 0 14C10 7 23-3 22-13C21-24 8-28 0-15Z'
 const pixel='M-5-10H5V-5H10V5H5V10H-5V5H-10V-5H-5Z'
 // Right-facing positive and negative spaces around each silhouette.
 function flank(shape,rim,accent,shadow,light){
  const bar=(d,col=rim)=>path(d,col,shadow,1.6)
  switch(shape){
   case 'bubble':return bar('M38-24H67Q77-24 77-15V-1Q77 6 69 6H66L68 15L55 6H38Z')+disc(57,-9,3,light)+disc(68,-9,3,light)
   case 'fluff':return bar('M34-12Q47-26 58-14Q74-27 77-8C91-5 84 11 74 11L34 18Z')+line('M62-9Q69-16 74-8',light,3)+at(61,24,path(sky,accent),.43)
   case 'bit':return bar('M32-15H54V-23H79V-4H70V5H61V14H39Z')+path('M47-8H71V-15H62V1H47Z',light)+at(60,24,path(pixel,accent),.67)
   case 'flares':return bar('M32 8L85-32L72-2L49 13Z')+bar('M38 17L72 8L62 24L42 24Z',accent)+line('M54-3L78-25',light,2)
   case 'scan':return line('M39-16H55V-25H73M38 0H80M38 16H55V25H73',rim,3)+path('M70-28H78V-20H70ZM70 21H78V29H70Z',accent)
   case 'blade':return bar('M36 0L66-31H82L53 0H72L54 18H32Z')+line('M56-5L78-28',light,2)
   case 'ticks':return [0,1,2,3].map(i=>line('M'+(50+8*i)+' '+(-21+i*5)+'v'+(42-i*10),i?rim:accent,i?4:6)).join('')
   case 'air':return '<g stroke-linecap="round">'+line('M45 0H76',rim,6)+line('M48-10L67-16M48 10L67 16',accent,5)+'</g>'
   case 'laurel':return line('M32 31Q68 17 72-30',rim,4)+bar('M68-9Q63-30 81-40Q83-19 68-9M61 9Q68-10 83-10Q82 5 61 9M41 28Q51 14 72 14Q62 30 41 28')+path('M64-1Q69-18 53-29Q50-16 64-1M52 16Q61 0 50-9L44 3Z',rim)
   case 'bolt':return bar('M36-7L64-32H84L58-8H80L39 29L54 3H36Z')+path('M61-3H69L53 11Z',accent)
   case 'rail':return bar('M38-16L85-28L74-7L48 4H32Z')+bar('M41 8L69 0L61 16L43 19Z',accent)+line('M48-11L76-21',light)
   case 'circuit':return line('M35-4H59L77-25M36 5H77M34 12H55L69 26',rim,3)+disc(77,-25,4,light,rim,2)+disc(77,5,3,accent)+disc(69,26,4,accent)
   case 'stars':return at(62,-9,path(pixel,rim,shadow,1.4),1.35)+at(76,10,path(pixel,accent),.62)+at(53,22,path(pixel,light),.46)
   case 'orbit':return line('M35-16Q89-37 79-11Q74 2 27 22',shadow,10)+line('M35-16Q89-37 79-11Q74 2 27 22',rim,6)+disc(73,-25,6,accent,shadow,1.5)
   case 'neon':return line('M36-20L60-33L75-12L58 19L35 31',accent,6,.27)+line('M36-20L60-33L75-12L58 19L35 31',rim,2.6)+line('M49 0L81-14M46 13L77 1',light,2)
   case 'shard':return bar('M36-12L86-37L65-7L39 9Z')+path('M46 11L76-6L48 28Z',accent)+line('M52-16L84-36',light)
   case 'clamp':return bar('M38-20L57-29L77-7V18L62 30H44V15H55V-4L37-9Z')+path('M64-15H69V13L61 21H55L64 11Z',accent)+disc(54,-18,4,shadow,light,2)
   case 'crystal':return bar('M38-4L70-39L82-9L60 11L33 17Z')+path('M39 9L70-39L63-8Z',light)+bar('M45 13L74 13L59 32L41 26Z',accent)
   case 'ears':return disc(49,-26,21,rim,shadow,2.5)+disc(49,-25,13,accent,light,3)+disc(63,9,11,rim,shadow,2)+disc(67,6,4,light)
   case 'handles':return line('M37-19Q83-35 75-1Q69 17 37 21',shadow,12)+line('M37-19Q83-35 75-1Q69 17 37 21',rim,8)+line('M50-23Q71-28 74-13',light,2)+disc(67,19,5,accent,rim,2)
   case 'game':return path('M54-22H76V-16H82V-2H76V4H54V-2H48V-16H54Z',rim)+path('M57-16H64V-9H71V-2H64V-9H57ZM52 15H76V21H52Z',accent)
  }
  return ''
 }

 function finial(which,metal,cut,shade,shine){
  const gem=path('M0-15L13-2L0 14L-13-2Z',metal,shade,1.8)+path('M0-13V-2H-10Z',shine)+path('M0-2L10-2L0 12Z',cut)
  const crown=path('M-27-8L-11-2L0-18L11-2L27-8L20 10H-20Z',metal,shade,2)+line('M-19 5H19',shine,2)+at(0,-2,gem,.44)
  switch(which){
   case 'bow':return path('M0-3Q-30-28-26 6Q-22 19 0 4Q22 19 26 6Q30-28 0-3Z',metal,shade,2)+disc(0,0,8,cut,shine,2)
   case 'heart':return at(0,3,path(sky,metal,shade,2.5)+line('M-16-12Q-14-21-7-16',shine,3),.83)
   case 'bits':return path('M-26-9H-17V-1H-8V-13H8V-1H17V-9H26V9H-26Z',metal,shade,1.5)+at(0,1,path(pixel,cut),.52)
   case 'prompt':return line('M-14-10L-6-2L-14 6M-2 7H13',metal,5)
   case 'pins':return path('M-22 8L-7-9H0L-15 8ZM-10 8L5-9H12L-3 8ZM2 8L17-9H24L9 8Z',metal,shade,1)
   case 'led':return disc(-15,1,4,metal)+disc(0,-1,7,cut,metal,2)+disc(15,1,4,metal)
   case 'stars':return gleam(-17,0,8,cut)+gleam(0,-2,15,metal)+gleam(17,0,8,cut)
   case 'bolt':return path('M-2-15H14L2-2H11L-12 16L-4 2H-16Z',metal,shade,2)
   case 'wedge':return path('M-26 3L0-14L26 3L0 8Z',metal,shade,2)+path('M-13 1L0-7L13 1L0 5Z',cut)
   case 'signal':return line('M-20 6V-4M-10 6V-10M0 6V-15M10 6V-10M20 6V-4',metal,5)
   case 'spark':return at(-16,3,path(pixel,cut),.5)+at(0,-2,path(pixel,metal,shade,1.5),1.25)+at(16,3,path(pixel,cut),.5)
   case 'sun':return disc(0,2,12,metal,shade,2)+line('M-16-9L-22-14M0-13V-19M16-9L22-14',shade,3)
   case 'moon':return path('M4-16C-6-2 5 7 16 3C7 18-15 14-15 0Q-13-14 4-16Z',metal,shade,1.7)+gleam(12,-10,8,cut)
   case 'flame':return path('M-13 6L-4-12L-5-2L11-18L7-5L17-8L10 8Z',metal,shade,2)+path('M-5 6L5-5L2 6Z',shine)
   case 'antenna':return line('M-8 6L-24-10M8 6L24-10',metal,4)+disc(-24,-10,3,shine,cut,2)+disc(24,-10,3,shine,cut,2)+path('M-14 5L-7-7H7L14 5Z',metal,shade,2)
   case 'paw':return disc(0,5,10,metal,shade,2)+[-1,0,1].map(i=>disc(i*12,i?-6:-12,5,metal,shade,1.6)).join('')
   case 'gem':return gem
   default:return crown
  }
 }
 let serial=0
 function pixelNumber(n,ink){
  const table=['0e11131519110e','040c040404040e','0e11010204081f','1e01010e01011e','02060a121f0202','1f10101e01011e','0e10101e11110e','1f010204080808','0e11110e11110e','0e11110f01010e']
  let d=''
  Array.from(String(n),(v,k)=>{
   for(let y=0;y<7;y++){
    const bits=parseInt(table[v].slice(y*2,y*2+2),16)
    for(let x=0;x<5;x++)if(bits&(16>>x))d+='M'+(-22+k*24+x*4)+' '+(-5+y*4)+'h4v4h-4Z'
   }
  })
  return '<path d="'+d+'" fill="'+ink+'"/>'
 }
 function crest(c,level,id,isClub=false){
  const key=finish140.look(c),[name,outline,tail,top]=styles[key]||styles[archive[key]]||styles['2-5']
  const t=tier(level)/10,px=['terminal','candy','pocket','disk'].includes(name),lcd=name==='pocket'
  const accent=c.primary,body=c.secondary
  const muted=['terminal','alloy','carbon','glass','pocket'].includes(name)
  const hi=lcd?'#d6eb92':'#ffffff',lo=lcd?'#193d1f':'#0b0c1a'
  const foil=lcd?hi:muted?mixing(accent,hi,.78):['crown','arena','star','cloud','poppet'].includes(name)?'#ffe291':mixing(c.accent,hi,.32)
  const rimTint=t===1?mixing(accent,body,.19):accent
  const special=['arena','crown','star','cloud','poppet','petal-window'].includes(name)?'#ffda81':
   name==='glass'?'#2748d2':name==='pocket'?'#193d1f':name==='terminal'?'#f7fbff':
   name==='carbon'||name==='ember'?mixing(accent,lo,.2):mixing(accent,hi,.22)
  const back=t===5?special:lcd?'#214e27':name==='glass'?mixing(accent,'#042865',.43):
    name==='terminal'?'#05070b':name==='alloy'?'#293648':name==='carbon'?'#1e1d25':
    c.pack===1||name==='poppet'?mixing(accent,'#fffdf5',.82):
    name==='sun'?'#271d22':mixing(body,'#100d24',.68)
  const ink=lcd?hi:contrast(t===5?lo:c.ink,back),edge=contrast(mixing(accent,lo,.58),body)
  const dark=mixing(rimTint,lo,.64),soft=mixing(rimTint,hi,t>=4?.65:.36)
  const metal=px?rimTint:'url(#'+id+'m)',blaze=px?foil:'url(#'+id+'f)'
  const gloss=t>3?foil:soft,txt=finish140.notice.family(c,gxFonts[c.font]),shape=px?' shape-rendering="crispEdges"':''
  const defs='<defs>'+grad(id+'m',[soft,rimTint,mixing(rimTint,lo,.16),t>=3?soft:rimTint,dark])+
   grad(id+'f',[hi,foil,mixing(foil,dark,.27),foil,hi])+grad(id+'b',[mixing(back,hi,.12),back,mixing(back,lo,.09)])+'</defs>'
  const gems=t<2?'':pair(at(31,27,path('M0-5L5 0L0 5L-5 0Z',gloss,dark,1),.85))
  const stamp=path(outline,t>3?blaze:metal,dark,t===1?2.1:2.8)+
   (t>1?at(0,0,path(outline,dark,gloss,1.3),.92):'')+
   at(0,0,path(outline,px?back:'url(#'+id+'b)',t>2?soft:dark,1.2),t===1?.92:.85)
  const markers=t===2?pair(loop('seal145',at(name==='cloud'?65:57,0,
    px?path(pixel,rimTint,edge,1.75):name==='cloud'||name==='petal-window'||name==='poppet'?at(0,2,path(sky,metal,dark,2),.55):
    name==='glass'||name==='carbon'?disc(0,0,8,rimTint,soft,2):
    path('M0-13L9 0L0 13L-9 0Z',metal,dark,2)+path('M0-10V0H-7Z',hi),1))):''
  const flare=t===5?pair(loop('pin145',px?at(69,-43,path(pixel,accent,edge,1.3),.62)+at(54,41,path(pixel,foil,edge,1.3),.5):
    gleam(68,-45,10,contrast(accent,body))+gleam(51,41,7,contrast(foil,body))+disc(75,27,3.2,rimTint,edge,1))):''
  const crown=t===5?loop('crown145',at(0,-50,finial(top,blaze,accent,dark,hi))):''
  const wings=t<3?'':pair(loop('wing145',flank(tail,metal,name==='glass'?accent:t>3?blaze:mixing(accent,hi,.53),dark,hi)))
  const streamers=px?path('M11 25H30V35H38V53H29V47H21V55H14V40H11Z',metal,dark,1.75)+path('M19 37H25V43H19Z',foil):
    path('M8 29L27 16L45 51L30 47L22 58Z',metal,dark,2)+path('M16 26L22 20L35 45L29 43L26 48Z',t===5?blaze:rimTint,dark,1)+line('M30 27L41 47',gloss,2,.84)
  const ribbon=t<4?'':loop('fob145',pair(streamers)+at(0,46,finial('gem',blaze,accent,dark,hi),.81))
  const frame=t===1?'':loop('line145',`<path d="${outline}" pathLength="100" fill="none" stroke="${hi}" stroke-width="${px?2:2.5}" stroke-dasharray="11 42 6 41" opacity="${t===2?.5:.85}"/>`)
  const digits=px?pixelNumber(level,ink):''
  const text=`<g text-anchor="middle" fill="${ink}" style="font-variant-numeric:tabular-nums"><text y="-10.5" font-family="-apple-system,system-ui,sans-serif" font-size="13.8" font-weight="750" textLength="${isClub?55:52}" lengthAdjust="spacingAndGlyphs">${isClub?'Fan Club':'Gifter'}</text>${digits||`<text y="21" font-family="${txt}" font-weight="800" font-size="38" textLength="46" lengthAdjust="spacingAndGlyphs">${level}</text>`}</g>`
  if(isClub){
   // A heart locket, side pins, cut fans, rosette and an awarded coronet.
   // Family-specific dies and engraved surrounds preserve each pack's shape.
   const angular=!!['alloy','arena','voltage','titan','signal','dusk','ember','exo','nova'].includes(name)
   const cut=px?'M0-10H5V-15H15V-10H20V0H15V5H10V10H5V15H-5V10H-10V5H-15V0H-20V-10H-15V-15H-5V-10Z':
    angular?'M0-8L9-16H18L23-9L21-2L0 18L-21-2L-23-9L-18-16H-9Z':
    'M0-8C-11-25-31-13-19 1L0 18L19 1C31-13 11-25 0-8Z'
   const warm=lcd?hi:name==='terminal'?rimTint:contrast(mixing(accent,'#ff648e',.42),dark)
   const heart=path(cut,px?warm:metal,dark,3)+at(0,0,path(cut,t>3?blaze:warm,hi,1.6),.74)+
    (px?path('M-11-8H-6V-3H-11Z',hi):line(angular?'M-13-5L-10-8L-6-7':'M-12-3Q-13-9-7-7',hi,2.25))
   const locket=(x,y,z)=>at(x,y,loop('clubPulse146',heart),z)
   const tab=t<2?'':pair(loop('seal145',at(name==='cloud'?62:53,-1,px?path('M-5-7H5V7H-5Z',metal,dark,1)+path(pixel,gloss):disc(0,0,7,metal,dark,1.6)+disc(-1,-1,3,gloss),.9)))
   const sides=t<3?tab:pair(loop('wing145',flank(tail,metal,t>3?blaze:warm,dark,hi)))
   const medal=t<4?'':loop('fob145',pair(px?path('M13 16H36V34H42V51H34V46H26V56H18V35H13Z',metal,dark,2):
    path(angular?'M11 21L29 13L53 51L36 46L27 60Z':'M7 21Q28 18 33 8Q32 26 51 50L35 46L26 58Q17 36 7 21Z',metal,dark,2)+line('M22 27L31 43L40 45',gloss,2.5))+
    at(0,44,finial(top,blaze,accent,dark,hi),.64))
   const diadem=t===5?loop('crown145',pair(px?path('M13-35V-47H20V-56H26V-48H35V-55H41V-34Z',blaze,dark,2):
    path('M8-30L18-59L28-44L44-52L36-25Z',blaze,dark,2)+line('M30-33L38-46',hi,2))):''
   const ring=loop('core145',stamp+frame+(t>1?pair(gleam(27,22,3.7,gloss)):''))
   const jewel=locket(0,t===5?-48:t>2?-40:-36,t===5?1.065:t>=3?.72:.56)
   const ribbon=t===5?pair(loop('pin145',at(62,36,heart,.39)+at(60,-43,px?path(pixel,foil):gleam(0,0,9,foil),.8))):''
   return `<g data-club146="${name}" data-crest145="${name}" data-level145="${level}" data-tier145="${t*10}" aria-label="Fan Club level ${level}">${defs}<g${shape}>${sides+medal+diadem+ring+jewel+ribbon}</g>${text}</g>`
  }
  return `<g data-crest145="${name}" data-level145="${level}" data-tier145="${t*10}" aria-label="Gifter level ${level}">${defs}<g${shape}>${wings}${markers}${ribbon}${loop('core145',stamp+frame+gems)}${crown}${flare}</g>${text}</g>`
 }

 function plate(c,h,id){
  const {pack:k,primary:p,secondary:s,accent:a,ink,edge:ed}=c
  if(k===6)return at(4,2,gxWorld.surface(c,632,h-4,id,p,a))
  if(k===7)return at(4,2,gxArena.surface(c,632,h-4,id,p,a))
  const b=9,w=640-2*b,H=h-2*b
  const fabric=gxTexture({...c,branded:true},w,H,id+'tex',p,a)
  const kit=k===1&&c.cute?candyKit(c.cute,p,a):k===2&&c.minimal?minimalKit(c.minimal,p,s,a,ink):
    k===3&&c.gamer?arena(c.gamer,p,s,a,ink):k===4&&c.other?studioKit(c.other,p,s,a,ink):null
  const body=kit?kit.frame(w,H,id,{...ed,candyPaper:s},fabric):gxRail(k-1,w,H,p,s,a,id,ed,fabric)
  return (kit?.css||'')+at(b,b,body)
 }
 const pxWing=key=>['2-1','1-3','4-1','6-4'].includes(key)
 function artwork(r,e,source,pack,tokens){
  if(!known(e,r))return {svg:'',h:160}
  const n=level(r,e),isClub=club(r)
  const c={...[null,sweetPalette,mineral,suit,toneOther,o=>o,gxWorld.palette,gxArena.palette][pack](source),pack}
  c.color=c.primary;c.panel=c.secondary
  const key=finish140.look(c),id='arrival145x'+(++serial)+'x'
  const glass=key==='2-5',s=c.secondary,ink=contrast(c.ink,s),t=tier(n)/10
  const family=glass?finish140.notice.family(c,gxFonts[c.font]):gxFonts[c.font],pixelFace=key==='6-4'||(key==='1-3'&&c.font==='Nunito')
  const logo=c.logo!=='Off'&&safeLogo(creator.identity?.logo),ls=logo?Math.min(92,c.logoSize):0
  const face=c.viewerFace==='On',left=c.logo==='Left'&&logo,right=c.logo==='Right'&&logo
  const margin=c.edge.shape==='Pill'?61:pack===3?58:pack===4?51:pack===1?46:38
  const dx=margin+(left?ls+14:0),avatar=c.faceSize==='Compact'?72:c.faceSize==='Large'?101:89
  const x=dx+(face?avatar+16:0),cx=640-margin-86-(right?ls+13:0),width=cx-93-x
  const title=tokens(c.head,e,r).trim()||e.user,size=Math.round(c.size*(pixelFace?.85:1))
  const body=tokens(r.message,e,r),subSize=glass?31:pixelFace?24:28
  const lines=gxWorld.rows(body,gxPictures.wrap(c,width),family,subSize,3)
  const gap=glass?41:36,core=size+lines.length*gap,h=Math.max(glass?155:pack===3?172:166,core+(glass?56:69))
  const cy=h/2,base=Math.round(cy+(size*.68-lines.length*gap)/2)
  const bodyInk=mixing(ink,s,glass?.12:.064),pic=logo?`<image href="${esc(logo)}" x="${left?margin:640-margin-ls}" y="${cy-ls/2}" width="${ls}" height="${ls}" preserveAspectRatio="xMidYMid meet"/>`:''
  const titleInk=ink,avatarLeft=dx+avatar/2
  const people=face?loop('visitorFace145',broadcast71.face(c,0,e.user,avatarLeft,cy,84,c.primary,c.accent)):''
  function type(value,y,n,fg,bold,first){
   const str=String(value).trim(),block=c.font==='Nunito'&&key==='1-3'&&c.edge.text!=='On'&&candyBits(3,str,x,y,n,width,fg,'start','Nunito')
   if(block)return block
   const slant=pack===3&&first?'italic':'normal'
   gxMeasure.font=slant+' '+bold+' '+n+'px '+family
   const measure=v=>gxMeasure.measureText(v).width
   let shown=str
   if(measure(shown)>width*1.32){
    const chars=Array.from(shown)
    while(chars.length>1&&measure(chars.join('')+'…')>width*1.13)chars.pop()
    shown=chars.join('').trimEnd()+'…'
   }
   return `<text x="${x}" y="${y}" font-family="${family}" font-size="${n}" font-weight="${bold}" font-style="${slant}" fill="${fg}" ${measure(shown)>width*.97?'textLength="'+Math.round(width*.97)+'" lengthAdjust="spacingAndGlyphs"':''}>${esc(shown)}</text>`
  }
  const titleArt=type(title,base,size,titleInk,glass&&c.weight==='700'?660:c.weight,true)
  const copy=lines.map((str,i)=>type(str,base+gap*(i+1),subSize,bodyInk,glass?470:600,false)).join('')
  const rank=crest(c,n,id+'c',isClub),z=[0,.87,.98,1,1.03,1.06][t]*(glass?.96:1)
  // Anchor the crest alongside the text reserve. The number always comes
  // from the event. No creator-entered field supplies or rounds it.
  const badge=at(cx,cy+(t===5?4:0),loop('arrive145',rank),z)
  const sparkle=mixing(c.primary,contrast(c.primary,s),.41)
  const salute=face&&t===5?at(avatarLeft,cy,loop('orbit145',at(0,0,pxWing(key)?at(-33,-33,path(pixel,sparkle,s,1))+
   at(34,30,path(pixel,c.primary,s,1),.8):disc(-34,-36,12,s)+gleam(-34,-36,12,sparkle)+disc(34,35,9,s)+gleam(34,35,9,sparkle))),avatar/88):''
  const art=loop('castPanel',plate(c,h,id+'p'))+`<g data-visitor145="${key}">${pic+people+salute+titleArt+copy+badge}</g>`
  const result=gxWorld.frameAlert(c,art,h,id,c.primary,c.accent)
  result.svg=result.svg.replace('role="img" aria-label="'+(pack===7?gxArena.names[c.arena]:gxWorld.names[c.world]||'Creator')+' alert"',`role="img" aria-label="${badgeTitle(r)} level ${n} · ${esc(String(e.user)).replaceAll('"','&quot;')}" data-entrance145="${key}"`)
  return result
 }

 const motion=`
 @keyframes fit145{0%{opacity:.4;transform:scale(.9)}75%{opacity:1;transform:scale(1.025)}100%{transform:none}}
 @keyframes strike145{0%{opacity:0;transform:translateY(-6px) scale(.72)}67%{opacity:1;transform:translateY(1px) scale(1.064)}100%{transform:none}}
 @keyframes flank145{from{transform:translateX(-15px) scaleX(.1);opacity:0}75%{transform:translateX(1px) scaleX(1.08);opacity:1}to{transform:none}}
 @keyframes top145{0%{transform:translateY(-9px) scale(.4);opacity:0}68%{transform:translateY(1.5px) scale(1.16);opacity:1}100%{transform:none}}
 @keyframes mount145{from{transform:translateY(-11px);opacity:0}to{transform:none;opacity:1}}
 @keyframes flash145{0%{transform:scale(.35);opacity:0}65%{transform:scale(1.15);opacity:1}to{transform:none;opacity:1}}
 @keyframes rim145{from{opacity:.27}65%{opacity:1}to{opacity:1}}
 @keyframes pulse145{0%,100%{opacity:.95}55%{opacity:.42}}
 @keyframes bits145{0%{opacity:0;transform:translateY(6px)}66%{opacity:1;transform:translateY(-2px)}to{transform:none}}
 @keyframes last145{0%,99%{opacity:1}100%{opacity:0}}
 @media(prefers-reduced-motion:no-preference){
 .rxOut:not([data-mx="Off"]) .rxPlay .arrive145{transform-box:fill-box;transform-origin:center;animation:fit145 .29s .07s both}
 .rxOut[data-mx=Expressive] .rxPlay :is(.wing145,.fob145,.crown145,.pin145){transform-origin:center;transform-box:fill-box}
 .rxOut[data-mx=Expressive] .rxPlay .seal145{animation:flash145 .31s .14s both;transform-box:fill-box;transform-origin:center}
 .rxOut[data-mx=Expressive] .rxPlay .orbit145{animation:top145 .38s .26s both;transform-box:fill-box;transform-origin:center}
 .rxOut[data-mx=Expressive] .rxPlay .wing145{animation:flank145 .34s .16s both}
 .rxOut[data-mx=Expressive] .rxPlay .line145{animation:rim145 .49s .09s ease-out both}
 .rxOut[data-mx=Expressive] .rxPlay .fob145{animation:mount145 .34s .23s cubic-bezier(.18,.8,.25,1) both}
 .rxOut[data-mx=Expressive] .rxPlay .crown145{animation:top145 .4s .24s both}
 .rxOut[data-mx=Expressive] .rxPlay .pin145{animation:flash145 .37s .36s both}
 .rxOut[data-mx=Expressive] .rxPlay .arrive145:has([data-tier145="50"]){animation:strike145 .44s .06s both}
 .rxOut[data-mx=Expressive] .rxPlay .arrive145:has(:is([data-crest145=terminal],[data-crest145=candy],[data-crest145=disk],[data-crest145=pocket])){
  animation:bits145 .38s .04s steps(5,end) both}
 .rxOut[data-idle=On]:not([data-mx=Off]) .core145 .line145 path{animation:pulse145 2.7s 1s ease-in-out infinite}
 .rxOut[data-idle=On]:not([data-mx=Off]) .pin145 path{animation:pulse145 1.9s 1.1s ease-in-out infinite}
 @keyframes salute146{0%,66%,92%,100%{scale:1}74%{scale:1.073}80%{scale:1.005}85%{scale:1.031}}
 @keyframes nod146{from{translate:0 4px;scale:.86;opacity:.2}68%{translate:0 -.8px;scale:1.04;opacity:1}to{translate:0 0;scale:1;opacity:1}}
 .rxOut[data-mx=Expressive] .rxPlay .clubPulse146{transform-box:fill-box;transform-origin:center bottom;animation:nod146 .31s .19s both}
 .rxOut[data-idle=On][data-mx=Expressive] .rxPlay .clubPulse146{animation:nod146 .31s .19s both,salute146 2.64s .02s ease-in-out infinite}
 .rxOut[data-idle=On][data-mx=Expressive] .rxPlay [data-tier145="50"] .clubPulse146{animation-delay:.28s,-1.1s}
 .rxOut[data-mx=Expressive] .rxPlay :is([data-crest145=terminal],[data-crest145=candy],[data-crest145=disk],[data-crest145=pocket]) .clubPulse146{animation-timing-function:steps(5,end),steps(4,end)}
 }
 .rxOut[data-mx=Off]:has([data-crest145]) .rxPlay{animation:last145 var(--time) steps(1,end) forwards!important}
 .rxOut[data-mx=Off] [data-visitor145] *{animation:none!important}
 @media(prefers-reduced-motion:reduce){.rxOut:has([data-crest145]) .rxPlay{animation:last145 var(--time) steps(1,end) forwards!important}}
 `

 // Separate one-tap art previews from matched Test events. Neither the
 // carousel selection nor the test selector becomes a saved viewer field.
 let chosen=50
 const positions={7:50,8:50}
 function cardSteps(slot=7){
  const browseLevel=positions[slot],kind=slot===8?'Fan Club':'gifter'
  const arrow=d=>`<button type="button" title="${d===1?'Next':'Previous'} ${kind} tier" aria-label="${d===1?'Next':'Previous'} ${kind} tier" data-step145="${d}" onclick="entry145.shift(this,${d})"><svg class="glyph60" aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d===1?'m7.5 4.5 5.5 5.5-5.5 5.5':'m12.5 4.5-5.5 5.5 5.5 5.5'}"/></svg></button>`
  return `<div class="tierSteps145" role="group" aria-label="${kind} level examples" data-slot146="${slot}" onkeydown="entry145.keyStep(event)">${arrow(-1)}<span aria-live="polite" aria-atomic="true">Level ${browseLevel}</span>${arrow(1)}</div>`
 }
 function keyStep(event){
  if(!['ArrowLeft','ArrowRight'].includes(event.key)||event.altKey||event.ctrlKey||event.metaKey)return
  event.preventDefault()
  shift(event.target,event.key==='ArrowLeft'?-1:1)
 }
 function shift(button,d){
  const root=button.closest('.unit60'),thumb=root.querySelector('[data-thumb]')
  if(!thumb||Math.abs(d)!==1)return
  const slot=+root.querySelector('.tierSteps145').dataset.slot146
  const browseLevel=positions[slot]=tiers[(tiers.indexOf(positions[slot])+d+tiers.length)%tiers.length]
  root.querySelector('.tierSteps145 span').textContent='Level '+browseLevel
  thumb.innerHTML=gxWorld.tile(rx.starterArt(slot,starter29()))
  thumb.classList.remove('rest60');thumb.dataset.ready='1'
  if(!document.documentElement.classList.contains('calmStudio')&&matchMedia('(prefers-reduced-motion:no-preference)').matches)
   thumb.querySelector('[data-crest145]')?.animate?.([{opacity:.54},{opacity:1}],{duration:180,easing:'ease-out'})
 }
 function tile(r,look){
  const viewer={event:'Join',user:'Nova',viewer:'Guest',amount:1}
  const e=club(r)?clubFixture(viewer,positions[8]):fixture({...viewer,gifterLevel:positions[7]})
  const c=rx.normalize({...look,viewerFace:'On'})
  return artwork(r,e,c,rx.packIndex(c),rx.tokens).svg
 }
 function init(r,fromTile){
  chosen=fromTile?positions[club(r)?8:7]:active(r)?allowed(r).at(-1)||50:50
 }
 function settings(r){
  const on=active(r),c=on?setup(r):all()
  return `<div id="joinOptions145" ${r.event!=='Join'?'hidden':''}>
   <label class="opt145"><input type="checkbox" id="use145" ${on?'checked':''} aria-controls="gates145" onchange="entry145.switchFace(this)"><span>Level entrance badges<small>Recognise viewers as they join your room.</small></span></label>
   <div id="gates145" ${on?'':'hidden'}>
    <label for="type146">Which level?</label><select id="type146"><option value="gifter">Gifter level · global</option><option value="club" ${club(r)?'selected':''}>Fan Club level · your room</option></select>
    <div id="consent146" ${club(r)?'':'hidden'}><label class="opt145"><input type="checkbox" id="startClub146" ${club(r)&&r.on?'checked':''}><span>Enable Fan Club entrance on save<small>Off by default. You can switch it on later in My rules.</small></span></label></div>
    <label id="minLabel146" for="min145">Minimum gifter level</label><select id="min145">${tiers.map(n=>'<option value="'+n+'" '+(n===c.min?'selected':'')+'>'+n+' and up</option>').join('')}</select>
    <fieldset class="tiers145"><legend>Active tiers</legend><div>${tiers.map(n=>`<label><input type="checkbox" id="tier145-${n}" ${c.enabled.includes(n)?'checked':''}><span>${range(n)}</span></label>`).join('')}</div></fieldset>
    <small id="summary145" role="status"></small>
    <p id="scope146"></p><small>Rehearsal only. Live joins require verified membership or gifter data. You can enable both as separate rules.</small>
   </div>
  </div>`
 }
 function switchFace(el){
  if(!el.checked||!$('rx_viewerFace')||rx.get().manual.includes('viewerFace'))return
  const face=$('rx_viewerFace');face.value='On';rx.input(face)
 }
 function read(){
  if(v('when')!=='Join'||!$('use145')?.checked)return {}
  return {[v('type146')==='club'?'club146':'entrance145']:{min:+v('min145'),enabled:tiers.filter(n=>$('tier145-'+n)?.checked)}}
 }
 function sync(r){
  if(!$('joinOptions145'))return
  const on=active(r)
  $('joinOptions145').hidden=r.event!=='Join'
  $('gates145').hidden=!on
  const kind=club(r)?'Fan Club':'gifter'
  $('consent146').hidden=!club(r)
  $('minLabel146').textContent='Minimum '+kind+' level'
  $('scope146').textContent=club(r)?'One badge for an active member of your own Fan Club. Shows the exact level. Skips paused, unknown or other creators’ memberships.':'Shows the exact global gifter level. Skips unknown levels and levels below 10.'
  if($('levelToken145'))$('levelToken145').hidden=!on
  $('tags110')?.querySelectorAll('[data-trigger145=gift],[data-trigger145=count]').forEach(b=>b.hidden=on)
  for(const [id,line] of [['tagHelp145','The badge uses the viewer’s exact '+kind+' level. Examples use sample data.'],['headHelp145','Use {viewer} or {level} in either line.']]){
   const el=$(id)
   if(!el)continue
   if(!el.dataset.base145)el.dataset.base145=el.textContent
   const display=on?line:el.dataset.base145
   if(el.textContent!==display)el.textContent=display
  }
  if(!on)return
  const c=setup(r)
  for(const n of tiers)$('tier145-'+n).disabled=n<c.min
  $('summary145').textContent=eligibleError(r)||describe(r)
 }
 const deck=()=>`<div id="entryDeck145" hidden>
  <div class="tierHead145"><b>Test a gifter level</b><button type="button" onclick="step31(3)">Edit tiers</button></div>
  <div id="tierRail145" role="group" aria-label="Preview a sample gifter entrance">${tiers.map(n=>`<button type="button" data-pick145="${n}" aria-pressed="false" onclick="entry145.replay(${n})">${n}</button>`).join('')}</div>
  <small id="explain145" role="status"></small></div>`
 function repaint(r){
  const panel=$('entryDeck145')
  if(!panel)return
  panel.hidden=!active(r)||!r.acts.includes(0)
  if(panel.hidden)return
  const c=setup(r),kind=club(r)?'Fan Club':'gifter'
  panel.querySelector('.tierHead145 b').textContent='Test a '+kind+' level'
  $('tierRail145').setAttribute('aria-label','Preview a sample '+kind+' entrance')
  for(const b of panel.querySelectorAll('[data-pick145]')){
   const n=+b.dataset.pick145,muted=!permitted(c,n)
   b.setAttribute('aria-pressed',String(chosen===n))
   b.dataset.muted=String(muted)
   b.setAttribute('aria-label','Replay sample '+kind+' level '+n+(muted?' · disabled for this rule':''))
  }
  $('explain145').textContent=(permitted(c,chosen)?'Tier '+range(chosen):'Tier '+range(chosen)+' is off')+' · '+r.look.duration+'s · Artwork only'
 }
 function replay(n){
  if(!tiers.includes(n)||playingFx||!$('rxTitle'))return
  chosen=n
  const r=draftRule()
  if(!active(r))return
  rx.preview()
  rx.paint(r,rx.sample(r),true)
  $('rxMode').textContent='Entrance preview'
  $('rxHint').textContent='Sample viewer · No rule or live action triggered'
 }
 const choices=r=>Array.from({length:41},(_,i)=>10+i).map(n=>`<option value="${n}" ${n===allowed(r).at(-1)?'selected':''} ${permitted(setup(r),n)?'':'disabled'}>${n}${permitted(setup(r),n)?'':' · off'}</option>`).join('')
 function url(r){
  if(!active(r)||!r.id||!/^[\w-]{1,80}$/.test(r.id))return ''
  return link31(route31(r))+'&entrance='+encodeURIComponent(r.id)
 }
 function row(r,i){
  if(!active(r))return ''
  const link=url(r)
  return `<div class="entryRule145">
   <div class="receipt145" id="receipt145-${i}" hidden></div>
   <div class="direct145">
    <label for="sample145-${i}">Test ${club(r)?'Fan Club':'gifter'} level<select id="sample145-${i}" aria-label="Sample ${club(r)?'Fan Club':'gifter'} level for ${esc(r.title)}">${choices(r)}</select></label>
    ${link?`<button type="button" data-copy145="${i}" onclick="entry145.copy(${i})">Copy entrance link</button><a href="${esc(link)}&amp;practice=1" target="_blank" rel="noopener" aria-label="Open test for ${esc(r.title)} in another tab">Open test ↗</a>`:''}
   </div>
   <small id="linkNote145-${i}" role="status">This rule only. Live delivery isn’t connected. Use Open test in this browser, then press Test here.</small>
  </div>`
 }
 async function copy(i){
  const link=url(rules[i]),label=$('linkNote145-'+i)
  if(!link||!label)return
  try{
   await navigator.clipboard.writeText(link)
   label.textContent='Link copied · Transparent while offline. Use Open test to rehearse in this browser.'
  }catch{prompt('Copy entrance link · Offline until connected',link)}
 }
 function receipt(r,e){
  if(!active(r)||gate(r,e))return
  const i=rules.findIndex(x=>x.id===r.id)
  const root=$('receipt145-'+i)
  if(!root||test31!==i)return
  const el=document.createElement('div')
  el.innerHTML=rx.output(r,e,true,'')
  const block=el.firstElementChild
  if(!block)return
  const stamp=String(e.id);root.dataset.cue=stamp
  root.replaceChildren(block);root.hidden=false
  place(root,e)
  setTimeout(()=>{if(root.dataset.cue===stamp){root.replaceChildren();root.hidden=true}},rx.normalize(r.look).duration*1000)
 }
 return {active,allowed,all,describe,gate,eligibleError,fixture,known,sample,receive,payload,winner,winners,init,settings,switchFace,club,clubFixture,member,level,
  read,sync,deck,repaint,replay,row,copy,receipt,cardSteps,keyStep,shift,tile,artwork,place,motion}
})()
