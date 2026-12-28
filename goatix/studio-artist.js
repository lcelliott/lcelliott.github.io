/* GIX Design. All drawing, selection, alpha processing and PNG encoding run locally. */
'use strict'
const artist140=(()=>{
 const shapes=[['Banner',1600,540],['Sticker',960,960],['Emote',640,640],['Gift card',960,1200]]
 const words=['Next up','GG!','WOW','Thank you']
 const poses=['artist','standard','edit','coach']
 const labels=['Artist','Assistant','Editor','Coach']
 const base=(kind=0)=>({kind,text:words[kind],by:kind===0?'STREAM STARTING SOON':kind===3?'FOR THE SUPPORT':'',hue:'#68e6fd',pop:'#fa518e',edge:'#ffffff',width:kind===0?2:8,size:92,x:0,y:0,twist:0,style:0,pose:0,cut:false,range:32,point:[0,0],format:0})
 let draft=base(),personal=null,frame=null,painted=null,key='',saving=false,serial=0,task=0,imgRev=0,previewLinks=[],drag,reading=false,dirty=false,pending=0
 const board=()=>document.getElementById('boardArtist')
 const active=()=>!!board()?.isConnected
 const safe=x=>String(x||'').replace(/[\u0000-\u001F<>]/g,'').trim().slice(0,52)
 const colour=x=>/^#[0-9a-f]{6}$/i.test(x)
 const alert=t=>{if($('studioNote140'))$('studioNote140').textContent=t}
 const mode=()=>shapes[draft.kind]
 function page(){
  return `<div class="work140 artist140">
  <header class="head140"><div><h1><img class="gxWord24" alt="GIX" src="gix24.svg"> Design</h1><p>Make original stream graphics with local drawing tools. No AI service connected.</p></div>
  <button onclick="dialogue140.open('designer')">Ask the artist ↗︎</button></header>
  <div class="designModes140" role="group" aria-label="Canvas type">${shapes.map(([s],i)=>`<button data-format140="${i}" onclick="artist140.pick(${i})">${s}</button>`).join('')}</div>
  <div class="easel140">
   <div class="inspect140"><div class="boardWrap140"><canvas id="boardArtist" aria-label="Design preview. Drag the artwork or adjust placement in the controls."></canvas></div>
    <div class="boardCaption140"><b id="boardMeta140"></b><span>Drag to position</span></div>
    <div class="row"><button class="primary" id="saveArtist140" onclick="artist140.save()">Save to library</button><button onclick="artist140.png()">Export PNG</button><button onclick="artist140.reset()">Reset</button></div>
    <output id="studioNote140" role="status"></output></div>
   <section class="surface140" id="artistControls140"></section>
  </div><div class="libraryTop140"><h2>My artwork</h2><small>Local to this browser</small></div><div id="artSpace140" class="artSpace140"></div></div>`
 }
 const select=(id,label,set,n)=>`<label>${label}<select data-change140="${id}">${set.map((x,i)=>'<option value="'+i+'" '+(i===n?'selected':'')+'>'+esc(x)+'</option>').join('')}</select></label>`
 const slider=(k,n,min,max)=>`<label>${n}<output data-meter140="${k}">${draft[k]}</output><input type="range" min="${min}" max="${max}" step="1" data-change140="${k}" value="${draft[k]}"></label>`
 function controls(){
  if(!active())return
  document.querySelectorAll('[data-format140]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.format140==draft.kind))
  const [name,w,h]=mode()
  $('boardMeta140').textContent=name+' · '+w+' × '+h
  $('artistControls140').innerHTML=`<div class="asset140"><button type="button" onclick="$('artFile140').click()">${personal?'Change photo':'Choose photo'}</button>
    <input hidden type="file" id="artFile140" accept="image/png,image/jpeg,image/webp" onchange="artist140.load(this.files[0]);this.value=''">
    ${personal?'<button onclick="artist140.stock()">Use <img class="gxWord24" alt="GIX" src="gix24.svg"></button>':select('pose','Pose',labels,draft.pose)}</div>
    <small>Use art you own. PNG, JPEG or still WebP, up to 5 MB and 7 MP.</small>
    ${personal?`<fieldset class="cut140"><legend>Background</legend>
     <label class="tick140"><input id="cut140" type="checkbox" data-change140="cut" ${draft.cut?'checked':''}> Remove flat background</label>
     <p>Clears touching pixels of a similar colour from the top left or your chosen point. Works best on solid backdrops.</p>
     <button onclick="artist140.sample(this)">Pick background on canvas</button>${slider('range','Tolerance',0,160)}
    </fieldset>`:''}
    <label>Headline<input maxlength="36" data-change140="text" value="${esc(draft.text)}"></label>
    ${[0,3].includes(draft.kind)?`<label>Second line<input maxlength="52" data-change140="by" value="${esc(draft.by)}"></label>`:''}
    ${select('style','Lettering',['Studio','Rounded','Impact','Editorial'],draft.style)}
    ${[0,3].includes(draft.kind)?select('format','Background',['Midnight','Luminous','Transparent'],draft.format):''}
    <div class="artHue140">${[['hue','Primary'],['pop','Accent'],['edge','Outline']].map(([k,n])=>`<label>${n}<input type="color" data-change140="${k}" value="${draft[k]}"></label>`).join('')}</div>
    <button onclick="artist140.brand()">Use identity colours</button>
    ${slider('width','Outline',0,24)}${slider('size','Artwork size',25,165)}
    <details><summary>Position &amp; rotation</summary>${slider('x','Across',-70,70)}${slider('y','Down',-70,70)}${slider('twist','Angle',-36,36)}<button onclick="artist140.centre()">Centre artwork</button></details>`
  $('artistControls140').oninput=e=>{
   const c=e.target,k=c.dataset.change140;if(!k)return
   if(k==='cut'||k==='pose')delete board().dataset.picking
   draft[k]=c.type==='checkbox'?c.checked:c.type==='range'||c.tagName==='SELECT'?Number(c.value):c.value
   dirty=true
   if(k==='pose'){reload();return}
   const m=document.querySelector('[data-meter140="'+k+'"]');if(m)m.textContent=draft[k]
   schedule()
  }
 }
 const drawBoard=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
 function flood(pixels,w,h,start,tol){
  const x=Math.round(start[0]*(w-1)),y=Math.round(start[1]*(h-1)),idx=y*w+x,ref=idx*4
  const [red,green,blue,alpha]=pixels.slice(ref,ref+4),max=tol*tol*3
  const visited=new Uint8Array(w*h),queue=new Uint32Array(w*h)
  let a=0,b=1,n=0
  queue[0]=idx;visited[idx]=1
  const push=i=>{if(!visited[i]){visited[i]=1;queue[b++]=i}}
  while(a<b){
   const i=queue[a++],p=i*4
   if(!(alpha===0&&pixels[p+3]===0)&&((pixels[p]-red)**2+(pixels[p+1]-green)**2+(pixels[p+2]-blue)**2>max||Math.abs(pixels[p+3]-alpha)>128))continue
   n++;pixels[p+3]=0
   if(i%w>0)push(i-1)
   if(i%w<w-1)push(i+1)
   if(i>=w)push(i-w)
   if(i<w*(h-1))push(i+w)
  }
  return n
 }
 function sprite(){
   if(!frame)return null
   const k=JSON.stringify([imgRev,draft.cut,draft.range,draft.point])
   if(k===key&&painted)return painted
   const c=drawBoard(frame.naturalWidth,frame.naturalHeight),ctx=c.getContext('2d',{willReadFrequently:true})
   ctx.drawImage(frame,0,0)
   if(draft.cut&&personal){
    const m=ctx.getImageData(0,0,c.width,c.height)
    const cleared=flood(m.data,c.width,c.height,draft.point,draft.range)
    if(cleared===c.width*c.height)alert('All pixels match. Lower tolerance or turn removal off.')
    else if(cleared<10)alert('Try a point further inside the background.')
    else alert('Background cleared · '+Math.round(100*cleared/(c.width*c.height))+'% transparent.')
    ctx.putImageData(m,0,0)
   }
   painted=c;key=k;return c
 }
 function position(w,h,s){
   const dims=[.96,.91,.9,.67][draft.kind]*h*draft.size/100
   const k=Math.min(dims/s.height,dims/s.width)
   return {x:([.768,.5,.5,.5][draft.kind]+draft.x/100)*w,y:([.50,.43,.435,.389][draft.kind]+draft.y/100)*h,w:s.width*k,h:s.height*k,angle:draft.twist*Math.PI/180}
 }
 function draw(ctx,w,h,art){
  const {kind,text,by,hue,pop,width,edge,style,format}=draft
  ctx.clearRect(0,0,w,h)
  const banner=kind===0,gift=kind===3
  const gradient=ctx.createLinearGradient(0,h*.50,w,h*.22)
  gradient.addColorStop(0,hue);gradient.addColorStop(1,pop)
  const face=['GXWide, sans-serif','"Nunito",sans-serif','Chakra, sans-serif','Georgia,serif'][style]
  const line=(value,x,y,limit,size,col,align='center',outline=0)=>{
    const t=safe(value)
    if(!t)return
    ctx.save();ctx.textAlign=align;ctx.textBaseline='middle';ctx.lineJoin='round'
    ctx.font='800 '+size+'px '+face
    const f=Math.min(1,limit/Math.max(1,ctx.measureText(t).width))
    ctx.font='800 '+size*f+'px '+face
    if(outline>0){ctx.lineWidth=outline;ctx.strokeStyle='#0a1020';ctx.strokeText(t,x,y)}
    ctx.fillStyle=col;ctx.fillText(t,x,y);ctx.restore()
  }
  if((gift||banner)&&format!==2){
   ctx.save()
   if(gift){ctx.beginPath();ctx.roundRect(0,0,w,h,74);ctx.clip()}
   ctx.fillStyle=format===0?'#071221':gradient;ctx.fillRect(0,0,w,h)
   const cx=w*(gift?.50:.76),cy=h*(gift?.403:.47)
   const light=ctx.createRadialGradient(cx,cy,0,cx,cy,h*.87)
   light.addColorStop(0,hue+'ab');light.addColorStop(.42,pop+'52');light.addColorStop(1,'#00000000')
   ctx.fillStyle=light;ctx.fillRect(0,0,w,h)
   ctx.translate(cx,cy);ctx.rotate(-.245);ctx.strokeStyle=format===0?gradient:'#0c1727'
   for(let j=0;j<6;j++){
    ctx.globalAlpha=(6-j)*.105
    ctx.beginPath();ctx.ellipse(0,0,(gift?.42:.56)*h+j*18,(gift?.245:.35)*h+j*23,0,0,Math.PI*2)
    ctx.lineWidth=j===0?7:2;ctx.stroke()
   }
   ctx.restore()
  }
  if(art){
   const p=position(w,h,art)
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.imageSmoothingQuality='high'
   if(width){
    const ghost=drawBoard(Math.ceil(p.w),Math.ceil(p.h)),ct=ghost.getContext('2d')
    ct.drawImage(art,0,0,p.w,p.h);ct.globalCompositeOperation='source-in';ct.fillStyle=edge;ct.fillRect(0,0,p.w,p.h)
    const r=width*(h/850)
    for(let i=0;i<24;i++){let angle=i*Math.PI/12;ctx.drawImage(ghost,-p.w/2+r*Math.cos(angle),-p.h/2+r*Math.sin(angle),p.w,p.h)}
    ghost.width=1
   }
   ctx.drawImage(art,-p.w/2,-p.h/2,p.w,p.h);ctx.restore()
  }
  if(banner||gift){
   const x=banner?102:w*.50,align=banner?'left':'center',y=banner?h*.463:h*.762
   const fg=format===1?'#081322':'#ffffff',lim=banner?w*.56:w*.84
   if(banner){ctx.fillStyle=format?fg:gradient;ctx.fillRect(x,h*.22,124,13)}
   line(text,x,y,lim,banner?113:105,fg,align,format===2?10:0)
   line(by,x,y+(banner?114:118),lim,banner?39:40,format===0?hue:fg,align,format===2?7:0)
   if(gift){ctx.fillStyle=gradient;ctx.fillRect(w*.445,h*.932,w*.11,7)}
  }else {
   ctx.save();ctx.translate(w/2,h*.817);ctx.rotate(-.084)
   const g=ctx.createLinearGradient(-w/3,0,w/3,0);g.addColorStop(0,hue);g.addColorStop(1,pop)
   line(text,0,0,w*.875,h*.231,'#07111d','center',h*.052)
   line(text,0,0,w*.875,h*.231,g);ctx.restore()
  }
 }
 function paint(){
  if(!active())return
  const [,w,h]=mode(),c=board()
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  draw(c.getContext('2d'),w,h,sprite())
 }
 function schedule(){cancelAnimationFrame(pending);pending=requestAnimationFrame(paint)}
 const getImage=async src=>{
  const im=new Image();im.src=src;await im.decode();return im
 }
 async function reload(){
  const k=++serial,uri=personal?URL.createObjectURL(personal):'gix-'+poses[draft.pose]+'.webp'
  reading=true
  try{
   const im=await getImage(uri)
   if(k!==serial)return
   imgRev++;frame=im;paint()
  }catch{if(k===serial){frame=null;paint();alert('Artwork unavailable. Choose a new photo or a different pose.')}}
  finally{if(uri.startsWith('blob:'))URL.revokeObjectURL(uri);if(k===serial)reading=false}
 }
 async function load(file){
   if(!file||saving)return
   delete board().dataset.picking
   const ver=++task
   alert('Checking your image locally…')
   try{
     if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error()
     const r=await gxPictures.decode(file)
     if(ver!==task||!active())return
     personal=r.poster;draft.cut=false;draft.point=[0,0];dirty=true;controls();await reload()
     if(ver===task)alert('Photo ready. Choose Remove flat background to make a cutout.')
   }catch{if(ver===task)alert('Choose a valid PNG, JPEG or still WebP. Your current artwork is unchanged.')}
 }
 function sample(button){delete board().dataset.picking;board().dataset.picking='1';button.textContent='Tap the background…';alert('Choose a background pixel on the artwork.')}
 function pointer(e){
  if(!frame||e.button!==0)return
  const c=board(),r=c.getBoundingClientRect();if(!r.width||!r.height)return
  if(c.dataset.picking){
   const p=position(c.width,c.height,sprite()),x=(e.clientX-r.left)*c.width/r.width-p.x,y=(e.clientY-r.top)*c.height/r.height-p.y
   const u=.5+(x*Math.cos(p.angle)+y*Math.sin(p.angle))/p.w,v=.5+(y*Math.cos(p.angle)-x*Math.sin(p.angle))/p.h
   if(Math.min(u,v)<0||Math.max(u,v)>1)return alert('Choose inside the photo.')
   draft.point=[u,v];draft.cut=true;delete c.dataset.picking;controls();dirty=true;paint();return
  }
  c.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,e.clientY,draft.x,draft.y,r.width,r.height]
 }
 function move(e){
  if(!drag||drag[0]!==e.pointerId)return
  for(const [i,k,val] of [[0,'x',e.clientX],[1,'y',e.clientY]]){
   draft[k]=Math.max(-70,Math.min(70,Math.round(drag[3+i]+100*(val-drag[1+i])/drag[5+i])))
   $('artistControls140').querySelector('[data-change140="'+k+'"]').value=draft[k]
   $('artistControls140').querySelector('[data-meter140="'+k+'"]').textContent=draft[k]
  }
  dirty=true;schedule()
 }

 async function store(op,value){
   // Private WebKit contexts may reject Blob values in IndexedDB. Keep the encoded bytes.
   const keys=['img','thumb','original']
   if(op==='put'){
    const row={...value}
    await Promise.all(keys.map(async k=>{if(value[k] instanceof Blob)row[k]={bytes:await value[k].arrayBuffer(),mime:value[k].type}}))
    value=row
   }
   const unpack=item=>{
    if(!item)return item
    for(const k of keys){const b=item[k];if(b?.bytes instanceof ArrayBuffer&&['image/png','image/webp','image/jpeg'].includes(b.mime))item[k]=new Blob([b.bytes],{type:b.mime})}
    return item
   }
   return new Promise((resolve,reject)=>{
    const req=indexedDB.open('goatix-artwork-140',1)
    req.onupgradeneeded=()=>req.result.createObjectStore('art',{keyPath:'id'})
    req.onblocked=req.onerror=()=>reject(Error('Library unavailable'))
    req.onsuccess=()=>{
     const db=req.result
     try{
      const t=db.transaction('art',op==='get'||op==='getAll'?'readonly':'readwrite'),bank=t.objectStore('art')
      const request=op==='getAll'?bank.getAll():bank[op](value)
      t.oncomplete=()=>{db.close();resolve(op==='getAll'?request.result.map(unpack):op==='get'?unpack(request.result):request.result)}
      t.onabort=()=>{db.close();reject(Error('Library write failed'))}
     }catch(e){db.close();reject(e)}
    }
   })
 }
 const blob=(c)=>new Promise((ok,no)=>c.toBlob(x=>x?ok(x):no(Error('PNG unavailable')),'image/png'))
 const revoke=()=>{for(const u of previewLinks)URL.revokeObjectURL(u);previewLinks=[]}
 async function gallery(){
  const el=$('artSpace140')
  if(!el)return
  try{
   const items=await store('getAll')
   if(!el.isConnected)return
   revoke()
   el.innerHTML=items.filter(x=>/^[a-z0-9-]{6,56}$/i.test(x.id)&&x.img instanceof Blob&&x.img.type==='image/png').sort((a,b)=>b.time-a.time).map(x=>{
    const u=URL.createObjectURL(x.thumb||x.img);previewLinks.push(u)
    return `<article><button class="savedDesign140" onclick="artist140.reuse('${x.id}')"><img src="${u}" alt="" loading="lazy"><b>${esc(x.settings.text||'Untitled')}</b><small>${esc(shapes[x.settings.kind]?.[0])} · Open a copy</small></button><div class="row"><button onclick="artist140.png('${x.id}')">PNG</button><button onclick="artist140.remove('${x.id}')">Remove</button></div></article>`
   }).join('')||'<p>Save a piece above to reuse its artwork, layout and colours.</p>'
  }catch{el.textContent='This browser cannot open the library. Export a PNG to keep your artwork.'}
 }
 const valid=s=>s&&Number.isInteger(s.kind)&&shapes[s.kind]&&poses[s.pose]&&['hue','pop','edge'].every(k=>colour(s[k]))&&['x','y','width','size','range','twist','format','style'].every(k=>Number.isFinite(s[k])&&Math.abs(s[k])<=165)&&s.size>=25&&s.width<=24&&s.point?.length===2&&s.point.every(n=>n>=0&&n<=1)
 async function reuse(id){
  try{
   const item=await store('get',id)
   if(!item||!valid(item.settings)||!active())throw Error()
   if(dirty&&!confirm('Open a copy and replace this unsaved design?'))return
   task++;draft={...item.settings};personal=item.original||null;dirty=false;delete board().dataset.picking;controls();await reload()
   board()?.scrollIntoView({block:'center'});alert('Opened a copy. Saving creates a new library item.')
  }catch{alert('That design could not be opened.')}
 }
 async function save(){
  if(saving||reading||!frame||!active())return alert('Wait for a valid image to load first.')
  const el=$('saveArtist140');saving=true;el.disabled=true;alert('Saving on this device…')
  const data={id:uid(),time:Date.now(),settings:structuredClone(draft),original:personal}
  try{
   paint()
   const thumb=drawBoard(320,Math.round(board().height*320/board().width))
   thumb.getContext('2d').drawImage(board(),0,0,thumb.width,thumb.height)
   ;[data.img,data.thumb]=await Promise.all([blob(board()),blob(thumb)])
   await store('put',data)
   if(JSON.stringify(data.settings)===JSON.stringify(draft)&&data.original===personal)dirty=false
   await gallery();alert('Saved to My artwork.')
   if(typeof dialogue140!=='undefined')dialogue140.notify('Design saved in your library.')
  }catch{alert('Could not save. Check browser storage or export a PNG.')}
  finally{saving=false;el.disabled=false}
 }
 async function png(id){
  try{
   if(!id&&(reading||!frame))return alert('Wait for a valid image.')
   if(!id)paint()
   const x=id?(await store('get',id)).img:await blob(board())
   if(!x||x.type!=='image/png')throw Error()
   const a=document.createElement('a');a.href=URL.createObjectURL(x);a.download='GOATIX-art-'+(id||mode()[0].replace(' ','-'))+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   alert('PNG prepared. Check your browser downloads.')
  }catch{alert('PNG export unavailable. Keep the design in your library.')}
 }
 async function remove(id){
  if(!confirm('Delete this saved design? The open canvas stays intact.'))return
  try{await store('delete',id);await gallery();alert('Library copy removed.')}catch{alert('Delete failed. Please try again.')}
 }
 function allowFormat(kind){
  if(!shapes[kind]||draft.kind===kind)return true
  return !dirty||confirm('Switch your unsaved canvas to '+shapes[kind][0]+'? This resets placement and scale. Cancel to keep your current layout.')
 }
 function pick(kind){
  if(!shapes[kind]||draft.kind===kind)return
  const old=draft,empty=base(kind)
  draft={...old,kind,x:0,y:0,width:empty.width,size:empty.size,text:words.includes(old.text)?empty.text:old.text,by:old.by===base(old.kind).by?empty.by:old.by}
  dirty=true;controls();paint()
 }
 function reset(){
  if(!confirm('Reset this canvas only? Your saved library stays intact.'))return
  draft=base(draft.kind);personal=null;task++;dirty=false;delete board().dataset.picking;controls();reload();alert('Canvas reset.')
 }
 function stock(){task++;personal=null;draft.cut=false;dirty=true;delete board().dataset.picking;controls();reload();alert('Using the selected GIX pose.')}
 function brand(){
  const b=creator.identity
  if(!colour(b?.primary)||!colour(b.secondary))return alert('Save your colours in Brand Identity first.')
  draft.hue=b.primary;draft.pop=b.secondary;dirty=true;controls();paint();alert('Applied your palette to this design.')
 }
 function centre(){draft.x=0;draft.y=0;draft.twist=0;dirty=true;controls();paint()}
 function mount(){
  controls();const c=board()
  c.onpointerdown=pointer;c.onpointermove=move;c.onlostpointercapture=c.onpointercancel=c.onpointerup=()=>{drag=null}
  reload();gallery();Promise.allSettled(['GXWide','Chakra','Nunito'].map(f=>document.fonts.load('800 32px '+f))).then(paint)
 }
 function leave(){task++;drag=null;revoke();cancelAnimationFrame(pending)}
 function preview(el,kind){
  const cfg=base(kind)
  const local=drawBoard(360,Math.round(360*shapes[kind][2]/shapes[kind][1]))
  el.append(local)
  return getImage('gix-artist.webp').then(im=>{
   if(!el.isConnected)return
   const old=draft;draft=cfg
   try{
    const [,w,h]=mode(),ctx=local.getContext('2d')
    ctx.scale(360/w,360/w);draw(ctx,w,h,im)
   }finally{draft=old}
  })
 }
 return {page,mount,leave,pick,allowFormat,load,stock,sample,centre,reset,brand,save,png,remove,reuse,preview,store,flood}
})()
