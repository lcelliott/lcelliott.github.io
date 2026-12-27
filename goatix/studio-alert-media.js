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
  return `<small>Insert into the message</small><div class="row" id="tags110">${['viewer','gift','count'].map(t=>`<button type="button" onclick="gxPictures.insert('${t}')">{${t}}</button>`).join('')}</div><small>Gift and count use the triggering event. Example names appear only in rehearsal.</small>`
 }
 function insert(tag){
  const el=$('response')
  if(!el||!['viewer','gift','count'].includes(tag))return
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
